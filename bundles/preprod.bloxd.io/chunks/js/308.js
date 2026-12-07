export const id = 308;
export const ids = [308];
export const modules = {
  42140: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => Sb,
      h: () => rb,
      j: () => mb,
      n: () => Fb,
      p: () => wb,
      r: () => Ab
    });
    const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vb = [0, 1, 2, 0, 2, 3],
      Hb = [4, 5];

    function Sb(bb, Lb, Qb, Yb, Vb) {
      for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
    }

    function rb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < 6; Vb++) Xb(bb, Lb, Qb, Yb, Vb)
    }

    function fb(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < 3; Hb++) {
        const [Sb, fb] = [(Hb + 1) % 3, (Hb + 2) % 3];
        for (const mb of [-1, 1])
          for (const Ab of [-1, 1]) {
            const Fb = [Qb[0], Qb[1], Qb[2]];
            Fb[Sb] += mb * Yb[Sb] / 2, Fb[fb] += Ab * Yb[fb] / 2;
            const wb = [Vb, Vb, Vb];
            wb[Hb] = Yb[Hb] + Vb, rb(bb, Lb, Fb, wb)
          }
      }
    }

    function mb(bb, Lb, Qb, Hb, Sb) {
      for (let rb = 0; rb < 6; rb++)
        for (const fb of [0, 1]) {
          const [mb, Ab, Fb] = [fb + 2, fb + 1, (fb + 3) % 4], wb = bb.length / 3;
          for (const [Lb, Vb] of [
              [fb, Ab],
              [mb, Ab],
              [mb, Fb],
              [fb, Fb]
            ])
            for (let fb = 0; fb < 3; fb++) {
              const mb = Yb[3 * (4 * rb + Lb) + fb],
                Ab = Yb[3 * (4 * rb + Vb) + fb];
              bb.push((mb + (Ab - mb) * Sb) * Hb / 2 + Qb[fb])
            }
          for (const bb of Vb) Lb.push(wb + bb)
        }
    }

    function Ab(bb, Lb, Qb) {
      const Yb = [Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2]],
        Vb = [(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2],
        Hb = [];
      for (let Sb = 0; Sb < 3; Sb++) {
        const rb = (Sb + 1) % 3,
          fb = (Sb + 2) % 3;
        for (const mb of [bb[rb], Lb[rb]])
          for (const Ab of [bb[fb], Lb[fb]]) {
            const bb = [0, 0, 0],
              Lb = [Qb, Qb, Qb];
            bb[Sb] = Vb[Sb], Lb[Sb] = Yb[Sb] + Qb, bb[rb] = mb, bb[fb] = Ab, Hb.push([bb, Lb])
          }
      }
      return Hb
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Lb[0][0],
        Vb = [],
        Hb = [];
      for (const [Sb, fb] of Lb) rb(Vb, Hb, [Sb[0] - Yb[0], Sb[1] - Yb[1], Sb[2] - Yb[2]], fb);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = [],
        Hb = [];
      for (const [Sb, fb, mb, Ab, Fb, wb] of Lb) rb(Vb, Hb, [Ab + .5, Fb + .5, wb + .5], [Sb, fb, mb]);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function Xb(bb, Lb, Qb, Hb, Sb) {
      let [rb, fb, mb] = Qb, [Ab, Fb, wb] = Hb;
      const Xb = bb.length / 3;
      for (let Vb = 4 * Sb; Vb < 4 * Sb + 4; Vb++) bb.push(Yb[3 * Vb] * Ab / 2 + rb, Yb[3 * Vb + 1] * Fb / 2 + fb, Yb[3 * Vb + 2] * wb / 2 + mb);
      for (const Yb of Vb) Lb.push(Xb + Yb)
    }
  },
  42076: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Ci
    });
    var Yb = Qb(73);
    const Vb = [{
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
      Hb = 10;
    let Sb = !0;

    function rb() {
      return Sb
    }

    function fb(bb) {
      Sb = bb
    }
    const mb = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Ab() {
      return Sb ? Vb.length : Hb
    }

    function Fb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = Vb[bb - 1]) || void 0 === Qb ? void 0 : Qb.reactorTier) && void 0 !== Lb ? Lb : 0
    }

    function wb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fb(bb) > 0;
      return Qb && !Sb ? "hidden" : bb <= Lb ? "open" : Qb ? Lb < 5 ? "hidden" : Lb < Hb ? "teaser" : "locked" : "locked"
    }

    function Xb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Yb,
        n: Vb
      } = kb(bb);
      return {
        key: Lb[Yb],
        params: {
          [Yb]: Qb ? String(Vb) : Vb
        }
      }
    }
    const Gb = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Tb(bb, Lb) {
      return Fb(bb) > 0 && Lb < Hb
    }

    function kb(bb) {
      const Lb = Fb(bb);
      if (Lb > 0) return {
        kind: "atomic",
        n: Lb,
        short: `A${Lb}`
      };
      const Qb = function(bb) {
        return bb >= 6 && bb <= 10 ? bb - 6 + 1 : 0
      }(bb);
      return Qb > 0 ? {
        kind: "stage",
        n: Qb,
        short: `S${Qb}`
      } : {
        kind: "tier",
        n: bb,
        short: String(bb)
      }
    }

    function ib(bb) {
      return Vb[Math.max(1, Math.min(bb, Vb.length)) - 1]
    }

    function ab(bb, Lb) {
      return bb < Lb ? function(bb) {
        var Lb;
        return null !== (Lb = Vb[bb]) && void 0 !== Lb ? Lb : null
      }(bb) : null
    }
    const lb = "baf2CoreRequest";

    function Nb(bb) {
      var Lb;
      return null !== (Lb = bb.baf2CoreOpen) && void 0 !== Lb ? Lb : Hb
    }
    const sb = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function xb(bb) {
      return sb.includes(bb)
    }
    const zb = (bb, Lb) => Lb.map((Lb => [Lb, [bb]])),
      Pb = Object.fromEntries([...zb("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...zb("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...zb("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...zb("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...zb("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...zb("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...zb("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...zb("Parts Bench", ["Focus Lens"]), ...zb("Machine Bench", ["Laser", "Collider"]), ...zb("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...zb("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...zb("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...zb("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...zb("Tool Bench", ["Mob Cage"]), ...zb("Tool Bench", ["Pocket Terminal"]), ...zb("Tool Bench", ["Comet Beacon"]), ...zb("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function gb(bb) {
      var Lb;
      return null !== (Lb = Pb[bb]) && void 0 !== Lb ? Lb : ["Workbench"]
    }

    function Jb(bb) {
      return gb(bb)[0]
    }
    Vb.slice(1).map(((bb, Lb) => `Core Tier ${Lb+2}`));
    var eb = Qb(11506);
    const Kb = ["on", "hud", "off"];

    function pb(bb) {
      return "on" === bb
    }
    const Mb = "baf2RxRequest";

    function ob(bb, Lb) {
      for (var Qb = arguments.length, Yb = new Array(Qb > 2 ? Qb - 2 : 0), Vb = 2; Vb < Qb; Vb++) Yb[Vb - 2] = arguments[Vb];
      return {
        baf2RxAt: [bb[0], bb[1], bb[2]],
        baf2RxVerb: Lb,
        baf2RxArgs: Yb
      }
    }
    const jb = 2,
      Ib = 4,
      Eb = 8,
      Ob = 16,
      Bb = 32,
      hb = 64,
      tb = 128,
      Cb = 256,
      qb = 512;
    var ub = Qb(445);
    const cb = "Mob Farm",
      yb = {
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
      Wb = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Db = {
        1: 20,
        2: 60,
        3: 120
      },
      Ub = "Caged ",
      Zb = " Spawner Block";

    function nb(bb) {
      return `lifeform:${(0,ub.xe)(bb)}`
    }

    function vb(bb) {
      if (!bb) return null;
      if (bb.startsWith(Ub)) {
        const Lb = bb.slice(6);
        return Wb.includes(Lb) ? Lb : null
      }
      if (bb.endsWith(Zb)) {
        const Lb = bb.slice(0, -14);
        return void 0 !== yb[Lb] ? Lb : null
      }
      return null
    }

    function Rb(bb) {
      return !0 === bb.mobFarm
    }

    function db(bb, Lb) {
      return Db[yb[Lb]] * bb.opMs / 1e3
    }
    const bL = new Map;
    const LL = "baf2IslandsRequest",
      QL = "baf2CoopRequest";

    function YL(bb) {
      const Lb = Vb.findIndex((Lb => Lb.unlocks.includes(bb)));
      return Lb < 0 ? 1 : Lb + 1
    }

    function VL(bb) {
      return Math.floor(bb).toLocaleString("en-US")
    }
    var HL = Qb(42004);
    const SL = "baf2TerminalRequest";

    function rL(bb, Lb) {
      const Qb = "number" === typeof bb ? bb : "one" === bb ? 1 : "stack" === bb ? 99 : Lb;
      return Math.min(Lb, Qb)
    }
    const fL = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function mL(bb) {
      return [0, 1, 2, 3].map((Lb => 0 !== (bb & 1 << Lb)))
    }

    function AL(bb) {
      const Lb = [];
      for (let Qb = 8; Qb + 2 < bb.length; Qb += 3) Lb.push([bb[Qb], bb[Qb + 1], bb[Qb + 2]]);
      return {
        focus: [bb[0], bb[1], bb[2]],
        lasers: mL(bb[3]),
        open: mL(bb[4]),
        live: mL(bb[5]),
        on: 1 === bb[6],
        state: fL[bb[7]],
        blockers: Lb
      }
    }
    const FL = "baf2ColRequest",
      wL = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      XL = [{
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
    const GL = "Biomass",
      TL = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function kL(bb) {
      return {
        input: GL,
        inputAmount: 1,
        output: bb,
        outputAmount: 1
      }
    }
    const iL = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      aL = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      lL = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      NL = function(bb, Lb) {
        return {
          input: bb,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Lb,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      sL = function(bb, Lb) {
        return {
          ...NL(bb, Lb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      xL = aL.map((bb => sL(bb, "Biomass", 2))),
      zL = {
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
          recipes: [NL("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), NL("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), NL("Raw Gold", "Gold Grit", 2), NL("Messy Stone", "Sand"), NL("Gravel", "Sand"), NL("Raw Voltite", "Voltite Dust", 2), NL("Moonstone", "Moonstone Dust", 4), NL("Wheat Seeds", "Fertiliser"), NL("Raw Uranium", "Uranium Grit", 2), sL("Mossy Messy Stone", "Sand"), ...xL],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [NL("Iron Grit", "Iron Bar"), NL("Copper Grit", "Copper Bar"), NL("Gold Grit", "Gold Bar"), NL("Raw Iron", "Iron Bar"), NL("Raw Copper", "Copper Bar"), NL("Raw Gold", "Gold Bar"), NL("Sand", "Glass"), NL("Messy Stone", "Stone"), ...ub.bd.map((bb => NL(bb, "Charcoal", 1, 4))), NL("Wheat", "Bread", 1, 2), ...aL.map(((bb, Lb) => sL(bb, lL[Lb])))],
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
          recipes: [NL("Iron Bar", "Iron Plate"), NL("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [NL("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [NL("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [NL("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), NL("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), NL("Raw Gold", "Gold Grit", 3), NL("Raw Voltite", "Voltite Dust", 3), NL("Messy Stone", "Sand", 2), NL("Gravel", "Sand", 2), NL("Moonstone", "Moonstone Dust", 6), NL("Raw Uranium", "Uranium Grit", 3), sL("Mossy Messy Stone", "Sand", 2), ...xL],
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
          table: wL
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [NL("Coal", "Diamond", 1, 24), NL("Voltite Dust", "Moonstone", 1, 12)],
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
        ...HL.h
      },
      PL = {
        Crusher: [NL("Spent Pellet", "Glow Dust"), NL("Wheat Seeds", "Biomass"), NL("Wheat", "Biomass"), NL("Dead Bush", "Biomass"), NL("Dusk Moss", "Biomass"), NL("Rotten Flesh", "Biomass"), NL("Bone", "Biomass", 2)],
        "Shatter Mill": [NL("Spent Pellet", "Glow Dust"), NL("Wheat Seeds", "Biomass"), NL("Wheat", "Biomass"), NL("Dead Bush", "Biomass"), NL("Dusk Moss", "Biomass"), NL("Rotten Flesh", "Biomass"), NL("Bone", "Biomass", 2), ...ub.bd.map((bb => NL(bb, "Biomass")))],
        Smelter: [NL("Biomass", "Fertiliser", 2)],
        Press: [NL("Coal", "Graphite", 1, 4)]
      },
      gL = "Power Coupler",
      JL = "Advanced Coupler",
      eL = "Nova Coupler",
      KL = [{
        item: gL,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: JL,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: eL,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const pL = new Map;

    function ML(bb) {
      var Lb, Qb;
      return null !== (Lb = null !== (Qb = bb.fuelSlot) && void 0 !== Qb ? Qb : bb.couplerSlot) && void 0 !== Lb ? Lb : null
    }

    function oL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!bb.couplable) throw new Error(`${bb.kind} takes no Power Coupler`);
      let Qb = pL.get(bb);
      Qb || (Qb = [], pL.set(bb, Qb));
      let Yb = Qb[Lb];
      if (!Yb) {
        var Vb;
        const {
          divisor: Hb,
          powerPerS: Sb
        } = KL[Lb - 1], rb = bb.opMs / Hb, fb = void 0 !== bb.fluidMade || void 0 !== bb.cryoMade ? bb.powerPerOp : Sb * rb / 1e3;
        Yb = {
          ...bb,
          fuelSlot: null,
          couplerSlot: null !== (Vb = ML(bb)) && void 0 !== Vb ? Vb : void 0,
          opMs: rb,
          powerPerOp: fb,
          coupled: !0
        }, Lb > 1 && (Yb = {
          ...Yb,
          couplerLevel: Lb
        }), Qb[Lb] = Yb
      }
      return Yb
    }
    const jL = new Map;
    const IL = new Map;

    function EL(bb, Lb) {
      if (null === Lb || (Qb = Lb, !TL.includes(Qb))) return bb;
      var Qb;
      let Yb = IL.get(Lb);
      return Yb || (Yb = {
        ...bb,
        recipes: [kL(Lb)]
      }, IL.set(Lb, Yb)), Yb
    }

    function OL(bb) {
      return !0 === bb.synth
    }
    const BL = (bb, Lb, Qb, Yb) => ({
        output: bb,
        outputAmount: Lb,
        tier: Qb,
        inputs: Yb.map((bb => {
          let [Lb, Qb] = bb;
          return {
            item: Lb,
            amount: Qb
          }
        }))
      }),
      hL = Object.fromEntries([BL("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), BL("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), BL("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), BL("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), BL("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), BL("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), BL("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), BL("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), BL("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), BL("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), BL("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), BL("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), BL("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), BL("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), BL("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), BL("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), BL("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), BL("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), BL("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), BL("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), BL("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), BL("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), BL("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), BL("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), BL("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), BL("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), BL("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), BL("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), BL("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), BL("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((bb => [bb.output, bb]))),
      tL = new Map;

    function CL(bb, Lb) {
      let Qb = zL[bb];
      if (Lb.atomic && (Qb = function(bb) {
          const Lb = PL[bb.kind];
          if (!Lb) return bb;
          let Qb = jL.get(bb.kind);
          if (!Qb) {
            const Yb = new Set(Lb.map((bb => bb.input))),
              Vb = bb.recipes.filter((bb => !Yb.has(bb.input)));
            Qb = {
              ...bb,
              recipes: [...Vb, ...Lb]
            }, jL.set(bb.kind, Qb)
          }
          return Qb
        }(Qb)), Qb.synth) return EL(Qb, Lb.taught);
      if (Lb.coupled && Qb.couplable) return oL(Qb, Lb.level);
      const Yb = Qb.inputSlots && null !== Lb.taught ? hL[Lb.taught] : void 0;
      if (!Yb) return Qb;
      const Vb = `${bb}|${Yb.output}`;
      let Hb = tL.get(Vb);
      return Hb || (Hb = {
        ...Qb,
        bench: Yb
      }, tL.set(Vb, Hb)), Hb
    }
    const qL = ["Diamond", "Moonstone"];

    function uL(bb) {
      return new Set(bb.flatMap((bb => bb.bonus ? [bb.output, bb.bonus.item] : [bb.output])).filter((bb => !qL.includes(bb))))
    }
    const cL = Object.values(zL).flatMap((bb => bb.recipes));
    uL(cL.filter((bb => !0 !== bb.nuclear))), uL([...cL.filter((bb => !0 === bb.nuclear)), ...Object.values(PL).flat()]);

    function yL(bb) {
      return null === bb.inputSlot && void 0 === bb.inputSlots && void 0 === bb.powerMade && void 0 === bb.fluidMade && !bb.treeCutter && void 0 === bb.table
    }

    function WL(bb) {
      return !0 === bb.treeCutter
    }
    const DL = ["Voltite Cell"];

    function UL(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = bb.fuels) || void 0 === Qb ? void 0 : Qb.some((bb => DL.includes(bb)))) && void 0 !== Lb && Lb
    }
    const ZL = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(ub.bd.map((bb => [bb, 8e3]))),
        ...Object.fromEntries(ub.Gd.map((bb => [bb, 2e3]))),
        "Voltite Cell": 12e4
      },
      nL = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      vL = {
        "Uranium Deposit": 4e3
      };

    function RL(bb) {
      var Lb;
      return null !== (Lb = Object.keys(nL).find((Lb => nL[Lb] === bb))) && void 0 !== Lb ? Lb : null
    }

    function dL(bb) {
      return iL.includes(bb)
    }

    function bQ(bb) {
      return !0 !== bb.nuclear || rb()
    }
    var LQ = Qb(430);
    var QQ = Qb(11568),
      YQ = Qb(11512),
      VQ = Qb(11571),
      HQ = Qb(11566);
    const SQ = "Reactor Controller",
      rQ = "Reactor Port",
      fQ = "Battery Cell",
      mQ = ["fuel", "water", "waste"],
      AQ = {
        fuel: rQ,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      FQ = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      wQ = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      XQ = "Reactor Frame",
      GQ = "Reactor Glass",
      TQ = {
        edge: [XQ],
        cap: [GQ, rQ],
        wall: [GQ, rQ],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [SQ]
      },
      kQ = {
        edge: [fQ],
        cap: [fQ],
        wall: [fQ],
        inside: [fQ],
        ctrl: [fQ]
      },
      iQ = ["edge", "cap", "wall", "inside"],
      aQ = ["Reactor Slag"];

    function lQ(bb) {
      return aQ.includes(NQ(bb))
    }

    function NQ(bb) {
      const Lb = bb.indexOf("|");
      return Lb < 0 ? bb : bb.slice(0, Lb)
    }

    function sQ(bb) {
      return NQ(bb) === SQ ? "reactor" : null
    }

    function xQ(bb) {
      return NQ(bb) !== rQ ? null : bb.endsWith("|Water") ? "water" : bb.endsWith("|Waste") ? "waste" : "fuel"
    }

    function zQ(bb) {
      const Lb = xQ(bb);
      return null === Lb ? null : JQ(AQ[mQ[(mQ.indexOf(Lb) + 1) % mQ.length]], function(bb) {
        return bb.includes(PQ)
      }(bb))
    }
    const PQ = "|meta|rot1|Formed",
      gQ = new Set([XQ, GQ, rQ]);

    function JQ(bb, Lb) {
      var Qb;
      const Yb = NQ(bb);
      if (!gQ.has(Yb)) return bb;
      if (Yb !== rQ) return Lb ? Yb + PQ : Yb;
      const Vb = null !== (Qb = xQ(bb)) && void 0 !== Qb ? Qb : "fuel";
      return Lb ? "fuel" === Vb ? Yb + PQ : `${Yb}${PQ}|${"water"===Vb?"Water":"Waste"}` : AQ[Vb]
    }

    function eQ(bb, Lb) {
      const Qb = DQ(bb, Lb);
      if ("Air" === Qb) return !1;
      const Yb = "reactor" === bb ? TQ : kQ;
      return iQ.some((bb => Yb[bb].includes(Qb))) || "reactor" === bb && aQ.includes(Qb)
    }

    function KQ(bb) {
      return wQ[bb]
    }

    function pQ(bb) {
      var Lb;
      return null !== (Lb = FQ[bb]) && void 0 !== Lb ? Lb : FQ[1]
    }

    function MQ(bb) {
      const [Lb, , Qb] = pQ(bb);
      return [Qb, 0, -Lb]
    }

    function oQ(bb, Lb, Qb, Yb, Vb, Hb) {
      return {
        ctrl: [bb[0], bb[1], bb[2]],
        rot: FQ[Lb] ? Lb : 1,
        w: Qb,
        h: Yb,
        d: Vb,
        cu: Hb[0],
        cv: Hb[1]
      }
    }

    function jQ(bb, Lb) {
      return "reactor" === bb ? [Math.floor((Lb - 1) / 2), 0] : [0, 0]
    }

    function IQ(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb.rot;
      if (Qb === bb.w && Yb === bb.h && Vb === bb.d && Hb === bb.rot) return bb;
      const [Sb] = jQ(Lb, bb.w);
      if (bb.cu === Sb && bb.cv <= 1) return oQ(bb.ctrl, Hb, Qb, Yb, Vb, jQ(Lb, Qb));
      const rb = (bb, Lb) => Math.max(1, Math.min(Lb, bb));
      return oQ(bb.ctrl, Hb, Qb, Yb, Vb, [rb(bb.cu, Qb - 2), 0 === bb.cv ? 0 : rb(bb.cv, Yb - 2)])
    }
    const EQ = 11,
      OQ = 2 * EQ + 1;
    new Uint8Array(OQ * OQ * OQ);

    function BQ(bb) {
      return bb.w * bb.h * bb.d
    }

    function hQ(bb) {
      const Lb = MQ(bb.rot);
      return [bb.ctrl[0] - Lb[0] * bb.cu, bb.ctrl[1] - bb.cv, bb.ctrl[2] - Lb[2] * bb.cu]
    }

    function tQ(bb) {
      return bb.cv * bb.d * bb.w + bb.cu
    }

    function CQ(bb, Lb) {
      const Qb = Lb % bb.w,
        Yb = Math.floor(Lb / bb.w) % bb.d;
      return [Qb, Math.floor(Lb / (bb.w * bb.d)), Yb]
    }

    function qQ(bb, Lb) {
      const [Qb, Yb, Vb] = CQ(bb, Lb), Hb = hQ(bb), Sb = pQ(bb.rot), rb = MQ(bb.rot);
      return [Hb[0] + rb[0] * Qb - Sb[0] * Vb, Hb[1] + Yb, Hb[2] + rb[2] * Qb - Sb[2] * Vb]
    }

    function uQ(bb, Lb) {
      const Qb = hQ(bb),
        Yb = pQ(bb.rot),
        Vb = MQ(bb.rot),
        Hb = Lb[0] - Qb[0],
        Sb = Lb[2] - Qb[2],
        rb = Hb * Vb[0] + Sb * Vb[2],
        fb = -(Hb * Yb[0] + Sb * Yb[2]),
        mb = Lb[1] - Qb[1];
      return rb < 0 || rb >= bb.w || mb < 0 || mb >= bb.h || fb < 0 || fb >= bb.d ? -1 : (mb * bb.d + fb) * bb.w + rb
    }

    function cQ(bb, Lb) {
      if (Lb === tQ(bb)) return "ctrl";
      const [Qb, Yb, Vb] = CQ(bb, Lb), Hb = 0 === Yb || Yb === bb.h - 1, Sb = Number(0 === Qb || Qb === bb.w - 1) + Number(Hb) + Number(0 === Vb || Vb === bb.d - 1);
      return Sb >= 2 ? "edge" : 1 === Sb ? Hb ? "cap" : "wall" : "inside"
    }

    function yQ(bb, Lb) {
      const [Qb, Yb, Vb] = CQ(bb, Lb);
      return 0 === Qb || Qb === bb.w - 1 || 0 === Yb || Yb === bb.h - 1 || 0 === Vb || Vb === bb.d - 1 ? -1 : ((Yb - 1) * (bb.d - 2) + (Vb - 1)) * (bb.w - 2) + (Qb - 1)
    }

    function WQ(bb, Lb) {
      const Qb = bb.w - 2,
        Yb = bb.d - 2,
        Vb = Lb % Qb + 1,
        Hb = Math.floor(Lb / Qb) % Yb + 1;
      return ((Math.floor(Lb / (Qb * Yb)) + 1) * bb.d + Hb) * bb.w + Vb
    }

    function DQ(bb, Lb) {
      const Qb = NQ(Lb);
      return "reactor" === bb && Qb === SQ ? XQ : Qb
    }

    function UQ(bb, Lb, Qb) {
      const Yb = "ctrl" === Lb ? NQ(Qb) : DQ(bb, Qb);
      return ("reactor" === bb ? TQ : kQ)[Lb].includes(Yb) ? "ok" : "Air" === Yb ? "missing" : eQ(bb, Qb) ? "wrong" : "blocked"
    }

    function ZQ(bb, Lb) {
      return "battery" === bb ? fQ : "inside" === Lb ? null : function(bb, Lb) {
        if ("inside" === Lb || "ctrl" === Lb || "battery" === bb) return null;
        return "edge" === Lb ? XQ : GQ
      }(bb, Lb)
    }
    const nQ = {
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
      vQ = "Collider",
      RQ = "Laser",
      dQ = "Star Alloy",
      bY = "Glow Dust",
      LY = [vQ, "_Collider Focus"];

    function QY(bb) {
      return LY.indexOf(NQ(bb))
    }

    function YY(bb) {
      return NQ(bb) === RQ
    }

    function VY(bb) {
      return [
        [bb[0], bb[1], bb[2]],
        [bb[0], bb[1] + 1, bb[2]]
      ]
    }
    const HY = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function SY(bb, Lb, Qb) {
      const Yb = HY[Lb];
      return [bb[0] + Yb[0] * Qb, bb[1], bb[2] + Yb[2] * Qb]
    }

    function rY(bb, Lb) {
      if (Lb[1] !== bb[1]) return null;
      const Qb = Lb[0] - bb[0],
        Yb = Lb[2] - bb[2];
      if (0 !== Qb === (0 !== Yb)) return null;
      const Vb = Math.abs(Qb + Yb);
      if (Vb > nQ.LASER_D) return null;
      return {
        dir: Yb < 0 ? 0 : Qb > 0 ? 1 : Yb > 0 ? 2 : 3,
        CS: Vb
      }
    }

    function fY(bb, Lb, Qb) {
      const Yb = Lb => Math.abs(bb[0] - Lb[0]) <= 1 && Math.abs(bb[1] - Lb[1]) <= 1;
      return Yb(Lb) || Yb(Qb)
    }

    function mY(bb, Lb) {
      return function(bb, Lb, Qb, Yb) {
        return [0, 1, 2, 3].map((Vb => {
          for (let Hb = 1; Hb <= nQ.LASER_D; Hb++) {
            const Sb = SY(bb, Vb, Hb);
            if (fY([Sb[0], Sb[2]], Lb, Qb) || !Yb(Sb)) return !1
          }
          return !0
        }))
      }(VY(bb)[1], Lb.spawnXZ, Lb.coreXZ, (bb => bb[1] >= QQ.n && bb[1] < QQ.n + QQ.p && bb[0] >= Lb.minXZ[0] && bb[0] <= Lb.maxXZ[0] && bb[2] >= Lb.minXZ[1] && bb[2] <= Lb.maxXZ[1]))
    }
    const AY = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function FY(bb) {
      return Math.max(48 + 16 * bb, ib(bb).machineAllowance)
    }
    const wY = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function XY(bb) {
      const Lb = bb.split("|")[0];
      return wY.includes(Lb) ? "Solar Panel" : Lb === VQ.e ? "Fluid Pipe" : QY(Lb) >= 0 ? "Collider" : (Qb = Lb, AY.includes(Qb) ? Lb : null);
      var Qb
    }
    const GY = "buildAFactory2Game:solarPanelDescription";
    const TY = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function kY(bb, Lb) {
      var Qb;
      return null !== (Qb = TY.find((Qb => {
        var Yb;
        return (null !== (Yb = bb.level(Qb)) && void 0 !== Yb ? Yb : 0) >= Lb
      }))) && void 0 !== Qb ? Qb : null
    }
    const iY = "buildAFactory2Game:";
    let aY = null;
    const lY = {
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
      NY = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      sY = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      xY = {
        "Loot Chest": `${iY}lookRuinChestName`
      };

    function zY(bb, Lb) {
      var Qb, Yb, Vb;
      let Hb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb;
      if ("Solar Panel" === XY(Lb)) return {
        name: (0, ub.Ge)(bb.displayName("Solar Panel")),
        detail: GY,
        detailItem: null
      };
      const Sb = Lb.endsWith(" Ore"),
        fb = (aY ??= new Set([...Object.keys((0, YQ.i)()), ...Object.keys((0, VQ.s)())].map((bb => bb.split("|")[0]))), aY).has(Lb),
        mb = Sb || fb ? null : function(bb) {
          var Lb;
          return bb.endsWith(" Log") && !bb.startsWith("Barkless ") ? "lookLog" : bb.endsWith(" Sapling") ? "lookSapling" : bb.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Lb = lY[bb]) && void 0 !== Lb ? Lb : null
        }(Lb);
      if (!bb.isBlock(Lb) || !Sb && !fb && null === mb) return null;
      const Ab = null !== (Qb = xY[Lb]) && void 0 !== Qb ? Qb : (0, ub.ec)(Lb, null !== (Yb = bb.displayName(Hb)) && void 0 !== Yb ? Yb : bb.displayName(Lb));
      if (null !== mb) return {
        name: Ab,
        detail: `${iY}${mb}`,
        detailItem: null
      };
      const Fb = null !== (Vb = NY[Lb]) && void 0 !== Vb ? Vb : rb() ? sY[Lb] : void 0;
      if (fb && void 0 !== Fb) return {
        name: Ab,
        detail: `${iY}${Fb}`,
        detailItem: null
      };
      const wb = nL[Lb];
      if (void 0 !== wb) return {
        name: Ab,
        detail: `${iY}lookDeposit`,
        detailItem: (0, ub.ec)(wb, bb.displayName(wb))
      };
      const Xb = bb.harvestLevel(Lb);
      if (Sb && "rock" === bb.harvestType(Lb) && 0 !== Xb) {
        const Lb = kY(bb, null !== Xb && void 0 !== Xb ? Xb : 0);
        if (Lb === TY[0]) return {
          name: Ab,
          detail: `${iY}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Lb) return {
          name: Ab,
          detail: `${iY}lookPickaxe`,
          detailItem: (0, ub.ec)(Lb, bb.displayName(Lb))
        }
      }
      return {
        name: Ab,
        detail: (0, ub.Ge)(bb.description(Lb)),
        detailItem: null
      }
    }

    function PY(bb) {
      return bb < QQ.n - 24
    }
    const gY = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const JY = "Wrench",
      eY = "Nova Wrench";

    function KY(bb) {
      return bb === JY || bb === eY
    }
    const pY = [...QQ.I, "Belt Lift", "Belt Drop"];
    const MY = ["Belt Lift", "Belt Drop"],
      oY = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function jY(bb) {
      return bb.split("|")[0]
    }

    function IY(bb) {
      const Lb = /\|rot(\d)/.exec(bb);
      return Lb ? Number(Lb[1]) : 1
    }

    function EY(bb) {
      return bb % 4 + 1
    }

    function OY(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Lb && "" === Qb ? bb : `${bb}|meta|rot${Lb}${Qb}`
    }

    function BY(bb) {
      return jY(bb) === QQ.x ? (0, QQ.O)(bb) ? "gateRight" : "gateLeft" : (0, QQ.V)(bb)
    }

    function hY(bb) {
      const Lb = jY(bb),
        Qb = IY(bb);
      if (QQ.I.includes(Lb)) return (0, QQ.M)(Lb, EY(Qb), null);
      if (Lb === QQ.i) return (0, QQ.Y)(EY(Qb), (0, QQ.S)(bb));
      if (Lb === QQ.z) {
        const Yb = oY[(0, QQ.V)(bb)];
        return null === Yb ? OY(Lb, EY(Qb)) : OY(Lb, Qb, QQ.A[Yb])
      }
      return Lb === QQ.x ? (0, QQ.O)(bb) ? OY(Lb, EY(Qb)) : OY(Lb, Qb, QQ.l) : HQ.d.includes(Lb) && !MY.includes(Lb) || dL(Lb) ? OY(Lb, EY(Qb)) : null
    }

    function tY(bb) {
      return HQ.d.includes(bb) || dL(bb) || null !== XY(bb)
    }

    function CY(bb) {
      return "Solar Panel" === XY(bb)
    }
    const qY = "buildAFactory2Game:",
      uY = {
        leftFront: `${qY}lookSplitDetail_leftFront`,
        frontRight: `${qY}lookSplitDetail_frontRight`,
        gateRight: `${qY}lookGateDetail_gateRight`
      };

    function cY(bb, Lb) {
      var Qb;
      let Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Vb = BY(bb),
        Hb = null === Vb ? null : `${qY}${Vb.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Vb}`,
        Sb = null === Vb ? null : null !== (Qb = uY[Vb]) && void 0 !== Qb ? Qb : null;
      if (KY(Lb) && Yb) {
        const Qb = jY(bb);
        return Lb === eY && rb() && function(bb) {
          return pY.includes(jY(bb))
        }(bb) ? {
          mode: Hb,
          detail: Sb,
          next: `${qY}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Hb,
          detail: Sb,
          next: tY(Qb) && !CY(Qb) ? `${qY}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const fb = KY(Lb) ? hY(bb) : null;
      if (null === fb) return {
        mode: Hb,
        detail: Sb,
        next: null,
        nextState: null
      };
      const mb = BY(fb);
      return null === mb || IY(fb) !== IY(bb) ? {
        mode: Hb,
        detail: Sb,
        next: `${qY}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Hb,
        detail: Sb,
        next: `${qY}lookWrenchNext`,
        nextState: `${qY}lookWrenchState_${mb}`
      }
    }
    const yY = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const WY = "Arc Caster",
      DY = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      UY = (Object.values(DY), "Jet Chestplate"),
      ZY = "Nova Jet Chestplate",
      nY = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      vY = Object.values(nY);

    function RY(bb, Lb, Qb) {
      return Math.min(function(bb) {
        return rb() && Fb(bb) >= 5 ? 20 : 10
      }(Qb), Math.floor(function(bb, Lb) {
        return Math.max(0, bb) + (rb() ? Math.max(0, Lb) : 0)
      }(bb, Lb) / 5))
    }

    function dY(bb, Lb, Qb) {
      const Yb = RY(Lb, Qb, bb),
        Vb = Fb(bb),
        Hb = (Vb >= 3 ? 55 : Vb >= 1 ? 50 : bb >= 8 ? 45 : 30) + Yb,
        Sb = Math.max(100 + Yb, 2 * Hb);
      return {
        arcDamage: Hb,
        arcPierce: bb >= 7 ? 2 : 1,
        arcChain: bb >= 10,
        barrierMax: (Vb >= 4 ? 100 : Vb >= 2 ? 90 : bb >= 9 ? 80 : bb >= 6 ? 60 : 40) + 5 * Yb,
        barrierRegenPerS: Vb >= 5 ? 20 : bb >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Yb,
        novaShieldRegenPerS: 32,
        bladeDamage: Sb,
        bladePunch: Math.round(.5 * Sb),
        forgeRank: Yb
      }
    }
    const bV = {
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
    var LV = Qb(40327),
      QV = Qb(3861),
      YV = Qb(3852),
      VV = Qb(23),
      HV = Qb(2025),
      SV = Qb(1385),
      rV = Qb.n(SV);

    function fV(bb) {
      return !0 === bb.field
    }
    const mV = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function AV(bb) {
      return mV.has(bb) ? `buildAFactory2Game:itemPlural_${(0,ub.xe)(bb)}` : null
    }
    var FV = Qb(1477),
      wV = Qb(1729),
      XV = Qb(2556),
      GV = Qb(2367),
      TV = Qb(1750),
      kV = Qb(40322),
      iV = Qb(30),
      aV = Qb(40317),
      lV = Qb(42085);
    const NV = "baf2QuestView",
      sV = "baf2PlayerY",
      xV = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class zV {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = bb, this.view = {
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
      set(bb, Lb) {
        var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
        const Ab = JSON.stringify(bb.baf2QuestName) === JSON.stringify(this.view.name),
          Fb = new Set(this.view.rows.filter((bb => bb.done)).map((bb => bb.id))),
          wb = new Set(this.view.rows.filter((bb => bb.justFinished)).map((bb => bb.id))),
          Xb = bb.baf2QuestSide,
          Gb = null !== Xb && !0 === bb.baf2QuestSideFocus;
        let Tb = !1,
          kb = 0;
        const ib = bb.baf2QuestSteps.map((bb => {
            const Lb = oV(bb, xV.has(bb[0]) ? bb[0] : "" + kb++),
              Qb = Ab && Lb.done && !Fb.has(Lb.id);
            return Lb.justFinished = Qb || Ab && Lb.done && wb.has(Lb.id), Tb ||= Qb, Lb
          })),
          ab = MV(ib);
        ab >= 0 && !Gb && (ib[ab].current = !0);
        const lb = !Ab && null !== bb.baf2QuestName,
          Nb = JSON.stringify(Xb && [Xb[0], Xb[1]]),
          sb = Nb === JSON.stringify(null !== (Qb = null === (Yb = this.view.side) || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null),
          xb = null !== Xb && !this.sidesSeen.has(Nb);
        xb && this.sidesSeen.add(Nb), this.serverTutorial = null !== (Vb = bb.baf2QuestTutorial) && void 0 !== Vb ? Vb : "on", (null !== (Hb = bb.baf2QuestTutorialSeq) && void 0 !== Hb ? Hb : 0) >= this.pickSeq && this.endPick();
        const zb = !Ab || !sb || bb.baf2QuestTier !== this.view.tier;
        this.view = {
          name: bb.baf2QuestName,
          rows: ib,
          reward: bb.baf2QuestReward,
          goal: bb.baf2QuestGoal,
          pulse: this.view.pulse + (Tb || lb ? 1 : 0),
          itemNames: Lb,
          side: Xb && {
            name: [Xb[0], Xb[1]],
            row: {
              ...oV(Xb[2], "side"),
              current: Gb
            },
            goal: null !== (Sb = Xb[3]) && void 0 !== Sb ? Sb : null
          },
          sideCameUpAt: xb ? Date.now() : this.view.sideCameUpAt,
          tier: bb.baf2QuestTier,
          core: bb.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (rb = bb.baf2QuestAlso) && void 0 !== rb ? rb : [],
          depth: null !== (fb = bb.baf2QuestDepth) && void 0 !== fb ? fb : null,
          tutorial: null !== (mb = this.pickedTutorial) && void 0 !== mb ? mb : this.serverTutorial,
          tutorialKnown: !0
        }, this.YF(), Tb && this.scheduleClear(), zb && this.requestBook()
      }
      setTutorial(bb) {
        return this.endPick(), this.pickedTutorial = bb, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.YF()
        }), lV.d), this.view = {
          ...this.view,
          tutorial: bb
        }, this.YF(), this.pickSeq
      }
      onPlayerY(bb) {
        const Lb = Math.floor(bb);
        Lb !== this.playerY && (this.playerY = Lb, this.view.depth && iV.i.YF(sV, Lb))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(bb) {
        this.view = {
          ...this.view,
          chapters: bb.baf2BookChapters
        }, this.YF()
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
            rows: this.view.rows.map((bb => bb.justFinished ? {
              ...bb,
              justFinished: !1
            } : bb))
          }, this.YF()
        }), 2400)
      }
      YF() {
        iV.i.YF(NV, this.view, !0)
      }
    }

    function PV(bb, Lb) {
      return bb.sideCameUpAt > 0 && Lb - bb.sideCameUpAt < 2400
    }

    function gV(bb) {
      return (null === bb.name || JV(bb)) && null === bb.side && null !== bb.chapters
    }

    function JV(bb) {
      var Lb;
      return "quest_forgeOngoing" === (null === (Lb = bb.name) || void 0 === Lb ? void 0 : Lb[0])
    }

    function eV(bb) {
      return bb.filter((bb => !xV.has(bb.key)))
    }

    function KV(bb) {
      return bb.key.startsWith("stepCraft")
    }

    function pV(bb, Lb) {
      const Qb = new Set,
        Yb = bb.side ? [...bb.rows, bb.side.row] : bb.rows;
      for (const Hb of Yb)
        if (!Hb.done) {
          !Hb.item || Lb && !KV(Hb) || Qb.add(Hb.item);
          for (const [bb, Lb, Yb] of null !== (Vb = Hb.chips) && void 0 !== Vb ? Vb : []) {
            var Vb;
            Lb < Yb && Qb.add(bb)
          }
        } return Qb
    }

    function MV(bb) {
      const Lb = bb.findIndex((bb => !bb.done && !bb.away));
      return Lb >= 0 ? Lb : bb.findIndex((bb => !bb.done))
    }

    function oV(bb, Lb) {
      let [Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb] = bb;
      return {
        id: Lb,
        key: Qb,
        params: Yb,
        item: Vb,
        amount: Hb,
        total: Sb,
        done: rb,
        chips: null !== fb && void 0 !== fb ? fb : null,
        current: !1,
        away: !0 === mb,
        madeFor: null !== Ab && void 0 !== Ab ? Ab : [],
        also: null !== Fb && void 0 !== Fb ? Fb : [],
        justFinished: !1
      }
    }
    const jV = "baf2QuestItems",
      IV = new Set;
    let EV = new Set,
      OV = null;

    function BV(bb) {
      const Lb = pb(bb.tutorial),
        Qb = Lb ? pV(bb, !0) : IV;
      "inventory" === VV.c.get("openInGameMenuName") ? (OV = null, (0, aV.x)(Qb)) : OV = Qb;
      const Yb = Lb ? pV(bb, !1) : IV;
      (0, kV.d)(Yb, EV) || (EV = Yb, iV.i.YF(jV, EV))
    }

    function hV() {
      return (0, TV.c)(jV, (() => EV))
    }
    var tV = Qb(42091);
    const CV = [{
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

    function qV(bb, Lb) {
      return [`Deposit Seed (${bb})`, {
        item: nL[`${bb} Deposit`],
        amount: Lb
      }]
    }
    const uV = Object.fromEntries([qV("Coal", 8), qV("Iron", 8), qV("Copper", 8), qV("Gold", 6), qV("Voltite", 4), qV("Uranium", 4)]),
      cV = "Relay Coil",
      yV = new Map;

    function WV(bb) {
      let Lb = yV.get(bb);
      if (!Lb) {
        const Qb = Math.max(1, bb);
        Lb = CV.filter((bb => {
          var Lb;
          return Qb >= bb.fromTier && Qb <= (null !== (Lb = bb.untilTier) && void 0 !== Lb ? Lb : 1 / 0)
        })).map((bb => bb.later && Qb >= bb.later.tier ? {
          ...bb,
          weight: bb.later.weight
        } : bb)), yV.set(bb, Lb)
      }
      return Lb
    }

    function DV(bb) {
      return WV(bb).some((bb => {
        let {
          item: Lb
        } = bb;
        return Lb === cV
      }))
    }

    function UV(bb) {
      return bb.startsWith("Deposit Seed (")
    }

    function ZV(bb, Lb) {
      const Qb = WV(bb);
      return Lb ? Qb.filter((bb => Lb(bb.item))) : Qb
    }

    function nV(bb) {
      return bb.reduce(((bb, Lb) => bb + Lb.weight), 0)
    }

    function vV(bb, Lb) {
      const Qb = ZV(bb, Lb),
        Yb = nV(Qb);
      return Qb.map((bb => ({
        find: bb,
        chance: bb.weight / Yb
      })))
    }
    const RV = 6e4,
      dV = new Intl.NumberFormat("en-US");

    function bH(bb, Lb) {
      const Qb = bb >= 10 ? Math.round(bb) : Math.round(10 * bb) / 10;
      return 0 === Qb ? "0" : `${Lb}${dV.format(Qb)}`
    }

    function LH(bb) {
      return bb < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? dV.format(bb) : bb < 1e6 ? `${bb<1e5?Math.floor(bb/100)/10:Math.floor(bb/1e3)}k` : Math.floor(bb / 1e5) / 10 + "M"
    }

    function QH(bb) {
      return bb < 0 ? "\u2212" + -bb : String(bb)
    }

    function YH(bb, Lb) {
      const Qb = Math.max(1, Math.round(Lb));
      if (Qb < 60) return bb("buildAFactory2Game:durationSeconds", {
        seconds: String(Qb)
      });
      const Yb = Math.round(Qb / 60);
      if (Yb < 60) return bb("buildAFactory2Game:durationMinutes", {
        minutes: String(Yb)
      });
      const Vb = String(Math.floor(Yb / 60));
      return Yb % 60 === 0 ? bb("buildAFactory2Game:durationWholeHours", {
        hours: Vb
      }) : bb("buildAFactory2Game:durationHours", {
        hours: Vb,
        minutes: String(Yb % 60)
      })
    }
    var VH = Qb(42097),
      HH = Qb(1569);

    function SH(bb, Lb) {
      return null !== bb && bb > Lb + 1
    }

    function rH(bb) {
      const Lb = 100 * bb;
      return String(Lb <= 0 || Lb >= 1 ? Math.round(Lb) : Math.max(.1, Math.round(10 * Lb) / 10))
    }

    function fH(bb) {
      let {
        item: Lb,
        amount: Qb
      } = bb;
      return (0, HH.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, HH.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), Qb > 1 && (0, HH.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Qb]
        })]
      })
    }

    function mH(bb) {
      let {
        label: Lb,
        names: Qb
      } = bb;
      const [Vb, Hb] = (0, Yb.useState)(!1), Sb = Qb.join(" / ");
      return (0, HH.jsxs)(HH.Fragment, {
        children: [(0, HH.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Sb,
          "aria-expanded": Vb,
          onClick: () => {
            Hb(!Vb)
          },
          children: Lb
        }), Vb && (0, HH.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Sb
        })]
      })
    }

    function AH(bb) {
      let {
        tier: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), {
        key: Yb,
        params: Vb
      } = Xb(Lb, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Hb = Qb(`buildAFactory2Game:${Yb}`, Vb);
      return (0, HH.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, HH.jsx)(wV.b, {
          name: "lock"
        }), Hb]
      })
    }
    const FH = (0, Yb.createContext)(null);

    function wH() {
      const {
        t: bb
      } = (0, FV.F)(), Lb = (0, Yb.useContext)(FH);
      return (0, Yb.useEffect)((() => null === Lb || void 0 === Lb ? void 0 : Lb()), [Lb]), (0, HH.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: bb("buildAFactory2Game:recipeForQuest"),
        "aria-label": bb("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function XH(bb) {
      let {
        title: Lb,
        count: Qb,
        children: Vb,
        startOpen: Hb = !0
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), [rb, fb] = (0, Yb.useState)((() => Hb && !(0, VH.c)())), [mb, Ab] = (0, Yb.useState)(0), Fb = (0, Yb.useCallback)((() => (Ab((bb => bb + 1)), () => {
        Ab((bb => bb - 1))
      })), []);
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2Recipes", {
          Open: rb
        }),
        children: [(0, HH.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            fb(!rb)
          },
          "aria-expanded": rb,
          children: [Sb("buildAFactory2Game:recipesToggle", {
            title: Lb,
            count: String(Qb)
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: rb ? "\u25be" : "\u25b8"
          })]
        }), rb && (0, HH.jsxs)(FH.Provider, {
          value: Fb,
          children: [(0, HH.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Vb
          }), mb > 0 && (0, HH.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, HH.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Sb("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const GH = "buildAFactory2Game:",
      TH = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const kH = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      iH = {
        "Uranium Grit": Hb,
        "Raw Uranium": Hb
      };

    function aH(bb) {
      var Lb;
      return null !== (Lb = iH[bb]) && void 0 !== Lb ? Lb : Math.max(YL(bb), kH[bb] ? YL(kH[bb]) : 1, function(bb) {
        const Lb = Vb.findIndex((Lb => Lb.cost.some((Lb => Lb.item === bb))));
        return Lb > Hb ? Lb : 1
      }(bb))
    }

    function lH(bb, Lb) {
      return NH(Lb) ? aH(Lb) : function(bb) {
        if (TH.has(bb)) return 1;
        const Lb = Vb.findIndex((Lb => Lb.newDeposits.some((Lb => {
          let {
            block: Qb
          } = Lb;
          return Qb === bb
        }))));
        return Lb < 0 ? 1 : Lb + 1
      }(bb)
    }

    function NH(bb) {
      return bb in iH || Fb(aH(bb)) > 0
    }

    function sH(bb, Lb) {
      return CL(bb, {
        coupled: !1,
        taught: null,
        atomic: rb() && Lb >= 11
      }).recipes
    }

    function xH(bb, Lb) {
      const Qb = wb(bb, Lb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fb(bb) > 0);
      return "open" === Qb || "locked" === Qb
    }

    function zH(bb, Lb) {
      return bb.map(((bb, Qb) => ({
        value: bb,
        idx: Qb,
        tier: Lb(bb)
      }))).sort(((bb, Lb) => bb.tier - Lb.tier || bb.idx - Lb.idx)).map((bb => {
        let {
          value: Lb
        } = bb;
        return Lb
      }))
    }

    function PH(bb, Lb, Qb) {
      const Yb = wb(bb, Lb);
      if ("hidden" === Yb || "open" === Yb) return null;
      if ("teaser" === Yb) return {
        tag: {
          translationKey: `${GH}${Qb?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${GH}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Vb = Xb(bb, {
          tier: Qb ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Hb = Xb(bb, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${GH}${Vb.key}`,
          params: Vb.params
        },
        reason: {
          translationKey: `${GH}${Hb.key}`,
          params: Hb.params
        }
      }
    }

    function gH(bb) {
      return !UV(bb)
    }

    function JH(bb) {
      let {
        seconds: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)();
      return (0, HH.jsx)(XH, {
        title: Qb("buildAFactory2Game:recipesCuts", {
          seconds: Lb
        }),
        count: 1,
        children: (0, HH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, HH.jsx)(fH, {
            item: "Maple Sapling",
            amount: 1
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HH.jsx)(fH, {
            item: "Maple Log",
            amount: 1
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qb("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function eH(bb) {
      let {
        fertilised: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)();
      return (0, HH.jsxs)(XH, {
        title: Qb("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, HH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, HH.jsx)(fH, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HH.jsx)(fH, {
            item: "Wheat",
            amount: 1
          }), (0, HH.jsx)(fH, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qb("buildAFactory2Game:recipeField")
          })]
        }), (0, HH.jsxs)("li", {
          className: rV()("Baf2Recipe", {
            InUse: Lb
          }),
          children: [(0, HH.jsx)(fH, {
            item: "Fertiliser",
            amount: 1
          }), (0, HH.jsx)("span", {
            className: "Baf2RecipeName",
            children: Qb("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function KH(bb) {
      let {
        tier: Lb,
        seconds: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = function(bb) {
        return bb >= 5 ? XL : wL
      }(Lb);
      return (0, HH.jsx)(XH, {
        title: Yb("buildAFactory2Game:recipesBringsUp", {
          seconds: Qb
        }),
        count: Vb.length,
        children: Vb.map((bb => {
          let {
            item: Lb,
            chance: Qb
          } = bb;
          return (0, HH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, HH.jsx)(fH, {
              item: Lb,
              amount: 1
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Yb, Lb)
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Yb("buildAFactory2Game:recipeChance", {
                percent: rH(Qb)
              })
            })]
          }, Lb)
        }))
      })
    }

    function pH(bb) {
      let {
        tier: Lb,
        seconds: Qb,
        noSeeds: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), Hb = hV(), Sb = vV(Lb, Yb ? gH : void 0), rb = Yb && vV(Lb).length > Sb.length, fb = DV(Lb);
      return (0, HH.jsxs)(XH, {
        title: Vb("buildAFactory2Game:recipesRecycles", {
          seconds: Qb
        }),
        count: Sb.length,
        children: [Sb.map((bb => {
          let {
            find: Lb,
            chance: Qb
          } = bb;
          return (0, HH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Hb.has(Lb.item) && (0, HH.jsx)(wH, {}), (0, HH.jsx)(fH, {
              item: Lb.item,
              amount: Lb.amount
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Vb, Lb.item)
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Vb("buildAFactory2Game:recipeChance", {
                percent: rH(Qb)
              })
            })]
          }, Lb.item)
        })), rb && (0, HH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HH.jsx)("span", {
            className: "Baf2RecipeName",
            children: Vb("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), fb && (0, HH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HH.jsx)("span", {
            className: "Baf2RecipeName",
            children: Vb("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function MH(bb) {
      let {
        tier: Lb,
        seconds: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = Object.entries(uV).filter((bb => {
        let [, {
          item: Qb
        }] = bb;
        return xH(aH(Qb), Lb, NH(Qb))
      }));
      return (0, HH.jsx)(XH, {
        title: Yb("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Qb
        }),
        count: Vb.length,
        children: Vb.map((bb => {
          let [Lb, {
            item: Qb,
            amount: Vb
          }] = bb;
          return (0, HH.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, HH.jsx)(fH, {
              item: Lb,
              amount: 1
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HH.jsx)(fH, {
              item: Qb,
              amount: Vb
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Yb, Qb)
            })]
          }, Lb)
        }))
      })
    }

    function oH(bb) {
      let {
        tier: Lb,
        seconds: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = hV(), Hb = zH(Object.entries(nL).filter((bb => {
        let [Qb, Yb] = bb;
        return xH(lH(Qb, Yb), Lb, NH(Yb))
      })), (bb => {
        let [Lb, Qb] = bb;
        return lH(Lb, Qb)
      }));
      return (0, HH.jsx)(XH, {
        title: Yb("buildAFactory2Game:recipesDigs", {
          seconds: Qb
        }),
        count: Hb.length,
        children: Hb.map((bb => {
          let [Qb, Hb] = bb;
          const Sb = lH(Qb, Hb),
            rb = Sb > Lb ? Sb : null,
            fb = vL[Qb],
            mb = null === rb && Vb.has(Hb);
          return (0, HH.jsxs)("li", {
            className: rV()("Baf2Recipe", {
              Locked: null !== rb,
              Far: SH(rb, Lb)
            }),
            children: [mb && (0, HH.jsx)(wH, {}), (0, HH.jsx)(fH, {
              item: Qb,
              amount: 1
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HH.jsx)(fH, {
              item: Hb,
              amount: 1
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Yb, Hb)
            }), void 0 !== fb && (0, HH.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Yb("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / fb)
              })
            }), null !== rb && (0, HH.jsx)(AH, {
              tier: rb
            })]
          }, Qb)
        }))
      })
    }

    function jH(bb) {
      var Lb;
      let {
        def: Qb,
        seconds: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)();
      return (0, HH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HH.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Lb = Qb.fuels) && void 0 !== Lb ? Lb : []).map((bb => (0, HH.jsx)(fH, {
            item: bb,
            amount: 1
          }, bb))), (0, HH.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HH.jsx)(wV.b, {
              name: "bolt"
            }), Vb("buildAFactory2Game:recipePower", {
              power: VL(Qb.powerMade),
              seconds: Yb
            })]
          })]
        })
      })
    }

    function IH(bb) {
      let {
        def: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)();
      return (0, HH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HH.jsx)(wV.b, {
              name: "bolt"
            }), Qb("buildAFactory2Game:recipeMixer", {
              cryo: bH((0, HL.H)(Lb, Lb.cryoMade), "")
            })]
          })
        })
      })
    }

    function EH(bb) {
      let {
        def: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)();
      return (0, HH.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HH.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HH.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HH.jsx)(wV.b, {
              name: "bolt"
            }), Qb("buildAFactory2Game:recipeCondenser", {
              power: bH((0, HL.H)(Lb, Lb.powerPerOp), ""),
              water: bH((0, HL.H)(Lb, Lb.fluidMade), "")
            })]
          })
        })
      })
    }

    function OH(bb) {
      let {
        kind: Lb,
        def: Qb,
        input: Yb,
        tier: Vb,
        noSeeds: Hb = !1
      } = bb;
      const Sb = String(Qb.opMs / 1e3);
      return WL(Qb) ? (0, HH.jsx)(JH, {
        seconds: Sb
      }) : Qb.field ? (0, HH.jsx)(eH, {
        fertilised: null !== Yb
      }) : Qb.table ? (0, HH.jsx)(KH, {
        tier: Vb,
        seconds: Sb
      }) : Qb.recycles ? (0, HH.jsxs)(HH.Fragment, {
        children: [(0, HH.jsx)(pH, {
          tier: Vb,
          seconds: Sb,
          noSeeds: Hb
        }), (0, HH.jsx)(MH, {
          tier: Vb,
          seconds: Sb
        })]
      }) : yL(Qb) ? (0, HH.jsx)(oH, {
        tier: Vb,
        seconds: Sb
      }) : void 0 !== Qb.fluidMade ? (0, HH.jsx)(EH, {
        def: Qb
      }) : void 0 !== Qb.cryoMade ? (0, HH.jsx)(IH, {
        def: Qb
      }) : void 0 !== Qb.powerMade ? (0, HH.jsx)(jH, {
        def: Qb,
        seconds: Sb
      }) : (0, HH.jsx)(BH, {
        kind: Lb,
        input: Yb,
        tier: Vb,
        seconds: Sb
      })
    }

    function BH(bb) {
      let {
        kind: Lb,
        input: Qb,
        tier: Yb,
        seconds: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), Sb = hV(), rb = zH(function(bb) {
        const Lb = new Map;
        for (const Vb of bb) {
          var Qb, Yb;
          const bb = [Vb.output, Vb.outputAmount, Vb.inputAmount, null === (Qb = Vb.bonus) || void 0 === Qb ? void 0 : Qb.item, null === (Yb = Vb.bonus) || void 0 === Yb ? void 0 : Yb.chance].join("|"),
            Hb = Lb.get(bb);
          Hb ? Hb.inputs.push(Vb.input) : Lb.set(bb, {
            inputs: [Vb.input],
            inputAmount: Vb.inputAmount,
            output: Vb.output,
            outputAmount: Vb.outputAmount,
            bonus: Vb.bonus
          })
        }
        return [...Lb.values()]
      }(sH(Lb, Yb).filter(bQ)), (bb => aH(bb.output))).filter((bb => xH(aH(bb.output), Yb, NH(bb.output))));
      return (0, HH.jsx)(XH, {
        title: Hb("buildAFactory2Game:recipesEach", {
          seconds: Vb
        }),
        count: rb.length,
        children: rb.map((bb => {
          const Lb = null !== Qb && bb.inputs.includes(Qb),
            Vb = bb.inputs.length > 3 ? [Lb ? Qb : bb.inputs[0]] : bb.inputs,
            rb = aH(bb.output) > Yb ? aH(bb.output) : null,
            fb = null === rb && Sb.has(bb.output);
          return (0, HH.jsxs)("li", {
            className: rV()("Baf2Recipe", {
              InUse: Lb,
              Locked: null !== rb,
              Far: SH(rb, Yb)
            }),
            children: [fb && (0, HH.jsx)(wH, {}), Vb.map(((Lb, Qb) => (0, HH.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Qb > 0 && (0, HH.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, HH.jsx)(fH, {
                item: Lb,
                amount: bb.inputAmount
              })]
            }, Lb))), Vb.length < bb.inputs.length && (0, HH.jsx)(mH, {
              label: Hb("buildAFactory2Game:recipeMore", {
                count: String(bb.inputs.length - Vb.length)
              }),
              names: bb.inputs.filter((bb => !Vb.includes(bb))).map((bb => (0, tV.g)(Hb, bb)))
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HH.jsx)(fH, {
              item: bb.output,
              amount: bb.outputAmount
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Hb, bb.output)
            }), bb.bonus && (0, HH.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Hb("buildAFactory2Game:recipeBonus", {
                percent: rH(bb.bonus.chance)
              }), (0, HH.jsx)(fH, {
                item: bb.bonus.item,
                amount: 1
              })]
            }), null !== rb && (0, HH.jsx)(AH, {
              tier: rb
            })]
          }, `${bb.output}|${bb.inputs[0]}`)
        }))
      })
    }

    function hH(bb) {
      let {
        taught: Lb,
        tier: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = hV(), Hb = zH(Object.values(hL), (bb => bb.tier)).filter((bb => xH(bb.tier, Qb)));
      return (0, HH.jsx)(XH, {
        title: Yb("buildAFactory2Game:benchCanMake"),
        count: Hb.length,
        startOpen: !1,
        children: Hb.map((bb => {
          const Hb = bb.tier > Qb,
            Sb = !Hb && Vb.has(bb.output);
          return (0, HH.jsxs)("li", {
            className: rV()("Baf2Recipe", {
              InUse: bb.output === Lb,
              Locked: Hb,
              Far: SH(Hb ? bb.tier : null, Qb)
            }),
            children: [Sb && (0, HH.jsx)(wH, {}), (0, HH.jsx)(fH, {
              item: bb.output,
              amount: bb.outputAmount
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(Yb, bb.output)
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), bb.inputs.map((bb => (0, HH.jsx)(fH, {
              item: bb.item,
              amount: bb.amount
            }, bb.item))), Hb && (0, HH.jsx)(AH, {
              tier: bb.tier
            })]
          }, bb.output)
        }))
      })
    }
    var tH, CH, qH, uH, cH;
    const yH = zL.Generator,
      WH = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      DH = 1e3 * (null !== (tH = yH.powerMade) && void 0 !== tH ? tH : 0) / yH.opMs,
      UH = Math.min(...(null !== (CH = yH.fuels) && void 0 !== CH ? CH : []).map((bb => ZL[bb]))) / 1e3,
      ZH = zL["Volt Engine"],
      nH = 1e3 * (null !== (qH = ZH.powerMade) && void 0 !== qH ? qH : 0) / ZH.opMs,
      vH = ZL[null !== (uH = null === (cH = ZH.fuels) || void 0 === cH ? void 0 : cH[0]) && void 0 !== uH ? uH : ""] / 1e3;

    function RH(bb) {
      let {
        item: Lb,
        label: Qb,
        value: Yb,
        note: Vb,
        dim: Hb
      } = bb;
      return (0, HH.jsxs)("li", {
        className: rV()("Baf2PowerRow", {
          Dim: Hb
        }),
        children: [(0, HH.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, HH.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, HH.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Qb
          }), Vb && (0, HH.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Vb
          })]
        }), (0, HH.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Yb
        })]
      })
    }

    function dH(bb, Lb, Qb, Yb) {
      var Vb;
      const Hb = void 0 === Yb ? zL[bb] : function(bb, Lb) {
          if (null === Lb) return bb;
          let Qb = bL.get(Lb);
          return Qb || (Qb = {
            ...bb,
            powerPerOp: db(bb, Lb),
            farmMob: Lb
          }, bL.set(Lb, Qb)), Qb
        }(zL[bb], Yb),
        Sb = Lb && Hb.couplable ? oL(Hb, Qb) : Hb;
      return 1e3 * (null !== (Vb = Sb.powerPerOp) && void 0 !== Vb ? Vb : 0) / Sb.opMs
    }

    function bS(bb) {
      var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb;
      let {
        message: mb
      } = bb;
      const {
        t: Ab
      } = (0, FV.F)(), Fb = (bb, Lb) => Ab("buildAFactory2Game:powerPerSecond", {
        rate: bH(bb, Lb)
      }), [wb, Xb] = mb.baf2PowerGenerators, Gb = mb.baf2PowerGeneratorFuel, Tb = mb.baf2PowerSunPanels, kb = null !== (Lb = mb.baf2PowerSunShare) && void 0 !== Lb ? Lb : 1, ib = mb.baf2PowerVaults, ab = mb.baf2PowerUsers, [lb, Nb] = null !== (Qb = mb.baf2PowerEngines) && void 0 !== Qb ? Qb : [0, 0], sb = null !== (Yb = mb.baf2PowerEngineCells) && void 0 !== Yb ? Yb : 0, xb = null !== (Vb = mb.baf2PowerPads) && void 0 !== Vb ? Vb : 0, zb = null !== (Hb = mb.baf2PowerCharge) && void 0 !== Hb ? Hb : 0, [Pb, gb] = null !== (Sb = mb.baf2PowerReactors) && void 0 !== Sb ? Sb : [0, 0], [Jb, eb] = null !== (rb = mb.baf2PowerBatteries) && void 0 !== rb ? rb : [0, 0];
      let Kb = Ab("buildAFactory2Game:powerEngineCells", {
        amount: String(sb)
      });
      sb > 0 && Nb > 0 && (Kb = Ab("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(sb),
        time: YH(Ab, sb * vH / Nb)
      }));
      let pb = Ab("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Gb)
      });
      Gb > 0 && Xb > 0 && (pb = Ab("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Gb),
        time: YH(Ab, Gb * UH / Xb)
      }));
      const Mb = wb + lb + Tb + Pb;
      return (0, HH.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, HH.jsxs)("section", {
          children: [(0, HH.jsxs)("h3", {
            children: [Ab("buildAFactory2Game:powerMaking"), (0, HH.jsx)("span", {
              children: Fb(mb.baf2PowerMadePerS, "+")
            })]
          }), (0, HH.jsxs)("ul", {
            children: [0 === Mb && (0, HH.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ab("buildAFactory2Game:powerNoMakers")
            }), wb > 0 && (0, HH.jsx)(RH, {
              item: "Generator",
              label: `${(0,tV.g)(Ab,"Generator")} \xd7${wb}`,
              note: `${Ab("buildAFactory2Game:powerRunning",{amount:String(Xb)})} \xb7 ${pb}`,
              value: Fb(Xb * DH, "+"),
              dim: 0 === Xb
            }), lb > 0 && (0, HH.jsx)(RH, {
              item: "Volt Engine",
              label: `${(0,tV.g)(Ab,"Volt Engine")} \xd7${lb}`,
              note: `${Ab("buildAFactory2Game:powerRunning",{amount:String(Nb)})} \xb7 ${Kb}`,
              value: Fb(Nb * nH, "+"),
              dim: 0 === Nb
            }), Tb > 0 && (0, HH.jsx)(RH, {
              item: "Solar Panel",
              label: `${(0,tV.g)(Ab,"Solar Panel")} \xd7${Tb}`,
              note: Ab(kb < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Fb(4 * Tb * kb, "+")
            }), Pb > 0 && (0, HH.jsx)(RH, {
              item: "Reactor Frame",
              label: `${Ab("buildAFactory2Game:powerReactors")} \xd7${Pb}`,
              note: Ab("buildAFactory2Game:powerRunning", {
                amount: String(gb)
              }),
              value: Fb(null !== (fb = mb.baf2PowerReactorPerS) && void 0 !== fb ? fb : 0, "+"),
              dim: 0 === gb
            })]
          })]
        }), (0, HH.jsxs)("section", {
          children: [(0, HH.jsxs)("h3", {
            children: [Ab("buildAFactory2Game:powerStorage"), (0, HH.jsx)("span", {
              children: VL(mb.baf2PowerCap)
            })]
          }), (ib > 0 || Jb > 0) && (0, HH.jsxs)("ul", {
            children: [ib > 0 && (0, HH.jsx)(RH, {
              item: "Charge Vault",
              label: `${(0,tV.g)(Ab,"Charge Vault")} \xd7${ib}`,
              value: `+${VL(8e3*ib)}`
            }), Jb > 0 && (0, HH.jsx)(RH, {
              item: "Battery Cell",
              label: `${Ab("buildAFactory2Game:powerBatteries")} \xd7${Jb}`,
              value: `+${VL(eb)}`
            })]
          })]
        }), (0, HH.jsxs)("section", {
          children: [(0, HH.jsxs)("h3", {
            children: [Ab("buildAFactory2Game:powerUsing"), (0, HH.jsx)("span", {
              children: Fb(mb.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, HH.jsxs)("ul", {
            children: [0 === ab.length && 0 === xb && 0 === zb && (0, HH.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ab("buildAFactory2Game:powerNoUsers")
            }), ab.map((bb => {
              let [Lb, Qb, Yb, Vb, Hb = 1, Sb] = bb, rb = Qb ? Ab(WH[Hb - 1], {
                name: (0, tV.g)(Ab, Lb)
              }) : (0, tV.g)(Ab, Lb);
              return void 0 !== Sb && (rb = Ab("buildAFactory2Game:powerFarmName", {
                name: rb,
                mob: Ab(nb(Sb))
              })), (0, HH.jsx)(RH, {
                item: Lb,
                label: `${rb} \xd7${Yb}`,
                note: Ab("buildAFactory2Game:powerRunning", {
                  amount: String(Vb)
                }),
                value: Vb > 0 ? Fb(Vb * dH(Lb, Qb, Hb, Sb), "\u2212") : Ab("buildAFactory2Game:powerIdle"),
                dim: 0 === Vb
              }, `${Lb}|${Qb}|${Hb}|${Sb}`)
            })), xb > 0 && (0, HH.jsx)(RH, {
              item: "Charging Pad",
              label: `${(0,tV.g)(Ab,"Charging Pad")} \xd7${xb}`,
              value: Ab("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), zb > 0 && (0, HH.jsx)(RH, {
              item: "Homestead Core",
              label: Ab("buildAFactory2Game:powerCharge"),
              value: Fb(zb, "\u2212")
            }), mb.baf2PowerStarved > 0 && (0, HH.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, HH.jsx)(wV.b, {
                name: "triangle-exclamation"
              }), Ab("buildAFactory2Game:powerStarved", {
                amount: String(mb.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var LS = Qb(6106),
      QS = Qb(1811),
      YS = Qb(39712);
    class VS extends YS.d {}

    function HS(bb, Lb) {
      const Qb = () => {
          const Qb = bb.get();
          if (!Qb || !Lb) return Qb;
          const [Yb, Vb, Hb] = Qb.baf2PowerAt;
          return Yb === Lb[0] && Vb === Lb[1] && Hb === Lb[2] ? Qb : null
        },
        [Vb, Hb] = (0, Yb.useState)(Qb);
      return (0, Yb.useEffect)((() => (Hb(Qb()), bb.subscribe((() => {
        Hb(Qb())
      })))), [bb, ...null !== Lb && void 0 !== Lb ? Lb : []]), Vb
    }

    function SS(bb) {
      return {
        stored: bb.baf2PowerStored,
        cap: bb.baf2PowerCap,
        madePerS: bb.baf2PowerMadePerS,
        usedPerS: bb.baf2PowerUsedPerS
      }
    }

    function rS(bb) {
      let {
        stored: Lb,
        cap: Qb
      } = bb;
      return (0, HH.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, HH.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Lb/Math.max(1,Qb))}%`
          }
        })
      })
    }

    function fS(bb) {
      let {
        figures: Lb,
        labelled: Qb = !1
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = Lb.madePerS - Lb.usedPerS, {
        text: Hb,
        draining: Sb
      } = function(bb, Lb) {
        let {
          stored: Qb,
          cap: Yb,
          madePerS: Vb,
          usedPerS: Hb
        } = Lb;
        const Sb = Vb - Hb;
        return Qb >= Yb ? {
          text: bb("buildAFactory2Game:powerFull"),
          draining: !1
        } : Sb > .05 ? {
          text: bb("buildAFactory2Game:powerFullIn", {
            time: YH(bb, (Yb - Qb) / Sb)
          }),
          draining: !1
        } : Sb < -.05 ? {
          text: bb("buildAFactory2Game:powerEmptyIn", {
            time: YH(bb, Qb / -Sb)
          }),
          draining: !0
        } : {
          text: bb("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Yb, Lb);
      return (0, HH.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, HH.jsx)(rS, {
          stored: Lb.stored,
          cap: Lb.cap
        }), (0, HH.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, HH.jsx)("span", {
            children: Yb(Qb ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: VL(Lb.stored),
              cap: VL(Lb.cap)
            })
          }), (0, HH.jsxs)("span", {
            className: rV()("Baf2PowerNet", {
              Draining: Sb
            }),
            children: [Yb("buildAFactory2Game:powerPerSecond", {
              rate: bH(Math.abs(Vb), Vb < 0 ? "\u2212" : "+")
            }), " \xb7 ", Hb]
          })]
        })]
      })
    }

    function mS(bb) {
      let {
        stored: Lb,
        cap: Qb,
        rates: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)();
      return Yb ? (0, HH.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, HH.jsx)(fS, {
          figures: {
            stored: Lb,
            cap: Qb,
            madePerS: Yb[0],
            usedPerS: Yb[1]
          },
          labelled: !0
        })
      }) : (0, HH.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, HH.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, HH.jsx)(rS, {
            stored: Lb,
            cap: Qb
          }), (0, HH.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, HH.jsx)("span", {
              children: Vb("buildAFactory2Game:powerStoredLabelled", {
                stored: VL(Lb),
                cap: VL(Qb)
              })
            })
          })]
        })
      })
    }

    function AS(bb) {
      let {
        store: Lb,
        close: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = HS(Lb);
      return (0, HH.jsx)(LS.d, {
        close: Qb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Yb("buildAFactory2Game:powerTitle")
              }), (0, HH.jsx)("p", {
                children: Yb("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, HH.jsx)(QS.j, {
              onClick: Qb
            })]
          }), Vb && (0, HH.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, HH.jsx)(fS, {
              figures: SS(Vb)
            }), (0, HH.jsx)(bS, {
              message: Vb
            })]
          })]
        })
      })
    }

    function FS(bb) {
      var Lb;
      let {
        kind: Qb,
        def: Vb,
        QL: Hb,
        power: Sb,
        stored: rb,
        cap: fb
      } = bb;
      const {
        t: mb
      } = (0, FV.F)(), Ab = HS(Sb, Hb), [Fb, wb] = (0, Yb.useState)(!1);
      return (0, HH.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, HH.jsx)(OH, {
          kind: Qb,
          def: Vb,
          input: null,
          tier: null !== (Lb = null === Ab || void 0 === Ab ? void 0 : Ab.baf2PowerTier) && void 0 !== Lb ? Lb : 1
        }), (0, HH.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: mb("buildAFactory2Game:powerTitle")
        }), Ab && (0, HH.jsx)(fS, {
          figures: SS(Ab)
        }), !Ab && (0, HH.jsx)(mS, {
          stored: rb,
          cap: fb,
          rates: null
        }), Ab && (0, HH.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            wb(!Fb)
          },
          "aria-expanded": Fb,
          children: mb(Fb ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Ab && Fb && (0, HH.jsx)(bS, {
          message: Ab
        })]
      })
    }
    class wS {
      constructor(bb) {
        this.sendMessageToServer = bb, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(bb, Lb) {
        this.sendMessageToServer(bb, Lb)
      }
      sendIslandEdit(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Qb, this.send(bb, Lb), this.islandEdits.count
      }
      syncIslandEdits(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Qb
        } = this, Yb = Lb - Qb.lastAtMs < lV.d;
        Qb.count = Yb ? Math.max(Qb.count, bb) : bb
      }
    }
    const XS = (0, Yb.createContext)(null);

    function GS() {
      const bb = (0, Yb.useContext)(XS);
      if (!bb) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return bb
    }

    function TS(bb, Lb) {
      return null !== Lb && void 0 !== Lb ? Lb : 1 === bb
    }

    function kS(bb, Lb) {
      return bb.every((bb => {
        var Qb;
        let [Yb, , Vb] = bb;
        return !TS(Vb, null === (Qb = Lb.get(Yb)) || void 0 === Qb ? void 0 : Qb.SF)
      }))
    }

    function iS(bb, Lb, Qb) {
      if (0 === bb.size) return bb;
      const Yb = new Map(bb);
      for (const [Vb, Hb] of bb) {
        const bb = Lb.find((bb => {
          let [Lb] = bb;
          return Lb === Vb
        }));
        (!bb || Hb.SF === (1 === bb[2]) || Hb.atMs < Qb) && Yb.delete(Vb)
      }
      return Yb
    }

    function aS(bb) {
      var Lb;
      let {
        QL: Qb,
        input: Vb,
        drops: Hb,
        seconds: Sb
      } = bb;
      const {
        t: rb
      } = (0, FV.F)(), fb = GS(), [mb, Ab] = (0, Yb.useState)(new Map);
      (0, Yb.useEffect)((() => {
        Hb && Ab((bb => iS(bb, Hb, Date.now() - lV.d)))
      }), [Hb]), (0, Yb.useEffect)((() => {
        const bb = function(bb, Lb) {
          let Qb = null;
          for (const {
              atMs: Yb
            }
            of bb.values()) Qb = null === Qb ? Yb : Math.min(Qb, Yb);
          return null === Qb ? null : Qb + Lb
        }(mb, lV.d);
        if (null === bb || !Hb) return;
        const Lb = setTimeout((() => {
          Ab((bb => iS(bb, Hb, Date.now() - lV.d)))
        }), Math.max(0, bb - Date.now()) + 1);
        return () => {
          clearTimeout(Lb)
        }
      }), [mb, Hb]);
      const Fb = vb(Vb),
        wb = null !== Fb && null !== Hb && kS(Hb, mb),
        Xb = function(bb, Lb, Qb) {
          return null === bb || null === Lb || kS(Lb, Qb) ? 0 : Db[yb[bb]]
        }(Fb, Hb, mb);
      return (0, HH.jsxs)(XH, {
        title: rb("buildAFactory2Game:farmDropsTitle", {
          seconds: Sb
        }),
        count: null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.length) && void 0 !== Lb ? Lb : 0,
        children: [Xb > 0 && (0, HH.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: rb("buildAFactory2Game:farmDropsPower", {
            power: String(Xb)
          })
        }), (null === Fb || !Hb) && (0, HH.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: rb("buildAFactory2Game:farmDropsEmpty")
        }), wb && (0, HH.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: rb("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Fb && (null === Hb || void 0 === Hb ? void 0 : Hb.map((bb => {
          var Lb;
          let [Yb, Vb, Hb] = bb;
          const Sb = Vb < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Fb = TS(Hb, null === (Lb = mb.get(Yb)) || void 0 === Lb ? void 0 : Lb.SF);
          return (0, HH.jsxs)("li", {
            className: rV()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Fb
            }),
            children: [(0, HH.jsx)(fH, {
              item: Yb,
              amount: 1
            }), (0, HH.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, tV.g)(rb, Yb)
            }), (0, HH.jsx)("span", {
              className: "Baf2FarmRate",
              children: rb(Sb, {
                amount: String(Vb)
              })
            }), (0, HH.jsx)("button", {
              type: "button",
              className: rV()("Baf2FarmToggle SmallTextBold", {
                Kept: Fb
              }),
              "aria-pressed": Fb,
              onClick: () => {
                Ab(new Map(mb).set(Yb, {
                  SF: !Fb,
                  atMs: Date.now()
                })), fb.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Qb[0], Qb[1], Qb[2]],
                  baf2FarmVoidItem: Yb
                })
              },
              children: rb(Fb ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Yb)
        })))]
      })
    }
    var lS;
    const NS = String(null !== (lS = zL.Synthesizer.waterPerOp) && void 0 !== lS ? lS : 0);

    function sS(bb) {
      let {
        QL: Lb,
        taught: Qb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), Hb = GS(), [Sb, rb] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        null !== Sb && Qb === Sb && rb(null)
      }), [Sb, Qb]);
      const fb = null !== Sb && void 0 !== Sb ? Sb : Qb;
      let mb = Vb("buildAFactory2Game:synthPick");
      return null !== fb && (mb = Vb("buildAFactory2Game:synthGrows", {
        name: (0, tV.g)(Vb, fb),
        input: (0, tV.g)(Vb, GL),
        water: NS
      })), (0, HH.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, HH.jsx)("div", {
          className: rV()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === fb
          }),
          children: mb
        }), (0, HH.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: TL.map(((bb, Qb) => {
            const Yb = (0, tV.g)(Vb, bb),
              Sb = bb === fb;
            return (0, HH.jsx)("li", {
              children: (0, HH.jsx)("button", {
                type: "button",
                className: rV()("Baf2SynthTile", {
                  Selected: Sb
                }),
                title: Yb,
                "aria-label": Yb,
                "aria-pressed": Sb,
                onClick: () => {
                  Sb || (rb(bb), Hb.send("baf2Synth", {
                    baf2SynthAt: [Lb[0], Lb[1], Lb[2]],
                    baf2SynthChoice: Qb
                  }))
                },
                children: (0, HH.jsx)(XV.c, {
                  itemName: bb,
                  amount: 0
                })
              })
            }, bb)
          }))
        })]
      })
    }
    const xS = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function zS(bb) {
      let {
        kind: Lb,
        tier: Qb,
        coupled: Yb,
        level: Vb,
        slot: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), fb = YL(gL);
      if (!Yb && null !== Qb && Qb < fb) return (0, HH.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, HH.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, HH.jsx)(wV.b, {
            name: "lock"
          })
        }), (0, HH.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Sb("buildAFactory2Game:upgradeLocked")
        }), (0, HH.jsx)("span", {
          className: "Baf2TierTag",
          children: Sb("buildAFactory2Game:tierTag", {
            tier: String(fb)
          })
        })]
      });
      const mb = function(bb, Lb) {
          if (rb() && "Crusher" !== bb && null !== Lb) {
            if (PS(eL, Lb)) return {
              item: eL,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (PS(JL, Lb)) return {
              item: JL,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: gL,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Lb, Qb),
        Ab = Sb(Yb ? xS[Vb - 1] : mb.emptyKey),
        Fb = null !== Qb ? function(bb, Lb, Qb, Yb) {
          if (!rb() || !Qb || "Crusher" === bb || Lb < 10) return null;
          const Vb = YL(eL);
          if (Yb < 3 && Vb > 1 && (2 === Yb || Lb >= Vb)) return {
            tier: Vb,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Hb = YL(JL);
          if (1 === Yb && Hb > 1) return {
            tier: Hb,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Lb, Qb, Yb, Vb) : null;
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2UpgradeSocket", {
          Fitted: Yb
        }),
        children: [(0, HH.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Yb && Hb, !Yb && (0, HH.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, HH.jsx)(XV.c, {
              itemName: mb.item,
              amount: 0
            })
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, HH.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Sb("buildAFactory2Game:upgradeTitle")
          }), (0, HH.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ab
          }), Yb && Vb >= 2 && "Crusher" === Lb && (0, HH.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Sb("buildAFactory2Game:couplerCrusherHint")
          }), Fb && null !== Qb && Qb < Fb.tier && (0, HH.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, HH.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, HH.jsx)(wV.b, {
                name: "lock"
              })
            }), Sb(Fb.lockedKey), (0, HH.jsx)("span", {
              className: "Baf2TierTag",
              children: Sb("buildAFactory2Game:tierTag", {
                tier: String(Fb.tier)
              })
            })]
          }), Fb && null !== Qb && Qb >= Fb.tier && (0, HH.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Sb(Fb.nextKey)
          })]
        })]
      })
    }

    function PS(bb, Lb) {
      const Qb = YL(bb);
      return Qb > 1 && Lb >= Qb
    }
    var gS = Qb(40555);
    const JS = (0, HL.H)(zL.Condenser, zL.Condenser.fluidMade),
      eS = .05;
    class KS extends YS.d {}

    function pS(bb) {
      return bH(bb, "")
    }

    function MS(bb, Lb, Qb) {
      return bb(Lb ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Qb
      })
    }

    function oS(bb, Lb, Qb, Yb) {
      return Qb <= eS && Yb <= eS ? null : Yb <= eS || Qb <= eS ? MS(bb, Lb, Yb <= eS ? bH(Qb, "+") : bH(Yb, "\u2212")) : bb(Lb ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: pS(Qb),
        used: pS(Yb)
      })
    }

    function jS(bb, Lb) {
      return Math.min(100, 100 * bb / Math.max(1, Lb))
    }

    function IS(bb) {
      let {
        stored: Lb,
        cap: Qb,
        netPerS: Yb,
        rates: Vb,
        cryo: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), rb = function(bb, Lb, Qb, Yb) {
        return Qb <= 0 ? bb("buildAFactory2Game:waterNoStorage") : Lb >= Qb ? bb("buildAFactory2Game:powerFull") : Yb > eS ? bb("buildAFactory2Game:powerFullIn", {
          time: YH(bb, (Qb - Lb) / Yb)
        }) : Yb < -.05 ? Lb <= 0 ? bb("buildAFactory2Game:waterEmpty") : bb("buildAFactory2Game:powerEmptyIn", {
          time: YH(bb, Lb / -Yb)
        }) : bb("buildAFactory2Game:powerSteady")
      }(Sb, Lb, Qb, Yb), fb = Qb > 0 && Lb < Qb && Math.abs(Yb) <= eS, mb = Sb(Hb ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Ab = null !== Vb ? `${Vb} \xb7 ${rb}` : fb ? mb : `${mb} \xb7 ${rb}`;
      return (0, HH.jsxs)(HH.Fragment, {
        children: [(0, HH.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, HH.jsx)("div", {
            style: {
              width: `${jS(Lb,Qb)}%`
            }
          })
        }), (0, HH.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, HH.jsx)("span", {
            children: Qb > 0 && Sb("buildAFactory2Game:powerStored", {
              stored: (0, HL.Q)(Lb),
              cap: (0, HL.Q)(Qb)
            })
          }), (0, HH.jsx)("span", {
            className: rV()("Baf2WaterNet", {
              Draining: Yb < -.05
            }),
            children: Ab
          })]
        })]
      })
    }

    function ES(bb) {
      let {
        water: Lb,
        at: Qb,
        side: Yb = null
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), Hb = GS(), [Sb, rb, fb] = Lb;
      return (0, HH.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, HH.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Vb(null === Yb ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Yb}`)
          }), (0, HH.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Hb.send(HL.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Qb[0], Qb[1], Qb[2]],
                baf2WaterOpenCryo: "cryoOut" === Yb
              })
            },
            children: Vb("buildAFactory2Game:waterDetails")
          })]
        }), (0, HH.jsx)(IS, {
          stored: Sb,
          cap: rb,
          netPerS: fb,
          rates: MS(Vb, "cryoOut" === Yb, bH(Math.abs(fb), fb < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Yb
        })]
      })
    }

    function OS(bb, Lb) {
      var Qb, Yb, Vb;
      const Hb = !0 === Lb.baf2WaterCryo,
        Sb = null !== (Qb = null === (Yb = Lb.baf2WaterMakers.find((bb => bb[0] === (Hb ? HL.c : "Condenser")))) || void 0 === Yb ? void 0 : Yb[1]) && void 0 !== Qb ? Qb : 0,
        rb = [],
        fb = (Lb, Qb, Yb) => {
          Lb > 0 && rb.push(bb(1 === Lb ? Qb : Yb, {
            count: String(Lb)
          }))
        };
      return Hb ? fb(Sb, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : fb(Sb, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), fb(null !== (Vb = Lb.baf2WaterPipes) && void 0 !== Vb ? Vb : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), fb(Lb.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), rb.join(" \xb7 ")
    }

    function BS(bb, Lb) {
      if (!0 === Lb.baf2WaterCryo) return function(bb, Lb) {
        const Qb = zL[HL.c];
        switch (Lb.baf2WaterThis) {
          case "pipe":
            return {
              text: bb("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: bb("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Yb;
            const [Vb, Hb] = null !== (Yb = Lb.baf2WaterThisRates) && void 0 !== Yb ? Yb : [(0, HL.H)(Qb, Qb.cryoMade), (0, HL.H)(Qb, Qb.powerPerOp)];
            return !0 === Lb.baf2WaterDriven ? {
              text: bb("buildAFactory2Game:cryoThisMixerDriven", {
                rate: pS(Vb)
              }),
              bad: !1
            } : {
              text: bb("buildAFactory2Game:cryoThisMixer", {
                rate: pS(Vb),
                power: pS(Hb)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: bb("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(bb, Lb);
      const Qb = !0 === Lb.baf2WaterDriven,
        Yb = zL.Condenser;
      switch (Lb.baf2WaterThis) {
        case "pipe":
          return {
            text: bb("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: bb("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: bb("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: bb("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: bb("buildAFactory2Game:waterThisTank", {
              tank: (0, HL.Q)(HL.t),
              cap: (0, HL.Q)(Lb.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Vb;
          const [Hb, Sb] = null !== (Vb = Lb.baf2WaterThisRates) && void 0 !== Vb ? Vb : [JS, (0, HL.H)(Yb, Yb.powerPerOp)];
          return Qb ? {
            text: bb("buildAFactory2Game:waterThisCondenserDriven", {
              rate: pS(Hb)
            }),
            bad: !1
          } : {
            text: bb("buildAFactory2Game:waterThisCondenser", {
              rate: pS(Hb),
              power: pS(Sb)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: bb("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function hS(bb, Lb) {
      const Qb = Lb.baf2WaterMakers.some((bb => !0 === bb[5]));
      if (!0 === Lb.baf2WaterCryo) {
        const Yb = Lb.baf2WaterUsedPerS - Lb.baf2WaterMadePerS,
          Vb = Qb || Yb <= eS ? 0 : (0, HL.F)(Yb);
        return 0 === Vb ? null : Vb > 1 ? bb("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Vb)
        }) : bb("buildAFactory2Game:cryoNextOne")
      }
      const Yb = Qb ? null : function(bb, Lb) {
        const Qb = Lb - bb;
        return Qb <= eS ? null : Math.ceil(Qb / JS)
      }(Lb.baf2WaterMadePerS, Lb.baf2WaterUsedPerS);
      return null === Yb ? null : Yb > 1 ? bb("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Yb)
      }) : bb("buildAFactory2Game:waterNextOne")
    }

    function tS(bb) {
      let {
        item: Lb,
        label: Qb,
        note: Yb,
        value: Vb,
        dim: Hb,
        bad: Sb
      } = bb;
      return (0, HH.jsxs)("li", {
        className: rV()("Baf2WaterRow", {
          Dim: Hb,
          Bad: Sb
        }),
        children: [(0, HH.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, HH.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, HH.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Qb
          }), Yb && (0, HH.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Yb
          })]
        }), (0, HH.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Vb
        })]
      })
    }

    function CS(bb) {
      return gS.n[bb] ? bb : "Reactor Port"
    }

    function qS(bb) {
      let {
        message: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), Yb = !0 === Lb.baf2WaterCryo, Vb = (bb, Lb) => MS(Qb, Yb, bH(bb, Lb));
      return (0, HH.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, HH.jsxs)("section", {
          children: [(0, HH.jsxs)("h3", {
            children: [Qb("buildAFactory2Game:waterMakes"), (0, HH.jsx)("span", {
              children: Vb(Lb.baf2WaterMadePerS, "+")
            })]
          }), (0, HH.jsxs)("ul", {
            children: [0 === Lb.baf2WaterMakers.length && (0, HH.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Qb(Yb ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Lb.baf2WaterMakers.map((bb => {
              let [Lb, Yb, Hb, Sb, rb, fb] = bb;
              const mb = Qb("buildAFactory2Game:powerRunning", {
                amount: String(Hb)
              });
              let Ab = rb > 0 ? Qb("buildAFactory2Game:waterMakerPower", {
                running: mb,
                power: pS(rb)
              }) : mb;
              return fb && (Ab = Qb(0 === Hb && Sb <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, HH.jsx)(tS, {
                item: Lb,
                label: `${(0,tV.g)(Qb,Lb)} \xd7${Yb}`,
                note: Ab,
                value: Hb > 0 || fb && Sb > 0 ? Vb(Sb, "+") : Qb("buildAFactory2Game:powerIdle"),
                dim: 0 === Hb && !fb,
                bad: fb
              }, Lb)
            }))]
          })]
        }), (0, HH.jsxs)("section", {
          children: [(0, HH.jsxs)("h3", {
            children: [Qb("buildAFactory2Game:waterUses"), (0, HH.jsx)("span", {
              children: Vb(Lb.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, HH.jsxs)("ul", {
            children: [0 === Lb.baf2WaterUsers.length && (0, HH.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Qb(Yb ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Lb.baf2WaterUsers.map((bb => {
              let [Lb, Yb, Hb, Sb] = bb;
              const rb = gS.n[Lb] ? (0, tV.g)(Qb, Lb) : Lb;
              return (0, HH.jsx)(tS, {
                item: CS(Lb),
                label: Yb > 1 ? `${rb} \xd7${Yb}` : rb,
                note: Sb ? Qb("buildAFactory2Game:waterPortFirst") : void 0,
                value: Hb > 0 ? Vb(Hb, "\u2212") : Qb("buildAFactory2Game:powerIdle"),
                dim: 0 === Hb
              }, Lb)
            }))]
          })]
        })]
      })
    }

    function uS(bb) {
      var Lb, Qb, Yb, Vb, Hb;
      let {
        store: Sb,
        close: rb
      } = bb;
      const {
        t: fb
      } = (0, FV.F)(), mb = (0, YS.f)(Sb), Ab = null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.baf2WaterStored) && void 0 !== Lb ? Lb : 0, Fb = null !== (Qb = null === mb || void 0 === mb ? void 0 : mb.baf2WaterCap) && void 0 !== Qb ? Qb : 0, wb = null !== (Yb = null === mb || void 0 === mb ? void 0 : mb.baf2WaterMadePerS) && void 0 !== Yb ? Yb : 0, Xb = null !== (Vb = null === mb || void 0 === mb ? void 0 : mb.baf2WaterUsedPerS) && void 0 !== Vb ? Vb : 0, Gb = null !== (Hb = null === mb || void 0 === mb ? void 0 : mb.baf2WaterNetPerS) && void 0 !== Hb ? Hb : wb - Xb, Tb = mb && BS(fb, mb), kb = mb && hS(fb, mb), ib = !0 === (null === mb || void 0 === mb ? void 0 : mb.baf2WaterCryo);
      return (0, HH.jsx)(LS.d, {
        close: rb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== mb && Fb <= 0 ? (0, HH.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, HH.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, HH.jsx)(XV.c, {
                  itemName: ib ? VQ.h : HL.l,
                  amount: 0
                })
              }), (0, HH.jsxs)("div", {
                children: [(0, HH.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: fb(ib ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), mb && (0, HH.jsx)("p", {
                  children: OS(fb, mb)
                })]
              })]
            }), (0, HH.jsx)(QS.j, {
              onClick: rb
            })]
          }), mb && Tb && (0, HH.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, HH.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, HH.jsx)(IS, {
                stored: Ab,
                cap: Fb,
                netPerS: Gb,
                cryo: ib,
                rates: oS(fb, ib, wb, Xb)
              })
            }), (0, HH.jsx)("div", {
              className: rV()("Baf2WaterThis", {
                Bad: Tb.bad
              }),
              children: Tb.text
            }), mb.baf2WaterDriven && (0, HH.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, HH.jsx)(wV.b, {
                name: "bolt"
              }), fb(ib ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), kb && (0, HH.jsx)("p", {
              className: "Baf2WaterNext",
              children: kb
            }), (0, HH.jsx)(qS, {
              message: mb
            })]
          })]
        })
      })
    }

    function cS(bb) {
      let {
        requests: Lb,
        children: Qb
      } = bb;
      return (0, HH.jsx)(XS.Provider, {
        value: Lb,
        children: (0, HH.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: bb => {
            bb.repeat && "Enter" === bb.key && (bb.preventDefault(), bb.stopPropagation())
          },
          children: Qb
        })
      })
    }
    class yS {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(bb, Lb) {
        const Qb = this.get(bb);
        Qb && null === Lb.opLeftMs && null === Lb.fuelLeftMs && Lb.status === Qb.status ? Lb = {
          ...Lb,
          opLeftMs: Qb.opLeftMs,
          fuelLeftMs: Qb.fuelLeftMs,
          burning: Qb.burning
        } : this.updates++, this.pos = bb, this.view = Lb;
        for (const Yb of this.listeners) Yb()
      }
      get(bb) {
        return null !== this.pos && this.pos[0] === bb[0] && this.pos[1] === bb[1] && this.pos[2] === bb[2] ? this.view : null
      }
      forget(bb) {
        null !== this.get(bb) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function WS(bb, Lb, Qb, Yb) {
      return "noFuel" === Lb && Yb && !UL(zL[bb]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Lb && !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Lb && !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Lb && !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Lb && !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : DS(Lb, Qb) ? "buildAFactory2Game:machineStatus_noInputShort" : function(bb, Lb) {
        const Qb = zL[bb];
        if ("noFuel" === Lb && void 0 !== Qb.fuels) return UL(Qb) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Qb.mobFarm && ("noInput" === Lb || "badInput" === Lb)) return `buildAFactory2Game:machineStatus_${Lb}MobFarm`;
        if ("outputFull" === Lb && (void 0 !== Qb.table || Qb.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Lb && OL(Qb)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Qb.cryoMade && ("noInput" === Lb || "noOutlet" === Lb || "fluidFull" === Lb)) return `buildAFactory2Game:machineStatus_${Lb}Mixer`;
        return `buildAFactory2Game:machineStatus_${Lb}`
      }(bb, Lb)
    }

    function DS(bb, Lb) {
      return "noInput" === bb && null !== Lb && void 0 !== Lb && Lb.input && Lb.inputShort ? {
        input: Lb.input,
        short: Lb.inputShort
      } : null
    }

    function US(bb) {
      return fV(bb) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== bb.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function ZS(bb) {
      const Lb = (0, ub.xe)(bb);
      return `Baf2Pane Baf2Pane${Lb.charAt(0).toUpperCase()}${Lb.slice(1)}`
    }

    function nS(bb, Lb) {
      const [Qb, Vb] = (0, Yb.useState)((() => bb.get(Lb)));
      return (0, Yb.useEffect)((() => {
        Vb(bb.get(Lb));
        const Qb = bb.subscribe((() => {
          Vb(bb.get(Lb))
        }));
        return () => {
          Qb(), bb.forget(Lb)
        }
      }), [bb, ...Lb]), Qb
    }

    function vS(bb, Lb, Qb, Yb) {
      const Vb = zL[bb],
        Hb = Lb && Vb.couplable ? oL(Vb, Qb) : Vb,
        Sb = null !== Yb && yL(Hb) ? function(bb, Lb) {
          var Qb;
          return null !== (Qb = null !== Lb && yL(bb) ? vL[Lb] : void 0) && void 0 !== Qb ? Qb : bb.opMs
        }(Hb, RL(Yb)) : Hb.opMs;
      return Sb === Hb.opMs ? Hb : {
        ...Hb,
        opMs: Sb
      }
    }

    function RS(bb) {
      let {
        running: Lb,
        opMs: Qb,
        opLeftMs: Yb,
        updateCount: Vb
      } = bb;
      return (0, HH.jsx)("div", {
        className: rV()("Baf2MachineProgress", {
          Running: Lb
        }),
        children: (0, HH.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Qb / 1e3 + "s",
            animationDelay: null === Yb ? void 0 : (Yb - Qb) / 1e3 + "s"
          }
        }, Vb)
      })
    }

    function dS(bb) {
      let {
        running: Lb,
        leftMs: Qb,
        periodMs: Yb,
        updateCount: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), Sb = Math.min(Math.max(null !== Qb && void 0 !== Qb ? Qb : 0, 0), Yb), rb = Lb && Sb > 0, fb = Hb("buildAFactory2Game:machineBarFuel");
      return (0, HH.jsx)("div", {
        className: rV()("Baf2FuelBurn", {
          Draining: rb
        }),
        role: "img",
        title: fb,
        "aria-label": fb,
        children: (0, HH.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: rb ? {
            animationDuration: Yb / 1e3 + "s",
            animationDelay: (Sb - Yb) / 1e3 + "s"
          } : {
            transform: `scaleY(${Sb/Yb})`
          }
        }, Vb)
      })
    }

    function br(bb, Lb, Qb) {
      let [Yb, Vb] = Qb;
      const Hb = 1 !== Yb ? AV(Lb) : null;
      return {
        amount: Yb,
        have: Vb,
        item: bb(Hb || (0, tV.d)(Lb))
      }
    }

    function Lr(bb) {
      return yL(bb) ? "buildAFactory2Game:machineBarMining" : WL(bb) ? "buildAFactory2Game:machineBarCutting" : void 0 !== bb.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Qr(bb) {
      var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb;
      let {
        kind: Nb,
        QL: sb,
        store: xb,
        power: zb,
        renderSlot: Pb
      } = bb;
      const {
        t: gb
      } = (0, FV.F)(), Jb = nS(xb, sb), eb = zL[Nb], Kb = null !== (Lb = null === Jb || void 0 === Jb ? void 0 : Jb.coupled) && void 0 !== Lb && Lb, pb = null !== (Qb = null === Jb || void 0 === Jb ? void 0 : Jb.couplerLevel) && void 0 !== Qb ? Qb : 1, Mb = vS(Nb, Kb, pb, null !== (Yb = null === Jb || void 0 === Jb || null === (Vb = Jb.dug) || void 0 === Vb ? void 0 : Vb.item) && void 0 !== Yb ? Yb : null), ob = null !== (Hb = null === Jb || void 0 === Jb ? void 0 : Jb.status) && void 0 !== Hb ? Hb : null, jb = null !== (Sb = null === Jb || void 0 === Jb ? void 0 : Jb.power) && void 0 !== Sb ? Sb : null, Ib = null !== (rb = null === Jb || void 0 === Jb ? void 0 : Jb.opLeftMs) && void 0 !== rb ? rb : null, Eb = null !== (fb = null === Jb || void 0 === Jb ? void 0 : Jb.dug) && void 0 !== fb ? fb : null, Ob = null !== Eb && yL(eb) ? vL[null !== (mb = RL(Eb.item)) && void 0 !== mb ? mb : ""] : void 0, Bb = void 0 === Ob ? null : 6e4 / Ob, hb = null !== (Ab = null === Jb || void 0 === Jb ? void 0 : Jb.powerCap) && void 0 !== Ab ? Ab : 4e3, tb = null !== (Fb = null === Jb || void 0 === Jb ? void 0 : Jb.tier) && void 0 !== Fb ? Fb : null, Cb = void 0 !== Mb.powerMade, qb = null !== eb.fuelSlot ? Pb(eb.fuelSlot) : null, ub = ML(eb), cb = !Kb && !0 === (null === Jb || void 0 === Jb ? void 0 : Jb.fuelFed), yb = !Kb && !0 === (null === Jb || void 0 === Jb ? void 0 : Jb.fuelFeeds), Wb = null !== eb.fuelSlot && !Kb, Db = null !== (wb = null === Jb || void 0 === Jb ? void 0 : Jb.fuelLeftMs) && void 0 !== wb ? wb : null, Ub = function(bb, Lb, Qb) {
        var Yb;
        const Vb = null === Lb ? void 0 : ZL[Lb];
        return Math.max(null !== (Yb = null !== Vb && void 0 !== Vb ? Vb : Qb) && void 0 !== Yb ? Yb : 0, bb.opMs)
      }(Mb, null !== (Xb = null === Jb || void 0 === Jb ? void 0 : Jb.burning) && void 0 !== Xb ? Xb : null, Db), Zb = null !== (Gb = null === Jb || void 0 === Jb ? void 0 : Jb.fuelKeep) && void 0 !== Gb ? Gb : null, nb = null === ob ? null : WS(Nb, ob, Jb, cb), vb = null === ob ? null : DS(ob, Jb);
      return (0, HH.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, HH.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: gb((0, tV.d)(Nb))
          }), Eb && (0, HH.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [gb("Tree Cutter" === Nb ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, HH.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, HH.jsx)(XV.c, {
                itemName: Eb.item,
                amount: 0
              })
            }), (0, HH.jsx)(GV.d, {
              text: Eb.name
            })]
          }), null !== Bb && (0, HH.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: gb("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Bb)
            })
          }), (null === Jb || void 0 === Jb ? void 0 : Jb.field) && (0, HH.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, HH.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, HH.jsx)(XV.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), gb("buildAFactory2Game:machineField", {
              planted: String(Jb.field[0]),
              ripe: String(Jb.field[1])
            })]
          }), (0, HH.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, HH.jsxs)("div", {
              className: rV()("Baf2MachineColumn", {
                Baf2Burns: Wb
              }),
              children: [null !== Mb.inputSlot && (0, HH.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, HH.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gb(US(Mb))
                }), Pb(Mb.inputSlot)]
              }), null !== eb.fuelSlot && !Kb && (0, HH.jsxs)("div", {
                className: rV()("Baf2MachineSlot", {
                  Baf2FuelFed: cb
                }),
                children: [(0, HH.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [cb && (0, HH.jsx)(wV.b, {
                    name: "fire"
                  }), gb("buildAFactory2Game:machineFuel")]
                }), (0, HH.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, HH.jsx)(dS, {
                    running: "running" === ob,
                    leftMs: Db,
                    periodMs: Ub,
                    updateCount: xb.updateCount
                  }), qb]
                })]
              }), null !== eb.fuelSlot && Kb && (0, HH.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, HH.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gb("buildAFactory2Game:machineFuel")
                }), (0, HH.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: gb("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": gb("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, HH.jsx)(wV.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, HH.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, HH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gb(Lr(Mb))
              }), (0, HH.jsx)(RS, {
                running: "running" === ob,
                opMs: Mb.opMs,
                opLeftMs: Ib,
                updateCount: xb.updateCount
              })]
            }), Mb.outputSlots.length > 0 && (0, HH.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, HH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gb("buildAFactory2Game:machineOutput")
              }), (0, HH.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Mb.outputSlots.map((bb => (0, HH.jsx)("div", {
                  children: Pb(bb)
                }, bb)))
              })]
            }), null !== jb && Cb && (0, HH.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, HH.jsx)("div", {
                style: {
                  height: 100 * jb / hb + "%"
                }
              })
            })]
          }), Wb && null !== Zb && (0, HH.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, HH.jsx)(wV.b, {
              name: "arrows-rotate"
            }), gb(WL(Mb) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Zb)
            })]
          }), (cb || yb) && (0, HH.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, HH.jsx)(wV.b, {
              name: "fire"
            }), gb(cb ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), eb.couplable && (0, HH.jsx)(zS, {
            kind: Nb,
            tier: tb,
            coupled: Kb,
            level: pb,
            slot: ub === eb.fuelSlot ? qb : null !== ub ? Pb(ub) : null
          }), null !== jb && !Cb && !0 === (null === Jb || void 0 === Jb ? void 0 : Jb.reactorPowered) && (0, HH.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: gb("buildAFactory2Game:machineReactorPowered")
          }), null !== jb && !Cb && !0 !== (null === Jb || void 0 === Jb ? void 0 : Jb.reactorPowered) && (0, HH.jsx)(mS, {
            stored: jb,
            cap: hb,
            rates: null !== (Tb = null === Jb || void 0 === Jb ? void 0 : Jb.powerRates) && void 0 !== Tb ? Tb : null
          }), (null === Jb || void 0 === Jb ? void 0 : Jb.water) && (0, HH.jsx)(ES, {
            water: Jb.water,
            at: sb,
            side: Jb.cryo ? "waterIn" : null
          }), (null === Jb || void 0 === Jb ? void 0 : Jb.cryo) && (0, HH.jsx)(ES, {
            water: Jb.cryo,
            at: sb,
            side: "cryoOut"
          }), null !== Jb && void 0 !== Jb && Jb.inertCoupler ? (0, HH.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: gb("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, tV.g)(gb, Jb.inertCoupler)
            })
          }) : null !== nb && (0, HH.jsx)("div", {
            className: rV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ob
            }),
            children: gb(nb, vb ? br(gb, vb.input, vb.short) : void 0)
          })]
        }), (0, HH.jsxs)("div", {
          className: rV()("Baf2MachineSide", {
            Baf2SynthSide: OL(eb)
          }),
          children: [OL(eb) && (0, HH.jsx)(sS, {
            QL: sb,
            taught: null !== (kb = null === Jb || void 0 === Jb ? void 0 : Jb.taught) && void 0 !== kb ? kb : null
          }, sb.join(",")), Cb && (0, HH.jsx)(FS, {
            kind: Nb,
            def: Mb,
            QL: sb,
            power: zb,
            stored: null !== jb && void 0 !== jb ? jb : 0,
            cap: hb
          }), Rb(eb) && (0, HH.jsx)(aS, {
            QL: sb,
            input: null !== (ib = null === Jb || void 0 === Jb ? void 0 : Jb.input) && void 0 !== ib ? ib : null,
            drops: null !== (ab = null === Jb || void 0 === Jb ? void 0 : Jb.farm) && void 0 !== ab ? ab : null,
            seconds: String(Mb.opMs / 1e3)
          }), !Cb && !Rb(eb) && !OL(eb) && (0, HH.jsx)(OH, {
            kind: Nb,
            def: Mb,
            input: null !== (lb = null === Jb || void 0 === Jb ? void 0 : Jb.input) && void 0 !== lb ? lb : null,
            tier: null !== tb && void 0 !== tb ? tb : 1,
            noSeeds: !0 === (null === Jb || void 0 === Jb ? void 0 : Jb.noSeeds)
          })]
        })]
      })
    }

    function Yr(bb, Lb, Qb, Yb) {
      var Vb;
      const Hb = zL[bb],
        Sb = [Hb.inputSlot, Hb.fuelSlot, ...null !== (Vb = Hb.inputSlots) && void 0 !== Vb ? Vb : []].filter((bb => null !== bb));
      return {
        render: Vb => {
          let {
            QL: Hb,
            renderSlot: Sb
          } = Vb;
          return (0, HH.jsx)(cS, {
            requests: Yb,
            children: (0, HH.jsx)(Qr, {
              kind: bb,
              QL: Hb,
              store: Lb,
              power: Qb,
              renderSlot: Sb
            })
          })
        },
        quickMoveRange: Sb.length > 0 ? [Math.min(...Sb), Math.max(...Sb) + 1] : [0, 0],
        className: ZS(bb)
      }
    }
    const Vr = "Assembler";

    function Hr(bb) {
      var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
      let {
        QL: Ab,
        store: Fb,
        renderSlot: wb
      } = bb;
      const {
        t: Xb
      } = (0, FV.F)(), Gb = nS(Fb, Ab), Tb = null !== (Lb = null === Gb || void 0 === Gb ? void 0 : Gb.tier) && void 0 !== Lb ? Lb : 1, kb = null !== (Qb = null === Gb || void 0 === Gb ? void 0 : Gb.taught) && void 0 !== Qb ? Qb : null, ib = CL(Vr, {
        coupled: !1,
        taught: kb
      }), ab = null !== (Yb = ib.bench) && void 0 !== Yb ? Yb : null, lb = null !== (Vb = null === Gb || void 0 === Gb ? void 0 : Gb.status) && void 0 !== Vb ? Vb : null, Nb = null !== (Hb = null === Gb || void 0 === Gb ? void 0 : Gb.power) && void 0 !== Hb ? Hb : null, sb = null !== (Sb = null === Gb || void 0 === Gb ? void 0 : Gb.powerCap) && void 0 !== Sb ? Sb : 4e3;
      return (0, HH.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, HH.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Xb((0, tV.d)(Vr))
          }), ab && (0, HH.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Xb("buildAFactory2Game:benchMakes"), (0, HH.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, HH.jsx)(XV.c, {
                itemName: ab.output,
                amount: 0
              })
            }), (null === Gb || void 0 === Gb ? void 0 : Gb.taughtName) && (0, HH.jsx)(GV.d, {
              text: Gb.taughtName
            }), ab.outputAmount > 1 && (0, HH.jsxs)("span", {
              children: ["\xd7", ab.outputAmount]
            })]
          }), !ab && (0, HH.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Xb("buildAFactory2Game:benchTeachHint")
          }), (0, HH.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, HH.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (rb = ib.inputSlots) && void 0 !== rb ? rb : []).map(((bb, Lb) => {
                const Qb = null === ab || void 0 === ab ? void 0 : ab.inputs[Lb];
                return (0, HH.jsxs)("div", {
                  className: rV()("Baf2BenchInput", {
                    Spare: !Qb
                  }),
                  children: [(0, HH.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [wb(bb), Qb && (0, HH.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, HH.jsx)(XV.c, {
                        itemName: Qb.item,
                        amount: 0
                      })
                    })]
                  }), (0, HH.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Qb ? `\xd7${Qb.amount}` : "\xa0"
                  })]
                }, bb)
              }))
            }), (0, HH.jsx)(RS, {
              running: "running" === lb,
              opMs: ib.opMs,
              opLeftMs: null !== (fb = null === Gb || void 0 === Gb ? void 0 : Gb.opLeftMs) && void 0 !== fb ? fb : null,
              updateCount: Fb.updateCount
            }), (0, HH.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, HH.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Xb("buildAFactory2Game:machineOutput")
              }), (0, HH.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ib.outputSlots.map((bb => (0, HH.jsx)("div", {
                  children: wb(bb)
                }, bb)))
              })]
            })]
          }), null !== Nb && (0, HH.jsx)(mS, {
            stored: Nb,
            cap: sb,
            rates: null !== (mb = null === Gb || void 0 === Gb ? void 0 : Gb.powerRates) && void 0 !== mb ? mb : null
          }), null !== lb && (0, HH.jsx)("div", {
            className: rV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== lb
            }),
            children: Xb(WS(Vr, lb, Gb, !1))
          }), ab && ab.inputs.length > 1 && (0, HH.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Xb("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, HH.jsx)(hH, {
            taught: kb,
            tier: Tb
          }), ab && (0, HH.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Xb("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Sr(bb) {
      var Lb;
      const Qb = null !== (Lb = zL[Vr].inputSlots) && void 0 !== Lb ? Lb : [];
      return {
        render: Lb => {
          let {
            QL: Qb,
            renderSlot: Yb
          } = Lb;
          return (0, HH.jsx)(Hr, {
            QL: Qb,
            store: bb,
            renderSlot: Yb
          })
        },
        quickMoveRange: [Math.min(...Qb), Math.max(...Qb) + 1],
        className: ZS(Vr)
      }
    }
    var rr = Qb(111),
      fr = Qb(1400),
      mr = Qb(3524);
    const Ar = 600,
      Fr = .5,
      wr = 4,
      Xr = 1200,
      Gr = 140,
      Tr = 100,
      kr = 32,
      ir = 16,
      ar = 100.5,
      lr = 90,
      Nr = 1.5,
      sr = 50;

    function xr(bb) {
      switch (NQ(bb)) {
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
    const zr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Pr(bb) {
      const Lb = Math.ceil(60 * bb / Tr);
      return {
        fuel: Math.max(kr, Lb),
        waste: Math.max(ir, Lb)
      }
    }

    function gr(bb, Lb, Qb) {
      const [Yb, Vb, Hb] = [bb - 2, Lb - 2, Qb - 2];
      return 2 * (Yb * Vb + Vb * Hb + Hb * Yb) * Gr
    }

    function Jr(bb, Lb, Qb) {
      return Math.max(0, bb - 2) * Math.max(0, Lb - 2) * Math.max(0, Qb - 2)
    }

    function er(bb, Lb) {
      const [Qb, Yb, Vb] = bb, Hb = Qb * Yb * Vb, Sb = new Float32Array(Hb);
      let rb = 0,
        fb = 0,
        mb = 0,
        Ab = 0,
        Fb = 0;
      const wb = (bb, Hb, Sb) => bb < 0 || bb >= Qb || Hb < 0 || Hb >= Yb || Sb < 0 || Sb >= Vb ? 0 : Lb[(Hb * Vb + Sb) * Qb + bb];
      for (let kb = 0; kb < Yb; kb++)
        for (let bb = 0; bb < Vb; bb++)
          for (let Yb = 0; Yb < Qb; Yb++) {
            const Hb = (kb * Vb + bb) * Qb + Yb,
              Xb = Lb[Hb];
            if (1 === Xb) {
              rb++;
              let Lb = 0;
              for (const [Qb, Vb, Hb] of zr) {
                const Sb = wb(Yb + Qb, kb + Vb, bb + Hb);
                1 !== Sb && 2 !== Sb || Lb++
              }
              Sb[Hb] = Ar * (1 + Fr * Math.min(Lb, wr)), Ab += Sb[Hb]
            } else if (2 === Xb) fb++;
            else if (3 === Xb) {
              mb++;
              zr.some((Lb => {
                let [Qb, Vb, Hb] = Lb;
                return 1 === wb(Yb + Qb, kb + Vb, bb + Hb)
              })) && (Fb += Xr)
            }
          }
      const Xb = gr(Qb + 2, Yb + 2, Vb + 2),
        Gb = Math.min(Ab, Fb, Xb),
        Tb = rb > 0 ? Ab * Tr / rb : 0;
      return {
        rods: rb,
        graphite: fb,
        channels: mb,
        fuelHeat: Ab,
        cooling: Fb,
        size: Xb,
        max: Gb,
        vol: Hb,
        powerPerUnit: Tb,
        pelletsPerMin: Tb > 0 ? Gb / Tb * 60 : 0,
        waterPerS: Gb * HL.s,
        rodHeat: Sb
      }
    }
    const Kr = 0,
      pr = 1,
      Mr = 6,
      or = 7,
      jr = 8;

    function Ir(bb, Lb) {
      const [Qb, Yb, Vb] = bb, Hb = new Uint8Array(Qb * Yb * Vb), Sb = (bb, Hb, Sb) => bb < 0 || bb >= Qb || Hb < 0 || Hb >= Yb || Sb < 0 || Sb >= Vb ? 0 : Lb[(Hb * Vb + Sb) * Qb + bb];
      for (let rb = 0; rb < Yb; rb++)
        for (let bb = 0; bb < Vb; bb++)
          for (let Yb = 0; Yb < Qb; Yb++) {
            const fb = (rb * Vb + bb) * Qb + Yb,
              mb = Lb[fb];
            if (1 === mb) {
              let Lb = 0;
              for (const [Qb, Vb, Hb] of zr) {
                const fb = Sb(Yb + Qb, rb + Vb, bb + Hb);
                Lb += 1 === fb || 2 === fb ? 1 : 0
              }
              Hb[fb] = pr + Math.min(Lb, wr)
            } else if (3 === mb) {
              const Lb = zr.some((Lb => {
                let [Qb, Vb, Hb] = Lb;
                return 1 === Sb(Yb + Qb, rb + Vb, bb + Hb)
              }));
              Hb[fb] = Lb ? Mr : or
            } else 2 === mb && (Hb[fb] = jr)
          }
      return Hb
    }

    function Er(bb) {
      return bb.fuelHeat <= bb.cooling && bb.fuelHeat <= bb.size ? "fuel" : bb.cooling <= bb.size ? "cooling" : "size"
    }
    const Or = lr;

    function Br(bb, Lb, Qb) {
      return Math.round(bb * Lb * Qb * 25e3 * (1 + .25 * (Math.min(bb, Lb, Qb) - 2)))
    }

    function hr(bb) {
      return Math.max(0, Math.min(HL.g, bb))
    }

    function tr(bb, Lb, Qb) {
      const Yb = Lb * hr(Qb);
      return bb <= 0 ? 0 : Yb > 0 ? Math.min(200, 100 * bb / Yb) : 200
    }

    function Cr(bb, Lb) {
      const Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Nr : 1;
      return Math.min(bb.fuelHeat * Qb, bb.cooling * hr(Lb), bb.size * Qb)
    }

    function qr(bb) {
      return 2 + bb / 10
    }
    const ur = "buildAFactory2Game:";

    function cr(bb) {
      var Lb;
      return null !== (Lb = bb.baf2RxMood) && void 0 !== Lb ? Lb : function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Qb = [
          ["calm", 50],
          ["warm", Or],
          ["hot", ar]
        ];
        for (const [Yb, Vb] of Qb)
          if (bb < Vb + (Yb === Lb ? 3 : 0)) return Yb;
        return "alarm"
      }(bb.baf2RxHeat)
    }
    const yr = 120;

    function Wr(bb) {
      const Lb = bb.baf2RxState;
      if ("running" === Lb && bb.baf2RxHeat > ar) return {
        label: `${ur}rxState_tooHot`,
        tone: "bad",
        fix: `${ur}rxFix_tooHot`
      };
      switch (Lb) {
        case "running":
          return {
            label: `${ur}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${ur}rxState_idle`, tone: "off", fix: `${ur}rxFix_idle`
          };
        case "scram":
          return {
            label: `${ur}rxState_scram`, tone: "off", fix: bb.baf2RxHeat < sr ? `${ur}rxFix_scramCool` : `${ur}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${ur}rxState_${Lb}`, tone: "off", fix: `${ur}rxFix_${Lb}`
          };
        case "melted":
          return {
            label: `${ur}rxState_melted`, tone: "bad", fix: `${ur}rxFix_melted`
          };
        default:
          return {
            label: `${ur}rxState_${Lb}`, tone: "warn", fix: `${ur}rxFix_${Lb}`
          }
      }
    }

    function Dr(bb) {
      const [Lb, Qb, Yb] = bb.baf2RxStats;
      return {
        fuelHeat: Lb,
        cooling: Qb * (bb.baf2RxCryo ? Math.max(1, hr(bb.baf2RxWater / 100)) : 1),
        size: Yb
      }
    }

    function Ur(bb) {
      var Lb;
      const Qb = "idle" === bb.baf2RxState || "running" === bb.baf2RxState && bb.baf2RxHeat <= ar || "scram" === bb.baf2RxState && bb.baf2RxHeat < sr;
      if (0 === (bb.baf2RxFlags & qb) || !bb.baf2RxFormed || !Qb) return null;
      const {
        fuelHeat: Yb,
        cooling: Vb,
        size: Hb
      } = Dr(bb), Sb = Math.min(Yb, Vb, Hb), rb = Er({
        fuelHeat: Yb,
        cooling: Vb,
        size: Hb
      }), fb = "cooling" === rb && !0 === bb.baf2RxCryoOpen && !bb.baf2RxCryo, mb = null !== (Lb = bb.baf2RxCells) && void 0 !== Lb ? Lb : "", Ab = ("fuel" === rb || "cooling" === rb && !0 === bb.baf2RxCryo) && mb.length > 0 && !mb.includes(String(0)), Fb = fb ? "Cryo" : "scram" === bb.baf2RxState ? "Off" : "";
      return Sb < 12e3 ? {
        key: `${ur}rxGrow_${Ab?"full":rb}${Fb}`,
        amount: Sb
      } : null
    }

    function Zr(bb, Lb) {
      return bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
    }

    function nr(bb) {
      return [...bb].sort(((bb, Lb) => Number(Lb[2] < Lb[1]) - Number(bb[2] < bb[1])))
    }

    function vr(bb, Lb) {
      return Lb.some((Lb => {
        let [Qb, Yb] = Lb;
        return !(Yb <= 0) && ["edge", "cap", "wall", "inside"].some((Lb => Qb === ZQ(bb, Lb)))
      }))
    }

    function Rr(bb, Lb, Qb) {
      const Yb = bb.baf2RxFuel - bb.baf2RxPu > 0 ? Qb : 0;
      return {
        full: bb.baf2RxWaste > Lb - 3,
        fullInS: Yb > 0 ? Math.max(0, Lb - bb.baf2RxWaste) / Yb : null
      }
    }
    const dr = {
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

    function bf(bb) {
      return Lf[bb]
    }
    const Lf = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Qf(bb) {
      let [Lb, Qb, Yb] = bb;
      return Math.ceil(gr(Lb, Qb, Yb) * HL.s)
    }

    function Yf(bb, Lb) {
      return "battery" === bb ? Lb[0] * Lb[1] * Lb[2] : function(bb) {
        let [Lb, Qb, Yb] = bb;
        return Lb * Qb * Yb - Math.max(0, Lb - 2) * Math.max(0, Qb - 2) * Math.max(0, Yb - 2)
      }(Lb) - 1
    }

    function Vf(bb) {
      const Lb = Math.max(0, bb);
      if (Lb < 10) return String(Math.round(10 * Lb) / 10);
      if (Lb < 1e4) return Math.round(Lb).toLocaleString("en-US");
      if (Lb < 1e6) return `${Lb<1e5?(Math.floor(Lb/100)/10).toFixed(1):Math.floor(Lb/1e3)}k`;
      const Qb = Lb / 1e6;
      return `${Qb<10?(Math.floor(100*Qb)/100).toFixed(2):Qb<100?(Math.floor(10*Qb)/10).toFixed(1):Math.floor(Qb)}M`
    }

    function Hf(bb) {
      return bb <= 0 ? "0" : bb >= 10 ? String(Math.round(bb)) : bb.toFixed(bb >= 1 ? 1 : 2)
    }

    function Sf(bb) {
      const Lb = qQ(bb, 0),
        Qb = qQ(bb, BQ(bb) - 1);
      return {
        lo: [Math.min(Lb[0], Qb[0]), Math.min(Lb[1], Qb[1]), Math.min(Lb[2], Qb[2])],
        hi: [Math.max(Lb[0], Qb[0]) + 1, Math.max(Lb[1], Qb[1]) + 1, Math.max(Lb[2], Qb[2]) + 1]
      }
    }
    const rf = "buildAFactory2Game:",
      ff = [`${rf}colNorth`, `${rf}colEast`, `${rf}colSouth`, `${rf}colWest`];

    function mf(bb) {
      return function(bb) {
        if (!Number.isFinite(bb)) return "";
        const Lb = Math.max(1, Math.round(bb));
        if (Lb < 60) return `${Lb}s`;
        const Qb = Lb % 60;
        return 0 === Qb ? Lb / 60 + "m" : `${Math.floor(Lb/60)}m ${Qb}s`
      }(function(bb) {
        const Lb = nQ.FOCUS_BY_LASERS[Math.max(0, Math.min(4, bb))];
        return Lb > 0 ? nQ.NOVA_FOCUS / Lb : 1 / 0
      }(bb))
    }

    function Af(bb) {
      const Lb = Math.abs(Math.round(bb));
      return Lb < 1e3 ? Math.round(bb).toLocaleString("en-US") : Lb < 1e6 ? `${Lb<1e5?(bb/1e3).toFixed(1).replace(/\.0$/,""):Math.round(bb/1e3)}k` : `${(bb/1e6).toFixed(Lb<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Ff(bb, Lb, Qb) {
      if (QY(Lb) >= 0) {
        const Lb = function(bb, Lb) {
          return bb.find((bb => {
            let {
              focus: Qb
            } = bb;
            return Qb[0] === Lb[0] && Qb[2] === Lb[2] && (Lb[1] === Qb[1] || Lb[1] === Qb[1] - 1)
          }))
        }(bb, Qb);
        if (!Lb) return null;
        const Vb = function(bb) {
          let Lb = 0,
            Qb = 0;
          for (let Yb = 0; Yb < 4; Yb++) Lb += bb.laser[Yb] ? 1 : 0, Qb += bb.live[Yb] ? 1 : 0;
          return {
            lasers: Lb,
            live: Qb,
            focusPerS: nQ.FOCUS_BY_LASERS[Qb],
            drawPerS: nQ.LASER_DRAW * Qb
          }
        }({
          laser: Lb.lasers,
          live: Lb.live
        });
        if (0 === Vb.lasers || "noLasers" === Lb.state) return {
          key: `${rf}lookColNoLasers`
        };
        if (0 === Vb.live) return {
          key: `${rf}lookColOff_blocked`
        };
        if (!(Lb.on && Vb.live > 0) && ("running" !== (Yb = Lb.state) && "slowed" !== Yb)) return {
          key: `${rf}lookColOff_${Lb.state}`
        };
        if (Vb.live < Vb.lasers) return {
          key: `${rf}lookColLasersSome`,
          params: {
            lasers: String(Vb.lasers),
            live: String(Vb.live)
          }
        };
        const Hb = Lb.open.filter(Boolean).length;
        return Hb < 4 ? {
          key: `${rf}lookColLasersSpots`,
          params: {
            live: String(Vb.live),
            spots: String(Hb),
            time: mf(Vb.live)
          }
        } : {
          key: `${rf}lookColLasers`,
          params: {
            live: String(Vb.live),
            time: mf(Vb.live)
          }
        }
      }
      var Yb;
      if (!YY(Lb)) return null;
      const Vb = function(bb, Lb) {
        for (const Qb of bb) {
          const bb = rY(Qb.focus, [Lb[0], Lb[1], Lb[2]]);
          if (bb && bb.CS === nQ.LASER_D && Qb.lasers[bb.dir]) return {
            entry: Qb,
            dir: bb.dir
          }
        }
        return null
      }(bb, Qb);
      if (!Vb) return {
        key: `${rf}lookLaserNoCollider`
      };
      const {
        entry: Hb,
        dir: Sb
      } = Vb;
      return Hb.open[Sb] ? Hb.live[Sb] ? {
        key: Hb.on ? `${rf}lookLaserFiring` : `${rf}lookLaserReady`
      } : {
        key: `${rf}lookLaserBlocked`
      } : {
        key: `${rf}lookLaserClosed`
      }
    }

    function wf(bb, Lb) {
      const Qb = [];
      for (let Yb = 1; Yb < nQ.LASER_D; Yb++) bb & 1 << Lb * (nQ.LASER_D - 1) + Yb - 1 && Qb.push(Yb);
      return Qb
    }
    const Xf = {
      firing: `${rf}colSlotFiring`,
      ready: `${rf}colSlotReady`,
      blocked: `${rf}colSlotBlocked`,
      empty: `${rf}colSlotEmpty`,
      closed: `${rf}colSlotClosed`
    };

    function Gf(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Hb = mL(bb),
        Sb = mL(Lb),
        rb = mL(Qb),
        fb = rb.filter(Boolean).length,
        mb = Hb.filter(Boolean).length,
        Ab = [0, 1, 2, 3].map((bb => Sb[bb] ? Hb[bb] ? rb[bb] ? Yb ? "firing" : "ready" : "blocked" : (bb => wf(Vb, bb).length > 0)(bb) ? "blocked" : "empty" : "closed")),
        Fb = Ab.indexOf("blocked"),
        wb = Fb < 0 && mb > 0 ? Ab.indexOf("empty") : -1;
      return Ab.map(((bb, Lb) => {
        const Qb = Lb === Fb ? {
          key: `${rf}colSlotClear`
        } : Lb === wb ? {
          key: `${rf}colSlotAdd`,
          params: {
            time: mf(Math.min(4, fb + 1))
          }
        } : null;
        return {
          dir: Lb,
          tone: bb,
          title: {
            key: "blocked" !== bb || Hb[Lb] ? Xf[bb] : `${rf}colSlotGap`,
            keys: {
              dir: ff[Lb]
            }
          },
          hint: Qb
        }
      }))
    }

    function Tf(bb) {
      var Lb;
      return "noPower" === bb.baf2ColState && bb.baf2ColRxState ? Wr({
        baf2RxState: bb.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Lb = bb.baf2ColRxHeat) && void 0 !== Lb ? Lb : 0
      }) : null
    }

    function kf(bb) {
      const Lb = mL(bb.baf2ColSpots).filter(Boolean).length,
        Qb = mL(bb.baf2ColLive);
      let Yb = 0,
        Vb = 0;
      return mL(bb.baf2ColLasers).forEach(((bb, Lb) => {
        bb && (Yb++, Vb += Qb[Lb] ? 0 : 1)
      })), Vb > 0 ? {
        key: `${rf}colSubSome`,
        params: {
          blocked: String(Vb),
          lasers: String(Yb)
        }
      } : Lb < 4 ? {
        key: `${rf}colSubSpots`,
        params: {
          lasers: String(Yb),
          spots: String(Lb)
        }
      } : {
        key: `${rf}colSub`,
        params: {
          lasers: String(Yb)
        }
      }
    }

    function af(bb) {
      const Lb = Tf(bb);
      if ("idle" === bb.baf2ColRxState && Lb) return {
        key: `${rf}colState_noPowerIdle`
      };
      if (Lb) return {
        key: `${rf}colState_noPowerReactor`,
        keys: {
          state: Lb.label
        }
      };
      if ("noInput" !== bb.baf2ColState) return {
        key: `${rf}colState_${bb.baf2ColState}`
      };
      const Qb = String(Math.max(0, nQ.NOVA_SA - bb.baf2ColSa)),
        Yb = String(Math.max(0, nQ.NOVA_GD - bb.baf2ColGd));
      return "0" !== Qb && "0" !== Yb ? {
        key: `${rf}colState_noInput`,
        params: {
          sa: Qb,
          gd: Yb
        }
      } : "0" !== Qb ? {
        key: `${rf}colState_noStarAlloy`,
        params: {
          sa: Qb
        }
      } : "0" !== Yb ? {
        key: `${rf}colState_noGlowDust`,
        params: {
          gd: Yb
        }
      } : {
        key: `${rf}colState_running`
      }
    }

    function lf(bb) {
      return bb.baf2ColP < 0 ? `${rf}colNext` : function(bb) {
        const Lb = bb.baf2ColState;
        return bb.baf2ColP >= 0 && ("blocked" === Lb || "noLasers" === Lb || "noPower" === Lb)
      }(bb) ? `${rf}colStalled` : null === Nf(bb) ? `${rf}colMaking` : `${rf}colNovaIn`
    }

    function Nf(bb) {
      if (bb.baf2ColP < 0 || bb.baf2ColWant <= 0) return null;
      const Lb = bb.baf2ColFocusPerS * Math.min(1, bb.baf2ColDraw / bb.baf2ColWant);
      return Lb > 0 ? Math.max(0, nQ.NOVA_FOCUS - bb.baf2ColP) / Lb : null
    }

    function sf(bb, Lb) {
      const Qb = [];
      for (let Yb = 1; Yb <= 3; Yb++) {
        const Vb = [bb[0], bb[1] - Yb, bb[2]];
        if (!Lb(Vb)) return Qb;
        Qb.push(Vb)
      }
      return []
    }

    function xf(bb, Lb) {
      const Qb = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Yb = 0; Yb < 4; Yb++) {
        const Vb = Yb,
          Hb = SY(bb.focus, Vb, nQ.LASER_D);
        if (bb.lasers[Yb] || !bb.open[Yb] || !Lb(Hb)) continue;
        const Sb = [];
        for (let Qb = 1; Qb < nQ.LASER_D; Qb++) {
          const Yb = SY(bb.focus, Vb, Qb);
          Lb(Yb) || Sb.push(Yb)
        }
        Qb.supports.push(...sf(Hb, Lb)), 0 === Sb.length ? Qb.free.push(Hb) : (Qb.blocked.push(Hb), Qb.gaps.push(...Sb))
      }
      return Qb
    }
    const zf = nQ.LASER_D - .25,
      Pf = 4,
      gf = 2,
      Jf = 16;
    const ef = {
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
        blendMode: mr.g.Standard,
        soft: !0
      },
      Kf = {
        green: ef,
        pink: {
          ...ef,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function pf(bb, Lb) {
      const Qb = {
        ...Lb.params
      };
      for (const [Vb, Hb] of Object.entries(null !== (Yb = Lb.keys) && void 0 !== Yb ? Yb : {})) {
        var Yb;
        Qb[Vb] = bb(Hb)
      }
      return Qb
    }
    const Mf = "buildAFactory2Game:",
      of = 2 * nQ.LASER_D + 1,
      jf = nQ.LASER_D;

    function If(bb) {
      return bb(`${Mf}colFocusTip`, {
        need: Af(nQ.NOVA_FOCUS)
      })
    }

    function Ef(bb, Lb) {
      return bb(Lb.key, pf(bb, Lb))
    }

    function Of(bb) {
      const Lb = bb.getStatus();
      return {
        status: Lb,
        entry: Lb ? bb.entryAtRoot(Lb.baf2ColAt) : void 0
      }
    }

    function Bf(bb, Lb) {
      return {
        left: 100 * (jf + bb) / of + "%",
        top: 100 * (jf + Lb) / of + "%"
      }
    }

    function hf(bb) {
      let {
        status: Lb,
        entry: Qb
      } = bb;
      const Yb = mL(Lb.baf2ColLasers),
        Vb = mL(Lb.baf2ColSpots),
        Hb = mL(Lb.baf2ColLive),
        Sb = !0 === (null === Qb || void 0 === Qb ? void 0 : Qb.on),
        rb = nQ.LASER_D,
        fb = [];
      for (let Xb = 0; Xb < 4; Xb++) {
        const [bb, , Lb] = HY[Xb];
        if (Hb[Xb]) {
          const Qb = 100 * (rb - 1) / of,
            Yb = bb + Lb > 0 ? 100 * (jf + 1) / of : 100 * (jf - (rb - 1)) / of,
            Vb = 100 * (jf + .35) / of,
            Hb = 30 / of,
            mb = 0 !== bb ? {
              left: `${Yb}%`,
              width: `${Qb}%`,
              top: `${Vb}%`,
              height: `${Hb}%`
            } : {
              top: `${Yb}%`,
              height: `${Qb}%`,
              left: `${Vb}%`,
              width: `${Hb}%`
            };
          fb.push((0, HH.jsx)("i", {
            className: rV()("Baf2ColDiagramBeam", {
              Off: !Sb
            }),
            style: mb
          }, `beam${Xb}`))
        }
        const Qb = Yb[Xb] ? "Baf2ColDiagramLaser" : Vb[Xb] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        fb.push((0, HH.jsx)("i", {
          className: Qb,
          style: Bf(bb * rb, Lb * rb)
        }, `spot${Xb}`))
      }
      for (let Xb = 0; Xb < 4; Xb++) {
        if (Yb[Xb] || !Vb[Xb]) continue;
        const [bb, , Qb] = HY[Xb];
        for (const Yb of wf(null !== (mb = Lb.baf2ColGaps) && void 0 !== mb ? mb : 0, Xb)) {
          var mb;
          fb.push((0, HH.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Bf(bb * Yb, Qb * Yb)
          }, `gap${Xb},${Yb}`))
        }
      }
      for (const [Xb, , Gb] of null !== (Ab = null === Qb || void 0 === Qb ? void 0 : Qb.blockers) && void 0 !== Ab ? Ab : []) {
        var Ab, Fb, wb;
        const bb = Xb - (null !== (Fb = null === Qb || void 0 === Qb ? void 0 : Qb.focus[0]) && void 0 !== Fb ? Fb : 0),
          Lb = Gb - (null !== (wb = null === Qb || void 0 === Qb ? void 0 : Qb.focus[2]) && void 0 !== wb ? wb : 0);
        fb.push((0, HH.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Bf(bb, Lb)
        }, `block${bb},${Lb}`))
      }
      return (0, HH.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [fb, (0, HH.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function tf(bb) {
      let {
        status: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), Yb = mL(Lb.baf2ColLive).filter(Boolean).length;
      return (0, HH.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, HH.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: If(Qb),
          children: Qb(`${Mf}colLadder`)
        }), (0, HH.jsx)("ul", {
          children: [1, 2, 3, 4].map((bb => (0, HH.jsx)("li", {
            className: rV()({
              On: bb === Yb
            }),
            children: Qb(`${Mf}colLadderChip`, {
              lasers: String(bb),
              time: mf(bb)
            })
          }, bb)))
        })]
      })
    }

    function Cf(bb) {
      let {
        item: Lb,
        zA: Qb,
        need: Yb,
        cap: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), Sb = Math.min(Qb, Yb);
      return (0, HH.jsxs)("li", {
        className: rV()("Baf2ColTile", {
          Short: Qb < Yb
        }),
        children: [(0, HH.jsx)(qf, {
          item: Lb
        }), (0, HH.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Hb(`${Mf}colOutOf`, {
            amount: String(Sb),
            cap: String(Yb)
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, HH.jsx)("i", {
            style: {
              width: 100 * Sb / Yb + "%"
            }
          })
        }), Qb > Yb && (0, HH.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Hb(`${Mf}colIntakeHeld`, {
            amount: String(Qb),
            cap: String(Vb)
          })
        })]
      })
    }

    function qf(bb) {
      let {
        item: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)();
      return (0, HH.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, HH.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, tV.g)(Qb, Lb)
        })]
      })
    }

    function uf(bb) {
      switch (bb.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function yf(bb) {
      var Lb, Qb, Vb;
      let {
        store: Hb,
        close: Sb
      } = bb;
      const {
        t: rb
      } = (0, FV.F)(), fb = GS(), {
        status: mb,
        entry: Ab
      } = function(bb) {
        const [Lb, Qb] = (0, Yb.useState)((() => Of(bb)));
        return (0, Yb.useEffect)((() => (Qb(Of(bb)), bb.subscribe((() => {
          Qb(Of(bb))
        })))), [bb]), Lb
      }(Hb), [Fb, wb] = (0, Yb.useState)(null), Xb = null === mb || void 0 === mb ? void 0 : mb.baf2ColHold;
      (0, Yb.useEffect)((() => {
        wb(null)
      }), [Xb]);
      const Gb = (0, Yb.useRef)({
          p: -1,
          n: 0
        }),
        Tb = null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.baf2ColP) && void 0 !== Lb ? Lb : -1;
      Tb < Gb.current.p && Gb.current.n++, Gb.current.p = Tb;
      const kb = (0, Yb.useRef)(null),
        [ib] = (0, Yb.useState)((() => {
          return (bb = Hb.heldAtOpen()) === dQ || bb === bY ? {
            key: `${rf}colBeltItIn`,
            item: bb
          } : null;
          var bb
        }));
      if (!mb) return null;
      const ab = mb.baf2ColMember,
        lb = mb.baf2ColP >= 0,
        Nb = function(bb, Lb) {
          if (bb.baf2ColP >= 0 && bb.baf2ColDraw > 0) {
            const Lb = bb.baf2ColWant > 0 ? Math.min(1, bb.baf2ColDraw / bb.baf2ColWant) : 0;
            return {
              focus: bb.baf2ColFocusPerS * Lb,
              draw: bb.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === bb.baf2ColState && Lb && Lb.draw > 0 ? {
            ...Lb,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(mb, kb.current);
      kb.current = Nb.draw > 0 ? Nb : null;
      const sb = "slowed" === mb.baf2ColState || "noPower" === mb.baf2ColState,
        xb = Nf(mb),
        zb = null !== Fb && void 0 !== Fb ? Fb : mb.baf2ColHold,
        Pb = function(bb) {
          var Lb, Qb;
          return "idle" === bb.baf2ColRxState ? null : null !== (Lb = null === (Qb = Tf(bb)) || void 0 === Qb ? void 0 : Qb.fix) && void 0 !== Lb ? Lb : null
        }(mb),
        gb = null === Pb && null === ib ? function(bb) {
          var Lb;
          const Qb = bb.baf2ColSentTo;
          if (!Qb) return null;
          const Yb = null !== (Lb = bb.baf2ColSentHeld) && void 0 !== Lb ? Lb : null;
          return {
            key: null === Yb ? `${rf}colNovaSentToMachine` : `${rf}colNovaSentTo`,
            target: Qb,
            zA: Yb
          }
        }(mb) : null,
        Jb = lb ? rb(`${Mf}colFocusOf`, {
          focus: Af(mb.baf2ColP),
          need: Af(nQ.NOVA_FOCUS)
        }) : null;
      return (0, HH.jsx)(LS.d, {
        close: Sb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, HH.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, HH.jsx)(XV.c, {
                  itemName: vQ,
                  amount: 0
                })
              }), (0, HH.jsxs)("div", {
                children: [(0, HH.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, tV.g)(rb, vQ)
                }), (0, HH.jsx)("p", {
                  children: Ef(rb, kf(mb))
                })]
              })]
            }), (0, HH.jsx)(QS.j, {
              onClick: Sb
            })]
          }), (0, HH.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, HH.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, HH.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, HH.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: rb(lf(mb), {
                    time: null === xb ? "" : YH(rb, xb)
                  })
                }), (0, HH.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, HH.jsx)("i", {
                    style: {
                      width: (lb ? 100 * mb.baf2ColP / nQ.NOVA_FOCUS : 0) + "%"
                    }
                  }, Gb.current.n)
                }), (0, HH.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, HH.jsxs)("span", {
                    title: If(rb),
                    children: [(0, HH.jsx)("b", {
                      children: Af(Nb.focus)
                    }), " ", rb(`${Mf}colFocusPerS`)]
                  }), (0, HH.jsxs)("span", {
                    className: rV()("Baf2ColDraw", {
                      Short: sb
                    }),
                    children: [(0, HH.jsx)(wV.b, {
                      name: "bolt"
                    }), sb ? rb(`${Mf}colDrawOf`, {
                      draw: Af(mb.baf2ColDraw),
                      want: Af(mb.baf2ColWant)
                    }) : rb(`${Mf}colPowerPerS`, {
                      rate: Af(Nb.draw)
                    })]
                  }), null !== Jb && (0, HH.jsx)("span", {
                    className: "Soft",
                    children: Jb
                  })]
                })]
              }), (0, HH.jsx)("p", {
                className: rV()("Baf2ColState", uf(mb)),
                children: Ef(rb, af(mb))
              }), null !== Pb && (0, HH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: rb(Pb)
              }), null === Pb && null !== ib && (0, HH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: rb(ib.key, {
                  item: (0, tV.g)(rb, ib.item)
                })
              }), gb && (0, HH.jsx)("p", {
                className: "Baf2ColStateFix",
                children: rb(gb.key, {
                  target: (0, tV.g)(rb, gb.target),
                  amount: String(null !== (Qb = gb.zA) && void 0 !== Qb ? Qb : 0)
                })
              }), (0, HH.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, HH.jsx)(Cf, {
                  item: dQ,
                  zA: mb.baf2ColSa,
                  need: nQ.NOVA_SA,
                  cap: nQ.SA_CAP
                }), (0, HH.jsx)(Cf, {
                  item: bY,
                  zA: mb.baf2ColGd,
                  need: nQ.NOVA_GD,
                  cap: nQ.GD_CAP
                }), (0, HH.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, HH.jsx)(qf, {
                    item: "Nova Matter"
                  }), (0, HH.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: rb(`${Mf}colNovaHeld`, {
                      amount: String(mb.baf2ColOut),
                      cap: String(nQ.OUT_CAP)
                    })
                  }), ab && (0, HH.jsx)(QS.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === mb.baf2ColOut,
                    onClick: () => {
                      fb.send(FL, {
                        baf2ColAt: mb.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: rb(`${Mf}colTake`)
                  })]
                })]
              }), ab && (0, HH.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": zb,
                className: rV()("Baf2ColHold", {
                  On: zb
                }),
                onClick: bb => {
                  bb.detail > 0 && bb.currentTarget.blur(), wb(!zb), fb.send(FL, {
                    baf2ColAt: mb.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !zb
                  })
                },
                children: [(0, HH.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, HH.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, HH.jsx)("b", {
                    children: rb(`${Mf}colHold`)
                  }), (0, HH.jsx)("span", {
                    children: rb(`${Mf}colHoldNote`)
                  })]
                })]
              })]
            }), (0, HH.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, HH.jsx)(hf, {
                status: mb,
                entry: Ab
              }), (0, HH.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Gf(mb.baf2ColLasers, mb.baf2ColSpots, mb.baf2ColLive, Nb.beamsOn, null !== (Vb = mb.baf2ColGaps) && void 0 !== Vb ? Vb : 0).map((bb => (0, HH.jsxs)("li", {
                  className: bb.tone,
                  children: [(0, HH.jsx)("b", {
                    children: Ef(rb, bb.title)
                  }), null !== bb.hint && (0, HH.jsx)("span", {
                    children: Ef(rb, bb.hint)
                  })]
                }, bb.dir)))
              }), (0, HH.jsx)(tf, {
                status: mb
              })]
            })]
          })]
        })
      })
    }
    const Wf = "buildAFactory2Game:",
      Df = 36e5,
      Uf = 864e5;

    function Zf(bb, Lb, Qb) {
      return Math.max(0, Math.ceil((bb + Lb - Math.max(Qb, bb)) / 1e3))
    }

    function nf(bb) {
      return bb.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function vf(bb) {
      return "Homestead" === bb
    }

    function Rf(bb) {
      return function(bb) {
        let Lb = 0;
        for (const Qb of bb) {
          const bb = /^Island ([1-9]\d{0,5})$/.exec(Qb);
          bb && (Lb = Math.max(Lb, Number(bb[1])))
        }
        return `Island ${Lb+1}`
      }(bb.map((bb => bb.baf2IslandName)))
    }

    function df(bb, Lb) {
      return function(bb) {
        return `${Wf}islandsBlocked${bb[0].toUpperCase()}${bb.slice(1)}`
      }("degraded" === bb && 0 === Lb ? "stuck" : bb)
    }

    function bm(bb) {
      return bb.filter((bb => {
        var Lb;
        return !bb.baf2IslandActive && void 0 === bb.baf2IslandUnreadable && void 0 === (null === (Lb = bb.baf2IslandCoop) || void 0 === Lb ? void 0 : Lb.baf2CoopState)
      })).length
    }

    function Lm(bb) {
      return "coopMoving" === bb || "coopUnreachable" === bb
    }

    function Qm(bb, Lb) {
      const Qb = Lb > 0;
      return {
        change: null === bb && !Qb,
        switch: (null === bb || "degraded" === bb || Lm(bb)) && !Qb,
        rename: "loading" !== bb && "degraded" !== bb && "stuck" !== bb
      }
    }

    function Ym(bb, Lb) {
      return void 0 === bb || "corrupt" === bb && Lb
    }
    const Vm = lV.d + 15e3;

    function Hm(bb, Lb, Qb) {
      if (null !== bb && void 0 !== bb && bb.untilGone) {
        var Yb;
        return !("dismiss" === bb.untilGone && void 0 === (null === (Yb = Lb.baf2IslandCoop) || void 0 === Yb ? void 0 : Yb.baf2CoopState)) && Qb - bb.atMs < Vm
      }
      return void 0 !== bb && Qb - bb.atMs < lV.d && Lb.baf2IslandName === bb.from
    }

    function Sm(bb) {
      return "core" === (null === bb || void 0 === bb ? void 0 : bb.kind) ? bb.core : "islands" === (null === bb || void 0 === bb ? void 0 : bb.kind) ? bb.backToCore : void 0
    }

    function rm(bb) {
      return `\0${bb}\0`
    }

    function fm(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Yb = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Hb of Object.keys(Qb)) Yb[Hb] = rm(Hb);
      let Vb = Object.keys(Yb).length > 0 ? bb(Lb, Yb) : bb(Lb);
      for (const [Hb, Sb] of Object.entries(Qb)) Vb = Vb.split(rm(Hb)).join(Sb);
      return Vb
    }

    function mm(bb, Lb) {
      return bb ? Lb ? "enabled" : "disabled" : "hidden"
    }
    const Am = {
      removed: `${Wf}islandsCoopRemoved`,
      deleted: `${Wf}islandsCoopDeleted`,
      notReady: `${Wf}islandsCoopNotReady`,
      gone: `${Wf}islandsCoopGone`
    };

    function Fm(bb) {
      var Lb;
      return "member" !== (null === (Lb = bb.baf2IslandCoop) || void 0 === Lb ? void 0 : Lb.baf2CoopRole) && "newer" !== bb.baf2IslandUnreadable
    }

    function wm(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = bb.baf2IslandActive,
        rb = bb.baf2IslandUnreadable,
        fb = bb.baf2IslandCoop,
        mb = function(bb, Lb, Qb) {
          return {
            switch: bb.switch && void 0 === Lb,
            delete: bb.change && Ym(Lb, Qb)
          }
        }(Lb, rb, Yb),
        Ab = Sb && void 0 !== fb && void 0 === fb.baf2CoopState && "coopUnreachable" === Hb,
        Fb = {
          switch: mm((!Sb || Ab) && void 0 === rb, Ab || mb.switch),
          switchLabel: Ab ? "tryAgain" : "switch",
          rename: mm(!0, Lb.rename),
          delete: mm(!Sb, mb.delete),
          deleteWaits: !Sb && Ym(rb, Yb),
          people: mm(void 0 !== bb.baf2IslandInvitable || Vb && Sb && void 0 === rb && void 0 === fb, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        wb = !Sb && mb.delete;
      if (void 0 === fb) return Qb ? {
        ...Fb,
        delete: mm(!Sb, !1),
        deleteWaits: !1,
        note: wb ? {
          key: `${Wf}islandsCoopKeepOwn`
        } : null
      } : Fb;
      const Xb = fb.baf2CoopState,
        Gb = fb.baf2CoopMembers.length > 1,
        Tb = {
          ...Fb,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Xb && "member" === fb.baf2CoopRole) return {
        ...Tb,
        dismiss: mm(!0, Lb.rename),
        note: {
          key: Am[Xb],
          names: {
            owner: fb.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Xb) {
        let bb = {
          key: `${Wf}islandsCoopOwnLost`
        };
        return wb && Gb ? bb = {
          key: `${Wf}islandsCoopDeleteMembers`
        } : wb && Qb && (bb = {
          key: `${Wf}islandsCoopKeepOwn`
        }), {
          ...Tb,
          delete: mm(!Sb, mb.delete && !Gb && !Qb),
          deleteWaits: Fb.deleteWaits && !Gb && !Qb,
          note: bb
        }
      }
      if ("member" === fb.baf2CoopRole) return {
        ...Fb,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: mm(!0, Sb ? Lb.switch : Lb.rename)
      };
      const kb = fb.baf2CoopManageHere;
      let ib = null;
      var ab;
      kb || Sb ? wb && Gb ? ib = {
        key: `${Wf}islandsCoopDeleteMembers`
      } : wb && Qb && (ib = {
        key: `${Wf}islandsCoopKeepOwn`
      }) : ib = {
        key: null !== (ab = fb.baf2CoopLeft) && void 0 !== ab && ab.length ? `${Wf}islandsCoopManageThereClaim` : `${Wf}islandsCoopManageThere`
      };
      return {
        ...Fb,
        rename: mm(!0, Lb.rename && kb),
        delete: mm(!Sb, mb.delete && !Gb && !Qb),
        deleteWaits: Fb.deleteWaits && !Gb && !Qb,
        people: "enabled",
        peopleLabel: "players",
        unshare: mm(kb && Sb && !Gb, Lb.change),
        remove: kb,
        note: ib
      }
    }

    function Xm(bb) {
      var Lb;
      const Qb = bb.baf2IslandCoop;
      if ("owner" !== (null === Qb || void 0 === Qb ? void 0 : Qb.baf2CoopRole) || void 0 !== Qb.baf2CoopState || null === (Lb = Qb.baf2CoopLeft) || void 0 === Lb || !Lb.length) return null;
      const Yb = bb.baf2IslandActive && Qb.baf2CoopManageHere;
      return {
        left: Qb.baf2CoopLeft,
        claim: Yb,
        goThere: !Yb && Qb.baf2CoopManageHere
      }
    }

    function Gm(bb) {
      return bb.baf2CoopMembers.length >= bb.baf2CoopMax
    }

    function Tm(bb, Lb, Qb) {
      return void 0 !== bb && Lb < bb.answer && Qb - bb.atMs < lV.d
    }
    const km = "buildAFactory2Game:";

    function im(bb, Lb) {
      return {
        onKeyDown: Qb => {
          Qb.stopPropagation(), Qb.nativeEvent.isComposing || 229 === Qb.nativeEvent.keyCode || ("Enter" === Qb.key ? (Qb.preventDefault(), bb()) : "Escape" === Qb.key && (Qb.preventDefault(), Lb()))
        }
      }
    }

    function am(bb) {
      return {
        onKeyDown: Lb => {
          "Escape" !== Lb.key || Lb.nativeEvent.isComposing || (Lb.preventDefault(), Lb.stopPropagation(), bb())
        }
      }
    }

    function lm(bb) {
      bb.currentTarget.select()
    }

    function Nm(bb, Lb) {
      (0, Yb.useEffect)((() => {
        var Qb;
        bb && (null === (Qb = Lb.current) || void 0 === Qb || Qb.scrollIntoView({
          block: "nearest"
        }))
      }), [bb, Lb])
    }

    function sm(bb) {
      const [Lb, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        const Lb = document.querySelector(".UiRequests"),
          Yb = bb.current;
        if (!Lb || !Yb || "undefined" === typeof ResizeObserver) return;
        const Vb = () => {
          const bb = Lb.getBoundingClientRect(),
            Vb = Yb.getBoundingClientRect(),
            Hb = Yb.parentElement,
            Sb = Hb && parseFloat(getComputedStyle(Hb).paddingTop) || 0,
            rb = function(bb, Lb, Qb, Yb) {
              if (!bb || bb.height <= 0 || bb.right <= Lb.left || bb.left >= Lb.right) return null;
              const Vb = Math.max(Yb, bb.bottom + 8);
              return {
                marginTop: Math.round(Vb - Yb),
                maxHeight: Math.max(0, Math.floor(Qb - Vb - Yb))
              }
            }(bb, Vb, window.innerHeight, Sb);
          Qb((bb => (null === bb || void 0 === bb ? void 0 : bb.marginTop) === (null === rb || void 0 === rb ? void 0 : rb.marginTop) && (null === bb || void 0 === bb ? void 0 : bb.maxHeight) === (null === rb || void 0 === rb ? void 0 : rb.maxHeight) ? bb : rb))
        };
        Vb();
        const Hb = new ResizeObserver(Vb);
        return Hb.observe(Lb), window.addEventListener("resize", Vb), () => {
          Hb.disconnect(), window.removeEventListener("resize", Vb)
        }
      }), [bb]), Lb
    }

    function xm() {
      (0, Yb.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function zm(bb) {
      (0, Yb.useEffect)((() => {
        var Lb;
        null === (Lb = bb.current) || void 0 === Lb || Lb.focus()
      }), [bb])
    }

    function Pm(bb) {
      const [Lb, Qb] = (0, Yb.useState)(Date.now);
      return (0, Yb.useEffect)((() => {
        const Lb = window.setInterval((() => {
          Qb(Date.now())
        }), bb);
        return () => {
          window.clearInterval(Lb)
        }
      }), [bb]), Lb
    }

    function gm(bb) {
      let {
        tier: Lb,
        t: Qb
      } = bb;
      const {
        kind: Yb,
        short: Vb
      } = kb(Lb), Hb = Xb(Lb, Gb), Sb = Qb(`${km}${Hb.key}`, {
        ...Hb.params,
        name: Qb(`${km}${ib(Lb).nameKey}`)
      });
      return (0, HH.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, HH.jsx)("span", {
          className: rV()("Baf2IslandTierPip", {
            Stage: "tier" !== Yb
          }),
          "aria-hidden": "true",
          children: Vb
        }), Sb]
      })
    }

    function Jm(bb) {
      let {
        note: Lb,
        className: Qb,
        t: Yb
      } = bb;
      return (0, HH.jsx)("p", {
        className: rV()("Baf2IslandNote", Qb),
        children: fm(Yb, Lb.key, Lb.names, Lb.params)
      })
    }
    const em = "buildAFactory2Game:";

    function Km(bb) {
      let {
        message: Lb,
        arrivedAtMs: Qb,
        close: Vb,
        leave: Hb
      } = bb;
      const Sb = GS(),
        {
          t: rb
        } = (0, FV.F)(),
        fb = Pm(1e3),
        mb = (0, Yb.useRef)(null);
      xm(), (0, Yb.useEffect)((() => {
        var bb;
        null === (bb = mb.current) || void 0 === bb || bb.focus()
      }), []);
      const Ab = Zf(Qb, Lb.baf2TransferInMs, fb),
        Fb = Qb + Lb.baf2TransferInMs - 1e3,
        [wb, Xb] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        const bb = window.setTimeout((() => {
          Xb(Fb)
        }), Math.max(0, Fb - Date.now()));
        return () => {
          window.clearTimeout(bb)
        }
      }), [Fb]);
      const Gb = wb === Fb || fb >= Fb,
        Tb = Lb.baf2TransferIsland,
        kb = Lb.baf2TransferOwner;
      return (0, HH.jsx)(LS.d, {
        close: Vb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, HH.jsxs)("section", {
          ref: mb,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === kb ? fm(rb, `${em}islandsTransferOwn`, {
                  island: Tb
                }) : fm(rb, `${em}islandsTransfer`, {
                  island: Tb,
                  owner: kb
                })
              }), (0, HH.jsx)("p", {
                children: Gb ? rb(`${em}islandsTransferNow`) : rb(`${em}islandsTransferIn`, {
                  time: YH(rb, Ab)
                })
              })]
            }), (0, HH.jsx)(QS.j, {
              ariaLabel: rb(`${em}islandsClose`),
              onClick: Vb
            })]
          }), !Gb && (0, HH.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, HH.jsx)("p", {
              className: "Baf2TransferNote",
              children: rb(`${em}islandsTransferNote`)
            }), (0, HH.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, HH.jsx)(QS.e, {
                onClick: () => {
                  Sb.send(QL, {
                    baf2CoopAction: "stay"
                  }), Hb()
                },
                children: rb(`${em}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var pm = Qb(1804),
      Mm = Qb(1412),
      om = Qb.n(Mm);
    const jm = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Im = "buildAFactory2Game:",
      Em = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Om(bb, Lb, Qb) {
      return void 0 === Lb ? Qb : "string" === typeof Lb ? Lb : Array.isArray(Lb) ? Lb.map((Lb => "string" === typeof Lb ? Lb : "translationKey" in Lb ? bb(Lb.translationKey) : "")).join("") : bb(Lb.translationKey)
    }

    function Bm(bb) {
      const Lb = {};
      for (const [Qb, Yb] of Object.entries(null !== bb && void 0 !== bb ? bb : {})) Lb[Qb] = Yb < 0 ? QH(Yb) : Yb.toLocaleString("en-US");
      return Lb
    }

    function hm(bb, Lb) {
      const Qb = Lb ? "touch" : "mouse";
      return {
        use: bb(`${Im}lookUse_${Qb}`),
        Use: bb(`${Im}lookUseStart_${Qb}`)
      }
    }
    const tm = (0, Yb.memo)((function(bb) {
      let {
        item: Lb
      } = bb;
      return (0, HH.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, HH.jsx)(XV.c, {
          itemName: Lb,
          amount: 0
        })
      })
    }));

    function Cm(bb) {
      let {
        label: Lb,
        percent: Qb,
        progress: Yb
      } = bb;
      return (0, HH.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, HH.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Lb}: ${Yb}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Qb,
          children: (0, HH.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Qb}%`
            }
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Yb
        })]
      })
    }

    function qm(bb) {
      let {
        chips: Lb
      } = bb;
      return (0, HH.jsx)("span", {
        className: "Baf2QuestChips",
        children: Lb.map((bb => {
          let [Lb, Qb, Yb] = bb;
          const Vb = Qb >= Yb;
          return (0, HH.jsxs)("span", {
            className: rV()("Baf2QuestChip", {
              Met: Vb
            }),
            children: [(0, HH.jsx)(tm, {
              item: Lb
            }), (0, HH.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Vb ? `\u2713${Yb}` : `${Qb}/${Yb}`
            })]
          }, Lb)
        }))
      })
    }

    function um(bb, Lb) {
      const {
        key: Qb,
        params: Yb
      } = Xb(Lb, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return bb(`${Im}${Qb}`, {
        ...Yb,
        name: bb(`${Im}${ib(Lb).nameKey}`)
      })
    }

    function cm(bb) {
      let {
        core: Lb,
        t: Qb
      } = bb;
      const [Yb, Vb] = Lb, Hb = Vb > 0 ? Math.floor(100 * Yb / Vb) : 100;
      return (0, HH.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Qb(`${Im}questCoreLabel`, {
          have: String(Yb),
          need: String(Vb)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Hb,
        children: [(0, HH.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Qb(`${Im}questCore`, {
            percent: String(Hb)
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, HH.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Hb}%`
            }
          })
        })]
      })
    }

    function ym(bb) {
      let {
        rows: Lb,
        t: Qb
      } = bb;
      const Yb = Lb.filter((bb => bb.done)).length;
      return (0, HH.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Qb(`${Im}questStepsProgress`, {
          done: String(Yb),
          total: String(Lb.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Lb.length,
        "aria-valuenow": Yb,
        children: Lb.map((bb => (0, HH.jsx)("span", {
          className: rV()("Baf2QuestSegment", {
            Done: bb.done,
            Current: bb.current
          })
        }, bb.id)))
      })
    }
    const Wm = (0, Yb.memo)(Um, Dm);

    function Dm(bb, Lb) {
      const Qb = Qb => bb.view.itemNames[Qb] === Lb.view.itemNames[Qb];
      return bb.t === Lb.t && bb.extra === Lb.extra && (null === bb.row.item || Qb(bb.row.item)) && bb.row.madeFor.every(Qb) && bb.row.also.every(Qb) && om()(bb.row, Lb.row)
    }

    function Um(bb) {
      let {
        row: Lb,
        view: Qb,
        t: Yb,
        extra: Vb
      } = bb;
      const {
        isTouchScreen: Hb
      } = (0, VV.m)(["isTouchScreen"]), Sb = Lb.item ? function(bb, Lb, Qb) {
        return 1 !== Qb && jm.has(bb) ? AV(Lb) : null
      }(Lb.key, Lb.item, Lb.total) : null, rb = Sb ? Yb(Sb) : Lb.item ? Om(Yb, Qb.itemNames[Lb.item], Lb.item) : "", fb = Lb.also.map((bb => Om(Yb, Qb.itemNames[bb], bb))), mb = fb.join(", "), Ab = function(bb, Lb) {
        var Qb;
        return Lb.length < 2 ? null !== (Qb = Lb[0]) && void 0 !== Qb ? Qb : "" : bb(`${Im}listAnd`, {
          rest: Lb.slice(0, -1).join(bb(`${Im}listComma`)),
          last: Lb[Lb.length - 1]
        })
      }(Yb, [rb, ...fb]), Fb = Yb(`${Im}${Lb.key}`, {
        ...hm(Yb, Hb),
        ...Bm(Lb.params),
        item: rb,
        also: mb,
        itemList: Ab,
        total: String(Lb.total)
      }), [wb, ...Xb] = Fb.split("\n"), Gb = Lb.total > 1 && !Lb.done && !Lb.away;
      return (0, HH.jsxs)("li", {
        className: rV()("Baf2QuestStep", {
          Done: Lb.done,
          Current: Lb.current,
          JustFinished: Lb.justFinished,
          Away: Lb.away
        }),
        children: [!Lb.done && null !== Lb.item && (0, HH.jsx)(tm, {
          item: Lb.item
        }), (Lb.done || null === Lb.item) && (0, HH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Lb.done ? "\u2713" : "\u25cb"
        }), (0, HH.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, HH.jsx)("strong", {
            children: wb
          }), Xb.length > 0 && (0, HH.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Xb.join(" ")
          }), !Lb.done && Lb.madeFor.length > 0 && (0, HH.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Yb("buildAFactory2Game:questRowFor", {
              items: Lb.madeFor.map((bb => Om(Yb, Qb.itemNames[bb], bb))).join(" \u2192 ")
            })
          }), Gb && (0, HH.jsx)(Cm, {
            label: wb,
            percent: Math.round(100 * Lb.amount / Lb.total),
            progress: `${Lb.amount.toLocaleString("en-US")}/${Lb.total.toLocaleString("en-US")}`
          }), !Lb.done && !Lb.away && Lb.chips && Lb.chips.length > 0 && (0, HH.jsx)(qm, {
            chips: Lb.chips
          }), Vb]
        })]
      })
    }
    const Zm = "buildAFactory2Game:",
      nm = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Rm = {
        on: `${Zm}tutorialButtonOn`,
        hud: `${Zm}tutorialButtonHud`,
        off: `${Zm}tutorialButtonOff`
      },
      dm = {
        on: `${Zm}tutorialPickedOn`,
        hud: `${Zm}tutorialPickedHud`,
        off: `${Zm}tutorialPickedOff`
      };
    class bA {
      constructor(bb, Lb, Qb) {
        this.requests = bb, this.quests = Lb, this.toasts = Qb
      }
      next() {
        const bb = function(bb) {
            return Kb[(Kb.indexOf(bb) + 1) % Kb.length]
          }(this.quests.get().tutorial),
          Lb = this.quests.setTutorial(bb);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: bb,
          baf2TutorialSeq: Lb
        }), this.toasts.show({
          baf2ToastText: [(0, ub._d)({
            translationKey: dm[bb]
          }, ub.G.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function LA(bb, Lb) {
      let [Qb, Yb] = Lb;
      return bb(`${Im}${Qb}`, Bm(Yb))
    }

    function QA(bb) {
      let [Lb, Qb] = bb;
      return Lb + JSON.stringify(Qb)
    }

    function YA(bb) {
      let {
        goal: Lb,
        t: Qb
      } = bb;
      return Lb ? (0, HH.jsx)("span", {
        className: "Baf2BookGoal",
        children: Qb(`${Im}${Lb}`)
      }) : null
    }

    function VA(bb) {
      let {
        view: Lb,
        t: Qb
      } = bb;
      if (!Lb.name) return null;
      const Yb = eV(Lb.rows);
      return (0, HH.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, HH.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Qb(`${Im}currentQuest`)
        }), (0, HH.jsx)("strong", {
          className: "Baf2BookTitle",
          children: LA(Qb, Lb.name)
        }), (0, HH.jsx)(YA, {
          goal: Lb.goal,
          t: Qb
        }), Yb.length > 1 && (0, HH.jsx)(ym, {
          rows: Yb,
          t: Qb
        }), (0, HH.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Lb.rows.map((bb => (0, HH.jsx)(Wm, {
            row: bb,
            view: Lb,
            t: Qb
          }, bb.id)))
        }), Lb.reward && (0, HH.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Qb(`${Im}questReward`), (0, HH.jsx)(tm, {
            item: Lb.reward
          }), Om(Qb, Lb.itemNames[Lb.reward], Lb.reward)]
        })]
      })
    }

    function HA(bb) {
      let {
        quest: Lb,
        upcoming: Qb,
        t: Yb
      } = bb;
      return (0, HH.jsxs)("li", {
        className: rV()("Baf2BookQuest", {
          Done: Lb[3],
          Upcoming: Qb
        }),
        children: [(0, HH.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Lb[3] ? "\u2713" : "\u25cb"
        }), (0, HH.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, HH.jsx)("strong", {
            className: "Baf2BookTitle",
            children: LA(Yb, Lb)
          }), (0, HH.jsx)(YA, {
            goal: Lb[2],
            t: Yb
          })]
        })]
      })
    }

    function SA(bb) {
      let {
        done: Lb,
        total: Qb,
        t: Yb
      } = bb;
      const Vb = Qb > 0 ? Math.round(100 * Lb / Qb) : 0,
        Hb = Yb(`${Im}questBookChapterProgress`, {
          done: String(Lb),
          total: String(Qb)
        });
      return (0, HH.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, HH.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Hb,
          "aria-valuemin": 0,
          "aria-valuemax": Qb,
          "aria-valuenow": Lb,
          children: (0, HH.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Vb}%`
            }
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Hb
        })]
      })
    }

    function rA(bb) {
      let {
        view: Lb,
        tier: Qb,
        quests: Yb,
        t: Vb
      } = bb;
      const Hb = Qb === Lb.tier,
        Sb = (null !== Yb && void 0 !== Yb ? Yb : []).filter((bb => !bb[4])),
        rb = (null !== Yb && void 0 !== Yb ? Yb : []).filter((bb => bb[4])),
        fb = Sb.filter((bb => bb[3])).length,
        mb = Hb && Lb.name ? QA(Lb.name) : null,
        Ab = Sb.findIndex((bb => !bb[3] && QA(bb) === mb));
      return (0, HH.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, HH.jsx)("h3", {
            children: um(Vb, Qb)
          }), Sb.length > 0 && (0, HH.jsx)(SA, {
            done: fb,
            total: Sb.length,
            t: Vb
          }), Hb && Lb.core && (0, HH.jsx)(cm, {
            core: Lb.core,
            t: Vb
          })]
        }), (0, HH.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Yb && Hb && (0, HH.jsx)(VA, {
            view: Lb,
            t: Vb
          }), Sb.map(((bb, Qb) => Qb === Ab ? (0, HH.jsx)(VA, {
            view: Lb,
            t: Vb
          }, QA(bb)) : (0, HH.jsx)(HA, {
            quest: bb,
            upcoming: !bb[3],
            t: Vb
          }, QA(bb))))]
        }), Hb && Lb.side && (0, HH.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, HH.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Vb(`${Im}questSide`)
          }), (0, HH.jsx)("strong", {
            className: "Baf2BookTitle",
            children: LA(Vb, Lb.side.name)
          }), (0, HH.jsx)(YA, {
            goal: Lb.side.goal,
            t: Vb
          }), (0, HH.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, HH.jsx)(Wm, {
              row: Lb.side.row,
              view: Lb,
              t: Vb
            })
          })]
        }), rb.length > 0 && (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Vb(`${Im}questBookSidesDone`)
          }), (0, HH.jsx)("ol", {
            className: "Baf2BookQuests",
            children: rb.map((bb => (0, HH.jsx)(HA, {
              quest: bb,
              upcoming: !1,
              t: Vb
            }, QA(bb))))
          })]
        })]
      })
    }

    function fA(bb) {
      var Lb, Qb, Hb;
      let {
        store: Sb,
        tutorial: rb,
        close: fb
      } = bb;
      const {
        t: mb
      } = (0, FV.F)(), Fb = (0, pm.h)(NV, Sb.get()), wb = null !== (Lb = Fb.tier) && void 0 !== Lb ? Lb : 1, [Xb, Gb] = (0, Yb.useState)(null), ib = (null === Xb || void 0 === Xb ? void 0 : Xb.at) === wb ? Xb.tier : wb, ab = (0, Yb.useRef)(null), lb = null !== Fb.chapters;
      (0, Yb.useEffect)((() => {
        var bb;
        ab.current && (ab.current.scrollTop = 0);
        const Lb = null === (bb = ab.current) || void 0 === bb ? void 0 : bb.querySelector(".Baf2BookQuest.Current");
        if (ab.current && Lb) {
          const bb = Lb.getBoundingClientRect().bottom - ab.current.getBoundingClientRect().bottom;
          bb > 0 && (ab.current.scrollTop += Math.min(bb, Lb.getBoundingClientRect().top - ab.current.getBoundingClientRect().top))
        }
      }), [ib, lb]);
      const Nb = null === (Qb = Fb.chapters) || void 0 === Qb ? void 0 : Qb.find((bb => {
        let [Lb] = bb;
        return Lb === ib
      }));
      return (0, HH.jsx)(LS.d, {
        close: fb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Em,
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: mb(`${Im}questBookTitle`)
            }), (0, HH.jsx)(QS.m, {
              className: "Baf2BookTutorialButton",
              disabled: !Fb.tutorialKnown,
              ariaLabel: mb(Rm[Fb.tutorial]),
              title: mb(Rm[Fb.tutorial]),
              onClick: () => {
                rb.next()
              },
              children: (0, HH.jsx)(wV.b, {
                name: nm[Fb.tutorial]
              })
            }), (0, HH.jsx)(QS.j, {
              onClick: fb
            })]
          }), (0, HH.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": mb(`${Im}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Vb.slice(0, Ab()).map(((bb, Lb) => {
              const Qb = Lb + 1,
                {
                  kind: Yb,
                  short: Vb
                } = kb(Qb),
                Hb = Tb(Qb, wb),
                Sb = Hb ? mb(`${Im}coreAtomicHidden`) : um(mb, Qb);
              return (0, HH.jsx)("li", {
                children: (0, HH.jsx)("button", {
                  type: "button",
                  className: rV()({
                    Stage: "tier" !== Yb,
                    Atomic: "atomic" === Yb,
                    Current: Qb === wb,
                    Selected: Qb === ib
                  }),
                  disabled: Qb > wb,
                  "aria-pressed": Qb === ib,
                  "aria-label": Sb,
                  title: Hb ? void 0 : Sb,
                  onClick: () => {
                    Gb({
                      tier: Qb,
                      at: wb
                    })
                  },
                  children: Hb ? "?" : Vb
                })
              }, bb.nameKey)
            }))
          }), (0, HH.jsxs)("div", {
            ref: ab,
            className: "Baf2BookBody",
            children: [gV(Fb) && ib === wb && (0, HH.jsx)("p", {
              className: "Baf2BookEmpty",
              children: mb(`${Im}questBookAllDone`)
            }), (0, HH.jsx)(rA, {
              view: Fb,
              tier: ib,
              quests: null !== (Hb = null === Nb || void 0 === Nb ? void 0 : Nb[1]) && void 0 !== Hb ? Hb : null,
              t: mb
            })]
          })]
        })
      })
    }
    const mA = "buildAFactory2Game:";

    function AA(bb) {
      let {
        tiers: Lb,
        from: Qb,
        tier: Yb,
        shown: Vb,
        wX: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), rb = Lb.map(((bb, Lb) => {
        const rb = Qb + Lb,
          {
            kind: fb,
            short: mb
          } = kb(rb),
          Ab = Tb(rb, Yb);
        return (0, HH.jsx)("li", {
          children: (0, HH.jsx)("button", {
            type: "button",
            className: rV()({
              Stage: "tier" !== fb,
              Silhouette: Ab,
              Reached: rb <= Yb,
              Current: rb === Yb,
              Next: rb === Yb + 1,
              Selected: rb === Vb
            }),
            disabled: Ab,
            "aria-pressed": rb === Vb,
            "aria-label": Ab ? Sb(`${mA}coreAtomicHidden`) : void 0,
            title: Ab ? void 0 : Sb(`${mA}${bb.nameKey}`),
            onClick: () => {
              Hb(rb)
            },
            children: Ab ? "?" : mb
          })
        }, bb.nameKey)
      }));
      return (0, HH.jsx)(HH.Fragment, {
        children: rb
      })
    }

    function FA(bb) {
      let {
        id: Lb,
        label: Qb,
        tiers: Yb,
        from: Vb,
        ...Hb
      } = bb;
      return (0, HH.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, HH.jsx)("span", {
          id: Lb,
          className: "Baf2CoreLadderLabel",
          children: Qb
        }), (0, HH.jsx)("ol", {
          "aria-labelledby": Lb,
          children: (0, HH.jsx)(AA, {
            ...Hb,
            tiers: Yb,
            from: Vb
          })
        })]
      })
    }

    function wA(bb) {
      const {
        t: Lb
      } = (0, FV.F)(), Qb = Vb.findIndex((bb => void 0 !== bb.stage)), Yb = Vb.findIndex((bb => void 0 !== bb.reactorTier)), Hb = Qb < 0 ? Vb : Vb.slice(0, Qb), Sb = Qb < 0 ? [] : Vb.slice(Qb, Yb < 0 ? void 0 : Yb), fb = Yb < 0 || !rb() ? [] : Vb.slice(Yb);
      return (0, HH.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, HH.jsx)(FA, {
          ...bb,
          id: "baf2CoreTiersLabel",
          label: Lb(`${mA}coreTiersLabel`),
          tiers: Hb,
          from: 1
        }), Sb.length > 0 && (0, HH.jsx)(FA, {
          ...bb,
          id: "baf2CoreStagesLabel",
          label: Lb(`${mA}coreStagesLabel`),
          tiers: Sb,
          from: Qb + 1
        }), fb.length > 0 && (0, HH.jsx)(FA, {
          ...bb,
          id: "baf2CoreAtomicLabel",
          label: Lb(`${mA}coreAtomicLabel`),
          tiers: fb,
          from: Yb + 1
        })]
      })
    }
    const XA = "buildAFactory2Game:";

    function GA(bb) {
      let {
        item: Lb,
        itemNames: Qb,
        children: Yb
      } = bb;
      return (0, HH.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, HH.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, HH.jsx)(GV.d, {
          text: Qb[Lb]
        }), Yb]
      })
    }

    function TA(bb) {
      const Lb = new Map;
      for (const {
          block: Yb
        }
        of bb.newDeposits) {
        var Qb;
        Lb.set(Yb, (null !== (Qb = Lb.get(Yb)) && void 0 !== Qb ? Qb : 0) + 1)
      }
      return [...Lb]
    }

    function kA(bb) {
      let {
        value: Lb,
        label: Qb,
        more: Yb
      } = bb;
      return (0, HH.jsxs)("li", {
        children: [(0, HH.jsx)("strong", {
          children: Lb
        }), (0, HH.jsx)("span", {
          children: Qb
        }), Yb > 0 && (0, HH.jsxs)("em", {
          children: ["+", Yb]
        })]
      })
    }

    function iA(bb) {
      let {
        items: Lb,
        itemNames: Qb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), [Hb, Sb] = (0, Yb.useState)(null), rb = null !== Hb && Lb.includes(Hb) ? Hb : null;
      return (0, HH.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, HH.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Vb(`${XA}coreRewardUnlocks`)
        }), (0, HH.jsx)("ul", {
          children: Lb.map((bb => (0, HH.jsx)("li", {
            children: (0, HH.jsx)("button", {
              type: "button",
              className: rV()("Baf2PanelIcon", {
                Picked: bb === rb
              }),
              title: (0, tV.g)(Vb, bb),
              "aria-label": (0, tV.g)(Vb, bb),
              "aria-pressed": bb === rb,
              onClick: () => {
                Sb(bb === rb ? null : bb)
              },
              children: (0, HH.jsx)(XV.c, {
                itemName: bb,
                amount: 0
              })
            })
          }, bb)))
        }), (0, HH.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== rb && (0, HH.jsxs)(HH.Fragment, {
            children: [(0, HH.jsx)(GV.d, {
              text: Qb[rb]
            }), " \xb7 ", (0, HH.jsx)(GV.d, {
              text: Qb[Jb(rb)]
            })]
          }), null === rb && Vb(`${XA}coreRecipeTap`)]
        })]
      })
    }

    function aA(bb) {
      var Lb, Qb;
      let {
        def: Yb,
        tier: Vb,
        itemNames: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), rb = Vb > 1 ? ib(Vb - 1) : void 0, fb = Math.round(2 * Yb.islandRadius), mb = rb ? Math.round(2 * rb.islandRadius) : fb, Ab = Vb >= 3 ? FY(Vb) : null;
      return (0, HH.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, HH.jsxs)("ul", {
          className: rV()("Baf2CoreStats", {
            Four: null !== Ab
          }),
          children: [(0, HH.jsx)(kA, {
            value: `${fb}\xd7${fb}`,
            label: Sb(`${XA}coreStatIsland`),
            more: fb - mb
          }), (0, HH.jsx)(kA, {
            value: String(Yb.machineAllowance),
            label: Sb(`${XA}coreStatMachines`),
            more: Yb.machineAllowance - (null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.machineAllowance) && void 0 !== Lb ? Lb : Yb.machineAllowance)
          }), (0, HH.jsx)(kA, {
            value: String(Yb.beltAllowance),
            label: Sb(`${XA}coreStatBelts`),
            more: Yb.beltAllowance - (null !== (Qb = null === rb || void 0 === rb ? void 0 : rb.beltAllowance) && void 0 !== Qb ? Qb : Yb.beltAllowance)
          }), null !== Ab && (0, HH.jsx)(kA, {
            value: String(Ab),
            label: Sb(`${XA}coreStatStorage`),
            more: Ab - (rb ? FY(Vb - 1) : Ab)
          })]
        }), Yb.reward && (0, HH.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, HH.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Sb(`${XA}coreRewardItem`)
          }), (0, HH.jsx)(GA, {
            item: Yb.reward,
            itemNames: Hb
          })]
        }), Yb.newDeposits.length > 0 && (0, HH.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, HH.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Sb(Yb.newDeposits.length > 1 ? `${XA}coreRewardDeposits` : `${XA}coreRewardDeposit`)
          }), TA(Yb).map((bb => {
            let [Lb, Qb] = bb;
            return (0, HH.jsx)(GA, {
              item: Lb,
              itemNames: Hb,
              children: Qb > 1 && ` \xd7${Qb}`
            }, Lb)
          }))]
        }), Yb.unlocks.length > 0 && (0, HH.jsx)(iA, {
          items: Yb.unlocks,
          itemNames: Hb
        }), (0, HH.jsx)(lA, {
          tier: Vb
        })]
      })
    }

    function lA(bb) {
      let {
        tier: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), Yb = bV[Lb];
      if (!Yb) return null;
      const Vb = dY(Lb, 0, 0).barrierMax !== dY(Lb - 1, 0, 0).barrierMax;
      return (0, HH.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, HH.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Vb ? DY.Chestplate : WY,
            amount: 0
          })
        }), Qb(`${XA}gearPerkLine`, {
          perk: Qb(`${XA}${Yb}`)
        })]
      })
    }

    function NA(bb, Lb) {
      return null === bb ? Lb : bb.value
    }

    function sA(bb, Lb, Qb, Yb) {
      return null === bb || Qb - bb.atMs >= Yb ? null : Object.is(bb.value, Lb) ? bb.armed ? null : bb : bb.armed ? bb : {
        ...bb,
        armed: !0
      }
    }

    function xA(bb, Lb) {
      const Qb = Lb.filter((Lb => {
        var Qb;
        return !1 !== (null === (Qb = bb.get(Lb)) || void 0 === Qb ? void 0 : Qb.value)
      }));
      for (const [Yb, Vb] of bb) Vb.value && !Lb.includes(Yb) && Qb.push(Yb);
      return Qb
    }

    function zA(bb, Lb) {
      const [Qb, Vb] = (0, Yb.useState)((() => new Map)), Hb = () => {
        Vb((Lb => function(bb, Lb, Qb, Yb) {
          var Vb;
          let Hb = null;
          for (const [Sb, rb] of bb) {
            const Vb = sA(rb, Lb(Sb), Qb, Yb);
            Vb !== rb && (Hb ??= new Map(bb), null === Vb ? Hb.delete(Sb) : Hb.set(Sb, Vb))
          }
          return null !== (Vb = Hb) && void 0 !== Vb ? Vb : bb
        }(Lb, bb, Date.now(), lV.d)))
      };
      (0, Yb.useEffect)((() => {
        Hb()
      }), [Lb]), (0, Yb.useEffect)((() => {
        if (0 === Qb.size) return;
        const bb = Math.min(...[...Qb.values()].map((bb => bb.atMs))),
          Lb = setTimeout(Hb, Math.max(0, bb + lV.d - Date.now()) + 1);
        return () => {
          clearTimeout(Lb)
        }
      }), [Qb, Lb]);
      return [Qb, (Lb, Qb) => {
        Vb((Yb => {
          const Vb = new Map(Yb);
          return Vb.set(Lb, function(bb, Lb, Qb) {
            return {
              value: bb,
              atMs: Qb,
              armed: !Object.is(bb, Lb)
            }
          }(Qb, bb(Lb), Date.now())), Vb
        }))
      }]
    }
    const PA = "buildAFactory2Game:";

    function gA(bb) {
      let {
        message: Lb,
        itemNames: Qb
      } = bb;
      const Vb = GS(),
        {
          t: Hb
        } = (0, FV.F)(),
        [Sb, rb] = (0, Yb.useState)(!1),
        [fb, mb] = function(bb) {
          const [Lb, Qb] = zA((Lb => bb.includes(Lb)), bb);
          return [xA(Lb, bb), Qb]
        }(Lb.baf2CoreBankPaused),
        Ab = new Set(fb),
        Fb = [...Lb.baf2CoreBanked];
      for (const Yb of Ab) Fb.some((bb => {
        let [Lb] = bb;
        return Lb === Yb
      })) || Fb.push([Yb, 0]);
      return 0 === Fb.length ? null : (0, HH.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, HH.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Sb,
          onClick: () => {
            rb(!Sb)
          },
          children: [(0, HH.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Hb(`${PA}coreBankedLater`)
          }), (0, HH.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Fb.map((bb => {
              let [Lb, Qb] = bb;
              const Yb = Ab.has(Lb);
              return (0, HH.jsxs)("span", {
                className: rV()({
                  Paused: Yb
                }),
                title: Yb ? Hb(`${PA}coreBankPausedTag`) : void 0,
                children: [(0, HH.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, HH.jsx)(XV.c, {
                    itemName: Lb,
                    amount: 0
                  })
                }), Qb, Yb && (0, HH.jsx)(wV.b, {
                  name: "pause"
                })]
              }, Lb)
            }))
          }), (0, HH.jsx)(wV.b, {
            name: Sb ? "angle-up" : "angle-down"
          })]
        }), Sb && (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)("ul", {
            children: Fb.map((bb => {
              let [Lb, Yb] = bb;
              const Sb = Ab.has(Lb);
              return (0, HH.jsxs)("li", {
                children: [(0, HH.jsxs)(GA, {
                  item: Lb,
                  itemNames: Qb,
                  children: [(0, HH.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Yb
                  }), Sb && (0, HH.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Hb(`${PA}coreBankPausedTag`)
                  })]
                }), (0, HH.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, HH.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Yb,
                    onClick: () => {
                      Vb.send(lb, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Lb,
                        baf2CoreAmount: Yb
                      })
                    },
                    children: Hb(`${PA}coreTake`)
                  }), (0, HH.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Vb.send(lb, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Lb
                      }), mb(Lb, !Sb)
                    },
                    children: Hb(Sb ? `${PA}coreBankResume` : `${PA}coreBankStop`)
                  })]
                })]
              }, Lb)
            }))
          }), (0, HH.jsx)("p", {
            className: "Baf2CoreHint",
            children: Hb(`${PA}coreBankNote`)
          })]
        })]
      })
    }
    const JA = "buildAFactory2Game:";

    function eA(bb) {
      const Lb = Math.max(0, Math.floor(bb));
      return `${Math.floor(Lb/60)}:${String(Lb%60).padStart(2,"0")}`
    }

    function KA(bb) {
      let {
        item: Lb
      } = bb;
      return (0, HH.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, HH.jsx)(XV.c, {
          itemName: Lb,
          amount: 0
        })
      })
    }

    function pA() {
      return (0, HH.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, HH.jsx)(wV.b, {
          name: "bolt"
        })
      })
    }

    function MA(bb) {
      let {
        charge: Lb,
        hint: Qb,
        itemNames: Yb
      } = bb;
      const Vb = GS(),
        {
          t: Hb
        } = (0, FV.F)(),
        [Sb, rb, fb, mb, Ab, Fb, wb] = Lb,
        [Xb, Gb] = function(bb) {
          var Lb;
          const [Qb, Yb] = zA((() => bb), bb);
          return [NA(null !== (Lb = Qb.get("")) && void 0 !== Lb ? Lb : null, bb), bb => {
            Yb("", bb)
          }]
        }(wb),
        Tb = Xb === wb ? Fb : !Xb,
        kb = mb >= Ab,
        ib = Sb.find((bb => {
          let [, Lb, Qb] = bb;
          return Qb < .9 * Lb
        }));
      let ab = `${JA}coreChargeWaiting`,
        Nb = {};
      return kb ? ab = `${JA}coreChargeDone` : Xb ? ab = `${JA}coreChargeStopped` : Tb && Qb ? (ab = `${JA}${Qb[0]}`, Nb = {
        item: (0, tV.g)(Hb, Qb[1])
      }) : Tb && ib ? (ab = `${JA}coreChargeShort`, Nb = {
        item: (0, tV.g)(Hb, ib[0])
      }) : Tb && rb > 0 && !fb ? ab = `${JA}coreChargePower` : Tb && (ab = `${JA}coreChargeRunning`), (0, HH.jsxs)("div", {
        className: rV()("Baf2CoreCharge", {
          Waiting: !Tb && !kb,
          Done: kb
        }),
        children: [(0, HH.jsxs)("h4", {
          children: [Hb(`${JA}coreChargeTitle`), (0, HH.jsx)("span", {
            children: Hb(`${JA}coreChargeProgress`, {
              done: eA(mb),
              need: eA(Ab)
            })
          })]
        }), (0, HH.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, HH.jsx)("div", {
            style: {
              width: 100 * Math.min(mb, Ab) / Ab + "%"
            }
          })
        }), (0, HH.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Sb.map((bb => {
            var Lb;
            let [Qb, Vb, Sb] = bb;
            const rb = Sb >= .9 * Vb;
            return (0, HH.jsxs)("li", {
              className: rV()({
                Done: rb,
                Short: Tb && !rb
              }),
              children: [(0, HH.jsx)(KA, {
                item: Qb
              }), (0, HH.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, HH.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, HH.jsx)(GV.d, {
                    text: null !== (Lb = Yb[Qb]) && void 0 !== Lb ? Lb : Qb
                  }), (0, HH.jsx)("span", {
                    children: Hb(`${JA}coreChargeItem`, {
                      now: String(Sb),
                      need: String(Vb)
                    })
                  })]
                }), (0, HH.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, HH.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Sb/Vb)}%`
                    }
                  })
                })]
              })]
            }, Qb)
          })), rb > 0 && (0, HH.jsxs)("li", {
            className: rV()("Baf2CoreChargePower", {
              Short: Tb && !fb
            }),
            children: [(0, HH.jsx)(pA, {}), (0, HH.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, HH.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, HH.jsx)("span", {
                  children: Hb(`${JA}coreChargePowerRow`, {
                    power: VL(rb)
                  })
                })
              })
            })]
          })]
        }), (0, HH.jsx)("p", {
          className: "Baf2CoreHint",
          children: Hb(ab, Nb)
        }), !kb && (Tb || Xb) && (0, HH.jsx)("button", {
          type: "button",
          className: rV()("Baf2CoreChargeToggle", {
            Stopped: Xb
          }),
          onClick: () => {
            Vb.send(lb, {
              baf2CoreAction: "chargePause"
            }), Gb(!Xb)
          },
          children: Hb(Xb ? `${JA}coreChargeRestart` : `${JA}coreChargeStop`)
        })]
      })
    }

    function oA(bb) {
      let {
        charge: Lb,
        reached: Qb,
        itemNames: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)();
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2CoreCharge", {
          Done: Qb
        }),
        children: [(0, HH.jsxs)("h4", {
          children: [Vb(`${JA}coreChargeTitle`), (0, HH.jsx)("span", {
            children: Vb(`${JA}coreChargeSpecTime`, {
              time: eA(Lb.seconds)
            })
          })]
        }), (0, HH.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Lb.items.map((bb => {
            var Lb;
            let {
              item: Hb,
              amount: Sb
            } = bb;
            return (0, HH.jsxs)("li", {
              className: rV()({
                Done: Qb
              }),
              children: [(0, HH.jsx)(KA, {
                item: Hb
              }), (0, HH.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, HH.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, HH.jsx)(GV.d, {
                    text: null !== (Lb = Yb[Hb]) && void 0 !== Lb ? Lb : Hb
                  }), (0, HH.jsx)("span", {
                    children: Vb(`${JA}coreChargeSpecItem`, {
                      need: String(Sb)
                    })
                  })]
                })
              })]
            }, Hb)
          })), Lb.powerPerS > 0 && (0, HH.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, HH.jsx)(pA, {}), (0, HH.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, HH.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, HH.jsx)("span", {
                  children: Vb(`${JA}coreChargePowerRow`, {
                    power: VL(Lb.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const jA = "buildAFactory2Game:";

    function IA(bb) {
      let {
        def: Lb,
        reached: Qb,
        banked: Yb,
        itemNames: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)();
      return (0, HH.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Lb.cost.map((bb => {
          let {
            item: Lb,
            amount: Sb
          } = bb;
          const rb = Qb ? 0 : Yb(Lb);
          return (0, HH.jsx)("li", {
            children: (0, HH.jsx)(GA, {
              item: Lb,
              itemNames: Vb,
              children: (0, HH.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: rb > 0 ? Hb(`${jA}coreBankedFor`, {
                  amount: String(rb),
                  total: String(Sb)
                }) : `\xd7${Sb}`
              })
            })
          }, Lb)
        }))
      })
    }

    function EA(bb, Lb) {
      if (Lb >= Ab()) return bb(`${jA}coreMaxTier`);
      const Qb = mb[Lb + 1];
      return Qb && !Qb.startsWith("upgradeCore") ? bb(`${jA}coreGateQuest`, {
        quest: bb(`${jA}quest_${Qb}`)
      }) : bb(`${jA}coreGateClosed`)
    }

    function OA() {
      const {
        t: bb
      } = (0, FV.F)(), Lb = GS(), Qb = (0, Yb.useRef)(null), Vb = (0, Yb.useRef)(Date.now());
      return Nm(!0, Qb), (0, HH.jsx)("div", {
        ref: Qb,
        className: "Baf2CoreGrow",
        children: (0, HH.jsx)(QS.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Vb.current >= 600 && Lb.send(lb, {
              baf2CoreAction: "submit"
            })
          },
          children: bb(`${jA}coreGrow`)
        })
      })
    }

    function BA(bb) {
      let {
        message: Lb,
        itemNames: Qb,
        next: Yb
      } = bb;
      const Vb = GS(),
        {
          t: Hb
        } = (0, FV.F)(),
        Sb = Lb.baf2CoreTier,
        rb = Lb.baf2CoreReady,
        fb = Lb.baf2CoreNeeds.filter((bb => {
          let [, Lb, Qb, Yb] = bb;
          return Yb > 0 && Lb < Qb
        })),
        mb = Lb.baf2CoreNeeds.every((bb => {
          let [, Lb, Qb] = bb;
          return Lb >= Qb
        })),
        Ab = Lb.baf2CoreKeep;
      return (0, HH.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [rb && (0, HH.jsx)(OA, {}), (0, HH.jsx)("h3", {
            children: Hb(`${jA}coreBring`)
          }), (0, HH.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Lb.baf2CoreNeeds.map((bb => {
              let [Lb, Yb, Sb, rb] = bb;
              return (0, HH.jsxs)("li", {
                className: rV()({
                  Done: Yb >= Sb
                }),
                children: [(0, HH.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, HH.jsx)(XV.c, {
                    itemName: Lb,
                    amount: 0
                  })
                }), (0, HH.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, HH.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, HH.jsx)(GV.d, {
                      text: Qb[Lb]
                    }), (0, HH.jsxs)("span", {
                      children: [Yb, "/", Sb]
                    })]
                  }), (0, HH.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, HH.jsx)("div", {
                      style: {
                        width: 100 * Yb / Sb + "%"
                      }
                    }), rb > 0 && (0, HH.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * rb / Sb + "%"
                      }
                    })]
                  })]
                }), rb > 0 && Yb < Sb && (0, HH.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Vb.send(lb, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Lb
                    })
                  },
                  children: Hb(`${jA}coreDeposit`, {
                    amount: String(rb)
                  })
                })]
              }, Lb)
            }))
          }), Lb.baf2CoreCharge && (0, HH.jsx)(MA, {
            charge: Lb.baf2CoreCharge,
            hint: Lb.baf2CoreChargeHint,
            itemNames: Qb
          }), !rb && fb.length > 1 && (0, HH.jsx)(QS.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Vb.send(lb, {
                baf2CoreAction: "submit"
              })
            },
            children: Hb(`${jA}coreHandOver`)
          }), !rb && void 0 !== Ab && (0, HH.jsx)("p", {
            className: "Baf2CoreHint",
            children: Hb(`${jA}coreKeepRest`, {
              item: (0, tV.g)(Hb, Ab)
            })
          }), !rb && !mb && 0 === fb.length && void 0 === Ab && (0, HH.jsx)("p", {
            className: "Baf2CoreHint",
            children: Hb(`${jA}coreNothingHeld`)
          }), (0, HH.jsx)(gA, {
            message: Lb,
            itemNames: Qb
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HH.jsx)("h3", {
            children: Hb(`${jA}coreRewards`)
          }), (0, HH.jsx)(aA, {
            def: Yb,
            tier: Sb + 1,
            itemNames: Qb
          })]
        })]
      })
    }

    function hA(bb) {
      let {
        message: Lb,
        itemNames: Qb,
        shown: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), Hb = Lb.baf2CoreTier, Sb = ib(Yb), rb = Yb <= Hb, fb = new Map(Lb.baf2CoreBanked), mb = !ab(Hb, Nb(Lb)) && Yb === Hb;
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2CoreBody", {
          Locked: !rb
        }),
        children: [(0, HH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HH.jsx)("h3", {
            children: Vb(rb ? `${jA}coreItTook` : `${jA}coreItNeeds`)
          }), 0 === Sb.cost.length && (0, HH.jsx)("p", {
            className: "Baf2CoreHint",
            children: Vb(`${jA}coreTierStart`)
          }), Sb.cost.length > 0 && (0, HH.jsx)(IA, {
            def: Sb,
            reached: rb,
            banked: bb => {
              var Lb;
              return function(bb, Lb, Qb, Yb) {
                let Vb = bb;
                for (let Sb = Lb + 2; Sb <= Qb; Sb++) {
                  var Hb;
                  const bb = ib(Sb).cost.find((bb => bb.item === Yb)),
                    Lb = Math.min(Vb, null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.amount) && void 0 !== Hb ? Hb : 0);
                  if (Sb === Qb) return Lb;
                  Vb -= Lb
                }
                return 0
              }(null !== (Lb = fb.get(bb)) && void 0 !== Lb ? Lb : 0, Hb, Yb, bb)
            },
            itemNames: Qb
          }), Sb.charge && (0, HH.jsx)(oA, {
            charge: Sb.charge,
            reached: rb,
            itemNames: Qb
          }), mb && (0, HH.jsxs)(HH.Fragment, {
            children: [(0, HH.jsx)("p", {
              className: "Baf2CoreHint",
              children: EA(Vb, Hb)
            }), (0, HH.jsx)(gA, {
              message: Lb,
              itemNames: Qb
            })]
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HH.jsx)("h3", {
            children: Vb(rb ? `${jA}coreGave` : `${jA}coreLockedRewards`)
          }), (0, HH.jsx)(aA, {
            def: Sb,
            tier: Yb,
            itemNames: Qb
          })]
        })]
      })
    }

    function tA(bb, Lb) {
      const {
        key: Qb,
        params: Yb
      } = Xb(Lb - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return bb(`${jA}${Qb}`, Yb)
    }
    const CA = "buildAFactory2Game:",
      qA = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      uA = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function cA(bb) {
      let {
        view: Lb,
        close: Qb,
        askIslands: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), [Sb, rb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => {
        if (!Sb) return;
        const bb = window.setTimeout((() => {
          rb(!1)
        }), lV.d);
        return () => {
          window.clearTimeout(bb)
        }
      }), [Sb]);
      const {
        message: fb,
        itemNames: mb
      } = Lb, Ab = fb.baf2CoreTier, Fb = ib(Ab), wb = ab(Ab, Nb(fb)), [Tb, kb] = fb.baf2CoreMachines, [lb, sb] = fb.baf2CoreBelts, xb = fb.baf2CoreStorage, zb = fb.baf2CoreReady, [Pb, gb] = (0, Yb.useState)(null), Jb = (null === Pb || void 0 === Pb ? void 0 : Pb.at) === Ab && Pb.ready === zb ? Pb.tier : wb ? Ab + 1 : Ab;
      let eb = "coreTierLocked";
      Jb <= Ab ? eb = "coreTierReached" : Jb === Ab + 1 && (eb = "coreTierNext");
      const Kb = Hb(`${CA}${ib(Jb).nameKey}`),
        pb = Jb === Ab + 1 ? wb : null,
        Mb = Xb(Jb, {
          tier: eb,
          stage: qA[eb],
          atomic: uA[eb]
        }),
        ob = Hb(`${CA}${Mb.key}`, {
          ...Mb.params,
          name: Kb
        }),
        jb = Xb(Ab, Gb),
        Ib = Hb(`${CA}${jb.key}`, {
          ...jb.params,
          name: Hb(`${CA}${Fb.nameKey}`)
        });
      return (0, HH.jsx)(LS.d, {
        close: Qb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Hb(`${CA}coreTitle`)
              }), void 0 !== fb.baf2CoreIslandName && (0, HH.jsx)("p", {
                className: "Baf2CoreIsland",
                children: fb.baf2CoreIslandName
              }), (0, HH.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, HH.jsx)("span", {
                  children: Ib
                }), (0, HH.jsx)("span", {
                  className: rV()({
                    Full: Tb >= kb
                  }),
                  children: Hb(`${CA}coreMachineCount`, {
                    amount: String(Tb),
                    total: String(kb)
                  })
                }), (0, HH.jsx)("span", {
                  className: rV()({
                    Full: lb >= sb
                  }),
                  children: Hb(`${CA}coreBeltCount`, {
                    amount: String(lb),
                    total: String(sb)
                  })
                }), void 0 !== xb && (0, HH.jsx)("span", {
                  className: rV()({
                    Full: xb[0] >= xb[1]
                  }),
                  children: Hb(`${CA}coreStorageCount`, {
                    amount: String(xb[0]),
                    total: String(xb[1])
                  })
                })]
              })]
            }), (0, HH.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [fb.baf2CoreIslands && (0, HH.jsx)(QS.e, {
                className: "Baf2CoreIslandsButton",
                disabled: Sb,
                onClick: () => {
                  rb(!0), Vb()
                },
                children: Hb(`${CA}islandsOpenButton`)
              }), (0, HH.jsx)(QS.j, {
                onClick: Qb
              })]
            })]
          }), (0, HH.jsx)(wA, {
            tier: Ab,
            shown: Jb,
            wX: bb => {
              gb({
                tier: bb,
                at: Ab,
                ready: zb
              })
            }
          }), (0, HH.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ob, Jb > Ab + 1 && (0, HH.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: tA(Hb, Jb)
            })]
          }), 6 === Jb && Jb > Ab && (0, HH.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Hb(`${CA}coreStagesNote`)
          }), 11 === Jb && Jb > Ab && (0, HH.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Hb(`${CA}coreAtomicNote`)
          }), pb && (0, HH.jsx)(BA, {
            message: fb,
            itemNames: mb,
            next: pb
          }), !pb && (0, HH.jsx)(hA, {
            message: fb,
            itemNames: mb,
            shown: Jb
          })]
        })
      })
    }
    const yA = {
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
    const WA = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: cV,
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

    function DA(bb) {
      return bb.baf2DropCometOreOnly ? "dropCometOre" : bb.baf2DropCometIsotope ? "seed" === bb.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function UA(bb) {
      let {
        message: Lb,
        quests: Qb,
        close: Vb,
        leave: Hb
      } = bb;
      const Sb = GS(),
        {
          t: rb
        } = (0, FV.F)(),
        fb = (0, pm.h)(NV, Qb.get()),
        mb = function(bb) {
          var Lb;
          if (!pb(bb.tutorial)) return null;
          const Qb = bb.rows.find((bb => bb.current)),
            Yb = Qb ? yA[Qb.key] : void 0;
          return null !== (Lb = null !== Yb && void 0 !== Yb ? Yb : bb.side ? yA[bb.side.row.key] : void 0) && void 0 !== Lb ? Lb : null
        }(fb),
        Ab = null === fb.tier || DV(fb.tier),
        Fb = Ab ? WA : WA.filter((bb => {
          let {
            item: Lb
          } = bb;
          return Lb !== cV
        })),
        [wb, Xb] = (0, Yb.useState)(null),
        Gb = null !== wb && void 0 !== wb ? wb : !Lb.baf2DropFoundSalvage && Ab,
        Tb = Lb.baf2DropRuinDistance,
        kb = Lb.baf2DropComet,
        ib = Lb.baf2DropOldWorks,
        ab = Lb.baf2DropGrove,
        lb = function(bb) {
          return 2 + Number(void 0 !== bb.baf2DropComet) + Number(!!bb.baf2DropOwedComet || void 0 !== bb.baf2DropOwedWaitMinutes) + Number(void 0 !== bb.baf2DropDigDistance) + Number(void 0 !== bb.baf2DropOldWorks) + Number(void 0 !== bb.baf2DropGrove)
        }(Lb),
        Nb = bb => {
          Sb.send("baf2Drop", {
            baf2DropTo: bb
          }), Hb()
        };
      let sb = rb("buildAFactory2Game:dropRuinNone");
      if (null !== Tb) {
        let bb = Lb.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Lb.baf2DropRuinOldWorks && (bb = "dropRuinOldWorks");
        const Qb = void 0 === Lb.baf2DropRuinCluster ? rb("buildAFactory2Game:dropRuinOpen") : rb("buildAFactory2Game:dropRuinCluster", {
          count: String(Lb.baf2DropRuinCluster)
        });
        sb = `${rb(`buildAFactory2Game:${bb}`,{distance:String(Tb)})} ${Qb}`
      }
      let xb = rb("buildAFactory2Game:dropBelowDescription");
      void 0 !== Lb.baf2DropBelowLook && (xb = rb("buildAFactory2Game:dropBelowLook", {
        look: rb(Lb.baf2DropBelowLook)
      }));
      const zb = "buildAFactory2Game:wildsRegion_survivorGrove" === Lb.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Pb = YH(rb, 60 * function(bb) {
          const [Lb, Qb] = (0, Yb.useState)((() => Date.now())), [Vb, Hb] = (0, Yb.useState)(Lb);
          return (0, Yb.useEffect)((() => {
            const bb = Date.now();
            Qb(bb), Hb(bb)
          }), [bb]), (0, Yb.useEffect)((() => {
            const bb = window.setInterval((() => {
              Hb(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(bb)
            }
          }), []), Math.max(1, bb.baf2DropRenewMinutes - Math.floor((Vb - Lb) / 6e4))
        }(Lb)),
        gb = function(bb, Lb, Qb) {
          return "ruin" === bb && !Qb || "owed" === bb && !Lb.baf2DropOwedComet ? null : bb
        }(mb, Lb, null !== Tb),
        Jb = function(bb) {
          for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
          return rV()("Baf2DropTile", ...Qb, {
            Wanted: gb === bb
          })
        };
      return (0, HH.jsx)(LS.d, {
        close: Vb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HH.jsxs)("section", {
          className: rV()("Baf2Panel Baf2DropMap", {
            Many: lb >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: rb("buildAFactory2Game:dropMapTitle")
              }), (0, HH.jsx)("p", {
                children: rb("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, HH.jsx)(QS.j, {
              onClick: Vb
            })]
          }), (0, HH.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== kb && (0, HH.jsxs)(QS.F, {
              className: Jb("comet", "Baf2DropComet"),
              onClick: () => {
                Nb("comet")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropComet")
              }), (0, HH.jsx)("span", {
                children: rb(`buildAFactory2Game:${DA(Lb)}`, {
                  distance: String(kb)
                })
              })]
            }), Lb.baf2DropOwedComet && (0, HH.jsxs)(QS.F, {
              className: Jb("owed", "Baf2DropComet"),
              onClick: () => {
                Nb("owed")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropOwedComet")
              }), (0, HH.jsx)("span", {
                children: Lb.baf2DropOwedIsotope ? rb("buildAFactory2Game:dropOwedIsotopeDescription") : rb("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Lb.baf2DropOwedWaitMinutes && (0, HH.jsxs)(QS.F, {
              className: Jb("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropOwedComet")
              }), (0, HH.jsx)("span", {
                children: rb("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Lb.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, HH.jsxs)(QS.e, {
              className: Jb("below"),
              onClick: () => {
                Nb("below")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropBelow")
              }), (0, HH.jsx)("span", {
                children: xb
              })]
            }), void 0 !== Lb.baf2DropDigDistance && (0, HH.jsxs)(QS.t, {
              className: Jb("dig"),
              onClick: () => {
                Nb("dig")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropDig")
              }), (0, HH.jsx)("span", {
                children: rb("buildAFactory2Game:dropDigDescription", {
                  distance: String(Lb.baf2DropDigDistance),
                  y: QH(Lb.baf2DropDigY)
                })
              })]
            }), void 0 !== ab && (0, HH.jsxs)(QS.t, {
              className: Jb("grove", "Baf2DropGrove"),
              onClick: () => {
                Nb("grove")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropGrove")
              }), (0, HH.jsx)("span", {
                children: rb(`buildAFactory2Game:${zb}`, {
                  distance: String(ab)
                })
              })]
            }), (0, HH.jsxs)(QS.m, {
              className: Jb("ruin"),
              disabled: null === Tb,
              onClick: () => {
                Nb("ruin")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropRuin")
              }), (0, HH.jsx)("span", {
                children: sb
              })]
            }), void 0 !== ib && (0, HH.jsxs)(QS.S, {
              className: Jb("works"),
              onClick: () => {
                Nb("works")
              },
              children: [(0, HH.jsx)("strong", {
                children: rb("buildAFactory2Game:dropOldWorks")
              }), (0, HH.jsx)("span", {
                children: rb("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(ib)
                })
              })]
            })]
          }), (0, HH.jsx)("p", {
            className: "Baf2DropRenew",
            children: rb("buildAFactory2Game:dropRenew", {
              time: Pb
            })
          }), (0, HH.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Gb,
            onToggle: bb => {
              bb.currentTarget.open !== Gb && Xb(bb.currentTarget.open)
            },
            children: [(0, HH.jsx)("summary", {
              children: rb("buildAFactory2Game:dropSalvageWhat")
            }), (0, HH.jsx)("p", {
              children: rb("buildAFactory2Game:dropSalvageIntro")
            }), (0, HH.jsx)("ul", {
              children: Fb.map((bb => {
                let {
                  item: Lb,
                  nameKey: Qb,
                  useKey: Yb,
                  params: Vb
                } = bb;
                return (0, HH.jsxs)("li", {
                  children: [(0, HH.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, HH.jsx)(XV.c, {
                      itemName: Lb,
                      amount: 0
                    })
                  }), (0, HH.jsxs)("span", {
                    children: [(0, HH.jsx)("strong", {
                      children: rb(Qb)
                    }), ": ", rb(Yb, Vb)]
                  })]
                }, Lb)
              }))
            })]
          })]
        })
      })
    }
    const ZA = "buildAFactory2Game:";

    function nA(bb, Lb) {
      return bb.sendIslandEdit(QL, {
        baf2CoopAction: "leave",
        baf2IslandId: Lb.baf2IslandId
      })
    }

    function vA(bb) {
      let {
        card: Lb,
        canRename: Qb,
        done: Vb,
        t: Hb
      } = bb;
      const Sb = GS(),
        [rb, fb] = (0, Yb.useState)(Lb.baf2IslandName),
        mb = nf(rb),
        Ab = "" === mb || vf(mb),
        Fb = () => {
          !Ab && Qb && (mb !== Lb.baf2IslandName ? Vb(Sb.sendIslandEdit(LL, {
            baf2IslandsAction: "rename",
            baf2IslandId: Lb.baf2IslandId,
            baf2IslandName: mb
          })) : Vb(null))
        },
        wb = () => {
          Vb(null)
        };
      return (0, HH.jsxs)("div", {
        className: "Baf2IslandForm",
        ...am(wb),
        children: [(0, HH.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Hb(`${ZA}islandsRenameLabel`), (0, HH.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: rb,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lm,
            onChange: bb => {
              fb(bb.target.value)
            },
            ...im(Fb, wb)
          })]
        }), "" === mb && (0, HH.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Hb(`${ZA}islandsRenameEmpty`)
        }), vf(mb) && (0, HH.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Hb(`${ZA}islandsNameReserved`)
        }), (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, HH.jsx)(QS.t, {
            disabled: Ab || !Qb,
            onClick: Fb,
            children: Hb(`${ZA}islandsRenameSave`)
          }), (0, HH.jsx)(QS.e, {
            onClick: wb,
            children: Hb(`${ZA}islandsCancel`)
          })]
        })]
      })
    }

    function RA(bb) {
      let {
        card: Lb,
        canDelete: Qb,
        done: Vb,
        t: Hb
      } = bb;
      const Sb = GS(),
        [rb, fb] = (0, Yb.useState)(""),
        mb = function(bb, Lb) {
          return nf(bb).toLowerCase() === nf(Lb).toLowerCase()
        }(rb, Lb.baf2IslandName),
        Ab = () => {
          mb && Qb && Vb(Sb.sendIslandEdit(LL, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Lb.baf2IslandId
          }))
        },
        Fb = () => {
          Vb(null)
        },
        wb = rm("name"),
        [Xb, Gb = ""] = Hb(`${ZA}islandsDeleteConfirm`, {
          name: wb
        }).split(wb);
      return (0, HH.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...am(Fb),
        children: [(0, HH.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, HH.jsxs)("span", {
            children: [Xb, (0, HH.jsx)("strong", {
              children: Lb.baf2IslandName
            }), Gb]
          }), (0, HH.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: rb,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lm,
            onChange: bb => {
              fb(bb.target.value)
            },
            ...im(Ab, Fb)
          })]
        }), Xm(Lb) && (0, HH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Hb(`${ZA}islandsDeleteLeftBack`)
        }), (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, HH.jsx)(QS.S, {
            disabled: !mb || !Qb,
            onClick: Ab,
            children: Hb(`${ZA}islandsDeleteForGood`)
          }), (0, HH.jsx)(QS.e, {
            onClick: Fb,
            children: Hb(`${ZA}islandsCancel`)
          })]
        })]
      })
    }

    function dA(bb) {
      let {
        members: Lb,
        t: Qb
      } = bb;
      const Yb = Lb.length;
      return (0, HH.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, HH.jsxs)("span", {
          children: [1 === Yb ? Qb(`${ZA}islandsPlayersOne`) : Qb(`${ZA}islandsPlayers`, {
            count: String(Yb)
          }), " "]
        }), Lb.map(((bb, Lb) => (0, HH.jsxs)("span", {
          className: rV()("Baf2IslandMember", {
            Here: bb.baf2MemberHere
          }),
          title: bb.baf2MemberHere ? Qb(`${ZA}islandsPlayerHere`) : void 0,
          children: [bb.baf2MemberName, Lb < Yb - 1 ? ", " : ""]
        }, bb.baf2MemberKey)))]
      })
    }

    function bF(bb) {
      let {
        card: Lb,
        answered: Qb,
        nowMs: Vb,
        t: Hb
      } = bb;
      const Sb = GS(),
        [rb, fb] = (0, Yb.useState)(new Map),
        mb = Xm(Lb);
      if (!mb) return null;
      return (0, HH.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, HH.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Hb(`${ZA}islandsLeftTitle`)
        }), (0, HH.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: mb.left.map((bb => {
            const Yb = bb.baf2LeftKey,
              Ab = Tm(rb.get(Yb), Qb, Vb),
              Fb = function(bb) {
                return 1 === bb ? [`${Wf}islandsLeftItemsOne`] : [`${Wf}islandsLeftItems`, {
                  count: String(bb)
                }]
              }(bb.baf2LeftItems);
            return (0, HH.jsx)("li", {
              className: rV()("Baf2IslandPerson", {
                Pending: Ab
              }),
              children: (0, HH.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, HH.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: bb.baf2LeftName
                }), (0, HH.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Hb(Fb[0], Fb[1])
                }), mb.claim && (0, HH.jsx)(QS.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: Ab,
                  onClick: () => {
                    (bb => {
                      const Qb = Sb.sendIslandEdit(QL, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Lb.baf2IslandId,
                        baf2LeftKey: bb
                      });
                      fb((Lb => new Map(Lb).set(bb, {
                        atMs: Date.now(),
                        answer: Qb
                      })))
                    })(Yb)
                  },
                  children: Hb(`${ZA}islandsClaim`)
                })]
              })
            }, Yb)
          }))
        }), mb.goThere && (0, HH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Hb(`${ZA}islandsClaimGoThere`)
        })]
      })
    }

    function LF(bb) {
      let {
        card: Lb,
        view: Qb,
        blocked: Vb,
        maxIslands: Hb,
        answered: Sb,
        nowMs: rb,
        done: fb,
        openSocial: mb,
        t: Ab
      } = bb;
      const Fb = GS(),
        [wb, Xb] = (0, Yb.useState)(new Map),
        [Gb, Tb] = (0, Yb.useState)(new Map),
        [kb, ib] = (0, Yb.useState)(null),
        ab = (0, Yb.useRef)(null);
      zm(ab);
      const lb = Lb.baf2IslandId,
        Nb = Lb.baf2IslandCoop,
        sb = null !== Nb && void 0 !== Nb && Nb.baf2CoopMembers.some((bb => bb.baf2MemberKey === kb)) ? kb : null,
        xb = function(bb, Lb) {
          const Qb = bb.baf2IslandCoop;
          return Qb && Gm(Qb) || null !== Lb ? void 0 : bb.baf2IslandInvitable
        }(Lb, Vb),
        zb = function(bb, Lb) {
          const Qb = bb.baf2IslandCoop;
          return Qb && Gm(Qb) ? {
            key: `${Wf}islandsCoopFull`,
            params: {
              max: String(Qb.baf2CoopMax)
            }
          } : void 0 !== bb.baf2IslandInvitable && null === Lb || Qb && !Qb.baf2CoopManageHere ? null : "degraded" === Lb || "stuck" === Lb ? {
            key: `${Wf}islandsInviteNotLoaded`
          } : null === Lb || function(bb) {
            return "notHome" === bb || "wilds" === bb || "visiting" === bb
          }(Lb) || Lm(Lb) ? {
            key: `${Wf}islandsInviteGoThere`
          } : {
            key: `${Wf}islandsInviteBusy`
          }
        }(Lb, Vb),
        Pb = () => {
          var bb;
          ib(null), null === (bb = ab.current) || void 0 === bb || bb.focus()
        };
      return (0, HH.jsxs)("div", {
        ref: ab,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...am(null === sb ? fb : Pb),
        children: [Nb && (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Ab(`${ZA}islandsPlayersTitle`, {
              count: String(Nb.baf2CoopMembers.length),
              max: String(Nb.baf2CoopMax)
            })
          }), (0, HH.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Nb.baf2CoopMembers.map(((bb, Lb) => {
              const Yb = bb.baf2MemberKey,
                Vb = Tm(wb.get(Yb), Sb, rb);
              return (0, HH.jsxs)("li", {
                className: rV()("Baf2IslandPerson", {
                  Pending: Vb
                }),
                children: [(0, HH.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, HH.jsx)("span", {
                    className: rV()("Baf2IslandPersonName", {
                      Here: bb.baf2MemberHere
                    }),
                    children: bb.baf2MemberName
                  }), bb.baf2MemberHere && (0, HH.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Ab(`${ZA}islandsPlayerHere`)
                  }), 0 === Lb && (0, HH.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Ab(`${ZA}islandsPlayerOwner`)
                  }), Qb.remove && Lb > 0 && !Vb && sb !== Yb && (0, HH.jsx)(QS.U, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var bb;
                      ib(Yb), null === (bb = ab.current) || void 0 === bb || bb.focus()
                    },
                    children: Ab(`${ZA}islandsRemove`)
                  })]
                }), sb === Yb && (0, HH.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, HH.jsx)("p", {
                    children: fm(Ab, `${ZA}islandsRemoveConfirm`, {
                      player: bb.baf2MemberName
                    })
                  }), (0, HH.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, HH.jsx)(QS.S, {
                      onClick: () => {
                        (bb => {
                          const Lb = Fb.sendIslandEdit(QL, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: lb,
                            baf2MemberKey: bb.baf2MemberKey
                          });
                          Xb((Qb => new Map(Qb).set(bb.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Lb
                          }))), Pb()
                        })(bb)
                      },
                      children: Ab(`${ZA}islandsRemoveYes`)
                    }), (0, HH.jsx)(QS.e, {
                      onClick: Pb,
                      children: Ab(`${ZA}islandsCancel`)
                    })]
                  })]
                })]
              }, Yb)
            }))
          })]
        }), (void 0 !== xb || null !== zb) && (0, HH.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ab(`${ZA}islandsInviteTitle`)
        }), !Nb && (void 0 !== xb || null !== zb) && (0, HH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ab(`${ZA}islandsInviteShareNote`)
        }), 0 === (null === xb || void 0 === xb ? void 0 : xb.length) && (0, HH.jsx)(QF, {
          openSocial: mb,
          t: Ab
        }), void 0 !== xb && xb.length > 0 && (0, HH.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: xb.map((bb => {
            const Lb = !0 === bb.baf2InvitableSent || Tm(Gb.get(bb.baf2InvitableId), Sb, rb);
            return (0, HH.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, HH.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, HH.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: bb.baf2InvitableName
                }), bb.baf2InvitableFull && !Lb && (0, HH.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ab(`${ZA}islandsInviteTheirFull`, {
                    max: String(Hb)
                  })
                }), (Lb || !bb.baf2InvitableFull) && (0, HH.jsx)(QS.t, {
                  className: "Baf2IslandPersonButton",
                  disabled: Lb,
                  onClick: () => {
                    (bb => {
                      const Lb = Fb.sendIslandEdit(QL, {
                        baf2CoopAction: "invite",
                        baf2IslandId: lb,
                        baf2InvitableId: bb
                      });
                      Tb((Qb => new Map(Qb).set(bb, {
                        atMs: Date.now(),
                        answer: Lb
                      })))
                    })(bb.baf2InvitableId)
                  },
                  children: Ab(Lb ? `${ZA}islandsInvited` : `${ZA}islandsInvite`)
                })]
              })
            }, bb.baf2InvitableId)
          }))
        }), zb && (0, HH.jsx)(Jm, {
          note: zb,
          t: Ab
        }), (0, HH.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, HH.jsx)(QS.e, {
            onClick: fb,
            children: Ab(`${ZA}islandsDone`)
          })
        })]
      })
    }

    function QF(bb) {
      let {
        openSocial: Lb,
        t: Qb
      } = bb;
      return (0, HH.jsxs)(HH.Fragment, {
        children: [(0, HH.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Qb(Lb ? `${ZA}islandsInviteNobody` : `${ZA}islandsInviteNobodyGuest`)
        }), Lb && (0, HH.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, HH.jsx)(QS.e, {
            onClick: Lb,
            children: Qb("socialBar:social")
          })
        })]
      })
    }

    function YF(bb) {
      let {
        className: Lb,
        text: Qb,
        ConfirmButton: Vb,
        confirmLabel: Hb,
        canConfirm: Sb,
        send: rb,
        done: fb,
        t: mb
      } = bb;
      const Ab = (0, Yb.useRef)(null);
      zm(Ab);
      const Fb = () => {
        fb(null)
      };
      return (0, HH.jsxs)("div", {
        ref: Ab,
        tabIndex: -1,
        className: rV()("Baf2IslandForm", Lb),
        ...am(Fb),
        children: [(0, HH.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Qb
        }), (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, HH.jsx)(Vb, {
            disabled: !Sb,
            onClick: () => {
              Sb && fb(rb())
            },
            children: Hb
          }), (0, HH.jsx)(QS.e, {
            onClick: Fb,
            children: mb(`${ZA}islandsCancel`)
          })]
        })]
      })
    }

    function VF(bb) {
      return "hidden" !== bb
    }

    function HF(bb) {
      var Lb, Qb;
      let {
        card: Vb,
        keepOwn: Hb,
        blocked: Sb,
        maxIslands: rb,
        serverNowMs: fb,
        nowMs: mb,
        actions: Ab,
        full: Fb,
        waits: wb,
        answered: Xb,
        mode: Gb,
        setMode: Tb,
        pending: kb,
        onSent: ib,
        switchTo: ab,
        leave: lb,
        coopOn: Nb,
        openSocial: sb,
        t: xb
      } = bb;
      const zb = GS(),
        Pb = Vb.baf2IslandActive,
        gb = Pb ? null : function(bb, Lb) {
          if (bb <= 0) return null;
          const Qb = Lb - bb;
          if (Qb < RV) return [`${Wf}islandsPlayedJustNow`];
          if (Qb < Df) return [`${Wf}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Qb / RV))
          }];
          if (Qb < Uf) return [`${Wf}islandsPlayedHours`, {
            hours: String(Math.floor(Qb / Df))
          }];
          const Yb = Math.floor(Qb / Uf);
          return 1 === Yb ? [`${Wf}islandsPlayedDay`] : [`${Wf}islandsPlayedDays`, {
            days: String(Yb)
          }]
        }(Vb.baf2IslandLastPlayedMs, fb),
        Jb = void 0 === (eb = Vb.baf2IslandItems) ? null : 0 === eb ? [`${Wf}islandsItemsNone`] : 1 === eb ? [`${Wf}islandsItemsOne`] : [`${Wf}islandsItems`, {
          count: String(eb)
        }];
      var eb;
      const Kb = function(bb) {
          return bb ? 1 === bb ? [`${Wf}islandsWaitingOne`] : [`${Wf}islandsWaiting`, {
            count: String(bb)
          }] : null
        }(Vb.baf2IslandWaiting),
        pb = Vb.baf2IslandUnreadable,
        Mb = Vb.baf2IslandCoop,
        ob = wm(Vb, Ab, Hb, Fb, Nb, Sb),
        jb = (0, Yb.useRef)(null);
      Nm(null !== Gb, jb);
      const Ib = () => {
          var bb;
          Tb(null), null === (bb = jb.current) || void 0 === bb || bb.focus()
        },
        Eb = (bb, Lb) => {
          Ib(), null !== bb && ib(bb, Lb)
        },
        Ob = (bb, Lb) => xb(`${ZA}${bb}`, {
          time: YH(xb, Lb)
        });
      return (0, HH.jsxs)("li", {
        ref: jb,
        tabIndex: -1,
        className: rV()("Baf2IslandCard", {
          Active: Pb,
          Pending: kb,
          Shared: void 0 !== Mb
        }),
        children: [(0, HH.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, HH.jsx)("strong", {
            className: "Baf2IslandName",
            children: Vb.baf2IslandName
          }), Pb && (0, HH.jsx)("span", {
            className: "Baf2IslandBadge",
            children: xb(`${ZA}islandsOnThis`)
          }), Mb && (0, HH.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: xb(`${ZA}islandsShared`)
          })]
        }), "member" === (null === Mb || void 0 === Mb ? void 0 : Mb.baf2CoopRole) && (0, HH.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: fm(xb, `${ZA}islandsSharedBy`, {
            owner: Mb.baf2CoopOwner
          })
        }), void 0 !== pb && (0, HH.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: xb("newer" === pb ? `${ZA}islandsUnreadable` : `${ZA}islandsDamaged`)
        }), "corrupt" === pb && Fb && (0, HH.jsx)("p", {
          className: "Baf2IslandStats",
          children: xb(`${ZA}islandsDamagedFull`)
        }), void 0 === pb && (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)(gm, {
            tier: Vb.baf2IslandTier,
            t: xb
          }), (0, HH.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, HH.jsx)("span", {
              children: 1 === Vb.baf2IslandQuestsDone ? xb(`${ZA}islandsQuestsDoneOne`) : xb(`${ZA}islandsQuestsDone`, {
                count: String(Vb.baf2IslandQuestsDone)
              })
            }), (0, HH.jsx)("span", {
              children: 1 === Vb.baf2IslandMachines ? xb(`${ZA}islandsMachinesOne`) : xb(`${ZA}islandsMachines`, {
                count: String(Vb.baf2IslandMachines)
              })
            }), Jb && (0, HH.jsx)("span", {
              children: xb(Jb[0], Jb[1])
            }), Kb && (0, HH.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: xb(Kb[0], Kb[1])
            }), gb && (0, HH.jsx)("span", {
              children: xb(gb[0], gb[1])
            })]
          })]
        }), Mb && void 0 === Mb.baf2CoopState && "people" !== Gb && (0, HH.jsx)(dA, {
          members: Mb.baf2CoopMembers,
          t: xb
        }), null === Gb && (0, HH.jsx)(bF, {
          card: Vb,
          answered: Xb,
          nowMs: mb,
          t: xb
        }), ob.note && (0, HH.jsx)(Jm, {
          note: ob.note,
          className: rV()({
            Unreachable: void 0 !== (null === Mb || void 0 === Mb ? void 0 : Mb.baf2CoopState)
          }),
          t: xb
        }), "rename" === Gb && (0, HH.jsx)(vA, {
          card: Vb,
          canRename: "enabled" === ob.rename,
          done: Eb,
          t: xb
        }), "delete" === Gb && (0, HH.jsx)(RA, {
          card: Vb,
          canDelete: "enabled" === ob.delete,
          done: bb => {
            Eb(bb, Mb ? "delete" : void 0)
          },
          t: xb
        }), "people" === Gb && (0, HH.jsx)(LF, {
          card: Vb,
          view: ob,
          blocked: Sb,
          maxIslands: rb,
          answered: Xb,
          nowMs: mb,
          done: Ib,
          openSocial: sb,
          t: xb
        }), "leave" === Gb && (0, HH.jsx)(YF, {
          className: "Leave",
          text: fm(xb, `${ZA}islandsLeaveConfirm`, {
            island: Vb.baf2IslandName,
            owner: null !== (Lb = null === (Qb = Vb.baf2IslandCoop) || void 0 === Qb ? void 0 : Qb.baf2CoopOwner) && void 0 !== Lb ? Lb : ""
          }),
          ConfirmButton: QS.S,
          confirmLabel: xb(`${ZA}islandsLeaveYes`),
          canConfirm: "enabled" === ob.leave,
          send: () => nA(zb, Vb),
          done: bb => {
            Eb(bb, "leave"), null !== bb && Pb && lb()
          },
          t: xb
        }), "unshare" === Gb && (0, HH.jsx)(YF, {
          className: "Unshare",
          text: fm(xb, `${ZA}islandsStopSharingConfirm`, {
            island: Vb.baf2IslandName
          }),
          ConfirmButton: QS.t,
          confirmLabel: xb(`${ZA}islandsStopSharing`),
          canConfirm: "enabled" === ob.unshare,
          send: () => zb.sendIslandEdit(QL, {
            baf2CoopAction: "unshare",
            baf2IslandId: Vb.baf2IslandId
          }),
          done: bb => {
            Eb(bb), null !== bb && lb()
          },
          t: xb
        }), null === Gb && !kb && (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Vb.baf2IslandName,
          children: [VF(ob.switch) && (0, HH.jsx)(QS.t, {
            disabled: "enabled" !== ob.switch,
            onClick: ab,
            children: "tryAgain" === ob.switchLabel ? xb(`${ZA}islandsTryAgain`) : wb.switch > 0 ? Ob("islandsSwitchIn", wb.switch) : xb(`${ZA}islandsSwitch`)
          }), VF(ob.rename) && (0, HH.jsx)(QS.e, {
            disabled: "enabled" !== ob.rename,
            onClick: () => {
              Tb("rename")
            },
            children: xb(`${ZA}islandsRename`)
          }), VF(ob.people) && (0, HH.jsx)(QS.e, {
            disabled: "enabled" !== ob.people,
            onClick: () => {
              Tb("people")
            },
            children: xb("players" === ob.peopleLabel ? `${ZA}islandsPlayersButton` : `${ZA}islandsInviteButton`)
          }), VF(ob.unshare) && (0, HH.jsx)(QS.e, {
            disabled: "enabled" !== ob.unshare,
            onClick: () => {
              Tb("unshare")
            },
            children: xb(`${ZA}islandsStopSharing`)
          }), VF(ob.dismiss) && (0, HH.jsx)(QS.e, {
            disabled: "enabled" !== ob.dismiss,
            onClick: () => {
              ib(nA(zb, Vb), "dismiss"), Pb && lb()
            },
            children: xb(`${ZA}islandsDismiss`)
          }), VF(ob.leave) && (0, HH.jsx)(QS.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ob.leave,
            onClick: () => {
              Tb("leave")
            },
            children: Pb && wb.switch > 0 ? Ob("islandsLeaveIn", wb.switch) : xb(`${ZA}islandsLeave`)
          }), VF(ob.delete) && (0, HH.jsx)(QS.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ob.delete,
            onClick: () => {
              Tb("delete")
            },
            children: wb.change > 0 && ob.deleteWaits ? Ob("islandsDeleteIn", wb.change) : xb(`${ZA}islandsDelete`)
          })]
        })]
      })
    }
    const SF = "buildAFactory2Game:";

    function rF(bb) {
      let {
        invite: Lb,
        actions: Qb,
        full: Vb,
        maxIslands: Hb,
        waitSeconds: Sb,
        focus: rb,
        focused: fb,
        join: mb,
        decline: Ab,
        t: Fb
      } = bb;
      const [wb, Xb] = (0, Yb.useState)(!1), Gb = (0, Yb.useRef)(null);
      Nm(wb, Gb), (0, Yb.useEffect)((() => {
        var bb;
        rb && (Xb(!0), null === (bb = Gb.current) || void 0 === bb || bb.focus(), fb())
      }), [rb, fb]);
      const Tb = function(bb, Lb, Qb, Yb, Vb) {
          return Qb ? {
            join: !1,
            note: {
              key: `${Wf}islandsJoinTooMany`,
              params: {
                max: String(Yb)
              }
            }
          } : bb.baf2InvitePlayers >= Vb ? {
            join: !1,
            note: {
              key: `${Wf}islandsJoinFull`
            }
          } : {
            join: Lb.switch,
            note: null
          }
        }(Lb, Qb, Vb, Hb, 10),
        kb = Lb.baf2InviteIsland,
        ib = Lb.baf2InvitePlayers,
        ab = () => {
          var bb;
          Xb(!1), null === (bb = Gb.current) || void 0 === bb || bb.focus()
        },
        lb = Sb > 0 && null === Tb.note ? Fb(`${SF}islandsJoinIn`, {
          time: YH(Fb, Sb)
        }) : Fb(`${SF}islandsJoin`);
      return (0, HH.jsxs)("li", {
        ref: Gb,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...wb ? am(ab) : {},
        children: [(0, HH.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, HH.jsx)("strong", {
            className: "Baf2IslandName",
            children: kb
          })
        }), (0, HH.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: fm(Fb, `${SF}islandsInvitedBy`, {
            owner: Lb.baf2InviteOwner
          })
        }), (0, HH.jsx)(gm, {
          tier: Lb.baf2InviteTier,
          t: Fb
        }), (0, HH.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, HH.jsx)("span", {
            children: 1 === ib ? Fb(`${SF}islandsPlayersCountOne`) : Fb(`${SF}islandsPlayersCount`, {
              count: String(ib)
            })
          })
        }), Tb.note && (0, HH.jsx)(Jm, {
          note: Tb.note,
          t: Fb
        }), wb && (0, HH.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: fm(Fb, `${SF}islandsJoinConfirm`, {
            island: kb
          })
        }), !wb && (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": kb,
          children: [(0, HH.jsx)(QS.t, {
            disabled: !Tb.join,
            onClick: () => {
              var bb;
              Xb(!0), null === (bb = Gb.current) || void 0 === bb || bb.focus()
            },
            children: lb
          }), (0, HH.jsx)(QS.e, {
            onClick: Ab,
            children: Fb(`${SF}islandsDecline`)
          })]
        }), wb && (0, HH.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, HH.jsx)(QS.t, {
            disabled: !Tb.join,
            onClick: mb,
            children: Fb(`${SF}islandsJoinYes`)
          }), (0, HH.jsx)(QS.e, {
            onClick: ab,
            children: Fb(`${SF}islandsCancel`)
          })]
        })]
      })
    }

    function fF(bb) {
      let {
        invites: Lb,
        actions: Qb,
        full: Yb,
        maxIslands: Vb,
        waitSeconds: Hb,
        focus: Sb,
        focused: rb,
        leave: fb,
        declined: mb,
        t: Ab
      } = bb;
      const Fb = GS();
      return (0, HH.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, HH.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Ab(`${SF}islandsInvitesTitle`)
        }), (0, HH.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Lb.map((bb => {
            const Lb = bb.baf2InviteId;
            return (0, HH.jsx)(rF, {
              invite: bb,
              actions: Qb,
              full: Yb,
              maxIslands: Vb,
              waitSeconds: Hb,
              focus: Sb === Lb,
              focused: rb,
              join: () => {
                Fb.send(QL, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Lb
                }), fb()
              },
              decline: () => {
                Fb.send(QL, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Lb
                }), mb(Lb)
              },
              t: Ab
            }, Lb)
          }))
        })]
      })
    }
    const mF = "buildAFactory2Game:";

    function AF(bb) {
      let {
        cards: Lb,
        activeName: Qb,
        canStart: Vb,
        waitSeconds: Hb,
        leave: Sb,
        t: rb
      } = bb;
      const fb = GS(),
        [mb, Ab] = (0, Yb.useState)(!1),
        [Fb, wb] = (0, Yb.useState)(""),
        Xb = (0, Yb.useRef)(null);
      Nm(mb, Xb), (0, Yb.useEffect)((() => {
        var bb;
        mb && (null === (bb = Xb.current) || void 0 === bb || bb.focus())
      }), [mb]);
      const Gb = Rf(Lb),
        Tb = nf(Fb),
        kb = vf(Tb),
        ib = () => {
          Vb && !kb && (fb.send(LL, {
            baf2IslandsAction: "new",
            baf2IslandName: Tb === Gb ? "" : Tb
          }), Sb())
        },
        ab = () => {
          var bb;
          Ab(!1), null === (bb = Xb.current) || void 0 === bb || bb.focus()
        };
      return (0, HH.jsxs)("li", {
        ref: Xb,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...mb ? am(ab) : {},
        children: [(0, HH.jsx)("strong", {
          className: "Baf2IslandName",
          children: rb(`${mF}islandsNewTitle`)
        }), !mb && (0, HH.jsx)("p", {
          className: "Baf2IslandStats",
          children: rb(`${mF}islandsNewNote`)
        }), mb && (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: fm(rb, `${mF}islandsNewConfirm`, {
              name: Qb
            })
          }), (0, HH.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [rb(`${mF}islandsNewNameLabel`), (0, HH.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Fb,
              placeholder: Gb,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: lm,
              onChange: bb => {
                wb(bb.target.value)
              },
              ...im(ib, ab)
            })]
          }), kb && (0, HH.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: rb(`${mF}islandsNameReserved`)
          })]
        }), (0, HH.jsxs)("div", {
          className: rV()("Baf2IslandButtons", {
            Stacked: mb
          }),
          children: [(0, HH.jsx)(QS.t, {
            disabled: !Vb || mb && kb,
            onClick: () => {
              if (!mb) return wb(Gb), void Ab(!0);
              ib()
            },
            children: Hb > 0 ? rb(`${mF}islandsNewIn`, {
              time: YH(rb, Hb)
            }) : rb(mb ? `${mF}islandsNewConfirmButton` : `${mF}islandsNew`)
          }), mb && (0, HH.jsx)(QS.e, {
            onClick: ab,
            children: rb(`${mF}islandsCancel`)
          })]
        })]
      })
    }

    function FF(bb) {
      var Lb, Qb;
      let {
        message: Vb,
        arrivedAtMs: Hb,
        close: Sb,
        leave: rb,
        openSocial: fb
      } = bb;
      const mb = GS(),
        {
          t: Ab
        } = (0, FV.F)(),
        Fb = Pm(1e3),
        [wb, Xb] = (0, Yb.useState)(null),
        [Gb, Tb] = (0, Yb.useState)(new Map),
        [kb, ib] = (0, Yb.useState)(new Set),
        ab = Vb.baf2IslandCards,
        lb = function(bb, Lb, Qb, Yb) {
          return (null !== bb && void 0 !== bb ? bb : []).filter((bb => Lb + bb.baf2InviteLeftMs > Qb && !Yb.has(bb.baf2InviteId)))
        }(Vb.baf2IslandsInvites, Hb, Fb, kb),
        Nb = lb.map((bb => bb.baf2InviteId)).join(" "),
        sb = (0, Yb.useRef)(null),
        xb = sm(sb);
      xm(), (0, Yb.useEffect)((() => {
        var bb, Lb;
        null !== (bb = sb.current) && void 0 !== bb && bb.contains(document.activeElement) || (null === (Lb = sb.current) || void 0 === Lb || Lb.focus())
      }), [Vb, Nb]), (0, Yb.useEffect)((() => {
        Tb((bb => function(bb, Lb, Qb, Yb) {
          const Vb = new Map;
          for (const Hb of Lb) {
            const Lb = bb.get(Hb.baf2IslandId);
            Lb && (void 0 !== Lb.untilGone || Yb < Lb.answer) && Hm(Lb, Hb, Qb) && Vb.set(Hb.baf2IslandId, Lb)
          }
          return Vb.size === bb.size ? bb : Vb
        }(bb, Vb.baf2IslandCards, Date.now(), Vb.baf2IslandsAnswered)))
      }), [Vb]);
      const zb = Zf(Hb, Vb.baf2IslandsWaitMs, Fb),
        Pb = Vb.baf2IslandsBlocked,
        gb = Qm(Pb, zb),
        Jb = function(bb, Lb) {
          const Qb = Qm(bb, 0);
          return {
            switch: Qb.switch ? Lb : 0,
            change: Qb.change ? Lb : 0
          }
        }(Pb, zb),
        eb = ab.length >= Vb.baf2IslandsMax,
        Kb = ab.length > 0,
        pb = function(bb, Lb, Qb) {
          return bb + Math.max(0, Qb - Lb)
        }(Vb.baf2IslandsNowMs, Hb, Fb),
        Mb = null !== (Lb = null === (Qb = ab.find((bb => bb.baf2IslandActive))) || void 0 === Qb ? void 0 : Qb.baf2IslandName) && void 0 !== Lb ? Lb : "",
        ob = function(bb) {
          const Lb = bb.filter(Fm).length;
          return Lb <= 1 && Lb < bb.length
        }(ab),
        jb = !0 === Vb.baf2IslandsCoop,
        Ib = function(bb, Lb) {
          const Qb = bb.find((bb => bb.baf2IslandActive)),
            Yb = null === Qb || void 0 === Qb ? void 0 : Qb.baf2IslandCoop;
          return Qb && "member" === (null === Yb || void 0 === Yb ? void 0 : Yb.baf2CoopRole) ? {
            key: `${Wf}islandsKeepOwnMember`,
            names: {
              owner: Yb.baf2CoopOwner,
              island: Qb.baf2IslandName
            }
          } : {
            key: Lb ? `${Wf}islandsKeepOwn` : `${Wf}islandsKeepOwnSolo`
          }
        }(ab, jb),
        [Eb, Ob] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        void 0 !== Vb.baf2IslandsFocusInvite && Ob(Vb.baf2IslandsFocusInvite)
      }), [Vb]);
      const Bb = (0, Yb.useCallback)((() => {
          Ob(null)
        }), []),
        hb = wb ? ab.find((bb => bb.baf2IslandId === wb.id)) : void 0,
        tb = wb && hb && "hidden" !== wm(hb, gb, ob, eb, jb, Pb)[wb.mode] ? wb : null;
      return (0, HH.jsx)(LS.d, {
        close: Sb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, HH.jsxs)("section", {
          ref: sb,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: xb ? {
            marginTop: `${xb.marginTop}px`,
            maxHeight: `${xb.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Ab(`${mF}islandsTitle`)
              }), Kb && (0, HH.jsx)("p", {
                children: Ab(`${mF}islandsSubtitle`, {
                  count: String(ab.length),
                  max: String(Vb.baf2IslandsMax)
                })
              })]
            }), (0, HH.jsx)(QS.j, {
              ariaLabel: Ab(`${mF}islandsClose`),
              onClick: Sb
            })]
          }), (0, HH.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Pb && (0, HH.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: fm(Ab, df(Pb, bm(ab)), {
                island: Mb
              })
            }), Kb && lb.length > 0 && (0, HH.jsx)(fF, {
              invites: lb,
              actions: gb,
              full: eb,
              maxIslands: Vb.baf2IslandsMax,
              waitSeconds: Jb.switch,
              focus: Eb,
              focused: Bb,
              leave: rb,
              declined: bb => {
                ib((Lb => new Set(Lb).add(bb)))
              },
              t: Ab
            }), Kb && (0, HH.jsxs)(HH.Fragment, {
              children: [eb && (0, HH.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Ab(`${mF}islandsFull`, {
                  max: String(Vb.baf2IslandsMax)
                })
              }), (0, HH.jsx)("p", {
                className: "Baf2IslandsNote",
                children: fm(Ab, Ib.key, Ib.names)
              }), (0, HH.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ab.map((bb => {
                  const Lb = bb.baf2IslandId;
                  return (0, HH.jsx)(HF, {
                    card: bb,
                    keepOwn: ob,
                    coopOn: jb,
                    openSocial: fb,
                    blocked: Pb,
                    maxIslands: Vb.baf2IslandsMax,
                    serverNowMs: pb,
                    nowMs: Fb,
                    actions: gb,
                    full: eb,
                    waits: Jb,
                    answered: Vb.baf2IslandsAnswered,
                    mode: (null === tb || void 0 === tb ? void 0 : tb.id) === Lb ? tb.mode : null,
                    setMode: bb => {
                      Xb(null === bb ? null : {
                        id: Lb,
                        mode: bb
                      })
                    },
                    pending: Hm(Gb.get(Lb), bb, Fb),
                    onSent: (Qb, Yb) => {
                      Tb((Vb => {
                        const Hb = {
                          atMs: Date.now(),
                          from: bb.baf2IslandName,
                          answer: Qb
                        };
                        return new Map(Vb).set(Lb, Yb ? {
                          ...Hb,
                          untilGone: Yb
                        } : Hb)
                      }))
                    },
                    leave: rb,
                    switchTo: () => {
                      mb.send(LL, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Lb
                      }), rb()
                    },
                    t: Ab
                  }, Lb)
                })), !eb && (0, HH.jsx)(AF, {
                  cards: ab,
                  activeName: Mb,
                  canStart: gb.change,
                  waitSeconds: Jb.change,
                  leave: rb,
                  t: Ab
                })]
              })]
            })]
          })]
        })
      })
    }
    var wF = Qb(4449);
    const XF = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        TY: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      GF = Object.keys(XF),
      TF = new Set([...Object.keys(hL), ...[...zL.Press.recipes, ...zL["Wire Mill"].recipes].map((bb => bb.output))]),
      kF = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      iF = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      aF = / Bar$|Alloy$/,
      lF = /Porkchop|Beef|Mutton|Venison|Steak/,
      NF = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const sF = (0, Yb.memo)((function(bb) {
      let {
        item: Lb,
        name: Qb,
        amount: Yb,
        selected: Vb,
        small: Hb,
        onPick: Sb
      } = bb;
      return (0, HH.jsxs)("button", {
        type: "button",
        className: rV()("Baf2TermTile", {
          On: Vb,
          Small: Hb
        }),
        "aria-label": `${Qb}: ${Yb}`,
        "aria-pressed": Vb,
        onClick: () => {
          Sb(Lb)
        },
        children: [(0, HH.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2TermCount",
          children: LH(Yb, 1e4)
        }), !Hb && (0, HH.jsx)("span", {
          className: "Baf2TermName",
          children: Qb
        })]
      })
    }));

    function xF(bb) {
      let {
        store: Lb,
        close: Qb,
        send: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), {
        isTouchScreen: Sb
      } = (0, VV.m)(["isTouchScreen"]);
      ! function(bb) {
        const [Lb, Qb] = (0, Yb.useState)(bb.version);
        (0, Yb.useEffect)((() => (Qb(bb.version), bb.subscribe((() => {
          Qb(bb.version)
        })))), [bb])
      }(Lb);
      const [rb, fb] = (0, Yb.useState)("all"), [mb, Ab] = (0, Yb.useState)(!1), [Fb, wb] = (0, Yb.useState)(""), [Xb, Gb] = (0, Yb.useState)(""), [Tb, kb] = (0, Yb.useState)(null), [ib, ab] = (0, Yb.useState)(!1), [lb, Nb, sb] = function() {
        const bb = (0, Yb.useRef)(null),
          [Lb, Qb] = (0, Yb.useState)(!1),
          Vb = () => {
            const Lb = bb.current;
            Qb(null !== Lb && Lb.scrollLeft + Lb.clientWidth < Lb.scrollWidth - 1)
          };
        return (0, Yb.useEffect)(Vb), (0, Yb.useEffect)((() => {
          const Lb = bb.current;
          if (!Lb) return;
          const Qb = new ResizeObserver(Vb);
          return Qb.observe(Lb), () => {
            Qb.disconnect()
          }
        }), []), [bb, Lb, Vb]
      }(), xb = (0, Yb.useMemo)((() => new Map), [Hb]), zb = bb => {
        let Lb = xb.get(bb);
        return void 0 === Lb && (Lb = function(bb, Lb) {
          const Qb = /^(.+) \((.+)\)$/.exec(bb);
          return Qb ? Lb(Qb[2], Qb[1]) : bb
        }((0, tV.g)(Hb, bb), ((bb, Lb) => Hb("buildAFactory2Game:terminalTileKind", {
          kind: bb,
          base: Lb
        }))), xb.set(bb, Lb)), Lb
      }, Pb = Lb.isReadOnly(), gb = ib && !Pb, Jb = Lb.recent(), eb = Lb.items(), Kb = Xb.trim().toLowerCase(), pb = gb ? Lb.heldItems(Tb) : ("recent" === rb ? Jb : eb).filter((bb => {
        const Lb = zb(bb);
        return ("all" === rb || "recent" === rb || function(bb) {
          return UV(bb) ? "farm" : kF.test(bb) ? "nuclear" : aF.test(bb) ? "bars" : lF.test(bb) ? "farm" : iF.test(bb) ? "TY" : TF.has(bb) ? "parts" : NF.test(bb) ? "farm" : "other"
        }(bb) === rb) && ("" === Kb || Lb.toLowerCase().includes(Kb)) && ("" === Fb || Lb.toUpperCase().startsWith(Fb))
      })), Mb = new Set(eb.map((bb => zb(bb).charAt(0).toUpperCase()))), ob = bb => gb ? Lb.heldAmount(bb) : Lb.amount(bb), jb = !gb && "recent" !== rb && Jb.length > 0, Ib = function(bb, Lb) {
        return null !== bb && Lb.includes(bb) ? bb : null
      }(Tb, jb ? [...pb, ...Jb] : pb), Eb = null === Ib ? 0 : Lb.amount(Ib), Ob = null === Ib ? 0 : ob(Ib), Bb = (0, Yb.useCallback)((bb => {
        kb((Lb => Lb === bb ? null : bb))
      }), []), hb = bb => Ob > 0 || gb && null === Ib && "fill" === bb && pb.length > 0, tb = gb ? [
        ["one", Hb("buildAFactory2Game:terminalStoreOne")],
        ["stack", Hb("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Hb(null === Ib ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Hb("buildAFactory2Game:terminalTakeOne")],
        ["stack", Hb("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Hb("buildAFactory2Game:terminalFill")]
      ], Cb = gb ? Hb("buildAFactory2Game:terminalStoreEmpty") : "" !== Fb ? Hb("buildAFactory2Game:terminalEmptyLetter", {
        letter: Fb
      }) : "" !== Kb ? Hb("buildAFactory2Game:terminalEmptySearch", {
        query: Xb
      }) : Hb("buildAFactory2Game:terminalEmpty");
      return (0, HH.jsx)(LS.d, {
        close: Qb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              children: [(0, HH.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Hb(Lb.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, HH.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, HH.jsx)("span", {
                  className: rV()({
                    Off: gb
                  }),
                  children: Hb("buildAFactory2Game:terminalSubtitle", {
                    count: String(Lb.siloCount())
                  })
                }), !Pb && (0, HH.jsx)("span", {
                  className: rV()({
                    Off: !gb
                  }),
                  children: Hb("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Pb && (0, HH.jsx)(wF.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Hb("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Hb("buildAFactory2Game:terminalModeStore")
              }],
              value: gb ? "store" : "take",
              onChange: bb => {
                ab("store" === bb), kb(null)
              },
              ariaLabel: Hb("buildAFactory2Game:terminalModes")
            }), (0, HH.jsx)(QS.j, {
              onClick: Qb
            })]
          }), (0, HH.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, HH.jsxs)("div", {
              className: rV()("Baf2TermTools", {
                Hidden: gb
              }),
              children: [(0, HH.jsx)("div", {
                ref: lb,
                className: rV()("Baf2TermChips", {
                  MoreRight: Nb
                }),
                onScroll: sb,
                children: mb ? (0, HH.jsxs)(HH.Fragment, {
                  children: [(0, HH.jsx)("button", {
                    type: "button",
                    "aria-label": Hb("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Ab(!1), wb("")
                    },
                    children: "\u2190"
                  }), [...Mb].sort().map((bb => (0, HH.jsx)("button", {
                    type: "button",
                    className: rV()({
                      On: Fb === bb
                    }),
                    onClick: () => {
                      wb(Fb === bb ? "" : bb)
                    },
                    children: bb
                  }, bb)))]
                }) : (0, HH.jsxs)(HH.Fragment, {
                  children: [(0, HH.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Ab(!0)
                    },
                    children: Hb("buildAFactory2Game:terminalLetters")
                  }), GF.map((bb => (0, HH.jsx)("button", {
                    type: "button",
                    className: rV()({
                      On: rb === bb
                    }),
                    onClick: () => {
                      fb(bb)
                    },
                    children: Hb(XF[bb])
                  }, bb)))]
                })
              }), !Sb && (0, HH.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Xb,
                placeholder: Hb("buildAFactory2Game:terminalSearch"),
                "aria-label": Hb("buildAFactory2Game:terminalSearch"),
                onChange: bb => {
                  Gb(bb.target.value)
                },
                onKeyDown: bb => {
                  bb.stopPropagation()
                }
              }), (0, HH.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Hb("buildAFactory2Game:terminalResort"),
                title: Hb("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Lb.resort()
                },
                children: "\u21c5"
              })]
            }), jb && (0, HH.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, HH.jsx)("span", {
                children: Hb(XF.recent)
              }), Jb.map((bb => (0, HH.jsx)(sF, {
                item: bb,
                name: zb(bb),
                amount: Lb.amount(bb),
                selected: Ib === bb,
                small: !0,
                onPick: Bb
              }, bb)))]
            }), (0, HH.jsx)("div", {
              className: "Baf2TermTiles",
              children: pb.length > 0 ? pb.map((bb => (0, HH.jsx)(sF, {
                item: bb,
                name: zb(bb),
                amount: ob(bb),
                selected: Ib === bb,
                onPick: Bb
              }, bb))) : (0, HH.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Cb
              })
            }), (0, HH.jsxs)("div", {
              className: rV()("Baf2TermActions", {
                Hidden: gb && 0 === pb.length
              }),
              children: [(0, HH.jsx)("span", {
                className: "Baf2TermPicked",
                children: Pb ? (0, HH.jsxs)(HH.Fragment, {
                  children: [null !== Ib && Eb > 0 ? zb(Ib) : Hb("buildAFactory2Game:terminalVisiting"), (0, HH.jsx)("small", {
                    children: Hb("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Ib ? (0, HH.jsxs)(HH.Fragment, {
                  children: [zb(Ib), (0, HH.jsx)("small", {
                    children: Hb("buildAFactory2Game:terminalStored", {
                      amount: Eb.toLocaleString()
                    })
                  })]
                }) : Hb(gb ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Pb && tb.map((bb => {
                let [Qb, Yb] = bb;
                const Hb = "fill" === Qb ? QS.m : QS.e;
                return (0, HH.jsx)(Hb, {
                  className: "Baf2TermTake",
                  disabled: !hb(Qb),
                  onClick: () => {
                    (bb => {
                      hb(bb) && Vb(null === Ib ? Lb.putAll() : gb ? Lb.put(bb, Ib) : Lb.take(bb, Ib))
                    })(Qb)
                  },
                  children: Yb
                }, Qb)
              }))]
            })]
          })]
        })
      })
    }

    function zF(bb) {
      let {
        kind: Lb,
        icon: Qb,
        label: Yb,
        number: Vb,
        preview: Hb,
        note: Sb,
        tone: rb = null,
        share: fb,
        onExplain: mb
      } = bb;
      return (0, HH.jsxs)("button", {
        type: "button",
        className: rV()("NxLane", Lb, {
          Warn: "warn" === rb,
          Danger: "danger" === rb
        }),
        onClick: mb,
        children: [(0, HH.jsxs)("span", {
          className: "NxLaneHead",
          children: [Qb, (0, HH.jsx)("span", {
            className: "NxLaneLabel",
            children: Yb
          })]
        }), (0, HH.jsxs)("span", {
          className: "NxLaneNum",
          children: [Vb, Hb && (0, HH.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Hb]
          })]
        }), (0, HH.jsx)("span", {
          className: "NxLaneNote",
          children: Sb
        }), void 0 !== fb && (0, HH.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, fb)) + "%"
          }
        })]
      })
    }

    function PF(bb) {
      let {
        kind: Lb,
        step: Qb,
        short: Yb,
        planned: Vb
      } = bb;
      return (0, HH.jsx)("i", {
        className: rV()("NxPipe", Lb, `Step${Qb}`, {
          Short: Yb,
          Planned: Vb
        }),
        "aria-hidden": "true"
      })
    }

    function gF(bb) {
      let {
        max: Lb,
        bands: Qb,
        ticks: Yb,
        now: Vb,
        settle: Hb,
        settleTone: Sb,
        onExplain: rb
      } = bb;
      const fb = bb => Math.max(0, Math.min(Lb, bb)) / Lb * 100 + "%";
      let mb = 0;
      return (0, HH.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: rb,
        children: [(0, HH.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Qb.map((bb => {
            const Lb = {
              bottom: fb(mb),
              height: `calc(${fb(bb.upTo)} - ${fb(mb)})`
            };
            return mb = bb.upTo, (0, HH.jsx)("i", {
              className: rV()("NxGaugeBand", bb.kind),
              style: Lb
            }, bb.kind)
          })), null !== Vb && (0, HH.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: fb(Vb)
            }
          }), void 0 !== Hb && null !== Hb && (0, HH.jsx)("i", {
            className: rV()("NxGaugeSettle", {
              Bad: "bad" === Sb
            }),
            style: {
              bottom: fb(Hb)
            }
          })]
        }), (0, HH.jsx)("span", {
          className: "NxGaugeTicks",
          children: Yb.map((bb => (0, HH.jsx)("small", {
            style: {
              bottom: fb(bb)
            },
            children: bb
          }, bb)))
        })]
      })
    }

    function JF(bb) {
      const [Lb, Qb] = (0, Yb.useState)(null), [Vb, Hb] = (0, Yb.useState)((() => {
        try {
          return null === window.localStorage.getItem(bb)
        } catch {
          return !1
        }
      })), Sb = (0, Yb.useRef)(null);
      (0, Yb.useEffect)((() => () => {
        null !== Sb.current && clearTimeout(Sb.current)
      }), []);
      const rb = (0, Yb.useCallback)((Lb => {
          Qb(Lb), Hb(!1);
          try {
            window.localStorage.setItem(bb, "1")
          } catch {}
          null !== Sb.current && clearTimeout(Sb.current), Sb.current = setTimeout((() => {
            Sb.current = null, Qb(null)
          }), 5e3)
        }), [bb]),
        fb = (0, Yb.useCallback)(((Lb, Qb) => {
          const Yb = `${bb}:${Lb}`;
          try {
            if (null !== window.localStorage.getItem(Yb)) return;
            window.localStorage.setItem(Yb, "1")
          } catch {
            return
          }
          rb(Qb)
        }), [rb, bb]);
      return {
        explained: Lb,
        hinting: Vb,
        explain: rb,
        explainOnce: fb
      }
    }

    function eF(bb) {
      let {
        text: Lb,
        tone: Qb,
        explained: Yb
      } = bb;
      return (0, HH.jsxs)("p", {
        className: rV()("NxStatus", null === Yb ? Qb : "Explain"),
        "aria-live": "polite",
        children: [null !== Yb && (0, HH.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Yb && void 0 !== Yb ? Yb : Lb]
      })
    }
    const KF = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function pF(bb, Lb) {
      const Qb = Number(bb[Lb]);
      return 1 === Qb || 2 === Qb || 3 === Qb ? Qb : 0
    }

    function MF(bb) {
      return !!vr("reactor", bb.baf2RxNeed) || void 0 !== bb.baf2RxLayout && bb.baf2RxNeed.some((bb => {
        let [Lb, Qb] = bb;
        return Qb > 0 && KF.includes(Lb)
      }))
    }
    const oF = "buildAFactory2Game:";

    function jF(bb) {
      let {
        status: Lb,
        store: Qb,
        busy: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)();
      return function(bb) {
        return 0 !== (bb.baf2RxFlags & Ob) && (!bb.baf2RxFormed || void 0 !== bb.baf2RxLayout)
      }(Lb) ? (0, HH.jsx)(QS.m, {
        disabled: !MF(Lb) || Yb,
        onClick: () => {
          Qb.tap("fill", (() => {
            Qb.send("fill")
          }))
        },
        children: Vb(void 0 !== Lb.baf2RxLayout ? `${oF}rxFillLayout` : `${oF}rxFill`)
      }) : null
    }

    function IF(bb) {
      let {
        status: Lb,
        store: Qb,
        readOnly: Vb,
        bare: Hb = !1
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), rb = Lb.baf2RxLayout, [fb, mb, Ab] = Lb.baf2RxDims, Fb = (0, Yb.useMemo)((() => {
        if (void 0 === rb) return 0;
        const bb = Uint8Array.from(rb, ((bb, Lb) => pF(rb, Lb)));
        return er([fb - 2, mb - 2, Ab - 2], bb).max
      }), [rb, fb, mb, Ab]);
      return void 0 === rb ? null : (0, HH.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Hb && (0, HH.jsx)("span", {
          className: "Baf2RxHint",
          children: Sb(`${oF}rxLayoutLine`, {
            amount: Vf(Fb)
          })
        }), !Vb && (0, HH.jsx)(QS.e, {
          onClick: () => {
            Qb.send("layout", 0)
          },
          children: Sb(`${oF}rxLayoutHide`)
        })]
      })
    }
    const EF = "buildAFactory2Game:",
      OF = {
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

    function BF(bb) {
      let {
        id: Lb,
        title: Qb,
        body: Yb,
        bodyParams: Vb,
        yes: Hb,
        cancel: Sb,
        confirm: rb
      } = bb;
      const {
        t: fb
      } = (0, FV.F)();
      return (0, HH.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Lb,
        children: [(0, HH.jsx)("h3", {
          id: Lb,
          children: fb(Qb)
        }), (0, HH.jsx)("p", {
          children: fb(Yb, Vb)
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, HH.jsx)(QS.f, {
            onClick: Sb,
            children: fb(`${EF}rxCancel`)
          }), (0, HH.jsx)(QS.S, {
            onClick: rb,
            children: fb(Hb)
          })]
        })]
      })
    }

    function hF(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }

    function tF(bb) {
      let {
        kind: Lb,
        cap: Qb,
        busy: Vb = !1,
        whyNot: Hb = null,
        apart: Sb
      } = bb;
      const {
        t: rb
      } = (0, FV.F)(), [fb, mb] = (0, Yb.useState)(!1), Ab = null !== Hb, Fb = (0, Yb.useRef)(null);
      if ((0, Yb.useEffect)((() => {
          Ab && mb(!1)
        }), [Ab]), (0, Yb.useLayoutEffect)((() => {
          var bb;
          const Lb = null === (bb = Fb.current) || void 0 === bb ? void 0 : bb.firstElementChild;
          Ab ? null === Lb || void 0 === Lb || Lb.setAttribute("aria-disabled", "true") : Vb || null === Lb || void 0 === Lb || Lb.removeAttribute("aria-disabled")
        })), !fb || Ab) return (0, HH.jsx)("span", {
        ref: Fb,
        className: "Baf2RxApartWrap",
        children: (0, HH.jsx)(QS.f, {
          disabled: Vb,
          className: rV()({
            Baf2RxNotYet: Ab
          }),
          onClick: () => {
            Hb ? Hb() : mb(!0)
          },
          children: rb(`${EF}rxApart`)
        })
      });
      const wb = "battery" === Lb,
        Xb = void 0 === Qb ? `${EF}batApartConfirmBodyPlan` : `${EF}batApartConfirmBody`;
      return (0, HH.jsx)(BF, {
        id: `baf2ApartTitle_${Lb}`,
        title: wb ? `${EF}batApartConfirmTitle` : `${EF}rxApartConfirmTitle`,
        body: wb ? Xb : `${EF}rxApartConfirmBody`,
        bodyParams: void 0 === Qb ? void 0 : {
          cap: Qb
        },
        yes: `${EF}rxApart`,
        cancel: () => {
          mb(!1)
        },
        confirm: () => {
          mb(!1), Sb()
        }
      })
    }

    function CF(bb) {
      let {
        mood: Lb,
        big: Qb
      } = bb;
      const Yb = OF[Lb],
        Vb = [];
      return Yb.rows.forEach(((bb, Lb) => {
        for (let Qb = 0; Qb < bb.length; Qb++) "." !== bb[Qb] && Vb.push((0, HH.jsx)("rect", {
          x: Qb + 1,
          y: Lb + 1,
          width: 1,
          height: 1,
          fill: "w" === bb[Qb] ? "#8fd3ff" : Yb.colour
        }, `${Qb},${Lb}`))
      })), (0, HH.jsxs)("svg", {
        className: rV()("Baf2RxFace", {
          Big: Qb,
          Alarm: "alarm" === Lb
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, HH.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, HH.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Vb]
      })
    }

    function qF(bb) {
      return bH(bb, "+").replace("+", "")
    }

    function uF(bb) {
      let {
        kind: Lb,
        dims: Qb,
        cap: Yb,
        disabled: Vb,
        compact: Hb,
        resize: Sb
      } = bb;
      const {
        t: rb
      } = (0, FV.F)(), {
        min: fb,
        max: mb
      } = KQ(Lb), Ab = Math.min(Yb, mb), Fb = [`${EF}rxWide`, `${EF}rxTall`, `${EF}rxDeep`], wb = {
        w: String(Qb[0]),
        h: String(Qb[1]),
        d: String(Qb[2]),
        blocks: String(Yf(Lb, Qb))
      };
      return (0, HH.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, HH.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Qb.map(((bb, Lb) => {
            const Hb = Yb => {
                const Vb = [Qb[0], Qb[1], Qb[2]];
                Vb[Lb] = bb + Yb, Sb(Vb)
              },
              wb = bb >= Ab;
            return (0, HH.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, HH.jsx)("button", {
                type: "button",
                "aria-label": rb(`${EF}rxSmaller`),
                disabled: Vb || bb <= fb,
                onClick: () => {
                  Hb(-1)
                },
                children: "\u2212"
              }), (0, HH.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [bb, (0, HH.jsx)("small", {
                  children: rb(Fb[Lb])
                })]
              }), (0, HH.jsx)("button", {
                type: "button",
                "aria-label": rb(`${EF}rxBigger`),
                disabled: Vb || wb,
                onClick: () => {
                  Hb(1)
                },
                children: wb && Yb < mb ? "\ud83d\udd12" : "+"
              })]
            }, Fb[Lb])
          }))
        }), !Hb && (0, HH.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Lb ? rb(`${EF}rxSizeLine`, {
            ...wb,
            water: String(Qf(Qb))
          }) : rb(`${EF}batSizeLine`, wb)
        })]
      })
    }

    function cF(bb) {
      let {
        on: Lb,
        label: Qb,
        disabled: Yb,
        locked: Vb,
        pending: Hb,
        toggle: Sb
      } = bb;
      return (0, HH.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Lb,
        disabled: Yb,
        "aria-disabled": Vb || void 0,
        className: rV()("Baf2RxSwitch", {
          On: Lb,
          Locked: Vb,
          Pending: Hb
        }),
        onClick: Sb,
        children: [(0, HH.jsx)("span", {
          className: "Baf2RxKnob"
        }), Qb]
      })
    }
    const yF = "buildAFactory2Game:",
      WF = .95;

    function DF(bb, Lb) {
      return 0 !== (bb.baf2RxFlags & Lb)
    }

    function UF(bb) {
      return "cryo" === bb ? HL.p : HL.s
    }

    function ZF(bb) {
      var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
      return bb.baf2RxCryo ? {
        lX: "cryo",
        usePerS: null !== (Vb = bb.baf2RxCryoUse) && void 0 !== Vb ? Vb : 0,
        needPerS: null !== (Hb = bb.baf2RxCryoNeed) && void 0 !== Hb ? Hb : 0,
        inPerS: null !== (Sb = bb.baf2RxCryoIn) && void 0 !== Sb ? Sb : 0,
        stored: null !== (rb = bb.baf2RxCryoStored) && void 0 !== rb ? rb : 0,
        makersShort: null !== (fb = bb.baf2RxMixersShort) && void 0 !== fb ? fb : 0,
        waterBeside: null !== (mb = bb.baf2RxWaterUse) && void 0 !== mb ? mb : 0,
        pct: bb.baf2RxWater
      } : {
        lX: "water",
        usePerS: null !== (Lb = bb.baf2RxWaterUse) && void 0 !== Lb ? Lb : 0,
        needPerS: null !== (Qb = bb.baf2RxWaterNeed) && void 0 !== Qb ? Qb : 0,
        inPerS: bb.baf2RxWaterIn,
        stored: bb.baf2RxWaterStored,
        makersShort: null !== (Yb = bb.baf2RxCondensersShort) && void 0 !== Yb ? Yb : 0,
        waterBeside: 0,
        pct: bb.baf2RxWater
      }
    }

    function nF(bb) {
      const Lb = "running" === bb.baf2RxState || "idle" === bb.baf2RxState;
      return bb.baf2RxFormed && bb.baf2RxTarget !== bb.baf2RxThrottle && Lb ? vF(bb, bb.baf2RxTarget) : null
    }

    function vF(bb, Lb) {
      const [Qb, Yb, Vb, , , , Hb, , Sb] = bb.baf2RxStats, rb = DF(bb, Ib), fb = ZF(bb), mb = fb.pct / 100, {
        gen: Ab,
        out: Fb,
        load: wb
      } = function(bb, Lb, Qb, Yb) {
        const Vb = Qb ? Nr : 1,
          Hb = Math.min(bb.fuelHeat * Vb * Math.max(0, Math.min(1, Lb)), bb.size * Vb);
        return {
          gen: Hb,
          out: Hb,
          load: tr(Hb, bb.cooling, Yb)
        }
      }({
        fuelHeat: Qb,
        cooling: Yb,
        size: Vb
      }, Lb / 100, rb, mb), Xb = qr(Hb || Jr(...bb.baf2RxDims)), Gb = bb.baf2RxHeat, Tb = Math.abs(wb - Gb), kb = function(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HL.s;
        const Hb = Qb ? Nr : 1,
          Sb = Math.min(bb.fuelHeat * Hb * Lb / 100, bb.size * Hb),
          rb = Sb,
          fb = bb.fuelHeat * Hb,
          mb = bb.cooling * hr(Yb.pct / 100),
          Ab = fb > 0 && mb < bb.size * Hb ? Math.floor(100 * mb / fb) : 100,
          Fb = Sb * Vb - Yb.inPerS;
        return {
          out: rb,
          hotAbove: Ab >= 100 ? null : Math.max(0, Ab),
          waterSecs: Yb.pct >= 100 && Fb > 1e-6 ? Math.max(0, Yb.stored) / Fb : null
        }
      }({
        fuelHeat: Qb,
        cooling: Yb,
        size: Vb
      }, Lb, rb, {
        pct: fb.pct,
        inPerS: fb.inPerS,
        stored: fb.stored
      }, UF(fb.lX));
      return {
        pct: Lb,
        out: Fb,
        coolPerS: Ab * UF(fb.lX),
        pelletsPerMin: Sb > 0 ? Fb / Sb * 60 : 0,
        settle: wb,
        settleS: Tb > 2 ? Xb * Math.log(Tb / 2) : 0,
        overheatS: wb > 100 && Gb < 100 ? Xb * Math.log((wb - Gb) / (wb - 100)) : null,
        hotAbove: kb.hotAbove,
        coolantSecs: kb.waterSecs
      }
    }

    function RF(bb) {
      return bb.baf2RxThrottle <= 0 && "running" !== bb.baf2RxState ? 0 : vF(bb, bb.baf2RxTarget).pelletsPerMin / 60
    }

    function dF(bb, Lb) {
      if (bb <= 0 || Lb <= 0) return 0;
      const Qb = bb / Lb;
      return Qb < .25 ? 1 : Qb < .5 ? 2 : Qb < .8 ? 3 : 4
    }

    function bw(bb, Lb) {
      const Qb = {};
      for (const [Yb, Vb] of Object.entries(Lb.params)) Qb[Yb] = "time" === Yb ? YH(bb, Vb) : "amount" === Yb ? Vf(Vb) : String(Math.round(Vb));
      return bb(Lb.key, Qb)
    }

    function Lw(bb, Lb) {
      return {
        key: `${yF}${bb}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Lb
      }
    }

    function Qw(bb) {
      var Lb;
      const Qb = DF(bb, Ib),
        Yb = "running" === bb.baf2RxState,
        Vb = Wr(bb),
        Hb = bb.baf2RxHeat;
      var Sb;
      if (Yb && Hb > ar) return {
        key: null !== (Sb = Vb.fix) && void 0 !== Sb ? Sb : `${yF}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const rb = Yb ? vF(bb, bb.baf2RxTarget).coolantSecs : null,
        fb = "cryo" === ZF(bb).lX;
      if (null !== rb && rb >= 1 && rb <= 30) return Lw(fb ? "rxWarnCryo" : "rxWarnWater", "bad");
      const mb = Pr(Jr(...bb.baf2RxDims)).waste,
        Ab = Yb ? Rr(bb, mb, RF(bb)).fullInS : null;
      if (null !== Ab && Ab <= 120 && bb.baf2RxWaste >= .5 * mb) return Lw("rxWarnWaste", "warn");
      if (null !== rb && rb >= 1) return Lw(fb ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: rb
      });
      const Fb = "noWater" === bb.baf2RxState && Hb > ar;
      if (bb.baf2RxDamage >= 1 && !Fb) return Lw("rxDamagedHeals", "warn", {
        pct: bb.baf2RxDamage
      });
      if (bb.baf2RxCryoCut) return Lw("rxFix_cryoCut", "warn");
      const wb = ZF(bb);
      if ("noWater" === bb.baf2RxState && "cryo" === wb.lX) return Lw("noWater" === bb.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Xb = Vb.fix === `${yF}rxFix_scramCool` || "idle" === bb.baf2RxState && bb.baf2RxTarget <= 0;
      if (Xb && bb.baf2RxFuel <= 0) return Lw("rxFix_noFuel", "warn");
      if (Xb && bb.baf2RxWaterIn <= 0 && (null !== (Lb = bb.baf2RxCryoIn) && void 0 !== Lb ? Lb : 0) <= 0) return Lw("rxFix_noWater", "warn");
      const Gb = Vb.fix === `${yF}rxFix_scramCool` ? Ur(bb) : null;
      if (null !== Gb) return {
        key: Gb.key,
        params: {
          amount: Gb.amount
        },
        tone: "info"
      };
      if ("running" !== bb.baf2RxState && "idle" !== bb.baf2RxState && null !== Vb.fix) return {
        key: Vb.fix,
        params: {},
        tone: "scram" === bb.baf2RxState ? "info" : Fb ? "bad" : "warn"
      };
      var Tb;
      if ("idle" === bb.baf2RxState && bb.baf2RxTarget <= 0) return {
        key: null !== (Tb = Vb.fix) && void 0 !== Tb ? Tb : `${yF}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const kb = bb.baf2RxCryoStarved;
      if ("cryo" === wb.lX && kb && wb.needPerS > 0 && wb.usePerS < WF * wb.needPerS) return Lw("noWater" === kb ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const ib = "cryo" === wb.lX,
        ab = wb.needPerS > 0 && wb.usePerS < WF * wb.needPerS;
      if (ib ? ab || wb.makersShort > 0 && wb.pct < 100 : wb.pct < 100) {
        const Lb = ib && ab ? Math.floor(100 * wb.usePerS / wb.needPerS) : Math.min(100, wb.pct);
        if (wb.makersShort > 0) {
          return Lw(`${ib?"rxCryoShortLine":"rxWaterShortLine"}${1===wb.makersShort?"One":""}${!ib&&bb.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Lb,
            count: wb.makersShort
          })
        }
        return Lw(ib ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Lb
        })
      }
      const lb = function(bb) {
        const [Lb, Qb, Yb] = bb.baf2RxStats, Vb = ZF(bb), Hb = Cr({
          fuelHeat: Lb,
          cooling: Qb,
          size: Yb
        }, "cryo" === Vb.lX ? HL.g : 1, !0);
        return Math.max(0, Hb * UF(Vb.lX) - Vb.inPerS)
      }(bb);
      if (Qb && lb > 0) return Lw("cryo" === wb.lX ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(lb)
      });
      if (Hb >= Or) return Lw("rxHotLine", "warn");
      const Nb = vF(bb, bb.baf2RxTarget);
      var sb;
      if (null !== Nb.overheatS) return Lw("rxWillOverheat", "bad", {
        pct: bb.baf2RxTarget,
        time: Nb.overheatS,
        safe: null !== (sb = Nb.hotAbove) && void 0 !== sb ? sb : 100
      });
      if (Math.abs(Nb.settle - Hb) >= 3) return Lw("rxSettling", "info", {
        pct: bb.baf2RxTarget,
        heat: Math.round(Nb.settle),
        time: Nb.settleS
      });
      const xb = Ur(bb);
      if (null !== xb) return {
        key: xb.key,
        params: {
          amount: xb.amount
        },
        tone: "info"
      };
      const zb = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Lb && ("running" !== Lb || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === bb.rods ? `${ur}rxLimitNoRods` : `${ur}rxLimit_${Er(bb)}`
      }({
        rods: bb.baf2RxStats[3],
        ...Dr(bb)
      }, bb.baf2RxState, bb.baf2RxOut >= WF * bb.baf2RxMaxNow, !1);
      if (zb === `${yF}rxLimit_size`) {
        const [Lb, , Qb, Yb] = bb.baf2RxStats, Vb = Yb > 0 && Lb > 0 ? Math.ceil(Qb / (Lb / Yb) - 1e-9) : Yb, Hb = bb.baf2RxDims.every((bb => bb >= KQ("reactor").max));
        if (Vb < Yb) return Lw(Hb ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Vb,
          have: Yb
        });
        if (Hb) return Lw("rxLimit_sizeMax", "info")
      }
      return null !== zb ? {
        key: zb,
        params: {},
        tone: "info"
      } : Lw("rxSteady", "ok", {
        pct: bb.baf2RxTarget
      })
    }

    function Yw(bb) {
      var Lb;
      if (bb.melted) return Lw("rxMeltedBody", "bad");
      if (-1 === bb.bad) return Lw("rxFix_noRoom", "warn");
      if (bb.bad > 0) return Lw(1 === bb.bad ? "rxBadOne" : "rxBad", "warn", {
        count: bb.bad
      });
      if (bb.left > 0) {
        const Lb = 1 === bb.left ? "One" : "";
        return Lw(bb.canFill ? `rxPlanLeft${Lb}` : `rxPlanLeftNoFill${Lb}`, "info", {
          count: bb.left
        })
      }
      if (0 === bb.rods) return Lw("rxLimitNoRods", "warn");
      const Qb = null !== (Lb = bb.idle) && void 0 !== Lb ? Lb : 0;
      return Qb > 0 ? Lw(1 === Qb ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Qb
      }) : Lw("rxPlanReady", "ok")
    }

    function Vw(bb) {
      return Math.floor(Math.max(0, bb[1] - 1) / 2)
    }

    function Hw(bb) {
      if (bb >= pr && bb < Mr) {
        const Lb = bb - pr;
        return {
          key: 0 === Lb ? `${yF}rxWhy_rodAlone` : 1 === Lb ? `${yF}rxWhy_rodOne` : `${yF}rxWhy_rod`,
          params: {
            count: String(Lb),
            heat: String(Ar * (1 + Fr * Lb))
          }
        }
      }
      return bb === Mr ? {
        key: `${yF}rxWhy_channel`,
        params: {
          amount: String(Xr)
        }
      } : bb === or ? {
        key: `${yF}rxWhy_deadChannel`,
        params: {}
      } : bb === jr ? {
        key: `${yF}rxWhy_graphite`,
        params: {}
      } : {
        key: `${yF}rxWhy_core`,
        params: {}
      }
    }
    const Sw = "buildAFactory2Game:";

    function rw(bb, Lb) {
      return 0 !== (bb.baf2RxFlags & Lb)
    }

    function fw(bb) {
      let {
        status: Lb,
        pending: Qb,
        store: Yb,
        explain: Vb
      } = bb;
      const {
        t: Hb
      } = (0, FV.F)(), Sb = rw(Lb, jb), rb = Lb.baf2RxTarget, fb = Lb.baf2RxThrottle, mb = function(bb) {
        return {
          press: () => {
            bb.throttlePress()
          },
          drag: Lb => {
            bb.throttleDrag(Lb)
          },
          release: () => {
            bb.throttleRelease()
          }
        }
      }(Yb), Ab = null === (Fb = vF(Lb, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Fb - 10),
        red: Fb
      };
      var Fb;
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2RxThrottle", {
          Off: Sb
        }),
        onClick: () => {
          Sb && Vb(`${Sw}rxWhy_startFirst`)
        },
        children: [(0, HH.jsx)("span", {
          className: "HideNarrow",
          children: Hb(`${Sw}rxThrottle`)
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, HH.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: rb,
            disabled: Sb,
            style: Sb ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Hb(`${Sw}rxThrottle`),
            onPointerDown: () => {
              mb.press();
              const bb = () => {
                window.removeEventListener("pointerup", bb), window.removeEventListener("pointercancel", bb), mb.release()
              };
              window.addEventListener("pointerup", bb), window.addEventListener("pointercancel", bb)
            },
            onKeyUp: mb.release,
            onChange: bb => {
              mb.drag(Number(bb.target.value))
            }
          }), (0, HH.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Ab.amber}%, #ffb020 ${Ab.amber}% ${Ab.red}%, #ff3b30 ${Ab.red}%)`
            },
            "aria-hidden": "true"
          }), (0, HH.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${fb}% + ${8*(1-fb/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, HH.jsxs)("b", {
          children: [`${rb}%`, (0, HH.jsx)("i", {
            className: rV()("Baf2RxPendingDot", {
              On: Qb
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function mw(bb) {
      let {
        status: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), Yb = vF(Lb, Lb.baf2RxTarget), Vb = ZF(Lb).lX, Hb = Qb("cryo" === Vb ? `${Sw}rxRateCryo` : `${Sw}rxRateWater`, {
        rate: qF(Yb.coolPerS)
      }), Sb = Qb(`${Sw}rxChain`, {
        pct: String(Lb.baf2RxTarget),
        out: Vf(Yb.out),
        heat: String(Math.round(Yb.settle)),
        coolant: Hb
      }), rb = null !== Yb.coolantSecs ? Yb.coolantSecs >= 1 ? Qb("cryo" === Vb ? `${Sw}rxThrottleCryoOut` : `${Sw}rxThrottleWaterOut`, {
        time: YH(Qb, Yb.coolantSecs)
      }) : Qb("cryo" === Vb ? `${Sw}rxThrottleCryoDry` : `${Sw}rxThrottleWaterDry`) : null;
      return (0, HH.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Sb, null !== rb ? (0, HH.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", rb]
        }) : (0, HH.jsxs)("span", {
          children: [" \xb7 ", Qb(`${Sw}rxChainPellets`, {
            amount: Hf(Yb.pelletsPerMin)
          })]
        })]
      })
    }

    function Aw(bb) {
      let {
        view: Lb,
        store: Qb,
        explain: Vb,
        explainOnce: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), {
        status: rb
      } = Lb, [fb, mb] = (0, Yb.useState)(!1), Ab = rw(rb, jb), wb = rw(rb, Ib), Xb = !rw(rb, Bb), Gb = rb.baf2RxHeat > 100;
      return (0, HH.jsxs)(HH.Fragment, {
        children: [(0, HH.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, HH.jsx)(fw, {
            status: rb,
            pending: Lb.throttlePending,
            store: Qb,
            explain: Vb
          }), (0, HH.jsx)(cF, {
            on: wb,
            label: wb ? Sb(`${Sw}rxOdLeft`, {
              time: YH(Sb, rb.baf2RxOdLeft)
            }) : Sb(`${Sw}rxOverdrive`),
            locked: Xb,
            pending: 0 !== (Lb.pendingFlags & Ib),
            toggle: () => {
              Xb ? Vb(`${Sw}rxOverdriveTier`, {
                amount: String(Fb(13))
              }) : wb ? Qb.setFlag(Ib, !1) : Lb.odConfirmed ? Qb.setFlag(Ib, !0) : mb(!0)
            }
          }), Ab || Lb.startGuard ? (0, HH.jsx)(QS.t, {
            disabled: Lb.busy.has("start") || Lb.startGuard,
            onClick: () => {
              Qb.tap("start", (() => {
                Qb.setFlag(jb, !1)
              }))
            },
            children: Sb(Lb.startGuard ? `${Sw}rxStarting` : `${Sw}rxStart`)
          }) : (0, HH.jsx)("span", {
            className: rV()("Baf2RxScram", {
              Pulse: Gb
            }),
            children: (0, HH.jsx)(QS.S, {
              onClick: () => {
                Qb.shutDown()
              },
              children: Sb(`${Sw}rxScram`)
            })
          })]
        }), (0, HH.jsx)(mw, {
          status: rb
        }), fb && (0, HH.jsx)(BF, {
          id: "baf2RxOdTitle",
          title: `${Sw}rxOdConfirmTitle`,
          body: `${Sw}rxOdConfirmBody`,
          yes: `${Sw}rxOdConfirm`,
          cancel: () => {
            mb(!1)
          },
          confirm: () => {
            mb(!1), Qb.tap("odConfirm", (() => {
              Qb.confirmOverdrive(), Qb.setFlag(Ib, !0)
            })), Hb(`${Sw}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Fw(bb) {
      let {
        view: Lb,
        store: Qb,
        keepSize: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), {
        status: Hb
      } = Lb;
      return (0, HH.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, HH.jsx)(uF, {
          kind: "reactor",
          dims: Lb.dims,
          cap: Hb.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: bb => {
            Qb.resize(bb)
          }
        }), Yb ? (0, HH.jsx)(QS.f, {
          onClick: Yb,
          children: Vb(`${Sw}rxKeepSize`)
        }) : (0, HH.jsxs)(HH.Fragment, {
          children: [(0, HH.jsx)(cF, {
            on: Lb.guide,
            label: Vb(`${Sw}rxGuide`),
            toggle: () => {
              Qb.toggleGuide()
            }
          }), rw(Hb, tb) && (0, HH.jsx)(cF, {
            on: Lb.starter,
            label: Vb(`${Sw}rxStarter`),
            toggle: () => {
              Qb.toggleStarter()
            }
          }), (0, HH.jsx)(jF, {
            status: Hb,
            store: Qb,
            busy: Lb.busy.has("fill")
          })]
        })]
      })
    }

    function ww(bb) {
      let {
        need: Lb,
        kind: Qb = "reactor",
        explain: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), Hb = Lb.length <= 3, Sb = Lb.reduce(((bb, Lb) => {
        let [, Qb] = Lb;
        return bb + Qb
      }), 0);
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2RxParts", {
          Compact: !Hb
        }),
        onClick: () => {
          Yb("battery" === Qb ? `${Sw}batWhy_store` : `${Sw}rxShellHint`)
        },
        children: [Sb > 0 && (0, HH.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Sb ? Vb(`${Sw}rxBlocksOne`) : Vb(`${Sw}rxBlocks`, {
            blocks: String(Sb)
          })
        }), 0 === Lb.length ? (0, HH.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Vb("battery" === Qb ? `${Sw}batPartsDone` : `${Sw}rxShellDone`)
        }) : nr(Lb).map((bb => {
          let [Lb, Qb, Yb] = bb;
          const Sb = function(bb) {
            const Lb = Lf[bb];
            if (void 0 === Lb) return null;
            const [Qb, Yb, Vb] = dr[Lb].colour.map((bb => Math.round(255 * bb)));
            return `rgb(${Qb}, ${Yb}, ${Vb})`
          }(Lb);
          return (0, HH.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, tV.g)(Vb, Lb),
            children: [(0, HH.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Sb ? {
                visibility: "hidden"
              } : {
                background: Sb
              },
              title: Vb(`${Sw}rxShopGhost`)
            }), (0, HH.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, HH.jsx)(XV.c, {
                itemName: Lb,
                amount: 0
              })
            }), (0, HH.jsx)("span", {
              className: "Baf2RxChipName",
              children: Hb ? `${Qb} ${rb=(0,tV.g)(Vb,Lb),rb.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Qb
            }), Yb >= Qb ? (0, HH.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, HH.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Hb ? Vb(`${Sw}rxShopShort`, {
                count: String(Qb - Yb)
              }) : "\u2212" + (Qb - Yb)
            })]
          }, Lb);
          var rb
        }))]
      })
    }
    const Xw = "buildAFactory2Game:";

    function Gw(bb) {
      var Lb, Qb, Vb, Hb, Sb, rb, fb;
      let {
        store: mb,
        close: Ab
      } = bb;
      const {
        t: Fb
      } = (0, FV.F)(), wb = GS(), Xb = hF(mb), {
        explained: Gb,
        explain: Tb
      } = JF("baf2RxExplained"), kb = (0, Yb.useCallback)(((bb, Lb) => {
        Tb(Fb(bb, Lb))
      }), [Tb, Fb]), ib = null === Xb || void 0 === Xb ? void 0 : Xb.status, ab = !0 === (null === ib || void 0 === ib ? void 0 : ib.baf2BatReadOnly), lb = bb => {
        ib && wb.send(Mb, ob(ib.baf2BatAt, bb))
      }, [Nb, sb, xb] = null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.dims) && void 0 !== Lb ? Lb : [0, 0, 0], zb = Vf(null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.capacity) && void 0 !== Qb ? Qb : 0), Pb = !0 === (null === ib || void 0 === ib ? void 0 : ib.baf2BatFormed), gb = null !== (Vb = null === ib || void 0 === ib ? void 0 : ib.baf2BatStored) && void 0 !== Vb ? Vb : 0, Jb = Math.max(1, null !== (Hb = null === ib || void 0 === ib ? void 0 : ib.baf2BatIslandCap) && void 0 !== Hb ? Hb : 1), eb = Math.min(100, 100 * gb / Jb), Kb = null === ib || void 0 === ib ? void 0 : ib.baf2BatNetPerS, pb = function(bb, Lb, Qb) {
        return Qb > 0 && Lb >= Qb ? "full" : void 0 !== bb && bb >= .05 ? "charging" : void 0 !== bb && bb <= -.05 && Lb > 0 ? "draining" : "steady"
      }(Kb, gb, null !== (Sb = null === ib || void 0 === ib ? void 0 : ib.baf2BatIslandCap) && void 0 !== Sb ? Sb : 0), jb = null !== (rb = null === ib || void 0 === ib ? void 0 : ib.baf2BatMadePerS) && void 0 !== rb ? rb : 0, Ib = null !== (fb = null === ib || void 0 === ib ? void 0 : ib.baf2BatUsedPerS) && void 0 !== fb ? fb : 0;
      let Eb, Ob = {},
        Bb = "info";
      if (ib)
        if (Pb) "charging" === pb ? (Eb = `${Xw}batLine_charging`, Ob = {
          time: YH(Fb, (Jb - gb) / Math.max(.05, null !== Kb && void 0 !== Kb ? Kb : 0))
        }, Bb = "ok") : "draining" === pb ? (Eb = `${Xw}batLine_draining`, Ob = {
          time: YH(Fb, gb / Math.max(.05, -(null !== Kb && void 0 !== Kb ? Kb : 0)))
        }, Bb = "warn") : Eb = "full" === pb ? `${Xw}batLine_full` : gb <= 0 && Ib > 0 ? `${Xw}batLine_empty` : `${Xw}batLine_steady`;
        else {
          var hb;
          const bb = Yw({
            left: ib.baf2BatNeed.reduce(((bb, Lb) => {
              let [, Qb] = Lb;
              return bb + Qb
            }), 0),
            bad: ib.baf2BatBad,
            rods: 1,
            canFill: !0 === ib.baf2BatCanFill,
            melted: !1
          });
          Eb = bb.key, Ob = {
            count: String(null !== (hb = bb.params.count) && void 0 !== hb ? hb : 0)
          }, Bb = bb.tone
        }
      else Eb = `${Xw}batLine_steady`;
      const tb = Math.max(jb, Ib, 1);
      return (0, HH.jsx)(LS.d, {
        close: Ab,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, HH.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, HH.jsx)(XV.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, HH.jsxs)("div", {
                children: [(0, HH.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Fb(`${Xw}batTitle`)
                }), ib && (0, HH.jsxs)("p", {
                  className: rV()("Baf2RxSubtitle", {
                    good: Pb && "charging" === pb,
                    warn: Pb && "draining" === pb
                  }),
                  children: [Nb, "\xd7", sb, "\xd7", xb, " \xb7 ", Fb(Pb ? `${Xw}batState_${pb}` : `${Xw}rxSubPlanShort`)]
                })]
              })]
            }), (0, HH.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ib && !ab && (0, HH.jsx)(tF, {
                kind: "battery",
                cap: Pb ? zb : void 0,
                busy: null === Xb || void 0 === Xb ? void 0 : Xb.busy.has("apart"),
                apart: () => {
                  mb.tap("apart", (() => {
                    lb("apart")
                  }))
                }
              }), (0, HH.jsx)(QS.j, {
                onClick: Ab
              })]
            })]
          }), Xb && ib && (0, HH.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, HH.jsxs)("div", {
              className: rV()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Pb
              }),
              children: [(0, HH.jsx)(zF, {
                kind: "Power",
                label: Fb(`${Xw}batMade`),
                number: Pb ? `\u26a1 ${Vf(jb)}/s` : "\u2014",
                note: Fb(`${Xw}batMadeNote`),
                share: Pb ? jb / tb : void 0,
                onExplain: () => {
                  kb(`${Xw}batWhy_made`)
                }
              }), (0, HH.jsx)(PF, {
                kind: "Power",
                step: Pb ? dF(jb, tb) : 0,
                planned: !Pb
              }), (0, HH.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  kb(`${Xw}batWhy_store`)
                },
                children: [(0, HH.jsx)(gF, {
                  max: 100,
                  bands: [{
                    upTo: Pb ? eb : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, HH.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, HH.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Pb ? Fb(`${Xw}batStoredOf`, {
                      amount: Vf(gb),
                      cap: Vf(ib.baf2BatIslandCap)
                    }) : Fb(`${Xw}batWillHold`, {
                      cap: zb
                    })
                  }), (0, HH.jsx)("span", {
                    children: Fb(`${Xw}batAdds`, {
                      cap: zb
                    })
                  }), Pb && (0, HH.jsx)("small", {
                    children: Fb(`${Xw}batBreakNote`, {
                      cap: zb
                    })
                  })]
                })]
              }), (0, HH.jsx)(PF, {
                kind: "Power",
                step: Pb ? dF(Ib, tb) : 0,
                planned: !Pb
              }), (0, HH.jsx)(zF, {
                kind: "Power",
                label: Fb(`${Xw}batUsed`),
                number: Pb ? `\u26a1 ${Vf(Ib)}/s` : "\u2014",
                note: Fb(`${Xw}batUsedNote`),
                share: Pb ? Ib / tb : void 0,
                onExplain: () => {
                  kb(`${Xw}batWhy_used`)
                }
              })]
            }), (0, HH.jsx)(eF, {
              text: Fb(Eb, Ob),
              tone: Bb,
              explained: Gb
            }), ab ? (0, HH.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Fb(`${Xw}rxNotYours`)
            }) : !Pb && (0, HH.jsxs)(HH.Fragment, {
              children: [(0, HH.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, HH.jsx)(uF, {
                  kind: "battery",
                  dims: Xb.dims,
                  cap: ib.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: bb => {
                    mb.resize(bb)
                  }
                }), (0, HH.jsx)(cF, {
                  on: Xb.guide,
                  label: Fb(`${Xw}rxGuide`),
                  toggle: () => {
                    mb.toggleGuide()
                  }
                }), ib.baf2BatCanFill && (0, HH.jsx)(QS.m, {
                  disabled: !vr("battery", ib.baf2BatNeed) || Xb.busy.has("fill"),
                  onClick: () => {
                    mb.tap("fill", (() => {
                      lb("fill")
                    }))
                  },
                  children: Fb(`${Xw}rxFill`)
                })]
              }), (0, HH.jsx)(ww, {
                need: ib.baf2BatNeed,
                kind: "battery",
                explain: kb
              })]
            })]
          })]
        })
      })
    }
    const Tw = "buildAFactory2Game:",
      kw = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function iw(bb, Lb) {
      return bb === Kr ? null : Lb ? "#4a4440" : bb < Mr ? kw[bb - pr] : bb === Mr ? "#3fd0f0" : bb === or ? "#2c3e4c" : "#55585e"
    }

    function aw(bb) {
      let {
        inner: Lb,
        looks: Qb,
        layer: Yb,
        setLayer: Vb,
        glow: Hb,
        melted: Sb,
        explain: rb
      } = bb;
      const {
        t: fb
      } = (0, FV.F)(), [mb, Ab, Fb] = Lb, wb = Math.max(0, Math.min(Ab - 1, Yb)), Xb = [];
      for (let Tb = 0; Tb < Fb; Tb++)
        for (let bb = 0; bb < mb; bb++) {
          var Gb;
          const Lb = null !== (Gb = Qb[(wb * Fb + Tb) * mb + bb]) && void 0 !== Gb ? Gb : Kr,
            Yb = iw(Lb, Sb),
            Vb = Lb >= pr && Lb < Mr;
          Xb.push(null === Yb ? (0, HH.jsx)("circle", {
            cx: bb + .5,
            cy: Tb + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${bb},${Tb}`) : (0, HH.jsx)("rect", {
            x: bb + .06,
            y: Tb + .06,
            width: .88,
            height: .88,
            fill: Yb,
            opacity: Vb && !Sb ? .5 + .5 * Hb : 1,
            onClick: bb => {
              bb.stopPropagation();
              const Qb = Hw(Lb);
              rb(Qb.key, Qb.params)
            }
          }, `${bb},${Tb}`))
        }
      return (0, HH.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, HH.jsx)("svg", {
          className: rV()("Baf2RxMapGrid", {
            Melted: Sb
          }),
          viewBox: `0 0 ${Math.max(1,mb)} ${Math.max(1,Fb)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": fb(`${Tw}rxWhy_core`),
          onClick: () => {
            rb(`${Tw}rxWhy_core`, {})
          },
          children: Xb
        }), Ab > 1 && (0, HH.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, HH.jsx)("button", {
            type: "button",
            "aria-label": fb(`${Tw}rxLayerDown`),
            disabled: wb <= 0,
            onClick: () => {
              Vb(wb - 1)
            },
            children: "\u25bc"
          }), (0, HH.jsxs)("span", {
            children: [(0, HH.jsx)("span", {
              className: "HideNarrow",
              children: fb(`${Tw}rxLayer`, {
                n: String(wb + 1),
                of: String(Ab)
              })
            }), (0, HH.jsx)("span", {
              className: "ShowNarrow",
              children: fb(`${Tw}rxLayerShort`, {
                n: String(wb + 1),
                of: String(Ab)
              })
            })]
          }), (0, HH.jsx)("button", {
            type: "button",
            "aria-label": fb(`${Tw}rxLayerUp`),
            disabled: wb >= Ab - 1,
            onClick: () => {
              Vb(wb + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const lw = "buildAFactory2Game:",
      Nw = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: lr,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: yr,
        kind: "red"
      }],
      sw = [50, lr, 100];

    function xw(bb) {
      let {
        stats: Lb,
        t: Qb,
        explain: Yb
      } = bb;
      const Vb = Er(Lb),
        Hb = Math.max(1, Lb.fuelHeat, Lb.cooling, Lb.size),
        Sb = [
          ["fuel", `${lw}rxBarRods`, Lb.fuelHeat],
          ["cooling", `${lw}rxBarCooling`, Lb.cooling],
          ["size", `${lw}rxBarSize`, Lb.size]
        ];
      return (0, HH.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Yb(`${lw}rxWhy_bars`)
        },
        children: [(0, HH.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Qb(`${lw}rxMost`, {
            amount: Vf(Math.min(Lb.fuelHeat, Lb.cooling, Lb.size))
          })
        }), (0, HH.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Sb.map((bb => {
            let [Lb, Yb, Sb] = bb;
            return (0, HH.jsxs)("span", {
              className: rV()("Baf2RxMostBar", Lb, {
                Low: Lb === Vb
              }),
              children: [(0, HH.jsx)("small", {
                children: Qb(Yb)
              }), (0, HH.jsx)("i", {
                children: (0, HH.jsx)("b", {
                  style: {
                    width: 100 * Sb / Hb + "%"
                  }
                })
              })]
            }, Lb)
          }))
        })]
      })
    }

    function zw(bb) {
      var Lb;
      let {
        view: Qb,
        heat: Vb,
        settle: Hb,
        settleLine: Sb,
        settleBad: rb,
        explain: fb
      } = bb;
      const {
        t: mb
      } = (0, FV.F)(), {
        status: Ab
      } = Qb, Fb = Ab.baf2RxAt.join(","), [wb, Xb] = (0, Yb.useState)((() => Vw(Qb.inner)));
      (0, Yb.useEffect)((() => {
        Xb(Vw(Qb.inner))
      }), [Fb, Qb.inner[1]]);
      const Gb = null !== (Lb = Qb.plan) && void 0 !== Lb ? Lb : Dr(Ab),
        Tb = Qb.plan ? Qb.plan.powerPerUnit : Ab.baf2RxStats[8],
        kb = null === Vb ? null : "alarm" === (ib = cr(Ab)) ? "red" : "hot" === ib ? "hot" : "warm" === ib ? "warm" : "cold";
      var ib;
      const ab = !Ab.baf2RxFormed && function(bb, Lb) {
          return 0 !== (bb.baf2RxFlags & Lb)
        }(Ab, Eb),
        lb = Ab.baf2RxDamage,
        Nb = Ab.baf2RxDamageTrend;
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2RxCore", null !== kb && void 0 !== kb ? kb : "plan"),
        children: [(0, HH.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, HH.jsx)(aw, {
            inner: Qb.inner,
            looks: Qb.looks,
            layer: wb,
            setLayer: Xb,
            glow: Ab.baf2RxFormed ? Ab.baf2RxThrottle / 100 : 1,
            melted: ab,
            explain: fb
          }), (0, HH.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              fb(`${lw}rxWhy_heat`)
            },
            children: [null !== Vb ? (0, HH.jsxs)(HH.Fragment, {
              children: [(0, HH.jsx)("b", {
                children: mb(`${lw}rxHeatPct`, {
                  pct: String(Vb)
                })
              }), (0, HH.jsx)("span", {
                className: rV()("Baf2RxBand", kb),
                children: mb(`${lw}rxBand_${kb}`)
              })]
            }) : (0, HH.jsx)("b", {
              children: mb(`${lw}rxHeat`)
            }), null !== Sb && (0, HH.jsx)("span", {
              className: rV()("Baf2RxSettle", {
                Bad: rb
              }),
              children: Sb
            }), lb >= 1 && (0, HH.jsxs)("span", {
              className: rV()("Baf2RxDamage", Nb),
              children: [mb(`${lw}rxDamageLine`, {
                pct: String(lb)
              }), " \xb7 ", mb(`${lw}rxDamage_${Nb}`), (0, HH.jsx)("i", {
                children: (0, HH.jsx)("b", {
                  style: {
                    width: `${Math.min(100,lb)}%`
                  }
                })
              })]
            })]
          }), (0, HH.jsx)(gF, {
            max: yr,
            bands: Nw,
            ticks: sw,
            now: Vb,
            settle: Hb,
            settleTone: rb ? "bad" : null,
            onExplain: () => {
              fb(`${lw}rxWhy_heat`)
            }
          })]
        }), (0, HH.jsx)(xw, {
          stats: Gb,
          t: mb,
          explain: fb
        }), Tb > 0 && (0, HH.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            fb(`${lw}rxWhy_perPellet`)
          },
          children: mb(`${lw}rxPerPellet`, {
            amount: Vf(Tb)
          })
        })]
      })
    }

    function Pw(bb, Lb) {
      var Qb;
      if (!bb.baf2RxStore) return {
        note: Lb(`${lw}rxUpTo`, {
          amount: Vf(bb.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Yb, Vb] = bb.baf2RxStore, Hb = Vb > 0 ? Yb / Vb : 0, Sb = String(Math.floor(100 * Hb)), rb = null !== (Qb = bb.baf2RxStoreNetPerS) && void 0 !== Qb ? Qb : 0, fb = function(bb) {
        var Lb, Qb;
        const [Yb, Vb] = null !== (Lb = bb.baf2RxStore) && void 0 !== Lb ? Lb : [0, 0], Hb = null !== (Qb = bb.baf2RxStoreNetPerS) && void 0 !== Qb ? Qb : 0;
        return Vb > 0 && Yb >= Vb - 1 ? "running" === bb.baf2RxState ? `${yF}rxStoreFull` : `${yF}rxStoreFullOnly` : Hb > .05 ? `${yF}rxStoreLine` : Hb < -.05 ? "running" === bb.baf2RxState ? `${yF}rxStoreUsesMore` : `${yF}rxStoreDraining` : `${yF}rxStorePct`
      }(bb);
      return {
        note: Lb(fb, fb === `${lw}rxStoreLine` ? {
          pct: Sb,
          time: YH(Lb, (Vb - Yb) / rb)
        } : {
          pct: Sb
        }),
        share: Hb
      }
    }

    function gw(bb) {
      let {
        view: Lb,
        explain: Qb,
        preview: Yb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), {
        status: Hb
      } = Lb, Sb = Pr(Jr(...Lb.dims)), rb = RF(Hb), fb = Math.min(Math.round(Hb.baf2RxFuel), Sb.fuel), mb = "running" === Hb.baf2RxState, Ab = mb ? dF(Hb.baf2RxOut, Hb.baf2RxMaxNow) : 0, Fb = function(bb, Lb, Qb) {
        const Yb = ZF(bb),
          Vb = "cryo" === Yb.lX,
          Hb = Qb ? Qb.coolantSecs : Yb.pct >= 100 && bb.baf2RxOut >= 1 ? vF(bb, bb.baf2RxThrottle).coolantSecs : null;
        let Sb, rb = !1;
        if (Yb.pct < 100) {
          const Qb = 1 === Yb.makersShort,
            Hb = !Vb && bb.baf2RxCryoOpen ? "OrCryo" : "";
          Sb = Yb.makersShort > 0 ? Lb(Vb ? `${lw}rxCryoAddMixer${Qb?"":"s"}` : `${lw}rxWaterAddCondenser${Qb?"":"s"}${Hb}`, {
            count: String(Yb.makersShort)
          }) : Lb(`${lw}rxWaterNeeds`, {
            rate: qF(Yb.needPerS)
          })
        } else if (null !== Hb) Sb = Lb(`${lw}rxWaterRunsOut`, {
          time: YH(Lb, Hb)
        });
        else if (Yb.waterBeside > 0) Sb = Lb(`${lw}rxCryoPlusWater`, {
          rate: qF(Yb.waterBeside)
        });
        else {
          const bb = function(bb) {
            return bb.inPerS <= 0 ? "rxWaterNoSupply" : bb.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Yb);
          rb = "rxWaterNoSupply" === bb, Sb = Lb(`${lw}${bb}`, {
            amount: Vf(Yb.stored)
          })
        }
        return {
          kind: Vb ? "Cryo" : "Water",
          label: Lb(Vb ? `${lw}rxCryo` : `${lw}rxWater`),
          number: `${qF(Yb.usePerS)}/s`,
          preview: Qb ? `${qF(Qb.coolPerS)}/s` : null,
          note: Sb,
          tone: "noWater" === bb.baf2RxState ? "danger" : rb ? "warn" : (fb = Yb.pct, mb = Hb, fb < 100 ? "danger" : null === mb ? null : mb < 300 ? "danger" : "warn"),
          share: Yb.pct / 100,
          why: Vb ? `${lw}rxWhy_cryo` : `${lw}rxWhy_water`,
          short: Yb.pct < 100
        };
        var fb, mb
      }(Hb, Vb, Yb), wb = Rr(Hb, Sb.waste, rb), Xb = Pw(Hb, Vb), Gb = vF(Hb, Hb.baf2RxTarget), Tb = mb && Math.abs(Gb.settle - Hb.baf2RxHeat) >= 3, kb = Yb ? Yb.pelletsPerMin / 60 : null;
      return (0, HH.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HH.jsx)(zF, {
            kind: "Fuel",
            label: Vb(`${lw}rxFuel`),
            number: String(fb),
            preview: null !== kb && kb > 0 && Hb.baf2RxFuel > 0 ? YH(Vb, Hb.baf2RxFuel / kb) : null,
            note: Hb.baf2RxFuel <= 0 ? Vb(`${lw}rxFuelEmpty`) : rb > 0 ? Vb(`${lw}rxFuelLeft`, {
              time: YH(Vb, Hb.baf2RxFuel / rb)
            }) : Vb(1 === fb ? `${lw}rxFuelPellet` : `${lw}rxFuelPellets`),
            tone: "noFuel" === Hb.baf2RxState ? "danger" : Hb.baf2RxFuel < 2 ? "warn" : null,
            share: Hb.baf2RxFuel / Sb.fuel,
            onExplain: () => {
              Qb(`${lw}rxWhy_fuel`)
            }
          }), (0, HH.jsx)(zF, {
            kind: Fb.kind,
            label: Fb.label,
            number: Fb.number,
            preview: Fb.preview,
            note: Fb.note,
            tone: Fb.tone,
            share: Fb.share,
            onExplain: () => {
              Qb(Fb.why)
            }
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HH.jsx)(PF, {
            kind: "Fuel",
            step: Ab,
            short: "noFuel" === Hb.baf2RxState
          }), (0, HH.jsx)(PF, {
            kind: Fb.kind,
            step: Ab,
            short: Fb.short || "noWater" === Hb.baf2RxState
          })]
        }), (0, HH.jsx)(zw, {
          view: Lb,
          heat: Hb.baf2RxHeat,
          settle: Math.min(yr, Gb.settle),
          settleLine: Tb ? Vb(`${lw}rxHeatSettles`, {
            pct: String(Math.round(Gb.settle)),
            time: YH(Vb, Gb.settleS)
          }) : null,
          settleBad: Gb.settle > 100,
          explain: Qb
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HH.jsx)(PF, {
            kind: "Power",
            step: Ab
          }), (0, HH.jsx)(PF, {
            kind: "Waste",
            step: mb && Hb.baf2RxFuel - Hb.baf2RxPu > 0 ? Ab : 0,
            short: wb.full
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HH.jsx)(zF, {
            kind: "Power",
            label: Vb(`${lw}rxPowerOut`),
            number: `\u26a1 ${Vf(Hb.baf2RxOut)}/s`,
            preview: Yb ? Vf(Yb.out) : null,
            note: Xb.note,
            share: Xb.share,
            onExplain: () => {
              Qb(`${lw}rxWhy_power`)
            }
          }), (0, HH.jsx)(zF, {
            kind: "Waste",
            label: Vb(`${lw}rxWaste`),
            number: `${Math.floor(Hb.baf2RxWaste)}/${Sb.waste}`,
            note: wb.full ? Vb(`${lw}rxWasteFull`) : null !== wb.fullInS ? Vb(`${lw}rxWasteFullIn`, {
              time: YH(Vb, wb.fullInS)
            }) : Vb(`${lw}rxWasteSpent`),
            tone: "wasteFull" === Hb.baf2RxState ? "danger" : wb.full ? "warn" : null,
            share: Hb.baf2RxWaste / Sb.waste,
            onExplain: () => {
              Qb(`${lw}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Jw(bb) {
      let {
        view: Lb,
        explain: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = Lb.plan;
      if (!Vb) return null;
      const Hb = Vb.fuelHeat <= 0 ? null : Vb.cooling > 0 ? Math.min(yr, 100 * Vb.fuelHeat / Vb.cooling) : yr,
        Sb = Yb(`${lw}rxPlanAtFull`);
      return (0, HH.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, HH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HH.jsx)(zF, {
            kind: "Fuel",
            label: Yb(`${lw}rxFuel`),
            number: Yb(`${lw}rxPlanPerMin`, {
              amount: Hf(Vb.pelletsPerMin)
            }),
            note: Yb(`${lw}rxPlanPellets`),
            onExplain: () => {
              Qb(`${lw}rxWhy_fuel`)
            }
          }), (0, HH.jsx)(zF, {
            kind: "Water",
            label: Yb(`${lw}rxWater`),
            number: `${qF(Vb.waterPerS)}/s`,
            note: Lb.status.baf2RxCryoOpen && Vb.waterPerS > 0 ? Yb(`${lw}rxPlanOrCryo`, {
              rate: qF(Cr(Vb, HL.g) * HL.p)
            }) : Sb,
            onExplain: () => {
              Qb(`${lw}rxWhy_water`)
            }
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HH.jsx)(PF, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, HH.jsx)(PF, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, HH.jsx)(zw, {
          view: Lb,
          heat: null,
          settle: Hb,
          settleLine: null === Hb ? null : Yb(`${lw}rxPlanHeat`, {
            pct: String(Math.round(Hb))
          }),
          settleBad: null !== Hb && Hb > 100,
          explain: Qb
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HH.jsx)(PF, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, HH.jsx)(PF, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, HH.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HH.jsx)(zF, {
            kind: "Power",
            label: Yb(`${lw}rxPowerOut`),
            number: `\u26a1 ${Vf(Vb.max)}/s`,
            note: Sb,
            onExplain: () => {
              Qb(`${lw}rxWhy_power`)
            }
          }), (0, HH.jsx)(zF, {
            kind: "Waste",
            label: Yb(`${lw}rxWaste`),
            number: Yb(`${lw}rxPlanPerMin`, {
              amount: Hf(Vb.pelletsPerMin)
            }),
            note: Yb(`${lw}rxWasteSpent`),
            onExplain: () => {
              Qb(`${lw}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const ew = "buildAFactory2Game:";

    function Kw(bb, Lb) {
      return 0 !== (bb.baf2RxFlags & Lb)
    }

    function pw(bb) {
      var Lb, Qb;
      let {
        store: Vb,
        close: Hb
      } = bb;
      const {
        t: Sb
      } = (0, FV.F)(), rb = hF(Vb), {
        explained: fb,
        hinting: mb,
        explain: Ab,
        explainOnce: Fb
      } = JF("baf2RxExplained"), wb = (0, Yb.useCallback)(((bb, Lb) => {
        Ab(Sb(bb, Lb))
      }), [Ab, Sb]), Xb = (0, Yb.useCallback)(((bb, Lb) => {
        Fb(bb, Sb(bb, Lb))
      }), [Fb, Sb]), [Gb, Tb] = (0, Yb.useState)(!1), [kb, ib] = (0, Yb.useState)(!1), ab = null === rb || void 0 === rb ? void 0 : rb.status, lb = null === ab || void 0 === ab ? void 0 : ab.baf2RxAt.join(","), Nb = !0 === (null === ab || void 0 === ab ? void 0 : ab.baf2RxFormed);
      (0, Yb.useEffect)((() => {
        ib(!1), Tb(!1)
      }), [lb, Nb]), (0, Yb.useEffect)((() => () => {
        Vb.closed()
      }), [Vb]);
      const sb = void 0 !== ab && Kw(ab, hb),
        xb = ab ? Nb ? cr(ab) : null !== rb && void 0 !== rb && rb.plan ? function(bb, Lb) {
          if (bb <= 0) return "off";
          if (Lb <= 0) return "alarm";
          const Qb = 100 * bb / Lb;
          return Qb < 50 ? "calm" : Qb < Or ? "warm" : Qb <= 100 ? "hot" : "alarm"
        }(rb.plan.fuelHeat, rb.plan.cooling) : "off" : "off",
        zb = ab ? Wr(ab) : null,
        Pb = rb ? Nb ? Qw(rb.status) : function(bb) {
          var Lb, Qb;
          const {
            status: Yb
          } = bb;
          return Yw({
            left: Yb.baf2RxNeed.reduce(((bb, Lb) => {
              let [, Qb] = Lb;
              return bb + Qb
            }), 0),
            bad: Yb.baf2RxBad,
            rods: null !== (Lb = null === (Qb = bb.plan) || void 0 === Qb ? void 0 : Qb.rods) && void 0 !== Lb ? Lb : 0,
            canFill: Kw(Yb, Ob),
            melted: Kw(Yb, Eb),
            idle: bb.looks.reduce(((bb, Lb) => bb + (Lb === or ? 1 : 0)), 0)
          })
        }(rb) : null,
        gb = mb && null !== Pb && ("ok" === Pb.tone || "info" === Pb.tone),
        Jb = ab ? function(bb) {
          const Lb = 0 !== (bb.baf2RxFlags & jb),
            Qb = bb.baf2RxHeat < sr;
          return 0 !== (bb.baf2RxFlags & Eb) || Qb && (Lb || !bb.baf2RxFormed) ? null : bb.baf2RxFormed && !Lb ? {
            key: `${ur}rxApartScram`,
            params: {}
          } : {
            key: `${ur}rxApartCooling`,
            params: {
              pct: String(sr)
            }
          }
        }(ab) : null,
        [eb, Kb, pb] = null !== (Lb = null === rb || void 0 === rb ? void 0 : rb.dims) && void 0 !== Lb ? Lb : [0, 0, 0],
        Mb = `${eb}\xd7${Kb}\xd7${pb}`;
      return (0, HH.jsx)(LS.d, {
        close: Hb,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, HH.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, HH.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HH.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, HH.jsx)(CF, {
                mood: xb
              }), (0, HH.jsxs)("div", {
                children: [(0, HH.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Sb(`${ew}rxTitle`)
                }), rb && (0, HH.jsxs)("p", {
                  className: rV()("Baf2RxSubtitle", Nb && (null === zb || void 0 === zb ? void 0 : zb.tone)),
                  children: [Nb && !sb ? (0, HH.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Sb(`${ew}rxChangeSize`),
                    onClick: () => {
                      if (!ab) return;
                      const bb = Kw(ab, jb);
                      var Lb;
                      (Lb = {
                        scram: bb,
                        heat: ab.baf2RxHeat
                      }).scram && Lb.heat < sr ? Tb(!0) : wb(bb ? `${ew}rxResizeCooling` : `${ew}rxResizeHot`, {
                        pct: String(sr)
                      })
                    },
                    children: [Mb, " \u270e"]
                  }) : Mb, " \xb7 ", Sb(Nb ? null !== (Qb = null === zb || void 0 === zb ? void 0 : zb.label) && void 0 !== Qb ? Qb : `${ew}rxState_running` : `${ew}rxSubPlanShort`)]
                })]
              })]
            }), (0, HH.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [rb && !sb && (0, HH.jsx)(tF, {
                kind: "reactor",
                busy: rb.busy.has("apart"),
                whyNot: Jb ? () => {
                  wb(Jb.key, Jb.params)
                } : null,
                apart: () => {
                  Vb.tap("apart", (() => {
                    Vb.send("apart")
                  }))
                }
              }), (0, HH.jsx)(QS.j, {
                onClick: Hb
              })]
            })]
          }), rb && Pb && (0, HH.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Nb ? (0, HH.jsx)(gw, {
              view: rb,
              explain: wb,
              preview: nF(rb.status)
            }) : (0, HH.jsx)(Jw, {
              view: rb,
              explain: wb
            }), (0, HH.jsx)(eF, {
              text: gb ? `${bw(Sb,Pb)} ${Sb(`${ew}rxTapHint`)}` : bw(Sb, Pb),
              tone: Pb.tone,
              explained: fb
            }), sb ? (0, HH.jsxs)(HH.Fragment, {
              children: [(0, HH.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Sb(`${ew}rxNotYours`)
              }), (0, HH.jsx)(IF, {
                status: rb.status,
                store: Vb,
                readOnly: !0
              })]
            }) : Nb && !kb ? (0, HH.jsxs)(HH.Fragment, {
              children: [(0, HH.jsx)(Aw, {
                view: rb,
                store: Vb,
                explain: wb,
                explainOnce: Xb
              }), void 0 !== rb.status.baf2RxLayout && MF(rb.status) && (0, HH.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, HH.jsx)(IF, {
                  status: rb.status,
                  store: Vb,
                  readOnly: !1,
                  bare: !0
                }), (0, HH.jsx)(jF, {
                  status: rb.status,
                  store: Vb,
                  busy: rb.busy.has("fill")
                })]
              })]
            }) : (0, HH.jsxs)(HH.Fragment, {
              children: [(0, HH.jsx)(Fw, {
                view: rb,
                store: Vb,
                keepSize: Nb ? () => {
                  ib(!1)
                } : void 0
              }), Zr(rb.dims, rb.status.baf2RxDims) && (0, HH.jsx)(ww, {
                need: rb.status.baf2RxNeed,
                explain: wb
              }), (0, HH.jsx)(IF, {
                status: rb.status,
                store: Vb,
                readOnly: !1
              })]
            }), Gb && (0, HH.jsx)(BF, {
              id: "baf2ResizeTitle",
              title: `${ew}rxResizeConfirmTitle`,
              body: `${ew}rxResizeConfirmBody`,
              yes: `${ew}rxChangeSize`,
              cancel: () => {
                Tb(!1)
              },
              confirm: () => {
                Tb(!1), ib(!0)
              }
            })]
          })]
        })
      })
    }
    class Mw {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(bb) {
        this.view = bb;
        for (const Lb of this.listeners) Lb()
      }
      get() {
        return this.view
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function ow(bb) {
      let {
        requests: Lb,
        store: Qb,
        power: Vb,
        water: Hb,
        reactor: Sb,
        battery: rb,
        collider: fb,
        terminal: mb,
        quests: Ab,
        tutorial: Fb,
        close: wb,
        leave: Xb,
        askIslands: Gb,
        showCore: Tb,
        openSocial: kb
      } = bb;
      const {
        userContext: ib
      } = (0, fr.e)(), ab = rr.featureFlags.useSocialFeatures && ib.isLoggedIn(), [lb, Nb] = (0, Yb.useState)((() => Qb.get()));
      (0, Yb.useEffect)((() => Qb.subscribe((() => {
        Nb(Qb.get())
      }))), [Qb]);
      const sb = "islands" === (null === lb || void 0 === lb ? void 0 : lb.kind) ? lb.backToCore : void 0;
      return (0, HH.jsxs)(cS, {
        requests: Lb,
        children: ["core" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(cA, {
          view: lb.core,
          close: wb,
          askIslands: Gb
        }), "dropMap" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(UA, {
          message: lb.dropMap,
          quests: Ab,
          close: wb,
          leave: Xb
        }), "islands" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(FF, {
          message: lb.islands,
          arrivedAtMs: lb.arrivedAtMs,
          close: sb ? () => {
            Tb(sb)
          } : wb,
          leave: Xb,
          openSocial: ab ? kb : null
        }), "quests" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(fA, {
          store: Ab,
          tutorial: Fb,
          close: wb
        }), "transfer" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(Km, {
          message: lb.transfer,
          arrivedAtMs: lb.arrivedAtMs,
          close: wb,
          leave: Xb
        }), "power" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(AS, {
          store: Vb,
          close: wb
        }), "water" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(uS, {
          store: Hb,
          close: wb
        }), "reactor" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(pw, {
          store: Sb,
          close: wb
        }), "battery" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(Gw, {
          store: rb,
          close: wb
        }), "collider" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(yf, {
          store: fb,
          close: wb
        }), "terminal" === (null === lb || void 0 === lb ? void 0 : lb.kind) && (0, HH.jsx)(xF, {
          store: mb,
          close: wb,
          send: bb => {
            Lb.send(SL, bb)
          }
        })]
      })
    }
    var jw = Qb(42103);

    function Iw(bb, Lb) {
      return bb.distSq - Lb.distSq
    }
    class Ew {
      constructor() {
        this.list = [], this.pool = []
      }
      add(bb, Lb, Qb, Yb) {
        let Vb = this.pool[this.list.length];
        Vb || (Vb = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Lb,
          liftRem: Qb,
          dot: Yb
        }, this.pool.push(Vb)), Vb.x = bb.x, Vb.y = bb.y, Vb.distSq = bb.distSq, Vb.element = Lb, Vb.liftRem = Qb, Vb.dot = Yb, this.list.push(Vb)
      }
    }
    class Ow {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = bb, this.sizes = new WeakMap, this.observer = new ResizeObserver((bb => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Lb of bb) {
            const bb = Lb.borderBoxSize[0];
            "dot" !== Lb.target.dataset.crowded && 0 !== bb.inlineSize && 0 !== bb.blockSize && this.sizes.set(Lb.target, {
              width: bb.inlineSize,
              height: bb.blockSize
            })
          }
        })), this.remPx = 16, this.SF = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.xJ = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.xJ)
      }
      observe(bb) {
        this.observer.observe(bb)
      }
      unobserve(bb) {
        this.observer.unobserve(bb)
      }
      run(bb) {
        const Lb = bb.list;
        Lb.sort(Iw);
        const Qb = this.pxPerVw,
          Yb = this.pxPerVh;
        this.SF.length = 0, this.hud && this.SF.push(...this.hud.boxes(performance.now()));
        for (const Hb of Lb) {
          var Vb;
          const bb = this.sizes.get(Hb.element);
          let Lb = "no";
          if (bb && bb.width > 0) {
            const Vb = Hb.x * Qb,
              Sb = Hb.y * Yb - Hb.liftRem * this.remPx;
            this.fit(Vb, Sb, bb.width, bb.height) || (Lb = Hb.dot && this.fit(Vb, Sb, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Vb = Hb.element.dataset.crowded) && void 0 !== Vb ? Vb : "no") !== Lb && ("no" === Lb ? delete Hb.element.dataset.crowded : Hb.element.dataset.crowded = Lb), "hidden" !== Lb && (0, jw.d)(Hb.element, Hb.x, Hb.y)
        }
        Lb.length = 0
      }
      fit(bb, Lb, Qb, Yb) {
        const Vb = bb - Qb / 2,
          Hb = bb + Qb / 2,
          Sb = Lb - Yb,
          rb = this.SF;
        for (let fb = 0; fb < rb.length; fb += 4)
          if (Vb < rb[fb + 1] - 2 && Hb > rb[fb] + 2 && Sb < rb[fb + 3] - 2 && Lb > rb[fb + 2] + 2) return !1;
        return rb.push(Vb, Hb, Sb, Lb), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.xJ)
      }
    }
    const Bw = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class hw {
      constructor() {
        this.cards = Bw.map((bb => document.getElementsByClassName(bb))), this.watched = Bw.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(bb) {
        bb - this.refreshedAt > 1e3 && (this.refreshedAt = bb, this.stale = !0);
        for (let Qb = 0; Qb < this.cards.length; Qb++) {
          var Lb;
          const bb = null !== (Lb = this.cards[Qb][0]) && void 0 !== Lb ? Lb : null;
          bb !== this.watched[Qb] && this.watch(Qb, bb)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let bb = 0; bb < this.watched.length; bb++) this.watch(bb, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const bb = this.list;
        bb.length = 0;
        for (const Lb of this.watched) {
          if (!Lb || Lb.closest(".NoRoom")) continue;
          const Qb = Lb.getBoundingClientRect();
          let Yb = Qb.top,
            Vb = Qb.bottom;
          if (Lb === this.watched[0] && this.hud) {
            const bb = this.hud.getBoundingClientRect();
            Yb = Math.max(Yb, bb.top), Vb = Math.min(Vb, bb.bottom)
          }
          Qb.width > 0 && Vb > Yb && bb.push(Qb.left, Qb.right, Yb, Vb)
        }
      }
      watch(bb, Lb) {
        const Qb = this.watched[bb];
        var Yb, Vb;
        (Qb && this.sizes.unobserve(Qb), this.watched[bb] = Lb, this.stale = !0, Lb && this.sizes.observe(Lb), 0 === bb) && (null === (Yb = this.hud) || void 0 === Yb || Yb.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Vb = null === Lb || void 0 === Lb ? void 0 : Lb.closest(".Baf2QuestHud")) && void 0 !== Vb ? Vb : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var tw = Qb(42105);
    class Cw {
      constructor(bb) {
        this.onElement = bb, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(bb) {
        const Lb = [];
        for (let Qb = 0; Qb + 4 < bb.length; Qb += 5) {
          const Yb = [bb[Qb], bb[Qb + 1], bb[Qb + 2]];
          Lb.push({
            key: Yb.join(","),
            pos: Yb,
            status: yY[bb[Qb + 3]],
            kind: iL[bb[Qb + 4]]
          })
        }
        this.markers = Lb, this.keys = new Set(Lb.map((bb => {
          let {
            key: Lb
          } = bb;
          return Lb
        }))), this.notify()
      }
      covers(bb) {
        return this.keys.has(bb)
      }
      get() {
        return this.markers
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      bind(bb) {
        let Lb = this.refs.get(bb);
        return Lb || (Lb = Lb => {
          const Qb = this.elements.get(bb);
          var Yb, Vb;
          Qb && (null === (Yb = this.onElement) || void 0 === Yb || Yb.call(this, Qb, !1));
          Lb ? (this.elements.set(bb, Lb), null === (Vb = this.onElement) || void 0 === Vb || Vb.call(this, Lb, !0)) : (this.elements.delete(bb), this.refs.delete(bb))
        }, this.refs.set(bb, Lb)), Lb
      }
      onAfterRender(bb, Lb, Qb) {
        for (const Yb of this.markers) {
          const Vb = this.elements.get(Yb.key);
          if (!Vb) continue;
          const Hb = (0, tw.b)(Vb, bb, Lb, Yb.pos, 1.05, 24);
          Hb && Qb.add(Hb, Vb, .45, !0)
        }
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
    }
    const qw = {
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
    const uw = (0, Yb.memo)((function(bb) {
        let {
          status: Lb,
          kind: Qb,
          bindRef: Yb
        } = bb;
        const {
          t: Vb
        } = (0, FV.F)(), Hb = function(bb, Lb) {
          var Qb;
          if ("noFuel" === bb) {
            var Yb, Vb;
            const bb = null === (Yb = zL[Lb]) || void 0 === Yb || null === (Vb = Yb.fuels) || void 0 === Vb ? void 0 : Vb.find((bb => DL.includes(bb)));
            return null !== bb && void 0 !== bb ? bb : qw.noFuel
          }
          return void 0 !== (null === (Qb = zL[Lb]) || void 0 === Qb ? void 0 : Qb.cryoMade) ? "noOutlet" === bb ? "Fluid Pipe" : "noInput" === bb ? "Biomass" : qw[bb] : qw[bb]
        }(Lb, Qb);
        return (0, HH.jsxs)("div", {
          className: rV()("Baf2StallMarker", Lb),
          ref: Yb,
          hidden: !0,
          children: [Hb && (0, HH.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, HH.jsx)(XV.c, {
              itemName: Hb,
              amount: 0
            })
          }), (0, HH.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Lb ? "?" : "!"
          }), (0, HH.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Vb(`buildAFactory2Game:stallTag_${Lb}`)
          })]
        })
      })),
      yw = (0, Yb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const [Qb, Vb] = (0, Yb.useState)((() => Lb.get()));
        return (0, Yb.useEffect)((() => (Vb(Lb.get()), Lb.subscribe((() => {
          Vb(Lb.get())
        })))), [Lb]), (0, HH.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Qb.map((bb => (0, HH.jsx)(uw, {
            status: bb.status,
            kind: bb.kind,
            bindRef: Lb.bind(bb.key)
          }, bb.key)))
        })
      })),
      Ww = HQ.o + 150;
    class Dw {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(bb, Lb) {
        const Qb = Lb - bb;
        null === this.offset || Qb < this.offset ? this.offset = Qb : this.offset = Math.min(Qb, this.offset + .02 * (Lb - this.sampledAt)), this.sampledAt = Lb
      }
      toLocal(bb) {
        var Lb;
        return bb + (null !== (Lb = this.offset) && void 0 !== Lb ? Lb : 0) + Ww
      }
    }
    var Uw = Qb(42114);
    const Zw = 15 * Math.PI / 180,
      nw = Math.SQRT2,
      vw = [4, 2];

    function Rw(bb, Lb) {
      const Qb = [1 / 0, 1 / 0, 1 / 0],
        Yb = [-1 / 0, -1 / 0, -1 / 0];
      for (const fb of bb)
        for (let bb = 0; bb < 3; bb++) Qb[bb] = Math.min(Qb[bb], fb[bb]), Yb[bb] = Math.max(Yb[bb], fb[bb]);
      const Vb = (Qb[0] + Yb[0]) / 2,
        Hb = (Qb[1] + Yb[1]) / 2,
        Sb = (Qb[2] + Yb[2]) / 2;
      let rb = 0;
      for (const fb of bb) rb = Math.max(rb, Math.hypot(fb[0] - Vb, fb[1] - Hb, fb[2] - Sb));
      return {
        x: Vb,
        y: Hb,
        z: Sb,
        r: rb + Lb
      }
    }

    function dw(bb, Lb, Qb) {
      const Yb = Lb.x - bb.x,
        Vb = Lb.y - bb.y,
        Hb = Lb.z - bb.z,
        Sb = Math.sqrt(Yb * Yb + Vb * Vb + Hb * Hb);
      if (Sb <= Lb.r + 8) return 1;
      const rb = Lb.r / Sb,
        fb = Math.sqrt(1 - rb * rb),
        mb = fb < -bb.cosHalf,
        Ab = (Yb * bb.dx + Vb * bb.dy + Hb * bb.dz) / Sb;
      if (!mb && Ab < bb.cosHalf * fb - bb.sinHalf * rb) return 0;
      const Fb = Qb * nw * bb.frameMs * bb.pxPerBlock / (Sb - Lb.r);
      for (let wb = 0; wb < vw.length; wb++)
        if (Fb * vw[wb] <= 1) return vw[wb];
      return 1
    }

    function bX(bb, Lb) {
      return {
        name: bb,
        at: Lb,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const LX = [0, 0, 0];

    function QX(bb, Lb, Qb) {
      let [, Yb, Vb, Hb, Sb, rb] = Lb;
      const fb = HQ.h * (null !== Sb && void 0 !== Sb ? Sb : 1),
        mb = [];
      for (let Xb = 0; Xb < Yb.length; Xb += 3) mb.push([Yb[Xb] + .5, Yb[Xb + 1] + .65, Yb[Xb + 2] + .5]);
      const Ab = [];
      for (let Xb = 0; Xb < mb.length - 1; Xb++) {
        const [bb, Lb] = [mb[Xb], mb[Xb + 1]];
        Ab.push([(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2])
      }
      const Fb = mb.slice(1, -1),
        wb = new Uint8Array(Fb.length);
      for (const Xb of null !== rb && void 0 !== rb ? rb : []) wb[Xb >> 1] |= 1 & Xb ? 2 : 1;
      return {
        island: bb,
        length: Fb.length,
        loop: Hb,
        cellsPerMs: fb,
        edges: Ab,
        Yk: Fb,
        bounds: Rw([...Ab, ...Fb], .3),
        changed: !0,
        culled: !1,
        hide: wb,
        items: Vb.map((bb => {
          let [Lb, Yb] = bb;
          return bX(Lb, (0, HQ.I)(Lb, Yb, Qb, fb).at)
        }))
      }
    }

    function YX(bb, Lb) {
      const {
        items: Qb
      } = bb;
      if (0 === Qb.length) return;
      const Yb = bb.length / bb.cellsPerMs,
        Vb = Math.floor((Lb - Qb[0].at) / Yb) - 1;
      if (Vb > 0)
        for (const Hb of Qb) Hb.at += Vb * Yb
    }

    function VX(bb, Lb) {
      const Qb = Math.min(Math.floor(Lb), bb.length - 1),
        Yb = bb.hide[Qb];
      return 0 !== Yb && 0 !== (Yb & (Lb - Qb < .5 ? 1 : 2))
    }

    function HX(bb, Lb) {
      const Qb = Math.min(Math.floor(Lb), bb.length - 1),
        Yb = Lb - Qb,
        Vb = Yb < .5,
        Hb = Vb ? bb.edges[Qb] : bb.Yk[Qb],
        Sb = Vb ? bb.Yk[Qb] : bb.edges[Qb + 1],
        rb = Vb ? 2 * Yb : 2 * Yb - 1;
      LX[0] = Hb[0] + (Sb[0] - Hb[0]) * rb, LX[1] = Hb[1] + (Sb[1] - Hb[1]) * rb, LX[2] = Hb[2] + (Sb[2] - Hb[2]) * rb
    }
    const SX = Math.PI / 4;
    class rX {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Dw, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.xJ = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(bb) {
        const Lb = performance.now();
        this.clock.sample(bb.baf2BeltLinesAt, Lb), this.queue(bb.baf2BeltLinesAt, bb, 0, null, null, 0), this.applyDue(Lb)
      }
      onMoves(bb) {
        const Lb = performance.now(),
          Qb = bb.baf2BeltMovesAt;
        this.clock.sample(Qb, Lb);
        for (const [Yb, Vb, Hb, Sb] of bb.baf2BeltMoveList) null === Vb ? this.queue(Qb - Hb, null, Yb, null, null, null !== Sb && void 0 !== Sb ? Sb : 0) : this.queue(Qb - Hb, null, Yb, Vb, null !== Sb && void 0 !== Sb ? Sb : null, 0);
        this.applyDue(Lb)
      }
      start(bb) {
        this.pool = new Uw.b(bb, {
          scale: .3,
          yaw: SX
        }, 64), this.xJ(), window.addEventListener("resize", this.xJ)
      }
      onAfterRender(bb) {
        const {
          pool: Lb
        } = this;
        if (!Lb) return;
        const Qb = performance.now(),
          Yb = Qb - this.lastRenderAt;
        this.lastRenderAt = Qb, Yb < 100 && (this.frameMs += .1 * (Yb - this.frameMs));
        const Vb = Qb + this.frameMs;
        this.applyDue(Vb);
        const Hb = bb.cameraPosition,
          Sb = Lb.follow(Hb);
        this.setView(bb, Hb);
        const rb = this.frame++;
        for (let fb = 0; fb < this.shown.length; fb++) {
          const bb = this.shown[fb],
            Qb = dw(this.view, bb.bounds, bb.cellsPerMs),
            Yb = bb.culled && 0 !== Qb;
          if (bb.culled = 0 === Qb, !Sb && !bb.changed && !Yb && (0 === Qb || (rb + fb) % Qb !== 0)) continue;
          bb.changed = !1, bb.loop && (YX(bb, Vb), (0, HQ.C)(bb.items, bb.length, Vb, bb.cellsPerMs));
          let Hb = bb.length;
          for (let rb = 0; rb < bb.items.length; rb++) {
            const Qb = bb.items[rb],
              Yb = (0, HQ.L)(Qb.at, Hb, Vb, bb.cellsPerMs);
            if (Hb = Yb - HQ.u, VX(bb, Yb)) {
              null === Qb.kind || Qb.hidden || (Qb.kind.hide(Qb.slot), Qb.hidden = !0);
              continue
            }
            let fb = Qb.kind;
            if (null === fb) {
              if (fb = Lb.kindOf(Qb.name), null === fb) continue;
              Qb.kind = fb, Qb.slot = fb.take(), Qb.hidden = !0, Qb.drawn = NaN
            } else if (Yb === Qb.drawn && !Qb.hidden && !Sb) continue;
            HX(bb, Yb), fb.write(Qb.slot, LX[0], LX[1], LX[2]), Qb.hidden = !1, Qb.drawn = Yb
          }
        }
        Lb.commit()
      }
      dispose() {
        var bb;
        window.removeEventListener("resize", this.xJ), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (bb = this.pool) || void 0 === bb || bb.dispose(), this.pool = null
      }
      setView(bb, Lb) {
        const {
          cameraDir: Qb,
          lastDir: Yb
        } = this, Vb = bb.cameraDirection;
        for (let Ab = 0; Ab < 3; Ab++) Yb[Ab] = Qb[Ab], Qb[Ab] = Vb[Ab];
        const Hb = Qb[0] * Yb[0] + Qb[1] * Yb[1] + Qb[2] * Yb[2],
          Sb = Number.isNaN(Hb) ? 0 : Math.acos(Math.min(1, Math.max(-1, Hb))),
          {
            width: rb,
            height: fb
          } = this,
          mb = bb.tanHalfFovX;
        ! function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
          let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          bb.x = Lb[0], bb.y = Lb[1], bb.z = Lb[2], bb.dx = Qb[0], bb.dy = Qb[1], bb.dz = Qb[2];
          const fb = Math.min(Math.PI, Math.atan(Math.sqrt(Yb * Yb + Vb * Vb)) + Zw + rb);
          bb.cosHalf = Math.cos(fb), bb.sinHalf = Math.sin(fb), bb.pxPerBlock = Hb / (2 * Vb), bb.frameMs = Sb
        }(this.view, Lb, Qb, mb, mb * fb / rb, fb * window.devicePixelRatio, this.frameMs, Sb)
      }
      queue(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Math.max(this.clock.toLocal(bb), this.lastPendingAt);
        this.lastPendingAt = Sb, this.pending.push({
          at: Sb,
          lines: Lb,
          line: Qb,
          name: Yb,
          pos: Vb,
          idx: Hb
        })
      }
      applyDue(bb) {
        const {
          pending: Lb
        } = this;
        for (; this.pendingHead < Lb.length && Lb[this.pendingHead].at <= bb;) {
          const bb = Lb[this.pendingHead++];
          if (bb.lines) this.applyLines(bb.lines, bb.at), bb.lines = null;
          else {
            const Lb = this.lines.get(bb.line);
            Lb && this.applyMove(Lb, bb, bb.at)
          }
        }
        this.pendingHead === Lb.length ? (Lb.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Lb.length && (Lb.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(bb, Lb) {
        this.clearIsland(bb.baf2BeltIsland);
        for (const Qb of bb.baf2BeltLineList) this.lines.set(Qb[0], QX(bb.baf2BeltIsland, Qb, Lb));
        this.shown = [...this.lines.values()]
      }
      applyMove(bb, Lb, Qb) {
        let {
          name: Yb,
          pos: Vb,
          idx: Hb
        } = Lb;
        bb.changed = !0, bb.loop && (YX(bb, Qb), (0, HQ.C)(bb.items, bb.length, Qb, bb.cellsPerMs)), null !== Yb && null !== Vb ? (0, HQ.E)(bb.items, bb.length, bX(Yb, Qb), Vb, Qb, bb.cellsPerMs) : null !== Yb ? bb.items.push(bX(Yb, Qb)) : bb.items.length > Hb && this.release((0, HQ.M)(bb.items, bb.length, Qb, bb.cellsPerMs, Hb))
      }
      clearIsland(bb) {
        for (const [Lb, Qb] of this.lines)
          if (Qb.island === bb) {
            for (const bb of Qb.items) this.release(bb);
            this.lines.delete(Lb)
          }
      }
      release(bb) {
        null !== bb.kind && (bb.kind.release(bb.slot), bb.kind = null, bb.slot = -1, bb.hidden = !0, bb.drawn = NaN)
      }
    }
    var fX = Qb(40172),
      mX = Qb(42131);

    function AX(bb) {
      let {
        depth: Lb,
        store: Qb,
        t: Vb
      } = bb;
      const Hb = function(bb) {
        const [Lb, Qb] = (0, Yb.useState)(bb.lastPlayerY());
        return (0, pm.d)(sV, Qb), (0, Yb.useEffect)((() => {
          Qb(bb.lastPlayerY())
        }), [bb]), Lb
      }(Qb);
      if (null === Hb) return null;
      const [Sb, rb] = Lb, fb = Hb > Sb ? Sb : null !== rb && Hb < rb ? rb : null, mb = {
        y: QH(Hb),
        target: null === fb ? "" : QH(fb)
      };
      return (0, HH.jsx)("span", {
        className: rV()("Baf2QuestDepth", {
          Reached: null === fb
        }),
        children: Vb(`${Im}${null===fb?"questDepthReached":"questDepth"}`, mb)
      })
    }

    function FX(bb) {
      let {
        also: Lb,
        view: Qb,
        t: Yb
      } = bb;
      return (0, HH.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, HH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, HH.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, HH.jsx)("strong", {
            children: Yb(`${Im}questAlsoDownHere`)
          }), (0, HH.jsx)("span", {
            className: "Baf2QuestChips",
            children: Lb.map((bb => {
              let [Lb, Vb, Hb, Sb] = bb;
              return (0, HH.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Yb(`${Im}questAlsoItem`, {
                  item: Om(Yb, Qb.itemNames[Lb], Lb),
                  have: String(Vb),
                  need: String(Hb)
                }),
                children: [(0, HH.jsx)(tm, {
                  item: Lb
                }), (0, HH.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Vb}/${Hb}`
                }), null !== Sb && (0, HH.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Yb(`${Im}questAlsoDepth`, {
                    y: QH(Sb)
                  })
                })]
              }, Lb)
            }))
          })]
        })]
      })
    }
    var wX = Qb(5472);

    function XX(bb) {
      let {
        expanded: Lb,
        inventoryOpen: Qb,
        children: Vb
      } = bb;
      const Hb = (0, Yb.useRef)(null);
      return (0, Yb.useEffect)((() => {
        const bb = Hb.current,
          Lb = null === bb || void 0 === bb ? void 0 : bb.closest(".RightElements"),
          Yb = null === bb || void 0 === bb ? void 0 : bb.firstElementChild;
        if (!bb || !Lb || !Yb) return;
        return (0, mX.e)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Lb, Yb], (() => {
          const Vb = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === Vb.length) return;
          const Hb = Math.max(...Vb.map((bb => bb.getBoundingClientRect().bottom))),
            Sb = Lb.getBoundingClientRect(),
            rb = Qb ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (rb) {
            const Lb = parseFloat(getComputedStyle(Yb).marginLeft) + parseFloat(getComputedStyle(Yb).marginRight),
              Qb = Sb.right - rb.getBoundingClientRect().right - 8 - Lb;
            bb.style.setProperty("--baf2-quest-room", `${Qb}px`), bb.classList.toggle("NoRoom", Qb < 150)
          } else bb.style.removeProperty("--baf2-quest-room"), bb.classList.remove("NoRoom");
          const fb = Hb - Sb.top + 8,
            mb = function(bb, Lb, Qb) {
              const Yb = Lb.getBoundingClientRect(),
                Vb = bb.getBoundingClientRect(),
                Hb = (0, wX.j)(Vb.left, Vb.right, Yb.top + Qb);
              if (null !== Hb && Hb < Yb.bottom) return Hb - Yb.top;
              return Yb.height - (parseFloat(getComputedStyle(Lb).paddingBottom) || 0)
            }(bb, Lb, fb) - 8,
            Ab = window.innerHeight / 2 - Sb.top,
            {
              top: Fb,
              maxHeight: wb
            } = function(bb, Lb, Qb, Yb, Vb) {
              const Hb = Math.min(Qb, Math.max(0, Lb - bb)),
                Sb = Vb ? bb : Math.max(bb, Math.min(Yb - Hb / 2, Lb - Hb));
              return {
                top: Sb,
                maxHeight: Math.max(0, Lb - Sb)
              }
            }(fb, mb, function(bb) {
              const Lb = bb.firstElementChild,
                Qb = Lb ? Lb.scrollHeight - Lb.clientHeight : 0;
              return bb.getBoundingClientRect().height + Math.max(0, Qb)
            }(Yb), Ab, (0, VH.c)());
          bb.style.top = `${Fb}px`, bb.style.maxHeight = `${wb}px`
        }))
      }), [Qb]), (0, HH.jsx)("div", {
        ref: Hb,
        className: rV()("Baf2QuestHud", {
          Expanded: Lb
        }),
        children: Vb
      })
    }

    function GX(bb) {
      let {
        amount: Lb,
        t: Qb
      } = bb;
      return (0, HH.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, HH.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, HH.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Qb(`${Im}questStepsDone`, {
            amount: String(Lb)
          })
        })]
      })
    }

    function TX(bb) {
      let {
        pulse: Lb
      } = bb;
      return 0 === Lb ? null : (0, HH.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Lb)
    }

    function kX(bb) {
      var Lb;
      let {
        store: Qb
      } = bb;
      const Vb = (0, pm.h)(NV, Qb.get()),
        [Hb, Sb] = (0, Yb.useState)(!1),
        {
          t: rb
        } = (0, FV.F)(),
        fb = (0, VH.d)(),
        {
          openInGameMenuName: mb,
          openEverythingMenuName: Ab
        } = (0, VV.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Fb = "inventory" === mb && null === Ab,
        wb = null !== mb && !Fb || null !== Ab;
      if (! function(bb) {
          return null !== bb.name || null !== bb.side
        }(Vb) || wb || "off" === Vb.tutorial) return null;
      const Xb = eV(Vb.rows),
        Gb = Xb.filter((bb => bb.done)).length,
        Tb = function(bb, Lb) {
          const Qb = MV(bb);
          let Yb = 0;
          return bb.filter(((bb, Vb) => !!bb.justFinished || !(bb.done || Vb < Qb || Yb > Lb) && (Yb++, !0)))
        }(Vb.rows, fb ? 0 : 2),
        kb = fb ? Tb : function(bb, Lb) {
          const Qb = Lb.filter((bb => !bb.justFinished));
          if (Qb.length < 2) return [...Lb];
          const Yb = bb.indexOf(Qb[0]),
            Vb = bb.indexOf(Qb[Qb.length - 1]),
            Hb = new Set(eV(bb));
          return bb.filter(((bb, Qb) => Lb.includes(bb) || bb.done && Hb.has(bb) && Qb > Yb && Qb < Vb))
        }(Vb.rows, Tb),
        ib = Hb ? Vb.rows : kb,
        ab = Hb || fb ? [] : function(bb, Lb) {
          const Qb = new Array(Lb.length + 1).fill(0),
            Yb = new Set(eV(bb));
          let Vb = 0;
          for (const Hb of bb) Vb < Lb.length && Hb === Lb[Vb] ? Vb++ : Hb.done && Yb.has(Hb) && Qb[Vb]++;
          return Qb
        }(Vb.rows, kb),
        lb = Hb || kb.length < Vb.rows.length || null !== Vb.reward,
        Nb = JV(Vb),
        sb = Nb ? rb(`${Im}questLineComplete`) : Vb.tier ? um(rb, Vb.tier) : rb(`${Im}currentQuest`),
        xb = function(bb) {
          var Lb, Qb;
          if (JV(bb)) return null;
          const Yb = null === (Lb = bb.chapters) || void 0 === Lb ? void 0 : Lb.find((Lb => {
            let [Qb] = Lb;
            return Qb === bb.tier
          }));
          if (!Yb) return null;
          const Vb = Yb[1].filter((bb => !bb[4]));
          if (0 === Vb.length) return null;
          const Hb = null === (Qb = bb.name) || void 0 === Qb ? void 0 : Qb[0],
            Sb = bb => Vb.findIndex((Lb => Lb[0] === Hb && (!bb || !Lb[3]))),
            rb = Sb(!0),
            fb = rb >= 0 ? rb : Sb(!1);
          if (fb >= 0) return [fb + 1, Vb.length];
          const mb = Vb.filter((bb => bb[3])).length;
          return [Math.min(mb + 1, Vb.length), Vb.length]
        }(Vb);
      return (0, HH.jsx)(fX.e, {
        placement: "topRight",
        children: (0, HH.jsx)(XX, {
          expanded: Hb,
          inventoryOpen: Fb,
          children: (0, HH.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Em,
            children: [null !== Vb.name && (0, HH.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, HH.jsx)(TX, {
                pulse: Vb.pulse
              }), (0, HH.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, HH.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [sb, xb && (0, HH.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": rb(`${Im}questPlaceLabel`, {
                      n: String(xb[0]),
                      total: String(xb[1])
                    }),
                    children: rb(`${Im}questPlace`, {
                      n: String(xb[0]),
                      total: String(xb[1])
                    })
                  }), Vb.tier && Vb.core && !Nb && (0, HH.jsx)(cm, {
                    core: Vb.core,
                    t: rb
                  })]
                })
              }), (0, HH.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: rb(`${Im}${Vb.name[0]}`, Bm(Vb.name[1]))
              }), (Xb.length > 1 || lb) && (0, HH.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Xb.length > 1 && (0, HH.jsx)(ym, {
                  rows: Xb,
                  t: rb
                }), lb && (0, HH.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Hb,
                  onClick: () => {
                    Sb(!Hb)
                  },
                  children: [(0, HH.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: rb(`${Im}questStepsToggle`, {
                      done: String(Gb),
                      total: String(Xb.length)
                    })
                  }), (0, HH.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Hb ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, HH.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [ib.map(((bb, Lb) => {
                  var Hb;
                  const Sb = bb.current && Vb.depth;
                  return (0, HH.jsxs)(Yb.Fragment, {
                    children: [(null !== (Hb = ab[Lb]) && void 0 !== Hb ? Hb : 0) > 0 && (0, HH.jsx)(GX, {
                      amount: ab[Lb],
                      t: rb
                    }), (0, HH.jsx)(Wm, {
                      row: bb,
                      view: Vb,
                      t: rb,
                      extra: Sb && (0, HH.jsx)(AX, {
                        depth: Sb,
                        store: Qb,
                        t: rb
                      })
                    })]
                  }, bb.id)
                })), (null !== (Lb = ab[ib.length]) && void 0 !== Lb ? Lb : 0) > 0 && (0, HH.jsx)(GX, {
                  amount: ab[ib.length],
                  t: rb
                }), Vb.also.length > 0 && (0, HH.jsx)(FX, {
                  also: Vb.also,
                  view: Vb,
                  t: rb
                })]
              }), Hb && Vb.reward && (0, HH.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [rb(`${Im}questReward`), (0, HH.jsx)(tm, {
                  item: Vb.reward
                }), Om(rb, Vb.itemNames[Vb.reward], Vb.reward)]
              })]
            }), Vb.side && (0, HH.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [PV(Vb, Date.now()) && (0, HH.jsx)(TX, {
                pulse: Vb.sideCameUpAt
              }), (0, HH.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: rb(`${Im}questSide`)
              }), (0, HH.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: rb(`${Im}${Vb.side.name[0]}`, Bm(Vb.side.name[1]))
              }), (0, HH.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, HH.jsx)(Wm, {
                  row: Vb.side.row,
                  view: Vb,
                  t: rb
                })
              })]
            })]
          })
        })
      })
    }
    const iX = "baf2ToastView";
    class aX {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = bb, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: bb,
          holdMs: Lb
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const bb = this.dropCovered();
          bb && this.show(bb.message, bb.holdMs)
        }), 250));
        const Qb = this.dropCovered();
        null !== Qb && (Qb.holdMs > 0 || "baf2ToastCelebrate" === Qb.message.baf2ToastStyle) && "baf2ToastCelebrate" !== bb.baf2ToastStyle && this.show(Qb.message, Qb.holdMs);
        const Yb = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== bb.baf2ToastStyle && Yb > 0) return this.pending = {
          message: bb,
          holdMs: Lb
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const bb = this.pending;
          this.pending = null, bb && this.present(bb.message, bb.holdMs)
        }), Yb));
        this.present(bb, Lb)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(bb, Lb) {
        this.clearTimers(), this.pending = null;
        const Qb = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: bb.baf2ToastText,
          style: bb.baf2ToastStyle,
          swapped: Qb,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === bb.baf2ToastStyle ? 1500 : Lb), this.YF();
        const Yb = Math.min(8e3, Math.max(1e3, bb.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Yb)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.YF(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.YF()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const bb = this.covering;
        return this.covering = null, bb
      }
      YF() {
        iV.i.YF(iX, this.view, !0)
      }
    }
    var lX = Qb(90);
    const NX = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function sX(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = (0, pm.h)(iX, Lb.get()),
        {
          openInGameMenuName: Yb,
          openEverythingMenuName: Vb
        } = (0, VV.m)(["openInGameMenuName", "openEverythingMenuName"]),
        Hb = Qb && (0, HH.jsxs)("div", {
          className: rV()("Baf2Toast", NX[Qb.style], {
            Swapped: Qb.swapped,
            Leaving: Qb.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Qb.style && (0, HH.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, HH.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, HH.jsx)(GV.d, {
              text: Qb.text
            })
          })]
        }, Qb.id);
      return null !== Yb && null === Vb ? (0, lX.createPortal)((0, HH.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Hb
      }), document.body) : (0, HH.jsx)(fX.e, {
        children: Hb
      })
    }
    const xX = "baf2AreaView";
    class zX {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.zA = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.zA = null
      }
      arrive(bb, Lb) {
        Lb && function(bb) {
          return "home" === bb.baf2AreaPlace && void 0 !== bb.baf2AreaNameText
        }(bb) ? this.zA = bb : this.show(bb)
      }
      release() {
        const bb = this.zA;
        null !== bb && this.show(bb)
      }
      show(bb) {
        this.clearTimer(), this.zA = null;
        const Lb = void 0 === bb.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: bb,
          ms: Lb
        }, this.YF(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.YF()
        }), Lb)
      }
      dispose() {
        this.clearTimer(), this.zA = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      YF() {
        iV.i.YF(xX, this.view, !0)
      }
    }

    function PX(bb) {
      var Lb;
      let {
        store: Qb
      } = bb;
      const {
        t: Yb
      } = (0, FV.F)(), Vb = (0, pm.h)(xX, Qb.get());
      if (!Vb) return null;
      const {
        area: Hb
      } = Vb, Sb = Hb.baf2AreaResetMinutes;
      return (0, HH.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Hb.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Vb.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, HH.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Hb.baf2AreaHeading && (0, HH.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Yb(Hb.baf2AreaHeading)
        }), (0, HH.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Lb = Hb.baf2AreaNameText) && void 0 !== Lb ? Lb : Yb(Hb.baf2AreaName)
        }), Hb.baf2AreaNote && (0, HH.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Yb(Hb.baf2AreaNote)
        }), void 0 !== Sb && (0, HH.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Yb("buildAFactory2Game:areaWildsReset", {
            time: YH(Yb, 60 * Sb)
          })
        })]
      }, Vb.id)
    }
    const gX = "baf2GearGauge";
    class JX {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      ck(bb) {
        var Lb;
        if (this.clearLinger(), null === bb.gearPowerKind) return void this.set(null);
        const Qb = "jetpack" === bb.gearPowerKind && (Yb = bb.gearChargeState, Vb = bb.gearCharge, "flying" === Yb || "charging" === Yb || "outOfCharge" === Yb || "ceiling" === Yb || "offPlot" === Yb || "noPower" === Yb && Vb <= 0);
        var Yb, Vb;
        const Hb = !0 === (null === (Lb = this.view) || void 0 === Lb ? void 0 : Lb.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Sb = Qb || "jetpack" === bb.gearPowerKind && Hb;
        this.set({
          gauge: bb,
          jetShown: Sb
        }), Sb && !Qb && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(bb) {
        this.view = bb, iV.i.YF(gX, bb, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const eX = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function KX(bb) {
      let {
        store: Lb
      } = bb;
      const Qb = (0, pm.h)(gX, Lb.get());
      return Qb ? "jetpack" === Qb.gauge.gearPowerKind ? (0, HH.jsx)(pX, {
        view: Qb
      }) : (0, HH.jsx)(MX, {
        gauge: Qb.gauge
      }) : null
    }

    function pX(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), {
        gauge: Yb
      } = Lb, Vb = Yb.gearChargeMax > 0 ? Math.max(0, Math.min(1, Yb.gearCharge / Yb.gearChargeMax)) : 0, Hb = eX[Yb.gearChargeState], Sb = Hb ? Qb(Hb) : null;
      return (0, HH.jsxs)("div", {
        className: rV()("Baf2JetArc", {
          Shown: Lb.jetShown,
          Low: Vb < .2,
          Warm: Vb >= .2 && Vb < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Vb)
        },
        "aria-hidden": !Lb.jetShown,
        children: [(0, HH.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, HH.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: oX,
            pathLength: 100
          }), (0, HH.jsx)("path", {
            className: "Baf2JetArcFill",
            d: oX,
            pathLength: 100
          })]
        }), (0, HH.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Vb), "%"]
        }), Sb && (0, HH.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Sb
        })]
      })
    }

    function MX(bb) {
      let {
        gauge: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), Yb = function(bb, Lb) {
        switch (Lb.gearPowerKind) {
          case "skyPack":
            return bb("buildAFactory2Game:gearSkyPack", {
              charge: Lb.gearCharge,
              max: Lb.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return bb("buildAFactory2Game:gearIslandDraw", {
              power: VL(Lb.gearIslandPower),
              cost: VL(Lb.gearCostPerUse)
            });
          case "barrier":
            return bb("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Lb.gearCharge),
              max: Lb.gearChargeMax,
              power: VL(Lb.gearIslandPower)
            });
          default:
            return null
        }
      }(Qb, Lb);
      return null === Yb ? null : (0, HH.jsx)(fX.e, {
        children: (0, HH.jsx)("div", {
          className: rV()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Lb.gearChargeState || "outOfCharge" === Lb.gearChargeState
          }),
          role: "status",
          children: Yb
        })
      })
    }
    const oX = (() => {
      const bb = bb => {
        const Lb = bb * Math.PI / 180;
        return `${(40*Math.cos(Lb)).toFixed(2)} ${(40*Math.sin(Lb)).toFixed(2)}`
      };
      return `M ${bb(160)} A 40 40 0 1 1 ${bb(380)}`
    })();
    class jX {
      constructor(bb) {
        this.onElement = bb, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      ck(bb) {
        let Lb = bb.baf2LabelsReset || bb.baf2LabelsIsland !== this.island;
        Lb && (this.labels.clear(), this.island = bb.baf2LabelsIsland);
        for (const [Qb, Yb, Vb, Hb, Sb] of bb.baf2LabelsList) {
          const bb = `${Qb},${Yb},${Vb}`,
            rb = this.labels.get(bb);
          null === Hb ? Lb = this.labels.delete(bb) || Lb : rb && rb.item === Hb && (rb.count === Sb || rb.count >= 0 && Sb >= 0) ? rb.count !== Sb && (rb.count = Sb, this.writeCount(bb, Sb)) : (this.labels.set(bb, {
            key: bb,
            pos: [Qb, Yb, Vb],
            item: Hb,
            count: Sb
          }), this.writeCount(bb, Sb), Lb = !0)
        }
        if (this.changes++, Lb) {
          this.snapshot = [...this.labels.values()];
          for (const bb of this.listeners) bb()
        }
      }
      bindCount(bb) {
        const Lb = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${bb}`;
        let Qb = this.countRefs.get(Lb);
        return Qb || (Qb = Qb => {
          var Yb, Vb;
          Qb ? (this.countElements.set(Lb, Qb), this.writeCount(bb, null !== (Yb = null === (Vb = this.labels.get(bb)) || void 0 === Vb ? void 0 : Vb.count) && void 0 !== Yb ? Yb : -1)) : (this.countElements.delete(Lb), this.countRefs.delete(Lb))
        }, this.countRefs.set(Lb, Qb)), Qb
      }
      setCountWords(bb) {
        this.countWords = bb;
        for (const [Lb, Qb] of this.labels) this.writePart(`words|${Lb}`, bb(Qb.count), Qb.count)
      }
      writeCount(bb, Lb) {
        this.writePart(`bare|${bb}`, LH(Lb), Lb), this.countElements.has(`words|${bb}`) && this.writePart(`words|${bb}`, this.countWords(Lb), Lb)
      }
      writePart(bb, Lb, Qb) {
        const Yb = this.countElements.get(bb);
        if (!Yb || Qb < 0) return;
        const Vb = Yb.firstChild;
        Vb && 3 === Vb.nodeType && !Vb.nextSibling ? Vb.nodeValue !== Lb && (Vb.nodeValue = Lb) : Yb.textContent !== Lb && (Yb.textContent = Lb)
      }
      list() {
        return this.snapshot
      }
      at(bb) {
        return this.labels.get(`${bb[0]},${bb[1]},${bb[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      bind(bb) {
        let Lb = this.refs.get(bb);
        return Lb || (Lb = Lb => {
          const Qb = this.elements.get(bb);
          var Yb, Vb;
          Qb && (null === (Yb = this.onElement) || void 0 === Yb || Yb.call(this, Qb, !1));
          Lb ? (this.elements.set(bb, Lb), null === (Vb = this.onElement) || void 0 === Vb || Vb.call(this, Lb, !0)) : (this.elements.delete(bb), this.refs.delete(bb))
        }, this.refs.set(bb, Lb)), Lb
      }
      onAfterRender(bb, Lb, Qb, Yb) {
        for (const Vb of this.snapshot) {
          const Hb = this.elements.get(Vb.key);
          if (!Hb) continue;
          if (Yb(Vb.key)) {
            (0, jw.h)(Hb, !0);
            continue
          }
          const Sb = (0, tw.b)(Hb, bb, Lb, Vb.pos, 1.1, 24);
          Sb && Qb.add(Sb, Hb, 0, !1)
        }
      }
    }
    const IX = (0, Yb.memo)((function(bb) {
        let {
          item: Lb
        } = bb;
        return (0, HH.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, HH.jsx)(XV.c, {
            itemName: Lb,
            amount: 0
          })
        })
      })),
      EX = (0, Yb.memo)((function(bb) {
        let {
          label: Lb,
          bindRef: Qb,
          countRef: Yb,
          wordsRef: Vb
        } = bb;
        return (0, HH.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Qb,
          hidden: !0,
          children: [(0, HH.jsx)(IX, {
            item: Lb.item
          }), Lb.count >= 0 && (0, HH.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, HH.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Vb
            }), (0, HH.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Yb
            })]
          })]
        })
      })),
      OX = (0, Yb.memo)((function(bb) {
        let {
          store: Lb
        } = bb;
        const {
          t: Qb
        } = (0, FV.F)(), [Vb, Hb] = (0, Yb.useState)((() => Lb.list()));
        return (0, Yb.useEffect)((() => (Hb(Lb.list()), Lb.subscribe((() => {
          Hb(Lb.list())
        })))), [Lb]), (0, Yb.useEffect)((() => {
          Lb.setCountWords((bb => Qb("buildAFactory2Game:labelSiloCount", {
            count: LH(bb)
          })))
        }), [Lb, Qb]), (0, HH.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Vb.map((bb => -2 === bb.count ? null : (0, HH.jsx)(EX, {
            label: bb,
            bindRef: Lb.bind(bb.key),
            countRef: Lb.bindCount(bb.key),
            wordsRef: Lb.bindCount(bb.key, "words")
          }, bb.key)))
        })
      })),
      BX = {
        read: () => !0,
        write: () => {}
      };

    function hX(bb) {
      return `${bb[0]},${bb[1]},${bb[2]}`
    }

    function tX(bb) {
      let [Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb] = bb;
      const Xb = void 0 === Fb || void 0 === wb ? function(bb) {
        return [Math.floor((bb - 1) / 2), 0]
      }(Hb) : [Fb, wb];
      return {
        kind: 0 === fb ? "reactor" : "battery",
        box: oQ([Lb, Qb, Yb], Vb, Hb, Sb, rb, Xb),
        formed: 1 === mb,
        level: Ab
      }
    }
    class CX {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : BX;
        this.guideSetting = bb, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = bb.read()
      }
      ck(bb) {
        var Lb;
        const Qb = new Map;
        for (const Yb of bb.baf2RxPlanList) {
          const bb = tX(Yb);
          Qb.set(hX(bb.box.ctrl), bb)
        }
        this.plans = Qb, this.layouts = new Map((null !== (Lb = bb.baf2RxLayouts) && void 0 !== Lb ? Lb : []).map((bb => {
          let [Lb, Qb, Yb, Vb] = bb;
          return [hX([Lb, Qb, Yb]), Vb]
        }))), this.predicted.clear(), bb.baf2RxFormedAt && (this.formed = {
          ctrl: bb.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Yb of [...this.startersOff]) {
          const bb = Qb.get(Yb);
          bb && !bb.formed || this.startersOff.delete(Yb)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((bb => this.planByKey(bb)))
      }
      planAt(bb) {
        return this.planByKey(hX(bb))
      }
      predictSize(bb, Lb) {
        this.predicted.set(hX(bb), Lb), this.changed()
      }
      unpredict(bb) {
        this.predicted.delete(hX(bb)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(bb) {
        var Lb;
        const Qb = hX(bb);
        return this.predicted.has(Qb) ? null : null !== (Lb = this.layouts.get(Qb)) && void 0 !== Lb ? Lb : null
      }
      showsStarter(bb) {
        return !this.startersOff.has(hX(bb))
      }
      setStarter(bb, Lb) {
        const Qb = hX(bb);
        Lb ? this.startersOff.delete(Qb) : this.startersOff.add(Qb), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(bb) {
        this.guide = bb, this.guideSetting.write(bb), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(bb) {
        const Lb = this.plans.get(bb);
        if (!Lb) return null;
        const Qb = this.predicted.get(bb);
        return Qb ? {
          ...Lb,
          box: IQ(Lb.box, Lb.kind, Qb[0], Qb[1], Qb[2])
        } : Lb
      }
      changed() {
        this.version++;
        for (const bb of this.listeners) bb()
      }
    }
    var qX = Qb(901),
      uX = Qb(42140);

    function cX(bb, Lb) {
      const Qb = bb.w - 2,
        Yb = bb.d - 2;
      return 1 === function(bb, Lb, Qb, Yb) {
        const [Vb, Hb, Sb] = bb;
        if (Number(Vb <= 2) + Number(Hb <= 2) + Number(Sb <= 2) >= 2) return function(bb, Lb, Qb) {
          return (bb + Lb + Qb) % 2 === 0 ? 1 : 3
        }(Lb, Qb, Yb);
        const [rb, fb] = Vb >= Hb && Vb >= Sb ? [Qb, Yb] : Hb >= Sb ? [Lb, Yb] : [Lb, Qb];
        return rb % 2 === 0 && fb % 2 === 0 ? 1 : 3
      }([Qb, bb.h - 2, Yb], Lb % Qb, Math.floor(Lb / (Qb * Yb)), Math.floor(Lb / Qb) % Yb) ? "rod" : "channel"
    }

    function yX(bb, Lb, Qb) {
      if ("reactor" !== bb.kind || bb.formed || !Lb) return !1;
      const Yb = BQ(bb.box);
      for (let Vb = 0; Vb < Yb; Vb++) {
        const bb = Qb(Vb);
        if (null !== bb && lQ(bb)) return !1
      }
      return !0
    }

    function WX(bb, Lb, Qb, Yb, Vb) {
      var Hb;
      let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const rb = cQ(bb.box, Lb),
        fb = UQ(bb.kind, rb, Qb);
      if ("wrong" === fb || "blocked" === fb) return "wrong";
      if (!Vb) return null;
      if ("inside" === rb && "reactor" === bb.kind && "Air" === NQ(Qb)) {
        if (null !== Sb) {
          var mb;
          const Qb = KF[pF(Sb, yQ(bb.box, Lb))];
          return Qb && null !== (mb = bf(Qb)) && void 0 !== mb ? mb : null
        }
        if (Yb) return cX(bb.box, yQ(bb.box, Lb))
      }
      if ("missing" !== fb) return null;
      const Ab = ZQ(bb.kind, rb);
      return null === Ab ? null : null !== (Hb = bf(Ab)) && void 0 !== Hb ? Hb : null
    }
    const DX = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function UX(bb, Lb, Qb) {
      const Yb = Qb => {
        const Yb = Lb(qQ(bb.box, Qb));
        return null !== Yb && function(bb, Lb) {
          return "reactor" !== bb.kind || Lb !== tQ(bb.box) && "inside" !== cQ(bb.box, Lb)
        }(bb, Qb) && "ok" !== UQ(bb.kind, cQ(bb.box, Qb), Yb)
      };
      if (Qb) {
        const Hb = uQ(bb.box, [Math.floor(Qb[0]), Math.floor(Qb[1]), Math.floor(Qb[2])]);
        if (Hb >= 0 && (Yb(Hb) || (Vb = Hb, "reactor" === bb.kind && "inside" === cQ(bb.box, Vb) && "Air" === Lb(qQ(bb.box, Vb))))) return Hb
      }
      var Vb;
      const Hb = BQ(bb.box);
      for (let Sb = 0; Sb < Hb; Sb++)
        if (Yb(Sb)) return Sb;
      return -1
    }

    function ZX(bb, Lb) {
      return Math.floor(Lb / (bb.w * bb.d))
    }

    function nX(bb, Lb, Qb) {
      return Qb >= 0 && ZX(bb, Lb) > ZX(bb, Qb)
    }

    function vX(bb, Lb) {
      return Lb >= 0 && bb.h >= 3 && ZX(bb, Lb) === bb.h - 1
    }

    function RX(bb) {
      const Lb = NQ(bb);
      return Lb === fQ || "Collider" === Lb || "Laser" === Lb || Lb.startsWith("_Collider ")
    }

    function dX(bb, Lb, Qb, Yb) {
      if (Yb(bb)) return null;
      if (!DX.every((Lb => {
          let [Yb, Vb, Hb] = Lb;
          const Sb = Qb([bb[0] + Yb, bb[1] + Vb, bb[2] + Hb]);
          return null !== Sb && !eQ("reactor", Sb) && "reactor" !== sQ(Sb)
        }))) return null;
      const Vb = KQ("reactor").min,
        Hb = oQ([bb[0], bb[1], bb[2]], function(bb, Lb) {
          const Qb = Lb[0] - (bb[0] + .5),
            Yb = Lb[2] - (bb[2] + .5);
          return Math.abs(Qb) >= Math.abs(Yb) ? Qb >= 0 ? 2 : 4 : Yb >= 0 ? 1 : 3
        }(bb, Lb), Vb, Vb, Vb, jQ("reactor", Vb)),
        Sb = tQ(Hb);
      let rb = !0;
      for (let fb = 0; fb < BQ(Hb) && rb; fb++) {
        if (fb === Sb) continue;
        const bb = qQ(Hb, fb),
          Lb = Qb(bb);
        rb = !Yb(bb) && (null === Lb || !RX(Lb))
      }
      return {
        box: Hb,
        fits: rb
      }
    }
    const bG = dr,
      LG = "baf2Goal",
      QG = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      YG = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      VG = .4;

    function HG(bb, Lb) {
      let [Qb, Yb, Vb] = bb;
      const Hb = (0, uX.r)([Qb - .02, Yb - .02, Vb - .02], [Qb + 1.02, Yb + 1.02, Vb + 1.02], .07);
      return Lb && (Hb.push([
        [Qb + .5, Yb + 1 + .7, Vb + .5],
        [.08, 1.4, .08]
      ]), Hb.push([
        [Qb + .5, Yb + 1 + 1.4 + .2, Vb + .5],
        [VG, VG, VG]
      ])), Hb
    }

    function SG(bb, Lb) {
      let [Qb, Yb, Vb] = Lb;
      return bb.isBlockInLoadedChunk(Qb, Yb, Vb) ? bb.blockIdToBlockName(bb.getBlockId(Qb, Yb, Vb)) : null
    }
    let rG = null;
    const fG = new Set;
    let mG = null;

    function AG(bb) {
      rG = bb;
      for (const Lb of fG) Lb(bb)
    }
    class FG {
      constructor(bb) {
        var Lb;
        this.plans = bb, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Lb = bb => {
          var Lb, Qb;
          this.setGoal(null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.goal) && void 0 !== Lb ? Lb : null, null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.startsBattery) && void 0 !== Qb && Qb)
        }, mG ??= [iV.i.subscribe("setDirectionArrow", (bb => {
          let {
            id: Lb,
            position: Qb,
            text: Yb
          } = bb;
          Lb === LG && AG({
            goal: [Math.floor(Qb[0]), Math.floor(Qb[1]), Math.floor(Qb[2])],
            startsBattery: JSON.stringify(null !== Yb && void 0 !== Yb ? Yb : null).includes("arrowStartBattery")
          })
        })), iV.i.subscribe("clearDirectionArrow", (bb => {
          let {
            id: Lb
          } = bb;
          null !== Lb && Lb !== LG || AG(null)
        }))], fG.add(Lb), Lb(rG), () => {
          fG.delete(Lb)
        })
      }
      onAfterRender(bb, Lb) {
        const Qb = performance.now();
        if (this.cues.length > 0) {
          const Lb = .55 + .45 * Math.sin(Qb / 1100 * Math.PI * 2);
          for (const Qb of this.cues) bb.setGameMesh(Qb, {
            visibility: Lb
          })
        }
        if (Qb - this.lastCheckMs < 150) return;
        this.lastCheckMs = Qb;
        const Yb = this.plans.all().filter((bb => {
            const [Qb, Yb, Vb] = bb.box.ctrl;
            return (!bb.formed || null !== this.plans.layoutOf(bb.box.ctrl)) && (Qb - Lb[0]) ** 2 + (Yb - Lb[1]) ** 2 + (Vb - Lb[2]) ** 2 <= 2304
          })),
          Vb = function(bb, Lb) {
            const Qb = qX.f.aF,
              Yb = new Map;
            for (const Hb of Lb) {
              const Lb = qQ(Hb.box, 0),
                Sb = qQ(Hb.box, BQ(Hb.box) - 1),
                rb = [Math.min(Lb[0], Sb[0]), Math.min(Lb[1], Sb[1]), Math.min(Lb[2], Sb[2])].map((bb => Math.floor(bb / Qb))),
                fb = [Math.max(Lb[0], Sb[0]), Math.max(Lb[1], Sb[1]), Math.max(Lb[2], Sb[2])].map((bb => Math.floor(bb / Qb)));
              for (let Qb = rb[0]; Qb <= fb[0]; Qb++)
                for (let Lb = rb[1]; Lb <= fb[1]; Lb++)
                  for (let Hb = rb[2]; Hb <= fb[2]; Hb++) {
                    var Vb;
                    Yb.set(`${Qb},${Lb},${Hb}`, null !== (Vb = bb.getChunkVersion(Qb, Lb, Hb)) && void 0 !== Vb ? Vb : -1)
                  }
            }
            return Yb
          }(bb, Yb);
        this.plans.getVersion() === this.storeVersion && (function(bb, Lb) {
          if (bb.size !== Lb.size) return !1;
          for (const [Qb, Yb] of bb)
            if (Lb.get(Qb) !== Yb) return !1;
          return !0
        }(Vb, this.chunkVersions) || Qb - this.lastRescanMs < 600) || (this.lastRescanMs = Qb, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Vb, this.redraw(bb, Yb))
      }
      dispose(bb) {
        this.unwatch(), rG = null, this.clearMeshes(bb), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(bb, Lb) {
        var Qb;
        (null === bb || void 0 === bb ? void 0 : bb.join()) === (null === (Qb = this.goal) || void 0 === Qb ? void 0 : Qb.join()) && Lb === this.startsBattery || (this.goal = bb, this.startsBattery = Lb, this.storeVersion = -1)
      }
      redraw(bb, Lb) {
        const Qb = Lb => SG(bb, Lb),
          Yb = new Map,
          Vb = [],
          Hb = this.plans.guideOn();
        for (const mb of Lb) {
          const bb = Hb && yX(mb, this.plans.showsStarter(mb.box.ctrl), (bb => Qb(qQ(mb.box, bb)))),
            Lb = "reactor" === mb.kind ? this.plans.layoutOf(mb.box.ctrl) : null,
            Sb = Hb && !mb.formed ? UX(mb, Qb, this.goal) : -1;
          Sb >= 0 && Vb.push([qQ(mb.box, Sb), vX(mb.box, Sb)]);
          const rb = BQ(mb.box);
          for (let Vb = 0; Vb < rb; Vb++) {
            const rb = qQ(mb.box, Vb),
              fb = Qb(rb),
              Ab = null === fb ? null : WX(mb, Vb, fb, bb, Hb, Lb);
            if (null !== Ab) {
              const bb = "wrong" !== Ab && nX(mb.box, Vb, Sb),
                Lb = bb ? `${Ab}Dim` : Ab;
              let Qb = Yb.get(Lb);
              Qb || (Qb = {
                draw: {
                  ghost: Ab,
                  dim: bb
                },
                list: []
              }, Yb.set(Lb, Qb)), Qb.list.push(rb)
            }
          }
        }
        if (Hb && this.startsBattery && this.goal) {
          const [bb, Lb, Vb] = this.goal, Hb = [];
          for (const [Yb, Sb, rb] of QG) {
            const fb = [bb + Yb, Lb + Sb, Vb + rb];
            "Air" === Qb(fb) && Hb.push(fb)
          }
          if (Hb.length > 0) {
            var Sb;
            const bb = null !== (Sb = Yb.get("cell")) && void 0 !== Sb ? Sb : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            bb.list.push(...Hb), Yb.set("cell", bb)
          }
        }
        const rb = [...Yb.keys()].sort(),
          fb = [...rb.map((bb => `${bb}:${Yb.get(bb).list.join(";")}`)), `cue:${Vb.join(";")}`].join("|");
        if (fb !== this.shownKey) {
          this.shownKey = fb, this.clearMeshes(bb);
          for (const Lb of rb) {
            const {
              draw: Qb,
              list: Vb
            } = Yb.get(Lb);
            this.meshes.push(this.build(bb, Qb, Vb))
          }
          for (const [Lb, Qb] of Vb) this.cues.push((0, uX.n)(bb, HG(Lb, Qb), YG))
        }
      }
      build(bb, Lb, Qb) {
        let {
          ghost: Yb,
          dim: Vb
        } = Lb;
        const {
          size: Hb,
          colour: Sb,
          alpha: rb
        } = bG[Yb], fb = Qb[0], mb = [], Ab = [];
        for (const [Fb, wb, Xb] of Qb)(0, uX.h)(mb, Ab, [Fb - fb[0] + .5, wb - fb[1] + .5, Xb - fb[2] + .5], [Hb, Hb, Hb]);
        return bb.createGameMesh({
          positions: mb,
          indices: Ab
        }, {
          rgb: Sb,
          alpha: rb * (Vb ? .3 : 1)
        }, fb)
      }
      clearMeshes(bb) {
        for (const Lb of [...this.meshes, ...this.cues]) bb.disposeGameMesh(Lb);
        this.meshes = [], this.cues = []
      }
    }
    const wG = [.56, .83, 1],
      XG = [1, .3, .25];
    class GG {
      constructor(bb) {
        this.plans = bb, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(bb, Lb, Qb) {
        var Yb;
        const Vb = performance.now();
        if (Vb - this.lastCheckMs < 150) return;
        this.lastCheckMs = Vb;
        const Hb = Lb => SG(bb, Lb),
          Sb = null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name,
          rb = Sb && "Reactor Frame" === NQ(Sb) ? bb.getTargetedBlock() : null,
          fb = rb ? [rb.fk[0], rb.fk[1], rb.fk[2]] : null,
          mb = null !== fb && "Air" === Hb(fb) && fb.every(((bb, Lb) => Math.abs(bb + .5 - Qb[Lb]) <= 8)) ? dX(fb, Qb, Hb, (bb => this.inPlan(bb))) : null,
          Ab = mb ? `${mb.box.ctrl.join()}|${mb.box.rot}|${mb.fits}` : "";
        Ab !== this.shownKey && this.show(bb, Ab, mb)
      }
      dispose(bb) {
        this.clear(bb), this.shownKey = ""
      }
      inPlan(bb) {
        return this.plans.all().some((Lb => uQ(Lb.box, bb) >= 0))
      }
      show(bb, Lb, Qb) {
        if (this.clear(bb), this.shownKey = Lb, !Qb) return;
        const {
          box: Yb,
          fits: Vb
        } = Qb, Hb = Vb ? wG : XG, {
          lo: Sb,
          hi: rb
        } = Sf(Yb);
        this.meshes.push((0, uX.n)(bb, (0, uX.r)(Sb, rb, .05), {
          rgb: Hb,
          alpha: 1
        }));
        const fb = [],
          mb = qQ(Yb, 0)[1];
        for (let Ab = 0; Ab < Yb.w * Yb.d; Ab++) {
          const [bb, , Lb] = qQ(Yb, Ab);
          fb.push([
            [bb + .5, mb + .02 + .01, Lb + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, uX.n)(bb, fb, {
          rgb: Hb,
          alpha: .25
        }))
      }
      clear(bb) {
        for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
        this.meshes = []
      }
    }
    const TG = "buildAFactory2Game:";

    function kG(bb, Lb, Qb) {
      const Yb = bb => {
          const [Qb, Yb, Vb] = bb.box.ctrl;
          return Qb === Lb[0] && Yb === Lb[1] && Vb === Lb[2]
        },
        Vb = bb.find((bb => Yb(bb) || uQ(bb.box, Lb) >= 0));
      if (!Vb) return null;
      const Hb = function(bb, Lb, Qb) {
        const {
          w: Yb,
          h: Vb,
          d: Hb
        } = bb.box, Sb = "reactor" === bb.kind ? `${TG}rxTitle` : `${TG}batTitle`;
        if (bb.formed) return {
          key: `${TG}lookPlanFormed`,
          kindKey: Sb,
          w: Yb,
          h: Vb,
          d: Hb,
          count: 0
        };
        let rb = 0,
          fb = 0;
        for (let Ab = 0; Ab < BQ(bb.box); Ab++) {
          const Lb = Qb(qQ(bb.box, Ab)),
            Yb = null === Lb ? "ok" : UQ(bb.kind, cQ(bb.box, Ab), Lb);
          rb += "missing" === Yb ? 1 : 0, fb += "wrong" === Yb || "blocked" === Yb ? 1 : 0
        }
        const mb = function(bb, Lb, Qb) {
          if (Lb < 0 || null === Qb) return;
          const Yb = cQ(bb.box, Lb),
            Vb = UQ(bb.kind, Yb, Qb);
          return "blocked" === Vb ? `${TG}lookWhy_blocked` : "wrong" === Vb ? "ctrl" === Yb ? `${TG}lookWhy_ctrl` : `${TG}lookWhy_reactor_${Yb}` : void 0
        }(bb, uQ(bb.box, Lb), Qb([Lb[0], Lb[1], Lb[2]]));
        if (rb > 0) return {
          key: `${TG}lookPlanToBuild`,
          kindKey: Sb,
          w: Yb,
          h: Vb,
          d: Hb,
          count: rb,
          why: mb
        };
        if (fb > 0) return {
          key: `${TG}lookPlanTakeOut`,
          kindKey: Sb,
          w: Yb,
          h: Vb,
          d: Hb,
          count: fb,
          why: mb
        };
        return {
          key: "reactor" === bb.kind ? `${TG}lookPlanNoRods` : `${TG}lookPlanDone`,
          kindKey: Sb,
          w: Yb,
          h: Vb,
          d: Hb,
          count: 0
        }
      }(Vb, Lb, Qb);
      return "reactor" === Vb.kind && Yb(Vb) ? {
        ...Hb,
        ctrl: !0
      } : Hb
    }

    function iG(bb, Lb) {
      return bb === Lb || null !== bb && null !== Lb && bb.key === Lb.key && bb.kindKey === Lb.kindKey && bb.w === Lb.w && bb.h === Lb.h && bb.d === Lb.d && bb.count === Lb.count && bb.why === Lb.why && bb.ctrl === Lb.ctrl
    }

    function aG() {
      return performance.now()
    }
    class lG {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG;
        this.now = bb, this.sentAt = void 0, this.sentAt = bb()
      }
      answered() {
        return this.age() > lV.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class NG {
      constructor() {
        this.echoes = []
      }
      add(bb) {
        this.echoes = this.echoes.filter((bb => !bb.answered())), this.echoes.push(bb)
      }
      answered() {
        var bb, Lb;
        return null === (bb = null === (Lb = this.echoes.at(-1)) || void 0 === Lb ? void 0 : Lb.answered()) || void 0 === bb || bb
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((bb => bb.answered()))
      }
      age() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.echoes.at(-1)) || void 0 === Lb ? void 0 : Lb.age()) && void 0 !== bb ? bb : null
      }
      clear() {
        this.echoes = []
      }
    }
    class sG {
      constructor(bb) {
        this.send = bb, this.value = null, this.sent = null, this.echoes = new NG, this.down = !1, this.timer = null
      }
      shown(bb) {
        return null === this.value ? bb : this.down || this.value !== this.sent ? this.value : bb === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), bb) : this.value
      }
      pendingFor(bb) {
        return null !== this.value && this.value === this.sent && bb !== this.value ? this.echoes.age() : null
      }
      assume(bb, Lb) {
        this.disarm(), this.down = !1, this.value = bb, this.sent = bb, this.echoes.clear(), this.echoes.add(Lb)
      }
      press() {
        this.down = !0
      }
      drag(bb) {
        this.value = bb, this.arm(this.down ? 1e3 : 400)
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
      arm(bb) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), bb)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class xG {
      constructor() {
        this.pending = new Map
      }
      set(bb, Lb, Qb) {
        var Yb;
        const Vb = null !== (Yb = this.pending.get(bb)) && void 0 !== Yb ? Yb : {
          on: Lb,
          echoes: new NG
        };
        Vb.on = Lb, Vb.echoes.add(Qb), this.pending.set(bb, Vb)
      }
      shown(bb) {
        let Lb = bb;
        for (const [Qb, {
            on: Yb,
            echoes: Vb
          }] of this.pending) 0 !== (bb & Qb) === Yb && Vb.agreeCounts() || Vb.answered() ? this.pending.delete(Qb) : Lb = Yb ? Lb | Qb : Lb & ~Qb;
        return Lb
      }
      pendingMask() {
        let bb = 0;
        for (const Lb of this.pending.keys()) bb |= Lb;
        return bb
      }
      pendingFor(bb) {
        let Lb = null;
        for (const [Yb, {
            on: Vb,
            echoes: Hb
          }] of this.pending) {
          if (void 0 !== bb && 0 !== (bb & Yb) === Vb) continue;
          const Sb = Hb.age();
          var Qb;
          if (null !== Sb) Lb = Math.max(null !== (Qb = Lb) && void 0 !== Qb ? Qb : 0, Sb)
        }
        return Lb
      }
      clear() {
        this.pending.clear()
      }
    }
    class zG {
      constructor() {
        this.dims = null, this.echoes = new NG, this.unmet = null
      }
      shown(bb) {
        var Lb;
        return this.dims && (PG(this.dims, bb) && this.echoes.agreeCounts() || this.echoes.answered()) && (PG(this.dims, bb) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Lb = this.dims) && void 0 !== Lb ? Lb : bb
      }
      takeUnmet() {
        const bb = this.unmet;
        return this.unmet = null, bb
      }
      set(bb, Lb) {
        this.dims = bb, this.echoes.add(Lb)
      }
      pendingFor(bb) {
        return null === this.dims || bb && PG(this.dims, bb) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function PG(bb, Lb) {
      return bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
    }
    class gG {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aG;
        this.now = bb, this.taps = new Map
      }
      tap(bb, Lb, Qb) {
        return !this.busy(bb) && (this.taps.set(bb, {
          at: this.now(),
          done: Lb
        }), Qb(), !0)
      }
      settle(bb) {
        for (const [Lb, Qb] of [...this.taps]) Qb.done(bb) && this.taps.delete(Lb)
      }
      busy(bb) {
        const Lb = this.taps.get(bb);
        return !!Lb && (!(this.now() - Lb.at >= lV.d) || (this.taps.delete(bb), !1))
      }
      busyIds() {
        const bb = new Set;
        for (const Lb of [...this.taps.keys()]) this.busy(Lb) && bb.add(Lb);
        return bb
      }
      clear() {
        this.taps.clear()
      }
    }

    function JG() {
      return performance.now()
    }

    function eG(bb) {
      const Lb = bb.baf2RxNeed.map((bb => {
        let [Lb, Qb] = bb;
        return [Lb, Qb]
      }));
      return JSON.stringify([bb.baf2RxFormed, Lb, bb.baf2RxBad, bb.baf2RxCells])
    }

    function KG(bb, Lb) {
      const Qb = 0 !== (Lb & jb),
        Yb = 0 !== (bb.baf2RxFlags & jb);
      return !Qb || Yb || "running" !== bb.baf2RxState && "idle" !== bb.baf2RxState ? !Qb && Yb && "scram" === bb.baf2RxState && bb.baf2RxFuel > 0 ? "idle" : bb.baf2RxState : "scram"
    }

    function pG(bb) {
      return JSON.stringify([bb.baf2BatFormed, bb.baf2BatNeed, bb.baf2BatBad])
    }

    function MG(bb) {
      return bb.join(",")
    }
    class oG {
      constructor() {
        this.listeners = new Set
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class jG {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(bb, Lb) {
        this.lastAt = bb, this.lastUntil = bb + Lb
      }
      answered(bb) {
        return this.lastAt >= bb || bb < this.lastUntil
      }
    }
    class IG {
      constructor(bb, Lb) {
        this.send = bb, this.now = Lb, this.hold = new zG, this.picked = null, this.notTaken = null
      }
      shown(bb) {
        const Lb = this.hold.shown(bb);
        if (this.hold.takeUnmet() && this.picked) {
          var Qb;
          const {
            plans: Lb,
            ctrl: Yb,
            at: Vb
          } = this.picked;
          this.picked = null, Lb.unpredict(Yb), null === (Qb = this.notTaken) || void 0 === Qb || Qb.call(this, bb, Vb)
        }
        return Lb
      }
      pendingFor(bb) {
        return this.hold.pendingFor(bb)
      }
      wX(bb, Lb, Qb) {
        bb.predictSize(Lb, Qb), this.picked = {
          plans: bb,
          ctrl: Lb,
          at: this.now()
        }, this.send(ob(Lb, "plan", ...Qb)), this.hold.set(Qb, new lG(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class EG {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JG;
        this.plans = bb, this.readInterior = Lb, this.sendRequest = Qb, this.now = Yb, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new xG, this.throttle = void 0, this.oneShots = void 0, this.listeners = new oG, this.redraw = null, this.size = new IG(Qb, Yb), this.oneShots = new gG(Yb), this.throttle = new sG((bb => this.sendEchoed("throttle", bb)))
      }
      set(bb) {
        !bb.baf2RxOpen && this.raw && MG(this.raw.baf2RxAt) === MG(bb.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(bb), this.YF(bb)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(bb) {
        this.size.notTaken = bb
      }
      resize(bb) {
        this.raw && (this.size.wX(this.plans, this.raw.baf2RxAt, bb), this.YF(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const bb = this.raw.baf2RxAt;
        this.plans.setStarter(bb, !this.plans.showsStarter(bb)), this.YF(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.YF(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.YF(this.raw)
      }
      send(bb) {
        if (this.raw) {
          for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
          this.sendRequest(ob(this.raw.baf2RxAt, bb, ...Qb))
        }
      }
      tap(bb, Lb) {
        this.raw && this.oneShots.tap(bb, function(bb, Lb) {
          if ("start" === bb) return bb => 0 === (bb.baf2RxFlags & jb);
          if ("odConfirm" === bb) return bb => 0 !== (bb.baf2RxFlags & Ib);
          const Qb = eG(Lb);
          return bb => eG(bb) !== Qb
        }(bb, this.raw), Lb) && ("start" === bb && (this.startedAt = this.now()), this.YF(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(jb, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(bb, Lb) {
        if (!this.raw) return;
        const Qb = bb === jb ? this.sendEchoed(Lb ? "scram" : "start") : this.sendEchoed("od", Lb ? 1 : 0);
        this.flags.set(bb, Lb, Qb), Lb && bb === jb && this.throttle.assume(0, Qb), this.YF(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(bb) {
        this.throttle.drag(bb), this.raw && this.YF(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.YF(this.raw)
      }
      subscribe(bb) {
        return this.listeners.subscribe(bb)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        return this.sendRequest(ob(this.raw.baf2RxAt, bb, ...Qb)), new lG(this.now)
      }
      YF(bb) {
        var Lb;
        this.raw = bb;
        const Qb = this.flags.shown(bb.baf2RxFlags),
          Yb = {
            ...bb,
            baf2RxFlags: Qb,
            baf2RxTarget: this.throttle.shown(bb.baf2RxTarget),
            baf2RxState: KG(bb, Qb)
          },
          Vb = this.size.shown(Yb.baf2RxDims),
          Hb = this.throttle.pendingFor(),
          Sb = [this.throttle.pendingFor(bb.baf2RxTarget), this.flags.pendingFor(bb.baf2RxFlags), this.size.pendingFor(bb.baf2RxDims)].some((bb => null !== bb)),
          rb = this.oneShots.busyIds(),
          fb = Yb.baf2RxAt;
        let mb, Ab, Fb = null,
          wb = [Math.max(0, Vb[0] - 2), Math.max(0, Vb[1] - 2), Math.max(0, Vb[2] - 2)];
        if (Yb.baf2RxFormed) {
          const [bb, Lb, Qb] = Yb.baf2RxDims;
          wb = [Math.max(0, bb - 2), Math.max(0, Lb - 2), Math.max(0, Qb - 2)], mb = Array.from(Yb.baf2RxCells, Number), Ab = `${wb.join(",")}:${Yb.baf2RxCells}`
        } else {
          var Xb;
          const bb = null === (Xb = this.plans.planAt(fb)) || void 0 === Xb ? void 0 : Xb.box,
            Lb = bb ? IQ(bb, "reactor", ...Vb) : oQ(fb, 1, ...Vb, jQ("reactor", Vb[0])),
            Qb = this.readInterior(Lb);
          Fb = er(wb, Qb), mb = Qb, Ab = `${wb.join(",")}:${Qb.join("")}`
        }(null === (Lb = this.looksOf) || void 0 === Lb ? void 0 : Lb.key) !== Ab && (this.looksOf = {
          key: Ab,
          looks: Ir(wb, mb)
        }), this.view = {
          status: Yb,
          dims: Vb,
          plan: Fb,
          inner: wb,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(fb),
          odConfirmed: this.odConfirmed || 0 !== (Yb.baf2RxFlags & Cb),
          guide: this.plans.guideOn(),
          throttlePending: null !== Hb,
          pendingFlags: this.flags.pendingMask(),
          busy: rb,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Sb || rb.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.YF(this.raw)
        }), 250))
      }
    }
    class OG {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JG;
        this.plans = bb, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new oG, this.redraw = null, this.size = new IG(Lb, Qb), this.oneShots = new gG(Qb)
      }
      set(bb) {
        !bb.baf2BatOpen && this.view && MG(this.view.status.baf2BatAt) === MG(bb.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(bb), this.YF(bb)
      }
      tap(bb, Lb) {
        if (!this.view) return;
        const Qb = pG(this.view.status);
        this.oneShots.tap(bb, (bb => pG(bb) !== Qb), Lb) && this.YF(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(bb) {
        this.size.notTaken = bb
      }
      resize(bb) {
        this.view && (this.size.wX(this.plans, this.view.status.baf2BatAt, bb), this.YF(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.YF(this.view.status)
      }
      subscribe(bb) {
        return this.listeners.subscribe(bb)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      YF(bb) {
        const Lb = this.size.shown(bb.baf2BatDims),
          Qb = this.oneShots.busyIds();
        this.view = {
          status: bb,
          dims: Lb,
          capacity: Zr(Lb, bb.baf2BatDims) ? bb.baf2BatCapacity : Br(...Lb),
          guide: this.plans.guideOn(),
          busy: Qb
        }, this.listeners.notify(), Qb.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.YF(this.view.status)
        }), 250))
      }
    }
    const BG = "buildAFactory2Game:";

    function hG() {
      var bb;
      const Lb = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Lb) return null;
      const Qb = Lb.querySelector(".ExitButton");
      return function(bb, Lb) {
        const Qb = Lb ? Lb.left - 8 : bb.right;
        return {
          left: bb.left,
          top: bb.top,
          width: Math.max(0, Qb - bb.left),
          height: bb.height
        }
      }(Lb.getBoundingClientRect(), null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.getBoundingClientRect()) && void 0 !== bb ? bb : null)
    }
    const tG = (0, Yb.memo)((function(bb) {
      let {
        store: Lb
      } = bb;
      const {
        t: Qb
      } = (0, FV.F)(), [Vb, Hb] = (0, Yb.useState)((() => Lb.get())), [Sb, rb] = (0, Yb.useState)((() => performance.now()));
      (0, Yb.useEffect)((() => (Hb(Lb.get()), Lb.subscribe((() => {
        Hb(Lb.get()), rb(performance.now())
      })))), [Lb]);
      const {
        alarm: fb,
        boomAt: mb
      } = Vb, Ab = null !== fb && null !== fb.secs, [Fb, wb] = (0, Yb.useState)(null);
      (0, Yb.useEffect)((() => {
        if (!Ab) return;
        wb(hG());
        const bb = setInterval((() => {
          rb(performance.now()), wb(hG())
        }), 250);
        return () => {
          clearInterval(bb)
        }
      }), [Ab]);
      const [Xb, Gb] = (0, Yb.useState)(!1);
      return (0, Yb.useEffect)((() => {
        if (mb === -1 / 0) return;
        Gb(!0);
        const bb = setTimeout((() => {
          Gb(!1)
        }), 1300);
        return () => {
          clearTimeout(bb)
        }
      }), [mb]), (0, HH.jsxs)(HH.Fragment, {
        children: [null !== fb && (0, HH.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Qb(fb.hot ? `${BG}rxAlarmSiren` : `${BG}rxAlarmDamaged`, {
            amount: String(fb.damage)
          })
        }), null !== fb && null !== fb.secs && (0, HH.jsx)("div", {
          className: Fb ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Fb && void 0 !== Fb ? Fb : void 0,
          "aria-live": "assertive",
          children: Qb(`${BG}rxAlarmCountdown`, {
            amount: String((Tb = fb.secs, kb = Sb - fb.receivedAt, Math.max(1, Math.ceil(Tb - kb / 1e3))))
          })
        }), Xb && (0, HH.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Tb, kb
    }));
    class CG {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      ck(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Qb = bb.baf2RxAlarmAt.join(",");
        let Yb = this.snapshot.boomAt;
        if (bb.baf2RxAlarmBoom) this.byReactor.delete(Qb), Yb = Lb;
        else if (bb.baf2RxAlarmDamage <= 0) this.byReactor.delete(Qb);
        else {
          var Vb;
          this.byReactor.set(Qb, {
            damage: bb.baf2RxAlarmDamage,
            secs: null !== (Vb = bb.baf2RxAlarmSecs) && void 0 !== Vb ? Vb : null,
            hot: !0 === bb.baf2RxAlarmHot,
            receivedAt: Lb
          })
        }
        this.YF(Yb)
      }
      retain(bb) {
        let Lb = !1;
        for (const Qb of [...this.byReactor.keys()]) bb.has(Qb) || (this.byReactor.delete(Qb), Lb = !0);
        Lb && this.YF(this.snapshot.boomAt)
      }
      has(bb) {
        return this.byReactor.has(bb)
      }
      get() {
        return this.snapshot
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      YF(bb) {
        let Lb = null;
        for (const Qb of this.byReactor.values())(!Lb || Qb.damage > Lb.damage) && (Lb = Qb);
        this.snapshot = {
          alarm: Lb,
          boomAt: bb
        };
        for (const Qb of this.listeners) Qb()
      }
    }
    const qG = {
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

    function uG(bb) {
      return [bb[0], bb[1], bb[2]]
    }

    function cG(bb) {
      return `${bb[0]},${bb[1]},${bb[2]}`
    }
    class yG {
      constructor(bb) {
        if (this.plans = bb, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var bb;
            return {
              active: this.glows.flatMap((bb => {
                let {
                  record: Lb
                } = bb;
                return Lb ? [Lb] : []
              })),
              log: [...null !== (bb = this.devLog) && void 0 !== bb ? bb : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var bb;
        return null !== (bb = this.devLog) && void 0 !== bb ? bb : []
      }
      check(bb, Lb, Qb) {
        const Yb = new Set(Lb.map((bb => cG(bb.box.ctrl))));
        for (const Sb of function(bb, Lb) {
            const Qb = [],
              Yb = new Map(bb);
            bb.clear();
            for (const Vb of Lb) {
              const Lb = hX(Vb.box.ctrl),
                Hb = Vb.formed ? Vb.level : 0;
              bb.set(Lb, Hb), Hb > 0 && 0 === Yb.get(Lb) && Qb.push(Vb)
            }
            return Qb
          }(this.levels, this.plans.all())) Yb.has(cG(Sb.box.ctrl)) && this.show(bb, Sb, "on", Qb);
        const Vb = this.plans.lastFormed();
        if (null === Vb || Vb.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Vb.receivedAt;
        const Hb = function(bb, Lb) {
          var Qb;
          const Yb = hX(bb);
          return null !== (Qb = Lb.find((bb => hX(bb.box.ctrl) === Yb))) && void 0 !== Qb ? Qb : null
        }(Vb.ctrl, Lb);
        return Hb && this.show(bb, Hb, "formed", Qb), Hb
      }
      fade(bb, Lb) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Qb => {
          let {
            mesh: Yb,
            glow: Vb,
            startMs: Hb,
            record: Sb
          } = Qb;
          const rb = (Lb - Hb) / qG[Vb].ms;
          return rb >= 1 ? (bb.disposeGameMesh(Yb), Sb && (Sb.endMs = Lb), !1) : (bb.setGameMesh(Yb, {
            visibility: "formed" === Vb ? 1 - rb : Math.sin(Math.PI * rb)
          }), !0)
        })))
      }
      dispose(bb) {
        for (const {
            mesh: Qb
          }
          of this.glows) bb.disposeGameMesh(Qb);
        this.glows = [], this.levels.clear();
        const Lb = "undefined" !== typeof window ? window : null;
        (null === Lb || void 0 === Lb ? void 0 : Lb.baf2Glows) === this.devAccessor && delete Lb.baf2Glows
      }
      show(bb, Lb, Qb, Yb) {
        const {
          lo: Vb,
          hi: Hb
        } = Sf(Lb.box);
        let Sb = null;
        this.devLog && (Sb = {
          glow: Qb,
          ctrl: uG(Lb.box.ctrl),
          lo: uG(Vb),
          hi: uG(Hb),
          startMs: Yb,
          endMs: null
        }, this.devLog.push(Sb), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(bb, Qb, (0, uX.r)(Vb, Hb, qG[Qb].thick)),
          glow: Qb,
          startMs: Yb,
          record: Sb
        })
      }
      build(bb, Lb, Qb) {
        const Yb = (0, uX.n)(bb, Qb, {
          rgb: qG[Lb].colour,
          alpha: 1
        });
        return bb.setGameMesh(Yb, {
          visibility: 0
        }), Yb
      }
    }
    const WG = 1 / .6,
      DG = {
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
        blendMode: mr.g.Standard,
        soft: !0
      },
      UG = {
        ...DG,
        size: [.25, .4],
        count: 2
      };

    function ZG(bb) {
      return {
        colours: [bb, bb],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: mr.g.Add,
        soft: !1
      }
    }
    const nG = ZG([150, 225, 255]),
      vG = ZG([185, 145, 255]),
      RG = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function dG(bb) {
      const Lb = zL[bb];
      return null === Lb.fuelSlot || UL(Lb) ? RG.includes(bb) ? vG : nG : DG
    }
    const bT = {
        kind: "smokePuff"
      },
      LT = [.2, .025, .2];

    function QT(bb, Lb) {
      const [
        [Qb, Yb, Vb],
        [Hb, Sb, rb]
      ] = bb.colours;
      return {
        texture: bb.soft ? bT : "square_particle",
        capacity: Lb,
        minLifeTime: bb.life[0] / WG,
        maxLifeTime: bb.life[1] / WG,
        minEmitPower: bb.power[0] * WG,
        maxEmitPower: bb.power[1] * WG,
        minSize: bb.size[0],
        maxSize: bb.size[1],
        emitRate: 0,
        gravity: [0, bb.lift * WG * WG, 0],
        dir1: [-bb.spread, 1, -bb.spread],
        dir2: [bb.spread, 1, bb.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Qb, Yb, Vb, bb.alpha],
          maxColor: [Hb, Sb, rb, bb.alpha]
        }, {
          timeFraction: 1,
          minColor: [Qb, Yb, Vb, 0],
          maxColor: [Hb, Sb, rb, 0]
        }],
        blendMode: bb.blendMode
      }
    }
    class YT {
      constructor(bb) {
        this.fixed = bb, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(bb, Lb, Qb) {
        var Yb;
        if (Qb === this.lastFrame) return !1;
        this.lastFrame = Qb;
        const Vb = this.at;
        Vb[0] = Lb[0] + .5, Vb[1] = Lb[1] + 1.025, Vb[2] = Lb[2] + .5;
        const Hb = null !== (Yb = this.fixed) && void 0 !== Yb ? Yb : rb() ? UG : DG;
        let Sb = this.particles.get(Hb);
        return Sb || (Sb = bb.createParticles(function(bb) {
          return QT(bb, Math.ceil(12 * bb.count * bb.life[1]) + bb.count)
        }(Hb), {
          pos: Vb,
          half: LT
        }), this.particles.set(Hb, Sb)), Sb.moveTo(Vb), Sb.emit(Hb.count), !0
      }
      dispose() {
        for (const bb of this.particles.values()) bb.stop();
        this.particles.clear()
      }
    }
    class VT {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(bb) {
        this.indexed = !0;
        for (const Lb of iL) {
          const Qb = dG(Lb);
          for (let Yb = 1; Yb <= 4; Yb++) {
            const Vb = bb.blockNameToBlockId(`${Lb}|meta|rot${Yb}|Running`, !0);
            if (null === Vb) continue;
            let Hb = this.pufferIndexByStyle.get(Qb);
            void 0 === Hb && (Hb = this.pufferList.push(new YT(Qb === DG ? null : Qb)) - 1, this.pufferIndexByStyle.set(Qb, Hb)), this.pufferIndexById[Vb] = Hb + 1
          }
        }
      }
      onAfterRender(bb, Lb) {
        this.indexed || this.index(bb);
        const Qb = performance.now(),
          Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250) / 1e3;
        this.lastMs = Qb, this.frame++, bb.particlesEnabled() ? (this.scan(bb, Lb), this.puff(bb, Yb)) : this.sources = []
      }
      dispose() {
        for (const bb of this.pufferList) bb.dispose();
        this.sources = [], this.found = []
      }
      scan(bb, Lb) {
        0 === this.scanRow && (this.origin = [Math.floor(Lb[0]) - 12, Math.floor(Lb[1]) - 6, Math.floor(Lb[2]) - 12]);
        const Qb = Math.min(this.scanRow + 16, 325),
          [Yb, Vb, Hb] = this.origin,
          Sb = this.hits;
        Sb.length = 0;
        for (let rb = this.scanRow; rb < Qb; rb++) {
          const Lb = Yb + rb % 25,
            Qb = Vb + Math.floor(rb / 25);
          bb.scanBlocks(Lb, Qb, Hb, Lb + 1, Qb + 1, Hb + 25, this.pufferIndexById, Sb)
        }
        for (let rb = 0; rb < Sb.length; rb += 4) {
          const bb = Sb[rb + 3];
          this.found.push({
            pos: [Sb[rb], Sb[rb + 1], Sb[rb + 2]],
            wA: bb,
            puffer: this.pufferList[this.pufferIndexById[bb] - 1]
          })
        }
        this.scanRow = Qb, 325 === Qb && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(bb, Lb) {
        const Qb = this.sources.length;
        if (0 !== Qb) {
          this.budget = Math.min(this.budget + Math.min(Qb / 1.2, 12) * Lb, 2);
          for (let Lb = 0; Lb < Qb && this.budget >= 1; Lb++) {
            const Lb = this.sources[this.cursor % Qb];
            this.cursor = (this.cursor + 1) % Qb, bb.getBlockId(Lb.pos[0], Lb.pos[1], Lb.pos[2]) === Lb.wA && (Lb.puffer.puff(bb, Lb.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const HT = {
        ...ZG([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ST = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function rT(bb) {
      return 0 === bb.spots.length ? 0 : Math.min(1 * bb.level, 4)
    }

    function fT(bb) {
      return 0 === bb.glass.length ? 0 : Math.min(.75 * bb.level, 3)
    }

    function mT(bb) {
      return `${bb.ctrl.join(",")}:${bb.rot}:${bb.cu},${bb.cv}:${bb.w},${bb.h},${bb.d}`
    }

    function AT(bb, Lb) {
      const Qb = Lb.w - 2,
        Yb = Lb.h - 2,
        Vb = Lb.d - 2,
        Hb = [];
      for (let Sb = 0; Sb < Qb * Yb * Vb; Sb++) {
        const rb = Sb % Qb,
          fb = Math.floor(Sb / Qb) % Vb,
          mb = Math.floor(Sb / (Qb * Vb));
        if (rb > 0 && rb < Qb - 1 && fb > 0 && fb < Vb - 1 && mb > 0 && mb < Yb - 1) continue;
        const Ab = qQ(Lb, WQ(Lb, Sb)),
          Fb = SG(bb, Ab);
        if (null !== Fb && "Fuel Rod" === NQ(Fb))
          for (const Lb of ST) {
            const Qb = [Ab[0] + Lb[0], Ab[1] + Lb[1], Ab[2] + Lb[2]];
            wT(bb, Qb) && Hb.push(XT(Qb, Lb))
          }
      }
      return Hb
    }

    function FT(bb, Lb) {
      const {
        lo: Qb,
        hi: Yb
      } = Sf(Lb), Vb = [];
      for (let Hb = Qb[0]; Hb < Yb[0]; Hb++)
        for (let Lb = Qb[1]; Lb < Yb[1]; Lb++) {
          const Sb = Hb === Qb[0] || Hb === Yb[0] - 1 || Lb === Qb[1] || Lb === Yb[1] - 1 ? 1 : Math.max(1, Yb[2] - 1 - Qb[2]);
          for (let rb = Qb[2]; rb < Yb[2]; rb += Sb) {
            const Sb = [Hb, Lb, rb];
            if (!wT(bb, Sb)) continue;
            const fb = Hb === Qb[0] ? ST[1] : Hb === Yb[0] - 1 ? ST[0] : rb === Qb[2] ? ST[5] : rb === Yb[2] - 1 ? ST[4] : Lb === Qb[1] ? ST[3] : ST[2];
            Vb.push(XT(Sb, fb))
          }
        }
      return Vb
    }

    function wT(bb, Lb) {
      const Qb = SG(bb, Lb);
      return null !== Qb && "Reactor Glass" === NQ(Qb)
    }

    function XT(bb, Lb) {
      return [
        [bb[0] + .5 + .55 * Lb[0], bb[1] + .5 + .55 * Lb[1], bb[2] + .5 + .55 * Lb[2]],
        [0 === Lb[0] ? .4 : .02, 0 === Lb[1] ? .4 : .02, 0 === Lb[2] ? .4 : .02]
      ]
    }
    class GT {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(bb, Lb, Qb, Yb) {
        const Vb = [],
          Hb = new Set;
        for (const mb of Lb) {
          var Sb, rb, fb;
          const {
            box: Lb
          } = mb;
          if ("reactor" !== mb.kind || mb.level <= 0 || (Lb.ctrl[0] - Qb[0]) ** 2 + (Lb.ctrl[1] - Qb[1]) ** 2 + (Lb.ctrl[2] - Qb[2]) ** 2 > 576) continue;
          const Ab = mT(Lb);
          Hb.add(Ab);
          let Fb = this.spots.get(Ab);
          if ((!Fb || Yb - Fb.at > 3e3) && (Fb = {
              at: Yb,
              spots: AT(bb, Lb),
              glass: FT(bb, Lb)
            }, this.spots.set(Ab, Fb)), 0 === Fb.spots.length && 0 === Fb.glass.length) continue;
          const wb = this.sparking.find((bb => bb.key === Ab));
          Vb.push({
            key: Ab,
            level: mb.level,
            spots: Fb.spots,
            glass: Fb.glass,
            budget: null !== (Sb = null === wb || void 0 === wb ? void 0 : wb.budget) && void 0 !== Sb ? Sb : 0,
            cursor: null !== (rb = null === wb || void 0 === wb ? void 0 : wb.cursor) && void 0 !== rb ? rb : 0,
            glassBudget: null !== (fb = null === wb || void 0 === wb ? void 0 : wb.glassBudget) && void 0 !== fb ? fb : 0
          })
        }
        for (const mb of this.spots.keys()) Hb.has(mb) || this.spots.delete(mb);
        this.sparking = Vb
      }
      emit(bb, Lb, Qb) {
        var Yb;
        if (0 === this.sparking.length || !bb.particlesEnabled() || Qb === this.lastFrame) return;
        this.lastFrame = Qb;
        let Vb = 0,
          Hb = 0;
        for (const Gb of this.sparking) Vb += rT(Gb), Hb += fT(Gb);
        const Sb = Vb > 8 ? 8 / Vb : 1,
          rb = Hb > 6 ? 6 / Hb : 1;
        let fb, mb = null,
          Ab = null;
        for (const Gb of this.sparking) Gb.budget = Math.min(Gb.budget + rT(Gb) * Sb * Lb, 2), Gb.budget >= 1 && (!mb || Gb.budget > mb.budget) && (mb = Gb), Gb.glassBudget = Math.min(Gb.glassBudget + fT(Gb) * rb * Lb, 2), Gb.glassBudget >= 1 && (!Ab || Gb.glassBudget > Ab.glassBudget) && (Ab = Gb);
        if (mb) mb.budget--, fb = mb.spots[mb.cursor++ % mb.spots.length];
        else {
          if (!Ab) return;
          Ab.glassBudget--, fb = Ab.glass[Math.floor(Math.random() * Ab.glass.length)]
        }
        const [Fb, wb] = fb, Xb = null !== (Yb = this.emitter) && void 0 !== Yb ? Yb : this.create(bb, Fb, wb);
        Xb.moveTo(Fb, wb), Xb.emit(HT.count)
      }
      dispose() {
        var bb;
        null === (bb = this.emitter) || void 0 === bb || bb.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(bb, Lb, Qb) {
        const Yb = Math.ceil(14 * HT.count * HT.life[1]) + HT.count;
        return this.emitter = bb.createParticles(QT(HT, Yb), {
          pos: Lb,
          half: Qb
        }), this.emitter
      }
    }
    const TT = [2, 3.2],
      kT = 1 / 3,
      iT = 1 / .6,
      aT = {
        texture: bT,
        capacity: Math.ceil(18 * TT[1]) + 4,
        minLifeTime: TT[0] / iT,
        maxLifeTime: TT[1] / iT,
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
        blendMode: mr.g.Standard
      };
    class lT {
      constructor(bb) {
        this.plans = bb, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new GT, this.frame = 0, this.outline = new yG(bb)
      }
      onAfterRender(bb, Lb, Qb) {
        const Yb = performance.now(),
          Vb = 0 === this.lastMs ? 0 : Math.min(Yb - this.lastMs, 250) / 1e3;
        if (this.lastMs = Yb, this.outline.fade(bb, Yb), this.puff(bb, Vb, Qb), this.sparks.emit(bb, Vb, this.frame++), Yb - this.lastCheckMs < 150) return;
        this.lastCheckMs = Yb;
        const Hb = this.plans.all().filter((bb => bb.formed && NT(bb.box.ctrl, Qb) <= 4096));
        this.plumes = Hb.filter((bb => "reactor" === bb.kind && bb.level > 0)).map((bb => ({
          box: bb.box,
          level: bb.level
        }))), this.updateHums(bb, Lb, Hb, Qb), this.sparks.update(bb, Hb, Qb, Yb), this.chimeFormed(bb, Lb, Hb, Yb)
      }
      dispose(bb) {
        var Lb;
        this.outline.dispose(bb), null === (Lb = this.steam) || void 0 === Lb || Lb.dispose(), this.steam = null, this.sparks.dispose();
        for (const Qb of this.hums.values()) Qb.stop();
        this.hums.clear()
      }
      chimeFormed(bb, Lb, Qb, Yb) {
        const Vb = this.outline.check(bb, Qb, Yb);
        Vb && bb.playSound(Lb, "exp_levelup", .6, 1, {
          Jb: [Vb.box.ctrl[0] + .5, Vb.box.ctrl[1], Vb.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(bb, Lb, Qb) {
        const Yb = this.plumes;
        if (0 === Yb.length || !bb.particlesEnabled()) return void(this.plumeBudget = 0);
        const Vb = Yb.reduce(((bb, Lb) => bb + 3 * Lb.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Vb * Lb, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Hb = this.plumeCursor % (Vb / 3);
        this.plumeCursor++;
        let Sb = Yb[0];
        for (const Fb of Yb) {
          if (Hb < Fb.level) {
            Sb = Fb;
            break
          }
          Hb -= Fb.level
        }
        const {
          lo: rb,
          hi: fb
        } = Sf(Sb.box);
        if (function(bb, Lb, Qb) {
            const Yb = Math.max(bb[0] - Qb[0], 0, Qb[0] - Lb[0]),
              Vb = Math.max(bb[2] - Qb[2], 0, Qb[2] - Lb[2]);
            return Math.hypot(Yb, Qb[1] - Lb[1], Vb)
          }(rb, fb, Qb) < 6 && Math.random() > kT) return;
        const mb = [(rb[0] + fb[0]) / 2, fb[1] + .05, (rb[2] + fb[2]) / 2],
          Ab = [(fb[0] - rb[0]) / 2 - .5, .05, (fb[2] - rb[2]) / 2 - .5];
        this.steam ??= bb.createParticles(aT, {
          pos: mb,
          half: Ab
        }), this.steam.moveTo(mb, Ab), this.steam.emit(1)
      }
      updateHums(bb, Lb, Qb, Yb) {
        const Vb = new Map;
        for (const Sb of Qb) "reactor" === Sb.kind && Sb.level > 0 && NT(Sb.box.ctrl, Yb) <= 576 && Vb.set(`${Hb=Sb.box.ctrl,`${Hb[0]},${Hb[1]},${Hb[2]}`}:${Sb.level}`, Sb);
        var Hb;
        for (const [Sb, rb] of this.hums) Vb.has(Sb) || (rb.stop(), this.hums.delete(Sb));
        for (const [Sb, rb] of Vb) {
          if (this.hums.has(Sb)) continue;
          const {
            lo: Qb,
            hi: Yb
          } = Sf(rb.box), Vb = [(Qb[0] + Yb[0]) / 2, Qb[1], (Qb[2] + Yb[2]) / 2], Hb = bb.playSound(Lb, "rocketEngineLoop", .08 + .06 * rb.level, .55, {
            Jb: Vb,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Hb && this.hums.set(Sb, Hb)
        }
      }
    }

    function NT(bb, Lb) {
      return (bb[0] - Lb[0]) ** 2 + (bb[1] - Lb[1]) ** 2 + (bb[2] - Lb[2]) ** 2
    }
    class sT {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      ck(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Yb = [bb.baf2BombAt[0], bb.baf2BombAt[1], bb.baf2BombAt[2]],
          Vb = bb.baf2BombR;
        if (bb.baf2BombBoom) {
          const bb = Math.hypot(Lb[0] - Yb[0], Lb[1] - Yb[1], Lb[2] - Yb[2]);
          this.YF({
            fuse: null,
            blast: {
              at: Yb,
              r: Vb,
              receivedAt: Qb,
              distance: bb,
              flash: bb <= 3 * Vb
            }
          })
        } else this.YF({
          ...this.snapshot,
          fuse: bb.baf2BombMs > 0 ? {
            at: Yb,
            r: Vb,
            endsAt: Qb + bb.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      YF(bb) {
        this.snapshot = bb;
        for (const Lb of this.listeners) Lb()
      }
    }
    const xT = (0, Yb.memo)((function(bb) {
      var Lb;
      let {
        store: Qb
      } = bb;
      const {
        t: Vb
      } = (0, FV.F)(), [Hb, Sb] = (0, Yb.useState)((() => Qb.get())), [rb, fb] = (0, Yb.useState)((() => performance.now()));
      (0, Yb.useEffect)((() => (Sb(Qb.get()), Qb.subscribe((() => {
        Sb(Qb.get()), fb(performance.now())
      })))), [Qb]);
      const {
        fuse: mb,
        blast: Ab
      } = Hb;
      (0, Yb.useEffect)((() => {
        if (!mb) return;
        const bb = setInterval((() => {
          fb(performance.now())
        }), 250);
        return () => {
          clearInterval(bb)
        }
      }), [mb]);
      const [Fb, wb] = (0, Yb.useState)(!1);
      (0, Yb.useEffect)((() => {
        if (null === Ab || void 0 === Ab || !Ab.flash) return;
        wb(!0);
        const bb = setTimeout((() => {
          wb(!1)
        }), 2500);
        return () => {
          clearTimeout(bb)
        }
      }), [Ab]);
      const Xb = mb ? function(bb, Lb) {
        return bb.endsAt <= Lb ? 0 : Math.ceil((bb.endsAt - Lb) / 1e3)
      }(mb, rb) : 0;
      return (0, HH.jsxs)(HH.Fragment, {
        children: [Xb > 0 && (0, HH.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Vb("buildAFactory2Game:bombCountdown", {
            amount: String(Xb),
            radius: String(null !== (Lb = null === mb || void 0 === mb ? void 0 : mb.r) && void 0 !== Lb ? Lb : 0)
          })
        }), Fb && (0, HH.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function zT(bb) {
      const Lb = Math.min(4, Math.max(1, bb / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * bb / 4)),
        capSpread: Math.min(5 * bb / 8, 24 * Lb),
        capThick: 6 * Lb,
        stemHalfWidth: 3 * Lb,
        puffScale: Lb
      }
    }
    class PT {
      constructor() {
        this.zA = !1
      }
      hold(bb) {
        bb.getCameraFar() < 1e3 && (bb.setCameraFar(1e3), this.zA = !0)
      }
      release(bb) {
        this.zA && (this.zA = !1, bb.setCameraFar(null))
      }
    }
    const gT = 1 / .6,
      JT = [.2, .1, .2],
      eT = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      KT = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: mr.g.Standard,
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
      pT = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: mr.g.Standard,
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
      MT = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: mr.g.Standard,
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
      oT = {
        texture: bT,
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
        blendMode: mr.g.Add
      };
    class jT {
      constructor(bb) {
        this.store = bb, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new PT, this.timers = []
      }
      onAfterRender(bb, Lb) {
        const Qb = performance.now(),
          Yb = 0 === this.lastMs ? 0 : Math.min(Qb - this.lastMs, 250) / 1e3;
        this.lastMs = Qb;
        const {
          fuse: Vb,
          blast: Hb
        } = this.store.get();
        null !== Hb && Hb !== this.shownBlast && (this.shownBlast = Hb, this.startBlast(bb, Lb, Hb, Qb));
        const Sb = bb.particlesEnabled();
        null !== Vb && Vb.endsAt > Qb && Sb ? this.emitBeacon(bb, Vb, Yb, Qb) : this.beaconBudget = 0, null !== this.cloud && (Qb - this.cloud.startMs > 33e3 ? this.disposeCloud(bb) : (this.far.hold(bb), Sb && this.emitCloud(bb, Yb, Qb)))
      }
      dispose(bb) {
        var Lb;
        null === (Lb = this.beacon) || void 0 === Lb || Lb.dispose(), this.beacon = null, this.disposeCloud(bb);
        for (const Qb of this.timers) clearTimeout(Qb);
        this.timers.length = 0
      }
      emitBeacon(bb, Lb, Qb, Yb) {
        const Vb = Lb.endsAt - Yb < 5e3 ? 350 : 1e3,
          Hb = .5 + .5 * Math.sin(2 * Math.PI * Yb / Vb);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Hb * Qb, 4), this.beaconBudget < 1) return;
        const Sb = Math.floor(this.beaconBudget);
        this.beaconBudget -= Sb;
        const [rb, fb, mb] = Lb.at, Ab = [rb + .5, fb + 1.1, mb + .5];
        this.beacon ??= bb.createParticles(oT, {
          pos: Ab,
          half: JT
        }), this.beacon.moveTo(Ab), this.beacon.emit(Sb)
      }
      startBlast(bb, Lb, Qb, Yb) {
        var Vb;
        null === (Vb = this.beacon) || void 0 === Vb || Vb.dispose(), this.beacon = null, this.disposeCloud(bb);
        const Hb = (0, rr.isMobile)() ? .5 : 1;
        this.streams = [KT, pT, MT].map((bb => {
          const Lb = Math.round(bb.count * Hb);
          return {
            spec: bb,
            particles: null,
            rate: Lb / ((bb.toMs - bb.fromMs) / 1e3),
            budget: 0,
            left: Lb
          }
        })), this.cloud = {
          blast: Qb,
          startMs: Yb
        };
        const Sb = Math.max(.25, 1 - Qb.distance / (6 * Qb.r)),
          rb = Qb.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Qb, Yb, Vb] of eT) ET(bb, Lb, Qb, Sb * Yb, Vb)
        }), rb))
      }
      emitCloud(bb, Lb, Qb) {
        const {
          blast: Yb,
          startMs: Vb
        } = this.cloud, Hb = Qb - Vb, [Sb, rb, fb] = Yb.at, mb = zT(Yb.r);
        for (const Ab of this.streams) {
          const {
            spec: Qb
          } = Ab;
          if (Ab.left <= 0 || Hb < Qb.fromMs) continue;
          Ab.budget += Ab.rate * Lb;
          const Vb = Math.min(Math.floor(Ab.budget), Ab.left);
          if (Vb < 1) continue;
          Ab.budget -= Vb, Ab.left -= Vb;
          const Fb = Ab.particles ??= this.createStream(bb, Qb, Yb);
          if (Qb === KT) {
            const bb = mb.stemHalfWidth;
            Fb.moveTo([Sb, rb + 1, fb], [bb, 1, bb])
          } else if (Qb === pT) {
            const bb = mb.capSpread * Math.min(1, (Hb - Qb.fromMs) / 3e3),
              Lb = Math.sqrt(Math.random()),
              Yb = 2 * Math.random() * Math.PI,
              Vb = Math.cos(Yb) * Lb,
              Ab = Math.sin(Yb) * Lb,
              wb = Sb + Vb * bb,
              Xb = fb + Ab * bb,
              Gb = mb.capThick,
              Tb = rb + mb.capHeight + Gb * (1 - Lb * Lb) * 2;
            Fb.setDirections([.7 * Vb, .05, .7 * Ab], [Vb, .2, Ab]), Fb.moveTo([wb, Tb, Xb], [Gb, Gb, Gb])
          } else {
            this.ringAngle += 2.39996;
            const bb = Math.cos(this.ringAngle),
              Lb = Math.sin(this.ringAngle);
            Fb.setDirections([bb, .05, Lb], [bb, .1, Lb]), Fb.moveTo([Sb + 2 * bb, rb + .5, fb + 2 * Lb], [0, .5, 0])
          }
          Fb.emit(Vb)
        }
      }
      createStream(bb, Lb, Qb) {
        const {
          r: Yb
        } = Qb, Vb = Math.max(Lb.life[0], Yb / 25), Hb = Lb === MT ? [.9 * Vb, Vb] : Lb.life, Sb = zT(Yb), rb = Lb === MT ? 1 : Sb.puffScale, fb = {
          texture: bT,
          capacity: Lb.count + 4,
          minLifeTime: Hb[0] / gT,
          maxLifeTime: Hb[1] / gT,
          minSize: Lb.size[0] * rb,
          maxSize: Lb.size[1] * rb,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Lb.gravity * gT * gT, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Lb.from[0],
            maxColor: Lb.from[1]
          }, {
            timeFraction: .6,
            minColor: IT(Lb.from[0], Lb.to[0]),
            maxColor: IT(Lb.from[1], Lb.to[1])
          }, {
            timeFraction: 1,
            minColor: Lb.to[0],
            maxColor: Lb.to[1]
          }],
          blendMode: Lb.blend
        };
        if (Lb === KT) {
          const bb = Sb.capHeight / ((Hb[0] + Hb[1]) / 2);
          fb.minEmitPower = .9 * bb * gT, fb.maxEmitPower = 1.05 * bb * gT, fb.dir1 = [-.1, 1, -.1], fb.dir2 = [.1, 1, .1]
        } else Lb === pT ? (fb.minEmitPower = 1.2, fb.maxEmitPower = 2, fb.dir1 = [-1, .05, -1], fb.dir2 = [1, .2, 1]) : (fb.minEmitPower = 39.583333333333336, fb.maxEmitPower = 41.66666666666667, fb.dir1 = [1, 0, 0], fb.dir2 = [1, 0, 0]);
        return bb.createParticles(fb, {
          pos: Qb.at
        })
      }
      disposeCloud(bb) {
        for (const Qb of this.streams) {
          var Lb;
          null === (Lb = Qb.particles) || void 0 === Lb || Lb.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(bb)
      }
    }

    function IT(bb, Lb) {
      return [(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2, .75 * bb[3]]
    }

    function ET(bb, Lb, Qb, Yb, Vb) {
      try {
        bb.playSound(Lb, Qb, Yb, Vb)
      } catch (Hb) {
        console.error(Hb)
      }
    }
    const OT = {
        capacity: 720,
        perS: 100
      },
      BT = {
        capacity: 320,
        perS: 44
      };
    class hT {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(bb, Lb) {
        this.zone = {
          centre: [...bb.centre],
          r: bb.r,
          band: bb.band ? [bb.band[0], bb.band[1]] : void 0
        }, this.endsAt = Lb
      }
      stop() {
        this.zone = null
      }
      ck(bb, Lb) {
        const {
          baf2FalloutMs: Qb,
          baf2FalloutAt: Yb,
          baf2FalloutR: Vb,
          baf2FalloutY: Hb
        } = bb;
        Qb > 0 && Yb && void 0 !== Vb ? this.start({
          centre: Yb,
          r: Vb,
          band: Hb
        }, Lb + Qb) : this.stop()
      }
      perS(bb, Lb, Qb) {
        const Yb = this.zone;
        if (!Yb) return 0;
        const Vb = this.endsAt - bb;
        return Vb <= 0 ? (this.zone = null, 0) : Yb.band && (Lb[1] < Yb.band[0] || Lb[1] > Yb.band[1]) || Math.hypot(Lb[0] - Yb.centre[0], Lb[2] - Yb.centre[2]) > Yb.r ? 0 : Qb.perS * Math.min(1, Vb / 5e3)
      }
    }
    const tT = [5, 7],
      CT = [24, 8, 24],
      qT = .5,
      uT = 1 / .6,
      cT = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class yT {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rr.isMobile)();
        this.state = new hT, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(bb) {
          return bb ? BT : OT
        }(bb)
      }
      startFallout(bb, Lb) {
        this.state.start(bb, Lb)
      }
      stopFallout() {
        this.state.stop()
      }
      ck(bb) {
        this.state.ck(bb, performance.now())
      }
      onAfterRender(bb, Lb) {
        var Qb;
        const Yb = performance.now(),
          Vb = 0 === this.lastMs ? 0 : Math.min(Yb - this.lastMs, 250) / 1e3;
        this.lastMs = Yb;
        const Hb = this.state.perS(Yb, Lb, this.tier);
        if (Hb <= 0 || !bb.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Hb * Vb, Hb / 4);
        const Sb = Math.floor(this.budget);
        if (Sb < 1) return;
        this.budget -= Sb;
        const rb = this.at;
        rb[0] = Lb[0], rb[1] = Lb[1] + 12, rb[2] = Lb[2];
        const fb = null !== (Qb = this.systems) && void 0 !== Qb ? Qb : this.create(bb, rb),
          mb = this.amounts;
        mb[0] = 0, mb[1] = 0;
        for (let Ab = 0; Ab < Sb; Ab++) mb[Math.random() < .3 ? 1 : 0]++;
        for (let Ab = 0; Ab < fb.length; Ab++) mb[Ab] > 0 && (fb[Ab].moveTo(rb, CT), fb[Ab].emit(mb[Ab]))
      }
      dispose() {
        for (const Lb of null !== (bb = this.systems) && void 0 !== bb ? bb : []) {
          var bb;
          Lb.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(bb, Lb) {
        return this.systems = cT.map((Qb => {
          let {
            rgba: [Yb, Vb, Hb, Sb],
            share: rb
          } = Qb;
          const fb = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * rb),
            minLifeTime: tT[0] / uT,
            maxLifeTime: tT[1] / uT,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [qT, -1, qT],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Yb, Vb, Hb, 0]
            }, {
              timeFraction: .15,
              minColor: [Yb, Vb, Hb, Sb]
            }, {
              timeFraction: .8,
              minColor: [Yb, Vb, Hb, Sb]
            }, {
              timeFraction: 1,
              minColor: [Yb, Vb, Hb, 0]
            }],
            blendMode: mr.g.Standard
          };
          return bb.createParticles(fb, {
            pos: Lb,
            half: CT
          })
        })), this.systems
      }
    }
    const WT = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function DT(bb) {
      const Lb = /\|rot(\d)/.exec(bb);
      return WT[Lb ? Number(Lb[1]) : 1]
    }
    var UT = Qb(740),
      ZT = Qb(42060);
    const nT = new Set(UT.p);

    function vT(bb) {
      if (-2 !== bb.count) return null;
      const Lb = vb(bb.item);
      return null !== Lb && nT.has(Lb) ? Lb : null
    }

    function RT(bb) {
      const {
        width: Lb,
        height: Qb
      } = (0, ZT.e)(bb).hitBoxDimensions;
      return .55 / Math.max(Lb, Qb)
    }

    function dT(bb, Lb, Qb) {
      if (!Qb) return !1;
      const Yb = bb[0] + .5 - Lb[0],
        Vb = bb[1] + .5 - Lb[1],
        Hb = bb[2] + .5 - Lb[2];
      return Yb * Yb + Vb * Vb + Hb * Hb <= 576
    }

    function bk(bb, Lb) {
      return Math.atan2(bb[0], bb[2]) + Math.PI + Lb
    }

    function Lk(bb, Lb) {
      const Qb = 2 * Math.PI;
      return (bb + Qb * Lb / 1e4) % Qb
    }
    class Qk {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = bb, this.now = Lb, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = bb.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(bb, Lb) {
        if (0 === this.farms.size) return;
        const Qb = this.now(),
          Yb = Number.isNaN(this.frameMs) ? 0 : Math.min(Qb - this.frameMs, 100);
        this.frameMs = Qb, Qb - this.checkedMs >= 1e3 && (this.checkedMs = Qb, this.check(bb, Lb));
        for (const Vb of this.farms.values()) Vb.shown && Vb.running && null !== Vb.model && Yb > 0 && (Vb.spin = Lk(Vb.spin, Yb), Vb.model.setPose(Vb.feet, bk(Vb.front, Vb.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const bb of this.farms.values()) this.drop(bb);
        this.farms.clear()
      }
      sync() {
        const bb = new Set;
        for (const Lb of this.labels.list()) {
          const Qb = vT(Lb);
          if (null === Qb) continue;
          bb.add(Lb.key);
          const Yb = this.farms.get(Lb.key);
          if ((null === Yb || void 0 === Yb ? void 0 : Yb.mob) === Qb) continue;
          Yb && this.drop(Yb);
          const [Vb, Hb, Sb] = Lb.pos;
          this.farms.set(Lb.key, {
            pos: Lb.pos,
            feet: [Vb + .5, Hb + 1, Sb + .5],
            mob: Qb,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Lb, Qb] of this.farms) bb.has(Lb) || (this.drop(Qb), this.farms.delete(Lb));
        this.checkedMs = -1 / 0
      }
      check(bb, Lb) {
        for (const Qb of this.farms.values()) {
          const [Yb, Vb, Hb] = Qb.pos, Sb = SG(bb, Qb.pos);
          null !== Sb && NQ(Sb) === cb && dT(Qb.pos, Lb, "Air" === SG(bb, [Yb, Vb + 1, Hb])) ? (Qb.running = Sb.endsWith("|Running"), Qb.front = DT(Sb), null === Qb.model && (Qb.model = bb.createMobModel(Qb.mob, RT(Qb.mob)), null === Qb.model) || (Qb.model.setPose(Qb.feet, bk(Qb.front, Qb.spin)), Qb.shown || (Qb.model.setVisible(!0), Qb.shown = !0))) : (Qb.shown && null !== Qb.model && Qb.model.setVisible(!1), Qb.shown = !1)
        }
      }
      drop(bb) {
        var Lb;
        null === (Lb = bb.model) || void 0 === Lb || Lb.dispose(), bb.model = null, bb.shown = !1
      }
    }
    class Yk {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(bb) {
        var Lb;
        this.island = bb.baf2ColIsland, this.islandSite = (Lb = bb.baf2ColSite) && 8 === Lb.length ? {
          spawnXZ: [Lb[0], Lb[1]],
          coreXZ: [Lb[2], Lb[3]],
          minXZ: [Lb[4], Lb[5]],
          maxXZ: [Lb[6], Lb[7]]
        } : null, this.views = bb.baf2ColList.map((bb => ({
          entry: AL(bb)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(bb) {
        this.status = bb, this.emit()
      }
      onOpen(bb) {
        this.openHeld = bb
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
        return this.views.map((bb => bb.entry))
      }
      entryAtRoot(bb) {
        var Lb;
        return null === (Lb = this.views.find((Lb => {
          let {
            entry: Qb
          } = Lb;
          return Qb.focus[0] === bb[0] && Qb.focus[1] === bb[1] + 1 && Qb.focus[2] === bb[2]
        }))) || void 0 === Lb ? void 0 : Lb.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(bb, Lb) {
        return Ff(this.entries(), bb, Lb)
      }
      lookSource() {
        return {
          handles: bb => QY(bb) >= 0 || YY(bb),
          line: (bb, Lb) => this.lookLine(bb, Lb),
          version: () => this.beamsVersion
        }
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const bb of this.listeners) bb()
      }
    }
    const Vk = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((bb => bb / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((bb => [bb, bb + 1, bb + 2, bb, bb + 2, bb + 3]))
    };

    function Hk(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      let rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const fb = Math.cos(rb),
        mb = Math.sin(rb),
        Ab = bb.positions.length / 3,
        {
          positions: Fb,
          indices: wb
        } = Vk;
      for (let Xb = 0; Xb < Fb.length; Xb += 3) {
        const rb = Fb[Xb] * Vb,
          Ab = Fb[Xb + 2] * Sb;
        bb.positions.push(Lb + rb * fb + Ab * mb, Qb + Fb[Xb + 1] * Hb, Yb - rb * mb + Ab * fb)
      }
      for (const Xb of wb) bb.indices.push(Ab + Xb)
    }

    function Sk(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Lb < 1 ? {
        rgb: bb,
        alpha: Lb
      } : {
        rgb: bb,
        alpha: 1,
        opaque: !0
      }
    }
    class rk {
      constructor(bb, Lb) {
        this.style = bb, this.perSource = Lb, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(bb) {
        this.sources = bb, 0 === bb.length && (this.budget = 0)
      }
      pF(bb, Lb, Qb) {
        const Yb = this.sources.length;
        if (0 !== Yb) {
          var Vb, Hb;
          this.budget = Math.min(this.budget + (Vb = Yb, Hb = this.perSource, Math.min(Vb * Hb, Jf) * Lb), 2);
          for (let Lb = 0; Lb < Yb && this.budget >= 1; Lb++) {
            const Lb = this.sources[this.cursor % Yb];
            this.cursor = (this.cursor + 1) % Yb;
            if (!(Math.max(Math.abs(Lb.x - Qb[0]), Math.abs(Lb.y - Qb[1]), Math.abs(Lb.z - Qb[2])) > 32)) return this.puff(bb, Lb), void this.budget--
          }
        }
      }
      dispose() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.dispose(), this.particles = null, this.sources = []
      }
      puff(bb, Lb) {
        let {
          x: Qb,
          y: Yb,
          z: Vb,
          h: Hb,
          faces: Sb
        } = Lb;
        const rb = function(bb, Lb, Qb, Yb, Vb) {
            const [Hb, Sb, rb] = Vb[Math.floor(Math.random() * Vb.length)], fb = .04, mb = (bb, Lb, Qb) => bb > 0 ? Lb + Qb + fb : bb < 0 ? Lb - fb : Lb + .1, Ab = (bb, Lb, Qb) => bb > 0 ? Lb + Qb + fb : bb < 0 ? Lb - fb : Lb + Qb - .1, Fb = [mb(Hb, bb, 1), mb(Sb, Lb, Yb), mb(rb, Qb, 1)], wb = [Ab(Hb, bb, 1), Ab(Sb, Lb, Yb), Ab(rb, Qb, 1)];
            return {
              pos: [(Fb[0] + wb[0]) / 2, (Fb[1] + wb[1]) / 2, (Fb[2] + wb[2]) / 2],
              half: [(wb[0] - Fb[0]) / 2, (wb[1] - Fb[1]) / 2, (wb[2] - Fb[2]) / 2],
              out: [Hb, Sb, rb]
            }
          }(Qb, Yb, Vb, Hb, Sb),
          {
            style: fb
          } = this,
          mb = this.particles ??= bb.createParticles(QT(fb, Math.ceil(fb.count * Jf * fb.life[1]) + 4), rb);
        mb.moveTo(rb.pos, rb.half);
        const [Ab, Fb, wb] = rb.out, Xb = fb.spread;
        mb.setDirections([Ab - Xb, .6 + Fb, wb - Xb], [Ab + Xb, 1 + Fb, wb + Xb]), mb.emit(fb.count)
      }
    }
    const fk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class mk {
      constructor() {
        this.green = new rk(Kf.green, Pf), this.pink = new rk(Kf.pink, gf), this.colliders = [], this.lastMs = 0
      }
      setSources(bb) {
        this.colliders = bb;
        const Lb = [],
          Qb = [];
        for (const Yb of bb) {
          const [bb, Vb, Hb] = Yb.focus;
          Lb.push({
            x: bb,
            y: Vb - 1,
            z: Hb,
            h: 2,
            faces: fk
          });
          for (let Lb = 0; Lb < 4; Lb++) {
            if (!Yb.live[Lb]) continue;
            const [bb, Vb, Hb] = SY(Yb.focus, Lb, nQ.LASER_D), [Sb, , rb] = HY[Lb], fb = fk.filter((bb => bb[0] !== Sb || bb[2] !== rb || 0 !== bb[1]));
            Qb.push({
              x: bb,
              y: Vb,
              z: Hb,
              h: 1,
              faces: fb
            })
          }
        }
        this.green.setSources(Lb), this.pink.setSources(Qb)
      }
      onAfterRender(bb) {
        const Lb = performance.now(),
          Qb = 0 === this.lastMs ? 0 : Math.min(Lb - this.lastMs, 250) / 1e3;
        if (this.lastMs = Lb, 0 === this.colliders.length || !bb.particlesEnabled()) return;
        const Yb = bb.getCameraPosition();
        this.green.pF(bb, Qb, Yb), this.pink.pF(bb, Qb, Yb)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Ak = 1.04,
      Fk = Sk([1, 120 / 255, 220 / 255]),
      wk = Sk([1, .25, .25], .35);
    class Xk {
      constructor(bb) {
        this.store = bb, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new mk
      }
      onAfterRender(bb) {
        this.store.version() !== this.builtVersion && this.rebuild(bb);
        const Lb = performance.now();
        for (const Qb of this.beams) {
          const Yb = 1 + .35 * Math.sin(Lb / 700 * Math.PI * 2 + Qb.phase);
          bb.setGameMesh(Qb.mesh, {
            scale: [Qb.alongX ? 1 : Yb, Yb, Qb.alongX ? Yb : 1]
          })
        }
        this.glow.onAfterRender(bb)
      }
      dispose(bb) {
        this.clear(bb), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(bb) {
        this.clear(bb), this.builtVersion = this.store.version();
        const Lb = [];
        for (const {
            entry: Qb
          }
          of this.store.colliders()) Qb.on && Qb.live.some(Boolean) && (this.addBeams(bb, Qb), Lb.push(Qb)), Qb.blockers.length > 0 && this.addMarkers(bb, Qb);
        this.glow.setSources(Lb)
      }
      addBeams(bb, Lb) {
        const [Qb, Yb, Vb] = Lb.focus, Hb = zf - .25, Sb = (.25 + zf) / 2;
        for (let rb = 0; rb < 4; rb++) {
          if (!Lb.live[rb]) continue;
          const [fb, , mb] = HY[rb], Ab = 0 !== fb, Fb = {
            positions: [],
            indices: []
          };
          Hk(Fb, 0, 0, 0, Ab ? Hb : .2, .2, Ab ? .2 : Hb);
          const wb = [Qb + .5 + fb * Sb, Yb + .5, Vb + .5 + mb * Sb],
            Xb = bb.createGameMesh(Fb, Fk, wb);
          this.meshes.push(Xb), this.beams.push({
            mesh: Xb,
            alongX: Ab,
            phase: rb * Math.PI / 2
          })
        }
      }
      addMarkers(bb, Lb) {
        const Qb = Lb.blockers[0],
          Yb = {
            positions: [],
            indices: []
          };
        for (const [Vb, Hb, Sb] of Lb.blockers) Hk(Yb, Vb - Qb[0] + .5, Hb - Qb[1] + .5, Sb - Qb[2] + .5, Ak, Ak, Ak);
        this.meshes.push(bb.createGameMesh(Yb, wk, Qb))
      }
      clear(bb) {
        for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
        this.meshes = [], this.beams = []
      }
    }
    const Gk = [.56, .83, 1],
      Tk = [1, .73, .08],
      kk = [1, .25, .25],
      ik = [.85, .85, .85],
      ak = [.3, .45, .6];

    function lk(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Sb = Vb / 2,
        rb = Vb + Hb;
      for (const fb of [-Sb, Sb])
        for (const Vb of [-Sb, Sb]) Hk(bb, Lb, Qb + fb, Yb + Vb, rb, Hb, Hb), Hk(bb, Lb + fb, Qb, Yb + Vb, Hb, rb, Hb), Hk(bb, Lb + fb, Qb + Vb, Yb, Hb, Hb, rb)
    }

    function Nk(bb) {
      return Lb => bb.isBlockInLoadedChunk(Lb[0], Lb[1], Lb[2]) && 0 === bb.getBlockId(Lb[0], Lb[1], Lb[2])
    }

    function sk(bb) {
      return bb.map((bb => {
        let {
          free: Lb,
          blocked: Qb,
          gaps: Yb,
          supports: Vb
        } = bb;
        return `${Lb.join(";")}|${Qb.join(";")}|${Yb.join(";")}|${Vb.join(";")}`
      })).join("/")
    }

    function xk(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Hb = Lb[0],
        Sb = {
          positions: [],
          indices: []
        };
      for (const [rb, fb, mb] of Lb) lk(Sb, rb - Hb[0] + .5, fb - Hb[1] + .5, mb - Hb[2] + .5, Yb, Vb);
      return bb.createGameMesh(Sb, Qb, Hb)
    }
    class zk {
      constructor(bb) {
        this.store = bb, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(bb, Lb, Qb) {
        var Yb;
        const Vb = null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name;
        if (Vb !== RQ && Vb !== vQ) return void("" !== this.shownKey && this.show(bb, "", []));
        const Hb = performance.now();
        if (Hb - this.lastCheckMs >= 200 && (this.lastCheckMs = Hb, Vb === RQ ? this.check(bb, Qb) : this.preview(bb, Qb)), this.pulses.length > 0) {
          const Lb = 1 + .12 * Math.sin(Hb / 1e3 * 1.25 * Math.PI * 2),
            Qb = [Lb, Lb, Lb];
          for (const Yb of this.pulses) bb.setGameMesh(Yb, {
            scale: Qb
          })
        }
      }
      dispose(bb) {
        this.clear(bb), this.shownKey = ""
      }
      check(bb, Lb) {
        const Qb = Nk(bb),
          Yb = [];
        for (const {
            entry: Hb
          }
          of this.store.colliders()) {
          Hb.focus.every(((bb, Qb) => Math.abs(bb + .5 - Lb[Qb]) <= nQ.GHOST_REACH)) && Yb.push(xf(Hb, Qb))
        }
        const Vb = sk(Yb);
        Vb !== this.shownKey && this.show(bb, Vb, Yb)
      }
      preview(bb, Lb) {
        const Qb = bb.getTargetedBlock(),
          Yb = Qb ? [Qb.fk[0], Qb.fk[1], Qb.fk[2]] : null,
          Vb = null !== Yb && Yb.every(((bb, Qb) => Math.abs(bb + .5 - Lb[Qb]) <= 8)),
          Hb = this.store.site(),
          Sb = Vb && Hb ? function(bb, Lb, Qb) {
            const Yb = VY(bb);
            if (!Yb.every(Lb)) return null;
            const Vb = mY(bb, Qb);
            return {
              column: Yb,
              spots: xf({
                focus: Yb[1],
                lasers: [!1, !1, !1, !1],
                open: Vb,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Lb),
              fits: Vb.filter(Boolean).length >= nQ.MIN_SPOTS
            }
          }(Yb, Nk(bb), Hb) : null,
          rb = Sb ? [Sb.spots] : [],
          fb = Sb ? `preview ${Yb.join(",")}|${Sb.fits}|${sk(rb)}` : "";
        var mb, Ab;
        fb !== this.shownKey && this.show(bb, fb, rb, null !== (mb = null === Sb || void 0 === Sb ? void 0 : Sb.column) && void 0 !== mb ? mb : [], null === (Ab = null === Sb || void 0 === Sb ? void 0 : Sb.fits) || void 0 === Ab || Ab)
      }
      show(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(bb), this.shownKey = Lb, Yb.length > 0 && this.meshes.push(xk(bb, Yb, Sk(Vb ? ik : kk)));
        for (const {
            free: Hb,
            blocked: Sb,
            gaps: rb,
            supports: fb
          }
          of Qb) {
          for (const [Lb, Qb, Yb] of Hb) {
            const Vb = {
              positions: [],
              indices: []
            };
            lk(Vb, 0, 0, 0);
            const Hb = bb.createGameMesh(Vb, Sk(Gk), [Lb + .5, Qb + .5, Yb + .5]);
            this.meshes.push(Hb), this.pulses.push(Hb)
          }
          Sb.length > 0 && this.meshes.push(xk(bb, Sb, Sk(Tk))), rb.length > 0 && this.meshes.push(xk(bb, rb, Sk(kk), 1.06, .07)), fb.length > 0 && this.meshes.push(xk(bb, fb, Sk(ak)))
        }
      }
      clear(bb) {
        for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
        this.meshes = [], this.pulses = []
      }
    }
    class Pk {
      constructor() {
        this.stored = new Map, this.zA = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(bb) {
        if (!bb.baf2TermOpen) return !1;
        bb.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Lb, Qb] of bb.baf2TermItems) Qb > 0 ? this.stored.set(Lb, Qb) : this.stored.delete(Lb);
        if (bb.baf2TermHeld && (this.zA = new Map(bb.baf2TermHeld)), this.pending = this.pending.filter((Lb => Lb.seq > bb.baf2TermAcked)), this.silos = bb.baf2TermSilos, this.readOnly = bb.baf2TermReadOnly, this.pocket = !0 === bb.baf2TermPocket, bb.baf2TermReset) this.resort();
        else {
          const bb = new Set(this.order);
          for (const Lb of this.stored.keys()) bb.has(Lb) || this.order.push(Lb)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((bb, Lb) => this.amount(Lb) - this.amount(bb) || bb.localeCompare(Lb))), this.changed()
      }
      take(bb, Lb) {
        const Qb = rL(bb, this.amount(Lb));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Lb,
          amount: Qb,
          put: !1
        }), this.recents = [Lb, ...this.recents.filter((bb => bb !== Lb))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: bb,
          baf2TerminalItem: Lb
        }
      }
      put(bb, Lb) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Lb,
          amount: rL(bb, this.heldAmount(Lb)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: bb,
          baf2TerminalItem: Lb
        }
      }
      putAll() {
        this.seq++;
        for (const bb of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: bb,
          amount: this.heldAmount(bb),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(bb) {
        var Lb;
        let Qb = null !== (Lb = this.stored.get(bb)) && void 0 !== Lb ? Lb : 0;
        for (const Yb of this.pending) Yb.item === bb && (Qb += Yb.put ? Yb.amount : -Yb.amount);
        return Math.max(0, Qb)
      }
      heldAmount(bb) {
        var Lb;
        let Qb = null !== (Lb = this.zA.get(bb)) && void 0 !== Lb ? Lb : 0;
        for (const Yb of this.pending) Yb.put && Yb.item === bb && (Qb -= Yb.amount);
        return Math.max(0, Qb)
      }
      heldItems() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Lb => Lb === bb || this.heldAmount(Lb) > 0))
      }
      items() {
        return this.order.filter((bb => this.amount(bb) > 0))
      }
      recent() {
        return this.recents.filter((bb => this.amount(bb) > 0))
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
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      changed() {
        this.version++;
        for (const bb of this.listeners) bb()
      }
    }
    var gk = Qb(41995);
    const Jk = {
      isBlock: bb => void 0 !== eb.f[bb],
      harvestType: bb => {
        var Lb;
        return null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.harvestType
      },
      harvestLevel: bb => {
        var Lb;
        return null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.harvestLevel
      },
      dropsNothing: bb => {
        var Lb;
        return null === (null === (Lb = eb.f[bb]) || void 0 === Lb ? void 0 : Lb.drops)
      },
      displayName: bb => {
        var Lb;
        return null === (Lb = gS.n[bb]) || void 0 === Lb ? void 0 : Lb.displayName
      },
      description: bb => {
        var Lb;
        return null === (Lb = gS.n[bb]) || void 0 === Lb ? void 0 : Lb.description
      },
      harvests: bb => {
        var Lb;
        return null === (Lb = gS.n[bb]) || void 0 === Lb ? void 0 : Lb.harvests
      },
      level: bb => {
        var Lb;
        return null === (Lb = gS.n[bb]) || void 0 === Lb ? void 0 : Lb.level
      }
    };

    function ek(bb, Lb, Qb) {
      return function(bb, Lb, Qb, Yb) {
        var Vb, Hb;
        const Sb = Lb.split("|")[0],
          rb = bb.isBlock(Lb) ? Lb : bb.isBlock(Sb) ? Sb : null;
        if (null === rb || "rock" !== bb.harvestType(rb) || bb.dropsNothing(rb) && !gY.has(Sb)) return null;
        const fb = Qb && "rock" === bb.harvests(Qb) ? null !== (Vb = bb.level(Qb)) && void 0 !== Vb ? Vb : 0 : null,
          mb = null !== (Hb = null !== Yb && void 0 !== Yb ? Yb : bb.harvestLevel(rb)) && void 0 !== Hb ? Hb : 0;
        return (null !== fb ? mb <= fb : 0 === bb.harvestLevel(rb)) ? null : kY(bb, mb)
      }(Jk, bb, Lb, Qb)
    }

    function Kk(bb, Lb) {
      return function(bb, Lb, Qb) {
        if (Lb === TY[0]) return [(0, ub._d)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, ub.G.whiteUiText)];
        const Yb = Qb.split("|")[0],
          Vb = bb.isBlock(Yb) ? bb.displayName(Yb) : void 0,
          Hb = "string" === typeof Vb ? Vb : Vb && "translationKey" in Vb ? `$t(${Vb.translationKey})` : Yb;
        return [(0, ub._d)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Hb
          }
        }, ub.G.whiteUiText), (0, ub._d)({
          translationKey: `item:${(0,ub.xe)(Lb)}`
        }, ub.G.yellowUiText)]
      }(Jk, bb, Lb)
    }
    const pk = "buildAFactory2Game:";
    const Mk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jk(bb) {
      return bb.endsWith(" Ore")
    }
    const Ik = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Ek = [],
      Ok = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Ik,
        plan: null,
        atomic: Ek
      },
      Bk = "buildAFactory2Game:",
      hk = new Set(["Splitter", "Sorting Gate"]),
      tk = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Ck {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = bb, this.planAt = Lb, this.tierOf = Qb, this.wA = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.zA = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Ok, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(bb, Lb, Qb) {
        var Yb, Vb, Hb;
        let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const rb = null !== (Yb = null === (Vb = bb.UHb(Lb)) || void 0 === Vb ? void 0 : Vb.name) && void 0 !== Yb ? Yb : null,
          fb = bb.isPlayerCrouching(Lb),
          mb = 0 === Qb ? null : this.resolve(bb, Qb),
          Ab = null !== mb && null !== Sb && hk.has(mb.rootName) && function(bb, Lb) {
            return tk.some((Qb => {
              let [Yb, Vb] = Qb;
              const Hb = bb.getBlockId(Lb[0] + Yb, Lb[1], Lb[2] + Vb);
              return 0 !== Hb && "Express Belt" === bb.getMetaInfo(Hb).rootName
            }))
          }(bb, Sb),
          Fb = this.updatePlan(0 === Qb ? null : Sb),
          wb = this.tierOf(),
          Xb = null === Sb ? null : (0, gk.h)(Qb),
          Gb = null !== Xb && null !== Sb && (0, gk.k)(function(bb) {
            return (Lb, Qb, Yb) => bb.getBlockId(Lb, Qb, Yb)
          }(bb), Sb[0], Sb[1], Sb[2], Xb),
          Tb = this.readAfloat(bb, Qb, Sb);
        if (Qb === this.wA && Gb === this.missesMaker && Tb === this.afloat && rb === this.zA && fb === this.crouching && Ab === this.express && wb === this.tier && !Fb && (!this.targetsLive || !this.liveMoved(Sb))) return;
        this.wA = Qb, this.missesMaker = Gb, this.afloat = Tb, this.zA = rb, this.crouching = fb, this.express = Ab;
        const kb = Ab && mb ? function(bb) {
          if (null === bb.info) return null;
          return bb.express ??= {
            ...bb.info,
            detail: `${Bk}lookKeepsUpExpress`,
            detailItem: null
          }, bb.express
        }(mb) : null !== mb && Gb && null !== Xb ? this.besideMaker(mb, Qb, Xb) : null !== mb && Tb ? this.hanging(mb) : null !== (Hb = null === mb || void 0 === mb ? void 0 : mb.info) && void 0 !== Hb ? Hb : null;
        this.tier = wb;
        const ib = mb && kb ? function(bb, Lb) {
          var Qb, Yb;
          const Vb = eb.f[bb];
          if (!bb.endsWith(" Ore") || "rock" !== (null === Vb || void 0 === Vb ? void 0 : Vb.harvestType) || 0 === Vb.harvestLevel) return null;
          const Hb = null !== (Qb = Vb.harvestLevel) && void 0 !== Qb ? Qb : 0,
            Sb = Lb ? gS.n[Lb] : void 0;
          if ("rock" === (null === Sb || void 0 === Sb ? void 0 : Sb.harvests) && (null !== (Yb = Sb.level) && void 0 !== Yb ? Yb : 0) >= Hb) return null;
          const rb = (fb = Hb, kY(Jk, fb));
          var fb;
          if (null === rb) return null;
          const mb = (0, tV.d)(rb),
            Ab = /^[AEIOU]/.test(rb) ? "An" : "";
          if ("rock" === (null === Sb || void 0 === Sb ? void 0 : Sb.harvests) && Lb) return {
            key: `${Bk}lookToolTooWeak${Ab}`,
            zA: (0, tV.d)(Lb),
            needed: mb
          };
          return {
            key: rb === TY[0] ? `${Bk}lookNeedAnyPickaxe` : `${Bk}lookNeedPickaxe${Ab}`,
            zA: null,
            needed: mb
          }
        }(mb.rootName, rb) : null;
        this.targetsLive = !0 === (null === mb || void 0 === mb ? void 0 : mb.live) && null !== Sb;
        let ab = null;
        this.targetsLive && mb && Sb && this.live && (this.livePos[0] = Sb[0], this.livePos[1] = Sb[1], this.livePos[2] = Sb[2], this.liveVersion = this.live.version(), ab = this.live.line(mb.rootName, Sb));
        const lb = null === kb ? Ik : function(bb, Lb, Qb) {
            const Yb = function(bb, Lb, Qb) {
              const Yb = xQ(bb);
              if (null === Yb) return null;
              const Vb = `${pk}lookPortMode_${Yb}`,
                Hb = KY(Lb);
              if (Hb && Qb) return {
                mode: null,
                detail: Vb,
                next: `${pk}lookWrenchPickUp`,
                nextState: null
              };
              const Sb = zQ(bb),
                rb = null === Sb ? null : xQ(Sb);
              return null === rb ? {
                mode: null,
                detail: Vb,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Vb,
                next: Hb ? `${pk}lookWrenchNext` : `${pk}lookPortWrench`,
                nextState: `${pk}lookPortState_${rb}`
              }
            }(bb, Lb, Qb);
            if (null !== Yb) return Yb;
            const Vb = cY(bb, Lb, Qb);
            return null === Vb.mode && null === Vb.next ? Ik : Vb
          }(bb.blockIdToBlockName(Qb), rb, fb),
          Nb = this.plan,
          sb = mb && kb ? this.rowsOf(mb.rootName, wb) : Ek,
          xb = this.snapshot;
        if (!(null === kb ? !xb.visible : xb.visible && kb === xb.info && (zb = ib, Pb = xb.tool, zb === Pb || null !== zb && null !== Pb && zb.key === Pb.key && zb.zA === Pb.zA && zb.needed === Pb.needed) && function(bb, Lb) {
            return bb === Lb || null !== bb && null !== Lb && bb.key === Lb.key && JSON.stringify([bb.params, bb.keys]) === JSON.stringify([Lb.params, Lb.keys])
          }(ab, xb.live) && function(bb, Lb) {
            return bb.mode === Lb.mode && bb.detail === Lb.detail && bb.next === Lb.next && bb.nextState === Lb.nextState
          }(lb, xb.wrench) && iG(Nb, xb.plan) && sb === xb.atomic)) {
          var zb, Pb;
          this.snapshot = null === kb ? {
            ...xb,
            visible: !1
          } : {
            info: kb,
            visible: !0,
            tool: ib,
            live: ab,
            wrench: lb,
            plan: Nb,
            atomic: sb
          };
          for (const bb of this.listeners) bb()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Ok, this.wA = 0, this.zA = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(bb, Lb, Qb) {
        if (null === Qb || 0 === Lb || !rb() || !jk(this.resolve(bb, Lb).rootName)) return !1;
        const Yb = `${Qb[0]},${Qb[1]},${Qb[2]},${Lb}`,
          Vb = performance.now();
        return Yb === this.afloatKey && Vb - this.afloatAt < qk ? this.afloat : (this.afloatKey = Yb, this.afloatAt = Vb, function(bb, Lb) {
          for (const [Qb, Yb, Vb] of Mk) {
            const Hb = Lb(bb[0] + Qb, bb[1] + Yb, bb[2] + Vb);
            if (void 0 === Hb || null !== Hb && !jk(Hb)) return !1
          }
          return !0
        }(Qb, ((Lb, Qb, Yb) => function(bb, Lb, Qb, Yb) {
          if (!bb.isBlockInLoadedChunk(Lb, Qb, Yb)) return;
          const Vb = bb.getBlockId(Lb, Qb, Yb);
          return 0 === Vb ? null : bb.getMetaInfo(Vb).rootName
        }(bb, Lb, Qb, Yb))))
      }
      liveMoved(bb) {
        var Lb;
        const {
          livePos: Qb
        } = this;
        return null === bb || bb[0] !== Qb[0] || bb[1] !== Qb[1] || bb[2] !== Qb[2] || (null === (Lb = this.live) || void 0 === Lb ? void 0 : Lb.version()) !== this.liveVersion
      }
      updatePlan(bb) {
        const Lb = null === bb ? "" : bb.join(","),
          Qb = performance.now();
        if (Lb === this.planPos && Qb - this.planMs < 250) return !1;
        this.planPos = Lb, this.planMs = Qb;
        const Yb = null === bb ? null : this.planAt([bb[0], bb[1], bb[2]]),
          Vb = !iG(Yb, this.plan);
        return this.plan = Yb, Vb
      }
      besideMaker(bb, Lb, Qb) {
        let {
          info: Yb
        } = bb;
        if (null === Yb) return null;
        let Vb = this.besideMakerById.get(Lb);
        if (void 0 === Vb) {
          const bb = "cryo" === Qb ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Vb = {
            ...Yb,
            detail: `${Bk}${bb}`,
            detailItem: null
          }, this.besideMakerById.set(Lb, Vb)
        }
        return Vb
      }
      hanging(bb) {
        let {
          info: Lb,
          rootName: Qb
        } = bb;
        if (null === Lb) return null;
        let Yb = this.afloatByRoot.get(Qb);
        return void 0 === Yb && (Yb = {
          ...Lb,
          detail: `${Bk}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Qb, Yb)), Yb
      }
      rowsOf(bb, Lb) {
        if (null === Lb) return Ek;
        const Qb = `${bb}|${Lb}`;
        let Yb = this.rowsByKey.get(Qb);
        if (void 0 === Yb) {
          const Vb = function(bb, Lb) {
            var Qb;
            if (!(bb in zL)) return [];
            const Yb = null !== (Qb = PL[bb]) && void 0 !== Qb ? Qb : [],
              Vb = new Map;
            for (const Sb of sH(bb, Lb))
              if ((Yb.includes(Sb) || NH(Sb.output) && aH(Sb.output) > YL(bb)) && aH(Sb.output) <= Lb) {
                var Hb;
                const bb = null !== (Hb = Vb.get(Sb.output)) && void 0 !== Hb ? Hb : [];
                bb.push(Sb.input), Vb.set(Sb.output, bb)
              } return zH([...Vb], (bb => {
              let [Lb] = bb;
              return -aH(Lb)
            })).map((bb => {
              let [Lb, Qb] = bb;
              return {
                output: Lb,
                inputs: Qb
              }
            }))
          }(bb, Lb);
          Yb = Vb.length > 0 ? Vb : Ek, this.rowsByKey.set(Qb, Yb)
        }
        return Yb
      }
      resolve(bb, Lb) {
        const {
          rootId: Qb,
          rootName: Yb
        } = bb.getMetaInfo(Lb), Vb = (0, VQ.k)(Yb) ? Lb : Qb;
        let Hb = this.byRootId.get(Vb);
        const Sb = rb();
        if (void 0 === Hb || Hb.nuclear !== Sb) {
          var fb;
          const Qb = function(bb) {
            return zY(Jk, bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb)
          }(Yb, bb.blockIdToBlockName(Lb));
          Hb = {
            info: Qb,
            rootName: Yb,
            live: null !== Qb && !0 === (null === (fb = this.live) || void 0 === fb ? void 0 : fb.handles(Yb)),
            nuclear: Sb
          }, this.byRootId.set(Vb, Hb)
        }
        return Hb
      }
    }
    const qk = 500;
    const uk = (0, Yb.memo)((function(bb) {
        var Lb, Qb;
        let {
          store: Vb
        } = bb;
        const {
          t: Hb
        } = (0, FV.F)(), [Sb, rb] = (0, Yb.useState)((() => Vb.get()));
        (0, Yb.useEffect)((() => (rb(Vb.get()), Vb.subscribe((() => {
          rb(Vb.get())
        })))), [Vb]);
        const {
          openInGameMenuName: fb,
          openEverythingMenuName: mb,
          isTouchScreen: Ab
        } = (0, VV.m)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Fb,
          tool: wb,
          live: Xb,
          wrench: Gb,
          atomic: Tb
        } = Sb, kb = Sb.visible && null === fb && null === mb;
        if (null === Fb) return null;
        const ib = null !== Gb.detail ? Hb(Gb.detail) : null !== (Lb = Sb.plan) && void 0 !== Lb && Lb.ctrl ? Hb("buildAFactory2Game:lookPlanCtrl") : null !== Fb.detail ? Hb(Fb.detail, null === Fb.detailItem ? void 0 : {
          item: Hb(Fb.detailItem)
        }) : null;
        return (0, HH.jsxs)("div", {
          className: rV()("Baf2LookTarget", {
            Visible: kb
          }),
          "aria-hidden": !kb,
          children: [(0, HH.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Hb(Fb.name)
          }), null !== Sb.plan && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Hb(Sb.plan.key, {
              kind: Hb(Sb.plan.kindKey),
              w: String(Sb.plan.w),
              h: String(Sb.plan.h),
              d: String(Sb.plan.d),
              count: String(Sb.plan.count)
            })
          }), void 0 !== (null === (Qb = Sb.plan) || void 0 === Qb ? void 0 : Qb.why) && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Hb(Sb.plan.why)
          }), null !== Gb.mode && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Hb(Gb.mode)
          }), null !== wb ? (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Hb(wb.key, {
              item: Hb(wb.needed),
              zA: null === wb.zA ? "" : Hb(wb.zA)
            })
          }) : null !== Xb ? (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Hb(Xb.key, pf(Hb, Xb))
          }) : null !== ib && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ib
          }), Tb.length > 0 && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Hb("buildAFactory2Game:lookAtomicRecipes", {
              list: Tb.map((bb => {
                let {
                  output: Lb,
                  inputs: Qb
                } = bb;
                const Yb = Qb.length > 1 ? ` ${Hb("buildAFactory2Game:recipeMore",{count:String(Qb.length-1)})}` : "";
                return `${Hb((0,tV.d)(Qb[0]))}${Yb} \u2192 ${Hb((0,tV.d)(Lb))}`
              })).join(", ")
            })
          }), null !== Gb.next && (0, HH.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Hb(Gb.next, {
              state: null === Gb.nextState ? "" : Hb(Gb.nextState),
              use: Hb(Ab ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      ck = [],
      yk = [
        [0, -1, 0]
      ];

    function Wk(bb) {
      const Lb = [bb];
      for (let Qb = 1; Qb <= 4; Qb++) Qb > 1 && Lb.push(`${bb}|meta|rot${Qb}`), Lb.push(`${bb}|meta|rot${Qb}|Running`);
      return Lb
    }

    function Dk(bb, Lb) {
      return [Math.floor(bb[0] / Lb), Math.floor(bb[1] / Lb), Math.floor(bb[2] / Lb)]
    }

    function Uk(bb, Lb, Qb) {
      return `${bb},${Lb},${Qb}`
    }

    function Zk(bb) {
      const Lb = bb.split("|")[0];
      if (!dL(Lb)) return ck;
      const Qb = zL[Lb];
      if (yL(Qb)) return yk;
      const Yb = DT(bb);
      return WL(Qb) ? [
        [-Yb[0], -Yb[1], -Yb[2]]
      ] : fV(Qb) ? function(bb, Lb) {
        const Qb = bb[0] - 2 * Lb[0],
          Yb = bb[2] - 2 * Lb[2],
          Vb = [];
        for (let Hb = -1; Hb <= 1; Hb++)
          for (let Lb = -1; Lb <= 1; Lb++) Vb.push([Qb + Hb, bb[1], Yb + Lb]);
        return Vb
      }([0, 0, 0], Yb) : ck
    }
    const nk = [.5, .5, .5],
      vk = [.2, .8, .3],
      Rk = [.45, 1, .5];
    class dk {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(bb) {
        this.indexed = !0;
        for (const Lb of iL)
          for (const Qb of Wk(Lb)) {
            const Lb = bb.blockNameToBlockId(Qb, !0),
              Yb = Zk(Qb);
            null !== Lb && Yb.length > 0 && (this.offsetsList.push(Yb), this.offsetsIndexById[Lb] = this.offsetsList.length)
          }
      }
      onAfterRender(bb, Lb) {
        this.indexed || this.index(bb);
        const Qb = performance.now();
        if (Qb - this.lastCheckMs < 100) return;
        this.lastCheckMs = Qb, this.checks++;
        const Yb = qX.f.aF,
          [Vb, Hb, Sb] = Dk(Lb, Yb);
        let rb = !1;
        const fb = [];
        let mb = 0;
        for (let Ab = Vb - 2; Ab <= Vb + 2; Ab++)
          for (let Lb = Hb - 1; Lb <= Hb + 1; Lb++)
            for (let Vb = Sb - 2; Vb <= Sb + 2; Vb++) {
              const Hb = mb++,
                Sb = Uk(Ab, Lb, Vb),
                Fb = bb.getChunkVersion(Ab, Lb, Vb);
              let wb = this.chunks.get(Sb);
              null !== Fb ? (wb || (wb = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Sb, wb)), wb.seenAt = this.checks, wb.checkedVersion !== Fb && (wb.checkedVersion = Fb, rb = !0), wb.scannedVersion !== Fb && Qb - wb.scannedAt >= 500 && fb.push({
                slot: Hb,
                entry: wb,
                origin: [Ab * Yb, Lb * Yb, Vb * Yb]
              })) : (rb ||= void 0 !== wb, this.chunks.delete(Sb))
            }
        this.scanDue(bb, fb) && (rb = !0);
        for (const [Ab, Fb] of this.chunks) Fb.seenAt !== this.checks && (rb ||= Fb.machines.length > 0, this.chunks.delete(Ab));
        for (const Ab of this.chunks.values())
          for (const [Lb, Qb, Yb] of Ab.cellChunks)(Math.abs(Lb - Vb) > 2 || Math.abs(Qb - Hb) > 1 || Math.abs(Yb - Sb) > 2) && this.watchCellChunk(bb, Lb, Qb, Yb) && (rb = !0);
        for (const [Ab, Fb] of this.cellChunks) Fb.seenAt !== this.checks && this.cellChunks.delete(Ab);
        rb && this.refresh(bb)
      }
      dispose(bb) {
        this.clearMeshes(bb), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(bb, Lb) {
        const Qb = Math.max(Lb.findIndex((bb => {
          let {
            slot: Lb
          } = bb;
          return Lb >= this.scanFrom
        })), 0);
        let Yb = 96;
        for (let Vb = 0; Vb < Lb.length; Vb++) {
          const {
            slot: Hb,
            entry: Sb,
            origin: rb
          } = Lb[(Qb + Vb) % Lb.length];
          if (Yb -= this.scan(bb, Sb, rb), Yb <= 0) {
            this.scanFrom = Hb + 1;
            break
          }
        }
        return Lb.length > 0
      }
      scan(bb, Lb, Qb) {
        let [Yb, Vb, Hb] = Qb;
        const Sb = qX.f.aF,
          rb = this.hits;
        rb.length = 0;
        const fb = bb.scanBlocks(Yb, Vb, Hb, Yb + Sb, Vb + Sb, Hb + Sb, this.offsetsIndexById, rb),
          mb = [];
        for (let Ab = 0; Ab < rb.length; Ab += 4) mb.push({
          pos: [rb[Ab], rb[Ab + 1], rb[Ab + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[rb[Ab + 3]] - 1]
        });
        return Lb.machines = mb, Lb.cellChunks = function(bb, Lb) {
          const Qb = new Set,
            Yb = [];
          for (const {
              pos: Vb,
              offsets: Hb
            }
            of bb)
            for (const [bb, Sb, rb] of Hb) {
              const Hb = Dk([Vb[0] + bb, Vb[1] + Sb, Vb[2] + rb], Lb),
                fb = Uk(...Hb);
              Qb.has(fb) || (Qb.add(fb), Yb.push(Hb))
            }
          return Yb
        }(mb, Sb), Lb.scannedVersion = Lb.checkedVersion, Lb.scannedAt = performance.now(), Math.max(fb, 1)
      }
      watchCellChunk(bb, Lb, Qb, Yb) {
        const Vb = Uk(Lb, Qb, Yb),
          Hb = bb.getChunkVersion(Lb, Qb, Yb),
          Sb = this.cellChunks.get(Vb);
        return null === Hb ? this.cellChunks.delete(Vb) : (null === Sb || void 0 === Sb ? void 0 : Sb.version) === Hb ? (Sb.seenAt = this.checks, !1) : (this.cellChunks.set(Vb, {
          version: Hb,
          seenAt: this.checks
        }), !0)
      }
      refresh(bb) {
        const Lb = function(bb, Lb) {
            const Qb = new Set,
              Yb = [];
            for (const {
                pos: Vb,
                offsets: Hb
              }
              of bb)
              for (const [bb, Sb, rb] of Hb) {
                const Hb = Vb[0] + bb,
                  fb = Vb[1] + Sb,
                  mb = Vb[2] + rb,
                  Ab = `${Hb},${fb},${mb}`;
                Qb.has(Ab) || (Qb.add(Ab), Lb(Hb, fb, mb) && Yb.push([Hb, fb, mb]))
              }
            return Yb
          }([...this.chunks.values()].flatMap((bb => bb.machines)), ((Lb, Qb, Yb) => bb.isBlockInLoadedChunk(Lb, Qb, Yb) && 0 === bb.getBlockId(Lb, Qb, Yb))),
          Qb = Lb.join(";");
        Qb !== this.shownKey && (this.shownKey = Qb, this.clearMeshes(bb), Lb.length > 0 && (this.meshes = [this.build(bb, Lb, !1), this.build(bb, Lb, !0)]))
      }
      build(bb, Lb, Qb) {
        const Yb = Lb[0],
          Vb = [],
          Hb = [];
        for (const [Sb, rb, fb] of Lb)(0, uX.f)(Vb, Hb, [Sb - Yb[0] + .5, rb - Yb[1] + .5, fb - Yb[2] + .5], nk, Qb);
        return bb.createGameMesh({
          positions: Vb,
          indices: Hb
        }, {
          rgb: Qb ? Rk : vk,
          alpha: .4
        }, Yb)
      }
      clearMeshes(bb) {
        for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
        this.meshes = []
      }
    }
    const bi = 1 / .6,
      Li = 200,
      Qi = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Yi = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Vi = 2 * Math.PI / 3;
    class Hi {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Qi;
        this.style = bb, this.particles = null, this.points = new Float32Array(800), this.budget = Li, this.lastMs = 0
      }
      static blade() {
        return new Hi(Yi)
      }
      ck(bb, Lb) {
        const Qb = Math.min(Lb.arcStruck, Lb.arcPoints.length);
        this.draw(bb, [Lb.arcFrom, ...Lb.arcPoints], Lb.arcPoints.slice(0, Qb))
      }
      onBlade(bb, Lb) {
        const [Qb, Yb, Vb] = Lb.bladeCentre, [Hb, Sb] = Lb.bladeFacing, rb = Qb - 1.5 * Hb, fb = Vb - 1.5 * Sb, mb = Math.atan2(Sb, Hb), Ab = [];
        for (let Fb = 0; Fb <= 8; Fb++) {
          const bb = mb - Vi / 2 + Vi * Fb / 8;
          Ab.push([rb + 2.5 * Math.cos(bb), Yb, fb + 2.5 * Math.sin(bb)])
        }
        this.draw(bb, Ab, Lb.bladeStruck)
      }
      dispose() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.stop(), this.particles = null
      }
      draw(bb, Lb, Qb) {
        if (!bb.particlesEnabled() || Lb.length < 2) return;
        const Yb = performance.now();
        this.budget = Math.min(Li, this.budget + (Yb - this.lastMs) / 1e3 * Li), this.lastMs = Yb;
        const Vb = [];
        let Hb = 0,
          Sb = Lb[0];
        for (const ib of Lb.slice(1)) {
          const bb = Math.min(48, Math.round(Math.hypot(ib[0] - Sb[0], ib[1] - Sb[1], ib[2] - Sb[2]) * this.style.perBlock));
          Vb.push([Sb, ib, bb]), Hb += bb, Sb = ib
        }
        const rb = Qb.length;
        Hb += 10 * rb;
        const fb = Hb > this.budget ? this.budget / Hb : 1;
        if (0 === Hb || fb * Hb < 1) return;
        const mb = Lb[0],
          [Ab, Fb, wb] = mb,
          Xb = this.points;
        let Gb = 0;
        const Tb = (bb, Lb, Qb, Yb) => {
          const Vb = 4 * Gb;
          Xb[Vb] = bb - Ab, Xb[Vb + 1] = Lb - Fb, Xb[Vb + 2] = Qb - wb, Xb[Vb + 3] = Yb, Gb++
        };
        Vb.forEach(((bb, Lb) => {
          let [Qb, Yb, Vb] = bb;
          const Hb = Math.min(Math.floor(Vb * fb), Li - Gb),
            Sb = Math.hypot(Yb[0] - Qb[0], Yb[1] - Qb[1], Yb[2] - Qb[2]),
            rb = 0 === Lb && Sb > 0 ? Math.min(.5, .1 * Sb) / Sb : 0;
          for (let fb = 0; fb < Hb; fb++) {
            const bb = rb + (fb + .5) / Hb * (1 - rb);
            Tb(Qb[0] + (Yb[0] - Qb[0]) * bb, Qb[1] + (Yb[1] - Qb[1]) * bb, Qb[2] + (Yb[2] - Qb[2]) * bb, .15)
          }
        }));
        const kb = Math.floor(10 * fb);
        for (let ib = 0; ib < rb; ib++) {
          const [bb, Lb, Yb] = Qb[ib];
          for (let Qb = 0; Qb < kb && Gb < Li; Qb++) Tb(bb, Lb, Yb, 2.5)
        }
        this.budget -= Gb, this.particles ??= bb.createParticles(function(bb) {
          const [Lb, Qb] = bb.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: bb.life[0] / bi,
            maxLifeTime: bb.life[1] / bi,
            minSize: bb.size[0],
            maxSize: bb.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lb[0], Lb[1], Lb[2], 1],
              maxColor: [Qb[0], Qb[1], Qb[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Lb[0], Lb[1], Lb[2], 0],
              maxColor: [Qb[0], Qb[1], Qb[2], 0]
            }],
            blendMode: mr.g.Add
          }
        }(this.style), {
          pos: mb
        }), this.particles.emitPoints(mb, Xb, Gb)
      }
    }
    const Si = new Set(["Sky Spring"]);

    function ri(bb, Lb, Qb) {
      const Yb = bb.split("|")[0];
      return "Air" !== Lb || Qb || ! function(bb) {
        const Lb = bb.split("|")[0];
        return void 0 !== nL[Lb] || Si.has(Lb)
      }(Yb) ? null : bb
    }
    class fi {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(bb) {
        const Lb = bb - this.lastTapAt >= 300;
        return this.lastTapAt = bb, Lb
      }
    }
    class mi {
      constructor() {
        this.presses = new fi, this.predicted = null
      }
      tap(bb, Lb) {
        const Qb = this.presses.isNewPress(Lb);
        return Qb && (this.predicted = {
          station: bb,
          at: Lb
        }), Qb
      }
      consumeServerOpen(bb, Lb) {
        const Qb = this.predicted;
        return !(null === Qb || Qb.station !== bb || Lb - Qb.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Ai {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(bb, Lb) {
        return bb && (this.thrustAt = Lb), Lb - this.thrustAt < 200
      }
    }
    const Fi = [.1, .05, .1],
      wi = {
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
        blendMode: mr.g.OneOne
      };
    class Xi {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Ai, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      ck(bb, Lb) {
        for (const [Qb, Yb] of Lb.baf2JetFlames) bb.isLocalPlayer(Qb) || (Yb ? this.lit.add(Qb) : this.lit.delete(Qb))
      }
      onAfterRender(bb, Lb) {
        const Qb = performance.now(),
          Yb = this.hold.lit(this.selfThrusting(bb, Lb), Qb);
        for (const [Vb, Hb] of this.flames)(Vb === Lb ? Yb : this.lit.has(Vb)) || this.setEmitting(Hb, !1), Vb === Lb || bb.getPositionView(Vb) ? !Hb.emitting && Qb - Hb.offAt >= 1300 && (Hb.particles.stop(), this.flames.delete(Vb)) : (Hb.particles.dispose(), this.flames.delete(Vb), this.lit.delete(Vb));
        Yb && this.draw(bb, Lb, Lb);
        for (const Vb of this.lit) this.draw(bb, Lb, Vb)
      }
      dispose() {
        for (const bb of this.flames.values()) bb.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(bb, Lb) {
        var Qb;
        const Yb = bb.getLocalPlayerMovement();
        return !!Yb && (null !== (Vb = {
          option: null !== (Qb = bb.getClientOption(Lb, "jumpHoldThrust")) && void 0 !== Qb ? Qb : null,
          jumping: Yb.jumpHeld,
          onGround: Yb.onGround,
          alive: bb.isAlive(Lb)
        }).option && Vb.option.maxUpSpeed >= 0 && Vb.jumping && !Vb.onGround && Vb.alive);
        var Vb
      }
      draw(bb, Lb, Qb) {
        var Yb, Vb;
        const Hb = this.pos;
        if (!bb.readDrawnPosition(Qb, Hb)) return;
        const Sb = bb.readDrawnPosition(Lb, this.camera) ? this.camera : Hb;
        if (!((Hb[0] - Sb[0]) ** 2 + (Hb[1] - Sb[1]) ** 2 + (Hb[2] - Sb[2]) ** 2 < 1600) || !bb.particlesEnabled()) {
          const bb = this.flames.get(Qb);
          return void(bb && this.setEmitting(bb, !1))
        }
        const rb = null !== (Yb = this.flames.get(Qb)) && void 0 !== Yb ? Yb : this.create(bb, Qb, Hb),
          fb = null !== (Vb = bb.getDrawnHeading(Qb)) && void 0 !== Vb ? Vb : 0,
          mb = this.at;
        mb[0] = Hb[0] - .35 * Math.sin(fb), mb[1] = Hb[1] + 1.05, mb[2] = Hb[2] - .35 * Math.cos(fb), rb.particles.moveTo(mb), this.setEmitting(rb, !0)
      }
      setEmitting(bb, Lb) {
        bb.emitting !== Lb && (bb.emitting = Lb, Lb || (bb.offAt = performance.now()), bb.particles.setEmitRate(Lb ? 60 : 0))
      }
      create(bb, Lb, Qb) {
        const Yb = {
          particles: bb.createParticles(wi, {
            pos: Qb,
            half: Fi
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Lb, Yb), Yb
      }
    }

    function Gi(bb) {
      return "Reactor Frame" === DQ("reactor", bb)
    }

    function Ti(bb) {
      return eQ("reactor", bb) && !Gi(bb) && (bb.startsWith("Reactor Glass") || bb.startsWith("Reactor Port"))
    }
    const ki = "baf2Goal";
    class ii {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [iV.i.subscribe("setDirectionArrow", (bb => {
          let {
            id: Lb,
            position: Qb
          } = bb;
          Lb === ki && (this.goal = Qb, this.checkedAt = -1 / 0)
        })), iV.i.subscribe("clearDirectionArrow", (bb => {
          let {
            id: Lb
          } = bb;
          null !== Lb && Lb !== ki || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const bb of this.subs) iV.i.unsubscribe(bb)
      }
      sideOf(bb, Lb, Qb, Yb) {
        const Vb = this.goal;
        if (!Vb) return 0;
        Qb - this.checkedAt > 1e3 && (this.checkedAt = Qb, this.open = function(bb, Lb) {
          const [Qb, Yb, Vb] = bb.map(Math.floor);
          if (!Ti(Lb(Qb, Yb, Vb))) return null;
          for (const [Hb, Sb] of [
              [1, 0],
              [0, 1]
            ]) {
            const bb = Lb(Qb + Hb, Yb, Vb + Sb),
              rb = Lb(Qb - Hb, Yb, Vb - Sb);
            if (Gi(rb) && Ti(bb)) return [Hb, 0, Sb];
            if (Gi(bb) && Ti(rb)) return [0 - Hb, 0, 0 - Sb]
          }
          return null
        }(Vb, ((Lb, Qb, Yb) => bb.blockIdToBlockName(bb.getBlockId(Lb, Qb, Yb)))));
        const Hb = this.open;
        if (!Hb) return 0;
        const Sb = Yb(Vb);
        if (Math.abs(Sb.x - Lb.x) > .05 || Math.abs(Sb.y - Lb.y) > .05) return 0;
        const rb = Yb([Vb[0] + Hb[0], Vb[1], Vb[2] + Hb[2]]).x - Sb.x;
        return Math.abs(rb) < .3 ? 0 : rb > 0 ? 1 : -1
      }
    }
    class ai {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ii, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.lG = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.xJ = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((bb => {
          for (const Lb of bb) Lb.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Lb.target, Lb.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.lG || this.clear()
        }, window.addEventListener("resize", this.xJ)
      }
      onAfterRender(bb, Lb) {
        var Qb;
        this.api = bb, this.project = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.projectWorldPosToScreenPos) && void 0 !== Qb ? Qb : null, this.queued || this.lG || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.lG = !0;
        for (const bb of this.moved.keys()) bb.style.transform = "";
        this.moved.clear();
        for (const bb of this.sideLabels.keys()) bb.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.xJ)
      }
      clear() {
        for (const Hb of this.moved.keys()) Hb.isConnected || this.moved.delete(Hb);
        for (const Hb of this.sideLabels.keys()) Hb.isConnected || this.sideLabels.delete(Hb);
        if (0 === this.arrows.length) return;
        const bb = performance.now(),
          Lb = bb - this.refreshedAt > 1e3;
        Lb && (this.refreshedAt = bb, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Qb = this.trackerBox(),
          Yb = this.barsBox(),
          Vb = this.toastBox(Lb);
        (Qb || Yb || Vb) && Lb && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Hb = 0; Hb < this.arrows.length; Hb++) {
          const Lb = this.arrows[Hb];
          this.labelOffsets.set(Lb, this.runLabelAside(Lb, bb));
          const Sb = (Qb ? this.shiftLeftOf(Lb, Qb) : 0) || this.shiftOnScreen(Lb),
            rb = Math.min(Yb ? this.liftAbove(Lb, Yb, Sb) : 0, Vb ? this.liftAbove(Lb, Vb, Sb) : 0),
            fb = this.moved.get(Lb);
          if (0 !== Sb || 0 !== rb) {
            const bb = 0 === rb ? `translateX(${Sb}px)` : `translate(${Sb}px, ${rb}px)`;
            fb !== bb && (Lb.style.transform = bb, this.moved.set(Lb, bb))
          } else void 0 !== fb && (Lb.style.transform = "", this.moved.delete(Lb))
        }
      }
      trackerBox() {
        var bb, Lb;
        const Qb = null !== (bb = this.tracker) && void 0 !== bb && bb.isConnected ? this.tracker : null !== (Lb = this.trackers[0]) && void 0 !== Lb ? Lb : null;
        if (Qb !== this.tracker && this.watch(Qb), this.boxStale && Qb) {
          var Yb, Vb, Hb;
          this.boxStale = !1;
          const bb = Qb.closest(".NoRoom") ? null : Qb.getBoundingClientRect(),
            Lb = bb && bb.width > 0 ? null === (Yb = this.hud) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect() : void 0,
            Sb = bb && Lb ? Math.max(bb.top, Lb.top) : null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.top) && void 0 !== Vb ? Vb : 0,
            rb = bb && Lb ? Math.min(bb.bottom, Lb.bottom) : null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.bottom) && void 0 !== Hb ? Hb : 0;
          this.box = bb && bb.width > 0 && rb > Sb ? {
            left: bb.left,
            top: Sb,
            right: bb.right,
            bottom: rb
          } : null
        }
        return Qb ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var bb;
          this.barsStale = !1;
          const Lb = null === (bb = this.statBars[0]) || void 0 === bb ? void 0 : bb.getBoundingClientRect();
          this.bars = Lb && Lb.width > 0 && Lb.height > 0 ? {
            left: Lb.left,
            top: Lb.top,
            right: Lb.right,
            bottom: Lb.bottom
          } : null
        }
        return this.bars
      }
      toastBox(bb) {
        var Lb;
        const Qb = null !== (Lb = this.toasts[0]) && void 0 !== Lb ? Lb : null;
        if (Qb !== this.toastEl || bb && Qb) {
          this.toastEl = Qb;
          const bb = null === Qb || void 0 === Qb ? void 0 : Qb.getBoundingClientRect();
          this.toast = bb && bb.width > 0 && bb.height > 0 ? {
            left: bb.left,
            top: bb.top,
            right: bb.right,
            bottom: bb.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(bb, Lb, Qb) {
        var Yb;
        const Vb = this.anchorOf(bb);
        if (!Vb) return 0;
        const Hb = Vb.x + Qb + (null !== (Yb = this.labelOffsets.get(bb)) && void 0 !== Yb ? Yb : 0),
          {
            halfWidth: Sb,
            labelled: rb
          } = this.extentOf(bb),
          fb = Vb.y + this.em * (rb ? 6.2 : 3);
        return fb < Lb.top - 6 || Hb + Sb < Lb.left - 6 || Hb - Sb > Lb.right + 6 ? 0 : Lb.top - 6 - fb
      }
      watch(bb) {
        var Lb, Qb;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Lb = this.hud) || void 0 === Lb || Lb.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = bb, this.hud = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.closest(".Baf2QuestHud")) && void 0 !== Qb ? Qb : null, this.box = null, this.boxStale = !0, bb && this.sizes.observe(bb), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(bb, Lb) {
        var Qb;
        const Yb = this.anchorOf(bb);
        if (!Yb) return 0;
        const {
          y: Vb
        } = Yb, Hb = Yb.x + (null !== (Qb = this.labelOffsets.get(bb)) && void 0 !== Qb ? Qb : 0), Sb = this.em, {
          halfWidth: rb,
          labelled: fb
        } = this.extentOf(bb), mb = Vb - Sb, Ab = Hb + rb;
        return Vb + Sb * (fb ? 6.2 : 3) < Lb.top || mb > Lb.bottom || Ab < Lb.left - 6 || Hb - rb > Lb.right ? 0 : Math.max(Lb.left - 6 - Ab, 6 - (Hb - rb))
      }
      shiftOnScreen(bb) {
        var Lb;
        const Qb = this.anchorOf(bb);
        if (!Qb) return 0;
        const {
          halfWidth: Yb
        } = this.extentOf(bb), Vb = Qb.x + (null !== (Lb = this.labelOffsets.get(bb)) && void 0 !== Lb ? Lb : 0), Hb = Vb + Yb - (this.innerWidth - 6);
        return Hb > 0 ? -Hb : Math.max(0, 6 - (Vb - Yb))
      }
      runLabelAside(bb, Lb) {
        var Qb;
        let Yb = null;
        for (let Sb = 0; Sb < bb.children.length; Sb++) bb.children[Sb].classList.contains("DirectionArrowLabel") && (Yb = bb.children[Sb]);
        if (!Yb) return 0;
        const Vb = bb.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(bb) : null,
          Hb = (Vb && this.api ? this.side.sideOf(this.api, {
            x: Vb.x / this.innerWidth * 100,
            y: Vb.y / this.innerHeight * 100
          }, Lb, this.project) : 0) * this.halfWidthOf(Yb);
        return Hb !== (null !== (Qb = this.sideLabels.get(Yb)) && void 0 !== Qb ? Qb : 0) && (Yb.style.transform = 0 === Hb ? "" : `translateX(-50%) translateX(${Hb}px)`, 0 === Hb ? this.sideLabels.delete(Yb) : this.sideLabels.set(Yb, Hb)), Hb
      }
      extentOf(bb) {
        let Lb = this.em,
          Qb = !1;
        for (let Yb = 0; Yb < bb.children.length; Yb++) {
          const Vb = bb.children[Yb],
            Hb = Vb.classList.contains("DirectionArrowLabel");
          Qb ||= Hb, (Hb || Vb.classList.contains("DirectionArrowDistance")) && (Lb = Math.max(Lb, this.halfWidthOf(Vb)))
        }
        return {
          halfWidth: Lb,
          labelled: Qb
        }
      }
      halfWidthOf(bb) {
        let Lb = this.halfWidths.get(bb);
        return void 0 === Lb && (Lb = bb.offsetWidth / 2, this.halfWidths.set(bb, Lb), this.sizes.observe(bb), this.labels.add(bb)), Lb
      }
      forgetGoneLabels() {
        for (const bb of this.labels) bb.isConnected || (this.sizes.unobserve(bb), this.halfWidths.delete(bb), this.labels.delete(bb))
      }
      anchorOf(bb) {
        const Lb = bb.style.translate,
          Qb = this.anchors.get(bb);
        if (Qb && Qb.translate === Lb && Qb.innerWidth === this.innerWidth && Qb.innerHeight === this.innerHeight) return Qb;
        const Yb = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Lb);
        if (!Yb) return null;
        const Vb = {
          translate: Lb,
          x: parseFloat(Yb[1]) / 100 * this.innerWidth,
          y: parseFloat(Yb[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(bb, Vb), Vb
      }
    }
    const li = "Baf2ArrowText";

    function Ni(bb, Lb) {
      const Qb = bb.rows.find((bb => bb.current));
      return pb(bb.tutorial) && null !== Qb && void 0 !== Qb && Qb.item && KV(Qb) && gb(Qb.item).includes(Lb) ? Qb.item : null
    }
    const si = new class {
      constructor(bb) {
        this.select = bb, this.picks = new Map
      }
      open(bb, Lb, Qb) {
        const Yb = Ni(Lb, bb);
        null !== Yb && this.wX(bb, Yb, Qb)
      }
      follow(bb, Lb) {
        if (rb())
          for (const [Qb, {
              item: Yb,
              had: Vb
            }] of this.picks) {
            const Hb = Ni(bb, Qb);
            Hb !== Yb && (null !== Hb && Lb(Yb) > Vb ? this.wX(Qb, Hb, Lb) : this.picks.delete(Qb))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      wX(bb, Lb, Qb) {
        this.picks.set(bb, {
          item: Lb,
          had: Qb(Lb)
        }), this.select(bb, Lb)
      }
    }(aV.t);

    function xi(bb) {
      return Lb => {
        let Qb = 0;
        for (const Yb of bb.getInventoryItems())(null === Yb || void 0 === Yb ? void 0 : Yb.name) === Lb && (Qb += null === Yb.amount ? 1 : Math.max(Yb.amount, 0));
        return Qb
      }
    }

    function zi(bb, Lb, Qb, Yb) {
      bb.getClientOption(Lb, "canCraft") && "inventory" !== VV.c.get("openInGameMenuName") && (si.open(Qb, Yb.get(), xi(bb)), iV.i.YF("toggleMenu", `inventory|${Qb}`))
    }
    let Pi = null,
      gi = !1;

    function Ji(bb) {
      const Lb = (0, VH.c)();
      bb === Pi && Lb === gi || (Pi = bb, gi = Lb, (0, aV.w)(function(bb, Lb) {
        const Qb = new Map;
        for (let Yb = bb + 1; Yb <= Vb.length; Yb++) {
          const Vb = PH(Yb, bb, Lb);
          if (Vb)
            for (const Lb of ib(Yb).unlocks) Qb.set(Lb, {
              ...Vb,
              stepsAway: Yb - bb
            })
        }
        return Qb
      }(bb, Lb)))
    }

    function ei() {
      return (0, aV.B)(zH(Object.keys(Pb), aH)), () => {
        (0, aV.B)([])
      }
    }

    function Ki(bb, Lb, Qb) {
      var Yb, Vb;
      const Hb = bb.getTargetedBlock();
      if (!Hb || ! function(bb, Lb, Qb) {
          if ("Chest" !== Lb) return !1;
          const Yb = bb.split("|")[0];
          if (!dL(Yb) || 0 === zL[Yb].outputSlots.length) return !1;
          const Vb = DT(bb);
          return Qb[0] === Vb[0] && Qb[1] === Vb[1] && Qb[2] === Vb[2]
        }(Qb, null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name, Hb.normal)) return !1;
      const [Sb, rb, fb] = Hb.fk, mb = bb.getBlockId(Sb, rb, fb);
      return 0 === mb || !0 === (null === (Vb = eb.f[mb]) || void 0 === Vb ? void 0 : Vb.canBePlacedOver)
    }
    var Mi = Qb(39763);
    const oi = new Set(HQ.d);
    class ji {
      constructor(bb) {
        this.toasts = bb, this.lastAt = -1 / 0
      }
      onAltAction(bb, Lb, Qb) {
        const Yb = bb.getTargetedBlock();
        if (!Yb || function(bb) {
            const Lb = bb.split("|")[0];
            return dL(Lb) || null !== XY(Lb) || xb(Lb) || HQ.d.includes(Lb)
          }(Qb) && !oi.has(Qb.split("|")[0])) return;
        const Vb = bb.UHb(Lb);
        if (!Vb || !oi.has(Vb.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Hb = Vb.typeObj.id,
          [Sb, rb, fb] = Yb.fk,
          mb = bb.getBlockId(Sb, rb, fb),
          Ab = eb.f[mb];
        (0 === mb || null !== Ab && void 0 !== Ab && Ab.lX || null !== Ab && void 0 !== Ab && Ab.canBePlacedOver) && bb.isSolidToPlayerBlockId(Hb) && bb.canModifyBlockAt(Sb, rb, fb) && bb.GHb(Sb, rb, fb, Hb) && !bb.GHb(Sb, rb, fb, Hb, Lb) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, ub._d)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, ub.G.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Ii {
      constructor(bb) {
        this.show = bb, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(bb, Lb, Qb) {
        var Yb;
        if (!Lb) return this.started = null, void this.gatedThisHold.clear();
        if (!bb) return void(this.started = null);
        const Vb = `${bb.x},${bb.y},${bb.z},${bb.zA}`;
        if (Vb === this.started) return;
        this.started = Vb;
        const Hb = PY(bb.y) ? ek(bb.block, bb.zA, bb.level) : null;
        if (null === Hb || this.gatedThisHold.has(Vb)) return;
        this.gatedThisHold.add(Vb);
        const Sb = bb.block.split("|")[0];
        Qb - (null !== (Yb = this.hintedAt.get(Sb)) && void 0 !== Yb ? Yb : -1 / 0) < 5e3 || (this.hintedAt.set(Sb, Qb), this.show({
          baf2ToastText: Kk(Hb, bb.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Ei = Qb(40);

    function Oi(bb, Lb) {
      const Qb = [...bb.baf2CoreBankPaused];
      for (const [Vb] of bb.baf2CoreBanked) Qb.push(Vb);
      for (const Sb of Vb) {
        for (const {
            item: bb
          }
          of Sb.cost) Qb.push(bb);
        for (const bb of Sb.newDeposits) Qb.push(bb.block);
        for (const bb of Sb.unlocks) Qb.push(bb, Jb(bb));
        Sb.reward && Qb.push(Sb.reward);
        for (const {
            item: bb
          }
          of null !== (Yb = null === (Hb = Sb.charge) || void 0 === Hb ? void 0 : Hb.items) && void 0 !== Yb ? Yb : []) {
          var Yb, Hb;
          Qb.push(bb)
        }
      }
      return {
        message: bb,
        itemNames: Lb([...new Set(Qb)])
      }
    }
    const Bi = "baf2MultiblockGuide";
    const ti = new Map;
    const Ci = function(bb, Lb, Qb, Vb) {
      let {
        localPlayerId: Hb
      } = Vb;
      const Sb = new yS,
        rb = new Mw,
        mb = new hw,
        Ab = new Ow(mb),
        Fb = (bb, Lb) => {
          Lb ? Ab.observe(bb) : Ab.unobserve(bb)
        },
        wb = new Ew,
        Xb = new Cw(Fb),
        Gb = bb => Xb.covers(bb),
        Tb = new rX;
      let kb;
      const ib = new wS(((bb, Lb) => {
          kb.sendMessageToServer(bb, Lb)
        })),
        ab = () => {
          ib.send("baf2QuestBookRequest", null)
        },
        Nb = bb => {
          ib.send(Mb, bb)
        },
        sb = bb => function(bb, Lb, Qb) {
          const Yb = {};
          for (const Vb of Qb) {
            let Qb = ti.get(Vb);
            void 0 === Qb && (Qb = bb.getItemStat(Lb, Vb, "displayName"), ti.set(Vb, Qb)), Yb[Vb] = Qb
          }
          return Yb
        }(kb, Hb, bb),
        zb = new zV(ab),
        Pb = new aX((() => VV.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        gb = new bA(ib, zb, Pb),
        Jb = new zX,
        Kb = new ji(Pb),
        pb = new Ii((bb => {
          Pb.show(bb, bb.baf2ToastMs)
        })),
        jb = new jX(Fb),
        Ib = new Qk(jb),
        Eb = new VS,
        Ob = new Pk,
        Bb = new KS,
        hb = new CX({
          read: () => !1 !== Ei.j.getItem(Bi),
          write: bb => {
            Ei.j.setItem(Bi, bb)
          }
        }),
        tb = new FG(hb),
        Cb = new GG(hb),
        qb = new EG(hb, (bb => function(bb, Lb) {
          const Qb = Jr(Lb.w, Lb.h, Lb.d),
            Yb = new Uint8Array(Qb);
          for (let Vb = 0; Vb < Qb; Vb++) {
            const Qb = SG(bb, qQ(Lb, WQ(Lb, Vb)));
            Yb[Vb] = null === Qb ? 0 : xr(Qb)
          }
          return Yb
        }(kb, bb)), Nb),
        yb = new OG(hb, Nb),
        Wb = new jG,
        Db = (bb, Lb) => {
          let [Qb, Yb, Vb] = bb;
          Wb.answered(Lb) || Pb.show({
            baf2ToastText: [(0, ub._d)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Qb,
                h: Yb,
                d: Vb
              }
            }, ub.G.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      qb.onSizeNotTaken(Db), yb.onSizeNotTaken(Db);
      const Ub = new CG,
        Zb = new lT(hb),
        Rb = new sT,
        db = new jT(Rb),
        bL = new yT,
        QL = new Yk,
        YL = new Xk(QL),
        VL = new zk(QL),
        rL = QL.lookSource(),
        fL = new Ck({
          handles: bb => rL.handles(bb) || bb === cb,
          line: (bb, Lb) => bb === cb ? function(bb, Lb, Qb) {
            var Yb;
            const Vb = vb(null === (Yb = Lb.at(Qb)) || void 0 === Yb ? void 0 : Yb.item);
            return null === Vb ? {
              key: `${Bk}lookFarmEmpty`
            } : {
              key: bb.blockIdToBlockName(bb.getBlockId(Qb[0], Qb[1], Qb[2])).endsWith("|Running") ? `${Bk}lookFarmRunning` : `${Bk}lookFarmWaiting`,
              keys: {
                mob: nb(Vb)
              }
            }
          }(kb, jb, Lb) : rL.line(bb, Lb),
          version: () => rL.version() + jb.version()
        }, (bb => kG(hb.all(), bb, (bb => SG(kb, bb)))), (() => zb.get().tier)),
        mL = new VT,
        AL = new dk,
        wL = new Hi,
        XL = Hi.blade(),
        GL = new Xi,
        TL = new JX,
        kL = new ai,
        aL = new mi,
        lL = new fi;
      let NL = -1 / 0,
        sL = -1 / 0,
        xL = -1 / 0;
      const PL = () => {
          ib.send(LL, {
            baf2IslandsAction: "close"
          }), xL = Date.now()
        },
        gL = [];

      function JL(bb) {
        var Lb, Qb, Yb, Vb, Hb, Sb, fb;
        "core" === (null === (Lb = rb.get()) || void 0 === Lb ? void 0 : Lb.kind) && "core" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send(lb, {
          baf2CoreAction: "close"
        }), "power" === (null === (Qb = rb.get()) || void 0 === Qb ? void 0 : Qb.kind) && "power" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send("baf2PowerClose", null), "water" === (null === (Yb = rb.get()) || void 0 === Yb ? void 0 : Yb.kind) && "water" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send(HL.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Vb = rb.get()) || void 0 === Vb ? void 0 : Vb.kind) && "terminal" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && ib.send(SL, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Hb = rb.get()) || void 0 === Hb ? void 0 : Hb.kind) && "islands" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && PL();
        const mb = QL.getStatus();
        "collider" === (null === (Sb = rb.get()) || void 0 === Sb ? void 0 : Sb.kind) && "collider" !== (null === bb || void 0 === bb ? void 0 : bb.kind) && mb && ib.send(FL, {
          baf2ColAt: mb.baf2ColAt,
          baf2ColAction: "close"
        });
        const Ab = bb => "reactor" === bb || "battery" === bb;
        if (Ab(null === (fb = rb.get()) || void 0 === fb ? void 0 : fb.kind) && !Ab(null === bb || void 0 === bb ? void 0 : bb.kind)) {
          var Fb, wb, Xb;
          const bb = "reactor" === (null === (Fb = rb.get()) || void 0 === Fb ? void 0 : Fb.kind) ? null === (wb = qb.get()) || void 0 === wb ? void 0 : wb.status.baf2RxAt : null === (Xb = yb.get()) || void 0 === Xb ? void 0 : Xb.status.baf2BatAt;
          bb && Nb(ob(bb, "close"))
        }
        "quests" === (null === bb || void 0 === bb ? void 0 : bb.kind) && ab(), rb.set(bb), null === bb && Jb.release()
      }

      function eL() {
        (0, YV.m)(), JL(null)
      }
      let KL = new Set,
        pL = !1;
      const ML = {
        onCreate: bb => {
          kb = bb, kb.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Lb of iL) {
            const bb = zL[Lb].inputSlots ? Sr(Sb) : Yr(Lb, Sb, Eb, ib);
            gL.push((0, LV.f)(Lb, bb))
          }
          gL.push((0, YV.J)((0, Yb.createElement)(Yb.Fragment, null, (0, Yb.createElement)(yw, {
            controller: Xb
          }), (0, Yb.createElement)(OX, {
            store: jb
          }), (0, Yb.createElement)(uk, {
            store: fL
          }), (0, Yb.createElement)(kX, {
            store: zb
          }), (0, Yb.createElement)(sX, {
            store: Pb
          }), (0, Yb.createElement)(PX, {
            store: Jb
          }), (0, Yb.createElement)(KX, {
            store: TL
          }), (0, Yb.createElement)(tG, {
            store: Ub
          }), (0, Yb.createElement)(xT, {
            store: Rb
          })), {
            content: (0, Yb.createElement)(ow, {
              requests: ib,
              store: rb,
              power: Eb,
              water: Bb,
              reactor: qb,
              battery: yb,
              collider: QL,
              terminal: Ob,
              quests: zb,
              tutorial: gb,
              close: YV.o,
              leave: () => {
                Jb.dropHeld(), (0, YV.m)()
              },
              askIslands: () => {
                xL = -1 / 0, NL = Date.now(), ib.send(LL, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, YV.m)(), VV.c.set({
                  openEverythingMenuName: LQ.p.SOCIAL
                })
              },
              showCore: bb => {
                JL({
                  kind: "core",
                  core: bb
                }), ib.send(lb, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              JL(null)
            }
          })), gL.push((0, QV.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              JL({
                kind: "quests"
              }), (0, YV.B)()
            }
          })), gL.push(function(bb, Lb) {
            let Qb = null,
              Yb = () => {};
            const Vb = Lb => {
              var Vb;
              let {
                tutorial: Hb,
                tutorialKnown: Sb
              } = Lb;
              (null === (Vb = Qb) || void 0 === Vb ? void 0 : Vb.tutorial) === Hb && Qb.tutorialKnown === Sb || (Qb = {
                tutorial: Hb,
                tutorialKnown: Sb
              }, Yb = (0, QV.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Rm[Hb],
                icon: {
                  kind: "icon",
                  name: nm[Hb]
                },
                iconOnly: !0,
                disabled: !Sb,
                className: "Baf2TutorialButton",
                onClick: () => {
                  bb.next()
                }
              }))
            };
            Vb(Lb.get());
            const Hb = iV.i.subscribe(NV, Vb);
            return () => {
              iV.i.unsubscribe(Hb), Yb()
            }
          }(gb, zb)), pL = !1, gL.push((0, VH.f)((() => {
            null !== Pi && Ji(Pi)
          }))), gL.push(ei()), gL.push(function() {
            const bb = iV.i.subscribe(NV, BV),
              Lb = () => {
                if (OV) {
                  const bb = OV;
                  OV = null, (0, aV.x)(bb)
                }
              },
              Qb = iV.i.subscribe("toggleMenu", (bb => {
                "inventory" === (null === bb || void 0 === bb ? void 0 : bb.split("|")[0]) && Lb()
              })),
              Yb = iV.i.subscribe("appManagerUpdated|openInGameMenuName", (bb => {
                "inventory" === bb && Lb()
              }));
            return () => {
              iV.i.unsubscribe(bb), iV.i.unsubscribe(Qb), iV.i.unsubscribe(Yb)
            }
          }()), gL.push(function(bb) {
            const Lb = xi(bb),
              Qb = iV.i.subscribe(NV, (bb => {
                si.follow(bb, Lb)
              }));
            return () => {
              iV.i.unsubscribe(Qb), si.clear()
            }
          }(kb)), gL.push(function() {
            const bb = document.documentElement,
              Lb = (0, mX.e)(".InvenBodyRight", [], (() => {
                const Lb = document.querySelector(".InvenBodyRight");
                Lb && bb.style.setProperty("--baf2-backpack-width", `${Lb.offsetWidth}px`)
              }));
            return () => {
              Lb(), bb.style.removeProperty("--baf2-backpack-width")
            }
          }()), gL.push(function() {
            const bb = document.documentElement;
            return bb.classList.add(li), () => {
              bb.classList.remove(li)
            }
          }()), gL.push((() => {
            Ab.dispose(), mb.dispose()
          })), Tb.start(kb), gL.push((() => {
            Tb.dispose(), GL.dispose(), Ib.dispose()
          }))
        },
        onClose: () => {
          (0, aV.x)([]), OV = null, EV = new Set, Pi = null, (0, aV.w)(new Map), ti.clear();
          for (const bb of gL) bb();
          zb.dispose(), fL.dispose(), Pb.dispose(), Jb.dispose(), mL.dispose(), AL.dispose(kb), tb.dispose(kb), Cb.dispose(kb), Zb.dispose(kb), db.dispose(kb), Rb.dispose(), bL.dispose(), hb.dispose(), qb.dispose(), yb.dispose(), Ub.dispose(), wL.dispose(), XL.dispose(), TL.dispose(), YL.dispose(kb), VL.dispose(kb), QL.dispose(), kL.dispose()
        },
        onAfterRender: (bb, Lb) => {
          var Qb, Yb, Vb;
          try {
            Tb.onAfterRender(Lb)
          } catch (mb) {
            console.error("Error drawing BAF2 belt items", mb)
          }
          try {
            GL.onAfterRender(kb, Hb)
          } catch (mb) {
            console.error("Error drawing BAF2 jet flames", mb)
          }
          pL || (pL = !0, ib.send("baf2ClientReady", null));
          const Sb = kb.getPositionView(Hb);
          Xb.onAfterRender(Lb, Sb, wb), jb.onAfterRender(Lb, Sb, wb, Gb), Ab.run(wb), mL.onAfterRender(kb, Sb), AL.onAfterRender(kb, Sb), Ib.onAfterRender(kb, Sb), tb.onAfterRender(kb, Sb), Cb.onAfterRender(kb, Hb, Sb), Zb.onAfterRender(kb, Hb, Sb), db.onAfterRender(kb, Hb), bL.onAfterRender(kb, Sb), zb.onPlayerY(Sb[1]), YL.onAfterRender(kb), VL.onAfterRender(kb, Hb, Sb);
          const fb = kb.getTargetedBlock();
          fL.onAfterRender(kb, Hb, null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.eQb) && void 0 !== Qb ? Qb : 0, null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.position) && void 0 !== Yb ? Yb : null), kL.onAfterRender(kb, Lb), pb.onMining(function(bb, Lb) {
            var Qb, Yb;
            const Vb = bb.getMiningBlock();
            if (!Vb) return null;
            const Hb = (0, eb.c)(bb.getBlockId(Vb[0], Vb[1], Vb[2])),
              Sb = null !== (Qb = null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name) && void 0 !== Qb ? Qb : null,
              rb = bb.getItemStat(Lb, Hb.split("|")[0], "harvestLevel");
            return {
              block: Hb,
              x: Vb[0],
              y: Vb[1],
              z: Vb[2],
              zA: Sb,
              level: rb
            }
          }(kb, Hb), kb.isMining(), performance.now()), "dropMap" === (null === (Vb = rb.get()) || void 0 === Vb ? void 0 : Vb.kind) && PY(Sb[1]) && eL()
        },
        onPlayerChangeBlock: (bb, Lb, Qb, Yb, Vb, Sb) => {
          bb === Hb && function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
            const rb = ri(Hb, Sb, bb.isPlayerCrouching(Lb));
            if (null === rb) return;
            if (bb.Dk(Qb, Yb, Vb, rb), !bb.getClientOption(Lb, "canPickUpItems")) return;
            const fb = nL[rb.split("|")[0]];
            var mb, Ab, Fb;
            void 0 !== fb && (mb = bb.getInventoryItems(), Ab = fb, Fb = qX.f.maxItemStackSize, bb.getInventoryFreeSlotCount(Lb) > 0 || mb.some((bb => null !== bb && bb.name === Ab && null !== bb.amount && bb.amount < Fb))) && bb.playSound(Lb, (0, Mi.e)("pickUp"), .5, 1)
          }(kb, bb, Lb, Qb, Yb, Vb, Sb)
        },
        onPlayerAltAction: (bb, Lb, Qb, Yb, Vb) => {
          var Sb, rb;
          if (!kb.getClientOption(Hb, "canPickUpItems")) return;
          const fb = null !== (Sb = null === (rb = kb.UHb(Hb)) || void 0 === rb ? void 0 : rb.name) && void 0 !== Sb ? Sb : null,
            mb = function(bb, Lb) {
              const Qb = bb.split("|")[0];
              return xb(Qb) && Lb !== WY && "Sky Pack" !== Lb ? Qb : null
            }(Vb, fb);
          if (null !== mb) return void(aL.tap(mb, performance.now()) && zi(kb, Hb, mb, zb));
          if (!KY(fb)) return;
          const Ab = lL.isNewPress(performance.now()),
            Fb = function(bb, Lb, Qb) {
              return !KY(Lb) || Qb ? null : hY(bb)
            }(Vb, fb, kb.isPlayerCrouching(Hb));
          null !== Fb && Ab && kb.Dk(Lb, Qb, Yb, Fb)
        },
        onPlayerAttemptAltAction: (bb, Lb, Qb, Yb, Vb) => {
          if (function(bb, Lb, Qb, Yb, Vb) {
              "Workbench" === Yb.split("|")[0] && bb.getClientOption(Qb, "canCraft") && (si.open("Workbench", Vb.get(), xi(bb)), Lb.send("baf2WorkbenchOpened", null))
            }(kb, ib, Hb, Vb, zb), Ki(kb, Hb, Vb)) return "preventAction";
          Kb.onAltAction(kb, Hb, Vb)
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          if ("baf2MachineStatus" === bb) {
            var Qb, Yb, Vb, mb, Ab, Fb, wb, Gb, ab, lb, Nb, xb, gb, eb, Kb, pb;
            const bb = Lb,
              Hb = bb.baf2MachineTaught;
            Sb.set(bb.baf2MachinePos, {
              status: bb.baf2MachineStatus,
              power: null !== (Qb = bb.baf2MachinePower) && void 0 !== Qb ? Qb : null,
              opLeftMs: null !== (Yb = bb.baf2MachineOpLeftMs) && void 0 !== Yb ? Yb : null,
              dug: bb.baf2MachineYield ? {
                item: bb.baf2MachineYield,
                name: sb([bb.baf2MachineYield])[bb.baf2MachineYield]
              } : null,
              powerCap: null !== (Vb = bb.baf2MachinePowerCap) && void 0 !== Vb ? Vb : null,
              powerRates: null !== (mb = bb.baf2MachinePowerRates) && void 0 !== mb ? mb : null,
              coupled: !0 === bb.baf2MachineCoupled,
              couplerLevel: null !== (Ab = bb.baf2MachineCoupler) && void 0 !== Ab ? Ab : 1,
              taught: Hb,
              taughtName: Hb ? sb([Hb])[Hb] : null,
              tier: null !== (Fb = bb.baf2MachineTier) && void 0 !== Fb ? Fb : null,
              input: null !== (wb = bb.baf2MachineInput) && void 0 !== wb ? wb : null,
              inertCoupler: null !== (Gb = bb.baf2MachineInertCoupler) && void 0 !== Gb ? Gb : null,
              inputShort: null !== (ab = bb.baf2MachineInputShort) && void 0 !== ab ? ab : null,
              field: null !== (lb = bb.baf2MachineField) && void 0 !== lb ? lb : null,
              noSeeds: !0 === bb.baf2MachineNoSeeds,
              fuelFed: !0 === bb.baf2MachineFuelFed,
              fuelFeeds: !0 === bb.baf2MachineFuelFeeds,
              coreFull: !0 === bb.baf2MachineCoreFull,
              waterUnpowered: !0 === bb.baf2MachineWaterUnpowered,
              powerShort: !0 === bb.baf2MachinePowerShort,
              powerWait: !0 === bb.baf2MachinePowerWait,
              reactorPowered: !0 === bb.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Nb = bb.baf2MachineFuelLeftMs) && void 0 !== Nb ? Nb : null,
              burning: null !== (xb = bb.baf2MachineBurning) && void 0 !== xb ? xb : null,
              fuelKeep: null !== (gb = bb.baf2MachineFuelKeep) && void 0 !== gb ? gb : null,
              water: null !== (eb = bb.baf2MachineWater) && void 0 !== eb ? eb : null,
              farm: null !== (Kb = bb.baf2MachineFarm) && void 0 !== Kb ? Kb : null,
              cryo: null !== (pb = bb.baf2MachineCryo) && void 0 !== pb ? pb : null
            })
          } else if ("baf2StationOpen" === bb) {
            const bb = Lb.baf2Station;
            aL.consumeServerOpen(bb, performance.now()) || zi(kb, Hb, bb, zb)
          } else if ("baf2Power" === bb) {
            const bb = Lb;
            Eb.set(bb), bb.baf2PowerOpen && (JL({
              kind: "power"
            }), (0, YV.B)())
          } else if (bb === HL.B) {
            const bb = Lb;
            Bb.set(bb), bb.baf2WaterOpen && (JL({
              kind: "water"
            }), (0, YV.B)())
          } else if ("baf2RxPlans" === bb) {
            var Mb, ob, Ib;
            const bb = Lb;
            hb.ck(bb);
            const Qb = new Set(bb.baf2RxPlanList.map((bb => {
              let [Lb, Qb, Yb] = bb;
              return `${Lb},${Qb},${Yb}`
            })));
            Ub.retain(Qb);
            const Yb = null === (Mb = rb.get()) || void 0 === Mb ? void 0 : Mb.kind,
              Vb = "reactor" === Yb ? null === (ob = qb.get()) || void 0 === ob ? void 0 : ob.status.baf2RxAt : "battery" === Yb ? null === (Ib = yb.get()) || void 0 === Ib ? void 0 : Ib.status.baf2BatAt : void 0;
            Vb && KL.has(Vb.join(",")) && !Qb.has(Vb.join(",")) && eL(), KL = Qb
          } else if ("baf2RxStatus" === bb) {
            const bb = Lb;
            qb.set(bb), bb.baf2RxOpen && (JL({
              kind: "reactor"
            }), (0, YV.B)())
          } else if ("baf2BatStatus" === bb) {
            const bb = Lb;
            yb.set(bb), bb.baf2BatOpen && (JL({
              kind: "battery"
            }), (0, YV.B)())
          } else if ("baf2RxAlarm" === bb) Ub.ck(Lb);
          else if ("baf2Bomb" === bb) Rb.ck(Lb, kb.getPositionView(Hb));
          else if ("baf2Fallout" === bb) bL.ck(Lb);
          else if ("baf2ColBeams" === bb) QL.onBeams(Lb);
          else if ("baf2ColStatus" === bb) {
            const bb = Lb;
            var tb, Cb;
            if (QL.onStatus(bb), bb.baf2ColOpen) QL.onOpen(null !== (tb = null === (Cb = kb.UHb(Hb)) || void 0 === Cb ? void 0 : Cb.name) && void 0 !== tb ? tb : null), JL({
              kind: "collider"
            }), (0, YV.B)()
          } else if ("baf2Terminal" === bb) {
            const bb = Lb;
            var ub;
            if (Ob.apply(bb)) bb.baf2TermReset && (JL({
              kind: "terminal"
            }), (0, YV.B)());
            else "terminal" === (null === (ub = rb.get()) || void 0 === ub ? void 0 : ub.kind) && (rb.set(null), (0, YV.m)())
          } else if ("baf2Core" === bb) {
            var cb;
            const bb = Lb;
            if (fb(!0 === bb.baf2CoreNuclear), function(bb, Lb) {
                return "core" === (null === bb || void 0 === bb ? void 0 : bb.kind) && Lb.baf2CoreTier > bb.core.message.baf2CoreTier
              }(rb.get(), bb)) return void(0, YV.m)();
            if (bb.baf2CoreRefresh && "core" !== (null === (cb = rb.get()) || void 0 === cb ? void 0 : cb.kind)) return;
            JL({
              kind: "core",
              core: Oi(bb, sb)
            }), bb.baf2CoreRefresh || (0, YV.B)()
          } else if ("baf2WrenchUndo" === bb) {
            const {
              baf2WrenchPos: bb,
              baf2WrenchBlock: Qb
            } = Lb;
            kb.Dk(bb[0], bb[1], bb[2], Qb)
          } else if ("baf2Toast" === bb) {
            const bb = Lb;
            Wb.heard(performance.now(), bb.baf2ToastMs), Pb.show(bb)
          } else if ("baf2Area" === bb) Jb.arrive(Lb, null !== rb.get());
          else if ("baf2Quest" === bb) {
            const bb = Lb;
            fb(!0 === bb.baf2QuestNuclear), zb.set(bb, function(bb, Lb) {
              var Qb, Yb, Vb, Hb, Sb;
              const rb = [];
              for (const [, , Ab, , , , , , Fb, wb] of bb.baf2QuestSteps) null !== Ab && rb.push(Ab), rb.push(...null !== Fb && void 0 !== Fb ? Fb : [], ...null !== wb && void 0 !== wb ? wb : []);
              bb.baf2QuestReward && rb.push(bb.baf2QuestReward);
              const fb = null === (Qb = bb.baf2QuestSide) || void 0 === Qb ? void 0 : Qb[2][2];
              fb && rb.push(fb), rb.push(...null !== (Yb = null === (Vb = bb.baf2QuestSide) || void 0 === Vb ? void 0 : Vb[2][8]) && void 0 !== Yb ? Yb : [], ...null !== (Hb = null === (Sb = bb.baf2QuestSide) || void 0 === Sb ? void 0 : Sb[2][9]) && void 0 !== Hb ? Hb : []);
              for (const [Ab] of null !== (mb = bb.baf2QuestAlso) && void 0 !== mb ? mb : []) {
                var mb;
                rb.push(Ab)
              }
              return Lb(rb)
            }(bb, sb)), Ji(bb.baf2QuestTier)
          } else if ("baf2Route" === bb) ! function(bb, Lb) {
            let {
              baf2RouteCells: Qb,
              baf2RouteInto: Yb
            } = Lb;
            0 !== Qb.length && Yb ? bb.setRouteChevrons({
              cells: Qb.map(((bb, Lb) => {
                const [Vb, , Hb] = function(bb, Lb, Qb) {
                  const Yb = Qb + 1 < bb.length ? bb[Qb + 1] : Lb;
                  return [Yb[0] - bb[Qb][0], 0, Yb[2] - bb[Qb][2]]
                }(Qb, Yb, Lb);
                return {
                  pos: bb,
                  way: [Vb, Hb]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : bb.setRouteChevrons(null)
          }(kb, Lb);
          else if ("baf2QuestBook" === bb) zb.setBook(Lb);
          else if ("baf2Stalls" === bb) Xb.set(Lb.baf2StallCells);
          else if (bb === HQ.r) Tb.onMoves(Lb);
          else if (bb === HQ.l) Tb.onLines(Lb);
          else if ("baf2Labels" === bb) jb.ck(Lb);
          else if ("baf2DropMap" === bb) JL({
            kind: "dropMap",
            dropMap: Lb
          }), (0, YV.B)();
          else if ("baf2Islands" === bb) {
            var Db, Zb;
            const bb = Lb;
            if (ib.syncIslandEdits(bb.baf2IslandsAnswered), !bb.baf2IslandsOpen && "islands" !== (null === (Db = rb.get()) || void 0 === Db ? void 0 : Db.kind)) return;
            if (bb.baf2IslandsOpen) {
              var nb, vb;
              const Lb = VV.c.get("openEverythingMenuName"),
                Qb = "other" !== (fL = {
                  askedAtMs: NL,
                  reaskedAtMs: sL,
                  nowMs: Date.now(),
                  panel: null !== (nb = null === (vb = rb.get()) || void 0 === vb ? void 0 : vb.kind) && void 0 !== nb ? nb : null,
                  inGameMenu: VV.c.get("openInGameMenuName"),
                  everythingMenu: null === Lb ? null : Lb === LQ.p.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== bb.baf2IslandsFocusInvite
                }).everythingMenu && (!!fL.focusInvite || "islands" === fL.panel && "clientGame" === fL.inGameMenu || !(fL.nowMs - fL.reaskedAtMs < lV.d) && (fL.nowMs - fL.askedAtMs < lV.d ? "core" === fL.panel && "clientGame" === fL.inGameMenu && null === fL.everythingMenu : "shop" === fL.everythingMenu || null === fL.inGameMenu));
              if (NL = -1 / 0, sL = -1 / 0, !Qb) return void PL()
            }
            const Qb = (YL = bb.baf2IslandsOpen, VL = "islands" === (null === (Zb = rb.get()) || void 0 === Zb ? void 0 : Zb.kind), SL = xL, rL = Date.now(), YL && !VL && rL - SL < lV.d);
            JL({
              kind: "islands",
              islands: bb,
              arrivedAtMs: Date.now(),
              backToCore: Sm(rb.get())
            }), Qb && (xL = -1 / 0, sL = Date.now(), ib.send(LL, {
              baf2IslandsAction: "open"
            })), bb.baf2IslandsOpen && ("clientGame" !== VV.c.get("openInGameMenuName") && (0, HV.f)(), (0, YV.B)())
          } else if ("baf2CoopTransfer" === bb) {
            var db;
            const bb = Lb;
            bb.baf2TransferOn ? (JL({
              kind: "transfer",
              transfer: bb,
              arrivedAtMs: Date.now()
            }), (0, YV.B)()) : "transfer" === (null === (db = rb.get()) || void 0 === db ? void 0 : db.kind) && (0, YV.m)()
          } else "baf2IslandLeft" === bb ? (Jb.dropHeld(), null !== rb.get() && eL(), "inventory" === VV.c.get("openInGameMenuName") && (0, HV.f)()) : "baf2Arc" === bb ? wL.ck(kb, Lb) : "baf2Blade" === bb ? XL.onBlade(kb, Lb) : "baf2JetFlame" === bb ? GL.ck(kb, Lb) : "baf2GearPower" === bb && TL.ck(Lb);
          var YL, VL, SL, rL, fL
        }
      };
      return ML
    }
  },
  42091: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(36829),
      Hb = Qb(5354);

    function Sb(bb) {
      const Lb = (0, Hb.c)(bb);
      return (0, Yb.ec)(bb, void 0 === Lb ? void 0 : (0, Vb.displayNameOf)(Lb))
    }

    function rb(bb, Lb) {
      return bb(Sb(Lb))
    }
  },
  42131: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      const Yb = new Set,
        Vb = new ResizeObserver(Qb),
        Hb = () => {
          const Lb = new Set(document.querySelectorAll(bb));
          let Hb = !1;
          for (const bb of Yb) Lb.has(bb) || (Vb.unobserve(bb), Yb.delete(bb), Hb = !0);
          for (const bb of Lb) Yb.has(bb) || (Vb.observe(bb), Sb.observe(bb, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Yb.add(bb));
          Hb && Qb()
        },
        Sb = new MutationObserver((Lb => {
          Lb.some((bb => "attributes" === bb.type)) && Qb(), Lb.some((Lb => function(bb, Lb, Qb) {
            if ("childList" !== bb.type) return !1;
            for (const Yb of bb.addedNodes)
              if (Yb instanceof Element && (Yb.matches(Lb) || Yb.querySelector(Lb))) return !0;
            for (const Yb of bb.removedNodes)
              if (Yb instanceof Element)
                for (const bb of Qb)
                  if (Yb.contains(bb)) return !0;
            return !1
          }(Lb, bb, Yb))) && Hb()
        }));
      Sb.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const rb of Lb) Vb.observe(rb);
      return window.addEventListener("resize", Qb), Hb(), Qb(), () => {
        Vb.disconnect(), Sb.disconnect(), window.removeEventListener("resize", Qb)
      }
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  },
  42105: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(42103);
    const Vb = 5,
      Hb = [0, 0, 0],
      Sb = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function rb(bb, Lb, Qb, rb, fb, mb) {
      let [Ab, Fb, wb] = rb;
      const Xb = (Ab + .5 - Qb[0]) ** 2 + (Fb - Qb[1]) ** 2 + (wb + .5 - Qb[2]) ** 2;
      let Gb = null;
      Xb <= mb ** 2 && (Hb[0] = Ab + .5, Hb[1] = Fb + fb, Hb[2] = wb + .5, Gb = Lb.projectWorldPosToViewport(Hb));
      const Tb = null !== Gb && Gb.x > -Vb && Gb.x < 100 + Vb && Gb.y > -Vb && Gb.y < 100 + Vb;
      return (0, Yb.h)(bb, !Tb), Tb ? (Sb.x = Gb.x, Sb.y = Gb.y, Sb.distSq = Xb, Sb) : null
    }
  },
  42097: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      d: () => rb,
      f: () => Sb
    });
    var Yb = Qb(1243);
    const Vb = "(max-height: 420px), (max-width: 650px)";

    function Hb() {
      return (0, Yb.c)(Vb)
    }

    function Sb(bb) {
      return (0, Yb.h)(Vb, bb)
    }

    function rb() {
      return (0, Yb.g)(Vb)
    }
  },
  42103: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb) {
      let Lb = Yb.get(bb);
      return Lb || (Lb = {
        hidden: bb.hidden,
        x: NaN,
        y: NaN
      }, Yb.set(bb, Lb)), Lb
    }

    function Hb(bb, Lb) {
      const Qb = Vb(bb);
      Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
    }

    function Sb(bb, Lb, Qb) {
      const Yb = Vb(bb);
      Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);