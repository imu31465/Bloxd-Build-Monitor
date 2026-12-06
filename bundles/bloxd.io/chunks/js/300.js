export const id = 300;
export const ids = [300];
export const modules = {
  41655: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => Ps,
      h: () => Os,
      k: () => hs,
      m: () => xs,
      q: () => Ds,
      r: () => ps
    });
    const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      os = [0, 1, 2, 0, 2, 3],
      Es = [4, 5];

    function Ps(ss, Cs, ts, ks, os) {
      for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
    }

    function Os(ss, Cs, ts, ks) {
      for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
    }

    function zs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 3; Es++) {
        const [Ps, zs] = [(Es + 1) % 3, (Es + 2) % 3];
        for (const hs of [-1, 1])
          for (const ps of [-1, 1]) {
            const xs = [ts[0], ts[1], ts[2]];
            xs[Ps] += hs * ks[Ps] / 2, xs[zs] += ps * ks[zs] / 2;
            const Ds = [os, os, os];
            Ds[Es] = ks[Es] + os, Os(ss, Cs, xs, Ds)
          }
      }
    }

    function hs(ss, Cs, ts, Es, Ps) {
      for (let Os = 0; Os < 6; Os++)
        for (const zs of [0, 1]) {
          const [hs, ps, xs] = [zs + 2, zs + 1, (zs + 3) % 4], Ds = ss.length / 3;
          for (const [Cs, os] of [
              [zs, ps],
              [hs, ps],
              [hs, xs],
              [zs, xs]
            ])
            for (let zs = 0; zs < 3; zs++) {
              const hs = ks[3 * (4 * Os + Cs) + zs],
                ps = ks[3 * (4 * Os + os) + zs];
              ss.push((hs + (ps - hs) * Ps) * Es / 2 + ts[zs])
            }
          for (const ss of os) Cs.push(Ds + ss)
        }
    }

    function ps(ss, Cs, ts) {
      const ks = [Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2]],
        os = [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2],
        Es = [];
      for (let Ps = 0; Ps < 3; Ps++) {
        const Os = (Ps + 1) % 3,
          zs = (Ps + 2) % 3;
        for (const hs of [ss[Os], Cs[Os]])
          for (const ps of [ss[zs], Cs[zs]]) {
            const ss = [0, 0, 0],
              Cs = [ts, ts, ts];
            ss[Ps] = os[Ps], Cs[Ps] = ks[Ps] + ts, ss[Os] = hs, ss[zs] = ps, Es.push([ss, Cs])
          }
      }
      return Es
    }

    function xs(ss, Cs, ts) {
      const ks = Cs[0][0],
        os = [],
        Es = [];
      for (const [Ps, zs] of Cs) Os(os, Es, [Ps[0] - ks[0], Ps[1] - ks[1], Ps[2] - ks[2]], zs);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function Ds(ss, Cs, ts, ks) {
      const os = [],
        Es = [];
      for (const [Ps, zs, hs, ps, xs, Ds] of Cs) Os(os, Es, [ps + .5, xs + .5, Ds + .5], [Ps, zs, hs]);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function qs(ss, Cs, ts, Es, Ps) {
      let [Os, zs, hs] = ts, [ps, xs, Ds] = Es;
      const qs = ss.length / 3;
      for (let os = 4 * Ps; os < 4 * Ps + 4; os++) ss.push(ks[3 * os] * ps / 2 + Os, ks[3 * os + 1] * xs / 2 + zs, ks[3 * os + 2] * Ds / 2 + hs);
      for (const ks of os) Cs.push(qs + ks)
    }
  },
  41601: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => rM
    });
    var ks = ts(49);
    const os = [{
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
      Es = 10;
    let Ps = !0;

    function Os() {
      return Ps
    }

    function zs(ss) {
      Ps = ss
    }
    const hs = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function ps() {
      return Ps ? os.length : Es
    }

    function xs(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = os[ss - 1]) || void 0 === ts ? void 0 : ts.reactorTier) && void 0 !== Cs ? Cs : 0
    }

    function Ds(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xs(ss) > 0;
      return ts && !Ps ? "hidden" : ss <= Cs ? "open" : ts ? Cs < 5 ? "hidden" : Cs < Es ? "teaser" : "locked" : "locked"
    }

    function qs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: ks,
        n: os
      } = Ts(ss);
      return {
        key: Cs[ks],
        params: {
          [ks]: ts ? String(os) : os
        }
      }
    }
    const fs = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Hs(ss, Cs) {
      return xs(ss) > 0 && Cs < Es
    }

    function Ts(ss) {
      const Cs = xs(ss);
      if (Cs > 0) return {
        kind: "atomic",
        n: Cs,
        short: `A${Cs}`
      };
      const ts = function(ss) {
        return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
      }(ss);
      return ts > 0 ? {
        kind: "stage",
        n: ts,
        short: `S${ts}`
      } : {
        kind: "tier",
        n: ss,
        short: String(ss)
      }
    }

    function Ms(ss) {
      return os[Math.max(1, Math.min(ss, os.length)) - 1]
    }

    function ws(ss, Cs) {
      return ss < Cs ? function(ss) {
        var Cs;
        return null !== (Cs = os[ss]) && void 0 !== Cs ? Cs : null
      }(ss) : null
    }
    const Xs = "baf2CoreRequest";

    function As(ss) {
      var Cs;
      return null !== (Cs = ss.baf2CoreOpen) && void 0 !== Cs ? Cs : Es
    }
    const Ss = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function us(ss) {
      return Ss.includes(ss)
    }
    const ns = (ss, Cs) => Cs.map((Cs => [Cs, [ss]])),
      vs = Object.fromEntries([...ns("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ns("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ns("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ns("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ns("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ns("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ns("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ns("Parts Bench", ["Focus Lens"]), ...ns("Machine Bench", ["Laser", "Collider"]), ...ns("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ns("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ns("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ns("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ns("Tool Bench", ["Mob Cage"]), ...ns("Tool Bench", ["Pocket Terminal"]), ...ns("Tool Bench", ["Comet Beacon"]), ...ns("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ls(ss) {
      var Cs;
      return null !== (Cs = vs[ss]) && void 0 !== Cs ? Cs : ["Workbench"]
    }

    function Vs(ss) {
      return ls(ss)[0]
    }
    os.slice(1).map(((ss, Cs) => `Core Tier ${Cs+2}`));
    var Gs = ts(11557);
    const as = ["on", "hud", "off"];

    function Fs(ss) {
      return "on" === ss
    }
    const Bs = "baf2RxRequest";

    function bs(ss, Cs) {
      for (var ts = arguments.length, ks = new Array(ts > 2 ? ts - 2 : 0), os = 2; os < ts; os++) ks[os - 2] = arguments[os];
      return {
        baf2RxAt: [ss[0], ss[1], ss[2]],
        baf2RxVerb: Cs,
        baf2RxArgs: ks
      }
    }
    const cs = 2,
      Ks = 4,
      Rs = 8,
      Ls = 16,
      gs = 32,
      Us = 64,
      ys = 128,
      Ws = 256,
      is = 512;
    var rs = ts(404);
    const Zs = "Mob Farm",
      Qs = {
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
      Is = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ys = {
        1: 20,
        2: 60,
        3: 120
      },
      ds = "Caged ",
      es = " Spawner Block";

    function Ns(ss) {
      return `lifeform:${(0,rs.Xe)(ss)}`
    }

    function ms(ss) {
      if (!ss) return null;
      if (ss.startsWith(ds)) {
        const Cs = ss.slice(6);
        return Is.includes(Cs) ? Cs : null
      }
      if (ss.endsWith(es)) {
        const Cs = ss.slice(0, -14);
        return void 0 !== Qs[Cs] ? Cs : null
      }
      return null
    }

    function sC(ss) {
      return !0 === ss.mobFarm
    }

    function CC(ss, Cs) {
      return Ys[Qs[Cs]] * ss.opMs / 1e3
    }
    const tC = new Map;
    const kC = "baf2IslandsRequest",
      oC = "baf2CoopRequest";

    function EC(ss) {
      const Cs = os.findIndex((Cs => Cs.unlocks.includes(ss)));
      return Cs < 0 ? 1 : Cs + 1
    }

    function PC(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    var OC = ts(41533);
    const zC = "baf2TerminalRequest";

    function hC(ss, Cs) {
      const ts = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : Cs;
      return Math.min(Cs, ts)
    }
    const pC = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function xC(ss) {
      return [0, 1, 2, 3].map((Cs => 0 !== (ss & 1 << Cs)))
    }

    function DC(ss) {
      const Cs = [];
      for (let ts = 8; ts + 2 < ss.length; ts += 3) Cs.push([ss[ts], ss[ts + 1], ss[ts + 2]]);
      return {
        focus: [ss[0], ss[1], ss[2]],
        lasers: xC(ss[3]),
        open: xC(ss[4]),
        live: xC(ss[5]),
        on: 1 === ss[6],
        state: pC[ss[7]],
        blockers: Cs
      }
    }
    const qC = "baf2ColRequest",
      fC = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      HC = [{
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
    const TC = "Biomass",
      MC = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function wC(ss) {
      return {
        input: TC,
        inputAmount: 1,
        output: ss,
        outputAmount: 1
      }
    }
    const XC = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      AC = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      SC = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      uC = function(ss, Cs) {
        return {
          input: ss,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Cs,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      nC = function(ss, Cs) {
        return {
          ...uC(ss, Cs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      vC = AC.map((ss => nC(ss, "Biomass", 2))),
      lC = {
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
          recipes: [uC("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), uC("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), uC("Raw Gold", "Gold Grit", 2), uC("Messy Stone", "Sand"), uC("Gravel", "Sand"), uC("Raw Voltite", "Voltite Dust", 2), uC("Moonstone", "Moonstone Dust", 4), uC("Wheat Seeds", "Fertiliser"), uC("Raw Uranium", "Uranium Grit", 2), nC("Mossy Messy Stone", "Sand"), ...vC],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uC("Iron Grit", "Iron Bar"), uC("Copper Grit", "Copper Bar"), uC("Gold Grit", "Gold Bar"), uC("Raw Iron", "Iron Bar"), uC("Raw Copper", "Copper Bar"), uC("Raw Gold", "Gold Bar"), uC("Sand", "Glass"), uC("Messy Stone", "Stone"), ...rs.td.map((ss => uC(ss, "Charcoal", 1, 4))), uC("Wheat", "Bread", 1, 2), ...AC.map(((ss, Cs) => nC(ss, SC[Cs])))],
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
          recipes: [uC("Iron Bar", "Iron Plate"), uC("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uC("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [uC("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [uC("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), uC("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), uC("Raw Gold", "Gold Grit", 3), uC("Raw Voltite", "Voltite Dust", 3), uC("Messy Stone", "Sand", 2), uC("Gravel", "Sand", 2), uC("Moonstone", "Moonstone Dust", 6), uC("Raw Uranium", "Uranium Grit", 3), nC("Mossy Messy Stone", "Sand", 2), ...vC],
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
          table: fC
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [uC("Coal", "Diamond", 1, 24), uC("Voltite Dust", "Moonstone", 1, 12)],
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
        ...OC.h
      },
      VC = {
        Crusher: [uC("Spent Pellet", "Glow Dust"), uC("Wheat Seeds", "Biomass"), uC("Wheat", "Biomass"), uC("Dead Bush", "Biomass"), uC("Dusk Moss", "Biomass"), uC("Rotten Flesh", "Biomass"), uC("Bone", "Biomass", 2)],
        "Shatter Mill": [uC("Spent Pellet", "Glow Dust"), uC("Wheat Seeds", "Biomass"), uC("Wheat", "Biomass"), uC("Dead Bush", "Biomass"), uC("Dusk Moss", "Biomass"), uC("Rotten Flesh", "Biomass"), uC("Bone", "Biomass", 2), ...rs.td.map((ss => uC(ss, "Biomass")))],
        Smelter: [uC("Biomass", "Fertiliser", 2)],
        Press: [uC("Coal", "Graphite", 1, 4)]
      },
      GC = "Power Coupler",
      aC = "Advanced Coupler",
      FC = "Nova Coupler",
      BC = [{
        item: GC,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: aC,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: FC,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const bC = new Map;

    function cC(ss) {
      var Cs, ts;
      return null !== (Cs = null !== (ts = ss.fuelSlot) && void 0 !== ts ? ts : ss.couplerSlot) && void 0 !== Cs ? Cs : null
    }

    function KC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ss.couplable) throw new Error(`${ss.kind} takes no Power Coupler`);
      let ts = bC.get(ss);
      ts || (ts = [], bC.set(ss, ts));
      let ks = ts[Cs];
      if (!ks) {
        var os;
        const {
          divisor: Es,
          powerPerS: Ps
        } = BC[Cs - 1], Os = ss.opMs / Es, zs = void 0 !== ss.fluidMade || void 0 !== ss.cryoMade ? ss.powerPerOp : Ps * Os / 1e3;
        ks = {
          ...ss,
          fuelSlot: null,
          couplerSlot: null !== (os = cC(ss)) && void 0 !== os ? os : void 0,
          opMs: Os,
          powerPerOp: zs,
          coupled: !0
        }, Cs > 1 && (ks = {
          ...ks,
          couplerLevel: Cs
        }), ts[Cs] = ks
      }
      return ks
    }
    const RC = new Map;
    const LC = new Map;

    function gC(ss, Cs) {
      if (null === Cs || (ts = Cs, !MC.includes(ts))) return ss;
      var ts;
      let ks = LC.get(Cs);
      return ks || (ks = {
        ...ss,
        recipes: [wC(Cs)]
      }, LC.set(Cs, ks)), ks
    }

    function UC(ss) {
      return !0 === ss.synth
    }
    const yC = (ss, Cs, ts, ks) => ({
        output: ss,
        outputAmount: Cs,
        tier: ts,
        inputs: ks.map((ss => {
          let [Cs, ts] = ss;
          return {
            item: Cs,
            amount: ts
          }
        }))
      }),
      WC = Object.fromEntries([yC("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), yC("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), yC("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), yC("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), yC("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), yC("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), yC("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), yC("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), yC("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), yC("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), yC("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), yC("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), yC("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), yC("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), yC("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), yC("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), yC("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), yC("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), yC("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), yC("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), yC("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), yC("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), yC("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), yC("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), yC("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), yC("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), yC("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), yC("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), yC("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), yC("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ss => [ss.output, ss]))),
      iC = new Map;

    function rC(ss, Cs) {
      let ts = lC[ss];
      if (Cs.atomic && (ts = function(ss) {
          const Cs = VC[ss.kind];
          if (!Cs) return ss;
          let ts = RC.get(ss.kind);
          if (!ts) {
            const ks = new Set(Cs.map((ss => ss.input))),
              os = ss.recipes.filter((ss => !ks.has(ss.input)));
            ts = {
              ...ss,
              recipes: [...os, ...Cs]
            }, RC.set(ss.kind, ts)
          }
          return ts
        }(ts)), ts.synth) return gC(ts, Cs.taught);
      if (Cs.coupled && ts.couplable) return KC(ts, Cs.level);
      const ks = ts.inputSlots && null !== Cs.taught ? WC[Cs.taught] : void 0;
      if (!ks) return ts;
      const os = `${ss}|${ks.output}`;
      let Es = iC.get(os);
      return Es || (Es = {
        ...ts,
        bench: ks
      }, iC.set(os, Es)), Es
    }
    const ZC = ["Diamond", "Moonstone"];

    function QC(ss) {
      return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !ZC.includes(ss))))
    }
    const JC = Object.values(lC).flatMap((ss => ss.recipes));
    QC(JC.filter((ss => !0 !== ss.nuclear))), QC([...JC.filter((ss => !0 === ss.nuclear)), ...Object.values(VC).flat()]);

    function IC(ss) {
      return null === ss.inputSlot && void 0 === ss.inputSlots && void 0 === ss.powerMade && void 0 === ss.fluidMade && !ss.treeCutter && void 0 === ss.table
    }

    function YC(ss) {
      return !0 === ss.treeCutter
    }
    const dC = ["Voltite Cell"];

    function eC(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = ss.fuels) || void 0 === ts ? void 0 : ts.some((ss => dC.includes(ss)))) && void 0 !== Cs && Cs
    }
    const NC = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(rs.td.map((ss => [ss, 8e3]))),
        ...Object.fromEntries(rs.Zd.map((ss => [ss, 2e3]))),
        "Voltite Cell": 12e4
      },
      mC = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      jC = {
        "Uranium Deposit": 4e3
      };

    function st(ss) {
      var Cs;
      return null !== (Cs = Object.keys(mC).find((Cs => mC[Cs] === ss))) && void 0 !== Cs ? Cs : null
    }

    function Ct(ss) {
      return XC.includes(ss)
    }

    function tt(ss) {
      return !0 !== ss.nuclear || Os()
    }
    var kt = ts(392);
    var ot = ts(11631),
      Et = ts(11563),
      Pt = ts(11640),
      Ot = ts(11625);
    const zt = "Reactor Controller",
      ht = "Reactor Port",
      pt = "Battery Cell",
      xt = ["fuel", "water", "waste"],
      Dt = {
        fuel: ht,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      qt = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ft = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Ht = "Reactor Frame",
      Tt = "Reactor Glass",
      Mt = {
        edge: [Ht],
        cap: [Tt, ht],
        wall: [Tt, ht],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [zt]
      },
      wt = {
        edge: [pt],
        cap: [pt],
        wall: [pt],
        inside: [pt],
        ctrl: [pt]
      },
      Xt = ["edge", "cap", "wall", "inside"],
      At = ["Reactor Slag"];

    function St(ss) {
      return At.includes(ut(ss))
    }

    function ut(ss) {
      const Cs = ss.indexOf("|");
      return Cs < 0 ? ss : ss.slice(0, Cs)
    }

    function nt(ss) {
      return ut(ss) === zt ? "reactor" : null
    }

    function vt(ss) {
      return ut(ss) !== ht ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
    }

    function lt(ss) {
      const Cs = vt(ss);
      return null === Cs ? null : Ft(Dt[xt[(xt.indexOf(Cs) + 1) % xt.length]], function(ss) {
        return ss.includes(Vt)
      }(ss))
    }
    const Vt = "|meta|rot1|Formed",
      Gt = new Set([Ht, Tt, ht]);

    function Ft(ss, Cs) {
      var ts;
      const ks = ut(ss);
      if (!Gt.has(ks)) return ss;
      if (ks !== ht) return Cs ? ks + Vt : ks;
      const os = null !== (ts = vt(ss)) && void 0 !== ts ? ts : "fuel";
      return Cs ? "fuel" === os ? ks + Vt : `${ks}${Vt}|${"water"===os?"Water":"Waste"}` : Dt[os]
    }

    function Bt(ss, Cs) {
      const ts = et(ss, Cs);
      if ("Air" === ts) return !1;
      const ks = "reactor" === ss ? Mt : wt;
      return Xt.some((ss => ks[ss].includes(ts))) || "reactor" === ss && At.includes(ts)
    }

    function bt(ss) {
      return ft[ss]
    }

    function ct(ss) {
      var Cs;
      return null !== (Cs = qt[ss]) && void 0 !== Cs ? Cs : qt[1]
    }

    function Kt(ss) {
      const [Cs, , ts] = ct(ss);
      return [ts, 0, -Cs]
    }

    function Rt(ss, Cs, ts, ks, os, Es) {
      return {
        ctrl: [ss[0], ss[1], ss[2]],
        rot: qt[Cs] ? Cs : 1,
        w: ts,
        h: ks,
        d: os,
        cu: Es[0],
        cv: Es[1]
      }
    }

    function Lt(ss, Cs) {
      return "reactor" === ss ? [Math.floor((Cs - 1) / 2), 0] : [0, 0]
    }

    function gt(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
      if (ts === ss.w && ks === ss.h && os === ss.d && Es === ss.rot) return ss;
      const [Ps] = Lt(Cs, ss.w);
      if (ss.cu === Ps && ss.cv <= 1) return Rt(ss.ctrl, Es, ts, ks, os, Lt(Cs, ts));
      const Os = (ss, Cs) => Math.max(1, Math.min(Cs, ss));
      return Rt(ss.ctrl, Es, ts, ks, os, [Os(ss.cu, ts - 2), 0 === ss.cv ? 0 : Os(ss.cv, ks - 2)])
    }
    const Ut = 11,
      yt = 2 * Ut + 1;
    new Uint8Array(yt * yt * yt);

    function Wt(ss) {
      return ss.w * ss.h * ss.d
    }

    function it(ss) {
      const Cs = Kt(ss.rot);
      return [ss.ctrl[0] - Cs[0] * ss.cu, ss.ctrl[1] - ss.cv, ss.ctrl[2] - Cs[2] * ss.cu]
    }

    function rt(ss) {
      return ss.cv * ss.d * ss.w + ss.cu
    }

    function Zt(ss, Cs) {
      const ts = Cs % ss.w,
        ks = Math.floor(Cs / ss.w) % ss.d;
      return [ts, Math.floor(Cs / (ss.w * ss.d)), ks]
    }

    function Qt(ss, Cs) {
      const [ts, ks, os] = Zt(ss, Cs), Es = it(ss), Ps = ct(ss.rot), Os = Kt(ss.rot);
      return [Es[0] + Os[0] * ts - Ps[0] * os, Es[1] + ks, Es[2] + Os[2] * ts - Ps[2] * os]
    }

    function Jt(ss, Cs) {
      const ts = it(ss),
        ks = ct(ss.rot),
        os = Kt(ss.rot),
        Es = Cs[0] - ts[0],
        Ps = Cs[2] - ts[2],
        Os = Es * os[0] + Ps * os[2],
        zs = -(Es * ks[0] + Ps * ks[2]),
        hs = Cs[1] - ts[1];
      return Os < 0 || Os >= ss.w || hs < 0 || hs >= ss.h || zs < 0 || zs >= ss.d ? -1 : (hs * ss.d + zs) * ss.w + Os
    }

    function It(ss, Cs) {
      if (Cs === rt(ss)) return "ctrl";
      const [ts, ks, os] = Zt(ss, Cs), Es = 0 === ks || ks === ss.h - 1, Ps = Number(0 === ts || ts === ss.w - 1) + Number(Es) + Number(0 === os || os === ss.d - 1);
      return Ps >= 2 ? "edge" : 1 === Ps ? Es ? "cap" : "wall" : "inside"
    }

    function Yt(ss, Cs) {
      const [ts, ks, os] = Zt(ss, Cs);
      return 0 === ts || ts === ss.w - 1 || 0 === ks || ks === ss.h - 1 || 0 === os || os === ss.d - 1 ? -1 : ((ks - 1) * (ss.d - 2) + (os - 1)) * (ss.w - 2) + (ts - 1)
    }

    function dt(ss, Cs) {
      const ts = ss.w - 2,
        ks = ss.d - 2,
        os = Cs % ts + 1,
        Es = Math.floor(Cs / ts) % ks + 1;
      return ((Math.floor(Cs / (ts * ks)) + 1) * ss.d + Es) * ss.w + os
    }

    function et(ss, Cs) {
      const ts = ut(Cs);
      return "reactor" === ss && ts === zt ? Ht : ts
    }

    function Nt(ss, Cs, ts) {
      const ks = "ctrl" === Cs ? ut(ts) : et(ss, ts);
      return ("reactor" === ss ? Mt : wt)[Cs].includes(ks) ? "ok" : "Air" === ks ? "missing" : Bt(ss, ts) ? "wrong" : "blocked"
    }

    function mt(ss, Cs) {
      return "battery" === ss ? pt : "inside" === Cs ? null : function(ss, Cs) {
        if ("inside" === Cs || "ctrl" === Cs || "battery" === ss) return null;
        return "edge" === Cs ? Ht : Tt
      }(ss, Cs)
    }
    const jt = {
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
      sk = "Collider",
      Ck = "Laser",
      tk = "Star Alloy",
      kk = "Glow Dust",
      Ek = [sk, "_Collider Focus"];

    function Pk(ss) {
      return Ek.indexOf(ut(ss))
    }

    function Ok(ss) {
      return ut(ss) === Ck
    }

    function zk(ss) {
      return [
        [ss[0], ss[1], ss[2]],
        [ss[0], ss[1] + 1, ss[2]]
      ]
    }
    const hk = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function pk(ss, Cs, ts) {
      const ks = hk[Cs];
      return [ss[0] + ks[0] * ts, ss[1], ss[2] + ks[2] * ts]
    }

    function xk(ss, Cs) {
      if (Cs[1] !== ss[1]) return null;
      const ts = Cs[0] - ss[0],
        ks = Cs[2] - ss[2];
      if (0 !== ts === (0 !== ks)) return null;
      const os = Math.abs(ts + ks);
      if (os > jt.LASER_D) return null;
      return {
        dir: ks < 0 ? 0 : ts > 0 ? 1 : ks > 0 ? 2 : 3,
        kx: os
      }
    }

    function Dk(ss, Cs, ts) {
      const ks = Cs => Math.abs(ss[0] - Cs[0]) <= 1 && Math.abs(ss[1] - Cs[1]) <= 1;
      return ks(Cs) || ks(ts)
    }

    function qk(ss, Cs) {
      return function(ss, Cs, ts, ks) {
        return [0, 1, 2, 3].map((os => {
          for (let Es = 1; Es <= jt.LASER_D; Es++) {
            const Ps = pk(ss, os, Es);
            if (Dk([Ps[0], Ps[2]], Cs, ts) || !ks(Ps)) return !1
          }
          return !0
        }))
      }(zk(ss)[1], Cs.spawnXZ, Cs.coreXZ, (ss => ss[1] >= ot.q && ss[1] < ot.q + ot.s && ss[0] >= Cs.minXZ[0] && ss[0] <= Cs.maxXZ[0] && ss[2] >= Cs.minXZ[1] && ss[2] <= Cs.maxXZ[1]))
    }
    const fk = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Hk(ss) {
      return Math.max(48 + 16 * ss, Ms(ss).machineAllowance)
    }
    const Tk = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Mk(ss) {
      const Cs = ss.split("|")[0];
      return Tk.includes(Cs) ? "Solar Panel" : Cs === Pt.e ? "Fluid Pipe" : Pk(Cs) >= 0 ? "Collider" : (ts = Cs, fk.includes(ts) ? Cs : null);
      var ts
    }
    const wk = "buildAFactory2Game:solarPanelDescription";
    const Xk = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Ak(ss, Cs) {
      var ts;
      return null !== (ts = Xk.find((ts => {
        var ks;
        return (null !== (ks = ss.level(ts)) && void 0 !== ks ? ks : 0) >= Cs
      }))) && void 0 !== ts ? ts : null
    }
    const Sk = "buildAFactory2Game:";
    let uk = null;
    const nk = {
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
      vk = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      lk = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Vk = {
        "Loot Chest": `${Sk}lookRuinChestName`
      };

    function Gk(ss, Cs) {
      var ts, ks, os;
      let Es = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cs;
      if ("Solar Panel" === Mk(Cs)) return {
        name: (0, rs.hf)(ss.displayName("Solar Panel")),
        detail: wk,
        detailItem: null
      };
      const Ps = Cs.endsWith(" Ore"),
        zs = (uk ??= new Set([...Object.keys((0, Et.g)()), ...Object.keys((0, Pt.r)())].map((ss => ss.split("|")[0]))), uk).has(Cs),
        hs = Ps || zs ? null : function(ss) {
          var Cs;
          return ss.endsWith(" Log") && !ss.startsWith("Barkless ") ? "lookLog" : ss.endsWith(" Sapling") ? "lookSapling" : ss.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Cs = nk[ss]) && void 0 !== Cs ? Cs : null
        }(Cs);
      if (!ss.isBlock(Cs) || !Ps && !zs && null === hs) return null;
      const ps = null !== (ts = Vk[Cs]) && void 0 !== ts ? ts : (0, rs.qc)(Cs, null !== (ks = ss.displayName(Es)) && void 0 !== ks ? ks : ss.displayName(Cs));
      if (null !== hs) return {
        name: ps,
        detail: `${Sk}${hs}`,
        detailItem: null
      };
      const xs = null !== (os = vk[Cs]) && void 0 !== os ? os : Os() ? lk[Cs] : void 0;
      if (zs && void 0 !== xs) return {
        name: ps,
        detail: `${Sk}${xs}`,
        detailItem: null
      };
      const Ds = mC[Cs];
      if (void 0 !== Ds) return {
        name: ps,
        detail: `${Sk}lookDeposit`,
        detailItem: (0, rs.qc)(Ds, ss.displayName(Ds))
      };
      const qs = ss.harvestLevel(Cs);
      if (Ps && "rock" === ss.harvestType(Cs) && 0 !== qs) {
        const Cs = Ak(ss, null !== qs && void 0 !== qs ? qs : 0);
        if (Cs === Xk[0]) return {
          name: ps,
          detail: `${Sk}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Cs) return {
          name: ps,
          detail: `${Sk}lookPickaxe`,
          detailItem: (0, rs.qc)(Cs, ss.displayName(Cs))
        }
      }
      return {
        name: ps,
        detail: (0, rs.hf)(ss.description(Cs)),
        detailItem: null
      }
    }

    function ak(ss) {
      return ss < ot.q - 24
    }
    const Fk = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Bk = "Wrench",
      bk = "Nova Wrench";

    function ck(ss) {
      return ss === Bk || ss === bk
    }
    const Kk = [...ot.L, "Belt Lift", "Belt Drop"];
    const Rk = ["Belt Lift", "Belt Drop"],
      Lk = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function gk(ss) {
      return ss.split("|")[0]
    }

    function Uk(ss) {
      const Cs = /\|rot(\d)/.exec(ss);
      return Cs ? Number(Cs[1]) : 1
    }

    function yk(ss) {
      return ss % 4 + 1
    }

    function Wk(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Cs && "" === ts ? ss : `${ss}|meta|rot${Cs}${ts}`
    }

    function ik(ss) {
      return gk(ss) === ot.z ? (0, ot.S)(ss) ? "gateRight" : "gateLeft" : (0, ot.V)(ss)
    }

    function rk(ss) {
      const Cs = gk(ss),
        ts = Uk(ss);
      if (ot.L.includes(Cs)) return (0, ot.N)(Cs, yk(ts), null);
      if (Cs === ot.j) return (0, ot.Z)(yk(ts), (0, ot.T)(ss));
      if (Cs === ot.C) {
        const ks = Lk[(0, ot.V)(ss)];
        return null === ks ? Wk(Cs, yk(ts)) : Wk(Cs, ts, ot.E[ks])
      }
      return Cs === ot.z ? (0, ot.S)(ss) ? Wk(Cs, yk(ts)) : Wk(Cs, ts, ot.p) : Ot.d.includes(Cs) && !Rk.includes(Cs) || Ct(Cs) ? Wk(Cs, yk(ts)) : null
    }

    function Zk(ss) {
      return Ot.d.includes(ss) || Ct(ss) || null !== Mk(ss)
    }

    function Qk(ss) {
      return "Solar Panel" === Mk(ss)
    }
    const Jk = "buildAFactory2Game:",
      Ik = {
        leftFront: `${Jk}lookSplitDetail_leftFront`,
        frontRight: `${Jk}lookSplitDetail_frontRight`,
        gateRight: `${Jk}lookGateDetail_gateRight`
      };

    function Yk(ss, Cs) {
      var ts;
      let ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const os = ik(ss),
        Es = null === os ? null : `${Jk}${os.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${os}`,
        Ps = null === os ? null : null !== (ts = Ik[os]) && void 0 !== ts ? ts : null;
      if (ck(Cs) && ks) {
        const ts = gk(ss);
        return Cs === bk && Os() && function(ss) {
          return Kk.includes(gk(ss))
        }(ss) ? {
          mode: Es,
          detail: Ps,
          next: `${Jk}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Es,
          detail: Ps,
          next: Zk(ts) && !Qk(ts) ? `${Jk}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const zs = ck(Cs) ? rk(ss) : null;
      if (null === zs) return {
        mode: Es,
        detail: Ps,
        next: null,
        nextState: null
      };
      const hs = ik(zs);
      return null === hs || Uk(zs) !== Uk(ss) ? {
        mode: Es,
        detail: Ps,
        next: `${Jk}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Es,
        detail: Ps,
        next: `${Jk}lookWrenchNext`,
        nextState: `${Jk}lookWrenchState_${hs}`
      }
    }
    const dk = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const ek = "Arc Caster",
      Nk = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      mk = (Object.values(Nk), "Jet Chestplate"),
      jk = "Nova Jet Chestplate",
      so = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Co = Object.values(so);

    function to(ss, Cs, ts) {
      return Math.min(function(ss) {
        return Os() && xs(ss) >= 5 ? 20 : 10
      }(ts), Math.floor(function(ss, Cs) {
        return Math.max(0, ss) + (Os() ? Math.max(0, Cs) : 0)
      }(ss, Cs) / 5))
    }

    function ko(ss, Cs, ts) {
      const ks = to(Cs, ts, ss),
        os = xs(ss),
        Es = (os >= 3 ? 55 : os >= 1 ? 50 : ss >= 8 ? 45 : 30) + ks,
        Ps = Math.max(100 + ks, 2 * Es);
      return {
        arcDamage: Es,
        arcPierce: ss >= 7 ? 2 : 1,
        arcChain: ss >= 10,
        barrierMax: (os >= 4 ? 100 : os >= 2 ? 90 : ss >= 9 ? 80 : ss >= 6 ? 60 : 40) + 5 * ks,
        barrierRegenPerS: os >= 5 ? 20 : ss >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * ks,
        novaShieldRegenPerS: 32,
        bladeDamage: Ps,
        bladePunch: Math.round(.5 * Ps),
        forgeRank: ks
      }
    }
    const oo = {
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
    var Eo = ts(39887),
      Po = ts(3873),
      Oo = ts(3865),
      zo = ts(12),
      ho = ts(1974),
      po = ts(1325),
      xo = ts.n(po);

    function Do(ss) {
      return !0 === ss.field
    }
    const qo = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function fo(ss) {
      return qo.has(ss) ? `buildAFactory2Game:itemPlural_${(0,rs.Xe)(ss)}` : null
    }
    var Ho = ts(1428),
      To = ts(1679),
      Mo = ts(2477),
      wo = ts(2295),
      Xo = ts(1707),
      Ao = ts(39881),
      So = ts(14),
      uo = ts(39877),
      no = ts(41608);
    const vo = "baf2QuestView",
      Vo = "baf2PlayerY",
      Go = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class ao {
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
      set(ss, Cs) {
        var ts, ks, os, Es, Ps, Os, zs, hs;
        const ps = JSON.stringify(ss.baf2QuestName) === JSON.stringify(this.view.name),
          xs = new Set(this.view.rows.filter((ss => ss.done)).map((ss => ss.id))),
          Ds = new Set(this.view.rows.filter((ss => ss.justFinished)).map((ss => ss.id))),
          qs = ss.baf2QuestSide,
          fs = null !== qs && !0 === ss.baf2QuestSideFocus;
        let Hs = !1,
          Ts = 0;
        const Ms = ss.baf2QuestSteps.map((ss => {
            const Cs = go(ss, Go.has(ss[0]) ? ss[0] : "" + Ts++),
              ts = ps && Cs.done && !xs.has(Cs.id);
            return Cs.justFinished = ts || ps && Cs.done && Ds.has(Cs.id), Hs ||= ts, Cs
          })),
          ws = Lo(Ms);
        ws >= 0 && !fs && (Ms[ws].current = !0);
        const Xs = !ps && null !== ss.baf2QuestName,
          As = JSON.stringify(qs && [qs[0], qs[1]]),
          Ss = As === JSON.stringify(null !== (ts = null === (ks = this.view.side) || void 0 === ks ? void 0 : ks.name) && void 0 !== ts ? ts : null),
          us = null !== qs && !this.sidesSeen.has(As);
        us && this.sidesSeen.add(As), this.serverTutorial = null !== (os = ss.baf2QuestTutorial) && void 0 !== os ? os : "on", (null !== (Es = ss.baf2QuestTutorialSeq) && void 0 !== Es ? Es : 0) >= this.pickSeq && this.endPick();
        const ns = !ps || !Ss || ss.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ss.baf2QuestName,
          rows: Ms,
          reward: ss.baf2QuestReward,
          goal: ss.baf2QuestGoal,
          pulse: this.view.pulse + (Hs || Xs ? 1 : 0),
          itemNames: Cs,
          side: qs && {
            name: [qs[0], qs[1]],
            row: {
              ...go(qs[2], "side"),
              current: fs
            },
            goal: null !== (Ps = qs[3]) && void 0 !== Ps ? Ps : null
          },
          sideCameUpAt: us ? Date.now() : this.view.sideCameUpAt,
          tier: ss.baf2QuestTier,
          core: ss.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Os = ss.baf2QuestAlso) && void 0 !== Os ? Os : [],
          depth: null !== (zs = ss.baf2QuestDepth) && void 0 !== zs ? zs : null,
          tutorial: null !== (hs = this.pickedTutorial) && void 0 !== hs ? hs : this.serverTutorial,
          tutorialKnown: !0
        }, this.vx(), Hs && this.scheduleClear(), ns && this.requestBook()
      }
      setTutorial(ss) {
        return this.endPick(), this.pickedTutorial = ss, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.vx()
        }), no.d), this.view = {
          ...this.view,
          tutorial: ss
        }, this.vx(), this.pickSeq
      }
      onPlayerY(ss) {
        const Cs = Math.floor(ss);
        Cs !== this.playerY && (this.playerY = Cs, this.view.depth && So.j.vx(Vo, Cs))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ss) {
        this.view = {
          ...this.view,
          chapters: ss.baf2BookChapters
        }, this.vx()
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
          }, this.vx()
        }), 2400)
      }
      vx() {
        So.j.vx(vo, this.view, !0)
      }
    }

    function Fo(ss, Cs) {
      return ss.sideCameUpAt > 0 && Cs - ss.sideCameUpAt < 2400
    }

    function Bo(ss) {
      return (null === ss.name || bo(ss)) && null === ss.side && null !== ss.chapters
    }

    function bo(ss) {
      var Cs;
      return "quest_forgeOngoing" === (null === (Cs = ss.name) || void 0 === Cs ? void 0 : Cs[0])
    }

    function co(ss) {
      return ss.filter((ss => !Go.has(ss.key)))
    }

    function Ko(ss) {
      return ss.key.startsWith("stepCraft")
    }

    function Ro(ss, Cs) {
      const ts = new Set,
        ks = ss.side ? [...ss.rows, ss.side.row] : ss.rows;
      for (const Es of ks)
        if (!Es.done) {
          !Es.item || Cs && !Ko(Es) || ts.add(Es.item);
          for (const [ss, Cs, ks] of null !== (os = Es.chips) && void 0 !== os ? os : []) {
            var os;
            Cs < ks && ts.add(ss)
          }
        } return ts
    }

    function Lo(ss) {
      const Cs = ss.findIndex((ss => !ss.done && !ss.away));
      return Cs >= 0 ? Cs : ss.findIndex((ss => !ss.done))
    }

    function go(ss, Cs) {
      let [ts, ks, os, Es, Ps, Os, zs, hs, ps, xs] = ss;
      return {
        id: Cs,
        key: ts,
        params: ks,
        item: os,
        amount: Es,
        total: Ps,
        done: Os,
        chips: null !== zs && void 0 !== zs ? zs : null,
        current: !1,
        away: !0 === hs,
        madeFor: null !== ps && void 0 !== ps ? ps : [],
        also: null !== xs && void 0 !== xs ? xs : [],
        justFinished: !1
      }
    }
    const Uo = "baf2QuestItems",
      yo = new Set;
    let Wo = new Set,
      io = null;

    function ro(ss) {
      const Cs = Fs(ss.tutorial),
        ts = Cs ? Ro(ss, !0) : yo;
      "inventory" === zo.c.get("openInGameMenuName") ? (io = null, (0, uo.u)(ts)) : io = ts;
      const ks = Cs ? Ro(ss, !1) : yo;
      (0, Ao.c)(ks, Wo) || (Wo = ks, So.j.vx(Uo, Wo))
    }

    function Zo() {
      return (0, Xo.d)(Uo, (() => Wo))
    }
    var Qo = ts(41617);
    const Jo = [{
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

    function Io(ss, Cs) {
      return [`Deposit Seed (${ss})`, {
        item: mC[`${ss} Deposit`],
        amount: Cs
      }]
    }
    const Yo = Object.fromEntries([Io("Coal", 8), Io("Iron", 8), Io("Copper", 8), Io("Gold", 6), Io("Voltite", 4), Io("Uranium", 4)]),
      eo = "Relay Coil",
      No = new Map;

    function mo(ss) {
      let Cs = No.get(ss);
      if (!Cs) {
        const ts = Math.max(1, ss);
        Cs = Jo.filter((ss => {
          var Cs;
          return ts >= ss.fromTier && ts <= (null !== (Cs = ss.untilTier) && void 0 !== Cs ? Cs : 1 / 0)
        })).map((ss => ss.later && ts >= ss.later.tier ? {
          ...ss,
          weight: ss.later.weight
        } : ss)), No.set(ss, Cs)
      }
      return Cs
    }

    function jo(ss) {
      return mo(ss).some((ss => {
        let {
          item: Cs
        } = ss;
        return Cs === eo
      }))
    }

    function sE(ss) {
      return ss.startsWith("Deposit Seed (")
    }

    function CE(ss, Cs) {
      const ts = mo(ss);
      return Cs ? ts.filter((ss => Cs(ss.item))) : ts
    }

    function tE(ss) {
      return ss.reduce(((ss, Cs) => ss + Cs.weight), 0)
    }

    function kE(ss, Cs) {
      const ts = CE(ss, Cs),
        ks = tE(ts);
      return ts.map((ss => ({
        find: ss,
        chance: ss.weight / ks
      })))
    }
    const oE = 6e4,
      EE = new Intl.NumberFormat("en-US");

    function PE(ss, Cs) {
      const ts = ss >= 10 ? Math.round(ss) : Math.round(10 * ss) / 10;
      return 0 === ts ? "0" : `${Cs}${EE.format(ts)}`
    }

    function OE(ss) {
      return ss < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? EE.format(ss) : ss < 1e6 ? `${ss<1e5?Math.floor(ss/100)/10:Math.floor(ss/1e3)}k` : Math.floor(ss / 1e5) / 10 + "M"
    }

    function zE(ss) {
      return ss < 0 ? "\u2212" + -ss : String(ss)
    }

    function hE(ss, Cs) {
      const ts = Math.max(1, Math.round(Cs));
      if (ts < 60) return ss("buildAFactory2Game:durationSeconds", {
        seconds: String(ts)
      });
      const ks = Math.round(ts / 60);
      if (ks < 60) return ss("buildAFactory2Game:durationMinutes", {
        minutes: String(ks)
      });
      const os = String(Math.floor(ks / 60));
      return ks % 60 === 0 ? ss("buildAFactory2Game:durationWholeHours", {
        hours: os
      }) : ss("buildAFactory2Game:durationHours", {
        hours: os,
        minutes: String(ks % 60)
      })
    }
    var pE = ts(41621),
      xE = ts(1516);

    function DE(ss, Cs) {
      return null !== ss && ss > Cs + 1
    }

    function qE(ss) {
      const Cs = 100 * ss;
      return String(Cs <= 0 || Cs >= 1 ? Math.round(Cs) : Math.max(.1, Math.round(10 * Cs) / 10))
    }

    function fE(ss) {
      let {
        item: Cs,
        amount: ts
      } = ss;
      return (0, xE.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, xE.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), ts > 1 && (0, xE.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", ts]
        })]
      })
    }

    function HE(ss) {
      let {
        label: Cs,
        names: ts
      } = ss;
      const [os, Es] = (0, ks.useState)(!1), Ps = ts.join(" / ");
      return (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Ps,
          "aria-expanded": os,
          onClick: () => {
            Es(!os)
          },
          children: Cs
        }), os && (0, xE.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Ps
        })]
      })
    }

    function TE(ss) {
      let {
        tier: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), {
        key: ks,
        params: os
      } = qs(Cs, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Es = ts(`buildAFactory2Game:${ks}`, os);
      return (0, xE.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, xE.jsx)(To.c, {
          name: "lock"
        }), Es]
      })
    }
    const ME = (0, ks.createContext)(null);

    function wE() {
      const {
        t: ss
      } = (0, Ho.F)(), Cs = (0, ks.useContext)(ME);
      return (0, ks.useEffect)((() => null === Cs || void 0 === Cs ? void 0 : Cs()), [Cs]), (0, xE.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ss("buildAFactory2Game:recipeForQuest"),
        "aria-label": ss("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function XE(ss) {
      let {
        title: Cs,
        count: ts,
        children: os,
        startOpen: Es = !0
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), [Os, zs] = (0, ks.useState)((() => Es && !(0, pE.e)())), [hs, ps] = (0, ks.useState)(0), xs = (0, ks.useCallback)((() => (ps((ss => ss + 1)), () => {
        ps((ss => ss - 1))
      })), []);
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2Recipes", {
          Open: Os
        }),
        children: [(0, xE.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            zs(!Os)
          },
          "aria-expanded": Os,
          children: [Ps("buildAFactory2Game:recipesToggle", {
            title: Cs,
            count: String(ts)
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Os ? "\u25be" : "\u25b8"
          })]
        }), Os && (0, xE.jsxs)(ME.Provider, {
          value: xs,
          children: [(0, xE.jsx)("ul", {
            className: "Baf2RecipeList",
            children: os
          }), hs > 0 && (0, xE.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, xE.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Ps("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const AE = "buildAFactory2Game:",
      SE = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const uE = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      nE = {
        "Uranium Grit": Es,
        "Raw Uranium": Es
      };

    function vE(ss) {
      var Cs;
      return null !== (Cs = nE[ss]) && void 0 !== Cs ? Cs : Math.max(EC(ss), uE[ss] ? EC(uE[ss]) : 1, function(ss) {
        const Cs = os.findIndex((Cs => Cs.cost.some((Cs => Cs.item === ss))));
        return Cs > Es ? Cs : 1
      }(ss))
    }

    function lE(ss, Cs) {
      return VE(Cs) ? vE(Cs) : function(ss) {
        if (SE.has(ss)) return 1;
        const Cs = os.findIndex((Cs => Cs.newDeposits.some((Cs => {
          let {
            block: ts
          } = Cs;
          return ts === ss
        }))));
        return Cs < 0 ? 1 : Cs + 1
      }(ss)
    }

    function VE(ss) {
      return ss in nE || xs(vE(ss)) > 0
    }

    function GE(ss, Cs) {
      return rC(ss, {
        coupled: !1,
        taught: null,
        atomic: Os() && Cs >= 11
      }).recipes
    }

    function aE(ss, Cs) {
      const ts = Ds(ss, Cs, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xs(ss) > 0);
      return "open" === ts || "locked" === ts
    }

    function FE(ss, Cs) {
      return ss.map(((ss, ts) => ({
        value: ss,
        idx: ts,
        tier: Cs(ss)
      }))).sort(((ss, Cs) => ss.tier - Cs.tier || ss.idx - Cs.idx)).map((ss => {
        let {
          value: Cs
        } = ss;
        return Cs
      }))
    }

    function BE(ss, Cs, ts) {
      const ks = Ds(ss, Cs);
      if ("hidden" === ks || "open" === ks) return null;
      if ("teaser" === ks) return {
        tag: {
          translationKey: `${AE}${ts?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${AE}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const os = qs(ss, {
          tier: ts ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Es = qs(ss, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${AE}${os.key}`,
          params: os.params
        },
        reason: {
          translationKey: `${AE}${Es.key}`,
          params: Es.params
        }
      }
    }

    function bE(ss) {
      return !sE(ss)
    }

    function cE(ss) {
      let {
        seconds: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)();
      return (0, xE.jsx)(XE, {
        title: ts("buildAFactory2Game:recipesCuts", {
          seconds: Cs
        }),
        count: 1,
        children: (0, xE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xE.jsx)(fE, {
            item: "Maple Sapling",
            amount: 1
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xE.jsx)(fE, {
            item: "Maple Log",
            amount: 1
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipeName",
            children: ts("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function KE(ss) {
      let {
        fertilised: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)();
      return (0, xE.jsxs)(XE, {
        title: ts("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, xE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, xE.jsx)(fE, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xE.jsx)(fE, {
            item: "Wheat",
            amount: 1
          }), (0, xE.jsx)(fE, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipeName",
            children: ts("buildAFactory2Game:recipeField")
          })]
        }), (0, xE.jsxs)("li", {
          className: xo()("Baf2Recipe", {
            InUse: Cs
          }),
          children: [(0, xE.jsx)(fE, {
            item: "Fertiliser",
            amount: 1
          }), (0, xE.jsx)("span", {
            className: "Baf2RecipeName",
            children: ts("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function RE(ss) {
      let {
        tier: Cs,
        seconds: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = function(ss) {
        return ss >= 5 ? HC : fC
      }(Cs);
      return (0, xE.jsx)(XE, {
        title: ks("buildAFactory2Game:recipesBringsUp", {
          seconds: ts
        }),
        count: os.length,
        children: os.map((ss => {
          let {
            item: Cs,
            chance: ts
          } = ss;
          return (0, xE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xE.jsx)(fE, {
              item: Cs,
              amount: 1
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(ks, Cs)
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ks("buildAFactory2Game:recipeChance", {
                percent: qE(ts)
              })
            })]
          }, Cs)
        }))
      })
    }

    function LE(ss) {
      let {
        tier: Cs,
        seconds: ts,
        noSeeds: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), Es = Zo(), Ps = kE(Cs, ks ? bE : void 0), Os = ks && kE(Cs).length > Ps.length, zs = jo(Cs);
      return (0, xE.jsxs)(XE, {
        title: os("buildAFactory2Game:recipesRecycles", {
          seconds: ts
        }),
        count: Ps.length,
        children: [Ps.map((ss => {
          let {
            find: Cs,
            chance: ts
          } = ss;
          return (0, xE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Es.has(Cs.item) && (0, xE.jsx)(wE, {}), (0, xE.jsx)(fE, {
              item: Cs.item,
              amount: Cs.amount
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(os, Cs.item)
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: os("buildAFactory2Game:recipeChance", {
                percent: qE(ts)
              })
            })]
          }, Cs.item)
        })), Os && (0, xE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xE.jsx)("span", {
            className: "Baf2RecipeName",
            children: os("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), zs && (0, xE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xE.jsx)("span", {
            className: "Baf2RecipeName",
            children: os("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function gE(ss) {
      let {
        tier: Cs,
        seconds: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = Object.entries(Yo).filter((ss => {
        let [, {
          item: ts
        }] = ss;
        return aE(vE(ts), Cs, VE(ts))
      }));
      return (0, xE.jsx)(XE, {
        title: ks("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: ts
        }),
        count: os.length,
        children: os.map((ss => {
          let [Cs, {
            item: ts,
            amount: os
          }] = ss;
          return (0, xE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, xE.jsx)(fE, {
              item: Cs,
              amount: 1
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xE.jsx)(fE, {
              item: ts,
              amount: os
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(ks, ts)
            })]
          }, Cs)
        }))
      })
    }

    function UE(ss) {
      let {
        tier: Cs,
        seconds: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = Zo(), Es = FE(Object.entries(mC).filter((ss => {
        let [ts, ks] = ss;
        return aE(lE(ts, ks), Cs, VE(ks))
      })), (ss => {
        let [Cs, ts] = ss;
        return lE(Cs, ts)
      }));
      return (0, xE.jsx)(XE, {
        title: ks("buildAFactory2Game:recipesDigs", {
          seconds: ts
        }),
        count: Es.length,
        children: Es.map((ss => {
          let [ts, Es] = ss;
          const Ps = lE(ts, Es),
            Os = Ps > Cs ? Ps : null,
            zs = jC[ts],
            hs = null === Os && os.has(Es);
          return (0, xE.jsxs)("li", {
            className: xo()("Baf2Recipe", {
              Locked: null !== Os,
              Far: DE(Os, Cs)
            }),
            children: [hs && (0, xE.jsx)(wE, {}), (0, xE.jsx)(fE, {
              item: ts,
              amount: 1
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xE.jsx)(fE, {
              item: Es,
              amount: 1
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(ks, Es)
            }), void 0 !== zs && (0, xE.jsx)("span", {
              className: "Baf2RecipeMore",
              children: ks("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / zs)
              })
            }), null !== Os && (0, xE.jsx)(TE, {
              tier: Os
            })]
          }, ts)
        }))
      })
    }

    function yE(ss) {
      var Cs;
      let {
        def: ts,
        seconds: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)();
      return (0, xE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Cs = ts.fuels) && void 0 !== Cs ? Cs : []).map((ss => (0, xE.jsx)(fE, {
            item: ss,
            amount: 1
          }, ss))), (0, xE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, xE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xE.jsx)(To.c, {
              name: "bolt"
            }), os("buildAFactory2Game:recipePower", {
              power: PC(ts.powerMade),
              seconds: ks
            })]
          })]
        })
      })
    }

    function WE(ss) {
      let {
        def: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)();
      return (0, xE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xE.jsx)(To.c, {
              name: "bolt"
            }), ts("buildAFactory2Game:recipeMixer", {
              cryo: PE((0, OC.B)(Cs, Cs.cryoMade), "")
            })]
          })
        })
      })
    }

    function iE(ss) {
      let {
        def: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)();
      return (0, xE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, xE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, xE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, xE.jsx)(To.c, {
              name: "bolt"
            }), ts("buildAFactory2Game:recipeCondenser", {
              power: PE((0, OC.B)(Cs, Cs.powerPerOp), ""),
              water: PE((0, OC.B)(Cs, Cs.fluidMade), "")
            })]
          })
        })
      })
    }

    function rE(ss) {
      let {
        kind: Cs,
        def: ts,
        input: ks,
        tier: os,
        noSeeds: Es = !1
      } = ss;
      const Ps = String(ts.opMs / 1e3);
      return YC(ts) ? (0, xE.jsx)(cE, {
        seconds: Ps
      }) : ts.field ? (0, xE.jsx)(KE, {
        fertilised: null !== ks
      }) : ts.table ? (0, xE.jsx)(RE, {
        tier: os,
        seconds: Ps
      }) : ts.recycles ? (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsx)(LE, {
          tier: os,
          seconds: Ps,
          noSeeds: Es
        }), (0, xE.jsx)(gE, {
          tier: os,
          seconds: Ps
        })]
      }) : IC(ts) ? (0, xE.jsx)(UE, {
        tier: os,
        seconds: Ps
      }) : void 0 !== ts.fluidMade ? (0, xE.jsx)(iE, {
        def: ts
      }) : void 0 !== ts.cryoMade ? (0, xE.jsx)(WE, {
        def: ts
      }) : void 0 !== ts.powerMade ? (0, xE.jsx)(yE, {
        def: ts,
        seconds: Ps
      }) : (0, xE.jsx)(ZE, {
        kind: Cs,
        input: ks,
        tier: os,
        seconds: Ps
      })
    }

    function ZE(ss) {
      let {
        kind: Cs,
        input: ts,
        tier: ks,
        seconds: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), Ps = Zo(), Os = FE(function(ss) {
        const Cs = new Map;
        for (const os of ss) {
          var ts, ks;
          const ss = [os.output, os.outputAmount, os.inputAmount, null === (ts = os.bonus) || void 0 === ts ? void 0 : ts.item, null === (ks = os.bonus) || void 0 === ks ? void 0 : ks.chance].join("|"),
            Es = Cs.get(ss);
          Es ? Es.inputs.push(os.input) : Cs.set(ss, {
            inputs: [os.input],
            inputAmount: os.inputAmount,
            output: os.output,
            outputAmount: os.outputAmount,
            bonus: os.bonus
          })
        }
        return [...Cs.values()]
      }(GE(Cs, ks).filter(tt)), (ss => vE(ss.output))).filter((ss => aE(vE(ss.output), ks, VE(ss.output))));
      return (0, xE.jsx)(XE, {
        title: Es("buildAFactory2Game:recipesEach", {
          seconds: os
        }),
        count: Os.length,
        children: Os.map((ss => {
          const Cs = null !== ts && ss.inputs.includes(ts),
            os = ss.inputs.length > 3 ? [Cs ? ts : ss.inputs[0]] : ss.inputs,
            Os = vE(ss.output) > ks ? vE(ss.output) : null,
            zs = null === Os && Ps.has(ss.output);
          return (0, xE.jsxs)("li", {
            className: xo()("Baf2Recipe", {
              InUse: Cs,
              Locked: null !== Os,
              Far: DE(Os, ks)
            }),
            children: [zs && (0, xE.jsx)(wE, {}), os.map(((Cs, ts) => (0, xE.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [ts > 0 && (0, xE.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, xE.jsx)(fE, {
                item: Cs,
                amount: ss.inputAmount
              })]
            }, Cs))), os.length < ss.inputs.length && (0, xE.jsx)(HE, {
              label: Es("buildAFactory2Game:recipeMore", {
                count: String(ss.inputs.length - os.length)
              }),
              names: ss.inputs.filter((ss => !os.includes(ss))).map((ss => (0, Qo.h)(Es, ss)))
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, xE.jsx)(fE, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(Es, ss.output)
            }), ss.bonus && (0, xE.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Es("buildAFactory2Game:recipeBonus", {
                percent: qE(ss.bonus.chance)
              }), (0, xE.jsx)(fE, {
                item: ss.bonus.item,
                amount: 1
              })]
            }), null !== Os && (0, xE.jsx)(TE, {
              tier: Os
            })]
          }, `${ss.output}|${ss.inputs[0]}`)
        }))
      })
    }

    function QE(ss) {
      let {
        taught: Cs,
        tier: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = Zo(), Es = FE(Object.values(WC), (ss => ss.tier)).filter((ss => aE(ss.tier, ts)));
      return (0, xE.jsx)(XE, {
        title: ks("buildAFactory2Game:benchCanMake"),
        count: Es.length,
        startOpen: !1,
        children: Es.map((ss => {
          const Es = ss.tier > ts,
            Ps = !Es && os.has(ss.output);
          return (0, xE.jsxs)("li", {
            className: xo()("Baf2Recipe", {
              InUse: ss.output === Cs,
              Locked: Es,
              Far: DE(Es ? ss.tier : null, ts)
            }),
            children: [Ps && (0, xE.jsx)(wE, {}), (0, xE.jsx)(fE, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(ks, ss.output)
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ss.inputs.map((ss => (0, xE.jsx)(fE, {
              item: ss.item,
              amount: ss.amount
            }, ss.item))), Es && (0, xE.jsx)(TE, {
              tier: ss.tier
            })]
          }, ss.output)
        }))
      })
    }
    var JE, IE, YE, dE, eE;
    const NE = lC.Generator,
      mE = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      jE = 1e3 * (null !== (JE = NE.powerMade) && void 0 !== JE ? JE : 0) / NE.opMs,
      sP = Math.min(...(null !== (IE = NE.fuels) && void 0 !== IE ? IE : []).map((ss => NC[ss]))) / 1e3,
      CP = lC["Volt Engine"],
      tP = 1e3 * (null !== (YE = CP.powerMade) && void 0 !== YE ? YE : 0) / CP.opMs,
      kP = NC[null !== (dE = null === (eE = CP.fuels) || void 0 === eE ? void 0 : eE[0]) && void 0 !== dE ? dE : ""] / 1e3;

    function oP(ss) {
      let {
        item: Cs,
        label: ts,
        value: ks,
        note: os,
        dim: Es
      } = ss;
      return (0, xE.jsxs)("li", {
        className: xo()("Baf2PowerRow", {
          Dim: Es
        }),
        children: [(0, xE.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, xE.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, xE.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: ts
          }), os && (0, xE.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: os
          })]
        }), (0, xE.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: ks
        })]
      })
    }

    function EP(ss, Cs, ts, ks) {
      var os;
      const Es = void 0 === ks ? lC[ss] : function(ss, Cs) {
          if (null === Cs) return ss;
          let ts = tC.get(Cs);
          return ts || (ts = {
            ...ss,
            powerPerOp: CC(ss, Cs),
            farmMob: Cs
          }, tC.set(Cs, ts)), ts
        }(lC[ss], ks),
        Ps = Cs && Es.couplable ? KC(Es, ts) : Es;
      return 1e3 * (null !== (os = Ps.powerPerOp) && void 0 !== os ? os : 0) / Ps.opMs
    }

    function PP(ss) {
      var Cs, ts, ks, os, Es, Ps, Os, zs;
      let {
        message: hs
      } = ss;
      const {
        t: ps
      } = (0, Ho.F)(), xs = (ss, Cs) => ps("buildAFactory2Game:powerPerSecond", {
        rate: PE(ss, Cs)
      }), [Ds, qs] = hs.baf2PowerGenerators, fs = hs.baf2PowerGeneratorFuel, Hs = hs.baf2PowerSunPanels, Ts = null !== (Cs = hs.baf2PowerSunShare) && void 0 !== Cs ? Cs : 1, Ms = hs.baf2PowerVaults, ws = hs.baf2PowerUsers, [Xs, As] = null !== (ts = hs.baf2PowerEngines) && void 0 !== ts ? ts : [0, 0], Ss = null !== (ks = hs.baf2PowerEngineCells) && void 0 !== ks ? ks : 0, us = null !== (os = hs.baf2PowerPads) && void 0 !== os ? os : 0, ns = null !== (Es = hs.baf2PowerCharge) && void 0 !== Es ? Es : 0, [vs, ls] = null !== (Ps = hs.baf2PowerReactors) && void 0 !== Ps ? Ps : [0, 0], [Vs, Gs] = null !== (Os = hs.baf2PowerBatteries) && void 0 !== Os ? Os : [0, 0];
      let as = ps("buildAFactory2Game:powerEngineCells", {
        amount: String(Ss)
      });
      Ss > 0 && As > 0 && (as = ps("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Ss),
        time: hE(ps, Ss * kP / As)
      }));
      let Fs = ps("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(fs)
      });
      fs > 0 && qs > 0 && (Fs = ps("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(fs),
        time: hE(ps, fs * sP / qs)
      }));
      const Bs = Ds + Xs + Hs + vs;
      return (0, xE.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, xE.jsxs)("section", {
          children: [(0, xE.jsxs)("h3", {
            children: [ps("buildAFactory2Game:powerMaking"), (0, xE.jsx)("span", {
              children: xs(hs.baf2PowerMadePerS, "+")
            })]
          }), (0, xE.jsxs)("ul", {
            children: [0 === Bs && (0, xE.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ps("buildAFactory2Game:powerNoMakers")
            }), Ds > 0 && (0, xE.jsx)(oP, {
              item: "Generator",
              label: `${(0,Qo.h)(ps,"Generator")} \xd7${Ds}`,
              note: `${ps("buildAFactory2Game:powerRunning",{amount:String(qs)})} \xb7 ${Fs}`,
              value: xs(qs * jE, "+"),
              dim: 0 === qs
            }), Xs > 0 && (0, xE.jsx)(oP, {
              item: "Volt Engine",
              label: `${(0,Qo.h)(ps,"Volt Engine")} \xd7${Xs}`,
              note: `${ps("buildAFactory2Game:powerRunning",{amount:String(As)})} \xb7 ${as}`,
              value: xs(As * tP, "+"),
              dim: 0 === As
            }), Hs > 0 && (0, xE.jsx)(oP, {
              item: "Solar Panel",
              label: `${(0,Qo.h)(ps,"Solar Panel")} \xd7${Hs}`,
              note: ps(Ts < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: xs(4 * Hs * Ts, "+")
            }), vs > 0 && (0, xE.jsx)(oP, {
              item: "Reactor Frame",
              label: `${ps("buildAFactory2Game:powerReactors")} \xd7${vs}`,
              note: ps("buildAFactory2Game:powerRunning", {
                amount: String(ls)
              }),
              value: xs(null !== (zs = hs.baf2PowerReactorPerS) && void 0 !== zs ? zs : 0, "+"),
              dim: 0 === ls
            })]
          })]
        }), (0, xE.jsxs)("section", {
          children: [(0, xE.jsxs)("h3", {
            children: [ps("buildAFactory2Game:powerStorage"), (0, xE.jsx)("span", {
              children: PC(hs.baf2PowerCap)
            })]
          }), (Ms > 0 || Vs > 0) && (0, xE.jsxs)("ul", {
            children: [Ms > 0 && (0, xE.jsx)(oP, {
              item: "Charge Vault",
              label: `${(0,Qo.h)(ps,"Charge Vault")} \xd7${Ms}`,
              value: `+${PC(8e3*Ms)}`
            }), Vs > 0 && (0, xE.jsx)(oP, {
              item: "Battery Cell",
              label: `${ps("buildAFactory2Game:powerBatteries")} \xd7${Vs}`,
              value: `+${PC(Gs)}`
            })]
          })]
        }), (0, xE.jsxs)("section", {
          children: [(0, xE.jsxs)("h3", {
            children: [ps("buildAFactory2Game:powerUsing"), (0, xE.jsx)("span", {
              children: xs(hs.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, xE.jsxs)("ul", {
            children: [0 === ws.length && 0 === us && 0 === ns && (0, xE.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: ps("buildAFactory2Game:powerNoUsers")
            }), ws.map((ss => {
              let [Cs, ts, ks, os, Es = 1, Ps] = ss, Os = ts ? ps(mE[Es - 1], {
                name: (0, Qo.h)(ps, Cs)
              }) : (0, Qo.h)(ps, Cs);
              return void 0 !== Ps && (Os = ps("buildAFactory2Game:powerFarmName", {
                name: Os,
                mob: ps(Ns(Ps))
              })), (0, xE.jsx)(oP, {
                item: Cs,
                label: `${Os} \xd7${ks}`,
                note: ps("buildAFactory2Game:powerRunning", {
                  amount: String(os)
                }),
                value: os > 0 ? xs(os * EP(Cs, ts, Es, Ps), "\u2212") : ps("buildAFactory2Game:powerIdle"),
                dim: 0 === os
              }, `${Cs}|${ts}|${Es}|${Ps}`)
            })), us > 0 && (0, xE.jsx)(oP, {
              item: "Charging Pad",
              label: `${(0,Qo.h)(ps,"Charging Pad")} \xd7${us}`,
              value: ps("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), ns > 0 && (0, xE.jsx)(oP, {
              item: "Homestead Core",
              label: ps("buildAFactory2Game:powerCharge"),
              value: xs(ns, "\u2212")
            }), hs.baf2PowerStarved > 0 && (0, xE.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, xE.jsx)(To.c, {
                name: "triangle-exclamation"
              }), ps("buildAFactory2Game:powerStarved", {
                amount: String(hs.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var OP = ts(5972),
      zP = ts(1766),
      hP = ts(39702);
    class pP extends hP.c {}

    function xP(ss, Cs) {
      const ts = () => {
          const ts = ss.get();
          if (!ts || !Cs) return ts;
          const [ks, os, Es] = ts.baf2PowerAt;
          return ks === Cs[0] && os === Cs[1] && Es === Cs[2] ? ts : null
        },
        [os, Es] = (0, ks.useState)(ts);
      return (0, ks.useEffect)((() => (Es(ts()), ss.subscribe((() => {
        Es(ts())
      })))), [ss, ...null !== Cs && void 0 !== Cs ? Cs : []]), os
    }

    function DP(ss) {
      return {
        stored: ss.baf2PowerStored,
        cap: ss.baf2PowerCap,
        madePerS: ss.baf2PowerMadePerS,
        usedPerS: ss.baf2PowerUsedPerS
      }
    }

    function qP(ss) {
      let {
        stored: Cs,
        cap: ts
      } = ss;
      return (0, xE.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, xE.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Cs/Math.max(1,ts))}%`
          }
        })
      })
    }

    function fP(ss) {
      let {
        figures: Cs,
        labelled: ts = !1
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = Cs.madePerS - Cs.usedPerS, {
        text: Es,
        draining: Ps
      } = function(ss, Cs) {
        let {
          stored: ts,
          cap: ks,
          madePerS: os,
          usedPerS: Es
        } = Cs;
        const Ps = os - Es;
        return ts >= ks ? {
          text: ss("buildAFactory2Game:powerFull"),
          draining: !1
        } : Ps > .05 ? {
          text: ss("buildAFactory2Game:powerFullIn", {
            time: hE(ss, (ks - ts) / Ps)
          }),
          draining: !1
        } : Ps < -.05 ? {
          text: ss("buildAFactory2Game:powerEmptyIn", {
            time: hE(ss, ts / -Ps)
          }),
          draining: !0
        } : {
          text: ss("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(ks, Cs);
      return (0, xE.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, xE.jsx)(qP, {
          stored: Cs.stored,
          cap: Cs.cap
        }), (0, xE.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, xE.jsx)("span", {
            children: ks(ts ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: PC(Cs.stored),
              cap: PC(Cs.cap)
            })
          }), (0, xE.jsxs)("span", {
            className: xo()("Baf2PowerNet", {
              Draining: Ps
            }),
            children: [ks("buildAFactory2Game:powerPerSecond", {
              rate: PE(Math.abs(os), os < 0 ? "\u2212" : "+")
            }), " \xb7 ", Es]
          })]
        })]
      })
    }

    function HP(ss) {
      let {
        stored: Cs,
        cap: ts,
        rates: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)();
      return ks ? (0, xE.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xE.jsx)(fP, {
          figures: {
            stored: Cs,
            cap: ts,
            madePerS: ks[0],
            usedPerS: ks[1]
          },
          labelled: !0
        })
      }) : (0, xE.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, xE.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, xE.jsx)(qP, {
            stored: Cs,
            cap: ts
          }), (0, xE.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, xE.jsx)("span", {
              children: os("buildAFactory2Game:powerStoredLabelled", {
                stored: PC(Cs),
                cap: PC(ts)
              })
            })
          })]
        })
      })
    }

    function TP(ss) {
      let {
        store: Cs,
        close: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = xP(Cs);
      return (0, xE.jsx)(OP.c, {
        close: ts,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2PowerTitle",
                children: ks("buildAFactory2Game:powerTitle")
              }), (0, xE.jsx)("p", {
                children: ks("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, xE.jsx)(zP.e, {
              onClick: ts
            })]
          }), os && (0, xE.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, xE.jsx)(fP, {
              figures: DP(os)
            }), (0, xE.jsx)(PP, {
              message: os
            })]
          })]
        })
      })
    }

    function MP(ss) {
      var Cs;
      let {
        kind: ts,
        def: os,
        UC: Es,
        power: Ps,
        stored: Os,
        cap: zs
      } = ss;
      const {
        t: hs
      } = (0, Ho.F)(), ps = xP(Ps, Es), [xs, Ds] = (0, ks.useState)(!1);
      return (0, xE.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, xE.jsx)(rE, {
          kind: ts,
          def: os,
          input: null,
          tier: null !== (Cs = null === ps || void 0 === ps ? void 0 : ps.baf2PowerTier) && void 0 !== Cs ? Cs : 1
        }), (0, xE.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: hs("buildAFactory2Game:powerTitle")
        }), ps && (0, xE.jsx)(fP, {
          figures: DP(ps)
        }), !ps && (0, xE.jsx)(HP, {
          stored: Os,
          cap: zs,
          rates: null
        }), ps && (0, xE.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Ds(!xs)
          },
          "aria-expanded": xs,
          children: hs(xs ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), ps && xs && (0, xE.jsx)(PP, {
          message: ps
        })]
      })
    }
    class wP {
      constructor(ss) {
        this.sendMessageToServer = ss, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ss, Cs) {
        this.sendMessageToServer(ss, Cs)
      }
      sendIslandEdit(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = ts, this.send(ss, Cs), this.islandEdits.count
      }
      syncIslandEdits(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: ts
        } = this, ks = Cs - ts.lastAtMs < no.d;
        ts.count = ks ? Math.max(ts.count, ss) : ss
      }
    }
    const XP = (0, ks.createContext)(null);

    function AP() {
      const ss = (0, ks.useContext)(XP);
      if (!ss) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ss
    }

    function SP(ss, Cs) {
      return null !== Cs && void 0 !== Cs ? Cs : 1 === ss
    }

    function uP(ss, Cs) {
      return ss.every((ss => {
        var ts;
        let [ks, , os] = ss;
        return !SP(os, null === (ts = Cs.get(ks)) || void 0 === ts ? void 0 : ts.Gx)
      }))
    }

    function nP(ss, Cs, ts) {
      if (0 === ss.size) return ss;
      const ks = new Map(ss);
      for (const [os, Es] of ss) {
        const ss = Cs.find((ss => {
          let [Cs] = ss;
          return Cs === os
        }));
        (!ss || Es.Gx === (1 === ss[2]) || Es.atMs < ts) && ks.delete(os)
      }
      return ks
    }

    function vP(ss) {
      var Cs;
      let {
        UC: ts,
        input: os,
        drops: Es,
        seconds: Ps
      } = ss;
      const {
        t: Os
      } = (0, Ho.F)(), zs = AP(), [hs, ps] = (0, ks.useState)(new Map);
      (0, ks.useEffect)((() => {
        Es && ps((ss => nP(ss, Es, Date.now() - no.d)))
      }), [Es]), (0, ks.useEffect)((() => {
        const ss = function(ss, Cs) {
          let ts = null;
          for (const {
              atMs: ks
            }
            of ss.values()) ts = null === ts ? ks : Math.min(ts, ks);
          return null === ts ? null : ts + Cs
        }(hs, no.d);
        if (null === ss || !Es) return;
        const Cs = setTimeout((() => {
          ps((ss => nP(ss, Es, Date.now() - no.d)))
        }), Math.max(0, ss - Date.now()) + 1);
        return () => {
          clearTimeout(Cs)
        }
      }), [hs, Es]);
      const xs = ms(os),
        Ds = null !== xs && null !== Es && uP(Es, hs),
        qs = function(ss, Cs, ts) {
          return null === ss || null === Cs || uP(Cs, ts) ? 0 : Ys[Qs[ss]]
        }(xs, Es, hs);
      return (0, xE.jsxs)(XE, {
        title: Os("buildAFactory2Game:farmDropsTitle", {
          seconds: Ps
        }),
        count: null !== (Cs = null === Es || void 0 === Es ? void 0 : Es.length) && void 0 !== Cs ? Cs : 0,
        children: [qs > 0 && (0, xE.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Os("buildAFactory2Game:farmDropsPower", {
            power: String(qs)
          })
        }), (null === xs || !Es) && (0, xE.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Os("buildAFactory2Game:farmDropsEmpty")
        }), Ds && (0, xE.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Os("buildAFactory2Game:farmDropsAllVoided")
        }), null !== xs && (null === Es || void 0 === Es ? void 0 : Es.map((ss => {
          var Cs;
          let [ks, os, Es] = ss;
          const Ps = os < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            xs = SP(Es, null === (Cs = hs.get(ks)) || void 0 === Cs ? void 0 : Cs.Gx);
          return (0, xE.jsxs)("li", {
            className: xo()("Baf2Recipe Baf2FarmDrop", {
              Voided: !xs
            }),
            children: [(0, xE.jsx)(fE, {
              item: ks,
              amount: 1
            }), (0, xE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Qo.h)(Os, ks)
            }), (0, xE.jsx)("span", {
              className: "Baf2FarmRate",
              children: Os(Ps, {
                amount: String(os)
              })
            }), (0, xE.jsx)("button", {
              type: "button",
              className: xo()("Baf2FarmToggle SmallTextBold", {
                Kept: xs
              }),
              "aria-pressed": xs,
              onClick: () => {
                ps(new Map(hs).set(ks, {
                  Gx: !xs,
                  atMs: Date.now()
                })), zs.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [ts[0], ts[1], ts[2]],
                  baf2FarmVoidItem: ks
                })
              },
              children: Os(xs ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, ks)
        })))]
      })
    }
    var lP;
    const VP = String(null !== (lP = lC.Synthesizer.waterPerOp) && void 0 !== lP ? lP : 0);

    function GP(ss) {
      let {
        UC: Cs,
        taught: ts
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), Es = AP(), [Ps, Os] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        null !== Ps && ts === Ps && Os(null)
      }), [Ps, ts]);
      const zs = null !== Ps && void 0 !== Ps ? Ps : ts;
      let hs = os("buildAFactory2Game:synthPick");
      return null !== zs && (hs = os("buildAFactory2Game:synthGrows", {
        name: (0, Qo.h)(os, zs),
        input: (0, Qo.h)(os, TC),
        water: VP
      })), (0, xE.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, xE.jsx)("div", {
          className: xo()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === zs
          }),
          children: hs
        }), (0, xE.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: MC.map(((ss, ts) => {
            const ks = (0, Qo.h)(os, ss),
              Ps = ss === zs;
            return (0, xE.jsx)("li", {
              children: (0, xE.jsx)("button", {
                type: "button",
                className: xo()("Baf2SynthTile", {
                  Selected: Ps
                }),
                title: ks,
                "aria-label": ks,
                "aria-pressed": Ps,
                onClick: () => {
                  Ps || (Os(ss), Es.send("baf2Synth", {
                    baf2SynthAt: [Cs[0], Cs[1], Cs[2]],
                    baf2SynthChoice: ts
                  }))
                },
                children: (0, xE.jsx)(Mo.c, {
                  itemName: ss,
                  amount: 0
                })
              })
            }, ss)
          }))
        })]
      })
    }
    const aP = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function FP(ss) {
      let {
        kind: Cs,
        tier: ts,
        coupled: ks,
        level: os,
        slot: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), zs = EC(GC);
      if (!ks && null !== ts && ts < zs) return (0, xE.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, xE.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, xE.jsx)(To.c, {
            name: "lock"
          })
        }), (0, xE.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Ps("buildAFactory2Game:upgradeLocked")
        }), (0, xE.jsx)("span", {
          className: "Baf2TierTag",
          children: Ps("buildAFactory2Game:tierTag", {
            tier: String(zs)
          })
        })]
      });
      const hs = function(ss, Cs) {
          if (Os() && "Crusher" !== ss && null !== Cs) {
            if (BP(FC, Cs)) return {
              item: FC,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (BP(aC, Cs)) return {
              item: aC,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: GC,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Cs, ts),
        ps = Ps(ks ? aP[os - 1] : hs.emptyKey),
        xs = null !== ts ? function(ss, Cs, ts, ks) {
          if (!Os() || !ts || "Crusher" === ss || Cs < 10) return null;
          const os = EC(FC);
          if (ks < 3 && os > 1 && (2 === ks || Cs >= os)) return {
            tier: os,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Es = EC(aC);
          if (1 === ks && Es > 1) return {
            tier: Es,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Cs, ts, ks, os) : null;
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2UpgradeSocket", {
          Fitted: ks
        }),
        children: [(0, xE.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [ks && Es, !ks && (0, xE.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, xE.jsx)(Mo.c, {
              itemName: hs.item,
              amount: 0
            })
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, xE.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Ps("buildAFactory2Game:upgradeTitle")
          }), (0, xE.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: ps
          }), ks && os >= 2 && "Crusher" === Cs && (0, xE.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ps("buildAFactory2Game:couplerCrusherHint")
          }), xs && null !== ts && ts < xs.tier && (0, xE.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, xE.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, xE.jsx)(To.c, {
                name: "lock"
              })
            }), Ps(xs.lockedKey), (0, xE.jsx)("span", {
              className: "Baf2TierTag",
              children: Ps("buildAFactory2Game:tierTag", {
                tier: String(xs.tier)
              })
            })]
          }), xs && null !== ts && ts >= xs.tier && (0, xE.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Ps(xs.nextKey)
          })]
        })]
      })
    }

    function BP(ss, Cs) {
      const ts = EC(ss);
      return ts > 1 && Cs >= ts
    }
    var bP = ts(40113);
    const cP = (0, OC.B)(lC.Condenser, lC.Condenser.fluidMade),
      KP = .05;
    class RP extends hP.c {}

    function LP(ss) {
      return PE(ss, "")
    }

    function gP(ss, Cs, ts) {
      return ss(Cs ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: ts
      })
    }

    function UP(ss, Cs, ts, ks) {
      return ts <= KP && ks <= KP ? null : ks <= KP || ts <= KP ? gP(ss, Cs, ks <= KP ? PE(ts, "+") : PE(ks, "\u2212")) : ss(Cs ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: LP(ts),
        used: LP(ks)
      })
    }

    function yP(ss, Cs) {
      return Math.min(100, 100 * ss / Math.max(1, Cs))
    }

    function WP(ss) {
      let {
        stored: Cs,
        cap: ts,
        netPerS: ks,
        rates: os,
        cryo: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), Os = function(ss, Cs, ts, ks) {
        return ts <= 0 ? ss("buildAFactory2Game:waterNoStorage") : Cs >= ts ? ss("buildAFactory2Game:powerFull") : ks > KP ? ss("buildAFactory2Game:powerFullIn", {
          time: hE(ss, (ts - Cs) / ks)
        }) : ks < -.05 ? Cs <= 0 ? ss("buildAFactory2Game:waterEmpty") : ss("buildAFactory2Game:powerEmptyIn", {
          time: hE(ss, Cs / -ks)
        }) : ss("buildAFactory2Game:powerSteady")
      }(Ps, Cs, ts, ks), zs = ts > 0 && Cs < ts && Math.abs(ks) <= KP, hs = Ps(Es ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), ps = null !== os ? `${os} \xb7 ${Os}` : zs ? hs : `${hs} \xb7 ${Os}`;
      return (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, xE.jsx)("div", {
            style: {
              width: `${yP(Cs,ts)}%`
            }
          })
        }), (0, xE.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, xE.jsx)("span", {
            children: ts > 0 && Ps("buildAFactory2Game:powerStored", {
              stored: (0, OC.O)(Cs),
              cap: (0, OC.O)(ts)
            })
          }), (0, xE.jsx)("span", {
            className: xo()("Baf2WaterNet", {
              Draining: ks < -.05
            }),
            children: ps
          })]
        })]
      })
    }

    function iP(ss) {
      let {
        water: Cs,
        at: ts,
        side: ks = null
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), Es = AP(), [Ps, Os, zs] = Cs;
      return (0, xE.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, xE.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: os(null === ks ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${ks}`)
          }), (0, xE.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Es.send(OC.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [ts[0], ts[1], ts[2]],
                baf2WaterOpenCryo: "cryoOut" === ks
              })
            },
            children: os("buildAFactory2Game:waterDetails")
          })]
        }), (0, xE.jsx)(WP, {
          stored: Ps,
          cap: Os,
          netPerS: zs,
          rates: gP(os, "cryoOut" === ks, PE(Math.abs(zs), zs < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === ks
        })]
      })
    }

    function rP(ss, Cs) {
      var ts, ks, os;
      const Es = !0 === Cs.baf2WaterCryo,
        Ps = null !== (ts = null === (ks = Cs.baf2WaterMakers.find((ss => ss[0] === (Es ? OC.c : "Condenser")))) || void 0 === ks ? void 0 : ks[1]) && void 0 !== ts ? ts : 0,
        Os = [],
        zs = (Cs, ts, ks) => {
          Cs > 0 && Os.push(ss(1 === Cs ? ts : ks, {
            count: String(Cs)
          }))
        };
      return Es ? zs(Ps, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : zs(Ps, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), zs(null !== (os = Cs.baf2WaterPipes) && void 0 !== os ? os : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), zs(Cs.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Os.join(" \xb7 ")
    }

    function ZP(ss, Cs) {
      if (!0 === Cs.baf2WaterCryo) return function(ss, Cs) {
        const ts = lC[OC.c];
        switch (Cs.baf2WaterThis) {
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
            var ks;
            const [os, Es] = null !== (ks = Cs.baf2WaterThisRates) && void 0 !== ks ? ks : [(0, OC.B)(ts, ts.cryoMade), (0, OC.B)(ts, ts.powerPerOp)];
            return !0 === Cs.baf2WaterDriven ? {
              text: ss("buildAFactory2Game:cryoThisMixerDriven", {
                rate: LP(os)
              }),
              bad: !1
            } : {
              text: ss("buildAFactory2Game:cryoThisMixer", {
                rate: LP(os),
                power: LP(Es)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ss("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ss, Cs);
      const ts = !0 === Cs.baf2WaterDriven,
        ks = lC.Condenser;
      switch (Cs.baf2WaterThis) {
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
              tank: (0, OC.O)(OC.o),
              cap: (0, OC.O)(Cs.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var os;
          const [Es, Ps] = null !== (os = Cs.baf2WaterThisRates) && void 0 !== os ? os : [cP, (0, OC.B)(ks, ks.powerPerOp)];
          return ts ? {
            text: ss("buildAFactory2Game:waterThisCondenserDriven", {
              rate: LP(Es)
            }),
            bad: !1
          } : {
            text: ss("buildAFactory2Game:waterThisCondenser", {
              rate: LP(Es),
              power: LP(Ps)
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

    function QP(ss, Cs) {
      const ts = Cs.baf2WaterMakers.some((ss => !0 === ss[5]));
      if (!0 === Cs.baf2WaterCryo) {
        const ks = Cs.baf2WaterUsedPerS - Cs.baf2WaterMadePerS,
          os = ts || ks <= KP ? 0 : (0, OC.x)(ks);
        return 0 === os ? null : os > 1 ? ss("buildAFactory2Game:cryoNextMixers", {
          mixers: String(os)
        }) : ss("buildAFactory2Game:cryoNextOne")
      }
      const ks = ts ? null : function(ss, Cs) {
        const ts = Cs - ss;
        return ts <= KP ? null : Math.ceil(ts / cP)
      }(Cs.baf2WaterMadePerS, Cs.baf2WaterUsedPerS);
      return null === ks ? null : ks > 1 ? ss("buildAFactory2Game:waterNextCondensers", {
        condensers: String(ks)
      }) : ss("buildAFactory2Game:waterNextOne")
    }

    function JP(ss) {
      let {
        item: Cs,
        label: ts,
        note: ks,
        value: os,
        dim: Es,
        bad: Ps
      } = ss;
      return (0, xE.jsxs)("li", {
        className: xo()("Baf2WaterRow", {
          Dim: Es,
          Bad: Ps
        }),
        children: [(0, xE.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, xE.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, xE.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: ts
          }), ks && (0, xE.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: ks
          })]
        }), (0, xE.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: os
        })]
      })
    }

    function IP(ss) {
      return bP.n[ss] ? ss : "Reactor Port"
    }

    function YP(ss) {
      let {
        message: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), ks = !0 === Cs.baf2WaterCryo, os = (ss, Cs) => gP(ts, ks, PE(ss, Cs));
      return (0, xE.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, xE.jsxs)("section", {
          children: [(0, xE.jsxs)("h3", {
            children: [ts("buildAFactory2Game:waterMakes"), (0, xE.jsx)("span", {
              children: os(Cs.baf2WaterMadePerS, "+")
            })]
          }), (0, xE.jsxs)("ul", {
            children: [0 === Cs.baf2WaterMakers.length && (0, xE.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: ts(ks ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Cs.baf2WaterMakers.map((ss => {
              let [Cs, ks, Es, Ps, Os, zs] = ss;
              const hs = ts("buildAFactory2Game:powerRunning", {
                amount: String(Es)
              });
              let ps = Os > 0 ? ts("buildAFactory2Game:waterMakerPower", {
                running: hs,
                power: LP(Os)
              }) : hs;
              return zs && (ps = ts(0 === Es && Ps <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, xE.jsx)(JP, {
                item: Cs,
                label: `${(0,Qo.h)(ts,Cs)} \xd7${ks}`,
                note: ps,
                value: Es > 0 || zs && Ps > 0 ? os(Ps, "+") : ts("buildAFactory2Game:powerIdle"),
                dim: 0 === Es && !zs,
                bad: zs
              }, Cs)
            }))]
          })]
        }), (0, xE.jsxs)("section", {
          children: [(0, xE.jsxs)("h3", {
            children: [ts("buildAFactory2Game:waterUses"), (0, xE.jsx)("span", {
              children: os(Cs.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, xE.jsxs)("ul", {
            children: [0 === Cs.baf2WaterUsers.length && (0, xE.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: ts(ks ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Cs.baf2WaterUsers.map((ss => {
              let [Cs, ks, Es, Ps] = ss;
              const Os = bP.n[Cs] ? (0, Qo.h)(ts, Cs) : Cs;
              return (0, xE.jsx)(JP, {
                item: IP(Cs),
                label: ks > 1 ? `${Os} \xd7${ks}` : Os,
                note: Ps ? ts("buildAFactory2Game:waterPortFirst") : void 0,
                value: Es > 0 ? os(Es, "\u2212") : ts("buildAFactory2Game:powerIdle"),
                dim: 0 === Es
              }, Cs)
            }))]
          })]
        })]
      })
    }

    function dP(ss) {
      var Cs, ts, ks, os, Es;
      let {
        store: Ps,
        close: Os
      } = ss;
      const {
        t: zs
      } = (0, Ho.F)(), hs = (0, hP.d)(Ps), ps = null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.baf2WaterStored) && void 0 !== Cs ? Cs : 0, xs = null !== (ts = null === hs || void 0 === hs ? void 0 : hs.baf2WaterCap) && void 0 !== ts ? ts : 0, Ds = null !== (ks = null === hs || void 0 === hs ? void 0 : hs.baf2WaterMadePerS) && void 0 !== ks ? ks : 0, qs = null !== (os = null === hs || void 0 === hs ? void 0 : hs.baf2WaterUsedPerS) && void 0 !== os ? os : 0, fs = null !== (Es = null === hs || void 0 === hs ? void 0 : hs.baf2WaterNetPerS) && void 0 !== Es ? Es : Ds - qs, Hs = hs && ZP(zs, hs), Ts = hs && QP(zs, hs), Ms = !0 === (null === hs || void 0 === hs ? void 0 : hs.baf2WaterCryo);
      return (0, xE.jsx)(OP.c, {
        close: Os,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== hs && xs <= 0 ? (0, xE.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, xE.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, xE.jsx)(Mo.c, {
                  itemName: Ms ? Pt.f : OC.i,
                  amount: 0
                })
              }), (0, xE.jsxs)("div", {
                children: [(0, xE.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: zs(Ms ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), hs && (0, xE.jsx)("p", {
                  children: rP(zs, hs)
                })]
              })]
            }), (0, xE.jsx)(zP.e, {
              onClick: Os
            })]
          }), hs && Hs && (0, xE.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, xE.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, xE.jsx)(WP, {
                stored: ps,
                cap: xs,
                netPerS: fs,
                cryo: Ms,
                rates: UP(zs, Ms, Ds, qs)
              })
            }), (0, xE.jsx)("div", {
              className: xo()("Baf2WaterThis", {
                Bad: Hs.bad
              }),
              children: Hs.text
            }), hs.baf2WaterDriven && (0, xE.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, xE.jsx)(To.c, {
                name: "bolt"
              }), zs(Ms ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Ts && (0, xE.jsx)("p", {
              className: "Baf2WaterNext",
              children: Ts
            }), (0, xE.jsx)(YP, {
              message: hs
            })]
          })]
        })
      })
    }

    function eP(ss) {
      let {
        requests: Cs,
        children: ts
      } = ss;
      return (0, xE.jsx)(XP.Provider, {
        value: Cs,
        children: (0, xE.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ss => {
            ss.repeat && "Enter" === ss.key && (ss.preventDefault(), ss.stopPropagation())
          },
          children: ts
        })
      })
    }
    class NP {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ss, Cs) {
        const ts = this.get(ss);
        ts && null === Cs.opLeftMs && null === Cs.fuelLeftMs && Cs.status === ts.status ? Cs = {
          ...Cs,
          opLeftMs: ts.opLeftMs,
          fuelLeftMs: ts.fuelLeftMs,
          burning: ts.burning
        } : this.updates++, this.pos = ss, this.view = Cs;
        for (const ks of this.listeners) ks()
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

    function mP(ss, Cs, ts, ks) {
      return "noFuel" === Cs && ks && !eC(lC[ss]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Cs && !0 === (null === ts || void 0 === ts ? void 0 : ts.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Cs && !0 === (null === ts || void 0 === ts ? void 0 : ts.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Cs && !0 === (null === ts || void 0 === ts ? void 0 : ts.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Cs && !0 === (null === ts || void 0 === ts ? void 0 : ts.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : jP(Cs, ts) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ss, Cs) {
        const ts = lC[ss];
        if ("noFuel" === Cs && void 0 !== ts.fuels) return eC(ts) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (ts.mobFarm && ("noInput" === Cs || "badInput" === Cs)) return `buildAFactory2Game:machineStatus_${Cs}MobFarm`;
        if ("outputFull" === Cs && (void 0 !== ts.table || ts.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Cs && UC(ts)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== ts.cryoMade && ("noInput" === Cs || "noOutlet" === Cs || "fluidFull" === Cs)) return `buildAFactory2Game:machineStatus_${Cs}Mixer`;
        return `buildAFactory2Game:machineStatus_${Cs}`
      }(ss, Cs)
    }

    function jP(ss, Cs) {
      return "noInput" === ss && null !== Cs && void 0 !== Cs && Cs.input && Cs.inputShort ? {
        input: Cs.input,
        short: Cs.inputShort
      } : null
    }

    function sO(ss) {
      return Do(ss) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ss.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function CO(ss) {
      const Cs = (0, rs.Xe)(ss);
      return `Baf2Pane Baf2Pane${Cs.charAt(0).toUpperCase()}${Cs.slice(1)}`
    }

    function tO(ss, Cs) {
      const [ts, os] = (0, ks.useState)((() => ss.get(Cs)));
      return (0, ks.useEffect)((() => {
        os(ss.get(Cs));
        const ts = ss.subscribe((() => {
          os(ss.get(Cs))
        }));
        return () => {
          ts(), ss.forget(Cs)
        }
      }), [ss, ...Cs]), ts
    }

    function kO(ss, Cs, ts, ks) {
      const os = lC[ss],
        Es = Cs && os.couplable ? KC(os, ts) : os,
        Ps = null !== ks && IC(Es) ? function(ss, Cs) {
          var ts;
          return null !== (ts = null !== Cs && IC(ss) ? jC[Cs] : void 0) && void 0 !== ts ? ts : ss.opMs
        }(Es, st(ks)) : Es.opMs;
      return Ps === Es.opMs ? Es : {
        ...Es,
        opMs: Ps
      }
    }

    function oO(ss) {
      let {
        running: Cs,
        opMs: ts,
        opLeftMs: ks,
        updateCount: os
      } = ss;
      return (0, xE.jsx)("div", {
        className: xo()("Baf2MachineProgress", {
          Running: Cs
        }),
        children: (0, xE.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: ts / 1e3 + "s",
            animationDelay: null === ks ? void 0 : (ks - ts) / 1e3 + "s"
          }
        }, os)
      })
    }

    function EO(ss) {
      let {
        running: Cs,
        leftMs: ts,
        periodMs: ks,
        updateCount: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), Ps = Math.min(Math.max(null !== ts && void 0 !== ts ? ts : 0, 0), ks), Os = Cs && Ps > 0, zs = Es("buildAFactory2Game:machineBarFuel");
      return (0, xE.jsx)("div", {
        className: xo()("Baf2FuelBurn", {
          Draining: Os
        }),
        role: "img",
        title: zs,
        "aria-label": zs,
        children: (0, xE.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Os ? {
            animationDuration: ks / 1e3 + "s",
            animationDelay: (Ps - ks) / 1e3 + "s"
          } : {
            transform: `scaleY(${Ps/ks})`
          }
        }, os)
      })
    }

    function PO(ss, Cs, ts) {
      let [ks, os] = ts;
      const Es = 1 !== ks ? fo(Cs) : null;
      return {
        amount: ks,
        have: os,
        item: ss(Es || (0, Qo.d)(Cs))
      }
    }

    function OO(ss) {
      return IC(ss) ? "buildAFactory2Game:machineBarMining" : YC(ss) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ss.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function zO(ss) {
      var Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs;
      let {
        kind: As,
        UC: Ss,
        store: us,
        power: ns,
        renderSlot: vs
      } = ss;
      const {
        t: ls
      } = (0, Ho.F)(), Vs = tO(us, Ss), Gs = lC[As], as = null !== (Cs = null === Vs || void 0 === Vs ? void 0 : Vs.coupled) && void 0 !== Cs && Cs, Fs = null !== (ts = null === Vs || void 0 === Vs ? void 0 : Vs.couplerLevel) && void 0 !== ts ? ts : 1, Bs = kO(As, as, Fs, null !== (ks = null === Vs || void 0 === Vs || null === (os = Vs.dug) || void 0 === os ? void 0 : os.item) && void 0 !== ks ? ks : null), bs = null !== (Es = null === Vs || void 0 === Vs ? void 0 : Vs.status) && void 0 !== Es ? Es : null, cs = null !== (Ps = null === Vs || void 0 === Vs ? void 0 : Vs.power) && void 0 !== Ps ? Ps : null, Ks = null !== (Os = null === Vs || void 0 === Vs ? void 0 : Vs.opLeftMs) && void 0 !== Os ? Os : null, Rs = null !== (zs = null === Vs || void 0 === Vs ? void 0 : Vs.dug) && void 0 !== zs ? zs : null, Ls = null !== Rs && IC(Gs) ? jC[null !== (hs = st(Rs.item)) && void 0 !== hs ? hs : ""] : void 0, gs = void 0 === Ls ? null : 6e4 / Ls, Us = null !== (ps = null === Vs || void 0 === Vs ? void 0 : Vs.powerCap) && void 0 !== ps ? ps : 4e3, ys = null !== (xs = null === Vs || void 0 === Vs ? void 0 : Vs.tier) && void 0 !== xs ? xs : null, Ws = void 0 !== Bs.powerMade, is = null !== Gs.fuelSlot ? vs(Gs.fuelSlot) : null, rs = cC(Gs), Zs = !as && !0 === (null === Vs || void 0 === Vs ? void 0 : Vs.fuelFed), Qs = !as && !0 === (null === Vs || void 0 === Vs ? void 0 : Vs.fuelFeeds), Is = null !== Gs.fuelSlot && !as, Ys = null !== (Ds = null === Vs || void 0 === Vs ? void 0 : Vs.fuelLeftMs) && void 0 !== Ds ? Ds : null, ds = function(ss, Cs, ts) {
        var ks;
        const os = null === Cs ? void 0 : NC[Cs];
        return Math.max(null !== (ks = null !== os && void 0 !== os ? os : ts) && void 0 !== ks ? ks : 0, ss.opMs)
      }(Bs, null !== (qs = null === Vs || void 0 === Vs ? void 0 : Vs.burning) && void 0 !== qs ? qs : null, Ys), es = null !== (fs = null === Vs || void 0 === Vs ? void 0 : Vs.fuelKeep) && void 0 !== fs ? fs : null, Ns = null === bs ? null : mP(As, bs, Vs, Zs), ms = null === bs ? null : jP(bs, Vs);
      return (0, xE.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xE.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ls((0, Qo.d)(As))
          }), Rs && (0, xE.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ls("Tree Cutter" === As ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, xE.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xE.jsx)(Mo.c, {
                itemName: Rs.item,
                amount: 0
              })
            }), (0, xE.jsx)(wo.c, {
              text: Rs.name
            })]
          }), null !== gs && (0, xE.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ls("buildAFactory2Game:machineDigsFixed", {
              perMin: String(gs)
            })
          }), (null === Vs || void 0 === Vs ? void 0 : Vs.field) && (0, xE.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, xE.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, xE.jsx)(Mo.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), ls("buildAFactory2Game:machineField", {
              planted: String(Vs.field[0]),
              ripe: String(Vs.field[1])
            })]
          }), (0, xE.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xE.jsxs)("div", {
              className: xo()("Baf2MachineColumn", {
                Baf2Burns: Is
              }),
              children: [null !== Bs.inputSlot && (0, xE.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, xE.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ls(sO(Bs))
                }), vs(Bs.inputSlot)]
              }), null !== Gs.fuelSlot && !as && (0, xE.jsxs)("div", {
                className: xo()("Baf2MachineSlot", {
                  Baf2FuelFed: Zs
                }),
                children: [(0, xE.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Zs && (0, xE.jsx)(To.c, {
                    name: "fire"
                  }), ls("buildAFactory2Game:machineFuel")]
                }), (0, xE.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, xE.jsx)(EO, {
                    running: "running" === bs,
                    leftMs: Ys,
                    periodMs: ds,
                    updateCount: us.updateCount
                  }), is]
                })]
              }), null !== Gs.fuelSlot && as && (0, xE.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, xE.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ls("buildAFactory2Game:machineFuel")
                }), (0, xE.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ls("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ls("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, xE.jsx)(To.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, xE.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, xE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ls(OO(Bs))
              }), (0, xE.jsx)(oO, {
                running: "running" === bs,
                opMs: Bs.opMs,
                opLeftMs: Ks,
                updateCount: us.updateCount
              })]
            }), Bs.outputSlots.length > 0 && (0, xE.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ls("buildAFactory2Game:machineOutput")
              }), (0, xE.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Bs.outputSlots.map((ss => (0, xE.jsx)("div", {
                  children: vs(ss)
                }, ss)))
              })]
            }), null !== cs && Ws && (0, xE.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, xE.jsx)("div", {
                style: {
                  height: 100 * cs / Us + "%"
                }
              })
            })]
          }), Is && null !== es && (0, xE.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xE.jsx)(To.c, {
              name: "arrows-rotate"
            }), ls(YC(Bs) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(es)
            })]
          }), (Zs || Qs) && (0, xE.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, xE.jsx)(To.c, {
              name: "fire"
            }), ls(Zs ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Gs.couplable && (0, xE.jsx)(FP, {
            kind: As,
            tier: ys,
            coupled: as,
            level: Fs,
            slot: rs === Gs.fuelSlot ? is : null !== rs ? vs(rs) : null
          }), null !== cs && !Ws && !0 === (null === Vs || void 0 === Vs ? void 0 : Vs.reactorPowered) && (0, xE.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ls("buildAFactory2Game:machineReactorPowered")
          }), null !== cs && !Ws && !0 !== (null === Vs || void 0 === Vs ? void 0 : Vs.reactorPowered) && (0, xE.jsx)(HP, {
            stored: cs,
            cap: Us,
            rates: null !== (Hs = null === Vs || void 0 === Vs ? void 0 : Vs.powerRates) && void 0 !== Hs ? Hs : null
          }), (null === Vs || void 0 === Vs ? void 0 : Vs.water) && (0, xE.jsx)(iP, {
            water: Vs.water,
            at: Ss,
            side: Vs.cryo ? "waterIn" : null
          }), (null === Vs || void 0 === Vs ? void 0 : Vs.cryo) && (0, xE.jsx)(iP, {
            water: Vs.cryo,
            at: Ss,
            side: "cryoOut"
          }), null !== Vs && void 0 !== Vs && Vs.inertCoupler ? (0, xE.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ls("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Qo.h)(ls, Vs.inertCoupler)
            })
          }) : null !== Ns && (0, xE.jsx)("div", {
            className: xo()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== bs
            }),
            children: ls(Ns, ms ? PO(ls, ms.input, ms.short) : void 0)
          })]
        }), (0, xE.jsxs)("div", {
          className: xo()("Baf2MachineSide", {
            Baf2SynthSide: UC(Gs)
          }),
          children: [UC(Gs) && (0, xE.jsx)(GP, {
            UC: Ss,
            taught: null !== (Ts = null === Vs || void 0 === Vs ? void 0 : Vs.taught) && void 0 !== Ts ? Ts : null
          }, Ss.join(",")), Ws && (0, xE.jsx)(MP, {
            kind: As,
            def: Bs,
            UC: Ss,
            power: ns,
            stored: null !== cs && void 0 !== cs ? cs : 0,
            cap: Us
          }), sC(Gs) && (0, xE.jsx)(vP, {
            UC: Ss,
            input: null !== (Ms = null === Vs || void 0 === Vs ? void 0 : Vs.input) && void 0 !== Ms ? Ms : null,
            drops: null !== (ws = null === Vs || void 0 === Vs ? void 0 : Vs.farm) && void 0 !== ws ? ws : null,
            seconds: String(Bs.opMs / 1e3)
          }), !Ws && !sC(Gs) && !UC(Gs) && (0, xE.jsx)(rE, {
            kind: As,
            def: Bs,
            input: null !== (Xs = null === Vs || void 0 === Vs ? void 0 : Vs.input) && void 0 !== Xs ? Xs : null,
            tier: null !== ys && void 0 !== ys ? ys : 1,
            noSeeds: !0 === (null === Vs || void 0 === Vs ? void 0 : Vs.noSeeds)
          })]
        })]
      })
    }

    function hO(ss, Cs, ts, ks) {
      var os;
      const Es = lC[ss],
        Ps = [Es.inputSlot, Es.fuelSlot, ...null !== (os = Es.inputSlots) && void 0 !== os ? os : []].filter((ss => null !== ss));
      return {
        render: os => {
          let {
            UC: Es,
            renderSlot: Ps
          } = os;
          return (0, xE.jsx)(eP, {
            requests: ks,
            children: (0, xE.jsx)(zO, {
              kind: ss,
              UC: Es,
              store: Cs,
              power: ts,
              renderSlot: Ps
            })
          })
        },
        quickMoveRange: Ps.length > 0 ? [Math.min(...Ps), Math.max(...Ps) + 1] : [0, 0],
        className: CO(ss)
      }
    }
    const pO = "Assembler";

    function xO(ss) {
      var Cs, ts, ks, os, Es, Ps, Os, zs, hs;
      let {
        UC: ps,
        store: xs,
        renderSlot: Ds
      } = ss;
      const {
        t: qs
      } = (0, Ho.F)(), fs = tO(xs, ps), Hs = null !== (Cs = null === fs || void 0 === fs ? void 0 : fs.tier) && void 0 !== Cs ? Cs : 1, Ts = null !== (ts = null === fs || void 0 === fs ? void 0 : fs.taught) && void 0 !== ts ? ts : null, Ms = rC(pO, {
        coupled: !1,
        taught: Ts
      }), ws = null !== (ks = Ms.bench) && void 0 !== ks ? ks : null, Xs = null !== (os = null === fs || void 0 === fs ? void 0 : fs.status) && void 0 !== os ? os : null, As = null !== (Es = null === fs || void 0 === fs ? void 0 : fs.power) && void 0 !== Es ? Es : null, Ss = null !== (Ps = null === fs || void 0 === fs ? void 0 : fs.powerCap) && void 0 !== Ps ? Ps : 4e3;
      return (0, xE.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, xE.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: qs((0, Qo.d)(pO))
          }), ws && (0, xE.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [qs("buildAFactory2Game:benchMakes"), (0, xE.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, xE.jsx)(Mo.c, {
                itemName: ws.output,
                amount: 0
              })
            }), (null === fs || void 0 === fs ? void 0 : fs.taughtName) && (0, xE.jsx)(wo.c, {
              text: fs.taughtName
            }), ws.outputAmount > 1 && (0, xE.jsxs)("span", {
              children: ["\xd7", ws.outputAmount]
            })]
          }), !ws && (0, xE.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: qs("buildAFactory2Game:benchTeachHint")
          }), (0, xE.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, xE.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Os = Ms.inputSlots) && void 0 !== Os ? Os : []).map(((ss, Cs) => {
                const ts = null === ws || void 0 === ws ? void 0 : ws.inputs[Cs];
                return (0, xE.jsxs)("div", {
                  className: xo()("Baf2BenchInput", {
                    Spare: !ts
                  }),
                  children: [(0, xE.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Ds(ss), ts && (0, xE.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, xE.jsx)(Mo.c, {
                        itemName: ts.item,
                        amount: 0
                      })
                    })]
                  }), (0, xE.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: ts ? `\xd7${ts.amount}` : "\xa0"
                  })]
                }, ss)
              }))
            }), (0, xE.jsx)(oO, {
              running: "running" === Xs,
              opMs: Ms.opMs,
              opLeftMs: null !== (zs = null === fs || void 0 === fs ? void 0 : fs.opLeftMs) && void 0 !== zs ? zs : null,
              updateCount: xs.updateCount
            }), (0, xE.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, xE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: qs("buildAFactory2Game:machineOutput")
              }), (0, xE.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Ms.outputSlots.map((ss => (0, xE.jsx)("div", {
                  children: Ds(ss)
                }, ss)))
              })]
            })]
          }), null !== As && (0, xE.jsx)(HP, {
            stored: As,
            cap: Ss,
            rates: null !== (hs = null === fs || void 0 === fs ? void 0 : fs.powerRates) && void 0 !== hs ? hs : null
          }), null !== Xs && (0, xE.jsx)("div", {
            className: xo()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Xs
            }),
            children: qs(mP(pO, Xs, fs, !1))
          }), ws && ws.inputs.length > 1 && (0, xE.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: qs("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, xE.jsx)(QE, {
            taught: Ts,
            tier: Hs
          }), ws && (0, xE.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: qs("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function DO(ss) {
      var Cs;
      const ts = null !== (Cs = lC[pO].inputSlots) && void 0 !== Cs ? Cs : [];
      return {
        render: Cs => {
          let {
            UC: ts,
            renderSlot: ks
          } = Cs;
          return (0, xE.jsx)(xO, {
            UC: ts,
            store: ss,
            renderSlot: ks
          })
        },
        quickMoveRange: [Math.min(...ts), Math.max(...ts) + 1],
        className: CO(pO)
      }
    }
    var qO = ts(91),
      fO = ts(1343),
      HO = ts(3402);
    const TO = 600,
      MO = .5,
      wO = 4,
      XO = 1200,
      AO = 140,
      SO = 100,
      uO = 32,
      nO = 16,
      vO = 100.5,
      lO = 90,
      VO = 1.5,
      GO = 50;

    function aO(ss) {
      switch (ut(ss)) {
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
    const FO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function BO(ss) {
      const Cs = Math.ceil(60 * ss / SO);
      return {
        fuel: Math.max(uO, Cs),
        waste: Math.max(nO, Cs)
      }
    }

    function bO(ss, Cs, ts) {
      const [ks, os, Es] = [ss - 2, Cs - 2, ts - 2];
      return 2 * (ks * os + os * Es + Es * ks) * AO
    }

    function cO(ss, Cs, ts) {
      return Math.max(0, ss - 2) * Math.max(0, Cs - 2) * Math.max(0, ts - 2)
    }

    function KO(ss, Cs) {
      const [ts, ks, os] = ss, Es = ts * ks * os, Ps = new Float32Array(Es);
      let Os = 0,
        zs = 0,
        hs = 0,
        ps = 0,
        xs = 0;
      const Ds = (ss, Es, Ps) => ss < 0 || ss >= ts || Es < 0 || Es >= ks || Ps < 0 || Ps >= os ? 0 : Cs[(Es * os + Ps) * ts + ss];
      for (let Ts = 0; Ts < ks; Ts++)
        for (let ss = 0; ss < os; ss++)
          for (let ks = 0; ks < ts; ks++) {
            const Es = (Ts * os + ss) * ts + ks,
              qs = Cs[Es];
            if (1 === qs) {
              Os++;
              let Cs = 0;
              for (const [ts, os, Es] of FO) {
                const Ps = Ds(ks + ts, Ts + os, ss + Es);
                1 !== Ps && 2 !== Ps || Cs++
              }
              Ps[Es] = TO * (1 + MO * Math.min(Cs, wO)), ps += Ps[Es]
            } else if (2 === qs) zs++;
            else if (3 === qs) {
              hs++;
              FO.some((Cs => {
                let [ts, os, Es] = Cs;
                return 1 === Ds(ks + ts, Ts + os, ss + Es)
              })) && (xs += XO)
            }
          }
      const qs = bO(ts + 2, ks + 2, os + 2),
        fs = Math.min(ps, xs, qs),
        Hs = Os > 0 ? ps * SO / Os : 0;
      return {
        rods: Os,
        graphite: zs,
        channels: hs,
        fuelHeat: ps,
        cooling: xs,
        size: qs,
        max: fs,
        vol: Es,
        powerPerUnit: Hs,
        pelletsPerMin: Hs > 0 ? fs / Hs * 60 : 0,
        waterPerS: fs * OC.m,
        rodHeat: Ps
      }
    }
    const RO = 0,
      LO = 1,
      gO = 6,
      UO = 7,
      yO = 8;

    function WO(ss, Cs) {
      const [ts, ks, os] = ss, Es = new Uint8Array(ts * ks * os), Ps = (ss, Es, Ps) => ss < 0 || ss >= ts || Es < 0 || Es >= ks || Ps < 0 || Ps >= os ? 0 : Cs[(Es * os + Ps) * ts + ss];
      for (let Os = 0; Os < ks; Os++)
        for (let ss = 0; ss < os; ss++)
          for (let ks = 0; ks < ts; ks++) {
            const zs = (Os * os + ss) * ts + ks,
              hs = Cs[zs];
            if (1 === hs) {
              let Cs = 0;
              for (const [ts, os, Es] of FO) {
                const zs = Ps(ks + ts, Os + os, ss + Es);
                Cs += 1 === zs || 2 === zs ? 1 : 0
              }
              Es[zs] = LO + Math.min(Cs, wO)
            } else if (3 === hs) {
              const Cs = FO.some((Cs => {
                let [ts, os, Es] = Cs;
                return 1 === Ps(ks + ts, Os + os, ss + Es)
              }));
              Es[zs] = Cs ? gO : UO
            } else 2 === hs && (Es[zs] = yO)
          }
      return Es
    }

    function iO(ss) {
      return ss.fuelHeat <= ss.cooling && ss.fuelHeat <= ss.size ? "fuel" : ss.cooling <= ss.size ? "cooling" : "size"
    }
    const rO = lO;

    function ZO(ss, Cs, ts) {
      return Math.round(ss * Cs * ts * 25e3 * (1 + .25 * (Math.min(ss, Cs, ts) - 2)))
    }

    function QO(ss) {
      return Math.max(0, Math.min(OC.g, ss))
    }

    function JO(ss, Cs, ts) {
      const ks = Cs * QO(ts);
      return ss <= 0 ? 0 : ks > 0 ? Math.min(200, 100 * ss / ks) : 200
    }

    function IO(ss, Cs) {
      const ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? VO : 1;
      return Math.min(ss.fuelHeat * ts, ss.cooling * QO(Cs), ss.size * ts)
    }

    function YO(ss) {
      return 2 + ss / 10
    }
    const dO = "buildAFactory2Game:";

    function eO(ss) {
      var Cs;
      return null !== (Cs = ss.baf2RxMood) && void 0 !== Cs ? Cs : function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const ts = [
          ["calm", 50],
          ["warm", rO],
          ["hot", vO]
        ];
        for (const [ks, os] of ts)
          if (ss < os + (ks === Cs ? 3 : 0)) return ks;
        return "alarm"
      }(ss.baf2RxHeat)
    }
    const NO = 120;

    function mO(ss) {
      const Cs = ss.baf2RxState;
      if ("running" === Cs && ss.baf2RxHeat > vO) return {
        label: `${dO}rxState_tooHot`,
        tone: "bad",
        fix: `${dO}rxFix_tooHot`
      };
      switch (Cs) {
        case "running":
          return {
            label: `${dO}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${dO}rxState_idle`, tone: "off", fix: `${dO}rxFix_idle`
          };
        case "scram":
          return {
            label: `${dO}rxState_scram`, tone: "off", fix: ss.baf2RxHeat < GO ? `${dO}rxFix_scramCool` : `${dO}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${dO}rxState_${Cs}`, tone: "off", fix: `${dO}rxFix_${Cs}`
          };
        case "melted":
          return {
            label: `${dO}rxState_melted`, tone: "bad", fix: `${dO}rxFix_melted`
          };
        default:
          return {
            label: `${dO}rxState_${Cs}`, tone: "warn", fix: `${dO}rxFix_${Cs}`
          }
      }
    }

    function jO(ss) {
      const [Cs, ts, ks] = ss.baf2RxStats;
      return {
        fuelHeat: Cs,
        cooling: ts * (ss.baf2RxCryo ? Math.max(1, QO(ss.baf2RxWater / 100)) : 1),
        size: ks
      }
    }

    function sz(ss) {
      var Cs;
      const ts = "idle" === ss.baf2RxState || "running" === ss.baf2RxState && ss.baf2RxHeat <= vO || "scram" === ss.baf2RxState && ss.baf2RxHeat < GO;
      if (0 === (ss.baf2RxFlags & is) || !ss.baf2RxFormed || !ts) return null;
      const {
        fuelHeat: ks,
        cooling: os,
        size: Es
      } = jO(ss), Ps = Math.min(ks, os, Es), Os = iO({
        fuelHeat: ks,
        cooling: os,
        size: Es
      }), zs = "cooling" === Os && !0 === ss.baf2RxCryoOpen && !ss.baf2RxCryo, hs = null !== (Cs = ss.baf2RxCells) && void 0 !== Cs ? Cs : "", ps = ("fuel" === Os || "cooling" === Os && !0 === ss.baf2RxCryo) && hs.length > 0 && !hs.includes(String(0)), xs = zs ? "Cryo" : "scram" === ss.baf2RxState ? "Off" : "";
      return Ps < 12e3 ? {
        key: `${dO}rxGrow_${ps?"full":Os}${xs}`,
        amount: Ps
      } : null
    }

    function Cz(ss, Cs) {
      return ss[0] === Cs[0] && ss[1] === Cs[1] && ss[2] === Cs[2]
    }

    function tz(ss) {
      return [...ss].sort(((ss, Cs) => Number(Cs[2] < Cs[1]) - Number(ss[2] < ss[1])))
    }

    function kz(ss, Cs) {
      return Cs.some((Cs => {
        let [ts, ks] = Cs;
        return !(ks <= 0) && ["edge", "cap", "wall", "inside"].some((Cs => ts === mt(ss, Cs)))
      }))
    }

    function oz(ss, Cs, ts) {
      const ks = ss.baf2RxFuel - ss.baf2RxPu > 0 ? ts : 0;
      return {
        full: ss.baf2RxWaste > Cs - 3,
        fullInS: ks > 0 ? Math.max(0, Cs - ss.baf2RxWaste) / ks : null
      }
    }
    const Ez = {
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

    function Pz(ss) {
      return Oz[ss]
    }
    const Oz = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function zz(ss) {
      let [Cs, ts, ks] = ss;
      return Math.ceil(bO(Cs, ts, ks) * OC.m)
    }

    function hz(ss, Cs) {
      return "battery" === ss ? Cs[0] * Cs[1] * Cs[2] : function(ss) {
        let [Cs, ts, ks] = ss;
        return Cs * ts * ks - Math.max(0, Cs - 2) * Math.max(0, ts - 2) * Math.max(0, ks - 2)
      }(Cs) - 1
    }

    function pz(ss) {
      const Cs = Math.max(0, ss);
      if (Cs < 10) return String(Math.round(10 * Cs) / 10);
      if (Cs < 1e4) return Math.round(Cs).toLocaleString("en-US");
      if (Cs < 1e6) return `${Cs<1e5?(Math.floor(Cs/100)/10).toFixed(1):Math.floor(Cs/1e3)}k`;
      const ts = Cs / 1e6;
      return `${ts<10?(Math.floor(100*ts)/100).toFixed(2):ts<100?(Math.floor(10*ts)/10).toFixed(1):Math.floor(ts)}M`
    }

    function xz(ss) {
      return ss <= 0 ? "0" : ss >= 10 ? String(Math.round(ss)) : ss.toFixed(ss >= 1 ? 1 : 2)
    }

    function Dz(ss) {
      const Cs = Qt(ss, 0),
        ts = Qt(ss, Wt(ss) - 1);
      return {
        lo: [Math.min(Cs[0], ts[0]), Math.min(Cs[1], ts[1]), Math.min(Cs[2], ts[2])],
        hi: [Math.max(Cs[0], ts[0]) + 1, Math.max(Cs[1], ts[1]) + 1, Math.max(Cs[2], ts[2]) + 1]
      }
    }
    const qz = "buildAFactory2Game:",
      fz = [`${qz}colNorth`, `${qz}colEast`, `${qz}colSouth`, `${qz}colWest`];

    function Hz(ss) {
      return function(ss) {
        if (!Number.isFinite(ss)) return "";
        const Cs = Math.max(1, Math.round(ss));
        if (Cs < 60) return `${Cs}s`;
        const ts = Cs % 60;
        return 0 === ts ? Cs / 60 + "m" : `${Math.floor(Cs/60)}m ${ts}s`
      }(function(ss) {
        const Cs = jt.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ss))];
        return Cs > 0 ? jt.NOVA_FOCUS / Cs : 1 / 0
      }(ss))
    }

    function Tz(ss) {
      const Cs = Math.abs(Math.round(ss));
      return Cs < 1e3 ? Math.round(ss).toLocaleString("en-US") : Cs < 1e6 ? `${Cs<1e5?(ss/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ss/1e3)}k` : `${(ss/1e6).toFixed(Cs<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Mz(ss, Cs, ts) {
      if (Pk(Cs) >= 0) {
        const Cs = function(ss, Cs) {
          return ss.find((ss => {
            let {
              focus: ts
            } = ss;
            return ts[0] === Cs[0] && ts[2] === Cs[2] && (Cs[1] === ts[1] || Cs[1] === ts[1] - 1)
          }))
        }(ss, ts);
        if (!Cs) return null;
        const os = function(ss) {
          let Cs = 0,
            ts = 0;
          for (let ks = 0; ks < 4; ks++) Cs += ss.laser[ks] ? 1 : 0, ts += ss.live[ks] ? 1 : 0;
          return {
            lasers: Cs,
            live: ts,
            focusPerS: jt.FOCUS_BY_LASERS[ts],
            drawPerS: jt.LASER_DRAW * ts
          }
        }({
          laser: Cs.lasers,
          live: Cs.live
        });
        if (0 === os.lasers || "noLasers" === Cs.state) return {
          key: `${qz}lookColNoLasers`
        };
        if (0 === os.live) return {
          key: `${qz}lookColOff_blocked`
        };
        if (!(Cs.on && os.live > 0) && ("running" !== (ks = Cs.state) && "slowed" !== ks)) return {
          key: `${qz}lookColOff_${Cs.state}`
        };
        if (os.live < os.lasers) return {
          key: `${qz}lookColLasersSome`,
          params: {
            lasers: String(os.lasers),
            live: String(os.live)
          }
        };
        const Es = Cs.open.filter(Boolean).length;
        return Es < 4 ? {
          key: `${qz}lookColLasersSpots`,
          params: {
            live: String(os.live),
            spots: String(Es),
            time: Hz(os.live)
          }
        } : {
          key: `${qz}lookColLasers`,
          params: {
            live: String(os.live),
            time: Hz(os.live)
          }
        }
      }
      var ks;
      if (!Ok(Cs)) return null;
      const os = function(ss, Cs) {
        for (const ts of ss) {
          const ss = xk(ts.focus, [Cs[0], Cs[1], Cs[2]]);
          if (ss && ss.kx === jt.LASER_D && ts.lasers[ss.dir]) return {
            entry: ts,
            dir: ss.dir
          }
        }
        return null
      }(ss, ts);
      if (!os) return {
        key: `${qz}lookLaserNoCollider`
      };
      const {
        entry: Es,
        dir: Ps
      } = os;
      return Es.open[Ps] ? Es.live[Ps] ? {
        key: Es.on ? `${qz}lookLaserFiring` : `${qz}lookLaserReady`
      } : {
        key: `${qz}lookLaserBlocked`
      } : {
        key: `${qz}lookLaserClosed`
      }
    }

    function wz(ss, Cs) {
      const ts = [];
      for (let ks = 1; ks < jt.LASER_D; ks++) ss & 1 << Cs * (jt.LASER_D - 1) + ks - 1 && ts.push(ks);
      return ts
    }
    const Xz = {
      firing: `${qz}colSlotFiring`,
      ready: `${qz}colSlotReady`,
      blocked: `${qz}colSlotBlocked`,
      empty: `${qz}colSlotEmpty`,
      closed: `${qz}colSlotClosed`
    };

    function Az(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Es = xC(ss),
        Ps = xC(Cs),
        Os = xC(ts),
        zs = Os.filter(Boolean).length,
        hs = Es.filter(Boolean).length,
        ps = [0, 1, 2, 3].map((ss => Ps[ss] ? Es[ss] ? Os[ss] ? ks ? "firing" : "ready" : "blocked" : (ss => wz(os, ss).length > 0)(ss) ? "blocked" : "empty" : "closed")),
        xs = ps.indexOf("blocked"),
        Ds = xs < 0 && hs > 0 ? ps.indexOf("empty") : -1;
      return ps.map(((ss, Cs) => {
        const ts = Cs === xs ? {
          key: `${qz}colSlotClear`
        } : Cs === Ds ? {
          key: `${qz}colSlotAdd`,
          params: {
            time: Hz(Math.min(4, zs + 1))
          }
        } : null;
        return {
          dir: Cs,
          tone: ss,
          title: {
            key: "blocked" !== ss || Es[Cs] ? Xz[ss] : `${qz}colSlotGap`,
            keys: {
              dir: fz[Cs]
            }
          },
          hint: ts
        }
      }))
    }

    function Sz(ss) {
      var Cs;
      return "noPower" === ss.baf2ColState && ss.baf2ColRxState ? mO({
        baf2RxState: ss.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Cs = ss.baf2ColRxHeat) && void 0 !== Cs ? Cs : 0
      }) : null
    }

    function uz(ss) {
      const Cs = xC(ss.baf2ColSpots).filter(Boolean).length,
        ts = xC(ss.baf2ColLive);
      let ks = 0,
        os = 0;
      return xC(ss.baf2ColLasers).forEach(((ss, Cs) => {
        ss && (ks++, os += ts[Cs] ? 0 : 1)
      })), os > 0 ? {
        key: `${qz}colSubSome`,
        params: {
          blocked: String(os),
          lasers: String(ks)
        }
      } : Cs < 4 ? {
        key: `${qz}colSubSpots`,
        params: {
          lasers: String(ks),
          spots: String(Cs)
        }
      } : {
        key: `${qz}colSub`,
        params: {
          lasers: String(ks)
        }
      }
    }

    function nz(ss) {
      const Cs = Sz(ss);
      if ("idle" === ss.baf2ColRxState && Cs) return {
        key: `${qz}colState_noPowerIdle`
      };
      if (Cs) return {
        key: `${qz}colState_noPowerReactor`,
        keys: {
          state: Cs.label
        }
      };
      if ("noInput" !== ss.baf2ColState) return {
        key: `${qz}colState_${ss.baf2ColState}`
      };
      const ts = String(Math.max(0, jt.NOVA_SA - ss.baf2ColSa)),
        ks = String(Math.max(0, jt.NOVA_GD - ss.baf2ColGd));
      return "0" !== ts && "0" !== ks ? {
        key: `${qz}colState_noInput`,
        params: {
          sa: ts,
          gd: ks
        }
      } : "0" !== ts ? {
        key: `${qz}colState_noStarAlloy`,
        params: {
          sa: ts
        }
      } : "0" !== ks ? {
        key: `${qz}colState_noGlowDust`,
        params: {
          gd: ks
        }
      } : {
        key: `${qz}colState_running`
      }
    }

    function vz(ss) {
      return ss.baf2ColP < 0 ? `${qz}colNext` : function(ss) {
        const Cs = ss.baf2ColState;
        return ss.baf2ColP >= 0 && ("blocked" === Cs || "noLasers" === Cs || "noPower" === Cs)
      }(ss) ? `${qz}colStalled` : null === lz(ss) ? `${qz}colMaking` : `${qz}colNovaIn`
    }

    function lz(ss) {
      if (ss.baf2ColP < 0 || ss.baf2ColWant <= 0) return null;
      const Cs = ss.baf2ColFocusPerS * Math.min(1, ss.baf2ColDraw / ss.baf2ColWant);
      return Cs > 0 ? Math.max(0, jt.NOVA_FOCUS - ss.baf2ColP) / Cs : null
    }

    function Vz(ss, Cs) {
      const ts = [];
      for (let ks = 1; ks <= 3; ks++) {
        const os = [ss[0], ss[1] - ks, ss[2]];
        if (!Cs(os)) return ts;
        ts.push(os)
      }
      return []
    }

    function Gz(ss, Cs) {
      const ts = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let ks = 0; ks < 4; ks++) {
        const os = ks,
          Es = pk(ss.focus, os, jt.LASER_D);
        if (ss.lasers[ks] || !ss.open[ks] || !Cs(Es)) continue;
        const Ps = [];
        for (let ts = 1; ts < jt.LASER_D; ts++) {
          const ks = pk(ss.focus, os, ts);
          Cs(ks) || Ps.push(ks)
        }
        ts.supports.push(...Vz(Es, Cs)), 0 === Ps.length ? ts.free.push(Es) : (ts.blocked.push(Es), ts.gaps.push(...Ps))
      }
      return ts
    }
    const az = jt.LASER_D - .25,
      Fz = 4,
      Bz = 2,
      bz = 16;
    const cz = {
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
        blendMode: HO.g.Standard,
        soft: !0
      },
      Kz = {
        green: cz,
        pink: {
          ...cz,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Rz(ss, Cs) {
      const ts = {
        ...Cs.params
      };
      for (const [os, Es] of Object.entries(null !== (ks = Cs.keys) && void 0 !== ks ? ks : {})) {
        var ks;
        ts[os] = ss(Es)
      }
      return ts
    }
    const Lz = "buildAFactory2Game:",
      gz = 2 * jt.LASER_D + 1,
      Uz = jt.LASER_D;

    function yz(ss) {
      return ss(`${Lz}colFocusTip`, {
        need: Tz(jt.NOVA_FOCUS)
      })
    }

    function Wz(ss, Cs) {
      return ss(Cs.key, Rz(ss, Cs))
    }

    function iz(ss) {
      const Cs = ss.getStatus();
      return {
        status: Cs,
        entry: Cs ? ss.entryAtRoot(Cs.baf2ColAt) : void 0
      }
    }

    function rz(ss, Cs) {
      return {
        left: 100 * (Uz + ss) / gz + "%",
        top: 100 * (Uz + Cs) / gz + "%"
      }
    }

    function Zz(ss) {
      let {
        status: Cs,
        entry: ts
      } = ss;
      const ks = xC(Cs.baf2ColLasers),
        os = xC(Cs.baf2ColSpots),
        Es = xC(Cs.baf2ColLive),
        Ps = !0 === (null === ts || void 0 === ts ? void 0 : ts.on),
        Os = jt.LASER_D,
        zs = [];
      for (let qs = 0; qs < 4; qs++) {
        const [ss, , Cs] = hk[qs];
        if (Es[qs]) {
          const ts = 100 * (Os - 1) / gz,
            ks = ss + Cs > 0 ? 100 * (Uz + 1) / gz : 100 * (Uz - (Os - 1)) / gz,
            os = 100 * (Uz + .35) / gz,
            Es = 30 / gz,
            hs = 0 !== ss ? {
              left: `${ks}%`,
              width: `${ts}%`,
              top: `${os}%`,
              height: `${Es}%`
            } : {
              top: `${ks}%`,
              height: `${ts}%`,
              left: `${os}%`,
              width: `${Es}%`
            };
          zs.push((0, xE.jsx)("i", {
            className: xo()("Baf2ColDiagramBeam", {
              Off: !Ps
            }),
            style: hs
          }, `beam${qs}`))
        }
        const ts = ks[qs] ? "Baf2ColDiagramLaser" : os[qs] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        zs.push((0, xE.jsx)("i", {
          className: ts,
          style: rz(ss * Os, Cs * Os)
        }, `spot${qs}`))
      }
      for (let qs = 0; qs < 4; qs++) {
        if (ks[qs] || !os[qs]) continue;
        const [ss, , ts] = hk[qs];
        for (const ks of wz(null !== (hs = Cs.baf2ColGaps) && void 0 !== hs ? hs : 0, qs)) {
          var hs;
          zs.push((0, xE.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: rz(ss * ks, ts * ks)
          }, `gap${qs},${ks}`))
        }
      }
      for (const [qs, , fs] of null !== (ps = null === ts || void 0 === ts ? void 0 : ts.blockers) && void 0 !== ps ? ps : []) {
        var ps, xs, Ds;
        const ss = qs - (null !== (xs = null === ts || void 0 === ts ? void 0 : ts.focus[0]) && void 0 !== xs ? xs : 0),
          Cs = fs - (null !== (Ds = null === ts || void 0 === ts ? void 0 : ts.focus[2]) && void 0 !== Ds ? Ds : 0);
        zs.push((0, xE.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: rz(ss, Cs)
        }, `block${ss},${Cs}`))
      }
      return (0, xE.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [zs, (0, xE.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Qz(ss) {
      let {
        status: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), ks = xC(Cs.baf2ColLive).filter(Boolean).length;
      return (0, xE.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, xE.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: yz(ts),
          children: ts(`${Lz}colLadder`)
        }), (0, xE.jsx)("ul", {
          children: [1, 2, 3, 4].map((ss => (0, xE.jsx)("li", {
            className: xo()({
              On: ss === ks
            }),
            children: ts(`${Lz}colLadderChip`, {
              lasers: String(ss),
              time: Hz(ss)
            })
          }, ss)))
        })]
      })
    }

    function Jz(ss) {
      let {
        item: Cs,
        hO: ts,
        need: ks,
        cap: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), Ps = Math.min(ts, ks);
      return (0, xE.jsxs)("li", {
        className: xo()("Baf2ColTile", {
          Short: ts < ks
        }),
        children: [(0, xE.jsx)(Iz, {
          item: Cs
        }), (0, xE.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Es(`${Lz}colOutOf`, {
            amount: String(Ps),
            cap: String(ks)
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, xE.jsx)("i", {
            style: {
              width: 100 * Ps / ks + "%"
            }
          })
        }), ts > ks && (0, xE.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Es(`${Lz}colIntakeHeld`, {
            amount: String(ts),
            cap: String(os)
          })
        })]
      })
    }

    function Iz(ss) {
      let {
        item: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)();
      return (0, xE.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, xE.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Qo.h)(ts, Cs)
        })]
      })
    }

    function Yz(ss) {
      switch (ss.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function dz(ss) {
      var Cs, ts, os;
      let {
        store: Es,
        close: Ps
      } = ss;
      const {
        t: Os
      } = (0, Ho.F)(), zs = AP(), {
        status: hs,
        entry: ps
      } = function(ss) {
        const [Cs, ts] = (0, ks.useState)((() => iz(ss)));
        return (0, ks.useEffect)((() => (ts(iz(ss)), ss.subscribe((() => {
          ts(iz(ss))
        })))), [ss]), Cs
      }(Es), [xs, Ds] = (0, ks.useState)(null), qs = null === hs || void 0 === hs ? void 0 : hs.baf2ColHold;
      (0, ks.useEffect)((() => {
        Ds(null)
      }), [qs]);
      const fs = (0, ks.useRef)({
          p: -1,
          n: 0
        }),
        Hs = null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.baf2ColP) && void 0 !== Cs ? Cs : -1;
      Hs < fs.current.p && fs.current.n++, fs.current.p = Hs;
      const Ts = (0, ks.useRef)(null),
        [Ms] = (0, ks.useState)((() => {
          return (ss = Es.heldAtOpen()) === tk || ss === kk ? {
            key: `${qz}colBeltItIn`,
            item: ss
          } : null;
          var ss
        }));
      if (!hs) return null;
      const ws = hs.baf2ColMember,
        Xs = hs.baf2ColP >= 0,
        As = function(ss, Cs) {
          if (ss.baf2ColP >= 0 && ss.baf2ColDraw > 0) {
            const Cs = ss.baf2ColWant > 0 ? Math.min(1, ss.baf2ColDraw / ss.baf2ColWant) : 0;
            return {
              focus: ss.baf2ColFocusPerS * Cs,
              draw: ss.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ss.baf2ColState && Cs && Cs.draw > 0 ? {
            ...Cs,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(hs, Ts.current);
      Ts.current = As.draw > 0 ? As : null;
      const Ss = "slowed" === hs.baf2ColState || "noPower" === hs.baf2ColState,
        us = lz(hs),
        ns = null !== xs && void 0 !== xs ? xs : hs.baf2ColHold,
        vs = function(ss) {
          var Cs, ts;
          return "idle" === ss.baf2ColRxState ? null : null !== (Cs = null === (ts = Sz(ss)) || void 0 === ts ? void 0 : ts.fix) && void 0 !== Cs ? Cs : null
        }(hs),
        ls = null === vs && null === Ms ? function(ss) {
          var Cs;
          const ts = ss.baf2ColSentTo;
          if (!ts) return null;
          const ks = null !== (Cs = ss.baf2ColSentHeld) && void 0 !== Cs ? Cs : null;
          return {
            key: null === ks ? `${qz}colNovaSentToMachine` : `${qz}colNovaSentTo`,
            target: ts,
            hO: ks
          }
        }(hs) : null,
        Vs = Xs ? Os(`${Lz}colFocusOf`, {
          focus: Tz(hs.baf2ColP),
          need: Tz(jt.NOVA_FOCUS)
        }) : null;
      return (0, xE.jsx)(OP.c, {
        close: Ps,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, xE.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xE.jsx)(Mo.c, {
                  itemName: sk,
                  amount: 0
                })
              }), (0, xE.jsxs)("div", {
                children: [(0, xE.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Qo.h)(Os, sk)
                }), (0, xE.jsx)("p", {
                  children: Wz(Os, uz(hs))
                })]
              })]
            }), (0, xE.jsx)(zP.e, {
              onClick: Ps
            })]
          }), (0, xE.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, xE.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, xE.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, xE.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Os(vz(hs), {
                    time: null === us ? "" : hE(Os, us)
                  })
                }), (0, xE.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, xE.jsx)("i", {
                    style: {
                      width: (Xs ? 100 * hs.baf2ColP / jt.NOVA_FOCUS : 0) + "%"
                    }
                  }, fs.current.n)
                }), (0, xE.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, xE.jsxs)("span", {
                    title: yz(Os),
                    children: [(0, xE.jsx)("b", {
                      children: Tz(As.focus)
                    }), " ", Os(`${Lz}colFocusPerS`)]
                  }), (0, xE.jsxs)("span", {
                    className: xo()("Baf2ColDraw", {
                      Short: Ss
                    }),
                    children: [(0, xE.jsx)(To.c, {
                      name: "bolt"
                    }), Ss ? Os(`${Lz}colDrawOf`, {
                      draw: Tz(hs.baf2ColDraw),
                      want: Tz(hs.baf2ColWant)
                    }) : Os(`${Lz}colPowerPerS`, {
                      rate: Tz(As.draw)
                    })]
                  }), null !== Vs && (0, xE.jsx)("span", {
                    className: "Soft",
                    children: Vs
                  })]
                })]
              }), (0, xE.jsx)("p", {
                className: xo()("Baf2ColState", Yz(hs)),
                children: Wz(Os, nz(hs))
              }), null !== vs && (0, xE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Os(vs)
              }), null === vs && null !== Ms && (0, xE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Os(Ms.key, {
                  item: (0, Qo.h)(Os, Ms.item)
                })
              }), ls && (0, xE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Os(ls.key, {
                  target: (0, Qo.h)(Os, ls.target),
                  amount: String(null !== (ts = ls.hO) && void 0 !== ts ? ts : 0)
                })
              }), (0, xE.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, xE.jsx)(Jz, {
                  item: tk,
                  hO: hs.baf2ColSa,
                  need: jt.NOVA_SA,
                  cap: jt.SA_CAP
                }), (0, xE.jsx)(Jz, {
                  item: kk,
                  hO: hs.baf2ColGd,
                  need: jt.NOVA_GD,
                  cap: jt.GD_CAP
                }), (0, xE.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, xE.jsx)(Iz, {
                    item: "Nova Matter"
                  }), (0, xE.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Os(`${Lz}colNovaHeld`, {
                      amount: String(hs.baf2ColOut),
                      cap: String(jt.OUT_CAP)
                    })
                  }), ws && (0, xE.jsx)(zP.h, {
                    className: "Baf2ColTake",
                    disabled: 0 === hs.baf2ColOut,
                    onClick: () => {
                      zs.send(qC, {
                        baf2ColAt: hs.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Os(`${Lz}colTake`)
                  })]
                })]
              }), ws && (0, xE.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": ns,
                className: xo()("Baf2ColHold", {
                  On: ns
                }),
                onClick: ss => {
                  ss.detail > 0 && ss.currentTarget.blur(), Ds(!ns), zs.send(qC, {
                    baf2ColAt: hs.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !ns
                  })
                },
                children: [(0, xE.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, xE.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, xE.jsx)("b", {
                    children: Os(`${Lz}colHold`)
                  }), (0, xE.jsx)("span", {
                    children: Os(`${Lz}colHoldNote`)
                  })]
                })]
              })]
            }), (0, xE.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, xE.jsx)(Zz, {
                status: hs,
                entry: ps
              }), (0, xE.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Az(hs.baf2ColLasers, hs.baf2ColSpots, hs.baf2ColLive, As.beamsOn, null !== (os = hs.baf2ColGaps) && void 0 !== os ? os : 0).map((ss => (0, xE.jsxs)("li", {
                  className: ss.tone,
                  children: [(0, xE.jsx)("b", {
                    children: Wz(Os, ss.title)
                  }), null !== ss.hint && (0, xE.jsx)("span", {
                    children: Wz(Os, ss.hint)
                  })]
                }, ss.dir)))
              }), (0, xE.jsx)(Qz, {
                status: hs
              })]
            })]
          })]
        })
      })
    }
    const ez = "buildAFactory2Game:",
      Nz = 36e5,
      mz = 864e5;

    function jz(ss, Cs, ts) {
      return Math.max(0, Math.ceil((ss + Cs - Math.max(ts, ss)) / 1e3))
    }

    function sh(ss) {
      return ss.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Ch(ss) {
      return "Homestead" === ss
    }

    function th(ss) {
      return function(ss) {
        let Cs = 0;
        for (const ts of ss) {
          const ss = /^Island ([1-9]\d{0,5})$/.exec(ts);
          ss && (Cs = Math.max(Cs, Number(ss[1])))
        }
        return `Island ${Cs+1}`
      }(ss.map((ss => ss.baf2IslandName)))
    }

    function kh(ss, Cs) {
      return function(ss) {
        return `${ez}islandsBlocked${ss[0].toUpperCase()}${ss.slice(1)}`
      }("degraded" === ss && 0 === Cs ? "stuck" : ss)
    }

    function oh(ss) {
      return ss.filter((ss => {
        var Cs;
        return !ss.baf2IslandActive && void 0 === ss.baf2IslandUnreadable && void 0 === (null === (Cs = ss.baf2IslandCoop) || void 0 === Cs ? void 0 : Cs.baf2CoopState)
      })).length
    }

    function Eh(ss) {
      return "coopMoving" === ss || "coopUnreachable" === ss
    }

    function Ph(ss, Cs) {
      const ts = Cs > 0;
      return {
        change: null === ss && !ts,
        switch: (null === ss || "degraded" === ss || Eh(ss)) && !ts,
        rename: "loading" !== ss && "degraded" !== ss && "stuck" !== ss
      }
    }

    function Oh(ss, Cs) {
      return void 0 === ss || "corrupt" === ss && Cs
    }
    const zh = no.d + 15e3;

    function hh(ss, Cs, ts) {
      if (null !== ss && void 0 !== ss && ss.untilGone) {
        var ks;
        return !("dismiss" === ss.untilGone && void 0 === (null === (ks = Cs.baf2IslandCoop) || void 0 === ks ? void 0 : ks.baf2CoopState)) && ts - ss.atMs < zh
      }
      return void 0 !== ss && ts - ss.atMs < no.d && Cs.baf2IslandName === ss.from
    }

    function ph(ss) {
      return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.core : "islands" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.backToCore : void 0
    }

    function xh(ss) {
      return `\0${ss}\0`
    }

    function Dh(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ks = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Es of Object.keys(ts)) ks[Es] = xh(Es);
      let os = Object.keys(ks).length > 0 ? ss(Cs, ks) : ss(Cs);
      for (const [Es, Ps] of Object.entries(ts)) os = os.split(xh(Es)).join(Ps);
      return os
    }

    function qh(ss, Cs) {
      return ss ? Cs ? "enabled" : "disabled" : "hidden"
    }
    const fh = {
      removed: `${ez}islandsCoopRemoved`,
      deleted: `${ez}islandsCoopDeleted`,
      notReady: `${ez}islandsCoopNotReady`,
      gone: `${ez}islandsCoopGone`
    };

    function Hh(ss) {
      var Cs;
      return "member" !== (null === (Cs = ss.baf2IslandCoop) || void 0 === Cs ? void 0 : Cs.baf2CoopRole) && "newer" !== ss.baf2IslandUnreadable
    }

    function Th(ss, Cs, ts, ks, os, Es) {
      const Ps = ss.baf2IslandActive,
        Os = ss.baf2IslandUnreadable,
        zs = ss.baf2IslandCoop,
        hs = function(ss, Cs, ts) {
          return {
            switch: ss.switch && void 0 === Cs,
            delete: ss.change && Oh(Cs, ts)
          }
        }(Cs, Os, ks),
        ps = Ps && void 0 !== zs && void 0 === zs.baf2CoopState && "coopUnreachable" === Es,
        xs = {
          switch: qh((!Ps || ps) && void 0 === Os, ps || hs.switch),
          switchLabel: ps ? "tryAgain" : "switch",
          rename: qh(!0, Cs.rename),
          delete: qh(!Ps, hs.delete),
          deleteWaits: !Ps && Oh(Os, ks),
          people: qh(void 0 !== ss.baf2IslandInvitable || os && Ps && void 0 === Os && void 0 === zs, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Ds = !Ps && hs.delete;
      if (void 0 === zs) return ts ? {
        ...xs,
        delete: qh(!Ps, !1),
        deleteWaits: !1,
        note: Ds ? {
          key: `${ez}islandsCoopKeepOwn`
        } : null
      } : xs;
      const qs = zs.baf2CoopState,
        fs = zs.baf2CoopMembers.length > 1,
        Hs = {
          ...xs,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== qs && "member" === zs.baf2CoopRole) return {
        ...Hs,
        dismiss: qh(!0, Cs.rename),
        note: {
          key: fh[qs],
          names: {
            owner: zs.baf2CoopOwner
          }
        }
      };
      if (void 0 !== qs) {
        let ss = {
          key: `${ez}islandsCoopOwnLost`
        };
        return Ds && fs ? ss = {
          key: `${ez}islandsCoopDeleteMembers`
        } : Ds && ts && (ss = {
          key: `${ez}islandsCoopKeepOwn`
        }), {
          ...Hs,
          delete: qh(!Ps, hs.delete && !fs && !ts),
          deleteWaits: xs.deleteWaits && !fs && !ts,
          note: ss
        }
      }
      if ("member" === zs.baf2CoopRole) return {
        ...xs,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: qh(!0, Ps ? Cs.switch : Cs.rename)
      };
      const Ts = zs.baf2CoopManageHere;
      let Ms = null;
      var ws;
      Ts || Ps ? Ds && fs ? Ms = {
        key: `${ez}islandsCoopDeleteMembers`
      } : Ds && ts && (Ms = {
        key: `${ez}islandsCoopKeepOwn`
      }) : Ms = {
        key: null !== (ws = zs.baf2CoopLeft) && void 0 !== ws && ws.length ? `${ez}islandsCoopManageThereClaim` : `${ez}islandsCoopManageThere`
      };
      return {
        ...xs,
        rename: qh(!0, Cs.rename && Ts),
        delete: qh(!Ps, hs.delete && !fs && !ts),
        deleteWaits: xs.deleteWaits && !fs && !ts,
        people: "enabled",
        peopleLabel: "players",
        unshare: qh(Ts && Ps && !fs, Cs.change),
        remove: Ts,
        note: Ms
      }
    }

    function Mh(ss) {
      var Cs;
      const ts = ss.baf2IslandCoop;
      if ("owner" !== (null === ts || void 0 === ts ? void 0 : ts.baf2CoopRole) || void 0 !== ts.baf2CoopState || null === (Cs = ts.baf2CoopLeft) || void 0 === Cs || !Cs.length) return null;
      const ks = ss.baf2IslandActive && ts.baf2CoopManageHere;
      return {
        left: ts.baf2CoopLeft,
        claim: ks,
        goThere: !ks && ts.baf2CoopManageHere
      }
    }

    function wh(ss) {
      return ss.baf2CoopMembers.length >= ss.baf2CoopMax
    }

    function Xh(ss, Cs, ts) {
      return void 0 !== ss && Cs < ss.answer && ts - ss.atMs < no.d
    }
    const Ah = "buildAFactory2Game:";

    function Sh(ss, Cs) {
      return {
        onKeyDown: ts => {
          ts.stopPropagation(), ts.nativeEvent.isComposing || 229 === ts.nativeEvent.keyCode || ("Enter" === ts.key ? (ts.preventDefault(), ss()) : "Escape" === ts.key && (ts.preventDefault(), Cs()))
        }
      }
    }

    function uh(ss) {
      return {
        onKeyDown: Cs => {
          "Escape" !== Cs.key || Cs.nativeEvent.isComposing || (Cs.preventDefault(), Cs.stopPropagation(), ss())
        }
      }
    }

    function nh(ss) {
      ss.currentTarget.select()
    }

    function vh(ss, Cs) {
      (0, ks.useEffect)((() => {
        var ts;
        ss && (null === (ts = Cs.current) || void 0 === ts || ts.scrollIntoView({
          block: "nearest"
        }))
      }), [ss, Cs])
    }

    function lh(ss) {
      const [Cs, ts] = (0, ks.useState)(null);
      return (0, ks.useEffect)((() => {
        const Cs = document.querySelector(".UiRequests"),
          ks = ss.current;
        if (!Cs || !ks || "undefined" === typeof ResizeObserver) return;
        const os = () => {
          const ss = Cs.getBoundingClientRect(),
            os = ks.getBoundingClientRect(),
            Es = ks.parentElement,
            Ps = Es && parseFloat(getComputedStyle(Es).paddingTop) || 0,
            Os = function(ss, Cs, ts, ks) {
              if (!ss || ss.height <= 0 || ss.right <= Cs.left || ss.left >= Cs.right) return null;
              const os = Math.max(ks, ss.bottom + 8);
              return {
                marginTop: Math.round(os - ks),
                maxHeight: Math.max(0, Math.floor(ts - os - ks))
              }
            }(ss, os, window.innerHeight, Ps);
          ts((ss => (null === ss || void 0 === ss ? void 0 : ss.marginTop) === (null === Os || void 0 === Os ? void 0 : Os.marginTop) && (null === ss || void 0 === ss ? void 0 : ss.maxHeight) === (null === Os || void 0 === Os ? void 0 : Os.maxHeight) ? ss : Os))
        };
        os();
        const Es = new ResizeObserver(os);
        return Es.observe(Cs), window.addEventListener("resize", os), () => {
          Es.disconnect(), window.removeEventListener("resize", os)
        }
      }), [ss]), Cs
    }

    function Vh() {
      (0, ks.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Gh(ss) {
      (0, ks.useEffect)((() => {
        var Cs;
        null === (Cs = ss.current) || void 0 === Cs || Cs.focus()
      }), [ss])
    }

    function ah(ss) {
      const [Cs, ts] = (0, ks.useState)(Date.now);
      return (0, ks.useEffect)((() => {
        const Cs = window.setInterval((() => {
          ts(Date.now())
        }), ss);
        return () => {
          window.clearInterval(Cs)
        }
      }), [ss]), Cs
    }

    function Fh(ss) {
      let {
        tier: Cs,
        t: ts
      } = ss;
      const {
        kind: ks,
        short: os
      } = Ts(Cs), Es = qs(Cs, fs), Ps = ts(`${Ah}${Es.key}`, {
        ...Es.params,
        name: ts(`${Ah}${Ms(Cs).nameKey}`)
      });
      return (0, xE.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, xE.jsx)("span", {
          className: xo()("Baf2IslandTierPip", {
            Stage: "tier" !== ks
          }),
          "aria-hidden": "true",
          children: os
        }), Ps]
      })
    }

    function Bh(ss) {
      let {
        note: Cs,
        className: ts,
        t: ks
      } = ss;
      return (0, xE.jsx)("p", {
        className: xo()("Baf2IslandNote", ts),
        children: Dh(ks, Cs.key, Cs.names, Cs.params)
      })
    }
    const bh = "buildAFactory2Game:";

    function ch(ss) {
      let {
        message: Cs,
        arrivedAtMs: ts,
        close: os,
        leave: Es
      } = ss;
      const Ps = AP(),
        {
          t: Os
        } = (0, Ho.F)(),
        zs = ah(1e3),
        hs = (0, ks.useRef)(null);
      Vh(), (0, ks.useEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.focus()
      }), []);
      const ps = jz(ts, Cs.baf2TransferInMs, zs),
        xs = ts + Cs.baf2TransferInMs - 1e3,
        [Ds, qs] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        const ss = window.setTimeout((() => {
          qs(xs)
        }), Math.max(0, xs - Date.now()));
        return () => {
          window.clearTimeout(ss)
        }
      }), [xs]);
      const fs = Ds === xs || zs >= xs,
        Hs = Cs.baf2TransferIsland,
        Ts = Cs.baf2TransferOwner;
      return (0, xE.jsx)(OP.c, {
        close: os,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xE.jsxs)("section", {
          ref: hs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Ts ? Dh(Os, `${bh}islandsTransferOwn`, {
                  island: Hs
                }) : Dh(Os, `${bh}islandsTransfer`, {
                  island: Hs,
                  owner: Ts
                })
              }), (0, xE.jsx)("p", {
                children: fs ? Os(`${bh}islandsTransferNow`) : Os(`${bh}islandsTransferIn`, {
                  time: hE(Os, ps)
                })
              })]
            }), (0, xE.jsx)(zP.e, {
              ariaLabel: Os(`${bh}islandsClose`),
              onClick: os
            })]
          }), !fs && (0, xE.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, xE.jsx)("p", {
              className: "Baf2TransferNote",
              children: Os(`${bh}islandsTransferNote`)
            }), (0, xE.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, xE.jsx)(zP.c, {
                onClick: () => {
                  Ps.send(oC, {
                    baf2CoopAction: "stay"
                  }), Es()
                },
                children: Os(`${bh}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Kh = ts(1762),
      Rh = ts(1353),
      Lh = ts.n(Rh);
    const gh = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Uh = "buildAFactory2Game:",
      yh = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Wh(ss, Cs, ts) {
      return void 0 === Cs ? ts : "string" === typeof Cs ? Cs : Array.isArray(Cs) ? Cs.map((Cs => "string" === typeof Cs ? Cs : "translationKey" in Cs ? ss(Cs.translationKey) : "")).join("") : ss(Cs.translationKey)
    }

    function ih(ss) {
      const Cs = {};
      for (const [ts, ks] of Object.entries(null !== ss && void 0 !== ss ? ss : {})) Cs[ts] = ks < 0 ? zE(ks) : ks.toLocaleString("en-US");
      return Cs
    }

    function rh(ss, Cs) {
      const ts = Cs ? "touch" : "mouse";
      return {
        use: ss(`${Uh}lookUse_${ts}`),
        Use: ss(`${Uh}lookUseStart_${ts}`)
      }
    }
    const Zh = (0, ks.memo)((function(ss) {
      let {
        item: Cs
      } = ss;
      return (0, xE.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, xE.jsx)(Mo.c, {
          itemName: Cs,
          amount: 0
        })
      })
    }));

    function Qh(ss) {
      let {
        label: Cs,
        percent: ts,
        progress: ks
      } = ss;
      return (0, xE.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, xE.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Cs}: ${ks}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": ts,
          children: (0, xE.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${ts}%`
            }
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: ks
        })]
      })
    }

    function Jh(ss) {
      let {
        chips: Cs
      } = ss;
      return (0, xE.jsx)("span", {
        className: "Baf2QuestChips",
        children: Cs.map((ss => {
          let [Cs, ts, ks] = ss;
          const os = ts >= ks;
          return (0, xE.jsxs)("span", {
            className: xo()("Baf2QuestChip", {
              Met: os
            }),
            children: [(0, xE.jsx)(Zh, {
              item: Cs
            }), (0, xE.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: os ? `\u2713${ks}` : `${ts}/${ks}`
            })]
          }, Cs)
        }))
      })
    }

    function Ih(ss, Cs) {
      const {
        key: ts,
        params: ks
      } = qs(Cs, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ss(`${Uh}${ts}`, {
        ...ks,
        name: ss(`${Uh}${Ms(Cs).nameKey}`)
      })
    }

    function Yh(ss) {
      let {
        core: Cs,
        t: ts
      } = ss;
      const [ks, os] = Cs, Es = os > 0 ? Math.floor(100 * ks / os) : 100;
      return (0, xE.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": ts(`${Uh}questCoreLabel`, {
          have: String(ks),
          need: String(os)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Es,
        children: [(0, xE.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: ts(`${Uh}questCore`, {
            percent: String(Es)
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, xE.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Es}%`
            }
          })
        })]
      })
    }

    function dh(ss) {
      let {
        rows: Cs,
        t: ts
      } = ss;
      const ks = Cs.filter((ss => ss.done)).length;
      return (0, xE.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": ts(`${Uh}questStepsProgress`, {
          done: String(ks),
          total: String(Cs.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Cs.length,
        "aria-valuenow": ks,
        children: Cs.map((ss => (0, xE.jsx)("span", {
          className: xo()("Baf2QuestSegment", {
            Done: ss.done,
            Current: ss.current
          })
        }, ss.id)))
      })
    }
    const eh = (0, ks.memo)(mh, Nh);

    function Nh(ss, Cs) {
      const ts = ts => ss.view.itemNames[ts] === Cs.view.itemNames[ts];
      return ss.t === Cs.t && ss.extra === Cs.extra && (null === ss.row.item || ts(ss.row.item)) && ss.row.madeFor.every(ts) && ss.row.also.every(ts) && Lh()(ss.row, Cs.row)
    }

    function mh(ss) {
      let {
        row: Cs,
        view: ts,
        t: ks,
        extra: os
      } = ss;
      const {
        isTouchScreen: Es
      } = (0, zo.j)(["isTouchScreen"]), Ps = Cs.item ? function(ss, Cs, ts) {
        return 1 !== ts && gh.has(ss) ? fo(Cs) : null
      }(Cs.key, Cs.item, Cs.total) : null, Os = Ps ? ks(Ps) : Cs.item ? Wh(ks, ts.itemNames[Cs.item], Cs.item) : "", zs = Cs.also.map((ss => Wh(ks, ts.itemNames[ss], ss))), hs = zs.join(", "), ps = function(ss, Cs) {
        var ts;
        return Cs.length < 2 ? null !== (ts = Cs[0]) && void 0 !== ts ? ts : "" : ss(`${Uh}listAnd`, {
          rest: Cs.slice(0, -1).join(ss(`${Uh}listComma`)),
          last: Cs[Cs.length - 1]
        })
      }(ks, [Os, ...zs]), xs = ks(`${Uh}${Cs.key}`, {
        ...rh(ks, Es),
        ...ih(Cs.params),
        item: Os,
        also: hs,
        itemList: ps,
        total: String(Cs.total)
      }), [Ds, ...qs] = xs.split("\n"), fs = Cs.total > 1 && !Cs.done && !Cs.away;
      return (0, xE.jsxs)("li", {
        className: xo()("Baf2QuestStep", {
          Done: Cs.done,
          Current: Cs.current,
          JustFinished: Cs.justFinished,
          Away: Cs.away
        }),
        children: [!Cs.done && null !== Cs.item && (0, xE.jsx)(Zh, {
          item: Cs.item
        }), (Cs.done || null === Cs.item) && (0, xE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Cs.done ? "\u2713" : "\u25cb"
        }), (0, xE.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xE.jsx)("strong", {
            children: Ds
          }), qs.length > 0 && (0, xE.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: qs.join(" ")
          }), !Cs.done && Cs.madeFor.length > 0 && (0, xE.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: ks("buildAFactory2Game:questRowFor", {
              items: Cs.madeFor.map((ss => Wh(ks, ts.itemNames[ss], ss))).join(" \u2192 ")
            })
          }), fs && (0, xE.jsx)(Qh, {
            label: Ds,
            percent: Math.round(100 * Cs.amount / Cs.total),
            progress: `${Cs.amount.toLocaleString("en-US")}/${Cs.total.toLocaleString("en-US")}`
          }), !Cs.done && !Cs.away && Cs.chips && Cs.chips.length > 0 && (0, xE.jsx)(Jh, {
            chips: Cs.chips
          }), os]
        })]
      })
    }
    const jh = "buildAFactory2Game:",
      sp = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Cp = {
        on: `${jh}tutorialButtonOn`,
        hud: `${jh}tutorialButtonHud`,
        off: `${jh}tutorialButtonOff`
      },
      tp = {
        on: `${jh}tutorialPickedOn`,
        hud: `${jh}tutorialPickedHud`,
        off: `${jh}tutorialPickedOff`
      };
    class kp {
      constructor(ss, Cs, ts) {
        this.requests = ss, this.quests = Cs, this.toasts = ts
      }
      next() {
        const ss = function(ss) {
            return as[(as.indexOf(ss) + 1) % as.length]
          }(this.quests.get().tutorial),
          Cs = this.quests.setTutorial(ss);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ss,
          baf2TutorialSeq: Cs
        }), this.toasts.show({
          baf2ToastText: [(0, rs.Be)({
            translationKey: tp[ss]
          }, rs.I.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function op(ss, Cs) {
      let [ts, ks] = Cs;
      return ss(`${Uh}${ts}`, ih(ks))
    }

    function Ep(ss) {
      let [Cs, ts] = ss;
      return Cs + JSON.stringify(ts)
    }

    function Pp(ss) {
      let {
        goal: Cs,
        t: ts
      } = ss;
      return Cs ? (0, xE.jsx)("span", {
        className: "Baf2BookGoal",
        children: ts(`${Uh}${Cs}`)
      }) : null
    }

    function Op(ss) {
      let {
        view: Cs,
        t: ts
      } = ss;
      if (!Cs.name) return null;
      const ks = co(Cs.rows);
      return (0, xE.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, xE.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: ts(`${Uh}currentQuest`)
        }), (0, xE.jsx)("strong", {
          className: "Baf2BookTitle",
          children: op(ts, Cs.name)
        }), (0, xE.jsx)(Pp, {
          goal: Cs.goal,
          t: ts
        }), ks.length > 1 && (0, xE.jsx)(dh, {
          rows: ks,
          t: ts
        }), (0, xE.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Cs.rows.map((ss => (0, xE.jsx)(eh, {
            row: ss,
            view: Cs,
            t: ts
          }, ss.id)))
        }), Cs.reward && (0, xE.jsxs)("span", {
          className: "Baf2BookReward",
          children: [ts(`${Uh}questReward`), (0, xE.jsx)(Zh, {
            item: Cs.reward
          }), Wh(ts, Cs.itemNames[Cs.reward], Cs.reward)]
        })]
      })
    }

    function zp(ss) {
      let {
        quest: Cs,
        upcoming: ts,
        t: ks
      } = ss;
      return (0, xE.jsxs)("li", {
        className: xo()("Baf2BookQuest", {
          Done: Cs[3],
          Upcoming: ts
        }),
        children: [(0, xE.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Cs[3] ? "\u2713" : "\u25cb"
        }), (0, xE.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, xE.jsx)("strong", {
            className: "Baf2BookTitle",
            children: op(ks, Cs)
          }), (0, xE.jsx)(Pp, {
            goal: Cs[2],
            t: ks
          })]
        })]
      })
    }

    function hp(ss) {
      let {
        done: Cs,
        total: ts,
        t: ks
      } = ss;
      const os = ts > 0 ? Math.round(100 * Cs / ts) : 0,
        Es = ks(`${Uh}questBookChapterProgress`, {
          done: String(Cs),
          total: String(ts)
        });
      return (0, xE.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, xE.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Es,
          "aria-valuemin": 0,
          "aria-valuemax": ts,
          "aria-valuenow": Cs,
          children: (0, xE.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${os}%`
            }
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Es
        })]
      })
    }

    function pp(ss) {
      let {
        view: Cs,
        tier: ts,
        quests: ks,
        t: os
      } = ss;
      const Es = ts === Cs.tier,
        Ps = (null !== ks && void 0 !== ks ? ks : []).filter((ss => !ss[4])),
        Os = (null !== ks && void 0 !== ks ? ks : []).filter((ss => ss[4])),
        zs = Ps.filter((ss => ss[3])).length,
        hs = Es && Cs.name ? Ep(Cs.name) : null,
        ps = Ps.findIndex((ss => !ss[3] && Ep(ss) === hs));
      return (0, xE.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, xE.jsx)("h3", {
            children: Ih(os, ts)
          }), Ps.length > 0 && (0, xE.jsx)(hp, {
            done: zs,
            total: Ps.length,
            t: os
          }), Es && Cs.core && (0, xE.jsx)(Yh, {
            core: Cs.core,
            t: os
          })]
        }), (0, xE.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === ks && Es && (0, xE.jsx)(Op, {
            view: Cs,
            t: os
          }), Ps.map(((ss, ts) => ts === ps ? (0, xE.jsx)(Op, {
            view: Cs,
            t: os
          }, Ep(ss)) : (0, xE.jsx)(zp, {
            quest: ss,
            upcoming: !ss[3],
            t: os
          }, Ep(ss))))]
        }), Es && Cs.side && (0, xE.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, xE.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: os(`${Uh}questSide`)
          }), (0, xE.jsx)("strong", {
            className: "Baf2BookTitle",
            children: op(os, Cs.side.name)
          }), (0, xE.jsx)(Pp, {
            goal: Cs.side.goal,
            t: os
          }), (0, xE.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, xE.jsx)(eh, {
              row: Cs.side.row,
              view: Cs,
              t: os
            })
          })]
        }), Os.length > 0 && (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: os(`${Uh}questBookSidesDone`)
          }), (0, xE.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Os.map((ss => (0, xE.jsx)(zp, {
              quest: ss,
              upcoming: !1,
              t: os
            }, Ep(ss))))
          })]
        })]
      })
    }

    function xp(ss) {
      var Cs, ts, Es;
      let {
        store: Ps,
        tutorial: Os,
        close: zs
      } = ss;
      const {
        t: hs
      } = (0, Ho.F)(), xs = (0, Kh.g)(vo, Ps.get()), Ds = null !== (Cs = xs.tier) && void 0 !== Cs ? Cs : 1, [qs, fs] = (0, ks.useState)(null), Ms = (null === qs || void 0 === qs ? void 0 : qs.at) === Ds ? qs.tier : Ds, ws = (0, ks.useRef)(null), Xs = null !== xs.chapters;
      (0, ks.useEffect)((() => {
        var ss;
        ws.current && (ws.current.scrollTop = 0);
        const Cs = null === (ss = ws.current) || void 0 === ss ? void 0 : ss.querySelector(".Baf2BookQuest.Current");
        if (ws.current && Cs) {
          const ss = Cs.getBoundingClientRect().bottom - ws.current.getBoundingClientRect().bottom;
          ss > 0 && (ws.current.scrollTop += Math.min(ss, Cs.getBoundingClientRect().top - ws.current.getBoundingClientRect().top))
        }
      }), [Ms, Xs]);
      const As = null === (ts = xs.chapters) || void 0 === ts ? void 0 : ts.find((ss => {
        let [Cs] = ss;
        return Cs === Ms
      }));
      return (0, xE.jsx)(OP.c, {
        close: zs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: yh,
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: hs(`${Uh}questBookTitle`)
            }), (0, xE.jsx)(zP.h, {
              className: "Baf2BookTutorialButton",
              disabled: !xs.tutorialKnown,
              ariaLabel: hs(Cp[xs.tutorial]),
              title: hs(Cp[xs.tutorial]),
              onClick: () => {
                Os.next()
              },
              children: (0, xE.jsx)(To.c, {
                name: sp[xs.tutorial]
              })
            }), (0, xE.jsx)(zP.e, {
              onClick: zs
            })]
          }), (0, xE.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": hs(`${Uh}questBookChapters`),
            "data-pad-initial-area": !0,
            children: os.slice(0, ps()).map(((ss, Cs) => {
              const ts = Cs + 1,
                {
                  kind: ks,
                  short: os
                } = Ts(ts),
                Es = Hs(ts, Ds),
                Ps = Es ? hs(`${Uh}coreAtomicHidden`) : Ih(hs, ts);
              return (0, xE.jsx)("li", {
                children: (0, xE.jsx)("button", {
                  type: "button",
                  className: xo()({
                    Stage: "tier" !== ks,
                    Atomic: "atomic" === ks,
                    Current: ts === Ds,
                    Selected: ts === Ms
                  }),
                  disabled: ts > Ds,
                  "aria-pressed": ts === Ms,
                  "aria-label": Ps,
                  title: Es ? void 0 : Ps,
                  onClick: () => {
                    fs({
                      tier: ts,
                      at: Ds
                    })
                  },
                  children: Es ? "?" : os
                })
              }, ss.nameKey)
            }))
          }), (0, xE.jsxs)("div", {
            ref: ws,
            className: "Baf2BookBody",
            children: [Bo(xs) && Ms === Ds && (0, xE.jsx)("p", {
              className: "Baf2BookEmpty",
              children: hs(`${Uh}questBookAllDone`)
            }), (0, xE.jsx)(pp, {
              view: xs,
              tier: Ms,
              quests: null !== (Es = null === As || void 0 === As ? void 0 : As[1]) && void 0 !== Es ? Es : null,
              t: hs
            })]
          })]
        })
      })
    }
    const Dp = "buildAFactory2Game:";

    function qp(ss) {
      let {
        tiers: Cs,
        from: ts,
        tier: ks,
        shown: os,
        Uq: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), Os = Cs.map(((ss, Cs) => {
        const Os = ts + Cs,
          {
            kind: zs,
            short: hs
          } = Ts(Os),
          ps = Hs(Os, ks);
        return (0, xE.jsx)("li", {
          children: (0, xE.jsx)("button", {
            type: "button",
            className: xo()({
              Stage: "tier" !== zs,
              Silhouette: ps,
              Reached: Os <= ks,
              Current: Os === ks,
              Next: Os === ks + 1,
              Selected: Os === os
            }),
            disabled: ps,
            "aria-pressed": Os === os,
            "aria-label": ps ? Ps(`${Dp}coreAtomicHidden`) : void 0,
            title: ps ? void 0 : Ps(`${Dp}${ss.nameKey}`),
            onClick: () => {
              Es(Os)
            },
            children: ps ? "?" : hs
          })
        }, ss.nameKey)
      }));
      return (0, xE.jsx)(xE.Fragment, {
        children: Os
      })
    }

    function fp(ss) {
      let {
        id: Cs,
        label: ts,
        tiers: ks,
        from: os,
        ...Es
      } = ss;
      return (0, xE.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, xE.jsx)("span", {
          id: Cs,
          className: "Baf2CoreLadderLabel",
          children: ts
        }), (0, xE.jsx)("ol", {
          "aria-labelledby": Cs,
          children: (0, xE.jsx)(qp, {
            ...Es,
            tiers: ks,
            from: os
          })
        })]
      })
    }

    function Hp(ss) {
      const {
        t: Cs
      } = (0, Ho.F)(), ts = os.findIndex((ss => void 0 !== ss.stage)), ks = os.findIndex((ss => void 0 !== ss.reactorTier)), Es = ts < 0 ? os : os.slice(0, ts), Ps = ts < 0 ? [] : os.slice(ts, ks < 0 ? void 0 : ks), zs = ks < 0 || !Os() ? [] : os.slice(ks);
      return (0, xE.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, xE.jsx)(fp, {
          ...ss,
          id: "baf2CoreTiersLabel",
          label: Cs(`${Dp}coreTiersLabel`),
          tiers: Es,
          from: 1
        }), Ps.length > 0 && (0, xE.jsx)(fp, {
          ...ss,
          id: "baf2CoreStagesLabel",
          label: Cs(`${Dp}coreStagesLabel`),
          tiers: Ps,
          from: ts + 1
        }), zs.length > 0 && (0, xE.jsx)(fp, {
          ...ss,
          id: "baf2CoreAtomicLabel",
          label: Cs(`${Dp}coreAtomicLabel`),
          tiers: zs,
          from: ks + 1
        })]
      })
    }
    const Tp = "buildAFactory2Game:";

    function Mp(ss) {
      let {
        item: Cs,
        itemNames: ts,
        children: ks
      } = ss;
      return (0, xE.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xE.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, xE.jsx)(wo.c, {
          text: ts[Cs]
        }), ks]
      })
    }

    function wp(ss) {
      const Cs = new Map;
      for (const {
          block: ks
        }
        of ss.newDeposits) {
        var ts;
        Cs.set(ks, (null !== (ts = Cs.get(ks)) && void 0 !== ts ? ts : 0) + 1)
      }
      return [...Cs]
    }

    function Xp(ss) {
      let {
        value: Cs,
        label: ts,
        more: ks
      } = ss;
      return (0, xE.jsxs)("li", {
        children: [(0, xE.jsx)("strong", {
          children: Cs
        }), (0, xE.jsx)("span", {
          children: ts
        }), ks > 0 && (0, xE.jsxs)("em", {
          children: ["+", ks]
        })]
      })
    }

    function Ap(ss) {
      let {
        items: Cs,
        itemNames: ts
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), [Es, Ps] = (0, ks.useState)(null), Os = null !== Es && Cs.includes(Es) ? Es : null;
      return (0, xE.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, xE.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: os(`${Tp}coreRewardUnlocks`)
        }), (0, xE.jsx)("ul", {
          children: Cs.map((ss => (0, xE.jsx)("li", {
            children: (0, xE.jsx)("button", {
              type: "button",
              className: xo()("Baf2PanelIcon", {
                Picked: ss === Os
              }),
              title: (0, Qo.h)(os, ss),
              "aria-label": (0, Qo.h)(os, ss),
              "aria-pressed": ss === Os,
              onClick: () => {
                Ps(ss === Os ? null : ss)
              },
              children: (0, xE.jsx)(Mo.c, {
                itemName: ss,
                amount: 0
              })
            })
          }, ss)))
        }), (0, xE.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Os && (0, xE.jsxs)(xE.Fragment, {
            children: [(0, xE.jsx)(wo.c, {
              text: ts[Os]
            }), " \xb7 ", (0, xE.jsx)(wo.c, {
              text: ts[Vs(Os)]
            })]
          }), null === Os && os(`${Tp}coreRecipeTap`)]
        })]
      })
    }

    function Sp(ss) {
      var Cs, ts;
      let {
        def: ks,
        tier: os,
        itemNames: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), Os = os > 1 ? Ms(os - 1) : void 0, zs = Math.round(2 * ks.islandRadius), hs = Os ? Math.round(2 * Os.islandRadius) : zs, ps = os >= 3 ? Hk(os) : null;
      return (0, xE.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, xE.jsxs)("ul", {
          className: xo()("Baf2CoreStats", {
            Four: null !== ps
          }),
          children: [(0, xE.jsx)(Xp, {
            value: `${zs}\xd7${zs}`,
            label: Ps(`${Tp}coreStatIsland`),
            more: zs - hs
          }), (0, xE.jsx)(Xp, {
            value: String(ks.machineAllowance),
            label: Ps(`${Tp}coreStatMachines`),
            more: ks.machineAllowance - (null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.machineAllowance) && void 0 !== Cs ? Cs : ks.machineAllowance)
          }), (0, xE.jsx)(Xp, {
            value: String(ks.beltAllowance),
            label: Ps(`${Tp}coreStatBelts`),
            more: ks.beltAllowance - (null !== (ts = null === Os || void 0 === Os ? void 0 : Os.beltAllowance) && void 0 !== ts ? ts : ks.beltAllowance)
          }), null !== ps && (0, xE.jsx)(Xp, {
            value: String(ps),
            label: Ps(`${Tp}coreStatStorage`),
            more: ps - (Os ? Hk(os - 1) : ps)
          })]
        }), ks.reward && (0, xE.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xE.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ps(`${Tp}coreRewardItem`)
          }), (0, xE.jsx)(Mp, {
            item: ks.reward,
            itemNames: Es
          })]
        }), ks.newDeposits.length > 0 && (0, xE.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, xE.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ps(ks.newDeposits.length > 1 ? `${Tp}coreRewardDeposits` : `${Tp}coreRewardDeposit`)
          }), wp(ks).map((ss => {
            let [Cs, ts] = ss;
            return (0, xE.jsx)(Mp, {
              item: Cs,
              itemNames: Es,
              children: ts > 1 && ` \xd7${ts}`
            }, Cs)
          }))]
        }), ks.unlocks.length > 0 && (0, xE.jsx)(Ap, {
          items: ks.unlocks,
          itemNames: Es
        }), (0, xE.jsx)(np, {
          tier: os
        })]
      })
    }

    function np(ss) {
      let {
        tier: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), ks = oo[Cs];
      if (!ks) return null;
      const os = ko(Cs, 0, 0).barrierMax !== ko(Cs - 1, 0, 0).barrierMax;
      return (0, xE.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, xE.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: os ? Nk.Chestplate : ek,
            amount: 0
          })
        }), ts(`${Tp}gearPerkLine`, {
          perk: ts(`${Tp}${ks}`)
        })]
      })
    }

    function vp(ss, Cs) {
      return null === ss ? Cs : ss.value
    }

    function lp(ss, Cs, ts, ks) {
      return null === ss || ts - ss.atMs >= ks ? null : Object.is(ss.value, Cs) ? ss.armed ? null : ss : ss.armed ? ss : {
        ...ss,
        armed: !0
      }
    }

    function Vp(ss, Cs) {
      const ts = Cs.filter((Cs => {
        var ts;
        return !1 !== (null === (ts = ss.get(Cs)) || void 0 === ts ? void 0 : ts.value)
      }));
      for (const [ks, os] of ss) os.value && !Cs.includes(ks) && ts.push(ks);
      return ts
    }

    function Gp(ss, Cs) {
      const [ts, os] = (0, ks.useState)((() => new Map)), Es = () => {
        os((Cs => function(ss, Cs, ts, ks) {
          var os;
          let Es = null;
          for (const [Ps, Os] of ss) {
            const os = lp(Os, Cs(Ps), ts, ks);
            os !== Os && (Es ??= new Map(ss), null === os ? Es.delete(Ps) : Es.set(Ps, os))
          }
          return null !== (os = Es) && void 0 !== os ? os : ss
        }(Cs, ss, Date.now(), no.d)))
      };
      (0, ks.useEffect)((() => {
        Es()
      }), [Cs]), (0, ks.useEffect)((() => {
        if (0 === ts.size) return;
        const ss = Math.min(...[...ts.values()].map((ss => ss.atMs))),
          Cs = setTimeout(Es, Math.max(0, ss + no.d - Date.now()) + 1);
        return () => {
          clearTimeout(Cs)
        }
      }), [ts, Cs]);
      return [ts, (Cs, ts) => {
        os((ks => {
          const os = new Map(ks);
          return os.set(Cs, function(ss, Cs, ts) {
            return {
              value: ss,
              atMs: ts,
              armed: !Object.is(ss, Cs)
            }
          }(ts, ss(Cs), Date.now())), os
        }))
      }]
    }
    const ap = "buildAFactory2Game:";

    function Fp(ss) {
      let {
        message: Cs,
        itemNames: ts
      } = ss;
      const os = AP(),
        {
          t: Es
        } = (0, Ho.F)(),
        [Ps, Os] = (0, ks.useState)(!1),
        [zs, hs] = function(ss) {
          const [Cs, ts] = Gp((Cs => ss.includes(Cs)), ss);
          return [Vp(Cs, ss), ts]
        }(Cs.baf2CoreBankPaused),
        ps = new Set(zs),
        xs = [...Cs.baf2CoreBanked];
      for (const ks of ps) xs.some((ss => {
        let [Cs] = ss;
        return Cs === ks
      })) || xs.push([ks, 0]);
      return 0 === xs.length ? null : (0, xE.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, xE.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Ps,
          onClick: () => {
            Os(!Ps)
          },
          children: [(0, xE.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Es(`${ap}coreBankedLater`)
          }), (0, xE.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: xs.map((ss => {
              let [Cs, ts] = ss;
              const ks = ps.has(Cs);
              return (0, xE.jsxs)("span", {
                className: xo()({
                  Paused: ks
                }),
                title: ks ? Es(`${ap}coreBankPausedTag`) : void 0,
                children: [(0, xE.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, xE.jsx)(Mo.c, {
                    itemName: Cs,
                    amount: 0
                  })
                }), ts, ks && (0, xE.jsx)(To.c, {
                  name: "pause"
                })]
              }, Cs)
            }))
          }), (0, xE.jsx)(To.c, {
            name: Ps ? "angle-up" : "angle-down"
          })]
        }), Ps && (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)("ul", {
            children: xs.map((ss => {
              let [Cs, ks] = ss;
              const Ps = ps.has(Cs);
              return (0, xE.jsxs)("li", {
                children: [(0, xE.jsxs)(Mp, {
                  item: Cs,
                  itemNames: ts,
                  children: [(0, xE.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: ks
                  }), Ps && (0, xE.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Es(`${ap}coreBankPausedTag`)
                  })]
                }), (0, xE.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, xE.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === ks,
                    onClick: () => {
                      os.send(Xs, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Cs,
                        baf2CoreAmount: ks
                      })
                    },
                    children: Es(`${ap}coreTake`)
                  }), (0, xE.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      os.send(Xs, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Cs
                      }), hs(Cs, !Ps)
                    },
                    children: Es(Ps ? `${ap}coreBankResume` : `${ap}coreBankStop`)
                  })]
                })]
              }, Cs)
            }))
          }), (0, xE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Es(`${ap}coreBankNote`)
          })]
        })]
      })
    }
    const Bp = "buildAFactory2Game:";

    function bp(ss) {
      const Cs = Math.max(0, Math.floor(ss));
      return `${Math.floor(Cs/60)}:${String(Cs%60).padStart(2,"0")}`
    }

    function cp(ss) {
      let {
        item: Cs
      } = ss;
      return (0, xE.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, xE.jsx)(Mo.c, {
          itemName: Cs,
          amount: 0
        })
      })
    }

    function Kp() {
      return (0, xE.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, xE.jsx)(To.c, {
          name: "bolt"
        })
      })
    }

    function Rp(ss) {
      let {
        charge: Cs,
        hint: ts,
        itemNames: ks
      } = ss;
      const os = AP(),
        {
          t: Es
        } = (0, Ho.F)(),
        [Ps, Os, zs, hs, ps, xs, Ds] = Cs,
        [qs, fs] = function(ss) {
          var Cs;
          const [ts, ks] = Gp((() => ss), ss);
          return [vp(null !== (Cs = ts.get("")) && void 0 !== Cs ? Cs : null, ss), ss => {
            ks("", ss)
          }]
        }(Ds),
        Hs = qs === Ds ? xs : !qs,
        Ts = hs >= ps,
        Ms = Ps.find((ss => {
          let [, Cs, ts] = ss;
          return ts < .9 * Cs
        }));
      let ws = `${Bp}coreChargeWaiting`,
        As = {};
      return Ts ? ws = `${Bp}coreChargeDone` : qs ? ws = `${Bp}coreChargeStopped` : Hs && ts ? (ws = `${Bp}${ts[0]}`, As = {
        item: (0, Qo.h)(Es, ts[1])
      }) : Hs && Ms ? (ws = `${Bp}coreChargeShort`, As = {
        item: (0, Qo.h)(Es, Ms[0])
      }) : Hs && Os > 0 && !zs ? ws = `${Bp}coreChargePower` : Hs && (ws = `${Bp}coreChargeRunning`), (0, xE.jsxs)("div", {
        className: xo()("Baf2CoreCharge", {
          Waiting: !Hs && !Ts,
          Done: Ts
        }),
        children: [(0, xE.jsxs)("h4", {
          children: [Es(`${Bp}coreChargeTitle`), (0, xE.jsx)("span", {
            children: Es(`${Bp}coreChargeProgress`, {
              done: bp(hs),
              need: bp(ps)
            })
          })]
        }), (0, xE.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, xE.jsx)("div", {
            style: {
              width: 100 * Math.min(hs, ps) / ps + "%"
            }
          })
        }), (0, xE.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ps.map((ss => {
            var Cs;
            let [ts, os, Ps] = ss;
            const Os = Ps >= .9 * os;
            return (0, xE.jsxs)("li", {
              className: xo()({
                Done: Os,
                Short: Hs && !Os
              }),
              children: [(0, xE.jsx)(cp, {
                item: ts
              }), (0, xE.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, xE.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xE.jsx)(wo.c, {
                    text: null !== (Cs = ks[ts]) && void 0 !== Cs ? Cs : ts
                  }), (0, xE.jsx)("span", {
                    children: Es(`${Bp}coreChargeItem`, {
                      now: String(Ps),
                      need: String(os)
                    })
                  })]
                }), (0, xE.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, xE.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Ps/os)}%`
                    }
                  })
                })]
              })]
            }, ts)
          })), Os > 0 && (0, xE.jsxs)("li", {
            className: xo()("Baf2CoreChargePower", {
              Short: Hs && !zs
            }),
            children: [(0, xE.jsx)(Kp, {}), (0, xE.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xE.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xE.jsx)("span", {
                  children: Es(`${Bp}coreChargePowerRow`, {
                    power: PC(Os)
                  })
                })
              })
            })]
          })]
        }), (0, xE.jsx)("p", {
          className: "Baf2CoreHint",
          children: Es(ws, As)
        }), !Ts && (Hs || qs) && (0, xE.jsx)("button", {
          type: "button",
          className: xo()("Baf2CoreChargeToggle", {
            Stopped: qs
          }),
          onClick: () => {
            os.send(Xs, {
              baf2CoreAction: "chargePause"
            }), fs(!qs)
          },
          children: Es(qs ? `${Bp}coreChargeRestart` : `${Bp}coreChargeStop`)
        })]
      })
    }

    function Lp(ss) {
      let {
        charge: Cs,
        reached: ts,
        itemNames: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)();
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2CoreCharge", {
          Done: ts
        }),
        children: [(0, xE.jsxs)("h4", {
          children: [os(`${Bp}coreChargeTitle`), (0, xE.jsx)("span", {
            children: os(`${Bp}coreChargeSpecTime`, {
              time: bp(Cs.seconds)
            })
          })]
        }), (0, xE.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Cs.items.map((ss => {
            var Cs;
            let {
              item: Es,
              amount: Ps
            } = ss;
            return (0, xE.jsxs)("li", {
              className: xo()({
                Done: ts
              }),
              children: [(0, xE.jsx)(cp, {
                item: Es
              }), (0, xE.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, xE.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, xE.jsx)(wo.c, {
                    text: null !== (Cs = ks[Es]) && void 0 !== Cs ? Cs : Es
                  }), (0, xE.jsx)("span", {
                    children: os(`${Bp}coreChargeSpecItem`, {
                      need: String(Ps)
                    })
                  })]
                })
              })]
            }, Es)
          })), Cs.powerPerS > 0 && (0, xE.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, xE.jsx)(Kp, {}), (0, xE.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, xE.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, xE.jsx)("span", {
                  children: os(`${Bp}coreChargePowerRow`, {
                    power: PC(Cs.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const gp = "buildAFactory2Game:";

    function Up(ss) {
      let {
        def: Cs,
        reached: ts,
        banked: ks,
        itemNames: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)();
      return (0, xE.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Cs.cost.map((ss => {
          let {
            item: Cs,
            amount: Ps
          } = ss;
          const Os = ts ? 0 : ks(Cs);
          return (0, xE.jsx)("li", {
            children: (0, xE.jsx)(Mp, {
              item: Cs,
              itemNames: os,
              children: (0, xE.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Os > 0 ? Es(`${gp}coreBankedFor`, {
                  amount: String(Os),
                  total: String(Ps)
                }) : `\xd7${Ps}`
              })
            })
          }, Cs)
        }))
      })
    }

    function yp(ss, Cs) {
      if (Cs >= ps()) return ss(`${gp}coreMaxTier`);
      const ts = hs[Cs + 1];
      return ts && !ts.startsWith("upgradeCore") ? ss(`${gp}coreGateQuest`, {
        quest: ss(`${gp}quest_${ts}`)
      }) : ss(`${gp}coreGateClosed`)
    }

    function Wp() {
      const {
        t: ss
      } = (0, Ho.F)(), Cs = AP(), ts = (0, ks.useRef)(null), os = (0, ks.useRef)(Date.now());
      return vh(!0, ts), (0, xE.jsx)("div", {
        ref: ts,
        className: "Baf2CoreGrow",
        children: (0, xE.jsx)(zP.h, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - os.current >= 600 && Cs.send(Xs, {
              baf2CoreAction: "submit"
            })
          },
          children: ss(`${gp}coreGrow`)
        })
      })
    }

    function ip(ss) {
      let {
        message: Cs,
        itemNames: ts,
        next: ks
      } = ss;
      const os = AP(),
        {
          t: Es
        } = (0, Ho.F)(),
        Ps = Cs.baf2CoreTier,
        Os = Cs.baf2CoreReady,
        zs = Cs.baf2CoreNeeds.filter((ss => {
          let [, Cs, ts, ks] = ss;
          return ks > 0 && Cs < ts
        })),
        hs = Cs.baf2CoreNeeds.every((ss => {
          let [, Cs, ts] = ss;
          return Cs >= ts
        })),
        ps = Cs.baf2CoreKeep;
      return (0, xE.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Os && (0, xE.jsx)(Wp, {}), (0, xE.jsx)("h3", {
            children: Es(`${gp}coreBring`)
          }), (0, xE.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Cs.baf2CoreNeeds.map((ss => {
              let [Cs, ks, Ps, Os] = ss;
              return (0, xE.jsxs)("li", {
                className: xo()({
                  Done: ks >= Ps
                }),
                children: [(0, xE.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, xE.jsx)(Mo.c, {
                    itemName: Cs,
                    amount: 0
                  })
                }), (0, xE.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, xE.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, xE.jsx)(wo.c, {
                      text: ts[Cs]
                    }), (0, xE.jsxs)("span", {
                      children: [ks, "/", Ps]
                    })]
                  }), (0, xE.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, xE.jsx)("div", {
                      style: {
                        width: 100 * ks / Ps + "%"
                      }
                    }), Os > 0 && (0, xE.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Os / Ps + "%"
                      }
                    })]
                  })]
                }), Os > 0 && ks < Ps && (0, xE.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    os.send(Xs, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Cs
                    })
                  },
                  children: Es(`${gp}coreDeposit`, {
                    amount: String(Os)
                  })
                })]
              }, Cs)
            }))
          }), Cs.baf2CoreCharge && (0, xE.jsx)(Rp, {
            charge: Cs.baf2CoreCharge,
            hint: Cs.baf2CoreChargeHint,
            itemNames: ts
          }), !Os && zs.length > 1 && (0, xE.jsx)(zP.h, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              os.send(Xs, {
                baf2CoreAction: "submit"
              })
            },
            children: Es(`${gp}coreHandOver`)
          }), !Os && void 0 !== ps && (0, xE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Es(`${gp}coreKeepRest`, {
              item: (0, Qo.h)(Es, ps)
            })
          }), !Os && !hs && 0 === zs.length && void 0 === ps && (0, xE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Es(`${gp}coreNothingHeld`)
          }), (0, xE.jsx)(Fp, {
            message: Cs,
            itemNames: ts
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xE.jsx)("h3", {
            children: Es(`${gp}coreRewards`)
          }), (0, xE.jsx)(Sp, {
            def: ks,
            tier: Ps + 1,
            itemNames: ts
          })]
        })]
      })
    }

    function rp(ss) {
      let {
        message: Cs,
        itemNames: ts,
        shown: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), Es = Cs.baf2CoreTier, Ps = Ms(ks), Os = ks <= Es, zs = new Map(Cs.baf2CoreBanked), hs = !ws(Es, As(Cs)) && ks === Es;
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2CoreBody", {
          Locked: !Os
        }),
        children: [(0, xE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xE.jsx)("h3", {
            children: os(Os ? `${gp}coreItTook` : `${gp}coreItNeeds`)
          }), 0 === Ps.cost.length && (0, xE.jsx)("p", {
            className: "Baf2CoreHint",
            children: os(`${gp}coreTierStart`)
          }), Ps.cost.length > 0 && (0, xE.jsx)(Up, {
            def: Ps,
            reached: Os,
            banked: ss => {
              var Cs;
              return function(ss, Cs, ts, ks) {
                let os = ss;
                for (let Ps = Cs + 2; Ps <= ts; Ps++) {
                  var Es;
                  const ss = Ms(Ps).cost.find((ss => ss.item === ks)),
                    Cs = Math.min(os, null !== (Es = null === ss || void 0 === ss ? void 0 : ss.amount) && void 0 !== Es ? Es : 0);
                  if (Ps === ts) return Cs;
                  os -= Cs
                }
                return 0
              }(null !== (Cs = zs.get(ss)) && void 0 !== Cs ? Cs : 0, Es, ks, ss)
            },
            itemNames: ts
          }), Ps.charge && (0, xE.jsx)(Lp, {
            charge: Ps.charge,
            reached: Os,
            itemNames: ts
          }), hs && (0, xE.jsxs)(xE.Fragment, {
            children: [(0, xE.jsx)("p", {
              className: "Baf2CoreHint",
              children: yp(os, Es)
            }), (0, xE.jsx)(Fp, {
              message: Cs,
              itemNames: ts
            })]
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, xE.jsx)("h3", {
            children: os(Os ? `${gp}coreGave` : `${gp}coreLockedRewards`)
          }), (0, xE.jsx)(Sp, {
            def: Ps,
            tier: ks,
            itemNames: ts
          })]
        })]
      })
    }

    function Zp(ss, Cs) {
      const {
        key: ts,
        params: ks
      } = qs(Cs - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ss(`${gp}${ts}`, ks)
    }
    const Qp = "buildAFactory2Game:",
      Jp = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Ip = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Yp(ss) {
      let {
        view: Cs,
        close: ts,
        askIslands: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), [Ps, Os] = (0, ks.useState)(!1);
      (0, ks.useEffect)((() => {
        if (!Ps) return;
        const ss = window.setTimeout((() => {
          Os(!1)
        }), no.d);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Ps]);
      const {
        message: zs,
        itemNames: hs
      } = Cs, ps = zs.baf2CoreTier, xs = Ms(ps), Ds = ws(ps, As(zs)), [Hs, Ts] = zs.baf2CoreMachines, [Xs, Ss] = zs.baf2CoreBelts, us = zs.baf2CoreStorage, ns = zs.baf2CoreReady, [vs, ls] = (0, ks.useState)(null), Vs = (null === vs || void 0 === vs ? void 0 : vs.at) === ps && vs.ready === ns ? vs.tier : Ds ? ps + 1 : ps;
      let Gs = "coreTierLocked";
      Vs <= ps ? Gs = "coreTierReached" : Vs === ps + 1 && (Gs = "coreTierNext");
      const as = Es(`${Qp}${Ms(Vs).nameKey}`),
        Fs = Vs === ps + 1 ? Ds : null,
        Bs = qs(Vs, {
          tier: Gs,
          stage: Jp[Gs],
          atomic: Ip[Gs]
        }),
        bs = Es(`${Qp}${Bs.key}`, {
          ...Bs.params,
          name: as
        }),
        cs = qs(ps, fs),
        Ks = Es(`${Qp}${cs.key}`, {
          ...cs.params,
          name: Es(`${Qp}${xs.nameKey}`)
        });
      return (0, xE.jsx)(OP.c, {
        close: ts,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Es(`${Qp}coreTitle`)
              }), void 0 !== zs.baf2CoreIslandName && (0, xE.jsx)("p", {
                className: "Baf2CoreIsland",
                children: zs.baf2CoreIslandName
              }), (0, xE.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, xE.jsx)("span", {
                  children: Ks
                }), (0, xE.jsx)("span", {
                  className: xo()({
                    Full: Hs >= Ts
                  }),
                  children: Es(`${Qp}coreMachineCount`, {
                    amount: String(Hs),
                    total: String(Ts)
                  })
                }), (0, xE.jsx)("span", {
                  className: xo()({
                    Full: Xs >= Ss
                  }),
                  children: Es(`${Qp}coreBeltCount`, {
                    amount: String(Xs),
                    total: String(Ss)
                  })
                }), void 0 !== us && (0, xE.jsx)("span", {
                  className: xo()({
                    Full: us[0] >= us[1]
                  }),
                  children: Es(`${Qp}coreStorageCount`, {
                    amount: String(us[0]),
                    total: String(us[1])
                  })
                })]
              })]
            }), (0, xE.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [zs.baf2CoreIslands && (0, xE.jsx)(zP.c, {
                className: "Baf2CoreIslandsButton",
                disabled: Ps,
                onClick: () => {
                  Os(!0), os()
                },
                children: Es(`${Qp}islandsOpenButton`)
              }), (0, xE.jsx)(zP.e, {
                onClick: ts
              })]
            })]
          }), (0, xE.jsx)(Hp, {
            tier: ps,
            shown: Vs,
            Uq: ss => {
              ls({
                tier: ss,
                at: ps,
                ready: ns
              })
            }
          }), (0, xE.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [bs, Vs > ps + 1 && (0, xE.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Zp(Es, Vs)
            })]
          }), 6 === Vs && Vs > ps && (0, xE.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Es(`${Qp}coreStagesNote`)
          }), 11 === Vs && Vs > ps && (0, xE.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Es(`${Qp}coreAtomicNote`)
          }), Fs && (0, xE.jsx)(ip, {
            message: zs,
            itemNames: hs,
            next: Fs
          }), !Fs && (0, xE.jsx)(rp, {
            message: zs,
            itemNames: hs,
            shown: Vs
          })]
        })
      })
    }
    const dp = {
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
    const ep = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: eo,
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

    function Np(ss) {
      return ss.baf2DropCometOreOnly ? "dropCometOre" : ss.baf2DropCometIsotope ? "seed" === ss.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function mp(ss) {
      let {
        message: Cs,
        quests: ts,
        close: os,
        leave: Es
      } = ss;
      const Ps = AP(),
        {
          t: Os
        } = (0, Ho.F)(),
        zs = (0, Kh.g)(vo, ts.get()),
        hs = function(ss) {
          var Cs;
          if (!Fs(ss.tutorial)) return null;
          const ts = ss.rows.find((ss => ss.current)),
            ks = ts ? dp[ts.key] : void 0;
          return null !== (Cs = null !== ks && void 0 !== ks ? ks : ss.side ? dp[ss.side.row.key] : void 0) && void 0 !== Cs ? Cs : null
        }(zs),
        ps = null === zs.tier || jo(zs.tier),
        xs = ps ? ep : ep.filter((ss => {
          let {
            item: Cs
          } = ss;
          return Cs !== eo
        })),
        [Ds, qs] = (0, ks.useState)(null),
        fs = null !== Ds && void 0 !== Ds ? Ds : !Cs.baf2DropFoundSalvage && ps,
        Hs = Cs.baf2DropRuinDistance,
        Ts = Cs.baf2DropComet,
        Ms = Cs.baf2DropOldWorks,
        ws = Cs.baf2DropGrove,
        Xs = function(ss) {
          return 2 + Number(void 0 !== ss.baf2DropComet) + Number(!!ss.baf2DropOwedComet || void 0 !== ss.baf2DropOwedWaitMinutes) + Number(void 0 !== ss.baf2DropDigDistance) + Number(void 0 !== ss.baf2DropOldWorks) + Number(void 0 !== ss.baf2DropGrove)
        }(Cs),
        As = ss => {
          Ps.send("baf2Drop", {
            baf2DropTo: ss
          }), Es()
        };
      let Ss = Os("buildAFactory2Game:dropRuinNone");
      if (null !== Hs) {
        let ss = Cs.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Cs.baf2DropRuinOldWorks && (ss = "dropRuinOldWorks");
        const ts = void 0 === Cs.baf2DropRuinCluster ? Os("buildAFactory2Game:dropRuinOpen") : Os("buildAFactory2Game:dropRuinCluster", {
          count: String(Cs.baf2DropRuinCluster)
        });
        Ss = `${Os(`buildAFactory2Game:${ss}`,{distance:String(Hs)})} ${ts}`
      }
      let us = Os("buildAFactory2Game:dropBelowDescription");
      void 0 !== Cs.baf2DropBelowLook && (us = Os("buildAFactory2Game:dropBelowLook", {
        look: Os(Cs.baf2DropBelowLook)
      }));
      const ns = "buildAFactory2Game:wildsRegion_survivorGrove" === Cs.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        vs = hE(Os, 60 * function(ss) {
          const [Cs, ts] = (0, ks.useState)((() => Date.now())), [os, Es] = (0, ks.useState)(Cs);
          return (0, ks.useEffect)((() => {
            const ss = Date.now();
            ts(ss), Es(ss)
          }), [ss]), (0, ks.useEffect)((() => {
            const ss = window.setInterval((() => {
              Es(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ss)
            }
          }), []), Math.max(1, ss.baf2DropRenewMinutes - Math.floor((os - Cs) / 6e4))
        }(Cs)),
        ls = function(ss, Cs, ts) {
          return "ruin" === ss && !ts || "owed" === ss && !Cs.baf2DropOwedComet ? null : ss
        }(hs, Cs, null !== Hs),
        Vs = function(ss) {
          for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
          return xo()("Baf2DropTile", ...ts, {
            Wanted: ls === ss
          })
        };
      return (0, xE.jsx)(OP.c, {
        close: os,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, xE.jsxs)("section", {
          className: xo()("Baf2Panel Baf2DropMap", {
            Many: Xs >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Os("buildAFactory2Game:dropMapTitle")
              }), (0, xE.jsx)("p", {
                children: Os("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, xE.jsx)(zP.e, {
              onClick: os
            })]
          }), (0, xE.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Ts && (0, xE.jsxs)(zP.x, {
              className: Vs("comet", "Baf2DropComet"),
              onClick: () => {
                As("comet")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropComet")
              }), (0, xE.jsx)("span", {
                children: Os(`buildAFactory2Game:${Np(Cs)}`, {
                  distance: String(Ts)
                })
              })]
            }), Cs.baf2DropOwedComet && (0, xE.jsxs)(zP.x, {
              className: Vs("owed", "Baf2DropComet"),
              onClick: () => {
                As("owed")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropOwedComet")
              }), (0, xE.jsx)("span", {
                children: Cs.baf2DropOwedIsotope ? Os("buildAFactory2Game:dropOwedIsotopeDescription") : Os("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Cs.baf2DropOwedWaitMinutes && (0, xE.jsxs)(zP.x, {
              className: Vs("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropOwedComet")
              }), (0, xE.jsx)("span", {
                children: Os("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Cs.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, xE.jsxs)(zP.c, {
              className: Vs("below"),
              onClick: () => {
                As("below")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropBelow")
              }), (0, xE.jsx)("span", {
                children: us
              })]
            }), void 0 !== Cs.baf2DropDigDistance && (0, xE.jsxs)(zP.o, {
              className: Vs("dig"),
              onClick: () => {
                As("dig")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropDig")
              }), (0, xE.jsx)("span", {
                children: Os("buildAFactory2Game:dropDigDescription", {
                  distance: String(Cs.baf2DropDigDistance),
                  y: zE(Cs.baf2DropDigY)
                })
              })]
            }), void 0 !== ws && (0, xE.jsxs)(zP.o, {
              className: Vs("grove", "Baf2DropGrove"),
              onClick: () => {
                As("grove")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropGrove")
              }), (0, xE.jsx)("span", {
                children: Os(`buildAFactory2Game:${ns}`, {
                  distance: String(ws)
                })
              })]
            }), (0, xE.jsxs)(zP.h, {
              className: Vs("ruin"),
              disabled: null === Hs,
              onClick: () => {
                As("ruin")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropRuin")
              }), (0, xE.jsx)("span", {
                children: Ss
              })]
            }), void 0 !== Ms && (0, xE.jsxs)(zP.H, {
              className: Vs("works"),
              onClick: () => {
                As("works")
              },
              children: [(0, xE.jsx)("strong", {
                children: Os("buildAFactory2Game:dropOldWorks")
              }), (0, xE.jsx)("span", {
                children: Os("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Ms)
                })
              })]
            })]
          }), (0, xE.jsx)("p", {
            className: "Baf2DropRenew",
            children: Os("buildAFactory2Game:dropRenew", {
              time: vs
            })
          }), (0, xE.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: fs,
            onToggle: ss => {
              ss.currentTarget.open !== fs && qs(ss.currentTarget.open)
            },
            children: [(0, xE.jsx)("summary", {
              children: Os("buildAFactory2Game:dropSalvageWhat")
            }), (0, xE.jsx)("p", {
              children: Os("buildAFactory2Game:dropSalvageIntro")
            }), (0, xE.jsx)("ul", {
              children: xs.map((ss => {
                let {
                  item: Cs,
                  nameKey: ts,
                  useKey: ks,
                  params: os
                } = ss;
                return (0, xE.jsxs)("li", {
                  children: [(0, xE.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, xE.jsx)(Mo.c, {
                      itemName: Cs,
                      amount: 0
                    })
                  }), (0, xE.jsxs)("span", {
                    children: [(0, xE.jsx)("strong", {
                      children: Os(ts)
                    }), ": ", Os(ks, os)]
                  })]
                }, Cs)
              }))
            })]
          })]
        })
      })
    }
    const jp = "buildAFactory2Game:";

    function sx(ss, Cs) {
      return ss.sendIslandEdit(oC, {
        baf2CoopAction: "leave",
        baf2IslandId: Cs.baf2IslandId
      })
    }

    function Cx(ss) {
      let {
        card: Cs,
        canRename: ts,
        done: os,
        t: Es
      } = ss;
      const Ps = AP(),
        [Os, zs] = (0, ks.useState)(Cs.baf2IslandName),
        hs = sh(Os),
        ps = "" === hs || Ch(hs),
        xs = () => {
          !ps && ts && (hs !== Cs.baf2IslandName ? os(Ps.sendIslandEdit(kC, {
            baf2IslandsAction: "rename",
            baf2IslandId: Cs.baf2IslandId,
            baf2IslandName: hs
          })) : os(null))
        },
        Ds = () => {
          os(null)
        };
      return (0, xE.jsxs)("div", {
        className: "Baf2IslandForm",
        ...uh(Ds),
        children: [(0, xE.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Es(`${jp}islandsRenameLabel`), (0, xE.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Os,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nh,
            onChange: ss => {
              zs(ss.target.value)
            },
            ...Sh(xs, Ds)
          })]
        }), "" === hs && (0, xE.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Es(`${jp}islandsRenameEmpty`)
        }), Ch(hs) && (0, xE.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Es(`${jp}islandsNameReserved`)
        }), (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xE.jsx)(zP.o, {
            disabled: ps || !ts,
            onClick: xs,
            children: Es(`${jp}islandsRenameSave`)
          }), (0, xE.jsx)(zP.c, {
            onClick: Ds,
            children: Es(`${jp}islandsCancel`)
          })]
        })]
      })
    }

    function tx(ss) {
      let {
        card: Cs,
        canDelete: ts,
        done: os,
        t: Es
      } = ss;
      const Ps = AP(),
        [Os, zs] = (0, ks.useState)(""),
        hs = function(ss, Cs) {
          return sh(ss).toLowerCase() === sh(Cs).toLowerCase()
        }(Os, Cs.baf2IslandName),
        ps = () => {
          hs && ts && os(Ps.sendIslandEdit(kC, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Cs.baf2IslandId
          }))
        },
        xs = () => {
          os(null)
        },
        Ds = xh("name"),
        [qs, fs = ""] = Es(`${jp}islandsDeleteConfirm`, {
          name: Ds
        }).split(Ds);
      return (0, xE.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...uh(xs),
        children: [(0, xE.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, xE.jsxs)("span", {
            children: [qs, (0, xE.jsx)("strong", {
              children: Cs.baf2IslandName
            }), fs]
          }), (0, xE.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Os,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: nh,
            onChange: ss => {
              zs(ss.target.value)
            },
            ...Sh(ps, xs)
          })]
        }), Mh(Cs) && (0, xE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Es(`${jp}islandsDeleteLeftBack`)
        }), (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, xE.jsx)(zP.H, {
            disabled: !hs || !ts,
            onClick: ps,
            children: Es(`${jp}islandsDeleteForGood`)
          }), (0, xE.jsx)(zP.c, {
            onClick: xs,
            children: Es(`${jp}islandsCancel`)
          })]
        })]
      })
    }

    function kx(ss) {
      let {
        members: Cs,
        t: ts
      } = ss;
      const ks = Cs.length;
      return (0, xE.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, xE.jsxs)("span", {
          children: [1 === ks ? ts(`${jp}islandsPlayersOne`) : ts(`${jp}islandsPlayers`, {
            count: String(ks)
          }), " "]
        }), Cs.map(((ss, Cs) => (0, xE.jsxs)("span", {
          className: xo()("Baf2IslandMember", {
            Here: ss.baf2MemberHere
          }),
          title: ss.baf2MemberHere ? ts(`${jp}islandsPlayerHere`) : void 0,
          children: [ss.baf2MemberName, Cs < ks - 1 ? ", " : ""]
        }, ss.baf2MemberKey)))]
      })
    }

    function ox(ss) {
      let {
        card: Cs,
        answered: ts,
        nowMs: os,
        t: Es
      } = ss;
      const Ps = AP(),
        [Os, zs] = (0, ks.useState)(new Map),
        hs = Mh(Cs);
      if (!hs) return null;
      return (0, xE.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, xE.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Es(`${jp}islandsLeftTitle`)
        }), (0, xE.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: hs.left.map((ss => {
            const ks = ss.baf2LeftKey,
              ps = Xh(Os.get(ks), ts, os),
              xs = function(ss) {
                return 1 === ss ? [`${ez}islandsLeftItemsOne`] : [`${ez}islandsLeftItems`, {
                  count: String(ss)
                }]
              }(ss.baf2LeftItems);
            return (0, xE.jsx)("li", {
              className: xo()("Baf2IslandPerson", {
                Pending: ps
              }),
              children: (0, xE.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xE.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2LeftName
                }), (0, xE.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Es(xs[0], xs[1])
                }), hs.claim && (0, xE.jsx)(zP.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: ps,
                  onClick: () => {
                    (ss => {
                      const ts = Ps.sendIslandEdit(oC, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Cs.baf2IslandId,
                        baf2LeftKey: ss
                      });
                      zs((Cs => new Map(Cs).set(ss, {
                        atMs: Date.now(),
                        answer: ts
                      })))
                    })(ks)
                  },
                  children: Es(`${jp}islandsClaim`)
                })]
              })
            }, ks)
          }))
        }), hs.goThere && (0, xE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Es(`${jp}islandsClaimGoThere`)
        })]
      })
    }

    function Ex(ss) {
      let {
        card: Cs,
        view: ts,
        blocked: os,
        maxIslands: Es,
        answered: Ps,
        nowMs: Os,
        done: zs,
        openSocial: hs,
        t: ps
      } = ss;
      const xs = AP(),
        [Ds, qs] = (0, ks.useState)(new Map),
        [fs, Hs] = (0, ks.useState)(new Map),
        [Ts, Ms] = (0, ks.useState)(null),
        ws = (0, ks.useRef)(null);
      Gh(ws);
      const Xs = Cs.baf2IslandId,
        As = Cs.baf2IslandCoop,
        Ss = null !== As && void 0 !== As && As.baf2CoopMembers.some((ss => ss.baf2MemberKey === Ts)) ? Ts : null,
        us = function(ss, Cs) {
          const ts = ss.baf2IslandCoop;
          return ts && wh(ts) || null !== Cs ? void 0 : ss.baf2IslandInvitable
        }(Cs, os),
        ns = function(ss, Cs) {
          const ts = ss.baf2IslandCoop;
          return ts && wh(ts) ? {
            key: `${ez}islandsCoopFull`,
            params: {
              max: String(ts.baf2CoopMax)
            }
          } : void 0 !== ss.baf2IslandInvitable && null === Cs || ts && !ts.baf2CoopManageHere ? null : "degraded" === Cs || "stuck" === Cs ? {
            key: `${ez}islandsInviteNotLoaded`
          } : null === Cs || function(ss) {
            return "notHome" === ss || "wilds" === ss || "visiting" === ss
          }(Cs) || Eh(Cs) ? {
            key: `${ez}islandsInviteGoThere`
          } : {
            key: `${ez}islandsInviteBusy`
          }
        }(Cs, os),
        vs = () => {
          var ss;
          Ms(null), null === (ss = ws.current) || void 0 === ss || ss.focus()
        };
      return (0, xE.jsxs)("div", {
        ref: ws,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...uh(null === Ss ? zs : vs),
        children: [As && (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: ps(`${jp}islandsPlayersTitle`, {
              count: String(As.baf2CoopMembers.length),
              max: String(As.baf2CoopMax)
            })
          }), (0, xE.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: As.baf2CoopMembers.map(((ss, Cs) => {
              const ks = ss.baf2MemberKey,
                os = Xh(Ds.get(ks), Ps, Os);
              return (0, xE.jsxs)("li", {
                className: xo()("Baf2IslandPerson", {
                  Pending: os
                }),
                children: [(0, xE.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, xE.jsx)("span", {
                    className: xo()("Baf2IslandPersonName", {
                      Here: ss.baf2MemberHere
                    }),
                    children: ss.baf2MemberName
                  }), ss.baf2MemberHere && (0, xE.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: ps(`${jp}islandsPlayerHere`)
                  }), 0 === Cs && (0, xE.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: ps(`${jp}islandsPlayerOwner`)
                  }), ts.remove && Cs > 0 && !os && Ss !== ks && (0, xE.jsx)(zP.K, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ss;
                      Ms(ks), null === (ss = ws.current) || void 0 === ss || ss.focus()
                    },
                    children: ps(`${jp}islandsRemove`)
                  })]
                }), Ss === ks && (0, xE.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, xE.jsx)("p", {
                    children: Dh(ps, `${jp}islandsRemoveConfirm`, {
                      player: ss.baf2MemberName
                    })
                  }), (0, xE.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, xE.jsx)(zP.H, {
                      onClick: () => {
                        (ss => {
                          const Cs = xs.sendIslandEdit(oC, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Xs,
                            baf2MemberKey: ss.baf2MemberKey
                          });
                          qs((ts => new Map(ts).set(ss.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Cs
                          }))), vs()
                        })(ss)
                      },
                      children: ps(`${jp}islandsRemoveYes`)
                    }), (0, xE.jsx)(zP.c, {
                      onClick: vs,
                      children: ps(`${jp}islandsCancel`)
                    })]
                  })]
                })]
              }, ks)
            }))
          })]
        }), (void 0 !== us || null !== ns) && (0, xE.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ps(`${jp}islandsInviteTitle`)
        }), !As && (void 0 !== us || null !== ns) && (0, xE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ps(`${jp}islandsInviteShareNote`)
        }), 0 === (null === us || void 0 === us ? void 0 : us.length) && (0, xE.jsx)(Px, {
          openSocial: hs,
          t: ps
        }), void 0 !== us && us.length > 0 && (0, xE.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: us.map((ss => {
            const Cs = !0 === ss.baf2InvitableSent || Xh(fs.get(ss.baf2InvitableId), Ps, Os);
            return (0, xE.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, xE.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, xE.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2InvitableName
                }), ss.baf2InvitableFull && !Cs && (0, xE.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ps(`${jp}islandsInviteTheirFull`, {
                    max: String(Es)
                  })
                }), (Cs || !ss.baf2InvitableFull) && (0, xE.jsx)(zP.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: Cs,
                  onClick: () => {
                    (ss => {
                      const Cs = xs.sendIslandEdit(oC, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Xs,
                        baf2InvitableId: ss
                      });
                      Hs((ts => new Map(ts).set(ss, {
                        atMs: Date.now(),
                        answer: Cs
                      })))
                    })(ss.baf2InvitableId)
                  },
                  children: ps(Cs ? `${jp}islandsInvited` : `${jp}islandsInvite`)
                })]
              })
            }, ss.baf2InvitableId)
          }))
        }), ns && (0, xE.jsx)(Bh, {
          note: ns,
          t: ps
        }), (0, xE.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xE.jsx)(zP.c, {
            onClick: zs,
            children: ps(`${jp}islandsDone`)
          })
        })]
      })
    }

    function Px(ss) {
      let {
        openSocial: Cs,
        t: ts
      } = ss;
      return (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ts(Cs ? `${jp}islandsInviteNobody` : `${jp}islandsInviteNobodyGuest`)
        }), Cs && (0, xE.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, xE.jsx)(zP.c, {
            onClick: Cs,
            children: ts("socialBar:social")
          })
        })]
      })
    }

    function Ox(ss) {
      let {
        className: Cs,
        text: ts,
        ConfirmButton: os,
        confirmLabel: Es,
        canConfirm: Ps,
        send: Os,
        done: zs,
        t: hs
      } = ss;
      const ps = (0, ks.useRef)(null);
      Gh(ps);
      const xs = () => {
        zs(null)
      };
      return (0, xE.jsxs)("div", {
        ref: ps,
        tabIndex: -1,
        className: xo()("Baf2IslandForm", Cs),
        ...uh(xs),
        children: [(0, xE.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ts
        }), (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xE.jsx)(os, {
            disabled: !Ps,
            onClick: () => {
              Ps && zs(Os())
            },
            children: Es
          }), (0, xE.jsx)(zP.c, {
            onClick: xs,
            children: hs(`${jp}islandsCancel`)
          })]
        })]
      })
    }

    function zx(ss) {
      return "hidden" !== ss
    }

    function hx(ss) {
      var Cs, ts;
      let {
        card: os,
        keepOwn: Es,
        blocked: Ps,
        maxIslands: Os,
        serverNowMs: zs,
        nowMs: hs,
        actions: ps,
        full: xs,
        waits: Ds,
        answered: qs,
        mode: fs,
        setMode: Hs,
        pending: Ts,
        onSent: Ms,
        switchTo: ws,
        leave: Xs,
        coopOn: As,
        openSocial: Ss,
        t: us
      } = ss;
      const ns = AP(),
        vs = os.baf2IslandActive,
        ls = vs ? null : function(ss, Cs) {
          if (ss <= 0) return null;
          const ts = Cs - ss;
          if (ts < oE) return [`${ez}islandsPlayedJustNow`];
          if (ts < Nz) return [`${ez}islandsPlayedMinutes`, {
            minutes: String(Math.floor(ts / oE))
          }];
          if (ts < mz) return [`${ez}islandsPlayedHours`, {
            hours: String(Math.floor(ts / Nz))
          }];
          const ks = Math.floor(ts / mz);
          return 1 === ks ? [`${ez}islandsPlayedDay`] : [`${ez}islandsPlayedDays`, {
            days: String(ks)
          }]
        }(os.baf2IslandLastPlayedMs, zs),
        Vs = void 0 === (Gs = os.baf2IslandItems) ? null : 0 === Gs ? [`${ez}islandsItemsNone`] : 1 === Gs ? [`${ez}islandsItemsOne`] : [`${ez}islandsItems`, {
          count: String(Gs)
        }];
      var Gs;
      const as = function(ss) {
          return ss ? 1 === ss ? [`${ez}islandsWaitingOne`] : [`${ez}islandsWaiting`, {
            count: String(ss)
          }] : null
        }(os.baf2IslandWaiting),
        Fs = os.baf2IslandUnreadable,
        Bs = os.baf2IslandCoop,
        bs = Th(os, ps, Es, xs, As, Ps),
        cs = (0, ks.useRef)(null);
      vh(null !== fs, cs);
      const Ks = () => {
          var ss;
          Hs(null), null === (ss = cs.current) || void 0 === ss || ss.focus()
        },
        Rs = (ss, Cs) => {
          Ks(), null !== ss && Ms(ss, Cs)
        },
        Ls = (ss, Cs) => us(`${jp}${ss}`, {
          time: hE(us, Cs)
        });
      return (0, xE.jsxs)("li", {
        ref: cs,
        tabIndex: -1,
        className: xo()("Baf2IslandCard", {
          Active: vs,
          Pending: Ts,
          Shared: void 0 !== Bs
        }),
        children: [(0, xE.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, xE.jsx)("strong", {
            className: "Baf2IslandName",
            children: os.baf2IslandName
          }), vs && (0, xE.jsx)("span", {
            className: "Baf2IslandBadge",
            children: us(`${jp}islandsOnThis`)
          }), Bs && (0, xE.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: us(`${jp}islandsShared`)
          })]
        }), "member" === (null === Bs || void 0 === Bs ? void 0 : Bs.baf2CoopRole) && (0, xE.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Dh(us, `${jp}islandsSharedBy`, {
            owner: Bs.baf2CoopOwner
          })
        }), void 0 !== Fs && (0, xE.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: us("newer" === Fs ? `${jp}islandsUnreadable` : `${jp}islandsDamaged`)
        }), "corrupt" === Fs && xs && (0, xE.jsx)("p", {
          className: "Baf2IslandStats",
          children: us(`${jp}islandsDamagedFull`)
        }), void 0 === Fs && (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)(Fh, {
            tier: os.baf2IslandTier,
            t: us
          }), (0, xE.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, xE.jsx)("span", {
              children: 1 === os.baf2IslandQuestsDone ? us(`${jp}islandsQuestsDoneOne`) : us(`${jp}islandsQuestsDone`, {
                count: String(os.baf2IslandQuestsDone)
              })
            }), (0, xE.jsx)("span", {
              children: 1 === os.baf2IslandMachines ? us(`${jp}islandsMachinesOne`) : us(`${jp}islandsMachines`, {
                count: String(os.baf2IslandMachines)
              })
            }), Vs && (0, xE.jsx)("span", {
              children: us(Vs[0], Vs[1])
            }), as && (0, xE.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: us(as[0], as[1])
            }), ls && (0, xE.jsx)("span", {
              children: us(ls[0], ls[1])
            })]
          })]
        }), Bs && void 0 === Bs.baf2CoopState && "people" !== fs && (0, xE.jsx)(kx, {
          members: Bs.baf2CoopMembers,
          t: us
        }), null === fs && (0, xE.jsx)(ox, {
          card: os,
          answered: qs,
          nowMs: hs,
          t: us
        }), bs.note && (0, xE.jsx)(Bh, {
          note: bs.note,
          className: xo()({
            Unreachable: void 0 !== (null === Bs || void 0 === Bs ? void 0 : Bs.baf2CoopState)
          }),
          t: us
        }), "rename" === fs && (0, xE.jsx)(Cx, {
          card: os,
          canRename: "enabled" === bs.rename,
          done: Rs,
          t: us
        }), "delete" === fs && (0, xE.jsx)(tx, {
          card: os,
          canDelete: "enabled" === bs.delete,
          done: ss => {
            Rs(ss, Bs ? "delete" : void 0)
          },
          t: us
        }), "people" === fs && (0, xE.jsx)(Ex, {
          card: os,
          view: bs,
          blocked: Ps,
          maxIslands: Os,
          answered: qs,
          nowMs: hs,
          done: Ks,
          openSocial: Ss,
          t: us
        }), "leave" === fs && (0, xE.jsx)(Ox, {
          className: "Leave",
          text: Dh(us, `${jp}islandsLeaveConfirm`, {
            island: os.baf2IslandName,
            owner: null !== (Cs = null === (ts = os.baf2IslandCoop) || void 0 === ts ? void 0 : ts.baf2CoopOwner) && void 0 !== Cs ? Cs : ""
          }),
          ConfirmButton: zP.H,
          confirmLabel: us(`${jp}islandsLeaveYes`),
          canConfirm: "enabled" === bs.leave,
          send: () => sx(ns, os),
          done: ss => {
            Rs(ss, "leave"), null !== ss && vs && Xs()
          },
          t: us
        }), "unshare" === fs && (0, xE.jsx)(Ox, {
          className: "Unshare",
          text: Dh(us, `${jp}islandsStopSharingConfirm`, {
            island: os.baf2IslandName
          }),
          ConfirmButton: zP.o,
          confirmLabel: us(`${jp}islandsStopSharing`),
          canConfirm: "enabled" === bs.unshare,
          send: () => ns.sendIslandEdit(oC, {
            baf2CoopAction: "unshare",
            baf2IslandId: os.baf2IslandId
          }),
          done: ss => {
            Rs(ss), null !== ss && Xs()
          },
          t: us
        }), null === fs && !Ts && (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": os.baf2IslandName,
          children: [zx(bs.switch) && (0, xE.jsx)(zP.o, {
            disabled: "enabled" !== bs.switch,
            onClick: ws,
            children: "tryAgain" === bs.switchLabel ? us(`${jp}islandsTryAgain`) : Ds.switch > 0 ? Ls("islandsSwitchIn", Ds.switch) : us(`${jp}islandsSwitch`)
          }), zx(bs.rename) && (0, xE.jsx)(zP.c, {
            disabled: "enabled" !== bs.rename,
            onClick: () => {
              Hs("rename")
            },
            children: us(`${jp}islandsRename`)
          }), zx(bs.people) && (0, xE.jsx)(zP.c, {
            disabled: "enabled" !== bs.people,
            onClick: () => {
              Hs("people")
            },
            children: us("players" === bs.peopleLabel ? `${jp}islandsPlayersButton` : `${jp}islandsInviteButton`)
          }), zx(bs.unshare) && (0, xE.jsx)(zP.c, {
            disabled: "enabled" !== bs.unshare,
            onClick: () => {
              Hs("unshare")
            },
            children: us(`${jp}islandsStopSharing`)
          }), zx(bs.dismiss) && (0, xE.jsx)(zP.c, {
            disabled: "enabled" !== bs.dismiss,
            onClick: () => {
              Ms(sx(ns, os), "dismiss"), vs && Xs()
            },
            children: us(`${jp}islandsDismiss`)
          }), zx(bs.leave) && (0, xE.jsx)(zP.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== bs.leave,
            onClick: () => {
              Hs("leave")
            },
            children: vs && Ds.switch > 0 ? Ls("islandsLeaveIn", Ds.switch) : us(`${jp}islandsLeave`)
          }), zx(bs.delete) && (0, xE.jsx)(zP.K, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== bs.delete,
            onClick: () => {
              Hs("delete")
            },
            children: Ds.change > 0 && bs.deleteWaits ? Ls("islandsDeleteIn", Ds.change) : us(`${jp}islandsDelete`)
          })]
        })]
      })
    }
    const px = "buildAFactory2Game:";

    function xx(ss) {
      let {
        invite: Cs,
        actions: ts,
        full: os,
        maxIslands: Es,
        waitSeconds: Ps,
        focus: Os,
        focused: zs,
        join: hs,
        decline: ps,
        t: xs
      } = ss;
      const [Ds, qs] = (0, ks.useState)(!1), fs = (0, ks.useRef)(null);
      vh(Ds, fs), (0, ks.useEffect)((() => {
        var ss;
        Os && (qs(!0), null === (ss = fs.current) || void 0 === ss || ss.focus(), zs())
      }), [Os, zs]);
      const Hs = function(ss, Cs, ts, ks, os) {
          return ts ? {
            join: !1,
            note: {
              key: `${ez}islandsJoinTooMany`,
              params: {
                max: String(ks)
              }
            }
          } : ss.baf2InvitePlayers >= os ? {
            join: !1,
            note: {
              key: `${ez}islandsJoinFull`
            }
          } : {
            join: Cs.switch,
            note: null
          }
        }(Cs, ts, os, Es, 10),
        Ts = Cs.baf2InviteIsland,
        Ms = Cs.baf2InvitePlayers,
        ws = () => {
          var ss;
          qs(!1), null === (ss = fs.current) || void 0 === ss || ss.focus()
        },
        Xs = Ps > 0 && null === Hs.note ? xs(`${px}islandsJoinIn`, {
          time: hE(xs, Ps)
        }) : xs(`${px}islandsJoin`);
      return (0, xE.jsxs)("li", {
        ref: fs,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Ds ? uh(ws) : {},
        children: [(0, xE.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, xE.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ts
          })
        }), (0, xE.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Dh(xs, `${px}islandsInvitedBy`, {
            owner: Cs.baf2InviteOwner
          })
        }), (0, xE.jsx)(Fh, {
          tier: Cs.baf2InviteTier,
          t: xs
        }), (0, xE.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, xE.jsx)("span", {
            children: 1 === Ms ? xs(`${px}islandsPlayersCountOne`) : xs(`${px}islandsPlayersCount`, {
              count: String(Ms)
            })
          })
        }), Hs.note && (0, xE.jsx)(Bh, {
          note: Hs.note,
          t: xs
        }), Ds && (0, xE.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Dh(xs, `${px}islandsJoinConfirm`, {
            island: Ts
          })
        }), !Ds && (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ts,
          children: [(0, xE.jsx)(zP.o, {
            disabled: !Hs.join,
            onClick: () => {
              var ss;
              qs(!0), null === (ss = fs.current) || void 0 === ss || ss.focus()
            },
            children: Xs
          }), (0, xE.jsx)(zP.c, {
            onClick: ps,
            children: xs(`${px}islandsDecline`)
          })]
        }), Ds && (0, xE.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, xE.jsx)(zP.o, {
            disabled: !Hs.join,
            onClick: hs,
            children: xs(`${px}islandsJoinYes`)
          }), (0, xE.jsx)(zP.c, {
            onClick: ws,
            children: xs(`${px}islandsCancel`)
          })]
        })]
      })
    }

    function Dx(ss) {
      let {
        invites: Cs,
        actions: ts,
        full: ks,
        maxIslands: os,
        waitSeconds: Es,
        focus: Ps,
        focused: Os,
        leave: zs,
        declined: hs,
        t: ps
      } = ss;
      const xs = AP();
      return (0, xE.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, xE.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: ps(`${px}islandsInvitesTitle`)
        }), (0, xE.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Cs.map((ss => {
            const Cs = ss.baf2InviteId;
            return (0, xE.jsx)(xx, {
              invite: ss,
              actions: ts,
              full: ks,
              maxIslands: os,
              waitSeconds: Es,
              focus: Ps === Cs,
              focused: Os,
              join: () => {
                xs.send(oC, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Cs
                }), zs()
              },
              decline: () => {
                xs.send(oC, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Cs
                }), hs(Cs)
              },
              t: ps
            }, Cs)
          }))
        })]
      })
    }
    const qx = "buildAFactory2Game:";

    function fx(ss) {
      let {
        cards: Cs,
        activeName: ts,
        canStart: os,
        waitSeconds: Es,
        leave: Ps,
        t: Os
      } = ss;
      const zs = AP(),
        [hs, ps] = (0, ks.useState)(!1),
        [xs, Ds] = (0, ks.useState)(""),
        qs = (0, ks.useRef)(null);
      vh(hs, qs), (0, ks.useEffect)((() => {
        var ss;
        hs && (null === (ss = qs.current) || void 0 === ss || ss.focus())
      }), [hs]);
      const fs = th(Cs),
        Hs = sh(xs),
        Ts = Ch(Hs),
        Ms = () => {
          os && !Ts && (zs.send(kC, {
            baf2IslandsAction: "new",
            baf2IslandName: Hs === fs ? "" : Hs
          }), Ps())
        },
        ws = () => {
          var ss;
          ps(!1), null === (ss = qs.current) || void 0 === ss || ss.focus()
        };
      return (0, xE.jsxs)("li", {
        ref: qs,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...hs ? uh(ws) : {},
        children: [(0, xE.jsx)("strong", {
          className: "Baf2IslandName",
          children: Os(`${qx}islandsNewTitle`)
        }), !hs && (0, xE.jsx)("p", {
          className: "Baf2IslandStats",
          children: Os(`${qx}islandsNewNote`)
        }), hs && (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Dh(Os, `${qx}islandsNewConfirm`, {
              name: ts
            })
          }), (0, xE.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Os(`${qx}islandsNewNameLabel`), (0, xE.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: xs,
              placeholder: fs,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: nh,
              onChange: ss => {
                Ds(ss.target.value)
              },
              ...Sh(Ms, ws)
            })]
          }), Ts && (0, xE.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Os(`${qx}islandsNameReserved`)
          })]
        }), (0, xE.jsxs)("div", {
          className: xo()("Baf2IslandButtons", {
            Stacked: hs
          }),
          children: [(0, xE.jsx)(zP.o, {
            disabled: !os || hs && Ts,
            onClick: () => {
              if (!hs) return Ds(fs), void ps(!0);
              Ms()
            },
            children: Es > 0 ? Os(`${qx}islandsNewIn`, {
              time: hE(Os, Es)
            }) : Os(hs ? `${qx}islandsNewConfirmButton` : `${qx}islandsNew`)
          }), hs && (0, xE.jsx)(zP.c, {
            onClick: ws,
            children: Os(`${qx}islandsCancel`)
          })]
        })]
      })
    }

    function Hx(ss) {
      var Cs, ts;
      let {
        message: os,
        arrivedAtMs: Es,
        close: Ps,
        leave: Os,
        openSocial: zs
      } = ss;
      const hs = AP(),
        {
          t: ps
        } = (0, Ho.F)(),
        xs = ah(1e3),
        [Ds, qs] = (0, ks.useState)(null),
        [fs, Hs] = (0, ks.useState)(new Map),
        [Ts, Ms] = (0, ks.useState)(new Set),
        ws = os.baf2IslandCards,
        Xs = function(ss, Cs, ts, ks) {
          return (null !== ss && void 0 !== ss ? ss : []).filter((ss => Cs + ss.baf2InviteLeftMs > ts && !ks.has(ss.baf2InviteId)))
        }(os.baf2IslandsInvites, Es, xs, Ts),
        As = Xs.map((ss => ss.baf2InviteId)).join(" "),
        Ss = (0, ks.useRef)(null),
        us = lh(Ss);
      Vh(), (0, ks.useEffect)((() => {
        var ss, Cs;
        null !== (ss = Ss.current) && void 0 !== ss && ss.contains(document.activeElement) || (null === (Cs = Ss.current) || void 0 === Cs || Cs.focus())
      }), [os, As]), (0, ks.useEffect)((() => {
        Hs((ss => function(ss, Cs, ts, ks) {
          const os = new Map;
          for (const Es of Cs) {
            const Cs = ss.get(Es.baf2IslandId);
            Cs && (void 0 !== Cs.untilGone || ks < Cs.answer) && hh(Cs, Es, ts) && os.set(Es.baf2IslandId, Cs)
          }
          return os.size === ss.size ? ss : os
        }(ss, os.baf2IslandCards, Date.now(), os.baf2IslandsAnswered)))
      }), [os]);
      const ns = jz(Es, os.baf2IslandsWaitMs, xs),
        vs = os.baf2IslandsBlocked,
        ls = Ph(vs, ns),
        Vs = function(ss, Cs) {
          const ts = Ph(ss, 0);
          return {
            switch: ts.switch ? Cs : 0,
            change: ts.change ? Cs : 0
          }
        }(vs, ns),
        Gs = ws.length >= os.baf2IslandsMax,
        as = ws.length > 0,
        Fs = function(ss, Cs, ts) {
          return ss + Math.max(0, ts - Cs)
        }(os.baf2IslandsNowMs, Es, xs),
        Bs = null !== (Cs = null === (ts = ws.find((ss => ss.baf2IslandActive))) || void 0 === ts ? void 0 : ts.baf2IslandName) && void 0 !== Cs ? Cs : "",
        bs = function(ss) {
          const Cs = ss.filter(Hh).length;
          return Cs <= 1 && Cs < ss.length
        }(ws),
        cs = !0 === os.baf2IslandsCoop,
        Ks = function(ss, Cs) {
          const ts = ss.find((ss => ss.baf2IslandActive)),
            ks = null === ts || void 0 === ts ? void 0 : ts.baf2IslandCoop;
          return ts && "member" === (null === ks || void 0 === ks ? void 0 : ks.baf2CoopRole) ? {
            key: `${ez}islandsKeepOwnMember`,
            names: {
              owner: ks.baf2CoopOwner,
              island: ts.baf2IslandName
            }
          } : {
            key: Cs ? `${ez}islandsKeepOwn` : `${ez}islandsKeepOwnSolo`
          }
        }(ws, cs),
        [Rs, Ls] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        void 0 !== os.baf2IslandsFocusInvite && Ls(os.baf2IslandsFocusInvite)
      }), [os]);
      const gs = (0, ks.useCallback)((() => {
          Ls(null)
        }), []),
        Us = Ds ? ws.find((ss => ss.baf2IslandId === Ds.id)) : void 0,
        ys = Ds && Us && "hidden" !== Th(Us, ls, bs, Gs, cs, vs)[Ds.mode] ? Ds : null;
      return (0, xE.jsx)(OP.c, {
        close: Ps,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, xE.jsxs)("section", {
          ref: Ss,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: us ? {
            marginTop: `${us.marginTop}px`,
            maxHeight: `${us.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: ps(`${qx}islandsTitle`)
              }), as && (0, xE.jsx)("p", {
                children: ps(`${qx}islandsSubtitle`, {
                  count: String(ws.length),
                  max: String(os.baf2IslandsMax)
                })
              })]
            }), (0, xE.jsx)(zP.e, {
              ariaLabel: ps(`${qx}islandsClose`),
              onClick: Ps
            })]
          }), (0, xE.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== vs && (0, xE.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Dh(ps, kh(vs, oh(ws)), {
                island: Bs
              })
            }), as && Xs.length > 0 && (0, xE.jsx)(Dx, {
              invites: Xs,
              actions: ls,
              full: Gs,
              maxIslands: os.baf2IslandsMax,
              waitSeconds: Vs.switch,
              focus: Rs,
              focused: gs,
              leave: Os,
              declined: ss => {
                Ms((Cs => new Set(Cs).add(ss)))
              },
              t: ps
            }), as && (0, xE.jsxs)(xE.Fragment, {
              children: [Gs && (0, xE.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: ps(`${qx}islandsFull`, {
                  max: String(os.baf2IslandsMax)
                })
              }), (0, xE.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Dh(ps, Ks.key, Ks.names)
              }), (0, xE.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ws.map((ss => {
                  const Cs = ss.baf2IslandId;
                  return (0, xE.jsx)(hx, {
                    card: ss,
                    keepOwn: bs,
                    coopOn: cs,
                    openSocial: zs,
                    blocked: vs,
                    maxIslands: os.baf2IslandsMax,
                    serverNowMs: Fs,
                    nowMs: xs,
                    actions: ls,
                    full: Gs,
                    waits: Vs,
                    answered: os.baf2IslandsAnswered,
                    mode: (null === ys || void 0 === ys ? void 0 : ys.id) === Cs ? ys.mode : null,
                    setMode: ss => {
                      qs(null === ss ? null : {
                        id: Cs,
                        mode: ss
                      })
                    },
                    pending: hh(fs.get(Cs), ss, xs),
                    onSent: (ts, ks) => {
                      Hs((os => {
                        const Es = {
                          atMs: Date.now(),
                          from: ss.baf2IslandName,
                          answer: ts
                        };
                        return new Map(os).set(Cs, ks ? {
                          ...Es,
                          untilGone: ks
                        } : Es)
                      }))
                    },
                    leave: Os,
                    switchTo: () => {
                      hs.send(kC, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Cs
                      }), Os()
                    },
                    t: ps
                  }, Cs)
                })), !Gs && (0, xE.jsx)(fx, {
                  cards: ws,
                  activeName: Bs,
                  canStart: ls.change,
                  waitSeconds: Vs.change,
                  leave: Os,
                  t: ps
                })]
              })]
            })]
          })]
        })
      })
    }
    var Tx = ts(4910);
    const Mx = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Ao: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      wx = Object.keys(Mx),
      Xx = new Set([...Object.keys(WC), ...[...lC.Press.recipes, ...lC["Wire Mill"].recipes].map((ss => ss.output))]),
      Ax = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Sx = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      ux = / Bar$|Alloy$/,
      nx = /Porkchop|Beef|Mutton|Venison|Steak/,
      vx = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const lx = (0, ks.memo)((function(ss) {
      let {
        item: Cs,
        name: ts,
        amount: ks,
        selected: os,
        small: Es,
        onPick: Ps
      } = ss;
      return (0, xE.jsxs)("button", {
        type: "button",
        className: xo()("Baf2TermTile", {
          On: os,
          Small: Es
        }),
        "aria-label": `${ts}: ${ks}`,
        "aria-pressed": os,
        onClick: () => {
          Ps(Cs)
        },
        children: [(0, xE.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2TermCount",
          children: OE(ks, 1e4)
        }), !Es && (0, xE.jsx)("span", {
          className: "Baf2TermName",
          children: ts
        })]
      })
    }));

    function Vx(ss) {
      let {
        store: Cs,
        close: ts,
        send: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), {
        isTouchScreen: Ps
      } = (0, zo.j)(["isTouchScreen"]);
      ! function(ss) {
        const [Cs, ts] = (0, ks.useState)(ss.version);
        (0, ks.useEffect)((() => (ts(ss.version), ss.subscribe((() => {
          ts(ss.version)
        })))), [ss])
      }(Cs);
      const [Os, zs] = (0, ks.useState)("all"), [hs, ps] = (0, ks.useState)(!1), [xs, Ds] = (0, ks.useState)(""), [qs, fs] = (0, ks.useState)(""), [Hs, Ts] = (0, ks.useState)(null), [Ms, ws] = (0, ks.useState)(!1), [Xs, As, Ss] = function() {
        const ss = (0, ks.useRef)(null),
          [Cs, ts] = (0, ks.useState)(!1),
          os = () => {
            const Cs = ss.current;
            ts(null !== Cs && Cs.scrollLeft + Cs.clientWidth < Cs.scrollWidth - 1)
          };
        return (0, ks.useEffect)(os), (0, ks.useEffect)((() => {
          const Cs = ss.current;
          if (!Cs) return;
          const ts = new ResizeObserver(os);
          return ts.observe(Cs), () => {
            ts.disconnect()
          }
        }), []), [ss, Cs, os]
      }(), us = (0, ks.useMemo)((() => new Map), [Es]), ns = ss => {
        let Cs = us.get(ss);
        return void 0 === Cs && (Cs = function(ss, Cs) {
          const ts = /^(.+) \((.+)\)$/.exec(ss);
          return ts ? Cs(ts[2], ts[1]) : ss
        }((0, Qo.h)(Es, ss), ((ss, Cs) => Es("buildAFactory2Game:terminalTileKind", {
          kind: ss,
          base: Cs
        }))), us.set(ss, Cs)), Cs
      }, vs = Cs.isReadOnly(), ls = Ms && !vs, Vs = Cs.recent(), Gs = Cs.items(), as = qs.trim().toLowerCase(), Fs = ls ? Cs.heldItems(Hs) : ("recent" === Os ? Vs : Gs).filter((ss => {
        const Cs = ns(ss);
        return ("all" === Os || "recent" === Os || function(ss) {
          return sE(ss) ? "farm" : Ax.test(ss) ? "nuclear" : ux.test(ss) ? "bars" : nx.test(ss) ? "farm" : Sx.test(ss) ? "Ao" : Xx.has(ss) ? "parts" : vx.test(ss) ? "farm" : "other"
        }(ss) === Os) && ("" === as || Cs.toLowerCase().includes(as)) && ("" === xs || Cs.toUpperCase().startsWith(xs))
      })), Bs = new Set(Gs.map((ss => ns(ss).charAt(0).toUpperCase()))), bs = ss => ls ? Cs.heldAmount(ss) : Cs.amount(ss), cs = !ls && "recent" !== Os && Vs.length > 0, Ks = function(ss, Cs) {
        return null !== ss && Cs.includes(ss) ? ss : null
      }(Hs, cs ? [...Fs, ...Vs] : Fs), Rs = null === Ks ? 0 : Cs.amount(Ks), Ls = null === Ks ? 0 : bs(Ks), gs = (0, ks.useCallback)((ss => {
        Ts((Cs => Cs === ss ? null : ss))
      }), []), Us = ss => Ls > 0 || ls && null === Ks && "fill" === ss && Fs.length > 0, ys = ls ? [
        ["one", Es("buildAFactory2Game:terminalStoreOne")],
        ["stack", Es("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Es(null === Ks ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Es("buildAFactory2Game:terminalTakeOne")],
        ["stack", Es("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Es("buildAFactory2Game:terminalFill")]
      ], Ws = ls ? Es("buildAFactory2Game:terminalStoreEmpty") : "" !== xs ? Es("buildAFactory2Game:terminalEmptyLetter", {
        letter: xs
      }) : "" !== as ? Es("buildAFactory2Game:terminalEmptySearch", {
        query: qs
      }) : Es("buildAFactory2Game:terminalEmpty");
      return (0, xE.jsx)(OP.c, {
        close: ts,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              children: [(0, xE.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Es(Cs.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, xE.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, xE.jsx)("span", {
                  className: xo()({
                    Off: ls
                  }),
                  children: Es("buildAFactory2Game:terminalSubtitle", {
                    count: String(Cs.siloCount())
                  })
                }), !vs && (0, xE.jsx)("span", {
                  className: xo()({
                    Off: !ls
                  }),
                  children: Es("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !vs && (0, xE.jsx)(Tx.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Es("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Es("buildAFactory2Game:terminalModeStore")
              }],
              value: ls ? "store" : "take",
              onChange: ss => {
                ws("store" === ss), Ts(null)
              },
              ariaLabel: Es("buildAFactory2Game:terminalModes")
            }), (0, xE.jsx)(zP.e, {
              onClick: ts
            })]
          }), (0, xE.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, xE.jsxs)("div", {
              className: xo()("Baf2TermTools", {
                Hidden: ls
              }),
              children: [(0, xE.jsx)("div", {
                ref: Xs,
                className: xo()("Baf2TermChips", {
                  MoreRight: As
                }),
                onScroll: Ss,
                children: hs ? (0, xE.jsxs)(xE.Fragment, {
                  children: [(0, xE.jsx)("button", {
                    type: "button",
                    "aria-label": Es("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      ps(!1), Ds("")
                    },
                    children: "\u2190"
                  }), [...Bs].sort().map((ss => (0, xE.jsx)("button", {
                    type: "button",
                    className: xo()({
                      On: xs === ss
                    }),
                    onClick: () => {
                      Ds(xs === ss ? "" : ss)
                    },
                    children: ss
                  }, ss)))]
                }) : (0, xE.jsxs)(xE.Fragment, {
                  children: [(0, xE.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      ps(!0)
                    },
                    children: Es("buildAFactory2Game:terminalLetters")
                  }), wx.map((ss => (0, xE.jsx)("button", {
                    type: "button",
                    className: xo()({
                      On: Os === ss
                    }),
                    onClick: () => {
                      zs(ss)
                    },
                    children: Es(Mx[ss])
                  }, ss)))]
                })
              }), !Ps && (0, xE.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: qs,
                placeholder: Es("buildAFactory2Game:terminalSearch"),
                "aria-label": Es("buildAFactory2Game:terminalSearch"),
                onChange: ss => {
                  fs(ss.target.value)
                },
                onKeyDown: ss => {
                  ss.stopPropagation()
                }
              }), (0, xE.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Es("buildAFactory2Game:terminalResort"),
                title: Es("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Cs.resort()
                },
                children: "\u21c5"
              })]
            }), cs && (0, xE.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, xE.jsx)("span", {
                children: Es(Mx.recent)
              }), Vs.map((ss => (0, xE.jsx)(lx, {
                item: ss,
                name: ns(ss),
                amount: Cs.amount(ss),
                selected: Ks === ss,
                small: !0,
                onPick: gs
              }, ss)))]
            }), (0, xE.jsx)("div", {
              className: "Baf2TermTiles",
              children: Fs.length > 0 ? Fs.map((ss => (0, xE.jsx)(lx, {
                item: ss,
                name: ns(ss),
                amount: bs(ss),
                selected: Ks === ss,
                onPick: gs
              }, ss))) : (0, xE.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Ws
              })
            }), (0, xE.jsxs)("div", {
              className: xo()("Baf2TermActions", {
                Hidden: ls && 0 === Fs.length
              }),
              children: [(0, xE.jsx)("span", {
                className: "Baf2TermPicked",
                children: vs ? (0, xE.jsxs)(xE.Fragment, {
                  children: [null !== Ks && Rs > 0 ? ns(Ks) : Es("buildAFactory2Game:terminalVisiting"), (0, xE.jsx)("small", {
                    children: Es("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Ks ? (0, xE.jsxs)(xE.Fragment, {
                  children: [ns(Ks), (0, xE.jsx)("small", {
                    children: Es("buildAFactory2Game:terminalStored", {
                      amount: Rs.toLocaleString()
                    })
                  })]
                }) : Es(ls ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !vs && ys.map((ss => {
                let [ts, ks] = ss;
                const Es = "fill" === ts ? zP.h : zP.c;
                return (0, xE.jsx)(Es, {
                  className: "Baf2TermTake",
                  disabled: !Us(ts),
                  onClick: () => {
                    (ss => {
                      Us(ss) && os(null === Ks ? Cs.putAll() : ls ? Cs.put(ss, Ks) : Cs.take(ss, Ks))
                    })(ts)
                  },
                  children: ks
                }, ts)
              }))]
            })]
          })]
        })
      })
    }

    function Gx(ss) {
      let {
        kind: Cs,
        icon: ts,
        label: ks,
        number: os,
        preview: Es,
        note: Ps,
        tone: Os = null,
        share: zs,
        onExplain: hs
      } = ss;
      return (0, xE.jsxs)("button", {
        type: "button",
        className: xo()("NxLane", Cs, {
          Warn: "warn" === Os,
          Danger: "danger" === Os
        }),
        onClick: hs,
        children: [(0, xE.jsxs)("span", {
          className: "NxLaneHead",
          children: [ts, (0, xE.jsx)("span", {
            className: "NxLaneLabel",
            children: ks
          })]
        }), (0, xE.jsxs)("span", {
          className: "NxLaneNum",
          children: [os, Es && (0, xE.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Es]
          })]
        }), (0, xE.jsx)("span", {
          className: "NxLaneNote",
          children: Ps
        }), void 0 !== zs && (0, xE.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, zs)) + "%"
          }
        })]
      })
    }

    function ax(ss) {
      let {
        kind: Cs,
        step: ts,
        short: ks,
        planned: os
      } = ss;
      return (0, xE.jsx)("i", {
        className: xo()("NxPipe", Cs, `Step${ts}`, {
          Short: ks,
          Planned: os
        }),
        "aria-hidden": "true"
      })
    }

    function Fx(ss) {
      let {
        max: Cs,
        bands: ts,
        ticks: ks,
        now: os,
        settle: Es,
        settleTone: Ps,
        onExplain: Os
      } = ss;
      const zs = ss => Math.max(0, Math.min(Cs, ss)) / Cs * 100 + "%";
      let hs = 0;
      return (0, xE.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Os,
        children: [(0, xE.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [ts.map((ss => {
            const Cs = {
              bottom: zs(hs),
              height: `calc(${zs(ss.upTo)} - ${zs(hs)})`
            };
            return hs = ss.upTo, (0, xE.jsx)("i", {
              className: xo()("NxGaugeBand", ss.kind),
              style: Cs
            }, ss.kind)
          })), null !== os && (0, xE.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: zs(os)
            }
          }), void 0 !== Es && null !== Es && (0, xE.jsx)("i", {
            className: xo()("NxGaugeSettle", {
              Bad: "bad" === Ps
            }),
            style: {
              bottom: zs(Es)
            }
          })]
        }), (0, xE.jsx)("span", {
          className: "NxGaugeTicks",
          children: ks.map((ss => (0, xE.jsx)("small", {
            style: {
              bottom: zs(ss)
            },
            children: ss
          }, ss)))
        })]
      })
    }

    function Bx(ss) {
      const [Cs, ts] = (0, ks.useState)(null), [os, Es] = (0, ks.useState)((() => {
        try {
          return null === window.localStorage.getItem(ss)
        } catch {
          return !1
        }
      })), Ps = (0, ks.useRef)(null);
      (0, ks.useEffect)((() => () => {
        null !== Ps.current && clearTimeout(Ps.current)
      }), []);
      const Os = (0, ks.useCallback)((Cs => {
          ts(Cs), Es(!1);
          try {
            window.localStorage.setItem(ss, "1")
          } catch {}
          null !== Ps.current && clearTimeout(Ps.current), Ps.current = setTimeout((() => {
            Ps.current = null, ts(null)
          }), 5e3)
        }), [ss]),
        zs = (0, ks.useCallback)(((Cs, ts) => {
          const ks = `${ss}:${Cs}`;
          try {
            if (null !== window.localStorage.getItem(ks)) return;
            window.localStorage.setItem(ks, "1")
          } catch {
            return
          }
          Os(ts)
        }), [Os, ss]);
      return {
        explained: Cs,
        hinting: os,
        explain: Os,
        explainOnce: zs
      }
    }

    function bx(ss) {
      let {
        text: Cs,
        tone: ts,
        explained: ks
      } = ss;
      return (0, xE.jsxs)("p", {
        className: xo()("NxStatus", null === ks ? ts : "Explain"),
        "aria-live": "polite",
        children: [null !== ks && (0, xE.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== ks && void 0 !== ks ? ks : Cs]
      })
    }
    const cx = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Kx(ss, Cs) {
      const ts = Number(ss[Cs]);
      return 1 === ts || 2 === ts || 3 === ts ? ts : 0
    }

    function Rx(ss) {
      return !!kz("reactor", ss.baf2RxNeed) || void 0 !== ss.baf2RxLayout && ss.baf2RxNeed.some((ss => {
        let [Cs, ts] = ss;
        return ts > 0 && cx.includes(Cs)
      }))
    }
    const Lx = "buildAFactory2Game:";

    function gx(ss) {
      let {
        status: Cs,
        store: ts,
        busy: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)();
      return function(ss) {
        return 0 !== (ss.baf2RxFlags & Ls) && (!ss.baf2RxFormed || void 0 !== ss.baf2RxLayout)
      }(Cs) ? (0, xE.jsx)(zP.h, {
        disabled: !Rx(Cs) || ks,
        onClick: () => {
          ts.tap("fill", (() => {
            ts.send("fill")
          }))
        },
        children: os(void 0 !== Cs.baf2RxLayout ? `${Lx}rxFillLayout` : `${Lx}rxFill`)
      }) : null
    }

    function Ux(ss) {
      let {
        status: Cs,
        store: ts,
        readOnly: os,
        bare: Es = !1
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), Os = Cs.baf2RxLayout, [zs, hs, ps] = Cs.baf2RxDims, xs = (0, ks.useMemo)((() => {
        if (void 0 === Os) return 0;
        const ss = Uint8Array.from(Os, ((ss, Cs) => Kx(Os, Cs)));
        return KO([zs - 2, hs - 2, ps - 2], ss).max
      }), [Os, zs, hs, ps]);
      return void 0 === Os ? null : (0, xE.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Es && (0, xE.jsx)("span", {
          className: "Baf2RxHint",
          children: Ps(`${Lx}rxLayoutLine`, {
            amount: pz(xs)
          })
        }), !os && (0, xE.jsx)(zP.c, {
          onClick: () => {
            ts.send("layout", 0)
          },
          children: Ps(`${Lx}rxLayoutHide`)
        })]
      })
    }
    const yx = "buildAFactory2Game:",
      Wx = {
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

    function ix(ss) {
      let {
        id: Cs,
        title: ts,
        body: ks,
        bodyParams: os,
        yes: Es,
        cancel: Ps,
        confirm: Os
      } = ss;
      const {
        t: zs
      } = (0, Ho.F)();
      return (0, xE.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Cs,
        children: [(0, xE.jsx)("h3", {
          id: Cs,
          children: zs(ts)
        }), (0, xE.jsx)("p", {
          children: zs(ks, os)
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, xE.jsx)(zP.d, {
            onClick: Ps,
            children: zs(`${yx}rxCancel`)
          }), (0, xE.jsx)(zP.H, {
            onClick: Os,
            children: zs(Es)
          })]
        })]
      })
    }

    function rx(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }

    function Zx(ss) {
      let {
        kind: Cs,
        cap: ts,
        busy: os = !1,
        whyNot: Es = null,
        apart: Ps
      } = ss;
      const {
        t: Os
      } = (0, Ho.F)(), [zs, hs] = (0, ks.useState)(!1), ps = null !== Es, xs = (0, ks.useRef)(null);
      if ((0, ks.useEffect)((() => {
          ps && hs(!1)
        }), [ps]), (0, ks.useLayoutEffect)((() => {
          var ss;
          const Cs = null === (ss = xs.current) || void 0 === ss ? void 0 : ss.firstElementChild;
          ps ? null === Cs || void 0 === Cs || Cs.setAttribute("aria-disabled", "true") : os || null === Cs || void 0 === Cs || Cs.removeAttribute("aria-disabled")
        })), !zs || ps) return (0, xE.jsx)("span", {
        ref: xs,
        className: "Baf2RxApartWrap",
        children: (0, xE.jsx)(zP.d, {
          disabled: os,
          className: xo()({
            Baf2RxNotYet: ps
          }),
          onClick: () => {
            Es ? Es() : hs(!0)
          },
          children: Os(`${yx}rxApart`)
        })
      });
      const Ds = "battery" === Cs,
        qs = void 0 === ts ? `${yx}batApartConfirmBodyPlan` : `${yx}batApartConfirmBody`;
      return (0, xE.jsx)(ix, {
        id: `baf2ApartTitle_${Cs}`,
        title: Ds ? `${yx}batApartConfirmTitle` : `${yx}rxApartConfirmTitle`,
        body: Ds ? qs : `${yx}rxApartConfirmBody`,
        bodyParams: void 0 === ts ? void 0 : {
          cap: ts
        },
        yes: `${yx}rxApart`,
        cancel: () => {
          hs(!1)
        },
        confirm: () => {
          hs(!1), Ps()
        }
      })
    }

    function Qx(ss) {
      let {
        mood: Cs,
        big: ts
      } = ss;
      const ks = Wx[Cs],
        os = [];
      return ks.rows.forEach(((ss, Cs) => {
        for (let ts = 0; ts < ss.length; ts++) "." !== ss[ts] && os.push((0, xE.jsx)("rect", {
          x: ts + 1,
          y: Cs + 1,
          width: 1,
          height: 1,
          fill: "w" === ss[ts] ? "#8fd3ff" : ks.colour
        }, `${ts},${Cs}`))
      })), (0, xE.jsxs)("svg", {
        className: xo()("Baf2RxFace", {
          Big: ts,
          Alarm: "alarm" === Cs
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, xE.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, xE.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), os]
      })
    }

    function Jx(ss) {
      return PE(ss, "+").replace("+", "")
    }

    function Ix(ss) {
      let {
        kind: Cs,
        dims: ts,
        cap: ks,
        disabled: os,
        compact: Es,
        resize: Ps
      } = ss;
      const {
        t: Os
      } = (0, Ho.F)(), {
        min: zs,
        max: hs
      } = bt(Cs), ps = Math.min(ks, hs), xs = [`${yx}rxWide`, `${yx}rxTall`, `${yx}rxDeep`], Ds = {
        w: String(ts[0]),
        h: String(ts[1]),
        d: String(ts[2]),
        blocks: String(hz(Cs, ts))
      };
      return (0, xE.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, xE.jsx)("div", {
          className: "Baf2RxSteppers",
          children: ts.map(((ss, Cs) => {
            const Es = ks => {
                const os = [ts[0], ts[1], ts[2]];
                os[Cs] = ss + ks, Ps(os)
              },
              Ds = ss >= ps;
            return (0, xE.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, xE.jsx)("button", {
                type: "button",
                "aria-label": Os(`${yx}rxSmaller`),
                disabled: os || ss <= zs,
                onClick: () => {
                  Es(-1)
                },
                children: "\u2212"
              }), (0, xE.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ss, (0, xE.jsx)("small", {
                  children: Os(xs[Cs])
                })]
              }), (0, xE.jsx)("button", {
                type: "button",
                "aria-label": Os(`${yx}rxBigger`),
                disabled: os || Ds,
                onClick: () => {
                  Es(1)
                },
                children: Ds && ks < hs ? "\ud83d\udd12" : "+"
              })]
            }, xs[Cs])
          }))
        }), !Es && (0, xE.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Cs ? Os(`${yx}rxSizeLine`, {
            ...Ds,
            water: String(zz(ts))
          }) : Os(`${yx}batSizeLine`, Ds)
        })]
      })
    }

    function Yx(ss) {
      let {
        on: Cs,
        label: ts,
        disabled: ks,
        locked: os,
        pending: Es,
        toggle: Ps
      } = ss;
      return (0, xE.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Cs,
        disabled: ks,
        "aria-disabled": os || void 0,
        className: xo()("Baf2RxSwitch", {
          On: Cs,
          Locked: os,
          Pending: Es
        }),
        onClick: Ps,
        children: [(0, xE.jsx)("span", {
          className: "Baf2RxKnob"
        }), ts]
      })
    }
    const dx = "buildAFactory2Game:",
      ex = .95;

    function Nx(ss, Cs) {
      return 0 !== (ss.baf2RxFlags & Cs)
    }

    function mx(ss) {
      return "cryo" === ss ? OC.l : OC.m
    }

    function jx(ss) {
      var Cs, ts, ks, os, Es, Ps, Os, zs, hs;
      return ss.baf2RxCryo ? {
        Jq: "cryo",
        usePerS: null !== (os = ss.baf2RxCryoUse) && void 0 !== os ? os : 0,
        needPerS: null !== (Es = ss.baf2RxCryoNeed) && void 0 !== Es ? Es : 0,
        inPerS: null !== (Ps = ss.baf2RxCryoIn) && void 0 !== Ps ? Ps : 0,
        stored: null !== (Os = ss.baf2RxCryoStored) && void 0 !== Os ? Os : 0,
        makersShort: null !== (zs = ss.baf2RxMixersShort) && void 0 !== zs ? zs : 0,
        waterBeside: null !== (hs = ss.baf2RxWaterUse) && void 0 !== hs ? hs : 0,
        pct: ss.baf2RxWater
      } : {
        Jq: "water",
        usePerS: null !== (Cs = ss.baf2RxWaterUse) && void 0 !== Cs ? Cs : 0,
        needPerS: null !== (ts = ss.baf2RxWaterNeed) && void 0 !== ts ? ts : 0,
        inPerS: ss.baf2RxWaterIn,
        stored: ss.baf2RxWaterStored,
        makersShort: null !== (ks = ss.baf2RxCondensersShort) && void 0 !== ks ? ks : 0,
        waterBeside: 0,
        pct: ss.baf2RxWater
      }
    }

    function sD(ss) {
      const Cs = "running" === ss.baf2RxState || "idle" === ss.baf2RxState;
      return ss.baf2RxFormed && ss.baf2RxTarget !== ss.baf2RxThrottle && Cs ? CD(ss, ss.baf2RxTarget) : null
    }

    function CD(ss, Cs) {
      const [ts, ks, os, , , , Es, , Ps] = ss.baf2RxStats, Os = Nx(ss, Ks), zs = jx(ss), hs = zs.pct / 100, {
        gen: ps,
        out: xs,
        load: Ds
      } = function(ss, Cs, ts, ks) {
        const os = ts ? VO : 1,
          Es = Math.min(ss.fuelHeat * os * Math.max(0, Math.min(1, Cs)), ss.size * os);
        return {
          gen: Es,
          out: Es,
          load: JO(Es, ss.cooling, ks)
        }
      }({
        fuelHeat: ts,
        cooling: ks,
        size: os
      }, Cs / 100, Os, hs), qs = YO(Es || cO(...ss.baf2RxDims)), fs = ss.baf2RxHeat, Hs = Math.abs(Ds - fs), Ts = function(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OC.m;
        const Es = ts ? VO : 1,
          Ps = Math.min(ss.fuelHeat * Es * Cs / 100, ss.size * Es),
          Os = Ps,
          zs = ss.fuelHeat * Es,
          hs = ss.cooling * QO(ks.pct / 100),
          ps = zs > 0 && hs < ss.size * Es ? Math.floor(100 * hs / zs) : 100,
          xs = Ps * os - ks.inPerS;
        return {
          out: Os,
          hotAbove: ps >= 100 ? null : Math.max(0, ps),
          waterSecs: ks.pct >= 100 && xs > 1e-6 ? Math.max(0, ks.stored) / xs : null
        }
      }({
        fuelHeat: ts,
        cooling: ks,
        size: os
      }, Cs, Os, {
        pct: zs.pct,
        inPerS: zs.inPerS,
        stored: zs.stored
      }, mx(zs.Jq));
      return {
        pct: Cs,
        out: xs,
        coolPerS: ps * mx(zs.Jq),
        pelletsPerMin: Ps > 0 ? xs / Ps * 60 : 0,
        settle: Ds,
        settleS: Hs > 2 ? qs * Math.log(Hs / 2) : 0,
        overheatS: Ds > 100 && fs < 100 ? qs * Math.log((Ds - fs) / (Ds - 100)) : null,
        hotAbove: Ts.hotAbove,
        coolantSecs: Ts.waterSecs
      }
    }

    function tD(ss) {
      return ss.baf2RxThrottle <= 0 && "running" !== ss.baf2RxState ? 0 : CD(ss, ss.baf2RxTarget).pelletsPerMin / 60
    }

    function kD(ss, Cs) {
      if (ss <= 0 || Cs <= 0) return 0;
      const ts = ss / Cs;
      return ts < .25 ? 1 : ts < .5 ? 2 : ts < .8 ? 3 : 4
    }

    function oD(ss, Cs) {
      const ts = {};
      for (const [ks, os] of Object.entries(Cs.params)) ts[ks] = "time" === ks ? hE(ss, os) : "amount" === ks ? pz(os) : String(Math.round(os));
      return ss(Cs.key, ts)
    }

    function ED(ss, Cs) {
      return {
        key: `${dx}${ss}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Cs
      }
    }

    function PD(ss) {
      var Cs;
      const ts = Nx(ss, Ks),
        ks = "running" === ss.baf2RxState,
        os = mO(ss),
        Es = ss.baf2RxHeat;
      var Ps;
      if (ks && Es > vO) return {
        key: null !== (Ps = os.fix) && void 0 !== Ps ? Ps : `${dx}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Os = ks ? CD(ss, ss.baf2RxTarget).coolantSecs : null,
        zs = "cryo" === jx(ss).Jq;
      if (null !== Os && Os >= 1 && Os <= 30) return ED(zs ? "rxWarnCryo" : "rxWarnWater", "bad");
      const hs = BO(cO(...ss.baf2RxDims)).waste,
        ps = ks ? oz(ss, hs, tD(ss)).fullInS : null;
      if (null !== ps && ps <= 120 && ss.baf2RxWaste >= .5 * hs) return ED("rxWarnWaste", "warn");
      if (null !== Os && Os >= 1) return ED(zs ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Os
      });
      const xs = "noWater" === ss.baf2RxState && Es > vO;
      if (ss.baf2RxDamage >= 1 && !xs) return ED("rxDamagedHeals", "warn", {
        pct: ss.baf2RxDamage
      });
      if (ss.baf2RxCryoCut) return ED("rxFix_cryoCut", "warn");
      const Ds = jx(ss);
      if ("noWater" === ss.baf2RxState && "cryo" === Ds.Jq) return ED("noWater" === ss.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const qs = os.fix === `${dx}rxFix_scramCool` || "idle" === ss.baf2RxState && ss.baf2RxTarget <= 0;
      if (qs && ss.baf2RxFuel <= 0) return ED("rxFix_noFuel", "warn");
      if (qs && ss.baf2RxWaterIn <= 0 && (null !== (Cs = ss.baf2RxCryoIn) && void 0 !== Cs ? Cs : 0) <= 0) return ED("rxFix_noWater", "warn");
      const fs = os.fix === `${dx}rxFix_scramCool` ? sz(ss) : null;
      if (null !== fs) return {
        key: fs.key,
        params: {
          amount: fs.amount
        },
        tone: "info"
      };
      if ("running" !== ss.baf2RxState && "idle" !== ss.baf2RxState && null !== os.fix) return {
        key: os.fix,
        params: {},
        tone: "scram" === ss.baf2RxState ? "info" : xs ? "bad" : "warn"
      };
      var Hs;
      if ("idle" === ss.baf2RxState && ss.baf2RxTarget <= 0) return {
        key: null !== (Hs = os.fix) && void 0 !== Hs ? Hs : `${dx}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Ts = ss.baf2RxCryoStarved;
      if ("cryo" === Ds.Jq && Ts && Ds.needPerS > 0 && Ds.usePerS < ex * Ds.needPerS) return ED("noWater" === Ts ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Ms = "cryo" === Ds.Jq,
        ws = Ds.needPerS > 0 && Ds.usePerS < ex * Ds.needPerS;
      if (Ms ? ws || Ds.makersShort > 0 && Ds.pct < 100 : Ds.pct < 100) {
        const Cs = Ms && ws ? Math.floor(100 * Ds.usePerS / Ds.needPerS) : Math.min(100, Ds.pct);
        if (Ds.makersShort > 0) {
          return ED(`${Ms?"rxCryoShortLine":"rxWaterShortLine"}${1===Ds.makersShort?"One":""}${!Ms&&ss.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Cs,
            count: Ds.makersShort
          })
        }
        return ED(Ms ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Cs
        })
      }
      const Xs = function(ss) {
        const [Cs, ts, ks] = ss.baf2RxStats, os = jx(ss), Es = IO({
          fuelHeat: Cs,
          cooling: ts,
          size: ks
        }, "cryo" === os.Jq ? OC.g : 1, !0);
        return Math.max(0, Es * mx(os.Jq) - os.inPerS)
      }(ss);
      if (ts && Xs > 0) return ED("cryo" === Ds.Jq ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Xs)
      });
      if (Es >= rO) return ED("rxHotLine", "warn");
      const As = CD(ss, ss.baf2RxTarget);
      var Ss;
      if (null !== As.overheatS) return ED("rxWillOverheat", "bad", {
        pct: ss.baf2RxTarget,
        time: As.overheatS,
        safe: null !== (Ss = As.hotAbove) && void 0 !== Ss ? Ss : 100
      });
      if (Math.abs(As.settle - Es) >= 3) return ED("rxSettling", "info", {
        pct: ss.baf2RxTarget,
        heat: Math.round(As.settle),
        time: As.settleS
      });
      const us = sz(ss);
      if (null !== us) return {
        key: us.key,
        params: {
          amount: us.amount
        },
        tone: "info"
      };
      const ns = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Cs && ("running" !== Cs || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ss.rods ? `${dO}rxLimitNoRods` : `${dO}rxLimit_${iO(ss)}`
      }({
        rods: ss.baf2RxStats[3],
        ...jO(ss)
      }, ss.baf2RxState, ss.baf2RxOut >= ex * ss.baf2RxMaxNow, !1);
      if (ns === `${dx}rxLimit_size`) {
        const [Cs, , ts, ks] = ss.baf2RxStats, os = ks > 0 && Cs > 0 ? Math.ceil(ts / (Cs / ks) - 1e-9) : ks, Es = ss.baf2RxDims.every((ss => ss >= bt("reactor").max));
        if (os < ks) return ED(Es ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: os,
          have: ks
        });
        if (Es) return ED("rxLimit_sizeMax", "info")
      }
      return null !== ns ? {
        key: ns,
        params: {},
        tone: "info"
      } : ED("rxSteady", "ok", {
        pct: ss.baf2RxTarget
      })
    }

    function OD(ss) {
      var Cs;
      if (ss.melted) return ED("rxMeltedBody", "bad");
      if (-1 === ss.bad) return ED("rxFix_noRoom", "warn");
      if (ss.bad > 0) return ED(1 === ss.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ss.bad
      });
      if (ss.left > 0) {
        const Cs = 1 === ss.left ? "One" : "";
        return ED(ss.canFill ? `rxPlanLeft${Cs}` : `rxPlanLeftNoFill${Cs}`, "info", {
          count: ss.left
        })
      }
      if (0 === ss.rods) return ED("rxLimitNoRods", "warn");
      const ts = null !== (Cs = ss.idle) && void 0 !== Cs ? Cs : 0;
      return ts > 0 ? ED(1 === ts ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: ts
      }) : ED("rxPlanReady", "ok")
    }

    function zD(ss) {
      return Math.floor(Math.max(0, ss[1] - 1) / 2)
    }

    function hD(ss) {
      if (ss >= LO && ss < gO) {
        const Cs = ss - LO;
        return {
          key: 0 === Cs ? `${dx}rxWhy_rodAlone` : 1 === Cs ? `${dx}rxWhy_rodOne` : `${dx}rxWhy_rod`,
          params: {
            count: String(Cs),
            heat: String(TO * (1 + MO * Cs))
          }
        }
      }
      return ss === gO ? {
        key: `${dx}rxWhy_channel`,
        params: {
          amount: String(XO)
        }
      } : ss === UO ? {
        key: `${dx}rxWhy_deadChannel`,
        params: {}
      } : ss === yO ? {
        key: `${dx}rxWhy_graphite`,
        params: {}
      } : {
        key: `${dx}rxWhy_core`,
        params: {}
      }
    }
    const pD = "buildAFactory2Game:";

    function xD(ss, Cs) {
      return 0 !== (ss.baf2RxFlags & Cs)
    }

    function DD(ss) {
      let {
        status: Cs,
        pending: ts,
        store: ks,
        explain: os
      } = ss;
      const {
        t: Es
      } = (0, Ho.F)(), Ps = xD(Cs, cs), Os = Cs.baf2RxTarget, zs = Cs.baf2RxThrottle, hs = function(ss) {
        return {
          press: () => {
            ss.throttlePress()
          },
          drag: Cs => {
            ss.throttleDrag(Cs)
          },
          release: () => {
            ss.throttleRelease()
          }
        }
      }(ks), ps = null === (xs = CD(Cs, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, xs - 10),
        red: xs
      };
      var xs;
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2RxThrottle", {
          Off: Ps
        }),
        onClick: () => {
          Ps && os(`${pD}rxWhy_startFirst`)
        },
        children: [(0, xE.jsx)("span", {
          className: "HideNarrow",
          children: Es(`${pD}rxThrottle`)
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, xE.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Os,
            disabled: Ps,
            style: Ps ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Es(`${pD}rxThrottle`),
            onPointerDown: () => {
              hs.press();
              const ss = () => {
                window.removeEventListener("pointerup", ss), window.removeEventListener("pointercancel", ss), hs.release()
              };
              window.addEventListener("pointerup", ss), window.addEventListener("pointercancel", ss)
            },
            onKeyUp: hs.release,
            onChange: ss => {
              hs.drag(Number(ss.target.value))
            }
          }), (0, xE.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${ps.amber}%, #ffb020 ${ps.amber}% ${ps.red}%, #ff3b30 ${ps.red}%)`
            },
            "aria-hidden": "true"
          }), (0, xE.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${zs}% + ${8*(1-zs/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, xE.jsxs)("b", {
          children: [`${Os}%`, (0, xE.jsx)("i", {
            className: xo()("Baf2RxPendingDot", {
              On: ts
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function qD(ss) {
      let {
        status: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), ks = CD(Cs, Cs.baf2RxTarget), os = jx(Cs).Jq, Es = ts("cryo" === os ? `${pD}rxRateCryo` : `${pD}rxRateWater`, {
        rate: Jx(ks.coolPerS)
      }), Ps = ts(`${pD}rxChain`, {
        pct: String(Cs.baf2RxTarget),
        out: pz(ks.out),
        heat: String(Math.round(ks.settle)),
        coolant: Es
      }), Os = null !== ks.coolantSecs ? ks.coolantSecs >= 1 ? ts("cryo" === os ? `${pD}rxThrottleCryoOut` : `${pD}rxThrottleWaterOut`, {
        time: hE(ts, ks.coolantSecs)
      }) : ts("cryo" === os ? `${pD}rxThrottleCryoDry` : `${pD}rxThrottleWaterDry`) : null;
      return (0, xE.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Ps, null !== Os ? (0, xE.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Os]
        }) : (0, xE.jsxs)("span", {
          children: [" \xb7 ", ts(`${pD}rxChainPellets`, {
            amount: xz(ks.pelletsPerMin)
          })]
        })]
      })
    }

    function fD(ss) {
      let {
        view: Cs,
        store: ts,
        explain: os,
        explainOnce: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), {
        status: Os
      } = Cs, [zs, hs] = (0, ks.useState)(!1), ps = xD(Os, cs), Ds = xD(Os, Ks), qs = !xD(Os, gs), fs = Os.baf2RxHeat > 100;
      return (0, xE.jsxs)(xE.Fragment, {
        children: [(0, xE.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, xE.jsx)(DD, {
            status: Os,
            pending: Cs.throttlePending,
            store: ts,
            explain: os
          }), (0, xE.jsx)(Yx, {
            on: Ds,
            label: Ds ? Ps(`${pD}rxOdLeft`, {
              time: hE(Ps, Os.baf2RxOdLeft)
            }) : Ps(`${pD}rxOverdrive`),
            locked: qs,
            pending: 0 !== (Cs.pendingFlags & Ks),
            toggle: () => {
              qs ? os(`${pD}rxOverdriveTier`, {
                amount: String(xs(13))
              }) : Ds ? ts.setFlag(Ks, !1) : Cs.odConfirmed ? ts.setFlag(Ks, !0) : hs(!0)
            }
          }), ps || Cs.startGuard ? (0, xE.jsx)(zP.o, {
            disabled: Cs.busy.has("start") || Cs.startGuard,
            onClick: () => {
              ts.tap("start", (() => {
                ts.setFlag(cs, !1)
              }))
            },
            children: Ps(Cs.startGuard ? `${pD}rxStarting` : `${pD}rxStart`)
          }) : (0, xE.jsx)("span", {
            className: xo()("Baf2RxScram", {
              Pulse: fs
            }),
            children: (0, xE.jsx)(zP.H, {
              onClick: () => {
                ts.shutDown()
              },
              children: Ps(`${pD}rxScram`)
            })
          })]
        }), (0, xE.jsx)(qD, {
          status: Os
        }), zs && (0, xE.jsx)(ix, {
          id: "baf2RxOdTitle",
          title: `${pD}rxOdConfirmTitle`,
          body: `${pD}rxOdConfirmBody`,
          yes: `${pD}rxOdConfirm`,
          cancel: () => {
            hs(!1)
          },
          confirm: () => {
            hs(!1), ts.tap("odConfirm", (() => {
              ts.confirmOverdrive(), ts.setFlag(Ks, !0)
            })), Es(`${pD}rxWhy_overdrive`)
          }
        })]
      })
    }

    function HD(ss) {
      let {
        view: Cs,
        store: ts,
        keepSize: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), {
        status: Es
      } = Cs;
      return (0, xE.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, xE.jsx)(Ix, {
          kind: "reactor",
          dims: Cs.dims,
          cap: Es.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ss => {
            ts.resize(ss)
          }
        }), ks ? (0, xE.jsx)(zP.d, {
          onClick: ks,
          children: os(`${pD}rxKeepSize`)
        }) : (0, xE.jsxs)(xE.Fragment, {
          children: [(0, xE.jsx)(Yx, {
            on: Cs.guide,
            label: os(`${pD}rxGuide`),
            toggle: () => {
              ts.toggleGuide()
            }
          }), xD(Es, ys) && (0, xE.jsx)(Yx, {
            on: Cs.starter,
            label: os(`${pD}rxStarter`),
            toggle: () => {
              ts.toggleStarter()
            }
          }), (0, xE.jsx)(gx, {
            status: Es,
            store: ts,
            busy: Cs.busy.has("fill")
          })]
        })]
      })
    }

    function TD(ss) {
      let {
        need: Cs,
        kind: ts = "reactor",
        explain: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), Es = Cs.length <= 3, Ps = Cs.reduce(((ss, Cs) => {
        let [, ts] = Cs;
        return ss + ts
      }), 0);
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2RxParts", {
          Compact: !Es
        }),
        onClick: () => {
          ks("battery" === ts ? `${pD}batWhy_store` : `${pD}rxShellHint`)
        },
        children: [Ps > 0 && (0, xE.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Ps ? os(`${pD}rxBlocksOne`) : os(`${pD}rxBlocks`, {
            blocks: String(Ps)
          })
        }), 0 === Cs.length ? (0, xE.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: os("battery" === ts ? `${pD}batPartsDone` : `${pD}rxShellDone`)
        }) : tz(Cs).map((ss => {
          let [Cs, ts, ks] = ss;
          const Ps = function(ss) {
            const Cs = Oz[ss];
            if (void 0 === Cs) return null;
            const [ts, ks, os] = Ez[Cs].colour.map((ss => Math.round(255 * ss)));
            return `rgb(${ts}, ${ks}, ${os})`
          }(Cs);
          return (0, xE.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Qo.h)(os, Cs),
            children: [(0, xE.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Ps ? {
                visibility: "hidden"
              } : {
                background: Ps
              },
              title: os(`${pD}rxShopGhost`)
            }), (0, xE.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, xE.jsx)(Mo.c, {
                itemName: Cs,
                amount: 0
              })
            }), (0, xE.jsx)("span", {
              className: "Baf2RxChipName",
              children: Es ? `${ts} ${Os=(0,Qo.h)(os,Cs),Os.replace(/^(Reactor|Battery) (?=\S)/,"")}` : ts
            }), ks >= ts ? (0, xE.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, xE.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Es ? os(`${pD}rxShopShort`, {
                count: String(ts - ks)
              }) : "\u2212" + (ts - ks)
            })]
          }, Cs);
          var Os
        }))]
      })
    }
    const MD = "buildAFactory2Game:";

    function wD(ss) {
      var Cs, ts, os, Es, Ps, Os, zs;
      let {
        store: hs,
        close: ps
      } = ss;
      const {
        t: xs
      } = (0, Ho.F)(), Ds = AP(), qs = rx(hs), {
        explained: fs,
        explain: Hs
      } = Bx("baf2RxExplained"), Ts = (0, ks.useCallback)(((ss, Cs) => {
        Hs(xs(ss, Cs))
      }), [Hs, xs]), Ms = null === qs || void 0 === qs ? void 0 : qs.status, ws = !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatReadOnly), Xs = ss => {
        Ms && Ds.send(Bs, bs(Ms.baf2BatAt, ss))
      }, [As, Ss, us] = null !== (Cs = null === qs || void 0 === qs ? void 0 : qs.dims) && void 0 !== Cs ? Cs : [0, 0, 0], ns = pz(null !== (ts = null === qs || void 0 === qs ? void 0 : qs.capacity) && void 0 !== ts ? ts : 0), vs = !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatFormed), ls = null !== (os = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatStored) && void 0 !== os ? os : 0, Vs = Math.max(1, null !== (Es = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatIslandCap) && void 0 !== Es ? Es : 1), Gs = Math.min(100, 100 * ls / Vs), as = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatNetPerS, Fs = function(ss, Cs, ts) {
        return ts > 0 && Cs >= ts ? "full" : void 0 !== ss && ss >= .05 ? "charging" : void 0 !== ss && ss <= -.05 && Cs > 0 ? "draining" : "steady"
      }(as, ls, null !== (Ps = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatIslandCap) && void 0 !== Ps ? Ps : 0), cs = null !== (Os = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatMadePerS) && void 0 !== Os ? Os : 0, Ks = null !== (zs = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatUsedPerS) && void 0 !== zs ? zs : 0;
      let Rs, Ls = {},
        gs = "info";
      if (Ms)
        if (vs) "charging" === Fs ? (Rs = `${MD}batLine_charging`, Ls = {
          time: hE(xs, (Vs - ls) / Math.max(.05, null !== as && void 0 !== as ? as : 0))
        }, gs = "ok") : "draining" === Fs ? (Rs = `${MD}batLine_draining`, Ls = {
          time: hE(xs, ls / Math.max(.05, -(null !== as && void 0 !== as ? as : 0)))
        }, gs = "warn") : Rs = "full" === Fs ? `${MD}batLine_full` : ls <= 0 && Ks > 0 ? `${MD}batLine_empty` : `${MD}batLine_steady`;
        else {
          var Us;
          const ss = OD({
            left: Ms.baf2BatNeed.reduce(((ss, Cs) => {
              let [, ts] = Cs;
              return ss + ts
            }), 0),
            bad: Ms.baf2BatBad,
            rods: 1,
            canFill: !0 === Ms.baf2BatCanFill,
            melted: !1
          });
          Rs = ss.key, Ls = {
            count: String(null !== (Us = ss.params.count) && void 0 !== Us ? Us : 0)
          }, gs = ss.tone
        }
      else Rs = `${MD}batLine_steady`;
      const ys = Math.max(cs, Ks, 1);
      return (0, xE.jsx)(OP.c, {
        close: ps,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xE.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, xE.jsx)(Mo.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, xE.jsxs)("div", {
                children: [(0, xE.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: xs(`${MD}batTitle`)
                }), Ms && (0, xE.jsxs)("p", {
                  className: xo()("Baf2RxSubtitle", {
                    good: vs && "charging" === Fs,
                    warn: vs && "draining" === Fs
                  }),
                  children: [As, "\xd7", Ss, "\xd7", us, " \xb7 ", xs(vs ? `${MD}batState_${Fs}` : `${MD}rxSubPlanShort`)]
                })]
              })]
            }), (0, xE.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ms && !ws && (0, xE.jsx)(Zx, {
                kind: "battery",
                cap: vs ? ns : void 0,
                busy: null === qs || void 0 === qs ? void 0 : qs.busy.has("apart"),
                apart: () => {
                  hs.tap("apart", (() => {
                    Xs("apart")
                  }))
                }
              }), (0, xE.jsx)(zP.e, {
                onClick: ps
              })]
            })]
          }), qs && Ms && (0, xE.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, xE.jsxs)("div", {
              className: xo()("Baf2RxFlow Baf2BatFlow", {
                Plan: !vs
              }),
              children: [(0, xE.jsx)(Gx, {
                kind: "Power",
                label: xs(`${MD}batMade`),
                number: vs ? `\u26a1 ${pz(cs)}/s` : "\u2014",
                note: xs(`${MD}batMadeNote`),
                share: vs ? cs / ys : void 0,
                onExplain: () => {
                  Ts(`${MD}batWhy_made`)
                }
              }), (0, xE.jsx)(ax, {
                kind: "Power",
                step: vs ? kD(cs, ys) : 0,
                planned: !vs
              }), (0, xE.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Ts(`${MD}batWhy_store`)
                },
                children: [(0, xE.jsx)(Fx, {
                  max: 100,
                  bands: [{
                    upTo: vs ? Gs : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, xE.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, xE.jsx)("b", {
                    className: "Baf2BatStored",
                    children: vs ? xs(`${MD}batStoredOf`, {
                      amount: pz(ls),
                      cap: pz(Ms.baf2BatIslandCap)
                    }) : xs(`${MD}batWillHold`, {
                      cap: ns
                    })
                  }), (0, xE.jsx)("span", {
                    children: xs(`${MD}batAdds`, {
                      cap: ns
                    })
                  }), vs && (0, xE.jsx)("small", {
                    children: xs(`${MD}batBreakNote`, {
                      cap: ns
                    })
                  })]
                })]
              }), (0, xE.jsx)(ax, {
                kind: "Power",
                step: vs ? kD(Ks, ys) : 0,
                planned: !vs
              }), (0, xE.jsx)(Gx, {
                kind: "Power",
                label: xs(`${MD}batUsed`),
                number: vs ? `\u26a1 ${pz(Ks)}/s` : "\u2014",
                note: xs(`${MD}batUsedNote`),
                share: vs ? Ks / ys : void 0,
                onExplain: () => {
                  Ts(`${MD}batWhy_used`)
                }
              })]
            }), (0, xE.jsx)(bx, {
              text: xs(Rs, Ls),
              tone: gs,
              explained: fs
            }), ws ? (0, xE.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: xs(`${MD}rxNotYours`)
            }) : !vs && (0, xE.jsxs)(xE.Fragment, {
              children: [(0, xE.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, xE.jsx)(Ix, {
                  kind: "battery",
                  dims: qs.dims,
                  cap: Ms.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ss => {
                    hs.resize(ss)
                  }
                }), (0, xE.jsx)(Yx, {
                  on: qs.guide,
                  label: xs(`${MD}rxGuide`),
                  toggle: () => {
                    hs.toggleGuide()
                  }
                }), Ms.baf2BatCanFill && (0, xE.jsx)(zP.h, {
                  disabled: !kz("battery", Ms.baf2BatNeed) || qs.busy.has("fill"),
                  onClick: () => {
                    hs.tap("fill", (() => {
                      Xs("fill")
                    }))
                  },
                  children: xs(`${MD}rxFill`)
                })]
              }), (0, xE.jsx)(TD, {
                need: Ms.baf2BatNeed,
                kind: "battery",
                explain: Ts
              })]
            })]
          })]
        })
      })
    }
    const XD = "buildAFactory2Game:",
      AD = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function SD(ss, Cs) {
      return ss === RO ? null : Cs ? "#4a4440" : ss < gO ? AD[ss - LO] : ss === gO ? "#3fd0f0" : ss === UO ? "#2c3e4c" : "#55585e"
    }

    function uD(ss) {
      let {
        inner: Cs,
        looks: ts,
        layer: ks,
        setLayer: os,
        glow: Es,
        melted: Ps,
        explain: Os
      } = ss;
      const {
        t: zs
      } = (0, Ho.F)(), [hs, ps, xs] = Cs, Ds = Math.max(0, Math.min(ps - 1, ks)), qs = [];
      for (let Hs = 0; Hs < xs; Hs++)
        for (let ss = 0; ss < hs; ss++) {
          var fs;
          const Cs = null !== (fs = ts[(Ds * xs + Hs) * hs + ss]) && void 0 !== fs ? fs : RO,
            ks = SD(Cs, Ps),
            os = Cs >= LO && Cs < gO;
          qs.push(null === ks ? (0, xE.jsx)("circle", {
            cx: ss + .5,
            cy: Hs + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ss},${Hs}`) : (0, xE.jsx)("rect", {
            x: ss + .06,
            y: Hs + .06,
            width: .88,
            height: .88,
            fill: ks,
            opacity: os && !Ps ? .5 + .5 * Es : 1,
            onClick: ss => {
              ss.stopPropagation();
              const ts = hD(Cs);
              Os(ts.key, ts.params)
            }
          }, `${ss},${Hs}`))
        }
      return (0, xE.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, xE.jsx)("svg", {
          className: xo()("Baf2RxMapGrid", {
            Melted: Ps
          }),
          viewBox: `0 0 ${Math.max(1,hs)} ${Math.max(1,xs)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": zs(`${XD}rxWhy_core`),
          onClick: () => {
            Os(`${XD}rxWhy_core`, {})
          },
          children: qs
        }), ps > 1 && (0, xE.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, xE.jsx)("button", {
            type: "button",
            "aria-label": zs(`${XD}rxLayerDown`),
            disabled: Ds <= 0,
            onClick: () => {
              os(Ds - 1)
            },
            children: "\u25bc"
          }), (0, xE.jsxs)("span", {
            children: [(0, xE.jsx)("span", {
              className: "HideNarrow",
              children: zs(`${XD}rxLayer`, {
                n: String(Ds + 1),
                of: String(ps)
              })
            }), (0, xE.jsx)("span", {
              className: "ShowNarrow",
              children: zs(`${XD}rxLayerShort`, {
                n: String(Ds + 1),
                of: String(ps)
              })
            })]
          }), (0, xE.jsx)("button", {
            type: "button",
            "aria-label": zs(`${XD}rxLayerUp`),
            disabled: Ds >= ps - 1,
            onClick: () => {
              os(Ds + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const nD = "buildAFactory2Game:",
      vD = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: lO,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: NO,
        kind: "red"
      }],
      lD = [50, lO, 100];

    function VD(ss) {
      let {
        stats: Cs,
        t: ts,
        explain: ks
      } = ss;
      const os = iO(Cs),
        Es = Math.max(1, Cs.fuelHeat, Cs.cooling, Cs.size),
        Ps = [
          ["fuel", `${nD}rxBarRods`, Cs.fuelHeat],
          ["cooling", `${nD}rxBarCooling`, Cs.cooling],
          ["size", `${nD}rxBarSize`, Cs.size]
        ];
      return (0, xE.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          ks(`${nD}rxWhy_bars`)
        },
        children: [(0, xE.jsx)("span", {
          className: "Baf2RxMostLine",
          children: ts(`${nD}rxMost`, {
            amount: pz(Math.min(Cs.fuelHeat, Cs.cooling, Cs.size))
          })
        }), (0, xE.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Ps.map((ss => {
            let [Cs, ks, Ps] = ss;
            return (0, xE.jsxs)("span", {
              className: xo()("Baf2RxMostBar", Cs, {
                Low: Cs === os
              }),
              children: [(0, xE.jsx)("small", {
                children: ts(ks)
              }), (0, xE.jsx)("i", {
                children: (0, xE.jsx)("b", {
                  style: {
                    width: 100 * Ps / Es + "%"
                  }
                })
              })]
            }, Cs)
          }))
        })]
      })
    }

    function GD(ss) {
      var Cs;
      let {
        view: ts,
        heat: os,
        settle: Es,
        settleLine: Ps,
        settleBad: Os,
        explain: zs
      } = ss;
      const {
        t: hs
      } = (0, Ho.F)(), {
        status: ps
      } = ts, xs = ps.baf2RxAt.join(","), [Ds, qs] = (0, ks.useState)((() => zD(ts.inner)));
      (0, ks.useEffect)((() => {
        qs(zD(ts.inner))
      }), [xs, ts.inner[1]]);
      const fs = null !== (Cs = ts.plan) && void 0 !== Cs ? Cs : jO(ps),
        Hs = ts.plan ? ts.plan.powerPerUnit : ps.baf2RxStats[8],
        Ts = null === os ? null : "alarm" === (Ms = eO(ps)) ? "red" : "hot" === Ms ? "hot" : "warm" === Ms ? "warm" : "cold";
      var Ms;
      const ws = !ps.baf2RxFormed && function(ss, Cs) {
          return 0 !== (ss.baf2RxFlags & Cs)
        }(ps, Rs),
        Xs = ps.baf2RxDamage,
        As = ps.baf2RxDamageTrend;
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2RxCore", null !== Ts && void 0 !== Ts ? Ts : "plan"),
        children: [(0, xE.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, xE.jsx)(uD, {
            inner: ts.inner,
            looks: ts.looks,
            layer: Ds,
            setLayer: qs,
            glow: ps.baf2RxFormed ? ps.baf2RxThrottle / 100 : 1,
            melted: ws,
            explain: zs
          }), (0, xE.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              zs(`${nD}rxWhy_heat`)
            },
            children: [null !== os ? (0, xE.jsxs)(xE.Fragment, {
              children: [(0, xE.jsx)("b", {
                children: hs(`${nD}rxHeatPct`, {
                  pct: String(os)
                })
              }), (0, xE.jsx)("span", {
                className: xo()("Baf2RxBand", Ts),
                children: hs(`${nD}rxBand_${Ts}`)
              })]
            }) : (0, xE.jsx)("b", {
              children: hs(`${nD}rxHeat`)
            }), null !== Ps && (0, xE.jsx)("span", {
              className: xo()("Baf2RxSettle", {
                Bad: Os
              }),
              children: Ps
            }), Xs >= 1 && (0, xE.jsxs)("span", {
              className: xo()("Baf2RxDamage", As),
              children: [hs(`${nD}rxDamageLine`, {
                pct: String(Xs)
              }), " \xb7 ", hs(`${nD}rxDamage_${As}`), (0, xE.jsx)("i", {
                children: (0, xE.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Xs)}%`
                  }
                })
              })]
            })]
          }), (0, xE.jsx)(Fx, {
            max: NO,
            bands: vD,
            ticks: lD,
            now: os,
            settle: Es,
            settleTone: Os ? "bad" : null,
            onExplain: () => {
              zs(`${nD}rxWhy_heat`)
            }
          })]
        }), (0, xE.jsx)(VD, {
          stats: fs,
          t: hs,
          explain: zs
        }), Hs > 0 && (0, xE.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            zs(`${nD}rxWhy_perPellet`)
          },
          children: hs(`${nD}rxPerPellet`, {
            amount: pz(Hs)
          })
        })]
      })
    }

    function aD(ss, Cs) {
      var ts;
      if (!ss.baf2RxStore) return {
        note: Cs(`${nD}rxUpTo`, {
          amount: pz(ss.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [ks, os] = ss.baf2RxStore, Es = os > 0 ? ks / os : 0, Ps = String(Math.floor(100 * Es)), Os = null !== (ts = ss.baf2RxStoreNetPerS) && void 0 !== ts ? ts : 0, zs = function(ss) {
        var Cs, ts;
        const [ks, os] = null !== (Cs = ss.baf2RxStore) && void 0 !== Cs ? Cs : [0, 0], Es = null !== (ts = ss.baf2RxStoreNetPerS) && void 0 !== ts ? ts : 0;
        return os > 0 && ks >= os - 1 ? "running" === ss.baf2RxState ? `${dx}rxStoreFull` : `${dx}rxStoreFullOnly` : Es > .05 ? `${dx}rxStoreLine` : Es < -.05 ? "running" === ss.baf2RxState ? `${dx}rxStoreUsesMore` : `${dx}rxStoreDraining` : `${dx}rxStorePct`
      }(ss);
      return {
        note: Cs(zs, zs === `${nD}rxStoreLine` ? {
          pct: Ps,
          time: hE(Cs, (os - ks) / Os)
        } : {
          pct: Ps
        }),
        share: Es
      }
    }

    function FD(ss) {
      let {
        view: Cs,
        explain: ts,
        preview: ks
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), {
        status: Es
      } = Cs, Ps = BO(cO(...Cs.dims)), Os = tD(Es), zs = Math.min(Math.round(Es.baf2RxFuel), Ps.fuel), hs = "running" === Es.baf2RxState, ps = hs ? kD(Es.baf2RxOut, Es.baf2RxMaxNow) : 0, xs = function(ss, Cs, ts) {
        const ks = jx(ss),
          os = "cryo" === ks.Jq,
          Es = ts ? ts.coolantSecs : ks.pct >= 100 && ss.baf2RxOut >= 1 ? CD(ss, ss.baf2RxThrottle).coolantSecs : null;
        let Ps, Os = !1;
        if (ks.pct < 100) {
          const ts = 1 === ks.makersShort,
            Es = !os && ss.baf2RxCryoOpen ? "OrCryo" : "";
          Ps = ks.makersShort > 0 ? Cs(os ? `${nD}rxCryoAddMixer${ts?"":"s"}` : `${nD}rxWaterAddCondenser${ts?"":"s"}${Es}`, {
            count: String(ks.makersShort)
          }) : Cs(`${nD}rxWaterNeeds`, {
            rate: Jx(ks.needPerS)
          })
        } else if (null !== Es) Ps = Cs(`${nD}rxWaterRunsOut`, {
          time: hE(Cs, Es)
        });
        else if (ks.waterBeside > 0) Ps = Cs(`${nD}rxCryoPlusWater`, {
          rate: Jx(ks.waterBeside)
        });
        else {
          const ss = function(ss) {
            return ss.inPerS <= 0 ? "rxWaterNoSupply" : ss.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(ks);
          Os = "rxWaterNoSupply" === ss, Ps = Cs(`${nD}${ss}`, {
            amount: pz(ks.stored)
          })
        }
        return {
          kind: os ? "Cryo" : "Water",
          label: Cs(os ? `${nD}rxCryo` : `${nD}rxWater`),
          number: `${Jx(ks.usePerS)}/s`,
          preview: ts ? `${Jx(ts.coolPerS)}/s` : null,
          note: Ps,
          tone: "noWater" === ss.baf2RxState ? "danger" : Os ? "warn" : (zs = ks.pct, hs = Es, zs < 100 ? "danger" : null === hs ? null : hs < 300 ? "danger" : "warn"),
          share: ks.pct / 100,
          why: os ? `${nD}rxWhy_cryo` : `${nD}rxWhy_water`,
          short: ks.pct < 100
        };
        var zs, hs
      }(Es, os, ks), Ds = oz(Es, Ps.waste, Os), qs = aD(Es, os), fs = CD(Es, Es.baf2RxTarget), Hs = hs && Math.abs(fs.settle - Es.baf2RxHeat) >= 3, Ts = ks ? ks.pelletsPerMin / 60 : null;
      return (0, xE.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xE.jsx)(Gx, {
            kind: "Fuel",
            label: os(`${nD}rxFuel`),
            number: String(zs),
            preview: null !== Ts && Ts > 0 && Es.baf2RxFuel > 0 ? hE(os, Es.baf2RxFuel / Ts) : null,
            note: Es.baf2RxFuel <= 0 ? os(`${nD}rxFuelEmpty`) : Os > 0 ? os(`${nD}rxFuelLeft`, {
              time: hE(os, Es.baf2RxFuel / Os)
            }) : os(1 === zs ? `${nD}rxFuelPellet` : `${nD}rxFuelPellets`),
            tone: "noFuel" === Es.baf2RxState ? "danger" : Es.baf2RxFuel < 2 ? "warn" : null,
            share: Es.baf2RxFuel / Ps.fuel,
            onExplain: () => {
              ts(`${nD}rxWhy_fuel`)
            }
          }), (0, xE.jsx)(Gx, {
            kind: xs.kind,
            label: xs.label,
            number: xs.number,
            preview: xs.preview,
            note: xs.note,
            tone: xs.tone,
            share: xs.share,
            onExplain: () => {
              ts(xs.why)
            }
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xE.jsx)(ax, {
            kind: "Fuel",
            step: ps,
            short: "noFuel" === Es.baf2RxState
          }), (0, xE.jsx)(ax, {
            kind: xs.kind,
            step: ps,
            short: xs.short || "noWater" === Es.baf2RxState
          })]
        }), (0, xE.jsx)(GD, {
          view: Cs,
          heat: Es.baf2RxHeat,
          settle: Math.min(NO, fs.settle),
          settleLine: Hs ? os(`${nD}rxHeatSettles`, {
            pct: String(Math.round(fs.settle)),
            time: hE(os, fs.settleS)
          }) : null,
          settleBad: fs.settle > 100,
          explain: ts
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xE.jsx)(ax, {
            kind: "Power",
            step: ps
          }), (0, xE.jsx)(ax, {
            kind: "Waste",
            step: hs && Es.baf2RxFuel - Es.baf2RxPu > 0 ? ps : 0,
            short: Ds.full
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xE.jsx)(Gx, {
            kind: "Power",
            label: os(`${nD}rxPowerOut`),
            number: `\u26a1 ${pz(Es.baf2RxOut)}/s`,
            preview: ks ? pz(ks.out) : null,
            note: qs.note,
            share: qs.share,
            onExplain: () => {
              ts(`${nD}rxWhy_power`)
            }
          }), (0, xE.jsx)(Gx, {
            kind: "Waste",
            label: os(`${nD}rxWaste`),
            number: `${Math.floor(Es.baf2RxWaste)}/${Ps.waste}`,
            note: Ds.full ? os(`${nD}rxWasteFull`) : null !== Ds.fullInS ? os(`${nD}rxWasteFullIn`, {
              time: hE(os, Ds.fullInS)
            }) : os(`${nD}rxWasteSpent`),
            tone: "wasteFull" === Es.baf2RxState ? "danger" : Ds.full ? "warn" : null,
            share: Es.baf2RxWaste / Ps.waste,
            onExplain: () => {
              ts(`${nD}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function BD(ss) {
      let {
        view: Cs,
        explain: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = Cs.plan;
      if (!os) return null;
      const Es = os.fuelHeat <= 0 ? null : os.cooling > 0 ? Math.min(NO, 100 * os.fuelHeat / os.cooling) : NO,
        Ps = ks(`${nD}rxPlanAtFull`);
      return (0, xE.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, xE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xE.jsx)(Gx, {
            kind: "Fuel",
            label: ks(`${nD}rxFuel`),
            number: ks(`${nD}rxPlanPerMin`, {
              amount: xz(os.pelletsPerMin)
            }),
            note: ks(`${nD}rxPlanPellets`),
            onExplain: () => {
              ts(`${nD}rxWhy_fuel`)
            }
          }), (0, xE.jsx)(Gx, {
            kind: "Water",
            label: ks(`${nD}rxWater`),
            number: `${Jx(os.waterPerS)}/s`,
            note: Cs.status.baf2RxCryoOpen && os.waterPerS > 0 ? ks(`${nD}rxPlanOrCryo`, {
              rate: Jx(IO(os, OC.g) * OC.l)
            }) : Ps,
            onExplain: () => {
              ts(`${nD}rxWhy_water`)
            }
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xE.jsx)(ax, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, xE.jsx)(ax, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, xE.jsx)(GD, {
          view: Cs,
          heat: null,
          settle: Es,
          settleLine: null === Es ? null : ks(`${nD}rxPlanHeat`, {
            pct: String(Math.round(Es))
          }),
          settleBad: null !== Es && Es > 100,
          explain: ts
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, xE.jsx)(ax, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, xE.jsx)(ax, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, xE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, xE.jsx)(Gx, {
            kind: "Power",
            label: ks(`${nD}rxPowerOut`),
            number: `\u26a1 ${pz(os.max)}/s`,
            note: Ps,
            onExplain: () => {
              ts(`${nD}rxWhy_power`)
            }
          }), (0, xE.jsx)(Gx, {
            kind: "Waste",
            label: ks(`${nD}rxWaste`),
            number: ks(`${nD}rxPlanPerMin`, {
              amount: xz(os.pelletsPerMin)
            }),
            note: ks(`${nD}rxWasteSpent`),
            onExplain: () => {
              ts(`${nD}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const bD = "buildAFactory2Game:";

    function cD(ss, Cs) {
      return 0 !== (ss.baf2RxFlags & Cs)
    }

    function KD(ss) {
      var Cs, ts;
      let {
        store: os,
        close: Es
      } = ss;
      const {
        t: Ps
      } = (0, Ho.F)(), Os = rx(os), {
        explained: zs,
        hinting: hs,
        explain: ps,
        explainOnce: xs
      } = Bx("baf2RxExplained"), Ds = (0, ks.useCallback)(((ss, Cs) => {
        ps(Ps(ss, Cs))
      }), [ps, Ps]), qs = (0, ks.useCallback)(((ss, Cs) => {
        xs(ss, Ps(ss, Cs))
      }), [xs, Ps]), [fs, Hs] = (0, ks.useState)(!1), [Ts, Ms] = (0, ks.useState)(!1), ws = null === Os || void 0 === Os ? void 0 : Os.status, Xs = null === ws || void 0 === ws ? void 0 : ws.baf2RxAt.join(","), As = !0 === (null === ws || void 0 === ws ? void 0 : ws.baf2RxFormed);
      (0, ks.useEffect)((() => {
        Ms(!1), Hs(!1)
      }), [Xs, As]), (0, ks.useEffect)((() => () => {
        os.closed()
      }), [os]);
      const Ss = void 0 !== ws && cD(ws, Us),
        us = ws ? As ? eO(ws) : null !== Os && void 0 !== Os && Os.plan ? function(ss, Cs) {
          if (ss <= 0) return "off";
          if (Cs <= 0) return "alarm";
          const ts = 100 * ss / Cs;
          return ts < 50 ? "calm" : ts < rO ? "warm" : ts <= 100 ? "hot" : "alarm"
        }(Os.plan.fuelHeat, Os.plan.cooling) : "off" : "off",
        ns = ws ? mO(ws) : null,
        vs = Os ? As ? PD(Os.status) : function(ss) {
          var Cs, ts;
          const {
            status: ks
          } = ss;
          return OD({
            left: ks.baf2RxNeed.reduce(((ss, Cs) => {
              let [, ts] = Cs;
              return ss + ts
            }), 0),
            bad: ks.baf2RxBad,
            rods: null !== (Cs = null === (ts = ss.plan) || void 0 === ts ? void 0 : ts.rods) && void 0 !== Cs ? Cs : 0,
            canFill: cD(ks, Ls),
            melted: cD(ks, Rs),
            idle: ss.looks.reduce(((ss, Cs) => ss + (Cs === UO ? 1 : 0)), 0)
          })
        }(Os) : null,
        ls = hs && null !== vs && ("ok" === vs.tone || "info" === vs.tone),
        Vs = ws ? function(ss) {
          const Cs = 0 !== (ss.baf2RxFlags & cs),
            ts = ss.baf2RxHeat < GO;
          return 0 !== (ss.baf2RxFlags & Rs) || ts && (Cs || !ss.baf2RxFormed) ? null : ss.baf2RxFormed && !Cs ? {
            key: `${dO}rxApartScram`,
            params: {}
          } : {
            key: `${dO}rxApartCooling`,
            params: {
              pct: String(GO)
            }
          }
        }(ws) : null,
        [Gs, as, Fs] = null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.dims) && void 0 !== Cs ? Cs : [0, 0, 0],
        Bs = `${Gs}\xd7${as}\xd7${Fs}`;
      return (0, xE.jsx)(OP.c, {
        close: Es,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, xE.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, xE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, xE.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, xE.jsx)(Qx, {
                mood: us
              }), (0, xE.jsxs)("div", {
                children: [(0, xE.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Ps(`${bD}rxTitle`)
                }), Os && (0, xE.jsxs)("p", {
                  className: xo()("Baf2RxSubtitle", As && (null === ns || void 0 === ns ? void 0 : ns.tone)),
                  children: [As && !Ss ? (0, xE.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Ps(`${bD}rxChangeSize`),
                    onClick: () => {
                      if (!ws) return;
                      const ss = cD(ws, cs);
                      var Cs;
                      (Cs = {
                        scram: ss,
                        heat: ws.baf2RxHeat
                      }).scram && Cs.heat < GO ? Hs(!0) : Ds(ss ? `${bD}rxResizeCooling` : `${bD}rxResizeHot`, {
                        pct: String(GO)
                      })
                    },
                    children: [Bs, " \u270e"]
                  }) : Bs, " \xb7 ", Ps(As ? null !== (ts = null === ns || void 0 === ns ? void 0 : ns.label) && void 0 !== ts ? ts : `${bD}rxState_running` : `${bD}rxSubPlanShort`)]
                })]
              })]
            }), (0, xE.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Os && !Ss && (0, xE.jsx)(Zx, {
                kind: "reactor",
                busy: Os.busy.has("apart"),
                whyNot: Vs ? () => {
                  Ds(Vs.key, Vs.params)
                } : null,
                apart: () => {
                  os.tap("apart", (() => {
                    os.send("apart")
                  }))
                }
              }), (0, xE.jsx)(zP.e, {
                onClick: Es
              })]
            })]
          }), Os && vs && (0, xE.jsxs)("div", {
            className: "Baf2RxBody",
            children: [As ? (0, xE.jsx)(FD, {
              view: Os,
              explain: Ds,
              preview: sD(Os.status)
            }) : (0, xE.jsx)(BD, {
              view: Os,
              explain: Ds
            }), (0, xE.jsx)(bx, {
              text: ls ? `${oD(Ps,vs)} ${Ps(`${bD}rxTapHint`)}` : oD(Ps, vs),
              tone: vs.tone,
              explained: zs
            }), Ss ? (0, xE.jsxs)(xE.Fragment, {
              children: [(0, xE.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Ps(`${bD}rxNotYours`)
              }), (0, xE.jsx)(Ux, {
                status: Os.status,
                store: os,
                readOnly: !0
              })]
            }) : As && !Ts ? (0, xE.jsxs)(xE.Fragment, {
              children: [(0, xE.jsx)(fD, {
                view: Os,
                store: os,
                explain: Ds,
                explainOnce: qs
              }), void 0 !== Os.status.baf2RxLayout && Rx(Os.status) && (0, xE.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, xE.jsx)(Ux, {
                  status: Os.status,
                  store: os,
                  readOnly: !1,
                  bare: !0
                }), (0, xE.jsx)(gx, {
                  status: Os.status,
                  store: os,
                  busy: Os.busy.has("fill")
                })]
              })]
            }) : (0, xE.jsxs)(xE.Fragment, {
              children: [(0, xE.jsx)(HD, {
                view: Os,
                store: os,
                keepSize: As ? () => {
                  Ms(!1)
                } : void 0
              }), Cz(Os.dims, Os.status.baf2RxDims) && (0, xE.jsx)(TD, {
                need: Os.status.baf2RxNeed,
                explain: Ds
              }), (0, xE.jsx)(Ux, {
                status: Os.status,
                store: os,
                readOnly: !1
              })]
            }), fs && (0, xE.jsx)(ix, {
              id: "baf2ResizeTitle",
              title: `${bD}rxResizeConfirmTitle`,
              body: `${bD}rxResizeConfirmBody`,
              yes: `${bD}rxChangeSize`,
              cancel: () => {
                Hs(!1)
              },
              confirm: () => {
                Hs(!1), Ms(!0)
              }
            })]
          })]
        })
      })
    }
    class RD {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ss) {
        this.view = ss;
        for (const Cs of this.listeners) Cs()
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

    function LD(ss) {
      let {
        requests: Cs,
        store: ts,
        power: os,
        water: Es,
        reactor: Ps,
        battery: Os,
        collider: zs,
        terminal: hs,
        quests: ps,
        tutorial: xs,
        close: Ds,
        leave: qs,
        askIslands: fs,
        showCore: Hs,
        openSocial: Ts
      } = ss;
      const {
        userContext: Ms
      } = (0, fO.b)(), ws = qO.featureFlags.useSocialFeatures && Ms.isLoggedIn(), [Xs, As] = (0, ks.useState)((() => ts.get()));
      (0, ks.useEffect)((() => ts.subscribe((() => {
        As(ts.get())
      }))), [ts]);
      const Ss = "islands" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) ? Xs.backToCore : void 0;
      return (0, xE.jsxs)(eP, {
        requests: Cs,
        children: ["core" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(Yp, {
          view: Xs.core,
          close: Ds,
          askIslands: fs
        }), "dropMap" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(mp, {
          message: Xs.dropMap,
          quests: ps,
          close: Ds,
          leave: qs
        }), "islands" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(Hx, {
          message: Xs.islands,
          arrivedAtMs: Xs.arrivedAtMs,
          close: Ss ? () => {
            Hs(Ss)
          } : Ds,
          leave: qs,
          openSocial: ws ? Ts : null
        }), "quests" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(xp, {
          store: ps,
          tutorial: xs,
          close: Ds
        }), "transfer" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(ch, {
          message: Xs.transfer,
          arrivedAtMs: Xs.arrivedAtMs,
          close: Ds,
          leave: qs
        }), "power" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(TP, {
          store: os,
          close: Ds
        }), "water" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(dP, {
          store: Es,
          close: Ds
        }), "reactor" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(KD, {
          store: Ps,
          close: Ds
        }), "battery" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(wD, {
          store: Os,
          close: Ds
        }), "collider" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(dz, {
          store: zs,
          close: Ds
        }), "terminal" === (null === Xs || void 0 === Xs ? void 0 : Xs.kind) && (0, xE.jsx)(Vx, {
          store: hs,
          close: Ds,
          send: ss => {
            Cs.send(zC, ss)
          }
        })]
      })
    }
    var gD = ts(41629);

    function UD(ss, Cs) {
      return ss.distSq - Cs.distSq
    }
    class yD {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ss, Cs, ts, ks) {
        let os = this.pool[this.list.length];
        os || (os = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Cs,
          liftRem: ts,
          dot: ks
        }, this.pool.push(os)), os.x = ss.x, os.y = ss.y, os.distSq = ss.distSq, os.element = Cs, os.liftRem = ts, os.dot = ks, this.list.push(os)
      }
    }
    class WD {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ss, this.sizes = new WeakMap, this.observer = new ResizeObserver((ss => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Cs of ss) {
            const ss = Cs.borderBoxSize[0];
            "dot" !== Cs.target.dataset.crowded && 0 !== ss.inlineSize && 0 !== ss.blockSize && this.sizes.set(Cs.target, {
              width: ss.inlineSize,
              height: ss.blockSize
            })
          }
        })), this.remPx = 16, this.Gx = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.lV = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.lV)
      }
      observe(ss) {
        this.observer.observe(ss)
      }
      unobserve(ss) {
        this.observer.unobserve(ss)
      }
      run(ss) {
        const Cs = ss.list;
        Cs.sort(UD);
        const ts = this.pxPerVw,
          ks = this.pxPerVh;
        this.Gx.length = 0, this.hud && this.Gx.push(...this.hud.boxes(performance.now()));
        for (const Es of Cs) {
          var os;
          const ss = this.sizes.get(Es.element);
          let Cs = "no";
          if (ss && ss.width > 0) {
            const os = Es.x * ts,
              Ps = Es.y * ks - Es.liftRem * this.remPx;
            this.fit(os, Ps, ss.width, ss.height) || (Cs = Es.dot && this.fit(os, Ps, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (os = Es.element.dataset.crowded) && void 0 !== os ? os : "no") !== Cs && ("no" === Cs ? delete Es.element.dataset.crowded : Es.element.dataset.crowded = Cs), "hidden" !== Cs && (0, gD.d)(Es.element, Es.x, Es.y)
        }
        Cs.length = 0
      }
      fit(ss, Cs, ts, ks) {
        const os = ss - ts / 2,
          Es = ss + ts / 2,
          Ps = Cs - ks,
          Os = this.Gx;
        for (let zs = 0; zs < Os.length; zs += 4)
          if (os < Os[zs + 1] - 2 && Es > Os[zs] + 2 && Ps < Os[zs + 3] - 2 && Cs > Os[zs + 2] + 2) return !1;
        return Os.push(os, Es, Ps, Cs), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.lV)
      }
    }
    const iD = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class rD {
      constructor() {
        this.cards = iD.map((ss => document.getElementsByClassName(ss))), this.watched = iD.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ss) {
        ss - this.refreshedAt > 1e3 && (this.refreshedAt = ss, this.stale = !0);
        for (let ts = 0; ts < this.cards.length; ts++) {
          var Cs;
          const ss = null !== (Cs = this.cards[ts][0]) && void 0 !== Cs ? Cs : null;
          ss !== this.watched[ts] && this.watch(ts, ss)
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
        for (const Cs of this.watched) {
          if (!Cs || Cs.closest(".NoRoom")) continue;
          const ts = Cs.getBoundingClientRect();
          let ks = ts.top,
            os = ts.bottom;
          if (Cs === this.watched[0] && this.hud) {
            const ss = this.hud.getBoundingClientRect();
            ks = Math.max(ks, ss.top), os = Math.min(os, ss.bottom)
          }
          ts.width > 0 && os > ks && ss.push(ts.left, ts.right, ks, os)
        }
      }
      watch(ss, Cs) {
        const ts = this.watched[ss];
        var ks, os;
        (ts && this.sizes.unobserve(ts), this.watched[ss] = Cs, this.stale = !0, Cs && this.sizes.observe(Cs), 0 === ss) && (null === (ks = this.hud) || void 0 === ks || ks.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.closest(".Baf2QuestHud")) && void 0 !== os ? os : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var ZD = ts(41635);
    class QD {
      constructor(ss) {
        this.onElement = ss, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ss) {
        const Cs = [];
        for (let ts = 0; ts + 4 < ss.length; ts += 5) {
          const ks = [ss[ts], ss[ts + 1], ss[ts + 2]];
          Cs.push({
            key: ks.join(","),
            pos: ks,
            status: dk[ss[ts + 3]],
            kind: XC[ss[ts + 4]]
          })
        }
        this.markers = Cs, this.keys = new Set(Cs.map((ss => {
          let {
            key: Cs
          } = ss;
          return Cs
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
        let Cs = this.refs.get(ss);
        return Cs || (Cs = Cs => {
          const ts = this.elements.get(ss);
          var ks, os;
          ts && (null === (ks = this.onElement) || void 0 === ks || ks.call(this, ts, !1));
          Cs ? (this.elements.set(ss, Cs), null === (os = this.onElement) || void 0 === os || os.call(this, Cs, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Cs)), Cs
      }
      onAfterRender(ss, Cs, ts) {
        for (const ks of this.markers) {
          const os = this.elements.get(ks.key);
          if (!os) continue;
          const Es = (0, ZD.c)(os, ss, Cs, ks.pos, 1.05, 24);
          Es && ts.add(Es, os, .45, !0)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    const JD = {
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
    const ID = (0, ks.memo)((function(ss) {
        let {
          status: Cs,
          kind: ts,
          bindRef: ks
        } = ss;
        const {
          t: os
        } = (0, Ho.F)(), Es = function(ss, Cs) {
          var ts;
          if ("noFuel" === ss) {
            var ks, os;
            const ss = null === (ks = lC[Cs]) || void 0 === ks || null === (os = ks.fuels) || void 0 === os ? void 0 : os.find((ss => dC.includes(ss)));
            return null !== ss && void 0 !== ss ? ss : JD.noFuel
          }
          return void 0 !== (null === (ts = lC[Cs]) || void 0 === ts ? void 0 : ts.cryoMade) ? "noOutlet" === ss ? "Fluid Pipe" : "noInput" === ss ? "Biomass" : JD[ss] : JD[ss]
        }(Cs, ts);
        return (0, xE.jsxs)("div", {
          className: xo()("Baf2StallMarker", Cs),
          ref: ks,
          hidden: !0,
          children: [Es && (0, xE.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, xE.jsx)(Mo.c, {
              itemName: Es,
              amount: 0
            })
          }), (0, xE.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Cs ? "?" : "!"
          }), (0, xE.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: os(`buildAFactory2Game:stallTag_${Cs}`)
          })]
        })
      })),
      YD = (0, ks.memo)((function(ss) {
        let {
          controller: Cs
        } = ss;
        const [ts, os] = (0, ks.useState)((() => Cs.get()));
        return (0, ks.useEffect)((() => (os(Cs.get()), Cs.subscribe((() => {
          os(Cs.get())
        })))), [Cs]), (0, xE.jsx)("div", {
          className: "Baf2StallMarkers",
          children: ts.map((ss => (0, xE.jsx)(ID, {
            status: ss.status,
            kind: ss.kind,
            bindRef: Cs.bind(ss.key)
          }, ss.key)))
        })
      })),
      dD = Ot.m + 150;
    class eD {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ss, Cs) {
        const ts = Cs - ss;
        null === this.offset || ts < this.offset ? this.offset = ts : this.offset = Math.min(ts, this.offset + .02 * (Cs - this.sampledAt)), this.sampledAt = Cs
      }
      toLocal(ss) {
        var Cs;
        return ss + (null !== (Cs = this.offset) && void 0 !== Cs ? Cs : 0) + dD
      }
    }
    var ND = ts(41638);
    const mD = 15 * Math.PI / 180,
      jD = Math.SQRT2,
      sq = [4, 2];

    function Cq(ss, Cs) {
      const ts = [1 / 0, 1 / 0, 1 / 0],
        ks = [-1 / 0, -1 / 0, -1 / 0];
      for (const zs of ss)
        for (let ss = 0; ss < 3; ss++) ts[ss] = Math.min(ts[ss], zs[ss]), ks[ss] = Math.max(ks[ss], zs[ss]);
      const os = (ts[0] + ks[0]) / 2,
        Es = (ts[1] + ks[1]) / 2,
        Ps = (ts[2] + ks[2]) / 2;
      let Os = 0;
      for (const zs of ss) Os = Math.max(Os, Math.hypot(zs[0] - os, zs[1] - Es, zs[2] - Ps));
      return {
        x: os,
        y: Es,
        z: Ps,
        r: Os + Cs
      }
    }

    function tq(ss, Cs, ts) {
      const ks = Cs.x - ss.x,
        os = Cs.y - ss.y,
        Es = Cs.z - ss.z,
        Ps = Math.sqrt(ks * ks + os * os + Es * Es);
      if (Ps <= Cs.r + 8) return 1;
      const Os = Cs.r / Ps,
        zs = Math.sqrt(1 - Os * Os),
        hs = zs < -ss.cosHalf,
        ps = (ks * ss.dx + os * ss.dy + Es * ss.dz) / Ps;
      if (!hs && ps < ss.cosHalf * zs - ss.sinHalf * Os) return 0;
      const xs = ts * jD * ss.frameMs * ss.pxPerBlock / (Ps - Cs.r);
      for (let Ds = 0; Ds < sq.length; Ds++)
        if (xs * sq[Ds] <= 1) return sq[Ds];
      return 1
    }

    function kq(ss, Cs) {
      return {
        name: ss,
        at: Cs,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const oq = [0, 0, 0];

    function Eq(ss, Cs, ts) {
      let [, ks, os, Es, Ps, Os] = Cs;
      const zs = Ot.h * (null !== Ps && void 0 !== Ps ? Ps : 1),
        hs = [];
      for (let qs = 0; qs < ks.length; qs += 3) hs.push([ks[qs] + .5, ks[qs + 1] + .65, ks[qs + 2] + .5]);
      const ps = [];
      for (let qs = 0; qs < hs.length - 1; qs++) {
        const [ss, Cs] = [hs[qs], hs[qs + 1]];
        ps.push([(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2])
      }
      const xs = hs.slice(1, -1),
        Ds = new Uint8Array(xs.length);
      for (const qs of null !== Os && void 0 !== Os ? Os : []) Ds[qs >> 1] |= 1 & qs ? 2 : 1;
      return {
        island: ss,
        length: xs.length,
        loop: Es,
        cellsPerMs: zs,
        edges: ps,
        FT: xs,
        bounds: Cq([...ps, ...xs], .3),
        changed: !0,
        culled: !1,
        hide: Ds,
        items: os.map((ss => {
          let [Cs, ks] = ss;
          return kq(Cs, (0, Ot.F)(Cs, ks, ts, zs).at)
        }))
      }
    }

    function Pq(ss, Cs) {
      const {
        items: ts
      } = ss;
      if (0 === ts.length) return;
      const ks = ss.length / ss.cellsPerMs,
        os = Math.floor((Cs - ts[0].at) / ks) - 1;
      if (os > 0)
        for (const Es of ts) Es.at += os * ks
    }

    function Oq(ss, Cs) {
      const ts = Math.min(Math.floor(Cs), ss.length - 1),
        ks = ss.hide[ts];
      return 0 !== ks && 0 !== (ks & (Cs - ts < .5 ? 1 : 2))
    }

    function zq(ss, Cs) {
      const ts = Math.min(Math.floor(Cs), ss.length - 1),
        ks = Cs - ts,
        os = ks < .5,
        Es = os ? ss.edges[ts] : ss.FT[ts],
        Ps = os ? ss.FT[ts] : ss.edges[ts + 1],
        Os = os ? 2 * ks : 2 * ks - 1;
      oq[0] = Es[0] + (Ps[0] - Es[0]) * Os, oq[1] = Es[1] + (Ps[1] - Es[1]) * Os, oq[2] = Es[2] + (Ps[2] - Es[2]) * Os
    }
    const hq = Math.PI / 4;
    class pq {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new eD, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.lV = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ss) {
        const Cs = performance.now();
        this.clock.sample(ss.baf2BeltLinesAt, Cs), this.queue(ss.baf2BeltLinesAt, ss, 0, null, null, 0), this.applyDue(Cs)
      }
      onMoves(ss) {
        const Cs = performance.now(),
          ts = ss.baf2BeltMovesAt;
        this.clock.sample(ts, Cs);
        for (const [ks, os, Es, Ps] of ss.baf2BeltMoveList) null === os ? this.queue(ts - Es, null, ks, null, null, null !== Ps && void 0 !== Ps ? Ps : 0) : this.queue(ts - Es, null, ks, os, null !== Ps && void 0 !== Ps ? Ps : null, 0);
        this.applyDue(Cs)
      }
      start(ss) {
        this.pool = new ND.d(ss, {
          scale: .3,
          yaw: hq
        }, 64), this.lV(), window.addEventListener("resize", this.lV)
      }
      onAfterRender(ss) {
        const {
          pool: Cs
        } = this;
        if (!Cs) return;
        const ts = performance.now(),
          ks = ts - this.lastRenderAt;
        this.lastRenderAt = ts, ks < 100 && (this.frameMs += .1 * (ks - this.frameMs));
        const os = ts + this.frameMs;
        this.applyDue(os);
        const Es = ss.cameraPosition,
          Ps = Cs.follow(Es);
        this.setView(ss, Es);
        const Os = this.frame++;
        for (let zs = 0; zs < this.shown.length; zs++) {
          const ss = this.shown[zs],
            ts = tq(this.view, ss.bounds, ss.cellsPerMs),
            ks = ss.culled && 0 !== ts;
          if (ss.culled = 0 === ts, !Ps && !ss.changed && !ks && (0 === ts || (Os + zs) % ts !== 0)) continue;
          ss.changed = !1, ss.loop && (Pq(ss, os), (0, Ot.A)(ss.items, ss.length, os, ss.cellsPerMs));
          let Es = ss.length;
          for (let Os = 0; Os < ss.items.length; Os++) {
            const ts = ss.items[Os],
              ks = (0, Ot.J)(ts.at, Es, os, ss.cellsPerMs);
            if (Es = ks - Ot.s, Oq(ss, ks)) {
              null === ts.kind || ts.hidden || (ts.kind.hide(ts.slot), ts.hidden = !0);
              continue
            }
            let zs = ts.kind;
            if (null === zs) {
              if (zs = Cs.kindOf(ts.name), null === zs) continue;
              ts.kind = zs, ts.slot = zs.take(), ts.hidden = !0, ts.drawn = NaN
            } else if (ks === ts.drawn && !ts.hidden && !Ps) continue;
            zq(ss, ks), zs.write(ts.slot, oq[0], oq[1], oq[2]), ts.hidden = !1, ts.drawn = ks
          }
        }
        Cs.commit()
      }
      dispose() {
        var ss;
        window.removeEventListener("resize", this.lV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ss = this.pool) || void 0 === ss || ss.dispose(), this.pool = null
      }
      setView(ss, Cs) {
        const {
          cameraDir: ts,
          lastDir: ks
        } = this, os = ss.cameraDirection;
        for (let ps = 0; ps < 3; ps++) ks[ps] = ts[ps], ts[ps] = os[ps];
        const Es = ts[0] * ks[0] + ts[1] * ks[1] + ts[2] * ks[2],
          Ps = Number.isNaN(Es) ? 0 : Math.acos(Math.min(1, Math.max(-1, Es))),
          {
            width: Os,
            height: zs
          } = this,
          hs = ss.tanHalfFovX;
        ! function(ss, Cs, ts, ks, os, Es, Ps) {
          let Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ss.x = Cs[0], ss.y = Cs[1], ss.z = Cs[2], ss.dx = ts[0], ss.dy = ts[1], ss.dz = ts[2];
          const zs = Math.min(Math.PI, Math.atan(Math.sqrt(ks * ks + os * os)) + mD + Os);
          ss.cosHalf = Math.cos(zs), ss.sinHalf = Math.sin(zs), ss.pxPerBlock = Es / (2 * os), ss.frameMs = Ps
        }(this.view, Cs, ts, hs, hs * zs / Os, zs * window.devicePixelRatio, this.frameMs, Ps)
      }
      queue(ss, Cs, ts, ks, os, Es) {
        const Ps = Math.max(this.clock.toLocal(ss), this.lastPendingAt);
        this.lastPendingAt = Ps, this.pending.push({
          at: Ps,
          lines: Cs,
          line: ts,
          name: ks,
          pos: os,
          idx: Es
        })
      }
      applyDue(ss) {
        const {
          pending: Cs
        } = this;
        for (; this.pendingHead < Cs.length && Cs[this.pendingHead].at <= ss;) {
          const ss = Cs[this.pendingHead++];
          if (ss.lines) this.applyLines(ss.lines, ss.at), ss.lines = null;
          else {
            const Cs = this.lines.get(ss.line);
            Cs && this.applyMove(Cs, ss, ss.at)
          }
        }
        this.pendingHead === Cs.length ? (Cs.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Cs.length && (Cs.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ss, Cs) {
        this.clearIsland(ss.baf2BeltIsland);
        for (const ts of ss.baf2BeltLineList) this.lines.set(ts[0], Eq(ss.baf2BeltIsland, ts, Cs));
        this.shown = [...this.lines.values()]
      }
      applyMove(ss, Cs, ts) {
        let {
          name: ks,
          pos: os,
          idx: Es
        } = Cs;
        ss.changed = !0, ss.loop && (Pq(ss, ts), (0, Ot.A)(ss.items, ss.length, ts, ss.cellsPerMs)), null !== ks && null !== os ? (0, Ot.C)(ss.items, ss.length, kq(ks, ts), os, ts, ss.cellsPerMs) : null !== ks ? ss.items.push(kq(ks, ts)) : ss.items.length > Es && this.release((0, Ot.M)(ss.items, ss.length, ts, ss.cellsPerMs, Es))
      }
      clearIsland(ss) {
        for (const [Cs, ts] of this.lines)
          if (ts.island === ss) {
            for (const ss of ts.items) this.release(ss);
            this.lines.delete(Cs)
          }
      }
      release(ss) {
        null !== ss.kind && (ss.kind.release(ss.slot), ss.kind = null, ss.slot = -1, ss.hidden = !0, ss.drawn = NaN)
      }
    }
    var xq = ts(39694),
      Dq = ts(41650);

    function qq(ss) {
      let {
        depth: Cs,
        store: ts,
        t: os
      } = ss;
      const Es = function(ss) {
        const [Cs, ts] = (0, ks.useState)(ss.lastPlayerY());
        return (0, Kh.e)(Vo, ts), (0, ks.useEffect)((() => {
          ts(ss.lastPlayerY())
        }), [ss]), Cs
      }(ts);
      if (null === Es) return null;
      const [Ps, Os] = Cs, zs = Es > Ps ? Ps : null !== Os && Es < Os ? Os : null, hs = {
        y: zE(Es),
        target: null === zs ? "" : zE(zs)
      };
      return (0, xE.jsx)("span", {
        className: xo()("Baf2QuestDepth", {
          Reached: null === zs
        }),
        children: os(`${Uh}${null===zs?"questDepthReached":"questDepth"}`, hs)
      })
    }

    function fq(ss) {
      let {
        also: Cs,
        view: ts,
        t: ks
      } = ss;
      return (0, xE.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, xE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, xE.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, xE.jsx)("strong", {
            children: ks(`${Uh}questAlsoDownHere`)
          }), (0, xE.jsx)("span", {
            className: "Baf2QuestChips",
            children: Cs.map((ss => {
              let [Cs, os, Es, Ps] = ss;
              return (0, xE.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": ks(`${Uh}questAlsoItem`, {
                  item: Wh(ks, ts.itemNames[Cs], Cs),
                  have: String(os),
                  need: String(Es)
                }),
                children: [(0, xE.jsx)(Zh, {
                  item: Cs
                }), (0, xE.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${os}/${Es}`
                }), null !== Ps && (0, xE.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: ks(`${Uh}questAlsoDepth`, {
                    y: zE(Ps)
                  })
                })]
              }, Cs)
            }))
          })]
        })]
      })
    }
    var Hq = ts(5334);

    function Tq(ss) {
      let {
        expanded: Cs,
        inventoryOpen: ts,
        children: os
      } = ss;
      const Es = (0, ks.useRef)(null);
      return (0, ks.useEffect)((() => {
        const ss = Es.current,
          Cs = null === ss || void 0 === ss ? void 0 : ss.closest(".RightElements"),
          ks = null === ss || void 0 === ss ? void 0 : ss.firstElementChild;
        if (!ss || !Cs || !ks) return;
        return (0, Dq.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Cs, ks], (() => {
          const os = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === os.length) return;
          const Es = Math.max(...os.map((ss => ss.getBoundingClientRect().bottom))),
            Ps = Cs.getBoundingClientRect(),
            Os = ts ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Os) {
            const Cs = parseFloat(getComputedStyle(ks).marginLeft) + parseFloat(getComputedStyle(ks).marginRight),
              ts = Ps.right - Os.getBoundingClientRect().right - 8 - Cs;
            ss.style.setProperty("--baf2-quest-room", `${ts}px`), ss.classList.toggle("NoRoom", ts < 150)
          } else ss.style.removeProperty("--baf2-quest-room"), ss.classList.remove("NoRoom");
          const zs = Es - Ps.top + 8,
            hs = function(ss, Cs, ts) {
              const ks = Cs.getBoundingClientRect(),
                os = ss.getBoundingClientRect(),
                Es = (0, Hq.g)(os.left, os.right, ks.top + ts);
              if (null !== Es && Es < ks.bottom) return Es - ks.top;
              return ks.height - (parseFloat(getComputedStyle(Cs).paddingBottom) || 0)
            }(ss, Cs, zs) - 8,
            ps = window.innerHeight / 2 - Ps.top,
            {
              top: xs,
              maxHeight: Ds
            } = function(ss, Cs, ts, ks, os) {
              const Es = Math.min(ts, Math.max(0, Cs - ss)),
                Ps = os ? ss : Math.max(ss, Math.min(ks - Es / 2, Cs - Es));
              return {
                top: Ps,
                maxHeight: Math.max(0, Cs - Ps)
              }
            }(zs, hs, function(ss) {
              const Cs = ss.firstElementChild,
                ts = Cs ? Cs.scrollHeight - Cs.clientHeight : 0;
              return ss.getBoundingClientRect().height + Math.max(0, ts)
            }(ks), ps, (0, pE.e)());
          ss.style.top = `${xs}px`, ss.style.maxHeight = `${Ds}px`
        }))
      }), [ts]), (0, xE.jsx)("div", {
        ref: Es,
        className: xo()("Baf2QuestHud", {
          Expanded: Cs
        }),
        children: os
      })
    }

    function Mq(ss) {
      let {
        amount: Cs,
        t: ts
      } = ss;
      return (0, xE.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, xE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, xE.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: ts(`${Uh}questStepsDone`, {
            amount: String(Cs)
          })
        })]
      })
    }

    function wq(ss) {
      let {
        pulse: Cs
      } = ss;
      return 0 === Cs ? null : (0, xE.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Cs)
    }

    function Xq(ss) {
      var Cs;
      let {
        store: ts
      } = ss;
      const os = (0, Kh.g)(vo, ts.get()),
        [Es, Ps] = (0, ks.useState)(!1),
        {
          t: Os
        } = (0, Ho.F)(),
        zs = (0, pE.f)(),
        {
          openInGameMenuName: hs,
          openEverythingMenuName: ps
        } = (0, zo.j)(["openInGameMenuName", "openEverythingMenuName"]),
        xs = "inventory" === hs && null === ps,
        Ds = null !== hs && !xs || null !== ps;
      if (! function(ss) {
          return null !== ss.name || null !== ss.side
        }(os) || Ds || "off" === os.tutorial) return null;
      const qs = co(os.rows),
        fs = qs.filter((ss => ss.done)).length,
        Hs = function(ss, Cs) {
          const ts = Lo(ss);
          let ks = 0;
          return ss.filter(((ss, os) => !!ss.justFinished || !(ss.done || os < ts || ks > Cs) && (ks++, !0)))
        }(os.rows, zs ? 0 : 2),
        Ts = zs ? Hs : function(ss, Cs) {
          const ts = Cs.filter((ss => !ss.justFinished));
          if (ts.length < 2) return [...Cs];
          const ks = ss.indexOf(ts[0]),
            os = ss.indexOf(ts[ts.length - 1]),
            Es = new Set(co(ss));
          return ss.filter(((ss, ts) => Cs.includes(ss) || ss.done && Es.has(ss) && ts > ks && ts < os))
        }(os.rows, Hs),
        Ms = Es ? os.rows : Ts,
        ws = Es || zs ? [] : function(ss, Cs) {
          const ts = new Array(Cs.length + 1).fill(0),
            ks = new Set(co(ss));
          let os = 0;
          for (const Es of ss) os < Cs.length && Es === Cs[os] ? os++ : Es.done && ks.has(Es) && ts[os]++;
          return ts
        }(os.rows, Ts),
        Xs = Es || Ts.length < os.rows.length || null !== os.reward,
        As = bo(os),
        Ss = As ? Os(`${Uh}questLineComplete`) : os.tier ? Ih(Os, os.tier) : Os(`${Uh}currentQuest`),
        us = function(ss) {
          var Cs, ts;
          if (bo(ss)) return null;
          const ks = null === (Cs = ss.chapters) || void 0 === Cs ? void 0 : Cs.find((Cs => {
            let [ts] = Cs;
            return ts === ss.tier
          }));
          if (!ks) return null;
          const os = ks[1].filter((ss => !ss[4]));
          if (0 === os.length) return null;
          const Es = null === (ts = ss.name) || void 0 === ts ? void 0 : ts[0],
            Ps = ss => os.findIndex((Cs => Cs[0] === Es && (!ss || !Cs[3]))),
            Os = Ps(!0),
            zs = Os >= 0 ? Os : Ps(!1);
          if (zs >= 0) return [zs + 1, os.length];
          const hs = os.filter((ss => ss[3])).length;
          return [Math.min(hs + 1, os.length), os.length]
        }(os);
      return (0, xE.jsx)(xq.d, {
        placement: "topRight",
        children: (0, xE.jsx)(Tq, {
          expanded: Es,
          inventoryOpen: xs,
          children: (0, xE.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: yh,
            children: [null !== os.name && (0, xE.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, xE.jsx)(wq, {
                pulse: os.pulse
              }), (0, xE.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, xE.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Ss, us && (0, xE.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Os(`${Uh}questPlaceLabel`, {
                      n: String(us[0]),
                      total: String(us[1])
                    }),
                    children: Os(`${Uh}questPlace`, {
                      n: String(us[0]),
                      total: String(us[1])
                    })
                  }), os.tier && os.core && !As && (0, xE.jsx)(Yh, {
                    core: os.core,
                    t: Os
                  })]
                })
              }), (0, xE.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Os(`${Uh}${os.name[0]}`, ih(os.name[1]))
              }), (qs.length > 1 || Xs) && (0, xE.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [qs.length > 1 && (0, xE.jsx)(dh, {
                  rows: qs,
                  t: Os
                }), Xs && (0, xE.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Es,
                  onClick: () => {
                    Ps(!Es)
                  },
                  children: [(0, xE.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Os(`${Uh}questStepsToggle`, {
                      done: String(fs),
                      total: String(qs.length)
                    })
                  }), (0, xE.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Es ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, xE.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Ms.map(((ss, Cs) => {
                  var Es;
                  const Ps = ss.current && os.depth;
                  return (0, xE.jsxs)(ks.Fragment, {
                    children: [(null !== (Es = ws[Cs]) && void 0 !== Es ? Es : 0) > 0 && (0, xE.jsx)(Mq, {
                      amount: ws[Cs],
                      t: Os
                    }), (0, xE.jsx)(eh, {
                      row: ss,
                      view: os,
                      t: Os,
                      extra: Ps && (0, xE.jsx)(qq, {
                        depth: Ps,
                        store: ts,
                        t: Os
                      })
                    })]
                  }, ss.id)
                })), (null !== (Cs = ws[Ms.length]) && void 0 !== Cs ? Cs : 0) > 0 && (0, xE.jsx)(Mq, {
                  amount: ws[Ms.length],
                  t: Os
                }), os.also.length > 0 && (0, xE.jsx)(fq, {
                  also: os.also,
                  view: os,
                  t: Os
                })]
              }), Es && os.reward && (0, xE.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Os(`${Uh}questReward`), (0, xE.jsx)(Zh, {
                  item: os.reward
                }), Wh(Os, os.itemNames[os.reward], os.reward)]
              })]
            }), os.side && (0, xE.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Fo(os, Date.now()) && (0, xE.jsx)(wq, {
                pulse: os.sideCameUpAt
              }), (0, xE.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Os(`${Uh}questSide`)
              }), (0, xE.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Os(`${Uh}${os.side.name[0]}`, ih(os.side.name[1]))
              }), (0, xE.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, xE.jsx)(eh, {
                  row: os.side.row,
                  view: os,
                  t: Os
                })
              })]
            })]
          })
        })
      })
    }
    const Aq = "baf2ToastView";
    class Sq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ss, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ss,
          holdMs: Cs
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ss = this.dropCovered();
          ss && this.show(ss.message, ss.holdMs)
        }), 250));
        const ts = this.dropCovered();
        null !== ts && (ts.holdMs > 0 || "baf2ToastCelebrate" === ts.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ss.baf2ToastStyle && this.show(ts.message, ts.holdMs);
        const ks = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ss.baf2ToastStyle && ks > 0) return this.pending = {
          message: ss,
          holdMs: Cs
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ss = this.pending;
          this.pending = null, ss && this.present(ss.message, ss.holdMs)
        }), ks));
        this.present(ss, Cs)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ss, Cs) {
        this.clearTimers(), this.pending = null;
        const ts = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ss.baf2ToastText,
          style: ss.baf2ToastStyle,
          swapped: ts,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ss.baf2ToastStyle ? 1500 : Cs), this.vx();
        const ks = Math.min(8e3, Math.max(1e3, ss.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), ks)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.vx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.vx()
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
      vx() {
        So.j.vx(Aq, this.view, !0)
      }
    }
    var uq = ts(66);
    const nq = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function vq(ss) {
      let {
        store: Cs
      } = ss;
      const ts = (0, Kh.g)(Aq, Cs.get()),
        {
          openInGameMenuName: ks,
          openEverythingMenuName: os
        } = (0, zo.j)(["openInGameMenuName", "openEverythingMenuName"]),
        Es = ts && (0, xE.jsxs)("div", {
          className: xo()("Baf2Toast", nq[ts.style], {
            Swapped: ts.swapped,
            Leaving: ts.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === ts.style && (0, xE.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, xE.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, xE.jsx)(wo.c, {
              text: ts.text
            })
          })]
        }, ts.id);
      return null !== ks && null === os ? (0, uq.createPortal)((0, xE.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Es
      }), document.body) : (0, xE.jsx)(xq.d, {
        children: Es
      })
    }
    const lq = "baf2AreaView";
    class Vq {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.hO = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.hO = null
      }
      arrive(ss, Cs) {
        Cs && function(ss) {
          return "home" === ss.baf2AreaPlace && void 0 !== ss.baf2AreaNameText
        }(ss) ? this.hO = ss : this.show(ss)
      }
      release() {
        const ss = this.hO;
        null !== ss && this.show(ss)
      }
      show(ss) {
        this.clearTimer(), this.hO = null;
        const Cs = void 0 === ss.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ss,
          ms: Cs
        }, this.vx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.vx()
        }), Cs)
      }
      dispose() {
        this.clearTimer(), this.hO = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      vx() {
        So.j.vx(lq, this.view, !0)
      }
    }

    function Gq(ss) {
      var Cs;
      let {
        store: ts
      } = ss;
      const {
        t: ks
      } = (0, Ho.F)(), os = (0, Kh.g)(lq, ts.get());
      if (!os) return null;
      const {
        area: Es
      } = os, Ps = Es.baf2AreaResetMinutes;
      return (0, xE.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Es.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${os.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, xE.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Es.baf2AreaHeading && (0, xE.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: ks(Es.baf2AreaHeading)
        }), (0, xE.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Cs = Es.baf2AreaNameText) && void 0 !== Cs ? Cs : ks(Es.baf2AreaName)
        }), Es.baf2AreaNote && (0, xE.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: ks(Es.baf2AreaNote)
        }), void 0 !== Ps && (0, xE.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: ks("buildAFactory2Game:areaWildsReset", {
            time: hE(ks, 60 * Ps)
          })
        })]
      }, os.id)
    }
    const aq = "baf2GearGauge";
    class Fq {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      oM(ss) {
        var Cs;
        if (this.clearLinger(), null === ss.gearPowerKind) return void this.set(null);
        const ts = "jetpack" === ss.gearPowerKind && (ks = ss.gearChargeState, os = ss.gearCharge, "flying" === ks || "charging" === ks || "outOfCharge" === ks || "ceiling" === ks || "offPlot" === ks || "noPower" === ks && os <= 0);
        var ks, os;
        const Es = !0 === (null === (Cs = this.view) || void 0 === Cs ? void 0 : Cs.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Ps = ts || "jetpack" === ss.gearPowerKind && Es;
        this.set({
          gauge: ss,
          jetShown: Ps
        }), Ps && !ts && (this.lingerTimer = setTimeout((() => {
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
        this.view = ss, So.j.vx(aq, ss, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Bq = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function bq(ss) {
      let {
        store: Cs
      } = ss;
      const ts = (0, Kh.g)(aq, Cs.get());
      return ts ? "jetpack" === ts.gauge.gearPowerKind ? (0, xE.jsx)(cq, {
        view: ts
      }) : (0, xE.jsx)(Kq, {
        gauge: ts.gauge
      }) : null
    }

    function cq(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), {
        gauge: ks
      } = Cs, os = ks.gearChargeMax > 0 ? Math.max(0, Math.min(1, ks.gearCharge / ks.gearChargeMax)) : 0, Es = Bq[ks.gearChargeState], Ps = Es ? ts(Es) : null;
      return (0, xE.jsxs)("div", {
        className: xo()("Baf2JetArc", {
          Shown: Cs.jetShown,
          Low: os < .2,
          Warm: os >= .2 && os < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - os)
        },
        "aria-hidden": !Cs.jetShown,
        children: [(0, xE.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, xE.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Rq,
            pathLength: 100
          }), (0, xE.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Rq,
            pathLength: 100
          })]
        }), (0, xE.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * os), "%"]
        }), Ps && (0, xE.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Ps
        })]
      })
    }

    function Kq(ss) {
      let {
        gauge: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), ks = function(ss, Cs) {
        switch (Cs.gearPowerKind) {
          case "skyPack":
            return ss("buildAFactory2Game:gearSkyPack", {
              charge: Cs.gearCharge,
              max: Cs.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ss("buildAFactory2Game:gearIslandDraw", {
              power: PC(Cs.gearIslandPower),
              cost: PC(Cs.gearCostPerUse)
            });
          case "barrier":
            return ss("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Cs.gearCharge),
              max: Cs.gearChargeMax,
              power: PC(Cs.gearIslandPower)
            });
          default:
            return null
        }
      }(ts, Cs);
      return null === ks ? null : (0, xE.jsx)(xq.d, {
        children: (0, xE.jsx)("div", {
          className: xo()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Cs.gearChargeState || "outOfCharge" === Cs.gearChargeState
          }),
          role: "status",
          children: ks
        })
      })
    }
    const Rq = (() => {
      const ss = ss => {
        const Cs = ss * Math.PI / 180;
        return `${(40*Math.cos(Cs)).toFixed(2)} ${(40*Math.sin(Cs)).toFixed(2)}`
      };
      return `M ${ss(160)} A 40 40 0 1 1 ${ss(380)}`
    })();
    class Lq {
      constructor(ss) {
        this.onElement = ss, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      oM(ss) {
        let Cs = ss.baf2LabelsReset || ss.baf2LabelsIsland !== this.island;
        Cs && (this.labels.clear(), this.island = ss.baf2LabelsIsland);
        for (const [ts, ks, os, Es, Ps] of ss.baf2LabelsList) {
          const ss = `${ts},${ks},${os}`,
            Os = this.labels.get(ss);
          null === Es ? Cs = this.labels.delete(ss) || Cs : Os && Os.item === Es && (Os.count === Ps || Os.count >= 0 && Ps >= 0) ? Os.count !== Ps && (Os.count = Ps, this.writeCount(ss, Ps)) : (this.labels.set(ss, {
            key: ss,
            pos: [ts, ks, os],
            item: Es,
            count: Ps
          }), this.writeCount(ss, Ps), Cs = !0)
        }
        if (this.changes++, Cs) {
          this.snapshot = [...this.labels.values()];
          for (const ss of this.listeners) ss()
        }
      }
      bindCount(ss) {
        const Cs = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ss}`;
        let ts = this.countRefs.get(Cs);
        return ts || (ts = ts => {
          var ks, os;
          ts ? (this.countElements.set(Cs, ts), this.writeCount(ss, null !== (ks = null === (os = this.labels.get(ss)) || void 0 === os ? void 0 : os.count) && void 0 !== ks ? ks : -1)) : (this.countElements.delete(Cs), this.countRefs.delete(Cs))
        }, this.countRefs.set(Cs, ts)), ts
      }
      setCountWords(ss) {
        this.countWords = ss;
        for (const [Cs, ts] of this.labels) this.writePart(`words|${Cs}`, ss(ts.count), ts.count)
      }
      writeCount(ss, Cs) {
        this.writePart(`bare|${ss}`, OE(Cs), Cs), this.countElements.has(`words|${ss}`) && this.writePart(`words|${ss}`, this.countWords(Cs), Cs)
      }
      writePart(ss, Cs, ts) {
        const ks = this.countElements.get(ss);
        if (!ks || ts < 0) return;
        const os = ks.firstChild;
        os && 3 === os.nodeType && !os.nextSibling ? os.nodeValue !== Cs && (os.nodeValue = Cs) : ks.textContent !== Cs && (ks.textContent = Cs)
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
        let Cs = this.refs.get(ss);
        return Cs || (Cs = Cs => {
          const ts = this.elements.get(ss);
          var ks, os;
          ts && (null === (ks = this.onElement) || void 0 === ks || ks.call(this, ts, !1));
          Cs ? (this.elements.set(ss, Cs), null === (os = this.onElement) || void 0 === os || os.call(this, Cs, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Cs)), Cs
      }
      onAfterRender(ss, Cs, ts, ks) {
        for (const os of this.snapshot) {
          const Es = this.elements.get(os.key);
          if (!Es) continue;
          if (ks(os.key)) {
            (0, gD.f)(Es, !0);
            continue
          }
          const Ps = (0, ZD.c)(Es, ss, Cs, os.pos, 1.1, 24);
          Ps && ts.add(Ps, Es, 0, !1)
        }
      }
    }
    const gq = (0, ks.memo)((function(ss) {
        let {
          item: Cs
        } = ss;
        return (0, xE.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, xE.jsx)(Mo.c, {
            itemName: Cs,
            amount: 0
          })
        })
      })),
      Uq = (0, ks.memo)((function(ss) {
        let {
          label: Cs,
          bindRef: ts,
          countRef: ks,
          wordsRef: os
        } = ss;
        return (0, xE.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: ts,
          hidden: !0,
          children: [(0, xE.jsx)(gq, {
            item: Cs.item
          }), Cs.count >= 0 && (0, xE.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, xE.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: os
            }), (0, xE.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: ks
            })]
          })]
        })
      })),
      yq = (0, ks.memo)((function(ss) {
        let {
          store: Cs
        } = ss;
        const {
          t: ts
        } = (0, Ho.F)(), [os, Es] = (0, ks.useState)((() => Cs.list()));
        return (0, ks.useEffect)((() => (Es(Cs.list()), Cs.subscribe((() => {
          Es(Cs.list())
        })))), [Cs]), (0, ks.useEffect)((() => {
          Cs.setCountWords((ss => ts("buildAFactory2Game:labelSiloCount", {
            count: OE(ss)
          })))
        }), [Cs, ts]), (0, xE.jsx)("div", {
          className: "Baf2IslandLabels",
          children: os.map((ss => -2 === ss.count ? null : (0, xE.jsx)(Uq, {
            label: ss,
            bindRef: Cs.bind(ss.key),
            countRef: Cs.bindCount(ss.key),
            wordsRef: Cs.bindCount(ss.key, "words")
          }, ss.key)))
        })
      })),
      Wq = {
        read: () => !0,
        write: () => {}
      };

    function iq(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }

    function rq(ss) {
      let [Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds] = ss;
      const qs = void 0 === xs || void 0 === Ds ? function(ss) {
        return [Math.floor((ss - 1) / 2), 0]
      }(Es) : [xs, Ds];
      return {
        kind: 0 === zs ? "reactor" : "battery",
        box: Rt([Cs, ts, ks], os, Es, Ps, Os, qs),
        formed: 1 === hs,
        level: ps
      }
    }
    class Zq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wq;
        this.guideSetting = ss, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ss.read()
      }
      oM(ss) {
        var Cs;
        const ts = new Map;
        for (const ks of ss.baf2RxPlanList) {
          const ss = rq(ks);
          ts.set(iq(ss.box.ctrl), ss)
        }
        this.plans = ts, this.layouts = new Map((null !== (Cs = ss.baf2RxLayouts) && void 0 !== Cs ? Cs : []).map((ss => {
          let [Cs, ts, ks, os] = ss;
          return [iq([Cs, ts, ks]), os]
        }))), this.predicted.clear(), ss.baf2RxFormedAt && (this.formed = {
          ctrl: ss.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const ks of [...this.startersOff]) {
          const ss = ts.get(ks);
          ss && !ss.formed || this.startersOff.delete(ks)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ss => this.planByKey(ss)))
      }
      planAt(ss) {
        return this.planByKey(iq(ss))
      }
      predictSize(ss, Cs) {
        this.predicted.set(iq(ss), Cs), this.changed()
      }
      unpredict(ss) {
        this.predicted.delete(iq(ss)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ss) {
        var Cs;
        const ts = iq(ss);
        return this.predicted.has(ts) ? null : null !== (Cs = this.layouts.get(ts)) && void 0 !== Cs ? Cs : null
      }
      showsStarter(ss) {
        return !this.startersOff.has(iq(ss))
      }
      setStarter(ss, Cs) {
        const ts = iq(ss);
        Cs ? this.startersOff.delete(ts) : this.startersOff.add(ts), this.changed()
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
        const Cs = this.plans.get(ss);
        if (!Cs) return null;
        const ts = this.predicted.get(ss);
        return ts ? {
          ...Cs,
          box: gt(Cs.box, Cs.kind, ts[0], ts[1], ts[2])
        } : Cs
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var Qq = ts(831),
      Jq = ts(41655);

    function Iq(ss, Cs) {
      const ts = ss.w - 2,
        ks = ss.d - 2;
      return 1 === function(ss, Cs, ts, ks) {
        const [os, Es, Ps] = ss;
        if (Number(os <= 2) + Number(Es <= 2) + Number(Ps <= 2) >= 2) return function(ss, Cs, ts) {
          return (ss + Cs + ts) % 2 === 0 ? 1 : 3
        }(Cs, ts, ks);
        const [Os, zs] = os >= Es && os >= Ps ? [ts, ks] : Es >= Ps ? [Cs, ks] : [Cs, ts];
        return Os % 2 === 0 && zs % 2 === 0 ? 1 : 3
      }([ts, ss.h - 2, ks], Cs % ts, Math.floor(Cs / (ts * ks)), Math.floor(Cs / ts) % ks) ? "rod" : "channel"
    }

    function Yq(ss, Cs, ts) {
      if ("reactor" !== ss.kind || ss.formed || !Cs) return !1;
      const ks = Wt(ss.box);
      for (let os = 0; os < ks; os++) {
        const ss = ts(os);
        if (null !== ss && St(ss)) return !1
      }
      return !0
    }

    function dq(ss, Cs, ts, ks, os) {
      var Es;
      let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Os = It(ss.box, Cs),
        zs = Nt(ss.kind, Os, ts);
      if ("wrong" === zs || "blocked" === zs) return "wrong";
      if (!os) return null;
      if ("inside" === Os && "reactor" === ss.kind && "Air" === ut(ts)) {
        if (null !== Ps) {
          var hs;
          const ts = cx[Kx(Ps, Yt(ss.box, Cs))];
          return ts && null !== (hs = Pz(ts)) && void 0 !== hs ? hs : null
        }
        if (ks) return Iq(ss.box, Yt(ss.box, Cs))
      }
      if ("missing" !== zs) return null;
      const ps = mt(ss.kind, Os);
      return null === ps ? null : null !== (Es = Pz(ps)) && void 0 !== Es ? Es : null
    }
    const eq = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Nq(ss, Cs, ts) {
      const ks = ts => {
        const ks = Cs(Qt(ss.box, ts));
        return null !== ks && function(ss, Cs) {
          return "reactor" !== ss.kind || Cs !== rt(ss.box) && "inside" !== It(ss.box, Cs)
        }(ss, ts) && "ok" !== Nt(ss.kind, It(ss.box, ts), ks)
      };
      if (ts) {
        const Es = Jt(ss.box, [Math.floor(ts[0]), Math.floor(ts[1]), Math.floor(ts[2])]);
        if (Es >= 0 && (ks(Es) || (os = Es, "reactor" === ss.kind && "inside" === It(ss.box, os) && "Air" === Cs(Qt(ss.box, os))))) return Es
      }
      var os;
      const Es = Wt(ss.box);
      for (let Ps = 0; Ps < Es; Ps++)
        if (ks(Ps)) return Ps;
      return -1
    }

    function mq(ss, Cs) {
      return Math.floor(Cs / (ss.w * ss.d))
    }

    function jq(ss, Cs, ts) {
      return ts >= 0 && mq(ss, Cs) > mq(ss, ts)
    }

    function sf(ss, Cs) {
      return Cs >= 0 && ss.h >= 3 && mq(ss, Cs) === ss.h - 1
    }

    function Cf(ss) {
      const Cs = ut(ss);
      return Cs === pt || "Collider" === Cs || "Laser" === Cs || Cs.startsWith("_Collider ")
    }

    function tf(ss, Cs, ts, ks) {
      if (ks(ss)) return null;
      if (!eq.every((Cs => {
          let [ks, os, Es] = Cs;
          const Ps = ts([ss[0] + ks, ss[1] + os, ss[2] + Es]);
          return null !== Ps && !Bt("reactor", Ps) && "reactor" !== nt(Ps)
        }))) return null;
      const os = bt("reactor").min,
        Es = Rt([ss[0], ss[1], ss[2]], function(ss, Cs) {
          const ts = Cs[0] - (ss[0] + .5),
            ks = Cs[2] - (ss[2] + .5);
          return Math.abs(ts) >= Math.abs(ks) ? ts >= 0 ? 2 : 4 : ks >= 0 ? 1 : 3
        }(ss, Cs), os, os, os, Lt("reactor", os)),
        Ps = rt(Es);
      let Os = !0;
      for (let zs = 0; zs < Wt(Es) && Os; zs++) {
        if (zs === Ps) continue;
        const ss = Qt(Es, zs),
          Cs = ts(ss);
        Os = !ks(ss) && (null === Cs || !Cf(Cs))
      }
      return {
        box: Es,
        fits: Os
      }
    }
    const kf = Ez,
      of = "baf2Goal",
      Ef = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Pf = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Of = .4;

    function zf(ss, Cs) {
      let [ts, ks, os] = ss;
      const Es = (0, Jq.r)([ts - .02, ks - .02, os - .02], [ts + 1.02, ks + 1.02, os + 1.02], .07);
      return Cs && (Es.push([
        [ts + .5, ks + 1 + .7, os + .5],
        [.08, 1.4, .08]
      ]), Es.push([
        [ts + .5, ks + 1 + 1.4 + .2, os + .5],
        [Of, Of, Of]
      ])), Es
    }

    function hf(ss, Cs) {
      let [ts, ks, os] = Cs;
      return ss.isBlockInLoadedChunk(ts, ks, os) ? ss.blockIdToBlockName(ss.getBlockId(ts, ks, os)) : null
    }
    let pf = null;
    const xf = new Set;
    let Df = null;

    function qf(ss) {
      pf = ss;
      for (const Cs of xf) Cs(ss)
    }
    class ff {
      constructor(ss) {
        var Cs;
        this.plans = ss, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Cs = ss => {
          var Cs, ts;
          this.setGoal(null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.goal) && void 0 !== Cs ? Cs : null, null !== (ts = null === ss || void 0 === ss ? void 0 : ss.startsBattery) && void 0 !== ts && ts)
        }, Df ??= [So.j.subscribe("setDirectionArrow", (ss => {
          let {
            id: Cs,
            position: ts,
            text: ks
          } = ss;
          Cs === of && qf({
            goal: [Math.floor(ts[0]), Math.floor(ts[1]), Math.floor(ts[2])],
            startsBattery: JSON.stringify(null !== ks && void 0 !== ks ? ks : null).includes("arrowStartBattery")
          })
        })), So.j.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Cs
          } = ss;
          null !== Cs && Cs !== of || qf(null)
        }))], xf.add(Cs), Cs(pf), () => {
          xf.delete(Cs)
        })
      }
      onAfterRender(ss, Cs) {
        const ts = performance.now();
        if (this.cues.length > 0) {
          const Cs = .55 + .45 * Math.sin(ts / 1100 * Math.PI * 2);
          for (const ts of this.cues) ss.setGameMesh(ts, {
            visibility: Cs
          })
        }
        if (ts - this.lastCheckMs < 150) return;
        this.lastCheckMs = ts;
        const ks = this.plans.all().filter((ss => {
            const [ts, ks, os] = ss.box.ctrl;
            return (!ss.formed || null !== this.plans.layoutOf(ss.box.ctrl)) && (ts - Cs[0]) ** 2 + (ks - Cs[1]) ** 2 + (os - Cs[2]) ** 2 <= 2304
          })),
          os = function(ss, Cs) {
            const ts = Qq.f.Zx,
              ks = new Map;
            for (const Es of Cs) {
              const Cs = Qt(Es.box, 0),
                Ps = Qt(Es.box, Wt(Es.box) - 1),
                Os = [Math.min(Cs[0], Ps[0]), Math.min(Cs[1], Ps[1]), Math.min(Cs[2], Ps[2])].map((ss => Math.floor(ss / ts))),
                zs = [Math.max(Cs[0], Ps[0]), Math.max(Cs[1], Ps[1]), Math.max(Cs[2], Ps[2])].map((ss => Math.floor(ss / ts)));
              for (let ts = Os[0]; ts <= zs[0]; ts++)
                for (let Cs = Os[1]; Cs <= zs[1]; Cs++)
                  for (let Es = Os[2]; Es <= zs[2]; Es++) {
                    var os;
                    ks.set(`${ts},${Cs},${Es}`, null !== (os = ss.getChunkVersion(ts, Cs, Es)) && void 0 !== os ? os : -1)
                  }
            }
            return ks
          }(ss, ks);
        this.plans.getVersion() === this.storeVersion && (function(ss, Cs) {
          if (ss.size !== Cs.size) return !1;
          for (const [ts, ks] of ss)
            if (Cs.get(ts) !== ks) return !1;
          return !0
        }(os, this.chunkVersions) || ts - this.lastRescanMs < 600) || (this.lastRescanMs = ts, this.storeVersion = this.plans.getVersion(), this.chunkVersions = os, this.redraw(ss, ks))
      }
      dispose(ss) {
        this.unwatch(), pf = null, this.clearMeshes(ss), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ss, Cs) {
        var ts;
        (null === ss || void 0 === ss ? void 0 : ss.join()) === (null === (ts = this.goal) || void 0 === ts ? void 0 : ts.join()) && Cs === this.startsBattery || (this.goal = ss, this.startsBattery = Cs, this.storeVersion = -1)
      }
      redraw(ss, Cs) {
        const ts = Cs => hf(ss, Cs),
          ks = new Map,
          os = [],
          Es = this.plans.guideOn();
        for (const hs of Cs) {
          const ss = Es && Yq(hs, this.plans.showsStarter(hs.box.ctrl), (ss => ts(Qt(hs.box, ss)))),
            Cs = "reactor" === hs.kind ? this.plans.layoutOf(hs.box.ctrl) : null,
            Ps = Es && !hs.formed ? Nq(hs, ts, this.goal) : -1;
          Ps >= 0 && os.push([Qt(hs.box, Ps), sf(hs.box, Ps)]);
          const Os = Wt(hs.box);
          for (let os = 0; os < Os; os++) {
            const Os = Qt(hs.box, os),
              zs = ts(Os),
              ps = null === zs ? null : dq(hs, os, zs, ss, Es, Cs);
            if (null !== ps) {
              const ss = "wrong" !== ps && jq(hs.box, os, Ps),
                Cs = ss ? `${ps}Dim` : ps;
              let ts = ks.get(Cs);
              ts || (ts = {
                draw: {
                  ghost: ps,
                  dim: ss
                },
                list: []
              }, ks.set(Cs, ts)), ts.list.push(Os)
            }
          }
        }
        if (Es && this.startsBattery && this.goal) {
          const [ss, Cs, os] = this.goal, Es = [];
          for (const [ks, Ps, Os] of Ef) {
            const zs = [ss + ks, Cs + Ps, os + Os];
            "Air" === ts(zs) && Es.push(zs)
          }
          if (Es.length > 0) {
            var Ps;
            const ss = null !== (Ps = ks.get("cell")) && void 0 !== Ps ? Ps : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ss.list.push(...Es), ks.set("cell", ss)
          }
        }
        const Os = [...ks.keys()].sort(),
          zs = [...Os.map((ss => `${ss}:${ks.get(ss).list.join(";")}`)), `cue:${os.join(";")}`].join("|");
        if (zs !== this.shownKey) {
          this.shownKey = zs, this.clearMeshes(ss);
          for (const Cs of Os) {
            const {
              draw: ts,
              list: os
            } = ks.get(Cs);
            this.meshes.push(this.build(ss, ts, os))
          }
          for (const [Cs, ts] of os) this.cues.push((0, Jq.m)(ss, zf(Cs, ts), Pf))
        }
      }
      build(ss, Cs, ts) {
        let {
          ghost: ks,
          dim: os
        } = Cs;
        const {
          size: Es,
          colour: Ps,
          alpha: Os
        } = kf[ks], zs = ts[0], hs = [], ps = [];
        for (const [xs, Ds, qs] of ts)(0, Jq.h)(hs, ps, [xs - zs[0] + .5, Ds - zs[1] + .5, qs - zs[2] + .5], [Es, Es, Es]);
        return ss.createGameMesh({
          positions: hs,
          indices: ps
        }, {
          rgb: Ps,
          alpha: Os * (os ? .3 : 1)
        }, zs)
      }
      clearMeshes(ss) {
        for (const Cs of [...this.meshes, ...this.cues]) ss.disposeGameMesh(Cs);
        this.meshes = [], this.cues = []
      }
    }
    const Hf = [.56, .83, 1],
      Tf = [1, .3, .25];
    class Mf {
      constructor(ss) {
        this.plans = ss, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Cs, ts) {
        var ks;
        const os = performance.now();
        if (os - this.lastCheckMs < 150) return;
        this.lastCheckMs = os;
        const Es = Cs => hf(ss, Cs),
          Ps = null === (ks = ss.LEs(Cs)) || void 0 === ks ? void 0 : ks.name,
          Os = Ps && "Reactor Frame" === ut(Ps) ? ss.getTargetedBlock() : null,
          zs = Os ? [Os.RT[0], Os.RT[1], Os.RT[2]] : null,
          hs = null !== zs && "Air" === Es(zs) && zs.every(((ss, Cs) => Math.abs(ss + .5 - ts[Cs]) <= 8)) ? tf(zs, ts, Es, (ss => this.inPlan(ss))) : null,
          ps = hs ? `${hs.box.ctrl.join()}|${hs.box.rot}|${hs.fits}` : "";
        ps !== this.shownKey && this.show(ss, ps, hs)
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      inPlan(ss) {
        return this.plans.all().some((Cs => Jt(Cs.box, ss) >= 0))
      }
      show(ss, Cs, ts) {
        if (this.clear(ss), this.shownKey = Cs, !ts) return;
        const {
          box: ks,
          fits: os
        } = ts, Es = os ? Hf : Tf, {
          lo: Ps,
          hi: Os
        } = Dz(ks);
        this.meshes.push((0, Jq.m)(ss, (0, Jq.r)(Ps, Os, .05), {
          rgb: Es,
          alpha: 1
        }));
        const zs = [],
          hs = Qt(ks, 0)[1];
        for (let ps = 0; ps < ks.w * ks.d; ps++) {
          const [ss, , Cs] = Qt(ks, ps);
          zs.push([
            [ss + .5, hs + .02 + .01, Cs + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Jq.m)(ss, zs, {
          rgb: Es,
          alpha: .25
        }))
      }
      clear(ss) {
        for (const Cs of this.meshes) ss.disposeGameMesh(Cs);
        this.meshes = []
      }
    }
    const wf = "buildAFactory2Game:";

    function Xf(ss, Cs, ts) {
      const ks = ss => {
          const [ts, ks, os] = ss.box.ctrl;
          return ts === Cs[0] && ks === Cs[1] && os === Cs[2]
        },
        os = ss.find((ss => ks(ss) || Jt(ss.box, Cs) >= 0));
      if (!os) return null;
      const Es = function(ss, Cs, ts) {
        const {
          w: ks,
          h: os,
          d: Es
        } = ss.box, Ps = "reactor" === ss.kind ? `${wf}rxTitle` : `${wf}batTitle`;
        if (ss.formed) return {
          key: `${wf}lookPlanFormed`,
          kindKey: Ps,
          w: ks,
          h: os,
          d: Es,
          count: 0
        };
        let Os = 0,
          zs = 0;
        for (let ps = 0; ps < Wt(ss.box); ps++) {
          const Cs = ts(Qt(ss.box, ps)),
            ks = null === Cs ? "ok" : Nt(ss.kind, It(ss.box, ps), Cs);
          Os += "missing" === ks ? 1 : 0, zs += "wrong" === ks || "blocked" === ks ? 1 : 0
        }
        const hs = function(ss, Cs, ts) {
          if (Cs < 0 || null === ts) return;
          const ks = It(ss.box, Cs),
            os = Nt(ss.kind, ks, ts);
          return "blocked" === os ? `${wf}lookWhy_blocked` : "wrong" === os ? "ctrl" === ks ? `${wf}lookWhy_ctrl` : `${wf}lookWhy_reactor_${ks}` : void 0
        }(ss, Jt(ss.box, Cs), ts([Cs[0], Cs[1], Cs[2]]));
        if (Os > 0) return {
          key: `${wf}lookPlanToBuild`,
          kindKey: Ps,
          w: ks,
          h: os,
          d: Es,
          count: Os,
          why: hs
        };
        if (zs > 0) return {
          key: `${wf}lookPlanTakeOut`,
          kindKey: Ps,
          w: ks,
          h: os,
          d: Es,
          count: zs,
          why: hs
        };
        return {
          key: "reactor" === ss.kind ? `${wf}lookPlanNoRods` : `${wf}lookPlanDone`,
          kindKey: Ps,
          w: ks,
          h: os,
          d: Es,
          count: 0
        }
      }(os, Cs, ts);
      return "reactor" === os.kind && ks(os) ? {
        ...Es,
        ctrl: !0
      } : Es
    }

    function Af(ss, Cs) {
      return ss === Cs || null !== ss && null !== Cs && ss.key === Cs.key && ss.kindKey === Cs.kindKey && ss.w === Cs.w && ss.h === Cs.h && ss.d === Cs.d && ss.count === Cs.count && ss.why === Cs.why && ss.ctrl === Cs.ctrl
    }

    function Sf() {
      return performance.now()
    }
    class uf {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sf;
        this.now = ss, this.sentAt = void 0, this.sentAt = ss()
      }
      answered() {
        return this.age() > no.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class nf {
      constructor() {
        this.echoes = []
      }
      add(ss) {
        this.echoes = this.echoes.filter((ss => !ss.answered())), this.echoes.push(ss)
      }
      answered() {
        var ss, Cs;
        return null === (ss = null === (Cs = this.echoes.at(-1)) || void 0 === Cs ? void 0 : Cs.answered()) || void 0 === ss || ss
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ss => ss.answered()))
      }
      age() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.echoes.at(-1)) || void 0 === Cs ? void 0 : Cs.age()) && void 0 !== ss ? ss : null
      }
      clear() {
        this.echoes = []
      }
    }
    class vf {
      constructor(ss) {
        this.send = ss, this.value = null, this.sent = null, this.echoes = new nf, this.down = !1, this.timer = null
      }
      shown(ss) {
        return null === this.value ? ss : this.down || this.value !== this.sent ? this.value : ss === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ss) : this.value
      }
      pendingFor(ss) {
        return null !== this.value && this.value === this.sent && ss !== this.value ? this.echoes.age() : null
      }
      assume(ss, Cs) {
        this.disarm(), this.down = !1, this.value = ss, this.sent = ss, this.echoes.clear(), this.echoes.add(Cs)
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
    class lf {
      constructor() {
        this.pending = new Map
      }
      set(ss, Cs, ts) {
        var ks;
        const os = null !== (ks = this.pending.get(ss)) && void 0 !== ks ? ks : {
          on: Cs,
          echoes: new nf
        };
        os.on = Cs, os.echoes.add(ts), this.pending.set(ss, os)
      }
      shown(ss) {
        let Cs = ss;
        for (const [ts, {
            on: ks,
            echoes: os
          }] of this.pending) 0 !== (ss & ts) === ks && os.agreeCounts() || os.answered() ? this.pending.delete(ts) : Cs = ks ? Cs | ts : Cs & ~ts;
        return Cs
      }
      pendingMask() {
        let ss = 0;
        for (const Cs of this.pending.keys()) ss |= Cs;
        return ss
      }
      pendingFor(ss) {
        let Cs = null;
        for (const [ks, {
            on: os,
            echoes: Es
          }] of this.pending) {
          if (void 0 !== ss && 0 !== (ss & ks) === os) continue;
          const Ps = Es.age();
          var ts;
          if (null !== Ps) Cs = Math.max(null !== (ts = Cs) && void 0 !== ts ? ts : 0, Ps)
        }
        return Cs
      }
      clear() {
        this.pending.clear()
      }
    }
    class Vf {
      constructor() {
        this.dims = null, this.echoes = new nf, this.unmet = null
      }
      shown(ss) {
        var Cs;
        return this.dims && (Gf(this.dims, ss) && this.echoes.agreeCounts() || this.echoes.answered()) && (Gf(this.dims, ss) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Cs = this.dims) && void 0 !== Cs ? Cs : ss
      }
      takeUnmet() {
        const ss = this.unmet;
        return this.unmet = null, ss
      }
      set(ss, Cs) {
        this.dims = ss, this.echoes.add(Cs)
      }
      pendingFor(ss) {
        return null === this.dims || ss && Gf(this.dims, ss) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Gf(ss, Cs) {
      return ss[0] === Cs[0] && ss[1] === Cs[1] && ss[2] === Cs[2]
    }
    class af {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sf;
        this.now = ss, this.taps = new Map
      }
      tap(ss, Cs, ts) {
        return !this.busy(ss) && (this.taps.set(ss, {
          at: this.now(),
          done: Cs
        }), ts(), !0)
      }
      settle(ss) {
        for (const [Cs, ts] of [...this.taps]) ts.done(ss) && this.taps.delete(Cs)
      }
      busy(ss) {
        const Cs = this.taps.get(ss);
        return !!Cs && (!(this.now() - Cs.at >= no.d) || (this.taps.delete(ss), !1))
      }
      busyIds() {
        const ss = new Set;
        for (const Cs of [...this.taps.keys()]) this.busy(Cs) && ss.add(Cs);
        return ss
      }
      clear() {
        this.taps.clear()
      }
    }

    function Ff() {
      return performance.now()
    }

    function Bf(ss) {
      const Cs = ss.baf2RxNeed.map((ss => {
        let [Cs, ts] = ss;
        return [Cs, ts]
      }));
      return JSON.stringify([ss.baf2RxFormed, Cs, ss.baf2RxBad, ss.baf2RxCells])
    }

    function bf(ss, Cs) {
      const ts = 0 !== (Cs & cs),
        ks = 0 !== (ss.baf2RxFlags & cs);
      return !ts || ks || "running" !== ss.baf2RxState && "idle" !== ss.baf2RxState ? !ts && ks && "scram" === ss.baf2RxState && ss.baf2RxFuel > 0 ? "idle" : ss.baf2RxState : "scram"
    }

    function Kf(ss) {
      return JSON.stringify([ss.baf2BatFormed, ss.baf2BatNeed, ss.baf2BatBad])
    }

    function Rf(ss) {
      return ss.join(",")
    }
    class Lf {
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
    class gf {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ss, Cs) {
        this.lastAt = ss, this.lastUntil = ss + Cs
      }
      answered(ss) {
        return this.lastAt >= ss || ss < this.lastUntil
      }
    }
    class Uf {
      constructor(ss, Cs) {
        this.send = ss, this.now = Cs, this.hold = new Vf, this.picked = null, this.notTaken = null
      }
      shown(ss) {
        const Cs = this.hold.shown(ss);
        if (this.hold.takeUnmet() && this.picked) {
          var ts;
          const {
            plans: Cs,
            ctrl: ks,
            at: os
          } = this.picked;
          this.picked = null, Cs.unpredict(ks), null === (ts = this.notTaken) || void 0 === ts || ts.call(this, ss, os)
        }
        return Cs
      }
      pendingFor(ss) {
        return this.hold.pendingFor(ss)
      }
      Uq(ss, Cs, ts) {
        ss.predictSize(Cs, ts), this.picked = {
          plans: ss,
          ctrl: Cs,
          at: this.now()
        }, this.send(bs(Cs, "plan", ...ts)), this.hold.set(ts, new uf(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class yf {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ff;
        this.plans = ss, this.readInterior = Cs, this.sendRequest = ts, this.now = ks, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new lf, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Lf, this.redraw = null, this.size = new Uf(ts, ks), this.oneShots = new af(ks), this.throttle = new vf((ss => this.sendEchoed("throttle", ss)))
      }
      set(ss) {
        !ss.baf2RxOpen && this.raw && Rf(this.raw.baf2RxAt) === Rf(ss.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ss), this.vx(ss)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.raw && (this.size.Uq(this.plans, this.raw.baf2RxAt, ss), this.vx(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ss = this.raw.baf2RxAt;
        this.plans.setStarter(ss, !this.plans.showsStarter(ss)), this.vx(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.vx(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.vx(this.raw)
      }
      send(ss) {
        if (this.raw) {
          for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
          this.sendRequest(bs(this.raw.baf2RxAt, ss, ...ts))
        }
      }
      tap(ss, Cs) {
        this.raw && this.oneShots.tap(ss, function(ss, Cs) {
          if ("start" === ss) return ss => 0 === (ss.baf2RxFlags & cs);
          if ("odConfirm" === ss) return ss => 0 !== (ss.baf2RxFlags & Ks);
          const ts = Bf(Cs);
          return ss => Bf(ss) !== ts
        }(ss, this.raw), Cs) && ("start" === ss && (this.startedAt = this.now()), this.vx(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(cs, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ss, Cs) {
        if (!this.raw) return;
        const ts = ss === cs ? this.sendEchoed(Cs ? "scram" : "start") : this.sendEchoed("od", Cs ? 1 : 0);
        this.flags.set(ss, Cs, ts), Cs && ss === cs && this.throttle.assume(0, ts), this.vx(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ss) {
        this.throttle.drag(ss), this.raw && this.vx(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.vx(this.raw)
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
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        return this.sendRequest(bs(this.raw.baf2RxAt, ss, ...ts)), new uf(this.now)
      }
      vx(ss) {
        var Cs;
        this.raw = ss;
        const ts = this.flags.shown(ss.baf2RxFlags),
          ks = {
            ...ss,
            baf2RxFlags: ts,
            baf2RxTarget: this.throttle.shown(ss.baf2RxTarget),
            baf2RxState: bf(ss, ts)
          },
          os = this.size.shown(ks.baf2RxDims),
          Es = this.throttle.pendingFor(),
          Ps = [this.throttle.pendingFor(ss.baf2RxTarget), this.flags.pendingFor(ss.baf2RxFlags), this.size.pendingFor(ss.baf2RxDims)].some((ss => null !== ss)),
          Os = this.oneShots.busyIds(),
          zs = ks.baf2RxAt;
        let hs, ps, xs = null,
          Ds = [Math.max(0, os[0] - 2), Math.max(0, os[1] - 2), Math.max(0, os[2] - 2)];
        if (ks.baf2RxFormed) {
          const [ss, Cs, ts] = ks.baf2RxDims;
          Ds = [Math.max(0, ss - 2), Math.max(0, Cs - 2), Math.max(0, ts - 2)], hs = Array.from(ks.baf2RxCells, Number), ps = `${Ds.join(",")}:${ks.baf2RxCells}`
        } else {
          var qs;
          const ss = null === (qs = this.plans.planAt(zs)) || void 0 === qs ? void 0 : qs.box,
            Cs = ss ? gt(ss, "reactor", ...os) : Rt(zs, 1, ...os, Lt("reactor", os[0])),
            ts = this.readInterior(Cs);
          xs = KO(Ds, ts), hs = ts, ps = `${Ds.join(",")}:${ts.join("")}`
        }(null === (Cs = this.looksOf) || void 0 === Cs ? void 0 : Cs.key) !== ps && (this.looksOf = {
          key: ps,
          looks: WO(Ds, hs)
        }), this.view = {
          status: ks,
          dims: os,
          plan: xs,
          inner: Ds,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(zs),
          odConfirmed: this.odConfirmed || 0 !== (ks.baf2RxFlags & Ws),
          guide: this.plans.guideOn(),
          throttlePending: null !== Es,
          pendingFlags: this.flags.pendingMask(),
          busy: Os,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Ps || Os.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.vx(this.raw)
        }), 250))
      }
    }
    class Wf {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ff;
        this.plans = ss, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Lf, this.redraw = null, this.size = new Uf(Cs, ts), this.oneShots = new af(ts)
      }
      set(ss) {
        !ss.baf2BatOpen && this.view && Rf(this.view.status.baf2BatAt) === Rf(ss.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ss), this.vx(ss)
      }
      tap(ss, Cs) {
        if (!this.view) return;
        const ts = Kf(this.view.status);
        this.oneShots.tap(ss, (ss => Kf(ss) !== ts), Cs) && this.vx(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.view && (this.size.Uq(this.plans, this.view.status.baf2BatAt, ss), this.vx(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.vx(this.view.status)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      vx(ss) {
        const Cs = this.size.shown(ss.baf2BatDims),
          ts = this.oneShots.busyIds();
        this.view = {
          status: ss,
          dims: Cs,
          capacity: Cz(Cs, ss.baf2BatDims) ? ss.baf2BatCapacity : ZO(...Cs),
          guide: this.plans.guideOn(),
          busy: ts
        }, this.listeners.notify(), ts.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.vx(this.view.status)
        }), 250))
      }
    }
    const rf = "buildAFactory2Game:";

    function Zf() {
      var ss;
      const Cs = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Cs) return null;
      const ts = Cs.querySelector(".ExitButton");
      return function(ss, Cs) {
        const ts = Cs ? Cs.left - 8 : ss.right;
        return {
          left: ss.left,
          top: ss.top,
          width: Math.max(0, ts - ss.left),
          height: ss.height
        }
      }(Cs.getBoundingClientRect(), null !== (ss = null === ts || void 0 === ts ? void 0 : ts.getBoundingClientRect()) && void 0 !== ss ? ss : null)
    }
    const Qf = (0, ks.memo)((function(ss) {
      let {
        store: Cs
      } = ss;
      const {
        t: ts
      } = (0, Ho.F)(), [os, Es] = (0, ks.useState)((() => Cs.get())), [Ps, Os] = (0, ks.useState)((() => performance.now()));
      (0, ks.useEffect)((() => (Es(Cs.get()), Cs.subscribe((() => {
        Es(Cs.get()), Os(performance.now())
      })))), [Cs]);
      const {
        alarm: zs,
        boomAt: hs
      } = os, ps = null !== zs && null !== zs.secs, [xs, Ds] = (0, ks.useState)(null);
      (0, ks.useEffect)((() => {
        if (!ps) return;
        Ds(Zf());
        const ss = setInterval((() => {
          Os(performance.now()), Ds(Zf())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [ps]);
      const [qs, fs] = (0, ks.useState)(!1);
      return (0, ks.useEffect)((() => {
        if (hs === -1 / 0) return;
        fs(!0);
        const ss = setTimeout((() => {
          fs(!1)
        }), 1300);
        return () => {
          clearTimeout(ss)
        }
      }), [hs]), (0, xE.jsxs)(xE.Fragment, {
        children: [null !== zs && (0, xE.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: ts(zs.hot ? `${rf}rxAlarmSiren` : `${rf}rxAlarmDamaged`, {
            amount: String(zs.damage)
          })
        }), null !== zs && null !== zs.secs && (0, xE.jsx)("div", {
          className: xs ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== xs && void 0 !== xs ? xs : void 0,
          "aria-live": "assertive",
          children: ts(`${rf}rxAlarmCountdown`, {
            amount: String((Hs = zs.secs, Ts = Ps - zs.receivedAt, Math.max(1, Math.ceil(Hs - Ts / 1e3))))
          })
        }), qs && (0, xE.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Hs, Ts
    }));
    class Jf {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      oM(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const ts = ss.baf2RxAlarmAt.join(",");
        let ks = this.snapshot.boomAt;
        if (ss.baf2RxAlarmBoom) this.byReactor.delete(ts), ks = Cs;
        else if (ss.baf2RxAlarmDamage <= 0) this.byReactor.delete(ts);
        else {
          var os;
          this.byReactor.set(ts, {
            damage: ss.baf2RxAlarmDamage,
            secs: null !== (os = ss.baf2RxAlarmSecs) && void 0 !== os ? os : null,
            hot: !0 === ss.baf2RxAlarmHot,
            receivedAt: Cs
          })
        }
        this.vx(ks)
      }
      retain(ss) {
        let Cs = !1;
        for (const ts of [...this.byReactor.keys()]) ss.has(ts) || (this.byReactor.delete(ts), Cs = !0);
        Cs && this.vx(this.snapshot.boomAt)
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
      vx(ss) {
        let Cs = null;
        for (const ts of this.byReactor.values())(!Cs || ts.damage > Cs.damage) && (Cs = ts);
        this.snapshot = {
          alarm: Cs,
          boomAt: ss
        };
        for (const ts of this.listeners) ts()
      }
    }
    const If = {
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

    function Yf(ss) {
      return [ss[0], ss[1], ss[2]]
    }

    function df(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    class ef {
      constructor(ss) {
        if (this.plans = ss, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ss;
            return {
              active: this.glows.flatMap((ss => {
                let {
                  record: Cs
                } = ss;
                return Cs ? [Cs] : []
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
      check(ss, Cs, ts) {
        const ks = new Set(Cs.map((ss => df(ss.box.ctrl))));
        for (const Ps of function(ss, Cs) {
            const ts = [],
              ks = new Map(ss);
            ss.clear();
            for (const os of Cs) {
              const Cs = iq(os.box.ctrl),
                Es = os.formed ? os.level : 0;
              ss.set(Cs, Es), Es > 0 && 0 === ks.get(Cs) && ts.push(os)
            }
            return ts
          }(this.levels, this.plans.all())) ks.has(df(Ps.box.ctrl)) && this.show(ss, Ps, "on", ts);
        const os = this.plans.lastFormed();
        if (null === os || os.receivedAt <= this.flashedAt) return null;
        this.flashedAt = os.receivedAt;
        const Es = function(ss, Cs) {
          var ts;
          const ks = iq(ss);
          return null !== (ts = Cs.find((ss => iq(ss.box.ctrl) === ks))) && void 0 !== ts ? ts : null
        }(os.ctrl, Cs);
        return Es && this.show(ss, Es, "formed", ts), Es
      }
      fade(ss, Cs) {
        0 !== this.glows.length && (this.glows = this.glows.filter((ts => {
          let {
            mesh: ks,
            glow: os,
            startMs: Es,
            record: Ps
          } = ts;
          const Os = (Cs - Es) / If[os].ms;
          return Os >= 1 ? (ss.disposeGameMesh(ks), Ps && (Ps.endMs = Cs), !1) : (ss.setGameMesh(ks, {
            visibility: "formed" === os ? 1 - Os : Math.sin(Math.PI * Os)
          }), !0)
        })))
      }
      dispose(ss) {
        for (const {
            mesh: ts
          }
          of this.glows) ss.disposeGameMesh(ts);
        this.glows = [], this.levels.clear();
        const Cs = "undefined" !== typeof window ? window : null;
        (null === Cs || void 0 === Cs ? void 0 : Cs.baf2Glows) === this.devAccessor && delete Cs.baf2Glows
      }
      show(ss, Cs, ts, ks) {
        const {
          lo: os,
          hi: Es
        } = Dz(Cs.box);
        let Ps = null;
        this.devLog && (Ps = {
          glow: ts,
          ctrl: Yf(Cs.box.ctrl),
          lo: Yf(os),
          hi: Yf(Es),
          startMs: ks,
          endMs: null
        }, this.devLog.push(Ps), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ss, ts, (0, Jq.r)(os, Es, If[ts].thick)),
          glow: ts,
          startMs: ks,
          record: Ps
        })
      }
      build(ss, Cs, ts) {
        const ks = (0, Jq.m)(ss, ts, {
          rgb: If[Cs].colour,
          alpha: 1
        });
        return ss.setGameMesh(ks, {
          visibility: 0
        }), ks
      }
    }
    const Nf = 1 / .6,
      mf = {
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
        blendMode: HO.g.Standard,
        soft: !0
      },
      jf = {
        ...mf,
        size: [.25, .4],
        count: 2
      };

    function sH(ss) {
      return {
        colours: [ss, ss],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: HO.g.Add,
        soft: !1
      }
    }
    const CH = sH([150, 225, 255]),
      tH = sH([185, 145, 255]),
      kH = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function oH(ss) {
      const Cs = lC[ss];
      return null === Cs.fuelSlot || eC(Cs) ? kH.includes(ss) ? tH : CH : mf
    }
    const EH = {
        kind: "smokePuff"
      },
      PH = [.2, .025, .2];

    function OH(ss, Cs) {
      const [
        [ts, ks, os],
        [Es, Ps, Os]
      ] = ss.colours;
      return {
        texture: ss.soft ? EH : "square_particle",
        capacity: Cs,
        minLifeTime: ss.life[0] / Nf,
        maxLifeTime: ss.life[1] / Nf,
        minEmitPower: ss.power[0] * Nf,
        maxEmitPower: ss.power[1] * Nf,
        minSize: ss.size[0],
        maxSize: ss.size[1],
        emitRate: 0,
        gravity: [0, ss.lift * Nf * Nf, 0],
        dir1: [-ss.spread, 1, -ss.spread],
        dir2: [ss.spread, 1, ss.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [ts, ks, os, ss.alpha],
          maxColor: [Es, Ps, Os, ss.alpha]
        }, {
          timeFraction: 1,
          minColor: [ts, ks, os, 0],
          maxColor: [Es, Ps, Os, 0]
        }],
        blendMode: ss.blendMode
      }
    }
    class zH {
      constructor(ss) {
        this.fixed = ss, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ss, Cs, ts) {
        var ks;
        if (ts === this.lastFrame) return !1;
        this.lastFrame = ts;
        const os = this.at;
        os[0] = Cs[0] + .5, os[1] = Cs[1] + 1.025, os[2] = Cs[2] + .5;
        const Es = null !== (ks = this.fixed) && void 0 !== ks ? ks : Os() ? jf : mf;
        let Ps = this.particles.get(Es);
        return Ps || (Ps = ss.createParticles(function(ss) {
          return OH(ss, Math.ceil(12 * ss.count * ss.life[1]) + ss.count)
        }(Es), {
          pos: os,
          half: PH
        }), this.particles.set(Es, Ps)), Ps.moveTo(os), Ps.emit(Es.count), !0
      }
      dispose() {
        for (const ss of this.particles.values()) ss.stop();
        this.particles.clear()
      }
    }
    class hH {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ss) {
        this.indexed = !0;
        for (const Cs of XC) {
          const ts = oH(Cs);
          for (let ks = 1; ks <= 4; ks++) {
            const os = ss.blockNameToBlockId(`${Cs}|meta|rot${ks}|Running`, !0);
            if (null === os) continue;
            let Es = this.pufferIndexByStyle.get(ts);
            void 0 === Es && (Es = this.pufferList.push(new zH(ts === mf ? null : ts)) - 1, this.pufferIndexByStyle.set(ts, Es)), this.pufferIndexById[os] = Es + 1
          }
        }
      }
      onAfterRender(ss, Cs) {
        this.indexed || this.index(ss);
        const ts = performance.now(),
          ks = 0 === this.lastMs ? 0 : Math.min(ts - this.lastMs, 250) / 1e3;
        this.lastMs = ts, this.frame++, ss.particlesEnabled() ? (this.scan(ss, Cs), this.puff(ss, ks)) : this.sources = []
      }
      dispose() {
        for (const ss of this.pufferList) ss.dispose();
        this.sources = [], this.found = []
      }
      scan(ss, Cs) {
        0 === this.scanRow && (this.origin = [Math.floor(Cs[0]) - 12, Math.floor(Cs[1]) - 6, Math.floor(Cs[2]) - 12]);
        const ts = Math.min(this.scanRow + 16, 325),
          [ks, os, Es] = this.origin,
          Ps = this.hits;
        Ps.length = 0;
        for (let Os = this.scanRow; Os < ts; Os++) {
          const Cs = ks + Os % 25,
            ts = os + Math.floor(Os / 25);
          ss.scanBlocks(Cs, ts, Es, Cs + 1, ts + 1, Es + 25, this.pufferIndexById, Ps)
        }
        for (let Os = 0; Os < Ps.length; Os += 4) {
          const ss = Ps[Os + 3];
          this.found.push({
            pos: [Ps[Os], Ps[Os + 1], Ps[Os + 2]],
            Yp: ss,
            puffer: this.pufferList[this.pufferIndexById[ss] - 1]
          })
        }
        this.scanRow = ts, 325 === ts && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ss, Cs) {
        const ts = this.sources.length;
        if (0 !== ts) {
          this.budget = Math.min(this.budget + Math.min(ts / 1.2, 12) * Cs, 2);
          for (let Cs = 0; Cs < ts && this.budget >= 1; Cs++) {
            const Cs = this.sources[this.cursor % ts];
            this.cursor = (this.cursor + 1) % ts, ss.getBlockId(Cs.pos[0], Cs.pos[1], Cs.pos[2]) === Cs.Yp && (Cs.puffer.puff(ss, Cs.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const pH = {
        ...sH([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      xH = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function DH(ss) {
      return 0 === ss.spots.length ? 0 : Math.min(1 * ss.level, 4)
    }

    function qH(ss) {
      return 0 === ss.glass.length ? 0 : Math.min(.75 * ss.level, 3)
    }

    function fH(ss) {
      return `${ss.ctrl.join(",")}:${ss.rot}:${ss.cu},${ss.cv}:${ss.w},${ss.h},${ss.d}`
    }

    function HH(ss, Cs) {
      const ts = Cs.w - 2,
        ks = Cs.h - 2,
        os = Cs.d - 2,
        Es = [];
      for (let Ps = 0; Ps < ts * ks * os; Ps++) {
        const Os = Ps % ts,
          zs = Math.floor(Ps / ts) % os,
          hs = Math.floor(Ps / (ts * os));
        if (Os > 0 && Os < ts - 1 && zs > 0 && zs < os - 1 && hs > 0 && hs < ks - 1) continue;
        const ps = Qt(Cs, dt(Cs, Ps)),
          xs = hf(ss, ps);
        if (null !== xs && "Fuel Rod" === ut(xs))
          for (const Cs of xH) {
            const ts = [ps[0] + Cs[0], ps[1] + Cs[1], ps[2] + Cs[2]];
            MH(ss, ts) && Es.push(wH(ts, Cs))
          }
      }
      return Es
    }

    function TH(ss, Cs) {
      const {
        lo: ts,
        hi: ks
      } = Dz(Cs), os = [];
      for (let Es = ts[0]; Es < ks[0]; Es++)
        for (let Cs = ts[1]; Cs < ks[1]; Cs++) {
          const Ps = Es === ts[0] || Es === ks[0] - 1 || Cs === ts[1] || Cs === ks[1] - 1 ? 1 : Math.max(1, ks[2] - 1 - ts[2]);
          for (let Os = ts[2]; Os < ks[2]; Os += Ps) {
            const Ps = [Es, Cs, Os];
            if (!MH(ss, Ps)) continue;
            const zs = Es === ts[0] ? xH[1] : Es === ks[0] - 1 ? xH[0] : Os === ts[2] ? xH[5] : Os === ks[2] - 1 ? xH[4] : Cs === ts[1] ? xH[3] : xH[2];
            os.push(wH(Ps, zs))
          }
        }
      return os
    }

    function MH(ss, Cs) {
      const ts = hf(ss, Cs);
      return null !== ts && "Reactor Glass" === ut(ts)
    }

    function wH(ss, Cs) {
      return [
        [ss[0] + .5 + .55 * Cs[0], ss[1] + .5 + .55 * Cs[1], ss[2] + .5 + .55 * Cs[2]],
        [0 === Cs[0] ? .4 : .02, 0 === Cs[1] ? .4 : .02, 0 === Cs[2] ? .4 : .02]
      ]
    }
    class XH {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ss, Cs, ts, ks) {
        const os = [],
          Es = new Set;
        for (const hs of Cs) {
          var Ps, Os, zs;
          const {
            box: Cs
          } = hs;
          if ("reactor" !== hs.kind || hs.level <= 0 || (Cs.ctrl[0] - ts[0]) ** 2 + (Cs.ctrl[1] - ts[1]) ** 2 + (Cs.ctrl[2] - ts[2]) ** 2 > 576) continue;
          const ps = fH(Cs);
          Es.add(ps);
          let xs = this.spots.get(ps);
          if ((!xs || ks - xs.at > 3e3) && (xs = {
              at: ks,
              spots: HH(ss, Cs),
              glass: TH(ss, Cs)
            }, this.spots.set(ps, xs)), 0 === xs.spots.length && 0 === xs.glass.length) continue;
          const Ds = this.sparking.find((ss => ss.key === ps));
          os.push({
            key: ps,
            level: hs.level,
            spots: xs.spots,
            glass: xs.glass,
            budget: null !== (Ps = null === Ds || void 0 === Ds ? void 0 : Ds.budget) && void 0 !== Ps ? Ps : 0,
            cursor: null !== (Os = null === Ds || void 0 === Ds ? void 0 : Ds.cursor) && void 0 !== Os ? Os : 0,
            glassBudget: null !== (zs = null === Ds || void 0 === Ds ? void 0 : Ds.glassBudget) && void 0 !== zs ? zs : 0
          })
        }
        for (const hs of this.spots.keys()) Es.has(hs) || this.spots.delete(hs);
        this.sparking = os
      }
      emit(ss, Cs, ts) {
        var ks;
        if (0 === this.sparking.length || !ss.particlesEnabled() || ts === this.lastFrame) return;
        this.lastFrame = ts;
        let os = 0,
          Es = 0;
        for (const fs of this.sparking) os += DH(fs), Es += qH(fs);
        const Ps = os > 8 ? 8 / os : 1,
          Os = Es > 6 ? 6 / Es : 1;
        let zs, hs = null,
          ps = null;
        for (const fs of this.sparking) fs.budget = Math.min(fs.budget + DH(fs) * Ps * Cs, 2), fs.budget >= 1 && (!hs || fs.budget > hs.budget) && (hs = fs), fs.glassBudget = Math.min(fs.glassBudget + qH(fs) * Os * Cs, 2), fs.glassBudget >= 1 && (!ps || fs.glassBudget > ps.glassBudget) && (ps = fs);
        if (hs) hs.budget--, zs = hs.spots[hs.cursor++ % hs.spots.length];
        else {
          if (!ps) return;
          ps.glassBudget--, zs = ps.glass[Math.floor(Math.random() * ps.glass.length)]
        }
        const [xs, Ds] = zs, qs = null !== (ks = this.emitter) && void 0 !== ks ? ks : this.create(ss, xs, Ds);
        qs.moveTo(xs, Ds), qs.emit(pH.count)
      }
      dispose() {
        var ss;
        null === (ss = this.emitter) || void 0 === ss || ss.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ss, Cs, ts) {
        const ks = Math.ceil(14 * pH.count * pH.life[1]) + pH.count;
        return this.emitter = ss.createParticles(OH(pH, ks), {
          pos: Cs,
          half: ts
        }), this.emitter
      }
    }
    const AH = [2, 3.2],
      SH = 1 / 3,
      uH = 1 / .6,
      nH = {
        texture: EH,
        capacity: Math.ceil(18 * AH[1]) + 4,
        minLifeTime: AH[0] / uH,
        maxLifeTime: AH[1] / uH,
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
        blendMode: HO.g.Standard
      };
    class vH {
      constructor(ss) {
        this.plans = ss, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new XH, this.frame = 0, this.outline = new ef(ss)
      }
      onAfterRender(ss, Cs, ts) {
        const ks = performance.now(),
          os = 0 === this.lastMs ? 0 : Math.min(ks - this.lastMs, 250) / 1e3;
        if (this.lastMs = ks, this.outline.fade(ss, ks), this.puff(ss, os, ts), this.sparks.emit(ss, os, this.frame++), ks - this.lastCheckMs < 150) return;
        this.lastCheckMs = ks;
        const Es = this.plans.all().filter((ss => ss.formed && lH(ss.box.ctrl, ts) <= 4096));
        this.plumes = Es.filter((ss => "reactor" === ss.kind && ss.level > 0)).map((ss => ({
          box: ss.box,
          level: ss.level
        }))), this.updateHums(ss, Cs, Es, ts), this.sparks.update(ss, Es, ts, ks), this.chimeFormed(ss, Cs, Es, ks)
      }
      dispose(ss) {
        var Cs;
        this.outline.dispose(ss), null === (Cs = this.steam) || void 0 === Cs || Cs.dispose(), this.steam = null, this.sparks.dispose();
        for (const ts of this.hums.values()) ts.stop();
        this.hums.clear()
      }
      chimeFormed(ss, Cs, ts, ks) {
        const os = this.outline.check(ss, ts, ks);
        os && ss.playSound(Cs, "exp_levelup", .6, 1, {
          TP: [os.box.ctrl[0] + .5, os.box.ctrl[1], os.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ss, Cs, ts) {
        const ks = this.plumes;
        if (0 === ks.length || !ss.particlesEnabled()) return void(this.plumeBudget = 0);
        const os = ks.reduce(((ss, Cs) => ss + 3 * Cs.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + os * Cs, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Es = this.plumeCursor % (os / 3);
        this.plumeCursor++;
        let Ps = ks[0];
        for (const xs of ks) {
          if (Es < xs.level) {
            Ps = xs;
            break
          }
          Es -= xs.level
        }
        const {
          lo: Os,
          hi: zs
        } = Dz(Ps.box);
        if (function(ss, Cs, ts) {
            const ks = Math.max(ss[0] - ts[0], 0, ts[0] - Cs[0]),
              os = Math.max(ss[2] - ts[2], 0, ts[2] - Cs[2]);
            return Math.hypot(ks, ts[1] - Cs[1], os)
          }(Os, zs, ts) < 6 && Math.random() > SH) return;
        const hs = [(Os[0] + zs[0]) / 2, zs[1] + .05, (Os[2] + zs[2]) / 2],
          ps = [(zs[0] - Os[0]) / 2 - .5, .05, (zs[2] - Os[2]) / 2 - .5];
        this.steam ??= ss.createParticles(nH, {
          pos: hs,
          half: ps
        }), this.steam.moveTo(hs, ps), this.steam.emit(1)
      }
      updateHums(ss, Cs, ts, ks) {
        const os = new Map;
        for (const Ps of ts) "reactor" === Ps.kind && Ps.level > 0 && lH(Ps.box.ctrl, ks) <= 576 && os.set(`${Es=Ps.box.ctrl,`${Es[0]},${Es[1]},${Es[2]}`}:${Ps.level}`, Ps);
        var Es;
        for (const [Ps, Os] of this.hums) os.has(Ps) || (Os.stop(), this.hums.delete(Ps));
        for (const [Ps, Os] of os) {
          if (this.hums.has(Ps)) continue;
          const {
            lo: ts,
            hi: ks
          } = Dz(Os.box), os = [(ts[0] + ks[0]) / 2, ts[1], (ts[2] + ks[2]) / 2], Es = ss.playSound(Cs, "rocketEngineLoop", .08 + .06 * Os.level, .55, {
            TP: os,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Es && this.hums.set(Ps, Es)
        }
      }
    }

    function lH(ss, Cs) {
      return (ss[0] - Cs[0]) ** 2 + (ss[1] - Cs[1]) ** 2 + (ss[2] - Cs[2]) ** 2
    }
    class VH {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      oM(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const ks = [ss.baf2BombAt[0], ss.baf2BombAt[1], ss.baf2BombAt[2]],
          os = ss.baf2BombR;
        if (ss.baf2BombBoom) {
          const ss = Math.hypot(Cs[0] - ks[0], Cs[1] - ks[1], Cs[2] - ks[2]);
          this.vx({
            fuse: null,
            blast: {
              at: ks,
              r: os,
              receivedAt: ts,
              distance: ss,
              flash: ss <= 3 * os
            }
          })
        } else this.vx({
          ...this.snapshot,
          fuse: ss.baf2BombMs > 0 ? {
            at: ks,
            r: os,
            endsAt: ts + ss.baf2BombMs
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
      vx(ss) {
        this.snapshot = ss;
        for (const Cs of this.listeners) Cs()
      }
    }
    const GH = (0, ks.memo)((function(ss) {
      var Cs;
      let {
        store: ts
      } = ss;
      const {
        t: os
      } = (0, Ho.F)(), [Es, Ps] = (0, ks.useState)((() => ts.get())), [Os, zs] = (0, ks.useState)((() => performance.now()));
      (0, ks.useEffect)((() => (Ps(ts.get()), ts.subscribe((() => {
        Ps(ts.get()), zs(performance.now())
      })))), [ts]);
      const {
        fuse: hs,
        blast: ps
      } = Es;
      (0, ks.useEffect)((() => {
        if (!hs) return;
        const ss = setInterval((() => {
          zs(performance.now())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [hs]);
      const [xs, Ds] = (0, ks.useState)(!1);
      (0, ks.useEffect)((() => {
        if (null === ps || void 0 === ps || !ps.flash) return;
        Ds(!0);
        const ss = setTimeout((() => {
          Ds(!1)
        }), 2500);
        return () => {
          clearTimeout(ss)
        }
      }), [ps]);
      const qs = hs ? function(ss, Cs) {
        return ss.endsAt <= Cs ? 0 : Math.ceil((ss.endsAt - Cs) / 1e3)
      }(hs, Os) : 0;
      return (0, xE.jsxs)(xE.Fragment, {
        children: [qs > 0 && (0, xE.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: os("buildAFactory2Game:bombCountdown", {
            amount: String(qs),
            radius: String(null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.r) && void 0 !== Cs ? Cs : 0)
          })
        }), xs && (0, xE.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function aH(ss) {
      const Cs = Math.min(4, Math.max(1, ss / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ss / 4)),
        capSpread: Math.min(5 * ss / 8, 24 * Cs),
        capThick: 6 * Cs,
        stemHalfWidth: 3 * Cs,
        puffScale: Cs
      }
    }
    class FH {
      constructor() {
        this.hO = !1
      }
      hold(ss) {
        ss.getCameraFar() < 1e3 && (ss.setCameraFar(1e3), this.hO = !0)
      }
      release(ss) {
        this.hO && (this.hO = !1, ss.setCameraFar(null))
      }
    }
    const BH = 1 / .6,
      bH = [.2, .1, .2],
      cH = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      KH = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: HO.g.Standard,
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
      RH = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: HO.g.Standard,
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
      LH = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: HO.g.Standard,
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
      gH = {
        texture: EH,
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
        blendMode: HO.g.Add
      };
    class UH {
      constructor(ss) {
        this.store = ss, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new FH, this.timers = []
      }
      onAfterRender(ss, Cs) {
        const ts = performance.now(),
          ks = 0 === this.lastMs ? 0 : Math.min(ts - this.lastMs, 250) / 1e3;
        this.lastMs = ts;
        const {
          fuse: os,
          blast: Es
        } = this.store.get();
        null !== Es && Es !== this.shownBlast && (this.shownBlast = Es, this.startBlast(ss, Cs, Es, ts));
        const Ps = ss.particlesEnabled();
        null !== os && os.endsAt > ts && Ps ? this.emitBeacon(ss, os, ks, ts) : this.beaconBudget = 0, null !== this.cloud && (ts - this.cloud.startMs > 33e3 ? this.disposeCloud(ss) : (this.far.hold(ss), Ps && this.emitCloud(ss, ks, ts)))
      }
      dispose(ss) {
        var Cs;
        null === (Cs = this.beacon) || void 0 === Cs || Cs.dispose(), this.beacon = null, this.disposeCloud(ss);
        for (const ts of this.timers) clearTimeout(ts);
        this.timers.length = 0
      }
      emitBeacon(ss, Cs, ts, ks) {
        const os = Cs.endsAt - ks < 5e3 ? 350 : 1e3,
          Es = .5 + .5 * Math.sin(2 * Math.PI * ks / os);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Es * ts, 4), this.beaconBudget < 1) return;
        const Ps = Math.floor(this.beaconBudget);
        this.beaconBudget -= Ps;
        const [Os, zs, hs] = Cs.at, ps = [Os + .5, zs + 1.1, hs + .5];
        this.beacon ??= ss.createParticles(gH, {
          pos: ps,
          half: bH
        }), this.beacon.moveTo(ps), this.beacon.emit(Ps)
      }
      startBlast(ss, Cs, ts, ks) {
        var os;
        null === (os = this.beacon) || void 0 === os || os.dispose(), this.beacon = null, this.disposeCloud(ss);
        const Es = (0, qO.isMobile)() ? .5 : 1;
        this.streams = [KH, RH, LH].map((ss => {
          const Cs = Math.round(ss.count * Es);
          return {
            spec: ss,
            particles: null,
            rate: Cs / ((ss.toMs - ss.fromMs) / 1e3),
            budget: 0,
            left: Cs
          }
        })), this.cloud = {
          blast: ts,
          startMs: ks
        };
        const Ps = Math.max(.25, 1 - ts.distance / (6 * ts.r)),
          Os = ts.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [ts, ks, os] of cH) WH(ss, Cs, ts, Ps * ks, os)
        }), Os))
      }
      emitCloud(ss, Cs, ts) {
        const {
          blast: ks,
          startMs: os
        } = this.cloud, Es = ts - os, [Ps, Os, zs] = ks.at, hs = aH(ks.r);
        for (const ps of this.streams) {
          const {
            spec: ts
          } = ps;
          if (ps.left <= 0 || Es < ts.fromMs) continue;
          ps.budget += ps.rate * Cs;
          const os = Math.min(Math.floor(ps.budget), ps.left);
          if (os < 1) continue;
          ps.budget -= os, ps.left -= os;
          const xs = ps.particles ??= this.createStream(ss, ts, ks);
          if (ts === KH) {
            const ss = hs.stemHalfWidth;
            xs.moveTo([Ps, Os + 1, zs], [ss, 1, ss])
          } else if (ts === RH) {
            const ss = hs.capSpread * Math.min(1, (Es - ts.fromMs) / 3e3),
              Cs = Math.sqrt(Math.random()),
              ks = 2 * Math.random() * Math.PI,
              os = Math.cos(ks) * Cs,
              ps = Math.sin(ks) * Cs,
              Ds = Ps + os * ss,
              qs = zs + ps * ss,
              fs = hs.capThick,
              Hs = Os + hs.capHeight + fs * (1 - Cs * Cs) * 2;
            xs.setDirections([.7 * os, .05, .7 * ps], [os, .2, ps]), xs.moveTo([Ds, Hs, qs], [fs, fs, fs])
          } else {
            this.ringAngle += 2.39996;
            const ss = Math.cos(this.ringAngle),
              Cs = Math.sin(this.ringAngle);
            xs.setDirections([ss, .05, Cs], [ss, .1, Cs]), xs.moveTo([Ps + 2 * ss, Os + .5, zs + 2 * Cs], [0, .5, 0])
          }
          xs.emit(os)
        }
      }
      createStream(ss, Cs, ts) {
        const {
          r: ks
        } = ts, os = Math.max(Cs.life[0], ks / 25), Es = Cs === LH ? [.9 * os, os] : Cs.life, Ps = aH(ks), Os = Cs === LH ? 1 : Ps.puffScale, zs = {
          texture: EH,
          capacity: Cs.count + 4,
          minLifeTime: Es[0] / BH,
          maxLifeTime: Es[1] / BH,
          minSize: Cs.size[0] * Os,
          maxSize: Cs.size[1] * Os,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Cs.gravity * BH * BH, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Cs.from[0],
            maxColor: Cs.from[1]
          }, {
            timeFraction: .6,
            minColor: yH(Cs.from[0], Cs.to[0]),
            maxColor: yH(Cs.from[1], Cs.to[1])
          }, {
            timeFraction: 1,
            minColor: Cs.to[0],
            maxColor: Cs.to[1]
          }],
          blendMode: Cs.blend
        };
        if (Cs === KH) {
          const ss = Ps.capHeight / ((Es[0] + Es[1]) / 2);
          zs.minEmitPower = .9 * ss * BH, zs.maxEmitPower = 1.05 * ss * BH, zs.dir1 = [-.1, 1, -.1], zs.dir2 = [.1, 1, .1]
        } else Cs === RH ? (zs.minEmitPower = 1.2, zs.maxEmitPower = 2, zs.dir1 = [-1, .05, -1], zs.dir2 = [1, .2, 1]) : (zs.minEmitPower = 39.583333333333336, zs.maxEmitPower = 41.66666666666667, zs.dir1 = [1, 0, 0], zs.dir2 = [1, 0, 0]);
        return ss.createParticles(zs, {
          pos: ts.at
        })
      }
      disposeCloud(ss) {
        for (const ts of this.streams) {
          var Cs;
          null === (Cs = ts.particles) || void 0 === Cs || Cs.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ss)
      }
    }

    function yH(ss, Cs) {
      return [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2, .75 * ss[3]]
    }

    function WH(ss, Cs, ts, ks, os) {
      try {
        ss.playSound(Cs, ts, ks, os)
      } catch (Es) {
        console.error(Es)
      }
    }
    const iH = {
        capacity: 720,
        perS: 100
      },
      rH = {
        capacity: 320,
        perS: 44
      };
    class ZH {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ss, Cs) {
        this.zone = {
          centre: [...ss.centre],
          r: ss.r,
          band: ss.band ? [ss.band[0], ss.band[1]] : void 0
        }, this.endsAt = Cs
      }
      stop() {
        this.zone = null
      }
      oM(ss, Cs) {
        const {
          baf2FalloutMs: ts,
          baf2FalloutAt: ks,
          baf2FalloutR: os,
          baf2FalloutY: Es
        } = ss;
        ts > 0 && ks && void 0 !== os ? this.start({
          centre: ks,
          r: os,
          band: Es
        }, Cs + ts) : this.stop()
      }
      perS(ss, Cs, ts) {
        const ks = this.zone;
        if (!ks) return 0;
        const os = this.endsAt - ss;
        return os <= 0 ? (this.zone = null, 0) : ks.band && (Cs[1] < ks.band[0] || Cs[1] > ks.band[1]) || Math.hypot(Cs[0] - ks.centre[0], Cs[2] - ks.centre[2]) > ks.r ? 0 : ts.perS * Math.min(1, os / 5e3)
      }
    }
    const QH = [5, 7],
      JH = [24, 8, 24],
      IH = .5,
      YH = 1 / .6,
      dH = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class eH {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, qO.isMobile)();
        this.state = new ZH, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ss) {
          return ss ? rH : iH
        }(ss)
      }
      startFallout(ss, Cs) {
        this.state.start(ss, Cs)
      }
      stopFallout() {
        this.state.stop()
      }
      oM(ss) {
        this.state.oM(ss, performance.now())
      }
      onAfterRender(ss, Cs) {
        var ts;
        const ks = performance.now(),
          os = 0 === this.lastMs ? 0 : Math.min(ks - this.lastMs, 250) / 1e3;
        this.lastMs = ks;
        const Es = this.state.perS(ks, Cs, this.tier);
        if (Es <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Es * os, Es / 4);
        const Ps = Math.floor(this.budget);
        if (Ps < 1) return;
        this.budget -= Ps;
        const Os = this.at;
        Os[0] = Cs[0], Os[1] = Cs[1] + 12, Os[2] = Cs[2];
        const zs = null !== (ts = this.systems) && void 0 !== ts ? ts : this.create(ss, Os),
          hs = this.amounts;
        hs[0] = 0, hs[1] = 0;
        for (let ps = 0; ps < Ps; ps++) hs[Math.random() < .3 ? 1 : 0]++;
        for (let ps = 0; ps < zs.length; ps++) hs[ps] > 0 && (zs[ps].moveTo(Os, JH), zs[ps].emit(hs[ps]))
      }
      dispose() {
        for (const Cs of null !== (ss = this.systems) && void 0 !== ss ? ss : []) {
          var ss;
          Cs.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ss, Cs) {
        return this.systems = dH.map((ts => {
          let {
            rgba: [ks, os, Es, Ps],
            share: Os
          } = ts;
          const zs = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Os),
            minLifeTime: QH[0] / YH,
            maxLifeTime: QH[1] / YH,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [IH, -1, IH],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ks, os, Es, 0]
            }, {
              timeFraction: .15,
              minColor: [ks, os, Es, Ps]
            }, {
              timeFraction: .8,
              minColor: [ks, os, Es, Ps]
            }, {
              timeFraction: 1,
              minColor: [ks, os, Es, 0]
            }],
            blendMode: HO.g.Standard
          };
          return ss.createParticles(zs, {
            pos: Cs,
            half: JH
          })
        })), this.systems
      }
    }
    const NH = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function mH(ss) {
      const Cs = /\|rot(\d)/.exec(ss);
      return NH[Cs ? Number(Cs[1]) : 1]
    }
    var jH = ts(702),
      sT = ts(41576);
    const CT = new Set(jH.s);

    function tT(ss) {
      if (-2 !== ss.count) return null;
      const Cs = ms(ss.item);
      return null !== Cs && CT.has(Cs) ? Cs : null
    }

    function kT(ss) {
      const {
        width: Cs,
        height: ts
      } = (0, sT.f)(ss).hitBoxDimensions;
      return .55 / Math.max(Cs, ts)
    }

    function oT(ss, Cs, ts) {
      if (!ts) return !1;
      const ks = ss[0] + .5 - Cs[0],
        os = ss[1] + .5 - Cs[1],
        Es = ss[2] + .5 - Cs[2];
      return ks * ks + os * os + Es * Es <= 576
    }

    function ET(ss, Cs) {
      return Math.atan2(ss[0], ss[2]) + Math.PI + Cs
    }

    function PT(ss, Cs) {
      const ts = 2 * Math.PI;
      return (ss + ts * Cs / 1e4) % ts
    }
    class OT {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ss, this.now = Cs, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ss.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ss, Cs) {
        if (0 === this.farms.size) return;
        const ts = this.now(),
          ks = Number.isNaN(this.frameMs) ? 0 : Math.min(ts - this.frameMs, 100);
        this.frameMs = ts, ts - this.checkedMs >= 1e3 && (this.checkedMs = ts, this.check(ss, Cs));
        for (const os of this.farms.values()) os.shown && os.running && null !== os.model && ks > 0 && (os.spin = PT(os.spin, ks), os.model.setPose(os.feet, ET(os.front, os.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ss of this.farms.values()) this.drop(ss);
        this.farms.clear()
      }
      sync() {
        const ss = new Set;
        for (const Cs of this.labels.list()) {
          const ts = tT(Cs);
          if (null === ts) continue;
          ss.add(Cs.key);
          const ks = this.farms.get(Cs.key);
          if ((null === ks || void 0 === ks ? void 0 : ks.mob) === ts) continue;
          ks && this.drop(ks);
          const [os, Es, Ps] = Cs.pos;
          this.farms.set(Cs.key, {
            pos: Cs.pos,
            feet: [os + .5, Es + 1, Ps + .5],
            mob: ts,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Cs, ts] of this.farms) ss.has(Cs) || (this.drop(ts), this.farms.delete(Cs));
        this.checkedMs = -1 / 0
      }
      check(ss, Cs) {
        for (const ts of this.farms.values()) {
          const [ks, os, Es] = ts.pos, Ps = hf(ss, ts.pos);
          null !== Ps && ut(Ps) === Zs && oT(ts.pos, Cs, "Air" === hf(ss, [ks, os + 1, Es])) ? (ts.running = Ps.endsWith("|Running"), ts.front = mH(Ps), null === ts.model && (ts.model = ss.createMobModel(ts.mob, kT(ts.mob)), null === ts.model) || (ts.model.setPose(ts.feet, ET(ts.front, ts.spin)), ts.shown || (ts.model.setVisible(!0), ts.shown = !0))) : (ts.shown && null !== ts.model && ts.model.setVisible(!1), ts.shown = !1)
        }
      }
      drop(ss) {
        var Cs;
        null === (Cs = ss.model) || void 0 === Cs || Cs.dispose(), ss.model = null, ss.shown = !1
      }
    }
    class zT {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ss) {
        var Cs;
        this.island = ss.baf2ColIsland, this.islandSite = (Cs = ss.baf2ColSite) && 8 === Cs.length ? {
          spawnXZ: [Cs[0], Cs[1]],
          coreXZ: [Cs[2], Cs[3]],
          minXZ: [Cs[4], Cs[5]],
          maxXZ: [Cs[6], Cs[7]]
        } : null, this.views = ss.baf2ColList.map((ss => ({
          entry: DC(ss)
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
        var Cs;
        return null === (Cs = this.views.find((Cs => {
          let {
            entry: ts
          } = Cs;
          return ts.focus[0] === ss[0] && ts.focus[1] === ss[1] + 1 && ts.focus[2] === ss[2]
        }))) || void 0 === Cs ? void 0 : Cs.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ss, Cs) {
        return Mz(this.entries(), ss, Cs)
      }
      lookSource() {
        return {
          handles: ss => Pk(ss) >= 0 || Ok(ss),
          line: (ss, Cs) => this.lookLine(ss, Cs),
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
    const hT = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ss => ss / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ss => [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3]))
    };

    function pT(ss, Cs, ts, ks, os, Es, Ps) {
      let Os = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const zs = Math.cos(Os),
        hs = Math.sin(Os),
        ps = ss.positions.length / 3,
        {
          positions: xs,
          indices: Ds
        } = hT;
      for (let qs = 0; qs < xs.length; qs += 3) {
        const Os = xs[qs] * os,
          ps = xs[qs + 2] * Ps;
        ss.positions.push(Cs + Os * zs + ps * hs, ts + xs[qs + 1] * Es, ks - Os * hs + ps * zs)
      }
      for (const qs of Ds) ss.indices.push(ps + qs)
    }

    function xT(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Cs < 1 ? {
        rgb: ss,
        alpha: Cs
      } : {
        rgb: ss,
        alpha: 1,
        opaque: !0
      }
    }
    class DT {
      constructor(ss, Cs) {
        this.style = ss, this.perSource = Cs, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ss) {
        this.sources = ss, 0 === ss.length && (this.budget = 0)
      }
      kD(ss, Cs, ts) {
        const ks = this.sources.length;
        if (0 !== ks) {
          var os, Es;
          this.budget = Math.min(this.budget + (os = ks, Es = this.perSource, Math.min(os * Es, bz) * Cs), 2);
          for (let Cs = 0; Cs < ks && this.budget >= 1; Cs++) {
            const Cs = this.sources[this.cursor % ks];
            this.cursor = (this.cursor + 1) % ks;
            if (!(Math.max(Math.abs(Cs.x - ts[0]), Math.abs(Cs.y - ts[1]), Math.abs(Cs.z - ts[2])) > 32)) return this.puff(ss, Cs), void this.budget--
          }
        }
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.dispose(), this.particles = null, this.sources = []
      }
      puff(ss, Cs) {
        let {
          x: ts,
          y: ks,
          z: os,
          h: Es,
          faces: Ps
        } = Cs;
        const Os = function(ss, Cs, ts, ks, os) {
            const [Es, Ps, Os] = os[Math.floor(Math.random() * os.length)], zs = .04, hs = (ss, Cs, ts) => ss > 0 ? Cs + ts + zs : ss < 0 ? Cs - zs : Cs + .1, ps = (ss, Cs, ts) => ss > 0 ? Cs + ts + zs : ss < 0 ? Cs - zs : Cs + ts - .1, xs = [hs(Es, ss, 1), hs(Ps, Cs, ks), hs(Os, ts, 1)], Ds = [ps(Es, ss, 1), ps(Ps, Cs, ks), ps(Os, ts, 1)];
            return {
              pos: [(xs[0] + Ds[0]) / 2, (xs[1] + Ds[1]) / 2, (xs[2] + Ds[2]) / 2],
              half: [(Ds[0] - xs[0]) / 2, (Ds[1] - xs[1]) / 2, (Ds[2] - xs[2]) / 2],
              out: [Es, Ps, Os]
            }
          }(ts, ks, os, Es, Ps),
          {
            style: zs
          } = this,
          hs = this.particles ??= ss.createParticles(OH(zs, Math.ceil(zs.count * bz * zs.life[1]) + 4), Os);
        hs.moveTo(Os.pos, Os.half);
        const [ps, xs, Ds] = Os.out, qs = zs.spread;
        hs.setDirections([ps - qs, .6 + xs, Ds - qs], [ps + qs, 1 + xs, Ds + qs]), hs.emit(zs.count)
      }
    }
    const qT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class fT {
      constructor() {
        this.green = new DT(Kz.green, Fz), this.pink = new DT(Kz.pink, Bz), this.colliders = [], this.lastMs = 0
      }
      setSources(ss) {
        this.colliders = ss;
        const Cs = [],
          ts = [];
        for (const ks of ss) {
          const [ss, os, Es] = ks.focus;
          Cs.push({
            x: ss,
            y: os - 1,
            z: Es,
            h: 2,
            faces: qT
          });
          for (let Cs = 0; Cs < 4; Cs++) {
            if (!ks.live[Cs]) continue;
            const [ss, os, Es] = pk(ks.focus, Cs, jt.LASER_D), [Ps, , Os] = hk[Cs], zs = qT.filter((ss => ss[0] !== Ps || ss[2] !== Os || 0 !== ss[1]));
            ts.push({
              x: ss,
              y: os,
              z: Es,
              h: 1,
              faces: zs
            })
          }
        }
        this.green.setSources(Cs), this.pink.setSources(ts)
      }
      onAfterRender(ss) {
        const Cs = performance.now(),
          ts = 0 === this.lastMs ? 0 : Math.min(Cs - this.lastMs, 250) / 1e3;
        if (this.lastMs = Cs, 0 === this.colliders.length || !ss.particlesEnabled()) return;
        const ks = ss.getCameraPosition();
        this.green.kD(ss, ts, ks), this.pink.kD(ss, ts, ks)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const HT = 1.04,
      TT = xT([1, 120 / 255, 220 / 255]),
      MT = xT([1, .25, .25], .35);
    class wT {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new fT
      }
      onAfterRender(ss) {
        this.store.version() !== this.builtVersion && this.rebuild(ss);
        const Cs = performance.now();
        for (const ts of this.beams) {
          const ks = 1 + .35 * Math.sin(Cs / 700 * Math.PI * 2 + ts.phase);
          ss.setGameMesh(ts.mesh, {
            scale: [ts.alongX ? 1 : ks, ks, ts.alongX ? ks : 1]
          })
        }
        this.glow.onAfterRender(ss)
      }
      dispose(ss) {
        this.clear(ss), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ss) {
        this.clear(ss), this.builtVersion = this.store.version();
        const Cs = [];
        for (const {
            entry: ts
          }
          of this.store.colliders()) ts.on && ts.live.some(Boolean) && (this.addBeams(ss, ts), Cs.push(ts)), ts.blockers.length > 0 && this.addMarkers(ss, ts);
        this.glow.setSources(Cs)
      }
      addBeams(ss, Cs) {
        const [ts, ks, os] = Cs.focus, Es = az - .25, Ps = (.25 + az) / 2;
        for (let Os = 0; Os < 4; Os++) {
          if (!Cs.live[Os]) continue;
          const [zs, , hs] = hk[Os], ps = 0 !== zs, xs = {
            positions: [],
            indices: []
          };
          pT(xs, 0, 0, 0, ps ? Es : .2, .2, ps ? .2 : Es);
          const Ds = [ts + .5 + zs * Ps, ks + .5, os + .5 + hs * Ps],
            qs = ss.createGameMesh(xs, TT, Ds);
          this.meshes.push(qs), this.beams.push({
            mesh: qs,
            alongX: ps,
            phase: Os * Math.PI / 2
          })
        }
      }
      addMarkers(ss, Cs) {
        const ts = Cs.blockers[0],
          ks = {
            positions: [],
            indices: []
          };
        for (const [os, Es, Ps] of Cs.blockers) pT(ks, os - ts[0] + .5, Es - ts[1] + .5, Ps - ts[2] + .5, HT, HT, HT);
        this.meshes.push(ss.createGameMesh(ks, MT, ts))
      }
      clear(ss) {
        for (const Cs of this.meshes) ss.disposeGameMesh(Cs);
        this.meshes = [], this.beams = []
      }
    }
    const XT = [.56, .83, 1],
      AT = [1, .73, .08],
      ST = [1, .25, .25],
      uT = [.85, .85, .85],
      nT = [.3, .45, .6];

    function vT(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Ps = os / 2,
        Os = os + Es;
      for (const zs of [-Ps, Ps])
        for (const os of [-Ps, Ps]) pT(ss, Cs, ts + zs, ks + os, Os, Es, Es), pT(ss, Cs + zs, ts, ks + os, Es, Os, Es), pT(ss, Cs + zs, ts + os, ks, Es, Es, Os)
    }

    function lT(ss) {
      return Cs => ss.isBlockInLoadedChunk(Cs[0], Cs[1], Cs[2]) && 0 === ss.getBlockId(Cs[0], Cs[1], Cs[2])
    }

    function VT(ss) {
      return ss.map((ss => {
        let {
          free: Cs,
          blocked: ts,
          gaps: ks,
          supports: os
        } = ss;
        return `${Cs.join(";")}|${ts.join(";")}|${ks.join(";")}|${os.join(";")}`
      })).join("/")
    }

    function GT(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Es = Cs[0],
        Ps = {
          positions: [],
          indices: []
        };
      for (const [Os, zs, hs] of Cs) vT(Ps, Os - Es[0] + .5, zs - Es[1] + .5, hs - Es[2] + .5, ks, os);
      return ss.createGameMesh(Ps, ts, Es)
    }
    class aT {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Cs, ts) {
        var ks;
        const os = null === (ks = ss.LEs(Cs)) || void 0 === ks ? void 0 : ks.name;
        if (os !== Ck && os !== sk) return void("" !== this.shownKey && this.show(ss, "", []));
        const Es = performance.now();
        if (Es - this.lastCheckMs >= 200 && (this.lastCheckMs = Es, os === Ck ? this.check(ss, ts) : this.preview(ss, ts)), this.pulses.length > 0) {
          const Cs = 1 + .12 * Math.sin(Es / 1e3 * 1.25 * Math.PI * 2),
            ts = [Cs, Cs, Cs];
          for (const ks of this.pulses) ss.setGameMesh(ks, {
            scale: ts
          })
        }
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      check(ss, Cs) {
        const ts = lT(ss),
          ks = [];
        for (const {
            entry: Es
          }
          of this.store.colliders()) {
          Es.focus.every(((ss, ts) => Math.abs(ss + .5 - Cs[ts]) <= jt.GHOST_REACH)) && ks.push(Gz(Es, ts))
        }
        const os = VT(ks);
        os !== this.shownKey && this.show(ss, os, ks)
      }
      preview(ss, Cs) {
        const ts = ss.getTargetedBlock(),
          ks = ts ? [ts.RT[0], ts.RT[1], ts.RT[2]] : null,
          os = null !== ks && ks.every(((ss, ts) => Math.abs(ss + .5 - Cs[ts]) <= 8)),
          Es = this.store.site(),
          Ps = os && Es ? function(ss, Cs, ts) {
            const ks = zk(ss);
            if (!ks.every(Cs)) return null;
            const os = qk(ss, ts);
            return {
              column: ks,
              spots: Gz({
                focus: ks[1],
                lasers: [!1, !1, !1, !1],
                open: os,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Cs),
              fits: os.filter(Boolean).length >= jt.MIN_SPOTS
            }
          }(ks, lT(ss), Es) : null,
          Os = Ps ? [Ps.spots] : [],
          zs = Ps ? `preview ${ks.join(",")}|${Ps.fits}|${VT(Os)}` : "";
        var hs, ps;
        zs !== this.shownKey && this.show(ss, zs, Os, null !== (hs = null === Ps || void 0 === Ps ? void 0 : Ps.column) && void 0 !== hs ? hs : [], null === (ps = null === Ps || void 0 === Ps ? void 0 : Ps.fits) || void 0 === ps || ps)
      }
      show(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ss), this.shownKey = Cs, ks.length > 0 && this.meshes.push(GT(ss, ks, xT(os ? uT : ST)));
        for (const {
            free: Es,
            blocked: Ps,
            gaps: Os,
            supports: zs
          }
          of ts) {
          for (const [Cs, ts, ks] of Es) {
            const os = {
              positions: [],
              indices: []
            };
            vT(os, 0, 0, 0);
            const Es = ss.createGameMesh(os, xT(XT), [Cs + .5, ts + .5, ks + .5]);
            this.meshes.push(Es), this.pulses.push(Es)
          }
          Ps.length > 0 && this.meshes.push(GT(ss, Ps, xT(AT))), Os.length > 0 && this.meshes.push(GT(ss, Os, xT(ST), 1.06, .07)), zs.length > 0 && this.meshes.push(GT(ss, zs, xT(nT)))
        }
      }
      clear(ss) {
        for (const Cs of this.meshes) ss.disposeGameMesh(Cs);
        this.meshes = [], this.pulses = []
      }
    }
    class FT {
      constructor() {
        this.stored = new Map, this.hO = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ss) {
        if (!ss.baf2TermOpen) return !1;
        ss.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Cs, ts] of ss.baf2TermItems) ts > 0 ? this.stored.set(Cs, ts) : this.stored.delete(Cs);
        if (ss.baf2TermHeld && (this.hO = new Map(ss.baf2TermHeld)), this.pending = this.pending.filter((Cs => Cs.seq > ss.baf2TermAcked)), this.silos = ss.baf2TermSilos, this.readOnly = ss.baf2TermReadOnly, this.pocket = !0 === ss.baf2TermPocket, ss.baf2TermReset) this.resort();
        else {
          const ss = new Set(this.order);
          for (const Cs of this.stored.keys()) ss.has(Cs) || this.order.push(Cs)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ss, Cs) => this.amount(Cs) - this.amount(ss) || ss.localeCompare(Cs))), this.changed()
      }
      take(ss, Cs) {
        const ts = hC(ss, this.amount(Cs));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Cs,
          amount: ts,
          put: !1
        }), this.recents = [Cs, ...this.recents.filter((ss => ss !== Cs))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: Cs
        }
      }
      put(ss, Cs) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Cs,
          amount: hC(ss, this.heldAmount(Cs)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: Cs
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
        var Cs;
        let ts = null !== (Cs = this.stored.get(ss)) && void 0 !== Cs ? Cs : 0;
        for (const ks of this.pending) ks.item === ss && (ts += ks.put ? ks.amount : -ks.amount);
        return Math.max(0, ts)
      }
      heldAmount(ss) {
        var Cs;
        let ts = null !== (Cs = this.hO.get(ss)) && void 0 !== Cs ? Cs : 0;
        for (const ks of this.pending) ks.put && ks.item === ss && (ts -= ks.amount);
        return Math.max(0, ts)
      }
      heldItems() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Cs => Cs === ss || this.heldAmount(Cs) > 0))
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
    var BT = ts(41526);
    const bT = {
      isBlock: ss => void 0 !== Gs.g[ss],
      harvestType: ss => {
        var Cs;
        return null === (Cs = Gs.g[ss]) || void 0 === Cs ? void 0 : Cs.harvestType
      },
      harvestLevel: ss => {
        var Cs;
        return null === (Cs = Gs.g[ss]) || void 0 === Cs ? void 0 : Cs.harvestLevel
      },
      dropsNothing: ss => {
        var Cs;
        return null === (null === (Cs = Gs.g[ss]) || void 0 === Cs ? void 0 : Cs.drops)
      },
      displayName: ss => {
        var Cs;
        return null === (Cs = bP.n[ss]) || void 0 === Cs ? void 0 : Cs.displayName
      },
      description: ss => {
        var Cs;
        return null === (Cs = bP.n[ss]) || void 0 === Cs ? void 0 : Cs.description
      },
      harvests: ss => {
        var Cs;
        return null === (Cs = bP.n[ss]) || void 0 === Cs ? void 0 : Cs.harvests
      },
      level: ss => {
        var Cs;
        return null === (Cs = bP.n[ss]) || void 0 === Cs ? void 0 : Cs.level
      }
    };

    function cT(ss, Cs, ts) {
      return function(ss, Cs, ts, ks) {
        var os, Es;
        const Ps = Cs.split("|")[0],
          Os = ss.isBlock(Cs) ? Cs : ss.isBlock(Ps) ? Ps : null;
        if (null === Os || "rock" !== ss.harvestType(Os) || ss.dropsNothing(Os) && !Fk.has(Ps)) return null;
        const zs = ts && "rock" === ss.harvests(ts) ? null !== (os = ss.level(ts)) && void 0 !== os ? os : 0 : null,
          hs = null !== (Es = null !== ks && void 0 !== ks ? ks : ss.harvestLevel(Os)) && void 0 !== Es ? Es : 0;
        return (null !== zs ? hs <= zs : 0 === ss.harvestLevel(Os)) ? null : Ak(ss, hs)
      }(bT, ss, Cs, ts)
    }

    function KT(ss, Cs) {
      return function(ss, Cs, ts) {
        if (Cs === Xk[0]) return [(0, rs.Be)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, rs.I.whiteUiText)];
        const ks = ts.split("|")[0],
          os = ss.isBlock(ks) ? ss.displayName(ks) : void 0,
          Es = "string" === typeof os ? os : os && "translationKey" in os ? `$t(${os.translationKey})` : ks;
        return [(0, rs.Be)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Es
          }
        }, rs.I.whiteUiText), (0, rs.Be)({
          translationKey: `item:${(0,rs.Xe)(Cs)}`
        }, rs.I.yellowUiText)]
      }(bT, ss, Cs)
    }
    const RT = "buildAFactory2Game:";
    const LT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function gT(ss) {
      return ss.endsWith(" Ore")
    }
    const UT = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      yT = [],
      WT = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: UT,
        plan: null,
        atomic: yT
      },
      iT = "buildAFactory2Game:",
      rT = new Set(["Splitter", "Sorting Gate"]),
      ZT = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class QT {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ss, this.planAt = Cs, this.tierOf = ts, this.Yp = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.hO = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = WT, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ss, Cs, ts) {
        var ks, os, Es;
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Os = null !== (ks = null === (os = ss.LEs(Cs)) || void 0 === os ? void 0 : os.name) && void 0 !== ks ? ks : null,
          zs = ss.isPlayerCrouching(Cs),
          hs = 0 === ts ? null : this.resolve(ss, ts),
          ps = null !== hs && null !== Ps && rT.has(hs.rootName) && function(ss, Cs) {
            return ZT.some((ts => {
              let [ks, os] = ts;
              const Es = ss.getBlockId(Cs[0] + ks, Cs[1], Cs[2] + os);
              return 0 !== Es && "Express Belt" === ss.getMetaInfo(Es).rootName
            }))
          }(ss, Ps),
          xs = this.updatePlan(0 === ts ? null : Ps),
          Ds = this.tierOf(),
          qs = null === Ps ? null : (0, BT.f)(ts),
          fs = null !== qs && null !== Ps && (0, BT.h)(function(ss) {
            return (Cs, ts, ks) => ss.getBlockId(Cs, ts, ks)
          }(ss), Ps[0], Ps[1], Ps[2], qs),
          Hs = this.readAfloat(ss, ts, Ps);
        if (ts === this.Yp && fs === this.missesMaker && Hs === this.afloat && Os === this.hO && zs === this.crouching && ps === this.express && Ds === this.tier && !xs && (!this.targetsLive || !this.liveMoved(Ps))) return;
        this.Yp = ts, this.missesMaker = fs, this.afloat = Hs, this.hO = Os, this.crouching = zs, this.express = ps;
        const Ts = ps && hs ? function(ss) {
          if (null === ss.info) return null;
          return ss.express ??= {
            ...ss.info,
            detail: `${iT}lookKeepsUpExpress`,
            detailItem: null
          }, ss.express
        }(hs) : null !== hs && fs && null !== qs ? this.besideMaker(hs, ts, qs) : null !== hs && Hs ? this.hanging(hs) : null !== (Es = null === hs || void 0 === hs ? void 0 : hs.info) && void 0 !== Es ? Es : null;
        this.tier = Ds;
        const Ms = hs && Ts ? function(ss, Cs) {
          var ts, ks;
          const os = Gs.g[ss];
          if (!ss.endsWith(" Ore") || "rock" !== (null === os || void 0 === os ? void 0 : os.harvestType) || 0 === os.harvestLevel) return null;
          const Es = null !== (ts = os.harvestLevel) && void 0 !== ts ? ts : 0,
            Ps = Cs ? bP.n[Cs] : void 0;
          if ("rock" === (null === Ps || void 0 === Ps ? void 0 : Ps.harvests) && (null !== (ks = Ps.level) && void 0 !== ks ? ks : 0) >= Es) return null;
          const Os = (zs = Es, Ak(bT, zs));
          var zs;
          if (null === Os) return null;
          const hs = (0, Qo.d)(Os),
            ps = /^[AEIOU]/.test(Os) ? "An" : "";
          if ("rock" === (null === Ps || void 0 === Ps ? void 0 : Ps.harvests) && Cs) return {
            key: `${iT}lookToolTooWeak${ps}`,
            hO: (0, Qo.d)(Cs),
            needed: hs
          };
          return {
            key: Os === Xk[0] ? `${iT}lookNeedAnyPickaxe` : `${iT}lookNeedPickaxe${ps}`,
            hO: null,
            needed: hs
          }
        }(hs.rootName, Os) : null;
        this.targetsLive = !0 === (null === hs || void 0 === hs ? void 0 : hs.live) && null !== Ps;
        let ws = null;
        this.targetsLive && hs && Ps && this.live && (this.livePos[0] = Ps[0], this.livePos[1] = Ps[1], this.livePos[2] = Ps[2], this.liveVersion = this.live.version(), ws = this.live.line(hs.rootName, Ps));
        const Xs = null === Ts ? UT : function(ss, Cs, ts) {
            const ks = function(ss, Cs, ts) {
              const ks = vt(ss);
              if (null === ks) return null;
              const os = `${RT}lookPortMode_${ks}`,
                Es = ck(Cs);
              if (Es && ts) return {
                mode: null,
                detail: os,
                next: `${RT}lookWrenchPickUp`,
                nextState: null
              };
              const Ps = lt(ss),
                Os = null === Ps ? null : vt(Ps);
              return null === Os ? {
                mode: null,
                detail: os,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: os,
                next: Es ? `${RT}lookWrenchNext` : `${RT}lookPortWrench`,
                nextState: `${RT}lookPortState_${Os}`
              }
            }(ss, Cs, ts);
            if (null !== ks) return ks;
            const os = Yk(ss, Cs, ts);
            return null === os.mode && null === os.next ? UT : os
          }(ss.blockIdToBlockName(ts), Os, zs),
          As = this.plan,
          Ss = hs && Ts ? this.rowsOf(hs.rootName, Ds) : yT,
          us = this.snapshot;
        if (!(null === Ts ? !us.visible : us.visible && Ts === us.info && (ns = Ms, vs = us.tool, ns === vs || null !== ns && null !== vs && ns.key === vs.key && ns.hO === vs.hO && ns.needed === vs.needed) && function(ss, Cs) {
            return ss === Cs || null !== ss && null !== Cs && ss.key === Cs.key && JSON.stringify([ss.params, ss.keys]) === JSON.stringify([Cs.params, Cs.keys])
          }(ws, us.live) && function(ss, Cs) {
            return ss.mode === Cs.mode && ss.detail === Cs.detail && ss.next === Cs.next && ss.nextState === Cs.nextState
          }(Xs, us.wrench) && Af(As, us.plan) && Ss === us.atomic)) {
          var ns, vs;
          this.snapshot = null === Ts ? {
            ...us,
            visible: !1
          } : {
            info: Ts,
            visible: !0,
            tool: Ms,
            live: ws,
            wrench: Xs,
            plan: As,
            atomic: Ss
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = WT, this.Yp = 0, this.hO = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ss, Cs, ts) {
        if (null === ts || 0 === Cs || !Os() || !gT(this.resolve(ss, Cs).rootName)) return !1;
        const ks = `${ts[0]},${ts[1]},${ts[2]},${Cs}`,
          os = performance.now();
        return ks === this.afloatKey && os - this.afloatAt < JT ? this.afloat : (this.afloatKey = ks, this.afloatAt = os, function(ss, Cs) {
          for (const [ts, ks, os] of LT) {
            const Es = Cs(ss[0] + ts, ss[1] + ks, ss[2] + os);
            if (void 0 === Es || null !== Es && !gT(Es)) return !1
          }
          return !0
        }(ts, ((Cs, ts, ks) => function(ss, Cs, ts, ks) {
          if (!ss.isBlockInLoadedChunk(Cs, ts, ks)) return;
          const os = ss.getBlockId(Cs, ts, ks);
          return 0 === os ? null : ss.getMetaInfo(os).rootName
        }(ss, Cs, ts, ks))))
      }
      liveMoved(ss) {
        var Cs;
        const {
          livePos: ts
        } = this;
        return null === ss || ss[0] !== ts[0] || ss[1] !== ts[1] || ss[2] !== ts[2] || (null === (Cs = this.live) || void 0 === Cs ? void 0 : Cs.version()) !== this.liveVersion
      }
      updatePlan(ss) {
        const Cs = null === ss ? "" : ss.join(","),
          ts = performance.now();
        if (Cs === this.planPos && ts - this.planMs < 250) return !1;
        this.planPos = Cs, this.planMs = ts;
        const ks = null === ss ? null : this.planAt([ss[0], ss[1], ss[2]]),
          os = !Af(ks, this.plan);
        return this.plan = ks, os
      }
      besideMaker(ss, Cs, ts) {
        let {
          info: ks
        } = ss;
        if (null === ks) return null;
        let os = this.besideMakerById.get(Cs);
        if (void 0 === os) {
          const ss = "cryo" === ts ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          os = {
            ...ks,
            detail: `${iT}${ss}`,
            detailItem: null
          }, this.besideMakerById.set(Cs, os)
        }
        return os
      }
      hanging(ss) {
        let {
          info: Cs,
          rootName: ts
        } = ss;
        if (null === Cs) return null;
        let ks = this.afloatByRoot.get(ts);
        return void 0 === ks && (ks = {
          ...Cs,
          detail: `${iT}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(ts, ks)), ks
      }
      rowsOf(ss, Cs) {
        if (null === Cs) return yT;
        const ts = `${ss}|${Cs}`;
        let ks = this.rowsByKey.get(ts);
        if (void 0 === ks) {
          const os = function(ss, Cs) {
            var ts;
            if (!(ss in lC)) return [];
            const ks = null !== (ts = VC[ss]) && void 0 !== ts ? ts : [],
              os = new Map;
            for (const Ps of GE(ss, Cs))
              if ((ks.includes(Ps) || VE(Ps.output) && vE(Ps.output) > EC(ss)) && vE(Ps.output) <= Cs) {
                var Es;
                const ss = null !== (Es = os.get(Ps.output)) && void 0 !== Es ? Es : [];
                ss.push(Ps.input), os.set(Ps.output, ss)
              } return FE([...os], (ss => {
              let [Cs] = ss;
              return -vE(Cs)
            })).map((ss => {
              let [Cs, ts] = ss;
              return {
                output: Cs,
                inputs: ts
              }
            }))
          }(ss, Cs);
          ks = os.length > 0 ? os : yT, this.rowsByKey.set(ts, ks)
        }
        return ks
      }
      resolve(ss, Cs) {
        const {
          rootId: ts,
          rootName: ks
        } = ss.getMetaInfo(Cs), os = (0, Pt.i)(ks) ? Cs : ts;
        let Es = this.byRootId.get(os);
        const Ps = Os();
        if (void 0 === Es || Es.nuclear !== Ps) {
          var zs;
          const ts = function(ss) {
            return Gk(bT, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss)
          }(ks, ss.blockIdToBlockName(Cs));
          Es = {
            info: ts,
            rootName: ks,
            live: null !== ts && !0 === (null === (zs = this.live) || void 0 === zs ? void 0 : zs.handles(ks)),
            nuclear: Ps
          }, this.byRootId.set(os, Es)
        }
        return Es
      }
    }
    const JT = 500;
    const IT = (0, ks.memo)((function(ss) {
        var Cs, ts;
        let {
          store: os
        } = ss;
        const {
          t: Es
        } = (0, Ho.F)(), [Ps, Os] = (0, ks.useState)((() => os.get()));
        (0, ks.useEffect)((() => (Os(os.get()), os.subscribe((() => {
          Os(os.get())
        })))), [os]);
        const {
          openInGameMenuName: zs,
          openEverythingMenuName: hs,
          isTouchScreen: ps
        } = (0, zo.j)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: xs,
          tool: Ds,
          live: qs,
          wrench: fs,
          atomic: Hs
        } = Ps, Ts = Ps.visible && null === zs && null === hs;
        if (null === xs) return null;
        const Ms = null !== fs.detail ? Es(fs.detail) : null !== (Cs = Ps.plan) && void 0 !== Cs && Cs.ctrl ? Es("buildAFactory2Game:lookPlanCtrl") : null !== xs.detail ? Es(xs.detail, null === xs.detailItem ? void 0 : {
          item: Es(xs.detailItem)
        }) : null;
        return (0, xE.jsxs)("div", {
          className: xo()("Baf2LookTarget", {
            Visible: Ts
          }),
          "aria-hidden": !Ts,
          children: [(0, xE.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Es(xs.name)
          }), null !== Ps.plan && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Es(Ps.plan.key, {
              kind: Es(Ps.plan.kindKey),
              w: String(Ps.plan.w),
              h: String(Ps.plan.h),
              d: String(Ps.plan.d),
              count: String(Ps.plan.count)
            })
          }), void 0 !== (null === (ts = Ps.plan) || void 0 === ts ? void 0 : ts.why) && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Es(Ps.plan.why)
          }), null !== fs.mode && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Es(fs.mode)
          }), null !== Ds ? (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Es(Ds.key, {
              item: Es(Ds.needed),
              hO: null === Ds.hO ? "" : Es(Ds.hO)
            })
          }) : null !== qs ? (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Es(qs.key, Rz(Es, qs))
          }) : null !== Ms && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ms
          }), Hs.length > 0 && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Es("buildAFactory2Game:lookAtomicRecipes", {
              list: Hs.map((ss => {
                let {
                  output: Cs,
                  inputs: ts
                } = ss;
                const ks = ts.length > 1 ? ` ${Es("buildAFactory2Game:recipeMore",{count:String(ts.length-1)})}` : "";
                return `${Es((0,Qo.d)(ts[0]))}${ks} \u2192 ${Es((0,Qo.d)(Cs))}`
              })).join(", ")
            })
          }), null !== fs.next && (0, xE.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Es(fs.next, {
              state: null === fs.nextState ? "" : Es(fs.nextState),
              use: Es(ps ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      YT = [],
      dT = [
        [0, -1, 0]
      ];

    function eT(ss) {
      const Cs = [ss];
      for (let ts = 1; ts <= 4; ts++) ts > 1 && Cs.push(`${ss}|meta|rot${ts}`), Cs.push(`${ss}|meta|rot${ts}|Running`);
      return Cs
    }

    function NT(ss, Cs) {
      return [Math.floor(ss[0] / Cs), Math.floor(ss[1] / Cs), Math.floor(ss[2] / Cs)]
    }

    function mT(ss, Cs, ts) {
      return `${ss},${Cs},${ts}`
    }

    function jT(ss) {
      const Cs = ss.split("|")[0];
      if (!Ct(Cs)) return YT;
      const ts = lC[Cs];
      if (IC(ts)) return dT;
      const ks = mH(ss);
      return YC(ts) ? [
        [-ks[0], -ks[1], -ks[2]]
      ] : Do(ts) ? function(ss, Cs) {
        const ts = ss[0] - 2 * Cs[0],
          ks = ss[2] - 2 * Cs[2],
          os = [];
        for (let Es = -1; Es <= 1; Es++)
          for (let Cs = -1; Cs <= 1; Cs++) os.push([ts + Es, ss[1], ks + Cs]);
        return os
      }([0, 0, 0], ks) : YT
    }
    const sM = [.5, .5, .5],
      CM = [.2, .8, .3],
      tM = [.45, 1, .5];
    class kM {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ss) {
        this.indexed = !0;
        for (const Cs of XC)
          for (const ts of eT(Cs)) {
            const Cs = ss.blockNameToBlockId(ts, !0),
              ks = jT(ts);
            null !== Cs && ks.length > 0 && (this.offsetsList.push(ks), this.offsetsIndexById[Cs] = this.offsetsList.length)
          }
      }
      onAfterRender(ss, Cs) {
        this.indexed || this.index(ss);
        const ts = performance.now();
        if (ts - this.lastCheckMs < 100) return;
        this.lastCheckMs = ts, this.checks++;
        const ks = Qq.f.Zx,
          [os, Es, Ps] = NT(Cs, ks);
        let Os = !1;
        const zs = [];
        let hs = 0;
        for (let ps = os - 2; ps <= os + 2; ps++)
          for (let Cs = Es - 1; Cs <= Es + 1; Cs++)
            for (let os = Ps - 2; os <= Ps + 2; os++) {
              const Es = hs++,
                Ps = mT(ps, Cs, os),
                xs = ss.getChunkVersion(ps, Cs, os);
              let Ds = this.chunks.get(Ps);
              null !== xs ? (Ds || (Ds = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Ps, Ds)), Ds.seenAt = this.checks, Ds.checkedVersion !== xs && (Ds.checkedVersion = xs, Os = !0), Ds.scannedVersion !== xs && ts - Ds.scannedAt >= 500 && zs.push({
                slot: Es,
                entry: Ds,
                origin: [ps * ks, Cs * ks, os * ks]
              })) : (Os ||= void 0 !== Ds, this.chunks.delete(Ps))
            }
        this.scanDue(ss, zs) && (Os = !0);
        for (const [ps, xs] of this.chunks) xs.seenAt !== this.checks && (Os ||= xs.machines.length > 0, this.chunks.delete(ps));
        for (const ps of this.chunks.values())
          for (const [Cs, ts, ks] of ps.cellChunks)(Math.abs(Cs - os) > 2 || Math.abs(ts - Es) > 1 || Math.abs(ks - Ps) > 2) && this.watchCellChunk(ss, Cs, ts, ks) && (Os = !0);
        for (const [ps, xs] of this.cellChunks) xs.seenAt !== this.checks && this.cellChunks.delete(ps);
        Os && this.refresh(ss)
      }
      dispose(ss) {
        this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ss, Cs) {
        const ts = Math.max(Cs.findIndex((ss => {
          let {
            slot: Cs
          } = ss;
          return Cs >= this.scanFrom
        })), 0);
        let ks = 96;
        for (let os = 0; os < Cs.length; os++) {
          const {
            slot: Es,
            entry: Ps,
            origin: Os
          } = Cs[(ts + os) % Cs.length];
          if (ks -= this.scan(ss, Ps, Os), ks <= 0) {
            this.scanFrom = Es + 1;
            break
          }
        }
        return Cs.length > 0
      }
      scan(ss, Cs, ts) {
        let [ks, os, Es] = ts;
        const Ps = Qq.f.Zx,
          Os = this.hits;
        Os.length = 0;
        const zs = ss.scanBlocks(ks, os, Es, ks + Ps, os + Ps, Es + Ps, this.offsetsIndexById, Os),
          hs = [];
        for (let ps = 0; ps < Os.length; ps += 4) hs.push({
          pos: [Os[ps], Os[ps + 1], Os[ps + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Os[ps + 3]] - 1]
        });
        return Cs.machines = hs, Cs.cellChunks = function(ss, Cs) {
          const ts = new Set,
            ks = [];
          for (const {
              pos: os,
              offsets: Es
            }
            of ss)
            for (const [ss, Ps, Os] of Es) {
              const Es = NT([os[0] + ss, os[1] + Ps, os[2] + Os], Cs),
                zs = mT(...Es);
              ts.has(zs) || (ts.add(zs), ks.push(Es))
            }
          return ks
        }(hs, Ps), Cs.scannedVersion = Cs.checkedVersion, Cs.scannedAt = performance.now(), Math.max(zs, 1)
      }
      watchCellChunk(ss, Cs, ts, ks) {
        const os = mT(Cs, ts, ks),
          Es = ss.getChunkVersion(Cs, ts, ks),
          Ps = this.cellChunks.get(os);
        return null === Es ? this.cellChunks.delete(os) : (null === Ps || void 0 === Ps ? void 0 : Ps.version) === Es ? (Ps.seenAt = this.checks, !1) : (this.cellChunks.set(os, {
          version: Es,
          seenAt: this.checks
        }), !0)
      }
      refresh(ss) {
        const Cs = function(ss, Cs) {
            const ts = new Set,
              ks = [];
            for (const {
                pos: os,
                offsets: Es
              }
              of ss)
              for (const [ss, Ps, Os] of Es) {
                const Es = os[0] + ss,
                  zs = os[1] + Ps,
                  hs = os[2] + Os,
                  ps = `${Es},${zs},${hs}`;
                ts.has(ps) || (ts.add(ps), Cs(Es, zs, hs) && ks.push([Es, zs, hs]))
              }
            return ks
          }([...this.chunks.values()].flatMap((ss => ss.machines)), ((Cs, ts, ks) => ss.isBlockInLoadedChunk(Cs, ts, ks) && 0 === ss.getBlockId(Cs, ts, ks))),
          ts = Cs.join(";");
        ts !== this.shownKey && (this.shownKey = ts, this.clearMeshes(ss), Cs.length > 0 && (this.meshes = [this.build(ss, Cs, !1), this.build(ss, Cs, !0)]))
      }
      build(ss, Cs, ts) {
        const ks = Cs[0],
          os = [],
          Es = [];
        for (const [Ps, Os, zs] of Cs)(0, Jq.d)(os, Es, [Ps - ks[0] + .5, Os - ks[1] + .5, zs - ks[2] + .5], sM, ts);
        return ss.createGameMesh({
          positions: os,
          indices: Es
        }, {
          rgb: ts ? tM : CM,
          alpha: .4
        }, ks)
      }
      clearMeshes(ss) {
        for (const Cs of this.meshes) ss.disposeGameMesh(Cs);
        this.meshes = []
      }
    }
    const oM = 1 / .6,
      EM = 200,
      PM = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      OM = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      zM = 2 * Math.PI / 3;
    class hM {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PM;
        this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = EM, this.lastMs = 0
      }
      static blade() {
        return new hM(OM)
      }
      oM(ss, Cs) {
        const ts = Math.min(Cs.arcStruck, Cs.arcPoints.length);
        this.draw(ss, [Cs.arcFrom, ...Cs.arcPoints], Cs.arcPoints.slice(0, ts))
      }
      onBlade(ss, Cs) {
        const [ts, ks, os] = Cs.bladeCentre, [Es, Ps] = Cs.bladeFacing, Os = ts - 1.5 * Es, zs = os - 1.5 * Ps, hs = Math.atan2(Ps, Es), ps = [];
        for (let xs = 0; xs <= 8; xs++) {
          const ss = hs - zM / 2 + zM * xs / 8;
          ps.push([Os + 2.5 * Math.cos(ss), ks, zs + 2.5 * Math.sin(ss)])
        }
        this.draw(ss, ps, Cs.bladeStruck)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
      draw(ss, Cs, ts) {
        if (!ss.particlesEnabled() || Cs.length < 2) return;
        const ks = performance.now();
        this.budget = Math.min(EM, this.budget + (ks - this.lastMs) / 1e3 * EM), this.lastMs = ks;
        const os = [];
        let Es = 0,
          Ps = Cs[0];
        for (const Ms of Cs.slice(1)) {
          const ss = Math.min(48, Math.round(Math.hypot(Ms[0] - Ps[0], Ms[1] - Ps[1], Ms[2] - Ps[2]) * this.style.perBlock));
          os.push([Ps, Ms, ss]), Es += ss, Ps = Ms
        }
        const Os = ts.length;
        Es += 10 * Os;
        const zs = Es > this.budget ? this.budget / Es : 1;
        if (0 === Es || zs * Es < 1) return;
        const hs = Cs[0],
          [ps, xs, Ds] = hs,
          qs = this.points;
        let fs = 0;
        const Hs = (ss, Cs, ts, ks) => {
          const os = 4 * fs;
          qs[os] = ss - ps, qs[os + 1] = Cs - xs, qs[os + 2] = ts - Ds, qs[os + 3] = ks, fs++
        };
        os.forEach(((ss, Cs) => {
          let [ts, ks, os] = ss;
          const Es = Math.min(Math.floor(os * zs), EM - fs),
            Ps = Math.hypot(ks[0] - ts[0], ks[1] - ts[1], ks[2] - ts[2]),
            Os = 0 === Cs && Ps > 0 ? Math.min(.5, .1 * Ps) / Ps : 0;
          for (let zs = 0; zs < Es; zs++) {
            const ss = Os + (zs + .5) / Es * (1 - Os);
            Hs(ts[0] + (ks[0] - ts[0]) * ss, ts[1] + (ks[1] - ts[1]) * ss, ts[2] + (ks[2] - ts[2]) * ss, .15)
          }
        }));
        const Ts = Math.floor(10 * zs);
        for (let Ms = 0; Ms < Os; Ms++) {
          const [ss, Cs, ks] = ts[Ms];
          for (let ts = 0; ts < Ts && fs < EM; ts++) Hs(ss, Cs, ks, 2.5)
        }
        this.budget -= fs, this.particles ??= ss.createParticles(function(ss) {
          const [Cs, ts] = ss.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ss.life[0] / oM,
            maxLifeTime: ss.life[1] / oM,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Cs[0], Cs[1], Cs[2], 1],
              maxColor: [ts[0], ts[1], ts[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Cs[0], Cs[1], Cs[2], 0],
              maxColor: [ts[0], ts[1], ts[2], 0]
            }],
            blendMode: HO.g.Add
          }
        }(this.style), {
          pos: hs
        }), this.particles.emitPoints(hs, qs, fs)
      }
    }
    const pM = new Set(["Sky Spring"]);

    function xM(ss, Cs, ts) {
      const ks = ss.split("|")[0];
      return "Air" !== Cs || ts || ! function(ss) {
        const Cs = ss.split("|")[0];
        return void 0 !== mC[Cs] || pM.has(Cs)
      }(ks) ? null : ss
    }
    class DM {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ss) {
        const Cs = ss - this.lastTapAt >= 300;
        return this.lastTapAt = ss, Cs
      }
    }
    class qM {
      constructor() {
        this.presses = new DM, this.predicted = null
      }
      tap(ss, Cs) {
        const ts = this.presses.isNewPress(Cs);
        return ts && (this.predicted = {
          station: ss,
          at: Cs
        }), ts
      }
      consumeServerOpen(ss, Cs) {
        const ts = this.predicted;
        return !(null === ts || ts.station !== ss || Cs - ts.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class fM {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ss, Cs) {
        return ss && (this.thrustAt = Cs), Cs - this.thrustAt < 200
      }
    }
    const HM = [.1, .05, .1],
      TM = {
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
        blendMode: HO.g.OneOne
      };
    class MM {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new fM, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      oM(ss, Cs) {
        for (const [ts, ks] of Cs.baf2JetFlames) ss.isLocalPlayer(ts) || (ks ? this.lit.add(ts) : this.lit.delete(ts))
      }
      onAfterRender(ss, Cs) {
        const ts = performance.now(),
          ks = this.hold.lit(this.selfThrusting(ss, Cs), ts);
        for (const [os, Es] of this.flames)(os === Cs ? ks : this.lit.has(os)) || this.setEmitting(Es, !1), os === Cs || ss.getPositionView(os) ? !Es.emitting && ts - Es.offAt >= 1300 && (Es.particles.stop(), this.flames.delete(os)) : (Es.particles.dispose(), this.flames.delete(os), this.lit.delete(os));
        ks && this.draw(ss, Cs, Cs);
        for (const os of this.lit) this.draw(ss, Cs, os)
      }
      dispose() {
        for (const ss of this.flames.values()) ss.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ss, Cs) {
        var ts;
        const ks = ss.getLocalPlayerMovement();
        return !!ks && (null !== (os = {
          option: null !== (ts = ss.getClientOption(Cs, "jumpHoldThrust")) && void 0 !== ts ? ts : null,
          jumping: ks.jumpHeld,
          onGround: ks.onGround,
          alive: ss.isAlive(Cs)
        }).option && os.option.maxUpSpeed >= 0 && os.jumping && !os.onGround && os.alive);
        var os
      }
      draw(ss, Cs, ts) {
        var ks, os;
        const Es = this.pos;
        if (!ss.readDrawnPosition(ts, Es)) return;
        const Ps = ss.readDrawnPosition(Cs, this.camera) ? this.camera : Es;
        if (!((Es[0] - Ps[0]) ** 2 + (Es[1] - Ps[1]) ** 2 + (Es[2] - Ps[2]) ** 2 < 1600) || !ss.particlesEnabled()) {
          const ss = this.flames.get(ts);
          return void(ss && this.setEmitting(ss, !1))
        }
        const Os = null !== (ks = this.flames.get(ts)) && void 0 !== ks ? ks : this.create(ss, ts, Es),
          zs = null !== (os = ss.getDrawnHeading(ts)) && void 0 !== os ? os : 0,
          hs = this.at;
        hs[0] = Es[0] - .35 * Math.sin(zs), hs[1] = Es[1] + 1.05, hs[2] = Es[2] - .35 * Math.cos(zs), Os.particles.moveTo(hs), this.setEmitting(Os, !0)
      }
      setEmitting(ss, Cs) {
        ss.emitting !== Cs && (ss.emitting = Cs, Cs || (ss.offAt = performance.now()), ss.particles.setEmitRate(Cs ? 60 : 0))
      }
      create(ss, Cs, ts) {
        const ks = {
          particles: ss.createParticles(TM, {
            pos: ts,
            half: HM
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Cs, ks), ks
      }
    }

    function wM(ss) {
      return "Reactor Frame" === et("reactor", ss)
    }

    function XM(ss) {
      return Bt("reactor", ss) && !wM(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
    }
    const AM = "baf2Goal";
    class SM {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [So.j.subscribe("setDirectionArrow", (ss => {
          let {
            id: Cs,
            position: ts
          } = ss;
          Cs === AM && (this.goal = ts, this.checkedAt = -1 / 0)
        })), So.j.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Cs
          } = ss;
          null !== Cs && Cs !== AM || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ss of this.subs) So.j.unsubscribe(ss)
      }
      sideOf(ss, Cs, ts, ks) {
        const os = this.goal;
        if (!os) return 0;
        ts - this.checkedAt > 1e3 && (this.checkedAt = ts, this.open = function(ss, Cs) {
          const [ts, ks, os] = ss.map(Math.floor);
          if (!XM(Cs(ts, ks, os))) return null;
          for (const [Es, Ps] of [
              [1, 0],
              [0, 1]
            ]) {
            const ss = Cs(ts + Es, ks, os + Ps),
              Os = Cs(ts - Es, ks, os - Ps);
            if (wM(Os) && XM(ss)) return [Es, 0, Ps];
            if (wM(ss) && XM(Os)) return [0 - Es, 0, 0 - Ps]
          }
          return null
        }(os, ((Cs, ts, ks) => ss.blockIdToBlockName(ss.getBlockId(Cs, ts, ks)))));
        const Es = this.open;
        if (!Es) return 0;
        const Ps = ks(os);
        if (Math.abs(Ps.x - Cs.x) > .05 || Math.abs(Ps.y - Cs.y) > .05) return 0;
        const Os = ks([os[0] + Es[0], os[1], os[2] + Es[2]]).x - Ps.x;
        return Math.abs(Os) < .3 ? 0 : Os > 0 ? 1 : -1
      }
    }
    class uM {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new SM, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Nf = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.lV = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ss => {
          for (const Cs of ss) Cs.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Cs.target, Cs.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Nf || this.clear()
        }, window.addEventListener("resize", this.lV)
      }
      onAfterRender(ss, Cs) {
        var ts;
        this.api = ss, this.project = null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.projectWorldPosToScreenPos) && void 0 !== ts ? ts : null, this.queued || this.Nf || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Nf = !0;
        for (const ss of this.moved.keys()) ss.style.transform = "";
        this.moved.clear();
        for (const ss of this.sideLabels.keys()) ss.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.lV)
      }
      clear() {
        for (const Es of this.moved.keys()) Es.isConnected || this.moved.delete(Es);
        for (const Es of this.sideLabels.keys()) Es.isConnected || this.sideLabels.delete(Es);
        if (0 === this.arrows.length) return;
        const ss = performance.now(),
          Cs = ss - this.refreshedAt > 1e3;
        Cs && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const ts = this.trackerBox(),
          ks = this.barsBox(),
          os = this.toastBox(Cs);
        (ts || ks || os) && Cs && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Es = 0; Es < this.arrows.length; Es++) {
          const Cs = this.arrows[Es];
          this.labelOffsets.set(Cs, this.runLabelAside(Cs, ss));
          const Ps = (ts ? this.shiftLeftOf(Cs, ts) : 0) || this.shiftOnScreen(Cs),
            Os = Math.min(ks ? this.liftAbove(Cs, ks, Ps) : 0, os ? this.liftAbove(Cs, os, Ps) : 0),
            zs = this.moved.get(Cs);
          if (0 !== Ps || 0 !== Os) {
            const ss = 0 === Os ? `translateX(${Ps}px)` : `translate(${Ps}px, ${Os}px)`;
            zs !== ss && (Cs.style.transform = ss, this.moved.set(Cs, ss))
          } else void 0 !== zs && (Cs.style.transform = "", this.moved.delete(Cs))
        }
      }
      trackerBox() {
        var ss, Cs;
        const ts = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (Cs = this.trackers[0]) && void 0 !== Cs ? Cs : null;
        if (ts !== this.tracker && this.watch(ts), this.boxStale && ts) {
          var ks, os, Es;
          this.boxStale = !1;
          const ss = ts.closest(".NoRoom") ? null : ts.getBoundingClientRect(),
            Cs = ss && ss.width > 0 ? null === (ks = this.hud) || void 0 === ks ? void 0 : ks.getBoundingClientRect() : void 0,
            Ps = ss && Cs ? Math.max(ss.top, Cs.top) : null !== (os = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== os ? os : 0,
            Os = ss && Cs ? Math.min(ss.bottom, Cs.bottom) : null !== (Es = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== Es ? Es : 0;
          this.box = ss && ss.width > 0 && Os > Ps ? {
            left: ss.left,
            top: Ps,
            right: ss.right,
            bottom: Os
          } : null
        }
        return ts ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ss;
          this.barsStale = !1;
          const Cs = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
          this.bars = Cs && Cs.width > 0 && Cs.height > 0 ? {
            left: Cs.left,
            top: Cs.top,
            right: Cs.right,
            bottom: Cs.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ss) {
        var Cs;
        const ts = null !== (Cs = this.toasts[0]) && void 0 !== Cs ? Cs : null;
        if (ts !== this.toastEl || ss && ts) {
          this.toastEl = ts;
          const ss = null === ts || void 0 === ts ? void 0 : ts.getBoundingClientRect();
          this.toast = ss && ss.width > 0 && ss.height > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ss, Cs, ts) {
        var ks;
        const os = this.anchorOf(ss);
        if (!os) return 0;
        const Es = os.x + ts + (null !== (ks = this.labelOffsets.get(ss)) && void 0 !== ks ? ks : 0),
          {
            halfWidth: Ps,
            labelled: Os
          } = this.extentOf(ss),
          zs = os.y + this.em * (Os ? 6.2 : 3);
        return zs < Cs.top - 6 || Es + Ps < Cs.left - 6 || Es - Ps > Cs.right + 6 ? 0 : Cs.top - 6 - zs
      }
      watch(ss) {
        var Cs, ts;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Cs = this.hud) || void 0 === Cs || Cs.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.closest(".Baf2QuestHud")) && void 0 !== ts ? ts : null, this.box = null, this.boxStale = !0, ss && this.sizes.observe(ss), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ss, Cs) {
        var ts;
        const ks = this.anchorOf(ss);
        if (!ks) return 0;
        const {
          y: os
        } = ks, Es = ks.x + (null !== (ts = this.labelOffsets.get(ss)) && void 0 !== ts ? ts : 0), Ps = this.em, {
          halfWidth: Os,
          labelled: zs
        } = this.extentOf(ss), hs = os - Ps, ps = Es + Os;
        return os + Ps * (zs ? 6.2 : 3) < Cs.top || hs > Cs.bottom || ps < Cs.left - 6 || Es - Os > Cs.right ? 0 : Math.max(Cs.left - 6 - ps, 6 - (Es - Os))
      }
      shiftOnScreen(ss) {
        var Cs;
        const ts = this.anchorOf(ss);
        if (!ts) return 0;
        const {
          halfWidth: ks
        } = this.extentOf(ss), os = ts.x + (null !== (Cs = this.labelOffsets.get(ss)) && void 0 !== Cs ? Cs : 0), Es = os + ks - (this.innerWidth - 6);
        return Es > 0 ? -Es : Math.max(0, 6 - (os - ks))
      }
      runLabelAside(ss, Cs) {
        var ts;
        let ks = null;
        for (let Ps = 0; Ps < ss.children.length; Ps++) ss.children[Ps].classList.contains("DirectionArrowLabel") && (ks = ss.children[Ps]);
        if (!ks) return 0;
        const os = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
          Es = (os && this.api ? this.side.sideOf(this.api, {
            x: os.x / this.innerWidth * 100,
            y: os.y / this.innerHeight * 100
          }, Cs, this.project) : 0) * this.halfWidthOf(ks);
        return Es !== (null !== (ts = this.sideLabels.get(ks)) && void 0 !== ts ? ts : 0) && (ks.style.transform = 0 === Es ? "" : `translateX(-50%) translateX(${Es}px)`, 0 === Es ? this.sideLabels.delete(ks) : this.sideLabels.set(ks, Es)), Es
      }
      extentOf(ss) {
        let Cs = this.em,
          ts = !1;
        for (let ks = 0; ks < ss.children.length; ks++) {
          const os = ss.children[ks],
            Es = os.classList.contains("DirectionArrowLabel");
          ts ||= Es, (Es || os.classList.contains("DirectionArrowDistance")) && (Cs = Math.max(Cs, this.halfWidthOf(os)))
        }
        return {
          halfWidth: Cs,
          labelled: ts
        }
      }
      halfWidthOf(ss) {
        let Cs = this.halfWidths.get(ss);
        return void 0 === Cs && (Cs = ss.offsetWidth / 2, this.halfWidths.set(ss, Cs), this.sizes.observe(ss), this.labels.add(ss)), Cs
      }
      forgetGoneLabels() {
        for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
      }
      anchorOf(ss) {
        const Cs = ss.style.translate,
          ts = this.anchors.get(ss);
        if (ts && ts.translate === Cs && ts.innerWidth === this.innerWidth && ts.innerHeight === this.innerHeight) return ts;
        const ks = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Cs);
        if (!ks) return null;
        const os = {
          translate: Cs,
          x: parseFloat(ks[1]) / 100 * this.innerWidth,
          y: parseFloat(ks[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ss, os), os
      }
    }
    const nM = "Baf2ArrowText";

    function vM(ss, Cs) {
      const ts = ss.rows.find((ss => ss.current));
      return Fs(ss.tutorial) && null !== ts && void 0 !== ts && ts.item && Ko(ts) && ls(ts.item).includes(Cs) ? ts.item : null
    }
    const lM = new class {
      constructor(ss) {
        this.select = ss, this.picks = new Map
      }
      open(ss, Cs, ts) {
        const ks = vM(Cs, ss);
        null !== ks && this.Uq(ss, ks, ts)
      }
      follow(ss, Cs) {
        if (Os())
          for (const [ts, {
              item: ks,
              had: os
            }] of this.picks) {
            const Es = vM(ss, ts);
            Es !== ks && (null !== Es && Cs(ks) > os ? this.Uq(ts, Es, Cs) : this.picks.delete(ts))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Uq(ss, Cs, ts) {
        this.picks.set(ss, {
          item: Cs,
          had: ts(Cs)
        }), this.select(ss, Cs)
      }
    }(uo.o);

    function VM(ss) {
      return Cs => {
        let ts = 0;
        for (const ks of ss.getInventoryItems())(null === ks || void 0 === ks ? void 0 : ks.name) === Cs && (ts += null === ks.amount ? 1 : Math.max(ks.amount, 0));
        return ts
      }
    }

    function GM(ss, Cs, ts, ks) {
      ss.getClientOption(Cs, "canCraft") && "inventory" !== zo.c.get("openInGameMenuName") && (lM.open(ts, ks.get(), VM(ss)), So.j.vx("toggleMenu", `inventory|${ts}`))
    }
    let aM = null,
      FM = !1;

    function BM(ss) {
      const Cs = (0, pE.e)();
      ss === aM && Cs === FM || (aM = ss, FM = Cs, (0, uo.s)(function(ss, Cs) {
        const ts = new Map;
        for (let ks = ss + 1; ks <= os.length; ks++) {
          const os = BE(ks, ss, Cs);
          if (os)
            for (const Cs of Ms(ks).unlocks) ts.set(Cs, {
              ...os,
              stepsAway: ks - ss
            })
        }
        return ts
      }(ss, Cs)))
    }

    function bM() {
      return (0, uo.w)(FE(Object.keys(vs), vE)), () => {
        (0, uo.w)([])
      }
    }

    function cM(ss, Cs, ts) {
      var ks, os;
      const Es = ss.getTargetedBlock();
      if (!Es || ! function(ss, Cs, ts) {
          if ("Chest" !== Cs) return !1;
          const ks = ss.split("|")[0];
          if (!Ct(ks) || 0 === lC[ks].outputSlots.length) return !1;
          const os = mH(ss);
          return ts[0] === os[0] && ts[1] === os[1] && ts[2] === os[2]
        }(ts, null === (ks = ss.LEs(Cs)) || void 0 === ks ? void 0 : ks.name, Es.normal)) return !1;
      const [Ps, Os, zs] = Es.RT, hs = ss.getBlockId(Ps, Os, zs);
      return 0 === hs || !0 === (null === (os = Gs.g[hs]) || void 0 === os ? void 0 : os.canBePlacedOver)
    }
    var KM = ts(39381);
    const RM = new Set(Ot.d);
    class LM {
      constructor(ss) {
        this.toasts = ss, this.lastAt = -1 / 0
      }
      onAltAction(ss, Cs, ts) {
        const ks = ss.getTargetedBlock();
        if (!ks || function(ss) {
            const Cs = ss.split("|")[0];
            return Ct(Cs) || null !== Mk(Cs) || us(Cs) || Ot.d.includes(Cs)
          }(ts) && !RM.has(ts.split("|")[0])) return;
        const os = ss.LEs(Cs);
        if (!os || !RM.has(os.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Es = os.typeObj.id,
          [Ps, Os, zs] = ks.RT,
          hs = ss.getBlockId(Ps, Os, zs),
          ps = Gs.g[hs];
        (0 === hs || null !== ps && void 0 !== ps && ps.Jq || null !== ps && void 0 !== ps && ps.canBePlacedOver) && ss.isSolidToPlayerBlockId(Es) && ss.canModifyBlockAt(Ps, Os, zs) && ss.oEs(Ps, Os, zs, Es) && !ss.oEs(Ps, Os, zs, Es, Cs) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, rs.Be)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, rs.I.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class gM {
      constructor(ss) {
        this.show = ss, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ss, Cs, ts) {
        var ks;
        if (!Cs) return this.started = null, void this.gatedThisHold.clear();
        if (!ss) return void(this.started = null);
        const os = `${ss.x},${ss.y},${ss.z},${ss.hO}`;
        if (os === this.started) return;
        this.started = os;
        const Es = ak(ss.y) ? cT(ss.block, ss.hO, ss.level) : null;
        if (null === Es || this.gatedThisHold.has(os)) return;
        this.gatedThisHold.add(os);
        const Ps = ss.block.split("|")[0];
        ts - (null !== (ks = this.hintedAt.get(Ps)) && void 0 !== ks ? ks : -1 / 0) < 5e3 || (this.hintedAt.set(Ps, ts), this.show({
          baf2ToastText: KT(Es, ss.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var UM = ts(21);

    function yM(ss, Cs) {
      const ts = [...ss.baf2CoreBankPaused];
      for (const [os] of ss.baf2CoreBanked) ts.push(os);
      for (const Ps of os) {
        for (const {
            item: ss
          }
          of Ps.cost) ts.push(ss);
        for (const ss of Ps.newDeposits) ts.push(ss.block);
        for (const ss of Ps.unlocks) ts.push(ss, Vs(ss));
        Ps.reward && ts.push(Ps.reward);
        for (const {
            item: ss
          }
          of null !== (ks = null === (Es = Ps.charge) || void 0 === Es ? void 0 : Es.items) && void 0 !== ks ? ks : []) {
          var ks, Es;
          ts.push(ss)
        }
      }
      return {
        message: ss,
        itemNames: Cs([...new Set(ts)])
      }
    }
    const WM = "baf2MultiblockGuide";
    const iM = new Map;
    const rM = function(ss, Cs, ts, os) {
      let {
        localPlayerId: Es
      } = os;
      const Ps = new NP,
        Os = new RD,
        hs = new rD,
        ps = new WD(hs),
        xs = (ss, Cs) => {
          Cs ? ps.observe(ss) : ps.unobserve(ss)
        },
        Ds = new yD,
        qs = new QD(xs),
        fs = ss => qs.covers(ss),
        Hs = new pq;
      let Ts;
      const Ms = new wP(((ss, Cs) => {
          Ts.sendMessageToServer(ss, Cs)
        })),
        ws = () => {
          Ms.send("baf2QuestBookRequest", null)
        },
        As = ss => {
          Ms.send(Bs, ss)
        },
        Ss = ss => function(ss, Cs, ts) {
          const ks = {};
          for (const os of ts) {
            let ts = iM.get(os);
            void 0 === ts && (ts = ss.getItemStat(Cs, os, "displayName"), iM.set(os, ts)), ks[os] = ts
          }
          return ks
        }(Ts, Es, ss),
        ns = new ao(ws),
        vs = new Sq((() => zo.c.get("loadingOverlayVisible"))),
        ls = new kp(Ms, ns, vs),
        Vs = new Vq,
        as = new LM(vs),
        Fs = new gM((ss => {
          vs.show(ss, ss.baf2ToastMs)
        })),
        cs = new Lq(xs),
        Ks = new OT(cs),
        Rs = new pP,
        Ls = new FT,
        gs = new RP,
        Us = new Zq({
          read: () => !1 !== UM.i.getItem(WM),
          write: ss => {
            UM.i.setItem(WM, ss)
          }
        }),
        ys = new ff(Us),
        Ws = new Mf(Us),
        is = new yf(Us, (ss => function(ss, Cs) {
          const ts = cO(Cs.w, Cs.h, Cs.d),
            ks = new Uint8Array(ts);
          for (let os = 0; os < ts; os++) {
            const ts = hf(ss, Qt(Cs, dt(Cs, os)));
            ks[os] = null === ts ? 0 : aO(ts)
          }
          return ks
        }(Ts, ss)), As),
        Qs = new Wf(Us, As),
        Is = new gf,
        Ys = (ss, Cs) => {
          let [ts, ks, os] = ss;
          Is.answered(Cs) || vs.show({
            baf2ToastText: [(0, rs.Be)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: ts,
                h: ks,
                d: os
              }
            }, rs.I.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      is.onSizeNotTaken(Ys), Qs.onSizeNotTaken(Ys);
      const ds = new Jf,
        es = new vH(Us),
        sC = new VH,
        CC = new UH(sC),
        tC = new eH,
        oC = new zT,
        EC = new wT(oC),
        PC = new aT(oC),
        hC = oC.lookSource(),
        pC = new QT({
          handles: ss => hC.handles(ss) || ss === Zs,
          line: (ss, Cs) => ss === Zs ? function(ss, Cs, ts) {
            var ks;
            const os = ms(null === (ks = Cs.at(ts)) || void 0 === ks ? void 0 : ks.item);
            return null === os ? {
              key: `${iT}lookFarmEmpty`
            } : {
              key: ss.blockIdToBlockName(ss.getBlockId(ts[0], ts[1], ts[2])).endsWith("|Running") ? `${iT}lookFarmRunning` : `${iT}lookFarmWaiting`,
              keys: {
                mob: Ns(os)
              }
            }
          }(Ts, cs, Cs) : hC.line(ss, Cs),
          version: () => hC.version() + cs.version()
        }, (ss => Xf(Us.all(), ss, (ss => hf(Ts, ss)))), (() => ns.get().tier)),
        xC = new hH,
        DC = new kM,
        fC = new hM,
        HC = hM.blade(),
        TC = new MM,
        MC = new Fq,
        wC = new uM,
        AC = new qM,
        SC = new DM;
      let uC = -1 / 0,
        nC = -1 / 0,
        vC = -1 / 0;
      const VC = () => {
          Ms.send(kC, {
            baf2IslandsAction: "close"
          }), vC = Date.now()
        },
        GC = [];

      function aC(ss) {
        var Cs, ts, ks, os, Es, Ps, zs;
        "core" === (null === (Cs = Os.get()) || void 0 === Cs ? void 0 : Cs.kind) && "core" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(Xs, {
          baf2CoreAction: "close"
        }), "power" === (null === (ts = Os.get()) || void 0 === ts ? void 0 : ts.kind) && "power" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send("baf2PowerClose", null), "water" === (null === (ks = Os.get()) || void 0 === ks ? void 0 : ks.kind) && "water" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(OC.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (os = Os.get()) || void 0 === os ? void 0 : os.kind) && "terminal" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(zC, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Es = Os.get()) || void 0 === Es ? void 0 : Es.kind) && "islands" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && VC();
        const hs = oC.getStatus();
        "collider" === (null === (Ps = Os.get()) || void 0 === Ps ? void 0 : Ps.kind) && "collider" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && hs && Ms.send(qC, {
          baf2ColAt: hs.baf2ColAt,
          baf2ColAction: "close"
        });
        const ps = ss => "reactor" === ss || "battery" === ss;
        if (ps(null === (zs = Os.get()) || void 0 === zs ? void 0 : zs.kind) && !ps(null === ss || void 0 === ss ? void 0 : ss.kind)) {
          var xs, Ds, qs;
          const ss = "reactor" === (null === (xs = Os.get()) || void 0 === xs ? void 0 : xs.kind) ? null === (Ds = is.get()) || void 0 === Ds ? void 0 : Ds.status.baf2RxAt : null === (qs = Qs.get()) || void 0 === qs ? void 0 : qs.status.baf2BatAt;
          ss && As(bs(ss, "close"))
        }
        "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ws(), Os.set(ss), null === ss && Vs.release()
      }

      function FC() {
        (0, Oo.o)(), aC(null)
      }
      let BC = new Set,
        bC = !1;
      const cC = {
        onCreate: ss => {
          Ts = ss, Ts.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Cs of XC) {
            const ss = lC[Cs].inputSlots ? DO(Ps) : hO(Cs, Ps, Rs, Ms);
            GC.push((0, Eo.e)(Cs, ss))
          }
          GC.push((0, Oo.S)((0, ks.createElement)(ks.Fragment, null, (0, ks.createElement)(YD, {
            controller: qs
          }), (0, ks.createElement)(yq, {
            store: cs
          }), (0, ks.createElement)(IT, {
            store: pC
          }), (0, ks.createElement)(Xq, {
            store: ns
          }), (0, ks.createElement)(vq, {
            store: vs
          }), (0, ks.createElement)(Gq, {
            store: Vs
          }), (0, ks.createElement)(bq, {
            store: MC
          }), (0, ks.createElement)(Qf, {
            store: ds
          }), (0, ks.createElement)(GH, {
            store: sC
          })), {
            content: (0, ks.createElement)(LD, {
              requests: Ms,
              store: Os,
              power: Rs,
              water: gs,
              reactor: is,
              battery: Qs,
              collider: oC,
              terminal: Ls,
              quests: ns,
              tutorial: ls,
              close: Oo.r,
              leave: () => {
                Vs.dropHeld(), (0, Oo.o)()
              },
              askIslands: () => {
                vC = -1 / 0, uC = Date.now(), Ms.send(kC, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Oo.o)(), zo.c.set({
                  openEverythingMenuName: kt.l.SOCIAL
                })
              },
              showCore: ss => {
                aC({
                  kind: "core",
                  core: ss
                }), Ms.send(Xs, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              aC(null)
            }
          })), GC.push((0, Po.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              aC({
                kind: "quests"
              }), (0, Oo.F)()
            }
          })), GC.push(function(ss, Cs) {
            let ts = null,
              ks = () => {};
            const os = Cs => {
              var os;
              let {
                tutorial: Es,
                tutorialKnown: Ps
              } = Cs;
              (null === (os = ts) || void 0 === os ? void 0 : os.tutorial) === Es && ts.tutorialKnown === Ps || (ts = {
                tutorial: Es,
                tutorialKnown: Ps
              }, ks = (0, Po.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Cp[Es],
                icon: {
                  kind: "icon",
                  name: sp[Es]
                },
                iconOnly: !0,
                disabled: !Ps,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ss.next()
                }
              }))
            };
            os(Cs.get());
            const Es = So.j.subscribe(vo, os);
            return () => {
              So.j.unsubscribe(Es), ks()
            }
          }(ls, ns)), bC = !1, GC.push((0, pE.g)((() => {
            null !== aM && BM(aM)
          }))), GC.push(bM()), GC.push(function() {
            const ss = So.j.subscribe(vo, ro),
              Cs = () => {
                if (io) {
                  const ss = io;
                  io = null, (0, uo.u)(ss)
                }
              },
              ts = So.j.subscribe("toggleMenu", (ss => {
                "inventory" === (null === ss || void 0 === ss ? void 0 : ss.split("|")[0]) && Cs()
              })),
              ks = So.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
                "inventory" === ss && Cs()
              }));
            return () => {
              So.j.unsubscribe(ss), So.j.unsubscribe(ts), So.j.unsubscribe(ks)
            }
          }()), GC.push(function(ss) {
            const Cs = VM(ss),
              ts = So.j.subscribe(vo, (ss => {
                lM.follow(ss, Cs)
              }));
            return () => {
              So.j.unsubscribe(ts), lM.clear()
            }
          }(Ts)), GC.push(function() {
            const ss = document.documentElement,
              Cs = (0, Dq.b)(".InvenBodyRight", [], (() => {
                const Cs = document.querySelector(".InvenBodyRight");
                Cs && ss.style.setProperty("--baf2-backpack-width", `${Cs.offsetWidth}px`)
              }));
            return () => {
              Cs(), ss.style.removeProperty("--baf2-backpack-width")
            }
          }()), GC.push(function() {
            const ss = document.documentElement;
            return ss.classList.add(nM), () => {
              ss.classList.remove(nM)
            }
          }()), GC.push((() => {
            ps.dispose(), hs.dispose()
          })), Hs.start(Ts), GC.push((() => {
            Hs.dispose(), TC.dispose(), Ks.dispose()
          }))
        },
        onClose: () => {
          (0, uo.u)([]), io = null, Wo = new Set, aM = null, (0, uo.s)(new Map), iM.clear();
          for (const ss of GC) ss();
          ns.dispose(), pC.dispose(), vs.dispose(), Vs.dispose(), xC.dispose(), DC.dispose(Ts), ys.dispose(Ts), Ws.dispose(Ts), es.dispose(Ts), CC.dispose(Ts), sC.dispose(), tC.dispose(), Us.dispose(), is.dispose(), Qs.dispose(), ds.dispose(), fC.dispose(), HC.dispose(), MC.dispose(), EC.dispose(Ts), PC.dispose(Ts), oC.dispose(), wC.dispose()
        },
        onAfterRender: (ss, Cs) => {
          var ts, ks, os;
          try {
            Hs.onAfterRender(Cs)
          } catch (hs) {
            console.error("Error drawing BAF2 belt items", hs)
          }
          try {
            TC.onAfterRender(Ts, Es)
          } catch (hs) {
            console.error("Error drawing BAF2 jet flames", hs)
          }
          bC || (bC = !0, Ms.send("baf2ClientReady", null));
          const Ps = Ts.getPositionView(Es);
          qs.onAfterRender(Cs, Ps, Ds), cs.onAfterRender(Cs, Ps, Ds, fs), ps.run(Ds), xC.onAfterRender(Ts, Ps), DC.onAfterRender(Ts, Ps), Ks.onAfterRender(Ts, Ps), ys.onAfterRender(Ts, Ps), Ws.onAfterRender(Ts, Es, Ps), es.onAfterRender(Ts, Es, Ps), CC.onAfterRender(Ts, Es), tC.onAfterRender(Ts, Ps), ns.onPlayerY(Ps[1]), EC.onAfterRender(Ts), PC.onAfterRender(Ts, Es, Ps);
          const zs = Ts.getTargetedBlock();
          pC.onAfterRender(Ts, Es, null !== (ts = null === zs || void 0 === zs ? void 0 : zs.JCs) && void 0 !== ts ? ts : 0, null !== (ks = null === zs || void 0 === zs ? void 0 : zs.position) && void 0 !== ks ? ks : null), wC.onAfterRender(Ts, Cs), Fs.onMining(function(ss, Cs) {
            var ts, ks;
            const os = ss.getMiningBlock();
            if (!os) return null;
            const Es = (0, Gs.e)(ss.getBlockId(os[0], os[1], os[2])),
              Ps = null !== (ts = null === (ks = ss.LEs(Cs)) || void 0 === ks ? void 0 : ks.name) && void 0 !== ts ? ts : null,
              Os = ss.getItemStat(Cs, Es.split("|")[0], "harvestLevel");
            return {
              block: Es,
              x: os[0],
              y: os[1],
              z: os[2],
              hO: Ps,
              level: Os
            }
          }(Ts, Es), Ts.isMining(), performance.now()), "dropMap" === (null === (os = Os.get()) || void 0 === os ? void 0 : os.kind) && ak(Ps[1]) && FC()
        },
        onPlayerChangeBlock: (ss, Cs, ts, ks, os, Ps) => {
          ss === Es && function(ss, Cs, ts, ks, os, Es, Ps) {
            const Os = xM(Es, Ps, ss.isPlayerCrouching(Cs));
            if (null === Os) return;
            if (ss.OM(ts, ks, os, Os), !ss.getClientOption(Cs, "canPickUpItems")) return;
            const zs = mC[Os.split("|")[0]];
            var hs, ps, xs;
            void 0 !== zs && (hs = ss.getInventoryItems(), ps = zs, xs = Qq.f.maxItemStackSize, ss.getInventoryFreeSlotCount(Cs) > 0 || hs.some((ss => null !== ss && ss.name === ps && null !== ss.amount && ss.amount < xs))) && ss.playSound(Cs, (0, KM.f)("pickUp"), .5, 1)
          }(Ts, ss, Cs, ts, ks, os, Ps)
        },
        onPlayerAltAction: (ss, Cs, ts, ks, os) => {
          var Ps, Os;
          if (!Ts.getClientOption(Es, "canPickUpItems")) return;
          const zs = null !== (Ps = null === (Os = Ts.LEs(Es)) || void 0 === Os ? void 0 : Os.name) && void 0 !== Ps ? Ps : null,
            hs = function(ss, Cs) {
              const ts = ss.split("|")[0];
              return us(ts) && Cs !== ek && "Sky Pack" !== Cs ? ts : null
            }(os, zs);
          if (null !== hs) return void(AC.tap(hs, performance.now()) && GM(Ts, Es, hs, ns));
          if (!ck(zs)) return;
          const ps = SC.isNewPress(performance.now()),
            xs = function(ss, Cs, ts) {
              return !ck(Cs) || ts ? null : rk(ss)
            }(os, zs, Ts.isPlayerCrouching(Es));
          null !== xs && ps && Ts.OM(Cs, ts, ks, xs)
        },
        onPlayerAttemptAltAction: (ss, Cs, ts, ks, os) => {
          if (function(ss, Cs, ts, ks, os) {
              "Workbench" === ks.split("|")[0] && ss.getClientOption(ts, "canCraft") && (lM.open("Workbench", os.get(), VM(ss)), Cs.send("baf2WorkbenchOpened", null))
            }(Ts, Ms, Es, os, ns), cM(Ts, Es, os)) return "preventAction";
          as.onAltAction(Ts, Es, os)
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          if ("baf2MachineStatus" === ss) {
            var ts, ks, os, hs, ps, xs, Ds, fs, ws, Xs, As, us, ls, Gs, as, Fs;
            const ss = Cs,
              Es = ss.baf2MachineTaught;
            Ps.set(ss.baf2MachinePos, {
              status: ss.baf2MachineStatus,
              power: null !== (ts = ss.baf2MachinePower) && void 0 !== ts ? ts : null,
              opLeftMs: null !== (ks = ss.baf2MachineOpLeftMs) && void 0 !== ks ? ks : null,
              dug: ss.baf2MachineYield ? {
                item: ss.baf2MachineYield,
                name: Ss([ss.baf2MachineYield])[ss.baf2MachineYield]
              } : null,
              powerCap: null !== (os = ss.baf2MachinePowerCap) && void 0 !== os ? os : null,
              powerRates: null !== (hs = ss.baf2MachinePowerRates) && void 0 !== hs ? hs : null,
              coupled: !0 === ss.baf2MachineCoupled,
              couplerLevel: null !== (ps = ss.baf2MachineCoupler) && void 0 !== ps ? ps : 1,
              taught: Es,
              taughtName: Es ? Ss([Es])[Es] : null,
              tier: null !== (xs = ss.baf2MachineTier) && void 0 !== xs ? xs : null,
              input: null !== (Ds = ss.baf2MachineInput) && void 0 !== Ds ? Ds : null,
              inertCoupler: null !== (fs = ss.baf2MachineInertCoupler) && void 0 !== fs ? fs : null,
              inputShort: null !== (ws = ss.baf2MachineInputShort) && void 0 !== ws ? ws : null,
              field: null !== (Xs = ss.baf2MachineField) && void 0 !== Xs ? Xs : null,
              noSeeds: !0 === ss.baf2MachineNoSeeds,
              fuelFed: !0 === ss.baf2MachineFuelFed,
              fuelFeeds: !0 === ss.baf2MachineFuelFeeds,
              coreFull: !0 === ss.baf2MachineCoreFull,
              waterUnpowered: !0 === ss.baf2MachineWaterUnpowered,
              powerShort: !0 === ss.baf2MachinePowerShort,
              powerWait: !0 === ss.baf2MachinePowerWait,
              reactorPowered: !0 === ss.baf2MachineReactorPowered,
              fuelLeftMs: null !== (As = ss.baf2MachineFuelLeftMs) && void 0 !== As ? As : null,
              burning: null !== (us = ss.baf2MachineBurning) && void 0 !== us ? us : null,
              fuelKeep: null !== (ls = ss.baf2MachineFuelKeep) && void 0 !== ls ? ls : null,
              water: null !== (Gs = ss.baf2MachineWater) && void 0 !== Gs ? Gs : null,
              farm: null !== (as = ss.baf2MachineFarm) && void 0 !== as ? as : null,
              cryo: null !== (Fs = ss.baf2MachineCryo) && void 0 !== Fs ? Fs : null
            })
          } else if ("baf2StationOpen" === ss) {
            const ss = Cs.baf2Station;
            AC.consumeServerOpen(ss, performance.now()) || GM(Ts, Es, ss, ns)
          } else if ("baf2Power" === ss) {
            const ss = Cs;
            Rs.set(ss), ss.baf2PowerOpen && (aC({
              kind: "power"
            }), (0, Oo.F)())
          } else if (ss === OC.s) {
            const ss = Cs;
            gs.set(ss), ss.baf2WaterOpen && (aC({
              kind: "water"
            }), (0, Oo.F)())
          } else if ("baf2RxPlans" === ss) {
            var Bs, bs, Ks;
            const ss = Cs;
            Us.oM(ss);
            const ts = new Set(ss.baf2RxPlanList.map((ss => {
              let [Cs, ts, ks] = ss;
              return `${Cs},${ts},${ks}`
            })));
            ds.retain(ts);
            const ks = null === (Bs = Os.get()) || void 0 === Bs ? void 0 : Bs.kind,
              os = "reactor" === ks ? null === (bs = is.get()) || void 0 === bs ? void 0 : bs.status.baf2RxAt : "battery" === ks ? null === (Ks = Qs.get()) || void 0 === Ks ? void 0 : Ks.status.baf2BatAt : void 0;
            os && BC.has(os.join(",")) && !ts.has(os.join(",")) && FC(), BC = ts
          } else if ("baf2RxStatus" === ss) {
            const ss = Cs;
            is.set(ss), ss.baf2RxOpen && (aC({
              kind: "reactor"
            }), (0, Oo.F)())
          } else if ("baf2BatStatus" === ss) {
            const ss = Cs;
            Qs.set(ss), ss.baf2BatOpen && (aC({
              kind: "battery"
            }), (0, Oo.F)())
          } else if ("baf2RxAlarm" === ss) ds.oM(Cs);
          else if ("baf2Bomb" === ss) sC.oM(Cs, Ts.getPositionView(Es));
          else if ("baf2Fallout" === ss) tC.oM(Cs);
          else if ("baf2ColBeams" === ss) oC.onBeams(Cs);
          else if ("baf2ColStatus" === ss) {
            const ss = Cs;
            var ys, Ws;
            if (oC.onStatus(ss), ss.baf2ColOpen) oC.onOpen(null !== (ys = null === (Ws = Ts.LEs(Es)) || void 0 === Ws ? void 0 : Ws.name) && void 0 !== ys ? ys : null), aC({
              kind: "collider"
            }), (0, Oo.F)()
          } else if ("baf2Terminal" === ss) {
            const ss = Cs;
            var rs;
            if (Ls.apply(ss)) ss.baf2TermReset && (aC({
              kind: "terminal"
            }), (0, Oo.F)());
            else "terminal" === (null === (rs = Os.get()) || void 0 === rs ? void 0 : rs.kind) && (Os.set(null), (0, Oo.o)())
          } else if ("baf2Core" === ss) {
            var Zs;
            const ss = Cs;
            if (zs(!0 === ss.baf2CoreNuclear), function(ss, Cs) {
                return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) && Cs.baf2CoreTier > ss.core.message.baf2CoreTier
              }(Os.get(), ss)) return void(0, Oo.o)();
            if (ss.baf2CoreRefresh && "core" !== (null === (Zs = Os.get()) || void 0 === Zs ? void 0 : Zs.kind)) return;
            aC({
              kind: "core",
              core: yM(ss, Ss)
            }), ss.baf2CoreRefresh || (0, Oo.F)()
          } else if ("baf2WrenchUndo" === ss) {
            const {
              baf2WrenchPos: ss,
              baf2WrenchBlock: ts
            } = Cs;
            Ts.OM(ss[0], ss[1], ss[2], ts)
          } else if ("baf2Toast" === ss) {
            const ss = Cs;
            Is.heard(performance.now(), ss.baf2ToastMs), vs.show(ss)
          } else if ("baf2Area" === ss) Vs.arrive(Cs, null !== Os.get());
          else if ("baf2Quest" === ss) {
            const ss = Cs;
            zs(!0 === ss.baf2QuestNuclear), ns.set(ss, function(ss, Cs) {
              var ts, ks, os, Es, Ps;
              const Os = [];
              for (const [, , ps, , , , , , xs, Ds] of ss.baf2QuestSteps) null !== ps && Os.push(ps), Os.push(...null !== xs && void 0 !== xs ? xs : [], ...null !== Ds && void 0 !== Ds ? Ds : []);
              ss.baf2QuestReward && Os.push(ss.baf2QuestReward);
              const zs = null === (ts = ss.baf2QuestSide) || void 0 === ts ? void 0 : ts[2][2];
              zs && Os.push(zs), Os.push(...null !== (ks = null === (os = ss.baf2QuestSide) || void 0 === os ? void 0 : os[2][8]) && void 0 !== ks ? ks : [], ...null !== (Es = null === (Ps = ss.baf2QuestSide) || void 0 === Ps ? void 0 : Ps[2][9]) && void 0 !== Es ? Es : []);
              for (const [ps] of null !== (hs = ss.baf2QuestAlso) && void 0 !== hs ? hs : []) {
                var hs;
                Os.push(ps)
              }
              return Cs(Os)
            }(ss, Ss)), BM(ss.baf2QuestTier)
          } else if ("baf2Route" === ss) ! function(ss, Cs) {
            let {
              baf2RouteCells: ts,
              baf2RouteInto: ks
            } = Cs;
            0 !== ts.length && ks ? ss.setRouteChevrons({
              cells: ts.map(((ss, Cs) => {
                const [os, , Es] = function(ss, Cs, ts) {
                  const ks = ts + 1 < ss.length ? ss[ts + 1] : Cs;
                  return [ks[0] - ss[ts][0], 0, ks[2] - ss[ts][2]]
                }(ts, ks, Cs);
                return {
                  pos: ss,
                  way: [os, Es]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ss.setRouteChevrons(null)
          }(Ts, Cs);
          else if ("baf2QuestBook" === ss) ns.setBook(Cs);
          else if ("baf2Stalls" === ss) qs.set(Cs.baf2StallCells);
          else if (ss === Ot.p) Hs.onMoves(Cs);
          else if (ss === Ot.k) Hs.onLines(Cs);
          else if ("baf2Labels" === ss) cs.oM(Cs);
          else if ("baf2DropMap" === ss) aC({
            kind: "dropMap",
            dropMap: Cs
          }), (0, Oo.F)();
          else if ("baf2Islands" === ss) {
            var Ys, es;
            const ss = Cs;
            if (Ms.syncIslandEdits(ss.baf2IslandsAnswered), !ss.baf2IslandsOpen && "islands" !== (null === (Ys = Os.get()) || void 0 === Ys ? void 0 : Ys.kind)) return;
            if (ss.baf2IslandsOpen) {
              var Ns, ms;
              const Cs = zo.c.get("openEverythingMenuName"),
                ts = "other" !== (pC = {
                  askedAtMs: uC,
                  reaskedAtMs: nC,
                  nowMs: Date.now(),
                  panel: null !== (Ns = null === (ms = Os.get()) || void 0 === ms ? void 0 : ms.kind) && void 0 !== Ns ? Ns : null,
                  inGameMenu: zo.c.get("openInGameMenuName"),
                  everythingMenu: null === Cs ? null : Cs === kt.l.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ss.baf2IslandsFocusInvite
                }).everythingMenu && (!!pC.focusInvite || "islands" === pC.panel && "clientGame" === pC.inGameMenu || !(pC.nowMs - pC.reaskedAtMs < no.d) && (pC.nowMs - pC.askedAtMs < no.d ? "core" === pC.panel && "clientGame" === pC.inGameMenu && null === pC.everythingMenu : "shop" === pC.everythingMenu || null === pC.inGameMenu));
              if (uC = -1 / 0, nC = -1 / 0, !ts) return void VC()
            }
            const ts = (EC = ss.baf2IslandsOpen, PC = "islands" === (null === (es = Os.get()) || void 0 === es ? void 0 : es.kind), zC = vC, hC = Date.now(), EC && !PC && hC - zC < no.d);
            aC({
              kind: "islands",
              islands: ss,
              arrivedAtMs: Date.now(),
              backToCore: ph(Os.get())
            }), ts && (vC = -1 / 0, nC = Date.now(), Ms.send(kC, {
              baf2IslandsAction: "open"
            })), ss.baf2IslandsOpen && ("clientGame" !== zo.c.get("openInGameMenuName") && (0, ho.e)(), (0, Oo.F)())
          } else if ("baf2CoopTransfer" === ss) {
            var CC;
            const ss = Cs;
            ss.baf2TransferOn ? (aC({
              kind: "transfer",
              transfer: ss,
              arrivedAtMs: Date.now()
            }), (0, Oo.F)()) : "transfer" === (null === (CC = Os.get()) || void 0 === CC ? void 0 : CC.kind) && (0, Oo.o)()
          } else "baf2IslandLeft" === ss ? (Vs.dropHeld(), null !== Os.get() && FC(), "inventory" === zo.c.get("openInGameMenuName") && (0, ho.e)()) : "baf2Arc" === ss ? fC.oM(Ts, Cs) : "baf2Blade" === ss ? HC.onBlade(Ts, Cs) : "baf2JetFlame" === ss ? TC.oM(Ts, Cs) : "baf2GearPower" === ss && MC.oM(Cs);
          var EC, PC, zC, hC, pC
        }
      };
      return cC
    }
  },
  41617: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      h: () => Os
    });
    var ks = ts(404),
      os = ts(36541),
      Es = ts(5215);

    function Ps(ss) {
      const Cs = (0, Es.b)(ss);
      return (0, ks.qc)(ss, void 0 === Cs ? void 0 : (0, os.displayNameOf)(Cs))
    }

    function Os(ss, Cs) {
      return ss(Ps(Cs))
    }
  },
  41650: (ss, Cs, ts) => {
    function ks(ss, Cs, ts) {
      const ks = new Set,
        os = new ResizeObserver(ts),
        Es = () => {
          const Cs = new Set(document.querySelectorAll(ss));
          let Es = !1;
          for (const ss of ks) Cs.has(ss) || (os.unobserve(ss), ks.delete(ss), Es = !0);
          for (const ss of Cs) ks.has(ss) || (os.observe(ss), Ps.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), ks.add(ss));
          Es && ts()
        },
        Ps = new MutationObserver((Cs => {
          Cs.some((ss => "attributes" === ss.type)) && ts(), Cs.some((Cs => function(ss, Cs, ts) {
            if ("childList" !== ss.type) return !1;
            for (const ks of ss.addedNodes)
              if (ks instanceof Element && (ks.matches(Cs) || ks.querySelector(Cs))) return !0;
            for (const ks of ss.removedNodes)
              if (ks instanceof Element)
                for (const ss of ts)
                  if (ks.contains(ss)) return !0;
            return !1
          }(Cs, ss, ks))) && Es()
        }));
      Ps.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Os of Cs) os.observe(Os);
      return window.addEventListener("resize", ts), Es(), ts(), () => {
        os.disconnect(), Ps.disconnect(), window.removeEventListener("resize", ts)
      }
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  41635: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os
    });
    var ks = ts(41629);
    const os = 5,
      Es = [0, 0, 0],
      Ps = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Os(ss, Cs, ts, Os, zs, hs) {
      let [ps, xs, Ds] = Os;
      const qs = (ps + .5 - ts[0]) ** 2 + (xs - ts[1]) ** 2 + (Ds + .5 - ts[2]) ** 2;
      let fs = null;
      qs <= hs ** 2 && (Es[0] = ps + .5, Es[1] = xs + zs, Es[2] = Ds + .5, fs = Cs.projectWorldPosToViewport(Es));
      const Hs = null !== fs && fs.x > -os && fs.x < 100 + os && fs.y > -os && fs.y < 100 + os;
      return (0, ks.f)(ss, !Hs), Hs ? (Ps.x = fs.x, Ps.y = fs.y, Ps.distSq = qs, Ps) : null
    }
  },
  41621: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      f: () => Os,
      g: () => Ps
    });
    var ks = ts(1186);
    const os = "(max-height: 420px), (max-width: 650px)";

    function Es() {
      return (0, ks.b)(os)
    }

    function Ps(ss) {
      return (0, ks.d)(os, ss)
    }

    function Os() {
      return (0, ks.c)(os)
    }
  },
  41629: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss) {
      let Cs = ks.get(ss);
      return Cs || (Cs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, ks.set(ss, Cs)), Cs
    }

    function Es(ss, Cs) {
      const ts = os(ss);
      ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
    }

    function Ps(ss, Cs, ts) {
      const ks = os(ss);
      ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);