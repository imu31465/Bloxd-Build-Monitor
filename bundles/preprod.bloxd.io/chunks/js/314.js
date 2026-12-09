export const id = 314;
export const ids = [314];
export const modules = {
  42736: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => bt,
      g: () => Ut,
      h: () => et,
      j: () => mt,
      m: () => Tt,
      o: () => kt
    });
    const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Rt = [0, 1, 2, 0, 2, 3],
      At = [4, 5];

    function bt(tt, pt, ht, Lt, Rt) {
      for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
    }

    function Ut(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
    }

    function Gt(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 3; At++) {
        const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
        for (const et of [-1, 1])
          for (const kt of [-1, 1]) {
            const mt = [ht[0], ht[1], ht[2]];
            mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
            const Tt = [Rt, Rt, Rt];
            Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
          }
      }
    }

    function et(tt, pt, ht, At, bt) {
      for (let Ut = 0; Ut < 6; Ut++)
        for (const Gt of [0, 1]) {
          const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
          for (const [pt, Rt] of [
              [Gt, kt],
              [et, kt],
              [et, mt],
              [Gt, mt]
            ])
            for (let Gt = 0; Gt < 3; Gt++) {
              const et = Lt[3 * (4 * Ut + pt) + Gt],
                kt = Lt[3 * (4 * Ut + Rt) + Gt];
              tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
            }
          for (const tt of Rt) pt.push(Tt + tt)
        }
    }

    function kt(tt, pt, ht) {
      const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
        Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
        At = [];
      for (let bt = 0; bt < 3; bt++) {
        const Ut = (bt + 1) % 3,
          Gt = (bt + 2) % 3;
        for (const et of [tt[Ut], pt[Ut]])
          for (const kt of [tt[Gt], pt[Gt]]) {
            const tt = [0, 0, 0],
              pt = [ht, ht, ht];
            tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
          }
      }
      return At
    }

    function mt(tt, pt, ht) {
      const Lt = pt[0][0],
        Rt = [],
        At = [];
      for (const [bt, Gt] of pt) Ut(Rt, At, [bt[0] - Lt[0], bt[1] - Lt[1], bt[2] - Lt[2]], Gt);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = [],
        At = [];
      for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Ot(tt, pt, ht, At, bt) {
      let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
      const Ot = tt.length / 3;
      for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
      for (const Lt of Rt) pt.push(Ot + Lt)
    }
  },
  42691: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => yi
    });
    var Lt = ht(64);
    const Rt = [{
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
      At = 10;
    let bt = !0;

    function Ut() {
      return bt
    }

    function Gt(tt) {
      bt = tt
    }
    const et = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function kt() {
      return bt ? Rt.length : At
    }

    function mt(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Rt[tt - 1]) || void 0 === ht ? void 0 : ht.reactorTier) && void 0 !== pt ? pt : 0
    }

    function Tt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mt(tt) > 0;
      return ht && !bt ? "hidden" : tt <= pt ? "open" : ht ? pt < 5 ? "hidden" : pt < At ? "teaser" : "locked" : "locked"
    }

    function Ot(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Lt,
        n: Rt
      } = Kt(tt);
      return {
        key: pt[Lt],
        params: {
          [Lt]: ht ? String(Rt) : Rt
        }
      }
    }
    const rt = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function ft(tt, pt) {
      return mt(tt) > 0 && pt < At
    }

    function Kt(tt) {
      const pt = mt(tt);
      if (pt > 0) return {
        kind: "atomic",
        n: pt,
        short: `A${pt}`
      };
      const ht = function(tt) {
        return tt >= 6 && tt <= 10 ? tt - 6 + 1 : 0
      }(tt);
      return ht > 0 ? {
        kind: "stage",
        n: ht,
        short: `S${ht}`
      } : {
        kind: "tier",
        n: tt,
        short: String(tt)
      }
    }

    function it(tt) {
      return Rt[Math.max(1, Math.min(tt, Rt.length)) - 1]
    }

    function qt(tt, pt) {
      return tt < pt ? function(tt) {
        var pt;
        return null !== (pt = Rt[tt]) && void 0 !== pt ? pt : null
      }(tt) : null
    }
    const ot = "baf2CoreRequest";

    function It(tt) {
      var pt;
      return null !== (pt = tt.baf2CoreOpen) && void 0 !== pt ? pt : At
    }
    const Qt = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Yt(tt) {
      return Qt.includes(tt)
    }
    const Bt = (tt, pt) => pt.map((pt => [pt, [tt]])),
      Dt = Object.fromEntries([...Bt("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Bt("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Bt("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Bt("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Bt("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Bt("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Bt("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Bt("Parts Bench", ["Focus Lens"]), ...Bt("Machine Bench", ["Laser", "Collider"]), ...Bt("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Bt("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Bt("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Bt("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Bt("Tool Bench", ["Mob Cage"]), ...Bt("Tool Bench", ["Pocket Terminal"]), ...Bt("Tool Bench", ["Comet Beacon"]), ...Bt("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Mt(tt) {
      var pt;
      return null !== (pt = Dt[tt]) && void 0 !== pt ? pt : ["Workbench"]
    }

    function Ct(tt) {
      return Mt(tt)[0]
    }
    Rt.slice(1).map(((tt, pt) => `Core Tier ${pt+2}`));
    var jt = ht(11932);
    const lt = ["on", "hud", "off"];

    function Xt(tt) {
      return "on" === tt
    }
    const st = "baf2RxRequest";

    function dt(tt, pt) {
      for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
      return {
        baf2RxAt: [tt[0], tt[1], tt[2]],
        baf2RxVerb: pt,
        baf2RxArgs: Lt
      }
    }
    const Wt = 2,
      ut = 4,
      Pt = 8,
      gt = 16,
      Ft = 32,
      nt = 64,
      vt = 128,
      Zt = 256,
      yt = 512;
    var Nt = ht(432);
    const wt = "Mob Farm",
      xt = {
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
      Ht = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Vt = {
        1: 20,
        2: 60,
        3: 120
      },
      ct = "Caged ",
      zt = " Spawner Block";

    function Et(tt) {
      return `lifeform:${(0,Nt.Ue)(tt)}`
    }

    function St(tt) {
      if (!tt) return null;
      if (tt.startsWith(ct)) {
        const pt = tt.slice(6);
        return Ht.includes(pt) ? pt : null
      }
      if (tt.endsWith(zt)) {
        const pt = tt.slice(0, -14);
        return void 0 !== xt[pt] ? pt : null
      }
      return null
    }

    function Jt(tt) {
      return !0 === tt.mobFarm
    }

    function tp(tt, pt) {
      return Vt[xt[pt]] * tt.opMs / 1e3
    }
    const pp = new Map;
    const hp = "baf2IslandsRequest",
      Lp = "baf2CoopRequest";

    function Rp(tt) {
      const pt = Rt.findIndex((pt => pt.unlocks.includes(tt)));
      return pt < 0 ? 1 : pt + 1
    }

    function Ap(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    var bp = ht(42627);
    const Up = "baf2TerminalRequest";

    function Gp(tt, pt) {
      const ht = "number" === typeof tt ? tt : "one" === tt ? 1 : "stack" === tt ? 99 : pt;
      return Math.min(pt, ht)
    }
    const ep = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function kp(tt) {
      return [0, 1, 2, 3].map((pt => 0 !== (tt & 1 << pt)))
    }

    function mp(tt) {
      const pt = [];
      for (let ht = 8; ht + 2 < tt.length; ht += 3) pt.push([tt[ht], tt[ht + 1], tt[ht + 2]]);
      return {
        focus: [tt[0], tt[1], tt[2]],
        lasers: kp(tt[3]),
        open: kp(tt[4]),
        live: kp(tt[5]),
        on: 1 === tt[6],
        state: ep[tt[7]],
        blockers: pt
      }
    }
    const Tp = "baf2ColRequest",
      Op = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      rp = [{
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
    const fp = "Biomass",
      Kp = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function ip(tt) {
      return {
        input: fp,
        inputAmount: 1,
        output: tt,
        outputAmount: 1
      }
    }
    const qp = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      op = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Ip = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Qp = function(tt, pt) {
        return {
          input: tt,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: pt,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Yp = function(tt, pt) {
        return {
          ...Qp(tt, pt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Bp = op.map((tt => Yp(tt, "Biomass", 2))),
      Dp = {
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
          recipes: [Qp("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Qp("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Qp("Raw Gold", "Gold Grit", 2), Qp("Messy Stone", "Sand"), Qp("Gravel", "Sand"), Qp("Raw Voltite", "Voltite Dust", 2), Qp("Moonstone", "Moonstone Dust", 4), Qp("Wheat Seeds", "Fertiliser"), Qp("Raw Uranium", "Uranium Grit", 2), Yp("Mossy Messy Stone", "Sand"), ...Bp],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Qp("Iron Grit", "Iron Bar"), Qp("Copper Grit", "Copper Bar"), Qp("Gold Grit", "Gold Bar"), Qp("Raw Iron", "Iron Bar"), Qp("Raw Copper", "Copper Bar"), Qp("Raw Gold", "Gold Bar"), Qp("Sand", "Glass"), Qp("Messy Stone", "Stone"), ...Nt.kd.map((tt => Qp(tt, "Charcoal", 1, 4))), Qp("Wheat", "Bread", 1, 2), ...op.map(((tt, pt) => Yp(tt, Ip[pt])))],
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
          recipes: [Qp("Iron Bar", "Iron Plate"), Qp("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qp("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Qp("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Qp("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Qp("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Qp("Raw Gold", "Gold Grit", 3), Qp("Raw Voltite", "Voltite Dust", 3), Qp("Messy Stone", "Sand", 2), Qp("Gravel", "Sand", 2), Qp("Moonstone", "Moonstone Dust", 6), Qp("Raw Uranium", "Uranium Grit", 3), Yp("Mossy Messy Stone", "Sand", 2), ...Bp],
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
          table: Op
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Qp("Coal", "Diamond", 1, 24), Qp("Voltite Dust", "Moonstone", 1, 12)],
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
        ...bp.g
      },
      Mp = {
        Crusher: [Qp("Spent Pellet", "Glow Dust"), Qp("Wheat Seeds", "Biomass"), Qp("Wheat", "Biomass"), Qp("Dead Bush", "Biomass"), Qp("Dusk Moss", "Biomass"), Qp("Rotten Flesh", "Biomass"), Qp("Bone", "Biomass", 2)],
        "Shatter Mill": [Qp("Spent Pellet", "Glow Dust"), Qp("Wheat Seeds", "Biomass"), Qp("Wheat", "Biomass"), Qp("Dead Bush", "Biomass"), Qp("Dusk Moss", "Biomass"), Qp("Rotten Flesh", "Biomass"), Qp("Bone", "Biomass", 2), ...Nt.kd.map((tt => Qp(tt, "Biomass")))],
        Smelter: [Qp("Biomass", "Fertiliser", 2)],
        Press: [Qp("Coal", "Graphite", 1, 4)]
      },
      Cp = "Power Coupler",
      jp = "Advanced Coupler",
      lp = "Nova Coupler",
      Xp = [{
        item: Cp,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: jp,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: lp,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const sp = new Map;

    function dp(tt) {
      var pt, ht;
      return null !== (pt = null !== (ht = tt.fuelSlot) && void 0 !== ht ? ht : tt.couplerSlot) && void 0 !== pt ? pt : null
    }

    function Wp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!tt.couplable) throw new Error(`${tt.kind} takes no Power Coupler`);
      let ht = sp.get(tt);
      ht || (ht = [], sp.set(tt, ht));
      let Lt = ht[pt];
      if (!Lt) {
        var Rt;
        const {
          divisor: At,
          powerPerS: bt
        } = Xp[pt - 1], Ut = tt.opMs / At, Gt = void 0 !== tt.fluidMade || void 0 !== tt.cryoMade ? tt.powerPerOp : bt * Ut / 1e3;
        Lt = {
          ...tt,
          fuelSlot: null,
          couplerSlot: null !== (Rt = dp(tt)) && void 0 !== Rt ? Rt : void 0,
          opMs: Ut,
          powerPerOp: Gt,
          coupled: !0
        }, pt > 1 && (Lt = {
          ...Lt,
          couplerLevel: pt
        }), ht[pt] = Lt
      }
      return Lt
    }
    const Pp = new Map;
    const gp = new Map;

    function Fp(tt, pt) {
      if (null === pt || (ht = pt, !Kp.includes(ht))) return tt;
      var ht;
      let Lt = gp.get(pt);
      return Lt || (Lt = {
        ...tt,
        recipes: [ip(pt)]
      }, gp.set(pt, Lt)), Lt
    }

    function np(tt) {
      return !0 === tt.synth
    }
    const vp = (tt, pt, ht, Lt) => ({
        output: tt,
        outputAmount: pt,
        tier: ht,
        inputs: Lt.map((tt => {
          let [pt, ht] = tt;
          return {
            item: pt,
            amount: ht
          }
        }))
      }),
      Zp = Object.fromEntries([vp("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), vp("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), vp("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), vp("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), vp("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), vp("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), vp("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), vp("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), vp("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), vp("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), vp("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), vp("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), vp("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), vp("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), vp("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), vp("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), vp("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), vp("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), vp("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), vp("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), vp("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), vp("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), vp("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), vp("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), vp("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), vp("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), vp("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), vp("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), vp("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), vp("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((tt => [tt.output, tt]))),
      yp = new Map;

    function Np(tt, pt) {
      let ht = Dp[tt];
      if (pt.atomic && (ht = function(tt) {
          const pt = Mp[tt.kind];
          if (!pt) return tt;
          let ht = Pp.get(tt.kind);
          if (!ht) {
            const Lt = new Set(pt.map((tt => tt.input))),
              Rt = tt.recipes.filter((tt => !Lt.has(tt.input)));
            ht = {
              ...tt,
              recipes: [...Rt, ...pt]
            }, Pp.set(tt.kind, ht)
          }
          return ht
        }(ht)), ht.synth) return Fp(ht, pt.taught);
      if (pt.coupled && ht.couplable) return Wp(ht, pt.level);
      const Lt = ht.inputSlots && null !== pt.taught ? Zp[pt.taught] : void 0;
      if (!Lt) return ht;
      const Rt = `${tt}|${Lt.output}`;
      let At = yp.get(Rt);
      return At || (At = {
        ...ht,
        bench: Lt
      }, yp.set(Rt, At)), At
    }
    const wp = ["Diamond", "Moonstone"];

    function xp(tt) {
      return new Set(tt.flatMap((tt => tt.bonus ? [tt.output, tt.bonus.item] : [tt.output])).filter((tt => !wp.includes(tt))))
    }
    const Hp = Object.values(Dp).flatMap((tt => tt.recipes));
    xp(Hp.filter((tt => !0 !== tt.nuclear))), xp([...Hp.filter((tt => !0 === tt.nuclear)), ...Object.values(Mp).flat()]);

    function Vp(tt) {
      return null === tt.inputSlot && void 0 === tt.inputSlots && void 0 === tt.powerMade && void 0 === tt.fluidMade && !tt.treeCutter && void 0 === tt.table
    }

    function cp(tt) {
      return !0 === tt.treeCutter
    }
    const zp = ["Voltite Cell"];

    function ap(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = tt.fuels) || void 0 === ht ? void 0 : ht.some((tt => zp.includes(tt)))) && void 0 !== pt && pt
    }
    const Ep = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Nt.kd.map((tt => [tt, 8e3]))),
        ...Object.fromEntries(Nt.Zd.map((tt => [tt, 2e3]))),
        "Voltite Cell": 12e4
      },
      Sp = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Jp = {
        "Uranium Deposit": 4e3
      };

    function th(tt) {
      var pt;
      return null !== (pt = Object.keys(Sp).find((pt => Sp[pt] === tt))) && void 0 !== pt ? pt : null
    }

    function ph(tt) {
      return qp.includes(tt)
    }

    function hh(tt) {
      return !0 !== tt.nuclear || Ut()
    }
    var Lh = ht(424);
    var Rh = ht(12010),
      Ah = ht(11943),
      bh = ht(12013),
      Uh = ht(12006);
    const Gh = "Reactor Controller",
      eh = "Reactor Port",
      kh = "Battery Cell",
      mh = ["fuel", "water", "waste"],
      Th = {
        fuel: eh,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Oh = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      rh = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      fh = "Reactor Frame",
      Kh = "Reactor Glass",
      ih = {
        edge: [fh],
        cap: [Kh, eh],
        wall: [Kh, eh],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Gh]
      },
      qh = {
        edge: [kh],
        cap: [kh],
        wall: [kh],
        inside: [kh],
        ctrl: [kh]
      },
      oh = ["edge", "cap", "wall", "inside"],
      Ih = ["Reactor Slag"];

    function Qh(tt) {
      return Ih.includes(Yh(tt))
    }

    function Yh(tt) {
      const pt = tt.indexOf("|");
      return pt < 0 ? tt : tt.slice(0, pt)
    }

    function Bh(tt) {
      return Yh(tt) === Gh ? "reactor" : null
    }

    function Dh(tt) {
      return Yh(tt) !== eh ? null : tt.endsWith("|Water") ? "water" : tt.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Mh(tt) {
      const pt = Dh(tt);
      return null === pt ? null : lh(Th[mh[(mh.indexOf(pt) + 1) % mh.length]], function(tt) {
        return tt.includes(Ch)
      }(tt))
    }
    const Ch = "|meta|rot1|Formed",
      jh = new Set([fh, Kh, eh]);

    function lh(tt, pt) {
      var ht;
      const Lt = Yh(tt);
      if (!jh.has(Lt)) return tt;
      if (Lt !== eh) return pt ? Lt + Ch : Lt;
      const Rt = null !== (ht = Dh(tt)) && void 0 !== ht ? ht : "fuel";
      return pt ? "fuel" === Rt ? Lt + Ch : `${Lt}${Ch}|${"water"===Rt?"Water":"Waste"}` : Th[Rt]
    }

    function Xh(tt, pt) {
      const ht = zh(tt, pt);
      if ("Air" === ht) return !1;
      const Lt = "reactor" === tt ? ih : qh;
      return oh.some((tt => Lt[tt].includes(ht))) || "reactor" === tt && Ih.includes(ht)
    }

    function sh(tt) {
      return rh[tt]
    }

    function dh(tt) {
      var pt;
      return null !== (pt = Oh[tt]) && void 0 !== pt ? pt : Oh[1]
    }

    function Wh(tt) {
      const [pt, , ht] = dh(tt);
      return [ht, 0, -pt]
    }

    function uh(tt, pt, ht, Lt, Rt, At) {
      return {
        ctrl: [tt[0], tt[1], tt[2]],
        rot: Oh[pt] ? pt : 1,
        w: ht,
        h: Lt,
        d: Rt,
        cu: At[0],
        cv: At[1]
      }
    }

    function Ph(tt, pt) {
      return "reactor" === tt ? [Math.floor((pt - 1) / 2), 0] : [0, 0]
    }

    function gh(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt.rot;
      if (ht === tt.w && Lt === tt.h && Rt === tt.d && At === tt.rot) return tt;
      const [bt] = Ph(pt, tt.w);
      if (tt.cu === bt && tt.cv <= 1) return uh(tt.ctrl, At, ht, Lt, Rt, Ph(pt, ht));
      const Ut = (tt, pt) => Math.max(1, Math.min(pt, tt));
      return uh(tt.ctrl, At, ht, Lt, Rt, [Ut(tt.cu, ht - 2), 0 === tt.cv ? 0 : Ut(tt.cv, Lt - 2)])
    }
    const Fh = 11,
      nh = 2 * Fh + 1;
    new Uint8Array(nh * nh * nh);

    function vh(tt) {
      return tt.w * tt.h * tt.d
    }

    function Zh(tt) {
      const pt = Wh(tt.rot);
      return [tt.ctrl[0] - pt[0] * tt.cu, tt.ctrl[1] - tt.cv, tt.ctrl[2] - pt[2] * tt.cu]
    }

    function yh(tt) {
      return tt.cv * tt.d * tt.w + tt.cu
    }

    function Nh(tt, pt) {
      const ht = pt % tt.w,
        Lt = Math.floor(pt / tt.w) % tt.d;
      return [ht, Math.floor(pt / (tt.w * tt.d)), Lt]
    }

    function wh(tt, pt) {
      const [ht, Lt, Rt] = Nh(tt, pt), At = Zh(tt), bt = dh(tt.rot), Ut = Wh(tt.rot);
      return [At[0] + Ut[0] * ht - bt[0] * Rt, At[1] + Lt, At[2] + Ut[2] * ht - bt[2] * Rt]
    }

    function xh(tt, pt) {
      const ht = Zh(tt),
        Lt = dh(tt.rot),
        Rt = Wh(tt.rot),
        At = pt[0] - ht[0],
        bt = pt[2] - ht[2],
        Ut = At * Rt[0] + bt * Rt[2],
        Gt = -(At * Lt[0] + bt * Lt[2]),
        et = pt[1] - ht[1];
      return Ut < 0 || Ut >= tt.w || et < 0 || et >= tt.h || Gt < 0 || Gt >= tt.d ? -1 : (et * tt.d + Gt) * tt.w + Ut
    }

    function Hh(tt, pt) {
      if (pt === yh(tt)) return "ctrl";
      const [ht, Lt, Rt] = Nh(tt, pt), At = 0 === Lt || Lt === tt.h - 1, bt = Number(0 === ht || ht === tt.w - 1) + Number(At) + Number(0 === Rt || Rt === tt.d - 1);
      return bt >= 2 ? "edge" : 1 === bt ? At ? "cap" : "wall" : "inside"
    }

    function Vh(tt, pt) {
      const [ht, Lt, Rt] = Nh(tt, pt);
      return 0 === ht || ht === tt.w - 1 || 0 === Lt || Lt === tt.h - 1 || 0 === Rt || Rt === tt.d - 1 ? -1 : ((Lt - 1) * (tt.d - 2) + (Rt - 1)) * (tt.w - 2) + (ht - 1)
    }

    function ch(tt, pt) {
      const ht = tt.w - 2,
        Lt = tt.d - 2,
        Rt = pt % ht + 1,
        At = Math.floor(pt / ht) % Lt + 1;
      return ((Math.floor(pt / (ht * Lt)) + 1) * tt.d + At) * tt.w + Rt
    }

    function zh(tt, pt) {
      const ht = Yh(pt);
      return "reactor" === tt && ht === Gh ? fh : ht
    }

    function ah(tt, pt, ht) {
      const Lt = "ctrl" === pt ? Yh(ht) : zh(tt, ht);
      return ("reactor" === tt ? ih : qh)[pt].includes(Lt) ? "ok" : "Air" === Lt ? "missing" : Xh(tt, ht) ? "wrong" : "blocked"
    }

    function Eh(tt, pt) {
      return "battery" === tt ? kh : "inside" === pt ? null : function(tt, pt) {
        if ("inside" === pt || "ctrl" === pt || "battery" === tt) return null;
        return "edge" === pt ? fh : Kh
      }(tt, pt)
    }
    const Sh = {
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
      Jh = "Collider",
      tL = "Laser",
      pL = "Star Alloy",
      hL = "Glow Dust",
      LL = [Jh, "_Collider Focus"];

    function RL(tt) {
      return LL.indexOf(Yh(tt))
    }

    function AL(tt) {
      return Yh(tt) === tL
    }

    function bL(tt) {
      return [
        [tt[0], tt[1], tt[2]],
        [tt[0], tt[1] + 1, tt[2]]
      ]
    }
    const UL = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function GL(tt, pt, ht) {
      const Lt = UL[pt];
      return [tt[0] + Lt[0] * ht, tt[1], tt[2] + Lt[2] * ht]
    }

    function eL(tt, pt) {
      if (pt[1] !== tt[1]) return null;
      const ht = pt[0] - tt[0],
        Lt = pt[2] - tt[2];
      if (0 !== ht === (0 !== Lt)) return null;
      const Rt = Math.abs(ht + Lt);
      if (Rt > Sh.LASER_D) return null;
      return {
        dir: Lt < 0 ? 0 : ht > 0 ? 1 : Lt > 0 ? 2 : 3,
        ub: Rt
      }
    }

    function kL(tt, pt, ht) {
      const Lt = pt => Math.abs(tt[0] - pt[0]) <= 1 && Math.abs(tt[1] - pt[1]) <= 1;
      return Lt(pt) || Lt(ht)
    }

    function mL(tt, pt) {
      return function(tt, pt, ht, Lt) {
        return [0, 1, 2, 3].map((Rt => {
          for (let At = 1; At <= Sh.LASER_D; At++) {
            const bt = GL(tt, Rt, At);
            if (kL([bt[0], bt[2]], pt, ht) || !Lt(bt)) return !1
          }
          return !0
        }))
      }(bL(tt)[1], pt.spawnXZ, pt.coreXZ, (tt => tt[1] >= Rh.k && tt[1] < Rh.k + Rh.l && tt[0] >= pt.minXZ[0] && tt[0] <= pt.maxXZ[0] && tt[2] >= pt.minXZ[1] && tt[2] <= pt.maxXZ[1]))
    }
    const TL = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function OL(tt) {
      return Math.max(48 + 16 * tt, it(tt).machineAllowance)
    }
    const rL = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function fL(tt) {
      const pt = tt.split("|")[0];
      return rL.includes(pt) ? "Solar Panel" : pt === bh.d ? "Fluid Pipe" : RL(pt) >= 0 ? "Collider" : (ht = pt, TL.includes(ht) ? pt : null);
      var ht
    }
    const KL = "buildAFactory2Game:solarPanelDescription";
    const iL = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function qL(tt, pt) {
      var ht;
      return null !== (ht = iL.find((ht => {
        var Lt;
        return (null !== (Lt = tt.level(ht)) && void 0 !== Lt ? Lt : 0) >= pt
      }))) && void 0 !== ht ? ht : null
    }
    const oL = "buildAFactory2Game:";
    let IL = null;
    const QL = {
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
      YL = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      BL = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      DL = {
        "Loot Chest": `${oL}lookRuinChestName`
      };

    function ML(tt, pt) {
      var ht, Lt, Rt;
      let At = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pt;
      if ("Solar Panel" === fL(pt)) return {
        name: (0, Nt.$e)(tt.displayName("Solar Panel")),
        detail: KL,
        detailItem: null
      };
      const bt = pt.endsWith(" Ore"),
        Gt = (IL ??= new Set([...Object.keys((0, Ah.f)()), ...Object.keys((0, bh.v)())].map((tt => tt.split("|")[0]))), IL).has(pt),
        et = bt || Gt ? null : function(tt) {
          var pt;
          return tt.endsWith(" Log") && !tt.startsWith("Barkless ") ? "lookLog" : tt.endsWith(" Sapling") ? "lookSapling" : tt.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (pt = QL[tt]) && void 0 !== pt ? pt : null
        }(pt);
      if (!tt.isBlock(pt) || !bt && !Gt && null === et) return null;
      const kt = null !== (ht = DL[pt]) && void 0 !== ht ? ht : (0, Nt.hc)(pt, null !== (Lt = tt.displayName(At)) && void 0 !== Lt ? Lt : tt.displayName(pt));
      if (null !== et) return {
        name: kt,
        detail: `${oL}${et}`,
        detailItem: null
      };
      const mt = null !== (Rt = YL[pt]) && void 0 !== Rt ? Rt : Ut() ? BL[pt] : void 0;
      if (Gt && void 0 !== mt) return {
        name: kt,
        detail: `${oL}${mt}`,
        detailItem: null
      };
      const Tt = Sp[pt];
      if (void 0 !== Tt) return {
        name: kt,
        detail: `${oL}lookDeposit`,
        detailItem: (0, Nt.hc)(Tt, tt.displayName(Tt))
      };
      const Ot = tt.harvestLevel(pt);
      if (bt && "rock" === tt.harvestType(pt) && 0 !== Ot) {
        const pt = qL(tt, null !== Ot && void 0 !== Ot ? Ot : 0);
        if (pt === iL[0]) return {
          name: kt,
          detail: `${oL}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== pt) return {
          name: kt,
          detail: `${oL}lookPickaxe`,
          detailItem: (0, Nt.hc)(pt, tt.displayName(pt))
        }
      }
      return {
        name: kt,
        detail: (0, Nt.$e)(tt.description(pt)),
        detailItem: null
      }
    }

    function CL(tt) {
      return tt < Rh.k - 24
    }
    const jL = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const lL = "Wrench",
      XL = "Nova Wrench";

    function sL(tt) {
      return tt === lL || tt === XL
    }
    const dL = [...Rh.x, "Belt Lift", "Belt Drop"];
    const WL = ["Belt Lift", "Belt Drop"],
      uL = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function PL(tt) {
      return tt.split("|")[0]
    }

    function gL(tt) {
      const pt = /\|rot(\d)/.exec(tt);
      return pt ? Number(pt[1]) : 1
    }

    function FL(tt) {
      return tt % 4 + 1
    }

    function nL(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === pt && "" === ht ? tt : `${tt}|meta|rot${pt}${ht}`
    }

    function vL(tt) {
      return PL(tt) === Rh.s ? (0, Rh.F)(tt) ? "gateRight" : "gateLeft" : (0, Rh.M)(tt)
    }

    function ZL(tt) {
      const pt = PL(tt),
        ht = gL(tt);
      if (Rh.x.includes(pt)) return (0, Rh.A)(pt, FL(ht), null);
      if (pt === Rh.e) return (0, Rh.Q)(FL(ht), (0, Rh.I)(tt));
      if (pt === Rh.u) {
        const Lt = uL[(0, Rh.M)(tt)];
        return null === Lt ? nL(pt, FL(ht)) : nL(pt, ht, Rh.v[Lt])
      }
      return pt === Rh.s ? (0, Rh.F)(tt) ? nL(pt, FL(ht)) : nL(pt, ht, Rh.h) : Uh.e.includes(pt) && !WL.includes(pt) || ph(pt) ? nL(pt, FL(ht)) : null
    }

    function yL(tt) {
      return Uh.e.includes(tt) || ph(tt) || null !== fL(tt)
    }

    function NL(tt) {
      return "Solar Panel" === fL(tt)
    }
    const wL = "buildAFactory2Game:",
      xL = {
        leftFront: `${wL}lookSplitDetail_leftFront`,
        frontRight: `${wL}lookSplitDetail_frontRight`,
        gateRight: `${wL}lookGateDetail_gateRight`
      };

    function HL(tt, pt) {
      var ht;
      let Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Rt = vL(tt),
        At = null === Rt ? null : `${wL}${Rt.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Rt}`,
        bt = null === Rt ? null : null !== (ht = xL[Rt]) && void 0 !== ht ? ht : null;
      if (sL(pt) && Lt) {
        const ht = PL(tt);
        return pt === XL && Ut() && function(tt) {
          return dL.includes(PL(tt))
        }(tt) ? {
          mode: At,
          detail: bt,
          next: `${wL}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: At,
          detail: bt,
          next: yL(ht) && !NL(ht) ? `${wL}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Gt = sL(pt) ? ZL(tt) : null;
      if (null === Gt) return {
        mode: At,
        detail: bt,
        next: null,
        nextState: null
      };
      const et = vL(Gt);
      return null === et || gL(Gt) !== gL(tt) ? {
        mode: At,
        detail: bt,
        next: `${wL}lookWrenchTurn`,
        nextState: null
      } : {
        mode: At,
        detail: bt,
        next: `${wL}lookWrenchNext`,
        nextState: `${wL}lookWrenchState_${et}`
      }
    }
    const VL = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const cL = "Arc Caster",
      zL = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      aL = (Object.values(zL), "Jet Chestplate"),
      EL = "Nova Jet Chestplate",
      SL = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      JL = Object.values(SL);

    function tR(tt, pt, ht) {
      return Math.min(function(tt) {
        return Ut() && mt(tt) >= 5 ? 20 : 10
      }(ht), Math.floor(function(tt, pt) {
        return Math.max(0, tt) + (Ut() ? Math.max(0, pt) : 0)
      }(tt, pt) / 5))
    }

    function pR(tt, pt, ht) {
      const Lt = tR(pt, ht, tt),
        Rt = mt(tt),
        At = (Rt >= 3 ? 55 : Rt >= 1 ? 50 : tt >= 8 ? 45 : 30) + Lt,
        bt = Math.max(100 + Lt, 2 * At);
      return {
        arcDamage: At,
        arcPierce: tt >= 7 ? 2 : 1,
        arcChain: tt >= 10,
        barrierMax: (Rt >= 4 ? 100 : Rt >= 2 ? 90 : tt >= 9 ? 80 : tt >= 6 ? 60 : 40) + 5 * Lt,
        barrierRegenPerS: Rt >= 5 ? 20 : tt >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Lt,
        novaShieldRegenPerS: 32,
        bladeDamage: bt,
        bladePunch: Math.round(.5 * bt),
        forgeRank: Lt
      }
    }
    const hR = {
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
    var LR = ht(40933),
      RR = ht(3986),
      AR = ht(3981),
      bR = ht(22),
      UR = ht(1982),
      GR = ht(1330),
      eR = ht.n(GR);

    function kR(tt) {
      return !0 === tt.field
    }
    const mR = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function TR(tt) {
      return mR.has(tt) ? `buildAFactory2Game:itemPlural_${(0,Nt.Ue)(tt)}` : null
    }
    var OR = ht(1418),
      rR = ht(1679),
      fR = ht(2509),
      KR = ht(2353),
      iR = ht(1706),
      qR = ht(40926),
      oR = ht(26),
      IR = ht(40921),
      QR = ht(42693);
    const YR = "baf2QuestView",
      BR = "baf2PlayerY",
      DR = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class MR {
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
      set(tt, pt) {
        var ht, Lt, Rt, At, bt, Ut, Gt, et;
        const kt = JSON.stringify(tt.baf2QuestName) === JSON.stringify(this.view.name),
          mt = new Set(this.view.rows.filter((tt => tt.done)).map((tt => tt.id))),
          Tt = new Set(this.view.rows.filter((tt => tt.justFinished)).map((tt => tt.id))),
          Ot = tt.baf2QuestSide,
          rt = null !== Ot && !0 === tt.baf2QuestSideFocus;
        let ft = !1,
          Kt = 0;
        const it = tt.baf2QuestSteps.map((tt => {
            const pt = uR(tt, DR.has(tt[0]) ? tt[0] : "" + Kt++),
              ht = kt && pt.done && !mt.has(pt.id);
            return pt.justFinished = ht || kt && pt.done && Tt.has(pt.id), ft ||= ht, pt
          })),
          qt = WR(it);
        qt >= 0 && !rt && (it[qt].current = !0);
        const ot = !kt && null !== tt.baf2QuestName,
          It = JSON.stringify(Ot && [Ot[0], Ot[1]]),
          Qt = It === JSON.stringify(null !== (ht = null === (Lt = this.view.side) || void 0 === Lt ? void 0 : Lt.name) && void 0 !== ht ? ht : null),
          Yt = null !== Ot && !this.sidesSeen.has(It);
        Yt && this.sidesSeen.add(It), this.serverTutorial = null !== (Rt = tt.baf2QuestTutorial) && void 0 !== Rt ? Rt : "on", (null !== (At = tt.baf2QuestTutorialSeq) && void 0 !== At ? At : 0) >= this.pickSeq && this.endPick();
        const Bt = !kt || !Qt || tt.baf2QuestTier !== this.view.tier;
        this.view = {
          name: tt.baf2QuestName,
          rows: it,
          reward: tt.baf2QuestReward,
          goal: tt.baf2QuestGoal,
          pulse: this.view.pulse + (ft || ot ? 1 : 0),
          itemNames: pt,
          side: Ot && {
            name: [Ot[0], Ot[1]],
            row: {
              ...uR(Ot[2], "side"),
              current: rt
            },
            goal: null !== (bt = Ot[3]) && void 0 !== bt ? bt : null
          },
          sideCameUpAt: Yt ? Date.now() : this.view.sideCameUpAt,
          tier: tt.baf2QuestTier,
          core: tt.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Ut = tt.baf2QuestAlso) && void 0 !== Ut ? Ut : [],
          depth: null !== (Gt = tt.baf2QuestDepth) && void 0 !== Gt ? Gt : null,
          tutorial: null !== (et = this.pickedTutorial) && void 0 !== et ? et : this.serverTutorial,
          tutorialKnown: !0
        }, this.bm(), ft && this.scheduleClear(), Bt && this.requestBook()
      }
      setTutorial(tt) {
        return this.endPick(), this.pickedTutorial = tt, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.bm()
        }), QR.b), this.view = {
          ...this.view,
          tutorial: tt
        }, this.bm(), this.pickSeq
      }
      onPlayerY(tt) {
        const pt = Math.floor(tt);
        pt !== this.playerY && (this.playerY = pt, this.view.depth && oR.m.bm(BR, pt))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(tt) {
        this.view = {
          ...this.view,
          chapters: tt.baf2BookChapters
        }, this.bm()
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
          }, this.bm()
        }), 2400)
      }
      bm() {
        oR.m.bm(YR, this.view, !0)
      }
    }

    function CR(tt, pt) {
      return tt.sideCameUpAt > 0 && pt - tt.sideCameUpAt < 2400
    }

    function jR(tt) {
      return (null === tt.name || lR(tt)) && null === tt.side && null !== tt.chapters
    }

    function lR(tt) {
      var pt;
      return "quest_forgeOngoing" === (null === (pt = tt.name) || void 0 === pt ? void 0 : pt[0])
    }

    function XR(tt) {
      return tt.filter((tt => !DR.has(tt.key)))
    }

    function sR(tt) {
      return tt.key.startsWith("stepCraft")
    }

    function dR(tt, pt) {
      const ht = new Set,
        Lt = tt.side ? [...tt.rows, tt.side.row] : tt.rows;
      for (const At of Lt)
        if (!At.done) {
          !At.item || pt && !sR(At) || ht.add(At.item);
          for (const [tt, pt, Lt] of null !== (Rt = At.chips) && void 0 !== Rt ? Rt : []) {
            var Rt;
            pt < Lt && ht.add(tt)
          }
        } return ht
    }

    function WR(tt) {
      const pt = tt.findIndex((tt => !tt.done && !tt.away));
      return pt >= 0 ? pt : tt.findIndex((tt => !tt.done))
    }

    function uR(tt, pt) {
      let [ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt] = tt;
      return {
        id: pt,
        key: ht,
        params: Lt,
        item: Rt,
        amount: At,
        total: bt,
        done: Ut,
        chips: null !== Gt && void 0 !== Gt ? Gt : null,
        current: !1,
        away: !0 === et,
        madeFor: null !== kt && void 0 !== kt ? kt : [],
        also: null !== mt && void 0 !== mt ? mt : [],
        justFinished: !1
      }
    }
    const PR = "baf2QuestItems",
      gR = new Set;
    let FR = new Set,
      nR = null;

    function vR(tt) {
      const pt = Xt(tt.tutorial),
        ht = pt ? dR(tt, !0) : gR;
      "inventory" === bR.b.get("openInGameMenuName") ? (nR = null, (0, IR.r)(ht)) : nR = ht;
      const Lt = pt ? dR(tt, !1) : gR;
      (0, qR.d)(Lt, FR) || (FR = Lt, oR.m.bm(PR, FR))
    }

    function ZR() {
      return (0, iR.c)(PR, (() => FR))
    }
    var yR = ht(42698);
    const NR = [{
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

    function wR(tt, pt) {
      return [`Deposit Seed (${tt})`, {
        item: Sp[`${tt} Deposit`],
        amount: pt
      }]
    }
    const xR = Object.fromEntries([wR("Coal", 8), wR("Iron", 8), wR("Copper", 8), wR("Gold", 6), wR("Voltite", 4), wR("Uranium", 4)]),
      HR = "Relay Coil",
      VR = new Map;

    function cR(tt) {
      let pt = VR.get(tt);
      if (!pt) {
        const ht = Math.max(1, tt);
        pt = NR.filter((tt => {
          var pt;
          return ht >= tt.fromTier && ht <= (null !== (pt = tt.untilTier) && void 0 !== pt ? pt : 1 / 0)
        })).map((tt => tt.later && ht >= tt.later.tier ? {
          ...tt,
          weight: tt.later.weight
        } : tt)), VR.set(tt, pt)
      }
      return pt
    }

    function zR(tt) {
      return cR(tt).some((tt => {
        let {
          item: pt
        } = tt;
        return pt === HR
      }))
    }

    function aR(tt) {
      return tt.startsWith("Deposit Seed (")
    }

    function ER(tt, pt) {
      const ht = cR(tt);
      return pt ? ht.filter((tt => pt(tt.item))) : ht
    }

    function SR(tt) {
      return tt.reduce(((tt, pt) => tt + pt.weight), 0)
    }

    function JR(tt, pt) {
      const ht = ER(tt, pt),
        Lt = SR(ht);
      return ht.map((tt => ({
        find: tt,
        chance: tt.weight / Lt
      })))
    }
    const tA = 6e4,
      pA = new Intl.NumberFormat("en-US");

    function hA(tt, pt) {
      const ht = tt >= 10 ? Math.round(tt) : Math.round(10 * tt) / 10;
      return 0 === ht ? "0" : `${pt}${pA.format(ht)}`
    }

    function LA(tt) {
      return tt < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? pA.format(tt) : tt < 1e6 ? `${tt<1e5?Math.floor(tt/100)/10:Math.floor(tt/1e3)}k` : Math.floor(tt / 1e5) / 10 + "M"
    }

    function RA(tt) {
      return tt < 0 ? "\u2212" + -tt : String(tt)
    }

    function AA(tt, pt) {
      const ht = Math.max(1, Math.round(pt));
      if (ht < 60) return tt("buildAFactory2Game:durationSeconds", {
        seconds: String(ht)
      });
      const Lt = Math.round(ht / 60);
      if (Lt < 60) return tt("buildAFactory2Game:durationMinutes", {
        minutes: String(Lt)
      });
      const Rt = String(Math.floor(Lt / 60));
      return Lt % 60 === 0 ? tt("buildAFactory2Game:durationWholeHours", {
        hours: Rt
      }) : tt("buildAFactory2Game:durationHours", {
        hours: Rt,
        minutes: String(Lt % 60)
      })
    }
    var bA = ht(42707),
      UA = ht(1504);

    function GA(tt, pt) {
      return null !== tt && tt > pt + 1
    }

    function eA(tt) {
      const pt = 100 * tt;
      return String(pt <= 0 || pt >= 1 ? Math.round(pt) : Math.max(.1, Math.round(10 * pt) / 10))
    }

    function kA(tt) {
      let {
        item: pt,
        amount: ht
      } = tt;
      return (0, UA.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, UA.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), ht > 1 && (0, UA.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", ht]
        })]
      })
    }

    function mA(tt) {
      let {
        label: pt,
        names: ht
      } = tt;
      const [Rt, At] = (0, Lt.useState)(!1), bt = ht.join(" / ");
      return (0, UA.jsxs)(UA.Fragment, {
        children: [(0, UA.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: bt,
          "aria-expanded": Rt,
          onClick: () => {
            At(!Rt)
          },
          children: pt
        }), Rt && (0, UA.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: bt
        })]
      })
    }

    function TA(tt) {
      let {
        tier: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), {
        key: Lt,
        params: Rt
      } = Ot(pt, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), At = ht(`buildAFactory2Game:${Lt}`, Rt);
      return (0, UA.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, UA.jsx)(rR.e, {
          name: "lock"
        }), At]
      })
    }
    const OA = (0, Lt.createContext)(null);

    function rA() {
      const {
        t: tt
      } = (0, OR.A)(), pt = (0, Lt.useContext)(OA);
      return (0, Lt.useEffect)((() => null === pt || void 0 === pt ? void 0 : pt()), [pt]), (0, UA.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: tt("buildAFactory2Game:recipeForQuest"),
        "aria-label": tt("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function fA(tt) {
      let {
        title: pt,
        count: ht,
        children: Rt,
        startOpen: At = !0
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), [Ut, Gt] = (0, Lt.useState)((() => At && !(0, bA.b)())), [et, kt] = (0, Lt.useState)(0), mt = (0, Lt.useCallback)((() => (kt((tt => tt + 1)), () => {
        kt((tt => tt - 1))
      })), []);
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2Recipes", {
          Open: Ut
        }),
        children: [(0, UA.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Gt(!Ut)
          },
          "aria-expanded": Ut,
          children: [bt("buildAFactory2Game:recipesToggle", {
            title: pt,
            count: String(ht)
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Ut ? "\u25be" : "\u25b8"
          })]
        }), Ut && (0, UA.jsxs)(OA.Provider, {
          value: mt,
          children: [(0, UA.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Rt
          }), et > 0 && (0, UA.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, UA.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), bt("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const KA = "buildAFactory2Game:",
      iA = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const qA = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      oA = {
        "Uranium Grit": At,
        "Raw Uranium": At
      };

    function IA(tt) {
      var pt;
      return null !== (pt = oA[tt]) && void 0 !== pt ? pt : Math.max(Rp(tt), qA[tt] ? Rp(qA[tt]) : 1, function(tt) {
        const pt = Rt.findIndex((pt => pt.cost.some((pt => pt.item === tt))));
        return pt > At ? pt : 1
      }(tt))
    }

    function QA(tt, pt) {
      return YA(pt) ? IA(pt) : function(tt) {
        if (iA.has(tt)) return 1;
        const pt = Rt.findIndex((pt => pt.newDeposits.some((pt => {
          let {
            block: ht
          } = pt;
          return ht === tt
        }))));
        return pt < 0 ? 1 : pt + 1
      }(tt)
    }

    function YA(tt) {
      return tt in oA || mt(IA(tt)) > 0
    }

    function BA(tt, pt) {
      return Np(tt, {
        coupled: !1,
        taught: null,
        atomic: Ut() && pt >= 11
      }).recipes
    }

    function DA(tt, pt) {
      const ht = Tt(tt, pt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mt(tt) > 0);
      return "open" === ht || "locked" === ht
    }

    function MA(tt, pt) {
      return tt.map(((tt, ht) => ({
        value: tt,
        idx: ht,
        tier: pt(tt)
      }))).sort(((tt, pt) => tt.tier - pt.tier || tt.idx - pt.idx)).map((tt => {
        let {
          value: pt
        } = tt;
        return pt
      }))
    }

    function CA(tt, pt, ht) {
      const Lt = Tt(tt, pt);
      if ("hidden" === Lt || "open" === Lt) return null;
      if ("teaser" === Lt) return {
        tag: {
          translationKey: `${KA}${ht?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${KA}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Rt = Ot(tt, {
          tier: ht ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        At = Ot(tt, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${KA}${Rt.key}`,
          params: Rt.params
        },
        reason: {
          translationKey: `${KA}${At.key}`,
          params: At.params
        }
      }
    }

    function jA(tt) {
      return !aR(tt)
    }

    function lA(tt) {
      let {
        seconds: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)();
      return (0, UA.jsx)(fA, {
        title: ht("buildAFactory2Game:recipesCuts", {
          seconds: pt
        }),
        count: 1,
        children: (0, UA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, UA.jsx)(kA, {
            item: "Maple Sapling",
            amount: 1
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UA.jsx)(kA, {
            item: "Maple Log",
            amount: 1
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipeName",
            children: ht("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function XA(tt) {
      let {
        fertilised: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)();
      return (0, UA.jsxs)(fA, {
        title: ht("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, UA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, UA.jsx)(kA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UA.jsx)(kA, {
            item: "Wheat",
            amount: 1
          }), (0, UA.jsx)(kA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipeName",
            children: ht("buildAFactory2Game:recipeField")
          })]
        }), (0, UA.jsxs)("li", {
          className: eR()("Baf2Recipe", {
            InUse: pt
          }),
          children: [(0, UA.jsx)(kA, {
            item: "Fertiliser",
            amount: 1
          }), (0, UA.jsx)("span", {
            className: "Baf2RecipeName",
            children: ht("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function sA(tt) {
      let {
        tier: pt,
        seconds: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = function(tt) {
        return tt >= 5 ? rp : Op
      }(pt);
      return (0, UA.jsx)(fA, {
        title: Lt("buildAFactory2Game:recipesBringsUp", {
          seconds: ht
        }),
        count: Rt.length,
        children: Rt.map((tt => {
          let {
            item: pt,
            chance: ht
          } = tt;
          return (0, UA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, UA.jsx)(kA, {
              item: pt,
              amount: 1
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Lt, pt)
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Lt("buildAFactory2Game:recipeChance", {
                percent: eA(ht)
              })
            })]
          }, pt)
        }))
      })
    }

    function dA(tt) {
      let {
        tier: pt,
        seconds: ht,
        noSeeds: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), At = ZR(), bt = JR(pt, Lt ? jA : void 0), Ut = Lt && JR(pt).length > bt.length, Gt = zR(pt);
      return (0, UA.jsxs)(fA, {
        title: Rt("buildAFactory2Game:recipesRecycles", {
          seconds: ht
        }),
        count: bt.length,
        children: [bt.map((tt => {
          let {
            find: pt,
            chance: ht
          } = tt;
          return (0, UA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [At.has(pt.item) && (0, UA.jsx)(rA, {}), (0, UA.jsx)(kA, {
              item: pt.item,
              amount: pt.amount
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Rt, pt.item)
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Rt("buildAFactory2Game:recipeChance", {
                percent: eA(ht)
              })
            })]
          }, pt.item)
        })), Ut && (0, UA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UA.jsx)("span", {
            className: "Baf2RecipeName",
            children: Rt("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Gt && (0, UA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UA.jsx)("span", {
            className: "Baf2RecipeName",
            children: Rt("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function WA(tt) {
      let {
        tier: pt,
        seconds: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = Object.entries(xR).filter((tt => {
        let [, {
          item: ht
        }] = tt;
        return DA(IA(ht), pt, YA(ht))
      }));
      return (0, UA.jsx)(fA, {
        title: Lt("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: ht
        }),
        count: Rt.length,
        children: Rt.map((tt => {
          let [pt, {
            item: ht,
            amount: Rt
          }] = tt;
          return (0, UA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, UA.jsx)(kA, {
              item: pt,
              amount: 1
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UA.jsx)(kA, {
              item: ht,
              amount: Rt
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Lt, ht)
            })]
          }, pt)
        }))
      })
    }

    function uA(tt) {
      let {
        tier: pt,
        seconds: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = ZR(), At = MA(Object.entries(Sp).filter((tt => {
        let [ht, Lt] = tt;
        return DA(QA(ht, Lt), pt, YA(Lt))
      })), (tt => {
        let [pt, ht] = tt;
        return QA(pt, ht)
      }));
      return (0, UA.jsx)(fA, {
        title: Lt("buildAFactory2Game:recipesDigs", {
          seconds: ht
        }),
        count: At.length,
        children: At.map((tt => {
          let [ht, At] = tt;
          const bt = QA(ht, At),
            Ut = bt > pt ? bt : null,
            Gt = Jp[ht],
            et = null === Ut && Rt.has(At);
          return (0, UA.jsxs)("li", {
            className: eR()("Baf2Recipe", {
              Locked: null !== Ut,
              Far: GA(Ut, pt)
            }),
            children: [et && (0, UA.jsx)(rA, {}), (0, UA.jsx)(kA, {
              item: ht,
              amount: 1
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UA.jsx)(kA, {
              item: At,
              amount: 1
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Lt, At)
            }), void 0 !== Gt && (0, UA.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Lt("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Gt)
              })
            }), null !== Ut && (0, UA.jsx)(TA, {
              tier: Ut
            })]
          }, ht)
        }))
      })
    }

    function PA(tt) {
      var pt;
      let {
        def: ht,
        seconds: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)();
      return (0, UA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (pt = ht.fuels) && void 0 !== pt ? pt : []).map((tt => (0, UA.jsx)(kA, {
            item: tt,
            amount: 1
          }, tt))), (0, UA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, UA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UA.jsx)(rR.e, {
              name: "bolt"
            }), Rt("buildAFactory2Game:recipePower", {
              power: Ap(ht.powerMade),
              seconds: Lt
            })]
          })]
        })
      })
    }

    function gA(tt) {
      let {
        def: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)();
      return (0, UA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UA.jsx)(rR.e, {
              name: "bolt"
            }), ht("buildAFactory2Game:recipeMixer", {
              cryo: hA((0, bp.G)(pt, pt.cryoMade), "")
            })]
          })
        })
      })
    }

    function FA(tt) {
      let {
        def: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)();
      return (0, UA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, UA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, UA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, UA.jsx)(rR.e, {
              name: "bolt"
            }), ht("buildAFactory2Game:recipeCondenser", {
              power: hA((0, bp.G)(pt, pt.powerPerOp), ""),
              water: hA((0, bp.G)(pt, pt.fluidMade), "")
            })]
          })
        })
      })
    }

    function nA(tt) {
      let {
        kind: pt,
        def: ht,
        input: Lt,
        tier: Rt,
        noSeeds: At = !1
      } = tt;
      const bt = String(ht.opMs / 1e3);
      return cp(ht) ? (0, UA.jsx)(lA, {
        seconds: bt
      }) : ht.field ? (0, UA.jsx)(XA, {
        fertilised: null !== Lt
      }) : ht.table ? (0, UA.jsx)(sA, {
        tier: Rt,
        seconds: bt
      }) : ht.recycles ? (0, UA.jsxs)(UA.Fragment, {
        children: [(0, UA.jsx)(dA, {
          tier: Rt,
          seconds: bt,
          noSeeds: At
        }), (0, UA.jsx)(WA, {
          tier: Rt,
          seconds: bt
        })]
      }) : Vp(ht) ? (0, UA.jsx)(uA, {
        tier: Rt,
        seconds: bt
      }) : void 0 !== ht.fluidMade ? (0, UA.jsx)(FA, {
        def: ht
      }) : void 0 !== ht.cryoMade ? (0, UA.jsx)(gA, {
        def: ht
      }) : void 0 !== ht.powerMade ? (0, UA.jsx)(PA, {
        def: ht,
        seconds: bt
      }) : (0, UA.jsx)(vA, {
        kind: pt,
        input: Lt,
        tier: Rt,
        seconds: bt
      })
    }

    function vA(tt) {
      let {
        kind: pt,
        input: ht,
        tier: Lt,
        seconds: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), bt = ZR(), Ut = MA(function(tt) {
        const pt = new Map;
        for (const Rt of tt) {
          var ht, Lt;
          const tt = [Rt.output, Rt.outputAmount, Rt.inputAmount, null === (ht = Rt.bonus) || void 0 === ht ? void 0 : ht.item, null === (Lt = Rt.bonus) || void 0 === Lt ? void 0 : Lt.chance].join("|"),
            At = pt.get(tt);
          At ? At.inputs.push(Rt.input) : pt.set(tt, {
            inputs: [Rt.input],
            inputAmount: Rt.inputAmount,
            output: Rt.output,
            outputAmount: Rt.outputAmount,
            bonus: Rt.bonus
          })
        }
        return [...pt.values()]
      }(BA(pt, Lt).filter(hh)), (tt => IA(tt.output))).filter((tt => DA(IA(tt.output), Lt, YA(tt.output))));
      return (0, UA.jsx)(fA, {
        title: At("buildAFactory2Game:recipesEach", {
          seconds: Rt
        }),
        count: Ut.length,
        children: Ut.map((tt => {
          const pt = null !== ht && tt.inputs.includes(ht),
            Rt = tt.inputs.length > 3 ? [pt ? ht : tt.inputs[0]] : tt.inputs,
            Ut = IA(tt.output) > Lt ? IA(tt.output) : null,
            Gt = null === Ut && bt.has(tt.output);
          return (0, UA.jsxs)("li", {
            className: eR()("Baf2Recipe", {
              InUse: pt,
              Locked: null !== Ut,
              Far: GA(Ut, Lt)
            }),
            children: [Gt && (0, UA.jsx)(rA, {}), Rt.map(((pt, ht) => (0, UA.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [ht > 0 && (0, UA.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, UA.jsx)(kA, {
                item: pt,
                amount: tt.inputAmount
              })]
            }, pt))), Rt.length < tt.inputs.length && (0, UA.jsx)(mA, {
              label: At("buildAFactory2Game:recipeMore", {
                count: String(tt.inputs.length - Rt.length)
              }),
              names: tt.inputs.filter((tt => !Rt.includes(tt))).map((tt => (0, yR.f)(At, tt)))
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, UA.jsx)(kA, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(At, tt.output)
            }), tt.bonus && (0, UA.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [At("buildAFactory2Game:recipeBonus", {
                percent: eA(tt.bonus.chance)
              }), (0, UA.jsx)(kA, {
                item: tt.bonus.item,
                amount: 1
              })]
            }), null !== Ut && (0, UA.jsx)(TA, {
              tier: Ut
            })]
          }, `${tt.output}|${tt.inputs[0]}`)
        }))
      })
    }

    function ZA(tt) {
      let {
        taught: pt,
        tier: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = ZR(), At = MA(Object.values(Zp), (tt => tt.tier)).filter((tt => DA(tt.tier, ht)));
      return (0, UA.jsx)(fA, {
        title: Lt("buildAFactory2Game:benchCanMake"),
        count: At.length,
        startOpen: !1,
        children: At.map((tt => {
          const At = tt.tier > ht,
            bt = !At && Rt.has(tt.output);
          return (0, UA.jsxs)("li", {
            className: eR()("Baf2Recipe", {
              InUse: tt.output === pt,
              Locked: At,
              Far: GA(At ? tt.tier : null, ht)
            }),
            children: [bt && (0, UA.jsx)(rA, {}), (0, UA.jsx)(kA, {
              item: tt.output,
              amount: tt.outputAmount
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Lt, tt.output)
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), tt.inputs.map((tt => (0, UA.jsx)(kA, {
              item: tt.item,
              amount: tt.amount
            }, tt.item))), At && (0, UA.jsx)(TA, {
              tier: tt.tier
            })]
          }, tt.output)
        }))
      })
    }
    var yA, NA, wA, xA, HA;
    const VA = Dp.Generator,
      cA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      zA = 1e3 * (null !== (yA = VA.powerMade) && void 0 !== yA ? yA : 0) / VA.opMs,
      aA = Math.min(...(null !== (NA = VA.fuels) && void 0 !== NA ? NA : []).map((tt => Ep[tt]))) / 1e3,
      EA = Dp["Volt Engine"],
      SA = 1e3 * (null !== (wA = EA.powerMade) && void 0 !== wA ? wA : 0) / EA.opMs,
      JA = Ep[null !== (xA = null === (HA = EA.fuels) || void 0 === HA ? void 0 : HA[0]) && void 0 !== xA ? xA : ""] / 1e3;

    function tb(tt) {
      let {
        item: pt,
        label: ht,
        value: Lt,
        note: Rt,
        dim: At
      } = tt;
      return (0, UA.jsxs)("li", {
        className: eR()("Baf2PowerRow", {
          Dim: At
        }),
        children: [(0, UA.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, UA.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, UA.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: ht
          }), Rt && (0, UA.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Rt
          })]
        }), (0, UA.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Lt
        })]
      })
    }

    function pb(tt, pt, ht, Lt) {
      var Rt;
      const At = void 0 === Lt ? Dp[tt] : function(tt, pt) {
          if (null === pt) return tt;
          let ht = pp.get(pt);
          return ht || (ht = {
            ...tt,
            powerPerOp: tp(tt, pt),
            farmMob: pt
          }, pp.set(pt, ht)), ht
        }(Dp[tt], Lt),
        bt = pt && At.couplable ? Wp(At, ht) : At;
      return 1e3 * (null !== (Rt = bt.powerPerOp) && void 0 !== Rt ? Rt : 0) / bt.opMs
    }

    function hb(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut, Gt;
      let {
        message: et
      } = tt;
      const {
        t: kt
      } = (0, OR.A)(), mt = (tt, pt) => kt("buildAFactory2Game:powerPerSecond", {
        rate: hA(tt, pt)
      }), [Tt, Ot] = et.baf2PowerGenerators, rt = et.baf2PowerGeneratorFuel, ft = et.baf2PowerSunPanels, Kt = null !== (pt = et.baf2PowerSunShare) && void 0 !== pt ? pt : 1, it = et.baf2PowerVaults, qt = et.baf2PowerUsers, [ot, It] = null !== (ht = et.baf2PowerEngines) && void 0 !== ht ? ht : [0, 0], Qt = null !== (Lt = et.baf2PowerEngineCells) && void 0 !== Lt ? Lt : 0, Yt = null !== (Rt = et.baf2PowerPads) && void 0 !== Rt ? Rt : 0, Bt = null !== (At = et.baf2PowerCharge) && void 0 !== At ? At : 0, [Dt, Mt] = null !== (bt = et.baf2PowerReactors) && void 0 !== bt ? bt : [0, 0], [Ct, jt] = null !== (Ut = et.baf2PowerBatteries) && void 0 !== Ut ? Ut : [0, 0];
      let lt = kt("buildAFactory2Game:powerEngineCells", {
        amount: String(Qt)
      });
      Qt > 0 && It > 0 && (lt = kt("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Qt),
        time: AA(kt, Qt * JA / It)
      }));
      let Xt = kt("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(rt)
      });
      rt > 0 && Ot > 0 && (Xt = kt("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(rt),
        time: AA(kt, rt * aA / Ot)
      }));
      const st = Tt + ot + ft + Dt;
      return (0, UA.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, UA.jsxs)("section", {
          children: [(0, UA.jsxs)("h3", {
            children: [kt("buildAFactory2Game:powerMaking"), (0, UA.jsx)("span", {
              children: mt(et.baf2PowerMadePerS, "+")
            })]
          }), (0, UA.jsxs)("ul", {
            children: [0 === st && (0, UA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: kt("buildAFactory2Game:powerNoMakers")
            }), Tt > 0 && (0, UA.jsx)(tb, {
              item: "Generator",
              label: `${(0,yR.f)(kt,"Generator")} \xd7${Tt}`,
              note: `${kt("buildAFactory2Game:powerRunning",{amount:String(Ot)})} \xb7 ${Xt}`,
              value: mt(Ot * zA, "+"),
              dim: 0 === Ot
            }), ot > 0 && (0, UA.jsx)(tb, {
              item: "Volt Engine",
              label: `${(0,yR.f)(kt,"Volt Engine")} \xd7${ot}`,
              note: `${kt("buildAFactory2Game:powerRunning",{amount:String(It)})} \xb7 ${lt}`,
              value: mt(It * SA, "+"),
              dim: 0 === It
            }), ft > 0 && (0, UA.jsx)(tb, {
              item: "Solar Panel",
              label: `${(0,yR.f)(kt,"Solar Panel")} \xd7${ft}`,
              note: kt(Kt < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: mt(4 * ft * Kt, "+")
            }), Dt > 0 && (0, UA.jsx)(tb, {
              item: "Reactor Frame",
              label: `${kt("buildAFactory2Game:powerReactors")} \xd7${Dt}`,
              note: kt("buildAFactory2Game:powerRunning", {
                amount: String(Mt)
              }),
              value: mt(null !== (Gt = et.baf2PowerReactorPerS) && void 0 !== Gt ? Gt : 0, "+"),
              dim: 0 === Mt
            })]
          })]
        }), (0, UA.jsxs)("section", {
          children: [(0, UA.jsxs)("h3", {
            children: [kt("buildAFactory2Game:powerStorage"), (0, UA.jsx)("span", {
              children: Ap(et.baf2PowerCap)
            })]
          }), (it > 0 || Ct > 0) && (0, UA.jsxs)("ul", {
            children: [it > 0 && (0, UA.jsx)(tb, {
              item: "Charge Vault",
              label: `${(0,yR.f)(kt,"Charge Vault")} \xd7${it}`,
              value: `+${Ap(8e3*it)}`
            }), Ct > 0 && (0, UA.jsx)(tb, {
              item: "Battery Cell",
              label: `${kt("buildAFactory2Game:powerBatteries")} \xd7${Ct}`,
              value: `+${Ap(jt)}`
            })]
          })]
        }), (0, UA.jsxs)("section", {
          children: [(0, UA.jsxs)("h3", {
            children: [kt("buildAFactory2Game:powerUsing"), (0, UA.jsx)("span", {
              children: mt(et.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, UA.jsxs)("ul", {
            children: [0 === qt.length && 0 === Yt && 0 === Bt && (0, UA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: kt("buildAFactory2Game:powerNoUsers")
            }), qt.map((tt => {
              let [pt, ht, Lt, Rt, At = 1, bt] = tt, Ut = ht ? kt(cA[At - 1], {
                name: (0, yR.f)(kt, pt)
              }) : (0, yR.f)(kt, pt);
              return void 0 !== bt && (Ut = kt("buildAFactory2Game:powerFarmName", {
                name: Ut,
                mob: kt(Et(bt))
              })), (0, UA.jsx)(tb, {
                item: pt,
                label: `${Ut} \xd7${Lt}`,
                note: kt("buildAFactory2Game:powerRunning", {
                  amount: String(Rt)
                }),
                value: Rt > 0 ? mt(Rt * pb(pt, ht, At, bt), "\u2212") : kt("buildAFactory2Game:powerIdle"),
                dim: 0 === Rt
              }, `${pt}|${ht}|${At}|${bt}`)
            })), Yt > 0 && (0, UA.jsx)(tb, {
              item: "Charging Pad",
              label: `${(0,yR.f)(kt,"Charging Pad")} \xd7${Yt}`,
              value: kt("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Bt > 0 && (0, UA.jsx)(tb, {
              item: "Homestead Core",
              label: kt("buildAFactory2Game:powerCharge"),
              value: mt(Bt, "\u2212")
            }), et.baf2PowerStarved > 0 && (0, UA.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, UA.jsx)(rR.e, {
                name: "triangle-exclamation"
              }), kt("buildAFactory2Game:powerStarved", {
                amount: String(et.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Lb = ht(6434),
      Rb = ht(1762),
      Ab = ht(40267);
    class bb extends Ab.d {}

    function Ub(tt, pt) {
      const ht = () => {
          const ht = tt.get();
          if (!ht || !pt) return ht;
          const [Lt, Rt, At] = ht.baf2PowerAt;
          return Lt === pt[0] && Rt === pt[1] && At === pt[2] ? ht : null
        },
        [Rt, At] = (0, Lt.useState)(ht);
      return (0, Lt.useEffect)((() => (At(ht()), tt.subscribe((() => {
        At(ht())
      })))), [tt, ...null !== pt && void 0 !== pt ? pt : []]), Rt
    }

    function Gb(tt) {
      return {
        stored: tt.baf2PowerStored,
        cap: tt.baf2PowerCap,
        madePerS: tt.baf2PowerMadePerS,
        usedPerS: tt.baf2PowerUsedPerS
      }
    }

    function eb(tt) {
      let {
        stored: pt,
        cap: ht
      } = tt;
      return (0, UA.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, UA.jsx)("div", {
          style: {
            width: `${Math.min(100,100*pt/Math.max(1,ht))}%`
          }
        })
      })
    }

    function kb(tt) {
      let {
        figures: pt,
        labelled: ht = !1
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = pt.madePerS - pt.usedPerS, {
        text: At,
        draining: bt
      } = function(tt, pt) {
        let {
          stored: ht,
          cap: Lt,
          madePerS: Rt,
          usedPerS: At
        } = pt;
        const bt = Rt - At;
        return ht >= Lt ? {
          text: tt("buildAFactory2Game:powerFull"),
          draining: !1
        } : bt > .05 ? {
          text: tt("buildAFactory2Game:powerFullIn", {
            time: AA(tt, (Lt - ht) / bt)
          }),
          draining: !1
        } : bt < -.05 ? {
          text: tt("buildAFactory2Game:powerEmptyIn", {
            time: AA(tt, ht / -bt)
          }),
          draining: !0
        } : {
          text: tt("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Lt, pt);
      return (0, UA.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, UA.jsx)(eb, {
          stored: pt.stored,
          cap: pt.cap
        }), (0, UA.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, UA.jsx)("span", {
            children: Lt(ht ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Ap(pt.stored),
              cap: Ap(pt.cap)
            })
          }), (0, UA.jsxs)("span", {
            className: eR()("Baf2PowerNet", {
              Draining: bt
            }),
            children: [Lt("buildAFactory2Game:powerPerSecond", {
              rate: hA(Math.abs(Rt), Rt < 0 ? "\u2212" : "+")
            }), " \xb7 ", At]
          })]
        })]
      })
    }

    function mb(tt) {
      let {
        stored: pt,
        cap: ht,
        rates: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)();
      return Lt ? (0, UA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, UA.jsx)(kb, {
          figures: {
            stored: pt,
            cap: ht,
            madePerS: Lt[0],
            usedPerS: Lt[1]
          },
          labelled: !0
        })
      }) : (0, UA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, UA.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, UA.jsx)(eb, {
            stored: pt,
            cap: ht
          }), (0, UA.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, UA.jsx)("span", {
              children: Rt("buildAFactory2Game:powerStoredLabelled", {
                stored: Ap(pt),
                cap: Ap(ht)
              })
            })
          })]
        })
      })
    }

    function Tb(tt) {
      let {
        store: pt,
        close: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = Ub(pt);
      return (0, UA.jsx)(Lb.b, {
        close: ht,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Lt("buildAFactory2Game:powerTitle")
              }), (0, UA.jsx)("p", {
                children: Lt("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, UA.jsx)(Rb.k, {
              onClick: ht
            })]
          }), Rt && (0, UA.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, UA.jsx)(kb, {
              figures: Gb(Rt)
            }), (0, UA.jsx)(hb, {
              message: Rt
            })]
          })]
        })
      })
    }

    function Ob(tt) {
      var pt;
      let {
        kind: ht,
        def: Rt,
        hR: At,
        power: bt,
        stored: Ut,
        cap: Gt
      } = tt;
      const {
        t: et
      } = (0, OR.A)(), kt = Ub(bt, At), [mt, Tt] = (0, Lt.useState)(!1);
      return (0, UA.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, UA.jsx)(nA, {
          kind: ht,
          def: Rt,
          input: null,
          tier: null !== (pt = null === kt || void 0 === kt ? void 0 : kt.baf2PowerTier) && void 0 !== pt ? pt : 1
        }), (0, UA.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: et("buildAFactory2Game:powerTitle")
        }), kt && (0, UA.jsx)(kb, {
          figures: Gb(kt)
        }), !kt && (0, UA.jsx)(mb, {
          stored: Ut,
          cap: Gt,
          rates: null
        }), kt && (0, UA.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Tt(!mt)
          },
          "aria-expanded": mt,
          children: et(mt ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), kt && mt && (0, UA.jsx)(hb, {
          message: kt
        })]
      })
    }
    class rb {
      constructor(tt) {
        this.sendMessageToServer = tt, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(tt, pt) {
        this.sendMessageToServer(tt, pt)
      }
      sendIslandEdit(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = ht, this.send(tt, pt), this.islandEdits.count
      }
      syncIslandEdits(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: ht
        } = this, Lt = pt - ht.lastAtMs < QR.b;
        ht.count = Lt ? Math.max(ht.count, tt) : tt
      }
    }
    const fb = (0, Lt.createContext)(null);

    function Kb() {
      const tt = (0, Lt.useContext)(fb);
      if (!tt) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return tt
    }

    function ib(tt, pt) {
      return null !== pt && void 0 !== pt ? pt : 1 === tt
    }

    function qb(tt, pt) {
      return tt.every((tt => {
        var ht;
        let [Lt, , Rt] = tt;
        return !ib(Rt, null === (ht = pt.get(Lt)) || void 0 === ht ? void 0 : ht.km)
      }))
    }

    function ob(tt, pt, ht) {
      if (0 === tt.size) return tt;
      const Lt = new Map(tt);
      for (const [Rt, At] of tt) {
        const tt = pt.find((tt => {
          let [pt] = tt;
          return pt === Rt
        }));
        (!tt || At.km === (1 === tt[2]) || At.atMs < ht) && Lt.delete(Rt)
      }
      return Lt
    }

    function Ib(tt) {
      var pt;
      let {
        hR: ht,
        input: Rt,
        drops: At,
        seconds: bt
      } = tt;
      const {
        t: Ut
      } = (0, OR.A)(), Gt = Kb(), [et, kt] = (0, Lt.useState)(new Map);
      (0, Lt.useEffect)((() => {
        At && kt((tt => ob(tt, At, Date.now() - QR.b)))
      }), [At]), (0, Lt.useEffect)((() => {
        const tt = function(tt, pt) {
          let ht = null;
          for (const {
              atMs: Lt
            }
            of tt.values()) ht = null === ht ? Lt : Math.min(ht, Lt);
          return null === ht ? null : ht + pt
        }(et, QR.b);
        if (null === tt || !At) return;
        const pt = setTimeout((() => {
          kt((tt => ob(tt, At, Date.now() - QR.b)))
        }), Math.max(0, tt - Date.now()) + 1);
        return () => {
          clearTimeout(pt)
        }
      }), [et, At]);
      const mt = St(Rt),
        Tt = null !== mt && null !== At && qb(At, et),
        Ot = function(tt, pt, ht) {
          return null === tt || null === pt || qb(pt, ht) ? 0 : Vt[xt[tt]]
        }(mt, At, et);
      return (0, UA.jsxs)(fA, {
        title: Ut("buildAFactory2Game:farmDropsTitle", {
          seconds: bt
        }),
        count: null !== (pt = null === At || void 0 === At ? void 0 : At.length) && void 0 !== pt ? pt : 0,
        children: [Ot > 0 && (0, UA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Ut("buildAFactory2Game:farmDropsPower", {
            power: String(Ot)
          })
        }), (null === mt || !At) && (0, UA.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Ut("buildAFactory2Game:farmDropsEmpty")
        }), Tt && (0, UA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Ut("buildAFactory2Game:farmDropsAllVoided")
        }), null !== mt && (null === At || void 0 === At ? void 0 : At.map((tt => {
          var pt;
          let [Lt, Rt, At] = tt;
          const bt = Rt < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            mt = ib(At, null === (pt = et.get(Lt)) || void 0 === pt ? void 0 : pt.km);
          return (0, UA.jsxs)("li", {
            className: eR()("Baf2Recipe Baf2FarmDrop", {
              Voided: !mt
            }),
            children: [(0, UA.jsx)(kA, {
              item: Lt,
              amount: 1
            }), (0, UA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, yR.f)(Ut, Lt)
            }), (0, UA.jsx)("span", {
              className: "Baf2FarmRate",
              children: Ut(bt, {
                amount: String(Rt)
              })
            }), (0, UA.jsx)("button", {
              type: "button",
              className: eR()("Baf2FarmToggle SmallTextBold", {
                Kept: mt
              }),
              "aria-pressed": mt,
              onClick: () => {
                kt(new Map(et).set(Lt, {
                  km: !mt,
                  atMs: Date.now()
                })), Gt.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [ht[0], ht[1], ht[2]],
                  baf2FarmVoidItem: Lt
                })
              },
              children: Ut(mt ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Lt)
        })))]
      })
    }
    var Qb;
    const Yb = String(null !== (Qb = Dp.Synthesizer.waterPerOp) && void 0 !== Qb ? Qb : 0);

    function Bb(tt) {
      let {
        hR: pt,
        taught: ht
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), At = Kb(), [bt, Ut] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        null !== bt && ht === bt && Ut(null)
      }), [bt, ht]);
      const Gt = null !== bt && void 0 !== bt ? bt : ht;
      let et = Rt("buildAFactory2Game:synthPick");
      return null !== Gt && (et = Rt("buildAFactory2Game:synthGrows", {
        name: (0, yR.f)(Rt, Gt),
        input: (0, yR.f)(Rt, fp),
        water: Yb
      })), (0, UA.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, UA.jsx)("div", {
          className: eR()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Gt
          }),
          children: et
        }), (0, UA.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Kp.map(((tt, ht) => {
            const Lt = (0, yR.f)(Rt, tt),
              bt = tt === Gt;
            return (0, UA.jsx)("li", {
              children: (0, UA.jsx)("button", {
                type: "button",
                className: eR()("Baf2SynthTile", {
                  Selected: bt
                }),
                title: Lt,
                "aria-label": Lt,
                "aria-pressed": bt,
                onClick: () => {
                  bt || (Ut(tt), At.send("baf2Synth", {
                    baf2SynthAt: [pt[0], pt[1], pt[2]],
                    baf2SynthChoice: ht
                  }))
                },
                children: (0, UA.jsx)(fR.e, {
                  itemName: tt,
                  amount: 0
                })
              })
            }, tt)
          }))
        })]
      })
    }
    const Db = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Mb(tt) {
      let {
        kind: pt,
        tier: ht,
        coupled: Lt,
        level: Rt,
        slot: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Gt = Rp(Cp);
      if (!Lt && null !== ht && ht < Gt) return (0, UA.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, UA.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, UA.jsx)(rR.e, {
            name: "lock"
          })
        }), (0, UA.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: bt("buildAFactory2Game:upgradeLocked")
        }), (0, UA.jsx)("span", {
          className: "Baf2TierTag",
          children: bt("buildAFactory2Game:tierTag", {
            tier: String(Gt)
          })
        })]
      });
      const et = function(tt, pt) {
          if (Ut() && "Crusher" !== tt && null !== pt) {
            if (Cb(lp, pt)) return {
              item: lp,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Cb(jp, pt)) return {
              item: jp,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Cp,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(pt, ht),
        kt = bt(Lt ? Db[Rt - 1] : et.emptyKey),
        mt = null !== ht ? function(tt, pt, ht, Lt) {
          if (!Ut() || !ht || "Crusher" === tt || pt < 10) return null;
          const Rt = Rp(lp);
          if (Lt < 3 && Rt > 1 && (2 === Lt || pt >= Rt)) return {
            tier: Rt,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const At = Rp(jp);
          if (1 === Lt && At > 1) return {
            tier: At,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(pt, ht, Lt, Rt) : null;
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2UpgradeSocket", {
          Fitted: Lt
        }),
        children: [(0, UA.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Lt && At, !Lt && (0, UA.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, UA.jsx)(fR.e, {
              itemName: et.item,
              amount: 0
            })
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, UA.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: bt("buildAFactory2Game:upgradeTitle")
          }), (0, UA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: kt
          }), Lt && Rt >= 2 && "Crusher" === pt && (0, UA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: bt("buildAFactory2Game:couplerCrusherHint")
          }), mt && null !== ht && ht < mt.tier && (0, UA.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, UA.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, UA.jsx)(rR.e, {
                name: "lock"
              })
            }), bt(mt.lockedKey), (0, UA.jsx)("span", {
              className: "Baf2TierTag",
              children: bt("buildAFactory2Game:tierTag", {
                tier: String(mt.tier)
              })
            })]
          }), mt && null !== ht && ht >= mt.tier && (0, UA.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: bt(mt.nextKey)
          })]
        })]
      })
    }

    function Cb(tt, pt) {
      const ht = Rp(tt);
      return ht > 1 && pt >= ht
    }
    var jb = ht(41157);
    const lb = (0, bp.G)(Dp.Condenser, Dp.Condenser.fluidMade),
      Xb = .05;
    class sb extends Ab.d {}

    function db(tt) {
      return hA(tt, "")
    }

    function Wb(tt, pt, ht) {
      return tt(pt ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: ht
      })
    }

    function ub(tt, pt, ht, Lt) {
      return ht <= Xb && Lt <= Xb ? null : Lt <= Xb || ht <= Xb ? Wb(tt, pt, Lt <= Xb ? hA(ht, "+") : hA(Lt, "\u2212")) : tt(pt ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: db(ht),
        used: db(Lt)
      })
    }

    function Pb(tt, pt) {
      return Math.min(100, 100 * tt / Math.max(1, pt))
    }

    function gb(tt) {
      let {
        stored: pt,
        cap: ht,
        netPerS: Lt,
        rates: Rt,
        cryo: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Ut = function(tt, pt, ht, Lt) {
        return ht <= 0 ? tt("buildAFactory2Game:waterNoStorage") : pt >= ht ? tt("buildAFactory2Game:powerFull") : Lt > Xb ? tt("buildAFactory2Game:powerFullIn", {
          time: AA(tt, (ht - pt) / Lt)
        }) : Lt < -.05 ? pt <= 0 ? tt("buildAFactory2Game:waterEmpty") : tt("buildAFactory2Game:powerEmptyIn", {
          time: AA(tt, pt / -Lt)
        }) : tt("buildAFactory2Game:powerSteady")
      }(bt, pt, ht, Lt), Gt = ht > 0 && pt < ht && Math.abs(Lt) <= Xb, et = bt(At ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), kt = null !== Rt ? `${Rt} \xb7 ${Ut}` : Gt ? et : `${et} \xb7 ${Ut}`;
      return (0, UA.jsxs)(UA.Fragment, {
        children: [(0, UA.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, UA.jsx)("div", {
            style: {
              width: `${Pb(pt,ht)}%`
            }
          })
        }), (0, UA.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, UA.jsx)("span", {
            children: ht > 0 && bt("buildAFactory2Game:powerStored", {
              stored: (0, bp.O)(pt),
              cap: (0, bp.O)(ht)
            })
          }), (0, UA.jsx)("span", {
            className: eR()("Baf2WaterNet", {
              Draining: Lt < -.05
            }),
            children: kt
          })]
        })]
      })
    }

    function Fb(tt) {
      let {
        water: pt,
        at: ht,
        side: Lt = null
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), At = Kb(), [bt, Ut, Gt] = pt;
      return (0, UA.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, UA.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Rt(null === Lt ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Lt}`)
          }), (0, UA.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              At.send(bp.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [ht[0], ht[1], ht[2]],
                baf2WaterOpenCryo: "cryoOut" === Lt
              })
            },
            children: Rt("buildAFactory2Game:waterDetails")
          })]
        }), (0, UA.jsx)(gb, {
          stored: bt,
          cap: Ut,
          netPerS: Gt,
          rates: Wb(Rt, "cryoOut" === Lt, hA(Math.abs(Gt), Gt < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Lt
        })]
      })
    }

    function nb(tt, pt) {
      var ht, Lt, Rt;
      const At = !0 === pt.baf2WaterCryo,
        bt = null !== (ht = null === (Lt = pt.baf2WaterMakers.find((tt => tt[0] === (At ? bp.b : "Condenser")))) || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== ht ? ht : 0,
        Ut = [],
        Gt = (pt, ht, Lt) => {
          pt > 0 && Ut.push(tt(1 === pt ? ht : Lt, {
            count: String(pt)
          }))
        };
      return At ? Gt(bt, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Gt(bt, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Gt(null !== (Rt = pt.baf2WaterPipes) && void 0 !== Rt ? Rt : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Gt(pt.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Ut.join(" \xb7 ")
    }

    function vb(tt, pt) {
      if (!0 === pt.baf2WaterCryo) return function(tt, pt) {
        const ht = Dp[bp.b];
        switch (pt.baf2WaterThis) {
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
            var Lt;
            const [Rt, At] = null !== (Lt = pt.baf2WaterThisRates) && void 0 !== Lt ? Lt : [(0, bp.G)(ht, ht.cryoMade), (0, bp.G)(ht, ht.powerPerOp)];
            return !0 === pt.baf2WaterDriven ? {
              text: tt("buildAFactory2Game:cryoThisMixerDriven", {
                rate: db(Rt)
              }),
              bad: !1
            } : {
              text: tt("buildAFactory2Game:cryoThisMixer", {
                rate: db(Rt),
                power: db(At)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: tt("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(tt, pt);
      const ht = !0 === pt.baf2WaterDriven,
        Lt = Dp.Condenser;
      switch (pt.baf2WaterThis) {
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
              tank: (0, bp.O)(bp.v),
              cap: (0, bp.O)(pt.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Rt;
          const [At, bt] = null !== (Rt = pt.baf2WaterThisRates) && void 0 !== Rt ? Rt : [lb, (0, bp.G)(Lt, Lt.powerPerOp)];
          return ht ? {
            text: tt("buildAFactory2Game:waterThisCondenserDriven", {
              rate: db(At)
            }),
            bad: !1
          } : {
            text: tt("buildAFactory2Game:waterThisCondenser", {
              rate: db(At),
              power: db(bt)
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

    function Zb(tt, pt) {
      const ht = pt.baf2WaterMakers.some((tt => !0 === tt[5]));
      if (!0 === pt.baf2WaterCryo) {
        const Lt = pt.baf2WaterUsedPerS - pt.baf2WaterMadePerS,
          Rt = ht || Lt <= Xb ? 0 : (0, bp.E)(Lt);
        return 0 === Rt ? null : Rt > 1 ? tt("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Rt)
        }) : tt("buildAFactory2Game:cryoNextOne")
      }
      const Lt = ht ? null : function(tt, pt) {
        const ht = pt - tt;
        return ht <= Xb ? null : Math.ceil(ht / lb)
      }(pt.baf2WaterMadePerS, pt.baf2WaterUsedPerS);
      return null === Lt ? null : Lt > 1 ? tt("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Lt)
      }) : tt("buildAFactory2Game:waterNextOne")
    }

    function yb(tt) {
      let {
        item: pt,
        label: ht,
        note: Lt,
        value: Rt,
        dim: At,
        bad: bt
      } = tt;
      return (0, UA.jsxs)("li", {
        className: eR()("Baf2WaterRow", {
          Dim: At,
          Bad: bt
        }),
        children: [(0, UA.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, UA.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, UA.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: ht
          }), Lt && (0, UA.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Lt
          })]
        }), (0, UA.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Rt
        })]
      })
    }

    function Nb(tt) {
      return jb.l[tt] ? tt : "Reactor Port"
    }

    function wb(tt) {
      let {
        message: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), Lt = !0 === pt.baf2WaterCryo, Rt = (tt, pt) => Wb(ht, Lt, hA(tt, pt));
      return (0, UA.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, UA.jsxs)("section", {
          children: [(0, UA.jsxs)("h3", {
            children: [ht("buildAFactory2Game:waterMakes"), (0, UA.jsx)("span", {
              children: Rt(pt.baf2WaterMadePerS, "+")
            })]
          }), (0, UA.jsxs)("ul", {
            children: [0 === pt.baf2WaterMakers.length && (0, UA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: ht(Lt ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), pt.baf2WaterMakers.map((tt => {
              let [pt, Lt, At, bt, Ut, Gt] = tt;
              const et = ht("buildAFactory2Game:powerRunning", {
                amount: String(At)
              });
              let kt = Ut > 0 ? ht("buildAFactory2Game:waterMakerPower", {
                running: et,
                power: db(Ut)
              }) : et;
              return Gt && (kt = ht(0 === At && bt <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, UA.jsx)(yb, {
                item: pt,
                label: `${(0,yR.f)(ht,pt)} \xd7${Lt}`,
                note: kt,
                value: At > 0 || Gt && bt > 0 ? Rt(bt, "+") : ht("buildAFactory2Game:powerIdle"),
                dim: 0 === At && !Gt,
                bad: Gt
              }, pt)
            }))]
          })]
        }), (0, UA.jsxs)("section", {
          children: [(0, UA.jsxs)("h3", {
            children: [ht("buildAFactory2Game:waterUses"), (0, UA.jsx)("span", {
              children: Rt(pt.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, UA.jsxs)("ul", {
            children: [0 === pt.baf2WaterUsers.length && (0, UA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: ht(Lt ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), pt.baf2WaterUsers.map((tt => {
              let [pt, Lt, At, bt] = tt;
              const Ut = jb.l[pt] ? (0, yR.f)(ht, pt) : pt;
              return (0, UA.jsx)(yb, {
                item: Nb(pt),
                label: Lt > 1 ? `${Ut} \xd7${Lt}` : Ut,
                note: bt ? ht("buildAFactory2Game:waterPortFirst") : void 0,
                value: At > 0 ? Rt(At, "\u2212") : ht("buildAFactory2Game:powerIdle"),
                dim: 0 === At
              }, pt)
            }))]
          })]
        })]
      })
    }

    function xb(tt) {
      var pt, ht, Lt, Rt, At;
      let {
        store: bt,
        close: Ut
      } = tt;
      const {
        t: Gt
      } = (0, OR.A)(), et = (0, Ab.h)(bt), kt = null !== (pt = null === et || void 0 === et ? void 0 : et.baf2WaterStored) && void 0 !== pt ? pt : 0, mt = null !== (ht = null === et || void 0 === et ? void 0 : et.baf2WaterCap) && void 0 !== ht ? ht : 0, Tt = null !== (Lt = null === et || void 0 === et ? void 0 : et.baf2WaterMadePerS) && void 0 !== Lt ? Lt : 0, Ot = null !== (Rt = null === et || void 0 === et ? void 0 : et.baf2WaterUsedPerS) && void 0 !== Rt ? Rt : 0, rt = null !== (At = null === et || void 0 === et ? void 0 : et.baf2WaterNetPerS) && void 0 !== At ? At : Tt - Ot, ft = et && vb(Gt, et), Kt = et && Zb(Gt, et), it = !0 === (null === et || void 0 === et ? void 0 : et.baf2WaterCryo);
      return (0, UA.jsx)(Lb.b, {
        close: Ut,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== et && mt <= 0 ? (0, UA.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, UA.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, UA.jsx)(fR.e, {
                  itemName: it ? bh.h : bp.j,
                  amount: 0
                })
              }), (0, UA.jsxs)("div", {
                children: [(0, UA.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Gt(it ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), et && (0, UA.jsx)("p", {
                  children: nb(Gt, et)
                })]
              })]
            }), (0, UA.jsx)(Rb.k, {
              onClick: Ut
            })]
          }), et && ft && (0, UA.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, UA.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, UA.jsx)(gb, {
                stored: kt,
                cap: mt,
                netPerS: rt,
                cryo: it,
                rates: ub(Gt, it, Tt, Ot)
              })
            }), (0, UA.jsx)("div", {
              className: eR()("Baf2WaterThis", {
                Bad: ft.bad
              }),
              children: ft.text
            }), et.baf2WaterDriven && (0, UA.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, UA.jsx)(rR.e, {
                name: "bolt"
              }), Gt(it ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Kt && (0, UA.jsx)("p", {
              className: "Baf2WaterNext",
              children: Kt
            }), (0, UA.jsx)(wb, {
              message: et
            })]
          })]
        })
      })
    }

    function Hb(tt) {
      let {
        requests: pt,
        children: ht
      } = tt;
      return (0, UA.jsx)(fb.Provider, {
        value: pt,
        children: (0, UA.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: tt => {
            tt.repeat && "Enter" === tt.key && (tt.preventDefault(), tt.stopPropagation())
          },
          children: ht
        })
      })
    }
    class Vb {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(tt, pt) {
        const ht = this.get(tt);
        ht && null === pt.opLeftMs && null === pt.fuelLeftMs && pt.status === ht.status ? pt = {
          ...pt,
          opLeftMs: ht.opLeftMs,
          fuelLeftMs: ht.fuelLeftMs,
          burning: ht.burning
        } : this.updates++, this.pos = tt, this.view = pt;
        for (const Lt of this.listeners) Lt()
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

    function cb(tt, pt, ht, Lt) {
      return "noFuel" === pt && Lt && !ap(Dp[tt]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === pt && !0 === (null === ht || void 0 === ht ? void 0 : ht.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === pt && !0 === (null === ht || void 0 === ht ? void 0 : ht.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === pt && !0 === (null === ht || void 0 === ht ? void 0 : ht.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === pt && !0 === (null === ht || void 0 === ht ? void 0 : ht.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : zb(pt, ht) ? "buildAFactory2Game:machineStatus_noInputShort" : function(tt, pt) {
        const ht = Dp[tt];
        if ("noFuel" === pt && void 0 !== ht.fuels) return ap(ht) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (ht.mobFarm && ("noInput" === pt || "badInput" === pt)) return `buildAFactory2Game:machineStatus_${pt}MobFarm`;
        if ("outputFull" === pt && (void 0 !== ht.table || ht.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === pt && np(ht)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== ht.cryoMade && ("noInput" === pt || "noOutlet" === pt || "fluidFull" === pt)) return `buildAFactory2Game:machineStatus_${pt}Mixer`;
        return `buildAFactory2Game:machineStatus_${pt}`
      }(tt, pt)
    }

    function zb(tt, pt) {
      return "noInput" === tt && null !== pt && void 0 !== pt && pt.input && pt.inputShort ? {
        input: pt.input,
        short: pt.inputShort
      } : null
    }

    function ab(tt) {
      return kR(tt) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== tt.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Eb(tt) {
      const pt = (0, Nt.Ue)(tt);
      return `Baf2Pane Baf2Pane${pt.charAt(0).toUpperCase()}${pt.slice(1)}`
    }

    function Sb(tt, pt) {
      const [ht, Rt] = (0, Lt.useState)((() => tt.get(pt)));
      return (0, Lt.useEffect)((() => {
        Rt(tt.get(pt));
        const ht = tt.subscribe((() => {
          Rt(tt.get(pt))
        }));
        return () => {
          ht(), tt.forget(pt)
        }
      }), [tt, ...pt]), ht
    }

    function Jb(tt, pt, ht, Lt) {
      const Rt = Dp[tt],
        At = pt && Rt.couplable ? Wp(Rt, ht) : Rt,
        bt = null !== Lt && Vp(At) ? function(tt, pt) {
          var ht;
          return null !== (ht = null !== pt && Vp(tt) ? Jp[pt] : void 0) && void 0 !== ht ? ht : tt.opMs
        }(At, th(Lt)) : At.opMs;
      return bt === At.opMs ? At : {
        ...At,
        opMs: bt
      }
    }

    function tU(tt) {
      let {
        running: pt,
        opMs: ht,
        opLeftMs: Lt,
        updateCount: Rt
      } = tt;
      return (0, UA.jsx)("div", {
        className: eR()("Baf2MachineProgress", {
          Running: pt
        }),
        children: (0, UA.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: ht / 1e3 + "s",
            animationDelay: null === Lt ? void 0 : (Lt - ht) / 1e3 + "s"
          }
        }, Rt)
      })
    }

    function pU(tt) {
      let {
        running: pt,
        leftMs: ht,
        periodMs: Lt,
        updateCount: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), bt = Math.min(Math.max(null !== ht && void 0 !== ht ? ht : 0, 0), Lt), Ut = pt && bt > 0, Gt = At("buildAFactory2Game:machineBarFuel");
      return (0, UA.jsx)("div", {
        className: eR()("Baf2FuelBurn", {
          Draining: Ut
        }),
        role: "img",
        title: Gt,
        "aria-label": Gt,
        children: (0, UA.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Ut ? {
            animationDuration: Lt / 1e3 + "s",
            animationDelay: (bt - Lt) / 1e3 + "s"
          } : {
            transform: `scaleY(${bt/Lt})`
          }
        }, Rt)
      })
    }

    function hU(tt, pt, ht) {
      let [Lt, Rt] = ht;
      const At = 1 !== Lt ? TR(pt) : null;
      return {
        amount: Lt,
        have: Rt,
        item: tt(At || (0, yR.c)(pt))
      }
    }

    function LU(tt) {
      return Vp(tt) ? "buildAFactory2Game:machineBarMining" : cp(tt) ? "buildAFactory2Game:machineBarCutting" : void 0 !== tt.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function RU(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot;
      let {
        kind: It,
        hR: Qt,
        store: Yt,
        power: Bt,
        renderSlot: Dt
      } = tt;
      const {
        t: Mt
      } = (0, OR.A)(), Ct = Sb(Yt, Qt), jt = Dp[It], lt = null !== (pt = null === Ct || void 0 === Ct ? void 0 : Ct.coupled) && void 0 !== pt && pt, Xt = null !== (ht = null === Ct || void 0 === Ct ? void 0 : Ct.couplerLevel) && void 0 !== ht ? ht : 1, st = Jb(It, lt, Xt, null !== (Lt = null === Ct || void 0 === Ct || null === (Rt = Ct.dug) || void 0 === Rt ? void 0 : Rt.item) && void 0 !== Lt ? Lt : null), dt = null !== (At = null === Ct || void 0 === Ct ? void 0 : Ct.status) && void 0 !== At ? At : null, Wt = null !== (bt = null === Ct || void 0 === Ct ? void 0 : Ct.power) && void 0 !== bt ? bt : null, ut = null !== (Ut = null === Ct || void 0 === Ct ? void 0 : Ct.opLeftMs) && void 0 !== Ut ? Ut : null, Pt = null !== (Gt = null === Ct || void 0 === Ct ? void 0 : Ct.dug) && void 0 !== Gt ? Gt : null, gt = null !== Pt && Vp(jt) ? Jp[null !== (et = th(Pt.item)) && void 0 !== et ? et : ""] : void 0, Ft = void 0 === gt ? null : 6e4 / gt, nt = null !== (kt = null === Ct || void 0 === Ct ? void 0 : Ct.powerCap) && void 0 !== kt ? kt : 4e3, vt = null !== (mt = null === Ct || void 0 === Ct ? void 0 : Ct.tier) && void 0 !== mt ? mt : null, Zt = void 0 !== st.powerMade, yt = null !== jt.fuelSlot ? Dt(jt.fuelSlot) : null, Nt = dp(jt), wt = !lt && !0 === (null === Ct || void 0 === Ct ? void 0 : Ct.fuelFed), xt = !lt && !0 === (null === Ct || void 0 === Ct ? void 0 : Ct.fuelFeeds), Ht = null !== jt.fuelSlot && !lt, Vt = null !== (Tt = null === Ct || void 0 === Ct ? void 0 : Ct.fuelLeftMs) && void 0 !== Tt ? Tt : null, ct = function(tt, pt, ht) {
        var Lt;
        const Rt = null === pt ? void 0 : Ep[pt];
        return Math.max(null !== (Lt = null !== Rt && void 0 !== Rt ? Rt : ht) && void 0 !== Lt ? Lt : 0, tt.opMs)
      }(st, null !== (Ot = null === Ct || void 0 === Ct ? void 0 : Ct.burning) && void 0 !== Ot ? Ot : null, Vt), zt = null !== (rt = null === Ct || void 0 === Ct ? void 0 : Ct.fuelKeep) && void 0 !== rt ? rt : null, Et = null === dt ? null : cb(It, dt, Ct, wt), St = null === dt ? null : zb(dt, Ct);
      return (0, UA.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, UA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Mt((0, yR.c)(It))
          }), Pt && (0, UA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Mt("Tree Cutter" === It ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, UA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, UA.jsx)(fR.e, {
                itemName: Pt.item,
                amount: 0
              })
            }), (0, UA.jsx)(KR.c, {
              text: Pt.name
            })]
          }), null !== Ft && (0, UA.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Mt("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Ft)
            })
          }), (null === Ct || void 0 === Ct ? void 0 : Ct.field) && (0, UA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, UA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, UA.jsx)(fR.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), Mt("buildAFactory2Game:machineField", {
              planted: String(Ct.field[0]),
              ripe: String(Ct.field[1])
            })]
          }), (0, UA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, UA.jsxs)("div", {
              className: eR()("Baf2MachineColumn", {
                Baf2Burns: Ht
              }),
              children: [null !== st.inputSlot && (0, UA.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, UA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Mt(ab(st))
                }), Dt(st.inputSlot)]
              }), null !== jt.fuelSlot && !lt && (0, UA.jsxs)("div", {
                className: eR()("Baf2MachineSlot", {
                  Baf2FuelFed: wt
                }),
                children: [(0, UA.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [wt && (0, UA.jsx)(rR.e, {
                    name: "fire"
                  }), Mt("buildAFactory2Game:machineFuel")]
                }), (0, UA.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, UA.jsx)(pU, {
                    running: "running" === dt,
                    leftMs: Vt,
                    periodMs: ct,
                    updateCount: Yt.updateCount
                  }), yt]
                })]
              }), null !== jt.fuelSlot && lt && (0, UA.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, UA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Mt("buildAFactory2Game:machineFuel")
                }), (0, UA.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Mt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Mt("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, UA.jsx)(rR.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, UA.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, UA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Mt(LU(st))
              }), (0, UA.jsx)(tU, {
                running: "running" === dt,
                opMs: st.opMs,
                opLeftMs: ut,
                updateCount: Yt.updateCount
              })]
            }), st.outputSlots.length > 0 && (0, UA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, UA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Mt("buildAFactory2Game:machineOutput")
              }), (0, UA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: st.outputSlots.map((tt => (0, UA.jsx)("div", {
                  children: Dt(tt)
                }, tt)))
              })]
            }), null !== Wt && Zt && (0, UA.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, UA.jsx)("div", {
                style: {
                  height: 100 * Wt / nt + "%"
                }
              })
            })]
          }), Ht && null !== zt && (0, UA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, UA.jsx)(rR.e, {
              name: "arrows-rotate"
            }), Mt(cp(st) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(zt)
            })]
          }), (wt || xt) && (0, UA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, UA.jsx)(rR.e, {
              name: "fire"
            }), Mt(wt ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), jt.couplable && (0, UA.jsx)(Mb, {
            kind: It,
            tier: vt,
            coupled: lt,
            level: Xt,
            slot: Nt === jt.fuelSlot ? yt : null !== Nt ? Dt(Nt) : null
          }), null !== Wt && !Zt && !0 === (null === Ct || void 0 === Ct ? void 0 : Ct.reactorPowered) && (0, UA.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Mt("buildAFactory2Game:machineReactorPowered")
          }), null !== Wt && !Zt && !0 !== (null === Ct || void 0 === Ct ? void 0 : Ct.reactorPowered) && (0, UA.jsx)(mb, {
            stored: Wt,
            cap: nt,
            rates: null !== (ft = null === Ct || void 0 === Ct ? void 0 : Ct.powerRates) && void 0 !== ft ? ft : null
          }), (null === Ct || void 0 === Ct ? void 0 : Ct.water) && (0, UA.jsx)(Fb, {
            water: Ct.water,
            at: Qt,
            side: Ct.cryo ? "waterIn" : null
          }), (null === Ct || void 0 === Ct ? void 0 : Ct.cryo) && (0, UA.jsx)(Fb, {
            water: Ct.cryo,
            at: Qt,
            side: "cryoOut"
          }), null !== Ct && void 0 !== Ct && Ct.inertCoupler ? (0, UA.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Mt("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, yR.f)(Mt, Ct.inertCoupler)
            })
          }) : null !== Et && (0, UA.jsx)("div", {
            className: eR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== dt
            }),
            children: Mt(Et, St ? hU(Mt, St.input, St.short) : void 0)
          })]
        }), (0, UA.jsxs)("div", {
          className: eR()("Baf2MachineSide", {
            Baf2SynthSide: np(jt)
          }),
          children: [np(jt) && (0, UA.jsx)(Bb, {
            hR: Qt,
            taught: null !== (Kt = null === Ct || void 0 === Ct ? void 0 : Ct.taught) && void 0 !== Kt ? Kt : null
          }, Qt.join(",")), Zt && (0, UA.jsx)(Ob, {
            kind: It,
            def: st,
            hR: Qt,
            power: Bt,
            stored: null !== Wt && void 0 !== Wt ? Wt : 0,
            cap: nt
          }), Jt(jt) && (0, UA.jsx)(Ib, {
            hR: Qt,
            input: null !== (it = null === Ct || void 0 === Ct ? void 0 : Ct.input) && void 0 !== it ? it : null,
            drops: null !== (qt = null === Ct || void 0 === Ct ? void 0 : Ct.farm) && void 0 !== qt ? qt : null,
            seconds: String(st.opMs / 1e3)
          }), !Zt && !Jt(jt) && !np(jt) && (0, UA.jsx)(nA, {
            kind: It,
            def: st,
            input: null !== (ot = null === Ct || void 0 === Ct ? void 0 : Ct.input) && void 0 !== ot ? ot : null,
            tier: null !== vt && void 0 !== vt ? vt : 1,
            noSeeds: !0 === (null === Ct || void 0 === Ct ? void 0 : Ct.noSeeds)
          })]
        })]
      })
    }

    function AU(tt, pt, ht, Lt) {
      var Rt;
      const At = Dp[tt],
        bt = [At.inputSlot, At.fuelSlot, ...null !== (Rt = At.inputSlots) && void 0 !== Rt ? Rt : []].filter((tt => null !== tt));
      return {
        render: Rt => {
          let {
            hR: At,
            renderSlot: bt
          } = Rt;
          return (0, UA.jsx)(Hb, {
            requests: Lt,
            children: (0, UA.jsx)(RU, {
              kind: tt,
              hR: At,
              store: pt,
              power: ht,
              renderSlot: bt
            })
          })
        },
        quickMoveRange: bt.length > 0 ? [Math.min(...bt), Math.max(...bt) + 1] : [0, 0],
        className: Eb(tt)
      }
    }
    const bU = "Assembler";

    function UU(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut, Gt, et;
      let {
        hR: kt,
        store: mt,
        renderSlot: Tt
      } = tt;
      const {
        t: Ot
      } = (0, OR.A)(), rt = Sb(mt, kt), ft = null !== (pt = null === rt || void 0 === rt ? void 0 : rt.tier) && void 0 !== pt ? pt : 1, Kt = null !== (ht = null === rt || void 0 === rt ? void 0 : rt.taught) && void 0 !== ht ? ht : null, it = Np(bU, {
        coupled: !1,
        taught: Kt
      }), qt = null !== (Lt = it.bench) && void 0 !== Lt ? Lt : null, ot = null !== (Rt = null === rt || void 0 === rt ? void 0 : rt.status) && void 0 !== Rt ? Rt : null, It = null !== (At = null === rt || void 0 === rt ? void 0 : rt.power) && void 0 !== At ? At : null, Qt = null !== (bt = null === rt || void 0 === rt ? void 0 : rt.powerCap) && void 0 !== bt ? bt : 4e3;
      return (0, UA.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, UA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ot((0, yR.c)(bU))
          }), qt && (0, UA.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Ot("buildAFactory2Game:benchMakes"), (0, UA.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, UA.jsx)(fR.e, {
                itemName: qt.output,
                amount: 0
              })
            }), (null === rt || void 0 === rt ? void 0 : rt.taughtName) && (0, UA.jsx)(KR.c, {
              text: rt.taughtName
            }), qt.outputAmount > 1 && (0, UA.jsxs)("span", {
              children: ["\xd7", qt.outputAmount]
            })]
          }), !qt && (0, UA.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Ot("buildAFactory2Game:benchTeachHint")
          }), (0, UA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, UA.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Ut = it.inputSlots) && void 0 !== Ut ? Ut : []).map(((tt, pt) => {
                const ht = null === qt || void 0 === qt ? void 0 : qt.inputs[pt];
                return (0, UA.jsxs)("div", {
                  className: eR()("Baf2BenchInput", {
                    Spare: !ht
                  }),
                  children: [(0, UA.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Tt(tt), ht && (0, UA.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, UA.jsx)(fR.e, {
                        itemName: ht.item,
                        amount: 0
                      })
                    })]
                  }), (0, UA.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: ht ? `\xd7${ht.amount}` : "\xa0"
                  })]
                }, tt)
              }))
            }), (0, UA.jsx)(tU, {
              running: "running" === ot,
              opMs: it.opMs,
              opLeftMs: null !== (Gt = null === rt || void 0 === rt ? void 0 : rt.opLeftMs) && void 0 !== Gt ? Gt : null,
              updateCount: mt.updateCount
            }), (0, UA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, UA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ot("buildAFactory2Game:machineOutput")
              }), (0, UA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: it.outputSlots.map((tt => (0, UA.jsx)("div", {
                  children: Tt(tt)
                }, tt)))
              })]
            })]
          }), null !== It && (0, UA.jsx)(mb, {
            stored: It,
            cap: Qt,
            rates: null !== (et = null === rt || void 0 === rt ? void 0 : rt.powerRates) && void 0 !== et ? et : null
          }), null !== ot && (0, UA.jsx)("div", {
            className: eR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ot
            }),
            children: Ot(cb(bU, ot, rt, !1))
          }), qt && qt.inputs.length > 1 && (0, UA.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Ot("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, UA.jsx)(ZA, {
            taught: Kt,
            tier: ft
          }), qt && (0, UA.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Ot("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function GU(tt) {
      var pt;
      const ht = null !== (pt = Dp[bU].inputSlots) && void 0 !== pt ? pt : [];
      return {
        render: pt => {
          let {
            hR: ht,
            renderSlot: Lt
          } = pt;
          return (0, UA.jsx)(UU, {
            hR: ht,
            store: tt,
            renderSlot: Lt
          })
        },
        quickMoveRange: [Math.min(...ht), Math.max(...ht) + 1],
        className: Eb(bU)
      }
    }
    var eU = ht(97),
      kU = ht(1345),
      mU = ht(3658);
    const TU = 600,
      OU = .5,
      rU = 4,
      fU = 1200,
      KU = 140,
      iU = 100,
      qU = 32,
      oU = 16,
      IU = 100.5,
      QU = 90,
      YU = 1.5,
      BU = 50;

    function DU(tt) {
      switch (Yh(tt)) {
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
    const MU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function CU(tt) {
      const pt = Math.ceil(60 * tt / iU);
      return {
        fuel: Math.max(qU, pt),
        waste: Math.max(oU, pt)
      }
    }

    function jU(tt, pt, ht) {
      const [Lt, Rt, At] = [tt - 2, pt - 2, ht - 2];
      return 2 * (Lt * Rt + Rt * At + At * Lt) * KU
    }

    function lU(tt, pt, ht) {
      return Math.max(0, tt - 2) * Math.max(0, pt - 2) * Math.max(0, ht - 2)
    }

    function XU(tt, pt) {
      const [ht, Lt, Rt] = tt, At = ht * Lt * Rt, bt = new Float32Array(At);
      let Ut = 0,
        Gt = 0,
        et = 0,
        kt = 0,
        mt = 0;
      const Tt = (tt, At, bt) => tt < 0 || tt >= ht || At < 0 || At >= Lt || bt < 0 || bt >= Rt ? 0 : pt[(At * Rt + bt) * ht + tt];
      for (let Kt = 0; Kt < Lt; Kt++)
        for (let tt = 0; tt < Rt; tt++)
          for (let Lt = 0; Lt < ht; Lt++) {
            const At = (Kt * Rt + tt) * ht + Lt,
              Ot = pt[At];
            if (1 === Ot) {
              Ut++;
              let pt = 0;
              for (const [ht, Rt, At] of MU) {
                const bt = Tt(Lt + ht, Kt + Rt, tt + At);
                1 !== bt && 2 !== bt || pt++
              }
              bt[At] = TU * (1 + OU * Math.min(pt, rU)), kt += bt[At]
            } else if (2 === Ot) Gt++;
            else if (3 === Ot) {
              et++;
              MU.some((pt => {
                let [ht, Rt, At] = pt;
                return 1 === Tt(Lt + ht, Kt + Rt, tt + At)
              })) && (mt += fU)
            }
          }
      const Ot = jU(ht + 2, Lt + 2, Rt + 2),
        rt = Math.min(kt, mt, Ot),
        ft = Ut > 0 ? kt * iU / Ut : 0;
      return {
        rods: Ut,
        graphite: Gt,
        channels: et,
        fuelHeat: kt,
        cooling: mt,
        size: Ot,
        max: rt,
        vol: At,
        powerPerUnit: ft,
        pelletsPerMin: ft > 0 ? rt / ft * 60 : 0,
        waterPerS: rt * bp.r,
        rodHeat: bt
      }
    }
    const sU = 0,
      dU = 1,
      WU = 6,
      uU = 7,
      PU = 8;

    function gU(tt, pt) {
      const [ht, Lt, Rt] = tt, At = new Uint8Array(ht * Lt * Rt), bt = (tt, At, bt) => tt < 0 || tt >= ht || At < 0 || At >= Lt || bt < 0 || bt >= Rt ? 0 : pt[(At * Rt + bt) * ht + tt];
      for (let Ut = 0; Ut < Lt; Ut++)
        for (let tt = 0; tt < Rt; tt++)
          for (let Lt = 0; Lt < ht; Lt++) {
            const Gt = (Ut * Rt + tt) * ht + Lt,
              et = pt[Gt];
            if (1 === et) {
              let pt = 0;
              for (const [ht, Rt, At] of MU) {
                const Gt = bt(Lt + ht, Ut + Rt, tt + At);
                pt += 1 === Gt || 2 === Gt ? 1 : 0
              }
              At[Gt] = dU + Math.min(pt, rU)
            } else if (3 === et) {
              const pt = MU.some((pt => {
                let [ht, Rt, At] = pt;
                return 1 === bt(Lt + ht, Ut + Rt, tt + At)
              }));
              At[Gt] = pt ? WU : uU
            } else 2 === et && (At[Gt] = PU)
          }
      return At
    }

    function FU(tt) {
      return tt.fuelHeat <= tt.cooling && tt.fuelHeat <= tt.size ? "fuel" : tt.cooling <= tt.size ? "cooling" : "size"
    }
    const nU = QU;

    function vU(tt, pt, ht) {
      return Math.round(tt * pt * ht * 25e3 * (1 + .25 * (Math.min(tt, pt, ht) - 2)))
    }

    function ZU(tt) {
      return Math.max(0, Math.min(bp.c, tt))
    }

    function yU(tt, pt, ht) {
      const Lt = pt * ZU(ht);
      return tt <= 0 ? 0 : Lt > 0 ? Math.min(200, 100 * tt / Lt) : 200
    }

    function NU(tt, pt) {
      const ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? YU : 1;
      return Math.min(tt.fuelHeat * ht, tt.cooling * ZU(pt), tt.size * ht)
    }

    function wU(tt) {
      return 2 + tt / 10
    }
    const xU = "buildAFactory2Game:";

    function HU(tt) {
      var pt;
      return null !== (pt = tt.baf2RxMood) && void 0 !== pt ? pt : function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const ht = [
          ["calm", 50],
          ["warm", nU],
          ["hot", IU]
        ];
        for (const [Lt, Rt] of ht)
          if (tt < Rt + (Lt === pt ? 3 : 0)) return Lt;
        return "alarm"
      }(tt.baf2RxHeat)
    }
    const VU = 120;

    function cU(tt) {
      const pt = tt.baf2RxState;
      if ("running" === pt && tt.baf2RxHeat > IU) return {
        label: `${xU}rxState_tooHot`,
        tone: "bad",
        fix: `${xU}rxFix_tooHot`
      };
      switch (pt) {
        case "running":
          return {
            label: `${xU}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${xU}rxState_idle`, tone: "off", fix: `${xU}rxFix_idle`
          };
        case "scram":
          return {
            label: `${xU}rxState_scram`, tone: "off", fix: tt.baf2RxHeat < BU ? `${xU}rxFix_scramCool` : `${xU}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${xU}rxState_${pt}`, tone: "off", fix: `${xU}rxFix_${pt}`
          };
        case "melted":
          return {
            label: `${xU}rxState_melted`, tone: "bad", fix: `${xU}rxFix_melted`
          };
        default:
          return {
            label: `${xU}rxState_${pt}`, tone: "warn", fix: `${xU}rxFix_${pt}`
          }
      }
    }

    function zU(tt) {
      const [pt, ht, Lt] = tt.baf2RxStats;
      return {
        fuelHeat: pt,
        cooling: ht * (tt.baf2RxCryo ? Math.max(1, ZU(tt.baf2RxWater / 100)) : 1),
        size: Lt
      }
    }

    function aU(tt) {
      var pt;
      const ht = "idle" === tt.baf2RxState || "running" === tt.baf2RxState && tt.baf2RxHeat <= IU || "scram" === tt.baf2RxState && tt.baf2RxHeat < BU;
      if (0 === (tt.baf2RxFlags & yt) || !tt.baf2RxFormed || !ht) return null;
      const {
        fuelHeat: Lt,
        cooling: Rt,
        size: At
      } = zU(tt), bt = Math.min(Lt, Rt, At), Ut = FU({
        fuelHeat: Lt,
        cooling: Rt,
        size: At
      }), Gt = "cooling" === Ut && !0 === tt.baf2RxCryoOpen && !tt.baf2RxCryo, et = null !== (pt = tt.baf2RxCells) && void 0 !== pt ? pt : "", kt = ("fuel" === Ut || "cooling" === Ut && !0 === tt.baf2RxCryo) && et.length > 0 && !et.includes(String(0)), mt = Gt ? "Cryo" : "scram" === tt.baf2RxState ? "Off" : "";
      return bt < 12e3 ? {
        key: `${xU}rxGrow_${kt?"full":Ut}${mt}`,
        amount: bt
      } : null
    }

    function EU(tt, pt) {
      return tt[0] === pt[0] && tt[1] === pt[1] && tt[2] === pt[2]
    }

    function SU(tt) {
      return [...tt].sort(((tt, pt) => Number(pt[2] < pt[1]) - Number(tt[2] < tt[1])))
    }

    function JU(tt, pt) {
      return pt.some((pt => {
        let [ht, Lt] = pt;
        return !(Lt <= 0) && ["edge", "cap", "wall", "inside"].some((pt => ht === Eh(tt, pt)))
      }))
    }

    function tG(tt, pt, ht) {
      const Lt = tt.baf2RxFuel - tt.baf2RxPu > 0 ? ht : 0;
      return {
        full: tt.baf2RxWaste > pt - 3,
        fullInS: Lt > 0 ? Math.max(0, pt - tt.baf2RxWaste) / Lt : null
      }
    }
    const pG = {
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

    function hG(tt) {
      return LG[tt]
    }
    const LG = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function RG(tt) {
      let [pt, ht, Lt] = tt;
      return Math.ceil(jU(pt, ht, Lt) * bp.r)
    }

    function AG(tt, pt) {
      return "battery" === tt ? pt[0] * pt[1] * pt[2] : function(tt) {
        let [pt, ht, Lt] = tt;
        return pt * ht * Lt - Math.max(0, pt - 2) * Math.max(0, ht - 2) * Math.max(0, Lt - 2)
      }(pt) - 1
    }

    function bG(tt) {
      const pt = Math.max(0, tt);
      if (pt < 10) return String(Math.round(10 * pt) / 10);
      if (pt < 1e4) return Math.round(pt).toLocaleString("en-US");
      if (pt < 1e6) return `${pt<1e5?(Math.floor(pt/100)/10).toFixed(1):Math.floor(pt/1e3)}k`;
      const ht = pt / 1e6;
      return `${ht<10?(Math.floor(100*ht)/100).toFixed(2):ht<100?(Math.floor(10*ht)/10).toFixed(1):Math.floor(ht)}M`
    }

    function UG(tt) {
      return tt <= 0 ? "0" : tt >= 10 ? String(Math.round(tt)) : tt.toFixed(tt >= 1 ? 1 : 2)
    }

    function GG(tt) {
      const pt = wh(tt, 0),
        ht = wh(tt, vh(tt) - 1);
      return {
        lo: [Math.min(pt[0], ht[0]), Math.min(pt[1], ht[1]), Math.min(pt[2], ht[2])],
        hi: [Math.max(pt[0], ht[0]) + 1, Math.max(pt[1], ht[1]) + 1, Math.max(pt[2], ht[2]) + 1]
      }
    }
    const eG = "buildAFactory2Game:",
      kG = [`${eG}colNorth`, `${eG}colEast`, `${eG}colSouth`, `${eG}colWest`];

    function mG(tt) {
      return function(tt) {
        if (!Number.isFinite(tt)) return "";
        const pt = Math.max(1, Math.round(tt));
        if (pt < 60) return `${pt}s`;
        const ht = pt % 60;
        return 0 === ht ? pt / 60 + "m" : `${Math.floor(pt/60)}m ${ht}s`
      }(function(tt) {
        const pt = Sh.FOCUS_BY_LASERS[Math.max(0, Math.min(4, tt))];
        return pt > 0 ? Sh.NOVA_FOCUS / pt : 1 / 0
      }(tt))
    }

    function TG(tt) {
      const pt = Math.abs(Math.round(tt));
      return pt < 1e3 ? Math.round(tt).toLocaleString("en-US") : pt < 1e6 ? `${pt<1e5?(tt/1e3).toFixed(1).replace(/\.0$/,""):Math.round(tt/1e3)}k` : `${(tt/1e6).toFixed(pt<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function OG(tt, pt, ht) {
      if (RL(pt) >= 0) {
        const pt = function(tt, pt) {
          return tt.find((tt => {
            let {
              focus: ht
            } = tt;
            return ht[0] === pt[0] && ht[2] === pt[2] && (pt[1] === ht[1] || pt[1] === ht[1] - 1)
          }))
        }(tt, ht);
        if (!pt) return null;
        const Rt = function(tt) {
          let pt = 0,
            ht = 0;
          for (let Lt = 0; Lt < 4; Lt++) pt += tt.laser[Lt] ? 1 : 0, ht += tt.live[Lt] ? 1 : 0;
          return {
            lasers: pt,
            live: ht,
            focusPerS: Sh.FOCUS_BY_LASERS[ht],
            drawPerS: Sh.LASER_DRAW * ht
          }
        }({
          laser: pt.lasers,
          live: pt.live
        });
        if (0 === Rt.lasers || "noLasers" === pt.state) return {
          key: `${eG}lookColNoLasers`
        };
        if (0 === Rt.live) return {
          key: `${eG}lookColOff_blocked`
        };
        if (!(pt.on && Rt.live > 0) && ("running" !== (Lt = pt.state) && "slowed" !== Lt)) return {
          key: `${eG}lookColOff_${pt.state}`
        };
        if (Rt.live < Rt.lasers) return {
          key: `${eG}lookColLasersSome`,
          params: {
            lasers: String(Rt.lasers),
            live: String(Rt.live)
          }
        };
        const At = pt.open.filter(Boolean).length;
        return At < 4 ? {
          key: `${eG}lookColLasersSpots`,
          params: {
            live: String(Rt.live),
            spots: String(At),
            time: mG(Rt.live)
          }
        } : {
          key: `${eG}lookColLasers`,
          params: {
            live: String(Rt.live),
            time: mG(Rt.live)
          }
        }
      }
      var Lt;
      if (!AL(pt)) return null;
      const Rt = function(tt, pt) {
        for (const ht of tt) {
          const tt = eL(ht.focus, [pt[0], pt[1], pt[2]]);
          if (tt && tt.ub === Sh.LASER_D && ht.lasers[tt.dir]) return {
            entry: ht,
            dir: tt.dir
          }
        }
        return null
      }(tt, ht);
      if (!Rt) return {
        key: `${eG}lookLaserNoCollider`
      };
      const {
        entry: At,
        dir: bt
      } = Rt;
      return At.open[bt] ? At.live[bt] ? {
        key: At.on ? `${eG}lookLaserFiring` : `${eG}lookLaserReady`
      } : {
        key: `${eG}lookLaserBlocked`
      } : {
        key: `${eG}lookLaserClosed`
      }
    }

    function rG(tt, pt) {
      const ht = [];
      for (let Lt = 1; Lt < Sh.LASER_D; Lt++) tt & 1 << pt * (Sh.LASER_D - 1) + Lt - 1 && ht.push(Lt);
      return ht
    }
    const fG = {
      firing: `${eG}colSlotFiring`,
      ready: `${eG}colSlotReady`,
      blocked: `${eG}colSlotBlocked`,
      empty: `${eG}colSlotEmpty`,
      closed: `${eG}colSlotClosed`
    };

    function KG(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const At = kp(tt),
        bt = kp(pt),
        Ut = kp(ht),
        Gt = Ut.filter(Boolean).length,
        et = At.filter(Boolean).length,
        kt = [0, 1, 2, 3].map((tt => bt[tt] ? At[tt] ? Ut[tt] ? Lt ? "firing" : "ready" : "blocked" : (tt => rG(Rt, tt).length > 0)(tt) ? "blocked" : "empty" : "closed")),
        mt = kt.indexOf("blocked"),
        Tt = mt < 0 && et > 0 ? kt.indexOf("empty") : -1;
      return kt.map(((tt, pt) => {
        const ht = pt === mt ? {
          key: `${eG}colSlotClear`
        } : pt === Tt ? {
          key: `${eG}colSlotAdd`,
          params: {
            time: mG(Math.min(4, Gt + 1))
          }
        } : null;
        return {
          dir: pt,
          tone: tt,
          title: {
            key: "blocked" !== tt || At[pt] ? fG[tt] : `${eG}colSlotGap`,
            keys: {
              dir: kG[pt]
            }
          },
          hint: ht
        }
      }))
    }

    function iG(tt) {
      var pt;
      return "noPower" === tt.baf2ColState && tt.baf2ColRxState ? cU({
        baf2RxState: tt.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (pt = tt.baf2ColRxHeat) && void 0 !== pt ? pt : 0
      }) : null
    }

    function qG(tt) {
      const pt = kp(tt.baf2ColSpots).filter(Boolean).length,
        ht = kp(tt.baf2ColLive);
      let Lt = 0,
        Rt = 0;
      return kp(tt.baf2ColLasers).forEach(((tt, pt) => {
        tt && (Lt++, Rt += ht[pt] ? 0 : 1)
      })), Rt > 0 ? {
        key: `${eG}colSubSome`,
        params: {
          blocked: String(Rt),
          lasers: String(Lt)
        }
      } : pt < 4 ? {
        key: `${eG}colSubSpots`,
        params: {
          lasers: String(Lt),
          spots: String(pt)
        }
      } : {
        key: `${eG}colSub`,
        params: {
          lasers: String(Lt)
        }
      }
    }

    function oG(tt) {
      const pt = iG(tt);
      if ("idle" === tt.baf2ColRxState && pt) return {
        key: `${eG}colState_noPowerIdle`
      };
      if (pt) return {
        key: `${eG}colState_noPowerReactor`,
        keys: {
          state: pt.label
        }
      };
      if ("noInput" !== tt.baf2ColState) return {
        key: `${eG}colState_${tt.baf2ColState}`
      };
      const ht = String(Math.max(0, Sh.NOVA_SA - tt.baf2ColSa)),
        Lt = String(Math.max(0, Sh.NOVA_GD - tt.baf2ColGd));
      return "0" !== ht && "0" !== Lt ? {
        key: `${eG}colState_noInput`,
        params: {
          sa: ht,
          gd: Lt
        }
      } : "0" !== ht ? {
        key: `${eG}colState_noStarAlloy`,
        params: {
          sa: ht
        }
      } : "0" !== Lt ? {
        key: `${eG}colState_noGlowDust`,
        params: {
          gd: Lt
        }
      } : {
        key: `${eG}colState_running`
      }
    }

    function IG(tt) {
      return tt.baf2ColP < 0 ? `${eG}colNext` : function(tt) {
        const pt = tt.baf2ColState;
        return tt.baf2ColP >= 0 && ("blocked" === pt || "noLasers" === pt || "noPower" === pt)
      }(tt) ? `${eG}colStalled` : null === QG(tt) ? `${eG}colMaking` : `${eG}colNovaIn`
    }

    function QG(tt) {
      if (tt.baf2ColP < 0 || tt.baf2ColWant <= 0) return null;
      const pt = tt.baf2ColFocusPerS * Math.min(1, tt.baf2ColDraw / tt.baf2ColWant);
      return pt > 0 ? Math.max(0, Sh.NOVA_FOCUS - tt.baf2ColP) / pt : null
    }

    function YG(tt, pt) {
      const ht = [];
      for (let Lt = 1; Lt <= 3; Lt++) {
        const Rt = [tt[0], tt[1] - Lt, tt[2]];
        if (!pt(Rt)) return ht;
        ht.push(Rt)
      }
      return []
    }

    function BG(tt, pt) {
      const ht = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Lt = 0; Lt < 4; Lt++) {
        const Rt = Lt,
          At = GL(tt.focus, Rt, Sh.LASER_D);
        if (tt.lasers[Lt] || !tt.open[Lt] || !pt(At)) continue;
        const bt = [];
        for (let ht = 1; ht < Sh.LASER_D; ht++) {
          const Lt = GL(tt.focus, Rt, ht);
          pt(Lt) || bt.push(Lt)
        }
        ht.supports.push(...YG(At, pt)), 0 === bt.length ? ht.free.push(At) : (ht.blocked.push(At), ht.gaps.push(...bt))
      }
      return ht
    }
    const DG = Sh.LASER_D - .25,
      MG = 4,
      CG = 2,
      jG = 16;
    const lG = {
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
        blendMode: mU.h.Standard,
        soft: !0
      },
      XG = {
        green: lG,
        pink: {
          ...lG,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function sG(tt, pt) {
      const ht = {
        ...pt.params
      };
      for (const [Rt, At] of Object.entries(null !== (Lt = pt.keys) && void 0 !== Lt ? Lt : {})) {
        var Lt;
        ht[Rt] = tt(At)
      }
      return ht
    }
    const dG = "buildAFactory2Game:",
      WG = 2 * Sh.LASER_D + 1,
      uG = Sh.LASER_D;

    function PG(tt) {
      return tt(`${dG}colFocusTip`, {
        need: TG(Sh.NOVA_FOCUS)
      })
    }

    function gG(tt, pt) {
      return tt(pt.key, sG(tt, pt))
    }

    function FG(tt) {
      const pt = tt.getStatus();
      return {
        status: pt,
        entry: pt ? tt.entryAtRoot(pt.baf2ColAt) : void 0
      }
    }

    function nG(tt, pt) {
      return {
        left: 100 * (uG + tt) / WG + "%",
        top: 100 * (uG + pt) / WG + "%"
      }
    }

    function vG(tt) {
      let {
        status: pt,
        entry: ht
      } = tt;
      const Lt = kp(pt.baf2ColLasers),
        Rt = kp(pt.baf2ColSpots),
        At = kp(pt.baf2ColLive),
        bt = !0 === (null === ht || void 0 === ht ? void 0 : ht.on),
        Ut = Sh.LASER_D,
        Gt = [];
      for (let Ot = 0; Ot < 4; Ot++) {
        const [tt, , pt] = UL[Ot];
        if (At[Ot]) {
          const ht = 100 * (Ut - 1) / WG,
            Lt = tt + pt > 0 ? 100 * (uG + 1) / WG : 100 * (uG - (Ut - 1)) / WG,
            Rt = 100 * (uG + .35) / WG,
            At = 30 / WG,
            et = 0 !== tt ? {
              left: `${Lt}%`,
              width: `${ht}%`,
              top: `${Rt}%`,
              height: `${At}%`
            } : {
              top: `${Lt}%`,
              height: `${ht}%`,
              left: `${Rt}%`,
              width: `${At}%`
            };
          Gt.push((0, UA.jsx)("i", {
            className: eR()("Baf2ColDiagramBeam", {
              Off: !bt
            }),
            style: et
          }, `beam${Ot}`))
        }
        const ht = Lt[Ot] ? "Baf2ColDiagramLaser" : Rt[Ot] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Gt.push((0, UA.jsx)("i", {
          className: ht,
          style: nG(tt * Ut, pt * Ut)
        }, `spot${Ot}`))
      }
      for (let Ot = 0; Ot < 4; Ot++) {
        if (Lt[Ot] || !Rt[Ot]) continue;
        const [tt, , ht] = UL[Ot];
        for (const Lt of rG(null !== (et = pt.baf2ColGaps) && void 0 !== et ? et : 0, Ot)) {
          var et;
          Gt.push((0, UA.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: nG(tt * Lt, ht * Lt)
          }, `gap${Ot},${Lt}`))
        }
      }
      for (const [Ot, , rt] of null !== (kt = null === ht || void 0 === ht ? void 0 : ht.blockers) && void 0 !== kt ? kt : []) {
        var kt, mt, Tt;
        const tt = Ot - (null !== (mt = null === ht || void 0 === ht ? void 0 : ht.focus[0]) && void 0 !== mt ? mt : 0),
          pt = rt - (null !== (Tt = null === ht || void 0 === ht ? void 0 : ht.focus[2]) && void 0 !== Tt ? Tt : 0);
        Gt.push((0, UA.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: nG(tt, pt)
        }, `block${tt},${pt}`))
      }
      return (0, UA.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Gt, (0, UA.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function ZG(tt) {
      let {
        status: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), Lt = kp(pt.baf2ColLive).filter(Boolean).length;
      return (0, UA.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, UA.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: PG(ht),
          children: ht(`${dG}colLadder`)
        }), (0, UA.jsx)("ul", {
          children: [1, 2, 3, 4].map((tt => (0, UA.jsx)("li", {
            className: eR()({
              On: tt === Lt
            }),
            children: ht(`${dG}colLadderChip`, {
              lasers: String(tt),
              time: mG(tt)
            })
          }, tt)))
        })]
      })
    }

    function yG(tt) {
      let {
        item: pt,
        held: ht,
        need: Lt,
        cap: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), bt = Math.min(ht, Lt);
      return (0, UA.jsxs)("li", {
        className: eR()("Baf2ColTile", {
          Short: ht < Lt
        }),
        children: [(0, UA.jsx)(NG, {
          item: pt
        }), (0, UA.jsx)("b", {
          className: "Baf2ColTileValue",
          children: At(`${dG}colOutOf`, {
            amount: String(bt),
            cap: String(Lt)
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, UA.jsx)("i", {
            style: {
              width: 100 * bt / Lt + "%"
            }
          })
        }), ht > Lt && (0, UA.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: At(`${dG}colIntakeHeld`, {
            amount: String(ht),
            cap: String(Rt)
          })
        })]
      })
    }

    function NG(tt) {
      let {
        item: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)();
      return (0, UA.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, UA.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, yR.f)(ht, pt)
        })]
      })
    }

    function wG(tt) {
      switch (tt.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function xG(tt) {
      var pt, ht, Rt;
      let {
        store: At,
        close: bt
      } = tt;
      const {
        t: Ut
      } = (0, OR.A)(), Gt = Kb(), {
        status: et,
        entry: kt
      } = function(tt) {
        const [pt, ht] = (0, Lt.useState)((() => FG(tt)));
        return (0, Lt.useEffect)((() => (ht(FG(tt)), tt.subscribe((() => {
          ht(FG(tt))
        })))), [tt]), pt
      }(At), [mt, Tt] = (0, Lt.useState)(null), Ot = null === et || void 0 === et ? void 0 : et.baf2ColHold;
      (0, Lt.useEffect)((() => {
        Tt(null)
      }), [Ot]);
      const rt = (0, Lt.useRef)({
          p: -1,
          n: 0
        }),
        ft = null !== (pt = null === et || void 0 === et ? void 0 : et.baf2ColP) && void 0 !== pt ? pt : -1;
      ft < rt.current.p && rt.current.n++, rt.current.p = ft;
      const Kt = (0, Lt.useRef)(null),
        [it] = (0, Lt.useState)((() => {
          return (tt = At.heldAtOpen()) === pL || tt === hL ? {
            key: `${eG}colBeltItIn`,
            item: tt
          } : null;
          var tt
        }));
      if (!et) return null;
      const qt = et.baf2ColMember,
        ot = et.baf2ColP >= 0,
        It = function(tt, pt) {
          if (tt.baf2ColP >= 0 && tt.baf2ColDraw > 0) {
            const pt = tt.baf2ColWant > 0 ? Math.min(1, tt.baf2ColDraw / tt.baf2ColWant) : 0;
            return {
              focus: tt.baf2ColFocusPerS * pt,
              draw: tt.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === tt.baf2ColState && pt && pt.draw > 0 ? {
            ...pt,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(et, Kt.current);
      Kt.current = It.draw > 0 ? It : null;
      const Qt = "slowed" === et.baf2ColState || "noPower" === et.baf2ColState,
        Yt = QG(et),
        Bt = null !== mt && void 0 !== mt ? mt : et.baf2ColHold,
        Dt = function(tt) {
          var pt, ht;
          return "idle" === tt.baf2ColRxState ? null : null !== (pt = null === (ht = iG(tt)) || void 0 === ht ? void 0 : ht.fix) && void 0 !== pt ? pt : null
        }(et),
        Mt = null === Dt && null === it ? function(tt) {
          var pt;
          const ht = tt.baf2ColSentTo;
          if (!ht) return null;
          const Lt = null !== (pt = tt.baf2ColSentHeld) && void 0 !== pt ? pt : null;
          return {
            key: null === Lt ? `${eG}colNovaSentToMachine` : `${eG}colNovaSentTo`,
            target: ht,
            held: Lt
          }
        }(et) : null,
        Ct = ot ? Ut(`${dG}colFocusOf`, {
          focus: TG(et.baf2ColP),
          need: TG(Sh.NOVA_FOCUS)
        }) : null;
      return (0, UA.jsx)(Lb.b, {
        close: bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, UA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, UA.jsx)(fR.e, {
                  itemName: Jh,
                  amount: 0
                })
              }), (0, UA.jsxs)("div", {
                children: [(0, UA.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, yR.f)(Ut, Jh)
                }), (0, UA.jsx)("p", {
                  children: gG(Ut, qG(et))
                })]
              })]
            }), (0, UA.jsx)(Rb.k, {
              onClick: bt
            })]
          }), (0, UA.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, UA.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, UA.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, UA.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Ut(IG(et), {
                    time: null === Yt ? "" : AA(Ut, Yt)
                  })
                }), (0, UA.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, UA.jsx)("i", {
                    style: {
                      width: (ot ? 100 * et.baf2ColP / Sh.NOVA_FOCUS : 0) + "%"
                    }
                  }, rt.current.n)
                }), (0, UA.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, UA.jsxs)("span", {
                    title: PG(Ut),
                    children: [(0, UA.jsx)("b", {
                      children: TG(It.focus)
                    }), " ", Ut(`${dG}colFocusPerS`)]
                  }), (0, UA.jsxs)("span", {
                    className: eR()("Baf2ColDraw", {
                      Short: Qt
                    }),
                    children: [(0, UA.jsx)(rR.e, {
                      name: "bolt"
                    }), Qt ? Ut(`${dG}colDrawOf`, {
                      draw: TG(et.baf2ColDraw),
                      want: TG(et.baf2ColWant)
                    }) : Ut(`${dG}colPowerPerS`, {
                      rate: TG(It.draw)
                    })]
                  }), null !== Ct && (0, UA.jsx)("span", {
                    className: "Soft",
                    children: Ct
                  })]
                })]
              }), (0, UA.jsx)("p", {
                className: eR()("Baf2ColState", wG(et)),
                children: gG(Ut, oG(et))
              }), null !== Dt && (0, UA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ut(Dt)
              }), null === Dt && null !== it && (0, UA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ut(it.key, {
                  item: (0, yR.f)(Ut, it.item)
                })
              }), Mt && (0, UA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Ut(Mt.key, {
                  target: (0, yR.f)(Ut, Mt.target),
                  amount: String(null !== (ht = Mt.held) && void 0 !== ht ? ht : 0)
                })
              }), (0, UA.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, UA.jsx)(yG, {
                  item: pL,
                  held: et.baf2ColSa,
                  need: Sh.NOVA_SA,
                  cap: Sh.SA_CAP
                }), (0, UA.jsx)(yG, {
                  item: hL,
                  held: et.baf2ColGd,
                  need: Sh.NOVA_GD,
                  cap: Sh.GD_CAP
                }), (0, UA.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, UA.jsx)(NG, {
                    item: "Nova Matter"
                  }), (0, UA.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Ut(`${dG}colNovaHeld`, {
                      amount: String(et.baf2ColOut),
                      cap: String(Sh.OUT_CAP)
                    })
                  }), qt && (0, UA.jsx)(Rb.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === et.baf2ColOut,
                    onClick: () => {
                      Gt.send(Tp, {
                        baf2ColAt: et.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Ut(`${dG}colTake`)
                  })]
                })]
              }), qt && (0, UA.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Bt,
                className: eR()("Baf2ColHold", {
                  On: Bt
                }),
                onClick: tt => {
                  tt.detail > 0 && tt.currentTarget.blur(), Tt(!Bt), Gt.send(Tp, {
                    baf2ColAt: et.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Bt
                  })
                },
                children: [(0, UA.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, UA.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, UA.jsx)("b", {
                    children: Ut(`${dG}colHold`)
                  }), (0, UA.jsx)("span", {
                    children: Ut(`${dG}colHoldNote`)
                  })]
                })]
              })]
            }), (0, UA.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, UA.jsx)(vG, {
                status: et,
                entry: kt
              }), (0, UA.jsx)("ul", {
                className: "Baf2ColSlots",
                children: KG(et.baf2ColLasers, et.baf2ColSpots, et.baf2ColLive, It.beamsOn, null !== (Rt = et.baf2ColGaps) && void 0 !== Rt ? Rt : 0).map((tt => (0, UA.jsxs)("li", {
                  className: tt.tone,
                  children: [(0, UA.jsx)("b", {
                    children: gG(Ut, tt.title)
                  }), null !== tt.hint && (0, UA.jsx)("span", {
                    children: gG(Ut, tt.hint)
                  })]
                }, tt.dir)))
              }), (0, UA.jsx)(ZG, {
                status: et
              })]
            })]
          })]
        })
      })
    }
    const HG = "buildAFactory2Game:",
      VG = 36e5,
      cG = 864e5;

    function zG(tt, pt, ht) {
      return Math.max(0, Math.ceil((tt + pt - Math.max(ht, tt)) / 1e3))
    }

    function aG(tt) {
      return tt.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function EG(tt) {
      return "Homestead" === tt
    }

    function SG(tt) {
      return function(tt) {
        let pt = 0;
        for (const ht of tt) {
          const tt = /^Island ([1-9]\d{0,5})$/.exec(ht);
          tt && (pt = Math.max(pt, Number(tt[1])))
        }
        return `Island ${pt+1}`
      }(tt.map((tt => tt.baf2IslandName)))
    }

    function JG(tt, pt) {
      return function(tt) {
        return `${HG}islandsBlocked${tt[0].toUpperCase()}${tt.slice(1)}`
      }("degraded" === tt && 0 === pt ? "stuck" : tt)
    }

    function te(tt) {
      return tt.filter((tt => {
        var pt;
        return !tt.baf2IslandActive && void 0 === tt.baf2IslandUnreadable && void 0 === (null === (pt = tt.baf2IslandCoop) || void 0 === pt ? void 0 : pt.baf2CoopState)
      })).length
    }

    function pe(tt) {
      return "coopMoving" === tt || "coopUnreachable" === tt
    }

    function he(tt, pt) {
      const ht = pt > 0;
      return {
        change: null === tt && !ht,
        switch: (null === tt || "degraded" === tt || pe(tt)) && !ht,
        rename: "loading" !== tt && "degraded" !== tt && "stuck" !== tt
      }
    }

    function Le(tt, pt) {
      return void 0 === tt || "corrupt" === tt && pt
    }
    const Re = QR.b + 15e3;

    function Ae(tt, pt, ht) {
      if (null !== tt && void 0 !== tt && tt.untilGone) {
        var Lt;
        return !("dismiss" === tt.untilGone && void 0 === (null === (Lt = pt.baf2IslandCoop) || void 0 === Lt ? void 0 : Lt.baf2CoopState)) && ht - tt.atMs < Re
      }
      return void 0 !== tt && ht - tt.atMs < QR.b && pt.baf2IslandName === tt.from
    }

    function be(tt) {
      return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.core : "islands" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.backToCore : void 0
    }

    function Ue(tt) {
      return `\0${tt}\0`
    }

    function Ge(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Lt = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const At of Object.keys(ht)) Lt[At] = Ue(At);
      let Rt = Object.keys(Lt).length > 0 ? tt(pt, Lt) : tt(pt);
      for (const [At, bt] of Object.entries(ht)) Rt = Rt.split(Ue(At)).join(bt);
      return Rt
    }

    function ee(tt, pt) {
      return tt ? pt ? "enabled" : "disabled" : "hidden"
    }
    const ke = {
      removed: `${HG}islandsCoopRemoved`,
      deleted: `${HG}islandsCoopDeleted`,
      notReady: `${HG}islandsCoopNotReady`,
      gone: `${HG}islandsCoopGone`
    };

    function me(tt) {
      var pt;
      return "member" !== (null === (pt = tt.baf2IslandCoop) || void 0 === pt ? void 0 : pt.baf2CoopRole) && "newer" !== tt.baf2IslandUnreadable
    }

    function Te(tt, pt, ht, Lt, Rt, At) {
      const bt = tt.baf2IslandActive,
        Ut = tt.baf2IslandUnreadable,
        Gt = tt.baf2IslandCoop,
        et = function(tt, pt, ht) {
          return {
            switch: tt.switch && void 0 === pt,
            delete: tt.change && Le(pt, ht)
          }
        }(pt, Ut, Lt),
        kt = bt && void 0 !== Gt && void 0 === Gt.baf2CoopState && "coopUnreachable" === At,
        mt = {
          switch: ee((!bt || kt) && void 0 === Ut, kt || et.switch),
          switchLabel: kt ? "tryAgain" : "switch",
          rename: ee(!0, pt.rename),
          delete: ee(!bt, et.delete),
          deleteWaits: !bt && Le(Ut, Lt),
          people: ee(void 0 !== tt.baf2IslandInvitable || Rt && bt && void 0 === Ut && void 0 === Gt, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Tt = !bt && et.delete;
      if (void 0 === Gt) return ht ? {
        ...mt,
        delete: ee(!bt, !1),
        deleteWaits: !1,
        note: Tt ? {
          key: `${HG}islandsCoopKeepOwn`
        } : null
      } : mt;
      const Ot = Gt.baf2CoopState,
        rt = Gt.baf2CoopMembers.length > 1,
        ft = {
          ...mt,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Ot && "member" === Gt.baf2CoopRole) return {
        ...ft,
        dismiss: ee(!0, pt.rename),
        note: {
          key: ke[Ot],
          names: {
            owner: Gt.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Ot) {
        let tt = {
          key: `${HG}islandsCoopOwnLost`
        };
        return Tt && rt ? tt = {
          key: `${HG}islandsCoopDeleteMembers`
        } : Tt && ht && (tt = {
          key: `${HG}islandsCoopKeepOwn`
        }), {
          ...ft,
          delete: ee(!bt, et.delete && !rt && !ht),
          deleteWaits: mt.deleteWaits && !rt && !ht,
          note: tt
        }
      }
      if ("member" === Gt.baf2CoopRole) return {
        ...mt,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: ee(!0, bt ? pt.switch : pt.rename)
      };
      const Kt = Gt.baf2CoopManageHere;
      let it = null;
      var qt;
      Kt || bt ? Tt && rt ? it = {
        key: `${HG}islandsCoopDeleteMembers`
      } : Tt && ht && (it = {
        key: `${HG}islandsCoopKeepOwn`
      }) : it = {
        key: null !== (qt = Gt.baf2CoopLeft) && void 0 !== qt && qt.length ? `${HG}islandsCoopManageThereClaim` : `${HG}islandsCoopManageThere`
      };
      return {
        ...mt,
        rename: ee(!0, pt.rename && Kt),
        delete: ee(!bt, et.delete && !rt && !ht),
        deleteWaits: mt.deleteWaits && !rt && !ht,
        people: "enabled",
        peopleLabel: "players",
        unshare: ee(Kt && bt && !rt, pt.change),
        remove: Kt,
        note: it
      }
    }

    function Oe(tt) {
      var pt;
      const ht = tt.baf2IslandCoop;
      if ("owner" !== (null === ht || void 0 === ht ? void 0 : ht.baf2CoopRole) || void 0 !== ht.baf2CoopState || null === (pt = ht.baf2CoopLeft) || void 0 === pt || !pt.length) return null;
      const Lt = tt.baf2IslandActive && ht.baf2CoopManageHere;
      return {
        left: ht.baf2CoopLeft,
        claim: Lt,
        goThere: !Lt && ht.baf2CoopManageHere
      }
    }

    function re(tt) {
      return tt.baf2CoopMembers.length >= tt.baf2CoopMax
    }

    function fe(tt, pt, ht) {
      return void 0 !== tt && pt < tt.answer && ht - tt.atMs < QR.b
    }
    const Ke = "buildAFactory2Game:";

    function ie(tt, pt) {
      return {
        onKeyDown: ht => {
          ht.stopPropagation(), ht.nativeEvent.isComposing || 229 === ht.nativeEvent.keyCode || ("Enter" === ht.key ? (ht.preventDefault(), tt()) : "Escape" === ht.key && (ht.preventDefault(), pt()))
        }
      }
    }

    function qe(tt) {
      return {
        onKeyDown: pt => {
          "Escape" !== pt.key || pt.nativeEvent.isComposing || (pt.preventDefault(), pt.stopPropagation(), tt())
        }
      }
    }

    function oe(tt) {
      tt.currentTarget.select()
    }

    function Ie(tt, pt) {
      (0, Lt.useEffect)((() => {
        var ht;
        tt && (null === (ht = pt.current) || void 0 === ht || ht.scrollIntoView({
          block: "nearest"
        }))
      }), [tt, pt])
    }

    function Qe(tt) {
      const [pt, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        const pt = document.querySelector(".UiRequests"),
          Lt = tt.current;
        if (!pt || !Lt || "undefined" === typeof ResizeObserver) return;
        const Rt = () => {
          const tt = pt.getBoundingClientRect(),
            Rt = Lt.getBoundingClientRect(),
            At = Lt.parentElement,
            bt = At && parseFloat(getComputedStyle(At).paddingTop) || 0,
            Ut = function(tt, pt, ht, Lt) {
              if (!tt || tt.height <= 0 || tt.right <= pt.left || tt.left >= pt.right) return null;
              const Rt = Math.max(Lt, tt.bottom + 8);
              return {
                marginTop: Math.round(Rt - Lt),
                maxHeight: Math.max(0, Math.floor(ht - Rt - Lt))
              }
            }(tt, Rt, window.innerHeight, bt);
          ht((tt => (null === tt || void 0 === tt ? void 0 : tt.marginTop) === (null === Ut || void 0 === Ut ? void 0 : Ut.marginTop) && (null === tt || void 0 === tt ? void 0 : tt.maxHeight) === (null === Ut || void 0 === Ut ? void 0 : Ut.maxHeight) ? tt : Ut))
        };
        Rt();
        const At = new ResizeObserver(Rt);
        return At.observe(pt), window.addEventListener("resize", Rt), () => {
          At.disconnect(), window.removeEventListener("resize", Rt)
        }
      }), [tt]), pt
    }

    function Ye() {
      (0, Lt.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Be(tt) {
      (0, Lt.useEffect)((() => {
        var pt;
        null === (pt = tt.current) || void 0 === pt || pt.focus()
      }), [tt])
    }

    function De(tt) {
      const [pt, ht] = (0, Lt.useState)(Date.now);
      return (0, Lt.useEffect)((() => {
        const pt = window.setInterval((() => {
          ht(Date.now())
        }), tt);
        return () => {
          window.clearInterval(pt)
        }
      }), [tt]), pt
    }

    function Me(tt) {
      let {
        tier: pt,
        t: ht
      } = tt;
      const {
        kind: Lt,
        short: Rt
      } = Kt(pt), At = Ot(pt, rt), bt = ht(`${Ke}${At.key}`, {
        ...At.params,
        name: ht(`${Ke}${it(pt).nameKey}`)
      });
      return (0, UA.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, UA.jsx)("span", {
          className: eR()("Baf2IslandTierPip", {
            Stage: "tier" !== Lt
          }),
          "aria-hidden": "true",
          children: Rt
        }), bt]
      })
    }

    function Ce(tt) {
      let {
        note: pt,
        className: ht,
        t: Lt
      } = tt;
      return (0, UA.jsx)("p", {
        className: eR()("Baf2IslandNote", ht),
        children: Ge(Lt, pt.key, pt.names, pt.params)
      })
    }
    const je = "buildAFactory2Game:";

    function le(tt) {
      let {
        message: pt,
        arrivedAtMs: ht,
        close: Rt,
        leave: At
      } = tt;
      const bt = Kb(),
        {
          t: Ut
        } = (0, OR.A)(),
        Gt = De(1e3),
        et = (0, Lt.useRef)(null);
      Ye(), (0, Lt.useEffect)((() => {
        var tt;
        null === (tt = et.current) || void 0 === tt || tt.focus()
      }), []);
      const kt = zG(ht, pt.baf2TransferInMs, Gt),
        mt = ht + pt.baf2TransferInMs - 1e3,
        [Tt, Ot] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        const tt = window.setTimeout((() => {
          Ot(mt)
        }), Math.max(0, mt - Date.now()));
        return () => {
          window.clearTimeout(tt)
        }
      }), [mt]);
      const rt = Tt === mt || Gt >= mt,
        ft = pt.baf2TransferIsland,
        Kt = pt.baf2TransferOwner;
      return (0, UA.jsx)(Lb.b, {
        close: Rt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, UA.jsxs)("section", {
          ref: et,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Kt ? Ge(Ut, `${je}islandsTransferOwn`, {
                  island: ft
                }) : Ge(Ut, `${je}islandsTransfer`, {
                  island: ft,
                  owner: Kt
                })
              }), (0, UA.jsx)("p", {
                children: rt ? Ut(`${je}islandsTransferNow`) : Ut(`${je}islandsTransferIn`, {
                  time: AA(Ut, kt)
                })
              })]
            }), (0, UA.jsx)(Rb.k, {
              ariaLabel: Ut(`${je}islandsClose`),
              onClick: Rt
            })]
          }), !rt && (0, UA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, UA.jsx)("p", {
              className: "Baf2TransferNote",
              children: Ut(`${je}islandsTransferNote`)
            }), (0, UA.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, UA.jsx)(Rb.e, {
                onClick: () => {
                  bt.send(Lp, {
                    baf2CoopAction: "stay"
                  }), At()
                },
                children: Ut(`${je}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Xe = ht(1760),
      se = ht(1354),
      de = ht.n(se);
    const We = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const ue = "buildAFactory2Game:",
      Pe = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function ge(tt, pt, ht) {
      return void 0 === pt ? ht : "string" === typeof pt ? pt : Array.isArray(pt) ? pt.map((pt => "string" === typeof pt ? pt : "translationKey" in pt ? tt(pt.translationKey) : "")).join("") : tt(pt.translationKey)
    }

    function Fe(tt) {
      const pt = {};
      for (const [ht, Lt] of Object.entries(null !== tt && void 0 !== tt ? tt : {})) pt[ht] = Lt < 0 ? RA(Lt) : Lt.toLocaleString("en-US");
      return pt
    }

    function ne(tt, pt) {
      const ht = pt ? "touch" : "mouse";
      return {
        use: tt(`${ue}lookUse_${ht}`),
        Use: tt(`${ue}lookUseStart_${ht}`)
      }
    }
    const ve = (0, Lt.memo)((function(tt) {
      let {
        item: pt
      } = tt;
      return (0, UA.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, UA.jsx)(fR.e, {
          itemName: pt,
          amount: 0
        })
      })
    }));

    function Ze(tt) {
      let {
        label: pt,
        percent: ht,
        progress: Lt
      } = tt;
      return (0, UA.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, UA.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${pt}: ${Lt}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": ht,
          children: (0, UA.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${ht}%`
            }
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Lt
        })]
      })
    }

    function ye(tt) {
      let {
        chips: pt
      } = tt;
      return (0, UA.jsx)("span", {
        className: "Baf2QuestChips",
        children: pt.map((tt => {
          let [pt, ht, Lt] = tt;
          const Rt = ht >= Lt;
          return (0, UA.jsxs)("span", {
            className: eR()("Baf2QuestChip", {
              Met: Rt
            }),
            children: [(0, UA.jsx)(ve, {
              item: pt
            }), (0, UA.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Rt ? `\u2713${Lt}` : `${ht}/${Lt}`
            })]
          }, pt)
        }))
      })
    }

    function Ne(tt, pt) {
      const {
        key: ht,
        params: Lt
      } = Ot(pt, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return tt(`${ue}${ht}`, {
        ...Lt,
        name: tt(`${ue}${it(pt).nameKey}`)
      })
    }

    function we(tt) {
      let {
        core: pt,
        t: ht
      } = tt;
      const [Lt, Rt] = pt, At = Rt > 0 ? Math.floor(100 * Lt / Rt) : 100;
      return (0, UA.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": ht(`${ue}questCoreLabel`, {
          have: String(Lt),
          need: String(Rt)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": At,
        children: [(0, UA.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: ht(`${ue}questCore`, {
            percent: String(At)
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, UA.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${At}%`
            }
          })
        })]
      })
    }

    function xe(tt) {
      let {
        rows: pt,
        t: ht
      } = tt;
      const Lt = pt.filter((tt => tt.done)).length;
      return (0, UA.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": ht(`${ue}questStepsProgress`, {
          done: String(Lt),
          total: String(pt.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": pt.length,
        "aria-valuenow": Lt,
        children: pt.map((tt => (0, UA.jsx)("span", {
          className: eR()("Baf2QuestSegment", {
            Done: tt.done,
            Current: tt.current
          })
        }, tt.id)))
      })
    }
    const He = (0, Lt.memo)(ce, Ve);

    function Ve(tt, pt) {
      const ht = ht => tt.view.itemNames[ht] === pt.view.itemNames[ht];
      return tt.t === pt.t && tt.extra === pt.extra && (null === tt.row.item || ht(tt.row.item)) && tt.row.madeFor.every(ht) && tt.row.also.every(ht) && de()(tt.row, pt.row)
    }

    function ce(tt) {
      let {
        row: pt,
        view: ht,
        t: Lt,
        extra: Rt
      } = tt;
      const {
        isTouchScreen: At
      } = (0, bR.l)(["isTouchScreen"]), bt = pt.item ? function(tt, pt, ht) {
        return 1 !== ht && We.has(tt) ? TR(pt) : null
      }(pt.key, pt.item, pt.total) : null, Ut = bt ? Lt(bt) : pt.item ? ge(Lt, ht.itemNames[pt.item], pt.item) : "", Gt = pt.also.map((tt => ge(Lt, ht.itemNames[tt], tt))), et = Gt.join(", "), kt = function(tt, pt) {
        var ht;
        return pt.length < 2 ? null !== (ht = pt[0]) && void 0 !== ht ? ht : "" : tt(`${ue}listAnd`, {
          rest: pt.slice(0, -1).join(tt(`${ue}listComma`)),
          last: pt[pt.length - 1]
        })
      }(Lt, [Ut, ...Gt]), mt = Lt(`${ue}${pt.key}`, {
        ...ne(Lt, At),
        ...Fe(pt.params),
        item: Ut,
        also: et,
        itemList: kt,
        total: String(pt.total)
      }), [Tt, ...Ot] = mt.split("\n"), rt = pt.total > 1 && !pt.done && !pt.away;
      return (0, UA.jsxs)("li", {
        className: eR()("Baf2QuestStep", {
          Done: pt.done,
          Current: pt.current,
          JustFinished: pt.justFinished,
          Away: pt.away
        }),
        children: [!pt.done && null !== pt.item && (0, UA.jsx)(ve, {
          item: pt.item
        }), (pt.done || null === pt.item) && (0, UA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: pt.done ? "\u2713" : "\u25cb"
        }), (0, UA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, UA.jsx)("strong", {
            children: Tt
          }), Ot.length > 0 && (0, UA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ot.join(" ")
          }), !pt.done && pt.madeFor.length > 0 && (0, UA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Lt("buildAFactory2Game:questRowFor", {
              items: pt.madeFor.map((tt => ge(Lt, ht.itemNames[tt], tt))).join(" \u2192 ")
            })
          }), rt && (0, UA.jsx)(Ze, {
            label: Tt,
            percent: Math.round(100 * pt.amount / pt.total),
            progress: `${pt.amount.toLocaleString("en-US")}/${pt.total.toLocaleString("en-US")}`
          }), !pt.done && !pt.away && pt.chips && pt.chips.length > 0 && (0, UA.jsx)(ye, {
            chips: pt.chips
          }), Rt]
        })]
      })
    }
    const ze = "buildAFactory2Game:",
      ae = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Ee = {
        on: `${ze}tutorialButtonOn`,
        hud: `${ze}tutorialButtonHud`,
        off: `${ze}tutorialButtonOff`
      },
      Se = {
        on: `${ze}tutorialPickedOn`,
        hud: `${ze}tutorialPickedHud`,
        off: `${ze}tutorialPickedOff`
      };
    class Je {
      constructor(tt, pt, ht) {
        this.requests = tt, this.quests = pt, this.toasts = ht
      }
      next() {
        const tt = function(tt) {
            return lt[(lt.indexOf(tt) + 1) % lt.length]
          }(this.quests.get().tutorial),
          pt = this.quests.setTutorial(tt);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: tt,
          baf2TutorialSeq: pt
        }), this.toasts.show({
          baf2ToastText: [(0, Nt.xe)({
            translationKey: Se[tt]
          }, Nt.I.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function tk(tt, pt) {
      let [ht, Lt] = pt;
      return tt(`${ue}${ht}`, Fe(Lt))
    }

    function pk(tt) {
      let [pt, ht] = tt;
      return pt + JSON.stringify(ht)
    }

    function hk(tt) {
      let {
        goal: pt,
        t: ht
      } = tt;
      return pt ? (0, UA.jsx)("span", {
        className: "Baf2BookGoal",
        children: ht(`${ue}${pt}`)
      }) : null
    }

    function Lk(tt) {
      let {
        view: pt,
        t: ht
      } = tt;
      if (!pt.name) return null;
      const Lt = XR(pt.rows);
      return (0, UA.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, UA.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: ht(`${ue}currentQuest`)
        }), (0, UA.jsx)("strong", {
          className: "Baf2BookTitle",
          children: tk(ht, pt.name)
        }), (0, UA.jsx)(hk, {
          goal: pt.goal,
          t: ht
        }), Lt.length > 1 && (0, UA.jsx)(xe, {
          rows: Lt,
          t: ht
        }), (0, UA.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: pt.rows.map((tt => (0, UA.jsx)(He, {
            row: tt,
            view: pt,
            t: ht
          }, tt.id)))
        }), pt.reward && (0, UA.jsxs)("span", {
          className: "Baf2BookReward",
          children: [ht(`${ue}questReward`), (0, UA.jsx)(ve, {
            item: pt.reward
          }), ge(ht, pt.itemNames[pt.reward], pt.reward)]
        })]
      })
    }

    function Rk(tt) {
      let {
        quest: pt,
        upcoming: ht,
        t: Lt
      } = tt;
      return (0, UA.jsxs)("li", {
        className: eR()("Baf2BookQuest", {
          Done: pt[3],
          Upcoming: ht
        }),
        children: [(0, UA.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: pt[3] ? "\u2713" : "\u25cb"
        }), (0, UA.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, UA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: tk(Lt, pt)
          }), (0, UA.jsx)(hk, {
            goal: pt[2],
            t: Lt
          })]
        })]
      })
    }

    function Ak(tt) {
      let {
        done: pt,
        total: ht,
        t: Lt
      } = tt;
      const Rt = ht > 0 ? Math.round(100 * pt / ht) : 0,
        At = Lt(`${ue}questBookChapterProgress`, {
          done: String(pt),
          total: String(ht)
        });
      return (0, UA.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, UA.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": At,
          "aria-valuemin": 0,
          "aria-valuemax": ht,
          "aria-valuenow": pt,
          children: (0, UA.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Rt}%`
            }
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2BookProgressText",
          children: At
        })]
      })
    }

    function bk(tt) {
      let {
        view: pt,
        tier: ht,
        quests: Lt,
        t: Rt
      } = tt;
      const At = ht === pt.tier,
        bt = (null !== Lt && void 0 !== Lt ? Lt : []).filter((tt => !tt[4])),
        Ut = (null !== Lt && void 0 !== Lt ? Lt : []).filter((tt => tt[4])),
        Gt = bt.filter((tt => tt[3])).length,
        et = At && pt.name ? pk(pt.name) : null,
        kt = bt.findIndex((tt => !tt[3] && pk(tt) === et));
      return (0, UA.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, UA.jsx)("h3", {
            children: Ne(Rt, ht)
          }), bt.length > 0 && (0, UA.jsx)(Ak, {
            done: Gt,
            total: bt.length,
            t: Rt
          }), At && pt.core && (0, UA.jsx)(we, {
            core: pt.core,
            t: Rt
          })]
        }), (0, UA.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Lt && At && (0, UA.jsx)(Lk, {
            view: pt,
            t: Rt
          }), bt.map(((tt, ht) => ht === kt ? (0, UA.jsx)(Lk, {
            view: pt,
            t: Rt
          }, pk(tt)) : (0, UA.jsx)(Rk, {
            quest: tt,
            upcoming: !tt[3],
            t: Rt
          }, pk(tt))))]
        }), At && pt.side && (0, UA.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, UA.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Rt(`${ue}questSide`)
          }), (0, UA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: tk(Rt, pt.side.name)
          }), (0, UA.jsx)(hk, {
            goal: pt.side.goal,
            t: Rt
          }), (0, UA.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, UA.jsx)(He, {
              row: pt.side.row,
              view: pt,
              t: Rt
            })
          })]
        }), Ut.length > 0 && (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Rt(`${ue}questBookSidesDone`)
          }), (0, UA.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Ut.map((tt => (0, UA.jsx)(Rk, {
              quest: tt,
              upcoming: !1,
              t: Rt
            }, pk(tt))))
          })]
        })]
      })
    }

    function Uk(tt) {
      var pt, ht, At;
      let {
        store: bt,
        tutorial: Ut,
        close: Gt
      } = tt;
      const {
        t: et
      } = (0, OR.A)(), mt = (0, Xe.i)(YR, bt.get()), Tt = null !== (pt = mt.tier) && void 0 !== pt ? pt : 1, [Ot, rt] = (0, Lt.useState)(null), it = (null === Ot || void 0 === Ot ? void 0 : Ot.at) === Tt ? Ot.tier : Tt, qt = (0, Lt.useRef)(null), ot = null !== mt.chapters;
      (0, Lt.useEffect)((() => {
        var tt;
        qt.current && (qt.current.scrollTop = 0);
        const pt = null === (tt = qt.current) || void 0 === tt ? void 0 : tt.querySelector(".Baf2BookQuest.Current");
        if (qt.current && pt) {
          const tt = pt.getBoundingClientRect().bottom - qt.current.getBoundingClientRect().bottom;
          tt > 0 && (qt.current.scrollTop += Math.min(tt, pt.getBoundingClientRect().top - qt.current.getBoundingClientRect().top))
        }
      }), [it, ot]);
      const It = null === (ht = mt.chapters) || void 0 === ht ? void 0 : ht.find((tt => {
        let [pt] = tt;
        return pt === it
      }));
      return (0, UA.jsx)(Lb.b, {
        close: Gt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Pe,
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: et(`${ue}questBookTitle`)
            }), (0, UA.jsx)(Rb.m, {
              className: "Baf2BookTutorialButton",
              disabled: !mt.tutorialKnown,
              ariaLabel: et(Ee[mt.tutorial]),
              title: et(Ee[mt.tutorial]),
              onClick: () => {
                Ut.next()
              },
              children: (0, UA.jsx)(rR.e, {
                name: ae[mt.tutorial]
              })
            }), (0, UA.jsx)(Rb.k, {
              onClick: Gt
            })]
          }), (0, UA.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": et(`${ue}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Rt.slice(0, kt()).map(((tt, pt) => {
              const ht = pt + 1,
                {
                  kind: Lt,
                  short: Rt
                } = Kt(ht),
                At = ft(ht, Tt),
                bt = At ? et(`${ue}coreAtomicHidden`) : Ne(et, ht);
              return (0, UA.jsx)("li", {
                children: (0, UA.jsx)("button", {
                  type: "button",
                  className: eR()({
                    Stage: "tier" !== Lt,
                    Atomic: "atomic" === Lt,
                    Current: ht === Tt,
                    Selected: ht === it
                  }),
                  disabled: ht > Tt,
                  "aria-pressed": ht === it,
                  "aria-label": bt,
                  title: At ? void 0 : bt,
                  onClick: () => {
                    rt({
                      tier: ht,
                      at: Tt
                    })
                  },
                  children: At ? "?" : Rt
                })
              }, tt.nameKey)
            }))
          }), (0, UA.jsxs)("div", {
            ref: qt,
            className: "Baf2BookBody",
            children: [jR(mt) && it === Tt && (0, UA.jsx)("p", {
              className: "Baf2BookEmpty",
              children: et(`${ue}questBookAllDone`)
            }), (0, UA.jsx)(bk, {
              view: mt,
              tier: it,
              quests: null !== (At = null === It || void 0 === It ? void 0 : It[1]) && void 0 !== At ? At : null,
              t: et
            })]
          })]
        })
      })
    }
    const Gk = "buildAFactory2Game:";

    function ek(tt) {
      let {
        tiers: pt,
        from: ht,
        tier: Lt,
        shown: Rt,
        BO: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Ut = pt.map(((tt, pt) => {
        const Ut = ht + pt,
          {
            kind: Gt,
            short: et
          } = Kt(Ut),
          kt = ft(Ut, Lt);
        return (0, UA.jsx)("li", {
          children: (0, UA.jsx)("button", {
            type: "button",
            className: eR()({
              Stage: "tier" !== Gt,
              Silhouette: kt,
              Reached: Ut <= Lt,
              Current: Ut === Lt,
              Next: Ut === Lt + 1,
              Selected: Ut === Rt
            }),
            disabled: kt,
            "aria-pressed": Ut === Rt,
            "aria-label": kt ? bt(`${Gk}coreAtomicHidden`) : void 0,
            title: kt ? void 0 : bt(`${Gk}${tt.nameKey}`),
            onClick: () => {
              At(Ut)
            },
            children: kt ? "?" : et
          })
        }, tt.nameKey)
      }));
      return (0, UA.jsx)(UA.Fragment, {
        children: Ut
      })
    }

    function kk(tt) {
      let {
        id: pt,
        label: ht,
        tiers: Lt,
        from: Rt,
        ...At
      } = tt;
      return (0, UA.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, UA.jsx)("span", {
          id: pt,
          className: "Baf2CoreLadderLabel",
          children: ht
        }), (0, UA.jsx)("ol", {
          "aria-labelledby": pt,
          children: (0, UA.jsx)(ek, {
            ...At,
            tiers: Lt,
            from: Rt
          })
        })]
      })
    }

    function mk(tt) {
      const {
        t: pt
      } = (0, OR.A)(), ht = Rt.findIndex((tt => void 0 !== tt.stage)), Lt = Rt.findIndex((tt => void 0 !== tt.reactorTier)), At = ht < 0 ? Rt : Rt.slice(0, ht), bt = ht < 0 ? [] : Rt.slice(ht, Lt < 0 ? void 0 : Lt), Gt = Lt < 0 || !Ut() ? [] : Rt.slice(Lt);
      return (0, UA.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, UA.jsx)(kk, {
          ...tt,
          id: "baf2CoreTiersLabel",
          label: pt(`${Gk}coreTiersLabel`),
          tiers: At,
          from: 1
        }), bt.length > 0 && (0, UA.jsx)(kk, {
          ...tt,
          id: "baf2CoreStagesLabel",
          label: pt(`${Gk}coreStagesLabel`),
          tiers: bt,
          from: ht + 1
        }), Gt.length > 0 && (0, UA.jsx)(kk, {
          ...tt,
          id: "baf2CoreAtomicLabel",
          label: pt(`${Gk}coreAtomicLabel`),
          tiers: Gt,
          from: Lt + 1
        })]
      })
    }
    const Tk = "buildAFactory2Game:";

    function Ok(tt) {
      let {
        item: pt,
        itemNames: ht,
        children: Lt
      } = tt;
      return (0, UA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, UA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, UA.jsx)(KR.c, {
          text: ht[pt]
        }), Lt]
      })
    }

    function rk(tt) {
      const pt = new Map;
      for (const {
          block: Lt
        }
        of tt.newDeposits) {
        var ht;
        pt.set(Lt, (null !== (ht = pt.get(Lt)) && void 0 !== ht ? ht : 0) + 1)
      }
      return [...pt]
    }

    function fk(tt) {
      let {
        value: pt,
        label: ht,
        more: Lt
      } = tt;
      return (0, UA.jsxs)("li", {
        children: [(0, UA.jsx)("strong", {
          children: pt
        }), (0, UA.jsx)("span", {
          children: ht
        }), Lt > 0 && (0, UA.jsxs)("em", {
          children: ["+", Lt]
        })]
      })
    }

    function Kk(tt) {
      let {
        items: pt,
        itemNames: ht
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), [At, bt] = (0, Lt.useState)(null), Ut = null !== At && pt.includes(At) ? At : null;
      return (0, UA.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, UA.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Rt(`${Tk}coreRewardUnlocks`)
        }), (0, UA.jsx)("ul", {
          children: pt.map((tt => (0, UA.jsx)("li", {
            children: (0, UA.jsx)("button", {
              type: "button",
              className: eR()("Baf2PanelIcon", {
                Picked: tt === Ut
              }),
              title: (0, yR.f)(Rt, tt),
              "aria-label": (0, yR.f)(Rt, tt),
              "aria-pressed": tt === Ut,
              onClick: () => {
                bt(tt === Ut ? null : tt)
              },
              children: (0, UA.jsx)(fR.e, {
                itemName: tt,
                amount: 0
              })
            })
          }, tt)))
        }), (0, UA.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Ut && (0, UA.jsxs)(UA.Fragment, {
            children: [(0, UA.jsx)(KR.c, {
              text: ht[Ut]
            }), " \xb7 ", (0, UA.jsx)(KR.c, {
              text: ht[Ct(Ut)]
            })]
          }), null === Ut && Rt(`${Tk}coreRecipeTap`)]
        })]
      })
    }

    function ik(tt) {
      var pt, ht;
      let {
        def: Lt,
        tier: Rt,
        itemNames: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Ut = Rt > 1 ? it(Rt - 1) : void 0, Gt = Math.round(2 * Lt.islandRadius), et = Ut ? Math.round(2 * Ut.islandRadius) : Gt, kt = Rt >= 3 ? OL(Rt) : null;
      return (0, UA.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, UA.jsxs)("ul", {
          className: eR()("Baf2CoreStats", {
            Four: null !== kt
          }),
          children: [(0, UA.jsx)(fk, {
            value: `${Gt}\xd7${Gt}`,
            label: bt(`${Tk}coreStatIsland`),
            more: Gt - et
          }), (0, UA.jsx)(fk, {
            value: String(Lt.machineAllowance),
            label: bt(`${Tk}coreStatMachines`),
            more: Lt.machineAllowance - (null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.machineAllowance) && void 0 !== pt ? pt : Lt.machineAllowance)
          }), (0, UA.jsx)(fk, {
            value: String(Lt.beltAllowance),
            label: bt(`${Tk}coreStatBelts`),
            more: Lt.beltAllowance - (null !== (ht = null === Ut || void 0 === Ut ? void 0 : Ut.beltAllowance) && void 0 !== ht ? ht : Lt.beltAllowance)
          }), null !== kt && (0, UA.jsx)(fk, {
            value: String(kt),
            label: bt(`${Tk}coreStatStorage`),
            more: kt - (Ut ? OL(Rt - 1) : kt)
          })]
        }), Lt.reward && (0, UA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, UA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bt(`${Tk}coreRewardItem`)
          }), (0, UA.jsx)(Ok, {
            item: Lt.reward,
            itemNames: At
          })]
        }), Lt.newDeposits.length > 0 && (0, UA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, UA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: bt(Lt.newDeposits.length > 1 ? `${Tk}coreRewardDeposits` : `${Tk}coreRewardDeposit`)
          }), rk(Lt).map((tt => {
            let [pt, ht] = tt;
            return (0, UA.jsx)(Ok, {
              item: pt,
              itemNames: At,
              children: ht > 1 && ` \xd7${ht}`
            }, pt)
          }))]
        }), Lt.unlocks.length > 0 && (0, UA.jsx)(Kk, {
          items: Lt.unlocks,
          itemNames: At
        }), (0, UA.jsx)(qk, {
          tier: Rt
        })]
      })
    }

    function qk(tt) {
      let {
        tier: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), Lt = hR[pt];
      if (!Lt) return null;
      const Rt = pR(pt, 0, 0).barrierMax !== pR(pt - 1, 0, 0).barrierMax;
      return (0, UA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, UA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: Rt ? zL.Chestplate : cL,
            amount: 0
          })
        }), ht(`${Tk}gearPerkLine`, {
          perk: ht(`${Tk}${Lt}`)
        })]
      })
    }

    function Ik(tt, pt) {
      return null === tt ? pt : tt.value
    }

    function Qk(tt, pt, ht, Lt) {
      return null === tt || ht - tt.atMs >= Lt ? null : Object.is(tt.value, pt) ? tt.armed ? null : tt : tt.armed ? tt : {
        ...tt,
        armed: !0
      }
    }

    function Yk(tt, pt) {
      const ht = pt.filter((pt => {
        var ht;
        return !1 !== (null === (ht = tt.get(pt)) || void 0 === ht ? void 0 : ht.value)
      }));
      for (const [Lt, Rt] of tt) Rt.value && !pt.includes(Lt) && ht.push(Lt);
      return ht
    }

    function Bk(tt, pt) {
      const [ht, Rt] = (0, Lt.useState)((() => new Map)), At = () => {
        Rt((pt => function(tt, pt, ht, Lt) {
          var Rt;
          let At = null;
          for (const [bt, Ut] of tt) {
            const Rt = Qk(Ut, pt(bt), ht, Lt);
            Rt !== Ut && (At ??= new Map(tt), null === Rt ? At.delete(bt) : At.set(bt, Rt))
          }
          return null !== (Rt = At) && void 0 !== Rt ? Rt : tt
        }(pt, tt, Date.now(), QR.b)))
      };
      (0, Lt.useEffect)((() => {
        At()
      }), [pt]), (0, Lt.useEffect)((() => {
        if (0 === ht.size) return;
        const tt = Math.min(...[...ht.values()].map((tt => tt.atMs))),
          pt = setTimeout(At, Math.max(0, tt + QR.b - Date.now()) + 1);
        return () => {
          clearTimeout(pt)
        }
      }), [ht, pt]);
      return [ht, (pt, ht) => {
        Rt((Lt => {
          const Rt = new Map(Lt);
          return Rt.set(pt, function(tt, pt, ht) {
            return {
              value: tt,
              atMs: ht,
              armed: !Object.is(tt, pt)
            }
          }(ht, tt(pt), Date.now())), Rt
        }))
      }]
    }
    const Dk = "buildAFactory2Game:";

    function Mk(tt) {
      let {
        message: pt,
        itemNames: ht
      } = tt;
      const Rt = Kb(),
        {
          t: At
        } = (0, OR.A)(),
        [bt, Ut] = (0, Lt.useState)(!1),
        [Gt, et] = function(tt) {
          const [pt, ht] = Bk((pt => tt.includes(pt)), tt);
          return [Yk(pt, tt), ht]
        }(pt.baf2CoreBankPaused),
        kt = new Set(Gt),
        mt = [...pt.baf2CoreBanked];
      for (const Lt of kt) mt.some((tt => {
        let [pt] = tt;
        return pt === Lt
      })) || mt.push([Lt, 0]);
      return 0 === mt.length ? null : (0, UA.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, UA.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": bt,
          onClick: () => {
            Ut(!bt)
          },
          children: [(0, UA.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: At(`${Dk}coreBankedLater`)
          }), (0, UA.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: mt.map((tt => {
              let [pt, ht] = tt;
              const Lt = kt.has(pt);
              return (0, UA.jsxs)("span", {
                className: eR()({
                  Paused: Lt
                }),
                title: Lt ? At(`${Dk}coreBankPausedTag`) : void 0,
                children: [(0, UA.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, UA.jsx)(fR.e, {
                    itemName: pt,
                    amount: 0
                  })
                }), ht, Lt && (0, UA.jsx)(rR.e, {
                  name: "pause"
                })]
              }, pt)
            }))
          }), (0, UA.jsx)(rR.e, {
            name: bt ? "angle-up" : "angle-down"
          })]
        }), bt && (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)("ul", {
            children: mt.map((tt => {
              let [pt, Lt] = tt;
              const bt = kt.has(pt);
              return (0, UA.jsxs)("li", {
                children: [(0, UA.jsxs)(Ok, {
                  item: pt,
                  itemNames: ht,
                  children: [(0, UA.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Lt
                  }), bt && (0, UA.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: At(`${Dk}coreBankPausedTag`)
                  })]
                }), (0, UA.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, UA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Lt,
                    onClick: () => {
                      Rt.send(ot, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: pt,
                        baf2CoreAmount: Lt
                      })
                    },
                    children: At(`${Dk}coreTake`)
                  }), (0, UA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Rt.send(ot, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: pt
                      }), et(pt, !bt)
                    },
                    children: At(bt ? `${Dk}coreBankResume` : `${Dk}coreBankStop`)
                  })]
                })]
              }, pt)
            }))
          }), (0, UA.jsx)("p", {
            className: "Baf2CoreHint",
            children: At(`${Dk}coreBankNote`)
          })]
        })]
      })
    }
    const Ck = "buildAFactory2Game:";

    function jk(tt) {
      const pt = Math.max(0, Math.floor(tt));
      return `${Math.floor(pt/60)}:${String(pt%60).padStart(2,"0")}`
    }

    function lk(tt) {
      let {
        item: pt
      } = tt;
      return (0, UA.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, UA.jsx)(fR.e, {
          itemName: pt,
          amount: 0
        })
      })
    }

    function Xk() {
      return (0, UA.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, UA.jsx)(rR.e, {
          name: "bolt"
        })
      })
    }

    function sk(tt) {
      let {
        charge: pt,
        hint: ht,
        itemNames: Lt
      } = tt;
      const Rt = Kb(),
        {
          t: At
        } = (0, OR.A)(),
        [bt, Ut, Gt, et, kt, mt, Tt] = pt,
        [Ot, rt] = function(tt) {
          var pt;
          const [ht, Lt] = Bk((() => tt), tt);
          return [Ik(null !== (pt = ht.get("")) && void 0 !== pt ? pt : null, tt), tt => {
            Lt("", tt)
          }]
        }(Tt),
        ft = Ot === Tt ? mt : !Ot,
        Kt = et >= kt,
        it = bt.find((tt => {
          let [, pt, ht] = tt;
          return ht < .9 * pt
        }));
      let qt = `${Ck}coreChargeWaiting`,
        It = {};
      return Kt ? qt = `${Ck}coreChargeDone` : Ot ? qt = `${Ck}coreChargeStopped` : ft && ht ? (qt = `${Ck}${ht[0]}`, It = {
        item: (0, yR.f)(At, ht[1])
      }) : ft && it ? (qt = `${Ck}coreChargeShort`, It = {
        item: (0, yR.f)(At, it[0])
      }) : ft && Ut > 0 && !Gt ? qt = `${Ck}coreChargePower` : ft && (qt = `${Ck}coreChargeRunning`), (0, UA.jsxs)("div", {
        className: eR()("Baf2CoreCharge", {
          Waiting: !ft && !Kt,
          Done: Kt
        }),
        children: [(0, UA.jsxs)("h4", {
          children: [At(`${Ck}coreChargeTitle`), (0, UA.jsx)("span", {
            children: At(`${Ck}coreChargeProgress`, {
              done: jk(et),
              need: jk(kt)
            })
          })]
        }), (0, UA.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, UA.jsx)("div", {
            style: {
              width: 100 * Math.min(et, kt) / kt + "%"
            }
          })
        }), (0, UA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [bt.map((tt => {
            var pt;
            let [ht, Rt, bt] = tt;
            const Ut = bt >= .9 * Rt;
            return (0, UA.jsxs)("li", {
              className: eR()({
                Done: Ut,
                Short: ft && !Ut
              }),
              children: [(0, UA.jsx)(lk, {
                item: ht
              }), (0, UA.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, UA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, UA.jsx)(KR.c, {
                    text: null !== (pt = Lt[ht]) && void 0 !== pt ? pt : ht
                  }), (0, UA.jsx)("span", {
                    children: At(`${Ck}coreChargeItem`, {
                      now: String(bt),
                      need: String(Rt)
                    })
                  })]
                }), (0, UA.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, UA.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*bt/Rt)}%`
                    }
                  })
                })]
              })]
            }, ht)
          })), Ut > 0 && (0, UA.jsxs)("li", {
            className: eR()("Baf2CoreChargePower", {
              Short: ft && !Gt
            }),
            children: [(0, UA.jsx)(Xk, {}), (0, UA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, UA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, UA.jsx)("span", {
                  children: At(`${Ck}coreChargePowerRow`, {
                    power: Ap(Ut)
                  })
                })
              })
            })]
          })]
        }), (0, UA.jsx)("p", {
          className: "Baf2CoreHint",
          children: At(qt, It)
        }), !Kt && (ft || Ot) && (0, UA.jsx)("button", {
          type: "button",
          className: eR()("Baf2CoreChargeToggle", {
            Stopped: Ot
          }),
          onClick: () => {
            Rt.send(ot, {
              baf2CoreAction: "chargePause"
            }), rt(!Ot)
          },
          children: At(Ot ? `${Ck}coreChargeRestart` : `${Ck}coreChargeStop`)
        })]
      })
    }

    function dk(tt) {
      let {
        charge: pt,
        reached: ht,
        itemNames: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)();
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2CoreCharge", {
          Done: ht
        }),
        children: [(0, UA.jsxs)("h4", {
          children: [Rt(`${Ck}coreChargeTitle`), (0, UA.jsx)("span", {
            children: Rt(`${Ck}coreChargeSpecTime`, {
              time: jk(pt.seconds)
            })
          })]
        }), (0, UA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [pt.items.map((tt => {
            var pt;
            let {
              item: At,
              amount: bt
            } = tt;
            return (0, UA.jsxs)("li", {
              className: eR()({
                Done: ht
              }),
              children: [(0, UA.jsx)(lk, {
                item: At
              }), (0, UA.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, UA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, UA.jsx)(KR.c, {
                    text: null !== (pt = Lt[At]) && void 0 !== pt ? pt : At
                  }), (0, UA.jsx)("span", {
                    children: Rt(`${Ck}coreChargeSpecItem`, {
                      need: String(bt)
                    })
                  })]
                })
              })]
            }, At)
          })), pt.powerPerS > 0 && (0, UA.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, UA.jsx)(Xk, {}), (0, UA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, UA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, UA.jsx)("span", {
                  children: Rt(`${Ck}coreChargePowerRow`, {
                    power: Ap(pt.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Wk = "buildAFactory2Game:";

    function uk(tt) {
      let {
        def: pt,
        reached: ht,
        banked: Lt,
        itemNames: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)();
      return (0, UA.jsx)("ul", {
        className: "Baf2CoreCost",
        children: pt.cost.map((tt => {
          let {
            item: pt,
            amount: bt
          } = tt;
          const Ut = ht ? 0 : Lt(pt);
          return (0, UA.jsx)("li", {
            children: (0, UA.jsx)(Ok, {
              item: pt,
              itemNames: Rt,
              children: (0, UA.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Ut > 0 ? At(`${Wk}coreBankedFor`, {
                  amount: String(Ut),
                  total: String(bt)
                }) : `\xd7${bt}`
              })
            })
          }, pt)
        }))
      })
    }

    function Pk(tt, pt) {
      if (pt >= kt()) return tt(`${Wk}coreMaxTier`);
      const ht = et[pt + 1];
      return ht && !ht.startsWith("upgradeCore") ? tt(`${Wk}coreGateQuest`, {
        quest: tt(`${Wk}quest_${ht}`)
      }) : tt(`${Wk}coreGateClosed`)
    }

    function gk() {
      const {
        t: tt
      } = (0, OR.A)(), pt = Kb(), ht = (0, Lt.useRef)(null), Rt = (0, Lt.useRef)(Date.now());
      return Ie(!0, ht), (0, UA.jsx)("div", {
        ref: ht,
        className: "Baf2CoreGrow",
        children: (0, UA.jsx)(Rb.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Rt.current >= 600 && pt.send(ot, {
              baf2CoreAction: "submit"
            })
          },
          children: tt(`${Wk}coreGrow`)
        })
      })
    }

    function Fk(tt) {
      let {
        message: pt,
        itemNames: ht,
        next: Lt
      } = tt;
      const Rt = Kb(),
        {
          t: At
        } = (0, OR.A)(),
        bt = pt.baf2CoreTier,
        Ut = pt.baf2CoreReady,
        Gt = pt.baf2CoreNeeds.filter((tt => {
          let [, pt, ht, Lt] = tt;
          return Lt > 0 && pt < ht
        })),
        et = pt.baf2CoreNeeds.every((tt => {
          let [, pt, ht] = tt;
          return pt >= ht
        })),
        kt = pt.baf2CoreKeep;
      return (0, UA.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Ut && (0, UA.jsx)(gk, {}), (0, UA.jsx)("h3", {
            children: At(`${Wk}coreBring`)
          }), (0, UA.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: pt.baf2CoreNeeds.map((tt => {
              let [pt, Lt, bt, Ut] = tt;
              return (0, UA.jsxs)("li", {
                className: eR()({
                  Done: Lt >= bt
                }),
                children: [(0, UA.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, UA.jsx)(fR.e, {
                    itemName: pt,
                    amount: 0
                  })
                }), (0, UA.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, UA.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, UA.jsx)(KR.c, {
                      text: ht[pt]
                    }), (0, UA.jsxs)("span", {
                      children: [Lt, "/", bt]
                    })]
                  }), (0, UA.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, UA.jsx)("div", {
                      style: {
                        width: 100 * Lt / bt + "%"
                      }
                    }), Ut > 0 && (0, UA.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Ut / bt + "%"
                      }
                    })]
                  })]
                }), Ut > 0 && Lt < bt && (0, UA.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Rt.send(ot, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: pt
                    })
                  },
                  children: At(`${Wk}coreDeposit`, {
                    amount: String(Ut)
                  })
                })]
              }, pt)
            }))
          }), pt.baf2CoreCharge && (0, UA.jsx)(sk, {
            charge: pt.baf2CoreCharge,
            hint: pt.baf2CoreChargeHint,
            itemNames: ht
          }), !Ut && Gt.length > 1 && (0, UA.jsx)(Rb.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Rt.send(ot, {
                baf2CoreAction: "submit"
              })
            },
            children: At(`${Wk}coreHandOver`)
          }), !Ut && void 0 !== kt && (0, UA.jsx)("p", {
            className: "Baf2CoreHint",
            children: At(`${Wk}coreKeepRest`, {
              item: (0, yR.f)(At, kt)
            })
          }), !Ut && !et && 0 === Gt.length && void 0 === kt && (0, UA.jsx)("p", {
            className: "Baf2CoreHint",
            children: At(`${Wk}coreNothingHeld`)
          }), (0, UA.jsx)(Mk, {
            message: pt,
            itemNames: ht
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UA.jsx)("h3", {
            children: At(`${Wk}coreRewards`)
          }), (0, UA.jsx)(ik, {
            def: Lt,
            tier: bt + 1,
            itemNames: ht
          })]
        })]
      })
    }

    function nk(tt) {
      let {
        message: pt,
        itemNames: ht,
        shown: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), At = pt.baf2CoreTier, bt = it(Lt), Ut = Lt <= At, Gt = new Map(pt.baf2CoreBanked), et = !qt(At, It(pt)) && Lt === At;
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2CoreBody", {
          Locked: !Ut
        }),
        children: [(0, UA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UA.jsx)("h3", {
            children: Rt(Ut ? `${Wk}coreItTook` : `${Wk}coreItNeeds`)
          }), 0 === bt.cost.length && (0, UA.jsx)("p", {
            className: "Baf2CoreHint",
            children: Rt(`${Wk}coreTierStart`)
          }), bt.cost.length > 0 && (0, UA.jsx)(uk, {
            def: bt,
            reached: Ut,
            banked: tt => {
              var pt;
              return function(tt, pt, ht, Lt) {
                let Rt = tt;
                for (let bt = pt + 2; bt <= ht; bt++) {
                  var At;
                  const tt = it(bt).cost.find((tt => tt.item === Lt)),
                    pt = Math.min(Rt, null !== (At = null === tt || void 0 === tt ? void 0 : tt.amount) && void 0 !== At ? At : 0);
                  if (bt === ht) return pt;
                  Rt -= pt
                }
                return 0
              }(null !== (pt = Gt.get(tt)) && void 0 !== pt ? pt : 0, At, Lt, tt)
            },
            itemNames: ht
          }), bt.charge && (0, UA.jsx)(dk, {
            charge: bt.charge,
            reached: Ut,
            itemNames: ht
          }), et && (0, UA.jsxs)(UA.Fragment, {
            children: [(0, UA.jsx)("p", {
              className: "Baf2CoreHint",
              children: Pk(Rt, At)
            }), (0, UA.jsx)(Mk, {
              message: pt,
              itemNames: ht
            })]
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, UA.jsx)("h3", {
            children: Rt(Ut ? `${Wk}coreGave` : `${Wk}coreLockedRewards`)
          }), (0, UA.jsx)(ik, {
            def: bt,
            tier: Lt,
            itemNames: ht
          })]
        })]
      })
    }

    function vk(tt, pt) {
      const {
        key: ht,
        params: Lt
      } = Ot(pt - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return tt(`${Wk}${ht}`, Lt)
    }
    const Zk = "buildAFactory2Game:",
      yk = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Nk = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function wk(tt) {
      let {
        view: pt,
        close: ht,
        askIslands: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), [bt, Ut] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => {
        if (!bt) return;
        const tt = window.setTimeout((() => {
          Ut(!1)
        }), QR.b);
        return () => {
          window.clearTimeout(tt)
        }
      }), [bt]);
      const {
        message: Gt,
        itemNames: et
      } = pt, kt = Gt.baf2CoreTier, mt = it(kt), Tt = qt(kt, It(Gt)), [ft, Kt] = Gt.baf2CoreMachines, [ot, Qt] = Gt.baf2CoreBelts, Yt = Gt.baf2CoreStorage, Bt = Gt.baf2CoreReady, [Dt, Mt] = (0, Lt.useState)(null), Ct = (null === Dt || void 0 === Dt ? void 0 : Dt.at) === kt && Dt.ready === Bt ? Dt.tier : Tt ? kt + 1 : kt;
      let jt = "coreTierLocked";
      Ct <= kt ? jt = "coreTierReached" : Ct === kt + 1 && (jt = "coreTierNext");
      const lt = At(`${Zk}${it(Ct).nameKey}`),
        Xt = Ct === kt + 1 ? Tt : null,
        st = Ot(Ct, {
          tier: jt,
          stage: yk[jt],
          atomic: Nk[jt]
        }),
        dt = At(`${Zk}${st.key}`, {
          ...st.params,
          name: lt
        }),
        Wt = Ot(kt, rt),
        ut = At(`${Zk}${Wt.key}`, {
          ...Wt.params,
          name: At(`${Zk}${mt.nameKey}`)
        });
      return (0, UA.jsx)(Lb.b, {
        close: ht,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2CoreTitle",
                children: At(`${Zk}coreTitle`)
              }), void 0 !== Gt.baf2CoreIslandName && (0, UA.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Gt.baf2CoreIslandName
              }), (0, UA.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, UA.jsx)("span", {
                  children: ut
                }), (0, UA.jsx)("span", {
                  className: eR()({
                    Full: ft >= Kt
                  }),
                  children: At(`${Zk}coreMachineCount`, {
                    amount: String(ft),
                    total: String(Kt)
                  })
                }), (0, UA.jsx)("span", {
                  className: eR()({
                    Full: ot >= Qt
                  }),
                  children: At(`${Zk}coreBeltCount`, {
                    amount: String(ot),
                    total: String(Qt)
                  })
                }), void 0 !== Yt && (0, UA.jsx)("span", {
                  className: eR()({
                    Full: Yt[0] >= Yt[1]
                  }),
                  children: At(`${Zk}coreStorageCount`, {
                    amount: String(Yt[0]),
                    total: String(Yt[1])
                  })
                })]
              })]
            }), (0, UA.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Gt.baf2CoreIslands && (0, UA.jsx)(Rb.e, {
                className: "Baf2CoreIslandsButton",
                disabled: bt,
                onClick: () => {
                  Ut(!0), Rt()
                },
                children: At(`${Zk}islandsOpenButton`)
              }), (0, UA.jsx)(Rb.k, {
                onClick: ht
              })]
            })]
          }), (0, UA.jsx)(mk, {
            tier: kt,
            shown: Ct,
            BO: tt => {
              Mt({
                tier: tt,
                at: kt,
                ready: Bt
              })
            }
          }), (0, UA.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [dt, Ct > kt + 1 && (0, UA.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: vk(At, Ct)
            })]
          }), 6 === Ct && Ct > kt && (0, UA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: At(`${Zk}coreStagesNote`)
          }), 11 === Ct && Ct > kt && (0, UA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: At(`${Zk}coreAtomicNote`)
          }), Xt && (0, UA.jsx)(Fk, {
            message: Gt,
            itemNames: et,
            next: Xt
          }), !Xt && (0, UA.jsx)(nk, {
            message: Gt,
            itemNames: et,
            shown: Ct
          })]
        })
      })
    }
    const xk = {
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
    const Hk = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: HR,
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

    function Vk(tt) {
      return tt.baf2DropCometOreOnly ? "dropCometOre" : tt.baf2DropCometIsotope ? "seed" === tt.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function ck(tt) {
      let {
        message: pt,
        quests: ht,
        close: Rt,
        leave: At
      } = tt;
      const bt = Kb(),
        {
          t: Ut
        } = (0, OR.A)(),
        Gt = (0, Xe.i)(YR, ht.get()),
        et = function(tt) {
          var pt;
          if (!Xt(tt.tutorial)) return null;
          const ht = tt.rows.find((tt => tt.current)),
            Lt = ht ? xk[ht.key] : void 0;
          return null !== (pt = null !== Lt && void 0 !== Lt ? Lt : tt.side ? xk[tt.side.row.key] : void 0) && void 0 !== pt ? pt : null
        }(Gt),
        kt = null === Gt.tier || zR(Gt.tier),
        mt = kt ? Hk : Hk.filter((tt => {
          let {
            item: pt
          } = tt;
          return pt !== HR
        })),
        [Tt, Ot] = (0, Lt.useState)(null),
        rt = null !== Tt && void 0 !== Tt ? Tt : !pt.baf2DropFoundSalvage && kt,
        ft = pt.baf2DropRuinDistance,
        Kt = pt.baf2DropComet,
        it = pt.baf2DropOldWorks,
        qt = pt.baf2DropGrove,
        ot = function(tt) {
          return 2 + Number(void 0 !== tt.baf2DropComet) + Number(!!tt.baf2DropOwedComet || void 0 !== tt.baf2DropOwedWaitMinutes) + Number(void 0 !== tt.baf2DropDigDistance) + Number(void 0 !== tt.baf2DropOldWorks) + Number(void 0 !== tt.baf2DropGrove)
        }(pt),
        It = tt => {
          bt.send("baf2Drop", {
            baf2DropTo: tt
          }), At()
        };
      let Qt = Ut("buildAFactory2Game:dropRuinNone");
      if (null !== ft) {
        let tt = pt.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        pt.baf2DropRuinOldWorks && (tt = "dropRuinOldWorks");
        const ht = void 0 === pt.baf2DropRuinCluster ? Ut("buildAFactory2Game:dropRuinOpen") : Ut("buildAFactory2Game:dropRuinCluster", {
          count: String(pt.baf2DropRuinCluster)
        });
        Qt = `${Ut(`buildAFactory2Game:${tt}`,{LO:String(ft)})} ${ht}`
      }
      let Yt = Ut("buildAFactory2Game:dropBelowDescription");
      void 0 !== pt.baf2DropBelowLook && (Yt = Ut("buildAFactory2Game:dropBelowLook", {
        look: Ut(pt.baf2DropBelowLook)
      }));
      const Bt = "buildAFactory2Game:wildsRegion_survivorGrove" === pt.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Dt = AA(Ut, 60 * function(tt) {
          const [pt, ht] = (0, Lt.useState)((() => Date.now())), [Rt, At] = (0, Lt.useState)(pt);
          return (0, Lt.useEffect)((() => {
            const tt = Date.now();
            ht(tt), At(tt)
          }), [tt]), (0, Lt.useEffect)((() => {
            const tt = window.setInterval((() => {
              At(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(tt)
            }
          }), []), Math.max(1, tt.baf2DropRenewMinutes - Math.floor((Rt - pt) / 6e4))
        }(pt)),
        Mt = function(tt, pt, ht) {
          return "ruin" === tt && !ht || "owed" === tt && !pt.baf2DropOwedComet ? null : tt
        }(et, pt, null !== ft),
        Ct = function(tt) {
          for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
          return eR()("Baf2DropTile", ...ht, {
            Wanted: Mt === tt
          })
        };
      return (0, UA.jsx)(Lb.b, {
        close: Rt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, UA.jsxs)("section", {
          className: eR()("Baf2Panel Baf2DropMap", {
            Many: ot >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Ut("buildAFactory2Game:dropMapTitle")
              }), (0, UA.jsx)("p", {
                children: Ut("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, UA.jsx)(Rb.k, {
              onClick: Rt
            })]
          }), (0, UA.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Kt && (0, UA.jsxs)(Rb.z, {
              className: Ct("comet", "Baf2DropComet"),
              onClick: () => {
                It("comet")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropComet")
              }), (0, UA.jsx)("span", {
                children: Ut(`buildAFactory2Game:${Vk(pt)}`, {
                  LO: String(Kt)
                })
              })]
            }), pt.baf2DropOwedComet && (0, UA.jsxs)(Rb.z, {
              className: Ct("owed", "Baf2DropComet"),
              onClick: () => {
                It("owed")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropOwedComet")
              }), (0, UA.jsx)("span", {
                children: pt.baf2DropOwedIsotope ? Ut("buildAFactory2Game:dropOwedIsotopeDescription") : Ut("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== pt.baf2DropOwedWaitMinutes && (0, UA.jsxs)(Rb.z, {
              className: Ct("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropOwedComet")
              }), (0, UA.jsx)("span", {
                children: Ut("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(pt.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, UA.jsxs)(Rb.e, {
              className: Ct("below"),
              onClick: () => {
                It("below")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropBelow")
              }), (0, UA.jsx)("span", {
                children: Yt
              })]
            }), void 0 !== pt.baf2DropDigDistance && (0, UA.jsxs)(Rb.q, {
              className: Ct("dig"),
              onClick: () => {
                It("dig")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropDig")
              }), (0, UA.jsx)("span", {
                children: Ut("buildAFactory2Game:dropDigDescription", {
                  LO: String(pt.baf2DropDigDistance),
                  y: RA(pt.baf2DropDigY)
                })
              })]
            }), void 0 !== qt && (0, UA.jsxs)(Rb.q, {
              className: Ct("grove", "Baf2DropGrove"),
              onClick: () => {
                It("grove")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropGrove")
              }), (0, UA.jsx)("span", {
                children: Ut(`buildAFactory2Game:${Bt}`, {
                  LO: String(qt)
                })
              })]
            }), (0, UA.jsxs)(Rb.m, {
              className: Ct("ruin"),
              disabled: null === ft,
              onClick: () => {
                It("ruin")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropRuin")
              }), (0, UA.jsx)("span", {
                children: Qt
              })]
            }), void 0 !== it && (0, UA.jsxs)(Rb.J, {
              className: Ct("works"),
              onClick: () => {
                It("works")
              },
              children: [(0, UA.jsx)("strong", {
                children: Ut("buildAFactory2Game:dropOldWorks")
              }), (0, UA.jsx)("span", {
                children: Ut("buildAFactory2Game:dropOldWorksDescription", {
                  LO: String(it)
                })
              })]
            })]
          }), (0, UA.jsx)("p", {
            className: "Baf2DropRenew",
            children: Ut("buildAFactory2Game:dropRenew", {
              time: Dt
            })
          }), (0, UA.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: rt,
            onToggle: tt => {
              tt.currentTarget.open !== rt && Ot(tt.currentTarget.open)
            },
            children: [(0, UA.jsx)("summary", {
              children: Ut("buildAFactory2Game:dropSalvageWhat")
            }), (0, UA.jsx)("p", {
              children: Ut("buildAFactory2Game:dropSalvageIntro")
            }), (0, UA.jsx)("ul", {
              children: mt.map((tt => {
                let {
                  item: pt,
                  nameKey: ht,
                  useKey: Lt,
                  params: Rt
                } = tt;
                return (0, UA.jsxs)("li", {
                  children: [(0, UA.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, UA.jsx)(fR.e, {
                      itemName: pt,
                      amount: 0
                    })
                  }), (0, UA.jsxs)("span", {
                    children: [(0, UA.jsx)("strong", {
                      children: Ut(ht)
                    }), ": ", Ut(Lt, Rt)]
                  })]
                }, pt)
              }))
            })]
          })]
        })
      })
    }
    const zk = "buildAFactory2Game:";

    function ak(tt, pt) {
      return tt.sendIslandEdit(Lp, {
        baf2CoopAction: "leave",
        baf2IslandId: pt.baf2IslandId
      })
    }

    function Ek(tt) {
      let {
        card: pt,
        canRename: ht,
        done: Rt,
        t: At
      } = tt;
      const bt = Kb(),
        [Ut, Gt] = (0, Lt.useState)(pt.baf2IslandName),
        et = aG(Ut),
        kt = "" === et || EG(et),
        mt = () => {
          !kt && ht && (et !== pt.baf2IslandName ? Rt(bt.sendIslandEdit(hp, {
            baf2IslandsAction: "rename",
            baf2IslandId: pt.baf2IslandId,
            baf2IslandName: et
          })) : Rt(null))
        },
        Tt = () => {
          Rt(null)
        };
      return (0, UA.jsxs)("div", {
        className: "Baf2IslandForm",
        ...qe(Tt),
        children: [(0, UA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [At(`${zk}islandsRenameLabel`), (0, UA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ut,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: oe,
            onChange: tt => {
              Gt(tt.target.value)
            },
            ...ie(mt, Tt)
          })]
        }), "" === et && (0, UA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: At(`${zk}islandsRenameEmpty`)
        }), EG(et) && (0, UA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: At(`${zk}islandsNameReserved`)
        }), (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, UA.jsx)(Rb.q, {
            disabled: kt || !ht,
            onClick: mt,
            children: At(`${zk}islandsRenameSave`)
          }), (0, UA.jsx)(Rb.e, {
            onClick: Tt,
            children: At(`${zk}islandsCancel`)
          })]
        })]
      })
    }

    function Sk(tt) {
      let {
        card: pt,
        canDelete: ht,
        done: Rt,
        t: At
      } = tt;
      const bt = Kb(),
        [Ut, Gt] = (0, Lt.useState)(""),
        et = function(tt, pt) {
          return aG(tt).toLowerCase() === aG(pt).toLowerCase()
        }(Ut, pt.baf2IslandName),
        kt = () => {
          et && ht && Rt(bt.sendIslandEdit(hp, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: pt.baf2IslandId
          }))
        },
        mt = () => {
          Rt(null)
        },
        Tt = Ue("name"),
        [Ot, rt = ""] = At(`${zk}islandsDeleteConfirm`, {
          name: Tt
        }).split(Tt);
      return (0, UA.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...qe(mt),
        children: [(0, UA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, UA.jsxs)("span", {
            children: [Ot, (0, UA.jsx)("strong", {
              children: pt.baf2IslandName
            }), rt]
          }), (0, UA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Ut,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: oe,
            onChange: tt => {
              Gt(tt.target.value)
            },
            ...ie(kt, mt)
          })]
        }), Oe(pt) && (0, UA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: At(`${zk}islandsDeleteLeftBack`)
        }), (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, UA.jsx)(Rb.J, {
            disabled: !et || !ht,
            onClick: kt,
            children: At(`${zk}islandsDeleteForGood`)
          }), (0, UA.jsx)(Rb.e, {
            onClick: mt,
            children: At(`${zk}islandsCancel`)
          })]
        })]
      })
    }

    function Jk(tt) {
      let {
        members: pt,
        t: ht
      } = tt;
      const Lt = pt.length;
      return (0, UA.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, UA.jsxs)("span", {
          children: [1 === Lt ? ht(`${zk}islandsPlayersOne`) : ht(`${zk}islandsPlayers`, {
            count: String(Lt)
          }), " "]
        }), pt.map(((tt, pt) => (0, UA.jsxs)("span", {
          className: eR()("Baf2IslandMember", {
            Here: tt.baf2MemberHere
          }),
          title: tt.baf2MemberHere ? ht(`${zk}islandsPlayerHere`) : void 0,
          children: [tt.baf2MemberName, pt < Lt - 1 ? ", " : ""]
        }, tt.baf2MemberKey)))]
      })
    }

    function tm(tt) {
      let {
        card: pt,
        answered: ht,
        nowMs: Rt,
        t: At
      } = tt;
      const bt = Kb(),
        [Ut, Gt] = (0, Lt.useState)(new Map),
        et = Oe(pt);
      if (!et) return null;
      return (0, UA.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, UA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: At(`${zk}islandsLeftTitle`)
        }), (0, UA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: et.left.map((tt => {
            const Lt = tt.baf2LeftKey,
              kt = fe(Ut.get(Lt), ht, Rt),
              mt = function(tt) {
                return 1 === tt ? [`${HG}islandsLeftItemsOne`] : [`${HG}islandsLeftItems`, {
                  count: String(tt)
                }]
              }(tt.baf2LeftItems);
            return (0, UA.jsx)("li", {
              className: eR()("Baf2IslandPerson", {
                Pending: kt
              }),
              children: (0, UA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, UA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2LeftName
                }), (0, UA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: At(mt[0], mt[1])
                }), et.claim && (0, UA.jsx)(Rb.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: kt,
                  onClick: () => {
                    (tt => {
                      const ht = bt.sendIslandEdit(Lp, {
                        baf2CoopAction: "claim",
                        baf2IslandId: pt.baf2IslandId,
                        baf2LeftKey: tt
                      });
                      Gt((pt => new Map(pt).set(tt, {
                        atMs: Date.now(),
                        answer: ht
                      })))
                    })(Lt)
                  },
                  children: At(`${zk}islandsClaim`)
                })]
              })
            }, Lt)
          }))
        }), et.goThere && (0, UA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: At(`${zk}islandsClaimGoThere`)
        })]
      })
    }

    function pm(tt) {
      let {
        card: pt,
        view: ht,
        blocked: Rt,
        maxIslands: At,
        answered: bt,
        nowMs: Ut,
        done: Gt,
        openSocial: et,
        t: kt
      } = tt;
      const mt = Kb(),
        [Tt, Ot] = (0, Lt.useState)(new Map),
        [rt, ft] = (0, Lt.useState)(new Map),
        [Kt, it] = (0, Lt.useState)(null),
        qt = (0, Lt.useRef)(null);
      Be(qt);
      const ot = pt.baf2IslandId,
        It = pt.baf2IslandCoop,
        Qt = null !== It && void 0 !== It && It.baf2CoopMembers.some((tt => tt.baf2MemberKey === Kt)) ? Kt : null,
        Yt = function(tt, pt) {
          const ht = tt.baf2IslandCoop;
          return ht && re(ht) || null !== pt ? void 0 : tt.baf2IslandInvitable
        }(pt, Rt),
        Bt = function(tt, pt) {
          const ht = tt.baf2IslandCoop;
          return ht && re(ht) ? {
            key: `${HG}islandsCoopFull`,
            params: {
              max: String(ht.baf2CoopMax)
            }
          } : void 0 !== tt.baf2IslandInvitable && null === pt || ht && !ht.baf2CoopManageHere ? null : "degraded" === pt || "stuck" === pt ? {
            key: `${HG}islandsInviteNotLoaded`
          } : null === pt || function(tt) {
            return "notHome" === tt || "wilds" === tt || "visiting" === tt
          }(pt) || pe(pt) ? {
            key: `${HG}islandsInviteGoThere`
          } : {
            key: `${HG}islandsInviteBusy`
          }
        }(pt, Rt),
        Dt = () => {
          var tt;
          it(null), null === (tt = qt.current) || void 0 === tt || tt.focus()
        };
      return (0, UA.jsxs)("div", {
        ref: qt,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...qe(null === Qt ? Gt : Dt),
        children: [It && (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: kt(`${zk}islandsPlayersTitle`, {
              count: String(It.baf2CoopMembers.length),
              max: String(It.baf2CoopMax)
            })
          }), (0, UA.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: It.baf2CoopMembers.map(((tt, pt) => {
              const Lt = tt.baf2MemberKey,
                Rt = fe(Tt.get(Lt), bt, Ut);
              return (0, UA.jsxs)("li", {
                className: eR()("Baf2IslandPerson", {
                  Pending: Rt
                }),
                children: [(0, UA.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, UA.jsx)("span", {
                    className: eR()("Baf2IslandPersonName", {
                      Here: tt.baf2MemberHere
                    }),
                    children: tt.baf2MemberName
                  }), tt.baf2MemberHere && (0, UA.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: kt(`${zk}islandsPlayerHere`)
                  }), 0 === pt && (0, UA.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: kt(`${zk}islandsPlayerOwner`)
                  }), ht.remove && pt > 0 && !Rt && Qt !== Lt && (0, UA.jsx)(Rb.N, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var tt;
                      it(Lt), null === (tt = qt.current) || void 0 === tt || tt.focus()
                    },
                    children: kt(`${zk}islandsRemove`)
                  })]
                }), Qt === Lt && (0, UA.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, UA.jsx)("p", {
                    children: Ge(kt, `${zk}islandsRemoveConfirm`, {
                      player: tt.baf2MemberName
                    })
                  }), (0, UA.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, UA.jsx)(Rb.J, {
                      onClick: () => {
                        (tt => {
                          const pt = mt.sendIslandEdit(Lp, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: ot,
                            baf2MemberKey: tt.baf2MemberKey
                          });
                          Ot((ht => new Map(ht).set(tt.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: pt
                          }))), Dt()
                        })(tt)
                      },
                      children: kt(`${zk}islandsRemoveYes`)
                    }), (0, UA.jsx)(Rb.e, {
                      onClick: Dt,
                      children: kt(`${zk}islandsCancel`)
                    })]
                  })]
                })]
              }, Lt)
            }))
          })]
        }), (void 0 !== Yt || null !== Bt) && (0, UA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: kt(`${zk}islandsInviteTitle`)
        }), !It && (void 0 !== Yt || null !== Bt) && (0, UA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kt(`${zk}islandsInviteShareNote`)
        }), 0 === (null === Yt || void 0 === Yt ? void 0 : Yt.length) && (0, UA.jsx)(hm, {
          openSocial: et,
          t: kt
        }), void 0 !== Yt && Yt.length > 0 && (0, UA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Yt.map((tt => {
            const pt = !0 === tt.baf2InvitableSent || fe(rt.get(tt.baf2InvitableId), bt, Ut);
            return (0, UA.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, UA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, UA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: tt.baf2InvitableName
                }), tt.baf2InvitableFull && !pt && (0, UA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: kt(`${zk}islandsInviteTheirFull`, {
                    max: String(At)
                  })
                }), (pt || !tt.baf2InvitableFull) && (0, UA.jsx)(Rb.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: pt,
                  onClick: () => {
                    (tt => {
                      const pt = mt.sendIslandEdit(Lp, {
                        baf2CoopAction: "invite",
                        baf2IslandId: ot,
                        baf2InvitableId: tt
                      });
                      ft((ht => new Map(ht).set(tt, {
                        atMs: Date.now(),
                        answer: pt
                      })))
                    })(tt.baf2InvitableId)
                  },
                  children: kt(pt ? `${zk}islandsInvited` : `${zk}islandsInvite`)
                })]
              })
            }, tt.baf2InvitableId)
          }))
        }), Bt && (0, UA.jsx)(Ce, {
          note: Bt,
          t: kt
        }), (0, UA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, UA.jsx)(Rb.e, {
            onClick: Gt,
            children: kt(`${zk}islandsDone`)
          })
        })]
      })
    }

    function hm(tt) {
      let {
        openSocial: pt,
        t: ht
      } = tt;
      return (0, UA.jsxs)(UA.Fragment, {
        children: [(0, UA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ht(pt ? `${zk}islandsInviteNobody` : `${zk}islandsInviteNobodyGuest`)
        }), pt && (0, UA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, UA.jsx)(Rb.e, {
            onClick: pt,
            children: ht("socialBar:social")
          })
        })]
      })
    }

    function Lm(tt) {
      let {
        className: pt,
        text: ht,
        ConfirmButton: Rt,
        confirmLabel: At,
        canConfirm: bt,
        send: Ut,
        done: Gt,
        t: et
      } = tt;
      const kt = (0, Lt.useRef)(null);
      Be(kt);
      const mt = () => {
        Gt(null)
      };
      return (0, UA.jsxs)("div", {
        ref: kt,
        tabIndex: -1,
        className: eR()("Baf2IslandForm", pt),
        ...qe(mt),
        children: [(0, UA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ht
        }), (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, UA.jsx)(Rt, {
            disabled: !bt,
            onClick: () => {
              bt && Gt(Ut())
            },
            children: At
          }), (0, UA.jsx)(Rb.e, {
            onClick: mt,
            children: et(`${zk}islandsCancel`)
          })]
        })]
      })
    }

    function Rm(tt) {
      return "hidden" !== tt
    }

    function Am(tt) {
      var pt, ht;
      let {
        card: Rt,
        keepOwn: At,
        blocked: bt,
        maxIslands: Ut,
        serverNowMs: Gt,
        nowMs: et,
        actions: kt,
        full: mt,
        waits: Tt,
        answered: Ot,
        mode: rt,
        setMode: ft,
        pending: Kt,
        onSent: it,
        switchTo: qt,
        leave: ot,
        coopOn: It,
        openSocial: Qt,
        t: Yt
      } = tt;
      const Bt = Kb(),
        Dt = Rt.baf2IslandActive,
        Mt = Dt ? null : function(tt, pt) {
          if (tt <= 0) return null;
          const ht = pt - tt;
          if (ht < tA) return [`${HG}islandsPlayedJustNow`];
          if (ht < VG) return [`${HG}islandsPlayedMinutes`, {
            minutes: String(Math.floor(ht / tA))
          }];
          if (ht < cG) return [`${HG}islandsPlayedHours`, {
            hours: String(Math.floor(ht / VG))
          }];
          const Lt = Math.floor(ht / cG);
          return 1 === Lt ? [`${HG}islandsPlayedDay`] : [`${HG}islandsPlayedDays`, {
            days: String(Lt)
          }]
        }(Rt.baf2IslandLastPlayedMs, Gt),
        Ct = void 0 === (jt = Rt.baf2IslandItems) ? null : 0 === jt ? [`${HG}islandsItemsNone`] : 1 === jt ? [`${HG}islandsItemsOne`] : [`${HG}islandsItems`, {
          count: String(jt)
        }];
      var jt;
      const lt = function(tt) {
          return tt ? 1 === tt ? [`${HG}islandsWaitingOne`] : [`${HG}islandsWaiting`, {
            count: String(tt)
          }] : null
        }(Rt.baf2IslandWaiting),
        Xt = Rt.baf2IslandUnreadable,
        st = Rt.baf2IslandCoop,
        dt = Te(Rt, kt, At, mt, It, bt),
        Wt = (0, Lt.useRef)(null);
      Ie(null !== rt, Wt);
      const ut = () => {
          var tt;
          ft(null), null === (tt = Wt.current) || void 0 === tt || tt.focus()
        },
        Pt = (tt, pt) => {
          ut(), null !== tt && it(tt, pt)
        },
        gt = (tt, pt) => Yt(`${zk}${tt}`, {
          time: AA(Yt, pt)
        });
      return (0, UA.jsxs)("li", {
        ref: Wt,
        tabIndex: -1,
        className: eR()("Baf2IslandCard", {
          Active: Dt,
          Pending: Kt,
          Shared: void 0 !== st
        }),
        children: [(0, UA.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, UA.jsx)("strong", {
            className: "Baf2IslandName",
            children: Rt.baf2IslandName
          }), Dt && (0, UA.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Yt(`${zk}islandsOnThis`)
          }), st && (0, UA.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Yt(`${zk}islandsShared`)
          })]
        }), "member" === (null === st || void 0 === st ? void 0 : st.baf2CoopRole) && (0, UA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Ge(Yt, `${zk}islandsSharedBy`, {
            owner: st.baf2CoopOwner
          })
        }), void 0 !== Xt && (0, UA.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Yt("newer" === Xt ? `${zk}islandsUnreadable` : `${zk}islandsDamaged`)
        }), "corrupt" === Xt && mt && (0, UA.jsx)("p", {
          className: "Baf2IslandStats",
          children: Yt(`${zk}islandsDamagedFull`)
        }), void 0 === Xt && (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)(Me, {
            tier: Rt.baf2IslandTier,
            t: Yt
          }), (0, UA.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, UA.jsx)("span", {
              children: 1 === Rt.baf2IslandQuestsDone ? Yt(`${zk}islandsQuestsDoneOne`) : Yt(`${zk}islandsQuestsDone`, {
                count: String(Rt.baf2IslandQuestsDone)
              })
            }), (0, UA.jsx)("span", {
              children: 1 === Rt.baf2IslandMachines ? Yt(`${zk}islandsMachinesOne`) : Yt(`${zk}islandsMachines`, {
                count: String(Rt.baf2IslandMachines)
              })
            }), Ct && (0, UA.jsx)("span", {
              children: Yt(Ct[0], Ct[1])
            }), lt && (0, UA.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Yt(lt[0], lt[1])
            }), Mt && (0, UA.jsx)("span", {
              children: Yt(Mt[0], Mt[1])
            })]
          })]
        }), st && void 0 === st.baf2CoopState && "people" !== rt && (0, UA.jsx)(Jk, {
          members: st.baf2CoopMembers,
          t: Yt
        }), null === rt && (0, UA.jsx)(tm, {
          card: Rt,
          answered: Ot,
          nowMs: et,
          t: Yt
        }), dt.note && (0, UA.jsx)(Ce, {
          note: dt.note,
          className: eR()({
            Unreachable: void 0 !== (null === st || void 0 === st ? void 0 : st.baf2CoopState)
          }),
          t: Yt
        }), "rename" === rt && (0, UA.jsx)(Ek, {
          card: Rt,
          canRename: "enabled" === dt.rename,
          done: Pt,
          t: Yt
        }), "delete" === rt && (0, UA.jsx)(Sk, {
          card: Rt,
          canDelete: "enabled" === dt.delete,
          done: tt => {
            Pt(tt, st ? "delete" : void 0)
          },
          t: Yt
        }), "people" === rt && (0, UA.jsx)(pm, {
          card: Rt,
          view: dt,
          blocked: bt,
          maxIslands: Ut,
          answered: Ot,
          nowMs: et,
          done: ut,
          openSocial: Qt,
          t: Yt
        }), "leave" === rt && (0, UA.jsx)(Lm, {
          className: "Leave",
          text: Ge(Yt, `${zk}islandsLeaveConfirm`, {
            island: Rt.baf2IslandName,
            owner: null !== (pt = null === (ht = Rt.baf2IslandCoop) || void 0 === ht ? void 0 : ht.baf2CoopOwner) && void 0 !== pt ? pt : ""
          }),
          ConfirmButton: Rb.J,
          confirmLabel: Yt(`${zk}islandsLeaveYes`),
          canConfirm: "enabled" === dt.leave,
          send: () => ak(Bt, Rt),
          done: tt => {
            Pt(tt, "leave"), null !== tt && Dt && ot()
          },
          t: Yt
        }), "unshare" === rt && (0, UA.jsx)(Lm, {
          className: "Unshare",
          text: Ge(Yt, `${zk}islandsStopSharingConfirm`, {
            island: Rt.baf2IslandName
          }),
          ConfirmButton: Rb.q,
          confirmLabel: Yt(`${zk}islandsStopSharing`),
          canConfirm: "enabled" === dt.unshare,
          send: () => Bt.sendIslandEdit(Lp, {
            baf2CoopAction: "unshare",
            baf2IslandId: Rt.baf2IslandId
          }),
          done: tt => {
            Pt(tt), null !== tt && ot()
          },
          t: Yt
        }), null === rt && !Kt && (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Rt.baf2IslandName,
          children: [Rm(dt.switch) && (0, UA.jsx)(Rb.q, {
            disabled: "enabled" !== dt.switch,
            onClick: qt,
            children: "tryAgain" === dt.switchLabel ? Yt(`${zk}islandsTryAgain`) : Tt.switch > 0 ? gt("islandsSwitchIn", Tt.switch) : Yt(`${zk}islandsSwitch`)
          }), Rm(dt.rename) && (0, UA.jsx)(Rb.e, {
            disabled: "enabled" !== dt.rename,
            onClick: () => {
              ft("rename")
            },
            children: Yt(`${zk}islandsRename`)
          }), Rm(dt.people) && (0, UA.jsx)(Rb.e, {
            disabled: "enabled" !== dt.people,
            onClick: () => {
              ft("people")
            },
            children: Yt("players" === dt.peopleLabel ? `${zk}islandsPlayersButton` : `${zk}islandsInviteButton`)
          }), Rm(dt.unshare) && (0, UA.jsx)(Rb.e, {
            disabled: "enabled" !== dt.unshare,
            onClick: () => {
              ft("unshare")
            },
            children: Yt(`${zk}islandsStopSharing`)
          }), Rm(dt.dismiss) && (0, UA.jsx)(Rb.e, {
            disabled: "enabled" !== dt.dismiss,
            onClick: () => {
              it(ak(Bt, Rt), "dismiss"), Dt && ot()
            },
            children: Yt(`${zk}islandsDismiss`)
          }), Rm(dt.leave) && (0, UA.jsx)(Rb.N, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== dt.leave,
            onClick: () => {
              ft("leave")
            },
            children: Dt && Tt.switch > 0 ? gt("islandsLeaveIn", Tt.switch) : Yt(`${zk}islandsLeave`)
          }), Rm(dt.delete) && (0, UA.jsx)(Rb.N, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== dt.delete,
            onClick: () => {
              ft("delete")
            },
            children: Tt.change > 0 && dt.deleteWaits ? gt("islandsDeleteIn", Tt.change) : Yt(`${zk}islandsDelete`)
          })]
        })]
      })
    }
    const bm = "buildAFactory2Game:";

    function Um(tt) {
      let {
        invite: pt,
        actions: ht,
        full: Rt,
        maxIslands: At,
        waitSeconds: bt,
        focus: Ut,
        focused: Gt,
        join: et,
        decline: kt,
        t: mt
      } = tt;
      const [Tt, Ot] = (0, Lt.useState)(!1), rt = (0, Lt.useRef)(null);
      Ie(Tt, rt), (0, Lt.useEffect)((() => {
        var tt;
        Ut && (Ot(!0), null === (tt = rt.current) || void 0 === tt || tt.focus(), Gt())
      }), [Ut, Gt]);
      const ft = function(tt, pt, ht, Lt, Rt) {
          return ht ? {
            join: !1,
            note: {
              key: `${HG}islandsJoinTooMany`,
              params: {
                max: String(Lt)
              }
            }
          } : tt.baf2InvitePlayers >= Rt ? {
            join: !1,
            note: {
              key: `${HG}islandsJoinFull`
            }
          } : {
            join: pt.switch,
            note: null
          }
        }(pt, ht, Rt, At, 10),
        Kt = pt.baf2InviteIsland,
        it = pt.baf2InvitePlayers,
        qt = () => {
          var tt;
          Ot(!1), null === (tt = rt.current) || void 0 === tt || tt.focus()
        },
        ot = bt > 0 && null === ft.note ? mt(`${bm}islandsJoinIn`, {
          time: AA(mt, bt)
        }) : mt(`${bm}islandsJoin`);
      return (0, UA.jsxs)("li", {
        ref: rt,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Tt ? qe(qt) : {},
        children: [(0, UA.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, UA.jsx)("strong", {
            className: "Baf2IslandName",
            children: Kt
          })
        }), (0, UA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Ge(mt, `${bm}islandsInvitedBy`, {
            owner: pt.baf2InviteOwner
          })
        }), (0, UA.jsx)(Me, {
          tier: pt.baf2InviteTier,
          t: mt
        }), (0, UA.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, UA.jsx)("span", {
            children: 1 === it ? mt(`${bm}islandsPlayersCountOne`) : mt(`${bm}islandsPlayersCount`, {
              count: String(it)
            })
          })
        }), ft.note && (0, UA.jsx)(Ce, {
          note: ft.note,
          t: mt
        }), Tt && (0, UA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Ge(mt, `${bm}islandsJoinConfirm`, {
            island: Kt
          })
        }), !Tt && (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Kt,
          children: [(0, UA.jsx)(Rb.q, {
            disabled: !ft.join,
            onClick: () => {
              var tt;
              Ot(!0), null === (tt = rt.current) || void 0 === tt || tt.focus()
            },
            children: ot
          }), (0, UA.jsx)(Rb.e, {
            onClick: kt,
            children: mt(`${bm}islandsDecline`)
          })]
        }), Tt && (0, UA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, UA.jsx)(Rb.q, {
            disabled: !ft.join,
            onClick: et,
            children: mt(`${bm}islandsJoinYes`)
          }), (0, UA.jsx)(Rb.e, {
            onClick: qt,
            children: mt(`${bm}islandsCancel`)
          })]
        })]
      })
    }

    function Gm(tt) {
      let {
        invites: pt,
        actions: ht,
        full: Lt,
        maxIslands: Rt,
        waitSeconds: At,
        focus: bt,
        focused: Ut,
        leave: Gt,
        declined: et,
        t: kt
      } = tt;
      const mt = Kb();
      return (0, UA.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, UA.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: kt(`${bm}islandsInvitesTitle`)
        }), (0, UA.jsx)("ul", {
          className: "Baf2IslandCards",
          children: pt.map((tt => {
            const pt = tt.baf2InviteId;
            return (0, UA.jsx)(Um, {
              invite: tt,
              actions: ht,
              full: Lt,
              maxIslands: Rt,
              waitSeconds: At,
              focus: bt === pt,
              focused: Ut,
              join: () => {
                mt.send(Lp, {
                  baf2CoopAction: "accept",
                  baf2InviteId: pt
                }), Gt()
              },
              decline: () => {
                mt.send(Lp, {
                  baf2CoopAction: "decline",
                  baf2InviteId: pt
                }), et(pt)
              },
              t: kt
            }, pt)
          }))
        })]
      })
    }
    const em = "buildAFactory2Game:";

    function km(tt) {
      let {
        cards: pt,
        activeName: ht,
        canStart: Rt,
        waitSeconds: At,
        leave: bt,
        t: Ut
      } = tt;
      const Gt = Kb(),
        [et, kt] = (0, Lt.useState)(!1),
        [mt, Tt] = (0, Lt.useState)(""),
        Ot = (0, Lt.useRef)(null);
      Ie(et, Ot), (0, Lt.useEffect)((() => {
        var tt;
        et && (null === (tt = Ot.current) || void 0 === tt || tt.focus())
      }), [et]);
      const rt = SG(pt),
        ft = aG(mt),
        Kt = EG(ft),
        it = () => {
          Rt && !Kt && (Gt.send(hp, {
            baf2IslandsAction: "new",
            baf2IslandName: ft === rt ? "" : ft
          }), bt())
        },
        qt = () => {
          var tt;
          kt(!1), null === (tt = Ot.current) || void 0 === tt || tt.focus()
        };
      return (0, UA.jsxs)("li", {
        ref: Ot,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...et ? qe(qt) : {},
        children: [(0, UA.jsx)("strong", {
          className: "Baf2IslandName",
          children: Ut(`${em}islandsNewTitle`)
        }), !et && (0, UA.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ut(`${em}islandsNewNote`)
        }), et && (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Ge(Ut, `${em}islandsNewConfirm`, {
              name: ht
            })
          }), (0, UA.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Ut(`${em}islandsNewNameLabel`), (0, UA.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: mt,
              placeholder: rt,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: oe,
              onChange: tt => {
                Tt(tt.target.value)
              },
              ...ie(it, qt)
            })]
          }), Kt && (0, UA.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Ut(`${em}islandsNameReserved`)
          })]
        }), (0, UA.jsxs)("div", {
          className: eR()("Baf2IslandButtons", {
            Stacked: et
          }),
          children: [(0, UA.jsx)(Rb.q, {
            disabled: !Rt || et && Kt,
            onClick: () => {
              if (!et) return Tt(rt), void kt(!0);
              it()
            },
            children: At > 0 ? Ut(`${em}islandsNewIn`, {
              time: AA(Ut, At)
            }) : Ut(et ? `${em}islandsNewConfirmButton` : `${em}islandsNew`)
          }), et && (0, UA.jsx)(Rb.e, {
            onClick: qt,
            children: Ut(`${em}islandsCancel`)
          })]
        })]
      })
    }

    function mm(tt) {
      var pt, ht;
      let {
        message: Rt,
        arrivedAtMs: At,
        close: bt,
        leave: Ut,
        openSocial: Gt
      } = tt;
      const et = Kb(),
        {
          t: kt
        } = (0, OR.A)(),
        mt = De(1e3),
        [Tt, Ot] = (0, Lt.useState)(null),
        [rt, ft] = (0, Lt.useState)(new Map),
        [Kt, it] = (0, Lt.useState)(new Set),
        qt = Rt.baf2IslandCards,
        ot = function(tt, pt, ht, Lt) {
          return (null !== tt && void 0 !== tt ? tt : []).filter((tt => pt + tt.baf2InviteLeftMs > ht && !Lt.has(tt.baf2InviteId)))
        }(Rt.baf2IslandsInvites, At, mt, Kt),
        It = ot.map((tt => tt.baf2InviteId)).join(" "),
        Qt = (0, Lt.useRef)(null),
        Yt = Qe(Qt);
      Ye(), (0, Lt.useEffect)((() => {
        var tt, pt;
        null !== (tt = Qt.current) && void 0 !== tt && tt.contains(document.activeElement) || (null === (pt = Qt.current) || void 0 === pt || pt.focus())
      }), [Rt, It]), (0, Lt.useEffect)((() => {
        ft((tt => function(tt, pt, ht, Lt) {
          const Rt = new Map;
          for (const At of pt) {
            const pt = tt.get(At.baf2IslandId);
            pt && (void 0 !== pt.untilGone || Lt < pt.answer) && Ae(pt, At, ht) && Rt.set(At.baf2IslandId, pt)
          }
          return Rt.size === tt.size ? tt : Rt
        }(tt, Rt.baf2IslandCards, Date.now(), Rt.baf2IslandsAnswered)))
      }), [Rt]);
      const Bt = zG(At, Rt.baf2IslandsWaitMs, mt),
        Dt = Rt.baf2IslandsBlocked,
        Mt = he(Dt, Bt),
        Ct = function(tt, pt) {
          const ht = he(tt, 0);
          return {
            switch: ht.switch ? pt : 0,
            change: ht.change ? pt : 0
          }
        }(Dt, Bt),
        jt = qt.length >= Rt.baf2IslandsMax,
        lt = qt.length > 0,
        Xt = function(tt, pt, ht) {
          return tt + Math.max(0, ht - pt)
        }(Rt.baf2IslandsNowMs, At, mt),
        st = null !== (pt = null === (ht = qt.find((tt => tt.baf2IslandActive))) || void 0 === ht ? void 0 : ht.baf2IslandName) && void 0 !== pt ? pt : "",
        dt = function(tt) {
          const pt = tt.filter(me).length;
          return pt <= 1 && pt < tt.length
        }(qt),
        Wt = !0 === Rt.baf2IslandsCoop,
        ut = function(tt, pt) {
          const ht = tt.find((tt => tt.baf2IslandActive)),
            Lt = null === ht || void 0 === ht ? void 0 : ht.baf2IslandCoop;
          return ht && "member" === (null === Lt || void 0 === Lt ? void 0 : Lt.baf2CoopRole) ? {
            key: `${HG}islandsKeepOwnMember`,
            names: {
              owner: Lt.baf2CoopOwner,
              island: ht.baf2IslandName
            }
          } : {
            key: pt ? `${HG}islandsKeepOwn` : `${HG}islandsKeepOwnSolo`
          }
        }(qt, Wt),
        [Pt, gt] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        void 0 !== Rt.baf2IslandsFocusInvite && gt(Rt.baf2IslandsFocusInvite)
      }), [Rt]);
      const Ft = (0, Lt.useCallback)((() => {
          gt(null)
        }), []),
        nt = Tt ? qt.find((tt => tt.baf2IslandId === Tt.id)) : void 0,
        vt = Tt && nt && "hidden" !== Te(nt, Mt, dt, jt, Wt, Dt)[Tt.mode] ? Tt : null;
      return (0, UA.jsx)(Lb.b, {
        close: bt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, UA.jsxs)("section", {
          ref: Qt,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Yt ? {
            marginTop: `${Yt.marginTop}px`,
            maxHeight: `${Yt.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: kt(`${em}islandsTitle`)
              }), lt && (0, UA.jsx)("p", {
                children: kt(`${em}islandsSubtitle`, {
                  count: String(qt.length),
                  max: String(Rt.baf2IslandsMax)
                })
              })]
            }), (0, UA.jsx)(Rb.k, {
              ariaLabel: kt(`${em}islandsClose`),
              onClick: bt
            })]
          }), (0, UA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Dt && (0, UA.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Ge(kt, JG(Dt, te(qt)), {
                island: st
              })
            }), lt && ot.length > 0 && (0, UA.jsx)(Gm, {
              invites: ot,
              actions: Mt,
              full: jt,
              maxIslands: Rt.baf2IslandsMax,
              waitSeconds: Ct.switch,
              focus: Pt,
              focused: Ft,
              leave: Ut,
              declined: tt => {
                it((pt => new Set(pt).add(tt)))
              },
              t: kt
            }), lt && (0, UA.jsxs)(UA.Fragment, {
              children: [jt && (0, UA.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: kt(`${em}islandsFull`, {
                  max: String(Rt.baf2IslandsMax)
                })
              }), (0, UA.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Ge(kt, ut.key, ut.names)
              }), (0, UA.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [qt.map((tt => {
                  const pt = tt.baf2IslandId;
                  return (0, UA.jsx)(Am, {
                    card: tt,
                    keepOwn: dt,
                    coopOn: Wt,
                    openSocial: Gt,
                    blocked: Dt,
                    maxIslands: Rt.baf2IslandsMax,
                    serverNowMs: Xt,
                    nowMs: mt,
                    actions: Mt,
                    full: jt,
                    waits: Ct,
                    answered: Rt.baf2IslandsAnswered,
                    mode: (null === vt || void 0 === vt ? void 0 : vt.id) === pt ? vt.mode : null,
                    setMode: tt => {
                      Ot(null === tt ? null : {
                        id: pt,
                        mode: tt
                      })
                    },
                    pending: Ae(rt.get(pt), tt, mt),
                    onSent: (ht, Lt) => {
                      ft((Rt => {
                        const At = {
                          atMs: Date.now(),
                          from: tt.baf2IslandName,
                          answer: ht
                        };
                        return new Map(Rt).set(pt, Lt ? {
                          ...At,
                          untilGone: Lt
                        } : At)
                      }))
                    },
                    leave: Ut,
                    switchTo: () => {
                      et.send(hp, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: pt
                      }), Ut()
                    },
                    t: kt
                  }, pt)
                })), !jt && (0, UA.jsx)(km, {
                  cards: qt,
                  activeName: st,
                  canStart: Mt.change,
                  waitSeconds: Ct.change,
                  leave: Ut,
                  t: kt
                })]
              })]
            })]
          })]
        })
      })
    }
    var Tm = ht(4587);
    const Om = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Vp: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      rm = Object.keys(Om),
      fm = new Set([...Object.keys(Zp), ...[...Dp.Press.recipes, ...Dp["Wire Mill"].recipes].map((tt => tt.output))]),
      Km = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      im = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      qm = / Bar$|Alloy$/,
      om = /Porkchop|Beef|Mutton|Venison|Steak/,
      Im = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Qm = (0, Lt.memo)((function(tt) {
      let {
        item: pt,
        name: ht,
        amount: Lt,
        selected: Rt,
        small: At,
        onPick: bt
      } = tt;
      return (0, UA.jsxs)("button", {
        type: "button",
        className: eR()("Baf2TermTile", {
          On: Rt,
          Small: At
        }),
        "aria-label": `${ht}: ${Lt}`,
        "aria-pressed": Rt,
        onClick: () => {
          bt(pt)
        },
        children: [(0, UA.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2TermCount",
          children: LA(Lt, 1e4)
        }), !At && (0, UA.jsx)("span", {
          className: "Baf2TermName",
          children: ht
        })]
      })
    }));

    function Ym(tt) {
      let {
        store: pt,
        close: ht,
        send: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), {
        isTouchScreen: bt
      } = (0, bR.l)(["isTouchScreen"]);
      ! function(tt) {
        const [pt, ht] = (0, Lt.useState)(tt.version);
        (0, Lt.useEffect)((() => (ht(tt.version), tt.subscribe((() => {
          ht(tt.version)
        })))), [tt])
      }(pt);
      const [Ut, Gt] = (0, Lt.useState)("all"), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(""), [Ot, rt] = (0, Lt.useState)(""), [ft, Kt] = (0, Lt.useState)(null), [it, qt] = (0, Lt.useState)(!1), [ot, It, Qt] = function() {
        const tt = (0, Lt.useRef)(null),
          [pt, ht] = (0, Lt.useState)(!1),
          Rt = () => {
            const pt = tt.current;
            ht(null !== pt && pt.scrollLeft + pt.clientWidth < pt.scrollWidth - 1)
          };
        return (0, Lt.useEffect)(Rt), (0, Lt.useEffect)((() => {
          const pt = tt.current;
          if (!pt) return;
          const ht = new ResizeObserver(Rt);
          return ht.observe(pt), () => {
            ht.disconnect()
          }
        }), []), [tt, pt, Rt]
      }(), Yt = (0, Lt.useMemo)((() => new Map), [At]), Bt = tt => {
        let pt = Yt.get(tt);
        return void 0 === pt && (pt = function(tt, pt) {
          const ht = /^(.+) \((.+)\)$/.exec(tt);
          return ht ? pt(ht[2], ht[1]) : tt
        }((0, yR.f)(At, tt), ((tt, pt) => At("buildAFactory2Game:terminalTileKind", {
          kind: tt,
          base: pt
        }))), Yt.set(tt, pt)), pt
      }, Dt = pt.isReadOnly(), Mt = it && !Dt, Ct = pt.recent(), jt = pt.items(), lt = Ot.trim().toLowerCase(), Xt = Mt ? pt.heldItems(ft) : ("recent" === Ut ? Ct : jt).filter((tt => {
        const pt = Bt(tt);
        return ("all" === Ut || "recent" === Ut || function(tt) {
          return aR(tt) ? "farm" : Km.test(tt) ? "nuclear" : qm.test(tt) ? "bars" : om.test(tt) ? "farm" : im.test(tt) ? "Vp" : fm.has(tt) ? "parts" : Im.test(tt) ? "farm" : "other"
        }(tt) === Ut) && ("" === lt || pt.toLowerCase().includes(lt)) && ("" === mt || pt.toUpperCase().startsWith(mt))
      })), st = new Set(jt.map((tt => Bt(tt).charAt(0).toUpperCase()))), dt = tt => Mt ? pt.heldAmount(tt) : pt.amount(tt), Wt = !Mt && "recent" !== Ut && Ct.length > 0, ut = function(tt, pt) {
        return null !== tt && pt.includes(tt) ? tt : null
      }(ft, Wt ? [...Xt, ...Ct] : Xt), Pt = null === ut ? 0 : pt.amount(ut), gt = null === ut ? 0 : dt(ut), Ft = (0, Lt.useCallback)((tt => {
        Kt((pt => pt === tt ? null : tt))
      }), []), nt = tt => gt > 0 || Mt && null === ut && "fill" === tt && Xt.length > 0, vt = Mt ? [
        ["one", At("buildAFactory2Game:terminalStoreOne")],
        ["stack", At("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", At(null === ut ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", At("buildAFactory2Game:terminalTakeOne")],
        ["stack", At("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", At("buildAFactory2Game:terminalFill")]
      ], Zt = Mt ? At("buildAFactory2Game:terminalStoreEmpty") : "" !== mt ? At("buildAFactory2Game:terminalEmptyLetter", {
        letter: mt
      }) : "" !== lt ? At("buildAFactory2Game:terminalEmptySearch", {
        query: Ot
      }) : At("buildAFactory2Game:terminalEmpty");
      return (0, UA.jsx)(Lb.b, {
        close: ht,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              children: [(0, UA.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: At(pt.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, UA.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, UA.jsx)("span", {
                  className: eR()({
                    Off: Mt
                  }),
                  children: At("buildAFactory2Game:terminalSubtitle", {
                    count: String(pt.siloCount())
                  })
                }), !Dt && (0, UA.jsx)("span", {
                  className: eR()({
                    Off: !Mt
                  }),
                  children: At("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Dt && (0, UA.jsx)(Tm.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: At("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: At("buildAFactory2Game:terminalModeStore")
              }],
              value: Mt ? "store" : "take",
              onChange: tt => {
                qt("store" === tt), Kt(null)
              },
              ariaLabel: At("buildAFactory2Game:terminalModes")
            }), (0, UA.jsx)(Rb.k, {
              onClick: ht
            })]
          }), (0, UA.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, UA.jsxs)("div", {
              className: eR()("Baf2TermTools", {
                Hidden: Mt
              }),
              children: [(0, UA.jsx)("div", {
                ref: ot,
                className: eR()("Baf2TermChips", {
                  MoreRight: It
                }),
                onScroll: Qt,
                children: et ? (0, UA.jsxs)(UA.Fragment, {
                  children: [(0, UA.jsx)("button", {
                    type: "button",
                    "aria-label": At("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      kt(!1), Tt("")
                    },
                    children: "\u2190"
                  }), [...st].sort().map((tt => (0, UA.jsx)("button", {
                    type: "button",
                    className: eR()({
                      On: mt === tt
                    }),
                    onClick: () => {
                      Tt(mt === tt ? "" : tt)
                    },
                    children: tt
                  }, tt)))]
                }) : (0, UA.jsxs)(UA.Fragment, {
                  children: [(0, UA.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      kt(!0)
                    },
                    children: At("buildAFactory2Game:terminalLetters")
                  }), rm.map((tt => (0, UA.jsx)("button", {
                    type: "button",
                    className: eR()({
                      On: Ut === tt
                    }),
                    onClick: () => {
                      Gt(tt)
                    },
                    children: At(Om[tt])
                  }, tt)))]
                })
              }), !bt && (0, UA.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Ot,
                placeholder: At("buildAFactory2Game:terminalSearch"),
                "aria-label": At("buildAFactory2Game:terminalSearch"),
                onChange: tt => {
                  rt(tt.target.value)
                },
                onKeyDown: tt => {
                  tt.stopPropagation()
                }
              }), (0, UA.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": At("buildAFactory2Game:terminalResort"),
                title: At("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  pt.resort()
                },
                children: "\u21c5"
              })]
            }), Wt && (0, UA.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, UA.jsx)("span", {
                children: At(Om.recent)
              }), Ct.map((tt => (0, UA.jsx)(Qm, {
                item: tt,
                name: Bt(tt),
                amount: pt.amount(tt),
                selected: ut === tt,
                small: !0,
                onPick: Ft
              }, tt)))]
            }), (0, UA.jsx)("div", {
              className: "Baf2TermTiles",
              children: Xt.length > 0 ? Xt.map((tt => (0, UA.jsx)(Qm, {
                item: tt,
                name: Bt(tt),
                amount: dt(tt),
                selected: ut === tt,
                onPick: Ft
              }, tt))) : (0, UA.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Zt
              })
            }), (0, UA.jsxs)("div", {
              className: eR()("Baf2TermActions", {
                Hidden: Mt && 0 === Xt.length
              }),
              children: [(0, UA.jsx)("span", {
                className: "Baf2TermPicked",
                children: Dt ? (0, UA.jsxs)(UA.Fragment, {
                  children: [null !== ut && Pt > 0 ? Bt(ut) : At("buildAFactory2Game:terminalVisiting"), (0, UA.jsx)("small", {
                    children: At("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== ut ? (0, UA.jsxs)(UA.Fragment, {
                  children: [Bt(ut), (0, UA.jsx)("small", {
                    children: At("buildAFactory2Game:terminalStored", {
                      amount: Pt.toLocaleString()
                    })
                  })]
                }) : At(Mt ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Dt && vt.map((tt => {
                let [ht, Lt] = tt;
                const At = "fill" === ht ? Rb.m : Rb.e;
                return (0, UA.jsx)(At, {
                  className: "Baf2TermTake",
                  disabled: !nt(ht),
                  onClick: () => {
                    (tt => {
                      nt(tt) && Rt(null === ut ? pt.putAll() : Mt ? pt.put(tt, ut) : pt.take(tt, ut))
                    })(ht)
                  },
                  children: Lt
                }, ht)
              }))]
            })]
          })]
        })
      })
    }

    function Bm(tt) {
      let {
        kind: pt,
        icon: ht,
        label: Lt,
        number: Rt,
        preview: At,
        note: bt,
        tone: Ut = null,
        share: Gt,
        onExplain: et
      } = tt;
      return (0, UA.jsxs)("button", {
        type: "button",
        className: eR()("NxLane", pt, {
          Warn: "warn" === Ut,
          Danger: "danger" === Ut
        }),
        onClick: et,
        children: [(0, UA.jsxs)("span", {
          className: "NxLaneHead",
          children: [ht, (0, UA.jsx)("span", {
            className: "NxLaneLabel",
            children: Lt
          })]
        }), (0, UA.jsxs)("span", {
          className: "NxLaneNum",
          children: [Rt, At && (0, UA.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", At]
          })]
        }), (0, UA.jsx)("span", {
          className: "NxLaneNote",
          children: bt
        }), void 0 !== Gt && (0, UA.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Gt)) + "%"
          }
        })]
      })
    }

    function Dm(tt) {
      let {
        kind: pt,
        step: ht,
        short: Lt,
        planned: Rt
      } = tt;
      return (0, UA.jsx)("i", {
        className: eR()("NxPipe", pt, `Step${ht}`, {
          Short: Lt,
          Planned: Rt
        }),
        "aria-hidden": "true"
      })
    }

    function Mm(tt) {
      let {
        max: pt,
        bands: ht,
        ticks: Lt,
        now: Rt,
        settle: At,
        settleTone: bt,
        onExplain: Ut
      } = tt;
      const Gt = tt => Math.max(0, Math.min(pt, tt)) / pt * 100 + "%";
      let et = 0;
      return (0, UA.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Ut,
        children: [(0, UA.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [ht.map((tt => {
            const pt = {
              bottom: Gt(et),
              height: `calc(${Gt(tt.upTo)} - ${Gt(et)})`
            };
            return et = tt.upTo, (0, UA.jsx)("i", {
              className: eR()("NxGaugeBand", tt.kind),
              style: pt
            }, tt.kind)
          })), null !== Rt && (0, UA.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Gt(Rt)
            }
          }), void 0 !== At && null !== At && (0, UA.jsx)("i", {
            className: eR()("NxGaugeSettle", {
              Bad: "bad" === bt
            }),
            style: {
              bottom: Gt(At)
            }
          })]
        }), (0, UA.jsx)("span", {
          className: "NxGaugeTicks",
          children: Lt.map((tt => (0, UA.jsx)("small", {
            style: {
              bottom: Gt(tt)
            },
            children: tt
          }, tt)))
        })]
      })
    }

    function Cm(tt) {
      const [pt, ht] = (0, Lt.useState)(null), [Rt, At] = (0, Lt.useState)((() => {
        try {
          return null === window.localStorage.getItem(tt)
        } catch {
          return !1
        }
      })), bt = (0, Lt.useRef)(null);
      (0, Lt.useEffect)((() => () => {
        null !== bt.current && clearTimeout(bt.current)
      }), []);
      const Ut = (0, Lt.useCallback)((pt => {
          ht(pt), At(!1);
          try {
            window.localStorage.setItem(tt, "1")
          } catch {}
          null !== bt.current && clearTimeout(bt.current), bt.current = setTimeout((() => {
            bt.current = null, ht(null)
          }), 5e3)
        }), [tt]),
        Gt = (0, Lt.useCallback)(((pt, ht) => {
          const Lt = `${tt}:${pt}`;
          try {
            if (null !== window.localStorage.getItem(Lt)) return;
            window.localStorage.setItem(Lt, "1")
          } catch {
            return
          }
          Ut(ht)
        }), [Ut, tt]);
      return {
        explained: pt,
        hinting: Rt,
        explain: Ut,
        explainOnce: Gt
      }
    }

    function jm(tt) {
      let {
        text: pt,
        tone: ht,
        explained: Lt
      } = tt;
      return (0, UA.jsxs)("p", {
        className: eR()("NxStatus", null === Lt ? ht : "Explain"),
        "aria-live": "polite",
        children: [null !== Lt && (0, UA.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Lt && void 0 !== Lt ? Lt : pt]
      })
    }
    const lm = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Xm(tt, pt) {
      const ht = Number(tt[pt]);
      return 1 === ht || 2 === ht || 3 === ht ? ht : 0
    }

    function sm(tt) {
      return !!JU("reactor", tt.baf2RxNeed) || void 0 !== tt.baf2RxLayout && tt.baf2RxNeed.some((tt => {
        let [pt, ht] = tt;
        return ht > 0 && lm.includes(pt)
      }))
    }
    const dm = "buildAFactory2Game:";

    function Wm(tt) {
      let {
        status: pt,
        store: ht,
        busy: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)();
      return function(tt) {
        return 0 !== (tt.baf2RxFlags & gt) && (!tt.baf2RxFormed || void 0 !== tt.baf2RxLayout)
      }(pt) ? (0, UA.jsx)(Rb.m, {
        disabled: !sm(pt) || Lt,
        onClick: () => {
          ht.tap("fill", (() => {
            ht.send("fill")
          }))
        },
        children: Rt(void 0 !== pt.baf2RxLayout ? `${dm}rxFillLayout` : `${dm}rxFill`)
      }) : null
    }

    function um(tt) {
      let {
        status: pt,
        store: ht,
        readOnly: Rt,
        bare: At = !1
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Ut = pt.baf2RxLayout, [Gt, et, kt] = pt.baf2RxDims, mt = (0, Lt.useMemo)((() => {
        if (void 0 === Ut) return 0;
        const tt = Uint8Array.from(Ut, ((tt, pt) => Xm(Ut, pt)));
        return XU([Gt - 2, et - 2, kt - 2], tt).max
      }), [Ut, Gt, et, kt]);
      return void 0 === Ut ? null : (0, UA.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!At && (0, UA.jsx)("span", {
          className: "Baf2RxHint",
          children: bt(`${dm}rxLayoutLine`, {
            amount: bG(mt)
          })
        }), !Rt && (0, UA.jsx)(Rb.e, {
          onClick: () => {
            ht.send("layout", 0)
          },
          children: bt(`${dm}rxLayoutHide`)
        })]
      })
    }
    const Pm = "buildAFactory2Game:",
      gm = {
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

    function Fm(tt) {
      let {
        id: pt,
        title: ht,
        body: Lt,
        bodyParams: Rt,
        yes: At,
        cancel: bt,
        confirm: Ut
      } = tt;
      const {
        t: Gt
      } = (0, OR.A)();
      return (0, UA.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": pt,
        children: [(0, UA.jsx)("h3", {
          id: pt,
          children: Gt(ht)
        }), (0, UA.jsx)("p", {
          children: Gt(Lt, Rt)
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, UA.jsx)(Rb.h, {
            onClick: bt,
            children: Gt(`${Pm}rxCancel`)
          }), (0, UA.jsx)(Rb.J, {
            onClick: Ut,
            children: Gt(At)
          })]
        })]
      })
    }

    function nm(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }

    function Zm(tt) {
      let {
        kind: pt,
        cap: ht,
        busy: Rt = !1,
        whyNot: At = null,
        apart: bt
      } = tt;
      const {
        t: Ut
      } = (0, OR.A)(), [Gt, et] = (0, Lt.useState)(!1), kt = null !== At, mt = (0, Lt.useRef)(null);
      if ((0, Lt.useEffect)((() => {
          kt && et(!1)
        }), [kt]), (0, Lt.useLayoutEffect)((() => {
          var tt;
          const pt = null === (tt = mt.current) || void 0 === tt ? void 0 : tt.firstElementChild;
          kt ? null === pt || void 0 === pt || pt.setAttribute("aria-disabled", "true") : Rt || null === pt || void 0 === pt || pt.removeAttribute("aria-disabled")
        })), !Gt || kt) return (0, UA.jsx)("span", {
        ref: mt,
        className: "Baf2RxApartWrap",
        children: (0, UA.jsx)(Rb.h, {
          disabled: Rt,
          className: eR()({
            Baf2RxNotYet: kt
          }),
          onClick: () => {
            At ? At() : et(!0)
          },
          children: Ut(`${Pm}rxApart`)
        })
      });
      const Tt = "battery" === pt,
        Ot = void 0 === ht ? `${Pm}batApartConfirmBodyPlan` : `${Pm}batApartConfirmBody`;
      return (0, UA.jsx)(Fm, {
        id: `baf2ApartTitle_${pt}`,
        title: Tt ? `${Pm}batApartConfirmTitle` : `${Pm}rxApartConfirmTitle`,
        body: Tt ? Ot : `${Pm}rxApartConfirmBody`,
        bodyParams: void 0 === ht ? void 0 : {
          cap: ht
        },
        yes: `${Pm}rxApart`,
        cancel: () => {
          et(!1)
        },
        confirm: () => {
          et(!1), bt()
        }
      })
    }

    function ym(tt) {
      let {
        mood: pt,
        big: ht
      } = tt;
      const Lt = gm[pt],
        Rt = [];
      return Lt.rows.forEach(((tt, pt) => {
        for (let ht = 0; ht < tt.length; ht++) "." !== tt[ht] && Rt.push((0, UA.jsx)("rect", {
          x: ht + 1,
          y: pt + 1,
          width: 1,
          height: 1,
          fill: "w" === tt[ht] ? "#8fd3ff" : Lt.colour
        }, `${ht},${pt}`))
      })), (0, UA.jsxs)("svg", {
        className: eR()("Baf2RxFace", {
          Big: ht,
          Alarm: "alarm" === pt
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, UA.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, UA.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Rt]
      })
    }

    function Nm(tt) {
      return hA(tt, "+").replace("+", "")
    }

    function wm(tt) {
      let {
        kind: pt,
        dims: ht,
        cap: Lt,
        disabled: Rt,
        compact: At,
        resize: bt
      } = tt;
      const {
        t: Ut
      } = (0, OR.A)(), {
        min: Gt,
        max: et
      } = sh(pt), kt = Math.min(Lt, et), mt = [`${Pm}rxWide`, `${Pm}rxTall`, `${Pm}rxDeep`], Tt = {
        w: String(ht[0]),
        h: String(ht[1]),
        d: String(ht[2]),
        blocks: String(AG(pt, ht))
      };
      return (0, UA.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, UA.jsx)("div", {
          className: "Baf2RxSteppers",
          children: ht.map(((tt, pt) => {
            const At = Lt => {
                const Rt = [ht[0], ht[1], ht[2]];
                Rt[pt] = tt + Lt, bt(Rt)
              },
              Tt = tt >= kt;
            return (0, UA.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, UA.jsx)("button", {
                type: "button",
                "aria-label": Ut(`${Pm}rxSmaller`),
                disabled: Rt || tt <= Gt,
                onClick: () => {
                  At(-1)
                },
                children: "\u2212"
              }), (0, UA.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [tt, (0, UA.jsx)("small", {
                  children: Ut(mt[pt])
                })]
              }), (0, UA.jsx)("button", {
                type: "button",
                "aria-label": Ut(`${Pm}rxBigger`),
                disabled: Rt || Tt,
                onClick: () => {
                  At(1)
                },
                children: Tt && Lt < et ? "\ud83d\udd12" : "+"
              })]
            }, mt[pt])
          }))
        }), !At && (0, UA.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === pt ? Ut(`${Pm}rxSizeLine`, {
            ...Tt,
            water: String(RG(ht))
          }) : Ut(`${Pm}batSizeLine`, Tt)
        })]
      })
    }

    function xm(tt) {
      let {
        on: pt,
        label: ht,
        disabled: Lt,
        locked: Rt,
        pending: At,
        toggle: bt
      } = tt;
      return (0, UA.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": pt,
        disabled: Lt,
        "aria-disabled": Rt || void 0,
        className: eR()("Baf2RxSwitch", {
          On: pt,
          Locked: Rt,
          Pending: At
        }),
        onClick: bt,
        children: [(0, UA.jsx)("span", {
          className: "Baf2RxKnob"
        }), ht]
      })
    }
    const Hm = "buildAFactory2Game:",
      Vm = .95;

    function cm(tt, pt) {
      return 0 !== (tt.baf2RxFlags & pt)
    }

    function zm(tt) {
      return "cryo" === tt ? bp.n : bp.r
    }

    function am(tt) {
      var pt, ht, Lt, Rt, At, bt, Ut, Gt, et;
      return tt.baf2RxCryo ? {
        sO: "cryo",
        usePerS: null !== (Rt = tt.baf2RxCryoUse) && void 0 !== Rt ? Rt : 0,
        needPerS: null !== (At = tt.baf2RxCryoNeed) && void 0 !== At ? At : 0,
        inPerS: null !== (bt = tt.baf2RxCryoIn) && void 0 !== bt ? bt : 0,
        stored: null !== (Ut = tt.baf2RxCryoStored) && void 0 !== Ut ? Ut : 0,
        makersShort: null !== (Gt = tt.baf2RxMixersShort) && void 0 !== Gt ? Gt : 0,
        waterBeside: null !== (et = tt.baf2RxWaterUse) && void 0 !== et ? et : 0,
        pct: tt.baf2RxWater
      } : {
        sO: "water",
        usePerS: null !== (pt = tt.baf2RxWaterUse) && void 0 !== pt ? pt : 0,
        needPerS: null !== (ht = tt.baf2RxWaterNeed) && void 0 !== ht ? ht : 0,
        inPerS: tt.baf2RxWaterIn,
        stored: tt.baf2RxWaterStored,
        makersShort: null !== (Lt = tt.baf2RxCondensersShort) && void 0 !== Lt ? Lt : 0,
        waterBeside: 0,
        pct: tt.baf2RxWater
      }
    }

    function Em(tt) {
      const pt = "running" === tt.baf2RxState || "idle" === tt.baf2RxState;
      return tt.baf2RxFormed && tt.baf2RxTarget !== tt.baf2RxThrottle && pt ? Sm(tt, tt.baf2RxTarget) : null
    }

    function Sm(tt, pt) {
      const [ht, Lt, Rt, , , , At, , bt] = tt.baf2RxStats, Ut = cm(tt, ut), Gt = am(tt), et = Gt.pct / 100, {
        gen: kt,
        out: mt,
        load: Tt
      } = function(tt, pt, ht, Lt) {
        const Rt = ht ? YU : 1,
          At = Math.min(tt.fuelHeat * Rt * Math.max(0, Math.min(1, pt)), tt.size * Rt);
        return {
          gen: At,
          out: At,
          load: yU(At, tt.cooling, Lt)
        }
      }({
        fuelHeat: ht,
        cooling: Lt,
        size: Rt
      }, pt / 100, Ut, et), Ot = wU(At || lU(...tt.baf2RxDims)), rt = tt.baf2RxHeat, ft = Math.abs(Tt - rt), Kt = function(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bp.r;
        const At = ht ? YU : 1,
          bt = Math.min(tt.fuelHeat * At * pt / 100, tt.size * At),
          Ut = bt,
          Gt = tt.fuelHeat * At,
          et = tt.cooling * ZU(Lt.pct / 100),
          kt = Gt > 0 && et < tt.size * At ? Math.floor(100 * et / Gt) : 100,
          mt = bt * Rt - Lt.inPerS;
        return {
          out: Ut,
          hotAbove: kt >= 100 ? null : Math.max(0, kt),
          waterSecs: Lt.pct >= 100 && mt > 1e-6 ? Math.max(0, Lt.stored) / mt : null
        }
      }({
        fuelHeat: ht,
        cooling: Lt,
        size: Rt
      }, pt, Ut, {
        pct: Gt.pct,
        inPerS: Gt.inPerS,
        stored: Gt.stored
      }, zm(Gt.sO));
      return {
        pct: pt,
        out: mt,
        coolPerS: kt * zm(Gt.sO),
        pelletsPerMin: bt > 0 ? mt / bt * 60 : 0,
        settle: Tt,
        settleS: ft > 2 ? Ot * Math.log(ft / 2) : 0,
        overheatS: Tt > 100 && rt < 100 ? Ot * Math.log((Tt - rt) / (Tt - 100)) : null,
        hotAbove: Kt.hotAbove,
        coolantSecs: Kt.waterSecs
      }
    }

    function Jm(tt) {
      return tt.baf2RxThrottle <= 0 && "running" !== tt.baf2RxState ? 0 : Sm(tt, tt.baf2RxTarget).pelletsPerMin / 60
    }

    function tT(tt, pt) {
      if (tt <= 0 || pt <= 0) return 0;
      const ht = tt / pt;
      return ht < .25 ? 1 : ht < .5 ? 2 : ht < .8 ? 3 : 4
    }

    function pT(tt, pt) {
      const ht = {};
      for (const [Lt, Rt] of Object.entries(pt.params)) ht[Lt] = "time" === Lt ? AA(tt, Rt) : "amount" === Lt ? bG(Rt) : String(Math.round(Rt));
      return tt(pt.key, ht)
    }

    function hT(tt, pt) {
      return {
        key: `${Hm}${tt}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: pt
      }
    }

    function LT(tt) {
      var pt;
      const ht = cm(tt, ut),
        Lt = "running" === tt.baf2RxState,
        Rt = cU(tt),
        At = tt.baf2RxHeat;
      var bt;
      if (Lt && At > IU) return {
        key: null !== (bt = Rt.fix) && void 0 !== bt ? bt : `${Hm}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Ut = Lt ? Sm(tt, tt.baf2RxTarget).coolantSecs : null,
        Gt = "cryo" === am(tt).sO;
      if (null !== Ut && Ut >= 1 && Ut <= 30) return hT(Gt ? "rxWarnCryo" : "rxWarnWater", "bad");
      const et = CU(lU(...tt.baf2RxDims)).waste,
        kt = Lt ? tG(tt, et, Jm(tt)).fullInS : null;
      if (null !== kt && kt <= 120 && tt.baf2RxWaste >= .5 * et) return hT("rxWarnWaste", "warn");
      if (null !== Ut && Ut >= 1) return hT(Gt ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Ut
      });
      const mt = "noWater" === tt.baf2RxState && At > IU;
      if (tt.baf2RxDamage >= 1 && !mt) return hT("rxDamagedHeals", "warn", {
        pct: tt.baf2RxDamage
      });
      if (tt.baf2RxCryoCut) return hT("rxFix_cryoCut", "warn");
      const Tt = am(tt);
      if ("noWater" === tt.baf2RxState && "cryo" === Tt.sO) return hT("noWater" === tt.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Ot = Rt.fix === `${Hm}rxFix_scramCool` || "idle" === tt.baf2RxState && tt.baf2RxTarget <= 0;
      if (Ot && tt.baf2RxFuel <= 0) return hT("rxFix_noFuel", "warn");
      if (Ot && tt.baf2RxWaterIn <= 0 && (null !== (pt = tt.baf2RxCryoIn) && void 0 !== pt ? pt : 0) <= 0) return hT("rxFix_noWater", "warn");
      const rt = Rt.fix === `${Hm}rxFix_scramCool` ? aU(tt) : null;
      if (null !== rt) return {
        key: rt.key,
        params: {
          amount: rt.amount
        },
        tone: "info"
      };
      if ("running" !== tt.baf2RxState && "idle" !== tt.baf2RxState && null !== Rt.fix) return {
        key: Rt.fix,
        params: {},
        tone: "scram" === tt.baf2RxState ? "info" : mt ? "bad" : "warn"
      };
      var ft;
      if ("idle" === tt.baf2RxState && tt.baf2RxTarget <= 0) return {
        key: null !== (ft = Rt.fix) && void 0 !== ft ? ft : `${Hm}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Kt = tt.baf2RxCryoStarved;
      if ("cryo" === Tt.sO && Kt && Tt.needPerS > 0 && Tt.usePerS < Vm * Tt.needPerS) return hT("noWater" === Kt ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const it = "cryo" === Tt.sO,
        qt = Tt.needPerS > 0 && Tt.usePerS < Vm * Tt.needPerS;
      if (it ? qt || Tt.makersShort > 0 && Tt.pct < 100 : Tt.pct < 100) {
        const pt = it && qt ? Math.floor(100 * Tt.usePerS / Tt.needPerS) : Math.min(100, Tt.pct);
        if (Tt.makersShort > 0) {
          return hT(`${it?"rxCryoShortLine":"rxWaterShortLine"}${1===Tt.makersShort?"One":""}${!it&&tt.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: pt,
            count: Tt.makersShort
          })
        }
        return hT(it ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: pt
        })
      }
      const ot = function(tt) {
        const [pt, ht, Lt] = tt.baf2RxStats, Rt = am(tt), At = NU({
          fuelHeat: pt,
          cooling: ht,
          size: Lt
        }, "cryo" === Rt.sO ? bp.c : 1, !0);
        return Math.max(0, At * zm(Rt.sO) - Rt.inPerS)
      }(tt);
      if (ht && ot > 0) return hT("cryo" === Tt.sO ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(ot)
      });
      if (At >= nU) return hT("rxHotLine", "warn");
      const It = Sm(tt, tt.baf2RxTarget);
      var Qt;
      if (null !== It.overheatS) return hT("rxWillOverheat", "bad", {
        pct: tt.baf2RxTarget,
        time: It.overheatS,
        safe: null !== (Qt = It.hotAbove) && void 0 !== Qt ? Qt : 100
      });
      if (Math.abs(It.settle - At) >= 3) return hT("rxSettling", "info", {
        pct: tt.baf2RxTarget,
        heat: Math.round(It.settle),
        time: It.settleS
      });
      const Yt = aU(tt);
      if (null !== Yt) return {
        key: Yt.key,
        params: {
          amount: Yt.amount
        },
        tone: "info"
      };
      const Bt = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== pt && ("running" !== pt || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === tt.rods ? `${xU}rxLimitNoRods` : `${xU}rxLimit_${FU(tt)}`
      }({
        rods: tt.baf2RxStats[3],
        ...zU(tt)
      }, tt.baf2RxState, tt.baf2RxOut >= Vm * tt.baf2RxMaxNow, !1);
      if (Bt === `${Hm}rxLimit_size`) {
        const [pt, , ht, Lt] = tt.baf2RxStats, Rt = Lt > 0 && pt > 0 ? Math.ceil(ht / (pt / Lt) - 1e-9) : Lt, At = tt.baf2RxDims.every((tt => tt >= sh("reactor").max));
        if (Rt < Lt) return hT(At ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Rt,
          have: Lt
        });
        if (At) return hT("rxLimit_sizeMax", "info")
      }
      return null !== Bt ? {
        key: Bt,
        params: {},
        tone: "info"
      } : hT("rxSteady", "ok", {
        pct: tt.baf2RxTarget
      })
    }

    function RT(tt) {
      var pt;
      if (tt.melted) return hT("rxMeltedBody", "bad");
      if (-1 === tt.bad) return hT("rxFix_noRoom", "warn");
      if (tt.bad > 0) return hT(1 === tt.bad ? "rxBadOne" : "rxBad", "warn", {
        count: tt.bad
      });
      if (tt.left > 0) {
        const pt = 1 === tt.left ? "One" : "";
        return hT(tt.canFill ? `rxPlanLeft${pt}` : `rxPlanLeftNoFill${pt}`, "info", {
          count: tt.left
        })
      }
      if (0 === tt.rods) return hT("rxLimitNoRods", "warn");
      const ht = null !== (pt = tt.idle) && void 0 !== pt ? pt : 0;
      return ht > 0 ? hT(1 === ht ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: ht
      }) : hT("rxPlanReady", "ok")
    }

    function AT(tt) {
      return Math.floor(Math.max(0, tt[1] - 1) / 2)
    }

    function bT(tt) {
      if (tt >= dU && tt < WU) {
        const pt = tt - dU;
        return {
          key: 0 === pt ? `${Hm}rxWhy_rodAlone` : 1 === pt ? `${Hm}rxWhy_rodOne` : `${Hm}rxWhy_rod`,
          params: {
            count: String(pt),
            heat: String(TU * (1 + OU * pt))
          }
        }
      }
      return tt === WU ? {
        key: `${Hm}rxWhy_channel`,
        params: {
          amount: String(fU)
        }
      } : tt === uU ? {
        key: `${Hm}rxWhy_deadChannel`,
        params: {}
      } : tt === PU ? {
        key: `${Hm}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Hm}rxWhy_core`,
        params: {}
      }
    }
    const UT = "buildAFactory2Game:";

    function GT(tt, pt) {
      return 0 !== (tt.baf2RxFlags & pt)
    }

    function eT(tt) {
      let {
        status: pt,
        pending: ht,
        store: Lt,
        explain: Rt
      } = tt;
      const {
        t: At
      } = (0, OR.A)(), bt = GT(pt, Wt), Ut = pt.baf2RxTarget, Gt = pt.baf2RxThrottle, et = function(tt) {
        return {
          press: () => {
            tt.throttlePress()
          },
          drag: pt => {
            tt.throttleDrag(pt)
          },
          release: () => {
            tt.throttleRelease()
          }
        }
      }(Lt), kt = null === (mt = Sm(pt, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, mt - 10),
        red: mt
      };
      var mt;
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2RxThrottle", {
          Off: bt
        }),
        onClick: () => {
          bt && Rt(`${UT}rxWhy_startFirst`)
        },
        children: [(0, UA.jsx)("span", {
          className: "HideNarrow",
          children: At(`${UT}rxThrottle`)
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, UA.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Ut,
            disabled: bt,
            style: bt ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": At(`${UT}rxThrottle`),
            onPointerDown: () => {
              et.press();
              const tt = () => {
                window.removeEventListener("pointerup", tt), window.removeEventListener("pointercancel", tt), et.release()
              };
              window.addEventListener("pointerup", tt), window.addEventListener("pointercancel", tt)
            },
            onKeyUp: et.release,
            onChange: tt => {
              et.drag(Number(tt.target.value))
            }
          }), (0, UA.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${kt.amber}%, #ffb020 ${kt.amber}% ${kt.red}%, #ff3b30 ${kt.red}%)`
            },
            "aria-hidden": "true"
          }), (0, UA.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Gt}% + ${8*(1-Gt/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, UA.jsxs)("b", {
          children: [`${Ut}%`, (0, UA.jsx)("i", {
            className: eR()("Baf2RxPendingDot", {
              On: ht
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function kT(tt) {
      let {
        status: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), Lt = Sm(pt, pt.baf2RxTarget), Rt = am(pt).sO, At = ht("cryo" === Rt ? `${UT}rxRateCryo` : `${UT}rxRateWater`, {
        rate: Nm(Lt.coolPerS)
      }), bt = ht(`${UT}rxChain`, {
        pct: String(pt.baf2RxTarget),
        out: bG(Lt.out),
        heat: String(Math.round(Lt.settle)),
        coolant: At
      }), Ut = null !== Lt.coolantSecs ? Lt.coolantSecs >= 1 ? ht("cryo" === Rt ? `${UT}rxThrottleCryoOut` : `${UT}rxThrottleWaterOut`, {
        time: AA(ht, Lt.coolantSecs)
      }) : ht("cryo" === Rt ? `${UT}rxThrottleCryoDry` : `${UT}rxThrottleWaterDry`) : null;
      return (0, UA.jsxs)("p", {
        className: "Baf2RxChain",
        children: [bt, null !== Ut ? (0, UA.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Ut]
        }) : (0, UA.jsxs)("span", {
          children: [" \xb7 ", ht(`${UT}rxChainPellets`, {
            amount: UG(Lt.pelletsPerMin)
          })]
        })]
      })
    }

    function mT(tt) {
      let {
        view: pt,
        store: ht,
        explain: Rt,
        explainOnce: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), {
        status: Ut
      } = pt, [Gt, et] = (0, Lt.useState)(!1), kt = GT(Ut, Wt), Tt = GT(Ut, ut), Ot = !GT(Ut, Ft), rt = Ut.baf2RxHeat > 100;
      return (0, UA.jsxs)(UA.Fragment, {
        children: [(0, UA.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, UA.jsx)(eT, {
            status: Ut,
            pending: pt.throttlePending,
            store: ht,
            explain: Rt
          }), (0, UA.jsx)(xm, {
            on: Tt,
            label: Tt ? bt(`${UT}rxOdLeft`, {
              time: AA(bt, Ut.baf2RxOdLeft)
            }) : bt(`${UT}rxOverdrive`),
            locked: Ot,
            pending: 0 !== (pt.pendingFlags & ut),
            toggle: () => {
              Ot ? Rt(`${UT}rxOverdriveTier`, {
                amount: String(mt(13))
              }) : Tt ? ht.setFlag(ut, !1) : pt.odConfirmed ? ht.setFlag(ut, !0) : et(!0)
            }
          }), kt || pt.startGuard ? (0, UA.jsx)(Rb.q, {
            disabled: pt.busy.has("start") || pt.startGuard,
            onClick: () => {
              ht.tap("start", (() => {
                ht.setFlag(Wt, !1)
              }))
            },
            children: bt(pt.startGuard ? `${UT}rxStarting` : `${UT}rxStart`)
          }) : (0, UA.jsx)("span", {
            className: eR()("Baf2RxScram", {
              Pulse: rt
            }),
            children: (0, UA.jsx)(Rb.J, {
              onClick: () => {
                ht.shutDown()
              },
              children: bt(`${UT}rxScram`)
            })
          })]
        }), (0, UA.jsx)(kT, {
          status: Ut
        }), Gt && (0, UA.jsx)(Fm, {
          id: "baf2RxOdTitle",
          title: `${UT}rxOdConfirmTitle`,
          body: `${UT}rxOdConfirmBody`,
          yes: `${UT}rxOdConfirm`,
          cancel: () => {
            et(!1)
          },
          confirm: () => {
            et(!1), ht.tap("odConfirm", (() => {
              ht.confirmOverdrive(), ht.setFlag(ut, !0)
            })), At(`${UT}rxWhy_overdrive`)
          }
        })]
      })
    }

    function TT(tt) {
      let {
        view: pt,
        store: ht,
        keepSize: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), {
        status: At
      } = pt;
      return (0, UA.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, UA.jsx)(wm, {
          kind: "reactor",
          dims: pt.dims,
          cap: At.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: tt => {
            ht.resize(tt)
          }
        }), Lt ? (0, UA.jsx)(Rb.h, {
          onClick: Lt,
          children: Rt(`${UT}rxKeepSize`)
        }) : (0, UA.jsxs)(UA.Fragment, {
          children: [(0, UA.jsx)(xm, {
            on: pt.guide,
            label: Rt(`${UT}rxGuide`),
            toggle: () => {
              ht.toggleGuide()
            }
          }), GT(At, vt) && (0, UA.jsx)(xm, {
            on: pt.starter,
            label: Rt(`${UT}rxStarter`),
            toggle: () => {
              ht.toggleStarter()
            }
          }), (0, UA.jsx)(Wm, {
            status: At,
            store: ht,
            busy: pt.busy.has("fill")
          })]
        })]
      })
    }

    function OT(tt) {
      let {
        need: pt,
        kind: ht = "reactor",
        explain: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), At = pt.length <= 3, bt = pt.reduce(((tt, pt) => {
        let [, ht] = pt;
        return tt + ht
      }), 0);
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2RxParts", {
          Compact: !At
        }),
        onClick: () => {
          Lt("battery" === ht ? `${UT}batWhy_store` : `${UT}rxShellHint`)
        },
        children: [bt > 0 && (0, UA.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === bt ? Rt(`${UT}rxBlocksOne`) : Rt(`${UT}rxBlocks`, {
            blocks: String(bt)
          })
        }), 0 === pt.length ? (0, UA.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Rt("battery" === ht ? `${UT}batPartsDone` : `${UT}rxShellDone`)
        }) : SU(pt).map((tt => {
          let [pt, ht, Lt] = tt;
          const bt = function(tt) {
            const pt = LG[tt];
            if (void 0 === pt) return null;
            const [ht, Lt, Rt] = pG[pt].colour.map((tt => Math.round(255 * tt)));
            return `rgb(${ht}, ${Lt}, ${Rt})`
          }(pt);
          return (0, UA.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, yR.f)(Rt, pt),
            children: [(0, UA.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === bt ? {
                visibility: "hidden"
              } : {
                background: bt
              },
              title: Rt(`${UT}rxShopGhost`)
            }), (0, UA.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, UA.jsx)(fR.e, {
                itemName: pt,
                amount: 0
              })
            }), (0, UA.jsx)("span", {
              className: "Baf2RxChipName",
              children: At ? `${ht} ${Ut=(0,yR.f)(Rt,pt),Ut.replace(/^(Reactor|Battery) (?=\S)/,"")}` : ht
            }), Lt >= ht ? (0, UA.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, UA.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: At ? Rt(`${UT}rxShopShort`, {
                count: String(ht - Lt)
              }) : "\u2212" + (ht - Lt)
            })]
          }, pt);
          var Ut
        }))]
      })
    }
    const rT = "buildAFactory2Game:";

    function fT(tt) {
      var pt, ht, Rt, At, bt, Ut, Gt;
      let {
        store: et,
        close: kt
      } = tt;
      const {
        t: mt
      } = (0, OR.A)(), Tt = Kb(), Ot = nm(et), {
        explained: rt,
        explain: ft
      } = Cm("baf2RxExplained"), Kt = (0, Lt.useCallback)(((tt, pt) => {
        ft(mt(tt, pt))
      }), [ft, mt]), it = null === Ot || void 0 === Ot ? void 0 : Ot.status, qt = !0 === (null === it || void 0 === it ? void 0 : it.baf2BatReadOnly), ot = tt => {
        it && Tt.send(st, dt(it.baf2BatAt, tt))
      }, [It, Qt, Yt] = null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.dims) && void 0 !== pt ? pt : [0, 0, 0], Bt = bG(null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.capacity) && void 0 !== ht ? ht : 0), Dt = !0 === (null === it || void 0 === it ? void 0 : it.baf2BatFormed), Mt = null !== (Rt = null === it || void 0 === it ? void 0 : it.baf2BatStored) && void 0 !== Rt ? Rt : 0, Ct = Math.max(1, null !== (At = null === it || void 0 === it ? void 0 : it.baf2BatIslandCap) && void 0 !== At ? At : 1), jt = Math.min(100, 100 * Mt / Ct), lt = null === it || void 0 === it ? void 0 : it.baf2BatNetPerS, Xt = function(tt, pt, ht) {
        return ht > 0 && pt >= ht ? "full" : void 0 !== tt && tt >= .05 ? "charging" : void 0 !== tt && tt <= -.05 && pt > 0 ? "draining" : "steady"
      }(lt, Mt, null !== (bt = null === it || void 0 === it ? void 0 : it.baf2BatIslandCap) && void 0 !== bt ? bt : 0), Wt = null !== (Ut = null === it || void 0 === it ? void 0 : it.baf2BatMadePerS) && void 0 !== Ut ? Ut : 0, ut = null !== (Gt = null === it || void 0 === it ? void 0 : it.baf2BatUsedPerS) && void 0 !== Gt ? Gt : 0;
      let Pt, gt = {},
        Ft = "info";
      if (it)
        if (Dt) "charging" === Xt ? (Pt = `${rT}batLine_charging`, gt = {
          time: AA(mt, (Ct - Mt) / Math.max(.05, null !== lt && void 0 !== lt ? lt : 0))
        }, Ft = "ok") : "draining" === Xt ? (Pt = `${rT}batLine_draining`, gt = {
          time: AA(mt, Mt / Math.max(.05, -(null !== lt && void 0 !== lt ? lt : 0)))
        }, Ft = "warn") : Pt = "full" === Xt ? `${rT}batLine_full` : Mt <= 0 && ut > 0 ? `${rT}batLine_empty` : `${rT}batLine_steady`;
        else {
          var nt;
          const tt = RT({
            left: it.baf2BatNeed.reduce(((tt, pt) => {
              let [, ht] = pt;
              return tt + ht
            }), 0),
            bad: it.baf2BatBad,
            rods: 1,
            canFill: !0 === it.baf2BatCanFill,
            melted: !1
          });
          Pt = tt.key, gt = {
            count: String(null !== (nt = tt.params.count) && void 0 !== nt ? nt : 0)
          }, Ft = tt.tone
        }
      else Pt = `${rT}batLine_steady`;
      const vt = Math.max(Wt, ut, 1);
      return (0, UA.jsx)(Lb.b, {
        close: kt,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, UA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, UA.jsx)(fR.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, UA.jsxs)("div", {
                children: [(0, UA.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: mt(`${rT}batTitle`)
                }), it && (0, UA.jsxs)("p", {
                  className: eR()("Baf2RxSubtitle", {
                    good: Dt && "charging" === Xt,
                    warn: Dt && "draining" === Xt
                  }),
                  children: [It, "\xd7", Qt, "\xd7", Yt, " \xb7 ", mt(Dt ? `${rT}batState_${Xt}` : `${rT}rxSubPlanShort`)]
                })]
              })]
            }), (0, UA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [it && !qt && (0, UA.jsx)(Zm, {
                kind: "battery",
                cap: Dt ? Bt : void 0,
                busy: null === Ot || void 0 === Ot ? void 0 : Ot.busy.has("apart"),
                apart: () => {
                  et.tap("apart", (() => {
                    ot("apart")
                  }))
                }
              }), (0, UA.jsx)(Rb.k, {
                onClick: kt
              })]
            })]
          }), Ot && it && (0, UA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, UA.jsxs)("div", {
              className: eR()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Dt
              }),
              children: [(0, UA.jsx)(Bm, {
                kind: "Power",
                label: mt(`${rT}batMade`),
                number: Dt ? `\u26a1 ${bG(Wt)}/s` : "\u2014",
                note: mt(`${rT}batMadeNote`),
                share: Dt ? Wt / vt : void 0,
                onExplain: () => {
                  Kt(`${rT}batWhy_made`)
                }
              }), (0, UA.jsx)(Dm, {
                kind: "Power",
                step: Dt ? tT(Wt, vt) : 0,
                planned: !Dt
              }), (0, UA.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Kt(`${rT}batWhy_store`)
                },
                children: [(0, UA.jsx)(Mm, {
                  max: 100,
                  bands: [{
                    upTo: Dt ? jt : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, UA.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, UA.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Dt ? mt(`${rT}batStoredOf`, {
                      amount: bG(Mt),
                      cap: bG(it.baf2BatIslandCap)
                    }) : mt(`${rT}batWillHold`, {
                      cap: Bt
                    })
                  }), (0, UA.jsx)("span", {
                    children: mt(`${rT}batAdds`, {
                      cap: Bt
                    })
                  }), Dt && (0, UA.jsx)("small", {
                    children: mt(`${rT}batBreakNote`, {
                      cap: Bt
                    })
                  })]
                })]
              }), (0, UA.jsx)(Dm, {
                kind: "Power",
                step: Dt ? tT(ut, vt) : 0,
                planned: !Dt
              }), (0, UA.jsx)(Bm, {
                kind: "Power",
                label: mt(`${rT}batUsed`),
                number: Dt ? `\u26a1 ${bG(ut)}/s` : "\u2014",
                note: mt(`${rT}batUsedNote`),
                share: Dt ? ut / vt : void 0,
                onExplain: () => {
                  Kt(`${rT}batWhy_used`)
                }
              })]
            }), (0, UA.jsx)(jm, {
              text: mt(Pt, gt),
              tone: Ft,
              explained: rt
            }), qt ? (0, UA.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: mt(`${rT}rxNotYours`)
            }) : !Dt && (0, UA.jsxs)(UA.Fragment, {
              children: [(0, UA.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, UA.jsx)(wm, {
                  kind: "battery",
                  dims: Ot.dims,
                  cap: it.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: tt => {
                    et.resize(tt)
                  }
                }), (0, UA.jsx)(xm, {
                  on: Ot.guide,
                  label: mt(`${rT}rxGuide`),
                  toggle: () => {
                    et.toggleGuide()
                  }
                }), it.baf2BatCanFill && (0, UA.jsx)(Rb.m, {
                  disabled: !JU("battery", it.baf2BatNeed) || Ot.busy.has("fill"),
                  onClick: () => {
                    et.tap("fill", (() => {
                      ot("fill")
                    }))
                  },
                  children: mt(`${rT}rxFill`)
                })]
              }), (0, UA.jsx)(OT, {
                need: it.baf2BatNeed,
                kind: "battery",
                explain: Kt
              })]
            })]
          })]
        })
      })
    }
    const KT = "buildAFactory2Game:",
      iT = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function qT(tt, pt) {
      return tt === sU ? null : pt ? "#4a4440" : tt < WU ? iT[tt - dU] : tt === WU ? "#3fd0f0" : tt === uU ? "#2c3e4c" : "#55585e"
    }

    function oT(tt) {
      let {
        inner: pt,
        looks: ht,
        layer: Lt,
        setLayer: Rt,
        glow: At,
        melted: bt,
        explain: Ut
      } = tt;
      const {
        t: Gt
      } = (0, OR.A)(), [et, kt, mt] = pt, Tt = Math.max(0, Math.min(kt - 1, Lt)), Ot = [];
      for (let ft = 0; ft < mt; ft++)
        for (let tt = 0; tt < et; tt++) {
          var rt;
          const pt = null !== (rt = ht[(Tt * mt + ft) * et + tt]) && void 0 !== rt ? rt : sU,
            Lt = qT(pt, bt),
            Rt = pt >= dU && pt < WU;
          Ot.push(null === Lt ? (0, UA.jsx)("circle", {
            cx: tt + .5,
            cy: ft + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${tt},${ft}`) : (0, UA.jsx)("rect", {
            x: tt + .06,
            y: ft + .06,
            width: .88,
            height: .88,
            fill: Lt,
            opacity: Rt && !bt ? .5 + .5 * At : 1,
            onClick: tt => {
              tt.stopPropagation();
              const ht = bT(pt);
              Ut(ht.key, ht.params)
            }
          }, `${tt},${ft}`))
        }
      return (0, UA.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, UA.jsx)("svg", {
          className: eR()("Baf2RxMapGrid", {
            Melted: bt
          }),
          viewBox: `0 0 ${Math.max(1,et)} ${Math.max(1,mt)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Gt(`${KT}rxWhy_core`),
          onClick: () => {
            Ut(`${KT}rxWhy_core`, {})
          },
          children: Ot
        }), kt > 1 && (0, UA.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, UA.jsx)("button", {
            type: "button",
            "aria-label": Gt(`${KT}rxLayerDown`),
            disabled: Tt <= 0,
            onClick: () => {
              Rt(Tt - 1)
            },
            children: "\u25bc"
          }), (0, UA.jsxs)("span", {
            children: [(0, UA.jsx)("span", {
              className: "HideNarrow",
              children: Gt(`${KT}rxLayer`, {
                n: String(Tt + 1),
                of: String(kt)
              })
            }), (0, UA.jsx)("span", {
              className: "ShowNarrow",
              children: Gt(`${KT}rxLayerShort`, {
                n: String(Tt + 1),
                of: String(kt)
              })
            })]
          }), (0, UA.jsx)("button", {
            type: "button",
            "aria-label": Gt(`${KT}rxLayerUp`),
            disabled: Tt >= kt - 1,
            onClick: () => {
              Rt(Tt + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const IT = "buildAFactory2Game:",
      QT = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: QU,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: VU,
        kind: "red"
      }],
      YT = [50, QU, 100];

    function BT(tt) {
      let {
        stats: pt,
        t: ht,
        explain: Lt
      } = tt;
      const Rt = FU(pt),
        At = Math.max(1, pt.fuelHeat, pt.cooling, pt.size),
        bt = [
          ["fuel", `${IT}rxBarRods`, pt.fuelHeat],
          ["cooling", `${IT}rxBarCooling`, pt.cooling],
          ["size", `${IT}rxBarSize`, pt.size]
        ];
      return (0, UA.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Lt(`${IT}rxWhy_bars`)
        },
        children: [(0, UA.jsx)("span", {
          className: "Baf2RxMostLine",
          children: ht(`${IT}rxMost`, {
            amount: bG(Math.min(pt.fuelHeat, pt.cooling, pt.size))
          })
        }), (0, UA.jsx)("span", {
          className: "Baf2RxMostBars",
          children: bt.map((tt => {
            let [pt, Lt, bt] = tt;
            return (0, UA.jsxs)("span", {
              className: eR()("Baf2RxMostBar", pt, {
                Low: pt === Rt
              }),
              children: [(0, UA.jsx)("small", {
                children: ht(Lt)
              }), (0, UA.jsx)("i", {
                children: (0, UA.jsx)("b", {
                  style: {
                    width: 100 * bt / At + "%"
                  }
                })
              })]
            }, pt)
          }))
        })]
      })
    }

    function DT(tt) {
      var pt;
      let {
        view: ht,
        heat: Rt,
        settle: At,
        settleLine: bt,
        settleBad: Ut,
        explain: Gt
      } = tt;
      const {
        t: et
      } = (0, OR.A)(), {
        status: kt
      } = ht, mt = kt.baf2RxAt.join(","), [Tt, Ot] = (0, Lt.useState)((() => AT(ht.inner)));
      (0, Lt.useEffect)((() => {
        Ot(AT(ht.inner))
      }), [mt, ht.inner[1]]);
      const rt = null !== (pt = ht.plan) && void 0 !== pt ? pt : zU(kt),
        ft = ht.plan ? ht.plan.powerPerUnit : kt.baf2RxStats[8],
        Kt = null === Rt ? null : "alarm" === (it = HU(kt)) ? "red" : "hot" === it ? "hot" : "warm" === it ? "warm" : "cold";
      var it;
      const qt = !kt.baf2RxFormed && function(tt, pt) {
          return 0 !== (tt.baf2RxFlags & pt)
        }(kt, Pt),
        ot = kt.baf2RxDamage,
        It = kt.baf2RxDamageTrend;
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2RxCore", null !== Kt && void 0 !== Kt ? Kt : "plan"),
        children: [(0, UA.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, UA.jsx)(oT, {
            inner: ht.inner,
            looks: ht.looks,
            layer: Tt,
            setLayer: Ot,
            glow: kt.baf2RxFormed ? kt.baf2RxThrottle / 100 : 1,
            melted: qt,
            explain: Gt
          }), (0, UA.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Gt(`${IT}rxWhy_heat`)
            },
            children: [null !== Rt ? (0, UA.jsxs)(UA.Fragment, {
              children: [(0, UA.jsx)("b", {
                children: et(`${IT}rxHeatPct`, {
                  pct: String(Rt)
                })
              }), (0, UA.jsx)("span", {
                className: eR()("Baf2RxBand", Kt),
                children: et(`${IT}rxBand_${Kt}`)
              })]
            }) : (0, UA.jsx)("b", {
              children: et(`${IT}rxHeat`)
            }), null !== bt && (0, UA.jsx)("span", {
              className: eR()("Baf2RxSettle", {
                Bad: Ut
              }),
              children: bt
            }), ot >= 1 && (0, UA.jsxs)("span", {
              className: eR()("Baf2RxDamage", It),
              children: [et(`${IT}rxDamageLine`, {
                pct: String(ot)
              }), " \xb7 ", et(`${IT}rxDamage_${It}`), (0, UA.jsx)("i", {
                children: (0, UA.jsx)("b", {
                  style: {
                    width: `${Math.min(100,ot)}%`
                  }
                })
              })]
            })]
          }), (0, UA.jsx)(Mm, {
            max: VU,
            bands: QT,
            ticks: YT,
            now: Rt,
            settle: At,
            settleTone: Ut ? "bad" : null,
            onExplain: () => {
              Gt(`${IT}rxWhy_heat`)
            }
          })]
        }), (0, UA.jsx)(BT, {
          stats: rt,
          t: et,
          explain: Gt
        }), ft > 0 && (0, UA.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Gt(`${IT}rxWhy_perPellet`)
          },
          children: et(`${IT}rxPerPellet`, {
            amount: bG(ft)
          })
        })]
      })
    }

    function MT(tt, pt) {
      var ht;
      if (!tt.baf2RxStore) return {
        note: pt(`${IT}rxUpTo`, {
          amount: bG(tt.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Lt, Rt] = tt.baf2RxStore, At = Rt > 0 ? Lt / Rt : 0, bt = String(Math.floor(100 * At)), Ut = null !== (ht = tt.baf2RxStoreNetPerS) && void 0 !== ht ? ht : 0, Gt = function(tt) {
        var pt, ht;
        const [Lt, Rt] = null !== (pt = tt.baf2RxStore) && void 0 !== pt ? pt : [0, 0], At = null !== (ht = tt.baf2RxStoreNetPerS) && void 0 !== ht ? ht : 0;
        return Rt > 0 && Lt >= Rt - 1 ? "running" === tt.baf2RxState ? `${Hm}rxStoreFull` : `${Hm}rxStoreFullOnly` : At > .05 ? `${Hm}rxStoreLine` : At < -.05 ? "running" === tt.baf2RxState ? `${Hm}rxStoreUsesMore` : `${Hm}rxStoreDraining` : `${Hm}rxStorePct`
      }(tt);
      return {
        note: pt(Gt, Gt === `${IT}rxStoreLine` ? {
          pct: bt,
          time: AA(pt, (Rt - Lt) / Ut)
        } : {
          pct: bt
        }),
        share: At
      }
    }

    function CT(tt) {
      let {
        view: pt,
        explain: ht,
        preview: Lt
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), {
        status: At
      } = pt, bt = CU(lU(...pt.dims)), Ut = Jm(At), Gt = Math.min(Math.round(At.baf2RxFuel), bt.fuel), et = "running" === At.baf2RxState, kt = et ? tT(At.baf2RxOut, At.baf2RxMaxNow) : 0, mt = function(tt, pt, ht) {
        const Lt = am(tt),
          Rt = "cryo" === Lt.sO,
          At = ht ? ht.coolantSecs : Lt.pct >= 100 && tt.baf2RxOut >= 1 ? Sm(tt, tt.baf2RxThrottle).coolantSecs : null;
        let bt, Ut = !1;
        if (Lt.pct < 100) {
          const ht = 1 === Lt.makersShort,
            At = !Rt && tt.baf2RxCryoOpen ? "OrCryo" : "";
          bt = Lt.makersShort > 0 ? pt(Rt ? `${IT}rxCryoAddMixer${ht?"":"s"}` : `${IT}rxWaterAddCondenser${ht?"":"s"}${At}`, {
            count: String(Lt.makersShort)
          }) : pt(`${IT}rxWaterNeeds`, {
            rate: Nm(Lt.needPerS)
          })
        } else if (null !== At) bt = pt(`${IT}rxWaterRunsOut`, {
          time: AA(pt, At)
        });
        else if (Lt.waterBeside > 0) bt = pt(`${IT}rxCryoPlusWater`, {
          rate: Nm(Lt.waterBeside)
        });
        else {
          const tt = function(tt) {
            return tt.inPerS <= 0 ? "rxWaterNoSupply" : tt.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Lt);
          Ut = "rxWaterNoSupply" === tt, bt = pt(`${IT}${tt}`, {
            amount: bG(Lt.stored)
          })
        }
        return {
          kind: Rt ? "Cryo" : "Water",
          label: pt(Rt ? `${IT}rxCryo` : `${IT}rxWater`),
          number: `${Nm(Lt.usePerS)}/s`,
          preview: ht ? `${Nm(ht.coolPerS)}/s` : null,
          note: bt,
          tone: "noWater" === tt.baf2RxState ? "danger" : Ut ? "warn" : (Gt = Lt.pct, et = At, Gt < 100 ? "danger" : null === et ? null : et < 300 ? "danger" : "warn"),
          share: Lt.pct / 100,
          why: Rt ? `${IT}rxWhy_cryo` : `${IT}rxWhy_water`,
          short: Lt.pct < 100
        };
        var Gt, et
      }(At, Rt, Lt), Tt = tG(At, bt.waste, Ut), Ot = MT(At, Rt), rt = Sm(At, At.baf2RxTarget), ft = et && Math.abs(rt.settle - At.baf2RxHeat) >= 3, Kt = Lt ? Lt.pelletsPerMin / 60 : null;
      return (0, UA.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UA.jsx)(Bm, {
            kind: "Fuel",
            label: Rt(`${IT}rxFuel`),
            number: String(Gt),
            preview: null !== Kt && Kt > 0 && At.baf2RxFuel > 0 ? AA(Rt, At.baf2RxFuel / Kt) : null,
            note: At.baf2RxFuel <= 0 ? Rt(`${IT}rxFuelEmpty`) : Ut > 0 ? Rt(`${IT}rxFuelLeft`, {
              time: AA(Rt, At.baf2RxFuel / Ut)
            }) : Rt(1 === Gt ? `${IT}rxFuelPellet` : `${IT}rxFuelPellets`),
            tone: "noFuel" === At.baf2RxState ? "danger" : At.baf2RxFuel < 2 ? "warn" : null,
            share: At.baf2RxFuel / bt.fuel,
            onExplain: () => {
              ht(`${IT}rxWhy_fuel`)
            }
          }), (0, UA.jsx)(Bm, {
            kind: mt.kind,
            label: mt.label,
            number: mt.number,
            preview: mt.preview,
            note: mt.note,
            tone: mt.tone,
            share: mt.share,
            onExplain: () => {
              ht(mt.why)
            }
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UA.jsx)(Dm, {
            kind: "Fuel",
            step: kt,
            short: "noFuel" === At.baf2RxState
          }), (0, UA.jsx)(Dm, {
            kind: mt.kind,
            step: kt,
            short: mt.short || "noWater" === At.baf2RxState
          })]
        }), (0, UA.jsx)(DT, {
          view: pt,
          heat: At.baf2RxHeat,
          settle: Math.min(VU, rt.settle),
          settleLine: ft ? Rt(`${IT}rxHeatSettles`, {
            pct: String(Math.round(rt.settle)),
            time: AA(Rt, rt.settleS)
          }) : null,
          settleBad: rt.settle > 100,
          explain: ht
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UA.jsx)(Dm, {
            kind: "Power",
            step: kt
          }), (0, UA.jsx)(Dm, {
            kind: "Waste",
            step: et && At.baf2RxFuel - At.baf2RxPu > 0 ? kt : 0,
            short: Tt.full
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UA.jsx)(Bm, {
            kind: "Power",
            label: Rt(`${IT}rxPowerOut`),
            number: `\u26a1 ${bG(At.baf2RxOut)}/s`,
            preview: Lt ? bG(Lt.out) : null,
            note: Ot.note,
            share: Ot.share,
            onExplain: () => {
              ht(`${IT}rxWhy_power`)
            }
          }), (0, UA.jsx)(Bm, {
            kind: "Waste",
            label: Rt(`${IT}rxWaste`),
            number: `${Math.floor(At.baf2RxWaste)}/${bt.waste}`,
            note: Tt.full ? Rt(`${IT}rxWasteFull`) : null !== Tt.fullInS ? Rt(`${IT}rxWasteFullIn`, {
              time: AA(Rt, Tt.fullInS)
            }) : Rt(`${IT}rxWasteSpent`),
            tone: "wasteFull" === At.baf2RxState ? "danger" : Tt.full ? "warn" : null,
            share: At.baf2RxWaste / bt.waste,
            onExplain: () => {
              ht(`${IT}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function jT(tt) {
      let {
        view: pt,
        explain: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = pt.plan;
      if (!Rt) return null;
      const At = Rt.fuelHeat <= 0 ? null : Rt.cooling > 0 ? Math.min(VU, 100 * Rt.fuelHeat / Rt.cooling) : VU,
        bt = Lt(`${IT}rxPlanAtFull`);
      return (0, UA.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, UA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UA.jsx)(Bm, {
            kind: "Fuel",
            label: Lt(`${IT}rxFuel`),
            number: Lt(`${IT}rxPlanPerMin`, {
              amount: UG(Rt.pelletsPerMin)
            }),
            note: Lt(`${IT}rxPlanPellets`),
            onExplain: () => {
              ht(`${IT}rxWhy_fuel`)
            }
          }), (0, UA.jsx)(Bm, {
            kind: "Water",
            label: Lt(`${IT}rxWater`),
            number: `${Nm(Rt.waterPerS)}/s`,
            note: pt.status.baf2RxCryoOpen && Rt.waterPerS > 0 ? Lt(`${IT}rxPlanOrCryo`, {
              rate: Nm(NU(Rt, bp.c) * bp.n)
            }) : bt,
            onExplain: () => {
              ht(`${IT}rxWhy_water`)
            }
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UA.jsx)(Dm, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, UA.jsx)(Dm, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, UA.jsx)(DT, {
          view: pt,
          heat: null,
          settle: At,
          settleLine: null === At ? null : Lt(`${IT}rxPlanHeat`, {
            pct: String(Math.round(At))
          }),
          settleBad: null !== At && At > 100,
          explain: ht
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, UA.jsx)(Dm, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, UA.jsx)(Dm, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, UA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, UA.jsx)(Bm, {
            kind: "Power",
            label: Lt(`${IT}rxPowerOut`),
            number: `\u26a1 ${bG(Rt.max)}/s`,
            note: bt,
            onExplain: () => {
              ht(`${IT}rxWhy_power`)
            }
          }), (0, UA.jsx)(Bm, {
            kind: "Waste",
            label: Lt(`${IT}rxWaste`),
            number: Lt(`${IT}rxPlanPerMin`, {
              amount: UG(Rt.pelletsPerMin)
            }),
            note: Lt(`${IT}rxWasteSpent`),
            onExplain: () => {
              ht(`${IT}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const lT = "buildAFactory2Game:";

    function XT(tt, pt) {
      return 0 !== (tt.baf2RxFlags & pt)
    }

    function sT(tt) {
      var pt, ht;
      let {
        store: Rt,
        close: At
      } = tt;
      const {
        t: bt
      } = (0, OR.A)(), Ut = nm(Rt), {
        explained: Gt,
        hinting: et,
        explain: kt,
        explainOnce: mt
      } = Cm("baf2RxExplained"), Tt = (0, Lt.useCallback)(((tt, pt) => {
        kt(bt(tt, pt))
      }), [kt, bt]), Ot = (0, Lt.useCallback)(((tt, pt) => {
        mt(tt, bt(tt, pt))
      }), [mt, bt]), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1), qt = null === Ut || void 0 === Ut ? void 0 : Ut.status, ot = null === qt || void 0 === qt ? void 0 : qt.baf2RxAt.join(","), It = !0 === (null === qt || void 0 === qt ? void 0 : qt.baf2RxFormed);
      (0, Lt.useEffect)((() => {
        it(!1), ft(!1)
      }), [ot, It]), (0, Lt.useEffect)((() => () => {
        Rt.closed()
      }), [Rt]);
      const Qt = void 0 !== qt && XT(qt, nt),
        Yt = qt ? It ? HU(qt) : null !== Ut && void 0 !== Ut && Ut.plan ? function(tt, pt) {
          if (tt <= 0) return "off";
          if (pt <= 0) return "alarm";
          const ht = 100 * tt / pt;
          return ht < 50 ? "calm" : ht < nU ? "warm" : ht <= 100 ? "hot" : "alarm"
        }(Ut.plan.fuelHeat, Ut.plan.cooling) : "off" : "off",
        Bt = qt ? cU(qt) : null,
        Dt = Ut ? It ? LT(Ut.status) : function(tt) {
          var pt, ht;
          const {
            status: Lt
          } = tt;
          return RT({
            left: Lt.baf2RxNeed.reduce(((tt, pt) => {
              let [, ht] = pt;
              return tt + ht
            }), 0),
            bad: Lt.baf2RxBad,
            rods: null !== (pt = null === (ht = tt.plan) || void 0 === ht ? void 0 : ht.rods) && void 0 !== pt ? pt : 0,
            canFill: XT(Lt, gt),
            melted: XT(Lt, Pt),
            idle: tt.looks.reduce(((tt, pt) => tt + (pt === uU ? 1 : 0)), 0)
          })
        }(Ut) : null,
        Mt = et && null !== Dt && ("ok" === Dt.tone || "info" === Dt.tone),
        Ct = qt ? function(tt) {
          const pt = 0 !== (tt.baf2RxFlags & Wt),
            ht = tt.baf2RxHeat < BU;
          return 0 !== (tt.baf2RxFlags & Pt) || ht && (pt || !tt.baf2RxFormed) ? null : tt.baf2RxFormed && !pt ? {
            key: `${xU}rxApartScram`,
            params: {}
          } : {
            key: `${xU}rxApartCooling`,
            params: {
              pct: String(BU)
            }
          }
        }(qt) : null,
        [jt, lt, Xt] = null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.dims) && void 0 !== pt ? pt : [0, 0, 0],
        st = `${jt}\xd7${lt}\xd7${Xt}`;
      return (0, UA.jsx)(Lb.b, {
        close: At,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, UA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, UA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, UA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, UA.jsx)(ym, {
                mood: Yt
              }), (0, UA.jsxs)("div", {
                children: [(0, UA.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: bt(`${lT}rxTitle`)
                }), Ut && (0, UA.jsxs)("p", {
                  className: eR()("Baf2RxSubtitle", It && (null === Bt || void 0 === Bt ? void 0 : Bt.tone)),
                  children: [It && !Qt ? (0, UA.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": bt(`${lT}rxChangeSize`),
                    onClick: () => {
                      if (!qt) return;
                      const tt = XT(qt, Wt);
                      var pt;
                      (pt = {
                        scram: tt,
                        heat: qt.baf2RxHeat
                      }).scram && pt.heat < BU ? ft(!0) : Tt(tt ? `${lT}rxResizeCooling` : `${lT}rxResizeHot`, {
                        pct: String(BU)
                      })
                    },
                    children: [st, " \u270e"]
                  }) : st, " \xb7 ", bt(It ? null !== (ht = null === Bt || void 0 === Bt ? void 0 : Bt.label) && void 0 !== ht ? ht : `${lT}rxState_running` : `${lT}rxSubPlanShort`)]
                })]
              })]
            }), (0, UA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Ut && !Qt && (0, UA.jsx)(Zm, {
                kind: "reactor",
                busy: Ut.busy.has("apart"),
                whyNot: Ct ? () => {
                  Tt(Ct.key, Ct.params)
                } : null,
                apart: () => {
                  Rt.tap("apart", (() => {
                    Rt.send("apart")
                  }))
                }
              }), (0, UA.jsx)(Rb.k, {
                onClick: At
              })]
            })]
          }), Ut && Dt && (0, UA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [It ? (0, UA.jsx)(CT, {
              view: Ut,
              explain: Tt,
              preview: Em(Ut.status)
            }) : (0, UA.jsx)(jT, {
              view: Ut,
              explain: Tt
            }), (0, UA.jsx)(jm, {
              text: Mt ? `${pT(bt,Dt)} ${bt(`${lT}rxTapHint`)}` : pT(bt, Dt),
              tone: Dt.tone,
              explained: Gt
            }), Qt ? (0, UA.jsxs)(UA.Fragment, {
              children: [(0, UA.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: bt(`${lT}rxNotYours`)
              }), (0, UA.jsx)(um, {
                status: Ut.status,
                store: Rt,
                readOnly: !0
              })]
            }) : It && !Kt ? (0, UA.jsxs)(UA.Fragment, {
              children: [(0, UA.jsx)(mT, {
                view: Ut,
                store: Rt,
                explain: Tt,
                explainOnce: Ot
              }), void 0 !== Ut.status.baf2RxLayout && sm(Ut.status) && (0, UA.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, UA.jsx)(um, {
                  status: Ut.status,
                  store: Rt,
                  readOnly: !1,
                  bare: !0
                }), (0, UA.jsx)(Wm, {
                  status: Ut.status,
                  store: Rt,
                  busy: Ut.busy.has("fill")
                })]
              })]
            }) : (0, UA.jsxs)(UA.Fragment, {
              children: [(0, UA.jsx)(TT, {
                view: Ut,
                store: Rt,
                keepSize: It ? () => {
                  it(!1)
                } : void 0
              }), EU(Ut.dims, Ut.status.baf2RxDims) && (0, UA.jsx)(OT, {
                need: Ut.status.baf2RxNeed,
                explain: Tt
              }), (0, UA.jsx)(um, {
                status: Ut.status,
                store: Rt,
                readOnly: !1
              })]
            }), rt && (0, UA.jsx)(Fm, {
              id: "baf2ResizeTitle",
              title: `${lT}rxResizeConfirmTitle`,
              body: `${lT}rxResizeConfirmBody`,
              yes: `${lT}rxChangeSize`,
              cancel: () => {
                ft(!1)
              },
              confirm: () => {
                ft(!1), it(!0)
              }
            })]
          })]
        })
      })
    }
    class dT {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(tt) {
        this.view = tt;
        for (const pt of this.listeners) pt()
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

    function WT(tt) {
      let {
        requests: pt,
        store: ht,
        power: Rt,
        water: At,
        reactor: bt,
        battery: Ut,
        collider: Gt,
        terminal: et,
        quests: kt,
        tutorial: mt,
        close: Tt,
        leave: Ot,
        askIslands: rt,
        showCore: ft,
        openSocial: Kt
      } = tt;
      const {
        userContext: it
      } = (0, kU.d)(), qt = eU.featureFlags.useSocialFeatures && it.isLoggedIn(), [ot, It] = (0, Lt.useState)((() => ht.get()));
      (0, Lt.useEffect)((() => ht.subscribe((() => {
        It(ht.get())
      }))), [ht]);
      const Qt = "islands" === (null === ot || void 0 === ot ? void 0 : ot.kind) ? ot.backToCore : void 0;
      return (0, UA.jsxs)(Hb, {
        requests: pt,
        children: ["core" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(wk, {
          view: ot.core,
          close: Tt,
          askIslands: rt
        }), "dropMap" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(ck, {
          message: ot.dropMap,
          quests: kt,
          close: Tt,
          leave: Ot
        }), "islands" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(mm, {
          message: ot.islands,
          arrivedAtMs: ot.arrivedAtMs,
          close: Qt ? () => {
            ft(Qt)
          } : Tt,
          leave: Ot,
          openSocial: qt ? Kt : null
        }), "quests" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(Uk, {
          store: kt,
          tutorial: mt,
          close: Tt
        }), "transfer" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(le, {
          message: ot.transfer,
          arrivedAtMs: ot.arrivedAtMs,
          close: Tt,
          leave: Ot
        }), "power" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(Tb, {
          store: Rt,
          close: Tt
        }), "water" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(xb, {
          store: At,
          close: Tt
        }), "reactor" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(sT, {
          store: bt,
          close: Tt
        }), "battery" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(fT, {
          store: Ut,
          close: Tt
        }), "collider" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(xG, {
          store: Gt,
          close: Tt
        }), "terminal" === (null === ot || void 0 === ot ? void 0 : ot.kind) && (0, UA.jsx)(Ym, {
          store: et,
          close: Tt,
          send: tt => {
            pt.send(Up, tt)
          }
        })]
      })
    }
    var uT = ht(42711);

    function PT(tt, pt) {
      return tt.distSq - pt.distSq
    }
    class gT {
      constructor() {
        this.list = [], this.pool = []
      }
      add(tt, pt, ht, Lt) {
        let Rt = this.pool[this.list.length];
        Rt || (Rt = {
          x: 0,
          y: 0,
          distSq: 0,
          element: pt,
          liftRem: ht,
          dot: Lt
        }, this.pool.push(Rt)), Rt.x = tt.x, Rt.y = tt.y, Rt.distSq = tt.distSq, Rt.element = pt, Rt.liftRem = ht, Rt.dot = Lt, this.list.push(Rt)
      }
    }
    class FT {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = tt, this.sizes = new WeakMap, this.observer = new ResizeObserver((tt => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const pt of tt) {
            const tt = pt.borderBoxSize[0];
            "dot" !== pt.target.dataset.crowded && 0 !== tt.inlineSize && 0 !== tt.blockSize && this.sizes.set(pt.target, {
              width: tt.inlineSize,
              height: tt.blockSize
            })
          }
        })), this.remPx = 16, this.km = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.FY = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.FY)
      }
      observe(tt) {
        this.observer.observe(tt)
      }
      unobserve(tt) {
        this.observer.unobserve(tt)
      }
      run(tt) {
        const pt = tt.list;
        pt.sort(PT);
        const ht = this.pxPerVw,
          Lt = this.pxPerVh;
        this.km.length = 0, this.hud && this.km.push(...this.hud.boxes(performance.now()));
        for (const At of pt) {
          var Rt;
          const tt = this.sizes.get(At.element);
          let pt = "no";
          if (tt && tt.width > 0) {
            const Rt = At.x * ht,
              bt = At.y * Lt - At.liftRem * this.remPx;
            this.fit(Rt, bt, tt.width, tt.height) || (pt = At.dot && this.fit(Rt, bt, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Rt = At.element.dataset.crowded) && void 0 !== Rt ? Rt : "no") !== pt && ("no" === pt ? delete At.element.dataset.crowded : At.element.dataset.crowded = pt), "hidden" !== pt && (0, uT.d)(At.element, At.x, At.y)
        }
        pt.length = 0
      }
      fit(tt, pt, ht, Lt) {
        const Rt = tt - ht / 2,
          At = tt + ht / 2,
          bt = pt - Lt,
          Ut = this.km;
        for (let Gt = 0; Gt < Ut.length; Gt += 4)
          if (Rt < Ut[Gt + 1] - 2 && At > Ut[Gt] + 2 && bt < Ut[Gt + 3] - 2 && pt > Ut[Gt + 2] + 2) return !1;
        return Ut.push(Rt, At, bt, pt), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.FY)
      }
    }
    const nT = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class vT {
      constructor() {
        this.cards = nT.map((tt => document.getElementsByClassName(tt))), this.watched = nT.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(tt) {
        tt - this.refreshedAt > 1e3 && (this.refreshedAt = tt, this.stale = !0);
        for (let ht = 0; ht < this.cards.length; ht++) {
          var pt;
          const tt = null !== (pt = this.cards[ht][0]) && void 0 !== pt ? pt : null;
          tt !== this.watched[ht] && this.watch(ht, tt)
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
        for (const pt of this.watched) {
          if (!pt || pt.closest(".NoRoom")) continue;
          const ht = pt.getBoundingClientRect();
          let Lt = ht.top,
            Rt = ht.bottom;
          if (pt === this.watched[0] && this.hud) {
            const tt = this.hud.getBoundingClientRect();
            Lt = Math.max(Lt, tt.top), Rt = Math.min(Rt, tt.bottom)
          }
          ht.width > 0 && Rt > Lt && tt.push(ht.left, ht.right, Lt, Rt)
        }
      }
      watch(tt, pt) {
        const ht = this.watched[tt];
        var Lt, Rt;
        (ht && this.sizes.unobserve(ht), this.watched[tt] = pt, this.stale = !0, pt && this.sizes.observe(pt), 0 === tt) && (null === (Lt = this.hud) || void 0 === Lt || Lt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.closest(".Baf2QuestHud")) && void 0 !== Rt ? Rt : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var ZT = ht(42719);
    class yT {
      constructor(tt) {
        this.onElement = tt, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(tt) {
        const pt = [];
        for (let ht = 0; ht + 4 < tt.length; ht += 5) {
          const Lt = [tt[ht], tt[ht + 1], tt[ht + 2]];
          pt.push({
            key: Lt.join(","),
            pos: Lt,
            status: VL[tt[ht + 3]],
            kind: qp[tt[ht + 4]]
          })
        }
        this.markers = pt, this.keys = new Set(pt.map((tt => {
          let {
            key: pt
          } = tt;
          return pt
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
        let pt = this.refs.get(tt);
        return pt || (pt = pt => {
          const ht = this.elements.get(tt);
          var Lt, Rt;
          ht && (null === (Lt = this.onElement) || void 0 === Lt || Lt.call(this, ht, !1));
          pt ? (this.elements.set(tt, pt), null === (Rt = this.onElement) || void 0 === Rt || Rt.call(this, pt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, pt)), pt
      }
      onAfterRender(tt, pt, ht) {
        for (const Lt of this.markers) {
          const Rt = this.elements.get(Lt.key);
          if (!Rt) continue;
          const At = (0, ZT.e)(Rt, tt, pt, Lt.pos, 1.05, 24);
          At && ht.add(At, Rt, .45, !0)
        }
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    const NT = {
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
    const wT = (0, Lt.memo)((function(tt) {
        let {
          status: pt,
          kind: ht,
          bindRef: Lt
        } = tt;
        const {
          t: Rt
        } = (0, OR.A)(), At = function(tt, pt) {
          var ht;
          if ("noFuel" === tt) {
            var Lt, Rt;
            const tt = null === (Lt = Dp[pt]) || void 0 === Lt || null === (Rt = Lt.fuels) || void 0 === Rt ? void 0 : Rt.find((tt => zp.includes(tt)));
            return null !== tt && void 0 !== tt ? tt : NT.noFuel
          }
          return void 0 !== (null === (ht = Dp[pt]) || void 0 === ht ? void 0 : ht.cryoMade) ? "noOutlet" === tt ? "Fluid Pipe" : "noInput" === tt ? "Biomass" : NT[tt] : NT[tt]
        }(pt, ht);
        return (0, UA.jsxs)("div", {
          className: eR()("Baf2StallMarker", pt),
          ref: Lt,
          hidden: !0,
          children: [At && (0, UA.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, UA.jsx)(fR.e, {
              itemName: At,
              amount: 0
            })
          }), (0, UA.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === pt ? "?" : "!"
          }), (0, UA.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Rt(`buildAFactory2Game:stallTag_${pt}`)
          })]
        })
      })),
      xT = (0, Lt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const [ht, Rt] = (0, Lt.useState)((() => pt.get()));
        return (0, Lt.useEffect)((() => (Rt(pt.get()), pt.subscribe((() => {
          Rt(pt.get())
        })))), [pt]), (0, UA.jsx)("div", {
          className: "Baf2StallMarkers",
          children: ht.map((tt => (0, UA.jsx)(wT, {
            status: tt.status,
            kind: tt.kind,
            bindRef: pt.bind(tt.key)
          }, tt.key)))
        })
      })),
      HT = Uh.n + 150;
    class VT {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(tt, pt) {
        const ht = pt - tt;
        null === this.offset || ht < this.offset ? this.offset = ht : this.offset = Math.min(ht, this.offset + .02 * (pt - this.sampledAt)), this.sampledAt = pt
      }
      toLocal(tt) {
        var pt;
        return tt + (null !== (pt = this.offset) && void 0 !== pt ? pt : 0) + HT
      }
    }
    var cT = ht(42725);
    const zT = 15 * Math.PI / 180,
      aT = Math.SQRT2,
      ET = [4, 2];

    function ST(tt, pt) {
      const ht = [1 / 0, 1 / 0, 1 / 0],
        Lt = [-1 / 0, -1 / 0, -1 / 0];
      for (const Gt of tt)
        for (let tt = 0; tt < 3; tt++) ht[tt] = Math.min(ht[tt], Gt[tt]), Lt[tt] = Math.max(Lt[tt], Gt[tt]);
      const Rt = (ht[0] + Lt[0]) / 2,
        At = (ht[1] + Lt[1]) / 2,
        bt = (ht[2] + Lt[2]) / 2;
      let Ut = 0;
      for (const Gt of tt) Ut = Math.max(Ut, Math.hypot(Gt[0] - Rt, Gt[1] - At, Gt[2] - bt));
      return {
        x: Rt,
        y: At,
        z: bt,
        r: Ut + pt
      }
    }

    function JT(tt, pt, ht) {
      const Lt = pt.x - tt.x,
        Rt = pt.y - tt.y,
        At = pt.z - tt.z,
        bt = Math.sqrt(Lt * Lt + Rt * Rt + At * At);
      if (bt <= pt.r + 8) return 1;
      const Ut = pt.r / bt,
        Gt = Math.sqrt(1 - Ut * Ut),
        et = Gt < -tt.cosHalf,
        kt = (Lt * tt.dx + Rt * tt.dy + At * tt.dz) / bt;
      if (!et && kt < tt.cosHalf * Gt - tt.sinHalf * Ut) return 0;
      const mt = ht * aT * tt.frameMs * tt.pxPerBlock / (bt - pt.r);
      for (let Tt = 0; Tt < ET.length; Tt++)
        if (mt * ET[Tt] <= 1) return ET[Tt];
      return 1
    }

    function tO(tt, pt) {
      return {
        name: tt,
        at: pt,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const pO = [0, 0, 0];

    function hO(tt, pt, ht) {
      let [, Lt, Rt, At, bt, Ut] = pt;
      const Gt = Uh.i * (null !== bt && void 0 !== bt ? bt : 1),
        et = [];
      for (let Ot = 0; Ot < Lt.length; Ot += 3) et.push([Lt[Ot] + .5, Lt[Ot + 1] + .65, Lt[Ot + 2] + .5]);
      const kt = [];
      for (let Ot = 0; Ot < et.length - 1; Ot++) {
        const [tt, pt] = [et[Ot], et[Ot + 1]];
        kt.push([(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2])
      }
      const mt = et.slice(1, -1),
        Tt = new Uint8Array(mt.length);
      for (const Ot of null !== Ut && void 0 !== Ut ? Ut : []) Tt[Ot >> 1] |= 1 & Ot ? 2 : 1;
      return {
        island: tt,
        length: mt.length,
        loop: At,
        cellsPerMs: Gt,
        edges: kt,
        IK: mt,
        bounds: ST([...kt, ...mt], .3),
        changed: !0,
        culled: !1,
        hide: Tt,
        items: Rt.map((tt => {
          let [pt, Lt] = tt;
          return tO(pt, (0, Uh.F)(pt, Lt, ht, Gt).at)
        }))
      }
    }

    function LO(tt, pt) {
      const {
        items: ht
      } = tt;
      if (0 === ht.length) return;
      const Lt = tt.length / tt.cellsPerMs,
        Rt = Math.floor((pt - ht[0].at) / Lt) - 1;
      if (Rt > 0)
        for (const At of ht) At.at += Rt * Lt
    }

    function RO(tt, pt) {
      const ht = Math.min(Math.floor(pt), tt.length - 1),
        Lt = tt.hide[ht];
      return 0 !== Lt && 0 !== (Lt & (pt - ht < .5 ? 1 : 2))
    }

    function AO(tt, pt) {
      const ht = Math.min(Math.floor(pt), tt.length - 1),
        Lt = pt - ht,
        Rt = Lt < .5,
        At = Rt ? tt.edges[ht] : tt.IK[ht],
        bt = Rt ? tt.IK[ht] : tt.edges[ht + 1],
        Ut = Rt ? 2 * Lt : 2 * Lt - 1;
      pO[0] = At[0] + (bt[0] - At[0]) * Ut, pO[1] = At[1] + (bt[1] - At[1]) * Ut, pO[2] = At[2] + (bt[2] - At[2]) * Ut
    }
    const bO = Math.PI / 4;
    class UO {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new VT, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.FY = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(tt) {
        const pt = performance.now();
        this.clock.sample(tt.baf2BeltLinesAt, pt), this.queue(tt.baf2BeltLinesAt, tt, 0, null, null, 0), this.applyDue(pt)
      }
      onMoves(tt) {
        const pt = performance.now(),
          ht = tt.baf2BeltMovesAt;
        this.clock.sample(ht, pt);
        for (const [Lt, Rt, At, bt] of tt.baf2BeltMoveList) null === Rt ? this.queue(ht - At, null, Lt, null, null, null !== bt && void 0 !== bt ? bt : 0) : this.queue(ht - At, null, Lt, Rt, null !== bt && void 0 !== bt ? bt : null, 0);
        this.applyDue(pt)
      }
      start(tt) {
        this.pool = new cT.b(tt, {
          scale: .3,
          yaw: bO
        }, 64), this.FY(), window.addEventListener("resize", this.FY)
      }
      onAfterRender(tt) {
        const {
          pool: pt
        } = this;
        if (!pt) return;
        const ht = performance.now(),
          Lt = ht - this.lastRenderAt;
        this.lastRenderAt = ht, Lt < 100 && (this.frameMs += .1 * (Lt - this.frameMs));
        const Rt = ht + this.frameMs;
        this.applyDue(Rt);
        const At = tt.cameraPosition,
          bt = pt.follow(At);
        this.setView(tt, At);
        const Ut = this.frame++;
        for (let Gt = 0; Gt < this.shown.length; Gt++) {
          const tt = this.shown[Gt],
            ht = JT(this.view, tt.bounds, tt.cellsPerMs),
            Lt = tt.culled && 0 !== ht;
          if (tt.culled = 0 === ht, !bt && !tt.changed && !Lt && (0 === ht || (Ut + Gt) % ht !== 0)) continue;
          tt.changed = !1, tt.loop && (LO(tt, Rt), (0, Uh.A)(tt.items, tt.length, Rt, tt.cellsPerMs));
          let At = tt.length;
          for (let Ut = 0; Ut < tt.items.length; Ut++) {
            const ht = tt.items[Ut],
              Lt = (0, Uh.J)(ht.at, At, Rt, tt.cellsPerMs);
            if (At = Lt - Uh.s, RO(tt, Lt)) {
              null === ht.kind || ht.hidden || (ht.kind.hide(ht.slot), ht.hidden = !0);
              continue
            }
            let Gt = ht.kind;
            if (null === Gt) {
              if (Gt = pt.kindOf(ht.name), null === Gt) continue;
              ht.kind = Gt, ht.slot = Gt.take(), ht.hidden = !0, ht.drawn = NaN
            } else if (Lt === ht.drawn && !ht.hidden && !bt) continue;
            AO(tt, Lt), Gt.write(ht.slot, pO[0], pO[1], pO[2]), ht.hidden = !1, ht.drawn = Lt
          }
        }
        pt.commit()
      }
      dispose() {
        var tt;
        window.removeEventListener("resize", this.FY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (tt = this.pool) || void 0 === tt || tt.dispose(), this.pool = null
      }
      setView(tt, pt) {
        const {
          cameraDir: ht,
          lastDir: Lt
        } = this, Rt = tt.cameraDirection;
        for (let kt = 0; kt < 3; kt++) Lt[kt] = ht[kt], ht[kt] = Rt[kt];
        const At = ht[0] * Lt[0] + ht[1] * Lt[1] + ht[2] * Lt[2],
          bt = Number.isNaN(At) ? 0 : Math.acos(Math.min(1, Math.max(-1, At))),
          {
            width: Ut,
            height: Gt
          } = this,
          et = tt.tanHalfFovX;
        ! function(tt, pt, ht, Lt, Rt, At, bt) {
          let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          tt.x = pt[0], tt.y = pt[1], tt.z = pt[2], tt.dx = ht[0], tt.dy = ht[1], tt.dz = ht[2];
          const Gt = Math.min(Math.PI, Math.atan(Math.sqrt(Lt * Lt + Rt * Rt)) + zT + Ut);
          tt.cosHalf = Math.cos(Gt), tt.sinHalf = Math.sin(Gt), tt.pxPerBlock = At / (2 * Rt), tt.frameMs = bt
        }(this.view, pt, ht, et, et * Gt / Ut, Gt * window.devicePixelRatio, this.frameMs, bt)
      }
      queue(tt, pt, ht, Lt, Rt, At) {
        const bt = Math.max(this.clock.toLocal(tt), this.lastPendingAt);
        this.lastPendingAt = bt, this.pending.push({
          at: bt,
          lines: pt,
          line: ht,
          name: Lt,
          pos: Rt,
          idx: At
        })
      }
      applyDue(tt) {
        const {
          pending: pt
        } = this;
        for (; this.pendingHead < pt.length && pt[this.pendingHead].at <= tt;) {
          const tt = pt[this.pendingHead++];
          if (tt.lines) this.applyLines(tt.lines, tt.at), tt.lines = null;
          else {
            const pt = this.lines.get(tt.line);
            pt && this.applyMove(pt, tt, tt.at)
          }
        }
        this.pendingHead === pt.length ? (pt.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > pt.length && (pt.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(tt, pt) {
        this.clearIsland(tt.baf2BeltIsland);
        for (const ht of tt.baf2BeltLineList) this.lines.set(ht[0], hO(tt.baf2BeltIsland, ht, pt));
        this.shown = [...this.lines.values()]
      }
      applyMove(tt, pt, ht) {
        let {
          name: Lt,
          pos: Rt,
          idx: At
        } = pt;
        tt.changed = !0, tt.loop && (LO(tt, ht), (0, Uh.A)(tt.items, tt.length, ht, tt.cellsPerMs)), null !== Lt && null !== Rt ? (0, Uh.D)(tt.items, tt.length, tO(Lt, ht), Rt, ht, tt.cellsPerMs) : null !== Lt ? tt.items.push(tO(Lt, ht)) : tt.items.length > At && this.release((0, Uh.M)(tt.items, tt.length, ht, tt.cellsPerMs, At))
      }
      clearIsland(tt) {
        for (const [pt, ht] of this.lines)
          if (ht.island === tt) {
            for (const tt of ht.items) this.release(tt);
            this.lines.delete(pt)
          }
      }
      release(tt) {
        null !== tt.kind && (tt.kind.release(tt.slot), tt.kind = null, tt.slot = -1, tt.hidden = !0, tt.drawn = NaN)
      }
    }
    var GO = ht(40774),
      eO = ht(42734);

    function kO(tt) {
      let {
        depth: pt,
        store: ht,
        t: Rt
      } = tt;
      const At = function(tt) {
        const [pt, ht] = (0, Lt.useState)(tt.lastPlayerY());
        return (0, Xe.e)(BR, ht), (0, Lt.useEffect)((() => {
          ht(tt.lastPlayerY())
        }), [tt]), pt
      }(ht);
      if (null === At) return null;
      const [bt, Ut] = pt, Gt = At > bt ? bt : null !== Ut && At < Ut ? Ut : null, et = {
        y: RA(At),
        target: null === Gt ? "" : RA(Gt)
      };
      return (0, UA.jsx)("span", {
        className: eR()("Baf2QuestDepth", {
          Reached: null === Gt
        }),
        children: Rt(`${ue}${null===Gt?"questDepthReached":"questDepth"}`, et)
      })
    }

    function mO(tt) {
      let {
        also: pt,
        view: ht,
        t: Lt
      } = tt;
      return (0, UA.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, UA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, UA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, UA.jsx)("strong", {
            children: Lt(`${ue}questAlsoDownHere`)
          }), (0, UA.jsx)("span", {
            className: "Baf2QuestChips",
            children: pt.map((tt => {
              let [pt, Rt, At, bt] = tt;
              return (0, UA.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Lt(`${ue}questAlsoItem`, {
                  item: ge(Lt, ht.itemNames[pt], pt),
                  have: String(Rt),
                  need: String(At)
                }),
                children: [(0, UA.jsx)(ve, {
                  item: pt
                }), (0, UA.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Rt}/${At}`
                }), null !== bt && (0, UA.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Lt(`${ue}questAlsoDepth`, {
                    y: RA(bt)
                  })
                })]
              }, pt)
            }))
          })]
        })]
      })
    }
    var TO = ht(5789);

    function OO(tt) {
      let {
        expanded: pt,
        inventoryOpen: ht,
        children: Rt
      } = tt;
      const At = (0, Lt.useRef)(null);
      return (0, Lt.useEffect)((() => {
        const tt = At.current,
          pt = null === tt || void 0 === tt ? void 0 : tt.closest(".RightElements"),
          Lt = null === tt || void 0 === tt ? void 0 : tt.firstElementChild;
        if (!tt || !pt || !Lt) return;
        return (0, eO.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [pt, Lt], (() => {
          const Rt = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Rt.length) return;
          const At = Math.max(...Rt.map((tt => tt.getBoundingClientRect().bottom))),
            bt = pt.getBoundingClientRect(),
            Ut = ht ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Ut) {
            const pt = parseFloat(getComputedStyle(Lt).marginLeft) + parseFloat(getComputedStyle(Lt).marginRight),
              ht = bt.right - Ut.getBoundingClientRect().right - 8 - pt;
            tt.style.setProperty("--baf2-quest-room", `${ht}px`), tt.classList.toggle("NoRoom", ht < 150)
          } else tt.style.removeProperty("--baf2-quest-room"), tt.classList.remove("NoRoom");
          const Gt = At - bt.top + 8,
            et = function(tt, pt, ht) {
              const Lt = pt.getBoundingClientRect(),
                Rt = tt.getBoundingClientRect(),
                At = (0, TO.i)(Rt.left, Rt.right, Lt.top + ht);
              if (null !== At && At < Lt.bottom) return At - Lt.top;
              return Lt.height - (parseFloat(getComputedStyle(pt).paddingBottom) || 0)
            }(tt, pt, Gt) - 8,
            kt = window.innerHeight / 2 - bt.top,
            {
              top: mt,
              maxHeight: Tt
            } = function(tt, pt, ht, Lt, Rt) {
              const At = Math.min(ht, Math.max(0, pt - tt)),
                bt = Rt ? tt : Math.max(tt, Math.min(Lt - At / 2, pt - At));
              return {
                top: bt,
                maxHeight: Math.max(0, pt - bt)
              }
            }(Gt, et, function(tt) {
              const pt = tt.firstElementChild,
                ht = pt ? pt.scrollHeight - pt.clientHeight : 0;
              return tt.getBoundingClientRect().height + Math.max(0, ht)
            }(Lt), kt, (0, bA.b)());
          tt.style.top = `${mt}px`, tt.style.maxHeight = `${Tt}px`
        }))
      }), [ht]), (0, UA.jsx)("div", {
        ref: At,
        className: eR()("Baf2QuestHud", {
          Expanded: pt
        }),
        children: Rt
      })
    }

    function rO(tt) {
      let {
        amount: pt,
        t: ht
      } = tt;
      return (0, UA.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, UA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, UA.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: ht(`${ue}questStepsDone`, {
            amount: String(pt)
          })
        })]
      })
    }

    function fO(tt) {
      let {
        pulse: pt
      } = tt;
      return 0 === pt ? null : (0, UA.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, pt)
    }

    function KO(tt) {
      var pt;
      let {
        store: ht
      } = tt;
      const Rt = (0, Xe.i)(YR, ht.get()),
        [At, bt] = (0, Lt.useState)(!1),
        {
          t: Ut
        } = (0, OR.A)(),
        Gt = (0, bA.f)(),
        {
          openInGameMenuName: et,
          openEverythingMenuName: kt
        } = (0, bR.l)(["openInGameMenuName", "openEverythingMenuName"]),
        mt = "inventory" === et && null === kt,
        Tt = null !== et && !mt || null !== kt;
      if (! function(tt) {
          return null !== tt.name || null !== tt.side
        }(Rt) || Tt || "off" === Rt.tutorial) return null;
      const Ot = XR(Rt.rows),
        rt = Ot.filter((tt => tt.done)).length,
        ft = function(tt, pt) {
          const ht = WR(tt);
          let Lt = 0;
          return tt.filter(((tt, Rt) => !!tt.justFinished || !(tt.done || Rt < ht || Lt > pt) && (Lt++, !0)))
        }(Rt.rows, Gt ? 0 : 2),
        Kt = Gt ? ft : function(tt, pt) {
          const ht = pt.filter((tt => !tt.justFinished));
          if (ht.length < 2) return [...pt];
          const Lt = tt.indexOf(ht[0]),
            Rt = tt.indexOf(ht[ht.length - 1]),
            At = new Set(XR(tt));
          return tt.filter(((tt, ht) => pt.includes(tt) || tt.done && At.has(tt) && ht > Lt && ht < Rt))
        }(Rt.rows, ft),
        it = At ? Rt.rows : Kt,
        qt = At || Gt ? [] : function(tt, pt) {
          const ht = new Array(pt.length + 1).fill(0),
            Lt = new Set(XR(tt));
          let Rt = 0;
          for (const At of tt) Rt < pt.length && At === pt[Rt] ? Rt++ : At.done && Lt.has(At) && ht[Rt]++;
          return ht
        }(Rt.rows, Kt),
        ot = At || Kt.length < Rt.rows.length || null !== Rt.reward,
        It = lR(Rt),
        Qt = It ? Ut(`${ue}questLineComplete`) : Rt.tier ? Ne(Ut, Rt.tier) : Ut(`${ue}currentQuest`),
        Yt = function(tt) {
          var pt, ht;
          if (lR(tt)) return null;
          const Lt = null === (pt = tt.chapters) || void 0 === pt ? void 0 : pt.find((pt => {
            let [ht] = pt;
            return ht === tt.tier
          }));
          if (!Lt) return null;
          const Rt = Lt[1].filter((tt => !tt[4]));
          if (0 === Rt.length) return null;
          const At = null === (ht = tt.name) || void 0 === ht ? void 0 : ht[0],
            bt = tt => Rt.findIndex((pt => pt[0] === At && (!tt || !pt[3]))),
            Ut = bt(!0),
            Gt = Ut >= 0 ? Ut : bt(!1);
          if (Gt >= 0) return [Gt + 1, Rt.length];
          const et = Rt.filter((tt => tt[3])).length;
          return [Math.min(et + 1, Rt.length), Rt.length]
        }(Rt);
      return (0, UA.jsx)(GO.i, {
        placement: "topRight",
        children: (0, UA.jsx)(OO, {
          expanded: At,
          inventoryOpen: mt,
          children: (0, UA.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Pe,
            children: [null !== Rt.name && (0, UA.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, UA.jsx)(fO, {
                pulse: Rt.pulse
              }), (0, UA.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, UA.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Qt, Yt && (0, UA.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Ut(`${ue}questPlaceLabel`, {
                      n: String(Yt[0]),
                      total: String(Yt[1])
                    }),
                    children: Ut(`${ue}questPlace`, {
                      n: String(Yt[0]),
                      total: String(Yt[1])
                    })
                  }), Rt.tier && Rt.core && !It && (0, UA.jsx)(we, {
                    core: Rt.core,
                    t: Ut
                  })]
                })
              }), (0, UA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ut(`${ue}${Rt.name[0]}`, Fe(Rt.name[1]))
              }), (Ot.length > 1 || ot) && (0, UA.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Ot.length > 1 && (0, UA.jsx)(xe, {
                  rows: Ot,
                  t: Ut
                }), ot && (0, UA.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": At,
                  onClick: () => {
                    bt(!At)
                  },
                  children: [(0, UA.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Ut(`${ue}questStepsToggle`, {
                      done: String(rt),
                      total: String(Ot.length)
                    })
                  }), (0, UA.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: At ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, UA.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [it.map(((tt, pt) => {
                  var At;
                  const bt = tt.current && Rt.depth;
                  return (0, UA.jsxs)(Lt.Fragment, {
                    children: [(null !== (At = qt[pt]) && void 0 !== At ? At : 0) > 0 && (0, UA.jsx)(rO, {
                      amount: qt[pt],
                      t: Ut
                    }), (0, UA.jsx)(He, {
                      row: tt,
                      view: Rt,
                      t: Ut,
                      extra: bt && (0, UA.jsx)(kO, {
                        depth: bt,
                        store: ht,
                        t: Ut
                      })
                    })]
                  }, tt.id)
                })), (null !== (pt = qt[it.length]) && void 0 !== pt ? pt : 0) > 0 && (0, UA.jsx)(rO, {
                  amount: qt[it.length],
                  t: Ut
                }), Rt.also.length > 0 && (0, UA.jsx)(mO, {
                  also: Rt.also,
                  view: Rt,
                  t: Ut
                })]
              }), At && Rt.reward && (0, UA.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Ut(`${ue}questReward`), (0, UA.jsx)(ve, {
                  item: Rt.reward
                }), ge(Ut, Rt.itemNames[Rt.reward], Rt.reward)]
              })]
            }), Rt.side && (0, UA.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [CR(Rt, Date.now()) && (0, UA.jsx)(fO, {
                pulse: Rt.sideCameUpAt
              }), (0, UA.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Ut(`${ue}questSide`)
              }), (0, UA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Ut(`${ue}${Rt.side.name[0]}`, Fe(Rt.side.name[1]))
              }), (0, UA.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, UA.jsx)(He, {
                  row: Rt.side.row,
                  view: Rt,
                  t: Ut
                })
              })]
            })]
          })
        })
      })
    }
    const iO = "baf2ToastView";
    class qO {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = tt, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: tt,
          holdMs: pt
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const tt = this.dropCovered();
          tt && this.show(tt.message, tt.holdMs)
        }), 250));
        const ht = this.dropCovered();
        null !== ht && (ht.holdMs > 0 || "baf2ToastCelebrate" === ht.message.baf2ToastStyle) && "baf2ToastCelebrate" !== tt.baf2ToastStyle && this.show(ht.message, ht.holdMs);
        const Lt = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== tt.baf2ToastStyle && Lt > 0) return this.pending = {
          message: tt,
          holdMs: pt
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const tt = this.pending;
          this.pending = null, tt && this.present(tt.message, tt.holdMs)
        }), Lt));
        this.present(tt, pt)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(tt, pt) {
        this.clearTimers(), this.pending = null;
        const ht = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: tt.baf2ToastText,
          style: tt.baf2ToastStyle,
          swapped: ht,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === tt.baf2ToastStyle ? 1500 : pt), this.bm();
        const Lt = Math.min(8e3, Math.max(1e3, tt.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Lt)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.bm(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.bm()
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
      bm() {
        oR.m.bm(iO, this.view, !0)
      }
    }
    var oO = ht(77);
    const IO = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function QO(tt) {
      let {
        store: pt
      } = tt;
      const ht = (0, Xe.i)(iO, pt.get()),
        {
          openInGameMenuName: Lt,
          openEverythingMenuName: Rt
        } = (0, bR.l)(["openInGameMenuName", "openEverythingMenuName"]),
        At = ht && (0, UA.jsxs)("div", {
          className: eR()("Baf2Toast", IO[ht.style], {
            Swapped: ht.swapped,
            Leaving: ht.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === ht.style && (0, UA.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, UA.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, UA.jsx)(KR.c, {
              text: ht.text
            })
          })]
        }, ht.id);
      return null !== Lt && null === Rt ? (0, oO.createPortal)((0, UA.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: At
      }), document.body) : (0, UA.jsx)(GO.i, {
        children: At
      })
    }
    const YO = "baf2AreaView";
    class BO {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(tt, pt) {
        pt && function(tt) {
          return "home" === tt.baf2AreaPlace && void 0 !== tt.baf2AreaNameText
        }(tt) ? this.held = tt : this.show(tt)
      }
      release() {
        const tt = this.held;
        null !== tt && this.show(tt)
      }
      show(tt) {
        this.clearTimer(), this.held = null;
        const pt = void 0 === tt.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: tt,
          ms: pt
        }, this.bm(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.bm()
        }), pt)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      bm() {
        oR.m.bm(YO, this.view, !0)
      }
    }

    function DO(tt) {
      var pt;
      let {
        store: ht
      } = tt;
      const {
        t: Lt
      } = (0, OR.A)(), Rt = (0, Xe.i)(YO, ht.get());
      if (!Rt) return null;
      const {
        area: At
      } = Rt, bt = At.baf2AreaResetMinutes;
      return (0, UA.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": At.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Rt.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, UA.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), At.baf2AreaHeading && (0, UA.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Lt(At.baf2AreaHeading)
        }), (0, UA.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (pt = At.baf2AreaNameText) && void 0 !== pt ? pt : Lt(At.baf2AreaName)
        }), At.baf2AreaNote && (0, UA.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Lt(At.baf2AreaNote)
        }), void 0 !== bt && (0, UA.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Lt("buildAFactory2Game:areaWildsReset", {
            time: AA(Lt, 60 * bt)
          })
        })]
      }, Rt.id)
    }
    const MO = "baf2GearGauge";
    class CO {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      SK(tt) {
        var pt;
        if (this.clearLinger(), null === tt.gearPowerKind) return void this.set(null);
        const ht = "jetpack" === tt.gearPowerKind && (Lt = tt.gearChargeState, Rt = tt.gearCharge, "flying" === Lt || "charging" === Lt || "outOfCharge" === Lt || "ceiling" === Lt || "offPlot" === Lt || "noPower" === Lt && Rt <= 0);
        var Lt, Rt;
        const At = !0 === (null === (pt = this.view) || void 0 === pt ? void 0 : pt.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          bt = ht || "jetpack" === tt.gearPowerKind && At;
        this.set({
          gauge: tt,
          jetShown: bt
        }), bt && !ht && (this.lingerTimer = setTimeout((() => {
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
        this.view = tt, oR.m.bm(MO, tt, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const jO = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function lO(tt) {
      let {
        store: pt
      } = tt;
      const ht = (0, Xe.i)(MO, pt.get());
      return ht ? "jetpack" === ht.gauge.gearPowerKind ? (0, UA.jsx)(XO, {
        view: ht
      }) : (0, UA.jsx)(sO, {
        gauge: ht.gauge
      }) : null
    }

    function XO(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), {
        gauge: Lt
      } = pt, Rt = Lt.gearChargeMax > 0 ? Math.max(0, Math.min(1, Lt.gearCharge / Lt.gearChargeMax)) : 0, At = jO[Lt.gearChargeState], bt = At ? ht(At) : null;
      return (0, UA.jsxs)("div", {
        className: eR()("Baf2JetArc", {
          Shown: pt.jetShown,
          Low: Rt < .2,
          Warm: Rt >= .2 && Rt < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Rt)
        },
        "aria-hidden": !pt.jetShown,
        children: [(0, UA.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, UA.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: dO,
            pathLength: 100
          }), (0, UA.jsx)("path", {
            className: "Baf2JetArcFill",
            d: dO,
            pathLength: 100
          })]
        }), (0, UA.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Rt), "%"]
        }), bt && (0, UA.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: bt
        })]
      })
    }

    function sO(tt) {
      let {
        gauge: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), Lt = function(tt, pt) {
        switch (pt.gearPowerKind) {
          case "skyPack":
            return tt("buildAFactory2Game:gearSkyPack", {
              charge: pt.gearCharge,
              max: pt.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return tt("buildAFactory2Game:gearIslandDraw", {
              power: Ap(pt.gearIslandPower),
              cost: Ap(pt.gearCostPerUse)
            });
          case "barrier":
            return tt("buildAFactory2Game:gearBarrier", {
              shield: Math.round(pt.gearCharge),
              max: pt.gearChargeMax,
              power: Ap(pt.gearIslandPower)
            });
          default:
            return null
        }
      }(ht, pt);
      return null === Lt ? null : (0, UA.jsx)(GO.i, {
        children: (0, UA.jsx)("div", {
          className: eR()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === pt.gearChargeState || "outOfCharge" === pt.gearChargeState
          }),
          role: "status",
          children: Lt
        })
      })
    }
    const dO = (() => {
      const tt = tt => {
        const pt = tt * Math.PI / 180;
        return `${(40*Math.cos(pt)).toFixed(2)} ${(40*Math.sin(pt)).toFixed(2)}`
      };
      return `M ${tt(160)} A 40 40 0 1 1 ${tt(380)}`
    })();
    class WO {
      constructor(tt) {
        this.onElement = tt, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      SK(tt) {
        let pt = tt.baf2LabelsReset || tt.baf2LabelsIsland !== this.island;
        pt && (this.labels.clear(), this.island = tt.baf2LabelsIsland);
        for (const [ht, Lt, Rt, At, bt] of tt.baf2LabelsList) {
          const tt = `${ht},${Lt},${Rt}`,
            Ut = this.labels.get(tt);
          null === At ? pt = this.labels.delete(tt) || pt : Ut && Ut.item === At && (Ut.count === bt || Ut.count >= 0 && bt >= 0) ? Ut.count !== bt && (Ut.count = bt, this.writeCount(tt, bt)) : (this.labels.set(tt, {
            key: tt,
            pos: [ht, Lt, Rt],
            item: At,
            count: bt
          }), this.writeCount(tt, bt), pt = !0)
        }
        if (this.changes++, pt) {
          this.snapshot = [...this.labels.values()];
          for (const tt of this.listeners) tt()
        }
      }
      bindCount(tt) {
        const pt = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${tt}`;
        let ht = this.countRefs.get(pt);
        return ht || (ht = ht => {
          var Lt, Rt;
          ht ? (this.countElements.set(pt, ht), this.writeCount(tt, null !== (Lt = null === (Rt = this.labels.get(tt)) || void 0 === Rt ? void 0 : Rt.count) && void 0 !== Lt ? Lt : -1)) : (this.countElements.delete(pt), this.countRefs.delete(pt))
        }, this.countRefs.set(pt, ht)), ht
      }
      setCountWords(tt) {
        this.countWords = tt;
        for (const [pt, ht] of this.labels) this.writePart(`words|${pt}`, tt(ht.count), ht.count)
      }
      writeCount(tt, pt) {
        this.writePart(`bare|${tt}`, LA(pt), pt), this.countElements.has(`words|${tt}`) && this.writePart(`words|${tt}`, this.countWords(pt), pt)
      }
      writePart(tt, pt, ht) {
        const Lt = this.countElements.get(tt);
        if (!Lt || ht < 0) return;
        const Rt = Lt.firstChild;
        Rt && 3 === Rt.nodeType && !Rt.nextSibling ? Rt.nodeValue !== pt && (Rt.nodeValue = pt) : Lt.textContent !== pt && (Lt.textContent = pt)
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
        let pt = this.refs.get(tt);
        return pt || (pt = pt => {
          const ht = this.elements.get(tt);
          var Lt, Rt;
          ht && (null === (Lt = this.onElement) || void 0 === Lt || Lt.call(this, ht, !1));
          pt ? (this.elements.set(tt, pt), null === (Rt = this.onElement) || void 0 === Rt || Rt.call(this, pt, !0)) : (this.elements.delete(tt), this.refs.delete(tt))
        }, this.refs.set(tt, pt)), pt
      }
      onAfterRender(tt, pt, ht, Lt) {
        for (const Rt of this.snapshot) {
          const At = this.elements.get(Rt.key);
          if (!At) continue;
          if (Lt(Rt.key)) {
            (0, uT.f)(At, !0);
            continue
          }
          const bt = (0, ZT.e)(At, tt, pt, Rt.pos, 1.1, 24);
          bt && ht.add(bt, At, 0, !1)
        }
      }
    }
    const uO = (0, Lt.memo)((function(tt) {
        let {
          item: pt
        } = tt;
        return (0, UA.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, UA.jsx)(fR.e, {
            itemName: pt,
            amount: 0
          })
        })
      })),
      PO = (0, Lt.memo)((function(tt) {
        let {
          label: pt,
          bindRef: ht,
          countRef: Lt,
          wordsRef: Rt
        } = tt;
        return (0, UA.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: ht,
          hidden: !0,
          children: [(0, UA.jsx)(uO, {
            item: pt.item
          }), pt.count >= 0 && (0, UA.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, UA.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Rt
            }), (0, UA.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Lt
            })]
          })]
        })
      })),
      gO = (0, Lt.memo)((function(tt) {
        let {
          store: pt
        } = tt;
        const {
          t: ht
        } = (0, OR.A)(), [Rt, At] = (0, Lt.useState)((() => pt.list()));
        return (0, Lt.useEffect)((() => (At(pt.list()), pt.subscribe((() => {
          At(pt.list())
        })))), [pt]), (0, Lt.useEffect)((() => {
          pt.setCountWords((tt => ht("buildAFactory2Game:labelSiloCount", {
            count: LA(tt)
          })))
        }), [pt, ht]), (0, UA.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Rt.map((tt => -2 === tt.count ? null : (0, UA.jsx)(PO, {
            label: tt,
            bindRef: pt.bind(tt.key),
            countRef: pt.bindCount(tt.key),
            wordsRef: pt.bindCount(tt.key, "words")
          }, tt.key)))
        })
      })),
      FO = {
        read: () => !0,
        write: () => {}
      };

    function nO(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }

    function vO(tt) {
      let [pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt] = tt;
      const Ot = void 0 === mt || void 0 === Tt ? function(tt) {
        return [Math.floor((tt - 1) / 2), 0]
      }(At) : [mt, Tt];
      return {
        kind: 0 === Gt ? "reactor" : "battery",
        box: uh([pt, ht, Lt], Rt, At, bt, Ut, Ot),
        formed: 1 === et,
        level: kt
      }
    }
    class ZO {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FO;
        this.guideSetting = tt, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = tt.read()
      }
      SK(tt) {
        var pt;
        const ht = new Map;
        for (const Lt of tt.baf2RxPlanList) {
          const tt = vO(Lt);
          ht.set(nO(tt.box.ctrl), tt)
        }
        this.plans = ht, this.layouts = new Map((null !== (pt = tt.baf2RxLayouts) && void 0 !== pt ? pt : []).map((tt => {
          let [pt, ht, Lt, Rt] = tt;
          return [nO([pt, ht, Lt]), Rt]
        }))), this.predicted.clear(), tt.baf2RxFormedAt && (this.formed = {
          ctrl: tt.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Lt of [...this.startersOff]) {
          const tt = ht.get(Lt);
          tt && !tt.formed || this.startersOff.delete(Lt)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((tt => this.planByKey(tt)))
      }
      planAt(tt) {
        return this.planByKey(nO(tt))
      }
      predictSize(tt, pt) {
        this.predicted.set(nO(tt), pt), this.changed()
      }
      unpredict(tt) {
        this.predicted.delete(nO(tt)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(tt) {
        var pt;
        const ht = nO(tt);
        return this.predicted.has(ht) ? null : null !== (pt = this.layouts.get(ht)) && void 0 !== pt ? pt : null
      }
      showsStarter(tt) {
        return !this.startersOff.has(nO(tt))
      }
      setStarter(tt, pt) {
        const ht = nO(tt);
        pt ? this.startersOff.delete(ht) : this.startersOff.add(ht), this.changed()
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
        const pt = this.plans.get(tt);
        if (!pt) return null;
        const ht = this.predicted.get(tt);
        return ht ? {
          ...pt,
          box: gh(pt.box, pt.kind, ht[0], ht[1], ht[2])
        } : pt
      }
      changed() {
        this.version++;
        for (const tt of this.listeners) tt()
      }
    }
    var yO = ht(864),
      NO = ht(42736);

    function wO(tt, pt) {
      const ht = tt.w - 2,
        Lt = tt.d - 2;
      return 1 === function(tt, pt, ht, Lt) {
        const [Rt, At, bt] = tt;
        if (Number(Rt <= 2) + Number(At <= 2) + Number(bt <= 2) >= 2) return function(tt, pt, ht) {
          return (tt + pt + ht) % 2 === 0 ? 1 : 3
        }(pt, ht, Lt);
        const [Ut, Gt] = Rt >= At && Rt >= bt ? [ht, Lt] : At >= bt ? [pt, Lt] : [pt, ht];
        return Ut % 2 === 0 && Gt % 2 === 0 ? 1 : 3
      }([ht, tt.h - 2, Lt], pt % ht, Math.floor(pt / (ht * Lt)), Math.floor(pt / ht) % Lt) ? "rod" : "channel"
    }

    function xO(tt, pt, ht) {
      if ("reactor" !== tt.kind || tt.formed || !pt) return !1;
      const Lt = vh(tt.box);
      for (let Rt = 0; Rt < Lt; Rt++) {
        const tt = ht(Rt);
        if (null !== tt && Qh(tt)) return !1
      }
      return !0
    }

    function HO(tt, pt, ht, Lt, Rt) {
      var At;
      let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Ut = Hh(tt.box, pt),
        Gt = ah(tt.kind, Ut, ht);
      if ("wrong" === Gt || "blocked" === Gt) return "wrong";
      if (!Rt) return null;
      if ("inside" === Ut && "reactor" === tt.kind && "Air" === Yh(ht)) {
        if (null !== bt) {
          var et;
          const ht = lm[Xm(bt, Vh(tt.box, pt))];
          return ht && null !== (et = hG(ht)) && void 0 !== et ? et : null
        }
        if (Lt) return wO(tt.box, Vh(tt.box, pt))
      }
      if ("missing" !== Gt) return null;
      const kt = Eh(tt.kind, Ut);
      return null === kt ? null : null !== (At = hG(kt)) && void 0 !== At ? At : null
    }
    const VO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cO(tt, pt, ht) {
      const Lt = ht => {
        const Lt = pt(wh(tt.box, ht));
        return null !== Lt && function(tt, pt) {
          return "reactor" !== tt.kind || pt !== yh(tt.box) && "inside" !== Hh(tt.box, pt)
        }(tt, ht) && "ok" !== ah(tt.kind, Hh(tt.box, ht), Lt)
      };
      if (ht) {
        const At = xh(tt.box, [Math.floor(ht[0]), Math.floor(ht[1]), Math.floor(ht[2])]);
        if (At >= 0 && (Lt(At) || (Rt = At, "reactor" === tt.kind && "inside" === Hh(tt.box, Rt) && "Air" === pt(wh(tt.box, Rt))))) return At
      }
      var Rt;
      const At = vh(tt.box);
      for (let bt = 0; bt < At; bt++)
        if (Lt(bt)) return bt;
      return -1
    }

    function zO(tt, pt) {
      return Math.floor(pt / (tt.w * tt.d))
    }

    function aO(tt, pt, ht) {
      return ht >= 0 && zO(tt, pt) > zO(tt, ht)
    }

    function EO(tt, pt) {
      return pt >= 0 && tt.h >= 3 && zO(tt, pt) === tt.h - 1
    }

    function SO(tt) {
      const pt = Yh(tt);
      return pt === kh || "Collider" === pt || "Laser" === pt || pt.startsWith("_Collider ")
    }

    function JO(tt, pt, ht, Lt) {
      if (Lt(tt)) return null;
      if (!VO.every((pt => {
          let [Lt, Rt, At] = pt;
          const bt = ht([tt[0] + Lt, tt[1] + Rt, tt[2] + At]);
          return null !== bt && !Xh("reactor", bt) && "reactor" !== Bh(bt)
        }))) return null;
      const Rt = sh("reactor").min,
        At = uh([tt[0], tt[1], tt[2]], function(tt, pt) {
          const ht = pt[0] - (tt[0] + .5),
            Lt = pt[2] - (tt[2] + .5);
          return Math.abs(ht) >= Math.abs(Lt) ? ht >= 0 ? 2 : 4 : Lt >= 0 ? 1 : 3
        }(tt, pt), Rt, Rt, Rt, Ph("reactor", Rt)),
        bt = yh(At);
      let Ut = !0;
      for (let Gt = 0; Gt < vh(At) && Ut; Gt++) {
        if (Gt === bt) continue;
        const tt = wh(At, Gt),
          pt = ht(tt);
        Ut = !Lt(tt) && (null === pt || !SO(pt))
      }
      return {
        box: At,
        fits: Ut
      }
    }
    const tr = pG,
      pr = "baf2Goal",
      hr = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Lr = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Rr = .4;

    function Ar(tt, pt) {
      let [ht, Lt, Rt] = tt;
      const At = (0, NO.o)([ht - .02, Lt - .02, Rt - .02], [ht + 1.02, Lt + 1.02, Rt + 1.02], .07);
      return pt && (At.push([
        [ht + .5, Lt + 1 + .7, Rt + .5],
        [.08, 1.4, .08]
      ]), At.push([
        [ht + .5, Lt + 1 + 1.4 + .2, Rt + .5],
        [Rr, Rr, Rr]
      ])), At
    }

    function br(tt, pt) {
      let [ht, Lt, Rt] = pt;
      return tt.isBlockInLoadedChunk(ht, Lt, Rt) ? tt.blockIdToBlockName(tt.getBlockId(ht, Lt, Rt)) : null
    }
    let Ur = null;
    const Gr = new Set;
    let er = null;

    function kr(tt) {
      Ur = tt;
      for (const pt of Gr) pt(tt)
    }
    class mr {
      constructor(tt) {
        var pt;
        this.plans = tt, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (pt = tt => {
          var pt, ht;
          this.setGoal(null !== (pt = null === tt || void 0 === tt ? void 0 : tt.goal) && void 0 !== pt ? pt : null, null !== (ht = null === tt || void 0 === tt ? void 0 : tt.startsBattery) && void 0 !== ht && ht)
        }, er ??= [oR.m.subscribe("setDirectionArrow", (tt => {
          let {
            id: pt,
            position: ht,
            text: Lt
          } = tt;
          pt === pr && kr({
            goal: [Math.floor(ht[0]), Math.floor(ht[1]), Math.floor(ht[2])],
            startsBattery: JSON.stringify(null !== Lt && void 0 !== Lt ? Lt : null).includes("arrowStartBattery")
          })
        })), oR.m.subscribe("clearDirectionArrow", (tt => {
          let {
            id: pt
          } = tt;
          null !== pt && pt !== pr || kr(null)
        }))], Gr.add(pt), pt(Ur), () => {
          Gr.delete(pt)
        })
      }
      onAfterRender(tt, pt) {
        const ht = performance.now();
        if (this.cues.length > 0) {
          const pt = .55 + .45 * Math.sin(ht / 1100 * Math.PI * 2);
          for (const ht of this.cues) tt.setGameMesh(ht, {
            visibility: pt
          })
        }
        if (ht - this.lastCheckMs < 150) return;
        this.lastCheckMs = ht;
        const Lt = this.plans.all().filter((tt => {
            const [ht, Lt, Rt] = tt.box.ctrl;
            return (!tt.formed || null !== this.plans.layoutOf(tt.box.ctrl)) && (ht - pt[0]) ** 2 + (Lt - pt[1]) ** 2 + (Rt - pt[2]) ** 2 <= 2304
          })),
          Rt = function(tt, pt) {
            const ht = yO.e.Bm,
              Lt = new Map;
            for (const At of pt) {
              const pt = wh(At.box, 0),
                bt = wh(At.box, vh(At.box) - 1),
                Ut = [Math.min(pt[0], bt[0]), Math.min(pt[1], bt[1]), Math.min(pt[2], bt[2])].map((tt => Math.floor(tt / ht))),
                Gt = [Math.max(pt[0], bt[0]), Math.max(pt[1], bt[1]), Math.max(pt[2], bt[2])].map((tt => Math.floor(tt / ht)));
              for (let ht = Ut[0]; ht <= Gt[0]; ht++)
                for (let pt = Ut[1]; pt <= Gt[1]; pt++)
                  for (let At = Ut[2]; At <= Gt[2]; At++) {
                    var Rt;
                    Lt.set(`${ht},${pt},${At}`, null !== (Rt = tt.getChunkVersion(ht, pt, At)) && void 0 !== Rt ? Rt : -1)
                  }
            }
            return Lt
          }(tt, Lt);
        this.plans.getVersion() === this.storeVersion && (function(tt, pt) {
          if (tt.size !== pt.size) return !1;
          for (const [ht, Lt] of tt)
            if (pt.get(ht) !== Lt) return !1;
          return !0
        }(Rt, this.chunkVersions) || ht - this.lastRescanMs < 600) || (this.lastRescanMs = ht, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Rt, this.redraw(tt, Lt))
      }
      dispose(tt) {
        this.unwatch(), Ur = null, this.clearMeshes(tt), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(tt, pt) {
        var ht;
        (null === tt || void 0 === tt ? void 0 : tt.join()) === (null === (ht = this.goal) || void 0 === ht ? void 0 : ht.join()) && pt === this.startsBattery || (this.goal = tt, this.startsBattery = pt, this.storeVersion = -1)
      }
      redraw(tt, pt) {
        const ht = pt => br(tt, pt),
          Lt = new Map,
          Rt = [],
          At = this.plans.guideOn();
        for (const et of pt) {
          const tt = At && xO(et, this.plans.showsStarter(et.box.ctrl), (tt => ht(wh(et.box, tt)))),
            pt = "reactor" === et.kind ? this.plans.layoutOf(et.box.ctrl) : null,
            bt = At && !et.formed ? cO(et, ht, this.goal) : -1;
          bt >= 0 && Rt.push([wh(et.box, bt), EO(et.box, bt)]);
          const Ut = vh(et.box);
          for (let Rt = 0; Rt < Ut; Rt++) {
            const Ut = wh(et.box, Rt),
              Gt = ht(Ut),
              kt = null === Gt ? null : HO(et, Rt, Gt, tt, At, pt);
            if (null !== kt) {
              const tt = "wrong" !== kt && aO(et.box, Rt, bt),
                pt = tt ? `${kt}Dim` : kt;
              let ht = Lt.get(pt);
              ht || (ht = {
                draw: {
                  ghost: kt,
                  dim: tt
                },
                list: []
              }, Lt.set(pt, ht)), ht.list.push(Ut)
            }
          }
        }
        if (At && this.startsBattery && this.goal) {
          const [tt, pt, Rt] = this.goal, At = [];
          for (const [Lt, bt, Ut] of hr) {
            const Gt = [tt + Lt, pt + bt, Rt + Ut];
            "Air" === ht(Gt) && At.push(Gt)
          }
          if (At.length > 0) {
            var bt;
            const tt = null !== (bt = Lt.get("cell")) && void 0 !== bt ? bt : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            tt.list.push(...At), Lt.set("cell", tt)
          }
        }
        const Ut = [...Lt.keys()].sort(),
          Gt = [...Ut.map((tt => `${tt}:${Lt.get(tt).list.join(";")}`)), `cue:${Rt.join(";")}`].join("|");
        if (Gt !== this.shownKey) {
          this.shownKey = Gt, this.clearMeshes(tt);
          for (const pt of Ut) {
            const {
              draw: ht,
              list: Rt
            } = Lt.get(pt);
            this.meshes.push(this.build(tt, ht, Rt))
          }
          for (const [pt, ht] of Rt) this.cues.push((0, NO.j)(tt, Ar(pt, ht), Lr))
        }
      }
      build(tt, pt, ht) {
        let {
          ghost: Lt,
          dim: Rt
        } = pt;
        const {
          size: At,
          colour: bt,
          alpha: Ut
        } = tr[Lt], Gt = ht[0], et = [], kt = [];
        for (const [mt, Tt, Ot] of ht)(0, NO.g)(et, kt, [mt - Gt[0] + .5, Tt - Gt[1] + .5, Ot - Gt[2] + .5], [At, At, At]);
        return tt.createGameMesh({
          positions: et,
          indices: kt
        }, {
          rgb: bt,
          alpha: Ut * (Rt ? .3 : 1)
        }, Gt)
      }
      clearMeshes(tt) {
        for (const pt of [...this.meshes, ...this.cues]) tt.disposeGameMesh(pt);
        this.meshes = [], this.cues = []
      }
    }
    const Tr = [.56, .83, 1],
      Or = [1, .3, .25];
    class rr {
      constructor(tt) {
        this.plans = tt, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, pt, ht) {
        var Lt;
        const Rt = performance.now();
        if (Rt - this.lastCheckMs < 150) return;
        this.lastCheckMs = Rt;
        const At = pt => br(tt, pt),
          bt = null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name,
          Ut = bt && "Reactor Frame" === Yh(bt) ? tt.getTargetedBlock() : null,
          Gt = Ut ? [Ut.MK[0], Ut.MK[1], Ut.MK[2]] : null,
          et = null !== Gt && "Air" === At(Gt) && Gt.every(((tt, pt) => Math.abs(tt + .5 - ht[pt]) <= 8)) ? JO(Gt, ht, At, (tt => this.inPlan(tt))) : null,
          kt = et ? `${et.box.ctrl.join()}|${et.box.rot}|${et.fits}` : "";
        kt !== this.shownKey && this.show(tt, kt, et)
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      inPlan(tt) {
        return this.plans.all().some((pt => xh(pt.box, tt) >= 0))
      }
      show(tt, pt, ht) {
        if (this.clear(tt), this.shownKey = pt, !ht) return;
        const {
          box: Lt,
          fits: Rt
        } = ht, At = Rt ? Tr : Or, {
          lo: bt,
          hi: Ut
        } = GG(Lt);
        this.meshes.push((0, NO.j)(tt, (0, NO.o)(bt, Ut, .05), {
          rgb: At,
          alpha: 1
        }));
        const Gt = [],
          et = wh(Lt, 0)[1];
        for (let kt = 0; kt < Lt.w * Lt.d; kt++) {
          const [tt, , pt] = wh(Lt, kt);
          Gt.push([
            [tt + .5, et + .02 + .01, pt + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, NO.j)(tt, Gt, {
          rgb: At,
          alpha: .25
        }))
      }
      clear(tt) {
        for (const pt of this.meshes) tt.disposeGameMesh(pt);
        this.meshes = []
      }
    }
    const fr = "buildAFactory2Game:";

    function Kr(tt, pt, ht) {
      const Lt = tt => {
          const [ht, Lt, Rt] = tt.box.ctrl;
          return ht === pt[0] && Lt === pt[1] && Rt === pt[2]
        },
        Rt = tt.find((tt => Lt(tt) || xh(tt.box, pt) >= 0));
      if (!Rt) return null;
      const At = function(tt, pt, ht) {
        const {
          w: Lt,
          h: Rt,
          d: At
        } = tt.box, bt = "reactor" === tt.kind ? `${fr}rxTitle` : `${fr}batTitle`;
        if (tt.formed) return {
          key: `${fr}lookPlanFormed`,
          kindKey: bt,
          w: Lt,
          h: Rt,
          d: At,
          count: 0
        };
        let Ut = 0,
          Gt = 0;
        for (let kt = 0; kt < vh(tt.box); kt++) {
          const pt = ht(wh(tt.box, kt)),
            Lt = null === pt ? "ok" : ah(tt.kind, Hh(tt.box, kt), pt);
          Ut += "missing" === Lt ? 1 : 0, Gt += "wrong" === Lt || "blocked" === Lt ? 1 : 0
        }
        const et = function(tt, pt, ht) {
          if (pt < 0 || null === ht) return;
          const Lt = Hh(tt.box, pt),
            Rt = ah(tt.kind, Lt, ht);
          return "blocked" === Rt ? `${fr}lookWhy_blocked` : "wrong" === Rt ? "ctrl" === Lt ? `${fr}lookWhy_ctrl` : `${fr}lookWhy_reactor_${Lt}` : void 0
        }(tt, xh(tt.box, pt), ht([pt[0], pt[1], pt[2]]));
        if (Ut > 0) return {
          key: `${fr}lookPlanToBuild`,
          kindKey: bt,
          w: Lt,
          h: Rt,
          d: At,
          count: Ut,
          why: et
        };
        if (Gt > 0) return {
          key: `${fr}lookPlanTakeOut`,
          kindKey: bt,
          w: Lt,
          h: Rt,
          d: At,
          count: Gt,
          why: et
        };
        return {
          key: "reactor" === tt.kind ? `${fr}lookPlanNoRods` : `${fr}lookPlanDone`,
          kindKey: bt,
          w: Lt,
          h: Rt,
          d: At,
          count: 0
        }
      }(Rt, pt, ht);
      return "reactor" === Rt.kind && Lt(Rt) ? {
        ...At,
        ctrl: !0
      } : At
    }

    function ir(tt, pt) {
      return tt === pt || null !== tt && null !== pt && tt.key === pt.key && tt.kindKey === pt.kindKey && tt.w === pt.w && tt.h === pt.h && tt.d === pt.d && tt.count === pt.count && tt.why === pt.why && tt.ctrl === pt.ctrl
    }

    function qr() {
      return performance.now()
    }
    class or {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qr;
        this.now = tt, this.sentAt = void 0, this.sentAt = tt()
      }
      answered() {
        return this.age() > QR.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Ir {
      constructor() {
        this.echoes = []
      }
      add(tt) {
        this.echoes = this.echoes.filter((tt => !tt.answered())), this.echoes.push(tt)
      }
      answered() {
        var tt, pt;
        return null === (tt = null === (pt = this.echoes.at(-1)) || void 0 === pt ? void 0 : pt.answered()) || void 0 === tt || tt
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((tt => tt.answered()))
      }
      age() {
        var tt, pt;
        return null !== (tt = null === (pt = this.echoes.at(-1)) || void 0 === pt ? void 0 : pt.age()) && void 0 !== tt ? tt : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Qr {
      constructor(tt) {
        this.send = tt, this.value = null, this.sent = null, this.echoes = new Ir, this.down = !1, this.timer = null
      }
      shown(tt) {
        return null === this.value ? tt : this.down || this.value !== this.sent ? this.value : tt === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), tt) : this.value
      }
      pendingFor(tt) {
        return null !== this.value && this.value === this.sent && tt !== this.value ? this.echoes.age() : null
      }
      assume(tt, pt) {
        this.disarm(), this.down = !1, this.value = tt, this.sent = tt, this.echoes.clear(), this.echoes.add(pt)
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
    class Yr {
      constructor() {
        this.pending = new Map
      }
      set(tt, pt, ht) {
        var Lt;
        const Rt = null !== (Lt = this.pending.get(tt)) && void 0 !== Lt ? Lt : {
          on: pt,
          echoes: new Ir
        };
        Rt.on = pt, Rt.echoes.add(ht), this.pending.set(tt, Rt)
      }
      shown(tt) {
        let pt = tt;
        for (const [ht, {
            on: Lt,
            echoes: Rt
          }] of this.pending) 0 !== (tt & ht) === Lt && Rt.agreeCounts() || Rt.answered() ? this.pending.delete(ht) : pt = Lt ? pt | ht : pt & ~ht;
        return pt
      }
      pendingMask() {
        let tt = 0;
        for (const pt of this.pending.keys()) tt |= pt;
        return tt
      }
      pendingFor(tt) {
        let pt = null;
        for (const [Lt, {
            on: Rt,
            echoes: At
          }] of this.pending) {
          if (void 0 !== tt && 0 !== (tt & Lt) === Rt) continue;
          const bt = At.age();
          var ht;
          if (null !== bt) pt = Math.max(null !== (ht = pt) && void 0 !== ht ? ht : 0, bt)
        }
        return pt
      }
      clear() {
        this.pending.clear()
      }
    }
    class Br {
      constructor() {
        this.dims = null, this.echoes = new Ir, this.unmet = null
      }
      shown(tt) {
        var pt;
        return this.dims && (Dr(this.dims, tt) && this.echoes.agreeCounts() || this.echoes.answered()) && (Dr(this.dims, tt) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (pt = this.dims) && void 0 !== pt ? pt : tt
      }
      takeUnmet() {
        const tt = this.unmet;
        return this.unmet = null, tt
      }
      set(tt, pt) {
        this.dims = tt, this.echoes.add(pt)
      }
      pendingFor(tt) {
        return null === this.dims || tt && Dr(this.dims, tt) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Dr(tt, pt) {
      return tt[0] === pt[0] && tt[1] === pt[1] && tt[2] === pt[2]
    }
    class Mr {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qr;
        this.now = tt, this.taps = new Map
      }
      tap(tt, pt, ht) {
        return !this.busy(tt) && (this.taps.set(tt, {
          at: this.now(),
          done: pt
        }), ht(), !0)
      }
      settle(tt) {
        for (const [pt, ht] of [...this.taps]) ht.done(tt) && this.taps.delete(pt)
      }
      busy(tt) {
        const pt = this.taps.get(tt);
        return !!pt && (!(this.now() - pt.at >= QR.b) || (this.taps.delete(tt), !1))
      }
      busyIds() {
        const tt = new Set;
        for (const pt of [...this.taps.keys()]) this.busy(pt) && tt.add(pt);
        return tt
      }
      clear() {
        this.taps.clear()
      }
    }

    function Cr() {
      return performance.now()
    }

    function jr(tt) {
      const pt = tt.baf2RxNeed.map((tt => {
        let [pt, ht] = tt;
        return [pt, ht]
      }));
      return JSON.stringify([tt.baf2RxFormed, pt, tt.baf2RxBad, tt.baf2RxCells])
    }

    function lr(tt, pt) {
      const ht = 0 !== (pt & Wt),
        Lt = 0 !== (tt.baf2RxFlags & Wt);
      return !ht || Lt || "running" !== tt.baf2RxState && "idle" !== tt.baf2RxState ? !ht && Lt && "scram" === tt.baf2RxState && tt.baf2RxFuel > 0 ? "idle" : tt.baf2RxState : "scram"
    }

    function Xr(tt) {
      return JSON.stringify([tt.baf2BatFormed, tt.baf2BatNeed, tt.baf2BatBad])
    }

    function sr(tt) {
      return tt.join(",")
    }
    class dr {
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
    class Wr {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(tt, pt) {
        this.lastAt = tt, this.lastUntil = tt + pt
      }
      answered(tt) {
        return this.lastAt >= tt || tt < this.lastUntil
      }
    }
    class ur {
      constructor(tt, pt) {
        this.send = tt, this.now = pt, this.hold = new Br, this.picked = null, this.notTaken = null
      }
      shown(tt) {
        const pt = this.hold.shown(tt);
        if (this.hold.takeUnmet() && this.picked) {
          var ht;
          const {
            plans: pt,
            ctrl: Lt,
            at: Rt
          } = this.picked;
          this.picked = null, pt.unpredict(Lt), null === (ht = this.notTaken) || void 0 === ht || ht.call(this, tt, Rt)
        }
        return pt
      }
      pendingFor(tt) {
        return this.hold.pendingFor(tt)
      }
      BO(tt, pt, ht) {
        tt.predictSize(pt, ht), this.picked = {
          plans: tt,
          ctrl: pt,
          at: this.now()
        }, this.send(dt(pt, "plan", ...ht)), this.hold.set(ht, new or(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Pr {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cr;
        this.plans = tt, this.readInterior = pt, this.sendRequest = ht, this.now = Lt, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Yr, this.throttle = void 0, this.oneShots = void 0, this.listeners = new dr, this.redraw = null, this.size = new ur(ht, Lt), this.oneShots = new Mr(Lt), this.throttle = new Qr((tt => this.sendEchoed("throttle", tt)))
      }
      set(tt) {
        !tt.baf2RxOpen && this.raw && sr(this.raw.baf2RxAt) === sr(tt.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(tt), this.bm(tt)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.raw && (this.size.BO(this.plans, this.raw.baf2RxAt, tt), this.bm(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const tt = this.raw.baf2RxAt;
        this.plans.setStarter(tt, !this.plans.showsStarter(tt)), this.bm(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.bm(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.bm(this.raw)
      }
      send(tt) {
        if (this.raw) {
          for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
          this.sendRequest(dt(this.raw.baf2RxAt, tt, ...ht))
        }
      }
      tap(tt, pt) {
        this.raw && this.oneShots.tap(tt, function(tt, pt) {
          if ("start" === tt) return tt => 0 === (tt.baf2RxFlags & Wt);
          if ("odConfirm" === tt) return tt => 0 !== (tt.baf2RxFlags & ut);
          const ht = jr(pt);
          return tt => jr(tt) !== ht
        }(tt, this.raw), pt) && ("start" === tt && (this.startedAt = this.now()), this.bm(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Wt, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(tt, pt) {
        if (!this.raw) return;
        const ht = tt === Wt ? this.sendEchoed(pt ? "scram" : "start") : this.sendEchoed("od", pt ? 1 : 0);
        this.flags.set(tt, pt, ht), pt && tt === Wt && this.throttle.assume(0, ht), this.bm(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(tt) {
        this.throttle.drag(tt), this.raw && this.bm(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.bm(this.raw)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(tt) {
        for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
        return this.sendRequest(dt(this.raw.baf2RxAt, tt, ...ht)), new or(this.now)
      }
      bm(tt) {
        var pt;
        this.raw = tt;
        const ht = this.flags.shown(tt.baf2RxFlags),
          Lt = {
            ...tt,
            baf2RxFlags: ht,
            baf2RxTarget: this.throttle.shown(tt.baf2RxTarget),
            baf2RxState: lr(tt, ht)
          },
          Rt = this.size.shown(Lt.baf2RxDims),
          At = this.throttle.pendingFor(),
          bt = [this.throttle.pendingFor(tt.baf2RxTarget), this.flags.pendingFor(tt.baf2RxFlags), this.size.pendingFor(tt.baf2RxDims)].some((tt => null !== tt)),
          Ut = this.oneShots.busyIds(),
          Gt = Lt.baf2RxAt;
        let et, kt, mt = null,
          Tt = [Math.max(0, Rt[0] - 2), Math.max(0, Rt[1] - 2), Math.max(0, Rt[2] - 2)];
        if (Lt.baf2RxFormed) {
          const [tt, pt, ht] = Lt.baf2RxDims;
          Tt = [Math.max(0, tt - 2), Math.max(0, pt - 2), Math.max(0, ht - 2)], et = Array.from(Lt.baf2RxCells, Number), kt = `${Tt.join(",")}:${Lt.baf2RxCells}`
        } else {
          var Ot;
          const tt = null === (Ot = this.plans.planAt(Gt)) || void 0 === Ot ? void 0 : Ot.box,
            pt = tt ? gh(tt, "reactor", ...Rt) : uh(Gt, 1, ...Rt, Ph("reactor", Rt[0])),
            ht = this.readInterior(pt);
          mt = XU(Tt, ht), et = ht, kt = `${Tt.join(",")}:${ht.join("")}`
        }(null === (pt = this.looksOf) || void 0 === pt ? void 0 : pt.key) !== kt && (this.looksOf = {
          key: kt,
          looks: gU(Tt, et)
        }), this.view = {
          status: Lt,
          dims: Rt,
          plan: mt,
          inner: Tt,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Gt),
          odConfirmed: this.odConfirmed || 0 !== (Lt.baf2RxFlags & Zt),
          guide: this.plans.guideOn(),
          throttlePending: null !== At,
          pendingFlags: this.flags.pendingMask(),
          busy: Ut,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (bt || Ut.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.bm(this.raw)
        }), 250))
      }
    }
    class gr {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cr;
        this.plans = tt, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new dr, this.redraw = null, this.size = new ur(pt, ht), this.oneShots = new Mr(ht)
      }
      set(tt) {
        !tt.baf2BatOpen && this.view && sr(this.view.status.baf2BatAt) === sr(tt.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(tt), this.bm(tt)
      }
      tap(tt, pt) {
        if (!this.view) return;
        const ht = Xr(this.view.status);
        this.oneShots.tap(tt, (tt => Xr(tt) !== ht), pt) && this.bm(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(tt) {
        this.size.notTaken = tt
      }
      resize(tt) {
        this.view && (this.size.BO(this.plans, this.view.status.baf2BatAt, tt), this.bm(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.bm(this.view.status)
      }
      subscribe(tt) {
        return this.listeners.subscribe(tt)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      bm(tt) {
        const pt = this.size.shown(tt.baf2BatDims),
          ht = this.oneShots.busyIds();
        this.view = {
          status: tt,
          dims: pt,
          capacity: EU(pt, tt.baf2BatDims) ? tt.baf2BatCapacity : vU(...pt),
          guide: this.plans.guideOn(),
          busy: ht
        }, this.listeners.notify(), ht.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.bm(this.view.status)
        }), 250))
      }
    }
    const Fr = "buildAFactory2Game:";

    function nr() {
      var tt;
      const pt = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!pt) return null;
      const ht = pt.querySelector(".ExitButton");
      return function(tt, pt) {
        const ht = pt ? pt.left - 8 : tt.right;
        return {
          left: tt.left,
          top: tt.top,
          width: Math.max(0, ht - tt.left),
          height: tt.height
        }
      }(pt.getBoundingClientRect(), null !== (tt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect()) && void 0 !== tt ? tt : null)
    }
    const vr = (0, Lt.memo)((function(tt) {
      let {
        store: pt
      } = tt;
      const {
        t: ht
      } = (0, OR.A)(), [Rt, At] = (0, Lt.useState)((() => pt.get())), [bt, Ut] = (0, Lt.useState)((() => performance.now()));
      (0, Lt.useEffect)((() => (At(pt.get()), pt.subscribe((() => {
        At(pt.get()), Ut(performance.now())
      })))), [pt]);
      const {
        alarm: Gt,
        boomAt: et
      } = Rt, kt = null !== Gt && null !== Gt.secs, [mt, Tt] = (0, Lt.useState)(null);
      (0, Lt.useEffect)((() => {
        if (!kt) return;
        Tt(nr());
        const tt = setInterval((() => {
          Ut(performance.now()), Tt(nr())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [kt]);
      const [Ot, rt] = (0, Lt.useState)(!1);
      return (0, Lt.useEffect)((() => {
        if (et === -1 / 0) return;
        rt(!0);
        const tt = setTimeout((() => {
          rt(!1)
        }), 1300);
        return () => {
          clearTimeout(tt)
        }
      }), [et]), (0, UA.jsxs)(UA.Fragment, {
        children: [null !== Gt && (0, UA.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: ht(Gt.hot ? `${Fr}rxAlarmSiren` : `${Fr}rxAlarmDamaged`, {
            amount: String(Gt.damage)
          })
        }), null !== Gt && null !== Gt.secs && (0, UA.jsx)("div", {
          className: mt ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== mt && void 0 !== mt ? mt : void 0,
          "aria-live": "assertive",
          children: ht(`${Fr}rxAlarmCountdown`, {
            amount: String((ft = Gt.secs, Kt = bt - Gt.receivedAt, Math.max(1, Math.ceil(ft - Kt / 1e3))))
          })
        }), Ot && (0, UA.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var ft, Kt
    }));
    class Zr {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      SK(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const ht = tt.baf2RxAlarmAt.join(",");
        let Lt = this.snapshot.boomAt;
        if (tt.baf2RxAlarmBoom) this.byReactor.delete(ht), Lt = pt;
        else if (tt.baf2RxAlarmDamage <= 0) this.byReactor.delete(ht);
        else {
          var Rt;
          this.byReactor.set(ht, {
            damage: tt.baf2RxAlarmDamage,
            secs: null !== (Rt = tt.baf2RxAlarmSecs) && void 0 !== Rt ? Rt : null,
            hot: !0 === tt.baf2RxAlarmHot,
            receivedAt: pt
          })
        }
        this.bm(Lt)
      }
      retain(tt) {
        let pt = !1;
        for (const ht of [...this.byReactor.keys()]) tt.has(ht) || (this.byReactor.delete(ht), pt = !0);
        pt && this.bm(this.snapshot.boomAt)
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
      bm(tt) {
        let pt = null;
        for (const ht of this.byReactor.values())(!pt || ht.damage > pt.damage) && (pt = ht);
        this.snapshot = {
          alarm: pt,
          boomAt: tt
        };
        for (const ht of this.listeners) ht()
      }
    }
    const yr = {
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

    function Nr(tt) {
      return [tt[0], tt[1], tt[2]]
    }

    function wr(tt) {
      return `${tt[0]},${tt[1]},${tt[2]}`
    }
    class xr {
      constructor(tt) {
        if (this.plans = tt, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var tt;
            return {
              active: this.glows.flatMap((tt => {
                let {
                  record: pt
                } = tt;
                return pt ? [pt] : []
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
      check(tt, pt, ht) {
        const Lt = new Set(pt.map((tt => wr(tt.box.ctrl))));
        for (const bt of function(tt, pt) {
            const ht = [],
              Lt = new Map(tt);
            tt.clear();
            for (const Rt of pt) {
              const pt = nO(Rt.box.ctrl),
                At = Rt.formed ? Rt.level : 0;
              tt.set(pt, At), At > 0 && 0 === Lt.get(pt) && ht.push(Rt)
            }
            return ht
          }(this.levels, this.plans.all())) Lt.has(wr(bt.box.ctrl)) && this.show(tt, bt, "on", ht);
        const Rt = this.plans.lastFormed();
        if (null === Rt || Rt.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Rt.receivedAt;
        const At = function(tt, pt) {
          var ht;
          const Lt = nO(tt);
          return null !== (ht = pt.find((tt => nO(tt.box.ctrl) === Lt))) && void 0 !== ht ? ht : null
        }(Rt.ctrl, pt);
        return At && this.show(tt, At, "formed", ht), At
      }
      fade(tt, pt) {
        0 !== this.glows.length && (this.glows = this.glows.filter((ht => {
          let {
            mesh: Lt,
            glow: Rt,
            startMs: At,
            record: bt
          } = ht;
          const Ut = (pt - At) / yr[Rt].ms;
          return Ut >= 1 ? (tt.disposeGameMesh(Lt), bt && (bt.endMs = pt), !1) : (tt.setGameMesh(Lt, {
            visibility: "formed" === Rt ? 1 - Ut : Math.sin(Math.PI * Ut)
          }), !0)
        })))
      }
      dispose(tt) {
        for (const {
            mesh: ht
          }
          of this.glows) tt.disposeGameMesh(ht);
        this.glows = [], this.levels.clear();
        const pt = "undefined" !== typeof window ? window : null;
        (null === pt || void 0 === pt ? void 0 : pt.baf2Glows) === this.devAccessor && delete pt.baf2Glows
      }
      show(tt, pt, ht, Lt) {
        const {
          lo: Rt,
          hi: At
        } = GG(pt.box);
        let bt = null;
        this.devLog && (bt = {
          glow: ht,
          ctrl: Nr(pt.box.ctrl),
          lo: Nr(Rt),
          hi: Nr(At),
          startMs: Lt,
          endMs: null
        }, this.devLog.push(bt), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(tt, ht, (0, NO.o)(Rt, At, yr[ht].thick)),
          glow: ht,
          startMs: Lt,
          record: bt
        })
      }
      build(tt, pt, ht) {
        const Lt = (0, NO.j)(tt, ht, {
          rgb: yr[pt].colour,
          alpha: 1
        });
        return tt.setGameMesh(Lt, {
          visibility: 0
        }), Lt
      }
    }
    const Hr = 1 / .6,
      Vr = {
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
        blendMode: mU.h.Standard,
        soft: !0
      },
      cr = {
        ...Vr,
        size: [.25, .4],
        count: 2
      };

    function zr(tt) {
      return {
        colours: [tt, tt],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: mU.h.Add,
        soft: !1
      }
    }
    const ar = zr([150, 225, 255]),
      Er = zr([185, 145, 255]),
      Sr = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Jr(tt) {
      const pt = Dp[tt];
      return null === pt.fuelSlot || ap(pt) ? Sr.includes(tt) ? Er : ar : Vr
    }
    const tf = {
        kind: "smokePuff"
      },
      pf = [.2, .025, .2];

    function hf(tt, pt) {
      const [
        [ht, Lt, Rt],
        [At, bt, Ut]
      ] = tt.colours;
      return {
        texture: tt.soft ? tf : "square_particle",
        capacity: pt,
        minLifeTime: tt.life[0] / Hr,
        maxLifeTime: tt.life[1] / Hr,
        minEmitPower: tt.power[0] * Hr,
        maxEmitPower: tt.power[1] * Hr,
        minSize: tt.size[0],
        maxSize: tt.size[1],
        emitRate: 0,
        gravity: [0, tt.lift * Hr * Hr, 0],
        dir1: [-tt.spread, 1, -tt.spread],
        dir2: [tt.spread, 1, tt.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [ht, Lt, Rt, tt.alpha],
          maxColor: [At, bt, Ut, tt.alpha]
        }, {
          timeFraction: 1,
          minColor: [ht, Lt, Rt, 0],
          maxColor: [At, bt, Ut, 0]
        }],
        blendMode: tt.blendMode
      }
    }
    class Lf {
      constructor(tt) {
        this.fixed = tt, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(tt, pt, ht) {
        var Lt;
        if (ht === this.lastFrame) return !1;
        this.lastFrame = ht;
        const Rt = this.at;
        Rt[0] = pt[0] + .5, Rt[1] = pt[1] + 1.025, Rt[2] = pt[2] + .5;
        const At = null !== (Lt = this.fixed) && void 0 !== Lt ? Lt : Ut() ? cr : Vr;
        let bt = this.particles.get(At);
        return bt || (bt = tt.createParticles(function(tt) {
          return hf(tt, Math.ceil(12 * tt.count * tt.life[1]) + tt.count)
        }(At), {
          pos: Rt,
          half: pf
        }), this.particles.set(At, bt)), bt.moveTo(Rt), bt.emit(At.count), !0
      }
      dispose() {
        for (const tt of this.particles.values()) tt.stop();
        this.particles.clear()
      }
    }
    class Rf {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(tt) {
        this.indexed = !0;
        for (const pt of qp) {
          const ht = Jr(pt);
          for (let Lt = 1; Lt <= 4; Lt++) {
            const Rt = tt.blockNameToBlockId(`${pt}|meta|rot${Lt}|Running`, !0);
            if (null === Rt) continue;
            let At = this.pufferIndexByStyle.get(ht);
            void 0 === At && (At = this.pufferList.push(new Lf(ht === Vr ? null : ht)) - 1, this.pufferIndexByStyle.set(ht, At)), this.pufferIndexById[Rt] = At + 1
          }
        }
      }
      onAfterRender(tt, pt) {
        this.indexed || this.index(tt);
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
        this.lastMs = ht, this.frame++, tt.particlesEnabled() ? (this.scan(tt, pt), this.puff(tt, Lt)) : this.sources = []
      }
      dispose() {
        for (const tt of this.pufferList) tt.dispose();
        this.sources = [], this.found = []
      }
      scan(tt, pt) {
        0 === this.scanRow && (this.origin = [Math.floor(pt[0]) - 12, Math.floor(pt[1]) - 6, Math.floor(pt[2]) - 12]);
        const ht = Math.min(this.scanRow + 16, 325),
          [Lt, Rt, At] = this.origin,
          bt = this.hits;
        bt.length = 0;
        for (let Ut = this.scanRow; Ut < ht; Ut++) {
          const pt = Lt + Ut % 25,
            ht = Rt + Math.floor(Ut / 25);
          tt.scanBlocks(pt, ht, At, pt + 1, ht + 1, At + 25, this.pufferIndexById, bt)
        }
        for (let Ut = 0; Ut < bt.length; Ut += 4) {
          const tt = bt[Ut + 3];
          this.found.push({
            pos: [bt[Ut], bt[Ut + 1], bt[Ut + 2]],
            Vk: tt,
            puffer: this.pufferList[this.pufferIndexById[tt] - 1]
          })
        }
        this.scanRow = ht, 325 === ht && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(tt, pt) {
        const ht = this.sources.length;
        if (0 !== ht) {
          this.budget = Math.min(this.budget + Math.min(ht / 1.2, 12) * pt, 2);
          for (let pt = 0; pt < ht && this.budget >= 1; pt++) {
            const pt = this.sources[this.cursor % ht];
            this.cursor = (this.cursor + 1) % ht, tt.getBlockId(pt.pos[0], pt.pos[1], pt.pos[2]) === pt.Vk && (pt.puffer.puff(tt, pt.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Af = {
        ...zr([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      bf = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Uf(tt) {
      return 0 === tt.spots.length ? 0 : Math.min(1 * tt.level, 4)
    }

    function Gf(tt) {
      return 0 === tt.glass.length ? 0 : Math.min(.75 * tt.level, 3)
    }

    function ef(tt) {
      return `${tt.ctrl.join(",")}:${tt.rot}:${tt.cu},${tt.cv}:${tt.w},${tt.h},${tt.d}`
    }

    function kf(tt, pt) {
      const ht = pt.w - 2,
        Lt = pt.h - 2,
        Rt = pt.d - 2,
        At = [];
      for (let bt = 0; bt < ht * Lt * Rt; bt++) {
        const Ut = bt % ht,
          Gt = Math.floor(bt / ht) % Rt,
          et = Math.floor(bt / (ht * Rt));
        if (Ut > 0 && Ut < ht - 1 && Gt > 0 && Gt < Rt - 1 && et > 0 && et < Lt - 1) continue;
        const kt = wh(pt, ch(pt, bt)),
          mt = br(tt, kt);
        if (null !== mt && "Fuel Rod" === Yh(mt))
          for (const pt of bf) {
            const ht = [kt[0] + pt[0], kt[1] + pt[1], kt[2] + pt[2]];
            Tf(tt, ht) && At.push(Of(ht, pt))
          }
      }
      return At
    }

    function mf(tt, pt) {
      const {
        lo: ht,
        hi: Lt
      } = GG(pt), Rt = [];
      for (let At = ht[0]; At < Lt[0]; At++)
        for (let pt = ht[1]; pt < Lt[1]; pt++) {
          const bt = At === ht[0] || At === Lt[0] - 1 || pt === ht[1] || pt === Lt[1] - 1 ? 1 : Math.max(1, Lt[2] - 1 - ht[2]);
          for (let Ut = ht[2]; Ut < Lt[2]; Ut += bt) {
            const bt = [At, pt, Ut];
            if (!Tf(tt, bt)) continue;
            const Gt = At === ht[0] ? bf[1] : At === Lt[0] - 1 ? bf[0] : Ut === ht[2] ? bf[5] : Ut === Lt[2] - 1 ? bf[4] : pt === ht[1] ? bf[3] : bf[2];
            Rt.push(Of(bt, Gt))
          }
        }
      return Rt
    }

    function Tf(tt, pt) {
      const ht = br(tt, pt);
      return null !== ht && "Reactor Glass" === Yh(ht)
    }

    function Of(tt, pt) {
      return [
        [tt[0] + .5 + .55 * pt[0], tt[1] + .5 + .55 * pt[1], tt[2] + .5 + .55 * pt[2]],
        [0 === pt[0] ? .4 : .02, 0 === pt[1] ? .4 : .02, 0 === pt[2] ? .4 : .02]
      ]
    }
    class rf {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(tt, pt, ht, Lt) {
        const Rt = [],
          At = new Set;
        for (const et of pt) {
          var bt, Ut, Gt;
          const {
            box: pt
          } = et;
          if ("reactor" !== et.kind || et.level <= 0 || (pt.ctrl[0] - ht[0]) ** 2 + (pt.ctrl[1] - ht[1]) ** 2 + (pt.ctrl[2] - ht[2]) ** 2 > 576) continue;
          const kt = ef(pt);
          At.add(kt);
          let mt = this.spots.get(kt);
          if ((!mt || Lt - mt.at > 3e3) && (mt = {
              at: Lt,
              spots: kf(tt, pt),
              glass: mf(tt, pt)
            }, this.spots.set(kt, mt)), 0 === mt.spots.length && 0 === mt.glass.length) continue;
          const Tt = this.sparking.find((tt => tt.key === kt));
          Rt.push({
            key: kt,
            level: et.level,
            spots: mt.spots,
            glass: mt.glass,
            budget: null !== (bt = null === Tt || void 0 === Tt ? void 0 : Tt.budget) && void 0 !== bt ? bt : 0,
            cursor: null !== (Ut = null === Tt || void 0 === Tt ? void 0 : Tt.cursor) && void 0 !== Ut ? Ut : 0,
            glassBudget: null !== (Gt = null === Tt || void 0 === Tt ? void 0 : Tt.glassBudget) && void 0 !== Gt ? Gt : 0
          })
        }
        for (const et of this.spots.keys()) At.has(et) || this.spots.delete(et);
        this.sparking = Rt
      }
      emit(tt, pt, ht) {
        var Lt;
        if (0 === this.sparking.length || !tt.particlesEnabled() || ht === this.lastFrame) return;
        this.lastFrame = ht;
        let Rt = 0,
          At = 0;
        for (const rt of this.sparking) Rt += Uf(rt), At += Gf(rt);
        const bt = Rt > 8 ? 8 / Rt : 1,
          Ut = At > 6 ? 6 / At : 1;
        let Gt, et = null,
          kt = null;
        for (const rt of this.sparking) rt.budget = Math.min(rt.budget + Uf(rt) * bt * pt, 2), rt.budget >= 1 && (!et || rt.budget > et.budget) && (et = rt), rt.glassBudget = Math.min(rt.glassBudget + Gf(rt) * Ut * pt, 2), rt.glassBudget >= 1 && (!kt || rt.glassBudget > kt.glassBudget) && (kt = rt);
        if (et) et.budget--, Gt = et.spots[et.cursor++ % et.spots.length];
        else {
          if (!kt) return;
          kt.glassBudget--, Gt = kt.glass[Math.floor(Math.random() * kt.glass.length)]
        }
        const [mt, Tt] = Gt, Ot = null !== (Lt = this.emitter) && void 0 !== Lt ? Lt : this.create(tt, mt, Tt);
        Ot.moveTo(mt, Tt), Ot.emit(Af.count)
      }
      dispose() {
        var tt;
        null === (tt = this.emitter) || void 0 === tt || tt.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(tt, pt, ht) {
        const Lt = Math.ceil(14 * Af.count * Af.life[1]) + Af.count;
        return this.emitter = tt.createParticles(hf(Af, Lt), {
          pos: pt,
          half: ht
        }), this.emitter
      }
    }
    const ff = [2, 3.2],
      Kf = 1 / 3,
      qf = 1 / .6,
      of = {
        texture: tf,
        capacity: Math.ceil(18 * ff[1]) + 4,
        minLifeTime: ff[0] / qf,
        maxLifeTime: ff[1] / qf,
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
        blendMode: mU.h.Standard
      };
    class If {
      constructor(tt) {
        this.plans = tt, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new rf, this.frame = 0, this.outline = new xr(tt)
      }
      onAfterRender(tt, pt, ht) {
        const Lt = performance.now(),
          Rt = 0 === this.lastMs ? 0 : Math.min(Lt - this.lastMs, 250) / 1e3;
        if (this.lastMs = Lt, this.outline.fade(tt, Lt), this.puff(tt, Rt, ht), this.sparks.emit(tt, Rt, this.frame++), Lt - this.lastCheckMs < 150) return;
        this.lastCheckMs = Lt;
        const At = this.plans.all().filter((tt => tt.formed && Qf(tt.box.ctrl, ht) <= 4096));
        this.plumes = At.filter((tt => "reactor" === tt.kind && tt.level > 0)).map((tt => ({
          box: tt.box,
          level: tt.level
        }))), this.updateHums(tt, pt, At, ht), this.sparks.update(tt, At, ht, Lt), this.chimeFormed(tt, pt, At, Lt)
      }
      dispose(tt) {
        var pt;
        this.outline.dispose(tt), null === (pt = this.steam) || void 0 === pt || pt.dispose(), this.steam = null, this.sparks.dispose();
        for (const ht of this.hums.values()) ht.stop();
        this.hums.clear()
      }
      chimeFormed(tt, pt, ht, Lt) {
        const Rt = this.outline.check(tt, ht, Lt);
        Rt && tt.playSound(pt, "exp_levelup", .6, 1, {
          gA: [Rt.box.ctrl[0] + .5, Rt.box.ctrl[1], Rt.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(tt, pt, ht) {
        const Lt = this.plumes;
        if (0 === Lt.length || !tt.particlesEnabled()) return void(this.plumeBudget = 0);
        const Rt = Lt.reduce(((tt, pt) => tt + 3 * pt.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Rt * pt, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let At = this.plumeCursor % (Rt / 3);
        this.plumeCursor++;
        let bt = Lt[0];
        for (const mt of Lt) {
          if (At < mt.level) {
            bt = mt;
            break
          }
          At -= mt.level
        }
        const {
          lo: Ut,
          hi: Gt
        } = GG(bt.box);
        if (function(tt, pt, ht) {
            const Lt = Math.max(tt[0] - ht[0], 0, ht[0] - pt[0]),
              Rt = Math.max(tt[2] - ht[2], 0, ht[2] - pt[2]);
            return Math.hypot(Lt, ht[1] - pt[1], Rt)
          }(Ut, Gt, ht) < 6 && Math.random() > Kf) return;
        const et = [(Ut[0] + Gt[0]) / 2, Gt[1] + .05, (Ut[2] + Gt[2]) / 2],
          kt = [(Gt[0] - Ut[0]) / 2 - .5, .05, (Gt[2] - Ut[2]) / 2 - .5];
        this.steam ??= tt.createParticles(of, {
          pos: et,
          half: kt
        }), this.steam.moveTo(et, kt), this.steam.emit(1)
      }
      updateHums(tt, pt, ht, Lt) {
        const Rt = new Map;
        for (const bt of ht) "reactor" === bt.kind && bt.level > 0 && Qf(bt.box.ctrl, Lt) <= 576 && Rt.set(`${At=bt.box.ctrl,`${At[0]},${At[1]},${At[2]}`}:${bt.level}`, bt);
        var At;
        for (const [bt, Ut] of this.hums) Rt.has(bt) || (Ut.stop(), this.hums.delete(bt));
        for (const [bt, Ut] of Rt) {
          if (this.hums.has(bt)) continue;
          const {
            lo: ht,
            hi: Lt
          } = GG(Ut.box), Rt = [(ht[0] + Lt[0]) / 2, ht[1], (ht[2] + Lt[2]) / 2], At = tt.playSound(pt, "rocketEngineLoop", .08 + .06 * Ut.level, .55, {
            gA: Rt,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          At && this.hums.set(bt, At)
        }
      }
    }

    function Qf(tt, pt) {
      return (tt[0] - pt[0]) ** 2 + (tt[1] - pt[1]) ** 2 + (tt[2] - pt[2]) ** 2
    }
    class Yf {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      SK(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Lt = [tt.baf2BombAt[0], tt.baf2BombAt[1], tt.baf2BombAt[2]],
          Rt = tt.baf2BombR;
        if (tt.baf2BombBoom) {
          const tt = Math.hypot(pt[0] - Lt[0], pt[1] - Lt[1], pt[2] - Lt[2]);
          this.bm({
            fuse: null,
            blast: {
              at: Lt,
              r: Rt,
              receivedAt: ht,
              LO: tt,
              flash: tt <= 3 * Rt
            }
          })
        } else this.bm({
          ...this.snapshot,
          fuse: tt.baf2BombMs > 0 ? {
            at: Lt,
            r: Rt,
            endsAt: ht + tt.baf2BombMs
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
      bm(tt) {
        this.snapshot = tt;
        for (const pt of this.listeners) pt()
      }
    }
    const Bf = (0, Lt.memo)((function(tt) {
      var pt;
      let {
        store: ht
      } = tt;
      const {
        t: Rt
      } = (0, OR.A)(), [At, bt] = (0, Lt.useState)((() => ht.get())), [Ut, Gt] = (0, Lt.useState)((() => performance.now()));
      (0, Lt.useEffect)((() => (bt(ht.get()), ht.subscribe((() => {
        bt(ht.get()), Gt(performance.now())
      })))), [ht]);
      const {
        fuse: et,
        blast: kt
      } = At;
      (0, Lt.useEffect)((() => {
        if (!et) return;
        const tt = setInterval((() => {
          Gt(performance.now())
        }), 250);
        return () => {
          clearInterval(tt)
        }
      }), [et]);
      const [mt, Tt] = (0, Lt.useState)(!1);
      (0, Lt.useEffect)((() => {
        if (null === kt || void 0 === kt || !kt.flash) return;
        Tt(!0);
        const tt = setTimeout((() => {
          Tt(!1)
        }), 2500);
        return () => {
          clearTimeout(tt)
        }
      }), [kt]);
      const Ot = et ? function(tt, pt) {
        return tt.endsAt <= pt ? 0 : Math.ceil((tt.endsAt - pt) / 1e3)
      }(et, Ut) : 0;
      return (0, UA.jsxs)(UA.Fragment, {
        children: [Ot > 0 && (0, UA.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Rt("buildAFactory2Game:bombCountdown", {
            amount: String(Ot),
            radius: String(null !== (pt = null === et || void 0 === et ? void 0 : et.r) && void 0 !== pt ? pt : 0)
          })
        }), mt && (0, UA.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Df(tt) {
      const pt = Math.min(4, Math.max(1, tt / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * tt / 4)),
        capSpread: Math.min(5 * tt / 8, 24 * pt),
        capThick: 6 * pt,
        stemHalfWidth: 3 * pt,
        puffScale: pt
      }
    }
    class Mf {
      constructor() {
        this.held = !1
      }
      hold(tt) {
        tt.getCameraFar() < 1e3 && (tt.setCameraFar(1e3), this.held = !0)
      }
      release(tt) {
        this.held && (this.held = !1, tt.setCameraFar(null))
      }
    }
    const Cf = 1 / .6,
      jf = [.2, .1, .2],
      lf = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Xf = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: mU.h.Standard,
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
      sf = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: mU.h.Standard,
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
      df = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: mU.h.Standard,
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
      Wf = {
        texture: tf,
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
        blendMode: mU.h.Add
      };
    class uf {
      constructor(tt) {
        this.store = tt, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Mf, this.timers = []
      }
      onAfterRender(tt, pt) {
        const ht = performance.now(),
          Lt = 0 === this.lastMs ? 0 : Math.min(ht - this.lastMs, 250) / 1e3;
        this.lastMs = ht;
        const {
          fuse: Rt,
          blast: At
        } = this.store.get();
        null !== At && At !== this.shownBlast && (this.shownBlast = At, this.startBlast(tt, pt, At, ht));
        const bt = tt.particlesEnabled();
        null !== Rt && Rt.endsAt > ht && bt ? this.emitBeacon(tt, Rt, Lt, ht) : this.beaconBudget = 0, null !== this.cloud && (ht - this.cloud.startMs > 33e3 ? this.disposeCloud(tt) : (this.far.hold(tt), bt && this.emitCloud(tt, Lt, ht)))
      }
      dispose(tt) {
        var pt;
        null === (pt = this.beacon) || void 0 === pt || pt.dispose(), this.beacon = null, this.disposeCloud(tt);
        for (const ht of this.timers) clearTimeout(ht);
        this.timers.length = 0
      }
      emitBeacon(tt, pt, ht, Lt) {
        const Rt = pt.endsAt - Lt < 5e3 ? 350 : 1e3,
          At = .5 + .5 * Math.sin(2 * Math.PI * Lt / Rt);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * At * ht, 4), this.beaconBudget < 1) return;
        const bt = Math.floor(this.beaconBudget);
        this.beaconBudget -= bt;
        const [Ut, Gt, et] = pt.at, kt = [Ut + .5, Gt + 1.1, et + .5];
        this.beacon ??= tt.createParticles(Wf, {
          pos: kt,
          half: jf
        }), this.beacon.moveTo(kt), this.beacon.emit(bt)
      }
      startBlast(tt, pt, ht, Lt) {
        var Rt;
        null === (Rt = this.beacon) || void 0 === Rt || Rt.dispose(), this.beacon = null, this.disposeCloud(tt);
        const At = (0, eU.isMobile)() ? .5 : 1;
        this.streams = [Xf, sf, df].map((tt => {
          const pt = Math.round(tt.count * At);
          return {
            spec: tt,
            particles: null,
            rate: pt / ((tt.toMs - tt.fromMs) / 1e3),
            budget: 0,
            left: pt
          }
        })), this.cloud = {
          blast: ht,
          startMs: Lt
        };
        const bt = Math.max(.25, 1 - ht.LO / (6 * ht.r)),
          Ut = ht.LO / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [ht, Lt, Rt] of lf) gf(tt, pt, ht, bt * Lt, Rt)
        }), Ut))
      }
      emitCloud(tt, pt, ht) {
        const {
          blast: Lt,
          startMs: Rt
        } = this.cloud, At = ht - Rt, [bt, Ut, Gt] = Lt.at, et = Df(Lt.r);
        for (const kt of this.streams) {
          const {
            spec: ht
          } = kt;
          if (kt.left <= 0 || At < ht.fromMs) continue;
          kt.budget += kt.rate * pt;
          const Rt = Math.min(Math.floor(kt.budget), kt.left);
          if (Rt < 1) continue;
          kt.budget -= Rt, kt.left -= Rt;
          const mt = kt.particles ??= this.createStream(tt, ht, Lt);
          if (ht === Xf) {
            const tt = et.stemHalfWidth;
            mt.moveTo([bt, Ut + 1, Gt], [tt, 1, tt])
          } else if (ht === sf) {
            const tt = et.capSpread * Math.min(1, (At - ht.fromMs) / 3e3),
              pt = Math.sqrt(Math.random()),
              Lt = 2 * Math.random() * Math.PI,
              Rt = Math.cos(Lt) * pt,
              kt = Math.sin(Lt) * pt,
              Tt = bt + Rt * tt,
              Ot = Gt + kt * tt,
              rt = et.capThick,
              ft = Ut + et.capHeight + rt * (1 - pt * pt) * 2;
            mt.setDirections([.7 * Rt, .05, .7 * kt], [Rt, .2, kt]), mt.moveTo([Tt, ft, Ot], [rt, rt, rt])
          } else {
            this.ringAngle += 2.39996;
            const tt = Math.cos(this.ringAngle),
              pt = Math.sin(this.ringAngle);
            mt.setDirections([tt, .05, pt], [tt, .1, pt]), mt.moveTo([bt + 2 * tt, Ut + .5, Gt + 2 * pt], [0, .5, 0])
          }
          mt.emit(Rt)
        }
      }
      createStream(tt, pt, ht) {
        const {
          r: Lt
        } = ht, Rt = Math.max(pt.life[0], Lt / 25), At = pt === df ? [.9 * Rt, Rt] : pt.life, bt = Df(Lt), Ut = pt === df ? 1 : bt.puffScale, Gt = {
          texture: tf,
          capacity: pt.count + 4,
          minLifeTime: At[0] / Cf,
          maxLifeTime: At[1] / Cf,
          minSize: pt.size[0] * Ut,
          maxSize: pt.size[1] * Ut,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, pt.gravity * Cf * Cf, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: pt.from[0],
            maxColor: pt.from[1]
          }, {
            timeFraction: .6,
            minColor: Pf(pt.from[0], pt.to[0]),
            maxColor: Pf(pt.from[1], pt.to[1])
          }, {
            timeFraction: 1,
            minColor: pt.to[0],
            maxColor: pt.to[1]
          }],
          blendMode: pt.blend
        };
        if (pt === Xf) {
          const tt = bt.capHeight / ((At[0] + At[1]) / 2);
          Gt.minEmitPower = .9 * tt * Cf, Gt.maxEmitPower = 1.05 * tt * Cf, Gt.dir1 = [-.1, 1, -.1], Gt.dir2 = [.1, 1, .1]
        } else pt === sf ? (Gt.minEmitPower = 1.2, Gt.maxEmitPower = 2, Gt.dir1 = [-1, .05, -1], Gt.dir2 = [1, .2, 1]) : (Gt.minEmitPower = 39.583333333333336, Gt.maxEmitPower = 41.66666666666667, Gt.dir1 = [1, 0, 0], Gt.dir2 = [1, 0, 0]);
        return tt.createParticles(Gt, {
          pos: ht.at
        })
      }
      disposeCloud(tt) {
        for (const ht of this.streams) {
          var pt;
          null === (pt = ht.particles) || void 0 === pt || pt.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(tt)
      }
    }

    function Pf(tt, pt) {
      return [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2, .75 * tt[3]]
    }

    function gf(tt, pt, ht, Lt, Rt) {
      try {
        tt.playSound(pt, ht, Lt, Rt)
      } catch (At) {
        console.error(At)
      }
    }
    const Ff = {
        capacity: 720,
        perS: 100
      },
      nf = {
        capacity: 320,
        perS: 44
      };
    class vf {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(tt, pt) {
        this.zone = {
          centre: [...tt.centre],
          r: tt.r,
          band: tt.band ? [tt.band[0], tt.band[1]] : void 0
        }, this.endsAt = pt
      }
      stop() {
        this.zone = null
      }
      SK(tt, pt) {
        const {
          baf2FalloutMs: ht,
          baf2FalloutAt: Lt,
          baf2FalloutR: Rt,
          baf2FalloutY: At
        } = tt;
        ht > 0 && Lt && void 0 !== Rt ? this.start({
          centre: Lt,
          r: Rt,
          band: At
        }, pt + ht) : this.stop()
      }
      perS(tt, pt, ht) {
        const Lt = this.zone;
        if (!Lt) return 0;
        const Rt = this.endsAt - tt;
        return Rt <= 0 ? (this.zone = null, 0) : Lt.band && (pt[1] < Lt.band[0] || pt[1] > Lt.band[1]) || Math.hypot(pt[0] - Lt.centre[0], pt[2] - Lt.centre[2]) > Lt.r ? 0 : ht.perS * Math.min(1, Rt / 5e3)
      }
    }
    const Zf = [5, 7],
      yf = [24, 8, 24],
      Nf = .5,
      wf = 1 / .6,
      xf = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Hf {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eU.isMobile)();
        this.state = new vf, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(tt) {
          return tt ? nf : Ff
        }(tt)
      }
      startFallout(tt, pt) {
        this.state.start(tt, pt)
      }
      stopFallout() {
        this.state.stop()
      }
      SK(tt) {
        this.state.SK(tt, performance.now())
      }
      onAfterRender(tt, pt) {
        var ht;
        const Lt = performance.now(),
          Rt = 0 === this.lastMs ? 0 : Math.min(Lt - this.lastMs, 250) / 1e3;
        this.lastMs = Lt;
        const At = this.state.perS(Lt, pt, this.tier);
        if (At <= 0 || !tt.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + At * Rt, At / 4);
        const bt = Math.floor(this.budget);
        if (bt < 1) return;
        this.budget -= bt;
        const Ut = this.at;
        Ut[0] = pt[0], Ut[1] = pt[1] + 12, Ut[2] = pt[2];
        const Gt = null !== (ht = this.systems) && void 0 !== ht ? ht : this.create(tt, Ut),
          et = this.amounts;
        et[0] = 0, et[1] = 0;
        for (let kt = 0; kt < bt; kt++) et[Math.random() < .3 ? 1 : 0]++;
        for (let kt = 0; kt < Gt.length; kt++) et[kt] > 0 && (Gt[kt].moveTo(Ut, yf), Gt[kt].emit(et[kt]))
      }
      dispose() {
        for (const pt of null !== (tt = this.systems) && void 0 !== tt ? tt : []) {
          var tt;
          pt.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(tt, pt) {
        return this.systems = xf.map((ht => {
          let {
            rgba: [Lt, Rt, At, bt],
            share: Ut
          } = ht;
          const Gt = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Ut),
            minLifeTime: Zf[0] / wf,
            maxLifeTime: Zf[1] / wf,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Nf, -1, Nf],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lt, Rt, At, 0]
            }, {
              timeFraction: .15,
              minColor: [Lt, Rt, At, bt]
            }, {
              timeFraction: .8,
              minColor: [Lt, Rt, At, bt]
            }, {
              timeFraction: 1,
              minColor: [Lt, Rt, At, 0]
            }],
            blendMode: mU.h.Standard
          };
          return tt.createParticles(Gt, {
            pos: pt,
            half: yf
          })
        })), this.systems
      }
    }
    const Vf = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function zf(tt) {
      const pt = /\|rot(\d)/.exec(tt);
      return Vf[pt ? Number(pt[1]) : 1]
    }
    var af = ht(716),
      Ef = ht(42676);
    const Sf = new Set(af.l);

    function Jf(tt) {
      if (-2 !== tt.count) return null;
      const pt = St(tt.item);
      return null !== pt && Sf.has(pt) ? pt : null
    }

    function tK(tt) {
      const {
        width: pt,
        height: ht
      } = (0, Ef.h)(tt).hitBoxDimensions;
      return .55 / Math.max(pt, ht)
    }

    function pK(tt, pt, ht) {
      if (!ht) return !1;
      const Lt = tt[0] + .5 - pt[0],
        Rt = tt[1] + .5 - pt[1],
        At = tt[2] + .5 - pt[2];
      return Lt * Lt + Rt * Rt + At * At <= 576
    }

    function hK(tt, pt) {
      return Math.atan2(tt[0], tt[2]) + Math.PI + pt
    }

    function LK(tt, pt) {
      const ht = 2 * Math.PI;
      return (tt + ht * pt / 1e4) % ht
    }
    class RK {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = tt, this.now = pt, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = tt.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(tt, pt) {
        if (0 === this.farms.size) return;
        const ht = this.now(),
          Lt = Number.isNaN(this.frameMs) ? 0 : Math.min(ht - this.frameMs, 100);
        this.frameMs = ht, ht - this.checkedMs >= 1e3 && (this.checkedMs = ht, this.check(tt, pt));
        for (const Rt of this.farms.values()) Rt.shown && Rt.running && null !== Rt.model && Lt > 0 && (Rt.spin = LK(Rt.spin, Lt), Rt.model.setPose(Rt.feet, hK(Rt.front, Rt.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const tt of this.farms.values()) this.drop(tt);
        this.farms.clear()
      }
      sync() {
        const tt = new Set;
        for (const pt of this.labels.list()) {
          const ht = Jf(pt);
          if (null === ht) continue;
          tt.add(pt.key);
          const Lt = this.farms.get(pt.key);
          if ((null === Lt || void 0 === Lt ? void 0 : Lt.mob) === ht) continue;
          Lt && this.drop(Lt);
          const [Rt, At, bt] = pt.pos;
          this.farms.set(pt.key, {
            pos: pt.pos,
            feet: [Rt + .5, At + 1, bt + .5],
            mob: ht,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [pt, ht] of this.farms) tt.has(pt) || (this.drop(ht), this.farms.delete(pt));
        this.checkedMs = -1 / 0
      }
      check(tt, pt) {
        for (const ht of this.farms.values()) {
          const [Lt, Rt, At] = ht.pos, bt = br(tt, ht.pos);
          null !== bt && Yh(bt) === wt && pK(ht.pos, pt, "Air" === br(tt, [Lt, Rt + 1, At])) ? (ht.running = bt.endsWith("|Running"), ht.front = zf(bt), null === ht.model && (ht.model = tt.createMobModel(ht.mob, tK(ht.mob)), null === ht.model) || (ht.model.setPose(ht.feet, hK(ht.front, ht.spin)), ht.shown || (ht.model.setVisible(!0), ht.shown = !0))) : (ht.shown && null !== ht.model && ht.model.setVisible(!1), ht.shown = !1)
        }
      }
      drop(tt) {
        var pt;
        null === (pt = tt.model) || void 0 === pt || pt.dispose(), tt.model = null, tt.shown = !1
      }
    }
    class AK {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(tt) {
        var pt;
        this.island = tt.baf2ColIsland, this.islandSite = (pt = tt.baf2ColSite) && 8 === pt.length ? {
          spawnXZ: [pt[0], pt[1]],
          coreXZ: [pt[2], pt[3]],
          minXZ: [pt[4], pt[5]],
          maxXZ: [pt[6], pt[7]]
        } : null, this.views = tt.baf2ColList.map((tt => ({
          entry: mp(tt)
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
        var pt;
        return null === (pt = this.views.find((pt => {
          let {
            entry: ht
          } = pt;
          return ht.focus[0] === tt[0] && ht.focus[1] === tt[1] + 1 && ht.focus[2] === tt[2]
        }))) || void 0 === pt ? void 0 : pt.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(tt, pt) {
        return OG(this.entries(), tt, pt)
      }
      lookSource() {
        return {
          handles: tt => RL(tt) >= 0 || AL(tt),
          line: (tt, pt) => this.lookLine(tt, pt),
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
    const bK = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((tt => tt / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((tt => [tt, tt + 1, tt + 2, tt, tt + 2, tt + 3]))
    };

    function UK(tt, pt, ht, Lt, Rt, At, bt) {
      let Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Gt = Math.cos(Ut),
        et = Math.sin(Ut),
        kt = tt.positions.length / 3,
        {
          positions: mt,
          indices: Tt
        } = bK;
      for (let Ot = 0; Ot < mt.length; Ot += 3) {
        const Ut = mt[Ot] * Rt,
          kt = mt[Ot + 2] * bt;
        tt.positions.push(pt + Ut * Gt + kt * et, ht + mt[Ot + 1] * At, Lt - Ut * et + kt * Gt)
      }
      for (const Ot of Tt) tt.indices.push(kt + Ot)
    }

    function GK(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return pt < 1 ? {
        rgb: tt,
        alpha: pt
      } : {
        rgb: tt,
        alpha: 1,
        opaque: !0
      }
    }
    class eK {
      constructor(tt, pt) {
        this.style = tt, this.perSource = pt, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(tt) {
        this.sources = tt, 0 === tt.length && (this.budget = 0)
      }
      Pm(tt, pt, ht) {
        const Lt = this.sources.length;
        if (0 !== Lt) {
          var Rt, At;
          this.budget = Math.min(this.budget + (Rt = Lt, At = this.perSource, Math.min(Rt * At, jG) * pt), 2);
          for (let pt = 0; pt < Lt && this.budget >= 1; pt++) {
            const pt = this.sources[this.cursor % Lt];
            this.cursor = (this.cursor + 1) % Lt;
            if (!(Math.max(Math.abs(pt.x - ht[0]), Math.abs(pt.y - ht[1]), Math.abs(pt.z - ht[2])) > 32)) return this.puff(tt, pt), void this.budget--
          }
        }
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.dispose(), this.particles = null, this.sources = []
      }
      puff(tt, pt) {
        let {
          x: ht,
          y: Lt,
          z: Rt,
          h: At,
          faces: bt
        } = pt;
        const Ut = function(tt, pt, ht, Lt, Rt) {
            const [At, bt, Ut] = Rt[Math.floor(Math.random() * Rt.length)], Gt = .04, et = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + .1, kt = (tt, pt, ht) => tt > 0 ? pt + ht + Gt : tt < 0 ? pt - Gt : pt + ht - .1, mt = [et(At, tt, 1), et(bt, pt, Lt), et(Ut, ht, 1)], Tt = [kt(At, tt, 1), kt(bt, pt, Lt), kt(Ut, ht, 1)];
            return {
              pos: [(mt[0] + Tt[0]) / 2, (mt[1] + Tt[1]) / 2, (mt[2] + Tt[2]) / 2],
              half: [(Tt[0] - mt[0]) / 2, (Tt[1] - mt[1]) / 2, (Tt[2] - mt[2]) / 2],
              out: [At, bt, Ut]
            }
          }(ht, Lt, Rt, At, bt),
          {
            style: Gt
          } = this,
          et = this.particles ??= tt.createParticles(hf(Gt, Math.ceil(Gt.count * jG * Gt.life[1]) + 4), Ut);
        et.moveTo(Ut.pos, Ut.half);
        const [kt, mt, Tt] = Ut.out, Ot = Gt.spread;
        et.setDirections([kt - Ot, .6 + mt, Tt - Ot], [kt + Ot, 1 + mt, Tt + Ot]), et.emit(Gt.count)
      }
    }
    const kK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class mK {
      constructor() {
        this.green = new eK(XG.green, MG), this.pink = new eK(XG.pink, CG), this.colliders = [], this.lastMs = 0
      }
      setSources(tt) {
        this.colliders = tt;
        const pt = [],
          ht = [];
        for (const Lt of tt) {
          const [tt, Rt, At] = Lt.focus;
          pt.push({
            x: tt,
            y: Rt - 1,
            z: At,
            h: 2,
            faces: kK
          });
          for (let pt = 0; pt < 4; pt++) {
            if (!Lt.live[pt]) continue;
            const [tt, Rt, At] = GL(Lt.focus, pt, Sh.LASER_D), [bt, , Ut] = UL[pt], Gt = kK.filter((tt => tt[0] !== bt || tt[2] !== Ut || 0 !== tt[1]));
            ht.push({
              x: tt,
              y: Rt,
              z: At,
              h: 1,
              faces: Gt
            })
          }
        }
        this.green.setSources(pt), this.pink.setSources(ht)
      }
      onAfterRender(tt) {
        const pt = performance.now(),
          ht = 0 === this.lastMs ? 0 : Math.min(pt - this.lastMs, 250) / 1e3;
        if (this.lastMs = pt, 0 === this.colliders.length || !tt.particlesEnabled()) return;
        const Lt = tt.getCameraPosition();
        this.green.Pm(tt, ht, Lt), this.pink.Pm(tt, ht, Lt)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const TK = 1.04,
      OK = GK([1, 120 / 255, 220 / 255]),
      rK = GK([1, .25, .25], .35);
    class fK {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new mK
      }
      onAfterRender(tt) {
        this.store.version() !== this.builtVersion && this.rebuild(tt);
        const pt = performance.now();
        for (const ht of this.beams) {
          const Lt = 1 + .35 * Math.sin(pt / 700 * Math.PI * 2 + ht.phase);
          tt.setGameMesh(ht.mesh, {
            scale: [ht.alongX ? 1 : Lt, Lt, ht.alongX ? Lt : 1]
          })
        }
        this.glow.onAfterRender(tt)
      }
      dispose(tt) {
        this.clear(tt), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(tt) {
        this.clear(tt), this.builtVersion = this.store.version();
        const pt = [];
        for (const {
            entry: ht
          }
          of this.store.colliders()) ht.on && ht.live.some(Boolean) && (this.addBeams(tt, ht), pt.push(ht)), ht.blockers.length > 0 && this.addMarkers(tt, ht);
        this.glow.setSources(pt)
      }
      addBeams(tt, pt) {
        const [ht, Lt, Rt] = pt.focus, At = DG - .25, bt = (.25 + DG) / 2;
        for (let Ut = 0; Ut < 4; Ut++) {
          if (!pt.live[Ut]) continue;
          const [Gt, , et] = UL[Ut], kt = 0 !== Gt, mt = {
            positions: [],
            indices: []
          };
          UK(mt, 0, 0, 0, kt ? At : .2, .2, kt ? .2 : At);
          const Tt = [ht + .5 + Gt * bt, Lt + .5, Rt + .5 + et * bt],
            Ot = tt.createGameMesh(mt, OK, Tt);
          this.meshes.push(Ot), this.beams.push({
            mesh: Ot,
            alongX: kt,
            phase: Ut * Math.PI / 2
          })
        }
      }
      addMarkers(tt, pt) {
        const ht = pt.blockers[0],
          Lt = {
            positions: [],
            indices: []
          };
        for (const [Rt, At, bt] of pt.blockers) UK(Lt, Rt - ht[0] + .5, At - ht[1] + .5, bt - ht[2] + .5, TK, TK, TK);
        this.meshes.push(tt.createGameMesh(Lt, rK, ht))
      }
      clear(tt) {
        for (const pt of this.meshes) tt.disposeGameMesh(pt);
        this.meshes = [], this.beams = []
      }
    }
    const KK = [.56, .83, 1],
      iK = [1, .73, .08],
      qK = [1, .25, .25],
      oK = [.85, .85, .85],
      IK = [.3, .45, .6];

    function QK(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const bt = Rt / 2,
        Ut = Rt + At;
      for (const Gt of [-bt, bt])
        for (const Rt of [-bt, bt]) UK(tt, pt, ht + Gt, Lt + Rt, Ut, At, At), UK(tt, pt + Gt, ht, Lt + Rt, At, Ut, At), UK(tt, pt + Gt, ht + Rt, Lt, At, At, Ut)
    }

    function YK(tt) {
      return pt => tt.isBlockInLoadedChunk(pt[0], pt[1], pt[2]) && 0 === tt.getBlockId(pt[0], pt[1], pt[2])
    }

    function BK(tt) {
      return tt.map((tt => {
        let {
          free: pt,
          blocked: ht,
          gaps: Lt,
          supports: Rt
        } = tt;
        return `${pt.join(";")}|${ht.join(";")}|${Lt.join(";")}|${Rt.join(";")}`
      })).join("/")
    }

    function DK(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const At = pt[0],
        bt = {
          positions: [],
          indices: []
        };
      for (const [Ut, Gt, et] of pt) QK(bt, Ut - At[0] + .5, Gt - At[1] + .5, et - At[2] + .5, Lt, Rt);
      return tt.createGameMesh(bt, ht, At)
    }
    class MK {
      constructor(tt) {
        this.store = tt, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(tt, pt, ht) {
        var Lt;
        const Rt = null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name;
        if (Rt !== tL && Rt !== Jh) return void("" !== this.shownKey && this.show(tt, "", []));
        const At = performance.now();
        if (At - this.lastCheckMs >= 200 && (this.lastCheckMs = At, Rt === tL ? this.check(tt, ht) : this.preview(tt, ht)), this.pulses.length > 0) {
          const pt = 1 + .12 * Math.sin(At / 1e3 * 1.25 * Math.PI * 2),
            ht = [pt, pt, pt];
          for (const Lt of this.pulses) tt.setGameMesh(Lt, {
            scale: ht
          })
        }
      }
      dispose(tt) {
        this.clear(tt), this.shownKey = ""
      }
      check(tt, pt) {
        const ht = YK(tt),
          Lt = [];
        for (const {
            entry: At
          }
          of this.store.colliders()) {
          At.focus.every(((tt, ht) => Math.abs(tt + .5 - pt[ht]) <= Sh.GHOST_REACH)) && Lt.push(BG(At, ht))
        }
        const Rt = BK(Lt);
        Rt !== this.shownKey && this.show(tt, Rt, Lt)
      }
      preview(tt, pt) {
        const ht = tt.getTargetedBlock(),
          Lt = ht ? [ht.MK[0], ht.MK[1], ht.MK[2]] : null,
          Rt = null !== Lt && Lt.every(((tt, ht) => Math.abs(tt + .5 - pt[ht]) <= 8)),
          At = this.store.site(),
          bt = Rt && At ? function(tt, pt, ht) {
            const Lt = bL(tt);
            if (!Lt.every(pt)) return null;
            const Rt = mL(tt, ht);
            return {
              column: Lt,
              spots: BG({
                focus: Lt[1],
                lasers: [!1, !1, !1, !1],
                open: Rt,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, pt),
              fits: Rt.filter(Boolean).length >= Sh.MIN_SPOTS
            }
          }(Lt, YK(tt), At) : null,
          Ut = bt ? [bt.spots] : [],
          Gt = bt ? `preview ${Lt.join(",")}|${bt.fits}|${BK(Ut)}` : "";
        var et, kt;
        Gt !== this.shownKey && this.show(tt, Gt, Ut, null !== (et = null === bt || void 0 === bt ? void 0 : bt.column) && void 0 !== et ? et : [], null === (kt = null === bt || void 0 === bt ? void 0 : bt.fits) || void 0 === kt || kt)
      }
      show(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Rt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(tt), this.shownKey = pt, Lt.length > 0 && this.meshes.push(DK(tt, Lt, GK(Rt ? oK : qK)));
        for (const {
            free: At,
            blocked: bt,
            gaps: Ut,
            supports: Gt
          }
          of ht) {
          for (const [pt, ht, Lt] of At) {
            const Rt = {
              positions: [],
              indices: []
            };
            QK(Rt, 0, 0, 0);
            const At = tt.createGameMesh(Rt, GK(KK), [pt + .5, ht + .5, Lt + .5]);
            this.meshes.push(At), this.pulses.push(At)
          }
          bt.length > 0 && this.meshes.push(DK(tt, bt, GK(iK))), Ut.length > 0 && this.meshes.push(DK(tt, Ut, GK(qK), 1.06, .07)), Gt.length > 0 && this.meshes.push(DK(tt, Gt, GK(IK)))
        }
      }
      clear(tt) {
        for (const pt of this.meshes) tt.disposeGameMesh(pt);
        this.meshes = [], this.pulses = []
      }
    }
    class CK {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(tt) {
        if (!tt.baf2TermOpen) return !1;
        tt.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [pt, ht] of tt.baf2TermItems) ht > 0 ? this.stored.set(pt, ht) : this.stored.delete(pt);
        if (tt.baf2TermHeld && (this.held = new Map(tt.baf2TermHeld)), this.pending = this.pending.filter((pt => pt.seq > tt.baf2TermAcked)), this.silos = tt.baf2TermSilos, this.readOnly = tt.baf2TermReadOnly, this.pocket = !0 === tt.baf2TermPocket, tt.baf2TermReset) this.resort();
        else {
          const tt = new Set(this.order);
          for (const pt of this.stored.keys()) tt.has(pt) || this.order.push(pt)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((tt, pt) => this.amount(pt) - this.amount(tt) || tt.localeCompare(pt))), this.changed()
      }
      take(tt, pt) {
        const ht = Gp(tt, this.amount(pt));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: pt,
          amount: ht,
          put: !1
        }), this.recents = [pt, ...this.recents.filter((tt => tt !== pt))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: tt,
          baf2TerminalItem: pt
        }
      }
      put(tt, pt) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: pt,
          amount: Gp(tt, this.heldAmount(pt)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: tt,
          baf2TerminalItem: pt
        }
      }
      putAll() {
        this.seq++;
        for (const tt of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: tt,
          amount: this.heldAmount(tt),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(tt) {
        var pt;
        let ht = null !== (pt = this.stored.get(tt)) && void 0 !== pt ? pt : 0;
        for (const Lt of this.pending) Lt.item === tt && (ht += Lt.put ? Lt.amount : -Lt.amount);
        return Math.max(0, ht)
      }
      heldAmount(tt) {
        var pt;
        let ht = null !== (pt = this.held.get(tt)) && void 0 !== pt ? pt : 0;
        for (const Lt of this.pending) Lt.put && Lt.item === tt && (ht -= Lt.amount);
        return Math.max(0, ht)
      }
      heldItems() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((pt => pt === tt || this.heldAmount(pt) > 0))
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
    var jK = ht(42624);
    const lK = {
      isBlock: tt => void 0 !== jt.g[tt],
      harvestType: tt => {
        var pt;
        return null === (pt = jt.g[tt]) || void 0 === pt ? void 0 : pt.harvestType
      },
      harvestLevel: tt => {
        var pt;
        return null === (pt = jt.g[tt]) || void 0 === pt ? void 0 : pt.harvestLevel
      },
      dropsNothing: tt => {
        var pt;
        return null === (null === (pt = jt.g[tt]) || void 0 === pt ? void 0 : pt.drops)
      },
      displayName: tt => {
        var pt;
        return null === (pt = jb.l[tt]) || void 0 === pt ? void 0 : pt.displayName
      },
      description: tt => {
        var pt;
        return null === (pt = jb.l[tt]) || void 0 === pt ? void 0 : pt.description
      },
      harvests: tt => {
        var pt;
        return null === (pt = jb.l[tt]) || void 0 === pt ? void 0 : pt.harvests
      },
      level: tt => {
        var pt;
        return null === (pt = jb.l[tt]) || void 0 === pt ? void 0 : pt.level
      }
    };

    function XK(tt, pt, ht) {
      return function(tt, pt, ht, Lt) {
        var Rt, At;
        const bt = pt.split("|")[0],
          Ut = tt.isBlock(pt) ? pt : tt.isBlock(bt) ? bt : null;
        if (null === Ut || "rock" !== tt.harvestType(Ut) || tt.dropsNothing(Ut) && !jL.has(bt)) return null;
        const Gt = ht && "rock" === tt.harvests(ht) ? null !== (Rt = tt.level(ht)) && void 0 !== Rt ? Rt : 0 : null,
          et = null !== (At = null !== Lt && void 0 !== Lt ? Lt : tt.harvestLevel(Ut)) && void 0 !== At ? At : 0;
        return (null !== Gt ? et <= Gt : 0 === tt.harvestLevel(Ut)) ? null : qL(tt, et)
      }(lK, tt, pt, ht)
    }

    function sK(tt, pt) {
      return function(tt, pt, ht) {
        if (pt === iL[0]) return [(0, Nt.xe)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Nt.I.whiteUiText)];
        const Lt = ht.split("|")[0],
          Rt = tt.isBlock(Lt) ? tt.displayName(Lt) : void 0,
          At = "string" === typeof Rt ? Rt : Rt && "translationKey" in Rt ? `$t(${Rt.translationKey})` : Lt;
        return [(0, Nt.xe)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: At
          }
        }, Nt.I.whiteUiText), (0, Nt.xe)({
          translationKey: `item:${(0,Nt.Ue)(pt)}`
        }, Nt.I.yellowUiText)]
      }(lK, tt, pt)
    }
    const dK = "buildAFactory2Game:";
    const WK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function uK(tt) {
      return tt.endsWith(" Ore")
    }
    const PK = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      gK = [],
      FK = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: PK,
        plan: null,
        atomic: gK
      },
      nK = "buildAFactory2Game:",
      vK = new Set(["Splitter", "Sorting Gate"]),
      ZK = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class yK {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = tt, this.planAt = pt, this.tierOf = ht, this.Vk = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = FK, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(tt, pt, ht) {
        var Lt, Rt, At;
        let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Ut = null !== (Lt = null === (Rt = tt.oAt(pt)) || void 0 === Rt ? void 0 : Rt.name) && void 0 !== Lt ? Lt : null,
          Gt = tt.isPlayerCrouching(pt),
          et = 0 === ht ? null : this.resolve(tt, ht),
          kt = null !== et && null !== bt && vK.has(et.rootName) && function(tt, pt) {
            return ZK.some((ht => {
              let [Lt, Rt] = ht;
              const At = tt.getBlockId(pt[0] + Lt, pt[1], pt[2] + Rt);
              return 0 !== At && "Express Belt" === tt.getMetaInfo(At).rootName
            }))
          }(tt, bt),
          mt = this.updatePlan(0 === ht ? null : bt),
          Tt = this.tierOf(),
          Ot = null === bt ? null : (0, jK.f)(ht),
          rt = null !== Ot && null !== bt && (0, jK.h)(function(tt) {
            return (pt, ht, Lt) => tt.getBlockId(pt, ht, Lt)
          }(tt), bt[0], bt[1], bt[2], Ot),
          ft = this.readAfloat(tt, ht, bt);
        if (ht === this.Vk && rt === this.missesMaker && ft === this.afloat && Ut === this.held && Gt === this.crouching && kt === this.express && Tt === this.tier && !mt && (!this.targetsLive || !this.liveMoved(bt))) return;
        this.Vk = ht, this.missesMaker = rt, this.afloat = ft, this.held = Ut, this.crouching = Gt, this.express = kt;
        const Kt = kt && et ? function(tt) {
          if (null === tt.info) return null;
          return tt.express ??= {
            ...tt.info,
            detail: `${nK}lookKeepsUpExpress`,
            detailItem: null
          }, tt.express
        }(et) : null !== et && rt && null !== Ot ? this.besideMaker(et, ht, Ot) : null !== et && ft ? this.hanging(et) : null !== (At = null === et || void 0 === et ? void 0 : et.info) && void 0 !== At ? At : null;
        this.tier = Tt;
        const it = et && Kt ? function(tt, pt) {
          var ht, Lt;
          const Rt = jt.g[tt];
          if (!tt.endsWith(" Ore") || "rock" !== (null === Rt || void 0 === Rt ? void 0 : Rt.harvestType) || 0 === Rt.harvestLevel) return null;
          const At = null !== (ht = Rt.harvestLevel) && void 0 !== ht ? ht : 0,
            bt = pt ? jb.l[pt] : void 0;
          if ("rock" === (null === bt || void 0 === bt ? void 0 : bt.harvests) && (null !== (Lt = bt.level) && void 0 !== Lt ? Lt : 0) >= At) return null;
          const Ut = (Gt = At, qL(lK, Gt));
          var Gt;
          if (null === Ut) return null;
          const et = (0, yR.c)(Ut),
            kt = /^[AEIOU]/.test(Ut) ? "An" : "";
          if ("rock" === (null === bt || void 0 === bt ? void 0 : bt.harvests) && pt) return {
            key: `${nK}lookToolTooWeak${kt}`,
            held: (0, yR.c)(pt),
            needed: et
          };
          return {
            key: Ut === iL[0] ? `${nK}lookNeedAnyPickaxe` : `${nK}lookNeedPickaxe${kt}`,
            held: null,
            needed: et
          }
        }(et.rootName, Ut) : null;
        this.targetsLive = !0 === (null === et || void 0 === et ? void 0 : et.live) && null !== bt;
        let qt = null;
        this.targetsLive && et && bt && this.live && (this.livePos[0] = bt[0], this.livePos[1] = bt[1], this.livePos[2] = bt[2], this.liveVersion = this.live.version(), qt = this.live.line(et.rootName, bt));
        const ot = null === Kt ? PK : function(tt, pt, ht) {
            const Lt = function(tt, pt, ht) {
              const Lt = Dh(tt);
              if (null === Lt) return null;
              const Rt = `${dK}lookPortMode_${Lt}`,
                At = sL(pt);
              if (At && ht) return {
                mode: null,
                detail: Rt,
                next: `${dK}lookWrenchPickUp`,
                nextState: null
              };
              const bt = Mh(tt),
                Ut = null === bt ? null : Dh(bt);
              return null === Ut ? {
                mode: null,
                detail: Rt,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Rt,
                next: At ? `${dK}lookWrenchNext` : `${dK}lookPortWrench`,
                nextState: `${dK}lookPortState_${Ut}`
              }
            }(tt, pt, ht);
            if (null !== Lt) return Lt;
            const Rt = HL(tt, pt, ht);
            return null === Rt.mode && null === Rt.next ? PK : Rt
          }(tt.blockIdToBlockName(ht), Ut, Gt),
          It = this.plan,
          Qt = et && Kt ? this.rowsOf(et.rootName, Tt) : gK,
          Yt = this.snapshot;
        if (!(null === Kt ? !Yt.visible : Yt.visible && Kt === Yt.info && (Bt = it, Dt = Yt.tool, Bt === Dt || null !== Bt && null !== Dt && Bt.key === Dt.key && Bt.held === Dt.held && Bt.needed === Dt.needed) && function(tt, pt) {
            return tt === pt || null !== tt && null !== pt && tt.key === pt.key && JSON.stringify([tt.params, tt.keys]) === JSON.stringify([pt.params, pt.keys])
          }(qt, Yt.live) && function(tt, pt) {
            return tt.mode === pt.mode && tt.detail === pt.detail && tt.next === pt.next && tt.nextState === pt.nextState
          }(ot, Yt.wrench) && ir(It, Yt.plan) && Qt === Yt.atomic)) {
          var Bt, Dt;
          this.snapshot = null === Kt ? {
            ...Yt,
            visible: !1
          } : {
            info: Kt,
            visible: !0,
            tool: it,
            live: qt,
            wrench: ot,
            plan: It,
            atomic: Qt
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = FK, this.Vk = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(tt, pt, ht) {
        if (null === ht || 0 === pt || !Ut() || !uK(this.resolve(tt, pt).rootName)) return !1;
        const Lt = `${ht[0]},${ht[1]},${ht[2]},${pt}`,
          Rt = performance.now();
        return Lt === this.afloatKey && Rt - this.afloatAt < NK ? this.afloat : (this.afloatKey = Lt, this.afloatAt = Rt, function(tt, pt) {
          for (const [ht, Lt, Rt] of WK) {
            const At = pt(tt[0] + ht, tt[1] + Lt, tt[2] + Rt);
            if (void 0 === At || null !== At && !uK(At)) return !1
          }
          return !0
        }(ht, ((pt, ht, Lt) => function(tt, pt, ht, Lt) {
          if (!tt.isBlockInLoadedChunk(pt, ht, Lt)) return;
          const Rt = tt.getBlockId(pt, ht, Lt);
          return 0 === Rt ? null : tt.getMetaInfo(Rt).rootName
        }(tt, pt, ht, Lt))))
      }
      liveMoved(tt) {
        var pt;
        const {
          livePos: ht
        } = this;
        return null === tt || tt[0] !== ht[0] || tt[1] !== ht[1] || tt[2] !== ht[2] || (null === (pt = this.live) || void 0 === pt ? void 0 : pt.version()) !== this.liveVersion
      }
      updatePlan(tt) {
        const pt = null === tt ? "" : tt.join(","),
          ht = performance.now();
        if (pt === this.planPos && ht - this.planMs < 250) return !1;
        this.planPos = pt, this.planMs = ht;
        const Lt = null === tt ? null : this.planAt([tt[0], tt[1], tt[2]]),
          Rt = !ir(Lt, this.plan);
        return this.plan = Lt, Rt
      }
      besideMaker(tt, pt, ht) {
        let {
          info: Lt
        } = tt;
        if (null === Lt) return null;
        let Rt = this.besideMakerById.get(pt);
        if (void 0 === Rt) {
          const tt = "cryo" === ht ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Rt = {
            ...Lt,
            detail: `${nK}${tt}`,
            detailItem: null
          }, this.besideMakerById.set(pt, Rt)
        }
        return Rt
      }
      hanging(tt) {
        let {
          info: pt,
          rootName: ht
        } = tt;
        if (null === pt) return null;
        let Lt = this.afloatByRoot.get(ht);
        return void 0 === Lt && (Lt = {
          ...pt,
          detail: `${nK}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(ht, Lt)), Lt
      }
      rowsOf(tt, pt) {
        if (null === pt) return gK;
        const ht = `${tt}|${pt}`;
        let Lt = this.rowsByKey.get(ht);
        if (void 0 === Lt) {
          const Rt = function(tt, pt) {
            var ht;
            if (!(tt in Dp)) return [];
            const Lt = null !== (ht = Mp[tt]) && void 0 !== ht ? ht : [],
              Rt = new Map;
            for (const bt of BA(tt, pt))
              if ((Lt.includes(bt) || YA(bt.output) && IA(bt.output) > Rp(tt)) && IA(bt.output) <= pt) {
                var At;
                const tt = null !== (At = Rt.get(bt.output)) && void 0 !== At ? At : [];
                tt.push(bt.input), Rt.set(bt.output, tt)
              } return MA([...Rt], (tt => {
              let [pt] = tt;
              return -IA(pt)
            })).map((tt => {
              let [pt, ht] = tt;
              return {
                output: pt,
                inputs: ht
              }
            }))
          }(tt, pt);
          Lt = Rt.length > 0 ? Rt : gK, this.rowsByKey.set(ht, Lt)
        }
        return Lt
      }
      resolve(tt, pt) {
        const {
          rootId: ht,
          rootName: Lt
        } = tt.getMetaInfo(pt), Rt = (0, bh.n)(Lt) ? pt : ht;
        let At = this.byRootId.get(Rt);
        const bt = Ut();
        if (void 0 === At || At.nuclear !== bt) {
          var Gt;
          const ht = function(tt) {
            return ML(lK, tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt)
          }(Lt, tt.blockIdToBlockName(pt));
          At = {
            info: ht,
            rootName: Lt,
            live: null !== ht && !0 === (null === (Gt = this.live) || void 0 === Gt ? void 0 : Gt.handles(Lt)),
            nuclear: bt
          }, this.byRootId.set(Rt, At)
        }
        return At
      }
    }
    const NK = 500;
    const wK = (0, Lt.memo)((function(tt) {
        var pt, ht;
        let {
          store: Rt
        } = tt;
        const {
          t: At
        } = (0, OR.A)(), [bt, Ut] = (0, Lt.useState)((() => Rt.get()));
        (0, Lt.useEffect)((() => (Ut(Rt.get()), Rt.subscribe((() => {
          Ut(Rt.get())
        })))), [Rt]);
        const {
          openInGameMenuName: Gt,
          openEverythingMenuName: et,
          isTouchScreen: kt
        } = (0, bR.l)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: mt,
          tool: Tt,
          live: Ot,
          wrench: rt,
          atomic: ft
        } = bt, Kt = bt.visible && null === Gt && null === et;
        if (null === mt) return null;
        const it = null !== rt.detail ? At(rt.detail) : null !== (pt = bt.plan) && void 0 !== pt && pt.ctrl ? At("buildAFactory2Game:lookPlanCtrl") : null !== mt.detail ? At(mt.detail, null === mt.detailItem ? void 0 : {
          item: At(mt.detailItem)
        }) : null;
        return (0, UA.jsxs)("div", {
          className: eR()("Baf2LookTarget", {
            Visible: Kt
          }),
          "aria-hidden": !Kt,
          children: [(0, UA.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: At(mt.name)
          }), null !== bt.plan && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: At(bt.plan.key, {
              kind: At(bt.plan.kindKey),
              w: String(bt.plan.w),
              h: String(bt.plan.h),
              d: String(bt.plan.d),
              count: String(bt.plan.count)
            })
          }), void 0 !== (null === (ht = bt.plan) || void 0 === ht ? void 0 : ht.why) && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: At(bt.plan.why)
          }), null !== rt.mode && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: At(rt.mode)
          }), null !== Tt ? (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: At(Tt.key, {
              item: At(Tt.needed),
              held: null === Tt.held ? "" : At(Tt.held)
            })
          }) : null !== Ot ? (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: At(Ot.key, sG(At, Ot))
          }) : null !== it && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: it
          }), ft.length > 0 && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: At("buildAFactory2Game:lookAtomicRecipes", {
              list: ft.map((tt => {
                let {
                  output: pt,
                  inputs: ht
                } = tt;
                const Lt = ht.length > 1 ? ` ${At("buildAFactory2Game:recipeMore",{count:String(ht.length-1)})}` : "";
                return `${At((0,yR.c)(ht[0]))}${Lt} \u2192 ${At((0,yR.c)(pt))}`
              })).join(", ")
            })
          }), null !== rt.next && (0, UA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: At(rt.next, {
              state: null === rt.nextState ? "" : At(rt.nextState),
              use: At(kt ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      xK = [],
      HK = [
        [0, -1, 0]
      ];

    function VK(tt) {
      const pt = [tt];
      for (let ht = 1; ht <= 4; ht++) ht > 1 && pt.push(`${tt}|meta|rot${ht}`), pt.push(`${tt}|meta|rot${ht}|Running`);
      return pt
    }

    function cK(tt, pt) {
      return [Math.floor(tt[0] / pt), Math.floor(tt[1] / pt), Math.floor(tt[2] / pt)]
    }

    function zK(tt, pt, ht) {
      return `${tt},${pt},${ht}`
    }

    function aK(tt) {
      const pt = tt.split("|")[0];
      if (!ph(pt)) return xK;
      const ht = Dp[pt];
      if (Vp(ht)) return HK;
      const Lt = zf(tt);
      return cp(ht) ? [
        [-Lt[0], -Lt[1], -Lt[2]]
      ] : kR(ht) ? function(tt, pt) {
        const ht = tt[0] - 2 * pt[0],
          Lt = tt[2] - 2 * pt[2],
          Rt = [];
        for (let At = -1; At <= 1; At++)
          for (let pt = -1; pt <= 1; pt++) Rt.push([ht + At, tt[1], Lt + pt]);
        return Rt
      }([0, 0, 0], Lt) : xK
    }
    const EK = [.5, .5, .5],
      SK = [.2, .8, .3],
      JK = [.45, 1, .5];
    class ti {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(tt) {
        this.indexed = !0;
        for (const pt of qp)
          for (const ht of VK(pt)) {
            const pt = tt.blockNameToBlockId(ht, !0),
              Lt = aK(ht);
            null !== pt && Lt.length > 0 && (this.offsetsList.push(Lt), this.offsetsIndexById[pt] = this.offsetsList.length)
          }
      }
      onAfterRender(tt, pt) {
        this.indexed || this.index(tt);
        const ht = performance.now();
        if (ht - this.lastCheckMs < 100) return;
        this.lastCheckMs = ht, this.checks++;
        const Lt = yO.e.Bm,
          [Rt, At, bt] = cK(pt, Lt);
        let Ut = !1;
        const Gt = [];
        let et = 0;
        for (let kt = Rt - 2; kt <= Rt + 2; kt++)
          for (let pt = At - 1; pt <= At + 1; pt++)
            for (let Rt = bt - 2; Rt <= bt + 2; Rt++) {
              const At = et++,
                bt = zK(kt, pt, Rt),
                mt = tt.getChunkVersion(kt, pt, Rt);
              let Tt = this.chunks.get(bt);
              null !== mt ? (Tt || (Tt = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(bt, Tt)), Tt.seenAt = this.checks, Tt.checkedVersion !== mt && (Tt.checkedVersion = mt, Ut = !0), Tt.scannedVersion !== mt && ht - Tt.scannedAt >= 500 && Gt.push({
                slot: At,
                entry: Tt,
                origin: [kt * Lt, pt * Lt, Rt * Lt]
              })) : (Ut ||= void 0 !== Tt, this.chunks.delete(bt))
            }
        this.scanDue(tt, Gt) && (Ut = !0);
        for (const [kt, mt] of this.chunks) mt.seenAt !== this.checks && (Ut ||= mt.machines.length > 0, this.chunks.delete(kt));
        for (const kt of this.chunks.values())
          for (const [pt, ht, Lt] of kt.cellChunks)(Math.abs(pt - Rt) > 2 || Math.abs(ht - At) > 1 || Math.abs(Lt - bt) > 2) && this.watchCellChunk(tt, pt, ht, Lt) && (Ut = !0);
        for (const [kt, mt] of this.cellChunks) mt.seenAt !== this.checks && this.cellChunks.delete(kt);
        Ut && this.refresh(tt)
      }
      dispose(tt) {
        this.clearMeshes(tt), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(tt, pt) {
        const ht = Math.max(pt.findIndex((tt => {
          let {
            slot: pt
          } = tt;
          return pt >= this.scanFrom
        })), 0);
        let Lt = 96;
        for (let Rt = 0; Rt < pt.length; Rt++) {
          const {
            slot: At,
            entry: bt,
            origin: Ut
          } = pt[(ht + Rt) % pt.length];
          if (Lt -= this.scan(tt, bt, Ut), Lt <= 0) {
            this.scanFrom = At + 1;
            break
          }
        }
        return pt.length > 0
      }
      scan(tt, pt, ht) {
        let [Lt, Rt, At] = ht;
        const bt = yO.e.Bm,
          Ut = this.hits;
        Ut.length = 0;
        const Gt = tt.scanBlocks(Lt, Rt, At, Lt + bt, Rt + bt, At + bt, this.offsetsIndexById, Ut),
          et = [];
        for (let kt = 0; kt < Ut.length; kt += 4) et.push({
          pos: [Ut[kt], Ut[kt + 1], Ut[kt + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Ut[kt + 3]] - 1]
        });
        return pt.machines = et, pt.cellChunks = function(tt, pt) {
          const ht = new Set,
            Lt = [];
          for (const {
              pos: Rt,
              offsets: At
            }
            of tt)
            for (const [tt, bt, Ut] of At) {
              const At = cK([Rt[0] + tt, Rt[1] + bt, Rt[2] + Ut], pt),
                Gt = zK(...At);
              ht.has(Gt) || (ht.add(Gt), Lt.push(At))
            }
          return Lt
        }(et, bt), pt.scannedVersion = pt.checkedVersion, pt.scannedAt = performance.now(), Math.max(Gt, 1)
      }
      watchCellChunk(tt, pt, ht, Lt) {
        const Rt = zK(pt, ht, Lt),
          At = tt.getChunkVersion(pt, ht, Lt),
          bt = this.cellChunks.get(Rt);
        return null === At ? this.cellChunks.delete(Rt) : (null === bt || void 0 === bt ? void 0 : bt.version) === At ? (bt.seenAt = this.checks, !1) : (this.cellChunks.set(Rt, {
          version: At,
          seenAt: this.checks
        }), !0)
      }
      refresh(tt) {
        const pt = function(tt, pt) {
            const ht = new Set,
              Lt = [];
            for (const {
                pos: Rt,
                offsets: At
              }
              of tt)
              for (const [tt, bt, Ut] of At) {
                const At = Rt[0] + tt,
                  Gt = Rt[1] + bt,
                  et = Rt[2] + Ut,
                  kt = `${At},${Gt},${et}`;
                ht.has(kt) || (ht.add(kt), pt(At, Gt, et) && Lt.push([At, Gt, et]))
              }
            return Lt
          }([...this.chunks.values()].flatMap((tt => tt.machines)), ((pt, ht, Lt) => tt.isBlockInLoadedChunk(pt, ht, Lt) && 0 === tt.getBlockId(pt, ht, Lt))),
          ht = pt.join(";");
        ht !== this.shownKey && (this.shownKey = ht, this.clearMeshes(tt), pt.length > 0 && (this.meshes = [this.build(tt, pt, !1), this.build(tt, pt, !0)]))
      }
      build(tt, pt, ht) {
        const Lt = pt[0],
          Rt = [],
          At = [];
        for (const [bt, Ut, Gt] of pt)(0, NO.f)(Rt, At, [bt - Lt[0] + .5, Ut - Lt[1] + .5, Gt - Lt[2] + .5], EK, ht);
        return tt.createGameMesh({
          positions: Rt,
          indices: At
        }, {
          rgb: ht ? JK : SK,
          alpha: .4
        }, Lt)
      }
      clearMeshes(tt) {
        for (const pt of this.meshes) tt.disposeGameMesh(pt);
        this.meshes = []
      }
    }
    const Li = 1 / .6,
      Ri = 200,
      Ai = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      bi = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Ui = 2 * Math.PI / 3;
    class Gi {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ai;
        this.style = tt, this.particles = null, this.points = new Float32Array(800), this.budget = Ri, this.lastMs = 0
      }
      static blade() {
        return new Gi(bi)
      }
      SK(tt, pt) {
        const ht = Math.min(pt.arcStruck, pt.arcPoints.length);
        this.draw(tt, [pt.arcFrom, ...pt.arcPoints], pt.arcPoints.slice(0, ht))
      }
      onBlade(tt, pt) {
        const [ht, Lt, Rt] = pt.bladeCentre, [At, bt] = pt.bladeFacing, Ut = ht - 1.5 * At, Gt = Rt - 1.5 * bt, et = Math.atan2(bt, At), kt = [];
        for (let mt = 0; mt <= 8; mt++) {
          const tt = et - Ui / 2 + Ui * mt / 8;
          kt.push([Ut + 2.5 * Math.cos(tt), Lt, Gt + 2.5 * Math.sin(tt)])
        }
        this.draw(tt, kt, pt.bladeStruck)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
      draw(tt, pt, ht) {
        if (!tt.particlesEnabled() || pt.length < 2) return;
        const Lt = performance.now();
        this.budget = Math.min(Ri, this.budget + (Lt - this.lastMs) / 1e3 * Ri), this.lastMs = Lt;
        const Rt = [];
        let At = 0,
          bt = pt[0];
        for (const it of pt.slice(1)) {
          const tt = Math.min(48, Math.round(Math.hypot(it[0] - bt[0], it[1] - bt[1], it[2] - bt[2]) * this.style.perBlock));
          Rt.push([bt, it, tt]), At += tt, bt = it
        }
        const Ut = ht.length;
        At += 10 * Ut;
        const Gt = At > this.budget ? this.budget / At : 1;
        if (0 === At || Gt * At < 1) return;
        const et = pt[0],
          [kt, mt, Tt] = et,
          Ot = this.points;
        let rt = 0;
        const ft = (tt, pt, ht, Lt) => {
          const Rt = 4 * rt;
          Ot[Rt] = tt - kt, Ot[Rt + 1] = pt - mt, Ot[Rt + 2] = ht - Tt, Ot[Rt + 3] = Lt, rt++
        };
        Rt.forEach(((tt, pt) => {
          let [ht, Lt, Rt] = tt;
          const At = Math.min(Math.floor(Rt * Gt), Ri - rt),
            bt = Math.hypot(Lt[0] - ht[0], Lt[1] - ht[1], Lt[2] - ht[2]),
            Ut = 0 === pt && bt > 0 ? Math.min(.5, .1 * bt) / bt : 0;
          for (let Gt = 0; Gt < At; Gt++) {
            const tt = Ut + (Gt + .5) / At * (1 - Ut);
            ft(ht[0] + (Lt[0] - ht[0]) * tt, ht[1] + (Lt[1] - ht[1]) * tt, ht[2] + (Lt[2] - ht[2]) * tt, .15)
          }
        }));
        const Kt = Math.floor(10 * Gt);
        for (let it = 0; it < Ut; it++) {
          const [tt, pt, Lt] = ht[it];
          for (let ht = 0; ht < Kt && rt < Ri; ht++) ft(tt, pt, Lt, 2.5)
        }
        this.budget -= rt, this.particles ??= tt.createParticles(function(tt) {
          const [pt, ht] = tt.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: tt.life[0] / Li,
            maxLifeTime: tt.life[1] / Li,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [pt[0], pt[1], pt[2], 1],
              maxColor: [ht[0], ht[1], ht[2], 1]
            }, {
              timeFraction: 1,
              minColor: [pt[0], pt[1], pt[2], 0],
              maxColor: [ht[0], ht[1], ht[2], 0]
            }],
            blendMode: mU.h.Add
          }
        }(this.style), {
          pos: et
        }), this.particles.emitPoints(et, Ot, rt)
      }
    }
    const ei = new Set(["Sky Spring"]);

    function ki(tt, pt, ht) {
      const Lt = tt.split("|")[0];
      return "Air" !== pt || ht || ! function(tt) {
        const pt = tt.split("|")[0];
        return void 0 !== Sp[pt] || ei.has(pt)
      }(Lt) ? null : tt
    }
    class mi {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(tt) {
        const pt = tt - this.lastTapAt >= 300;
        return this.lastTapAt = tt, pt
      }
    }
    class Ti {
      constructor() {
        this.presses = new mi, this.predicted = null
      }
      tap(tt, pt) {
        const ht = this.presses.isNewPress(pt);
        return ht && (this.predicted = {
          station: tt,
          at: pt
        }), ht
      }
      consumeServerOpen(tt, pt) {
        const ht = this.predicted;
        return !(null === ht || ht.station !== tt || pt - ht.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Oi {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(tt, pt) {
        return tt && (this.thrustAt = pt), pt - this.thrustAt < 200
      }
    }
    const ri = [.1, .05, .1],
      fi = {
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
        blendMode: mU.h.OneOne
      };
    class Ki {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Oi, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      SK(tt, pt) {
        for (const [ht, Lt] of pt.baf2JetFlames) tt.isLocalPlayer(ht) || (Lt ? this.lit.add(ht) : this.lit.delete(ht))
      }
      onAfterRender(tt, pt) {
        const ht = performance.now(),
          Lt = this.hold.lit(this.selfThrusting(tt, pt), ht);
        for (const [Rt, At] of this.flames)(Rt === pt ? Lt : this.lit.has(Rt)) || this.setEmitting(At, !1), Rt === pt || tt.getPositionView(Rt) ? !At.emitting && ht - At.offAt >= 1300 && (At.particles.stop(), this.flames.delete(Rt)) : (At.particles.dispose(), this.flames.delete(Rt), this.lit.delete(Rt));
        Lt && this.draw(tt, pt, pt);
        for (const Rt of this.lit) this.draw(tt, pt, Rt)
      }
      dispose() {
        for (const tt of this.flames.values()) tt.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(tt, pt) {
        var ht;
        const Lt = tt.getLocalPlayerMovement();
        return !!Lt && (null !== (Rt = {
          option: null !== (ht = tt.getClientOption(pt, "jumpHoldThrust")) && void 0 !== ht ? ht : null,
          jumping: Lt.jumpHeld,
          onGround: Lt.onGround,
          alive: tt.isAlive(pt)
        }).option && Rt.option.maxUpSpeed >= 0 && Rt.jumping && !Rt.onGround && Rt.alive);
        var Rt
      }
      draw(tt, pt, ht) {
        var Lt, Rt;
        const At = this.pos;
        if (!tt.readDrawnPosition(ht, At)) return;
        const bt = tt.readDrawnPosition(pt, this.camera) ? this.camera : At;
        if (!((At[0] - bt[0]) ** 2 + (At[1] - bt[1]) ** 2 + (At[2] - bt[2]) ** 2 < 1600) || !tt.particlesEnabled()) {
          const tt = this.flames.get(ht);
          return void(tt && this.setEmitting(tt, !1))
        }
        const Ut = null !== (Lt = this.flames.get(ht)) && void 0 !== Lt ? Lt : this.create(tt, ht, At),
          Gt = null !== (Rt = tt.getDrawnHeading(ht)) && void 0 !== Rt ? Rt : 0,
          et = this.at;
        et[0] = At[0] - .35 * Math.sin(Gt), et[1] = At[1] + 1.05, et[2] = At[2] - .35 * Math.cos(Gt), Ut.particles.moveTo(et), this.setEmitting(Ut, !0)
      }
      setEmitting(tt, pt) {
        tt.emitting !== pt && (tt.emitting = pt, pt || (tt.offAt = performance.now()), tt.particles.setEmitRate(pt ? 60 : 0))
      }
      create(tt, pt, ht) {
        const Lt = {
          particles: tt.createParticles(fi, {
            pos: ht,
            half: ri
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(pt, Lt), Lt
      }
    }

    function ii(tt) {
      return "Reactor Frame" === zh("reactor", tt)
    }

    function qi(tt) {
      return Xh("reactor", tt) && !ii(tt) && (tt.startsWith("Reactor Glass") || tt.startsWith("Reactor Port"))
    }
    const oi = "baf2Goal";
    class Ii {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [oR.m.subscribe("setDirectionArrow", (tt => {
          let {
            id: pt,
            position: ht
          } = tt;
          pt === oi && (this.goal = ht, this.checkedAt = -1 / 0)
        })), oR.m.subscribe("clearDirectionArrow", (tt => {
          let {
            id: pt
          } = tt;
          null !== pt && pt !== oi || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const tt of this.subs) oR.m.unsubscribe(tt)
      }
      sideOf(tt, pt, ht, Lt) {
        const Rt = this.goal;
        if (!Rt) return 0;
        ht - this.checkedAt > 1e3 && (this.checkedAt = ht, this.open = function(tt, pt) {
          const [ht, Lt, Rt] = tt.map(Math.floor);
          if (!qi(pt(ht, Lt, Rt))) return null;
          for (const [At, bt] of [
              [1, 0],
              [0, 1]
            ]) {
            const tt = pt(ht + At, Lt, Rt + bt),
              Ut = pt(ht - At, Lt, Rt - bt);
            if (ii(Ut) && qi(tt)) return [At, 0, bt];
            if (ii(tt) && qi(Ut)) return [0 - At, 0, 0 - bt]
          }
          return null
        }(Rt, ((pt, ht, Lt) => tt.blockIdToBlockName(tt.getBlockId(pt, ht, Lt)))));
        const At = this.open;
        if (!At) return 0;
        const bt = Lt(Rt);
        if (Math.abs(bt.x - pt.x) > .05 || Math.abs(bt.y - pt.y) > .05) return 0;
        const Ut = Lt([Rt[0] + At[0], Rt[1], Rt[2] + At[2]]).x - bt.x;
        return Math.abs(Ut) < .3 ? 0 : Ut > 0 ? 1 : -1
      }
    }
    class Qi {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Ii, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Wr = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.FY = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((tt => {
          for (const pt of tt) pt.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(pt.target, pt.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Wr || this.clear()
        }, window.addEventListener("resize", this.FY)
      }
      onAfterRender(tt, pt) {
        var ht;
        this.api = tt, this.project = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.projectWorldPosToScreenPos) && void 0 !== ht ? ht : null, this.queued || this.Wr || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Wr = !0;
        for (const tt of this.moved.keys()) tt.style.transform = "";
        this.moved.clear();
        for (const tt of this.sideLabels.keys()) tt.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.FY)
      }
      clear() {
        for (const At of this.moved.keys()) At.isConnected || this.moved.delete(At);
        for (const At of this.sideLabels.keys()) At.isConnected || this.sideLabels.delete(At);
        if (0 === this.arrows.length) return;
        const tt = performance.now(),
          pt = tt - this.refreshedAt > 1e3;
        pt && (this.refreshedAt = tt, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const ht = this.trackerBox(),
          Lt = this.barsBox(),
          Rt = this.toastBox(pt);
        (ht || Lt || Rt) && pt && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let At = 0; At < this.arrows.length; At++) {
          const pt = this.arrows[At];
          this.labelOffsets.set(pt, this.runLabelAside(pt, tt));
          const bt = (ht ? this.shiftLeftOf(pt, ht) : 0) || this.shiftOnScreen(pt),
            Ut = Math.min(Lt ? this.liftAbove(pt, Lt, bt) : 0, Rt ? this.liftAbove(pt, Rt, bt) : 0),
            Gt = this.moved.get(pt);
          if (0 !== bt || 0 !== Ut) {
            const tt = 0 === Ut ? `translateX(${bt}px)` : `translate(${bt}px, ${Ut}px)`;
            Gt !== tt && (pt.style.transform = tt, this.moved.set(pt, tt))
          } else void 0 !== Gt && (pt.style.transform = "", this.moved.delete(pt))
        }
      }
      trackerBox() {
        var tt, pt;
        const ht = null !== (tt = this.tracker) && void 0 !== tt && tt.isConnected ? this.tracker : null !== (pt = this.trackers[0]) && void 0 !== pt ? pt : null;
        if (ht !== this.tracker && this.watch(ht), this.boxStale && ht) {
          var Lt, Rt, At;
          this.boxStale = !1;
          const tt = ht.closest(".NoRoom") ? null : ht.getBoundingClientRect(),
            pt = tt && tt.width > 0 ? null === (Lt = this.hud) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect() : void 0,
            bt = tt && pt ? Math.max(tt.top, pt.top) : null !== (Rt = null === tt || void 0 === tt ? void 0 : tt.top) && void 0 !== Rt ? Rt : 0,
            Ut = tt && pt ? Math.min(tt.bottom, pt.bottom) : null !== (At = null === tt || void 0 === tt ? void 0 : tt.bottom) && void 0 !== At ? At : 0;
          this.box = tt && tt.width > 0 && Ut > bt ? {
            left: tt.left,
            top: bt,
            right: tt.right,
            bottom: Ut
          } : null
        }
        return ht ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var tt;
          this.barsStale = !1;
          const pt = null === (tt = this.statBars[0]) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
          this.bars = pt && pt.width > 0 && pt.height > 0 ? {
            left: pt.left,
            top: pt.top,
            right: pt.right,
            bottom: pt.bottom
          } : null
        }
        return this.bars
      }
      toastBox(tt) {
        var pt;
        const ht = null !== (pt = this.toasts[0]) && void 0 !== pt ? pt : null;
        if (ht !== this.toastEl || tt && ht) {
          this.toastEl = ht;
          const tt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect();
          this.toast = tt && tt.width > 0 && tt.height > 0 ? {
            left: tt.left,
            top: tt.top,
            right: tt.right,
            bottom: tt.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(tt, pt, ht) {
        var Lt;
        const Rt = this.anchorOf(tt);
        if (!Rt) return 0;
        const At = Rt.x + ht + (null !== (Lt = this.labelOffsets.get(tt)) && void 0 !== Lt ? Lt : 0),
          {
            halfWidth: bt,
            labelled: Ut
          } = this.extentOf(tt),
          Gt = Rt.y + this.em * (Ut ? 6.2 : 3);
        return Gt < pt.top - 6 || At + bt < pt.left - 6 || At - bt > pt.right + 6 ? 0 : pt.top - 6 - Gt
      }
      watch(tt) {
        var pt, ht;
        this.tracker && this.sizes.unobserve(this.tracker), null === (pt = this.hud) || void 0 === pt || pt.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = tt, this.hud = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.closest(".Baf2QuestHud")) && void 0 !== ht ? ht : null, this.box = null, this.boxStale = !0, tt && this.sizes.observe(tt), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(tt, pt) {
        var ht;
        const Lt = this.anchorOf(tt);
        if (!Lt) return 0;
        const {
          y: Rt
        } = Lt, At = Lt.x + (null !== (ht = this.labelOffsets.get(tt)) && void 0 !== ht ? ht : 0), bt = this.em, {
          halfWidth: Ut,
          labelled: Gt
        } = this.extentOf(tt), et = Rt - bt, kt = At + Ut;
        return Rt + bt * (Gt ? 6.2 : 3) < pt.top || et > pt.bottom || kt < pt.left - 6 || At - Ut > pt.right ? 0 : Math.max(pt.left - 6 - kt, 6 - (At - Ut))
      }
      shiftOnScreen(tt) {
        var pt;
        const ht = this.anchorOf(tt);
        if (!ht) return 0;
        const {
          halfWidth: Lt
        } = this.extentOf(tt), Rt = ht.x + (null !== (pt = this.labelOffsets.get(tt)) && void 0 !== pt ? pt : 0), At = Rt + Lt - (this.innerWidth - 6);
        return At > 0 ? -At : Math.max(0, 6 - (Rt - Lt))
      }
      runLabelAside(tt, pt) {
        var ht;
        let Lt = null;
        for (let bt = 0; bt < tt.children.length; bt++) tt.children[bt].classList.contains("DirectionArrowLabel") && (Lt = tt.children[bt]);
        if (!Lt) return 0;
        const Rt = tt.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(tt) : null,
          At = (Rt && this.api ? this.side.sideOf(this.api, {
            x: Rt.x / this.innerWidth * 100,
            y: Rt.y / this.innerHeight * 100
          }, pt, this.project) : 0) * this.halfWidthOf(Lt);
        return At !== (null !== (ht = this.sideLabels.get(Lt)) && void 0 !== ht ? ht : 0) && (Lt.style.transform = 0 === At ? "" : `translateX(-50%) translateX(${At}px)`, 0 === At ? this.sideLabels.delete(Lt) : this.sideLabels.set(Lt, At)), At
      }
      extentOf(tt) {
        let pt = this.em,
          ht = !1;
        for (let Lt = 0; Lt < tt.children.length; Lt++) {
          const Rt = tt.children[Lt],
            At = Rt.classList.contains("DirectionArrowLabel");
          ht ||= At, (At || Rt.classList.contains("DirectionArrowDistance")) && (pt = Math.max(pt, this.halfWidthOf(Rt)))
        }
        return {
          halfWidth: pt,
          labelled: ht
        }
      }
      halfWidthOf(tt) {
        let pt = this.halfWidths.get(tt);
        return void 0 === pt && (pt = tt.offsetWidth / 2, this.halfWidths.set(tt, pt), this.sizes.observe(tt), this.labels.add(tt)), pt
      }
      forgetGoneLabels() {
        for (const tt of this.labels) tt.isConnected || (this.sizes.unobserve(tt), this.halfWidths.delete(tt), this.labels.delete(tt))
      }
      anchorOf(tt) {
        const pt = tt.style.translate,
          ht = this.anchors.get(tt);
        if (ht && ht.translate === pt && ht.innerWidth === this.innerWidth && ht.innerHeight === this.innerHeight) return ht;
        const Lt = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(pt);
        if (!Lt) return null;
        const Rt = {
          translate: pt,
          x: parseFloat(Lt[1]) / 100 * this.innerWidth,
          y: parseFloat(Lt[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(tt, Rt), Rt
      }
    }
    const Yi = "Baf2ArrowText";

    function Bi(tt, pt) {
      const ht = tt.rows.find((tt => tt.current));
      return Xt(tt.tutorial) && null !== ht && void 0 !== ht && ht.item && sR(ht) && Mt(ht.item).includes(pt) ? ht.item : null
    }
    const Di = new class {
      constructor(tt) {
        this.select = tt, this.picks = new Map
      }
      open(tt, pt, ht) {
        const Lt = Bi(pt, tt);
        null !== Lt && this.BO(tt, Lt, ht)
      }
      follow(tt, pt) {
        if (Ut())
          for (const [ht, {
              item: Lt,
              had: Rt
            }] of this.picks) {
            const At = Bi(tt, ht);
            At !== Lt && (null !== At && pt(Lt) > Rt ? this.BO(ht, At, pt) : this.picks.delete(ht))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      BO(tt, pt, ht) {
        this.picks.set(tt, {
          item: pt,
          had: ht(pt)
        }), this.select(tt, pt)
      }
    }(IR.l);

    function Mi(tt) {
      return pt => {
        let ht = 0;
        for (const Lt of tt.getInventoryItems())(null === Lt || void 0 === Lt ? void 0 : Lt.name) === pt && (ht += null === Lt.amount ? 1 : Math.max(Lt.amount, 0));
        return ht
      }
    }

    function Ci(tt, pt, ht, Lt) {
      tt.getClientOption(pt, "canCraft") && "inventory" !== bR.b.get("openInGameMenuName") && (Di.open(ht, Lt.get(), Mi(tt)), oR.m.bm("toggleMenu", `inventory|${ht}`))
    }
    let ji = null,
      li = !1;

    function Xi(tt) {
      const pt = (0, bA.b)();
      tt === ji && pt === li || (ji = tt, li = pt, (0, IR.o)(function(tt, pt) {
        const ht = new Map;
        for (let Lt = tt + 1; Lt <= Rt.length; Lt++) {
          const Rt = CA(Lt, tt, pt);
          if (Rt)
            for (const pt of it(Lt).unlocks) ht.set(pt, {
              ...Rt,
              stepsAway: Lt - tt
            })
        }
        return ht
      }(tt, pt)))
    }

    function si() {
      return (0, IR.t)(MA(Object.keys(Dt), IA)), () => {
        (0, IR.t)([])
      }
    }

    function di(tt, pt, ht) {
      var Lt, Rt;
      const At = tt.getTargetedBlock();
      if (!At || ! function(tt, pt, ht) {
          if ("Chest" !== pt) return !1;
          const Lt = tt.split("|")[0];
          if (!ph(Lt) || 0 === Dp[Lt].outputSlots.length) return !1;
          const Rt = zf(tt);
          return ht[0] === Rt[0] && ht[1] === Rt[1] && ht[2] === Rt[2]
        }(ht, null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name, At.normal)) return !1;
      const [bt, Ut, Gt] = At.MK, et = tt.getBlockId(bt, Ut, Gt);
      return 0 === et || !0 === (null === (Rt = jt.g[et]) || void 0 === Rt ? void 0 : Rt.canBePlacedOver)
    }
    var Wi = ht(40308);
    const ui = new Set(Uh.e);
    class Pi {
      constructor(tt) {
        this.toasts = tt, this.lastAt = -1 / 0
      }
      onAltAction(tt, pt, ht) {
        const Lt = tt.getTargetedBlock();
        if (!Lt || function(tt) {
            const pt = tt.split("|")[0];
            return ph(pt) || null !== fL(pt) || Yt(pt) || Uh.e.includes(pt)
          }(ht) && !ui.has(ht.split("|")[0])) return;
        const Rt = tt.oAt(pt);
        if (!Rt || !ui.has(Rt.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const At = Rt.typeObj.id,
          [bt, Ut, Gt] = Lt.MK,
          et = tt.getBlockId(bt, Ut, Gt),
          kt = jt.g[et];
        (0 === et || null !== kt && void 0 !== kt && kt.sO || null !== kt && void 0 !== kt && kt.canBePlacedOver) && tt.isSolidToPlayerBlockId(At) && tt.canModifyBlockAt(bt, Ut, Gt) && tt.vRt(bt, Ut, Gt, At) && !tt.vRt(bt, Ut, Gt, At, pt) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Nt.xe)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Nt.I.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class gi {
      constructor(tt) {
        this.show = tt, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(tt, pt, ht) {
        var Lt;
        if (!pt) return this.started = null, void this.gatedThisHold.clear();
        if (!tt) return void(this.started = null);
        const Rt = `${tt.x},${tt.y},${tt.z},${tt.held}`;
        if (Rt === this.started) return;
        this.started = Rt;
        const At = CL(tt.y) ? XK(tt.block, tt.held, tt.level) : null;
        if (null === At || this.gatedThisHold.has(Rt)) return;
        this.gatedThisHold.add(Rt);
        const bt = tt.block.split("|")[0];
        ht - (null !== (Lt = this.hintedAt.get(bt)) && void 0 !== Lt ? Lt : -1 / 0) < 5e3 || (this.hintedAt.set(bt, ht), this.show({
          baf2ToastText: sK(At, tt.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Fi = ht(39);

    function ni(tt, pt) {
      const ht = [...tt.baf2CoreBankPaused];
      for (const [Rt] of tt.baf2CoreBanked) ht.push(Rt);
      for (const bt of Rt) {
        for (const {
            item: tt
          }
          of bt.cost) ht.push(tt);
        for (const tt of bt.newDeposits) ht.push(tt.block);
        for (const tt of bt.unlocks) ht.push(tt, Ct(tt));
        bt.reward && ht.push(bt.reward);
        for (const {
            item: tt
          }
          of null !== (Lt = null === (At = bt.charge) || void 0 === At ? void 0 : At.items) && void 0 !== Lt ? Lt : []) {
          var Lt, At;
          ht.push(tt)
        }
      }
      return {
        message: tt,
        itemNames: pt([...new Set(ht)])
      }
    }
    const vi = "baf2MultiblockGuide";
    const Zi = new Map;
    const yi = function(tt, pt, ht, Rt) {
      let {
        localPlayerId: At
      } = Rt;
      const bt = new Vb,
        Ut = new dT,
        et = new vT,
        kt = new FT(et),
        mt = (tt, pt) => {
          pt ? kt.observe(tt) : kt.unobserve(tt)
        },
        Tt = new gT,
        Ot = new yT(mt),
        rt = tt => Ot.covers(tt),
        ft = new UO;
      let Kt;
      const it = new rb(((tt, pt) => {
          Kt.sendMessageToServer(tt, pt)
        })),
        qt = () => {
          it.send("baf2QuestBookRequest", null)
        },
        It = tt => {
          it.send(st, tt)
        },
        Qt = tt => function(tt, pt, ht) {
          const Lt = {};
          for (const Rt of ht) {
            let ht = Zi.get(Rt);
            void 0 === ht && (ht = tt.getItemStat(pt, Rt, "displayName"), Zi.set(Rt, ht)), Lt[Rt] = ht
          }
          return Lt
        }(Kt, At, tt),
        Bt = new MR(qt),
        Dt = new qO((() => bR.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Mt = new Je(it, Bt, Dt),
        Ct = new BO,
        lt = new Pi(Dt),
        Xt = new gi((tt => {
          Dt.show(tt, tt.baf2ToastMs)
        })),
        Wt = new WO(mt),
        ut = new RK(Wt),
        Pt = new bb,
        gt = new CK,
        Ft = new sb,
        nt = new ZO({
          read: () => !1 !== Fi.g.getItem(vi),
          write: tt => {
            Fi.g.setItem(vi, tt)
          }
        }),
        vt = new mr(nt),
        Zt = new rr(nt),
        yt = new Pr(nt, (tt => function(tt, pt) {
          const ht = lU(pt.w, pt.h, pt.d),
            Lt = new Uint8Array(ht);
          for (let Rt = 0; Rt < ht; Rt++) {
            const ht = br(tt, wh(pt, ch(pt, Rt)));
            Lt[Rt] = null === ht ? 0 : DU(ht)
          }
          return Lt
        }(Kt, tt)), It),
        xt = new gr(nt, It),
        Ht = new Wr,
        Vt = (tt, pt) => {
          let [ht, Lt, Rt] = tt;
          Ht.answered(pt) || Dt.show({
            baf2ToastText: [(0, Nt.xe)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: ht,
                h: Lt,
                d: Rt
              }
            }, Nt.I.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      yt.onSizeNotTaken(Vt), xt.onSizeNotTaken(Vt);
      const ct = new Zr,
        zt = new If(nt),
        Jt = new Yf,
        tp = new uf(Jt),
        pp = new Hf,
        Lp = new AK,
        Rp = new fK(Lp),
        Ap = new MK(Lp),
        Gp = Lp.lookSource(),
        ep = new yK({
          handles: tt => Gp.handles(tt) || tt === wt,
          line: (tt, pt) => tt === wt ? function(tt, pt, ht) {
            var Lt;
            const Rt = St(null === (Lt = pt.at(ht)) || void 0 === Lt ? void 0 : Lt.item);
            return null === Rt ? {
              key: `${nK}lookFarmEmpty`
            } : {
              key: tt.blockIdToBlockName(tt.getBlockId(ht[0], ht[1], ht[2])).endsWith("|Running") ? `${nK}lookFarmRunning` : `${nK}lookFarmWaiting`,
              keys: {
                mob: Et(Rt)
              }
            }
          }(Kt, Wt, pt) : Gp.line(tt, pt),
          version: () => Gp.version() + Wt.version()
        }, (tt => Kr(nt.all(), tt, (tt => br(Kt, tt)))), (() => Bt.get().tier)),
        kp = new Rf,
        mp = new ti,
        Op = new Gi,
        rp = Gi.blade(),
        fp = new Ki,
        Kp = new CO,
        ip = new Qi,
        op = new Ti,
        Ip = new mi;
      let Qp = -1 / 0,
        Yp = -1 / 0,
        Bp = -1 / 0;
      const Mp = () => {
          it.send(hp, {
            baf2IslandsAction: "close"
          }), Bp = Date.now()
        },
        Cp = [];

      function jp(tt) {
        var pt, ht, Lt, Rt, At, bt, Gt;
        "core" === (null === (pt = Ut.get()) || void 0 === pt ? void 0 : pt.kind) && "core" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send(ot, {
          baf2CoreAction: "close"
        }), "power" === (null === (ht = Ut.get()) || void 0 === ht ? void 0 : ht.kind) && "power" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send("baf2PowerClose", null), "water" === (null === (Lt = Ut.get()) || void 0 === Lt ? void 0 : Lt.kind) && "water" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send(bp.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Rt = Ut.get()) || void 0 === Rt ? void 0 : Rt.kind) && "terminal" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send(Up, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (At = Ut.get()) || void 0 === At ? void 0 : At.kind) && "islands" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && Mp();
        const et = Lp.getStatus();
        "collider" === (null === (bt = Ut.get()) || void 0 === bt ? void 0 : bt.kind) && "collider" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && et && it.send(Tp, {
          baf2ColAt: et.baf2ColAt,
          baf2ColAction: "close"
        });
        const kt = tt => "reactor" === tt || "battery" === tt;
        if (kt(null === (Gt = Ut.get()) || void 0 === Gt ? void 0 : Gt.kind) && !kt(null === tt || void 0 === tt ? void 0 : tt.kind)) {
          var mt, Tt, Ot;
          const tt = "reactor" === (null === (mt = Ut.get()) || void 0 === mt ? void 0 : mt.kind) ? null === (Tt = yt.get()) || void 0 === Tt ? void 0 : Tt.status.baf2RxAt : null === (Ot = xt.get()) || void 0 === Ot ? void 0 : Ot.status.baf2BatAt;
          tt && It(dt(tt, "close"))
        }
        "quests" === (null === tt || void 0 === tt ? void 0 : tt.kind) && qt(), Ut.set(tt), null === tt && Ct.release()
      }

      function lp() {
        (0, AR.i)(), jp(null)
      }
      let Xp = new Set,
        sp = !1;
      const dp = {
        onCreate: tt => {
          Kt = tt, Kt.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const pt of qp) {
            const tt = Dp[pt].inputSlots ? GU(bt) : AU(pt, bt, Pt, it);
            Cp.push((0, LR.f)(pt, tt))
          }
          Cp.push((0, AR.L)((0, Lt.createElement)(Lt.Fragment, null, (0, Lt.createElement)(xT, {
            controller: Ot
          }), (0, Lt.createElement)(gO, {
            store: Wt
          }), (0, Lt.createElement)(wK, {
            store: ep
          }), (0, Lt.createElement)(KO, {
            store: Bt
          }), (0, Lt.createElement)(QO, {
            store: Dt
          }), (0, Lt.createElement)(DO, {
            store: Ct
          }), (0, Lt.createElement)(lO, {
            store: Kp
          }), (0, Lt.createElement)(vr, {
            store: ct
          }), (0, Lt.createElement)(Bf, {
            store: Jt
          })), {
            content: (0, Lt.createElement)(WT, {
              requests: it,
              store: Ut,
              power: Pt,
              water: Ft,
              reactor: yt,
              battery: xt,
              collider: Lp,
              terminal: gt,
              quests: Bt,
              tutorial: Mt,
              close: AR.j,
              leave: () => {
                Ct.dropHeld(), (0, AR.i)()
              },
              askIslands: () => {
                Bp = -1 / 0, Qp = Date.now(), it.send(hp, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, AR.i)(), bR.b.set({
                  openEverythingMenuName: Lh.q.SOCIAL
                })
              },
              showCore: tt => {
                jp({
                  kind: "core",
                  core: tt
                }), it.send(ot, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              jp(null)
            }
          })), Cp.push((0, RR.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              jp({
                kind: "quests"
              }), (0, AR.x)()
            }
          })), Cp.push(function(tt, pt) {
            let ht = null,
              Lt = () => {};
            const Rt = pt => {
              var Rt;
              let {
                tutorial: At,
                tutorialKnown: bt
              } = pt;
              (null === (Rt = ht) || void 0 === Rt ? void 0 : Rt.tutorial) === At && ht.tutorialKnown === bt || (ht = {
                tutorial: At,
                tutorialKnown: bt
              }, Lt = (0, RR.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Ee[At],
                icon: {
                  kind: "icon",
                  name: ae[At]
                },
                iconOnly: !0,
                disabled: !bt,
                className: "Baf2TutorialButton",
                onClick: () => {
                  tt.next()
                }
              }))
            };
            Rt(pt.get());
            const At = oR.m.subscribe(YR, Rt);
            return () => {
              oR.m.unsubscribe(At), Lt()
            }
          }(Mt, Bt)), sp = !1, Cp.push((0, bA.h)((() => {
            null !== ji && Xi(ji)
          }))), Cp.push(si()), Cp.push(function() {
            const tt = oR.m.subscribe(YR, vR),
              pt = () => {
                if (nR) {
                  const tt = nR;
                  nR = null, (0, IR.r)(tt)
                }
              },
              ht = oR.m.subscribe("toggleMenu", (tt => {
                "inventory" === (null === tt || void 0 === tt ? void 0 : tt.split("|")[0]) && pt()
              })),
              Lt = oR.m.subscribe("appManagerUpdated|openInGameMenuName", (tt => {
                "inventory" === tt && pt()
              }));
            return () => {
              oR.m.unsubscribe(tt), oR.m.unsubscribe(ht), oR.m.unsubscribe(Lt)
            }
          }()), Cp.push(function(tt) {
            const pt = Mi(tt),
              ht = oR.m.subscribe(YR, (tt => {
                Di.follow(tt, pt)
              }));
            return () => {
              oR.m.unsubscribe(ht), Di.clear()
            }
          }(Kt)), Cp.push(function() {
            const tt = document.documentElement,
              pt = (0, eO.e)(".InvenBodyRight", [], (() => {
                const pt = document.querySelector(".InvenBodyRight");
                pt && tt.style.setProperty("--baf2-backpack-width", `${pt.offsetWidth}px`)
              }));
            return () => {
              pt(), tt.style.removeProperty("--baf2-backpack-width")
            }
          }()), Cp.push(function() {
            const tt = document.documentElement;
            return tt.classList.add(Yi), () => {
              tt.classList.remove(Yi)
            }
          }()), Cp.push((() => {
            kt.dispose(), et.dispose()
          })), ft.start(Kt), Cp.push((() => {
            ft.dispose(), fp.dispose(), ut.dispose()
          }))
        },
        onClose: () => {
          (0, IR.r)([]), nR = null, FR = new Set, ji = null, (0, IR.o)(new Map), Zi.clear();
          for (const tt of Cp) tt();
          Bt.dispose(), ep.dispose(), Dt.dispose(), Ct.dispose(), kp.dispose(), mp.dispose(Kt), vt.dispose(Kt), Zt.dispose(Kt), zt.dispose(Kt), tp.dispose(Kt), Jt.dispose(), pp.dispose(), nt.dispose(), yt.dispose(), xt.dispose(), ct.dispose(), Op.dispose(), rp.dispose(), Kp.dispose(), Rp.dispose(Kt), Ap.dispose(Kt), Lp.dispose(), ip.dispose()
        },
        onAfterRender: (tt, pt) => {
          var ht, Lt, Rt;
          try {
            ft.onAfterRender(pt)
          } catch (et) {
            console.error("Error drawing BAF2 belt items", et)
          }
          try {
            fp.onAfterRender(Kt, At)
          } catch (et) {
            console.error("Error drawing BAF2 jet flames", et)
          }
          sp || (sp = !0, it.send("baf2ClientReady", null));
          const bt = Kt.getPositionView(At);
          Ot.onAfterRender(pt, bt, Tt), Wt.onAfterRender(pt, bt, Tt, rt), kt.run(Tt), kp.onAfterRender(Kt, bt), mp.onAfterRender(Kt, bt), ut.onAfterRender(Kt, bt), vt.onAfterRender(Kt, bt), Zt.onAfterRender(Kt, At, bt), zt.onAfterRender(Kt, At, bt), tp.onAfterRender(Kt, At), pp.onAfterRender(Kt, bt), Bt.onPlayerY(bt[1]), Rp.onAfterRender(Kt), Ap.onAfterRender(Kt, At, bt);
          const Gt = Kt.getTargetedBlock();
          ep.onAfterRender(Kt, At, null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.pht) && void 0 !== ht ? ht : 0, null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.position) && void 0 !== Lt ? Lt : null), ip.onAfterRender(Kt, pt), Xt.onMining(function(tt, pt) {
            var ht, Lt;
            const Rt = tt.getMiningBlock();
            if (!Rt) return null;
            const At = (0, jt.d)(tt.getBlockId(Rt[0], Rt[1], Rt[2])),
              bt = null !== (ht = null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name) && void 0 !== ht ? ht : null,
              Ut = tt.getItemStat(pt, At.split("|")[0], "harvestLevel");
            return {
              block: At,
              x: Rt[0],
              y: Rt[1],
              z: Rt[2],
              held: bt,
              level: Ut
            }
          }(Kt, At), Kt.isMining(), performance.now()), "dropMap" === (null === (Rt = Ut.get()) || void 0 === Rt ? void 0 : Rt.kind) && CL(bt[1]) && lp()
        },
        onPlayerChangeBlock: (tt, pt, ht, Lt, Rt, bt) => {
          tt === At && function(tt, pt, ht, Lt, Rt, At, bt) {
            const Ut = ki(At, bt, tt.isPlayerCrouching(pt));
            if (null === Ut) return;
            if (tt.Li(ht, Lt, Rt, Ut), !tt.getClientOption(pt, "canPickUpItems")) return;
            const Gt = Sp[Ut.split("|")[0]];
            var et, kt, mt;
            void 0 !== Gt && (et = tt.getInventoryItems(), kt = Gt, mt = yO.e.maxItemStackSize, tt.getInventoryFreeSlotCount(pt) > 0 || et.some((tt => null !== tt && tt.name === kt && null !== tt.amount && tt.amount < mt))) && tt.playSound(pt, (0, Wi.e)("pickUp"), .5, 1)
          }(Kt, tt, pt, ht, Lt, Rt, bt)
        },
        onPlayerAltAction: (tt, pt, ht, Lt, Rt) => {
          var bt, Ut;
          if (!Kt.getClientOption(At, "canPickUpItems")) return;
          const Gt = null !== (bt = null === (Ut = Kt.oAt(At)) || void 0 === Ut ? void 0 : Ut.name) && void 0 !== bt ? bt : null,
            et = function(tt, pt) {
              const ht = tt.split("|")[0];
              return Yt(ht) && pt !== cL && "Sky Pack" !== pt ? ht : null
            }(Rt, Gt);
          if (null !== et) return void(op.tap(et, performance.now()) && Ci(Kt, At, et, Bt));
          if (!sL(Gt)) return;
          const kt = Ip.isNewPress(performance.now()),
            mt = function(tt, pt, ht) {
              return !sL(pt) || ht ? null : ZL(tt)
            }(Rt, Gt, Kt.isPlayerCrouching(At));
          null !== mt && kt && Kt.Li(pt, ht, Lt, mt)
        },
        onPlayerAttemptAltAction: (tt, pt, ht, Lt, Rt) => {
          if (function(tt, pt, ht, Lt, Rt) {
              "Workbench" === Lt.split("|")[0] && tt.getClientOption(ht, "canCraft") && (Di.open("Workbench", Rt.get(), Mi(tt)), pt.send("baf2WorkbenchOpened", null))
            }(Kt, it, At, Rt, Bt), di(Kt, At, Rt)) return "preventAction";
          lt.onAltAction(Kt, At, Rt)
        },
        onReceivedMessageFromServer: (tt, pt) => {
          if ("baf2MachineStatus" === tt) {
            var ht, Lt, Rt, et, kt, mt, Tt, rt, qt, ot, It, Yt, Mt, jt, lt, Xt;
            const tt = pt,
              At = tt.baf2MachineTaught;
            bt.set(tt.baf2MachinePos, {
              status: tt.baf2MachineStatus,
              power: null !== (ht = tt.baf2MachinePower) && void 0 !== ht ? ht : null,
              opLeftMs: null !== (Lt = tt.baf2MachineOpLeftMs) && void 0 !== Lt ? Lt : null,
              dug: tt.baf2MachineYield ? {
                item: tt.baf2MachineYield,
                name: Qt([tt.baf2MachineYield])[tt.baf2MachineYield]
              } : null,
              powerCap: null !== (Rt = tt.baf2MachinePowerCap) && void 0 !== Rt ? Rt : null,
              powerRates: null !== (et = tt.baf2MachinePowerRates) && void 0 !== et ? et : null,
              coupled: !0 === tt.baf2MachineCoupled,
              couplerLevel: null !== (kt = tt.baf2MachineCoupler) && void 0 !== kt ? kt : 1,
              taught: At,
              taughtName: At ? Qt([At])[At] : null,
              tier: null !== (mt = tt.baf2MachineTier) && void 0 !== mt ? mt : null,
              input: null !== (Tt = tt.baf2MachineInput) && void 0 !== Tt ? Tt : null,
              inertCoupler: null !== (rt = tt.baf2MachineInertCoupler) && void 0 !== rt ? rt : null,
              inputShort: null !== (qt = tt.baf2MachineInputShort) && void 0 !== qt ? qt : null,
              field: null !== (ot = tt.baf2MachineField) && void 0 !== ot ? ot : null,
              noSeeds: !0 === tt.baf2MachineNoSeeds,
              fuelFed: !0 === tt.baf2MachineFuelFed,
              fuelFeeds: !0 === tt.baf2MachineFuelFeeds,
              coreFull: !0 === tt.baf2MachineCoreFull,
              waterUnpowered: !0 === tt.baf2MachineWaterUnpowered,
              powerShort: !0 === tt.baf2MachinePowerShort,
              powerWait: !0 === tt.baf2MachinePowerWait,
              reactorPowered: !0 === tt.baf2MachineReactorPowered,
              fuelLeftMs: null !== (It = tt.baf2MachineFuelLeftMs) && void 0 !== It ? It : null,
              burning: null !== (Yt = tt.baf2MachineBurning) && void 0 !== Yt ? Yt : null,
              fuelKeep: null !== (Mt = tt.baf2MachineFuelKeep) && void 0 !== Mt ? Mt : null,
              water: null !== (jt = tt.baf2MachineWater) && void 0 !== jt ? jt : null,
              farm: null !== (lt = tt.baf2MachineFarm) && void 0 !== lt ? lt : null,
              cryo: null !== (Xt = tt.baf2MachineCryo) && void 0 !== Xt ? Xt : null
            })
          } else if ("baf2StationOpen" === tt) {
            const tt = pt.baf2Station;
            op.consumeServerOpen(tt, performance.now()) || Ci(Kt, At, tt, Bt)
          } else if ("baf2Power" === tt) {
            const tt = pt;
            Pt.set(tt), tt.baf2PowerOpen && (jp({
              kind: "power"
            }), (0, AR.x)())
          } else if (tt === bp.z) {
            const tt = pt;
            Ft.set(tt), tt.baf2WaterOpen && (jp({
              kind: "water"
            }), (0, AR.x)())
          } else if ("baf2RxPlans" === tt) {
            var st, dt, ut;
            const tt = pt;
            nt.SK(tt);
            const ht = new Set(tt.baf2RxPlanList.map((tt => {
              let [pt, ht, Lt] = tt;
              return `${pt},${ht},${Lt}`
            })));
            ct.retain(ht);
            const Lt = null === (st = Ut.get()) || void 0 === st ? void 0 : st.kind,
              Rt = "reactor" === Lt ? null === (dt = yt.get()) || void 0 === dt ? void 0 : dt.status.baf2RxAt : "battery" === Lt ? null === (ut = xt.get()) || void 0 === ut ? void 0 : ut.status.baf2BatAt : void 0;
            Rt && Xp.has(Rt.join(",")) && !ht.has(Rt.join(",")) && lp(), Xp = ht
          } else if ("baf2RxStatus" === tt) {
            const tt = pt;
            yt.set(tt), tt.baf2RxOpen && (jp({
              kind: "reactor"
            }), (0, AR.x)())
          } else if ("baf2BatStatus" === tt) {
            const tt = pt;
            xt.set(tt), tt.baf2BatOpen && (jp({
              kind: "battery"
            }), (0, AR.x)())
          } else if ("baf2RxAlarm" === tt) ct.SK(pt);
          else if ("baf2Bomb" === tt) Jt.SK(pt, Kt.getPositionView(At));
          else if ("baf2Fallout" === tt) pp.SK(pt);
          else if ("baf2ColBeams" === tt) Lp.onBeams(pt);
          else if ("baf2ColStatus" === tt) {
            const tt = pt;
            var vt, Zt;
            if (Lp.onStatus(tt), tt.baf2ColOpen) Lp.onOpen(null !== (vt = null === (Zt = Kt.oAt(At)) || void 0 === Zt ? void 0 : Zt.name) && void 0 !== vt ? vt : null), jp({
              kind: "collider"
            }), (0, AR.x)()
          } else if ("baf2Terminal" === tt) {
            const tt = pt;
            var Nt;
            if (gt.apply(tt)) tt.baf2TermReset && (jp({
              kind: "terminal"
            }), (0, AR.x)());
            else "terminal" === (null === (Nt = Ut.get()) || void 0 === Nt ? void 0 : Nt.kind) && (Ut.set(null), (0, AR.i)())
          } else if ("baf2Core" === tt) {
            var wt;
            const tt = pt;
            if (Gt(!0 === tt.baf2CoreNuclear), function(tt, pt) {
                return "core" === (null === tt || void 0 === tt ? void 0 : tt.kind) && pt.baf2CoreTier > tt.core.message.baf2CoreTier
              }(Ut.get(), tt)) return void(0, AR.i)();
            if (tt.baf2CoreRefresh && "core" !== (null === (wt = Ut.get()) || void 0 === wt ? void 0 : wt.kind)) return;
            jp({
              kind: "core",
              core: ni(tt, Qt)
            }), tt.baf2CoreRefresh || (0, AR.x)()
          } else if ("baf2WrenchUndo" === tt) {
            const {
              baf2WrenchPos: tt,
              baf2WrenchBlock: ht
            } = pt;
            Kt.Li(tt[0], tt[1], tt[2], ht)
          } else if ("baf2Toast" === tt) {
            const tt = pt;
            Ht.heard(performance.now(), tt.baf2ToastMs), Dt.show(tt)
          } else if ("baf2Area" === tt) Ct.arrive(pt, null !== Ut.get());
          else if ("baf2Quest" === tt) {
            const tt = pt;
            Gt(!0 === tt.baf2QuestNuclear), Bt.set(tt, function(tt, pt) {
              var ht, Lt, Rt, At, bt;
              const Ut = [];
              for (const [, , kt, , , , , , mt, Tt] of tt.baf2QuestSteps) null !== kt && Ut.push(kt), Ut.push(...null !== mt && void 0 !== mt ? mt : [], ...null !== Tt && void 0 !== Tt ? Tt : []);
              tt.baf2QuestReward && Ut.push(tt.baf2QuestReward);
              const Gt = null === (ht = tt.baf2QuestSide) || void 0 === ht ? void 0 : ht[2][2];
              Gt && Ut.push(Gt), Ut.push(...null !== (Lt = null === (Rt = tt.baf2QuestSide) || void 0 === Rt ? void 0 : Rt[2][8]) && void 0 !== Lt ? Lt : [], ...null !== (At = null === (bt = tt.baf2QuestSide) || void 0 === bt ? void 0 : bt[2][9]) && void 0 !== At ? At : []);
              for (const [kt] of null !== (et = tt.baf2QuestAlso) && void 0 !== et ? et : []) {
                var et;
                Ut.push(kt)
              }
              return pt(Ut)
            }(tt, Qt)), Xi(tt.baf2QuestTier)
          } else if ("baf2Route" === tt) ! function(tt, pt) {
            let {
              baf2RouteCells: ht,
              baf2RouteInto: Lt
            } = pt;
            0 !== ht.length && Lt ? tt.setRouteChevrons({
              cells: ht.map(((tt, pt) => {
                const [Rt, , At] = function(tt, pt, ht) {
                  const Lt = ht + 1 < tt.length ? tt[ht + 1] : pt;
                  return [Lt[0] - tt[ht][0], 0, Lt[2] - tt[ht][2]]
                }(ht, Lt, pt);
                return {
                  pos: tt,
                  way: [Rt, At]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : tt.setRouteChevrons(null)
          }(Kt, pt);
          else if ("baf2QuestBook" === tt) Bt.setBook(pt);
          else if ("baf2Stalls" === tt) Ot.set(pt.baf2StallCells);
          else if (tt === Uh.q) ft.onMoves(pt);
          else if (tt === Uh.l) ft.onLines(pt);
          else if ("baf2Labels" === tt) Wt.SK(pt);
          else if ("baf2DropMap" === tt) jp({
            kind: "dropMap",
            dropMap: pt
          }), (0, AR.x)();
          else if ("baf2Islands" === tt) {
            var Vt, zt;
            const tt = pt;
            if (it.syncIslandEdits(tt.baf2IslandsAnswered), !tt.baf2IslandsOpen && "islands" !== (null === (Vt = Ut.get()) || void 0 === Vt ? void 0 : Vt.kind)) return;
            if (tt.baf2IslandsOpen) {
              var Et, St;
              const pt = bR.b.get("openEverythingMenuName"),
                ht = "other" !== (ep = {
                  askedAtMs: Qp,
                  reaskedAtMs: Yp,
                  nowMs: Date.now(),
                  panel: null !== (Et = null === (St = Ut.get()) || void 0 === St ? void 0 : St.kind) && void 0 !== Et ? Et : null,
                  inGameMenu: bR.b.get("openInGameMenuName"),
                  everythingMenu: null === pt ? null : pt === Lh.q.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== tt.baf2IslandsFocusInvite
                }).everythingMenu && (!!ep.focusInvite || "islands" === ep.panel && "clientGame" === ep.inGameMenu || !(ep.nowMs - ep.reaskedAtMs < QR.b) && (ep.nowMs - ep.askedAtMs < QR.b ? "core" === ep.panel && "clientGame" === ep.inGameMenu && null === ep.everythingMenu : "shop" === ep.everythingMenu || null === ep.inGameMenu));
              if (Qp = -1 / 0, Yp = -1 / 0, !ht) return void Mp()
            }
            const ht = (Rp = tt.baf2IslandsOpen, Ap = "islands" === (null === (zt = Ut.get()) || void 0 === zt ? void 0 : zt.kind), Up = Bp, Gp = Date.now(), Rp && !Ap && Gp - Up < QR.b);
            jp({
              kind: "islands",
              islands: tt,
              arrivedAtMs: Date.now(),
              backToCore: be(Ut.get())
            }), ht && (Bp = -1 / 0, Yp = Date.now(), it.send(hp, {
              baf2IslandsAction: "open"
            })), tt.baf2IslandsOpen && ("clientGame" !== bR.b.get("openInGameMenuName") && (0, UR.d)(), (0, AR.x)())
          } else if ("baf2CoopTransfer" === tt) {
            var tp;
            const tt = pt;
            tt.baf2TransferOn ? (jp({
              kind: "transfer",
              transfer: tt,
              arrivedAtMs: Date.now()
            }), (0, AR.x)()) : "transfer" === (null === (tp = Ut.get()) || void 0 === tp ? void 0 : tp.kind) && (0, AR.i)()
          } else "baf2IslandLeft" === tt ? (Ct.dropHeld(), null !== Ut.get() && lp(), "inventory" === bR.b.get("openInGameMenuName") && (0, UR.d)()) : "baf2Arc" === tt ? Op.SK(Kt, pt) : "baf2Blade" === tt ? rp.onBlade(Kt, pt) : "baf2JetFlame" === tt ? fp.SK(Kt, pt) : "baf2GearPower" === tt && Kp.SK(pt);
          var Rp, Ap, Up, Gp, ep
        }
      };
      return dp
    }
  },
  42698: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(37457),
      At = ht(5678);

    function bt(tt) {
      const pt = (0, At.c)(tt);
      return (0, Lt.hc)(tt, void 0 === pt ? void 0 : (0, Rt.displayNameOf)(pt))
    }

    function Ut(tt, pt) {
      return tt(bt(pt))
    }
  },
  42734: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      const Lt = new Set,
        Rt = new ResizeObserver(ht),
        At = () => {
          const pt = new Set(document.querySelectorAll(tt));
          let At = !1;
          for (const tt of Lt) pt.has(tt) || (Rt.unobserve(tt), Lt.delete(tt), At = !0);
          for (const tt of pt) Lt.has(tt) || (Rt.observe(tt), bt.observe(tt, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Lt.add(tt));
          At && ht()
        },
        bt = new MutationObserver((pt => {
          pt.some((tt => "attributes" === tt.type)) && ht(), pt.some((pt => function(tt, pt, ht) {
            if ("childList" !== tt.type) return !1;
            for (const Lt of tt.addedNodes)
              if (Lt instanceof Element && (Lt.matches(pt) || Lt.querySelector(pt))) return !0;
            for (const Lt of tt.removedNodes)
              if (Lt instanceof Element)
                for (const tt of ht)
                  if (Lt.contains(tt)) return !0;
            return !1
          }(pt, tt, Lt))) && At()
        }));
      bt.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Ut of pt) Rt.observe(Ut);
      return window.addEventListener("resize", ht), At(), ht(), () => {
        Rt.disconnect(), bt.disconnect(), window.removeEventListener("resize", ht)
      }
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  42719: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(42711);
    const Rt = 5,
      At = [0, 0, 0],
      bt = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ut(tt, pt, ht, Ut, Gt, et) {
      let [kt, mt, Tt] = Ut;
      const Ot = (kt + .5 - ht[0]) ** 2 + (mt - ht[1]) ** 2 + (Tt + .5 - ht[2]) ** 2;
      let rt = null;
      Ot <= et ** 2 && (At[0] = kt + .5, At[1] = mt + Gt, At[2] = Tt + .5, rt = pt.projectWorldPosToViewport(At));
      const ft = null !== rt && rt.x > -Rt && rt.x < 100 + Rt && rt.y > -Rt && rt.y < 100 + Rt;
      return (0, Lt.f)(tt, !ft), ft ? (bt.x = rt.x, bt.y = rt.y, bt.distSq = Ot, bt) : null
    }
  },
  42707: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Ut,
      h: () => bt
    });
    var Lt = ht(1192);
    const Rt = "(max-height: 420px), (max-width: 650px)";

    function At() {
      return (0, Lt.d)(Rt)
    }

    function bt(tt) {
      return (0, Lt.i)(Rt, tt)
    }

    function Ut() {
      return (0, Lt.f)(Rt)
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);