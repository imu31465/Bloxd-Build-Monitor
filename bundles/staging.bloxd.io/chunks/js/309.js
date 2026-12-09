export const id = 309;
export const ids = [309];
export const modules = {
  42416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      d: () => Re,
      e: () => ne,
      h: () => re,
      j: () => Ke,
      m: () => ie,
      p: () => oe
    });
    const le = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Me = [0, 1, 2, 0, 2, 3],
      ae = [4, 5];

    function Re(ee, Qe, je, le, Me) {
      for (let Re = 0; Re < 6; Re++) ae.includes(Re) === Me && Ae(ee, Qe, je, le, Re)
    }

    function ne(ee, Qe, je, le) {
      for (let Me = 0; Me < 6; Me++) Ae(ee, Qe, je, le, Me)
    }

    function Ye(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < 3; ae++) {
        const [Re, Ye] = [(ae + 1) % 3, (ae + 2) % 3];
        for (const re of [-1, 1])
          for (const oe of [-1, 1]) {
            const Ke = [je[0], je[1], je[2]];
            Ke[Re] += re * le[Re] / 2, Ke[Ye] += oe * le[Ye] / 2;
            const ie = [Me, Me, Me];
            ie[ae] = le[ae] + Me, ne(ee, Qe, Ke, ie)
          }
      }
    }

    function re(ee, Qe, je, ae, Re) {
      for (let ne = 0; ne < 6; ne++)
        for (const Ye of [0, 1]) {
          const [re, oe, Ke] = [Ye + 2, Ye + 1, (Ye + 3) % 4], ie = ee.length / 3;
          for (const [Qe, Me] of [
              [Ye, oe],
              [re, oe],
              [re, Ke],
              [Ye, Ke]
            ])
            for (let Ye = 0; Ye < 3; Ye++) {
              const re = le[3 * (4 * ne + Qe) + Ye],
                oe = le[3 * (4 * ne + Me) + Ye];
              ee.push((re + (oe - re) * Re) * ae / 2 + je[Ye])
            }
          for (const ee of Me) Qe.push(ie + ee)
        }
    }

    function oe(ee, Qe, je) {
      const le = [Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2]],
        Me = [(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2],
        ae = [];
      for (let Re = 0; Re < 3; Re++) {
        const ne = (Re + 1) % 3,
          Ye = (Re + 2) % 3;
        for (const re of [ee[ne], Qe[ne]])
          for (const oe of [ee[Ye], Qe[Ye]]) {
            const ee = [0, 0, 0],
              Qe = [je, je, je];
            ee[Re] = Me[Re], Qe[Re] = le[Re] + je, ee[ne] = re, ee[Ye] = oe, ae.push([ee, Qe])
          }
      }
      return ae
    }

    function Ke(ee, Qe, je) {
      const le = Qe[0][0],
        Me = [],
        ae = [];
      for (const [Re, Ye] of Qe) ne(Me, ae, [Re[0] - le[0], Re[1] - le[1], Re[2] - le[2]], Ye);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function ie(ee, Qe, je, le) {
      const Me = [],
        ae = [];
      for (const [Re, Ye, re, oe, Ke, ie] of Qe) ne(Me, ae, [oe + .5, Ke + .5, ie + .5], [Re, Ye, re]);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function Ae(ee, Qe, je, ae, Re) {
      let [ne, Ye, re] = je, [oe, Ke, ie] = ae;
      const Ae = ee.length / 3;
      for (let Me = 4 * Re; Me < 4 * Re + 4; Me++) ee.push(le[3 * Me] * oe / 2 + ne, le[3 * Me + 1] * Ke / 2 + Ye, le[3 * Me + 2] * ie / 2 + re);
      for (const le of Me) Qe.push(Ae + le)
    }
  },
  42369: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => dP
    });
    var le = je(69);
    const Me = [{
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
      ae = 10;
    let Re = !0;

    function ne() {
      return Re
    }

    function Ye(ee) {
      Re = ee
    }
    const re = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function oe() {
      return Re ? Me.length : ae
    }

    function Ke(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Me[ee - 1]) || void 0 === je ? void 0 : je.reactorTier) && void 0 !== Qe ? Qe : 0
    }

    function ie(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke(ee) > 0;
      return je && !Re ? "hidden" : ee <= Qe ? "open" : je ? Qe < 5 ? "hidden" : Qe < ae ? "teaser" : "locked" : "locked"
    }

    function Ae(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: le,
        n: Me
      } = Ne(ee);
      return {
        key: Qe[le],
        params: {
          [le]: je ? String(Me) : Me
        }
      }
    }
    const we = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function fe(ee, Qe) {
      return Ke(ee) > 0 && Qe < ae
    }

    function Ne(ee) {
      const Qe = Ke(ee);
      if (Qe > 0) return {
        kind: "atomic",
        n: Qe,
        short: `A${Qe}`
      };
      const je = function(ee) {
        return ee >= 6 && ee <= 10 ? ee - 6 + 1 : 0
      }(ee);
      return je > 0 ? {
        kind: "stage",
        n: je,
        short: `S${je}`
      } : {
        kind: "tier",
        n: ee,
        short: String(ee)
      }
    }

    function Pe(ee) {
      return Me[Math.max(1, Math.min(ee, Me.length)) - 1]
    }

    function me(ee, Qe) {
      return ee < Qe ? function(ee) {
        var Qe;
        return null !== (Qe = Me[ee]) && void 0 !== Qe ? Qe : null
      }(ee) : null
    }
    const pe = "baf2CoreRequest";

    function ce(ee) {
      var Qe;
      return null !== (Qe = ee.baf2CoreOpen) && void 0 !== Qe ? Qe : ae
    }
    const ve = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Se(ee) {
      return ve.includes(ee)
    }
    const he = (ee, Qe) => Qe.map((Qe => [Qe, [ee]])),
      Ge = Object.fromEntries([...he("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...he("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...he("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...he("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...he("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...he("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...he("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...he("Parts Bench", ["Focus Lens"]), ...he("Machine Bench", ["Laser", "Collider"]), ...he("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...he("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...he("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...he("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...he("Tool Bench", ["Mob Cage"]), ...he("Tool Bench", ["Pocket Terminal"]), ...he("Tool Bench", ["Comet Beacon"]), ...he("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Fe(ee) {
      var Qe;
      return null !== (Qe = Ge[ee]) && void 0 !== Qe ? Qe : ["Workbench"]
    }

    function ge(ee) {
      return Fe(ee)[0]
    }
    Me.slice(1).map(((ee, Qe) => `Core Tier ${Qe+2}`));
    var te = je(11649);
    const Be = ["on", "hud", "off"];

    function ze(ee) {
      return "on" === ee
    }
    const Le = "baf2RxRequest";

    function Te(ee, Qe) {
      for (var je = arguments.length, le = new Array(je > 2 ? je - 2 : 0), Me = 2; Me < je; Me++) le[Me - 2] = arguments[Me];
      return {
        baf2RxAt: [ee[0], ee[1], ee[2]],
        baf2RxVerb: Qe,
        baf2RxArgs: le
      }
    }
    const Ue = 2,
      qe = 4,
      Je = 8,
      We = 16,
      Ce = 32,
      ye = 64,
      Ie = 128,
      He = 256,
      se = 512;
    var be = je(450);
    const de = "Mob Farm",
      ke = {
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
      Oe = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Xe = {
        1: 20,
        2: 60,
        3: 120
      },
      xe = "Caged ",
      Ee = " Spawner Block";

    function Ve(ee) {
      return `lifeform:${(0,be.Ne)(ee)}`
    }

    function ue(ee) {
      if (!ee) return null;
      if (ee.startsWith(xe)) {
        const Qe = ee.slice(6);
        return Oe.includes(Qe) ? Qe : null
      }
      if (ee.endsWith(Ee)) {
        const Qe = ee.slice(0, -14);
        return void 0 !== ke[Qe] ? Qe : null
      }
      return null
    }

    function Ze(ee) {
      return !0 === ee.mobFarm
    }

    function De(ee, Qe) {
      return Xe[ke[Qe]] * ee.opMs / 1e3
    }
    const eQ = new Map;
    const QQ = "baf2IslandsRequest",
      jQ = "baf2CoopRequest";

    function lQ(ee) {
      const Qe = Me.findIndex((Qe => Qe.unlocks.includes(ee)));
      return Qe < 0 ? 1 : Qe + 1
    }

    function MQ(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    var aQ = je(42315);
    const RQ = "baf2TerminalRequest";

    function nQ(ee, Qe) {
      const je = "number" === typeof ee ? ee : "one" === ee ? 1 : "stack" === ee ? 99 : Qe;
      return Math.min(Qe, je)
    }
    const YQ = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function rQ(ee) {
      return [0, 1, 2, 3].map((Qe => 0 !== (ee & 1 << Qe)))
    }

    function oQ(ee) {
      const Qe = [];
      for (let je = 8; je + 2 < ee.length; je += 3) Qe.push([ee[je], ee[je + 1], ee[je + 2]]);
      return {
        focus: [ee[0], ee[1], ee[2]],
        lasers: rQ(ee[3]),
        open: rQ(ee[4]),
        live: rQ(ee[5]),
        on: 1 === ee[6],
        state: YQ[ee[7]],
        blockers: Qe
      }
    }
    const KQ = "baf2ColRequest",
      iQ = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      AQ = [{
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
    const wQ = "Biomass",
      fQ = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function NQ(ee) {
      return {
        input: wQ,
        inputAmount: 1,
        output: ee,
        outputAmount: 1
      }
    }
    const PQ = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      mQ = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      pQ = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      cQ = function(ee, Qe) {
        return {
          input: ee,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Qe,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      vQ = function(ee, Qe) {
        return {
          ...cQ(ee, Qe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      SQ = mQ.map((ee => vQ(ee, "Biomass", 2))),
      hQ = {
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
          recipes: [cQ("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), cQ("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), cQ("Raw Gold", "Gold Grit", 2), cQ("Messy Stone", "Sand"), cQ("Gravel", "Sand"), cQ("Raw Voltite", "Voltite Dust", 2), cQ("Moonstone", "Moonstone Dust", 4), cQ("Wheat Seeds", "Fertiliser"), cQ("Raw Uranium", "Uranium Grit", 2), vQ("Mossy Messy Stone", "Sand"), ...SQ],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [cQ("Iron Grit", "Iron Bar"), cQ("Copper Grit", "Copper Bar"), cQ("Gold Grit", "Gold Bar"), cQ("Raw Iron", "Iron Bar"), cQ("Raw Copper", "Copper Bar"), cQ("Raw Gold", "Gold Bar"), cQ("Sand", "Glass"), cQ("Messy Stone", "Stone"), ...be.fd.map((ee => cQ(ee, "Charcoal", 1, 4))), cQ("Wheat", "Bread", 1, 2), ...mQ.map(((ee, Qe) => vQ(ee, pQ[Qe])))],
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
          recipes: [cQ("Iron Bar", "Iron Plate"), cQ("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [cQ("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [cQ("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [cQ("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), cQ("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), cQ("Raw Gold", "Gold Grit", 3), cQ("Raw Voltite", "Voltite Dust", 3), cQ("Messy Stone", "Sand", 2), cQ("Gravel", "Sand", 2), cQ("Moonstone", "Moonstone Dust", 6), cQ("Raw Uranium", "Uranium Grit", 3), vQ("Mossy Messy Stone", "Sand", 2), ...SQ],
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
          table: iQ
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [cQ("Coal", "Diamond", 1, 24), cQ("Voltite Dust", "Moonstone", 1, 12)],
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
        ...aQ.l
      },
      GQ = {
        Crusher: [cQ("Spent Pellet", "Glow Dust"), cQ("Wheat Seeds", "Biomass"), cQ("Wheat", "Biomass"), cQ("Dead Bush", "Biomass"), cQ("Dusk Moss", "Biomass"), cQ("Rotten Flesh", "Biomass"), cQ("Bone", "Biomass", 2)],
        "Shatter Mill": [cQ("Spent Pellet", "Glow Dust"), cQ("Wheat Seeds", "Biomass"), cQ("Wheat", "Biomass"), cQ("Dead Bush", "Biomass"), cQ("Dusk Moss", "Biomass"), cQ("Rotten Flesh", "Biomass"), cQ("Bone", "Biomass", 2), ...be.fd.map((ee => cQ(ee, "Biomass")))],
        Smelter: [cQ("Biomass", "Fertiliser", 2)],
        Press: [cQ("Coal", "Graphite", 1, 4)]
      },
      FQ = "Power Coupler",
      gQ = "Advanced Coupler",
      tQ = "Nova Coupler",
      BQ = [{
        item: FQ,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: gQ,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: tQ,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const zQ = new Map;

    function LQ(ee) {
      var Qe, je;
      return null !== (Qe = null !== (je = ee.fuelSlot) && void 0 !== je ? je : ee.couplerSlot) && void 0 !== Qe ? Qe : null
    }

    function TQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ee.couplable) throw new Error(`${ee.kind} takes no Power Coupler`);
      let je = zQ.get(ee);
      je || (je = [], zQ.set(ee, je));
      let le = je[Qe];
      if (!le) {
        var Me;
        const {
          divisor: ae,
          powerPerS: Re
        } = BQ[Qe - 1], ne = ee.opMs / ae, Ye = void 0 !== ee.fluidMade || void 0 !== ee.cryoMade ? ee.powerPerOp : Re * ne / 1e3;
        le = {
          ...ee,
          fuelSlot: null,
          couplerSlot: null !== (Me = LQ(ee)) && void 0 !== Me ? Me : void 0,
          opMs: ne,
          powerPerOp: Ye,
          coupled: !0
        }, Qe > 1 && (le = {
          ...le,
          couplerLevel: Qe
        }), je[Qe] = le
      }
      return le
    }
    const UQ = new Map;
    const qQ = new Map;

    function JQ(ee, Qe) {
      if (null === Qe || (je = Qe, !fQ.includes(je))) return ee;
      var je;
      let le = qQ.get(Qe);
      return le || (le = {
        ...ee,
        recipes: [NQ(Qe)]
      }, qQ.set(Qe, le)), le
    }

    function WQ(ee) {
      return !0 === ee.synth
    }
    const CQ = (ee, Qe, je, le) => ({
        output: ee,
        outputAmount: Qe,
        tier: je,
        inputs: le.map((ee => {
          let [Qe, je] = ee;
          return {
            item: Qe,
            amount: je
          }
        }))
      }),
      yQ = Object.fromEntries([CQ("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), CQ("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), CQ("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), CQ("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), CQ("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), CQ("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), CQ("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), CQ("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), CQ("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), CQ("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), CQ("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), CQ("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), CQ("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), CQ("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), CQ("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), CQ("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), CQ("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), CQ("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), CQ("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), CQ("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), CQ("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), CQ("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), CQ("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), CQ("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), CQ("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), CQ("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), CQ("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), CQ("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), CQ("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), CQ("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ee => [ee.output, ee]))),
      IQ = new Map;

    function HQ(ee, Qe) {
      let je = hQ[ee];
      if (Qe.atomic && (je = function(ee) {
          const Qe = GQ[ee.kind];
          if (!Qe) return ee;
          let je = UQ.get(ee.kind);
          if (!je) {
            const le = new Set(Qe.map((ee => ee.input))),
              Me = ee.recipes.filter((ee => !le.has(ee.input)));
            je = {
              ...ee,
              recipes: [...Me, ...Qe]
            }, UQ.set(ee.kind, je)
          }
          return je
        }(je)), je.synth) return JQ(je, Qe.taught);
      if (Qe.coupled && je.couplable) return TQ(je, Qe.level);
      const le = je.inputSlots && null !== Qe.taught ? yQ[Qe.taught] : void 0;
      if (!le) return je;
      const Me = `${ee}|${le.output}`;
      let ae = IQ.get(Me);
      return ae || (ae = {
        ...je,
        bench: le
      }, IQ.set(Me, ae)), ae
    }
    const sQ = ["Diamond", "Moonstone"];

    function bQ(ee) {
      return new Set(ee.flatMap((ee => ee.bonus ? [ee.output, ee.bonus.item] : [ee.output])).filter((ee => !sQ.includes(ee))))
    }
    const dQ = Object.values(hQ).flatMap((ee => ee.recipes));
    bQ(dQ.filter((ee => !0 !== ee.nuclear))), bQ([...dQ.filter((ee => !0 === ee.nuclear)), ...Object.values(GQ).flat()]);

    function kQ(ee) {
      return null === ee.inputSlot && void 0 === ee.inputSlots && void 0 === ee.powerMade && void 0 === ee.fluidMade && !ee.treeCutter && void 0 === ee.table
    }

    function OQ(ee) {
      return !0 === ee.treeCutter
    }
    const XQ = ["Voltite Cell"];

    function xQ(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = ee.fuels) || void 0 === je ? void 0 : je.some((ee => XQ.includes(ee)))) && void 0 !== Qe && Qe
    }
    const EQ = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(be.fd.map((ee => [ee, 8e3]))),
        ...Object.fromEntries(be.Qd.map((ee => [ee, 2e3]))),
        "Voltite Cell": 12e4
      },
      VQ = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      uQ = {
        "Uranium Deposit": 4e3
      };

    function ZQ(ee) {
      var Qe;
      return null !== (Qe = Object.keys(VQ).find((Qe => VQ[Qe] === ee))) && void 0 !== Qe ? Qe : null
    }

    function DQ(ee) {
      return PQ.includes(ee)
    }

    function ej(ee) {
      return !0 !== ee.nuclear || ne()
    }
    var Qj = je(439);
    var jj = je(11718),
      lj = je(11653),
      Mj = je(11724),
      aj = je(11709);
    const Rj = "Reactor Controller",
      nj = "Reactor Port",
      Yj = "Battery Cell",
      rj = ["fuel", "water", "waste"],
      oj = {
        fuel: nj,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Kj = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ij = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Aj = "Reactor Frame",
      wj = "Reactor Glass",
      fj = {
        edge: [Aj],
        cap: [wj, nj],
        wall: [wj, nj],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Rj]
      },
      Nj = {
        edge: [Yj],
        cap: [Yj],
        wall: [Yj],
        inside: [Yj],
        ctrl: [Yj]
      },
      Pj = ["edge", "cap", "wall", "inside"],
      mj = ["Reactor Slag"];

    function pj(ee) {
      return mj.includes(cj(ee))
    }

    function cj(ee) {
      const Qe = ee.indexOf("|");
      return Qe < 0 ? ee : ee.slice(0, Qe)
    }

    function vj(ee) {
      return cj(ee) === Rj ? "reactor" : null
    }

    function Sj(ee) {
      return cj(ee) !== nj ? null : ee.endsWith("|Water") ? "water" : ee.endsWith("|Waste") ? "waste" : "fuel"
    }

    function hj(ee) {
      const Qe = Sj(ee);
      return null === Qe ? null : gj(oj[rj[(rj.indexOf(Qe) + 1) % rj.length]], function(ee) {
        return ee.includes(Gj)
      }(ee))
    }
    const Gj = "|meta|rot1|Formed",
      Fj = new Set([Aj, wj, nj]);

    function gj(ee, Qe) {
      var je;
      const le = cj(ee);
      if (!Fj.has(le)) return ee;
      if (le !== nj) return Qe ? le + Gj : le;
      const Me = null !== (je = Sj(ee)) && void 0 !== je ? je : "fuel";
      return Qe ? "fuel" === Me ? le + Gj : `${le}${Gj}|${"water"===Me?"Water":"Waste"}` : oj[Me]
    }

    function tj(ee, Qe) {
      const je = Xj(ee, Qe);
      if ("Air" === je) return !1;
      const le = "reactor" === ee ? fj : Nj;
      return Pj.some((ee => le[ee].includes(je))) || "reactor" === ee && mj.includes(je)
    }

    function Bj(ee) {
      return ij[ee]
    }

    function zj(ee) {
      var Qe;
      return null !== (Qe = Kj[ee]) && void 0 !== Qe ? Qe : Kj[1]
    }

    function Lj(ee) {
      const [Qe, , je] = zj(ee);
      return [je, 0, -Qe]
    }

    function Tj(ee, Qe, je, le, Me, ae) {
      return {
        ctrl: [ee[0], ee[1], ee[2]],
        rot: Kj[Qe] ? Qe : 1,
        w: je,
        h: le,
        d: Me,
        cu: ae[0],
        cv: ae[1]
      }
    }

    function Uj(ee, Qe) {
      return "reactor" === ee ? [Math.floor((Qe - 1) / 2), 0] : [0, 0]
    }

    function qj(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.rot;
      if (je === ee.w && le === ee.h && Me === ee.d && ae === ee.rot) return ee;
      const [Re] = Uj(Qe, ee.w);
      if (ee.cu === Re && ee.cv <= 1) return Tj(ee.ctrl, ae, je, le, Me, Uj(Qe, je));
      const ne = (ee, Qe) => Math.max(1, Math.min(Qe, ee));
      return Tj(ee.ctrl, ae, je, le, Me, [ne(ee.cu, je - 2), 0 === ee.cv ? 0 : ne(ee.cv, le - 2)])
    }
    const Jj = 11,
      Wj = 2 * Jj + 1;
    new Uint8Array(Wj * Wj * Wj);

    function Cj(ee) {
      return ee.w * ee.h * ee.d
    }

    function yj(ee) {
      const Qe = Lj(ee.rot);
      return [ee.ctrl[0] - Qe[0] * ee.cu, ee.ctrl[1] - ee.cv, ee.ctrl[2] - Qe[2] * ee.cu]
    }

    function Ij(ee) {
      return ee.cv * ee.d * ee.w + ee.cu
    }

    function Hj(ee, Qe) {
      const je = Qe % ee.w,
        le = Math.floor(Qe / ee.w) % ee.d;
      return [je, Math.floor(Qe / (ee.w * ee.d)), le]
    }

    function sj(ee, Qe) {
      const [je, le, Me] = Hj(ee, Qe), ae = yj(ee), Re = zj(ee.rot), ne = Lj(ee.rot);
      return [ae[0] + ne[0] * je - Re[0] * Me, ae[1] + le, ae[2] + ne[2] * je - Re[2] * Me]
    }

    function bj(ee, Qe) {
      const je = yj(ee),
        le = zj(ee.rot),
        Me = Lj(ee.rot),
        ae = Qe[0] - je[0],
        Re = Qe[2] - je[2],
        ne = ae * Me[0] + Re * Me[2],
        Ye = -(ae * le[0] + Re * le[2]),
        re = Qe[1] - je[1];
      return ne < 0 || ne >= ee.w || re < 0 || re >= ee.h || Ye < 0 || Ye >= ee.d ? -1 : (re * ee.d + Ye) * ee.w + ne
    }

    function dj(ee, Qe) {
      if (Qe === Ij(ee)) return "ctrl";
      const [je, le, Me] = Hj(ee, Qe), ae = 0 === le || le === ee.h - 1, Re = Number(0 === je || je === ee.w - 1) + Number(ae) + Number(0 === Me || Me === ee.d - 1);
      return Re >= 2 ? "edge" : 1 === Re ? ae ? "cap" : "wall" : "inside"
    }

    function kj(ee, Qe) {
      const [je, le, Me] = Hj(ee, Qe);
      return 0 === je || je === ee.w - 1 || 0 === le || le === ee.h - 1 || 0 === Me || Me === ee.d - 1 ? -1 : ((le - 1) * (ee.d - 2) + (Me - 1)) * (ee.w - 2) + (je - 1)
    }

    function Oj(ee, Qe) {
      const je = ee.w - 2,
        le = ee.d - 2,
        Me = Qe % je + 1,
        ae = Math.floor(Qe / je) % le + 1;
      return ((Math.floor(Qe / (je * le)) + 1) * ee.d + ae) * ee.w + Me
    }

    function Xj(ee, Qe) {
      const je = cj(Qe);
      return "reactor" === ee && je === Rj ? Aj : je
    }

    function xj(ee, Qe, je) {
      const le = "ctrl" === Qe ? cj(je) : Xj(ee, je);
      return ("reactor" === ee ? fj : Nj)[Qe].includes(le) ? "ok" : "Air" === le ? "missing" : tj(ee, je) ? "wrong" : "blocked"
    }

    function Ej(ee, Qe) {
      return "battery" === ee ? Yj : "inside" === Qe ? null : function(ee, Qe) {
        if ("inside" === Qe || "ctrl" === Qe || "battery" === ee) return null;
        return "edge" === Qe ? Aj : wj
      }(ee, Qe)
    }
    const Vj = {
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
      uj = "Collider",
      Zj = "Laser",
      Dj = "Star Alloy",
      el = "Glow Dust",
      Ql = [uj, "_Collider Focus"];

    function jl(ee) {
      return Ql.indexOf(cj(ee))
    }

    function ll(ee) {
      return cj(ee) === Zj
    }

    function Ml(ee) {
      return [
        [ee[0], ee[1], ee[2]],
        [ee[0], ee[1] + 1, ee[2]]
      ]
    }
    const al = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Rl(ee, Qe, je) {
      const le = al[Qe];
      return [ee[0] + le[0] * je, ee[1], ee[2] + le[2] * je]
    }

    function nl(ee, Qe) {
      if (Qe[1] !== ee[1]) return null;
      const je = Qe[0] - ee[0],
        le = Qe[2] - ee[2];
      if (0 !== je === (0 !== le)) return null;
      const Me = Math.abs(je + le);
      if (Me > Vj.LASER_D) return null;
      return {
        dir: le < 0 ? 0 : je > 0 ? 1 : le > 0 ? 2 : 3,
        gR: Me
      }
    }

    function Yl(ee, Qe, je) {
      const le = Qe => Math.abs(ee[0] - Qe[0]) <= 1 && Math.abs(ee[1] - Qe[1]) <= 1;
      return le(Qe) || le(je)
    }

    function rl(ee, Qe) {
      return function(ee, Qe, je, le) {
        return [0, 1, 2, 3].map((Me => {
          for (let ae = 1; ae <= Vj.LASER_D; ae++) {
            const Re = Rl(ee, Me, ae);
            if (Yl([Re[0], Re[2]], Qe, je) || !le(Re)) return !1
          }
          return !0
        }))
      }(Ml(ee)[1], Qe.spawnXZ, Qe.coreXZ, (ee => ee[1] >= jj.m && ee[1] < jj.m + jj.o && ee[0] >= Qe.minXZ[0] && ee[0] <= Qe.maxXZ[0] && ee[2] >= Qe.minXZ[1] && ee[2] <= Qe.maxXZ[1]))
    }
    const ol = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Kl(ee) {
      return Math.max(48 + 16 * ee, Pe(ee).machineAllowance)
    }
    const il = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Al(ee) {
      const Qe = ee.split("|")[0];
      return il.includes(Qe) ? "Solar Panel" : Qe === Mj.e ? "Fluid Pipe" : jl(Qe) >= 0 ? "Collider" : (je = Qe, ol.includes(je) ? Qe : null);
      var je
    }
    const wl = "buildAFactory2Game:solarPanelDescription";
    const fl = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Nl(ee, Qe) {
      var je;
      return null !== (je = fl.find((je => {
        var le;
        return (null !== (le = ee.level(je)) && void 0 !== le ? le : 0) >= Qe
      }))) && void 0 !== je ? je : null
    }
    const Pl = "buildAFactory2Game:";
    let ml = null;
    const pl = {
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
      cl = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      vl = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Sl = {
        "Loot Chest": `${Pl}lookRuinChestName`
      };

    function hl(ee, Qe) {
      var je, le, Me;
      let ae = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qe;
      if ("Solar Panel" === Al(Qe)) return {
        name: (0, be.Xe)(ee.displayName("Solar Panel")),
        detail: wl,
        detailItem: null
      };
      const Re = Qe.endsWith(" Ore"),
        Ye = (ml ??= new Set([...Object.keys((0, lj.f)()), ...Object.keys((0, Mj.p)())].map((ee => ee.split("|")[0]))), ml).has(Qe),
        re = Re || Ye ? null : function(ee) {
          var Qe;
          return ee.endsWith(" Log") && !ee.startsWith("Barkless ") ? "lookLog" : ee.endsWith(" Sapling") ? "lookSapling" : ee.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Qe = pl[ee]) && void 0 !== Qe ? Qe : null
        }(Qe);
      if (!ee.isBlock(Qe) || !Re && !Ye && null === re) return null;
      const oe = null !== (je = Sl[Qe]) && void 0 !== je ? je : (0, be.hc)(Qe, null !== (le = ee.displayName(ae)) && void 0 !== le ? le : ee.displayName(Qe));
      if (null !== re) return {
        name: oe,
        detail: `${Pl}${re}`,
        detailItem: null
      };
      const Ke = null !== (Me = cl[Qe]) && void 0 !== Me ? Me : ne() ? vl[Qe] : void 0;
      if (Ye && void 0 !== Ke) return {
        name: oe,
        detail: `${Pl}${Ke}`,
        detailItem: null
      };
      const ie = VQ[Qe];
      if (void 0 !== ie) return {
        name: oe,
        detail: `${Pl}lookDeposit`,
        detailItem: (0, be.hc)(ie, ee.displayName(ie))
      };
      const Ae = ee.harvestLevel(Qe);
      if (Re && "rock" === ee.harvestType(Qe) && 0 !== Ae) {
        const Qe = Nl(ee, null !== Ae && void 0 !== Ae ? Ae : 0);
        if (Qe === fl[0]) return {
          name: oe,
          detail: `${Pl}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Qe) return {
          name: oe,
          detail: `${Pl}lookPickaxe`,
          detailItem: (0, be.hc)(Qe, ee.displayName(Qe))
        }
      }
      return {
        name: oe,
        detail: (0, be.Xe)(ee.description(Qe)),
        detailItem: null
      }
    }

    function Gl(ee) {
      return ee < jj.m - 24
    }
    const Fl = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const gl = "Wrench",
      tl = "Nova Wrench";

    function Bl(ee) {
      return ee === gl || ee === tl
    }
    const zl = [...jj.K, "Belt Lift", "Belt Drop"];
    const Ll = ["Belt Lift", "Belt Drop"],
      Tl = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Ul(ee) {
      return ee.split("|")[0]
    }

    function ql(ee) {
      const Qe = /\|rot(\d)/.exec(ee);
      return Qe ? Number(Qe[1]) : 1
    }

    function Jl(ee) {
      return ee % 4 + 1
    }

    function Wl(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Qe && "" === je ? ee : `${ee}|meta|rot${Qe}${je}`
    }

    function Cl(ee) {
      return Ul(ee) === jj.x ? (0, jj.Q)(ee) ? "gateRight" : "gateLeft" : (0, jj.V)(ee)
    }

    function yl(ee) {
      const Qe = Ul(ee),
        je = ql(ee);
      if (jj.K.includes(Qe)) return (0, jj.L)(Qe, Jl(je), null);
      if (Qe === jj.d) return (0, jj.X)(Jl(je), (0, jj.T)(ee));
      if (Qe === jj.A) {
        const le = Tl[(0, jj.V)(ee)];
        return null === le ? Wl(Qe, Jl(je)) : Wl(Qe, je, jj.D[le])
      }
      return Qe === jj.x ? (0, jj.Q)(ee) ? Wl(Qe, Jl(je)) : Wl(Qe, je, jj.k) : aj.b.includes(Qe) && !Ll.includes(Qe) || DQ(Qe) ? Wl(Qe, Jl(je)) : null
    }

    function Il(ee) {
      return aj.b.includes(ee) || DQ(ee) || null !== Al(ee)
    }

    function Hl(ee) {
      return "Solar Panel" === Al(ee)
    }
    const sl = "buildAFactory2Game:",
      bl = {
        leftFront: `${sl}lookSplitDetail_leftFront`,
        frontRight: `${sl}lookSplitDetail_frontRight`,
        gateRight: `${sl}lookGateDetail_gateRight`
      };

    function dl(ee, Qe) {
      var je;
      let le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Me = Cl(ee),
        ae = null === Me ? null : `${sl}${Me.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Me}`,
        Re = null === Me ? null : null !== (je = bl[Me]) && void 0 !== je ? je : null;
      if (Bl(Qe) && le) {
        const je = Ul(ee);
        return Qe === tl && ne() && function(ee) {
          return zl.includes(Ul(ee))
        }(ee) ? {
          mode: ae,
          detail: Re,
          next: `${sl}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: ae,
          detail: Re,
          next: Il(je) && !Hl(je) ? `${sl}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Ye = Bl(Qe) ? yl(ee) : null;
      if (null === Ye) return {
        mode: ae,
        detail: Re,
        next: null,
        nextState: null
      };
      const re = Cl(Ye);
      return null === re || ql(Ye) !== ql(ee) ? {
        mode: ae,
        detail: Re,
        next: `${sl}lookWrenchTurn`,
        nextState: null
      } : {
        mode: ae,
        detail: Re,
        next: `${sl}lookWrenchNext`,
        nextState: `${sl}lookWrenchState_${re}`
      }
    }
    const kl = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Ol = "Arc Caster",
      Xl = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      xl = (Object.values(Xl), "Jet Chestplate"),
      El = "Nova Jet Chestplate",
      Vl = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      ul = Object.values(Vl);

    function Zl(ee, Qe, je) {
      return Math.min(function(ee) {
        return ne() && Ke(ee) >= 5 ? 20 : 10
      }(je), Math.floor(function(ee, Qe) {
        return Math.max(0, ee) + (ne() ? Math.max(0, Qe) : 0)
      }(ee, Qe) / 5))
    }

    function Dl(ee, Qe, je) {
      const le = Zl(Qe, je, ee),
        Me = Ke(ee),
        ae = (Me >= 3 ? 55 : Me >= 1 ? 50 : ee >= 8 ? 45 : 30) + le,
        Re = Math.max(100 + le, 2 * ae);
      return {
        arcDamage: ae,
        arcPierce: ee >= 7 ? 2 : 1,
        arcChain: ee >= 10,
        barrierMax: (Me >= 4 ? 100 : Me >= 2 ? 90 : ee >= 9 ? 80 : ee >= 6 ? 60 : 40) + 5 * le,
        barrierRegenPerS: Me >= 5 ? 20 : ee >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * le,
        novaShieldRegenPerS: 32,
        bladeDamage: Re,
        bladePunch: Math.round(.5 * Re),
        forgeRank: le
      }
    }
    const eM = {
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
    var QM = je(40597),
      jM = je(3923),
      lM = je(3916),
      MM = je(20),
      aM = je(1974),
      RM = je(1315),
      nM = je.n(RM);

    function YM(ee) {
      return !0 === ee.field
    }
    const rM = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function oM(ee) {
      return rM.has(ee) ? `buildAFactory2Game:itemPlural_${(0,be.Ne)(ee)}` : null
    }
    var KM = je(1412),
      iM = je(1676),
      AM = je(2516),
      wM = je(2320),
      fM = je(1709),
      NM = je(40594),
      PM = je(28),
      mM = je(40590),
      pM = je(42376);
    const cM = "baf2QuestView",
      vM = "baf2PlayerY",
      SM = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class hM {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ee, this.view = {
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
      set(ee, Qe) {
        var je, le, Me, ae, Re, ne, Ye, re;
        const oe = JSON.stringify(ee.baf2QuestName) === JSON.stringify(this.view.name),
          Ke = new Set(this.view.rows.filter((ee => ee.done)).map((ee => ee.id))),
          ie = new Set(this.view.rows.filter((ee => ee.justFinished)).map((ee => ee.id))),
          Ae = ee.baf2QuestSide,
          we = null !== Ae && !0 === ee.baf2QuestSideFocus;
        let fe = !1,
          Ne = 0;
        const Pe = ee.baf2QuestSteps.map((ee => {
            const Qe = TM(ee, SM.has(ee[0]) ? ee[0] : "" + Ne++),
              je = oe && Qe.done && !Ke.has(Qe.id);
            return Qe.justFinished = je || oe && Qe.done && ie.has(Qe.id), fe ||= je, Qe
          })),
          me = LM(Pe);
        me >= 0 && !we && (Pe[me].current = !0);
        const pe = !oe && null !== ee.baf2QuestName,
          ce = JSON.stringify(Ae && [Ae[0], Ae[1]]),
          ve = ce === JSON.stringify(null !== (je = null === (le = this.view.side) || void 0 === le ? void 0 : le.name) && void 0 !== je ? je : null),
          Se = null !== Ae && !this.sidesSeen.has(ce);
        Se && this.sidesSeen.add(ce), this.serverTutorial = null !== (Me = ee.baf2QuestTutorial) && void 0 !== Me ? Me : "on", (null !== (ae = ee.baf2QuestTutorialSeq) && void 0 !== ae ? ae : 0) >= this.pickSeq && this.endPick();
        const he = !oe || !ve || ee.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ee.baf2QuestName,
          rows: Pe,
          reward: ee.baf2QuestReward,
          goal: ee.baf2QuestGoal,
          pulse: this.view.pulse + (fe || pe ? 1 : 0),
          itemNames: Qe,
          side: Ae && {
            name: [Ae[0], Ae[1]],
            row: {
              ...TM(Ae[2], "side"),
              current: we
            },
            goal: null !== (Re = Ae[3]) && void 0 !== Re ? Re : null
          },
          sideCameUpAt: Se ? Date.now() : this.view.sideCameUpAt,
          tier: ee.baf2QuestTier,
          core: ee.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (ne = ee.baf2QuestAlso) && void 0 !== ne ? ne : [],
          depth: null !== (Ye = ee.baf2QuestDepth) && void 0 !== Ye ? Ye : null,
          tutorial: null !== (re = this.pickedTutorial) && void 0 !== re ? re : this.serverTutorial,
          tutorialKnown: !0
        }, this.iK(), fe && this.scheduleClear(), he && this.requestBook()
      }
      setTutorial(ee) {
        return this.endPick(), this.pickedTutorial = ee, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.iK()
        }), pM.e), this.view = {
          ...this.view,
          tutorial: ee
        }, this.iK(), this.pickSeq
      }
      onPlayerY(ee) {
        const Qe = Math.floor(ee);
        Qe !== this.playerY && (this.playerY = Qe, this.view.depth && PM.i.iK(vM, Qe))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ee) {
        this.view = {
          ...this.view,
          chapters: ee.baf2BookChapters
        }, this.iK()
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
            rows: this.view.rows.map((ee => ee.justFinished ? {
              ...ee,
              justFinished: !1
            } : ee))
          }, this.iK()
        }), 2400)
      }
      iK() {
        PM.i.iK(cM, this.view, !0)
      }
    }

    function GM(ee, Qe) {
      return ee.sideCameUpAt > 0 && Qe - ee.sideCameUpAt < 2400
    }

    function FM(ee) {
      return (null === ee.name || gM(ee)) && null === ee.side && null !== ee.chapters
    }

    function gM(ee) {
      var Qe;
      return "quest_forgeOngoing" === (null === (Qe = ee.name) || void 0 === Qe ? void 0 : Qe[0])
    }

    function tM(ee) {
      return ee.filter((ee => !SM.has(ee.key)))
    }

    function BM(ee) {
      return ee.key.startsWith("stepCraft")
    }

    function zM(ee, Qe) {
      const je = new Set,
        le = ee.side ? [...ee.rows, ee.side.row] : ee.rows;
      for (const ae of le)
        if (!ae.done) {
          !ae.item || Qe && !BM(ae) || je.add(ae.item);
          for (const [ee, Qe, le] of null !== (Me = ae.chips) && void 0 !== Me ? Me : []) {
            var Me;
            Qe < le && je.add(ee)
          }
        } return je
    }

    function LM(ee) {
      const Qe = ee.findIndex((ee => !ee.done && !ee.away));
      return Qe >= 0 ? Qe : ee.findIndex((ee => !ee.done))
    }

    function TM(ee, Qe) {
      let [je, le, Me, ae, Re, ne, Ye, re, oe, Ke] = ee;
      return {
        id: Qe,
        key: je,
        params: le,
        item: Me,
        amount: ae,
        total: Re,
        done: ne,
        chips: null !== Ye && void 0 !== Ye ? Ye : null,
        current: !1,
        away: !0 === re,
        madeFor: null !== oe && void 0 !== oe ? oe : [],
        also: null !== Ke && void 0 !== Ke ? Ke : [],
        justFinished: !1
      }
    }
    const UM = "baf2QuestItems",
      qM = new Set;
    let JM = new Set,
      WM = null;

    function CM(ee) {
      const Qe = ze(ee.tutorial),
        je = Qe ? zM(ee, !0) : qM;
      "inventory" === MM.d.get("openInGameMenuName") ? (WM = null, (0, mM.p)(je)) : WM = je;
      const le = Qe ? zM(ee, !1) : qM;
      (0, NM.c)(le, JM) || (JM = le, PM.i.iK(UM, JM))
    }

    function yM() {
      return (0, fM.d)(UM, (() => JM))
    }
    var IM = je(42379);
    const HM = [{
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

    function sM(ee, Qe) {
      return [`Deposit Seed (${ee})`, {
        item: VQ[`${ee} Deposit`],
        amount: Qe
      }]
    }
    const bM = Object.fromEntries([sM("Coal", 8), sM("Iron", 8), sM("Copper", 8), sM("Gold", 6), sM("Voltite", 4), sM("Uranium", 4)]),
      dM = "Relay Coil",
      kM = new Map;

    function OM(ee) {
      let Qe = kM.get(ee);
      if (!Qe) {
        const je = Math.max(1, ee);
        Qe = HM.filter((ee => {
          var Qe;
          return je >= ee.fromTier && je <= (null !== (Qe = ee.untilTier) && void 0 !== Qe ? Qe : 1 / 0)
        })).map((ee => ee.later && je >= ee.later.tier ? {
          ...ee,
          weight: ee.later.weight
        } : ee)), kM.set(ee, Qe)
      }
      return Qe
    }

    function XM(ee) {
      return OM(ee).some((ee => {
        let {
          item: Qe
        } = ee;
        return Qe === dM
      }))
    }

    function xM(ee) {
      return ee.startsWith("Deposit Seed (")
    }

    function EM(ee, Qe) {
      const je = OM(ee);
      return Qe ? je.filter((ee => Qe(ee.item))) : je
    }

    function VM(ee) {
      return ee.reduce(((ee, Qe) => ee + Qe.weight), 0)
    }

    function uM(ee, Qe) {
      const je = EM(ee, Qe),
        le = VM(je);
      return je.map((ee => ({
        find: ee,
        chance: ee.weight / le
      })))
    }
    const ZM = 6e4,
      DM = new Intl.NumberFormat("en-US");

    function ea(ee, Qe) {
      const je = ee >= 10 ? Math.round(ee) : Math.round(10 * ee) / 10;
      return 0 === je ? "0" : `${Qe}${DM.format(je)}`
    }

    function Qa(ee) {
      return ee < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? DM.format(ee) : ee < 1e6 ? `${ee<1e5?Math.floor(ee/100)/10:Math.floor(ee/1e3)}k` : Math.floor(ee / 1e5) / 10 + "M"
    }

    function ja(ee) {
      return ee < 0 ? "\u2212" + -ee : String(ee)
    }

    function la(ee, Qe) {
      const je = Math.max(1, Math.round(Qe));
      if (je < 60) return ee("buildAFactory2Game:durationSeconds", {
        seconds: String(je)
      });
      const le = Math.round(je / 60);
      if (le < 60) return ee("buildAFactory2Game:durationMinutes", {
        minutes: String(le)
      });
      const Me = String(Math.floor(le / 60));
      return le % 60 === 0 ? ee("buildAFactory2Game:durationWholeHours", {
        hours: Me
      }) : ee("buildAFactory2Game:durationHours", {
        hours: Me,
        minutes: String(le % 60)
      })
    }
    var Ma = je(42388),
      aa = je(1515);

    function Ra(ee, Qe) {
      return null !== ee && ee > Qe + 1
    }

    function na(ee) {
      const Qe = 100 * ee;
      return String(Qe <= 0 || Qe >= 1 ? Math.round(Qe) : Math.max(.1, Math.round(10 * Qe) / 10))
    }

    function Ya(ee) {
      let {
        item: Qe,
        amount: je
      } = ee;
      return (0, aa.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, aa.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), je > 1 && (0, aa.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", je]
        })]
      })
    }

    function ra(ee) {
      let {
        label: Qe,
        names: je
      } = ee;
      const [Me, ae] = (0, le.useState)(!1), Re = je.join(" / ");
      return (0, aa.jsxs)(aa.Fragment, {
        children: [(0, aa.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Re,
          "aria-expanded": Me,
          onClick: () => {
            ae(!Me)
          },
          children: Qe
        }), Me && (0, aa.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Re
        })]
      })
    }

    function oa(ee) {
      let {
        tier: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), {
        key: le,
        params: Me
      } = Ae(Qe, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), ae = je(`buildAFactory2Game:${le}`, Me);
      return (0, aa.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, aa.jsx)(iM.e, {
          name: "lock"
        }), ae]
      })
    }
    const Ka = (0, le.createContext)(null);

    function ia() {
      const {
        t: ee
      } = (0, KM.F)(), Qe = (0, le.useContext)(Ka);
      return (0, le.useEffect)((() => null === Qe || void 0 === Qe ? void 0 : Qe()), [Qe]), (0, aa.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ee("buildAFactory2Game:recipeForQuest"),
        "aria-label": ee("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Aa(ee) {
      let {
        title: Qe,
        count: je,
        children: Me,
        startOpen: ae = !0
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), [ne, Ye] = (0, le.useState)((() => ae && !(0, Ma.c)())), [re, oe] = (0, le.useState)(0), Ke = (0, le.useCallback)((() => (oe((ee => ee + 1)), () => {
        oe((ee => ee - 1))
      })), []);
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2Recipes", {
          Open: ne
        }),
        children: [(0, aa.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Ye(!ne)
          },
          "aria-expanded": ne,
          children: [Re("buildAFactory2Game:recipesToggle", {
            title: Qe,
            count: String(je)
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: ne ? "\u25be" : "\u25b8"
          })]
        }), ne && (0, aa.jsxs)(Ka.Provider, {
          value: Ke,
          children: [(0, aa.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Me
          }), re > 0 && (0, aa.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, aa.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Re("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const wa = "buildAFactory2Game:",
      fa = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Na = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Pa = {
        "Uranium Grit": ae,
        "Raw Uranium": ae
      };

    function ma(ee) {
      var Qe;
      return null !== (Qe = Pa[ee]) && void 0 !== Qe ? Qe : Math.max(lQ(ee), Na[ee] ? lQ(Na[ee]) : 1, function(ee) {
        const Qe = Me.findIndex((Qe => Qe.cost.some((Qe => Qe.item === ee))));
        return Qe > ae ? Qe : 1
      }(ee))
    }

    function pa(ee, Qe) {
      return ca(Qe) ? ma(Qe) : function(ee) {
        if (fa.has(ee)) return 1;
        const Qe = Me.findIndex((Qe => Qe.newDeposits.some((Qe => {
          let {
            block: je
          } = Qe;
          return je === ee
        }))));
        return Qe < 0 ? 1 : Qe + 1
      }(ee)
    }

    function ca(ee) {
      return ee in Pa || Ke(ma(ee)) > 0
    }

    function va(ee, Qe) {
      return HQ(ee, {
        coupled: !1,
        taught: null,
        atomic: ne() && Qe >= 11
      }).recipes
    }

    function Sa(ee, Qe) {
      const je = ie(ee, Qe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke(ee) > 0);
      return "open" === je || "locked" === je
    }

    function ha(ee, Qe) {
      return ee.map(((ee, je) => ({
        value: ee,
        idx: je,
        tier: Qe(ee)
      }))).sort(((ee, Qe) => ee.tier - Qe.tier || ee.idx - Qe.idx)).map((ee => {
        let {
          value: Qe
        } = ee;
        return Qe
      }))
    }

    function Ga(ee, Qe, je) {
      const le = ie(ee, Qe);
      if ("hidden" === le || "open" === le) return null;
      if ("teaser" === le) return {
        tag: {
          translationKey: `${wa}${je?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${wa}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Me = Ae(ee, {
          tier: je ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        ae = Ae(ee, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${wa}${Me.key}`,
          params: Me.params
        },
        reason: {
          translationKey: `${wa}${ae.key}`,
          params: ae.params
        }
      }
    }

    function Fa(ee) {
      return !xM(ee)
    }

    function ga(ee) {
      let {
        seconds: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)();
      return (0, aa.jsx)(Aa, {
        title: je("buildAFactory2Game:recipesCuts", {
          seconds: Qe
        }),
        count: 1,
        children: (0, aa.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aa.jsx)(Ya, {
            item: "Maple Sapling",
            amount: 1
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aa.jsx)(Ya, {
            item: "Maple Log",
            amount: 1
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipeName",
            children: je("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function ta(ee) {
      let {
        fertilised: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)();
      return (0, aa.jsxs)(Aa, {
        title: je("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, aa.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, aa.jsx)(Ya, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aa.jsx)(Ya, {
            item: "Wheat",
            amount: 1
          }), (0, aa.jsx)(Ya, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipeName",
            children: je("buildAFactory2Game:recipeField")
          })]
        }), (0, aa.jsxs)("li", {
          className: nM()("Baf2Recipe", {
            InUse: Qe
          }),
          children: [(0, aa.jsx)(Ya, {
            item: "Fertiliser",
            amount: 1
          }), (0, aa.jsx)("span", {
            className: "Baf2RecipeName",
            children: je("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Ba(ee) {
      let {
        tier: Qe,
        seconds: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = function(ee) {
        return ee >= 5 ? AQ : iQ
      }(Qe);
      return (0, aa.jsx)(Aa, {
        title: le("buildAFactory2Game:recipesBringsUp", {
          seconds: je
        }),
        count: Me.length,
        children: Me.map((ee => {
          let {
            item: Qe,
            chance: je
          } = ee;
          return (0, aa.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aa.jsx)(Ya, {
              item: Qe,
              amount: 1
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(le, Qe)
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: le("buildAFactory2Game:recipeChance", {
                percent: na(je)
              })
            })]
          }, Qe)
        }))
      })
    }

    function za(ee) {
      let {
        tier: Qe,
        seconds: je,
        noSeeds: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), ae = yM(), Re = uM(Qe, le ? Fa : void 0), ne = le && uM(Qe).length > Re.length, Ye = XM(Qe);
      return (0, aa.jsxs)(Aa, {
        title: Me("buildAFactory2Game:recipesRecycles", {
          seconds: je
        }),
        count: Re.length,
        children: [Re.map((ee => {
          let {
            find: Qe,
            chance: je
          } = ee;
          return (0, aa.jsxs)("li", {
            className: "Baf2Recipe",
            children: [ae.has(Qe.item) && (0, aa.jsx)(ia, {}), (0, aa.jsx)(Ya, {
              item: Qe.item,
              amount: Qe.amount
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(Me, Qe.item)
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Me("buildAFactory2Game:recipeChance", {
                percent: na(je)
              })
            })]
          }, Qe.item)
        })), ne && (0, aa.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aa.jsx)("span", {
            className: "Baf2RecipeName",
            children: Me("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Ye && (0, aa.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aa.jsx)("span", {
            className: "Baf2RecipeName",
            children: Me("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function La(ee) {
      let {
        tier: Qe,
        seconds: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = Object.entries(bM).filter((ee => {
        let [, {
          item: je
        }] = ee;
        return Sa(ma(je), Qe, ca(je))
      }));
      return (0, aa.jsx)(Aa, {
        title: le("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: je
        }),
        count: Me.length,
        children: Me.map((ee => {
          let [Qe, {
            item: je,
            amount: Me
          }] = ee;
          return (0, aa.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, aa.jsx)(Ya, {
              item: Qe,
              amount: 1
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aa.jsx)(Ya, {
              item: je,
              amount: Me
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(le, je)
            })]
          }, Qe)
        }))
      })
    }

    function Ta(ee) {
      let {
        tier: Qe,
        seconds: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = yM(), ae = ha(Object.entries(VQ).filter((ee => {
        let [je, le] = ee;
        return Sa(pa(je, le), Qe, ca(le))
      })), (ee => {
        let [Qe, je] = ee;
        return pa(Qe, je)
      }));
      return (0, aa.jsx)(Aa, {
        title: le("buildAFactory2Game:recipesDigs", {
          seconds: je
        }),
        count: ae.length,
        children: ae.map((ee => {
          let [je, ae] = ee;
          const Re = pa(je, ae),
            ne = Re > Qe ? Re : null,
            Ye = uQ[je],
            re = null === ne && Me.has(ae);
          return (0, aa.jsxs)("li", {
            className: nM()("Baf2Recipe", {
              Locked: null !== ne,
              Far: Ra(ne, Qe)
            }),
            children: [re && (0, aa.jsx)(ia, {}), (0, aa.jsx)(Ya, {
              item: je,
              amount: 1
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aa.jsx)(Ya, {
              item: ae,
              amount: 1
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(le, ae)
            }), void 0 !== Ye && (0, aa.jsx)("span", {
              className: "Baf2RecipeMore",
              children: le("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Ye)
              })
            }), null !== ne && (0, aa.jsx)(oa, {
              tier: ne
            })]
          }, je)
        }))
      })
    }

    function Ua(ee) {
      var Qe;
      let {
        def: je,
        seconds: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)();
      return (0, aa.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aa.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Qe = je.fuels) && void 0 !== Qe ? Qe : []).map((ee => (0, aa.jsx)(Ya, {
            item: ee,
            amount: 1
          }, ee))), (0, aa.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, aa.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aa.jsx)(iM.e, {
              name: "bolt"
            }), Me("buildAFactory2Game:recipePower", {
              power: MQ(je.powerMade),
              seconds: le
            })]
          })]
        })
      })
    }

    function qa(ee) {
      let {
        def: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)();
      return (0, aa.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aa.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aa.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aa.jsx)(iM.e, {
              name: "bolt"
            }), je("buildAFactory2Game:recipeMixer", {
              cryo: ea((0, aQ.N)(Qe, Qe.cryoMade), "")
            })]
          })
        })
      })
    }

    function Ja(ee) {
      let {
        def: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)();
      return (0, aa.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, aa.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, aa.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, aa.jsx)(iM.e, {
              name: "bolt"
            }), je("buildAFactory2Game:recipeCondenser", {
              power: ea((0, aQ.N)(Qe, Qe.powerPerOp), ""),
              water: ea((0, aQ.N)(Qe, Qe.fluidMade), "")
            })]
          })
        })
      })
    }

    function Wa(ee) {
      let {
        kind: Qe,
        def: je,
        input: le,
        tier: Me,
        noSeeds: ae = !1
      } = ee;
      const Re = String(je.opMs / 1e3);
      return OQ(je) ? (0, aa.jsx)(ga, {
        seconds: Re
      }) : je.field ? (0, aa.jsx)(ta, {
        fertilised: null !== le
      }) : je.table ? (0, aa.jsx)(Ba, {
        tier: Me,
        seconds: Re
      }) : je.recycles ? (0, aa.jsxs)(aa.Fragment, {
        children: [(0, aa.jsx)(za, {
          tier: Me,
          seconds: Re,
          noSeeds: ae
        }), (0, aa.jsx)(La, {
          tier: Me,
          seconds: Re
        })]
      }) : kQ(je) ? (0, aa.jsx)(Ta, {
        tier: Me,
        seconds: Re
      }) : void 0 !== je.fluidMade ? (0, aa.jsx)(Ja, {
        def: je
      }) : void 0 !== je.cryoMade ? (0, aa.jsx)(qa, {
        def: je
      }) : void 0 !== je.powerMade ? (0, aa.jsx)(Ua, {
        def: je,
        seconds: Re
      }) : (0, aa.jsx)(Ca, {
        kind: Qe,
        input: le,
        tier: Me,
        seconds: Re
      })
    }

    function Ca(ee) {
      let {
        kind: Qe,
        input: je,
        tier: le,
        seconds: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), Re = yM(), ne = ha(function(ee) {
        const Qe = new Map;
        for (const Me of ee) {
          var je, le;
          const ee = [Me.output, Me.outputAmount, Me.inputAmount, null === (je = Me.bonus) || void 0 === je ? void 0 : je.item, null === (le = Me.bonus) || void 0 === le ? void 0 : le.chance].join("|"),
            ae = Qe.get(ee);
          ae ? ae.inputs.push(Me.input) : Qe.set(ee, {
            inputs: [Me.input],
            inputAmount: Me.inputAmount,
            output: Me.output,
            outputAmount: Me.outputAmount,
            bonus: Me.bonus
          })
        }
        return [...Qe.values()]
      }(va(Qe, le).filter(ej)), (ee => ma(ee.output))).filter((ee => Sa(ma(ee.output), le, ca(ee.output))));
      return (0, aa.jsx)(Aa, {
        title: ae("buildAFactory2Game:recipesEach", {
          seconds: Me
        }),
        count: ne.length,
        children: ne.map((ee => {
          const Qe = null !== je && ee.inputs.includes(je),
            Me = ee.inputs.length > 3 ? [Qe ? je : ee.inputs[0]] : ee.inputs,
            ne = ma(ee.output) > le ? ma(ee.output) : null,
            Ye = null === ne && Re.has(ee.output);
          return (0, aa.jsxs)("li", {
            className: nM()("Baf2Recipe", {
              InUse: Qe,
              Locked: null !== ne,
              Far: Ra(ne, le)
            }),
            children: [Ye && (0, aa.jsx)(ia, {}), Me.map(((Qe, je) => (0, aa.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [je > 0 && (0, aa.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, aa.jsx)(Ya, {
                item: Qe,
                amount: ee.inputAmount
              })]
            }, Qe))), Me.length < ee.inputs.length && (0, aa.jsx)(ra, {
              label: ae("buildAFactory2Game:recipeMore", {
                count: String(ee.inputs.length - Me.length)
              }),
              names: ee.inputs.filter((ee => !Me.includes(ee))).map((ee => (0, IM.h)(ae, ee)))
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, aa.jsx)(Ya, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(ae, ee.output)
            }), ee.bonus && (0, aa.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [ae("buildAFactory2Game:recipeBonus", {
                percent: na(ee.bonus.chance)
              }), (0, aa.jsx)(Ya, {
                item: ee.bonus.item,
                amount: 1
              })]
            }), null !== ne && (0, aa.jsx)(oa, {
              tier: ne
            })]
          }, `${ee.output}|${ee.inputs[0]}`)
        }))
      })
    }

    function ya(ee) {
      let {
        taught: Qe,
        tier: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = yM(), ae = ha(Object.values(yQ), (ee => ee.tier)).filter((ee => Sa(ee.tier, je)));
      return (0, aa.jsx)(Aa, {
        title: le("buildAFactory2Game:benchCanMake"),
        count: ae.length,
        startOpen: !1,
        children: ae.map((ee => {
          const ae = ee.tier > je,
            Re = !ae && Me.has(ee.output);
          return (0, aa.jsxs)("li", {
            className: nM()("Baf2Recipe", {
              InUse: ee.output === Qe,
              Locked: ae,
              Far: Ra(ae ? ee.tier : null, je)
            }),
            children: [Re && (0, aa.jsx)(ia, {}), (0, aa.jsx)(Ya, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(le, ee.output)
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ee.inputs.map((ee => (0, aa.jsx)(Ya, {
              item: ee.item,
              amount: ee.amount
            }, ee.item))), ae && (0, aa.jsx)(oa, {
              tier: ee.tier
            })]
          }, ee.output)
        }))
      })
    }
    var Ia, Ha, sa, ba, da;
    const ka = hQ.Generator,
      Oa = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Xa = 1e3 * (null !== (Ia = ka.powerMade) && void 0 !== Ia ? Ia : 0) / ka.opMs,
      xa = Math.min(...(null !== (Ha = ka.fuels) && void 0 !== Ha ? Ha : []).map((ee => EQ[ee]))) / 1e3,
      Ea = hQ["Volt Engine"],
      Va = 1e3 * (null !== (sa = Ea.powerMade) && void 0 !== sa ? sa : 0) / Ea.opMs,
      ua = EQ[null !== (ba = null === (da = Ea.fuels) || void 0 === da ? void 0 : da[0]) && void 0 !== ba ? ba : ""] / 1e3;

    function Za(ee) {
      let {
        item: Qe,
        label: je,
        value: le,
        note: Me,
        dim: ae
      } = ee;
      return (0, aa.jsxs)("li", {
        className: nM()("Baf2PowerRow", {
          Dim: ae
        }),
        children: [(0, aa.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, aa.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, aa.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: je
          }), Me && (0, aa.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Me
          })]
        }), (0, aa.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: le
        })]
      })
    }

    function Da(ee, Qe, je, le) {
      var Me;
      const ae = void 0 === le ? hQ[ee] : function(ee, Qe) {
          if (null === Qe) return ee;
          let je = eQ.get(Qe);
          return je || (je = {
            ...ee,
            powerPerOp: De(ee, Qe),
            farmMob: Qe
          }, eQ.set(Qe, je)), je
        }(hQ[ee], le),
        Re = Qe && ae.couplable ? TQ(ae, je) : ae;
      return 1e3 * (null !== (Me = Re.powerPerOp) && void 0 !== Me ? Me : 0) / Re.opMs
    }

    function eR(ee) {
      var Qe, je, le, Me, ae, Re, ne, Ye;
      let {
        message: re
      } = ee;
      const {
        t: oe
      } = (0, KM.F)(), Ke = (ee, Qe) => oe("buildAFactory2Game:powerPerSecond", {
        rate: ea(ee, Qe)
      }), [ie, Ae] = re.baf2PowerGenerators, we = re.baf2PowerGeneratorFuel, fe = re.baf2PowerSunPanels, Ne = null !== (Qe = re.baf2PowerSunShare) && void 0 !== Qe ? Qe : 1, Pe = re.baf2PowerVaults, me = re.baf2PowerUsers, [pe, ce] = null !== (je = re.baf2PowerEngines) && void 0 !== je ? je : [0, 0], ve = null !== (le = re.baf2PowerEngineCells) && void 0 !== le ? le : 0, Se = null !== (Me = re.baf2PowerPads) && void 0 !== Me ? Me : 0, he = null !== (ae = re.baf2PowerCharge) && void 0 !== ae ? ae : 0, [Ge, Fe] = null !== (Re = re.baf2PowerReactors) && void 0 !== Re ? Re : [0, 0], [ge, te] = null !== (ne = re.baf2PowerBatteries) && void 0 !== ne ? ne : [0, 0];
      let Be = oe("buildAFactory2Game:powerEngineCells", {
        amount: String(ve)
      });
      ve > 0 && ce > 0 && (Be = oe("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(ve),
        time: la(oe, ve * ua / ce)
      }));
      let ze = oe("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(we)
      });
      we > 0 && Ae > 0 && (ze = oe("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(we),
        time: la(oe, we * xa / Ae)
      }));
      const Le = ie + pe + fe + Ge;
      return (0, aa.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, aa.jsxs)("section", {
          children: [(0, aa.jsxs)("h3", {
            children: [oe("buildAFactory2Game:powerMaking"), (0, aa.jsx)("span", {
              children: Ke(re.baf2PowerMadePerS, "+")
            })]
          }), (0, aa.jsxs)("ul", {
            children: [0 === Le && (0, aa.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: oe("buildAFactory2Game:powerNoMakers")
            }), ie > 0 && (0, aa.jsx)(Za, {
              item: "Generator",
              label: `${(0,IM.h)(oe,"Generator")} \xd7${ie}`,
              note: `${oe("buildAFactory2Game:powerRunning",{amount:String(Ae)})} \xb7 ${ze}`,
              value: Ke(Ae * Xa, "+"),
              dim: 0 === Ae
            }), pe > 0 && (0, aa.jsx)(Za, {
              item: "Volt Engine",
              label: `${(0,IM.h)(oe,"Volt Engine")} \xd7${pe}`,
              note: `${oe("buildAFactory2Game:powerRunning",{amount:String(ce)})} \xb7 ${Be}`,
              value: Ke(ce * Va, "+"),
              dim: 0 === ce
            }), fe > 0 && (0, aa.jsx)(Za, {
              item: "Solar Panel",
              label: `${(0,IM.h)(oe,"Solar Panel")} \xd7${fe}`,
              note: oe(Ne < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Ke(4 * fe * Ne, "+")
            }), Ge > 0 && (0, aa.jsx)(Za, {
              item: "Reactor Frame",
              label: `${oe("buildAFactory2Game:powerReactors")} \xd7${Ge}`,
              note: oe("buildAFactory2Game:powerRunning", {
                amount: String(Fe)
              }),
              value: Ke(null !== (Ye = re.baf2PowerReactorPerS) && void 0 !== Ye ? Ye : 0, "+"),
              dim: 0 === Fe
            })]
          })]
        }), (0, aa.jsxs)("section", {
          children: [(0, aa.jsxs)("h3", {
            children: [oe("buildAFactory2Game:powerStorage"), (0, aa.jsx)("span", {
              children: MQ(re.baf2PowerCap)
            })]
          }), (Pe > 0 || ge > 0) && (0, aa.jsxs)("ul", {
            children: [Pe > 0 && (0, aa.jsx)(Za, {
              item: "Charge Vault",
              label: `${(0,IM.h)(oe,"Charge Vault")} \xd7${Pe}`,
              value: `+${MQ(8e3*Pe)}`
            }), ge > 0 && (0, aa.jsx)(Za, {
              item: "Battery Cell",
              label: `${oe("buildAFactory2Game:powerBatteries")} \xd7${ge}`,
              value: `+${MQ(te)}`
            })]
          })]
        }), (0, aa.jsxs)("section", {
          children: [(0, aa.jsxs)("h3", {
            children: [oe("buildAFactory2Game:powerUsing"), (0, aa.jsx)("span", {
              children: Ke(re.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, aa.jsxs)("ul", {
            children: [0 === me.length && 0 === Se && 0 === he && (0, aa.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: oe("buildAFactory2Game:powerNoUsers")
            }), me.map((ee => {
              let [Qe, je, le, Me, ae = 1, Re] = ee, ne = je ? oe(Oa[ae - 1], {
                name: (0, IM.h)(oe, Qe)
              }) : (0, IM.h)(oe, Qe);
              return void 0 !== Re && (ne = oe("buildAFactory2Game:powerFarmName", {
                name: ne,
                mob: oe(Ve(Re))
              })), (0, aa.jsx)(Za, {
                item: Qe,
                label: `${ne} \xd7${le}`,
                note: oe("buildAFactory2Game:powerRunning", {
                  amount: String(Me)
                }),
                value: Me > 0 ? Ke(Me * Da(Qe, je, ae, Re), "\u2212") : oe("buildAFactory2Game:powerIdle"),
                dim: 0 === Me
              }, `${Qe}|${je}|${ae}|${Re}`)
            })), Se > 0 && (0, aa.jsx)(Za, {
              item: "Charging Pad",
              label: `${(0,IM.h)(oe,"Charging Pad")} \xd7${Se}`,
              value: oe("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), he > 0 && (0, aa.jsx)(Za, {
              item: "Homestead Core",
              label: oe("buildAFactory2Game:powerCharge"),
              value: Ke(he, "\u2212")
            }), re.baf2PowerStarved > 0 && (0, aa.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, aa.jsx)(iM.e, {
                name: "triangle-exclamation"
              }), oe("buildAFactory2Game:powerStarved", {
                amount: String(re.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var QR = je(6152),
      jR = je(1768),
      lR = je(39934);
    class MR extends lR.d {}

    function aR(ee, Qe) {
      const je = () => {
          const je = ee.get();
          if (!je || !Qe) return je;
          const [le, Me, ae] = je.baf2PowerAt;
          return le === Qe[0] && Me === Qe[1] && ae === Qe[2] ? je : null
        },
        [Me, ae] = (0, le.useState)(je);
      return (0, le.useEffect)((() => (ae(je()), ee.subscribe((() => {
        ae(je())
      })))), [ee, ...null !== Qe && void 0 !== Qe ? Qe : []]), Me
    }

    function RR(ee) {
      return {
        stored: ee.baf2PowerStored,
        cap: ee.baf2PowerCap,
        madePerS: ee.baf2PowerMadePerS,
        usedPerS: ee.baf2PowerUsedPerS
      }
    }

    function nR(ee) {
      let {
        stored: Qe,
        cap: je
      } = ee;
      return (0, aa.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, aa.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Qe/Math.max(1,je))}%`
          }
        })
      })
    }

    function YR(ee) {
      let {
        figures: Qe,
        labelled: je = !1
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = Qe.madePerS - Qe.usedPerS, {
        text: ae,
        draining: Re
      } = function(ee, Qe) {
        let {
          stored: je,
          cap: le,
          madePerS: Me,
          usedPerS: ae
        } = Qe;
        const Re = Me - ae;
        return je >= le ? {
          text: ee("buildAFactory2Game:powerFull"),
          draining: !1
        } : Re > .05 ? {
          text: ee("buildAFactory2Game:powerFullIn", {
            time: la(ee, (le - je) / Re)
          }),
          draining: !1
        } : Re < -.05 ? {
          text: ee("buildAFactory2Game:powerEmptyIn", {
            time: la(ee, je / -Re)
          }),
          draining: !0
        } : {
          text: ee("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(le, Qe);
      return (0, aa.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, aa.jsx)(nR, {
          stored: Qe.stored,
          cap: Qe.cap
        }), (0, aa.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, aa.jsx)("span", {
            children: le(je ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: MQ(Qe.stored),
              cap: MQ(Qe.cap)
            })
          }), (0, aa.jsxs)("span", {
            className: nM()("Baf2PowerNet", {
              Draining: Re
            }),
            children: [le("buildAFactory2Game:powerPerSecond", {
              rate: ea(Math.abs(Me), Me < 0 ? "\u2212" : "+")
            }), " \xb7 ", ae]
          })]
        })]
      })
    }

    function rR(ee) {
      let {
        stored: Qe,
        cap: je,
        rates: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)();
      return le ? (0, aa.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aa.jsx)(YR, {
          figures: {
            stored: Qe,
            cap: je,
            madePerS: le[0],
            usedPerS: le[1]
          },
          labelled: !0
        })
      }) : (0, aa.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, aa.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, aa.jsx)(nR, {
            stored: Qe,
            cap: je
          }), (0, aa.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, aa.jsx)("span", {
              children: Me("buildAFactory2Game:powerStoredLabelled", {
                stored: MQ(Qe),
                cap: MQ(je)
              })
            })
          })]
        })
      })
    }

    function oR(ee) {
      let {
        store: Qe,
        close: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = aR(Qe);
      return (0, aa.jsx)(QR.d, {
        close: je,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2PowerTitle",
                children: le("buildAFactory2Game:powerTitle")
              }), (0, aa.jsx)("p", {
                children: le("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, aa.jsx)(jR.p, {
              onClick: je
            })]
          }), Me && (0, aa.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, aa.jsx)(YR, {
              figures: RR(Me)
            }), (0, aa.jsx)(eR, {
              message: Me
            })]
          })]
        })
      })
    }

    function KR(ee) {
      var Qe;
      let {
        kind: je,
        def: Me,
        Ja: ae,
        power: Re,
        stored: ne,
        cap: Ye
      } = ee;
      const {
        t: re
      } = (0, KM.F)(), oe = aR(Re, ae), [Ke, ie] = (0, le.useState)(!1);
      return (0, aa.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, aa.jsx)(Wa, {
          kind: je,
          def: Me,
          input: null,
          tier: null !== (Qe = null === oe || void 0 === oe ? void 0 : oe.baf2PowerTier) && void 0 !== Qe ? Qe : 1
        }), (0, aa.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: re("buildAFactory2Game:powerTitle")
        }), oe && (0, aa.jsx)(YR, {
          figures: RR(oe)
        }), !oe && (0, aa.jsx)(rR, {
          stored: ne,
          cap: Ye,
          rates: null
        }), oe && (0, aa.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ie(!Ke)
          },
          "aria-expanded": Ke,
          children: re(Ke ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), oe && Ke && (0, aa.jsx)(eR, {
          message: oe
        })]
      })
    }
    class iR {
      constructor(ee) {
        this.sendMessageToServer = ee, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ee, Qe) {
        this.sendMessageToServer(ee, Qe)
      }
      sendIslandEdit(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = je, this.send(ee, Qe), this.islandEdits.count
      }
      syncIslandEdits(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: je
        } = this, le = Qe - je.lastAtMs < pM.e;
        je.count = le ? Math.max(je.count, ee) : ee
      }
    }
    const AR = (0, le.createContext)(null);

    function wR() {
      const ee = (0, le.useContext)(AR);
      if (!ee) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ee
    }

    function fR(ee, Qe) {
      return null !== Qe && void 0 !== Qe ? Qe : 1 === ee
    }

    function NR(ee, Qe) {
      return ee.every((ee => {
        var je;
        let [le, , Me] = ee;
        return !fR(Me, null === (je = Qe.get(le)) || void 0 === je ? void 0 : je.fK)
      }))
    }

    function PR(ee, Qe, je) {
      if (0 === ee.size) return ee;
      const le = new Map(ee);
      for (const [Me, ae] of ee) {
        const ee = Qe.find((ee => {
          let [Qe] = ee;
          return Qe === Me
        }));
        (!ee || ae.fK === (1 === ee[2]) || ae.atMs < je) && le.delete(Me)
      }
      return le
    }

    function mR(ee) {
      var Qe;
      let {
        Ja: je,
        input: Me,
        drops: ae,
        seconds: Re
      } = ee;
      const {
        t: ne
      } = (0, KM.F)(), Ye = wR(), [re, oe] = (0, le.useState)(new Map);
      (0, le.useEffect)((() => {
        ae && oe((ee => PR(ee, ae, Date.now() - pM.e)))
      }), [ae]), (0, le.useEffect)((() => {
        const ee = function(ee, Qe) {
          let je = null;
          for (const {
              atMs: le
            }
            of ee.values()) je = null === je ? le : Math.min(je, le);
          return null === je ? null : je + Qe
        }(re, pM.e);
        if (null === ee || !ae) return;
        const Qe = setTimeout((() => {
          oe((ee => PR(ee, ae, Date.now() - pM.e)))
        }), Math.max(0, ee - Date.now()) + 1);
        return () => {
          clearTimeout(Qe)
        }
      }), [re, ae]);
      const Ke = ue(Me),
        ie = null !== Ke && null !== ae && NR(ae, re),
        Ae = function(ee, Qe, je) {
          return null === ee || null === Qe || NR(Qe, je) ? 0 : Xe[ke[ee]]
        }(Ke, ae, re);
      return (0, aa.jsxs)(Aa, {
        title: ne("buildAFactory2Game:farmDropsTitle", {
          seconds: Re
        }),
        count: null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.length) && void 0 !== Qe ? Qe : 0,
        children: [Ae > 0 && (0, aa.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: ne("buildAFactory2Game:farmDropsPower", {
            power: String(Ae)
          })
        }), (null === Ke || !ae) && (0, aa.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: ne("buildAFactory2Game:farmDropsEmpty")
        }), ie && (0, aa.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: ne("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Ke && (null === ae || void 0 === ae ? void 0 : ae.map((ee => {
          var Qe;
          let [le, Me, ae] = ee;
          const Re = Me < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Ke = fR(ae, null === (Qe = re.get(le)) || void 0 === Qe ? void 0 : Qe.fK);
          return (0, aa.jsxs)("li", {
            className: nM()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Ke
            }),
            children: [(0, aa.jsx)(Ya, {
              item: le,
              amount: 1
            }), (0, aa.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, IM.h)(ne, le)
            }), (0, aa.jsx)("span", {
              className: "Baf2FarmRate",
              children: ne(Re, {
                amount: String(Me)
              })
            }), (0, aa.jsx)("button", {
              type: "button",
              className: nM()("Baf2FarmToggle SmallTextBold", {
                Kept: Ke
              }),
              "aria-pressed": Ke,
              onClick: () => {
                oe(new Map(re).set(le, {
                  fK: !Ke,
                  atMs: Date.now()
                })), Ye.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [je[0], je[1], je[2]],
                  baf2FarmVoidItem: le
                })
              },
              children: ne(Ke ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, le)
        })))]
      })
    }
    var pR;
    const cR = String(null !== (pR = hQ.Synthesizer.waterPerOp) && void 0 !== pR ? pR : 0);

    function vR(ee) {
      let {
        Ja: Qe,
        taught: je
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), ae = wR(), [Re, ne] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        null !== Re && je === Re && ne(null)
      }), [Re, je]);
      const Ye = null !== Re && void 0 !== Re ? Re : je;
      let re = Me("buildAFactory2Game:synthPick");
      return null !== Ye && (re = Me("buildAFactory2Game:synthGrows", {
        name: (0, IM.h)(Me, Ye),
        input: (0, IM.h)(Me, wQ),
        water: cR
      })), (0, aa.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, aa.jsx)("div", {
          className: nM()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Ye
          }),
          children: re
        }), (0, aa.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: fQ.map(((ee, je) => {
            const le = (0, IM.h)(Me, ee),
              Re = ee === Ye;
            return (0, aa.jsx)("li", {
              children: (0, aa.jsx)("button", {
                type: "button",
                className: nM()("Baf2SynthTile", {
                  Selected: Re
                }),
                title: le,
                "aria-label": le,
                "aria-pressed": Re,
                onClick: () => {
                  Re || (ne(ee), ae.send("baf2Synth", {
                    baf2SynthAt: [Qe[0], Qe[1], Qe[2]],
                    baf2SynthChoice: je
                  }))
                },
                children: (0, aa.jsx)(AM.c, {
                  itemName: ee,
                  amount: 0
                })
              })
            }, ee)
          }))
        })]
      })
    }
    const SR = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function hR(ee) {
      let {
        kind: Qe,
        tier: je,
        coupled: le,
        level: Me,
        slot: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), Ye = lQ(FQ);
      if (!le && null !== je && je < Ye) return (0, aa.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, aa.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, aa.jsx)(iM.e, {
            name: "lock"
          })
        }), (0, aa.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Re("buildAFactory2Game:upgradeLocked")
        }), (0, aa.jsx)("span", {
          className: "Baf2TierTag",
          children: Re("buildAFactory2Game:tierTag", {
            tier: String(Ye)
          })
        })]
      });
      const re = function(ee, Qe) {
          if (ne() && "Crusher" !== ee && null !== Qe) {
            if (GR(tQ, Qe)) return {
              item: tQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (GR(gQ, Qe)) return {
              item: gQ,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: FQ,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Qe, je),
        oe = Re(le ? SR[Me - 1] : re.emptyKey),
        Ke = null !== je ? function(ee, Qe, je, le) {
          if (!ne() || !je || "Crusher" === ee || Qe < 10) return null;
          const Me = lQ(tQ);
          if (le < 3 && Me > 1 && (2 === le || Qe >= Me)) return {
            tier: Me,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const ae = lQ(gQ);
          if (1 === le && ae > 1) return {
            tier: ae,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Qe, je, le, Me) : null;
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2UpgradeSocket", {
          Fitted: le
        }),
        children: [(0, aa.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [le && ae, !le && (0, aa.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, aa.jsx)(AM.c, {
              itemName: re.item,
              amount: 0
            })
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, aa.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Re("buildAFactory2Game:upgradeTitle")
          }), (0, aa.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: oe
          }), le && Me >= 2 && "Crusher" === Qe && (0, aa.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Re("buildAFactory2Game:couplerCrusherHint")
          }), Ke && null !== je && je < Ke.tier && (0, aa.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, aa.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, aa.jsx)(iM.e, {
                name: "lock"
              })
            }), Re(Ke.lockedKey), (0, aa.jsx)("span", {
              className: "Baf2TierTag",
              children: Re("buildAFactory2Game:tierTag", {
                tier: String(Ke.tier)
              })
            })]
          }), Ke && null !== je && je >= Ke.tier && (0, aa.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Re(Ke.nextKey)
          })]
        })]
      })
    }

    function GR(ee, Qe) {
      const je = lQ(ee);
      return je > 1 && Qe >= je
    }
    var FR = je(40840);
    const gR = (0, aQ.N)(hQ.Condenser, hQ.Condenser.fluidMade),
      tR = .05;
    class BR extends lR.d {}

    function zR(ee) {
      return ea(ee, "")
    }

    function LR(ee, Qe, je) {
      return ee(Qe ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: je
      })
    }

    function TR(ee, Qe, je, le) {
      return je <= tR && le <= tR ? null : le <= tR || je <= tR ? LR(ee, Qe, le <= tR ? ea(je, "+") : ea(le, "\u2212")) : ee(Qe ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: zR(je),
        used: zR(le)
      })
    }

    function UR(ee, Qe) {
      return Math.min(100, 100 * ee / Math.max(1, Qe))
    }

    function qR(ee) {
      let {
        stored: Qe,
        cap: je,
        netPerS: le,
        rates: Me,
        cryo: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), ne = function(ee, Qe, je, le) {
        return je <= 0 ? ee("buildAFactory2Game:waterNoStorage") : Qe >= je ? ee("buildAFactory2Game:powerFull") : le > tR ? ee("buildAFactory2Game:powerFullIn", {
          time: la(ee, (je - Qe) / le)
        }) : le < -.05 ? Qe <= 0 ? ee("buildAFactory2Game:waterEmpty") : ee("buildAFactory2Game:powerEmptyIn", {
          time: la(ee, Qe / -le)
        }) : ee("buildAFactory2Game:powerSteady")
      }(Re, Qe, je, le), Ye = je > 0 && Qe < je && Math.abs(le) <= tR, re = Re(ae ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), oe = null !== Me ? `${Me} \xb7 ${ne}` : Ye ? re : `${re} \xb7 ${ne}`;
      return (0, aa.jsxs)(aa.Fragment, {
        children: [(0, aa.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, aa.jsx)("div", {
            style: {
              width: `${UR(Qe,je)}%`
            }
          })
        }), (0, aa.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, aa.jsx)("span", {
            children: je > 0 && Re("buildAFactory2Game:powerStored", {
              stored: (0, aQ.Y)(Qe),
              cap: (0, aQ.Y)(je)
            })
          }), (0, aa.jsx)("span", {
            className: nM()("Baf2WaterNet", {
              Draining: le < -.05
            }),
            children: oe
          })]
        })]
      })
    }

    function JR(ee) {
      let {
        water: Qe,
        at: je,
        side: le = null
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), ae = wR(), [Re, ne, Ye] = Qe;
      return (0, aa.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, aa.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Me(null === le ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${le}`)
          }), (0, aa.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              ae.send(aQ.G, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [je[0], je[1], je[2]],
                baf2WaterOpenCryo: "cryoOut" === le
              })
            },
            children: Me("buildAFactory2Game:waterDetails")
          })]
        }), (0, aa.jsx)(qR, {
          stored: Re,
          cap: ne,
          netPerS: Ye,
          rates: LR(Me, "cryoOut" === le, ea(Math.abs(Ye), Ye < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === le
        })]
      })
    }

    function WR(ee, Qe) {
      var je, le, Me;
      const ae = !0 === Qe.baf2WaterCryo,
        Re = null !== (je = null === (le = Qe.baf2WaterMakers.find((ee => ee[0] === (ae ? aQ.e : "Condenser")))) || void 0 === le ? void 0 : le[1]) && void 0 !== je ? je : 0,
        ne = [],
        Ye = (Qe, je, le) => {
          Qe > 0 && ne.push(ee(1 === Qe ? je : le, {
            count: String(Qe)
          }))
        };
      return ae ? Ye(Re, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Ye(Re, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Ye(null !== (Me = Qe.baf2WaterPipes) && void 0 !== Me ? Me : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Ye(Qe.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), ne.join(" \xb7 ")
    }

    function CR(ee, Qe) {
      if (!0 === Qe.baf2WaterCryo) return function(ee, Qe) {
        const je = hQ[aQ.e];
        switch (Qe.baf2WaterThis) {
          case "pipe":
            return {
              text: ee("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ee("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var le;
            const [Me, ae] = null !== (le = Qe.baf2WaterThisRates) && void 0 !== le ? le : [(0, aQ.N)(je, je.cryoMade), (0, aQ.N)(je, je.powerPerOp)];
            return !0 === Qe.baf2WaterDriven ? {
              text: ee("buildAFactory2Game:cryoThisMixerDriven", {
                rate: zR(Me)
              }),
              bad: !1
            } : {
              text: ee("buildAFactory2Game:cryoThisMixer", {
                rate: zR(Me),
                power: zR(ae)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ee("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ee, Qe);
      const je = !0 === Qe.baf2WaterDriven,
        le = hQ.Condenser;
      switch (Qe.baf2WaterThis) {
        case "pipe":
          return {
            text: ee("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ee("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ee("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ee("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ee("buildAFactory2Game:waterThisTank", {
              tank: (0, aQ.Y)(aQ.x),
              cap: (0, aQ.Y)(Qe.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Me;
          const [ae, Re] = null !== (Me = Qe.baf2WaterThisRates) && void 0 !== Me ? Me : [gR, (0, aQ.N)(le, le.powerPerOp)];
          return je ? {
            text: ee("buildAFactory2Game:waterThisCondenserDriven", {
              rate: zR(ae)
            }),
            bad: !1
          } : {
            text: ee("buildAFactory2Game:waterThisCondenser", {
              rate: zR(ae),
              power: zR(Re)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ee("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function yR(ee, Qe) {
      const je = Qe.baf2WaterMakers.some((ee => !0 === ee[5]));
      if (!0 === Qe.baf2WaterCryo) {
        const le = Qe.baf2WaterUsedPerS - Qe.baf2WaterMadePerS,
          Me = je || le <= tR ? 0 : (0, aQ.K)(le);
        return 0 === Me ? null : Me > 1 ? ee("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Me)
        }) : ee("buildAFactory2Game:cryoNextOne")
      }
      const le = je ? null : function(ee, Qe) {
        const je = Qe - ee;
        return je <= tR ? null : Math.ceil(je / gR)
      }(Qe.baf2WaterMadePerS, Qe.baf2WaterUsedPerS);
      return null === le ? null : le > 1 ? ee("buildAFactory2Game:waterNextCondensers", {
        condensers: String(le)
      }) : ee("buildAFactory2Game:waterNextOne")
    }

    function IR(ee) {
      let {
        item: Qe,
        label: je,
        note: le,
        value: Me,
        dim: ae,
        bad: Re
      } = ee;
      return (0, aa.jsxs)("li", {
        className: nM()("Baf2WaterRow", {
          Dim: ae,
          Bad: Re
        }),
        children: [(0, aa.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, aa.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, aa.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: je
          }), le && (0, aa.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: le
          })]
        }), (0, aa.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Me
        })]
      })
    }

    function HR(ee) {
      return FR.m[ee] ? ee : "Reactor Port"
    }

    function sR(ee) {
      let {
        message: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), le = !0 === Qe.baf2WaterCryo, Me = (ee, Qe) => LR(je, le, ea(ee, Qe));
      return (0, aa.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, aa.jsxs)("section", {
          children: [(0, aa.jsxs)("h3", {
            children: [je("buildAFactory2Game:waterMakes"), (0, aa.jsx)("span", {
              children: Me(Qe.baf2WaterMadePerS, "+")
            })]
          }), (0, aa.jsxs)("ul", {
            children: [0 === Qe.baf2WaterMakers.length && (0, aa.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: je(le ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Qe.baf2WaterMakers.map((ee => {
              let [Qe, le, ae, Re, ne, Ye] = ee;
              const re = je("buildAFactory2Game:powerRunning", {
                amount: String(ae)
              });
              let oe = ne > 0 ? je("buildAFactory2Game:waterMakerPower", {
                running: re,
                power: zR(ne)
              }) : re;
              return Ye && (oe = je(0 === ae && Re <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, aa.jsx)(IR, {
                item: Qe,
                label: `${(0,IM.h)(je,Qe)} \xd7${le}`,
                note: oe,
                value: ae > 0 || Ye && Re > 0 ? Me(Re, "+") : je("buildAFactory2Game:powerIdle"),
                dim: 0 === ae && !Ye,
                bad: Ye
              }, Qe)
            }))]
          })]
        }), (0, aa.jsxs)("section", {
          children: [(0, aa.jsxs)("h3", {
            children: [je("buildAFactory2Game:waterUses"), (0, aa.jsx)("span", {
              children: Me(Qe.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, aa.jsxs)("ul", {
            children: [0 === Qe.baf2WaterUsers.length && (0, aa.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: je(le ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Qe.baf2WaterUsers.map((ee => {
              let [Qe, le, ae, Re] = ee;
              const ne = FR.m[Qe] ? (0, IM.h)(je, Qe) : Qe;
              return (0, aa.jsx)(IR, {
                item: HR(Qe),
                label: le > 1 ? `${ne} \xd7${le}` : ne,
                note: Re ? je("buildAFactory2Game:waterPortFirst") : void 0,
                value: ae > 0 ? Me(ae, "\u2212") : je("buildAFactory2Game:powerIdle"),
                dim: 0 === ae
              }, Qe)
            }))]
          })]
        })]
      })
    }

    function bR(ee) {
      var Qe, je, le, Me, ae;
      let {
        store: Re,
        close: ne
      } = ee;
      const {
        t: Ye
      } = (0, KM.F)(), re = (0, lR.h)(Re), oe = null !== (Qe = null === re || void 0 === re ? void 0 : re.baf2WaterStored) && void 0 !== Qe ? Qe : 0, Ke = null !== (je = null === re || void 0 === re ? void 0 : re.baf2WaterCap) && void 0 !== je ? je : 0, ie = null !== (le = null === re || void 0 === re ? void 0 : re.baf2WaterMadePerS) && void 0 !== le ? le : 0, Ae = null !== (Me = null === re || void 0 === re ? void 0 : re.baf2WaterUsedPerS) && void 0 !== Me ? Me : 0, we = null !== (ae = null === re || void 0 === re ? void 0 : re.baf2WaterNetPerS) && void 0 !== ae ? ae : ie - Ae, fe = re && CR(Ye, re), Ne = re && yR(Ye, re), Pe = !0 === (null === re || void 0 === re ? void 0 : re.baf2WaterCryo);
      return (0, aa.jsx)(QR.d, {
        close: ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== re && Ke <= 0 ? (0, aa.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, aa.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, aa.jsx)(AM.c, {
                  itemName: Pe ? Mj.i : aQ.p,
                  amount: 0
                })
              }), (0, aa.jsxs)("div", {
                children: [(0, aa.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Ye(Pe ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), re && (0, aa.jsx)("p", {
                  children: WR(Ye, re)
                })]
              })]
            }), (0, aa.jsx)(jR.p, {
              onClick: ne
            })]
          }), re && fe && (0, aa.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, aa.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, aa.jsx)(qR, {
                stored: oe,
                cap: Ke,
                netPerS: we,
                cryo: Pe,
                rates: TR(Ye, Pe, ie, Ae)
              })
            }), (0, aa.jsx)("div", {
              className: nM()("Baf2WaterThis", {
                Bad: fe.bad
              }),
              children: fe.text
            }), re.baf2WaterDriven && (0, aa.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, aa.jsx)(iM.e, {
                name: "bolt"
              }), Ye(Pe ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Ne && (0, aa.jsx)("p", {
              className: "Baf2WaterNext",
              children: Ne
            }), (0, aa.jsx)(sR, {
              message: re
            })]
          })]
        })
      })
    }

    function dR(ee) {
      let {
        requests: Qe,
        children: je
      } = ee;
      return (0, aa.jsx)(AR.Provider, {
        value: Qe,
        children: (0, aa.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ee => {
            ee.repeat && "Enter" === ee.key && (ee.preventDefault(), ee.stopPropagation())
          },
          children: je
        })
      })
    }
    class kR {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ee, Qe) {
        const je = this.get(ee);
        je && null === Qe.opLeftMs && null === Qe.fuelLeftMs && Qe.status === je.status ? Qe = {
          ...Qe,
          opLeftMs: je.opLeftMs,
          fuelLeftMs: je.fuelLeftMs,
          burning: je.burning
        } : this.updates++, this.pos = ee, this.view = Qe;
        for (const le of this.listeners) le()
      }
      get(ee) {
        return null !== this.pos && this.pos[0] === ee[0] && this.pos[1] === ee[1] && this.pos[2] === ee[2] ? this.view : null
      }
      forget(ee) {
        null !== this.get(ee) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function OR(ee, Qe, je, le) {
      return "noFuel" === Qe && le && !xQ(hQ[ee]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Qe && !0 === (null === je || void 0 === je ? void 0 : je.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Qe && !0 === (null === je || void 0 === je ? void 0 : je.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Qe && !0 === (null === je || void 0 === je ? void 0 : je.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Qe && !0 === (null === je || void 0 === je ? void 0 : je.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : XR(Qe, je) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ee, Qe) {
        const je = hQ[ee];
        if ("noFuel" === Qe && void 0 !== je.fuels) return xQ(je) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (je.mobFarm && ("noInput" === Qe || "badInput" === Qe)) return `buildAFactory2Game:machineStatus_${Qe}MobFarm`;
        if ("outputFull" === Qe && (void 0 !== je.table || je.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Qe && WQ(je)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== je.cryoMade && ("noInput" === Qe || "noOutlet" === Qe || "fluidFull" === Qe)) return `buildAFactory2Game:machineStatus_${Qe}Mixer`;
        return `buildAFactory2Game:machineStatus_${Qe}`
      }(ee, Qe)
    }

    function XR(ee, Qe) {
      return "noInput" === ee && null !== Qe && void 0 !== Qe && Qe.input && Qe.inputShort ? {
        input: Qe.input,
        short: Qe.inputShort
      } : null
    }

    function xR(ee) {
      return YM(ee) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ee.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function ER(ee) {
      const Qe = (0, be.Ne)(ee);
      return `Baf2Pane Baf2Pane${Qe.charAt(0).toUpperCase()}${Qe.slice(1)}`
    }

    function VR(ee, Qe) {
      const [je, Me] = (0, le.useState)((() => ee.get(Qe)));
      return (0, le.useEffect)((() => {
        Me(ee.get(Qe));
        const je = ee.subscribe((() => {
          Me(ee.get(Qe))
        }));
        return () => {
          je(), ee.forget(Qe)
        }
      }), [ee, ...Qe]), je
    }

    function uR(ee, Qe, je, le) {
      const Me = hQ[ee],
        ae = Qe && Me.couplable ? TQ(Me, je) : Me,
        Re = null !== le && kQ(ae) ? function(ee, Qe) {
          var je;
          return null !== (je = null !== Qe && kQ(ee) ? uQ[Qe] : void 0) && void 0 !== je ? je : ee.opMs
        }(ae, ZQ(le)) : ae.opMs;
      return Re === ae.opMs ? ae : {
        ...ae,
        opMs: Re
      }
    }

    function ZR(ee) {
      let {
        running: Qe,
        opMs: je,
        opLeftMs: le,
        updateCount: Me
      } = ee;
      return (0, aa.jsx)("div", {
        className: nM()("Baf2MachineProgress", {
          Running: Qe
        }),
        children: (0, aa.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: je / 1e3 + "s",
            animationDelay: null === le ? void 0 : (le - je) / 1e3 + "s"
          }
        }, Me)
      })
    }

    function DR(ee) {
      let {
        running: Qe,
        leftMs: je,
        periodMs: le,
        updateCount: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), Re = Math.min(Math.max(null !== je && void 0 !== je ? je : 0, 0), le), ne = Qe && Re > 0, Ye = ae("buildAFactory2Game:machineBarFuel");
      return (0, aa.jsx)("div", {
        className: nM()("Baf2FuelBurn", {
          Draining: ne
        }),
        role: "img",
        title: Ye,
        "aria-label": Ye,
        children: (0, aa.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: ne ? {
            animationDuration: le / 1e3 + "s",
            animationDelay: (Re - le) / 1e3 + "s"
          } : {
            transform: `scaleY(${Re/le})`
          }
        }, Me)
      })
    }

    function en(ee, Qe, je) {
      let [le, Me] = je;
      const ae = 1 !== le ? oM(Qe) : null;
      return {
        amount: le,
        have: Me,
        item: ee(ae || (0, IM.d)(Qe))
      }
    }

    function Qn(ee) {
      return kQ(ee) ? "buildAFactory2Game:machineBarMining" : OQ(ee) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ee.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function jn(ee) {
      var Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie, Ae, we, fe, Ne, Pe, me, pe;
      let {
        kind: ce,
        Ja: ve,
        store: Se,
        power: he,
        renderSlot: Ge
      } = ee;
      const {
        t: Fe
      } = (0, KM.F)(), ge = VR(Se, ve), te = hQ[ce], Be = null !== (Qe = null === ge || void 0 === ge ? void 0 : ge.coupled) && void 0 !== Qe && Qe, ze = null !== (je = null === ge || void 0 === ge ? void 0 : ge.couplerLevel) && void 0 !== je ? je : 1, Le = uR(ce, Be, ze, null !== (le = null === ge || void 0 === ge || null === (Me = ge.dug) || void 0 === Me ? void 0 : Me.item) && void 0 !== le ? le : null), Te = null !== (ae = null === ge || void 0 === ge ? void 0 : ge.status) && void 0 !== ae ? ae : null, Ue = null !== (Re = null === ge || void 0 === ge ? void 0 : ge.power) && void 0 !== Re ? Re : null, qe = null !== (ne = null === ge || void 0 === ge ? void 0 : ge.opLeftMs) && void 0 !== ne ? ne : null, Je = null !== (Ye = null === ge || void 0 === ge ? void 0 : ge.dug) && void 0 !== Ye ? Ye : null, We = null !== Je && kQ(te) ? uQ[null !== (re = ZQ(Je.item)) && void 0 !== re ? re : ""] : void 0, Ce = void 0 === We ? null : 6e4 / We, ye = null !== (oe = null === ge || void 0 === ge ? void 0 : ge.powerCap) && void 0 !== oe ? oe : 4e3, Ie = null !== (Ke = null === ge || void 0 === ge ? void 0 : ge.tier) && void 0 !== Ke ? Ke : null, He = void 0 !== Le.powerMade, se = null !== te.fuelSlot ? Ge(te.fuelSlot) : null, be = LQ(te), de = !Be && !0 === (null === ge || void 0 === ge ? void 0 : ge.fuelFed), ke = !Be && !0 === (null === ge || void 0 === ge ? void 0 : ge.fuelFeeds), Oe = null !== te.fuelSlot && !Be, Xe = null !== (ie = null === ge || void 0 === ge ? void 0 : ge.fuelLeftMs) && void 0 !== ie ? ie : null, xe = function(ee, Qe, je) {
        var le;
        const Me = null === Qe ? void 0 : EQ[Qe];
        return Math.max(null !== (le = null !== Me && void 0 !== Me ? Me : je) && void 0 !== le ? le : 0, ee.opMs)
      }(Le, null !== (Ae = null === ge || void 0 === ge ? void 0 : ge.burning) && void 0 !== Ae ? Ae : null, Xe), Ee = null !== (we = null === ge || void 0 === ge ? void 0 : ge.fuelKeep) && void 0 !== we ? we : null, Ve = null === Te ? null : OR(ce, Te, ge, de), ue = null === Te ? null : XR(Te, ge);
      return (0, aa.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aa.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Fe((0, IM.d)(ce))
          }), Je && (0, aa.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Fe("Tree Cutter" === ce ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, aa.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aa.jsx)(AM.c, {
                itemName: Je.item,
                amount: 0
              })
            }), (0, aa.jsx)(wM.e, {
              text: Je.name
            })]
          }), null !== Ce && (0, aa.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Fe("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Ce)
            })
          }), (null === ge || void 0 === ge ? void 0 : ge.field) && (0, aa.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, aa.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, aa.jsx)(AM.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), Fe("buildAFactory2Game:machineField", {
              planted: String(ge.field[0]),
              ripe: String(ge.field[1])
            })]
          }), (0, aa.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aa.jsxs)("div", {
              className: nM()("Baf2MachineColumn", {
                Baf2Burns: Oe
              }),
              children: [null !== Le.inputSlot && (0, aa.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, aa.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fe(xR(Le))
                }), Ge(Le.inputSlot)]
              }), null !== te.fuelSlot && !Be && (0, aa.jsxs)("div", {
                className: nM()("Baf2MachineSlot", {
                  Baf2FuelFed: de
                }),
                children: [(0, aa.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [de && (0, aa.jsx)(iM.e, {
                    name: "fire"
                  }), Fe("buildAFactory2Game:machineFuel")]
                }), (0, aa.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, aa.jsx)(DR, {
                    running: "running" === Te,
                    leftMs: Xe,
                    periodMs: xe,
                    updateCount: Se.updateCount
                  }), se]
                })]
              }), null !== te.fuelSlot && Be && (0, aa.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, aa.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Fe("buildAFactory2Game:machineFuel")
                }), (0, aa.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Fe("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Fe("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, aa.jsx)(iM.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, aa.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, aa.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fe(Qn(Le))
              }), (0, aa.jsx)(ZR, {
                running: "running" === Te,
                opMs: Le.opMs,
                opLeftMs: qe,
                updateCount: Se.updateCount
              })]
            }), Le.outputSlots.length > 0 && (0, aa.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aa.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Fe("buildAFactory2Game:machineOutput")
              }), (0, aa.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Le.outputSlots.map((ee => (0, aa.jsx)("div", {
                  children: Ge(ee)
                }, ee)))
              })]
            }), null !== Ue && He && (0, aa.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, aa.jsx)("div", {
                style: {
                  height: 100 * Ue / ye + "%"
                }
              })
            })]
          }), Oe && null !== Ee && (0, aa.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aa.jsx)(iM.e, {
              name: "arrows-rotate"
            }), Fe(OQ(Le) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Ee)
            })]
          }), (de || ke) && (0, aa.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, aa.jsx)(iM.e, {
              name: "fire"
            }), Fe(de ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), te.couplable && (0, aa.jsx)(hR, {
            kind: ce,
            tier: Ie,
            coupled: Be,
            level: ze,
            slot: be === te.fuelSlot ? se : null !== be ? Ge(be) : null
          }), null !== Ue && !He && !0 === (null === ge || void 0 === ge ? void 0 : ge.reactorPowered) && (0, aa.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Fe("buildAFactory2Game:machineReactorPowered")
          }), null !== Ue && !He && !0 !== (null === ge || void 0 === ge ? void 0 : ge.reactorPowered) && (0, aa.jsx)(rR, {
            stored: Ue,
            cap: ye,
            rates: null !== (fe = null === ge || void 0 === ge ? void 0 : ge.powerRates) && void 0 !== fe ? fe : null
          }), (null === ge || void 0 === ge ? void 0 : ge.water) && (0, aa.jsx)(JR, {
            water: ge.water,
            at: ve,
            side: ge.cryo ? "waterIn" : null
          }), (null === ge || void 0 === ge ? void 0 : ge.cryo) && (0, aa.jsx)(JR, {
            water: ge.cryo,
            at: ve,
            side: "cryoOut"
          }), null !== ge && void 0 !== ge && ge.inertCoupler ? (0, aa.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Fe("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, IM.h)(Fe, ge.inertCoupler)
            })
          }) : null !== Ve && (0, aa.jsx)("div", {
            className: nM()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Te
            }),
            children: Fe(Ve, ue ? en(Fe, ue.input, ue.short) : void 0)
          })]
        }), (0, aa.jsxs)("div", {
          className: nM()("Baf2MachineSide", {
            Baf2SynthSide: WQ(te)
          }),
          children: [WQ(te) && (0, aa.jsx)(vR, {
            Ja: ve,
            taught: null !== (Ne = null === ge || void 0 === ge ? void 0 : ge.taught) && void 0 !== Ne ? Ne : null
          }, ve.join(",")), He && (0, aa.jsx)(KR, {
            kind: ce,
            def: Le,
            Ja: ve,
            power: he,
            stored: null !== Ue && void 0 !== Ue ? Ue : 0,
            cap: ye
          }), Ze(te) && (0, aa.jsx)(mR, {
            Ja: ve,
            input: null !== (Pe = null === ge || void 0 === ge ? void 0 : ge.input) && void 0 !== Pe ? Pe : null,
            drops: null !== (me = null === ge || void 0 === ge ? void 0 : ge.farm) && void 0 !== me ? me : null,
            seconds: String(Le.opMs / 1e3)
          }), !He && !Ze(te) && !WQ(te) && (0, aa.jsx)(Wa, {
            kind: ce,
            def: Le,
            input: null !== (pe = null === ge || void 0 === ge ? void 0 : ge.input) && void 0 !== pe ? pe : null,
            tier: null !== Ie && void 0 !== Ie ? Ie : 1,
            noSeeds: !0 === (null === ge || void 0 === ge ? void 0 : ge.noSeeds)
          })]
        })]
      })
    }

    function Mn(ee, Qe, je, le) {
      var Me;
      const ae = hQ[ee],
        Re = [ae.inputSlot, ae.fuelSlot, ...null !== (Me = ae.inputSlots) && void 0 !== Me ? Me : []].filter((ee => null !== ee));
      return {
        render: Me => {
          let {
            Ja: ae,
            renderSlot: Re
          } = Me;
          return (0, aa.jsx)(dR, {
            requests: le,
            children: (0, aa.jsx)(jn, {
              kind: ee,
              Ja: ae,
              store: Qe,
              power: je,
              renderSlot: Re
            })
          })
        },
        quickMoveRange: Re.length > 0 ? [Math.min(...Re), Math.max(...Re) + 1] : [0, 0],
        className: ER(ee)
      }
    }
    const an = "Assembler";

    function Rn(ee) {
      var Qe, je, le, Me, ae, Re, ne, Ye, re;
      let {
        Ja: oe,
        store: Ke,
        renderSlot: ie
      } = ee;
      const {
        t: Ae
      } = (0, KM.F)(), we = VR(Ke, oe), fe = null !== (Qe = null === we || void 0 === we ? void 0 : we.tier) && void 0 !== Qe ? Qe : 1, Ne = null !== (je = null === we || void 0 === we ? void 0 : we.taught) && void 0 !== je ? je : null, Pe = HQ(an, {
        coupled: !1,
        taught: Ne
      }), me = null !== (le = Pe.bench) && void 0 !== le ? le : null, pe = null !== (Me = null === we || void 0 === we ? void 0 : we.status) && void 0 !== Me ? Me : null, ce = null !== (ae = null === we || void 0 === we ? void 0 : we.power) && void 0 !== ae ? ae : null, ve = null !== (Re = null === we || void 0 === we ? void 0 : we.powerCap) && void 0 !== Re ? Re : 4e3;
      return (0, aa.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, aa.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ae((0, IM.d)(an))
          }), me && (0, aa.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Ae("buildAFactory2Game:benchMakes"), (0, aa.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, aa.jsx)(AM.c, {
                itemName: me.output,
                amount: 0
              })
            }), (null === we || void 0 === we ? void 0 : we.taughtName) && (0, aa.jsx)(wM.e, {
              text: we.taughtName
            }), me.outputAmount > 1 && (0, aa.jsxs)("span", {
              children: ["\xd7", me.outputAmount]
            })]
          }), !me && (0, aa.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Ae("buildAFactory2Game:benchTeachHint")
          }), (0, aa.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, aa.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (ne = Pe.inputSlots) && void 0 !== ne ? ne : []).map(((ee, Qe) => {
                const je = null === me || void 0 === me ? void 0 : me.inputs[Qe];
                return (0, aa.jsxs)("div", {
                  className: nM()("Baf2BenchInput", {
                    Spare: !je
                  }),
                  children: [(0, aa.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ie(ee), je && (0, aa.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, aa.jsx)(AM.c, {
                        itemName: je.item,
                        amount: 0
                      })
                    })]
                  }), (0, aa.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: je ? `\xd7${je.amount}` : "\xa0"
                  })]
                }, ee)
              }))
            }), (0, aa.jsx)(ZR, {
              running: "running" === pe,
              opMs: Pe.opMs,
              opLeftMs: null !== (Ye = null === we || void 0 === we ? void 0 : we.opLeftMs) && void 0 !== Ye ? Ye : null,
              updateCount: Ke.updateCount
            }), (0, aa.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, aa.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ae("buildAFactory2Game:machineOutput")
              }), (0, aa.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Pe.outputSlots.map((ee => (0, aa.jsx)("div", {
                  children: ie(ee)
                }, ee)))
              })]
            })]
          }), null !== ce && (0, aa.jsx)(rR, {
            stored: ce,
            cap: ve,
            rates: null !== (re = null === we || void 0 === we ? void 0 : we.powerRates) && void 0 !== re ? re : null
          }), null !== pe && (0, aa.jsx)("div", {
            className: nM()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== pe
            }),
            children: Ae(OR(an, pe, we, !1))
          }), me && me.inputs.length > 1 && (0, aa.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Ae("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, aa.jsx)(ya, {
            taught: Ne,
            tier: fe
          }), me && (0, aa.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Ae("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function nn(ee) {
      var Qe;
      const je = null !== (Qe = hQ[an].inputSlots) && void 0 !== Qe ? Qe : [];
      return {
        render: Qe => {
          let {
            Ja: je,
            renderSlot: le
          } = Qe;
          return (0, aa.jsx)(Rn, {
            Ja: je,
            store: ee,
            renderSlot: le
          })
        },
        quickMoveRange: [Math.min(...je), Math.max(...je) + 1],
        className: ER(an)
      }
    }
    var Yn = je(117),
      rn = je(1333),
      Kn = je(3600);
    const An = 600,
      wn = .5,
      fn = 4,
      Nn = 1200,
      Pn = 140,
      mn = 100,
      pn = 32,
      cn = 16,
      vn = 100.5,
      Sn = 90,
      hn = 1.5,
      Gn = 50;

    function Fn(ee) {
      switch (cj(ee)) {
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
    const gn = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function tn(ee) {
      const Qe = Math.ceil(60 * ee / mn);
      return {
        fuel: Math.max(pn, Qe),
        waste: Math.max(cn, Qe)
      }
    }

    function Bn(ee, Qe, je) {
      const [le, Me, ae] = [ee - 2, Qe - 2, je - 2];
      return 2 * (le * Me + Me * ae + ae * le) * Pn
    }

    function zn(ee, Qe, je) {
      return Math.max(0, ee - 2) * Math.max(0, Qe - 2) * Math.max(0, je - 2)
    }

    function Ln(ee, Qe) {
      const [je, le, Me] = ee, ae = je * le * Me, Re = new Float32Array(ae);
      let ne = 0,
        Ye = 0,
        re = 0,
        oe = 0,
        Ke = 0;
      const ie = (ee, ae, Re) => ee < 0 || ee >= je || ae < 0 || ae >= le || Re < 0 || Re >= Me ? 0 : Qe[(ae * Me + Re) * je + ee];
      for (let Ne = 0; Ne < le; Ne++)
        for (let ee = 0; ee < Me; ee++)
          for (let le = 0; le < je; le++) {
            const ae = (Ne * Me + ee) * je + le,
              Ae = Qe[ae];
            if (1 === Ae) {
              ne++;
              let Qe = 0;
              for (const [je, Me, ae] of gn) {
                const Re = ie(le + je, Ne + Me, ee + ae);
                1 !== Re && 2 !== Re || Qe++
              }
              Re[ae] = An * (1 + wn * Math.min(Qe, fn)), oe += Re[ae]
            } else if (2 === Ae) Ye++;
            else if (3 === Ae) {
              re++;
              gn.some((Qe => {
                let [je, Me, ae] = Qe;
                return 1 === ie(le + je, Ne + Me, ee + ae)
              })) && (Ke += Nn)
            }
          }
      const Ae = Bn(je + 2, le + 2, Me + 2),
        we = Math.min(oe, Ke, Ae),
        fe = ne > 0 ? oe * mn / ne : 0;
      return {
        rods: ne,
        graphite: Ye,
        channels: re,
        fuelHeat: oe,
        cooling: Ke,
        size: Ae,
        max: we,
        vol: ae,
        powerPerUnit: fe,
        pelletsPerMin: fe > 0 ? we / fe * 60 : 0,
        waterPerS: we * aQ.w,
        rodHeat: Re
      }
    }
    const Tn = 0,
      Un = 1,
      qn = 6,
      Jn = 7,
      Wn = 8;

    function Cn(ee, Qe) {
      const [je, le, Me] = ee, ae = new Uint8Array(je * le * Me), Re = (ee, ae, Re) => ee < 0 || ee >= je || ae < 0 || ae >= le || Re < 0 || Re >= Me ? 0 : Qe[(ae * Me + Re) * je + ee];
      for (let ne = 0; ne < le; ne++)
        for (let ee = 0; ee < Me; ee++)
          for (let le = 0; le < je; le++) {
            const Ye = (ne * Me + ee) * je + le,
              re = Qe[Ye];
            if (1 === re) {
              let Qe = 0;
              for (const [je, Me, ae] of gn) {
                const Ye = Re(le + je, ne + Me, ee + ae);
                Qe += 1 === Ye || 2 === Ye ? 1 : 0
              }
              ae[Ye] = Un + Math.min(Qe, fn)
            } else if (3 === re) {
              const Qe = gn.some((Qe => {
                let [je, Me, ae] = Qe;
                return 1 === Re(le + je, ne + Me, ee + ae)
              }));
              ae[Ye] = Qe ? qn : Jn
            } else 2 === re && (ae[Ye] = Wn)
          }
      return ae
    }

    function yn(ee) {
      return ee.fuelHeat <= ee.cooling && ee.fuelHeat <= ee.size ? "fuel" : ee.cooling <= ee.size ? "cooling" : "size"
    }
    const In = Sn;

    function Hn(ee, Qe, je) {
      return Math.round(ee * Qe * je * 25e3 * (1 + .25 * (Math.min(ee, Qe, je) - 2)))
    }

    function sn(ee) {
      return Math.max(0, Math.min(aQ.h, ee))
    }

    function bn(ee, Qe, je) {
      const le = Qe * sn(je);
      return ee <= 0 ? 0 : le > 0 ? Math.min(200, 100 * ee / le) : 200
    }

    function dn(ee, Qe) {
      const je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? hn : 1;
      return Math.min(ee.fuelHeat * je, ee.cooling * sn(Qe), ee.size * je)
    }

    function kn(ee) {
      return 2 + ee / 10
    }
    const On = "buildAFactory2Game:";

    function Xn(ee) {
      var Qe;
      return null !== (Qe = ee.baf2RxMood) && void 0 !== Qe ? Qe : function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const je = [
          ["calm", 50],
          ["warm", In],
          ["hot", vn]
        ];
        for (const [le, Me] of je)
          if (ee < Me + (le === Qe ? 3 : 0)) return le;
        return "alarm"
      }(ee.baf2RxHeat)
    }
    const xn = 120;

    function En(ee) {
      const Qe = ee.baf2RxState;
      if ("running" === Qe && ee.baf2RxHeat > vn) return {
        label: `${On}rxState_tooHot`,
        tone: "bad",
        fix: `${On}rxFix_tooHot`
      };
      switch (Qe) {
        case "running":
          return {
            label: `${On}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${On}rxState_idle`, tone: "off", fix: `${On}rxFix_idle`
          };
        case "scram":
          return {
            label: `${On}rxState_scram`, tone: "off", fix: ee.baf2RxHeat < Gn ? `${On}rxFix_scramCool` : `${On}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${On}rxState_${Qe}`, tone: "off", fix: `${On}rxFix_${Qe}`
          };
        case "melted":
          return {
            label: `${On}rxState_melted`, tone: "bad", fix: `${On}rxFix_melted`
          };
        default:
          return {
            label: `${On}rxState_${Qe}`, tone: "warn", fix: `${On}rxFix_${Qe}`
          }
      }
    }

    function Vn(ee) {
      const [Qe, je, le] = ee.baf2RxStats;
      return {
        fuelHeat: Qe,
        cooling: je * (ee.baf2RxCryo ? Math.max(1, sn(ee.baf2RxWater / 100)) : 1),
        size: le
      }
    }

    function un(ee) {
      var Qe;
      const je = "idle" === ee.baf2RxState || "running" === ee.baf2RxState && ee.baf2RxHeat <= vn || "scram" === ee.baf2RxState && ee.baf2RxHeat < Gn;
      if (0 === (ee.baf2RxFlags & se) || !ee.baf2RxFormed || !je) return null;
      const {
        fuelHeat: le,
        cooling: Me,
        size: ae
      } = Vn(ee), Re = Math.min(le, Me, ae), ne = yn({
        fuelHeat: le,
        cooling: Me,
        size: ae
      }), Ye = "cooling" === ne && !0 === ee.baf2RxCryoOpen && !ee.baf2RxCryo, re = null !== (Qe = ee.baf2RxCells) && void 0 !== Qe ? Qe : "", oe = ("fuel" === ne || "cooling" === ne && !0 === ee.baf2RxCryo) && re.length > 0 && !re.includes(String(0)), Ke = Ye ? "Cryo" : "scram" === ee.baf2RxState ? "Off" : "";
      return Re < 12e3 ? {
        key: `${On}rxGrow_${oe?"full":ne}${Ke}`,
        amount: Re
      } : null
    }

    function Zn(ee, Qe) {
      return ee[0] === Qe[0] && ee[1] === Qe[1] && ee[2] === Qe[2]
    }

    function Dn(ee) {
      return [...ee].sort(((ee, Qe) => Number(Qe[2] < Qe[1]) - Number(ee[2] < ee[1])))
    }

    function eY(ee, Qe) {
      return Qe.some((Qe => {
        let [je, le] = Qe;
        return !(le <= 0) && ["edge", "cap", "wall", "inside"].some((Qe => je === Ej(ee, Qe)))
      }))
    }

    function QY(ee, Qe, je) {
      const le = ee.baf2RxFuel - ee.baf2RxPu > 0 ? je : 0;
      return {
        full: ee.baf2RxWaste > Qe - 3,
        fullInS: le > 0 ? Math.max(0, Qe - ee.baf2RxWaste) / le : null
      }
    }
    const jY = {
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

    function lY(ee) {
      return MY[ee]
    }
    const MY = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function aY(ee) {
      let [Qe, je, le] = ee;
      return Math.ceil(Bn(Qe, je, le) * aQ.w)
    }

    function RY(ee, Qe) {
      return "battery" === ee ? Qe[0] * Qe[1] * Qe[2] : function(ee) {
        let [Qe, je, le] = ee;
        return Qe * je * le - Math.max(0, Qe - 2) * Math.max(0, je - 2) * Math.max(0, le - 2)
      }(Qe) - 1
    }

    function nY(ee) {
      const Qe = Math.max(0, ee);
      if (Qe < 10) return String(Math.round(10 * Qe) / 10);
      if (Qe < 1e4) return Math.round(Qe).toLocaleString("en-US");
      if (Qe < 1e6) return `${Qe<1e5?(Math.floor(Qe/100)/10).toFixed(1):Math.floor(Qe/1e3)}k`;
      const je = Qe / 1e6;
      return `${je<10?(Math.floor(100*je)/100).toFixed(2):je<100?(Math.floor(10*je)/10).toFixed(1):Math.floor(je)}M`
    }

    function YY(ee) {
      return ee <= 0 ? "0" : ee >= 10 ? String(Math.round(ee)) : ee.toFixed(ee >= 1 ? 1 : 2)
    }

    function rY(ee) {
      const Qe = sj(ee, 0),
        je = sj(ee, Cj(ee) - 1);
      return {
        lo: [Math.min(Qe[0], je[0]), Math.min(Qe[1], je[1]), Math.min(Qe[2], je[2])],
        hi: [Math.max(Qe[0], je[0]) + 1, Math.max(Qe[1], je[1]) + 1, Math.max(Qe[2], je[2]) + 1]
      }
    }
    const oY = "buildAFactory2Game:",
      KY = [`${oY}colNorth`, `${oY}colEast`, `${oY}colSouth`, `${oY}colWest`];

    function iY(ee) {
      return function(ee) {
        if (!Number.isFinite(ee)) return "";
        const Qe = Math.max(1, Math.round(ee));
        if (Qe < 60) return `${Qe}s`;
        const je = Qe % 60;
        return 0 === je ? Qe / 60 + "m" : `${Math.floor(Qe/60)}m ${je}s`
      }(function(ee) {
        const Qe = Vj.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ee))];
        return Qe > 0 ? Vj.NOVA_FOCUS / Qe : 1 / 0
      }(ee))
    }

    function AY(ee) {
      const Qe = Math.abs(Math.round(ee));
      return Qe < 1e3 ? Math.round(ee).toLocaleString("en-US") : Qe < 1e6 ? `${Qe<1e5?(ee/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ee/1e3)}k` : `${(ee/1e6).toFixed(Qe<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function wY(ee, Qe, je) {
      if (jl(Qe) >= 0) {
        const Qe = function(ee, Qe) {
          return ee.find((ee => {
            let {
              focus: je
            } = ee;
            return je[0] === Qe[0] && je[2] === Qe[2] && (Qe[1] === je[1] || Qe[1] === je[1] - 1)
          }))
        }(ee, je);
        if (!Qe) return null;
        const Me = function(ee) {
          let Qe = 0,
            je = 0;
          for (let le = 0; le < 4; le++) Qe += ee.laser[le] ? 1 : 0, je += ee.live[le] ? 1 : 0;
          return {
            lasers: Qe,
            live: je,
            focusPerS: Vj.FOCUS_BY_LASERS[je],
            drawPerS: Vj.LASER_DRAW * je
          }
        }({
          laser: Qe.lasers,
          live: Qe.live
        });
        if (0 === Me.lasers || "noLasers" === Qe.state) return {
          key: `${oY}lookColNoLasers`
        };
        if (0 === Me.live) return {
          key: `${oY}lookColOff_blocked`
        };
        if (!(Qe.on && Me.live > 0) && ("running" !== (le = Qe.state) && "slowed" !== le)) return {
          key: `${oY}lookColOff_${Qe.state}`
        };
        if (Me.live < Me.lasers) return {
          key: `${oY}lookColLasersSome`,
          params: {
            lasers: String(Me.lasers),
            live: String(Me.live)
          }
        };
        const ae = Qe.open.filter(Boolean).length;
        return ae < 4 ? {
          key: `${oY}lookColLasersSpots`,
          params: {
            live: String(Me.live),
            spots: String(ae),
            time: iY(Me.live)
          }
        } : {
          key: `${oY}lookColLasers`,
          params: {
            live: String(Me.live),
            time: iY(Me.live)
          }
        }
      }
      var le;
      if (!ll(Qe)) return null;
      const Me = function(ee, Qe) {
        for (const je of ee) {
          const ee = nl(je.focus, [Qe[0], Qe[1], Qe[2]]);
          if (ee && ee.gR === Vj.LASER_D && je.lasers[ee.dir]) return {
            entry: je,
            dir: ee.dir
          }
        }
        return null
      }(ee, je);
      if (!Me) return {
        key: `${oY}lookLaserNoCollider`
      };
      const {
        entry: ae,
        dir: Re
      } = Me;
      return ae.open[Re] ? ae.live[Re] ? {
        key: ae.on ? `${oY}lookLaserFiring` : `${oY}lookLaserReady`
      } : {
        key: `${oY}lookLaserBlocked`
      } : {
        key: `${oY}lookLaserClosed`
      }
    }

    function fY(ee, Qe) {
      const je = [];
      for (let le = 1; le < Vj.LASER_D; le++) ee & 1 << Qe * (Vj.LASER_D - 1) + le - 1 && je.push(le);
      return je
    }
    const NY = {
      firing: `${oY}colSlotFiring`,
      ready: `${oY}colSlotReady`,
      blocked: `${oY}colSlotBlocked`,
      empty: `${oY}colSlotEmpty`,
      closed: `${oY}colSlotClosed`
    };

    function PY(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const ae = rQ(ee),
        Re = rQ(Qe),
        ne = rQ(je),
        Ye = ne.filter(Boolean).length,
        re = ae.filter(Boolean).length,
        oe = [0, 1, 2, 3].map((ee => Re[ee] ? ae[ee] ? ne[ee] ? le ? "firing" : "ready" : "blocked" : (ee => fY(Me, ee).length > 0)(ee) ? "blocked" : "empty" : "closed")),
        Ke = oe.indexOf("blocked"),
        ie = Ke < 0 && re > 0 ? oe.indexOf("empty") : -1;
      return oe.map(((ee, Qe) => {
        const je = Qe === Ke ? {
          key: `${oY}colSlotClear`
        } : Qe === ie ? {
          key: `${oY}colSlotAdd`,
          params: {
            time: iY(Math.min(4, Ye + 1))
          }
        } : null;
        return {
          dir: Qe,
          tone: ee,
          title: {
            key: "blocked" !== ee || ae[Qe] ? NY[ee] : `${oY}colSlotGap`,
            keys: {
              dir: KY[Qe]
            }
          },
          hint: je
        }
      }))
    }

    function mY(ee) {
      var Qe;
      return "noPower" === ee.baf2ColState && ee.baf2ColRxState ? En({
        baf2RxState: ee.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Qe = ee.baf2ColRxHeat) && void 0 !== Qe ? Qe : 0
      }) : null
    }

    function pY(ee) {
      const Qe = rQ(ee.baf2ColSpots).filter(Boolean).length,
        je = rQ(ee.baf2ColLive);
      let le = 0,
        Me = 0;
      return rQ(ee.baf2ColLasers).forEach(((ee, Qe) => {
        ee && (le++, Me += je[Qe] ? 0 : 1)
      })), Me > 0 ? {
        key: `${oY}colSubSome`,
        params: {
          blocked: String(Me),
          lasers: String(le)
        }
      } : Qe < 4 ? {
        key: `${oY}colSubSpots`,
        params: {
          lasers: String(le),
          spots: String(Qe)
        }
      } : {
        key: `${oY}colSub`,
        params: {
          lasers: String(le)
        }
      }
    }

    function cY(ee) {
      const Qe = mY(ee);
      if ("idle" === ee.baf2ColRxState && Qe) return {
        key: `${oY}colState_noPowerIdle`
      };
      if (Qe) return {
        key: `${oY}colState_noPowerReactor`,
        keys: {
          state: Qe.label
        }
      };
      if ("noInput" !== ee.baf2ColState) return {
        key: `${oY}colState_${ee.baf2ColState}`
      };
      const je = String(Math.max(0, Vj.NOVA_SA - ee.baf2ColSa)),
        le = String(Math.max(0, Vj.NOVA_GD - ee.baf2ColGd));
      return "0" !== je && "0" !== le ? {
        key: `${oY}colState_noInput`,
        params: {
          sa: je,
          gd: le
        }
      } : "0" !== je ? {
        key: `${oY}colState_noStarAlloy`,
        params: {
          sa: je
        }
      } : "0" !== le ? {
        key: `${oY}colState_noGlowDust`,
        params: {
          gd: le
        }
      } : {
        key: `${oY}colState_running`
      }
    }

    function vY(ee) {
      return ee.baf2ColP < 0 ? `${oY}colNext` : function(ee) {
        const Qe = ee.baf2ColState;
        return ee.baf2ColP >= 0 && ("blocked" === Qe || "noLasers" === Qe || "noPower" === Qe)
      }(ee) ? `${oY}colStalled` : null === SY(ee) ? `${oY}colMaking` : `${oY}colNovaIn`
    }

    function SY(ee) {
      if (ee.baf2ColP < 0 || ee.baf2ColWant <= 0) return null;
      const Qe = ee.baf2ColFocusPerS * Math.min(1, ee.baf2ColDraw / ee.baf2ColWant);
      return Qe > 0 ? Math.max(0, Vj.NOVA_FOCUS - ee.baf2ColP) / Qe : null
    }

    function hY(ee, Qe) {
      const je = [];
      for (let le = 1; le <= 3; le++) {
        const Me = [ee[0], ee[1] - le, ee[2]];
        if (!Qe(Me)) return je;
        je.push(Me)
      }
      return []
    }

    function GY(ee, Qe) {
      const je = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let le = 0; le < 4; le++) {
        const Me = le,
          ae = Rl(ee.focus, Me, Vj.LASER_D);
        if (ee.lasers[le] || !ee.open[le] || !Qe(ae)) continue;
        const Re = [];
        for (let je = 1; je < Vj.LASER_D; je++) {
          const le = Rl(ee.focus, Me, je);
          Qe(le) || Re.push(le)
        }
        je.supports.push(...hY(ae, Qe)), 0 === Re.length ? je.free.push(ae) : (je.blocked.push(ae), je.gaps.push(...Re))
      }
      return je
    }
    const FY = Vj.LASER_D - .25,
      gY = 4,
      tY = 2,
      BY = 16;
    const zY = {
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
        blendMode: Kn.e.Standard,
        soft: !0
      },
      LY = {
        green: zY,
        pink: {
          ...zY,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function TY(ee, Qe) {
      const je = {
        ...Qe.params
      };
      for (const [Me, ae] of Object.entries(null !== (le = Qe.keys) && void 0 !== le ? le : {})) {
        var le;
        je[Me] = ee(ae)
      }
      return je
    }
    const UY = "buildAFactory2Game:",
      qY = 2 * Vj.LASER_D + 1,
      JY = Vj.LASER_D;

    function WY(ee) {
      return ee(`${UY}colFocusTip`, {
        need: AY(Vj.NOVA_FOCUS)
      })
    }

    function CY(ee, Qe) {
      return ee(Qe.key, TY(ee, Qe))
    }

    function yY(ee) {
      const Qe = ee.getStatus();
      return {
        status: Qe,
        entry: Qe ? ee.entryAtRoot(Qe.baf2ColAt) : void 0
      }
    }

    function IY(ee, Qe) {
      return {
        left: 100 * (JY + ee) / qY + "%",
        top: 100 * (JY + Qe) / qY + "%"
      }
    }

    function HY(ee) {
      let {
        status: Qe,
        entry: je
      } = ee;
      const le = rQ(Qe.baf2ColLasers),
        Me = rQ(Qe.baf2ColSpots),
        ae = rQ(Qe.baf2ColLive),
        Re = !0 === (null === je || void 0 === je ? void 0 : je.on),
        ne = Vj.LASER_D,
        Ye = [];
      for (let Ae = 0; Ae < 4; Ae++) {
        const [ee, , Qe] = al[Ae];
        if (ae[Ae]) {
          const je = 100 * (ne - 1) / qY,
            le = ee + Qe > 0 ? 100 * (JY + 1) / qY : 100 * (JY - (ne - 1)) / qY,
            Me = 100 * (JY + .35) / qY,
            ae = 30 / qY,
            re = 0 !== ee ? {
              left: `${le}%`,
              width: `${je}%`,
              top: `${Me}%`,
              height: `${ae}%`
            } : {
              top: `${le}%`,
              height: `${je}%`,
              left: `${Me}%`,
              width: `${ae}%`
            };
          Ye.push((0, aa.jsx)("i", {
            className: nM()("Baf2ColDiagramBeam", {
              Off: !Re
            }),
            style: re
          }, `beam${Ae}`))
        }
        const je = le[Ae] ? "Baf2ColDiagramLaser" : Me[Ae] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Ye.push((0, aa.jsx)("i", {
          className: je,
          style: IY(ee * ne, Qe * ne)
        }, `spot${Ae}`))
      }
      for (let Ae = 0; Ae < 4; Ae++) {
        if (le[Ae] || !Me[Ae]) continue;
        const [ee, , je] = al[Ae];
        for (const le of fY(null !== (re = Qe.baf2ColGaps) && void 0 !== re ? re : 0, Ae)) {
          var re;
          Ye.push((0, aa.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: IY(ee * le, je * le)
          }, `gap${Ae},${le}`))
        }
      }
      for (const [Ae, , we] of null !== (oe = null === je || void 0 === je ? void 0 : je.blockers) && void 0 !== oe ? oe : []) {
        var oe, Ke, ie;
        const ee = Ae - (null !== (Ke = null === je || void 0 === je ? void 0 : je.focus[0]) && void 0 !== Ke ? Ke : 0),
          Qe = we - (null !== (ie = null === je || void 0 === je ? void 0 : je.focus[2]) && void 0 !== ie ? ie : 0);
        Ye.push((0, aa.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: IY(ee, Qe)
        }, `block${ee},${Qe}`))
      }
      return (0, aa.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Ye, (0, aa.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function sY(ee) {
      let {
        status: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), le = rQ(Qe.baf2ColLive).filter(Boolean).length;
      return (0, aa.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, aa.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: WY(je),
          children: je(`${UY}colLadder`)
        }), (0, aa.jsx)("ul", {
          children: [1, 2, 3, 4].map((ee => (0, aa.jsx)("li", {
            className: nM()({
              On: ee === le
            }),
            children: je(`${UY}colLadderChip`, {
              lasers: String(ee),
              time: iY(ee)
            })
          }, ee)))
        })]
      })
    }

    function bY(ee) {
      let {
        item: Qe,
        held: je,
        need: le,
        cap: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), Re = Math.min(je, le);
      return (0, aa.jsxs)("li", {
        className: nM()("Baf2ColTile", {
          Short: je < le
        }),
        children: [(0, aa.jsx)(dY, {
          item: Qe
        }), (0, aa.jsx)("b", {
          className: "Baf2ColTileValue",
          children: ae(`${UY}colOutOf`, {
            amount: String(Re),
            cap: String(le)
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, aa.jsx)("i", {
            style: {
              width: 100 * Re / le + "%"
            }
          })
        }), je > le && (0, aa.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: ae(`${UY}colIntakeHeld`, {
            amount: String(je),
            cap: String(Me)
          })
        })]
      })
    }

    function dY(ee) {
      let {
        item: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)();
      return (0, aa.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, aa.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, IM.h)(je, Qe)
        })]
      })
    }

    function kY(ee) {
      switch (ee.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function OY(ee) {
      var Qe, je, Me;
      let {
        store: ae,
        close: Re
      } = ee;
      const {
        t: ne
      } = (0, KM.F)(), Ye = wR(), {
        status: re,
        entry: oe
      } = function(ee) {
        const [Qe, je] = (0, le.useState)((() => yY(ee)));
        return (0, le.useEffect)((() => (je(yY(ee)), ee.subscribe((() => {
          je(yY(ee))
        })))), [ee]), Qe
      }(ae), [Ke, ie] = (0, le.useState)(null), Ae = null === re || void 0 === re ? void 0 : re.baf2ColHold;
      (0, le.useEffect)((() => {
        ie(null)
      }), [Ae]);
      const we = (0, le.useRef)({
          p: -1,
          n: 0
        }),
        fe = null !== (Qe = null === re || void 0 === re ? void 0 : re.baf2ColP) && void 0 !== Qe ? Qe : -1;
      fe < we.current.p && we.current.n++, we.current.p = fe;
      const Ne = (0, le.useRef)(null),
        [Pe] = (0, le.useState)((() => {
          return (ee = ae.heldAtOpen()) === Dj || ee === el ? {
            key: `${oY}colBeltItIn`,
            item: ee
          } : null;
          var ee
        }));
      if (!re) return null;
      const me = re.baf2ColMember,
        pe = re.baf2ColP >= 0,
        ce = function(ee, Qe) {
          if (ee.baf2ColP >= 0 && ee.baf2ColDraw > 0) {
            const Qe = ee.baf2ColWant > 0 ? Math.min(1, ee.baf2ColDraw / ee.baf2ColWant) : 0;
            return {
              focus: ee.baf2ColFocusPerS * Qe,
              draw: ee.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ee.baf2ColState && Qe && Qe.draw > 0 ? {
            ...Qe,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(re, Ne.current);
      Ne.current = ce.draw > 0 ? ce : null;
      const ve = "slowed" === re.baf2ColState || "noPower" === re.baf2ColState,
        Se = SY(re),
        he = null !== Ke && void 0 !== Ke ? Ke : re.baf2ColHold,
        Ge = function(ee) {
          var Qe, je;
          return "idle" === ee.baf2ColRxState ? null : null !== (Qe = null === (je = mY(ee)) || void 0 === je ? void 0 : je.fix) && void 0 !== Qe ? Qe : null
        }(re),
        Fe = null === Ge && null === Pe ? function(ee) {
          var Qe;
          const je = ee.baf2ColSentTo;
          if (!je) return null;
          const le = null !== (Qe = ee.baf2ColSentHeld) && void 0 !== Qe ? Qe : null;
          return {
            key: null === le ? `${oY}colNovaSentToMachine` : `${oY}colNovaSentTo`,
            target: je,
            held: le
          }
        }(re) : null,
        ge = pe ? ne(`${UY}colFocusOf`, {
          focus: AY(re.baf2ColP),
          need: AY(Vj.NOVA_FOCUS)
        }) : null;
      return (0, aa.jsx)(QR.d, {
        close: Re,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, aa.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aa.jsx)(AM.c, {
                  itemName: uj,
                  amount: 0
                })
              }), (0, aa.jsxs)("div", {
                children: [(0, aa.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, IM.h)(ne, uj)
                }), (0, aa.jsx)("p", {
                  children: CY(ne, pY(re))
                })]
              })]
            }), (0, aa.jsx)(jR.p, {
              onClick: Re
            })]
          }), (0, aa.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, aa.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, aa.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, aa.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: ne(vY(re), {
                    time: null === Se ? "" : la(ne, Se)
                  })
                }), (0, aa.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, aa.jsx)("i", {
                    style: {
                      width: (pe ? 100 * re.baf2ColP / Vj.NOVA_FOCUS : 0) + "%"
                    }
                  }, we.current.n)
                }), (0, aa.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, aa.jsxs)("span", {
                    title: WY(ne),
                    children: [(0, aa.jsx)("b", {
                      children: AY(ce.focus)
                    }), " ", ne(`${UY}colFocusPerS`)]
                  }), (0, aa.jsxs)("span", {
                    className: nM()("Baf2ColDraw", {
                      Short: ve
                    }),
                    children: [(0, aa.jsx)(iM.e, {
                      name: "bolt"
                    }), ve ? ne(`${UY}colDrawOf`, {
                      draw: AY(re.baf2ColDraw),
                      want: AY(re.baf2ColWant)
                    }) : ne(`${UY}colPowerPerS`, {
                      rate: AY(ce.draw)
                    })]
                  }), null !== ge && (0, aa.jsx)("span", {
                    className: "Soft",
                    children: ge
                  })]
                })]
              }), (0, aa.jsx)("p", {
                className: nM()("Baf2ColState", kY(re)),
                children: CY(ne, cY(re))
              }), null !== Ge && (0, aa.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ne(Ge)
              }), null === Ge && null !== Pe && (0, aa.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ne(Pe.key, {
                  item: (0, IM.h)(ne, Pe.item)
                })
              }), Fe && (0, aa.jsx)("p", {
                className: "Baf2ColStateFix",
                children: ne(Fe.key, {
                  target: (0, IM.h)(ne, Fe.target),
                  amount: String(null !== (je = Fe.held) && void 0 !== je ? je : 0)
                })
              }), (0, aa.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, aa.jsx)(bY, {
                  item: Dj,
                  held: re.baf2ColSa,
                  need: Vj.NOVA_SA,
                  cap: Vj.SA_CAP
                }), (0, aa.jsx)(bY, {
                  item: el,
                  held: re.baf2ColGd,
                  need: Vj.NOVA_GD,
                  cap: Vj.GD_CAP
                }), (0, aa.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, aa.jsx)(dY, {
                    item: "Nova Matter"
                  }), (0, aa.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: ne(`${UY}colNovaHeld`, {
                      amount: String(re.baf2ColOut),
                      cap: String(Vj.OUT_CAP)
                    })
                  }), me && (0, aa.jsx)(jR.t, {
                    className: "Baf2ColTake",
                    disabled: 0 === re.baf2ColOut,
                    onClick: () => {
                      Ye.send(KQ, {
                        baf2ColAt: re.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: ne(`${UY}colTake`)
                  })]
                })]
              }), me && (0, aa.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": he,
                className: nM()("Baf2ColHold", {
                  On: he
                }),
                onClick: ee => {
                  ee.detail > 0 && ee.currentTarget.blur(), ie(!he), Ye.send(KQ, {
                    baf2ColAt: re.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !he
                  })
                },
                children: [(0, aa.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, aa.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, aa.jsx)("b", {
                    children: ne(`${UY}colHold`)
                  }), (0, aa.jsx)("span", {
                    children: ne(`${UY}colHoldNote`)
                  })]
                })]
              })]
            }), (0, aa.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, aa.jsx)(HY, {
                status: re,
                entry: oe
              }), (0, aa.jsx)("ul", {
                className: "Baf2ColSlots",
                children: PY(re.baf2ColLasers, re.baf2ColSpots, re.baf2ColLive, ce.beamsOn, null !== (Me = re.baf2ColGaps) && void 0 !== Me ? Me : 0).map((ee => (0, aa.jsxs)("li", {
                  className: ee.tone,
                  children: [(0, aa.jsx)("b", {
                    children: CY(ne, ee.title)
                  }), null !== ee.hint && (0, aa.jsx)("span", {
                    children: CY(ne, ee.hint)
                  })]
                }, ee.dir)))
              }), (0, aa.jsx)(sY, {
                status: re
              })]
            })]
          })]
        })
      })
    }
    const XY = "buildAFactory2Game:",
      xY = 36e5,
      EY = 864e5;

    function VY(ee, Qe, je) {
      return Math.max(0, Math.ceil((ee + Qe - Math.max(je, ee)) / 1e3))
    }

    function uY(ee) {
      return ee.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function ZY(ee) {
      return "Homestead" === ee
    }

    function DY(ee) {
      return function(ee) {
        let Qe = 0;
        for (const je of ee) {
          const ee = /^Island ([1-9]\d{0,5})$/.exec(je);
          ee && (Qe = Math.max(Qe, Number(ee[1])))
        }
        return `Island ${Qe+1}`
      }(ee.map((ee => ee.baf2IslandName)))
    }

    function er(ee, Qe) {
      return function(ee) {
        return `${XY}islandsBlocked${ee[0].toUpperCase()}${ee.slice(1)}`
      }("degraded" === ee && 0 === Qe ? "stuck" : ee)
    }

    function Qr(ee) {
      return ee.filter((ee => {
        var Qe;
        return !ee.baf2IslandActive && void 0 === ee.baf2IslandUnreadable && void 0 === (null === (Qe = ee.baf2IslandCoop) || void 0 === Qe ? void 0 : Qe.baf2CoopState)
      })).length
    }

    function jr(ee) {
      return "coopMoving" === ee || "coopUnreachable" === ee
    }

    function lr(ee, Qe) {
      const je = Qe > 0;
      return {
        change: null === ee && !je,
        switch: (null === ee || "degraded" === ee || jr(ee)) && !je,
        rename: "loading" !== ee && "degraded" !== ee && "stuck" !== ee
      }
    }

    function Mr(ee, Qe) {
      return void 0 === ee || "corrupt" === ee && Qe
    }
    const ar = pM.e + 15e3;

    function Rr(ee, Qe, je) {
      if (null !== ee && void 0 !== ee && ee.untilGone) {
        var le;
        return !("dismiss" === ee.untilGone && void 0 === (null === (le = Qe.baf2IslandCoop) || void 0 === le ? void 0 : le.baf2CoopState)) && je - ee.atMs < ar
      }
      return void 0 !== ee && je - ee.atMs < pM.e && Qe.baf2IslandName === ee.from
    }

    function nr(ee) {
      return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.core : "islands" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.backToCore : void 0
    }

    function Yr(ee) {
      return `\0${ee}\0`
    }

    function rr(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const le = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const ae of Object.keys(je)) le[ae] = Yr(ae);
      let Me = Object.keys(le).length > 0 ? ee(Qe, le) : ee(Qe);
      for (const [ae, Re] of Object.entries(je)) Me = Me.split(Yr(ae)).join(Re);
      return Me
    }

    function or(ee, Qe) {
      return ee ? Qe ? "enabled" : "disabled" : "hidden"
    }
    const Kr = {
      removed: `${XY}islandsCoopRemoved`,
      deleted: `${XY}islandsCoopDeleted`,
      notReady: `${XY}islandsCoopNotReady`,
      gone: `${XY}islandsCoopGone`
    };

    function ir(ee) {
      var Qe;
      return "member" !== (null === (Qe = ee.baf2IslandCoop) || void 0 === Qe ? void 0 : Qe.baf2CoopRole) && "newer" !== ee.baf2IslandUnreadable
    }

    function Ar(ee, Qe, je, le, Me, ae) {
      const Re = ee.baf2IslandActive,
        ne = ee.baf2IslandUnreadable,
        Ye = ee.baf2IslandCoop,
        re = function(ee, Qe, je) {
          return {
            switch: ee.switch && void 0 === Qe,
            delete: ee.change && Mr(Qe, je)
          }
        }(Qe, ne, le),
        oe = Re && void 0 !== Ye && void 0 === Ye.baf2CoopState && "coopUnreachable" === ae,
        Ke = {
          switch: or((!Re || oe) && void 0 === ne, oe || re.switch),
          switchLabel: oe ? "tryAgain" : "switch",
          rename: or(!0, Qe.rename),
          delete: or(!Re, re.delete),
          deleteWaits: !Re && Mr(ne, le),
          people: or(void 0 !== ee.baf2IslandInvitable || Me && Re && void 0 === ne && void 0 === Ye, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ie = !Re && re.delete;
      if (void 0 === Ye) return je ? {
        ...Ke,
        delete: or(!Re, !1),
        deleteWaits: !1,
        note: ie ? {
          key: `${XY}islandsCoopKeepOwn`
        } : null
      } : Ke;
      const Ae = Ye.baf2CoopState,
        we = Ye.baf2CoopMembers.length > 1,
        fe = {
          ...Ke,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Ae && "member" === Ye.baf2CoopRole) return {
        ...fe,
        dismiss: or(!0, Qe.rename),
        note: {
          key: Kr[Ae],
          names: {
            owner: Ye.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Ae) {
        let ee = {
          key: `${XY}islandsCoopOwnLost`
        };
        return ie && we ? ee = {
          key: `${XY}islandsCoopDeleteMembers`
        } : ie && je && (ee = {
          key: `${XY}islandsCoopKeepOwn`
        }), {
          ...fe,
          delete: or(!Re, re.delete && !we && !je),
          deleteWaits: Ke.deleteWaits && !we && !je,
          note: ee
        }
      }
      if ("member" === Ye.baf2CoopRole) return {
        ...Ke,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: or(!0, Re ? Qe.switch : Qe.rename)
      };
      const Ne = Ye.baf2CoopManageHere;
      let Pe = null;
      var me;
      Ne || Re ? ie && we ? Pe = {
        key: `${XY}islandsCoopDeleteMembers`
      } : ie && je && (Pe = {
        key: `${XY}islandsCoopKeepOwn`
      }) : Pe = {
        key: null !== (me = Ye.baf2CoopLeft) && void 0 !== me && me.length ? `${XY}islandsCoopManageThereClaim` : `${XY}islandsCoopManageThere`
      };
      return {
        ...Ke,
        rename: or(!0, Qe.rename && Ne),
        delete: or(!Re, re.delete && !we && !je),
        deleteWaits: Ke.deleteWaits && !we && !je,
        people: "enabled",
        peopleLabel: "players",
        unshare: or(Ne && Re && !we, Qe.change),
        remove: Ne,
        note: Pe
      }
    }

    function wr(ee) {
      var Qe;
      const je = ee.baf2IslandCoop;
      if ("owner" !== (null === je || void 0 === je ? void 0 : je.baf2CoopRole) || void 0 !== je.baf2CoopState || null === (Qe = je.baf2CoopLeft) || void 0 === Qe || !Qe.length) return null;
      const le = ee.baf2IslandActive && je.baf2CoopManageHere;
      return {
        left: je.baf2CoopLeft,
        claim: le,
        goThere: !le && je.baf2CoopManageHere
      }
    }

    function fr(ee) {
      return ee.baf2CoopMembers.length >= ee.baf2CoopMax
    }

    function Nr(ee, Qe, je) {
      return void 0 !== ee && Qe < ee.answer && je - ee.atMs < pM.e
    }
    const Pr = "buildAFactory2Game:";

    function mr(ee, Qe) {
      return {
        onKeyDown: je => {
          je.stopPropagation(), je.nativeEvent.isComposing || 229 === je.nativeEvent.keyCode || ("Enter" === je.key ? (je.preventDefault(), ee()) : "Escape" === je.key && (je.preventDefault(), Qe()))
        }
      }
    }

    function pr(ee) {
      return {
        onKeyDown: Qe => {
          "Escape" !== Qe.key || Qe.nativeEvent.isComposing || (Qe.preventDefault(), Qe.stopPropagation(), ee())
        }
      }
    }

    function cr(ee) {
      ee.currentTarget.select()
    }

    function vr(ee, Qe) {
      (0, le.useEffect)((() => {
        var je;
        ee && (null === (je = Qe.current) || void 0 === je || je.scrollIntoView({
          block: "nearest"
        }))
      }), [ee, Qe])
    }

    function Sr(ee) {
      const [Qe, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        const Qe = document.querySelector(".UiRequests"),
          le = ee.current;
        if (!Qe || !le || "undefined" === typeof ResizeObserver) return;
        const Me = () => {
          const ee = Qe.getBoundingClientRect(),
            Me = le.getBoundingClientRect(),
            ae = le.parentElement,
            Re = ae && parseFloat(getComputedStyle(ae).paddingTop) || 0,
            ne = function(ee, Qe, je, le) {
              if (!ee || ee.height <= 0 || ee.right <= Qe.left || ee.left >= Qe.right) return null;
              const Me = Math.max(le, ee.bottom + 8);
              return {
                marginTop: Math.round(Me - le),
                maxHeight: Math.max(0, Math.floor(je - Me - le))
              }
            }(ee, Me, window.innerHeight, Re);
          je((ee => (null === ee || void 0 === ee ? void 0 : ee.marginTop) === (null === ne || void 0 === ne ? void 0 : ne.marginTop) && (null === ee || void 0 === ee ? void 0 : ee.maxHeight) === (null === ne || void 0 === ne ? void 0 : ne.maxHeight) ? ee : ne))
        };
        Me();
        const ae = new ResizeObserver(Me);
        return ae.observe(Qe), window.addEventListener("resize", Me), () => {
          ae.disconnect(), window.removeEventListener("resize", Me)
        }
      }), [ee]), Qe
    }

    function hr() {
      (0, le.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Gr(ee) {
      (0, le.useEffect)((() => {
        var Qe;
        null === (Qe = ee.current) || void 0 === Qe || Qe.focus()
      }), [ee])
    }

    function Fr(ee) {
      const [Qe, je] = (0, le.useState)(Date.now);
      return (0, le.useEffect)((() => {
        const Qe = window.setInterval((() => {
          je(Date.now())
        }), ee);
        return () => {
          window.clearInterval(Qe)
        }
      }), [ee]), Qe
    }

    function gr(ee) {
      let {
        tier: Qe,
        t: je
      } = ee;
      const {
        kind: le,
        short: Me
      } = Ne(Qe), ae = Ae(Qe, we), Re = je(`${Pr}${ae.key}`, {
        ...ae.params,
        name: je(`${Pr}${Pe(Qe).nameKey}`)
      });
      return (0, aa.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, aa.jsx)("span", {
          className: nM()("Baf2IslandTierPip", {
            Stage: "tier" !== le
          }),
          "aria-hidden": "true",
          children: Me
        }), Re]
      })
    }

    function tr(ee) {
      let {
        note: Qe,
        className: je,
        t: le
      } = ee;
      return (0, aa.jsx)("p", {
        className: nM()("Baf2IslandNote", je),
        children: rr(le, Qe.key, Qe.names, Qe.params)
      })
    }
    const Br = "buildAFactory2Game:";

    function zr(ee) {
      let {
        message: Qe,
        arrivedAtMs: je,
        close: Me,
        leave: ae
      } = ee;
      const Re = wR(),
        {
          t: ne
        } = (0, KM.F)(),
        Ye = Fr(1e3),
        re = (0, le.useRef)(null);
      hr(), (0, le.useEffect)((() => {
        var ee;
        null === (ee = re.current) || void 0 === ee || ee.focus()
      }), []);
      const oe = VY(je, Qe.baf2TransferInMs, Ye),
        Ke = je + Qe.baf2TransferInMs - 1e3,
        [ie, Ae] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        const ee = window.setTimeout((() => {
          Ae(Ke)
        }), Math.max(0, Ke - Date.now()));
        return () => {
          window.clearTimeout(ee)
        }
      }), [Ke]);
      const we = ie === Ke || Ye >= Ke,
        fe = Qe.baf2TransferIsland,
        Ne = Qe.baf2TransferOwner;
      return (0, aa.jsx)(QR.d, {
        close: Me,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aa.jsxs)("section", {
          ref: re,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Ne ? rr(ne, `${Br}islandsTransferOwn`, {
                  island: fe
                }) : rr(ne, `${Br}islandsTransfer`, {
                  island: fe,
                  owner: Ne
                })
              }), (0, aa.jsx)("p", {
                children: we ? ne(`${Br}islandsTransferNow`) : ne(`${Br}islandsTransferIn`, {
                  time: la(ne, oe)
                })
              })]
            }), (0, aa.jsx)(jR.p, {
              ariaLabel: ne(`${Br}islandsClose`),
              onClick: Me
            })]
          }), !we && (0, aa.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, aa.jsx)("p", {
              className: "Baf2TransferNote",
              children: ne(`${Br}islandsTransferNote`)
            }), (0, aa.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, aa.jsx)(jR.i, {
                onClick: () => {
                  Re.send(jQ, {
                    baf2CoopAction: "stay"
                  }), ae()
                },
                children: ne(`${Br}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Lr = je(1765),
      Tr = je(1340),
      Ur = je.n(Tr);
    const qr = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Jr = "buildAFactory2Game:",
      Wr = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Cr(ee, Qe, je) {
      return void 0 === Qe ? je : "string" === typeof Qe ? Qe : Array.isArray(Qe) ? Qe.map((Qe => "string" === typeof Qe ? Qe : "translationKey" in Qe ? ee(Qe.translationKey) : "")).join("") : ee(Qe.translationKey)
    }

    function yr(ee) {
      const Qe = {};
      for (const [je, le] of Object.entries(null !== ee && void 0 !== ee ? ee : {})) Qe[je] = le < 0 ? ja(le) : le.toLocaleString("en-US");
      return Qe
    }

    function Ir(ee, Qe) {
      const je = Qe ? "touch" : "mouse";
      return {
        use: ee(`${Jr}lookUse_${je}`),
        Use: ee(`${Jr}lookUseStart_${je}`)
      }
    }
    const Hr = (0, le.memo)((function(ee) {
      let {
        item: Qe
      } = ee;
      return (0, aa.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, aa.jsx)(AM.c, {
          itemName: Qe,
          amount: 0
        })
      })
    }));

    function sr(ee) {
      let {
        label: Qe,
        percent: je,
        progress: le
      } = ee;
      return (0, aa.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, aa.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Qe}: ${le}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": je,
          children: (0, aa.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${je}%`
            }
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: le
        })]
      })
    }

    function br(ee) {
      let {
        chips: Qe
      } = ee;
      return (0, aa.jsx)("span", {
        className: "Baf2QuestChips",
        children: Qe.map((ee => {
          let [Qe, je, le] = ee;
          const Me = je >= le;
          return (0, aa.jsxs)("span", {
            className: nM()("Baf2QuestChip", {
              Met: Me
            }),
            children: [(0, aa.jsx)(Hr, {
              item: Qe
            }), (0, aa.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Me ? `\u2713${le}` : `${je}/${le}`
            })]
          }, Qe)
        }))
      })
    }

    function dr(ee, Qe) {
      const {
        key: je,
        params: le
      } = Ae(Qe, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ee(`${Jr}${je}`, {
        ...le,
        name: ee(`${Jr}${Pe(Qe).nameKey}`)
      })
    }

    function kr(ee) {
      let {
        core: Qe,
        t: je
      } = ee;
      const [le, Me] = Qe, ae = Me > 0 ? Math.floor(100 * le / Me) : 100;
      return (0, aa.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": je(`${Jr}questCoreLabel`, {
          have: String(le),
          need: String(Me)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ae,
        children: [(0, aa.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: je(`${Jr}questCore`, {
            percent: String(ae)
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, aa.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${ae}%`
            }
          })
        })]
      })
    }

    function Or(ee) {
      let {
        rows: Qe,
        t: je
      } = ee;
      const le = Qe.filter((ee => ee.done)).length;
      return (0, aa.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": je(`${Jr}questStepsProgress`, {
          done: String(le),
          total: String(Qe.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Qe.length,
        "aria-valuenow": le,
        children: Qe.map((ee => (0, aa.jsx)("span", {
          className: nM()("Baf2QuestSegment", {
            Done: ee.done,
            Current: ee.current
          })
        }, ee.id)))
      })
    }
    const Xr = (0, le.memo)(Er, xr);

    function xr(ee, Qe) {
      const je = je => ee.view.itemNames[je] === Qe.view.itemNames[je];
      return ee.t === Qe.t && ee.extra === Qe.extra && (null === ee.row.item || je(ee.row.item)) && ee.row.madeFor.every(je) && ee.row.also.every(je) && Ur()(ee.row, Qe.row)
    }

    function Er(ee) {
      let {
        row: Qe,
        view: je,
        t: le,
        extra: Me
      } = ee;
      const {
        isTouchScreen: ae
      } = (0, MM.n)(["isTouchScreen"]), Re = Qe.item ? function(ee, Qe, je) {
        return 1 !== je && qr.has(ee) ? oM(Qe) : null
      }(Qe.key, Qe.item, Qe.total) : null, ne = Re ? le(Re) : Qe.item ? Cr(le, je.itemNames[Qe.item], Qe.item) : "", Ye = Qe.also.map((ee => Cr(le, je.itemNames[ee], ee))), re = Ye.join(", "), oe = function(ee, Qe) {
        var je;
        return Qe.length < 2 ? null !== (je = Qe[0]) && void 0 !== je ? je : "" : ee(`${Jr}listAnd`, {
          rest: Qe.slice(0, -1).join(ee(`${Jr}listComma`)),
          last: Qe[Qe.length - 1]
        })
      }(le, [ne, ...Ye]), Ke = le(`${Jr}${Qe.key}`, {
        ...Ir(le, ae),
        ...yr(Qe.params),
        item: ne,
        also: re,
        itemList: oe,
        total: String(Qe.total)
      }), [ie, ...Ae] = Ke.split("\n"), we = Qe.total > 1 && !Qe.done && !Qe.away;
      return (0, aa.jsxs)("li", {
        className: nM()("Baf2QuestStep", {
          Done: Qe.done,
          Current: Qe.current,
          JustFinished: Qe.justFinished,
          Away: Qe.away
        }),
        children: [!Qe.done && null !== Qe.item && (0, aa.jsx)(Hr, {
          item: Qe.item
        }), (Qe.done || null === Qe.item) && (0, aa.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Qe.done ? "\u2713" : "\u25cb"
        }), (0, aa.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aa.jsx)("strong", {
            children: ie
          }), Ae.length > 0 && (0, aa.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Ae.join(" ")
          }), !Qe.done && Qe.madeFor.length > 0 && (0, aa.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: le("buildAFactory2Game:questRowFor", {
              items: Qe.madeFor.map((ee => Cr(le, je.itemNames[ee], ee))).join(" \u2192 ")
            })
          }), we && (0, aa.jsx)(sr, {
            label: ie,
            percent: Math.round(100 * Qe.amount / Qe.total),
            progress: `${Qe.amount.toLocaleString("en-US")}/${Qe.total.toLocaleString("en-US")}`
          }), !Qe.done && !Qe.away && Qe.chips && Qe.chips.length > 0 && (0, aa.jsx)(br, {
            chips: Qe.chips
          }), Me]
        })]
      })
    }
    const Vr = "buildAFactory2Game:",
      ur = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Zr = {
        on: `${Vr}tutorialButtonOn`,
        hud: `${Vr}tutorialButtonHud`,
        off: `${Vr}tutorialButtonOff`
      },
      Dr = {
        on: `${Vr}tutorialPickedOn`,
        hud: `${Vr}tutorialPickedHud`,
        off: `${Vr}tutorialPickedOff`
      };
    class eo {
      constructor(ee, Qe, je) {
        this.requests = ee, this.quests = Qe, this.toasts = je
      }
      next() {
        const ee = function(ee) {
            return Be[(Be.indexOf(ee) + 1) % Be.length]
          }(this.quests.get().tutorial),
          Qe = this.quests.setTutorial(ee);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ee,
          baf2TutorialSeq: Qe
        }), this.toasts.show({
          baf2ToastText: [(0, be.me)({
            translationKey: Dr[ee]
          }, be.K.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Qo(ee, Qe) {
      let [je, le] = Qe;
      return ee(`${Jr}${je}`, yr(le))
    }

    function jo(ee) {
      let [Qe, je] = ee;
      return Qe + JSON.stringify(je)
    }

    function Mo(ee) {
      let {
        goal: Qe,
        t: je
      } = ee;
      return Qe ? (0, aa.jsx)("span", {
        className: "Baf2BookGoal",
        children: je(`${Jr}${Qe}`)
      }) : null
    }

    function ao(ee) {
      let {
        view: Qe,
        t: je
      } = ee;
      if (!Qe.name) return null;
      const le = tM(Qe.rows);
      return (0, aa.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, aa.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: je(`${Jr}currentQuest`)
        }), (0, aa.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Qo(je, Qe.name)
        }), (0, aa.jsx)(Mo, {
          goal: Qe.goal,
          t: je
        }), le.length > 1 && (0, aa.jsx)(Or, {
          rows: le,
          t: je
        }), (0, aa.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Qe.rows.map((ee => (0, aa.jsx)(Xr, {
            row: ee,
            view: Qe,
            t: je
          }, ee.id)))
        }), Qe.reward && (0, aa.jsxs)("span", {
          className: "Baf2BookReward",
          children: [je(`${Jr}questReward`), (0, aa.jsx)(Hr, {
            item: Qe.reward
          }), Cr(je, Qe.itemNames[Qe.reward], Qe.reward)]
        })]
      })
    }

    function Ro(ee) {
      let {
        quest: Qe,
        upcoming: je,
        t: le
      } = ee;
      return (0, aa.jsxs)("li", {
        className: nM()("Baf2BookQuest", {
          Done: Qe[3],
          Upcoming: je
        }),
        children: [(0, aa.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Qe[3] ? "\u2713" : "\u25cb"
        }), (0, aa.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, aa.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Qo(le, Qe)
          }), (0, aa.jsx)(Mo, {
            goal: Qe[2],
            t: le
          })]
        })]
      })
    }

    function no(ee) {
      let {
        done: Qe,
        total: je,
        t: le
      } = ee;
      const Me = je > 0 ? Math.round(100 * Qe / je) : 0,
        ae = le(`${Jr}questBookChapterProgress`, {
          done: String(Qe),
          total: String(je)
        });
      return (0, aa.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, aa.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": ae,
          "aria-valuemin": 0,
          "aria-valuemax": je,
          "aria-valuenow": Qe,
          children: (0, aa.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Me}%`
            }
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2BookProgressText",
          children: ae
        })]
      })
    }

    function Yo(ee) {
      let {
        view: Qe,
        tier: je,
        quests: le,
        t: Me
      } = ee;
      const ae = je === Qe.tier,
        Re = (null !== le && void 0 !== le ? le : []).filter((ee => !ee[4])),
        ne = (null !== le && void 0 !== le ? le : []).filter((ee => ee[4])),
        Ye = Re.filter((ee => ee[3])).length,
        re = ae && Qe.name ? jo(Qe.name) : null,
        oe = Re.findIndex((ee => !ee[3] && jo(ee) === re));
      return (0, aa.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, aa.jsx)("h3", {
            children: dr(Me, je)
          }), Re.length > 0 && (0, aa.jsx)(no, {
            done: Ye,
            total: Re.length,
            t: Me
          }), ae && Qe.core && (0, aa.jsx)(kr, {
            core: Qe.core,
            t: Me
          })]
        }), (0, aa.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === le && ae && (0, aa.jsx)(ao, {
            view: Qe,
            t: Me
          }), Re.map(((ee, je) => je === oe ? (0, aa.jsx)(ao, {
            view: Qe,
            t: Me
          }, jo(ee)) : (0, aa.jsx)(Ro, {
            quest: ee,
            upcoming: !ee[3],
            t: Me
          }, jo(ee))))]
        }), ae && Qe.side && (0, aa.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, aa.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Me(`${Jr}questSide`)
          }), (0, aa.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Qo(Me, Qe.side.name)
          }), (0, aa.jsx)(Mo, {
            goal: Qe.side.goal,
            t: Me
          }), (0, aa.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, aa.jsx)(Xr, {
              row: Qe.side.row,
              view: Qe,
              t: Me
            })
          })]
        }), ne.length > 0 && (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Me(`${Jr}questBookSidesDone`)
          }), (0, aa.jsx)("ol", {
            className: "Baf2BookQuests",
            children: ne.map((ee => (0, aa.jsx)(Ro, {
              quest: ee,
              upcoming: !1,
              t: Me
            }, jo(ee))))
          })]
        })]
      })
    }

    function ro(ee) {
      var Qe, je, ae;
      let {
        store: Re,
        tutorial: ne,
        close: Ye
      } = ee;
      const {
        t: re
      } = (0, KM.F)(), Ke = (0, Lr.f)(cM, Re.get()), ie = null !== (Qe = Ke.tier) && void 0 !== Qe ? Qe : 1, [Ae, we] = (0, le.useState)(null), Pe = (null === Ae || void 0 === Ae ? void 0 : Ae.at) === ie ? Ae.tier : ie, me = (0, le.useRef)(null), pe = null !== Ke.chapters;
      (0, le.useEffect)((() => {
        var ee;
        me.current && (me.current.scrollTop = 0);
        const Qe = null === (ee = me.current) || void 0 === ee ? void 0 : ee.querySelector(".Baf2BookQuest.Current");
        if (me.current && Qe) {
          const ee = Qe.getBoundingClientRect().bottom - me.current.getBoundingClientRect().bottom;
          ee > 0 && (me.current.scrollTop += Math.min(ee, Qe.getBoundingClientRect().top - me.current.getBoundingClientRect().top))
        }
      }), [Pe, pe]);
      const ce = null === (je = Ke.chapters) || void 0 === je ? void 0 : je.find((ee => {
        let [Qe] = ee;
        return Qe === Pe
      }));
      return (0, aa.jsx)(QR.d, {
        close: Ye,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Wr,
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: re(`${Jr}questBookTitle`)
            }), (0, aa.jsx)(jR.t, {
              className: "Baf2BookTutorialButton",
              disabled: !Ke.tutorialKnown,
              ariaLabel: re(Zr[Ke.tutorial]),
              title: re(Zr[Ke.tutorial]),
              onClick: () => {
                ne.next()
              },
              children: (0, aa.jsx)(iM.e, {
                name: ur[Ke.tutorial]
              })
            }), (0, aa.jsx)(jR.p, {
              onClick: Ye
            })]
          }), (0, aa.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": re(`${Jr}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Me.slice(0, oe()).map(((ee, Qe) => {
              const je = Qe + 1,
                {
                  kind: le,
                  short: Me
                } = Ne(je),
                ae = fe(je, ie),
                Re = ae ? re(`${Jr}coreAtomicHidden`) : dr(re, je);
              return (0, aa.jsx)("li", {
                children: (0, aa.jsx)("button", {
                  type: "button",
                  className: nM()({
                    Stage: "tier" !== le,
                    Atomic: "atomic" === le,
                    Current: je === ie,
                    Selected: je === Pe
                  }),
                  disabled: je > ie,
                  "aria-pressed": je === Pe,
                  "aria-label": Re,
                  title: ae ? void 0 : Re,
                  onClick: () => {
                    we({
                      tier: je,
                      at: ie
                    })
                  },
                  children: ae ? "?" : Me
                })
              }, ee.nameKey)
            }))
          }), (0, aa.jsxs)("div", {
            ref: me,
            className: "Baf2BookBody",
            children: [FM(Ke) && Pe === ie && (0, aa.jsx)("p", {
              className: "Baf2BookEmpty",
              children: re(`${Jr}questBookAllDone`)
            }), (0, aa.jsx)(Yo, {
              view: Ke,
              tier: Pe,
              quests: null !== (ae = null === ce || void 0 === ce ? void 0 : ce[1]) && void 0 !== ae ? ae : null,
              t: re
            })]
          })]
        })
      })
    }
    const oo = "buildAFactory2Game:";

    function Ko(ee) {
      let {
        tiers: Qe,
        from: je,
        tier: le,
        shown: Me,
        UA: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), ne = Qe.map(((ee, Qe) => {
        const ne = je + Qe,
          {
            kind: Ye,
            short: re
          } = Ne(ne),
          oe = fe(ne, le);
        return (0, aa.jsx)("li", {
          children: (0, aa.jsx)("button", {
            type: "button",
            className: nM()({
              Stage: "tier" !== Ye,
              Silhouette: oe,
              Reached: ne <= le,
              Current: ne === le,
              Next: ne === le + 1,
              Selected: ne === Me
            }),
            disabled: oe,
            "aria-pressed": ne === Me,
            "aria-label": oe ? Re(`${oo}coreAtomicHidden`) : void 0,
            title: oe ? void 0 : Re(`${oo}${ee.nameKey}`),
            onClick: () => {
              ae(ne)
            },
            children: oe ? "?" : re
          })
        }, ee.nameKey)
      }));
      return (0, aa.jsx)(aa.Fragment, {
        children: ne
      })
    }

    function io(ee) {
      let {
        id: Qe,
        label: je,
        tiers: le,
        from: Me,
        ...ae
      } = ee;
      return (0, aa.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, aa.jsx)("span", {
          id: Qe,
          className: "Baf2CoreLadderLabel",
          children: je
        }), (0, aa.jsx)("ol", {
          "aria-labelledby": Qe,
          children: (0, aa.jsx)(Ko, {
            ...ae,
            tiers: le,
            from: Me
          })
        })]
      })
    }

    function Ao(ee) {
      const {
        t: Qe
      } = (0, KM.F)(), je = Me.findIndex((ee => void 0 !== ee.stage)), le = Me.findIndex((ee => void 0 !== ee.reactorTier)), ae = je < 0 ? Me : Me.slice(0, je), Re = je < 0 ? [] : Me.slice(je, le < 0 ? void 0 : le), Ye = le < 0 || !ne() ? [] : Me.slice(le);
      return (0, aa.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, aa.jsx)(io, {
          ...ee,
          id: "baf2CoreTiersLabel",
          label: Qe(`${oo}coreTiersLabel`),
          tiers: ae,
          from: 1
        }), Re.length > 0 && (0, aa.jsx)(io, {
          ...ee,
          id: "baf2CoreStagesLabel",
          label: Qe(`${oo}coreStagesLabel`),
          tiers: Re,
          from: je + 1
        }), Ye.length > 0 && (0, aa.jsx)(io, {
          ...ee,
          id: "baf2CoreAtomicLabel",
          label: Qe(`${oo}coreAtomicLabel`),
          tiers: Ye,
          from: le + 1
        })]
      })
    }
    const wo = "buildAFactory2Game:";

    function fo(ee) {
      let {
        item: Qe,
        itemNames: je,
        children: le
      } = ee;
      return (0, aa.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aa.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, aa.jsx)(wM.e, {
          text: je[Qe]
        }), le]
      })
    }

    function No(ee) {
      const Qe = new Map;
      for (const {
          block: le
        }
        of ee.newDeposits) {
        var je;
        Qe.set(le, (null !== (je = Qe.get(le)) && void 0 !== je ? je : 0) + 1)
      }
      return [...Qe]
    }

    function Po(ee) {
      let {
        value: Qe,
        label: je,
        more: le
      } = ee;
      return (0, aa.jsxs)("li", {
        children: [(0, aa.jsx)("strong", {
          children: Qe
        }), (0, aa.jsx)("span", {
          children: je
        }), le > 0 && (0, aa.jsxs)("em", {
          children: ["+", le]
        })]
      })
    }

    function mo(ee) {
      let {
        items: Qe,
        itemNames: je
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), [ae, Re] = (0, le.useState)(null), ne = null !== ae && Qe.includes(ae) ? ae : null;
      return (0, aa.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, aa.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Me(`${wo}coreRewardUnlocks`)
        }), (0, aa.jsx)("ul", {
          children: Qe.map((ee => (0, aa.jsx)("li", {
            children: (0, aa.jsx)("button", {
              type: "button",
              className: nM()("Baf2PanelIcon", {
                Picked: ee === ne
              }),
              title: (0, IM.h)(Me, ee),
              "aria-label": (0, IM.h)(Me, ee),
              "aria-pressed": ee === ne,
              onClick: () => {
                Re(ee === ne ? null : ee)
              },
              children: (0, aa.jsx)(AM.c, {
                itemName: ee,
                amount: 0
              })
            })
          }, ee)))
        }), (0, aa.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== ne && (0, aa.jsxs)(aa.Fragment, {
            children: [(0, aa.jsx)(wM.e, {
              text: je[ne]
            }), " \xb7 ", (0, aa.jsx)(wM.e, {
              text: je[ge(ne)]
            })]
          }), null === ne && Me(`${wo}coreRecipeTap`)]
        })]
      })
    }

    function po(ee) {
      var Qe, je;
      let {
        def: le,
        tier: Me,
        itemNames: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), ne = Me > 1 ? Pe(Me - 1) : void 0, Ye = Math.round(2 * le.islandRadius), re = ne ? Math.round(2 * ne.islandRadius) : Ye, oe = Me >= 3 ? Kl(Me) : null;
      return (0, aa.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, aa.jsxs)("ul", {
          className: nM()("Baf2CoreStats", {
            Four: null !== oe
          }),
          children: [(0, aa.jsx)(Po, {
            value: `${Ye}\xd7${Ye}`,
            label: Re(`${wo}coreStatIsland`),
            more: Ye - re
          }), (0, aa.jsx)(Po, {
            value: String(le.machineAllowance),
            label: Re(`${wo}coreStatMachines`),
            more: le.machineAllowance - (null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.machineAllowance) && void 0 !== Qe ? Qe : le.machineAllowance)
          }), (0, aa.jsx)(Po, {
            value: String(le.beltAllowance),
            label: Re(`${wo}coreStatBelts`),
            more: le.beltAllowance - (null !== (je = null === ne || void 0 === ne ? void 0 : ne.beltAllowance) && void 0 !== je ? je : le.beltAllowance)
          }), null !== oe && (0, aa.jsx)(Po, {
            value: String(oe),
            label: Re(`${wo}coreStatStorage`),
            more: oe - (ne ? Kl(Me - 1) : oe)
          })]
        }), le.reward && (0, aa.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aa.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Re(`${wo}coreRewardItem`)
          }), (0, aa.jsx)(fo, {
            item: le.reward,
            itemNames: ae
          })]
        }), le.newDeposits.length > 0 && (0, aa.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, aa.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Re(le.newDeposits.length > 1 ? `${wo}coreRewardDeposits` : `${wo}coreRewardDeposit`)
          }), No(le).map((ee => {
            let [Qe, je] = ee;
            return (0, aa.jsx)(fo, {
              item: Qe,
              itemNames: ae,
              children: je > 1 && ` \xd7${je}`
            }, Qe)
          }))]
        }), le.unlocks.length > 0 && (0, aa.jsx)(mo, {
          items: le.unlocks,
          itemNames: ae
        }), (0, aa.jsx)(co, {
          tier: Me
        })]
      })
    }

    function co(ee) {
      let {
        tier: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), le = eM[Qe];
      if (!le) return null;
      const Me = Dl(Qe, 0, 0).barrierMax !== Dl(Qe - 1, 0, 0).barrierMax;
      return (0, aa.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, aa.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Me ? Xl.Chestplate : Ol,
            amount: 0
          })
        }), je(`${wo}gearPerkLine`, {
          perk: je(`${wo}${le}`)
        })]
      })
    }

    function vo(ee, Qe) {
      return null === ee ? Qe : ee.value
    }

    function So(ee, Qe, je, le) {
      return null === ee || je - ee.atMs >= le ? null : Object.is(ee.value, Qe) ? ee.armed ? null : ee : ee.armed ? ee : {
        ...ee,
        armed: !0
      }
    }

    function ho(ee, Qe) {
      const je = Qe.filter((Qe => {
        var je;
        return !1 !== (null === (je = ee.get(Qe)) || void 0 === je ? void 0 : je.value)
      }));
      for (const [le, Me] of ee) Me.value && !Qe.includes(le) && je.push(le);
      return je
    }

    function Go(ee, Qe) {
      const [je, Me] = (0, le.useState)((() => new Map)), ae = () => {
        Me((Qe => function(ee, Qe, je, le) {
          var Me;
          let ae = null;
          for (const [Re, ne] of ee) {
            const Me = So(ne, Qe(Re), je, le);
            Me !== ne && (ae ??= new Map(ee), null === Me ? ae.delete(Re) : ae.set(Re, Me))
          }
          return null !== (Me = ae) && void 0 !== Me ? Me : ee
        }(Qe, ee, Date.now(), pM.e)))
      };
      (0, le.useEffect)((() => {
        ae()
      }), [Qe]), (0, le.useEffect)((() => {
        if (0 === je.size) return;
        const ee = Math.min(...[...je.values()].map((ee => ee.atMs))),
          Qe = setTimeout(ae, Math.max(0, ee + pM.e - Date.now()) + 1);
        return () => {
          clearTimeout(Qe)
        }
      }), [je, Qe]);
      return [je, (Qe, je) => {
        Me((le => {
          const Me = new Map(le);
          return Me.set(Qe, function(ee, Qe, je) {
            return {
              value: ee,
              atMs: je,
              armed: !Object.is(ee, Qe)
            }
          }(je, ee(Qe), Date.now())), Me
        }))
      }]
    }
    const Fo = "buildAFactory2Game:";

    function go(ee) {
      let {
        message: Qe,
        itemNames: je
      } = ee;
      const Me = wR(),
        {
          t: ae
        } = (0, KM.F)(),
        [Re, ne] = (0, le.useState)(!1),
        [Ye, re] = function(ee) {
          const [Qe, je] = Go((Qe => ee.includes(Qe)), ee);
          return [ho(Qe, ee), je]
        }(Qe.baf2CoreBankPaused),
        oe = new Set(Ye),
        Ke = [...Qe.baf2CoreBanked];
      for (const le of oe) Ke.some((ee => {
        let [Qe] = ee;
        return Qe === le
      })) || Ke.push([le, 0]);
      return 0 === Ke.length ? null : (0, aa.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, aa.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Re,
          onClick: () => {
            ne(!Re)
          },
          children: [(0, aa.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: ae(`${Fo}coreBankedLater`)
          }), (0, aa.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Ke.map((ee => {
              let [Qe, je] = ee;
              const le = oe.has(Qe);
              return (0, aa.jsxs)("span", {
                className: nM()({
                  Paused: le
                }),
                title: le ? ae(`${Fo}coreBankPausedTag`) : void 0,
                children: [(0, aa.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, aa.jsx)(AM.c, {
                    itemName: Qe,
                    amount: 0
                  })
                }), je, le && (0, aa.jsx)(iM.e, {
                  name: "pause"
                })]
              }, Qe)
            }))
          }), (0, aa.jsx)(iM.e, {
            name: Re ? "angle-up" : "angle-down"
          })]
        }), Re && (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)("ul", {
            children: Ke.map((ee => {
              let [Qe, le] = ee;
              const Re = oe.has(Qe);
              return (0, aa.jsxs)("li", {
                children: [(0, aa.jsxs)(fo, {
                  item: Qe,
                  itemNames: je,
                  children: [(0, aa.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: le
                  }), Re && (0, aa.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: ae(`${Fo}coreBankPausedTag`)
                  })]
                }), (0, aa.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, aa.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === le,
                    onClick: () => {
                      Me.send(pe, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Qe,
                        baf2CoreAmount: le
                      })
                    },
                    children: ae(`${Fo}coreTake`)
                  }), (0, aa.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Me.send(pe, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Qe
                      }), re(Qe, !Re)
                    },
                    children: ae(Re ? `${Fo}coreBankResume` : `${Fo}coreBankStop`)
                  })]
                })]
              }, Qe)
            }))
          }), (0, aa.jsx)("p", {
            className: "Baf2CoreHint",
            children: ae(`${Fo}coreBankNote`)
          })]
        })]
      })
    }
    const to = "buildAFactory2Game:";

    function Bo(ee) {
      const Qe = Math.max(0, Math.floor(ee));
      return `${Math.floor(Qe/60)}:${String(Qe%60).padStart(2,"0")}`
    }

    function zo(ee) {
      let {
        item: Qe
      } = ee;
      return (0, aa.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, aa.jsx)(AM.c, {
          itemName: Qe,
          amount: 0
        })
      })
    }

    function Lo() {
      return (0, aa.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, aa.jsx)(iM.e, {
          name: "bolt"
        })
      })
    }

    function To(ee) {
      let {
        charge: Qe,
        hint: je,
        itemNames: le
      } = ee;
      const Me = wR(),
        {
          t: ae
        } = (0, KM.F)(),
        [Re, ne, Ye, re, oe, Ke, ie] = Qe,
        [Ae, we] = function(ee) {
          var Qe;
          const [je, le] = Go((() => ee), ee);
          return [vo(null !== (Qe = je.get("")) && void 0 !== Qe ? Qe : null, ee), ee => {
            le("", ee)
          }]
        }(ie),
        fe = Ae === ie ? Ke : !Ae,
        Ne = re >= oe,
        Pe = Re.find((ee => {
          let [, Qe, je] = ee;
          return je < .9 * Qe
        }));
      let me = `${to}coreChargeWaiting`,
        ce = {};
      return Ne ? me = `${to}coreChargeDone` : Ae ? me = `${to}coreChargeStopped` : fe && je ? (me = `${to}${je[0]}`, ce = {
        item: (0, IM.h)(ae, je[1])
      }) : fe && Pe ? (me = `${to}coreChargeShort`, ce = {
        item: (0, IM.h)(ae, Pe[0])
      }) : fe && ne > 0 && !Ye ? me = `${to}coreChargePower` : fe && (me = `${to}coreChargeRunning`), (0, aa.jsxs)("div", {
        className: nM()("Baf2CoreCharge", {
          Waiting: !fe && !Ne,
          Done: Ne
        }),
        children: [(0, aa.jsxs)("h4", {
          children: [ae(`${to}coreChargeTitle`), (0, aa.jsx)("span", {
            children: ae(`${to}coreChargeProgress`, {
              done: Bo(re),
              need: Bo(oe)
            })
          })]
        }), (0, aa.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, aa.jsx)("div", {
            style: {
              width: 100 * Math.min(re, oe) / oe + "%"
            }
          })
        }), (0, aa.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Re.map((ee => {
            var Qe;
            let [je, Me, Re] = ee;
            const ne = Re >= .9 * Me;
            return (0, aa.jsxs)("li", {
              className: nM()({
                Done: ne,
                Short: fe && !ne
              }),
              children: [(0, aa.jsx)(zo, {
                item: je
              }), (0, aa.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, aa.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aa.jsx)(wM.e, {
                    text: null !== (Qe = le[je]) && void 0 !== Qe ? Qe : je
                  }), (0, aa.jsx)("span", {
                    children: ae(`${to}coreChargeItem`, {
                      now: String(Re),
                      need: String(Me)
                    })
                  })]
                }), (0, aa.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, aa.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Re/Me)}%`
                    }
                  })
                })]
              })]
            }, je)
          })), ne > 0 && (0, aa.jsxs)("li", {
            className: nM()("Baf2CoreChargePower", {
              Short: fe && !Ye
            }),
            children: [(0, aa.jsx)(Lo, {}), (0, aa.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aa.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aa.jsx)("span", {
                  children: ae(`${to}coreChargePowerRow`, {
                    power: MQ(ne)
                  })
                })
              })
            })]
          })]
        }), (0, aa.jsx)("p", {
          className: "Baf2CoreHint",
          children: ae(me, ce)
        }), !Ne && (fe || Ae) && (0, aa.jsx)("button", {
          type: "button",
          className: nM()("Baf2CoreChargeToggle", {
            Stopped: Ae
          }),
          onClick: () => {
            Me.send(pe, {
              baf2CoreAction: "chargePause"
            }), we(!Ae)
          },
          children: ae(Ae ? `${to}coreChargeRestart` : `${to}coreChargeStop`)
        })]
      })
    }

    function Uo(ee) {
      let {
        charge: Qe,
        reached: je,
        itemNames: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)();
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2CoreCharge", {
          Done: je
        }),
        children: [(0, aa.jsxs)("h4", {
          children: [Me(`${to}coreChargeTitle`), (0, aa.jsx)("span", {
            children: Me(`${to}coreChargeSpecTime`, {
              time: Bo(Qe.seconds)
            })
          })]
        }), (0, aa.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Qe.items.map((ee => {
            var Qe;
            let {
              item: ae,
              amount: Re
            } = ee;
            return (0, aa.jsxs)("li", {
              className: nM()({
                Done: je
              }),
              children: [(0, aa.jsx)(zo, {
                item: ae
              }), (0, aa.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, aa.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, aa.jsx)(wM.e, {
                    text: null !== (Qe = le[ae]) && void 0 !== Qe ? Qe : ae
                  }), (0, aa.jsx)("span", {
                    children: Me(`${to}coreChargeSpecItem`, {
                      need: String(Re)
                    })
                  })]
                })
              })]
            }, ae)
          })), Qe.powerPerS > 0 && (0, aa.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, aa.jsx)(Lo, {}), (0, aa.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, aa.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, aa.jsx)("span", {
                  children: Me(`${to}coreChargePowerRow`, {
                    power: MQ(Qe.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const qo = "buildAFactory2Game:";

    function Jo(ee) {
      let {
        def: Qe,
        reached: je,
        banked: le,
        itemNames: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)();
      return (0, aa.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Qe.cost.map((ee => {
          let {
            item: Qe,
            amount: Re
          } = ee;
          const ne = je ? 0 : le(Qe);
          return (0, aa.jsx)("li", {
            children: (0, aa.jsx)(fo, {
              item: Qe,
              itemNames: Me,
              children: (0, aa.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: ne > 0 ? ae(`${qo}coreBankedFor`, {
                  amount: String(ne),
                  total: String(Re)
                }) : `\xd7${Re}`
              })
            })
          }, Qe)
        }))
      })
    }

    function Wo(ee, Qe) {
      if (Qe >= oe()) return ee(`${qo}coreMaxTier`);
      const je = re[Qe + 1];
      return je && !je.startsWith("upgradeCore") ? ee(`${qo}coreGateQuest`, {
        quest: ee(`${qo}quest_${je}`)
      }) : ee(`${qo}coreGateClosed`)
    }

    function Co() {
      const {
        t: ee
      } = (0, KM.F)(), Qe = wR(), je = (0, le.useRef)(null), Me = (0, le.useRef)(Date.now());
      return vr(!0, je), (0, aa.jsx)("div", {
        ref: je,
        className: "Baf2CoreGrow",
        children: (0, aa.jsx)(jR.t, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Me.current >= 600 && Qe.send(pe, {
              baf2CoreAction: "submit"
            })
          },
          children: ee(`${qo}coreGrow`)
        })
      })
    }

    function yo(ee) {
      let {
        message: Qe,
        itemNames: je,
        next: le
      } = ee;
      const Me = wR(),
        {
          t: ae
        } = (0, KM.F)(),
        Re = Qe.baf2CoreTier,
        ne = Qe.baf2CoreReady,
        Ye = Qe.baf2CoreNeeds.filter((ee => {
          let [, Qe, je, le] = ee;
          return le > 0 && Qe < je
        })),
        re = Qe.baf2CoreNeeds.every((ee => {
          let [, Qe, je] = ee;
          return Qe >= je
        })),
        oe = Qe.baf2CoreKeep;
      return (0, aa.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [ne && (0, aa.jsx)(Co, {}), (0, aa.jsx)("h3", {
            children: ae(`${qo}coreBring`)
          }), (0, aa.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Qe.baf2CoreNeeds.map((ee => {
              let [Qe, le, Re, ne] = ee;
              return (0, aa.jsxs)("li", {
                className: nM()({
                  Done: le >= Re
                }),
                children: [(0, aa.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, aa.jsx)(AM.c, {
                    itemName: Qe,
                    amount: 0
                  })
                }), (0, aa.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, aa.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, aa.jsx)(wM.e, {
                      text: je[Qe]
                    }), (0, aa.jsxs)("span", {
                      children: [le, "/", Re]
                    })]
                  }), (0, aa.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, aa.jsx)("div", {
                      style: {
                        width: 100 * le / Re + "%"
                      }
                    }), ne > 0 && (0, aa.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * ne / Re + "%"
                      }
                    })]
                  })]
                }), ne > 0 && le < Re && (0, aa.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Me.send(pe, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Qe
                    })
                  },
                  children: ae(`${qo}coreDeposit`, {
                    amount: String(ne)
                  })
                })]
              }, Qe)
            }))
          }), Qe.baf2CoreCharge && (0, aa.jsx)(To, {
            charge: Qe.baf2CoreCharge,
            hint: Qe.baf2CoreChargeHint,
            itemNames: je
          }), !ne && Ye.length > 1 && (0, aa.jsx)(jR.t, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Me.send(pe, {
                baf2CoreAction: "submit"
              })
            },
            children: ae(`${qo}coreHandOver`)
          }), !ne && void 0 !== oe && (0, aa.jsx)("p", {
            className: "Baf2CoreHint",
            children: ae(`${qo}coreKeepRest`, {
              item: (0, IM.h)(ae, oe)
            })
          }), !ne && !re && 0 === Ye.length && void 0 === oe && (0, aa.jsx)("p", {
            className: "Baf2CoreHint",
            children: ae(`${qo}coreNothingHeld`)
          }), (0, aa.jsx)(go, {
            message: Qe,
            itemNames: je
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aa.jsx)("h3", {
            children: ae(`${qo}coreRewards`)
          }), (0, aa.jsx)(po, {
            def: le,
            tier: Re + 1,
            itemNames: je
          })]
        })]
      })
    }

    function Io(ee) {
      let {
        message: Qe,
        itemNames: je,
        shown: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), ae = Qe.baf2CoreTier, Re = Pe(le), ne = le <= ae, Ye = new Map(Qe.baf2CoreBanked), re = !me(ae, ce(Qe)) && le === ae;
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2CoreBody", {
          Locked: !ne
        }),
        children: [(0, aa.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aa.jsx)("h3", {
            children: Me(ne ? `${qo}coreItTook` : `${qo}coreItNeeds`)
          }), 0 === Re.cost.length && (0, aa.jsx)("p", {
            className: "Baf2CoreHint",
            children: Me(`${qo}coreTierStart`)
          }), Re.cost.length > 0 && (0, aa.jsx)(Jo, {
            def: Re,
            reached: ne,
            banked: ee => {
              var Qe;
              return function(ee, Qe, je, le) {
                let Me = ee;
                for (let Re = Qe + 2; Re <= je; Re++) {
                  var ae;
                  const ee = Pe(Re).cost.find((ee => ee.item === le)),
                    Qe = Math.min(Me, null !== (ae = null === ee || void 0 === ee ? void 0 : ee.amount) && void 0 !== ae ? ae : 0);
                  if (Re === je) return Qe;
                  Me -= Qe
                }
                return 0
              }(null !== (Qe = Ye.get(ee)) && void 0 !== Qe ? Qe : 0, ae, le, ee)
            },
            itemNames: je
          }), Re.charge && (0, aa.jsx)(Uo, {
            charge: Re.charge,
            reached: ne,
            itemNames: je
          }), re && (0, aa.jsxs)(aa.Fragment, {
            children: [(0, aa.jsx)("p", {
              className: "Baf2CoreHint",
              children: Wo(Me, ae)
            }), (0, aa.jsx)(go, {
              message: Qe,
              itemNames: je
            })]
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, aa.jsx)("h3", {
            children: Me(ne ? `${qo}coreGave` : `${qo}coreLockedRewards`)
          }), (0, aa.jsx)(po, {
            def: Re,
            tier: le,
            itemNames: je
          })]
        })]
      })
    }

    function Ho(ee, Qe) {
      const {
        key: je,
        params: le
      } = Ae(Qe - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ee(`${qo}${je}`, le)
    }
    const so = "buildAFactory2Game:",
      bo = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      ko = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Oo(ee) {
      let {
        view: Qe,
        close: je,
        askIslands: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), [Re, ne] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        if (!Re) return;
        const ee = window.setTimeout((() => {
          ne(!1)
        }), pM.e);
        return () => {
          window.clearTimeout(ee)
        }
      }), [Re]);
      const {
        message: Ye,
        itemNames: re
      } = Qe, oe = Ye.baf2CoreTier, Ke = Pe(oe), ie = me(oe, ce(Ye)), [fe, Ne] = Ye.baf2CoreMachines, [pe, ve] = Ye.baf2CoreBelts, Se = Ye.baf2CoreStorage, he = Ye.baf2CoreReady, [Ge, Fe] = (0, le.useState)(null), ge = (null === Ge || void 0 === Ge ? void 0 : Ge.at) === oe && Ge.ready === he ? Ge.tier : ie ? oe + 1 : oe;
      let te = "coreTierLocked";
      ge <= oe ? te = "coreTierReached" : ge === oe + 1 && (te = "coreTierNext");
      const Be = ae(`${so}${Pe(ge).nameKey}`),
        ze = ge === oe + 1 ? ie : null,
        Le = Ae(ge, {
          tier: te,
          stage: bo[te],
          atomic: ko[te]
        }),
        Te = ae(`${so}${Le.key}`, {
          ...Le.params,
          name: Be
        }),
        Ue = Ae(oe, we),
        qe = ae(`${so}${Ue.key}`, {
          ...Ue.params,
          name: ae(`${so}${Ke.nameKey}`)
        });
      return (0, aa.jsx)(QR.d, {
        close: je,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2CoreTitle",
                children: ae(`${so}coreTitle`)
              }), void 0 !== Ye.baf2CoreIslandName && (0, aa.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Ye.baf2CoreIslandName
              }), (0, aa.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, aa.jsx)("span", {
                  children: qe
                }), (0, aa.jsx)("span", {
                  className: nM()({
                    Full: fe >= Ne
                  }),
                  children: ae(`${so}coreMachineCount`, {
                    amount: String(fe),
                    total: String(Ne)
                  })
                }), (0, aa.jsx)("span", {
                  className: nM()({
                    Full: pe >= ve
                  }),
                  children: ae(`${so}coreBeltCount`, {
                    amount: String(pe),
                    total: String(ve)
                  })
                }), void 0 !== Se && (0, aa.jsx)("span", {
                  className: nM()({
                    Full: Se[0] >= Se[1]
                  }),
                  children: ae(`${so}coreStorageCount`, {
                    amount: String(Se[0]),
                    total: String(Se[1])
                  })
                })]
              })]
            }), (0, aa.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Ye.baf2CoreIslands && (0, aa.jsx)(jR.i, {
                className: "Baf2CoreIslandsButton",
                disabled: Re,
                onClick: () => {
                  ne(!0), Me()
                },
                children: ae(`${so}islandsOpenButton`)
              }), (0, aa.jsx)(jR.p, {
                onClick: je
              })]
            })]
          }), (0, aa.jsx)(Ao, {
            tier: oe,
            shown: ge,
            UA: ee => {
              Fe({
                tier: ee,
                at: oe,
                ready: he
              })
            }
          }), (0, aa.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Te, ge > oe + 1 && (0, aa.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Ho(ae, ge)
            })]
          }), 6 === ge && ge > oe && (0, aa.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ae(`${so}coreStagesNote`)
          }), 11 === ge && ge > oe && (0, aa.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ae(`${so}coreAtomicNote`)
          }), ze && (0, aa.jsx)(yo, {
            message: Ye,
            itemNames: re,
            next: ze
          }), !ze && (0, aa.jsx)(Io, {
            message: Ye,
            itemNames: re,
            shown: ge
          })]
        })
      })
    }
    const Xo = {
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
    const xo = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: dM,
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

    function Eo(ee) {
      return ee.baf2DropCometOreOnly ? "dropCometOre" : ee.baf2DropCometIsotope ? "seed" === ee.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Vo(ee) {
      let {
        message: Qe,
        quests: je,
        close: Me,
        leave: ae
      } = ee;
      const Re = wR(),
        {
          t: ne
        } = (0, KM.F)(),
        Ye = (0, Lr.f)(cM, je.get()),
        re = function(ee) {
          var Qe;
          if (!ze(ee.tutorial)) return null;
          const je = ee.rows.find((ee => ee.current)),
            le = je ? Xo[je.key] : void 0;
          return null !== (Qe = null !== le && void 0 !== le ? le : ee.side ? Xo[ee.side.row.key] : void 0) && void 0 !== Qe ? Qe : null
        }(Ye),
        oe = null === Ye.tier || XM(Ye.tier),
        Ke = oe ? xo : xo.filter((ee => {
          let {
            item: Qe
          } = ee;
          return Qe !== dM
        })),
        [ie, Ae] = (0, le.useState)(null),
        we = null !== ie && void 0 !== ie ? ie : !Qe.baf2DropFoundSalvage && oe,
        fe = Qe.baf2DropRuinDistance,
        Ne = Qe.baf2DropComet,
        Pe = Qe.baf2DropOldWorks,
        me = Qe.baf2DropGrove,
        pe = function(ee) {
          return 2 + Number(void 0 !== ee.baf2DropComet) + Number(!!ee.baf2DropOwedComet || void 0 !== ee.baf2DropOwedWaitMinutes) + Number(void 0 !== ee.baf2DropDigDistance) + Number(void 0 !== ee.baf2DropOldWorks) + Number(void 0 !== ee.baf2DropGrove)
        }(Qe),
        ce = ee => {
          Re.send("baf2Drop", {
            baf2DropTo: ee
          }), ae()
        };
      let ve = ne("buildAFactory2Game:dropRuinNone");
      if (null !== fe) {
        let ee = Qe.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Qe.baf2DropRuinOldWorks && (ee = "dropRuinOldWorks");
        const je = void 0 === Qe.baf2DropRuinCluster ? ne("buildAFactory2Game:dropRuinOpen") : ne("buildAFactory2Game:dropRuinCluster", {
          count: String(Qe.baf2DropRuinCluster)
        });
        ve = `${ne(`buildAFactory2Game:${ee}`,{distance:String(fe)})} ${je}`
      }
      let Se = ne("buildAFactory2Game:dropBelowDescription");
      void 0 !== Qe.baf2DropBelowLook && (Se = ne("buildAFactory2Game:dropBelowLook", {
        look: ne(Qe.baf2DropBelowLook)
      }));
      const he = "buildAFactory2Game:wildsRegion_survivorGrove" === Qe.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Ge = la(ne, 60 * function(ee) {
          const [Qe, je] = (0, le.useState)((() => Date.now())), [Me, ae] = (0, le.useState)(Qe);
          return (0, le.useEffect)((() => {
            const ee = Date.now();
            je(ee), ae(ee)
          }), [ee]), (0, le.useEffect)((() => {
            const ee = window.setInterval((() => {
              ae(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ee)
            }
          }), []), Math.max(1, ee.baf2DropRenewMinutes - Math.floor((Me - Qe) / 6e4))
        }(Qe)),
        Fe = function(ee, Qe, je) {
          return "ruin" === ee && !je || "owed" === ee && !Qe.baf2DropOwedComet ? null : ee
        }(re, Qe, null !== fe),
        ge = function(ee) {
          for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
          return nM()("Baf2DropTile", ...je, {
            Wanted: Fe === ee
          })
        };
      return (0, aa.jsx)(QR.d, {
        close: Me,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, aa.jsxs)("section", {
          className: nM()("Baf2Panel Baf2DropMap", {
            Many: pe >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: ne("buildAFactory2Game:dropMapTitle")
              }), (0, aa.jsx)("p", {
                children: ne("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, aa.jsx)(jR.p, {
              onClick: Me
            })]
          }), (0, aa.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Ne && (0, aa.jsxs)(jR.G, {
              className: ge("comet", "Baf2DropComet"),
              onClick: () => {
                ce("comet")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropComet")
              }), (0, aa.jsx)("span", {
                children: ne(`buildAFactory2Game:${Eo(Qe)}`, {
                  distance: String(Ne)
                })
              })]
            }), Qe.baf2DropOwedComet && (0, aa.jsxs)(jR.G, {
              className: ge("owed", "Baf2DropComet"),
              onClick: () => {
                ce("owed")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropOwedComet")
              }), (0, aa.jsx)("span", {
                children: Qe.baf2DropOwedIsotope ? ne("buildAFactory2Game:dropOwedIsotopeDescription") : ne("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Qe.baf2DropOwedWaitMinutes && (0, aa.jsxs)(jR.G, {
              className: ge("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropOwedComet")
              }), (0, aa.jsx)("span", {
                children: ne("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Qe.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, aa.jsxs)(jR.i, {
              className: ge("below"),
              onClick: () => {
                ce("below")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropBelow")
              }), (0, aa.jsx)("span", {
                children: Se
              })]
            }), void 0 !== Qe.baf2DropDigDistance && (0, aa.jsxs)(jR.w, {
              className: ge("dig"),
              onClick: () => {
                ce("dig")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropDig")
              }), (0, aa.jsx)("span", {
                children: ne("buildAFactory2Game:dropDigDescription", {
                  distance: String(Qe.baf2DropDigDistance),
                  y: ja(Qe.baf2DropDigY)
                })
              })]
            }), void 0 !== me && (0, aa.jsxs)(jR.w, {
              className: ge("grove", "Baf2DropGrove"),
              onClick: () => {
                ce("grove")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropGrove")
              }), (0, aa.jsx)("span", {
                children: ne(`buildAFactory2Game:${he}`, {
                  distance: String(me)
                })
              })]
            }), (0, aa.jsxs)(jR.t, {
              className: ge("ruin"),
              disabled: null === fe,
              onClick: () => {
                ce("ruin")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropRuin")
              }), (0, aa.jsx)("span", {
                children: ve
              })]
            }), void 0 !== Pe && (0, aa.jsxs)(jR.T, {
              className: ge("works"),
              onClick: () => {
                ce("works")
              },
              children: [(0, aa.jsx)("strong", {
                children: ne("buildAFactory2Game:dropOldWorks")
              }), (0, aa.jsx)("span", {
                children: ne("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Pe)
                })
              })]
            })]
          }), (0, aa.jsx)("p", {
            className: "Baf2DropRenew",
            children: ne("buildAFactory2Game:dropRenew", {
              time: Ge
            })
          }), (0, aa.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: we,
            onToggle: ee => {
              ee.currentTarget.open !== we && Ae(ee.currentTarget.open)
            },
            children: [(0, aa.jsx)("summary", {
              children: ne("buildAFactory2Game:dropSalvageWhat")
            }), (0, aa.jsx)("p", {
              children: ne("buildAFactory2Game:dropSalvageIntro")
            }), (0, aa.jsx)("ul", {
              children: Ke.map((ee => {
                let {
                  item: Qe,
                  nameKey: je,
                  useKey: le,
                  params: Me
                } = ee;
                return (0, aa.jsxs)("li", {
                  children: [(0, aa.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, aa.jsx)(AM.c, {
                      itemName: Qe,
                      amount: 0
                    })
                  }), (0, aa.jsxs)("span", {
                    children: [(0, aa.jsx)("strong", {
                      children: ne(je)
                    }), ": ", ne(le, Me)]
                  })]
                }, Qe)
              }))
            })]
          })]
        })
      })
    }
    const uo = "buildAFactory2Game:";

    function Zo(ee, Qe) {
      return ee.sendIslandEdit(jQ, {
        baf2CoopAction: "leave",
        baf2IslandId: Qe.baf2IslandId
      })
    }

    function Do(ee) {
      let {
        card: Qe,
        canRename: je,
        done: Me,
        t: ae
      } = ee;
      const Re = wR(),
        [ne, Ye] = (0, le.useState)(Qe.baf2IslandName),
        re = uY(ne),
        oe = "" === re || ZY(re),
        Ke = () => {
          !oe && je && (re !== Qe.baf2IslandName ? Me(Re.sendIslandEdit(QQ, {
            baf2IslandsAction: "rename",
            baf2IslandId: Qe.baf2IslandId,
            baf2IslandName: re
          })) : Me(null))
        },
        ie = () => {
          Me(null)
        };
      return (0, aa.jsxs)("div", {
        className: "Baf2IslandForm",
        ...pr(ie),
        children: [(0, aa.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [ae(`${uo}islandsRenameLabel`), (0, aa.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ne,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cr,
            onChange: ee => {
              Ye(ee.target.value)
            },
            ...mr(Ke, ie)
          })]
        }), "" === re && (0, aa.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ae(`${uo}islandsRenameEmpty`)
        }), ZY(re) && (0, aa.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ae(`${uo}islandsNameReserved`)
        }), (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aa.jsx)(jR.w, {
            disabled: oe || !je,
            onClick: Ke,
            children: ae(`${uo}islandsRenameSave`)
          }), (0, aa.jsx)(jR.i, {
            onClick: ie,
            children: ae(`${uo}islandsCancel`)
          })]
        })]
      })
    }

    function eK(ee) {
      let {
        card: Qe,
        canDelete: je,
        done: Me,
        t: ae
      } = ee;
      const Re = wR(),
        [ne, Ye] = (0, le.useState)(""),
        re = function(ee, Qe) {
          return uY(ee).toLowerCase() === uY(Qe).toLowerCase()
        }(ne, Qe.baf2IslandName),
        oe = () => {
          re && je && Me(Re.sendIslandEdit(QQ, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Qe.baf2IslandId
          }))
        },
        Ke = () => {
          Me(null)
        },
        ie = Yr("name"),
        [Ae, we = ""] = ae(`${uo}islandsDeleteConfirm`, {
          name: ie
        }).split(ie);
      return (0, aa.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...pr(Ke),
        children: [(0, aa.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, aa.jsxs)("span", {
            children: [Ae, (0, aa.jsx)("strong", {
              children: Qe.baf2IslandName
            }), we]
          }), (0, aa.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: ne,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cr,
            onChange: ee => {
              Ye(ee.target.value)
            },
            ...mr(oe, Ke)
          })]
        }), wr(Qe) && (0, aa.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ae(`${uo}islandsDeleteLeftBack`)
        }), (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, aa.jsx)(jR.T, {
            disabled: !re || !je,
            onClick: oe,
            children: ae(`${uo}islandsDeleteForGood`)
          }), (0, aa.jsx)(jR.i, {
            onClick: Ke,
            children: ae(`${uo}islandsCancel`)
          })]
        })]
      })
    }

    function QK(ee) {
      let {
        members: Qe,
        t: je
      } = ee;
      const le = Qe.length;
      return (0, aa.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, aa.jsxs)("span", {
          children: [1 === le ? je(`${uo}islandsPlayersOne`) : je(`${uo}islandsPlayers`, {
            count: String(le)
          }), " "]
        }), Qe.map(((ee, Qe) => (0, aa.jsxs)("span", {
          className: nM()("Baf2IslandMember", {
            Here: ee.baf2MemberHere
          }),
          title: ee.baf2MemberHere ? je(`${uo}islandsPlayerHere`) : void 0,
          children: [ee.baf2MemberName, Qe < le - 1 ? ", " : ""]
        }, ee.baf2MemberKey)))]
      })
    }

    function jK(ee) {
      let {
        card: Qe,
        answered: je,
        nowMs: Me,
        t: ae
      } = ee;
      const Re = wR(),
        [ne, Ye] = (0, le.useState)(new Map),
        re = wr(Qe);
      if (!re) return null;
      return (0, aa.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, aa.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ae(`${uo}islandsLeftTitle`)
        }), (0, aa.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: re.left.map((ee => {
            const le = ee.baf2LeftKey,
              oe = Nr(ne.get(le), je, Me),
              Ke = function(ee) {
                return 1 === ee ? [`${XY}islandsLeftItemsOne`] : [`${XY}islandsLeftItems`, {
                  count: String(ee)
                }]
              }(ee.baf2LeftItems);
            return (0, aa.jsx)("li", {
              className: nM()("Baf2IslandPerson", {
                Pending: oe
              }),
              children: (0, aa.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aa.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2LeftName
                }), (0, aa.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ae(Ke[0], Ke[1])
                }), re.claim && (0, aa.jsx)(jR.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: oe,
                  onClick: () => {
                    (ee => {
                      const je = Re.sendIslandEdit(jQ, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Qe.baf2IslandId,
                        baf2LeftKey: ee
                      });
                      Ye((Qe => new Map(Qe).set(ee, {
                        atMs: Date.now(),
                        answer: je
                      })))
                    })(le)
                  },
                  children: ae(`${uo}islandsClaim`)
                })]
              })
            }, le)
          }))
        }), re.goThere && (0, aa.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ae(`${uo}islandsClaimGoThere`)
        })]
      })
    }

    function lK(ee) {
      let {
        card: Qe,
        view: je,
        blocked: Me,
        maxIslands: ae,
        answered: Re,
        nowMs: ne,
        done: Ye,
        openSocial: re,
        t: oe
      } = ee;
      const Ke = wR(),
        [ie, Ae] = (0, le.useState)(new Map),
        [we, fe] = (0, le.useState)(new Map),
        [Ne, Pe] = (0, le.useState)(null),
        me = (0, le.useRef)(null);
      Gr(me);
      const pe = Qe.baf2IslandId,
        ce = Qe.baf2IslandCoop,
        ve = null !== ce && void 0 !== ce && ce.baf2CoopMembers.some((ee => ee.baf2MemberKey === Ne)) ? Ne : null,
        Se = function(ee, Qe) {
          const je = ee.baf2IslandCoop;
          return je && fr(je) || null !== Qe ? void 0 : ee.baf2IslandInvitable
        }(Qe, Me),
        he = function(ee, Qe) {
          const je = ee.baf2IslandCoop;
          return je && fr(je) ? {
            key: `${XY}islandsCoopFull`,
            params: {
              max: String(je.baf2CoopMax)
            }
          } : void 0 !== ee.baf2IslandInvitable && null === Qe || je && !je.baf2CoopManageHere ? null : "degraded" === Qe || "stuck" === Qe ? {
            key: `${XY}islandsInviteNotLoaded`
          } : null === Qe || function(ee) {
            return "notHome" === ee || "wilds" === ee || "visiting" === ee
          }(Qe) || jr(Qe) ? {
            key: `${XY}islandsInviteGoThere`
          } : {
            key: `${XY}islandsInviteBusy`
          }
        }(Qe, Me),
        Ge = () => {
          var ee;
          Pe(null), null === (ee = me.current) || void 0 === ee || ee.focus()
        };
      return (0, aa.jsxs)("div", {
        ref: me,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...pr(null === ve ? Ye : Ge),
        children: [ce && (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: oe(`${uo}islandsPlayersTitle`, {
              count: String(ce.baf2CoopMembers.length),
              max: String(ce.baf2CoopMax)
            })
          }), (0, aa.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: ce.baf2CoopMembers.map(((ee, Qe) => {
              const le = ee.baf2MemberKey,
                Me = Nr(ie.get(le), Re, ne);
              return (0, aa.jsxs)("li", {
                className: nM()("Baf2IslandPerson", {
                  Pending: Me
                }),
                children: [(0, aa.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, aa.jsx)("span", {
                    className: nM()("Baf2IslandPersonName", {
                      Here: ee.baf2MemberHere
                    }),
                    children: ee.baf2MemberName
                  }), ee.baf2MemberHere && (0, aa.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: oe(`${uo}islandsPlayerHere`)
                  }), 0 === Qe && (0, aa.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: oe(`${uo}islandsPlayerOwner`)
                  }), je.remove && Qe > 0 && !Me && ve !== le && (0, aa.jsx)(jR.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ee;
                      Pe(le), null === (ee = me.current) || void 0 === ee || ee.focus()
                    },
                    children: oe(`${uo}islandsRemove`)
                  })]
                }), ve === le && (0, aa.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, aa.jsx)("p", {
                    children: rr(oe, `${uo}islandsRemoveConfirm`, {
                      player: ee.baf2MemberName
                    })
                  }), (0, aa.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, aa.jsx)(jR.T, {
                      onClick: () => {
                        (ee => {
                          const Qe = Ke.sendIslandEdit(jQ, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: pe,
                            baf2MemberKey: ee.baf2MemberKey
                          });
                          Ae((je => new Map(je).set(ee.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Qe
                          }))), Ge()
                        })(ee)
                      },
                      children: oe(`${uo}islandsRemoveYes`)
                    }), (0, aa.jsx)(jR.i, {
                      onClick: Ge,
                      children: oe(`${uo}islandsCancel`)
                    })]
                  })]
                })]
              }, le)
            }))
          })]
        }), (void 0 !== Se || null !== he) && (0, aa.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: oe(`${uo}islandsInviteTitle`)
        }), !ce && (void 0 !== Se || null !== he) && (0, aa.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: oe(`${uo}islandsInviteShareNote`)
        }), 0 === (null === Se || void 0 === Se ? void 0 : Se.length) && (0, aa.jsx)(MK, {
          openSocial: re,
          t: oe
        }), void 0 !== Se && Se.length > 0 && (0, aa.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Se.map((ee => {
            const Qe = !0 === ee.baf2InvitableSent || Nr(we.get(ee.baf2InvitableId), Re, ne);
            return (0, aa.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, aa.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, aa.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2InvitableName
                }), ee.baf2InvitableFull && !Qe && (0, aa.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: oe(`${uo}islandsInviteTheirFull`, {
                    max: String(ae)
                  })
                }), (Qe || !ee.baf2InvitableFull) && (0, aa.jsx)(jR.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: Qe,
                  onClick: () => {
                    (ee => {
                      const Qe = Ke.sendIslandEdit(jQ, {
                        baf2CoopAction: "invite",
                        baf2IslandId: pe,
                        baf2InvitableId: ee
                      });
                      fe((je => new Map(je).set(ee, {
                        atMs: Date.now(),
                        answer: Qe
                      })))
                    })(ee.baf2InvitableId)
                  },
                  children: oe(Qe ? `${uo}islandsInvited` : `${uo}islandsInvite`)
                })]
              })
            }, ee.baf2InvitableId)
          }))
        }), he && (0, aa.jsx)(tr, {
          note: he,
          t: oe
        }), (0, aa.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aa.jsx)(jR.i, {
            onClick: Ye,
            children: oe(`${uo}islandsDone`)
          })
        })]
      })
    }

    function MK(ee) {
      let {
        openSocial: Qe,
        t: je
      } = ee;
      return (0, aa.jsxs)(aa.Fragment, {
        children: [(0, aa.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: je(Qe ? `${uo}islandsInviteNobody` : `${uo}islandsInviteNobodyGuest`)
        }), Qe && (0, aa.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, aa.jsx)(jR.i, {
            onClick: Qe,
            children: je("socialBar:social")
          })
        })]
      })
    }

    function aK(ee) {
      let {
        className: Qe,
        text: je,
        ConfirmButton: Me,
        confirmLabel: ae,
        canConfirm: Re,
        send: ne,
        done: Ye,
        t: re
      } = ee;
      const oe = (0, le.useRef)(null);
      Gr(oe);
      const Ke = () => {
        Ye(null)
      };
      return (0, aa.jsxs)("div", {
        ref: oe,
        tabIndex: -1,
        className: nM()("Baf2IslandForm", Qe),
        ...pr(Ke),
        children: [(0, aa.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: je
        }), (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aa.jsx)(Me, {
            disabled: !Re,
            onClick: () => {
              Re && Ye(ne())
            },
            children: ae
          }), (0, aa.jsx)(jR.i, {
            onClick: Ke,
            children: re(`${uo}islandsCancel`)
          })]
        })]
      })
    }

    function RK(ee) {
      return "hidden" !== ee
    }

    function nK(ee) {
      var Qe, je;
      let {
        card: Me,
        keepOwn: ae,
        blocked: Re,
        maxIslands: ne,
        serverNowMs: Ye,
        nowMs: re,
        actions: oe,
        full: Ke,
        waits: ie,
        answered: Ae,
        mode: we,
        setMode: fe,
        pending: Ne,
        onSent: Pe,
        switchTo: me,
        leave: pe,
        coopOn: ce,
        openSocial: ve,
        t: Se
      } = ee;
      const he = wR(),
        Ge = Me.baf2IslandActive,
        Fe = Ge ? null : function(ee, Qe) {
          if (ee <= 0) return null;
          const je = Qe - ee;
          if (je < ZM) return [`${XY}islandsPlayedJustNow`];
          if (je < xY) return [`${XY}islandsPlayedMinutes`, {
            minutes: String(Math.floor(je / ZM))
          }];
          if (je < EY) return [`${XY}islandsPlayedHours`, {
            hours: String(Math.floor(je / xY))
          }];
          const le = Math.floor(je / EY);
          return 1 === le ? [`${XY}islandsPlayedDay`] : [`${XY}islandsPlayedDays`, {
            days: String(le)
          }]
        }(Me.baf2IslandLastPlayedMs, Ye),
        ge = void 0 === (te = Me.baf2IslandItems) ? null : 0 === te ? [`${XY}islandsItemsNone`] : 1 === te ? [`${XY}islandsItemsOne`] : [`${XY}islandsItems`, {
          count: String(te)
        }];
      var te;
      const Be = function(ee) {
          return ee ? 1 === ee ? [`${XY}islandsWaitingOne`] : [`${XY}islandsWaiting`, {
            count: String(ee)
          }] : null
        }(Me.baf2IslandWaiting),
        ze = Me.baf2IslandUnreadable,
        Le = Me.baf2IslandCoop,
        Te = Ar(Me, oe, ae, Ke, ce, Re),
        Ue = (0, le.useRef)(null);
      vr(null !== we, Ue);
      const qe = () => {
          var ee;
          fe(null), null === (ee = Ue.current) || void 0 === ee || ee.focus()
        },
        Je = (ee, Qe) => {
          qe(), null !== ee && Pe(ee, Qe)
        },
        We = (ee, Qe) => Se(`${uo}${ee}`, {
          time: la(Se, Qe)
        });
      return (0, aa.jsxs)("li", {
        ref: Ue,
        tabIndex: -1,
        className: nM()("Baf2IslandCard", {
          Active: Ge,
          Pending: Ne,
          Shared: void 0 !== Le
        }),
        children: [(0, aa.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, aa.jsx)("strong", {
            className: "Baf2IslandName",
            children: Me.baf2IslandName
          }), Ge && (0, aa.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Se(`${uo}islandsOnThis`)
          }), Le && (0, aa.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Se(`${uo}islandsShared`)
          })]
        }), "member" === (null === Le || void 0 === Le ? void 0 : Le.baf2CoopRole) && (0, aa.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: rr(Se, `${uo}islandsSharedBy`, {
            owner: Le.baf2CoopOwner
          })
        }), void 0 !== ze && (0, aa.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Se("newer" === ze ? `${uo}islandsUnreadable` : `${uo}islandsDamaged`)
        }), "corrupt" === ze && Ke && (0, aa.jsx)("p", {
          className: "Baf2IslandStats",
          children: Se(`${uo}islandsDamagedFull`)
        }), void 0 === ze && (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)(gr, {
            tier: Me.baf2IslandTier,
            t: Se
          }), (0, aa.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, aa.jsx)("span", {
              children: 1 === Me.baf2IslandQuestsDone ? Se(`${uo}islandsQuestsDoneOne`) : Se(`${uo}islandsQuestsDone`, {
                count: String(Me.baf2IslandQuestsDone)
              })
            }), (0, aa.jsx)("span", {
              children: 1 === Me.baf2IslandMachines ? Se(`${uo}islandsMachinesOne`) : Se(`${uo}islandsMachines`, {
                count: String(Me.baf2IslandMachines)
              })
            }), ge && (0, aa.jsx)("span", {
              children: Se(ge[0], ge[1])
            }), Be && (0, aa.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Se(Be[0], Be[1])
            }), Fe && (0, aa.jsx)("span", {
              children: Se(Fe[0], Fe[1])
            })]
          })]
        }), Le && void 0 === Le.baf2CoopState && "people" !== we && (0, aa.jsx)(QK, {
          members: Le.baf2CoopMembers,
          t: Se
        }), null === we && (0, aa.jsx)(jK, {
          card: Me,
          answered: Ae,
          nowMs: re,
          t: Se
        }), Te.note && (0, aa.jsx)(tr, {
          note: Te.note,
          className: nM()({
            Unreachable: void 0 !== (null === Le || void 0 === Le ? void 0 : Le.baf2CoopState)
          }),
          t: Se
        }), "rename" === we && (0, aa.jsx)(Do, {
          card: Me,
          canRename: "enabled" === Te.rename,
          done: Je,
          t: Se
        }), "delete" === we && (0, aa.jsx)(eK, {
          card: Me,
          canDelete: "enabled" === Te.delete,
          done: ee => {
            Je(ee, Le ? "delete" : void 0)
          },
          t: Se
        }), "people" === we && (0, aa.jsx)(lK, {
          card: Me,
          view: Te,
          blocked: Re,
          maxIslands: ne,
          answered: Ae,
          nowMs: re,
          done: qe,
          openSocial: ve,
          t: Se
        }), "leave" === we && (0, aa.jsx)(aK, {
          className: "Leave",
          text: rr(Se, `${uo}islandsLeaveConfirm`, {
            island: Me.baf2IslandName,
            owner: null !== (Qe = null === (je = Me.baf2IslandCoop) || void 0 === je ? void 0 : je.baf2CoopOwner) && void 0 !== Qe ? Qe : ""
          }),
          ConfirmButton: jR.T,
          confirmLabel: Se(`${uo}islandsLeaveYes`),
          canConfirm: "enabled" === Te.leave,
          send: () => Zo(he, Me),
          done: ee => {
            Je(ee, "leave"), null !== ee && Ge && pe()
          },
          t: Se
        }), "unshare" === we && (0, aa.jsx)(aK, {
          className: "Unshare",
          text: rr(Se, `${uo}islandsStopSharingConfirm`, {
            island: Me.baf2IslandName
          }),
          ConfirmButton: jR.w,
          confirmLabel: Se(`${uo}islandsStopSharing`),
          canConfirm: "enabled" === Te.unshare,
          send: () => he.sendIslandEdit(jQ, {
            baf2CoopAction: "unshare",
            baf2IslandId: Me.baf2IslandId
          }),
          done: ee => {
            Je(ee), null !== ee && pe()
          },
          t: Se
        }), null === we && !Ne && (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Me.baf2IslandName,
          children: [RK(Te.switch) && (0, aa.jsx)(jR.w, {
            disabled: "enabled" !== Te.switch,
            onClick: me,
            children: "tryAgain" === Te.switchLabel ? Se(`${uo}islandsTryAgain`) : ie.switch > 0 ? We("islandsSwitchIn", ie.switch) : Se(`${uo}islandsSwitch`)
          }), RK(Te.rename) && (0, aa.jsx)(jR.i, {
            disabled: "enabled" !== Te.rename,
            onClick: () => {
              fe("rename")
            },
            children: Se(`${uo}islandsRename`)
          }), RK(Te.people) && (0, aa.jsx)(jR.i, {
            disabled: "enabled" !== Te.people,
            onClick: () => {
              fe("people")
            },
            children: Se("players" === Te.peopleLabel ? `${uo}islandsPlayersButton` : `${uo}islandsInviteButton`)
          }), RK(Te.unshare) && (0, aa.jsx)(jR.i, {
            disabled: "enabled" !== Te.unshare,
            onClick: () => {
              fe("unshare")
            },
            children: Se(`${uo}islandsStopSharing`)
          }), RK(Te.dismiss) && (0, aa.jsx)(jR.i, {
            disabled: "enabled" !== Te.dismiss,
            onClick: () => {
              Pe(Zo(he, Me), "dismiss"), Ge && pe()
            },
            children: Se(`${uo}islandsDismiss`)
          }), RK(Te.leave) && (0, aa.jsx)(jR.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Te.leave,
            onClick: () => {
              fe("leave")
            },
            children: Ge && ie.switch > 0 ? We("islandsLeaveIn", ie.switch) : Se(`${uo}islandsLeave`)
          }), RK(Te.delete) && (0, aa.jsx)(jR.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Te.delete,
            onClick: () => {
              fe("delete")
            },
            children: ie.change > 0 && Te.deleteWaits ? We("islandsDeleteIn", ie.change) : Se(`${uo}islandsDelete`)
          })]
        })]
      })
    }
    const YK = "buildAFactory2Game:";

    function rK(ee) {
      let {
        invite: Qe,
        actions: je,
        full: Me,
        maxIslands: ae,
        waitSeconds: Re,
        focus: ne,
        focused: Ye,
        join: re,
        decline: oe,
        t: Ke
      } = ee;
      const [ie, Ae] = (0, le.useState)(!1), we = (0, le.useRef)(null);
      vr(ie, we), (0, le.useEffect)((() => {
        var ee;
        ne && (Ae(!0), null === (ee = we.current) || void 0 === ee || ee.focus(), Ye())
      }), [ne, Ye]);
      const fe = function(ee, Qe, je, le, Me) {
          return je ? {
            join: !1,
            note: {
              key: `${XY}islandsJoinTooMany`,
              params: {
                max: String(le)
              }
            }
          } : ee.baf2InvitePlayers >= Me ? {
            join: !1,
            note: {
              key: `${XY}islandsJoinFull`
            }
          } : {
            join: Qe.switch,
            note: null
          }
        }(Qe, je, Me, ae, 10),
        Ne = Qe.baf2InviteIsland,
        Pe = Qe.baf2InvitePlayers,
        me = () => {
          var ee;
          Ae(!1), null === (ee = we.current) || void 0 === ee || ee.focus()
        },
        pe = Re > 0 && null === fe.note ? Ke(`${YK}islandsJoinIn`, {
          time: la(Ke, Re)
        }) : Ke(`${YK}islandsJoin`);
      return (0, aa.jsxs)("li", {
        ref: we,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ie ? pr(me) : {},
        children: [(0, aa.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, aa.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ne
          })
        }), (0, aa.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: rr(Ke, `${YK}islandsInvitedBy`, {
            owner: Qe.baf2InviteOwner
          })
        }), (0, aa.jsx)(gr, {
          tier: Qe.baf2InviteTier,
          t: Ke
        }), (0, aa.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, aa.jsx)("span", {
            children: 1 === Pe ? Ke(`${YK}islandsPlayersCountOne`) : Ke(`${YK}islandsPlayersCount`, {
              count: String(Pe)
            })
          })
        }), fe.note && (0, aa.jsx)(tr, {
          note: fe.note,
          t: Ke
        }), ie && (0, aa.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: rr(Ke, `${YK}islandsJoinConfirm`, {
            island: Ne
          })
        }), !ie && (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ne,
          children: [(0, aa.jsx)(jR.w, {
            disabled: !fe.join,
            onClick: () => {
              var ee;
              Ae(!0), null === (ee = we.current) || void 0 === ee || ee.focus()
            },
            children: pe
          }), (0, aa.jsx)(jR.i, {
            onClick: oe,
            children: Ke(`${YK}islandsDecline`)
          })]
        }), ie && (0, aa.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, aa.jsx)(jR.w, {
            disabled: !fe.join,
            onClick: re,
            children: Ke(`${YK}islandsJoinYes`)
          }), (0, aa.jsx)(jR.i, {
            onClick: me,
            children: Ke(`${YK}islandsCancel`)
          })]
        })]
      })
    }

    function oK(ee) {
      let {
        invites: Qe,
        actions: je,
        full: le,
        maxIslands: Me,
        waitSeconds: ae,
        focus: Re,
        focused: ne,
        leave: Ye,
        declined: re,
        t: oe
      } = ee;
      const Ke = wR();
      return (0, aa.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, aa.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: oe(`${YK}islandsInvitesTitle`)
        }), (0, aa.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Qe.map((ee => {
            const Qe = ee.baf2InviteId;
            return (0, aa.jsx)(rK, {
              invite: ee,
              actions: je,
              full: le,
              maxIslands: Me,
              waitSeconds: ae,
              focus: Re === Qe,
              focused: ne,
              join: () => {
                Ke.send(jQ, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Qe
                }), Ye()
              },
              decline: () => {
                Ke.send(jQ, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Qe
                }), re(Qe)
              },
              t: oe
            }, Qe)
          }))
        })]
      })
    }
    const KK = "buildAFactory2Game:";

    function iK(ee) {
      let {
        cards: Qe,
        activeName: je,
        canStart: Me,
        waitSeconds: ae,
        leave: Re,
        t: ne
      } = ee;
      const Ye = wR(),
        [re, oe] = (0, le.useState)(!1),
        [Ke, ie] = (0, le.useState)(""),
        Ae = (0, le.useRef)(null);
      vr(re, Ae), (0, le.useEffect)((() => {
        var ee;
        re && (null === (ee = Ae.current) || void 0 === ee || ee.focus())
      }), [re]);
      const we = DY(Qe),
        fe = uY(Ke),
        Ne = ZY(fe),
        Pe = () => {
          Me && !Ne && (Ye.send(QQ, {
            baf2IslandsAction: "new",
            baf2IslandName: fe === we ? "" : fe
          }), Re())
        },
        me = () => {
          var ee;
          oe(!1), null === (ee = Ae.current) || void 0 === ee || ee.focus()
        };
      return (0, aa.jsxs)("li", {
        ref: Ae,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...re ? pr(me) : {},
        children: [(0, aa.jsx)("strong", {
          className: "Baf2IslandName",
          children: ne(`${KK}islandsNewTitle`)
        }), !re && (0, aa.jsx)("p", {
          className: "Baf2IslandStats",
          children: ne(`${KK}islandsNewNote`)
        }), re && (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: rr(ne, `${KK}islandsNewConfirm`, {
              name: je
            })
          }), (0, aa.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [ne(`${KK}islandsNewNameLabel`), (0, aa.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Ke,
              placeholder: we,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: cr,
              onChange: ee => {
                ie(ee.target.value)
              },
              ...mr(Pe, me)
            })]
          }), Ne && (0, aa.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: ne(`${KK}islandsNameReserved`)
          })]
        }), (0, aa.jsxs)("div", {
          className: nM()("Baf2IslandButtons", {
            Stacked: re
          }),
          children: [(0, aa.jsx)(jR.w, {
            disabled: !Me || re && Ne,
            onClick: () => {
              if (!re) return ie(we), void oe(!0);
              Pe()
            },
            children: ae > 0 ? ne(`${KK}islandsNewIn`, {
              time: la(ne, ae)
            }) : ne(re ? `${KK}islandsNewConfirmButton` : `${KK}islandsNew`)
          }), re && (0, aa.jsx)(jR.i, {
            onClick: me,
            children: ne(`${KK}islandsCancel`)
          })]
        })]
      })
    }

    function AK(ee) {
      var Qe, je;
      let {
        message: Me,
        arrivedAtMs: ae,
        close: Re,
        leave: ne,
        openSocial: Ye
      } = ee;
      const re = wR(),
        {
          t: oe
        } = (0, KM.F)(),
        Ke = Fr(1e3),
        [ie, Ae] = (0, le.useState)(null),
        [we, fe] = (0, le.useState)(new Map),
        [Ne, Pe] = (0, le.useState)(new Set),
        me = Me.baf2IslandCards,
        pe = function(ee, Qe, je, le) {
          return (null !== ee && void 0 !== ee ? ee : []).filter((ee => Qe + ee.baf2InviteLeftMs > je && !le.has(ee.baf2InviteId)))
        }(Me.baf2IslandsInvites, ae, Ke, Ne),
        ce = pe.map((ee => ee.baf2InviteId)).join(" "),
        ve = (0, le.useRef)(null),
        Se = Sr(ve);
      hr(), (0, le.useEffect)((() => {
        var ee, Qe;
        null !== (ee = ve.current) && void 0 !== ee && ee.contains(document.activeElement) || (null === (Qe = ve.current) || void 0 === Qe || Qe.focus())
      }), [Me, ce]), (0, le.useEffect)((() => {
        fe((ee => function(ee, Qe, je, le) {
          const Me = new Map;
          for (const ae of Qe) {
            const Qe = ee.get(ae.baf2IslandId);
            Qe && (void 0 !== Qe.untilGone || le < Qe.answer) && Rr(Qe, ae, je) && Me.set(ae.baf2IslandId, Qe)
          }
          return Me.size === ee.size ? ee : Me
        }(ee, Me.baf2IslandCards, Date.now(), Me.baf2IslandsAnswered)))
      }), [Me]);
      const he = VY(ae, Me.baf2IslandsWaitMs, Ke),
        Ge = Me.baf2IslandsBlocked,
        Fe = lr(Ge, he),
        ge = function(ee, Qe) {
          const je = lr(ee, 0);
          return {
            switch: je.switch ? Qe : 0,
            change: je.change ? Qe : 0
          }
        }(Ge, he),
        te = me.length >= Me.baf2IslandsMax,
        Be = me.length > 0,
        ze = function(ee, Qe, je) {
          return ee + Math.max(0, je - Qe)
        }(Me.baf2IslandsNowMs, ae, Ke),
        Le = null !== (Qe = null === (je = me.find((ee => ee.baf2IslandActive))) || void 0 === je ? void 0 : je.baf2IslandName) && void 0 !== Qe ? Qe : "",
        Te = function(ee) {
          const Qe = ee.filter(ir).length;
          return Qe <= 1 && Qe < ee.length
        }(me),
        Ue = !0 === Me.baf2IslandsCoop,
        qe = function(ee, Qe) {
          const je = ee.find((ee => ee.baf2IslandActive)),
            le = null === je || void 0 === je ? void 0 : je.baf2IslandCoop;
          return je && "member" === (null === le || void 0 === le ? void 0 : le.baf2CoopRole) ? {
            key: `${XY}islandsKeepOwnMember`,
            names: {
              owner: le.baf2CoopOwner,
              island: je.baf2IslandName
            }
          } : {
            key: Qe ? `${XY}islandsKeepOwn` : `${XY}islandsKeepOwnSolo`
          }
        }(me, Ue),
        [Je, We] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        void 0 !== Me.baf2IslandsFocusInvite && We(Me.baf2IslandsFocusInvite)
      }), [Me]);
      const Ce = (0, le.useCallback)((() => {
          We(null)
        }), []),
        ye = ie ? me.find((ee => ee.baf2IslandId === ie.id)) : void 0,
        Ie = ie && ye && "hidden" !== Ar(ye, Fe, Te, te, Ue, Ge)[ie.mode] ? ie : null;
      return (0, aa.jsx)(QR.d, {
        close: Re,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, aa.jsxs)("section", {
          ref: ve,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Se ? {
            marginTop: `${Se.marginTop}px`,
            maxHeight: `${Se.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: oe(`${KK}islandsTitle`)
              }), Be && (0, aa.jsx)("p", {
                children: oe(`${KK}islandsSubtitle`, {
                  count: String(me.length),
                  max: String(Me.baf2IslandsMax)
                })
              })]
            }), (0, aa.jsx)(jR.p, {
              ariaLabel: oe(`${KK}islandsClose`),
              onClick: Re
            })]
          }), (0, aa.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Ge && (0, aa.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: rr(oe, er(Ge, Qr(me)), {
                island: Le
              })
            }), Be && pe.length > 0 && (0, aa.jsx)(oK, {
              invites: pe,
              actions: Fe,
              full: te,
              maxIslands: Me.baf2IslandsMax,
              waitSeconds: ge.switch,
              focus: Je,
              focused: Ce,
              leave: ne,
              declined: ee => {
                Pe((Qe => new Set(Qe).add(ee)))
              },
              t: oe
            }), Be && (0, aa.jsxs)(aa.Fragment, {
              children: [te && (0, aa.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: oe(`${KK}islandsFull`, {
                  max: String(Me.baf2IslandsMax)
                })
              }), (0, aa.jsx)("p", {
                className: "Baf2IslandsNote",
                children: rr(oe, qe.key, qe.names)
              }), (0, aa.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [me.map((ee => {
                  const Qe = ee.baf2IslandId;
                  return (0, aa.jsx)(nK, {
                    card: ee,
                    keepOwn: Te,
                    coopOn: Ue,
                    openSocial: Ye,
                    blocked: Ge,
                    maxIslands: Me.baf2IslandsMax,
                    serverNowMs: ze,
                    nowMs: Ke,
                    actions: Fe,
                    full: te,
                    waits: ge,
                    answered: Me.baf2IslandsAnswered,
                    mode: (null === Ie || void 0 === Ie ? void 0 : Ie.id) === Qe ? Ie.mode : null,
                    setMode: ee => {
                      Ae(null === ee ? null : {
                        id: Qe,
                        mode: ee
                      })
                    },
                    pending: Rr(we.get(Qe), ee, Ke),
                    onSent: (je, le) => {
                      fe((Me => {
                        const ae = {
                          atMs: Date.now(),
                          from: ee.baf2IslandName,
                          answer: je
                        };
                        return new Map(Me).set(Qe, le ? {
                          ...ae,
                          untilGone: le
                        } : ae)
                      }))
                    },
                    leave: ne,
                    switchTo: () => {
                      re.send(QQ, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Qe
                      }), ne()
                    },
                    t: oe
                  }, Qe)
                })), !te && (0, aa.jsx)(iK, {
                  cards: me,
                  activeName: Le,
                  canStart: Fe.change,
                  waitSeconds: ge.change,
                  leave: ne,
                  t: oe
                })]
              })]
            })]
          })]
        })
      })
    }
    var wK = je(4521);
    const fK = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        fM: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      NK = Object.keys(fK),
      PK = new Set([...Object.keys(yQ), ...[...hQ.Press.recipes, ...hQ["Wire Mill"].recipes].map((ee => ee.output))]),
      mK = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      pK = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      cK = / Bar$|Alloy$/,
      vK = /Porkchop|Beef|Mutton|Venison|Steak/,
      SK = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const hK = (0, le.memo)((function(ee) {
      let {
        item: Qe,
        name: je,
        amount: le,
        selected: Me,
        small: ae,
        onPick: Re
      } = ee;
      return (0, aa.jsxs)("button", {
        type: "button",
        className: nM()("Baf2TermTile", {
          On: Me,
          Small: ae
        }),
        "aria-label": `${je}: ${le}`,
        "aria-pressed": Me,
        onClick: () => {
          Re(Qe)
        },
        children: [(0, aa.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2TermCount",
          children: Qa(le, 1e4)
        }), !ae && (0, aa.jsx)("span", {
          className: "Baf2TermName",
          children: je
        })]
      })
    }));

    function GK(ee) {
      let {
        store: Qe,
        close: je,
        send: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), {
        isTouchScreen: Re
      } = (0, MM.n)(["isTouchScreen"]);
      ! function(ee) {
        const [Qe, je] = (0, le.useState)(ee.version);
        (0, le.useEffect)((() => (je(ee.version), ee.subscribe((() => {
          je(ee.version)
        })))), [ee])
      }(Qe);
      const [ne, Ye] = (0, le.useState)("all"), [re, oe] = (0, le.useState)(!1), [Ke, ie] = (0, le.useState)(""), [Ae, we] = (0, le.useState)(""), [fe, Ne] = (0, le.useState)(null), [Pe, me] = (0, le.useState)(!1), [pe, ce, ve] = function() {
        const ee = (0, le.useRef)(null),
          [Qe, je] = (0, le.useState)(!1),
          Me = () => {
            const Qe = ee.current;
            je(null !== Qe && Qe.scrollLeft + Qe.clientWidth < Qe.scrollWidth - 1)
          };
        return (0, le.useEffect)(Me), (0, le.useEffect)((() => {
          const Qe = ee.current;
          if (!Qe) return;
          const je = new ResizeObserver(Me);
          return je.observe(Qe), () => {
            je.disconnect()
          }
        }), []), [ee, Qe, Me]
      }(), Se = (0, le.useMemo)((() => new Map), [ae]), he = ee => {
        let Qe = Se.get(ee);
        return void 0 === Qe && (Qe = function(ee, Qe) {
          const je = /^(.+) \((.+)\)$/.exec(ee);
          return je ? Qe(je[2], je[1]) : ee
        }((0, IM.h)(ae, ee), ((ee, Qe) => ae("buildAFactory2Game:terminalTileKind", {
          kind: ee,
          base: Qe
        }))), Se.set(ee, Qe)), Qe
      }, Ge = Qe.isReadOnly(), Fe = Pe && !Ge, ge = Qe.recent(), te = Qe.items(), Be = Ae.trim().toLowerCase(), ze = Fe ? Qe.heldItems(fe) : ("recent" === ne ? ge : te).filter((ee => {
        const Qe = he(ee);
        return ("all" === ne || "recent" === ne || function(ee) {
          return xM(ee) ? "farm" : mK.test(ee) ? "nuclear" : cK.test(ee) ? "bars" : vK.test(ee) ? "farm" : pK.test(ee) ? "fM" : PK.has(ee) ? "parts" : SK.test(ee) ? "farm" : "other"
        }(ee) === ne) && ("" === Be || Qe.toLowerCase().includes(Be)) && ("" === Ke || Qe.toUpperCase().startsWith(Ke))
      })), Le = new Set(te.map((ee => he(ee).charAt(0).toUpperCase()))), Te = ee => Fe ? Qe.heldAmount(ee) : Qe.amount(ee), Ue = !Fe && "recent" !== ne && ge.length > 0, qe = function(ee, Qe) {
        return null !== ee && Qe.includes(ee) ? ee : null
      }(fe, Ue ? [...ze, ...ge] : ze), Je = null === qe ? 0 : Qe.amount(qe), We = null === qe ? 0 : Te(qe), Ce = (0, le.useCallback)((ee => {
        Ne((Qe => Qe === ee ? null : ee))
      }), []), ye = ee => We > 0 || Fe && null === qe && "fill" === ee && ze.length > 0, Ie = Fe ? [
        ["one", ae("buildAFactory2Game:terminalStoreOne")],
        ["stack", ae("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", ae(null === qe ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", ae("buildAFactory2Game:terminalTakeOne")],
        ["stack", ae("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", ae("buildAFactory2Game:terminalFill")]
      ], He = Fe ? ae("buildAFactory2Game:terminalStoreEmpty") : "" !== Ke ? ae("buildAFactory2Game:terminalEmptyLetter", {
        letter: Ke
      }) : "" !== Be ? ae("buildAFactory2Game:terminalEmptySearch", {
        query: Ae
      }) : ae("buildAFactory2Game:terminalEmpty");
      return (0, aa.jsx)(QR.d, {
        close: je,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              children: [(0, aa.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: ae(Qe.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, aa.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, aa.jsx)("span", {
                  className: nM()({
                    Off: Fe
                  }),
                  children: ae("buildAFactory2Game:terminalSubtitle", {
                    count: String(Qe.siloCount())
                  })
                }), !Ge && (0, aa.jsx)("span", {
                  className: nM()({
                    Off: !Fe
                  }),
                  children: ae("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Ge && (0, aa.jsx)(wK.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: ae("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: ae("buildAFactory2Game:terminalModeStore")
              }],
              value: Fe ? "store" : "take",
              onChange: ee => {
                me("store" === ee), Ne(null)
              },
              ariaLabel: ae("buildAFactory2Game:terminalModes")
            }), (0, aa.jsx)(jR.p, {
              onClick: je
            })]
          }), (0, aa.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, aa.jsxs)("div", {
              className: nM()("Baf2TermTools", {
                Hidden: Fe
              }),
              children: [(0, aa.jsx)("div", {
                ref: pe,
                className: nM()("Baf2TermChips", {
                  MoreRight: ce
                }),
                onScroll: ve,
                children: re ? (0, aa.jsxs)(aa.Fragment, {
                  children: [(0, aa.jsx)("button", {
                    type: "button",
                    "aria-label": ae("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      oe(!1), ie("")
                    },
                    children: "\u2190"
                  }), [...Le].sort().map((ee => (0, aa.jsx)("button", {
                    type: "button",
                    className: nM()({
                      On: Ke === ee
                    }),
                    onClick: () => {
                      ie(Ke === ee ? "" : ee)
                    },
                    children: ee
                  }, ee)))]
                }) : (0, aa.jsxs)(aa.Fragment, {
                  children: [(0, aa.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      oe(!0)
                    },
                    children: ae("buildAFactory2Game:terminalLetters")
                  }), NK.map((ee => (0, aa.jsx)("button", {
                    type: "button",
                    className: nM()({
                      On: ne === ee
                    }),
                    onClick: () => {
                      Ye(ee)
                    },
                    children: ae(fK[ee])
                  }, ee)))]
                })
              }), !Re && (0, aa.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Ae,
                placeholder: ae("buildAFactory2Game:terminalSearch"),
                "aria-label": ae("buildAFactory2Game:terminalSearch"),
                onChange: ee => {
                  we(ee.target.value)
                },
                onKeyDown: ee => {
                  ee.stopPropagation()
                }
              }), (0, aa.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": ae("buildAFactory2Game:terminalResort"),
                title: ae("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Qe.resort()
                },
                children: "\u21c5"
              })]
            }), Ue && (0, aa.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, aa.jsx)("span", {
                children: ae(fK.recent)
              }), ge.map((ee => (0, aa.jsx)(hK, {
                item: ee,
                name: he(ee),
                amount: Qe.amount(ee),
                selected: qe === ee,
                small: !0,
                onPick: Ce
              }, ee)))]
            }), (0, aa.jsx)("div", {
              className: "Baf2TermTiles",
              children: ze.length > 0 ? ze.map((ee => (0, aa.jsx)(hK, {
                item: ee,
                name: he(ee),
                amount: Te(ee),
                selected: qe === ee,
                onPick: Ce
              }, ee))) : (0, aa.jsx)("p", {
                className: "Baf2TermEmpty",
                children: He
              })
            }), (0, aa.jsxs)("div", {
              className: nM()("Baf2TermActions", {
                Hidden: Fe && 0 === ze.length
              }),
              children: [(0, aa.jsx)("span", {
                className: "Baf2TermPicked",
                children: Ge ? (0, aa.jsxs)(aa.Fragment, {
                  children: [null !== qe && Je > 0 ? he(qe) : ae("buildAFactory2Game:terminalVisiting"), (0, aa.jsx)("small", {
                    children: ae("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== qe ? (0, aa.jsxs)(aa.Fragment, {
                  children: [he(qe), (0, aa.jsx)("small", {
                    children: ae("buildAFactory2Game:terminalStored", {
                      amount: Je.toLocaleString()
                    })
                  })]
                }) : ae(Fe ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Ge && Ie.map((ee => {
                let [je, le] = ee;
                const ae = "fill" === je ? jR.t : jR.i;
                return (0, aa.jsx)(ae, {
                  className: "Baf2TermTake",
                  disabled: !ye(je),
                  onClick: () => {
                    (ee => {
                      ye(ee) && Me(null === qe ? Qe.putAll() : Fe ? Qe.put(ee, qe) : Qe.take(ee, qe))
                    })(je)
                  },
                  children: le
                }, je)
              }))]
            })]
          })]
        })
      })
    }

    function FK(ee) {
      let {
        kind: Qe,
        icon: je,
        label: le,
        number: Me,
        preview: ae,
        note: Re,
        tone: ne = null,
        share: Ye,
        onExplain: re
      } = ee;
      return (0, aa.jsxs)("button", {
        type: "button",
        className: nM()("NxLane", Qe, {
          Warn: "warn" === ne,
          Danger: "danger" === ne
        }),
        onClick: re,
        children: [(0, aa.jsxs)("span", {
          className: "NxLaneHead",
          children: [je, (0, aa.jsx)("span", {
            className: "NxLaneLabel",
            children: le
          })]
        }), (0, aa.jsxs)("span", {
          className: "NxLaneNum",
          children: [Me, ae && (0, aa.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", ae]
          })]
        }), (0, aa.jsx)("span", {
          className: "NxLaneNote",
          children: Re
        }), void 0 !== Ye && (0, aa.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Ye)) + "%"
          }
        })]
      })
    }

    function gK(ee) {
      let {
        kind: Qe,
        step: je,
        short: le,
        planned: Me
      } = ee;
      return (0, aa.jsx)("i", {
        className: nM()("NxPipe", Qe, `Step${je}`, {
          Short: le,
          Planned: Me
        }),
        "aria-hidden": "true"
      })
    }

    function tK(ee) {
      let {
        max: Qe,
        bands: je,
        ticks: le,
        now: Me,
        settle: ae,
        settleTone: Re,
        onExplain: ne
      } = ee;
      const Ye = ee => Math.max(0, Math.min(Qe, ee)) / Qe * 100 + "%";
      let re = 0;
      return (0, aa.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: ne,
        children: [(0, aa.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [je.map((ee => {
            const Qe = {
              bottom: Ye(re),
              height: `calc(${Ye(ee.upTo)} - ${Ye(re)})`
            };
            return re = ee.upTo, (0, aa.jsx)("i", {
              className: nM()("NxGaugeBand", ee.kind),
              style: Qe
            }, ee.kind)
          })), null !== Me && (0, aa.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Ye(Me)
            }
          }), void 0 !== ae && null !== ae && (0, aa.jsx)("i", {
            className: nM()("NxGaugeSettle", {
              Bad: "bad" === Re
            }),
            style: {
              bottom: Ye(ae)
            }
          })]
        }), (0, aa.jsx)("span", {
          className: "NxGaugeTicks",
          children: le.map((ee => (0, aa.jsx)("small", {
            style: {
              bottom: Ye(ee)
            },
            children: ee
          }, ee)))
        })]
      })
    }

    function BK(ee) {
      const [Qe, je] = (0, le.useState)(null), [Me, ae] = (0, le.useState)((() => {
        try {
          return null === window.localStorage.getItem(ee)
        } catch {
          return !1
        }
      })), Re = (0, le.useRef)(null);
      (0, le.useEffect)((() => () => {
        null !== Re.current && clearTimeout(Re.current)
      }), []);
      const ne = (0, le.useCallback)((Qe => {
          je(Qe), ae(!1);
          try {
            window.localStorage.setItem(ee, "1")
          } catch {}
          null !== Re.current && clearTimeout(Re.current), Re.current = setTimeout((() => {
            Re.current = null, je(null)
          }), 5e3)
        }), [ee]),
        Ye = (0, le.useCallback)(((Qe, je) => {
          const le = `${ee}:${Qe}`;
          try {
            if (null !== window.localStorage.getItem(le)) return;
            window.localStorage.setItem(le, "1")
          } catch {
            return
          }
          ne(je)
        }), [ne, ee]);
      return {
        explained: Qe,
        hinting: Me,
        explain: ne,
        explainOnce: Ye
      }
    }

    function zK(ee) {
      let {
        text: Qe,
        tone: je,
        explained: le
      } = ee;
      return (0, aa.jsxs)("p", {
        className: nM()("NxStatus", null === le ? je : "Explain"),
        "aria-live": "polite",
        children: [null !== le && (0, aa.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== le && void 0 !== le ? le : Qe]
      })
    }
    const LK = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function TK(ee, Qe) {
      const je = Number(ee[Qe]);
      return 1 === je || 2 === je || 3 === je ? je : 0
    }

    function UK(ee) {
      return !!eY("reactor", ee.baf2RxNeed) || void 0 !== ee.baf2RxLayout && ee.baf2RxNeed.some((ee => {
        let [Qe, je] = ee;
        return je > 0 && LK.includes(Qe)
      }))
    }
    const qK = "buildAFactory2Game:";

    function JK(ee) {
      let {
        status: Qe,
        store: je,
        busy: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)();
      return function(ee) {
        return 0 !== (ee.baf2RxFlags & We) && (!ee.baf2RxFormed || void 0 !== ee.baf2RxLayout)
      }(Qe) ? (0, aa.jsx)(jR.t, {
        disabled: !UK(Qe) || le,
        onClick: () => {
          je.tap("fill", (() => {
            je.send("fill")
          }))
        },
        children: Me(void 0 !== Qe.baf2RxLayout ? `${qK}rxFillLayout` : `${qK}rxFill`)
      }) : null
    }

    function WK(ee) {
      let {
        status: Qe,
        store: je,
        readOnly: Me,
        bare: ae = !1
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), ne = Qe.baf2RxLayout, [Ye, re, oe] = Qe.baf2RxDims, Ke = (0, le.useMemo)((() => {
        if (void 0 === ne) return 0;
        const ee = Uint8Array.from(ne, ((ee, Qe) => TK(ne, Qe)));
        return Ln([Ye - 2, re - 2, oe - 2], ee).max
      }), [ne, Ye, re, oe]);
      return void 0 === ne ? null : (0, aa.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!ae && (0, aa.jsx)("span", {
          className: "Baf2RxHint",
          children: Re(`${qK}rxLayoutLine`, {
            amount: nY(Ke)
          })
        }), !Me && (0, aa.jsx)(jR.i, {
          onClick: () => {
            je.send("layout", 0)
          },
          children: Re(`${qK}rxLayoutHide`)
        })]
      })
    }
    const CK = "buildAFactory2Game:",
      yK = {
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

    function IK(ee) {
      let {
        id: Qe,
        title: je,
        body: le,
        bodyParams: Me,
        yes: ae,
        cancel: Re,
        confirm: ne
      } = ee;
      const {
        t: Ye
      } = (0, KM.F)();
      return (0, aa.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Qe,
        children: [(0, aa.jsx)("h3", {
          id: Qe,
          children: Ye(je)
        }), (0, aa.jsx)("p", {
          children: Ye(le, Me)
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, aa.jsx)(jR.m, {
            onClick: Re,
            children: Ye(`${CK}rxCancel`)
          }), (0, aa.jsx)(jR.T, {
            onClick: ne,
            children: Ye(ae)
          })]
        })]
      })
    }

    function HK(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }

    function sK(ee) {
      let {
        kind: Qe,
        cap: je,
        busy: Me = !1,
        whyNot: ae = null,
        apart: Re
      } = ee;
      const {
        t: ne
      } = (0, KM.F)(), [Ye, re] = (0, le.useState)(!1), oe = null !== ae, Ke = (0, le.useRef)(null);
      if ((0, le.useEffect)((() => {
          oe && re(!1)
        }), [oe]), (0, le.useLayoutEffect)((() => {
          var ee;
          const Qe = null === (ee = Ke.current) || void 0 === ee ? void 0 : ee.firstElementChild;
          oe ? null === Qe || void 0 === Qe || Qe.setAttribute("aria-disabled", "true") : Me || null === Qe || void 0 === Qe || Qe.removeAttribute("aria-disabled")
        })), !Ye || oe) return (0, aa.jsx)("span", {
        ref: Ke,
        className: "Baf2RxApartWrap",
        children: (0, aa.jsx)(jR.m, {
          disabled: Me,
          className: nM()({
            Baf2RxNotYet: oe
          }),
          onClick: () => {
            ae ? ae() : re(!0)
          },
          children: ne(`${CK}rxApart`)
        })
      });
      const ie = "battery" === Qe,
        Ae = void 0 === je ? `${CK}batApartConfirmBodyPlan` : `${CK}batApartConfirmBody`;
      return (0, aa.jsx)(IK, {
        id: `baf2ApartTitle_${Qe}`,
        title: ie ? `${CK}batApartConfirmTitle` : `${CK}rxApartConfirmTitle`,
        body: ie ? Ae : `${CK}rxApartConfirmBody`,
        bodyParams: void 0 === je ? void 0 : {
          cap: je
        },
        yes: `${CK}rxApart`,
        cancel: () => {
          re(!1)
        },
        confirm: () => {
          re(!1), Re()
        }
      })
    }

    function bK(ee) {
      let {
        mood: Qe,
        big: je
      } = ee;
      const le = yK[Qe],
        Me = [];
      return le.rows.forEach(((ee, Qe) => {
        for (let je = 0; je < ee.length; je++) "." !== ee[je] && Me.push((0, aa.jsx)("rect", {
          x: je + 1,
          y: Qe + 1,
          width: 1,
          height: 1,
          fill: "w" === ee[je] ? "#8fd3ff" : le.colour
        }, `${je},${Qe}`))
      })), (0, aa.jsxs)("svg", {
        className: nM()("Baf2RxFace", {
          Big: je,
          Alarm: "alarm" === Qe
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, aa.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, aa.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Me]
      })
    }

    function dK(ee) {
      return ea(ee, "+").replace("+", "")
    }

    function kK(ee) {
      let {
        kind: Qe,
        dims: je,
        cap: le,
        disabled: Me,
        compact: ae,
        resize: Re
      } = ee;
      const {
        t: ne
      } = (0, KM.F)(), {
        min: Ye,
        max: re
      } = Bj(Qe), oe = Math.min(le, re), Ke = [`${CK}rxWide`, `${CK}rxTall`, `${CK}rxDeep`], ie = {
        w: String(je[0]),
        h: String(je[1]),
        d: String(je[2]),
        blocks: String(RY(Qe, je))
      };
      return (0, aa.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, aa.jsx)("div", {
          className: "Baf2RxSteppers",
          children: je.map(((ee, Qe) => {
            const ae = le => {
                const Me = [je[0], je[1], je[2]];
                Me[Qe] = ee + le, Re(Me)
              },
              ie = ee >= oe;
            return (0, aa.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, aa.jsx)("button", {
                type: "button",
                "aria-label": ne(`${CK}rxSmaller`),
                disabled: Me || ee <= Ye,
                onClick: () => {
                  ae(-1)
                },
                children: "\u2212"
              }), (0, aa.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ee, (0, aa.jsx)("small", {
                  children: ne(Ke[Qe])
                })]
              }), (0, aa.jsx)("button", {
                type: "button",
                "aria-label": ne(`${CK}rxBigger`),
                disabled: Me || ie,
                onClick: () => {
                  ae(1)
                },
                children: ie && le < re ? "\ud83d\udd12" : "+"
              })]
            }, Ke[Qe])
          }))
        }), !ae && (0, aa.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Qe ? ne(`${CK}rxSizeLine`, {
            ...ie,
            water: String(aY(je))
          }) : ne(`${CK}batSizeLine`, ie)
        })]
      })
    }

    function OK(ee) {
      let {
        on: Qe,
        label: je,
        disabled: le,
        locked: Me,
        pending: ae,
        toggle: Re
      } = ee;
      return (0, aa.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Qe,
        disabled: le,
        "aria-disabled": Me || void 0,
        className: nM()("Baf2RxSwitch", {
          On: Qe,
          Locked: Me,
          Pending: ae
        }),
        onClick: Re,
        children: [(0, aa.jsx)("span", {
          className: "Baf2RxKnob"
        }), je]
      })
    }
    const XK = "buildAFactory2Game:",
      xK = .95;

    function EK(ee, Qe) {
      return 0 !== (ee.baf2RxFlags & Qe)
    }

    function VK(ee) {
      return "cryo" === ee ? aQ.s : aQ.w
    }

    function uK(ee) {
      var Qe, je, le, Me, ae, Re, ne, Ye, re;
      return ee.baf2RxCryo ? {
        HA: "cryo",
        usePerS: null !== (Me = ee.baf2RxCryoUse) && void 0 !== Me ? Me : 0,
        needPerS: null !== (ae = ee.baf2RxCryoNeed) && void 0 !== ae ? ae : 0,
        inPerS: null !== (Re = ee.baf2RxCryoIn) && void 0 !== Re ? Re : 0,
        stored: null !== (ne = ee.baf2RxCryoStored) && void 0 !== ne ? ne : 0,
        makersShort: null !== (Ye = ee.baf2RxMixersShort) && void 0 !== Ye ? Ye : 0,
        waterBeside: null !== (re = ee.baf2RxWaterUse) && void 0 !== re ? re : 0,
        pct: ee.baf2RxWater
      } : {
        HA: "water",
        usePerS: null !== (Qe = ee.baf2RxWaterUse) && void 0 !== Qe ? Qe : 0,
        needPerS: null !== (je = ee.baf2RxWaterNeed) && void 0 !== je ? je : 0,
        inPerS: ee.baf2RxWaterIn,
        stored: ee.baf2RxWaterStored,
        makersShort: null !== (le = ee.baf2RxCondensersShort) && void 0 !== le ? le : 0,
        waterBeside: 0,
        pct: ee.baf2RxWater
      }
    }

    function ZK(ee) {
      const Qe = "running" === ee.baf2RxState || "idle" === ee.baf2RxState;
      return ee.baf2RxFormed && ee.baf2RxTarget !== ee.baf2RxThrottle && Qe ? DK(ee, ee.baf2RxTarget) : null
    }

    function DK(ee, Qe) {
      const [je, le, Me, , , , ae, , Re] = ee.baf2RxStats, ne = EK(ee, qe), Ye = uK(ee), re = Ye.pct / 100, {
        gen: oe,
        out: Ke,
        load: ie
      } = function(ee, Qe, je, le) {
        const Me = je ? hn : 1,
          ae = Math.min(ee.fuelHeat * Me * Math.max(0, Math.min(1, Qe)), ee.size * Me);
        return {
          gen: ae,
          out: ae,
          load: bn(ae, ee.cooling, le)
        }
      }({
        fuelHeat: je,
        cooling: le,
        size: Me
      }, Qe / 100, ne, re), Ae = kn(ae || zn(...ee.baf2RxDims)), we = ee.baf2RxHeat, fe = Math.abs(ie - we), Ne = function(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aQ.w;
        const ae = je ? hn : 1,
          Re = Math.min(ee.fuelHeat * ae * Qe / 100, ee.size * ae),
          ne = Re,
          Ye = ee.fuelHeat * ae,
          re = ee.cooling * sn(le.pct / 100),
          oe = Ye > 0 && re < ee.size * ae ? Math.floor(100 * re / Ye) : 100,
          Ke = Re * Me - le.inPerS;
        return {
          out: ne,
          hotAbove: oe >= 100 ? null : Math.max(0, oe),
          waterSecs: le.pct >= 100 && Ke > 1e-6 ? Math.max(0, le.stored) / Ke : null
        }
      }({
        fuelHeat: je,
        cooling: le,
        size: Me
      }, Qe, ne, {
        pct: Ye.pct,
        inPerS: Ye.inPerS,
        stored: Ye.stored
      }, VK(Ye.HA));
      return {
        pct: Qe,
        out: Ke,
        coolPerS: oe * VK(Ye.HA),
        pelletsPerMin: Re > 0 ? Ke / Re * 60 : 0,
        settle: ie,
        settleS: fe > 2 ? Ae * Math.log(fe / 2) : 0,
        overheatS: ie > 100 && we < 100 ? Ae * Math.log((ie - we) / (ie - 100)) : null,
        hotAbove: Ne.hotAbove,
        coolantSecs: Ne.waterSecs
      }
    }

    function ei(ee) {
      return ee.baf2RxThrottle <= 0 && "running" !== ee.baf2RxState ? 0 : DK(ee, ee.baf2RxTarget).pelletsPerMin / 60
    }

    function Qi(ee, Qe) {
      if (ee <= 0 || Qe <= 0) return 0;
      const je = ee / Qe;
      return je < .25 ? 1 : je < .5 ? 2 : je < .8 ? 3 : 4
    }

    function ji(ee, Qe) {
      const je = {};
      for (const [le, Me] of Object.entries(Qe.params)) je[le] = "time" === le ? la(ee, Me) : "amount" === le ? nY(Me) : String(Math.round(Me));
      return ee(Qe.key, je)
    }

    function li(ee, Qe) {
      return {
        key: `${XK}${ee}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Qe
      }
    }

    function Mi(ee) {
      var Qe;
      const je = EK(ee, qe),
        le = "running" === ee.baf2RxState,
        Me = En(ee),
        ae = ee.baf2RxHeat;
      var Re;
      if (le && ae > vn) return {
        key: null !== (Re = Me.fix) && void 0 !== Re ? Re : `${XK}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const ne = le ? DK(ee, ee.baf2RxTarget).coolantSecs : null,
        Ye = "cryo" === uK(ee).HA;
      if (null !== ne && ne >= 1 && ne <= 30) return li(Ye ? "rxWarnCryo" : "rxWarnWater", "bad");
      const re = tn(zn(...ee.baf2RxDims)).waste,
        oe = le ? QY(ee, re, ei(ee)).fullInS : null;
      if (null !== oe && oe <= 120 && ee.baf2RxWaste >= .5 * re) return li("rxWarnWaste", "warn");
      if (null !== ne && ne >= 1) return li(Ye ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: ne
      });
      const Ke = "noWater" === ee.baf2RxState && ae > vn;
      if (ee.baf2RxDamage >= 1 && !Ke) return li("rxDamagedHeals", "warn", {
        pct: ee.baf2RxDamage
      });
      if (ee.baf2RxCryoCut) return li("rxFix_cryoCut", "warn");
      const ie = uK(ee);
      if ("noWater" === ee.baf2RxState && "cryo" === ie.HA) return li("noWater" === ee.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Ae = Me.fix === `${XK}rxFix_scramCool` || "idle" === ee.baf2RxState && ee.baf2RxTarget <= 0;
      if (Ae && ee.baf2RxFuel <= 0) return li("rxFix_noFuel", "warn");
      if (Ae && ee.baf2RxWaterIn <= 0 && (null !== (Qe = ee.baf2RxCryoIn) && void 0 !== Qe ? Qe : 0) <= 0) return li("rxFix_noWater", "warn");
      const we = Me.fix === `${XK}rxFix_scramCool` ? un(ee) : null;
      if (null !== we) return {
        key: we.key,
        params: {
          amount: we.amount
        },
        tone: "info"
      };
      if ("running" !== ee.baf2RxState && "idle" !== ee.baf2RxState && null !== Me.fix) return {
        key: Me.fix,
        params: {},
        tone: "scram" === ee.baf2RxState ? "info" : Ke ? "bad" : "warn"
      };
      var fe;
      if ("idle" === ee.baf2RxState && ee.baf2RxTarget <= 0) return {
        key: null !== (fe = Me.fix) && void 0 !== fe ? fe : `${XK}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Ne = ee.baf2RxCryoStarved;
      if ("cryo" === ie.HA && Ne && ie.needPerS > 0 && ie.usePerS < xK * ie.needPerS) return li("noWater" === Ne ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Pe = "cryo" === ie.HA,
        me = ie.needPerS > 0 && ie.usePerS < xK * ie.needPerS;
      if (Pe ? me || ie.makersShort > 0 && ie.pct < 100 : ie.pct < 100) {
        const Qe = Pe && me ? Math.floor(100 * ie.usePerS / ie.needPerS) : Math.min(100, ie.pct);
        if (ie.makersShort > 0) {
          return li(`${Pe?"rxCryoShortLine":"rxWaterShortLine"}${1===ie.makersShort?"One":""}${!Pe&&ee.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Qe,
            count: ie.makersShort
          })
        }
        return li(Pe ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Qe
        })
      }
      const pe = function(ee) {
        const [Qe, je, le] = ee.baf2RxStats, Me = uK(ee), ae = dn({
          fuelHeat: Qe,
          cooling: je,
          size: le
        }, "cryo" === Me.HA ? aQ.h : 1, !0);
        return Math.max(0, ae * VK(Me.HA) - Me.inPerS)
      }(ee);
      if (je && pe > 0) return li("cryo" === ie.HA ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(pe)
      });
      if (ae >= In) return li("rxHotLine", "warn");
      const ce = DK(ee, ee.baf2RxTarget);
      var ve;
      if (null !== ce.overheatS) return li("rxWillOverheat", "bad", {
        pct: ee.baf2RxTarget,
        time: ce.overheatS,
        safe: null !== (ve = ce.hotAbove) && void 0 !== ve ? ve : 100
      });
      if (Math.abs(ce.settle - ae) >= 3) return li("rxSettling", "info", {
        pct: ee.baf2RxTarget,
        heat: Math.round(ce.settle),
        time: ce.settleS
      });
      const Se = un(ee);
      if (null !== Se) return {
        key: Se.key,
        params: {
          amount: Se.amount
        },
        tone: "info"
      };
      const he = function(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Qe && ("running" !== Qe || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ee.rods ? `${On}rxLimitNoRods` : `${On}rxLimit_${yn(ee)}`
      }({
        rods: ee.baf2RxStats[3],
        ...Vn(ee)
      }, ee.baf2RxState, ee.baf2RxOut >= xK * ee.baf2RxMaxNow, !1);
      if (he === `${XK}rxLimit_size`) {
        const [Qe, , je, le] = ee.baf2RxStats, Me = le > 0 && Qe > 0 ? Math.ceil(je / (Qe / le) - 1e-9) : le, ae = ee.baf2RxDims.every((ee => ee >= Bj("reactor").max));
        if (Me < le) return li(ae ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Me,
          have: le
        });
        if (ae) return li("rxLimit_sizeMax", "info")
      }
      return null !== he ? {
        key: he,
        params: {},
        tone: "info"
      } : li("rxSteady", "ok", {
        pct: ee.baf2RxTarget
      })
    }

    function ai(ee) {
      var Qe;
      if (ee.melted) return li("rxMeltedBody", "bad");
      if (-1 === ee.bad) return li("rxFix_noRoom", "warn");
      if (ee.bad > 0) return li(1 === ee.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ee.bad
      });
      if (ee.left > 0) {
        const Qe = 1 === ee.left ? "One" : "";
        return li(ee.canFill ? `rxPlanLeft${Qe}` : `rxPlanLeftNoFill${Qe}`, "info", {
          count: ee.left
        })
      }
      if (0 === ee.rods) return li("rxLimitNoRods", "warn");
      const je = null !== (Qe = ee.idle) && void 0 !== Qe ? Qe : 0;
      return je > 0 ? li(1 === je ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: je
      }) : li("rxPlanReady", "ok")
    }

    function Ri(ee) {
      return Math.floor(Math.max(0, ee[1] - 1) / 2)
    }

    function ni(ee) {
      if (ee >= Un && ee < qn) {
        const Qe = ee - Un;
        return {
          key: 0 === Qe ? `${XK}rxWhy_rodAlone` : 1 === Qe ? `${XK}rxWhy_rodOne` : `${XK}rxWhy_rod`,
          params: {
            count: String(Qe),
            heat: String(An * (1 + wn * Qe))
          }
        }
      }
      return ee === qn ? {
        key: `${XK}rxWhy_channel`,
        params: {
          amount: String(Nn)
        }
      } : ee === Jn ? {
        key: `${XK}rxWhy_deadChannel`,
        params: {}
      } : ee === Wn ? {
        key: `${XK}rxWhy_graphite`,
        params: {}
      } : {
        key: `${XK}rxWhy_core`,
        params: {}
      }
    }
    const Yi = "buildAFactory2Game:";

    function ri(ee, Qe) {
      return 0 !== (ee.baf2RxFlags & Qe)
    }

    function oi(ee) {
      let {
        status: Qe,
        pending: je,
        store: le,
        explain: Me
      } = ee;
      const {
        t: ae
      } = (0, KM.F)(), Re = ri(Qe, Ue), ne = Qe.baf2RxTarget, Ye = Qe.baf2RxThrottle, re = function(ee) {
        return {
          press: () => {
            ee.throttlePress()
          },
          drag: Qe => {
            ee.throttleDrag(Qe)
          },
          release: () => {
            ee.throttleRelease()
          }
        }
      }(le), oe = null === (Ke = DK(Qe, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Ke - 10),
        red: Ke
      };
      var Ke;
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2RxThrottle", {
          Off: Re
        }),
        onClick: () => {
          Re && Me(`${Yi}rxWhy_startFirst`)
        },
        children: [(0, aa.jsx)("span", {
          className: "HideNarrow",
          children: ae(`${Yi}rxThrottle`)
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, aa.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: ne,
            disabled: Re,
            style: Re ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": ae(`${Yi}rxThrottle`),
            onPointerDown: () => {
              re.press();
              const ee = () => {
                window.removeEventListener("pointerup", ee), window.removeEventListener("pointercancel", ee), re.release()
              };
              window.addEventListener("pointerup", ee), window.addEventListener("pointercancel", ee)
            },
            onKeyUp: re.release,
            onChange: ee => {
              re.drag(Number(ee.target.value))
            }
          }), (0, aa.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${oe.amber}%, #ffb020 ${oe.amber}% ${oe.red}%, #ff3b30 ${oe.red}%)`
            },
            "aria-hidden": "true"
          }), (0, aa.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Ye}% + ${8*(1-Ye/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, aa.jsxs)("b", {
          children: [`${ne}%`, (0, aa.jsx)("i", {
            className: nM()("Baf2RxPendingDot", {
              On: je
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function Ki(ee) {
      let {
        status: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), le = DK(Qe, Qe.baf2RxTarget), Me = uK(Qe).HA, ae = je("cryo" === Me ? `${Yi}rxRateCryo` : `${Yi}rxRateWater`, {
        rate: dK(le.coolPerS)
      }), Re = je(`${Yi}rxChain`, {
        pct: String(Qe.baf2RxTarget),
        out: nY(le.out),
        heat: String(Math.round(le.settle)),
        coolant: ae
      }), ne = null !== le.coolantSecs ? le.coolantSecs >= 1 ? je("cryo" === Me ? `${Yi}rxThrottleCryoOut` : `${Yi}rxThrottleWaterOut`, {
        time: la(je, le.coolantSecs)
      }) : je("cryo" === Me ? `${Yi}rxThrottleCryoDry` : `${Yi}rxThrottleWaterDry`) : null;
      return (0, aa.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Re, null !== ne ? (0, aa.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", ne]
        }) : (0, aa.jsxs)("span", {
          children: [" \xb7 ", je(`${Yi}rxChainPellets`, {
            amount: YY(le.pelletsPerMin)
          })]
        })]
      })
    }

    function ii(ee) {
      let {
        view: Qe,
        store: je,
        explain: Me,
        explainOnce: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), {
        status: ne
      } = Qe, [Ye, re] = (0, le.useState)(!1), oe = ri(ne, Ue), ie = ri(ne, qe), Ae = !ri(ne, Ce), we = ne.baf2RxHeat > 100;
      return (0, aa.jsxs)(aa.Fragment, {
        children: [(0, aa.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, aa.jsx)(oi, {
            status: ne,
            pending: Qe.throttlePending,
            store: je,
            explain: Me
          }), (0, aa.jsx)(OK, {
            on: ie,
            label: ie ? Re(`${Yi}rxOdLeft`, {
              time: la(Re, ne.baf2RxOdLeft)
            }) : Re(`${Yi}rxOverdrive`),
            locked: Ae,
            pending: 0 !== (Qe.pendingFlags & qe),
            toggle: () => {
              Ae ? Me(`${Yi}rxOverdriveTier`, {
                amount: String(Ke(13))
              }) : ie ? je.setFlag(qe, !1) : Qe.odConfirmed ? je.setFlag(qe, !0) : re(!0)
            }
          }), oe || Qe.startGuard ? (0, aa.jsx)(jR.w, {
            disabled: Qe.busy.has("start") || Qe.startGuard,
            onClick: () => {
              je.tap("start", (() => {
                je.setFlag(Ue, !1)
              }))
            },
            children: Re(Qe.startGuard ? `${Yi}rxStarting` : `${Yi}rxStart`)
          }) : (0, aa.jsx)("span", {
            className: nM()("Baf2RxScram", {
              Pulse: we
            }),
            children: (0, aa.jsx)(jR.T, {
              onClick: () => {
                je.shutDown()
              },
              children: Re(`${Yi}rxScram`)
            })
          })]
        }), (0, aa.jsx)(Ki, {
          status: ne
        }), Ye && (0, aa.jsx)(IK, {
          id: "baf2RxOdTitle",
          title: `${Yi}rxOdConfirmTitle`,
          body: `${Yi}rxOdConfirmBody`,
          yes: `${Yi}rxOdConfirm`,
          cancel: () => {
            re(!1)
          },
          confirm: () => {
            re(!1), je.tap("odConfirm", (() => {
              je.confirmOverdrive(), je.setFlag(qe, !0)
            })), ae(`${Yi}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Ai(ee) {
      let {
        view: Qe,
        store: je,
        keepSize: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), {
        status: ae
      } = Qe;
      return (0, aa.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, aa.jsx)(kK, {
          kind: "reactor",
          dims: Qe.dims,
          cap: ae.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ee => {
            je.resize(ee)
          }
        }), le ? (0, aa.jsx)(jR.m, {
          onClick: le,
          children: Me(`${Yi}rxKeepSize`)
        }) : (0, aa.jsxs)(aa.Fragment, {
          children: [(0, aa.jsx)(OK, {
            on: Qe.guide,
            label: Me(`${Yi}rxGuide`),
            toggle: () => {
              je.toggleGuide()
            }
          }), ri(ae, Ie) && (0, aa.jsx)(OK, {
            on: Qe.starter,
            label: Me(`${Yi}rxStarter`),
            toggle: () => {
              je.toggleStarter()
            }
          }), (0, aa.jsx)(JK, {
            status: ae,
            store: je,
            busy: Qe.busy.has("fill")
          })]
        })]
      })
    }

    function wi(ee) {
      let {
        need: Qe,
        kind: je = "reactor",
        explain: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), ae = Qe.length <= 3, Re = Qe.reduce(((ee, Qe) => {
        let [, je] = Qe;
        return ee + je
      }), 0);
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2RxParts", {
          Compact: !ae
        }),
        onClick: () => {
          le("battery" === je ? `${Yi}batWhy_store` : `${Yi}rxShellHint`)
        },
        children: [Re > 0 && (0, aa.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Re ? Me(`${Yi}rxBlocksOne`) : Me(`${Yi}rxBlocks`, {
            blocks: String(Re)
          })
        }), 0 === Qe.length ? (0, aa.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Me("battery" === je ? `${Yi}batPartsDone` : `${Yi}rxShellDone`)
        }) : Dn(Qe).map((ee => {
          let [Qe, je, le] = ee;
          const Re = function(ee) {
            const Qe = MY[ee];
            if (void 0 === Qe) return null;
            const [je, le, Me] = jY[Qe].colour.map((ee => Math.round(255 * ee)));
            return `rgb(${je}, ${le}, ${Me})`
          }(Qe);
          return (0, aa.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, IM.h)(Me, Qe),
            children: [(0, aa.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Re ? {
                visibility: "hidden"
              } : {
                background: Re
              },
              title: Me(`${Yi}rxShopGhost`)
            }), (0, aa.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, aa.jsx)(AM.c, {
                itemName: Qe,
                amount: 0
              })
            }), (0, aa.jsx)("span", {
              className: "Baf2RxChipName",
              children: ae ? `${je} ${ne=(0,IM.h)(Me,Qe),ne.replace(/^(Reactor|Battery) (?=\S)/,"")}` : je
            }), le >= je ? (0, aa.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, aa.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: ae ? Me(`${Yi}rxShopShort`, {
                count: String(je - le)
              }) : "\u2212" + (je - le)
            })]
          }, Qe);
          var ne
        }))]
      })
    }
    const fi = "buildAFactory2Game:";

    function Ni(ee) {
      var Qe, je, Me, ae, Re, ne, Ye;
      let {
        store: re,
        close: oe
      } = ee;
      const {
        t: Ke
      } = (0, KM.F)(), ie = wR(), Ae = HK(re), {
        explained: we,
        explain: fe
      } = BK("baf2RxExplained"), Ne = (0, le.useCallback)(((ee, Qe) => {
        fe(Ke(ee, Qe))
      }), [fe, Ke]), Pe = null === Ae || void 0 === Ae ? void 0 : Ae.status, me = !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatReadOnly), pe = ee => {
        Pe && ie.send(Le, Te(Pe.baf2BatAt, ee))
      }, [ce, ve, Se] = null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.dims) && void 0 !== Qe ? Qe : [0, 0, 0], he = nY(null !== (je = null === Ae || void 0 === Ae ? void 0 : Ae.capacity) && void 0 !== je ? je : 0), Ge = !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatFormed), Fe = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatStored) && void 0 !== Me ? Me : 0, ge = Math.max(1, null !== (ae = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatIslandCap) && void 0 !== ae ? ae : 1), te = Math.min(100, 100 * Fe / ge), Be = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatNetPerS, ze = function(ee, Qe, je) {
        return je > 0 && Qe >= je ? "full" : void 0 !== ee && ee >= .05 ? "charging" : void 0 !== ee && ee <= -.05 && Qe > 0 ? "draining" : "steady"
      }(Be, Fe, null !== (Re = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatIslandCap) && void 0 !== Re ? Re : 0), Ue = null !== (ne = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatMadePerS) && void 0 !== ne ? ne : 0, qe = null !== (Ye = null === Pe || void 0 === Pe ? void 0 : Pe.baf2BatUsedPerS) && void 0 !== Ye ? Ye : 0;
      let Je, We = {},
        Ce = "info";
      if (Pe)
        if (Ge) "charging" === ze ? (Je = `${fi}batLine_charging`, We = {
          time: la(Ke, (ge - Fe) / Math.max(.05, null !== Be && void 0 !== Be ? Be : 0))
        }, Ce = "ok") : "draining" === ze ? (Je = `${fi}batLine_draining`, We = {
          time: la(Ke, Fe / Math.max(.05, -(null !== Be && void 0 !== Be ? Be : 0)))
        }, Ce = "warn") : Je = "full" === ze ? `${fi}batLine_full` : Fe <= 0 && qe > 0 ? `${fi}batLine_empty` : `${fi}batLine_steady`;
        else {
          var ye;
          const ee = ai({
            left: Pe.baf2BatNeed.reduce(((ee, Qe) => {
              let [, je] = Qe;
              return ee + je
            }), 0),
            bad: Pe.baf2BatBad,
            rods: 1,
            canFill: !0 === Pe.baf2BatCanFill,
            melted: !1
          });
          Je = ee.key, We = {
            count: String(null !== (ye = ee.params.count) && void 0 !== ye ? ye : 0)
          }, Ce = ee.tone
        }
      else Je = `${fi}batLine_steady`;
      const Ie = Math.max(Ue, qe, 1);
      return (0, aa.jsx)(QR.d, {
        close: oe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aa.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, aa.jsx)(AM.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, aa.jsxs)("div", {
                children: [(0, aa.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Ke(`${fi}batTitle`)
                }), Pe && (0, aa.jsxs)("p", {
                  className: nM()("Baf2RxSubtitle", {
                    good: Ge && "charging" === ze,
                    warn: Ge && "draining" === ze
                  }),
                  children: [ce, "\xd7", ve, "\xd7", Se, " \xb7 ", Ke(Ge ? `${fi}batState_${ze}` : `${fi}rxSubPlanShort`)]
                })]
              })]
            }), (0, aa.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Pe && !me && (0, aa.jsx)(sK, {
                kind: "battery",
                cap: Ge ? he : void 0,
                busy: null === Ae || void 0 === Ae ? void 0 : Ae.busy.has("apart"),
                apart: () => {
                  re.tap("apart", (() => {
                    pe("apart")
                  }))
                }
              }), (0, aa.jsx)(jR.p, {
                onClick: oe
              })]
            })]
          }), Ae && Pe && (0, aa.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, aa.jsxs)("div", {
              className: nM()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Ge
              }),
              children: [(0, aa.jsx)(FK, {
                kind: "Power",
                label: Ke(`${fi}batMade`),
                number: Ge ? `\u26a1 ${nY(Ue)}/s` : "\u2014",
                note: Ke(`${fi}batMadeNote`),
                share: Ge ? Ue / Ie : void 0,
                onExplain: () => {
                  Ne(`${fi}batWhy_made`)
                }
              }), (0, aa.jsx)(gK, {
                kind: "Power",
                step: Ge ? Qi(Ue, Ie) : 0,
                planned: !Ge
              }), (0, aa.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Ne(`${fi}batWhy_store`)
                },
                children: [(0, aa.jsx)(tK, {
                  max: 100,
                  bands: [{
                    upTo: Ge ? te : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, aa.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, aa.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Ge ? Ke(`${fi}batStoredOf`, {
                      amount: nY(Fe),
                      cap: nY(Pe.baf2BatIslandCap)
                    }) : Ke(`${fi}batWillHold`, {
                      cap: he
                    })
                  }), (0, aa.jsx)("span", {
                    children: Ke(`${fi}batAdds`, {
                      cap: he
                    })
                  }), Ge && (0, aa.jsx)("small", {
                    children: Ke(`${fi}batBreakNote`, {
                      cap: he
                    })
                  })]
                })]
              }), (0, aa.jsx)(gK, {
                kind: "Power",
                step: Ge ? Qi(qe, Ie) : 0,
                planned: !Ge
              }), (0, aa.jsx)(FK, {
                kind: "Power",
                label: Ke(`${fi}batUsed`),
                number: Ge ? `\u26a1 ${nY(qe)}/s` : "\u2014",
                note: Ke(`${fi}batUsedNote`),
                share: Ge ? qe / Ie : void 0,
                onExplain: () => {
                  Ne(`${fi}batWhy_used`)
                }
              })]
            }), (0, aa.jsx)(zK, {
              text: Ke(Je, We),
              tone: Ce,
              explained: we
            }), me ? (0, aa.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Ke(`${fi}rxNotYours`)
            }) : !Ge && (0, aa.jsxs)(aa.Fragment, {
              children: [(0, aa.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, aa.jsx)(kK, {
                  kind: "battery",
                  dims: Ae.dims,
                  cap: Pe.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ee => {
                    re.resize(ee)
                  }
                }), (0, aa.jsx)(OK, {
                  on: Ae.guide,
                  label: Ke(`${fi}rxGuide`),
                  toggle: () => {
                    re.toggleGuide()
                  }
                }), Pe.baf2BatCanFill && (0, aa.jsx)(jR.t, {
                  disabled: !eY("battery", Pe.baf2BatNeed) || Ae.busy.has("fill"),
                  onClick: () => {
                    re.tap("fill", (() => {
                      pe("fill")
                    }))
                  },
                  children: Ke(`${fi}rxFill`)
                })]
              }), (0, aa.jsx)(wi, {
                need: Pe.baf2BatNeed,
                kind: "battery",
                explain: Ne
              })]
            })]
          })]
        })
      })
    }
    const Pi = "buildAFactory2Game:",
      mi = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function ci(ee, Qe) {
      return ee === Tn ? null : Qe ? "#4a4440" : ee < qn ? mi[ee - Un] : ee === qn ? "#3fd0f0" : ee === Jn ? "#2c3e4c" : "#55585e"
    }

    function vi(ee) {
      let {
        inner: Qe,
        looks: je,
        layer: le,
        setLayer: Me,
        glow: ae,
        melted: Re,
        explain: ne
      } = ee;
      const {
        t: Ye
      } = (0, KM.F)(), [re, oe, Ke] = Qe, ie = Math.max(0, Math.min(oe - 1, le)), Ae = [];
      for (let fe = 0; fe < Ke; fe++)
        for (let ee = 0; ee < re; ee++) {
          var we;
          const Qe = null !== (we = je[(ie * Ke + fe) * re + ee]) && void 0 !== we ? we : Tn,
            le = ci(Qe, Re),
            Me = Qe >= Un && Qe < qn;
          Ae.push(null === le ? (0, aa.jsx)("circle", {
            cx: ee + .5,
            cy: fe + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ee},${fe}`) : (0, aa.jsx)("rect", {
            x: ee + .06,
            y: fe + .06,
            width: .88,
            height: .88,
            fill: le,
            opacity: Me && !Re ? .5 + .5 * ae : 1,
            onClick: ee => {
              ee.stopPropagation();
              const je = ni(Qe);
              ne(je.key, je.params)
            }
          }, `${ee},${fe}`))
        }
      return (0, aa.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, aa.jsx)("svg", {
          className: nM()("Baf2RxMapGrid", {
            Melted: Re
          }),
          viewBox: `0 0 ${Math.max(1,re)} ${Math.max(1,Ke)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Ye(`${Pi}rxWhy_core`),
          onClick: () => {
            ne(`${Pi}rxWhy_core`, {})
          },
          children: Ae
        }), oe > 1 && (0, aa.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, aa.jsx)("button", {
            type: "button",
            "aria-label": Ye(`${Pi}rxLayerDown`),
            disabled: ie <= 0,
            onClick: () => {
              Me(ie - 1)
            },
            children: "\u25bc"
          }), (0, aa.jsxs)("span", {
            children: [(0, aa.jsx)("span", {
              className: "HideNarrow",
              children: Ye(`${Pi}rxLayer`, {
                n: String(ie + 1),
                of: String(oe)
              })
            }), (0, aa.jsx)("span", {
              className: "ShowNarrow",
              children: Ye(`${Pi}rxLayerShort`, {
                n: String(ie + 1),
                of: String(oe)
              })
            })]
          }), (0, aa.jsx)("button", {
            type: "button",
            "aria-label": Ye(`${Pi}rxLayerUp`),
            disabled: ie >= oe - 1,
            onClick: () => {
              Me(ie + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Si = "buildAFactory2Game:",
      Gi = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Sn,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: xn,
        kind: "red"
      }],
      Fi = [50, Sn, 100];

    function gi(ee) {
      let {
        stats: Qe,
        t: je,
        explain: le
      } = ee;
      const Me = yn(Qe),
        ae = Math.max(1, Qe.fuelHeat, Qe.cooling, Qe.size),
        Re = [
          ["fuel", `${Si}rxBarRods`, Qe.fuelHeat],
          ["cooling", `${Si}rxBarCooling`, Qe.cooling],
          ["size", `${Si}rxBarSize`, Qe.size]
        ];
      return (0, aa.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          le(`${Si}rxWhy_bars`)
        },
        children: [(0, aa.jsx)("span", {
          className: "Baf2RxMostLine",
          children: je(`${Si}rxMost`, {
            amount: nY(Math.min(Qe.fuelHeat, Qe.cooling, Qe.size))
          })
        }), (0, aa.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Re.map((ee => {
            let [Qe, le, Re] = ee;
            return (0, aa.jsxs)("span", {
              className: nM()("Baf2RxMostBar", Qe, {
                Low: Qe === Me
              }),
              children: [(0, aa.jsx)("small", {
                children: je(le)
              }), (0, aa.jsx)("i", {
                children: (0, aa.jsx)("b", {
                  style: {
                    width: 100 * Re / ae + "%"
                  }
                })
              })]
            }, Qe)
          }))
        })]
      })
    }

    function ti(ee) {
      var Qe;
      let {
        view: je,
        heat: Me,
        settle: ae,
        settleLine: Re,
        settleBad: ne,
        explain: Ye
      } = ee;
      const {
        t: re
      } = (0, KM.F)(), {
        status: oe
      } = je, Ke = oe.baf2RxAt.join(","), [ie, Ae] = (0, le.useState)((() => Ri(je.inner)));
      (0, le.useEffect)((() => {
        Ae(Ri(je.inner))
      }), [Ke, je.inner[1]]);
      const we = null !== (Qe = je.plan) && void 0 !== Qe ? Qe : Vn(oe),
        fe = je.plan ? je.plan.powerPerUnit : oe.baf2RxStats[8],
        Ne = null === Me ? null : "alarm" === (Pe = Xn(oe)) ? "red" : "hot" === Pe ? "hot" : "warm" === Pe ? "warm" : "cold";
      var Pe;
      const me = !oe.baf2RxFormed && function(ee, Qe) {
          return 0 !== (ee.baf2RxFlags & Qe)
        }(oe, Je),
        pe = oe.baf2RxDamage,
        ce = oe.baf2RxDamageTrend;
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2RxCore", null !== Ne && void 0 !== Ne ? Ne : "plan"),
        children: [(0, aa.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, aa.jsx)(vi, {
            inner: je.inner,
            looks: je.looks,
            layer: ie,
            setLayer: Ae,
            glow: oe.baf2RxFormed ? oe.baf2RxThrottle / 100 : 1,
            melted: me,
            explain: Ye
          }), (0, aa.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Ye(`${Si}rxWhy_heat`)
            },
            children: [null !== Me ? (0, aa.jsxs)(aa.Fragment, {
              children: [(0, aa.jsx)("b", {
                children: re(`${Si}rxHeatPct`, {
                  pct: String(Me)
                })
              }), (0, aa.jsx)("span", {
                className: nM()("Baf2RxBand", Ne),
                children: re(`${Si}rxBand_${Ne}`)
              })]
            }) : (0, aa.jsx)("b", {
              children: re(`${Si}rxHeat`)
            }), null !== Re && (0, aa.jsx)("span", {
              className: nM()("Baf2RxSettle", {
                Bad: ne
              }),
              children: Re
            }), pe >= 1 && (0, aa.jsxs)("span", {
              className: nM()("Baf2RxDamage", ce),
              children: [re(`${Si}rxDamageLine`, {
                pct: String(pe)
              }), " \xb7 ", re(`${Si}rxDamage_${ce}`), (0, aa.jsx)("i", {
                children: (0, aa.jsx)("b", {
                  style: {
                    width: `${Math.min(100,pe)}%`
                  }
                })
              })]
            })]
          }), (0, aa.jsx)(tK, {
            max: xn,
            bands: Gi,
            ticks: Fi,
            now: Me,
            settle: ae,
            settleTone: ne ? "bad" : null,
            onExplain: () => {
              Ye(`${Si}rxWhy_heat`)
            }
          })]
        }), (0, aa.jsx)(gi, {
          stats: we,
          t: re,
          explain: Ye
        }), fe > 0 && (0, aa.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Ye(`${Si}rxWhy_perPellet`)
          },
          children: re(`${Si}rxPerPellet`, {
            amount: nY(fe)
          })
        })]
      })
    }

    function Bi(ee, Qe) {
      var je;
      if (!ee.baf2RxStore) return {
        note: Qe(`${Si}rxUpTo`, {
          amount: nY(ee.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [le, Me] = ee.baf2RxStore, ae = Me > 0 ? le / Me : 0, Re = String(Math.floor(100 * ae)), ne = null !== (je = ee.baf2RxStoreNetPerS) && void 0 !== je ? je : 0, Ye = function(ee) {
        var Qe, je;
        const [le, Me] = null !== (Qe = ee.baf2RxStore) && void 0 !== Qe ? Qe : [0, 0], ae = null !== (je = ee.baf2RxStoreNetPerS) && void 0 !== je ? je : 0;
        return Me > 0 && le >= Me - 1 ? "running" === ee.baf2RxState ? `${XK}rxStoreFull` : `${XK}rxStoreFullOnly` : ae > .05 ? `${XK}rxStoreLine` : ae < -.05 ? "running" === ee.baf2RxState ? `${XK}rxStoreUsesMore` : `${XK}rxStoreDraining` : `${XK}rxStorePct`
      }(ee);
      return {
        note: Qe(Ye, Ye === `${Si}rxStoreLine` ? {
          pct: Re,
          time: la(Qe, (Me - le) / ne)
        } : {
          pct: Re
        }),
        share: ae
      }
    }

    function zi(ee) {
      let {
        view: Qe,
        explain: je,
        preview: le
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), {
        status: ae
      } = Qe, Re = tn(zn(...Qe.dims)), ne = ei(ae), Ye = Math.min(Math.round(ae.baf2RxFuel), Re.fuel), re = "running" === ae.baf2RxState, oe = re ? Qi(ae.baf2RxOut, ae.baf2RxMaxNow) : 0, Ke = function(ee, Qe, je) {
        const le = uK(ee),
          Me = "cryo" === le.HA,
          ae = je ? je.coolantSecs : le.pct >= 100 && ee.baf2RxOut >= 1 ? DK(ee, ee.baf2RxThrottle).coolantSecs : null;
        let Re, ne = !1;
        if (le.pct < 100) {
          const je = 1 === le.makersShort,
            ae = !Me && ee.baf2RxCryoOpen ? "OrCryo" : "";
          Re = le.makersShort > 0 ? Qe(Me ? `${Si}rxCryoAddMixer${je?"":"s"}` : `${Si}rxWaterAddCondenser${je?"":"s"}${ae}`, {
            count: String(le.makersShort)
          }) : Qe(`${Si}rxWaterNeeds`, {
            rate: dK(le.needPerS)
          })
        } else if (null !== ae) Re = Qe(`${Si}rxWaterRunsOut`, {
          time: la(Qe, ae)
        });
        else if (le.waterBeside > 0) Re = Qe(`${Si}rxCryoPlusWater`, {
          rate: dK(le.waterBeside)
        });
        else {
          const ee = function(ee) {
            return ee.inPerS <= 0 ? "rxWaterNoSupply" : ee.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(le);
          ne = "rxWaterNoSupply" === ee, Re = Qe(`${Si}${ee}`, {
            amount: nY(le.stored)
          })
        }
        return {
          kind: Me ? "Cryo" : "Water",
          label: Qe(Me ? `${Si}rxCryo` : `${Si}rxWater`),
          number: `${dK(le.usePerS)}/s`,
          preview: je ? `${dK(je.coolPerS)}/s` : null,
          note: Re,
          tone: "noWater" === ee.baf2RxState ? "danger" : ne ? "warn" : (Ye = le.pct, re = ae, Ye < 100 ? "danger" : null === re ? null : re < 300 ? "danger" : "warn"),
          share: le.pct / 100,
          why: Me ? `${Si}rxWhy_cryo` : `${Si}rxWhy_water`,
          short: le.pct < 100
        };
        var Ye, re
      }(ae, Me, le), ie = QY(ae, Re.waste, ne), Ae = Bi(ae, Me), we = DK(ae, ae.baf2RxTarget), fe = re && Math.abs(we.settle - ae.baf2RxHeat) >= 3, Ne = le ? le.pelletsPerMin / 60 : null;
      return (0, aa.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aa.jsx)(FK, {
            kind: "Fuel",
            label: Me(`${Si}rxFuel`),
            number: String(Ye),
            preview: null !== Ne && Ne > 0 && ae.baf2RxFuel > 0 ? la(Me, ae.baf2RxFuel / Ne) : null,
            note: ae.baf2RxFuel <= 0 ? Me(`${Si}rxFuelEmpty`) : ne > 0 ? Me(`${Si}rxFuelLeft`, {
              time: la(Me, ae.baf2RxFuel / ne)
            }) : Me(1 === Ye ? `${Si}rxFuelPellet` : `${Si}rxFuelPellets`),
            tone: "noFuel" === ae.baf2RxState ? "danger" : ae.baf2RxFuel < 2 ? "warn" : null,
            share: ae.baf2RxFuel / Re.fuel,
            onExplain: () => {
              je(`${Si}rxWhy_fuel`)
            }
          }), (0, aa.jsx)(FK, {
            kind: Ke.kind,
            label: Ke.label,
            number: Ke.number,
            preview: Ke.preview,
            note: Ke.note,
            tone: Ke.tone,
            share: Ke.share,
            onExplain: () => {
              je(Ke.why)
            }
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aa.jsx)(gK, {
            kind: "Fuel",
            step: oe,
            short: "noFuel" === ae.baf2RxState
          }), (0, aa.jsx)(gK, {
            kind: Ke.kind,
            step: oe,
            short: Ke.short || "noWater" === ae.baf2RxState
          })]
        }), (0, aa.jsx)(ti, {
          view: Qe,
          heat: ae.baf2RxHeat,
          settle: Math.min(xn, we.settle),
          settleLine: fe ? Me(`${Si}rxHeatSettles`, {
            pct: String(Math.round(we.settle)),
            time: la(Me, we.settleS)
          }) : null,
          settleBad: we.settle > 100,
          explain: je
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aa.jsx)(gK, {
            kind: "Power",
            step: oe
          }), (0, aa.jsx)(gK, {
            kind: "Waste",
            step: re && ae.baf2RxFuel - ae.baf2RxPu > 0 ? oe : 0,
            short: ie.full
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aa.jsx)(FK, {
            kind: "Power",
            label: Me(`${Si}rxPowerOut`),
            number: `\u26a1 ${nY(ae.baf2RxOut)}/s`,
            preview: le ? nY(le.out) : null,
            note: Ae.note,
            share: Ae.share,
            onExplain: () => {
              je(`${Si}rxWhy_power`)
            }
          }), (0, aa.jsx)(FK, {
            kind: "Waste",
            label: Me(`${Si}rxWaste`),
            number: `${Math.floor(ae.baf2RxWaste)}/${Re.waste}`,
            note: ie.full ? Me(`${Si}rxWasteFull`) : null !== ie.fullInS ? Me(`${Si}rxWasteFullIn`, {
              time: la(Me, ie.fullInS)
            }) : Me(`${Si}rxWasteSpent`),
            tone: "wasteFull" === ae.baf2RxState ? "danger" : ie.full ? "warn" : null,
            share: ae.baf2RxWaste / Re.waste,
            onExplain: () => {
              je(`${Si}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Li(ee) {
      let {
        view: Qe,
        explain: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = Qe.plan;
      if (!Me) return null;
      const ae = Me.fuelHeat <= 0 ? null : Me.cooling > 0 ? Math.min(xn, 100 * Me.fuelHeat / Me.cooling) : xn,
        Re = le(`${Si}rxPlanAtFull`);
      return (0, aa.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, aa.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aa.jsx)(FK, {
            kind: "Fuel",
            label: le(`${Si}rxFuel`),
            number: le(`${Si}rxPlanPerMin`, {
              amount: YY(Me.pelletsPerMin)
            }),
            note: le(`${Si}rxPlanPellets`),
            onExplain: () => {
              je(`${Si}rxWhy_fuel`)
            }
          }), (0, aa.jsx)(FK, {
            kind: "Water",
            label: le(`${Si}rxWater`),
            number: `${dK(Me.waterPerS)}/s`,
            note: Qe.status.baf2RxCryoOpen && Me.waterPerS > 0 ? le(`${Si}rxPlanOrCryo`, {
              rate: dK(dn(Me, aQ.h) * aQ.s)
            }) : Re,
            onExplain: () => {
              je(`${Si}rxWhy_water`)
            }
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aa.jsx)(gK, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, aa.jsx)(gK, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, aa.jsx)(ti, {
          view: Qe,
          heat: null,
          settle: ae,
          settleLine: null === ae ? null : le(`${Si}rxPlanHeat`, {
            pct: String(Math.round(ae))
          }),
          settleBad: null !== ae && ae > 100,
          explain: je
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, aa.jsx)(gK, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, aa.jsx)(gK, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, aa.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, aa.jsx)(FK, {
            kind: "Power",
            label: le(`${Si}rxPowerOut`),
            number: `\u26a1 ${nY(Me.max)}/s`,
            note: Re,
            onExplain: () => {
              je(`${Si}rxWhy_power`)
            }
          }), (0, aa.jsx)(FK, {
            kind: "Waste",
            label: le(`${Si}rxWaste`),
            number: le(`${Si}rxPlanPerMin`, {
              amount: YY(Me.pelletsPerMin)
            }),
            note: le(`${Si}rxWasteSpent`),
            onExplain: () => {
              je(`${Si}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Ti = "buildAFactory2Game:";

    function Ui(ee, Qe) {
      return 0 !== (ee.baf2RxFlags & Qe)
    }

    function qi(ee) {
      var Qe, je;
      let {
        store: Me,
        close: ae
      } = ee;
      const {
        t: Re
      } = (0, KM.F)(), ne = HK(Me), {
        explained: Ye,
        hinting: re,
        explain: oe,
        explainOnce: Ke
      } = BK("baf2RxExplained"), ie = (0, le.useCallback)(((ee, Qe) => {
        oe(Re(ee, Qe))
      }), [oe, Re]), Ae = (0, le.useCallback)(((ee, Qe) => {
        Ke(ee, Re(ee, Qe))
      }), [Ke, Re]), [we, fe] = (0, le.useState)(!1), [Ne, Pe] = (0, le.useState)(!1), me = null === ne || void 0 === ne ? void 0 : ne.status, pe = null === me || void 0 === me ? void 0 : me.baf2RxAt.join(","), ce = !0 === (null === me || void 0 === me ? void 0 : me.baf2RxFormed);
      (0, le.useEffect)((() => {
        Pe(!1), fe(!1)
      }), [pe, ce]), (0, le.useEffect)((() => () => {
        Me.closed()
      }), [Me]);
      const ve = void 0 !== me && Ui(me, ye),
        Se = me ? ce ? Xn(me) : null !== ne && void 0 !== ne && ne.plan ? function(ee, Qe) {
          if (ee <= 0) return "off";
          if (Qe <= 0) return "alarm";
          const je = 100 * ee / Qe;
          return je < 50 ? "calm" : je < In ? "warm" : je <= 100 ? "hot" : "alarm"
        }(ne.plan.fuelHeat, ne.plan.cooling) : "off" : "off",
        he = me ? En(me) : null,
        Ge = ne ? ce ? Mi(ne.status) : function(ee) {
          var Qe, je;
          const {
            status: le
          } = ee;
          return ai({
            left: le.baf2RxNeed.reduce(((ee, Qe) => {
              let [, je] = Qe;
              return ee + je
            }), 0),
            bad: le.baf2RxBad,
            rods: null !== (Qe = null === (je = ee.plan) || void 0 === je ? void 0 : je.rods) && void 0 !== Qe ? Qe : 0,
            canFill: Ui(le, We),
            melted: Ui(le, Je),
            idle: ee.looks.reduce(((ee, Qe) => ee + (Qe === Jn ? 1 : 0)), 0)
          })
        }(ne) : null,
        Fe = re && null !== Ge && ("ok" === Ge.tone || "info" === Ge.tone),
        ge = me ? function(ee) {
          const Qe = 0 !== (ee.baf2RxFlags & Ue),
            je = ee.baf2RxHeat < Gn;
          return 0 !== (ee.baf2RxFlags & Je) || je && (Qe || !ee.baf2RxFormed) ? null : ee.baf2RxFormed && !Qe ? {
            key: `${On}rxApartScram`,
            params: {}
          } : {
            key: `${On}rxApartCooling`,
            params: {
              pct: String(Gn)
            }
          }
        }(me) : null,
        [te, Be, ze] = null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.dims) && void 0 !== Qe ? Qe : [0, 0, 0],
        Le = `${te}\xd7${Be}\xd7${ze}`;
      return (0, aa.jsx)(QR.d, {
        close: ae,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, aa.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, aa.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, aa.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, aa.jsx)(bK, {
                mood: Se
              }), (0, aa.jsxs)("div", {
                children: [(0, aa.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Re(`${Ti}rxTitle`)
                }), ne && (0, aa.jsxs)("p", {
                  className: nM()("Baf2RxSubtitle", ce && (null === he || void 0 === he ? void 0 : he.tone)),
                  children: [ce && !ve ? (0, aa.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Re(`${Ti}rxChangeSize`),
                    onClick: () => {
                      if (!me) return;
                      const ee = Ui(me, Ue);
                      var Qe;
                      (Qe = {
                        scram: ee,
                        heat: me.baf2RxHeat
                      }).scram && Qe.heat < Gn ? fe(!0) : ie(ee ? `${Ti}rxResizeCooling` : `${Ti}rxResizeHot`, {
                        pct: String(Gn)
                      })
                    },
                    children: [Le, " \u270e"]
                  }) : Le, " \xb7 ", Re(ce ? null !== (je = null === he || void 0 === he ? void 0 : he.label) && void 0 !== je ? je : `${Ti}rxState_running` : `${Ti}rxSubPlanShort`)]
                })]
              })]
            }), (0, aa.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ne && !ve && (0, aa.jsx)(sK, {
                kind: "reactor",
                busy: ne.busy.has("apart"),
                whyNot: ge ? () => {
                  ie(ge.key, ge.params)
                } : null,
                apart: () => {
                  Me.tap("apart", (() => {
                    Me.send("apart")
                  }))
                }
              }), (0, aa.jsx)(jR.p, {
                onClick: ae
              })]
            })]
          }), ne && Ge && (0, aa.jsxs)("div", {
            className: "Baf2RxBody",
            children: [ce ? (0, aa.jsx)(zi, {
              view: ne,
              explain: ie,
              preview: ZK(ne.status)
            }) : (0, aa.jsx)(Li, {
              view: ne,
              explain: ie
            }), (0, aa.jsx)(zK, {
              text: Fe ? `${ji(Re,Ge)} ${Re(`${Ti}rxTapHint`)}` : ji(Re, Ge),
              tone: Ge.tone,
              explained: Ye
            }), ve ? (0, aa.jsxs)(aa.Fragment, {
              children: [(0, aa.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Re(`${Ti}rxNotYours`)
              }), (0, aa.jsx)(WK, {
                status: ne.status,
                store: Me,
                readOnly: !0
              })]
            }) : ce && !Ne ? (0, aa.jsxs)(aa.Fragment, {
              children: [(0, aa.jsx)(ii, {
                view: ne,
                store: Me,
                explain: ie,
                explainOnce: Ae
              }), void 0 !== ne.status.baf2RxLayout && UK(ne.status) && (0, aa.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, aa.jsx)(WK, {
                  status: ne.status,
                  store: Me,
                  readOnly: !1,
                  bare: !0
                }), (0, aa.jsx)(JK, {
                  status: ne.status,
                  store: Me,
                  busy: ne.busy.has("fill")
                })]
              })]
            }) : (0, aa.jsxs)(aa.Fragment, {
              children: [(0, aa.jsx)(Ai, {
                view: ne,
                store: Me,
                keepSize: ce ? () => {
                  Pe(!1)
                } : void 0
              }), Zn(ne.dims, ne.status.baf2RxDims) && (0, aa.jsx)(wi, {
                need: ne.status.baf2RxNeed,
                explain: ie
              }), (0, aa.jsx)(WK, {
                status: ne.status,
                store: Me,
                readOnly: !1
              })]
            }), we && (0, aa.jsx)(IK, {
              id: "baf2ResizeTitle",
              title: `${Ti}rxResizeConfirmTitle`,
              body: `${Ti}rxResizeConfirmBody`,
              yes: `${Ti}rxChangeSize`,
              cancel: () => {
                fe(!1)
              },
              confirm: () => {
                fe(!1), Pe(!0)
              }
            })]
          })]
        })
      })
    }
    class Ji {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ee) {
        this.view = ee;
        for (const Qe of this.listeners) Qe()
      }
      get() {
        return this.view
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function Wi(ee) {
      let {
        requests: Qe,
        store: je,
        power: Me,
        water: ae,
        reactor: Re,
        battery: ne,
        collider: Ye,
        terminal: re,
        quests: oe,
        tutorial: Ke,
        close: ie,
        leave: Ae,
        askIslands: we,
        showCore: fe,
        openSocial: Ne
      } = ee;
      const {
        userContext: Pe
      } = (0, rn.c)(), me = Yn.featureFlags.useSocialFeatures && Pe.isLoggedIn(), [pe, ce] = (0, le.useState)((() => je.get()));
      (0, le.useEffect)((() => je.subscribe((() => {
        ce(je.get())
      }))), [je]);
      const ve = "islands" === (null === pe || void 0 === pe ? void 0 : pe.kind) ? pe.backToCore : void 0;
      return (0, aa.jsxs)(dR, {
        requests: Qe,
        children: ["core" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(Oo, {
          view: pe.core,
          close: ie,
          askIslands: we
        }), "dropMap" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(Vo, {
          message: pe.dropMap,
          quests: oe,
          close: ie,
          leave: Ae
        }), "islands" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(AK, {
          message: pe.islands,
          arrivedAtMs: pe.arrivedAtMs,
          close: ve ? () => {
            fe(ve)
          } : ie,
          leave: Ae,
          openSocial: me ? Ne : null
        }), "quests" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(ro, {
          store: oe,
          tutorial: Ke,
          close: ie
        }), "transfer" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(zr, {
          message: pe.transfer,
          arrivedAtMs: pe.arrivedAtMs,
          close: ie,
          leave: Ae
        }), "power" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(oR, {
          store: Me,
          close: ie
        }), "water" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(bR, {
          store: ae,
          close: ie
        }), "reactor" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(qi, {
          store: Re,
          close: ie
        }), "battery" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(Ni, {
          store: ne,
          close: ie
        }), "collider" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(OY, {
          store: Ye,
          close: ie
        }), "terminal" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (0, aa.jsx)(GK, {
          store: re,
          close: ie,
          send: ee => {
            Qe.send(RQ, ee)
          }
        })]
      })
    }
    var Ci = je(42391);

    function yi(ee, Qe) {
      return ee.distSq - Qe.distSq
    }
    class Ii {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ee, Qe, je, le) {
        let Me = this.pool[this.list.length];
        Me || (Me = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Qe,
          liftRem: je,
          dot: le
        }, this.pool.push(Me)), Me.x = ee.x, Me.y = ee.y, Me.distSq = ee.distSq, Me.element = Qe, Me.liftRem = je, Me.dot = le, this.list.push(Me)
      }
    }
    class Hi {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ee, this.sizes = new WeakMap, this.observer = new ResizeObserver((ee => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Qe of ee) {
            const ee = Qe.borderBoxSize[0];
            "dot" !== Qe.target.dataset.crowded && 0 !== ee.inlineSize && 0 !== ee.blockSize && this.sizes.set(Qe.target, {
              width: ee.inlineSize,
              height: ee.blockSize
            })
          }
        })), this.remPx = 16, this.fK = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.kS = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.kS)
      }
      observe(ee) {
        this.observer.observe(ee)
      }
      unobserve(ee) {
        this.observer.unobserve(ee)
      }
      run(ee) {
        const Qe = ee.list;
        Qe.sort(yi);
        const je = this.pxPerVw,
          le = this.pxPerVh;
        this.fK.length = 0, this.hud && this.fK.push(...this.hud.boxes(performance.now()));
        for (const ae of Qe) {
          var Me;
          const ee = this.sizes.get(ae.element);
          let Qe = "no";
          if (ee && ee.width > 0) {
            const Me = ae.x * je,
              Re = ae.y * le - ae.liftRem * this.remPx;
            this.fit(Me, Re, ee.width, ee.height) || (Qe = ae.dot && this.fit(Me, Re, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Me = ae.element.dataset.crowded) && void 0 !== Me ? Me : "no") !== Qe && ("no" === Qe ? delete ae.element.dataset.crowded : ae.element.dataset.crowded = Qe), "hidden" !== Qe && (0, Ci.b)(ae.element, ae.x, ae.y)
        }
        Qe.length = 0
      }
      fit(ee, Qe, je, le) {
        const Me = ee - je / 2,
          ae = ee + je / 2,
          Re = Qe - le,
          ne = this.fK;
        for (let Ye = 0; Ye < ne.length; Ye += 4)
          if (Me < ne[Ye + 1] - 2 && ae > ne[Ye] + 2 && Re < ne[Ye + 3] - 2 && Qe > ne[Ye + 2] + 2) return !1;
        return ne.push(Me, ae, Re, Qe), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.kS)
      }
    }
    const si = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class bi {
      constructor() {
        this.cards = si.map((ee => document.getElementsByClassName(ee))), this.watched = si.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ee) {
        ee - this.refreshedAt > 1e3 && (this.refreshedAt = ee, this.stale = !0);
        for (let je = 0; je < this.cards.length; je++) {
          var Qe;
          const ee = null !== (Qe = this.cards[je][0]) && void 0 !== Qe ? Qe : null;
          ee !== this.watched[je] && this.watch(je, ee)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ee = 0; ee < this.watched.length; ee++) this.watch(ee, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ee = this.list;
        ee.length = 0;
        for (const Qe of this.watched) {
          if (!Qe || Qe.closest(".NoRoom")) continue;
          const je = Qe.getBoundingClientRect();
          let le = je.top,
            Me = je.bottom;
          if (Qe === this.watched[0] && this.hud) {
            const ee = this.hud.getBoundingClientRect();
            le = Math.max(le, ee.top), Me = Math.min(Me, ee.bottom)
          }
          je.width > 0 && Me > le && ee.push(je.left, je.right, le, Me)
        }
      }
      watch(ee, Qe) {
        const je = this.watched[ee];
        var le, Me;
        (je && this.sizes.unobserve(je), this.watched[ee] = Qe, this.stale = !0, Qe && this.sizes.observe(Qe), 0 === ee) && (null === (le = this.hud) || void 0 === le || le.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.closest(".Baf2QuestHud")) && void 0 !== Me ? Me : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var di = je(42397);
    class ki {
      constructor(ee) {
        this.onElement = ee, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ee) {
        const Qe = [];
        for (let je = 0; je + 4 < ee.length; je += 5) {
          const le = [ee[je], ee[je + 1], ee[je + 2]];
          Qe.push({
            key: le.join(","),
            pos: le,
            status: kl[ee[je + 3]],
            kind: PQ[ee[je + 4]]
          })
        }
        this.markers = Qe, this.keys = new Set(Qe.map((ee => {
          let {
            key: Qe
          } = ee;
          return Qe
        }))), this.notify()
      }
      covers(ee) {
        return this.keys.has(ee)
      }
      get() {
        return this.markers
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      bind(ee) {
        let Qe = this.refs.get(ee);
        return Qe || (Qe = Qe => {
          const je = this.elements.get(ee);
          var le, Me;
          je && (null === (le = this.onElement) || void 0 === le || le.call(this, je, !1));
          Qe ? (this.elements.set(ee, Qe), null === (Me = this.onElement) || void 0 === Me || Me.call(this, Qe, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Qe)), Qe
      }
      onAfterRender(ee, Qe, je) {
        for (const le of this.markers) {
          const Me = this.elements.get(le.key);
          if (!Me) continue;
          const ae = (0, di.c)(Me, ee, Qe, le.pos, 1.05, 24);
          ae && je.add(ae, Me, .45, !0)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    const Oi = {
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
    const Xi = (0, le.memo)((function(ee) {
        let {
          status: Qe,
          kind: je,
          bindRef: le
        } = ee;
        const {
          t: Me
        } = (0, KM.F)(), ae = function(ee, Qe) {
          var je;
          if ("noFuel" === ee) {
            var le, Me;
            const ee = null === (le = hQ[Qe]) || void 0 === le || null === (Me = le.fuels) || void 0 === Me ? void 0 : Me.find((ee => XQ.includes(ee)));
            return null !== ee && void 0 !== ee ? ee : Oi.noFuel
          }
          return void 0 !== (null === (je = hQ[Qe]) || void 0 === je ? void 0 : je.cryoMade) ? "noOutlet" === ee ? "Fluid Pipe" : "noInput" === ee ? "Biomass" : Oi[ee] : Oi[ee]
        }(Qe, je);
        return (0, aa.jsxs)("div", {
          className: nM()("Baf2StallMarker", Qe),
          ref: le,
          hidden: !0,
          children: [ae && (0, aa.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, aa.jsx)(AM.c, {
              itemName: ae,
              amount: 0
            })
          }), (0, aa.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Qe ? "?" : "!"
          }), (0, aa.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Me(`buildAFactory2Game:stallTag_${Qe}`)
          })]
        })
      })),
      xi = (0, le.memo)((function(ee) {
        let {
          controller: Qe
        } = ee;
        const [je, Me] = (0, le.useState)((() => Qe.get()));
        return (0, le.useEffect)((() => (Me(Qe.get()), Qe.subscribe((() => {
          Me(Qe.get())
        })))), [Qe]), (0, aa.jsx)("div", {
          className: "Baf2StallMarkers",
          children: je.map((ee => (0, aa.jsx)(Xi, {
            status: ee.status,
            kind: ee.kind,
            bindRef: Qe.bind(ee.key)
          }, ee.key)))
        })
      })),
      Ei = aj.k + 150;
    class Vi {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ee, Qe) {
        const je = Qe - ee;
        null === this.offset || je < this.offset ? this.offset = je : this.offset = Math.min(je, this.offset + .02 * (Qe - this.sampledAt)), this.sampledAt = Qe
      }
      toLocal(ee) {
        var Qe;
        return ee + (null !== (Qe = this.offset) && void 0 !== Qe ? Qe : 0) + Ei
      }
    }
    var ui = je(42399);
    const Zi = 15 * Math.PI / 180,
      Di = Math.SQRT2,
      eA = [4, 2];

    function QA(ee, Qe) {
      const je = [1 / 0, 1 / 0, 1 / 0],
        le = [-1 / 0, -1 / 0, -1 / 0];
      for (const Ye of ee)
        for (let ee = 0; ee < 3; ee++) je[ee] = Math.min(je[ee], Ye[ee]), le[ee] = Math.max(le[ee], Ye[ee]);
      const Me = (je[0] + le[0]) / 2,
        ae = (je[1] + le[1]) / 2,
        Re = (je[2] + le[2]) / 2;
      let ne = 0;
      for (const Ye of ee) ne = Math.max(ne, Math.hypot(Ye[0] - Me, Ye[1] - ae, Ye[2] - Re));
      return {
        x: Me,
        y: ae,
        z: Re,
        r: ne + Qe
      }
    }

    function jA(ee, Qe, je) {
      const le = Qe.x - ee.x,
        Me = Qe.y - ee.y,
        ae = Qe.z - ee.z,
        Re = Math.sqrt(le * le + Me * Me + ae * ae);
      if (Re <= Qe.r + 8) return 1;
      const ne = Qe.r / Re,
        Ye = Math.sqrt(1 - ne * ne),
        re = Ye < -ee.cosHalf,
        oe = (le * ee.dx + Me * ee.dy + ae * ee.dz) / Re;
      if (!re && oe < ee.cosHalf * Ye - ee.sinHalf * ne) return 0;
      const Ke = je * Di * ee.frameMs * ee.pxPerBlock / (Re - Qe.r);
      for (let ie = 0; ie < eA.length; ie++)
        if (Ke * eA[ie] <= 1) return eA[ie];
      return 1
    }

    function lA(ee, Qe) {
      return {
        name: ee,
        at: Qe,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const MA = [0, 0, 0];

    function aA(ee, Qe, je) {
      let [, le, Me, ae, Re, ne] = Qe;
      const Ye = aj.e * (null !== Re && void 0 !== Re ? Re : 1),
        re = [];
      for (let Ae = 0; Ae < le.length; Ae += 3) re.push([le[Ae] + .5, le[Ae + 1] + .65, le[Ae + 2] + .5]);
      const oe = [];
      for (let Ae = 0; Ae < re.length - 1; Ae++) {
        const [ee, Qe] = [re[Ae], re[Ae + 1]];
        oe.push([(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2])
      }
      const Ke = re.slice(1, -1),
        ie = new Uint8Array(Ke.length);
      for (const Ae of null !== ne && void 0 !== ne ? ne : []) ie[Ae >> 1] |= 1 & Ae ? 2 : 1;
      return {
        island: ee,
        length: Ke.length,
        loop: ae,
        cellsPerMs: Ye,
        edges: oe,
        Of: Ke,
        bounds: QA([...oe, ...Ke], .3),
        changed: !0,
        culled: !1,
        hide: ie,
        items: Me.map((ee => {
          let [Qe, le] = ee;
          return lA(Qe, (0, aj.D)(Qe, le, je, Ye).at)
        }))
      }
    }

    function RA(ee, Qe) {
      const {
        items: je
      } = ee;
      if (0 === je.length) return;
      const le = ee.length / ee.cellsPerMs,
        Me = Math.floor((Qe - je[0].at) / le) - 1;
      if (Me > 0)
        for (const ae of je) ae.at += Me * le
    }

    function nA(ee, Qe) {
      const je = Math.min(Math.floor(Qe), ee.length - 1),
        le = ee.hide[je];
      return 0 !== le && 0 !== (le & (Qe - je < .5 ? 1 : 2))
    }

    function YA(ee, Qe) {
      const je = Math.min(Math.floor(Qe), ee.length - 1),
        le = Qe - je,
        Me = le < .5,
        ae = Me ? ee.edges[je] : ee.Of[je],
        Re = Me ? ee.Of[je] : ee.edges[je + 1],
        ne = Me ? 2 * le : 2 * le - 1;
      MA[0] = ae[0] + (Re[0] - ae[0]) * ne, MA[1] = ae[1] + (Re[1] - ae[1]) * ne, MA[2] = ae[2] + (Re[2] - ae[2]) * ne
    }
    const rA = Math.PI / 4;
    class oA {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Vi, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.kS = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ee) {
        const Qe = performance.now();
        this.clock.sample(ee.baf2BeltLinesAt, Qe), this.queue(ee.baf2BeltLinesAt, ee, 0, null, null, 0), this.applyDue(Qe)
      }
      onMoves(ee) {
        const Qe = performance.now(),
          je = ee.baf2BeltMovesAt;
        this.clock.sample(je, Qe);
        for (const [le, Me, ae, Re] of ee.baf2BeltMoveList) null === Me ? this.queue(je - ae, null, le, null, null, null !== Re && void 0 !== Re ? Re : 0) : this.queue(je - ae, null, le, Me, null !== Re && void 0 !== Re ? Re : null, 0);
        this.applyDue(Qe)
      }
      start(ee) {
        this.pool = new ui.e(ee, {
          scale: .3,
          yaw: rA
        }, 64), this.kS(), window.addEventListener("resize", this.kS)
      }
      onAfterRender(ee) {
        const {
          pool: Qe
        } = this;
        if (!Qe) return;
        const je = performance.now(),
          le = je - this.lastRenderAt;
        this.lastRenderAt = je, le < 100 && (this.frameMs += .1 * (le - this.frameMs));
        const Me = je + this.frameMs;
        this.applyDue(Me);
        const ae = ee.cameraPosition,
          Re = Qe.follow(ae);
        this.setView(ee, ae);
        const ne = this.frame++;
        for (let Ye = 0; Ye < this.shown.length; Ye++) {
          const ee = this.shown[Ye],
            je = jA(this.view, ee.bounds, ee.cellsPerMs),
            le = ee.culled && 0 !== je;
          if (ee.culled = 0 === je, !Re && !ee.changed && !le && (0 === je || (ne + Ye) % je !== 0)) continue;
          ee.changed = !1, ee.loop && (RA(ee, Me), (0, aj.w)(ee.items, ee.length, Me, ee.cellsPerMs));
          let ae = ee.length;
          for (let ne = 0; ne < ee.items.length; ne++) {
            const je = ee.items[ne],
              le = (0, aj.F)(je.at, ae, Me, ee.cellsPerMs);
            if (ae = le - aj.o, nA(ee, le)) {
              null === je.kind || je.hidden || (je.kind.hide(je.slot), je.hidden = !0);
              continue
            }
            let Ye = je.kind;
            if (null === Ye) {
              if (Ye = Qe.kindOf(je.name), null === Ye) continue;
              je.kind = Ye, je.slot = Ye.take(), je.hidden = !0, je.drawn = NaN
            } else if (le === je.drawn && !je.hidden && !Re) continue;
            YA(ee, le), Ye.write(je.slot, MA[0], MA[1], MA[2]), je.hidden = !1, je.drawn = le
          }
        }
        Qe.commit()
      }
      dispose() {
        var ee;
        window.removeEventListener("resize", this.kS), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ee = this.pool) || void 0 === ee || ee.dispose(), this.pool = null
      }
      setView(ee, Qe) {
        const {
          cameraDir: je,
          lastDir: le
        } = this, Me = ee.cameraDirection;
        for (let oe = 0; oe < 3; oe++) le[oe] = je[oe], je[oe] = Me[oe];
        const ae = je[0] * le[0] + je[1] * le[1] + je[2] * le[2],
          Re = Number.isNaN(ae) ? 0 : Math.acos(Math.min(1, Math.max(-1, ae))),
          {
            width: ne,
            height: Ye
          } = this,
          re = ee.tanHalfFovX;
        ! function(ee, Qe, je, le, Me, ae, Re) {
          let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ee.x = Qe[0], ee.y = Qe[1], ee.z = Qe[2], ee.dx = je[0], ee.dy = je[1], ee.dz = je[2];
          const Ye = Math.min(Math.PI, Math.atan(Math.sqrt(le * le + Me * Me)) + Zi + ne);
          ee.cosHalf = Math.cos(Ye), ee.sinHalf = Math.sin(Ye), ee.pxPerBlock = ae / (2 * Me), ee.frameMs = Re
        }(this.view, Qe, je, re, re * Ye / ne, Ye * window.devicePixelRatio, this.frameMs, Re)
      }
      queue(ee, Qe, je, le, Me, ae) {
        const Re = Math.max(this.clock.toLocal(ee), this.lastPendingAt);
        this.lastPendingAt = Re, this.pending.push({
          at: Re,
          lines: Qe,
          line: je,
          name: le,
          pos: Me,
          idx: ae
        })
      }
      applyDue(ee) {
        const {
          pending: Qe
        } = this;
        for (; this.pendingHead < Qe.length && Qe[this.pendingHead].at <= ee;) {
          const ee = Qe[this.pendingHead++];
          if (ee.lines) this.applyLines(ee.lines, ee.at), ee.lines = null;
          else {
            const Qe = this.lines.get(ee.line);
            Qe && this.applyMove(Qe, ee, ee.at)
          }
        }
        this.pendingHead === Qe.length ? (Qe.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Qe.length && (Qe.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ee, Qe) {
        this.clearIsland(ee.baf2BeltIsland);
        for (const je of ee.baf2BeltLineList) this.lines.set(je[0], aA(ee.baf2BeltIsland, je, Qe));
        this.shown = [...this.lines.values()]
      }
      applyMove(ee, Qe, je) {
        let {
          name: le,
          pos: Me,
          idx: ae
        } = Qe;
        ee.changed = !0, ee.loop && (RA(ee, je), (0, aj.w)(ee.items, ee.length, je, ee.cellsPerMs)), null !== le && null !== Me ? (0, aj.z)(ee.items, ee.length, lA(le, je), Me, je, ee.cellsPerMs) : null !== le ? ee.items.push(lA(le, je)) : ee.items.length > ae && this.release((0, aj.H)(ee.items, ee.length, je, ee.cellsPerMs, ae))
      }
      clearIsland(ee) {
        for (const [Qe, je] of this.lines)
          if (je.island === ee) {
            for (const ee of je.items) this.release(ee);
            this.lines.delete(Qe)
          }
      }
      release(ee) {
        null !== ee.kind && (ee.kind.release(ee.slot), ee.kind = null, ee.slot = -1, ee.hidden = !0, ee.drawn = NaN)
      }
    }
    var KA = je(40440),
      iA = je(42412);

    function AA(ee) {
      let {
        depth: Qe,
        store: je,
        t: Me
      } = ee;
      const ae = function(ee) {
        const [Qe, je] = (0, le.useState)(ee.lastPlayerY());
        return (0, Lr.e)(vM, je), (0, le.useEffect)((() => {
          je(ee.lastPlayerY())
        }), [ee]), Qe
      }(je);
      if (null === ae) return null;
      const [Re, ne] = Qe, Ye = ae > Re ? Re : null !== ne && ae < ne ? ne : null, re = {
        y: ja(ae),
        target: null === Ye ? "" : ja(Ye)
      };
      return (0, aa.jsx)("span", {
        className: nM()("Baf2QuestDepth", {
          Reached: null === Ye
        }),
        children: Me(`${Jr}${null===Ye?"questDepthReached":"questDepth"}`, re)
      })
    }

    function wA(ee) {
      let {
        also: Qe,
        view: je,
        t: le
      } = ee;
      return (0, aa.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, aa.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, aa.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, aa.jsx)("strong", {
            children: le(`${Jr}questAlsoDownHere`)
          }), (0, aa.jsx)("span", {
            className: "Baf2QuestChips",
            children: Qe.map((ee => {
              let [Qe, Me, ae, Re] = ee;
              return (0, aa.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": le(`${Jr}questAlsoItem`, {
                  item: Cr(le, je.itemNames[Qe], Qe),
                  have: String(Me),
                  need: String(ae)
                }),
                children: [(0, aa.jsx)(Hr, {
                  item: Qe
                }), (0, aa.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Me}/${ae}`
                }), null !== Re && (0, aa.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: le(`${Jr}questAlsoDepth`, {
                    y: ja(Re)
                  })
                })]
              }, Qe)
            }))
          })]
        })]
      })
    }
    var fA = je(5546);

    function NA(ee) {
      let {
        expanded: Qe,
        inventoryOpen: je,
        children: Me
      } = ee;
      const ae = (0, le.useRef)(null);
      return (0, le.useEffect)((() => {
        const ee = ae.current,
          Qe = null === ee || void 0 === ee ? void 0 : ee.closest(".RightElements"),
          le = null === ee || void 0 === ee ? void 0 : ee.firstElementChild;
        if (!ee || !Qe || !le) return;
        return (0, iA.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Qe, le], (() => {
          const Me = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Me.length) return;
          const ae = Math.max(...Me.map((ee => ee.getBoundingClientRect().bottom))),
            Re = Qe.getBoundingClientRect(),
            ne = je ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (ne) {
            const Qe = parseFloat(getComputedStyle(le).marginLeft) + parseFloat(getComputedStyle(le).marginRight),
              je = Re.right - ne.getBoundingClientRect().right - 8 - Qe;
            ee.style.setProperty("--baf2-quest-room", `${je}px`), ee.classList.toggle("NoRoom", je < 150)
          } else ee.style.removeProperty("--baf2-quest-room"), ee.classList.remove("NoRoom");
          const Ye = ae - Re.top + 8,
            re = function(ee, Qe, je) {
              const le = Qe.getBoundingClientRect(),
                Me = ee.getBoundingClientRect(),
                ae = (0, fA.i)(Me.left, Me.right, le.top + je);
              if (null !== ae && ae < le.bottom) return ae - le.top;
              return le.height - (parseFloat(getComputedStyle(Qe).paddingBottom) || 0)
            }(ee, Qe, Ye) - 8,
            oe = window.innerHeight / 2 - Re.top,
            {
              top: Ke,
              maxHeight: ie
            } = function(ee, Qe, je, le, Me) {
              const ae = Math.min(je, Math.max(0, Qe - ee)),
                Re = Me ? ee : Math.max(ee, Math.min(le - ae / 2, Qe - ae));
              return {
                top: Re,
                maxHeight: Math.max(0, Qe - Re)
              }
            }(Ye, re, function(ee) {
              const Qe = ee.firstElementChild,
                je = Qe ? Qe.scrollHeight - Qe.clientHeight : 0;
              return ee.getBoundingClientRect().height + Math.max(0, je)
            }(le), oe, (0, Ma.c)());
          ee.style.top = `${Ke}px`, ee.style.maxHeight = `${ie}px`
        }))
      }), [je]), (0, aa.jsx)("div", {
        ref: ae,
        className: nM()("Baf2QuestHud", {
          Expanded: Qe
        }),
        children: Me
      })
    }

    function PA(ee) {
      let {
        amount: Qe,
        t: je
      } = ee;
      return (0, aa.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, aa.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, aa.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: je(`${Jr}questStepsDone`, {
            amount: String(Qe)
          })
        })]
      })
    }

    function mA(ee) {
      let {
        pulse: Qe
      } = ee;
      return 0 === Qe ? null : (0, aa.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Qe)
    }

    function pA(ee) {
      var Qe;
      let {
        store: je
      } = ee;
      const Me = (0, Lr.f)(cM, je.get()),
        [ae, Re] = (0, le.useState)(!1),
        {
          t: ne
        } = (0, KM.F)(),
        Ye = (0, Ma.g)(),
        {
          openInGameMenuName: re,
          openEverythingMenuName: oe
        } = (0, MM.n)(["openInGameMenuName", "openEverythingMenuName"]),
        Ke = "inventory" === re && null === oe,
        ie = null !== re && !Ke || null !== oe;
      if (! function(ee) {
          return null !== ee.name || null !== ee.side
        }(Me) || ie || "off" === Me.tutorial) return null;
      const Ae = tM(Me.rows),
        we = Ae.filter((ee => ee.done)).length,
        fe = function(ee, Qe) {
          const je = LM(ee);
          let le = 0;
          return ee.filter(((ee, Me) => !!ee.justFinished || !(ee.done || Me < je || le > Qe) && (le++, !0)))
        }(Me.rows, Ye ? 0 : 2),
        Ne = Ye ? fe : function(ee, Qe) {
          const je = Qe.filter((ee => !ee.justFinished));
          if (je.length < 2) return [...Qe];
          const le = ee.indexOf(je[0]),
            Me = ee.indexOf(je[je.length - 1]),
            ae = new Set(tM(ee));
          return ee.filter(((ee, je) => Qe.includes(ee) || ee.done && ae.has(ee) && je > le && je < Me))
        }(Me.rows, fe),
        Pe = ae ? Me.rows : Ne,
        me = ae || Ye ? [] : function(ee, Qe) {
          const je = new Array(Qe.length + 1).fill(0),
            le = new Set(tM(ee));
          let Me = 0;
          for (const ae of ee) Me < Qe.length && ae === Qe[Me] ? Me++ : ae.done && le.has(ae) && je[Me]++;
          return je
        }(Me.rows, Ne),
        pe = ae || Ne.length < Me.rows.length || null !== Me.reward,
        ce = gM(Me),
        ve = ce ? ne(`${Jr}questLineComplete`) : Me.tier ? dr(ne, Me.tier) : ne(`${Jr}currentQuest`),
        Se = function(ee) {
          var Qe, je;
          if (gM(ee)) return null;
          const le = null === (Qe = ee.chapters) || void 0 === Qe ? void 0 : Qe.find((Qe => {
            let [je] = Qe;
            return je === ee.tier
          }));
          if (!le) return null;
          const Me = le[1].filter((ee => !ee[4]));
          if (0 === Me.length) return null;
          const ae = null === (je = ee.name) || void 0 === je ? void 0 : je[0],
            Re = ee => Me.findIndex((Qe => Qe[0] === ae && (!ee || !Qe[3]))),
            ne = Re(!0),
            Ye = ne >= 0 ? ne : Re(!1);
          if (Ye >= 0) return [Ye + 1, Me.length];
          const re = Me.filter((ee => ee[3])).length;
          return [Math.min(re + 1, Me.length), Me.length]
        }(Me);
      return (0, aa.jsx)(KA.e, {
        placement: "topRight",
        children: (0, aa.jsx)(NA, {
          expanded: ae,
          inventoryOpen: Ke,
          children: (0, aa.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Wr,
            children: [null !== Me.name && (0, aa.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, aa.jsx)(mA, {
                pulse: Me.pulse
              }), (0, aa.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, aa.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [ve, Se && (0, aa.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": ne(`${Jr}questPlaceLabel`, {
                      n: String(Se[0]),
                      total: String(Se[1])
                    }),
                    children: ne(`${Jr}questPlace`, {
                      n: String(Se[0]),
                      total: String(Se[1])
                    })
                  }), Me.tier && Me.core && !ce && (0, aa.jsx)(kr, {
                    core: Me.core,
                    t: ne
                  })]
                })
              }), (0, aa.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ne(`${Jr}${Me.name[0]}`, yr(Me.name[1]))
              }), (Ae.length > 1 || pe) && (0, aa.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Ae.length > 1 && (0, aa.jsx)(Or, {
                  rows: Ae,
                  t: ne
                }), pe && (0, aa.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": ae,
                  onClick: () => {
                    Re(!ae)
                  },
                  children: [(0, aa.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: ne(`${Jr}questStepsToggle`, {
                      done: String(we),
                      total: String(Ae.length)
                    })
                  }), (0, aa.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: ae ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, aa.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Pe.map(((ee, Qe) => {
                  var ae;
                  const Re = ee.current && Me.depth;
                  return (0, aa.jsxs)(le.Fragment, {
                    children: [(null !== (ae = me[Qe]) && void 0 !== ae ? ae : 0) > 0 && (0, aa.jsx)(PA, {
                      amount: me[Qe],
                      t: ne
                    }), (0, aa.jsx)(Xr, {
                      row: ee,
                      view: Me,
                      t: ne,
                      extra: Re && (0, aa.jsx)(AA, {
                        depth: Re,
                        store: je,
                        t: ne
                      })
                    })]
                  }, ee.id)
                })), (null !== (Qe = me[Pe.length]) && void 0 !== Qe ? Qe : 0) > 0 && (0, aa.jsx)(PA, {
                  amount: me[Pe.length],
                  t: ne
                }), Me.also.length > 0 && (0, aa.jsx)(wA, {
                  also: Me.also,
                  view: Me,
                  t: ne
                })]
              }), ae && Me.reward && (0, aa.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [ne(`${Jr}questReward`), (0, aa.jsx)(Hr, {
                  item: Me.reward
                }), Cr(ne, Me.itemNames[Me.reward], Me.reward)]
              })]
            }), Me.side && (0, aa.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [GM(Me, Date.now()) && (0, aa.jsx)(mA, {
                pulse: Me.sideCameUpAt
              }), (0, aa.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: ne(`${Jr}questSide`)
              }), (0, aa.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: ne(`${Jr}${Me.side.name[0]}`, yr(Me.side.name[1]))
              }), (0, aa.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, aa.jsx)(Xr, {
                  row: Me.side.row,
                  view: Me,
                  t: ne
                })
              })]
            })]
          })
        })
      })
    }
    const cA = "baf2ToastView";
    class vA {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ee, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ee,
          holdMs: Qe
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ee = this.dropCovered();
          ee && this.show(ee.message, ee.holdMs)
        }), 250));
        const je = this.dropCovered();
        null !== je && (je.holdMs > 0 || "baf2ToastCelebrate" === je.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ee.baf2ToastStyle && this.show(je.message, je.holdMs);
        const le = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ee.baf2ToastStyle && le > 0) return this.pending = {
          message: ee,
          holdMs: Qe
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ee = this.pending;
          this.pending = null, ee && this.present(ee.message, ee.holdMs)
        }), le));
        this.present(ee, Qe)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ee, Qe) {
        this.clearTimers(), this.pending = null;
        const je = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ee.baf2ToastText,
          style: ee.baf2ToastStyle,
          swapped: je,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ee.baf2ToastStyle ? 1500 : Qe), this.iK();
        const le = Math.min(8e3, Math.max(1e3, ee.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), le)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.iK(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.iK()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ee = this.covering;
        return this.covering = null, ee
      }
      iK() {
        PM.i.iK(cA, this.view, !0)
      }
    }
    var SA = je(89);
    const hA = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function GA(ee) {
      let {
        store: Qe
      } = ee;
      const je = (0, Lr.f)(cA, Qe.get()),
        {
          openInGameMenuName: le,
          openEverythingMenuName: Me
        } = (0, MM.n)(["openInGameMenuName", "openEverythingMenuName"]),
        ae = je && (0, aa.jsxs)("div", {
          className: nM()("Baf2Toast", hA[je.style], {
            Swapped: je.swapped,
            Leaving: je.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === je.style && (0, aa.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, aa.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, aa.jsx)(wM.e, {
              text: je.text
            })
          })]
        }, je.id);
      return null !== le && null === Me ? (0, SA.createPortal)((0, aa.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: ae
      }), document.body) : (0, aa.jsx)(KA.e, {
        children: ae
      })
    }
    const FA = "baf2AreaView";
    class gA {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ee, Qe) {
        Qe && function(ee) {
          return "home" === ee.baf2AreaPlace && void 0 !== ee.baf2AreaNameText
        }(ee) ? this.held = ee : this.show(ee)
      }
      release() {
        const ee = this.held;
        null !== ee && this.show(ee)
      }
      show(ee) {
        this.clearTimer(), this.held = null;
        const Qe = void 0 === ee.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ee,
          ms: Qe
        }, this.iK(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.iK()
        }), Qe)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      iK() {
        PM.i.iK(FA, this.view, !0)
      }
    }

    function tA(ee) {
      var Qe;
      let {
        store: je
      } = ee;
      const {
        t: le
      } = (0, KM.F)(), Me = (0, Lr.f)(FA, je.get());
      if (!Me) return null;
      const {
        area: ae
      } = Me, Re = ae.baf2AreaResetMinutes;
      return (0, aa.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": ae.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Me.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, aa.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), ae.baf2AreaHeading && (0, aa.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: le(ae.baf2AreaHeading)
        }), (0, aa.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Qe = ae.baf2AreaNameText) && void 0 !== Qe ? Qe : le(ae.baf2AreaName)
        }), ae.baf2AreaNote && (0, aa.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: le(ae.baf2AreaNote)
        }), void 0 !== Re && (0, aa.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: le("buildAFactory2Game:areaWildsReset", {
            time: la(le, 60 * Re)
          })
        })]
      }, Me.id)
    }
    const BA = "baf2GearGauge";
    class zA {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      uN(ee) {
        var Qe;
        if (this.clearLinger(), null === ee.gearPowerKind) return void this.set(null);
        const je = "jetpack" === ee.gearPowerKind && (le = ee.gearChargeState, Me = ee.gearCharge, "flying" === le || "charging" === le || "outOfCharge" === le || "ceiling" === le || "offPlot" === le || "noPower" === le && Me <= 0);
        var le, Me;
        const ae = !0 === (null === (Qe = this.view) || void 0 === Qe ? void 0 : Qe.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Re = je || "jetpack" === ee.gearPowerKind && ae;
        this.set({
          gauge: ee,
          jetShown: Re
        }), Re && !je && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ee) {
        this.view = ee, PM.i.iK(BA, ee, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const LA = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function TA(ee) {
      let {
        store: Qe
      } = ee;
      const je = (0, Lr.f)(BA, Qe.get());
      return je ? "jetpack" === je.gauge.gearPowerKind ? (0, aa.jsx)(UA, {
        view: je
      }) : (0, aa.jsx)(qA, {
        gauge: je.gauge
      }) : null
    }

    function UA(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), {
        gauge: le
      } = Qe, Me = le.gearChargeMax > 0 ? Math.max(0, Math.min(1, le.gearCharge / le.gearChargeMax)) : 0, ae = LA[le.gearChargeState], Re = ae ? je(ae) : null;
      return (0, aa.jsxs)("div", {
        className: nM()("Baf2JetArc", {
          Shown: Qe.jetShown,
          Low: Me < .2,
          Warm: Me >= .2 && Me < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Me)
        },
        "aria-hidden": !Qe.jetShown,
        children: [(0, aa.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, aa.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: JA,
            pathLength: 100
          }), (0, aa.jsx)("path", {
            className: "Baf2JetArcFill",
            d: JA,
            pathLength: 100
          })]
        }), (0, aa.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Me), "%"]
        }), Re && (0, aa.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Re
        })]
      })
    }

    function qA(ee) {
      let {
        gauge: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), le = function(ee, Qe) {
        switch (Qe.gearPowerKind) {
          case "skyPack":
            return ee("buildAFactory2Game:gearSkyPack", {
              charge: Qe.gearCharge,
              max: Qe.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ee("buildAFactory2Game:gearIslandDraw", {
              power: MQ(Qe.gearIslandPower),
              cost: MQ(Qe.gearCostPerUse)
            });
          case "barrier":
            return ee("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Qe.gearCharge),
              max: Qe.gearChargeMax,
              power: MQ(Qe.gearIslandPower)
            });
          default:
            return null
        }
      }(je, Qe);
      return null === le ? null : (0, aa.jsx)(KA.e, {
        children: (0, aa.jsx)("div", {
          className: nM()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Qe.gearChargeState || "outOfCharge" === Qe.gearChargeState
          }),
          role: "status",
          children: le
        })
      })
    }
    const JA = (() => {
      const ee = ee => {
        const Qe = ee * Math.PI / 180;
        return `${(40*Math.cos(Qe)).toFixed(2)} ${(40*Math.sin(Qe)).toFixed(2)}`
      };
      return `M ${ee(160)} A 40 40 0 1 1 ${ee(380)}`
    })();
    class WA {
      constructor(ee) {
        this.onElement = ee, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      uN(ee) {
        let Qe = ee.baf2LabelsReset || ee.baf2LabelsIsland !== this.island;
        Qe && (this.labels.clear(), this.island = ee.baf2LabelsIsland);
        for (const [je, le, Me, ae, Re] of ee.baf2LabelsList) {
          const ee = `${je},${le},${Me}`,
            ne = this.labels.get(ee);
          null === ae ? Qe = this.labels.delete(ee) || Qe : ne && ne.item === ae && (ne.count === Re || ne.count >= 0 && Re >= 0) ? ne.count !== Re && (ne.count = Re, this.writeCount(ee, Re)) : (this.labels.set(ee, {
            key: ee,
            pos: [je, le, Me],
            item: ae,
            count: Re
          }), this.writeCount(ee, Re), Qe = !0)
        }
        if (this.changes++, Qe) {
          this.snapshot = [...this.labels.values()];
          for (const ee of this.listeners) ee()
        }
      }
      bindCount(ee) {
        const Qe = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ee}`;
        let je = this.countRefs.get(Qe);
        return je || (je = je => {
          var le, Me;
          je ? (this.countElements.set(Qe, je), this.writeCount(ee, null !== (le = null === (Me = this.labels.get(ee)) || void 0 === Me ? void 0 : Me.count) && void 0 !== le ? le : -1)) : (this.countElements.delete(Qe), this.countRefs.delete(Qe))
        }, this.countRefs.set(Qe, je)), je
      }
      setCountWords(ee) {
        this.countWords = ee;
        for (const [Qe, je] of this.labels) this.writePart(`words|${Qe}`, ee(je.count), je.count)
      }
      writeCount(ee, Qe) {
        this.writePart(`bare|${ee}`, Qa(Qe), Qe), this.countElements.has(`words|${ee}`) && this.writePart(`words|${ee}`, this.countWords(Qe), Qe)
      }
      writePart(ee, Qe, je) {
        const le = this.countElements.get(ee);
        if (!le || je < 0) return;
        const Me = le.firstChild;
        Me && 3 === Me.nodeType && !Me.nextSibling ? Me.nodeValue !== Qe && (Me.nodeValue = Qe) : le.textContent !== Qe && (le.textContent = Qe)
      }
      list() {
        return this.snapshot
      }
      at(ee) {
        return this.labels.get(`${ee[0]},${ee[1]},${ee[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      bind(ee) {
        let Qe = this.refs.get(ee);
        return Qe || (Qe = Qe => {
          const je = this.elements.get(ee);
          var le, Me;
          je && (null === (le = this.onElement) || void 0 === le || le.call(this, je, !1));
          Qe ? (this.elements.set(ee, Qe), null === (Me = this.onElement) || void 0 === Me || Me.call(this, Qe, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Qe)), Qe
      }
      onAfterRender(ee, Qe, je, le) {
        for (const Me of this.snapshot) {
          const ae = this.elements.get(Me.key);
          if (!ae) continue;
          if (le(Me.key)) {
            (0, Ci.e)(ae, !0);
            continue
          }
          const Re = (0, di.c)(ae, ee, Qe, Me.pos, 1.1, 24);
          Re && je.add(Re, ae, 0, !1)
        }
      }
    }
    const CA = (0, le.memo)((function(ee) {
        let {
          item: Qe
        } = ee;
        return (0, aa.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, aa.jsx)(AM.c, {
            itemName: Qe,
            amount: 0
          })
        })
      })),
      yA = (0, le.memo)((function(ee) {
        let {
          label: Qe,
          bindRef: je,
          countRef: le,
          wordsRef: Me
        } = ee;
        return (0, aa.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: je,
          hidden: !0,
          children: [(0, aa.jsx)(CA, {
            item: Qe.item
          }), Qe.count >= 0 && (0, aa.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, aa.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Me
            }), (0, aa.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: le
            })]
          })]
        })
      })),
      IA = (0, le.memo)((function(ee) {
        let {
          store: Qe
        } = ee;
        const {
          t: je
        } = (0, KM.F)(), [Me, ae] = (0, le.useState)((() => Qe.list()));
        return (0, le.useEffect)((() => (ae(Qe.list()), Qe.subscribe((() => {
          ae(Qe.list())
        })))), [Qe]), (0, le.useEffect)((() => {
          Qe.setCountWords((ee => je("buildAFactory2Game:labelSiloCount", {
            count: Qa(ee)
          })))
        }), [Qe, je]), (0, aa.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Me.map((ee => -2 === ee.count ? null : (0, aa.jsx)(yA, {
            label: ee,
            bindRef: Qe.bind(ee.key),
            countRef: Qe.bindCount(ee.key),
            wordsRef: Qe.bindCount(ee.key, "words")
          }, ee.key)))
        })
      })),
      HA = {
        read: () => !0,
        write: () => {}
      };

    function sA(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }

    function bA(ee) {
      let [Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie] = ee;
      const Ae = void 0 === Ke || void 0 === ie ? function(ee) {
        return [Math.floor((ee - 1) / 2), 0]
      }(ae) : [Ke, ie];
      return {
        kind: 0 === Ye ? "reactor" : "battery",
        box: Tj([Qe, je, le], Me, ae, Re, ne, Ae),
        formed: 1 === re,
        level: oe
      }
    }
    class dA {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HA;
        this.guideSetting = ee, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ee.read()
      }
      uN(ee) {
        var Qe;
        const je = new Map;
        for (const le of ee.baf2RxPlanList) {
          const ee = bA(le);
          je.set(sA(ee.box.ctrl), ee)
        }
        this.plans = je, this.layouts = new Map((null !== (Qe = ee.baf2RxLayouts) && void 0 !== Qe ? Qe : []).map((ee => {
          let [Qe, je, le, Me] = ee;
          return [sA([Qe, je, le]), Me]
        }))), this.predicted.clear(), ee.baf2RxFormedAt && (this.formed = {
          ctrl: ee.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const le of [...this.startersOff]) {
          const ee = je.get(le);
          ee && !ee.formed || this.startersOff.delete(le)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ee => this.planByKey(ee)))
      }
      planAt(ee) {
        return this.planByKey(sA(ee))
      }
      predictSize(ee, Qe) {
        this.predicted.set(sA(ee), Qe), this.changed()
      }
      unpredict(ee) {
        this.predicted.delete(sA(ee)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ee) {
        var Qe;
        const je = sA(ee);
        return this.predicted.has(je) ? null : null !== (Qe = this.layouts.get(je)) && void 0 !== Qe ? Qe : null
      }
      showsStarter(ee) {
        return !this.startersOff.has(sA(ee))
      }
      setStarter(ee, Qe) {
        const je = sA(ee);
        Qe ? this.startersOff.delete(je) : this.startersOff.add(je), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ee) {
        this.guide = ee, this.guideSetting.write(ee), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ee) {
        const Qe = this.plans.get(ee);
        if (!Qe) return null;
        const je = this.predicted.get(ee);
        return je ? {
          ...Qe,
          box: qj(Qe.box, Qe.kind, je[0], je[1], je[2])
        } : Qe
      }
      changed() {
        this.version++;
        for (const ee of this.listeners) ee()
      }
    }
    var kA = je(862),
      OA = je(42416);

    function XA(ee, Qe) {
      const je = ee.w - 2,
        le = ee.d - 2;
      return 1 === function(ee, Qe, je, le) {
        const [Me, ae, Re] = ee;
        if (Number(Me <= 2) + Number(ae <= 2) + Number(Re <= 2) >= 2) return function(ee, Qe, je) {
          return (ee + Qe + je) % 2 === 0 ? 1 : 3
        }(Qe, je, le);
        const [ne, Ye] = Me >= ae && Me >= Re ? [je, le] : ae >= Re ? [Qe, le] : [Qe, je];
        return ne % 2 === 0 && Ye % 2 === 0 ? 1 : 3
      }([je, ee.h - 2, le], Qe % je, Math.floor(Qe / (je * le)), Math.floor(Qe / je) % le) ? "rod" : "channel"
    }

    function xA(ee, Qe, je) {
      if ("reactor" !== ee.kind || ee.formed || !Qe) return !1;
      const le = Cj(ee.box);
      for (let Me = 0; Me < le; Me++) {
        const ee = je(Me);
        if (null !== ee && pj(ee)) return !1
      }
      return !0
    }

    function EA(ee, Qe, je, le, Me) {
      var ae;
      let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const ne = dj(ee.box, Qe),
        Ye = xj(ee.kind, ne, je);
      if ("wrong" === Ye || "blocked" === Ye) return "wrong";
      if (!Me) return null;
      if ("inside" === ne && "reactor" === ee.kind && "Air" === cj(je)) {
        if (null !== Re) {
          var re;
          const je = LK[TK(Re, kj(ee.box, Qe))];
          return je && null !== (re = lY(je)) && void 0 !== re ? re : null
        }
        if (le) return XA(ee.box, kj(ee.box, Qe))
      }
      if ("missing" !== Ye) return null;
      const oe = Ej(ee.kind, ne);
      return null === oe ? null : null !== (ae = lY(oe)) && void 0 !== ae ? ae : null
    }
    const VA = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function uA(ee, Qe, je) {
      const le = je => {
        const le = Qe(sj(ee.box, je));
        return null !== le && function(ee, Qe) {
          return "reactor" !== ee.kind || Qe !== Ij(ee.box) && "inside" !== dj(ee.box, Qe)
        }(ee, je) && "ok" !== xj(ee.kind, dj(ee.box, je), le)
      };
      if (je) {
        const ae = bj(ee.box, [Math.floor(je[0]), Math.floor(je[1]), Math.floor(je[2])]);
        if (ae >= 0 && (le(ae) || (Me = ae, "reactor" === ee.kind && "inside" === dj(ee.box, Me) && "Air" === Qe(sj(ee.box, Me))))) return ae
      }
      var Me;
      const ae = Cj(ee.box);
      for (let Re = 0; Re < ae; Re++)
        if (le(Re)) return Re;
      return -1
    }

    function ZA(ee, Qe) {
      return Math.floor(Qe / (ee.w * ee.d))
    }

    function DA(ee, Qe, je) {
      return je >= 0 && ZA(ee, Qe) > ZA(ee, je)
    }

    function ew(ee, Qe) {
      return Qe >= 0 && ee.h >= 3 && ZA(ee, Qe) === ee.h - 1
    }

    function Qw(ee) {
      const Qe = cj(ee);
      return Qe === Yj || "Collider" === Qe || "Laser" === Qe || Qe.startsWith("_Collider ")
    }

    function jw(ee, Qe, je, le) {
      if (le(ee)) return null;
      if (!VA.every((Qe => {
          let [le, Me, ae] = Qe;
          const Re = je([ee[0] + le, ee[1] + Me, ee[2] + ae]);
          return null !== Re && !tj("reactor", Re) && "reactor" !== vj(Re)
        }))) return null;
      const Me = Bj("reactor").min,
        ae = Tj([ee[0], ee[1], ee[2]], function(ee, Qe) {
          const je = Qe[0] - (ee[0] + .5),
            le = Qe[2] - (ee[2] + .5);
          return Math.abs(je) >= Math.abs(le) ? je >= 0 ? 2 : 4 : le >= 0 ? 1 : 3
        }(ee, Qe), Me, Me, Me, Uj("reactor", Me)),
        Re = Ij(ae);
      let ne = !0;
      for (let Ye = 0; Ye < Cj(ae) && ne; Ye++) {
        if (Ye === Re) continue;
        const ee = sj(ae, Ye),
          Qe = je(ee);
        ne = !le(ee) && (null === Qe || !Qw(Qe))
      }
      return {
        box: ae,
        fits: ne
      }
    }
    const lw = jY,
      Mw = "baf2Goal",
      aw = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Rw = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      nw = .4;

    function Yw(ee, Qe) {
      let [je, le, Me] = ee;
      const ae = (0, OA.p)([je - .02, le - .02, Me - .02], [je + 1.02, le + 1.02, Me + 1.02], .07);
      return Qe && (ae.push([
        [je + .5, le + 1 + .7, Me + .5],
        [.08, 1.4, .08]
      ]), ae.push([
        [je + .5, le + 1 + 1.4 + .2, Me + .5],
        [nw, nw, nw]
      ])), ae
    }

    function rw(ee, Qe) {
      let [je, le, Me] = Qe;
      return ee.isBlockInLoadedChunk(je, le, Me) ? ee.blockIdToBlockName(ee.getBlockId(je, le, Me)) : null
    }
    let ow = null;
    const Kw = new Set;
    let iw = null;

    function Aw(ee) {
      ow = ee;
      for (const Qe of Kw) Qe(ee)
    }
    class ww {
      constructor(ee) {
        var Qe;
        this.plans = ee, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Qe = ee => {
          var Qe, je;
          this.setGoal(null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.goal) && void 0 !== Qe ? Qe : null, null !== (je = null === ee || void 0 === ee ? void 0 : ee.startsBattery) && void 0 !== je && je)
        }, iw ??= [PM.i.subscribe("setDirectionArrow", (ee => {
          let {
            id: Qe,
            position: je,
            text: le
          } = ee;
          Qe === Mw && Aw({
            goal: [Math.floor(je[0]), Math.floor(je[1]), Math.floor(je[2])],
            startsBattery: JSON.stringify(null !== le && void 0 !== le ? le : null).includes("arrowStartBattery")
          })
        })), PM.i.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Qe
          } = ee;
          null !== Qe && Qe !== Mw || Aw(null)
        }))], Kw.add(Qe), Qe(ow), () => {
          Kw.delete(Qe)
        })
      }
      onAfterRender(ee, Qe) {
        const je = performance.now();
        if (this.cues.length > 0) {
          const Qe = .55 + .45 * Math.sin(je / 1100 * Math.PI * 2);
          for (const je of this.cues) ee.setGameMesh(je, {
            visibility: Qe
          })
        }
        if (je - this.lastCheckMs < 150) return;
        this.lastCheckMs = je;
        const le = this.plans.all().filter((ee => {
            const [je, le, Me] = ee.box.ctrl;
            return (!ee.formed || null !== this.plans.layoutOf(ee.box.ctrl)) && (je - Qe[0]) ** 2 + (le - Qe[1]) ** 2 + (Me - Qe[2]) ** 2 <= 2304
          })),
          Me = function(ee, Qe) {
            const je = kA.h.tK,
              le = new Map;
            for (const ae of Qe) {
              const Qe = sj(ae.box, 0),
                Re = sj(ae.box, Cj(ae.box) - 1),
                ne = [Math.min(Qe[0], Re[0]), Math.min(Qe[1], Re[1]), Math.min(Qe[2], Re[2])].map((ee => Math.floor(ee / je))),
                Ye = [Math.max(Qe[0], Re[0]), Math.max(Qe[1], Re[1]), Math.max(Qe[2], Re[2])].map((ee => Math.floor(ee / je)));
              for (let je = ne[0]; je <= Ye[0]; je++)
                for (let Qe = ne[1]; Qe <= Ye[1]; Qe++)
                  for (let ae = ne[2]; ae <= Ye[2]; ae++) {
                    var Me;
                    le.set(`${je},${Qe},${ae}`, null !== (Me = ee.getChunkVersion(je, Qe, ae)) && void 0 !== Me ? Me : -1)
                  }
            }
            return le
          }(ee, le);
        this.plans.getVersion() === this.storeVersion && (function(ee, Qe) {
          if (ee.size !== Qe.size) return !1;
          for (const [je, le] of ee)
            if (Qe.get(je) !== le) return !1;
          return !0
        }(Me, this.chunkVersions) || je - this.lastRescanMs < 600) || (this.lastRescanMs = je, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Me, this.redraw(ee, le))
      }
      dispose(ee) {
        this.unwatch(), ow = null, this.clearMeshes(ee), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ee, Qe) {
        var je;
        (null === ee || void 0 === ee ? void 0 : ee.join()) === (null === (je = this.goal) || void 0 === je ? void 0 : je.join()) && Qe === this.startsBattery || (this.goal = ee, this.startsBattery = Qe, this.storeVersion = -1)
      }
      redraw(ee, Qe) {
        const je = Qe => rw(ee, Qe),
          le = new Map,
          Me = [],
          ae = this.plans.guideOn();
        for (const re of Qe) {
          const ee = ae && xA(re, this.plans.showsStarter(re.box.ctrl), (ee => je(sj(re.box, ee)))),
            Qe = "reactor" === re.kind ? this.plans.layoutOf(re.box.ctrl) : null,
            Re = ae && !re.formed ? uA(re, je, this.goal) : -1;
          Re >= 0 && Me.push([sj(re.box, Re), ew(re.box, Re)]);
          const ne = Cj(re.box);
          for (let Me = 0; Me < ne; Me++) {
            const ne = sj(re.box, Me),
              Ye = je(ne),
              oe = null === Ye ? null : EA(re, Me, Ye, ee, ae, Qe);
            if (null !== oe) {
              const ee = "wrong" !== oe && DA(re.box, Me, Re),
                Qe = ee ? `${oe}Dim` : oe;
              let je = le.get(Qe);
              je || (je = {
                draw: {
                  ghost: oe,
                  dim: ee
                },
                list: []
              }, le.set(Qe, je)), je.list.push(ne)
            }
          }
        }
        if (ae && this.startsBattery && this.goal) {
          const [ee, Qe, Me] = this.goal, ae = [];
          for (const [le, Re, ne] of aw) {
            const Ye = [ee + le, Qe + Re, Me + ne];
            "Air" === je(Ye) && ae.push(Ye)
          }
          if (ae.length > 0) {
            var Re;
            const ee = null !== (Re = le.get("cell")) && void 0 !== Re ? Re : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ee.list.push(...ae), le.set("cell", ee)
          }
        }
        const ne = [...le.keys()].sort(),
          Ye = [...ne.map((ee => `${ee}:${le.get(ee).list.join(";")}`)), `cue:${Me.join(";")}`].join("|");
        if (Ye !== this.shownKey) {
          this.shownKey = Ye, this.clearMeshes(ee);
          for (const Qe of ne) {
            const {
              draw: je,
              list: Me
            } = le.get(Qe);
            this.meshes.push(this.build(ee, je, Me))
          }
          for (const [Qe, je] of Me) this.cues.push((0, OA.j)(ee, Yw(Qe, je), Rw))
        }
      }
      build(ee, Qe, je) {
        let {
          ghost: le,
          dim: Me
        } = Qe;
        const {
          size: ae,
          colour: Re,
          alpha: ne
        } = lw[le], Ye = je[0], re = [], oe = [];
        for (const [Ke, ie, Ae] of je)(0, OA.e)(re, oe, [Ke - Ye[0] + .5, ie - Ye[1] + .5, Ae - Ye[2] + .5], [ae, ae, ae]);
        return ee.createGameMesh({
          positions: re,
          indices: oe
        }, {
          rgb: Re,
          alpha: ne * (Me ? .3 : 1)
        }, Ye)
      }
      clearMeshes(ee) {
        for (const Qe of [...this.meshes, ...this.cues]) ee.disposeGameMesh(Qe);
        this.meshes = [], this.cues = []
      }
    }
    const fw = [.56, .83, 1],
      Nw = [1, .3, .25];
    class Pw {
      constructor(ee) {
        this.plans = ee, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Qe, je) {
        var le;
        const Me = performance.now();
        if (Me - this.lastCheckMs < 150) return;
        this.lastCheckMs = Me;
        const ae = Qe => rw(ee, Qe),
          Re = null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name,
          ne = Re && "Reactor Frame" === cj(Re) ? ee.getTargetedBlock() : null,
          Ye = ne ? [ne.gN[0], ne.gN[1], ne.gN[2]] : null,
          re = null !== Ye && "Air" === ae(Ye) && Ye.every(((ee, Qe) => Math.abs(ee + .5 - je[Qe]) <= 8)) ? jw(Ye, je, ae, (ee => this.inPlan(ee))) : null,
          oe = re ? `${re.box.ctrl.join()}|${re.box.rot}|${re.fits}` : "";
        oe !== this.shownKey && this.show(ee, oe, re)
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      inPlan(ee) {
        return this.plans.all().some((Qe => bj(Qe.box, ee) >= 0))
      }
      show(ee, Qe, je) {
        if (this.clear(ee), this.shownKey = Qe, !je) return;
        const {
          box: le,
          fits: Me
        } = je, ae = Me ? fw : Nw, {
          lo: Re,
          hi: ne
        } = rY(le);
        this.meshes.push((0, OA.j)(ee, (0, OA.p)(Re, ne, .05), {
          rgb: ae,
          alpha: 1
        }));
        const Ye = [],
          re = sj(le, 0)[1];
        for (let oe = 0; oe < le.w * le.d; oe++) {
          const [ee, , Qe] = sj(le, oe);
          Ye.push([
            [ee + .5, re + .02 + .01, Qe + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, OA.j)(ee, Ye, {
          rgb: ae,
          alpha: .25
        }))
      }
      clear(ee) {
        for (const Qe of this.meshes) ee.disposeGameMesh(Qe);
        this.meshes = []
      }
    }
    const mw = "buildAFactory2Game:";

    function pw(ee, Qe, je) {
      const le = ee => {
          const [je, le, Me] = ee.box.ctrl;
          return je === Qe[0] && le === Qe[1] && Me === Qe[2]
        },
        Me = ee.find((ee => le(ee) || bj(ee.box, Qe) >= 0));
      if (!Me) return null;
      const ae = function(ee, Qe, je) {
        const {
          w: le,
          h: Me,
          d: ae
        } = ee.box, Re = "reactor" === ee.kind ? `${mw}rxTitle` : `${mw}batTitle`;
        if (ee.formed) return {
          key: `${mw}lookPlanFormed`,
          kindKey: Re,
          w: le,
          h: Me,
          d: ae,
          count: 0
        };
        let ne = 0,
          Ye = 0;
        for (let oe = 0; oe < Cj(ee.box); oe++) {
          const Qe = je(sj(ee.box, oe)),
            le = null === Qe ? "ok" : xj(ee.kind, dj(ee.box, oe), Qe);
          ne += "missing" === le ? 1 : 0, Ye += "wrong" === le || "blocked" === le ? 1 : 0
        }
        const re = function(ee, Qe, je) {
          if (Qe < 0 || null === je) return;
          const le = dj(ee.box, Qe),
            Me = xj(ee.kind, le, je);
          return "blocked" === Me ? `${mw}lookWhy_blocked` : "wrong" === Me ? "ctrl" === le ? `${mw}lookWhy_ctrl` : `${mw}lookWhy_reactor_${le}` : void 0
        }(ee, bj(ee.box, Qe), je([Qe[0], Qe[1], Qe[2]]));
        if (ne > 0) return {
          key: `${mw}lookPlanToBuild`,
          kindKey: Re,
          w: le,
          h: Me,
          d: ae,
          count: ne,
          why: re
        };
        if (Ye > 0) return {
          key: `${mw}lookPlanTakeOut`,
          kindKey: Re,
          w: le,
          h: Me,
          d: ae,
          count: Ye,
          why: re
        };
        return {
          key: "reactor" === ee.kind ? `${mw}lookPlanNoRods` : `${mw}lookPlanDone`,
          kindKey: Re,
          w: le,
          h: Me,
          d: ae,
          count: 0
        }
      }(Me, Qe, je);
      return "reactor" === Me.kind && le(Me) ? {
        ...ae,
        ctrl: !0
      } : ae
    }

    function vw(ee, Qe) {
      return ee === Qe || null !== ee && null !== Qe && ee.key === Qe.key && ee.kindKey === Qe.kindKey && ee.w === Qe.w && ee.h === Qe.h && ee.d === Qe.d && ee.count === Qe.count && ee.why === Qe.why && ee.ctrl === Qe.ctrl
    }

    function Sw() {
      return performance.now()
    }
    class hw {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sw;
        this.now = ee, this.sentAt = void 0, this.sentAt = ee()
      }
      answered() {
        return this.age() > pM.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Gw {
      constructor() {
        this.echoes = []
      }
      add(ee) {
        this.echoes = this.echoes.filter((ee => !ee.answered())), this.echoes.push(ee)
      }
      answered() {
        var ee, Qe;
        return null === (ee = null === (Qe = this.echoes.at(-1)) || void 0 === Qe ? void 0 : Qe.answered()) || void 0 === ee || ee
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ee => ee.answered()))
      }
      age() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.echoes.at(-1)) || void 0 === Qe ? void 0 : Qe.age()) && void 0 !== ee ? ee : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Fw {
      constructor(ee) {
        this.send = ee, this.value = null, this.sent = null, this.echoes = new Gw, this.down = !1, this.timer = null
      }
      shown(ee) {
        return null === this.value ? ee : this.down || this.value !== this.sent ? this.value : ee === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ee) : this.value
      }
      pendingFor(ee) {
        return null !== this.value && this.value === this.sent && ee !== this.value ? this.echoes.age() : null
      }
      assume(ee, Qe) {
        this.disarm(), this.down = !1, this.value = ee, this.sent = ee, this.echoes.clear(), this.echoes.add(Qe)
      }
      press() {
        this.down = !0
      }
      drag(ee) {
        this.value = ee, this.arm(this.down ? 1e3 : 400)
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
      arm(ee) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ee)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class gw {
      constructor() {
        this.pending = new Map
      }
      set(ee, Qe, je) {
        var le;
        const Me = null !== (le = this.pending.get(ee)) && void 0 !== le ? le : {
          on: Qe,
          echoes: new Gw
        };
        Me.on = Qe, Me.echoes.add(je), this.pending.set(ee, Me)
      }
      shown(ee) {
        let Qe = ee;
        for (const [je, {
            on: le,
            echoes: Me
          }] of this.pending) 0 !== (ee & je) === le && Me.agreeCounts() || Me.answered() ? this.pending.delete(je) : Qe = le ? Qe | je : Qe & ~je;
        return Qe
      }
      pendingMask() {
        let ee = 0;
        for (const Qe of this.pending.keys()) ee |= Qe;
        return ee
      }
      pendingFor(ee) {
        let Qe = null;
        for (const [le, {
            on: Me,
            echoes: ae
          }] of this.pending) {
          if (void 0 !== ee && 0 !== (ee & le) === Me) continue;
          const Re = ae.age();
          var je;
          if (null !== Re) Qe = Math.max(null !== (je = Qe) && void 0 !== je ? je : 0, Re)
        }
        return Qe
      }
      clear() {
        this.pending.clear()
      }
    }
    class tw {
      constructor() {
        this.dims = null, this.echoes = new Gw, this.unmet = null
      }
      shown(ee) {
        var Qe;
        return this.dims && (Bw(this.dims, ee) && this.echoes.agreeCounts() || this.echoes.answered()) && (Bw(this.dims, ee) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Qe = this.dims) && void 0 !== Qe ? Qe : ee
      }
      takeUnmet() {
        const ee = this.unmet;
        return this.unmet = null, ee
      }
      set(ee, Qe) {
        this.dims = ee, this.echoes.add(Qe)
      }
      pendingFor(ee) {
        return null === this.dims || ee && Bw(this.dims, ee) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Bw(ee, Qe) {
      return ee[0] === Qe[0] && ee[1] === Qe[1] && ee[2] === Qe[2]
    }
    class zw {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sw;
        this.now = ee, this.taps = new Map
      }
      tap(ee, Qe, je) {
        return !this.busy(ee) && (this.taps.set(ee, {
          at: this.now(),
          done: Qe
        }), je(), !0)
      }
      settle(ee) {
        for (const [Qe, je] of [...this.taps]) je.done(ee) && this.taps.delete(Qe)
      }
      busy(ee) {
        const Qe = this.taps.get(ee);
        return !!Qe && (!(this.now() - Qe.at >= pM.e) || (this.taps.delete(ee), !1))
      }
      busyIds() {
        const ee = new Set;
        for (const Qe of [...this.taps.keys()]) this.busy(Qe) && ee.add(Qe);
        return ee
      }
      clear() {
        this.taps.clear()
      }
    }

    function Lw() {
      return performance.now()
    }

    function Tw(ee) {
      const Qe = ee.baf2RxNeed.map((ee => {
        let [Qe, je] = ee;
        return [Qe, je]
      }));
      return JSON.stringify([ee.baf2RxFormed, Qe, ee.baf2RxBad, ee.baf2RxCells])
    }

    function Uw(ee, Qe) {
      const je = 0 !== (Qe & Ue),
        le = 0 !== (ee.baf2RxFlags & Ue);
      return !je || le || "running" !== ee.baf2RxState && "idle" !== ee.baf2RxState ? !je && le && "scram" === ee.baf2RxState && ee.baf2RxFuel > 0 ? "idle" : ee.baf2RxState : "scram"
    }

    function qw(ee) {
      return JSON.stringify([ee.baf2BatFormed, ee.baf2BatNeed, ee.baf2BatBad])
    }

    function Jw(ee) {
      return ee.join(",")
    }
    class Ww {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Cw {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ee, Qe) {
        this.lastAt = ee, this.lastUntil = ee + Qe
      }
      answered(ee) {
        return this.lastAt >= ee || ee < this.lastUntil
      }
    }
    class yw {
      constructor(ee, Qe) {
        this.send = ee, this.now = Qe, this.hold = new tw, this.picked = null, this.notTaken = null
      }
      shown(ee) {
        const Qe = this.hold.shown(ee);
        if (this.hold.takeUnmet() && this.picked) {
          var je;
          const {
            plans: Qe,
            ctrl: le,
            at: Me
          } = this.picked;
          this.picked = null, Qe.unpredict(le), null === (je = this.notTaken) || void 0 === je || je.call(this, ee, Me)
        }
        return Qe
      }
      pendingFor(ee) {
        return this.hold.pendingFor(ee)
      }
      UA(ee, Qe, je) {
        ee.predictSize(Qe, je), this.picked = {
          plans: ee,
          ctrl: Qe,
          at: this.now()
        }, this.send(Te(Qe, "plan", ...je)), this.hold.set(je, new hw(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Iw {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lw;
        this.plans = ee, this.readInterior = Qe, this.sendRequest = je, this.now = le, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new gw, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ww, this.redraw = null, this.size = new yw(je, le), this.oneShots = new zw(le), this.throttle = new Fw((ee => this.sendEchoed("throttle", ee)))
      }
      set(ee) {
        !ee.baf2RxOpen && this.raw && Jw(this.raw.baf2RxAt) === Jw(ee.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ee), this.iK(ee)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.raw && (this.size.UA(this.plans, this.raw.baf2RxAt, ee), this.iK(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ee = this.raw.baf2RxAt;
        this.plans.setStarter(ee, !this.plans.showsStarter(ee)), this.iK(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.iK(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.iK(this.raw)
      }
      send(ee) {
        if (this.raw) {
          for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
          this.sendRequest(Te(this.raw.baf2RxAt, ee, ...je))
        }
      }
      tap(ee, Qe) {
        this.raw && this.oneShots.tap(ee, function(ee, Qe) {
          if ("start" === ee) return ee => 0 === (ee.baf2RxFlags & Ue);
          if ("odConfirm" === ee) return ee => 0 !== (ee.baf2RxFlags & qe);
          const je = Tw(Qe);
          return ee => Tw(ee) !== je
        }(ee, this.raw), Qe) && ("start" === ee && (this.startedAt = this.now()), this.iK(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Ue, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ee, Qe) {
        if (!this.raw) return;
        const je = ee === Ue ? this.sendEchoed(Qe ? "scram" : "start") : this.sendEchoed("od", Qe ? 1 : 0);
        this.flags.set(ee, Qe, je), Qe && ee === Ue && this.throttle.assume(0, je), this.iK(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ee) {
        this.throttle.drag(ee), this.raw && this.iK(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.iK(this.raw)
      }
      subscribe(ee) {
        return this.listeners.subscribe(ee)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        return this.sendRequest(Te(this.raw.baf2RxAt, ee, ...je)), new hw(this.now)
      }
      iK(ee) {
        var Qe;
        this.raw = ee;
        const je = this.flags.shown(ee.baf2RxFlags),
          le = {
            ...ee,
            baf2RxFlags: je,
            baf2RxTarget: this.throttle.shown(ee.baf2RxTarget),
            baf2RxState: Uw(ee, je)
          },
          Me = this.size.shown(le.baf2RxDims),
          ae = this.throttle.pendingFor(),
          Re = [this.throttle.pendingFor(ee.baf2RxTarget), this.flags.pendingFor(ee.baf2RxFlags), this.size.pendingFor(ee.baf2RxDims)].some((ee => null !== ee)),
          ne = this.oneShots.busyIds(),
          Ye = le.baf2RxAt;
        let re, oe, Ke = null,
          ie = [Math.max(0, Me[0] - 2), Math.max(0, Me[1] - 2), Math.max(0, Me[2] - 2)];
        if (le.baf2RxFormed) {
          const [ee, Qe, je] = le.baf2RxDims;
          ie = [Math.max(0, ee - 2), Math.max(0, Qe - 2), Math.max(0, je - 2)], re = Array.from(le.baf2RxCells, Number), oe = `${ie.join(",")}:${le.baf2RxCells}`
        } else {
          var Ae;
          const ee = null === (Ae = this.plans.planAt(Ye)) || void 0 === Ae ? void 0 : Ae.box,
            Qe = ee ? qj(ee, "reactor", ...Me) : Tj(Ye, 1, ...Me, Uj("reactor", Me[0])),
            je = this.readInterior(Qe);
          Ke = Ln(ie, je), re = je, oe = `${ie.join(",")}:${je.join("")}`
        }(null === (Qe = this.looksOf) || void 0 === Qe ? void 0 : Qe.key) !== oe && (this.looksOf = {
          key: oe,
          looks: Cn(ie, re)
        }), this.view = {
          status: le,
          dims: Me,
          plan: Ke,
          inner: ie,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Ye),
          odConfirmed: this.odConfirmed || 0 !== (le.baf2RxFlags & He),
          guide: this.plans.guideOn(),
          throttlePending: null !== ae,
          pendingFlags: this.flags.pendingMask(),
          busy: ne,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Re || ne.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.iK(this.raw)
        }), 250))
      }
    }
    class Hw {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lw;
        this.plans = ee, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ww, this.redraw = null, this.size = new yw(Qe, je), this.oneShots = new zw(je)
      }
      set(ee) {
        !ee.baf2BatOpen && this.view && Jw(this.view.status.baf2BatAt) === Jw(ee.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ee), this.iK(ee)
      }
      tap(ee, Qe) {
        if (!this.view) return;
        const je = qw(this.view.status);
        this.oneShots.tap(ee, (ee => qw(ee) !== je), Qe) && this.iK(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.view && (this.size.UA(this.plans, this.view.status.baf2BatAt, ee), this.iK(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.iK(this.view.status)
      }
      subscribe(ee) {
        return this.listeners.subscribe(ee)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      iK(ee) {
        const Qe = this.size.shown(ee.baf2BatDims),
          je = this.oneShots.busyIds();
        this.view = {
          status: ee,
          dims: Qe,
          capacity: Zn(Qe, ee.baf2BatDims) ? ee.baf2BatCapacity : Hn(...Qe),
          guide: this.plans.guideOn(),
          busy: je
        }, this.listeners.notify(), je.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.iK(this.view.status)
        }), 250))
      }
    }
    const sw = "buildAFactory2Game:";

    function bw() {
      var ee;
      const Qe = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Qe) return null;
      const je = Qe.querySelector(".ExitButton");
      return function(ee, Qe) {
        const je = Qe ? Qe.left - 8 : ee.right;
        return {
          left: ee.left,
          top: ee.top,
          width: Math.max(0, je - ee.left),
          height: ee.height
        }
      }(Qe.getBoundingClientRect(), null !== (ee = null === je || void 0 === je ? void 0 : je.getBoundingClientRect()) && void 0 !== ee ? ee : null)
    }
    const dw = (0, le.memo)((function(ee) {
      let {
        store: Qe
      } = ee;
      const {
        t: je
      } = (0, KM.F)(), [Me, ae] = (0, le.useState)((() => Qe.get())), [Re, ne] = (0, le.useState)((() => performance.now()));
      (0, le.useEffect)((() => (ae(Qe.get()), Qe.subscribe((() => {
        ae(Qe.get()), ne(performance.now())
      })))), [Qe]);
      const {
        alarm: Ye,
        boomAt: re
      } = Me, oe = null !== Ye && null !== Ye.secs, [Ke, ie] = (0, le.useState)(null);
      (0, le.useEffect)((() => {
        if (!oe) return;
        ie(bw());
        const ee = setInterval((() => {
          ne(performance.now()), ie(bw())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [oe]);
      const [Ae, we] = (0, le.useState)(!1);
      return (0, le.useEffect)((() => {
        if (re === -1 / 0) return;
        we(!0);
        const ee = setTimeout((() => {
          we(!1)
        }), 1300);
        return () => {
          clearTimeout(ee)
        }
      }), [re]), (0, aa.jsxs)(aa.Fragment, {
        children: [null !== Ye && (0, aa.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: je(Ye.hot ? `${sw}rxAlarmSiren` : `${sw}rxAlarmDamaged`, {
            amount: String(Ye.damage)
          })
        }), null !== Ye && null !== Ye.secs && (0, aa.jsx)("div", {
          className: Ke ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Ke && void 0 !== Ke ? Ke : void 0,
          "aria-live": "assertive",
          children: je(`${sw}rxAlarmCountdown`, {
            amount: String((fe = Ye.secs, Ne = Re - Ye.receivedAt, Math.max(1, Math.ceil(fe - Ne / 1e3))))
          })
        }), Ae && (0, aa.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var fe, Ne
    }));
    class kw {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      uN(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const je = ee.baf2RxAlarmAt.join(",");
        let le = this.snapshot.boomAt;
        if (ee.baf2RxAlarmBoom) this.byReactor.delete(je), le = Qe;
        else if (ee.baf2RxAlarmDamage <= 0) this.byReactor.delete(je);
        else {
          var Me;
          this.byReactor.set(je, {
            damage: ee.baf2RxAlarmDamage,
            secs: null !== (Me = ee.baf2RxAlarmSecs) && void 0 !== Me ? Me : null,
            hot: !0 === ee.baf2RxAlarmHot,
            receivedAt: Qe
          })
        }
        this.iK(le)
      }
      retain(ee) {
        let Qe = !1;
        for (const je of [...this.byReactor.keys()]) ee.has(je) || (this.byReactor.delete(je), Qe = !0);
        Qe && this.iK(this.snapshot.boomAt)
      }
      has(ee) {
        return this.byReactor.has(ee)
      }
      get() {
        return this.snapshot
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      iK(ee) {
        let Qe = null;
        for (const je of this.byReactor.values())(!Qe || je.damage > Qe.damage) && (Qe = je);
        this.snapshot = {
          alarm: Qe,
          boomAt: ee
        };
        for (const je of this.listeners) je()
      }
    }
    const Ow = {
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

    function Xw(ee) {
      return [ee[0], ee[1], ee[2]]
    }

    function xw(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    class Ew {
      constructor(ee) {
        if (this.plans = ee, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ee;
            return {
              active: this.glows.flatMap((ee => {
                let {
                  record: Qe
                } = ee;
                return Qe ? [Qe] : []
              })),
              log: [...null !== (ee = this.devLog) && void 0 !== ee ? ee : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ee;
        return null !== (ee = this.devLog) && void 0 !== ee ? ee : []
      }
      check(ee, Qe, je) {
        const le = new Set(Qe.map((ee => xw(ee.box.ctrl))));
        for (const Re of function(ee, Qe) {
            const je = [],
              le = new Map(ee);
            ee.clear();
            for (const Me of Qe) {
              const Qe = sA(Me.box.ctrl),
                ae = Me.formed ? Me.level : 0;
              ee.set(Qe, ae), ae > 0 && 0 === le.get(Qe) && je.push(Me)
            }
            return je
          }(this.levels, this.plans.all())) le.has(xw(Re.box.ctrl)) && this.show(ee, Re, "on", je);
        const Me = this.plans.lastFormed();
        if (null === Me || Me.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Me.receivedAt;
        const ae = function(ee, Qe) {
          var je;
          const le = sA(ee);
          return null !== (je = Qe.find((ee => sA(ee.box.ctrl) === le))) && void 0 !== je ? je : null
        }(Me.ctrl, Qe);
        return ae && this.show(ee, ae, "formed", je), ae
      }
      fade(ee, Qe) {
        0 !== this.glows.length && (this.glows = this.glows.filter((je => {
          let {
            mesh: le,
            glow: Me,
            startMs: ae,
            record: Re
          } = je;
          const ne = (Qe - ae) / Ow[Me].ms;
          return ne >= 1 ? (ee.disposeGameMesh(le), Re && (Re.endMs = Qe), !1) : (ee.setGameMesh(le, {
            visibility: "formed" === Me ? 1 - ne : Math.sin(Math.PI * ne)
          }), !0)
        })))
      }
      dispose(ee) {
        for (const {
            mesh: je
          }
          of this.glows) ee.disposeGameMesh(je);
        this.glows = [], this.levels.clear();
        const Qe = "undefined" !== typeof window ? window : null;
        (null === Qe || void 0 === Qe ? void 0 : Qe.baf2Glows) === this.devAccessor && delete Qe.baf2Glows
      }
      show(ee, Qe, je, le) {
        const {
          lo: Me,
          hi: ae
        } = rY(Qe.box);
        let Re = null;
        this.devLog && (Re = {
          glow: je,
          ctrl: Xw(Qe.box.ctrl),
          lo: Xw(Me),
          hi: Xw(ae),
          startMs: le,
          endMs: null
        }, this.devLog.push(Re), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ee, je, (0, OA.p)(Me, ae, Ow[je].thick)),
          glow: je,
          startMs: le,
          record: Re
        })
      }
      build(ee, Qe, je) {
        const le = (0, OA.j)(ee, je, {
          rgb: Ow[Qe].colour,
          alpha: 1
        });
        return ee.setGameMesh(le, {
          visibility: 0
        }), le
      }
    }
    const Vw = 1 / .6,
      uw = {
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
        blendMode: Kn.e.Standard,
        soft: !0
      },
      Zw = {
        ...uw,
        size: [.25, .4],
        count: 2
      };

    function Dw(ee) {
      return {
        colours: [ee, ee],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Kn.e.Add,
        soft: !1
      }
    }
    const ef = Dw([150, 225, 255]),
      Qf = Dw([185, 145, 255]),
      jf = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function lf(ee) {
      const Qe = hQ[ee];
      return null === Qe.fuelSlot || xQ(Qe) ? jf.includes(ee) ? Qf : ef : uw
    }
    const Mf = {
        kind: "smokePuff"
      },
      af = [.2, .025, .2];

    function Rf(ee, Qe) {
      const [
        [je, le, Me],
        [ae, Re, ne]
      ] = ee.colours;
      return {
        texture: ee.soft ? Mf : "square_particle",
        capacity: Qe,
        minLifeTime: ee.life[0] / Vw,
        maxLifeTime: ee.life[1] / Vw,
        minEmitPower: ee.power[0] * Vw,
        maxEmitPower: ee.power[1] * Vw,
        minSize: ee.size[0],
        maxSize: ee.size[1],
        emitRate: 0,
        gravity: [0, ee.lift * Vw * Vw, 0],
        dir1: [-ee.spread, 1, -ee.spread],
        dir2: [ee.spread, 1, ee.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [je, le, Me, ee.alpha],
          maxColor: [ae, Re, ne, ee.alpha]
        }, {
          timeFraction: 1,
          minColor: [je, le, Me, 0],
          maxColor: [ae, Re, ne, 0]
        }],
        blendMode: ee.blendMode
      }
    }
    class nf {
      constructor(ee) {
        this.fixed = ee, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ee, Qe, je) {
        var le;
        if (je === this.lastFrame) return !1;
        this.lastFrame = je;
        const Me = this.at;
        Me[0] = Qe[0] + .5, Me[1] = Qe[1] + 1.025, Me[2] = Qe[2] + .5;
        const ae = null !== (le = this.fixed) && void 0 !== le ? le : ne() ? Zw : uw;
        let Re = this.particles.get(ae);
        return Re || (Re = ee.createParticles(function(ee) {
          return Rf(ee, Math.ceil(12 * ee.count * ee.life[1]) + ee.count)
        }(ae), {
          pos: Me,
          half: af
        }), this.particles.set(ae, Re)), Re.moveTo(Me), Re.emit(ae.count), !0
      }
      dispose() {
        for (const ee of this.particles.values()) ee.stop();
        this.particles.clear()
      }
    }
    class Yf {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ee) {
        this.indexed = !0;
        for (const Qe of PQ) {
          const je = lf(Qe);
          for (let le = 1; le <= 4; le++) {
            const Me = ee.blockNameToBlockId(`${Qe}|meta|rot${le}|Running`, !0);
            if (null === Me) continue;
            let ae = this.pufferIndexByStyle.get(je);
            void 0 === ae && (ae = this.pufferList.push(new nf(je === uw ? null : je)) - 1, this.pufferIndexByStyle.set(je, ae)), this.pufferIndexById[Me] = ae + 1
          }
        }
      }
      onAfterRender(ee, Qe) {
        this.indexed || this.index(ee);
        const je = performance.now(),
          le = 0 === this.lastMs ? 0 : Math.min(je - this.lastMs, 250) / 1e3;
        this.lastMs = je, this.frame++, ee.particlesEnabled() ? (this.scan(ee, Qe), this.puff(ee, le)) : this.sources = []
      }
      dispose() {
        for (const ee of this.pufferList) ee.dispose();
        this.sources = [], this.found = []
      }
      scan(ee, Qe) {
        0 === this.scanRow && (this.origin = [Math.floor(Qe[0]) - 12, Math.floor(Qe[1]) - 6, Math.floor(Qe[2]) - 12]);
        const je = Math.min(this.scanRow + 16, 325),
          [le, Me, ae] = this.origin,
          Re = this.hits;
        Re.length = 0;
        for (let ne = this.scanRow; ne < je; ne++) {
          const Qe = le + ne % 25,
            je = Me + Math.floor(ne / 25);
          ee.scanBlocks(Qe, je, ae, Qe + 1, je + 1, ae + 25, this.pufferIndexById, Re)
        }
        for (let ne = 0; ne < Re.length; ne += 4) {
          const ee = Re[ne + 3];
          this.found.push({
            pos: [Re[ne], Re[ne + 1], Re[ne + 2]],
            ER: ee,
            puffer: this.pufferList[this.pufferIndexById[ee] - 1]
          })
        }
        this.scanRow = je, 325 === je && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ee, Qe) {
        const je = this.sources.length;
        if (0 !== je) {
          this.budget = Math.min(this.budget + Math.min(je / 1.2, 12) * Qe, 2);
          for (let Qe = 0; Qe < je && this.budget >= 1; Qe++) {
            const Qe = this.sources[this.cursor % je];
            this.cursor = (this.cursor + 1) % je, ee.getBlockId(Qe.pos[0], Qe.pos[1], Qe.pos[2]) === Qe.ER && (Qe.puffer.puff(ee, Qe.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const rf = {
        ...Dw([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      of = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Kf(ee) {
      return 0 === ee.spots.length ? 0 : Math.min(1 * ee.level, 4)
    }

    function Af(ee) {
      return 0 === ee.glass.length ? 0 : Math.min(.75 * ee.level, 3)
    }

    function wf(ee) {
      return `${ee.ctrl.join(",")}:${ee.rot}:${ee.cu},${ee.cv}:${ee.w},${ee.h},${ee.d}`
    }

    function ff(ee, Qe) {
      const je = Qe.w - 2,
        le = Qe.h - 2,
        Me = Qe.d - 2,
        ae = [];
      for (let Re = 0; Re < je * le * Me; Re++) {
        const ne = Re % je,
          Ye = Math.floor(Re / je) % Me,
          re = Math.floor(Re / (je * Me));
        if (ne > 0 && ne < je - 1 && Ye > 0 && Ye < Me - 1 && re > 0 && re < le - 1) continue;
        const oe = sj(Qe, Oj(Qe, Re)),
          Ke = rw(ee, oe);
        if (null !== Ke && "Fuel Rod" === cj(Ke))
          for (const Qe of of) {
            const je = [oe[0] + Qe[0], oe[1] + Qe[1], oe[2] + Qe[2]];
            Pf(ee, je) && ae.push(mf(je, Qe))
          }
      }
      return ae
    }

    function Nf(ee, Qe) {
      const {
        lo: je,
        hi: le
      } = rY(Qe), Me = [];
      for (let ae = je[0]; ae < le[0]; ae++)
        for (let Qe = je[1]; Qe < le[1]; Qe++) {
          const Re = ae === je[0] || ae === le[0] - 1 || Qe === je[1] || Qe === le[1] - 1 ? 1 : Math.max(1, le[2] - 1 - je[2]);
          for (let ne = je[2]; ne < le[2]; ne += Re) {
            const Re = [ae, Qe, ne];
            if (!Pf(ee, Re)) continue;
            const Ye = ae === je[0] ? of [1] : ae === le[0] - 1 ? of [0] : ne === je[2] ? of [5] : ne === le[2] - 1 ? of [4] : Qe === je[1] ? of [3] : of [2];
            Me.push(mf(Re, Ye))
          }
        }
      return Me
    }

    function Pf(ee, Qe) {
      const je = rw(ee, Qe);
      return null !== je && "Reactor Glass" === cj(je)
    }

    function mf(ee, Qe) {
      return [
        [ee[0] + .5 + .55 * Qe[0], ee[1] + .5 + .55 * Qe[1], ee[2] + .5 + .55 * Qe[2]],
        [0 === Qe[0] ? .4 : .02, 0 === Qe[1] ? .4 : .02, 0 === Qe[2] ? .4 : .02]
      ]
    }
    class pf {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ee, Qe, je, le) {
        const Me = [],
          ae = new Set;
        for (const re of Qe) {
          var Re, ne, Ye;
          const {
            box: Qe
          } = re;
          if ("reactor" !== re.kind || re.level <= 0 || (Qe.ctrl[0] - je[0]) ** 2 + (Qe.ctrl[1] - je[1]) ** 2 + (Qe.ctrl[2] - je[2]) ** 2 > 576) continue;
          const oe = wf(Qe);
          ae.add(oe);
          let Ke = this.spots.get(oe);
          if ((!Ke || le - Ke.at > 3e3) && (Ke = {
              at: le,
              spots: ff(ee, Qe),
              glass: Nf(ee, Qe)
            }, this.spots.set(oe, Ke)), 0 === Ke.spots.length && 0 === Ke.glass.length) continue;
          const ie = this.sparking.find((ee => ee.key === oe));
          Me.push({
            key: oe,
            level: re.level,
            spots: Ke.spots,
            glass: Ke.glass,
            budget: null !== (Re = null === ie || void 0 === ie ? void 0 : ie.budget) && void 0 !== Re ? Re : 0,
            cursor: null !== (ne = null === ie || void 0 === ie ? void 0 : ie.cursor) && void 0 !== ne ? ne : 0,
            glassBudget: null !== (Ye = null === ie || void 0 === ie ? void 0 : ie.glassBudget) && void 0 !== Ye ? Ye : 0
          })
        }
        for (const re of this.spots.keys()) ae.has(re) || this.spots.delete(re);
        this.sparking = Me
      }
      emit(ee, Qe, je) {
        var le;
        if (0 === this.sparking.length || !ee.particlesEnabled() || je === this.lastFrame) return;
        this.lastFrame = je;
        let Me = 0,
          ae = 0;
        for (const we of this.sparking) Me += Kf(we), ae += Af(we);
        const Re = Me > 8 ? 8 / Me : 1,
          ne = ae > 6 ? 6 / ae : 1;
        let Ye, re = null,
          oe = null;
        for (const we of this.sparking) we.budget = Math.min(we.budget + Kf(we) * Re * Qe, 2), we.budget >= 1 && (!re || we.budget > re.budget) && (re = we), we.glassBudget = Math.min(we.glassBudget + Af(we) * ne * Qe, 2), we.glassBudget >= 1 && (!oe || we.glassBudget > oe.glassBudget) && (oe = we);
        if (re) re.budget--, Ye = re.spots[re.cursor++ % re.spots.length];
        else {
          if (!oe) return;
          oe.glassBudget--, Ye = oe.glass[Math.floor(Math.random() * oe.glass.length)]
        }
        const [Ke, ie] = Ye, Ae = null !== (le = this.emitter) && void 0 !== le ? le : this.create(ee, Ke, ie);
        Ae.moveTo(Ke, ie), Ae.emit(rf.count)
      }
      dispose() {
        var ee;
        null === (ee = this.emitter) || void 0 === ee || ee.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ee, Qe, je) {
        const le = Math.ceil(14 * rf.count * rf.life[1]) + rf.count;
        return this.emitter = ee.createParticles(Rf(rf, le), {
          pos: Qe,
          half: je
        }), this.emitter
      }
    }
    const vf = [2, 3.2],
      Sf = 1 / 3,
      hf = 1 / .6,
      Gf = {
        texture: Mf,
        capacity: Math.ceil(18 * vf[1]) + 4,
        minLifeTime: vf[0] / hf,
        maxLifeTime: vf[1] / hf,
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
        blendMode: Kn.e.Standard
      };
    class Ff {
      constructor(ee) {
        this.plans = ee, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new pf, this.frame = 0, this.outline = new Ew(ee)
      }
      onAfterRender(ee, Qe, je) {
        const le = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(le - this.lastMs, 250) / 1e3;
        if (this.lastMs = le, this.outline.fade(ee, le), this.puff(ee, Me, je), this.sparks.emit(ee, Me, this.frame++), le - this.lastCheckMs < 150) return;
        this.lastCheckMs = le;
        const ae = this.plans.all().filter((ee => ee.formed && gf(ee.box.ctrl, je) <= 4096));
        this.plumes = ae.filter((ee => "reactor" === ee.kind && ee.level > 0)).map((ee => ({
          box: ee.box,
          level: ee.level
        }))), this.updateHums(ee, Qe, ae, je), this.sparks.update(ee, ae, je, le), this.chimeFormed(ee, Qe, ae, le)
      }
      dispose(ee) {
        var Qe;
        this.outline.dispose(ee), null === (Qe = this.steam) || void 0 === Qe || Qe.dispose(), this.steam = null, this.sparks.dispose();
        for (const je of this.hums.values()) je.stop();
        this.hums.clear()
      }
      chimeFormed(ee, Qe, je, le) {
        const Me = this.outline.check(ee, je, le);
        Me && ee.playSound(Qe, "exp_levelup", .6, 1, {
          UQ: [Me.box.ctrl[0] + .5, Me.box.ctrl[1], Me.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ee, Qe, je) {
        const le = this.plumes;
        if (0 === le.length || !ee.particlesEnabled()) return void(this.plumeBudget = 0);
        const Me = le.reduce(((ee, Qe) => ee + 3 * Qe.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Me * Qe, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let ae = this.plumeCursor % (Me / 3);
        this.plumeCursor++;
        let Re = le[0];
        for (const Ke of le) {
          if (ae < Ke.level) {
            Re = Ke;
            break
          }
          ae -= Ke.level
        }
        const {
          lo: ne,
          hi: Ye
        } = rY(Re.box);
        if (function(ee, Qe, je) {
            const le = Math.max(ee[0] - je[0], 0, je[0] - Qe[0]),
              Me = Math.max(ee[2] - je[2], 0, je[2] - Qe[2]);
            return Math.hypot(le, je[1] - Qe[1], Me)
          }(ne, Ye, je) < 6 && Math.random() > Sf) return;
        const re = [(ne[0] + Ye[0]) / 2, Ye[1] + .05, (ne[2] + Ye[2]) / 2],
          oe = [(Ye[0] - ne[0]) / 2 - .5, .05, (Ye[2] - ne[2]) / 2 - .5];
        this.steam ??= ee.createParticles(Gf, {
          pos: re,
          half: oe
        }), this.steam.moveTo(re, oe), this.steam.emit(1)
      }
      updateHums(ee, Qe, je, le) {
        const Me = new Map;
        for (const Re of je) "reactor" === Re.kind && Re.level > 0 && gf(Re.box.ctrl, le) <= 576 && Me.set(`${ae=Re.box.ctrl,`${ae[0]},${ae[1]},${ae[2]}`}:${Re.level}`, Re);
        var ae;
        for (const [Re, ne] of this.hums) Me.has(Re) || (ne.stop(), this.hums.delete(Re));
        for (const [Re, ne] of Me) {
          if (this.hums.has(Re)) continue;
          const {
            lo: je,
            hi: le
          } = rY(ne.box), Me = [(je[0] + le[0]) / 2, je[1], (je[2] + le[2]) / 2], ae = ee.playSound(Qe, "rocketEngineLoop", .08 + .06 * ne.level, .55, {
            UQ: Me,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          ae && this.hums.set(Re, ae)
        }
      }
    }

    function gf(ee, Qe) {
      return (ee[0] - Qe[0]) ** 2 + (ee[1] - Qe[1]) ** 2 + (ee[2] - Qe[2]) ** 2
    }
    class tf {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      uN(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const le = [ee.baf2BombAt[0], ee.baf2BombAt[1], ee.baf2BombAt[2]],
          Me = ee.baf2BombR;
        if (ee.baf2BombBoom) {
          const ee = Math.hypot(Qe[0] - le[0], Qe[1] - le[1], Qe[2] - le[2]);
          this.iK({
            fuse: null,
            blast: {
              at: le,
              r: Me,
              receivedAt: je,
              distance: ee,
              flash: ee <= 3 * Me
            }
          })
        } else this.iK({
          ...this.snapshot,
          fuse: ee.baf2BombMs > 0 ? {
            at: le,
            r: Me,
            endsAt: je + ee.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      iK(ee) {
        this.snapshot = ee;
        for (const Qe of this.listeners) Qe()
      }
    }
    const Bf = (0, le.memo)((function(ee) {
      var Qe;
      let {
        store: je
      } = ee;
      const {
        t: Me
      } = (0, KM.F)(), [ae, Re] = (0, le.useState)((() => je.get())), [ne, Ye] = (0, le.useState)((() => performance.now()));
      (0, le.useEffect)((() => (Re(je.get()), je.subscribe((() => {
        Re(je.get()), Ye(performance.now())
      })))), [je]);
      const {
        fuse: re,
        blast: oe
      } = ae;
      (0, le.useEffect)((() => {
        if (!re) return;
        const ee = setInterval((() => {
          Ye(performance.now())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [re]);
      const [Ke, ie] = (0, le.useState)(!1);
      (0, le.useEffect)((() => {
        if (null === oe || void 0 === oe || !oe.flash) return;
        ie(!0);
        const ee = setTimeout((() => {
          ie(!1)
        }), 2500);
        return () => {
          clearTimeout(ee)
        }
      }), [oe]);
      const Ae = re ? function(ee, Qe) {
        return ee.endsAt <= Qe ? 0 : Math.ceil((ee.endsAt - Qe) / 1e3)
      }(re, ne) : 0;
      return (0, aa.jsxs)(aa.Fragment, {
        children: [Ae > 0 && (0, aa.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Me("buildAFactory2Game:bombCountdown", {
            amount: String(Ae),
            radius: String(null !== (Qe = null === re || void 0 === re ? void 0 : re.r) && void 0 !== Qe ? Qe : 0)
          })
        }), Ke && (0, aa.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function zf(ee) {
      const Qe = Math.min(4, Math.max(1, ee / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ee / 4)),
        capSpread: Math.min(5 * ee / 8, 24 * Qe),
        capThick: 6 * Qe,
        stemHalfWidth: 3 * Qe,
        puffScale: Qe
      }
    }
    class Lf {
      constructor() {
        this.held = !1
      }
      hold(ee) {
        ee.getCameraFar() < 1e3 && (ee.setCameraFar(1e3), this.held = !0)
      }
      release(ee) {
        this.held && (this.held = !1, ee.setCameraFar(null))
      }
    }
    const Tf = 1 / .6,
      Uf = [.2, .1, .2],
      qf = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Jf = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Kn.e.Standard,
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
      Wf = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Kn.e.Standard,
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
      Cf = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Kn.e.Standard,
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
      yf = {
        texture: Mf,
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
        blendMode: Kn.e.Add
      };
    class If {
      constructor(ee) {
        this.store = ee, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Lf, this.timers = []
      }
      onAfterRender(ee, Qe) {
        const je = performance.now(),
          le = 0 === this.lastMs ? 0 : Math.min(je - this.lastMs, 250) / 1e3;
        this.lastMs = je;
        const {
          fuse: Me,
          blast: ae
        } = this.store.get();
        null !== ae && ae !== this.shownBlast && (this.shownBlast = ae, this.startBlast(ee, Qe, ae, je));
        const Re = ee.particlesEnabled();
        null !== Me && Me.endsAt > je && Re ? this.emitBeacon(ee, Me, le, je) : this.beaconBudget = 0, null !== this.cloud && (je - this.cloud.startMs > 33e3 ? this.disposeCloud(ee) : (this.far.hold(ee), Re && this.emitCloud(ee, le, je)))
      }
      dispose(ee) {
        var Qe;
        null === (Qe = this.beacon) || void 0 === Qe || Qe.dispose(), this.beacon = null, this.disposeCloud(ee);
        for (const je of this.timers) clearTimeout(je);
        this.timers.length = 0
      }
      emitBeacon(ee, Qe, je, le) {
        const Me = Qe.endsAt - le < 5e3 ? 350 : 1e3,
          ae = .5 + .5 * Math.sin(2 * Math.PI * le / Me);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * ae * je, 4), this.beaconBudget < 1) return;
        const Re = Math.floor(this.beaconBudget);
        this.beaconBudget -= Re;
        const [ne, Ye, re] = Qe.at, oe = [ne + .5, Ye + 1.1, re + .5];
        this.beacon ??= ee.createParticles(yf, {
          pos: oe,
          half: Uf
        }), this.beacon.moveTo(oe), this.beacon.emit(Re)
      }
      startBlast(ee, Qe, je, le) {
        var Me;
        null === (Me = this.beacon) || void 0 === Me || Me.dispose(), this.beacon = null, this.disposeCloud(ee);
        const ae = (0, Yn.isMobile)() ? .5 : 1;
        this.streams = [Jf, Wf, Cf].map((ee => {
          const Qe = Math.round(ee.count * ae);
          return {
            spec: ee,
            particles: null,
            rate: Qe / ((ee.toMs - ee.fromMs) / 1e3),
            budget: 0,
            left: Qe
          }
        })), this.cloud = {
          blast: je,
          startMs: le
        };
        const Re = Math.max(.25, 1 - je.distance / (6 * je.r)),
          ne = je.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [je, le, Me] of qf) sf(ee, Qe, je, Re * le, Me)
        }), ne))
      }
      emitCloud(ee, Qe, je) {
        const {
          blast: le,
          startMs: Me
        } = this.cloud, ae = je - Me, [Re, ne, Ye] = le.at, re = zf(le.r);
        for (const oe of this.streams) {
          const {
            spec: je
          } = oe;
          if (oe.left <= 0 || ae < je.fromMs) continue;
          oe.budget += oe.rate * Qe;
          const Me = Math.min(Math.floor(oe.budget), oe.left);
          if (Me < 1) continue;
          oe.budget -= Me, oe.left -= Me;
          const Ke = oe.particles ??= this.createStream(ee, je, le);
          if (je === Jf) {
            const ee = re.stemHalfWidth;
            Ke.moveTo([Re, ne + 1, Ye], [ee, 1, ee])
          } else if (je === Wf) {
            const ee = re.capSpread * Math.min(1, (ae - je.fromMs) / 3e3),
              Qe = Math.sqrt(Math.random()),
              le = 2 * Math.random() * Math.PI,
              Me = Math.cos(le) * Qe,
              oe = Math.sin(le) * Qe,
              ie = Re + Me * ee,
              Ae = Ye + oe * ee,
              we = re.capThick,
              fe = ne + re.capHeight + we * (1 - Qe * Qe) * 2;
            Ke.setDirections([.7 * Me, .05, .7 * oe], [Me, .2, oe]), Ke.moveTo([ie, fe, Ae], [we, we, we])
          } else {
            this.ringAngle += 2.39996;
            const ee = Math.cos(this.ringAngle),
              Qe = Math.sin(this.ringAngle);
            Ke.setDirections([ee, .05, Qe], [ee, .1, Qe]), Ke.moveTo([Re + 2 * ee, ne + .5, Ye + 2 * Qe], [0, .5, 0])
          }
          Ke.emit(Me)
        }
      }
      createStream(ee, Qe, je) {
        const {
          r: le
        } = je, Me = Math.max(Qe.life[0], le / 25), ae = Qe === Cf ? [.9 * Me, Me] : Qe.life, Re = zf(le), ne = Qe === Cf ? 1 : Re.puffScale, Ye = {
          texture: Mf,
          capacity: Qe.count + 4,
          minLifeTime: ae[0] / Tf,
          maxLifeTime: ae[1] / Tf,
          minSize: Qe.size[0] * ne,
          maxSize: Qe.size[1] * ne,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Qe.gravity * Tf * Tf, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Qe.from[0],
            maxColor: Qe.from[1]
          }, {
            timeFraction: .6,
            minColor: Hf(Qe.from[0], Qe.to[0]),
            maxColor: Hf(Qe.from[1], Qe.to[1])
          }, {
            timeFraction: 1,
            minColor: Qe.to[0],
            maxColor: Qe.to[1]
          }],
          blendMode: Qe.blend
        };
        if (Qe === Jf) {
          const ee = Re.capHeight / ((ae[0] + ae[1]) / 2);
          Ye.minEmitPower = .9 * ee * Tf, Ye.maxEmitPower = 1.05 * ee * Tf, Ye.dir1 = [-.1, 1, -.1], Ye.dir2 = [.1, 1, .1]
        } else Qe === Wf ? (Ye.minEmitPower = 1.2, Ye.maxEmitPower = 2, Ye.dir1 = [-1, .05, -1], Ye.dir2 = [1, .2, 1]) : (Ye.minEmitPower = 39.583333333333336, Ye.maxEmitPower = 41.66666666666667, Ye.dir1 = [1, 0, 0], Ye.dir2 = [1, 0, 0]);
        return ee.createParticles(Ye, {
          pos: je.at
        })
      }
      disposeCloud(ee) {
        for (const je of this.streams) {
          var Qe;
          null === (Qe = je.particles) || void 0 === Qe || Qe.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ee)
      }
    }

    function Hf(ee, Qe) {
      return [(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2, .75 * ee[3]]
    }

    function sf(ee, Qe, je, le, Me) {
      try {
        ee.playSound(Qe, je, le, Me)
      } catch (ae) {
        console.error(ae)
      }
    }
    const bf = {
        capacity: 720,
        perS: 100
      },
      df = {
        capacity: 320,
        perS: 44
      };
    class kf {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ee, Qe) {
        this.zone = {
          centre: [...ee.centre],
          r: ee.r,
          band: ee.band ? [ee.band[0], ee.band[1]] : void 0
        }, this.endsAt = Qe
      }
      stop() {
        this.zone = null
      }
      uN(ee, Qe) {
        const {
          baf2FalloutMs: je,
          baf2FalloutAt: le,
          baf2FalloutR: Me,
          baf2FalloutY: ae
        } = ee;
        je > 0 && le && void 0 !== Me ? this.start({
          centre: le,
          r: Me,
          band: ae
        }, Qe + je) : this.stop()
      }
      perS(ee, Qe, je) {
        const le = this.zone;
        if (!le) return 0;
        const Me = this.endsAt - ee;
        return Me <= 0 ? (this.zone = null, 0) : le.band && (Qe[1] < le.band[0] || Qe[1] > le.band[1]) || Math.hypot(Qe[0] - le.centre[0], Qe[2] - le.centre[2]) > le.r ? 0 : je.perS * Math.min(1, Me / 5e3)
      }
    }
    const Of = [5, 7],
      Xf = [24, 8, 24],
      xf = .5,
      Ef = 1 / .6,
      Vf = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class uf {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Yn.isMobile)();
        this.state = new kf, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ee) {
          return ee ? df : bf
        }(ee)
      }
      startFallout(ee, Qe) {
        this.state.start(ee, Qe)
      }
      stopFallout() {
        this.state.stop()
      }
      uN(ee) {
        this.state.uN(ee, performance.now())
      }
      onAfterRender(ee, Qe) {
        var je;
        const le = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(le - this.lastMs, 250) / 1e3;
        this.lastMs = le;
        const ae = this.state.perS(le, Qe, this.tier);
        if (ae <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + ae * Me, ae / 4);
        const Re = Math.floor(this.budget);
        if (Re < 1) return;
        this.budget -= Re;
        const ne = this.at;
        ne[0] = Qe[0], ne[1] = Qe[1] + 12, ne[2] = Qe[2];
        const Ye = null !== (je = this.systems) && void 0 !== je ? je : this.create(ee, ne),
          re = this.amounts;
        re[0] = 0, re[1] = 0;
        for (let oe = 0; oe < Re; oe++) re[Math.random() < .3 ? 1 : 0]++;
        for (let oe = 0; oe < Ye.length; oe++) re[oe] > 0 && (Ye[oe].moveTo(ne, Xf), Ye[oe].emit(re[oe]))
      }
      dispose() {
        for (const Qe of null !== (ee = this.systems) && void 0 !== ee ? ee : []) {
          var ee;
          Qe.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ee, Qe) {
        return this.systems = Vf.map((je => {
          let {
            rgba: [le, Me, ae, Re],
            share: ne
          } = je;
          const Ye = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * ne),
            minLifeTime: Of[0] / Ef,
            maxLifeTime: Of[1] / Ef,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [xf, -1, xf],
            colorGradients: [{
              timeFraction: 0,
              minColor: [le, Me, ae, 0]
            }, {
              timeFraction: .15,
              minColor: [le, Me, ae, Re]
            }, {
              timeFraction: .8,
              minColor: [le, Me, ae, Re]
            }, {
              timeFraction: 1,
              minColor: [le, Me, ae, 0]
            }],
            blendMode: Kn.e.Standard
          };
          return ee.createParticles(Ye, {
            pos: Qe,
            half: Xf
          })
        })), this.systems
      }
    }
    const Zf = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Df(ee) {
      const Qe = /\|rot(\d)/.exec(ee);
      return Zf[Qe ? Number(Qe[1]) : 1]
    }
    var eN = je(726),
      QN = je(42347);
    const jN = new Set(eN.p);

    function lN(ee) {
      if (-2 !== ee.count) return null;
      const Qe = ue(ee.item);
      return null !== Qe && jN.has(Qe) ? Qe : null
    }

    function MN(ee) {
      const {
        width: Qe,
        height: je
      } = (0, QN.h)(ee).hitBoxDimensions;
      return .55 / Math.max(Qe, je)
    }

    function aN(ee, Qe, je) {
      if (!je) return !1;
      const le = ee[0] + .5 - Qe[0],
        Me = ee[1] + .5 - Qe[1],
        ae = ee[2] + .5 - Qe[2];
      return le * le + Me * Me + ae * ae <= 576
    }

    function RN(ee, Qe) {
      return Math.atan2(ee[0], ee[2]) + Math.PI + Qe
    }

    function nN(ee, Qe) {
      const je = 2 * Math.PI;
      return (ee + je * Qe / 1e4) % je
    }
    class YN {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ee, this.now = Qe, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ee.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ee, Qe) {
        if (0 === this.farms.size) return;
        const je = this.now(),
          le = Number.isNaN(this.frameMs) ? 0 : Math.min(je - this.frameMs, 100);
        this.frameMs = je, je - this.checkedMs >= 1e3 && (this.checkedMs = je, this.check(ee, Qe));
        for (const Me of this.farms.values()) Me.shown && Me.running && null !== Me.model && le > 0 && (Me.spin = nN(Me.spin, le), Me.model.setPose(Me.feet, RN(Me.front, Me.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ee of this.farms.values()) this.drop(ee);
        this.farms.clear()
      }
      sync() {
        const ee = new Set;
        for (const Qe of this.labels.list()) {
          const je = lN(Qe);
          if (null === je) continue;
          ee.add(Qe.key);
          const le = this.farms.get(Qe.key);
          if ((null === le || void 0 === le ? void 0 : le.mob) === je) continue;
          le && this.drop(le);
          const [Me, ae, Re] = Qe.pos;
          this.farms.set(Qe.key, {
            pos: Qe.pos,
            feet: [Me + .5, ae + 1, Re + .5],
            mob: je,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Qe, je] of this.farms) ee.has(Qe) || (this.drop(je), this.farms.delete(Qe));
        this.checkedMs = -1 / 0
      }
      check(ee, Qe) {
        for (const je of this.farms.values()) {
          const [le, Me, ae] = je.pos, Re = rw(ee, je.pos);
          null !== Re && cj(Re) === de && aN(je.pos, Qe, "Air" === rw(ee, [le, Me + 1, ae])) ? (je.running = Re.endsWith("|Running"), je.front = Df(Re), null === je.model && (je.model = ee.createMobModel(je.mob, MN(je.mob)), null === je.model) || (je.model.setPose(je.feet, RN(je.front, je.spin)), je.shown || (je.model.setVisible(!0), je.shown = !0))) : (je.shown && null !== je.model && je.model.setVisible(!1), je.shown = !1)
        }
      }
      drop(ee) {
        var Qe;
        null === (Qe = ee.model) || void 0 === Qe || Qe.dispose(), ee.model = null, ee.shown = !1
      }
    }
    class rN {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ee) {
        var Qe;
        this.island = ee.baf2ColIsland, this.islandSite = (Qe = ee.baf2ColSite) && 8 === Qe.length ? {
          spawnXZ: [Qe[0], Qe[1]],
          coreXZ: [Qe[2], Qe[3]],
          minXZ: [Qe[4], Qe[5]],
          maxXZ: [Qe[6], Qe[7]]
        } : null, this.views = ee.baf2ColList.map((ee => ({
          entry: oQ(ee)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ee) {
        this.status = ee, this.emit()
      }
      onOpen(ee) {
        this.openHeld = ee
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
        return this.views.map((ee => ee.entry))
      }
      entryAtRoot(ee) {
        var Qe;
        return null === (Qe = this.views.find((Qe => {
          let {
            entry: je
          } = Qe;
          return je.focus[0] === ee[0] && je.focus[1] === ee[1] + 1 && je.focus[2] === ee[2]
        }))) || void 0 === Qe ? void 0 : Qe.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ee, Qe) {
        return wY(this.entries(), ee, Qe)
      }
      lookSource() {
        return {
          handles: ee => jl(ee) >= 0 || ll(ee),
          line: (ee, Qe) => this.lookLine(ee, Qe),
          version: () => this.beamsVersion
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ee of this.listeners) ee()
      }
    }
    const oN = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ee => ee / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ee => [ee, ee + 1, ee + 2, ee, ee + 2, ee + 3]))
    };

    function KN(ee, Qe, je, le, Me, ae, Re) {
      let ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Ye = Math.cos(ne),
        re = Math.sin(ne),
        oe = ee.positions.length / 3,
        {
          positions: Ke,
          indices: ie
        } = oN;
      for (let Ae = 0; Ae < Ke.length; Ae += 3) {
        const ne = Ke[Ae] * Me,
          oe = Ke[Ae + 2] * Re;
        ee.positions.push(Qe + ne * Ye + oe * re, je + Ke[Ae + 1] * ae, le - ne * re + oe * Ye)
      }
      for (const Ae of ie) ee.indices.push(oe + Ae)
    }

    function iN(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Qe < 1 ? {
        rgb: ee,
        alpha: Qe
      } : {
        rgb: ee,
        alpha: 1,
        opaque: !0
      }
    }
    class AN {
      constructor(ee, Qe) {
        this.style = ee, this.perSource = Qe, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ee) {
        this.sources = ee, 0 === ee.length && (this.budget = 0)
      }
      IK(ee, Qe, je) {
        const le = this.sources.length;
        if (0 !== le) {
          var Me, ae;
          this.budget = Math.min(this.budget + (Me = le, ae = this.perSource, Math.min(Me * ae, BY) * Qe), 2);
          for (let Qe = 0; Qe < le && this.budget >= 1; Qe++) {
            const Qe = this.sources[this.cursor % le];
            this.cursor = (this.cursor + 1) % le;
            if (!(Math.max(Math.abs(Qe.x - je[0]), Math.abs(Qe.y - je[1]), Math.abs(Qe.z - je[2])) > 32)) return this.puff(ee, Qe), void this.budget--
          }
        }
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.dispose(), this.particles = null, this.sources = []
      }
      puff(ee, Qe) {
        let {
          x: je,
          y: le,
          z: Me,
          h: ae,
          faces: Re
        } = Qe;
        const ne = function(ee, Qe, je, le, Me) {
            const [ae, Re, ne] = Me[Math.floor(Math.random() * Me.length)], Ye = .04, re = (ee, Qe, je) => ee > 0 ? Qe + je + Ye : ee < 0 ? Qe - Ye : Qe + .1, oe = (ee, Qe, je) => ee > 0 ? Qe + je + Ye : ee < 0 ? Qe - Ye : Qe + je - .1, Ke = [re(ae, ee, 1), re(Re, Qe, le), re(ne, je, 1)], ie = [oe(ae, ee, 1), oe(Re, Qe, le), oe(ne, je, 1)];
            return {
              pos: [(Ke[0] + ie[0]) / 2, (Ke[1] + ie[1]) / 2, (Ke[2] + ie[2]) / 2],
              half: [(ie[0] - Ke[0]) / 2, (ie[1] - Ke[1]) / 2, (ie[2] - Ke[2]) / 2],
              out: [ae, Re, ne]
            }
          }(je, le, Me, ae, Re),
          {
            style: Ye
          } = this,
          re = this.particles ??= ee.createParticles(Rf(Ye, Math.ceil(Ye.count * BY * Ye.life[1]) + 4), ne);
        re.moveTo(ne.pos, ne.half);
        const [oe, Ke, ie] = ne.out, Ae = Ye.spread;
        re.setDirections([oe - Ae, .6 + Ke, ie - Ae], [oe + Ae, 1 + Ke, ie + Ae]), re.emit(Ye.count)
      }
    }
    const wN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class fN {
      constructor() {
        this.green = new AN(LY.green, gY), this.pink = new AN(LY.pink, tY), this.colliders = [], this.lastMs = 0
      }
      setSources(ee) {
        this.colliders = ee;
        const Qe = [],
          je = [];
        for (const le of ee) {
          const [ee, Me, ae] = le.focus;
          Qe.push({
            x: ee,
            y: Me - 1,
            z: ae,
            h: 2,
            faces: wN
          });
          for (let Qe = 0; Qe < 4; Qe++) {
            if (!le.live[Qe]) continue;
            const [ee, Me, ae] = Rl(le.focus, Qe, Vj.LASER_D), [Re, , ne] = al[Qe], Ye = wN.filter((ee => ee[0] !== Re || ee[2] !== ne || 0 !== ee[1]));
            je.push({
              x: ee,
              y: Me,
              z: ae,
              h: 1,
              faces: Ye
            })
          }
        }
        this.green.setSources(Qe), this.pink.setSources(je)
      }
      onAfterRender(ee) {
        const Qe = performance.now(),
          je = 0 === this.lastMs ? 0 : Math.min(Qe - this.lastMs, 250) / 1e3;
        if (this.lastMs = Qe, 0 === this.colliders.length || !ee.particlesEnabled()) return;
        const le = ee.getCameraPosition();
        this.green.IK(ee, je, le), this.pink.IK(ee, je, le)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const NN = 1.04,
      PN = iN([1, 120 / 255, 220 / 255]),
      mN = iN([1, .25, .25], .35);
    class pN {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new fN
      }
      onAfterRender(ee) {
        this.store.version() !== this.builtVersion && this.rebuild(ee);
        const Qe = performance.now();
        for (const je of this.beams) {
          const le = 1 + .35 * Math.sin(Qe / 700 * Math.PI * 2 + je.phase);
          ee.setGameMesh(je.mesh, {
            scale: [je.alongX ? 1 : le, le, je.alongX ? le : 1]
          })
        }
        this.glow.onAfterRender(ee)
      }
      dispose(ee) {
        this.clear(ee), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ee) {
        this.clear(ee), this.builtVersion = this.store.version();
        const Qe = [];
        for (const {
            entry: je
          }
          of this.store.colliders()) je.on && je.live.some(Boolean) && (this.addBeams(ee, je), Qe.push(je)), je.blockers.length > 0 && this.addMarkers(ee, je);
        this.glow.setSources(Qe)
      }
      addBeams(ee, Qe) {
        const [je, le, Me] = Qe.focus, ae = FY - .25, Re = (.25 + FY) / 2;
        for (let ne = 0; ne < 4; ne++) {
          if (!Qe.live[ne]) continue;
          const [Ye, , re] = al[ne], oe = 0 !== Ye, Ke = {
            positions: [],
            indices: []
          };
          KN(Ke, 0, 0, 0, oe ? ae : .2, .2, oe ? .2 : ae);
          const ie = [je + .5 + Ye * Re, le + .5, Me + .5 + re * Re],
            Ae = ee.createGameMesh(Ke, PN, ie);
          this.meshes.push(Ae), this.beams.push({
            mesh: Ae,
            alongX: oe,
            phase: ne * Math.PI / 2
          })
        }
      }
      addMarkers(ee, Qe) {
        const je = Qe.blockers[0],
          le = {
            positions: [],
            indices: []
          };
        for (const [Me, ae, Re] of Qe.blockers) KN(le, Me - je[0] + .5, ae - je[1] + .5, Re - je[2] + .5, NN, NN, NN);
        this.meshes.push(ee.createGameMesh(le, mN, je))
      }
      clear(ee) {
        for (const Qe of this.meshes) ee.disposeGameMesh(Qe);
        this.meshes = [], this.beams = []
      }
    }
    const cN = [.56, .83, 1],
      vN = [1, .73, .08],
      SN = [1, .25, .25],
      hN = [.85, .85, .85],
      GN = [.3, .45, .6];

    function FN(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Re = Me / 2,
        ne = Me + ae;
      for (const Ye of [-Re, Re])
        for (const Me of [-Re, Re]) KN(ee, Qe, je + Ye, le + Me, ne, ae, ae), KN(ee, Qe + Ye, je, le + Me, ae, ne, ae), KN(ee, Qe + Ye, je + Me, le, ae, ae, ne)
    }

    function gN(ee) {
      return Qe => ee.isBlockInLoadedChunk(Qe[0], Qe[1], Qe[2]) && 0 === ee.getBlockId(Qe[0], Qe[1], Qe[2])
    }

    function tN(ee) {
      return ee.map((ee => {
        let {
          free: Qe,
          blocked: je,
          gaps: le,
          supports: Me
        } = ee;
        return `${Qe.join(";")}|${je.join(";")}|${le.join(";")}|${Me.join(";")}`
      })).join("/")
    }

    function BN(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const ae = Qe[0],
        Re = {
          positions: [],
          indices: []
        };
      for (const [ne, Ye, re] of Qe) FN(Re, ne - ae[0] + .5, Ye - ae[1] + .5, re - ae[2] + .5, le, Me);
      return ee.createGameMesh(Re, je, ae)
    }
    class zN {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Qe, je) {
        var le;
        const Me = null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name;
        if (Me !== Zj && Me !== uj) return void("" !== this.shownKey && this.show(ee, "", []));
        const ae = performance.now();
        if (ae - this.lastCheckMs >= 200 && (this.lastCheckMs = ae, Me === Zj ? this.check(ee, je) : this.preview(ee, je)), this.pulses.length > 0) {
          const Qe = 1 + .12 * Math.sin(ae / 1e3 * 1.25 * Math.PI * 2),
            je = [Qe, Qe, Qe];
          for (const le of this.pulses) ee.setGameMesh(le, {
            scale: je
          })
        }
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      check(ee, Qe) {
        const je = gN(ee),
          le = [];
        for (const {
            entry: ae
          }
          of this.store.colliders()) {
          ae.focus.every(((ee, je) => Math.abs(ee + .5 - Qe[je]) <= Vj.GHOST_REACH)) && le.push(GY(ae, je))
        }
        const Me = tN(le);
        Me !== this.shownKey && this.show(ee, Me, le)
      }
      preview(ee, Qe) {
        const je = ee.getTargetedBlock(),
          le = je ? [je.gN[0], je.gN[1], je.gN[2]] : null,
          Me = null !== le && le.every(((ee, je) => Math.abs(ee + .5 - Qe[je]) <= 8)),
          ae = this.store.site(),
          Re = Me && ae ? function(ee, Qe, je) {
            const le = Ml(ee);
            if (!le.every(Qe)) return null;
            const Me = rl(ee, je);
            return {
              column: le,
              spots: GY({
                focus: le[1],
                lasers: [!1, !1, !1, !1],
                open: Me,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Qe),
              fits: Me.filter(Boolean).length >= Vj.MIN_SPOTS
            }
          }(le, gN(ee), ae) : null,
          ne = Re ? [Re.spots] : [],
          Ye = Re ? `preview ${le.join(",")}|${Re.fits}|${tN(ne)}` : "";
        var re, oe;
        Ye !== this.shownKey && this.show(ee, Ye, ne, null !== (re = null === Re || void 0 === Re ? void 0 : Re.column) && void 0 !== re ? re : [], null === (oe = null === Re || void 0 === Re ? void 0 : Re.fits) || void 0 === oe || oe)
      }
      show(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Me = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ee), this.shownKey = Qe, le.length > 0 && this.meshes.push(BN(ee, le, iN(Me ? hN : SN)));
        for (const {
            free: ae,
            blocked: Re,
            gaps: ne,
            supports: Ye
          }
          of je) {
          for (const [Qe, je, le] of ae) {
            const Me = {
              positions: [],
              indices: []
            };
            FN(Me, 0, 0, 0);
            const ae = ee.createGameMesh(Me, iN(cN), [Qe + .5, je + .5, le + .5]);
            this.meshes.push(ae), this.pulses.push(ae)
          }
          Re.length > 0 && this.meshes.push(BN(ee, Re, iN(vN))), ne.length > 0 && this.meshes.push(BN(ee, ne, iN(SN), 1.06, .07)), Ye.length > 0 && this.meshes.push(BN(ee, Ye, iN(GN)))
        }
      }
      clear(ee) {
        for (const Qe of this.meshes) ee.disposeGameMesh(Qe);
        this.meshes = [], this.pulses = []
      }
    }
    class LN {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ee) {
        if (!ee.baf2TermOpen) return !1;
        ee.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Qe, je] of ee.baf2TermItems) je > 0 ? this.stored.set(Qe, je) : this.stored.delete(Qe);
        if (ee.baf2TermHeld && (this.held = new Map(ee.baf2TermHeld)), this.pending = this.pending.filter((Qe => Qe.seq > ee.baf2TermAcked)), this.silos = ee.baf2TermSilos, this.readOnly = ee.baf2TermReadOnly, this.pocket = !0 === ee.baf2TermPocket, ee.baf2TermReset) this.resort();
        else {
          const ee = new Set(this.order);
          for (const Qe of this.stored.keys()) ee.has(Qe) || this.order.push(Qe)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ee, Qe) => this.amount(Qe) - this.amount(ee) || ee.localeCompare(Qe))), this.changed()
      }
      take(ee, Qe) {
        const je = nQ(ee, this.amount(Qe));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Qe,
          amount: je,
          put: !1
        }), this.recents = [Qe, ...this.recents.filter((ee => ee !== Qe))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ee,
          baf2TerminalItem: Qe
        }
      }
      put(ee, Qe) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Qe,
          amount: nQ(ee, this.heldAmount(Qe)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ee,
          baf2TerminalItem: Qe
        }
      }
      putAll() {
        this.seq++;
        for (const ee of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ee,
          amount: this.heldAmount(ee),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ee) {
        var Qe;
        let je = null !== (Qe = this.stored.get(ee)) && void 0 !== Qe ? Qe : 0;
        for (const le of this.pending) le.item === ee && (je += le.put ? le.amount : -le.amount);
        return Math.max(0, je)
      }
      heldAmount(ee) {
        var Qe;
        let je = null !== (Qe = this.held.get(ee)) && void 0 !== Qe ? Qe : 0;
        for (const le of this.pending) le.put && le.item === ee && (je -= le.amount);
        return Math.max(0, je)
      }
      heldItems() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Qe => Qe === ee || this.heldAmount(Qe) > 0))
      }
      items() {
        return this.order.filter((ee => this.amount(ee) > 0))
      }
      recent() {
        return this.recents.filter((ee => this.amount(ee) > 0))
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
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      changed() {
        this.version++;
        for (const ee of this.listeners) ee()
      }
    }
    var TN = je(42307);
    const UN = {
      isBlock: ee => void 0 !== te.l[ee],
      harvestType: ee => {
        var Qe;
        return null === (Qe = te.l[ee]) || void 0 === Qe ? void 0 : Qe.harvestType
      },
      harvestLevel: ee => {
        var Qe;
        return null === (Qe = te.l[ee]) || void 0 === Qe ? void 0 : Qe.harvestLevel
      },
      dropsNothing: ee => {
        var Qe;
        return null === (null === (Qe = te.l[ee]) || void 0 === Qe ? void 0 : Qe.drops)
      },
      displayName: ee => {
        var Qe;
        return null === (Qe = FR.m[ee]) || void 0 === Qe ? void 0 : Qe.displayName
      },
      description: ee => {
        var Qe;
        return null === (Qe = FR.m[ee]) || void 0 === Qe ? void 0 : Qe.description
      },
      harvests: ee => {
        var Qe;
        return null === (Qe = FR.m[ee]) || void 0 === Qe ? void 0 : Qe.harvests
      },
      level: ee => {
        var Qe;
        return null === (Qe = FR.m[ee]) || void 0 === Qe ? void 0 : Qe.level
      }
    };

    function qN(ee, Qe, je) {
      return function(ee, Qe, je, le) {
        var Me, ae;
        const Re = Qe.split("|")[0],
          ne = ee.isBlock(Qe) ? Qe : ee.isBlock(Re) ? Re : null;
        if (null === ne || "rock" !== ee.harvestType(ne) || ee.dropsNothing(ne) && !Fl.has(Re)) return null;
        const Ye = je && "rock" === ee.harvests(je) ? null !== (Me = ee.level(je)) && void 0 !== Me ? Me : 0 : null,
          re = null !== (ae = null !== le && void 0 !== le ? le : ee.harvestLevel(ne)) && void 0 !== ae ? ae : 0;
        return (null !== Ye ? re <= Ye : 0 === ee.harvestLevel(ne)) ? null : Nl(ee, re)
      }(UN, ee, Qe, je)
    }

    function JN(ee, Qe) {
      return function(ee, Qe, je) {
        if (Qe === fl[0]) return [(0, be.me)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, be.K.whiteUiText)];
        const le = je.split("|")[0],
          Me = ee.isBlock(le) ? ee.displayName(le) : void 0,
          ae = "string" === typeof Me ? Me : Me && "translationKey" in Me ? `$t(${Me.translationKey})` : le;
        return [(0, be.me)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: ae
          }
        }, be.K.whiteUiText), (0, be.me)({
          translationKey: `item:${(0,be.Ne)(Qe)}`
        }, be.K.yellowUiText)]
      }(UN, ee, Qe)
    }
    const WN = "buildAFactory2Game:";
    const CN = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yN(ee) {
      return ee.endsWith(" Ore")
    }
    const IN = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      HN = [],
      sN = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: IN,
        plan: null,
        atomic: HN
      },
      bN = "buildAFactory2Game:",
      dN = new Set(["Splitter", "Sorting Gate"]),
      kN = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class ON {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ee, this.planAt = Qe, this.tierOf = je, this.ER = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = sN, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ee, Qe, je) {
        var le, Me, ae;
        let Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const ne = null !== (le = null === (Me = ee.wae(Qe)) || void 0 === Me ? void 0 : Me.name) && void 0 !== le ? le : null,
          Ye = ee.isPlayerCrouching(Qe),
          re = 0 === je ? null : this.resolve(ee, je),
          oe = null !== re && null !== Re && dN.has(re.rootName) && function(ee, Qe) {
            return kN.some((je => {
              let [le, Me] = je;
              const ae = ee.getBlockId(Qe[0] + le, Qe[1], Qe[2] + Me);
              return 0 !== ae && "Express Belt" === ee.getMetaInfo(ae).rootName
            }))
          }(ee, Re),
          Ke = this.updatePlan(0 === je ? null : Re),
          ie = this.tierOf(),
          Ae = null === Re ? null : (0, TN.f)(je),
          we = null !== Ae && null !== Re && (0, TN.j)(function(ee) {
            return (Qe, je, le) => ee.getBlockId(Qe, je, le)
          }(ee), Re[0], Re[1], Re[2], Ae),
          fe = this.readAfloat(ee, je, Re);
        if (je === this.ER && we === this.missesMaker && fe === this.afloat && ne === this.held && Ye === this.crouching && oe === this.express && ie === this.tier && !Ke && (!this.targetsLive || !this.liveMoved(Re))) return;
        this.ER = je, this.missesMaker = we, this.afloat = fe, this.held = ne, this.crouching = Ye, this.express = oe;
        const Ne = oe && re ? function(ee) {
          if (null === ee.info) return null;
          return ee.express ??= {
            ...ee.info,
            detail: `${bN}lookKeepsUpExpress`,
            detailItem: null
          }, ee.express
        }(re) : null !== re && we && null !== Ae ? this.besideMaker(re, je, Ae) : null !== re && fe ? this.hanging(re) : null !== (ae = null === re || void 0 === re ? void 0 : re.info) && void 0 !== ae ? ae : null;
        this.tier = ie;
        const Pe = re && Ne ? function(ee, Qe) {
          var je, le;
          const Me = te.l[ee];
          if (!ee.endsWith(" Ore") || "rock" !== (null === Me || void 0 === Me ? void 0 : Me.harvestType) || 0 === Me.harvestLevel) return null;
          const ae = null !== (je = Me.harvestLevel) && void 0 !== je ? je : 0,
            Re = Qe ? FR.m[Qe] : void 0;
          if ("rock" === (null === Re || void 0 === Re ? void 0 : Re.harvests) && (null !== (le = Re.level) && void 0 !== le ? le : 0) >= ae) return null;
          const ne = (Ye = ae, Nl(UN, Ye));
          var Ye;
          if (null === ne) return null;
          const re = (0, IM.d)(ne),
            oe = /^[AEIOU]/.test(ne) ? "An" : "";
          if ("rock" === (null === Re || void 0 === Re ? void 0 : Re.harvests) && Qe) return {
            key: `${bN}lookToolTooWeak${oe}`,
            held: (0, IM.d)(Qe),
            needed: re
          };
          return {
            key: ne === fl[0] ? `${bN}lookNeedAnyPickaxe` : `${bN}lookNeedPickaxe${oe}`,
            held: null,
            needed: re
          }
        }(re.rootName, ne) : null;
        this.targetsLive = !0 === (null === re || void 0 === re ? void 0 : re.live) && null !== Re;
        let me = null;
        this.targetsLive && re && Re && this.live && (this.livePos[0] = Re[0], this.livePos[1] = Re[1], this.livePos[2] = Re[2], this.liveVersion = this.live.version(), me = this.live.line(re.rootName, Re));
        const pe = null === Ne ? IN : function(ee, Qe, je) {
            const le = function(ee, Qe, je) {
              const le = Sj(ee);
              if (null === le) return null;
              const Me = `${WN}lookPortMode_${le}`,
                ae = Bl(Qe);
              if (ae && je) return {
                mode: null,
                detail: Me,
                next: `${WN}lookWrenchPickUp`,
                nextState: null
              };
              const Re = hj(ee),
                ne = null === Re ? null : Sj(Re);
              return null === ne ? {
                mode: null,
                detail: Me,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Me,
                next: ae ? `${WN}lookWrenchNext` : `${WN}lookPortWrench`,
                nextState: `${WN}lookPortState_${ne}`
              }
            }(ee, Qe, je);
            if (null !== le) return le;
            const Me = dl(ee, Qe, je);
            return null === Me.mode && null === Me.next ? IN : Me
          }(ee.blockIdToBlockName(je), ne, Ye),
          ce = this.plan,
          ve = re && Ne ? this.rowsOf(re.rootName, ie) : HN,
          Se = this.snapshot;
        if (!(null === Ne ? !Se.visible : Se.visible && Ne === Se.info && (he = Pe, Ge = Se.tool, he === Ge || null !== he && null !== Ge && he.key === Ge.key && he.held === Ge.held && he.needed === Ge.needed) && function(ee, Qe) {
            return ee === Qe || null !== ee && null !== Qe && ee.key === Qe.key && JSON.stringify([ee.params, ee.keys]) === JSON.stringify([Qe.params, Qe.keys])
          }(me, Se.live) && function(ee, Qe) {
            return ee.mode === Qe.mode && ee.detail === Qe.detail && ee.next === Qe.next && ee.nextState === Qe.nextState
          }(pe, Se.wrench) && vw(ce, Se.plan) && ve === Se.atomic)) {
          var he, Ge;
          this.snapshot = null === Ne ? {
            ...Se,
            visible: !1
          } : {
            info: Ne,
            visible: !0,
            tool: Pe,
            live: me,
            wrench: pe,
            plan: ce,
            atomic: ve
          };
          for (const ee of this.listeners) ee()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = sN, this.ER = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ee, Qe, je) {
        if (null === je || 0 === Qe || !ne() || !yN(this.resolve(ee, Qe).rootName)) return !1;
        const le = `${je[0]},${je[1]},${je[2]},${Qe}`,
          Me = performance.now();
        return le === this.afloatKey && Me - this.afloatAt < XN ? this.afloat : (this.afloatKey = le, this.afloatAt = Me, function(ee, Qe) {
          for (const [je, le, Me] of CN) {
            const ae = Qe(ee[0] + je, ee[1] + le, ee[2] + Me);
            if (void 0 === ae || null !== ae && !yN(ae)) return !1
          }
          return !0
        }(je, ((Qe, je, le) => function(ee, Qe, je, le) {
          if (!ee.isBlockInLoadedChunk(Qe, je, le)) return;
          const Me = ee.getBlockId(Qe, je, le);
          return 0 === Me ? null : ee.getMetaInfo(Me).rootName
        }(ee, Qe, je, le))))
      }
      liveMoved(ee) {
        var Qe;
        const {
          livePos: je
        } = this;
        return null === ee || ee[0] !== je[0] || ee[1] !== je[1] || ee[2] !== je[2] || (null === (Qe = this.live) || void 0 === Qe ? void 0 : Qe.version()) !== this.liveVersion
      }
      updatePlan(ee) {
        const Qe = null === ee ? "" : ee.join(","),
          je = performance.now();
        if (Qe === this.planPos && je - this.planMs < 250) return !1;
        this.planPos = Qe, this.planMs = je;
        const le = null === ee ? null : this.planAt([ee[0], ee[1], ee[2]]),
          Me = !vw(le, this.plan);
        return this.plan = le, Me
      }
      besideMaker(ee, Qe, je) {
        let {
          info: le
        } = ee;
        if (null === le) return null;
        let Me = this.besideMakerById.get(Qe);
        if (void 0 === Me) {
          const ee = "cryo" === je ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Me = {
            ...le,
            detail: `${bN}${ee}`,
            detailItem: null
          }, this.besideMakerById.set(Qe, Me)
        }
        return Me
      }
      hanging(ee) {
        let {
          info: Qe,
          rootName: je
        } = ee;
        if (null === Qe) return null;
        let le = this.afloatByRoot.get(je);
        return void 0 === le && (le = {
          ...Qe,
          detail: `${bN}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(je, le)), le
      }
      rowsOf(ee, Qe) {
        if (null === Qe) return HN;
        const je = `${ee}|${Qe}`;
        let le = this.rowsByKey.get(je);
        if (void 0 === le) {
          const Me = function(ee, Qe) {
            var je;
            if (!(ee in hQ)) return [];
            const le = null !== (je = GQ[ee]) && void 0 !== je ? je : [],
              Me = new Map;
            for (const Re of va(ee, Qe))
              if ((le.includes(Re) || ca(Re.output) && ma(Re.output) > lQ(ee)) && ma(Re.output) <= Qe) {
                var ae;
                const ee = null !== (ae = Me.get(Re.output)) && void 0 !== ae ? ae : [];
                ee.push(Re.input), Me.set(Re.output, ee)
              } return ha([...Me], (ee => {
              let [Qe] = ee;
              return -ma(Qe)
            })).map((ee => {
              let [Qe, je] = ee;
              return {
                output: Qe,
                inputs: je
              }
            }))
          }(ee, Qe);
          le = Me.length > 0 ? Me : HN, this.rowsByKey.set(je, le)
        }
        return le
      }
      resolve(ee, Qe) {
        const {
          rootId: je,
          rootName: le
        } = ee.getMetaInfo(Qe), Me = (0, Mj.k)(le) ? Qe : je;
        let ae = this.byRootId.get(Me);
        const Re = ne();
        if (void 0 === ae || ae.nuclear !== Re) {
          var Ye;
          const je = function(ee) {
            return hl(UN, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee)
          }(le, ee.blockIdToBlockName(Qe));
          ae = {
            info: je,
            rootName: le,
            live: null !== je && !0 === (null === (Ye = this.live) || void 0 === Ye ? void 0 : Ye.handles(le)),
            nuclear: Re
          }, this.byRootId.set(Me, ae)
        }
        return ae
      }
    }
    const XN = 500;
    const xN = (0, le.memo)((function(ee) {
        var Qe, je;
        let {
          store: Me
        } = ee;
        const {
          t: ae
        } = (0, KM.F)(), [Re, ne] = (0, le.useState)((() => Me.get()));
        (0, le.useEffect)((() => (ne(Me.get()), Me.subscribe((() => {
          ne(Me.get())
        })))), [Me]);
        const {
          openInGameMenuName: Ye,
          openEverythingMenuName: re,
          isTouchScreen: oe
        } = (0, MM.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Ke,
          tool: ie,
          live: Ae,
          wrench: we,
          atomic: fe
        } = Re, Ne = Re.visible && null === Ye && null === re;
        if (null === Ke) return null;
        const Pe = null !== we.detail ? ae(we.detail) : null !== (Qe = Re.plan) && void 0 !== Qe && Qe.ctrl ? ae("buildAFactory2Game:lookPlanCtrl") : null !== Ke.detail ? ae(Ke.detail, null === Ke.detailItem ? void 0 : {
          item: ae(Ke.detailItem)
        }) : null;
        return (0, aa.jsxs)("div", {
          className: nM()("Baf2LookTarget", {
            Visible: Ne
          }),
          "aria-hidden": !Ne,
          children: [(0, aa.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: ae(Ke.name)
          }), null !== Re.plan && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ae(Re.plan.key, {
              kind: ae(Re.plan.kindKey),
              w: String(Re.plan.w),
              h: String(Re.plan.h),
              d: String(Re.plan.d),
              count: String(Re.plan.count)
            })
          }), void 0 !== (null === (je = Re.plan) || void 0 === je ? void 0 : je.why) && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ae(Re.plan.why)
          }), null !== we.mode && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ae(we.mode)
          }), null !== ie ? (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ae(ie.key, {
              item: ae(ie.needed),
              held: null === ie.held ? "" : ae(ie.held)
            })
          }) : null !== Ae ? (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ae(Ae.key, TY(ae, Ae))
          }) : null !== Pe && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Pe
          }), fe.length > 0 && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ae("buildAFactory2Game:lookAtomicRecipes", {
              list: fe.map((ee => {
                let {
                  output: Qe,
                  inputs: je
                } = ee;
                const le = je.length > 1 ? ` ${ae("buildAFactory2Game:recipeMore",{count:String(je.length-1)})}` : "";
                return `${ae((0,IM.d)(je[0]))}${le} \u2192 ${ae((0,IM.d)(Qe))}`
              })).join(", ")
            })
          }), null !== we.next && (0, aa.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ae(we.next, {
              state: null === we.nextState ? "" : ae(we.nextState),
              use: ae(oe ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      EN = [],
      VN = [
        [0, -1, 0]
      ];

    function uN(ee) {
      const Qe = [ee];
      for (let je = 1; je <= 4; je++) je > 1 && Qe.push(`${ee}|meta|rot${je}`), Qe.push(`${ee}|meta|rot${je}|Running`);
      return Qe
    }

    function ZN(ee, Qe) {
      return [Math.floor(ee[0] / Qe), Math.floor(ee[1] / Qe), Math.floor(ee[2] / Qe)]
    }

    function DN(ee, Qe, je) {
      return `${ee},${Qe},${je}`
    }

    function eP(ee) {
      const Qe = ee.split("|")[0];
      if (!DQ(Qe)) return EN;
      const je = hQ[Qe];
      if (kQ(je)) return VN;
      const le = Df(ee);
      return OQ(je) ? [
        [-le[0], -le[1], -le[2]]
      ] : YM(je) ? function(ee, Qe) {
        const je = ee[0] - 2 * Qe[0],
          le = ee[2] - 2 * Qe[2],
          Me = [];
        for (let ae = -1; ae <= 1; ae++)
          for (let Qe = -1; Qe <= 1; Qe++) Me.push([je + ae, ee[1], le + Qe]);
        return Me
      }([0, 0, 0], le) : EN
    }
    const QP = [.5, .5, .5],
      jP = [.2, .8, .3],
      lP = [.45, 1, .5];
    class MP {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ee) {
        this.indexed = !0;
        for (const Qe of PQ)
          for (const je of uN(Qe)) {
            const Qe = ee.blockNameToBlockId(je, !0),
              le = eP(je);
            null !== Qe && le.length > 0 && (this.offsetsList.push(le), this.offsetsIndexById[Qe] = this.offsetsList.length)
          }
      }
      onAfterRender(ee, Qe) {
        this.indexed || this.index(ee);
        const je = performance.now();
        if (je - this.lastCheckMs < 100) return;
        this.lastCheckMs = je, this.checks++;
        const le = kA.h.tK,
          [Me, ae, Re] = ZN(Qe, le);
        let ne = !1;
        const Ye = [];
        let re = 0;
        for (let oe = Me - 2; oe <= Me + 2; oe++)
          for (let Qe = ae - 1; Qe <= ae + 1; Qe++)
            for (let Me = Re - 2; Me <= Re + 2; Me++) {
              const ae = re++,
                Re = DN(oe, Qe, Me),
                Ke = ee.getChunkVersion(oe, Qe, Me);
              let ie = this.chunks.get(Re);
              null !== Ke ? (ie || (ie = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Re, ie)), ie.seenAt = this.checks, ie.checkedVersion !== Ke && (ie.checkedVersion = Ke, ne = !0), ie.scannedVersion !== Ke && je - ie.scannedAt >= 500 && Ye.push({
                slot: ae,
                entry: ie,
                origin: [oe * le, Qe * le, Me * le]
              })) : (ne ||= void 0 !== ie, this.chunks.delete(Re))
            }
        this.scanDue(ee, Ye) && (ne = !0);
        for (const [oe, Ke] of this.chunks) Ke.seenAt !== this.checks && (ne ||= Ke.machines.length > 0, this.chunks.delete(oe));
        for (const oe of this.chunks.values())
          for (const [Qe, je, le] of oe.cellChunks)(Math.abs(Qe - Me) > 2 || Math.abs(je - ae) > 1 || Math.abs(le - Re) > 2) && this.watchCellChunk(ee, Qe, je, le) && (ne = !0);
        for (const [oe, Ke] of this.cellChunks) Ke.seenAt !== this.checks && this.cellChunks.delete(oe);
        ne && this.refresh(ee)
      }
      dispose(ee) {
        this.clearMeshes(ee), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ee, Qe) {
        const je = Math.max(Qe.findIndex((ee => {
          let {
            slot: Qe
          } = ee;
          return Qe >= this.scanFrom
        })), 0);
        let le = 96;
        for (let Me = 0; Me < Qe.length; Me++) {
          const {
            slot: ae,
            entry: Re,
            origin: ne
          } = Qe[(je + Me) % Qe.length];
          if (le -= this.scan(ee, Re, ne), le <= 0) {
            this.scanFrom = ae + 1;
            break
          }
        }
        return Qe.length > 0
      }
      scan(ee, Qe, je) {
        let [le, Me, ae] = je;
        const Re = kA.h.tK,
          ne = this.hits;
        ne.length = 0;
        const Ye = ee.scanBlocks(le, Me, ae, le + Re, Me + Re, ae + Re, this.offsetsIndexById, ne),
          re = [];
        for (let oe = 0; oe < ne.length; oe += 4) re.push({
          pos: [ne[oe], ne[oe + 1], ne[oe + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[ne[oe + 3]] - 1]
        });
        return Qe.machines = re, Qe.cellChunks = function(ee, Qe) {
          const je = new Set,
            le = [];
          for (const {
              pos: Me,
              offsets: ae
            }
            of ee)
            for (const [ee, Re, ne] of ae) {
              const ae = ZN([Me[0] + ee, Me[1] + Re, Me[2] + ne], Qe),
                Ye = DN(...ae);
              je.has(Ye) || (je.add(Ye), le.push(ae))
            }
          return le
        }(re, Re), Qe.scannedVersion = Qe.checkedVersion, Qe.scannedAt = performance.now(), Math.max(Ye, 1)
      }
      watchCellChunk(ee, Qe, je, le) {
        const Me = DN(Qe, je, le),
          ae = ee.getChunkVersion(Qe, je, le),
          Re = this.cellChunks.get(Me);
        return null === ae ? this.cellChunks.delete(Me) : (null === Re || void 0 === Re ? void 0 : Re.version) === ae ? (Re.seenAt = this.checks, !1) : (this.cellChunks.set(Me, {
          version: ae,
          seenAt: this.checks
        }), !0)
      }
      refresh(ee) {
        const Qe = function(ee, Qe) {
            const je = new Set,
              le = [];
            for (const {
                pos: Me,
                offsets: ae
              }
              of ee)
              for (const [ee, Re, ne] of ae) {
                const ae = Me[0] + ee,
                  Ye = Me[1] + Re,
                  re = Me[2] + ne,
                  oe = `${ae},${Ye},${re}`;
                je.has(oe) || (je.add(oe), Qe(ae, Ye, re) && le.push([ae, Ye, re]))
              }
            return le
          }([...this.chunks.values()].flatMap((ee => ee.machines)), ((Qe, je, le) => ee.isBlockInLoadedChunk(Qe, je, le) && 0 === ee.getBlockId(Qe, je, le))),
          je = Qe.join(";");
        je !== this.shownKey && (this.shownKey = je, this.clearMeshes(ee), Qe.length > 0 && (this.meshes = [this.build(ee, Qe, !1), this.build(ee, Qe, !0)]))
      }
      build(ee, Qe, je) {
        const le = Qe[0],
          Me = [],
          ae = [];
        for (const [Re, ne, Ye] of Qe)(0, OA.d)(Me, ae, [Re - le[0] + .5, ne - le[1] + .5, Ye - le[2] + .5], QP, je);
        return ee.createGameMesh({
          positions: Me,
          indices: ae
        }, {
          rgb: je ? lP : jP,
          alpha: .4
        }, le)
      }
      clearMeshes(ee) {
        for (const Qe of this.meshes) ee.disposeGameMesh(Qe);
        this.meshes = []
      }
    }
    const aP = 1 / .6,
      RP = 200,
      nP = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      YP = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      rP = 2 * Math.PI / 3;
    class oP {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nP;
        this.style = ee, this.particles = null, this.points = new Float32Array(800), this.budget = RP, this.lastMs = 0
      }
      static blade() {
        return new oP(YP)
      }
      uN(ee, Qe) {
        const je = Math.min(Qe.arcStruck, Qe.arcPoints.length);
        this.draw(ee, [Qe.arcFrom, ...Qe.arcPoints], Qe.arcPoints.slice(0, je))
      }
      onBlade(ee, Qe) {
        const [je, le, Me] = Qe.bladeCentre, [ae, Re] = Qe.bladeFacing, ne = je - 1.5 * ae, Ye = Me - 1.5 * Re, re = Math.atan2(Re, ae), oe = [];
        for (let Ke = 0; Ke <= 8; Ke++) {
          const ee = re - rP / 2 + rP * Ke / 8;
          oe.push([ne + 2.5 * Math.cos(ee), le, Ye + 2.5 * Math.sin(ee)])
        }
        this.draw(ee, oe, Qe.bladeStruck)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
      draw(ee, Qe, je) {
        if (!ee.particlesEnabled() || Qe.length < 2) return;
        const le = performance.now();
        this.budget = Math.min(RP, this.budget + (le - this.lastMs) / 1e3 * RP), this.lastMs = le;
        const Me = [];
        let ae = 0,
          Re = Qe[0];
        for (const Pe of Qe.slice(1)) {
          const ee = Math.min(48, Math.round(Math.hypot(Pe[0] - Re[0], Pe[1] - Re[1], Pe[2] - Re[2]) * this.style.perBlock));
          Me.push([Re, Pe, ee]), ae += ee, Re = Pe
        }
        const ne = je.length;
        ae += 10 * ne;
        const Ye = ae > this.budget ? this.budget / ae : 1;
        if (0 === ae || Ye * ae < 1) return;
        const re = Qe[0],
          [oe, Ke, ie] = re,
          Ae = this.points;
        let we = 0;
        const fe = (ee, Qe, je, le) => {
          const Me = 4 * we;
          Ae[Me] = ee - oe, Ae[Me + 1] = Qe - Ke, Ae[Me + 2] = je - ie, Ae[Me + 3] = le, we++
        };
        Me.forEach(((ee, Qe) => {
          let [je, le, Me] = ee;
          const ae = Math.min(Math.floor(Me * Ye), RP - we),
            Re = Math.hypot(le[0] - je[0], le[1] - je[1], le[2] - je[2]),
            ne = 0 === Qe && Re > 0 ? Math.min(.5, .1 * Re) / Re : 0;
          for (let Ye = 0; Ye < ae; Ye++) {
            const ee = ne + (Ye + .5) / ae * (1 - ne);
            fe(je[0] + (le[0] - je[0]) * ee, je[1] + (le[1] - je[1]) * ee, je[2] + (le[2] - je[2]) * ee, .15)
          }
        }));
        const Ne = Math.floor(10 * Ye);
        for (let Pe = 0; Pe < ne; Pe++) {
          const [ee, Qe, le] = je[Pe];
          for (let je = 0; je < Ne && we < RP; je++) fe(ee, Qe, le, 2.5)
        }
        this.budget -= we, this.particles ??= ee.createParticles(function(ee) {
          const [Qe, je] = ee.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ee.life[0] / aP,
            maxLifeTime: ee.life[1] / aP,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Qe[0], Qe[1], Qe[2], 1],
              maxColor: [je[0], je[1], je[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Qe[0], Qe[1], Qe[2], 0],
              maxColor: [je[0], je[1], je[2], 0]
            }],
            blendMode: Kn.e.Add
          }
        }(this.style), {
          pos: re
        }), this.particles.emitPoints(re, Ae, we)
      }
    }
    const KP = new Set(["Sky Spring"]);

    function iP(ee, Qe, je) {
      const le = ee.split("|")[0];
      return "Air" !== Qe || je || ! function(ee) {
        const Qe = ee.split("|")[0];
        return void 0 !== VQ[Qe] || KP.has(Qe)
      }(le) ? null : ee
    }
    class AP {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ee) {
        const Qe = ee - this.lastTapAt >= 300;
        return this.lastTapAt = ee, Qe
      }
    }
    class wP {
      constructor() {
        this.presses = new AP, this.predicted = null
      }
      tap(ee, Qe) {
        const je = this.presses.isNewPress(Qe);
        return je && (this.predicted = {
          station: ee,
          at: Qe
        }), je
      }
      consumeServerOpen(ee, Qe) {
        const je = this.predicted;
        return !(null === je || je.station !== ee || Qe - je.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class fP {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ee, Qe) {
        return ee && (this.thrustAt = Qe), Qe - this.thrustAt < 200
      }
    }
    const NP = [.1, .05, .1],
      PP = {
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
        blendMode: Kn.e.OneOne
      };
    class mP {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new fP, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      uN(ee, Qe) {
        for (const [je, le] of Qe.baf2JetFlames) ee.isLocalPlayer(je) || (le ? this.lit.add(je) : this.lit.delete(je))
      }
      onAfterRender(ee, Qe) {
        const je = performance.now(),
          le = this.hold.lit(this.selfThrusting(ee, Qe), je);
        for (const [Me, ae] of this.flames)(Me === Qe ? le : this.lit.has(Me)) || this.setEmitting(ae, !1), Me === Qe || ee.getPositionView(Me) ? !ae.emitting && je - ae.offAt >= 1300 && (ae.particles.stop(), this.flames.delete(Me)) : (ae.particles.dispose(), this.flames.delete(Me), this.lit.delete(Me));
        le && this.draw(ee, Qe, Qe);
        for (const Me of this.lit) this.draw(ee, Qe, Me)
      }
      dispose() {
        for (const ee of this.flames.values()) ee.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ee, Qe) {
        var je;
        const le = ee.getLocalPlayerMovement();
        return !!le && (null !== (Me = {
          option: null !== (je = ee.getClientOption(Qe, "jumpHoldThrust")) && void 0 !== je ? je : null,
          jumping: le.jumpHeld,
          onGround: le.onGround,
          alive: ee.isAlive(Qe)
        }).option && Me.option.maxUpSpeed >= 0 && Me.jumping && !Me.onGround && Me.alive);
        var Me
      }
      draw(ee, Qe, je) {
        var le, Me;
        const ae = this.pos;
        if (!ee.readDrawnPosition(je, ae)) return;
        const Re = ee.readDrawnPosition(Qe, this.camera) ? this.camera : ae;
        if (!((ae[0] - Re[0]) ** 2 + (ae[1] - Re[1]) ** 2 + (ae[2] - Re[2]) ** 2 < 1600) || !ee.particlesEnabled()) {
          const ee = this.flames.get(je);
          return void(ee && this.setEmitting(ee, !1))
        }
        const ne = null !== (le = this.flames.get(je)) && void 0 !== le ? le : this.create(ee, je, ae),
          Ye = null !== (Me = ee.getDrawnHeading(je)) && void 0 !== Me ? Me : 0,
          re = this.at;
        re[0] = ae[0] - .35 * Math.sin(Ye), re[1] = ae[1] + 1.05, re[2] = ae[2] - .35 * Math.cos(Ye), ne.particles.moveTo(re), this.setEmitting(ne, !0)
      }
      setEmitting(ee, Qe) {
        ee.emitting !== Qe && (ee.emitting = Qe, Qe || (ee.offAt = performance.now()), ee.particles.setEmitRate(Qe ? 60 : 0))
      }
      create(ee, Qe, je) {
        const le = {
          particles: ee.createParticles(PP, {
            pos: je,
            half: NP
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Qe, le), le
      }
    }

    function pP(ee) {
      return "Reactor Frame" === Xj("reactor", ee)
    }

    function cP(ee) {
      return tj("reactor", ee) && !pP(ee) && (ee.startsWith("Reactor Glass") || ee.startsWith("Reactor Port"))
    }
    const vP = "baf2Goal";
    class SP {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [PM.i.subscribe("setDirectionArrow", (ee => {
          let {
            id: Qe,
            position: je
          } = ee;
          Qe === vP && (this.goal = je, this.checkedAt = -1 / 0)
        })), PM.i.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Qe
          } = ee;
          null !== Qe && Qe !== vP || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ee of this.subs) PM.i.unsubscribe(ee)
      }
      sideOf(ee, Qe, je, le) {
        const Me = this.goal;
        if (!Me) return 0;
        je - this.checkedAt > 1e3 && (this.checkedAt = je, this.open = function(ee, Qe) {
          const [je, le, Me] = ee.map(Math.floor);
          if (!cP(Qe(je, le, Me))) return null;
          for (const [ae, Re] of [
              [1, 0],
              [0, 1]
            ]) {
            const ee = Qe(je + ae, le, Me + Re),
              ne = Qe(je - ae, le, Me - Re);
            if (pP(ne) && cP(ee)) return [ae, 0, Re];
            if (pP(ee) && cP(ne)) return [0 - ae, 0, 0 - Re]
          }
          return null
        }(Me, ((Qe, je, le) => ee.blockIdToBlockName(ee.getBlockId(Qe, je, le)))));
        const ae = this.open;
        if (!ae) return 0;
        const Re = le(Me);
        if (Math.abs(Re.x - Qe.x) > .05 || Math.abs(Re.y - Qe.y) > .05) return 0;
        const ne = le([Me[0] + ae[0], Me[1], Me[2] + ae[2]]).x - Re.x;
        return Math.abs(ne) < .3 ? 0 : ne > 0 ? 1 : -1
      }
    }
    class hP {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new SP, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.sw = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.kS = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ee => {
          for (const Qe of ee) Qe.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Qe.target, Qe.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.sw || this.clear()
        }, window.addEventListener("resize", this.kS)
      }
      onAfterRender(ee, Qe) {
        var je;
        this.api = ee, this.project = null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.projectWorldPosToScreenPos) && void 0 !== je ? je : null, this.queued || this.sw || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.sw = !0;
        for (const ee of this.moved.keys()) ee.style.transform = "";
        this.moved.clear();
        for (const ee of this.sideLabels.keys()) ee.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.kS)
      }
      clear() {
        for (const ae of this.moved.keys()) ae.isConnected || this.moved.delete(ae);
        for (const ae of this.sideLabels.keys()) ae.isConnected || this.sideLabels.delete(ae);
        if (0 === this.arrows.length) return;
        const ee = performance.now(),
          Qe = ee - this.refreshedAt > 1e3;
        Qe && (this.refreshedAt = ee, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const je = this.trackerBox(),
          le = this.barsBox(),
          Me = this.toastBox(Qe);
        (je || le || Me) && Qe && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let ae = 0; ae < this.arrows.length; ae++) {
          const Qe = this.arrows[ae];
          this.labelOffsets.set(Qe, this.runLabelAside(Qe, ee));
          const Re = (je ? this.shiftLeftOf(Qe, je) : 0) || this.shiftOnScreen(Qe),
            ne = Math.min(le ? this.liftAbove(Qe, le, Re) : 0, Me ? this.liftAbove(Qe, Me, Re) : 0),
            Ye = this.moved.get(Qe);
          if (0 !== Re || 0 !== ne) {
            const ee = 0 === ne ? `translateX(${Re}px)` : `translate(${Re}px, ${ne}px)`;
            Ye !== ee && (Qe.style.transform = ee, this.moved.set(Qe, ee))
          } else void 0 !== Ye && (Qe.style.transform = "", this.moved.delete(Qe))
        }
      }
      trackerBox() {
        var ee, Qe;
        const je = null !== (ee = this.tracker) && void 0 !== ee && ee.isConnected ? this.tracker : null !== (Qe = this.trackers[0]) && void 0 !== Qe ? Qe : null;
        if (je !== this.tracker && this.watch(je), this.boxStale && je) {
          var le, Me, ae;
          this.boxStale = !1;
          const ee = je.closest(".NoRoom") ? null : je.getBoundingClientRect(),
            Qe = ee && ee.width > 0 ? null === (le = this.hud) || void 0 === le ? void 0 : le.getBoundingClientRect() : void 0,
            Re = ee && Qe ? Math.max(ee.top, Qe.top) : null !== (Me = null === ee || void 0 === ee ? void 0 : ee.top) && void 0 !== Me ? Me : 0,
            ne = ee && Qe ? Math.min(ee.bottom, Qe.bottom) : null !== (ae = null === ee || void 0 === ee ? void 0 : ee.bottom) && void 0 !== ae ? ae : 0;
          this.box = ee && ee.width > 0 && ne > Re ? {
            left: ee.left,
            top: Re,
            right: ee.right,
            bottom: ne
          } : null
        }
        return je ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ee;
          this.barsStale = !1;
          const Qe = null === (ee = this.statBars[0]) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
          this.bars = Qe && Qe.width > 0 && Qe.height > 0 ? {
            left: Qe.left,
            top: Qe.top,
            right: Qe.right,
            bottom: Qe.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ee) {
        var Qe;
        const je = null !== (Qe = this.toasts[0]) && void 0 !== Qe ? Qe : null;
        if (je !== this.toastEl || ee && je) {
          this.toastEl = je;
          const ee = null === je || void 0 === je ? void 0 : je.getBoundingClientRect();
          this.toast = ee && ee.width > 0 && ee.height > 0 ? {
            left: ee.left,
            top: ee.top,
            right: ee.right,
            bottom: ee.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ee, Qe, je) {
        var le;
        const Me = this.anchorOf(ee);
        if (!Me) return 0;
        const ae = Me.x + je + (null !== (le = this.labelOffsets.get(ee)) && void 0 !== le ? le : 0),
          {
            halfWidth: Re,
            labelled: ne
          } = this.extentOf(ee),
          Ye = Me.y + this.em * (ne ? 6.2 : 3);
        return Ye < Qe.top - 6 || ae + Re < Qe.left - 6 || ae - Re > Qe.right + 6 ? 0 : Qe.top - 6 - Ye
      }
      watch(ee) {
        var Qe, je;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Qe = this.hud) || void 0 === Qe || Qe.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ee, this.hud = null !== (je = null === ee || void 0 === ee ? void 0 : ee.closest(".Baf2QuestHud")) && void 0 !== je ? je : null, this.box = null, this.boxStale = !0, ee && this.sizes.observe(ee), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ee, Qe) {
        var je;
        const le = this.anchorOf(ee);
        if (!le) return 0;
        const {
          y: Me
        } = le, ae = le.x + (null !== (je = this.labelOffsets.get(ee)) && void 0 !== je ? je : 0), Re = this.em, {
          halfWidth: ne,
          labelled: Ye
        } = this.extentOf(ee), re = Me - Re, oe = ae + ne;
        return Me + Re * (Ye ? 6.2 : 3) < Qe.top || re > Qe.bottom || oe < Qe.left - 6 || ae - ne > Qe.right ? 0 : Math.max(Qe.left - 6 - oe, 6 - (ae - ne))
      }
      shiftOnScreen(ee) {
        var Qe;
        const je = this.anchorOf(ee);
        if (!je) return 0;
        const {
          halfWidth: le
        } = this.extentOf(ee), Me = je.x + (null !== (Qe = this.labelOffsets.get(ee)) && void 0 !== Qe ? Qe : 0), ae = Me + le - (this.innerWidth - 6);
        return ae > 0 ? -ae : Math.max(0, 6 - (Me - le))
      }
      runLabelAside(ee, Qe) {
        var je;
        let le = null;
        for (let Re = 0; Re < ee.children.length; Re++) ee.children[Re].classList.contains("DirectionArrowLabel") && (le = ee.children[Re]);
        if (!le) return 0;
        const Me = ee.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ee) : null,
          ae = (Me && this.api ? this.side.sideOf(this.api, {
            x: Me.x / this.innerWidth * 100,
            y: Me.y / this.innerHeight * 100
          }, Qe, this.project) : 0) * this.halfWidthOf(le);
        return ae !== (null !== (je = this.sideLabels.get(le)) && void 0 !== je ? je : 0) && (le.style.transform = 0 === ae ? "" : `translateX(-50%) translateX(${ae}px)`, 0 === ae ? this.sideLabels.delete(le) : this.sideLabels.set(le, ae)), ae
      }
      extentOf(ee) {
        let Qe = this.em,
          je = !1;
        for (let le = 0; le < ee.children.length; le++) {
          const Me = ee.children[le],
            ae = Me.classList.contains("DirectionArrowLabel");
          je ||= ae, (ae || Me.classList.contains("DirectionArrowDistance")) && (Qe = Math.max(Qe, this.halfWidthOf(Me)))
        }
        return {
          halfWidth: Qe,
          labelled: je
        }
      }
      halfWidthOf(ee) {
        let Qe = this.halfWidths.get(ee);
        return void 0 === Qe && (Qe = ee.offsetWidth / 2, this.halfWidths.set(ee, Qe), this.sizes.observe(ee), this.labels.add(ee)), Qe
      }
      forgetGoneLabels() {
        for (const ee of this.labels) ee.isConnected || (this.sizes.unobserve(ee), this.halfWidths.delete(ee), this.labels.delete(ee))
      }
      anchorOf(ee) {
        const Qe = ee.style.translate,
          je = this.anchors.get(ee);
        if (je && je.translate === Qe && je.innerWidth === this.innerWidth && je.innerHeight === this.innerHeight) return je;
        const le = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Qe);
        if (!le) return null;
        const Me = {
          translate: Qe,
          x: parseFloat(le[1]) / 100 * this.innerWidth,
          y: parseFloat(le[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ee, Me), Me
      }
    }
    const GP = "Baf2ArrowText";

    function FP(ee, Qe) {
      const je = ee.rows.find((ee => ee.current));
      return ze(ee.tutorial) && null !== je && void 0 !== je && je.item && BM(je) && Fe(je.item).includes(Qe) ? je.item : null
    }
    const gP = new class {
      constructor(ee) {
        this.select = ee, this.picks = new Map
      }
      open(ee, Qe, je) {
        const le = FP(Qe, ee);
        null !== le && this.UA(ee, le, je)
      }
      follow(ee, Qe) {
        if (ne())
          for (const [je, {
              item: le,
              had: Me
            }] of this.picks) {
            const ae = FP(ee, je);
            ae !== le && (null !== ae && Qe(le) > Me ? this.UA(je, ae, Qe) : this.picks.delete(je))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      UA(ee, Qe, je) {
        this.picks.set(ee, {
          item: Qe,
          had: je(Qe)
        }), this.select(ee, Qe)
      }
    }(mM.k);

    function tP(ee) {
      return Qe => {
        let je = 0;
        for (const le of ee.getInventoryItems())(null === le || void 0 === le ? void 0 : le.name) === Qe && (je += null === le.amount ? 1 : Math.max(le.amount, 0));
        return je
      }
    }

    function BP(ee, Qe, je, le) {
      ee.getClientOption(Qe, "canCraft") && "inventory" !== MM.d.get("openInGameMenuName") && (gP.open(je, le.get(), tP(ee)), PM.i.iK("toggleMenu", `inventory|${je}`))
    }
    let zP = null,
      LP = !1;

    function TP(ee) {
      const Qe = (0, Ma.c)();
      ee === zP && Qe === LP || (zP = ee, LP = Qe, (0, mM.n)(function(ee, Qe) {
        const je = new Map;
        for (let le = ee + 1; le <= Me.length; le++) {
          const Me = Ga(le, ee, Qe);
          if (Me)
            for (const Qe of Pe(le).unlocks) je.set(Qe, {
              ...Me,
              stepsAway: le - ee
            })
        }
        return je
      }(ee, Qe)))
    }

    function UP() {
      return (0, mM.r)(ha(Object.keys(Ge), ma)), () => {
        (0, mM.r)([])
      }
    }

    function qP(ee, Qe, je) {
      var le, Me;
      const ae = ee.getTargetedBlock();
      if (!ae || ! function(ee, Qe, je) {
          if ("Chest" !== Qe) return !1;
          const le = ee.split("|")[0];
          if (!DQ(le) || 0 === hQ[le].outputSlots.length) return !1;
          const Me = Df(ee);
          return je[0] === Me[0] && je[1] === Me[1] && je[2] === Me[2]
        }(je, null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name, ae.normal)) return !1;
      const [Re, ne, Ye] = ae.gN, re = ee.getBlockId(Re, ne, Ye);
      return 0 === re || !0 === (null === (Me = te.l[re]) || void 0 === Me ? void 0 : Me.canBePlacedOver)
    }
    var JP = je(39981);
    const WP = new Set(aj.b);
    class CP {
      constructor(ee) {
        this.toasts = ee, this.lastAt = -1 / 0
      }
      onAltAction(ee, Qe, je) {
        const le = ee.getTargetedBlock();
        if (!le || function(ee) {
            const Qe = ee.split("|")[0];
            return DQ(Qe) || null !== Al(Qe) || Se(Qe) || aj.b.includes(Qe)
          }(je) && !WP.has(je.split("|")[0])) return;
        const Me = ee.wae(Qe);
        if (!Me || !WP.has(Me.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const ae = Me.typeObj.id,
          [Re, ne, Ye] = le.gN,
          re = ee.getBlockId(Re, ne, Ye),
          oe = te.l[re];
        (0 === re || null !== oe && void 0 !== oe && oe.HA || null !== oe && void 0 !== oe && oe.canBePlacedOver) && ee.isSolidToPlayerBlockId(ae) && ee.canModifyBlockAt(Re, ne, Ye) && ee.UMe(Re, ne, Ye, ae) && !ee.UMe(Re, ne, Ye, ae, Qe) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, be.me)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, be.K.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class yP {
      constructor(ee) {
        this.show = ee, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ee, Qe, je) {
        var le;
        if (!Qe) return this.started = null, void this.gatedThisHold.clear();
        if (!ee) return void(this.started = null);
        const Me = `${ee.x},${ee.y},${ee.z},${ee.held}`;
        if (Me === this.started) return;
        this.started = Me;
        const ae = Gl(ee.y) ? qN(ee.block, ee.held, ee.level) : null;
        if (null === ae || this.gatedThisHold.has(Me)) return;
        this.gatedThisHold.add(Me);
        const Re = ee.block.split("|")[0];
        je - (null !== (le = this.hintedAt.get(Re)) && void 0 !== le ? le : -1 / 0) < 5e3 || (this.hintedAt.set(Re, je), this.show({
          baf2ToastText: JN(ae, ee.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var IP = je(42);

    function HP(ee, Qe) {
      const je = [...ee.baf2CoreBankPaused];
      for (const [Me] of ee.baf2CoreBanked) je.push(Me);
      for (const Re of Me) {
        for (const {
            item: ee
          }
          of Re.cost) je.push(ee);
        for (const ee of Re.newDeposits) je.push(ee.block);
        for (const ee of Re.unlocks) je.push(ee, ge(ee));
        Re.reward && je.push(Re.reward);
        for (const {
            item: ee
          }
          of null !== (le = null === (ae = Re.charge) || void 0 === ae ? void 0 : ae.items) && void 0 !== le ? le : []) {
          var le, ae;
          je.push(ee)
        }
      }
      return {
        message: ee,
        itemNames: Qe([...new Set(je)])
      }
    }
    const sP = "baf2MultiblockGuide";
    const bP = new Map;
    const dP = function(ee, Qe, je, Me) {
      let {
        localPlayerId: ae
      } = Me;
      const Re = new kR,
        ne = new Ji,
        re = new bi,
        oe = new Hi(re),
        Ke = (ee, Qe) => {
          Qe ? oe.observe(ee) : oe.unobserve(ee)
        },
        ie = new Ii,
        Ae = new ki(Ke),
        we = ee => Ae.covers(ee),
        fe = new oA;
      let Ne;
      const Pe = new iR(((ee, Qe) => {
          Ne.sendMessageToServer(ee, Qe)
        })),
        me = () => {
          Pe.send("baf2QuestBookRequest", null)
        },
        ce = ee => {
          Pe.send(Le, ee)
        },
        ve = ee => function(ee, Qe, je) {
          const le = {};
          for (const Me of je) {
            let je = bP.get(Me);
            void 0 === je && (je = ee.getItemStat(Qe, Me, "displayName"), bP.set(Me, je)), le[Me] = je
          }
          return le
        }(Ne, ae, ee),
        he = new hM(me),
        Ge = new vA((() => MM.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Fe = new eo(Pe, he, Ge),
        ge = new gA,
        Be = new CP(Ge),
        ze = new yP((ee => {
          Ge.show(ee, ee.baf2ToastMs)
        })),
        Ue = new WA(Ke),
        qe = new YN(Ue),
        Je = new MR,
        We = new LN,
        Ce = new BR,
        ye = new dA({
          read: () => !1 !== IP.i.getItem(sP),
          write: ee => {
            IP.i.setItem(sP, ee)
          }
        }),
        Ie = new ww(ye),
        He = new Pw(ye),
        se = new Iw(ye, (ee => function(ee, Qe) {
          const je = zn(Qe.w, Qe.h, Qe.d),
            le = new Uint8Array(je);
          for (let Me = 0; Me < je; Me++) {
            const je = rw(ee, sj(Qe, Oj(Qe, Me)));
            le[Me] = null === je ? 0 : Fn(je)
          }
          return le
        }(Ne, ee)), ce),
        ke = new Hw(ye, ce),
        Oe = new Cw,
        Xe = (ee, Qe) => {
          let [je, le, Me] = ee;
          Oe.answered(Qe) || Ge.show({
            baf2ToastText: [(0, be.me)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: je,
                h: le,
                d: Me
              }
            }, be.K.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      se.onSizeNotTaken(Xe), ke.onSizeNotTaken(Xe);
      const xe = new kw,
        Ee = new Ff(ye),
        Ze = new tf,
        De = new If(Ze),
        eQ = new uf,
        jQ = new rN,
        lQ = new pN(jQ),
        MQ = new zN(jQ),
        nQ = jQ.lookSource(),
        YQ = new ON({
          handles: ee => nQ.handles(ee) || ee === de,
          line: (ee, Qe) => ee === de ? function(ee, Qe, je) {
            var le;
            const Me = ue(null === (le = Qe.at(je)) || void 0 === le ? void 0 : le.item);
            return null === Me ? {
              key: `${bN}lookFarmEmpty`
            } : {
              key: ee.blockIdToBlockName(ee.getBlockId(je[0], je[1], je[2])).endsWith("|Running") ? `${bN}lookFarmRunning` : `${bN}lookFarmWaiting`,
              keys: {
                mob: Ve(Me)
              }
            }
          }(Ne, Ue, Qe) : nQ.line(ee, Qe),
          version: () => nQ.version() + Ue.version()
        }, (ee => pw(ye.all(), ee, (ee => rw(Ne, ee)))), (() => he.get().tier)),
        rQ = new Yf,
        oQ = new MP,
        iQ = new oP,
        AQ = oP.blade(),
        wQ = new mP,
        fQ = new zA,
        NQ = new hP,
        mQ = new wP,
        pQ = new AP;
      let cQ = -1 / 0,
        vQ = -1 / 0,
        SQ = -1 / 0;
      const GQ = () => {
          Pe.send(QQ, {
            baf2IslandsAction: "close"
          }), SQ = Date.now()
        },
        FQ = [];

      function gQ(ee) {
        var Qe, je, le, Me, ae, Re, Ye;
        "core" === (null === (Qe = ne.get()) || void 0 === Qe ? void 0 : Qe.kind) && "core" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send(pe, {
          baf2CoreAction: "close"
        }), "power" === (null === (je = ne.get()) || void 0 === je ? void 0 : je.kind) && "power" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send("baf2PowerClose", null), "water" === (null === (le = ne.get()) || void 0 === le ? void 0 : le.kind) && "water" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send(aQ.G, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Me = ne.get()) || void 0 === Me ? void 0 : Me.kind) && "terminal" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.send(RQ, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (ae = ne.get()) || void 0 === ae ? void 0 : ae.kind) && "islands" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && GQ();
        const re = jQ.getStatus();
        "collider" === (null === (Re = ne.get()) || void 0 === Re ? void 0 : Re.kind) && "collider" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && re && Pe.send(KQ, {
          baf2ColAt: re.baf2ColAt,
          baf2ColAction: "close"
        });
        const oe = ee => "reactor" === ee || "battery" === ee;
        if (oe(null === (Ye = ne.get()) || void 0 === Ye ? void 0 : Ye.kind) && !oe(null === ee || void 0 === ee ? void 0 : ee.kind)) {
          var Ke, ie, Ae;
          const ee = "reactor" === (null === (Ke = ne.get()) || void 0 === Ke ? void 0 : Ke.kind) ? null === (ie = se.get()) || void 0 === ie ? void 0 : ie.status.baf2RxAt : null === (Ae = ke.get()) || void 0 === Ae ? void 0 : Ae.status.baf2BatAt;
          ee && ce(Te(ee, "close"))
        }
        "quests" === (null === ee || void 0 === ee ? void 0 : ee.kind) && me(), ne.set(ee), null === ee && ge.release()
      }

      function tQ() {
        (0, lM.r)(), gQ(null)
      }
      let BQ = new Set,
        zQ = !1;
      const LQ = {
        onCreate: ee => {
          Ne = ee, Ne.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Qe of PQ) {
            const ee = hQ[Qe].inputSlots ? nn(Re) : Mn(Qe, Re, Je, Pe);
            FQ.push((0, QM.f)(Qe, ee))
          }
          FQ.push((0, lM.T)((0, le.createElement)(le.Fragment, null, (0, le.createElement)(xi, {
            controller: Ae
          }), (0, le.createElement)(IA, {
            store: Ue
          }), (0, le.createElement)(xN, {
            store: YQ
          }), (0, le.createElement)(pA, {
            store: he
          }), (0, le.createElement)(GA, {
            store: Ge
          }), (0, le.createElement)(tA, {
            store: ge
          }), (0, le.createElement)(TA, {
            store: fQ
          }), (0, le.createElement)(dw, {
            store: xe
          }), (0, le.createElement)(Bf, {
            store: Ze
          })), {
            content: (0, le.createElement)(Wi, {
              requests: Pe,
              store: ne,
              power: Je,
              water: Ce,
              reactor: se,
              battery: ke,
              collider: jQ,
              terminal: We,
              quests: he,
              tutorial: Fe,
              close: lM.s,
              leave: () => {
                ge.dropHeld(), (0, lM.r)()
              },
              askIslands: () => {
                SQ = -1 / 0, cQ = Date.now(), Pe.send(QQ, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, lM.r)(), MM.d.set({
                  openEverythingMenuName: Qj.r.SOCIAL
                })
              },
              showCore: ee => {
                gQ({
                  kind: "core",
                  core: ee
                }), Pe.send(pe, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              gQ(null)
            }
          })), FQ.push((0, jM.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              gQ({
                kind: "quests"
              }), (0, lM.H)()
            }
          })), FQ.push(function(ee, Qe) {
            let je = null,
              le = () => {};
            const Me = Qe => {
              var Me;
              let {
                tutorial: ae,
                tutorialKnown: Re
              } = Qe;
              (null === (Me = je) || void 0 === Me ? void 0 : Me.tutorial) === ae && je.tutorialKnown === Re || (je = {
                tutorial: ae,
                tutorialKnown: Re
              }, le = (0, jM.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Zr[ae],
                icon: {
                  kind: "icon",
                  name: ur[ae]
                },
                iconOnly: !0,
                disabled: !Re,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ee.next()
                }
              }))
            };
            Me(Qe.get());
            const ae = PM.i.subscribe(cM, Me);
            return () => {
              PM.i.unsubscribe(ae), le()
            }
          }(Fe, he)), zQ = !1, FQ.push((0, Ma.h)((() => {
            null !== zP && TP(zP)
          }))), FQ.push(UP()), FQ.push(function() {
            const ee = PM.i.subscribe(cM, CM),
              Qe = () => {
                if (WM) {
                  const ee = WM;
                  WM = null, (0, mM.p)(ee)
                }
              },
              je = PM.i.subscribe("toggleMenu", (ee => {
                "inventory" === (null === ee || void 0 === ee ? void 0 : ee.split("|")[0]) && Qe()
              })),
              le = PM.i.subscribe("appManagerUpdated|openInGameMenuName", (ee => {
                "inventory" === ee && Qe()
              }));
            return () => {
              PM.i.unsubscribe(ee), PM.i.unsubscribe(je), PM.i.unsubscribe(le)
            }
          }()), FQ.push(function(ee) {
            const Qe = tP(ee),
              je = PM.i.subscribe(cM, (ee => {
                gP.follow(ee, Qe)
              }));
            return () => {
              PM.i.unsubscribe(je), gP.clear()
            }
          }(Ne)), FQ.push(function() {
            const ee = document.documentElement,
              Qe = (0, iA.e)(".InvenBodyRight", [], (() => {
                const Qe = document.querySelector(".InvenBodyRight");
                Qe && ee.style.setProperty("--baf2-backpack-width", `${Qe.offsetWidth}px`)
              }));
            return () => {
              Qe(), ee.style.removeProperty("--baf2-backpack-width")
            }
          }()), FQ.push(function() {
            const ee = document.documentElement;
            return ee.classList.add(GP), () => {
              ee.classList.remove(GP)
            }
          }()), FQ.push((() => {
            oe.dispose(), re.dispose()
          })), fe.start(Ne), FQ.push((() => {
            fe.dispose(), wQ.dispose(), qe.dispose()
          }))
        },
        onClose: () => {
          (0, mM.p)([]), WM = null, JM = new Set, zP = null, (0, mM.n)(new Map), bP.clear();
          for (const ee of FQ) ee();
          he.dispose(), YQ.dispose(), Ge.dispose(), ge.dispose(), rQ.dispose(), oQ.dispose(Ne), Ie.dispose(Ne), He.dispose(Ne), Ee.dispose(Ne), De.dispose(Ne), Ze.dispose(), eQ.dispose(), ye.dispose(), se.dispose(), ke.dispose(), xe.dispose(), iQ.dispose(), AQ.dispose(), fQ.dispose(), lQ.dispose(Ne), MQ.dispose(Ne), jQ.dispose(), NQ.dispose()
        },
        onAfterRender: (ee, Qe) => {
          var je, le, Me;
          try {
            fe.onAfterRender(Qe)
          } catch (re) {
            console.error("Error drawing BAF2 belt items", re)
          }
          try {
            wQ.onAfterRender(Ne, ae)
          } catch (re) {
            console.error("Error drawing BAF2 jet flames", re)
          }
          zQ || (zQ = !0, Pe.send("baf2ClientReady", null));
          const Re = Ne.getPositionView(ae);
          Ae.onAfterRender(Qe, Re, ie), Ue.onAfterRender(Qe, Re, ie, we), oe.run(ie), rQ.onAfterRender(Ne, Re), oQ.onAfterRender(Ne, Re), qe.onAfterRender(Ne, Re), Ie.onAfterRender(Ne, Re), He.onAfterRender(Ne, ae, Re), Ee.onAfterRender(Ne, ae, Re), De.onAfterRender(Ne, ae), eQ.onAfterRender(Ne, Re), he.onPlayerY(Re[1]), lQ.onAfterRender(Ne), MQ.onAfterRender(Ne, ae, Re);
          const Ye = Ne.getTargetedBlock();
          YQ.onAfterRender(Ne, ae, null !== (je = null === Ye || void 0 === Ye ? void 0 : Ye.kQe) && void 0 !== je ? je : 0, null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.position) && void 0 !== le ? le : null), NQ.onAfterRender(Ne, Qe), ze.onMining(function(ee, Qe) {
            var je, le;
            const Me = ee.getMiningBlock();
            if (!Me) return null;
            const ae = (0, te.i)(ee.getBlockId(Me[0], Me[1], Me[2])),
              Re = null !== (je = null === (le = ee.wae(Qe)) || void 0 === le ? void 0 : le.name) && void 0 !== je ? je : null,
              ne = ee.getItemStat(Qe, ae.split("|")[0], "harvestLevel");
            return {
              block: ae,
              x: Me[0],
              y: Me[1],
              z: Me[2],
              held: Re,
              level: ne
            }
          }(Ne, ae), Ne.isMining(), performance.now()), "dropMap" === (null === (Me = ne.get()) || void 0 === Me ? void 0 : Me.kind) && Gl(Re[1]) && tQ()
        },
        onPlayerChangeBlock: (ee, Qe, je, le, Me, Re) => {
          ee === ae && function(ee, Qe, je, le, Me, ae, Re) {
            const ne = iP(ae, Re, ee.isPlayerCrouching(Qe));
            if (null === ne) return;
            if (ee.eP(je, le, Me, ne), !ee.getClientOption(Qe, "canPickUpItems")) return;
            const Ye = VQ[ne.split("|")[0]];
            var re, oe, Ke;
            void 0 !== Ye && (re = ee.getInventoryItems(), oe = Ye, Ke = kA.h.maxItemStackSize, ee.getInventoryFreeSlotCount(Qe) > 0 || re.some((ee => null !== ee && ee.name === oe && null !== ee.amount && ee.amount < Ke))) && ee.playSound(Qe, (0, JP.f)("pickUp"), .5, 1)
          }(Ne, ee, Qe, je, le, Me, Re)
        },
        onPlayerAltAction: (ee, Qe, je, le, Me) => {
          var Re, ne;
          if (!Ne.getClientOption(ae, "canPickUpItems")) return;
          const Ye = null !== (Re = null === (ne = Ne.wae(ae)) || void 0 === ne ? void 0 : ne.name) && void 0 !== Re ? Re : null,
            re = function(ee, Qe) {
              const je = ee.split("|")[0];
              return Se(je) && Qe !== Ol && "Sky Pack" !== Qe ? je : null
            }(Me, Ye);
          if (null !== re) return void(mQ.tap(re, performance.now()) && BP(Ne, ae, re, he));
          if (!Bl(Ye)) return;
          const oe = pQ.isNewPress(performance.now()),
            Ke = function(ee, Qe, je) {
              return !Bl(Qe) || je ? null : yl(ee)
            }(Me, Ye, Ne.isPlayerCrouching(ae));
          null !== Ke && oe && Ne.eP(Qe, je, le, Ke)
        },
        onPlayerAttemptAltAction: (ee, Qe, je, le, Me) => {
          if (function(ee, Qe, je, le, Me) {
              "Workbench" === le.split("|")[0] && ee.getClientOption(je, "canCraft") && (gP.open("Workbench", Me.get(), tP(ee)), Qe.send("baf2WorkbenchOpened", null))
            }(Ne, Pe, ae, Me, he), qP(Ne, ae, Me)) return "preventAction";
          Be.onAltAction(Ne, ae, Me)
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          if ("baf2MachineStatus" === ee) {
            var je, le, Me, re, oe, Ke, ie, we, me, pe, ce, Se, Fe, te, Be, ze;
            const ee = Qe,
              ae = ee.baf2MachineTaught;
            Re.set(ee.baf2MachinePos, {
              status: ee.baf2MachineStatus,
              power: null !== (je = ee.baf2MachinePower) && void 0 !== je ? je : null,
              opLeftMs: null !== (le = ee.baf2MachineOpLeftMs) && void 0 !== le ? le : null,
              dug: ee.baf2MachineYield ? {
                item: ee.baf2MachineYield,
                name: ve([ee.baf2MachineYield])[ee.baf2MachineYield]
              } : null,
              powerCap: null !== (Me = ee.baf2MachinePowerCap) && void 0 !== Me ? Me : null,
              powerRates: null !== (re = ee.baf2MachinePowerRates) && void 0 !== re ? re : null,
              coupled: !0 === ee.baf2MachineCoupled,
              couplerLevel: null !== (oe = ee.baf2MachineCoupler) && void 0 !== oe ? oe : 1,
              taught: ae,
              taughtName: ae ? ve([ae])[ae] : null,
              tier: null !== (Ke = ee.baf2MachineTier) && void 0 !== Ke ? Ke : null,
              input: null !== (ie = ee.baf2MachineInput) && void 0 !== ie ? ie : null,
              inertCoupler: null !== (we = ee.baf2MachineInertCoupler) && void 0 !== we ? we : null,
              inputShort: null !== (me = ee.baf2MachineInputShort) && void 0 !== me ? me : null,
              field: null !== (pe = ee.baf2MachineField) && void 0 !== pe ? pe : null,
              noSeeds: !0 === ee.baf2MachineNoSeeds,
              fuelFed: !0 === ee.baf2MachineFuelFed,
              fuelFeeds: !0 === ee.baf2MachineFuelFeeds,
              coreFull: !0 === ee.baf2MachineCoreFull,
              waterUnpowered: !0 === ee.baf2MachineWaterUnpowered,
              powerShort: !0 === ee.baf2MachinePowerShort,
              powerWait: !0 === ee.baf2MachinePowerWait,
              reactorPowered: !0 === ee.baf2MachineReactorPowered,
              fuelLeftMs: null !== (ce = ee.baf2MachineFuelLeftMs) && void 0 !== ce ? ce : null,
              burning: null !== (Se = ee.baf2MachineBurning) && void 0 !== Se ? Se : null,
              fuelKeep: null !== (Fe = ee.baf2MachineFuelKeep) && void 0 !== Fe ? Fe : null,
              water: null !== (te = ee.baf2MachineWater) && void 0 !== te ? te : null,
              farm: null !== (Be = ee.baf2MachineFarm) && void 0 !== Be ? Be : null,
              cryo: null !== (ze = ee.baf2MachineCryo) && void 0 !== ze ? ze : null
            })
          } else if ("baf2StationOpen" === ee) {
            const ee = Qe.baf2Station;
            mQ.consumeServerOpen(ee, performance.now()) || BP(Ne, ae, ee, he)
          } else if ("baf2Power" === ee) {
            const ee = Qe;
            Je.set(ee), ee.baf2PowerOpen && (gQ({
              kind: "power"
            }), (0, lM.H)())
          } else if (ee === aQ.D) {
            const ee = Qe;
            Ce.set(ee), ee.baf2WaterOpen && (gQ({
              kind: "water"
            }), (0, lM.H)())
          } else if ("baf2RxPlans" === ee) {
            var Le, Te, qe;
            const ee = Qe;
            ye.uN(ee);
            const je = new Set(ee.baf2RxPlanList.map((ee => {
              let [Qe, je, le] = ee;
              return `${Qe},${je},${le}`
            })));
            xe.retain(je);
            const le = null === (Le = ne.get()) || void 0 === Le ? void 0 : Le.kind,
              Me = "reactor" === le ? null === (Te = se.get()) || void 0 === Te ? void 0 : Te.status.baf2RxAt : "battery" === le ? null === (qe = ke.get()) || void 0 === qe ? void 0 : qe.status.baf2BatAt : void 0;
            Me && BQ.has(Me.join(",")) && !je.has(Me.join(",")) && tQ(), BQ = je
          } else if ("baf2RxStatus" === ee) {
            const ee = Qe;
            se.set(ee), ee.baf2RxOpen && (gQ({
              kind: "reactor"
            }), (0, lM.H)())
          } else if ("baf2BatStatus" === ee) {
            const ee = Qe;
            ke.set(ee), ee.baf2BatOpen && (gQ({
              kind: "battery"
            }), (0, lM.H)())
          } else if ("baf2RxAlarm" === ee) xe.uN(Qe);
          else if ("baf2Bomb" === ee) Ze.uN(Qe, Ne.getPositionView(ae));
          else if ("baf2Fallout" === ee) eQ.uN(Qe);
          else if ("baf2ColBeams" === ee) jQ.onBeams(Qe);
          else if ("baf2ColStatus" === ee) {
            const ee = Qe;
            var Ie, He;
            if (jQ.onStatus(ee), ee.baf2ColOpen) jQ.onOpen(null !== (Ie = null === (He = Ne.wae(ae)) || void 0 === He ? void 0 : He.name) && void 0 !== Ie ? Ie : null), gQ({
              kind: "collider"
            }), (0, lM.H)()
          } else if ("baf2Terminal" === ee) {
            const ee = Qe;
            var be;
            if (We.apply(ee)) ee.baf2TermReset && (gQ({
              kind: "terminal"
            }), (0, lM.H)());
            else "terminal" === (null === (be = ne.get()) || void 0 === be ? void 0 : be.kind) && (ne.set(null), (0, lM.r)())
          } else if ("baf2Core" === ee) {
            var de;
            const ee = Qe;
            if (Ye(!0 === ee.baf2CoreNuclear), function(ee, Qe) {
                return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Qe.baf2CoreTier > ee.core.message.baf2CoreTier
              }(ne.get(), ee)) return void(0, lM.r)();
            if (ee.baf2CoreRefresh && "core" !== (null === (de = ne.get()) || void 0 === de ? void 0 : de.kind)) return;
            gQ({
              kind: "core",
              core: HP(ee, ve)
            }), ee.baf2CoreRefresh || (0, lM.H)()
          } else if ("baf2WrenchUndo" === ee) {
            const {
              baf2WrenchPos: ee,
              baf2WrenchBlock: je
            } = Qe;
            Ne.eP(ee[0], ee[1], ee[2], je)
          } else if ("baf2Toast" === ee) {
            const ee = Qe;
            Oe.heard(performance.now(), ee.baf2ToastMs), Ge.show(ee)
          } else if ("baf2Area" === ee) ge.arrive(Qe, null !== ne.get());
          else if ("baf2Quest" === ee) {
            const ee = Qe;
            Ye(!0 === ee.baf2QuestNuclear), he.set(ee, function(ee, Qe) {
              var je, le, Me, ae, Re;
              const ne = [];
              for (const [, , oe, , , , , , Ke, ie] of ee.baf2QuestSteps) null !== oe && ne.push(oe), ne.push(...null !== Ke && void 0 !== Ke ? Ke : [], ...null !== ie && void 0 !== ie ? ie : []);
              ee.baf2QuestReward && ne.push(ee.baf2QuestReward);
              const Ye = null === (je = ee.baf2QuestSide) || void 0 === je ? void 0 : je[2][2];
              Ye && ne.push(Ye), ne.push(...null !== (le = null === (Me = ee.baf2QuestSide) || void 0 === Me ? void 0 : Me[2][8]) && void 0 !== le ? le : [], ...null !== (ae = null === (Re = ee.baf2QuestSide) || void 0 === Re ? void 0 : Re[2][9]) && void 0 !== ae ? ae : []);
              for (const [oe] of null !== (re = ee.baf2QuestAlso) && void 0 !== re ? re : []) {
                var re;
                ne.push(oe)
              }
              return Qe(ne)
            }(ee, ve)), TP(ee.baf2QuestTier)
          } else if ("baf2Route" === ee) ! function(ee, Qe) {
            let {
              baf2RouteCells: je,
              baf2RouteInto: le
            } = Qe;
            0 !== je.length && le ? ee.setRouteChevrons({
              cells: je.map(((ee, Qe) => {
                const [Me, , ae] = function(ee, Qe, je) {
                  const le = je + 1 < ee.length ? ee[je + 1] : Qe;
                  return [le[0] - ee[je][0], 0, le[2] - ee[je][2]]
                }(je, le, Qe);
                return {
                  pos: ee,
                  way: [Me, ae]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ee.setRouteChevrons(null)
          }(Ne, Qe);
          else if ("baf2QuestBook" === ee) he.setBook(Qe);
          else if ("baf2Stalls" === ee) Ae.set(Qe.baf2StallCells);
          else if (ee === aj.n) fe.onMoves(Qe);
          else if (ee === aj.i) fe.onLines(Qe);
          else if ("baf2Labels" === ee) Ue.uN(Qe);
          else if ("baf2DropMap" === ee) gQ({
            kind: "dropMap",
            dropMap: Qe
          }), (0, lM.H)();
          else if ("baf2Islands" === ee) {
            var Xe, Ee;
            const ee = Qe;
            if (Pe.syncIslandEdits(ee.baf2IslandsAnswered), !ee.baf2IslandsOpen && "islands" !== (null === (Xe = ne.get()) || void 0 === Xe ? void 0 : Xe.kind)) return;
            if (ee.baf2IslandsOpen) {
              var Ve, ue;
              const Qe = MM.d.get("openEverythingMenuName"),
                je = "other" !== (YQ = {
                  askedAtMs: cQ,
                  reaskedAtMs: vQ,
                  nowMs: Date.now(),
                  panel: null !== (Ve = null === (ue = ne.get()) || void 0 === ue ? void 0 : ue.kind) && void 0 !== Ve ? Ve : null,
                  inGameMenu: MM.d.get("openInGameMenuName"),
                  everythingMenu: null === Qe ? null : Qe === Qj.r.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ee.baf2IslandsFocusInvite
                }).everythingMenu && (!!YQ.focusInvite || "islands" === YQ.panel && "clientGame" === YQ.inGameMenu || !(YQ.nowMs - YQ.reaskedAtMs < pM.e) && (YQ.nowMs - YQ.askedAtMs < pM.e ? "core" === YQ.panel && "clientGame" === YQ.inGameMenu && null === YQ.everythingMenu : "shop" === YQ.everythingMenu || null === YQ.inGameMenu));
              if (cQ = -1 / 0, vQ = -1 / 0, !je) return void GQ()
            }
            const je = (lQ = ee.baf2IslandsOpen, MQ = "islands" === (null === (Ee = ne.get()) || void 0 === Ee ? void 0 : Ee.kind), RQ = SQ, nQ = Date.now(), lQ && !MQ && nQ - RQ < pM.e);
            gQ({
              kind: "islands",
              islands: ee,
              arrivedAtMs: Date.now(),
              backToCore: nr(ne.get())
            }), je && (SQ = -1 / 0, vQ = Date.now(), Pe.send(QQ, {
              baf2IslandsAction: "open"
            })), ee.baf2IslandsOpen && ("clientGame" !== MM.d.get("openInGameMenuName") && (0, aM.f)(), (0, lM.H)())
          } else if ("baf2CoopTransfer" === ee) {
            var De;
            const ee = Qe;
            ee.baf2TransferOn ? (gQ({
              kind: "transfer",
              transfer: ee,
              arrivedAtMs: Date.now()
            }), (0, lM.H)()) : "transfer" === (null === (De = ne.get()) || void 0 === De ? void 0 : De.kind) && (0, lM.r)()
          } else "baf2IslandLeft" === ee ? (ge.dropHeld(), null !== ne.get() && tQ(), "inventory" === MM.d.get("openInGameMenuName") && (0, aM.f)()) : "baf2Arc" === ee ? iQ.uN(Ne, Qe) : "baf2Blade" === ee ? AQ.onBlade(Ne, Qe) : "baf2JetFlame" === ee ? wQ.uN(Ne, Qe) : "baf2GearPower" === ee && fQ.uN(Qe);
          var lQ, MQ, RQ, nQ, YQ
        }
      };
      return LQ
    }
  },
  42379: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => ne
    });
    var le = je(450),
      Me = je(37130),
      ae = je(5422);

    function Re(ee) {
      const Qe = (0, ae.b)(ee);
      return (0, le.hc)(ee, void 0 === Qe ? void 0 : (0, Me.displayNameOf)(Qe))
    }

    function ne(ee, Qe) {
      return ee(Re(Qe))
    }
  },
  42412: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      const le = new Set,
        Me = new ResizeObserver(je),
        ae = () => {
          const Qe = new Set(document.querySelectorAll(ee));
          let ae = !1;
          for (const ee of le) Qe.has(ee) || (Me.unobserve(ee), le.delete(ee), ae = !0);
          for (const ee of Qe) le.has(ee) || (Me.observe(ee), Re.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), le.add(ee));
          ae && je()
        },
        Re = new MutationObserver((Qe => {
          Qe.some((ee => "attributes" === ee.type)) && je(), Qe.some((Qe => function(ee, Qe, je) {
            if ("childList" !== ee.type) return !1;
            for (const le of ee.addedNodes)
              if (le instanceof Element && (le.matches(Qe) || le.querySelector(Qe))) return !0;
            for (const le of ee.removedNodes)
              if (le instanceof Element)
                for (const ee of je)
                  if (le.contains(ee)) return !0;
            return !1
          }(Qe, ee, le))) && ae()
        }));
      Re.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const ne of Qe) Me.observe(ne);
      return window.addEventListener("resize", je), ae(), je(), () => {
        Me.disconnect(), Re.disconnect(), window.removeEventListener("resize", je)
      }
    }
    je.d(Qe, {
      e: () => le
    })
  },
  42397: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne
    });
    var le = je(42391);
    const Me = 5,
      ae = [0, 0, 0],
      Re = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ne(ee, Qe, je, ne, Ye, re) {
      let [oe, Ke, ie] = ne;
      const Ae = (oe + .5 - je[0]) ** 2 + (Ke - je[1]) ** 2 + (ie + .5 - je[2]) ** 2;
      let we = null;
      Ae <= re ** 2 && (ae[0] = oe + .5, ae[1] = Ke + Ye, ae[2] = ie + .5, we = Qe.projectWorldPosToViewport(ae));
      const fe = null !== we && we.x > -Me && we.x < 100 + Me && we.y > -Me && we.y < 100 + Me;
      return (0, le.e)(ee, !fe), fe ? (Re.x = we.x, Re.y = we.y, Re.distSq = Ae, Re) : null
    }
  },
  42388: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => ne,
      h: () => Re
    });
    var le = je(1187);
    const Me = "(max-height: 420px), (max-width: 650px)";

    function ae() {
      return (0, le.c)(Me)
    }

    function Re(ee) {
      return (0, le.f)(Me, ee)
    }

    function ne() {
      return (0, le.e)(Me)
    }
  },
  42391: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ae
    });
    const le = new WeakMap;

    function Me(ee) {
      let Qe = le.get(ee);
      return Qe || (Qe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, le.set(ee, Qe)), Qe
    }

    function ae(ee, Qe) {
      const je = Me(ee);
      je.hidden !== Qe && (je.hidden = Qe, ee.hidden = Qe)
    }

    function Re(ee, Qe, je) {
      const le = Me(ee);
      le.x === Qe && le.y === je || (le.x = Qe, le.y = je, ee.style.translate = `${Qe}vw ${je}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);