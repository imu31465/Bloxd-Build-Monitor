export const id = 300;
export const ids = [300];
export const modules = {
  41571: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      f: () => bs,
      i: () => gs,
      k: () => Fs,
      l: () => Xs,
      o: () => ds,
      q: () => zs
    });
    const Ps = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      as = [0, 1, 2, 0, 2, 3],
      Ys = [4, 5];

    function bs(ss, Ms, qs, Ps, as) {
      for (let bs = 0; bs < 6; bs++) Ys.includes(bs) === as && os(ss, Ms, qs, Ps, bs)
    }

    function gs(ss, Ms, qs, Ps) {
      for (let as = 0; as < 6; as++) os(ss, Ms, qs, Ps, as)
    }

    function vs(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 3; Ys++) {
        const [bs, vs] = [(Ys + 1) % 3, (Ys + 2) % 3];
        for (const Fs of [-1, 1])
          for (const zs of [-1, 1]) {
            const Xs = [qs[0], qs[1], qs[2]];
            Xs[bs] += Fs * Ps[bs] / 2, Xs[vs] += zs * Ps[vs] / 2;
            const ds = [as, as, as];
            ds[Ys] = Ps[Ys] + as, gs(ss, Ms, Xs, ds)
          }
      }
    }

    function Fs(ss, Ms, qs, Ys, bs) {
      for (let gs = 0; gs < 6; gs++)
        for (const vs of [0, 1]) {
          const [Fs, zs, Xs] = [vs + 2, vs + 1, (vs + 3) % 4], ds = ss.length / 3;
          for (const [Ms, as] of [
              [vs, zs],
              [Fs, zs],
              [Fs, Xs],
              [vs, Xs]
            ])
            for (let vs = 0; vs < 3; vs++) {
              const Fs = Ps[3 * (4 * gs + Ms) + vs],
                zs = Ps[3 * (4 * gs + as) + vs];
              ss.push((Fs + (zs - Fs) * bs) * Ys / 2 + qs[vs])
            }
          for (const ss of as) Ms.push(ds + ss)
        }
    }

    function zs(ss, Ms, qs) {
      const Ps = [Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2]],
        as = [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2],
        Ys = [];
      for (let bs = 0; bs < 3; bs++) {
        const gs = (bs + 1) % 3,
          vs = (bs + 2) % 3;
        for (const Fs of [ss[gs], Ms[gs]])
          for (const zs of [ss[vs], Ms[vs]]) {
            const ss = [0, 0, 0],
              Ms = [qs, qs, qs];
            ss[bs] = as[bs], Ms[bs] = Ps[bs] + qs, ss[gs] = Fs, ss[vs] = zs, Ys.push([ss, Ms])
          }
      }
      return Ys
    }

    function Xs(ss, Ms, qs) {
      const Ps = Ms[0][0],
        as = [],
        Ys = [];
      for (const [bs, vs] of Ms) gs(as, Ys, [bs[0] - Ps[0], bs[1] - Ps[1], bs[2] - Ps[2]], vs);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function ds(ss, Ms, qs, Ps) {
      const as = [],
        Ys = [];
      for (const [bs, vs, Fs, zs, Xs, ds] of Ms) gs(as, Ys, [zs + .5, Xs + .5, ds + .5], [bs, vs, Fs]);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function os(ss, Ms, qs, Ys, bs) {
      let [gs, vs, Fs] = qs, [zs, Xs, ds] = Ys;
      const os = ss.length / 3;
      for (let as = 4 * bs; as < 4 * bs + 4; as++) ss.push(Ps[3 * as] * zs / 2 + gs, Ps[3 * as + 1] * Xs / 2 + vs, Ps[3 * as + 2] * ds / 2 + Fs);
      for (const Ps of as) Ms.push(os + Ps)
    }
  },
  41533: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => fi
    });
    var Ps = qs(60);
    const as = [{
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
      Ys = 10;
    let bs = !0;

    function gs() {
      return bs
    }

    function vs(ss) {
      bs = ss
    }
    const Fs = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function zs() {
      return bs ? as.length : Ys
    }

    function Xs(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = as[ss - 1]) || void 0 === qs ? void 0 : qs.reactorTier) && void 0 !== Ms ? Ms : 0
    }

    function ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xs(ss) > 0;
      return qs && !bs ? "hidden" : ss <= Ms ? "open" : qs ? Ms < 5 ? "hidden" : Ms < Ys ? "teaser" : "locked" : "locked"
    }

    function os(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Ps,
        n: as
      } = is(ss);
      return {
        key: Ms[Ps],
        params: {
          [Ps]: qs ? String(as) : as
        }
      }
    }
    const Bs = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Os(ss, Ms) {
      return Xs(ss) > 0 && Ms < Ys
    }

    function is(ss) {
      const Ms = Xs(ss);
      if (Ms > 0) return {
        kind: "atomic",
        n: Ms,
        short: `A${Ms}`
      };
      const qs = function(ss) {
        return ss >= 6 && ss <= 10 ? ss - 6 + 1 : 0
      }(ss);
      return qs > 0 ? {
        kind: "stage",
        n: qs,
        short: `S${qs}`
      } : {
        kind: "tier",
        n: ss,
        short: String(ss)
      }
    }

    function Ds(ss) {
      return as[Math.max(1, Math.min(ss, as.length)) - 1]
    }

    function ts(ss, Ms) {
      return ss < Ms ? function(ss) {
        var Ms;
        return null !== (Ms = as[ss]) && void 0 !== Ms ? Ms : null
      }(ss) : null
    }
    const Gs = "baf2CoreRequest";

    function Zs(ss) {
      var Ms;
      return null !== (Ms = ss.baf2CoreOpen) && void 0 !== Ms ? Ms : Ys
    }
    const Us = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Qs(ss) {
      return Us.includes(ss)
    }
    const Ws = (ss, Ms) => Ms.map((Ms => [Ms, [ss]])),
      Es = Object.fromEntries([...Ws("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ws("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ws("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Ws("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Ws("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Ws("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Ws("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Ws("Parts Bench", ["Focus Lens"]), ...Ws("Machine Bench", ["Laser", "Collider"]), ...Ws("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Ws("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Ws("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Ws("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Ws("Tool Bench", ["Mob Cage"]), ...Ws("Tool Bench", ["Pocket Terminal"]), ...Ws("Tool Bench", ["Comet Beacon"]), ...Ws("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function cs(ss) {
      var Ms;
      return null !== (Ms = Es[ss]) && void 0 !== Ms ? Ms : ["Workbench"]
    }

    function Ss(ss) {
      return cs(ss)[0]
    }
    as.slice(1).map(((ss, Ms) => `Core Tier ${Ms+2}`));
    var ps = qs(11282);
    const Hs = ["on", "hud", "off"];

    function Ks(ss) {
      return "on" === ss
    }
    const ns = "baf2RxRequest";

    function Is(ss, Ms) {
      for (var qs = arguments.length, Ps = new Array(qs > 2 ? qs - 2 : 0), as = 2; as < qs; as++) Ps[as - 2] = arguments[as];
      return {
        baf2RxAt: [ss[0], ss[1], ss[2]],
        baf2RxVerb: Ms,
        baf2RxArgs: Ps
      }
    }
    const ks = 2,
      xs = 4,
      Ls = 8,
      Ts = 16,
      ls = 32,
      As = 64,
      fs = 128,
      Rs = 256,
      ys = 512;
    var Cs = qs(450);
    const es = "Mob Farm",
      hs = {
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
      Ns = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      us = {
        1: 20,
        2: 60,
        3: 120
      },
      Vs = "Caged ",
      ws = " Spawner Block";

    function rs(ss) {
      return `lifeform:${(0,Cs.Te)(ss)}`
    }

    function ms(ss) {
      if (!ss) return null;
      if (ss.startsWith(Vs)) {
        const Ms = ss.slice(6);
        return Ns.includes(Ms) ? Ms : null
      }
      if (ss.endsWith(ws)) {
        const Ms = ss.slice(0, -14);
        return void 0 !== hs[Ms] ? Ms : null
      }
      return null
    }

    function sM(ss) {
      return !0 === ss.mobFarm
    }

    function MM(ss, Ms) {
      return us[hs[Ms]] * ss.opMs / 1e3
    }
    const qM = new Map;
    const PM = "baf2IslandsRequest",
      aM = "baf2CoopRequest";

    function YM(ss) {
      const Ms = as.findIndex((Ms => Ms.unlocks.includes(ss)));
      return Ms < 0 ? 1 : Ms + 1
    }

    function bM(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    var gM = qs(41480);
    const vM = "baf2TerminalRequest";

    function FM(ss, Ms) {
      const qs = "number" === typeof ss ? ss : "one" === ss ? 1 : "stack" === ss ? 99 : Ms;
      return Math.min(Ms, qs)
    }
    const zM = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function XM(ss) {
      return [0, 1, 2, 3].map((Ms => 0 !== (ss & 1 << Ms)))
    }

    function dM(ss) {
      const Ms = [];
      for (let qs = 8; qs + 2 < ss.length; qs += 3) Ms.push([ss[qs], ss[qs + 1], ss[qs + 2]]);
      return {
        focus: [ss[0], ss[1], ss[2]],
        lasers: XM(ss[3]),
        open: XM(ss[4]),
        live: XM(ss[5]),
        on: 1 === ss[6],
        state: zM[ss[7]],
        blockers: Ms
      }
    }
    const oM = "baf2ColRequest",
      BM = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      OM = [{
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
    const JM = "Biomass",
      iM = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function DM(ss) {
      return {
        input: JM,
        inputAmount: 1,
        output: ss,
        outputAmount: 1
      }
    }
    const tM = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      GM = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      ZM = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      UM = function(ss, Ms) {
        return {
          input: ss,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Ms,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      QM = function(ss, Ms) {
        return {
          ...UM(ss, Ms, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      WM = GM.map((ss => QM(ss, "Biomass", 2))),
      EM = {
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
          recipes: [UM("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), UM("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), UM("Raw Gold", "Gold Grit", 2), UM("Messy Stone", "Sand"), UM("Gravel", "Sand"), UM("Raw Voltite", "Voltite Dust", 2), UM("Moonstone", "Moonstone Dust", 4), UM("Wheat Seeds", "Fertiliser"), UM("Raw Uranium", "Uranium Grit", 2), QM("Mossy Messy Stone", "Sand"), ...WM],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [UM("Iron Grit", "Iron Bar"), UM("Copper Grit", "Copper Bar"), UM("Gold Grit", "Gold Bar"), UM("Raw Iron", "Iron Bar"), UM("Raw Copper", "Copper Bar"), UM("Raw Gold", "Gold Bar"), UM("Sand", "Glass"), UM("Messy Stone", "Stone"), ...Cs.td.map((ss => UM(ss, "Charcoal", 1, 4))), UM("Wheat", "Bread", 1, 2), ...GM.map(((ss, Ms) => QM(ss, ZM[Ms])))],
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
          recipes: [UM("Iron Bar", "Iron Plate"), UM("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [UM("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [UM("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [UM("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), UM("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), UM("Raw Gold", "Gold Grit", 3), UM("Raw Voltite", "Voltite Dust", 3), UM("Messy Stone", "Sand", 2), UM("Gravel", "Sand", 2), UM("Moonstone", "Moonstone Dust", 6), UM("Raw Uranium", "Uranium Grit", 3), QM("Mossy Messy Stone", "Sand", 2), ...WM],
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
          table: BM
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [UM("Coal", "Diamond", 1, 24), UM("Voltite Dust", "Moonstone", 1, 12)],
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
        ...gM.l
      },
      cM = {
        Crusher: [UM("Spent Pellet", "Glow Dust"), UM("Wheat Seeds", "Biomass"), UM("Wheat", "Biomass"), UM("Dead Bush", "Biomass"), UM("Dusk Moss", "Biomass"), UM("Rotten Flesh", "Biomass"), UM("Bone", "Biomass", 2)],
        "Shatter Mill": [UM("Spent Pellet", "Glow Dust"), UM("Wheat Seeds", "Biomass"), UM("Wheat", "Biomass"), UM("Dead Bush", "Biomass"), UM("Dusk Moss", "Biomass"), UM("Rotten Flesh", "Biomass"), UM("Bone", "Biomass", 2), ...Cs.td.map((ss => UM(ss, "Biomass")))],
        Smelter: [UM("Biomass", "Fertiliser", 2)],
        Press: [UM("Coal", "Graphite", 1, 4)]
      },
      SM = "Power Coupler",
      pM = "Advanced Coupler",
      HM = "Nova Coupler",
      KM = [{
        item: SM,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: pM,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: HM,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const nM = new Map;

    function IM(ss) {
      var Ms, qs;
      return null !== (Ms = null !== (qs = ss.fuelSlot) && void 0 !== qs ? qs : ss.couplerSlot) && void 0 !== Ms ? Ms : null
    }

    function kM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ss.couplable) throw new Error(`${ss.kind} takes no Power Coupler`);
      let qs = nM.get(ss);
      qs || (qs = [], nM.set(ss, qs));
      let Ps = qs[Ms];
      if (!Ps) {
        var as;
        const {
          divisor: Ys,
          powerPerS: bs
        } = KM[Ms - 1], gs = ss.opMs / Ys, vs = void 0 !== ss.fluidMade || void 0 !== ss.cryoMade ? ss.powerPerOp : bs * gs / 1e3;
        Ps = {
          ...ss,
          fuelSlot: null,
          couplerSlot: null !== (as = IM(ss)) && void 0 !== as ? as : void 0,
          opMs: gs,
          powerPerOp: vs,
          coupled: !0
        }, Ms > 1 && (Ps = {
          ...Ps,
          couplerLevel: Ms
        }), qs[Ms] = Ps
      }
      return Ps
    }
    const xM = new Map;
    const LM = new Map;

    function TM(ss, Ms) {
      if (null === Ms || (qs = Ms, !iM.includes(qs))) return ss;
      var qs;
      let Ps = LM.get(Ms);
      return Ps || (Ps = {
        ...ss,
        recipes: [DM(Ms)]
      }, LM.set(Ms, Ps)), Ps
    }

    function lM(ss) {
      return !0 === ss.synth
    }
    const AM = (ss, Ms, qs, Ps) => ({
        output: ss,
        outputAmount: Ms,
        tier: qs,
        inputs: Ps.map((ss => {
          let [Ms, qs] = ss;
          return {
            item: Ms,
            amount: qs
          }
        }))
      }),
      fM = Object.fromEntries([AM("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), AM("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), AM("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), AM("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), AM("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), AM("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), AM("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), AM("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), AM("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), AM("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), AM("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), AM("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), AM("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), AM("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), AM("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), AM("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), AM("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), AM("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), AM("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), AM("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), AM("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), AM("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), AM("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), AM("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), AM("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), AM("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), AM("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), AM("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), AM("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), AM("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ss => [ss.output, ss]))),
      RM = new Map;

    function yM(ss, Ms) {
      let qs = EM[ss];
      if (Ms.atomic && (qs = function(ss) {
          const Ms = cM[ss.kind];
          if (!Ms) return ss;
          let qs = xM.get(ss.kind);
          if (!qs) {
            const Ps = new Set(Ms.map((ss => ss.input))),
              as = ss.recipes.filter((ss => !Ps.has(ss.input)));
            qs = {
              ...ss,
              recipes: [...as, ...Ms]
            }, xM.set(ss.kind, qs)
          }
          return qs
        }(qs)), qs.synth) return TM(qs, Ms.taught);
      if (Ms.coupled && qs.couplable) return kM(qs, Ms.level);
      const Ps = qs.inputSlots && null !== Ms.taught ? fM[Ms.taught] : void 0;
      if (!Ps) return qs;
      const as = `${ss}|${Ps.output}`;
      let Ys = RM.get(as);
      return Ys || (Ys = {
        ...qs,
        bench: Ps
      }, RM.set(as, Ys)), Ys
    }
    const CM = ["Diamond", "Moonstone"];

    function eM(ss) {
      return new Set(ss.flatMap((ss => ss.bonus ? [ss.output, ss.bonus.item] : [ss.output])).filter((ss => !CM.includes(ss))))
    }
    const hM = Object.values(EM).flatMap((ss => ss.recipes));
    eM(hM.filter((ss => !0 !== ss.nuclear))), eM([...hM.filter((ss => !0 === ss.nuclear)), ...Object.values(cM).flat()]);

    function NM(ss) {
      return null === ss.inputSlot && void 0 === ss.inputSlots && void 0 === ss.powerMade && void 0 === ss.fluidMade && !ss.treeCutter && void 0 === ss.table
    }

    function uM(ss) {
      return !0 === ss.treeCutter
    }
    const VM = ["Voltite Cell"];

    function wM(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = ss.fuels) || void 0 === qs ? void 0 : qs.some((ss => VM.includes(ss)))) && void 0 !== Ms && Ms
    }
    const rM = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Cs.td.map((ss => [ss, 8e3]))),
        ...Object.fromEntries(Cs.ae.map((ss => [ss, 2e3]))),
        "Voltite Cell": 12e4
      },
      jM = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      mM = {
        "Uranium Deposit": 4e3
      };

    function sq(ss) {
      var Ms;
      return null !== (Ms = Object.keys(jM).find((Ms => jM[Ms] === ss))) && void 0 !== Ms ? Ms : null
    }

    function Mq(ss) {
      return tM.includes(ss)
    }

    function qq(ss) {
      return !0 !== ss.nuclear || gs()
    }
    var Pq = qs(436);
    var aq = qs(11354),
      Yq = qs(11293),
      bq = qs(11363),
      gq = qs(11352);
    const vq = "Reactor Controller",
      Fq = "Reactor Port",
      zq = "Battery Cell",
      Xq = ["fuel", "water", "waste"],
      dq = {
        fuel: Fq,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      oq = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Bq = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Oq = "Reactor Frame",
      Jq = "Reactor Glass",
      iq = {
        edge: [Oq],
        cap: [Jq, Fq],
        wall: [Jq, Fq],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [vq]
      },
      Dq = {
        edge: [zq],
        cap: [zq],
        wall: [zq],
        inside: [zq],
        ctrl: [zq]
      },
      tq = ["edge", "cap", "wall", "inside"],
      Gq = ["Reactor Slag"];

    function Zq(ss) {
      return Gq.includes(Uq(ss))
    }

    function Uq(ss) {
      const Ms = ss.indexOf("|");
      return Ms < 0 ? ss : ss.slice(0, Ms)
    }

    function Qq(ss) {
      return Uq(ss) === vq ? "reactor" : null
    }

    function Wq(ss) {
      return Uq(ss) !== Fq ? null : ss.endsWith("|Water") ? "water" : ss.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Eq(ss) {
      const Ms = Wq(ss);
      return null === Ms ? null : pq(dq[Xq[(Xq.indexOf(Ms) + 1) % Xq.length]], function(ss) {
        return ss.includes(cq)
      }(ss))
    }
    const cq = "|meta|rot1|Formed",
      Sq = new Set([Oq, Jq, Fq]);

    function pq(ss, Ms) {
      var qs;
      const Ps = Uq(ss);
      if (!Sq.has(Ps)) return ss;
      if (Ps !== Fq) return Ms ? Ps + cq : Ps;
      const as = null !== (qs = Wq(ss)) && void 0 !== qs ? qs : "fuel";
      return Ms ? "fuel" === as ? Ps + cq : `${Ps}${cq}|${"water"===as?"Water":"Waste"}` : dq[as]
    }

    function Hq(ss, Ms) {
      const qs = Vq(ss, Ms);
      if ("Air" === qs) return !1;
      const Ps = "reactor" === ss ? iq : Dq;
      return tq.some((ss => Ps[ss].includes(qs))) || "reactor" === ss && Gq.includes(qs)
    }

    function Kq(ss) {
      return Bq[ss]
    }

    function nq(ss) {
      var Ms;
      return null !== (Ms = oq[ss]) && void 0 !== Ms ? Ms : oq[1]
    }

    function Iq(ss) {
      const [Ms, , qs] = nq(ss);
      return [qs, 0, -Ms]
    }

    function kq(ss, Ms, qs, Ps, as, Ys) {
      return {
        ctrl: [ss[0], ss[1], ss[2]],
        rot: oq[Ms] ? Ms : 1,
        w: qs,
        h: Ps,
        d: as,
        cu: Ys[0],
        cv: Ys[1]
      }
    }

    function xq(ss, Ms) {
      return "reactor" === ss ? [Math.floor((Ms - 1) / 2), 0] : [0, 0]
    }

    function Lq(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss.rot;
      if (qs === ss.w && Ps === ss.h && as === ss.d && Ys === ss.rot) return ss;
      const [bs] = xq(Ms, ss.w);
      if (ss.cu === bs && ss.cv <= 1) return kq(ss.ctrl, Ys, qs, Ps, as, xq(Ms, qs));
      const gs = (ss, Ms) => Math.max(1, Math.min(Ms, ss));
      return kq(ss.ctrl, Ys, qs, Ps, as, [gs(ss.cu, qs - 2), 0 === ss.cv ? 0 : gs(ss.cv, Ps - 2)])
    }
    const Tq = 11,
      lq = 2 * Tq + 1;
    new Uint8Array(lq * lq * lq);

    function Aq(ss) {
      return ss.w * ss.h * ss.d
    }

    function fq(ss) {
      const Ms = Iq(ss.rot);
      return [ss.ctrl[0] - Ms[0] * ss.cu, ss.ctrl[1] - ss.cv, ss.ctrl[2] - Ms[2] * ss.cu]
    }

    function Rq(ss) {
      return ss.cv * ss.d * ss.w + ss.cu
    }

    function yq(ss, Ms) {
      const qs = Ms % ss.w,
        Ps = Math.floor(Ms / ss.w) % ss.d;
      return [qs, Math.floor(Ms / (ss.w * ss.d)), Ps]
    }

    function Cq(ss, Ms) {
      const [qs, Ps, as] = yq(ss, Ms), Ys = fq(ss), bs = nq(ss.rot), gs = Iq(ss.rot);
      return [Ys[0] + gs[0] * qs - bs[0] * as, Ys[1] + Ps, Ys[2] + gs[2] * qs - bs[2] * as]
    }

    function eq(ss, Ms) {
      const qs = fq(ss),
        Ps = nq(ss.rot),
        as = Iq(ss.rot),
        Ys = Ms[0] - qs[0],
        bs = Ms[2] - qs[2],
        gs = Ys * as[0] + bs * as[2],
        vs = -(Ys * Ps[0] + bs * Ps[2]),
        Fs = Ms[1] - qs[1];
      return gs < 0 || gs >= ss.w || Fs < 0 || Fs >= ss.h || vs < 0 || vs >= ss.d ? -1 : (Fs * ss.d + vs) * ss.w + gs
    }

    function hq(ss, Ms) {
      if (Ms === Rq(ss)) return "ctrl";
      const [qs, Ps, as] = yq(ss, Ms), Ys = 0 === Ps || Ps === ss.h - 1, bs = Number(0 === qs || qs === ss.w - 1) + Number(Ys) + Number(0 === as || as === ss.d - 1);
      return bs >= 2 ? "edge" : 1 === bs ? Ys ? "cap" : "wall" : "inside"
    }

    function Nq(ss, Ms) {
      const [qs, Ps, as] = yq(ss, Ms);
      return 0 === qs || qs === ss.w - 1 || 0 === Ps || Ps === ss.h - 1 || 0 === as || as === ss.d - 1 ? -1 : ((Ps - 1) * (ss.d - 2) + (as - 1)) * (ss.w - 2) + (qs - 1)
    }

    function uq(ss, Ms) {
      const qs = ss.w - 2,
        Ps = ss.d - 2,
        as = Ms % qs + 1,
        Ys = Math.floor(Ms / qs) % Ps + 1;
      return ((Math.floor(Ms / (qs * Ps)) + 1) * ss.d + Ys) * ss.w + as
    }

    function Vq(ss, Ms) {
      const qs = Uq(Ms);
      return "reactor" === ss && qs === vq ? Oq : qs
    }

    function wq(ss, Ms, qs) {
      const Ps = "ctrl" === Ms ? Uq(qs) : Vq(ss, qs);
      return ("reactor" === ss ? iq : Dq)[Ms].includes(Ps) ? "ok" : "Air" === Ps ? "missing" : Hq(ss, qs) ? "wrong" : "blocked"
    }

    function rq(ss, Ms) {
      return "battery" === ss ? zq : "inside" === Ms ? null : function(ss, Ms) {
        if ("inside" === Ms || "ctrl" === Ms || "battery" === ss) return null;
        return "edge" === Ms ? Oq : Jq
      }(ss, Ms)
    }
    const jq = {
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
      mq = "Collider",
      sP = "Laser",
      MP = "Star Alloy",
      qP = "Glow Dust",
      PP = [mq, "_Collider Focus"];

    function aP(ss) {
      return PP.indexOf(Uq(ss))
    }

    function YP(ss) {
      return Uq(ss) === sP
    }

    function bP(ss) {
      return [
        [ss[0], ss[1], ss[2]],
        [ss[0], ss[1] + 1, ss[2]]
      ]
    }
    const gP = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function vP(ss, Ms, qs) {
      const Ps = gP[Ms];
      return [ss[0] + Ps[0] * qs, ss[1], ss[2] + Ps[2] * qs]
    }

    function FP(ss, Ms) {
      if (Ms[1] !== ss[1]) return null;
      const qs = Ms[0] - ss[0],
        Ps = Ms[2] - ss[2];
      if (0 !== qs === (0 !== Ps)) return null;
      const as = Math.abs(qs + Ps);
      if (as > jq.LASER_D) return null;
      return {
        dir: Ps < 0 ? 0 : qs > 0 ? 1 : Ps > 0 ? 2 : 3,
        Qz: as
      }
    }

    function zP(ss, Ms, qs) {
      const Ps = Ms => Math.abs(ss[0] - Ms[0]) <= 1 && Math.abs(ss[1] - Ms[1]) <= 1;
      return Ps(Ms) || Ps(qs)
    }

    function XP(ss, Ms) {
      return function(ss, Ms, qs, Ps) {
        return [0, 1, 2, 3].map((as => {
          for (let Ys = 1; Ys <= jq.LASER_D; Ys++) {
            const bs = vP(ss, as, Ys);
            if (zP([bs[0], bs[2]], Ms, qs) || !Ps(bs)) return !1
          }
          return !0
        }))
      }(bP(ss)[1], Ms.spawnXZ, Ms.coreXZ, (ss => ss[1] >= aq.q && ss[1] < aq.q + aq.u && ss[0] >= Ms.minXZ[0] && ss[0] <= Ms.maxXZ[0] && ss[2] >= Ms.minXZ[1] && ss[2] <= Ms.maxXZ[1]))
    }
    const dP = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function oP(ss) {
      return Math.max(48 + 16 * ss, Ds(ss).machineAllowance)
    }
    const BP = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function OP(ss) {
      const Ms = ss.split("|")[0];
      return BP.includes(Ms) ? "Solar Panel" : Ms === bq.b ? "Fluid Pipe" : aP(Ms) >= 0 ? "Collider" : (qs = Ms, dP.includes(qs) ? Ms : null);
      var qs
    }
    const JP = "buildAFactory2Game:solarPanelDescription";
    const iP = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function DP(ss, Ms) {
      var qs;
      return null !== (qs = iP.find((qs => {
        var Ps;
        return (null !== (Ps = ss.level(qs)) && void 0 !== Ps ? Ps : 0) >= Ms
      }))) && void 0 !== qs ? qs : null
    }
    const tP = "buildAFactory2Game:";
    let GP = null;
    const ZP = {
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
      UP = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      QP = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      WP = {
        "Loot Chest": `${tP}lookRuinChestName`
      };

    function EP(ss, Ms) {
      var qs, Ps, as;
      let Ys = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ms;
      if ("Solar Panel" === OP(Ms)) return {
        name: (0, Cs._e)(ss.displayName("Solar Panel")),
        detail: JP,
        detailItem: null
      };
      const bs = Ms.endsWith(" Ore"),
        vs = (GP ??= new Set([...Object.keys((0, Yq.g)()), ...Object.keys((0, bq.q)())].map((ss => ss.split("|")[0]))), GP).has(Ms),
        Fs = bs || vs ? null : function(ss) {
          var Ms;
          return ss.endsWith(" Log") && !ss.startsWith("Barkless ") ? "lookLog" : ss.endsWith(" Sapling") ? "lookSapling" : ss.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Ms = ZP[ss]) && void 0 !== Ms ? Ms : null
        }(Ms);
      if (!ss.isBlock(Ms) || !bs && !vs && null === Fs) return null;
      const zs = null !== (qs = WP[Ms]) && void 0 !== qs ? qs : (0, Cs.qc)(Ms, null !== (Ps = ss.displayName(Ys)) && void 0 !== Ps ? Ps : ss.displayName(Ms));
      if (null !== Fs) return {
        name: zs,
        detail: `${tP}${Fs}`,
        detailItem: null
      };
      const Xs = null !== (as = UP[Ms]) && void 0 !== as ? as : gs() ? QP[Ms] : void 0;
      if (vs && void 0 !== Xs) return {
        name: zs,
        detail: `${tP}${Xs}`,
        detailItem: null
      };
      const ds = jM[Ms];
      if (void 0 !== ds) return {
        name: zs,
        detail: `${tP}lookDeposit`,
        detailItem: (0, Cs.qc)(ds, ss.displayName(ds))
      };
      const os = ss.harvestLevel(Ms);
      if (bs && "rock" === ss.harvestType(Ms) && 0 !== os) {
        const Ms = DP(ss, null !== os && void 0 !== os ? os : 0);
        if (Ms === iP[0]) return {
          name: zs,
          detail: `${tP}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Ms) return {
          name: zs,
          detail: `${tP}lookPickaxe`,
          detailItem: (0, Cs.qc)(Ms, ss.displayName(Ms))
        }
      }
      return {
        name: zs,
        detail: (0, Cs._e)(ss.description(Ms)),
        detailItem: null
      }
    }

    function cP(ss) {
      return ss < aq.q - 24
    }
    const SP = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const pP = "Wrench",
      HP = "Nova Wrench";

    function KP(ss) {
      return ss === pP || ss === HP
    }
    const nP = [...aq.G, "Belt Lift", "Belt Drop"];
    const IP = ["Belt Lift", "Belt Drop"],
      kP = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function xP(ss) {
      return ss.split("|")[0]
    }

    function LP(ss) {
      const Ms = /\|rot(\d)/.exec(ss);
      return Ms ? Number(Ms[1]) : 1
    }

    function TP(ss) {
      return ss % 4 + 1
    }

    function lP(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Ms && "" === qs ? ss : `${ss}|meta|rot${Ms}${qs}`
    }

    function AP(ss) {
      return xP(ss) === aq.B ? (0, aq.O)(ss) ? "gateRight" : "gateLeft" : (0, aq.S)(ss)
    }

    function fP(ss) {
      const Ms = xP(ss),
        qs = LP(ss);
      if (aq.G.includes(Ms)) return (0, aq.I)(Ms, TP(qs), null);
      if (Ms === aq.i) return (0, aq.X)(TP(qs), (0, aq.R)(ss));
      if (Ms === aq.C) {
        const Ps = kP[(0, aq.S)(ss)];
        return null === Ps ? lP(Ms, TP(qs)) : lP(Ms, qs, aq.D[Ps])
      }
      return Ms === aq.B ? (0, aq.O)(ss) ? lP(Ms, TP(qs)) : lP(Ms, qs, aq.o) : gq.d.includes(Ms) && !IP.includes(Ms) || Mq(Ms) ? lP(Ms, TP(qs)) : null
    }

    function RP(ss) {
      return gq.d.includes(ss) || Mq(ss) || null !== OP(ss)
    }

    function yP(ss) {
      return "Solar Panel" === OP(ss)
    }
    const CP = "buildAFactory2Game:",
      eP = {
        leftFront: `${CP}lookSplitDetail_leftFront`,
        frontRight: `${CP}lookSplitDetail_frontRight`,
        gateRight: `${CP}lookGateDetail_gateRight`
      };

    function hP(ss, Ms) {
      var qs;
      let Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const as = AP(ss),
        Ys = null === as ? null : `${CP}${as.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${as}`,
        bs = null === as ? null : null !== (qs = eP[as]) && void 0 !== qs ? qs : null;
      if (KP(Ms) && Ps) {
        const qs = xP(ss);
        return Ms === HP && gs() && function(ss) {
          return nP.includes(xP(ss))
        }(ss) ? {
          mode: Ys,
          detail: bs,
          next: `${CP}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Ys,
          detail: bs,
          next: RP(qs) && !yP(qs) ? `${CP}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const vs = KP(Ms) ? fP(ss) : null;
      if (null === vs) return {
        mode: Ys,
        detail: bs,
        next: null,
        nextState: null
      };
      const Fs = AP(vs);
      return null === Fs || LP(vs) !== LP(ss) ? {
        mode: Ys,
        detail: bs,
        next: `${CP}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Ys,
        detail: bs,
        next: `${CP}lookWrenchNext`,
        nextState: `${CP}lookWrenchState_${Fs}`
      }
    }
    const NP = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const uP = "Arc Caster",
      VP = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      wP = (Object.values(VP), "Jet Chestplate"),
      rP = "Nova Jet Chestplate",
      jP = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      mP = Object.values(jP);

    function sa(ss, Ms, qs) {
      return Math.min(function(ss) {
        return gs() && Xs(ss) >= 5 ? 20 : 10
      }(qs), Math.floor(function(ss, Ms) {
        return Math.max(0, ss) + (gs() ? Math.max(0, Ms) : 0)
      }(ss, Ms) / 5))
    }

    function Ma(ss, Ms, qs) {
      const Ps = sa(Ms, qs, ss),
        as = Xs(ss),
        Ys = (as >= 3 ? 55 : as >= 1 ? 50 : ss >= 8 ? 45 : 30) + Ps,
        bs = Math.max(100 + Ps, 2 * Ys);
      return {
        arcDamage: Ys,
        arcPierce: ss >= 7 ? 2 : 1,
        arcChain: ss >= 10,
        barrierMax: (as >= 4 ? 100 : as >= 2 ? 90 : ss >= 9 ? 80 : ss >= 6 ? 60 : 40) + 5 * Ps,
        barrierRegenPerS: as >= 5 ? 20 : ss >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Ps,
        novaShieldRegenPerS: 32,
        bladeDamage: bs,
        bladePunch: Math.round(.5 * bs),
        forgeRank: Ps
      }
    }
    const qa = {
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
    var Pa = qs(39765),
      aa = qs(3844),
      Ya = qs(3841),
      ba = qs(25),
      ga = qs(1985),
      va = qs(1345),
      Fa = qs.n(va);

    function za(ss) {
      return !0 === ss.field
    }
    const Xa = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function da(ss) {
      return Xa.has(ss) ? `buildAFactory2Game:itemPlural_${(0,Cs.Te)(ss)}` : null
    }
    var oa = qs(1467),
      Ba = qs(1713),
      Oa = qs(2500),
      Ja = qs(2334),
      ia = qs(1745),
      Da = qs(39762),
      ta = qs(28),
      Ga = qs(39760),
      Za = qs(41539);
    const Ua = "baf2QuestView",
      Qa = "baf2PlayerY",
      Wa = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Ea {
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
      set(ss, Ms) {
        var qs, Ps, as, Ys, bs, gs, vs, Fs;
        const zs = JSON.stringify(ss.baf2QuestName) === JSON.stringify(this.view.name),
          Xs = new Set(this.view.rows.filter((ss => ss.done)).map((ss => ss.id))),
          ds = new Set(this.view.rows.filter((ss => ss.justFinished)).map((ss => ss.id))),
          os = ss.baf2QuestSide,
          Bs = null !== os && !0 === ss.baf2QuestSideFocus;
        let Os = !1,
          is = 0;
        const Ds = ss.baf2QuestSteps.map((ss => {
            const Ms = ka(ss, Wa.has(ss[0]) ? ss[0] : "" + is++),
              qs = zs && Ms.done && !Xs.has(Ms.id);
            return Ms.justFinished = qs || zs && Ms.done && ds.has(Ms.id), Os ||= qs, Ms
          })),
          ts = Ia(Ds);
        ts >= 0 && !Bs && (Ds[ts].current = !0);
        const Gs = !zs && null !== ss.baf2QuestName,
          Zs = JSON.stringify(os && [os[0], os[1]]),
          Us = Zs === JSON.stringify(null !== (qs = null === (Ps = this.view.side) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null),
          Qs = null !== os && !this.sidesSeen.has(Zs);
        Qs && this.sidesSeen.add(Zs), this.serverTutorial = null !== (as = ss.baf2QuestTutorial) && void 0 !== as ? as : "on", (null !== (Ys = ss.baf2QuestTutorialSeq) && void 0 !== Ys ? Ys : 0) >= this.pickSeq && this.endPick();
        const Ws = !zs || !Us || ss.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ss.baf2QuestName,
          rows: Ds,
          reward: ss.baf2QuestReward,
          goal: ss.baf2QuestGoal,
          pulse: this.view.pulse + (Os || Gs ? 1 : 0),
          itemNames: Ms,
          side: os && {
            name: [os[0], os[1]],
            row: {
              ...ka(os[2], "side"),
              current: Bs
            },
            goal: null !== (bs = os[3]) && void 0 !== bs ? bs : null
          },
          sideCameUpAt: Qs ? Date.now() : this.view.sideCameUpAt,
          tier: ss.baf2QuestTier,
          core: ss.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (gs = ss.baf2QuestAlso) && void 0 !== gs ? gs : [],
          depth: null !== (vs = ss.baf2QuestDepth) && void 0 !== vs ? vs : null,
          tutorial: null !== (Fs = this.pickedTutorial) && void 0 !== Fs ? Fs : this.serverTutorial,
          tutorialKnown: !0
        }, this.ez(), Os && this.scheduleClear(), Ws && this.requestBook()
      }
      setTutorial(ss) {
        return this.endPick(), this.pickedTutorial = ss, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.ez()
        }), Za.b), this.view = {
          ...this.view,
          tutorial: ss
        }, this.ez(), this.pickSeq
      }
      onPlayerY(ss) {
        const Ms = Math.floor(ss);
        Ms !== this.playerY && (this.playerY = Ms, this.view.depth && ta.l.ez(Qa, Ms))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ss) {
        this.view = {
          ...this.view,
          chapters: ss.baf2BookChapters
        }, this.ez()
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
          }, this.ez()
        }), 2400)
      }
      ez() {
        ta.l.ez(Ua, this.view, !0)
      }
    }

    function ca(ss, Ms) {
      return ss.sideCameUpAt > 0 && Ms - ss.sideCameUpAt < 2400
    }

    function Sa(ss) {
      return (null === ss.name || pa(ss)) && null === ss.side && null !== ss.chapters
    }

    function pa(ss) {
      var Ms;
      return "quest_forgeOngoing" === (null === (Ms = ss.name) || void 0 === Ms ? void 0 : Ms[0])
    }

    function Ha(ss) {
      return ss.filter((ss => !Wa.has(ss.key)))
    }

    function Ka(ss) {
      return ss.key.startsWith("stepCraft")
    }

    function na(ss, Ms) {
      const qs = new Set,
        Ps = ss.side ? [...ss.rows, ss.side.row] : ss.rows;
      for (const Ys of Ps)
        if (!Ys.done) {
          !Ys.item || Ms && !Ka(Ys) || qs.add(Ys.item);
          for (const [ss, Ms, Ps] of null !== (as = Ys.chips) && void 0 !== as ? as : []) {
            var as;
            Ms < Ps && qs.add(ss)
          }
        } return qs
    }

    function Ia(ss) {
      const Ms = ss.findIndex((ss => !ss.done && !ss.away));
      return Ms >= 0 ? Ms : ss.findIndex((ss => !ss.done))
    }

    function ka(ss, Ms) {
      let [qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs] = ss;
      return {
        id: Ms,
        key: qs,
        params: Ps,
        item: as,
        amount: Ys,
        total: bs,
        done: gs,
        chips: null !== vs && void 0 !== vs ? vs : null,
        current: !1,
        away: !0 === Fs,
        madeFor: null !== zs && void 0 !== zs ? zs : [],
        also: null !== Xs && void 0 !== Xs ? Xs : [],
        justFinished: !1
      }
    }
    const xa = "baf2QuestItems",
      La = new Set;
    let Ta = new Set,
      la = null;

    function Aa(ss) {
      const Ms = Ks(ss.tutorial),
        qs = Ms ? na(ss, !0) : La;
      "inventory" === ba.d.get("openInGameMenuName") ? (la = null, (0, Ga.t)(qs)) : la = qs;
      const Ps = Ms ? na(ss, !1) : La;
      (0, Da.d)(Ps, Ta) || (Ta = Ps, ta.l.ez(xa, Ta))
    }

    function fa() {
      return (0, ia.b)(xa, (() => Ta))
    }
    var Ra = qs(41543);
    const ya = [{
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

    function Ca(ss, Ms) {
      return [`Deposit Seed (${ss})`, {
        item: jM[`${ss} Deposit`],
        amount: Ms
      }]
    }
    const ea = Object.fromEntries([Ca("Coal", 8), Ca("Iron", 8), Ca("Copper", 8), Ca("Gold", 6), Ca("Voltite", 4), Ca("Uranium", 4)]),
      ha = "Relay Coil",
      Na = new Map;

    function ua(ss) {
      let Ms = Na.get(ss);
      if (!Ms) {
        const qs = Math.max(1, ss);
        Ms = ya.filter((ss => {
          var Ms;
          return qs >= ss.fromTier && qs <= (null !== (Ms = ss.untilTier) && void 0 !== Ms ? Ms : 1 / 0)
        })).map((ss => ss.later && qs >= ss.later.tier ? {
          ...ss,
          weight: ss.later.weight
        } : ss)), Na.set(ss, Ms)
      }
      return Ms
    }

    function Va(ss) {
      return ua(ss).some((ss => {
        let {
          item: Ms
        } = ss;
        return Ms === ha
      }))
    }

    function wa(ss) {
      return ss.startsWith("Deposit Seed (")
    }

    function ra(ss, Ms) {
      const qs = ua(ss);
      return Ms ? qs.filter((ss => Ms(ss.item))) : qs
    }

    function ja(ss) {
      return ss.reduce(((ss, Ms) => ss + Ms.weight), 0)
    }

    function ma(ss, Ms) {
      const qs = ra(ss, Ms),
        Ps = ja(qs);
      return qs.map((ss => ({
        find: ss,
        chance: ss.weight / Ps
      })))
    }
    const sY = 6e4,
      MY = new Intl.NumberFormat("en-US");

    function qY(ss, Ms) {
      const qs = ss >= 10 ? Math.round(ss) : Math.round(10 * ss) / 10;
      return 0 === qs ? "0" : `${Ms}${MY.format(qs)}`
    }

    function PY(ss) {
      return ss < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? MY.format(ss) : ss < 1e6 ? `${ss<1e5?Math.floor(ss/100)/10:Math.floor(ss/1e3)}k` : Math.floor(ss / 1e5) / 10 + "M"
    }

    function aY(ss) {
      return ss < 0 ? "\u2212" + -ss : String(ss)
    }

    function YY(ss, Ms) {
      const qs = Math.max(1, Math.round(Ms));
      if (qs < 60) return ss("buildAFactory2Game:durationSeconds", {
        seconds: String(qs)
      });
      const Ps = Math.round(qs / 60);
      if (Ps < 60) return ss("buildAFactory2Game:durationMinutes", {
        minutes: String(Ps)
      });
      const as = String(Math.floor(Ps / 60));
      return Ps % 60 === 0 ? ss("buildAFactory2Game:durationWholeHours", {
        hours: as
      }) : ss("buildAFactory2Game:durationHours", {
        hours: as,
        minutes: String(Ps % 60)
      })
    }
    var bY = qs(41548),
      gY = qs(1552);

    function vY(ss, Ms) {
      return null !== ss && ss > Ms + 1
    }

    function FY(ss) {
      const Ms = 100 * ss;
      return String(Ms <= 0 || Ms >= 1 ? Math.round(Ms) : Math.max(.1, Math.round(10 * Ms) / 10))
    }

    function zY(ss) {
      let {
        item: Ms,
        amount: qs
      } = ss;
      return (0, gY.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, gY.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), qs > 1 && (0, gY.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", qs]
        })]
      })
    }

    function XY(ss) {
      let {
        label: Ms,
        names: qs
      } = ss;
      const [as, Ys] = (0, Ps.useState)(!1), bs = qs.join(" / ");
      return (0, gY.jsxs)(gY.Fragment, {
        children: [(0, gY.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: bs,
          "aria-expanded": as,
          onClick: () => {
            Ys(!as)
          },
          children: Ms
        }), as && (0, gY.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: bs
        })]
      })
    }

    function dY(ss) {
      let {
        tier: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), {
        key: Ps,
        params: as
      } = os(Ms, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Ys = qs(`buildAFactory2Game:${Ps}`, as);
      return (0, gY.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, gY.jsx)(Ba.c, {
          name: "lock"
        }), Ys]
      })
    }
    const oY = (0, Ps.createContext)(null);

    function BY() {
      const {
        t: ss
      } = (0, oa.H)(), Ms = (0, Ps.useContext)(oY);
      return (0, Ps.useEffect)((() => null === Ms || void 0 === Ms ? void 0 : Ms()), [Ms]), (0, gY.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ss("buildAFactory2Game:recipeForQuest"),
        "aria-label": ss("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function OY(ss) {
      let {
        title: Ms,
        count: qs,
        children: as,
        startOpen: Ys = !0
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), [gs, vs] = (0, Ps.useState)((() => Ys && !(0, bY.d)())), [Fs, zs] = (0, Ps.useState)(0), Xs = (0, Ps.useCallback)((() => (zs((ss => ss + 1)), () => {
        zs((ss => ss - 1))
      })), []);
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2Recipes", {
          Open: gs
        }),
        children: [(0, gY.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            vs(!gs)
          },
          "aria-expanded": gs,
          children: [bs("buildAFactory2Game:recipesToggle", {
            title: Ms,
            count: String(qs)
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: gs ? "\u25be" : "\u25b8"
          })]
        }), gs && (0, gY.jsxs)(oY.Provider, {
          value: Xs,
          children: [(0, gY.jsx)("ul", {
            className: "Baf2RecipeList",
            children: as
          }), Fs > 0 && (0, gY.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, gY.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), bs("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const JY = "buildAFactory2Game:",
      iY = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const DY = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      tY = {
        "Uranium Grit": Ys,
        "Raw Uranium": Ys
      };

    function GY(ss) {
      var Ms;
      return null !== (Ms = tY[ss]) && void 0 !== Ms ? Ms : Math.max(YM(ss), DY[ss] ? YM(DY[ss]) : 1, function(ss) {
        const Ms = as.findIndex((Ms => Ms.cost.some((Ms => Ms.item === ss))));
        return Ms > Ys ? Ms : 1
      }(ss))
    }

    function ZY(ss, Ms) {
      return UY(Ms) ? GY(Ms) : function(ss) {
        if (iY.has(ss)) return 1;
        const Ms = as.findIndex((Ms => Ms.newDeposits.some((Ms => {
          let {
            block: qs
          } = Ms;
          return qs === ss
        }))));
        return Ms < 0 ? 1 : Ms + 1
      }(ss)
    }

    function UY(ss) {
      return ss in tY || Xs(GY(ss)) > 0
    }

    function QY(ss, Ms) {
      return yM(ss, {
        coupled: !1,
        taught: null,
        atomic: gs() && Ms >= 11
      }).recipes
    }

    function WY(ss, Ms) {
      const qs = ds(ss, Ms, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xs(ss) > 0);
      return "open" === qs || "locked" === qs
    }

    function EY(ss, Ms) {
      return ss.map(((ss, qs) => ({
        value: ss,
        idx: qs,
        tier: Ms(ss)
      }))).sort(((ss, Ms) => ss.tier - Ms.tier || ss.idx - Ms.idx)).map((ss => {
        let {
          value: Ms
        } = ss;
        return Ms
      }))
    }

    function cY(ss, Ms, qs) {
      const Ps = ds(ss, Ms);
      if ("hidden" === Ps || "open" === Ps) return null;
      if ("teaser" === Ps) return {
        tag: {
          translationKey: `${JY}${qs?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${JY}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const as = os(ss, {
          tier: qs ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Ys = os(ss, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${JY}${as.key}`,
          params: as.params
        },
        reason: {
          translationKey: `${JY}${Ys.key}`,
          params: Ys.params
        }
      }
    }

    function SY(ss) {
      return !wa(ss)
    }

    function pY(ss) {
      let {
        seconds: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)();
      return (0, gY.jsx)(OY, {
        title: qs("buildAFactory2Game:recipesCuts", {
          seconds: Ms
        }),
        count: 1,
        children: (0, gY.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, gY.jsx)(zY, {
            item: "Maple Sapling",
            amount: 1
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gY.jsx)(zY, {
            item: "Maple Log",
            amount: 1
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipeName",
            children: qs("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function HY(ss) {
      let {
        fertilised: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)();
      return (0, gY.jsxs)(OY, {
        title: qs("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, gY.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, gY.jsx)(zY, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gY.jsx)(zY, {
            item: "Wheat",
            amount: 1
          }), (0, gY.jsx)(zY, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipeName",
            children: qs("buildAFactory2Game:recipeField")
          })]
        }), (0, gY.jsxs)("li", {
          className: Fa()("Baf2Recipe", {
            InUse: Ms
          }),
          children: [(0, gY.jsx)(zY, {
            item: "Fertiliser",
            amount: 1
          }), (0, gY.jsx)("span", {
            className: "Baf2RecipeName",
            children: qs("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function KY(ss) {
      let {
        tier: Ms,
        seconds: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = function(ss) {
        return ss >= 5 ? OM : BM
      }(Ms);
      return (0, gY.jsx)(OY, {
        title: Ps("buildAFactory2Game:recipesBringsUp", {
          seconds: qs
        }),
        count: as.length,
        children: as.map((ss => {
          let {
            item: Ms,
            chance: qs
          } = ss;
          return (0, gY.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, gY.jsx)(zY, {
              item: Ms,
              amount: 1
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(Ps, Ms)
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Ps("buildAFactory2Game:recipeChance", {
                percent: FY(qs)
              })
            })]
          }, Ms)
        }))
      })
    }

    function nY(ss) {
      let {
        tier: Ms,
        seconds: qs,
        noSeeds: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), Ys = fa(), bs = ma(Ms, Ps ? SY : void 0), gs = Ps && ma(Ms).length > bs.length, vs = Va(Ms);
      return (0, gY.jsxs)(OY, {
        title: as("buildAFactory2Game:recipesRecycles", {
          seconds: qs
        }),
        count: bs.length,
        children: [bs.map((ss => {
          let {
            find: Ms,
            chance: qs
          } = ss;
          return (0, gY.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Ys.has(Ms.item) && (0, gY.jsx)(BY, {}), (0, gY.jsx)(zY, {
              item: Ms.item,
              amount: Ms.amount
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(as, Ms.item)
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: as("buildAFactory2Game:recipeChance", {
                percent: FY(qs)
              })
            })]
          }, Ms.item)
        })), gs && (0, gY.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gY.jsx)("span", {
            className: "Baf2RecipeName",
            children: as("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), vs && (0, gY.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gY.jsx)("span", {
            className: "Baf2RecipeName",
            children: as("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function IY(ss) {
      let {
        tier: Ms,
        seconds: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = Object.entries(ea).filter((ss => {
        let [, {
          item: qs
        }] = ss;
        return WY(GY(qs), Ms, UY(qs))
      }));
      return (0, gY.jsx)(OY, {
        title: Ps("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: qs
        }),
        count: as.length,
        children: as.map((ss => {
          let [Ms, {
            item: qs,
            amount: as
          }] = ss;
          return (0, gY.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, gY.jsx)(zY, {
              item: Ms,
              amount: 1
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gY.jsx)(zY, {
              item: qs,
              amount: as
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(Ps, qs)
            })]
          }, Ms)
        }))
      })
    }

    function kY(ss) {
      let {
        tier: Ms,
        seconds: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = fa(), Ys = EY(Object.entries(jM).filter((ss => {
        let [qs, Ps] = ss;
        return WY(ZY(qs, Ps), Ms, UY(Ps))
      })), (ss => {
        let [Ms, qs] = ss;
        return ZY(Ms, qs)
      }));
      return (0, gY.jsx)(OY, {
        title: Ps("buildAFactory2Game:recipesDigs", {
          seconds: qs
        }),
        count: Ys.length,
        children: Ys.map((ss => {
          let [qs, Ys] = ss;
          const bs = ZY(qs, Ys),
            gs = bs > Ms ? bs : null,
            vs = mM[qs],
            Fs = null === gs && as.has(Ys);
          return (0, gY.jsxs)("li", {
            className: Fa()("Baf2Recipe", {
              Locked: null !== gs,
              Far: vY(gs, Ms)
            }),
            children: [Fs && (0, gY.jsx)(BY, {}), (0, gY.jsx)(zY, {
              item: qs,
              amount: 1
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gY.jsx)(zY, {
              item: Ys,
              amount: 1
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(Ps, Ys)
            }), void 0 !== vs && (0, gY.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Ps("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / vs)
              })
            }), null !== gs && (0, gY.jsx)(dY, {
              tier: gs
            })]
          }, qs)
        }))
      })
    }

    function xY(ss) {
      var Ms;
      let {
        def: qs,
        seconds: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)();
      return (0, gY.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gY.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Ms = qs.fuels) && void 0 !== Ms ? Ms : []).map((ss => (0, gY.jsx)(zY, {
            item: ss,
            amount: 1
          }, ss))), (0, gY.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, gY.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gY.jsx)(Ba.c, {
              name: "bolt"
            }), as("buildAFactory2Game:recipePower", {
              power: bM(qs.powerMade),
              seconds: Ps
            })]
          })]
        })
      })
    }

    function LY(ss) {
      let {
        def: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)();
      return (0, gY.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gY.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gY.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gY.jsx)(Ba.c, {
              name: "bolt"
            }), qs("buildAFactory2Game:recipeMixer", {
              cryo: qY((0, gM.O)(Ms, Ms.cryoMade), "")
            })]
          })
        })
      })
    }

    function TY(ss) {
      let {
        def: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)();
      return (0, gY.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, gY.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, gY.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, gY.jsx)(Ba.c, {
              name: "bolt"
            }), qs("buildAFactory2Game:recipeCondenser", {
              power: qY((0, gM.O)(Ms, Ms.powerPerOp), ""),
              water: qY((0, gM.O)(Ms, Ms.fluidMade), "")
            })]
          })
        })
      })
    }

    function lY(ss) {
      let {
        kind: Ms,
        def: qs,
        input: Ps,
        tier: as,
        noSeeds: Ys = !1
      } = ss;
      const bs = String(qs.opMs / 1e3);
      return uM(qs) ? (0, gY.jsx)(pY, {
        seconds: bs
      }) : qs.field ? (0, gY.jsx)(HY, {
        fertilised: null !== Ps
      }) : qs.table ? (0, gY.jsx)(KY, {
        tier: as,
        seconds: bs
      }) : qs.recycles ? (0, gY.jsxs)(gY.Fragment, {
        children: [(0, gY.jsx)(nY, {
          tier: as,
          seconds: bs,
          noSeeds: Ys
        }), (0, gY.jsx)(IY, {
          tier: as,
          seconds: bs
        })]
      }) : NM(qs) ? (0, gY.jsx)(kY, {
        tier: as,
        seconds: bs
      }) : void 0 !== qs.fluidMade ? (0, gY.jsx)(TY, {
        def: qs
      }) : void 0 !== qs.cryoMade ? (0, gY.jsx)(LY, {
        def: qs
      }) : void 0 !== qs.powerMade ? (0, gY.jsx)(xY, {
        def: qs,
        seconds: bs
      }) : (0, gY.jsx)(AY, {
        kind: Ms,
        input: Ps,
        tier: as,
        seconds: bs
      })
    }

    function AY(ss) {
      let {
        kind: Ms,
        input: qs,
        tier: Ps,
        seconds: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), bs = fa(), gs = EY(function(ss) {
        const Ms = new Map;
        for (const as of ss) {
          var qs, Ps;
          const ss = [as.output, as.outputAmount, as.inputAmount, null === (qs = as.bonus) || void 0 === qs ? void 0 : qs.item, null === (Ps = as.bonus) || void 0 === Ps ? void 0 : Ps.chance].join("|"),
            Ys = Ms.get(ss);
          Ys ? Ys.inputs.push(as.input) : Ms.set(ss, {
            inputs: [as.input],
            inputAmount: as.inputAmount,
            output: as.output,
            outputAmount: as.outputAmount,
            bonus: as.bonus
          })
        }
        return [...Ms.values()]
      }(QY(Ms, Ps).filter(qq)), (ss => GY(ss.output))).filter((ss => WY(GY(ss.output), Ps, UY(ss.output))));
      return (0, gY.jsx)(OY, {
        title: Ys("buildAFactory2Game:recipesEach", {
          seconds: as
        }),
        count: gs.length,
        children: gs.map((ss => {
          const Ms = null !== qs && ss.inputs.includes(qs),
            as = ss.inputs.length > 3 ? [Ms ? qs : ss.inputs[0]] : ss.inputs,
            gs = GY(ss.output) > Ps ? GY(ss.output) : null,
            vs = null === gs && bs.has(ss.output);
          return (0, gY.jsxs)("li", {
            className: Fa()("Baf2Recipe", {
              InUse: Ms,
              Locked: null !== gs,
              Far: vY(gs, Ps)
            }),
            children: [vs && (0, gY.jsx)(BY, {}), as.map(((Ms, qs) => (0, gY.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [qs > 0 && (0, gY.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, gY.jsx)(zY, {
                item: Ms,
                amount: ss.inputAmount
              })]
            }, Ms))), as.length < ss.inputs.length && (0, gY.jsx)(XY, {
              label: Ys("buildAFactory2Game:recipeMore", {
                count: String(ss.inputs.length - as.length)
              }),
              names: ss.inputs.filter((ss => !as.includes(ss))).map((ss => (0, Ra.g)(Ys, ss)))
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, gY.jsx)(zY, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(Ys, ss.output)
            }), ss.bonus && (0, gY.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Ys("buildAFactory2Game:recipeBonus", {
                percent: FY(ss.bonus.chance)
              }), (0, gY.jsx)(zY, {
                item: ss.bonus.item,
                amount: 1
              })]
            }), null !== gs && (0, gY.jsx)(dY, {
              tier: gs
            })]
          }, `${ss.output}|${ss.inputs[0]}`)
        }))
      })
    }

    function fY(ss) {
      let {
        taught: Ms,
        tier: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = fa(), Ys = EY(Object.values(fM), (ss => ss.tier)).filter((ss => WY(ss.tier, qs)));
      return (0, gY.jsx)(OY, {
        title: Ps("buildAFactory2Game:benchCanMake"),
        count: Ys.length,
        startOpen: !1,
        children: Ys.map((ss => {
          const Ys = ss.tier > qs,
            bs = !Ys && as.has(ss.output);
          return (0, gY.jsxs)("li", {
            className: Fa()("Baf2Recipe", {
              InUse: ss.output === Ms,
              Locked: Ys,
              Far: vY(Ys ? ss.tier : null, qs)
            }),
            children: [bs && (0, gY.jsx)(BY, {}), (0, gY.jsx)(zY, {
              item: ss.output,
              amount: ss.outputAmount
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(Ps, ss.output)
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ss.inputs.map((ss => (0, gY.jsx)(zY, {
              item: ss.item,
              amount: ss.amount
            }, ss.item))), Ys && (0, gY.jsx)(dY, {
              tier: ss.tier
            })]
          }, ss.output)
        }))
      })
    }
    var RY, yY, CY, eY, hY;
    const NY = EM.Generator,
      uY = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      VY = 1e3 * (null !== (RY = NY.powerMade) && void 0 !== RY ? RY : 0) / NY.opMs,
      wY = Math.min(...(null !== (yY = NY.fuels) && void 0 !== yY ? yY : []).map((ss => rM[ss]))) / 1e3,
      rY = EM["Volt Engine"],
      jY = 1e3 * (null !== (CY = rY.powerMade) && void 0 !== CY ? CY : 0) / rY.opMs,
      mY = rM[null !== (eY = null === (hY = rY.fuels) || void 0 === hY ? void 0 : hY[0]) && void 0 !== eY ? eY : ""] / 1e3;

    function sb(ss) {
      let {
        item: Ms,
        label: qs,
        value: Ps,
        note: as,
        dim: Ys
      } = ss;
      return (0, gY.jsxs)("li", {
        className: Fa()("Baf2PowerRow", {
          Dim: Ys
        }),
        children: [(0, gY.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, gY.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, gY.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: qs
          }), as && (0, gY.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: as
          })]
        }), (0, gY.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Ps
        })]
      })
    }

    function Mb(ss, Ms, qs, Ps) {
      var as;
      const Ys = void 0 === Ps ? EM[ss] : function(ss, Ms) {
          if (null === Ms) return ss;
          let qs = qM.get(Ms);
          return qs || (qs = {
            ...ss,
            powerPerOp: MM(ss, Ms),
            farmMob: Ms
          }, qM.set(Ms, qs)), qs
        }(EM[ss], Ps),
        bs = Ms && Ys.couplable ? kM(Ys, qs) : Ys;
      return 1e3 * (null !== (as = bs.powerPerOp) && void 0 !== as ? as : 0) / bs.opMs
    }

    function qb(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs, vs;
      let {
        message: Fs
      } = ss;
      const {
        t: zs
      } = (0, oa.H)(), Xs = (ss, Ms) => zs("buildAFactory2Game:powerPerSecond", {
        rate: qY(ss, Ms)
      }), [ds, os] = Fs.baf2PowerGenerators, Bs = Fs.baf2PowerGeneratorFuel, Os = Fs.baf2PowerSunPanels, is = null !== (Ms = Fs.baf2PowerSunShare) && void 0 !== Ms ? Ms : 1, Ds = Fs.baf2PowerVaults, ts = Fs.baf2PowerUsers, [Gs, Zs] = null !== (qs = Fs.baf2PowerEngines) && void 0 !== qs ? qs : [0, 0], Us = null !== (Ps = Fs.baf2PowerEngineCells) && void 0 !== Ps ? Ps : 0, Qs = null !== (as = Fs.baf2PowerPads) && void 0 !== as ? as : 0, Ws = null !== (Ys = Fs.baf2PowerCharge) && void 0 !== Ys ? Ys : 0, [Es, cs] = null !== (bs = Fs.baf2PowerReactors) && void 0 !== bs ? bs : [0, 0], [Ss, ps] = null !== (gs = Fs.baf2PowerBatteries) && void 0 !== gs ? gs : [0, 0];
      let Hs = zs("buildAFactory2Game:powerEngineCells", {
        amount: String(Us)
      });
      Us > 0 && Zs > 0 && (Hs = zs("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Us),
        time: YY(zs, Us * mY / Zs)
      }));
      let Ks = zs("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Bs)
      });
      Bs > 0 && os > 0 && (Ks = zs("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Bs),
        time: YY(zs, Bs * wY / os)
      }));
      const ns = ds + Gs + Os + Es;
      return (0, gY.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, gY.jsxs)("section", {
          children: [(0, gY.jsxs)("h3", {
            children: [zs("buildAFactory2Game:powerMaking"), (0, gY.jsx)("span", {
              children: Xs(Fs.baf2PowerMadePerS, "+")
            })]
          }), (0, gY.jsxs)("ul", {
            children: [0 === ns && (0, gY.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: zs("buildAFactory2Game:powerNoMakers")
            }), ds > 0 && (0, gY.jsx)(sb, {
              item: "Generator",
              label: `${(0,Ra.g)(zs,"Generator")} \xd7${ds}`,
              note: `${zs("buildAFactory2Game:powerRunning",{amount:String(os)})} \xb7 ${Ks}`,
              value: Xs(os * VY, "+"),
              dim: 0 === os
            }), Gs > 0 && (0, gY.jsx)(sb, {
              item: "Volt Engine",
              label: `${(0,Ra.g)(zs,"Volt Engine")} \xd7${Gs}`,
              note: `${zs("buildAFactory2Game:powerRunning",{amount:String(Zs)})} \xb7 ${Hs}`,
              value: Xs(Zs * jY, "+"),
              dim: 0 === Zs
            }), Os > 0 && (0, gY.jsx)(sb, {
              item: "Solar Panel",
              label: `${(0,Ra.g)(zs,"Solar Panel")} \xd7${Os}`,
              note: zs(is < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Xs(4 * Os * is, "+")
            }), Es > 0 && (0, gY.jsx)(sb, {
              item: "Reactor Frame",
              label: `${zs("buildAFactory2Game:powerReactors")} \xd7${Es}`,
              note: zs("buildAFactory2Game:powerRunning", {
                amount: String(cs)
              }),
              value: Xs(null !== (vs = Fs.baf2PowerReactorPerS) && void 0 !== vs ? vs : 0, "+"),
              dim: 0 === cs
            })]
          })]
        }), (0, gY.jsxs)("section", {
          children: [(0, gY.jsxs)("h3", {
            children: [zs("buildAFactory2Game:powerStorage"), (0, gY.jsx)("span", {
              children: bM(Fs.baf2PowerCap)
            })]
          }), (Ds > 0 || Ss > 0) && (0, gY.jsxs)("ul", {
            children: [Ds > 0 && (0, gY.jsx)(sb, {
              item: "Charge Vault",
              label: `${(0,Ra.g)(zs,"Charge Vault")} \xd7${Ds}`,
              value: `+${bM(8e3*Ds)}`
            }), Ss > 0 && (0, gY.jsx)(sb, {
              item: "Battery Cell",
              label: `${zs("buildAFactory2Game:powerBatteries")} \xd7${Ss}`,
              value: `+${bM(ps)}`
            })]
          })]
        }), (0, gY.jsxs)("section", {
          children: [(0, gY.jsxs)("h3", {
            children: [zs("buildAFactory2Game:powerUsing"), (0, gY.jsx)("span", {
              children: Xs(Fs.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, gY.jsxs)("ul", {
            children: [0 === ts.length && 0 === Qs && 0 === Ws && (0, gY.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: zs("buildAFactory2Game:powerNoUsers")
            }), ts.map((ss => {
              let [Ms, qs, Ps, as, Ys = 1, bs] = ss, gs = qs ? zs(uY[Ys - 1], {
                name: (0, Ra.g)(zs, Ms)
              }) : (0, Ra.g)(zs, Ms);
              return void 0 !== bs && (gs = zs("buildAFactory2Game:powerFarmName", {
                name: gs,
                mob: zs(rs(bs))
              })), (0, gY.jsx)(sb, {
                item: Ms,
                label: `${gs} \xd7${Ps}`,
                note: zs("buildAFactory2Game:powerRunning", {
                  amount: String(as)
                }),
                value: as > 0 ? Xs(as * Mb(Ms, qs, Ys, bs), "\u2212") : zs("buildAFactory2Game:powerIdle"),
                dim: 0 === as
              }, `${Ms}|${qs}|${Ys}|${bs}`)
            })), Qs > 0 && (0, gY.jsx)(sb, {
              item: "Charging Pad",
              label: `${(0,Ra.g)(zs,"Charging Pad")} \xd7${Qs}`,
              value: zs("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Ws > 0 && (0, gY.jsx)(sb, {
              item: "Homestead Core",
              label: zs("buildAFactory2Game:powerCharge"),
              value: Xs(Ws, "\u2212")
            }), Fs.baf2PowerStarved > 0 && (0, gY.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, gY.jsx)(Ba.c, {
                name: "triangle-exclamation"
              }), zs("buildAFactory2Game:powerStarved", {
                amount: String(Fs.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Pb = qs(5876),
      ab = qs(1785),
      Yb = qs(39587);
    class bb extends Yb.c {}

    function gb(ss, Ms) {
      const qs = () => {
          const qs = ss.get();
          if (!qs || !Ms) return qs;
          const [Ps, as, Ys] = qs.baf2PowerAt;
          return Ps === Ms[0] && as === Ms[1] && Ys === Ms[2] ? qs : null
        },
        [as, Ys] = (0, Ps.useState)(qs);
      return (0, Ps.useEffect)((() => (Ys(qs()), ss.subscribe((() => {
        Ys(qs())
      })))), [ss, ...null !== Ms && void 0 !== Ms ? Ms : []]), as
    }

    function vb(ss) {
      return {
        stored: ss.baf2PowerStored,
        cap: ss.baf2PowerCap,
        madePerS: ss.baf2PowerMadePerS,
        usedPerS: ss.baf2PowerUsedPerS
      }
    }

    function Fb(ss) {
      let {
        stored: Ms,
        cap: qs
      } = ss;
      return (0, gY.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, gY.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Ms/Math.max(1,qs))}%`
          }
        })
      })
    }

    function zb(ss) {
      let {
        figures: Ms,
        labelled: qs = !1
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = Ms.madePerS - Ms.usedPerS, {
        text: Ys,
        draining: bs
      } = function(ss, Ms) {
        let {
          stored: qs,
          cap: Ps,
          madePerS: as,
          usedPerS: Ys
        } = Ms;
        const bs = as - Ys;
        return qs >= Ps ? {
          text: ss("buildAFactory2Game:powerFull"),
          draining: !1
        } : bs > .05 ? {
          text: ss("buildAFactory2Game:powerFullIn", {
            time: YY(ss, (Ps - qs) / bs)
          }),
          draining: !1
        } : bs < -.05 ? {
          text: ss("buildAFactory2Game:powerEmptyIn", {
            time: YY(ss, qs / -bs)
          }),
          draining: !0
        } : {
          text: ss("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Ps, Ms);
      return (0, gY.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, gY.jsx)(Fb, {
          stored: Ms.stored,
          cap: Ms.cap
        }), (0, gY.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, gY.jsx)("span", {
            children: Ps(qs ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: bM(Ms.stored),
              cap: bM(Ms.cap)
            })
          }), (0, gY.jsxs)("span", {
            className: Fa()("Baf2PowerNet", {
              Draining: bs
            }),
            children: [Ps("buildAFactory2Game:powerPerSecond", {
              rate: qY(Math.abs(as), as < 0 ? "\u2212" : "+")
            }), " \xb7 ", Ys]
          })]
        })]
      })
    }

    function Xb(ss) {
      let {
        stored: Ms,
        cap: qs,
        rates: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)();
      return Ps ? (0, gY.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, gY.jsx)(zb, {
          figures: {
            stored: Ms,
            cap: qs,
            madePerS: Ps[0],
            usedPerS: Ps[1]
          },
          labelled: !0
        })
      }) : (0, gY.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, gY.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, gY.jsx)(Fb, {
            stored: Ms,
            cap: qs
          }), (0, gY.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, gY.jsx)("span", {
              children: as("buildAFactory2Game:powerStoredLabelled", {
                stored: bM(Ms),
                cap: bM(qs)
              })
            })
          })]
        })
      })
    }

    function db(ss) {
      let {
        store: Ms,
        close: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = gb(Ms);
      return (0, gY.jsx)(Pb.b, {
        close: qs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Ps("buildAFactory2Game:powerTitle")
              }), (0, gY.jsx)("p", {
                children: Ps("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, gY.jsx)(ab.f, {
              onClick: qs
            })]
          }), as && (0, gY.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, gY.jsx)(zb, {
              figures: vb(as)
            }), (0, gY.jsx)(qb, {
              message: as
            })]
          })]
        })
      })
    }

    function ob(ss) {
      var Ms;
      let {
        kind: qs,
        def: as,
        kM: Ys,
        power: bs,
        stored: gs,
        cap: vs
      } = ss;
      const {
        t: Fs
      } = (0, oa.H)(), zs = gb(bs, Ys), [Xs, ds] = (0, Ps.useState)(!1);
      return (0, gY.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, gY.jsx)(lY, {
          kind: qs,
          def: as,
          input: null,
          tier: null !== (Ms = null === zs || void 0 === zs ? void 0 : zs.baf2PowerTier) && void 0 !== Ms ? Ms : 1
        }), (0, gY.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Fs("buildAFactory2Game:powerTitle")
        }), zs && (0, gY.jsx)(zb, {
          figures: vb(zs)
        }), !zs && (0, gY.jsx)(Xb, {
          stored: gs,
          cap: vs,
          rates: null
        }), zs && (0, gY.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ds(!Xs)
          },
          "aria-expanded": Xs,
          children: Fs(Xs ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), zs && Xs && (0, gY.jsx)(qb, {
          message: zs
        })]
      })
    }
    class Bb {
      constructor(ss) {
        this.sendMessageToServer = ss, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ss, Ms) {
        this.sendMessageToServer(ss, Ms)
      }
      sendIslandEdit(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = qs, this.send(ss, Ms), this.islandEdits.count
      }
      syncIslandEdits(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: qs
        } = this, Ps = Ms - qs.lastAtMs < Za.b;
        qs.count = Ps ? Math.max(qs.count, ss) : ss
      }
    }
    const Ob = (0, Ps.createContext)(null);

    function Jb() {
      const ss = (0, Ps.useContext)(Ob);
      if (!ss) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ss
    }

    function ib(ss, Ms) {
      return null !== Ms && void 0 !== Ms ? Ms : 1 === ss
    }

    function Db(ss, Ms) {
      return ss.every((ss => {
        var qs;
        let [Ps, , as] = ss;
        return !ib(as, null === (qs = Ms.get(Ps)) || void 0 === qs ? void 0 : qs.uz)
      }))
    }

    function tb(ss, Ms, qs) {
      if (0 === ss.size) return ss;
      const Ps = new Map(ss);
      for (const [as, Ys] of ss) {
        const ss = Ms.find((ss => {
          let [Ms] = ss;
          return Ms === as
        }));
        (!ss || Ys.uz === (1 === ss[2]) || Ys.atMs < qs) && Ps.delete(as)
      }
      return Ps
    }

    function Gb(ss) {
      var Ms;
      let {
        kM: qs,
        input: as,
        drops: Ys,
        seconds: bs
      } = ss;
      const {
        t: gs
      } = (0, oa.H)(), vs = Jb(), [Fs, zs] = (0, Ps.useState)(new Map);
      (0, Ps.useEffect)((() => {
        Ys && zs((ss => tb(ss, Ys, Date.now() - Za.b)))
      }), [Ys]), (0, Ps.useEffect)((() => {
        const ss = function(ss, Ms) {
          let qs = null;
          for (const {
              atMs: Ps
            }
            of ss.values()) qs = null === qs ? Ps : Math.min(qs, Ps);
          return null === qs ? null : qs + Ms
        }(Fs, Za.b);
        if (null === ss || !Ys) return;
        const Ms = setTimeout((() => {
          zs((ss => tb(ss, Ys, Date.now() - Za.b)))
        }), Math.max(0, ss - Date.now()) + 1);
        return () => {
          clearTimeout(Ms)
        }
      }), [Fs, Ys]);
      const Xs = ms(as),
        ds = null !== Xs && null !== Ys && Db(Ys, Fs),
        os = function(ss, Ms, qs) {
          return null === ss || null === Ms || Db(Ms, qs) ? 0 : us[hs[ss]]
        }(Xs, Ys, Fs);
      return (0, gY.jsxs)(OY, {
        title: gs("buildAFactory2Game:farmDropsTitle", {
          seconds: bs
        }),
        count: null !== (Ms = null === Ys || void 0 === Ys ? void 0 : Ys.length) && void 0 !== Ms ? Ms : 0,
        children: [os > 0 && (0, gY.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: gs("buildAFactory2Game:farmDropsPower", {
            power: String(os)
          })
        }), (null === Xs || !Ys) && (0, gY.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: gs("buildAFactory2Game:farmDropsEmpty")
        }), ds && (0, gY.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: gs("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Xs && (null === Ys || void 0 === Ys ? void 0 : Ys.map((ss => {
          var Ms;
          let [Ps, as, Ys] = ss;
          const bs = as < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Xs = ib(Ys, null === (Ms = Fs.get(Ps)) || void 0 === Ms ? void 0 : Ms.uz);
          return (0, gY.jsxs)("li", {
            className: Fa()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Xs
            }),
            children: [(0, gY.jsx)(zY, {
              item: Ps,
              amount: 1
            }), (0, gY.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ra.g)(gs, Ps)
            }), (0, gY.jsx)("span", {
              className: "Baf2FarmRate",
              children: gs(bs, {
                amount: String(as)
              })
            }), (0, gY.jsx)("button", {
              type: "button",
              className: Fa()("Baf2FarmToggle SmallTextBold", {
                Kept: Xs
              }),
              "aria-pressed": Xs,
              onClick: () => {
                zs(new Map(Fs).set(Ps, {
                  uz: !Xs,
                  atMs: Date.now()
                })), vs.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [qs[0], qs[1], qs[2]],
                  baf2FarmVoidItem: Ps
                })
              },
              children: gs(Xs ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Ps)
        })))]
      })
    }
    var Zb;
    const Ub = String(null !== (Zb = EM.Synthesizer.waterPerOp) && void 0 !== Zb ? Zb : 0);

    function Qb(ss) {
      let {
        kM: Ms,
        taught: qs
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), Ys = Jb(), [bs, gs] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        null !== bs && qs === bs && gs(null)
      }), [bs, qs]);
      const vs = null !== bs && void 0 !== bs ? bs : qs;
      let Fs = as("buildAFactory2Game:synthPick");
      return null !== vs && (Fs = as("buildAFactory2Game:synthGrows", {
        name: (0, Ra.g)(as, vs),
        input: (0, Ra.g)(as, JM),
        water: Ub
      })), (0, gY.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, gY.jsx)("div", {
          className: Fa()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === vs
          }),
          children: Fs
        }), (0, gY.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: iM.map(((ss, qs) => {
            const Ps = (0, Ra.g)(as, ss),
              bs = ss === vs;
            return (0, gY.jsx)("li", {
              children: (0, gY.jsx)("button", {
                type: "button",
                className: Fa()("Baf2SynthTile", {
                  Selected: bs
                }),
                title: Ps,
                "aria-label": Ps,
                "aria-pressed": bs,
                onClick: () => {
                  bs || (gs(ss), Ys.send("baf2Synth", {
                    baf2SynthAt: [Ms[0], Ms[1], Ms[2]],
                    baf2SynthChoice: qs
                  }))
                },
                children: (0, gY.jsx)(Oa.b, {
                  itemName: ss,
                  amount: 0
                })
              })
            }, ss)
          }))
        })]
      })
    }
    const Wb = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Eb(ss) {
      let {
        kind: Ms,
        tier: qs,
        coupled: Ps,
        level: as,
        slot: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), vs = YM(SM);
      if (!Ps && null !== qs && qs < vs) return (0, gY.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, gY.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, gY.jsx)(Ba.c, {
            name: "lock"
          })
        }), (0, gY.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: bs("buildAFactory2Game:upgradeLocked")
        }), (0, gY.jsx)("span", {
          className: "Baf2TierTag",
          children: bs("buildAFactory2Game:tierTag", {
            tier: String(vs)
          })
        })]
      });
      const Fs = function(ss, Ms) {
          if (gs() && "Crusher" !== ss && null !== Ms) {
            if (cb(HM, Ms)) return {
              item: HM,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (cb(pM, Ms)) return {
              item: pM,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: SM,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Ms, qs),
        zs = bs(Ps ? Wb[as - 1] : Fs.emptyKey),
        Xs = null !== qs ? function(ss, Ms, qs, Ps) {
          if (!gs() || !qs || "Crusher" === ss || Ms < 10) return null;
          const as = YM(HM);
          if (Ps < 3 && as > 1 && (2 === Ps || Ms >= as)) return {
            tier: as,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Ys = YM(pM);
          if (1 === Ps && Ys > 1) return {
            tier: Ys,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Ms, qs, Ps, as) : null;
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2UpgradeSocket", {
          Fitted: Ps
        }),
        children: [(0, gY.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Ps && Ys, !Ps && (0, gY.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, gY.jsx)(Oa.b, {
              itemName: Fs.item,
              amount: 0
            })
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, gY.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: bs("buildAFactory2Game:upgradeTitle")
          }), (0, gY.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: zs
          }), Ps && as >= 2 && "Crusher" === Ms && (0, gY.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: bs("buildAFactory2Game:couplerCrusherHint")
          }), Xs && null !== qs && qs < Xs.tier && (0, gY.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, gY.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, gY.jsx)(Ba.c, {
                name: "lock"
              })
            }), bs(Xs.lockedKey), (0, gY.jsx)("span", {
              className: "Baf2TierTag",
              children: bs("buildAFactory2Game:tierTag", {
                tier: String(Xs.tier)
              })
            })]
          }), Xs && null !== qs && qs >= Xs.tier && (0, gY.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: bs(Xs.nextKey)
          })]
        })]
      })
    }

    function cb(ss, Ms) {
      const qs = YM(ss);
      return qs > 1 && Ms >= qs
    }
    var Sb = qs(40005);
    const pb = (0, gM.O)(EM.Condenser, EM.Condenser.fluidMade),
      Hb = .05;
    class Kb extends Yb.c {}

    function nb(ss) {
      return qY(ss, "")
    }

    function Ib(ss, Ms, qs) {
      return ss(Ms ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: qs
      })
    }

    function kb(ss, Ms, qs, Ps) {
      return qs <= Hb && Ps <= Hb ? null : Ps <= Hb || qs <= Hb ? Ib(ss, Ms, Ps <= Hb ? qY(qs, "+") : qY(Ps, "\u2212")) : ss(Ms ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: nb(qs),
        used: nb(Ps)
      })
    }

    function xb(ss, Ms) {
      return Math.min(100, 100 * ss / Math.max(1, Ms))
    }

    function Lb(ss) {
      let {
        stored: Ms,
        cap: qs,
        netPerS: Ps,
        rates: as,
        cryo: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), gs = function(ss, Ms, qs, Ps) {
        return qs <= 0 ? ss("buildAFactory2Game:waterNoStorage") : Ms >= qs ? ss("buildAFactory2Game:powerFull") : Ps > Hb ? ss("buildAFactory2Game:powerFullIn", {
          time: YY(ss, (qs - Ms) / Ps)
        }) : Ps < -.05 ? Ms <= 0 ? ss("buildAFactory2Game:waterEmpty") : ss("buildAFactory2Game:powerEmptyIn", {
          time: YY(ss, Ms / -Ps)
        }) : ss("buildAFactory2Game:powerSteady")
      }(bs, Ms, qs, Ps), vs = qs > 0 && Ms < qs && Math.abs(Ps) <= Hb, Fs = bs(Ys ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), zs = null !== as ? `${as} \xb7 ${gs}` : vs ? Fs : `${Fs} \xb7 ${gs}`;
      return (0, gY.jsxs)(gY.Fragment, {
        children: [(0, gY.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, gY.jsx)("div", {
            style: {
              width: `${xb(Ms,qs)}%`
            }
          })
        }), (0, gY.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, gY.jsx)("span", {
            children: qs > 0 && bs("buildAFactory2Game:powerStored", {
              stored: (0, gM.V)(Ms),
              cap: (0, gM.V)(qs)
            })
          }), (0, gY.jsx)("span", {
            className: Fa()("Baf2WaterNet", {
              Draining: Ps < -.05
            }),
            children: zs
          })]
        })]
      })
    }

    function Tb(ss) {
      let {
        water: Ms,
        at: qs,
        side: Ps = null
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), Ys = Jb(), [bs, gs, vs] = Ms;
      return (0, gY.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, gY.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: as(null === Ps ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Ps}`)
          }), (0, gY.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Ys.send(gM.I, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [qs[0], qs[1], qs[2]],
                baf2WaterOpenCryo: "cryoOut" === Ps
              })
            },
            children: as("buildAFactory2Game:waterDetails")
          })]
        }), (0, gY.jsx)(Lb, {
          stored: bs,
          cap: gs,
          netPerS: vs,
          rates: Ib(as, "cryoOut" === Ps, qY(Math.abs(vs), vs < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Ps
        })]
      })
    }

    function lb(ss, Ms) {
      var qs, Ps, as;
      const Ys = !0 === Ms.baf2WaterCryo,
        bs = null !== (qs = null === (Ps = Ms.baf2WaterMakers.find((ss => ss[0] === (Ys ? gM.d : "Condenser")))) || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== qs ? qs : 0,
        gs = [],
        vs = (Ms, qs, Ps) => {
          Ms > 0 && gs.push(ss(1 === Ms ? qs : Ps, {
            count: String(Ms)
          }))
        };
      return Ys ? vs(bs, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : vs(bs, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), vs(null !== (as = Ms.baf2WaterPipes) && void 0 !== as ? as : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), vs(Ms.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), gs.join(" \xb7 ")
    }

    function Ab(ss, Ms) {
      if (!0 === Ms.baf2WaterCryo) return function(ss, Ms) {
        const qs = EM[gM.d];
        switch (Ms.baf2WaterThis) {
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
            var Ps;
            const [as, Ys] = null !== (Ps = Ms.baf2WaterThisRates) && void 0 !== Ps ? Ps : [(0, gM.O)(qs, qs.cryoMade), (0, gM.O)(qs, qs.powerPerOp)];
            return !0 === Ms.baf2WaterDriven ? {
              text: ss("buildAFactory2Game:cryoThisMixerDriven", {
                rate: nb(as)
              }),
              bad: !1
            } : {
              text: ss("buildAFactory2Game:cryoThisMixer", {
                rate: nb(as),
                power: nb(Ys)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ss("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ss, Ms);
      const qs = !0 === Ms.baf2WaterDriven,
        Ps = EM.Condenser;
      switch (Ms.baf2WaterThis) {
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
              tank: (0, gM.V)(gM.z),
              cap: (0, gM.V)(Ms.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var as;
          const [Ys, bs] = null !== (as = Ms.baf2WaterThisRates) && void 0 !== as ? as : [pb, (0, gM.O)(Ps, Ps.powerPerOp)];
          return qs ? {
            text: ss("buildAFactory2Game:waterThisCondenserDriven", {
              rate: nb(Ys)
            }),
            bad: !1
          } : {
            text: ss("buildAFactory2Game:waterThisCondenser", {
              rate: nb(Ys),
              power: nb(bs)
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

    function fb(ss, Ms) {
      const qs = Ms.baf2WaterMakers.some((ss => !0 === ss[5]));
      if (!0 === Ms.baf2WaterCryo) {
        const Ps = Ms.baf2WaterUsedPerS - Ms.baf2WaterMadePerS,
          as = qs || Ps <= Hb ? 0 : (0, gM.L)(Ps);
        return 0 === as ? null : as > 1 ? ss("buildAFactory2Game:cryoNextMixers", {
          mixers: String(as)
        }) : ss("buildAFactory2Game:cryoNextOne")
      }
      const Ps = qs ? null : function(ss, Ms) {
        const qs = Ms - ss;
        return qs <= Hb ? null : Math.ceil(qs / pb)
      }(Ms.baf2WaterMadePerS, Ms.baf2WaterUsedPerS);
      return null === Ps ? null : Ps > 1 ? ss("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Ps)
      }) : ss("buildAFactory2Game:waterNextOne")
    }

    function Rb(ss) {
      let {
        item: Ms,
        label: qs,
        note: Ps,
        value: as,
        dim: Ys,
        bad: bs
      } = ss;
      return (0, gY.jsxs)("li", {
        className: Fa()("Baf2WaterRow", {
          Dim: Ys,
          Bad: bs
        }),
        children: [(0, gY.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, gY.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, gY.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: qs
          }), Ps && (0, gY.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Ps
          })]
        }), (0, gY.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: as
        })]
      })
    }

    function yb(ss) {
      return Sb.p[ss] ? ss : "Reactor Port"
    }

    function Cb(ss) {
      let {
        message: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), Ps = !0 === Ms.baf2WaterCryo, as = (ss, Ms) => Ib(qs, Ps, qY(ss, Ms));
      return (0, gY.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, gY.jsxs)("section", {
          children: [(0, gY.jsxs)("h3", {
            children: [qs("buildAFactory2Game:waterMakes"), (0, gY.jsx)("span", {
              children: as(Ms.baf2WaterMadePerS, "+")
            })]
          }), (0, gY.jsxs)("ul", {
            children: [0 === Ms.baf2WaterMakers.length && (0, gY.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: qs(Ps ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Ms.baf2WaterMakers.map((ss => {
              let [Ms, Ps, Ys, bs, gs, vs] = ss;
              const Fs = qs("buildAFactory2Game:powerRunning", {
                amount: String(Ys)
              });
              let zs = gs > 0 ? qs("buildAFactory2Game:waterMakerPower", {
                running: Fs,
                power: nb(gs)
              }) : Fs;
              return vs && (zs = qs(0 === Ys && bs <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, gY.jsx)(Rb, {
                item: Ms,
                label: `${(0,Ra.g)(qs,Ms)} \xd7${Ps}`,
                note: zs,
                value: Ys > 0 || vs && bs > 0 ? as(bs, "+") : qs("buildAFactory2Game:powerIdle"),
                dim: 0 === Ys && !vs,
                bad: vs
              }, Ms)
            }))]
          })]
        }), (0, gY.jsxs)("section", {
          children: [(0, gY.jsxs)("h3", {
            children: [qs("buildAFactory2Game:waterUses"), (0, gY.jsx)("span", {
              children: as(Ms.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, gY.jsxs)("ul", {
            children: [0 === Ms.baf2WaterUsers.length && (0, gY.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: qs(Ps ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Ms.baf2WaterUsers.map((ss => {
              let [Ms, Ps, Ys, bs] = ss;
              const gs = Sb.p[Ms] ? (0, Ra.g)(qs, Ms) : Ms;
              return (0, gY.jsx)(Rb, {
                item: yb(Ms),
                label: Ps > 1 ? `${gs} \xd7${Ps}` : gs,
                note: bs ? qs("buildAFactory2Game:waterPortFirst") : void 0,
                value: Ys > 0 ? as(Ys, "\u2212") : qs("buildAFactory2Game:powerIdle"),
                dim: 0 === Ys
              }, Ms)
            }))]
          })]
        })]
      })
    }

    function eb(ss) {
      var Ms, qs, Ps, as, Ys;
      let {
        store: bs,
        close: gs
      } = ss;
      const {
        t: vs
      } = (0, oa.H)(), Fs = (0, Yb.e)(bs), zs = null !== (Ms = null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterStored) && void 0 !== Ms ? Ms : 0, Xs = null !== (qs = null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterCap) && void 0 !== qs ? qs : 0, ds = null !== (Ps = null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterMadePerS) && void 0 !== Ps ? Ps : 0, os = null !== (as = null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterUsedPerS) && void 0 !== as ? as : 0, Bs = null !== (Ys = null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterNetPerS) && void 0 !== Ys ? Ys : ds - os, Os = Fs && Ab(vs, Fs), is = Fs && fb(vs, Fs), Ds = !0 === (null === Fs || void 0 === Fs ? void 0 : Fs.baf2WaterCryo);
      return (0, gY.jsx)(Pb.b, {
        close: gs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Fs && Xs <= 0 ? (0, gY.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, gY.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, gY.jsx)(Oa.b, {
                  itemName: Ds ? bq.e : gM.p,
                  amount: 0
                })
              }), (0, gY.jsxs)("div", {
                children: [(0, gY.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: vs(Ds ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Fs && (0, gY.jsx)("p", {
                  children: lb(vs, Fs)
                })]
              })]
            }), (0, gY.jsx)(ab.f, {
              onClick: gs
            })]
          }), Fs && Os && (0, gY.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, gY.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, gY.jsx)(Lb, {
                stored: zs,
                cap: Xs,
                netPerS: Bs,
                cryo: Ds,
                rates: kb(vs, Ds, ds, os)
              })
            }), (0, gY.jsx)("div", {
              className: Fa()("Baf2WaterThis", {
                Bad: Os.bad
              }),
              children: Os.text
            }), Fs.baf2WaterDriven && (0, gY.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, gY.jsx)(Ba.c, {
                name: "bolt"
              }), vs(Ds ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), is && (0, gY.jsx)("p", {
              className: "Baf2WaterNext",
              children: is
            }), (0, gY.jsx)(Cb, {
              message: Fs
            })]
          })]
        })
      })
    }

    function hb(ss) {
      let {
        requests: Ms,
        children: qs
      } = ss;
      return (0, gY.jsx)(Ob.Provider, {
        value: Ms,
        children: (0, gY.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ss => {
            ss.repeat && "Enter" === ss.key && (ss.preventDefault(), ss.stopPropagation())
          },
          children: qs
        })
      })
    }
    class Nb {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ss, Ms) {
        const qs = this.get(ss);
        qs && null === Ms.opLeftMs && null === Ms.fuelLeftMs && Ms.status === qs.status ? Ms = {
          ...Ms,
          opLeftMs: qs.opLeftMs,
          fuelLeftMs: qs.fuelLeftMs,
          burning: qs.burning
        } : this.updates++, this.pos = ss, this.view = Ms;
        for (const Ps of this.listeners) Ps()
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

    function ub(ss, Ms, qs, Ps) {
      return "noFuel" === Ms && Ps && !wM(EM[ss]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Ms && !0 === (null === qs || void 0 === qs ? void 0 : qs.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Ms && !0 === (null === qs || void 0 === qs ? void 0 : qs.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Ms && !0 === (null === qs || void 0 === qs ? void 0 : qs.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Ms && !0 === (null === qs || void 0 === qs ? void 0 : qs.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Vb(Ms, qs) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ss, Ms) {
        const qs = EM[ss];
        if ("noFuel" === Ms && void 0 !== qs.fuels) return wM(qs) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (qs.mobFarm && ("noInput" === Ms || "badInput" === Ms)) return `buildAFactory2Game:machineStatus_${Ms}MobFarm`;
        if ("outputFull" === Ms && (void 0 !== qs.table || qs.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Ms && lM(qs)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== qs.cryoMade && ("noInput" === Ms || "noOutlet" === Ms || "fluidFull" === Ms)) return `buildAFactory2Game:machineStatus_${Ms}Mixer`;
        return `buildAFactory2Game:machineStatus_${Ms}`
      }(ss, Ms)
    }

    function Vb(ss, Ms) {
      return "noInput" === ss && null !== Ms && void 0 !== Ms && Ms.input && Ms.inputShort ? {
        input: Ms.input,
        short: Ms.inputShort
      } : null
    }

    function wb(ss) {
      return za(ss) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ss.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function rb(ss) {
      const Ms = (0, Cs.Te)(ss);
      return `Baf2Pane Baf2Pane${Ms.charAt(0).toUpperCase()}${Ms.slice(1)}`
    }

    function jb(ss, Ms) {
      const [qs, as] = (0, Ps.useState)((() => ss.get(Ms)));
      return (0, Ps.useEffect)((() => {
        as(ss.get(Ms));
        const qs = ss.subscribe((() => {
          as(ss.get(Ms))
        }));
        return () => {
          qs(), ss.forget(Ms)
        }
      }), [ss, ...Ms]), qs
    }

    function mb(ss, Ms, qs, Ps) {
      const as = EM[ss],
        Ys = Ms && as.couplable ? kM(as, qs) : as,
        bs = null !== Ps && NM(Ys) ? function(ss, Ms) {
          var qs;
          return null !== (qs = null !== Ms && NM(ss) ? mM[Ms] : void 0) && void 0 !== qs ? qs : ss.opMs
        }(Ys, sq(Ps)) : Ys.opMs;
      return bs === Ys.opMs ? Ys : {
        ...Ys,
        opMs: bs
      }
    }

    function sg(ss) {
      let {
        running: Ms,
        opMs: qs,
        opLeftMs: Ps,
        updateCount: as
      } = ss;
      return (0, gY.jsx)("div", {
        className: Fa()("Baf2MachineProgress", {
          Running: Ms
        }),
        children: (0, gY.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: qs / 1e3 + "s",
            animationDelay: null === Ps ? void 0 : (Ps - qs) / 1e3 + "s"
          }
        }, as)
      })
    }

    function Mg(ss) {
      let {
        running: Ms,
        leftMs: qs,
        periodMs: Ps,
        updateCount: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), bs = Math.min(Math.max(null !== qs && void 0 !== qs ? qs : 0, 0), Ps), gs = Ms && bs > 0, vs = Ys("buildAFactory2Game:machineBarFuel");
      return (0, gY.jsx)("div", {
        className: Fa()("Baf2FuelBurn", {
          Draining: gs
        }),
        role: "img",
        title: vs,
        "aria-label": vs,
        children: (0, gY.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: gs ? {
            animationDuration: Ps / 1e3 + "s",
            animationDelay: (bs - Ps) / 1e3 + "s"
          } : {
            transform: `scaleY(${bs/Ps})`
          }
        }, as)
      })
    }

    function qg(ss, Ms, qs) {
      let [Ps, as] = qs;
      const Ys = 1 !== Ps ? da(Ms) : null;
      return {
        amount: Ps,
        have: as,
        item: ss(Ys || (0, Ra.d)(Ms))
      }
    }

    function Pg(ss) {
      return NM(ss) ? "buildAFactory2Game:machineBarMining" : uM(ss) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ss.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function ag(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs;
      let {
        kind: Zs,
        kM: Us,
        store: Qs,
        power: Ws,
        renderSlot: Es
      } = ss;
      const {
        t: cs
      } = (0, oa.H)(), Ss = jb(Qs, Us), ps = EM[Zs], Hs = null !== (Ms = null === Ss || void 0 === Ss ? void 0 : Ss.coupled) && void 0 !== Ms && Ms, Ks = null !== (qs = null === Ss || void 0 === Ss ? void 0 : Ss.couplerLevel) && void 0 !== qs ? qs : 1, ns = mb(Zs, Hs, Ks, null !== (Ps = null === Ss || void 0 === Ss || null === (as = Ss.dug) || void 0 === as ? void 0 : as.item) && void 0 !== Ps ? Ps : null), Is = null !== (Ys = null === Ss || void 0 === Ss ? void 0 : Ss.status) && void 0 !== Ys ? Ys : null, ks = null !== (bs = null === Ss || void 0 === Ss ? void 0 : Ss.power) && void 0 !== bs ? bs : null, xs = null !== (gs = null === Ss || void 0 === Ss ? void 0 : Ss.opLeftMs) && void 0 !== gs ? gs : null, Ls = null !== (vs = null === Ss || void 0 === Ss ? void 0 : Ss.dug) && void 0 !== vs ? vs : null, Ts = null !== Ls && NM(ps) ? mM[null !== (Fs = sq(Ls.item)) && void 0 !== Fs ? Fs : ""] : void 0, ls = void 0 === Ts ? null : 6e4 / Ts, As = null !== (zs = null === Ss || void 0 === Ss ? void 0 : Ss.powerCap) && void 0 !== zs ? zs : 4e3, fs = null !== (Xs = null === Ss || void 0 === Ss ? void 0 : Ss.tier) && void 0 !== Xs ? Xs : null, Rs = void 0 !== ns.powerMade, ys = null !== ps.fuelSlot ? Es(ps.fuelSlot) : null, Cs = IM(ps), es = !Hs && !0 === (null === Ss || void 0 === Ss ? void 0 : Ss.fuelFed), hs = !Hs && !0 === (null === Ss || void 0 === Ss ? void 0 : Ss.fuelFeeds), Ns = null !== ps.fuelSlot && !Hs, us = null !== (ds = null === Ss || void 0 === Ss ? void 0 : Ss.fuelLeftMs) && void 0 !== ds ? ds : null, Vs = function(ss, Ms, qs) {
        var Ps;
        const as = null === Ms ? void 0 : rM[Ms];
        return Math.max(null !== (Ps = null !== as && void 0 !== as ? as : qs) && void 0 !== Ps ? Ps : 0, ss.opMs)
      }(ns, null !== (os = null === Ss || void 0 === Ss ? void 0 : Ss.burning) && void 0 !== os ? os : null, us), ws = null !== (Bs = null === Ss || void 0 === Ss ? void 0 : Ss.fuelKeep) && void 0 !== Bs ? Bs : null, rs = null === Is ? null : ub(Zs, Is, Ss, es), ms = null === Is ? null : Vb(Is, Ss);
      return (0, gY.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, gY.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: cs((0, Ra.d)(Zs))
          }), Ls && (0, gY.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [cs("Tree Cutter" === Zs ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, gY.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, gY.jsx)(Oa.b, {
                itemName: Ls.item,
                amount: 0
              })
            }), (0, gY.jsx)(Ja.c, {
              text: Ls.name
            })]
          }), null !== ls && (0, gY.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: cs("buildAFactory2Game:machineDigsFixed", {
              perMin: String(ls)
            })
          }), (null === Ss || void 0 === Ss ? void 0 : Ss.field) && (0, gY.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, gY.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, gY.jsx)(Oa.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), cs("buildAFactory2Game:machineField", {
              planted: String(Ss.field[0]),
              ripe: String(Ss.field[1])
            })]
          }), (0, gY.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, gY.jsxs)("div", {
              className: Fa()("Baf2MachineColumn", {
                Baf2Burns: Ns
              }),
              children: [null !== ns.inputSlot && (0, gY.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, gY.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cs(wb(ns))
                }), Es(ns.inputSlot)]
              }), null !== ps.fuelSlot && !Hs && (0, gY.jsxs)("div", {
                className: Fa()("Baf2MachineSlot", {
                  Baf2FuelFed: es
                }),
                children: [(0, gY.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [es && (0, gY.jsx)(Ba.c, {
                    name: "fire"
                  }), cs("buildAFactory2Game:machineFuel")]
                }), (0, gY.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, gY.jsx)(Mg, {
                    running: "running" === Is,
                    leftMs: us,
                    periodMs: Vs,
                    updateCount: Qs.updateCount
                  }), ys]
                })]
              }), null !== ps.fuelSlot && Hs && (0, gY.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, gY.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: cs("buildAFactory2Game:machineFuel")
                }), (0, gY.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: cs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": cs("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, gY.jsx)(Ba.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, gY.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, gY.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cs(Pg(ns))
              }), (0, gY.jsx)(sg, {
                running: "running" === Is,
                opMs: ns.opMs,
                opLeftMs: xs,
                updateCount: Qs.updateCount
              })]
            }), ns.outputSlots.length > 0 && (0, gY.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, gY.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: cs("buildAFactory2Game:machineOutput")
              }), (0, gY.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ns.outputSlots.map((ss => (0, gY.jsx)("div", {
                  children: Es(ss)
                }, ss)))
              })]
            }), null !== ks && Rs && (0, gY.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, gY.jsx)("div", {
                style: {
                  height: 100 * ks / As + "%"
                }
              })
            })]
          }), Ns && null !== ws && (0, gY.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, gY.jsx)(Ba.c, {
              name: "arrows-rotate"
            }), cs(uM(ns) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ws)
            })]
          }), (es || hs) && (0, gY.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, gY.jsx)(Ba.c, {
              name: "fire"
            }), cs(es ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), ps.couplable && (0, gY.jsx)(Eb, {
            kind: Zs,
            tier: fs,
            coupled: Hs,
            level: Ks,
            slot: Cs === ps.fuelSlot ? ys : null !== Cs ? Es(Cs) : null
          }), null !== ks && !Rs && !0 === (null === Ss || void 0 === Ss ? void 0 : Ss.reactorPowered) && (0, gY.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: cs("buildAFactory2Game:machineReactorPowered")
          }), null !== ks && !Rs && !0 !== (null === Ss || void 0 === Ss ? void 0 : Ss.reactorPowered) && (0, gY.jsx)(Xb, {
            stored: ks,
            cap: As,
            rates: null !== (Os = null === Ss || void 0 === Ss ? void 0 : Ss.powerRates) && void 0 !== Os ? Os : null
          }), (null === Ss || void 0 === Ss ? void 0 : Ss.water) && (0, gY.jsx)(Tb, {
            water: Ss.water,
            at: Us,
            side: Ss.cryo ? "waterIn" : null
          }), (null === Ss || void 0 === Ss ? void 0 : Ss.cryo) && (0, gY.jsx)(Tb, {
            water: Ss.cryo,
            at: Us,
            side: "cryoOut"
          }), null !== Ss && void 0 !== Ss && Ss.inertCoupler ? (0, gY.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: cs("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ra.g)(cs, Ss.inertCoupler)
            })
          }) : null !== rs && (0, gY.jsx)("div", {
            className: Fa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Is
            }),
            children: cs(rs, ms ? qg(cs, ms.input, ms.short) : void 0)
          })]
        }), (0, gY.jsxs)("div", {
          className: Fa()("Baf2MachineSide", {
            Baf2SynthSide: lM(ps)
          }),
          children: [lM(ps) && (0, gY.jsx)(Qb, {
            kM: Us,
            taught: null !== (is = null === Ss || void 0 === Ss ? void 0 : Ss.taught) && void 0 !== is ? is : null
          }, Us.join(",")), Rs && (0, gY.jsx)(ob, {
            kind: Zs,
            def: ns,
            kM: Us,
            power: Ws,
            stored: null !== ks && void 0 !== ks ? ks : 0,
            cap: As
          }), sM(ps) && (0, gY.jsx)(Gb, {
            kM: Us,
            input: null !== (Ds = null === Ss || void 0 === Ss ? void 0 : Ss.input) && void 0 !== Ds ? Ds : null,
            drops: null !== (ts = null === Ss || void 0 === Ss ? void 0 : Ss.farm) && void 0 !== ts ? ts : null,
            seconds: String(ns.opMs / 1e3)
          }), !Rs && !sM(ps) && !lM(ps) && (0, gY.jsx)(lY, {
            kind: Zs,
            def: ns,
            input: null !== (Gs = null === Ss || void 0 === Ss ? void 0 : Ss.input) && void 0 !== Gs ? Gs : null,
            tier: null !== fs && void 0 !== fs ? fs : 1,
            noSeeds: !0 === (null === Ss || void 0 === Ss ? void 0 : Ss.noSeeds)
          })]
        })]
      })
    }

    function Yg(ss, Ms, qs, Ps) {
      var as;
      const Ys = EM[ss],
        bs = [Ys.inputSlot, Ys.fuelSlot, ...null !== (as = Ys.inputSlots) && void 0 !== as ? as : []].filter((ss => null !== ss));
      return {
        render: as => {
          let {
            kM: Ys,
            renderSlot: bs
          } = as;
          return (0, gY.jsx)(hb, {
            requests: Ps,
            children: (0, gY.jsx)(ag, {
              kind: ss,
              kM: Ys,
              store: Ms,
              power: qs,
              renderSlot: bs
            })
          })
        },
        quickMoveRange: bs.length > 0 ? [Math.min(...bs), Math.max(...bs) + 1] : [0, 0],
        className: rb(ss)
      }
    }
    const bg = "Assembler";

    function gg(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs;
      let {
        kM: zs,
        store: Xs,
        renderSlot: ds
      } = ss;
      const {
        t: os
      } = (0, oa.H)(), Bs = jb(Xs, zs), Os = null !== (Ms = null === Bs || void 0 === Bs ? void 0 : Bs.tier) && void 0 !== Ms ? Ms : 1, is = null !== (qs = null === Bs || void 0 === Bs ? void 0 : Bs.taught) && void 0 !== qs ? qs : null, Ds = yM(bg, {
        coupled: !1,
        taught: is
      }), ts = null !== (Ps = Ds.bench) && void 0 !== Ps ? Ps : null, Gs = null !== (as = null === Bs || void 0 === Bs ? void 0 : Bs.status) && void 0 !== as ? as : null, Zs = null !== (Ys = null === Bs || void 0 === Bs ? void 0 : Bs.power) && void 0 !== Ys ? Ys : null, Us = null !== (bs = null === Bs || void 0 === Bs ? void 0 : Bs.powerCap) && void 0 !== bs ? bs : 4e3;
      return (0, gY.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, gY.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: os((0, Ra.d)(bg))
          }), ts && (0, gY.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [os("buildAFactory2Game:benchMakes"), (0, gY.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, gY.jsx)(Oa.b, {
                itemName: ts.output,
                amount: 0
              })
            }), (null === Bs || void 0 === Bs ? void 0 : Bs.taughtName) && (0, gY.jsx)(Ja.c, {
              text: Bs.taughtName
            }), ts.outputAmount > 1 && (0, gY.jsxs)("span", {
              children: ["\xd7", ts.outputAmount]
            })]
          }), !ts && (0, gY.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: os("buildAFactory2Game:benchTeachHint")
          }), (0, gY.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, gY.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (gs = Ds.inputSlots) && void 0 !== gs ? gs : []).map(((ss, Ms) => {
                const qs = null === ts || void 0 === ts ? void 0 : ts.inputs[Ms];
                return (0, gY.jsxs)("div", {
                  className: Fa()("Baf2BenchInput", {
                    Spare: !qs
                  }),
                  children: [(0, gY.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ds(ss), qs && (0, gY.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, gY.jsx)(Oa.b, {
                        itemName: qs.item,
                        amount: 0
                      })
                    })]
                  }), (0, gY.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: qs ? `\xd7${qs.amount}` : "\xa0"
                  })]
                }, ss)
              }))
            }), (0, gY.jsx)(sg, {
              running: "running" === Gs,
              opMs: Ds.opMs,
              opLeftMs: null !== (vs = null === Bs || void 0 === Bs ? void 0 : Bs.opLeftMs) && void 0 !== vs ? vs : null,
              updateCount: Xs.updateCount
            }), (0, gY.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, gY.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: os("buildAFactory2Game:machineOutput")
              }), (0, gY.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Ds.outputSlots.map((ss => (0, gY.jsx)("div", {
                  children: ds(ss)
                }, ss)))
              })]
            })]
          }), null !== Zs && (0, gY.jsx)(Xb, {
            stored: Zs,
            cap: Us,
            rates: null !== (Fs = null === Bs || void 0 === Bs ? void 0 : Bs.powerRates) && void 0 !== Fs ? Fs : null
          }), null !== Gs && (0, gY.jsx)("div", {
            className: Fa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Gs
            }),
            children: os(ub(bg, Gs, Bs, !1))
          }), ts && ts.inputs.length > 1 && (0, gY.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: os("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, gY.jsx)(fY, {
            taught: is,
            tier: Os
          }), ts && (0, gY.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: os("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function vg(ss) {
      var Ms;
      const qs = null !== (Ms = EM[bg].inputSlots) && void 0 !== Ms ? Ms : [];
      return {
        render: Ms => {
          let {
            kM: qs,
            renderSlot: Ps
          } = Ms;
          return (0, gY.jsx)(gg, {
            kM: qs,
            store: ss,
            renderSlot: Ps
          })
        },
        quickMoveRange: [Math.min(...qs), Math.max(...qs) + 1],
        className: rb(bg)
      }
    }
    var Fg = qs(90),
      zg = qs(1368),
      Xg = qs(3373);
    const dg = 600,
      og = .5,
      Bg = 4,
      Og = 1200,
      Jg = 140,
      ig = 100,
      Dg = 32,
      tg = 16,
      Gg = 100.5,
      Zg = 90,
      Ug = 1.5,
      Qg = 50;

    function Wg(ss) {
      switch (Uq(ss)) {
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
    const Eg = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cg(ss) {
      const Ms = Math.ceil(60 * ss / ig);
      return {
        fuel: Math.max(Dg, Ms),
        waste: Math.max(tg, Ms)
      }
    }

    function Sg(ss, Ms, qs) {
      const [Ps, as, Ys] = [ss - 2, Ms - 2, qs - 2];
      return 2 * (Ps * as + as * Ys + Ys * Ps) * Jg
    }

    function pg(ss, Ms, qs) {
      return Math.max(0, ss - 2) * Math.max(0, Ms - 2) * Math.max(0, qs - 2)
    }

    function Hg(ss, Ms) {
      const [qs, Ps, as] = ss, Ys = qs * Ps * as, bs = new Float32Array(Ys);
      let gs = 0,
        vs = 0,
        Fs = 0,
        zs = 0,
        Xs = 0;
      const ds = (ss, Ys, bs) => ss < 0 || ss >= qs || Ys < 0 || Ys >= Ps || bs < 0 || bs >= as ? 0 : Ms[(Ys * as + bs) * qs + ss];
      for (let is = 0; is < Ps; is++)
        for (let ss = 0; ss < as; ss++)
          for (let Ps = 0; Ps < qs; Ps++) {
            const Ys = (is * as + ss) * qs + Ps,
              os = Ms[Ys];
            if (1 === os) {
              gs++;
              let Ms = 0;
              for (const [qs, as, Ys] of Eg) {
                const bs = ds(Ps + qs, is + as, ss + Ys);
                1 !== bs && 2 !== bs || Ms++
              }
              bs[Ys] = dg * (1 + og * Math.min(Ms, Bg)), zs += bs[Ys]
            } else if (2 === os) vs++;
            else if (3 === os) {
              Fs++;
              Eg.some((Ms => {
                let [qs, as, Ys] = Ms;
                return 1 === ds(Ps + qs, is + as, ss + Ys)
              })) && (Xs += Og)
            }
          }
      const os = Sg(qs + 2, Ps + 2, as + 2),
        Bs = Math.min(zs, Xs, os),
        Os = gs > 0 ? zs * ig / gs : 0;
      return {
        rods: gs,
        graphite: vs,
        channels: Fs,
        fuelHeat: zs,
        cooling: Xs,
        size: os,
        max: Bs,
        vol: Ys,
        powerPerUnit: Os,
        pelletsPerMin: Os > 0 ? Bs / Os * 60 : 0,
        waterPerS: Bs * gM.v,
        rodHeat: bs
      }
    }
    const Kg = 0,
      ng = 1,
      Ig = 6,
      kg = 7,
      xg = 8;

    function Lg(ss, Ms) {
      const [qs, Ps, as] = ss, Ys = new Uint8Array(qs * Ps * as), bs = (ss, Ys, bs) => ss < 0 || ss >= qs || Ys < 0 || Ys >= Ps || bs < 0 || bs >= as ? 0 : Ms[(Ys * as + bs) * qs + ss];
      for (let gs = 0; gs < Ps; gs++)
        for (let ss = 0; ss < as; ss++)
          for (let Ps = 0; Ps < qs; Ps++) {
            const vs = (gs * as + ss) * qs + Ps,
              Fs = Ms[vs];
            if (1 === Fs) {
              let Ms = 0;
              for (const [qs, as, Ys] of Eg) {
                const vs = bs(Ps + qs, gs + as, ss + Ys);
                Ms += 1 === vs || 2 === vs ? 1 : 0
              }
              Ys[vs] = ng + Math.min(Ms, Bg)
            } else if (3 === Fs) {
              const Ms = Eg.some((Ms => {
                let [qs, as, Ys] = Ms;
                return 1 === bs(Ps + qs, gs + as, ss + Ys)
              }));
              Ys[vs] = Ms ? Ig : kg
            } else 2 === Fs && (Ys[vs] = xg)
          }
      return Ys
    }

    function Tg(ss) {
      return ss.fuelHeat <= ss.cooling && ss.fuelHeat <= ss.size ? "fuel" : ss.cooling <= ss.size ? "cooling" : "size"
    }
    const lg = Zg;

    function Ag(ss, Ms, qs) {
      return Math.round(ss * Ms * qs * 25e3 * (1 + .25 * (Math.min(ss, Ms, qs) - 2)))
    }

    function fg(ss) {
      return Math.max(0, Math.min(gM.h, ss))
    }

    function Rg(ss, Ms, qs) {
      const Ps = Ms * fg(qs);
      return ss <= 0 ? 0 : Ps > 0 ? Math.min(200, 100 * ss / Ps) : 200
    }

    function yg(ss, Ms) {
      const qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Ug : 1;
      return Math.min(ss.fuelHeat * qs, ss.cooling * fg(Ms), ss.size * qs)
    }

    function Cg(ss) {
      return 2 + ss / 10
    }
    const eg = "buildAFactory2Game:";

    function hg(ss) {
      var Ms;
      return null !== (Ms = ss.baf2RxMood) && void 0 !== Ms ? Ms : function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const qs = [
          ["calm", 50],
          ["warm", lg],
          ["hot", Gg]
        ];
        for (const [Ps, as] of qs)
          if (ss < as + (Ps === Ms ? 3 : 0)) return Ps;
        return "alarm"
      }(ss.baf2RxHeat)
    }
    const Ng = 120;

    function ug(ss) {
      const Ms = ss.baf2RxState;
      if ("running" === Ms && ss.baf2RxHeat > Gg) return {
        label: `${eg}rxState_tooHot`,
        tone: "bad",
        fix: `${eg}rxFix_tooHot`
      };
      switch (Ms) {
        case "running":
          return {
            label: `${eg}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${eg}rxState_idle`, tone: "off", fix: `${eg}rxFix_idle`
          };
        case "scram":
          return {
            label: `${eg}rxState_scram`, tone: "off", fix: ss.baf2RxHeat < Qg ? `${eg}rxFix_scramCool` : `${eg}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${eg}rxState_${Ms}`, tone: "off", fix: `${eg}rxFix_${Ms}`
          };
        case "melted":
          return {
            label: `${eg}rxState_melted`, tone: "bad", fix: `${eg}rxFix_melted`
          };
        default:
          return {
            label: `${eg}rxState_${Ms}`, tone: "warn", fix: `${eg}rxFix_${Ms}`
          }
      }
    }

    function Vg(ss) {
      const [Ms, qs, Ps] = ss.baf2RxStats;
      return {
        fuelHeat: Ms,
        cooling: qs * (ss.baf2RxCryo ? Math.max(1, fg(ss.baf2RxWater / 100)) : 1),
        size: Ps
      }
    }

    function wg(ss) {
      var Ms;
      const qs = "idle" === ss.baf2RxState || "running" === ss.baf2RxState && ss.baf2RxHeat <= Gg || "scram" === ss.baf2RxState && ss.baf2RxHeat < Qg;
      if (0 === (ss.baf2RxFlags & ys) || !ss.baf2RxFormed || !qs) return null;
      const {
        fuelHeat: Ps,
        cooling: as,
        size: Ys
      } = Vg(ss), bs = Math.min(Ps, as, Ys), gs = Tg({
        fuelHeat: Ps,
        cooling: as,
        size: Ys
      }), vs = "cooling" === gs && !0 === ss.baf2RxCryoOpen && !ss.baf2RxCryo, Fs = null !== (Ms = ss.baf2RxCells) && void 0 !== Ms ? Ms : "", zs = ("fuel" === gs || "cooling" === gs && !0 === ss.baf2RxCryo) && Fs.length > 0 && !Fs.includes(String(0)), Xs = vs ? "Cryo" : "scram" === ss.baf2RxState ? "Off" : "";
      return bs < 12e3 ? {
        key: `${eg}rxGrow_${zs?"full":gs}${Xs}`,
        amount: bs
      } : null
    }

    function rg(ss, Ms) {
      return ss[0] === Ms[0] && ss[1] === Ms[1] && ss[2] === Ms[2]
    }

    function jg(ss) {
      return [...ss].sort(((ss, Ms) => Number(Ms[2] < Ms[1]) - Number(ss[2] < ss[1])))
    }

    function mg(ss, Ms) {
      return Ms.some((Ms => {
        let [qs, Ps] = Ms;
        return !(Ps <= 0) && ["edge", "cap", "wall", "inside"].some((Ms => qs === rq(ss, Ms)))
      }))
    }

    function sv(ss, Ms, qs) {
      const Ps = ss.baf2RxFuel - ss.baf2RxPu > 0 ? qs : 0;
      return {
        full: ss.baf2RxWaste > Ms - 3,
        fullInS: Ps > 0 ? Math.max(0, Ms - ss.baf2RxWaste) / Ps : null
      }
    }
    const Mv = {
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

    function qv(ss) {
      return Pv[ss]
    }
    const Pv = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function av(ss) {
      let [Ms, qs, Ps] = ss;
      return Math.ceil(Sg(Ms, qs, Ps) * gM.v)
    }

    function Yv(ss, Ms) {
      return "battery" === ss ? Ms[0] * Ms[1] * Ms[2] : function(ss) {
        let [Ms, qs, Ps] = ss;
        return Ms * qs * Ps - Math.max(0, Ms - 2) * Math.max(0, qs - 2) * Math.max(0, Ps - 2)
      }(Ms) - 1
    }

    function bv(ss) {
      const Ms = Math.max(0, ss);
      if (Ms < 10) return String(Math.round(10 * Ms) / 10);
      if (Ms < 1e4) return Math.round(Ms).toLocaleString("en-US");
      if (Ms < 1e6) return `${Ms<1e5?(Math.floor(Ms/100)/10).toFixed(1):Math.floor(Ms/1e3)}k`;
      const qs = Ms / 1e6;
      return `${qs<10?(Math.floor(100*qs)/100).toFixed(2):qs<100?(Math.floor(10*qs)/10).toFixed(1):Math.floor(qs)}M`
    }

    function gv(ss) {
      return ss <= 0 ? "0" : ss >= 10 ? String(Math.round(ss)) : ss.toFixed(ss >= 1 ? 1 : 2)
    }

    function vv(ss) {
      const Ms = Cq(ss, 0),
        qs = Cq(ss, Aq(ss) - 1);
      return {
        lo: [Math.min(Ms[0], qs[0]), Math.min(Ms[1], qs[1]), Math.min(Ms[2], qs[2])],
        hi: [Math.max(Ms[0], qs[0]) + 1, Math.max(Ms[1], qs[1]) + 1, Math.max(Ms[2], qs[2]) + 1]
      }
    }
    const Fv = "buildAFactory2Game:",
      zv = [`${Fv}colNorth`, `${Fv}colEast`, `${Fv}colSouth`, `${Fv}colWest`];

    function Xv(ss) {
      return function(ss) {
        if (!Number.isFinite(ss)) return "";
        const Ms = Math.max(1, Math.round(ss));
        if (Ms < 60) return `${Ms}s`;
        const qs = Ms % 60;
        return 0 === qs ? Ms / 60 + "m" : `${Math.floor(Ms/60)}m ${qs}s`
      }(function(ss) {
        const Ms = jq.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ss))];
        return Ms > 0 ? jq.NOVA_FOCUS / Ms : 1 / 0
      }(ss))
    }

    function dv(ss) {
      const Ms = Math.abs(Math.round(ss));
      return Ms < 1e3 ? Math.round(ss).toLocaleString("en-US") : Ms < 1e6 ? `${Ms<1e5?(ss/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ss/1e3)}k` : `${(ss/1e6).toFixed(Ms<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function ov(ss, Ms, qs) {
      if (aP(Ms) >= 0) {
        const Ms = function(ss, Ms) {
          return ss.find((ss => {
            let {
              focus: qs
            } = ss;
            return qs[0] === Ms[0] && qs[2] === Ms[2] && (Ms[1] === qs[1] || Ms[1] === qs[1] - 1)
          }))
        }(ss, qs);
        if (!Ms) return null;
        const as = function(ss) {
          let Ms = 0,
            qs = 0;
          for (let Ps = 0; Ps < 4; Ps++) Ms += ss.laser[Ps] ? 1 : 0, qs += ss.live[Ps] ? 1 : 0;
          return {
            lasers: Ms,
            live: qs,
            focusPerS: jq.FOCUS_BY_LASERS[qs],
            drawPerS: jq.LASER_DRAW * qs
          }
        }({
          laser: Ms.lasers,
          live: Ms.live
        });
        if (0 === as.lasers || "noLasers" === Ms.state) return {
          key: `${Fv}lookColNoLasers`
        };
        if (0 === as.live) return {
          key: `${Fv}lookColOff_blocked`
        };
        if (!(Ms.on && as.live > 0) && ("running" !== (Ps = Ms.state) && "slowed" !== Ps)) return {
          key: `${Fv}lookColOff_${Ms.state}`
        };
        if (as.live < as.lasers) return {
          key: `${Fv}lookColLasersSome`,
          params: {
            lasers: String(as.lasers),
            live: String(as.live)
          }
        };
        const Ys = Ms.open.filter(Boolean).length;
        return Ys < 4 ? {
          key: `${Fv}lookColLasersSpots`,
          params: {
            live: String(as.live),
            spots: String(Ys),
            time: Xv(as.live)
          }
        } : {
          key: `${Fv}lookColLasers`,
          params: {
            live: String(as.live),
            time: Xv(as.live)
          }
        }
      }
      var Ps;
      if (!YP(Ms)) return null;
      const as = function(ss, Ms) {
        for (const qs of ss) {
          const ss = FP(qs.focus, [Ms[0], Ms[1], Ms[2]]);
          if (ss && ss.Qz === jq.LASER_D && qs.lasers[ss.dir]) return {
            entry: qs,
            dir: ss.dir
          }
        }
        return null
      }(ss, qs);
      if (!as) return {
        key: `${Fv}lookLaserNoCollider`
      };
      const {
        entry: Ys,
        dir: bs
      } = as;
      return Ys.open[bs] ? Ys.live[bs] ? {
        key: Ys.on ? `${Fv}lookLaserFiring` : `${Fv}lookLaserReady`
      } : {
        key: `${Fv}lookLaserBlocked`
      } : {
        key: `${Fv}lookLaserClosed`
      }
    }

    function Bv(ss, Ms) {
      const qs = [];
      for (let Ps = 1; Ps < jq.LASER_D; Ps++) ss & 1 << Ms * (jq.LASER_D - 1) + Ps - 1 && qs.push(Ps);
      return qs
    }
    const Ov = {
      firing: `${Fv}colSlotFiring`,
      ready: `${Fv}colSlotReady`,
      blocked: `${Fv}colSlotBlocked`,
      empty: `${Fv}colSlotEmpty`,
      closed: `${Fv}colSlotClosed`
    };

    function Jv(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Ys = XM(ss),
        bs = XM(Ms),
        gs = XM(qs),
        vs = gs.filter(Boolean).length,
        Fs = Ys.filter(Boolean).length,
        zs = [0, 1, 2, 3].map((ss => bs[ss] ? Ys[ss] ? gs[ss] ? Ps ? "firing" : "ready" : "blocked" : (ss => Bv(as, ss).length > 0)(ss) ? "blocked" : "empty" : "closed")),
        Xs = zs.indexOf("blocked"),
        ds = Xs < 0 && Fs > 0 ? zs.indexOf("empty") : -1;
      return zs.map(((ss, Ms) => {
        const qs = Ms === Xs ? {
          key: `${Fv}colSlotClear`
        } : Ms === ds ? {
          key: `${Fv}colSlotAdd`,
          params: {
            time: Xv(Math.min(4, vs + 1))
          }
        } : null;
        return {
          dir: Ms,
          tone: ss,
          title: {
            key: "blocked" !== ss || Ys[Ms] ? Ov[ss] : `${Fv}colSlotGap`,
            keys: {
              dir: zv[Ms]
            }
          },
          hint: qs
        }
      }))
    }

    function iv(ss) {
      var Ms;
      return "noPower" === ss.baf2ColState && ss.baf2ColRxState ? ug({
        baf2RxState: ss.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Ms = ss.baf2ColRxHeat) && void 0 !== Ms ? Ms : 0
      }) : null
    }

    function Dv(ss) {
      const Ms = XM(ss.baf2ColSpots).filter(Boolean).length,
        qs = XM(ss.baf2ColLive);
      let Ps = 0,
        as = 0;
      return XM(ss.baf2ColLasers).forEach(((ss, Ms) => {
        ss && (Ps++, as += qs[Ms] ? 0 : 1)
      })), as > 0 ? {
        key: `${Fv}colSubSome`,
        params: {
          blocked: String(as),
          lasers: String(Ps)
        }
      } : Ms < 4 ? {
        key: `${Fv}colSubSpots`,
        params: {
          lasers: String(Ps),
          spots: String(Ms)
        }
      } : {
        key: `${Fv}colSub`,
        params: {
          lasers: String(Ps)
        }
      }
    }

    function tv(ss) {
      const Ms = iv(ss);
      if ("idle" === ss.baf2ColRxState && Ms) return {
        key: `${Fv}colState_noPowerIdle`
      };
      if (Ms) return {
        key: `${Fv}colState_noPowerReactor`,
        keys: {
          state: Ms.label
        }
      };
      if ("noInput" !== ss.baf2ColState) return {
        key: `${Fv}colState_${ss.baf2ColState}`
      };
      const qs = String(Math.max(0, jq.NOVA_SA - ss.baf2ColSa)),
        Ps = String(Math.max(0, jq.NOVA_GD - ss.baf2ColGd));
      return "0" !== qs && "0" !== Ps ? {
        key: `${Fv}colState_noInput`,
        params: {
          sa: qs,
          gd: Ps
        }
      } : "0" !== qs ? {
        key: `${Fv}colState_noStarAlloy`,
        params: {
          sa: qs
        }
      } : "0" !== Ps ? {
        key: `${Fv}colState_noGlowDust`,
        params: {
          gd: Ps
        }
      } : {
        key: `${Fv}colState_running`
      }
    }

    function Gv(ss) {
      return ss.baf2ColP < 0 ? `${Fv}colNext` : function(ss) {
        const Ms = ss.baf2ColState;
        return ss.baf2ColP >= 0 && ("blocked" === Ms || "noLasers" === Ms || "noPower" === Ms)
      }(ss) ? `${Fv}colStalled` : null === Zv(ss) ? `${Fv}colMaking` : `${Fv}colNovaIn`
    }

    function Zv(ss) {
      if (ss.baf2ColP < 0 || ss.baf2ColWant <= 0) return null;
      const Ms = ss.baf2ColFocusPerS * Math.min(1, ss.baf2ColDraw / ss.baf2ColWant);
      return Ms > 0 ? Math.max(0, jq.NOVA_FOCUS - ss.baf2ColP) / Ms : null
    }

    function Uv(ss, Ms) {
      const qs = [];
      for (let Ps = 1; Ps <= 3; Ps++) {
        const as = [ss[0], ss[1] - Ps, ss[2]];
        if (!Ms(as)) return qs;
        qs.push(as)
      }
      return []
    }

    function Qv(ss, Ms) {
      const qs = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Ps = 0; Ps < 4; Ps++) {
        const as = Ps,
          Ys = vP(ss.focus, as, jq.LASER_D);
        if (ss.lasers[Ps] || !ss.open[Ps] || !Ms(Ys)) continue;
        const bs = [];
        for (let qs = 1; qs < jq.LASER_D; qs++) {
          const Ps = vP(ss.focus, as, qs);
          Ms(Ps) || bs.push(Ps)
        }
        qs.supports.push(...Uv(Ys, Ms)), 0 === bs.length ? qs.free.push(Ys) : (qs.blocked.push(Ys), qs.gaps.push(...bs))
      }
      return qs
    }
    const Wv = jq.LASER_D - .25,
      Ev = 4,
      cv = 2,
      Sv = 16;
    const pv = {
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
        blendMode: Xg.c.Standard,
        soft: !0
      },
      Hv = {
        green: pv,
        pink: {
          ...pv,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Kv(ss, Ms) {
      const qs = {
        ...Ms.params
      };
      for (const [as, Ys] of Object.entries(null !== (Ps = Ms.keys) && void 0 !== Ps ? Ps : {})) {
        var Ps;
        qs[as] = ss(Ys)
      }
      return qs
    }
    const nv = "buildAFactory2Game:",
      Iv = 2 * jq.LASER_D + 1,
      kv = jq.LASER_D;

    function xv(ss) {
      return ss(`${nv}colFocusTip`, {
        need: dv(jq.NOVA_FOCUS)
      })
    }

    function Lv(ss, Ms) {
      return ss(Ms.key, Kv(ss, Ms))
    }

    function Tv(ss) {
      const Ms = ss.getStatus();
      return {
        status: Ms,
        entry: Ms ? ss.entryAtRoot(Ms.baf2ColAt) : void 0
      }
    }

    function lv(ss, Ms) {
      return {
        left: 100 * (kv + ss) / Iv + "%",
        top: 100 * (kv + Ms) / Iv + "%"
      }
    }

    function Av(ss) {
      let {
        status: Ms,
        entry: qs
      } = ss;
      const Ps = XM(Ms.baf2ColLasers),
        as = XM(Ms.baf2ColSpots),
        Ys = XM(Ms.baf2ColLive),
        bs = !0 === (null === qs || void 0 === qs ? void 0 : qs.on),
        gs = jq.LASER_D,
        vs = [];
      for (let os = 0; os < 4; os++) {
        const [ss, , Ms] = gP[os];
        if (Ys[os]) {
          const qs = 100 * (gs - 1) / Iv,
            Ps = ss + Ms > 0 ? 100 * (kv + 1) / Iv : 100 * (kv - (gs - 1)) / Iv,
            as = 100 * (kv + .35) / Iv,
            Ys = 30 / Iv,
            Fs = 0 !== ss ? {
              left: `${Ps}%`,
              width: `${qs}%`,
              top: `${as}%`,
              height: `${Ys}%`
            } : {
              top: `${Ps}%`,
              height: `${qs}%`,
              left: `${as}%`,
              width: `${Ys}%`
            };
          vs.push((0, gY.jsx)("i", {
            className: Fa()("Baf2ColDiagramBeam", {
              Off: !bs
            }),
            style: Fs
          }, `beam${os}`))
        }
        const qs = Ps[os] ? "Baf2ColDiagramLaser" : as[os] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        vs.push((0, gY.jsx)("i", {
          className: qs,
          style: lv(ss * gs, Ms * gs)
        }, `spot${os}`))
      }
      for (let os = 0; os < 4; os++) {
        if (Ps[os] || !as[os]) continue;
        const [ss, , qs] = gP[os];
        for (const Ps of Bv(null !== (Fs = Ms.baf2ColGaps) && void 0 !== Fs ? Fs : 0, os)) {
          var Fs;
          vs.push((0, gY.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: lv(ss * Ps, qs * Ps)
          }, `gap${os},${Ps}`))
        }
      }
      for (const [os, , Bs] of null !== (zs = null === qs || void 0 === qs ? void 0 : qs.blockers) && void 0 !== zs ? zs : []) {
        var zs, Xs, ds;
        const ss = os - (null !== (Xs = null === qs || void 0 === qs ? void 0 : qs.focus[0]) && void 0 !== Xs ? Xs : 0),
          Ms = Bs - (null !== (ds = null === qs || void 0 === qs ? void 0 : qs.focus[2]) && void 0 !== ds ? ds : 0);
        vs.push((0, gY.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: lv(ss, Ms)
        }, `block${ss},${Ms}`))
      }
      return (0, gY.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [vs, (0, gY.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function fv(ss) {
      let {
        status: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), Ps = XM(Ms.baf2ColLive).filter(Boolean).length;
      return (0, gY.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, gY.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: xv(qs),
          children: qs(`${nv}colLadder`)
        }), (0, gY.jsx)("ul", {
          children: [1, 2, 3, 4].map((ss => (0, gY.jsx)("li", {
            className: Fa()({
              On: ss === Ps
            }),
            children: qs(`${nv}colLadderChip`, {
              lasers: String(ss),
              time: Xv(ss)
            })
          }, ss)))
        })]
      })
    }

    function Rv(ss) {
      let {
        item: Ms,
        fb: qs,
        need: Ps,
        cap: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), bs = Math.min(qs, Ps);
      return (0, gY.jsxs)("li", {
        className: Fa()("Baf2ColTile", {
          Short: qs < Ps
        }),
        children: [(0, gY.jsx)(yv, {
          item: Ms
        }), (0, gY.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Ys(`${nv}colOutOf`, {
            amount: String(bs),
            cap: String(Ps)
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, gY.jsx)("i", {
            style: {
              width: 100 * bs / Ps + "%"
            }
          })
        }), qs > Ps && (0, gY.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Ys(`${nv}colIntakeHeld`, {
            amount: String(qs),
            cap: String(as)
          })
        })]
      })
    }

    function yv(ss) {
      let {
        item: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)();
      return (0, gY.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, gY.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ra.g)(qs, Ms)
        })]
      })
    }

    function Cv(ss) {
      switch (ss.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function ev(ss) {
      var Ms, qs, as;
      let {
        store: Ys,
        close: bs
      } = ss;
      const {
        t: gs
      } = (0, oa.H)(), vs = Jb(), {
        status: Fs,
        entry: zs
      } = function(ss) {
        const [Ms, qs] = (0, Ps.useState)((() => Tv(ss)));
        return (0, Ps.useEffect)((() => (qs(Tv(ss)), ss.subscribe((() => {
          qs(Tv(ss))
        })))), [ss]), Ms
      }(Ys), [Xs, ds] = (0, Ps.useState)(null), os = null === Fs || void 0 === Fs ? void 0 : Fs.baf2ColHold;
      (0, Ps.useEffect)((() => {
        ds(null)
      }), [os]);
      const Bs = (0, Ps.useRef)({
          p: -1,
          n: 0
        }),
        Os = null !== (Ms = null === Fs || void 0 === Fs ? void 0 : Fs.baf2ColP) && void 0 !== Ms ? Ms : -1;
      Os < Bs.current.p && Bs.current.n++, Bs.current.p = Os;
      const is = (0, Ps.useRef)(null),
        [Ds] = (0, Ps.useState)((() => {
          return (ss = Ys.heldAtOpen()) === MP || ss === qP ? {
            key: `${Fv}colBeltItIn`,
            item: ss
          } : null;
          var ss
        }));
      if (!Fs) return null;
      const ts = Fs.baf2ColMember,
        Gs = Fs.baf2ColP >= 0,
        Zs = function(ss, Ms) {
          if (ss.baf2ColP >= 0 && ss.baf2ColDraw > 0) {
            const Ms = ss.baf2ColWant > 0 ? Math.min(1, ss.baf2ColDraw / ss.baf2ColWant) : 0;
            return {
              focus: ss.baf2ColFocusPerS * Ms,
              draw: ss.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ss.baf2ColState && Ms && Ms.draw > 0 ? {
            ...Ms,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Fs, is.current);
      is.current = Zs.draw > 0 ? Zs : null;
      const Us = "slowed" === Fs.baf2ColState || "noPower" === Fs.baf2ColState,
        Qs = Zv(Fs),
        Ws = null !== Xs && void 0 !== Xs ? Xs : Fs.baf2ColHold,
        Es = function(ss) {
          var Ms, qs;
          return "idle" === ss.baf2ColRxState ? null : null !== (Ms = null === (qs = iv(ss)) || void 0 === qs ? void 0 : qs.fix) && void 0 !== Ms ? Ms : null
        }(Fs),
        cs = null === Es && null === Ds ? function(ss) {
          var Ms;
          const qs = ss.baf2ColSentTo;
          if (!qs) return null;
          const Ps = null !== (Ms = ss.baf2ColSentHeld) && void 0 !== Ms ? Ms : null;
          return {
            key: null === Ps ? `${Fv}colNovaSentToMachine` : `${Fv}colNovaSentTo`,
            target: qs,
            fb: Ps
          }
        }(Fs) : null,
        Ss = Gs ? gs(`${nv}colFocusOf`, {
          focus: dv(Fs.baf2ColP),
          need: dv(jq.NOVA_FOCUS)
        }) : null;
      return (0, gY.jsx)(Pb.b, {
        close: bs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, gY.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, gY.jsx)(Oa.b, {
                  itemName: mq,
                  amount: 0
                })
              }), (0, gY.jsxs)("div", {
                children: [(0, gY.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ra.g)(gs, mq)
                }), (0, gY.jsx)("p", {
                  children: Lv(gs, Dv(Fs))
                })]
              })]
            }), (0, gY.jsx)(ab.f, {
              onClick: bs
            })]
          }), (0, gY.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, gY.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, gY.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, gY.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: gs(Gv(Fs), {
                    time: null === Qs ? "" : YY(gs, Qs)
                  })
                }), (0, gY.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, gY.jsx)("i", {
                    style: {
                      width: (Gs ? 100 * Fs.baf2ColP / jq.NOVA_FOCUS : 0) + "%"
                    }
                  }, Bs.current.n)
                }), (0, gY.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, gY.jsxs)("span", {
                    title: xv(gs),
                    children: [(0, gY.jsx)("b", {
                      children: dv(Zs.focus)
                    }), " ", gs(`${nv}colFocusPerS`)]
                  }), (0, gY.jsxs)("span", {
                    className: Fa()("Baf2ColDraw", {
                      Short: Us
                    }),
                    children: [(0, gY.jsx)(Ba.c, {
                      name: "bolt"
                    }), Us ? gs(`${nv}colDrawOf`, {
                      draw: dv(Fs.baf2ColDraw),
                      want: dv(Fs.baf2ColWant)
                    }) : gs(`${nv}colPowerPerS`, {
                      rate: dv(Zs.draw)
                    })]
                  }), null !== Ss && (0, gY.jsx)("span", {
                    className: "Soft",
                    children: Ss
                  })]
                })]
              }), (0, gY.jsx)("p", {
                className: Fa()("Baf2ColState", Cv(Fs)),
                children: Lv(gs, tv(Fs))
              }), null !== Es && (0, gY.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gs(Es)
              }), null === Es && null !== Ds && (0, gY.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gs(Ds.key, {
                  item: (0, Ra.g)(gs, Ds.item)
                })
              }), cs && (0, gY.jsx)("p", {
                className: "Baf2ColStateFix",
                children: gs(cs.key, {
                  target: (0, Ra.g)(gs, cs.target),
                  amount: String(null !== (qs = cs.fb) && void 0 !== qs ? qs : 0)
                })
              }), (0, gY.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, gY.jsx)(Rv, {
                  item: MP,
                  fb: Fs.baf2ColSa,
                  need: jq.NOVA_SA,
                  cap: jq.SA_CAP
                }), (0, gY.jsx)(Rv, {
                  item: qP,
                  fb: Fs.baf2ColGd,
                  need: jq.NOVA_GD,
                  cap: jq.GD_CAP
                }), (0, gY.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, gY.jsx)(yv, {
                    item: "Nova Matter"
                  }), (0, gY.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: gs(`${nv}colNovaHeld`, {
                      amount: String(Fs.baf2ColOut),
                      cap: String(jq.OUT_CAP)
                    })
                  }), ts && (0, gY.jsx)(ab.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === Fs.baf2ColOut,
                    onClick: () => {
                      vs.send(oM, {
                        baf2ColAt: Fs.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: gs(`${nv}colTake`)
                  })]
                })]
              }), ts && (0, gY.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Ws,
                className: Fa()("Baf2ColHold", {
                  On: Ws
                }),
                onClick: ss => {
                  ss.detail > 0 && ss.currentTarget.blur(), ds(!Ws), vs.send(oM, {
                    baf2ColAt: Fs.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Ws
                  })
                },
                children: [(0, gY.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, gY.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, gY.jsx)("b", {
                    children: gs(`${nv}colHold`)
                  }), (0, gY.jsx)("span", {
                    children: gs(`${nv}colHoldNote`)
                  })]
                })]
              })]
            }), (0, gY.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, gY.jsx)(Av, {
                status: Fs,
                entry: zs
              }), (0, gY.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Jv(Fs.baf2ColLasers, Fs.baf2ColSpots, Fs.baf2ColLive, Zs.beamsOn, null !== (as = Fs.baf2ColGaps) && void 0 !== as ? as : 0).map((ss => (0, gY.jsxs)("li", {
                  className: ss.tone,
                  children: [(0, gY.jsx)("b", {
                    children: Lv(gs, ss.title)
                  }), null !== ss.hint && (0, gY.jsx)("span", {
                    children: Lv(gs, ss.hint)
                  })]
                }, ss.dir)))
              }), (0, gY.jsx)(fv, {
                status: Fs
              })]
            })]
          })]
        })
      })
    }
    const hv = "buildAFactory2Game:",
      Nv = 36e5,
      uv = 864e5;

    function Vv(ss, Ms, qs) {
      return Math.max(0, Math.ceil((ss + Ms - Math.max(qs, ss)) / 1e3))
    }

    function wv(ss) {
      return ss.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function rv(ss) {
      return "Homestead" === ss
    }

    function jv(ss) {
      return function(ss) {
        let Ms = 0;
        for (const qs of ss) {
          const ss = /^Island ([1-9]\d{0,5})$/.exec(qs);
          ss && (Ms = Math.max(Ms, Number(ss[1])))
        }
        return `Island ${Ms+1}`
      }(ss.map((ss => ss.baf2IslandName)))
    }

    function mv(ss, Ms) {
      return function(ss) {
        return `${hv}islandsBlocked${ss[0].toUpperCase()}${ss.slice(1)}`
      }("degraded" === ss && 0 === Ms ? "stuck" : ss)
    }

    function sF(ss) {
      return ss.filter((ss => {
        var Ms;
        return !ss.baf2IslandActive && void 0 === ss.baf2IslandUnreadable && void 0 === (null === (Ms = ss.baf2IslandCoop) || void 0 === Ms ? void 0 : Ms.baf2CoopState)
      })).length
    }

    function MF(ss) {
      return "coopMoving" === ss || "coopUnreachable" === ss
    }

    function qF(ss, Ms) {
      const qs = Ms > 0;
      return {
        change: null === ss && !qs,
        switch: (null === ss || "degraded" === ss || MF(ss)) && !qs,
        rename: "loading" !== ss && "degraded" !== ss && "stuck" !== ss
      }
    }

    function PF(ss, Ms) {
      return void 0 === ss || "corrupt" === ss && Ms
    }
    const aF = Za.b + 15e3;

    function YF(ss, Ms, qs) {
      if (null !== ss && void 0 !== ss && ss.untilGone) {
        var Ps;
        return !("dismiss" === ss.untilGone && void 0 === (null === (Ps = Ms.baf2IslandCoop) || void 0 === Ps ? void 0 : Ps.baf2CoopState)) && qs - ss.atMs < aF
      }
      return void 0 !== ss && qs - ss.atMs < Za.b && Ms.baf2IslandName === ss.from
    }

    function bF(ss) {
      return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.core : "islands" === (null === ss || void 0 === ss ? void 0 : ss.kind) ? ss.backToCore : void 0
    }

    function gF(ss) {
      return `\0${ss}\0`
    }

    function vF(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ps = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Ys of Object.keys(qs)) Ps[Ys] = gF(Ys);
      let as = Object.keys(Ps).length > 0 ? ss(Ms, Ps) : ss(Ms);
      for (const [Ys, bs] of Object.entries(qs)) as = as.split(gF(Ys)).join(bs);
      return as
    }

    function FF(ss, Ms) {
      return ss ? Ms ? "enabled" : "disabled" : "hidden"
    }
    const zF = {
      removed: `${hv}islandsCoopRemoved`,
      deleted: `${hv}islandsCoopDeleted`,
      notReady: `${hv}islandsCoopNotReady`,
      gone: `${hv}islandsCoopGone`
    };

    function XF(ss) {
      var Ms;
      return "member" !== (null === (Ms = ss.baf2IslandCoop) || void 0 === Ms ? void 0 : Ms.baf2CoopRole) && "newer" !== ss.baf2IslandUnreadable
    }

    function dF(ss, Ms, qs, Ps, as, Ys) {
      const bs = ss.baf2IslandActive,
        gs = ss.baf2IslandUnreadable,
        vs = ss.baf2IslandCoop,
        Fs = function(ss, Ms, qs) {
          return {
            switch: ss.switch && void 0 === Ms,
            delete: ss.change && PF(Ms, qs)
          }
        }(Ms, gs, Ps),
        zs = bs && void 0 !== vs && void 0 === vs.baf2CoopState && "coopUnreachable" === Ys,
        Xs = {
          switch: FF((!bs || zs) && void 0 === gs, zs || Fs.switch),
          switchLabel: zs ? "tryAgain" : "switch",
          rename: FF(!0, Ms.rename),
          delete: FF(!bs, Fs.delete),
          deleteWaits: !bs && PF(gs, Ps),
          people: FF(void 0 !== ss.baf2IslandInvitable || as && bs && void 0 === gs && void 0 === vs, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ds = !bs && Fs.delete;
      if (void 0 === vs) return qs ? {
        ...Xs,
        delete: FF(!bs, !1),
        deleteWaits: !1,
        note: ds ? {
          key: `${hv}islandsCoopKeepOwn`
        } : null
      } : Xs;
      const os = vs.baf2CoopState,
        Bs = vs.baf2CoopMembers.length > 1,
        Os = {
          ...Xs,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== os && "member" === vs.baf2CoopRole) return {
        ...Os,
        dismiss: FF(!0, Ms.rename),
        note: {
          key: zF[os],
          names: {
            owner: vs.baf2CoopOwner
          }
        }
      };
      if (void 0 !== os) {
        let ss = {
          key: `${hv}islandsCoopOwnLost`
        };
        return ds && Bs ? ss = {
          key: `${hv}islandsCoopDeleteMembers`
        } : ds && qs && (ss = {
          key: `${hv}islandsCoopKeepOwn`
        }), {
          ...Os,
          delete: FF(!bs, Fs.delete && !Bs && !qs),
          deleteWaits: Xs.deleteWaits && !Bs && !qs,
          note: ss
        }
      }
      if ("member" === vs.baf2CoopRole) return {
        ...Xs,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: FF(!0, bs ? Ms.switch : Ms.rename)
      };
      const is = vs.baf2CoopManageHere;
      let Ds = null;
      var ts;
      is || bs ? ds && Bs ? Ds = {
        key: `${hv}islandsCoopDeleteMembers`
      } : ds && qs && (Ds = {
        key: `${hv}islandsCoopKeepOwn`
      }) : Ds = {
        key: null !== (ts = vs.baf2CoopLeft) && void 0 !== ts && ts.length ? `${hv}islandsCoopManageThereClaim` : `${hv}islandsCoopManageThere`
      };
      return {
        ...Xs,
        rename: FF(!0, Ms.rename && is),
        delete: FF(!bs, Fs.delete && !Bs && !qs),
        deleteWaits: Xs.deleteWaits && !Bs && !qs,
        people: "enabled",
        peopleLabel: "players",
        unshare: FF(is && bs && !Bs, Ms.change),
        remove: is,
        note: Ds
      }
    }

    function oF(ss) {
      var Ms;
      const qs = ss.baf2IslandCoop;
      if ("owner" !== (null === qs || void 0 === qs ? void 0 : qs.baf2CoopRole) || void 0 !== qs.baf2CoopState || null === (Ms = qs.baf2CoopLeft) || void 0 === Ms || !Ms.length) return null;
      const Ps = ss.baf2IslandActive && qs.baf2CoopManageHere;
      return {
        left: qs.baf2CoopLeft,
        claim: Ps,
        goThere: !Ps && qs.baf2CoopManageHere
      }
    }

    function BF(ss) {
      return ss.baf2CoopMembers.length >= ss.baf2CoopMax
    }

    function OF(ss, Ms, qs) {
      return void 0 !== ss && Ms < ss.answer && qs - ss.atMs < Za.b
    }
    const JF = "buildAFactory2Game:";

    function iF(ss, Ms) {
      return {
        onKeyDown: qs => {
          qs.stopPropagation(), qs.nativeEvent.isComposing || 229 === qs.nativeEvent.keyCode || ("Enter" === qs.key ? (qs.preventDefault(), ss()) : "Escape" === qs.key && (qs.preventDefault(), Ms()))
        }
      }
    }

    function DF(ss) {
      return {
        onKeyDown: Ms => {
          "Escape" !== Ms.key || Ms.nativeEvent.isComposing || (Ms.preventDefault(), Ms.stopPropagation(), ss())
        }
      }
    }

    function tF(ss) {
      ss.currentTarget.select()
    }

    function GF(ss, Ms) {
      (0, Ps.useEffect)((() => {
        var qs;
        ss && (null === (qs = Ms.current) || void 0 === qs || qs.scrollIntoView({
          block: "nearest"
        }))
      }), [ss, Ms])
    }

    function ZF(ss) {
      const [Ms, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        const Ms = document.querySelector(".UiRequests"),
          Ps = ss.current;
        if (!Ms || !Ps || "undefined" === typeof ResizeObserver) return;
        const as = () => {
          const ss = Ms.getBoundingClientRect(),
            as = Ps.getBoundingClientRect(),
            Ys = Ps.parentElement,
            bs = Ys && parseFloat(getComputedStyle(Ys).paddingTop) || 0,
            gs = function(ss, Ms, qs, Ps) {
              if (!ss || ss.height <= 0 || ss.right <= Ms.left || ss.left >= Ms.right) return null;
              const as = Math.max(Ps, ss.bottom + 8);
              return {
                marginTop: Math.round(as - Ps),
                maxHeight: Math.max(0, Math.floor(qs - as - Ps))
              }
            }(ss, as, window.innerHeight, bs);
          qs((ss => (null === ss || void 0 === ss ? void 0 : ss.marginTop) === (null === gs || void 0 === gs ? void 0 : gs.marginTop) && (null === ss || void 0 === ss ? void 0 : ss.maxHeight) === (null === gs || void 0 === gs ? void 0 : gs.maxHeight) ? ss : gs))
        };
        as();
        const Ys = new ResizeObserver(as);
        return Ys.observe(Ms), window.addEventListener("resize", as), () => {
          Ys.disconnect(), window.removeEventListener("resize", as)
        }
      }), [ss]), Ms
    }

    function UF() {
      (0, Ps.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function QF(ss) {
      (0, Ps.useEffect)((() => {
        var Ms;
        null === (Ms = ss.current) || void 0 === Ms || Ms.focus()
      }), [ss])
    }

    function WF(ss) {
      const [Ms, qs] = (0, Ps.useState)(Date.now);
      return (0, Ps.useEffect)((() => {
        const Ms = window.setInterval((() => {
          qs(Date.now())
        }), ss);
        return () => {
          window.clearInterval(Ms)
        }
      }), [ss]), Ms
    }

    function EF(ss) {
      let {
        tier: Ms,
        t: qs
      } = ss;
      const {
        kind: Ps,
        short: as
      } = is(Ms), Ys = os(Ms, Bs), bs = qs(`${JF}${Ys.key}`, {
        ...Ys.params,
        name: qs(`${JF}${Ds(Ms).nameKey}`)
      });
      return (0, gY.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, gY.jsx)("span", {
          className: Fa()("Baf2IslandTierPip", {
            Stage: "tier" !== Ps
          }),
          "aria-hidden": "true",
          children: as
        }), bs]
      })
    }

    function cF(ss) {
      let {
        note: Ms,
        className: qs,
        t: Ps
      } = ss;
      return (0, gY.jsx)("p", {
        className: Fa()("Baf2IslandNote", qs),
        children: vF(Ps, Ms.key, Ms.names, Ms.params)
      })
    }
    const SF = "buildAFactory2Game:";

    function pF(ss) {
      let {
        message: Ms,
        arrivedAtMs: qs,
        close: as,
        leave: Ys
      } = ss;
      const bs = Jb(),
        {
          t: gs
        } = (0, oa.H)(),
        vs = WF(1e3),
        Fs = (0, Ps.useRef)(null);
      UF(), (0, Ps.useEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.focus()
      }), []);
      const zs = Vv(qs, Ms.baf2TransferInMs, vs),
        Xs = qs + Ms.baf2TransferInMs - 1e3,
        [ds, os] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        const ss = window.setTimeout((() => {
          os(Xs)
        }), Math.max(0, Xs - Date.now()));
        return () => {
          window.clearTimeout(ss)
        }
      }), [Xs]);
      const Bs = ds === Xs || vs >= Xs,
        Os = Ms.baf2TransferIsland,
        is = Ms.baf2TransferOwner;
      return (0, gY.jsx)(Pb.b, {
        close: as,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, gY.jsxs)("section", {
          ref: Fs,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === is ? vF(gs, `${SF}islandsTransferOwn`, {
                  island: Os
                }) : vF(gs, `${SF}islandsTransfer`, {
                  island: Os,
                  owner: is
                })
              }), (0, gY.jsx)("p", {
                children: Bs ? gs(`${SF}islandsTransferNow`) : gs(`${SF}islandsTransferIn`, {
                  time: YY(gs, zs)
                })
              })]
            }), (0, gY.jsx)(ab.f, {
              ariaLabel: gs(`${SF}islandsClose`),
              onClick: as
            })]
          }), !Bs && (0, gY.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, gY.jsx)("p", {
              className: "Baf2TransferNote",
              children: gs(`${SF}islandsTransferNote`)
            }), (0, gY.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, gY.jsx)(ab.c, {
                onClick: () => {
                  bs.send(aM, {
                    baf2CoopAction: "stay"
                  }), Ys()
                },
                children: gs(`${SF}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var HF = qs(1777),
      KF = qs(1380),
      nF = qs.n(KF);
    const IF = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const kF = "buildAFactory2Game:",
      xF = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function LF(ss, Ms, qs) {
      return void 0 === Ms ? qs : "string" === typeof Ms ? Ms : Array.isArray(Ms) ? Ms.map((Ms => "string" === typeof Ms ? Ms : "translationKey" in Ms ? ss(Ms.translationKey) : "")).join("") : ss(Ms.translationKey)
    }

    function TF(ss) {
      const Ms = {};
      for (const [qs, Ps] of Object.entries(null !== ss && void 0 !== ss ? ss : {})) Ms[qs] = Ps < 0 ? aY(Ps) : Ps.toLocaleString("en-US");
      return Ms
    }

    function lF(ss, Ms) {
      const qs = Ms ? "touch" : "mouse";
      return {
        use: ss(`${kF}lookUse_${qs}`),
        Use: ss(`${kF}lookUseStart_${qs}`)
      }
    }
    const AF = (0, Ps.memo)((function(ss) {
      let {
        item: Ms
      } = ss;
      return (0, gY.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, gY.jsx)(Oa.b, {
          itemName: Ms,
          amount: 0
        })
      })
    }));

    function fF(ss) {
      let {
        label: Ms,
        percent: qs,
        progress: Ps
      } = ss;
      return (0, gY.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, gY.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Ms}: ${Ps}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": qs,
          children: (0, gY.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${qs}%`
            }
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Ps
        })]
      })
    }

    function RF(ss) {
      let {
        chips: Ms
      } = ss;
      return (0, gY.jsx)("span", {
        className: "Baf2QuestChips",
        children: Ms.map((ss => {
          let [Ms, qs, Ps] = ss;
          const as = qs >= Ps;
          return (0, gY.jsxs)("span", {
            className: Fa()("Baf2QuestChip", {
              Met: as
            }),
            children: [(0, gY.jsx)(AF, {
              item: Ms
            }), (0, gY.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: as ? `\u2713${Ps}` : `${qs}/${Ps}`
            })]
          }, Ms)
        }))
      })
    }

    function yF(ss, Ms) {
      const {
        key: qs,
        params: Ps
      } = os(Ms, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ss(`${kF}${qs}`, {
        ...Ps,
        name: ss(`${kF}${Ds(Ms).nameKey}`)
      })
    }

    function CF(ss) {
      let {
        core: Ms,
        t: qs
      } = ss;
      const [Ps, as] = Ms, Ys = as > 0 ? Math.floor(100 * Ps / as) : 100;
      return (0, gY.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": qs(`${kF}questCoreLabel`, {
          have: String(Ps),
          need: String(as)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ys,
        children: [(0, gY.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: qs(`${kF}questCore`, {
            percent: String(Ys)
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, gY.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Ys}%`
            }
          })
        })]
      })
    }

    function eF(ss) {
      let {
        rows: Ms,
        t: qs
      } = ss;
      const Ps = Ms.filter((ss => ss.done)).length;
      return (0, gY.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": qs(`${kF}questStepsProgress`, {
          done: String(Ps),
          total: String(Ms.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Ms.length,
        "aria-valuenow": Ps,
        children: Ms.map((ss => (0, gY.jsx)("span", {
          className: Fa()("Baf2QuestSegment", {
            Done: ss.done,
            Current: ss.current
          })
        }, ss.id)))
      })
    }
    const hF = (0, Ps.memo)(uF, NF);

    function NF(ss, Ms) {
      const qs = qs => ss.view.itemNames[qs] === Ms.view.itemNames[qs];
      return ss.t === Ms.t && ss.extra === Ms.extra && (null === ss.row.item || qs(ss.row.item)) && ss.row.madeFor.every(qs) && ss.row.also.every(qs) && nF()(ss.row, Ms.row)
    }

    function uF(ss) {
      let {
        row: Ms,
        view: qs,
        t: Ps,
        extra: as
      } = ss;
      const {
        isTouchScreen: Ys
      } = (0, ba.p)(["isTouchScreen"]), bs = Ms.item ? function(ss, Ms, qs) {
        return 1 !== qs && IF.has(ss) ? da(Ms) : null
      }(Ms.key, Ms.item, Ms.total) : null, gs = bs ? Ps(bs) : Ms.item ? LF(Ps, qs.itemNames[Ms.item], Ms.item) : "", vs = Ms.also.map((ss => LF(Ps, qs.itemNames[ss], ss))), Fs = vs.join(", "), zs = function(ss, Ms) {
        var qs;
        return Ms.length < 2 ? null !== (qs = Ms[0]) && void 0 !== qs ? qs : "" : ss(`${kF}listAnd`, {
          rest: Ms.slice(0, -1).join(ss(`${kF}listComma`)),
          last: Ms[Ms.length - 1]
        })
      }(Ps, [gs, ...vs]), Xs = Ps(`${kF}${Ms.key}`, {
        ...lF(Ps, Ys),
        ...TF(Ms.params),
        item: gs,
        also: Fs,
        itemList: zs,
        total: String(Ms.total)
      }), [ds, ...os] = Xs.split("\n"), Bs = Ms.total > 1 && !Ms.done && !Ms.away;
      return (0, gY.jsxs)("li", {
        className: Fa()("Baf2QuestStep", {
          Done: Ms.done,
          Current: Ms.current,
          JustFinished: Ms.justFinished,
          Away: Ms.away
        }),
        children: [!Ms.done && null !== Ms.item && (0, gY.jsx)(AF, {
          item: Ms.item
        }), (Ms.done || null === Ms.item) && (0, gY.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Ms.done ? "\u2713" : "\u25cb"
        }), (0, gY.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, gY.jsx)("strong", {
            children: ds
          }), os.length > 0 && (0, gY.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: os.join(" ")
          }), !Ms.done && Ms.madeFor.length > 0 && (0, gY.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ps("buildAFactory2Game:questRowFor", {
              items: Ms.madeFor.map((ss => LF(Ps, qs.itemNames[ss], ss))).join(" \u2192 ")
            })
          }), Bs && (0, gY.jsx)(fF, {
            label: ds,
            percent: Math.round(100 * Ms.amount / Ms.total),
            progress: `${Ms.amount.toLocaleString("en-US")}/${Ms.total.toLocaleString("en-US")}`
          }), !Ms.done && !Ms.away && Ms.chips && Ms.chips.length > 0 && (0, gY.jsx)(RF, {
            chips: Ms.chips
          }), as]
        })]
      })
    }
    const VF = "buildAFactory2Game:",
      wF = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      rF = {
        on: `${VF}tutorialButtonOn`,
        hud: `${VF}tutorialButtonHud`,
        off: `${VF}tutorialButtonOff`
      },
      jF = {
        on: `${VF}tutorialPickedOn`,
        hud: `${VF}tutorialPickedHud`,
        off: `${VF}tutorialPickedOff`
      };
    class mF {
      constructor(ss, Ms, qs) {
        this.requests = ss, this.quests = Ms, this.toasts = qs
      }
      next() {
        const ss = function(ss) {
            return Hs[(Hs.indexOf(ss) + 1) % Hs.length]
          }(this.quests.get().tutorial),
          Ms = this.quests.setTutorial(ss);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ss,
          baf2TutorialSeq: Ms
        }), this.toasts.show({
          baf2ToastText: [(0, Cs.ve)({
            translationKey: jF[ss]
          }, Cs.G.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function sz(ss, Ms) {
      let [qs, Ps] = Ms;
      return ss(`${kF}${qs}`, TF(Ps))
    }

    function Mz(ss) {
      let [Ms, qs] = ss;
      return Ms + JSON.stringify(qs)
    }

    function qz(ss) {
      let {
        goal: Ms,
        t: qs
      } = ss;
      return Ms ? (0, gY.jsx)("span", {
        className: "Baf2BookGoal",
        children: qs(`${kF}${Ms}`)
      }) : null
    }

    function Pz(ss) {
      let {
        view: Ms,
        t: qs
      } = ss;
      if (!Ms.name) return null;
      const Ps = Ha(Ms.rows);
      return (0, gY.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, gY.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: qs(`${kF}currentQuest`)
        }), (0, gY.jsx)("strong", {
          className: "Baf2BookTitle",
          children: sz(qs, Ms.name)
        }), (0, gY.jsx)(qz, {
          goal: Ms.goal,
          t: qs
        }), Ps.length > 1 && (0, gY.jsx)(eF, {
          rows: Ps,
          t: qs
        }), (0, gY.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Ms.rows.map((ss => (0, gY.jsx)(hF, {
            row: ss,
            view: Ms,
            t: qs
          }, ss.id)))
        }), Ms.reward && (0, gY.jsxs)("span", {
          className: "Baf2BookReward",
          children: [qs(`${kF}questReward`), (0, gY.jsx)(AF, {
            item: Ms.reward
          }), LF(qs, Ms.itemNames[Ms.reward], Ms.reward)]
        })]
      })
    }

    function az(ss) {
      let {
        quest: Ms,
        upcoming: qs,
        t: Ps
      } = ss;
      return (0, gY.jsxs)("li", {
        className: Fa()("Baf2BookQuest", {
          Done: Ms[3],
          Upcoming: qs
        }),
        children: [(0, gY.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Ms[3] ? "\u2713" : "\u25cb"
        }), (0, gY.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, gY.jsx)("strong", {
            className: "Baf2BookTitle",
            children: sz(Ps, Ms)
          }), (0, gY.jsx)(qz, {
            goal: Ms[2],
            t: Ps
          })]
        })]
      })
    }

    function Yz(ss) {
      let {
        done: Ms,
        total: qs,
        t: Ps
      } = ss;
      const as = qs > 0 ? Math.round(100 * Ms / qs) : 0,
        Ys = Ps(`${kF}questBookChapterProgress`, {
          done: String(Ms),
          total: String(qs)
        });
      return (0, gY.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, gY.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Ys,
          "aria-valuemin": 0,
          "aria-valuemax": qs,
          "aria-valuenow": Ms,
          children: (0, gY.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${as}%`
            }
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Ys
        })]
      })
    }

    function bz(ss) {
      let {
        view: Ms,
        tier: qs,
        quests: Ps,
        t: as
      } = ss;
      const Ys = qs === Ms.tier,
        bs = (null !== Ps && void 0 !== Ps ? Ps : []).filter((ss => !ss[4])),
        gs = (null !== Ps && void 0 !== Ps ? Ps : []).filter((ss => ss[4])),
        vs = bs.filter((ss => ss[3])).length,
        Fs = Ys && Ms.name ? Mz(Ms.name) : null,
        zs = bs.findIndex((ss => !ss[3] && Mz(ss) === Fs));
      return (0, gY.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, gY.jsx)("h3", {
            children: yF(as, qs)
          }), bs.length > 0 && (0, gY.jsx)(Yz, {
            done: vs,
            total: bs.length,
            t: as
          }), Ys && Ms.core && (0, gY.jsx)(CF, {
            core: Ms.core,
            t: as
          })]
        }), (0, gY.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Ps && Ys && (0, gY.jsx)(Pz, {
            view: Ms,
            t: as
          }), bs.map(((ss, qs) => qs === zs ? (0, gY.jsx)(Pz, {
            view: Ms,
            t: as
          }, Mz(ss)) : (0, gY.jsx)(az, {
            quest: ss,
            upcoming: !ss[3],
            t: as
          }, Mz(ss))))]
        }), Ys && Ms.side && (0, gY.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, gY.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: as(`${kF}questSide`)
          }), (0, gY.jsx)("strong", {
            className: "Baf2BookTitle",
            children: sz(as, Ms.side.name)
          }), (0, gY.jsx)(qz, {
            goal: Ms.side.goal,
            t: as
          }), (0, gY.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, gY.jsx)(hF, {
              row: Ms.side.row,
              view: Ms,
              t: as
            })
          })]
        }), gs.length > 0 && (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: as(`${kF}questBookSidesDone`)
          }), (0, gY.jsx)("ol", {
            className: "Baf2BookQuests",
            children: gs.map((ss => (0, gY.jsx)(az, {
              quest: ss,
              upcoming: !1,
              t: as
            }, Mz(ss))))
          })]
        })]
      })
    }

    function gz(ss) {
      var Ms, qs, Ys;
      let {
        store: bs,
        tutorial: gs,
        close: vs
      } = ss;
      const {
        t: Fs
      } = (0, oa.H)(), Xs = (0, HF.i)(Ua, bs.get()), ds = null !== (Ms = Xs.tier) && void 0 !== Ms ? Ms : 1, [os, Bs] = (0, Ps.useState)(null), Ds = (null === os || void 0 === os ? void 0 : os.at) === ds ? os.tier : ds, ts = (0, Ps.useRef)(null), Gs = null !== Xs.chapters;
      (0, Ps.useEffect)((() => {
        var ss;
        ts.current && (ts.current.scrollTop = 0);
        const Ms = null === (ss = ts.current) || void 0 === ss ? void 0 : ss.querySelector(".Baf2BookQuest.Current");
        if (ts.current && Ms) {
          const ss = Ms.getBoundingClientRect().bottom - ts.current.getBoundingClientRect().bottom;
          ss > 0 && (ts.current.scrollTop += Math.min(ss, Ms.getBoundingClientRect().top - ts.current.getBoundingClientRect().top))
        }
      }), [Ds, Gs]);
      const Zs = null === (qs = Xs.chapters) || void 0 === qs ? void 0 : qs.find((ss => {
        let [Ms] = ss;
        return Ms === Ds
      }));
      return (0, gY.jsx)(Pb.b, {
        close: vs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: xF,
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Fs(`${kF}questBookTitle`)
            }), (0, gY.jsx)(ab.j, {
              className: "Baf2BookTutorialButton",
              disabled: !Xs.tutorialKnown,
              ariaLabel: Fs(rF[Xs.tutorial]),
              title: Fs(rF[Xs.tutorial]),
              onClick: () => {
                gs.next()
              },
              children: (0, gY.jsx)(Ba.c, {
                name: wF[Xs.tutorial]
              })
            }), (0, gY.jsx)(ab.f, {
              onClick: vs
            })]
          }), (0, gY.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Fs(`${kF}questBookChapters`),
            "data-pad-initial-area": !0,
            children: as.slice(0, zs()).map(((ss, Ms) => {
              const qs = Ms + 1,
                {
                  kind: Ps,
                  short: as
                } = is(qs),
                Ys = Os(qs, ds),
                bs = Ys ? Fs(`${kF}coreAtomicHidden`) : yF(Fs, qs);
              return (0, gY.jsx)("li", {
                children: (0, gY.jsx)("button", {
                  type: "button",
                  className: Fa()({
                    Stage: "tier" !== Ps,
                    Atomic: "atomic" === Ps,
                    Current: qs === ds,
                    Selected: qs === Ds
                  }),
                  disabled: qs > ds,
                  "aria-pressed": qs === Ds,
                  "aria-label": bs,
                  title: Ys ? void 0 : bs,
                  onClick: () => {
                    Bs({
                      tier: qs,
                      at: ds
                    })
                  },
                  children: Ys ? "?" : as
                })
              }, ss.nameKey)
            }))
          }), (0, gY.jsxs)("div", {
            ref: ts,
            className: "Baf2BookBody",
            children: [Sa(Xs) && Ds === ds && (0, gY.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Fs(`${kF}questBookAllDone`)
            }), (0, gY.jsx)(bz, {
              view: Xs,
              tier: Ds,
              quests: null !== (Ys = null === Zs || void 0 === Zs ? void 0 : Zs[1]) && void 0 !== Ys ? Ys : null,
              t: Fs
            })]
          })]
        })
      })
    }
    const vz = "buildAFactory2Game:";

    function Fz(ss) {
      let {
        tiers: Ms,
        from: qs,
        tier: Ps,
        shown: as,
        Jo: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), gs = Ms.map(((ss, Ms) => {
        const gs = qs + Ms,
          {
            kind: vs,
            short: Fs
          } = is(gs),
          zs = Os(gs, Ps);
        return (0, gY.jsx)("li", {
          children: (0, gY.jsx)("button", {
            type: "button",
            className: Fa()({
              Stage: "tier" !== vs,
              Silhouette: zs,
              Reached: gs <= Ps,
              Current: gs === Ps,
              Next: gs === Ps + 1,
              Selected: gs === as
            }),
            disabled: zs,
            "aria-pressed": gs === as,
            "aria-label": zs ? bs(`${vz}coreAtomicHidden`) : void 0,
            title: zs ? void 0 : bs(`${vz}${ss.nameKey}`),
            onClick: () => {
              Ys(gs)
            },
            children: zs ? "?" : Fs
          })
        }, ss.nameKey)
      }));
      return (0, gY.jsx)(gY.Fragment, {
        children: gs
      })
    }

    function zz(ss) {
      let {
        id: Ms,
        label: qs,
        tiers: Ps,
        from: as,
        ...Ys
      } = ss;
      return (0, gY.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, gY.jsx)("span", {
          id: Ms,
          className: "Baf2CoreLadderLabel",
          children: qs
        }), (0, gY.jsx)("ol", {
          "aria-labelledby": Ms,
          children: (0, gY.jsx)(Fz, {
            ...Ys,
            tiers: Ps,
            from: as
          })
        })]
      })
    }

    function Xz(ss) {
      const {
        t: Ms
      } = (0, oa.H)(), qs = as.findIndex((ss => void 0 !== ss.stage)), Ps = as.findIndex((ss => void 0 !== ss.reactorTier)), Ys = qs < 0 ? as : as.slice(0, qs), bs = qs < 0 ? [] : as.slice(qs, Ps < 0 ? void 0 : Ps), vs = Ps < 0 || !gs() ? [] : as.slice(Ps);
      return (0, gY.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, gY.jsx)(zz, {
          ...ss,
          id: "baf2CoreTiersLabel",
          label: Ms(`${vz}coreTiersLabel`),
          tiers: Ys,
          from: 1
        }), bs.length > 0 && (0, gY.jsx)(zz, {
          ...ss,
          id: "baf2CoreStagesLabel",
          label: Ms(`${vz}coreStagesLabel`),
          tiers: bs,
          from: qs + 1
        }), vs.length > 0 && (0, gY.jsx)(zz, {
          ...ss,
          id: "baf2CoreAtomicLabel",
          label: Ms(`${vz}coreAtomicLabel`),
          tiers: vs,
          from: Ps + 1
        })]
      })
    }
    const dz = "buildAFactory2Game:";

    function oz(ss) {
      let {
        item: Ms,
        itemNames: qs,
        children: Ps
      } = ss;
      return (0, gY.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, gY.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, gY.jsx)(Ja.c, {
          text: qs[Ms]
        }), Ps]
      })
    }

    function Bz(ss) {
      const Ms = new Map;
      for (const {
          block: Ps
        }
        of ss.newDeposits) {
        var qs;
        Ms.set(Ps, (null !== (qs = Ms.get(Ps)) && void 0 !== qs ? qs : 0) + 1)
      }
      return [...Ms]
    }

    function Oz(ss) {
      let {
        value: Ms,
        label: qs,
        more: Ps
      } = ss;
      return (0, gY.jsxs)("li", {
        children: [(0, gY.jsx)("strong", {
          children: Ms
        }), (0, gY.jsx)("span", {
          children: qs
        }), Ps > 0 && (0, gY.jsxs)("em", {
          children: ["+", Ps]
        })]
      })
    }

    function Jz(ss) {
      let {
        items: Ms,
        itemNames: qs
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), [Ys, bs] = (0, Ps.useState)(null), gs = null !== Ys && Ms.includes(Ys) ? Ys : null;
      return (0, gY.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, gY.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: as(`${dz}coreRewardUnlocks`)
        }), (0, gY.jsx)("ul", {
          children: Ms.map((ss => (0, gY.jsx)("li", {
            children: (0, gY.jsx)("button", {
              type: "button",
              className: Fa()("Baf2PanelIcon", {
                Picked: ss === gs
              }),
              title: (0, Ra.g)(as, ss),
              "aria-label": (0, Ra.g)(as, ss),
              "aria-pressed": ss === gs,
              onClick: () => {
                bs(ss === gs ? null : ss)
              },
              children: (0, gY.jsx)(Oa.b, {
                itemName: ss,
                amount: 0
              })
            })
          }, ss)))
        }), (0, gY.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== gs && (0, gY.jsxs)(gY.Fragment, {
            children: [(0, gY.jsx)(Ja.c, {
              text: qs[gs]
            }), " \xb7 ", (0, gY.jsx)(Ja.c, {
              text: qs[Ss(gs)]
            })]
          }), null === gs && as(`${dz}coreRecipeTap`)]
        })]
      })
    }

    function iz(ss) {
      var Ms, qs;
      let {
        def: Ps,
        tier: as,
        itemNames: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), gs = as > 1 ? Ds(as - 1) : void 0, vs = Math.round(2 * Ps.islandRadius), Fs = gs ? Math.round(2 * gs.islandRadius) : vs, zs = as >= 3 ? oP(as) : null;
      return (0, gY.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, gY.jsxs)("ul", {
          className: Fa()("Baf2CoreStats", {
            Four: null !== zs
          }),
          children: [(0, gY.jsx)(Oz, {
            value: `${vs}\xd7${vs}`,
            label: bs(`${dz}coreStatIsland`),
            more: vs - Fs
          }), (0, gY.jsx)(Oz, {
            value: String(Ps.machineAllowance),
            label: bs(`${dz}coreStatMachines`),
            more: Ps.machineAllowance - (null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.machineAllowance) && void 0 !== Ms ? Ms : Ps.machineAllowance)
          }), (0, gY.jsx)(Oz, {
            value: String(Ps.beltAllowance),
            label: bs(`${dz}coreStatBelts`),
            more: Ps.beltAllowance - (null !== (qs = null === gs || void 0 === gs ? void 0 : gs.beltAllowance) && void 0 !== qs ? qs : Ps.beltAllowance)
          }), null !== zs && (0, gY.jsx)(Oz, {
            value: String(zs),
            label: bs(`${dz}coreStatStorage`),
            more: zs - (gs ? oP(as - 1) : zs)
          })]
        }), Ps.reward && (0, gY.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, gY.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bs(`${dz}coreRewardItem`)
          }), (0, gY.jsx)(oz, {
            item: Ps.reward,
            itemNames: Ys
          })]
        }), Ps.newDeposits.length > 0 && (0, gY.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, gY.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bs(Ps.newDeposits.length > 1 ? `${dz}coreRewardDeposits` : `${dz}coreRewardDeposit`)
          }), Bz(Ps).map((ss => {
            let [Ms, qs] = ss;
            return (0, gY.jsx)(oz, {
              item: Ms,
              itemNames: Ys,
              children: qs > 1 && ` \xd7${qs}`
            }, Ms)
          }))]
        }), Ps.unlocks.length > 0 && (0, gY.jsx)(Jz, {
          items: Ps.unlocks,
          itemNames: Ys
        }), (0, gY.jsx)(Dz, {
          tier: as
        })]
      })
    }

    function Dz(ss) {
      let {
        tier: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), Ps = qa[Ms];
      if (!Ps) return null;
      const as = Ma(Ms, 0, 0).barrierMax !== Ma(Ms - 1, 0, 0).barrierMax;
      return (0, gY.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, gY.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: as ? VP.Chestplate : uP,
            amount: 0
          })
        }), qs(`${dz}gearPerkLine`, {
          perk: qs(`${dz}${Ps}`)
        })]
      })
    }

    function tz(ss, Ms) {
      return null === ss ? Ms : ss.value
    }

    function Gz(ss, Ms, qs, Ps) {
      return null === ss || qs - ss.atMs >= Ps ? null : Object.is(ss.value, Ms) ? ss.armed ? null : ss : ss.armed ? ss : {
        ...ss,
        armed: !0
      }
    }

    function Zz(ss, Ms) {
      const qs = Ms.filter((Ms => {
        var qs;
        return !1 !== (null === (qs = ss.get(Ms)) || void 0 === qs ? void 0 : qs.value)
      }));
      for (const [Ps, as] of ss) as.value && !Ms.includes(Ps) && qs.push(Ps);
      return qs
    }

    function Uz(ss, Ms) {
      const [qs, as] = (0, Ps.useState)((() => new Map)), Ys = () => {
        as((Ms => function(ss, Ms, qs, Ps) {
          var as;
          let Ys = null;
          for (const [bs, gs] of ss) {
            const as = Gz(gs, Ms(bs), qs, Ps);
            as !== gs && (Ys ??= new Map(ss), null === as ? Ys.delete(bs) : Ys.set(bs, as))
          }
          return null !== (as = Ys) && void 0 !== as ? as : ss
        }(Ms, ss, Date.now(), Za.b)))
      };
      (0, Ps.useEffect)((() => {
        Ys()
      }), [Ms]), (0, Ps.useEffect)((() => {
        if (0 === qs.size) return;
        const ss = Math.min(...[...qs.values()].map((ss => ss.atMs))),
          Ms = setTimeout(Ys, Math.max(0, ss + Za.b - Date.now()) + 1);
        return () => {
          clearTimeout(Ms)
        }
      }), [qs, Ms]);
      return [qs, (Ms, qs) => {
        as((Ps => {
          const as = new Map(Ps);
          return as.set(Ms, function(ss, Ms, qs) {
            return {
              value: ss,
              atMs: qs,
              armed: !Object.is(ss, Ms)
            }
          }(qs, ss(Ms), Date.now())), as
        }))
      }]
    }
    const Qz = "buildAFactory2Game:";

    function Wz(ss) {
      let {
        message: Ms,
        itemNames: qs
      } = ss;
      const as = Jb(),
        {
          t: Ys
        } = (0, oa.H)(),
        [bs, gs] = (0, Ps.useState)(!1),
        [vs, Fs] = function(ss) {
          const [Ms, qs] = Uz((Ms => ss.includes(Ms)), ss);
          return [Zz(Ms, ss), qs]
        }(Ms.baf2CoreBankPaused),
        zs = new Set(vs),
        Xs = [...Ms.baf2CoreBanked];
      for (const Ps of zs) Xs.some((ss => {
        let [Ms] = ss;
        return Ms === Ps
      })) || Xs.push([Ps, 0]);
      return 0 === Xs.length ? null : (0, gY.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, gY.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": bs,
          onClick: () => {
            gs(!bs)
          },
          children: [(0, gY.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Ys(`${Qz}coreBankedLater`)
          }), (0, gY.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Xs.map((ss => {
              let [Ms, qs] = ss;
              const Ps = zs.has(Ms);
              return (0, gY.jsxs)("span", {
                className: Fa()({
                  Paused: Ps
                }),
                title: Ps ? Ys(`${Qz}coreBankPausedTag`) : void 0,
                children: [(0, gY.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, gY.jsx)(Oa.b, {
                    itemName: Ms,
                    amount: 0
                  })
                }), qs, Ps && (0, gY.jsx)(Ba.c, {
                  name: "pause"
                })]
              }, Ms)
            }))
          }), (0, gY.jsx)(Ba.c, {
            name: bs ? "angle-up" : "angle-down"
          })]
        }), bs && (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)("ul", {
            children: Xs.map((ss => {
              let [Ms, Ps] = ss;
              const bs = zs.has(Ms);
              return (0, gY.jsxs)("li", {
                children: [(0, gY.jsxs)(oz, {
                  item: Ms,
                  itemNames: qs,
                  children: [(0, gY.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Ps
                  }), bs && (0, gY.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Ys(`${Qz}coreBankPausedTag`)
                  })]
                }), (0, gY.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, gY.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Ps,
                    onClick: () => {
                      as.send(Gs, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Ms,
                        baf2CoreAmount: Ps
                      })
                    },
                    children: Ys(`${Qz}coreTake`)
                  }), (0, gY.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      as.send(Gs, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Ms
                      }), Fs(Ms, !bs)
                    },
                    children: Ys(bs ? `${Qz}coreBankResume` : `${Qz}coreBankStop`)
                  })]
                })]
              }, Ms)
            }))
          }), (0, gY.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ys(`${Qz}coreBankNote`)
          })]
        })]
      })
    }
    const Ez = "buildAFactory2Game:";

    function cz(ss) {
      const Ms = Math.max(0, Math.floor(ss));
      return `${Math.floor(Ms/60)}:${String(Ms%60).padStart(2,"0")}`
    }

    function Sz(ss) {
      let {
        item: Ms
      } = ss;
      return (0, gY.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, gY.jsx)(Oa.b, {
          itemName: Ms,
          amount: 0
        })
      })
    }

    function pz() {
      return (0, gY.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, gY.jsx)(Ba.c, {
          name: "bolt"
        })
      })
    }

    function Hz(ss) {
      let {
        charge: Ms,
        hint: qs,
        itemNames: Ps
      } = ss;
      const as = Jb(),
        {
          t: Ys
        } = (0, oa.H)(),
        [bs, gs, vs, Fs, zs, Xs, ds] = Ms,
        [os, Bs] = function(ss) {
          var Ms;
          const [qs, Ps] = Uz((() => ss), ss);
          return [tz(null !== (Ms = qs.get("")) && void 0 !== Ms ? Ms : null, ss), ss => {
            Ps("", ss)
          }]
        }(ds),
        Os = os === ds ? Xs : !os,
        is = Fs >= zs,
        Ds = bs.find((ss => {
          let [, Ms, qs] = ss;
          return qs < .9 * Ms
        }));
      let ts = `${Ez}coreChargeWaiting`,
        Zs = {};
      return is ? ts = `${Ez}coreChargeDone` : os ? ts = `${Ez}coreChargeStopped` : Os && qs ? (ts = `${Ez}${qs[0]}`, Zs = {
        item: (0, Ra.g)(Ys, qs[1])
      }) : Os && Ds ? (ts = `${Ez}coreChargeShort`, Zs = {
        item: (0, Ra.g)(Ys, Ds[0])
      }) : Os && gs > 0 && !vs ? ts = `${Ez}coreChargePower` : Os && (ts = `${Ez}coreChargeRunning`), (0, gY.jsxs)("div", {
        className: Fa()("Baf2CoreCharge", {
          Waiting: !Os && !is,
          Done: is
        }),
        children: [(0, gY.jsxs)("h4", {
          children: [Ys(`${Ez}coreChargeTitle`), (0, gY.jsx)("span", {
            children: Ys(`${Ez}coreChargeProgress`, {
              done: cz(Fs),
              need: cz(zs)
            })
          })]
        }), (0, gY.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, gY.jsx)("div", {
            style: {
              width: 100 * Math.min(Fs, zs) / zs + "%"
            }
          })
        }), (0, gY.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [bs.map((ss => {
            var Ms;
            let [qs, as, bs] = ss;
            const gs = bs >= .9 * as;
            return (0, gY.jsxs)("li", {
              className: Fa()({
                Done: gs,
                Short: Os && !gs
              }),
              children: [(0, gY.jsx)(Sz, {
                item: qs
              }), (0, gY.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, gY.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, gY.jsx)(Ja.c, {
                    text: null !== (Ms = Ps[qs]) && void 0 !== Ms ? Ms : qs
                  }), (0, gY.jsx)("span", {
                    children: Ys(`${Ez}coreChargeItem`, {
                      now: String(bs),
                      need: String(as)
                    })
                  })]
                }), (0, gY.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, gY.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*bs/as)}%`
                    }
                  })
                })]
              })]
            }, qs)
          })), gs > 0 && (0, gY.jsxs)("li", {
            className: Fa()("Baf2CoreChargePower", {
              Short: Os && !vs
            }),
            children: [(0, gY.jsx)(pz, {}), (0, gY.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, gY.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, gY.jsx)("span", {
                  children: Ys(`${Ez}coreChargePowerRow`, {
                    power: bM(gs)
                  })
                })
              })
            })]
          })]
        }), (0, gY.jsx)("p", {
          className: "Baf2CoreHint",
          children: Ys(ts, Zs)
        }), !is && (Os || os) && (0, gY.jsx)("button", {
          type: "button",
          className: Fa()("Baf2CoreChargeToggle", {
            Stopped: os
          }),
          onClick: () => {
            as.send(Gs, {
              baf2CoreAction: "chargePause"
            }), Bs(!os)
          },
          children: Ys(os ? `${Ez}coreChargeRestart` : `${Ez}coreChargeStop`)
        })]
      })
    }

    function Kz(ss) {
      let {
        charge: Ms,
        reached: qs,
        itemNames: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)();
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2CoreCharge", {
          Done: qs
        }),
        children: [(0, gY.jsxs)("h4", {
          children: [as(`${Ez}coreChargeTitle`), (0, gY.jsx)("span", {
            children: as(`${Ez}coreChargeSpecTime`, {
              time: cz(Ms.seconds)
            })
          })]
        }), (0, gY.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ms.items.map((ss => {
            var Ms;
            let {
              item: Ys,
              amount: bs
            } = ss;
            return (0, gY.jsxs)("li", {
              className: Fa()({
                Done: qs
              }),
              children: [(0, gY.jsx)(Sz, {
                item: Ys
              }), (0, gY.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, gY.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, gY.jsx)(Ja.c, {
                    text: null !== (Ms = Ps[Ys]) && void 0 !== Ms ? Ms : Ys
                  }), (0, gY.jsx)("span", {
                    children: as(`${Ez}coreChargeSpecItem`, {
                      need: String(bs)
                    })
                  })]
                })
              })]
            }, Ys)
          })), Ms.powerPerS > 0 && (0, gY.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, gY.jsx)(pz, {}), (0, gY.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, gY.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, gY.jsx)("span", {
                  children: as(`${Ez}coreChargePowerRow`, {
                    power: bM(Ms.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const nz = "buildAFactory2Game:";

    function Iz(ss) {
      let {
        def: Ms,
        reached: qs,
        banked: Ps,
        itemNames: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)();
      return (0, gY.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Ms.cost.map((ss => {
          let {
            item: Ms,
            amount: bs
          } = ss;
          const gs = qs ? 0 : Ps(Ms);
          return (0, gY.jsx)("li", {
            children: (0, gY.jsx)(oz, {
              item: Ms,
              itemNames: as,
              children: (0, gY.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: gs > 0 ? Ys(`${nz}coreBankedFor`, {
                  amount: String(gs),
                  total: String(bs)
                }) : `\xd7${bs}`
              })
            })
          }, Ms)
        }))
      })
    }

    function kz(ss, Ms) {
      if (Ms >= zs()) return ss(`${nz}coreMaxTier`);
      const qs = Fs[Ms + 1];
      return qs && !qs.startsWith("upgradeCore") ? ss(`${nz}coreGateQuest`, {
        quest: ss(`${nz}quest_${qs}`)
      }) : ss(`${nz}coreGateClosed`)
    }

    function xz() {
      const {
        t: ss
      } = (0, oa.H)(), Ms = Jb(), qs = (0, Ps.useRef)(null), as = (0, Ps.useRef)(Date.now());
      return GF(!0, qs), (0, gY.jsx)("div", {
        ref: qs,
        className: "Baf2CoreGrow",
        children: (0, gY.jsx)(ab.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - as.current >= 600 && Ms.send(Gs, {
              baf2CoreAction: "submit"
            })
          },
          children: ss(`${nz}coreGrow`)
        })
      })
    }

    function Lz(ss) {
      let {
        message: Ms,
        itemNames: qs,
        next: Ps
      } = ss;
      const as = Jb(),
        {
          t: Ys
        } = (0, oa.H)(),
        bs = Ms.baf2CoreTier,
        gs = Ms.baf2CoreReady,
        vs = Ms.baf2CoreNeeds.filter((ss => {
          let [, Ms, qs, Ps] = ss;
          return Ps > 0 && Ms < qs
        })),
        Fs = Ms.baf2CoreNeeds.every((ss => {
          let [, Ms, qs] = ss;
          return Ms >= qs
        })),
        zs = Ms.baf2CoreKeep;
      return (0, gY.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [gs && (0, gY.jsx)(xz, {}), (0, gY.jsx)("h3", {
            children: Ys(`${nz}coreBring`)
          }), (0, gY.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Ms.baf2CoreNeeds.map((ss => {
              let [Ms, Ps, bs, gs] = ss;
              return (0, gY.jsxs)("li", {
                className: Fa()({
                  Done: Ps >= bs
                }),
                children: [(0, gY.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, gY.jsx)(Oa.b, {
                    itemName: Ms,
                    amount: 0
                  })
                }), (0, gY.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, gY.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, gY.jsx)(Ja.c, {
                      text: qs[Ms]
                    }), (0, gY.jsxs)("span", {
                      children: [Ps, "/", bs]
                    })]
                  }), (0, gY.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, gY.jsx)("div", {
                      style: {
                        width: 100 * Ps / bs + "%"
                      }
                    }), gs > 0 && (0, gY.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * gs / bs + "%"
                      }
                    })]
                  })]
                }), gs > 0 && Ps < bs && (0, gY.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    as.send(Gs, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Ms
                    })
                  },
                  children: Ys(`${nz}coreDeposit`, {
                    amount: String(gs)
                  })
                })]
              }, Ms)
            }))
          }), Ms.baf2CoreCharge && (0, gY.jsx)(Hz, {
            charge: Ms.baf2CoreCharge,
            hint: Ms.baf2CoreChargeHint,
            itemNames: qs
          }), !gs && vs.length > 1 && (0, gY.jsx)(ab.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              as.send(Gs, {
                baf2CoreAction: "submit"
              })
            },
            children: Ys(`${nz}coreHandOver`)
          }), !gs && void 0 !== zs && (0, gY.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ys(`${nz}coreKeepRest`, {
              item: (0, Ra.g)(Ys, zs)
            })
          }), !gs && !Fs && 0 === vs.length && void 0 === zs && (0, gY.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ys(`${nz}coreNothingHeld`)
          }), (0, gY.jsx)(Wz, {
            message: Ms,
            itemNames: qs
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gY.jsx)("h3", {
            children: Ys(`${nz}coreRewards`)
          }), (0, gY.jsx)(iz, {
            def: Ps,
            tier: bs + 1,
            itemNames: qs
          })]
        })]
      })
    }

    function Tz(ss) {
      let {
        message: Ms,
        itemNames: qs,
        shown: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), Ys = Ms.baf2CoreTier, bs = Ds(Ps), gs = Ps <= Ys, vs = new Map(Ms.baf2CoreBanked), Fs = !ts(Ys, Zs(Ms)) && Ps === Ys;
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2CoreBody", {
          Locked: !gs
        }),
        children: [(0, gY.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gY.jsx)("h3", {
            children: as(gs ? `${nz}coreItTook` : `${nz}coreItNeeds`)
          }), 0 === bs.cost.length && (0, gY.jsx)("p", {
            className: "Baf2CoreHint",
            children: as(`${nz}coreTierStart`)
          }), bs.cost.length > 0 && (0, gY.jsx)(Iz, {
            def: bs,
            reached: gs,
            banked: ss => {
              var Ms;
              return function(ss, Ms, qs, Ps) {
                let as = ss;
                for (let bs = Ms + 2; bs <= qs; bs++) {
                  var Ys;
                  const ss = Ds(bs).cost.find((ss => ss.item === Ps)),
                    Ms = Math.min(as, null !== (Ys = null === ss || void 0 === ss ? void 0 : ss.amount) && void 0 !== Ys ? Ys : 0);
                  if (bs === qs) return Ms;
                  as -= Ms
                }
                return 0
              }(null !== (Ms = vs.get(ss)) && void 0 !== Ms ? Ms : 0, Ys, Ps, ss)
            },
            itemNames: qs
          }), bs.charge && (0, gY.jsx)(Kz, {
            charge: bs.charge,
            reached: gs,
            itemNames: qs
          }), Fs && (0, gY.jsxs)(gY.Fragment, {
            children: [(0, gY.jsx)("p", {
              className: "Baf2CoreHint",
              children: kz(as, Ys)
            }), (0, gY.jsx)(Wz, {
              message: Ms,
              itemNames: qs
            })]
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, gY.jsx)("h3", {
            children: as(gs ? `${nz}coreGave` : `${nz}coreLockedRewards`)
          }), (0, gY.jsx)(iz, {
            def: bs,
            tier: Ps,
            itemNames: qs
          })]
        })]
      })
    }

    function lz(ss, Ms) {
      const {
        key: qs,
        params: Ps
      } = os(Ms - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ss(`${nz}${qs}`, Ps)
    }
    const Az = "buildAFactory2Game:",
      fz = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Rz = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function yz(ss) {
      let {
        view: Ms,
        close: qs,
        askIslands: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), [bs, gs] = (0, Ps.useState)(!1);
      (0, Ps.useEffect)((() => {
        if (!bs) return;
        const ss = window.setTimeout((() => {
          gs(!1)
        }), Za.b);
        return () => {
          window.clearTimeout(ss)
        }
      }), [bs]);
      const {
        message: vs,
        itemNames: Fs
      } = Ms, zs = vs.baf2CoreTier, Xs = Ds(zs), ds = ts(zs, Zs(vs)), [Os, is] = vs.baf2CoreMachines, [Gs, Us] = vs.baf2CoreBelts, Qs = vs.baf2CoreStorage, Ws = vs.baf2CoreReady, [Es, cs] = (0, Ps.useState)(null), Ss = (null === Es || void 0 === Es ? void 0 : Es.at) === zs && Es.ready === Ws ? Es.tier : ds ? zs + 1 : zs;
      let ps = "coreTierLocked";
      Ss <= zs ? ps = "coreTierReached" : Ss === zs + 1 && (ps = "coreTierNext");
      const Hs = Ys(`${Az}${Ds(Ss).nameKey}`),
        Ks = Ss === zs + 1 ? ds : null,
        ns = os(Ss, {
          tier: ps,
          stage: fz[ps],
          atomic: Rz[ps]
        }),
        Is = Ys(`${Az}${ns.key}`, {
          ...ns.params,
          name: Hs
        }),
        ks = os(zs, Bs),
        xs = Ys(`${Az}${ks.key}`, {
          ...ks.params,
          name: Ys(`${Az}${Xs.nameKey}`)
        });
      return (0, gY.jsx)(Pb.b, {
        close: qs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Ys(`${Az}coreTitle`)
              }), void 0 !== vs.baf2CoreIslandName && (0, gY.jsx)("p", {
                className: "Baf2CoreIsland",
                children: vs.baf2CoreIslandName
              }), (0, gY.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, gY.jsx)("span", {
                  children: xs
                }), (0, gY.jsx)("span", {
                  className: Fa()({
                    Full: Os >= is
                  }),
                  children: Ys(`${Az}coreMachineCount`, {
                    amount: String(Os),
                    total: String(is)
                  })
                }), (0, gY.jsx)("span", {
                  className: Fa()({
                    Full: Gs >= Us
                  }),
                  children: Ys(`${Az}coreBeltCount`, {
                    amount: String(Gs),
                    total: String(Us)
                  })
                }), void 0 !== Qs && (0, gY.jsx)("span", {
                  className: Fa()({
                    Full: Qs[0] >= Qs[1]
                  }),
                  children: Ys(`${Az}coreStorageCount`, {
                    amount: String(Qs[0]),
                    total: String(Qs[1])
                  })
                })]
              })]
            }), (0, gY.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [vs.baf2CoreIslands && (0, gY.jsx)(ab.c, {
                className: "Baf2CoreIslandsButton",
                disabled: bs,
                onClick: () => {
                  gs(!0), as()
                },
                children: Ys(`${Az}islandsOpenButton`)
              }), (0, gY.jsx)(ab.f, {
                onClick: qs
              })]
            })]
          }), (0, gY.jsx)(Xz, {
            tier: zs,
            shown: Ss,
            Jo: ss => {
              cs({
                tier: ss,
                at: zs,
                ready: Ws
              })
            }
          }), (0, gY.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Is, Ss > zs + 1 && (0, gY.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: lz(Ys, Ss)
            })]
          }), 6 === Ss && Ss > zs && (0, gY.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ys(`${Az}coreStagesNote`)
          }), 11 === Ss && Ss > zs && (0, gY.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ys(`${Az}coreAtomicNote`)
          }), Ks && (0, gY.jsx)(Lz, {
            message: vs,
            itemNames: Fs,
            next: Ks
          }), !Ks && (0, gY.jsx)(Tz, {
            message: vs,
            itemNames: Fs,
            shown: Ss
          })]
        })
      })
    }
    const Cz = {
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
    const ez = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: ha,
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

    function hz(ss) {
      return ss.baf2DropCometOreOnly ? "dropCometOre" : ss.baf2DropCometIsotope ? "seed" === ss.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Nz(ss) {
      let {
        message: Ms,
        quests: qs,
        close: as,
        leave: Ys
      } = ss;
      const bs = Jb(),
        {
          t: gs
        } = (0, oa.H)(),
        vs = (0, HF.i)(Ua, qs.get()),
        Fs = function(ss) {
          var Ms;
          if (!Ks(ss.tutorial)) return null;
          const qs = ss.rows.find((ss => ss.current)),
            Ps = qs ? Cz[qs.key] : void 0;
          return null !== (Ms = null !== Ps && void 0 !== Ps ? Ps : ss.side ? Cz[ss.side.row.key] : void 0) && void 0 !== Ms ? Ms : null
        }(vs),
        zs = null === vs.tier || Va(vs.tier),
        Xs = zs ? ez : ez.filter((ss => {
          let {
            item: Ms
          } = ss;
          return Ms !== ha
        })),
        [ds, os] = (0, Ps.useState)(null),
        Bs = null !== ds && void 0 !== ds ? ds : !Ms.baf2DropFoundSalvage && zs,
        Os = Ms.baf2DropRuinDistance,
        is = Ms.baf2DropComet,
        Ds = Ms.baf2DropOldWorks,
        ts = Ms.baf2DropGrove,
        Gs = function(ss) {
          return 2 + Number(void 0 !== ss.baf2DropComet) + Number(!!ss.baf2DropOwedComet || void 0 !== ss.baf2DropOwedWaitMinutes) + Number(void 0 !== ss.baf2DropDigDistance) + Number(void 0 !== ss.baf2DropOldWorks) + Number(void 0 !== ss.baf2DropGrove)
        }(Ms),
        Zs = ss => {
          bs.send("baf2Drop", {
            baf2DropTo: ss
          }), Ys()
        };
      let Us = gs("buildAFactory2Game:dropRuinNone");
      if (null !== Os) {
        let ss = Ms.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Ms.baf2DropRuinOldWorks && (ss = "dropRuinOldWorks");
        const qs = void 0 === Ms.baf2DropRuinCluster ? gs("buildAFactory2Game:dropRuinOpen") : gs("buildAFactory2Game:dropRuinCluster", {
          count: String(Ms.baf2DropRuinCluster)
        });
        Us = `${gs(`buildAFactory2Game:${ss}`,{distance:String(Os)})} ${qs}`
      }
      let Qs = gs("buildAFactory2Game:dropBelowDescription");
      void 0 !== Ms.baf2DropBelowLook && (Qs = gs("buildAFactory2Game:dropBelowLook", {
        look: gs(Ms.baf2DropBelowLook)
      }));
      const Ws = "buildAFactory2Game:wildsRegion_survivorGrove" === Ms.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Es = YY(gs, 60 * function(ss) {
          const [Ms, qs] = (0, Ps.useState)((() => Date.now())), [as, Ys] = (0, Ps.useState)(Ms);
          return (0, Ps.useEffect)((() => {
            const ss = Date.now();
            qs(ss), Ys(ss)
          }), [ss]), (0, Ps.useEffect)((() => {
            const ss = window.setInterval((() => {
              Ys(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ss)
            }
          }), []), Math.max(1, ss.baf2DropRenewMinutes - Math.floor((as - Ms) / 6e4))
        }(Ms)),
        cs = function(ss, Ms, qs) {
          return "ruin" === ss && !qs || "owed" === ss && !Ms.baf2DropOwedComet ? null : ss
        }(Fs, Ms, null !== Os),
        Ss = function(ss) {
          for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
          return Fa()("Baf2DropTile", ...qs, {
            Wanted: cs === ss
          })
        };
      return (0, gY.jsx)(Pb.b, {
        close: as,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, gY.jsxs)("section", {
          className: Fa()("Baf2Panel Baf2DropMap", {
            Many: Gs >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: gs("buildAFactory2Game:dropMapTitle")
              }), (0, gY.jsx)("p", {
                children: gs("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, gY.jsx)(ab.f, {
              onClick: as
            })]
          }), (0, gY.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== is && (0, gY.jsxs)(ab.A, {
              className: Ss("comet", "Baf2DropComet"),
              onClick: () => {
                Zs("comet")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropComet")
              }), (0, gY.jsx)("span", {
                children: gs(`buildAFactory2Game:${hz(Ms)}`, {
                  distance: String(is)
                })
              })]
            }), Ms.baf2DropOwedComet && (0, gY.jsxs)(ab.A, {
              className: Ss("owed", "Baf2DropComet"),
              onClick: () => {
                Zs("owed")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropOwedComet")
              }), (0, gY.jsx)("span", {
                children: Ms.baf2DropOwedIsotope ? gs("buildAFactory2Game:dropOwedIsotopeDescription") : gs("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Ms.baf2DropOwedWaitMinutes && (0, gY.jsxs)(ab.A, {
              className: Ss("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropOwedComet")
              }), (0, gY.jsx)("span", {
                children: gs("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Ms.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, gY.jsxs)(ab.c, {
              className: Ss("below"),
              onClick: () => {
                Zs("below")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropBelow")
              }), (0, gY.jsx)("span", {
                children: Qs
              })]
            }), void 0 !== Ms.baf2DropDigDistance && (0, gY.jsxs)(ab.p, {
              className: Ss("dig"),
              onClick: () => {
                Zs("dig")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropDig")
              }), (0, gY.jsx)("span", {
                children: gs("buildAFactory2Game:dropDigDescription", {
                  distance: String(Ms.baf2DropDigDistance),
                  y: aY(Ms.baf2DropDigY)
                })
              })]
            }), void 0 !== ts && (0, gY.jsxs)(ab.p, {
              className: Ss("grove", "Baf2DropGrove"),
              onClick: () => {
                Zs("grove")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropGrove")
              }), (0, gY.jsx)("span", {
                children: gs(`buildAFactory2Game:${Ws}`, {
                  distance: String(ts)
                })
              })]
            }), (0, gY.jsxs)(ab.j, {
              className: Ss("ruin"),
              disabled: null === Os,
              onClick: () => {
                Zs("ruin")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropRuin")
              }), (0, gY.jsx)("span", {
                children: Us
              })]
            }), void 0 !== Ds && (0, gY.jsxs)(ab.J, {
              className: Ss("works"),
              onClick: () => {
                Zs("works")
              },
              children: [(0, gY.jsx)("strong", {
                children: gs("buildAFactory2Game:dropOldWorks")
              }), (0, gY.jsx)("span", {
                children: gs("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Ds)
                })
              })]
            })]
          }), (0, gY.jsx)("p", {
            className: "Baf2DropRenew",
            children: gs("buildAFactory2Game:dropRenew", {
              time: Es
            })
          }), (0, gY.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Bs,
            onToggle: ss => {
              ss.currentTarget.open !== Bs && os(ss.currentTarget.open)
            },
            children: [(0, gY.jsx)("summary", {
              children: gs("buildAFactory2Game:dropSalvageWhat")
            }), (0, gY.jsx)("p", {
              children: gs("buildAFactory2Game:dropSalvageIntro")
            }), (0, gY.jsx)("ul", {
              children: Xs.map((ss => {
                let {
                  item: Ms,
                  nameKey: qs,
                  useKey: Ps,
                  params: as
                } = ss;
                return (0, gY.jsxs)("li", {
                  children: [(0, gY.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, gY.jsx)(Oa.b, {
                      itemName: Ms,
                      amount: 0
                    })
                  }), (0, gY.jsxs)("span", {
                    children: [(0, gY.jsx)("strong", {
                      children: gs(qs)
                    }), ": ", gs(Ps, as)]
                  })]
                }, Ms)
              }))
            })]
          })]
        })
      })
    }
    const uz = "buildAFactory2Game:";

    function Vz(ss, Ms) {
      return ss.sendIslandEdit(aM, {
        baf2CoopAction: "leave",
        baf2IslandId: Ms.baf2IslandId
      })
    }

    function wz(ss) {
      let {
        card: Ms,
        canRename: qs,
        done: as,
        t: Ys
      } = ss;
      const bs = Jb(),
        [gs, vs] = (0, Ps.useState)(Ms.baf2IslandName),
        Fs = wv(gs),
        zs = "" === Fs || rv(Fs),
        Xs = () => {
          !zs && qs && (Fs !== Ms.baf2IslandName ? as(bs.sendIslandEdit(PM, {
            baf2IslandsAction: "rename",
            baf2IslandId: Ms.baf2IslandId,
            baf2IslandName: Fs
          })) : as(null))
        },
        ds = () => {
          as(null)
        };
      return (0, gY.jsxs)("div", {
        className: "Baf2IslandForm",
        ...DF(ds),
        children: [(0, gY.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Ys(`${uz}islandsRenameLabel`), (0, gY.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gs,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: tF,
            onChange: ss => {
              vs(ss.target.value)
            },
            ...iF(Xs, ds)
          })]
        }), "" === Fs && (0, gY.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ys(`${uz}islandsRenameEmpty`)
        }), rv(Fs) && (0, gY.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ys(`${uz}islandsNameReserved`)
        }), (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, gY.jsx)(ab.p, {
            disabled: zs || !qs,
            onClick: Xs,
            children: Ys(`${uz}islandsRenameSave`)
          }), (0, gY.jsx)(ab.c, {
            onClick: ds,
            children: Ys(`${uz}islandsCancel`)
          })]
        })]
      })
    }

    function rz(ss) {
      let {
        card: Ms,
        canDelete: qs,
        done: as,
        t: Ys
      } = ss;
      const bs = Jb(),
        [gs, vs] = (0, Ps.useState)(""),
        Fs = function(ss, Ms) {
          return wv(ss).toLowerCase() === wv(Ms).toLowerCase()
        }(gs, Ms.baf2IslandName),
        zs = () => {
          Fs && qs && as(bs.sendIslandEdit(PM, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Ms.baf2IslandId
          }))
        },
        Xs = () => {
          as(null)
        },
        ds = gF("name"),
        [os, Bs = ""] = Ys(`${uz}islandsDeleteConfirm`, {
          name: ds
        }).split(ds);
      return (0, gY.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...DF(Xs),
        children: [(0, gY.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, gY.jsxs)("span", {
            children: [os, (0, gY.jsx)("strong", {
              children: Ms.baf2IslandName
            }), Bs]
          }), (0, gY.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: gs,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: tF,
            onChange: ss => {
              vs(ss.target.value)
            },
            ...iF(zs, Xs)
          })]
        }), oF(Ms) && (0, gY.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ys(`${uz}islandsDeleteLeftBack`)
        }), (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, gY.jsx)(ab.J, {
            disabled: !Fs || !qs,
            onClick: zs,
            children: Ys(`${uz}islandsDeleteForGood`)
          }), (0, gY.jsx)(ab.c, {
            onClick: Xs,
            children: Ys(`${uz}islandsCancel`)
          })]
        })]
      })
    }

    function jz(ss) {
      let {
        members: Ms,
        t: qs
      } = ss;
      const Ps = Ms.length;
      return (0, gY.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, gY.jsxs)("span", {
          children: [1 === Ps ? qs(`${uz}islandsPlayersOne`) : qs(`${uz}islandsPlayers`, {
            count: String(Ps)
          }), " "]
        }), Ms.map(((ss, Ms) => (0, gY.jsxs)("span", {
          className: Fa()("Baf2IslandMember", {
            Here: ss.baf2MemberHere
          }),
          title: ss.baf2MemberHere ? qs(`${uz}islandsPlayerHere`) : void 0,
          children: [ss.baf2MemberName, Ms < Ps - 1 ? ", " : ""]
        }, ss.baf2MemberKey)))]
      })
    }

    function mz(ss) {
      let {
        card: Ms,
        answered: qs,
        nowMs: as,
        t: Ys
      } = ss;
      const bs = Jb(),
        [gs, vs] = (0, Ps.useState)(new Map),
        Fs = oF(Ms);
      if (!Fs) return null;
      return (0, gY.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, gY.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ys(`${uz}islandsLeftTitle`)
        }), (0, gY.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Fs.left.map((ss => {
            const Ps = ss.baf2LeftKey,
              zs = OF(gs.get(Ps), qs, as),
              Xs = function(ss) {
                return 1 === ss ? [`${hv}islandsLeftItemsOne`] : [`${hv}islandsLeftItems`, {
                  count: String(ss)
                }]
              }(ss.baf2LeftItems);
            return (0, gY.jsx)("li", {
              className: Fa()("Baf2IslandPerson", {
                Pending: zs
              }),
              children: (0, gY.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, gY.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2LeftName
                }), (0, gY.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ys(Xs[0], Xs[1])
                }), Fs.claim && (0, gY.jsx)(ab.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: zs,
                  onClick: () => {
                    (ss => {
                      const qs = bs.sendIslandEdit(aM, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Ms.baf2IslandId,
                        baf2LeftKey: ss
                      });
                      vs((Ms => new Map(Ms).set(ss, {
                        atMs: Date.now(),
                        answer: qs
                      })))
                    })(Ps)
                  },
                  children: Ys(`${uz}islandsClaim`)
                })]
              })
            }, Ps)
          }))
        }), Fs.goThere && (0, gY.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ys(`${uz}islandsClaimGoThere`)
        })]
      })
    }

    function sX(ss) {
      let {
        card: Ms,
        view: qs,
        blocked: as,
        maxIslands: Ys,
        answered: bs,
        nowMs: gs,
        done: vs,
        openSocial: Fs,
        t: zs
      } = ss;
      const Xs = Jb(),
        [ds, os] = (0, Ps.useState)(new Map),
        [Bs, Os] = (0, Ps.useState)(new Map),
        [is, Ds] = (0, Ps.useState)(null),
        ts = (0, Ps.useRef)(null);
      QF(ts);
      const Gs = Ms.baf2IslandId,
        Zs = Ms.baf2IslandCoop,
        Us = null !== Zs && void 0 !== Zs && Zs.baf2CoopMembers.some((ss => ss.baf2MemberKey === is)) ? is : null,
        Qs = function(ss, Ms) {
          const qs = ss.baf2IslandCoop;
          return qs && BF(qs) || null !== Ms ? void 0 : ss.baf2IslandInvitable
        }(Ms, as),
        Ws = function(ss, Ms) {
          const qs = ss.baf2IslandCoop;
          return qs && BF(qs) ? {
            key: `${hv}islandsCoopFull`,
            params: {
              max: String(qs.baf2CoopMax)
            }
          } : void 0 !== ss.baf2IslandInvitable && null === Ms || qs && !qs.baf2CoopManageHere ? null : "degraded" === Ms || "stuck" === Ms ? {
            key: `${hv}islandsInviteNotLoaded`
          } : null === Ms || function(ss) {
            return "notHome" === ss || "wilds" === ss || "visiting" === ss
          }(Ms) || MF(Ms) ? {
            key: `${hv}islandsInviteGoThere`
          } : {
            key: `${hv}islandsInviteBusy`
          }
        }(Ms, as),
        Es = () => {
          var ss;
          Ds(null), null === (ss = ts.current) || void 0 === ss || ss.focus()
        };
      return (0, gY.jsxs)("div", {
        ref: ts,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...DF(null === Us ? vs : Es),
        children: [Zs && (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: zs(`${uz}islandsPlayersTitle`, {
              count: String(Zs.baf2CoopMembers.length),
              max: String(Zs.baf2CoopMax)
            })
          }), (0, gY.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Zs.baf2CoopMembers.map(((ss, Ms) => {
              const Ps = ss.baf2MemberKey,
                as = OF(ds.get(Ps), bs, gs);
              return (0, gY.jsxs)("li", {
                className: Fa()("Baf2IslandPerson", {
                  Pending: as
                }),
                children: [(0, gY.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, gY.jsx)("span", {
                    className: Fa()("Baf2IslandPersonName", {
                      Here: ss.baf2MemberHere
                    }),
                    children: ss.baf2MemberName
                  }), ss.baf2MemberHere && (0, gY.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: zs(`${uz}islandsPlayerHere`)
                  }), 0 === Ms && (0, gY.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: zs(`${uz}islandsPlayerOwner`)
                  }), qs.remove && Ms > 0 && !as && Us !== Ps && (0, gY.jsx)(ab.L, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ss;
                      Ds(Ps), null === (ss = ts.current) || void 0 === ss || ss.focus()
                    },
                    children: zs(`${uz}islandsRemove`)
                  })]
                }), Us === Ps && (0, gY.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, gY.jsx)("p", {
                    children: vF(zs, `${uz}islandsRemoveConfirm`, {
                      player: ss.baf2MemberName
                    })
                  }), (0, gY.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, gY.jsx)(ab.J, {
                      onClick: () => {
                        (ss => {
                          const Ms = Xs.sendIslandEdit(aM, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: Gs,
                            baf2MemberKey: ss.baf2MemberKey
                          });
                          os((qs => new Map(qs).set(ss.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Ms
                          }))), Es()
                        })(ss)
                      },
                      children: zs(`${uz}islandsRemoveYes`)
                    }), (0, gY.jsx)(ab.c, {
                      onClick: Es,
                      children: zs(`${uz}islandsCancel`)
                    })]
                  })]
                })]
              }, Ps)
            }))
          })]
        }), (void 0 !== Qs || null !== Ws) && (0, gY.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: zs(`${uz}islandsInviteTitle`)
        }), !Zs && (void 0 !== Qs || null !== Ws) && (0, gY.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zs(`${uz}islandsInviteShareNote`)
        }), 0 === (null === Qs || void 0 === Qs ? void 0 : Qs.length) && (0, gY.jsx)(MX, {
          openSocial: Fs,
          t: zs
        }), void 0 !== Qs && Qs.length > 0 && (0, gY.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Qs.map((ss => {
            const Ms = !0 === ss.baf2InvitableSent || OF(Bs.get(ss.baf2InvitableId), bs, gs);
            return (0, gY.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, gY.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, gY.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ss.baf2InvitableName
                }), ss.baf2InvitableFull && !Ms && (0, gY.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: zs(`${uz}islandsInviteTheirFull`, {
                    max: String(Ys)
                  })
                }), (Ms || !ss.baf2InvitableFull) && (0, gY.jsx)(ab.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: Ms,
                  onClick: () => {
                    (ss => {
                      const Ms = Xs.sendIslandEdit(aM, {
                        baf2CoopAction: "invite",
                        baf2IslandId: Gs,
                        baf2InvitableId: ss
                      });
                      Os((qs => new Map(qs).set(ss, {
                        atMs: Date.now(),
                        answer: Ms
                      })))
                    })(ss.baf2InvitableId)
                  },
                  children: zs(Ms ? `${uz}islandsInvited` : `${uz}islandsInvite`)
                })]
              })
            }, ss.baf2InvitableId)
          }))
        }), Ws && (0, gY.jsx)(cF, {
          note: Ws,
          t: zs
        }), (0, gY.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, gY.jsx)(ab.c, {
            onClick: vs,
            children: zs(`${uz}islandsDone`)
          })
        })]
      })
    }

    function MX(ss) {
      let {
        openSocial: Ms,
        t: qs
      } = ss;
      return (0, gY.jsxs)(gY.Fragment, {
        children: [(0, gY.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: qs(Ms ? `${uz}islandsInviteNobody` : `${uz}islandsInviteNobodyGuest`)
        }), Ms && (0, gY.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, gY.jsx)(ab.c, {
            onClick: Ms,
            children: qs("socialBar:social")
          })
        })]
      })
    }

    function qX(ss) {
      let {
        className: Ms,
        text: qs,
        ConfirmButton: as,
        confirmLabel: Ys,
        canConfirm: bs,
        send: gs,
        done: vs,
        t: Fs
      } = ss;
      const zs = (0, Ps.useRef)(null);
      QF(zs);
      const Xs = () => {
        vs(null)
      };
      return (0, gY.jsxs)("div", {
        ref: zs,
        tabIndex: -1,
        className: Fa()("Baf2IslandForm", Ms),
        ...DF(Xs),
        children: [(0, gY.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: qs
        }), (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, gY.jsx)(as, {
            disabled: !bs,
            onClick: () => {
              bs && vs(gs())
            },
            children: Ys
          }), (0, gY.jsx)(ab.c, {
            onClick: Xs,
            children: Fs(`${uz}islandsCancel`)
          })]
        })]
      })
    }

    function PX(ss) {
      return "hidden" !== ss
    }

    function aX(ss) {
      var Ms, qs;
      let {
        card: as,
        keepOwn: Ys,
        blocked: bs,
        maxIslands: gs,
        serverNowMs: vs,
        nowMs: Fs,
        actions: zs,
        full: Xs,
        waits: ds,
        answered: os,
        mode: Bs,
        setMode: Os,
        pending: is,
        onSent: Ds,
        switchTo: ts,
        leave: Gs,
        coopOn: Zs,
        openSocial: Us,
        t: Qs
      } = ss;
      const Ws = Jb(),
        Es = as.baf2IslandActive,
        cs = Es ? null : function(ss, Ms) {
          if (ss <= 0) return null;
          const qs = Ms - ss;
          if (qs < sY) return [`${hv}islandsPlayedJustNow`];
          if (qs < Nv) return [`${hv}islandsPlayedMinutes`, {
            minutes: String(Math.floor(qs / sY))
          }];
          if (qs < uv) return [`${hv}islandsPlayedHours`, {
            hours: String(Math.floor(qs / Nv))
          }];
          const Ps = Math.floor(qs / uv);
          return 1 === Ps ? [`${hv}islandsPlayedDay`] : [`${hv}islandsPlayedDays`, {
            days: String(Ps)
          }]
        }(as.baf2IslandLastPlayedMs, vs),
        Ss = void 0 === (ps = as.baf2IslandItems) ? null : 0 === ps ? [`${hv}islandsItemsNone`] : 1 === ps ? [`${hv}islandsItemsOne`] : [`${hv}islandsItems`, {
          count: String(ps)
        }];
      var ps;
      const Hs = function(ss) {
          return ss ? 1 === ss ? [`${hv}islandsWaitingOne`] : [`${hv}islandsWaiting`, {
            count: String(ss)
          }] : null
        }(as.baf2IslandWaiting),
        Ks = as.baf2IslandUnreadable,
        ns = as.baf2IslandCoop,
        Is = dF(as, zs, Ys, Xs, Zs, bs),
        ks = (0, Ps.useRef)(null);
      GF(null !== Bs, ks);
      const xs = () => {
          var ss;
          Os(null), null === (ss = ks.current) || void 0 === ss || ss.focus()
        },
        Ls = (ss, Ms) => {
          xs(), null !== ss && Ds(ss, Ms)
        },
        Ts = (ss, Ms) => Qs(`${uz}${ss}`, {
          time: YY(Qs, Ms)
        });
      return (0, gY.jsxs)("li", {
        ref: ks,
        tabIndex: -1,
        className: Fa()("Baf2IslandCard", {
          Active: Es,
          Pending: is,
          Shared: void 0 !== ns
        }),
        children: [(0, gY.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, gY.jsx)("strong", {
            className: "Baf2IslandName",
            children: as.baf2IslandName
          }), Es && (0, gY.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Qs(`${uz}islandsOnThis`)
          }), ns && (0, gY.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Qs(`${uz}islandsShared`)
          })]
        }), "member" === (null === ns || void 0 === ns ? void 0 : ns.baf2CoopRole) && (0, gY.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: vF(Qs, `${uz}islandsSharedBy`, {
            owner: ns.baf2CoopOwner
          })
        }), void 0 !== Ks && (0, gY.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Qs("newer" === Ks ? `${uz}islandsUnreadable` : `${uz}islandsDamaged`)
        }), "corrupt" === Ks && Xs && (0, gY.jsx)("p", {
          className: "Baf2IslandStats",
          children: Qs(`${uz}islandsDamagedFull`)
        }), void 0 === Ks && (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)(EF, {
            tier: as.baf2IslandTier,
            t: Qs
          }), (0, gY.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, gY.jsx)("span", {
              children: 1 === as.baf2IslandQuestsDone ? Qs(`${uz}islandsQuestsDoneOne`) : Qs(`${uz}islandsQuestsDone`, {
                count: String(as.baf2IslandQuestsDone)
              })
            }), (0, gY.jsx)("span", {
              children: 1 === as.baf2IslandMachines ? Qs(`${uz}islandsMachinesOne`) : Qs(`${uz}islandsMachines`, {
                count: String(as.baf2IslandMachines)
              })
            }), Ss && (0, gY.jsx)("span", {
              children: Qs(Ss[0], Ss[1])
            }), Hs && (0, gY.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Qs(Hs[0], Hs[1])
            }), cs && (0, gY.jsx)("span", {
              children: Qs(cs[0], cs[1])
            })]
          })]
        }), ns && void 0 === ns.baf2CoopState && "people" !== Bs && (0, gY.jsx)(jz, {
          members: ns.baf2CoopMembers,
          t: Qs
        }), null === Bs && (0, gY.jsx)(mz, {
          card: as,
          answered: os,
          nowMs: Fs,
          t: Qs
        }), Is.note && (0, gY.jsx)(cF, {
          note: Is.note,
          className: Fa()({
            Unreachable: void 0 !== (null === ns || void 0 === ns ? void 0 : ns.baf2CoopState)
          }),
          t: Qs
        }), "rename" === Bs && (0, gY.jsx)(wz, {
          card: as,
          canRename: "enabled" === Is.rename,
          done: Ls,
          t: Qs
        }), "delete" === Bs && (0, gY.jsx)(rz, {
          card: as,
          canDelete: "enabled" === Is.delete,
          done: ss => {
            Ls(ss, ns ? "delete" : void 0)
          },
          t: Qs
        }), "people" === Bs && (0, gY.jsx)(sX, {
          card: as,
          view: Is,
          blocked: bs,
          maxIslands: gs,
          answered: os,
          nowMs: Fs,
          done: xs,
          openSocial: Us,
          t: Qs
        }), "leave" === Bs && (0, gY.jsx)(qX, {
          className: "Leave",
          text: vF(Qs, `${uz}islandsLeaveConfirm`, {
            island: as.baf2IslandName,
            owner: null !== (Ms = null === (qs = as.baf2IslandCoop) || void 0 === qs ? void 0 : qs.baf2CoopOwner) && void 0 !== Ms ? Ms : ""
          }),
          ConfirmButton: ab.J,
          confirmLabel: Qs(`${uz}islandsLeaveYes`),
          canConfirm: "enabled" === Is.leave,
          send: () => Vz(Ws, as),
          done: ss => {
            Ls(ss, "leave"), null !== ss && Es && Gs()
          },
          t: Qs
        }), "unshare" === Bs && (0, gY.jsx)(qX, {
          className: "Unshare",
          text: vF(Qs, `${uz}islandsStopSharingConfirm`, {
            island: as.baf2IslandName
          }),
          ConfirmButton: ab.p,
          confirmLabel: Qs(`${uz}islandsStopSharing`),
          canConfirm: "enabled" === Is.unshare,
          send: () => Ws.sendIslandEdit(aM, {
            baf2CoopAction: "unshare",
            baf2IslandId: as.baf2IslandId
          }),
          done: ss => {
            Ls(ss), null !== ss && Gs()
          },
          t: Qs
        }), null === Bs && !is && (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": as.baf2IslandName,
          children: [PX(Is.switch) && (0, gY.jsx)(ab.p, {
            disabled: "enabled" !== Is.switch,
            onClick: ts,
            children: "tryAgain" === Is.switchLabel ? Qs(`${uz}islandsTryAgain`) : ds.switch > 0 ? Ts("islandsSwitchIn", ds.switch) : Qs(`${uz}islandsSwitch`)
          }), PX(Is.rename) && (0, gY.jsx)(ab.c, {
            disabled: "enabled" !== Is.rename,
            onClick: () => {
              Os("rename")
            },
            children: Qs(`${uz}islandsRename`)
          }), PX(Is.people) && (0, gY.jsx)(ab.c, {
            disabled: "enabled" !== Is.people,
            onClick: () => {
              Os("people")
            },
            children: Qs("players" === Is.peopleLabel ? `${uz}islandsPlayersButton` : `${uz}islandsInviteButton`)
          }), PX(Is.unshare) && (0, gY.jsx)(ab.c, {
            disabled: "enabled" !== Is.unshare,
            onClick: () => {
              Os("unshare")
            },
            children: Qs(`${uz}islandsStopSharing`)
          }), PX(Is.dismiss) && (0, gY.jsx)(ab.c, {
            disabled: "enabled" !== Is.dismiss,
            onClick: () => {
              Ds(Vz(Ws, as), "dismiss"), Es && Gs()
            },
            children: Qs(`${uz}islandsDismiss`)
          }), PX(Is.leave) && (0, gY.jsx)(ab.L, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Is.leave,
            onClick: () => {
              Os("leave")
            },
            children: Es && ds.switch > 0 ? Ts("islandsLeaveIn", ds.switch) : Qs(`${uz}islandsLeave`)
          }), PX(Is.delete) && (0, gY.jsx)(ab.L, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Is.delete,
            onClick: () => {
              Os("delete")
            },
            children: ds.change > 0 && Is.deleteWaits ? Ts("islandsDeleteIn", ds.change) : Qs(`${uz}islandsDelete`)
          })]
        })]
      })
    }
    const YX = "buildAFactory2Game:";

    function bX(ss) {
      let {
        invite: Ms,
        actions: qs,
        full: as,
        maxIslands: Ys,
        waitSeconds: bs,
        focus: gs,
        focused: vs,
        join: Fs,
        decline: zs,
        t: Xs
      } = ss;
      const [ds, os] = (0, Ps.useState)(!1), Bs = (0, Ps.useRef)(null);
      GF(ds, Bs), (0, Ps.useEffect)((() => {
        var ss;
        gs && (os(!0), null === (ss = Bs.current) || void 0 === ss || ss.focus(), vs())
      }), [gs, vs]);
      const Os = function(ss, Ms, qs, Ps, as) {
          return qs ? {
            join: !1,
            note: {
              key: `${hv}islandsJoinTooMany`,
              params: {
                max: String(Ps)
              }
            }
          } : ss.baf2InvitePlayers >= as ? {
            join: !1,
            note: {
              key: `${hv}islandsJoinFull`
            }
          } : {
            join: Ms.switch,
            note: null
          }
        }(Ms, qs, as, Ys, 10),
        is = Ms.baf2InviteIsland,
        Ds = Ms.baf2InvitePlayers,
        ts = () => {
          var ss;
          os(!1), null === (ss = Bs.current) || void 0 === ss || ss.focus()
        },
        Gs = bs > 0 && null === Os.note ? Xs(`${YX}islandsJoinIn`, {
          time: YY(Xs, bs)
        }) : Xs(`${YX}islandsJoin`);
      return (0, gY.jsxs)("li", {
        ref: Bs,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ds ? DF(ts) : {},
        children: [(0, gY.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, gY.jsx)("strong", {
            className: "Baf2IslandName",
            children: is
          })
        }), (0, gY.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: vF(Xs, `${YX}islandsInvitedBy`, {
            owner: Ms.baf2InviteOwner
          })
        }), (0, gY.jsx)(EF, {
          tier: Ms.baf2InviteTier,
          t: Xs
        }), (0, gY.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, gY.jsx)("span", {
            children: 1 === Ds ? Xs(`${YX}islandsPlayersCountOne`) : Xs(`${YX}islandsPlayersCount`, {
              count: String(Ds)
            })
          })
        }), Os.note && (0, gY.jsx)(cF, {
          note: Os.note,
          t: Xs
        }), ds && (0, gY.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: vF(Xs, `${YX}islandsJoinConfirm`, {
            island: is
          })
        }), !ds && (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": is,
          children: [(0, gY.jsx)(ab.p, {
            disabled: !Os.join,
            onClick: () => {
              var ss;
              os(!0), null === (ss = Bs.current) || void 0 === ss || ss.focus()
            },
            children: Gs
          }), (0, gY.jsx)(ab.c, {
            onClick: zs,
            children: Xs(`${YX}islandsDecline`)
          })]
        }), ds && (0, gY.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, gY.jsx)(ab.p, {
            disabled: !Os.join,
            onClick: Fs,
            children: Xs(`${YX}islandsJoinYes`)
          }), (0, gY.jsx)(ab.c, {
            onClick: ts,
            children: Xs(`${YX}islandsCancel`)
          })]
        })]
      })
    }

    function gX(ss) {
      let {
        invites: Ms,
        actions: qs,
        full: Ps,
        maxIslands: as,
        waitSeconds: Ys,
        focus: bs,
        focused: gs,
        leave: vs,
        declined: Fs,
        t: zs
      } = ss;
      const Xs = Jb();
      return (0, gY.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, gY.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: zs(`${YX}islandsInvitesTitle`)
        }), (0, gY.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Ms.map((ss => {
            const Ms = ss.baf2InviteId;
            return (0, gY.jsx)(bX, {
              invite: ss,
              actions: qs,
              full: Ps,
              maxIslands: as,
              waitSeconds: Ys,
              focus: bs === Ms,
              focused: gs,
              join: () => {
                Xs.send(aM, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Ms
                }), vs()
              },
              decline: () => {
                Xs.send(aM, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Ms
                }), Fs(Ms)
              },
              t: zs
            }, Ms)
          }))
        })]
      })
    }
    const vX = "buildAFactory2Game:";

    function FX(ss) {
      let {
        cards: Ms,
        activeName: qs,
        canStart: as,
        waitSeconds: Ys,
        leave: bs,
        t: gs
      } = ss;
      const vs = Jb(),
        [Fs, zs] = (0, Ps.useState)(!1),
        [Xs, ds] = (0, Ps.useState)(""),
        os = (0, Ps.useRef)(null);
      GF(Fs, os), (0, Ps.useEffect)((() => {
        var ss;
        Fs && (null === (ss = os.current) || void 0 === ss || ss.focus())
      }), [Fs]);
      const Bs = jv(Ms),
        Os = wv(Xs),
        is = rv(Os),
        Ds = () => {
          as && !is && (vs.send(PM, {
            baf2IslandsAction: "new",
            baf2IslandName: Os === Bs ? "" : Os
          }), bs())
        },
        ts = () => {
          var ss;
          zs(!1), null === (ss = os.current) || void 0 === ss || ss.focus()
        };
      return (0, gY.jsxs)("li", {
        ref: os,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Fs ? DF(ts) : {},
        children: [(0, gY.jsx)("strong", {
          className: "Baf2IslandName",
          children: gs(`${vX}islandsNewTitle`)
        }), !Fs && (0, gY.jsx)("p", {
          className: "Baf2IslandStats",
          children: gs(`${vX}islandsNewNote`)
        }), Fs && (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: vF(gs, `${vX}islandsNewConfirm`, {
              name: qs
            })
          }), (0, gY.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [gs(`${vX}islandsNewNameLabel`), (0, gY.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Xs,
              placeholder: Bs,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: tF,
              onChange: ss => {
                ds(ss.target.value)
              },
              ...iF(Ds, ts)
            })]
          }), is && (0, gY.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: gs(`${vX}islandsNameReserved`)
          })]
        }), (0, gY.jsxs)("div", {
          className: Fa()("Baf2IslandButtons", {
            Stacked: Fs
          }),
          children: [(0, gY.jsx)(ab.p, {
            disabled: !as || Fs && is,
            onClick: () => {
              if (!Fs) return ds(Bs), void zs(!0);
              Ds()
            },
            children: Ys > 0 ? gs(`${vX}islandsNewIn`, {
              time: YY(gs, Ys)
            }) : gs(Fs ? `${vX}islandsNewConfirmButton` : `${vX}islandsNew`)
          }), Fs && (0, gY.jsx)(ab.c, {
            onClick: ts,
            children: gs(`${vX}islandsCancel`)
          })]
        })]
      })
    }

    function zX(ss) {
      var Ms, qs;
      let {
        message: as,
        arrivedAtMs: Ys,
        close: bs,
        leave: gs,
        openSocial: vs
      } = ss;
      const Fs = Jb(),
        {
          t: zs
        } = (0, oa.H)(),
        Xs = WF(1e3),
        [ds, os] = (0, Ps.useState)(null),
        [Bs, Os] = (0, Ps.useState)(new Map),
        [is, Ds] = (0, Ps.useState)(new Set),
        ts = as.baf2IslandCards,
        Gs = function(ss, Ms, qs, Ps) {
          return (null !== ss && void 0 !== ss ? ss : []).filter((ss => Ms + ss.baf2InviteLeftMs > qs && !Ps.has(ss.baf2InviteId)))
        }(as.baf2IslandsInvites, Ys, Xs, is),
        Zs = Gs.map((ss => ss.baf2InviteId)).join(" "),
        Us = (0, Ps.useRef)(null),
        Qs = ZF(Us);
      UF(), (0, Ps.useEffect)((() => {
        var ss, Ms;
        null !== (ss = Us.current) && void 0 !== ss && ss.contains(document.activeElement) || (null === (Ms = Us.current) || void 0 === Ms || Ms.focus())
      }), [as, Zs]), (0, Ps.useEffect)((() => {
        Os((ss => function(ss, Ms, qs, Ps) {
          const as = new Map;
          for (const Ys of Ms) {
            const Ms = ss.get(Ys.baf2IslandId);
            Ms && (void 0 !== Ms.untilGone || Ps < Ms.answer) && YF(Ms, Ys, qs) && as.set(Ys.baf2IslandId, Ms)
          }
          return as.size === ss.size ? ss : as
        }(ss, as.baf2IslandCards, Date.now(), as.baf2IslandsAnswered)))
      }), [as]);
      const Ws = Vv(Ys, as.baf2IslandsWaitMs, Xs),
        Es = as.baf2IslandsBlocked,
        cs = qF(Es, Ws),
        Ss = function(ss, Ms) {
          const qs = qF(ss, 0);
          return {
            switch: qs.switch ? Ms : 0,
            change: qs.change ? Ms : 0
          }
        }(Es, Ws),
        ps = ts.length >= as.baf2IslandsMax,
        Hs = ts.length > 0,
        Ks = function(ss, Ms, qs) {
          return ss + Math.max(0, qs - Ms)
        }(as.baf2IslandsNowMs, Ys, Xs),
        ns = null !== (Ms = null === (qs = ts.find((ss => ss.baf2IslandActive))) || void 0 === qs ? void 0 : qs.baf2IslandName) && void 0 !== Ms ? Ms : "",
        Is = function(ss) {
          const Ms = ss.filter(XF).length;
          return Ms <= 1 && Ms < ss.length
        }(ts),
        ks = !0 === as.baf2IslandsCoop,
        xs = function(ss, Ms) {
          const qs = ss.find((ss => ss.baf2IslandActive)),
            Ps = null === qs || void 0 === qs ? void 0 : qs.baf2IslandCoop;
          return qs && "member" === (null === Ps || void 0 === Ps ? void 0 : Ps.baf2CoopRole) ? {
            key: `${hv}islandsKeepOwnMember`,
            names: {
              owner: Ps.baf2CoopOwner,
              island: qs.baf2IslandName
            }
          } : {
            key: Ms ? `${hv}islandsKeepOwn` : `${hv}islandsKeepOwnSolo`
          }
        }(ts, ks),
        [Ls, Ts] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        void 0 !== as.baf2IslandsFocusInvite && Ts(as.baf2IslandsFocusInvite)
      }), [as]);
      const ls = (0, Ps.useCallback)((() => {
          Ts(null)
        }), []),
        As = ds ? ts.find((ss => ss.baf2IslandId === ds.id)) : void 0,
        fs = ds && As && "hidden" !== dF(As, cs, Is, ps, ks, Es)[ds.mode] ? ds : null;
      return (0, gY.jsx)(Pb.b, {
        close: bs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, gY.jsxs)("section", {
          ref: Us,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Qs ? {
            marginTop: `${Qs.marginTop}px`,
            maxHeight: `${Qs.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: zs(`${vX}islandsTitle`)
              }), Hs && (0, gY.jsx)("p", {
                children: zs(`${vX}islandsSubtitle`, {
                  count: String(ts.length),
                  max: String(as.baf2IslandsMax)
                })
              })]
            }), (0, gY.jsx)(ab.f, {
              ariaLabel: zs(`${vX}islandsClose`),
              onClick: bs
            })]
          }), (0, gY.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Es && (0, gY.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: vF(zs, mv(Es, sF(ts)), {
                island: ns
              })
            }), Hs && Gs.length > 0 && (0, gY.jsx)(gX, {
              invites: Gs,
              actions: cs,
              full: ps,
              maxIslands: as.baf2IslandsMax,
              waitSeconds: Ss.switch,
              focus: Ls,
              focused: ls,
              leave: gs,
              declined: ss => {
                Ds((Ms => new Set(Ms).add(ss)))
              },
              t: zs
            }), Hs && (0, gY.jsxs)(gY.Fragment, {
              children: [ps && (0, gY.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: zs(`${vX}islandsFull`, {
                  max: String(as.baf2IslandsMax)
                })
              }), (0, gY.jsx)("p", {
                className: "Baf2IslandsNote",
                children: vF(zs, xs.key, xs.names)
              }), (0, gY.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ts.map((ss => {
                  const Ms = ss.baf2IslandId;
                  return (0, gY.jsx)(aX, {
                    card: ss,
                    keepOwn: Is,
                    coopOn: ks,
                    openSocial: vs,
                    blocked: Es,
                    maxIslands: as.baf2IslandsMax,
                    serverNowMs: Ks,
                    nowMs: Xs,
                    actions: cs,
                    full: ps,
                    waits: Ss,
                    answered: as.baf2IslandsAnswered,
                    mode: (null === fs || void 0 === fs ? void 0 : fs.id) === Ms ? fs.mode : null,
                    setMode: ss => {
                      os(null === ss ? null : {
                        id: Ms,
                        mode: ss
                      })
                    },
                    pending: YF(Bs.get(Ms), ss, Xs),
                    onSent: (qs, Ps) => {
                      Os((as => {
                        const Ys = {
                          atMs: Date.now(),
                          from: ss.baf2IslandName,
                          answer: qs
                        };
                        return new Map(as).set(Ms, Ps ? {
                          ...Ys,
                          untilGone: Ps
                        } : Ys)
                      }))
                    },
                    leave: gs,
                    switchTo: () => {
                      Fs.send(PM, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Ms
                      }), gs()
                    },
                    t: zs
                  }, Ms)
                })), !ps && (0, gY.jsx)(FX, {
                  cards: ts,
                  activeName: ns,
                  canStart: cs.change,
                  waitSeconds: Ss.change,
                  leave: gs,
                  t: zs
                })]
              })]
            })]
          })]
        })
      })
    }
    var XX = qs(4808);
    const dX = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        ba: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      oX = Object.keys(dX),
      BX = new Set([...Object.keys(fM), ...[...EM.Press.recipes, ...EM["Wire Mill"].recipes].map((ss => ss.output))]),
      OX = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      JX = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      iX = / Bar$|Alloy$/,
      DX = /Porkchop|Beef|Mutton|Venison|Steak/,
      tX = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const GX = (0, Ps.memo)((function(ss) {
      let {
        item: Ms,
        name: qs,
        amount: Ps,
        selected: as,
        small: Ys,
        onPick: bs
      } = ss;
      return (0, gY.jsxs)("button", {
        type: "button",
        className: Fa()("Baf2TermTile", {
          On: as,
          Small: Ys
        }),
        "aria-label": `${qs}: ${Ps}`,
        "aria-pressed": as,
        onClick: () => {
          bs(Ms)
        },
        children: [(0, gY.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2TermCount",
          children: PY(Ps, 1e4)
        }), !Ys && (0, gY.jsx)("span", {
          className: "Baf2TermName",
          children: qs
        })]
      })
    }));

    function ZX(ss) {
      let {
        store: Ms,
        close: qs,
        send: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), {
        isTouchScreen: bs
      } = (0, ba.p)(["isTouchScreen"]);
      ! function(ss) {
        const [Ms, qs] = (0, Ps.useState)(ss.version);
        (0, Ps.useEffect)((() => (qs(ss.version), ss.subscribe((() => {
          qs(ss.version)
        })))), [ss])
      }(Ms);
      const [gs, vs] = (0, Ps.useState)("all"), [Fs, zs] = (0, Ps.useState)(!1), [Xs, ds] = (0, Ps.useState)(""), [os, Bs] = (0, Ps.useState)(""), [Os, is] = (0, Ps.useState)(null), [Ds, ts] = (0, Ps.useState)(!1), [Gs, Zs, Us] = function() {
        const ss = (0, Ps.useRef)(null),
          [Ms, qs] = (0, Ps.useState)(!1),
          as = () => {
            const Ms = ss.current;
            qs(null !== Ms && Ms.scrollLeft + Ms.clientWidth < Ms.scrollWidth - 1)
          };
        return (0, Ps.useEffect)(as), (0, Ps.useEffect)((() => {
          const Ms = ss.current;
          if (!Ms) return;
          const qs = new ResizeObserver(as);
          return qs.observe(Ms), () => {
            qs.disconnect()
          }
        }), []), [ss, Ms, as]
      }(), Qs = (0, Ps.useMemo)((() => new Map), [Ys]), Ws = ss => {
        let Ms = Qs.get(ss);
        return void 0 === Ms && (Ms = function(ss, Ms) {
          const qs = /^(.+) \((.+)\)$/.exec(ss);
          return qs ? Ms(qs[2], qs[1]) : ss
        }((0, Ra.g)(Ys, ss), ((ss, Ms) => Ys("buildAFactory2Game:terminalTileKind", {
          kind: ss,
          base: Ms
        }))), Qs.set(ss, Ms)), Ms
      }, Es = Ms.isReadOnly(), cs = Ds && !Es, Ss = Ms.recent(), ps = Ms.items(), Hs = os.trim().toLowerCase(), Ks = cs ? Ms.heldItems(Os) : ("recent" === gs ? Ss : ps).filter((ss => {
        const Ms = Ws(ss);
        return ("all" === gs || "recent" === gs || function(ss) {
          return wa(ss) ? "farm" : OX.test(ss) ? "nuclear" : iX.test(ss) ? "bars" : DX.test(ss) ? "farm" : JX.test(ss) ? "ba" : BX.has(ss) ? "parts" : tX.test(ss) ? "farm" : "other"
        }(ss) === gs) && ("" === Hs || Ms.toLowerCase().includes(Hs)) && ("" === Xs || Ms.toUpperCase().startsWith(Xs))
      })), ns = new Set(ps.map((ss => Ws(ss).charAt(0).toUpperCase()))), Is = ss => cs ? Ms.heldAmount(ss) : Ms.amount(ss), ks = !cs && "recent" !== gs && Ss.length > 0, xs = function(ss, Ms) {
        return null !== ss && Ms.includes(ss) ? ss : null
      }(Os, ks ? [...Ks, ...Ss] : Ks), Ls = null === xs ? 0 : Ms.amount(xs), Ts = null === xs ? 0 : Is(xs), ls = (0, Ps.useCallback)((ss => {
        is((Ms => Ms === ss ? null : ss))
      }), []), As = ss => Ts > 0 || cs && null === xs && "fill" === ss && Ks.length > 0, fs = cs ? [
        ["one", Ys("buildAFactory2Game:terminalStoreOne")],
        ["stack", Ys("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Ys(null === xs ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Ys("buildAFactory2Game:terminalTakeOne")],
        ["stack", Ys("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Ys("buildAFactory2Game:terminalFill")]
      ], Rs = cs ? Ys("buildAFactory2Game:terminalStoreEmpty") : "" !== Xs ? Ys("buildAFactory2Game:terminalEmptyLetter", {
        letter: Xs
      }) : "" !== Hs ? Ys("buildAFactory2Game:terminalEmptySearch", {
        query: os
      }) : Ys("buildAFactory2Game:terminalEmpty");
      return (0, gY.jsx)(Pb.b, {
        close: qs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              children: [(0, gY.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Ys(Ms.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, gY.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, gY.jsx)("span", {
                  className: Fa()({
                    Off: cs
                  }),
                  children: Ys("buildAFactory2Game:terminalSubtitle", {
                    count: String(Ms.siloCount())
                  })
                }), !Es && (0, gY.jsx)("span", {
                  className: Fa()({
                    Off: !cs
                  }),
                  children: Ys("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Es && (0, gY.jsx)(XX.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Ys("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Ys("buildAFactory2Game:terminalModeStore")
              }],
              value: cs ? "store" : "take",
              onChange: ss => {
                ts("store" === ss), is(null)
              },
              ariaLabel: Ys("buildAFactory2Game:terminalModes")
            }), (0, gY.jsx)(ab.f, {
              onClick: qs
            })]
          }), (0, gY.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, gY.jsxs)("div", {
              className: Fa()("Baf2TermTools", {
                Hidden: cs
              }),
              children: [(0, gY.jsx)("div", {
                ref: Gs,
                className: Fa()("Baf2TermChips", {
                  MoreRight: Zs
                }),
                onScroll: Us,
                children: Fs ? (0, gY.jsxs)(gY.Fragment, {
                  children: [(0, gY.jsx)("button", {
                    type: "button",
                    "aria-label": Ys("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      zs(!1), ds("")
                    },
                    children: "\u2190"
                  }), [...ns].sort().map((ss => (0, gY.jsx)("button", {
                    type: "button",
                    className: Fa()({
                      On: Xs === ss
                    }),
                    onClick: () => {
                      ds(Xs === ss ? "" : ss)
                    },
                    children: ss
                  }, ss)))]
                }) : (0, gY.jsxs)(gY.Fragment, {
                  children: [(0, gY.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      zs(!0)
                    },
                    children: Ys("buildAFactory2Game:terminalLetters")
                  }), oX.map((ss => (0, gY.jsx)("button", {
                    type: "button",
                    className: Fa()({
                      On: gs === ss
                    }),
                    onClick: () => {
                      vs(ss)
                    },
                    children: Ys(dX[ss])
                  }, ss)))]
                })
              }), !bs && (0, gY.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: os,
                placeholder: Ys("buildAFactory2Game:terminalSearch"),
                "aria-label": Ys("buildAFactory2Game:terminalSearch"),
                onChange: ss => {
                  Bs(ss.target.value)
                },
                onKeyDown: ss => {
                  ss.stopPropagation()
                }
              }), (0, gY.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Ys("buildAFactory2Game:terminalResort"),
                title: Ys("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Ms.resort()
                },
                children: "\u21c5"
              })]
            }), ks && (0, gY.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, gY.jsx)("span", {
                children: Ys(dX.recent)
              }), Ss.map((ss => (0, gY.jsx)(GX, {
                item: ss,
                name: Ws(ss),
                amount: Ms.amount(ss),
                selected: xs === ss,
                small: !0,
                onPick: ls
              }, ss)))]
            }), (0, gY.jsx)("div", {
              className: "Baf2TermTiles",
              children: Ks.length > 0 ? Ks.map((ss => (0, gY.jsx)(GX, {
                item: ss,
                name: Ws(ss),
                amount: Is(ss),
                selected: xs === ss,
                onPick: ls
              }, ss))) : (0, gY.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Rs
              })
            }), (0, gY.jsxs)("div", {
              className: Fa()("Baf2TermActions", {
                Hidden: cs && 0 === Ks.length
              }),
              children: [(0, gY.jsx)("span", {
                className: "Baf2TermPicked",
                children: Es ? (0, gY.jsxs)(gY.Fragment, {
                  children: [null !== xs && Ls > 0 ? Ws(xs) : Ys("buildAFactory2Game:terminalVisiting"), (0, gY.jsx)("small", {
                    children: Ys("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== xs ? (0, gY.jsxs)(gY.Fragment, {
                  children: [Ws(xs), (0, gY.jsx)("small", {
                    children: Ys("buildAFactory2Game:terminalStored", {
                      amount: Ls.toLocaleString()
                    })
                  })]
                }) : Ys(cs ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Es && fs.map((ss => {
                let [qs, Ps] = ss;
                const Ys = "fill" === qs ? ab.j : ab.c;
                return (0, gY.jsx)(Ys, {
                  className: "Baf2TermTake",
                  disabled: !As(qs),
                  onClick: () => {
                    (ss => {
                      As(ss) && as(null === xs ? Ms.putAll() : cs ? Ms.put(ss, xs) : Ms.take(ss, xs))
                    })(qs)
                  },
                  children: Ps
                }, qs)
              }))]
            })]
          })]
        })
      })
    }

    function UX(ss) {
      let {
        kind: Ms,
        icon: qs,
        label: Ps,
        number: as,
        preview: Ys,
        note: bs,
        tone: gs = null,
        share: vs,
        onExplain: Fs
      } = ss;
      return (0, gY.jsxs)("button", {
        type: "button",
        className: Fa()("NxLane", Ms, {
          Warn: "warn" === gs,
          Danger: "danger" === gs
        }),
        onClick: Fs,
        children: [(0, gY.jsxs)("span", {
          className: "NxLaneHead",
          children: [qs, (0, gY.jsx)("span", {
            className: "NxLaneLabel",
            children: Ps
          })]
        }), (0, gY.jsxs)("span", {
          className: "NxLaneNum",
          children: [as, Ys && (0, gY.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Ys]
          })]
        }), (0, gY.jsx)("span", {
          className: "NxLaneNote",
          children: bs
        }), void 0 !== vs && (0, gY.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, vs)) + "%"
          }
        })]
      })
    }

    function QX(ss) {
      let {
        kind: Ms,
        step: qs,
        short: Ps,
        planned: as
      } = ss;
      return (0, gY.jsx)("i", {
        className: Fa()("NxPipe", Ms, `Step${qs}`, {
          Short: Ps,
          Planned: as
        }),
        "aria-hidden": "true"
      })
    }

    function WX(ss) {
      let {
        max: Ms,
        bands: qs,
        ticks: Ps,
        now: as,
        settle: Ys,
        settleTone: bs,
        onExplain: gs
      } = ss;
      const vs = ss => Math.max(0, Math.min(Ms, ss)) / Ms * 100 + "%";
      let Fs = 0;
      return (0, gY.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: gs,
        children: [(0, gY.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [qs.map((ss => {
            const Ms = {
              bottom: vs(Fs),
              height: `calc(${vs(ss.upTo)} - ${vs(Fs)})`
            };
            return Fs = ss.upTo, (0, gY.jsx)("i", {
              className: Fa()("NxGaugeBand", ss.kind),
              style: Ms
            }, ss.kind)
          })), null !== as && (0, gY.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: vs(as)
            }
          }), void 0 !== Ys && null !== Ys && (0, gY.jsx)("i", {
            className: Fa()("NxGaugeSettle", {
              Bad: "bad" === bs
            }),
            style: {
              bottom: vs(Ys)
            }
          })]
        }), (0, gY.jsx)("span", {
          className: "NxGaugeTicks",
          children: Ps.map((ss => (0, gY.jsx)("small", {
            style: {
              bottom: vs(ss)
            },
            children: ss
          }, ss)))
        })]
      })
    }

    function EX(ss) {
      const [Ms, qs] = (0, Ps.useState)(null), [as, Ys] = (0, Ps.useState)((() => {
        try {
          return null === window.localStorage.getItem(ss)
        } catch {
          return !1
        }
      })), bs = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => () => {
        null !== bs.current && clearTimeout(bs.current)
      }), []);
      const gs = (0, Ps.useCallback)((Ms => {
          qs(Ms), Ys(!1);
          try {
            window.localStorage.setItem(ss, "1")
          } catch {}
          null !== bs.current && clearTimeout(bs.current), bs.current = setTimeout((() => {
            bs.current = null, qs(null)
          }), 5e3)
        }), [ss]),
        vs = (0, Ps.useCallback)(((Ms, qs) => {
          const Ps = `${ss}:${Ms}`;
          try {
            if (null !== window.localStorage.getItem(Ps)) return;
            window.localStorage.setItem(Ps, "1")
          } catch {
            return
          }
          gs(qs)
        }), [gs, ss]);
      return {
        explained: Ms,
        hinting: as,
        explain: gs,
        explainOnce: vs
      }
    }

    function cX(ss) {
      let {
        text: Ms,
        tone: qs,
        explained: Ps
      } = ss;
      return (0, gY.jsxs)("p", {
        className: Fa()("NxStatus", null === Ps ? qs : "Explain"),
        "aria-live": "polite",
        children: [null !== Ps && (0, gY.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Ps && void 0 !== Ps ? Ps : Ms]
      })
    }
    const SX = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function pX(ss, Ms) {
      const qs = Number(ss[Ms]);
      return 1 === qs || 2 === qs || 3 === qs ? qs : 0
    }

    function HX(ss) {
      return !!mg("reactor", ss.baf2RxNeed) || void 0 !== ss.baf2RxLayout && ss.baf2RxNeed.some((ss => {
        let [Ms, qs] = ss;
        return qs > 0 && SX.includes(Ms)
      }))
    }
    const KX = "buildAFactory2Game:";

    function nX(ss) {
      let {
        status: Ms,
        store: qs,
        busy: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)();
      return function(ss) {
        return 0 !== (ss.baf2RxFlags & Ts) && (!ss.baf2RxFormed || void 0 !== ss.baf2RxLayout)
      }(Ms) ? (0, gY.jsx)(ab.j, {
        disabled: !HX(Ms) || Ps,
        onClick: () => {
          qs.tap("fill", (() => {
            qs.send("fill")
          }))
        },
        children: as(void 0 !== Ms.baf2RxLayout ? `${KX}rxFillLayout` : `${KX}rxFill`)
      }) : null
    }

    function IX(ss) {
      let {
        status: Ms,
        store: qs,
        readOnly: as,
        bare: Ys = !1
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), gs = Ms.baf2RxLayout, [vs, Fs, zs] = Ms.baf2RxDims, Xs = (0, Ps.useMemo)((() => {
        if (void 0 === gs) return 0;
        const ss = Uint8Array.from(gs, ((ss, Ms) => pX(gs, Ms)));
        return Hg([vs - 2, Fs - 2, zs - 2], ss).max
      }), [gs, vs, Fs, zs]);
      return void 0 === gs ? null : (0, gY.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Ys && (0, gY.jsx)("span", {
          className: "Baf2RxHint",
          children: bs(`${KX}rxLayoutLine`, {
            amount: bv(Xs)
          })
        }), !as && (0, gY.jsx)(ab.c, {
          onClick: () => {
            qs.send("layout", 0)
          },
          children: bs(`${KX}rxLayoutHide`)
        })]
      })
    }
    const kX = "buildAFactory2Game:",
      xX = {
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

    function LX(ss) {
      let {
        id: Ms,
        title: qs,
        body: Ps,
        bodyParams: as,
        yes: Ys,
        cancel: bs,
        confirm: gs
      } = ss;
      const {
        t: vs
      } = (0, oa.H)();
      return (0, gY.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Ms,
        children: [(0, gY.jsx)("h3", {
          id: Ms,
          children: vs(qs)
        }), (0, gY.jsx)("p", {
          children: vs(Ps, as)
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, gY.jsx)(ab.d, {
            onClick: bs,
            children: vs(`${kX}rxCancel`)
          }), (0, gY.jsx)(ab.J, {
            onClick: gs,
            children: vs(Ys)
          })]
        })]
      })
    }

    function TX(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }

    function lX(ss) {
      let {
        kind: Ms,
        cap: qs,
        busy: as = !1,
        whyNot: Ys = null,
        apart: bs
      } = ss;
      const {
        t: gs
      } = (0, oa.H)(), [vs, Fs] = (0, Ps.useState)(!1), zs = null !== Ys, Xs = (0, Ps.useRef)(null);
      if ((0, Ps.useEffect)((() => {
          zs && Fs(!1)
        }), [zs]), (0, Ps.useLayoutEffect)((() => {
          var ss;
          const Ms = null === (ss = Xs.current) || void 0 === ss ? void 0 : ss.firstElementChild;
          zs ? null === Ms || void 0 === Ms || Ms.setAttribute("aria-disabled", "true") : as || null === Ms || void 0 === Ms || Ms.removeAttribute("aria-disabled")
        })), !vs || zs) return (0, gY.jsx)("span", {
        ref: Xs,
        className: "Baf2RxApartWrap",
        children: (0, gY.jsx)(ab.d, {
          disabled: as,
          className: Fa()({
            Baf2RxNotYet: zs
          }),
          onClick: () => {
            Ys ? Ys() : Fs(!0)
          },
          children: gs(`${kX}rxApart`)
        })
      });
      const ds = "battery" === Ms,
        os = void 0 === qs ? `${kX}batApartConfirmBodyPlan` : `${kX}batApartConfirmBody`;
      return (0, gY.jsx)(LX, {
        id: `baf2ApartTitle_${Ms}`,
        title: ds ? `${kX}batApartConfirmTitle` : `${kX}rxApartConfirmTitle`,
        body: ds ? os : `${kX}rxApartConfirmBody`,
        bodyParams: void 0 === qs ? void 0 : {
          cap: qs
        },
        yes: `${kX}rxApart`,
        cancel: () => {
          Fs(!1)
        },
        confirm: () => {
          Fs(!1), bs()
        }
      })
    }

    function AX(ss) {
      let {
        mood: Ms,
        big: qs
      } = ss;
      const Ps = xX[Ms],
        as = [];
      return Ps.rows.forEach(((ss, Ms) => {
        for (let qs = 0; qs < ss.length; qs++) "." !== ss[qs] && as.push((0, gY.jsx)("rect", {
          x: qs + 1,
          y: Ms + 1,
          width: 1,
          height: 1,
          fill: "w" === ss[qs] ? "#8fd3ff" : Ps.colour
        }, `${qs},${Ms}`))
      })), (0, gY.jsxs)("svg", {
        className: Fa()("Baf2RxFace", {
          Big: qs,
          Alarm: "alarm" === Ms
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, gY.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, gY.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), as]
      })
    }

    function fX(ss) {
      return qY(ss, "+").replace("+", "")
    }

    function RX(ss) {
      let {
        kind: Ms,
        dims: qs,
        cap: Ps,
        disabled: as,
        compact: Ys,
        resize: bs
      } = ss;
      const {
        t: gs
      } = (0, oa.H)(), {
        min: vs,
        max: Fs
      } = Kq(Ms), zs = Math.min(Ps, Fs), Xs = [`${kX}rxWide`, `${kX}rxTall`, `${kX}rxDeep`], ds = {
        w: String(qs[0]),
        h: String(qs[1]),
        d: String(qs[2]),
        blocks: String(Yv(Ms, qs))
      };
      return (0, gY.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, gY.jsx)("div", {
          className: "Baf2RxSteppers",
          children: qs.map(((ss, Ms) => {
            const Ys = Ps => {
                const as = [qs[0], qs[1], qs[2]];
                as[Ms] = ss + Ps, bs(as)
              },
              ds = ss >= zs;
            return (0, gY.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, gY.jsx)("button", {
                type: "button",
                "aria-label": gs(`${kX}rxSmaller`),
                disabled: as || ss <= vs,
                onClick: () => {
                  Ys(-1)
                },
                children: "\u2212"
              }), (0, gY.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ss, (0, gY.jsx)("small", {
                  children: gs(Xs[Ms])
                })]
              }), (0, gY.jsx)("button", {
                type: "button",
                "aria-label": gs(`${kX}rxBigger`),
                disabled: as || ds,
                onClick: () => {
                  Ys(1)
                },
                children: ds && Ps < Fs ? "\ud83d\udd12" : "+"
              })]
            }, Xs[Ms])
          }))
        }), !Ys && (0, gY.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Ms ? gs(`${kX}rxSizeLine`, {
            ...ds,
            water: String(av(qs))
          }) : gs(`${kX}batSizeLine`, ds)
        })]
      })
    }

    function yX(ss) {
      let {
        on: Ms,
        label: qs,
        disabled: Ps,
        locked: as,
        pending: Ys,
        toggle: bs
      } = ss;
      return (0, gY.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Ms,
        disabled: Ps,
        "aria-disabled": as || void 0,
        className: Fa()("Baf2RxSwitch", {
          On: Ms,
          Locked: as,
          Pending: Ys
        }),
        onClick: bs,
        children: [(0, gY.jsx)("span", {
          className: "Baf2RxKnob"
        }), qs]
      })
    }
    const CX = "buildAFactory2Game:",
      eX = .95;

    function hX(ss, Ms) {
      return 0 !== (ss.baf2RxFlags & Ms)
    }

    function NX(ss) {
      return "cryo" === ss ? gM.r : gM.v
    }

    function uX(ss) {
      var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs;
      return ss.baf2RxCryo ? {
        Eo: "cryo",
        usePerS: null !== (as = ss.baf2RxCryoUse) && void 0 !== as ? as : 0,
        needPerS: null !== (Ys = ss.baf2RxCryoNeed) && void 0 !== Ys ? Ys : 0,
        inPerS: null !== (bs = ss.baf2RxCryoIn) && void 0 !== bs ? bs : 0,
        stored: null !== (gs = ss.baf2RxCryoStored) && void 0 !== gs ? gs : 0,
        makersShort: null !== (vs = ss.baf2RxMixersShort) && void 0 !== vs ? vs : 0,
        waterBeside: null !== (Fs = ss.baf2RxWaterUse) && void 0 !== Fs ? Fs : 0,
        pct: ss.baf2RxWater
      } : {
        Eo: "water",
        usePerS: null !== (Ms = ss.baf2RxWaterUse) && void 0 !== Ms ? Ms : 0,
        needPerS: null !== (qs = ss.baf2RxWaterNeed) && void 0 !== qs ? qs : 0,
        inPerS: ss.baf2RxWaterIn,
        stored: ss.baf2RxWaterStored,
        makersShort: null !== (Ps = ss.baf2RxCondensersShort) && void 0 !== Ps ? Ps : 0,
        waterBeside: 0,
        pct: ss.baf2RxWater
      }
    }

    function VX(ss) {
      const Ms = "running" === ss.baf2RxState || "idle" === ss.baf2RxState;
      return ss.baf2RxFormed && ss.baf2RxTarget !== ss.baf2RxThrottle && Ms ? wX(ss, ss.baf2RxTarget) : null
    }

    function wX(ss, Ms) {
      const [qs, Ps, as, , , , Ys, , bs] = ss.baf2RxStats, gs = hX(ss, xs), vs = uX(ss), Fs = vs.pct / 100, {
        gen: zs,
        out: Xs,
        load: ds
      } = function(ss, Ms, qs, Ps) {
        const as = qs ? Ug : 1,
          Ys = Math.min(ss.fuelHeat * as * Math.max(0, Math.min(1, Ms)), ss.size * as);
        return {
          gen: Ys,
          out: Ys,
          load: Rg(Ys, ss.cooling, Ps)
        }
      }({
        fuelHeat: qs,
        cooling: Ps,
        size: as
      }, Ms / 100, gs, Fs), os = Cg(Ys || pg(...ss.baf2RxDims)), Bs = ss.baf2RxHeat, Os = Math.abs(ds - Bs), is = function(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : gM.v;
        const Ys = qs ? Ug : 1,
          bs = Math.min(ss.fuelHeat * Ys * Ms / 100, ss.size * Ys),
          gs = bs,
          vs = ss.fuelHeat * Ys,
          Fs = ss.cooling * fg(Ps.pct / 100),
          zs = vs > 0 && Fs < ss.size * Ys ? Math.floor(100 * Fs / vs) : 100,
          Xs = bs * as - Ps.inPerS;
        return {
          out: gs,
          hotAbove: zs >= 100 ? null : Math.max(0, zs),
          waterSecs: Ps.pct >= 100 && Xs > 1e-6 ? Math.max(0, Ps.stored) / Xs : null
        }
      }({
        fuelHeat: qs,
        cooling: Ps,
        size: as
      }, Ms, gs, {
        pct: vs.pct,
        inPerS: vs.inPerS,
        stored: vs.stored
      }, NX(vs.Eo));
      return {
        pct: Ms,
        out: Xs,
        coolPerS: zs * NX(vs.Eo),
        pelletsPerMin: bs > 0 ? Xs / bs * 60 : 0,
        settle: ds,
        settleS: Os > 2 ? os * Math.log(Os / 2) : 0,
        overheatS: ds > 100 && Bs < 100 ? os * Math.log((ds - Bs) / (ds - 100)) : null,
        hotAbove: is.hotAbove,
        coolantSecs: is.waterSecs
      }
    }

    function rX(ss) {
      return ss.baf2RxThrottle <= 0 && "running" !== ss.baf2RxState ? 0 : wX(ss, ss.baf2RxTarget).pelletsPerMin / 60
    }

    function jX(ss, Ms) {
      if (ss <= 0 || Ms <= 0) return 0;
      const qs = ss / Ms;
      return qs < .25 ? 1 : qs < .5 ? 2 : qs < .8 ? 3 : 4
    }

    function mX(ss, Ms) {
      const qs = {};
      for (const [Ps, as] of Object.entries(Ms.params)) qs[Ps] = "time" === Ps ? YY(ss, as) : "amount" === Ps ? bv(as) : String(Math.round(as));
      return ss(Ms.key, qs)
    }

    function sd(ss, Ms) {
      return {
        key: `${CX}${ss}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Ms
      }
    }

    function Md(ss) {
      var Ms;
      const qs = hX(ss, xs),
        Ps = "running" === ss.baf2RxState,
        as = ug(ss),
        Ys = ss.baf2RxHeat;
      var bs;
      if (Ps && Ys > Gg) return {
        key: null !== (bs = as.fix) && void 0 !== bs ? bs : `${CX}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const gs = Ps ? wX(ss, ss.baf2RxTarget).coolantSecs : null,
        vs = "cryo" === uX(ss).Eo;
      if (null !== gs && gs >= 1 && gs <= 30) return sd(vs ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Fs = cg(pg(...ss.baf2RxDims)).waste,
        zs = Ps ? sv(ss, Fs, rX(ss)).fullInS : null;
      if (null !== zs && zs <= 120 && ss.baf2RxWaste >= .5 * Fs) return sd("rxWarnWaste", "warn");
      if (null !== gs && gs >= 1) return sd(vs ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: gs
      });
      const Xs = "noWater" === ss.baf2RxState && Ys > Gg;
      if (ss.baf2RxDamage >= 1 && !Xs) return sd("rxDamagedHeals", "warn", {
        pct: ss.baf2RxDamage
      });
      if (ss.baf2RxCryoCut) return sd("rxFix_cryoCut", "warn");
      const ds = uX(ss);
      if ("noWater" === ss.baf2RxState && "cryo" === ds.Eo) return sd("noWater" === ss.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const os = as.fix === `${CX}rxFix_scramCool` || "idle" === ss.baf2RxState && ss.baf2RxTarget <= 0;
      if (os && ss.baf2RxFuel <= 0) return sd("rxFix_noFuel", "warn");
      if (os && ss.baf2RxWaterIn <= 0 && (null !== (Ms = ss.baf2RxCryoIn) && void 0 !== Ms ? Ms : 0) <= 0) return sd("rxFix_noWater", "warn");
      const Bs = as.fix === `${CX}rxFix_scramCool` ? wg(ss) : null;
      if (null !== Bs) return {
        key: Bs.key,
        params: {
          amount: Bs.amount
        },
        tone: "info"
      };
      if ("running" !== ss.baf2RxState && "idle" !== ss.baf2RxState && null !== as.fix) return {
        key: as.fix,
        params: {},
        tone: "scram" === ss.baf2RxState ? "info" : Xs ? "bad" : "warn"
      };
      var Os;
      if ("idle" === ss.baf2RxState && ss.baf2RxTarget <= 0) return {
        key: null !== (Os = as.fix) && void 0 !== Os ? Os : `${CX}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const is = ss.baf2RxCryoStarved;
      if ("cryo" === ds.Eo && is && ds.needPerS > 0 && ds.usePerS < eX * ds.needPerS) return sd("noWater" === is ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Ds = "cryo" === ds.Eo,
        ts = ds.needPerS > 0 && ds.usePerS < eX * ds.needPerS;
      if (Ds ? ts || ds.makersShort > 0 && ds.pct < 100 : ds.pct < 100) {
        const Ms = Ds && ts ? Math.floor(100 * ds.usePerS / ds.needPerS) : Math.min(100, ds.pct);
        if (ds.makersShort > 0) {
          return sd(`${Ds?"rxCryoShortLine":"rxWaterShortLine"}${1===ds.makersShort?"One":""}${!Ds&&ss.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Ms,
            count: ds.makersShort
          })
        }
        return sd(Ds ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Ms
        })
      }
      const Gs = function(ss) {
        const [Ms, qs, Ps] = ss.baf2RxStats, as = uX(ss), Ys = yg({
          fuelHeat: Ms,
          cooling: qs,
          size: Ps
        }, "cryo" === as.Eo ? gM.h : 1, !0);
        return Math.max(0, Ys * NX(as.Eo) - as.inPerS)
      }(ss);
      if (qs && Gs > 0) return sd("cryo" === ds.Eo ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Gs)
      });
      if (Ys >= lg) return sd("rxHotLine", "warn");
      const Zs = wX(ss, ss.baf2RxTarget);
      var Us;
      if (null !== Zs.overheatS) return sd("rxWillOverheat", "bad", {
        pct: ss.baf2RxTarget,
        time: Zs.overheatS,
        safe: null !== (Us = Zs.hotAbove) && void 0 !== Us ? Us : 100
      });
      if (Math.abs(Zs.settle - Ys) >= 3) return sd("rxSettling", "info", {
        pct: ss.baf2RxTarget,
        heat: Math.round(Zs.settle),
        time: Zs.settleS
      });
      const Qs = wg(ss);
      if (null !== Qs) return {
        key: Qs.key,
        params: {
          amount: Qs.amount
        },
        tone: "info"
      };
      const Ws = function(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Ms && ("running" !== Ms || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ss.rods ? `${eg}rxLimitNoRods` : `${eg}rxLimit_${Tg(ss)}`
      }({
        rods: ss.baf2RxStats[3],
        ...Vg(ss)
      }, ss.baf2RxState, ss.baf2RxOut >= eX * ss.baf2RxMaxNow, !1);
      if (Ws === `${CX}rxLimit_size`) {
        const [Ms, , qs, Ps] = ss.baf2RxStats, as = Ps > 0 && Ms > 0 ? Math.ceil(qs / (Ms / Ps) - 1e-9) : Ps, Ys = ss.baf2RxDims.every((ss => ss >= Kq("reactor").max));
        if (as < Ps) return sd(Ys ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: as,
          have: Ps
        });
        if (Ys) return sd("rxLimit_sizeMax", "info")
      }
      return null !== Ws ? {
        key: Ws,
        params: {},
        tone: "info"
      } : sd("rxSteady", "ok", {
        pct: ss.baf2RxTarget
      })
    }

    function qd(ss) {
      var Ms;
      if (ss.melted) return sd("rxMeltedBody", "bad");
      if (-1 === ss.bad) return sd("rxFix_noRoom", "warn");
      if (ss.bad > 0) return sd(1 === ss.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ss.bad
      });
      if (ss.left > 0) {
        const Ms = 1 === ss.left ? "One" : "";
        return sd(ss.canFill ? `rxPlanLeft${Ms}` : `rxPlanLeftNoFill${Ms}`, "info", {
          count: ss.left
        })
      }
      if (0 === ss.rods) return sd("rxLimitNoRods", "warn");
      const qs = null !== (Ms = ss.idle) && void 0 !== Ms ? Ms : 0;
      return qs > 0 ? sd(1 === qs ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: qs
      }) : sd("rxPlanReady", "ok")
    }

    function Pd(ss) {
      return Math.floor(Math.max(0, ss[1] - 1) / 2)
    }

    function Yd(ss) {
      if (ss >= ng && ss < Ig) {
        const Ms = ss - ng;
        return {
          key: 0 === Ms ? `${CX}rxWhy_rodAlone` : 1 === Ms ? `${CX}rxWhy_rodOne` : `${CX}rxWhy_rod`,
          params: {
            count: String(Ms),
            heat: String(dg * (1 + og * Ms))
          }
        }
      }
      return ss === Ig ? {
        key: `${CX}rxWhy_channel`,
        params: {
          amount: String(Og)
        }
      } : ss === kg ? {
        key: `${CX}rxWhy_deadChannel`,
        params: {}
      } : ss === xg ? {
        key: `${CX}rxWhy_graphite`,
        params: {}
      } : {
        key: `${CX}rxWhy_core`,
        params: {}
      }
    }
    const bd = "buildAFactory2Game:";

    function gd(ss, Ms) {
      return 0 !== (ss.baf2RxFlags & Ms)
    }

    function vd(ss) {
      let {
        status: Ms,
        pending: qs,
        store: Ps,
        explain: as
      } = ss;
      const {
        t: Ys
      } = (0, oa.H)(), bs = gd(Ms, ks), gs = Ms.baf2RxTarget, vs = Ms.baf2RxThrottle, Fs = function(ss) {
        return {
          press: () => {
            ss.throttlePress()
          },
          drag: Ms => {
            ss.throttleDrag(Ms)
          },
          release: () => {
            ss.throttleRelease()
          }
        }
      }(Ps), zs = null === (Xs = wX(Ms, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Xs - 10),
        red: Xs
      };
      var Xs;
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2RxThrottle", {
          Off: bs
        }),
        onClick: () => {
          bs && as(`${bd}rxWhy_startFirst`)
        },
        children: [(0, gY.jsx)("span", {
          className: "HideNarrow",
          children: Ys(`${bd}rxThrottle`)
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, gY.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: gs,
            disabled: bs,
            style: bs ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Ys(`${bd}rxThrottle`),
            onPointerDown: () => {
              Fs.press();
              const ss = () => {
                window.removeEventListener("pointerup", ss), window.removeEventListener("pointercancel", ss), Fs.release()
              };
              window.addEventListener("pointerup", ss), window.addEventListener("pointercancel", ss)
            },
            onKeyUp: Fs.release,
            onChange: ss => {
              Fs.drag(Number(ss.target.value))
            }
          }), (0, gY.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${zs.amber}%, #ffb020 ${zs.amber}% ${zs.red}%, #ff3b30 ${zs.red}%)`
            },
            "aria-hidden": "true"
          }), (0, gY.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${vs}% + ${8*(1-vs/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, gY.jsxs)("b", {
          children: [`${gs}%`, (0, gY.jsx)("i", {
            className: Fa()("Baf2RxPendingDot", {
              On: qs
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Fd(ss) {
      let {
        status: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), Ps = wX(Ms, Ms.baf2RxTarget), as = uX(Ms).Eo, Ys = qs("cryo" === as ? `${bd}rxRateCryo` : `${bd}rxRateWater`, {
        rate: fX(Ps.coolPerS)
      }), bs = qs(`${bd}rxChain`, {
        pct: String(Ms.baf2RxTarget),
        out: bv(Ps.out),
        heat: String(Math.round(Ps.settle)),
        coolant: Ys
      }), gs = null !== Ps.coolantSecs ? Ps.coolantSecs >= 1 ? qs("cryo" === as ? `${bd}rxThrottleCryoOut` : `${bd}rxThrottleWaterOut`, {
        time: YY(qs, Ps.coolantSecs)
      }) : qs("cryo" === as ? `${bd}rxThrottleCryoDry` : `${bd}rxThrottleWaterDry`) : null;
      return (0, gY.jsxs)("p", {
        className: "Baf2RxChain",
        children: [bs, null !== gs ? (0, gY.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", gs]
        }) : (0, gY.jsxs)("span", {
          children: [" \xb7 ", qs(`${bd}rxChainPellets`, {
            amount: gv(Ps.pelletsPerMin)
          })]
        })]
      })
    }

    function zd(ss) {
      let {
        view: Ms,
        store: qs,
        explain: as,
        explainOnce: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), {
        status: gs
      } = Ms, [vs, Fs] = (0, Ps.useState)(!1), zs = gd(gs, ks), ds = gd(gs, xs), os = !gd(gs, ls), Bs = gs.baf2RxHeat > 100;
      return (0, gY.jsxs)(gY.Fragment, {
        children: [(0, gY.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, gY.jsx)(vd, {
            status: gs,
            pending: Ms.throttlePending,
            store: qs,
            explain: as
          }), (0, gY.jsx)(yX, {
            on: ds,
            label: ds ? bs(`${bd}rxOdLeft`, {
              time: YY(bs, gs.baf2RxOdLeft)
            }) : bs(`${bd}rxOverdrive`),
            locked: os,
            pending: 0 !== (Ms.pendingFlags & xs),
            toggle: () => {
              os ? as(`${bd}rxOverdriveTier`, {
                amount: String(Xs(13))
              }) : ds ? qs.setFlag(xs, !1) : Ms.odConfirmed ? qs.setFlag(xs, !0) : Fs(!0)
            }
          }), zs || Ms.startGuard ? (0, gY.jsx)(ab.p, {
            disabled: Ms.busy.has("start") || Ms.startGuard,
            onClick: () => {
              qs.tap("start", (() => {
                qs.setFlag(ks, !1)
              }))
            },
            children: bs(Ms.startGuard ? `${bd}rxStarting` : `${bd}rxStart`)
          }) : (0, gY.jsx)("span", {
            className: Fa()("Baf2RxScram", {
              Pulse: Bs
            }),
            children: (0, gY.jsx)(ab.J, {
              onClick: () => {
                qs.shutDown()
              },
              children: bs(`${bd}rxScram`)
            })
          })]
        }), (0, gY.jsx)(Fd, {
          status: gs
        }), vs && (0, gY.jsx)(LX, {
          id: "baf2RxOdTitle",
          title: `${bd}rxOdConfirmTitle`,
          body: `${bd}rxOdConfirmBody`,
          yes: `${bd}rxOdConfirm`,
          cancel: () => {
            Fs(!1)
          },
          confirm: () => {
            Fs(!1), qs.tap("odConfirm", (() => {
              qs.confirmOverdrive(), qs.setFlag(xs, !0)
            })), Ys(`${bd}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Xd(ss) {
      let {
        view: Ms,
        store: qs,
        keepSize: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), {
        status: Ys
      } = Ms;
      return (0, gY.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, gY.jsx)(RX, {
          kind: "reactor",
          dims: Ms.dims,
          cap: Ys.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ss => {
            qs.resize(ss)
          }
        }), Ps ? (0, gY.jsx)(ab.d, {
          onClick: Ps,
          children: as(`${bd}rxKeepSize`)
        }) : (0, gY.jsxs)(gY.Fragment, {
          children: [(0, gY.jsx)(yX, {
            on: Ms.guide,
            label: as(`${bd}rxGuide`),
            toggle: () => {
              qs.toggleGuide()
            }
          }), gd(Ys, fs) && (0, gY.jsx)(yX, {
            on: Ms.starter,
            label: as(`${bd}rxStarter`),
            toggle: () => {
              qs.toggleStarter()
            }
          }), (0, gY.jsx)(nX, {
            status: Ys,
            store: qs,
            busy: Ms.busy.has("fill")
          })]
        })]
      })
    }

    function dd(ss) {
      let {
        need: Ms,
        kind: qs = "reactor",
        explain: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), Ys = Ms.length <= 3, bs = Ms.reduce(((ss, Ms) => {
        let [, qs] = Ms;
        return ss + qs
      }), 0);
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2RxParts", {
          Compact: !Ys
        }),
        onClick: () => {
          Ps("battery" === qs ? `${bd}batWhy_store` : `${bd}rxShellHint`)
        },
        children: [bs > 0 && (0, gY.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === bs ? as(`${bd}rxBlocksOne`) : as(`${bd}rxBlocks`, {
            blocks: String(bs)
          })
        }), 0 === Ms.length ? (0, gY.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: as("battery" === qs ? `${bd}batPartsDone` : `${bd}rxShellDone`)
        }) : jg(Ms).map((ss => {
          let [Ms, qs, Ps] = ss;
          const bs = function(ss) {
            const Ms = Pv[ss];
            if (void 0 === Ms) return null;
            const [qs, Ps, as] = Mv[Ms].colour.map((ss => Math.round(255 * ss)));
            return `rgb(${qs}, ${Ps}, ${as})`
          }(Ms);
          return (0, gY.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ra.g)(as, Ms),
            children: [(0, gY.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === bs ? {
                visibility: "hidden"
              } : {
                background: bs
              },
              title: as(`${bd}rxShopGhost`)
            }), (0, gY.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, gY.jsx)(Oa.b, {
                itemName: Ms,
                amount: 0
              })
            }), (0, gY.jsx)("span", {
              className: "Baf2RxChipName",
              children: Ys ? `${qs} ${gs=(0,Ra.g)(as,Ms),gs.replace(/^(Reactor|Battery) (?=\S)/,"")}` : qs
            }), Ps >= qs ? (0, gY.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, gY.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Ys ? as(`${bd}rxShopShort`, {
                count: String(qs - Ps)
              }) : "\u2212" + (qs - Ps)
            })]
          }, Ms);
          var gs
        }))]
      })
    }
    const od = "buildAFactory2Game:";

    function Bd(ss) {
      var Ms, qs, as, Ys, bs, gs, vs;
      let {
        store: Fs,
        close: zs
      } = ss;
      const {
        t: Xs
      } = (0, oa.H)(), ds = Jb(), os = TX(Fs), {
        explained: Bs,
        explain: Os
      } = EX("baf2RxExplained"), is = (0, Ps.useCallback)(((ss, Ms) => {
        Os(Xs(ss, Ms))
      }), [Os, Xs]), Ds = null === os || void 0 === os ? void 0 : os.status, ts = !0 === (null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatReadOnly), Gs = ss => {
        Ds && ds.send(ns, Is(Ds.baf2BatAt, ss))
      }, [Zs, Us, Qs] = null !== (Ms = null === os || void 0 === os ? void 0 : os.dims) && void 0 !== Ms ? Ms : [0, 0, 0], Ws = bv(null !== (qs = null === os || void 0 === os ? void 0 : os.capacity) && void 0 !== qs ? qs : 0), Es = !0 === (null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatFormed), cs = null !== (as = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatStored) && void 0 !== as ? as : 0, Ss = Math.max(1, null !== (Ys = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatIslandCap) && void 0 !== Ys ? Ys : 1), ps = Math.min(100, 100 * cs / Ss), Hs = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatNetPerS, Ks = function(ss, Ms, qs) {
        return qs > 0 && Ms >= qs ? "full" : void 0 !== ss && ss >= .05 ? "charging" : void 0 !== ss && ss <= -.05 && Ms > 0 ? "draining" : "steady"
      }(Hs, cs, null !== (bs = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatIslandCap) && void 0 !== bs ? bs : 0), ks = null !== (gs = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatMadePerS) && void 0 !== gs ? gs : 0, xs = null !== (vs = null === Ds || void 0 === Ds ? void 0 : Ds.baf2BatUsedPerS) && void 0 !== vs ? vs : 0;
      let Ls, Ts = {},
        ls = "info";
      if (Ds)
        if (Es) "charging" === Ks ? (Ls = `${od}batLine_charging`, Ts = {
          time: YY(Xs, (Ss - cs) / Math.max(.05, null !== Hs && void 0 !== Hs ? Hs : 0))
        }, ls = "ok") : "draining" === Ks ? (Ls = `${od}batLine_draining`, Ts = {
          time: YY(Xs, cs / Math.max(.05, -(null !== Hs && void 0 !== Hs ? Hs : 0)))
        }, ls = "warn") : Ls = "full" === Ks ? `${od}batLine_full` : cs <= 0 && xs > 0 ? `${od}batLine_empty` : `${od}batLine_steady`;
        else {
          var As;
          const ss = qd({
            left: Ds.baf2BatNeed.reduce(((ss, Ms) => {
              let [, qs] = Ms;
              return ss + qs
            }), 0),
            bad: Ds.baf2BatBad,
            rods: 1,
            canFill: !0 === Ds.baf2BatCanFill,
            melted: !1
          });
          Ls = ss.key, Ts = {
            count: String(null !== (As = ss.params.count) && void 0 !== As ? As : 0)
          }, ls = ss.tone
        }
      else Ls = `${od}batLine_steady`;
      const fs = Math.max(ks, xs, 1);
      return (0, gY.jsx)(Pb.b, {
        close: zs,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, gY.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, gY.jsx)(Oa.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, gY.jsxs)("div", {
                children: [(0, gY.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Xs(`${od}batTitle`)
                }), Ds && (0, gY.jsxs)("p", {
                  className: Fa()("Baf2RxSubtitle", {
                    good: Es && "charging" === Ks,
                    warn: Es && "draining" === Ks
                  }),
                  children: [Zs, "\xd7", Us, "\xd7", Qs, " \xb7 ", Xs(Es ? `${od}batState_${Ks}` : `${od}rxSubPlanShort`)]
                })]
              })]
            }), (0, gY.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ds && !ts && (0, gY.jsx)(lX, {
                kind: "battery",
                cap: Es ? Ws : void 0,
                busy: null === os || void 0 === os ? void 0 : os.busy.has("apart"),
                apart: () => {
                  Fs.tap("apart", (() => {
                    Gs("apart")
                  }))
                }
              }), (0, gY.jsx)(ab.f, {
                onClick: zs
              })]
            })]
          }), os && Ds && (0, gY.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, gY.jsxs)("div", {
              className: Fa()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Es
              }),
              children: [(0, gY.jsx)(UX, {
                kind: "Power",
                label: Xs(`${od}batMade`),
                number: Es ? `\u26a1 ${bv(ks)}/s` : "\u2014",
                note: Xs(`${od}batMadeNote`),
                share: Es ? ks / fs : void 0,
                onExplain: () => {
                  is(`${od}batWhy_made`)
                }
              }), (0, gY.jsx)(QX, {
                kind: "Power",
                step: Es ? jX(ks, fs) : 0,
                planned: !Es
              }), (0, gY.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  is(`${od}batWhy_store`)
                },
                children: [(0, gY.jsx)(WX, {
                  max: 100,
                  bands: [{
                    upTo: Es ? ps : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, gY.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, gY.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Es ? Xs(`${od}batStoredOf`, {
                      amount: bv(cs),
                      cap: bv(Ds.baf2BatIslandCap)
                    }) : Xs(`${od}batWillHold`, {
                      cap: Ws
                    })
                  }), (0, gY.jsx)("span", {
                    children: Xs(`${od}batAdds`, {
                      cap: Ws
                    })
                  }), Es && (0, gY.jsx)("small", {
                    children: Xs(`${od}batBreakNote`, {
                      cap: Ws
                    })
                  })]
                })]
              }), (0, gY.jsx)(QX, {
                kind: "Power",
                step: Es ? jX(xs, fs) : 0,
                planned: !Es
              }), (0, gY.jsx)(UX, {
                kind: "Power",
                label: Xs(`${od}batUsed`),
                number: Es ? `\u26a1 ${bv(xs)}/s` : "\u2014",
                note: Xs(`${od}batUsedNote`),
                share: Es ? xs / fs : void 0,
                onExplain: () => {
                  is(`${od}batWhy_used`)
                }
              })]
            }), (0, gY.jsx)(cX, {
              text: Xs(Ls, Ts),
              tone: ls,
              explained: Bs
            }), ts ? (0, gY.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Xs(`${od}rxNotYours`)
            }) : !Es && (0, gY.jsxs)(gY.Fragment, {
              children: [(0, gY.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, gY.jsx)(RX, {
                  kind: "battery",
                  dims: os.dims,
                  cap: Ds.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ss => {
                    Fs.resize(ss)
                  }
                }), (0, gY.jsx)(yX, {
                  on: os.guide,
                  label: Xs(`${od}rxGuide`),
                  toggle: () => {
                    Fs.toggleGuide()
                  }
                }), Ds.baf2BatCanFill && (0, gY.jsx)(ab.j, {
                  disabled: !mg("battery", Ds.baf2BatNeed) || os.busy.has("fill"),
                  onClick: () => {
                    Fs.tap("fill", (() => {
                      Gs("fill")
                    }))
                  },
                  children: Xs(`${od}rxFill`)
                })]
              }), (0, gY.jsx)(dd, {
                need: Ds.baf2BatNeed,
                kind: "battery",
                explain: is
              })]
            })]
          })]
        })
      })
    }
    const Od = "buildAFactory2Game:",
      Jd = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Dd(ss, Ms) {
      return ss === Kg ? null : Ms ? "#4a4440" : ss < Ig ? Jd[ss - ng] : ss === Ig ? "#3fd0f0" : ss === kg ? "#2c3e4c" : "#55585e"
    }

    function td(ss) {
      let {
        inner: Ms,
        looks: qs,
        layer: Ps,
        setLayer: as,
        glow: Ys,
        melted: bs,
        explain: gs
      } = ss;
      const {
        t: vs
      } = (0, oa.H)(), [Fs, zs, Xs] = Ms, ds = Math.max(0, Math.min(zs - 1, Ps)), os = [];
      for (let Os = 0; Os < Xs; Os++)
        for (let ss = 0; ss < Fs; ss++) {
          var Bs;
          const Ms = null !== (Bs = qs[(ds * Xs + Os) * Fs + ss]) && void 0 !== Bs ? Bs : Kg,
            Ps = Dd(Ms, bs),
            as = Ms >= ng && Ms < Ig;
          os.push(null === Ps ? (0, gY.jsx)("circle", {
            cx: ss + .5,
            cy: Os + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ss},${Os}`) : (0, gY.jsx)("rect", {
            x: ss + .06,
            y: Os + .06,
            width: .88,
            height: .88,
            fill: Ps,
            opacity: as && !bs ? .5 + .5 * Ys : 1,
            onClick: ss => {
              ss.stopPropagation();
              const qs = Yd(Ms);
              gs(qs.key, qs.params)
            }
          }, `${ss},${Os}`))
        }
      return (0, gY.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, gY.jsx)("svg", {
          className: Fa()("Baf2RxMapGrid", {
            Melted: bs
          }),
          viewBox: `0 0 ${Math.max(1,Fs)} ${Math.max(1,Xs)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": vs(`${Od}rxWhy_core`),
          onClick: () => {
            gs(`${Od}rxWhy_core`, {})
          },
          children: os
        }), zs > 1 && (0, gY.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, gY.jsx)("button", {
            type: "button",
            "aria-label": vs(`${Od}rxLayerDown`),
            disabled: ds <= 0,
            onClick: () => {
              as(ds - 1)
            },
            children: "\u25bc"
          }), (0, gY.jsxs)("span", {
            children: [(0, gY.jsx)("span", {
              className: "HideNarrow",
              children: vs(`${Od}rxLayer`, {
                n: String(ds + 1),
                of: String(zs)
              })
            }), (0, gY.jsx)("span", {
              className: "ShowNarrow",
              children: vs(`${Od}rxLayerShort`, {
                n: String(ds + 1),
                of: String(zs)
              })
            })]
          }), (0, gY.jsx)("button", {
            type: "button",
            "aria-label": vs(`${Od}rxLayerUp`),
            disabled: ds >= zs - 1,
            onClick: () => {
              as(ds + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Gd = "buildAFactory2Game:",
      Zd = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Zg,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Ng,
        kind: "red"
      }],
      Ud = [50, Zg, 100];

    function Qd(ss) {
      let {
        stats: Ms,
        t: qs,
        explain: Ps
      } = ss;
      const as = Tg(Ms),
        Ys = Math.max(1, Ms.fuelHeat, Ms.cooling, Ms.size),
        bs = [
          ["fuel", `${Gd}rxBarRods`, Ms.fuelHeat],
          ["cooling", `${Gd}rxBarCooling`, Ms.cooling],
          ["size", `${Gd}rxBarSize`, Ms.size]
        ];
      return (0, gY.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Ps(`${Gd}rxWhy_bars`)
        },
        children: [(0, gY.jsx)("span", {
          className: "Baf2RxMostLine",
          children: qs(`${Gd}rxMost`, {
            amount: bv(Math.min(Ms.fuelHeat, Ms.cooling, Ms.size))
          })
        }), (0, gY.jsx)("span", {
          className: "Baf2RxMostBars",
          children: bs.map((ss => {
            let [Ms, Ps, bs] = ss;
            return (0, gY.jsxs)("span", {
              className: Fa()("Baf2RxMostBar", Ms, {
                Low: Ms === as
              }),
              children: [(0, gY.jsx)("small", {
                children: qs(Ps)
              }), (0, gY.jsx)("i", {
                children: (0, gY.jsx)("b", {
                  style: {
                    width: 100 * bs / Ys + "%"
                  }
                })
              })]
            }, Ms)
          }))
        })]
      })
    }

    function Wd(ss) {
      var Ms;
      let {
        view: qs,
        heat: as,
        settle: Ys,
        settleLine: bs,
        settleBad: gs,
        explain: vs
      } = ss;
      const {
        t: Fs
      } = (0, oa.H)(), {
        status: zs
      } = qs, Xs = zs.baf2RxAt.join(","), [ds, os] = (0, Ps.useState)((() => Pd(qs.inner)));
      (0, Ps.useEffect)((() => {
        os(Pd(qs.inner))
      }), [Xs, qs.inner[1]]);
      const Bs = null !== (Ms = qs.plan) && void 0 !== Ms ? Ms : Vg(zs),
        Os = qs.plan ? qs.plan.powerPerUnit : zs.baf2RxStats[8],
        is = null === as ? null : "alarm" === (Ds = hg(zs)) ? "red" : "hot" === Ds ? "hot" : "warm" === Ds ? "warm" : "cold";
      var Ds;
      const ts = !zs.baf2RxFormed && function(ss, Ms) {
          return 0 !== (ss.baf2RxFlags & Ms)
        }(zs, Ls),
        Gs = zs.baf2RxDamage,
        Zs = zs.baf2RxDamageTrend;
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2RxCore", null !== is && void 0 !== is ? is : "plan"),
        children: [(0, gY.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, gY.jsx)(td, {
            inner: qs.inner,
            looks: qs.looks,
            layer: ds,
            setLayer: os,
            glow: zs.baf2RxFormed ? zs.baf2RxThrottle / 100 : 1,
            melted: ts,
            explain: vs
          }), (0, gY.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              vs(`${Gd}rxWhy_heat`)
            },
            children: [null !== as ? (0, gY.jsxs)(gY.Fragment, {
              children: [(0, gY.jsx)("b", {
                children: Fs(`${Gd}rxHeatPct`, {
                  pct: String(as)
                })
              }), (0, gY.jsx)("span", {
                className: Fa()("Baf2RxBand", is),
                children: Fs(`${Gd}rxBand_${is}`)
              })]
            }) : (0, gY.jsx)("b", {
              children: Fs(`${Gd}rxHeat`)
            }), null !== bs && (0, gY.jsx)("span", {
              className: Fa()("Baf2RxSettle", {
                Bad: gs
              }),
              children: bs
            }), Gs >= 1 && (0, gY.jsxs)("span", {
              className: Fa()("Baf2RxDamage", Zs),
              children: [Fs(`${Gd}rxDamageLine`, {
                pct: String(Gs)
              }), " \xb7 ", Fs(`${Gd}rxDamage_${Zs}`), (0, gY.jsx)("i", {
                children: (0, gY.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Gs)}%`
                  }
                })
              })]
            })]
          }), (0, gY.jsx)(WX, {
            max: Ng,
            bands: Zd,
            ticks: Ud,
            now: as,
            settle: Ys,
            settleTone: gs ? "bad" : null,
            onExplain: () => {
              vs(`${Gd}rxWhy_heat`)
            }
          })]
        }), (0, gY.jsx)(Qd, {
          stats: Bs,
          t: Fs,
          explain: vs
        }), Os > 0 && (0, gY.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            vs(`${Gd}rxWhy_perPellet`)
          },
          children: Fs(`${Gd}rxPerPellet`, {
            amount: bv(Os)
          })
        })]
      })
    }

    function Ed(ss, Ms) {
      var qs;
      if (!ss.baf2RxStore) return {
        note: Ms(`${Gd}rxUpTo`, {
          amount: bv(ss.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Ps, as] = ss.baf2RxStore, Ys = as > 0 ? Ps / as : 0, bs = String(Math.floor(100 * Ys)), gs = null !== (qs = ss.baf2RxStoreNetPerS) && void 0 !== qs ? qs : 0, vs = function(ss) {
        var Ms, qs;
        const [Ps, as] = null !== (Ms = ss.baf2RxStore) && void 0 !== Ms ? Ms : [0, 0], Ys = null !== (qs = ss.baf2RxStoreNetPerS) && void 0 !== qs ? qs : 0;
        return as > 0 && Ps >= as - 1 ? "running" === ss.baf2RxState ? `${CX}rxStoreFull` : `${CX}rxStoreFullOnly` : Ys > .05 ? `${CX}rxStoreLine` : Ys < -.05 ? "running" === ss.baf2RxState ? `${CX}rxStoreUsesMore` : `${CX}rxStoreDraining` : `${CX}rxStorePct`
      }(ss);
      return {
        note: Ms(vs, vs === `${Gd}rxStoreLine` ? {
          pct: bs,
          time: YY(Ms, (as - Ps) / gs)
        } : {
          pct: bs
        }),
        share: Ys
      }
    }

    function cd(ss) {
      let {
        view: Ms,
        explain: qs,
        preview: Ps
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), {
        status: Ys
      } = Ms, bs = cg(pg(...Ms.dims)), gs = rX(Ys), vs = Math.min(Math.round(Ys.baf2RxFuel), bs.fuel), Fs = "running" === Ys.baf2RxState, zs = Fs ? jX(Ys.baf2RxOut, Ys.baf2RxMaxNow) : 0, Xs = function(ss, Ms, qs) {
        const Ps = uX(ss),
          as = "cryo" === Ps.Eo,
          Ys = qs ? qs.coolantSecs : Ps.pct >= 100 && ss.baf2RxOut >= 1 ? wX(ss, ss.baf2RxThrottle).coolantSecs : null;
        let bs, gs = !1;
        if (Ps.pct < 100) {
          const qs = 1 === Ps.makersShort,
            Ys = !as && ss.baf2RxCryoOpen ? "OrCryo" : "";
          bs = Ps.makersShort > 0 ? Ms(as ? `${Gd}rxCryoAddMixer${qs?"":"s"}` : `${Gd}rxWaterAddCondenser${qs?"":"s"}${Ys}`, {
            count: String(Ps.makersShort)
          }) : Ms(`${Gd}rxWaterNeeds`, {
            rate: fX(Ps.needPerS)
          })
        } else if (null !== Ys) bs = Ms(`${Gd}rxWaterRunsOut`, {
          time: YY(Ms, Ys)
        });
        else if (Ps.waterBeside > 0) bs = Ms(`${Gd}rxCryoPlusWater`, {
          rate: fX(Ps.waterBeside)
        });
        else {
          const ss = function(ss) {
            return ss.inPerS <= 0 ? "rxWaterNoSupply" : ss.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Ps);
          gs = "rxWaterNoSupply" === ss, bs = Ms(`${Gd}${ss}`, {
            amount: bv(Ps.stored)
          })
        }
        return {
          kind: as ? "Cryo" : "Water",
          label: Ms(as ? `${Gd}rxCryo` : `${Gd}rxWater`),
          number: `${fX(Ps.usePerS)}/s`,
          preview: qs ? `${fX(qs.coolPerS)}/s` : null,
          note: bs,
          tone: "noWater" === ss.baf2RxState ? "danger" : gs ? "warn" : (vs = Ps.pct, Fs = Ys, vs < 100 ? "danger" : null === Fs ? null : Fs < 300 ? "danger" : "warn"),
          share: Ps.pct / 100,
          why: as ? `${Gd}rxWhy_cryo` : `${Gd}rxWhy_water`,
          short: Ps.pct < 100
        };
        var vs, Fs
      }(Ys, as, Ps), ds = sv(Ys, bs.waste, gs), os = Ed(Ys, as), Bs = wX(Ys, Ys.baf2RxTarget), Os = Fs && Math.abs(Bs.settle - Ys.baf2RxHeat) >= 3, is = Ps ? Ps.pelletsPerMin / 60 : null;
      return (0, gY.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gY.jsx)(UX, {
            kind: "Fuel",
            label: as(`${Gd}rxFuel`),
            number: String(vs),
            preview: null !== is && is > 0 && Ys.baf2RxFuel > 0 ? YY(as, Ys.baf2RxFuel / is) : null,
            note: Ys.baf2RxFuel <= 0 ? as(`${Gd}rxFuelEmpty`) : gs > 0 ? as(`${Gd}rxFuelLeft`, {
              time: YY(as, Ys.baf2RxFuel / gs)
            }) : as(1 === vs ? `${Gd}rxFuelPellet` : `${Gd}rxFuelPellets`),
            tone: "noFuel" === Ys.baf2RxState ? "danger" : Ys.baf2RxFuel < 2 ? "warn" : null,
            share: Ys.baf2RxFuel / bs.fuel,
            onExplain: () => {
              qs(`${Gd}rxWhy_fuel`)
            }
          }), (0, gY.jsx)(UX, {
            kind: Xs.kind,
            label: Xs.label,
            number: Xs.number,
            preview: Xs.preview,
            note: Xs.note,
            tone: Xs.tone,
            share: Xs.share,
            onExplain: () => {
              qs(Xs.why)
            }
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gY.jsx)(QX, {
            kind: "Fuel",
            step: zs,
            short: "noFuel" === Ys.baf2RxState
          }), (0, gY.jsx)(QX, {
            kind: Xs.kind,
            step: zs,
            short: Xs.short || "noWater" === Ys.baf2RxState
          })]
        }), (0, gY.jsx)(Wd, {
          view: Ms,
          heat: Ys.baf2RxHeat,
          settle: Math.min(Ng, Bs.settle),
          settleLine: Os ? as(`${Gd}rxHeatSettles`, {
            pct: String(Math.round(Bs.settle)),
            time: YY(as, Bs.settleS)
          }) : null,
          settleBad: Bs.settle > 100,
          explain: qs
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gY.jsx)(QX, {
            kind: "Power",
            step: zs
          }), (0, gY.jsx)(QX, {
            kind: "Waste",
            step: Fs && Ys.baf2RxFuel - Ys.baf2RxPu > 0 ? zs : 0,
            short: ds.full
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gY.jsx)(UX, {
            kind: "Power",
            label: as(`${Gd}rxPowerOut`),
            number: `\u26a1 ${bv(Ys.baf2RxOut)}/s`,
            preview: Ps ? bv(Ps.out) : null,
            note: os.note,
            share: os.share,
            onExplain: () => {
              qs(`${Gd}rxWhy_power`)
            }
          }), (0, gY.jsx)(UX, {
            kind: "Waste",
            label: as(`${Gd}rxWaste`),
            number: `${Math.floor(Ys.baf2RxWaste)}/${bs.waste}`,
            note: ds.full ? as(`${Gd}rxWasteFull`) : null !== ds.fullInS ? as(`${Gd}rxWasteFullIn`, {
              time: YY(as, ds.fullInS)
            }) : as(`${Gd}rxWasteSpent`),
            tone: "wasteFull" === Ys.baf2RxState ? "danger" : ds.full ? "warn" : null,
            share: Ys.baf2RxWaste / bs.waste,
            onExplain: () => {
              qs(`${Gd}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Sd(ss) {
      let {
        view: Ms,
        explain: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = Ms.plan;
      if (!as) return null;
      const Ys = as.fuelHeat <= 0 ? null : as.cooling > 0 ? Math.min(Ng, 100 * as.fuelHeat / as.cooling) : Ng,
        bs = Ps(`${Gd}rxPlanAtFull`);
      return (0, gY.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, gY.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gY.jsx)(UX, {
            kind: "Fuel",
            label: Ps(`${Gd}rxFuel`),
            number: Ps(`${Gd}rxPlanPerMin`, {
              amount: gv(as.pelletsPerMin)
            }),
            note: Ps(`${Gd}rxPlanPellets`),
            onExplain: () => {
              qs(`${Gd}rxWhy_fuel`)
            }
          }), (0, gY.jsx)(UX, {
            kind: "Water",
            label: Ps(`${Gd}rxWater`),
            number: `${fX(as.waterPerS)}/s`,
            note: Ms.status.baf2RxCryoOpen && as.waterPerS > 0 ? Ps(`${Gd}rxPlanOrCryo`, {
              rate: fX(yg(as, gM.h) * gM.r)
            }) : bs,
            onExplain: () => {
              qs(`${Gd}rxWhy_water`)
            }
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gY.jsx)(QX, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, gY.jsx)(QX, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, gY.jsx)(Wd, {
          view: Ms,
          heat: null,
          settle: Ys,
          settleLine: null === Ys ? null : Ps(`${Gd}rxPlanHeat`, {
            pct: String(Math.round(Ys))
          }),
          settleBad: null !== Ys && Ys > 100,
          explain: qs
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, gY.jsx)(QX, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, gY.jsx)(QX, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, gY.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, gY.jsx)(UX, {
            kind: "Power",
            label: Ps(`${Gd}rxPowerOut`),
            number: `\u26a1 ${bv(as.max)}/s`,
            note: bs,
            onExplain: () => {
              qs(`${Gd}rxWhy_power`)
            }
          }), (0, gY.jsx)(UX, {
            kind: "Waste",
            label: Ps(`${Gd}rxWaste`),
            number: Ps(`${Gd}rxPlanPerMin`, {
              amount: gv(as.pelletsPerMin)
            }),
            note: Ps(`${Gd}rxWasteSpent`),
            onExplain: () => {
              qs(`${Gd}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const pd = "buildAFactory2Game:";

    function Hd(ss, Ms) {
      return 0 !== (ss.baf2RxFlags & Ms)
    }

    function Kd(ss) {
      var Ms, qs;
      let {
        store: as,
        close: Ys
      } = ss;
      const {
        t: bs
      } = (0, oa.H)(), gs = TX(as), {
        explained: vs,
        hinting: Fs,
        explain: zs,
        explainOnce: Xs
      } = EX("baf2RxExplained"), ds = (0, Ps.useCallback)(((ss, Ms) => {
        zs(bs(ss, Ms))
      }), [zs, bs]), os = (0, Ps.useCallback)(((ss, Ms) => {
        Xs(ss, bs(ss, Ms))
      }), [Xs, bs]), [Bs, Os] = (0, Ps.useState)(!1), [is, Ds] = (0, Ps.useState)(!1), ts = null === gs || void 0 === gs ? void 0 : gs.status, Gs = null === ts || void 0 === ts ? void 0 : ts.baf2RxAt.join(","), Zs = !0 === (null === ts || void 0 === ts ? void 0 : ts.baf2RxFormed);
      (0, Ps.useEffect)((() => {
        Ds(!1), Os(!1)
      }), [Gs, Zs]), (0, Ps.useEffect)((() => () => {
        as.closed()
      }), [as]);
      const Us = void 0 !== ts && Hd(ts, As),
        Qs = ts ? Zs ? hg(ts) : null !== gs && void 0 !== gs && gs.plan ? function(ss, Ms) {
          if (ss <= 0) return "off";
          if (Ms <= 0) return "alarm";
          const qs = 100 * ss / Ms;
          return qs < 50 ? "calm" : qs < lg ? "warm" : qs <= 100 ? "hot" : "alarm"
        }(gs.plan.fuelHeat, gs.plan.cooling) : "off" : "off",
        Ws = ts ? ug(ts) : null,
        Es = gs ? Zs ? Md(gs.status) : function(ss) {
          var Ms, qs;
          const {
            status: Ps
          } = ss;
          return qd({
            left: Ps.baf2RxNeed.reduce(((ss, Ms) => {
              let [, qs] = Ms;
              return ss + qs
            }), 0),
            bad: Ps.baf2RxBad,
            rods: null !== (Ms = null === (qs = ss.plan) || void 0 === qs ? void 0 : qs.rods) && void 0 !== Ms ? Ms : 0,
            canFill: Hd(Ps, Ts),
            melted: Hd(Ps, Ls),
            idle: ss.looks.reduce(((ss, Ms) => ss + (Ms === kg ? 1 : 0)), 0)
          })
        }(gs) : null,
        cs = Fs && null !== Es && ("ok" === Es.tone || "info" === Es.tone),
        Ss = ts ? function(ss) {
          const Ms = 0 !== (ss.baf2RxFlags & ks),
            qs = ss.baf2RxHeat < Qg;
          return 0 !== (ss.baf2RxFlags & Ls) || qs && (Ms || !ss.baf2RxFormed) ? null : ss.baf2RxFormed && !Ms ? {
            key: `${eg}rxApartScram`,
            params: {}
          } : {
            key: `${eg}rxApartCooling`,
            params: {
              pct: String(Qg)
            }
          }
        }(ts) : null,
        [ps, Hs, Ks] = null !== (Ms = null === gs || void 0 === gs ? void 0 : gs.dims) && void 0 !== Ms ? Ms : [0, 0, 0],
        ns = `${ps}\xd7${Hs}\xd7${Ks}`;
      return (0, gY.jsx)(Pb.b, {
        close: Ys,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, gY.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, gY.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, gY.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, gY.jsx)(AX, {
                mood: Qs
              }), (0, gY.jsxs)("div", {
                children: [(0, gY.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: bs(`${pd}rxTitle`)
                }), gs && (0, gY.jsxs)("p", {
                  className: Fa()("Baf2RxSubtitle", Zs && (null === Ws || void 0 === Ws ? void 0 : Ws.tone)),
                  children: [Zs && !Us ? (0, gY.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": bs(`${pd}rxChangeSize`),
                    onClick: () => {
                      if (!ts) return;
                      const ss = Hd(ts, ks);
                      var Ms;
                      (Ms = {
                        scram: ss,
                        heat: ts.baf2RxHeat
                      }).scram && Ms.heat < Qg ? Os(!0) : ds(ss ? `${pd}rxResizeCooling` : `${pd}rxResizeHot`, {
                        pct: String(Qg)
                      })
                    },
                    children: [ns, " \u270e"]
                  }) : ns, " \xb7 ", bs(Zs ? null !== (qs = null === Ws || void 0 === Ws ? void 0 : Ws.label) && void 0 !== qs ? qs : `${pd}rxState_running` : `${pd}rxSubPlanShort`)]
                })]
              })]
            }), (0, gY.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gs && !Us && (0, gY.jsx)(lX, {
                kind: "reactor",
                busy: gs.busy.has("apart"),
                whyNot: Ss ? () => {
                  ds(Ss.key, Ss.params)
                } : null,
                apart: () => {
                  as.tap("apart", (() => {
                    as.send("apart")
                  }))
                }
              }), (0, gY.jsx)(ab.f, {
                onClick: Ys
              })]
            })]
          }), gs && Es && (0, gY.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Zs ? (0, gY.jsx)(cd, {
              view: gs,
              explain: ds,
              preview: VX(gs.status)
            }) : (0, gY.jsx)(Sd, {
              view: gs,
              explain: ds
            }), (0, gY.jsx)(cX, {
              text: cs ? `${mX(bs,Es)} ${bs(`${pd}rxTapHint`)}` : mX(bs, Es),
              tone: Es.tone,
              explained: vs
            }), Us ? (0, gY.jsxs)(gY.Fragment, {
              children: [(0, gY.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: bs(`${pd}rxNotYours`)
              }), (0, gY.jsx)(IX, {
                status: gs.status,
                store: as,
                readOnly: !0
              })]
            }) : Zs && !is ? (0, gY.jsxs)(gY.Fragment, {
              children: [(0, gY.jsx)(zd, {
                view: gs,
                store: as,
                explain: ds,
                explainOnce: os
              }), void 0 !== gs.status.baf2RxLayout && HX(gs.status) && (0, gY.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, gY.jsx)(IX, {
                  status: gs.status,
                  store: as,
                  readOnly: !1,
                  bare: !0
                }), (0, gY.jsx)(nX, {
                  status: gs.status,
                  store: as,
                  busy: gs.busy.has("fill")
                })]
              })]
            }) : (0, gY.jsxs)(gY.Fragment, {
              children: [(0, gY.jsx)(Xd, {
                view: gs,
                store: as,
                keepSize: Zs ? () => {
                  Ds(!1)
                } : void 0
              }), rg(gs.dims, gs.status.baf2RxDims) && (0, gY.jsx)(dd, {
                need: gs.status.baf2RxNeed,
                explain: ds
              }), (0, gY.jsx)(IX, {
                status: gs.status,
                store: as,
                readOnly: !1
              })]
            }), Bs && (0, gY.jsx)(LX, {
              id: "baf2ResizeTitle",
              title: `${pd}rxResizeConfirmTitle`,
              body: `${pd}rxResizeConfirmBody`,
              yes: `${pd}rxChangeSize`,
              cancel: () => {
                Os(!1)
              },
              confirm: () => {
                Os(!1), Ds(!0)
              }
            })]
          })]
        })
      })
    }
    class nd {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ss) {
        this.view = ss;
        for (const Ms of this.listeners) Ms()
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

    function Id(ss) {
      let {
        requests: Ms,
        store: qs,
        power: as,
        water: Ys,
        reactor: bs,
        battery: gs,
        collider: vs,
        terminal: Fs,
        quests: zs,
        tutorial: Xs,
        close: ds,
        leave: os,
        askIslands: Bs,
        showCore: Os,
        openSocial: is
      } = ss;
      const {
        userContext: Ds
      } = (0, zg.b)(), ts = Fg.featureFlags.useSocialFeatures && Ds.isLoggedIn(), [Gs, Zs] = (0, Ps.useState)((() => qs.get()));
      (0, Ps.useEffect)((() => qs.subscribe((() => {
        Zs(qs.get())
      }))), [qs]);
      const Us = "islands" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) ? Gs.backToCore : void 0;
      return (0, gY.jsxs)(hb, {
        requests: Ms,
        children: ["core" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(yz, {
          view: Gs.core,
          close: ds,
          askIslands: Bs
        }), "dropMap" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(Nz, {
          message: Gs.dropMap,
          quests: zs,
          close: ds,
          leave: os
        }), "islands" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(zX, {
          message: Gs.islands,
          arrivedAtMs: Gs.arrivedAtMs,
          close: Us ? () => {
            Os(Us)
          } : ds,
          leave: os,
          openSocial: ts ? is : null
        }), "quests" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(gz, {
          store: zs,
          tutorial: Xs,
          close: ds
        }), "transfer" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(pF, {
          message: Gs.transfer,
          arrivedAtMs: Gs.arrivedAtMs,
          close: ds,
          leave: os
        }), "power" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(db, {
          store: as,
          close: ds
        }), "water" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(eb, {
          store: Ys,
          close: ds
        }), "reactor" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(Kd, {
          store: bs,
          close: ds
        }), "battery" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(Bd, {
          store: gs,
          close: ds
        }), "collider" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(ev, {
          store: vs,
          close: ds
        }), "terminal" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind) && (0, gY.jsx)(ZX, {
          store: Fs,
          close: ds,
          send: ss => {
            Ms.send(vM, ss)
          }
        })]
      })
    }
    var kd = qs(41551);

    function xd(ss, Ms) {
      return ss.distSq - Ms.distSq
    }
    class Ld {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ss, Ms, qs, Ps) {
        let as = this.pool[this.list.length];
        as || (as = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Ms,
          liftRem: qs,
          dot: Ps
        }, this.pool.push(as)), as.x = ss.x, as.y = ss.y, as.distSq = ss.distSq, as.element = Ms, as.liftRem = qs, as.dot = Ps, this.list.push(as)
      }
    }
    class Td {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ss, this.sizes = new WeakMap, this.observer = new ResizeObserver((ss => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Ms of ss) {
            const ss = Ms.borderBoxSize[0];
            "dot" !== Ms.target.dataset.crowded && 0 !== ss.inlineSize && 0 !== ss.blockSize && this.sizes.set(Ms.target, {
              width: ss.inlineSize,
              height: ss.blockSize
            })
          }
        })), this.remPx = 16, this.uz = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.pG = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.pG)
      }
      observe(ss) {
        this.observer.observe(ss)
      }
      unobserve(ss) {
        this.observer.unobserve(ss)
      }
      run(ss) {
        const Ms = ss.list;
        Ms.sort(xd);
        const qs = this.pxPerVw,
          Ps = this.pxPerVh;
        this.uz.length = 0, this.hud && this.uz.push(...this.hud.boxes(performance.now()));
        for (const Ys of Ms) {
          var as;
          const ss = this.sizes.get(Ys.element);
          let Ms = "no";
          if (ss && ss.width > 0) {
            const as = Ys.x * qs,
              bs = Ys.y * Ps - Ys.liftRem * this.remPx;
            this.fit(as, bs, ss.width, ss.height) || (Ms = Ys.dot && this.fit(as, bs, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (as = Ys.element.dataset.crowded) && void 0 !== as ? as : "no") !== Ms && ("no" === Ms ? delete Ys.element.dataset.crowded : Ys.element.dataset.crowded = Ms), "hidden" !== Ms && (0, kd.e)(Ys.element, Ys.x, Ys.y)
        }
        Ms.length = 0
      }
      fit(ss, Ms, qs, Ps) {
        const as = ss - qs / 2,
          Ys = ss + qs / 2,
          bs = Ms - Ps,
          gs = this.uz;
        for (let vs = 0; vs < gs.length; vs += 4)
          if (as < gs[vs + 1] - 2 && Ys > gs[vs] + 2 && bs < gs[vs + 3] - 2 && Ms > gs[vs + 2] + 2) return !1;
        return gs.push(as, Ys, bs, Ms), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.pG)
      }
    }
    const ld = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ad {
      constructor() {
        this.cards = ld.map((ss => document.getElementsByClassName(ss))), this.watched = ld.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ss) {
        ss - this.refreshedAt > 1e3 && (this.refreshedAt = ss, this.stale = !0);
        for (let qs = 0; qs < this.cards.length; qs++) {
          var Ms;
          const ss = null !== (Ms = this.cards[qs][0]) && void 0 !== Ms ? Ms : null;
          ss !== this.watched[qs] && this.watch(qs, ss)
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
        for (const Ms of this.watched) {
          if (!Ms || Ms.closest(".NoRoom")) continue;
          const qs = Ms.getBoundingClientRect();
          let Ps = qs.top,
            as = qs.bottom;
          if (Ms === this.watched[0] && this.hud) {
            const ss = this.hud.getBoundingClientRect();
            Ps = Math.max(Ps, ss.top), as = Math.min(as, ss.bottom)
          }
          qs.width > 0 && as > Ps && ss.push(qs.left, qs.right, Ps, as)
        }
      }
      watch(ss, Ms) {
        const qs = this.watched[ss];
        var Ps, as;
        (qs && this.sizes.unobserve(qs), this.watched[ss] = Ms, this.stale = !0, Ms && this.sizes.observe(Ms), 0 === ss) && (null === (Ps = this.hud) || void 0 === Ps || Ps.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (as = null === Ms || void 0 === Ms ? void 0 : Ms.closest(".Baf2QuestHud")) && void 0 !== as ? as : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var fd = qs(41553);
    class Rd {
      constructor(ss) {
        this.onElement = ss, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ss) {
        const Ms = [];
        for (let qs = 0; qs + 4 < ss.length; qs += 5) {
          const Ps = [ss[qs], ss[qs + 1], ss[qs + 2]];
          Ms.push({
            key: Ps.join(","),
            pos: Ps,
            status: NP[ss[qs + 3]],
            kind: tM[ss[qs + 4]]
          })
        }
        this.markers = Ms, this.keys = new Set(Ms.map((ss => {
          let {
            key: Ms
          } = ss;
          return Ms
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
        let Ms = this.refs.get(ss);
        return Ms || (Ms = Ms => {
          const qs = this.elements.get(ss);
          var Ps, as;
          qs && (null === (Ps = this.onElement) || void 0 === Ps || Ps.call(this, qs, !1));
          Ms ? (this.elements.set(ss, Ms), null === (as = this.onElement) || void 0 === as || as.call(this, Ms, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Ms)), Ms
      }
      onAfterRender(ss, Ms, qs) {
        for (const Ps of this.markers) {
          const as = this.elements.get(Ps.key);
          if (!as) continue;
          const Ys = (0, fd.d)(as, ss, Ms, Ps.pos, 1.05, 24);
          Ys && qs.add(Ys, as, .45, !0)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    const yd = {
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
    const Cd = (0, Ps.memo)((function(ss) {
        let {
          status: Ms,
          kind: qs,
          bindRef: Ps
        } = ss;
        const {
          t: as
        } = (0, oa.H)(), Ys = function(ss, Ms) {
          var qs;
          if ("noFuel" === ss) {
            var Ps, as;
            const ss = null === (Ps = EM[Ms]) || void 0 === Ps || null === (as = Ps.fuels) || void 0 === as ? void 0 : as.find((ss => VM.includes(ss)));
            return null !== ss && void 0 !== ss ? ss : yd.noFuel
          }
          return void 0 !== (null === (qs = EM[Ms]) || void 0 === qs ? void 0 : qs.cryoMade) ? "noOutlet" === ss ? "Fluid Pipe" : "noInput" === ss ? "Biomass" : yd[ss] : yd[ss]
        }(Ms, qs);
        return (0, gY.jsxs)("div", {
          className: Fa()("Baf2StallMarker", Ms),
          ref: Ps,
          hidden: !0,
          children: [Ys && (0, gY.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, gY.jsx)(Oa.b, {
              itemName: Ys,
              amount: 0
            })
          }), (0, gY.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Ms ? "?" : "!"
          }), (0, gY.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: as(`buildAFactory2Game:stallTag_${Ms}`)
          })]
        })
      })),
      ed = (0, Ps.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const [qs, as] = (0, Ps.useState)((() => Ms.get()));
        return (0, Ps.useEffect)((() => (as(Ms.get()), Ms.subscribe((() => {
          as(Ms.get())
        })))), [Ms]), (0, gY.jsx)("div", {
          className: "Baf2StallMarkers",
          children: qs.map((ss => (0, gY.jsx)(Cd, {
            status: ss.status,
            kind: ss.kind,
            bindRef: Ms.bind(ss.key)
          }, ss.key)))
        })
      })),
      hd = gq.n + 150;
    class Nd {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ss, Ms) {
        const qs = Ms - ss;
        null === this.offset || qs < this.offset ? this.offset = qs : this.offset = Math.min(qs, this.offset + .02 * (Ms - this.sampledAt)), this.sampledAt = Ms
      }
      toLocal(ss) {
        var Ms;
        return ss + (null !== (Ms = this.offset) && void 0 !== Ms ? Ms : 0) + hd
      }
    }
    var ud = qs(41557);
    const Vd = 15 * Math.PI / 180,
      wd = Math.SQRT2,
      rd = [4, 2];

    function jd(ss, Ms) {
      const qs = [1 / 0, 1 / 0, 1 / 0],
        Ps = [-1 / 0, -1 / 0, -1 / 0];
      for (const vs of ss)
        for (let ss = 0; ss < 3; ss++) qs[ss] = Math.min(qs[ss], vs[ss]), Ps[ss] = Math.max(Ps[ss], vs[ss]);
      const as = (qs[0] + Ps[0]) / 2,
        Ys = (qs[1] + Ps[1]) / 2,
        bs = (qs[2] + Ps[2]) / 2;
      let gs = 0;
      for (const vs of ss) gs = Math.max(gs, Math.hypot(vs[0] - as, vs[1] - Ys, vs[2] - bs));
      return {
        x: as,
        y: Ys,
        z: bs,
        r: gs + Ms
      }
    }

    function md(ss, Ms, qs) {
      const Ps = Ms.x - ss.x,
        as = Ms.y - ss.y,
        Ys = Ms.z - ss.z,
        bs = Math.sqrt(Ps * Ps + as * as + Ys * Ys);
      if (bs <= Ms.r + 8) return 1;
      const gs = Ms.r / bs,
        vs = Math.sqrt(1 - gs * gs),
        Fs = vs < -ss.cosHalf,
        zs = (Ps * ss.dx + as * ss.dy + Ys * ss.dz) / bs;
      if (!Fs && zs < ss.cosHalf * vs - ss.sinHalf * gs) return 0;
      const Xs = qs * wd * ss.frameMs * ss.pxPerBlock / (bs - Ms.r);
      for (let ds = 0; ds < rd.length; ds++)
        if (Xs * rd[ds] <= 1) return rd[ds];
      return 1
    }

    function so(ss, Ms) {
      return {
        name: ss,
        at: Ms,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Mo = [0, 0, 0];

    function qo(ss, Ms, qs) {
      let [, Ps, as, Ys, bs, gs] = Ms;
      const vs = gq.f * (null !== bs && void 0 !== bs ? bs : 1),
        Fs = [];
      for (let os = 0; os < Ps.length; os += 3) Fs.push([Ps[os] + .5, Ps[os + 1] + .65, Ps[os + 2] + .5]);
      const zs = [];
      for (let os = 0; os < Fs.length - 1; os++) {
        const [ss, Ms] = [Fs[os], Fs[os + 1]];
        zs.push([(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2])
      }
      const Xs = Fs.slice(1, -1),
        ds = new Uint8Array(Xs.length);
      for (const os of null !== gs && void 0 !== gs ? gs : []) ds[os >> 1] |= 1 & os ? 2 : 1;
      return {
        island: ss,
        length: Xs.length,
        loop: Ys,
        cellsPerMs: vs,
        edges: zs,
        BJ: Xs,
        bounds: jd([...zs, ...Xs], .3),
        changed: !0,
        culled: !1,
        hide: ds,
        items: as.map((ss => {
          let [Ms, Ps] = ss;
          return so(Ms, (0, gq.D)(Ms, Ps, qs, vs).at)
        }))
      }
    }

    function Po(ss, Ms) {
      const {
        items: qs
      } = ss;
      if (0 === qs.length) return;
      const Ps = ss.length / ss.cellsPerMs,
        as = Math.floor((Ms - qs[0].at) / Ps) - 1;
      if (as > 0)
        for (const Ys of qs) Ys.at += as * Ps
    }

    function ao(ss, Ms) {
      const qs = Math.min(Math.floor(Ms), ss.length - 1),
        Ps = ss.hide[qs];
      return 0 !== Ps && 0 !== (Ps & (Ms - qs < .5 ? 1 : 2))
    }

    function Yo(ss, Ms) {
      const qs = Math.min(Math.floor(Ms), ss.length - 1),
        Ps = Ms - qs,
        as = Ps < .5,
        Ys = as ? ss.edges[qs] : ss.BJ[qs],
        bs = as ? ss.BJ[qs] : ss.edges[qs + 1],
        gs = as ? 2 * Ps : 2 * Ps - 1;
      Mo[0] = Ys[0] + (bs[0] - Ys[0]) * gs, Mo[1] = Ys[1] + (bs[1] - Ys[1]) * gs, Mo[2] = Ys[2] + (bs[2] - Ys[2]) * gs
    }
    const bo = Math.PI / 4;
    class go {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Nd, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
      onLines(ss) {
        const Ms = performance.now();
        this.clock.sample(ss.baf2BeltLinesAt, Ms), this.queue(ss.baf2BeltLinesAt, ss, 0, null, null, 0), this.applyDue(Ms)
      }
      onMoves(ss) {
        const Ms = performance.now(),
          qs = ss.baf2BeltMovesAt;
        this.clock.sample(qs, Ms);
        for (const [Ps, as, Ys, bs] of ss.baf2BeltMoveList) null === as ? this.queue(qs - Ys, null, Ps, null, null, null !== bs && void 0 !== bs ? bs : 0) : this.queue(qs - Ys, null, Ps, as, null !== bs && void 0 !== bs ? bs : null, 0);
        this.applyDue(Ms)
      }
      start(ss) {
        this.pool = new ud.c(ss, {
          scale: .3,
          yaw: bo
        }, 64), this.pG(), window.addEventListener("resize", this.pG)
      }
      onAfterRender(ss) {
        const {
          pool: Ms
        } = this;
        if (!Ms) return;
        const qs = performance.now(),
          Ps = qs - this.lastRenderAt;
        this.lastRenderAt = qs, Ps < 100 && (this.frameMs += .1 * (Ps - this.frameMs));
        const as = qs + this.frameMs;
        this.applyDue(as);
        const Ys = ss.cameraPosition,
          bs = Ms.follow(Ys);
        this.setView(ss, Ys);
        const gs = this.frame++;
        for (let vs = 0; vs < this.shown.length; vs++) {
          const ss = this.shown[vs],
            qs = md(this.view, ss.bounds, ss.cellsPerMs),
            Ps = ss.culled && 0 !== qs;
          if (ss.culled = 0 === qs, !bs && !ss.changed && !Ps && (0 === qs || (gs + vs) % qs !== 0)) continue;
          ss.changed = !1, ss.loop && (Po(ss, as), (0, gq.x)(ss.items, ss.length, as, ss.cellsPerMs));
          let Ys = ss.length;
          for (let gs = 0; gs < ss.items.length; gs++) {
            const qs = ss.items[gs],
              Ps = (0, gq.G)(qs.at, Ys, as, ss.cellsPerMs);
            if (Ys = Ps - gq.r, ao(ss, Ps)) {
              null === qs.kind || qs.hidden || (qs.kind.hide(qs.slot), qs.hidden = !0);
              continue
            }
            let vs = qs.kind;
            if (null === vs) {
              if (vs = Ms.kindOf(qs.name), null === vs) continue;
              qs.kind = vs, qs.slot = vs.take(), qs.hidden = !0, qs.drawn = NaN
            } else if (Ps === qs.drawn && !qs.hidden && !bs) continue;
            Yo(ss, Ps), vs.write(qs.slot, Mo[0], Mo[1], Mo[2]), qs.hidden = !1, qs.drawn = Ps
          }
        }
        Ms.commit()
      }
      dispose() {
        var ss;
        window.removeEventListener("resize", this.pG), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ss = this.pool) || void 0 === ss || ss.dispose(), this.pool = null
      }
      setView(ss, Ms) {
        const {
          cameraDir: qs,
          lastDir: Ps
        } = this, as = ss.cameraDirection;
        for (let zs = 0; zs < 3; zs++) Ps[zs] = qs[zs], qs[zs] = as[zs];
        const Ys = qs[0] * Ps[0] + qs[1] * Ps[1] + qs[2] * Ps[2],
          bs = Number.isNaN(Ys) ? 0 : Math.acos(Math.min(1, Math.max(-1, Ys))),
          {
            width: gs,
            height: vs
          } = this,
          Fs = ss.tanHalfFovX;
        ! function(ss, Ms, qs, Ps, as, Ys, bs) {
          let gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ss.x = Ms[0], ss.y = Ms[1], ss.z = Ms[2], ss.dx = qs[0], ss.dy = qs[1], ss.dz = qs[2];
          const vs = Math.min(Math.PI, Math.atan(Math.sqrt(Ps * Ps + as * as)) + Vd + gs);
          ss.cosHalf = Math.cos(vs), ss.sinHalf = Math.sin(vs), ss.pxPerBlock = Ys / (2 * as), ss.frameMs = bs
        }(this.view, Ms, qs, Fs, Fs * vs / gs, vs * window.devicePixelRatio, this.frameMs, bs)
      }
      queue(ss, Ms, qs, Ps, as, Ys) {
        const bs = Math.max(this.clock.toLocal(ss), this.lastPendingAt);
        this.lastPendingAt = bs, this.pending.push({
          at: bs,
          lines: Ms,
          line: qs,
          name: Ps,
          pos: as,
          idx: Ys
        })
      }
      applyDue(ss) {
        const {
          pending: Ms
        } = this;
        for (; this.pendingHead < Ms.length && Ms[this.pendingHead].at <= ss;) {
          const ss = Ms[this.pendingHead++];
          if (ss.lines) this.applyLines(ss.lines, ss.at), ss.lines = null;
          else {
            const Ms = this.lines.get(ss.line);
            Ms && this.applyMove(Ms, ss, ss.at)
          }
        }
        this.pendingHead === Ms.length ? (Ms.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Ms.length && (Ms.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ss, Ms) {
        this.clearIsland(ss.baf2BeltIsland);
        for (const qs of ss.baf2BeltLineList) this.lines.set(qs[0], qo(ss.baf2BeltIsland, qs, Ms));
        this.shown = [...this.lines.values()]
      }
      applyMove(ss, Ms, qs) {
        let {
          name: Ps,
          pos: as,
          idx: Ys
        } = Ms;
        ss.changed = !0, ss.loop && (Po(ss, qs), (0, gq.x)(ss.items, ss.length, qs, ss.cellsPerMs)), null !== Ps && null !== as ? (0, gq.A)(ss.items, ss.length, so(Ps, qs), as, qs, ss.cellsPerMs) : null !== Ps ? ss.items.push(so(Ps, qs)) : ss.items.length > Ys && this.release((0, gq.I)(ss.items, ss.length, qs, ss.cellsPerMs, Ys))
      }
      clearIsland(ss) {
        for (const [Ms, qs] of this.lines)
          if (qs.island === ss) {
            for (const ss of qs.items) this.release(ss);
            this.lines.delete(Ms)
          }
      }
      release(ss) {
        null !== ss.kind && (ss.kind.release(ss.slot), ss.kind = null, ss.slot = -1, ss.hidden = !0, ss.drawn = NaN)
      }
    }
    var vo = qs(39585),
      Fo = qs(41568);

    function zo(ss) {
      let {
        depth: Ms,
        store: qs,
        t: as
      } = ss;
      const Ys = function(ss) {
        const [Ms, qs] = (0, Ps.useState)(ss.lastPlayerY());
        return (0, HF.f)(Qa, qs), (0, Ps.useEffect)((() => {
          qs(ss.lastPlayerY())
        }), [ss]), Ms
      }(qs);
      if (null === Ys) return null;
      const [bs, gs] = Ms, vs = Ys > bs ? bs : null !== gs && Ys < gs ? gs : null, Fs = {
        y: aY(Ys),
        target: null === vs ? "" : aY(vs)
      };
      return (0, gY.jsx)("span", {
        className: Fa()("Baf2QuestDepth", {
          Reached: null === vs
        }),
        children: as(`${kF}${null===vs?"questDepthReached":"questDepth"}`, Fs)
      })
    }

    function Xo(ss) {
      let {
        also: Ms,
        view: qs,
        t: Ps
      } = ss;
      return (0, gY.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, gY.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, gY.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, gY.jsx)("strong", {
            children: Ps(`${kF}questAlsoDownHere`)
          }), (0, gY.jsx)("span", {
            className: "Baf2QuestChips",
            children: Ms.map((ss => {
              let [Ms, as, Ys, bs] = ss;
              return (0, gY.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Ps(`${kF}questAlsoItem`, {
                  item: LF(Ps, qs.itemNames[Ms], Ms),
                  have: String(as),
                  need: String(Ys)
                }),
                children: [(0, gY.jsx)(AF, {
                  item: Ms
                }), (0, gY.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${as}/${Ys}`
                }), null !== bs && (0, gY.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Ps(`${kF}questAlsoDepth`, {
                    y: aY(bs)
                  })
                })]
              }, Ms)
            }))
          })]
        })]
      })
    }
    var oo = qs(5226);

    function Bo(ss) {
      let {
        expanded: Ms,
        inventoryOpen: qs,
        children: as
      } = ss;
      const Ys = (0, Ps.useRef)(null);
      return (0, Ps.useEffect)((() => {
        const ss = Ys.current,
          Ms = null === ss || void 0 === ss ? void 0 : ss.closest(".RightElements"),
          Ps = null === ss || void 0 === ss ? void 0 : ss.firstElementChild;
        if (!ss || !Ms || !Ps) return;
        return (0, Fo.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Ms, Ps], (() => {
          const as = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === as.length) return;
          const Ys = Math.max(...as.map((ss => ss.getBoundingClientRect().bottom))),
            bs = Ms.getBoundingClientRect(),
            gs = qs ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (gs) {
            const Ms = parseFloat(getComputedStyle(Ps).marginLeft) + parseFloat(getComputedStyle(Ps).marginRight),
              qs = bs.right - gs.getBoundingClientRect().right - 8 - Ms;
            ss.style.setProperty("--baf2-quest-room", `${qs}px`), ss.classList.toggle("NoRoom", qs < 150)
          } else ss.style.removeProperty("--baf2-quest-room"), ss.classList.remove("NoRoom");
          const vs = Ys - bs.top + 8,
            Fs = function(ss, Ms, qs) {
              const Ps = Ms.getBoundingClientRect(),
                as = ss.getBoundingClientRect(),
                Ys = (0, oo.k)(as.left, as.right, Ps.top + qs);
              if (null !== Ys && Ys < Ps.bottom) return Ys - Ps.top;
              return Ps.height - (parseFloat(getComputedStyle(Ms).paddingBottom) || 0)
            }(ss, Ms, vs) - 8,
            zs = window.innerHeight / 2 - bs.top,
            {
              top: Xs,
              maxHeight: ds
            } = function(ss, Ms, qs, Ps, as) {
              const Ys = Math.min(qs, Math.max(0, Ms - ss)),
                bs = as ? ss : Math.max(ss, Math.min(Ps - Ys / 2, Ms - Ys));
              return {
                top: bs,
                maxHeight: Math.max(0, Ms - bs)
              }
            }(vs, Fs, function(ss) {
              const Ms = ss.firstElementChild,
                qs = Ms ? Ms.scrollHeight - Ms.clientHeight : 0;
              return ss.getBoundingClientRect().height + Math.max(0, qs)
            }(Ps), zs, (0, bY.d)());
          ss.style.top = `${Xs}px`, ss.style.maxHeight = `${ds}px`
        }))
      }), [qs]), (0, gY.jsx)("div", {
        ref: Ys,
        className: Fa()("Baf2QuestHud", {
          Expanded: Ms
        }),
        children: as
      })
    }

    function Oo(ss) {
      let {
        amount: Ms,
        t: qs
      } = ss;
      return (0, gY.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, gY.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, gY.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: qs(`${kF}questStepsDone`, {
            amount: String(Ms)
          })
        })]
      })
    }

    function Jo(ss) {
      let {
        pulse: Ms
      } = ss;
      return 0 === Ms ? null : (0, gY.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Ms)
    }

    function io(ss) {
      var Ms;
      let {
        store: qs
      } = ss;
      const as = (0, HF.i)(Ua, qs.get()),
        [Ys, bs] = (0, Ps.useState)(!1),
        {
          t: gs
        } = (0, oa.H)(),
        vs = (0, bY.g)(),
        {
          openInGameMenuName: Fs,
          openEverythingMenuName: zs
        } = (0, ba.p)(["openInGameMenuName", "openEverythingMenuName"]),
        Xs = "inventory" === Fs && null === zs,
        ds = null !== Fs && !Xs || null !== zs;
      if (! function(ss) {
          return null !== ss.name || null !== ss.side
        }(as) || ds || "off" === as.tutorial) return null;
      const os = Ha(as.rows),
        Bs = os.filter((ss => ss.done)).length,
        Os = function(ss, Ms) {
          const qs = Ia(ss);
          let Ps = 0;
          return ss.filter(((ss, as) => !!ss.justFinished || !(ss.done || as < qs || Ps > Ms) && (Ps++, !0)))
        }(as.rows, vs ? 0 : 2),
        is = vs ? Os : function(ss, Ms) {
          const qs = Ms.filter((ss => !ss.justFinished));
          if (qs.length < 2) return [...Ms];
          const Ps = ss.indexOf(qs[0]),
            as = ss.indexOf(qs[qs.length - 1]),
            Ys = new Set(Ha(ss));
          return ss.filter(((ss, qs) => Ms.includes(ss) || ss.done && Ys.has(ss) && qs > Ps && qs < as))
        }(as.rows, Os),
        Ds = Ys ? as.rows : is,
        ts = Ys || vs ? [] : function(ss, Ms) {
          const qs = new Array(Ms.length + 1).fill(0),
            Ps = new Set(Ha(ss));
          let as = 0;
          for (const Ys of ss) as < Ms.length && Ys === Ms[as] ? as++ : Ys.done && Ps.has(Ys) && qs[as]++;
          return qs
        }(as.rows, is),
        Gs = Ys || is.length < as.rows.length || null !== as.reward,
        Zs = pa(as),
        Us = Zs ? gs(`${kF}questLineComplete`) : as.tier ? yF(gs, as.tier) : gs(`${kF}currentQuest`),
        Qs = function(ss) {
          var Ms, qs;
          if (pa(ss)) return null;
          const Ps = null === (Ms = ss.chapters) || void 0 === Ms ? void 0 : Ms.find((Ms => {
            let [qs] = Ms;
            return qs === ss.tier
          }));
          if (!Ps) return null;
          const as = Ps[1].filter((ss => !ss[4]));
          if (0 === as.length) return null;
          const Ys = null === (qs = ss.name) || void 0 === qs ? void 0 : qs[0],
            bs = ss => as.findIndex((Ms => Ms[0] === Ys && (!ss || !Ms[3]))),
            gs = bs(!0),
            vs = gs >= 0 ? gs : bs(!1);
          if (vs >= 0) return [vs + 1, as.length];
          const Fs = as.filter((ss => ss[3])).length;
          return [Math.min(Fs + 1, as.length), as.length]
        }(as);
      return (0, gY.jsx)(vo.g, {
        placement: "topRight",
        children: (0, gY.jsx)(Bo, {
          expanded: Ys,
          inventoryOpen: Xs,
          children: (0, gY.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: xF,
            children: [null !== as.name && (0, gY.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, gY.jsx)(Jo, {
                pulse: as.pulse
              }), (0, gY.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, gY.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Us, Qs && (0, gY.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": gs(`${kF}questPlaceLabel`, {
                      n: String(Qs[0]),
                      total: String(Qs[1])
                    }),
                    children: gs(`${kF}questPlace`, {
                      n: String(Qs[0]),
                      total: String(Qs[1])
                    })
                  }), as.tier && as.core && !Zs && (0, gY.jsx)(CF, {
                    core: as.core,
                    t: gs
                  })]
                })
              }), (0, gY.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gs(`${kF}${as.name[0]}`, TF(as.name[1]))
              }), (os.length > 1 || Gs) && (0, gY.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [os.length > 1 && (0, gY.jsx)(eF, {
                  rows: os,
                  t: gs
                }), Gs && (0, gY.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Ys,
                  onClick: () => {
                    bs(!Ys)
                  },
                  children: [(0, gY.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: gs(`${kF}questStepsToggle`, {
                      done: String(Bs),
                      total: String(os.length)
                    })
                  }), (0, gY.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Ys ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, gY.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Ds.map(((ss, Ms) => {
                  var Ys;
                  const bs = ss.current && as.depth;
                  return (0, gY.jsxs)(Ps.Fragment, {
                    children: [(null !== (Ys = ts[Ms]) && void 0 !== Ys ? Ys : 0) > 0 && (0, gY.jsx)(Oo, {
                      amount: ts[Ms],
                      t: gs
                    }), (0, gY.jsx)(hF, {
                      row: ss,
                      view: as,
                      t: gs,
                      extra: bs && (0, gY.jsx)(zo, {
                        depth: bs,
                        store: qs,
                        t: gs
                      })
                    })]
                  }, ss.id)
                })), (null !== (Ms = ts[Ds.length]) && void 0 !== Ms ? Ms : 0) > 0 && (0, gY.jsx)(Oo, {
                  amount: ts[Ds.length],
                  t: gs
                }), as.also.length > 0 && (0, gY.jsx)(Xo, {
                  also: as.also,
                  view: as,
                  t: gs
                })]
              }), Ys && as.reward && (0, gY.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [gs(`${kF}questReward`), (0, gY.jsx)(AF, {
                  item: as.reward
                }), LF(gs, as.itemNames[as.reward], as.reward)]
              })]
            }), as.side && (0, gY.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [ca(as, Date.now()) && (0, gY.jsx)(Jo, {
                pulse: as.sideCameUpAt
              }), (0, gY.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: gs(`${kF}questSide`)
              }), (0, gY.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: gs(`${kF}${as.side.name[0]}`, TF(as.side.name[1]))
              }), (0, gY.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, gY.jsx)(hF, {
                  row: as.side.row,
                  view: as,
                  t: gs
                })
              })]
            })]
          })
        })
      })
    }
    const Do = "baf2ToastView";
    class to {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ss, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ss,
          holdMs: Ms
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ss = this.dropCovered();
          ss && this.show(ss.message, ss.holdMs)
        }), 250));
        const qs = this.dropCovered();
        null !== qs && (qs.holdMs > 0 || "baf2ToastCelebrate" === qs.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ss.baf2ToastStyle && this.show(qs.message, qs.holdMs);
        const Ps = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ss.baf2ToastStyle && Ps > 0) return this.pending = {
          message: ss,
          holdMs: Ms
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ss = this.pending;
          this.pending = null, ss && this.present(ss.message, ss.holdMs)
        }), Ps));
        this.present(ss, Ms)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ss, Ms) {
        this.clearTimers(), this.pending = null;
        const qs = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ss.baf2ToastText,
          style: ss.baf2ToastStyle,
          swapped: qs,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ss.baf2ToastStyle ? 1500 : Ms), this.ez();
        const Ps = Math.min(8e3, Math.max(1e3, ss.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Ps)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.ez(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ez()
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
      ez() {
        ta.l.ez(Do, this.view, !0)
      }
    }
    var Go = qs(74);
    const Zo = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Uo(ss) {
      let {
        store: Ms
      } = ss;
      const qs = (0, HF.i)(Do, Ms.get()),
        {
          openInGameMenuName: Ps,
          openEverythingMenuName: as
        } = (0, ba.p)(["openInGameMenuName", "openEverythingMenuName"]),
        Ys = qs && (0, gY.jsxs)("div", {
          className: Fa()("Baf2Toast", Zo[qs.style], {
            Swapped: qs.swapped,
            Leaving: qs.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === qs.style && (0, gY.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, gY.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, gY.jsx)(Ja.c, {
              text: qs.text
            })
          })]
        }, qs.id);
      return null !== Ps && null === as ? (0, Go.createPortal)((0, gY.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Ys
      }), document.body) : (0, gY.jsx)(vo.g, {
        children: Ys
      })
    }
    const Qo = "baf2AreaView";
    class Wo {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.fb = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.fb = null
      }
      arrive(ss, Ms) {
        Ms && function(ss) {
          return "home" === ss.baf2AreaPlace && void 0 !== ss.baf2AreaNameText
        }(ss) ? this.fb = ss : this.show(ss)
      }
      release() {
        const ss = this.fb;
        null !== ss && this.show(ss)
      }
      show(ss) {
        this.clearTimer(), this.fb = null;
        const Ms = void 0 === ss.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ss,
          ms: Ms
        }, this.ez(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.ez()
        }), Ms)
      }
      dispose() {
        this.clearTimer(), this.fb = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      ez() {
        ta.l.ez(Qo, this.view, !0)
      }
    }

    function Eo(ss) {
      var Ms;
      let {
        store: qs
      } = ss;
      const {
        t: Ps
      } = (0, oa.H)(), as = (0, HF.i)(Qo, qs.get());
      if (!as) return null;
      const {
        area: Ys
      } = as, bs = Ys.baf2AreaResetMinutes;
      return (0, gY.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Ys.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${as.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, gY.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Ys.baf2AreaHeading && (0, gY.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Ps(Ys.baf2AreaHeading)
        }), (0, gY.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Ms = Ys.baf2AreaNameText) && void 0 !== Ms ? Ms : Ps(Ys.baf2AreaName)
        }), Ys.baf2AreaNote && (0, gY.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Ps(Ys.baf2AreaNote)
        }), void 0 !== bs && (0, gY.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Ps("buildAFactory2Game:areaWildsReset", {
            time: YY(Ps, 60 * bs)
          })
        })]
      }, as.id)
    }
    const co = "baf2GearGauge";
    class So {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      CJ(ss) {
        var Ms;
        if (this.clearLinger(), null === ss.gearPowerKind) return void this.set(null);
        const qs = "jetpack" === ss.gearPowerKind && (Ps = ss.gearChargeState, as = ss.gearCharge, "flying" === Ps || "charging" === Ps || "outOfCharge" === Ps || "ceiling" === Ps || "offPlot" === Ps || "noPower" === Ps && as <= 0);
        var Ps, as;
        const Ys = !0 === (null === (Ms = this.view) || void 0 === Ms ? void 0 : Ms.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          bs = qs || "jetpack" === ss.gearPowerKind && Ys;
        this.set({
          gauge: ss,
          jetShown: bs
        }), bs && !qs && (this.lingerTimer = setTimeout((() => {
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
        this.view = ss, ta.l.ez(co, ss, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const po = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Ho(ss) {
      let {
        store: Ms
      } = ss;
      const qs = (0, HF.i)(co, Ms.get());
      return qs ? "jetpack" === qs.gauge.gearPowerKind ? (0, gY.jsx)(Ko, {
        view: qs
      }) : (0, gY.jsx)(no, {
        gauge: qs.gauge
      }) : null
    }

    function Ko(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), {
        gauge: Ps
      } = Ms, as = Ps.gearChargeMax > 0 ? Math.max(0, Math.min(1, Ps.gearCharge / Ps.gearChargeMax)) : 0, Ys = po[Ps.gearChargeState], bs = Ys ? qs(Ys) : null;
      return (0, gY.jsxs)("div", {
        className: Fa()("Baf2JetArc", {
          Shown: Ms.jetShown,
          Low: as < .2,
          Warm: as >= .2 && as < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - as)
        },
        "aria-hidden": !Ms.jetShown,
        children: [(0, gY.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, gY.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Io,
            pathLength: 100
          }), (0, gY.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Io,
            pathLength: 100
          })]
        }), (0, gY.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * as), "%"]
        }), bs && (0, gY.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: bs
        })]
      })
    }

    function no(ss) {
      let {
        gauge: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), Ps = function(ss, Ms) {
        switch (Ms.gearPowerKind) {
          case "skyPack":
            return ss("buildAFactory2Game:gearSkyPack", {
              charge: Ms.gearCharge,
              max: Ms.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ss("buildAFactory2Game:gearIslandDraw", {
              power: bM(Ms.gearIslandPower),
              cost: bM(Ms.gearCostPerUse)
            });
          case "barrier":
            return ss("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Ms.gearCharge),
              max: Ms.gearChargeMax,
              power: bM(Ms.gearIslandPower)
            });
          default:
            return null
        }
      }(qs, Ms);
      return null === Ps ? null : (0, gY.jsx)(vo.g, {
        children: (0, gY.jsx)("div", {
          className: Fa()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Ms.gearChargeState || "outOfCharge" === Ms.gearChargeState
          }),
          role: "status",
          children: Ps
        })
      })
    }
    const Io = (() => {
      const ss = ss => {
        const Ms = ss * Math.PI / 180;
        return `${(40*Math.cos(Ms)).toFixed(2)} ${(40*Math.sin(Ms)).toFixed(2)}`
      };
      return `M ${ss(160)} A 40 40 0 1 1 ${ss(380)}`
    })();
    class ko {
      constructor(ss) {
        this.onElement = ss, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      CJ(ss) {
        let Ms = ss.baf2LabelsReset || ss.baf2LabelsIsland !== this.island;
        Ms && (this.labels.clear(), this.island = ss.baf2LabelsIsland);
        for (const [qs, Ps, as, Ys, bs] of ss.baf2LabelsList) {
          const ss = `${qs},${Ps},${as}`,
            gs = this.labels.get(ss);
          null === Ys ? Ms = this.labels.delete(ss) || Ms : gs && gs.item === Ys && (gs.count === bs || gs.count >= 0 && bs >= 0) ? gs.count !== bs && (gs.count = bs, this.writeCount(ss, bs)) : (this.labels.set(ss, {
            key: ss,
            pos: [qs, Ps, as],
            item: Ys,
            count: bs
          }), this.writeCount(ss, bs), Ms = !0)
        }
        if (this.changes++, Ms) {
          this.snapshot = [...this.labels.values()];
          for (const ss of this.listeners) ss()
        }
      }
      bindCount(ss) {
        const Ms = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ss}`;
        let qs = this.countRefs.get(Ms);
        return qs || (qs = qs => {
          var Ps, as;
          qs ? (this.countElements.set(Ms, qs), this.writeCount(ss, null !== (Ps = null === (as = this.labels.get(ss)) || void 0 === as ? void 0 : as.count) && void 0 !== Ps ? Ps : -1)) : (this.countElements.delete(Ms), this.countRefs.delete(Ms))
        }, this.countRefs.set(Ms, qs)), qs
      }
      setCountWords(ss) {
        this.countWords = ss;
        for (const [Ms, qs] of this.labels) this.writePart(`words|${Ms}`, ss(qs.count), qs.count)
      }
      writeCount(ss, Ms) {
        this.writePart(`bare|${ss}`, PY(Ms), Ms), this.countElements.has(`words|${ss}`) && this.writePart(`words|${ss}`, this.countWords(Ms), Ms)
      }
      writePart(ss, Ms, qs) {
        const Ps = this.countElements.get(ss);
        if (!Ps || qs < 0) return;
        const as = Ps.firstChild;
        as && 3 === as.nodeType && !as.nextSibling ? as.nodeValue !== Ms && (as.nodeValue = Ms) : Ps.textContent !== Ms && (Ps.textContent = Ms)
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
        let Ms = this.refs.get(ss);
        return Ms || (Ms = Ms => {
          const qs = this.elements.get(ss);
          var Ps, as;
          qs && (null === (Ps = this.onElement) || void 0 === Ps || Ps.call(this, qs, !1));
          Ms ? (this.elements.set(ss, Ms), null === (as = this.onElement) || void 0 === as || as.call(this, Ms, !0)) : (this.elements.delete(ss), this.refs.delete(ss))
        }, this.refs.set(ss, Ms)), Ms
      }
      onAfterRender(ss, Ms, qs, Ps) {
        for (const as of this.snapshot) {
          const Ys = this.elements.get(as.key);
          if (!Ys) continue;
          if (Ps(as.key)) {
            (0, kd.g)(Ys, !0);
            continue
          }
          const bs = (0, fd.d)(Ys, ss, Ms, as.pos, 1.1, 24);
          bs && qs.add(bs, Ys, 0, !1)
        }
      }
    }
    const xo = (0, Ps.memo)((function(ss) {
        let {
          item: Ms
        } = ss;
        return (0, gY.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, gY.jsx)(Oa.b, {
            itemName: Ms,
            amount: 0
          })
        })
      })),
      Lo = (0, Ps.memo)((function(ss) {
        let {
          label: Ms,
          bindRef: qs,
          countRef: Ps,
          wordsRef: as
        } = ss;
        return (0, gY.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: qs,
          hidden: !0,
          children: [(0, gY.jsx)(xo, {
            item: Ms.item
          }), Ms.count >= 0 && (0, gY.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, gY.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: as
            }), (0, gY.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Ps
            })]
          })]
        })
      })),
      To = (0, Ps.memo)((function(ss) {
        let {
          store: Ms
        } = ss;
        const {
          t: qs
        } = (0, oa.H)(), [as, Ys] = (0, Ps.useState)((() => Ms.list()));
        return (0, Ps.useEffect)((() => (Ys(Ms.list()), Ms.subscribe((() => {
          Ys(Ms.list())
        })))), [Ms]), (0, Ps.useEffect)((() => {
          Ms.setCountWords((ss => qs("buildAFactory2Game:labelSiloCount", {
            count: PY(ss)
          })))
        }), [Ms, qs]), (0, gY.jsx)("div", {
          className: "Baf2IslandLabels",
          children: as.map((ss => -2 === ss.count ? null : (0, gY.jsx)(Lo, {
            label: ss,
            bindRef: Ms.bind(ss.key),
            countRef: Ms.bindCount(ss.key),
            wordsRef: Ms.bindCount(ss.key, "words")
          }, ss.key)))
        })
      })),
      Ao = {
        read: () => !0,
        write: () => {}
      };

    function fo(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }

    function Ro(ss) {
      let [Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds] = ss;
      const os = void 0 === Xs || void 0 === ds ? function(ss) {
        return [Math.floor((ss - 1) / 2), 0]
      }(Ys) : [Xs, ds];
      return {
        kind: 0 === vs ? "reactor" : "battery",
        box: kq([Ms, qs, Ps], as, Ys, bs, gs, os),
        formed: 1 === Fs,
        level: zs
      }
    }
    class yo {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ao;
        this.guideSetting = ss, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ss.read()
      }
      CJ(ss) {
        var Ms;
        const qs = new Map;
        for (const Ps of ss.baf2RxPlanList) {
          const ss = Ro(Ps);
          qs.set(fo(ss.box.ctrl), ss)
        }
        this.plans = qs, this.layouts = new Map((null !== (Ms = ss.baf2RxLayouts) && void 0 !== Ms ? Ms : []).map((ss => {
          let [Ms, qs, Ps, as] = ss;
          return [fo([Ms, qs, Ps]), as]
        }))), this.predicted.clear(), ss.baf2RxFormedAt && (this.formed = {
          ctrl: ss.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Ps of [...this.startersOff]) {
          const ss = qs.get(Ps);
          ss && !ss.formed || this.startersOff.delete(Ps)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ss => this.planByKey(ss)))
      }
      planAt(ss) {
        return this.planByKey(fo(ss))
      }
      predictSize(ss, Ms) {
        this.predicted.set(fo(ss), Ms), this.changed()
      }
      unpredict(ss) {
        this.predicted.delete(fo(ss)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ss) {
        var Ms;
        const qs = fo(ss);
        return this.predicted.has(qs) ? null : null !== (Ms = this.layouts.get(qs)) && void 0 !== Ms ? Ms : null
      }
      showsStarter(ss) {
        return !this.startersOff.has(fo(ss))
      }
      setStarter(ss, Ms) {
        const qs = fo(ss);
        Ms ? this.startersOff.delete(qs) : this.startersOff.add(qs), this.changed()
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
        const Ms = this.plans.get(ss);
        if (!Ms) return null;
        const qs = this.predicted.get(ss);
        return qs ? {
          ...Ms,
          box: Lq(Ms.box, Ms.kind, qs[0], qs[1], qs[2])
        } : Ms
      }
      changed() {
        this.version++;
        for (const ss of this.listeners) ss()
      }
    }
    var Co = qs(902),
      eo = qs(41571);

    function ho(ss, Ms) {
      const qs = ss.w - 2,
        Ps = ss.d - 2;
      return 1 === function(ss, Ms, qs, Ps) {
        const [as, Ys, bs] = ss;
        if (Number(as <= 2) + Number(Ys <= 2) + Number(bs <= 2) >= 2) return function(ss, Ms, qs) {
          return (ss + Ms + qs) % 2 === 0 ? 1 : 3
        }(Ms, qs, Ps);
        const [gs, vs] = as >= Ys && as >= bs ? [qs, Ps] : Ys >= bs ? [Ms, Ps] : [Ms, qs];
        return gs % 2 === 0 && vs % 2 === 0 ? 1 : 3
      }([qs, ss.h - 2, Ps], Ms % qs, Math.floor(Ms / (qs * Ps)), Math.floor(Ms / qs) % Ps) ? "rod" : "channel"
    }

    function No(ss, Ms, qs) {
      if ("reactor" !== ss.kind || ss.formed || !Ms) return !1;
      const Ps = Aq(ss.box);
      for (let as = 0; as < Ps; as++) {
        const ss = qs(as);
        if (null !== ss && Zq(ss)) return !1
      }
      return !0
    }

    function uo(ss, Ms, qs, Ps, as) {
      var Ys;
      let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const gs = hq(ss.box, Ms),
        vs = wq(ss.kind, gs, qs);
      if ("wrong" === vs || "blocked" === vs) return "wrong";
      if (!as) return null;
      if ("inside" === gs && "reactor" === ss.kind && "Air" === Uq(qs)) {
        if (null !== bs) {
          var Fs;
          const qs = SX[pX(bs, Nq(ss.box, Ms))];
          return qs && null !== (Fs = qv(qs)) && void 0 !== Fs ? Fs : null
        }
        if (Ps) return ho(ss.box, Nq(ss.box, Ms))
      }
      if ("missing" !== vs) return null;
      const zs = rq(ss.kind, gs);
      return null === zs ? null : null !== (Ys = qv(zs)) && void 0 !== Ys ? Ys : null
    }
    const Vo = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function wo(ss, Ms, qs) {
      const Ps = qs => {
        const Ps = Ms(Cq(ss.box, qs));
        return null !== Ps && function(ss, Ms) {
          return "reactor" !== ss.kind || Ms !== Rq(ss.box) && "inside" !== hq(ss.box, Ms)
        }(ss, qs) && "ok" !== wq(ss.kind, hq(ss.box, qs), Ps)
      };
      if (qs) {
        const Ys = eq(ss.box, [Math.floor(qs[0]), Math.floor(qs[1]), Math.floor(qs[2])]);
        if (Ys >= 0 && (Ps(Ys) || (as = Ys, "reactor" === ss.kind && "inside" === hq(ss.box, as) && "Air" === Ms(Cq(ss.box, as))))) return Ys
      }
      var as;
      const Ys = Aq(ss.box);
      for (let bs = 0; bs < Ys; bs++)
        if (Ps(bs)) return bs;
      return -1
    }

    function ro(ss, Ms) {
      return Math.floor(Ms / (ss.w * ss.d))
    }

    function jo(ss, Ms, qs) {
      return qs >= 0 && ro(ss, Ms) > ro(ss, qs)
    }

    function mo(ss, Ms) {
      return Ms >= 0 && ss.h >= 3 && ro(ss, Ms) === ss.h - 1
    }

    function sB(ss) {
      const Ms = Uq(ss);
      return Ms === zq || "Collider" === Ms || "Laser" === Ms || Ms.startsWith("_Collider ")
    }

    function MB(ss, Ms, qs, Ps) {
      if (Ps(ss)) return null;
      if (!Vo.every((Ms => {
          let [Ps, as, Ys] = Ms;
          const bs = qs([ss[0] + Ps, ss[1] + as, ss[2] + Ys]);
          return null !== bs && !Hq("reactor", bs) && "reactor" !== Qq(bs)
        }))) return null;
      const as = Kq("reactor").min,
        Ys = kq([ss[0], ss[1], ss[2]], function(ss, Ms) {
          const qs = Ms[0] - (ss[0] + .5),
            Ps = Ms[2] - (ss[2] + .5);
          return Math.abs(qs) >= Math.abs(Ps) ? qs >= 0 ? 2 : 4 : Ps >= 0 ? 1 : 3
        }(ss, Ms), as, as, as, xq("reactor", as)),
        bs = Rq(Ys);
      let gs = !0;
      for (let vs = 0; vs < Aq(Ys) && gs; vs++) {
        if (vs === bs) continue;
        const ss = Cq(Ys, vs),
          Ms = qs(ss);
        gs = !Ps(ss) && (null === Ms || !sB(Ms))
      }
      return {
        box: Ys,
        fits: gs
      }
    }
    const qB = Mv,
      PB = "baf2Goal",
      aB = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      YB = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      bB = .4;

    function gB(ss, Ms) {
      let [qs, Ps, as] = ss;
      const Ys = (0, eo.q)([qs - .02, Ps - .02, as - .02], [qs + 1.02, Ps + 1.02, as + 1.02], .07);
      return Ms && (Ys.push([
        [qs + .5, Ps + 1 + .7, as + .5],
        [.08, 1.4, .08]
      ]), Ys.push([
        [qs + .5, Ps + 1 + 1.4 + .2, as + .5],
        [bB, bB, bB]
      ])), Ys
    }

    function vB(ss, Ms) {
      let [qs, Ps, as] = Ms;
      return ss.isBlockInLoadedChunk(qs, Ps, as) ? ss.blockIdToBlockName(ss.getBlockId(qs, Ps, as)) : null
    }
    let FB = null;
    const zB = new Set;
    let XB = null;

    function dB(ss) {
      FB = ss;
      for (const Ms of zB) Ms(ss)
    }
    class oB {
      constructor(ss) {
        var Ms;
        this.plans = ss, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Ms = ss => {
          var Ms, qs;
          this.setGoal(null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.goal) && void 0 !== Ms ? Ms : null, null !== (qs = null === ss || void 0 === ss ? void 0 : ss.startsBattery) && void 0 !== qs && qs)
        }, XB ??= [ta.l.subscribe("setDirectionArrow", (ss => {
          let {
            id: Ms,
            position: qs,
            text: Ps
          } = ss;
          Ms === PB && dB({
            goal: [Math.floor(qs[0]), Math.floor(qs[1]), Math.floor(qs[2])],
            startsBattery: JSON.stringify(null !== Ps && void 0 !== Ps ? Ps : null).includes("arrowStartBattery")
          })
        })), ta.l.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Ms
          } = ss;
          null !== Ms && Ms !== PB || dB(null)
        }))], zB.add(Ms), Ms(FB), () => {
          zB.delete(Ms)
        })
      }
      onAfterRender(ss, Ms) {
        const qs = performance.now();
        if (this.cues.length > 0) {
          const Ms = .55 + .45 * Math.sin(qs / 1100 * Math.PI * 2);
          for (const qs of this.cues) ss.setGameMesh(qs, {
            visibility: Ms
          })
        }
        if (qs - this.lastCheckMs < 150) return;
        this.lastCheckMs = qs;
        const Ps = this.plans.all().filter((ss => {
            const [qs, Ps, as] = ss.box.ctrl;
            return (!ss.formed || null !== this.plans.layoutOf(ss.box.ctrl)) && (qs - Ms[0]) ** 2 + (Ps - Ms[1]) ** 2 + (as - Ms[2]) ** 2 <= 2304
          })),
          as = function(ss, Ms) {
            const qs = Co.f.bX,
              Ps = new Map;
            for (const Ys of Ms) {
              const Ms = Cq(Ys.box, 0),
                bs = Cq(Ys.box, Aq(Ys.box) - 1),
                gs = [Math.min(Ms[0], bs[0]), Math.min(Ms[1], bs[1]), Math.min(Ms[2], bs[2])].map((ss => Math.floor(ss / qs))),
                vs = [Math.max(Ms[0], bs[0]), Math.max(Ms[1], bs[1]), Math.max(Ms[2], bs[2])].map((ss => Math.floor(ss / qs)));
              for (let qs = gs[0]; qs <= vs[0]; qs++)
                for (let Ms = gs[1]; Ms <= vs[1]; Ms++)
                  for (let Ys = gs[2]; Ys <= vs[2]; Ys++) {
                    var as;
                    Ps.set(`${qs},${Ms},${Ys}`, null !== (as = ss.getChunkVersion(qs, Ms, Ys)) && void 0 !== as ? as : -1)
                  }
            }
            return Ps
          }(ss, Ps);
        this.plans.getVersion() === this.storeVersion && (function(ss, Ms) {
          if (ss.size !== Ms.size) return !1;
          for (const [qs, Ps] of ss)
            if (Ms.get(qs) !== Ps) return !1;
          return !0
        }(as, this.chunkVersions) || qs - this.lastRescanMs < 600) || (this.lastRescanMs = qs, this.storeVersion = this.plans.getVersion(), this.chunkVersions = as, this.redraw(ss, Ps))
      }
      dispose(ss) {
        this.unwatch(), FB = null, this.clearMeshes(ss), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ss, Ms) {
        var qs;
        (null === ss || void 0 === ss ? void 0 : ss.join()) === (null === (qs = this.goal) || void 0 === qs ? void 0 : qs.join()) && Ms === this.startsBattery || (this.goal = ss, this.startsBattery = Ms, this.storeVersion = -1)
      }
      redraw(ss, Ms) {
        const qs = Ms => vB(ss, Ms),
          Ps = new Map,
          as = [],
          Ys = this.plans.guideOn();
        for (const Fs of Ms) {
          const ss = Ys && No(Fs, this.plans.showsStarter(Fs.box.ctrl), (ss => qs(Cq(Fs.box, ss)))),
            Ms = "reactor" === Fs.kind ? this.plans.layoutOf(Fs.box.ctrl) : null,
            bs = Ys && !Fs.formed ? wo(Fs, qs, this.goal) : -1;
          bs >= 0 && as.push([Cq(Fs.box, bs), mo(Fs.box, bs)]);
          const gs = Aq(Fs.box);
          for (let as = 0; as < gs; as++) {
            const gs = Cq(Fs.box, as),
              vs = qs(gs),
              zs = null === vs ? null : uo(Fs, as, vs, ss, Ys, Ms);
            if (null !== zs) {
              const ss = "wrong" !== zs && jo(Fs.box, as, bs),
                Ms = ss ? `${zs}Dim` : zs;
              let qs = Ps.get(Ms);
              qs || (qs = {
                draw: {
                  ghost: zs,
                  dim: ss
                },
                list: []
              }, Ps.set(Ms, qs)), qs.list.push(gs)
            }
          }
        }
        if (Ys && this.startsBattery && this.goal) {
          const [ss, Ms, as] = this.goal, Ys = [];
          for (const [Ps, bs, gs] of aB) {
            const vs = [ss + Ps, Ms + bs, as + gs];
            "Air" === qs(vs) && Ys.push(vs)
          }
          if (Ys.length > 0) {
            var bs;
            const ss = null !== (bs = Ps.get("cell")) && void 0 !== bs ? bs : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ss.list.push(...Ys), Ps.set("cell", ss)
          }
        }
        const gs = [...Ps.keys()].sort(),
          vs = [...gs.map((ss => `${ss}:${Ps.get(ss).list.join(";")}`)), `cue:${as.join(";")}`].join("|");
        if (vs !== this.shownKey) {
          this.shownKey = vs, this.clearMeshes(ss);
          for (const Ms of gs) {
            const {
              draw: qs,
              list: as
            } = Ps.get(Ms);
            this.meshes.push(this.build(ss, qs, as))
          }
          for (const [Ms, qs] of as) this.cues.push((0, eo.l)(ss, gB(Ms, qs), YB))
        }
      }
      build(ss, Ms, qs) {
        let {
          ghost: Ps,
          dim: as
        } = Ms;
        const {
          size: Ys,
          colour: bs,
          alpha: gs
        } = qB[Ps], vs = qs[0], Fs = [], zs = [];
        for (const [Xs, ds, os] of qs)(0, eo.i)(Fs, zs, [Xs - vs[0] + .5, ds - vs[1] + .5, os - vs[2] + .5], [Ys, Ys, Ys]);
        return ss.createGameMesh({
          positions: Fs,
          indices: zs
        }, {
          rgb: bs,
          alpha: gs * (as ? .3 : 1)
        }, vs)
      }
      clearMeshes(ss) {
        for (const Ms of [...this.meshes, ...this.cues]) ss.disposeGameMesh(Ms);
        this.meshes = [], this.cues = []
      }
    }
    const BB = [.56, .83, 1],
      OB = [1, .3, .25];
    class JB {
      constructor(ss) {
        this.plans = ss, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Ms, qs) {
        var Ps;
        const as = performance.now();
        if (as - this.lastCheckMs < 150) return;
        this.lastCheckMs = as;
        const Ys = Ms => vB(ss, Ms),
          bs = null === (Ps = ss.DYs(Ms)) || void 0 === Ps ? void 0 : Ps.name,
          gs = bs && "Reactor Frame" === Uq(bs) ? ss.getTargetedBlock() : null,
          vs = gs ? [gs.tJ[0], gs.tJ[1], gs.tJ[2]] : null,
          Fs = null !== vs && "Air" === Ys(vs) && vs.every(((ss, Ms) => Math.abs(ss + .5 - qs[Ms]) <= 8)) ? MB(vs, qs, Ys, (ss => this.inPlan(ss))) : null,
          zs = Fs ? `${Fs.box.ctrl.join()}|${Fs.box.rot}|${Fs.fits}` : "";
        zs !== this.shownKey && this.show(ss, zs, Fs)
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      inPlan(ss) {
        return this.plans.all().some((Ms => eq(Ms.box, ss) >= 0))
      }
      show(ss, Ms, qs) {
        if (this.clear(ss), this.shownKey = Ms, !qs) return;
        const {
          box: Ps,
          fits: as
        } = qs, Ys = as ? BB : OB, {
          lo: bs,
          hi: gs
        } = vv(Ps);
        this.meshes.push((0, eo.l)(ss, (0, eo.q)(bs, gs, .05), {
          rgb: Ys,
          alpha: 1
        }));
        const vs = [],
          Fs = Cq(Ps, 0)[1];
        for (let zs = 0; zs < Ps.w * Ps.d; zs++) {
          const [ss, , Ms] = Cq(Ps, zs);
          vs.push([
            [ss + .5, Fs + .02 + .01, Ms + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, eo.l)(ss, vs, {
          rgb: Ys,
          alpha: .25
        }))
      }
      clear(ss) {
        for (const Ms of this.meshes) ss.disposeGameMesh(Ms);
        this.meshes = []
      }
    }
    const iB = "buildAFactory2Game:";

    function DB(ss, Ms, qs) {
      const Ps = ss => {
          const [qs, Ps, as] = ss.box.ctrl;
          return qs === Ms[0] && Ps === Ms[1] && as === Ms[2]
        },
        as = ss.find((ss => Ps(ss) || eq(ss.box, Ms) >= 0));
      if (!as) return null;
      const Ys = function(ss, Ms, qs) {
        const {
          w: Ps,
          h: as,
          d: Ys
        } = ss.box, bs = "reactor" === ss.kind ? `${iB}rxTitle` : `${iB}batTitle`;
        if (ss.formed) return {
          key: `${iB}lookPlanFormed`,
          kindKey: bs,
          w: Ps,
          h: as,
          d: Ys,
          count: 0
        };
        let gs = 0,
          vs = 0;
        for (let zs = 0; zs < Aq(ss.box); zs++) {
          const Ms = qs(Cq(ss.box, zs)),
            Ps = null === Ms ? "ok" : wq(ss.kind, hq(ss.box, zs), Ms);
          gs += "missing" === Ps ? 1 : 0, vs += "wrong" === Ps || "blocked" === Ps ? 1 : 0
        }
        const Fs = function(ss, Ms, qs) {
          if (Ms < 0 || null === qs) return;
          const Ps = hq(ss.box, Ms),
            as = wq(ss.kind, Ps, qs);
          return "blocked" === as ? `${iB}lookWhy_blocked` : "wrong" === as ? "ctrl" === Ps ? `${iB}lookWhy_ctrl` : `${iB}lookWhy_reactor_${Ps}` : void 0
        }(ss, eq(ss.box, Ms), qs([Ms[0], Ms[1], Ms[2]]));
        if (gs > 0) return {
          key: `${iB}lookPlanToBuild`,
          kindKey: bs,
          w: Ps,
          h: as,
          d: Ys,
          count: gs,
          why: Fs
        };
        if (vs > 0) return {
          key: `${iB}lookPlanTakeOut`,
          kindKey: bs,
          w: Ps,
          h: as,
          d: Ys,
          count: vs,
          why: Fs
        };
        return {
          key: "reactor" === ss.kind ? `${iB}lookPlanNoRods` : `${iB}lookPlanDone`,
          kindKey: bs,
          w: Ps,
          h: as,
          d: Ys,
          count: 0
        }
      }(as, Ms, qs);
      return "reactor" === as.kind && Ps(as) ? {
        ...Ys,
        ctrl: !0
      } : Ys
    }

    function tB(ss, Ms) {
      return ss === Ms || null !== ss && null !== Ms && ss.key === Ms.key && ss.kindKey === Ms.kindKey && ss.w === Ms.w && ss.h === Ms.h && ss.d === Ms.d && ss.count === Ms.count && ss.why === Ms.why && ss.ctrl === Ms.ctrl
    }

    function GB() {
      return performance.now()
    }
    class ZB {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GB;
        this.now = ss, this.sentAt = void 0, this.sentAt = ss()
      }
      answered() {
        return this.age() > Za.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class UB {
      constructor() {
        this.echoes = []
      }
      add(ss) {
        this.echoes = this.echoes.filter((ss => !ss.answered())), this.echoes.push(ss)
      }
      answered() {
        var ss, Ms;
        return null === (ss = null === (Ms = this.echoes.at(-1)) || void 0 === Ms ? void 0 : Ms.answered()) || void 0 === ss || ss
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ss => ss.answered()))
      }
      age() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.echoes.at(-1)) || void 0 === Ms ? void 0 : Ms.age()) && void 0 !== ss ? ss : null
      }
      clear() {
        this.echoes = []
      }
    }
    class QB {
      constructor(ss) {
        this.send = ss, this.value = null, this.sent = null, this.echoes = new UB, this.down = !1, this.timer = null
      }
      shown(ss) {
        return null === this.value ? ss : this.down || this.value !== this.sent ? this.value : ss === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ss) : this.value
      }
      pendingFor(ss) {
        return null !== this.value && this.value === this.sent && ss !== this.value ? this.echoes.age() : null
      }
      assume(ss, Ms) {
        this.disarm(), this.down = !1, this.value = ss, this.sent = ss, this.echoes.clear(), this.echoes.add(Ms)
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
    class WB {
      constructor() {
        this.pending = new Map
      }
      set(ss, Ms, qs) {
        var Ps;
        const as = null !== (Ps = this.pending.get(ss)) && void 0 !== Ps ? Ps : {
          on: Ms,
          echoes: new UB
        };
        as.on = Ms, as.echoes.add(qs), this.pending.set(ss, as)
      }
      shown(ss) {
        let Ms = ss;
        for (const [qs, {
            on: Ps,
            echoes: as
          }] of this.pending) 0 !== (ss & qs) === Ps && as.agreeCounts() || as.answered() ? this.pending.delete(qs) : Ms = Ps ? Ms | qs : Ms & ~qs;
        return Ms
      }
      pendingMask() {
        let ss = 0;
        for (const Ms of this.pending.keys()) ss |= Ms;
        return ss
      }
      pendingFor(ss) {
        let Ms = null;
        for (const [Ps, {
            on: as,
            echoes: Ys
          }] of this.pending) {
          if (void 0 !== ss && 0 !== (ss & Ps) === as) continue;
          const bs = Ys.age();
          var qs;
          if (null !== bs) Ms = Math.max(null !== (qs = Ms) && void 0 !== qs ? qs : 0, bs)
        }
        return Ms
      }
      clear() {
        this.pending.clear()
      }
    }
    class EB {
      constructor() {
        this.dims = null, this.echoes = new UB, this.unmet = null
      }
      shown(ss) {
        var Ms;
        return this.dims && (cB(this.dims, ss) && this.echoes.agreeCounts() || this.echoes.answered()) && (cB(this.dims, ss) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Ms = this.dims) && void 0 !== Ms ? Ms : ss
      }
      takeUnmet() {
        const ss = this.unmet;
        return this.unmet = null, ss
      }
      set(ss, Ms) {
        this.dims = ss, this.echoes.add(Ms)
      }
      pendingFor(ss) {
        return null === this.dims || ss && cB(this.dims, ss) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function cB(ss, Ms) {
      return ss[0] === Ms[0] && ss[1] === Ms[1] && ss[2] === Ms[2]
    }
    class SB {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GB;
        this.now = ss, this.taps = new Map
      }
      tap(ss, Ms, qs) {
        return !this.busy(ss) && (this.taps.set(ss, {
          at: this.now(),
          done: Ms
        }), qs(), !0)
      }
      settle(ss) {
        for (const [Ms, qs] of [...this.taps]) qs.done(ss) && this.taps.delete(Ms)
      }
      busy(ss) {
        const Ms = this.taps.get(ss);
        return !!Ms && (!(this.now() - Ms.at >= Za.b) || (this.taps.delete(ss), !1))
      }
      busyIds() {
        const ss = new Set;
        for (const Ms of [...this.taps.keys()]) this.busy(Ms) && ss.add(Ms);
        return ss
      }
      clear() {
        this.taps.clear()
      }
    }

    function pB() {
      return performance.now()
    }

    function HB(ss) {
      const Ms = ss.baf2RxNeed.map((ss => {
        let [Ms, qs] = ss;
        return [Ms, qs]
      }));
      return JSON.stringify([ss.baf2RxFormed, Ms, ss.baf2RxBad, ss.baf2RxCells])
    }

    function KB(ss, Ms) {
      const qs = 0 !== (Ms & ks),
        Ps = 0 !== (ss.baf2RxFlags & ks);
      return !qs || Ps || "running" !== ss.baf2RxState && "idle" !== ss.baf2RxState ? !qs && Ps && "scram" === ss.baf2RxState && ss.baf2RxFuel > 0 ? "idle" : ss.baf2RxState : "scram"
    }

    function nB(ss) {
      return JSON.stringify([ss.baf2BatFormed, ss.baf2BatNeed, ss.baf2BatBad])
    }

    function IB(ss) {
      return ss.join(",")
    }
    class kB {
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
    class xB {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ss, Ms) {
        this.lastAt = ss, this.lastUntil = ss + Ms
      }
      answered(ss) {
        return this.lastAt >= ss || ss < this.lastUntil
      }
    }
    class LB {
      constructor(ss, Ms) {
        this.send = ss, this.now = Ms, this.hold = new EB, this.picked = null, this.notTaken = null
      }
      shown(ss) {
        const Ms = this.hold.shown(ss);
        if (this.hold.takeUnmet() && this.picked) {
          var qs;
          const {
            plans: Ms,
            ctrl: Ps,
            at: as
          } = this.picked;
          this.picked = null, Ms.unpredict(Ps), null === (qs = this.notTaken) || void 0 === qs || qs.call(this, ss, as)
        }
        return Ms
      }
      pendingFor(ss) {
        return this.hold.pendingFor(ss)
      }
      Jo(ss, Ms, qs) {
        ss.predictSize(Ms, qs), this.picked = {
          plans: ss,
          ctrl: Ms,
          at: this.now()
        }, this.send(Is(Ms, "plan", ...qs)), this.hold.set(qs, new ZB(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class TB {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pB;
        this.plans = ss, this.readInterior = Ms, this.sendRequest = qs, this.now = Ps, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new WB, this.throttle = void 0, this.oneShots = void 0, this.listeners = new kB, this.redraw = null, this.size = new LB(qs, Ps), this.oneShots = new SB(Ps), this.throttle = new QB((ss => this.sendEchoed("throttle", ss)))
      }
      set(ss) {
        !ss.baf2RxOpen && this.raw && IB(this.raw.baf2RxAt) === IB(ss.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ss), this.ez(ss)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.raw && (this.size.Jo(this.plans, this.raw.baf2RxAt, ss), this.ez(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ss = this.raw.baf2RxAt;
        this.plans.setStarter(ss, !this.plans.showsStarter(ss)), this.ez(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.ez(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.ez(this.raw)
      }
      send(ss) {
        if (this.raw) {
          for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
          this.sendRequest(Is(this.raw.baf2RxAt, ss, ...qs))
        }
      }
      tap(ss, Ms) {
        this.raw && this.oneShots.tap(ss, function(ss, Ms) {
          if ("start" === ss) return ss => 0 === (ss.baf2RxFlags & ks);
          if ("odConfirm" === ss) return ss => 0 !== (ss.baf2RxFlags & xs);
          const qs = HB(Ms);
          return ss => HB(ss) !== qs
        }(ss, this.raw), Ms) && ("start" === ss && (this.startedAt = this.now()), this.ez(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(ks, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ss, Ms) {
        if (!this.raw) return;
        const qs = ss === ks ? this.sendEchoed(Ms ? "scram" : "start") : this.sendEchoed("od", Ms ? 1 : 0);
        this.flags.set(ss, Ms, qs), Ms && ss === ks && this.throttle.assume(0, qs), this.ez(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ss) {
        this.throttle.drag(ss), this.raw && this.ez(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.ez(this.raw)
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
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        return this.sendRequest(Is(this.raw.baf2RxAt, ss, ...qs)), new ZB(this.now)
      }
      ez(ss) {
        var Ms;
        this.raw = ss;
        const qs = this.flags.shown(ss.baf2RxFlags),
          Ps = {
            ...ss,
            baf2RxFlags: qs,
            baf2RxTarget: this.throttle.shown(ss.baf2RxTarget),
            baf2RxState: KB(ss, qs)
          },
          as = this.size.shown(Ps.baf2RxDims),
          Ys = this.throttle.pendingFor(),
          bs = [this.throttle.pendingFor(ss.baf2RxTarget), this.flags.pendingFor(ss.baf2RxFlags), this.size.pendingFor(ss.baf2RxDims)].some((ss => null !== ss)),
          gs = this.oneShots.busyIds(),
          vs = Ps.baf2RxAt;
        let Fs, zs, Xs = null,
          ds = [Math.max(0, as[0] - 2), Math.max(0, as[1] - 2), Math.max(0, as[2] - 2)];
        if (Ps.baf2RxFormed) {
          const [ss, Ms, qs] = Ps.baf2RxDims;
          ds = [Math.max(0, ss - 2), Math.max(0, Ms - 2), Math.max(0, qs - 2)], Fs = Array.from(Ps.baf2RxCells, Number), zs = `${ds.join(",")}:${Ps.baf2RxCells}`
        } else {
          var os;
          const ss = null === (os = this.plans.planAt(vs)) || void 0 === os ? void 0 : os.box,
            Ms = ss ? Lq(ss, "reactor", ...as) : kq(vs, 1, ...as, xq("reactor", as[0])),
            qs = this.readInterior(Ms);
          Xs = Hg(ds, qs), Fs = qs, zs = `${ds.join(",")}:${qs.join("")}`
        }(null === (Ms = this.looksOf) || void 0 === Ms ? void 0 : Ms.key) !== zs && (this.looksOf = {
          key: zs,
          looks: Lg(ds, Fs)
        }), this.view = {
          status: Ps,
          dims: as,
          plan: Xs,
          inner: ds,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(vs),
          odConfirmed: this.odConfirmed || 0 !== (Ps.baf2RxFlags & Rs),
          guide: this.plans.guideOn(),
          throttlePending: null !== Ys,
          pendingFlags: this.flags.pendingMask(),
          busy: gs,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (bs || gs.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.ez(this.raw)
        }), 250))
      }
    }
    class lB {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pB;
        this.plans = ss, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new kB, this.redraw = null, this.size = new LB(Ms, qs), this.oneShots = new SB(qs)
      }
      set(ss) {
        !ss.baf2BatOpen && this.view && IB(this.view.status.baf2BatAt) === IB(ss.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ss), this.ez(ss)
      }
      tap(ss, Ms) {
        if (!this.view) return;
        const qs = nB(this.view.status);
        this.oneShots.tap(ss, (ss => nB(ss) !== qs), Ms) && this.ez(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ss) {
        this.size.notTaken = ss
      }
      resize(ss) {
        this.view && (this.size.Jo(this.plans, this.view.status.baf2BatAt, ss), this.ez(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.ez(this.view.status)
      }
      subscribe(ss) {
        return this.listeners.subscribe(ss)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      ez(ss) {
        const Ms = this.size.shown(ss.baf2BatDims),
          qs = this.oneShots.busyIds();
        this.view = {
          status: ss,
          dims: Ms,
          capacity: rg(Ms, ss.baf2BatDims) ? ss.baf2BatCapacity : Ag(...Ms),
          guide: this.plans.guideOn(),
          busy: qs
        }, this.listeners.notify(), qs.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.ez(this.view.status)
        }), 250))
      }
    }
    const AB = "buildAFactory2Game:";

    function fB() {
      var ss;
      const Ms = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Ms) return null;
      const qs = Ms.querySelector(".ExitButton");
      return function(ss, Ms) {
        const qs = Ms ? Ms.left - 8 : ss.right;
        return {
          left: ss.left,
          top: ss.top,
          width: Math.max(0, qs - ss.left),
          height: ss.height
        }
      }(Ms.getBoundingClientRect(), null !== (ss = null === qs || void 0 === qs ? void 0 : qs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
    }
    const RB = (0, Ps.memo)((function(ss) {
      let {
        store: Ms
      } = ss;
      const {
        t: qs
      } = (0, oa.H)(), [as, Ys] = (0, Ps.useState)((() => Ms.get())), [bs, gs] = (0, Ps.useState)((() => performance.now()));
      (0, Ps.useEffect)((() => (Ys(Ms.get()), Ms.subscribe((() => {
        Ys(Ms.get()), gs(performance.now())
      })))), [Ms]);
      const {
        alarm: vs,
        boomAt: Fs
      } = as, zs = null !== vs && null !== vs.secs, [Xs, ds] = (0, Ps.useState)(null);
      (0, Ps.useEffect)((() => {
        if (!zs) return;
        ds(fB());
        const ss = setInterval((() => {
          gs(performance.now()), ds(fB())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [zs]);
      const [os, Bs] = (0, Ps.useState)(!1);
      return (0, Ps.useEffect)((() => {
        if (Fs === -1 / 0) return;
        Bs(!0);
        const ss = setTimeout((() => {
          Bs(!1)
        }), 1300);
        return () => {
          clearTimeout(ss)
        }
      }), [Fs]), (0, gY.jsxs)(gY.Fragment, {
        children: [null !== vs && (0, gY.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: qs(vs.hot ? `${AB}rxAlarmSiren` : `${AB}rxAlarmDamaged`, {
            amount: String(vs.damage)
          })
        }), null !== vs && null !== vs.secs && (0, gY.jsx)("div", {
          className: Xs ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Xs && void 0 !== Xs ? Xs : void 0,
          "aria-live": "assertive",
          children: qs(`${AB}rxAlarmCountdown`, {
            amount: String((Os = vs.secs, is = bs - vs.receivedAt, Math.max(1, Math.ceil(Os - is / 1e3))))
          })
        }), os && (0, gY.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Os, is
    }));
    class yB {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      CJ(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const qs = ss.baf2RxAlarmAt.join(",");
        let Ps = this.snapshot.boomAt;
        if (ss.baf2RxAlarmBoom) this.byReactor.delete(qs), Ps = Ms;
        else if (ss.baf2RxAlarmDamage <= 0) this.byReactor.delete(qs);
        else {
          var as;
          this.byReactor.set(qs, {
            damage: ss.baf2RxAlarmDamage,
            secs: null !== (as = ss.baf2RxAlarmSecs) && void 0 !== as ? as : null,
            hot: !0 === ss.baf2RxAlarmHot,
            receivedAt: Ms
          })
        }
        this.ez(Ps)
      }
      retain(ss) {
        let Ms = !1;
        for (const qs of [...this.byReactor.keys()]) ss.has(qs) || (this.byReactor.delete(qs), Ms = !0);
        Ms && this.ez(this.snapshot.boomAt)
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
      ez(ss) {
        let Ms = null;
        for (const qs of this.byReactor.values())(!Ms || qs.damage > Ms.damage) && (Ms = qs);
        this.snapshot = {
          alarm: Ms,
          boomAt: ss
        };
        for (const qs of this.listeners) qs()
      }
    }
    const CB = {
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

    function eB(ss) {
      return [ss[0], ss[1], ss[2]]
    }

    function hB(ss) {
      return `${ss[0]},${ss[1]},${ss[2]}`
    }
    class NB {
      constructor(ss) {
        if (this.plans = ss, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ss;
            return {
              active: this.glows.flatMap((ss => {
                let {
                  record: Ms
                } = ss;
                return Ms ? [Ms] : []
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
      check(ss, Ms, qs) {
        const Ps = new Set(Ms.map((ss => hB(ss.box.ctrl))));
        for (const bs of function(ss, Ms) {
            const qs = [],
              Ps = new Map(ss);
            ss.clear();
            for (const as of Ms) {
              const Ms = fo(as.box.ctrl),
                Ys = as.formed ? as.level : 0;
              ss.set(Ms, Ys), Ys > 0 && 0 === Ps.get(Ms) && qs.push(as)
            }
            return qs
          }(this.levels, this.plans.all())) Ps.has(hB(bs.box.ctrl)) && this.show(ss, bs, "on", qs);
        const as = this.plans.lastFormed();
        if (null === as || as.receivedAt <= this.flashedAt) return null;
        this.flashedAt = as.receivedAt;
        const Ys = function(ss, Ms) {
          var qs;
          const Ps = fo(ss);
          return null !== (qs = Ms.find((ss => fo(ss.box.ctrl) === Ps))) && void 0 !== qs ? qs : null
        }(as.ctrl, Ms);
        return Ys && this.show(ss, Ys, "formed", qs), Ys
      }
      fade(ss, Ms) {
        0 !== this.glows.length && (this.glows = this.glows.filter((qs => {
          let {
            mesh: Ps,
            glow: as,
            startMs: Ys,
            record: bs
          } = qs;
          const gs = (Ms - Ys) / CB[as].ms;
          return gs >= 1 ? (ss.disposeGameMesh(Ps), bs && (bs.endMs = Ms), !1) : (ss.setGameMesh(Ps, {
            visibility: "formed" === as ? 1 - gs : Math.sin(Math.PI * gs)
          }), !0)
        })))
      }
      dispose(ss) {
        for (const {
            mesh: qs
          }
          of this.glows) ss.disposeGameMesh(qs);
        this.glows = [], this.levels.clear();
        const Ms = "undefined" !== typeof window ? window : null;
        (null === Ms || void 0 === Ms ? void 0 : Ms.baf2Glows) === this.devAccessor && delete Ms.baf2Glows
      }
      show(ss, Ms, qs, Ps) {
        const {
          lo: as,
          hi: Ys
        } = vv(Ms.box);
        let bs = null;
        this.devLog && (bs = {
          glow: qs,
          ctrl: eB(Ms.box.ctrl),
          lo: eB(as),
          hi: eB(Ys),
          startMs: Ps,
          endMs: null
        }, this.devLog.push(bs), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ss, qs, (0, eo.q)(as, Ys, CB[qs].thick)),
          glow: qs,
          startMs: Ps,
          record: bs
        })
      }
      build(ss, Ms, qs) {
        const Ps = (0, eo.l)(ss, qs, {
          rgb: CB[Ms].colour,
          alpha: 1
        });
        return ss.setGameMesh(Ps, {
          visibility: 0
        }), Ps
      }
    }
    const uB = 1 / .6,
      VB = {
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
        blendMode: Xg.c.Standard,
        soft: !0
      },
      wB = {
        ...VB,
        size: [.25, .4],
        count: 2
      };

    function rB(ss) {
      return {
        colours: [ss, ss],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Xg.c.Add,
        soft: !1
      }
    }
    const jB = rB([150, 225, 255]),
      mB = rB([185, 145, 255]),
      sO = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function MO(ss) {
      const Ms = EM[ss];
      return null === Ms.fuelSlot || wM(Ms) ? sO.includes(ss) ? mB : jB : VB
    }
    const qO = {
        kind: "smokePuff"
      },
      PO = [.2, .025, .2];

    function aO(ss, Ms) {
      const [
        [qs, Ps, as],
        [Ys, bs, gs]
      ] = ss.colours;
      return {
        texture: ss.soft ? qO : "square_particle",
        capacity: Ms,
        minLifeTime: ss.life[0] / uB,
        maxLifeTime: ss.life[1] / uB,
        minEmitPower: ss.power[0] * uB,
        maxEmitPower: ss.power[1] * uB,
        minSize: ss.size[0],
        maxSize: ss.size[1],
        emitRate: 0,
        gravity: [0, ss.lift * uB * uB, 0],
        dir1: [-ss.spread, 1, -ss.spread],
        dir2: [ss.spread, 1, ss.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [qs, Ps, as, ss.alpha],
          maxColor: [Ys, bs, gs, ss.alpha]
        }, {
          timeFraction: 1,
          minColor: [qs, Ps, as, 0],
          maxColor: [Ys, bs, gs, 0]
        }],
        blendMode: ss.blendMode
      }
    }
    class YO {
      constructor(ss) {
        this.fixed = ss, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ss, Ms, qs) {
        var Ps;
        if (qs === this.lastFrame) return !1;
        this.lastFrame = qs;
        const as = this.at;
        as[0] = Ms[0] + .5, as[1] = Ms[1] + 1.025, as[2] = Ms[2] + .5;
        const Ys = null !== (Ps = this.fixed) && void 0 !== Ps ? Ps : gs() ? wB : VB;
        let bs = this.particles.get(Ys);
        return bs || (bs = ss.createParticles(function(ss) {
          return aO(ss, Math.ceil(12 * ss.count * ss.life[1]) + ss.count)
        }(Ys), {
          pos: as,
          half: PO
        }), this.particles.set(Ys, bs)), bs.moveTo(as), bs.emit(Ys.count), !0
      }
      dispose() {
        for (const ss of this.particles.values()) ss.stop();
        this.particles.clear()
      }
    }
    class bO {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ss) {
        this.indexed = !0;
        for (const Ms of tM) {
          const qs = MO(Ms);
          for (let Ps = 1; Ps <= 4; Ps++) {
            const as = ss.blockNameToBlockId(`${Ms}|meta|rot${Ps}|Running`, !0);
            if (null === as) continue;
            let Ys = this.pufferIndexByStyle.get(qs);
            void 0 === Ys && (Ys = this.pufferList.push(new YO(qs === VB ? null : qs)) - 1, this.pufferIndexByStyle.set(qs, Ys)), this.pufferIndexById[as] = Ys + 1
          }
        }
      }
      onAfterRender(ss, Ms) {
        this.indexed || this.index(ss);
        const qs = performance.now(),
          Ps = 0 === this.lastMs ? 0 : Math.min(qs - this.lastMs, 250) / 1e3;
        this.lastMs = qs, this.frame++, ss.particlesEnabled() ? (this.scan(ss, Ms), this.puff(ss, Ps)) : this.sources = []
      }
      dispose() {
        for (const ss of this.pufferList) ss.dispose();
        this.sources = [], this.found = []
      }
      scan(ss, Ms) {
        0 === this.scanRow && (this.origin = [Math.floor(Ms[0]) - 12, Math.floor(Ms[1]) - 6, Math.floor(Ms[2]) - 12]);
        const qs = Math.min(this.scanRow + 16, 325),
          [Ps, as, Ys] = this.origin,
          bs = this.hits;
        bs.length = 0;
        for (let gs = this.scanRow; gs < qs; gs++) {
          const Ms = Ps + gs % 25,
            qs = as + Math.floor(gs / 25);
          ss.scanBlocks(Ms, qs, Ys, Ms + 1, qs + 1, Ys + 25, this.pufferIndexById, bs)
        }
        for (let gs = 0; gs < bs.length; gs += 4) {
          const ss = bs[gs + 3];
          this.found.push({
            pos: [bs[gs], bs[gs + 1], bs[gs + 2]],
            Jz: ss,
            puffer: this.pufferList[this.pufferIndexById[ss] - 1]
          })
        }
        this.scanRow = qs, 325 === qs && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ss, Ms) {
        const qs = this.sources.length;
        if (0 !== qs) {
          this.budget = Math.min(this.budget + Math.min(qs / 1.2, 12) * Ms, 2);
          for (let Ms = 0; Ms < qs && this.budget >= 1; Ms++) {
            const Ms = this.sources[this.cursor % qs];
            this.cursor = (this.cursor + 1) % qs, ss.getBlockId(Ms.pos[0], Ms.pos[1], Ms.pos[2]) === Ms.Jz && (Ms.puffer.puff(ss, Ms.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const gO = {
        ...rB([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      vO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function FO(ss) {
      return 0 === ss.spots.length ? 0 : Math.min(1 * ss.level, 4)
    }

    function zO(ss) {
      return 0 === ss.glass.length ? 0 : Math.min(.75 * ss.level, 3)
    }

    function XO(ss) {
      return `${ss.ctrl.join(",")}:${ss.rot}:${ss.cu},${ss.cv}:${ss.w},${ss.h},${ss.d}`
    }

    function dO(ss, Ms) {
      const qs = Ms.w - 2,
        Ps = Ms.h - 2,
        as = Ms.d - 2,
        Ys = [];
      for (let bs = 0; bs < qs * Ps * as; bs++) {
        const gs = bs % qs,
          vs = Math.floor(bs / qs) % as,
          Fs = Math.floor(bs / (qs * as));
        if (gs > 0 && gs < qs - 1 && vs > 0 && vs < as - 1 && Fs > 0 && Fs < Ps - 1) continue;
        const zs = Cq(Ms, uq(Ms, bs)),
          Xs = vB(ss, zs);
        if (null !== Xs && "Fuel Rod" === Uq(Xs))
          for (const Ms of vO) {
            const qs = [zs[0] + Ms[0], zs[1] + Ms[1], zs[2] + Ms[2]];
            BO(ss, qs) && Ys.push(OO(qs, Ms))
          }
      }
      return Ys
    }

    function oO(ss, Ms) {
      const {
        lo: qs,
        hi: Ps
      } = vv(Ms), as = [];
      for (let Ys = qs[0]; Ys < Ps[0]; Ys++)
        for (let Ms = qs[1]; Ms < Ps[1]; Ms++) {
          const bs = Ys === qs[0] || Ys === Ps[0] - 1 || Ms === qs[1] || Ms === Ps[1] - 1 ? 1 : Math.max(1, Ps[2] - 1 - qs[2]);
          for (let gs = qs[2]; gs < Ps[2]; gs += bs) {
            const bs = [Ys, Ms, gs];
            if (!BO(ss, bs)) continue;
            const vs = Ys === qs[0] ? vO[1] : Ys === Ps[0] - 1 ? vO[0] : gs === qs[2] ? vO[5] : gs === Ps[2] - 1 ? vO[4] : Ms === qs[1] ? vO[3] : vO[2];
            as.push(OO(bs, vs))
          }
        }
      return as
    }

    function BO(ss, Ms) {
      const qs = vB(ss, Ms);
      return null !== qs && "Reactor Glass" === Uq(qs)
    }

    function OO(ss, Ms) {
      return [
        [ss[0] + .5 + .55 * Ms[0], ss[1] + .5 + .55 * Ms[1], ss[2] + .5 + .55 * Ms[2]],
        [0 === Ms[0] ? .4 : .02, 0 === Ms[1] ? .4 : .02, 0 === Ms[2] ? .4 : .02]
      ]
    }
    class JO {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ss, Ms, qs, Ps) {
        const as = [],
          Ys = new Set;
        for (const Fs of Ms) {
          var bs, gs, vs;
          const {
            box: Ms
          } = Fs;
          if ("reactor" !== Fs.kind || Fs.level <= 0 || (Ms.ctrl[0] - qs[0]) ** 2 + (Ms.ctrl[1] - qs[1]) ** 2 + (Ms.ctrl[2] - qs[2]) ** 2 > 576) continue;
          const zs = XO(Ms);
          Ys.add(zs);
          let Xs = this.spots.get(zs);
          if ((!Xs || Ps - Xs.at > 3e3) && (Xs = {
              at: Ps,
              spots: dO(ss, Ms),
              glass: oO(ss, Ms)
            }, this.spots.set(zs, Xs)), 0 === Xs.spots.length && 0 === Xs.glass.length) continue;
          const ds = this.sparking.find((ss => ss.key === zs));
          as.push({
            key: zs,
            level: Fs.level,
            spots: Xs.spots,
            glass: Xs.glass,
            budget: null !== (bs = null === ds || void 0 === ds ? void 0 : ds.budget) && void 0 !== bs ? bs : 0,
            cursor: null !== (gs = null === ds || void 0 === ds ? void 0 : ds.cursor) && void 0 !== gs ? gs : 0,
            glassBudget: null !== (vs = null === ds || void 0 === ds ? void 0 : ds.glassBudget) && void 0 !== vs ? vs : 0
          })
        }
        for (const Fs of this.spots.keys()) Ys.has(Fs) || this.spots.delete(Fs);
        this.sparking = as
      }
      emit(ss, Ms, qs) {
        var Ps;
        if (0 === this.sparking.length || !ss.particlesEnabled() || qs === this.lastFrame) return;
        this.lastFrame = qs;
        let as = 0,
          Ys = 0;
        for (const Bs of this.sparking) as += FO(Bs), Ys += zO(Bs);
        const bs = as > 8 ? 8 / as : 1,
          gs = Ys > 6 ? 6 / Ys : 1;
        let vs, Fs = null,
          zs = null;
        for (const Bs of this.sparking) Bs.budget = Math.min(Bs.budget + FO(Bs) * bs * Ms, 2), Bs.budget >= 1 && (!Fs || Bs.budget > Fs.budget) && (Fs = Bs), Bs.glassBudget = Math.min(Bs.glassBudget + zO(Bs) * gs * Ms, 2), Bs.glassBudget >= 1 && (!zs || Bs.glassBudget > zs.glassBudget) && (zs = Bs);
        if (Fs) Fs.budget--, vs = Fs.spots[Fs.cursor++ % Fs.spots.length];
        else {
          if (!zs) return;
          zs.glassBudget--, vs = zs.glass[Math.floor(Math.random() * zs.glass.length)]
        }
        const [Xs, ds] = vs, os = null !== (Ps = this.emitter) && void 0 !== Ps ? Ps : this.create(ss, Xs, ds);
        os.moveTo(Xs, ds), os.emit(gO.count)
      }
      dispose() {
        var ss;
        null === (ss = this.emitter) || void 0 === ss || ss.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ss, Ms, qs) {
        const Ps = Math.ceil(14 * gO.count * gO.life[1]) + gO.count;
        return this.emitter = ss.createParticles(aO(gO, Ps), {
          pos: Ms,
          half: qs
        }), this.emitter
      }
    }
    const iO = [2, 3.2],
      DO = 1 / 3,
      tO = 1 / .6,
      GO = {
        texture: qO,
        capacity: Math.ceil(18 * iO[1]) + 4,
        minLifeTime: iO[0] / tO,
        maxLifeTime: iO[1] / tO,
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
        blendMode: Xg.c.Standard
      };
    class ZO {
      constructor(ss) {
        this.plans = ss, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new JO, this.frame = 0, this.outline = new NB(ss)
      }
      onAfterRender(ss, Ms, qs) {
        const Ps = performance.now(),
          as = 0 === this.lastMs ? 0 : Math.min(Ps - this.lastMs, 250) / 1e3;
        if (this.lastMs = Ps, this.outline.fade(ss, Ps), this.puff(ss, as, qs), this.sparks.emit(ss, as, this.frame++), Ps - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ps;
        const Ys = this.plans.all().filter((ss => ss.formed && UO(ss.box.ctrl, qs) <= 4096));
        this.plumes = Ys.filter((ss => "reactor" === ss.kind && ss.level > 0)).map((ss => ({
          box: ss.box,
          level: ss.level
        }))), this.updateHums(ss, Ms, Ys, qs), this.sparks.update(ss, Ys, qs, Ps), this.chimeFormed(ss, Ms, Ys, Ps)
      }
      dispose(ss) {
        var Ms;
        this.outline.dispose(ss), null === (Ms = this.steam) || void 0 === Ms || Ms.dispose(), this.steam = null, this.sparks.dispose();
        for (const qs of this.hums.values()) qs.stop();
        this.hums.clear()
      }
      chimeFormed(ss, Ms, qs, Ps) {
        const as = this.outline.check(ss, qs, Ps);
        as && ss.playSound(Ms, "exp_levelup", .6, 1, {
          NY: [as.box.ctrl[0] + .5, as.box.ctrl[1], as.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ss, Ms, qs) {
        const Ps = this.plumes;
        if (0 === Ps.length || !ss.particlesEnabled()) return void(this.plumeBudget = 0);
        const as = Ps.reduce(((ss, Ms) => ss + 3 * Ms.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + as * Ms, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Ys = this.plumeCursor % (as / 3);
        this.plumeCursor++;
        let bs = Ps[0];
        for (const Xs of Ps) {
          if (Ys < Xs.level) {
            bs = Xs;
            break
          }
          Ys -= Xs.level
        }
        const {
          lo: gs,
          hi: vs
        } = vv(bs.box);
        if (function(ss, Ms, qs) {
            const Ps = Math.max(ss[0] - qs[0], 0, qs[0] - Ms[0]),
              as = Math.max(ss[2] - qs[2], 0, qs[2] - Ms[2]);
            return Math.hypot(Ps, qs[1] - Ms[1], as)
          }(gs, vs, qs) < 6 && Math.random() > DO) return;
        const Fs = [(gs[0] + vs[0]) / 2, vs[1] + .05, (gs[2] + vs[2]) / 2],
          zs = [(vs[0] - gs[0]) / 2 - .5, .05, (vs[2] - gs[2]) / 2 - .5];
        this.steam ??= ss.createParticles(GO, {
          pos: Fs,
          half: zs
        }), this.steam.moveTo(Fs, zs), this.steam.emit(1)
      }
      updateHums(ss, Ms, qs, Ps) {
        const as = new Map;
        for (const bs of qs) "reactor" === bs.kind && bs.level > 0 && UO(bs.box.ctrl, Ps) <= 576 && as.set(`${Ys=bs.box.ctrl,`${Ys[0]},${Ys[1]},${Ys[2]}`}:${bs.level}`, bs);
        var Ys;
        for (const [bs, gs] of this.hums) as.has(bs) || (gs.stop(), this.hums.delete(bs));
        for (const [bs, gs] of as) {
          if (this.hums.has(bs)) continue;
          const {
            lo: qs,
            hi: Ps
          } = vv(gs.box), as = [(qs[0] + Ps[0]) / 2, qs[1], (qs[2] + Ps[2]) / 2], Ys = ss.playSound(Ms, "rocketEngineLoop", .08 + .06 * gs.level, .55, {
            NY: as,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Ys && this.hums.set(bs, Ys)
        }
      }
    }

    function UO(ss, Ms) {
      return (ss[0] - Ms[0]) ** 2 + (ss[1] - Ms[1]) ** 2 + (ss[2] - Ms[2]) ** 2
    }
    class QO {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      CJ(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Ps = [ss.baf2BombAt[0], ss.baf2BombAt[1], ss.baf2BombAt[2]],
          as = ss.baf2BombR;
        if (ss.baf2BombBoom) {
          const ss = Math.hypot(Ms[0] - Ps[0], Ms[1] - Ps[1], Ms[2] - Ps[2]);
          this.ez({
            fuse: null,
            blast: {
              at: Ps,
              r: as,
              receivedAt: qs,
              distance: ss,
              flash: ss <= 3 * as
            }
          })
        } else this.ez({
          ...this.snapshot,
          fuse: ss.baf2BombMs > 0 ? {
            at: Ps,
            r: as,
            endsAt: qs + ss.baf2BombMs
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
      ez(ss) {
        this.snapshot = ss;
        for (const Ms of this.listeners) Ms()
      }
    }
    const WO = (0, Ps.memo)((function(ss) {
      var Ms;
      let {
        store: qs
      } = ss;
      const {
        t: as
      } = (0, oa.H)(), [Ys, bs] = (0, Ps.useState)((() => qs.get())), [gs, vs] = (0, Ps.useState)((() => performance.now()));
      (0, Ps.useEffect)((() => (bs(qs.get()), qs.subscribe((() => {
        bs(qs.get()), vs(performance.now())
      })))), [qs]);
      const {
        fuse: Fs,
        blast: zs
      } = Ys;
      (0, Ps.useEffect)((() => {
        if (!Fs) return;
        const ss = setInterval((() => {
          vs(performance.now())
        }), 250);
        return () => {
          clearInterval(ss)
        }
      }), [Fs]);
      const [Xs, ds] = (0, Ps.useState)(!1);
      (0, Ps.useEffect)((() => {
        if (null === zs || void 0 === zs || !zs.flash) return;
        ds(!0);
        const ss = setTimeout((() => {
          ds(!1)
        }), 2500);
        return () => {
          clearTimeout(ss)
        }
      }), [zs]);
      const os = Fs ? function(ss, Ms) {
        return ss.endsAt <= Ms ? 0 : Math.ceil((ss.endsAt - Ms) / 1e3)
      }(Fs, gs) : 0;
      return (0, gY.jsxs)(gY.Fragment, {
        children: [os > 0 && (0, gY.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: as("buildAFactory2Game:bombCountdown", {
            amount: String(os),
            radius: String(null !== (Ms = null === Fs || void 0 === Fs ? void 0 : Fs.r) && void 0 !== Ms ? Ms : 0)
          })
        }), Xs && (0, gY.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function EO(ss) {
      const Ms = Math.min(4, Math.max(1, ss / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ss / 4)),
        capSpread: Math.min(5 * ss / 8, 24 * Ms),
        capThick: 6 * Ms,
        stemHalfWidth: 3 * Ms,
        puffScale: Ms
      }
    }
    class cO {
      constructor() {
        this.fb = !1
      }
      hold(ss) {
        ss.getCameraFar() < 1e3 && (ss.setCameraFar(1e3), this.fb = !0)
      }
      release(ss) {
        this.fb && (this.fb = !1, ss.setCameraFar(null))
      }
    }
    const SO = 1 / .6,
      pO = [.2, .1, .2],
      HO = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      KO = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Xg.c.Standard,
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
      nO = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Xg.c.Standard,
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
      IO = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Xg.c.Standard,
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
      kO = {
        texture: qO,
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
        blendMode: Xg.c.Add
      };
    class xO {
      constructor(ss) {
        this.store = ss, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new cO, this.timers = []
      }
      onAfterRender(ss, Ms) {
        const qs = performance.now(),
          Ps = 0 === this.lastMs ? 0 : Math.min(qs - this.lastMs, 250) / 1e3;
        this.lastMs = qs;
        const {
          fuse: as,
          blast: Ys
        } = this.store.get();
        null !== Ys && Ys !== this.shownBlast && (this.shownBlast = Ys, this.startBlast(ss, Ms, Ys, qs));
        const bs = ss.particlesEnabled();
        null !== as && as.endsAt > qs && bs ? this.emitBeacon(ss, as, Ps, qs) : this.beaconBudget = 0, null !== this.cloud && (qs - this.cloud.startMs > 33e3 ? this.disposeCloud(ss) : (this.far.hold(ss), bs && this.emitCloud(ss, Ps, qs)))
      }
      dispose(ss) {
        var Ms;
        null === (Ms = this.beacon) || void 0 === Ms || Ms.dispose(), this.beacon = null, this.disposeCloud(ss);
        for (const qs of this.timers) clearTimeout(qs);
        this.timers.length = 0
      }
      emitBeacon(ss, Ms, qs, Ps) {
        const as = Ms.endsAt - Ps < 5e3 ? 350 : 1e3,
          Ys = .5 + .5 * Math.sin(2 * Math.PI * Ps / as);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Ys * qs, 4), this.beaconBudget < 1) return;
        const bs = Math.floor(this.beaconBudget);
        this.beaconBudget -= bs;
        const [gs, vs, Fs] = Ms.at, zs = [gs + .5, vs + 1.1, Fs + .5];
        this.beacon ??= ss.createParticles(kO, {
          pos: zs,
          half: pO
        }), this.beacon.moveTo(zs), this.beacon.emit(bs)
      }
      startBlast(ss, Ms, qs, Ps) {
        var as;
        null === (as = this.beacon) || void 0 === as || as.dispose(), this.beacon = null, this.disposeCloud(ss);
        const Ys = (0, Fg.isMobile)() ? .5 : 1;
        this.streams = [KO, nO, IO].map((ss => {
          const Ms = Math.round(ss.count * Ys);
          return {
            spec: ss,
            particles: null,
            rate: Ms / ((ss.toMs - ss.fromMs) / 1e3),
            budget: 0,
            left: Ms
          }
        })), this.cloud = {
          blast: qs,
          startMs: Ps
        };
        const bs = Math.max(.25, 1 - qs.distance / (6 * qs.r)),
          gs = qs.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [qs, Ps, as] of HO) TO(ss, Ms, qs, bs * Ps, as)
        }), gs))
      }
      emitCloud(ss, Ms, qs) {
        const {
          blast: Ps,
          startMs: as
        } = this.cloud, Ys = qs - as, [bs, gs, vs] = Ps.at, Fs = EO(Ps.r);
        for (const zs of this.streams) {
          const {
            spec: qs
          } = zs;
          if (zs.left <= 0 || Ys < qs.fromMs) continue;
          zs.budget += zs.rate * Ms;
          const as = Math.min(Math.floor(zs.budget), zs.left);
          if (as < 1) continue;
          zs.budget -= as, zs.left -= as;
          const Xs = zs.particles ??= this.createStream(ss, qs, Ps);
          if (qs === KO) {
            const ss = Fs.stemHalfWidth;
            Xs.moveTo([bs, gs + 1, vs], [ss, 1, ss])
          } else if (qs === nO) {
            const ss = Fs.capSpread * Math.min(1, (Ys - qs.fromMs) / 3e3),
              Ms = Math.sqrt(Math.random()),
              Ps = 2 * Math.random() * Math.PI,
              as = Math.cos(Ps) * Ms,
              zs = Math.sin(Ps) * Ms,
              ds = bs + as * ss,
              os = vs + zs * ss,
              Bs = Fs.capThick,
              Os = gs + Fs.capHeight + Bs * (1 - Ms * Ms) * 2;
            Xs.setDirections([.7 * as, .05, .7 * zs], [as, .2, zs]), Xs.moveTo([ds, Os, os], [Bs, Bs, Bs])
          } else {
            this.ringAngle += 2.39996;
            const ss = Math.cos(this.ringAngle),
              Ms = Math.sin(this.ringAngle);
            Xs.setDirections([ss, .05, Ms], [ss, .1, Ms]), Xs.moveTo([bs + 2 * ss, gs + .5, vs + 2 * Ms], [0, .5, 0])
          }
          Xs.emit(as)
        }
      }
      createStream(ss, Ms, qs) {
        const {
          r: Ps
        } = qs, as = Math.max(Ms.life[0], Ps / 25), Ys = Ms === IO ? [.9 * as, as] : Ms.life, bs = EO(Ps), gs = Ms === IO ? 1 : bs.puffScale, vs = {
          texture: qO,
          capacity: Ms.count + 4,
          minLifeTime: Ys[0] / SO,
          maxLifeTime: Ys[1] / SO,
          minSize: Ms.size[0] * gs,
          maxSize: Ms.size[1] * gs,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Ms.gravity * SO * SO, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Ms.from[0],
            maxColor: Ms.from[1]
          }, {
            timeFraction: .6,
            minColor: LO(Ms.from[0], Ms.to[0]),
            maxColor: LO(Ms.from[1], Ms.to[1])
          }, {
            timeFraction: 1,
            minColor: Ms.to[0],
            maxColor: Ms.to[1]
          }],
          blendMode: Ms.blend
        };
        if (Ms === KO) {
          const ss = bs.capHeight / ((Ys[0] + Ys[1]) / 2);
          vs.minEmitPower = .9 * ss * SO, vs.maxEmitPower = 1.05 * ss * SO, vs.dir1 = [-.1, 1, -.1], vs.dir2 = [.1, 1, .1]
        } else Ms === nO ? (vs.minEmitPower = 1.2, vs.maxEmitPower = 2, vs.dir1 = [-1, .05, -1], vs.dir2 = [1, .2, 1]) : (vs.minEmitPower = 39.583333333333336, vs.maxEmitPower = 41.66666666666667, vs.dir1 = [1, 0, 0], vs.dir2 = [1, 0, 0]);
        return ss.createParticles(vs, {
          pos: qs.at
        })
      }
      disposeCloud(ss) {
        for (const qs of this.streams) {
          var Ms;
          null === (Ms = qs.particles) || void 0 === Ms || Ms.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ss)
      }
    }

    function LO(ss, Ms) {
      return [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2, .75 * ss[3]]
    }

    function TO(ss, Ms, qs, Ps, as) {
      try {
        ss.playSound(Ms, qs, Ps, as)
      } catch (Ys) {
        console.error(Ys)
      }
    }
    const lO = {
        capacity: 720,
        perS: 100
      },
      AO = {
        capacity: 320,
        perS: 44
      };
    class fO {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ss, Ms) {
        this.zone = {
          centre: [...ss.centre],
          r: ss.r,
          band: ss.band ? [ss.band[0], ss.band[1]] : void 0
        }, this.endsAt = Ms
      }
      stop() {
        this.zone = null
      }
      CJ(ss, Ms) {
        const {
          baf2FalloutMs: qs,
          baf2FalloutAt: Ps,
          baf2FalloutR: as,
          baf2FalloutY: Ys
        } = ss;
        qs > 0 && Ps && void 0 !== as ? this.start({
          centre: Ps,
          r: as,
          band: Ys
        }, Ms + qs) : this.stop()
      }
      perS(ss, Ms, qs) {
        const Ps = this.zone;
        if (!Ps) return 0;
        const as = this.endsAt - ss;
        return as <= 0 ? (this.zone = null, 0) : Ps.band && (Ms[1] < Ps.band[0] || Ms[1] > Ps.band[1]) || Math.hypot(Ms[0] - Ps.centre[0], Ms[2] - Ps.centre[2]) > Ps.r ? 0 : qs.perS * Math.min(1, as / 5e3)
      }
    }
    const RO = [5, 7],
      yO = [24, 8, 24],
      CO = .5,
      eO = 1 / .6,
      hO = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class NO {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Fg.isMobile)();
        this.state = new fO, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ss) {
          return ss ? AO : lO
        }(ss)
      }
      startFallout(ss, Ms) {
        this.state.start(ss, Ms)
      }
      stopFallout() {
        this.state.stop()
      }
      CJ(ss) {
        this.state.CJ(ss, performance.now())
      }
      onAfterRender(ss, Ms) {
        var qs;
        const Ps = performance.now(),
          as = 0 === this.lastMs ? 0 : Math.min(Ps - this.lastMs, 250) / 1e3;
        this.lastMs = Ps;
        const Ys = this.state.perS(Ps, Ms, this.tier);
        if (Ys <= 0 || !ss.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ys * as, Ys / 4);
        const bs = Math.floor(this.budget);
        if (bs < 1) return;
        this.budget -= bs;
        const gs = this.at;
        gs[0] = Ms[0], gs[1] = Ms[1] + 12, gs[2] = Ms[2];
        const vs = null !== (qs = this.systems) && void 0 !== qs ? qs : this.create(ss, gs),
          Fs = this.amounts;
        Fs[0] = 0, Fs[1] = 0;
        for (let zs = 0; zs < bs; zs++) Fs[Math.random() < .3 ? 1 : 0]++;
        for (let zs = 0; zs < vs.length; zs++) Fs[zs] > 0 && (vs[zs].moveTo(gs, yO), vs[zs].emit(Fs[zs]))
      }
      dispose() {
        for (const Ms of null !== (ss = this.systems) && void 0 !== ss ? ss : []) {
          var ss;
          Ms.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ss, Ms) {
        return this.systems = hO.map((qs => {
          let {
            rgba: [Ps, as, Ys, bs],
            share: gs
          } = qs;
          const vs = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * gs),
            minLifeTime: RO[0] / eO,
            maxLifeTime: RO[1] / eO,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [CO, -1, CO],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ps, as, Ys, 0]
            }, {
              timeFraction: .15,
              minColor: [Ps, as, Ys, bs]
            }, {
              timeFraction: .8,
              minColor: [Ps, as, Ys, bs]
            }, {
              timeFraction: 1,
              minColor: [Ps, as, Ys, 0]
            }],
            blendMode: Xg.c.Standard
          };
          return ss.createParticles(vs, {
            pos: Ms,
            half: yO
          })
        })), this.systems
      }
    }
    const uO = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function VO(ss) {
      const Ms = /\|rot(\d)/.exec(ss);
      return uO[Ms ? Number(Ms[1]) : 1]
    }
    var wO = qs(763),
      rO = qs(41520);
    const jO = new Set(wO.p);

    function mO(ss) {
      if (-2 !== ss.count) return null;
      const Ms = ms(ss.item);
      return null !== Ms && jO.has(Ms) ? Ms : null
    }

    function sJ(ss) {
      const {
        width: Ms,
        height: qs
      } = (0, rO.g)(ss).hitBoxDimensions;
      return .55 / Math.max(Ms, qs)
    }

    function MJ(ss, Ms, qs) {
      if (!qs) return !1;
      const Ps = ss[0] + .5 - Ms[0],
        as = ss[1] + .5 - Ms[1],
        Ys = ss[2] + .5 - Ms[2];
      return Ps * Ps + as * as + Ys * Ys <= 576
    }

    function qJ(ss, Ms) {
      return Math.atan2(ss[0], ss[2]) + Math.PI + Ms
    }

    function PJ(ss, Ms) {
      const qs = 2 * Math.PI;
      return (ss + qs * Ms / 1e4) % qs
    }
    class aJ {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ss, this.now = Ms, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ss.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ss, Ms) {
        if (0 === this.farms.size) return;
        const qs = this.now(),
          Ps = Number.isNaN(this.frameMs) ? 0 : Math.min(qs - this.frameMs, 100);
        this.frameMs = qs, qs - this.checkedMs >= 1e3 && (this.checkedMs = qs, this.check(ss, Ms));
        for (const as of this.farms.values()) as.shown && as.running && null !== as.model && Ps > 0 && (as.spin = PJ(as.spin, Ps), as.model.setPose(as.feet, qJ(as.front, as.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ss of this.farms.values()) this.drop(ss);
        this.farms.clear()
      }
      sync() {
        const ss = new Set;
        for (const Ms of this.labels.list()) {
          const qs = mO(Ms);
          if (null === qs) continue;
          ss.add(Ms.key);
          const Ps = this.farms.get(Ms.key);
          if ((null === Ps || void 0 === Ps ? void 0 : Ps.mob) === qs) continue;
          Ps && this.drop(Ps);
          const [as, Ys, bs] = Ms.pos;
          this.farms.set(Ms.key, {
            pos: Ms.pos,
            feet: [as + .5, Ys + 1, bs + .5],
            mob: qs,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Ms, qs] of this.farms) ss.has(Ms) || (this.drop(qs), this.farms.delete(Ms));
        this.checkedMs = -1 / 0
      }
      check(ss, Ms) {
        for (const qs of this.farms.values()) {
          const [Ps, as, Ys] = qs.pos, bs = vB(ss, qs.pos);
          null !== bs && Uq(bs) === es && MJ(qs.pos, Ms, "Air" === vB(ss, [Ps, as + 1, Ys])) ? (qs.running = bs.endsWith("|Running"), qs.front = VO(bs), null === qs.model && (qs.model = ss.createMobModel(qs.mob, sJ(qs.mob)), null === qs.model) || (qs.model.setPose(qs.feet, qJ(qs.front, qs.spin)), qs.shown || (qs.model.setVisible(!0), qs.shown = !0))) : (qs.shown && null !== qs.model && qs.model.setVisible(!1), qs.shown = !1)
        }
      }
      drop(ss) {
        var Ms;
        null === (Ms = ss.model) || void 0 === Ms || Ms.dispose(), ss.model = null, ss.shown = !1
      }
    }
    class YJ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ss) {
        var Ms;
        this.island = ss.baf2ColIsland, this.islandSite = (Ms = ss.baf2ColSite) && 8 === Ms.length ? {
          spawnXZ: [Ms[0], Ms[1]],
          coreXZ: [Ms[2], Ms[3]],
          minXZ: [Ms[4], Ms[5]],
          maxXZ: [Ms[6], Ms[7]]
        } : null, this.views = ss.baf2ColList.map((ss => ({
          entry: dM(ss)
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
        var Ms;
        return null === (Ms = this.views.find((Ms => {
          let {
            entry: qs
          } = Ms;
          return qs.focus[0] === ss[0] && qs.focus[1] === ss[1] + 1 && qs.focus[2] === ss[2]
        }))) || void 0 === Ms ? void 0 : Ms.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ss, Ms) {
        return ov(this.entries(), ss, Ms)
      }
      lookSource() {
        return {
          handles: ss => aP(ss) >= 0 || YP(ss),
          line: (ss, Ms) => this.lookLine(ss, Ms),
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
    const bJ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ss => ss / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ss => [ss, ss + 1, ss + 2, ss, ss + 2, ss + 3]))
    };

    function gJ(ss, Ms, qs, Ps, as, Ys, bs) {
      let gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const vs = Math.cos(gs),
        Fs = Math.sin(gs),
        zs = ss.positions.length / 3,
        {
          positions: Xs,
          indices: ds
        } = bJ;
      for (let os = 0; os < Xs.length; os += 3) {
        const gs = Xs[os] * as,
          zs = Xs[os + 2] * bs;
        ss.positions.push(Ms + gs * vs + zs * Fs, qs + Xs[os + 1] * Ys, Ps - gs * Fs + zs * vs)
      }
      for (const os of ds) ss.indices.push(zs + os)
    }

    function vJ(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Ms < 1 ? {
        rgb: ss,
        alpha: Ms
      } : {
        rgb: ss,
        alpha: 1,
        opaque: !0
      }
    }
    class FJ {
      constructor(ss, Ms) {
        this.style = ss, this.perSource = Ms, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ss) {
        this.sources = ss, 0 === ss.length && (this.budget = 0)
      }
      iX(ss, Ms, qs) {
        const Ps = this.sources.length;
        if (0 !== Ps) {
          var as, Ys;
          this.budget = Math.min(this.budget + (as = Ps, Ys = this.perSource, Math.min(as * Ys, Sv) * Ms), 2);
          for (let Ms = 0; Ms < Ps && this.budget >= 1; Ms++) {
            const Ms = this.sources[this.cursor % Ps];
            this.cursor = (this.cursor + 1) % Ps;
            if (!(Math.max(Math.abs(Ms.x - qs[0]), Math.abs(Ms.y - qs[1]), Math.abs(Ms.z - qs[2])) > 32)) return this.puff(ss, Ms), void this.budget--
          }
        }
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.dispose(), this.particles = null, this.sources = []
      }
      puff(ss, Ms) {
        let {
          x: qs,
          y: Ps,
          z: as,
          h: Ys,
          faces: bs
        } = Ms;
        const gs = function(ss, Ms, qs, Ps, as) {
            const [Ys, bs, gs] = as[Math.floor(Math.random() * as.length)], vs = .04, Fs = (ss, Ms, qs) => ss > 0 ? Ms + qs + vs : ss < 0 ? Ms - vs : Ms + .1, zs = (ss, Ms, qs) => ss > 0 ? Ms + qs + vs : ss < 0 ? Ms - vs : Ms + qs - .1, Xs = [Fs(Ys, ss, 1), Fs(bs, Ms, Ps), Fs(gs, qs, 1)], ds = [zs(Ys, ss, 1), zs(bs, Ms, Ps), zs(gs, qs, 1)];
            return {
              pos: [(Xs[0] + ds[0]) / 2, (Xs[1] + ds[1]) / 2, (Xs[2] + ds[2]) / 2],
              half: [(ds[0] - Xs[0]) / 2, (ds[1] - Xs[1]) / 2, (ds[2] - Xs[2]) / 2],
              out: [Ys, bs, gs]
            }
          }(qs, Ps, as, Ys, bs),
          {
            style: vs
          } = this,
          Fs = this.particles ??= ss.createParticles(aO(vs, Math.ceil(vs.count * Sv * vs.life[1]) + 4), gs);
        Fs.moveTo(gs.pos, gs.half);
        const [zs, Xs, ds] = gs.out, os = vs.spread;
        Fs.setDirections([zs - os, .6 + Xs, ds - os], [zs + os, 1 + Xs, ds + os]), Fs.emit(vs.count)
      }
    }
    const zJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class XJ {
      constructor() {
        this.green = new FJ(Hv.green, Ev), this.pink = new FJ(Hv.pink, cv), this.colliders = [], this.lastMs = 0
      }
      setSources(ss) {
        this.colliders = ss;
        const Ms = [],
          qs = [];
        for (const Ps of ss) {
          const [ss, as, Ys] = Ps.focus;
          Ms.push({
            x: ss,
            y: as - 1,
            z: Ys,
            h: 2,
            faces: zJ
          });
          for (let Ms = 0; Ms < 4; Ms++) {
            if (!Ps.live[Ms]) continue;
            const [ss, as, Ys] = vP(Ps.focus, Ms, jq.LASER_D), [bs, , gs] = gP[Ms], vs = zJ.filter((ss => ss[0] !== bs || ss[2] !== gs || 0 !== ss[1]));
            qs.push({
              x: ss,
              y: as,
              z: Ys,
              h: 1,
              faces: vs
            })
          }
        }
        this.green.setSources(Ms), this.pink.setSources(qs)
      }
      onAfterRender(ss) {
        const Ms = performance.now(),
          qs = 0 === this.lastMs ? 0 : Math.min(Ms - this.lastMs, 250) / 1e3;
        if (this.lastMs = Ms, 0 === this.colliders.length || !ss.particlesEnabled()) return;
        const Ps = ss.getCameraPosition();
        this.green.iX(ss, qs, Ps), this.pink.iX(ss, qs, Ps)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const dJ = 1.04,
      oJ = vJ([1, 120 / 255, 220 / 255]),
      BJ = vJ([1, .25, .25], .35);
    class OJ {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new XJ
      }
      onAfterRender(ss) {
        this.store.version() !== this.builtVersion && this.rebuild(ss);
        const Ms = performance.now();
        for (const qs of this.beams) {
          const Ps = 1 + .35 * Math.sin(Ms / 700 * Math.PI * 2 + qs.phase);
          ss.setGameMesh(qs.mesh, {
            scale: [qs.alongX ? 1 : Ps, Ps, qs.alongX ? Ps : 1]
          })
        }
        this.glow.onAfterRender(ss)
      }
      dispose(ss) {
        this.clear(ss), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ss) {
        this.clear(ss), this.builtVersion = this.store.version();
        const Ms = [];
        for (const {
            entry: qs
          }
          of this.store.colliders()) qs.on && qs.live.some(Boolean) && (this.addBeams(ss, qs), Ms.push(qs)), qs.blockers.length > 0 && this.addMarkers(ss, qs);
        this.glow.setSources(Ms)
      }
      addBeams(ss, Ms) {
        const [qs, Ps, as] = Ms.focus, Ys = Wv - .25, bs = (.25 + Wv) / 2;
        for (let gs = 0; gs < 4; gs++) {
          if (!Ms.live[gs]) continue;
          const [vs, , Fs] = gP[gs], zs = 0 !== vs, Xs = {
            positions: [],
            indices: []
          };
          gJ(Xs, 0, 0, 0, zs ? Ys : .2, .2, zs ? .2 : Ys);
          const ds = [qs + .5 + vs * bs, Ps + .5, as + .5 + Fs * bs],
            os = ss.createGameMesh(Xs, oJ, ds);
          this.meshes.push(os), this.beams.push({
            mesh: os,
            alongX: zs,
            phase: gs * Math.PI / 2
          })
        }
      }
      addMarkers(ss, Ms) {
        const qs = Ms.blockers[0],
          Ps = {
            positions: [],
            indices: []
          };
        for (const [as, Ys, bs] of Ms.blockers) gJ(Ps, as - qs[0] + .5, Ys - qs[1] + .5, bs - qs[2] + .5, dJ, dJ, dJ);
        this.meshes.push(ss.createGameMesh(Ps, BJ, qs))
      }
      clear(ss) {
        for (const Ms of this.meshes) ss.disposeGameMesh(Ms);
        this.meshes = [], this.beams = []
      }
    }
    const JJ = [.56, .83, 1],
      iJ = [1, .73, .08],
      DJ = [1, .25, .25],
      tJ = [.85, .85, .85],
      GJ = [.3, .45, .6];

    function ZJ(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const bs = as / 2,
        gs = as + Ys;
      for (const vs of [-bs, bs])
        for (const as of [-bs, bs]) gJ(ss, Ms, qs + vs, Ps + as, gs, Ys, Ys), gJ(ss, Ms + vs, qs, Ps + as, Ys, gs, Ys), gJ(ss, Ms + vs, qs + as, Ps, Ys, Ys, gs)
    }

    function UJ(ss) {
      return Ms => ss.isBlockInLoadedChunk(Ms[0], Ms[1], Ms[2]) && 0 === ss.getBlockId(Ms[0], Ms[1], Ms[2])
    }

    function QJ(ss) {
      return ss.map((ss => {
        let {
          free: Ms,
          blocked: qs,
          gaps: Ps,
          supports: as
        } = ss;
        return `${Ms.join(";")}|${qs.join(";")}|${Ps.join(";")}|${as.join(";")}`
      })).join("/")
    }

    function WJ(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Ys = Ms[0],
        bs = {
          positions: [],
          indices: []
        };
      for (const [gs, vs, Fs] of Ms) ZJ(bs, gs - Ys[0] + .5, vs - Ys[1] + .5, Fs - Ys[2] + .5, Ps, as);
      return ss.createGameMesh(bs, qs, Ys)
    }
    class EJ {
      constructor(ss) {
        this.store = ss, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ss, Ms, qs) {
        var Ps;
        const as = null === (Ps = ss.DYs(Ms)) || void 0 === Ps ? void 0 : Ps.name;
        if (as !== sP && as !== mq) return void("" !== this.shownKey && this.show(ss, "", []));
        const Ys = performance.now();
        if (Ys - this.lastCheckMs >= 200 && (this.lastCheckMs = Ys, as === sP ? this.check(ss, qs) : this.preview(ss, qs)), this.pulses.length > 0) {
          const Ms = 1 + .12 * Math.sin(Ys / 1e3 * 1.25 * Math.PI * 2),
            qs = [Ms, Ms, Ms];
          for (const Ps of this.pulses) ss.setGameMesh(Ps, {
            scale: qs
          })
        }
      }
      dispose(ss) {
        this.clear(ss), this.shownKey = ""
      }
      check(ss, Ms) {
        const qs = UJ(ss),
          Ps = [];
        for (const {
            entry: Ys
          }
          of this.store.colliders()) {
          Ys.focus.every(((ss, qs) => Math.abs(ss + .5 - Ms[qs]) <= jq.GHOST_REACH)) && Ps.push(Qv(Ys, qs))
        }
        const as = QJ(Ps);
        as !== this.shownKey && this.show(ss, as, Ps)
      }
      preview(ss, Ms) {
        const qs = ss.getTargetedBlock(),
          Ps = qs ? [qs.tJ[0], qs.tJ[1], qs.tJ[2]] : null,
          as = null !== Ps && Ps.every(((ss, qs) => Math.abs(ss + .5 - Ms[qs]) <= 8)),
          Ys = this.store.site(),
          bs = as && Ys ? function(ss, Ms, qs) {
            const Ps = bP(ss);
            if (!Ps.every(Ms)) return null;
            const as = XP(ss, qs);
            return {
              column: Ps,
              spots: Qv({
                focus: Ps[1],
                lasers: [!1, !1, !1, !1],
                open: as,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Ms),
              fits: as.filter(Boolean).length >= jq.MIN_SPOTS
            }
          }(Ps, UJ(ss), Ys) : null,
          gs = bs ? [bs.spots] : [],
          vs = bs ? `preview ${Ps.join(",")}|${bs.fits}|${QJ(gs)}` : "";
        var Fs, zs;
        vs !== this.shownKey && this.show(ss, vs, gs, null !== (Fs = null === bs || void 0 === bs ? void 0 : bs.column) && void 0 !== Fs ? Fs : [], null === (zs = null === bs || void 0 === bs ? void 0 : bs.fits) || void 0 === zs || zs)
      }
      show(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ss), this.shownKey = Ms, Ps.length > 0 && this.meshes.push(WJ(ss, Ps, vJ(as ? tJ : DJ)));
        for (const {
            free: Ys,
            blocked: bs,
            gaps: gs,
            supports: vs
          }
          of qs) {
          for (const [Ms, qs, Ps] of Ys) {
            const as = {
              positions: [],
              indices: []
            };
            ZJ(as, 0, 0, 0);
            const Ys = ss.createGameMesh(as, vJ(JJ), [Ms + .5, qs + .5, Ps + .5]);
            this.meshes.push(Ys), this.pulses.push(Ys)
          }
          bs.length > 0 && this.meshes.push(WJ(ss, bs, vJ(iJ))), gs.length > 0 && this.meshes.push(WJ(ss, gs, vJ(DJ), 1.06, .07)), vs.length > 0 && this.meshes.push(WJ(ss, vs, vJ(GJ)))
        }
      }
      clear(ss) {
        for (const Ms of this.meshes) ss.disposeGameMesh(Ms);
        this.meshes = [], this.pulses = []
      }
    }
    class cJ {
      constructor() {
        this.stored = new Map, this.fb = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ss) {
        if (!ss.baf2TermOpen) return !1;
        ss.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Ms, qs] of ss.baf2TermItems) qs > 0 ? this.stored.set(Ms, qs) : this.stored.delete(Ms);
        if (ss.baf2TermHeld && (this.fb = new Map(ss.baf2TermHeld)), this.pending = this.pending.filter((Ms => Ms.seq > ss.baf2TermAcked)), this.silos = ss.baf2TermSilos, this.readOnly = ss.baf2TermReadOnly, this.pocket = !0 === ss.baf2TermPocket, ss.baf2TermReset) this.resort();
        else {
          const ss = new Set(this.order);
          for (const Ms of this.stored.keys()) ss.has(Ms) || this.order.push(Ms)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ss, Ms) => this.amount(Ms) - this.amount(ss) || ss.localeCompare(Ms))), this.changed()
      }
      take(ss, Ms) {
        const qs = FM(ss, this.amount(Ms));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Ms,
          amount: qs,
          put: !1
        }), this.recents = [Ms, ...this.recents.filter((ss => ss !== Ms))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: Ms
        }
      }
      put(ss, Ms) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Ms,
          amount: FM(ss, this.heldAmount(Ms)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ss,
          baf2TerminalItem: Ms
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
        var Ms;
        let qs = null !== (Ms = this.stored.get(ss)) && void 0 !== Ms ? Ms : 0;
        for (const Ps of this.pending) Ps.item === ss && (qs += Ps.put ? Ps.amount : -Ps.amount);
        return Math.max(0, qs)
      }
      heldAmount(ss) {
        var Ms;
        let qs = null !== (Ms = this.fb.get(ss)) && void 0 !== Ms ? Ms : 0;
        for (const Ps of this.pending) Ps.put && Ps.item === ss && (qs -= Ps.amount);
        return Math.max(0, qs)
      }
      heldItems() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Ms => Ms === ss || this.heldAmount(Ms) > 0))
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
    var SJ = qs(41477);
    const pJ = {
      isBlock: ss => void 0 !== ps.i[ss],
      harvestType: ss => {
        var Ms;
        return null === (Ms = ps.i[ss]) || void 0 === Ms ? void 0 : Ms.harvestType
      },
      harvestLevel: ss => {
        var Ms;
        return null === (Ms = ps.i[ss]) || void 0 === Ms ? void 0 : Ms.harvestLevel
      },
      dropsNothing: ss => {
        var Ms;
        return null === (null === (Ms = ps.i[ss]) || void 0 === Ms ? void 0 : Ms.drops)
      },
      displayName: ss => {
        var Ms;
        return null === (Ms = Sb.p[ss]) || void 0 === Ms ? void 0 : Ms.displayName
      },
      description: ss => {
        var Ms;
        return null === (Ms = Sb.p[ss]) || void 0 === Ms ? void 0 : Ms.description
      },
      harvests: ss => {
        var Ms;
        return null === (Ms = Sb.p[ss]) || void 0 === Ms ? void 0 : Ms.harvests
      },
      level: ss => {
        var Ms;
        return null === (Ms = Sb.p[ss]) || void 0 === Ms ? void 0 : Ms.level
      }
    };

    function HJ(ss, Ms, qs) {
      return function(ss, Ms, qs, Ps) {
        var as, Ys;
        const bs = Ms.split("|")[0],
          gs = ss.isBlock(Ms) ? Ms : ss.isBlock(bs) ? bs : null;
        if (null === gs || "rock" !== ss.harvestType(gs) || ss.dropsNothing(gs) && !SP.has(bs)) return null;
        const vs = qs && "rock" === ss.harvests(qs) ? null !== (as = ss.level(qs)) && void 0 !== as ? as : 0 : null,
          Fs = null !== (Ys = null !== Ps && void 0 !== Ps ? Ps : ss.harvestLevel(gs)) && void 0 !== Ys ? Ys : 0;
        return (null !== vs ? Fs <= vs : 0 === ss.harvestLevel(gs)) ? null : DP(ss, Fs)
      }(pJ, ss, Ms, qs)
    }

    function KJ(ss, Ms) {
      return function(ss, Ms, qs) {
        if (Ms === iP[0]) return [(0, Cs.ve)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Cs.G.whiteUiText)];
        const Ps = qs.split("|")[0],
          as = ss.isBlock(Ps) ? ss.displayName(Ps) : void 0,
          Ys = "string" === typeof as ? as : as && "translationKey" in as ? `$t(${as.translationKey})` : Ps;
        return [(0, Cs.ve)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Ys
          }
        }, Cs.G.whiteUiText), (0, Cs.ve)({
          translationKey: `item:${(0,Cs.Te)(Ms)}`
        }, Cs.G.yellowUiText)]
      }(pJ, ss, Ms)
    }
    const nJ = "buildAFactory2Game:";
    const IJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kJ(ss) {
      return ss.endsWith(" Ore")
    }
    const xJ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      LJ = [],
      TJ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: xJ,
        plan: null,
        atomic: LJ
      },
      lJ = "buildAFactory2Game:",
      AJ = new Set(["Splitter", "Sorting Gate"]),
      fJ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class RJ {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ss, this.planAt = Ms, this.tierOf = qs, this.Jz = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.fb = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = TJ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ss, Ms, qs) {
        var Ps, as, Ys;
        let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const gs = null !== (Ps = null === (as = ss.DYs(Ms)) || void 0 === as ? void 0 : as.name) && void 0 !== Ps ? Ps : null,
          vs = ss.isPlayerCrouching(Ms),
          Fs = 0 === qs ? null : this.resolve(ss, qs),
          zs = null !== Fs && null !== bs && AJ.has(Fs.rootName) && function(ss, Ms) {
            return fJ.some((qs => {
              let [Ps, as] = qs;
              const Ys = ss.getBlockId(Ms[0] + Ps, Ms[1], Ms[2] + as);
              return 0 !== Ys && "Express Belt" === ss.getMetaInfo(Ys).rootName
            }))
          }(ss, bs),
          Xs = this.updatePlan(0 === qs ? null : bs),
          ds = this.tierOf(),
          os = null === bs ? null : (0, SJ.g)(qs),
          Bs = null !== os && null !== bs && (0, SJ.k)(function(ss) {
            return (Ms, qs, Ps) => ss.getBlockId(Ms, qs, Ps)
          }(ss), bs[0], bs[1], bs[2], os),
          Os = this.readAfloat(ss, qs, bs);
        if (qs === this.Jz && Bs === this.missesMaker && Os === this.afloat && gs === this.fb && vs === this.crouching && zs === this.express && ds === this.tier && !Xs && (!this.targetsLive || !this.liveMoved(bs))) return;
        this.Jz = qs, this.missesMaker = Bs, this.afloat = Os, this.fb = gs, this.crouching = vs, this.express = zs;
        const is = zs && Fs ? function(ss) {
          if (null === ss.info) return null;
          return ss.express ??= {
            ...ss.info,
            detail: `${lJ}lookKeepsUpExpress`,
            detailItem: null
          }, ss.express
        }(Fs) : null !== Fs && Bs && null !== os ? this.besideMaker(Fs, qs, os) : null !== Fs && Os ? this.hanging(Fs) : null !== (Ys = null === Fs || void 0 === Fs ? void 0 : Fs.info) && void 0 !== Ys ? Ys : null;
        this.tier = ds;
        const Ds = Fs && is ? function(ss, Ms) {
          var qs, Ps;
          const as = ps.i[ss];
          if (!ss.endsWith(" Ore") || "rock" !== (null === as || void 0 === as ? void 0 : as.harvestType) || 0 === as.harvestLevel) return null;
          const Ys = null !== (qs = as.harvestLevel) && void 0 !== qs ? qs : 0,
            bs = Ms ? Sb.p[Ms] : void 0;
          if ("rock" === (null === bs || void 0 === bs ? void 0 : bs.harvests) && (null !== (Ps = bs.level) && void 0 !== Ps ? Ps : 0) >= Ys) return null;
          const gs = (vs = Ys, DP(pJ, vs));
          var vs;
          if (null === gs) return null;
          const Fs = (0, Ra.d)(gs),
            zs = /^[AEIOU]/.test(gs) ? "An" : "";
          if ("rock" === (null === bs || void 0 === bs ? void 0 : bs.harvests) && Ms) return {
            key: `${lJ}lookToolTooWeak${zs}`,
            fb: (0, Ra.d)(Ms),
            needed: Fs
          };
          return {
            key: gs === iP[0] ? `${lJ}lookNeedAnyPickaxe` : `${lJ}lookNeedPickaxe${zs}`,
            fb: null,
            needed: Fs
          }
        }(Fs.rootName, gs) : null;
        this.targetsLive = !0 === (null === Fs || void 0 === Fs ? void 0 : Fs.live) && null !== bs;
        let ts = null;
        this.targetsLive && Fs && bs && this.live && (this.livePos[0] = bs[0], this.livePos[1] = bs[1], this.livePos[2] = bs[2], this.liveVersion = this.live.version(), ts = this.live.line(Fs.rootName, bs));
        const Gs = null === is ? xJ : function(ss, Ms, qs) {
            const Ps = function(ss, Ms, qs) {
              const Ps = Wq(ss);
              if (null === Ps) return null;
              const as = `${nJ}lookPortMode_${Ps}`,
                Ys = KP(Ms);
              if (Ys && qs) return {
                mode: null,
                detail: as,
                next: `${nJ}lookWrenchPickUp`,
                nextState: null
              };
              const bs = Eq(ss),
                gs = null === bs ? null : Wq(bs);
              return null === gs ? {
                mode: null,
                detail: as,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: as,
                next: Ys ? `${nJ}lookWrenchNext` : `${nJ}lookPortWrench`,
                nextState: `${nJ}lookPortState_${gs}`
              }
            }(ss, Ms, qs);
            if (null !== Ps) return Ps;
            const as = hP(ss, Ms, qs);
            return null === as.mode && null === as.next ? xJ : as
          }(ss.blockIdToBlockName(qs), gs, vs),
          Zs = this.plan,
          Us = Fs && is ? this.rowsOf(Fs.rootName, ds) : LJ,
          Qs = this.snapshot;
        if (!(null === is ? !Qs.visible : Qs.visible && is === Qs.info && (Ws = Ds, Es = Qs.tool, Ws === Es || null !== Ws && null !== Es && Ws.key === Es.key && Ws.fb === Es.fb && Ws.needed === Es.needed) && function(ss, Ms) {
            return ss === Ms || null !== ss && null !== Ms && ss.key === Ms.key && JSON.stringify([ss.params, ss.keys]) === JSON.stringify([Ms.params, Ms.keys])
          }(ts, Qs.live) && function(ss, Ms) {
            return ss.mode === Ms.mode && ss.detail === Ms.detail && ss.next === Ms.next && ss.nextState === Ms.nextState
          }(Gs, Qs.wrench) && tB(Zs, Qs.plan) && Us === Qs.atomic)) {
          var Ws, Es;
          this.snapshot = null === is ? {
            ...Qs,
            visible: !1
          } : {
            info: is,
            visible: !0,
            tool: Ds,
            live: ts,
            wrench: Gs,
            plan: Zs,
            atomic: Us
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = TJ, this.Jz = 0, this.fb = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ss, Ms, qs) {
        if (null === qs || 0 === Ms || !gs() || !kJ(this.resolve(ss, Ms).rootName)) return !1;
        const Ps = `${qs[0]},${qs[1]},${qs[2]},${Ms}`,
          as = performance.now();
        return Ps === this.afloatKey && as - this.afloatAt < yJ ? this.afloat : (this.afloatKey = Ps, this.afloatAt = as, function(ss, Ms) {
          for (const [qs, Ps, as] of IJ) {
            const Ys = Ms(ss[0] + qs, ss[1] + Ps, ss[2] + as);
            if (void 0 === Ys || null !== Ys && !kJ(Ys)) return !1
          }
          return !0
        }(qs, ((Ms, qs, Ps) => function(ss, Ms, qs, Ps) {
          if (!ss.isBlockInLoadedChunk(Ms, qs, Ps)) return;
          const as = ss.getBlockId(Ms, qs, Ps);
          return 0 === as ? null : ss.getMetaInfo(as).rootName
        }(ss, Ms, qs, Ps))))
      }
      liveMoved(ss) {
        var Ms;
        const {
          livePos: qs
        } = this;
        return null === ss || ss[0] !== qs[0] || ss[1] !== qs[1] || ss[2] !== qs[2] || (null === (Ms = this.live) || void 0 === Ms ? void 0 : Ms.version()) !== this.liveVersion
      }
      updatePlan(ss) {
        const Ms = null === ss ? "" : ss.join(","),
          qs = performance.now();
        if (Ms === this.planPos && qs - this.planMs < 250) return !1;
        this.planPos = Ms, this.planMs = qs;
        const Ps = null === ss ? null : this.planAt([ss[0], ss[1], ss[2]]),
          as = !tB(Ps, this.plan);
        return this.plan = Ps, as
      }
      besideMaker(ss, Ms, qs) {
        let {
          info: Ps
        } = ss;
        if (null === Ps) return null;
        let as = this.besideMakerById.get(Ms);
        if (void 0 === as) {
          const ss = "cryo" === qs ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          as = {
            ...Ps,
            detail: `${lJ}${ss}`,
            detailItem: null
          }, this.besideMakerById.set(Ms, as)
        }
        return as
      }
      hanging(ss) {
        let {
          info: Ms,
          rootName: qs
        } = ss;
        if (null === Ms) return null;
        let Ps = this.afloatByRoot.get(qs);
        return void 0 === Ps && (Ps = {
          ...Ms,
          detail: `${lJ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(qs, Ps)), Ps
      }
      rowsOf(ss, Ms) {
        if (null === Ms) return LJ;
        const qs = `${ss}|${Ms}`;
        let Ps = this.rowsByKey.get(qs);
        if (void 0 === Ps) {
          const as = function(ss, Ms) {
            var qs;
            if (!(ss in EM)) return [];
            const Ps = null !== (qs = cM[ss]) && void 0 !== qs ? qs : [],
              as = new Map;
            for (const bs of QY(ss, Ms))
              if ((Ps.includes(bs) || UY(bs.output) && GY(bs.output) > YM(ss)) && GY(bs.output) <= Ms) {
                var Ys;
                const ss = null !== (Ys = as.get(bs.output)) && void 0 !== Ys ? Ys : [];
                ss.push(bs.input), as.set(bs.output, ss)
              } return EY([...as], (ss => {
              let [Ms] = ss;
              return -GY(Ms)
            })).map((ss => {
              let [Ms, qs] = ss;
              return {
                output: Ms,
                inputs: qs
              }
            }))
          }(ss, Ms);
          Ps = as.length > 0 ? as : LJ, this.rowsByKey.set(qs, Ps)
        }
        return Ps
      }
      resolve(ss, Ms) {
        const {
          rootId: qs,
          rootName: Ps
        } = ss.getMetaInfo(Ms), as = (0, bq.k)(Ps) ? Ms : qs;
        let Ys = this.byRootId.get(as);
        const bs = gs();
        if (void 0 === Ys || Ys.nuclear !== bs) {
          var vs;
          const qs = function(ss) {
            return EP(pJ, ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss)
          }(Ps, ss.blockIdToBlockName(Ms));
          Ys = {
            info: qs,
            rootName: Ps,
            live: null !== qs && !0 === (null === (vs = this.live) || void 0 === vs ? void 0 : vs.handles(Ps)),
            nuclear: bs
          }, this.byRootId.set(as, Ys)
        }
        return Ys
      }
    }
    const yJ = 500;
    const CJ = (0, Ps.memo)((function(ss) {
        var Ms, qs;
        let {
          store: as
        } = ss;
        const {
          t: Ys
        } = (0, oa.H)(), [bs, gs] = (0, Ps.useState)((() => as.get()));
        (0, Ps.useEffect)((() => (gs(as.get()), as.subscribe((() => {
          gs(as.get())
        })))), [as]);
        const {
          openInGameMenuName: vs,
          openEverythingMenuName: Fs,
          isTouchScreen: zs
        } = (0, ba.p)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Xs,
          tool: ds,
          live: os,
          wrench: Bs,
          atomic: Os
        } = bs, is = bs.visible && null === vs && null === Fs;
        if (null === Xs) return null;
        const Ds = null !== Bs.detail ? Ys(Bs.detail) : null !== (Ms = bs.plan) && void 0 !== Ms && Ms.ctrl ? Ys("buildAFactory2Game:lookPlanCtrl") : null !== Xs.detail ? Ys(Xs.detail, null === Xs.detailItem ? void 0 : {
          item: Ys(Xs.detailItem)
        }) : null;
        return (0, gY.jsxs)("div", {
          className: Fa()("Baf2LookTarget", {
            Visible: is
          }),
          "aria-hidden": !is,
          children: [(0, gY.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Ys(Xs.name)
          }), null !== bs.plan && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ys(bs.plan.key, {
              kind: Ys(bs.plan.kindKey),
              w: String(bs.plan.w),
              h: String(bs.plan.h),
              d: String(bs.plan.d),
              count: String(bs.plan.count)
            })
          }), void 0 !== (null === (qs = bs.plan) || void 0 === qs ? void 0 : qs.why) && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Ys(bs.plan.why)
          }), null !== Bs.mode && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ys(Bs.mode)
          }), null !== ds ? (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Ys(ds.key, {
              item: Ys(ds.needed),
              fb: null === ds.fb ? "" : Ys(ds.fb)
            })
          }) : null !== os ? (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ys(os.key, Kv(Ys, os))
          }) : null !== Ds && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ds
          }), Os.length > 0 && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ys("buildAFactory2Game:lookAtomicRecipes", {
              list: Os.map((ss => {
                let {
                  output: Ms,
                  inputs: qs
                } = ss;
                const Ps = qs.length > 1 ? ` ${Ys("buildAFactory2Game:recipeMore",{count:String(qs.length-1)})}` : "";
                return `${Ys((0,Ra.d)(qs[0]))}${Ps} \u2192 ${Ys((0,Ra.d)(Ms))}`
              })).join(", ")
            })
          }), null !== Bs.next && (0, gY.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ys(Bs.next, {
              state: null === Bs.nextState ? "" : Ys(Bs.nextState),
              use: Ys(zs ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      eJ = [],
      hJ = [
        [0, -1, 0]
      ];

    function NJ(ss) {
      const Ms = [ss];
      for (let qs = 1; qs <= 4; qs++) qs > 1 && Ms.push(`${ss}|meta|rot${qs}`), Ms.push(`${ss}|meta|rot${qs}|Running`);
      return Ms
    }

    function uJ(ss, Ms) {
      return [Math.floor(ss[0] / Ms), Math.floor(ss[1] / Ms), Math.floor(ss[2] / Ms)]
    }

    function VJ(ss, Ms, qs) {
      return `${ss},${Ms},${qs}`
    }

    function wJ(ss) {
      const Ms = ss.split("|")[0];
      if (!Mq(Ms)) return eJ;
      const qs = EM[Ms];
      if (NM(qs)) return hJ;
      const Ps = VO(ss);
      return uM(qs) ? [
        [-Ps[0], -Ps[1], -Ps[2]]
      ] : za(qs) ? function(ss, Ms) {
        const qs = ss[0] - 2 * Ms[0],
          Ps = ss[2] - 2 * Ms[2],
          as = [];
        for (let Ys = -1; Ys <= 1; Ys++)
          for (let Ms = -1; Ms <= 1; Ms++) as.push([qs + Ys, ss[1], Ps + Ms]);
        return as
      }([0, 0, 0], Ps) : eJ
    }
    const rJ = [.5, .5, .5],
      jJ = [.2, .8, .3],
      mJ = [.45, 1, .5];
    class si {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ss) {
        this.indexed = !0;
        for (const Ms of tM)
          for (const qs of NJ(Ms)) {
            const Ms = ss.blockNameToBlockId(qs, !0),
              Ps = wJ(qs);
            null !== Ms && Ps.length > 0 && (this.offsetsList.push(Ps), this.offsetsIndexById[Ms] = this.offsetsList.length)
          }
      }
      onAfterRender(ss, Ms) {
        this.indexed || this.index(ss);
        const qs = performance.now();
        if (qs - this.lastCheckMs < 100) return;
        this.lastCheckMs = qs, this.checks++;
        const Ps = Co.f.bX,
          [as, Ys, bs] = uJ(Ms, Ps);
        let gs = !1;
        const vs = [];
        let Fs = 0;
        for (let zs = as - 2; zs <= as + 2; zs++)
          for (let Ms = Ys - 1; Ms <= Ys + 1; Ms++)
            for (let as = bs - 2; as <= bs + 2; as++) {
              const Ys = Fs++,
                bs = VJ(zs, Ms, as),
                Xs = ss.getChunkVersion(zs, Ms, as);
              let ds = this.chunks.get(bs);
              null !== Xs ? (ds || (ds = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(bs, ds)), ds.seenAt = this.checks, ds.checkedVersion !== Xs && (ds.checkedVersion = Xs, gs = !0), ds.scannedVersion !== Xs && qs - ds.scannedAt >= 500 && vs.push({
                slot: Ys,
                entry: ds,
                origin: [zs * Ps, Ms * Ps, as * Ps]
              })) : (gs ||= void 0 !== ds, this.chunks.delete(bs))
            }
        this.scanDue(ss, vs) && (gs = !0);
        for (const [zs, Xs] of this.chunks) Xs.seenAt !== this.checks && (gs ||= Xs.machines.length > 0, this.chunks.delete(zs));
        for (const zs of this.chunks.values())
          for (const [Ms, qs, Ps] of zs.cellChunks)(Math.abs(Ms - as) > 2 || Math.abs(qs - Ys) > 1 || Math.abs(Ps - bs) > 2) && this.watchCellChunk(ss, Ms, qs, Ps) && (gs = !0);
        for (const [zs, Xs] of this.cellChunks) Xs.seenAt !== this.checks && this.cellChunks.delete(zs);
        gs && this.refresh(ss)
      }
      dispose(ss) {
        this.clearMeshes(ss), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ss, Ms) {
        const qs = Math.max(Ms.findIndex((ss => {
          let {
            slot: Ms
          } = ss;
          return Ms >= this.scanFrom
        })), 0);
        let Ps = 96;
        for (let as = 0; as < Ms.length; as++) {
          const {
            slot: Ys,
            entry: bs,
            origin: gs
          } = Ms[(qs + as) % Ms.length];
          if (Ps -= this.scan(ss, bs, gs), Ps <= 0) {
            this.scanFrom = Ys + 1;
            break
          }
        }
        return Ms.length > 0
      }
      scan(ss, Ms, qs) {
        let [Ps, as, Ys] = qs;
        const bs = Co.f.bX,
          gs = this.hits;
        gs.length = 0;
        const vs = ss.scanBlocks(Ps, as, Ys, Ps + bs, as + bs, Ys + bs, this.offsetsIndexById, gs),
          Fs = [];
        for (let zs = 0; zs < gs.length; zs += 4) Fs.push({
          pos: [gs[zs], gs[zs + 1], gs[zs + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[gs[zs + 3]] - 1]
        });
        return Ms.machines = Fs, Ms.cellChunks = function(ss, Ms) {
          const qs = new Set,
            Ps = [];
          for (const {
              pos: as,
              offsets: Ys
            }
            of ss)
            for (const [ss, bs, gs] of Ys) {
              const Ys = uJ([as[0] + ss, as[1] + bs, as[2] + gs], Ms),
                vs = VJ(...Ys);
              qs.has(vs) || (qs.add(vs), Ps.push(Ys))
            }
          return Ps
        }(Fs, bs), Ms.scannedVersion = Ms.checkedVersion, Ms.scannedAt = performance.now(), Math.max(vs, 1)
      }
      watchCellChunk(ss, Ms, qs, Ps) {
        const as = VJ(Ms, qs, Ps),
          Ys = ss.getChunkVersion(Ms, qs, Ps),
          bs = this.cellChunks.get(as);
        return null === Ys ? this.cellChunks.delete(as) : (null === bs || void 0 === bs ? void 0 : bs.version) === Ys ? (bs.seenAt = this.checks, !1) : (this.cellChunks.set(as, {
          version: Ys,
          seenAt: this.checks
        }), !0)
      }
      refresh(ss) {
        const Ms = function(ss, Ms) {
            const qs = new Set,
              Ps = [];
            for (const {
                pos: as,
                offsets: Ys
              }
              of ss)
              for (const [ss, bs, gs] of Ys) {
                const Ys = as[0] + ss,
                  vs = as[1] + bs,
                  Fs = as[2] + gs,
                  zs = `${Ys},${vs},${Fs}`;
                qs.has(zs) || (qs.add(zs), Ms(Ys, vs, Fs) && Ps.push([Ys, vs, Fs]))
              }
            return Ps
          }([...this.chunks.values()].flatMap((ss => ss.machines)), ((Ms, qs, Ps) => ss.isBlockInLoadedChunk(Ms, qs, Ps) && 0 === ss.getBlockId(Ms, qs, Ps))),
          qs = Ms.join(";");
        qs !== this.shownKey && (this.shownKey = qs, this.clearMeshes(ss), Ms.length > 0 && (this.meshes = [this.build(ss, Ms, !1), this.build(ss, Ms, !0)]))
      }
      build(ss, Ms, qs) {
        const Ps = Ms[0],
          as = [],
          Ys = [];
        for (const [bs, gs, vs] of Ms)(0, eo.f)(as, Ys, [bs - Ps[0] + .5, gs - Ps[1] + .5, vs - Ps[2] + .5], rJ, qs);
        return ss.createGameMesh({
          positions: as,
          indices: Ys
        }, {
          rgb: qs ? mJ : jJ,
          alpha: .4
        }, Ps)
      }
      clearMeshes(ss) {
        for (const Ms of this.meshes) ss.disposeGameMesh(Ms);
        this.meshes = []
      }
    }
    const Mi = 1 / .6,
      qi = 200,
      Pi = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      ai = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Yi = 2 * Math.PI / 3;
    class bi {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pi;
        this.style = ss, this.particles = null, this.points = new Float32Array(800), this.budget = qi, this.lastMs = 0
      }
      static blade() {
        return new bi(ai)
      }
      CJ(ss, Ms) {
        const qs = Math.min(Ms.arcStruck, Ms.arcPoints.length);
        this.draw(ss, [Ms.arcFrom, ...Ms.arcPoints], Ms.arcPoints.slice(0, qs))
      }
      onBlade(ss, Ms) {
        const [qs, Ps, as] = Ms.bladeCentre, [Ys, bs] = Ms.bladeFacing, gs = qs - 1.5 * Ys, vs = as - 1.5 * bs, Fs = Math.atan2(bs, Ys), zs = [];
        for (let Xs = 0; Xs <= 8; Xs++) {
          const ss = Fs - Yi / 2 + Yi * Xs / 8;
          zs.push([gs + 2.5 * Math.cos(ss), Ps, vs + 2.5 * Math.sin(ss)])
        }
        this.draw(ss, zs, Ms.bladeStruck)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
      draw(ss, Ms, qs) {
        if (!ss.particlesEnabled() || Ms.length < 2) return;
        const Ps = performance.now();
        this.budget = Math.min(qi, this.budget + (Ps - this.lastMs) / 1e3 * qi), this.lastMs = Ps;
        const as = [];
        let Ys = 0,
          bs = Ms[0];
        for (const Ds of Ms.slice(1)) {
          const ss = Math.min(48, Math.round(Math.hypot(Ds[0] - bs[0], Ds[1] - bs[1], Ds[2] - bs[2]) * this.style.perBlock));
          as.push([bs, Ds, ss]), Ys += ss, bs = Ds
        }
        const gs = qs.length;
        Ys += 10 * gs;
        const vs = Ys > this.budget ? this.budget / Ys : 1;
        if (0 === Ys || vs * Ys < 1) return;
        const Fs = Ms[0],
          [zs, Xs, ds] = Fs,
          os = this.points;
        let Bs = 0;
        const Os = (ss, Ms, qs, Ps) => {
          const as = 4 * Bs;
          os[as] = ss - zs, os[as + 1] = Ms - Xs, os[as + 2] = qs - ds, os[as + 3] = Ps, Bs++
        };
        as.forEach(((ss, Ms) => {
          let [qs, Ps, as] = ss;
          const Ys = Math.min(Math.floor(as * vs), qi - Bs),
            bs = Math.hypot(Ps[0] - qs[0], Ps[1] - qs[1], Ps[2] - qs[2]),
            gs = 0 === Ms && bs > 0 ? Math.min(.5, .1 * bs) / bs : 0;
          for (let vs = 0; vs < Ys; vs++) {
            const ss = gs + (vs + .5) / Ys * (1 - gs);
            Os(qs[0] + (Ps[0] - qs[0]) * ss, qs[1] + (Ps[1] - qs[1]) * ss, qs[2] + (Ps[2] - qs[2]) * ss, .15)
          }
        }));
        const is = Math.floor(10 * vs);
        for (let Ds = 0; Ds < gs; Ds++) {
          const [ss, Ms, Ps] = qs[Ds];
          for (let qs = 0; qs < is && Bs < qi; qs++) Os(ss, Ms, Ps, 2.5)
        }
        this.budget -= Bs, this.particles ??= ss.createParticles(function(ss) {
          const [Ms, qs] = ss.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ss.life[0] / Mi,
            maxLifeTime: ss.life[1] / Mi,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Ms[0], Ms[1], Ms[2], 1],
              maxColor: [qs[0], qs[1], qs[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Ms[0], Ms[1], Ms[2], 0],
              maxColor: [qs[0], qs[1], qs[2], 0]
            }],
            blendMode: Xg.c.Add
          }
        }(this.style), {
          pos: Fs
        }), this.particles.emitPoints(Fs, os, Bs)
      }
    }
    const gi = new Set(["Sky Spring"]);

    function vi(ss, Ms, qs) {
      const Ps = ss.split("|")[0];
      return "Air" !== Ms || qs || ! function(ss) {
        const Ms = ss.split("|")[0];
        return void 0 !== jM[Ms] || gi.has(Ms)
      }(Ps) ? null : ss
    }
    class Fi {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ss) {
        const Ms = ss - this.lastTapAt >= 300;
        return this.lastTapAt = ss, Ms
      }
    }
    class zi {
      constructor() {
        this.presses = new Fi, this.predicted = null
      }
      tap(ss, Ms) {
        const qs = this.presses.isNewPress(Ms);
        return qs && (this.predicted = {
          station: ss,
          at: Ms
        }), qs
      }
      consumeServerOpen(ss, Ms) {
        const qs = this.predicted;
        return !(null === qs || qs.station !== ss || Ms - qs.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Xi {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ss, Ms) {
        return ss && (this.thrustAt = Ms), Ms - this.thrustAt < 200
      }
    }
    const di = [.1, .05, .1],
      oi = {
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
        blendMode: Xg.c.OneOne
      };
    class Bi {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Xi, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      CJ(ss, Ms) {
        for (const [qs, Ps] of Ms.baf2JetFlames) ss.isLocalPlayer(qs) || (Ps ? this.lit.add(qs) : this.lit.delete(qs))
      }
      onAfterRender(ss, Ms) {
        const qs = performance.now(),
          Ps = this.hold.lit(this.selfThrusting(ss, Ms), qs);
        for (const [as, Ys] of this.flames)(as === Ms ? Ps : this.lit.has(as)) || this.setEmitting(Ys, !1), as === Ms || ss.getPositionView(as) ? !Ys.emitting && qs - Ys.offAt >= 1300 && (Ys.particles.stop(), this.flames.delete(as)) : (Ys.particles.dispose(), this.flames.delete(as), this.lit.delete(as));
        Ps && this.draw(ss, Ms, Ms);
        for (const as of this.lit) this.draw(ss, Ms, as)
      }
      dispose() {
        for (const ss of this.flames.values()) ss.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ss, Ms) {
        var qs;
        const Ps = ss.getLocalPlayerMovement();
        return !!Ps && (null !== (as = {
          option: null !== (qs = ss.getClientOption(Ms, "jumpHoldThrust")) && void 0 !== qs ? qs : null,
          jumping: Ps.jumpHeld,
          onGround: Ps.onGround,
          alive: ss.isAlive(Ms)
        }).option && as.option.maxUpSpeed >= 0 && as.jumping && !as.onGround && as.alive);
        var as
      }
      draw(ss, Ms, qs) {
        var Ps, as;
        const Ys = this.pos;
        if (!ss.readDrawnPosition(qs, Ys)) return;
        const bs = ss.readDrawnPosition(Ms, this.camera) ? this.camera : Ys;
        if (!((Ys[0] - bs[0]) ** 2 + (Ys[1] - bs[1]) ** 2 + (Ys[2] - bs[2]) ** 2 < 1600) || !ss.particlesEnabled()) {
          const ss = this.flames.get(qs);
          return void(ss && this.setEmitting(ss, !1))
        }
        const gs = null !== (Ps = this.flames.get(qs)) && void 0 !== Ps ? Ps : this.create(ss, qs, Ys),
          vs = null !== (as = ss.getDrawnHeading(qs)) && void 0 !== as ? as : 0,
          Fs = this.at;
        Fs[0] = Ys[0] - .35 * Math.sin(vs), Fs[1] = Ys[1] + 1.05, Fs[2] = Ys[2] - .35 * Math.cos(vs), gs.particles.moveTo(Fs), this.setEmitting(gs, !0)
      }
      setEmitting(ss, Ms) {
        ss.emitting !== Ms && (ss.emitting = Ms, Ms || (ss.offAt = performance.now()), ss.particles.setEmitRate(Ms ? 60 : 0))
      }
      create(ss, Ms, qs) {
        const Ps = {
          particles: ss.createParticles(oi, {
            pos: qs,
            half: di
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Ms, Ps), Ps
      }
    }

    function Oi(ss) {
      return "Reactor Frame" === Vq("reactor", ss)
    }

    function Ji(ss) {
      return Hq("reactor", ss) && !Oi(ss) && (ss.startsWith("Reactor Glass") || ss.startsWith("Reactor Port"))
    }
    const ii = "baf2Goal";
    class Di {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [ta.l.subscribe("setDirectionArrow", (ss => {
          let {
            id: Ms,
            position: qs
          } = ss;
          Ms === ii && (this.goal = qs, this.checkedAt = -1 / 0)
        })), ta.l.subscribe("clearDirectionArrow", (ss => {
          let {
            id: Ms
          } = ss;
          null !== Ms && Ms !== ii || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ss of this.subs) ta.l.unsubscribe(ss)
      }
      sideOf(ss, Ms, qs, Ps) {
        const as = this.goal;
        if (!as) return 0;
        qs - this.checkedAt > 1e3 && (this.checkedAt = qs, this.open = function(ss, Ms) {
          const [qs, Ps, as] = ss.map(Math.floor);
          if (!Ji(Ms(qs, Ps, as))) return null;
          for (const [Ys, bs] of [
              [1, 0],
              [0, 1]
            ]) {
            const ss = Ms(qs + Ys, Ps, as + bs),
              gs = Ms(qs - Ys, Ps, as - bs);
            if (Oi(gs) && Ji(ss)) return [Ys, 0, bs];
            if (Oi(ss) && Ji(gs)) return [0 - Ys, 0, 0 - bs]
          }
          return null
        }(as, ((Ms, qs, Ps) => ss.blockIdToBlockName(ss.getBlockId(Ms, qs, Ps)))));
        const Ys = this.open;
        if (!Ys) return 0;
        const bs = Ps(as);
        if (Math.abs(bs.x - Ms.x) > .05 || Math.abs(bs.y - Ms.y) > .05) return 0;
        const gs = Ps([as[0] + Ys[0], as[1], as[2] + Ys[2]]).x - bs.x;
        return Math.abs(gs) < .3 ? 0 : gs > 0 ? 1 : -1
      }
    }
    class ti {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Di, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.kB = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.pG = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ss => {
          for (const Ms of ss) Ms.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Ms.target, Ms.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.kB || this.clear()
        }, window.addEventListener("resize", this.pG)
      }
      onAfterRender(ss, Ms) {
        var qs;
        this.api = ss, this.project = null !== (qs = null === Ms || void 0 === Ms ? void 0 : Ms.projectWorldPosToScreenPos) && void 0 !== qs ? qs : null, this.queued || this.kB || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.kB = !0;
        for (const ss of this.moved.keys()) ss.style.transform = "";
        this.moved.clear();
        for (const ss of this.sideLabels.keys()) ss.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.pG)
      }
      clear() {
        for (const Ys of this.moved.keys()) Ys.isConnected || this.moved.delete(Ys);
        for (const Ys of this.sideLabels.keys()) Ys.isConnected || this.sideLabels.delete(Ys);
        if (0 === this.arrows.length) return;
        const ss = performance.now(),
          Ms = ss - this.refreshedAt > 1e3;
        Ms && (this.refreshedAt = ss, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const qs = this.trackerBox(),
          Ps = this.barsBox(),
          as = this.toastBox(Ms);
        (qs || Ps || as) && Ms && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Ys = 0; Ys < this.arrows.length; Ys++) {
          const Ms = this.arrows[Ys];
          this.labelOffsets.set(Ms, this.runLabelAside(Ms, ss));
          const bs = (qs ? this.shiftLeftOf(Ms, qs) : 0) || this.shiftOnScreen(Ms),
            gs = Math.min(Ps ? this.liftAbove(Ms, Ps, bs) : 0, as ? this.liftAbove(Ms, as, bs) : 0),
            vs = this.moved.get(Ms);
          if (0 !== bs || 0 !== gs) {
            const ss = 0 === gs ? `translateX(${bs}px)` : `translate(${bs}px, ${gs}px)`;
            vs !== ss && (Ms.style.transform = ss, this.moved.set(Ms, ss))
          } else void 0 !== vs && (Ms.style.transform = "", this.moved.delete(Ms))
        }
      }
      trackerBox() {
        var ss, Ms;
        const qs = null !== (ss = this.tracker) && void 0 !== ss && ss.isConnected ? this.tracker : null !== (Ms = this.trackers[0]) && void 0 !== Ms ? Ms : null;
        if (qs !== this.tracker && this.watch(qs), this.boxStale && qs) {
          var Ps, as, Ys;
          this.boxStale = !1;
          const ss = qs.closest(".NoRoom") ? null : qs.getBoundingClientRect(),
            Ms = ss && ss.width > 0 ? null === (Ps = this.hud) || void 0 === Ps ? void 0 : Ps.getBoundingClientRect() : void 0,
            bs = ss && Ms ? Math.max(ss.top, Ms.top) : null !== (as = null === ss || void 0 === ss ? void 0 : ss.top) && void 0 !== as ? as : 0,
            gs = ss && Ms ? Math.min(ss.bottom, Ms.bottom) : null !== (Ys = null === ss || void 0 === ss ? void 0 : ss.bottom) && void 0 !== Ys ? Ys : 0;
          this.box = ss && ss.width > 0 && gs > bs ? {
            left: ss.left,
            top: bs,
            right: ss.right,
            bottom: gs
          } : null
        }
        return qs ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ss;
          this.barsStale = !1;
          const Ms = null === (ss = this.statBars[0]) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
          this.bars = Ms && Ms.width > 0 && Ms.height > 0 ? {
            left: Ms.left,
            top: Ms.top,
            right: Ms.right,
            bottom: Ms.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ss) {
        var Ms;
        const qs = null !== (Ms = this.toasts[0]) && void 0 !== Ms ? Ms : null;
        if (qs !== this.toastEl || ss && qs) {
          this.toastEl = qs;
          const ss = null === qs || void 0 === qs ? void 0 : qs.getBoundingClientRect();
          this.toast = ss && ss.width > 0 && ss.height > 0 ? {
            left: ss.left,
            top: ss.top,
            right: ss.right,
            bottom: ss.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ss, Ms, qs) {
        var Ps;
        const as = this.anchorOf(ss);
        if (!as) return 0;
        const Ys = as.x + qs + (null !== (Ps = this.labelOffsets.get(ss)) && void 0 !== Ps ? Ps : 0),
          {
            halfWidth: bs,
            labelled: gs
          } = this.extentOf(ss),
          vs = as.y + this.em * (gs ? 6.2 : 3);
        return vs < Ms.top - 6 || Ys + bs < Ms.left - 6 || Ys - bs > Ms.right + 6 ? 0 : Ms.top - 6 - vs
      }
      watch(ss) {
        var Ms, qs;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Ms = this.hud) || void 0 === Ms || Ms.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ss, this.hud = null !== (qs = null === ss || void 0 === ss ? void 0 : ss.closest(".Baf2QuestHud")) && void 0 !== qs ? qs : null, this.box = null, this.boxStale = !0, ss && this.sizes.observe(ss), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ss, Ms) {
        var qs;
        const Ps = this.anchorOf(ss);
        if (!Ps) return 0;
        const {
          y: as
        } = Ps, Ys = Ps.x + (null !== (qs = this.labelOffsets.get(ss)) && void 0 !== qs ? qs : 0), bs = this.em, {
          halfWidth: gs,
          labelled: vs
        } = this.extentOf(ss), Fs = as - bs, zs = Ys + gs;
        return as + bs * (vs ? 6.2 : 3) < Ms.top || Fs > Ms.bottom || zs < Ms.left - 6 || Ys - gs > Ms.right ? 0 : Math.max(Ms.left - 6 - zs, 6 - (Ys - gs))
      }
      shiftOnScreen(ss) {
        var Ms;
        const qs = this.anchorOf(ss);
        if (!qs) return 0;
        const {
          halfWidth: Ps
        } = this.extentOf(ss), as = qs.x + (null !== (Ms = this.labelOffsets.get(ss)) && void 0 !== Ms ? Ms : 0), Ys = as + Ps - (this.innerWidth - 6);
        return Ys > 0 ? -Ys : Math.max(0, 6 - (as - Ps))
      }
      runLabelAside(ss, Ms) {
        var qs;
        let Ps = null;
        for (let bs = 0; bs < ss.children.length; bs++) ss.children[bs].classList.contains("DirectionArrowLabel") && (Ps = ss.children[bs]);
        if (!Ps) return 0;
        const as = ss.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ss) : null,
          Ys = (as && this.api ? this.side.sideOf(this.api, {
            x: as.x / this.innerWidth * 100,
            y: as.y / this.innerHeight * 100
          }, Ms, this.project) : 0) * this.halfWidthOf(Ps);
        return Ys !== (null !== (qs = this.sideLabels.get(Ps)) && void 0 !== qs ? qs : 0) && (Ps.style.transform = 0 === Ys ? "" : `translateX(-50%) translateX(${Ys}px)`, 0 === Ys ? this.sideLabels.delete(Ps) : this.sideLabels.set(Ps, Ys)), Ys
      }
      extentOf(ss) {
        let Ms = this.em,
          qs = !1;
        for (let Ps = 0; Ps < ss.children.length; Ps++) {
          const as = ss.children[Ps],
            Ys = as.classList.contains("DirectionArrowLabel");
          qs ||= Ys, (Ys || as.classList.contains("DirectionArrowDistance")) && (Ms = Math.max(Ms, this.halfWidthOf(as)))
        }
        return {
          halfWidth: Ms,
          labelled: qs
        }
      }
      halfWidthOf(ss) {
        let Ms = this.halfWidths.get(ss);
        return void 0 === Ms && (Ms = ss.offsetWidth / 2, this.halfWidths.set(ss, Ms), this.sizes.observe(ss), this.labels.add(ss)), Ms
      }
      forgetGoneLabels() {
        for (const ss of this.labels) ss.isConnected || (this.sizes.unobserve(ss), this.halfWidths.delete(ss), this.labels.delete(ss))
      }
      anchorOf(ss) {
        const Ms = ss.style.translate,
          qs = this.anchors.get(ss);
        if (qs && qs.translate === Ms && qs.innerWidth === this.innerWidth && qs.innerHeight === this.innerHeight) return qs;
        const Ps = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Ms);
        if (!Ps) return null;
        const as = {
          translate: Ms,
          x: parseFloat(Ps[1]) / 100 * this.innerWidth,
          y: parseFloat(Ps[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ss, as), as
      }
    }
    const Gi = "Baf2ArrowText";

    function Zi(ss, Ms) {
      const qs = ss.rows.find((ss => ss.current));
      return Ks(ss.tutorial) && null !== qs && void 0 !== qs && qs.item && Ka(qs) && cs(qs.item).includes(Ms) ? qs.item : null
    }
    const Ui = new class {
      constructor(ss) {
        this.select = ss, this.picks = new Map
      }
      open(ss, Ms, qs) {
        const Ps = Zi(Ms, ss);
        null !== Ps && this.Jo(ss, Ps, qs)
      }
      follow(ss, Ms) {
        if (gs())
          for (const [qs, {
              item: Ps,
              had: as
            }] of this.picks) {
            const Ys = Zi(ss, qs);
            Ys !== Ps && (null !== Ys && Ms(Ps) > as ? this.Jo(qs, Ys, Ms) : this.picks.delete(qs))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Jo(ss, Ms, qs) {
        this.picks.set(ss, {
          item: Ms,
          had: qs(Ms)
        }), this.select(ss, Ms)
      }
    }(Ga.o);

    function Qi(ss) {
      return Ms => {
        let qs = 0;
        for (const Ps of ss.getInventoryItems())(null === Ps || void 0 === Ps ? void 0 : Ps.name) === Ms && (qs += null === Ps.amount ? 1 : Math.max(Ps.amount, 0));
        return qs
      }
    }

    function Wi(ss, Ms, qs, Ps) {
      ss.getClientOption(Ms, "canCraft") && "inventory" !== ba.d.get("openInGameMenuName") && (Ui.open(qs, Ps.get(), Qi(ss)), ta.l.ez("toggleMenu", `inventory|${qs}`))
    }
    let Ei = null,
      ci = !1;

    function Si(ss) {
      const Ms = (0, bY.d)();
      ss === Ei && Ms === ci || (Ei = ss, ci = Ms, (0, Ga.r)(function(ss, Ms) {
        const qs = new Map;
        for (let Ps = ss + 1; Ps <= as.length; Ps++) {
          const as = cY(Ps, ss, Ms);
          if (as)
            for (const Ms of Ds(Ps).unlocks) qs.set(Ms, {
              ...as,
              stepsAway: Ps - ss
            })
        }
        return qs
      }(ss, Ms)))
    }

    function Hi() {
      return (0, Ga.u)(EY(Object.keys(Es), GY)), () => {
        (0, Ga.u)([])
      }
    }

    function Ki(ss, Ms, qs) {
      var Ps, as;
      const Ys = ss.getTargetedBlock();
      if (!Ys || ! function(ss, Ms, qs) {
          if ("Chest" !== Ms) return !1;
          const Ps = ss.split("|")[0];
          if (!Mq(Ps) || 0 === EM[Ps].outputSlots.length) return !1;
          const as = VO(ss);
          return qs[0] === as[0] && qs[1] === as[1] && qs[2] === as[2]
        }(qs, null === (Ps = ss.DYs(Ms)) || void 0 === Ps ? void 0 : Ps.name, Ys.normal)) return !1;
      const [bs, gs, vs] = Ys.tJ, Fs = ss.getBlockId(bs, gs, vs);
      return 0 === Fs || !0 === (null === (as = ps.i[Fs]) || void 0 === as ? void 0 : as.canBePlacedOver)
    }
    var ni = qs(39251);
    const Ii = new Set(gq.d);
    class ki {
      constructor(ss) {
        this.toasts = ss, this.lastAt = -1 / 0
      }
      onAltAction(ss, Ms, qs) {
        const Ps = ss.getTargetedBlock();
        if (!Ps || function(ss) {
            const Ms = ss.split("|")[0];
            return Mq(Ms) || null !== OP(Ms) || Qs(Ms) || gq.d.includes(Ms)
          }(qs) && !Ii.has(qs.split("|")[0])) return;
        const as = ss.DYs(Ms);
        if (!as || !Ii.has(as.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Ys = as.typeObj.id,
          [bs, gs, vs] = Ps.tJ,
          Fs = ss.getBlockId(bs, gs, vs),
          zs = ps.i[Fs];
        (0 === Fs || null !== zs && void 0 !== zs && zs.Eo || null !== zs && void 0 !== zs && zs.canBePlacedOver) && ss.isSolidToPlayerBlockId(Ys) && ss.canModifyBlockAt(bs, gs, vs) && ss.Las(bs, gs, vs, Ys) && !ss.Las(bs, gs, vs, Ys, Ms) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Cs.ve)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Cs.G.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class xi {
      constructor(ss) {
        this.show = ss, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ss, Ms, qs) {
        var Ps;
        if (!Ms) return this.started = null, void this.gatedThisHold.clear();
        if (!ss) return void(this.started = null);
        const as = `${ss.x},${ss.y},${ss.z},${ss.fb}`;
        if (as === this.started) return;
        this.started = as;
        const Ys = cP(ss.y) ? HJ(ss.block, ss.fb, ss.level) : null;
        if (null === Ys || this.gatedThisHold.has(as)) return;
        this.gatedThisHold.add(as);
        const bs = ss.block.split("|")[0];
        qs - (null !== (Ps = this.hintedAt.get(bs)) && void 0 !== Ps ? Ps : -1 / 0) < 5e3 || (this.hintedAt.set(bs, qs), this.show({
          baf2ToastText: KJ(Ys, ss.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Li = qs(36);

    function Ti(ss, Ms) {
      const qs = [...ss.baf2CoreBankPaused];
      for (const [as] of ss.baf2CoreBanked) qs.push(as);
      for (const bs of as) {
        for (const {
            item: ss
          }
          of bs.cost) qs.push(ss);
        for (const ss of bs.newDeposits) qs.push(ss.block);
        for (const ss of bs.unlocks) qs.push(ss, Ss(ss));
        bs.reward && qs.push(bs.reward);
        for (const {
            item: ss
          }
          of null !== (Ps = null === (Ys = bs.charge) || void 0 === Ys ? void 0 : Ys.items) && void 0 !== Ps ? Ps : []) {
          var Ps, Ys;
          qs.push(ss)
        }
      }
      return {
        message: ss,
        itemNames: Ms([...new Set(qs)])
      }
    }
    const li = "baf2MultiblockGuide";
    const Ai = new Map;
    const fi = function(ss, Ms, qs, as) {
      let {
        localPlayerId: Ys
      } = as;
      const bs = new Nb,
        gs = new nd,
        Fs = new Ad,
        zs = new Td(Fs),
        Xs = (ss, Ms) => {
          Ms ? zs.observe(ss) : zs.unobserve(ss)
        },
        ds = new Ld,
        os = new Rd(Xs),
        Bs = ss => os.covers(ss),
        Os = new go;
      let is;
      const Ds = new Bb(((ss, Ms) => {
          is.sendMessageToServer(ss, Ms)
        })),
        ts = () => {
          Ds.send("baf2QuestBookRequest", null)
        },
        Zs = ss => {
          Ds.send(ns, ss)
        },
        Us = ss => function(ss, Ms, qs) {
          const Ps = {};
          for (const as of qs) {
            let qs = Ai.get(as);
            void 0 === qs && (qs = ss.getItemStat(Ms, as, "displayName"), Ai.set(as, qs)), Ps[as] = qs
          }
          return Ps
        }(is, Ys, ss),
        Ws = new Ea(ts),
        Es = new to((() => ba.d.get("loadingOverlayVisible"))),
        cs = new mF(Ds, Ws, Es),
        Ss = new Wo,
        Hs = new ki(Es),
        Ks = new xi((ss => {
          Es.show(ss, ss.baf2ToastMs)
        })),
        ks = new ko(Xs),
        xs = new aJ(ks),
        Ls = new bb,
        Ts = new cJ,
        ls = new Kb,
        As = new yo({
          read: () => !1 !== Li.h.getItem(li),
          write: ss => {
            Li.h.setItem(li, ss)
          }
        }),
        fs = new oB(As),
        Rs = new JB(As),
        ys = new TB(As, (ss => function(ss, Ms) {
          const qs = pg(Ms.w, Ms.h, Ms.d),
            Ps = new Uint8Array(qs);
          for (let as = 0; as < qs; as++) {
            const qs = vB(ss, Cq(Ms, uq(Ms, as)));
            Ps[as] = null === qs ? 0 : Wg(qs)
          }
          return Ps
        }(is, ss)), Zs),
        hs = new lB(As, Zs),
        Ns = new xB,
        us = (ss, Ms) => {
          let [qs, Ps, as] = ss;
          Ns.answered(Ms) || Es.show({
            baf2ToastText: [(0, Cs.ve)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: qs,
                h: Ps,
                d: as
              }
            }, Cs.G.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      ys.onSizeNotTaken(us), hs.onSizeNotTaken(us);
      const Vs = new yB,
        ws = new ZO(As),
        sM = new QO,
        MM = new xO(sM),
        qM = new NO,
        aM = new YJ,
        YM = new OJ(aM),
        bM = new EJ(aM),
        FM = aM.lookSource(),
        zM = new RJ({
          handles: ss => FM.handles(ss) || ss === es,
          line: (ss, Ms) => ss === es ? function(ss, Ms, qs) {
            var Ps;
            const as = ms(null === (Ps = Ms.at(qs)) || void 0 === Ps ? void 0 : Ps.item);
            return null === as ? {
              key: `${lJ}lookFarmEmpty`
            } : {
              key: ss.blockIdToBlockName(ss.getBlockId(qs[0], qs[1], qs[2])).endsWith("|Running") ? `${lJ}lookFarmRunning` : `${lJ}lookFarmWaiting`,
              keys: {
                mob: rs(as)
              }
            }
          }(is, ks, Ms) : FM.line(ss, Ms),
          version: () => FM.version() + ks.version()
        }, (ss => DB(As.all(), ss, (ss => vB(is, ss)))), (() => Ws.get().tier)),
        XM = new bO,
        dM = new si,
        BM = new bi,
        OM = bi.blade(),
        JM = new Bi,
        iM = new So,
        DM = new ti,
        GM = new zi,
        ZM = new Fi;
      let UM = -1 / 0,
        QM = -1 / 0,
        WM = -1 / 0;
      const cM = () => {
          Ds.send(PM, {
            baf2IslandsAction: "close"
          }), WM = Date.now()
        },
        SM = [];

      function pM(ss) {
        var Ms, qs, Ps, as, Ys, bs, vs;
        "core" === (null === (Ms = gs.get()) || void 0 === Ms ? void 0 : Ms.kind) && "core" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ds.send(Gs, {
          baf2CoreAction: "close"
        }), "power" === (null === (qs = gs.get()) || void 0 === qs ? void 0 : qs.kind) && "power" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ds.send("baf2PowerClose", null), "water" === (null === (Ps = gs.get()) || void 0 === Ps ? void 0 : Ps.kind) && "water" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ds.send(gM.I, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (as = gs.get()) || void 0 === as ? void 0 : as.kind) && "terminal" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Ds.send(vM, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Ys = gs.get()) || void 0 === Ys ? void 0 : Ys.kind) && "islands" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && cM();
        const Fs = aM.getStatus();
        "collider" === (null === (bs = gs.get()) || void 0 === bs ? void 0 : bs.kind) && "collider" !== (null === ss || void 0 === ss ? void 0 : ss.kind) && Fs && Ds.send(oM, {
          baf2ColAt: Fs.baf2ColAt,
          baf2ColAction: "close"
        });
        const zs = ss => "reactor" === ss || "battery" === ss;
        if (zs(null === (vs = gs.get()) || void 0 === vs ? void 0 : vs.kind) && !zs(null === ss || void 0 === ss ? void 0 : ss.kind)) {
          var Xs, ds, os;
          const ss = "reactor" === (null === (Xs = gs.get()) || void 0 === Xs ? void 0 : Xs.kind) ? null === (ds = ys.get()) || void 0 === ds ? void 0 : ds.status.baf2RxAt : null === (os = hs.get()) || void 0 === os ? void 0 : os.status.baf2BatAt;
          ss && Zs(Is(ss, "close"))
        }
        "quests" === (null === ss || void 0 === ss ? void 0 : ss.kind) && ts(), gs.set(ss), null === ss && Ss.release()
      }

      function HM() {
        (0, Ya.n)(), pM(null)
      }
      let KM = new Set,
        nM = !1;
      const IM = {
        onCreate: ss => {
          is = ss, is.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Ms of tM) {
            const ss = EM[Ms].inputSlots ? vg(bs) : Yg(Ms, bs, Ls, Ds);
            SM.push((0, Pa.g)(Ms, ss))
          }
          SM.push((0, Ya.L)((0, Ps.createElement)(Ps.Fragment, null, (0, Ps.createElement)(ed, {
            controller: os
          }), (0, Ps.createElement)(To, {
            store: ks
          }), (0, Ps.createElement)(CJ, {
            store: zM
          }), (0, Ps.createElement)(io, {
            store: Ws
          }), (0, Ps.createElement)(Uo, {
            store: Es
          }), (0, Ps.createElement)(Eo, {
            store: Ss
          }), (0, Ps.createElement)(Ho, {
            store: iM
          }), (0, Ps.createElement)(RB, {
            store: Vs
          }), (0, Ps.createElement)(WO, {
            store: sM
          })), {
            content: (0, Ps.createElement)(Id, {
              requests: Ds,
              store: gs,
              power: Ls,
              water: ls,
              reactor: ys,
              battery: hs,
              collider: aM,
              terminal: Ts,
              quests: Ws,
              tutorial: cs,
              close: Ya.o,
              leave: () => {
                Ss.dropHeld(), (0, Ya.n)()
              },
              askIslands: () => {
                WM = -1 / 0, UM = Date.now(), Ds.send(PM, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Ya.n)(), ba.d.set({
                  openEverythingMenuName: Pq.q.SOCIAL
                })
              },
              showCore: ss => {
                pM({
                  kind: "core",
                  core: ss
                }), Ds.send(Gs, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              pM(null)
            }
          })), SM.push((0, aa.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              pM({
                kind: "quests"
              }), (0, Ya.A)()
            }
          })), SM.push(function(ss, Ms) {
            let qs = null,
              Ps = () => {};
            const as = Ms => {
              var as;
              let {
                tutorial: Ys,
                tutorialKnown: bs
              } = Ms;
              (null === (as = qs) || void 0 === as ? void 0 : as.tutorial) === Ys && qs.tutorialKnown === bs || (qs = {
                tutorial: Ys,
                tutorialKnown: bs
              }, Ps = (0, aa.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: rF[Ys],
                icon: {
                  kind: "icon",
                  name: wF[Ys]
                },
                iconOnly: !0,
                disabled: !bs,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ss.next()
                }
              }))
            };
            as(Ms.get());
            const Ys = ta.l.subscribe(Ua, as);
            return () => {
              ta.l.unsubscribe(Ys), Ps()
            }
          }(cs, Ws)), nM = !1, SM.push((0, bY.h)((() => {
            null !== Ei && Si(Ei)
          }))), SM.push(Hi()), SM.push(function() {
            const ss = ta.l.subscribe(Ua, Aa),
              Ms = () => {
                if (la) {
                  const ss = la;
                  la = null, (0, Ga.t)(ss)
                }
              },
              qs = ta.l.subscribe("toggleMenu", (ss => {
                "inventory" === (null === ss || void 0 === ss ? void 0 : ss.split("|")[0]) && Ms()
              })),
              Ps = ta.l.subscribe("appManagerUpdated|openInGameMenuName", (ss => {
                "inventory" === ss && Ms()
              }));
            return () => {
              ta.l.unsubscribe(ss), ta.l.unsubscribe(qs), ta.l.unsubscribe(Ps)
            }
          }()), SM.push(function(ss) {
            const Ms = Qi(ss),
              qs = ta.l.subscribe(Ua, (ss => {
                Ui.follow(ss, Ms)
              }));
            return () => {
              ta.l.unsubscribe(qs), Ui.clear()
            }
          }(is)), SM.push(function() {
            const ss = document.documentElement,
              Ms = (0, Fo.e)(".InvenBodyRight", [], (() => {
                const Ms = document.querySelector(".InvenBodyRight");
                Ms && ss.style.setProperty("--baf2-backpack-width", `${Ms.offsetWidth}px`)
              }));
            return () => {
              Ms(), ss.style.removeProperty("--baf2-backpack-width")
            }
          }()), SM.push(function() {
            const ss = document.documentElement;
            return ss.classList.add(Gi), () => {
              ss.classList.remove(Gi)
            }
          }()), SM.push((() => {
            zs.dispose(), Fs.dispose()
          })), Os.start(is), SM.push((() => {
            Os.dispose(), JM.dispose(), xs.dispose()
          }))
        },
        onClose: () => {
          (0, Ga.t)([]), la = null, Ta = new Set, Ei = null, (0, Ga.r)(new Map), Ai.clear();
          for (const ss of SM) ss();
          Ws.dispose(), zM.dispose(), Es.dispose(), Ss.dispose(), XM.dispose(), dM.dispose(is), fs.dispose(is), Rs.dispose(is), ws.dispose(is), MM.dispose(is), sM.dispose(), qM.dispose(), As.dispose(), ys.dispose(), hs.dispose(), Vs.dispose(), BM.dispose(), OM.dispose(), iM.dispose(), YM.dispose(is), bM.dispose(is), aM.dispose(), DM.dispose()
        },
        onAfterRender: (ss, Ms) => {
          var qs, Ps, as;
          try {
            Os.onAfterRender(Ms)
          } catch (Fs) {
            console.error("Error drawing BAF2 belt items", Fs)
          }
          try {
            JM.onAfterRender(is, Ys)
          } catch (Fs) {
            console.error("Error drawing BAF2 jet flames", Fs)
          }
          nM || (nM = !0, Ds.send("baf2ClientReady", null));
          const bs = is.getPositionView(Ys);
          os.onAfterRender(Ms, bs, ds), ks.onAfterRender(Ms, bs, ds, Bs), zs.run(ds), XM.onAfterRender(is, bs), dM.onAfterRender(is, bs), xs.onAfterRender(is, bs), fs.onAfterRender(is, bs), Rs.onAfterRender(is, Ys, bs), ws.onAfterRender(is, Ys, bs), MM.onAfterRender(is, Ys), qM.onAfterRender(is, bs), Ws.onPlayerY(bs[1]), YM.onAfterRender(is), bM.onAfterRender(is, Ys, bs);
          const vs = is.getTargetedBlock();
          zM.onAfterRender(is, Ys, null !== (qs = null === vs || void 0 === vs ? void 0 : vs.RMs) && void 0 !== qs ? qs : 0, null !== (Ps = null === vs || void 0 === vs ? void 0 : vs.position) && void 0 !== Ps ? Ps : null), DM.onAfterRender(is, Ms), Ks.onMining(function(ss, Ms) {
            var qs, Ps;
            const as = ss.getMiningBlock();
            if (!as) return null;
            const Ys = (0, ps.g)(ss.getBlockId(as[0], as[1], as[2])),
              bs = null !== (qs = null === (Ps = ss.DYs(Ms)) || void 0 === Ps ? void 0 : Ps.name) && void 0 !== qs ? qs : null,
              gs = ss.getItemStat(Ms, Ys.split("|")[0], "harvestLevel");
            return {
              block: Ys,
              x: as[0],
              y: as[1],
              z: as[2],
              fb: bs,
              level: gs
            }
          }(is, Ys), is.isMining(), performance.now()), "dropMap" === (null === (as = gs.get()) || void 0 === as ? void 0 : as.kind) && cP(bs[1]) && HM()
        },
        onPlayerChangeBlock: (ss, Ms, qs, Ps, as, bs) => {
          ss === Ys && function(ss, Ms, qs, Ps, as, Ys, bs) {
            const gs = vi(Ys, bs, ss.isPlayerCrouching(Ms));
            if (null === gs) return;
            if (ss.NJ(qs, Ps, as, gs), !ss.getClientOption(Ms, "canPickUpItems")) return;
            const vs = jM[gs.split("|")[0]];
            var Fs, zs, Xs;
            void 0 !== vs && (Fs = ss.getInventoryItems(), zs = vs, Xs = Co.f.maxItemStackSize, ss.getInventoryFreeSlotCount(Ms) > 0 || Fs.some((ss => null !== ss && ss.name === zs && null !== ss.amount && ss.amount < Xs))) && ss.playSound(Ms, (0, ni.g)("pickUp"), .5, 1)
          }(is, ss, Ms, qs, Ps, as, bs)
        },
        onPlayerAltAction: (ss, Ms, qs, Ps, as) => {
          var bs, gs;
          if (!is.getClientOption(Ys, "canPickUpItems")) return;
          const vs = null !== (bs = null === (gs = is.DYs(Ys)) || void 0 === gs ? void 0 : gs.name) && void 0 !== bs ? bs : null,
            Fs = function(ss, Ms) {
              const qs = ss.split("|")[0];
              return Qs(qs) && Ms !== uP && "Sky Pack" !== Ms ? qs : null
            }(as, vs);
          if (null !== Fs) return void(GM.tap(Fs, performance.now()) && Wi(is, Ys, Fs, Ws));
          if (!KP(vs)) return;
          const zs = ZM.isNewPress(performance.now()),
            Xs = function(ss, Ms, qs) {
              return !KP(Ms) || qs ? null : fP(ss)
            }(as, vs, is.isPlayerCrouching(Ys));
          null !== Xs && zs && is.NJ(Ms, qs, Ps, Xs)
        },
        onPlayerAttemptAltAction: (ss, Ms, qs, Ps, as) => {
          if (function(ss, Ms, qs, Ps, as) {
              "Workbench" === Ps.split("|")[0] && ss.getClientOption(qs, "canCraft") && (Ui.open("Workbench", as.get(), Qi(ss)), Ms.send("baf2WorkbenchOpened", null))
            }(is, Ds, Ys, as, Ws), Ki(is, Ys, as)) return "preventAction";
          Hs.onAltAction(is, Ys, as)
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          if ("baf2MachineStatus" === ss) {
            var qs, Ps, as, Fs, zs, Xs, ds, Bs, ts, Gs, Zs, Qs, cs, ps, Hs, Ks;
            const ss = Ms,
              Ys = ss.baf2MachineTaught;
            bs.set(ss.baf2MachinePos, {
              status: ss.baf2MachineStatus,
              power: null !== (qs = ss.baf2MachinePower) && void 0 !== qs ? qs : null,
              opLeftMs: null !== (Ps = ss.baf2MachineOpLeftMs) && void 0 !== Ps ? Ps : null,
              dug: ss.baf2MachineYield ? {
                item: ss.baf2MachineYield,
                name: Us([ss.baf2MachineYield])[ss.baf2MachineYield]
              } : null,
              powerCap: null !== (as = ss.baf2MachinePowerCap) && void 0 !== as ? as : null,
              powerRates: null !== (Fs = ss.baf2MachinePowerRates) && void 0 !== Fs ? Fs : null,
              coupled: !0 === ss.baf2MachineCoupled,
              couplerLevel: null !== (zs = ss.baf2MachineCoupler) && void 0 !== zs ? zs : 1,
              taught: Ys,
              taughtName: Ys ? Us([Ys])[Ys] : null,
              tier: null !== (Xs = ss.baf2MachineTier) && void 0 !== Xs ? Xs : null,
              input: null !== (ds = ss.baf2MachineInput) && void 0 !== ds ? ds : null,
              inertCoupler: null !== (Bs = ss.baf2MachineInertCoupler) && void 0 !== Bs ? Bs : null,
              inputShort: null !== (ts = ss.baf2MachineInputShort) && void 0 !== ts ? ts : null,
              field: null !== (Gs = ss.baf2MachineField) && void 0 !== Gs ? Gs : null,
              noSeeds: !0 === ss.baf2MachineNoSeeds,
              fuelFed: !0 === ss.baf2MachineFuelFed,
              fuelFeeds: !0 === ss.baf2MachineFuelFeeds,
              coreFull: !0 === ss.baf2MachineCoreFull,
              waterUnpowered: !0 === ss.baf2MachineWaterUnpowered,
              powerShort: !0 === ss.baf2MachinePowerShort,
              powerWait: !0 === ss.baf2MachinePowerWait,
              reactorPowered: !0 === ss.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Zs = ss.baf2MachineFuelLeftMs) && void 0 !== Zs ? Zs : null,
              burning: null !== (Qs = ss.baf2MachineBurning) && void 0 !== Qs ? Qs : null,
              fuelKeep: null !== (cs = ss.baf2MachineFuelKeep) && void 0 !== cs ? cs : null,
              water: null !== (ps = ss.baf2MachineWater) && void 0 !== ps ? ps : null,
              farm: null !== (Hs = ss.baf2MachineFarm) && void 0 !== Hs ? Hs : null,
              cryo: null !== (Ks = ss.baf2MachineCryo) && void 0 !== Ks ? Ks : null
            })
          } else if ("baf2StationOpen" === ss) {
            const ss = Ms.baf2Station;
            GM.consumeServerOpen(ss, performance.now()) || Wi(is, Ys, ss, Ws)
          } else if ("baf2Power" === ss) {
            const ss = Ms;
            Ls.set(ss), ss.baf2PowerOpen && (pM({
              kind: "power"
            }), (0, Ya.A)())
          } else if (ss === gM.F) {
            const ss = Ms;
            ls.set(ss), ss.baf2WaterOpen && (pM({
              kind: "water"
            }), (0, Ya.A)())
          } else if ("baf2RxPlans" === ss) {
            var ns, Is, xs;
            const ss = Ms;
            As.CJ(ss);
            const qs = new Set(ss.baf2RxPlanList.map((ss => {
              let [Ms, qs, Ps] = ss;
              return `${Ms},${qs},${Ps}`
            })));
            Vs.retain(qs);
            const Ps = null === (ns = gs.get()) || void 0 === ns ? void 0 : ns.kind,
              as = "reactor" === Ps ? null === (Is = ys.get()) || void 0 === Is ? void 0 : Is.status.baf2RxAt : "battery" === Ps ? null === (xs = hs.get()) || void 0 === xs ? void 0 : xs.status.baf2BatAt : void 0;
            as && KM.has(as.join(",")) && !qs.has(as.join(",")) && HM(), KM = qs
          } else if ("baf2RxStatus" === ss) {
            const ss = Ms;
            ys.set(ss), ss.baf2RxOpen && (pM({
              kind: "reactor"
            }), (0, Ya.A)())
          } else if ("baf2BatStatus" === ss) {
            const ss = Ms;
            hs.set(ss), ss.baf2BatOpen && (pM({
              kind: "battery"
            }), (0, Ya.A)())
          } else if ("baf2RxAlarm" === ss) Vs.CJ(Ms);
          else if ("baf2Bomb" === ss) sM.CJ(Ms, is.getPositionView(Ys));
          else if ("baf2Fallout" === ss) qM.CJ(Ms);
          else if ("baf2ColBeams" === ss) aM.onBeams(Ms);
          else if ("baf2ColStatus" === ss) {
            const ss = Ms;
            var fs, Rs;
            if (aM.onStatus(ss), ss.baf2ColOpen) aM.onOpen(null !== (fs = null === (Rs = is.DYs(Ys)) || void 0 === Rs ? void 0 : Rs.name) && void 0 !== fs ? fs : null), pM({
              kind: "collider"
            }), (0, Ya.A)()
          } else if ("baf2Terminal" === ss) {
            const ss = Ms;
            var Cs;
            if (Ts.apply(ss)) ss.baf2TermReset && (pM({
              kind: "terminal"
            }), (0, Ya.A)());
            else "terminal" === (null === (Cs = gs.get()) || void 0 === Cs ? void 0 : Cs.kind) && (gs.set(null), (0, Ya.n)())
          } else if ("baf2Core" === ss) {
            var es;
            const ss = Ms;
            if (vs(!0 === ss.baf2CoreNuclear), function(ss, Ms) {
                return "core" === (null === ss || void 0 === ss ? void 0 : ss.kind) && Ms.baf2CoreTier > ss.core.message.baf2CoreTier
              }(gs.get(), ss)) return void(0, Ya.n)();
            if (ss.baf2CoreRefresh && "core" !== (null === (es = gs.get()) || void 0 === es ? void 0 : es.kind)) return;
            pM({
              kind: "core",
              core: Ti(ss, Us)
            }), ss.baf2CoreRefresh || (0, Ya.A)()
          } else if ("baf2WrenchUndo" === ss) {
            const {
              baf2WrenchPos: ss,
              baf2WrenchBlock: qs
            } = Ms;
            is.NJ(ss[0], ss[1], ss[2], qs)
          } else if ("baf2Toast" === ss) {
            const ss = Ms;
            Ns.heard(performance.now(), ss.baf2ToastMs), Es.show(ss)
          } else if ("baf2Area" === ss) Ss.arrive(Ms, null !== gs.get());
          else if ("baf2Quest" === ss) {
            const ss = Ms;
            vs(!0 === ss.baf2QuestNuclear), Ws.set(ss, function(ss, Ms) {
              var qs, Ps, as, Ys, bs;
              const gs = [];
              for (const [, , zs, , , , , , Xs, ds] of ss.baf2QuestSteps) null !== zs && gs.push(zs), gs.push(...null !== Xs && void 0 !== Xs ? Xs : [], ...null !== ds && void 0 !== ds ? ds : []);
              ss.baf2QuestReward && gs.push(ss.baf2QuestReward);
              const vs = null === (qs = ss.baf2QuestSide) || void 0 === qs ? void 0 : qs[2][2];
              vs && gs.push(vs), gs.push(...null !== (Ps = null === (as = ss.baf2QuestSide) || void 0 === as ? void 0 : as[2][8]) && void 0 !== Ps ? Ps : [], ...null !== (Ys = null === (bs = ss.baf2QuestSide) || void 0 === bs ? void 0 : bs[2][9]) && void 0 !== Ys ? Ys : []);
              for (const [zs] of null !== (Fs = ss.baf2QuestAlso) && void 0 !== Fs ? Fs : []) {
                var Fs;
                gs.push(zs)
              }
              return Ms(gs)
            }(ss, Us)), Si(ss.baf2QuestTier)
          } else if ("baf2Route" === ss) ! function(ss, Ms) {
            let {
              baf2RouteCells: qs,
              baf2RouteInto: Ps
            } = Ms;
            0 !== qs.length && Ps ? ss.setRouteChevrons({
              cells: qs.map(((ss, Ms) => {
                const [as, , Ys] = function(ss, Ms, qs) {
                  const Ps = qs + 1 < ss.length ? ss[qs + 1] : Ms;
                  return [Ps[0] - ss[qs][0], 0, Ps[2] - ss[qs][2]]
                }(qs, Ps, Ms);
                return {
                  pos: ss,
                  way: [as, Ys]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ss.setRouteChevrons(null)
          }(is, Ms);
          else if ("baf2QuestBook" === ss) Ws.setBook(Ms);
          else if ("baf2Stalls" === ss) os.set(Ms.baf2StallCells);
          else if (ss === gq.p) Os.onMoves(Ms);
          else if (ss === gq.j) Os.onLines(Ms);
          else if ("baf2Labels" === ss) ks.CJ(Ms);
          else if ("baf2DropMap" === ss) pM({
            kind: "dropMap",
            dropMap: Ms
          }), (0, Ya.A)();
          else if ("baf2Islands" === ss) {
            var us, ws;
            const ss = Ms;
            if (Ds.syncIslandEdits(ss.baf2IslandsAnswered), !ss.baf2IslandsOpen && "islands" !== (null === (us = gs.get()) || void 0 === us ? void 0 : us.kind)) return;
            if (ss.baf2IslandsOpen) {
              var rs, ms;
              const Ms = ba.d.get("openEverythingMenuName"),
                qs = "other" !== (zM = {
                  askedAtMs: UM,
                  reaskedAtMs: QM,
                  nowMs: Date.now(),
                  panel: null !== (rs = null === (ms = gs.get()) || void 0 === ms ? void 0 : ms.kind) && void 0 !== rs ? rs : null,
                  inGameMenu: ba.d.get("openInGameMenuName"),
                  everythingMenu: null === Ms ? null : Ms === Pq.q.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ss.baf2IslandsFocusInvite
                }).everythingMenu && (!!zM.focusInvite || "islands" === zM.panel && "clientGame" === zM.inGameMenu || !(zM.nowMs - zM.reaskedAtMs < Za.b) && (zM.nowMs - zM.askedAtMs < Za.b ? "core" === zM.panel && "clientGame" === zM.inGameMenu && null === zM.everythingMenu : "shop" === zM.everythingMenu || null === zM.inGameMenu));
              if (UM = -1 / 0, QM = -1 / 0, !qs) return void cM()
            }
            const qs = (YM = ss.baf2IslandsOpen, bM = "islands" === (null === (ws = gs.get()) || void 0 === ws ? void 0 : ws.kind), vM = WM, FM = Date.now(), YM && !bM && FM - vM < Za.b);
            pM({
              kind: "islands",
              islands: ss,
              arrivedAtMs: Date.now(),
              backToCore: bF(gs.get())
            }), qs && (WM = -1 / 0, QM = Date.now(), Ds.send(PM, {
              baf2IslandsAction: "open"
            })), ss.baf2IslandsOpen && ("clientGame" !== ba.d.get("openInGameMenuName") && (0, ga.f)(), (0, Ya.A)())
          } else if ("baf2CoopTransfer" === ss) {
            var MM;
            const ss = Ms;
            ss.baf2TransferOn ? (pM({
              kind: "transfer",
              transfer: ss,
              arrivedAtMs: Date.now()
            }), (0, Ya.A)()) : "transfer" === (null === (MM = gs.get()) || void 0 === MM ? void 0 : MM.kind) && (0, Ya.n)()
          } else "baf2IslandLeft" === ss ? (Ss.dropHeld(), null !== gs.get() && HM(), "inventory" === ba.d.get("openInGameMenuName") && (0, ga.f)()) : "baf2Arc" === ss ? BM.CJ(is, Ms) : "baf2Blade" === ss ? OM.onBlade(is, Ms) : "baf2JetFlame" === ss ? JM.CJ(is, Ms) : "baf2GearPower" === ss && iM.CJ(Ms);
          var YM, bM, vM, FM, zM
        }
      };
      return IM
    }
  },
  41543: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      g: () => gs
    });
    var Ps = qs(450),
      as = qs(36453),
      Ys = qs(5124);

    function bs(ss) {
      const Ms = (0, Ys.e)(ss);
      return (0, Ps.qc)(ss, void 0 === Ms ? void 0 : (0, as.displayNameOf)(Ms))
    }

    function gs(ss, Ms) {
      return ss(bs(Ms))
    }
  },
  41568: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      const Ps = new Set,
        as = new ResizeObserver(qs),
        Ys = () => {
          const Ms = new Set(document.querySelectorAll(ss));
          let Ys = !1;
          for (const ss of Ps) Ms.has(ss) || (as.unobserve(ss), Ps.delete(ss), Ys = !0);
          for (const ss of Ms) Ps.has(ss) || (as.observe(ss), bs.observe(ss, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Ps.add(ss));
          Ys && qs()
        },
        bs = new MutationObserver((Ms => {
          Ms.some((ss => "attributes" === ss.type)) && qs(), Ms.some((Ms => function(ss, Ms, qs) {
            if ("childList" !== ss.type) return !1;
            for (const Ps of ss.addedNodes)
              if (Ps instanceof Element && (Ps.matches(Ms) || Ps.querySelector(Ms))) return !0;
            for (const Ps of ss.removedNodes)
              if (Ps instanceof Element)
                for (const ss of qs)
                  if (Ps.contains(ss)) return !0;
            return !1
          }(Ms, ss, Ps))) && Ys()
        }));
      bs.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const gs of Ms) as.observe(gs);
      return window.addEventListener("resize", qs), Ys(), qs(), () => {
        as.disconnect(), bs.disconnect(), window.removeEventListener("resize", qs)
      }
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  41553: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = qs(41551);
    const as = 5,
      Ys = [0, 0, 0],
      bs = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gs(ss, Ms, qs, gs, vs, Fs) {
      let [zs, Xs, ds] = gs;
      const os = (zs + .5 - qs[0]) ** 2 + (Xs - qs[1]) ** 2 + (ds + .5 - qs[2]) ** 2;
      let Bs = null;
      os <= Fs ** 2 && (Ys[0] = zs + .5, Ys[1] = Xs + vs, Ys[2] = ds + .5, Bs = Ms.projectWorldPosToViewport(Ys));
      const Os = null !== Bs && Bs.x > -as && Bs.x < 100 + as && Bs.y > -as && Bs.y < 100 + as;
      return (0, Ps.g)(ss, !Os), Os ? (bs.x = Bs.x, bs.y = Bs.y, bs.distSq = os, bs) : null
    }
  },
  41548: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => gs,
      h: () => bs
    });
    var Ps = qs(1214);
    const as = "(max-height: 420px), (max-width: 650px)";

    function Ys() {
      return (0, Ps.b)(as)
    }

    function bs(ss) {
      return (0, Ps.h)(as, ss)
    }

    function gs() {
      return (0, Ps.f)(as)
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);