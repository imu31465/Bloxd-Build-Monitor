export const id = 314;
export const ids = [314];
export const modules = {
  42505: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Es,
      g: () => Ks,
      k: () => os,
      n: () => Us,
      o: () => Ps,
      r: () => Zs
    });
    const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ns = [0, 1, 2, 0, 2, 3],
      cs = [4, 5];

    function Es(ss, ws, Gs, us, ns) {
      for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
    }

    function Ks(ss, ws, Gs, us) {
      for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
    }

    function bs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 3; cs++) {
        const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
        for (const os of [-1, 1])
          for (const Zs of [-1, 1]) {
            const Us = [Gs[0], Gs[1], Gs[2]];
            Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
            const Ps = [ns, ns, ns];
            Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
          }
      }
    }

    function os(ss, ws, Gs, cs, Es) {
      for (let Ks = 0; Ks < 6; Ks++)
        for (const bs of [0, 1]) {
          const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
          for (const [ws, ns] of [
              [bs, Zs],
              [os, Zs],
              [os, Us],
              [bs, Us]
            ])
            for (let bs = 0; bs < 3; bs++) {
              const os = us[3 * (4 * Ks + ws) + bs],
                Zs = us[3 * (4 * Ks + ns) + bs];
              ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
            }
          for (const ss of ns) ws.push(Ps + ss)
        }
    }

    function Zs(ss, ws, Gs) {
      const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
        ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
        cs = [];
      for (let Es = 0; Es < 3; Es++) {
        const Ks = (Es + 1) % 3,
          bs = (Es + 2) % 3;
        for (const os of [ss[Ks], ws[Ks]])
          for (const Zs of [ss[bs], ws[bs]]) {
            const ss = [0, 0, 0],
              ws = [Gs, Gs, Gs];
            ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
          }
      }
      return cs
    }

    function Us(ss, ws, Gs) {
      const us = ws[0][0],
        ns = [],
        cs = [];
      for (const [Es, bs] of ws) Ks(ns, cs, [Es[0] - us[0], Es[1] - us[1], Es[2] - us[2]], bs);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function Ps(ss, ws, Gs, us) {
      const ns = [],
        cs = [];
      for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function xs(ss, ws, Gs, cs, Es) {
      let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
      const xs = ss.length / 3;
      for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
      for (const us of ns) ws.push(xs + us)
    }
  },
  42447: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Lk
    });
    var us = Gs(67);
    const ns = [{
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
      cs = 10;
    let Es = !0;

    function Ks() {
      return Es
    }

    function bs(ss) {
      Es = ss
    }
    const os = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Zs() {
      return Es ? ns.length : cs
    }

    function Us(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = ns[ss - 1]) || void 0 === Gs ? void 0 : Gs.reactorTier) && void 0 !== ws ? ws : 0
    }

    function Ps(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Us(ss) > 0;
      return Gs && !Es ? "hidden" : ss <= ws ? "open" : Gs ? ws < 5 ? "hidden" : ws < cs ? "teaser" : "locked" : "locked"
    }

    function xs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: us,
        n: ns
      } = Qs(ss);
      return {
        key: ws[us],
        params: {
          [us]: Gs ? String(ns) : ns
        }
      }
    }
    const qs = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function ks(ss, ws) {
      return Us(ss) > 0 && ws < cs
    }

    function Qs(ss) {
      const ws = Us(ss);
      if (ws > 0) return {
        kind: "atomic",
        n: ws,
        short: `A${ws}`
      };
      const Gs = function(ss) {
        return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
      }(ss);
      return Gs > 0 ? {
        kind: "stage",
        n: Gs,
        short: `S${Gs}`
      } : {
        kind: "tier",
        n: ss,
        short: String(ss)
      }
    }

    function Ms(ss) {
      return ns[Math.max(1, Math.min(ss, ns.length)) - 1]
    }

    function ls(ss, ws) {
      return ss < ws ? function(ss) {
        var ws;
        return null !== (ws = ns[ss]) && void 0 !== ws ? ws : null
      }(ss) : null
    }
    const Cs = "baf2CoreRequest";

    function ms(ss) {
      var ws;
      return null !== (ws = ss.baf2CoreOpen) && void 0 !== ws ? ws : cs
    }
    const gs = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function rs(ss) {
      return gs.includes(ss)
    }
    const Ds = (ss, ws) => ws.map((ws => [ws, [ss]])),
      ys = Object.fromEntries([...Ds("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ds("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ds("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Ds("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Ds("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Ds("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Ds("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Ds("Parts Bench", ["Focus Lens"]), ...Ds("Machine Bench", ["Laser", "Collider"]), ...Ds("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Ds("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Ds("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Ds("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Ds("Tool Bench", ["Mob Cage"]), ...Ds("Tool Bench", ["Pocket Terminal"]), ...Ds("Tool Bench", ["Comet Beacon"]), ...Ds("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Fs(ss) {
      var ws;
      return null !== (ws = ys[ss]) && void 0 !== ws ? ws : ["Workbench"]
    }

    function zs(ss) {
      return Fs(ss)[0]
    }
    ns.slice(1).map(((ss, ws) => `Core Tier ${ws+2}`));
    var Os = Gs(11861);
    const Is = ["on", "hud", "off"];

    function es(ss) {
      return "on" === ss
    }
    const Bs = "baf2RxRequest";

    function Hs(ss, ws) {
      for (var Gs = arguments.length, us = new Array(Gs > 2 ? Gs - 2 : 0), ns = 2; ns < Gs; ns++) us[ns - 2] = arguments[ns];
      return {
        baf2RxAt: [ss[0], ss[1], ss[2]],
        baf2RxVerb: ws,
        baf2RxArgs: us
      }
    }
    const Ts = 2,
      hs = 4,
      Ss = 8,
      ts = 16,
      Rs = 32,
      Ws = 64,
      Vs = 128,
      Ls = 256,
      ps = 512;
    var vs = Gs(418);
    const Ys = "Mob Farm",
      as = {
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
      fs = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ns = {
        1: 20,
        2: 60,
        3: 120
      },
      Xs = "Caged ",
      As = " Spawner Block";

    function ds(ss) {
      return `lifeform:${(0,vs.Oe)(ss)}`
    }

    function is(ss) {
      if (!ss) return null;
      if (ss.startsWith(Xs)) {
        const ws = ss.slice(6);
        return fs.includes(ws) ? ws : null
      }
      if (ss.endsWith(As)) {
        const ws = ss.slice(0, -14);
        return void 0 !== as[ws] ? ws : null
      }
      return null
    }

    function sw(ss) {
      return !0 === ss.mobFarm
    }

    function ww(ss, ws) {
      return Ns[as[ws]] * ss.opMs / 1e3
    }
    const Gw = new Map;
    const uw = "baf2IslandsRequest",
      nw = "baf2CoopRequest";

    function Ew(ss) {
      const ws = ns.findIndex((ws => ws.unlocks.includes(ss)));
      return ws < 0 ? 1 : ws + 1
    }

    function Jw(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    var Kw = Gs(42391);
    const jw = "baf2TerminalRequest";

    function bw(ss, ws) {
      const Gs = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : ws;
      return Math.min(ws, Gs)
    }
    const ow = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Zw(ss) {
      return [0, 1, 2, 3].map((ws => 0 !== (ss & 1 << ws)))
    }

    function Uw(ss) {
      const ws = [];
      for (let Gs = 8; Gs + 2 < ss.length; Gs += 3) ws.push([ss[Gs], ss[Gs + 1], ss[Gs + 2]]);
      return {
        focus: [ss[0], ss[1], ss[2]],
        lasers: Zw(ss[3]),
        open: Zw(ss[4]),
        live: Zw(ss[5]),
        on: 1 === ss[6],
        state: ow[ss[7]],
        blockers: ws
      }
    }
    const Pw = "baf2ColRequest",
      xw = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      qw = [{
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
    const kw = "Biomass",
      Qw = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Mw(ss) {
      return {
        input: kw,
        inputAmount: 1,
        output: ss,
        outputAmount: 1
      }
    }
    const lw = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Cw = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      mw = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      gw = function(ss, ws) {
        return {
          input: ss,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ws,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      rw = function(ss, ws) {
        return {
          ...gw(ss, ws, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Dw = Cw.map((ss => rw(ss, "Biomass", 2))),
      yw = {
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
          recipes: [gw("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), gw("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), gw("Raw Gold", "Gold Grit", 2), gw("Messy Stone", "Sand"), gw("Gravel", "Sand"), gw("Raw Voltite", "Voltite Dust", 2), gw("Moonstone", "Moonstone Dust", 4), gw("Wheat Seeds", "Fertiliser"), gw("Raw Uranium", "Uranium Grit", 2), rw("Mossy Messy Stone", "Sand"), ...Dw],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [gw("Iron Grit", "Iron Bar"), gw("Copper Grit", "Copper Bar"), gw("Gold Grit", "Gold Bar"), gw("Raw Iron", "Iron Bar"), gw("Raw Copper", "Copper Bar"), gw("Raw Gold", "Gold Bar"), gw("Sand", "Glass"), gw("Messy Stone", "Stone"), ...vs.kd.map((ss => gw(ss, "Charcoal", 1, 4))), gw("Wheat", "Bread", 1, 2), ...Cw.map(((ss, ws) => rw(ss, mw[ws])))],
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
          recipes: [gw("Iron Bar", "Iron Plate"), gw("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [gw("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [gw("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [gw("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), gw("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), gw("Raw Gold", "Gold Grit", 3), gw("Raw Voltite", "Voltite Dust", 3), gw("Messy Stone", "Sand", 2), gw("Gravel", "Sand", 2), gw("Moonstone", "Moonstone Dust", 6), gw("Raw Uranium", "Uranium Grit", 3), rw("Mossy Messy Stone", "Sand", 2), ...Dw],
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
          table: xw
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [gw("Coal", "Diamond", 1, 24), gw("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Kw.g
      },
      Fw = {
        Crusher: [gw("Spent Pellet", "Glow Dust"), gw("Wheat Seeds", "Biomass"), gw("Wheat", "Biomass"), gw("Dead Bush", "Biomass"), gw("Dusk Moss", "Biomass"), gw("Rotten Flesh", "Biomass"), gw("Bone", "Biomass", 2)],
        "Shatter Mill": [gw("Spent Pellet", "Glow Dust"), gw("Wheat Seeds", "Biomass"), gw("Wheat", "Biomass"), gw("Dead Bush", "Biomass"), gw("Dusk Moss", "Biomass"), gw("Rotten Flesh", "Biomass"), gw("Bone", "Biomass", 2), ...vs.kd.map((ss => gw(ss, "Biomass")))],
        Smelter: [gw("Biomass", "Fertiliser", 2)],
        Press: [gw("Coal", "Graphite", 1, 4)]
      },
      zw = "Power Coupler",
      Ow = "Advanced Coupler",
      Iw = "Nova Coupler",
      ew = [{
        item: zw,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Ow,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Iw,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Bw = new Map;

    function Hw(ss) {
      var ws, Gs;
      return null !== (ws = null !== (Gs = ss.fuelSlot) && void 0 !== Gs ? Gs : ss.couplerSlot) && void 0 !== ws ? ws : null
    }

    function Tw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ss.couplable) throw new Error(`${ss.kind} takes no Power Coupler`);
      let Gs = Bw.get(ss);
      Gs || (Gs = [], Bw.set(ss, Gs));
      let us = Gs[ws];
      if (!us) {
        var ns;
        const {
          divisor: cs,
          powerPerS: Es
        } = ew[ws - 1], Ks = ss.opMs / cs, bs = void 0 !== ss.fluidMade || void 0 !== ss.cryoMade ? ss.powerPerOp : Es * Ks / 1e3;
        us = {
          ...ss,
          fuelSlot: null,
          couplerSlot: null !== (ns = Hw(ss)) && void 0 !== ns ? ns : void 0,
          opMs: Ks,
          powerPerOp: bs,
          coupled: !0
        }, ws > 1 && (us = {
          ...us,
          couplerLevel: ws
        }), Gs[ws] = us
      }
      return us
    }
    const hw = new Map;
    const Sw = new Map;

    function tw(ss, ws) {
      if (null === ws || (Gs = ws, !Qw.includes(Gs))) return ss;
      var Gs;
      let us = Sw.get(ws);
      return us || (us = {
        ...ss,
        recipes: [Mw(ws)]
      }, Sw.set(ws, us)), us
    }

    function Rw(ss) {
      return !0 === ss.synth
    }
    const Ww = (ss, ws, Gs, us) => ({
        output: ss,
        outputAmount: ws,
        tier: Gs,
        inputs: us.map((ss => {
          let [ws, Gs] = ss;
          return {
            item: ws,
            amount: Gs
          }
        }))
      }),
      Vw = Object.fromEntries([Ww("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Ww("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Ww("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Ww("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Ww("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Ww("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Ww("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Ww("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Ww("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Ww("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Ww("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Ww("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Ww("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Ww("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Ww("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Ww("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Ww("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Ww("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Ww("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Ww("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Ww("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Ww("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Ww("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Ww("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Ww("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Ww("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Ww("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Ww("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Ww("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Ww("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ss => [ss.output, ss]))),
      Lw = new Map;

    function pw(ss, ws) {
      let Gs = yw[ss];
      if (ws.atomic && (Gs = function(ss) {
          const ws = Fw[ss.kind];
          if (!ws) return ss;
          let Gs = hw.get(ss.kind);
          if (!Gs) {
            const us = new Set(ws.map((ss => ss.input))),
              ns = ss.recipes.filter((ss => !us.has(ss.input)));
            Gs = {
              ...ss,
              recipes: [...ns, ...ws]
            }, hw.set(ss.kind, Gs)
          }
          return Gs
        }(Gs)), Gs.synth) return tw(Gs, ws.taught);
      if (ws.coupled && Gs.couplable) return Tw(Gs, ws.level);
      const us = Gs.inputSlots && null !== ws.taught ? Vw[ws.taught] : void 0;
      if (!us) return Gs;
      const ns = `${ss}|${us.output}`;
      let cs = Lw.get(ns);
      return cs || (cs = {
        ...Gs,
        bench: us
      }, Lw.set(ns, cs)), cs
    }
    const vw = ["Diamond", "Moonstone"];

    function Yw(ss) {
      return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !vw.includes(ss))))
    }
    const aw = Object.values(yw).flatMap((ss => ss.recipes));
    Yw(aw.filter((ss => !0 !== ss.nuclear))), Yw([...aw.filter((ss => !0 === ss.nuclear)), ...Object.values(Fw).flat()]);

    function fw(ss) {
      return null === ss.inputSlot && void 0 === ss.inputSlots && void 0 === ss.powerMade && void 0 === ss.fluidMade && !ss.treeCutter && void 0 === ss.table
    }

    function Nw(ss) {
      return !0 === ss.treeCutter
    }
    const Xw = ["Voltite Cell"];

    function Aw(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = ss.fuels) || void 0 === Gs ? void 0 : Gs.some((ss => Xw.includes(ss)))) && void 0 !== ws && ws
    }
    const dw = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(vs.kd.map((ss => [ss, 8e3]))),
        ...Object.fromEntries(vs.Sd.map((ss => [ss, 2e3]))),
        "Voltite Cell": 12e4
      },
      iw = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      sG = {
        "Uranium Deposit": 4e3
      };

    function wG(ss) {
      var ws;
      return null !== (ws = Object.keys(iw).find((ws => iw[ws] === ss))) && void 0 !== ws ? ws : null
    }

    function GG(ss) {
      return lw.includes(ss)
    }

    function uG(ss) {
      return !0 !== ss.nuclear || Ks()
    }
    var nG = Gs(405);
    var cG = Gs(11944),
      EG = Gs(11870),
      JG = Gs(11953),
      KG = Gs(11940);
    const jG = "Reactor Controller",
      bG = "Reactor Port",
      oG = "Battery Cell",
      ZG = ["fuel", "water", "waste"],
      UG = {
        fuel: bG,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      PG = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      xG = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      qG = "Reactor Frame",
      kG = "Reactor Glass",
      QG = {
        edge: [qG],
        cap: [kG, bG],
        wall: [kG, bG],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [jG]
      },
      MG = {
        edge: [oG],
        cap: [oG],
        wall: [oG],
        inside: [oG],
        ctrl: [oG]
      },
      lG = ["edge", "cap", "wall", "inside"],
      CG = ["Reactor Slag"];

    function mG(ss) {
      return CG.includes(gG(ss))
    }

    function gG(ss) {
      const ws = ss.indexOf("|");
      return ws < 0 ? ss : ss.slice(0, ws)
    }

    function rG(ss) {
      return gG(ss) === jG ? "reactor" : null
    }

    function DG(ss) {
      return gG(ss) !== bG ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
    }

    function yG(ss) {
      const ws = DG(ss);
      return null === ws ? null : OG(UG[ZG[(ZG.indexOf(ws) + 1) % ZG.length]], function(ss) {
        return ss.includes(FG)
      }(ss))
    }
    const FG = "|meta|rot1|Formed",
      zG = new Set([qG, kG, bG]);

    function OG(ss, ws) {
      var Gs;
      const us = gG(ss);
      if (!zG.has(us)) return ss;
      if (us !== bG) return ws ? us + FG : us;
      const ns = null !== (Gs = DG(ss)) && void 0 !== Gs ? Gs : "fuel";
      return ws ? "fuel" === ns ? us + FG : `${us}${FG}|${"water"===ns?"Water":"Waste"}` : UG[ns]
    }

    function IG(ss, ws) {
      const Gs = XG(ss, ws);
      if ("Air" === Gs) return !1;
      const us = "reactor" === ss ? QG : MG;
      return lG.some((ss => us[ss].includes(Gs))) || "reactor" === ss && CG.includes(Gs)
    }

    function eG(ss) {
      return xG[ss]
    }

    function BG(ss) {
      var ws;
      return null !== (ws = PG[ss]) && void 0 !== ws ? ws : PG[1]
    }

    function HG(ss) {
      const [ws, , Gs] = BG(ss);
      return [Gs, 0, -ws]
    }

    function TG(ss, ws, Gs, us, ns, cs) {
      return {
        ctrl: [ss[0], ss[1], ss[2]],
        rot: PG[ws] ? ws : 1,
        w: Gs,
        h: us,
        d: ns,
        cu: cs[0],
        cv: cs[1]
      }
    }

    function hG(ss, ws) {
      return "reactor" === ss ? [Math.floor((ws - 1) / 2), 0] : [0, 0]
    }

    function SG(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
      if (Gs === ss.w && us === ss.h && ns === ss.d && cs === ss.rot) return ss;
      const [Es] = hG(ws, ss.w);
      if (ss.cu === Es && ss.cv <= 1) return TG(ss.ctrl, cs, Gs, us, ns, hG(ws, Gs));
      const Ks = (ss, ws) => Math.max(1, Math.min(ws, ss));
      return TG(ss.ctrl, cs, Gs, us, ns, [Ks(ss.cu, Gs - 2), 0 === ss.cv ? 0 : Ks(ss.cv, us - 2)])
    }
    const tG = 11,
      RG = 2 * tG + 1;
    new Uint8Array(RG * RG * RG);

    function WG(ss) {
      return ss.w * ss.h * ss.d
    }

    function VG(ss) {
      const ws = HG(ss.rot);
      return [ss.ctrl[0] - ws[0] * ss.cu, ss.ctrl[1] - ss.cv, ss.ctrl[2] - ws[2] * ss.cu]
    }

    function LG(ss) {
      return ss.cv * ss.d * ss.w + ss.cu
    }

    function pG(ss, ws) {
      const Gs = ws % ss.w,
        us = Math.floor(ws / ss.w) % ss.d;
      return [Gs, Math.floor(ws / (ss.w * ss.d)), us]
    }

    function vG(ss, ws) {
      const [Gs, us, ns] = pG(ss, ws), cs = VG(ss), Es = BG(ss.rot), Ks = HG(ss.rot);
      return [cs[0] + Ks[0] * Gs - Es[0] * ns, cs[1] + us, cs[2] + Ks[2] * Gs - Es[2] * ns]
    }

    function YG(ss, ws) {
      const Gs = VG(ss),
        us = BG(ss.rot),
        ns = HG(ss.rot),
        cs = ws[0] - Gs[0],
        Es = ws[2] - Gs[2],
        Ks = cs * ns[0] + Es * ns[2],
        bs = -(cs * us[0] + Es * us[2]),
        os = ws[1] - Gs[1];
      return Ks < 0 || Ks >= ss.w || os < 0 || os >= ss.h || bs < 0 || bs >= ss.d ? -1 : (os * ss.d + bs) * ss.w + Ks
    }

    function aG(ss, ws) {
      if (ws === LG(ss)) return "ctrl";
      const [Gs, us, ns] = pG(ss, ws), cs = 0 === us || us === ss.h - 1, Es = Number(0 === Gs || Gs === ss.w - 1) + Number(cs) + Number(0 === ns || ns === ss.d - 1);
      return Es >= 2 ? "edge" : 1 === Es ? cs ? "cap" : "wall" : "inside"
    }

    function fG(ss, ws) {
      const [Gs, us, ns] = pG(ss, ws);
      return 0 === Gs || Gs === ss.w - 1 || 0 === us || us === ss.h - 1 || 0 === ns || ns === ss.d - 1 ? -1 : ((us - 1) * (ss.d - 2) + (ns - 1)) * (ss.w - 2) + (Gs - 1)
    }

    function NG(ss, ws) {
      const Gs = ss.w - 2,
        us = ss.d - 2,
        ns = ws % Gs + 1,
        cs = Math.floor(ws / Gs) % us + 1;
      return ((Math.floor(ws / (Gs * us)) + 1) * ss.d + cs) * ss.w + ns
    }

    function XG(ss, ws) {
      const Gs = gG(ws);
      return "reactor" === ss && Gs === jG ? qG : Gs
    }

    function AG(ss, ws, Gs) {
      const us = "ctrl" === ws ? gG(Gs) : XG(ss, Gs);
      return ("reactor" === ss ? QG : MG)[ws].includes(us) ? "ok" : "Air" === us ? "missing" : IG(ss, Gs) ? "wrong" : "blocked"
    }

    function dG(ss, ws) {
      return "battery" === ss ? oG : "inside" === ws ? null : function(ss, ws) {
        if ("inside" === ws || "ctrl" === ws || "battery" === ss) return null;
        return "edge" === ws ? qG : kG
      }(ss, ws)
    }
    const iG = {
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
      su = "Collider",
      wu = "Laser",
      Gu = "Star Alloy",
      uu = "Glow Dust",
      nu = [su, "_Collider Focus"];

    function cu(ss) {
      return nu.indexOf(gG(ss))
    }

    function Eu(ss) {
      return gG(ss) === wu
    }

    function Ju(ss) {
      return [
        [ss[0], ss[1], ss[2]],
        [ss[0], ss[1] + 1, ss[2]]
      ]
    }
    const Ku = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ju(ss, ws, Gs) {
      const us = Ku[ws];
      return [ss[0] + us[0] * Gs, ss[1], ss[2] + us[2] * Gs]
    }

    function bu(ss, ws) {
      if (ws[1] !== ss[1]) return null;
      const Gs = ws[0] - ss[0],
        us = ws[2] - ss[2];
      if (0 !== Gs === (0 !== us)) return null;
      const ns = Math.abs(Gs + us);
      if (ns > iG.LASER_D) return null;
      return {
        dir: us < 0 ? 0 : Gs > 0 ? 1 : us > 0 ? 2 : 3,
        YE: ns
      }
    }

    function ou(ss, ws, Gs) {
      const us = ws => Math.abs(ss[0] - ws[0]) <= 1 && Math.abs(ss[1] - ws[1]) <= 1;
      return us(ws) || us(Gs)
    }

    function Zu(ss, ws) {
      return function(ss, ws, Gs, us) {
        return [0, 1, 2, 3].map((ns => {
          for (let cs = 1; cs <= iG.LASER_D; cs++) {
            const Es = ju(ss, ns, cs);
            if (ou([Es[0], Es[2]], ws, Gs) || !us(Es)) return !1
          }
          return !0
        }))
      }(Ju(ss)[1], ws.spawnXZ, ws.coreXZ, (ss => ss[1] >= cG.s && ss[1] < cG.s + cG.v && ss[0] >= ws.minXZ[0] && ss[0] <= ws.maxXZ[0] && ss[2] >= ws.minXZ[1] && ss[2] <= ws.maxXZ[1]))
    }
    const Uu = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Pu(ss) {
      return Math.max(48 + 16 * ss, Ms(ss).machineAllowance)
    }
    const xu = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function qu(ss) {
      const ws = ss.split("|")[0];
      return xu.includes(ws) ? "Solar Panel" : ws === JG.c ? "Fluid Pipe" : cu(ws) >= 0 ? "Collider" : (Gs = ws, Uu.includes(Gs) ? ws : null);
      var Gs
    }
    const ku = "buildAFactory2Game:solarPanelDescription";
    const Qu = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Mu(ss, ws) {
      var Gs;
      return null !== (Gs = Qu.find((Gs => {
        var us;
        return (null !== (us = ss.level(Gs)) && void 0 !== us ? us : 0) >= ws
      }))) && void 0 !== Gs ? Gs : null
    }
    const lu = "buildAFactory2Game:";
    let Cu = null;
    const mu = {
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
      gu = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ru = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Du = {
        "Loot Chest": `${lu}lookRuinChestName`
      };

    function yu(ss, ws) {
      var Gs, us, ns;
      let cs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ws;
      if ("Solar Panel" === qu(ws)) return {
        name: (0, vs.We)(ss.displayName("Solar Panel")),
        detail: ku,
        detailItem: null
      };
      const Es = ws.endsWith(" Ore"),
        bs = (Cu ??= new Set([...Object.keys((0, EG.i)()), ...Object.keys((0, JG.u)())].map((ss => ss.split("|")[0]))), Cu).has(ws),
        os = Es || bs ? null : function(ss) {
          var ws;
          return ss.endsWith(" Log") && !ss.startsWith("Barkless ") ? "lookLog" : ss.endsWith(" Sapling") ? "lookSapling" : ss.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ws = mu[ss]) && void 0 !== ws ? ws : null
        }(ws);
      if (!ss.isBlock(ws) || !Es && !bs && null === os) return null;
      const Zs = null !== (Gs = Du[ws]) && void 0 !== Gs ? Gs : (0, vs.cc)(ws, null !== (us = ss.displayName(cs)) && void 0 !== us ? us : ss.displayName(ws));
      if (null !== os) return {
        name: Zs,
        detail: `${lu}${os}`,
        detailItem: null
      };
      const Us = null !== (ns = gu[ws]) && void 0 !== ns ? ns : Ks() ? ru[ws] : void 0;
      if (bs && void 0 !== Us) return {
        name: Zs,
        detail: `${lu}${Us}`,
        detailItem: null
      };
      const Ps = iw[ws];
      if (void 0 !== Ps) return {
        name: Zs,
        detail: `${lu}lookDeposit`,
        detailItem: (0, vs.cc)(Ps, ss.displayName(Ps))
      };
      const xs = ss.harvestLevel(ws);
      if (Es && "rock" === ss.harvestType(ws) && 0 !== xs) {
        const ws = Mu(ss, null !== xs && void 0 !== xs ? xs : 0);
        if (ws === Qu[0]) return {
          name: Zs,
          detail: `${lu}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ws) return {
          name: Zs,
          detail: `${lu}lookPickaxe`,
          detailItem: (0, vs.cc)(ws, ss.displayName(ws))
        }
      }
      return {
        name: Zs,
        detail: (0, vs.We)(ss.description(ws)),
        detailItem: null
      }
    }

    function Fu(ss) {
      return ss < cG.s - 24
    }
    const zu = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Ou = "Wrench",
      Iu = "Nova Wrench";

    function eu(ss) {
      return ss === Ou || ss === Iu
    }
    const Bu = [...cG.O, "Belt Lift", "Belt Drop"];
    const Hu = ["Belt Lift", "Belt Drop"],
      Tu = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function hu(ss) {
      return ss.split("|")[0]
    }

    function Su(ss) {
      const ws = /\|rot(\d)/.exec(ss);
      return ws ? Number(ws[1]) : 1
    }

    function tu(ss) {
      return ss % 4 + 1
    }

    function Ru(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ws && "" === Gs ? ss : `${ss}|meta|rot${ws}${Gs}`
    }

    function Wu(ss) {
      return hu(ss) === cG.D ? (0, cG.Y)(ss) ? "gateRight" : "gateLeft" : (0, cG.bb)(ss)
    }

    function Vu(ss) {
      const ws = hu(ss),
        Gs = Su(ss);
      if (cG.O.includes(ws)) return (0, cG.R)(ws, tu(Gs), null);
      if (ws === cG.l) return (0, cG.hb)(tu(Gs), (0, cG.Z)(ss));
      if (ws === cG.E) {
        const us = Tu[(0, cG.bb)(ss)];
        return null === us ? Ru(ws, tu(Gs)) : Ru(ws, Gs, cG.G[us])
      }
      return ws === cG.D ? (0, cG.Y)(ss) ? Ru(ws, tu(Gs)) : Ru(ws, Gs, cG.q) : KG.c.includes(ws) && !Hu.includes(ws) || GG(ws) ? Ru(ws, tu(Gs)) : null
    }

    function Lu(ss) {
      return KG.c.includes(ss) || GG(ss) || null !== qu(ss)
    }

    function pu(ss) {
      return "Solar Panel" === qu(ss)
    }
    const vu = "buildAFactory2Game:",
      Yu = {
        leftFront: `${vu}lookSplitDetail_leftFront`,
        frontRight: `${vu}lookSplitDetail_frontRight`,
        gateRight: `${vu}lookGateDetail_gateRight`
      };

    function au(ss, ws) {
      var Gs;
      let us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ns = Wu(ss),
        cs = null === ns ? null : `${vu}${ns.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${ns}`,
        Es = null === ns ? null : null !== (Gs = Yu[ns]) && void 0 !== Gs ? Gs : null;
      if (eu(ws) && us) {
        const Gs = hu(ss);
        return ws === Iu && Ks() && function(ss) {
          return Bu.includes(hu(ss))
        }(ss) ? {
          mode: cs,
          detail: Es,
          next: `${vu}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: cs,
          detail: Es,
          next: Lu(Gs) && !pu(Gs) ? `${vu}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const bs = eu(ws) ? Vu(ss) : null;
      if (null === bs) return {
        mode: cs,
        detail: Es,
        next: null,
        nextState: null
      };
      const os = Wu(bs);
      return null === os || Su(bs) !== Su(ss) ? {
        mode: cs,
        detail: Es,
        next: `${vu}lookWrenchTurn`,
        nextState: null
      } : {
        mode: cs,
        detail: Es,
        next: `${vu}lookWrenchNext`,
        nextState: `${vu}lookWrenchState_${os}`
      }
    }
    const fu = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Nu = "Arc Caster",
      Xu = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Au = (Object.values(Xu), "Jet Chestplate"),
      du = "Nova Jet Chestplate",
      iu = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      sn = Object.values(iu);

    function wn(ss, ws, Gs) {
      return Math.min(function(ss) {
        return Ks() && Us(ss) >= 5 ? 20 : 10
      }(Gs), Math.floor(function(ss, ws) {
        return Math.max(0, ss) + (Ks() ? Math.max(0, ws) : 0)
      }(ss, ws) / 5))
    }

    function Gn(ss, ws, Gs) {
      const us = wn(ws, Gs, ss),
        ns = Us(ss),
        cs = (ns >= 3 ? 55 : ns >= 1 ? 50 : ss >= 8 ? 45 : 30) + us,
        Es = Math.max(100 + us, 2 * cs);
      return {
        arcDamage: cs,
        arcPierce: ss >= 7 ? 2 : 1,
        arcChain: ss >= 10,
        barrierMax: (ns >= 4 ? 100 : ns >= 2 ? 90 : ss >= 9 ? 80 : ss >= 6 ? 60 : 40) + 5 * us,
        barrierRegenPerS: ns >= 5 ? 20 : ss >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * us,
        novaShieldRegenPerS: 32,
        bladeDamage: Es,
        bladePunch: Math.round(.5 * Es),
        forgeRank: us
      }
    }
    const un = {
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
    var nn = Gs(40799),
      cn = Gs(3932),
      En = Gs(3925),
      Jn = Gs(22),
      Kn = Gs(1935),
      jn = Gs(1294),
      bn = Gs.n(jn);

    function Zn(ss) {
      return !0 === ss.field
    }
    const Un = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Pn(ss) {
      return Un.has(ss) ? `buildAFactory2Game:itemPlural_${(0,vs.Oe)(ss)}` : null
    }
    var xn = Gs(1389),
      qn = Gs(1656),
      kn = Gs(2437),
      Qn = Gs(2277),
      Mn = Gs(1683),
      Cn = Gs(40793),
      mn = Gs(25),
      gn = Gs(40784),
      rn = Gs(42455);
    const Dn = "baf2QuestView",
      yn = "baf2PlayerY",
      Fn = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class zn {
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
      set(ss, ws) {
        var Gs, us, ns, cs, Es, Ks, bs, os;
        const Zs = JSON.stringify(ss.baf2QuestName) === JSON.stringify(this.view.name),
          Us = new Set(this.view.rows.filter((ss => ss.done)).map((ss => ss.id))),
          Ps = new Set(this.view.rows.filter((ss => ss.justFinished)).map((ss => ss.id))),
          xs = ss.baf2QuestSide,
          qs = null !== xs && !0 === ss.baf2QuestSideFocus;
        let ks = !1,
          Qs = 0;
        const Ms = ss.baf2QuestSteps.map((ss => {
            const ws = Sn(ss, Fn.has(ss[0]) ? ss[0] : "" + Qs++),
              Gs = Zs && ws.done && !Us.has(ws.id);
            return ws.justFinished = Gs || Zs && ws.done && Ps.has(ws.id), ks ||= Gs, ws
          })),
          ls = hn(Ms);
        ls >= 0 && !qs && (Ms[ls].current = !0);
        const Cs = !Zs && null !== ss.baf2QuestName,
          ms = JSON.stringify(xs && [xs[0], xs[1]]),
          gs = ms === JSON.stringify(null !== (Gs = null === (us = this.view.side) || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null),
          rs = null !== xs && !this.sidesSeen.has(ms);
        rs && this.sidesSeen.add(ms), this.serverTutorial = null !== (ns = ss.baf2QuestTutorial) && void 0 !== ns ? ns : "on", (null !== (cs = ss.baf2QuestTutorialSeq) && void 0 !== cs ? cs : 0) >= this.pickSeq && this.endPick();
        const Ds = !Zs || !gs || ss.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ss.baf2QuestName,
          rows: Ms,
          reward: ss.baf2QuestReward,
          goal: ss.baf2QuestGoal,
          pulse: this.view.pulse + (ks || Cs ? 1 : 0),
          itemNames: ws,
          side: xs && {
            name: [xs[0], xs[1]],
            row: {
              ...Sn(xs[2], "side"),
              current: qs
            },
            goal: null !== (Es = xs[3]) && void 0 !== Es ? Es : null
          },
          sideCameUpAt: rs ? Date.now() : this.view.sideCameUpAt,
          tier: ss.baf2QuestTier,
          core: ss.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Ks = ss.baf2QuestAlso) && void 0 !== Ks ? Ks : [],
          depth: null !== (bs = ss.baf2QuestDepth) && void 0 !== bs ? bs : null,
          tutorial: null !== (os = this.pickedTutorial) && void 0 !== os ? os : this.serverTutorial,
          tutorialKnown: !0
        }, this.bo(), ks && this.scheduleClear(), Ds && this.requestBook()
      }
      setTutorial(ss) {
        return this.endPick(), this.pickedTutorial = ss, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.bo()
        }), rn.b), this.view = {
          ...this.view,
          tutorial: ss
        }, this.bo(), this.pickSeq
      }
      onPlayerY(ss) {
        const ws = Math.floor(ss);
        ws !== this.playerY && (this.playerY = ws, this.view.depth && mn.j.bo(yn, ws))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ss) {
        this.view = {
          ...this.view,
          chapters: ss.baf2BookChapters
        }, this.bo()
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
          }, this.bo()
        }), 2400)
      }
      bo() {
        mn.j.bo(Dn, this.view, !0)
      }
    }

    function On(ss, ws) {
      return ss.sideCameUpAt > 0 && ws - ss.sideCameUpAt < 2400
    }

    function In(ss) {
      return (null === ss.name || en(ss)) && null === ss.side && null !== ss.chapters
    }

    function en(ss) {
      var ws;
      return "quest_forgeOngoing" === (null === (ws = ss.name) || void 0 === ws ? void 0 : ws[0])
    }

    function Bn(ss) {
      return ss.filter((ss => !Fn.has(ss.key)))
    }

    function Hn(ss) {
      return ss.key.startsWith("stepCraft")
    }

    function Tn(ss, ws) {
      const Gs = new Set,
        us = ss.side ? [...ss.rows, ss.side.row] : ss.rows;
      for (const cs of us)
        if (!cs.done) {
          !cs.item || ws && !Hn(cs) || Gs.add(cs.item);
          for (const [ss, ws, us] of null !== (ns = cs.chips) && void 0 !== ns ? ns : []) {
            var ns;
            ws < us && Gs.add(ss)
          }
        } return Gs
    }

    function hn(ss) {
      const ws = ss.findIndex((ss => !ss.done && !ss.away));
      return ws >= 0 ? ws : ss.findIndex((ss => !ss.done))
    }

    function Sn(ss, ws) {
      let [Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us] = ss;
      return {
        id: ws,
        key: Gs,
        params: us,
        item: ns,
        amount: cs,
        total: Es,
        done: Ks,
        chips: null !== bs && void 0 !== bs ? bs : null,
        current: !1,
        away: !0 === os,
        madeFor: null !== Zs && void 0 !== Zs ? Zs : [],
        also: null !== Us && void 0 !== Us ? Us : [],
        justFinished: !1
      }
    }
    const tn = "baf2QuestItems",
      Rn = new Set;
    let Wn = new Set,
      Vn = null;

    function Ln(ss) {
      const ws = es(ss.tutorial),
        Gs = ws ? Tn(ss, !0) : Rn;
      "inventory" === Jn.e.get("openInGameMenuName") ? (Vn = null, (0, gn.x)(Gs)) : Vn = Gs;
      const us = ws ? Tn(ss, !1) : Rn;
      (0, Cn.c)(us, Wn) || (Wn = us, mn.j.bo(tn, Wn))
    }

    function pn() {
      return (0, Mn.b)(tn, (() => Wn))
    }
    var vn = Gs(42461);
    const Yn = [{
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

    function an(ss, ws) {
      return [`Deposit Seed (${ss})`, {
        item: iw[`${ss} Deposit`],
        amount: ws
      }]
    }
    const fn = Object.fromEntries([an("Coal", 8), an("Iron", 8), an("Copper", 8), an("Gold", 6), an("Voltite", 4), an("Uranium", 4)]),
      Nn = "Relay Coil",
      Xn = new Map;

    function An(ss) {
      let ws = Xn.get(ss);
      if (!ws) {
        const Gs = Math.max(1, ss);
        ws = Yn.filter((ss => {
          var ws;
          return Gs >= ss.fromTier && Gs <= (null !== (ws = ss.untilTier) && void 0 !== ws ? ws : 1 / 0)
        })).map((ss => ss.later && Gs >= ss.later.tier ? {
          ...ss,
          weight: ss.later.weight
        } : ss)), Xn.set(ss, ws)
      }
      return ws
    }

    function dn(ss) {
      return An(ss).some((ss => {
        let {
          item: ws
        } = ss;
        return ws === Nn
      }))
    }

    function sc(ss) {
      return ss.startsWith("Deposit Seed (")
    }

    function wc(ss, ws) {
      const Gs = An(ss);
      return ws ? Gs.filter((ss => ws(ss.item))) : Gs
    }

    function Gc(ss) {
      return ss.reduce(((ss, ws) => ss + ws.weight), 0)
    }

    function uc(ss, ws) {
      const Gs = wc(ss, ws),
        us = Gc(Gs);
      return Gs.map((ss => ({
        find: ss,
        chance: ss.weight / us
      })))
    }
    const nc = 6e4,
      cc = new Intl.NumberFormat("en-US");

    function Ec(ss, ws) {
      const Gs = ss >= 10 ? Math.round(ss) : Math.round(10 * ss) / 10;
      return 0 === Gs ? "0" : `${ws}${cc.format(Gs)}`
    }

    function Jc(ss) {
      return ss < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? cc.format(ss) : ss < 1e6 ? `${ss<1e5?Math.floor(ss/100)/10:Math.floor(ss/1e3)}k` : Math.floor(ss / 1e5) / 10 + "M"
    }

    function Kc(ss) {
      return ss < 0 ? "\u2212" + -ss : String(ss)
    }

    function jc(ss, ws) {
      const Gs = Math.max(1, Math.round(ws));
      if (Gs < 60) return ss("buildAFactory2Game:durationSeconds", {
        seconds: String(Gs)
      });
      const us = Math.round(Gs / 60);
      if (us < 60) return ss("buildAFactory2Game:durationMinutes", {
        minutes: String(us)
      });
      const ns = String(Math.floor(us / 60));
      return us % 60 === 0 ? ss("buildAFactory2Game:durationWholeHours", {
        hours: ns
      }) : ss("buildAFactory2Game:durationHours", {
        hours: ns,
        minutes: String(us % 60)
      })
    }
    var bc = Gs(42466),
      oc = Gs(1481);

    function Zc(ss, ws) {
      return null !== ss && ss > ws + 1
    }

    function Uc(ss) {
      const ws = 100 * ss;
      return String(ws <= 0 || ws >= 1 ? Math.round(ws) : Math.max(.1, Math.round(10 * ws) / 10))
    }

    function Pc(ss) {
      let {
        item: ws,
        amount: Gs
      } = ss;
      return (0, oc.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, oc.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), Gs > 1 && (0, oc.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Gs]
        })]
      })
    }

    function xc(ss) {
      let {
        label: ws,
        names: Gs
      } = ss;
      const [ns, cs] = (0, us.useState)(!1), Es = Gs.join(" / ");
      return (0, oc.jsxs)(oc.Fragment, {
        children: [(0, oc.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Es,
          "aria-expanded": ns,
          onClick: () => {
            cs(!ns)
          },
          children: ws
        }), ns && (0, oc.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Es
        })]
      })
    }

    function qc(ss) {
      let {
        tier: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), {
        key: us,
        params: ns
      } = xs(ws, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), cs = Gs(`buildAFactory2Game:${us}`, ns);
      return (0, oc.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, oc.jsx)(qn.e, {
          name: "lock"
        }), cs]
      })
    }
    const kc = (0, us.createContext)(null);

    function Qc() {
      const {
        t: ss
      } = (0, xn.B)(), ws = (0, us.useContext)(kc);
      return (0, us.useEffect)((() => null === ws || void 0 === ws ? void 0 : ws()), [ws]), (0, oc.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ss("buildAFactory2Game:recipeForQuest"),
        "aria-label": ss("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Mc(ss) {
      let {
        title: ws,
        count: Gs,
        children: ns,
        startOpen: cs = !0
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), [Ks, bs] = (0, us.useState)((() => cs && !(0, bc.e)())), [os, Zs] = (0, us.useState)(0), Us = (0, us.useCallback)((() => (Zs((ss => ss + 1)), () => {
        Zs((ss => ss - 1))
      })), []);
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2Recipes", {
          Open: Ks
        }),
        children: [(0, oc.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            bs(!Ks)
          },
          "aria-expanded": Ks,
          children: [Es("buildAFactory2Game:recipesToggle", {
            title: ws,
            count: String(Gs)
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Ks ? "\u25be" : "\u25b8"
          })]
        }), Ks && (0, oc.jsxs)(kc.Provider, {
          value: Us,
          children: [(0, oc.jsx)("ul", {
            className: "Baf2RecipeList",
            children: ns
          }), os > 0 && (0, oc.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, oc.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Es("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const lc = "buildAFactory2Game:",
      Cc = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const mc = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      gc = {
        "Uranium Grit": cs,
        "Raw Uranium": cs
      };

    function rc(ss) {
      var ws;
      return null !== (ws = gc[ss]) && void 0 !== ws ? ws : Math.max(Ew(ss), mc[ss] ? Ew(mc[ss]) : 1, function(ss) {
        const ws = ns.findIndex((ws => ws.cost.some((ws => ws.item === ss))));
        return ws > cs ? ws : 1
      }(ss))
    }

    function Dc(ss, ws) {
      return yc(ws) ? rc(ws) : function(ss) {
        if (Cc.has(ss)) return 1;
        const ws = ns.findIndex((ws => ws.newDeposits.some((ws => {
          let {
            block: Gs
          } = ws;
          return Gs === ss
        }))));
        return ws < 0 ? 1 : ws + 1
      }(ss)
    }

    function yc(ss) {
      return ss in gc || Us(rc(ss)) > 0
    }

    function Fc(ss, ws) {
      return pw(ss, {
        coupled: !1,
        taught: null,
        atomic: Ks() && ws >= 11
      }).recipes
    }

    function zc(ss, ws) {
      const Gs = Ps(ss, ws, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Us(ss) > 0);
      return "open" === Gs || "locked" === Gs
    }

    function Oc(ss, ws) {
      return ss.map(((ss, Gs) => ({
        value: ss,
        idx: Gs,
        tier: ws(ss)
      }))).sort(((ss, ws) => ss.tier - ws.tier || ss.idx - ws.idx)).map((ss => {
        let {
          value: ws
        } = ss;
        return ws
      }))
    }

    function Ic(ss, ws, Gs) {
      const us = Ps(ss, ws);
      if ("hidden" === us || "open" === us) return null;
      if ("teaser" === us) return {
        tag: {
          translationKey: `${lc}${Gs?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${lc}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const ns = xs(ss, {
          tier: Gs ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        cs = xs(ss, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${lc}${ns.key}`,
          params: ns.params
        },
        reason: {
          translationKey: `${lc}${cs.key}`,
          params: cs.params
        }
      }
    }

    function ec(ss) {
      return !sc(ss)
    }

    function Bc(ss) {
      let {
        seconds: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)();
      return (0, oc.jsx)(Mc, {
        title: Gs("buildAFactory2Game:recipesCuts", {
          seconds: ws
        }),
        count: 1,
        children: (0, oc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, oc.jsx)(Pc, {
            item: "Maple Sapling",
            amount: 1
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, oc.jsx)(Pc, {
            item: "Maple Log",
            amount: 1
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gs("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Hc(ss) {
      let {
        fertilised: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)();
      return (0, oc.jsxs)(Mc, {
        title: Gs("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, oc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, oc.jsx)(Pc, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, oc.jsx)(Pc, {
            item: "Wheat",
            amount: 1
          }), (0, oc.jsx)(Pc, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gs("buildAFactory2Game:recipeField")
          })]
        }), (0, oc.jsxs)("li", {
          className: bn()("Baf2Recipe", {
            InUse: ws
          }),
          children: [(0, oc.jsx)(Pc, {
            item: "Fertiliser",
            amount: 1
          }), (0, oc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gs("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Tc(ss) {
      let {
        tier: ws,
        seconds: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = function(ss) {
        return ss >= 5 ? qw : xw
      }(ws);
      return (0, oc.jsx)(Mc, {
        title: us("buildAFactory2Game:recipesBringsUp", {
          seconds: Gs
        }),
        count: ns.length,
        children: ns.map((ss => {
          let {
            item: ws,
            chance: Gs
          } = ss;
          return (0, oc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, oc.jsx)(Pc, {
              item: ws,
              amount: 1
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(us, ws)
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: us("buildAFactory2Game:recipeChance", {
                percent: Uc(Gs)
              })
            })]
          }, ws)
        }))
      })
    }

    function hc(ss) {
      let {
        tier: ws,
        seconds: Gs,
        noSeeds: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), cs = pn(), Es = uc(ws, us ? ec : void 0), Ks = us && uc(ws).length > Es.length, bs = dn(ws);
      return (0, oc.jsxs)(Mc, {
        title: ns("buildAFactory2Game:recipesRecycles", {
          seconds: Gs
        }),
        count: Es.length,
        children: [Es.map((ss => {
          let {
            find: ws,
            chance: Gs
          } = ss;
          return (0, oc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [cs.has(ws.item) && (0, oc.jsx)(Qc, {}), (0, oc.jsx)(Pc, {
              item: ws.item,
              amount: ws.amount
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(ns, ws.item)
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ns("buildAFactory2Game:recipeChance", {
                percent: Uc(Gs)
              })
            })]
          }, ws.item)
        })), Ks && (0, oc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, oc.jsx)("span", {
            className: "Baf2RecipeName",
            children: ns("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), bs && (0, oc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, oc.jsx)("span", {
            className: "Baf2RecipeName",
            children: ns("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Sc(ss) {
      let {
        tier: ws,
        seconds: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = Object.entries(fn).filter((ss => {
        let [, {
          item: Gs
        }] = ss;
        return zc(rc(Gs), ws, yc(Gs))
      }));
      return (0, oc.jsx)(Mc, {
        title: us("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Gs
        }),
        count: ns.length,
        children: ns.map((ss => {
          let [ws, {
            item: Gs,
            amount: ns
          }] = ss;
          return (0, oc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, oc.jsx)(Pc, {
              item: ws,
              amount: 1
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, oc.jsx)(Pc, {
              item: Gs,
              amount: ns
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(us, Gs)
            })]
          }, ws)
        }))
      })
    }

    function tc(ss) {
      let {
        tier: ws,
        seconds: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = pn(), cs = Oc(Object.entries(iw).filter((ss => {
        let [Gs, us] = ss;
        return zc(Dc(Gs, us), ws, yc(us))
      })), (ss => {
        let [ws, Gs] = ss;
        return Dc(ws, Gs)
      }));
      return (0, oc.jsx)(Mc, {
        title: us("buildAFactory2Game:recipesDigs", {
          seconds: Gs
        }),
        count: cs.length,
        children: cs.map((ss => {
          let [Gs, cs] = ss;
          const Es = Dc(Gs, cs),
            Ks = Es > ws ? Es : null,
            bs = sG[Gs],
            os = null === Ks && ns.has(cs);
          return (0, oc.jsxs)("li", {
            className: bn()("Baf2Recipe", {
              Locked: null !== Ks,
              Far: Zc(Ks, ws)
            }),
            children: [os && (0, oc.jsx)(Qc, {}), (0, oc.jsx)(Pc, {
              item: Gs,
              amount: 1
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, oc.jsx)(Pc, {
              item: cs,
              amount: 1
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(us, cs)
            }), void 0 !== bs && (0, oc.jsx)("span", {
              className: "Baf2RecipeMore",
              children: us("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / bs)
              })
            }), null !== Ks && (0, oc.jsx)(qc, {
              tier: Ks
            })]
          }, Gs)
        }))
      })
    }

    function Rc(ss) {
      var ws;
      let {
        def: Gs,
        seconds: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)();
      return (0, oc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, oc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ws = Gs.fuels) && void 0 !== ws ? ws : []).map((ss => (0, oc.jsx)(Pc, {
            item: ss,
            amount: 1
          }, ss))), (0, oc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, oc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, oc.jsx)(qn.e, {
              name: "bolt"
            }), ns("buildAFactory2Game:recipePower", {
              power: Jw(Gs.powerMade),
              seconds: us
            })]
          })]
        })
      })
    }

    function Wc(ss) {
      let {
        def: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)();
      return (0, oc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, oc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, oc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, oc.jsx)(qn.e, {
              name: "bolt"
            }), Gs("buildAFactory2Game:recipeMixer", {
              cryo: Ec((0, Kw.B)(ws, ws.cryoMade), "")
            })]
          })
        })
      })
    }

    function Vc(ss) {
      let {
        def: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)();
      return (0, oc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, oc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, oc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, oc.jsx)(qn.e, {
              name: "bolt"
            }), Gs("buildAFactory2Game:recipeCondenser", {
              power: Ec((0, Kw.B)(ws, ws.powerPerOp), ""),
              water: Ec((0, Kw.B)(ws, ws.fluidMade), "")
            })]
          })
        })
      })
    }

    function Lc(ss) {
      let {
        kind: ws,
        def: Gs,
        input: us,
        tier: ns,
        noSeeds: cs = !1
      } = ss;
      const Es = String(Gs.opMs / 1e3);
      return Nw(Gs) ? (0, oc.jsx)(Bc, {
        seconds: Es
      }) : Gs.field ? (0, oc.jsx)(Hc, {
        fertilised: null !== us
      }) : Gs.table ? (0, oc.jsx)(Tc, {
        tier: ns,
        seconds: Es
      }) : Gs.recycles ? (0, oc.jsxs)(oc.Fragment, {
        children: [(0, oc.jsx)(hc, {
          tier: ns,
          seconds: Es,
          noSeeds: cs
        }), (0, oc.jsx)(Sc, {
          tier: ns,
          seconds: Es
        })]
      }) : fw(Gs) ? (0, oc.jsx)(tc, {
        tier: ns,
        seconds: Es
      }) : void 0 !== Gs.fluidMade ? (0, oc.jsx)(Vc, {
        def: Gs
      }) : void 0 !== Gs.cryoMade ? (0, oc.jsx)(Wc, {
        def: Gs
      }) : void 0 !== Gs.powerMade ? (0, oc.jsx)(Rc, {
        def: Gs,
        seconds: Es
      }) : (0, oc.jsx)(pc, {
        kind: ws,
        input: us,
        tier: ns,
        seconds: Es
      })
    }

    function pc(ss) {
      let {
        kind: ws,
        input: Gs,
        tier: us,
        seconds: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), Es = pn(), Ks = Oc(function(ss) {
        const ws = new Map;
        for (const ns of ss) {
          var Gs, us;
          const ss = [ns.output, ns.outputAmount, ns.inputAmount, null === (Gs = ns.bonus) || void 0 === Gs ? void 0 : Gs.item, null === (us = ns.bonus) || void 0 === us ? void 0 : us.chance].join("|"),
            cs = ws.get(ss);
          cs ? cs.inputs.push(ns.input) : ws.set(ss, {
            inputs: [ns.input],
            inputAmount: ns.inputAmount,
            output: ns.output,
            outputAmount: ns.outputAmount,
            bonus: ns.bonus
          })
        }
        return [...ws.values()]
      }(Fc(ws, us).filter(uG)), (ss => rc(ss.output))).filter((ss => zc(rc(ss.output), us, yc(ss.output))));
      return (0, oc.jsx)(Mc, {
        title: cs("buildAFactory2Game:recipesEach", {
          seconds: ns
        }),
        count: Ks.length,
        children: Ks.map((ss => {
          const ws = null !== Gs && ss.inputs.includes(Gs),
            ns = ss.inputs.length > 3 ? [ws ? Gs : ss.inputs[0]] : ss.inputs,
            Ks = rc(ss.output) > us ? rc(ss.output) : null,
            bs = null === Ks && Es.has(ss.output);
          return (0, oc.jsxs)("li", {
            className: bn()("Baf2Recipe", {
              InUse: ws,
              Locked: null !== Ks,
              Far: Zc(Ks, us)
            }),
            children: [bs && (0, oc.jsx)(Qc, {}), ns.map(((ws, Gs) => (0, oc.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Gs > 0 && (0, oc.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, oc.jsx)(Pc, {
                item: ws,
                amount: ss.inputAmount
              })]
            }, ws))), ns.length < ss.inputs.length && (0, oc.jsx)(xc, {
              label: cs("buildAFactory2Game:recipeMore", {
                count: String(ss.inputs.length - ns.length)
              }),
              names: ss.inputs.filter((ss => !ns.includes(ss))).map((ss => (0, vn.e)(cs, ss)))
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, oc.jsx)(Pc, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(cs, ss.output)
            }), ss.bonus && (0, oc.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [cs("buildAFactory2Game:recipeBonus", {
                percent: Uc(ss.bonus.chance)
              }), (0, oc.jsx)(Pc, {
                item: ss.bonus.item,
                amount: 1
              })]
            }), null !== Ks && (0, oc.jsx)(qc, {
              tier: Ks
            })]
          }, `${ss.output}|${ss.inputs[0]}`)
        }))
      })
    }

    function vc(ss) {
      let {
        taught: ws,
        tier: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = pn(), cs = Oc(Object.values(Vw), (ss => ss.tier)).filter((ss => zc(ss.tier, Gs)));
      return (0, oc.jsx)(Mc, {
        title: us("buildAFactory2Game:benchCanMake"),
        count: cs.length,
        startOpen: !1,
        children: cs.map((ss => {
          const cs = ss.tier > Gs,
            Es = !cs && ns.has(ss.output);
          return (0, oc.jsxs)("li", {
            className: bn()("Baf2Recipe", {
              InUse: ss.output === ws,
              Locked: cs,
              Far: Zc(cs ? ss.tier : null, Gs)
            }),
            children: [Es && (0, oc.jsx)(Qc, {}), (0, oc.jsx)(Pc, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(us, ss.output)
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ss.inputs.map((ss => (0, oc.jsx)(Pc, {
              item: ss.item,
              amount: ss.amount
            }, ss.item))), cs && (0, oc.jsx)(qc, {
              tier: ss.tier
            })]
          }, ss.output)
        }))
      })
    }
    var Yc, ac, fc, Nc, Xc;
    const Ac = yw.Generator,
      dc = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      ic = 1e3 * (null !== (Yc = Ac.powerMade) && void 0 !== Yc ? Yc : 0) / Ac.opMs,
      sE = Math.min(...(null !== (ac = Ac.fuels) && void 0 !== ac ? ac : []).map((ss => dw[ss]))) / 1e3,
      wE = yw["Volt Engine"],
      GE = 1e3 * (null !== (fc = wE.powerMade) && void 0 !== fc ? fc : 0) / wE.opMs,
      uE = dw[null !== (Nc = null === (Xc = wE.fuels) || void 0 === Xc ? void 0 : Xc[0]) && void 0 !== Nc ? Nc : ""] / 1e3;

    function nE(ss) {
      let {
        item: ws,
        label: Gs,
        value: us,
        note: ns,
        dim: cs
      } = ss;
      return (0, oc.jsxs)("li", {
        className: bn()("Baf2PowerRow", {
          Dim: cs
        }),
        children: [(0, oc.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, oc.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, oc.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Gs
          }), ns && (0, oc.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: ns
          })]
        }), (0, oc.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: us
        })]
      })
    }

    function cE(ss, ws, Gs, us) {
      var ns;
      const cs = void 0 === us ? yw[ss] : function(ss, ws) {
          if (null === ws) return ss;
          let Gs = Gw.get(ws);
          return Gs || (Gs = {
            ...ss,
            powerPerOp: ww(ss, ws),
            farmMob: ws
          }, Gw.set(ws, Gs)), Gs
        }(yw[ss], us),
        Es = ws && cs.couplable ? Tw(cs, Gs) : cs;
      return 1e3 * (null !== (ns = Es.powerPerOp) && void 0 !== ns ? ns : 0) / Es.opMs
    }

    function EE(ss) {
      var ws, Gs, us, ns, cs, Es, Ks, bs;
      let {
        message: os
      } = ss;
      const {
        t: Zs
      } = (0, xn.B)(), Us = (ss, ws) => Zs("buildAFactory2Game:powerPerSecond", {
        rate: Ec(ss, ws)
      }), [Ps, xs] = os.baf2PowerGenerators, qs = os.baf2PowerGeneratorFuel, ks = os.baf2PowerSunPanels, Qs = null !== (ws = os.baf2PowerSunShare) && void 0 !== ws ? ws : 1, Ms = os.baf2PowerVaults, ls = os.baf2PowerUsers, [Cs, ms] = null !== (Gs = os.baf2PowerEngines) && void 0 !== Gs ? Gs : [0, 0], gs = null !== (us = os.baf2PowerEngineCells) && void 0 !== us ? us : 0, rs = null !== (ns = os.baf2PowerPads) && void 0 !== ns ? ns : 0, Ds = null !== (cs = os.baf2PowerCharge) && void 0 !== cs ? cs : 0, [ys, Fs] = null !== (Es = os.baf2PowerReactors) && void 0 !== Es ? Es : [0, 0], [zs, Os] = null !== (Ks = os.baf2PowerBatteries) && void 0 !== Ks ? Ks : [0, 0];
      let Is = Zs("buildAFactory2Game:powerEngineCells", {
        amount: String(gs)
      });
      gs > 0 && ms > 0 && (Is = Zs("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(gs),
        time: jc(Zs, gs * uE / ms)
      }));
      let es = Zs("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(qs)
      });
      qs > 0 && xs > 0 && (es = Zs("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(qs),
        time: jc(Zs, qs * sE / xs)
      }));
      const Bs = Ps + Cs + ks + ys;
      return (0, oc.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, oc.jsxs)("section", {
          children: [(0, oc.jsxs)("h3", {
            children: [Zs("buildAFactory2Game:powerMaking"), (0, oc.jsx)("span", {
              children: Us(os.baf2PowerMadePerS, "+")
            })]
          }), (0, oc.jsxs)("ul", {
            children: [0 === Bs && (0, oc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Zs("buildAFactory2Game:powerNoMakers")
            }), Ps > 0 && (0, oc.jsx)(nE, {
              item: "Generator",
              label: `${(0,vn.e)(Zs,"Generator")} \xd7${Ps}`,
              note: `${Zs("buildAFactory2Game:powerRunning",{amount:String(xs)})} \xb7 ${es}`,
              value: Us(xs * ic, "+"),
              dim: 0 === xs
            }), Cs > 0 && (0, oc.jsx)(nE, {
              item: "Volt Engine",
              label: `${(0,vn.e)(Zs,"Volt Engine")} \xd7${Cs}`,
              note: `${Zs("buildAFactory2Game:powerRunning",{amount:String(ms)})} \xb7 ${Is}`,
              value: Us(ms * GE, "+"),
              dim: 0 === ms
            }), ks > 0 && (0, oc.jsx)(nE, {
              item: "Solar Panel",
              label: `${(0,vn.e)(Zs,"Solar Panel")} \xd7${ks}`,
              note: Zs(Qs < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Us(4 * ks * Qs, "+")
            }), ys > 0 && (0, oc.jsx)(nE, {
              item: "Reactor Frame",
              label: `${Zs("buildAFactory2Game:powerReactors")} \xd7${ys}`,
              note: Zs("buildAFactory2Game:powerRunning", {
                amount: String(Fs)
              }),
              value: Us(null !== (bs = os.baf2PowerReactorPerS) && void 0 !== bs ? bs : 0, "+"),
              dim: 0 === Fs
            })]
          })]
        }), (0, oc.jsxs)("section", {
          children: [(0, oc.jsxs)("h3", {
            children: [Zs("buildAFactory2Game:powerStorage"), (0, oc.jsx)("span", {
              children: Jw(os.baf2PowerCap)
            })]
          }), (Ms > 0 || zs > 0) && (0, oc.jsxs)("ul", {
            children: [Ms > 0 && (0, oc.jsx)(nE, {
              item: "Charge Vault",
              label: `${(0,vn.e)(Zs,"Charge Vault")} \xd7${Ms}`,
              value: `+${Jw(8e3*Ms)}`
            }), zs > 0 && (0, oc.jsx)(nE, {
              item: "Battery Cell",
              label: `${Zs("buildAFactory2Game:powerBatteries")} \xd7${zs}`,
              value: `+${Jw(Os)}`
            })]
          })]
        }), (0, oc.jsxs)("section", {
          children: [(0, oc.jsxs)("h3", {
            children: [Zs("buildAFactory2Game:powerUsing"), (0, oc.jsx)("span", {
              children: Us(os.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, oc.jsxs)("ul", {
            children: [0 === ls.length && 0 === rs && 0 === Ds && (0, oc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Zs("buildAFactory2Game:powerNoUsers")
            }), ls.map((ss => {
              let [ws, Gs, us, ns, cs = 1, Es] = ss, Ks = Gs ? Zs(dc[cs - 1], {
                name: (0, vn.e)(Zs, ws)
              }) : (0, vn.e)(Zs, ws);
              return void 0 !== Es && (Ks = Zs("buildAFactory2Game:powerFarmName", {
                name: Ks,
                mob: Zs(ds(Es))
              })), (0, oc.jsx)(nE, {
                item: ws,
                label: `${Ks} \xd7${us}`,
                note: Zs("buildAFactory2Game:powerRunning", {
                  amount: String(ns)
                }),
                value: ns > 0 ? Us(ns * cE(ws, Gs, cs, Es), "\u2212") : Zs("buildAFactory2Game:powerIdle"),
                dim: 0 === ns
              }, `${ws}|${Gs}|${cs}|${Es}`)
            })), rs > 0 && (0, oc.jsx)(nE, {
              item: "Charging Pad",
              label: `${(0,vn.e)(Zs,"Charging Pad")} \xd7${rs}`,
              value: Zs("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Ds > 0 && (0, oc.jsx)(nE, {
              item: "Homestead Core",
              label: Zs("buildAFactory2Game:powerCharge"),
              value: Us(Ds, "\u2212")
            }), os.baf2PowerStarved > 0 && (0, oc.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, oc.jsx)(qn.e, {
                name: "triangle-exclamation"
              }), Zs("buildAFactory2Game:powerStarved", {
                amount: String(os.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var JE = Gs(6336),
      KE = Gs(1733),
      jE = Gs(40146);
    class bE extends jE.e {}

    function oE(ss, ws) {
      const Gs = () => {
          const Gs = ss.get();
          if (!Gs || !ws) return Gs;
          const [us, ns, cs] = Gs.baf2PowerAt;
          return us === ws[0] && ns === ws[1] && cs === ws[2] ? Gs : null
        },
        [ns, cs] = (0, us.useState)(Gs);
      return (0, us.useEffect)((() => (cs(Gs()), ss.subscribe((() => {
        cs(Gs())
      })))), [ss, ...null !== ws && void 0 !== ws ? ws : []]), ns
    }

    function ZE(ss) {
      return {
        stored: ss.baf2PowerStored,
        cap: ss.baf2PowerCap,
        madePerS: ss.baf2PowerMadePerS,
        usedPerS: ss.baf2PowerUsedPerS
      }
    }

    function UE(ss) {
      let {
        stored: ws,
        cap: Gs
      } = ss;
      return (0, oc.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, oc.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ws/Math.max(1,Gs))}%`
          }
        })
      })
    }

    function PE(ss) {
      let {
        figures: ws,
        labelled: Gs = !1
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = ws.madePerS - ws.usedPerS, {
        text: cs,
        draining: Es
      } = function(ss, ws) {
        let {
          stored: Gs,
          cap: us,
          madePerS: ns,
          usedPerS: cs
        } = ws;
        const Es = ns - cs;
        return Gs >= us ? {
          text: ss("buildAFactory2Game:powerFull"),
          draining: !1
        } : Es > .05 ? {
          text: ss("buildAFactory2Game:powerFullIn", {
            time: jc(ss, (us - Gs) / Es)
          }),
          draining: !1
        } : Es < -.05 ? {
          text: ss("buildAFactory2Game:powerEmptyIn", {
            time: jc(ss, Gs / -Es)
          }),
          draining: !0
        } : {
          text: ss("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(us, ws);
      return (0, oc.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, oc.jsx)(UE, {
          stored: ws.stored,
          cap: ws.cap
        }), (0, oc.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, oc.jsx)("span", {
            children: us(Gs ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Jw(ws.stored),
              cap: Jw(ws.cap)
            })
          }), (0, oc.jsxs)("span", {
            className: bn()("Baf2PowerNet", {
              Draining: Es
            }),
            children: [us("buildAFactory2Game:powerPerSecond", {
              rate: Ec(Math.abs(ns), ns < 0 ? "\u2212" : "+")
            }), " \xb7 ", cs]
          })]
        })]
      })
    }

    function xE(ss) {
      let {
        stored: ws,
        cap: Gs,
        rates: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)();
      return us ? (0, oc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, oc.jsx)(PE, {
          figures: {
            stored: ws,
            cap: Gs,
            madePerS: us[0],
            usedPerS: us[1]
          },
          labelled: !0
        })
      }) : (0, oc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, oc.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, oc.jsx)(UE, {
            stored: ws,
            cap: Gs
          }), (0, oc.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, oc.jsx)("span", {
              children: ns("buildAFactory2Game:powerStoredLabelled", {
                stored: Jw(ws),
                cap: Jw(Gs)
              })
            })
          })]
        })
      })
    }

    function qE(ss) {
      let {
        store: ws,
        close: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = oE(ws);
      return (0, oc.jsx)(JE.b, {
        close: Gs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2PowerTitle",
                children: us("buildAFactory2Game:powerTitle")
              }), (0, oc.jsx)("p", {
                children: us("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, oc.jsx)(KE.n, {
              onClick: Gs
            })]
          }), ns && (0, oc.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, oc.jsx)(PE, {
              figures: ZE(ns)
            }), (0, oc.jsx)(EE, {
              message: ns
            })]
          })]
        })
      })
    }

    function kE(ss) {
      var ws;
      let {
        kind: Gs,
        def: ns,
        un: cs,
        power: Es,
        stored: Ks,
        cap: bs
      } = ss;
      const {
        t: os
      } = (0, xn.B)(), Zs = oE(Es, cs), [Us, Ps] = (0, us.useState)(!1);
      return (0, oc.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, oc.jsx)(Lc, {
          kind: Gs,
          def: ns,
          input: null,
          tier: null !== (ws = null === Zs || void 0 === Zs ? void 0 : Zs.baf2PowerTier) && void 0 !== ws ? ws : 1
        }), (0, oc.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: os("buildAFactory2Game:powerTitle")
        }), Zs && (0, oc.jsx)(PE, {
          figures: ZE(Zs)
        }), !Zs && (0, oc.jsx)(xE, {
          stored: Ks,
          cap: bs,
          rates: null
        }), Zs && (0, oc.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Ps(!Us)
          },
          "aria-expanded": Us,
          children: os(Us ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Zs && Us && (0, oc.jsx)(EE, {
          message: Zs
        })]
      })
    }
    class QE {
      constructor(ss) {
        this.sendMessageToServer = ss, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ss, ws) {
        this.sendMessageToServer(ss, ws)
      }
      sendIslandEdit(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Gs, this.send(ss, ws), this.islandEdits.count
      }
      syncIslandEdits(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Gs
        } = this, us = ws - Gs.lastAtMs < rn.b;
        Gs.count = us ? Math.max(Gs.count, ss) : ss
      }
    }
    const ME = (0, us.createContext)(null);

    function lE() {
      const ss = (0, us.useContext)(ME);
      if (!ss) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ss
    }

    function CE(ss, ws) {
      return null !== ws && void 0 !== ws ? ws : 1 === ss
    }

    function mE(ss, ws) {
      return ss.every((ss => {
        var Gs;
        let [us, , ns] = ss;
        return !CE(ns, null === (Gs = ws.get(us)) || void 0 === Gs ? void 0 : Gs.Uo)
      }))
    }

    function gE(ss, ws, Gs) {
      if (0 === ss.size) return ss;
      const us = new Map(ss);
      for (const [ns, cs] of ss) {
        const ss = ws.find((ss => {
          let [ws] = ss;
          return ws === ns
        }));
        (!ss || cs.Uo === (1 === ss[2]) || cs.atMs < Gs) && us.delete(ns)
      }
      return us
    }

    function rE(ss) {
      var ws;
      let {
        un: Gs,
        input: ns,
        drops: cs,
        seconds: Es
      } = ss;
      const {
        t: Ks
      } = (0, xn.B)(), bs = lE(), [os, Zs] = (0, us.useState)(new Map);
      (0, us.useEffect)((() => {
        cs && Zs((ss => gE(ss, cs, Date.now() - rn.b)))
      }), [cs]), (0, us.useEffect)((() => {
        const ss = function(ss, ws) {
          let Gs = null;
          for (const {
              atMs: us
            }
            of ss.values()) Gs = null === Gs ? us : Math.min(Gs, us);
          return null === Gs ? null : Gs + ws
        }(os, rn.b);
        if (null === ss || !cs) return;
        const ws = setTimeout((() => {
          Zs((ss => gE(ss, cs, Date.now() - rn.b)))
        }), Math.max(0, ss - Date.now()) + 1);
        return () => {
          clearTimeout(ws)
        }
      }), [os, cs]);
      const Us = is(ns),
        Ps = null !== Us && null !== cs && mE(cs, os),
        xs = function(ss, ws, Gs) {
          return null === ss || null === ws || mE(ws, Gs) ? 0 : Ns[as[ss]]
        }(Us, cs, os);
      return (0, oc.jsxs)(Mc, {
        title: Ks("buildAFactory2Game:farmDropsTitle", {
          seconds: Es
        }),
        count: null !== (ws = null === cs || void 0 === cs ? void 0 : cs.length) && void 0 !== ws ? ws : 0,
        children: [xs > 0 && (0, oc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Ks("buildAFactory2Game:farmDropsPower", {
            power: String(xs)
          })
        }), (null === Us || !cs) && (0, oc.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Ks("buildAFactory2Game:farmDropsEmpty")
        }), Ps && (0, oc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Ks("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Us && (null === cs || void 0 === cs ? void 0 : cs.map((ss => {
          var ws;
          let [us, ns, cs] = ss;
          const Es = ns < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Us = CE(cs, null === (ws = os.get(us)) || void 0 === ws ? void 0 : ws.Uo);
          return (0, oc.jsxs)("li", {
            className: bn()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Us
            }),
            children: [(0, oc.jsx)(Pc, {
              item: us,
              amount: 1
            }), (0, oc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vn.e)(Ks, us)
            }), (0, oc.jsx)("span", {
              className: "Baf2FarmRate",
              children: Ks(Es, {
                amount: String(ns)
              })
            }), (0, oc.jsx)("button", {
              type: "button",
              className: bn()("Baf2FarmToggle SmallTextBold", {
                Kept: Us
              }),
              "aria-pressed": Us,
              onClick: () => {
                Zs(new Map(os).set(us, {
                  Uo: !Us,
                  atMs: Date.now()
                })), bs.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Gs[0], Gs[1], Gs[2]],
                  baf2FarmVoidItem: us
                })
              },
              children: Ks(Us ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, us)
        })))]
      })
    }
    var DE;
    const yE = String(null !== (DE = yw.Synthesizer.waterPerOp) && void 0 !== DE ? DE : 0);

    function FE(ss) {
      let {
        un: ws,
        taught: Gs
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), cs = lE(), [Es, Ks] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        null !== Es && Gs === Es && Ks(null)
      }), [Es, Gs]);
      const bs = null !== Es && void 0 !== Es ? Es : Gs;
      let os = ns("buildAFactory2Game:synthPick");
      return null !== bs && (os = ns("buildAFactory2Game:synthGrows", {
        name: (0, vn.e)(ns, bs),
        input: (0, vn.e)(ns, kw),
        water: yE
      })), (0, oc.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, oc.jsx)("div", {
          className: bn()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === bs
          }),
          children: os
        }), (0, oc.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Qw.map(((ss, Gs) => {
            const us = (0, vn.e)(ns, ss),
              Es = ss === bs;
            return (0, oc.jsx)("li", {
              children: (0, oc.jsx)("button", {
                type: "button",
                className: bn()("Baf2SynthTile", {
                  Selected: Es
                }),
                title: us,
                "aria-label": us,
                "aria-pressed": Es,
                onClick: () => {
                  Es || (Ks(ss), cs.send("baf2Synth", {
                    baf2SynthAt: [ws[0], ws[1], ws[2]],
                    baf2SynthChoice: Gs
                  }))
                },
                children: (0, oc.jsx)(kn.e, {
                  itemName: ss,
                  amount: 0
                })
              })
            }, ss)
          }))
        })]
      })
    }
    const zE = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function OE(ss) {
      let {
        kind: ws,
        tier: Gs,
        coupled: us,
        level: ns,
        slot: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), bs = Ew(zw);
      if (!us && null !== Gs && Gs < bs) return (0, oc.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, oc.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, oc.jsx)(qn.e, {
            name: "lock"
          })
        }), (0, oc.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Es("buildAFactory2Game:upgradeLocked")
        }), (0, oc.jsx)("span", {
          className: "Baf2TierTag",
          children: Es("buildAFactory2Game:tierTag", {
            tier: String(bs)
          })
        })]
      });
      const os = function(ss, ws) {
          if (Ks() && "Crusher" !== ss && null !== ws) {
            if (IE(Iw, ws)) return {
              item: Iw,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (IE(Ow, ws)) return {
              item: Ow,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: zw,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ws, Gs),
        Zs = Es(us ? zE[ns - 1] : os.emptyKey),
        Us = null !== Gs ? function(ss, ws, Gs, us) {
          if (!Ks() || !Gs || "Crusher" === ss || ws < 10) return null;
          const ns = Ew(Iw);
          if (us < 3 && ns > 1 && (2 === us || ws >= ns)) return {
            tier: ns,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const cs = Ew(Ow);
          if (1 === us && cs > 1) return {
            tier: cs,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ws, Gs, us, ns) : null;
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2UpgradeSocket", {
          Fitted: us
        }),
        children: [(0, oc.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [us && cs, !us && (0, oc.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, oc.jsx)(kn.e, {
              itemName: os.item,
              amount: 0
            })
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, oc.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Es("buildAFactory2Game:upgradeTitle")
          }), (0, oc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Zs
          }), us && ns >= 2 && "Crusher" === ws && (0, oc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Es("buildAFactory2Game:couplerCrusherHint")
          }), Us && null !== Gs && Gs < Us.tier && (0, oc.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, oc.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, oc.jsx)(qn.e, {
                name: "lock"
              })
            }), Es(Us.lockedKey), (0, oc.jsx)("span", {
              className: "Baf2TierTag",
              children: Es("buildAFactory2Game:tierTag", {
                tier: String(Us.tier)
              })
            })]
          }), Us && null !== Gs && Gs >= Us.tier && (0, oc.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Es(Us.nextKey)
          })]
        })]
      })
    }

    function IE(ss, ws) {
      const Gs = Ew(ss);
      return Gs > 1 && ws >= Gs
    }
    var eE = Gs(41027);
    const BE = (0, Kw.B)(yw.Condenser, yw.Condenser.fluidMade),
      HE = .05;
    class TE extends jE.e {}

    function hE(ss) {
      return Ec(ss, "")
    }

    function SE(ss, ws, Gs) {
      return ss(ws ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Gs
      })
    }

    function tE(ss, ws, Gs, us) {
      return Gs <= HE && us <= HE ? null : us <= HE || Gs <= HE ? SE(ss, ws, us <= HE ? Ec(Gs, "+") : Ec(us, "\u2212")) : ss(ws ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: hE(Gs),
        used: hE(us)
      })
    }

    function RE(ss, ws) {
      return Math.min(100, 100 * ss / Math.max(1, ws))
    }

    function WE(ss) {
      let {
        stored: ws,
        cap: Gs,
        netPerS: us,
        rates: ns,
        cryo: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), Ks = function(ss, ws, Gs, us) {
        return Gs <= 0 ? ss("buildAFactory2Game:waterNoStorage") : ws >= Gs ? ss("buildAFactory2Game:powerFull") : us > HE ? ss("buildAFactory2Game:powerFullIn", {
          time: jc(ss, (Gs - ws) / us)
        }) : us < -.05 ? ws <= 0 ? ss("buildAFactory2Game:waterEmpty") : ss("buildAFactory2Game:powerEmptyIn", {
          time: jc(ss, ws / -us)
        }) : ss("buildAFactory2Game:powerSteady")
      }(Es, ws, Gs, us), bs = Gs > 0 && ws < Gs && Math.abs(us) <= HE, os = Es(cs ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Zs = null !== ns ? `${ns} \xb7 ${Ks}` : bs ? os : `${os} \xb7 ${Ks}`;
      return (0, oc.jsxs)(oc.Fragment, {
        children: [(0, oc.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, oc.jsx)("div", {
            style: {
              width: `${RE(ws,Gs)}%`
            }
          })
        }), (0, oc.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, oc.jsx)("span", {
            children: Gs > 0 && Es("buildAFactory2Game:powerStored", {
              stored: (0, Kw.P)(ws),
              cap: (0, Kw.P)(Gs)
            })
          }), (0, oc.jsx)("span", {
            className: bn()("Baf2WaterNet", {
              Draining: us < -.05
            }),
            children: Zs
          })]
        })]
      })
    }

    function VE(ss) {
      let {
        water: ws,
        at: Gs,
        side: us = null
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), cs = lE(), [Es, Ks, bs] = ws;
      return (0, oc.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, oc.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: ns(null === us ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${us}`)
          }), (0, oc.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              cs.send(Kw.y, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Gs[0], Gs[1], Gs[2]],
                baf2WaterOpenCryo: "cryoOut" === us
              })
            },
            children: ns("buildAFactory2Game:waterDetails")
          })]
        }), (0, oc.jsx)(WE, {
          stored: Es,
          cap: Ks,
          netPerS: bs,
          rates: SE(ns, "cryoOut" === us, Ec(Math.abs(bs), bs < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === us
        })]
      })
    }

    function LE(ss, ws) {
      var Gs, us, ns;
      const cs = !0 === ws.baf2WaterCryo,
        Es = null !== (Gs = null === (us = ws.baf2WaterMakers.find((ss => ss[0] === (cs ? Kw.b : "Condenser")))) || void 0 === us ? void 0 : us[1]) && void 0 !== Gs ? Gs : 0,
        Ks = [],
        bs = (ws, Gs, us) => {
          ws > 0 && Ks.push(ss(1 === ws ? Gs : us, {
            count: String(ws)
          }))
        };
      return cs ? bs(Es, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : bs(Es, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), bs(null !== (ns = ws.baf2WaterPipes) && void 0 !== ns ? ns : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), bs(ws.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Ks.join(" \xb7 ")
    }

    function pE(ss, ws) {
      if (!0 === ws.baf2WaterCryo) return function(ss, ws) {
        const Gs = yw[Kw.b];
        switch (ws.baf2WaterThis) {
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
            var us;
            const [ns, cs] = null !== (us = ws.baf2WaterThisRates) && void 0 !== us ? us : [(0, Kw.B)(Gs, Gs.cryoMade), (0, Kw.B)(Gs, Gs.powerPerOp)];
            return !0 === ws.baf2WaterDriven ? {
              text: ss("buildAFactory2Game:cryoThisMixerDriven", {
                rate: hE(ns)
              }),
              bad: !1
            } : {
              text: ss("buildAFactory2Game:cryoThisMixer", {
                rate: hE(ns),
                power: hE(cs)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ss("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ss, ws);
      const Gs = !0 === ws.baf2WaterDriven,
        us = yw.Condenser;
      switch (ws.baf2WaterThis) {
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
              tank: (0, Kw.P)(Kw.p),
              cap: (0, Kw.P)(ws.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var ns;
          const [cs, Es] = null !== (ns = ws.baf2WaterThisRates) && void 0 !== ns ? ns : [BE, (0, Kw.B)(us, us.powerPerOp)];
          return Gs ? {
            text: ss("buildAFactory2Game:waterThisCondenserDriven", {
              rate: hE(cs)
            }),
            bad: !1
          } : {
            text: ss("buildAFactory2Game:waterThisCondenser", {
              rate: hE(cs),
              power: hE(Es)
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

    function vE(ss, ws) {
      const Gs = ws.baf2WaterMakers.some((ss => !0 === ss[5]));
      if (!0 === ws.baf2WaterCryo) {
        const us = ws.baf2WaterUsedPerS - ws.baf2WaterMadePerS,
          ns = Gs || us <= HE ? 0 : (0, Kw.z)(us);
        return 0 === ns ? null : ns > 1 ? ss("buildAFactory2Game:cryoNextMixers", {
          mixers: String(ns)
        }) : ss("buildAFactory2Game:cryoNextOne")
      }
      const us = Gs ? null : function(ss, ws) {
        const Gs = ws - ss;
        return Gs <= HE ? null : Math.ceil(Gs / BE)
      }(ws.baf2WaterMadePerS, ws.baf2WaterUsedPerS);
      return null === us ? null : us > 1 ? ss("buildAFactory2Game:waterNextCondensers", {
        condensers: String(us)
      }) : ss("buildAFactory2Game:waterNextOne")
    }

    function YE(ss) {
      let {
        item: ws,
        label: Gs,
        note: us,
        value: ns,
        dim: cs,
        bad: Es
      } = ss;
      return (0, oc.jsxs)("li", {
        className: bn()("Baf2WaterRow", {
          Dim: cs,
          Bad: Es
        }),
        children: [(0, oc.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, oc.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, oc.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Gs
          }), us && (0, oc.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: us
          })]
        }), (0, oc.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: ns
        })]
      })
    }

    function aE(ss) {
      return eE.m[ss] ? ss : "Reactor Port"
    }

    function fE(ss) {
      let {
        message: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), us = !0 === ws.baf2WaterCryo, ns = (ss, ws) => SE(Gs, us, Ec(ss, ws));
      return (0, oc.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, oc.jsxs)("section", {
          children: [(0, oc.jsxs)("h3", {
            children: [Gs("buildAFactory2Game:waterMakes"), (0, oc.jsx)("span", {
              children: ns(ws.baf2WaterMadePerS, "+")
            })]
          }), (0, oc.jsxs)("ul", {
            children: [0 === ws.baf2WaterMakers.length && (0, oc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Gs(us ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ws.baf2WaterMakers.map((ss => {
              let [ws, us, cs, Es, Ks, bs] = ss;
              const os = Gs("buildAFactory2Game:powerRunning", {
                amount: String(cs)
              });
              let Zs = Ks > 0 ? Gs("buildAFactory2Game:waterMakerPower", {
                running: os,
                power: hE(Ks)
              }) : os;
              return bs && (Zs = Gs(0 === cs && Es <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, oc.jsx)(YE, {
                item: ws,
                label: `${(0,vn.e)(Gs,ws)} \xd7${us}`,
                note: Zs,
                value: cs > 0 || bs && Es > 0 ? ns(Es, "+") : Gs("buildAFactory2Game:powerIdle"),
                dim: 0 === cs && !bs,
                bad: bs
              }, ws)
            }))]
          })]
        }), (0, oc.jsxs)("section", {
          children: [(0, oc.jsxs)("h3", {
            children: [Gs("buildAFactory2Game:waterUses"), (0, oc.jsx)("span", {
              children: ns(ws.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, oc.jsxs)("ul", {
            children: [0 === ws.baf2WaterUsers.length && (0, oc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Gs(us ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ws.baf2WaterUsers.map((ss => {
              let [ws, us, cs, Es] = ss;
              const Ks = eE.m[ws] ? (0, vn.e)(Gs, ws) : ws;
              return (0, oc.jsx)(YE, {
                item: aE(ws),
                label: us > 1 ? `${Ks} \xd7${us}` : Ks,
                note: Es ? Gs("buildAFactory2Game:waterPortFirst") : void 0,
                value: cs > 0 ? ns(cs, "\u2212") : Gs("buildAFactory2Game:powerIdle"),
                dim: 0 === cs
              }, ws)
            }))]
          })]
        })]
      })
    }

    function NE(ss) {
      var ws, Gs, us, ns, cs;
      let {
        store: Es,
        close: Ks
      } = ss;
      const {
        t: bs
      } = (0, xn.B)(), os = (0, jE.i)(Es), Zs = null !== (ws = null === os || void 0 === os ? void 0 : os.baf2WaterStored) && void 0 !== ws ? ws : 0, Us = null !== (Gs = null === os || void 0 === os ? void 0 : os.baf2WaterCap) && void 0 !== Gs ? Gs : 0, Ps = null !== (us = null === os || void 0 === os ? void 0 : os.baf2WaterMadePerS) && void 0 !== us ? us : 0, xs = null !== (ns = null === os || void 0 === os ? void 0 : os.baf2WaterUsedPerS) && void 0 !== ns ? ns : 0, qs = null !== (cs = null === os || void 0 === os ? void 0 : os.baf2WaterNetPerS) && void 0 !== cs ? cs : Ps - xs, ks = os && pE(bs, os), Qs = os && vE(bs, os), Ms = !0 === (null === os || void 0 === os ? void 0 : os.baf2WaterCryo);
      return (0, oc.jsx)(JE.b, {
        close: Ks,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== os && Us <= 0 ? (0, oc.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, oc.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, oc.jsx)(kn.e, {
                  itemName: Ms ? JG.g : Kw.j,
                  amount: 0
                })
              }), (0, oc.jsxs)("div", {
                children: [(0, oc.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: bs(Ms ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), os && (0, oc.jsx)("p", {
                  children: LE(bs, os)
                })]
              })]
            }), (0, oc.jsx)(KE.n, {
              onClick: Ks
            })]
          }), os && ks && (0, oc.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, oc.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, oc.jsx)(WE, {
                stored: Zs,
                cap: Us,
                netPerS: qs,
                cryo: Ms,
                rates: tE(bs, Ms, Ps, xs)
              })
            }), (0, oc.jsx)("div", {
              className: bn()("Baf2WaterThis", {
                Bad: ks.bad
              }),
              children: ks.text
            }), os.baf2WaterDriven && (0, oc.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, oc.jsx)(qn.e, {
                name: "bolt"
              }), bs(Ms ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Qs && (0, oc.jsx)("p", {
              className: "Baf2WaterNext",
              children: Qs
            }), (0, oc.jsx)(fE, {
              message: os
            })]
          })]
        })
      })
    }

    function XE(ss) {
      let {
        requests: ws,
        children: Gs
      } = ss;
      return (0, oc.jsx)(ME.Provider, {
        value: ws,
        children: (0, oc.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ss => {
            ss.repeat && "Enter" === ss.key && (ss.preventDefault(), ss.stopPropagation())
          },
          children: Gs
        })
      })
    }
    class AE {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ss, ws) {
        const Gs = this.get(ss);
        Gs && null === ws.opLeftMs && null === ws.fuelLeftMs && ws.status === Gs.status ? ws = {
          ...ws,
          opLeftMs: Gs.opLeftMs,
          fuelLeftMs: Gs.fuelLeftMs,
          burning: Gs.burning
        } : this.updates++, this.pos = ss, this.view = ws;
        for (const us of this.listeners) us()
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

    function dE(ss, ws, Gs, us) {
      return "noFuel" === ws && us && !Aw(yw[ss]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ws && !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ws && !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ws && !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ws && !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : iE(ws, Gs) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ss, ws) {
        const Gs = yw[ss];
        if ("noFuel" === ws && void 0 !== Gs.fuels) return Aw(Gs) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Gs.mobFarm && ("noInput" === ws || "badInput" === ws)) return `buildAFactory2Game:machineStatus_${ws}MobFarm`;
        if ("outputFull" === ws && (void 0 !== Gs.table || Gs.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ws && Rw(Gs)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Gs.cryoMade && ("noInput" === ws || "noOutlet" === ws || "fluidFull" === ws)) return `buildAFactory2Game:machineStatus_${ws}Mixer`;
        return `buildAFactory2Game:machineStatus_${ws}`
      }(ss, ws)
    }

    function iE(ss, ws) {
      return "noInput" === ss && null !== ws && void 0 !== ws && ws.input && ws.inputShort ? {
        input: ws.input,
        short: ws.inputShort
      } : null
    }

    function sJ(ss) {
      return Zn(ss) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ss.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function wJ(ss) {
      const ws = (0, vs.Oe)(ss);
      return `Baf2Pane Baf2Pane${ws.charAt(0).toUpperCase()}${ws.slice(1)}`
    }

    function GJ(ss, ws) {
      const [Gs, ns] = (0, us.useState)((() => ss.get(ws)));
      return (0, us.useEffect)((() => {
        ns(ss.get(ws));
        const Gs = ss.subscribe((() => {
          ns(ss.get(ws))
        }));
        return () => {
          Gs(), ss.forget(ws)
        }
      }), [ss, ...ws]), Gs
    }

    function uJ(ss, ws, Gs, us) {
      const ns = yw[ss],
        cs = ws && ns.couplable ? Tw(ns, Gs) : ns,
        Es = null !== us && fw(cs) ? function(ss, ws) {
          var Gs;
          return null !== (Gs = null !== ws && fw(ss) ? sG[ws] : void 0) && void 0 !== Gs ? Gs : ss.opMs
        }(cs, wG(us)) : cs.opMs;
      return Es === cs.opMs ? cs : {
        ...cs,
        opMs: Es
      }
    }

    function nJ(ss) {
      let {
        running: ws,
        opMs: Gs,
        opLeftMs: us,
        updateCount: ns
      } = ss;
      return (0, oc.jsx)("div", {
        className: bn()("Baf2MachineProgress", {
          Running: ws
        }),
        children: (0, oc.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Gs / 1e3 + "s",
            animationDelay: null === us ? void 0 : (us - Gs) / 1e3 + "s"
          }
        }, ns)
      })
    }

    function cJ(ss) {
      let {
        running: ws,
        leftMs: Gs,
        periodMs: us,
        updateCount: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), Es = Math.min(Math.max(null !== Gs && void 0 !== Gs ? Gs : 0, 0), us), Ks = ws && Es > 0, bs = cs("buildAFactory2Game:machineBarFuel");
      return (0, oc.jsx)("div", {
        className: bn()("Baf2FuelBurn", {
          Draining: Ks
        }),
        role: "img",
        title: bs,
        "aria-label": bs,
        children: (0, oc.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Ks ? {
            animationDuration: us / 1e3 + "s",
            animationDelay: (Es - us) / 1e3 + "s"
          } : {
            transform: `scaleY(${Es/us})`
          }
        }, ns)
      })
    }

    function EJ(ss, ws, Gs) {
      let [us, ns] = Gs;
      const cs = 1 !== us ? Pn(ws) : null;
      return {
        amount: us,
        have: ns,
        item: ss(cs || (0, vn.d)(ws))
      }
    }

    function JJ(ss) {
      return fw(ss) ? "buildAFactory2Game:machineBarMining" : Nw(ss) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ss.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function KJ(ss) {
      var ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs, qs, ks, Qs, Ms, ls, Cs;
      let {
        kind: ms,
        un: gs,
        store: rs,
        power: Ds,
        renderSlot: ys
      } = ss;
      const {
        t: Fs
      } = (0, xn.B)(), zs = GJ(rs, gs), Os = yw[ms], Is = null !== (ws = null === zs || void 0 === zs ? void 0 : zs.coupled) && void 0 !== ws && ws, es = null !== (Gs = null === zs || void 0 === zs ? void 0 : zs.couplerLevel) && void 0 !== Gs ? Gs : 1, Bs = uJ(ms, Is, es, null !== (us = null === zs || void 0 === zs || null === (ns = zs.dug) || void 0 === ns ? void 0 : ns.item) && void 0 !== us ? us : null), Hs = null !== (cs = null === zs || void 0 === zs ? void 0 : zs.status) && void 0 !== cs ? cs : null, Ts = null !== (Es = null === zs || void 0 === zs ? void 0 : zs.power) && void 0 !== Es ? Es : null, hs = null !== (Ks = null === zs || void 0 === zs ? void 0 : zs.opLeftMs) && void 0 !== Ks ? Ks : null, Ss = null !== (bs = null === zs || void 0 === zs ? void 0 : zs.dug) && void 0 !== bs ? bs : null, ts = null !== Ss && fw(Os) ? sG[null !== (os = wG(Ss.item)) && void 0 !== os ? os : ""] : void 0, Rs = void 0 === ts ? null : 6e4 / ts, Ws = null !== (Zs = null === zs || void 0 === zs ? void 0 : zs.powerCap) && void 0 !== Zs ? Zs : 4e3, Vs = null !== (Us = null === zs || void 0 === zs ? void 0 : zs.tier) && void 0 !== Us ? Us : null, Ls = void 0 !== Bs.powerMade, ps = null !== Os.fuelSlot ? ys(Os.fuelSlot) : null, vs = Hw(Os), Ys = !Is && !0 === (null === zs || void 0 === zs ? void 0 : zs.fuelFed), as = !Is && !0 === (null === zs || void 0 === zs ? void 0 : zs.fuelFeeds), fs = null !== Os.fuelSlot && !Is, Ns = null !== (Ps = null === zs || void 0 === zs ? void 0 : zs.fuelLeftMs) && void 0 !== Ps ? Ps : null, Xs = function(ss, ws, Gs) {
        var us;
        const ns = null === ws ? void 0 : dw[ws];
        return Math.max(null !== (us = null !== ns && void 0 !== ns ? ns : Gs) && void 0 !== us ? us : 0, ss.opMs)
      }(Bs, null !== (xs = null === zs || void 0 === zs ? void 0 : zs.burning) && void 0 !== xs ? xs : null, Ns), As = null !== (qs = null === zs || void 0 === zs ? void 0 : zs.fuelKeep) && void 0 !== qs ? qs : null, ds = null === Hs ? null : dE(ms, Hs, zs, Ys), is = null === Hs ? null : iE(Hs, zs);
      return (0, oc.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, oc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Fs((0, vn.d)(ms))
          }), Ss && (0, oc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Fs("Tree Cutter" === ms ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, oc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, oc.jsx)(kn.e, {
                itemName: Ss.item,
                amount: 0
              })
            }), (0, oc.jsx)(Qn.b, {
              text: Ss.name
            })]
          }), null !== Rs && (0, oc.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Fs("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Rs)
            })
          }), (null === zs || void 0 === zs ? void 0 : zs.field) && (0, oc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, oc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, oc.jsx)(kn.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), Fs("buildAFactory2Game:machineField", {
              planted: String(zs.field[0]),
              ripe: String(zs.field[1])
            })]
          }), (0, oc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, oc.jsxs)("div", {
              className: bn()("Baf2MachineColumn", {
                Baf2Burns: fs
              }),
              children: [null !== Bs.inputSlot && (0, oc.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, oc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fs(sJ(Bs))
                }), ys(Bs.inputSlot)]
              }), null !== Os.fuelSlot && !Is && (0, oc.jsxs)("div", {
                className: bn()("Baf2MachineSlot", {
                  Baf2FuelFed: Ys
                }),
                children: [(0, oc.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Ys && (0, oc.jsx)(qn.e, {
                    name: "fire"
                  }), Fs("buildAFactory2Game:machineFuel")]
                }), (0, oc.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, oc.jsx)(cJ, {
                    running: "running" === Hs,
                    leftMs: Ns,
                    periodMs: Xs,
                    updateCount: rs.updateCount
                  }), ps]
                })]
              }), null !== Os.fuelSlot && Is && (0, oc.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, oc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fs("buildAFactory2Game:machineFuel")
                }), (0, oc.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Fs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Fs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, oc.jsx)(qn.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, oc.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, oc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fs(JJ(Bs))
              }), (0, oc.jsx)(nJ, {
                running: "running" === Hs,
                opMs: Bs.opMs,
                opLeftMs: hs,
                updateCount: rs.updateCount
              })]
            }), Bs.outputSlots.length > 0 && (0, oc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, oc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fs("buildAFactory2Game:machineOutput")
              }), (0, oc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Bs.outputSlots.map((ss => (0, oc.jsx)("div", {
                  children: ys(ss)
                }, ss)))
              })]
            }), null !== Ts && Ls && (0, oc.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, oc.jsx)("div", {
                style: {
                  height: 100 * Ts / Ws + "%"
                }
              })
            })]
          }), fs && null !== As && (0, oc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, oc.jsx)(qn.e, {
              name: "arrows-rotate"
            }), Fs(Nw(Bs) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(As)
            })]
          }), (Ys || as) && (0, oc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, oc.jsx)(qn.e, {
              name: "fire"
            }), Fs(Ys ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Os.couplable && (0, oc.jsx)(OE, {
            kind: ms,
            tier: Vs,
            coupled: Is,
            level: es,
            slot: vs === Os.fuelSlot ? ps : null !== vs ? ys(vs) : null
          }), null !== Ts && !Ls && !0 === (null === zs || void 0 === zs ? void 0 : zs.reactorPowered) && (0, oc.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Fs("buildAFactory2Game:machineReactorPowered")
          }), null !== Ts && !Ls && !0 !== (null === zs || void 0 === zs ? void 0 : zs.reactorPowered) && (0, oc.jsx)(xE, {
            stored: Ts,
            cap: Ws,
            rates: null !== (ks = null === zs || void 0 === zs ? void 0 : zs.powerRates) && void 0 !== ks ? ks : null
          }), (null === zs || void 0 === zs ? void 0 : zs.water) && (0, oc.jsx)(VE, {
            water: zs.water,
            at: gs,
            side: zs.cryo ? "waterIn" : null
          }), (null === zs || void 0 === zs ? void 0 : zs.cryo) && (0, oc.jsx)(VE, {
            water: zs.cryo,
            at: gs,
            side: "cryoOut"
          }), null !== zs && void 0 !== zs && zs.inertCoupler ? (0, oc.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Fs("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, vn.e)(Fs, zs.inertCoupler)
            })
          }) : null !== ds && (0, oc.jsx)("div", {
            className: bn()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Hs
            }),
            children: Fs(ds, is ? EJ(Fs, is.input, is.short) : void 0)
          })]
        }), (0, oc.jsxs)("div", {
          className: bn()("Baf2MachineSide", {
            Baf2SynthSide: Rw(Os)
          }),
          children: [Rw(Os) && (0, oc.jsx)(FE, {
            un: gs,
            taught: null !== (Qs = null === zs || void 0 === zs ? void 0 : zs.taught) && void 0 !== Qs ? Qs : null
          }, gs.join(",")), Ls && (0, oc.jsx)(kE, {
            kind: ms,
            def: Bs,
            un: gs,
            power: Ds,
            stored: null !== Ts && void 0 !== Ts ? Ts : 0,
            cap: Ws
          }), sw(Os) && (0, oc.jsx)(rE, {
            un: gs,
            input: null !== (Ms = null === zs || void 0 === zs ? void 0 : zs.input) && void 0 !== Ms ? Ms : null,
            drops: null !== (ls = null === zs || void 0 === zs ? void 0 : zs.farm) && void 0 !== ls ? ls : null,
            seconds: String(Bs.opMs / 1e3)
          }), !Ls && !sw(Os) && !Rw(Os) && (0, oc.jsx)(Lc, {
            kind: ms,
            def: Bs,
            input: null !== (Cs = null === zs || void 0 === zs ? void 0 : zs.input) && void 0 !== Cs ? Cs : null,
            tier: null !== Vs && void 0 !== Vs ? Vs : 1,
            noSeeds: !0 === (null === zs || void 0 === zs ? void 0 : zs.noSeeds)
          })]
        })]
      })
    }

    function jJ(ss, ws, Gs, us) {
      var ns;
      const cs = yw[ss],
        Es = [cs.inputSlot, cs.fuelSlot, ...null !== (ns = cs.inputSlots) && void 0 !== ns ? ns : []].filter((ss => null !== ss));
      return {
        render: ns => {
          let {
            un: cs,
            renderSlot: Es
          } = ns;
          return (0, oc.jsx)(XE, {
            requests: us,
            children: (0, oc.jsx)(KJ, {
              kind: ss,
              un: cs,
              store: ws,
              power: Gs,
              renderSlot: Es
            })
          })
        },
        quickMoveRange: Es.length > 0 ? [Math.min(...Es), Math.max(...Es) + 1] : [0, 0],
        className: wJ(ss)
      }
    }
    const bJ = "Assembler";

    function oJ(ss) {
      var ws, Gs, us, ns, cs, Es, Ks, bs, os;
      let {
        un: Zs,
        store: Us,
        renderSlot: Ps
      } = ss;
      const {
        t: xs
      } = (0, xn.B)(), qs = GJ(Us, Zs), ks = null !== (ws = null === qs || void 0 === qs ? void 0 : qs.tier) && void 0 !== ws ? ws : 1, Qs = null !== (Gs = null === qs || void 0 === qs ? void 0 : qs.taught) && void 0 !== Gs ? Gs : null, Ms = pw(bJ, {
        coupled: !1,
        taught: Qs
      }), ls = null !== (us = Ms.bench) && void 0 !== us ? us : null, Cs = null !== (ns = null === qs || void 0 === qs ? void 0 : qs.status) && void 0 !== ns ? ns : null, ms = null !== (cs = null === qs || void 0 === qs ? void 0 : qs.power) && void 0 !== cs ? cs : null, gs = null !== (Es = null === qs || void 0 === qs ? void 0 : qs.powerCap) && void 0 !== Es ? Es : 4e3;
      return (0, oc.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, oc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: xs((0, vn.d)(bJ))
          }), ls && (0, oc.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [xs("buildAFactory2Game:benchMakes"), (0, oc.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, oc.jsx)(kn.e, {
                itemName: ls.output,
                amount: 0
              })
            }), (null === qs || void 0 === qs ? void 0 : qs.taughtName) && (0, oc.jsx)(Qn.b, {
              text: qs.taughtName
            }), ls.outputAmount > 1 && (0, oc.jsxs)("span", {
              children: ["\xd7", ls.outputAmount]
            })]
          }), !ls && (0, oc.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: xs("buildAFactory2Game:benchTeachHint")
          }), (0, oc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, oc.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Ks = Ms.inputSlots) && void 0 !== Ks ? Ks : []).map(((ss, ws) => {
                const Gs = null === ls || void 0 === ls ? void 0 : ls.inputs[ws];
                return (0, oc.jsxs)("div", {
                  className: bn()("Baf2BenchInput", {
                    Spare: !Gs
                  }),
                  children: [(0, oc.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Ps(ss), Gs && (0, oc.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, oc.jsx)(kn.e, {
                        itemName: Gs.item,
                        amount: 0
                      })
                    })]
                  }), (0, oc.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Gs ? `\xd7${Gs.amount}` : "\xa0"
                  })]
                }, ss)
              }))
            }), (0, oc.jsx)(nJ, {
              running: "running" === Cs,
              opMs: Ms.opMs,
              opLeftMs: null !== (bs = null === qs || void 0 === qs ? void 0 : qs.opLeftMs) && void 0 !== bs ? bs : null,
              updateCount: Us.updateCount
            }), (0, oc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, oc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: xs("buildAFactory2Game:machineOutput")
              }), (0, oc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Ms.outputSlots.map((ss => (0, oc.jsx)("div", {
                  children: Ps(ss)
                }, ss)))
              })]
            })]
          }), null !== ms && (0, oc.jsx)(xE, {
            stored: ms,
            cap: gs,
            rates: null !== (os = null === qs || void 0 === qs ? void 0 : qs.powerRates) && void 0 !== os ? os : null
          }), null !== Cs && (0, oc.jsx)("div", {
            className: bn()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Cs
            }),
            children: xs(dE(bJ, Cs, qs, !1))
          }), ls && ls.inputs.length > 1 && (0, oc.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: xs("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, oc.jsx)(vc, {
            taught: Qs,
            tier: ks
          }), ls && (0, oc.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: xs("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function ZJ(ss) {
      var ws;
      const Gs = null !== (ws = yw[bJ].inputSlots) && void 0 !== ws ? ws : [];
      return {
        render: ws => {
          let {
            un: Gs,
            renderSlot: us
          } = ws;
          return (0, oc.jsx)(oJ, {
            un: Gs,
            store: ss,
            renderSlot: us
          })
        },
        quickMoveRange: [Math.min(...Gs), Math.max(...Gs) + 1],
        className: wJ(bJ)
      }
    }
    var UJ = Gs(100),
      PJ = Gs(1311),
      xJ = Gs(3603);
    const qJ = 600,
      kJ = .5,
      QJ = 4,
      MJ = 1200,
      lJ = 140,
      CJ = 100,
      mJ = 32,
      gJ = 16,
      rJ = 100.5,
      DJ = 90,
      yJ = 1.5,
      FJ = 50;

    function zJ(ss) {
      switch (gG(ss)) {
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
    const OJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function IJ(ss) {
      const ws = Math.ceil(60 * ss / CJ);
      return {
        fuel: Math.max(mJ, ws),
        waste: Math.max(gJ, ws)
      }
    }

    function eJ(ss, ws, Gs) {
      const [us, ns, cs] = [ss - 2, ws - 2, Gs - 2];
      return 2 * (us * ns + ns * cs + cs * us) * lJ
    }

    function BJ(ss, ws, Gs) {
      return Math.max(0, ss - 2) * Math.max(0, ws - 2) * Math.max(0, Gs - 2)
    }

    function HJ(ss, ws) {
      const [Gs, us, ns] = ss, cs = Gs * us * ns, Es = new Float32Array(cs);
      let Ks = 0,
        bs = 0,
        os = 0,
        Zs = 0,
        Us = 0;
      const Ps = (ss, cs, Es) => ss < 0 || ss >= Gs || cs < 0 || cs >= us || Es < 0 || Es >= ns ? 0 : ws[(cs * ns + Es) * Gs + ss];
      for (let Qs = 0; Qs < us; Qs++)
        for (let ss = 0; ss < ns; ss++)
          for (let us = 0; us < Gs; us++) {
            const cs = (Qs * ns + ss) * Gs + us,
              xs = ws[cs];
            if (1 === xs) {
              Ks++;
              let ws = 0;
              for (const [Gs, ns, cs] of OJ) {
                const Es = Ps(us + Gs, Qs + ns, ss + cs);
                1 !== Es && 2 !== Es || ws++
              }
              Es[cs] = qJ * (1 + kJ * Math.min(ws, QJ)), Zs += Es[cs]
            } else if (2 === xs) bs++;
            else if (3 === xs) {
              os++;
              OJ.some((ws => {
                let [Gs, ns, cs] = ws;
                return 1 === Ps(us + Gs, Qs + ns, ss + cs)
              })) && (Us += MJ)
            }
          }
      const xs = eJ(Gs + 2, us + 2, ns + 2),
        qs = Math.min(Zs, Us, xs),
        ks = Ks > 0 ? Zs * CJ / Ks : 0;
      return {
        rods: Ks,
        graphite: bs,
        channels: os,
        fuelHeat: Zs,
        cooling: Us,
        size: xs,
        max: qs,
        vol: cs,
        powerPerUnit: ks,
        pelletsPerMin: ks > 0 ? qs / ks * 60 : 0,
        waterPerS: qs * Kw.n,
        rodHeat: Es
      }
    }
    const TJ = 0,
      hJ = 1,
      SJ = 6,
      tJ = 7,
      RJ = 8;

    function WJ(ss, ws) {
      const [Gs, us, ns] = ss, cs = new Uint8Array(Gs * us * ns), Es = (ss, cs, Es) => ss < 0 || ss >= Gs || cs < 0 || cs >= us || Es < 0 || Es >= ns ? 0 : ws[(cs * ns + Es) * Gs + ss];
      for (let Ks = 0; Ks < us; Ks++)
        for (let ss = 0; ss < ns; ss++)
          for (let us = 0; us < Gs; us++) {
            const bs = (Ks * ns + ss) * Gs + us,
              os = ws[bs];
            if (1 === os) {
              let ws = 0;
              for (const [Gs, ns, cs] of OJ) {
                const bs = Es(us + Gs, Ks + ns, ss + cs);
                ws += 1 === bs || 2 === bs ? 1 : 0
              }
              cs[bs] = hJ + Math.min(ws, QJ)
            } else if (3 === os) {
              const ws = OJ.some((ws => {
                let [Gs, ns, cs] = ws;
                return 1 === Es(us + Gs, Ks + ns, ss + cs)
              }));
              cs[bs] = ws ? SJ : tJ
            } else 2 === os && (cs[bs] = RJ)
          }
      return cs
    }

    function VJ(ss) {
      return ss.fuelHeat <= ss.cooling && ss.fuelHeat <= ss.size ? "fuel" : ss.cooling <= ss.size ? "cooling" : "size"
    }
    const LJ = DJ;

    function pJ(ss, ws, Gs) {
      return Math.round(ss * ws * Gs * 25e3 * (1 + .25 * (Math.min(ss, ws, Gs) - 2)))
    }

    function vJ(ss) {
      return Math.max(0, Math.min(Kw.f, ss))
    }

    function YJ(ss, ws, Gs) {
      const us = ws * vJ(Gs);
      return ss <= 0 ? 0 : us > 0 ? Math.min(200, 100 * ss / us) : 200
    }

    function aJ(ss, ws) {
      const Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? yJ : 1;
      return Math.min(ss.fuelHeat * Gs, ss.cooling * vJ(ws), ss.size * Gs)
    }

    function fJ(ss) {
      return 2 + ss / 10
    }
    const NJ = "buildAFactory2Game:";

    function XJ(ss) {
      var ws;
      return null !== (ws = ss.baf2RxMood) && void 0 !== ws ? ws : function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Gs = [
          ["calm", 50],
          ["warm", LJ],
          ["hot", rJ]
        ];
        for (const [us, ns] of Gs)
          if (ss < ns + (us === ws ? 3 : 0)) return us;
        return "alarm"
      }(ss.baf2RxHeat)
    }
    const AJ = 120;

    function dJ(ss) {
      const ws = ss.baf2RxState;
      if ("running" === ws && ss.baf2RxHeat > rJ) return {
        label: `${NJ}rxState_tooHot`,
        tone: "bad",
        fix: `${NJ}rxFix_tooHot`
      };
      switch (ws) {
        case "running":
          return {
            label: `${NJ}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${NJ}rxState_idle`, tone: "off", fix: `${NJ}rxFix_idle`
          };
        case "scram":
          return {
            label: `${NJ}rxState_scram`, tone: "off", fix: ss.baf2RxHeat < FJ ? `${NJ}rxFix_scramCool` : `${NJ}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${NJ}rxState_${ws}`, tone: "off", fix: `${NJ}rxFix_${ws}`
          };
        case "melted":
          return {
            label: `${NJ}rxState_melted`, tone: "bad", fix: `${NJ}rxFix_melted`
          };
        default:
          return {
            label: `${NJ}rxState_${ws}`, tone: "warn", fix: `${NJ}rxFix_${ws}`
          }
      }
    }

    function iJ(ss) {
      const [ws, Gs, us] = ss.baf2RxStats;
      return {
        fuelHeat: ws,
        cooling: Gs * (ss.baf2RxCryo ? Math.max(1, vJ(ss.baf2RxWater / 100)) : 1),
        size: us
      }
    }

    function sK(ss) {
      var ws;
      const Gs = "idle" === ss.baf2RxState || "running" === ss.baf2RxState && ss.baf2RxHeat <= rJ || "scram" === ss.baf2RxState && ss.baf2RxHeat < FJ;
      if (0 === (ss.baf2RxFlags & ps) || !ss.baf2RxFormed || !Gs) return null;
      const {
        fuelHeat: us,
        cooling: ns,
        size: cs
      } = iJ(ss), Es = Math.min(us, ns, cs), Ks = VJ({
        fuelHeat: us,
        cooling: ns,
        size: cs
      }), bs = "cooling" === Ks && !0 === ss.baf2RxCryoOpen && !ss.baf2RxCryo, os = null !== (ws = ss.baf2RxCells) && void 0 !== ws ? ws : "", Zs = ("fuel" === Ks || "cooling" === Ks && !0 === ss.baf2RxCryo) && os.length > 0 && !os.includes(String(0)), Us = bs ? "Cryo" : "scram" === ss.baf2RxState ? "Off" : "";
      return Es < 12e3 ? {
        key: `${NJ}rxGrow_${Zs?"full":Ks}${Us}`,
        amount: Es
      } : null
    }

    function wK(ss, ws) {
      return ss[0] === ws[0] && ss[1] === ws[1] && ss[2] === ws[2]
    }

    function GK(ss) {
      return [...ss].sort(((ss, ws) => Number(ws[2] < ws[1]) - Number(ss[2] < ss[1])))
    }

    function uK(ss, ws) {
      return ws.some((ws => {
        let [Gs, us] = ws;
        return !(us <= 0) && ["edge", "cap", "wall", "inside"].some((ws => Gs === dG(ss, ws)))
      }))
    }

    function nK(ss, ws, Gs) {
      const us = ss.baf2RxFuel - ss.baf2RxPu > 0 ? Gs : 0;
      return {
        full: ss.baf2RxWaste > ws - 3,
        fullInS: us > 0 ? Math.max(0, ws - ss.baf2RxWaste) / us : null
      }
    }
    const cK = {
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

    function EK(ss) {
      return JK[ss]
    }
    const JK = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function KK(ss) {
      let [ws, Gs, us] = ss;
      return Math.ceil(eJ(ws, Gs, us) * Kw.n)
    }

    function jK(ss, ws) {
      return "battery" === ss ? ws[0] * ws[1] * ws[2] : function(ss) {
        let [ws, Gs, us] = ss;
        return ws * Gs * us - Math.max(0, ws - 2) * Math.max(0, Gs - 2) * Math.max(0, us - 2)
      }(ws) - 1
    }

    function bK(ss) {
      const ws = Math.max(0, ss);
      if (ws < 10) return String(Math.round(10 * ws) / 10);
      if (ws < 1e4) return Math.round(ws).toLocaleString("en-US");
      if (ws < 1e6) return `${ws<1e5?(Math.floor(ws/100)/10).toFixed(1):Math.floor(ws/1e3)}k`;
      const Gs = ws / 1e6;
      return `${Gs<10?(Math.floor(100*Gs)/100).toFixed(2):Gs<100?(Math.floor(10*Gs)/10).toFixed(1):Math.floor(Gs)}M`
    }

    function oK(ss) {
      return ss <= 0 ? "0" : ss >= 10 ? String(Math.round(ss)) : ss.toFixed(ss >= 1 ? 1 : 2)
    }

    function ZK(ss) {
      const ws = vG(ss, 0),
        Gs = vG(ss, WG(ss) - 1);
      return {
        lo: [Math.min(ws[0], Gs[0]), Math.min(ws[1], Gs[1]), Math.min(ws[2], Gs[2])],
        hi: [Math.max(ws[0], Gs[0]) + 1, Math.max(ws[1], Gs[1]) + 1, Math.max(ws[2], Gs[2]) + 1]
      }
    }
    const UK = "buildAFactory2Game:",
      PK = [`${UK}colNorth`, `${UK}colEast`, `${UK}colSouth`, `${UK}colWest`];

    function xK(ss) {
      return function(ss) {
        if (!Number.isFinite(ss)) return "";
        const ws = Math.max(1, Math.round(ss));
        if (ws < 60) return `${ws}s`;
        const Gs = ws % 60;
        return 0 === Gs ? ws / 60 + "m" : `${Math.floor(ws/60)}m ${Gs}s`
      }(function(ss) {
        const ws = iG.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ss))];
        return ws > 0 ? iG.NOVA_FOCUS / ws : 1 / 0
      }(ss))
    }

    function qK(ss) {
      const ws = Math.abs(Math.round(ss));
      return ws < 1e3 ? Math.round(ss).toLocaleString("en-US") : ws < 1e6 ? `${ws<1e5?(ss/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ss/1e3)}k` : `${(ss/1e6).toFixed(ws<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function kK(ss, ws, Gs) {
      if (cu(ws) >= 0) {
        const ws = function(ss, ws) {
          return ss.find((ss => {
            let {
              focus: Gs
            } = ss;
            return Gs[0] === ws[0] && Gs[2] === ws[2] && (ws[1] === Gs[1] || ws[1] === Gs[1] - 1)
          }))
        }(ss, Gs);
        if (!ws) return null;
        const ns = function(ss) {
          let ws = 0,
            Gs = 0;
          for (let us = 0; us < 4; us++) ws += ss.laser[us] ? 1 : 0, Gs += ss.live[us] ? 1 : 0;
          return {
            lasers: ws,
            live: Gs,
            focusPerS: iG.FOCUS_BY_LASERS[Gs],
            drawPerS: iG.LASER_DRAW * Gs
          }
        }({
          laser: ws.lasers,
          live: ws.live
        });
        if (0 === ns.lasers || "noLasers" === ws.state) return {
          key: `${UK}lookColNoLasers`
        };
        if (0 === ns.live) return {
          key: `${UK}lookColOff_blocked`
        };
        if (!(ws.on && ns.live > 0) && ("running" !== (us = ws.state) && "slowed" !== us)) return {
          key: `${UK}lookColOff_${ws.state}`
        };
        if (ns.live < ns.lasers) return {
          key: `${UK}lookColLasersSome`,
          params: {
            lasers: String(ns.lasers),
            live: String(ns.live)
          }
        };
        const cs = ws.open.filter(Boolean).length;
        return cs < 4 ? {
          key: `${UK}lookColLasersSpots`,
          params: {
            live: String(ns.live),
            spots: String(cs),
            time: xK(ns.live)
          }
        } : {
          key: `${UK}lookColLasers`,
          params: {
            live: String(ns.live),
            time: xK(ns.live)
          }
        }
      }
      var us;
      if (!Eu(ws)) return null;
      const ns = function(ss, ws) {
        for (const Gs of ss) {
          const ss = bu(Gs.focus, [ws[0], ws[1], ws[2]]);
          if (ss && ss.YE === iG.LASER_D && Gs.lasers[ss.dir]) return {
            entry: Gs,
            dir: ss.dir
          }
        }
        return null
      }(ss, Gs);
      if (!ns) return {
        key: `${UK}lookLaserNoCollider`
      };
      const {
        entry: cs,
        dir: Es
      } = ns;
      return cs.open[Es] ? cs.live[Es] ? {
        key: cs.on ? `${UK}lookLaserFiring` : `${UK}lookLaserReady`
      } : {
        key: `${UK}lookLaserBlocked`
      } : {
        key: `${UK}lookLaserClosed`
      }
    }

    function QK(ss, ws) {
      const Gs = [];
      for (let us = 1; us < iG.LASER_D; us++) ss & 1 << ws * (iG.LASER_D - 1) + us - 1 && Gs.push(us);
      return Gs
    }
    const MK = {
      firing: `${UK}colSlotFiring`,
      ready: `${UK}colSlotReady`,
      blocked: `${UK}colSlotBlocked`,
      empty: `${UK}colSlotEmpty`,
      closed: `${UK}colSlotClosed`
    };

    function lK(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const cs = Zw(ss),
        Es = Zw(ws),
        Ks = Zw(Gs),
        bs = Ks.filter(Boolean).length,
        os = cs.filter(Boolean).length,
        Zs = [0, 1, 2, 3].map((ss => Es[ss] ? cs[ss] ? Ks[ss] ? us ? "firing" : "ready" : "blocked" : (ss => QK(ns, ss).length > 0)(ss) ? "blocked" : "empty" : "closed")),
        Us = Zs.indexOf("blocked"),
        Ps = Us < 0 && os > 0 ? Zs.indexOf("empty") : -1;
      return Zs.map(((ss, ws) => {
        const Gs = ws === Us ? {
          key: `${UK}colSlotClear`
        } : ws === Ps ? {
          key: `${UK}colSlotAdd`,
          params: {
            time: xK(Math.min(4, bs + 1))
          }
        } : null;
        return {
          dir: ws,
          tone: ss,
          title: {
            key: "blocked" !== ss || cs[ws] ? MK[ss] : `${UK}colSlotGap`,
            keys: {
              dir: PK[ws]
            }
          },
          hint: Gs
        }
      }))
    }

    function CK(ss) {
      var ws;
      return "noPower" === ss.baf2ColState && ss.baf2ColRxState ? dJ({
        baf2RxState: ss.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ws = ss.baf2ColRxHeat) && void 0 !== ws ? ws : 0
      }) : null
    }

    function mK(ss) {
      const ws = Zw(ss.baf2ColSpots).filter(Boolean).length,
        Gs = Zw(ss.baf2ColLive);
      let us = 0,
        ns = 0;
      return Zw(ss.baf2ColLasers).forEach(((ss, ws) => {
        ss && (us++, ns += Gs[ws] ? 0 : 1)
      })), ns > 0 ? {
        key: `${UK}colSubSome`,
        params: {
          blocked: String(ns),
          lasers: String(us)
        }
      } : ws < 4 ? {
        key: `${UK}colSubSpots`,
        params: {
          lasers: String(us),
          spots: String(ws)
        }
      } : {
        key: `${UK}colSub`,
        params: {
          lasers: String(us)
        }
      }
    }

    function gK(ss) {
      const ws = CK(ss);
      if ("idle" === ss.baf2ColRxState && ws) return {
        key: `${UK}colState_noPowerIdle`
      };
      if (ws) return {
        key: `${UK}colState_noPowerReactor`,
        keys: {
          state: ws.label
        }
      };
      if ("noInput" !== ss.baf2ColState) return {
        key: `${UK}colState_${ss.baf2ColState}`
      };
      const Gs = String(Math.max(0, iG.NOVA_SA - ss.baf2ColSa)),
        us = String(Math.max(0, iG.NOVA_GD - ss.baf2ColGd));
      return "0" !== Gs && "0" !== us ? {
        key: `${UK}colState_noInput`,
        params: {
          sa: Gs,
          gd: us
        }
      } : "0" !== Gs ? {
        key: `${UK}colState_noStarAlloy`,
        params: {
          sa: Gs
        }
      } : "0" !== us ? {
        key: `${UK}colState_noGlowDust`,
        params: {
          gd: us
        }
      } : {
        key: `${UK}colState_running`
      }
    }

    function rK(ss) {
      return ss.baf2ColP < 0 ? `${UK}colNext` : function(ss) {
        const ws = ss.baf2ColState;
        return ss.baf2ColP >= 0 && ("blocked" === ws || "noLasers" === ws || "noPower" === ws)
      }(ss) ? `${UK}colStalled` : null === DK(ss) ? `${UK}colMaking` : `${UK}colNovaIn`
    }

    function DK(ss) {
      if (ss.baf2ColP < 0 || ss.baf2ColWant <= 0) return null;
      const ws = ss.baf2ColFocusPerS * Math.min(1, ss.baf2ColDraw / ss.baf2ColWant);
      return ws > 0 ? Math.max(0, iG.NOVA_FOCUS - ss.baf2ColP) / ws : null
    }

    function yK(ss, ws) {
      const Gs = [];
      for (let us = 1; us <= 3; us++) {
        const ns = [ss[0], ss[1] - us, ss[2]];
        if (!ws(ns)) return Gs;
        Gs.push(ns)
      }
      return []
    }

    function FK(ss, ws) {
      const Gs = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let us = 0; us < 4; us++) {
        const ns = us,
          cs = ju(ss.focus, ns, iG.LASER_D);
        if (ss.lasers[us] || !ss.open[us] || !ws(cs)) continue;
        const Es = [];
        for (let Gs = 1; Gs < iG.LASER_D; Gs++) {
          const us = ju(ss.focus, ns, Gs);
          ws(us) || Es.push(us)
        }
        Gs.supports.push(...yK(cs, ws)), 0 === Es.length ? Gs.free.push(cs) : (Gs.blocked.push(cs), Gs.gaps.push(...Es))
      }
      return Gs
    }
    const zK = iG.LASER_D - .25,
      OK = 4,
      IK = 2,
      eK = 16;
    const BK = {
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
        blendMode: xJ.e.Standard,
        soft: !0
      },
      HK = {
        green: BK,
        pink: {
          ...BK,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function TK(ss, ws) {
      const Gs = {
        ...ws.params
      };
      for (const [ns, cs] of Object.entries(null !== (us = ws.keys) && void 0 !== us ? us : {})) {
        var us;
        Gs[ns] = ss(cs)
      }
      return Gs
    }
    const hK = "buildAFactory2Game:",
      SK = 2 * iG.LASER_D + 1,
      tK = iG.LASER_D;

    function RK(ss) {
      return ss(`${hK}colFocusTip`, {
        need: qK(iG.NOVA_FOCUS)
      })
    }

    function WK(ss, ws) {
      return ss(ws.key, TK(ss, ws))
    }

    function VK(ss) {
      const ws = ss.getStatus();
      return {
        status: ws,
        entry: ws ? ss.entryAtRoot(ws.baf2ColAt) : void 0
      }
    }

    function LK(ss, ws) {
      return {
        left: 100 * (tK + ss) / SK + "%",
        top: 100 * (tK + ws) / SK + "%"
      }
    }

    function pK(ss) {
      let {
        status: ws,
        entry: Gs
      } = ss;
      const us = Zw(ws.baf2ColLasers),
        ns = Zw(ws.baf2ColSpots),
        cs = Zw(ws.baf2ColLive),
        Es = !0 === (null === Gs || void 0 === Gs ? void 0 : Gs.on),
        Ks = iG.LASER_D,
        bs = [];
      for (let xs = 0; xs < 4; xs++) {
        const [ss, , ws] = Ku[xs];
        if (cs[xs]) {
          const Gs = 100 * (Ks - 1) / SK,
            us = ss + ws > 0 ? 100 * (tK + 1) / SK : 100 * (tK - (Ks - 1)) / SK,
            ns = 100 * (tK + .35) / SK,
            cs = 30 / SK,
            os = 0 !== ss ? {
              left: `${us}%`,
              width: `${Gs}%`,
              top: `${ns}%`,
              height: `${cs}%`
            } : {
              top: `${us}%`,
              height: `${Gs}%`,
              left: `${ns}%`,
              width: `${cs}%`
            };
          bs.push((0, oc.jsx)("i", {
            className: bn()("Baf2ColDiagramBeam", {
              Off: !Es
            }),
            style: os
          }, `beam${xs}`))
        }
        const Gs = us[xs] ? "Baf2ColDiagramLaser" : ns[xs] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        bs.push((0, oc.jsx)("i", {
          className: Gs,
          style: LK(ss * Ks, ws * Ks)
        }, `spot${xs}`))
      }
      for (let xs = 0; xs < 4; xs++) {
        if (us[xs] || !ns[xs]) continue;
        const [ss, , Gs] = Ku[xs];
        for (const us of QK(null !== (os = ws.baf2ColGaps) && void 0 !== os ? os : 0, xs)) {
          var os;
          bs.push((0, oc.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: LK(ss * us, Gs * us)
          }, `gap${xs},${us}`))
        }
      }
      for (const [xs, , qs] of null !== (Zs = null === Gs || void 0 === Gs ? void 0 : Gs.blockers) && void 0 !== Zs ? Zs : []) {
        var Zs, Us, Ps;
        const ss = xs - (null !== (Us = null === Gs || void 0 === Gs ? void 0 : Gs.focus[0]) && void 0 !== Us ? Us : 0),
          ws = qs - (null !== (Ps = null === Gs || void 0 === Gs ? void 0 : Gs.focus[2]) && void 0 !== Ps ? Ps : 0);
        bs.push((0, oc.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: LK(ss, ws)
        }, `block${ss},${ws}`))
      }
      return (0, oc.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [bs, (0, oc.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function vK(ss) {
      let {
        status: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), us = Zw(ws.baf2ColLive).filter(Boolean).length;
      return (0, oc.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, oc.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: RK(Gs),
          children: Gs(`${hK}colLadder`)
        }), (0, oc.jsx)("ul", {
          children: [1, 2, 3, 4].map((ss => (0, oc.jsx)("li", {
            className: bn()({
              On: ss === us
            }),
            children: Gs(`${hK}colLadderChip`, {
              lasers: String(ss),
              time: xK(ss)
            })
          }, ss)))
        })]
      })
    }

    function YK(ss) {
      let {
        item: ws,
        held: Gs,
        need: us,
        cap: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), Es = Math.min(Gs, us);
      return (0, oc.jsxs)("li", {
        className: bn()("Baf2ColTile", {
          Short: Gs < us
        }),
        children: [(0, oc.jsx)(aK, {
          item: ws
        }), (0, oc.jsx)("b", {
          className: "Baf2ColTileValue",
          children: cs(`${hK}colOutOf`, {
            amount: String(Es),
            cap: String(us)
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, oc.jsx)("i", {
            style: {
              width: 100 * Es / us + "%"
            }
          })
        }), Gs > us && (0, oc.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: cs(`${hK}colIntakeHeld`, {
            amount: String(Gs),
            cap: String(ns)
          })
        })]
      })
    }

    function aK(ss) {
      let {
        item: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)();
      return (0, oc.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, oc.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, vn.e)(Gs, ws)
        })]
      })
    }

    function fK(ss) {
      switch (ss.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function NK(ss) {
      var ws, Gs, ns;
      let {
        store: cs,
        close: Es
      } = ss;
      const {
        t: Ks
      } = (0, xn.B)(), bs = lE(), {
        status: os,
        entry: Zs
      } = function(ss) {
        const [ws, Gs] = (0, us.useState)((() => VK(ss)));
        return (0, us.useEffect)((() => (Gs(VK(ss)), ss.subscribe((() => {
          Gs(VK(ss))
        })))), [ss]), ws
      }(cs), [Us, Ps] = (0, us.useState)(null), xs = null === os || void 0 === os ? void 0 : os.baf2ColHold;
      (0, us.useEffect)((() => {
        Ps(null)
      }), [xs]);
      const qs = (0, us.useRef)({
          p: -1,
          n: 0
        }),
        ks = null !== (ws = null === os || void 0 === os ? void 0 : os.baf2ColP) && void 0 !== ws ? ws : -1;
      ks < qs.current.p && qs.current.n++, qs.current.p = ks;
      const Qs = (0, us.useRef)(null),
        [Ms] = (0, us.useState)((() => {
          return (ss = cs.heldAtOpen()) === Gu || ss === uu ? {
            key: `${UK}colBeltItIn`,
            item: ss
          } : null;
          var ss
        }));
      if (!os) return null;
      const ls = os.baf2ColMember,
        Cs = os.baf2ColP >= 0,
        ms = function(ss, ws) {
          if (ss.baf2ColP >= 0 && ss.baf2ColDraw > 0) {
            const ws = ss.baf2ColWant > 0 ? Math.min(1, ss.baf2ColDraw / ss.baf2ColWant) : 0;
            return {
              focus: ss.baf2ColFocusPerS * ws,
              draw: ss.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ss.baf2ColState && ws && ws.draw > 0 ? {
            ...ws,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(os, Qs.current);
      Qs.current = ms.draw > 0 ? ms : null;
      const gs = "slowed" === os.baf2ColState || "noPower" === os.baf2ColState,
        rs = DK(os),
        Ds = null !== Us && void 0 !== Us ? Us : os.baf2ColHold,
        ys = function(ss) {
          var ws, Gs;
          return "idle" === ss.baf2ColRxState ? null : null !== (ws = null === (Gs = CK(ss)) || void 0 === Gs ? void 0 : Gs.fix) && void 0 !== ws ? ws : null
        }(os),
        Fs = null === ys && null === Ms ? function(ss) {
          var ws;
          const Gs = ss.baf2ColSentTo;
          if (!Gs) return null;
          const us = null !== (ws = ss.baf2ColSentHeld) && void 0 !== ws ? ws : null;
          return {
            key: null === us ? `${UK}colNovaSentToMachine` : `${UK}colNovaSentTo`,
            target: Gs,
            held: us
          }
        }(os) : null,
        zs = Cs ? Ks(`${hK}colFocusOf`, {
          focus: qK(os.baf2ColP),
          need: qK(iG.NOVA_FOCUS)
        }) : null;
      return (0, oc.jsx)(JE.b, {
        close: Es,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, oc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, oc.jsx)(kn.e, {
                  itemName: su,
                  amount: 0
                })
              }), (0, oc.jsxs)("div", {
                children: [(0, oc.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, vn.e)(Ks, su)
                }), (0, oc.jsx)("p", {
                  children: WK(Ks, mK(os))
                })]
              })]
            }), (0, oc.jsx)(KE.n, {
              onClick: Es
            })]
          }), (0, oc.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, oc.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, oc.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, oc.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Ks(rK(os), {
                    time: null === rs ? "" : jc(Ks, rs)
                  })
                }), (0, oc.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, oc.jsx)("i", {
                    style: {
                      width: (Cs ? 100 * os.baf2ColP / iG.NOVA_FOCUS : 0) + "%"
                    }
                  }, qs.current.n)
                }), (0, oc.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, oc.jsxs)("span", {
                    title: RK(Ks),
                    children: [(0, oc.jsx)("b", {
                      children: qK(ms.focus)
                    }), " ", Ks(`${hK}colFocusPerS`)]
                  }), (0, oc.jsxs)("span", {
                    className: bn()("Baf2ColDraw", {
                      Short: gs
                    }),
                    children: [(0, oc.jsx)(qn.e, {
                      name: "bolt"
                    }), gs ? Ks(`${hK}colDrawOf`, {
                      draw: qK(os.baf2ColDraw),
                      want: qK(os.baf2ColWant)
                    }) : Ks(`${hK}colPowerPerS`, {
                      rate: qK(ms.draw)
                    })]
                  }), null !== zs && (0, oc.jsx)("span", {
                    className: "Soft",
                    children: zs
                  })]
                })]
              }), (0, oc.jsx)("p", {
                className: bn()("Baf2ColState", fK(os)),
                children: WK(Ks, gK(os))
              }), null !== ys && (0, oc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ks(ys)
              }), null === ys && null !== Ms && (0, oc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ks(Ms.key, {
                  item: (0, vn.e)(Ks, Ms.item)
                })
              }), Fs && (0, oc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ks(Fs.key, {
                  target: (0, vn.e)(Ks, Fs.target),
                  amount: String(null !== (Gs = Fs.held) && void 0 !== Gs ? Gs : 0)
                })
              }), (0, oc.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, oc.jsx)(YK, {
                  item: Gu,
                  held: os.baf2ColSa,
                  need: iG.NOVA_SA,
                  cap: iG.SA_CAP
                }), (0, oc.jsx)(YK, {
                  item: uu,
                  held: os.baf2ColGd,
                  need: iG.NOVA_GD,
                  cap: iG.GD_CAP
                }), (0, oc.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, oc.jsx)(aK, {
                    item: "Nova Matter"
                  }), (0, oc.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Ks(`${hK}colNovaHeld`, {
                      amount: String(os.baf2ColOut),
                      cap: String(iG.OUT_CAP)
                    })
                  }), ls && (0, oc.jsx)(KE.q, {
                    className: "Baf2ColTake",
                    disabled: 0 === os.baf2ColOut,
                    onClick: () => {
                      bs.send(Pw, {
                        baf2ColAt: os.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Ks(`${hK}colTake`)
                  })]
                })]
              }), ls && (0, oc.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Ds,
                className: bn()("Baf2ColHold", {
                  On: Ds
                }),
                onClick: ss => {
                  ss.detail > 0 && ss.currentTarget.blur(), Ps(!Ds), bs.send(Pw, {
                    baf2ColAt: os.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Ds
                  })
                },
                children: [(0, oc.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, oc.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, oc.jsx)("b", {
                    children: Ks(`${hK}colHold`)
                  }), (0, oc.jsx)("span", {
                    children: Ks(`${hK}colHoldNote`)
                  })]
                })]
              })]
            }), (0, oc.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, oc.jsx)(pK, {
                status: os,
                entry: Zs
              }), (0, oc.jsx)("ul", {
                className: "Baf2ColSlots",
                children: lK(os.baf2ColLasers, os.baf2ColSpots, os.baf2ColLive, ms.beamsOn, null !== (ns = os.baf2ColGaps) && void 0 !== ns ? ns : 0).map((ss => (0, oc.jsxs)("li", {
                  className: ss.tone,
                  children: [(0, oc.jsx)("b", {
                    children: WK(Ks, ss.title)
                  }), null !== ss.hint && (0, oc.jsx)("span", {
                    children: WK(Ks, ss.hint)
                  })]
                }, ss.dir)))
              }), (0, oc.jsx)(vK, {
                status: os
              })]
            })]
          })]
        })
      })
    }
    const XK = "buildAFactory2Game:",
      AK = 36e5,
      dK = 864e5;

    function iK(ss, ws, Gs) {
      return Math.max(0, Math.ceil((ss + ws - Math.max(Gs, ss)) / 1e3))
    }

    function sj(ss) {
      return ss.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function wj(ss) {
      return "Homestead" === ss
    }

    function Gj(ss) {
      return function(ss) {
        let ws = 0;
        for (const Gs of ss) {
          const ss = /^Island ([1-9]\d{0,5})$/.exec(Gs);
          ss && (ws = Math.max(ws, Number(ss[1])))
        }
        return `Island ${ws+1}`
      }(ss.map((ss => ss.baf2IslandName)))
    }

    function uj(ss, ws) {
      return function(ss) {
        return `${XK}islandsBlocked${ss[0].toUpperCase()}${ss.slice(1)}`
      }("degraded" === ss && 0 === ws ? "stuck" : ss)
    }

    function nj(ss) {
      return ss.filter((ss => {
        var ws;
        return !ss.baf2IslandActive && void 0 === ss.baf2IslandUnreadable && void 0 === (null === (ws = ss.baf2IslandCoop) || void 0 === ws ? void 0 : ws.baf2CoopState)
      })).length
    }

    function cj(ss) {
      return "coopMoving" === ss || "coopUnreachable" === ss
    }

    function Ej(ss, ws) {
      const Gs = ws > 0;
      return {
        change: null === ss && !Gs,
        switch: (null === ss || "degraded" === ss || cj(ss)) && !Gs,
        rename: "loading" !== ss && "degraded" !== ss && "stuck" !== ss
      }
    }

    function Jj(ss, ws) {
      return void 0 === ss || "corrupt" === ss && ws
    }
    const Kj = rn.b + 15e3;

    function jj(ss, ws, Gs) {
      if (null !== ss && void 0 !== ss && ss.untilGone) {
        var us;
        return !("dismiss" === ss.untilGone && void 0 === (null === (us = ws.baf2IslandCoop) || void 0 === us ? void 0 : us.baf2CoopState)) && Gs - ss.atMs < Kj
      }
      return void 0 !== ss && Gs - ss.atMs < rn.b && ws.baf2IslandName === ss.from
    }

    function bj(ss) {
      return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.core : "islands" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.backToCore : void 0
    }

    function oj(ss) {
      return `\0${ss}\0`
    }

    function Zj(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const us = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const cs of Object.keys(Gs)) us[cs] = oj(cs);
      let ns = Object.keys(us).length > 0 ? ss(ws, us) : ss(ws);
      for (const [cs, Es] of Object.entries(Gs)) ns = ns.split(oj(cs)).join(Es);
      return ns
    }

    function Uj(ss, ws) {
      return ss ? ws ? "enabled" : "disabled" : "hidden"
    }
    const Pj = {
      removed: `${XK}islandsCoopRemoved`,
      deleted: `${XK}islandsCoopDeleted`,
      notReady: `${XK}islandsCoopNotReady`,
      gone: `${XK}islandsCoopGone`
    };

    function xj(ss) {
      var ws;
      return "member" !== (null === (ws = ss.baf2IslandCoop) || void 0 === ws ? void 0 : ws.baf2CoopRole) && "newer" !== ss.baf2IslandUnreadable
    }

    function qj(ss, ws, Gs, us, ns, cs) {
      const Es = ss.baf2IslandActive,
        Ks = ss.baf2IslandUnreadable,
        bs = ss.baf2IslandCoop,
        os = function(ss, ws, Gs) {
          return {
            switch: ss.switch && void 0 === ws,
            delete: ss.change && Jj(ws, Gs)
          }
        }(ws, Ks, us),
        Zs = Es && void 0 !== bs && void 0 === bs.baf2CoopState && "coopUnreachable" === cs,
        Us = {
          switch: Uj((!Es || Zs) && void 0 === Ks, Zs || os.switch),
          switchLabel: Zs ? "tryAgain" : "switch",
          rename: Uj(!0, ws.rename),
          delete: Uj(!Es, os.delete),
          deleteWaits: !Es && Jj(Ks, us),
          people: Uj(void 0 !== ss.baf2IslandInvitable || ns && Es && void 0 === Ks && void 0 === bs, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Ps = !Es && os.delete;
      if (void 0 === bs) return Gs ? {
        ...Us,
        delete: Uj(!Es, !1),
        deleteWaits: !1,
        note: Ps ? {
          key: `${XK}islandsCoopKeepOwn`
        } : null
      } : Us;
      const xs = bs.baf2CoopState,
        qs = bs.baf2CoopMembers.length > 1,
        ks = {
          ...Us,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== xs && "member" === bs.baf2CoopRole) return {
        ...ks,
        dismiss: Uj(!0, ws.rename),
        note: {
          key: Pj[xs],
          names: {
            owner: bs.baf2CoopOwner
          }
        }
      };
      if (void 0 !== xs) {
        let ss = {
          key: `${XK}islandsCoopOwnLost`
        };
        return Ps && qs ? ss = {
          key: `${XK}islandsCoopDeleteMembers`
        } : Ps && Gs && (ss = {
          key: `${XK}islandsCoopKeepOwn`
        }), {
          ...ks,
          delete: Uj(!Es, os.delete && !qs && !Gs),
          deleteWaits: Us.deleteWaits && !qs && !Gs,
          note: ss
        }
      }
      if ("member" === bs.baf2CoopRole) return {
        ...Us,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Uj(!0, Es ? ws.switch : ws.rename)
      };
      const Qs = bs.baf2CoopManageHere;
      let Ms = null;
      var ls;
      Qs || Es ? Ps && qs ? Ms = {
        key: `${XK}islandsCoopDeleteMembers`
      } : Ps && Gs && (Ms = {
        key: `${XK}islandsCoopKeepOwn`
      }) : Ms = {
        key: null !== (ls = bs.baf2CoopLeft) && void 0 !== ls && ls.length ? `${XK}islandsCoopManageThereClaim` : `${XK}islandsCoopManageThere`
      };
      return {
        ...Us,
        rename: Uj(!0, ws.rename && Qs),
        delete: Uj(!Es, os.delete && !qs && !Gs),
        deleteWaits: Us.deleteWaits && !qs && !Gs,
        people: "enabled",
        peopleLabel: "players",
        unshare: Uj(Qs && Es && !qs, ws.change),
        remove: Qs,
        note: Ms
      }
    }

    function kj(ss) {
      var ws;
      const Gs = ss.baf2IslandCoop;
      if ("owner" !== (null === Gs || void 0 === Gs ? void 0 : Gs.baf2CoopRole) || void 0 !== Gs.baf2CoopState || null === (ws = Gs.baf2CoopLeft) || void 0 === ws || !ws.length) return null;
      const us = ss.baf2IslandActive && Gs.baf2CoopManageHere;
      return {
        left: Gs.baf2CoopLeft,
        claim: us,
        goThere: !us && Gs.baf2CoopManageHere
      }
    }

    function Qj(ss) {
      return ss.baf2CoopMembers.length >= ss.baf2CoopMax
    }

    function Mj(ss, ws, Gs) {
      return void 0 !== ss && ws < ss.answer && Gs - ss.atMs < rn.b
    }
    const lj = "buildAFactory2Game:";

    function Cj(ss, ws) {
      return {
        onKeyDown: Gs => {
          Gs.stopPropagation(), Gs.nativeEvent.isComposing || 229 === Gs.nativeEvent.keyCode || ("Enter" === Gs.key ? (Gs.preventDefault(), ss()) : "Escape" === Gs.key && (Gs.preventDefault(), ws()))
        }
      }
    }

    function mj(ss) {
      return {
        onKeyDown: ws => {
          "Escape" !== ws.key || ws.nativeEvent.isComposing || (ws.preventDefault(), ws.stopPropagation(), ss())
        }
      }
    }

    function gj(ss) {
      ss.currentTarget.select()
    }

    function rj(ss, ws) {
      (0, us.useEffect)((() => {
        var Gs;
        ss && (null === (Gs = ws.current) || void 0 === Gs || Gs.scrollIntoView({
          block: "nearest"
        }))
      }), [ss, ws])
    }

    function Dj(ss) {
      const [ws, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        const ws = document.querySelector(".UiRequests"),
          us = ss.current;
        if (!ws || !us || "undefined" === typeof ResizeObserver) return;
        const ns = () => {
          const ss = ws.getBoundingClientRect(),
            ns = us.getBoundingClientRect(),
            cs = us.parentElement,
            Es = cs && parseFloat(getComputedStyle(cs).paddingTop) || 0,
            Ks = function(ss, ws, Gs, us) {
              if (!ss || ss.height <= 0 || ss.right <= ws.left || ss.left >= ws.right) return null;
              const ns = Math.max(us, ss.bottom + 8);
              return {
                marginTop: Math.round(ns - us),
                maxHeight: Math.max(0, Math.floor(Gs - ns - us))
              }
            }(ss, ns, window.innerHeight, Es);
          Gs((ss => (null === ss || void 0 === ss ? void 0 : ss.marginTop) === (null === Ks || void 0 === Ks ? void 0 : Ks.marginTop) && (null === ss || void 0 === ss ? void 0 : ss.maxHeight) === (null === Ks || void 0 === Ks ? void 0 : Ks.maxHeight) ? ss : Ks))
        };
        ns();
        const cs = new ResizeObserver(ns);
        return cs.observe(ws), window.addEventListener("resize", ns), () => {
          cs.disconnect(), window.removeEventListener("resize", ns)
        }
      }), [ss]), ws
    }

    function yj() {
      (0, us.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Fj(ss) {
      (0, us.useEffect)((() => {
        var ws;
        null === (ws = ss.current) || void 0 === ws || ws.focus()
      }), [ss])
    }

    function zj(ss) {
      const [ws, Gs] = (0, us.useState)(Date.now);
      return (0, us.useEffect)((() => {
        const ws = window.setInterval((() => {
          Gs(Date.now())
        }), ss);
        return () => {
          window.clearInterval(ws)
        }
      }), [ss]), ws
    }

    function Oj(ss) {
      let {
        tier: ws,
        t: Gs
      } = ss;
      const {
        kind: us,
        short: ns
      } = Qs(ws), cs = xs(ws, qs), Es = Gs(`${lj}${cs.key}`, {
        ...cs.params,
        name: Gs(`${lj}${Ms(ws).nameKey}`)
      });
      return (0, oc.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, oc.jsx)("span", {
          className: bn()("Baf2IslandTierPip", {
            Stage: "tier" !== us
          }),
          "aria-hidden": "true",
          children: ns
        }), Es]
      })
    }

    function Ij(ss) {
      let {
        note: ws,
        className: Gs,
        t: us
      } = ss;
      return (0, oc.jsx)("p", {
        className: bn()("Baf2IslandNote", Gs),
        children: Zj(us, ws.key, ws.names, ws.params)
      })
    }
    const ej = "buildAFactory2Game:";

    function Bj(ss) {
      let {
        message: ws,
        arrivedAtMs: Gs,
        close: ns,
        leave: cs
      } = ss;
      const Es = lE(),
        {
          t: Ks
        } = (0, xn.B)(),
        bs = zj(1e3),
        os = (0, us.useRef)(null);
      yj(), (0, us.useEffect)((() => {
        var ss;
        null === (ss = os.current) || void 0 === ss || ss.focus()
      }), []);
      const Zs = iK(Gs, ws.baf2TransferInMs, bs),
        Us = Gs + ws.baf2TransferInMs - 1e3,
        [Ps, xs] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        const ss = window.setTimeout((() => {
          xs(Us)
        }), Math.max(0, Us - Date.now()));
        return () => {
          window.clearTimeout(ss)
        }
      }), [Us]);
      const qs = Ps === Us || bs >= Us,
        ks = ws.baf2TransferIsland,
        Qs = ws.baf2TransferOwner;
      return (0, oc.jsx)(JE.b, {
        close: ns,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, oc.jsxs)("section", {
          ref: os,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Qs ? Zj(Ks, `${ej}islandsTransferOwn`, {
                  island: ks
                }) : Zj(Ks, `${ej}islandsTransfer`, {
                  island: ks,
                  owner: Qs
                })
              }), (0, oc.jsx)("p", {
                children: qs ? Ks(`${ej}islandsTransferNow`) : Ks(`${ej}islandsTransferIn`, {
                  time: jc(Ks, Zs)
                })
              })]
            }), (0, oc.jsx)(KE.n, {
              ariaLabel: Ks(`${ej}islandsClose`),
              onClick: ns
            })]
          }), !qs && (0, oc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, oc.jsx)("p", {
              className: "Baf2TransferNote",
              children: Ks(`${ej}islandsTransferNote`)
            }), (0, oc.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, oc.jsx)(KE.h, {
                onClick: () => {
                  Es.send(nw, {
                    baf2CoopAction: "stay"
                  }), cs()
                },
                children: Ks(`${ej}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Hj = Gs(1730),
      Tj = Gs(1320),
      hj = Gs.n(Tj);
    const Sj = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const tj = "buildAFactory2Game:",
      Rj = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Wj(ss, ws, Gs) {
      return void 0 === ws ? Gs : "string" === typeof ws ? ws : Array.isArray(ws) ? ws.map((ws => "string" === typeof ws ? ws : "translationKey" in ws ? ss(ws.translationKey) : "")).join("") : ss(ws.translationKey)
    }

    function Vj(ss) {
      const ws = {};
      for (const [Gs, us] of Object.entries(null !== ss && void 0 !== ss ? ss : {})) ws[Gs] = us < 0 ? Kc(us) : us.toLocaleString("en-US");
      return ws
    }

    function Lj(ss, ws) {
      const Gs = ws ? "touch" : "mouse";
      return {
        use: ss(`${tj}lookUse_${Gs}`),
        Use: ss(`${tj}lookUseStart_${Gs}`)
      }
    }
    const pj = (0, us.memo)((function(ss) {
      let {
        item: ws
      } = ss;
      return (0, oc.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, oc.jsx)(kn.e, {
          itemName: ws,
          amount: 0
        })
      })
    }));

    function vj(ss) {
      let {
        label: ws,
        percent: Gs,
        progress: us
      } = ss;
      return (0, oc.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, oc.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ws}: ${us}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Gs,
          children: (0, oc.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Gs}%`
            }
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: us
        })]
      })
    }

    function Yj(ss) {
      let {
        chips: ws
      } = ss;
      return (0, oc.jsx)("span", {
        className: "Baf2QuestChips",
        children: ws.map((ss => {
          let [ws, Gs, us] = ss;
          const ns = Gs >= us;
          return (0, oc.jsxs)("span", {
            className: bn()("Baf2QuestChip", {
              Met: ns
            }),
            children: [(0, oc.jsx)(pj, {
              item: ws
            }), (0, oc.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: ns ? `\u2713${us}` : `${Gs}/${us}`
            })]
          }, ws)
        }))
      })
    }

    function aj(ss, ws) {
      const {
        key: Gs,
        params: us
      } = xs(ws, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ss(`${tj}${Gs}`, {
        ...us,
        name: ss(`${tj}${Ms(ws).nameKey}`)
      })
    }

    function fj(ss) {
      let {
        core: ws,
        t: Gs
      } = ss;
      const [us, ns] = ws, cs = ns > 0 ? Math.floor(100 * us / ns) : 100;
      return (0, oc.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Gs(`${tj}questCoreLabel`, {
          have: String(us),
          need: String(ns)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": cs,
        children: [(0, oc.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Gs(`${tj}questCore`, {
            percent: String(cs)
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, oc.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${cs}%`
            }
          })
        })]
      })
    }

    function Nj(ss) {
      let {
        rows: ws,
        t: Gs
      } = ss;
      const us = ws.filter((ss => ss.done)).length;
      return (0, oc.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Gs(`${tj}questStepsProgress`, {
          done: String(us),
          total: String(ws.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ws.length,
        "aria-valuenow": us,
        children: ws.map((ss => (0, oc.jsx)("span", {
          className: bn()("Baf2QuestSegment", {
            Done: ss.done,
            Current: ss.current
          })
        }, ss.id)))
      })
    }
    const Xj = (0, us.memo)(dj, Aj);

    function Aj(ss, ws) {
      const Gs = Gs => ss.view.itemNames[Gs] === ws.view.itemNames[Gs];
      return ss.t === ws.t && ss.extra === ws.extra && (null === ss.row.item || Gs(ss.row.item)) && ss.row.madeFor.every(Gs) && ss.row.also.every(Gs) && hj()(ss.row, ws.row)
    }

    function dj(ss) {
      let {
        row: ws,
        view: Gs,
        t: us,
        extra: ns
      } = ss;
      const {
        isTouchScreen: cs
      } = (0, Jn.t)(["isTouchScreen"]), Es = ws.item ? function(ss, ws, Gs) {
        return 1 !== Gs && Sj.has(ss) ? Pn(ws) : null
      }(ws.key, ws.item, ws.total) : null, Ks = Es ? us(Es) : ws.item ? Wj(us, Gs.itemNames[ws.item], ws.item) : "", bs = ws.also.map((ss => Wj(us, Gs.itemNames[ss], ss))), os = bs.join(", "), Zs = function(ss, ws) {
        var Gs;
        return ws.length < 2 ? null !== (Gs = ws[0]) && void 0 !== Gs ? Gs : "" : ss(`${tj}listAnd`, {
          rest: ws.slice(0, -1).join(ss(`${tj}listComma`)),
          last: ws[ws.length - 1]
        })
      }(us, [Ks, ...bs]), Us = us(`${tj}${ws.key}`, {
        ...Lj(us, cs),
        ...Vj(ws.params),
        item: Ks,
        also: os,
        itemList: Zs,
        total: String(ws.total)
      }), [Ps, ...xs] = Us.split("\n"), qs = ws.total > 1 && !ws.done && !ws.away;
      return (0, oc.jsxs)("li", {
        className: bn()("Baf2QuestStep", {
          Done: ws.done,
          Current: ws.current,
          JustFinished: ws.justFinished,
          Away: ws.away
        }),
        children: [!ws.done && null !== ws.item && (0, oc.jsx)(pj, {
          item: ws.item
        }), (ws.done || null === ws.item) && (0, oc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ws.done ? "\u2713" : "\u25cb"
        }), (0, oc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, oc.jsx)("strong", {
            children: Ps
          }), xs.length > 0 && (0, oc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: xs.join(" ")
          }), !ws.done && ws.madeFor.length > 0 && (0, oc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: us("buildAFactory2Game:questRowFor", {
              items: ws.madeFor.map((ss => Wj(us, Gs.itemNames[ss], ss))).join(" \u2192 ")
            })
          }), qs && (0, oc.jsx)(vj, {
            label: Ps,
            percent: Math.round(100 * ws.amount / ws.total),
            progress: `${ws.amount.toLocaleString("en-US")}/${ws.total.toLocaleString("en-US")}`
          }), !ws.done && !ws.away && ws.chips && ws.chips.length > 0 && (0, oc.jsx)(Yj, {
            chips: ws.chips
          }), ns]
        })]
      })
    }
    const ij = "buildAFactory2Game:",
      sb = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      wb = {
        on: `${ij}tutorialButtonOn`,
        hud: `${ij}tutorialButtonHud`,
        off: `${ij}tutorialButtonOff`
      },
      Gb = {
        on: `${ij}tutorialPickedOn`,
        hud: `${ij}tutorialPickedHud`,
        off: `${ij}tutorialPickedOff`
      };
    class ub {
      constructor(ss, ws, Gs) {
        this.requests = ss, this.quests = ws, this.toasts = Gs
      }
      next() {
        const ss = function(ss) {
            return Is[(Is.indexOf(ss) + 1) % Is.length]
          }(this.quests.get().tutorial),
          ws = this.quests.setTutorial(ss);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ss,
          baf2TutorialSeq: ws
        }), this.toasts.show({
          baf2ToastText: [(0, vs.re)({
            translationKey: Gb[ss]
          }, vs.L.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function nb(ss, ws) {
      let [Gs, us] = ws;
      return ss(`${tj}${Gs}`, Vj(us))
    }

    function cb(ss) {
      let [ws, Gs] = ss;
      return ws + JSON.stringify(Gs)
    }

    function Eb(ss) {
      let {
        goal: ws,
        t: Gs
      } = ss;
      return ws ? (0, oc.jsx)("span", {
        className: "Baf2BookGoal",
        children: Gs(`${tj}${ws}`)
      }) : null
    }

    function Jb(ss) {
      let {
        view: ws,
        t: Gs
      } = ss;
      if (!ws.name) return null;
      const us = Bn(ws.rows);
      return (0, oc.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, oc.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Gs(`${tj}currentQuest`)
        }), (0, oc.jsx)("strong", {
          className: "Baf2BookTitle",
          children: nb(Gs, ws.name)
        }), (0, oc.jsx)(Eb, {
          goal: ws.goal,
          t: Gs
        }), us.length > 1 && (0, oc.jsx)(Nj, {
          rows: us,
          t: Gs
        }), (0, oc.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ws.rows.map((ss => (0, oc.jsx)(Xj, {
            row: ss,
            view: ws,
            t: Gs
          }, ss.id)))
        }), ws.reward && (0, oc.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Gs(`${tj}questReward`), (0, oc.jsx)(pj, {
            item: ws.reward
          }), Wj(Gs, ws.itemNames[ws.reward], ws.reward)]
        })]
      })
    }

    function Kb(ss) {
      let {
        quest: ws,
        upcoming: Gs,
        t: us
      } = ss;
      return (0, oc.jsxs)("li", {
        className: bn()("Baf2BookQuest", {
          Done: ws[3],
          Upcoming: Gs
        }),
        children: [(0, oc.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ws[3] ? "\u2713" : "\u25cb"
        }), (0, oc.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, oc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nb(us, ws)
          }), (0, oc.jsx)(Eb, {
            goal: ws[2],
            t: us
          })]
        })]
      })
    }

    function jb(ss) {
      let {
        done: ws,
        total: Gs,
        t: us
      } = ss;
      const ns = Gs > 0 ? Math.round(100 * ws / Gs) : 0,
        cs = us(`${tj}questBookChapterProgress`, {
          done: String(ws),
          total: String(Gs)
        });
      return (0, oc.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, oc.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": cs,
          "aria-valuemin": 0,
          "aria-valuemax": Gs,
          "aria-valuenow": ws,
          children: (0, oc.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${ns}%`
            }
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2BookProgressText",
          children: cs
        })]
      })
    }

    function bb(ss) {
      let {
        view: ws,
        tier: Gs,
        quests: us,
        t: ns
      } = ss;
      const cs = Gs === ws.tier,
        Es = (null !== us && void 0 !== us ? us : []).filter((ss => !ss[4])),
        Ks = (null !== us && void 0 !== us ? us : []).filter((ss => ss[4])),
        bs = Es.filter((ss => ss[3])).length,
        os = cs && ws.name ? cb(ws.name) : null,
        Zs = Es.findIndex((ss => !ss[3] && cb(ss) === os));
      return (0, oc.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, oc.jsx)("h3", {
            children: aj(ns, Gs)
          }), Es.length > 0 && (0, oc.jsx)(jb, {
            done: bs,
            total: Es.length,
            t: ns
          }), cs && ws.core && (0, oc.jsx)(fj, {
            core: ws.core,
            t: ns
          })]
        }), (0, oc.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === us && cs && (0, oc.jsx)(Jb, {
            view: ws,
            t: ns
          }), Es.map(((ss, Gs) => Gs === Zs ? (0, oc.jsx)(Jb, {
            view: ws,
            t: ns
          }, cb(ss)) : (0, oc.jsx)(Kb, {
            quest: ss,
            upcoming: !ss[3],
            t: ns
          }, cb(ss))))]
        }), cs && ws.side && (0, oc.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, oc.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: ns(`${tj}questSide`)
          }), (0, oc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: nb(ns, ws.side.name)
          }), (0, oc.jsx)(Eb, {
            goal: ws.side.goal,
            t: ns
          }), (0, oc.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, oc.jsx)(Xj, {
              row: ws.side.row,
              view: ws,
              t: ns
            })
          })]
        }), Ks.length > 0 && (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: ns(`${tj}questBookSidesDone`)
          }), (0, oc.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Ks.map((ss => (0, oc.jsx)(Kb, {
              quest: ss,
              upcoming: !1,
              t: ns
            }, cb(ss))))
          })]
        })]
      })
    }

    function ob(ss) {
      var ws, Gs, cs;
      let {
        store: Es,
        tutorial: Ks,
        close: bs
      } = ss;
      const {
        t: os
      } = (0, xn.B)(), Us = (0, Hj.k)(Dn, Es.get()), Ps = null !== (ws = Us.tier) && void 0 !== ws ? ws : 1, [xs, qs] = (0, us.useState)(null), Ms = (null === xs || void 0 === xs ? void 0 : xs.at) === Ps ? xs.tier : Ps, ls = (0, us.useRef)(null), Cs = null !== Us.chapters;
      (0, us.useEffect)((() => {
        var ss;
        ls.current && (ls.current.scrollTop = 0);
        const ws = null === (ss = ls.current) || void 0 === ss ? void 0 : ss.querySelector(".Baf2BookQuest.Current");
        if (ls.current && ws) {
          const ss = ws.getBoundingClientRect().bottom - ls.current.getBoundingClientRect().bottom;
          ss > 0 && (ls.current.scrollTop += Math.min(ss, ws.getBoundingClientRect().top - ls.current.getBoundingClientRect().top))
        }
      }), [Ms, Cs]);
      const ms = null === (Gs = Us.chapters) || void 0 === Gs ? void 0 : Gs.find((ss => {
        let [ws] = ss;
        return ws === Ms
      }));
      return (0, oc.jsx)(JE.b, {
        close: bs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Rj,
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: os(`${tj}questBookTitle`)
            }), (0, oc.jsx)(KE.q, {
              className: "Baf2BookTutorialButton",
              disabled: !Us.tutorialKnown,
              ariaLabel: os(wb[Us.tutorial]),
              title: os(wb[Us.tutorial]),
              onClick: () => {
                Ks.next()
              },
              children: (0, oc.jsx)(qn.e, {
                name: sb[Us.tutorial]
              })
            }), (0, oc.jsx)(KE.n, {
              onClick: bs
            })]
          }), (0, oc.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": os(`${tj}questBookChapters`),
            "data-pad-initial-area": !0,
            children: ns.slice(0, Zs()).map(((ss, ws) => {
              const Gs = ws + 1,
                {
                  kind: us,
                  short: ns
                } = Qs(Gs),
                cs = ks(Gs, Ps),
                Es = cs ? os(`${tj}coreAtomicHidden`) : aj(os, Gs);
              return (0, oc.jsx)("li", {
                children: (0, oc.jsx)("button", {
                  type: "button",
                  className: bn()({
                    Stage: "tier" !== us,
                    Atomic: "atomic" === us,
                    Current: Gs === Ps,
                    Selected: Gs === Ms
                  }),
                  disabled: Gs > Ps,
                  "aria-pressed": Gs === Ms,
                  "aria-label": Es,
                  title: cs ? void 0 : Es,
                  onClick: () => {
                    qs({
                      tier: Gs,
                      at: Ps
                    })
                  },
                  children: cs ? "?" : ns
                })
              }, ss.nameKey)
            }))
          }), (0, oc.jsxs)("div", {
            ref: ls,
            className: "Baf2BookBody",
            children: [In(Us) && Ms === Ps && (0, oc.jsx)("p", {
              className: "Baf2BookEmpty",
              children: os(`${tj}questBookAllDone`)
            }), (0, oc.jsx)(bb, {
              view: Us,
              tier: Ms,
              quests: null !== (cs = null === ms || void 0 === ms ? void 0 : ms[1]) && void 0 !== cs ? cs : null,
              t: os
            })]
          })]
        })
      })
    }
    const Zb = "buildAFactory2Game:";

    function Ub(ss) {
      let {
        tiers: ws,
        from: Gs,
        tier: us,
        shown: ns,
        IU: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), Ks = ws.map(((ss, ws) => {
        const Ks = Gs + ws,
          {
            kind: bs,
            short: os
          } = Qs(Ks),
          Zs = ks(Ks, us);
        return (0, oc.jsx)("li", {
          children: (0, oc.jsx)("button", {
            type: "button",
            className: bn()({
              Stage: "tier" !== bs,
              Silhouette: Zs,
              Reached: Ks <= us,
              Current: Ks === us,
              Next: Ks === us + 1,
              Selected: Ks === ns
            }),
            disabled: Zs,
            "aria-pressed": Ks === ns,
            "aria-label": Zs ? Es(`${Zb}coreAtomicHidden`) : void 0,
            title: Zs ? void 0 : Es(`${Zb}${ss.nameKey}`),
            onClick: () => {
              cs(Ks)
            },
            children: Zs ? "?" : os
          })
        }, ss.nameKey)
      }));
      return (0, oc.jsx)(oc.Fragment, {
        children: Ks
      })
    }

    function Pb(ss) {
      let {
        id: ws,
        label: Gs,
        tiers: us,
        from: ns,
        ...cs
      } = ss;
      return (0, oc.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, oc.jsx)("span", {
          id: ws,
          className: "Baf2CoreLadderLabel",
          children: Gs
        }), (0, oc.jsx)("ol", {
          "aria-labelledby": ws,
          children: (0, oc.jsx)(Ub, {
            ...cs,
            tiers: us,
            from: ns
          })
        })]
      })
    }

    function xb(ss) {
      const {
        t: ws
      } = (0, xn.B)(), Gs = ns.findIndex((ss => void 0 !== ss.stage)), us = ns.findIndex((ss => void 0 !== ss.reactorTier)), cs = Gs < 0 ? ns : ns.slice(0, Gs), Es = Gs < 0 ? [] : ns.slice(Gs, us < 0 ? void 0 : us), bs = us < 0 || !Ks() ? [] : ns.slice(us);
      return (0, oc.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, oc.jsx)(Pb, {
          ...ss,
          id: "baf2CoreTiersLabel",
          label: ws(`${Zb}coreTiersLabel`),
          tiers: cs,
          from: 1
        }), Es.length > 0 && (0, oc.jsx)(Pb, {
          ...ss,
          id: "baf2CoreStagesLabel",
          label: ws(`${Zb}coreStagesLabel`),
          tiers: Es,
          from: Gs + 1
        }), bs.length > 0 && (0, oc.jsx)(Pb, {
          ...ss,
          id: "baf2CoreAtomicLabel",
          label: ws(`${Zb}coreAtomicLabel`),
          tiers: bs,
          from: us + 1
        })]
      })
    }
    const qb = "buildAFactory2Game:";

    function kb(ss) {
      let {
        item: ws,
        itemNames: Gs,
        children: us
      } = ss;
      return (0, oc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, oc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, oc.jsx)(Qn.b, {
          text: Gs[ws]
        }), us]
      })
    }

    function Qb(ss) {
      const ws = new Map;
      for (const {
          block: us
        }
        of ss.newDeposits) {
        var Gs;
        ws.set(us, (null !== (Gs = ws.get(us)) && void 0 !== Gs ? Gs : 0) + 1)
      }
      return [...ws]
    }

    function Mb(ss) {
      let {
        value: ws,
        label: Gs,
        more: us
      } = ss;
      return (0, oc.jsxs)("li", {
        children: [(0, oc.jsx)("strong", {
          children: ws
        }), (0, oc.jsx)("span", {
          children: Gs
        }), us > 0 && (0, oc.jsxs)("em", {
          children: ["+", us]
        })]
      })
    }

    function lb(ss) {
      let {
        items: ws,
        itemNames: Gs
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), [cs, Es] = (0, us.useState)(null), Ks = null !== cs && ws.includes(cs) ? cs : null;
      return (0, oc.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, oc.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: ns(`${qb}coreRewardUnlocks`)
        }), (0, oc.jsx)("ul", {
          children: ws.map((ss => (0, oc.jsx)("li", {
            children: (0, oc.jsx)("button", {
              type: "button",
              className: bn()("Baf2PanelIcon", {
                Picked: ss === Ks
              }),
              title: (0, vn.e)(ns, ss),
              "aria-label": (0, vn.e)(ns, ss),
              "aria-pressed": ss === Ks,
              onClick: () => {
                Es(ss === Ks ? null : ss)
              },
              children: (0, oc.jsx)(kn.e, {
                itemName: ss,
                amount: 0
              })
            })
          }, ss)))
        }), (0, oc.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Ks && (0, oc.jsxs)(oc.Fragment, {
            children: [(0, oc.jsx)(Qn.b, {
              text: Gs[Ks]
            }), " \xb7 ", (0, oc.jsx)(Qn.b, {
              text: Gs[zs(Ks)]
            })]
          }), null === Ks && ns(`${qb}coreRecipeTap`)]
        })]
      })
    }

    function Cb(ss) {
      var ws, Gs;
      let {
        def: us,
        tier: ns,
        itemNames: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), Ks = ns > 1 ? Ms(ns - 1) : void 0, bs = Math.round(2 * us.islandRadius), os = Ks ? Math.round(2 * Ks.islandRadius) : bs, Zs = ns >= 3 ? Pu(ns) : null;
      return (0, oc.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, oc.jsxs)("ul", {
          className: bn()("Baf2CoreStats", {
            Four: null !== Zs
          }),
          children: [(0, oc.jsx)(Mb, {
            value: `${bs}\xd7${bs}`,
            label: Es(`${qb}coreStatIsland`),
            more: bs - os
          }), (0, oc.jsx)(Mb, {
            value: String(us.machineAllowance),
            label: Es(`${qb}coreStatMachines`),
            more: us.machineAllowance - (null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.machineAllowance) && void 0 !== ws ? ws : us.machineAllowance)
          }), (0, oc.jsx)(Mb, {
            value: String(us.beltAllowance),
            label: Es(`${qb}coreStatBelts`),
            more: us.beltAllowance - (null !== (Gs = null === Ks || void 0 === Ks ? void 0 : Ks.beltAllowance) && void 0 !== Gs ? Gs : us.beltAllowance)
          }), null !== Zs && (0, oc.jsx)(Mb, {
            value: String(Zs),
            label: Es(`${qb}coreStatStorage`),
            more: Zs - (Ks ? Pu(ns - 1) : Zs)
          })]
        }), us.reward && (0, oc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, oc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Es(`${qb}coreRewardItem`)
          }), (0, oc.jsx)(kb, {
            item: us.reward,
            itemNames: cs
          })]
        }), us.newDeposits.length > 0 && (0, oc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, oc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Es(us.newDeposits.length > 1 ? `${qb}coreRewardDeposits` : `${qb}coreRewardDeposit`)
          }), Qb(us).map((ss => {
            let [ws, Gs] = ss;
            return (0, oc.jsx)(kb, {
              item: ws,
              itemNames: cs,
              children: Gs > 1 && ` \xd7${Gs}`
            }, ws)
          }))]
        }), us.unlocks.length > 0 && (0, oc.jsx)(lb, {
          items: us.unlocks,
          itemNames: cs
        }), (0, oc.jsx)(mb, {
          tier: ns
        })]
      })
    }

    function mb(ss) {
      let {
        tier: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), us = un[ws];
      if (!us) return null;
      const ns = Gn(ws, 0, 0).barrierMax !== Gn(ws - 1, 0, 0).barrierMax;
      return (0, oc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, oc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ns ? Xu.Chestplate : Nu,
            amount: 0
          })
        }), Gs(`${qb}gearPerkLine`, {
          perk: Gs(`${qb}${us}`)
        })]
      })
    }

    function gb(ss, ws) {
      return null === ss ? ws : ss.value
    }

    function rb(ss, ws, Gs, us) {
      return null === ss || Gs - ss.atMs >= us ? null : Object.is(ss.value, ws) ? ss.armed ? null : ss : ss.armed ? ss : {
        ...ss,
        armed: !0
      }
    }

    function Db(ss, ws) {
      const Gs = ws.filter((ws => {
        var Gs;
        return !1 !== (null === (Gs = ss.get(ws)) || void 0 === Gs ? void 0 : Gs.value)
      }));
      for (const [us, ns] of ss) ns.value && !ws.includes(us) && Gs.push(us);
      return Gs
    }

    function yb(ss, ws) {
      const [Gs, ns] = (0, us.useState)((() => new Map)), cs = () => {
        ns((ws => function(ss, ws, Gs, us) {
          var ns;
          let cs = null;
          for (const [Es, Ks] of ss) {
            const ns = rb(Ks, ws(Es), Gs, us);
            ns !== Ks && (cs ??= new Map(ss), null === ns ? cs.delete(Es) : cs.set(Es, ns))
          }
          return null !== (ns = cs) && void 0 !== ns ? ns : ss
        }(ws, ss, Date.now(), rn.b)))
      };
      (0, us.useEffect)((() => {
        cs()
      }), [ws]), (0, us.useEffect)((() => {
        if (0 === Gs.size) return;
        const ss = Math.min(...[...Gs.values()].map((ss => ss.atMs))),
          ws = setTimeout(cs, Math.max(0, ss + rn.b - Date.now()) + 1);
        return () => {
          clearTimeout(ws)
        }
      }), [Gs, ws]);
      return [Gs, (ws, Gs) => {
        ns((us => {
          const ns = new Map(us);
          return ns.set(ws, function(ss, ws, Gs) {
            return {
              value: ss,
              atMs: Gs,
              armed: !Object.is(ss, ws)
            }
          }(Gs, ss(ws), Date.now())), ns
        }))
      }]
    }
    const Fb = "buildAFactory2Game:";

    function zb(ss) {
      let {
        message: ws,
        itemNames: Gs
      } = ss;
      const ns = lE(),
        {
          t: cs
        } = (0, xn.B)(),
        [Es, Ks] = (0, us.useState)(!1),
        [bs, os] = function(ss) {
          const [ws, Gs] = yb((ws => ss.includes(ws)), ss);
          return [Db(ws, ss), Gs]
        }(ws.baf2CoreBankPaused),
        Zs = new Set(bs),
        Us = [...ws.baf2CoreBanked];
      for (const us of Zs) Us.some((ss => {
        let [ws] = ss;
        return ws === us
      })) || Us.push([us, 0]);
      return 0 === Us.length ? null : (0, oc.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, oc.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Es,
          onClick: () => {
            Ks(!Es)
          },
          children: [(0, oc.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: cs(`${Fb}coreBankedLater`)
          }), (0, oc.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Us.map((ss => {
              let [ws, Gs] = ss;
              const us = Zs.has(ws);
              return (0, oc.jsxs)("span", {
                className: bn()({
                  Paused: us
                }),
                title: us ? cs(`${Fb}coreBankPausedTag`) : void 0,
                children: [(0, oc.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, oc.jsx)(kn.e, {
                    itemName: ws,
                    amount: 0
                  })
                }), Gs, us && (0, oc.jsx)(qn.e, {
                  name: "pause"
                })]
              }, ws)
            }))
          }), (0, oc.jsx)(qn.e, {
            name: Es ? "angle-up" : "angle-down"
          })]
        }), Es && (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)("ul", {
            children: Us.map((ss => {
              let [ws, us] = ss;
              const Es = Zs.has(ws);
              return (0, oc.jsxs)("li", {
                children: [(0, oc.jsxs)(kb, {
                  item: ws,
                  itemNames: Gs,
                  children: [(0, oc.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: us
                  }), Es && (0, oc.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: cs(`${Fb}coreBankPausedTag`)
                  })]
                }), (0, oc.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, oc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === us,
                    onClick: () => {
                      ns.send(Cs, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: ws,
                        baf2CoreAmount: us
                      })
                    },
                    children: cs(`${Fb}coreTake`)
                  }), (0, oc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      ns.send(Cs, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: ws
                      }), os(ws, !Es)
                    },
                    children: cs(Es ? `${Fb}coreBankResume` : `${Fb}coreBankStop`)
                  })]
                })]
              }, ws)
            }))
          }), (0, oc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cs(`${Fb}coreBankNote`)
          })]
        })]
      })
    }
    const Ob = "buildAFactory2Game:";

    function Ib(ss) {
      const ws = Math.max(0, Math.floor(ss));
      return `${Math.floor(ws/60)}:${String(ws%60).padStart(2,"0")}`
    }

    function eb(ss) {
      let {
        item: ws
      } = ss;
      return (0, oc.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, oc.jsx)(kn.e, {
          itemName: ws,
          amount: 0
        })
      })
    }

    function Bb() {
      return (0, oc.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, oc.jsx)(qn.e, {
          name: "bolt"
        })
      })
    }

    function Hb(ss) {
      let {
        charge: ws,
        hint: Gs,
        itemNames: us
      } = ss;
      const ns = lE(),
        {
          t: cs
        } = (0, xn.B)(),
        [Es, Ks, bs, os, Zs, Us, Ps] = ws,
        [xs, qs] = function(ss) {
          var ws;
          const [Gs, us] = yb((() => ss), ss);
          return [gb(null !== (ws = Gs.get("")) && void 0 !== ws ? ws : null, ss), ss => {
            us("", ss)
          }]
        }(Ps),
        ks = xs === Ps ? Us : !xs,
        Qs = os >= Zs,
        Ms = Es.find((ss => {
          let [, ws, Gs] = ss;
          return Gs < .9 * ws
        }));
      let ls = `${Ob}coreChargeWaiting`,
        ms = {};
      return Qs ? ls = `${Ob}coreChargeDone` : xs ? ls = `${Ob}coreChargeStopped` : ks && Gs ? (ls = `${Ob}${Gs[0]}`, ms = {
        item: (0, vn.e)(cs, Gs[1])
      }) : ks && Ms ? (ls = `${Ob}coreChargeShort`, ms = {
        item: (0, vn.e)(cs, Ms[0])
      }) : ks && Ks > 0 && !bs ? ls = `${Ob}coreChargePower` : ks && (ls = `${Ob}coreChargeRunning`), (0, oc.jsxs)("div", {
        className: bn()("Baf2CoreCharge", {
          Waiting: !ks && !Qs,
          Done: Qs
        }),
        children: [(0, oc.jsxs)("h4", {
          children: [cs(`${Ob}coreChargeTitle`), (0, oc.jsx)("span", {
            children: cs(`${Ob}coreChargeProgress`, {
              done: Ib(os),
              need: Ib(Zs)
            })
          })]
        }), (0, oc.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, oc.jsx)("div", {
            style: {
              width: 100 * Math.min(os, Zs) / Zs + "%"
            }
          })
        }), (0, oc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Es.map((ss => {
            var ws;
            let [Gs, ns, Es] = ss;
            const Ks = Es >= .9 * ns;
            return (0, oc.jsxs)("li", {
              className: bn()({
                Done: Ks,
                Short: ks && !Ks
              }),
              children: [(0, oc.jsx)(eb, {
                item: Gs
              }), (0, oc.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, oc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, oc.jsx)(Qn.b, {
                    text: null !== (ws = us[Gs]) && void 0 !== ws ? ws : Gs
                  }), (0, oc.jsx)("span", {
                    children: cs(`${Ob}coreChargeItem`, {
                      now: String(Es),
                      need: String(ns)
                    })
                  })]
                }), (0, oc.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, oc.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Es/ns)}%`
                    }
                  })
                })]
              })]
            }, Gs)
          })), Ks > 0 && (0, oc.jsxs)("li", {
            className: bn()("Baf2CoreChargePower", {
              Short: ks && !bs
            }),
            children: [(0, oc.jsx)(Bb, {}), (0, oc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, oc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, oc.jsx)("span", {
                  children: cs(`${Ob}coreChargePowerRow`, {
                    power: Jw(Ks)
                  })
                })
              })
            })]
          })]
        }), (0, oc.jsx)("p", {
          className: "Baf2CoreHint",
          children: cs(ls, ms)
        }), !Qs && (ks || xs) && (0, oc.jsx)("button", {
          type: "button",
          className: bn()("Baf2CoreChargeToggle", {
            Stopped: xs
          }),
          onClick: () => {
            ns.send(Cs, {
              baf2CoreAction: "chargePause"
            }), qs(!xs)
          },
          children: cs(xs ? `${Ob}coreChargeRestart` : `${Ob}coreChargeStop`)
        })]
      })
    }

    function Tb(ss) {
      let {
        charge: ws,
        reached: Gs,
        itemNames: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)();
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2CoreCharge", {
          Done: Gs
        }),
        children: [(0, oc.jsxs)("h4", {
          children: [ns(`${Ob}coreChargeTitle`), (0, oc.jsx)("span", {
            children: ns(`${Ob}coreChargeSpecTime`, {
              time: Ib(ws.seconds)
            })
          })]
        }), (0, oc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ws.items.map((ss => {
            var ws;
            let {
              item: cs,
              amount: Es
            } = ss;
            return (0, oc.jsxs)("li", {
              className: bn()({
                Done: Gs
              }),
              children: [(0, oc.jsx)(eb, {
                item: cs
              }), (0, oc.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, oc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, oc.jsx)(Qn.b, {
                    text: null !== (ws = us[cs]) && void 0 !== ws ? ws : cs
                  }), (0, oc.jsx)("span", {
                    children: ns(`${Ob}coreChargeSpecItem`, {
                      need: String(Es)
                    })
                  })]
                })
              })]
            }, cs)
          })), ws.powerPerS > 0 && (0, oc.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, oc.jsx)(Bb, {}), (0, oc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, oc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, oc.jsx)("span", {
                  children: ns(`${Ob}coreChargePowerRow`, {
                    power: Jw(ws.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const hb = "buildAFactory2Game:";

    function Sb(ss) {
      let {
        def: ws,
        reached: Gs,
        banked: us,
        itemNames: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)();
      return (0, oc.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ws.cost.map((ss => {
          let {
            item: ws,
            amount: Es
          } = ss;
          const Ks = Gs ? 0 : us(ws);
          return (0, oc.jsx)("li", {
            children: (0, oc.jsx)(kb, {
              item: ws,
              itemNames: ns,
              children: (0, oc.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Ks > 0 ? cs(`${hb}coreBankedFor`, {
                  amount: String(Ks),
                  total: String(Es)
                }) : `\xd7${Es}`
              })
            })
          }, ws)
        }))
      })
    }

    function tb(ss, ws) {
      if (ws >= Zs()) return ss(`${hb}coreMaxTier`);
      const Gs = os[ws + 1];
      return Gs && !Gs.startsWith("upgradeCore") ? ss(`${hb}coreGateQuest`, {
        quest: ss(`${hb}quest_${Gs}`)
      }) : ss(`${hb}coreGateClosed`)
    }

    function Rb() {
      const {
        t: ss
      } = (0, xn.B)(), ws = lE(), Gs = (0, us.useRef)(null), ns = (0, us.useRef)(Date.now());
      return rj(!0, Gs), (0, oc.jsx)("div", {
        ref: Gs,
        className: "Baf2CoreGrow",
        children: (0, oc.jsx)(KE.q, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - ns.current >= 600 && ws.send(Cs, {
              baf2CoreAction: "submit"
            })
          },
          children: ss(`${hb}coreGrow`)
        })
      })
    }

    function Wb(ss) {
      let {
        message: ws,
        itemNames: Gs,
        next: us
      } = ss;
      const ns = lE(),
        {
          t: cs
        } = (0, xn.B)(),
        Es = ws.baf2CoreTier,
        Ks = ws.baf2CoreReady,
        bs = ws.baf2CoreNeeds.filter((ss => {
          let [, ws, Gs, us] = ss;
          return us > 0 && ws < Gs
        })),
        os = ws.baf2CoreNeeds.every((ss => {
          let [, ws, Gs] = ss;
          return ws >= Gs
        })),
        Zs = ws.baf2CoreKeep;
      return (0, oc.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Ks && (0, oc.jsx)(Rb, {}), (0, oc.jsx)("h3", {
            children: cs(`${hb}coreBring`)
          }), (0, oc.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ws.baf2CoreNeeds.map((ss => {
              let [ws, us, Es, Ks] = ss;
              return (0, oc.jsxs)("li", {
                className: bn()({
                  Done: us >= Es
                }),
                children: [(0, oc.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, oc.jsx)(kn.e, {
                    itemName: ws,
                    amount: 0
                  })
                }), (0, oc.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, oc.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, oc.jsx)(Qn.b, {
                      text: Gs[ws]
                    }), (0, oc.jsxs)("span", {
                      children: [us, "/", Es]
                    })]
                  }), (0, oc.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, oc.jsx)("div", {
                      style: {
                        width: 100 * us / Es + "%"
                      }
                    }), Ks > 0 && (0, oc.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Ks / Es + "%"
                      }
                    })]
                  })]
                }), Ks > 0 && us < Es && (0, oc.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    ns.send(Cs, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: ws
                    })
                  },
                  children: cs(`${hb}coreDeposit`, {
                    amount: String(Ks)
                  })
                })]
              }, ws)
            }))
          }), ws.baf2CoreCharge && (0, oc.jsx)(Hb, {
            charge: ws.baf2CoreCharge,
            hint: ws.baf2CoreChargeHint,
            itemNames: Gs
          }), !Ks && bs.length > 1 && (0, oc.jsx)(KE.q, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              ns.send(Cs, {
                baf2CoreAction: "submit"
              })
            },
            children: cs(`${hb}coreHandOver`)
          }), !Ks && void 0 !== Zs && (0, oc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cs(`${hb}coreKeepRest`, {
              item: (0, vn.e)(cs, Zs)
            })
          }), !Ks && !os && 0 === bs.length && void 0 === Zs && (0, oc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cs(`${hb}coreNothingHeld`)
          }), (0, oc.jsx)(zb, {
            message: ws,
            itemNames: Gs
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, oc.jsx)("h3", {
            children: cs(`${hb}coreRewards`)
          }), (0, oc.jsx)(Cb, {
            def: us,
            tier: Es + 1,
            itemNames: Gs
          })]
        })]
      })
    }

    function Vb(ss) {
      let {
        message: ws,
        itemNames: Gs,
        shown: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), cs = ws.baf2CoreTier, Es = Ms(us), Ks = us <= cs, bs = new Map(ws.baf2CoreBanked), os = !ls(cs, ms(ws)) && us === cs;
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2CoreBody", {
          Locked: !Ks
        }),
        children: [(0, oc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, oc.jsx)("h3", {
            children: ns(Ks ? `${hb}coreItTook` : `${hb}coreItNeeds`)
          }), 0 === Es.cost.length && (0, oc.jsx)("p", {
            className: "Baf2CoreHint",
            children: ns(`${hb}coreTierStart`)
          }), Es.cost.length > 0 && (0, oc.jsx)(Sb, {
            def: Es,
            reached: Ks,
            banked: ss => {
              var ws;
              return function(ss, ws, Gs, us) {
                let ns = ss;
                for (let Es = ws + 2; Es <= Gs; Es++) {
                  var cs;
                  const ss = Ms(Es).cost.find((ss => ss.item === us)),
                    ws = Math.min(ns, null !== (cs = null === ss || void 0 === ss ? void 0 : ss.amount) && void 0 !== cs ? cs : 0);
                  if (Es === Gs) return ws;
                  ns -= ws
                }
                return 0
              }(null !== (ws = bs.get(ss)) && void 0 !== ws ? ws : 0, cs, us, ss)
            },
            itemNames: Gs
          }), Es.charge && (0, oc.jsx)(Tb, {
            charge: Es.charge,
            reached: Ks,
            itemNames: Gs
          }), os && (0, oc.jsxs)(oc.Fragment, {
            children: [(0, oc.jsx)("p", {
              className: "Baf2CoreHint",
              children: tb(ns, cs)
            }), (0, oc.jsx)(zb, {
              message: ws,
              itemNames: Gs
            })]
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, oc.jsx)("h3", {
            children: ns(Ks ? `${hb}coreGave` : `${hb}coreLockedRewards`)
          }), (0, oc.jsx)(Cb, {
            def: Es,
            tier: us,
            itemNames: Gs
          })]
        })]
      })
    }

    function Lb(ss, ws) {
      const {
        key: Gs,
        params: us
      } = xs(ws - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ss(`${hb}${Gs}`, us)
    }
    const pb = "buildAFactory2Game:",
      vb = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Yb = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function ab(ss) {
      let {
        view: ws,
        close: Gs,
        askIslands: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), [Es, Ks] = (0, us.useState)(!1);
      (0, us.useEffect)((() => {
        if (!Es) return;
        const ss = window.setTimeout((() => {
          Ks(!1)
        }), rn.b);
        return () => {
          window.clearTimeout(ss)
        }
      }), [Es]);
      const {
        message: bs,
        itemNames: os
      } = ws, Zs = bs.baf2CoreTier, Us = Ms(Zs), Ps = ls(Zs, ms(bs)), [ks, Qs] = bs.baf2CoreMachines, [Cs, gs] = bs.baf2CoreBelts, rs = bs.baf2CoreStorage, Ds = bs.baf2CoreReady, [ys, Fs] = (0, us.useState)(null), zs = (null === ys || void 0 === ys ? void 0 : ys.at) === Zs && ys.ready === Ds ? ys.tier : Ps ? Zs + 1 : Zs;
      let Os = "coreTierLocked";
      zs <= Zs ? Os = "coreTierReached" : zs === Zs + 1 && (Os = "coreTierNext");
      const Is = cs(`${pb}${Ms(zs).nameKey}`),
        es = zs === Zs + 1 ? Ps : null,
        Bs = xs(zs, {
          tier: Os,
          stage: vb[Os],
          atomic: Yb[Os]
        }),
        Hs = cs(`${pb}${Bs.key}`, {
          ...Bs.params,
          name: Is
        }),
        Ts = xs(Zs, qs),
        hs = cs(`${pb}${Ts.key}`, {
          ...Ts.params,
          name: cs(`${pb}${Us.nameKey}`)
        });
      return (0, oc.jsx)(JE.b, {
        close: Gs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2CoreTitle",
                children: cs(`${pb}coreTitle`)
              }), void 0 !== bs.baf2CoreIslandName && (0, oc.jsx)("p", {
                className: "Baf2CoreIsland",
                children: bs.baf2CoreIslandName
              }), (0, oc.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, oc.jsx)("span", {
                  children: hs
                }), (0, oc.jsx)("span", {
                  className: bn()({
                    Full: ks >= Qs
                  }),
                  children: cs(`${pb}coreMachineCount`, {
                    amount: String(ks),
                    total: String(Qs)
                  })
                }), (0, oc.jsx)("span", {
                  className: bn()({
                    Full: Cs >= gs
                  }),
                  children: cs(`${pb}coreBeltCount`, {
                    amount: String(Cs),
                    total: String(gs)
                  })
                }), void 0 !== rs && (0, oc.jsx)("span", {
                  className: bn()({
                    Full: rs[0] >= rs[1]
                  }),
                  children: cs(`${pb}coreStorageCount`, {
                    amount: String(rs[0]),
                    total: String(rs[1])
                  })
                })]
              })]
            }), (0, oc.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [bs.baf2CoreIslands && (0, oc.jsx)(KE.h, {
                className: "Baf2CoreIslandsButton",
                disabled: Es,
                onClick: () => {
                  Ks(!0), ns()
                },
                children: cs(`${pb}islandsOpenButton`)
              }), (0, oc.jsx)(KE.n, {
                onClick: Gs
              })]
            })]
          }), (0, oc.jsx)(xb, {
            tier: Zs,
            shown: zs,
            IU: ss => {
              Fs({
                tier: ss,
                at: Zs,
                ready: Ds
              })
            }
          }), (0, oc.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Hs, zs > Zs + 1 && (0, oc.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Lb(cs, zs)
            })]
          }), 6 === zs && zs > Zs && (0, oc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: cs(`${pb}coreStagesNote`)
          }), 11 === zs && zs > Zs && (0, oc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: cs(`${pb}coreAtomicNote`)
          }), es && (0, oc.jsx)(Wb, {
            message: bs,
            itemNames: os,
            next: es
          }), !es && (0, oc.jsx)(Vb, {
            message: bs,
            itemNames: os,
            shown: zs
          })]
        })
      })
    }
    const fb = {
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
    const Nb = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Nn,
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

    function Xb(ss) {
      return ss.baf2DropCometOreOnly ? "dropCometOre" : ss.baf2DropCometIsotope ? "seed" === ss.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Ab(ss) {
      let {
        message: ws,
        quests: Gs,
        close: ns,
        leave: cs
      } = ss;
      const Es = lE(),
        {
          t: Ks
        } = (0, xn.B)(),
        bs = (0, Hj.k)(Dn, Gs.get()),
        os = function(ss) {
          var ws;
          if (!es(ss.tutorial)) return null;
          const Gs = ss.rows.find((ss => ss.current)),
            us = Gs ? fb[Gs.key] : void 0;
          return null !== (ws = null !== us && void 0 !== us ? us : ss.side ? fb[ss.side.row.key] : void 0) && void 0 !== ws ? ws : null
        }(bs),
        Zs = null === bs.tier || dn(bs.tier),
        Us = Zs ? Nb : Nb.filter((ss => {
          let {
            item: ws
          } = ss;
          return ws !== Nn
        })),
        [Ps, xs] = (0, us.useState)(null),
        qs = null !== Ps && void 0 !== Ps ? Ps : !ws.baf2DropFoundSalvage && Zs,
        ks = ws.baf2DropRuinDistance,
        Qs = ws.baf2DropComet,
        Ms = ws.baf2DropOldWorks,
        ls = ws.baf2DropGrove,
        Cs = function(ss) {
          return 2 + Number(void 0 !== ss.baf2DropComet) + Number(!!ss.baf2DropOwedComet || void 0 !== ss.baf2DropOwedWaitMinutes) + Number(void 0 !== ss.baf2DropDigDistance) + Number(void 0 !== ss.baf2DropOldWorks) + Number(void 0 !== ss.baf2DropGrove)
        }(ws),
        ms = ss => {
          Es.send("baf2Drop", {
            baf2DropTo: ss
          }), cs()
        };
      let gs = Ks("buildAFactory2Game:dropRuinNone");
      if (null !== ks) {
        let ss = ws.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ws.baf2DropRuinOldWorks && (ss = "dropRuinOldWorks");
        const Gs = void 0 === ws.baf2DropRuinCluster ? Ks("buildAFactory2Game:dropRuinOpen") : Ks("buildAFactory2Game:dropRuinCluster", {
          count: String(ws.baf2DropRuinCluster)
        });
        gs = `${Ks(`buildAFactory2Game:${ss}`,{oU:String(ks)})} ${Gs}`
      }
      let rs = Ks("buildAFactory2Game:dropBelowDescription");
      void 0 !== ws.baf2DropBelowLook && (rs = Ks("buildAFactory2Game:dropBelowLook", {
        look: Ks(ws.baf2DropBelowLook)
      }));
      const Ds = "buildAFactory2Game:wildsRegion_survivorGrove" === ws.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        ys = jc(Ks, 60 * function(ss) {
          const [ws, Gs] = (0, us.useState)((() => Date.now())), [ns, cs] = (0, us.useState)(ws);
          return (0, us.useEffect)((() => {
            const ss = Date.now();
            Gs(ss), cs(ss)
          }), [ss]), (0, us.useEffect)((() => {
            const ss = window.setInterval((() => {
              cs(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ss)
            }
          }), []), Math.max(1, ss.baf2DropRenewMinutes - Math.floor((ns - ws) / 6e4))
        }(ws)),
        Fs = function(ss, ws, Gs) {
          return "ruin" === ss && !Gs || "owed" === ss && !ws.baf2DropOwedComet ? null : ss
        }(os, ws, null !== ks),
        zs = function(ss) {
          for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
          return bn()("Baf2DropTile", ...Gs, {
            Wanted: Fs === ss
          })
        };
      return (0, oc.jsx)(JE.b, {
        close: ns,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, oc.jsxs)("section", {
          className: bn()("Baf2Panel Baf2DropMap", {
            Many: Cs >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Ks("buildAFactory2Game:dropMapTitle")
              }), (0, oc.jsx)("p", {
                children: Ks("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, oc.jsx)(KE.n, {
              onClick: ns
            })]
          }), (0, oc.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Qs && (0, oc.jsxs)(KE.G, {
              className: zs("comet", "Baf2DropComet"),
              onClick: () => {
                ms("comet")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropComet")
              }), (0, oc.jsx)("span", {
                children: Ks(`buildAFactory2Game:${Xb(ws)}`, {
                  oU: String(Qs)
                })
              })]
            }), ws.baf2DropOwedComet && (0, oc.jsxs)(KE.G, {
              className: zs("owed", "Baf2DropComet"),
              onClick: () => {
                ms("owed")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropOwedComet")
              }), (0, oc.jsx)("span", {
                children: ws.baf2DropOwedIsotope ? Ks("buildAFactory2Game:dropOwedIsotopeDescription") : Ks("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ws.baf2DropOwedWaitMinutes && (0, oc.jsxs)(KE.G, {
              className: zs("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropOwedComet")
              }), (0, oc.jsx)("span", {
                children: Ks("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ws.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, oc.jsxs)(KE.h, {
              className: zs("below"),
              onClick: () => {
                ms("below")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropBelow")
              }), (0, oc.jsx)("span", {
                children: rs
              })]
            }), void 0 !== ws.baf2DropDigDistance && (0, oc.jsxs)(KE.s, {
              className: zs("dig"),
              onClick: () => {
                ms("dig")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropDig")
              }), (0, oc.jsx)("span", {
                children: Ks("buildAFactory2Game:dropDigDescription", {
                  oU: String(ws.baf2DropDigDistance),
                  y: Kc(ws.baf2DropDigY)
                })
              })]
            }), void 0 !== ls && (0, oc.jsxs)(KE.s, {
              className: zs("grove", "Baf2DropGrove"),
              onClick: () => {
                ms("grove")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropGrove")
              }), (0, oc.jsx)("span", {
                children: Ks(`buildAFactory2Game:${Ds}`, {
                  oU: String(ls)
                })
              })]
            }), (0, oc.jsxs)(KE.q, {
              className: zs("ruin"),
              disabled: null === ks,
              onClick: () => {
                ms("ruin")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropRuin")
              }), (0, oc.jsx)("span", {
                children: gs
              })]
            }), void 0 !== Ms && (0, oc.jsxs)(KE.X, {
              className: zs("works"),
              onClick: () => {
                ms("works")
              },
              children: [(0, oc.jsx)("strong", {
                children: Ks("buildAFactory2Game:dropOldWorks")
              }), (0, oc.jsx)("span", {
                children: Ks("buildAFactory2Game:dropOldWorksDescription", {
                  oU: String(Ms)
                })
              })]
            })]
          }), (0, oc.jsx)("p", {
            className: "Baf2DropRenew",
            children: Ks("buildAFactory2Game:dropRenew", {
              time: ys
            })
          }), (0, oc.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: qs,
            onToggle: ss => {
              ss.currentTarget.open !== qs && xs(ss.currentTarget.open)
            },
            children: [(0, oc.jsx)("summary", {
              children: Ks("buildAFactory2Game:dropSalvageWhat")
            }), (0, oc.jsx)("p", {
              children: Ks("buildAFactory2Game:dropSalvageIntro")
            }), (0, oc.jsx)("ul", {
              children: Us.map((ss => {
                let {
                  item: ws,
                  nameKey: Gs,
                  useKey: us,
                  params: ns
                } = ss;
                return (0, oc.jsxs)("li", {
                  children: [(0, oc.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, oc.jsx)(kn.e, {
                      itemName: ws,
                      amount: 0
                    })
                  }), (0, oc.jsxs)("span", {
                    children: [(0, oc.jsx)("strong", {
                      children: Ks(Gs)
                    }), ": ", Ks(us, ns)]
                  })]
                }, ws)
              }))
            })]
          })]
        })
      })
    }
    const db = "buildAFactory2Game:";

    function ib(ss, ws) {
      return ss.sendIslandEdit(nw, {
        baf2CoopAction: "leave",
        baf2IslandId: ws.baf2IslandId
      })
    }

    function so(ss) {
      let {
        card: ws,
        canRename: Gs,
        done: ns,
        t: cs
      } = ss;
      const Es = lE(),
        [Ks, bs] = (0, us.useState)(ws.baf2IslandName),
        os = sj(Ks),
        Zs = "" === os || wj(os),
        Us = () => {
          !Zs && Gs && (os !== ws.baf2IslandName ? ns(Es.sendIslandEdit(uw, {
            baf2IslandsAction: "rename",
            baf2IslandId: ws.baf2IslandId,
            baf2IslandName: os
          })) : ns(null))
        },
        Ps = () => {
          ns(null)
        };
      return (0, oc.jsxs)("div", {
        className: "Baf2IslandForm",
        ...mj(Ps),
        children: [(0, oc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [cs(`${db}islandsRenameLabel`), (0, oc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ks,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gj,
            onChange: ss => {
              bs(ss.target.value)
            },
            ...Cj(Us, Ps)
          })]
        }), "" === os && (0, oc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: cs(`${db}islandsRenameEmpty`)
        }), wj(os) && (0, oc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: cs(`${db}islandsNameReserved`)
        }), (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, oc.jsx)(KE.s, {
            disabled: Zs || !Gs,
            onClick: Us,
            children: cs(`${db}islandsRenameSave`)
          }), (0, oc.jsx)(KE.h, {
            onClick: Ps,
            children: cs(`${db}islandsCancel`)
          })]
        })]
      })
    }

    function wo(ss) {
      let {
        card: ws,
        canDelete: Gs,
        done: ns,
        t: cs
      } = ss;
      const Es = lE(),
        [Ks, bs] = (0, us.useState)(""),
        os = function(ss, ws) {
          return sj(ss).toLowerCase() === sj(ws).toLowerCase()
        }(Ks, ws.baf2IslandName),
        Zs = () => {
          os && Gs && ns(Es.sendIslandEdit(uw, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: ws.baf2IslandId
          }))
        },
        Us = () => {
          ns(null)
        },
        Ps = oj("name"),
        [xs, qs = ""] = cs(`${db}islandsDeleteConfirm`, {
          name: Ps
        }).split(Ps);
      return (0, oc.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...mj(Us),
        children: [(0, oc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, oc.jsxs)("span", {
            children: [xs, (0, oc.jsx)("strong", {
              children: ws.baf2IslandName
            }), qs]
          }), (0, oc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ks,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: gj,
            onChange: ss => {
              bs(ss.target.value)
            },
            ...Cj(Zs, Us)
          })]
        }), kj(ws) && (0, oc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cs(`${db}islandsDeleteLeftBack`)
        }), (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, oc.jsx)(KE.X, {
            disabled: !os || !Gs,
            onClick: Zs,
            children: cs(`${db}islandsDeleteForGood`)
          }), (0, oc.jsx)(KE.h, {
            onClick: Us,
            children: cs(`${db}islandsCancel`)
          })]
        })]
      })
    }

    function Go(ss) {
      let {
        members: ws,
        t: Gs
      } = ss;
      const us = ws.length;
      return (0, oc.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, oc.jsxs)("span", {
          children: [1 === us ? Gs(`${db}islandsPlayersOne`) : Gs(`${db}islandsPlayers`, {
            count: String(us)
          }), " "]
        }), ws.map(((ss, ws) => (0, oc.jsxs)("span", {
          className: bn()("Baf2IslandMember", {
            Here: ss.baf2MemberHere
          }),
          title: ss.baf2MemberHere ? Gs(`${db}islandsPlayerHere`) : void 0,
          children: [ss.baf2MemberName, ws < us - 1 ? ", " : ""]
        }, ss.baf2MemberKey)))]
      })
    }

    function uo(ss) {
      let {
        card: ws,
        answered: Gs,
        nowMs: ns,
        t: cs
      } = ss;
      const Es = lE(),
        [Ks, bs] = (0, us.useState)(new Map),
        os = kj(ws);
      if (!os) return null;
      return (0, oc.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, oc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: cs(`${db}islandsLeftTitle`)
        }), (0, oc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: os.left.map((ss => {
            const us = ss.baf2LeftKey,
              Zs = Mj(Ks.get(us), Gs, ns),
              Us = function(ss) {
                return 1 === ss ? [`${XK}islandsLeftItemsOne`] : [`${XK}islandsLeftItems`, {
                  count: String(ss)
                }]
              }(ss.baf2LeftItems);
            return (0, oc.jsx)("li", {
              className: bn()("Baf2IslandPerson", {
                Pending: Zs
              }),
              children: (0, oc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, oc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2LeftName
                }), (0, oc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: cs(Us[0], Us[1])
                }), os.claim && (0, oc.jsx)(KE.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: Zs,
                  onClick: () => {
                    (ss => {
                      const Gs = Es.sendIslandEdit(nw, {
                        baf2CoopAction: "claim",
                        baf2IslandId: ws.baf2IslandId,
                        baf2LeftKey: ss
                      });
                      bs((ws => new Map(ws).set(ss, {
                        atMs: Date.now(),
                        answer: Gs
                      })))
                    })(us)
                  },
                  children: cs(`${db}islandsClaim`)
                })]
              })
            }, us)
          }))
        }), os.goThere && (0, oc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cs(`${db}islandsClaimGoThere`)
        })]
      })
    }

    function no(ss) {
      let {
        card: ws,
        view: Gs,
        blocked: ns,
        maxIslands: cs,
        answered: Es,
        nowMs: Ks,
        done: bs,
        openSocial: os,
        t: Zs
      } = ss;
      const Us = lE(),
        [Ps, xs] = (0, us.useState)(new Map),
        [qs, ks] = (0, us.useState)(new Map),
        [Qs, Ms] = (0, us.useState)(null),
        ls = (0, us.useRef)(null);
      Fj(ls);
      const Cs = ws.baf2IslandId,
        ms = ws.baf2IslandCoop,
        gs = null !== ms && void 0 !== ms && ms.baf2CoopMembers.some((ss => ss.baf2MemberKey === Qs)) ? Qs : null,
        rs = function(ss, ws) {
          const Gs = ss.baf2IslandCoop;
          return Gs && Qj(Gs) || null !== ws ? void 0 : ss.baf2IslandInvitable
        }(ws, ns),
        Ds = function(ss, ws) {
          const Gs = ss.baf2IslandCoop;
          return Gs && Qj(Gs) ? {
            key: `${XK}islandsCoopFull`,
            params: {
              max: String(Gs.baf2CoopMax)
            }
          } : void 0 !== ss.baf2IslandInvitable && null === ws || Gs && !Gs.baf2CoopManageHere ? null : "degraded" === ws || "stuck" === ws ? {
            key: `${XK}islandsInviteNotLoaded`
          } : null === ws || function(ss) {
            return "notHome" === ss || "wilds" === ss || "visiting" === ss
          }(ws) || cj(ws) ? {
            key: `${XK}islandsInviteGoThere`
          } : {
            key: `${XK}islandsInviteBusy`
          }
        }(ws, ns),
        ys = () => {
          var ss;
          Ms(null), null === (ss = ls.current) || void 0 === ss || ss.focus()
        };
      return (0, oc.jsxs)("div", {
        ref: ls,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...mj(null === gs ? bs : ys),
        children: [ms && (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Zs(`${db}islandsPlayersTitle`, {
              count: String(ms.baf2CoopMembers.length),
              max: String(ms.baf2CoopMax)
            })
          }), (0, oc.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: ms.baf2CoopMembers.map(((ss, ws) => {
              const us = ss.baf2MemberKey,
                ns = Mj(Ps.get(us), Es, Ks);
              return (0, oc.jsxs)("li", {
                className: bn()("Baf2IslandPerson", {
                  Pending: ns
                }),
                children: [(0, oc.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, oc.jsx)("span", {
                    className: bn()("Baf2IslandPersonName", {
                      Here: ss.baf2MemberHere
                    }),
                    children: ss.baf2MemberName
                  }), ss.baf2MemberHere && (0, oc.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Zs(`${db}islandsPlayerHere`)
                  }), 0 === ws && (0, oc.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Zs(`${db}islandsPlayerOwner`)
                  }), Gs.remove && ws > 0 && !ns && gs !== us && (0, oc.jsx)(KE._, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ss;
                      Ms(us), null === (ss = ls.current) || void 0 === ss || ss.focus()
                    },
                    children: Zs(`${db}islandsRemove`)
                  })]
                }), gs === us && (0, oc.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, oc.jsx)("p", {
                    children: Zj(Zs, `${db}islandsRemoveConfirm`, {
                      player: ss.baf2MemberName
                    })
                  }), (0, oc.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, oc.jsx)(KE.X, {
                      onClick: () => {
                        (ss => {
                          const ws = Us.sendIslandEdit(nw, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Cs,
                            baf2MemberKey: ss.baf2MemberKey
                          });
                          xs((Gs => new Map(Gs).set(ss.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ws
                          }))), ys()
                        })(ss)
                      },
                      children: Zs(`${db}islandsRemoveYes`)
                    }), (0, oc.jsx)(KE.h, {
                      onClick: ys,
                      children: Zs(`${db}islandsCancel`)
                    })]
                  })]
                })]
              }, us)
            }))
          })]
        }), (void 0 !== rs || null !== Ds) && (0, oc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Zs(`${db}islandsInviteTitle`)
        }), !ms && (void 0 !== rs || null !== Ds) && (0, oc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Zs(`${db}islandsInviteShareNote`)
        }), 0 === (null === rs || void 0 === rs ? void 0 : rs.length) && (0, oc.jsx)(co, {
          openSocial: os,
          t: Zs
        }), void 0 !== rs && rs.length > 0 && (0, oc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: rs.map((ss => {
            const ws = !0 === ss.baf2InvitableSent || Mj(qs.get(ss.baf2InvitableId), Es, Ks);
            return (0, oc.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, oc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, oc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2InvitableName
                }), ss.baf2InvitableFull && !ws && (0, oc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Zs(`${db}islandsInviteTheirFull`, {
                    max: String(cs)
                  })
                }), (ws || !ss.baf2InvitableFull) && (0, oc.jsx)(KE.s, {
                  className: "Baf2IslandPersonButton",
                  disabled: ws,
                  onClick: () => {
                    (ss => {
                      const ws = Us.sendIslandEdit(nw, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Cs,
                        baf2InvitableId: ss
                      });
                      ks((Gs => new Map(Gs).set(ss, {
                        atMs: Date.now(),
                        answer: ws
                      })))
                    })(ss.baf2InvitableId)
                  },
                  children: Zs(ws ? `${db}islandsInvited` : `${db}islandsInvite`)
                })]
              })
            }, ss.baf2InvitableId)
          }))
        }), Ds && (0, oc.jsx)(Ij, {
          note: Ds,
          t: Zs
        }), (0, oc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, oc.jsx)(KE.h, {
            onClick: bs,
            children: Zs(`${db}islandsDone`)
          })
        })]
      })
    }

    function co(ss) {
      let {
        openSocial: ws,
        t: Gs
      } = ss;
      return (0, oc.jsxs)(oc.Fragment, {
        children: [(0, oc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Gs(ws ? `${db}islandsInviteNobody` : `${db}islandsInviteNobodyGuest`)
        }), ws && (0, oc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, oc.jsx)(KE.h, {
            onClick: ws,
            children: Gs("socialBar:social")
          })
        })]
      })
    }

    function Eo(ss) {
      let {
        className: ws,
        text: Gs,
        ConfirmButton: ns,
        confirmLabel: cs,
        canConfirm: Es,
        send: Ks,
        done: bs,
        t: os
      } = ss;
      const Zs = (0, us.useRef)(null);
      Fj(Zs);
      const Us = () => {
        bs(null)
      };
      return (0, oc.jsxs)("div", {
        ref: Zs,
        tabIndex: -1,
        className: bn()("Baf2IslandForm", ws),
        ...mj(Us),
        children: [(0, oc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Gs
        }), (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, oc.jsx)(ns, {
            disabled: !Es,
            onClick: () => {
              Es && bs(Ks())
            },
            children: cs
          }), (0, oc.jsx)(KE.h, {
            onClick: Us,
            children: os(`${db}islandsCancel`)
          })]
        })]
      })
    }

    function Jo(ss) {
      return "hidden" !== ss
    }

    function Ko(ss) {
      var ws, Gs;
      let {
        card: ns,
        keepOwn: cs,
        blocked: Es,
        maxIslands: Ks,
        serverNowMs: bs,
        nowMs: os,
        actions: Zs,
        full: Us,
        waits: Ps,
        answered: xs,
        mode: qs,
        setMode: ks,
        pending: Qs,
        onSent: Ms,
        switchTo: ls,
        leave: Cs,
        coopOn: ms,
        openSocial: gs,
        t: rs
      } = ss;
      const Ds = lE(),
        ys = ns.baf2IslandActive,
        Fs = ys ? null : function(ss, ws) {
          if (ss <= 0) return null;
          const Gs = ws - ss;
          if (Gs < nc) return [`${XK}islandsPlayedJustNow`];
          if (Gs < AK) return [`${XK}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Gs / nc))
          }];
          if (Gs < dK) return [`${XK}islandsPlayedHours`, {
            hours: String(Math.floor(Gs / AK))
          }];
          const us = Math.floor(Gs / dK);
          return 1 === us ? [`${XK}islandsPlayedDay`] : [`${XK}islandsPlayedDays`, {
            days: String(us)
          }]
        }(ns.baf2IslandLastPlayedMs, bs),
        zs = void 0 === (Os = ns.baf2IslandItems) ? null : 0 === Os ? [`${XK}islandsItemsNone`] : 1 === Os ? [`${XK}islandsItemsOne`] : [`${XK}islandsItems`, {
          count: String(Os)
        }];
      var Os;
      const Is = function(ss) {
          return ss ? 1 === ss ? [`${XK}islandsWaitingOne`] : [`${XK}islandsWaiting`, {
            count: String(ss)
          }] : null
        }(ns.baf2IslandWaiting),
        es = ns.baf2IslandUnreadable,
        Bs = ns.baf2IslandCoop,
        Hs = qj(ns, Zs, cs, Us, ms, Es),
        Ts = (0, us.useRef)(null);
      rj(null !== qs, Ts);
      const hs = () => {
          var ss;
          ks(null), null === (ss = Ts.current) || void 0 === ss || ss.focus()
        },
        Ss = (ss, ws) => {
          hs(), null !== ss && Ms(ss, ws)
        },
        ts = (ss, ws) => rs(`${db}${ss}`, {
          time: jc(rs, ws)
        });
      return (0, oc.jsxs)("li", {
        ref: Ts,
        tabIndex: -1,
        className: bn()("Baf2IslandCard", {
          Active: ys,
          Pending: Qs,
          Shared: void 0 !== Bs
        }),
        children: [(0, oc.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, oc.jsx)("strong", {
            className: "Baf2IslandName",
            children: ns.baf2IslandName
          }), ys && (0, oc.jsx)("span", {
            className: "Baf2IslandBadge",
            children: rs(`${db}islandsOnThis`)
          }), Bs && (0, oc.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: rs(`${db}islandsShared`)
          })]
        }), "member" === (null === Bs || void 0 === Bs ? void 0 : Bs.baf2CoopRole) && (0, oc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Zj(rs, `${db}islandsSharedBy`, {
            owner: Bs.baf2CoopOwner
          })
        }), void 0 !== es && (0, oc.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: rs("newer" === es ? `${db}islandsUnreadable` : `${db}islandsDamaged`)
        }), "corrupt" === es && Us && (0, oc.jsx)("p", {
          className: "Baf2IslandStats",
          children: rs(`${db}islandsDamagedFull`)
        }), void 0 === es && (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)(Oj, {
            tier: ns.baf2IslandTier,
            t: rs
          }), (0, oc.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, oc.jsx)("span", {
              children: 1 === ns.baf2IslandQuestsDone ? rs(`${db}islandsQuestsDoneOne`) : rs(`${db}islandsQuestsDone`, {
                count: String(ns.baf2IslandQuestsDone)
              })
            }), (0, oc.jsx)("span", {
              children: 1 === ns.baf2IslandMachines ? rs(`${db}islandsMachinesOne`) : rs(`${db}islandsMachines`, {
                count: String(ns.baf2IslandMachines)
              })
            }), zs && (0, oc.jsx)("span", {
              children: rs(zs[0], zs[1])
            }), Is && (0, oc.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: rs(Is[0], Is[1])
            }), Fs && (0, oc.jsx)("span", {
              children: rs(Fs[0], Fs[1])
            })]
          })]
        }), Bs && void 0 === Bs.baf2CoopState && "people" !== qs && (0, oc.jsx)(Go, {
          members: Bs.baf2CoopMembers,
          t: rs
        }), null === qs && (0, oc.jsx)(uo, {
          card: ns,
          answered: xs,
          nowMs: os,
          t: rs
        }), Hs.note && (0, oc.jsx)(Ij, {
          note: Hs.note,
          className: bn()({
            Unreachable: void 0 !== (null === Bs || void 0 === Bs ? void 0 : Bs.baf2CoopState)
          }),
          t: rs
        }), "rename" === qs && (0, oc.jsx)(so, {
          card: ns,
          canRename: "enabled" === Hs.rename,
          done: Ss,
          t: rs
        }), "delete" === qs && (0, oc.jsx)(wo, {
          card: ns,
          canDelete: "enabled" === Hs.delete,
          done: ss => {
            Ss(ss, Bs ? "delete" : void 0)
          },
          t: rs
        }), "people" === qs && (0, oc.jsx)(no, {
          card: ns,
          view: Hs,
          blocked: Es,
          maxIslands: Ks,
          answered: xs,
          nowMs: os,
          done: hs,
          openSocial: gs,
          t: rs
        }), "leave" === qs && (0, oc.jsx)(Eo, {
          className: "Leave",
          text: Zj(rs, `${db}islandsLeaveConfirm`, {
            island: ns.baf2IslandName,
            owner: null !== (ws = null === (Gs = ns.baf2IslandCoop) || void 0 === Gs ? void 0 : Gs.baf2CoopOwner) && void 0 !== ws ? ws : ""
          }),
          ConfirmButton: KE.X,
          confirmLabel: rs(`${db}islandsLeaveYes`),
          canConfirm: "enabled" === Hs.leave,
          send: () => ib(Ds, ns),
          done: ss => {
            Ss(ss, "leave"), null !== ss && ys && Cs()
          },
          t: rs
        }), "unshare" === qs && (0, oc.jsx)(Eo, {
          className: "Unshare",
          text: Zj(rs, `${db}islandsStopSharingConfirm`, {
            island: ns.baf2IslandName
          }),
          ConfirmButton: KE.s,
          confirmLabel: rs(`${db}islandsStopSharing`),
          canConfirm: "enabled" === Hs.unshare,
          send: () => Ds.sendIslandEdit(nw, {
            baf2CoopAction: "unshare",
            baf2IslandId: ns.baf2IslandId
          }),
          done: ss => {
            Ss(ss), null !== ss && Cs()
          },
          t: rs
        }), null === qs && !Qs && (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ns.baf2IslandName,
          children: [Jo(Hs.switch) && (0, oc.jsx)(KE.s, {
            disabled: "enabled" !== Hs.switch,
            onClick: ls,
            children: "tryAgain" === Hs.switchLabel ? rs(`${db}islandsTryAgain`) : Ps.switch > 0 ? ts("islandsSwitchIn", Ps.switch) : rs(`${db}islandsSwitch`)
          }), Jo(Hs.rename) && (0, oc.jsx)(KE.h, {
            disabled: "enabled" !== Hs.rename,
            onClick: () => {
              ks("rename")
            },
            children: rs(`${db}islandsRename`)
          }), Jo(Hs.people) && (0, oc.jsx)(KE.h, {
            disabled: "enabled" !== Hs.people,
            onClick: () => {
              ks("people")
            },
            children: rs("players" === Hs.peopleLabel ? `${db}islandsPlayersButton` : `${db}islandsInviteButton`)
          }), Jo(Hs.unshare) && (0, oc.jsx)(KE.h, {
            disabled: "enabled" !== Hs.unshare,
            onClick: () => {
              ks("unshare")
            },
            children: rs(`${db}islandsStopSharing`)
          }), Jo(Hs.dismiss) && (0, oc.jsx)(KE.h, {
            disabled: "enabled" !== Hs.dismiss,
            onClick: () => {
              Ms(ib(Ds, ns), "dismiss"), ys && Cs()
            },
            children: rs(`${db}islandsDismiss`)
          }), Jo(Hs.leave) && (0, oc.jsx)(KE._, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Hs.leave,
            onClick: () => {
              ks("leave")
            },
            children: ys && Ps.switch > 0 ? ts("islandsLeaveIn", Ps.switch) : rs(`${db}islandsLeave`)
          }), Jo(Hs.delete) && (0, oc.jsx)(KE._, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Hs.delete,
            onClick: () => {
              ks("delete")
            },
            children: Ps.change > 0 && Hs.deleteWaits ? ts("islandsDeleteIn", Ps.change) : rs(`${db}islandsDelete`)
          })]
        })]
      })
    }
    const jo = "buildAFactory2Game:";

    function bo(ss) {
      let {
        invite: ws,
        actions: Gs,
        full: ns,
        maxIslands: cs,
        waitSeconds: Es,
        focus: Ks,
        focused: bs,
        join: os,
        decline: Zs,
        t: Us
      } = ss;
      const [Ps, xs] = (0, us.useState)(!1), qs = (0, us.useRef)(null);
      rj(Ps, qs), (0, us.useEffect)((() => {
        var ss;
        Ks && (xs(!0), null === (ss = qs.current) || void 0 === ss || ss.focus(), bs())
      }), [Ks, bs]);
      const ks = function(ss, ws, Gs, us, ns) {
          return Gs ? {
            join: !1,
            note: {
              key: `${XK}islandsJoinTooMany`,
              params: {
                max: String(us)
              }
            }
          } : ss.baf2InvitePlayers >= ns ? {
            join: !1,
            note: {
              key: `${XK}islandsJoinFull`
            }
          } : {
            join: ws.switch,
            note: null
          }
        }(ws, Gs, ns, cs, 10),
        Qs = ws.baf2InviteIsland,
        Ms = ws.baf2InvitePlayers,
        ls = () => {
          var ss;
          xs(!1), null === (ss = qs.current) || void 0 === ss || ss.focus()
        },
        Cs = Es > 0 && null === ks.note ? Us(`${jo}islandsJoinIn`, {
          time: jc(Us, Es)
        }) : Us(`${jo}islandsJoin`);
      return (0, oc.jsxs)("li", {
        ref: qs,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Ps ? mj(ls) : {},
        children: [(0, oc.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, oc.jsx)("strong", {
            className: "Baf2IslandName",
            children: Qs
          })
        }), (0, oc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Zj(Us, `${jo}islandsInvitedBy`, {
            owner: ws.baf2InviteOwner
          })
        }), (0, oc.jsx)(Oj, {
          tier: ws.baf2InviteTier,
          t: Us
        }), (0, oc.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, oc.jsx)("span", {
            children: 1 === Ms ? Us(`${jo}islandsPlayersCountOne`) : Us(`${jo}islandsPlayersCount`, {
              count: String(Ms)
            })
          })
        }), ks.note && (0, oc.jsx)(Ij, {
          note: ks.note,
          t: Us
        }), Ps && (0, oc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Zj(Us, `${jo}islandsJoinConfirm`, {
            island: Qs
          })
        }), !Ps && (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Qs,
          children: [(0, oc.jsx)(KE.s, {
            disabled: !ks.join,
            onClick: () => {
              var ss;
              xs(!0), null === (ss = qs.current) || void 0 === ss || ss.focus()
            },
            children: Cs
          }), (0, oc.jsx)(KE.h, {
            onClick: Zs,
            children: Us(`${jo}islandsDecline`)
          })]
        }), Ps && (0, oc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, oc.jsx)(KE.s, {
            disabled: !ks.join,
            onClick: os,
            children: Us(`${jo}islandsJoinYes`)
          }), (0, oc.jsx)(KE.h, {
            onClick: ls,
            children: Us(`${jo}islandsCancel`)
          })]
        })]
      })
    }

    function oo(ss) {
      let {
        invites: ws,
        actions: Gs,
        full: us,
        maxIslands: ns,
        waitSeconds: cs,
        focus: Es,
        focused: Ks,
        leave: bs,
        declined: os,
        t: Zs
      } = ss;
      const Us = lE();
      return (0, oc.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, oc.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Zs(`${jo}islandsInvitesTitle`)
        }), (0, oc.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ws.map((ss => {
            const ws = ss.baf2InviteId;
            return (0, oc.jsx)(bo, {
              invite: ss,
              actions: Gs,
              full: us,
              maxIslands: ns,
              waitSeconds: cs,
              focus: Es === ws,
              focused: Ks,
              join: () => {
                Us.send(nw, {
                  baf2CoopAction: "accept",
                  baf2InviteId: ws
                }), bs()
              },
              decline: () => {
                Us.send(nw, {
                  baf2CoopAction: "decline",
                  baf2InviteId: ws
                }), os(ws)
              },
              t: Zs
            }, ws)
          }))
        })]
      })
    }
    const Zo = "buildAFactory2Game:";

    function Uo(ss) {
      let {
        cards: ws,
        activeName: Gs,
        canStart: ns,
        waitSeconds: cs,
        leave: Es,
        t: Ks
      } = ss;
      const bs = lE(),
        [os, Zs] = (0, us.useState)(!1),
        [Us, Ps] = (0, us.useState)(""),
        xs = (0, us.useRef)(null);
      rj(os, xs), (0, us.useEffect)((() => {
        var ss;
        os && (null === (ss = xs.current) || void 0 === ss || ss.focus())
      }), [os]);
      const qs = Gj(ws),
        ks = sj(Us),
        Qs = wj(ks),
        Ms = () => {
          ns && !Qs && (bs.send(uw, {
            baf2IslandsAction: "new",
            baf2IslandName: ks === qs ? "" : ks
          }), Es())
        },
        ls = () => {
          var ss;
          Zs(!1), null === (ss = xs.current) || void 0 === ss || ss.focus()
        };
      return (0, oc.jsxs)("li", {
        ref: xs,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...os ? mj(ls) : {},
        children: [(0, oc.jsx)("strong", {
          className: "Baf2IslandName",
          children: Ks(`${Zo}islandsNewTitle`)
        }), !os && (0, oc.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ks(`${Zo}islandsNewNote`)
        }), os && (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Zj(Ks, `${Zo}islandsNewConfirm`, {
              name: Gs
            })
          }), (0, oc.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Ks(`${Zo}islandsNewNameLabel`), (0, oc.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Us,
              placeholder: qs,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: gj,
              onChange: ss => {
                Ps(ss.target.value)
              },
              ...Cj(Ms, ls)
            })]
          }), Qs && (0, oc.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Ks(`${Zo}islandsNameReserved`)
          })]
        }), (0, oc.jsxs)("div", {
          className: bn()("Baf2IslandButtons", {
            Stacked: os
          }),
          children: [(0, oc.jsx)(KE.s, {
            disabled: !ns || os && Qs,
            onClick: () => {
              if (!os) return Ps(qs), void Zs(!0);
              Ms()
            },
            children: cs > 0 ? Ks(`${Zo}islandsNewIn`, {
              time: jc(Ks, cs)
            }) : Ks(os ? `${Zo}islandsNewConfirmButton` : `${Zo}islandsNew`)
          }), os && (0, oc.jsx)(KE.h, {
            onClick: ls,
            children: Ks(`${Zo}islandsCancel`)
          })]
        })]
      })
    }

    function Po(ss) {
      var ws, Gs;
      let {
        message: ns,
        arrivedAtMs: cs,
        close: Es,
        leave: Ks,
        openSocial: bs
      } = ss;
      const os = lE(),
        {
          t: Zs
        } = (0, xn.B)(),
        Us = zj(1e3),
        [Ps, xs] = (0, us.useState)(null),
        [qs, ks] = (0, us.useState)(new Map),
        [Qs, Ms] = (0, us.useState)(new Set),
        ls = ns.baf2IslandCards,
        Cs = function(ss, ws, Gs, us) {
          return (null !== ss && void 0 !== ss ? ss : []).filter((ss => ws + ss.baf2InviteLeftMs > Gs && !us.has(ss.baf2InviteId)))
        }(ns.baf2IslandsInvites, cs, Us, Qs),
        ms = Cs.map((ss => ss.baf2InviteId)).join(" "),
        gs = (0, us.useRef)(null),
        rs = Dj(gs);
      yj(), (0, us.useEffect)((() => {
        var ss, ws;
        null !== (ss = gs.current) && void 0 !== ss && ss.contains(document.activeElement) || (null === (ws = gs.current) || void 0 === ws || ws.focus())
      }), [ns, ms]), (0, us.useEffect)((() => {
        ks((ss => function(ss, ws, Gs, us) {
          const ns = new Map;
          for (const cs of ws) {
            const ws = ss.get(cs.baf2IslandId);
            ws && (void 0 !== ws.untilGone || us < ws.answer) && jj(ws, cs, Gs) && ns.set(cs.baf2IslandId, ws)
          }
          return ns.size === ss.size ? ss : ns
        }(ss, ns.baf2IslandCards, Date.now(), ns.baf2IslandsAnswered)))
      }), [ns]);
      const Ds = iK(cs, ns.baf2IslandsWaitMs, Us),
        ys = ns.baf2IslandsBlocked,
        Fs = Ej(ys, Ds),
        zs = function(ss, ws) {
          const Gs = Ej(ss, 0);
          return {
            switch: Gs.switch ? ws : 0,
            change: Gs.change ? ws : 0
          }
        }(ys, Ds),
        Os = ls.length >= ns.baf2IslandsMax,
        Is = ls.length > 0,
        es = function(ss, ws, Gs) {
          return ss + Math.max(0, Gs - ws)
        }(ns.baf2IslandsNowMs, cs, Us),
        Bs = null !== (ws = null === (Gs = ls.find((ss => ss.baf2IslandActive))) || void 0 === Gs ? void 0 : Gs.baf2IslandName) && void 0 !== ws ? ws : "",
        Hs = function(ss) {
          const ws = ss.filter(xj).length;
          return ws <= 1 && ws < ss.length
        }(ls),
        Ts = !0 === ns.baf2IslandsCoop,
        hs = function(ss, ws) {
          const Gs = ss.find((ss => ss.baf2IslandActive)),
            us = null === Gs || void 0 === Gs ? void 0 : Gs.baf2IslandCoop;
          return Gs && "member" === (null === us || void 0 === us ? void 0 : us.baf2CoopRole) ? {
            key: `${XK}islandsKeepOwnMember`,
            names: {
              owner: us.baf2CoopOwner,
              island: Gs.baf2IslandName
            }
          } : {
            key: ws ? `${XK}islandsKeepOwn` : `${XK}islandsKeepOwnSolo`
          }
        }(ls, Ts),
        [Ss, ts] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        void 0 !== ns.baf2IslandsFocusInvite && ts(ns.baf2IslandsFocusInvite)
      }), [ns]);
      const Rs = (0, us.useCallback)((() => {
          ts(null)
        }), []),
        Ws = Ps ? ls.find((ss => ss.baf2IslandId === Ps.id)) : void 0,
        Vs = Ps && Ws && "hidden" !== qj(Ws, Fs, Hs, Os, Ts, ys)[Ps.mode] ? Ps : null;
      return (0, oc.jsx)(JE.b, {
        close: Es,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, oc.jsxs)("section", {
          ref: gs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: rs ? {
            marginTop: `${rs.marginTop}px`,
            maxHeight: `${rs.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Zs(`${Zo}islandsTitle`)
              }), Is && (0, oc.jsx)("p", {
                children: Zs(`${Zo}islandsSubtitle`, {
                  count: String(ls.length),
                  max: String(ns.baf2IslandsMax)
                })
              })]
            }), (0, oc.jsx)(KE.n, {
              ariaLabel: Zs(`${Zo}islandsClose`),
              onClick: Es
            })]
          }), (0, oc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== ys && (0, oc.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Zj(Zs, uj(ys, nj(ls)), {
                island: Bs
              })
            }), Is && Cs.length > 0 && (0, oc.jsx)(oo, {
              invites: Cs,
              actions: Fs,
              full: Os,
              maxIslands: ns.baf2IslandsMax,
              waitSeconds: zs.switch,
              focus: Ss,
              focused: Rs,
              leave: Ks,
              declined: ss => {
                Ms((ws => new Set(ws).add(ss)))
              },
              t: Zs
            }), Is && (0, oc.jsxs)(oc.Fragment, {
              children: [Os && (0, oc.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Zs(`${Zo}islandsFull`, {
                  max: String(ns.baf2IslandsMax)
                })
              }), (0, oc.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Zj(Zs, hs.key, hs.names)
              }), (0, oc.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ls.map((ss => {
                  const ws = ss.baf2IslandId;
                  return (0, oc.jsx)(Ko, {
                    card: ss,
                    keepOwn: Hs,
                    coopOn: Ts,
                    openSocial: bs,
                    blocked: ys,
                    maxIslands: ns.baf2IslandsMax,
                    serverNowMs: es,
                    nowMs: Us,
                    actions: Fs,
                    full: Os,
                    waits: zs,
                    answered: ns.baf2IslandsAnswered,
                    mode: (null === Vs || void 0 === Vs ? void 0 : Vs.id) === ws ? Vs.mode : null,
                    setMode: ss => {
                      xs(null === ss ? null : {
                        id: ws,
                        mode: ss
                      })
                    },
                    pending: jj(qs.get(ws), ss, Us),
                    onSent: (Gs, us) => {
                      ks((ns => {
                        const cs = {
                          atMs: Date.now(),
                          from: ss.baf2IslandName,
                          answer: Gs
                        };
                        return new Map(ns).set(ws, us ? {
                          ...cs,
                          untilGone: us
                        } : cs)
                      }))
                    },
                    leave: Ks,
                    switchTo: () => {
                      os.send(uw, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: ws
                      }), Ks()
                    },
                    t: Zs
                  }, ws)
                })), !Os && (0, oc.jsx)(Uo, {
                  cards: ls,
                  activeName: Bs,
                  canStart: Fs.change,
                  waitSeconds: zs.change,
                  leave: Ks,
                  t: Zs
                })]
              })]
            })]
          })]
        })
      })
    }
    var xo = Gs(4546);
    const qo = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Xw: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      ko = Object.keys(qo),
      Qo = new Set([...Object.keys(Vw), ...[...yw.Press.recipes, ...yw["Wire Mill"].recipes].map((ss => ss.output))]),
      Mo = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Co = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      mo = / Bar$|Alloy$/,
      go = /Porkchop|Beef|Mutton|Venison|Steak/,
      ro = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Do = (0, us.memo)((function(ss) {
      let {
        item: ws,
        name: Gs,
        amount: us,
        selected: ns,
        small: cs,
        onPick: Es
      } = ss;
      return (0, oc.jsxs)("button", {
        type: "button",
        className: bn()("Baf2TermTile", {
          On: ns,
          Small: cs
        }),
        "aria-label": `${Gs}: ${us}`,
        "aria-pressed": ns,
        onClick: () => {
          Es(ws)
        },
        children: [(0, oc.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2TermCount",
          children: Jc(us, 1e4)
        }), !cs && (0, oc.jsx)("span", {
          className: "Baf2TermName",
          children: Gs
        })]
      })
    }));

    function yo(ss) {
      let {
        store: ws,
        close: Gs,
        send: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), {
        isTouchScreen: Es
      } = (0, Jn.t)(["isTouchScreen"]);
      ! function(ss) {
        const [ws, Gs] = (0, us.useState)(ss.version);
        (0, us.useEffect)((() => (Gs(ss.version), ss.subscribe((() => {
          Gs(ss.version)
        })))), [ss])
      }(ws);
      const [Ks, bs] = (0, us.useState)("all"), [os, Zs] = (0, us.useState)(!1), [Us, Ps] = (0, us.useState)(""), [xs, qs] = (0, us.useState)(""), [ks, Qs] = (0, us.useState)(null), [Ms, ls] = (0, us.useState)(!1), [Cs, ms, gs] = function() {
        const ss = (0, us.useRef)(null),
          [ws, Gs] = (0, us.useState)(!1),
          ns = () => {
            const ws = ss.current;
            Gs(null !== ws && ws.scrollLeft + ws.clientWidth < ws.scrollWidth - 1)
          };
        return (0, us.useEffect)(ns), (0, us.useEffect)((() => {
          const ws = ss.current;
          if (!ws) return;
          const Gs = new ResizeObserver(ns);
          return Gs.observe(ws), () => {
            Gs.disconnect()
          }
        }), []), [ss, ws, ns]
      }(), rs = (0, us.useMemo)((() => new Map), [cs]), Ds = ss => {
        let ws = rs.get(ss);
        return void 0 === ws && (ws = function(ss, ws) {
          const Gs = /^(.+) \((.+)\)$/.exec(ss);
          return Gs ? ws(Gs[2], Gs[1]) : ss
        }((0, vn.e)(cs, ss), ((ss, ws) => cs("buildAFactory2Game:terminalTileKind", {
          kind: ss,
          base: ws
        }))), rs.set(ss, ws)), ws
      }, ys = ws.isReadOnly(), Fs = Ms && !ys, zs = ws.recent(), Os = ws.items(), Is = xs.trim().toLowerCase(), es = Fs ? ws.heldItems(ks) : ("recent" === Ks ? zs : Os).filter((ss => {
        const ws = Ds(ss);
        return ("all" === Ks || "recent" === Ks || function(ss) {
          return sc(ss) ? "farm" : Mo.test(ss) ? "nuclear" : mo.test(ss) ? "bars" : go.test(ss) ? "farm" : Co.test(ss) ? "Xw" : Qo.has(ss) ? "parts" : ro.test(ss) ? "farm" : "other"
        }(ss) === Ks) && ("" === Is || ws.toLowerCase().includes(Is)) && ("" === Us || ws.toUpperCase().startsWith(Us))
      })), Bs = new Set(Os.map((ss => Ds(ss).charAt(0).toUpperCase()))), Hs = ss => Fs ? ws.heldAmount(ss) : ws.amount(ss), Ts = !Fs && "recent" !== Ks && zs.length > 0, hs = function(ss, ws) {
        return null !== ss && ws.includes(ss) ? ss : null
      }(ks, Ts ? [...es, ...zs] : es), Ss = null === hs ? 0 : ws.amount(hs), ts = null === hs ? 0 : Hs(hs), Rs = (0, us.useCallback)((ss => {
        Qs((ws => ws === ss ? null : ss))
      }), []), Ws = ss => ts > 0 || Fs && null === hs && "fill" === ss && es.length > 0, Vs = Fs ? [
        ["one", cs("buildAFactory2Game:terminalStoreOne")],
        ["stack", cs("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", cs(null === hs ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", cs("buildAFactory2Game:terminalTakeOne")],
        ["stack", cs("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", cs("buildAFactory2Game:terminalFill")]
      ], Ls = Fs ? cs("buildAFactory2Game:terminalStoreEmpty") : "" !== Us ? cs("buildAFactory2Game:terminalEmptyLetter", {
        letter: Us
      }) : "" !== Is ? cs("buildAFactory2Game:terminalEmptySearch", {
        query: xs
      }) : cs("buildAFactory2Game:terminalEmpty");
      return (0, oc.jsx)(JE.b, {
        close: Gs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              children: [(0, oc.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: cs(ws.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, oc.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, oc.jsx)("span", {
                  className: bn()({
                    Off: Fs
                  }),
                  children: cs("buildAFactory2Game:terminalSubtitle", {
                    count: String(ws.siloCount())
                  })
                }), !ys && (0, oc.jsx)("span", {
                  className: bn()({
                    Off: !Fs
                  }),
                  children: cs("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !ys && (0, oc.jsx)(xo.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: cs("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: cs("buildAFactory2Game:terminalModeStore")
              }],
              value: Fs ? "store" : "take",
              onChange: ss => {
                ls("store" === ss), Qs(null)
              },
              ariaLabel: cs("buildAFactory2Game:terminalModes")
            }), (0, oc.jsx)(KE.n, {
              onClick: Gs
            })]
          }), (0, oc.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, oc.jsxs)("div", {
              className: bn()("Baf2TermTools", {
                Hidden: Fs
              }),
              children: [(0, oc.jsx)("div", {
                ref: Cs,
                className: bn()("Baf2TermChips", {
                  MoreRight: ms
                }),
                onScroll: gs,
                children: os ? (0, oc.jsxs)(oc.Fragment, {
                  children: [(0, oc.jsx)("button", {
                    type: "button",
                    "aria-label": cs("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Zs(!1), Ps("")
                    },
                    children: "\u2190"
                  }), [...Bs].sort().map((ss => (0, oc.jsx)("button", {
                    type: "button",
                    className: bn()({
                      On: Us === ss
                    }),
                    onClick: () => {
                      Ps(Us === ss ? "" : ss)
                    },
                    children: ss
                  }, ss)))]
                }) : (0, oc.jsxs)(oc.Fragment, {
                  children: [(0, oc.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Zs(!0)
                    },
                    children: cs("buildAFactory2Game:terminalLetters")
                  }), ko.map((ss => (0, oc.jsx)("button", {
                    type: "button",
                    className: bn()({
                      On: Ks === ss
                    }),
                    onClick: () => {
                      bs(ss)
                    },
                    children: cs(qo[ss])
                  }, ss)))]
                })
              }), !Es && (0, oc.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: xs,
                placeholder: cs("buildAFactory2Game:terminalSearch"),
                "aria-label": cs("buildAFactory2Game:terminalSearch"),
                onChange: ss => {
                  qs(ss.target.value)
                },
                onKeyDown: ss => {
                  ss.stopPropagation()
                }
              }), (0, oc.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": cs("buildAFactory2Game:terminalResort"),
                title: cs("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ws.resort()
                },
                children: "\u21c5"
              })]
            }), Ts && (0, oc.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, oc.jsx)("span", {
                children: cs(qo.recent)
              }), zs.map((ss => (0, oc.jsx)(Do, {
                item: ss,
                name: Ds(ss),
                amount: ws.amount(ss),
                selected: hs === ss,
                small: !0,
                onPick: Rs
              }, ss)))]
            }), (0, oc.jsx)("div", {
              className: "Baf2TermTiles",
              children: es.length > 0 ? es.map((ss => (0, oc.jsx)(Do, {
                item: ss,
                name: Ds(ss),
                amount: Hs(ss),
                selected: hs === ss,
                onPick: Rs
              }, ss))) : (0, oc.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Ls
              })
            }), (0, oc.jsxs)("div", {
              className: bn()("Baf2TermActions", {
                Hidden: Fs && 0 === es.length
              }),
              children: [(0, oc.jsx)("span", {
                className: "Baf2TermPicked",
                children: ys ? (0, oc.jsxs)(oc.Fragment, {
                  children: [null !== hs && Ss > 0 ? Ds(hs) : cs("buildAFactory2Game:terminalVisiting"), (0, oc.jsx)("small", {
                    children: cs("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== hs ? (0, oc.jsxs)(oc.Fragment, {
                  children: [Ds(hs), (0, oc.jsx)("small", {
                    children: cs("buildAFactory2Game:terminalStored", {
                      amount: Ss.toLocaleString()
                    })
                  })]
                }) : cs(Fs ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !ys && Vs.map((ss => {
                let [Gs, us] = ss;
                const cs = "fill" === Gs ? KE.q : KE.h;
                return (0, oc.jsx)(cs, {
                  className: "Baf2TermTake",
                  disabled: !Ws(Gs),
                  onClick: () => {
                    (ss => {
                      Ws(ss) && ns(null === hs ? ws.putAll() : Fs ? ws.put(ss, hs) : ws.take(ss, hs))
                    })(Gs)
                  },
                  children: us
                }, Gs)
              }))]
            })]
          })]
        })
      })
    }

    function Fo(ss) {
      let {
        kind: ws,
        icon: Gs,
        label: us,
        number: ns,
        preview: cs,
        note: Es,
        tone: Ks = null,
        share: bs,
        onExplain: os
      } = ss;
      return (0, oc.jsxs)("button", {
        type: "button",
        className: bn()("NxLane", ws, {
          Warn: "warn" === Ks,
          Danger: "danger" === Ks
        }),
        onClick: os,
        children: [(0, oc.jsxs)("span", {
          className: "NxLaneHead",
          children: [Gs, (0, oc.jsx)("span", {
            className: "NxLaneLabel",
            children: us
          })]
        }), (0, oc.jsxs)("span", {
          className: "NxLaneNum",
          children: [ns, cs && (0, oc.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", cs]
          })]
        }), (0, oc.jsx)("span", {
          className: "NxLaneNote",
          children: Es
        }), void 0 !== bs && (0, oc.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, bs)) + "%"
          }
        })]
      })
    }

    function zo(ss) {
      let {
        kind: ws,
        step: Gs,
        short: us,
        planned: ns
      } = ss;
      return (0, oc.jsx)("i", {
        className: bn()("NxPipe", ws, `Step${Gs}`, {
          Short: us,
          Planned: ns
        }),
        "aria-hidden": "true"
      })
    }

    function Oo(ss) {
      let {
        max: ws,
        bands: Gs,
        ticks: us,
        now: ns,
        settle: cs,
        settleTone: Es,
        onExplain: Ks
      } = ss;
      const bs = ss => Math.max(0, Math.min(ws, ss)) / ws * 100 + "%";
      let os = 0;
      return (0, oc.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Ks,
        children: [(0, oc.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Gs.map((ss => {
            const ws = {
              bottom: bs(os),
              height: `calc(${bs(ss.upTo)} - ${bs(os)})`
            };
            return os = ss.upTo, (0, oc.jsx)("i", {
              className: bn()("NxGaugeBand", ss.kind),
              style: ws
            }, ss.kind)
          })), null !== ns && (0, oc.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: bs(ns)
            }
          }), void 0 !== cs && null !== cs && (0, oc.jsx)("i", {
            className: bn()("NxGaugeSettle", {
              Bad: "bad" === Es
            }),
            style: {
              bottom: bs(cs)
            }
          })]
        }), (0, oc.jsx)("span", {
          className: "NxGaugeTicks",
          children: us.map((ss => (0, oc.jsx)("small", {
            style: {
              bottom: bs(ss)
            },
            children: ss
          }, ss)))
        })]
      })
    }

    function Io(ss) {
      const [ws, Gs] = (0, us.useState)(null), [ns, cs] = (0, us.useState)((() => {
        try {
          return null === window.localStorage.getItem(ss)
        } catch {
          return !1
        }
      })), Es = (0, us.useRef)(null);
      (0, us.useEffect)((() => () => {
        null !== Es.current && clearTimeout(Es.current)
      }), []);
      const Ks = (0, us.useCallback)((ws => {
          Gs(ws), cs(!1);
          try {
            window.localStorage.setItem(ss, "1")
          } catch {}
          null !== Es.current && clearTimeout(Es.current), Es.current = setTimeout((() => {
            Es.current = null, Gs(null)
          }), 5e3)
        }), [ss]),
        bs = (0, us.useCallback)(((ws, Gs) => {
          const us = `${ss}:${ws}`;
          try {
            if (null !== window.localStorage.getItem(us)) return;
            window.localStorage.setItem(us, "1")
          } catch {
            return
          }
          Ks(Gs)
        }), [Ks, ss]);
      return {
        explained: ws,
        hinting: ns,
        explain: Ks,
        explainOnce: bs
      }
    }

    function eo(ss) {
      let {
        text: ws,
        tone: Gs,
        explained: us
      } = ss;
      return (0, oc.jsxs)("p", {
        className: bn()("NxStatus", null === us ? Gs : "Explain"),
        "aria-live": "polite",
        children: [null !== us && (0, oc.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== us && void 0 !== us ? us : ws]
      })
    }
    const Bo = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Ho(ss, ws) {
      const Gs = Number(ss[ws]);
      return 1 === Gs || 2 === Gs || 3 === Gs ? Gs : 0
    }

    function To(ss) {
      return !!uK("reactor", ss.baf2RxNeed) || void 0 !== ss.baf2RxLayout && ss.baf2RxNeed.some((ss => {
        let [ws, Gs] = ss;
        return Gs > 0 && Bo.includes(ws)
      }))
    }
    const ho = "buildAFactory2Game:";

    function So(ss) {
      let {
        status: ws,
        store: Gs,
        busy: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)();
      return function(ss) {
        return 0 !== (ss.baf2RxFlags & ts) && (!ss.baf2RxFormed || void 0 !== ss.baf2RxLayout)
      }(ws) ? (0, oc.jsx)(KE.q, {
        disabled: !To(ws) || us,
        onClick: () => {
          Gs.tap("fill", (() => {
            Gs.send("fill")
          }))
        },
        children: ns(void 0 !== ws.baf2RxLayout ? `${ho}rxFillLayout` : `${ho}rxFill`)
      }) : null
    }

    function to(ss) {
      let {
        status: ws,
        store: Gs,
        readOnly: ns,
        bare: cs = !1
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), Ks = ws.baf2RxLayout, [bs, os, Zs] = ws.baf2RxDims, Us = (0, us.useMemo)((() => {
        if (void 0 === Ks) return 0;
        const ss = Uint8Array.from(Ks, ((ss, ws) => Ho(Ks, ws)));
        return HJ([bs - 2, os - 2, Zs - 2], ss).max
      }), [Ks, bs, os, Zs]);
      return void 0 === Ks ? null : (0, oc.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!cs && (0, oc.jsx)("span", {
          className: "Baf2RxHint",
          children: Es(`${ho}rxLayoutLine`, {
            amount: bK(Us)
          })
        }), !ns && (0, oc.jsx)(KE.h, {
          onClick: () => {
            Gs.send("layout", 0)
          },
          children: Es(`${ho}rxLayoutHide`)
        })]
      })
    }
    const Ro = "buildAFactory2Game:",
      Wo = {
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

    function Vo(ss) {
      let {
        id: ws,
        title: Gs,
        body: us,
        bodyParams: ns,
        yes: cs,
        cancel: Es,
        confirm: Ks
      } = ss;
      const {
        t: bs
      } = (0, xn.B)();
      return (0, oc.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ws,
        children: [(0, oc.jsx)("h3", {
          id: ws,
          children: bs(Gs)
        }), (0, oc.jsx)("p", {
          children: bs(us, ns)
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, oc.jsx)(KE.k, {
            onClick: Es,
            children: bs(`${Ro}rxCancel`)
          }), (0, oc.jsx)(KE.X, {
            onClick: Ks,
            children: bs(cs)
          })]
        })]
      })
    }

    function Lo(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }

    function po(ss) {
      let {
        kind: ws,
        cap: Gs,
        busy: ns = !1,
        whyNot: cs = null,
        apart: Es
      } = ss;
      const {
        t: Ks
      } = (0, xn.B)(), [bs, os] = (0, us.useState)(!1), Zs = null !== cs, Us = (0, us.useRef)(null);
      if ((0, us.useEffect)((() => {
          Zs && os(!1)
        }), [Zs]), (0, us.useLayoutEffect)((() => {
          var ss;
          const ws = null === (ss = Us.current) || void 0 === ss ? void 0 : ss.firstElementChild;
          Zs ? null === ws || void 0 === ws || ws.setAttribute("aria-disabled", "true") : ns || null === ws || void 0 === ws || ws.removeAttribute("aria-disabled")
        })), !bs || Zs) return (0, oc.jsx)("span", {
        ref: Us,
        className: "Baf2RxApartWrap",
        children: (0, oc.jsx)(KE.k, {
          disabled: ns,
          className: bn()({
            Baf2RxNotYet: Zs
          }),
          onClick: () => {
            cs ? cs() : os(!0)
          },
          children: Ks(`${Ro}rxApart`)
        })
      });
      const Ps = "battery" === ws,
        xs = void 0 === Gs ? `${Ro}batApartConfirmBodyPlan` : `${Ro}batApartConfirmBody`;
      return (0, oc.jsx)(Vo, {
        id: `baf2ApartTitle_${ws}`,
        title: Ps ? `${Ro}batApartConfirmTitle` : `${Ro}rxApartConfirmTitle`,
        body: Ps ? xs : `${Ro}rxApartConfirmBody`,
        bodyParams: void 0 === Gs ? void 0 : {
          cap: Gs
        },
        yes: `${Ro}rxApart`,
        cancel: () => {
          os(!1)
        },
        confirm: () => {
          os(!1), Es()
        }
      })
    }

    function vo(ss) {
      let {
        mood: ws,
        big: Gs
      } = ss;
      const us = Wo[ws],
        ns = [];
      return us.rows.forEach(((ss, ws) => {
        for (let Gs = 0; Gs < ss.length; Gs++) "." !== ss[Gs] && ns.push((0, oc.jsx)("rect", {
          x: Gs + 1,
          y: ws + 1,
          width: 1,
          height: 1,
          fill: "w" === ss[Gs] ? "#8fd3ff" : us.colour
        }, `${Gs},${ws}`))
      })), (0, oc.jsxs)("svg", {
        className: bn()("Baf2RxFace", {
          Big: Gs,
          Alarm: "alarm" === ws
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, oc.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, oc.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), ns]
      })
    }

    function Yo(ss) {
      return Ec(ss, "+").replace("+", "")
    }

    function ao(ss) {
      let {
        kind: ws,
        dims: Gs,
        cap: us,
        disabled: ns,
        compact: cs,
        resize: Es
      } = ss;
      const {
        t: Ks
      } = (0, xn.B)(), {
        min: bs,
        max: os
      } = eG(ws), Zs = Math.min(us, os), Us = [`${Ro}rxWide`, `${Ro}rxTall`, `${Ro}rxDeep`], Ps = {
        w: String(Gs[0]),
        h: String(Gs[1]),
        d: String(Gs[2]),
        blocks: String(jK(ws, Gs))
      };
      return (0, oc.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, oc.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Gs.map(((ss, ws) => {
            const cs = us => {
                const ns = [Gs[0], Gs[1], Gs[2]];
                ns[ws] = ss + us, Es(ns)
              },
              Ps = ss >= Zs;
            return (0, oc.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, oc.jsx)("button", {
                type: "button",
                "aria-label": Ks(`${Ro}rxSmaller`),
                disabled: ns || ss <= bs,
                onClick: () => {
                  cs(-1)
                },
                children: "\u2212"
              }), (0, oc.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ss, (0, oc.jsx)("small", {
                  children: Ks(Us[ws])
                })]
              }), (0, oc.jsx)("button", {
                type: "button",
                "aria-label": Ks(`${Ro}rxBigger`),
                disabled: ns || Ps,
                onClick: () => {
                  cs(1)
                },
                children: Ps && us < os ? "\ud83d\udd12" : "+"
              })]
            }, Us[ws])
          }))
        }), !cs && (0, oc.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ws ? Ks(`${Ro}rxSizeLine`, {
            ...Ps,
            water: String(KK(Gs))
          }) : Ks(`${Ro}batSizeLine`, Ps)
        })]
      })
    }

    function fo(ss) {
      let {
        on: ws,
        label: Gs,
        disabled: us,
        locked: ns,
        pending: cs,
        toggle: Es
      } = ss;
      return (0, oc.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ws,
        disabled: us,
        "aria-disabled": ns || void 0,
        className: bn()("Baf2RxSwitch", {
          On: ws,
          Locked: ns,
          Pending: cs
        }),
        onClick: Es,
        children: [(0, oc.jsx)("span", {
          className: "Baf2RxKnob"
        }), Gs]
      })
    }
    const No = "buildAFactory2Game:",
      Xo = .95;

    function Ao(ss, ws) {
      return 0 !== (ss.baf2RxFlags & ws)
    }

    function io(ss) {
      return "cryo" === ss ? Kw.m : Kw.n
    }

    function sZ(ss) {
      var ws, Gs, us, ns, cs, Es, Ks, bs, os;
      return ss.baf2RxCryo ? {
        tU: "cryo",
        usePerS: null !== (ns = ss.baf2RxCryoUse) && void 0 !== ns ? ns : 0,
        needPerS: null !== (cs = ss.baf2RxCryoNeed) && void 0 !== cs ? cs : 0,
        inPerS: null !== (Es = ss.baf2RxCryoIn) && void 0 !== Es ? Es : 0,
        stored: null !== (Ks = ss.baf2RxCryoStored) && void 0 !== Ks ? Ks : 0,
        makersShort: null !== (bs = ss.baf2RxMixersShort) && void 0 !== bs ? bs : 0,
        waterBeside: null !== (os = ss.baf2RxWaterUse) && void 0 !== os ? os : 0,
        pct: ss.baf2RxWater
      } : {
        tU: "water",
        usePerS: null !== (ws = ss.baf2RxWaterUse) && void 0 !== ws ? ws : 0,
        needPerS: null !== (Gs = ss.baf2RxWaterNeed) && void 0 !== Gs ? Gs : 0,
        inPerS: ss.baf2RxWaterIn,
        stored: ss.baf2RxWaterStored,
        makersShort: null !== (us = ss.baf2RxCondensersShort) && void 0 !== us ? us : 0,
        waterBeside: 0,
        pct: ss.baf2RxWater
      }
    }

    function wZ(ss) {
      const ws = "running" === ss.baf2RxState || "idle" === ss.baf2RxState;
      return ss.baf2RxFormed && ss.baf2RxTarget !== ss.baf2RxThrottle && ws ? GZ(ss, ss.baf2RxTarget) : null
    }

    function GZ(ss, ws) {
      const [Gs, us, ns, , , , cs, , Es] = ss.baf2RxStats, Ks = Ao(ss, hs), bs = sZ(ss), os = bs.pct / 100, {
        gen: Zs,
        out: Us,
        load: Ps
      } = function(ss, ws, Gs, us) {
        const ns = Gs ? yJ : 1,
          cs = Math.min(ss.fuelHeat * ns * Math.max(0, Math.min(1, ws)), ss.size * ns);
        return {
          gen: cs,
          out: cs,
          load: YJ(cs, ss.cooling, us)
        }
      }({
        fuelHeat: Gs,
        cooling: us,
        size: ns
      }, ws / 100, Ks, os), xs = fJ(cs || BJ(...ss.baf2RxDims)), qs = ss.baf2RxHeat, ks = Math.abs(Ps - qs), Qs = function(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kw.n;
        const cs = Gs ? yJ : 1,
          Es = Math.min(ss.fuelHeat * cs * ws / 100, ss.size * cs),
          Ks = Es,
          bs = ss.fuelHeat * cs,
          os = ss.cooling * vJ(us.pct / 100),
          Zs = bs > 0 && os < ss.size * cs ? Math.floor(100 * os / bs) : 100,
          Us = Es * ns - us.inPerS;
        return {
          out: Ks,
          hotAbove: Zs >= 100 ? null : Math.max(0, Zs),
          waterSecs: us.pct >= 100 && Us > 1e-6 ? Math.max(0, us.stored) / Us : null
        }
      }({
        fuelHeat: Gs,
        cooling: us,
        size: ns
      }, ws, Ks, {
        pct: bs.pct,
        inPerS: bs.inPerS,
        stored: bs.stored
      }, io(bs.tU));
      return {
        pct: ws,
        out: Us,
        coolPerS: Zs * io(bs.tU),
        pelletsPerMin: Es > 0 ? Us / Es * 60 : 0,
        settle: Ps,
        settleS: ks > 2 ? xs * Math.log(ks / 2) : 0,
        overheatS: Ps > 100 && qs < 100 ? xs * Math.log((Ps - qs) / (Ps - 100)) : null,
        hotAbove: Qs.hotAbove,
        coolantSecs: Qs.waterSecs
      }
    }

    function uZ(ss) {
      return ss.baf2RxThrottle <= 0 && "running" !== ss.baf2RxState ? 0 : GZ(ss, ss.baf2RxTarget).pelletsPerMin / 60
    }

    function nZ(ss, ws) {
      if (ss <= 0 || ws <= 0) return 0;
      const Gs = ss / ws;
      return Gs < .25 ? 1 : Gs < .5 ? 2 : Gs < .8 ? 3 : 4
    }

    function cZ(ss, ws) {
      const Gs = {};
      for (const [us, ns] of Object.entries(ws.params)) Gs[us] = "time" === us ? jc(ss, ns) : "amount" === us ? bK(ns) : String(Math.round(ns));
      return ss(ws.key, Gs)
    }

    function EZ(ss, ws) {
      return {
        key: `${No}${ss}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ws
      }
    }

    function JZ(ss) {
      var ws;
      const Gs = Ao(ss, hs),
        us = "running" === ss.baf2RxState,
        ns = dJ(ss),
        cs = ss.baf2RxHeat;
      var Es;
      if (us && cs > rJ) return {
        key: null !== (Es = ns.fix) && void 0 !== Es ? Es : `${No}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Ks = us ? GZ(ss, ss.baf2RxTarget).coolantSecs : null,
        bs = "cryo" === sZ(ss).tU;
      if (null !== Ks && Ks >= 1 && Ks <= 30) return EZ(bs ? "rxWarnCryo" : "rxWarnWater", "bad");
      const os = IJ(BJ(...ss.baf2RxDims)).waste,
        Zs = us ? nK(ss, os, uZ(ss)).fullInS : null;
      if (null !== Zs && Zs <= 120 && ss.baf2RxWaste >= .5 * os) return EZ("rxWarnWaste", "warn");
      if (null !== Ks && Ks >= 1) return EZ(bs ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Ks
      });
      const Us = "noWater" === ss.baf2RxState && cs > rJ;
      if (ss.baf2RxDamage >= 1 && !Us) return EZ("rxDamagedHeals", "warn", {
        pct: ss.baf2RxDamage
      });
      if (ss.baf2RxCryoCut) return EZ("rxFix_cryoCut", "warn");
      const Ps = sZ(ss);
      if ("noWater" === ss.baf2RxState && "cryo" === Ps.tU) return EZ("noWater" === ss.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const xs = ns.fix === `${No}rxFix_scramCool` || "idle" === ss.baf2RxState && ss.baf2RxTarget <= 0;
      if (xs && ss.baf2RxFuel <= 0) return EZ("rxFix_noFuel", "warn");
      if (xs && ss.baf2RxWaterIn <= 0 && (null !== (ws = ss.baf2RxCryoIn) && void 0 !== ws ? ws : 0) <= 0) return EZ("rxFix_noWater", "warn");
      const qs = ns.fix === `${No}rxFix_scramCool` ? sK(ss) : null;
      if (null !== qs) return {
        key: qs.key,
        params: {
          amount: qs.amount
        },
        tone: "info"
      };
      if ("running" !== ss.baf2RxState && "idle" !== ss.baf2RxState && null !== ns.fix) return {
        key: ns.fix,
        params: {},
        tone: "scram" === ss.baf2RxState ? "info" : Us ? "bad" : "warn"
      };
      var ks;
      if ("idle" === ss.baf2RxState && ss.baf2RxTarget <= 0) return {
        key: null !== (ks = ns.fix) && void 0 !== ks ? ks : `${No}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Qs = ss.baf2RxCryoStarved;
      if ("cryo" === Ps.tU && Qs && Ps.needPerS > 0 && Ps.usePerS < Xo * Ps.needPerS) return EZ("noWater" === Qs ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Ms = "cryo" === Ps.tU,
        ls = Ps.needPerS > 0 && Ps.usePerS < Xo * Ps.needPerS;
      if (Ms ? ls || Ps.makersShort > 0 && Ps.pct < 100 : Ps.pct < 100) {
        const ws = Ms && ls ? Math.floor(100 * Ps.usePerS / Ps.needPerS) : Math.min(100, Ps.pct);
        if (Ps.makersShort > 0) {
          return EZ(`${Ms?"rxCryoShortLine":"rxWaterShortLine"}${1===Ps.makersShort?"One":""}${!Ms&&ss.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ws,
            count: Ps.makersShort
          })
        }
        return EZ(Ms ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ws
        })
      }
      const Cs = function(ss) {
        const [ws, Gs, us] = ss.baf2RxStats, ns = sZ(ss), cs = aJ({
          fuelHeat: ws,
          cooling: Gs,
          size: us
        }, "cryo" === ns.tU ? Kw.f : 1, !0);
        return Math.max(0, cs * io(ns.tU) - ns.inPerS)
      }(ss);
      if (Gs && Cs > 0) return EZ("cryo" === Ps.tU ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Cs)
      });
      if (cs >= LJ) return EZ("rxHotLine", "warn");
      const ms = GZ(ss, ss.baf2RxTarget);
      var gs;
      if (null !== ms.overheatS) return EZ("rxWillOverheat", "bad", {
        pct: ss.baf2RxTarget,
        time: ms.overheatS,
        safe: null !== (gs = ms.hotAbove) && void 0 !== gs ? gs : 100
      });
      if (Math.abs(ms.settle - cs) >= 3) return EZ("rxSettling", "info", {
        pct: ss.baf2RxTarget,
        heat: Math.round(ms.settle),
        time: ms.settleS
      });
      const rs = sK(ss);
      if (null !== rs) return {
        key: rs.key,
        params: {
          amount: rs.amount
        },
        tone: "info"
      };
      const Ds = function(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ws && ("running" !== ws || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ss.rods ? `${NJ}rxLimitNoRods` : `${NJ}rxLimit_${VJ(ss)}`
      }({
        rods: ss.baf2RxStats[3],
        ...iJ(ss)
      }, ss.baf2RxState, ss.baf2RxOut >= Xo * ss.baf2RxMaxNow, !1);
      if (Ds === `${No}rxLimit_size`) {
        const [ws, , Gs, us] = ss.baf2RxStats, ns = us > 0 && ws > 0 ? Math.ceil(Gs / (ws / us) - 1e-9) : us, cs = ss.baf2RxDims.every((ss => ss >= eG("reactor").max));
        if (ns < us) return EZ(cs ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: ns,
          have: us
        });
        if (cs) return EZ("rxLimit_sizeMax", "info")
      }
      return null !== Ds ? {
        key: Ds,
        params: {},
        tone: "info"
      } : EZ("rxSteady", "ok", {
        pct: ss.baf2RxTarget
      })
    }

    function KZ(ss) {
      var ws;
      if (ss.melted) return EZ("rxMeltedBody", "bad");
      if (-1 === ss.bad) return EZ("rxFix_noRoom", "warn");
      if (ss.bad > 0) return EZ(1 === ss.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ss.bad
      });
      if (ss.left > 0) {
        const ws = 1 === ss.left ? "One" : "";
        return EZ(ss.canFill ? `rxPlanLeft${ws}` : `rxPlanLeftNoFill${ws}`, "info", {
          count: ss.left
        })
      }
      if (0 === ss.rods) return EZ("rxLimitNoRods", "warn");
      const Gs = null !== (ws = ss.idle) && void 0 !== ws ? ws : 0;
      return Gs > 0 ? EZ(1 === Gs ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Gs
      }) : EZ("rxPlanReady", "ok")
    }

    function jZ(ss) {
      return Math.floor(Math.max(0, ss[1] - 1) / 2)
    }

    function bZ(ss) {
      if (ss >= hJ && ss < SJ) {
        const ws = ss - hJ;
        return {
          key: 0 === ws ? `${No}rxWhy_rodAlone` : 1 === ws ? `${No}rxWhy_rodOne` : `${No}rxWhy_rod`,
          params: {
            count: String(ws),
            heat: String(qJ * (1 + kJ * ws))
          }
        }
      }
      return ss === SJ ? {
        key: `${No}rxWhy_channel`,
        params: {
          amount: String(MJ)
        }
      } : ss === tJ ? {
        key: `${No}rxWhy_deadChannel`,
        params: {}
      } : ss === RJ ? {
        key: `${No}rxWhy_graphite`,
        params: {}
      } : {
        key: `${No}rxWhy_core`,
        params: {}
      }
    }
    const oZ = "buildAFactory2Game:";

    function ZZ(ss, ws) {
      return 0 !== (ss.baf2RxFlags & ws)
    }

    function UZ(ss) {
      let {
        status: ws,
        pending: Gs,
        store: us,
        explain: ns
      } = ss;
      const {
        t: cs
      } = (0, xn.B)(), Es = ZZ(ws, Ts), Ks = ws.baf2RxTarget, bs = ws.baf2RxThrottle, os = function(ss) {
        return {
          press: () => {
            ss.throttlePress()
          },
          drag: ws => {
            ss.throttleDrag(ws)
          },
          release: () => {
            ss.throttleRelease()
          }
        }
      }(us), Zs = null === (Us = GZ(ws, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Us - 10),
        red: Us
      };
      var Us;
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2RxThrottle", {
          Off: Es
        }),
        onClick: () => {
          Es && ns(`${oZ}rxWhy_startFirst`)
        },
        children: [(0, oc.jsx)("span", {
          className: "HideNarrow",
          children: cs(`${oZ}rxThrottle`)
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, oc.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Ks,
            disabled: Es,
            style: Es ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": cs(`${oZ}rxThrottle`),
            onPointerDown: () => {
              os.press();
              const ss = () => {
                window.removeEventListener("pointerup", ss), window.removeEventListener("pointercancel", ss), os.release()
              };
              window.addEventListener("pointerup", ss), window.addEventListener("pointercancel", ss)
            },
            onKeyUp: os.release,
            onChange: ss => {
              os.drag(Number(ss.target.value))
            }
          }), (0, oc.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Zs.amber}%, #ffb020 ${Zs.amber}% ${Zs.red}%, #ff3b30 ${Zs.red}%)`
            },
            "aria-hidden": "true"
          }), (0, oc.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${bs}% + ${8*(1-bs/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, oc.jsxs)("b", {
          children: [`${Ks}%`, (0, oc.jsx)("i", {
            className: bn()("Baf2RxPendingDot", {
              On: Gs
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function PZ(ss) {
      let {
        status: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), us = GZ(ws, ws.baf2RxTarget), ns = sZ(ws).tU, cs = Gs("cryo" === ns ? `${oZ}rxRateCryo` : `${oZ}rxRateWater`, {
        rate: Yo(us.coolPerS)
      }), Es = Gs(`${oZ}rxChain`, {
        pct: String(ws.baf2RxTarget),
        out: bK(us.out),
        heat: String(Math.round(us.settle)),
        coolant: cs
      }), Ks = null !== us.coolantSecs ? us.coolantSecs >= 1 ? Gs("cryo" === ns ? `${oZ}rxThrottleCryoOut` : `${oZ}rxThrottleWaterOut`, {
        time: jc(Gs, us.coolantSecs)
      }) : Gs("cryo" === ns ? `${oZ}rxThrottleCryoDry` : `${oZ}rxThrottleWaterDry`) : null;
      return (0, oc.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Es, null !== Ks ? (0, oc.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Ks]
        }) : (0, oc.jsxs)("span", {
          children: [" \xb7 ", Gs(`${oZ}rxChainPellets`, {
            amount: oK(us.pelletsPerMin)
          })]
        })]
      })
    }

    function xZ(ss) {
      let {
        view: ws,
        store: Gs,
        explain: ns,
        explainOnce: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), {
        status: Ks
      } = ws, [bs, os] = (0, us.useState)(!1), Zs = ZZ(Ks, Ts), Ps = ZZ(Ks, hs), xs = !ZZ(Ks, Rs), qs = Ks.baf2RxHeat > 100;
      return (0, oc.jsxs)(oc.Fragment, {
        children: [(0, oc.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, oc.jsx)(UZ, {
            status: Ks,
            pending: ws.throttlePending,
            store: Gs,
            explain: ns
          }), (0, oc.jsx)(fo, {
            on: Ps,
            label: Ps ? Es(`${oZ}rxOdLeft`, {
              time: jc(Es, Ks.baf2RxOdLeft)
            }) : Es(`${oZ}rxOverdrive`),
            locked: xs,
            pending: 0 !== (ws.pendingFlags & hs),
            toggle: () => {
              xs ? ns(`${oZ}rxOverdriveTier`, {
                amount: String(Us(13))
              }) : Ps ? Gs.setFlag(hs, !1) : ws.odConfirmed ? Gs.setFlag(hs, !0) : os(!0)
            }
          }), Zs || ws.startGuard ? (0, oc.jsx)(KE.s, {
            disabled: ws.busy.has("start") || ws.startGuard,
            onClick: () => {
              Gs.tap("start", (() => {
                Gs.setFlag(Ts, !1)
              }))
            },
            children: Es(ws.startGuard ? `${oZ}rxStarting` : `${oZ}rxStart`)
          }) : (0, oc.jsx)("span", {
            className: bn()("Baf2RxScram", {
              Pulse: qs
            }),
            children: (0, oc.jsx)(KE.X, {
              onClick: () => {
                Gs.shutDown()
              },
              children: Es(`${oZ}rxScram`)
            })
          })]
        }), (0, oc.jsx)(PZ, {
          status: Ks
        }), bs && (0, oc.jsx)(Vo, {
          id: "baf2RxOdTitle",
          title: `${oZ}rxOdConfirmTitle`,
          body: `${oZ}rxOdConfirmBody`,
          yes: `${oZ}rxOdConfirm`,
          cancel: () => {
            os(!1)
          },
          confirm: () => {
            os(!1), Gs.tap("odConfirm", (() => {
              Gs.confirmOverdrive(), Gs.setFlag(hs, !0)
            })), cs(`${oZ}rxWhy_overdrive`)
          }
        })]
      })
    }

    function qZ(ss) {
      let {
        view: ws,
        store: Gs,
        keepSize: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), {
        status: cs
      } = ws;
      return (0, oc.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, oc.jsx)(ao, {
          kind: "reactor",
          dims: ws.dims,
          cap: cs.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ss => {
            Gs.resize(ss)
          }
        }), us ? (0, oc.jsx)(KE.k, {
          onClick: us,
          children: ns(`${oZ}rxKeepSize`)
        }) : (0, oc.jsxs)(oc.Fragment, {
          children: [(0, oc.jsx)(fo, {
            on: ws.guide,
            label: ns(`${oZ}rxGuide`),
            toggle: () => {
              Gs.toggleGuide()
            }
          }), ZZ(cs, Vs) && (0, oc.jsx)(fo, {
            on: ws.starter,
            label: ns(`${oZ}rxStarter`),
            toggle: () => {
              Gs.toggleStarter()
            }
          }), (0, oc.jsx)(So, {
            status: cs,
            store: Gs,
            busy: ws.busy.has("fill")
          })]
        })]
      })
    }

    function kZ(ss) {
      let {
        need: ws,
        kind: Gs = "reactor",
        explain: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), cs = ws.length <= 3, Es = ws.reduce(((ss, ws) => {
        let [, Gs] = ws;
        return ss + Gs
      }), 0);
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2RxParts", {
          Compact: !cs
        }),
        onClick: () => {
          us("battery" === Gs ? `${oZ}batWhy_store` : `${oZ}rxShellHint`)
        },
        children: [Es > 0 && (0, oc.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Es ? ns(`${oZ}rxBlocksOne`) : ns(`${oZ}rxBlocks`, {
            blocks: String(Es)
          })
        }), 0 === ws.length ? (0, oc.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: ns("battery" === Gs ? `${oZ}batPartsDone` : `${oZ}rxShellDone`)
        }) : GK(ws).map((ss => {
          let [ws, Gs, us] = ss;
          const Es = function(ss) {
            const ws = JK[ss];
            if (void 0 === ws) return null;
            const [Gs, us, ns] = cK[ws].colour.map((ss => Math.round(255 * ss)));
            return `rgb(${Gs}, ${us}, ${ns})`
          }(ws);
          return (0, oc.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, vn.e)(ns, ws),
            children: [(0, oc.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Es ? {
                visibility: "hidden"
              } : {
                background: Es
              },
              title: ns(`${oZ}rxShopGhost`)
            }), (0, oc.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, oc.jsx)(kn.e, {
                itemName: ws,
                amount: 0
              })
            }), (0, oc.jsx)("span", {
              className: "Baf2RxChipName",
              children: cs ? `${Gs} ${Ks=(0,vn.e)(ns,ws),Ks.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Gs
            }), us >= Gs ? (0, oc.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, oc.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: cs ? ns(`${oZ}rxShopShort`, {
                count: String(Gs - us)
              }) : "\u2212" + (Gs - us)
            })]
          }, ws);
          var Ks
        }))]
      })
    }
    const QZ = "buildAFactory2Game:";

    function MZ(ss) {
      var ws, Gs, ns, cs, Es, Ks, bs;
      let {
        store: os,
        close: Zs
      } = ss;
      const {
        t: Us
      } = (0, xn.B)(), Ps = lE(), xs = Lo(os), {
        explained: qs,
        explain: ks
      } = Io("baf2RxExplained"), Qs = (0, us.useCallback)(((ss, ws) => {
        ks(Us(ss, ws))
      }), [ks, Us]), Ms = null === xs || void 0 === xs ? void 0 : xs.status, ls = !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatReadOnly), Cs = ss => {
        Ms && Ps.send(Bs, Hs(Ms.baf2BatAt, ss))
      }, [ms, gs, rs] = null !== (ws = null === xs || void 0 === xs ? void 0 : xs.dims) && void 0 !== ws ? ws : [0, 0, 0], Ds = bK(null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.capacity) && void 0 !== Gs ? Gs : 0), ys = !0 === (null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatFormed), Fs = null !== (ns = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatStored) && void 0 !== ns ? ns : 0, zs = Math.max(1, null !== (cs = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatIslandCap) && void 0 !== cs ? cs : 1), Os = Math.min(100, 100 * Fs / zs), Is = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatNetPerS, es = function(ss, ws, Gs) {
        return Gs > 0 && ws >= Gs ? "full" : void 0 !== ss && ss >= .05 ? "charging" : void 0 !== ss && ss <= -.05 && ws > 0 ? "draining" : "steady"
      }(Is, Fs, null !== (Es = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatIslandCap) && void 0 !== Es ? Es : 0), Ts = null !== (Ks = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatMadePerS) && void 0 !== Ks ? Ks : 0, hs = null !== (bs = null === Ms || void 0 === Ms ? void 0 : Ms.baf2BatUsedPerS) && void 0 !== bs ? bs : 0;
      let Ss, ts = {},
        Rs = "info";
      if (Ms)
        if (ys) "charging" === es ? (Ss = `${QZ}batLine_charging`, ts = {
          time: jc(Us, (zs - Fs) / Math.max(.05, null !== Is && void 0 !== Is ? Is : 0))
        }, Rs = "ok") : "draining" === es ? (Ss = `${QZ}batLine_draining`, ts = {
          time: jc(Us, Fs / Math.max(.05, -(null !== Is && void 0 !== Is ? Is : 0)))
        }, Rs = "warn") : Ss = "full" === es ? `${QZ}batLine_full` : Fs <= 0 && hs > 0 ? `${QZ}batLine_empty` : `${QZ}batLine_steady`;
        else {
          var Ws;
          const ss = KZ({
            left: Ms.baf2BatNeed.reduce(((ss, ws) => {
              let [, Gs] = ws;
              return ss + Gs
            }), 0),
            bad: Ms.baf2BatBad,
            rods: 1,
            canFill: !0 === Ms.baf2BatCanFill,
            melted: !1
          });
          Ss = ss.key, ts = {
            count: String(null !== (Ws = ss.params.count) && void 0 !== Ws ? Ws : 0)
          }, Rs = ss.tone
        }
      else Ss = `${QZ}batLine_steady`;
      const Vs = Math.max(Ts, hs, 1);
      return (0, oc.jsx)(JE.b, {
        close: Zs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, oc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, oc.jsx)(kn.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, oc.jsxs)("div", {
                children: [(0, oc.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Us(`${QZ}batTitle`)
                }), Ms && (0, oc.jsxs)("p", {
                  className: bn()("Baf2RxSubtitle", {
                    good: ys && "charging" === es,
                    warn: ys && "draining" === es
                  }),
                  children: [ms, "\xd7", gs, "\xd7", rs, " \xb7 ", Us(ys ? `${QZ}batState_${es}` : `${QZ}rxSubPlanShort`)]
                })]
              })]
            }), (0, oc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ms && !ls && (0, oc.jsx)(po, {
                kind: "battery",
                cap: ys ? Ds : void 0,
                busy: null === xs || void 0 === xs ? void 0 : xs.busy.has("apart"),
                apart: () => {
                  os.tap("apart", (() => {
                    Cs("apart")
                  }))
                }
              }), (0, oc.jsx)(KE.n, {
                onClick: Zs
              })]
            })]
          }), xs && Ms && (0, oc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, oc.jsxs)("div", {
              className: bn()("Baf2RxFlow Baf2BatFlow", {
                Plan: !ys
              }),
              children: [(0, oc.jsx)(Fo, {
                kind: "Power",
                label: Us(`${QZ}batMade`),
                number: ys ? `\u26a1 ${bK(Ts)}/s` : "\u2014",
                note: Us(`${QZ}batMadeNote`),
                share: ys ? Ts / Vs : void 0,
                onExplain: () => {
                  Qs(`${QZ}batWhy_made`)
                }
              }), (0, oc.jsx)(zo, {
                kind: "Power",
                step: ys ? nZ(Ts, Vs) : 0,
                planned: !ys
              }), (0, oc.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Qs(`${QZ}batWhy_store`)
                },
                children: [(0, oc.jsx)(Oo, {
                  max: 100,
                  bands: [{
                    upTo: ys ? Os : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, oc.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, oc.jsx)("b", {
                    className: "Baf2BatStored",
                    children: ys ? Us(`${QZ}batStoredOf`, {
                      amount: bK(Fs),
                      cap: bK(Ms.baf2BatIslandCap)
                    }) : Us(`${QZ}batWillHold`, {
                      cap: Ds
                    })
                  }), (0, oc.jsx)("span", {
                    children: Us(`${QZ}batAdds`, {
                      cap: Ds
                    })
                  }), ys && (0, oc.jsx)("small", {
                    children: Us(`${QZ}batBreakNote`, {
                      cap: Ds
                    })
                  })]
                })]
              }), (0, oc.jsx)(zo, {
                kind: "Power",
                step: ys ? nZ(hs, Vs) : 0,
                planned: !ys
              }), (0, oc.jsx)(Fo, {
                kind: "Power",
                label: Us(`${QZ}batUsed`),
                number: ys ? `\u26a1 ${bK(hs)}/s` : "\u2014",
                note: Us(`${QZ}batUsedNote`),
                share: ys ? hs / Vs : void 0,
                onExplain: () => {
                  Qs(`${QZ}batWhy_used`)
                }
              })]
            }), (0, oc.jsx)(eo, {
              text: Us(Ss, ts),
              tone: Rs,
              explained: qs
            }), ls ? (0, oc.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Us(`${QZ}rxNotYours`)
            }) : !ys && (0, oc.jsxs)(oc.Fragment, {
              children: [(0, oc.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, oc.jsx)(ao, {
                  kind: "battery",
                  dims: xs.dims,
                  cap: Ms.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ss => {
                    os.resize(ss)
                  }
                }), (0, oc.jsx)(fo, {
                  on: xs.guide,
                  label: Us(`${QZ}rxGuide`),
                  toggle: () => {
                    os.toggleGuide()
                  }
                }), Ms.baf2BatCanFill && (0, oc.jsx)(KE.q, {
                  disabled: !uK("battery", Ms.baf2BatNeed) || xs.busy.has("fill"),
                  onClick: () => {
                    os.tap("fill", (() => {
                      Cs("fill")
                    }))
                  },
                  children: Us(`${QZ}rxFill`)
                })]
              }), (0, oc.jsx)(kZ, {
                need: Ms.baf2BatNeed,
                kind: "battery",
                explain: Qs
              })]
            })]
          })]
        })
      })
    }
    const lZ = "buildAFactory2Game:",
      CZ = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function mZ(ss, ws) {
      return ss === TJ ? null : ws ? "#4a4440" : ss < SJ ? CZ[ss - hJ] : ss === SJ ? "#3fd0f0" : ss === tJ ? "#2c3e4c" : "#55585e"
    }

    function gZ(ss) {
      let {
        inner: ws,
        looks: Gs,
        layer: us,
        setLayer: ns,
        glow: cs,
        melted: Es,
        explain: Ks
      } = ss;
      const {
        t: bs
      } = (0, xn.B)(), [os, Zs, Us] = ws, Ps = Math.max(0, Math.min(Zs - 1, us)), xs = [];
      for (let ks = 0; ks < Us; ks++)
        for (let ss = 0; ss < os; ss++) {
          var qs;
          const ws = null !== (qs = Gs[(Ps * Us + ks) * os + ss]) && void 0 !== qs ? qs : TJ,
            us = mZ(ws, Es),
            ns = ws >= hJ && ws < SJ;
          xs.push(null === us ? (0, oc.jsx)("circle", {
            cx: ss + .5,
            cy: ks + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ss},${ks}`) : (0, oc.jsx)("rect", {
            x: ss + .06,
            y: ks + .06,
            width: .88,
            height: .88,
            fill: us,
            opacity: ns && !Es ? .5 + .5 * cs : 1,
            onClick: ss => {
              ss.stopPropagation();
              const Gs = bZ(ws);
              Ks(Gs.key, Gs.params)
            }
          }, `${ss},${ks}`))
        }
      return (0, oc.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, oc.jsx)("svg", {
          className: bn()("Baf2RxMapGrid", {
            Melted: Es
          }),
          viewBox: `0 0 ${Math.max(1,os)} ${Math.max(1,Us)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": bs(`${lZ}rxWhy_core`),
          onClick: () => {
            Ks(`${lZ}rxWhy_core`, {})
          },
          children: xs
        }), Zs > 1 && (0, oc.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, oc.jsx)("button", {
            type: "button",
            "aria-label": bs(`${lZ}rxLayerDown`),
            disabled: Ps <= 0,
            onClick: () => {
              ns(Ps - 1)
            },
            children: "\u25bc"
          }), (0, oc.jsxs)("span", {
            children: [(0, oc.jsx)("span", {
              className: "HideNarrow",
              children: bs(`${lZ}rxLayer`, {
                n: String(Ps + 1),
                of: String(Zs)
              })
            }), (0, oc.jsx)("span", {
              className: "ShowNarrow",
              children: bs(`${lZ}rxLayerShort`, {
                n: String(Ps + 1),
                of: String(Zs)
              })
            })]
          }), (0, oc.jsx)("button", {
            type: "button",
            "aria-label": bs(`${lZ}rxLayerUp`),
            disabled: Ps >= Zs - 1,
            onClick: () => {
              ns(Ps + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const rZ = "buildAFactory2Game:",
      DZ = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: DJ,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: AJ,
        kind: "red"
      }],
      yZ = [50, DJ, 100];

    function FZ(ss) {
      let {
        stats: ws,
        t: Gs,
        explain: us
      } = ss;
      const ns = VJ(ws),
        cs = Math.max(1, ws.fuelHeat, ws.cooling, ws.size),
        Es = [
          ["fuel", `${rZ}rxBarRods`, ws.fuelHeat],
          ["cooling", `${rZ}rxBarCooling`, ws.cooling],
          ["size", `${rZ}rxBarSize`, ws.size]
        ];
      return (0, oc.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          us(`${rZ}rxWhy_bars`)
        },
        children: [(0, oc.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Gs(`${rZ}rxMost`, {
            amount: bK(Math.min(ws.fuelHeat, ws.cooling, ws.size))
          })
        }), (0, oc.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Es.map((ss => {
            let [ws, us, Es] = ss;
            return (0, oc.jsxs)("span", {
              className: bn()("Baf2RxMostBar", ws, {
                Low: ws === ns
              }),
              children: [(0, oc.jsx)("small", {
                children: Gs(us)
              }), (0, oc.jsx)("i", {
                children: (0, oc.jsx)("b", {
                  style: {
                    width: 100 * Es / cs + "%"
                  }
                })
              })]
            }, ws)
          }))
        })]
      })
    }

    function zZ(ss) {
      var ws;
      let {
        view: Gs,
        heat: ns,
        settle: cs,
        settleLine: Es,
        settleBad: Ks,
        explain: bs
      } = ss;
      const {
        t: os
      } = (0, xn.B)(), {
        status: Zs
      } = Gs, Us = Zs.baf2RxAt.join(","), [Ps, xs] = (0, us.useState)((() => jZ(Gs.inner)));
      (0, us.useEffect)((() => {
        xs(jZ(Gs.inner))
      }), [Us, Gs.inner[1]]);
      const qs = null !== (ws = Gs.plan) && void 0 !== ws ? ws : iJ(Zs),
        ks = Gs.plan ? Gs.plan.powerPerUnit : Zs.baf2RxStats[8],
        Qs = null === ns ? null : "alarm" === (Ms = XJ(Zs)) ? "red" : "hot" === Ms ? "hot" : "warm" === Ms ? "warm" : "cold";
      var Ms;
      const ls = !Zs.baf2RxFormed && function(ss, ws) {
          return 0 !== (ss.baf2RxFlags & ws)
        }(Zs, Ss),
        Cs = Zs.baf2RxDamage,
        ms = Zs.baf2RxDamageTrend;
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2RxCore", null !== Qs && void 0 !== Qs ? Qs : "plan"),
        children: [(0, oc.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, oc.jsx)(gZ, {
            inner: Gs.inner,
            looks: Gs.looks,
            layer: Ps,
            setLayer: xs,
            glow: Zs.baf2RxFormed ? Zs.baf2RxThrottle / 100 : 1,
            melted: ls,
            explain: bs
          }), (0, oc.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              bs(`${rZ}rxWhy_heat`)
            },
            children: [null !== ns ? (0, oc.jsxs)(oc.Fragment, {
              children: [(0, oc.jsx)("b", {
                children: os(`${rZ}rxHeatPct`, {
                  pct: String(ns)
                })
              }), (0, oc.jsx)("span", {
                className: bn()("Baf2RxBand", Qs),
                children: os(`${rZ}rxBand_${Qs}`)
              })]
            }) : (0, oc.jsx)("b", {
              children: os(`${rZ}rxHeat`)
            }), null !== Es && (0, oc.jsx)("span", {
              className: bn()("Baf2RxSettle", {
                Bad: Ks
              }),
              children: Es
            }), Cs >= 1 && (0, oc.jsxs)("span", {
              className: bn()("Baf2RxDamage", ms),
              children: [os(`${rZ}rxDamageLine`, {
                pct: String(Cs)
              }), " \xb7 ", os(`${rZ}rxDamage_${ms}`), (0, oc.jsx)("i", {
                children: (0, oc.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Cs)}%`
                  }
                })
              })]
            })]
          }), (0, oc.jsx)(Oo, {
            max: AJ,
            bands: DZ,
            ticks: yZ,
            now: ns,
            settle: cs,
            settleTone: Ks ? "bad" : null,
            onExplain: () => {
              bs(`${rZ}rxWhy_heat`)
            }
          })]
        }), (0, oc.jsx)(FZ, {
          stats: qs,
          t: os,
          explain: bs
        }), ks > 0 && (0, oc.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            bs(`${rZ}rxWhy_perPellet`)
          },
          children: os(`${rZ}rxPerPellet`, {
            amount: bK(ks)
          })
        })]
      })
    }

    function OZ(ss, ws) {
      var Gs;
      if (!ss.baf2RxStore) return {
        note: ws(`${rZ}rxUpTo`, {
          amount: bK(ss.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [us, ns] = ss.baf2RxStore, cs = ns > 0 ? us / ns : 0, Es = String(Math.floor(100 * cs)), Ks = null !== (Gs = ss.baf2RxStoreNetPerS) && void 0 !== Gs ? Gs : 0, bs = function(ss) {
        var ws, Gs;
        const [us, ns] = null !== (ws = ss.baf2RxStore) && void 0 !== ws ? ws : [0, 0], cs = null !== (Gs = ss.baf2RxStoreNetPerS) && void 0 !== Gs ? Gs : 0;
        return ns > 0 && us >= ns - 1 ? "running" === ss.baf2RxState ? `${No}rxStoreFull` : `${No}rxStoreFullOnly` : cs > .05 ? `${No}rxStoreLine` : cs < -.05 ? "running" === ss.baf2RxState ? `${No}rxStoreUsesMore` : `${No}rxStoreDraining` : `${No}rxStorePct`
      }(ss);
      return {
        note: ws(bs, bs === `${rZ}rxStoreLine` ? {
          pct: Es,
          time: jc(ws, (ns - us) / Ks)
        } : {
          pct: Es
        }),
        share: cs
      }
    }

    function IZ(ss) {
      let {
        view: ws,
        explain: Gs,
        preview: us
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), {
        status: cs
      } = ws, Es = IJ(BJ(...ws.dims)), Ks = uZ(cs), bs = Math.min(Math.round(cs.baf2RxFuel), Es.fuel), os = "running" === cs.baf2RxState, Zs = os ? nZ(cs.baf2RxOut, cs.baf2RxMaxNow) : 0, Us = function(ss, ws, Gs) {
        const us = sZ(ss),
          ns = "cryo" === us.tU,
          cs = Gs ? Gs.coolantSecs : us.pct >= 100 && ss.baf2RxOut >= 1 ? GZ(ss, ss.baf2RxThrottle).coolantSecs : null;
        let Es, Ks = !1;
        if (us.pct < 100) {
          const Gs = 1 === us.makersShort,
            cs = !ns && ss.baf2RxCryoOpen ? "OrCryo" : "";
          Es = us.makersShort > 0 ? ws(ns ? `${rZ}rxCryoAddMixer${Gs?"":"s"}` : `${rZ}rxWaterAddCondenser${Gs?"":"s"}${cs}`, {
            count: String(us.makersShort)
          }) : ws(`${rZ}rxWaterNeeds`, {
            rate: Yo(us.needPerS)
          })
        } else if (null !== cs) Es = ws(`${rZ}rxWaterRunsOut`, {
          time: jc(ws, cs)
        });
        else if (us.waterBeside > 0) Es = ws(`${rZ}rxCryoPlusWater`, {
          rate: Yo(us.waterBeside)
        });
        else {
          const ss = function(ss) {
            return ss.inPerS <= 0 ? "rxWaterNoSupply" : ss.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(us);
          Ks = "rxWaterNoSupply" === ss, Es = ws(`${rZ}${ss}`, {
            amount: bK(us.stored)
          })
        }
        return {
          kind: ns ? "Cryo" : "Water",
          label: ws(ns ? `${rZ}rxCryo` : `${rZ}rxWater`),
          number: `${Yo(us.usePerS)}/s`,
          preview: Gs ? `${Yo(Gs.coolPerS)}/s` : null,
          note: Es,
          tone: "noWater" === ss.baf2RxState ? "danger" : Ks ? "warn" : (bs = us.pct, os = cs, bs < 100 ? "danger" : null === os ? null : os < 300 ? "danger" : "warn"),
          share: us.pct / 100,
          why: ns ? `${rZ}rxWhy_cryo` : `${rZ}rxWhy_water`,
          short: us.pct < 100
        };
        var bs, os
      }(cs, ns, us), Ps = nK(cs, Es.waste, Ks), xs = OZ(cs, ns), qs = GZ(cs, cs.baf2RxTarget), ks = os && Math.abs(qs.settle - cs.baf2RxHeat) >= 3, Qs = us ? us.pelletsPerMin / 60 : null;
      return (0, oc.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, oc.jsx)(Fo, {
            kind: "Fuel",
            label: ns(`${rZ}rxFuel`),
            number: String(bs),
            preview: null !== Qs && Qs > 0 && cs.baf2RxFuel > 0 ? jc(ns, cs.baf2RxFuel / Qs) : null,
            note: cs.baf2RxFuel <= 0 ? ns(`${rZ}rxFuelEmpty`) : Ks > 0 ? ns(`${rZ}rxFuelLeft`, {
              time: jc(ns, cs.baf2RxFuel / Ks)
            }) : ns(1 === bs ? `${rZ}rxFuelPellet` : `${rZ}rxFuelPellets`),
            tone: "noFuel" === cs.baf2RxState ? "danger" : cs.baf2RxFuel < 2 ? "warn" : null,
            share: cs.baf2RxFuel / Es.fuel,
            onExplain: () => {
              Gs(`${rZ}rxWhy_fuel`)
            }
          }), (0, oc.jsx)(Fo, {
            kind: Us.kind,
            label: Us.label,
            number: Us.number,
            preview: Us.preview,
            note: Us.note,
            tone: Us.tone,
            share: Us.share,
            onExplain: () => {
              Gs(Us.why)
            }
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, oc.jsx)(zo, {
            kind: "Fuel",
            step: Zs,
            short: "noFuel" === cs.baf2RxState
          }), (0, oc.jsx)(zo, {
            kind: Us.kind,
            step: Zs,
            short: Us.short || "noWater" === cs.baf2RxState
          })]
        }), (0, oc.jsx)(zZ, {
          view: ws,
          heat: cs.baf2RxHeat,
          settle: Math.min(AJ, qs.settle),
          settleLine: ks ? ns(`${rZ}rxHeatSettles`, {
            pct: String(Math.round(qs.settle)),
            time: jc(ns, qs.settleS)
          }) : null,
          settleBad: qs.settle > 100,
          explain: Gs
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, oc.jsx)(zo, {
            kind: "Power",
            step: Zs
          }), (0, oc.jsx)(zo, {
            kind: "Waste",
            step: os && cs.baf2RxFuel - cs.baf2RxPu > 0 ? Zs : 0,
            short: Ps.full
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, oc.jsx)(Fo, {
            kind: "Power",
            label: ns(`${rZ}rxPowerOut`),
            number: `\u26a1 ${bK(cs.baf2RxOut)}/s`,
            preview: us ? bK(us.out) : null,
            note: xs.note,
            share: xs.share,
            onExplain: () => {
              Gs(`${rZ}rxWhy_power`)
            }
          }), (0, oc.jsx)(Fo, {
            kind: "Waste",
            label: ns(`${rZ}rxWaste`),
            number: `${Math.floor(cs.baf2RxWaste)}/${Es.waste}`,
            note: Ps.full ? ns(`${rZ}rxWasteFull`) : null !== Ps.fullInS ? ns(`${rZ}rxWasteFullIn`, {
              time: jc(ns, Ps.fullInS)
            }) : ns(`${rZ}rxWasteSpent`),
            tone: "wasteFull" === cs.baf2RxState ? "danger" : Ps.full ? "warn" : null,
            share: cs.baf2RxWaste / Es.waste,
            onExplain: () => {
              Gs(`${rZ}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function eZ(ss) {
      let {
        view: ws,
        explain: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = ws.plan;
      if (!ns) return null;
      const cs = ns.fuelHeat <= 0 ? null : ns.cooling > 0 ? Math.min(AJ, 100 * ns.fuelHeat / ns.cooling) : AJ,
        Es = us(`${rZ}rxPlanAtFull`);
      return (0, oc.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, oc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, oc.jsx)(Fo, {
            kind: "Fuel",
            label: us(`${rZ}rxFuel`),
            number: us(`${rZ}rxPlanPerMin`, {
              amount: oK(ns.pelletsPerMin)
            }),
            note: us(`${rZ}rxPlanPellets`),
            onExplain: () => {
              Gs(`${rZ}rxWhy_fuel`)
            }
          }), (0, oc.jsx)(Fo, {
            kind: "Water",
            label: us(`${rZ}rxWater`),
            number: `${Yo(ns.waterPerS)}/s`,
            note: ws.status.baf2RxCryoOpen && ns.waterPerS > 0 ? us(`${rZ}rxPlanOrCryo`, {
              rate: Yo(aJ(ns, Kw.f) * Kw.m)
            }) : Es,
            onExplain: () => {
              Gs(`${rZ}rxWhy_water`)
            }
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, oc.jsx)(zo, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, oc.jsx)(zo, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, oc.jsx)(zZ, {
          view: ws,
          heat: null,
          settle: cs,
          settleLine: null === cs ? null : us(`${rZ}rxPlanHeat`, {
            pct: String(Math.round(cs))
          }),
          settleBad: null !== cs && cs > 100,
          explain: Gs
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, oc.jsx)(zo, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, oc.jsx)(zo, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, oc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, oc.jsx)(Fo, {
            kind: "Power",
            label: us(`${rZ}rxPowerOut`),
            number: `\u26a1 ${bK(ns.max)}/s`,
            note: Es,
            onExplain: () => {
              Gs(`${rZ}rxWhy_power`)
            }
          }), (0, oc.jsx)(Fo, {
            kind: "Waste",
            label: us(`${rZ}rxWaste`),
            number: us(`${rZ}rxPlanPerMin`, {
              amount: oK(ns.pelletsPerMin)
            }),
            note: us(`${rZ}rxWasteSpent`),
            onExplain: () => {
              Gs(`${rZ}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const BZ = "buildAFactory2Game:";

    function HZ(ss, ws) {
      return 0 !== (ss.baf2RxFlags & ws)
    }

    function TZ(ss) {
      var ws, Gs;
      let {
        store: ns,
        close: cs
      } = ss;
      const {
        t: Es
      } = (0, xn.B)(), Ks = Lo(ns), {
        explained: bs,
        hinting: os,
        explain: Zs,
        explainOnce: Us
      } = Io("baf2RxExplained"), Ps = (0, us.useCallback)(((ss, ws) => {
        Zs(Es(ss, ws))
      }), [Zs, Es]), xs = (0, us.useCallback)(((ss, ws) => {
        Us(ss, Es(ss, ws))
      }), [Us, Es]), [qs, ks] = (0, us.useState)(!1), [Qs, Ms] = (0, us.useState)(!1), ls = null === Ks || void 0 === Ks ? void 0 : Ks.status, Cs = null === ls || void 0 === ls ? void 0 : ls.baf2RxAt.join(","), ms = !0 === (null === ls || void 0 === ls ? void 0 : ls.baf2RxFormed);
      (0, us.useEffect)((() => {
        Ms(!1), ks(!1)
      }), [Cs, ms]), (0, us.useEffect)((() => () => {
        ns.closed()
      }), [ns]);
      const gs = void 0 !== ls && HZ(ls, Ws),
        rs = ls ? ms ? XJ(ls) : null !== Ks && void 0 !== Ks && Ks.plan ? function(ss, ws) {
          if (ss <= 0) return "off";
          if (ws <= 0) return "alarm";
          const Gs = 100 * ss / ws;
          return Gs < 50 ? "calm" : Gs < LJ ? "warm" : Gs <= 100 ? "hot" : "alarm"
        }(Ks.plan.fuelHeat, Ks.plan.cooling) : "off" : "off",
        Ds = ls ? dJ(ls) : null,
        ys = Ks ? ms ? JZ(Ks.status) : function(ss) {
          var ws, Gs;
          const {
            status: us
          } = ss;
          return KZ({
            left: us.baf2RxNeed.reduce(((ss, ws) => {
              let [, Gs] = ws;
              return ss + Gs
            }), 0),
            bad: us.baf2RxBad,
            rods: null !== (ws = null === (Gs = ss.plan) || void 0 === Gs ? void 0 : Gs.rods) && void 0 !== ws ? ws : 0,
            canFill: HZ(us, ts),
            melted: HZ(us, Ss),
            idle: ss.looks.reduce(((ss, ws) => ss + (ws === tJ ? 1 : 0)), 0)
          })
        }(Ks) : null,
        Fs = os && null !== ys && ("ok" === ys.tone || "info" === ys.tone),
        zs = ls ? function(ss) {
          const ws = 0 !== (ss.baf2RxFlags & Ts),
            Gs = ss.baf2RxHeat < FJ;
          return 0 !== (ss.baf2RxFlags & Ss) || Gs && (ws || !ss.baf2RxFormed) ? null : ss.baf2RxFormed && !ws ? {
            key: `${NJ}rxApartScram`,
            params: {}
          } : {
            key: `${NJ}rxApartCooling`,
            params: {
              pct: String(FJ)
            }
          }
        }(ls) : null,
        [Os, Is, es] = null !== (ws = null === Ks || void 0 === Ks ? void 0 : Ks.dims) && void 0 !== ws ? ws : [0, 0, 0],
        Bs = `${Os}\xd7${Is}\xd7${es}`;
      return (0, oc.jsx)(JE.b, {
        close: cs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, oc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, oc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, oc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, oc.jsx)(vo, {
                mood: rs
              }), (0, oc.jsxs)("div", {
                children: [(0, oc.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Es(`${BZ}rxTitle`)
                }), Ks && (0, oc.jsxs)("p", {
                  className: bn()("Baf2RxSubtitle", ms && (null === Ds || void 0 === Ds ? void 0 : Ds.tone)),
                  children: [ms && !gs ? (0, oc.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Es(`${BZ}rxChangeSize`),
                    onClick: () => {
                      if (!ls) return;
                      const ss = HZ(ls, Ts);
                      var ws;
                      (ws = {
                        scram: ss,
                        heat: ls.baf2RxHeat
                      }).scram && ws.heat < FJ ? ks(!0) : Ps(ss ? `${BZ}rxResizeCooling` : `${BZ}rxResizeHot`, {
                        pct: String(FJ)
                      })
                    },
                    children: [Bs, " \u270e"]
                  }) : Bs, " \xb7 ", Es(ms ? null !== (Gs = null === Ds || void 0 === Ds ? void 0 : Ds.label) && void 0 !== Gs ? Gs : `${BZ}rxState_running` : `${BZ}rxSubPlanShort`)]
                })]
              })]
            }), (0, oc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ks && !gs && (0, oc.jsx)(po, {
                kind: "reactor",
                busy: Ks.busy.has("apart"),
                whyNot: zs ? () => {
                  Ps(zs.key, zs.params)
                } : null,
                apart: () => {
                  ns.tap("apart", (() => {
                    ns.send("apart")
                  }))
                }
              }), (0, oc.jsx)(KE.n, {
                onClick: cs
              })]
            })]
          }), Ks && ys && (0, oc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [ms ? (0, oc.jsx)(IZ, {
              view: Ks,
              explain: Ps,
              preview: wZ(Ks.status)
            }) : (0, oc.jsx)(eZ, {
              view: Ks,
              explain: Ps
            }), (0, oc.jsx)(eo, {
              text: Fs ? `${cZ(Es,ys)} ${Es(`${BZ}rxTapHint`)}` : cZ(Es, ys),
              tone: ys.tone,
              explained: bs
            }), gs ? (0, oc.jsxs)(oc.Fragment, {
              children: [(0, oc.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Es(`${BZ}rxNotYours`)
              }), (0, oc.jsx)(to, {
                status: Ks.status,
                store: ns,
                readOnly: !0
              })]
            }) : ms && !Qs ? (0, oc.jsxs)(oc.Fragment, {
              children: [(0, oc.jsx)(xZ, {
                view: Ks,
                store: ns,
                explain: Ps,
                explainOnce: xs
              }), void 0 !== Ks.status.baf2RxLayout && To(Ks.status) && (0, oc.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, oc.jsx)(to, {
                  status: Ks.status,
                  store: ns,
                  readOnly: !1,
                  bare: !0
                }), (0, oc.jsx)(So, {
                  status: Ks.status,
                  store: ns,
                  busy: Ks.busy.has("fill")
                })]
              })]
            }) : (0, oc.jsxs)(oc.Fragment, {
              children: [(0, oc.jsx)(qZ, {
                view: Ks,
                store: ns,
                keepSize: ms ? () => {
                  Ms(!1)
                } : void 0
              }), wK(Ks.dims, Ks.status.baf2RxDims) && (0, oc.jsx)(kZ, {
                need: Ks.status.baf2RxNeed,
                explain: Ps
              }), (0, oc.jsx)(to, {
                status: Ks.status,
                store: ns,
                readOnly: !1
              })]
            }), qs && (0, oc.jsx)(Vo, {
              id: "baf2ResizeTitle",
              title: `${BZ}rxResizeConfirmTitle`,
              body: `${BZ}rxResizeConfirmBody`,
              yes: `${BZ}rxChangeSize`,
              cancel: () => {
                ks(!1)
              },
              confirm: () => {
                ks(!1), Ms(!0)
              }
            })]
          })]
        })
      })
    }
    class hZ {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ss) {
        this.view = ss;
        for (const ws of this.listeners) ws()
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

    function SZ(ss) {
      let {
        requests: ws,
        store: Gs,
        power: ns,
        water: cs,
        reactor: Es,
        battery: Ks,
        collider: bs,
        terminal: os,
        quests: Zs,
        tutorial: Us,
        close: Ps,
        leave: xs,
        askIslands: qs,
        showCore: ks,
        openSocial: Qs
      } = ss;
      const {
        userContext: Ms
      } = (0, PJ.d)(), ls = UJ.featureFlags.useSocialFeatures && Ms.isLoggedIn(), [Cs, ms] = (0, us.useState)((() => Gs.get()));
      (0, us.useEffect)((() => Gs.subscribe((() => {
        ms(Gs.get())
      }))), [Gs]);
      const gs = "islands" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) ? Cs.backToCore : void 0;
      return (0, oc.jsxs)(XE, {
        requests: ws,
        children: ["core" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(ab, {
          view: Cs.core,
          close: Ps,
          askIslands: qs
        }), "dropMap" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(Ab, {
          message: Cs.dropMap,
          quests: Zs,
          close: Ps,
          leave: xs
        }), "islands" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(Po, {
          message: Cs.islands,
          arrivedAtMs: Cs.arrivedAtMs,
          close: gs ? () => {
            ks(gs)
          } : Ps,
          leave: xs,
          openSocial: ls ? Qs : null
        }), "quests" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(ob, {
          store: Zs,
          tutorial: Us,
          close: Ps
        }), "transfer" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(Bj, {
          message: Cs.transfer,
          arrivedAtMs: Cs.arrivedAtMs,
          close: Ps,
          leave: xs
        }), "power" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(qE, {
          store: ns,
          close: Ps
        }), "water" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(NE, {
          store: cs,
          close: Ps
        }), "reactor" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(TZ, {
          store: Es,
          close: Ps
        }), "battery" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(MZ, {
          store: Ks,
          close: Ps
        }), "collider" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(NK, {
          store: bs,
          close: Ps
        }), "terminal" === (null === Cs || void 0 === Cs ? void 0 : Cs.kind) && (0, oc.jsx)(yo, {
          store: os,
          close: Ps,
          send: ss => {
            ws.send(jw, ss)
          }
        })]
      })
    }
    var tZ = Gs(42474);

    function RZ(ss, ws) {
      return ss.distSq - ws.distSq
    }
    class WZ {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ss, ws, Gs, us) {
        let ns = this.pool[this.list.length];
        ns || (ns = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ws,
          liftRem: Gs,
          dot: us
        }, this.pool.push(ns)), ns.x = ss.x, ns.y = ss.y, ns.distSq = ss.distSq, ns.element = ws, ns.liftRem = Gs, ns.dot = us, this.list.push(ns)
      }
    }
    class VZ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ss, this.sizes = new WeakMap, this.observer = new ResizeObserver((ss => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ws of ss) {
            const ss = ws.borderBoxSize[0];
            "dot" !== ws.target.dataset.crowded && 0 !== ss.inlineSize && 0 !== ss.blockSize && this.sizes.set(ws.target, {
              width: ss.inlineSize,
              height: ss.blockSize
            })
          }
        })), this.remPx = 16, this.Uo = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.ZC = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.ZC)
      }
      observe(ss) {
        this.observer.observe(ss)
      }
      unobserve(ss) {
        this.observer.unobserve(ss)
      }
      run(ss) {
        const ws = ss.list;
        ws.sort(RZ);
        const Gs = this.pxPerVw,
          us = this.pxPerVh;
        this.Uo.length = 0, this.hud && this.Uo.push(...this.hud.boxes(performance.now()));
        for (const cs of ws) {
          var ns;
          const ss = this.sizes.get(cs.element);
          let ws = "no";
          if (ss && ss.width > 0) {
            const ns = cs.x * Gs,
              Es = cs.y * us - cs.liftRem * this.remPx;
            this.fit(ns, Es, ss.width, ss.height) || (ws = cs.dot && this.fit(ns, Es, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (ns = cs.element.dataset.crowded) && void 0 !== ns ? ns : "no") !== ws && ("no" === ws ? delete cs.element.dataset.crowded : cs.element.dataset.crowded = ws), "hidden" !== ws && (0, tZ.c)(cs.element, cs.x, cs.y)
        }
        ws.length = 0
      }
      fit(ss, ws, Gs, us) {
        const ns = ss - Gs / 2,
          cs = ss + Gs / 2,
          Es = ws - us,
          Ks = this.Uo;
        for (let bs = 0; bs < Ks.length; bs += 4)
          if (ns < Ks[bs + 1] - 2 && cs > Ks[bs] + 2 && Es < Ks[bs + 3] - 2 && ws > Ks[bs + 2] + 2) return !1;
        return Ks.push(ns, cs, Es, ws), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.ZC)
      }
    }
    const LZ = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class pZ {
      constructor() {
        this.cards = LZ.map((ss => document.getElementsByClassName(ss))), this.watched = LZ.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ss) {
        ss - this.refreshedAt > 1e3 && (this.refreshedAt = ss, this.stale = !0);
        for (let Gs = 0; Gs < this.cards.length; Gs++) {
          var ws;
          const ss = null !== (ws = this.cards[Gs][0]) && void 0 !== ws ? ws : null;
          ss !== this.watched[Gs] && this.watch(Gs, ss)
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
        for (const ws of this.watched) {
          if (!ws || ws.closest(".NoRoom")) continue;
          const Gs = ws.getBoundingClientRect();
          let us = Gs.top,
            ns = Gs.bottom;
          if (ws === this.watched[0] && this.hud) {
            const ss = this.hud.getBoundingClientRect();
            us = Math.max(us, ss.top), ns = Math.min(ns, ss.bottom)
          }
          Gs.width > 0 && ns > us && ss.push(Gs.left, Gs.right, us, ns)
        }
      }
      watch(ss, ws) {
        const Gs = this.watched[ss];
        var us, ns;
        (Gs && this.sizes.unobserve(Gs), this.watched[ss] = ws, this.stale = !0, ws && this.sizes.observe(ws), 0 === ss) && (null === (us = this.hud) || void 0 === us || us.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (ns = null === ws || void 0 === ws ? void 0 : ws.closest(".Baf2QuestHud")) && void 0 !== ns ? ns : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var vZ = Gs(42482);
    class YZ {
      constructor(ss) {
        this.onElement = ss, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ss) {
        const ws = [];
        for (let Gs = 0; Gs + 4 < ss.length; Gs += 5) {
          const us = [ss[Gs], ss[Gs + 1], ss[Gs + 2]];
          ws.push({
            key: us.join(","),
            pos: us,
            status: fu[ss[Gs + 3]],
            kind: lw[ss[Gs + 4]]
          })
        }
        this.markers = ws, this.keys = new Set(ws.map((ss => {
          let {
            key: ws
          } = ss;
          return ws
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
        let ws = this.refs.get(ss);
        return ws || (ws = ws => {
          const Gs = this.elements.get(ss);
          var us, ns;
          Gs && (null === (us = this.onElement) || void 0 === us || us.call(this, Gs, !1));
          ws ? (this.elements.set(ss, ws), null === (ns = this.onElement) || void 0 === ns || ns.call(this, ws, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, ws)), ws
      }
      onAfterRender(ss, ws, Gs) {
        for (const us of this.markers) {
          const ns = this.elements.get(us.key);
          if (!ns) continue;
          const cs = (0, vZ.c)(ns, ss, ws, us.pos, 1.05, 24);
          cs && Gs.add(cs, ns, .45, !0)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    const aZ = {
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
    const fZ = (0, us.memo)((function(ss) {
        let {
          status: ws,
          kind: Gs,
          bindRef: us
        } = ss;
        const {
          t: ns
        } = (0, xn.B)(), cs = function(ss, ws) {
          var Gs;
          if ("noFuel" === ss) {
            var us, ns;
            const ss = null === (us = yw[ws]) || void 0 === us || null === (ns = us.fuels) || void 0 === ns ? void 0 : ns.find((ss => Xw.includes(ss)));
            return null !== ss && void 0 !== ss ? ss : aZ.noFuel
          }
          return void 0 !== (null === (Gs = yw[ws]) || void 0 === Gs ? void 0 : Gs.cryoMade) ? "noOutlet" === ss ? "Fluid Pipe" : "noInput" === ss ? "Biomass" : aZ[ss] : aZ[ss]
        }(ws, Gs);
        return (0, oc.jsxs)("div", {
          className: bn()("Baf2StallMarker", ws),
          ref: us,
          hidden: !0,
          children: [cs && (0, oc.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, oc.jsx)(kn.e, {
              itemName: cs,
              amount: 0
            })
          }), (0, oc.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ws ? "?" : "!"
          }), (0, oc.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: ns(`buildAFactory2Game:stallTag_${ws}`)
          })]
        })
      })),
      NZ = (0, us.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const [Gs, ns] = (0, us.useState)((() => ws.get()));
        return (0, us.useEffect)((() => (ns(ws.get()), ws.subscribe((() => {
          ns(ws.get())
        })))), [ws]), (0, oc.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Gs.map((ss => (0, oc.jsx)(fZ, {
            status: ss.status,
            kind: ss.kind,
            bindRef: ws.bind(ss.key)
          }, ss.key)))
        })
      })),
      XZ = KG.k + 150;
    class AZ {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ss, ws) {
        const Gs = ws - ss;
        null === this.offset || Gs < this.offset ? this.offset = Gs : this.offset = Math.min(Gs, this.offset + .02 * (ws - this.sampledAt)), this.sampledAt = ws
      }
      toLocal(ss) {
        var ws;
        return ss + (null !== (ws = this.offset) && void 0 !== ws ? ws : 0) + XZ
      }
    }
    var dZ = Gs(42490);
    const iZ = 15 * Math.PI / 180,
      sU = Math.SQRT2,
      wU = [4, 2];

    function GU(ss, ws) {
      const Gs = [1 / 0, 1 / 0, 1 / 0],
        us = [-1 / 0, -1 / 0, -1 / 0];
      for (const bs of ss)
        for (let ss = 0; ss < 3; ss++) Gs[ss] = Math.min(Gs[ss], bs[ss]), us[ss] = Math.max(us[ss], bs[ss]);
      const ns = (Gs[0] + us[0]) / 2,
        cs = (Gs[1] + us[1]) / 2,
        Es = (Gs[2] + us[2]) / 2;
      let Ks = 0;
      for (const bs of ss) Ks = Math.max(Ks, Math.hypot(bs[0] - ns, bs[1] - cs, bs[2] - Es));
      return {
        x: ns,
        y: cs,
        z: Es,
        r: Ks + ws
      }
    }

    function uU(ss, ws, Gs) {
      const us = ws.x - ss.x,
        ns = ws.y - ss.y,
        cs = ws.z - ss.z,
        Es = Math.sqrt(us * us + ns * ns + cs * cs);
      if (Es <= ws.r + 8) return 1;
      const Ks = ws.r / Es,
        bs = Math.sqrt(1 - Ks * Ks),
        os = bs < -ss.cosHalf,
        Zs = (us * ss.dx + ns * ss.dy + cs * ss.dz) / Es;
      if (!os && Zs < ss.cosHalf * bs - ss.sinHalf * Ks) return 0;
      const Us = Gs * sU * ss.frameMs * ss.pxPerBlock / (Es - ws.r);
      for (let Ps = 0; Ps < wU.length; Ps++)
        if (Us * wU[Ps] <= 1) return wU[Ps];
      return 1
    }

    function nU(ss, ws) {
      return {
        name: ss,
        at: ws,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const cU = [0, 0, 0];

    function EU(ss, ws, Gs) {
      let [, us, ns, cs, Es, Ks] = ws;
      const bs = KG.f * (null !== Es && void 0 !== Es ? Es : 1),
        os = [];
      for (let xs = 0; xs < us.length; xs += 3) os.push([us[xs] + .5, us[xs + 1] + .65, us[xs + 2] + .5]);
      const Zs = [];
      for (let xs = 0; xs < os.length - 1; xs++) {
        const [ss, ws] = [os[xs], os[xs + 1]];
        Zs.push([(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2])
      }
      const Us = os.slice(1, -1),
        Ps = new Uint8Array(Us.length);
      for (const xs of null !== Ks && void 0 !== Ks ? Ks : []) Ps[xs >> 1] |= 1 & xs ? 2 : 1;
      return {
        island: ss,
        length: Us.length,
        loop: cs,
        cellsPerMs: bs,
        edges: Zs,
        Oq: Us,
        bounds: GU([...Zs, ...Us], .3),
        changed: !0,
        culled: !1,
        hide: Ps,
        items: ns.map((ss => {
          let [ws, us] = ss;
          return nU(ws, (0, KG.E)(ws, us, Gs, bs).at)
        }))
      }
    }

    function JU(ss, ws) {
      const {
        items: Gs
      } = ss;
      if (0 === Gs.length) return;
      const us = ss.length / ss.cellsPerMs,
        ns = Math.floor((ws - Gs[0].at) / us) - 1;
      if (ns > 0)
        for (const cs of Gs) cs.at += ns * us
    }

    function KU(ss, ws) {
      const Gs = Math.min(Math.floor(ws), ss.length - 1),
        us = ss.hide[Gs];
      return 0 !== us && 0 !== (us & (ws - Gs < .5 ? 1 : 2))
    }

    function jU(ss, ws) {
      const Gs = Math.min(Math.floor(ws), ss.length - 1),
        us = ws - Gs,
        ns = us < .5,
        cs = ns ? ss.edges[Gs] : ss.Oq[Gs],
        Es = ns ? ss.Oq[Gs] : ss.edges[Gs + 1],
        Ks = ns ? 2 * us : 2 * us - 1;
      cU[0] = cs[0] + (Es[0] - cs[0]) * Ks, cU[1] = cs[1] + (Es[1] - cs[1]) * Ks, cU[2] = cs[2] + (Es[2] - cs[2]) * Ks
    }
    const bU = Math.PI / 4;
    class oU {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new AZ, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.ZC = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ss) {
        const ws = performance.now();
        this.clock.sample(ss.baf2BeltLinesAt, ws), this.queue(ss.baf2BeltLinesAt, ss, 0, null, null, 0), this.applyDue(ws)
      }
      onMoves(ss) {
        const ws = performance.now(),
          Gs = ss.baf2BeltMovesAt;
        this.clock.sample(Gs, ws);
        for (const [us, ns, cs, Es] of ss.baf2BeltMoveList) null === ns ? this.queue(Gs - cs, null, us, null, null, null !== Es && void 0 !== Es ? Es : 0) : this.queue(Gs - cs, null, us, ns, null !== Es && void 0 !== Es ? Es : null, 0);
        this.applyDue(ws)
      }
      start(ss) {
        this.pool = new dZ.e(ss, {
          scale: .3,
          yaw: bU
        }, 64), this.ZC(), window.addEventListener("resize", this.ZC)
      }
      onAfterRender(ss) {
        const {
          pool: ws
        } = this;
        if (!ws) return;
        const Gs = performance.now(),
          us = Gs - this.lastRenderAt;
        this.lastRenderAt = Gs, us < 100 && (this.frameMs += .1 * (us - this.frameMs));
        const ns = Gs + this.frameMs;
        this.applyDue(ns);
        const cs = ss.cameraPosition,
          Es = ws.follow(cs);
        this.setView(ss, cs);
        const Ks = this.frame++;
        for (let bs = 0; bs < this.shown.length; bs++) {
          const ss = this.shown[bs],
            Gs = uU(this.view, ss.bounds, ss.cellsPerMs),
            us = ss.culled && 0 !== Gs;
          if (ss.culled = 0 === Gs, !Es && !ss.changed && !us && (0 === Gs || (Ks + bs) % Gs !== 0)) continue;
          ss.changed = !1, ss.loop && (JU(ss, ns), (0, KG.y)(ss.items, ss.length, ns, ss.cellsPerMs));
          let cs = ss.length;
          for (let Ks = 0; Ks < ss.items.length; Ks++) {
            const Gs = ss.items[Ks],
              us = (0, KG.G)(Gs.at, cs, ns, ss.cellsPerMs);
            if (cs = us - KG.m, KU(ss, us)) {
              null === Gs.kind || Gs.hidden || (Gs.kind.hide(Gs.slot), Gs.hidden = !0);
              continue
            }
            let bs = Gs.kind;
            if (null === bs) {
              if (bs = ws.kindOf(Gs.name), null === bs) continue;
              Gs.kind = bs, Gs.slot = bs.take(), Gs.hidden = !0, Gs.drawn = NaN
            } else if (us === Gs.drawn && !Gs.hidden && !Es) continue;
            jU(ss, us), bs.write(Gs.slot, cU[0], cU[1], cU[2]), Gs.hidden = !1, Gs.drawn = us
          }
        }
        ws.commit()
      }
      dispose() {
        var ss;
        window.removeEventListener("resize", this.ZC), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ss = this.pool) || void 0 === ss || ss.dispose(), this.pool = null
      }
      setView(ss, ws) {
        const {
          cameraDir: Gs,
          lastDir: us
        } = this, ns = ss.cameraDirection;
        for (let Zs = 0; Zs < 3; Zs++) us[Zs] = Gs[Zs], Gs[Zs] = ns[Zs];
        const cs = Gs[0] * us[0] + Gs[1] * us[1] + Gs[2] * us[2],
          Es = Number.isNaN(cs) ? 0 : Math.acos(Math.min(1, Math.max(-1, cs))),
          {
            width: Ks,
            height: bs
          } = this,
          os = ss.tanHalfFovX;
        ! function(ss, ws, Gs, us, ns, cs, Es) {
          let Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ss.x = ws[0], ss.y = ws[1], ss.z = ws[2], ss.dx = Gs[0], ss.dy = Gs[1], ss.dz = Gs[2];
          const bs = Math.min(Math.PI, Math.atan(Math.sqrt(us * us + ns * ns)) + iZ + Ks);
          ss.cosHalf = Math.cos(bs), ss.sinHalf = Math.sin(bs), ss.pxPerBlock = cs / (2 * ns), ss.frameMs = Es
        }(this.view, ws, Gs, os, os * bs / Ks, bs * window.devicePixelRatio, this.frameMs, Es)
      }
      queue(ss, ws, Gs, us, ns, cs) {
        const Es = Math.max(this.clock.toLocal(ss), this.lastPendingAt);
        this.lastPendingAt = Es, this.pending.push({
          at: Es,
          lines: ws,
          line: Gs,
          name: us,
          pos: ns,
          idx: cs
        })
      }
      applyDue(ss) {
        const {
          pending: ws
        } = this;
        for (; this.pendingHead < ws.length && ws[this.pendingHead].at <= ss;) {
          const ss = ws[this.pendingHead++];
          if (ss.lines) this.applyLines(ss.lines, ss.at), ss.lines = null;
          else {
            const ws = this.lines.get(ss.line);
            ws && this.applyMove(ws, ss, ss.at)
          }
        }
        this.pendingHead === ws.length ? (ws.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ws.length && (ws.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ss, ws) {
        this.clearIsland(ss.baf2BeltIsland);
        for (const Gs of ss.baf2BeltLineList) this.lines.set(Gs[0], EU(ss.baf2BeltIsland, Gs, ws));
        this.shown = [...this.lines.values()]
      }
      applyMove(ss, ws, Gs) {
        let {
          name: us,
          pos: ns,
          idx: cs
        } = ws;
        ss.changed = !0, ss.loop && (JU(ss, Gs), (0, KG.y)(ss.items, ss.length, Gs, ss.cellsPerMs)), null !== us && null !== ns ? (0, KG.A)(ss.items, ss.length, nU(us, Gs), ns, Gs, ss.cellsPerMs) : null !== us ? ss.items.push(nU(us, Gs)) : ss.items.length > cs && this.release((0, KG.I)(ss.items, ss.length, Gs, ss.cellsPerMs, cs))
      }
      clearIsland(ss) {
        for (const [ws, Gs] of this.lines)
          if (Gs.island === ss) {
            for (const ss of Gs.items) this.release(ss);
            this.lines.delete(ws)
          }
      }
      release(ss) {
        null !== ss.kind && (ss.kind.release(ss.slot), ss.kind = null, ss.slot = -1, ss.hidden = !0, ss.drawn = NaN)
      }
    }
    var ZU = Gs(40631),
      UU = Gs(42498);

    function PU(ss) {
      let {
        depth: ws,
        store: Gs,
        t: ns
      } = ss;
      const cs = function(ss) {
        const [ws, Gs] = (0, us.useState)(ss.lastPlayerY());
        return (0, Hj.i)(yn, Gs), (0, us.useEffect)((() => {
          Gs(ss.lastPlayerY())
        }), [ss]), ws
      }(Gs);
      if (null === cs) return null;
      const [Es, Ks] = ws, bs = cs > Es ? Es : null !== Ks && cs < Ks ? Ks : null, os = {
        y: Kc(cs),
        target: null === bs ? "" : Kc(bs)
      };
      return (0, oc.jsx)("span", {
        className: bn()("Baf2QuestDepth", {
          Reached: null === bs
        }),
        children: ns(`${tj}${null===bs?"questDepthReached":"questDepth"}`, os)
      })
    }

    function xU(ss) {
      let {
        also: ws,
        view: Gs,
        t: us
      } = ss;
      return (0, oc.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, oc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, oc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, oc.jsx)("strong", {
            children: us(`${tj}questAlsoDownHere`)
          }), (0, oc.jsx)("span", {
            className: "Baf2QuestChips",
            children: ws.map((ss => {
              let [ws, ns, cs, Es] = ss;
              return (0, oc.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": us(`${tj}questAlsoItem`, {
                  item: Wj(us, Gs.itemNames[ws], ws),
                  have: String(ns),
                  need: String(cs)
                }),
                children: [(0, oc.jsx)(pj, {
                  item: ws
                }), (0, oc.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${ns}/${cs}`
                }), null !== Es && (0, oc.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: us(`${tj}questAlsoDepth`, {
                    y: Kc(Es)
                  })
                })]
              }, ws)
            }))
          })]
        })]
      })
    }
    var qU = Gs(5733);

    function kU(ss) {
      let {
        expanded: ws,
        inventoryOpen: Gs,
        children: ns
      } = ss;
      const cs = (0, us.useRef)(null);
      return (0, us.useEffect)((() => {
        const ss = cs.current,
          ws = null === ss || void 0 === ss ? void 0 : ss.closest(".RightElements"),
          us = null === ss || void 0 === ss ? void 0 : ss.firstElementChild;
        if (!ss || !ws || !us) return;
        return (0, UU.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [ws, us], (() => {
          const ns = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === ns.length) return;
          const cs = Math.max(...ns.map((ss => ss.getBoundingClientRect().bottom))),
            Es = ws.getBoundingClientRect(),
            Ks = Gs ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Ks) {
            const ws = parseFloat(getComputedStyle(us).marginLeft) + parseFloat(getComputedStyle(us).marginRight),
              Gs = Es.right - Ks.getBoundingClientRect().right - 8 - ws;
            ss.style.setProperty("--baf2-quest-room", `${Gs}px`), ss.classList.toggle("NoRoom", Gs < 150)
          } else ss.style.removeProperty("--baf2-quest-room"), ss.classList.remove("NoRoom");
          const bs = cs - Es.top + 8,
            os = function(ss, ws, Gs) {
              const us = ws.getBoundingClientRect(),
                ns = ss.getBoundingClientRect(),
                cs = (0, qU.j)(ns.left, ns.right, us.top + Gs);
              if (null !== cs && cs < us.bottom) return cs - us.top;
              return us.height - (parseFloat(getComputedStyle(ws).paddingBottom) || 0)
            }(ss, ws, bs) - 8,
            Zs = window.innerHeight / 2 - Es.top,
            {
              top: Us,
              maxHeight: Ps
            } = function(ss, ws, Gs, us, ns) {
              const cs = Math.min(Gs, Math.max(0, ws - ss)),
                Es = ns ? ss : Math.max(ss, Math.min(us - cs / 2, ws - cs));
              return {
                top: Es,
                maxHeight: Math.max(0, ws - Es)
              }
            }(bs, os, function(ss) {
              const ws = ss.firstElementChild,
                Gs = ws ? ws.scrollHeight - ws.clientHeight : 0;
              return ss.getBoundingClientRect().height + Math.max(0, Gs)
            }(us), Zs, (0, bc.e)());
          ss.style.top = `${Us}px`, ss.style.maxHeight = `${Ps}px`
        }))
      }), [Gs]), (0, oc.jsx)("div", {
        ref: cs,
        className: bn()("Baf2QuestHud", {
          Expanded: ws
        }),
        children: ns
      })
    }

    function QU(ss) {
      let {
        amount: ws,
        t: Gs
      } = ss;
      return (0, oc.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, oc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, oc.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Gs(`${tj}questStepsDone`, {
            amount: String(ws)
          })
        })]
      })
    }

    function MU(ss) {
      let {
        pulse: ws
      } = ss;
      return 0 === ws ? null : (0, oc.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ws)
    }

    function lU(ss) {
      var ws;
      let {
        store: Gs
      } = ss;
      const ns = (0, Hj.k)(Dn, Gs.get()),
        [cs, Es] = (0, us.useState)(!1),
        {
          t: Ks
        } = (0, xn.B)(),
        bs = (0, bc.f)(),
        {
          openInGameMenuName: os,
          openEverythingMenuName: Zs
        } = (0, Jn.t)(["openInGameMenuName", "openEverythingMenuName"]),
        Us = "inventory" === os && null === Zs,
        Ps = null !== os && !Us || null !== Zs;
      if (! function(ss) {
          return null !== ss.name || null !== ss.side
        }(ns) || Ps || "off" === ns.tutorial) return null;
      const xs = Bn(ns.rows),
        qs = xs.filter((ss => ss.done)).length,
        ks = function(ss, ws) {
          const Gs = hn(ss);
          let us = 0;
          return ss.filter(((ss, ns) => !!ss.justFinished || !(ss.done || ns < Gs || us > ws) && (us++, !0)))
        }(ns.rows, bs ? 0 : 2),
        Qs = bs ? ks : function(ss, ws) {
          const Gs = ws.filter((ss => !ss.justFinished));
          if (Gs.length < 2) return [...ws];
          const us = ss.indexOf(Gs[0]),
            ns = ss.indexOf(Gs[Gs.length - 1]),
            cs = new Set(Bn(ss));
          return ss.filter(((ss, Gs) => ws.includes(ss) || ss.done && cs.has(ss) && Gs > us && Gs < ns))
        }(ns.rows, ks),
        Ms = cs ? ns.rows : Qs,
        ls = cs || bs ? [] : function(ss, ws) {
          const Gs = new Array(ws.length + 1).fill(0),
            us = new Set(Bn(ss));
          let ns = 0;
          for (const cs of ss) ns < ws.length && cs === ws[ns] ? ns++ : cs.done && us.has(cs) && Gs[ns]++;
          return Gs
        }(ns.rows, Qs),
        Cs = cs || Qs.length < ns.rows.length || null !== ns.reward,
        ms = en(ns),
        gs = ms ? Ks(`${tj}questLineComplete`) : ns.tier ? aj(Ks, ns.tier) : Ks(`${tj}currentQuest`),
        rs = function(ss) {
          var ws, Gs;
          if (en(ss)) return null;
          const us = null === (ws = ss.chapters) || void 0 === ws ? void 0 : ws.find((ws => {
            let [Gs] = ws;
            return Gs === ss.tier
          }));
          if (!us) return null;
          const ns = us[1].filter((ss => !ss[4]));
          if (0 === ns.length) return null;
          const cs = null === (Gs = ss.name) || void 0 === Gs ? void 0 : Gs[0],
            Es = ss => ns.findIndex((ws => ws[0] === cs && (!ss || !ws[3]))),
            Ks = Es(!0),
            bs = Ks >= 0 ? Ks : Es(!1);
          if (bs >= 0) return [bs + 1, ns.length];
          const os = ns.filter((ss => ss[3])).length;
          return [Math.min(os + 1, ns.length), ns.length]
        }(ns);
      return (0, oc.jsx)(ZU.h, {
        placement: "topRight",
        children: (0, oc.jsx)(kU, {
          expanded: cs,
          inventoryOpen: Us,
          children: (0, oc.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Rj,
            children: [null !== ns.name && (0, oc.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, oc.jsx)(MU, {
                pulse: ns.pulse
              }), (0, oc.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, oc.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [gs, rs && (0, oc.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Ks(`${tj}questPlaceLabel`, {
                      n: String(rs[0]),
                      total: String(rs[1])
                    }),
                    children: Ks(`${tj}questPlace`, {
                      n: String(rs[0]),
                      total: String(rs[1])
                    })
                  }), ns.tier && ns.core && !ms && (0, oc.jsx)(fj, {
                    core: ns.core,
                    t: Ks
                  })]
                })
              }), (0, oc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ks(`${tj}${ns.name[0]}`, Vj(ns.name[1]))
              }), (xs.length > 1 || Cs) && (0, oc.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [xs.length > 1 && (0, oc.jsx)(Nj, {
                  rows: xs,
                  t: Ks
                }), Cs && (0, oc.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": cs,
                  onClick: () => {
                    Es(!cs)
                  },
                  children: [(0, oc.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Ks(`${tj}questStepsToggle`, {
                      done: String(qs),
                      total: String(xs.length)
                    })
                  }), (0, oc.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: cs ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, oc.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Ms.map(((ss, ws) => {
                  var cs;
                  const Es = ss.current && ns.depth;
                  return (0, oc.jsxs)(us.Fragment, {
                    children: [(null !== (cs = ls[ws]) && void 0 !== cs ? cs : 0) > 0 && (0, oc.jsx)(QU, {
                      amount: ls[ws],
                      t: Ks
                    }), (0, oc.jsx)(Xj, {
                      row: ss,
                      view: ns,
                      t: Ks,
                      extra: Es && (0, oc.jsx)(PU, {
                        depth: Es,
                        store: Gs,
                        t: Ks
                      })
                    })]
                  }, ss.id)
                })), (null !== (ws = ls[Ms.length]) && void 0 !== ws ? ws : 0) > 0 && (0, oc.jsx)(QU, {
                  amount: ls[Ms.length],
                  t: Ks
                }), ns.also.length > 0 && (0, oc.jsx)(xU, {
                  also: ns.also,
                  view: ns,
                  t: Ks
                })]
              }), cs && ns.reward && (0, oc.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Ks(`${tj}questReward`), (0, oc.jsx)(pj, {
                  item: ns.reward
                }), Wj(Ks, ns.itemNames[ns.reward], ns.reward)]
              })]
            }), ns.side && (0, oc.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [On(ns, Date.now()) && (0, oc.jsx)(MU, {
                pulse: ns.sideCameUpAt
              }), (0, oc.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Ks(`${tj}questSide`)
              }), (0, oc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ks(`${tj}${ns.side.name[0]}`, Vj(ns.side.name[1]))
              }), (0, oc.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, oc.jsx)(Xj, {
                  row: ns.side.row,
                  view: ns,
                  t: Ks
                })
              })]
            })]
          })
        })
      })
    }
    const CU = "baf2ToastView";
    class mU {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ss, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ss,
          holdMs: ws
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ss = this.dropCovered();
          ss && this.show(ss.message, ss.holdMs)
        }), 250));
        const Gs = this.dropCovered();
        null !== Gs && (Gs.holdMs > 0 || "baf2ToastCelebrate" === Gs.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ss.baf2ToastStyle && this.show(Gs.message, Gs.holdMs);
        const us = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ss.baf2ToastStyle && us > 0) return this.pending = {
          message: ss,
          holdMs: ws
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ss = this.pending;
          this.pending = null, ss && this.present(ss.message, ss.holdMs)
        }), us));
        this.present(ss, ws)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ss, ws) {
        this.clearTimers(), this.pending = null;
        const Gs = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ss.baf2ToastText,
          style: ss.baf2ToastStyle,
          swapped: Gs,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ss.baf2ToastStyle ? 1500 : ws), this.bo();
        const us = Math.min(8e3, Math.max(1e3, ss.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), us)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.bo(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.bo()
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
      bo() {
        mn.j.bo(CU, this.view, !0)
      }
    }
    var gU = Gs(81);
    const rU = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function DU(ss) {
      let {
        store: ws
      } = ss;
      const Gs = (0, Hj.k)(CU, ws.get()),
        {
          openInGameMenuName: us,
          openEverythingMenuName: ns
        } = (0, Jn.t)(["openInGameMenuName", "openEverythingMenuName"]),
        cs = Gs && (0, oc.jsxs)("div", {
          className: bn()("Baf2Toast", rU[Gs.style], {
            Swapped: Gs.swapped,
            Leaving: Gs.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Gs.style && (0, oc.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, oc.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, oc.jsx)(Qn.b, {
              text: Gs.text
            })
          })]
        }, Gs.id);
      return null !== us && null === ns ? (0, gU.createPortal)((0, oc.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: cs
      }), document.body) : (0, oc.jsx)(ZU.h, {
        children: cs
      })
    }
    const yU = "baf2AreaView";
    class FU {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ss, ws) {
        ws && function(ss) {
          return "home" === ss.baf2AreaPlace && void 0 !== ss.baf2AreaNameText
        }(ss) ? this.held = ss : this.show(ss)
      }
      release() {
        const ss = this.held;
        null !== ss && this.show(ss)
      }
      show(ss) {
        this.clearTimer(), this.held = null;
        const ws = void 0 === ss.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ss,
          ms: ws
        }, this.bo(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.bo()
        }), ws)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      bo() {
        mn.j.bo(yU, this.view, !0)
      }
    }

    function zU(ss) {
      var ws;
      let {
        store: Gs
      } = ss;
      const {
        t: us
      } = (0, xn.B)(), ns = (0, Hj.k)(yU, Gs.get());
      if (!ns) return null;
      const {
        area: cs
      } = ns, Es = cs.baf2AreaResetMinutes;
      return (0, oc.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": cs.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${ns.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, oc.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), cs.baf2AreaHeading && (0, oc.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: us(cs.baf2AreaHeading)
        }), (0, oc.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ws = cs.baf2AreaNameText) && void 0 !== ws ? ws : us(cs.baf2AreaName)
        }), cs.baf2AreaNote && (0, oc.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: us(cs.baf2AreaNote)
        }), void 0 !== Es && (0, oc.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: us("buildAFactory2Game:areaWildsReset", {
            time: jc(us, 60 * Es)
          })
        })]
      }, ns.id)
    }
    const OU = "baf2GearGauge";
    class IU {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Ek(ss) {
        var ws;
        if (this.clearLinger(), null === ss.gearPowerKind) return void this.set(null);
        const Gs = "jetpack" === ss.gearPowerKind && (us = ss.gearChargeState, ns = ss.gearCharge, "flying" === us || "charging" === us || "outOfCharge" === us || "ceiling" === us || "offPlot" === us || "noPower" === us && ns <= 0);
        var us, ns;
        const cs = !0 === (null === (ws = this.view) || void 0 === ws ? void 0 : ws.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Es = Gs || "jetpack" === ss.gearPowerKind && cs;
        this.set({
          gauge: ss,
          jetShown: Es
        }), Es && !Gs && (this.lingerTimer = setTimeout((() => {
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
        this.view = ss, mn.j.bo(OU, ss, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const eU = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function BU(ss) {
      let {
        store: ws
      } = ss;
      const Gs = (0, Hj.k)(OU, ws.get());
      return Gs ? "jetpack" === Gs.gauge.gearPowerKind ? (0, oc.jsx)(HU, {
        view: Gs
      }) : (0, oc.jsx)(TU, {
        gauge: Gs.gauge
      }) : null
    }

    function HU(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), {
        gauge: us
      } = ws, ns = us.gearChargeMax > 0 ? Math.max(0, Math.min(1, us.gearCharge / us.gearChargeMax)) : 0, cs = eU[us.gearChargeState], Es = cs ? Gs(cs) : null;
      return (0, oc.jsxs)("div", {
        className: bn()("Baf2JetArc", {
          Shown: ws.jetShown,
          Low: ns < .2,
          Warm: ns >= .2 && ns < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - ns)
        },
        "aria-hidden": !ws.jetShown,
        children: [(0, oc.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, oc.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: hU,
            pathLength: 100
          }), (0, oc.jsx)("path", {
            className: "Baf2JetArcFill",
            d: hU,
            pathLength: 100
          })]
        }), (0, oc.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * ns), "%"]
        }), Es && (0, oc.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Es
        })]
      })
    }

    function TU(ss) {
      let {
        gauge: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), us = function(ss, ws) {
        switch (ws.gearPowerKind) {
          case "skyPack":
            return ss("buildAFactory2Game:gearSkyPack", {
              charge: ws.gearCharge,
              max: ws.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ss("buildAFactory2Game:gearIslandDraw", {
              power: Jw(ws.gearIslandPower),
              cost: Jw(ws.gearCostPerUse)
            });
          case "barrier":
            return ss("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ws.gearCharge),
              max: ws.gearChargeMax,
              power: Jw(ws.gearIslandPower)
            });
          default:
            return null
        }
      }(Gs, ws);
      return null === us ? null : (0, oc.jsx)(ZU.h, {
        children: (0, oc.jsx)("div", {
          className: bn()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ws.gearChargeState || "outOfCharge" === ws.gearChargeState
          }),
          role: "status",
          children: us
        })
      })
    }
    const hU = (() => {
      const ss = ss => {
        const ws = ss * Math.PI / 180;
        return `${(40*Math.cos(ws)).toFixed(2)} ${(40*Math.sin(ws)).toFixed(2)}`
      };
      return `M ${ss(160)} A 40 40 0 1 1 ${ss(380)}`
    })();
    class SU {
      constructor(ss) {
        this.onElement = ss, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Ek(ss) {
        let ws = ss.baf2LabelsReset || ss.baf2LabelsIsland !== this.island;
        ws && (this.labels.clear(), this.island = ss.baf2LabelsIsland);
        for (const [Gs, us, ns, cs, Es] of ss.baf2LabelsList) {
          const ss = `${Gs},${us},${ns}`,
            Ks = this.labels.get(ss);
          null === cs ? ws = this.labels.delete(ss) || ws : Ks && Ks.item === cs && (Ks.count === Es || Ks.count >= 0 && Es >= 0) ? Ks.count !== Es && (Ks.count = Es, this.writeCount(ss, Es)) : (this.labels.set(ss, {
            key: ss,
            pos: [Gs, us, ns],
            item: cs,
            count: Es
          }), this.writeCount(ss, Es), ws = !0)
        }
        if (this.changes++, ws) {
          this.snapshot = [...this.labels.values()];
          for (const ss of this.listeners) ss()
        }
      }
      bindCount(ss) {
        const ws = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ss}`;
        let Gs = this.countRefs.get(ws);
        return Gs || (Gs = Gs => {
          var us, ns;
          Gs ? (this.countElements.set(ws, Gs), this.writeCount(ss, null !== (us = null === (ns = this.labels.get(ss)) || void 0 === ns ? void 0 : ns.count) && void 0 !== us ? us : -1)) : (this.countElements.delete(ws), this.countRefs.delete(ws))
        }, this.countRefs.set(ws, Gs)), Gs
      }
      setCountWords(ss) {
        this.countWords = ss;
        for (const [ws, Gs] of this.labels) this.writePart(`words|${ws}`, ss(Gs.count), Gs.count)
      }
      writeCount(ss, ws) {
        this.writePart(`bare|${ss}`, Jc(ws), ws), this.countElements.has(`words|${ss}`) && this.writePart(`words|${ss}`, this.countWords(ws), ws)
      }
      writePart(ss, ws, Gs) {
        const us = this.countElements.get(ss);
        if (!us || Gs < 0) return;
        const ns = us.firstChild;
        ns && 3 === ns.nodeType && !ns.nextSibling ? ns.nodeValue !== ws && (ns.nodeValue = ws) : us.textContent !== ws && (us.textContent = ws)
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
        let ws = this.refs.get(ss);
        return ws || (ws = ws => {
          const Gs = this.elements.get(ss);
          var us, ns;
          Gs && (null === (us = this.onElement) || void 0 === us || us.call(this, Gs, !1));
          ws ? (this.elements.set(ss, ws), null === (ns = this.onElement) || void 0 === ns || ns.call(this, ws, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, ws)), ws
      }
      onAfterRender(ss, ws, Gs, us) {
        for (const ns of this.snapshot) {
          const cs = this.elements.get(ns.key);
          if (!cs) continue;
          if (us(ns.key)) {
            (0, tZ.e)(cs, !0);
            continue
          }
          const Es = (0, vZ.c)(cs, ss, ws, ns.pos, 1.1, 24);
          Es && Gs.add(Es, cs, 0, !1)
        }
      }
    }
    const tU = (0, us.memo)((function(ss) {
        let {
          item: ws
        } = ss;
        return (0, oc.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, oc.jsx)(kn.e, {
            itemName: ws,
            amount: 0
          })
        })
      })),
      RU = (0, us.memo)((function(ss) {
        let {
          label: ws,
          bindRef: Gs,
          countRef: us,
          wordsRef: ns
        } = ss;
        return (0, oc.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Gs,
          hidden: !0,
          children: [(0, oc.jsx)(tU, {
            item: ws.item
          }), ws.count >= 0 && (0, oc.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, oc.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: ns
            }), (0, oc.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: us
            })]
          })]
        })
      })),
      WU = (0, us.memo)((function(ss) {
        let {
          store: ws
        } = ss;
        const {
          t: Gs
        } = (0, xn.B)(), [ns, cs] = (0, us.useState)((() => ws.list()));
        return (0, us.useEffect)((() => (cs(ws.list()), ws.subscribe((() => {
          cs(ws.list())
        })))), [ws]), (0, us.useEffect)((() => {
          ws.setCountWords((ss => Gs("buildAFactory2Game:labelSiloCount", {
            count: Jc(ss)
          })))
        }), [ws, Gs]), (0, oc.jsx)("div", {
          className: "Baf2IslandLabels",
          children: ns.map((ss => -2 === ss.count ? null : (0, oc.jsx)(RU, {
            label: ss,
            bindRef: ws.bind(ss.key),
            countRef: ws.bindCount(ss.key),
            wordsRef: ws.bindCount(ss.key, "words")
          }, ss.key)))
        })
      })),
      VU = {
        read: () => !0,
        write: () => {}
      };

    function LU(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }

    function pU(ss) {
      let [ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps] = ss;
      const xs = void 0 === Us || void 0 === Ps ? function(ss) {
        return [Math.floor((ss - 1) / 2), 0]
      }(cs) : [Us, Ps];
      return {
        kind: 0 === bs ? "reactor" : "battery",
        box: TG([ws, Gs, us], ns, cs, Es, Ks, xs),
        formed: 1 === os,
        level: Zs
      }
    }
    class vU {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU;
        this.guideSetting = ss, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ss.read()
      }
      Ek(ss) {
        var ws;
        const Gs = new Map;
        for (const us of ss.baf2RxPlanList) {
          const ss = pU(us);
          Gs.set(LU(ss.box.ctrl), ss)
        }
        this.plans = Gs, this.layouts = new Map((null !== (ws = ss.baf2RxLayouts) && void 0 !== ws ? ws : []).map((ss => {
          let [ws, Gs, us, ns] = ss;
          return [LU([ws, Gs, us]), ns]
        }))), this.predicted.clear(), ss.baf2RxFormedAt && (this.formed = {
          ctrl: ss.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const us of [...this.startersOff]) {
          const ss = Gs.get(us);
          ss && !ss.formed || this.startersOff.delete(us)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ss => this.planByKey(ss)))
      }
      planAt(ss) {
        return this.planByKey(LU(ss))
      }
      predictSize(ss, ws) {
        this.predicted.set(LU(ss), ws), this.changed()
      }
      unpredict(ss) {
        this.predicted.delete(LU(ss)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ss) {
        var ws;
        const Gs = LU(ss);
        return this.predicted.has(Gs) ? null : null !== (ws = this.layouts.get(Gs)) && void 0 !== ws ? ws : null
      }
      showsStarter(ss) {
        return !this.startersOff.has(LU(ss))
      }
      setStarter(ss, ws) {
        const Gs = LU(ss);
        ws ? this.startersOff.delete(Gs) : this.startersOff.add(Gs), this.changed()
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
        const ws = this.plans.get(ss);
        if (!ws) return null;
        const Gs = this.predicted.get(ss);
        return Gs ? {
          ...ws,
          box: SG(ws.box, ws.kind, Gs[0], Gs[1], Gs[2])
        } : ws
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var YU = Gs(838),
      aU = Gs(42505);

    function fU(ss, ws) {
      const Gs = ss.w - 2,
        us = ss.d - 2;
      return 1 === function(ss, ws, Gs, us) {
        const [ns, cs, Es] = ss;
        if (Number(ns <= 2) + Number(cs <= 2) + Number(Es <= 2) >= 2) return function(ss, ws, Gs) {
          return (ss + ws + Gs) % 2 === 0 ? 1 : 3
        }(ws, Gs, us);
        const [Ks, bs] = ns >= cs && ns >= Es ? [Gs, us] : cs >= Es ? [ws, us] : [ws, Gs];
        return Ks % 2 === 0 && bs % 2 === 0 ? 1 : 3
      }([Gs, ss.h - 2, us], ws % Gs, Math.floor(ws / (Gs * us)), Math.floor(ws / Gs) % us) ? "rod" : "channel"
    }

    function NU(ss, ws, Gs) {
      if ("reactor" !== ss.kind || ss.formed || !ws) return !1;
      const us = WG(ss.box);
      for (let ns = 0; ns < us; ns++) {
        const ss = Gs(ns);
        if (null !== ss && mG(ss)) return !1
      }
      return !0
    }

    function XU(ss, ws, Gs, us, ns) {
      var cs;
      let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Ks = aG(ss.box, ws),
        bs = AG(ss.kind, Ks, Gs);
      if ("wrong" === bs || "blocked" === bs) return "wrong";
      if (!ns) return null;
      if ("inside" === Ks && "reactor" === ss.kind && "Air" === gG(Gs)) {
        if (null !== Es) {
          var os;
          const Gs = Bo[Ho(Es, fG(ss.box, ws))];
          return Gs && null !== (os = EK(Gs)) && void 0 !== os ? os : null
        }
        if (us) return fU(ss.box, fG(ss.box, ws))
      }
      if ("missing" !== bs) return null;
      const Zs = dG(ss.kind, Ks);
      return null === Zs ? null : null !== (cs = EK(Zs)) && void 0 !== cs ? cs : null
    }
    const AU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dU(ss, ws, Gs) {
      const us = Gs => {
        const us = ws(vG(ss.box, Gs));
        return null !== us && function(ss, ws) {
          return "reactor" !== ss.kind || ws !== LG(ss.box) && "inside" !== aG(ss.box, ws)
        }(ss, Gs) && "ok" !== AG(ss.kind, aG(ss.box, Gs), us)
      };
      if (Gs) {
        const cs = YG(ss.box, [Math.floor(Gs[0]), Math.floor(Gs[1]), Math.floor(Gs[2])]);
        if (cs >= 0 && (us(cs) || (ns = cs, "reactor" === ss.kind && "inside" === aG(ss.box, ns) && "Air" === ws(vG(ss.box, ns))))) return cs
      }
      var ns;
      const cs = WG(ss.box);
      for (let Es = 0; Es < cs; Es++)
        if (us(Es)) return Es;
      return -1
    }

    function iU(ss, ws) {
      return Math.floor(ws / (ss.w * ss.d))
    }

    function sP(ss, ws, Gs) {
      return Gs >= 0 && iU(ss, ws) > iU(ss, Gs)
    }

    function wP(ss, ws) {
      return ws >= 0 && ss.h >= 3 && iU(ss, ws) === ss.h - 1
    }

    function GP(ss) {
      const ws = gG(ss);
      return ws === oG || "Collider" === ws || "Laser" === ws || ws.startsWith("_Collider ")
    }

    function uP(ss, ws, Gs, us) {
      if (us(ss)) return null;
      if (!AU.every((ws => {
          let [us, ns, cs] = ws;
          const Es = Gs([ss[0] + us, ss[1] + ns, ss[2] + cs]);
          return null !== Es && !IG("reactor", Es) && "reactor" !== rG(Es)
        }))) return null;
      const ns = eG("reactor").min,
        cs = TG([ss[0], ss[1], ss[2]], function(ss, ws) {
          const Gs = ws[0] - (ss[0] + .5),
            us = ws[2] - (ss[2] + .5);
          return Math.abs(Gs) >= Math.abs(us) ? Gs >= 0 ? 2 : 4 : us >= 0 ? 1 : 3
        }(ss, ws), ns, ns, ns, hG("reactor", ns)),
        Es = LG(cs);
      let Ks = !0;
      for (let bs = 0; bs < WG(cs) && Ks; bs++) {
        if (bs === Es) continue;
        const ss = vG(cs, bs),
          ws = Gs(ss);
        Ks = !us(ss) && (null === ws || !GP(ws))
      }
      return {
        box: cs,
        fits: Ks
      }
    }
    const nP = cK,
      cP = "baf2Goal",
      EP = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      JP = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      KP = .4;

    function jP(ss, ws) {
      let [Gs, us, ns] = ss;
      const cs = (0, aU.r)([Gs - .02, us - .02, ns - .02], [Gs + 1.02, us + 1.02, ns + 1.02], .07);
      return ws && (cs.push([
        [Gs + .5, us + 1 + .7, ns + .5],
        [.08, 1.4, .08]
      ]), cs.push([
        [Gs + .5, us + 1 + 1.4 + .2, ns + .5],
        [KP, KP, KP]
      ])), cs
    }

    function bP(ss, ws) {
      let [Gs, us, ns] = ws;
      return ss.isBlockInLoadedChunk(Gs, us, ns) ? ss.blockIdToBlockName(ss.getBlockId(Gs, us, ns)) : null
    }
    let oP = null;
    const ZP = new Set;
    let UP = null;

    function PP(ss) {
      oP = ss;
      for (const ws of ZP) ws(ss)
    }
    class xP {
      constructor(ss) {
        var ws;
        this.plans = ss, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ws = ss => {
          var ws, Gs;
          this.setGoal(null !== (ws = null === ss || void 0 === ss ? void 0 : ss.goal) && void 0 !== ws ? ws : null, null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.startsBattery) && void 0 !== Gs && Gs)
        }, UP ??= [mn.j.subscribe("setDirectionArrow", (ss => {
          let {
            id: ws,
            position: Gs,
            text: us
          } = ss;
          ws === cP && PP({
            goal: [Math.floor(Gs[0]), Math.floor(Gs[1]), Math.floor(Gs[2])],
            startsBattery: JSON.stringify(null !== us && void 0 !== us ? us : null).includes("arrowStartBattery")
          })
        })), mn.j.subscribe("clearDirectionArrow", (ss => {
          let {
            id: ws
          } = ss;
          null !== ws && ws !== cP || PP(null)
        }))], ZP.add(ws), ws(oP), () => {
          ZP.delete(ws)
        })
      }
      onAfterRender(ss, ws) {
        const Gs = performance.now();
        if (this.cues.length > 0) {
          const ws = .55 + .45 * Math.sin(Gs / 1100 * Math.PI * 2);
          for (const Gs of this.cues) ss.setGameMesh(Gs, {
            visibility: ws
          })
        }
        if (Gs - this.lastCheckMs < 150) return;
        this.lastCheckMs = Gs;
        const us = this.plans.all().filter((ss => {
            const [Gs, us, ns] = ss.box.ctrl;
            return (!ss.formed || null !== this.plans.layoutOf(ss.box.ctrl)) && (Gs - ws[0]) ** 2 + (us - ws[1]) ** 2 + (ns - ws[2]) ** 2 <= 2304
          })),
          ns = function(ss, ws) {
            const Gs = YU.i.zo,
              us = new Map;
            for (const cs of ws) {
              const ws = vG(cs.box, 0),
                Es = vG(cs.box, WG(cs.box) - 1),
                Ks = [Math.min(ws[0], Es[0]), Math.min(ws[1], Es[1]), Math.min(ws[2], Es[2])].map((ss => Math.floor(ss / Gs))),
                bs = [Math.max(ws[0], Es[0]), Math.max(ws[1], Es[1]), Math.max(ws[2], Es[2])].map((ss => Math.floor(ss / Gs)));
              for (let Gs = Ks[0]; Gs <= bs[0]; Gs++)
                for (let ws = Ks[1]; ws <= bs[1]; ws++)
                  for (let cs = Ks[2]; cs <= bs[2]; cs++) {
                    var ns;
                    us.set(`${Gs},${ws},${cs}`, null !== (ns = ss.getChunkVersion(Gs, ws, cs)) && void 0 !== ns ? ns : -1)
                  }
            }
            return us
          }(ss, us);
        this.plans.getVersion() === this.storeVersion && (function(ss, ws) {
          if (ss.size !== ws.size) return !1;
          for (const [Gs, us] of ss)
            if (ws.get(Gs) !== us) return !1;
          return !0
        }(ns, this.chunkVersions) || Gs - this.lastRescanMs < 600) || (this.lastRescanMs = Gs, this.storeVersion = this.plans.getVersion(), this.chunkVersions = ns, this.redraw(ss, us))
      }
      dispose(ss) {
        this.unwatch(), oP = null, this.clearMeshes(ss), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ss, ws) {
        var Gs;
        (null === ss || void 0 === ss ? void 0 : ss.join()) === (null === (Gs = this.goal) || void 0 === Gs ? void 0 : Gs.join()) && ws === this.startsBattery || (this.goal = ss, this.startsBattery = ws, this.storeVersion = -1)
      }
      redraw(ss, ws) {
        const Gs = ws => bP(ss, ws),
          us = new Map,
          ns = [],
          cs = this.plans.guideOn();
        for (const os of ws) {
          const ss = cs && NU(os, this.plans.showsStarter(os.box.ctrl), (ss => Gs(vG(os.box, ss)))),
            ws = "reactor" === os.kind ? this.plans.layoutOf(os.box.ctrl) : null,
            Es = cs && !os.formed ? dU(os, Gs, this.goal) : -1;
          Es >= 0 && ns.push([vG(os.box, Es), wP(os.box, Es)]);
          const Ks = WG(os.box);
          for (let ns = 0; ns < Ks; ns++) {
            const Ks = vG(os.box, ns),
              bs = Gs(Ks),
              Zs = null === bs ? null : XU(os, ns, bs, ss, cs, ws);
            if (null !== Zs) {
              const ss = "wrong" !== Zs && sP(os.box, ns, Es),
                ws = ss ? `${Zs}Dim` : Zs;
              let Gs = us.get(ws);
              Gs || (Gs = {
                draw: {
                  ghost: Zs,
                  dim: ss
                },
                list: []
              }, us.set(ws, Gs)), Gs.list.push(Ks)
            }
          }
        }
        if (cs && this.startsBattery && this.goal) {
          const [ss, ws, ns] = this.goal, cs = [];
          for (const [us, Es, Ks] of EP) {
            const bs = [ss + us, ws + Es, ns + Ks];
            "Air" === Gs(bs) && cs.push(bs)
          }
          if (cs.length > 0) {
            var Es;
            const ss = null !== (Es = us.get("cell")) && void 0 !== Es ? Es : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ss.list.push(...cs), us.set("cell", ss)
          }
        }
        const Ks = [...us.keys()].sort(),
          bs = [...Ks.map((ss => `${ss}:${us.get(ss).list.join(";")}`)), `cue:${ns.join(";")}`].join("|");
        if (bs !== this.shownKey) {
          this.shownKey = bs, this.clearMeshes(ss);
          for (const ws of Ks) {
            const {
              draw: Gs,
              list: ns
            } = us.get(ws);
            this.meshes.push(this.build(ss, Gs, ns))
          }
          for (const [ws, Gs] of ns) this.cues.push((0, aU.n)(ss, jP(ws, Gs), JP))
        }
      }
      build(ss, ws, Gs) {
        let {
          ghost: us,
          dim: ns
        } = ws;
        const {
          size: cs,
          colour: Es,
          alpha: Ks
        } = nP[us], bs = Gs[0], os = [], Zs = [];
        for (const [Us, Ps, xs] of Gs)(0, aU.g)(os, Zs, [Us - bs[0] + .5, Ps - bs[1] + .5, xs - bs[2] + .5], [cs, cs, cs]);
        return ss.createGameMesh({
          positions: os,
          indices: Zs
        }, {
          rgb: Es,
          alpha: Ks * (ns ? .3 : 1)
        }, bs)
      }
      clearMeshes(ss) {
        for (const ws of [...this.meshes, ...this.cues]) ss.disposeGameMesh(ws);
        this.meshes = [], this.cues = []
      }
    }
    const qP = [.56, .83, 1],
      kP = [1, .3, .25];
    class QP {
      constructor(ss) {
        this.plans = ss, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, ws, Gs) {
        var us;
        const ns = performance.now();
        if (ns - this.lastCheckMs < 150) return;
        this.lastCheckMs = ns;
        const cs = ws => bP(ss, ws),
          Es = null === (us = ss.Lcs(ws)) || void 0 === us ? void 0 : us.name,
          Ks = Es && "Reactor Frame" === gG(Es) ? ss.getTargetedBlock() : null,
          bs = Ks ? [Ks.hq[0], Ks.hq[1], Ks.hq[2]] : null,
          os = null !== bs && "Air" === cs(bs) && bs.every(((ss, ws) => Math.abs(ss + .5 - Gs[ws]) <= 8)) ? uP(bs, Gs, cs, (ss => this.inPlan(ss))) : null,
          Zs = os ? `${os.box.ctrl.join()}|${os.box.rot}|${os.fits}` : "";
        Zs !== this.shownKey && this.show(ss, Zs, os)
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      inPlan(ss) {
        return this.plans.all().some((ws => YG(ws.box, ss) >= 0))
      }
      show(ss, ws, Gs) {
        if (this.clear(ss), this.shownKey = ws, !Gs) return;
        const {
          box: us,
          fits: ns
        } = Gs, cs = ns ? qP : kP, {
          lo: Es,
          hi: Ks
        } = ZK(us);
        this.meshes.push((0, aU.n)(ss, (0, aU.r)(Es, Ks, .05), {
          rgb: cs,
          alpha: 1
        }));
        const bs = [],
          os = vG(us, 0)[1];
        for (let Zs = 0; Zs < us.w * us.d; Zs++) {
          const [ss, , ws] = vG(us, Zs);
          bs.push([
            [ss + .5, os + .02 + .01, ws + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, aU.n)(ss, bs, {
          rgb: cs,
          alpha: .25
        }))
      }
      clear(ss) {
        for (const ws of this.meshes) ss.disposeGameMesh(ws);
        this.meshes = []
      }
    }
    const MP = "buildAFactory2Game:";

    function lP(ss, ws, Gs) {
      const us = ss => {
          const [Gs, us, ns] = ss.box.ctrl;
          return Gs === ws[0] && us === ws[1] && ns === ws[2]
        },
        ns = ss.find((ss => us(ss) || YG(ss.box, ws) >= 0));
      if (!ns) return null;
      const cs = function(ss, ws, Gs) {
        const {
          w: us,
          h: ns,
          d: cs
        } = ss.box, Es = "reactor" === ss.kind ? `${MP}rxTitle` : `${MP}batTitle`;
        if (ss.formed) return {
          key: `${MP}lookPlanFormed`,
          kindKey: Es,
          w: us,
          h: ns,
          d: cs,
          count: 0
        };
        let Ks = 0,
          bs = 0;
        for (let Zs = 0; Zs < WG(ss.box); Zs++) {
          const ws = Gs(vG(ss.box, Zs)),
            us = null === ws ? "ok" : AG(ss.kind, aG(ss.box, Zs), ws);
          Ks += "missing" === us ? 1 : 0, bs += "wrong" === us || "blocked" === us ? 1 : 0
        }
        const os = function(ss, ws, Gs) {
          if (ws < 0 || null === Gs) return;
          const us = aG(ss.box, ws),
            ns = AG(ss.kind, us, Gs);
          return "blocked" === ns ? `${MP}lookWhy_blocked` : "wrong" === ns ? "ctrl" === us ? `${MP}lookWhy_ctrl` : `${MP}lookWhy_reactor_${us}` : void 0
        }(ss, YG(ss.box, ws), Gs([ws[0], ws[1], ws[2]]));
        if (Ks > 0) return {
          key: `${MP}lookPlanToBuild`,
          kindKey: Es,
          w: us,
          h: ns,
          d: cs,
          count: Ks,
          why: os
        };
        if (bs > 0) return {
          key: `${MP}lookPlanTakeOut`,
          kindKey: Es,
          w: us,
          h: ns,
          d: cs,
          count: bs,
          why: os
        };
        return {
          key: "reactor" === ss.kind ? `${MP}lookPlanNoRods` : `${MP}lookPlanDone`,
          kindKey: Es,
          w: us,
          h: ns,
          d: cs,
          count: 0
        }
      }(ns, ws, Gs);
      return "reactor" === ns.kind && us(ns) ? {
        ...cs,
        ctrl: !0
      } : cs
    }

    function CP(ss, ws) {
      return ss === ws || null !== ss && null !== ws && ss.key === ws.key && ss.kindKey === ws.kindKey && ss.w === ws.w && ss.h === ws.h && ss.d === ws.d && ss.count === ws.count && ss.why === ws.why && ss.ctrl === ws.ctrl
    }

    function mP() {
      return performance.now()
    }
    class gP {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mP;
        this.now = ss, this.sentAt = void 0, this.sentAt = ss()
      }
      answered() {
        return this.age() > rn.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class rP {
      constructor() {
        this.echoes = []
      }
      add(ss) {
        this.echoes = this.echoes.filter((ss => !ss.answered())), this.echoes.push(ss)
      }
      answered() {
        var ss, ws;
        return null === (ss = null === (ws = this.echoes.at(-1)) || void 0 === ws ? void 0 : ws.answered()) || void 0 === ss || ss
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ss => ss.answered()))
      }
      age() {
        var ss, ws;
        return null !== (ss = null === (ws = this.echoes.at(-1)) || void 0 === ws ? void 0 : ws.age()) && void 0 !== ss ? ss : null
      }
      clear() {
        this.echoes = []
      }
    }
    class DP {
      constructor(ss) {
        this.send = ss, this.value = null, this.sent = null, this.echoes = new rP, this.down = !1, this.timer = null
      }
      shown(ss) {
        return null === this.value ? ss : this.down || this.value !== this.sent ? this.value : ss === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ss) : this.value
      }
      pendingFor(ss) {
        return null !== this.value && this.value === this.sent && ss !== this.value ? this.echoes.age() : null
      }
      assume(ss, ws) {
        this.disarm(), this.down = !1, this.value = ss, this.sent = ss, this.echoes.clear(), this.echoes.add(ws)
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
    class yP {
      constructor() {
        this.pending = new Map
      }
      set(ss, ws, Gs) {
        var us;
        const ns = null !== (us = this.pending.get(ss)) && void 0 !== us ? us : {
          on: ws,
          echoes: new rP
        };
        ns.on = ws, ns.echoes.add(Gs), this.pending.set(ss, ns)
      }
      shown(ss) {
        let ws = ss;
        for (const [Gs, {
            on: us,
            echoes: ns
          }] of this.pending) 0 !== (ss & Gs) === us && ns.agreeCounts() || ns.answered() ? this.pending.delete(Gs) : ws = us ? ws | Gs : ws & ~Gs;
        return ws
      }
      pendingMask() {
        let ss = 0;
        for (const ws of this.pending.keys()) ss |= ws;
        return ss
      }
      pendingFor(ss) {
        let ws = null;
        for (const [us, {
            on: ns,
            echoes: cs
          }] of this.pending) {
          if (void 0 !== ss && 0 !== (ss & us) === ns) continue;
          const Es = cs.age();
          var Gs;
          if (null !== Es) ws = Math.max(null !== (Gs = ws) && void 0 !== Gs ? Gs : 0, Es)
        }
        return ws
      }
      clear() {
        this.pending.clear()
      }
    }
    class FP {
      constructor() {
        this.dims = null, this.echoes = new rP, this.unmet = null
      }
      shown(ss) {
        var ws;
        return this.dims && (zP(this.dims, ss) && this.echoes.agreeCounts() || this.echoes.answered()) && (zP(this.dims, ss) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ws = this.dims) && void 0 !== ws ? ws : ss
      }
      takeUnmet() {
        const ss = this.unmet;
        return this.unmet = null, ss
      }
      set(ss, ws) {
        this.dims = ss, this.echoes.add(ws)
      }
      pendingFor(ss) {
        return null === this.dims || ss && zP(this.dims, ss) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function zP(ss, ws) {
      return ss[0] === ws[0] && ss[1] === ws[1] && ss[2] === ws[2]
    }
    class OP {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mP;
        this.now = ss, this.taps = new Map
      }
      tap(ss, ws, Gs) {
        return !this.busy(ss) && (this.taps.set(ss, {
          at: this.now(),
          done: ws
        }), Gs(), !0)
      }
      settle(ss) {
        for (const [ws, Gs] of [...this.taps]) Gs.done(ss) && this.taps.delete(ws)
      }
      busy(ss) {
        const ws = this.taps.get(ss);
        return !!ws && (!(this.now() - ws.at >= rn.b) || (this.taps.delete(ss), !1))
      }
      busyIds() {
        const ss = new Set;
        for (const ws of [...this.taps.keys()]) this.busy(ws) && ss.add(ws);
        return ss
      }
      clear() {
        this.taps.clear()
      }
    }

    function IP() {
      return performance.now()
    }

    function eP(ss) {
      const ws = ss.baf2RxNeed.map((ss => {
        let [ws, Gs] = ss;
        return [ws, Gs]
      }));
      return JSON.stringify([ss.baf2RxFormed, ws, ss.baf2RxBad, ss.baf2RxCells])
    }

    function BP(ss, ws) {
      const Gs = 0 !== (ws & Ts),
        us = 0 !== (ss.baf2RxFlags & Ts);
      return !Gs || us || "running" !== ss.baf2RxState && "idle" !== ss.baf2RxState ? !Gs && us && "scram" === ss.baf2RxState && ss.baf2RxFuel > 0 ? "idle" : ss.baf2RxState : "scram"
    }

    function HP(ss) {
      return JSON.stringify([ss.baf2BatFormed, ss.baf2BatNeed, ss.baf2BatBad])
    }

    function TP(ss) {
      return ss.join(",")
    }
    class hP {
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
    class SP {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ss, ws) {
        this.lastAt = ss, this.lastUntil = ss + ws
      }
      answered(ss) {
        return this.lastAt >= ss || ss < this.lastUntil
      }
    }
    class tP {
      constructor(ss, ws) {
        this.send = ss, this.now = ws, this.hold = new FP, this.picked = null, this.notTaken = null
      }
      shown(ss) {
        const ws = this.hold.shown(ss);
        if (this.hold.takeUnmet() && this.picked) {
          var Gs;
          const {
            plans: ws,
            ctrl: us,
            at: ns
          } = this.picked;
          this.picked = null, ws.unpredict(us), null === (Gs = this.notTaken) || void 0 === Gs || Gs.call(this, ss, ns)
        }
        return ws
      }
      pendingFor(ss) {
        return this.hold.pendingFor(ss)
      }
      IU(ss, ws, Gs) {
        ss.predictSize(ws, Gs), this.picked = {
          plans: ss,
          ctrl: ws,
          at: this.now()
        }, this.send(Hs(ws, "plan", ...Gs)), this.hold.set(Gs, new gP(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class RP {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IP;
        this.plans = ss, this.readInterior = ws, this.sendRequest = Gs, this.now = us, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new yP, this.throttle = void 0, this.oneShots = void 0, this.listeners = new hP, this.redraw = null, this.size = new tP(Gs, us), this.oneShots = new OP(us), this.throttle = new DP((ss => this.sendEchoed("throttle", ss)))
      }
      set(ss) {
        !ss.baf2RxOpen && this.raw && TP(this.raw.baf2RxAt) === TP(ss.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ss), this.bo(ss)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.raw && (this.size.IU(this.plans, this.raw.baf2RxAt, ss), this.bo(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ss = this.raw.baf2RxAt;
        this.plans.setStarter(ss, !this.plans.showsStarter(ss)), this.bo(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.bo(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.bo(this.raw)
      }
      send(ss) {
        if (this.raw) {
          for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
          this.sendRequest(Hs(this.raw.baf2RxAt, ss, ...Gs))
        }
      }
      tap(ss, ws) {
        this.raw && this.oneShots.tap(ss, function(ss, ws) {
          if ("start" === ss) return ss => 0 === (ss.baf2RxFlags & Ts);
          if ("odConfirm" === ss) return ss => 0 !== (ss.baf2RxFlags & hs);
          const Gs = eP(ws);
          return ss => eP(ss) !== Gs
        }(ss, this.raw), ws) && ("start" === ss && (this.startedAt = this.now()), this.bo(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Ts, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ss, ws) {
        if (!this.raw) return;
        const Gs = ss === Ts ? this.sendEchoed(ws ? "scram" : "start") : this.sendEchoed("od", ws ? 1 : 0);
        this.flags.set(ss, ws, Gs), ws && ss === Ts && this.throttle.assume(0, Gs), this.bo(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ss) {
        this.throttle.drag(ss), this.raw && this.bo(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.bo(this.raw)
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
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        return this.sendRequest(Hs(this.raw.baf2RxAt, ss, ...Gs)), new gP(this.now)
      }
      bo(ss) {
        var ws;
        this.raw = ss;
        const Gs = this.flags.shown(ss.baf2RxFlags),
          us = {
            ...ss,
            baf2RxFlags: Gs,
            baf2RxTarget: this.throttle.shown(ss.baf2RxTarget),
            baf2RxState: BP(ss, Gs)
          },
          ns = this.size.shown(us.baf2RxDims),
          cs = this.throttle.pendingFor(),
          Es = [this.throttle.pendingFor(ss.baf2RxTarget), this.flags.pendingFor(ss.baf2RxFlags), this.size.pendingFor(ss.baf2RxDims)].some((ss => null !== ss)),
          Ks = this.oneShots.busyIds(),
          bs = us.baf2RxAt;
        let os, Zs, Us = null,
          Ps = [Math.max(0, ns[0] - 2), Math.max(0, ns[1] - 2), Math.max(0, ns[2] - 2)];
        if (us.baf2RxFormed) {
          const [ss, ws, Gs] = us.baf2RxDims;
          Ps = [Math.max(0, ss - 2), Math.max(0, ws - 2), Math.max(0, Gs - 2)], os = Array.from(us.baf2RxCells, Number), Zs = `${Ps.join(",")}:${us.baf2RxCells}`
        } else {
          var xs;
          const ss = null === (xs = this.plans.planAt(bs)) || void 0 === xs ? void 0 : xs.box,
            ws = ss ? SG(ss, "reactor", ...ns) : TG(bs, 1, ...ns, hG("reactor", ns[0])),
            Gs = this.readInterior(ws);
          Us = HJ(Ps, Gs), os = Gs, Zs = `${Ps.join(",")}:${Gs.join("")}`
        }(null === (ws = this.looksOf) || void 0 === ws ? void 0 : ws.key) !== Zs && (this.looksOf = {
          key: Zs,
          looks: WJ(Ps, os)
        }), this.view = {
          status: us,
          dims: ns,
          plan: Us,
          inner: Ps,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(bs),
          odConfirmed: this.odConfirmed || 0 !== (us.baf2RxFlags & Ls),
          guide: this.plans.guideOn(),
          throttlePending: null !== cs,
          pendingFlags: this.flags.pendingMask(),
          busy: Ks,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Es || Ks.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.bo(this.raw)
        }), 250))
      }
    }
    class WP {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IP;
        this.plans = ss, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new hP, this.redraw = null, this.size = new tP(ws, Gs), this.oneShots = new OP(Gs)
      }
      set(ss) {
        !ss.baf2BatOpen && this.view && TP(this.view.status.baf2BatAt) === TP(ss.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ss), this.bo(ss)
      }
      tap(ss, ws) {
        if (!this.view) return;
        const Gs = HP(this.view.status);
        this.oneShots.tap(ss, (ss => HP(ss) !== Gs), ws) && this.bo(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.view && (this.size.IU(this.plans, this.view.status.baf2BatAt, ss), this.bo(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.bo(this.view.status)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      bo(ss) {
        const ws = this.size.shown(ss.baf2BatDims),
          Gs = this.oneShots.busyIds();
        this.view = {
          status: ss,
          dims: ws,
          capacity: wK(ws, ss.baf2BatDims) ? ss.baf2BatCapacity : pJ(...ws),
          guide: this.plans.guideOn(),
          busy: Gs
        }, this.listeners.notify(), Gs.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.bo(this.view.status)
        }), 250))
      }
    }
    const VP = "buildAFactory2Game:";

    function LP() {
      var ss;
      const ws = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ws) return null;
      const Gs = ws.querySelector(".ExitButton");
      return function(ss, ws) {
        const Gs = ws ? ws.left - 8 : ss.right;
        return {
          left: ss.left,
          top: ss.top,
          width: Math.max(0, Gs - ss.left),
          height: ss.height
        }
      }(ws.getBoundingClientRect(), null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
    }
    const pP = (0, us.memo)((function(ss) {
      let {
        store: ws
      } = ss;
      const {
        t: Gs
      } = (0, xn.B)(), [ns, cs] = (0, us.useState)((() => ws.get())), [Es, Ks] = (0, us.useState)((() => performance.now()));
      (0, us.useEffect)((() => (cs(ws.get()), ws.subscribe((() => {
        cs(ws.get()), Ks(performance.now())
      })))), [ws]);
      const {
        alarm: bs,
        boomAt: os
      } = ns, Zs = null !== bs && null !== bs.secs, [Us, Ps] = (0, us.useState)(null);
      (0, us.useEffect)((() => {
        if (!Zs) return;
        Ps(LP());
        const ss = setInterval((() => {
          Ks(performance.now()), Ps(LP())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [Zs]);
      const [xs, qs] = (0, us.useState)(!1);
      return (0, us.useEffect)((() => {
        if (os === -1 / 0) return;
        qs(!0);
        const ss = setTimeout((() => {
          qs(!1)
        }), 1300);
        return () => {
          clearTimeout(ss)
        }
      }), [os]), (0, oc.jsxs)(oc.Fragment, {
        children: [null !== bs && (0, oc.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Gs(bs.hot ? `${VP}rxAlarmSiren` : `${VP}rxAlarmDamaged`, {
            amount: String(bs.damage)
          })
        }), null !== bs && null !== bs.secs && (0, oc.jsx)("div", {
          className: Us ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Us && void 0 !== Us ? Us : void 0,
          "aria-live": "assertive",
          children: Gs(`${VP}rxAlarmCountdown`, {
            amount: String((ks = bs.secs, Qs = Es - bs.receivedAt, Math.max(1, Math.ceil(ks - Qs / 1e3))))
          })
        }), xs && (0, oc.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var ks, Qs
    }));
    class vP {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Ek(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Gs = ss.baf2RxAlarmAt.join(",");
        let us = this.snapshot.boomAt;
        if (ss.baf2RxAlarmBoom) this.byReactor.delete(Gs), us = ws;
        else if (ss.baf2RxAlarmDamage <= 0) this.byReactor.delete(Gs);
        else {
          var ns;
          this.byReactor.set(Gs, {
            damage: ss.baf2RxAlarmDamage,
            secs: null !== (ns = ss.baf2RxAlarmSecs) && void 0 !== ns ? ns : null,
            hot: !0 === ss.baf2RxAlarmHot,
            receivedAt: ws
          })
        }
        this.bo(us)
      }
      retain(ss) {
        let ws = !1;
        for (const Gs of [...this.byReactor.keys()]) ss.has(Gs) || (this.byReactor.delete(Gs), ws = !0);
        ws && this.bo(this.snapshot.boomAt)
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
      bo(ss) {
        let ws = null;
        for (const Gs of this.byReactor.values())(!ws || Gs.damage > ws.damage) && (ws = Gs);
        this.snapshot = {
          alarm: ws,
          boomAt: ss
        };
        for (const Gs of this.listeners) Gs()
      }
    }
    const YP = {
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

    function aP(ss) {
      return [ss[0], ss[1], ss[2]]
    }

    function fP(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    class NP {
      constructor(ss) {
        if (this.plans = ss, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ss;
            return {
              active: this.glows.flatMap((ss => {
                let {
                  record: ws
                } = ss;
                return ws ? [ws] : []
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
      check(ss, ws, Gs) {
        const us = new Set(ws.map((ss => fP(ss.box.ctrl))));
        for (const Es of function(ss, ws) {
            const Gs = [],
              us = new Map(ss);
            ss.clear();
            for (const ns of ws) {
              const ws = LU(ns.box.ctrl),
                cs = ns.formed ? ns.level : 0;
              ss.set(ws, cs), cs > 0 && 0 === us.get(ws) && Gs.push(ns)
            }
            return Gs
          }(this.levels, this.plans.all())) us.has(fP(Es.box.ctrl)) && this.show(ss, Es, "on", Gs);
        const ns = this.plans.lastFormed();
        if (null === ns || ns.receivedAt <= this.flashedAt) return null;
        this.flashedAt = ns.receivedAt;
        const cs = function(ss, ws) {
          var Gs;
          const us = LU(ss);
          return null !== (Gs = ws.find((ss => LU(ss.box.ctrl) === us))) && void 0 !== Gs ? Gs : null
        }(ns.ctrl, ws);
        return cs && this.show(ss, cs, "formed", Gs), cs
      }
      fade(ss, ws) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Gs => {
          let {
            mesh: us,
            glow: ns,
            startMs: cs,
            record: Es
          } = Gs;
          const Ks = (ws - cs) / YP[ns].ms;
          return Ks >= 1 ? (ss.disposeGameMesh(us), Es && (Es.endMs = ws), !1) : (ss.setGameMesh(us, {
            visibility: "formed" === ns ? 1 - Ks : Math.sin(Math.PI * Ks)
          }), !0)
        })))
      }
      dispose(ss) {
        for (const {
            mesh: Gs
          }
          of this.glows) ss.disposeGameMesh(Gs);
        this.glows = [], this.levels.clear();
        const ws = "undefined" !== typeof window ? window : null;
        (null === ws || void 0 === ws ? void 0 : ws.baf2Glows) === this.devAccessor && delete ws.baf2Glows
      }
      show(ss, ws, Gs, us) {
        const {
          lo: ns,
          hi: cs
        } = ZK(ws.box);
        let Es = null;
        this.devLog && (Es = {
          glow: Gs,
          ctrl: aP(ws.box.ctrl),
          lo: aP(ns),
          hi: aP(cs),
          startMs: us,
          endMs: null
        }, this.devLog.push(Es), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ss, Gs, (0, aU.r)(ns, cs, YP[Gs].thick)),
          glow: Gs,
          startMs: us,
          record: Es
        })
      }
      build(ss, ws, Gs) {
        const us = (0, aU.n)(ss, Gs, {
          rgb: YP[ws].colour,
          alpha: 1
        });
        return ss.setGameMesh(us, {
          visibility: 0
        }), us
      }
    }
    const XP = 1 / .6,
      AP = {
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
        blendMode: xJ.e.Standard,
        soft: !0
      },
      dP = {
        ...AP,
        size: [.25, .4],
        count: 2
      };

    function iP(ss) {
      return {
        colours: [ss, ss],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: xJ.e.Add,
        soft: !1
      }
    }
    const sx = iP([150, 225, 255]),
      wx = iP([185, 145, 255]),
      Gx = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function ux(ss) {
      const ws = yw[ss];
      return null === ws.fuelSlot || Aw(ws) ? Gx.includes(ss) ? wx : sx : AP
    }
    const nx = {
        kind: "smokePuff"
      },
      cx = [.2, .025, .2];

    function Ex(ss, ws) {
      const [
        [Gs, us, ns],
        [cs, Es, Ks]
      ] = ss.colours;
      return {
        texture: ss.soft ? nx : "square_particle",
        capacity: ws,
        minLifeTime: ss.life[0] / XP,
        maxLifeTime: ss.life[1] / XP,
        minEmitPower: ss.power[0] * XP,
        maxEmitPower: ss.power[1] * XP,
        minSize: ss.size[0],
        maxSize: ss.size[1],
        emitRate: 0,
        gravity: [0, ss.lift * XP * XP, 0],
        dir1: [-ss.spread, 1, -ss.spread],
        dir2: [ss.spread, 1, ss.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Gs, us, ns, ss.alpha],
          maxColor: [cs, Es, Ks, ss.alpha]
        }, {
          timeFraction: 1,
          minColor: [Gs, us, ns, 0],
          maxColor: [cs, Es, Ks, 0]
        }],
        blendMode: ss.blendMode
      }
    }
    class Jx {
      constructor(ss) {
        this.fixed = ss, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ss, ws, Gs) {
        var us;
        if (Gs === this.lastFrame) return !1;
        this.lastFrame = Gs;
        const ns = this.at;
        ns[0] = ws[0] + .5, ns[1] = ws[1] + 1.025, ns[2] = ws[2] + .5;
        const cs = null !== (us = this.fixed) && void 0 !== us ? us : Ks() ? dP : AP;
        let Es = this.particles.get(cs);
        return Es || (Es = ss.createParticles(function(ss) {
          return Ex(ss, Math.ceil(12 * ss.count * ss.life[1]) + ss.count)
        }(cs), {
          pos: ns,
          half: cx
        }), this.particles.set(cs, Es)), Es.moveTo(ns), Es.emit(cs.count), !0
      }
      dispose() {
        for (const ss of this.particles.values()) ss.stop();
        this.particles.clear()
      }
    }
    class Kx {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ss) {
        this.indexed = !0;
        for (const ws of lw) {
          const Gs = ux(ws);
          for (let us = 1; us <= 4; us++) {
            const ns = ss.blockNameToBlockId(`${ws}|meta|rot${us}|Running`, !0);
            if (null === ns) continue;
            let cs = this.pufferIndexByStyle.get(Gs);
            void 0 === cs && (cs = this.pufferList.push(new Jx(Gs === AP ? null : Gs)) - 1, this.pufferIndexByStyle.set(Gs, cs)), this.pufferIndexById[ns] = cs + 1
          }
        }
      }
      onAfterRender(ss, ws) {
        this.indexed || this.index(ss);
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
        this.lastMs = Gs, this.frame++, ss.particlesEnabled() ? (this.scan(ss, ws), this.puff(ss, us)) : this.sources = []
      }
      dispose() {
        for (const ss of this.pufferList) ss.dispose();
        this.sources = [], this.found = []
      }
      scan(ss, ws) {
        0 === this.scanRow && (this.origin = [Math.floor(ws[0]) - 12, Math.floor(ws[1]) - 6, Math.floor(ws[2]) - 12]);
        const Gs = Math.min(this.scanRow + 16, 325),
          [us, ns, cs] = this.origin,
          Es = this.hits;
        Es.length = 0;
        for (let Ks = this.scanRow; Ks < Gs; Ks++) {
          const ws = us + Ks % 25,
            Gs = ns + Math.floor(Ks / 25);
          ss.scanBlocks(ws, Gs, cs, ws + 1, Gs + 1, cs + 25, this.pufferIndexById, Es)
        }
        for (let Ks = 0; Ks < Es.length; Ks += 4) {
          const ss = Es[Ks + 3];
          this.found.push({
            pos: [Es[Ks], Es[Ks + 1], Es[Ks + 2]],
            fb: ss,
            puffer: this.pufferList[this.pufferIndexById[ss] - 1]
          })
        }
        this.scanRow = Gs, 325 === Gs && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ss, ws) {
        const Gs = this.sources.length;
        if (0 !== Gs) {
          this.budget = Math.min(this.budget + Math.min(Gs / 1.2, 12) * ws, 2);
          for (let ws = 0; ws < Gs && this.budget >= 1; ws++) {
            const ws = this.sources[this.cursor % Gs];
            this.cursor = (this.cursor + 1) % Gs, ss.getBlockId(ws.pos[0], ws.pos[1], ws.pos[2]) === ws.fb && (ws.puffer.puff(ss, ws.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const jx = {
        ...iP([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      bx = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function ox(ss) {
      return 0 === ss.spots.length ? 0 : Math.min(1 * ss.level, 4)
    }

    function Zx(ss) {
      return 0 === ss.glass.length ? 0 : Math.min(.75 * ss.level, 3)
    }

    function Ux(ss) {
      return `${ss.ctrl.join(",")}:${ss.rot}:${ss.cu},${ss.cv}:${ss.w},${ss.h},${ss.d}`
    }

    function Px(ss, ws) {
      const Gs = ws.w - 2,
        us = ws.h - 2,
        ns = ws.d - 2,
        cs = [];
      for (let Es = 0; Es < Gs * us * ns; Es++) {
        const Ks = Es % Gs,
          bs = Math.floor(Es / Gs) % ns,
          os = Math.floor(Es / (Gs * ns));
        if (Ks > 0 && Ks < Gs - 1 && bs > 0 && bs < ns - 1 && os > 0 && os < us - 1) continue;
        const Zs = vG(ws, NG(ws, Es)),
          Us = bP(ss, Zs);
        if (null !== Us && "Fuel Rod" === gG(Us))
          for (const ws of bx) {
            const Gs = [Zs[0] + ws[0], Zs[1] + ws[1], Zs[2] + ws[2]];
            qx(ss, Gs) && cs.push(kx(Gs, ws))
          }
      }
      return cs
    }

    function xx(ss, ws) {
      const {
        lo: Gs,
        hi: us
      } = ZK(ws), ns = [];
      for (let cs = Gs[0]; cs < us[0]; cs++)
        for (let ws = Gs[1]; ws < us[1]; ws++) {
          const Es = cs === Gs[0] || cs === us[0] - 1 || ws === Gs[1] || ws === us[1] - 1 ? 1 : Math.max(1, us[2] - 1 - Gs[2]);
          for (let Ks = Gs[2]; Ks < us[2]; Ks += Es) {
            const Es = [cs, ws, Ks];
            if (!qx(ss, Es)) continue;
            const bs = cs === Gs[0] ? bx[1] : cs === us[0] - 1 ? bx[0] : Ks === Gs[2] ? bx[5] : Ks === us[2] - 1 ? bx[4] : ws === Gs[1] ? bx[3] : bx[2];
            ns.push(kx(Es, bs))
          }
        }
      return ns
    }

    function qx(ss, ws) {
      const Gs = bP(ss, ws);
      return null !== Gs && "Reactor Glass" === gG(Gs)
    }

    function kx(ss, ws) {
      return [
        [ss[0] + .5 + .55 * ws[0], ss[1] + .5 + .55 * ws[1], ss[2] + .5 + .55 * ws[2]],
        [0 === ws[0] ? .4 : .02, 0 === ws[1] ? .4 : .02, 0 === ws[2] ? .4 : .02]
      ]
    }
    class Qx {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ss, ws, Gs, us) {
        const ns = [],
          cs = new Set;
        for (const os of ws) {
          var Es, Ks, bs;
          const {
            box: ws
          } = os;
          if ("reactor" !== os.kind || os.level <= 0 || (ws.ctrl[0] - Gs[0]) ** 2 + (ws.ctrl[1] - Gs[1]) ** 2 + (ws.ctrl[2] - Gs[2]) ** 2 > 576) continue;
          const Zs = Ux(ws);
          cs.add(Zs);
          let Us = this.spots.get(Zs);
          if ((!Us || us - Us.at > 3e3) && (Us = {
              at: us,
              spots: Px(ss, ws),
              glass: xx(ss, ws)
            }, this.spots.set(Zs, Us)), 0 === Us.spots.length && 0 === Us.glass.length) continue;
          const Ps = this.sparking.find((ss => ss.key === Zs));
          ns.push({
            key: Zs,
            level: os.level,
            spots: Us.spots,
            glass: Us.glass,
            budget: null !== (Es = null === Ps || void 0 === Ps ? void 0 : Ps.budget) && void 0 !== Es ? Es : 0,
            cursor: null !== (Ks = null === Ps || void 0 === Ps ? void 0 : Ps.cursor) && void 0 !== Ks ? Ks : 0,
            glassBudget: null !== (bs = null === Ps || void 0 === Ps ? void 0 : Ps.glassBudget) && void 0 !== bs ? bs : 0
          })
        }
        for (const os of this.spots.keys()) cs.has(os) || this.spots.delete(os);
        this.sparking = ns
      }
      emit(ss, ws, Gs) {
        var us;
        if (0 === this.sparking.length || !ss.particlesEnabled() || Gs === this.lastFrame) return;
        this.lastFrame = Gs;
        let ns = 0,
          cs = 0;
        for (const qs of this.sparking) ns += ox(qs), cs += Zx(qs);
        const Es = ns > 8 ? 8 / ns : 1,
          Ks = cs > 6 ? 6 / cs : 1;
        let bs, os = null,
          Zs = null;
        for (const qs of this.sparking) qs.budget = Math.min(qs.budget + ox(qs) * Es * ws, 2), qs.budget >= 1 && (!os || qs.budget > os.budget) && (os = qs), qs.glassBudget = Math.min(qs.glassBudget + Zx(qs) * Ks * ws, 2), qs.glassBudget >= 1 && (!Zs || qs.glassBudget > Zs.glassBudget) && (Zs = qs);
        if (os) os.budget--, bs = os.spots[os.cursor++ % os.spots.length];
        else {
          if (!Zs) return;
          Zs.glassBudget--, bs = Zs.glass[Math.floor(Math.random() * Zs.glass.length)]
        }
        const [Us, Ps] = bs, xs = null !== (us = this.emitter) && void 0 !== us ? us : this.create(ss, Us, Ps);
        xs.moveTo(Us, Ps), xs.emit(jx.count)
      }
      dispose() {
        var ss;
        null === (ss = this.emitter) || void 0 === ss || ss.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ss, ws, Gs) {
        const us = Math.ceil(14 * jx.count * jx.life[1]) + jx.count;
        return this.emitter = ss.createParticles(Ex(jx, us), {
          pos: ws,
          half: Gs
        }), this.emitter
      }
    }
    const Mx = [2, 3.2],
      lx = 1 / 3,
      Cx = 1 / .6,
      mx = {
        texture: nx,
        capacity: Math.ceil(18 * Mx[1]) + 4,
        minLifeTime: Mx[0] / Cx,
        maxLifeTime: Mx[1] / Cx,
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
        blendMode: xJ.e.Standard
      };
    class gx {
      constructor(ss) {
        this.plans = ss, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Qx, this.frame = 0, this.outline = new NP(ss)
      }
      onAfterRender(ss, ws, Gs) {
        const us = performance.now(),
          ns = 0 === this.lastMs ? 0 : Math.min(us - this.lastMs, 250) / 1e3;
        if (this.lastMs = us, this.outline.fade(ss, us), this.puff(ss, ns, Gs), this.sparks.emit(ss, ns, this.frame++), us - this.lastCheckMs < 150) return;
        this.lastCheckMs = us;
        const cs = this.plans.all().filter((ss => ss.formed && rx(ss.box.ctrl, Gs) <= 4096));
        this.plumes = cs.filter((ss => "reactor" === ss.kind && ss.level > 0)).map((ss => ({
          box: ss.box,
          level: ss.level
        }))), this.updateHums(ss, ws, cs, Gs), this.sparks.update(ss, cs, Gs, us), this.chimeFormed(ss, ws, cs, us)
      }
      dispose(ss) {
        var ws;
        this.outline.dispose(ss), null === (ws = this.steam) || void 0 === ws || ws.dispose(), this.steam = null, this.sparks.dispose();
        for (const Gs of this.hums.values()) Gs.stop();
        this.hums.clear()
      }
      chimeFormed(ss, ws, Gs, us) {
        const ns = this.outline.check(ss, Gs, us);
        ns && ss.playSound(ws, "exp_levelup", .6, 1, {
          vc: [ns.box.ctrl[0] + .5, ns.box.ctrl[1], ns.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ss, ws, Gs) {
        const us = this.plumes;
        if (0 === us.length || !ss.particlesEnabled()) return void(this.plumeBudget = 0);
        const ns = us.reduce(((ss, ws) => ss + 3 * ws.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + ns * ws, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let cs = this.plumeCursor % (ns / 3);
        this.plumeCursor++;
        let Es = us[0];
        for (const Us of us) {
          if (cs < Us.level) {
            Es = Us;
            break
          }
          cs -= Us.level
        }
        const {
          lo: Ks,
          hi: bs
        } = ZK(Es.box);
        if (function(ss, ws, Gs) {
            const us = Math.max(ss[0] - Gs[0], 0, Gs[0] - ws[0]),
              ns = Math.max(ss[2] - Gs[2], 0, Gs[2] - ws[2]);
            return Math.hypot(us, Gs[1] - ws[1], ns)
          }(Ks, bs, Gs) < 6 && Math.random() > lx) return;
        const os = [(Ks[0] + bs[0]) / 2, bs[1] + .05, (Ks[2] + bs[2]) / 2],
          Zs = [(bs[0] - Ks[0]) / 2 - .5, .05, (bs[2] - Ks[2]) / 2 - .5];
        this.steam ??= ss.createParticles(mx, {
          pos: os,
          half: Zs
        }), this.steam.moveTo(os, Zs), this.steam.emit(1)
      }
      updateHums(ss, ws, Gs, us) {
        const ns = new Map;
        for (const Es of Gs) "reactor" === Es.kind && Es.level > 0 && rx(Es.box.ctrl, us) <= 576 && ns.set(`${cs=Es.box.ctrl,`${cs[0]},${cs[1]},${cs[2]}`}:${Es.level}`, Es);
        var cs;
        for (const [Es, Ks] of this.hums) ns.has(Es) || (Ks.stop(), this.hums.delete(Es));
        for (const [Es, Ks] of ns) {
          if (this.hums.has(Es)) continue;
          const {
            lo: Gs,
            hi: us
          } = ZK(Ks.box), ns = [(Gs[0] + us[0]) / 2, Gs[1], (Gs[2] + us[2]) / 2], cs = ss.playSound(ws, "rocketEngineLoop", .08 + .06 * Ks.level, .55, {
            vc: ns,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          cs && this.hums.set(Es, cs)
        }
      }
    }

    function rx(ss, ws) {
      return (ss[0] - ws[0]) ** 2 + (ss[1] - ws[1]) ** 2 + (ss[2] - ws[2]) ** 2
    }
    class Dx {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Ek(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const us = [ss.baf2BombAt[0], ss.baf2BombAt[1], ss.baf2BombAt[2]],
          ns = ss.baf2BombR;
        if (ss.baf2BombBoom) {
          const ss = Math.hypot(ws[0] - us[0], ws[1] - us[1], ws[2] - us[2]);
          this.bo({
            fuse: null,
            blast: {
              at: us,
              r: ns,
              receivedAt: Gs,
              oU: ss,
              flash: ss <= 3 * ns
            }
          })
        } else this.bo({
          ...this.snapshot,
          fuse: ss.baf2BombMs > 0 ? {
            at: us,
            r: ns,
            endsAt: Gs + ss.baf2BombMs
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
      bo(ss) {
        this.snapshot = ss;
        for (const ws of this.listeners) ws()
      }
    }
    const yx = (0, us.memo)((function(ss) {
      var ws;
      let {
        store: Gs
      } = ss;
      const {
        t: ns
      } = (0, xn.B)(), [cs, Es] = (0, us.useState)((() => Gs.get())), [Ks, bs] = (0, us.useState)((() => performance.now()));
      (0, us.useEffect)((() => (Es(Gs.get()), Gs.subscribe((() => {
        Es(Gs.get()), bs(performance.now())
      })))), [Gs]);
      const {
        fuse: os,
        blast: Zs
      } = cs;
      (0, us.useEffect)((() => {
        if (!os) return;
        const ss = setInterval((() => {
          bs(performance.now())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [os]);
      const [Us, Ps] = (0, us.useState)(!1);
      (0, us.useEffect)((() => {
        if (null === Zs || void 0 === Zs || !Zs.flash) return;
        Ps(!0);
        const ss = setTimeout((() => {
          Ps(!1)
        }), 2500);
        return () => {
          clearTimeout(ss)
        }
      }), [Zs]);
      const xs = os ? function(ss, ws) {
        return ss.endsAt <= ws ? 0 : Math.ceil((ss.endsAt - ws) / 1e3)
      }(os, Ks) : 0;
      return (0, oc.jsxs)(oc.Fragment, {
        children: [xs > 0 && (0, oc.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: ns("buildAFactory2Game:bombCountdown", {
            amount: String(xs),
            radius: String(null !== (ws = null === os || void 0 === os ? void 0 : os.r) && void 0 !== ws ? ws : 0)
          })
        }), Us && (0, oc.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Fx(ss) {
      const ws = Math.min(4, Math.max(1, ss / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ss / 4)),
        capSpread: Math.min(5 * ss / 8, 24 * ws),
        capThick: 6 * ws,
        stemHalfWidth: 3 * ws,
        puffScale: ws
      }
    }
    class zx {
      constructor() {
        this.held = !1
      }
      hold(ss) {
        ss.getCameraFar() < 1e3 && (ss.setCameraFar(1e3), this.held = !0)
      }
      release(ss) {
        this.held && (this.held = !1, ss.setCameraFar(null))
      }
    }
    const Ox = 1 / .6,
      Ix = [.2, .1, .2],
      ex = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Bx = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: xJ.e.Standard,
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
      Hx = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: xJ.e.Standard,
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
      Tx = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: xJ.e.Standard,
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
      hx = {
        texture: nx,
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
        blendMode: xJ.e.Add
      };
    class Sx {
      constructor(ss) {
        this.store = ss, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new zx, this.timers = []
      }
      onAfterRender(ss, ws) {
        const Gs = performance.now(),
          us = 0 === this.lastMs ? 0 : Math.min(Gs - this.lastMs, 250) / 1e3;
        this.lastMs = Gs;
        const {
          fuse: ns,
          blast: cs
        } = this.store.get();
        null !== cs && cs !== this.shownBlast && (this.shownBlast = cs, this.startBlast(ss, ws, cs, Gs));
        const Es = ss.particlesEnabled();
        null !== ns && ns.endsAt > Gs && Es ? this.emitBeacon(ss, ns, us, Gs) : this.beaconBudget = 0, null !== this.cloud && (Gs - this.cloud.startMs > 33e3 ? this.disposeCloud(ss) : (this.far.hold(ss), Es && this.emitCloud(ss, us, Gs)))
      }
      dispose(ss) {
        var ws;
        null === (ws = this.beacon) || void 0 === ws || ws.dispose(), this.beacon = null, this.disposeCloud(ss);
        for (const Gs of this.timers) clearTimeout(Gs);
        this.timers.length = 0
      }
      emitBeacon(ss, ws, Gs, us) {
        const ns = ws.endsAt - us < 5e3 ? 350 : 1e3,
          cs = .5 + .5 * Math.sin(2 * Math.PI * us / ns);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * cs * Gs, 4), this.beaconBudget < 1) return;
        const Es = Math.floor(this.beaconBudget);
        this.beaconBudget -= Es;
        const [Ks, bs, os] = ws.at, Zs = [Ks + .5, bs + 1.1, os + .5];
        this.beacon ??= ss.createParticles(hx, {
          pos: Zs,
          half: Ix
        }), this.beacon.moveTo(Zs), this.beacon.emit(Es)
      }
      startBlast(ss, ws, Gs, us) {
        var ns;
        null === (ns = this.beacon) || void 0 === ns || ns.dispose(), this.beacon = null, this.disposeCloud(ss);
        const cs = (0, UJ.isMobile)() ? .5 : 1;
        this.streams = [Bx, Hx, Tx].map((ss => {
          const ws = Math.round(ss.count * cs);
          return {
            spec: ss,
            particles: null,
            rate: ws / ((ss.toMs - ss.fromMs) / 1e3),
            budget: 0,
            left: ws
          }
        })), this.cloud = {
          blast: Gs,
          startMs: us
        };
        const Es = Math.max(.25, 1 - Gs.oU / (6 * Gs.r)),
          Ks = Gs.oU / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Gs, us, ns] of ex) Rx(ss, ws, Gs, Es * us, ns)
        }), Ks))
      }
      emitCloud(ss, ws, Gs) {
        const {
          blast: us,
          startMs: ns
        } = this.cloud, cs = Gs - ns, [Es, Ks, bs] = us.at, os = Fx(us.r);
        for (const Zs of this.streams) {
          const {
            spec: Gs
          } = Zs;
          if (Zs.left <= 0 || cs < Gs.fromMs) continue;
          Zs.budget += Zs.rate * ws;
          const ns = Math.min(Math.floor(Zs.budget), Zs.left);
          if (ns < 1) continue;
          Zs.budget -= ns, Zs.left -= ns;
          const Us = Zs.particles ??= this.createStream(ss, Gs, us);
          if (Gs === Bx) {
            const ss = os.stemHalfWidth;
            Us.moveTo([Es, Ks + 1, bs], [ss, 1, ss])
          } else if (Gs === Hx) {
            const ss = os.capSpread * Math.min(1, (cs - Gs.fromMs) / 3e3),
              ws = Math.sqrt(Math.random()),
              us = 2 * Math.random() * Math.PI,
              ns = Math.cos(us) * ws,
              Zs = Math.sin(us) * ws,
              Ps = Es + ns * ss,
              xs = bs + Zs * ss,
              qs = os.capThick,
              ks = Ks + os.capHeight + qs * (1 - ws * ws) * 2;
            Us.setDirections([.7 * ns, .05, .7 * Zs], [ns, .2, Zs]), Us.moveTo([Ps, ks, xs], [qs, qs, qs])
          } else {
            this.ringAngle += 2.39996;
            const ss = Math.cos(this.ringAngle),
              ws = Math.sin(this.ringAngle);
            Us.setDirections([ss, .05, ws], [ss, .1, ws]), Us.moveTo([Es + 2 * ss, Ks + .5, bs + 2 * ws], [0, .5, 0])
          }
          Us.emit(ns)
        }
      }
      createStream(ss, ws, Gs) {
        const {
          r: us
        } = Gs, ns = Math.max(ws.life[0], us / 25), cs = ws === Tx ? [.9 * ns, ns] : ws.life, Es = Fx(us), Ks = ws === Tx ? 1 : Es.puffScale, bs = {
          texture: nx,
          capacity: ws.count + 4,
          minLifeTime: cs[0] / Ox,
          maxLifeTime: cs[1] / Ox,
          minSize: ws.size[0] * Ks,
          maxSize: ws.size[1] * Ks,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ws.gravity * Ox * Ox, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ws.from[0],
            maxColor: ws.from[1]
          }, {
            timeFraction: .6,
            minColor: tx(ws.from[0], ws.to[0]),
            maxColor: tx(ws.from[1], ws.to[1])
          }, {
            timeFraction: 1,
            minColor: ws.to[0],
            maxColor: ws.to[1]
          }],
          blendMode: ws.blend
        };
        if (ws === Bx) {
          const ss = Es.capHeight / ((cs[0] + cs[1]) / 2);
          bs.minEmitPower = .9 * ss * Ox, bs.maxEmitPower = 1.05 * ss * Ox, bs.dir1 = [-.1, 1, -.1], bs.dir2 = [.1, 1, .1]
        } else ws === Hx ? (bs.minEmitPower = 1.2, bs.maxEmitPower = 2, bs.dir1 = [-1, .05, -1], bs.dir2 = [1, .2, 1]) : (bs.minEmitPower = 39.583333333333336, bs.maxEmitPower = 41.66666666666667, bs.dir1 = [1, 0, 0], bs.dir2 = [1, 0, 0]);
        return ss.createParticles(bs, {
          pos: Gs.at
        })
      }
      disposeCloud(ss) {
        for (const Gs of this.streams) {
          var ws;
          null === (ws = Gs.particles) || void 0 === ws || ws.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ss)
      }
    }

    function tx(ss, ws) {
      return [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2, .75 * ss[3]]
    }

    function Rx(ss, ws, Gs, us, ns) {
      try {
        ss.playSound(ws, Gs, us, ns)
      } catch (cs) {
        console.error(cs)
      }
    }
    const Wx = {
        capacity: 720,
        perS: 100
      },
      Vx = {
        capacity: 320,
        perS: 44
      };
    class Lx {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ss, ws) {
        this.zone = {
          centre: [...ss.centre],
          r: ss.r,
          band: ss.band ? [ss.band[0], ss.band[1]] : void 0
        }, this.endsAt = ws
      }
      stop() {
        this.zone = null
      }
      Ek(ss, ws) {
        const {
          baf2FalloutMs: Gs,
          baf2FalloutAt: us,
          baf2FalloutR: ns,
          baf2FalloutY: cs
        } = ss;
        Gs > 0 && us && void 0 !== ns ? this.start({
          centre: us,
          r: ns,
          band: cs
        }, ws + Gs) : this.stop()
      }
      perS(ss, ws, Gs) {
        const us = this.zone;
        if (!us) return 0;
        const ns = this.endsAt - ss;
        return ns <= 0 ? (this.zone = null, 0) : us.band && (ws[1] < us.band[0] || ws[1] > us.band[1]) || Math.hypot(ws[0] - us.centre[0], ws[2] - us.centre[2]) > us.r ? 0 : Gs.perS * Math.min(1, ns / 5e3)
      }
    }
    const px = [5, 7],
      vx = [24, 8, 24],
      Yx = .5,
      ax = 1 / .6,
      fx = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Nx {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, UJ.isMobile)();
        this.state = new Lx, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ss) {
          return ss ? Vx : Wx
        }(ss)
      }
      startFallout(ss, ws) {
        this.state.start(ss, ws)
      }
      stopFallout() {
        this.state.stop()
      }
      Ek(ss) {
        this.state.Ek(ss, performance.now())
      }
      onAfterRender(ss, ws) {
        var Gs;
        const us = performance.now(),
          ns = 0 === this.lastMs ? 0 : Math.min(us - this.lastMs, 250) / 1e3;
        this.lastMs = us;
        const cs = this.state.perS(us, ws, this.tier);
        if (cs <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + cs * ns, cs / 4);
        const Es = Math.floor(this.budget);
        if (Es < 1) return;
        this.budget -= Es;
        const Ks = this.at;
        Ks[0] = ws[0], Ks[1] = ws[1] + 12, Ks[2] = ws[2];
        const bs = null !== (Gs = this.systems) && void 0 !== Gs ? Gs : this.create(ss, Ks),
          os = this.amounts;
        os[0] = 0, os[1] = 0;
        for (let Zs = 0; Zs < Es; Zs++) os[Math.random() < .3 ? 1 : 0]++;
        for (let Zs = 0; Zs < bs.length; Zs++) os[Zs] > 0 && (bs[Zs].moveTo(Ks, vx), bs[Zs].emit(os[Zs]))
      }
      dispose() {
        for (const ws of null !== (ss = this.systems) && void 0 !== ss ? ss : []) {
          var ss;
          ws.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ss, ws) {
        return this.systems = fx.map((Gs => {
          let {
            rgba: [us, ns, cs, Es],
            share: Ks
          } = Gs;
          const bs = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Ks),
            minLifeTime: px[0] / ax,
            maxLifeTime: px[1] / ax,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Yx, -1, Yx],
            colorGradients: [{
              timeFraction: 0,
              minColor: [us, ns, cs, 0]
            }, {
              timeFraction: .15,
              minColor: [us, ns, cs, Es]
            }, {
              timeFraction: .8,
              minColor: [us, ns, cs, Es]
            }, {
              timeFraction: 1,
              minColor: [us, ns, cs, 0]
            }],
            blendMode: xJ.e.Standard
          };
          return ss.createParticles(bs, {
            pos: ws,
            half: vx
          })
        })), this.systems
      }
    }
    const Xx = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Ax(ss) {
      const ws = /\|rot(\d)/.exec(ss);
      return Xx[ws ? Number(ws[1]) : 1]
    }
    var dx = Gs(692),
      ix = Gs(42434);
    const sq = new Set(dx.i);

    function wq(ss) {
      if (-2 !== ss.count) return null;
      const ws = is(ss.item);
      return null !== ws && sq.has(ws) ? ws : null
    }

    function Gq(ss) {
      const {
        width: ws,
        height: Gs
      } = (0, ix.h)(ss).hitBoxDimensions;
      return .55 / Math.max(ws, Gs)
    }

    function uq(ss, ws, Gs) {
      if (!Gs) return !1;
      const us = ss[0] + .5 - ws[0],
        ns = ss[1] + .5 - ws[1],
        cs = ss[2] + .5 - ws[2];
      return us * us + ns * ns + cs * cs <= 576
    }

    function nq(ss, ws) {
      return Math.atan2(ss[0], ss[2]) + Math.PI + ws
    }

    function cq(ss, ws) {
      const Gs = 2 * Math.PI;
      return (ss + Gs * ws / 1e4) % Gs
    }
    class Eq {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ss, this.now = ws, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ss.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ss, ws) {
        if (0 === this.farms.size) return;
        const Gs = this.now(),
          us = Number.isNaN(this.frameMs) ? 0 : Math.min(Gs - this.frameMs, 100);
        this.frameMs = Gs, Gs - this.checkedMs >= 1e3 && (this.checkedMs = Gs, this.check(ss, ws));
        for (const ns of this.farms.values()) ns.shown && ns.running && null !== ns.model && us > 0 && (ns.spin = cq(ns.spin, us), ns.model.setPose(ns.feet, nq(ns.front, ns.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ss of this.farms.values()) this.drop(ss);
        this.farms.clear()
      }
      sync() {
        const ss = new Set;
        for (const ws of this.labels.list()) {
          const Gs = wq(ws);
          if (null === Gs) continue;
          ss.add(ws.key);
          const us = this.farms.get(ws.key);
          if ((null === us || void 0 === us ? void 0 : us.mob) === Gs) continue;
          us && this.drop(us);
          const [ns, cs, Es] = ws.pos;
          this.farms.set(ws.key, {
            pos: ws.pos,
            feet: [ns + .5, cs + 1, Es + .5],
            mob: Gs,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ws, Gs] of this.farms) ss.has(ws) || (this.drop(Gs), this.farms.delete(ws));
        this.checkedMs = -1 / 0
      }
      check(ss, ws) {
        for (const Gs of this.farms.values()) {
          const [us, ns, cs] = Gs.pos, Es = bP(ss, Gs.pos);
          null !== Es && gG(Es) === Ys && uq(Gs.pos, ws, "Air" === bP(ss, [us, ns + 1, cs])) ? (Gs.running = Es.endsWith("|Running"), Gs.front = Ax(Es), null === Gs.model && (Gs.model = ss.createMobModel(Gs.mob, Gq(Gs.mob)), null === Gs.model) || (Gs.model.setPose(Gs.feet, nq(Gs.front, Gs.spin)), Gs.shown || (Gs.model.setVisible(!0), Gs.shown = !0))) : (Gs.shown && null !== Gs.model && Gs.model.setVisible(!1), Gs.shown = !1)
        }
      }
      drop(ss) {
        var ws;
        null === (ws = ss.model) || void 0 === ws || ws.dispose(), ss.model = null, ss.shown = !1
      }
    }
    class Jq {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ss) {
        var ws;
        this.island = ss.baf2ColIsland, this.islandSite = (ws = ss.baf2ColSite) && 8 === ws.length ? {
          spawnXZ: [ws[0], ws[1]],
          coreXZ: [ws[2], ws[3]],
          minXZ: [ws[4], ws[5]],
          maxXZ: [ws[6], ws[7]]
        } : null, this.views = ss.baf2ColList.map((ss => ({
          entry: Uw(ss)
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
        var ws;
        return null === (ws = this.views.find((ws => {
          let {
            entry: Gs
          } = ws;
          return Gs.focus[0] === ss[0] && Gs.focus[1] === ss[1] + 1 && Gs.focus[2] === ss[2]
        }))) || void 0 === ws ? void 0 : ws.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ss, ws) {
        return kK(this.entries(), ss, ws)
      }
      lookSource() {
        return {
          handles: ss => cu(ss) >= 0 || Eu(ss),
          line: (ss, ws) => this.lookLine(ss, ws),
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
    const Kq = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ss => ss / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ss => [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3]))
    };

    function jq(ss, ws, Gs, us, ns, cs, Es) {
      let Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const bs = Math.cos(Ks),
        os = Math.sin(Ks),
        Zs = ss.positions.length / 3,
        {
          positions: Us,
          indices: Ps
        } = Kq;
      for (let xs = 0; xs < Us.length; xs += 3) {
        const Ks = Us[xs] * ns,
          Zs = Us[xs + 2] * Es;
        ss.positions.push(ws + Ks * bs + Zs * os, Gs + Us[xs + 1] * cs, us - Ks * os + Zs * bs)
      }
      for (const xs of Ps) ss.indices.push(Zs + xs)
    }

    function bq(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ws < 1 ? {
        rgb: ss,
        alpha: ws
      } : {
        rgb: ss,
        alpha: 1,
        opaque: !0
      }
    }
    class oq {
      constructor(ss, ws) {
        this.style = ss, this.perSource = ws, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ss) {
        this.sources = ss, 0 === ss.length && (this.budget = 0)
      }
      vo(ss, ws, Gs) {
        const us = this.sources.length;
        if (0 !== us) {
          var ns, cs;
          this.budget = Math.min(this.budget + (ns = us, cs = this.perSource, Math.min(ns * cs, eK) * ws), 2);
          for (let ws = 0; ws < us && this.budget >= 1; ws++) {
            const ws = this.sources[this.cursor % us];
            this.cursor = (this.cursor + 1) % us;
            if (!(Math.max(Math.abs(ws.x - Gs[0]), Math.abs(ws.y - Gs[1]), Math.abs(ws.z - Gs[2])) > 32)) return this.puff(ss, ws), void this.budget--
          }
        }
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.dispose(), this.particles = null, this.sources = []
      }
      puff(ss, ws) {
        let {
          x: Gs,
          y: us,
          z: ns,
          h: cs,
          faces: Es
        } = ws;
        const Ks = function(ss, ws, Gs, us, ns) {
            const [cs, Es, Ks] = ns[Math.floor(Math.random() * ns.length)], bs = .04, os = (ss, ws, Gs) => ss > 0 ? ws + Gs + bs : ss < 0 ? ws - bs : ws + .1, Zs = (ss, ws, Gs) => ss > 0 ? ws + Gs + bs : ss < 0 ? ws - bs : ws + Gs - .1, Us = [os(cs, ss, 1), os(Es, ws, us), os(Ks, Gs, 1)], Ps = [Zs(cs, ss, 1), Zs(Es, ws, us), Zs(Ks, Gs, 1)];
            return {
              pos: [(Us[0] + Ps[0]) / 2, (Us[1] + Ps[1]) / 2, (Us[2] + Ps[2]) / 2],
              half: [(Ps[0] - Us[0]) / 2, (Ps[1] - Us[1]) / 2, (Ps[2] - Us[2]) / 2],
              out: [cs, Es, Ks]
            }
          }(Gs, us, ns, cs, Es),
          {
            style: bs
          } = this,
          os = this.particles ??= ss.createParticles(Ex(bs, Math.ceil(bs.count * eK * bs.life[1]) + 4), Ks);
        os.moveTo(Ks.pos, Ks.half);
        const [Zs, Us, Ps] = Ks.out, xs = bs.spread;
        os.setDirections([Zs - xs, .6 + Us, Ps - xs], [Zs + xs, 1 + Us, Ps + xs]), os.emit(bs.count)
      }
    }
    const Zq = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Uq {
      constructor() {
        this.green = new oq(HK.green, OK), this.pink = new oq(HK.pink, IK), this.colliders = [], this.lastMs = 0
      }
      setSources(ss) {
        this.colliders = ss;
        const ws = [],
          Gs = [];
        for (const us of ss) {
          const [ss, ns, cs] = us.focus;
          ws.push({
            x: ss,
            y: ns - 1,
            z: cs,
            h: 2,
            faces: Zq
          });
          for (let ws = 0; ws < 4; ws++) {
            if (!us.live[ws]) continue;
            const [ss, ns, cs] = ju(us.focus, ws, iG.LASER_D), [Es, , Ks] = Ku[ws], bs = Zq.filter((ss => ss[0] !== Es || ss[2] !== Ks || 0 !== ss[1]));
            Gs.push({
              x: ss,
              y: ns,
              z: cs,
              h: 1,
              faces: bs
            })
          }
        }
        this.green.setSources(ws), this.pink.setSources(Gs)
      }
      onAfterRender(ss) {
        const ws = performance.now(),
          Gs = 0 === this.lastMs ? 0 : Math.min(ws - this.lastMs, 250) / 1e3;
        if (this.lastMs = ws, 0 === this.colliders.length || !ss.particlesEnabled()) return;
        const us = ss.getCameraPosition();
        this.green.vo(ss, Gs, us), this.pink.vo(ss, Gs, us)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Pq = 1.04,
      xq = bq([1, 120 / 255, 220 / 255]),
      qq = bq([1, .25, .25], .35);
    class kq {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Uq
      }
      onAfterRender(ss) {
        this.store.version() !== this.builtVersion && this.rebuild(ss);
        const ws = performance.now();
        for (const Gs of this.beams) {
          const us = 1 + .35 * Math.sin(ws / 700 * Math.PI * 2 + Gs.phase);
          ss.setGameMesh(Gs.mesh, {
            scale: [Gs.alongX ? 1 : us, us, Gs.alongX ? us : 1]
          })
        }
        this.glow.onAfterRender(ss)
      }
      dispose(ss) {
        this.clear(ss), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ss) {
        this.clear(ss), this.builtVersion = this.store.version();
        const ws = [];
        for (const {
            entry: Gs
          }
          of this.store.colliders()) Gs.on && Gs.live.some(Boolean) && (this.addBeams(ss, Gs), ws.push(Gs)), Gs.blockers.length > 0 && this.addMarkers(ss, Gs);
        this.glow.setSources(ws)
      }
      addBeams(ss, ws) {
        const [Gs, us, ns] = ws.focus, cs = zK - .25, Es = (.25 + zK) / 2;
        for (let Ks = 0; Ks < 4; Ks++) {
          if (!ws.live[Ks]) continue;
          const [bs, , os] = Ku[Ks], Zs = 0 !== bs, Us = {
            positions: [],
            indices: []
          };
          jq(Us, 0, 0, 0, Zs ? cs : .2, .2, Zs ? .2 : cs);
          const Ps = [Gs + .5 + bs * Es, us + .5, ns + .5 + os * Es],
            xs = ss.createGameMesh(Us, xq, Ps);
          this.meshes.push(xs), this.beams.push({
            mesh: xs,
            alongX: Zs,
            phase: Ks * Math.PI / 2
          })
        }
      }
      addMarkers(ss, ws) {
        const Gs = ws.blockers[0],
          us = {
            positions: [],
            indices: []
          };
        for (const [ns, cs, Es] of ws.blockers) jq(us, ns - Gs[0] + .5, cs - Gs[1] + .5, Es - Gs[2] + .5, Pq, Pq, Pq);
        this.meshes.push(ss.createGameMesh(us, qq, Gs))
      }
      clear(ss) {
        for (const ws of this.meshes) ss.disposeGameMesh(ws);
        this.meshes = [], this.beams = []
      }
    }
    const Qq = [.56, .83, 1],
      Mq = [1, .73, .08],
      lq = [1, .25, .25],
      Cq = [.85, .85, .85],
      mq = [.3, .45, .6];

    function gq(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Es = ns / 2,
        Ks = ns + cs;
      for (const bs of [-Es, Es])
        for (const ns of [-Es, Es]) jq(ss, ws, Gs + bs, us + ns, Ks, cs, cs), jq(ss, ws + bs, Gs, us + ns, cs, Ks, cs), jq(ss, ws + bs, Gs + ns, us, cs, cs, Ks)
    }

    function rq(ss) {
      return ws => ss.isBlockInLoadedChunk(ws[0], ws[1], ws[2]) && 0 === ss.getBlockId(ws[0], ws[1], ws[2])
    }

    function Dq(ss) {
      return ss.map((ss => {
        let {
          free: ws,
          blocked: Gs,
          gaps: us,
          supports: ns
        } = ss;
        return `${ws.join(";")}|${Gs.join(";")}|${us.join(";")}|${ns.join(";")}`
      })).join("/")
    }

    function yq(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const cs = ws[0],
        Es = {
          positions: [],
          indices: []
        };
      for (const [Ks, bs, os] of ws) gq(Es, Ks - cs[0] + .5, bs - cs[1] + .5, os - cs[2] + .5, us, ns);
      return ss.createGameMesh(Es, Gs, cs)
    }
    class Fq {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, ws, Gs) {
        var us;
        const ns = null === (us = ss.Lcs(ws)) || void 0 === us ? void 0 : us.name;
        if (ns !== wu && ns !== su) return void("" !== this.shownKey && this.show(ss, "", []));
        const cs = performance.now();
        if (cs - this.lastCheckMs >= 200 && (this.lastCheckMs = cs, ns === wu ? this.check(ss, Gs) : this.preview(ss, Gs)), this.pulses.length > 0) {
          const ws = 1 + .12 * Math.sin(cs / 1e3 * 1.25 * Math.PI * 2),
            Gs = [ws, ws, ws];
          for (const us of this.pulses) ss.setGameMesh(us, {
            scale: Gs
          })
        }
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      check(ss, ws) {
        const Gs = rq(ss),
          us = [];
        for (const {
            entry: cs
          }
          of this.store.colliders()) {
          cs.focus.every(((ss, Gs) => Math.abs(ss + .5 - ws[Gs]) <= iG.GHOST_REACH)) && us.push(FK(cs, Gs))
        }
        const ns = Dq(us);
        ns !== this.shownKey && this.show(ss, ns, us)
      }
      preview(ss, ws) {
        const Gs = ss.getTargetedBlock(),
          us = Gs ? [Gs.hq[0], Gs.hq[1], Gs.hq[2]] : null,
          ns = null !== us && us.every(((ss, Gs) => Math.abs(ss + .5 - ws[Gs]) <= 8)),
          cs = this.store.site(),
          Es = ns && cs ? function(ss, ws, Gs) {
            const us = Ju(ss);
            if (!us.every(ws)) return null;
            const ns = Zu(ss, Gs);
            return {
              column: us,
              spots: FK({
                focus: us[1],
                lasers: [!1, !1, !1, !1],
                open: ns,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ws),
              fits: ns.filter(Boolean).length >= iG.MIN_SPOTS
            }
          }(us, rq(ss), cs) : null,
          Ks = Es ? [Es.spots] : [],
          bs = Es ? `preview ${us.join(",")}|${Es.fits}|${Dq(Ks)}` : "";
        var os, Zs;
        bs !== this.shownKey && this.show(ss, bs, Ks, null !== (os = null === Es || void 0 === Es ? void 0 : Es.column) && void 0 !== os ? os : [], null === (Zs = null === Es || void 0 === Es ? void 0 : Es.fits) || void 0 === Zs || Zs)
      }
      show(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          ns = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ss), this.shownKey = ws, us.length > 0 && this.meshes.push(yq(ss, us, bq(ns ? Cq : lq)));
        for (const {
            free: cs,
            blocked: Es,
            gaps: Ks,
            supports: bs
          }
          of Gs) {
          for (const [ws, Gs, us] of cs) {
            const ns = {
              positions: [],
              indices: []
            };
            gq(ns, 0, 0, 0);
            const cs = ss.createGameMesh(ns, bq(Qq), [ws + .5, Gs + .5, us + .5]);
            this.meshes.push(cs), this.pulses.push(cs)
          }
          Es.length > 0 && this.meshes.push(yq(ss, Es, bq(Mq))), Ks.length > 0 && this.meshes.push(yq(ss, Ks, bq(lq), 1.06, .07)), bs.length > 0 && this.meshes.push(yq(ss, bs, bq(mq)))
        }
      }
      clear(ss) {
        for (const ws of this.meshes) ss.disposeGameMesh(ws);
        this.meshes = [], this.pulses = []
      }
    }
    class zq {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ss) {
        if (!ss.baf2TermOpen) return !1;
        ss.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ws, Gs] of ss.baf2TermItems) Gs > 0 ? this.stored.set(ws, Gs) : this.stored.delete(ws);
        if (ss.baf2TermHeld && (this.held = new Map(ss.baf2TermHeld)), this.pending = this.pending.filter((ws => ws.seq > ss.baf2TermAcked)), this.silos = ss.baf2TermSilos, this.readOnly = ss.baf2TermReadOnly, this.pocket = !0 === ss.baf2TermPocket, ss.baf2TermReset) this.resort();
        else {
          const ss = new Set(this.order);
          for (const ws of this.stored.keys()) ss.has(ws) || this.order.push(ws)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ss, ws) => this.amount(ws) - this.amount(ss) || ss.localeCompare(ws))), this.changed()
      }
      take(ss, ws) {
        const Gs = bw(ss, this.amount(ws));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ws,
          amount: Gs,
          put: !1
        }), this.recents = [ws, ...this.recents.filter((ss => ss !== ws))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: ws
        }
      }
      put(ss, ws) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ws,
          amount: bw(ss, this.heldAmount(ws)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: ws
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
        var ws;
        let Gs = null !== (ws = this.stored.get(ss)) && void 0 !== ws ? ws : 0;
        for (const us of this.pending) us.item === ss && (Gs += us.put ? us.amount : -us.amount);
        return Math.max(0, Gs)
      }
      heldAmount(ss) {
        var ws;
        let Gs = null !== (ws = this.held.get(ss)) && void 0 !== ws ? ws : 0;
        for (const us of this.pending) us.put && us.item === ss && (Gs -= us.amount);
        return Math.max(0, Gs)
      }
      heldItems() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ws => ws === ss || this.heldAmount(ws) > 0))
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
    var Oq = Gs(42388);
    const Iq = {
      isBlock: ss => void 0 !== Os.i[ss],
      harvestType: ss => {
        var ws;
        return null === (ws = Os.i[ss]) || void 0 === ws ? void 0 : ws.harvestType
      },
      harvestLevel: ss => {
        var ws;
        return null === (ws = Os.i[ss]) || void 0 === ws ? void 0 : ws.harvestLevel
      },
      dropsNothing: ss => {
        var ws;
        return null === (null === (ws = Os.i[ss]) || void 0 === ws ? void 0 : ws.drops)
      },
      displayName: ss => {
        var ws;
        return null === (ws = eE.m[ss]) || void 0 === ws ? void 0 : ws.displayName
      },
      description: ss => {
        var ws;
        return null === (ws = eE.m[ss]) || void 0 === ws ? void 0 : ws.description
      },
      harvests: ss => {
        var ws;
        return null === (ws = eE.m[ss]) || void 0 === ws ? void 0 : ws.harvests
      },
      level: ss => {
        var ws;
        return null === (ws = eE.m[ss]) || void 0 === ws ? void 0 : ws.level
      }
    };

    function eq(ss, ws, Gs) {
      return function(ss, ws, Gs, us) {
        var ns, cs;
        const Es = ws.split("|")[0],
          Ks = ss.isBlock(ws) ? ws : ss.isBlock(Es) ? Es : null;
        if (null === Ks || "rock" !== ss.harvestType(Ks) || ss.dropsNothing(Ks) && !zu.has(Es)) return null;
        const bs = Gs && "rock" === ss.harvests(Gs) ? null !== (ns = ss.level(Gs)) && void 0 !== ns ? ns : 0 : null,
          os = null !== (cs = null !== us && void 0 !== us ? us : ss.harvestLevel(Ks)) && void 0 !== cs ? cs : 0;
        return (null !== bs ? os <= bs : 0 === ss.harvestLevel(Ks)) ? null : Mu(ss, os)
      }(Iq, ss, ws, Gs)
    }

    function Bq(ss, ws) {
      return function(ss, ws, Gs) {
        if (ws === Qu[0]) return [(0, vs.re)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, vs.L.whiteUiText)];
        const us = Gs.split("|")[0],
          ns = ss.isBlock(us) ? ss.displayName(us) : void 0,
          cs = "string" === typeof ns ? ns : ns && "translationKey" in ns ? `$t(${ns.translationKey})` : us;
        return [(0, vs.re)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: cs
          }
        }, vs.L.whiteUiText), (0, vs.re)({
          translationKey: `item:${(0,vs.Oe)(ws)}`
        }, vs.L.yellowUiText)]
      }(Iq, ss, ws)
    }
    const Hq = "buildAFactory2Game:";
    const Tq = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function hq(ss) {
      return ss.endsWith(" Ore")
    }
    const Sq = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      tq = [],
      Rq = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Sq,
        plan: null,
        atomic: tq
      },
      Wq = "buildAFactory2Game:",
      Vq = new Set(["Splitter", "Sorting Gate"]),
      Lq = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class pq {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ss, this.planAt = ws, this.tierOf = Gs, this.fb = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Rq, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ss, ws, Gs) {
        var us, ns, cs;
        let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ks = null !== (us = null === (ns = ss.Lcs(ws)) || void 0 === ns ? void 0 : ns.name) && void 0 !== us ? us : null,
          bs = ss.isPlayerCrouching(ws),
          os = 0 === Gs ? null : this.resolve(ss, Gs),
          Zs = null !== os && null !== Es && Vq.has(os.rootName) && function(ss, ws) {
            return Lq.some((Gs => {
              let [us, ns] = Gs;
              const cs = ss.getBlockId(ws[0] + us, ws[1], ws[2] + ns);
              return 0 !== cs && "Express Belt" === ss.getMetaInfo(cs).rootName
            }))
          }(ss, Es),
          Us = this.updatePlan(0 === Gs ? null : Es),
          Ps = this.tierOf(),
          xs = null === Es ? null : (0, Oq.f)(Gs),
          qs = null !== xs && null !== Es && (0, Oq.i)(function(ss) {
            return (ws, Gs, us) => ss.getBlockId(ws, Gs, us)
          }(ss), Es[0], Es[1], Es[2], xs),
          ks = this.readAfloat(ss, Gs, Es);
        if (Gs === this.fb && qs === this.missesMaker && ks === this.afloat && Ks === this.held && bs === this.crouching && Zs === this.express && Ps === this.tier && !Us && (!this.targetsLive || !this.liveMoved(Es))) return;
        this.fb = Gs, this.missesMaker = qs, this.afloat = ks, this.held = Ks, this.crouching = bs, this.express = Zs;
        const Qs = Zs && os ? function(ss) {
          if (null === ss.info) return null;
          return ss.express ??= {
            ...ss.info,
            detail: `${Wq}lookKeepsUpExpress`,
            detailItem: null
          }, ss.express
        }(os) : null !== os && qs && null !== xs ? this.besideMaker(os, Gs, xs) : null !== os && ks ? this.hanging(os) : null !== (cs = null === os || void 0 === os ? void 0 : os.info) && void 0 !== cs ? cs : null;
        this.tier = Ps;
        const Ms = os && Qs ? function(ss, ws) {
          var Gs, us;
          const ns = Os.i[ss];
          if (!ss.endsWith(" Ore") || "rock" !== (null === ns || void 0 === ns ? void 0 : ns.harvestType) || 0 === ns.harvestLevel) return null;
          const cs = null !== (Gs = ns.harvestLevel) && void 0 !== Gs ? Gs : 0,
            Es = ws ? eE.m[ws] : void 0;
          if ("rock" === (null === Es || void 0 === Es ? void 0 : Es.harvests) && (null !== (us = Es.level) && void 0 !== us ? us : 0) >= cs) return null;
          const Ks = (bs = cs, Mu(Iq, bs));
          var bs;
          if (null === Ks) return null;
          const os = (0, vn.d)(Ks),
            Zs = /^[AEIOU]/.test(Ks) ? "An" : "";
          if ("rock" === (null === Es || void 0 === Es ? void 0 : Es.harvests) && ws) return {
            key: `${Wq}lookToolTooWeak${Zs}`,
            held: (0, vn.d)(ws),
            needed: os
          };
          return {
            key: Ks === Qu[0] ? `${Wq}lookNeedAnyPickaxe` : `${Wq}lookNeedPickaxe${Zs}`,
            held: null,
            needed: os
          }
        }(os.rootName, Ks) : null;
        this.targetsLive = !0 === (null === os || void 0 === os ? void 0 : os.live) && null !== Es;
        let ls = null;
        this.targetsLive && os && Es && this.live && (this.livePos[0] = Es[0], this.livePos[1] = Es[1], this.livePos[2] = Es[2], this.liveVersion = this.live.version(), ls = this.live.line(os.rootName, Es));
        const Cs = null === Qs ? Sq : function(ss, ws, Gs) {
            const us = function(ss, ws, Gs) {
              const us = DG(ss);
              if (null === us) return null;
              const ns = `${Hq}lookPortMode_${us}`,
                cs = eu(ws);
              if (cs && Gs) return {
                mode: null,
                detail: ns,
                next: `${Hq}lookWrenchPickUp`,
                nextState: null
              };
              const Es = yG(ss),
                Ks = null === Es ? null : DG(Es);
              return null === Ks ? {
                mode: null,
                detail: ns,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: ns,
                next: cs ? `${Hq}lookWrenchNext` : `${Hq}lookPortWrench`,
                nextState: `${Hq}lookPortState_${Ks}`
              }
            }(ss, ws, Gs);
            if (null !== us) return us;
            const ns = au(ss, ws, Gs);
            return null === ns.mode && null === ns.next ? Sq : ns
          }(ss.blockIdToBlockName(Gs), Ks, bs),
          ms = this.plan,
          gs = os && Qs ? this.rowsOf(os.rootName, Ps) : tq,
          rs = this.snapshot;
        if (!(null === Qs ? !rs.visible : rs.visible && Qs === rs.info && (Ds = Ms, ys = rs.tool, Ds === ys || null !== Ds && null !== ys && Ds.key === ys.key && Ds.held === ys.held && Ds.needed === ys.needed) && function(ss, ws) {
            return ss === ws || null !== ss && null !== ws && ss.key === ws.key && JSON.stringify([ss.params, ss.keys]) === JSON.stringify([ws.params, ws.keys])
          }(ls, rs.live) && function(ss, ws) {
            return ss.mode === ws.mode && ss.detail === ws.detail && ss.next === ws.next && ss.nextState === ws.nextState
          }(Cs, rs.wrench) && CP(ms, rs.plan) && gs === rs.atomic)) {
          var Ds, ys;
          this.snapshot = null === Qs ? {
            ...rs,
            visible: !1
          } : {
            info: Qs,
            visible: !0,
            tool: Ms,
            live: ls,
            wrench: Cs,
            plan: ms,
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Rq, this.fb = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ss, ws, Gs) {
        if (null === Gs || 0 === ws || !Ks() || !hq(this.resolve(ss, ws).rootName)) return !1;
        const us = `${Gs[0]},${Gs[1]},${Gs[2]},${ws}`,
          ns = performance.now();
        return us === this.afloatKey && ns - this.afloatAt < vq ? this.afloat : (this.afloatKey = us, this.afloatAt = ns, function(ss, ws) {
          for (const [Gs, us, ns] of Tq) {
            const cs = ws(ss[0] + Gs, ss[1] + us, ss[2] + ns);
            if (void 0 === cs || null !== cs && !hq(cs)) return !1
          }
          return !0
        }(Gs, ((ws, Gs, us) => function(ss, ws, Gs, us) {
          if (!ss.isBlockInLoadedChunk(ws, Gs, us)) return;
          const ns = ss.getBlockId(ws, Gs, us);
          return 0 === ns ? null : ss.getMetaInfo(ns).rootName
        }(ss, ws, Gs, us))))
      }
      liveMoved(ss) {
        var ws;
        const {
          livePos: Gs
        } = this;
        return null === ss || ss[0] !== Gs[0] || ss[1] !== Gs[1] || ss[2] !== Gs[2] || (null === (ws = this.live) || void 0 === ws ? void 0 : ws.version()) !== this.liveVersion
      }
      updatePlan(ss) {
        const ws = null === ss ? "" : ss.join(","),
          Gs = performance.now();
        if (ws === this.planPos && Gs - this.planMs < 250) return !1;
        this.planPos = ws, this.planMs = Gs;
        const us = null === ss ? null : this.planAt([ss[0], ss[1], ss[2]]),
          ns = !CP(us, this.plan);
        return this.plan = us, ns
      }
      besideMaker(ss, ws, Gs) {
        let {
          info: us
        } = ss;
        if (null === us) return null;
        let ns = this.besideMakerById.get(ws);
        if (void 0 === ns) {
          const ss = "cryo" === Gs ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          ns = {
            ...us,
            detail: `${Wq}${ss}`,
            detailItem: null
          }, this.besideMakerById.set(ws, ns)
        }
        return ns
      }
      hanging(ss) {
        let {
          info: ws,
          rootName: Gs
        } = ss;
        if (null === ws) return null;
        let us = this.afloatByRoot.get(Gs);
        return void 0 === us && (us = {
          ...ws,
          detail: `${Wq}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Gs, us)), us
      }
      rowsOf(ss, ws) {
        if (null === ws) return tq;
        const Gs = `${ss}|${ws}`;
        let us = this.rowsByKey.get(Gs);
        if (void 0 === us) {
          const ns = function(ss, ws) {
            var Gs;
            if (!(ss in yw)) return [];
            const us = null !== (Gs = Fw[ss]) && void 0 !== Gs ? Gs : [],
              ns = new Map;
            for (const Es of Fc(ss, ws))
              if ((us.includes(Es) || yc(Es.output) && rc(Es.output) > Ew(ss)) && rc(Es.output) <= ws) {
                var cs;
                const ss = null !== (cs = ns.get(Es.output)) && void 0 !== cs ? cs : [];
                ss.push(Es.input), ns.set(Es.output, ss)
              } return Oc([...ns], (ss => {
              let [ws] = ss;
              return -rc(ws)
            })).map((ss => {
              let [ws, Gs] = ss;
              return {
                output: ws,
                inputs: Gs
              }
            }))
          }(ss, ws);
          us = ns.length > 0 ? ns : tq, this.rowsByKey.set(Gs, us)
        }
        return us
      }
      resolve(ss, ws) {
        const {
          rootId: Gs,
          rootName: us
        } = ss.getMetaInfo(ws), ns = (0, JG.o)(us) ? ws : Gs;
        let cs = this.byRootId.get(ns);
        const Es = Ks();
        if (void 0 === cs || cs.nuclear !== Es) {
          var bs;
          const Gs = function(ss) {
            return yu(Iq, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss)
          }(us, ss.blockIdToBlockName(ws));
          cs = {
            info: Gs,
            rootName: us,
            live: null !== Gs && !0 === (null === (bs = this.live) || void 0 === bs ? void 0 : bs.handles(us)),
            nuclear: Es
          }, this.byRootId.set(ns, cs)
        }
        return cs
      }
    }
    const vq = 500;
    const Yq = (0, us.memo)((function(ss) {
        var ws, Gs;
        let {
          store: ns
        } = ss;
        const {
          t: cs
        } = (0, xn.B)(), [Es, Ks] = (0, us.useState)((() => ns.get()));
        (0, us.useEffect)((() => (Ks(ns.get()), ns.subscribe((() => {
          Ks(ns.get())
        })))), [ns]);
        const {
          openInGameMenuName: bs,
          openEverythingMenuName: os,
          isTouchScreen: Zs
        } = (0, Jn.t)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Us,
          tool: Ps,
          live: xs,
          wrench: qs,
          atomic: ks
        } = Es, Qs = Es.visible && null === bs && null === os;
        if (null === Us) return null;
        const Ms = null !== qs.detail ? cs(qs.detail) : null !== (ws = Es.plan) && void 0 !== ws && ws.ctrl ? cs("buildAFactory2Game:lookPlanCtrl") : null !== Us.detail ? cs(Us.detail, null === Us.detailItem ? void 0 : {
          item: cs(Us.detailItem)
        }) : null;
        return (0, oc.jsxs)("div", {
          className: bn()("Baf2LookTarget", {
            Visible: Qs
          }),
          "aria-hidden": !Qs,
          children: [(0, oc.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: cs(Us.name)
          }), null !== Es.plan && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cs(Es.plan.key, {
              kind: cs(Es.plan.kindKey),
              w: String(Es.plan.w),
              h: String(Es.plan.h),
              d: String(Es.plan.d),
              count: String(Es.plan.count)
            })
          }), void 0 !== (null === (Gs = Es.plan) || void 0 === Gs ? void 0 : Gs.why) && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: cs(Es.plan.why)
          }), null !== qs.mode && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cs(qs.mode)
          }), null !== Ps ? (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: cs(Ps.key, {
              item: cs(Ps.needed),
              held: null === Ps.held ? "" : cs(Ps.held)
            })
          }) : null !== xs ? (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cs(xs.key, TK(cs, xs))
          }) : null !== Ms && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ms
          }), ks.length > 0 && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cs("buildAFactory2Game:lookAtomicRecipes", {
              list: ks.map((ss => {
                let {
                  output: ws,
                  inputs: Gs
                } = ss;
                const us = Gs.length > 1 ? ` ${cs("buildAFactory2Game:recipeMore",{count:String(Gs.length-1)})}` : "";
                return `${cs((0,vn.d)(Gs[0]))}${us} \u2192 ${cs((0,vn.d)(ws))}`
              })).join(", ")
            })
          }), null !== qs.next && (0, oc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cs(qs.next, {
              state: null === qs.nextState ? "" : cs(qs.nextState),
              use: cs(Zs ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      aq = [],
      fq = [
        [0, -1, 0]
      ];

    function Nq(ss) {
      const ws = [ss];
      for (let Gs = 1; Gs <= 4; Gs++) Gs > 1 && ws.push(`${ss}|meta|rot${Gs}`), ws.push(`${ss}|meta|rot${Gs}|Running`);
      return ws
    }

    function Xq(ss, ws) {
      return [Math.floor(ss[0] / ws), Math.floor(ss[1] / ws), Math.floor(ss[2] / ws)]
    }

    function Aq(ss, ws, Gs) {
      return `${ss},${ws},${Gs}`
    }

    function dq(ss) {
      const ws = ss.split("|")[0];
      if (!GG(ws)) return aq;
      const Gs = yw[ws];
      if (fw(Gs)) return fq;
      const us = Ax(ss);
      return Nw(Gs) ? [
        [-us[0], -us[1], -us[2]]
      ] : Zn(Gs) ? function(ss, ws) {
        const Gs = ss[0] - 2 * ws[0],
          us = ss[2] - 2 * ws[2],
          ns = [];
        for (let cs = -1; cs <= 1; cs++)
          for (let ws = -1; ws <= 1; ws++) ns.push([Gs + cs, ss[1], us + ws]);
        return ns
      }([0, 0, 0], us) : aq
    }
    const iq = [.5, .5, .5],
      sk = [.2, .8, .3],
      wk = [.45, 1, .5];
    class Gk {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ss) {
        this.indexed = !0;
        for (const ws of lw)
          for (const Gs of Nq(ws)) {
            const ws = ss.blockNameToBlockId(Gs, !0),
              us = dq(Gs);
            null !== ws && us.length > 0 && (this.offsetsList.push(us), this.offsetsIndexById[ws] = this.offsetsList.length)
          }
      }
      onAfterRender(ss, ws) {
        this.indexed || this.index(ss);
        const Gs = performance.now();
        if (Gs - this.lastCheckMs < 100) return;
        this.lastCheckMs = Gs, this.checks++;
        const us = YU.i.zo,
          [ns, cs, Es] = Xq(ws, us);
        let Ks = !1;
        const bs = [];
        let os = 0;
        for (let Zs = ns - 2; Zs <= ns + 2; Zs++)
          for (let ws = cs - 1; ws <= cs + 1; ws++)
            for (let ns = Es - 2; ns <= Es + 2; ns++) {
              const cs = os++,
                Es = Aq(Zs, ws, ns),
                Us = ss.getChunkVersion(Zs, ws, ns);
              let Ps = this.chunks.get(Es);
              null !== Us ? (Ps || (Ps = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Es, Ps)), Ps.seenAt = this.checks, Ps.checkedVersion !== Us && (Ps.checkedVersion = Us, Ks = !0), Ps.scannedVersion !== Us && Gs - Ps.scannedAt >= 500 && bs.push({
                slot: cs,
                entry: Ps,
                origin: [Zs * us, ws * us, ns * us]
              })) : (Ks ||= void 0 !== Ps, this.chunks.delete(Es))
            }
        this.scanDue(ss, bs) && (Ks = !0);
        for (const [Zs, Us] of this.chunks) Us.seenAt !== this.checks && (Ks ||= Us.machines.length > 0, this.chunks.delete(Zs));
        for (const Zs of this.chunks.values())
          for (const [ws, Gs, us] of Zs.cellChunks)(Math.abs(ws - ns) > 2 || Math.abs(Gs - cs) > 1 || Math.abs(us - Es) > 2) && this.watchCellChunk(ss, ws, Gs, us) && (Ks = !0);
        for (const [Zs, Us] of this.cellChunks) Us.seenAt !== this.checks && this.cellChunks.delete(Zs);
        Ks && this.refresh(ss)
      }
      dispose(ss) {
        this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ss, ws) {
        const Gs = Math.max(ws.findIndex((ss => {
          let {
            slot: ws
          } = ss;
          return ws >= this.scanFrom
        })), 0);
        let us = 96;
        for (let ns = 0; ns < ws.length; ns++) {
          const {
            slot: cs,
            entry: Es,
            origin: Ks
          } = ws[(Gs + ns) % ws.length];
          if (us -= this.scan(ss, Es, Ks), us <= 0) {
            this.scanFrom = cs + 1;
            break
          }
        }
        return ws.length > 0
      }
      scan(ss, ws, Gs) {
        let [us, ns, cs] = Gs;
        const Es = YU.i.zo,
          Ks = this.hits;
        Ks.length = 0;
        const bs = ss.scanBlocks(us, ns, cs, us + Es, ns + Es, cs + Es, this.offsetsIndexById, Ks),
          os = [];
        for (let Zs = 0; Zs < Ks.length; Zs += 4) os.push({
          pos: [Ks[Zs], Ks[Zs + 1], Ks[Zs + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Ks[Zs + 3]] - 1]
        });
        return ws.machines = os, ws.cellChunks = function(ss, ws) {
          const Gs = new Set,
            us = [];
          for (const {
              pos: ns,
              offsets: cs
            }
            of ss)
            for (const [ss, Es, Ks] of cs) {
              const cs = Xq([ns[0] + ss, ns[1] + Es, ns[2] + Ks], ws),
                bs = Aq(...cs);
              Gs.has(bs) || (Gs.add(bs), us.push(cs))
            }
          return us
        }(os, Es), ws.scannedVersion = ws.checkedVersion, ws.scannedAt = performance.now(), Math.max(bs, 1)
      }
      watchCellChunk(ss, ws, Gs, us) {
        const ns = Aq(ws, Gs, us),
          cs = ss.getChunkVersion(ws, Gs, us),
          Es = this.cellChunks.get(ns);
        return null === cs ? this.cellChunks.delete(ns) : (null === Es || void 0 === Es ? void 0 : Es.version) === cs ? (Es.seenAt = this.checks, !1) : (this.cellChunks.set(ns, {
          version: cs,
          seenAt: this.checks
        }), !0)
      }
      refresh(ss) {
        const ws = function(ss, ws) {
            const Gs = new Set,
              us = [];
            for (const {
                pos: ns,
                offsets: cs
              }
              of ss)
              for (const [ss, Es, Ks] of cs) {
                const cs = ns[0] + ss,
                  bs = ns[1] + Es,
                  os = ns[2] + Ks,
                  Zs = `${cs},${bs},${os}`;
                Gs.has(Zs) || (Gs.add(Zs), ws(cs, bs, os) && us.push([cs, bs, os]))
              }
            return us
          }([...this.chunks.values()].flatMap((ss => ss.machines)), ((ws, Gs, us) => ss.isBlockInLoadedChunk(ws, Gs, us) && 0 === ss.getBlockId(ws, Gs, us))),
          Gs = ws.join(";");
        Gs !== this.shownKey && (this.shownKey = Gs, this.clearMeshes(ss), ws.length > 0 && (this.meshes = [this.build(ss, ws, !1), this.build(ss, ws, !0)]))
      }
      build(ss, ws, Gs) {
        const us = ws[0],
          ns = [],
          cs = [];
        for (const [Es, Ks, bs] of ws)(0, aU.c)(ns, cs, [Es - us[0] + .5, Ks - us[1] + .5, bs - us[2] + .5], iq, Gs);
        return ss.createGameMesh({
          positions: ns,
          indices: cs
        }, {
          rgb: Gs ? wk : sk,
          alpha: .4
        }, us)
      }
      clearMeshes(ss) {
        for (const ws of this.meshes) ss.disposeGameMesh(ws);
        this.meshes = []
      }
    }
    const uk = 1 / .6,
      nk = 200,
      ck = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Ek = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Jk = 2 * Math.PI / 3;
    class Kk {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ck;
        this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = nk, this.lastMs = 0
      }
      static blade() {
        return new Kk(Ek)
      }
      Ek(ss, ws) {
        const Gs = Math.min(ws.arcStruck, ws.arcPoints.length);
        this.draw(ss, [ws.arcFrom, ...ws.arcPoints], ws.arcPoints.slice(0, Gs))
      }
      onBlade(ss, ws) {
        const [Gs, us, ns] = ws.bladeCentre, [cs, Es] = ws.bladeFacing, Ks = Gs - 1.5 * cs, bs = ns - 1.5 * Es, os = Math.atan2(Es, cs), Zs = [];
        for (let Us = 0; Us <= 8; Us++) {
          const ss = os - Jk / 2 + Jk * Us / 8;
          Zs.push([Ks + 2.5 * Math.cos(ss), us, bs + 2.5 * Math.sin(ss)])
        }
        this.draw(ss, Zs, ws.bladeStruck)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
      draw(ss, ws, Gs) {
        if (!ss.particlesEnabled() || ws.length < 2) return;
        const us = performance.now();
        this.budget = Math.min(nk, this.budget + (us - this.lastMs) / 1e3 * nk), this.lastMs = us;
        const ns = [];
        let cs = 0,
          Es = ws[0];
        for (const Ms of ws.slice(1)) {
          const ss = Math.min(48, Math.round(Math.hypot(Ms[0] - Es[0], Ms[1] - Es[1], Ms[2] - Es[2]) * this.style.perBlock));
          ns.push([Es, Ms, ss]), cs += ss, Es = Ms
        }
        const Ks = Gs.length;
        cs += 10 * Ks;
        const bs = cs > this.budget ? this.budget / cs : 1;
        if (0 === cs || bs * cs < 1) return;
        const os = ws[0],
          [Zs, Us, Ps] = os,
          xs = this.points;
        let qs = 0;
        const ks = (ss, ws, Gs, us) => {
          const ns = 4 * qs;
          xs[ns] = ss - Zs, xs[ns + 1] = ws - Us, xs[ns + 2] = Gs - Ps, xs[ns + 3] = us, qs++
        };
        ns.forEach(((ss, ws) => {
          let [Gs, us, ns] = ss;
          const cs = Math.min(Math.floor(ns * bs), nk - qs),
            Es = Math.hypot(us[0] - Gs[0], us[1] - Gs[1], us[2] - Gs[2]),
            Ks = 0 === ws && Es > 0 ? Math.min(.5, .1 * Es) / Es : 0;
          for (let bs = 0; bs < cs; bs++) {
            const ss = Ks + (bs + .5) / cs * (1 - Ks);
            ks(Gs[0] + (us[0] - Gs[0]) * ss, Gs[1] + (us[1] - Gs[1]) * ss, Gs[2] + (us[2] - Gs[2]) * ss, .15)
          }
        }));
        const Qs = Math.floor(10 * bs);
        for (let Ms = 0; Ms < Ks; Ms++) {
          const [ss, ws, us] = Gs[Ms];
          for (let Gs = 0; Gs < Qs && qs < nk; Gs++) ks(ss, ws, us, 2.5)
        }
        this.budget -= qs, this.particles ??= ss.createParticles(function(ss) {
          const [ws, Gs] = ss.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ss.life[0] / uk,
            maxLifeTime: ss.life[1] / uk,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ws[0], ws[1], ws[2], 1],
              maxColor: [Gs[0], Gs[1], Gs[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ws[0], ws[1], ws[2], 0],
              maxColor: [Gs[0], Gs[1], Gs[2], 0]
            }],
            blendMode: xJ.e.Add
          }
        }(this.style), {
          pos: os
        }), this.particles.emitPoints(os, xs, qs)
      }
    }
    const jk = new Set(["Sky Spring"]);

    function bk(ss, ws, Gs) {
      const us = ss.split("|")[0];
      return "Air" !== ws || Gs || ! function(ss) {
        const ws = ss.split("|")[0];
        return void 0 !== iw[ws] || jk.has(ws)
      }(us) ? null : ss
    }
    class Zk {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ss) {
        const ws = ss - this.lastTapAt >= 300;
        return this.lastTapAt = ss, ws
      }
    }
    class Uk {
      constructor() {
        this.presses = new Zk, this.predicted = null
      }
      tap(ss, ws) {
        const Gs = this.presses.isNewPress(ws);
        return Gs && (this.predicted = {
          station: ss,
          at: ws
        }), Gs
      }
      consumeServerOpen(ss, ws) {
        const Gs = this.predicted;
        return !(null === Gs || Gs.station !== ss || ws - Gs.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Pk {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ss, ws) {
        return ss && (this.thrustAt = ws), ws - this.thrustAt < 200
      }
    }
    const xk = [.1, .05, .1],
      qk = {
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
        blendMode: xJ.e.OneOne
      };
    class kk {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Pk, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Ek(ss, ws) {
        for (const [Gs, us] of ws.baf2JetFlames) ss.isLocalPlayer(Gs) || (us ? this.lit.add(Gs) : this.lit.delete(Gs))
      }
      onAfterRender(ss, ws) {
        const Gs = performance.now(),
          us = this.hold.lit(this.selfThrusting(ss, ws), Gs);
        for (const [ns, cs] of this.flames)(ns === ws ? us : this.lit.has(ns)) || this.setEmitting(cs, !1), ns === ws || ss.getPositionView(ns) ? !cs.emitting && Gs - cs.offAt >= 1300 && (cs.particles.stop(), this.flames.delete(ns)) : (cs.particles.dispose(), this.flames.delete(ns), this.lit.delete(ns));
        us && this.draw(ss, ws, ws);
        for (const ns of this.lit) this.draw(ss, ws, ns)
      }
      dispose() {
        for (const ss of this.flames.values()) ss.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ss, ws) {
        var Gs;
        const us = ss.getLocalPlayerMovement();
        return !!us && (null !== (ns = {
          option: null !== (Gs = ss.getClientOption(ws, "jumpHoldThrust")) && void 0 !== Gs ? Gs : null,
          jumping: us.jumpHeld,
          onGround: us.onGround,
          alive: ss.isAlive(ws)
        }).option && ns.option.maxUpSpeed >= 0 && ns.jumping && !ns.onGround && ns.alive);
        var ns
      }
      draw(ss, ws, Gs) {
        var us, ns;
        const cs = this.pos;
        if (!ss.readDrawnPosition(Gs, cs)) return;
        const Es = ss.readDrawnPosition(ws, this.camera) ? this.camera : cs;
        if (!((cs[0] - Es[0]) ** 2 + (cs[1] - Es[1]) ** 2 + (cs[2] - Es[2]) ** 2 < 1600) || !ss.particlesEnabled()) {
          const ss = this.flames.get(Gs);
          return void(ss && this.setEmitting(ss, !1))
        }
        const Ks = null !== (us = this.flames.get(Gs)) && void 0 !== us ? us : this.create(ss, Gs, cs),
          bs = null !== (ns = ss.getDrawnHeading(Gs)) && void 0 !== ns ? ns : 0,
          os = this.at;
        os[0] = cs[0] - .35 * Math.sin(bs), os[1] = cs[1] + 1.05, os[2] = cs[2] - .35 * Math.cos(bs), Ks.particles.moveTo(os), this.setEmitting(Ks, !0)
      }
      setEmitting(ss, ws) {
        ss.emitting !== ws && (ss.emitting = ws, ws || (ss.offAt = performance.now()), ss.particles.setEmitRate(ws ? 60 : 0))
      }
      create(ss, ws, Gs) {
        const us = {
          particles: ss.createParticles(qk, {
            pos: Gs,
            half: xk
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ws, us), us
      }
    }

    function Qk(ss) {
      return "Reactor Frame" === XG("reactor", ss)
    }

    function Mk(ss) {
      return IG("reactor", ss) && !Qk(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
    }
    const lk = "baf2Goal";
    class Ck {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [mn.j.subscribe("setDirectionArrow", (ss => {
          let {
            id: ws,
            position: Gs
          } = ss;
          ws === lk && (this.goal = Gs, this.checkedAt = -1 / 0)
        })), mn.j.subscribe("clearDirectionArrow", (ss => {
          let {
            id: ws
          } = ss;
          null !== ws && ws !== lk || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ss of this.subs) mn.j.unsubscribe(ss)
      }
      sideOf(ss, ws, Gs, us) {
        const ns = this.goal;
        if (!ns) return 0;
        Gs - this.checkedAt > 1e3 && (this.checkedAt = Gs, this.open = function(ss, ws) {
          const [Gs, us, ns] = ss.map(Math.floor);
          if (!Mk(ws(Gs, us, ns))) return null;
          for (const [cs, Es] of [
              [1, 0],
              [0, 1]
            ]) {
            const ss = ws(Gs + cs, us, ns + Es),
              Ks = ws(Gs - cs, us, ns - Es);
            if (Qk(Ks) && Mk(ss)) return [cs, 0, Es];
            if (Qk(ss) && Mk(Ks)) return [0 - cs, 0, 0 - Es]
          }
          return null
        }(ns, ((ws, Gs, us) => ss.blockIdToBlockName(ss.getBlockId(ws, Gs, us)))));
        const cs = this.open;
        if (!cs) return 0;
        const Es = us(ns);
        if (Math.abs(Es.x - ws.x) > .05 || Math.abs(Es.y - ws.y) > .05) return 0;
        const Ks = us([ns[0] + cs[0], ns[1], ns[2] + cs[2]]).x - Es.x;
        return Math.abs(Ks) < .3 ? 0 : Ks > 0 ? 1 : -1
      }
    }
    class mk {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Ck, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.SP = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.ZC = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ss => {
          for (const ws of ss) ws.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ws.target, ws.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.SP || this.clear()
        }, window.addEventListener("resize", this.ZC)
      }
      onAfterRender(ss, ws) {
        var Gs;
        this.api = ss, this.project = null !== (Gs = null === ws || void 0 === ws ? void 0 : ws.projectWorldPosToScreenPos) && void 0 !== Gs ? Gs : null, this.queued || this.SP || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.SP = !0;
        for (const ss of this.moved.keys()) ss.style.transform = "";
        this.moved.clear();
        for (const ss of this.sideLabels.keys()) ss.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.ZC)
      }
      clear() {
        for (const cs of this.moved.keys()) cs.isConnected || this.moved.delete(cs);
        for (const cs of this.sideLabels.keys()) cs.isConnected || this.sideLabels.delete(cs);
        if (0 === this.arrows.length) return;
        const ss = performance.now(),
          ws = ss - this.refreshedAt > 1e3;
        ws && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Gs = this.trackerBox(),
          us = this.barsBox(),
          ns = this.toastBox(ws);
        (Gs || us || ns) && ws && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let cs = 0; cs < this.arrows.length; cs++) {
          const ws = this.arrows[cs];
          this.labelOffsets.set(ws, this.runLabelAside(ws, ss));
          const Es = (Gs ? this.shiftLeftOf(ws, Gs) : 0) || this.shiftOnScreen(ws),
            Ks = Math.min(us ? this.liftAbove(ws, us, Es) : 0, ns ? this.liftAbove(ws, ns, Es) : 0),
            bs = this.moved.get(ws);
          if (0 !== Es || 0 !== Ks) {
            const ss = 0 === Ks ? `translateX(${Es}px)` : `translate(${Es}px, ${Ks}px)`;
            bs !== ss && (ws.style.transform = ss, this.moved.set(ws, ss))
          } else void 0 !== bs && (ws.style.transform = "", this.moved.delete(ws))
        }
      }
      trackerBox() {
        var ss, ws;
        const Gs = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (ws = this.trackers[0]) && void 0 !== ws ? ws : null;
        if (Gs !== this.tracker && this.watch(Gs), this.boxStale && Gs) {
          var us, ns, cs;
          this.boxStale = !1;
          const ss = Gs.closest(".NoRoom") ? null : Gs.getBoundingClientRect(),
            ws = ss && ss.width > 0 ? null === (us = this.hud) || void 0 === us ? void 0 : us.getBoundingClientRect() : void 0,
            Es = ss && ws ? Math.max(ss.top, ws.top) : null !== (ns = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== ns ? ns : 0,
            Ks = ss && ws ? Math.min(ss.bottom, ws.bottom) : null !== (cs = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== cs ? cs : 0;
          this.box = ss && ss.width > 0 && Ks > Es ? {
            left: ss.left,
            top: Es,
            right: ss.right,
            bottom: Ks
          } : null
        }
        return Gs ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ss;
          this.barsStale = !1;
          const ws = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
          this.bars = ws && ws.width > 0 && ws.height > 0 ? {
            left: ws.left,
            top: ws.top,
            right: ws.right,
            bottom: ws.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ss) {
        var ws;
        const Gs = null !== (ws = this.toasts[0]) && void 0 !== ws ? ws : null;
        if (Gs !== this.toastEl || ss && Gs) {
          this.toastEl = Gs;
          const ss = null === Gs || void 0 === Gs ? void 0 : Gs.getBoundingClientRect();
          this.toast = ss && ss.width > 0 && ss.height > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ss, ws, Gs) {
        var us;
        const ns = this.anchorOf(ss);
        if (!ns) return 0;
        const cs = ns.x + Gs + (null !== (us = this.labelOffsets.get(ss)) && void 0 !== us ? us : 0),
          {
            halfWidth: Es,
            labelled: Ks
          } = this.extentOf(ss),
          bs = ns.y + this.em * (Ks ? 6.2 : 3);
        return bs < ws.top - 6 || cs + Es < ws.left - 6 || cs - Es > ws.right + 6 ? 0 : ws.top - 6 - bs
      }
      watch(ss) {
        var ws, Gs;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ws = this.hud) || void 0 === ws || ws.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.closest(".Baf2QuestHud")) && void 0 !== Gs ? Gs : null, this.box = null, this.boxStale = !0, ss && this.sizes.observe(ss), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ss, ws) {
        var Gs;
        const us = this.anchorOf(ss);
        if (!us) return 0;
        const {
          y: ns
        } = us, cs = us.x + (null !== (Gs = this.labelOffsets.get(ss)) && void 0 !== Gs ? Gs : 0), Es = this.em, {
          halfWidth: Ks,
          labelled: bs
        } = this.extentOf(ss), os = ns - Es, Zs = cs + Ks;
        return ns + Es * (bs ? 6.2 : 3) < ws.top || os > ws.bottom || Zs < ws.left - 6 || cs - Ks > ws.right ? 0 : Math.max(ws.left - 6 - Zs, 6 - (cs - Ks))
      }
      shiftOnScreen(ss) {
        var ws;
        const Gs = this.anchorOf(ss);
        if (!Gs) return 0;
        const {
          halfWidth: us
        } = this.extentOf(ss), ns = Gs.x + (null !== (ws = this.labelOffsets.get(ss)) && void 0 !== ws ? ws : 0), cs = ns + us - (this.innerWidth - 6);
        return cs > 0 ? -cs : Math.max(0, 6 - (ns - us))
      }
      runLabelAside(ss, ws) {
        var Gs;
        let us = null;
        for (let Es = 0; Es < ss.children.length; Es++) ss.children[Es].classList.contains("DirectionArrowLabel") && (us = ss.children[Es]);
        if (!us) return 0;
        const ns = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
          cs = (ns && this.api ? this.side.sideOf(this.api, {
            x: ns.x / this.innerWidth * 100,
            y: ns.y / this.innerHeight * 100
          }, ws, this.project) : 0) * this.halfWidthOf(us);
        return cs !== (null !== (Gs = this.sideLabels.get(us)) && void 0 !== Gs ? Gs : 0) && (us.style.transform = 0 === cs ? "" : `translateX(-50%) translateX(${cs}px)`, 0 === cs ? this.sideLabels.delete(us) : this.sideLabels.set(us, cs)), cs
      }
      extentOf(ss) {
        let ws = this.em,
          Gs = !1;
        for (let us = 0; us < ss.children.length; us++) {
          const ns = ss.children[us],
            cs = ns.classList.contains("DirectionArrowLabel");
          Gs ||= cs, (cs || ns.classList.contains("DirectionArrowDistance")) && (ws = Math.max(ws, this.halfWidthOf(ns)))
        }
        return {
          halfWidth: ws,
          labelled: Gs
        }
      }
      halfWidthOf(ss) {
        let ws = this.halfWidths.get(ss);
        return void 0 === ws && (ws = ss.offsetWidth / 2, this.halfWidths.set(ss, ws), this.sizes.observe(ss), this.labels.add(ss)), ws
      }
      forgetGoneLabels() {
        for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
      }
      anchorOf(ss) {
        const ws = ss.style.translate,
          Gs = this.anchors.get(ss);
        if (Gs && Gs.translate === ws && Gs.innerWidth === this.innerWidth && Gs.innerHeight === this.innerHeight) return Gs;
        const us = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ws);
        if (!us) return null;
        const ns = {
          translate: ws,
          x: parseFloat(us[1]) / 100 * this.innerWidth,
          y: parseFloat(us[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ss, ns), ns
      }
    }
    const gk = "Baf2ArrowText";

    function rk(ss, ws) {
      const Gs = ss.rows.find((ss => ss.current));
      return es(ss.tutorial) && null !== Gs && void 0 !== Gs && Gs.item && Hn(Gs) && Fs(Gs.item).includes(ws) ? Gs.item : null
    }
    const Dk = new class {
      constructor(ss) {
        this.select = ss, this.picks = new Map
      }
      open(ss, ws, Gs) {
        const us = rk(ws, ss);
        null !== us && this.IU(ss, us, Gs)
      }
      follow(ss, ws) {
        if (Ks())
          for (const [Gs, {
              item: us,
              had: ns
            }] of this.picks) {
            const cs = rk(ss, Gs);
            cs !== us && (null !== cs && ws(us) > ns ? this.IU(Gs, cs, ws) : this.picks.delete(Gs))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      IU(ss, ws, Gs) {
        this.picks.set(ss, {
          item: ws,
          had: Gs(ws)
        }), this.select(ss, ws)
      }
    }(gn.s);

    function yk(ss) {
      return ws => {
        let Gs = 0;
        for (const us of ss.getInventoryItems())(null === us || void 0 === us ? void 0 : us.name) === ws && (Gs += null === us.amount ? 1 : Math.max(us.amount, 0));
        return Gs
      }
    }

    function Fk(ss, ws, Gs, us) {
      ss.getClientOption(ws, "canCraft") && "inventory" !== Jn.e.get("openInGameMenuName") && (Dk.open(Gs, us.get(), yk(ss)), mn.j.bo("toggleMenu", `inventory|${Gs}`))
    }
    let zk = null,
      Ok = !1;

    function Ik(ss) {
      const ws = (0, bc.e)();
      ss === zk && ws === Ok || (zk = ss, Ok = ws, (0, gn.v)(function(ss, ws) {
        const Gs = new Map;
        for (let us = ss + 1; us <= ns.length; us++) {
          const ns = Ic(us, ss, ws);
          if (ns)
            for (const ws of Ms(us).unlocks) Gs.set(ws, {
              ...ns,
              stepsAway: us - ss
            })
        }
        return Gs
      }(ss, ws)))
    }

    function ek() {
      return (0, gn.y)(Oc(Object.keys(ys), rc)), () => {
        (0, gn.y)([])
      }
    }

    function Bk(ss, ws, Gs) {
      var us, ns;
      const cs = ss.getTargetedBlock();
      if (!cs || ! function(ss, ws, Gs) {
          if ("Chest" !== ws) return !1;
          const us = ss.split("|")[0];
          if (!GG(us) || 0 === yw[us].outputSlots.length) return !1;
          const ns = Ax(ss);
          return Gs[0] === ns[0] && Gs[1] === ns[1] && Gs[2] === ns[2]
        }(Gs, null === (us = ss.Lcs(ws)) || void 0 === us ? void 0 : us.name, cs.normal)) return !1;
      const [Es, Ks, bs] = cs.hq, os = ss.getBlockId(Es, Ks, bs);
      return 0 === os || !0 === (null === (ns = Os.i[os]) || void 0 === ns ? void 0 : ns.canBePlacedOver)
    }
    var Hk = Gs(40179);
    const Tk = new Set(KG.c);
    class hk {
      constructor(ss) {
        this.toasts = ss, this.lastAt = -1 / 0
      }
      onAltAction(ss, ws, Gs) {
        const us = ss.getTargetedBlock();
        if (!us || function(ss) {
            const ws = ss.split("|")[0];
            return GG(ws) || null !== qu(ws) || rs(ws) || KG.c.includes(ws)
          }(Gs) && !Tk.has(Gs.split("|")[0])) return;
        const ns = ss.Lcs(ws);
        if (!ns || !Tk.has(ns.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const cs = ns.typeObj.id,
          [Es, Ks, bs] = us.hq,
          os = ss.getBlockId(Es, Ks, bs),
          Zs = Os.i[os];
        (0 === os || null !== Zs && void 0 !== Zs && Zs.tU || null !== Zs && void 0 !== Zs && Zs.canBePlacedOver) && ss.isSolidToPlayerBlockId(cs) && ss.canModifyBlockAt(Es, Ks, bs) && ss.ncs(Es, Ks, bs, cs) && !ss.ncs(Es, Ks, bs, cs, ws) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, vs.re)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, vs.L.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Sk {
      constructor(ss) {
        this.show = ss, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ss, ws, Gs) {
        var us;
        if (!ws) return this.started = null, void this.gatedThisHold.clear();
        if (!ss) return void(this.started = null);
        const ns = `${ss.x},${ss.y},${ss.z},${ss.held}`;
        if (ns === this.started) return;
        this.started = ns;
        const cs = Fu(ss.y) ? eq(ss.block, ss.held, ss.level) : null;
        if (null === cs || this.gatedThisHold.has(ns)) return;
        this.gatedThisHold.add(ns);
        const Es = ss.block.split("|")[0];
        Gs - (null !== (us = this.hintedAt.get(Es)) && void 0 !== us ? us : -1 / 0) < 5e3 || (this.hintedAt.set(Es, Gs), this.show({
          baf2ToastText: Bq(cs, ss.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var tk = Gs(41);

    function Rk(ss, ws) {
      const Gs = [...ss.baf2CoreBankPaused];
      for (const [ns] of ss.baf2CoreBanked) Gs.push(ns);
      for (const Es of ns) {
        for (const {
            item: ss
          }
          of Es.cost) Gs.push(ss);
        for (const ss of Es.newDeposits) Gs.push(ss.block);
        for (const ss of Es.unlocks) Gs.push(ss, zs(ss));
        Es.reward && Gs.push(Es.reward);
        for (const {
            item: ss
          }
          of null !== (us = null === (cs = Es.charge) || void 0 === cs ? void 0 : cs.items) && void 0 !== us ? us : []) {
          var us, cs;
          Gs.push(ss)
        }
      }
      return {
        message: ss,
        itemNames: ws([...new Set(Gs)])
      }
    }
    const Wk = "baf2MultiblockGuide";
    const Vk = new Map;
    const Lk = function(ss, ws, Gs, ns) {
      let {
        localPlayerId: cs
      } = ns;
      const Es = new AE,
        Ks = new hZ,
        os = new pZ,
        Zs = new VZ(os),
        Us = (ss, ws) => {
          ws ? Zs.observe(ss) : Zs.unobserve(ss)
        },
        Ps = new WZ,
        xs = new YZ(Us),
        qs = ss => xs.covers(ss),
        ks = new oU;
      let Qs;
      const Ms = new QE(((ss, ws) => {
          Qs.sendMessageToServer(ss, ws)
        })),
        ls = () => {
          Ms.send("baf2QuestBookRequest", null)
        },
        ms = ss => {
          Ms.send(Bs, ss)
        },
        gs = ss => function(ss, ws, Gs) {
          const us = {};
          for (const ns of Gs) {
            let Gs = Vk.get(ns);
            void 0 === Gs && (Gs = ss.getItemStat(ws, ns, "displayName"), Vk.set(ns, Gs)), us[ns] = Gs
          }
          return us
        }(Qs, cs, ss),
        Ds = new zn(ls),
        ys = new mU((() => Jn.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Fs = new ub(Ms, Ds, ys),
        zs = new FU,
        Is = new hk(ys),
        es = new Sk((ss => {
          ys.show(ss, ss.baf2ToastMs)
        })),
        Ts = new SU(Us),
        hs = new Eq(Ts),
        Ss = new bE,
        ts = new zq,
        Rs = new TE,
        Ws = new vU({
          read: () => !1 !== tk.f.getItem(Wk),
          write: ss => {
            tk.f.setItem(Wk, ss)
          }
        }),
        Vs = new xP(Ws),
        Ls = new QP(Ws),
        ps = new RP(Ws, (ss => function(ss, ws) {
          const Gs = BJ(ws.w, ws.h, ws.d),
            us = new Uint8Array(Gs);
          for (let ns = 0; ns < Gs; ns++) {
            const Gs = bP(ss, vG(ws, NG(ws, ns)));
            us[ns] = null === Gs ? 0 : zJ(Gs)
          }
          return us
        }(Qs, ss)), ms),
        as = new WP(Ws, ms),
        fs = new SP,
        Ns = (ss, ws) => {
          let [Gs, us, ns] = ss;
          fs.answered(ws) || ys.show({
            baf2ToastText: [(0, vs.re)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Gs,
                h: us,
                d: ns
              }
            }, vs.L.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      ps.onSizeNotTaken(Ns), as.onSizeNotTaken(Ns);
      const Xs = new vP,
        As = new gx(Ws),
        sw = new Dx,
        ww = new Sx(sw),
        Gw = new Nx,
        nw = new Jq,
        Ew = new kq(nw),
        Jw = new Fq(nw),
        bw = nw.lookSource(),
        ow = new pq({
          handles: ss => bw.handles(ss) || ss === Ys,
          line: (ss, ws) => ss === Ys ? function(ss, ws, Gs) {
            var us;
            const ns = is(null === (us = ws.at(Gs)) || void 0 === us ? void 0 : us.item);
            return null === ns ? {
              key: `${Wq}lookFarmEmpty`
            } : {
              key: ss.blockIdToBlockName(ss.getBlockId(Gs[0], Gs[1], Gs[2])).endsWith("|Running") ? `${Wq}lookFarmRunning` : `${Wq}lookFarmWaiting`,
              keys: {
                mob: ds(ns)
              }
            }
          }(Qs, Ts, ws) : bw.line(ss, ws),
          version: () => bw.version() + Ts.version()
        }, (ss => lP(Ws.all(), ss, (ss => bP(Qs, ss)))), (() => Ds.get().tier)),
        Zw = new Kx,
        Uw = new Gk,
        xw = new Kk,
        qw = Kk.blade(),
        kw = new kk,
        Qw = new IU,
        Mw = new mk,
        Cw = new Uk,
        mw = new Zk;
      let gw = -1 / 0,
        rw = -1 / 0,
        Dw = -1 / 0;
      const Fw = () => {
          Ms.send(uw, {
            baf2IslandsAction: "close"
          }), Dw = Date.now()
        },
        zw = [];

      function Ow(ss) {
        var ws, Gs, us, ns, cs, Es, bs;
        "core" === (null === (ws = Ks.get()) || void 0 === ws ? void 0 : ws.kind) && "core" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(Cs, {
          baf2CoreAction: "close"
        }), "power" === (null === (Gs = Ks.get()) || void 0 === Gs ? void 0 : Gs.kind) && "power" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send("baf2PowerClose", null), "water" === (null === (us = Ks.get()) || void 0 === us ? void 0 : us.kind) && "water" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(Kw.y, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (ns = Ks.get()) || void 0 === ns ? void 0 : ns.kind) && "terminal" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.send(jw, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (cs = Ks.get()) || void 0 === cs ? void 0 : cs.kind) && "islands" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Fw();
        const os = nw.getStatus();
        "collider" === (null === (Es = Ks.get()) || void 0 === Es ? void 0 : Es.kind) && "collider" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && os && Ms.send(Pw, {
          baf2ColAt: os.baf2ColAt,
          baf2ColAction: "close"
        });
        const Zs = ss => "reactor" === ss || "battery" === ss;
        if (Zs(null === (bs = Ks.get()) || void 0 === bs ? void 0 : bs.kind) && !Zs(null === ss || void 0 === ss ? void 0 : ss.kind)) {
          var Us, Ps, xs;
          const ss = "reactor" === (null === (Us = Ks.get()) || void 0 === Us ? void 0 : Us.kind) ? null === (Ps = ps.get()) || void 0 === Ps ? void 0 : Ps.status.baf2RxAt : null === (xs = as.get()) || void 0 === xs ? void 0 : xs.status.baf2BatAt;
          ss && ms(Hs(ss, "close"))
        }
        "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ls(), Ks.set(ss), null === ss && zs.release()
      }

      function Iw() {
        (0, En.p)(), Ow(null)
      }
      let ew = new Set,
        Bw = !1;
      const Hw = {
        onCreate: ss => {
          Qs = ss, Qs.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ws of lw) {
            const ss = yw[ws].inputSlots ? ZJ(Es) : jJ(ws, Es, Ss, Ms);
            zw.push((0, nn.h)(ws, ss))
          }
          zw.push((0, En.Z)((0, us.createElement)(us.Fragment, null, (0, us.createElement)(NZ, {
            controller: xs
          }), (0, us.createElement)(WU, {
            store: Ts
          }), (0, us.createElement)(Yq, {
            store: ow
          }), (0, us.createElement)(lU, {
            store: Ds
          }), (0, us.createElement)(DU, {
            store: ys
          }), (0, us.createElement)(zU, {
            store: zs
          }), (0, us.createElement)(BU, {
            store: Qw
          }), (0, us.createElement)(pP, {
            store: Xs
          }), (0, us.createElement)(yx, {
            store: sw
          })), {
            content: (0, us.createElement)(SZ, {
              requests: Ms,
              store: Ks,
              power: Ss,
              water: Rs,
              reactor: ps,
              battery: as,
              collider: nw,
              terminal: ts,
              quests: Ds,
              tutorial: Fs,
              close: En.s,
              leave: () => {
                zs.dropHeld(), (0, En.p)()
              },
              askIslands: () => {
                Dw = -1 / 0, gw = Date.now(), Ms.send(uw, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, En.p)(), Jn.e.set({
                  openEverythingMenuName: nG.u.SOCIAL
                })
              },
              showCore: ss => {
                Ow({
                  kind: "core",
                  core: ss
                }), Ms.send(Cs, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Ow(null)
            }
          })), zw.push((0, cn.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Ow({
                kind: "quests"
              }), (0, En.I)()
            }
          })), zw.push(function(ss, ws) {
            let Gs = null,
              us = () => {};
            const ns = ws => {
              var ns;
              let {
                tutorial: cs,
                tutorialKnown: Es
              } = ws;
              (null === (ns = Gs) || void 0 === ns ? void 0 : ns.tutorial) === cs && Gs.tutorialKnown === Es || (Gs = {
                tutorial: cs,
                tutorialKnown: Es
              }, us = (0, cn.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: wb[cs],
                icon: {
                  kind: "icon",
                  name: sb[cs]
                },
                iconOnly: !0,
                disabled: !Es,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ss.next()
                }
              }))
            };
            ns(ws.get());
            const cs = mn.j.subscribe(Dn, ns);
            return () => {
              mn.j.unsubscribe(cs), us()
            }
          }(Fs, Ds)), Bw = !1, zw.push((0, bc.j)((() => {
            null !== zk && Ik(zk)
          }))), zw.push(ek()), zw.push(function() {
            const ss = mn.j.subscribe(Dn, Ln),
              ws = () => {
                if (Vn) {
                  const ss = Vn;
                  Vn = null, (0, gn.x)(ss)
                }
              },
              Gs = mn.j.subscribe("toggleMenu", (ss => {
                "inventory" === (null === ss || void 0 === ss ? void 0 : ss.split("|")[0]) && ws()
              })),
              us = mn.j.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
                "inventory" === ss && ws()
              }));
            return () => {
              mn.j.unsubscribe(ss), mn.j.unsubscribe(Gs), mn.j.unsubscribe(us)
            }
          }()), zw.push(function(ss) {
            const ws = yk(ss),
              Gs = mn.j.subscribe(Dn, (ss => {
                Dk.follow(ss, ws)
              }));
            return () => {
              mn.j.unsubscribe(Gs), Dk.clear()
            }
          }(Qs)), zw.push(function() {
            const ss = document.documentElement,
              ws = (0, UU.b)(".InvenBodyRight", [], (() => {
                const ws = document.querySelector(".InvenBodyRight");
                ws && ss.style.setProperty("--baf2-backpack-width", `${ws.offsetWidth}px`)
              }));
            return () => {
              ws(), ss.style.removeProperty("--baf2-backpack-width")
            }
          }()), zw.push(function() {
            const ss = document.documentElement;
            return ss.classList.add(gk), () => {
              ss.classList.remove(gk)
            }
          }()), zw.push((() => {
            Zs.dispose(), os.dispose()
          })), ks.start(Qs), zw.push((() => {
            ks.dispose(), kw.dispose(), hs.dispose()
          }))
        },
        onClose: () => {
          (0, gn.x)([]), Vn = null, Wn = new Set, zk = null, (0, gn.v)(new Map), Vk.clear();
          for (const ss of zw) ss();
          Ds.dispose(), ow.dispose(), ys.dispose(), zs.dispose(), Zw.dispose(), Uw.dispose(Qs), Vs.dispose(Qs), Ls.dispose(Qs), As.dispose(Qs), ww.dispose(Qs), sw.dispose(), Gw.dispose(), Ws.dispose(), ps.dispose(), as.dispose(), Xs.dispose(), xw.dispose(), qw.dispose(), Qw.dispose(), Ew.dispose(Qs), Jw.dispose(Qs), nw.dispose(), Mw.dispose()
        },
        onAfterRender: (ss, ws) => {
          var Gs, us, ns;
          try {
            ks.onAfterRender(ws)
          } catch (os) {
            console.error("Error drawing BAF2 belt items", os)
          }
          try {
            kw.onAfterRender(Qs, cs)
          } catch (os) {
            console.error("Error drawing BAF2 jet flames", os)
          }
          Bw || (Bw = !0, Ms.send("baf2ClientReady", null));
          const Es = Qs.getPositionView(cs);
          xs.onAfterRender(ws, Es, Ps), Ts.onAfterRender(ws, Es, Ps, qs), Zs.run(Ps), Zw.onAfterRender(Qs, Es), Uw.onAfterRender(Qs, Es), hs.onAfterRender(Qs, Es), Vs.onAfterRender(Qs, Es), Ls.onAfterRender(Qs, cs, Es), As.onAfterRender(Qs, cs, Es), ww.onAfterRender(Qs, cs), Gw.onAfterRender(Qs, Es), Ds.onPlayerY(Es[1]), Ew.onAfterRender(Qs), Jw.onAfterRender(Qs, cs, Es);
          const bs = Qs.getTargetedBlock();
          ow.onAfterRender(Qs, cs, null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.nGs) && void 0 !== Gs ? Gs : 0, null !== (us = null === bs || void 0 === bs ? void 0 : bs.position) && void 0 !== us ? us : null), Mw.onAfterRender(Qs, ws), es.onMining(function(ss, ws) {
            var Gs, us;
            const ns = ss.getMiningBlock();
            if (!ns) return null;
            const cs = (0, Os.e)(ss.getBlockId(ns[0], ns[1], ns[2])),
              Es = null !== (Gs = null === (us = ss.Lcs(ws)) || void 0 === us ? void 0 : us.name) && void 0 !== Gs ? Gs : null,
              Ks = ss.getItemStat(ws, cs.split("|")[0], "harvestLevel");
            return {
              block: cs,
              x: ns[0],
              y: ns[1],
              z: ns[2],
              held: Es,
              level: Ks
            }
          }(Qs, cs), Qs.isMining(), performance.now()), "dropMap" === (null === (ns = Ks.get()) || void 0 === ns ? void 0 : ns.kind) && Fu(Es[1]) && Iw()
        },
        onPlayerChangeBlock: (ss, ws, Gs, us, ns, Es) => {
          ss === cs && function(ss, ws, Gs, us, ns, cs, Es) {
            const Ks = bk(cs, Es, ss.isPlayerCrouching(ws));
            if (null === Ks) return;
            if (ss.jk(Gs, us, ns, Ks), !ss.getClientOption(ws, "canPickUpItems")) return;
            const bs = iw[Ks.split("|")[0]];
            var os, Zs, Us;
            void 0 !== bs && (os = ss.getInventoryItems(), Zs = bs, Us = YU.i.maxItemStackSize, ss.getInventoryFreeSlotCount(ws) > 0 || os.some((ss => null !== ss && ss.name === Zs && null !== ss.amount && ss.amount < Us))) && ss.playSound(ws, (0, Hk.f)("pickUp"), .5, 1)
          }(Qs, ss, ws, Gs, us, ns, Es)
        },
        onPlayerAltAction: (ss, ws, Gs, us, ns) => {
          var Es, Ks;
          if (!Qs.getClientOption(cs, "canPickUpItems")) return;
          const bs = null !== (Es = null === (Ks = Qs.Lcs(cs)) || void 0 === Ks ? void 0 : Ks.name) && void 0 !== Es ? Es : null,
            os = function(ss, ws) {
              const Gs = ss.split("|")[0];
              return rs(Gs) && ws !== Nu && "Sky Pack" !== ws ? Gs : null
            }(ns, bs);
          if (null !== os) return void(Cw.tap(os, performance.now()) && Fk(Qs, cs, os, Ds));
          if (!eu(bs)) return;
          const Zs = mw.isNewPress(performance.now()),
            Us = function(ss, ws, Gs) {
              return !eu(ws) || Gs ? null : Vu(ss)
            }(ns, bs, Qs.isPlayerCrouching(cs));
          null !== Us && Zs && Qs.jk(ws, Gs, us, Us)
        },
        onPlayerAttemptAltAction: (ss, ws, Gs, us, ns) => {
          if (function(ss, ws, Gs, us, ns) {
              "Workbench" === us.split("|")[0] && ss.getClientOption(Gs, "canCraft") && (Dk.open("Workbench", ns.get(), yk(ss)), ws.send("baf2WorkbenchOpened", null))
            }(Qs, Ms, cs, ns, Ds), Bk(Qs, cs, ns)) return "preventAction";
          Is.onAltAction(Qs, cs, ns)
        },
        onReceivedMessageFromServer: (ss, ws) => {
          if ("baf2MachineStatus" === ss) {
            var Gs, us, ns, os, Zs, Us, Ps, qs, ls, Cs, ms, rs, Fs, Os, Is, es;
            const ss = ws,
              cs = ss.baf2MachineTaught;
            Es.set(ss.baf2MachinePos, {
              status: ss.baf2MachineStatus,
              power: null !== (Gs = ss.baf2MachinePower) && void 0 !== Gs ? Gs : null,
              opLeftMs: null !== (us = ss.baf2MachineOpLeftMs) && void 0 !== us ? us : null,
              dug: ss.baf2MachineYield ? {
                item: ss.baf2MachineYield,
                name: gs([ss.baf2MachineYield])[ss.baf2MachineYield]
              } : null,
              powerCap: null !== (ns = ss.baf2MachinePowerCap) && void 0 !== ns ? ns : null,
              powerRates: null !== (os = ss.baf2MachinePowerRates) && void 0 !== os ? os : null,
              coupled: !0 === ss.baf2MachineCoupled,
              couplerLevel: null !== (Zs = ss.baf2MachineCoupler) && void 0 !== Zs ? Zs : 1,
              taught: cs,
              taughtName: cs ? gs([cs])[cs] : null,
              tier: null !== (Us = ss.baf2MachineTier) && void 0 !== Us ? Us : null,
              input: null !== (Ps = ss.baf2MachineInput) && void 0 !== Ps ? Ps : null,
              inertCoupler: null !== (qs = ss.baf2MachineInertCoupler) && void 0 !== qs ? qs : null,
              inputShort: null !== (ls = ss.baf2MachineInputShort) && void 0 !== ls ? ls : null,
              field: null !== (Cs = ss.baf2MachineField) && void 0 !== Cs ? Cs : null,
              noSeeds: !0 === ss.baf2MachineNoSeeds,
              fuelFed: !0 === ss.baf2MachineFuelFed,
              fuelFeeds: !0 === ss.baf2MachineFuelFeeds,
              coreFull: !0 === ss.baf2MachineCoreFull,
              waterUnpowered: !0 === ss.baf2MachineWaterUnpowered,
              powerShort: !0 === ss.baf2MachinePowerShort,
              powerWait: !0 === ss.baf2MachinePowerWait,
              reactorPowered: !0 === ss.baf2MachineReactorPowered,
              fuelLeftMs: null !== (ms = ss.baf2MachineFuelLeftMs) && void 0 !== ms ? ms : null,
              burning: null !== (rs = ss.baf2MachineBurning) && void 0 !== rs ? rs : null,
              fuelKeep: null !== (Fs = ss.baf2MachineFuelKeep) && void 0 !== Fs ? Fs : null,
              water: null !== (Os = ss.baf2MachineWater) && void 0 !== Os ? Os : null,
              farm: null !== (Is = ss.baf2MachineFarm) && void 0 !== Is ? Is : null,
              cryo: null !== (es = ss.baf2MachineCryo) && void 0 !== es ? es : null
            })
          } else if ("baf2StationOpen" === ss) {
            const ss = ws.baf2Station;
            Cw.consumeServerOpen(ss, performance.now()) || Fk(Qs, cs, ss, Ds)
          } else if ("baf2Power" === ss) {
            const ss = ws;
            Ss.set(ss), ss.baf2PowerOpen && (Ow({
              kind: "power"
            }), (0, En.I)())
          } else if (ss === Kw.u) {
            const ss = ws;
            Rs.set(ss), ss.baf2WaterOpen && (Ow({
              kind: "water"
            }), (0, En.I)())
          } else if ("baf2RxPlans" === ss) {
            var Bs, Hs, hs;
            const ss = ws;
            Ws.Ek(ss);
            const Gs = new Set(ss.baf2RxPlanList.map((ss => {
              let [ws, Gs, us] = ss;
              return `${ws},${Gs},${us}`
            })));
            Xs.retain(Gs);
            const us = null === (Bs = Ks.get()) || void 0 === Bs ? void 0 : Bs.kind,
              ns = "reactor" === us ? null === (Hs = ps.get()) || void 0 === Hs ? void 0 : Hs.status.baf2RxAt : "battery" === us ? null === (hs = as.get()) || void 0 === hs ? void 0 : hs.status.baf2BatAt : void 0;
            ns && ew.has(ns.join(",")) && !Gs.has(ns.join(",")) && Iw(), ew = Gs
          } else if ("baf2RxStatus" === ss) {
            const ss = ws;
            ps.set(ss), ss.baf2RxOpen && (Ow({
              kind: "reactor"
            }), (0, En.I)())
          } else if ("baf2BatStatus" === ss) {
            const ss = ws;
            as.set(ss), ss.baf2BatOpen && (Ow({
              kind: "battery"
            }), (0, En.I)())
          } else if ("baf2RxAlarm" === ss) Xs.Ek(ws);
          else if ("baf2Bomb" === ss) sw.Ek(ws, Qs.getPositionView(cs));
          else if ("baf2Fallout" === ss) Gw.Ek(ws);
          else if ("baf2ColBeams" === ss) nw.onBeams(ws);
          else if ("baf2ColStatus" === ss) {
            const ss = ws;
            var Vs, Ls;
            if (nw.onStatus(ss), ss.baf2ColOpen) nw.onOpen(null !== (Vs = null === (Ls = Qs.Lcs(cs)) || void 0 === Ls ? void 0 : Ls.name) && void 0 !== Vs ? Vs : null), Ow({
              kind: "collider"
            }), (0, En.I)()
          } else if ("baf2Terminal" === ss) {
            const ss = ws;
            var vs;
            if (ts.apply(ss)) ss.baf2TermReset && (Ow({
              kind: "terminal"
            }), (0, En.I)());
            else "terminal" === (null === (vs = Ks.get()) || void 0 === vs ? void 0 : vs.kind) && (Ks.set(null), (0, En.p)())
          } else if ("baf2Core" === ss) {
            var Ys;
            const ss = ws;
            if (bs(!0 === ss.baf2CoreNuclear), function(ss, ws) {
                return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ws.baf2CoreTier > ss.core.message.baf2CoreTier
              }(Ks.get(), ss)) return void(0, En.p)();
            if (ss.baf2CoreRefresh && "core" !== (null === (Ys = Ks.get()) || void 0 === Ys ? void 0 : Ys.kind)) return;
            Ow({
              kind: "core",
              core: Rk(ss, gs)
            }), ss.baf2CoreRefresh || (0, En.I)()
          } else if ("baf2WrenchUndo" === ss) {
            const {
              baf2WrenchPos: ss,
              baf2WrenchBlock: Gs
            } = ws;
            Qs.jk(ss[0], ss[1], ss[2], Gs)
          } else if ("baf2Toast" === ss) {
            const ss = ws;
            fs.heard(performance.now(), ss.baf2ToastMs), ys.show(ss)
          } else if ("baf2Area" === ss) zs.arrive(ws, null !== Ks.get());
          else if ("baf2Quest" === ss) {
            const ss = ws;
            bs(!0 === ss.baf2QuestNuclear), Ds.set(ss, function(ss, ws) {
              var Gs, us, ns, cs, Es;
              const Ks = [];
              for (const [, , Zs, , , , , , Us, Ps] of ss.baf2QuestSteps) null !== Zs && Ks.push(Zs), Ks.push(...null !== Us && void 0 !== Us ? Us : [], ...null !== Ps && void 0 !== Ps ? Ps : []);
              ss.baf2QuestReward && Ks.push(ss.baf2QuestReward);
              const bs = null === (Gs = ss.baf2QuestSide) || void 0 === Gs ? void 0 : Gs[2][2];
              bs && Ks.push(bs), Ks.push(...null !== (us = null === (ns = ss.baf2QuestSide) || void 0 === ns ? void 0 : ns[2][8]) && void 0 !== us ? us : [], ...null !== (cs = null === (Es = ss.baf2QuestSide) || void 0 === Es ? void 0 : Es[2][9]) && void 0 !== cs ? cs : []);
              for (const [Zs] of null !== (os = ss.baf2QuestAlso) && void 0 !== os ? os : []) {
                var os;
                Ks.push(Zs)
              }
              return ws(Ks)
            }(ss, gs)), Ik(ss.baf2QuestTier)
          } else if ("baf2Route" === ss) ! function(ss, ws) {
            let {
              baf2RouteCells: Gs,
              baf2RouteInto: us
            } = ws;
            0 !== Gs.length && us ? ss.setRouteChevrons({
              cells: Gs.map(((ss, ws) => {
                const [ns, , cs] = function(ss, ws, Gs) {
                  const us = Gs + 1 < ss.length ? ss[Gs + 1] : ws;
                  return [us[0] - ss[Gs][0], 0, us[2] - ss[Gs][2]]
                }(Gs, us, ws);
                return {
                  pos: ss,
                  way: [ns, cs]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ss.setRouteChevrons(null)
          }(Qs, ws);
          else if ("baf2QuestBook" === ss) Ds.setBook(ws);
          else if ("baf2Stalls" === ss) xs.set(ws.baf2StallCells);
          else if (ss === KG.l) ks.onMoves(ws);
          else if (ss === KG.h) ks.onLines(ws);
          else if ("baf2Labels" === ss) Ts.Ek(ws);
          else if ("baf2DropMap" === ss) Ow({
            kind: "dropMap",
            dropMap: ws
          }), (0, En.I)();
          else if ("baf2Islands" === ss) {
            var Ns, As;
            const ss = ws;
            if (Ms.syncIslandEdits(ss.baf2IslandsAnswered), !ss.baf2IslandsOpen && "islands" !== (null === (Ns = Ks.get()) || void 0 === Ns ? void 0 : Ns.kind)) return;
            if (ss.baf2IslandsOpen) {
              var ds, is;
              const ws = Jn.e.get("openEverythingMenuName"),
                Gs = "other" !== (ow = {
                  askedAtMs: gw,
                  reaskedAtMs: rw,
                  nowMs: Date.now(),
                  panel: null !== (ds = null === (is = Ks.get()) || void 0 === is ? void 0 : is.kind) && void 0 !== ds ? ds : null,
                  inGameMenu: Jn.e.get("openInGameMenuName"),
                  everythingMenu: null === ws ? null : ws === nG.u.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ss.baf2IslandsFocusInvite
                }).everythingMenu && (!!ow.focusInvite || "islands" === ow.panel && "clientGame" === ow.inGameMenu || !(ow.nowMs - ow.reaskedAtMs < rn.b) && (ow.nowMs - ow.askedAtMs < rn.b ? "core" === ow.panel && "clientGame" === ow.inGameMenu && null === ow.everythingMenu : "shop" === ow.everythingMenu || null === ow.inGameMenu));
              if (gw = -1 / 0, rw = -1 / 0, !Gs) return void Fw()
            }
            const Gs = (Ew = ss.baf2IslandsOpen, Jw = "islands" === (null === (As = Ks.get()) || void 0 === As ? void 0 : As.kind), jw = Dw, bw = Date.now(), Ew && !Jw && bw - jw < rn.b);
            Ow({
              kind: "islands",
              islands: ss,
              arrivedAtMs: Date.now(),
              backToCore: bj(Ks.get())
            }), Gs && (Dw = -1 / 0, rw = Date.now(), Ms.send(uw, {
              baf2IslandsAction: "open"
            })), ss.baf2IslandsOpen && ("clientGame" !== Jn.e.get("openInGameMenuName") && (0, Kn.c)(), (0, En.I)())
          } else if ("baf2CoopTransfer" === ss) {
            var ww;
            const ss = ws;
            ss.baf2TransferOn ? (Ow({
              kind: "transfer",
              transfer: ss,
              arrivedAtMs: Date.now()
            }), (0, En.I)()) : "transfer" === (null === (ww = Ks.get()) || void 0 === ww ? void 0 : ww.kind) && (0, En.p)()
          } else "baf2IslandLeft" === ss ? (zs.dropHeld(), null !== Ks.get() && Iw(), "inventory" === Jn.e.get("openInGameMenuName") && (0, Kn.c)()) : "baf2Arc" === ss ? xw.Ek(Qs, ws) : "baf2Blade" === ss ? qw.onBlade(Qs, ws) : "baf2JetFlame" === ss ? kw.Ek(Qs, ws) : "baf2GearPower" === ss && Qw.Ek(ws);
          var Ew, Jw, jw, bw, ow
        }
      };
      return Hw
    }
  },
  42461: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => Ks
    });
    var us = Gs(418),
      ns = Gs(37345),
      cs = Gs(5624);

    function Es(ss) {
      const ws = (0, cs.c)(ss);
      return (0, us.cc)(ss, void 0 === ws ? void 0 : (0, ns.displayNameOf)(ws))
    }

    function Ks(ss, ws) {
      return ss(Es(ws))
    }
  },
  42498: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      const us = new Set,
        ns = new ResizeObserver(Gs),
        cs = () => {
          const ws = new Set(document.querySelectorAll(ss));
          let cs = !1;
          for (const ss of us) ws.has(ss) || (ns.unobserve(ss), us.delete(ss), cs = !0);
          for (const ss of ws) us.has(ss) || (ns.observe(ss), Es.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), us.add(ss));
          cs && Gs()
        },
        Es = new MutationObserver((ws => {
          ws.some((ss => "attributes" === ss.type)) && Gs(), ws.some((ws => function(ss, ws, Gs) {
            if ("childList" !== ss.type) return !1;
            for (const us of ss.addedNodes)
              if (us instanceof Element && (us.matches(ws) || us.querySelector(ws))) return !0;
            for (const us of ss.removedNodes)
              if (us instanceof Element)
                for (const ss of Gs)
                  if (us.contains(ss)) return !0;
            return !1
          }(ws, ss, us))) && cs()
        }));
      Es.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ks of ws) ns.observe(Ks);
      return window.addEventListener("resize", Gs), cs(), Gs(), () => {
        ns.disconnect(), Es.disconnect(), window.removeEventListener("resize", Gs)
      }
    }
    Gs.d(ws, {
      b: () => us
    })
  },
  42482: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(42474);
    const ns = 5,
      cs = [0, 0, 0],
      Es = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ks(ss, ws, Gs, Ks, bs, os) {
      let [Zs, Us, Ps] = Ks;
      const xs = (Zs + .5 - Gs[0]) ** 2 + (Us - Gs[1]) ** 2 + (Ps + .5 - Gs[2]) ** 2;
      let qs = null;
      xs <= os ** 2 && (cs[0] = Zs + .5, cs[1] = Us + bs, cs[2] = Ps + .5, qs = ws.projectWorldPosToViewport(cs));
      const ks = null !== qs && qs.x > -ns && qs.x < 100 + ns && qs.y > -ns && qs.y < 100 + ns;
      return (0, us.e)(ss, !ks), ks ? (Es.x = qs.x, Es.y = qs.y, Es.distSq = xs, Es) : null
    }
  },
  42466: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => Ks,
      j: () => Es
    });
    var us = Gs(1173);
    const ns = "(max-height: 420px), (max-width: 650px)";

    function cs() {
      return (0, us.d)(ns)
    }

    function Es(ss) {
      return (0, us.g)(ns, ss)
    }

    function Ks() {
      return (0, us.f)(ns)
    }
  },
  42474: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    const us = new WeakMap;

    function ns(ss) {
      let ws = us.get(ss);
      return ws || (ws = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, us.set(ss, ws)), ws
    }

    function cs(ss, ws) {
      const Gs = ns(ss);
      Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
    }

    function Es(ss, ws, Gs) {
      const us = ns(ss);
      us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);