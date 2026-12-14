export const id = 13;
export const ids = [13];
export const modules = {
  40606: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT,
      e: () => rT
    });
    const dT = new Map;

    function yT(TT) {
      var wT;
      return null === TT ? null : null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : null
    }

    function rT(TT, wT) {
      return dT.set(TT, wT), () => {
        dT.get(TT) === wT && dT.delete(TT)
      }
    }
  },
  64268: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(44056);
    const yT = [0, 0, 0];
    class rT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
        this.pool = TT, this.origin = wT, this.count = 0, this.free = []
      }
      take() {
        var TT;
        const wT = null !== (TT = this.free.pop()) && void 0 !== TT ? TT : this.count++;
        return wT >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, wT + 1)), this.hide(wT), wT
      }
      release(TT) {
        this.hide(TT), this.free.push(TT)
      }
      write(TT, wT, NT, yT) {
        const {
          records: rT
        } = this.pool, {
          origin: xT
        } = this, YT = TT * dT.d;
        rT[YT] = wT - xT[0], rT[YT + 1] = NT - xT[1], rT[YT + 2] = yT - xT[2], rT[YT + dT.g] = 0, this.pool.markDirty(TT)
      }
      hide(TT) {
        this.pool.records[TT * dT.d + dT.g] = 1, this.pool.markDirty(TT)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xT {
      constructor(TT, wT, NT) {
        this.api = TT, this.model = wT, this.initialCapacity = NT, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(TT) {
        let wT = this.kinds.get(TT);
        if (void 0 === wT) {
          const NT = this.api.createInstancePool({
            ...this.model,
            item: TT
          }, this.initialCapacity);
          null === NT || void 0 === NT || NT.setOrigin(this.origin[0], this.origin[1], this.origin[2]), wT = NT && new rT(NT, this.origin), this.kinds.set(TT, wT)
        }
        return wT
      }
      follow(TT) {
        const {
          origin: wT
        } = this;
        if (Math.abs(TT[0] - wT[0]) <= 512 && Math.abs(TT[1] - wT[1]) <= 512 && Math.abs(TT[2] - wT[2]) <= 512) return !1;
        wT[0] = Math.floor(TT[0]), wT[1] = Math.floor(TT[1]), wT[2] = Math.floor(TT[2]);
        for (const NT of this.kinds.values()) null === NT || void 0 === NT || NT.pool.setOrigin(wT[0], wT[1], wT[2]);
        return !0
      }
      commit() {
        for (const TT of this.kinds.values()) null === TT || void 0 === TT || TT.commit()
      }
      dispose() {
        for (const TT of this.kinds.values()) null === TT || void 0 === TT || TT.dispose();
        this.kinds.clear()
      }
    }
  },
  64243: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => sS
    });
    var dT = NT(78);
    const yT = [{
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
      rT = 10;
    let xT = !0;

    function YT() {
      return xT
    }

    function GT(TT) {
      xT = TT
    }
    const oT = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function VT() {
      return xT ? yT.length : rT
    }

    function hT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = yT[TT - 1]) || void 0 === NT ? void 0 : NT.reactorTier) && void 0 !== wT ? wT : 0
    }

    function mT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hT(TT) > 0;
      return NT && !xT ? "hidden" : TT <= wT ? "open" : NT ? wT < 5 ? "hidden" : wT < rT ? "teaser" : "locked" : "locked"
    }

    function WT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: dT,
        n: yT
      } = RT(TT);
      return {
        key: wT[dT],
        params: {
          [dT]: NT ? String(yT) : yT
        }
      }
    }
    const BT = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function FT(TT, wT) {
      return hT(TT) > 0 && wT < rT
    }

    function RT(TT) {
      const wT = hT(TT);
      if (wT > 0) return {
        kind: "atomic",
        n: wT,
        short: `A${wT}`
      };
      const NT = function(TT) {
        return TT >= 6 && TT <= 10 ? TT - 6 + 1 : 0
      }(TT);
      return NT > 0 ? {
        kind: "stage",
        n: NT,
        short: `S${NT}`
      } : {
        kind: "tier",
        n: TT,
        short: String(TT)
      }
    }

    function ST(TT) {
      return yT[Math.max(1, Math.min(TT, yT.length)) - 1]
    }

    function AT(TT, wT) {
      return TT < wT ? function(TT) {
        var wT;
        return null !== (wT = yT[TT]) && void 0 !== wT ? wT : null
      }(TT) : null
    }
    const DT = "baf2CoreRequest";

    function MT(TT) {
      var wT;
      return null !== (wT = TT.baf2CoreOpen) && void 0 !== wT ? wT : rT
    }
    const uT = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function fT(TT) {
      return uT.includes(TT)
    }
    const kT = (TT, wT) => wT.map((wT => [wT, [TT]])),
      XT = Object.fromEntries([...kT("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...kT("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...kT("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...kT("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...kT("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...kT("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...kT("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...kT("Parts Bench", ["Focus Lens"]), ...kT("Machine Bench", ["Laser", "Collider"]), ...kT("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...kT("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...kT("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...kT("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...kT("Tool Bench", ["Mob Cage"]), ...kT("Tool Bench", ["Pocket Terminal"]), ...kT("Tool Bench", ["Comet Beacon"]), ...kT("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function UT(TT) {
      var wT;
      return null !== (wT = XT[TT]) && void 0 !== wT ? wT : ["Workbench"]
    }

    function lT(TT) {
      return UT(TT)[0]
    }
    yT.slice(1).map(((TT, wT) => `Core Tier ${wT+2}`));
    var bT = NT(12068);
    const gT = ["on", "hud", "off"];

    function eT(TT) {
      return "on" === TT
    }
    const LT = "baf2RxRequest";

    function ET(TT, wT) {
      for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
      return {
        baf2RxAt: [TT[0], TT[1], TT[2]],
        baf2RxVerb: wT,
        baf2RxArgs: dT
      }
    }
    const iT = 2,
      cT = 4,
      KT = 8,
      jT = 16,
      PT = 32,
      qT = 64,
      zT = 128,
      sT = 256,
      aT = 512;
    var pT = NT(433);
    const nT = "Mob Farm",
      vT = {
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
      JT = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      OT = {
        1: 20,
        2: 60,
        3: 120
      },
      CT = "Caged ",
      ZT = " Spawner Block";

    function IT(TT) {
      return `lifeform:${(0,pT.Jd)(TT)}`
    }

    function tT(TT) {
      if (!TT) return null;
      if (TT.startsWith(CT)) {
        const wT = TT.slice(6);
        return JT.includes(wT) ? wT : null
      }
      if (TT.endsWith(ZT)) {
        const wT = TT.slice(0, -14);
        return void 0 !== vT[wT] ? wT : null
      }
      return null
    }

    function QT(TT) {
      return !0 === TT.mobFarm
    }

    function HT(TT, wT) {
      return OT[vT[wT]] * TT.opMs / 1e3
    }
    const Tw = new Map;
    const ww = "baf2IslandsRequest",
      Nw = "baf2CoopRequest";

    function dw(TT) {
      const wT = yT.findIndex((wT => wT.unlocks.includes(TT)));
      return wT < 0 ? 1 : wT + 1
    }

    function yw(TT) {
      return Math.floor(TT).toLocaleString("en-US")
    }
    var rw = NT(43223);
    const xw = "baf2TerminalRequest";

    function Yw(TT, wT) {
      const NT = "number" === typeof TT ? TT : "one" === TT ? 1 : "stack" === TT ? 99 : wT;
      return Math.min(wT, NT)
    }
    const Gw = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function ow(TT) {
      return [0, 1, 2, 3].map((wT => 0 !== (TT & 1 << wT)))
    }

    function Vw(TT) {
      const wT = [];
      for (let NT = 8; NT + 2 < TT.length; NT += 3) wT.push([TT[NT], TT[NT + 1], TT[NT + 2]]);
      return {
        focus: [TT[0], TT[1], TT[2]],
        lasers: ow(TT[3]),
        open: ow(TT[4]),
        live: ow(TT[5]),
        on: 1 === TT[6],
        state: Gw[TT[7]],
        blockers: wT
      }
    }
    const hw = "baf2ColRequest",
      mw = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Ww = [{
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
    const Bw = "Biomass",
      Fw = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Rw(TT) {
      return {
        input: Bw,
        inputAmount: 1,
        output: TT,
        outputAmount: 1
      }
    }
    const Sw = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Aw = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Dw = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Mw = function(TT, wT) {
        return {
          input: TT,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: wT,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      uw = function(TT, wT) {
        return {
          ...Mw(TT, wT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      fw = Aw.map((TT => uw(TT, "Biomass", 2))),
      kw = {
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
          recipes: [Mw("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Mw("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Mw("Raw Gold", "Gold Grit", 2), Mw("Messy Stone", "Sand"), Mw("Gravel", "Sand"), Mw("Raw Voltite", "Voltite Dust", 2), Mw("Moonstone", "Moonstone Dust", 4), Mw("Wheat Seeds", "Fertiliser"), Mw("Raw Uranium", "Uranium Grit", 2), uw("Mossy Messy Stone", "Sand"), ...fw],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Mw("Iron Grit", "Iron Bar"), Mw("Copper Grit", "Copper Bar"), Mw("Gold Grit", "Gold Bar"), Mw("Raw Iron", "Iron Bar"), Mw("Raw Copper", "Copper Bar"), Mw("Raw Gold", "Gold Bar"), Mw("Sand", "Glass"), Mw("Messy Stone", "Stone"), ...pT.Oc.map((TT => Mw(TT, "Charcoal", 1, 4))), Mw("Wheat", "Bread", 1, 2), ...Aw.map(((TT, wT) => uw(TT, Dw[wT])))],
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
          recipes: [Mw("Iron Bar", "Iron Plate"), Mw("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Mw("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Mw("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Mw("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Mw("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Mw("Raw Gold", "Gold Grit", 3), Mw("Raw Voltite", "Voltite Dust", 3), Mw("Messy Stone", "Sand", 2), Mw("Gravel", "Sand", 2), Mw("Moonstone", "Moonstone Dust", 6), Mw("Raw Uranium", "Uranium Grit", 3), uw("Mossy Messy Stone", "Sand", 2), ...fw],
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
          table: mw
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Mw("Coal", "Diamond", 1, 24), Mw("Voltite Dust", "Moonstone", 1, 12)],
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
        ...rw.k
      },
      Xw = {
        Crusher: [Mw("Spent Pellet", "Glow Dust"), Mw("Wheat Seeds", "Biomass"), Mw("Wheat", "Biomass"), Mw("Dead Bush", "Biomass"), Mw("Dusk Moss", "Biomass"), Mw("Rotten Flesh", "Biomass"), Mw("Bone", "Biomass", 2)],
        "Shatter Mill": [Mw("Spent Pellet", "Glow Dust"), Mw("Wheat Seeds", "Biomass"), Mw("Wheat", "Biomass"), Mw("Dead Bush", "Biomass"), Mw("Dusk Moss", "Biomass"), Mw("Rotten Flesh", "Biomass"), Mw("Bone", "Biomass", 2), ...pT.Oc.map((TT => Mw(TT, "Biomass")))],
        Smelter: [Mw("Biomass", "Fertiliser", 2)],
        Press: [Mw("Coal", "Graphite", 1, 4)]
      },
      Uw = "Power Coupler",
      lw = "Advanced Coupler",
      bw = "Nova Coupler",
      gw = [{
        item: Uw,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: lw,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: bw,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const ew = new Map;

    function Lw(TT) {
      var wT, NT;
      return null !== (wT = null !== (NT = TT.fuelSlot) && void 0 !== NT ? NT : TT.couplerSlot) && void 0 !== wT ? wT : null
    }

    function Ew(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!TT.couplable) throw new Error(`${TT.kind} takes no Power Coupler`);
      let NT = ew.get(TT);
      NT || (NT = [], ew.set(TT, NT));
      let dT = NT[wT];
      if (!dT) {
        var yT;
        const {
          divisor: rT,
          powerPerS: xT
        } = gw[wT - 1], YT = TT.opMs / rT, GT = void 0 !== TT.fluidMade || void 0 !== TT.cryoMade ? TT.powerPerOp : xT * YT / 1e3;
        dT = {
          ...TT,
          fuelSlot: null,
          couplerSlot: null !== (yT = Lw(TT)) && void 0 !== yT ? yT : void 0,
          opMs: YT,
          powerPerOp: GT,
          coupled: !0
        }, wT > 1 && (dT = {
          ...dT,
          couplerLevel: wT
        }), NT[wT] = dT
      }
      return dT
    }
    const iw = new Map;
    const Kw = new Map;

    function jw(TT, wT) {
      if (null === wT || (NT = wT, !Fw.includes(NT))) return TT;
      var NT;
      let dT = Kw.get(wT);
      return dT || (dT = {
        ...TT,
        recipes: [Rw(wT)]
      }, Kw.set(wT, dT)), dT
    }

    function Pw(TT) {
      return !0 === TT.synth
    }
    const qw = (TT, wT, NT, dT) => ({
        output: TT,
        outputAmount: wT,
        tier: NT,
        inputs: dT.map((TT => {
          let [wT, NT] = TT;
          return {
            item: wT,
            amount: NT
          }
        }))
      }),
      zw = Object.fromEntries([qw("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), qw("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), qw("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), qw("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), qw("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), qw("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), qw("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), qw("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), qw("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), qw("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), qw("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), qw("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), qw("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), qw("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), qw("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), qw("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), qw("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), qw("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), qw("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), qw("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), qw("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), qw("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), qw("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), qw("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), qw("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), qw("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), qw("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), qw("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), qw("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), qw("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((TT => [TT.output, TT]))),
      sw = new Map;

    function aw(TT, wT) {
      let NT = kw[TT];
      if (wT.atomic && (NT = function(TT) {
          const wT = Xw[TT.kind];
          if (!wT) return TT;
          let NT = iw.get(TT.kind);
          if (!NT) {
            const dT = new Set(wT.map((TT => TT.input))),
              yT = TT.recipes.filter((TT => !dT.has(TT.input)));
            NT = {
              ...TT,
              recipes: [...yT, ...wT]
            }, iw.set(TT.kind, NT)
          }
          return NT
        }(NT)), NT.synth) return jw(NT, wT.taught);
      if (wT.coupled && NT.couplable) return Ew(NT, wT.level);
      const dT = NT.inputSlots && null !== wT.taught ? zw[wT.taught] : void 0;
      if (!dT) return NT;
      const yT = `${TT}|${dT.output}`;
      let rT = sw.get(yT);
      return rT || (rT = {
        ...NT,
        bench: dT
      }, sw.set(yT, rT)), rT
    }
    const pw = ["Diamond", "Moonstone"];

    function nw(TT) {
      return new Set(TT.flatMap((TT => TT.bonus ? [TT.output, TT.bonus.item] : [TT.output])).filter((TT => !pw.includes(TT))))
    }
    const vw = Object.values(kw).flatMap((TT => TT.recipes));
    nw(vw.filter((TT => !0 !== TT.nuclear))), nw([...vw.filter((TT => !0 === TT.nuclear)), ...Object.values(Xw).flat()]);

    function Jw(TT) {
      return null === TT.inputSlot && void 0 === TT.inputSlots && void 0 === TT.powerMade && void 0 === TT.fluidMade && !TT.treeCutter && void 0 === TT.table
    }

    function Ow(TT) {
      return !0 === TT.treeCutter
    }
    const Cw = ["Voltite Cell"];

    function Zw(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = TT.fuels) || void 0 === NT ? void 0 : NT.some((TT => Cw.includes(TT)))) && void 0 !== wT && wT
    }
    const Iw = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(pT.Oc.map((TT => [TT, 8e3]))),
        ...Object.fromEntries(pT.ad.map((TT => [TT, 2e3]))),
        "Voltite Cell": 12e4
      },
      tw = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Qw = {
        "Uranium Deposit": 4e3
      };

    function Hw(TT) {
      var wT;
      return null !== (wT = Object.keys(tw).find((wT => tw[wT] === TT))) && void 0 !== wT ? wT : null
    }

    function TN(TT) {
      return Sw.includes(TT)
    }

    function wN(TT) {
      return !0 !== TT.nuclear || YT()
    }
    var NN = NT(425);
    var dN = NT(12143),
      yN = NT(12073),
      rN = NT(12150),
      xN = NT(12139);
    const YN = "Reactor Controller",
      GN = "Reactor Port",
      oN = "Battery Cell",
      VN = ["fuel", "water", "waste"],
      hN = {
        fuel: GN,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      mN = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      WN = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      BN = "Reactor Frame",
      FN = "Reactor Glass",
      RN = {
        edge: [BN],
        cap: [FN, GN],
        wall: [FN, GN],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [YN]
      },
      SN = {
        edge: [oN],
        cap: [oN],
        wall: [oN],
        inside: [oN],
        ctrl: [oN]
      },
      AN = ["edge", "cap", "wall", "inside"],
      DN = ["Reactor Slag"];

    function MN(TT) {
      return DN.includes(uN(TT))
    }

    function uN(TT) {
      const wT = TT.indexOf("|");
      return wT < 0 ? TT : TT.slice(0, wT)
    }

    function fN(TT) {
      return uN(TT) === YN ? "reactor" : null
    }

    function kN(TT) {
      return uN(TT) !== GN ? null : TT.endsWith("|Water") ? "water" : TT.endsWith("|Waste") ? "waste" : "fuel"
    }

    function XN(TT) {
      const wT = kN(TT);
      return null === wT ? null : bN(hN[VN[(VN.indexOf(wT) + 1) % VN.length]], function(TT) {
        return TT.includes(UN)
      }(TT))
    }
    const UN = "|meta|rot1|Formed",
      lN = new Set([BN, FN, GN]);

    function bN(TT, wT) {
      var NT;
      const dT = uN(TT);
      if (!lN.has(dT)) return TT;
      if (dT !== GN) return wT ? dT + UN : dT;
      const yT = null !== (NT = kN(TT)) && void 0 !== NT ? NT : "fuel";
      return wT ? "fuel" === yT ? dT + UN : `${dT}${UN}|${"water"===yT?"Water":"Waste"}` : hN[yT]
    }

    function gN(TT, wT) {
      const NT = CN(TT, wT);
      if ("Air" === NT) return !1;
      const dT = "reactor" === TT ? RN : SN;
      return AN.some((TT => dT[TT].includes(NT))) || "reactor" === TT && DN.includes(NT)
    }

    function eN(TT) {
      return WN[TT]
    }

    function LN(TT) {
      var wT;
      return null !== (wT = mN[TT]) && void 0 !== wT ? wT : mN[1]
    }

    function EN(TT) {
      const [wT, , NT] = LN(TT);
      return [NT, 0, -wT]
    }

    function iN(TT, wT, NT, dT, yT, rT) {
      return {
        ctrl: [TT[0], TT[1], TT[2]],
        rot: mN[wT] ? wT : 1,
        w: NT,
        h: dT,
        d: yT,
        cu: rT[0],
        cv: rT[1]
      }
    }

    function cN(TT, wT) {
      return "reactor" === TT ? [Math.floor((wT - 1) / 2), 0] : [0, 0]
    }

    function KN(TT, wT, NT, dT, yT) {
      let rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TT.rot;
      if (NT === TT.w && dT === TT.h && yT === TT.d && rT === TT.rot) return TT;
      const [xT] = cN(wT, TT.w);
      if (TT.cu === xT && TT.cv <= 1) return iN(TT.ctrl, rT, NT, dT, yT, cN(wT, NT));
      const YT = (TT, wT) => Math.max(1, Math.min(wT, TT));
      return iN(TT.ctrl, rT, NT, dT, yT, [YT(TT.cu, NT - 2), 0 === TT.cv ? 0 : YT(TT.cv, dT - 2)])
    }
    const jN = 11,
      PN = 2 * jN + 1;
    new Uint8Array(PN * PN * PN);

    function qN(TT) {
      return TT.w * TT.h * TT.d
    }

    function zN(TT) {
      const wT = EN(TT.rot);
      return [TT.ctrl[0] - wT[0] * TT.cu, TT.ctrl[1] - TT.cv, TT.ctrl[2] - wT[2] * TT.cu]
    }

    function sN(TT) {
      return TT.cv * TT.d * TT.w + TT.cu
    }

    function aN(TT, wT) {
      const NT = wT % TT.w,
        dT = Math.floor(wT / TT.w) % TT.d;
      return [NT, Math.floor(wT / (TT.w * TT.d)), dT]
    }

    function pN(TT, wT) {
      const [NT, dT, yT] = aN(TT, wT), rT = zN(TT), xT = LN(TT.rot), YT = EN(TT.rot);
      return [rT[0] + YT[0] * NT - xT[0] * yT, rT[1] + dT, rT[2] + YT[2] * NT - xT[2] * yT]
    }

    function nN(TT, wT) {
      const NT = zN(TT),
        dT = LN(TT.rot),
        yT = EN(TT.rot),
        rT = wT[0] - NT[0],
        xT = wT[2] - NT[2],
        YT = rT * yT[0] + xT * yT[2],
        GT = -(rT * dT[0] + xT * dT[2]),
        oT = wT[1] - NT[1];
      return YT < 0 || YT >= TT.w || oT < 0 || oT >= TT.h || GT < 0 || GT >= TT.d ? -1 : (oT * TT.d + GT) * TT.w + YT
    }

    function vN(TT, wT) {
      if (wT === sN(TT)) return "ctrl";
      const [NT, dT, yT] = aN(TT, wT), rT = 0 === dT || dT === TT.h - 1, xT = Number(0 === NT || NT === TT.w - 1) + Number(rT) + Number(0 === yT || yT === TT.d - 1);
      return xT >= 2 ? "edge" : 1 === xT ? rT ? "cap" : "wall" : "inside"
    }

    function JN(TT, wT) {
      const [NT, dT, yT] = aN(TT, wT);
      return 0 === NT || NT === TT.w - 1 || 0 === dT || dT === TT.h - 1 || 0 === yT || yT === TT.d - 1 ? -1 : ((dT - 1) * (TT.d - 2) + (yT - 1)) * (TT.w - 2) + (NT - 1)
    }

    function ON(TT, wT) {
      const NT = TT.w - 2,
        dT = TT.d - 2,
        yT = wT % NT + 1,
        rT = Math.floor(wT / NT) % dT + 1;
      return ((Math.floor(wT / (NT * dT)) + 1) * TT.d + rT) * TT.w + yT
    }

    function CN(TT, wT) {
      const NT = uN(wT);
      return "reactor" === TT && NT === YN ? BN : NT
    }

    function ZN(TT, wT, NT) {
      const dT = "ctrl" === wT ? uN(NT) : CN(TT, NT);
      return ("reactor" === TT ? RN : SN)[wT].includes(dT) ? "ok" : "Air" === dT ? "missing" : gN(TT, NT) ? "wrong" : "blocked"
    }

    function IN(TT, wT) {
      return "battery" === TT ? oN : "inside" === wT ? null : function(TT, wT) {
        if ("inside" === wT || "ctrl" === wT || "battery" === TT) return null;
        return "edge" === wT ? BN : FN
      }(TT, wT)
    }
    const tN = {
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
      QN = "Collider",
      HN = "Laser",
      Td = "Star Alloy",
      wd = "Glow Dust",
      Nd = [QN, "_Collider Focus"];

    function dd(TT) {
      return Nd.indexOf(uN(TT))
    }

    function yd(TT) {
      return uN(TT) === HN
    }

    function rd(TT) {
      return [
        [TT[0], TT[1], TT[2]],
        [TT[0], TT[1] + 1, TT[2]]
      ]
    }
    const xd = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Yd(TT, wT, NT) {
      const dT = xd[wT];
      return [TT[0] + dT[0] * NT, TT[1], TT[2] + dT[2] * NT]
    }

    function Gd(TT, wT) {
      if (wT[1] !== TT[1]) return null;
      const NT = wT[0] - TT[0],
        dT = wT[2] - TT[2];
      if (0 !== NT === (0 !== dT)) return null;
      const yT = Math.abs(NT + dT);
      if (yT > tN.LASER_D) return null;
      return {
        dir: dT < 0 ? 0 : NT > 0 ? 1 : dT > 0 ? 2 : 3,
        gx: yT
      }
    }

    function od(TT, wT, NT) {
      const dT = wT => Math.abs(TT[0] - wT[0]) <= 1 && Math.abs(TT[1] - wT[1]) <= 1;
      return dT(wT) || dT(NT)
    }

    function Vd(TT, wT) {
      return function(TT, wT, NT, dT) {
        return [0, 1, 2, 3].map((yT => {
          for (let rT = 1; rT <= tN.LASER_D; rT++) {
            const xT = Yd(TT, yT, rT);
            if (od([xT[0], xT[2]], wT, NT) || !dT(xT)) return !1
          }
          return !0
        }))
      }(rd(TT)[1], wT.spawnXZ, wT.coreXZ, (TT => TT[1] >= dN.p && TT[1] < dN.p + dN.q && TT[0] >= wT.minXZ[0] && TT[0] <= wT.maxXZ[0] && TT[2] >= wT.minXZ[1] && TT[2] <= wT.maxXZ[1]))
    }
    const hd = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function md(TT) {
      return Math.max(48 + 16 * TT, ST(TT).machineAllowance)
    }
    const Wd = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Bd(TT) {
      const wT = TT.split("|")[0];
      return Wd.includes(wT) ? "Solar Panel" : wT === rN.d ? "Fluid Pipe" : dd(wT) >= 0 ? "Collider" : (NT = wT, hd.includes(NT) ? wT : null);
      var NT
    }
    const Fd = "buildAFactory2Game:solarPanelDescription";
    const Rd = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Sd(TT, wT) {
      var NT;
      return null !== (NT = Rd.find((NT => {
        var dT;
        return (null !== (dT = TT.level(NT)) && void 0 !== dT ? dT : 0) >= wT
      }))) && void 0 !== NT ? NT : null
    }
    const Ad = "buildAFactory2Game:";
    let Dd = null;
    const Md = {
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
      ud = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      fd = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      kd = {
        "Loot Chest": `${Ad}lookRuinChestName`
      };

    function Xd(TT, wT) {
      var NT, dT, yT;
      let rT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wT;
      if ("Solar Panel" === Bd(wT)) return {
        name: (0, pT.Pd)(TT.displayName("Solar Panel")),
        detail: Fd,
        detailItem: null
      };
      const xT = wT.endsWith(" Ore"),
        GT = (Dd ??= new Set([...Object.keys((0, yN.i)()), ...Object.keys((0, rN.u)())].map((TT => TT.split("|")[0]))), Dd).has(wT),
        oT = xT || GT ? null : function(TT) {
          var wT;
          return TT.endsWith(" Log") && !TT.startsWith("Barkless ") ? "lookLog" : TT.endsWith(" Sapling") ? "lookSapling" : TT.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (wT = Md[TT]) && void 0 !== wT ? wT : null
        }(wT);
      if (!TT.isBlock(wT) || !xT && !GT && null === oT) return null;
      const VT = null !== (NT = kd[wT]) && void 0 !== NT ? NT : (0, pT.bc)(wT, null !== (dT = TT.displayName(rT)) && void 0 !== dT ? dT : TT.displayName(wT));
      if (null !== oT) return {
        name: VT,
        detail: `${Ad}${oT}`,
        detailItem: null
      };
      const hT = null !== (yT = ud[wT]) && void 0 !== yT ? yT : YT() ? fd[wT] : void 0;
      if (GT && void 0 !== hT) return {
        name: VT,
        detail: `${Ad}${hT}`,
        detailItem: null
      };
      const mT = tw[wT];
      if (void 0 !== mT) return {
        name: VT,
        detail: `${Ad}lookDeposit`,
        detailItem: (0, pT.bc)(mT, TT.displayName(mT))
      };
      const WT = TT.harvestLevel(wT);
      if (xT && "rock" === TT.harvestType(wT) && 0 !== WT) {
        const wT = Sd(TT, null !== WT && void 0 !== WT ? WT : 0);
        if (wT === Rd[0]) return {
          name: VT,
          detail: `${Ad}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== wT) return {
          name: VT,
          detail: `${Ad}lookPickaxe`,
          detailItem: (0, pT.bc)(wT, TT.displayName(wT))
        }
      }
      return {
        name: VT,
        detail: (0, pT.Pd)(TT.description(wT)),
        detailItem: null
      }
    }

    function Ud(TT) {
      return TT < dN.p - 24
    }
    const ld = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const bd = "Wrench",
      gd = "Nova Wrench";

    function ed(TT) {
      return TT === bd || TT === gd
    }
    const Ld = [...dN.N, "Belt Lift", "Belt Drop"];
    const Ed = ["Belt Lift", "Belt Drop"],
      cd = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Kd(TT) {
      return TT.split("|")[0]
    }

    function jd(TT) {
      const wT = /\|rot(\d)/.exec(TT);
      return wT ? Number(wT[1]) : 1
    }

    function Pd(TT) {
      return TT % 4 + 1
    }

    function qd(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === wT && "" === NT ? TT : `${TT}|meta|rot${wT}${NT}`
    }

    function zd(TT) {
      return Kd(TT) === dN.B ? (0, dN.V)(TT) ? "gateRight" : "gateLeft" : (0, dN.ab)(TT)
    }

    function sd(TT) {
      const wT = Kd(TT),
        NT = jd(TT);
      if (dN.N.includes(wT)) return (0, dN.Q)(wT, Pd(NT), null);
      if (wT === dN.i) return (0, dN.fb)(Pd(NT), (0, dN.Y)(TT));
      if (wT === dN.F) {
        const dT = cd[(0, dN.ab)(TT)];
        return null === dT ? qd(wT, Pd(NT)) : qd(wT, NT, dN.J[dT])
      }
      return wT === dN.B ? (0, dN.V)(TT) ? qd(wT, Pd(NT)) : qd(wT, NT, dN.n) : xN.e.includes(wT) && !Ed.includes(wT) || TN(wT) ? qd(wT, Pd(NT)) : null
    }

    function pd(TT) {
      return xN.e.includes(TT) || TN(TT) || null !== Bd(TT)
    }

    function nd(TT) {
      return "Solar Panel" === Bd(TT)
    }
    const vd = "buildAFactory2Game:",
      Jd = {
        leftFront: `${vd}lookSplitDetail_leftFront`,
        frontRight: `${vd}lookSplitDetail_frontRight`,
        gateRight: `${vd}lookGateDetail_gateRight`
      };

    function Od(TT, wT) {
      var NT;
      let dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const yT = zd(TT),
        rT = null === yT ? null : `${vd}${yT.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${yT}`,
        xT = null === yT ? null : null !== (NT = Jd[yT]) && void 0 !== NT ? NT : null;
      if (ed(wT) && dT) {
        const NT = Kd(TT);
        return wT === gd && YT() && function(TT) {
          return Ld.includes(Kd(TT))
        }(TT) ? {
          mode: rT,
          detail: xT,
          next: `${vd}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: rT,
          detail: xT,
          next: pd(NT) && !nd(NT) ? `${vd}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const GT = ed(wT) ? sd(TT) : null;
      if (null === GT) return {
        mode: rT,
        detail: xT,
        next: null,
        nextState: null
      };
      const oT = zd(GT);
      return null === oT || jd(GT) !== jd(TT) ? {
        mode: rT,
        detail: xT,
        next: `${vd}lookWrenchTurn`,
        nextState: null
      } : {
        mode: rT,
        detail: xT,
        next: `${vd}lookWrenchNext`,
        nextState: `${vd}lookWrenchState_${oT}`
      }
    }
    const Cd = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Zd = "Arc Caster",
      Id = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      td = (Object.values(Id), "Jet Chestplate"),
      Qd = "Nova Jet Chestplate",
      Hd = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ty = Object.values(Hd);

    function wy(TT, wT, NT) {
      return Math.min(function(TT) {
        return YT() && hT(TT) >= 5 ? 20 : 10
      }(NT), Math.floor(function(TT, wT) {
        return Math.max(0, TT) + (YT() ? Math.max(0, wT) : 0)
      }(TT, wT) / 5))
    }

    function Ny(TT, wT, NT) {
      const dT = wy(wT, NT, TT),
        yT = hT(TT),
        rT = (yT >= 3 ? 55 : yT >= 1 ? 50 : TT >= 8 ? 45 : 30) + dT,
        xT = Math.max(100 + dT, 2 * rT);
      return {
        arcDamage: rT,
        arcPierce: TT >= 7 ? 2 : 1,
        arcChain: TT >= 10,
        barrierMax: (yT >= 4 ? 100 : yT >= 2 ? 90 : TT >= 9 ? 80 : TT >= 6 ? 60 : 40) + 5 * dT,
        barrierRegenPerS: yT >= 5 ? 20 : TT >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * dT,
        novaShieldRegenPerS: 32,
        bladeDamage: xT,
        bladePunch: Math.round(.5 * xT),
        forgeRank: dT
      }
    }
    const dy = {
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
    var yy = NT(40606),
      ry = NT(4105),
      xy = NT(4103),
      Yy = NT(26),
      Gy = NT(2026),
      oy = NT(1318),
      Vy = NT.n(oy);

    function hy(TT) {
      return !0 === TT.field
    }
    const my = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Wy(TT) {
      return my.has(TT) ? `buildAFactory2Game:itemPlural_${(0,pT.Jd)(TT)}` : null
    }
    var By = NT(1414),
      Fy = NT(1763),
      Ry = NT(2628),
      Sy = NT(2445),
      Ay = NT(1780),
      Dy = NT(40601),
      My = NT(32),
      uy = NT(40598),
      fy = NT(44061);
    const ky = "baf2QuestView",
      Xy = "baf2PlayerY",
      Uy = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class ly {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = TT, this.view = {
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
      set(TT, wT) {
        var NT, dT, yT, rT, xT, YT, GT, oT;
        const VT = JSON.stringify(TT.baf2QuestName) === JSON.stringify(this.view.name),
          hT = new Set(this.view.rows.filter((TT => TT.done)).map((TT => TT.id))),
          mT = new Set(this.view.rows.filter((TT => TT.justFinished)).map((TT => TT.id))),
          WT = TT.baf2QuestSide,
          BT = null !== WT && !0 === TT.baf2QuestSideFocus;
        let FT = !1,
          RT = 0;
        const ST = TT.baf2QuestSteps.map((TT => {
            const wT = Ky(TT, Uy.has(TT[0]) ? TT[0] : "" + RT++),
              NT = VT && wT.done && !hT.has(wT.id);
            return wT.justFinished = NT || VT && wT.done && mT.has(wT.id), FT ||= NT, wT
          })),
          AT = cy(ST);
        AT >= 0 && !BT && (ST[AT].current = !0);
        const DT = !VT && null !== TT.baf2QuestName,
          MT = JSON.stringify(WT && [WT[0], WT[1]]),
          uT = MT === JSON.stringify(null !== (NT = null === (dT = this.view.side) || void 0 === dT ? void 0 : dT.name) && void 0 !== NT ? NT : null),
          fT = null !== WT && !this.sidesSeen.has(MT);
        fT && this.sidesSeen.add(MT), this.serverTutorial = null !== (yT = TT.baf2QuestTutorial) && void 0 !== yT ? yT : "on", (null !== (rT = TT.baf2QuestTutorialSeq) && void 0 !== rT ? rT : 0) >= this.pickSeq && this.endPick();
        const kT = !VT || !uT || TT.baf2QuestTier !== this.view.tier;
        this.view = {
          name: TT.baf2QuestName,
          rows: ST,
          reward: TT.baf2QuestReward,
          goal: TT.baf2QuestGoal,
          pulse: this.view.pulse + (FT || DT ? 1 : 0),
          itemNames: wT,
          side: WT && {
            name: [WT[0], WT[1]],
            row: {
              ...Ky(WT[2], "side"),
              current: BT
            },
            goal: null !== (xT = WT[3]) && void 0 !== xT ? xT : null
          },
          sideCameUpAt: fT ? Date.now() : this.view.sideCameUpAt,
          tier: TT.baf2QuestTier,
          core: TT.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (YT = TT.baf2QuestAlso) && void 0 !== YT ? YT : [],
          depth: null !== (GT = TT.baf2QuestDepth) && void 0 !== GT ? GT : null,
          tutorial: null !== (oT = this.pickedTutorial) && void 0 !== oT ? oT : this.serverTutorial,
          tutorialKnown: !0
        }, this.Xh(), FT && this.scheduleClear(), kT && this.requestBook()
      }
      setTutorial(TT) {
        return this.endPick(), this.pickedTutorial = TT, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Xh()
        }), fy.e), this.view = {
          ...this.view,
          tutorial: TT
        }, this.Xh(), this.pickSeq
      }
      onPlayerY(TT) {
        const wT = Math.floor(TT);
        wT !== this.playerY && (this.playerY = wT, this.view.depth && My.h.Xh(Xy, wT))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(TT) {
        this.view = {
          ...this.view,
          chapters: TT.baf2BookChapters
        }, this.Xh()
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
            rows: this.view.rows.map((TT => TT.justFinished ? {
              ...TT,
              justFinished: !1
            } : TT))
          }, this.Xh()
        }), 2400)
      }
      Xh() {
        My.h.Xh(ky, this.view, !0)
      }
    }

    function by(TT, wT) {
      return TT.sideCameUpAt > 0 && wT - TT.sideCameUpAt < 2400
    }

    function gy(TT) {
      return (null === TT.name || ey(TT)) && null === TT.side && null !== TT.chapters
    }

    function ey(TT) {
      var wT;
      return "quest_forgeOngoing" === (null === (wT = TT.name) || void 0 === wT ? void 0 : wT[0])
    }

    function Ly(TT) {
      return TT.filter((TT => !Uy.has(TT.key)))
    }

    function Ey(TT) {
      return TT.key.startsWith("stepCraft")
    }

    function iy(TT, wT) {
      const NT = new Set,
        dT = TT.side ? [...TT.rows, TT.side.row] : TT.rows;
      for (const rT of dT)
        if (!rT.done) {
          !rT.item || wT && !Ey(rT) || NT.add(rT.item);
          for (const [TT, wT, dT] of null !== (yT = rT.chips) && void 0 !== yT ? yT : []) {
            var yT;
            wT < dT && NT.add(TT)
          }
        } return NT
    }

    function cy(TT) {
      const wT = TT.findIndex((TT => !TT.done && !TT.away));
      return wT >= 0 ? wT : TT.findIndex((TT => !TT.done))
    }

    function Ky(TT, wT) {
      let [NT, dT, yT, rT, xT, YT, GT, oT, VT, hT] = TT;
      return {
        id: wT,
        key: NT,
        params: dT,
        item: yT,
        amount: rT,
        total: xT,
        done: YT,
        chips: null !== GT && void 0 !== GT ? GT : null,
        current: !1,
        away: !0 === oT,
        madeFor: null !== VT && void 0 !== VT ? VT : [],
        also: null !== hT && void 0 !== hT ? hT : [],
        justFinished: !1
      }
    }
    const jy = "baf2QuestItems",
      Py = new Set;
    let qy = new Set,
      zy = null;

    function sy(TT) {
      const wT = eT(TT.tutorial),
        NT = wT ? iy(TT, !0) : Py;
      "inventory" === Yy.b.get("openInGameMenuName") ? (zy = null, (0, uy.q)(NT)) : zy = NT;
      const dT = wT ? iy(TT, !1) : Py;
      (0, Dy.b)(dT, qy) || (qy = dT, My.h.Xh(jy, qy))
    }

    function ay() {
      return (0, Ay.c)(jy, (() => qy))
    }
    var py = NT(64247);
    const ny = [{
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

    function vy(TT, wT) {
      return [`Deposit Seed (${TT})`, {
        item: tw[`${TT} Deposit`],
        amount: wT
      }]
    }
    const Jy = Object.fromEntries([vy("Coal", 8), vy("Iron", 8), vy("Copper", 8), vy("Gold", 6), vy("Voltite", 4), vy("Uranium", 4)]),
      Oy = "Relay Coil",
      Cy = new Map;

    function Zy(TT) {
      let wT = Cy.get(TT);
      if (!wT) {
        const NT = Math.max(1, TT);
        wT = ny.filter((TT => {
          var wT;
          return NT >= TT.fromTier && NT <= (null !== (wT = TT.untilTier) && void 0 !== wT ? wT : 1 / 0)
        })).map((TT => TT.later && NT >= TT.later.tier ? {
          ...TT,
          weight: TT.later.weight
        } : TT)), Cy.set(TT, wT)
      }
      return wT
    }

    function Iy(TT) {
      return Zy(TT).some((TT => {
        let {
          item: wT
        } = TT;
        return wT === Oy
      }))
    }

    function ty(TT) {
      return TT.startsWith("Deposit Seed (")
    }

    function Qy(TT, wT) {
      const NT = Zy(TT);
      return wT ? NT.filter((TT => wT(TT.item))) : NT
    }

    function Hy(TT) {
      return TT.reduce(((TT, wT) => TT + wT.weight), 0)
    }

    function Tr(TT, wT) {
      const NT = Qy(TT, wT),
        dT = Hy(NT);
      return NT.map((TT => ({
        find: TT,
        chance: TT.weight / dT
      })))
    }
    const wr = 6e4,
      Nr = new Intl.NumberFormat("en-US");

    function dr(TT, wT) {
      const NT = TT >= 10 ? Math.round(TT) : Math.round(10 * TT) / 10;
      return 0 === NT ? "0" : `${wT}${Nr.format(NT)}`
    }

    function yr(TT) {
      return TT < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Nr.format(TT) : TT < 1e6 ? `${TT<1e5?Math.floor(TT/100)/10:Math.floor(TT/1e3)}k` : Math.floor(TT / 1e5) / 10 + "M"
    }

    function rr(TT) {
      return TT < 0 ? "\u2212" + -TT : String(TT)
    }

    function xr(TT, wT) {
      const NT = Math.max(1, Math.round(wT));
      if (NT < 60) return TT("buildAFactory2Game:durationSeconds", {
        seconds: String(NT)
      });
      const dT = Math.round(NT / 60);
      if (dT < 60) return TT("buildAFactory2Game:durationMinutes", {
        minutes: String(dT)
      });
      const yT = String(Math.floor(dT / 60));
      return dT % 60 === 0 ? TT("buildAFactory2Game:durationWholeHours", {
        hours: yT
      }) : TT("buildAFactory2Game:durationHours", {
        hours: yT,
        minutes: String(dT % 60)
      })
    }
    var Yr = NT(64250),
      Gr = NT(1513);

    function or(TT, wT) {
      return null !== TT && TT > wT + 1
    }

    function Vr(TT) {
      const wT = 100 * TT;
      return String(wT <= 0 || wT >= 1 ? Math.round(wT) : Math.max(.1, Math.round(10 * wT) / 10))
    }

    function hr(TT) {
      let {
        item: wT,
        amount: NT
      } = TT;
      return (0, Gr.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), NT > 1 && (0, Gr.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", NT]
        })]
      })
    }

    function mr(TT) {
      let {
        label: wT,
        names: NT
      } = TT;
      const [yT, rT] = (0, dT.useState)(!1), xT = NT.join(" / ");
      return (0, Gr.jsxs)(Gr.Fragment, {
        children: [(0, Gr.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: xT,
          "aria-expanded": yT,
          onClick: () => {
            rT(!yT)
          },
          children: wT
        }), yT && (0, Gr.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: xT
        })]
      })
    }

    function Wr(TT) {
      let {
        tier: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), {
        key: dT,
        params: yT
      } = WT(wT, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), rT = NT(`buildAFactory2Game:${dT}`, yT);
      return (0, Gr.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Gr.jsx)(Fy.d, {
          name: "lock"
        }), rT]
      })
    }
    const Br = (0, dT.createContext)(null);

    function Fr() {
      const {
        t: TT
      } = (0, By.G)(), wT = (0, dT.useContext)(Br);
      return (0, dT.useEffect)((() => null === wT || void 0 === wT ? void 0 : wT()), [wT]), (0, Gr.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: TT("buildAFactory2Game:recipeForQuest"),
        "aria-label": TT("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Rr(TT) {
      let {
        title: wT,
        count: NT,
        children: yT,
        startOpen: rT = !0
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), [YT, GT] = (0, dT.useState)((() => rT && !(0, Yr.b)())), [oT, VT] = (0, dT.useState)(0), hT = (0, dT.useCallback)((() => (VT((TT => TT + 1)), () => {
        VT((TT => TT - 1))
      })), []);
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2Recipes", {
          Open: YT
        }),
        children: [(0, Gr.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            GT(!YT)
          },
          "aria-expanded": YT,
          children: [xT("buildAFactory2Game:recipesToggle", {
            title: wT,
            count: String(NT)
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: YT ? "\u25be" : "\u25b8"
          })]
        }), YT && (0, Gr.jsxs)(Br.Provider, {
          value: hT,
          children: [(0, Gr.jsx)("ul", {
            className: "Baf2RecipeList",
            children: yT
          }), oT > 0 && (0, Gr.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Gr.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), xT("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Sr = "buildAFactory2Game:",
      Ar = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Dr = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Mr = {
        "Uranium Grit": rT,
        "Raw Uranium": rT
      };

    function ur(TT) {
      var wT;
      return null !== (wT = Mr[TT]) && void 0 !== wT ? wT : Math.max(dw(TT), Dr[TT] ? dw(Dr[TT]) : 1, function(TT) {
        const wT = yT.findIndex((wT => wT.cost.some((wT => wT.item === TT))));
        return wT > rT ? wT : 1
      }(TT))
    }

    function fr(TT, wT) {
      return kr(wT) ? ur(wT) : function(TT) {
        if (Ar.has(TT)) return 1;
        const wT = yT.findIndex((wT => wT.newDeposits.some((wT => {
          let {
            block: NT
          } = wT;
          return NT === TT
        }))));
        return wT < 0 ? 1 : wT + 1
      }(TT)
    }

    function kr(TT) {
      return TT in Mr || hT(ur(TT)) > 0
    }

    function Xr(TT, wT) {
      return aw(TT, {
        coupled: !1,
        taught: null,
        atomic: YT() && wT >= 11
      }).recipes
    }

    function Ur(TT, wT) {
      const NT = mT(TT, wT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hT(TT) > 0);
      return "open" === NT || "locked" === NT
    }

    function lr(TT, wT) {
      return TT.map(((TT, NT) => ({
        value: TT,
        idx: NT,
        tier: wT(TT)
      }))).sort(((TT, wT) => TT.tier - wT.tier || TT.idx - wT.idx)).map((TT => {
        let {
          value: wT
        } = TT;
        return wT
      }))
    }

    function br(TT, wT, NT) {
      const dT = mT(TT, wT);
      if ("hidden" === dT || "open" === dT) return null;
      if ("teaser" === dT) return {
        tag: {
          translationKey: `${Sr}${NT?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Sr}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const yT = WT(TT, {
          tier: NT ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        rT = WT(TT, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Sr}${yT.key}`,
          params: yT.params
        },
        reason: {
          translationKey: `${Sr}${rT.key}`,
          params: rT.params
        }
      }
    }

    function gr(TT) {
      return !ty(TT)
    }

    function er(TT) {
      let {
        seconds: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)();
      return (0, Gr.jsx)(Rr, {
        title: NT("buildAFactory2Game:recipesCuts", {
          seconds: wT
        }),
        count: 1,
        children: (0, Gr.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Gr.jsx)(hr, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Gr.jsx)(hr, {
            item: "Maple Log",
            amount: 1
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipeName",
            children: NT("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Lr(TT) {
      let {
        fertilised: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)();
      return (0, Gr.jsxs)(Rr, {
        title: NT("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Gr.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Gr.jsx)(hr, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Gr.jsx)(hr, {
            item: "Wheat",
            amount: 1
          }), (0, Gr.jsx)(hr, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipeName",
            children: NT("buildAFactory2Game:recipeField")
          })]
        }), (0, Gr.jsxs)("li", {
          className: Vy()("Baf2Recipe", {
            InUse: wT
          }),
          children: [(0, Gr.jsx)(hr, {
            item: "Fertiliser",
            amount: 1
          }), (0, Gr.jsx)("span", {
            className: "Baf2RecipeName",
            children: NT("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Er(TT) {
      let {
        tier: wT,
        seconds: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = function(TT) {
        return TT >= 5 ? Ww : mw
      }(wT);
      return (0, Gr.jsx)(Rr, {
        title: dT("buildAFactory2Game:recipesBringsUp", {
          seconds: NT
        }),
        count: yT.length,
        children: yT.map((TT => {
          let {
            item: wT,
            chance: NT
          } = TT;
          return (0, Gr.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Gr.jsx)(hr, {
              item: wT,
              amount: 1
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(dT, wT)
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: dT("buildAFactory2Game:recipeChance", {
                percent: Vr(NT)
              })
            })]
          }, wT)
        }))
      })
    }

    function ir(TT) {
      let {
        tier: wT,
        seconds: NT,
        noSeeds: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), rT = ay(), xT = Tr(wT, dT ? gr : void 0), YT = dT && Tr(wT).length > xT.length, GT = Iy(wT);
      return (0, Gr.jsxs)(Rr, {
        title: yT("buildAFactory2Game:recipesRecycles", {
          seconds: NT
        }),
        count: xT.length,
        children: [xT.map((TT => {
          let {
            find: wT,
            chance: NT
          } = TT;
          return (0, Gr.jsxs)("li", {
            className: "Baf2Recipe",
            children: [rT.has(wT.item) && (0, Gr.jsx)(Fr, {}), (0, Gr.jsx)(hr, {
              item: wT.item,
              amount: wT.amount
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(yT, wT.item)
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: yT("buildAFactory2Game:recipeChance", {
                percent: Vr(NT)
              })
            })]
          }, wT.item)
        })), YT && (0, Gr.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Gr.jsx)("span", {
            className: "Baf2RecipeName",
            children: yT("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), GT && (0, Gr.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Gr.jsx)("span", {
            className: "Baf2RecipeName",
            children: yT("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function cr(TT) {
      let {
        tier: wT,
        seconds: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = Object.entries(Jy).filter((TT => {
        let [, {
          item: NT
        }] = TT;
        return Ur(ur(NT), wT, kr(NT))
      }));
      return (0, Gr.jsx)(Rr, {
        title: dT("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: NT
        }),
        count: yT.length,
        children: yT.map((TT => {
          let [wT, {
            item: NT,
            amount: yT
          }] = TT;
          return (0, Gr.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Gr.jsx)(hr, {
              item: wT,
              amount: 1
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Gr.jsx)(hr, {
              item: NT,
              amount: yT
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(dT, NT)
            })]
          }, wT)
        }))
      })
    }

    function Kr(TT) {
      let {
        tier: wT,
        seconds: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = ay(), rT = lr(Object.entries(tw).filter((TT => {
        let [NT, dT] = TT;
        return Ur(fr(NT, dT), wT, kr(dT))
      })), (TT => {
        let [wT, NT] = TT;
        return fr(wT, NT)
      }));
      return (0, Gr.jsx)(Rr, {
        title: dT("buildAFactory2Game:recipesDigs", {
          seconds: NT
        }),
        count: rT.length,
        children: rT.map((TT => {
          let [NT, rT] = TT;
          const xT = fr(NT, rT),
            YT = xT > wT ? xT : null,
            GT = Qw[NT],
            oT = null === YT && yT.has(rT);
          return (0, Gr.jsxs)("li", {
            className: Vy()("Baf2Recipe", {
              Locked: null !== YT,
              Far: or(YT, wT)
            }),
            children: [oT && (0, Gr.jsx)(Fr, {}), (0, Gr.jsx)(hr, {
              item: NT,
              amount: 1
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Gr.jsx)(hr, {
              item: rT,
              amount: 1
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(dT, rT)
            }), void 0 !== GT && (0, Gr.jsx)("span", {
              className: "Baf2RecipeMore",
              children: dT("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / GT)
              })
            }), null !== YT && (0, Gr.jsx)(Wr, {
              tier: YT
            })]
          }, NT)
        }))
      })
    }

    function jr(TT) {
      var wT;
      let {
        def: NT,
        seconds: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)();
      return (0, Gr.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Gr.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (wT = NT.fuels) && void 0 !== wT ? wT : []).map((TT => (0, Gr.jsx)(hr, {
            item: TT,
            amount: 1
          }, TT))), (0, Gr.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Gr.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Gr.jsx)(Fy.d, {
              name: "bolt"
            }), yT("buildAFactory2Game:recipePower", {
              power: yw(NT.powerMade),
              seconds: dT
            })]
          })]
        })
      })
    }

    function Pr(TT) {
      let {
        def: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)();
      return (0, Gr.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Gr.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Gr.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Gr.jsx)(Fy.d, {
              name: "bolt"
            }), NT("buildAFactory2Game:recipeMixer", {
              cryo: dr((0, rw.H)(wT, wT.cryoMade), "")
            })]
          })
        })
      })
    }

    function qr(TT) {
      let {
        def: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)();
      return (0, Gr.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Gr.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Gr.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Gr.jsx)(Fy.d, {
              name: "bolt"
            }), NT("buildAFactory2Game:recipeCondenser", {
              power: dr((0, rw.H)(wT, wT.powerPerOp), ""),
              water: dr((0, rw.H)(wT, wT.fluidMade), "")
            })]
          })
        })
      })
    }

    function zr(TT) {
      let {
        kind: wT,
        def: NT,
        input: dT,
        tier: yT,
        noSeeds: rT = !1
      } = TT;
      const xT = String(NT.opMs / 1e3);
      return Ow(NT) ? (0, Gr.jsx)(er, {
        seconds: xT
      }) : NT.field ? (0, Gr.jsx)(Lr, {
        fertilised: null !== dT
      }) : NT.table ? (0, Gr.jsx)(Er, {
        tier: yT,
        seconds: xT
      }) : NT.recycles ? (0, Gr.jsxs)(Gr.Fragment, {
        children: [(0, Gr.jsx)(ir, {
          tier: yT,
          seconds: xT,
          noSeeds: rT
        }), (0, Gr.jsx)(cr, {
          tier: yT,
          seconds: xT
        })]
      }) : Jw(NT) ? (0, Gr.jsx)(Kr, {
        tier: yT,
        seconds: xT
      }) : void 0 !== NT.fluidMade ? (0, Gr.jsx)(qr, {
        def: NT
      }) : void 0 !== NT.cryoMade ? (0, Gr.jsx)(Pr, {
        def: NT
      }) : void 0 !== NT.powerMade ? (0, Gr.jsx)(jr, {
        def: NT,
        seconds: xT
      }) : (0, Gr.jsx)(sr, {
        kind: wT,
        input: dT,
        tier: yT,
        seconds: xT
      })
    }

    function sr(TT) {
      let {
        kind: wT,
        input: NT,
        tier: dT,
        seconds: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), xT = ay(), YT = lr(function(TT) {
        const wT = new Map;
        for (const yT of TT) {
          var NT, dT;
          const TT = [yT.output, yT.outputAmount, yT.inputAmount, null === (NT = yT.bonus) || void 0 === NT ? void 0 : NT.item, null === (dT = yT.bonus) || void 0 === dT ? void 0 : dT.chance].join("|"),
            rT = wT.get(TT);
          rT ? rT.inputs.push(yT.input) : wT.set(TT, {
            inputs: [yT.input],
            inputAmount: yT.inputAmount,
            output: yT.output,
            outputAmount: yT.outputAmount,
            bonus: yT.bonus
          })
        }
        return [...wT.values()]
      }(Xr(wT, dT).filter(wN)), (TT => ur(TT.output))).filter((TT => Ur(ur(TT.output), dT, kr(TT.output))));
      return (0, Gr.jsx)(Rr, {
        title: rT("buildAFactory2Game:recipesEach", {
          seconds: yT
        }),
        count: YT.length,
        children: YT.map((TT => {
          const wT = null !== NT && TT.inputs.includes(NT),
            yT = TT.inputs.length > 3 ? [wT ? NT : TT.inputs[0]] : TT.inputs,
            YT = ur(TT.output) > dT ? ur(TT.output) : null,
            GT = null === YT && xT.has(TT.output);
          return (0, Gr.jsxs)("li", {
            className: Vy()("Baf2Recipe", {
              InUse: wT,
              Locked: null !== YT,
              Far: or(YT, dT)
            }),
            children: [GT && (0, Gr.jsx)(Fr, {}), yT.map(((wT, NT) => (0, Gr.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [NT > 0 && (0, Gr.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Gr.jsx)(hr, {
                item: wT,
                amount: TT.inputAmount
              })]
            }, wT))), yT.length < TT.inputs.length && (0, Gr.jsx)(mr, {
              label: rT("buildAFactory2Game:recipeMore", {
                count: String(TT.inputs.length - yT.length)
              }),
              names: TT.inputs.filter((TT => !yT.includes(TT))).map((TT => (0, py.g)(rT, TT)))
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Gr.jsx)(hr, {
              item: TT.output,
              amount: TT.outputAmount
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(rT, TT.output)
            }), TT.bonus && (0, Gr.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [rT("buildAFactory2Game:recipeBonus", {
                percent: Vr(TT.bonus.chance)
              }), (0, Gr.jsx)(hr, {
                item: TT.bonus.item,
                amount: 1
              })]
            }), null !== YT && (0, Gr.jsx)(Wr, {
              tier: YT
            })]
          }, `${TT.output}|${TT.inputs[0]}`)
        }))
      })
    }

    function ar(TT) {
      let {
        taught: wT,
        tier: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = ay(), rT = lr(Object.values(zw), (TT => TT.tier)).filter((TT => Ur(TT.tier, NT)));
      return (0, Gr.jsx)(Rr, {
        title: dT("buildAFactory2Game:benchCanMake"),
        count: rT.length,
        startOpen: !1,
        children: rT.map((TT => {
          const rT = TT.tier > NT,
            xT = !rT && yT.has(TT.output);
          return (0, Gr.jsxs)("li", {
            className: Vy()("Baf2Recipe", {
              InUse: TT.output === wT,
              Locked: rT,
              Far: or(rT ? TT.tier : null, NT)
            }),
            children: [xT && (0, Gr.jsx)(Fr, {}), (0, Gr.jsx)(hr, {
              item: TT.output,
              amount: TT.outputAmount
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(dT, TT.output)
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), TT.inputs.map((TT => (0, Gr.jsx)(hr, {
              item: TT.item,
              amount: TT.amount
            }, TT.item))), rT && (0, Gr.jsx)(Wr, {
              tier: TT.tier
            })]
          }, TT.output)
        }))
      })
    }
    var pr, nr, vr, Jr, Or;
    const Cr = kw.Generator,
      Zr = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Ir = 1e3 * (null !== (pr = Cr.powerMade) && void 0 !== pr ? pr : 0) / Cr.opMs,
      tr = Math.min(...(null !== (nr = Cr.fuels) && void 0 !== nr ? nr : []).map((TT => Iw[TT]))) / 1e3,
      Qr = kw["Volt Engine"],
      Hr = 1e3 * (null !== (vr = Qr.powerMade) && void 0 !== vr ? vr : 0) / Qr.opMs,
      Tx = Iw[null !== (Jr = null === (Or = Qr.fuels) || void 0 === Or ? void 0 : Or[0]) && void 0 !== Jr ? Jr : ""] / 1e3;

    function wx(TT) {
      let {
        item: wT,
        label: NT,
        value: dT,
        note: yT,
        dim: rT
      } = TT;
      return (0, Gr.jsxs)("li", {
        className: Vy()("Baf2PowerRow", {
          Dim: rT
        }),
        children: [(0, Gr.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Gr.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Gr.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: NT
          }), yT && (0, Gr.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: yT
          })]
        }), (0, Gr.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: dT
        })]
      })
    }

    function Nx(TT, wT, NT, dT) {
      var yT;
      const rT = void 0 === dT ? kw[TT] : function(TT, wT) {
          if (null === wT) return TT;
          let NT = Tw.get(wT);
          return NT || (NT = {
            ...TT,
            powerPerOp: HT(TT, wT),
            farmMob: wT
          }, Tw.set(wT, NT)), NT
        }(kw[TT], dT),
        xT = wT && rT.couplable ? Ew(rT, NT) : rT;
      return 1e3 * (null !== (yT = xT.powerPerOp) && void 0 !== yT ? yT : 0) / xT.opMs
    }

    function dx(TT) {
      var wT, NT, dT, yT, rT, xT, YT, GT;
      let {
        message: oT
      } = TT;
      const {
        t: VT
      } = (0, By.G)(), hT = (TT, wT) => VT("buildAFactory2Game:powerPerSecond", {
        rate: dr(TT, wT)
      }), [mT, WT] = oT.baf2PowerGenerators, BT = oT.baf2PowerGeneratorFuel, FT = oT.baf2PowerSunPanels, RT = null !== (wT = oT.baf2PowerSunShare) && void 0 !== wT ? wT : 1, ST = oT.baf2PowerVaults, AT = oT.baf2PowerUsers, [DT, MT] = null !== (NT = oT.baf2PowerEngines) && void 0 !== NT ? NT : [0, 0], uT = null !== (dT = oT.baf2PowerEngineCells) && void 0 !== dT ? dT : 0, fT = null !== (yT = oT.baf2PowerPads) && void 0 !== yT ? yT : 0, kT = null !== (rT = oT.baf2PowerCharge) && void 0 !== rT ? rT : 0, [XT, UT] = null !== (xT = oT.baf2PowerReactors) && void 0 !== xT ? xT : [0, 0], [lT, bT] = null !== (YT = oT.baf2PowerBatteries) && void 0 !== YT ? YT : [0, 0];
      let gT = VT("buildAFactory2Game:powerEngineCells", {
        amount: String(uT)
      });
      uT > 0 && MT > 0 && (gT = VT("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(uT),
        time: xr(VT, uT * Tx / MT)
      }));
      let eT = VT("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(BT)
      });
      BT > 0 && WT > 0 && (eT = VT("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(BT),
        time: xr(VT, BT * tr / WT)
      }));
      const LT = mT + DT + FT + XT;
      return (0, Gr.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Gr.jsxs)("section", {
          children: [(0, Gr.jsxs)("h3", {
            children: [VT("buildAFactory2Game:powerMaking"), (0, Gr.jsx)("span", {
              children: hT(oT.baf2PowerMadePerS, "+")
            })]
          }), (0, Gr.jsxs)("ul", {
            children: [0 === LT && (0, Gr.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: VT("buildAFactory2Game:powerNoMakers")
            }), mT > 0 && (0, Gr.jsx)(wx, {
              item: "Generator",
              label: `${(0,py.g)(VT,"Generator")} \xd7${mT}`,
              note: `${VT("buildAFactory2Game:powerRunning",{amount:String(WT)})} \xb7 ${eT}`,
              value: hT(WT * Ir, "+"),
              dim: 0 === WT
            }), DT > 0 && (0, Gr.jsx)(wx, {
              item: "Volt Engine",
              label: `${(0,py.g)(VT,"Volt Engine")} \xd7${DT}`,
              note: `${VT("buildAFactory2Game:powerRunning",{amount:String(MT)})} \xb7 ${gT}`,
              value: hT(MT * Hr, "+"),
              dim: 0 === MT
            }), FT > 0 && (0, Gr.jsx)(wx, {
              item: "Solar Panel",
              label: `${(0,py.g)(VT,"Solar Panel")} \xd7${FT}`,
              note: VT(RT < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: hT(4 * FT * RT, "+")
            }), XT > 0 && (0, Gr.jsx)(wx, {
              item: "Reactor Frame",
              label: `${VT("buildAFactory2Game:powerReactors")} \xd7${XT}`,
              note: VT("buildAFactory2Game:powerRunning", {
                amount: String(UT)
              }),
              value: hT(null !== (GT = oT.baf2PowerReactorPerS) && void 0 !== GT ? GT : 0, "+"),
              dim: 0 === UT
            })]
          })]
        }), (0, Gr.jsxs)("section", {
          children: [(0, Gr.jsxs)("h3", {
            children: [VT("buildAFactory2Game:powerStorage"), (0, Gr.jsx)("span", {
              children: yw(oT.baf2PowerCap)
            })]
          }), (ST > 0 || lT > 0) && (0, Gr.jsxs)("ul", {
            children: [ST > 0 && (0, Gr.jsx)(wx, {
              item: "Charge Vault",
              label: `${(0,py.g)(VT,"Charge Vault")} \xd7${ST}`,
              value: `+${yw(8e3*ST)}`
            }), lT > 0 && (0, Gr.jsx)(wx, {
              item: "Battery Cell",
              label: `${VT("buildAFactory2Game:powerBatteries")} \xd7${lT}`,
              value: `+${yw(bT)}`
            })]
          })]
        }), (0, Gr.jsxs)("section", {
          children: [(0, Gr.jsxs)("h3", {
            children: [VT("buildAFactory2Game:powerUsing"), (0, Gr.jsx)("span", {
              children: hT(oT.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Gr.jsxs)("ul", {
            children: [0 === AT.length && 0 === fT && 0 === kT && (0, Gr.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: VT("buildAFactory2Game:powerNoUsers")
            }), AT.map((TT => {
              let [wT, NT, dT, yT, rT = 1, xT] = TT, YT = NT ? VT(Zr[rT - 1], {
                name: (0, py.g)(VT, wT)
              }) : (0, py.g)(VT, wT);
              return void 0 !== xT && (YT = VT("buildAFactory2Game:powerFarmName", {
                name: YT,
                mob: VT(IT(xT))
              })), (0, Gr.jsx)(wx, {
                item: wT,
                label: `${YT} \xd7${dT}`,
                note: VT("buildAFactory2Game:powerRunning", {
                  amount: String(yT)
                }),
                value: yT > 0 ? hT(yT * Nx(wT, NT, rT, xT), "\u2212") : VT("buildAFactory2Game:powerIdle"),
                dim: 0 === yT
              }, `${wT}|${NT}|${rT}|${xT}`)
            })), fT > 0 && (0, Gr.jsx)(wx, {
              item: "Charging Pad",
              label: `${(0,py.g)(VT,"Charging Pad")} \xd7${fT}`,
              value: VT("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), kT > 0 && (0, Gr.jsx)(wx, {
              item: "Homestead Core",
              label: VT("buildAFactory2Game:powerCharge"),
              value: hT(kT, "\u2212")
            }), oT.baf2PowerStarved > 0 && (0, Gr.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Gr.jsx)(Fy.d, {
                name: "triangle-exclamation"
              }), VT("buildAFactory2Game:powerStarved", {
                amount: String(oT.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var yx = NT(6490),
      rx = NT(1828),
      xx = NT(40089);
    class Yx extends xx.e {}

    function Gx(TT, wT) {
      const NT = () => {
          const NT = TT.get();
          if (!NT || !wT) return NT;
          const [dT, yT, rT] = NT.baf2PowerAt;
          return dT === wT[0] && yT === wT[1] && rT === wT[2] ? NT : null
        },
        [yT, rT] = (0, dT.useState)(NT);
      return (0, dT.useEffect)((() => (rT(NT()), TT.subscribe((() => {
        rT(NT())
      })))), [TT, ...null !== wT && void 0 !== wT ? wT : []]), yT
    }

    function ox(TT) {
      return {
        stored: TT.baf2PowerStored,
        cap: TT.baf2PowerCap,
        madePerS: TT.baf2PowerMadePerS,
        usedPerS: TT.baf2PowerUsedPerS
      }
    }

    function Vx(TT) {
      let {
        stored: wT,
        cap: NT
      } = TT;
      return (0, Gr.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Gr.jsx)("div", {
          style: {
            width: `${Math.min(100,100*wT/Math.max(1,NT))}%`
          }
        })
      })
    }

    function hx(TT) {
      let {
        figures: wT,
        labelled: NT = !1
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = wT.madePerS - wT.usedPerS, {
        text: rT,
        draining: xT
      } = function(TT, wT) {
        let {
          stored: NT,
          cap: dT,
          madePerS: yT,
          usedPerS: rT
        } = wT;
        const xT = yT - rT;
        return NT >= dT ? {
          text: TT("buildAFactory2Game:powerFull"),
          draining: !1
        } : xT > .05 ? {
          text: TT("buildAFactory2Game:powerFullIn", {
            time: xr(TT, (dT - NT) / xT)
          }),
          draining: !1
        } : xT < -.05 ? {
          text: TT("buildAFactory2Game:powerEmptyIn", {
            time: xr(TT, NT / -xT)
          }),
          draining: !0
        } : {
          text: TT("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(dT, wT);
      return (0, Gr.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Gr.jsx)(Vx, {
          stored: wT.stored,
          cap: wT.cap
        }), (0, Gr.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Gr.jsx)("span", {
            children: dT(NT ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: yw(wT.stored),
              cap: yw(wT.cap)
            })
          }), (0, Gr.jsxs)("span", {
            className: Vy()("Baf2PowerNet", {
              Draining: xT
            }),
            children: [dT("buildAFactory2Game:powerPerSecond", {
              rate: dr(Math.abs(yT), yT < 0 ? "\u2212" : "+")
            }), " \xb7 ", rT]
          })]
        })]
      })
    }

    function mx(TT) {
      let {
        stored: wT,
        cap: NT,
        rates: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)();
      return dT ? (0, Gr.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Gr.jsx)(hx, {
          figures: {
            stored: wT,
            cap: NT,
            madePerS: dT[0],
            usedPerS: dT[1]
          },
          labelled: !0
        })
      }) : (0, Gr.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Gr.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Gr.jsx)(Vx, {
            stored: wT,
            cap: NT
          }), (0, Gr.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Gr.jsx)("span", {
              children: yT("buildAFactory2Game:powerStoredLabelled", {
                stored: yw(wT),
                cap: yw(NT)
              })
            })
          })]
        })
      })
    }

    function Wx(TT) {
      let {
        store: wT,
        close: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = Gx(wT);
      return (0, Gr.jsx)(yx.e, {
        close: NT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2PowerTitle",
                children: dT("buildAFactory2Game:powerTitle")
              }), (0, Gr.jsx)("p", {
                children: dT("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Gr.jsx)(rx.k, {
              onClick: NT
            })]
          }), yT && (0, Gr.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Gr.jsx)(hx, {
              figures: ox(yT)
            }), (0, Gr.jsx)(dx, {
              message: yT
            })]
          })]
        })
      })
    }

    function Bx(TT) {
      var wT;
      let {
        kind: NT,
        def: yT,
        yN: rT,
        power: xT,
        stored: YT,
        cap: GT
      } = TT;
      const {
        t: oT
      } = (0, By.G)(), VT = Gx(xT, rT), [hT, mT] = (0, dT.useState)(!1);
      return (0, Gr.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Gr.jsx)(zr, {
          kind: NT,
          def: yT,
          input: null,
          tier: null !== (wT = null === VT || void 0 === VT ? void 0 : VT.baf2PowerTier) && void 0 !== wT ? wT : 1
        }), (0, Gr.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: oT("buildAFactory2Game:powerTitle")
        }), VT && (0, Gr.jsx)(hx, {
          figures: ox(VT)
        }), !VT && (0, Gr.jsx)(mx, {
          stored: YT,
          cap: GT,
          rates: null
        }), VT && (0, Gr.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            mT(!hT)
          },
          "aria-expanded": hT,
          children: oT(hT ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), VT && hT && (0, Gr.jsx)(dx, {
          message: VT
        })]
      })
    }
    class Fx {
      constructor(TT) {
        this.sendMessageToServer = TT, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(TT, wT) {
        this.sendMessageToServer(TT, wT)
      }
      sendIslandEdit(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = NT, this.send(TT, wT), this.islandEdits.count
      }
      syncIslandEdits(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: NT
        } = this, dT = wT - NT.lastAtMs < fy.e;
        NT.count = dT ? Math.max(NT.count, TT) : TT
      }
    }
    const Rx = (0, dT.createContext)(null);

    function Sx() {
      const TT = (0, dT.useContext)(Rx);
      if (!TT) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return TT
    }

    function Ax(TT, wT) {
      return null !== wT && void 0 !== wT ? wT : 1 === TT
    }

    function Dx(TT, wT) {
      return TT.every((TT => {
        var NT;
        let [dT, , yT] = TT;
        return !Ax(yT, null === (NT = wT.get(dT)) || void 0 === NT ? void 0 : NT.gh)
      }))
    }

    function Mx(TT, wT, NT) {
      if (0 === TT.size) return TT;
      const dT = new Map(TT);
      for (const [yT, rT] of TT) {
        const TT = wT.find((TT => {
          let [wT] = TT;
          return wT === yT
        }));
        (!TT || rT.gh === (1 === TT[2]) || rT.atMs < NT) && dT.delete(yT)
      }
      return dT
    }

    function ux(TT) {
      var wT;
      let {
        yN: NT,
        input: yT,
        drops: rT,
        seconds: xT
      } = TT;
      const {
        t: YT
      } = (0, By.G)(), GT = Sx(), [oT, VT] = (0, dT.useState)(new Map);
      (0, dT.useEffect)((() => {
        rT && VT((TT => Mx(TT, rT, Date.now() - fy.e)))
      }), [rT]), (0, dT.useEffect)((() => {
        const TT = function(TT, wT) {
          let NT = null;
          for (const {
              atMs: dT
            }
            of TT.values()) NT = null === NT ? dT : Math.min(NT, dT);
          return null === NT ? null : NT + wT
        }(oT, fy.e);
        if (null === TT || !rT) return;
        const wT = setTimeout((() => {
          VT((TT => Mx(TT, rT, Date.now() - fy.e)))
        }), Math.max(0, TT - Date.now()) + 1);
        return () => {
          clearTimeout(wT)
        }
      }), [oT, rT]);
      const hT = tT(yT),
        mT = null !== hT && null !== rT && Dx(rT, oT),
        WT = function(TT, wT, NT) {
          return null === TT || null === wT || Dx(wT, NT) ? 0 : OT[vT[TT]]
        }(hT, rT, oT);
      return (0, Gr.jsxs)(Rr, {
        title: YT("buildAFactory2Game:farmDropsTitle", {
          seconds: xT
        }),
        count: null !== (wT = null === rT || void 0 === rT ? void 0 : rT.length) && void 0 !== wT ? wT : 0,
        children: [WT > 0 && (0, Gr.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: YT("buildAFactory2Game:farmDropsPower", {
            power: String(WT)
          })
        }), (null === hT || !rT) && (0, Gr.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: YT("buildAFactory2Game:farmDropsEmpty")
        }), mT && (0, Gr.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: YT("buildAFactory2Game:farmDropsAllVoided")
        }), null !== hT && (null === rT || void 0 === rT ? void 0 : rT.map((TT => {
          var wT;
          let [dT, yT, rT] = TT;
          const xT = yT < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            hT = Ax(rT, null === (wT = oT.get(dT)) || void 0 === wT ? void 0 : wT.gh);
          return (0, Gr.jsxs)("li", {
            className: Vy()("Baf2Recipe Baf2FarmDrop", {
              Voided: !hT
            }),
            children: [(0, Gr.jsx)(hr, {
              item: dT,
              amount: 1
            }), (0, Gr.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, py.g)(YT, dT)
            }), (0, Gr.jsx)("span", {
              className: "Baf2FarmRate",
              children: YT(xT, {
                amount: String(yT)
              })
            }), (0, Gr.jsx)("button", {
              type: "button",
              className: Vy()("Baf2FarmToggle SmallTextBold", {
                Kept: hT
              }),
              "aria-pressed": hT,
              onClick: () => {
                VT(new Map(oT).set(dT, {
                  gh: !hT,
                  atMs: Date.now()
                })), GT.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [NT[0], NT[1], NT[2]],
                  baf2FarmVoidItem: dT
                })
              },
              children: YT(hT ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, dT)
        })))]
      })
    }
    var fx;
    const kx = String(null !== (fx = kw.Synthesizer.waterPerOp) && void 0 !== fx ? fx : 0);

    function Xx(TT) {
      let {
        yN: wT,
        taught: NT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), rT = Sx(), [xT, YT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        null !== xT && NT === xT && YT(null)
      }), [xT, NT]);
      const GT = null !== xT && void 0 !== xT ? xT : NT;
      let oT = yT("buildAFactory2Game:synthPick");
      return null !== GT && (oT = yT("buildAFactory2Game:synthGrows", {
        name: (0, py.g)(yT, GT),
        input: (0, py.g)(yT, Bw),
        water: kx
      })), (0, Gr.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Gr.jsx)("div", {
          className: Vy()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === GT
          }),
          children: oT
        }), (0, Gr.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Fw.map(((TT, NT) => {
            const dT = (0, py.g)(yT, TT),
              xT = TT === GT;
            return (0, Gr.jsx)("li", {
              children: (0, Gr.jsx)("button", {
                type: "button",
                className: Vy()("Baf2SynthTile", {
                  Selected: xT
                }),
                title: dT,
                "aria-label": dT,
                "aria-pressed": xT,
                onClick: () => {
                  xT || (YT(TT), rT.send("baf2Synth", {
                    baf2SynthAt: [wT[0], wT[1], wT[2]],
                    baf2SynthChoice: NT
                  }))
                },
                children: (0, Gr.jsx)(Ry.b, {
                  itemName: TT,
                  amount: 0
                })
              })
            }, TT)
          }))
        })]
      })
    }
    const Ux = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function lx(TT) {
      let {
        kind: wT,
        tier: NT,
        coupled: dT,
        level: yT,
        slot: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), GT = dw(Uw);
      if (!dT && null !== NT && NT < GT) return (0, Gr.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Gr.jsx)(Fy.d, {
            name: "lock"
          })
        }), (0, Gr.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: xT("buildAFactory2Game:upgradeLocked")
        }), (0, Gr.jsx)("span", {
          className: "Baf2TierTag",
          children: xT("buildAFactory2Game:tierTag", {
            tier: String(GT)
          })
        })]
      });
      const oT = function(TT, wT) {
          if (YT() && "Crusher" !== TT && null !== wT) {
            if (bx(bw, wT)) return {
              item: bw,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (bx(lw, wT)) return {
              item: lw,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Uw,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(wT, NT),
        VT = xT(dT ? Ux[yT - 1] : oT.emptyKey),
        hT = null !== NT ? function(TT, wT, NT, dT) {
          if (!YT() || !NT || "Crusher" === TT || wT < 10) return null;
          const yT = dw(bw);
          if (dT < 3 && yT > 1 && (2 === dT || wT >= yT)) return {
            tier: yT,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const rT = dw(lw);
          if (1 === dT && rT > 1) return {
            tier: rT,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(wT, NT, dT, yT) : null;
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2UpgradeSocket", {
          Fitted: dT
        }),
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [dT && rT, !dT && (0, Gr.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Gr.jsx)(Ry.b, {
              itemName: oT.item,
              amount: 0
            })
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Gr.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: xT("buildAFactory2Game:upgradeTitle")
          }), (0, Gr.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: VT
          }), dT && yT >= 2 && "Crusher" === wT && (0, Gr.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: xT("buildAFactory2Game:couplerCrusherHint")
          }), hT && null !== NT && NT < hT.tier && (0, Gr.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Gr.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Gr.jsx)(Fy.d, {
                name: "lock"
              })
            }), xT(hT.lockedKey), (0, Gr.jsx)("span", {
              className: "Baf2TierTag",
              children: xT("buildAFactory2Game:tierTag", {
                tier: String(hT.tier)
              })
            })]
          }), hT && null !== NT && NT >= hT.tier && (0, Gr.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: xT(hT.nextKey)
          })]
        })]
      })
    }

    function bx(TT, wT) {
      const NT = dw(TT);
      return NT > 1 && wT >= NT
    }
    var gx = NT(41050);
    const ex = (0, rw.H)(kw.Condenser, kw.Condenser.fluidMade),
      Lx = .05;
    class Ex extends xx.e {}

    function ix(TT) {
      return dr(TT, "")
    }

    function cx(TT, wT, NT) {
      return TT(wT ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: NT
      })
    }

    function Kx(TT, wT, NT, dT) {
      return NT <= Lx && dT <= Lx ? null : dT <= Lx || NT <= Lx ? cx(TT, wT, dT <= Lx ? dr(NT, "+") : dr(dT, "\u2212")) : TT(wT ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: ix(NT),
        used: ix(dT)
      })
    }

    function jx(TT, wT) {
      return Math.min(100, 100 * TT / Math.max(1, wT))
    }

    function Px(TT) {
      let {
        stored: wT,
        cap: NT,
        netPerS: dT,
        rates: yT,
        cryo: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), YT = function(TT, wT, NT, dT) {
        return NT <= 0 ? TT("buildAFactory2Game:waterNoStorage") : wT >= NT ? TT("buildAFactory2Game:powerFull") : dT > Lx ? TT("buildAFactory2Game:powerFullIn", {
          time: xr(TT, (NT - wT) / dT)
        }) : dT < -.05 ? wT <= 0 ? TT("buildAFactory2Game:waterEmpty") : TT("buildAFactory2Game:powerEmptyIn", {
          time: xr(TT, wT / -dT)
        }) : TT("buildAFactory2Game:powerSteady")
      }(xT, wT, NT, dT), GT = NT > 0 && wT < NT && Math.abs(dT) <= Lx, oT = xT(rT ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), VT = null !== yT ? `${yT} \xb7 ${YT}` : GT ? oT : `${oT} \xb7 ${YT}`;
      return (0, Gr.jsxs)(Gr.Fragment, {
        children: [(0, Gr.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Gr.jsx)("div", {
            style: {
              width: `${jx(wT,NT)}%`
            }
          })
        }), (0, Gr.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Gr.jsx)("span", {
            children: NT > 0 && xT("buildAFactory2Game:powerStored", {
              stored: (0, rw.U)(wT),
              cap: (0, rw.U)(NT)
            })
          }), (0, Gr.jsx)("span", {
            className: Vy()("Baf2WaterNet", {
              Draining: dT < -.05
            }),
            children: VT
          })]
        })]
      })
    }

    function qx(TT) {
      let {
        water: wT,
        at: NT,
        side: dT = null
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), rT = Sx(), [xT, YT, GT] = wT;
      return (0, Gr.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Gr.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: yT(null === dT ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${dT}`)
          }), (0, Gr.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              rT.send(rw.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [NT[0], NT[1], NT[2]],
                baf2WaterOpenCryo: "cryoOut" === dT
              })
            },
            children: yT("buildAFactory2Game:waterDetails")
          })]
        }), (0, Gr.jsx)(Px, {
          stored: xT,
          cap: YT,
          netPerS: GT,
          rates: cx(yT, "cryoOut" === dT, dr(Math.abs(GT), GT < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === dT
        })]
      })
    }

    function zx(TT, wT) {
      var NT, dT, yT;
      const rT = !0 === wT.baf2WaterCryo,
        xT = null !== (NT = null === (dT = wT.baf2WaterMakers.find((TT => TT[0] === (rT ? rw.e : "Condenser")))) || void 0 === dT ? void 0 : dT[1]) && void 0 !== NT ? NT : 0,
        YT = [],
        GT = (wT, NT, dT) => {
          wT > 0 && YT.push(TT(1 === wT ? NT : dT, {
            count: String(wT)
          }))
        };
      return rT ? GT(xT, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : GT(xT, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), GT(null !== (yT = wT.baf2WaterPipes) && void 0 !== yT ? yT : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), GT(wT.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), YT.join(" \xb7 ")
    }

    function sx(TT, wT) {
      if (!0 === wT.baf2WaterCryo) return function(TT, wT) {
        const NT = kw[rw.e];
        switch (wT.baf2WaterThis) {
          case "pipe":
            return {
              text: TT("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: TT("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var dT;
            const [yT, rT] = null !== (dT = wT.baf2WaterThisRates) && void 0 !== dT ? dT : [(0, rw.H)(NT, NT.cryoMade), (0, rw.H)(NT, NT.powerPerOp)];
            return !0 === wT.baf2WaterDriven ? {
              text: TT("buildAFactory2Game:cryoThisMixerDriven", {
                rate: ix(yT)
              }),
              bad: !1
            } : {
              text: TT("buildAFactory2Game:cryoThisMixer", {
                rate: ix(yT),
                power: ix(rT)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: TT("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(TT, wT);
      const NT = !0 === wT.baf2WaterDriven,
        dT = kw.Condenser;
      switch (wT.baf2WaterThis) {
        case "pipe":
          return {
            text: TT("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: TT("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: TT("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: TT("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: TT("buildAFactory2Game:waterThisTank", {
              tank: (0, rw.U)(rw.v),
              cap: (0, rw.U)(wT.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var yT;
          const [rT, xT] = null !== (yT = wT.baf2WaterThisRates) && void 0 !== yT ? yT : [ex, (0, rw.H)(dT, dT.powerPerOp)];
          return NT ? {
            text: TT("buildAFactory2Game:waterThisCondenserDriven", {
              rate: ix(rT)
            }),
            bad: !1
          } : {
            text: TT("buildAFactory2Game:waterThisCondenser", {
              rate: ix(rT),
              power: ix(xT)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: TT("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function ax(TT, wT) {
      const NT = wT.baf2WaterMakers.some((TT => !0 === TT[5]));
      if (!0 === wT.baf2WaterCryo) {
        const dT = wT.baf2WaterUsedPerS - wT.baf2WaterMadePerS,
          yT = NT || dT <= Lx ? 0 : (0, rw.G)(dT);
        return 0 === yT ? null : yT > 1 ? TT("buildAFactory2Game:cryoNextMixers", {
          mixers: String(yT)
        }) : TT("buildAFactory2Game:cryoNextOne")
      }
      const dT = NT ? null : function(TT, wT) {
        const NT = wT - TT;
        return NT <= Lx ? null : Math.ceil(NT / ex)
      }(wT.baf2WaterMadePerS, wT.baf2WaterUsedPerS);
      return null === dT ? null : dT > 1 ? TT("buildAFactory2Game:waterNextCondensers", {
        condensers: String(dT)
      }) : TT("buildAFactory2Game:waterNextOne")
    }

    function px(TT) {
      let {
        item: wT,
        label: NT,
        note: dT,
        value: yT,
        dim: rT,
        bad: xT
      } = TT;
      return (0, Gr.jsxs)("li", {
        className: Vy()("Baf2WaterRow", {
          Dim: rT,
          Bad: xT
        }),
        children: [(0, Gr.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Gr.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Gr.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: NT
          }), dT && (0, Gr.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: dT
          })]
        }), (0, Gr.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: yT
        })]
      })
    }

    function nx(TT) {
      return gx.p[TT] ? TT : "Reactor Port"
    }

    function vx(TT) {
      let {
        message: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), dT = !0 === wT.baf2WaterCryo, yT = (TT, wT) => cx(NT, dT, dr(TT, wT));
      return (0, Gr.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Gr.jsxs)("section", {
          children: [(0, Gr.jsxs)("h3", {
            children: [NT("buildAFactory2Game:waterMakes"), (0, Gr.jsx)("span", {
              children: yT(wT.baf2WaterMadePerS, "+")
            })]
          }), (0, Gr.jsxs)("ul", {
            children: [0 === wT.baf2WaterMakers.length && (0, Gr.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: NT(dT ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), wT.baf2WaterMakers.map((TT => {
              let [wT, dT, rT, xT, YT, GT] = TT;
              const oT = NT("buildAFactory2Game:powerRunning", {
                amount: String(rT)
              });
              let VT = YT > 0 ? NT("buildAFactory2Game:waterMakerPower", {
                running: oT,
                power: ix(YT)
              }) : oT;
              return GT && (VT = NT(0 === rT && xT <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Gr.jsx)(px, {
                item: wT,
                label: `${(0,py.g)(NT,wT)} \xd7${dT}`,
                note: VT,
                value: rT > 0 || GT && xT > 0 ? yT(xT, "+") : NT("buildAFactory2Game:powerIdle"),
                dim: 0 === rT && !GT,
                bad: GT
              }, wT)
            }))]
          })]
        }), (0, Gr.jsxs)("section", {
          children: [(0, Gr.jsxs)("h3", {
            children: [NT("buildAFactory2Game:waterUses"), (0, Gr.jsx)("span", {
              children: yT(wT.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Gr.jsxs)("ul", {
            children: [0 === wT.baf2WaterUsers.length && (0, Gr.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: NT(dT ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), wT.baf2WaterUsers.map((TT => {
              let [wT, dT, rT, xT] = TT;
              const YT = gx.p[wT] ? (0, py.g)(NT, wT) : wT;
              return (0, Gr.jsx)(px, {
                item: nx(wT),
                label: dT > 1 ? `${YT} \xd7${dT}` : YT,
                note: xT ? NT("buildAFactory2Game:waterPortFirst") : void 0,
                value: rT > 0 ? yT(rT, "\u2212") : NT("buildAFactory2Game:powerIdle"),
                dim: 0 === rT
              }, wT)
            }))]
          })]
        })]
      })
    }

    function Jx(TT) {
      var wT, NT, dT, yT, rT;
      let {
        store: xT,
        close: YT
      } = TT;
      const {
        t: GT
      } = (0, By.G)(), oT = (0, xx.h)(xT), VT = null !== (wT = null === oT || void 0 === oT ? void 0 : oT.baf2WaterStored) && void 0 !== wT ? wT : 0, hT = null !== (NT = null === oT || void 0 === oT ? void 0 : oT.baf2WaterCap) && void 0 !== NT ? NT : 0, mT = null !== (dT = null === oT || void 0 === oT ? void 0 : oT.baf2WaterMadePerS) && void 0 !== dT ? dT : 0, WT = null !== (yT = null === oT || void 0 === oT ? void 0 : oT.baf2WaterUsedPerS) && void 0 !== yT ? yT : 0, BT = null !== (rT = null === oT || void 0 === oT ? void 0 : oT.baf2WaterNetPerS) && void 0 !== rT ? rT : mT - WT, FT = oT && sx(GT, oT), RT = oT && ax(GT, oT), ST = !0 === (null === oT || void 0 === oT ? void 0 : oT.baf2WaterCryo);
      return (0, Gr.jsx)(yx.e, {
        close: YT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== oT && hT <= 0 ? (0, Gr.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Gr.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Gr.jsx)(Ry.b, {
                  itemName: ST ? rN.g : rw.l,
                  amount: 0
                })
              }), (0, Gr.jsxs)("div", {
                children: [(0, Gr.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: GT(ST ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), oT && (0, Gr.jsx)("p", {
                  children: zx(GT, oT)
                })]
              })]
            }), (0, Gr.jsx)(rx.k, {
              onClick: YT
            })]
          }), oT && FT && (0, Gr.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Gr.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Gr.jsx)(Px, {
                stored: VT,
                cap: hT,
                netPerS: BT,
                cryo: ST,
                rates: Kx(GT, ST, mT, WT)
              })
            }), (0, Gr.jsx)("div", {
              className: Vy()("Baf2WaterThis", {
                Bad: FT.bad
              }),
              children: FT.text
            }), oT.baf2WaterDriven && (0, Gr.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Gr.jsx)(Fy.d, {
                name: "bolt"
              }), GT(ST ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), RT && (0, Gr.jsx)("p", {
              className: "Baf2WaterNext",
              children: RT
            }), (0, Gr.jsx)(vx, {
              message: oT
            })]
          })]
        })
      })
    }

    function Ox(TT) {
      let {
        requests: wT,
        children: NT
      } = TT;
      return (0, Gr.jsx)(Rx.Provider, {
        value: wT,
        children: (0, Gr.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: TT => {
            TT.repeat && "Enter" === TT.key && (TT.preventDefault(), TT.stopPropagation())
          },
          children: NT
        })
      })
    }
    class Cx {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(TT, wT) {
        const NT = this.get(TT);
        NT && null === wT.opLeftMs && null === wT.fuelLeftMs && wT.status === NT.status ? wT = {
          ...wT,
          opLeftMs: NT.opLeftMs,
          fuelLeftMs: NT.fuelLeftMs,
          burning: NT.burning
        } : this.updates++, this.pos = TT, this.view = wT;
        for (const dT of this.listeners) dT()
      }
      get(TT) {
        return null !== this.pos && this.pos[0] === TT[0] && this.pos[1] === TT[1] && this.pos[2] === TT[2] ? this.view : null
      }
      forget(TT) {
        null !== this.get(TT) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function Zx(TT, wT, NT, dT) {
      return "noFuel" === wT && dT && !Zw(kw[TT]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === wT && !0 === (null === NT || void 0 === NT ? void 0 : NT.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === wT && !0 === (null === NT || void 0 === NT ? void 0 : NT.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === wT && !0 === (null === NT || void 0 === NT ? void 0 : NT.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === wT && !0 === (null === NT || void 0 === NT ? void 0 : NT.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : Ix(wT, NT) ? "buildAFactory2Game:machineStatus_noInputShort" : function(TT, wT) {
        const NT = kw[TT];
        if ("noFuel" === wT && void 0 !== NT.fuels) return Zw(NT) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (NT.mobFarm && ("noInput" === wT || "badInput" === wT)) return `buildAFactory2Game:machineStatus_${wT}MobFarm`;
        if ("outputFull" === wT && (void 0 !== NT.table || NT.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === wT && Pw(NT)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== NT.cryoMade && ("noInput" === wT || "noOutlet" === wT || "fluidFull" === wT)) return `buildAFactory2Game:machineStatus_${wT}Mixer`;
        return `buildAFactory2Game:machineStatus_${wT}`
      }(TT, wT)
    }

    function Ix(TT, wT) {
      return "noInput" === TT && null !== wT && void 0 !== wT && wT.input && wT.inputShort ? {
        input: wT.input,
        short: wT.inputShort
      } : null
    }

    function tx(TT) {
      return hy(TT) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== TT.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Qx(TT) {
      const wT = (0, pT.Jd)(TT);
      return `Baf2Pane Baf2Pane${wT.charAt(0).toUpperCase()}${wT.slice(1)}`
    }

    function Hx(TT, wT) {
      const [NT, yT] = (0, dT.useState)((() => TT.get(wT)));
      return (0, dT.useEffect)((() => {
        yT(TT.get(wT));
        const NT = TT.subscribe((() => {
          yT(TT.get(wT))
        }));
        return () => {
          NT(), TT.forget(wT)
        }
      }), [TT, ...wT]), NT
    }

    function TY(TT, wT, NT, dT) {
      const yT = kw[TT],
        rT = wT && yT.couplable ? Ew(yT, NT) : yT,
        xT = null !== dT && Jw(rT) ? function(TT, wT) {
          var NT;
          return null !== (NT = null !== wT && Jw(TT) ? Qw[wT] : void 0) && void 0 !== NT ? NT : TT.opMs
        }(rT, Hw(dT)) : rT.opMs;
      return xT === rT.opMs ? rT : {
        ...rT,
        opMs: xT
      }
    }

    function wY(TT) {
      let {
        running: wT,
        opMs: NT,
        opLeftMs: dT,
        updateCount: yT
      } = TT;
      return (0, Gr.jsx)("div", {
        className: Vy()("Baf2MachineProgress", {
          Running: wT
        }),
        children: (0, Gr.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: NT / 1e3 + "s",
            animationDelay: null === dT ? void 0 : (dT - NT) / 1e3 + "s"
          }
        }, yT)
      })
    }

    function NY(TT) {
      let {
        running: wT,
        leftMs: NT,
        periodMs: dT,
        updateCount: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), xT = Math.min(Math.max(null !== NT && void 0 !== NT ? NT : 0, 0), dT), YT = wT && xT > 0, GT = rT("buildAFactory2Game:machineBarFuel");
      return (0, Gr.jsx)("div", {
        className: Vy()("Baf2FuelBurn", {
          Draining: YT
        }),
        role: "img",
        title: GT,
        "aria-label": GT,
        children: (0, Gr.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: YT ? {
            animationDuration: dT / 1e3 + "s",
            animationDelay: (xT - dT) / 1e3 + "s"
          } : {
            transform: `scaleY(${xT/dT})`
          }
        }, yT)
      })
    }

    function dY(TT, wT, NT) {
      let [dT, yT] = NT;
      const rT = 1 !== dT ? Wy(wT) : null;
      return {
        amount: dT,
        have: yT,
        item: TT(rT || (0, py.c)(wT))
      }
    }

    function yY(TT) {
      return Jw(TT) ? "buildAFactory2Game:machineBarMining" : Ow(TT) ? "buildAFactory2Game:machineBarCutting" : void 0 !== TT.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function rY(TT) {
      var wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT;
      let {
        kind: MT,
        yN: uT,
        store: fT,
        power: kT,
        renderSlot: XT
      } = TT;
      const {
        t: UT
      } = (0, By.G)(), lT = Hx(fT, uT), bT = kw[MT], gT = null !== (wT = null === lT || void 0 === lT ? void 0 : lT.coupled) && void 0 !== wT && wT, eT = null !== (NT = null === lT || void 0 === lT ? void 0 : lT.couplerLevel) && void 0 !== NT ? NT : 1, LT = TY(MT, gT, eT, null !== (dT = null === lT || void 0 === lT || null === (yT = lT.dug) || void 0 === yT ? void 0 : yT.item) && void 0 !== dT ? dT : null), ET = null !== (rT = null === lT || void 0 === lT ? void 0 : lT.status) && void 0 !== rT ? rT : null, iT = null !== (xT = null === lT || void 0 === lT ? void 0 : lT.power) && void 0 !== xT ? xT : null, cT = null !== (YT = null === lT || void 0 === lT ? void 0 : lT.opLeftMs) && void 0 !== YT ? YT : null, KT = null !== (GT = null === lT || void 0 === lT ? void 0 : lT.dug) && void 0 !== GT ? GT : null, jT = null !== KT && Jw(bT) ? Qw[null !== (oT = Hw(KT.item)) && void 0 !== oT ? oT : ""] : void 0, PT = void 0 === jT ? null : 6e4 / jT, qT = null !== (VT = null === lT || void 0 === lT ? void 0 : lT.powerCap) && void 0 !== VT ? VT : 4e3, zT = null !== (hT = null === lT || void 0 === lT ? void 0 : lT.tier) && void 0 !== hT ? hT : null, sT = void 0 !== LT.powerMade, aT = null !== bT.fuelSlot ? XT(bT.fuelSlot) : null, pT = Lw(bT), nT = !gT && !0 === (null === lT || void 0 === lT ? void 0 : lT.fuelFed), vT = !gT && !0 === (null === lT || void 0 === lT ? void 0 : lT.fuelFeeds), JT = null !== bT.fuelSlot && !gT, OT = null !== (mT = null === lT || void 0 === lT ? void 0 : lT.fuelLeftMs) && void 0 !== mT ? mT : null, CT = function(TT, wT, NT) {
        var dT;
        const yT = null === wT ? void 0 : Iw[wT];
        return Math.max(null !== (dT = null !== yT && void 0 !== yT ? yT : NT) && void 0 !== dT ? dT : 0, TT.opMs)
      }(LT, null !== (WT = null === lT || void 0 === lT ? void 0 : lT.burning) && void 0 !== WT ? WT : null, OT), ZT = null !== (BT = null === lT || void 0 === lT ? void 0 : lT.fuelKeep) && void 0 !== BT ? BT : null, IT = null === ET ? null : Zx(MT, ET, lT, nT), tT = null === ET ? null : Ix(ET, lT);
      return (0, Gr.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Gr.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: UT((0, py.c)(MT))
          }), KT && (0, Gr.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [UT("Tree Cutter" === MT ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Gr.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Gr.jsx)(Ry.b, {
                itemName: KT.item,
                amount: 0
              })
            }), (0, Gr.jsx)(Sy.d, {
              text: KT.name
            })]
          }), null !== PT && (0, Gr.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: UT("buildAFactory2Game:machineDigsFixed", {
              perMin: String(PT)
            })
          }), (null === lT || void 0 === lT ? void 0 : lT.field) && (0, Gr.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Gr.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Gr.jsx)(Ry.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), UT("buildAFactory2Game:machineField", {
              planted: String(lT.field[0]),
              ripe: String(lT.field[1])
            })]
          }), (0, Gr.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Gr.jsxs)("div", {
              className: Vy()("Baf2MachineColumn", {
                Baf2Burns: JT
              }),
              children: [null !== LT.inputSlot && (0, Gr.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Gr.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: UT(tx(LT))
                }), XT(LT.inputSlot)]
              }), null !== bT.fuelSlot && !gT && (0, Gr.jsxs)("div", {
                className: Vy()("Baf2MachineSlot", {
                  Baf2FuelFed: nT
                }),
                children: [(0, Gr.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [nT && (0, Gr.jsx)(Fy.d, {
                    name: "fire"
                  }), UT("buildAFactory2Game:machineFuel")]
                }), (0, Gr.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Gr.jsx)(NY, {
                    running: "running" === ET,
                    leftMs: OT,
                    periodMs: CT,
                    updateCount: fT.updateCount
                  }), aT]
                })]
              }), null !== bT.fuelSlot && gT && (0, Gr.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Gr.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: UT("buildAFactory2Game:machineFuel")
                }), (0, Gr.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: UT("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": UT("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Gr.jsx)(Fy.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Gr.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Gr.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: UT(yY(LT))
              }), (0, Gr.jsx)(wY, {
                running: "running" === ET,
                opMs: LT.opMs,
                opLeftMs: cT,
                updateCount: fT.updateCount
              })]
            }), LT.outputSlots.length > 0 && (0, Gr.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Gr.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: UT("buildAFactory2Game:machineOutput")
              }), (0, Gr.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: LT.outputSlots.map((TT => (0, Gr.jsx)("div", {
                  children: XT(TT)
                }, TT)))
              })]
            }), null !== iT && sT && (0, Gr.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Gr.jsx)("div", {
                style: {
                  height: 100 * iT / qT + "%"
                }
              })
            })]
          }), JT && null !== ZT && (0, Gr.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Gr.jsx)(Fy.d, {
              name: "arrows-rotate"
            }), UT(Ow(LT) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ZT)
            })]
          }), (nT || vT) && (0, Gr.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Gr.jsx)(Fy.d, {
              name: "fire"
            }), UT(nT ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), bT.couplable && (0, Gr.jsx)(lx, {
            kind: MT,
            tier: zT,
            coupled: gT,
            level: eT,
            slot: pT === bT.fuelSlot ? aT : null !== pT ? XT(pT) : null
          }), null !== iT && !sT && !0 === (null === lT || void 0 === lT ? void 0 : lT.reactorPowered) && (0, Gr.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: UT("buildAFactory2Game:machineReactorPowered")
          }), null !== iT && !sT && !0 !== (null === lT || void 0 === lT ? void 0 : lT.reactorPowered) && (0, Gr.jsx)(mx, {
            stored: iT,
            cap: qT,
            rates: null !== (FT = null === lT || void 0 === lT ? void 0 : lT.powerRates) && void 0 !== FT ? FT : null
          }), (null === lT || void 0 === lT ? void 0 : lT.water) && (0, Gr.jsx)(qx, {
            water: lT.water,
            at: uT,
            side: lT.cryo ? "waterIn" : null
          }), (null === lT || void 0 === lT ? void 0 : lT.cryo) && (0, Gr.jsx)(qx, {
            water: lT.cryo,
            at: uT,
            side: "cryoOut"
          }), null !== lT && void 0 !== lT && lT.inertCoupler ? (0, Gr.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: UT("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, py.g)(UT, lT.inertCoupler)
            })
          }) : null !== IT && (0, Gr.jsx)("div", {
            className: Vy()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ET
            }),
            children: UT(IT, tT ? dY(UT, tT.input, tT.short) : void 0)
          })]
        }), (0, Gr.jsxs)("div", {
          className: Vy()("Baf2MachineSide", {
            Baf2SynthSide: Pw(bT)
          }),
          children: [Pw(bT) && (0, Gr.jsx)(Xx, {
            yN: uT,
            taught: null !== (RT = null === lT || void 0 === lT ? void 0 : lT.taught) && void 0 !== RT ? RT : null
          }, uT.join(",")), sT && (0, Gr.jsx)(Bx, {
            kind: MT,
            def: LT,
            yN: uT,
            power: kT,
            stored: null !== iT && void 0 !== iT ? iT : 0,
            cap: qT
          }), QT(bT) && (0, Gr.jsx)(ux, {
            yN: uT,
            input: null !== (ST = null === lT || void 0 === lT ? void 0 : lT.input) && void 0 !== ST ? ST : null,
            drops: null !== (AT = null === lT || void 0 === lT ? void 0 : lT.farm) && void 0 !== AT ? AT : null,
            seconds: String(LT.opMs / 1e3)
          }), !sT && !QT(bT) && !Pw(bT) && (0, Gr.jsx)(zr, {
            kind: MT,
            def: LT,
            input: null !== (DT = null === lT || void 0 === lT ? void 0 : lT.input) && void 0 !== DT ? DT : null,
            tier: null !== zT && void 0 !== zT ? zT : 1,
            noSeeds: !0 === (null === lT || void 0 === lT ? void 0 : lT.noSeeds)
          })]
        })]
      })
    }

    function xY(TT, wT, NT, dT) {
      var yT;
      const rT = kw[TT],
        xT = [rT.inputSlot, rT.fuelSlot, ...null !== (yT = rT.inputSlots) && void 0 !== yT ? yT : []].filter((TT => null !== TT));
      return {
        render: yT => {
          let {
            yN: rT,
            renderSlot: xT
          } = yT;
          return (0, Gr.jsx)(Ox, {
            requests: dT,
            children: (0, Gr.jsx)(rY, {
              kind: TT,
              yN: rT,
              store: wT,
              power: NT,
              renderSlot: xT
            })
          })
        },
        quickMoveRange: xT.length > 0 ? [Math.min(...xT), Math.max(...xT) + 1] : [0, 0],
        className: Qx(TT)
      }
    }
    const YY = "Assembler";

    function GY(TT) {
      var wT, NT, dT, yT, rT, xT, YT, GT, oT;
      let {
        yN: VT,
        store: hT,
        renderSlot: mT
      } = TT;
      const {
        t: WT
      } = (0, By.G)(), BT = Hx(hT, VT), FT = null !== (wT = null === BT || void 0 === BT ? void 0 : BT.tier) && void 0 !== wT ? wT : 1, RT = null !== (NT = null === BT || void 0 === BT ? void 0 : BT.taught) && void 0 !== NT ? NT : null, ST = aw(YY, {
        coupled: !1,
        taught: RT
      }), AT = null !== (dT = ST.bench) && void 0 !== dT ? dT : null, DT = null !== (yT = null === BT || void 0 === BT ? void 0 : BT.status) && void 0 !== yT ? yT : null, MT = null !== (rT = null === BT || void 0 === BT ? void 0 : BT.power) && void 0 !== rT ? rT : null, uT = null !== (xT = null === BT || void 0 === BT ? void 0 : BT.powerCap) && void 0 !== xT ? xT : 4e3;
      return (0, Gr.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Gr.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: WT((0, py.c)(YY))
          }), AT && (0, Gr.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [WT("buildAFactory2Game:benchMakes"), (0, Gr.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Gr.jsx)(Ry.b, {
                itemName: AT.output,
                amount: 0
              })
            }), (null === BT || void 0 === BT ? void 0 : BT.taughtName) && (0, Gr.jsx)(Sy.d, {
              text: BT.taughtName
            }), AT.outputAmount > 1 && (0, Gr.jsxs)("span", {
              children: ["\xd7", AT.outputAmount]
            })]
          }), !AT && (0, Gr.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: WT("buildAFactory2Game:benchTeachHint")
          }), (0, Gr.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Gr.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (YT = ST.inputSlots) && void 0 !== YT ? YT : []).map(((TT, wT) => {
                const NT = null === AT || void 0 === AT ? void 0 : AT.inputs[wT];
                return (0, Gr.jsxs)("div", {
                  className: Vy()("Baf2BenchInput", {
                    Spare: !NT
                  }),
                  children: [(0, Gr.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [mT(TT), NT && (0, Gr.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Gr.jsx)(Ry.b, {
                        itemName: NT.item,
                        amount: 0
                      })
                    })]
                  }), (0, Gr.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: NT ? `\xd7${NT.amount}` : "\xa0"
                  })]
                }, TT)
              }))
            }), (0, Gr.jsx)(wY, {
              running: "running" === DT,
              opMs: ST.opMs,
              opLeftMs: null !== (GT = null === BT || void 0 === BT ? void 0 : BT.opLeftMs) && void 0 !== GT ? GT : null,
              updateCount: hT.updateCount
            }), (0, Gr.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Gr.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: WT("buildAFactory2Game:machineOutput")
              }), (0, Gr.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ST.outputSlots.map((TT => (0, Gr.jsx)("div", {
                  children: mT(TT)
                }, TT)))
              })]
            })]
          }), null !== MT && (0, Gr.jsx)(mx, {
            stored: MT,
            cap: uT,
            rates: null !== (oT = null === BT || void 0 === BT ? void 0 : BT.powerRates) && void 0 !== oT ? oT : null
          }), null !== DT && (0, Gr.jsx)("div", {
            className: Vy()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== DT
            }),
            children: WT(Zx(YY, DT, BT, !1))
          }), AT && AT.inputs.length > 1 && (0, Gr.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: WT("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Gr.jsx)(ar, {
            taught: RT,
            tier: FT
          }), AT && (0, Gr.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: WT("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function oY(TT) {
      var wT;
      const NT = null !== (wT = kw[YY].inputSlots) && void 0 !== wT ? wT : [];
      return {
        render: wT => {
          let {
            yN: NT,
            renderSlot: dT
          } = wT;
          return (0, Gr.jsx)(GY, {
            yN: NT,
            store: TT,
            renderSlot: dT
          })
        },
        quickMoveRange: [Math.min(...NT), Math.max(...NT) + 1],
        className: Qx(YY)
      }
    }
    var VY = NT(120),
      hY = NT(1337),
      mY = NT(3777);
    const WY = 600,
      BY = .5,
      FY = 4,
      RY = 1200,
      SY = 140,
      AY = 100,
      DY = 32,
      MY = 16,
      uY = 100.5,
      fY = 90,
      kY = 1.5,
      XY = 50;

    function UY(TT) {
      switch (uN(TT)) {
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
    const lY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bY(TT) {
      const wT = Math.ceil(60 * TT / AY);
      return {
        fuel: Math.max(DY, wT),
        waste: Math.max(MY, wT)
      }
    }

    function gY(TT, wT, NT) {
      const [dT, yT, rT] = [TT - 2, wT - 2, NT - 2];
      return 2 * (dT * yT + yT * rT + rT * dT) * SY
    }

    function eY(TT, wT, NT) {
      return Math.max(0, TT - 2) * Math.max(0, wT - 2) * Math.max(0, NT - 2)
    }

    function LY(TT, wT) {
      const [NT, dT, yT] = TT, rT = NT * dT * yT, xT = new Float32Array(rT);
      let YT = 0,
        GT = 0,
        oT = 0,
        VT = 0,
        hT = 0;
      const mT = (TT, rT, xT) => TT < 0 || TT >= NT || rT < 0 || rT >= dT || xT < 0 || xT >= yT ? 0 : wT[(rT * yT + xT) * NT + TT];
      for (let RT = 0; RT < dT; RT++)
        for (let TT = 0; TT < yT; TT++)
          for (let dT = 0; dT < NT; dT++) {
            const rT = (RT * yT + TT) * NT + dT,
              WT = wT[rT];
            if (1 === WT) {
              YT++;
              let wT = 0;
              for (const [NT, yT, rT] of lY) {
                const xT = mT(dT + NT, RT + yT, TT + rT);
                1 !== xT && 2 !== xT || wT++
              }
              xT[rT] = WY * (1 + BY * Math.min(wT, FY)), VT += xT[rT]
            } else if (2 === WT) GT++;
            else if (3 === WT) {
              oT++;
              lY.some((wT => {
                let [NT, yT, rT] = wT;
                return 1 === mT(dT + NT, RT + yT, TT + rT)
              })) && (hT += RY)
            }
          }
      const WT = gY(NT + 2, dT + 2, yT + 2),
        BT = Math.min(VT, hT, WT),
        FT = YT > 0 ? VT * AY / YT : 0;
      return {
        rods: YT,
        graphite: GT,
        channels: oT,
        fuelHeat: VT,
        cooling: hT,
        size: WT,
        max: BT,
        vol: rT,
        powerPerUnit: FT,
        pelletsPerMin: FT > 0 ? BT / FT * 60 : 0,
        waterPerS: BT * rw.s,
        rodHeat: xT
      }
    }
    const EY = 0,
      iY = 1,
      cY = 6,
      KY = 7,
      jY = 8;

    function PY(TT, wT) {
      const [NT, dT, yT] = TT, rT = new Uint8Array(NT * dT * yT), xT = (TT, rT, xT) => TT < 0 || TT >= NT || rT < 0 || rT >= dT || xT < 0 || xT >= yT ? 0 : wT[(rT * yT + xT) * NT + TT];
      for (let YT = 0; YT < dT; YT++)
        for (let TT = 0; TT < yT; TT++)
          for (let dT = 0; dT < NT; dT++) {
            const GT = (YT * yT + TT) * NT + dT,
              oT = wT[GT];
            if (1 === oT) {
              let wT = 0;
              for (const [NT, yT, rT] of lY) {
                const GT = xT(dT + NT, YT + yT, TT + rT);
                wT += 1 === GT || 2 === GT ? 1 : 0
              }
              rT[GT] = iY + Math.min(wT, FY)
            } else if (3 === oT) {
              const wT = lY.some((wT => {
                let [NT, yT, rT] = wT;
                return 1 === xT(dT + NT, YT + yT, TT + rT)
              }));
              rT[GT] = wT ? cY : KY
            } else 2 === oT && (rT[GT] = jY)
          }
      return rT
    }

    function qY(TT) {
      return TT.fuelHeat <= TT.cooling && TT.fuelHeat <= TT.size ? "fuel" : TT.cooling <= TT.size ? "cooling" : "size"
    }
    const zY = fY;

    function sY(TT, wT, NT) {
      return Math.round(TT * wT * NT * 25e3 * (1 + .25 * (Math.min(TT, wT, NT) - 2)))
    }

    function aY(TT) {
      return Math.max(0, Math.min(rw.i, TT))
    }

    function pY(TT, wT, NT) {
      const dT = wT * aY(NT);
      return TT <= 0 ? 0 : dT > 0 ? Math.min(200, 100 * TT / dT) : 200
    }

    function nY(TT, wT) {
      const NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? kY : 1;
      return Math.min(TT.fuelHeat * NT, TT.cooling * aY(wT), TT.size * NT)
    }

    function vY(TT) {
      return 2 + TT / 10
    }
    const JY = "buildAFactory2Game:";

    function OY(TT) {
      var wT;
      return null !== (wT = TT.baf2RxMood) && void 0 !== wT ? wT : function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const NT = [
          ["calm", 50],
          ["warm", zY],
          ["hot", uY]
        ];
        for (const [dT, yT] of NT)
          if (TT < yT + (dT === wT ? 3 : 0)) return dT;
        return "alarm"
      }(TT.baf2RxHeat)
    }
    const CY = 120;

    function ZY(TT) {
      const wT = TT.baf2RxState;
      if ("running" === wT && TT.baf2RxHeat > uY) return {
        label: `${JY}rxState_tooHot`,
        tone: "bad",
        fix: `${JY}rxFix_tooHot`
      };
      switch (wT) {
        case "running":
          return {
            label: `${JY}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${JY}rxState_idle`, tone: "off", fix: `${JY}rxFix_idle`
          };
        case "scram":
          return {
            label: `${JY}rxState_scram`, tone: "off", fix: TT.baf2RxHeat < XY ? `${JY}rxFix_scramCool` : `${JY}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${JY}rxState_${wT}`, tone: "off", fix: `${JY}rxFix_${wT}`
          };
        case "melted":
          return {
            label: `${JY}rxState_melted`, tone: "bad", fix: `${JY}rxFix_melted`
          };
        default:
          return {
            label: `${JY}rxState_${wT}`, tone: "warn", fix: `${JY}rxFix_${wT}`
          }
      }
    }

    function IY(TT) {
      const [wT, NT, dT] = TT.baf2RxStats;
      return {
        fuelHeat: wT,
        cooling: NT * (TT.baf2RxCryo ? Math.max(1, aY(TT.baf2RxWater / 100)) : 1),
        size: dT
      }
    }

    function tY(TT) {
      var wT;
      const NT = "idle" === TT.baf2RxState || "running" === TT.baf2RxState && TT.baf2RxHeat <= uY || "scram" === TT.baf2RxState && TT.baf2RxHeat < XY;
      if (0 === (TT.baf2RxFlags & aT) || !TT.baf2RxFormed || !NT) return null;
      const {
        fuelHeat: dT,
        cooling: yT,
        size: rT
      } = IY(TT), xT = Math.min(dT, yT, rT), YT = qY({
        fuelHeat: dT,
        cooling: yT,
        size: rT
      }), GT = "cooling" === YT && !0 === TT.baf2RxCryoOpen && !TT.baf2RxCryo, oT = null !== (wT = TT.baf2RxCells) && void 0 !== wT ? wT : "", VT = ("fuel" === YT || "cooling" === YT && !0 === TT.baf2RxCryo) && oT.length > 0 && !oT.includes(String(0)), hT = GT ? "Cryo" : "scram" === TT.baf2RxState ? "Off" : "";
      return xT < 12e3 ? {
        key: `${JY}rxGrow_${VT?"full":YT}${hT}`,
        amount: xT
      } : null
    }

    function QY(TT, wT) {
      return TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
    }

    function HY(TT) {
      return [...TT].sort(((TT, wT) => Number(wT[2] < wT[1]) - Number(TT[2] < TT[1])))
    }

    function TG(TT, wT) {
      return wT.some((wT => {
        let [NT, dT] = wT;
        return !(dT <= 0) && ["edge", "cap", "wall", "inside"].some((wT => NT === IN(TT, wT)))
      }))
    }

    function wG(TT, wT, NT) {
      const dT = TT.baf2RxFuel - TT.baf2RxPu > 0 ? NT : 0;
      return {
        full: TT.baf2RxWaste > wT - 3,
        fullInS: dT > 0 ? Math.max(0, wT - TT.baf2RxWaste) / dT : null
      }
    }
    const NG = {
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

    function dG(TT) {
      return yG[TT]
    }
    const yG = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function rG(TT) {
      let [wT, NT, dT] = TT;
      return Math.ceil(gY(wT, NT, dT) * rw.s)
    }

    function xG(TT, wT) {
      return "battery" === TT ? wT[0] * wT[1] * wT[2] : function(TT) {
        let [wT, NT, dT] = TT;
        return wT * NT * dT - Math.max(0, wT - 2) * Math.max(0, NT - 2) * Math.max(0, dT - 2)
      }(wT) - 1
    }

    function YG(TT) {
      const wT = Math.max(0, TT);
      if (wT < 10) return String(Math.round(10 * wT) / 10);
      if (wT < 1e4) return Math.round(wT).toLocaleString("en-US");
      if (wT < 1e6) return `${wT<1e5?(Math.floor(wT/100)/10).toFixed(1):Math.floor(wT/1e3)}k`;
      const NT = wT / 1e6;
      return `${NT<10?(Math.floor(100*NT)/100).toFixed(2):NT<100?(Math.floor(10*NT)/10).toFixed(1):Math.floor(NT)}M`
    }

    function GG(TT) {
      return TT <= 0 ? "0" : TT >= 10 ? String(Math.round(TT)) : TT.toFixed(TT >= 1 ? 1 : 2)
    }

    function oG(TT) {
      const wT = pN(TT, 0),
        NT = pN(TT, qN(TT) - 1);
      return {
        lo: [Math.min(wT[0], NT[0]), Math.min(wT[1], NT[1]), Math.min(wT[2], NT[2])],
        hi: [Math.max(wT[0], NT[0]) + 1, Math.max(wT[1], NT[1]) + 1, Math.max(wT[2], NT[2]) + 1]
      }
    }
    const VG = "buildAFactory2Game:",
      hG = [`${VG}colNorth`, `${VG}colEast`, `${VG}colSouth`, `${VG}colWest`];

    function mG(TT) {
      return function(TT) {
        if (!Number.isFinite(TT)) return "";
        const wT = Math.max(1, Math.round(TT));
        if (wT < 60) return `${wT}s`;
        const NT = wT % 60;
        return 0 === NT ? wT / 60 + "m" : `${Math.floor(wT/60)}m ${NT}s`
      }(function(TT) {
        const wT = tN.FOCUS_BY_LASERS[Math.max(0, Math.min(4, TT))];
        return wT > 0 ? tN.NOVA_FOCUS / wT : 1 / 0
      }(TT))
    }

    function WG(TT) {
      const wT = Math.abs(Math.round(TT));
      return wT < 1e3 ? Math.round(TT).toLocaleString("en-US") : wT < 1e6 ? `${wT<1e5?(TT/1e3).toFixed(1).replace(/\.0$/,""):Math.round(TT/1e3)}k` : `${(TT/1e6).toFixed(wT<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function BG(TT, wT, NT) {
      if (dd(wT) >= 0) {
        const wT = function(TT, wT) {
          return TT.find((TT => {
            let {
              focus: NT
            } = TT;
            return NT[0] === wT[0] && NT[2] === wT[2] && (wT[1] === NT[1] || wT[1] === NT[1] - 1)
          }))
        }(TT, NT);
        if (!wT) return null;
        const yT = function(TT) {
          let wT = 0,
            NT = 0;
          for (let dT = 0; dT < 4; dT++) wT += TT.laser[dT] ? 1 : 0, NT += TT.live[dT] ? 1 : 0;
          return {
            lasers: wT,
            live: NT,
            focusPerS: tN.FOCUS_BY_LASERS[NT],
            drawPerS: tN.LASER_DRAW * NT
          }
        }({
          laser: wT.lasers,
          live: wT.live
        });
        if (0 === yT.lasers || "noLasers" === wT.state) return {
          key: `${VG}lookColNoLasers`
        };
        if (0 === yT.live) return {
          key: `${VG}lookColOff_blocked`
        };
        if (!(wT.on && yT.live > 0) && ("running" !== (dT = wT.state) && "slowed" !== dT)) return {
          key: `${VG}lookColOff_${wT.state}`
        };
        if (yT.live < yT.lasers) return {
          key: `${VG}lookColLasersSome`,
          params: {
            lasers: String(yT.lasers),
            live: String(yT.live)
          }
        };
        const rT = wT.open.filter(Boolean).length;
        return rT < 4 ? {
          key: `${VG}lookColLasersSpots`,
          params: {
            live: String(yT.live),
            spots: String(rT),
            time: mG(yT.live)
          }
        } : {
          key: `${VG}lookColLasers`,
          params: {
            live: String(yT.live),
            time: mG(yT.live)
          }
        }
      }
      var dT;
      if (!yd(wT)) return null;
      const yT = function(TT, wT) {
        for (const NT of TT) {
          const TT = Gd(NT.focus, [wT[0], wT[1], wT[2]]);
          if (TT && TT.gx === tN.LASER_D && NT.lasers[TT.dir]) return {
            entry: NT,
            dir: TT.dir
          }
        }
        return null
      }(TT, NT);
      if (!yT) return {
        key: `${VG}lookLaserNoCollider`
      };
      const {
        entry: rT,
        dir: xT
      } = yT;
      return rT.open[xT] ? rT.live[xT] ? {
        key: rT.on ? `${VG}lookLaserFiring` : `${VG}lookLaserReady`
      } : {
        key: `${VG}lookLaserBlocked`
      } : {
        key: `${VG}lookLaserClosed`
      }
    }

    function FG(TT, wT) {
      const NT = [];
      for (let dT = 1; dT < tN.LASER_D; dT++) TT & 1 << wT * (tN.LASER_D - 1) + dT - 1 && NT.push(dT);
      return NT
    }
    const RG = {
      firing: `${VG}colSlotFiring`,
      ready: `${VG}colSlotReady`,
      blocked: `${VG}colSlotBlocked`,
      empty: `${VG}colSlotEmpty`,
      closed: `${VG}colSlotClosed`
    };

    function SG(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const rT = ow(TT),
        xT = ow(wT),
        YT = ow(NT),
        GT = YT.filter(Boolean).length,
        oT = rT.filter(Boolean).length,
        VT = [0, 1, 2, 3].map((TT => xT[TT] ? rT[TT] ? YT[TT] ? dT ? "firing" : "ready" : "blocked" : (TT => FG(yT, TT).length > 0)(TT) ? "blocked" : "empty" : "closed")),
        hT = VT.indexOf("blocked"),
        mT = hT < 0 && oT > 0 ? VT.indexOf("empty") : -1;
      return VT.map(((TT, wT) => {
        const NT = wT === hT ? {
          key: `${VG}colSlotClear`
        } : wT === mT ? {
          key: `${VG}colSlotAdd`,
          params: {
            time: mG(Math.min(4, GT + 1))
          }
        } : null;
        return {
          dir: wT,
          tone: TT,
          title: {
            key: "blocked" !== TT || rT[wT] ? RG[TT] : `${VG}colSlotGap`,
            keys: {
              dir: hG[wT]
            }
          },
          hint: NT
        }
      }))
    }

    function AG(TT) {
      var wT;
      return "noPower" === TT.baf2ColState && TT.baf2ColRxState ? ZY({
        baf2RxState: TT.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (wT = TT.baf2ColRxHeat) && void 0 !== wT ? wT : 0
      }) : null
    }

    function DG(TT) {
      const wT = ow(TT.baf2ColSpots).filter(Boolean).length,
        NT = ow(TT.baf2ColLive);
      let dT = 0,
        yT = 0;
      return ow(TT.baf2ColLasers).forEach(((TT, wT) => {
        TT && (dT++, yT += NT[wT] ? 0 : 1)
      })), yT > 0 ? {
        key: `${VG}colSubSome`,
        params: {
          blocked: String(yT),
          lasers: String(dT)
        }
      } : wT < 4 ? {
        key: `${VG}colSubSpots`,
        params: {
          lasers: String(dT),
          spots: String(wT)
        }
      } : {
        key: `${VG}colSub`,
        params: {
          lasers: String(dT)
        }
      }
    }

    function MG(TT) {
      const wT = AG(TT);
      if ("idle" === TT.baf2ColRxState && wT) return {
        key: `${VG}colState_noPowerIdle`
      };
      if (wT) return {
        key: `${VG}colState_noPowerReactor`,
        keys: {
          state: wT.label
        }
      };
      if ("noInput" !== TT.baf2ColState) return {
        key: `${VG}colState_${TT.baf2ColState}`
      };
      const NT = String(Math.max(0, tN.NOVA_SA - TT.baf2ColSa)),
        dT = String(Math.max(0, tN.NOVA_GD - TT.baf2ColGd));
      return "0" !== NT && "0" !== dT ? {
        key: `${VG}colState_noInput`,
        params: {
          sa: NT,
          gd: dT
        }
      } : "0" !== NT ? {
        key: `${VG}colState_noStarAlloy`,
        params: {
          sa: NT
        }
      } : "0" !== dT ? {
        key: `${VG}colState_noGlowDust`,
        params: {
          gd: dT
        }
      } : {
        key: `${VG}colState_running`
      }
    }

    function uG(TT) {
      return TT.baf2ColP < 0 ? `${VG}colNext` : function(TT) {
        const wT = TT.baf2ColState;
        return TT.baf2ColP >= 0 && ("blocked" === wT || "noLasers" === wT || "noPower" === wT)
      }(TT) ? `${VG}colStalled` : null === fG(TT) ? `${VG}colMaking` : `${VG}colNovaIn`
    }

    function fG(TT) {
      if (TT.baf2ColP < 0 || TT.baf2ColWant <= 0) return null;
      const wT = TT.baf2ColFocusPerS * Math.min(1, TT.baf2ColDraw / TT.baf2ColWant);
      return wT > 0 ? Math.max(0, tN.NOVA_FOCUS - TT.baf2ColP) / wT : null
    }

    function kG(TT, wT) {
      const NT = [];
      for (let dT = 1; dT <= 3; dT++) {
        const yT = [TT[0], TT[1] - dT, TT[2]];
        if (!wT(yT)) return NT;
        NT.push(yT)
      }
      return []
    }

    function XG(TT, wT) {
      const NT = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let dT = 0; dT < 4; dT++) {
        const yT = dT,
          rT = Yd(TT.focus, yT, tN.LASER_D);
        if (TT.lasers[dT] || !TT.open[dT] || !wT(rT)) continue;
        const xT = [];
        for (let NT = 1; NT < tN.LASER_D; NT++) {
          const dT = Yd(TT.focus, yT, NT);
          wT(dT) || xT.push(dT)
        }
        NT.supports.push(...kG(rT, wT)), 0 === xT.length ? NT.free.push(rT) : (NT.blocked.push(rT), NT.gaps.push(...xT))
      }
      return NT
    }
    const UG = tN.LASER_D - .25,
      lG = 4,
      bG = 2,
      gG = 16;
    const eG = {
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
        blendMode: mY.g.Standard,
        soft: !0
      },
      LG = {
        green: eG,
        pink: {
          ...eG,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function EG(TT, wT) {
      const NT = {
        ...wT.params
      };
      for (const [yT, rT] of Object.entries(null !== (dT = wT.keys) && void 0 !== dT ? dT : {})) {
        var dT;
        NT[yT] = TT(rT)
      }
      return NT
    }
    const iG = "buildAFactory2Game:",
      cG = 2 * tN.LASER_D + 1,
      KG = tN.LASER_D;

    function jG(TT) {
      return TT(`${iG}colFocusTip`, {
        need: WG(tN.NOVA_FOCUS)
      })
    }

    function PG(TT, wT) {
      return TT(wT.key, EG(TT, wT))
    }

    function qG(TT) {
      const wT = TT.getStatus();
      return {
        status: wT,
        entry: wT ? TT.entryAtRoot(wT.baf2ColAt) : void 0
      }
    }

    function zG(TT, wT) {
      return {
        left: 100 * (KG + TT) / cG + "%",
        top: 100 * (KG + wT) / cG + "%"
      }
    }

    function sG(TT) {
      let {
        status: wT,
        entry: NT
      } = TT;
      const dT = ow(wT.baf2ColLasers),
        yT = ow(wT.baf2ColSpots),
        rT = ow(wT.baf2ColLive),
        xT = !0 === (null === NT || void 0 === NT ? void 0 : NT.on),
        YT = tN.LASER_D,
        GT = [];
      for (let WT = 0; WT < 4; WT++) {
        const [TT, , wT] = xd[WT];
        if (rT[WT]) {
          const NT = 100 * (YT - 1) / cG,
            dT = TT + wT > 0 ? 100 * (KG + 1) / cG : 100 * (KG - (YT - 1)) / cG,
            yT = 100 * (KG + .35) / cG,
            rT = 30 / cG,
            oT = 0 !== TT ? {
              left: `${dT}%`,
              width: `${NT}%`,
              top: `${yT}%`,
              height: `${rT}%`
            } : {
              top: `${dT}%`,
              height: `${NT}%`,
              left: `${yT}%`,
              width: `${rT}%`
            };
          GT.push((0, Gr.jsx)("i", {
            className: Vy()("Baf2ColDiagramBeam", {
              Off: !xT
            }),
            style: oT
          }, `beam${WT}`))
        }
        const NT = dT[WT] ? "Baf2ColDiagramLaser" : yT[WT] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        GT.push((0, Gr.jsx)("i", {
          className: NT,
          style: zG(TT * YT, wT * YT)
        }, `spot${WT}`))
      }
      for (let WT = 0; WT < 4; WT++) {
        if (dT[WT] || !yT[WT]) continue;
        const [TT, , NT] = xd[WT];
        for (const dT of FG(null !== (oT = wT.baf2ColGaps) && void 0 !== oT ? oT : 0, WT)) {
          var oT;
          GT.push((0, Gr.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: zG(TT * dT, NT * dT)
          }, `gap${WT},${dT}`))
        }
      }
      for (const [WT, , BT] of null !== (VT = null === NT || void 0 === NT ? void 0 : NT.blockers) && void 0 !== VT ? VT : []) {
        var VT, hT, mT;
        const TT = WT - (null !== (hT = null === NT || void 0 === NT ? void 0 : NT.focus[0]) && void 0 !== hT ? hT : 0),
          wT = BT - (null !== (mT = null === NT || void 0 === NT ? void 0 : NT.focus[2]) && void 0 !== mT ? mT : 0);
        GT.push((0, Gr.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: zG(TT, wT)
        }, `block${TT},${wT}`))
      }
      return (0, Gr.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [GT, (0, Gr.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function aG(TT) {
      let {
        status: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), dT = ow(wT.baf2ColLive).filter(Boolean).length;
      return (0, Gr.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: jG(NT),
          children: NT(`${iG}colLadder`)
        }), (0, Gr.jsx)("ul", {
          children: [1, 2, 3, 4].map((TT => (0, Gr.jsx)("li", {
            className: Vy()({
              On: TT === dT
            }),
            children: NT(`${iG}colLadderChip`, {
              lasers: String(TT),
              time: mG(TT)
            })
          }, TT)))
        })]
      })
    }

    function pG(TT) {
      let {
        item: wT,
        held: NT,
        need: dT,
        cap: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), xT = Math.min(NT, dT);
      return (0, Gr.jsxs)("li", {
        className: Vy()("Baf2ColTile", {
          Short: NT < dT
        }),
        children: [(0, Gr.jsx)(nG, {
          item: wT
        }), (0, Gr.jsx)("b", {
          className: "Baf2ColTileValue",
          children: rT(`${iG}colOutOf`, {
            amount: String(xT),
            cap: String(dT)
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Gr.jsx)("i", {
            style: {
              width: 100 * xT / dT + "%"
            }
          })
        }), NT > dT && (0, Gr.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: rT(`${iG}colIntakeHeld`, {
            amount: String(NT),
            cap: String(yT)
          })
        })]
      })
    }

    function nG(TT) {
      let {
        item: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)();
      return (0, Gr.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, py.g)(NT, wT)
        })]
      })
    }

    function vG(TT) {
      switch (TT.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function JG(TT) {
      var wT, NT, yT;
      let {
        store: rT,
        close: xT
      } = TT;
      const {
        t: YT
      } = (0, By.G)(), GT = Sx(), {
        status: oT,
        entry: VT
      } = function(TT) {
        const [wT, NT] = (0, dT.useState)((() => qG(TT)));
        return (0, dT.useEffect)((() => (NT(qG(TT)), TT.subscribe((() => {
          NT(qG(TT))
        })))), [TT]), wT
      }(rT), [hT, mT] = (0, dT.useState)(null), WT = null === oT || void 0 === oT ? void 0 : oT.baf2ColHold;
      (0, dT.useEffect)((() => {
        mT(null)
      }), [WT]);
      const BT = (0, dT.useRef)({
          p: -1,
          n: 0
        }),
        FT = null !== (wT = null === oT || void 0 === oT ? void 0 : oT.baf2ColP) && void 0 !== wT ? wT : -1;
      FT < BT.current.p && BT.current.n++, BT.current.p = FT;
      const RT = (0, dT.useRef)(null),
        [ST] = (0, dT.useState)((() => {
          return (TT = rT.heldAtOpen()) === Td || TT === wd ? {
            key: `${VG}colBeltItIn`,
            item: TT
          } : null;
          var TT
        }));
      if (!oT) return null;
      const AT = oT.baf2ColMember,
        DT = oT.baf2ColP >= 0,
        MT = function(TT, wT) {
          if (TT.baf2ColP >= 0 && TT.baf2ColDraw > 0) {
            const wT = TT.baf2ColWant > 0 ? Math.min(1, TT.baf2ColDraw / TT.baf2ColWant) : 0;
            return {
              focus: TT.baf2ColFocusPerS * wT,
              draw: TT.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === TT.baf2ColState && wT && wT.draw > 0 ? {
            ...wT,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(oT, RT.current);
      RT.current = MT.draw > 0 ? MT : null;
      const uT = "slowed" === oT.baf2ColState || "noPower" === oT.baf2ColState,
        fT = fG(oT),
        kT = null !== hT && void 0 !== hT ? hT : oT.baf2ColHold,
        XT = function(TT) {
          var wT, NT;
          return "idle" === TT.baf2ColRxState ? null : null !== (wT = null === (NT = AG(TT)) || void 0 === NT ? void 0 : NT.fix) && void 0 !== wT ? wT : null
        }(oT),
        UT = null === XT && null === ST ? function(TT) {
          var wT;
          const NT = TT.baf2ColSentTo;
          if (!NT) return null;
          const dT = null !== (wT = TT.baf2ColSentHeld) && void 0 !== wT ? wT : null;
          return {
            key: null === dT ? `${VG}colNovaSentToMachine` : `${VG}colNovaSentTo`,
            target: NT,
            held: dT
          }
        }(oT) : null,
        lT = DT ? YT(`${iG}colFocusOf`, {
          focus: WG(oT.baf2ColP),
          need: WG(tN.NOVA_FOCUS)
        }) : null;
      return (0, Gr.jsx)(yx.e, {
        close: xT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Gr.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Gr.jsx)(Ry.b, {
                  itemName: QN,
                  amount: 0
                })
              }), (0, Gr.jsxs)("div", {
                children: [(0, Gr.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, py.g)(YT, QN)
                }), (0, Gr.jsx)("p", {
                  children: PG(YT, DG(oT))
                })]
              })]
            }), (0, Gr.jsx)(rx.k, {
              onClick: xT
            })]
          }), (0, Gr.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Gr.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Gr.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Gr.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: YT(uG(oT), {
                    time: null === fT ? "" : xr(YT, fT)
                  })
                }), (0, Gr.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Gr.jsx)("i", {
                    style: {
                      width: (DT ? 100 * oT.baf2ColP / tN.NOVA_FOCUS : 0) + "%"
                    }
                  }, BT.current.n)
                }), (0, Gr.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Gr.jsxs)("span", {
                    title: jG(YT),
                    children: [(0, Gr.jsx)("b", {
                      children: WG(MT.focus)
                    }), " ", YT(`${iG}colFocusPerS`)]
                  }), (0, Gr.jsxs)("span", {
                    className: Vy()("Baf2ColDraw", {
                      Short: uT
                    }),
                    children: [(0, Gr.jsx)(Fy.d, {
                      name: "bolt"
                    }), uT ? YT(`${iG}colDrawOf`, {
                      draw: WG(oT.baf2ColDraw),
                      want: WG(oT.baf2ColWant)
                    }) : YT(`${iG}colPowerPerS`, {
                      rate: WG(MT.draw)
                    })]
                  }), null !== lT && (0, Gr.jsx)("span", {
                    className: "Soft",
                    children: lT
                  })]
                })]
              }), (0, Gr.jsx)("p", {
                className: Vy()("Baf2ColState", vG(oT)),
                children: PG(YT, MG(oT))
              }), null !== XT && (0, Gr.jsx)("p", {
                className: "Baf2ColStateFix",
                children: YT(XT)
              }), null === XT && null !== ST && (0, Gr.jsx)("p", {
                className: "Baf2ColStateFix",
                children: YT(ST.key, {
                  item: (0, py.g)(YT, ST.item)
                })
              }), UT && (0, Gr.jsx)("p", {
                className: "Baf2ColStateFix",
                children: YT(UT.key, {
                  target: (0, py.g)(YT, UT.target),
                  amount: String(null !== (NT = UT.held) && void 0 !== NT ? NT : 0)
                })
              }), (0, Gr.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Gr.jsx)(pG, {
                  item: Td,
                  held: oT.baf2ColSa,
                  need: tN.NOVA_SA,
                  cap: tN.SA_CAP
                }), (0, Gr.jsx)(pG, {
                  item: wd,
                  held: oT.baf2ColGd,
                  need: tN.NOVA_GD,
                  cap: tN.GD_CAP
                }), (0, Gr.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Gr.jsx)(nG, {
                    item: "Nova Matter"
                  }), (0, Gr.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: YT(`${iG}colNovaHeld`, {
                      amount: String(oT.baf2ColOut),
                      cap: String(tN.OUT_CAP)
                    })
                  }), AT && (0, Gr.jsx)(rx.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === oT.baf2ColOut,
                    onClick: () => {
                      GT.send(hw, {
                        baf2ColAt: oT.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: YT(`${iG}colTake`)
                  })]
                })]
              }), AT && (0, Gr.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": kT,
                className: Vy()("Baf2ColHold", {
                  On: kT
                }),
                onClick: TT => {
                  TT.detail > 0 && TT.currentTarget.blur(), mT(!kT), GT.send(hw, {
                    baf2ColAt: oT.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !kT
                  })
                },
                children: [(0, Gr.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Gr.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Gr.jsx)("b", {
                    children: YT(`${iG}colHold`)
                  }), (0, Gr.jsx)("span", {
                    children: YT(`${iG}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Gr.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Gr.jsx)(sG, {
                status: oT,
                entry: VT
              }), (0, Gr.jsx)("ul", {
                className: "Baf2ColSlots",
                children: SG(oT.baf2ColLasers, oT.baf2ColSpots, oT.baf2ColLive, MT.beamsOn, null !== (yT = oT.baf2ColGaps) && void 0 !== yT ? yT : 0).map((TT => (0, Gr.jsxs)("li", {
                  className: TT.tone,
                  children: [(0, Gr.jsx)("b", {
                    children: PG(YT, TT.title)
                  }), null !== TT.hint && (0, Gr.jsx)("span", {
                    children: PG(YT, TT.hint)
                  })]
                }, TT.dir)))
              }), (0, Gr.jsx)(aG, {
                status: oT
              })]
            })]
          })]
        })
      })
    }
    const OG = "buildAFactory2Game:",
      CG = 36e5,
      ZG = 864e5;

    function IG(TT, wT, NT) {
      return Math.max(0, Math.ceil((TT + wT - Math.max(NT, TT)) / 1e3))
    }

    function tG(TT) {
      return TT.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function QG(TT) {
      return "Homestead" === TT
    }

    function HG(TT) {
      return function(TT) {
        let wT = 0;
        for (const NT of TT) {
          const TT = /^Island ([1-9]\d{0,5})$/.exec(NT);
          TT && (wT = Math.max(wT, Number(TT[1])))
        }
        return `Island ${wT+1}`
      }(TT.map((TT => TT.baf2IslandName)))
    }

    function To(TT, wT) {
      return function(TT) {
        return `${OG}islandsBlocked${TT[0].toUpperCase()}${TT.slice(1)}`
      }("degraded" === TT && 0 === wT ? "stuck" : TT)
    }

    function wo(TT) {
      return TT.filter((TT => {
        var wT;
        return !TT.baf2IslandActive && void 0 === TT.baf2IslandUnreadable && void 0 === (null === (wT = TT.baf2IslandCoop) || void 0 === wT ? void 0 : wT.baf2CoopState)
      })).length
    }

    function No(TT) {
      return "coopMoving" === TT || "coopUnreachable" === TT
    }

    function yo(TT, wT) {
      const NT = wT > 0;
      return {
        change: null === TT && !NT,
        switch: (null === TT || "degraded" === TT || No(TT)) && !NT,
        rename: "loading" !== TT && "degraded" !== TT && "stuck" !== TT
      }
    }

    function ro(TT, wT) {
      return void 0 === TT || "corrupt" === TT && wT
    }
    const xo = fy.e + 15e3;

    function Yo(TT, wT, NT) {
      if (null !== TT && void 0 !== TT && TT.untilGone) {
        var dT;
        return !("dismiss" === TT.untilGone && void 0 === (null === (dT = wT.baf2IslandCoop) || void 0 === dT ? void 0 : dT.baf2CoopState)) && NT - TT.atMs < xo
      }
      return void 0 !== TT && NT - TT.atMs < fy.e && wT.baf2IslandName === TT.from
    }

    function Go(TT) {
      return "core" === (null === TT || void 0 === TT ? void 0 : TT.kind) ? TT.core : "islands" === (null === TT || void 0 === TT ? void 0 : TT.kind) ? TT.backToCore : void 0
    }

    function oo(TT) {
      return `\0${TT}\0`
    }

    function Vo(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dT = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const rT of Object.keys(NT)) dT[rT] = oo(rT);
      let yT = Object.keys(dT).length > 0 ? TT(wT, dT) : TT(wT);
      for (const [rT, xT] of Object.entries(NT)) yT = yT.split(oo(rT)).join(xT);
      return yT
    }

    function ho(TT, wT) {
      return TT ? wT ? "enabled" : "disabled" : "hidden"
    }
    const mo = {
      removed: `${OG}islandsCoopRemoved`,
      deleted: `${OG}islandsCoopDeleted`,
      notReady: `${OG}islandsCoopNotReady`,
      gone: `${OG}islandsCoopGone`
    };

    function Wo(TT) {
      var wT;
      return "member" !== (null === (wT = TT.baf2IslandCoop) || void 0 === wT ? void 0 : wT.baf2CoopRole) && "newer" !== TT.baf2IslandUnreadable
    }

    function Bo(TT, wT, NT, dT, yT, rT) {
      const xT = TT.baf2IslandActive,
        YT = TT.baf2IslandUnreadable,
        GT = TT.baf2IslandCoop,
        oT = function(TT, wT, NT) {
          return {
            switch: TT.switch && void 0 === wT,
            delete: TT.change && ro(wT, NT)
          }
        }(wT, YT, dT),
        VT = xT && void 0 !== GT && void 0 === GT.baf2CoopState && "coopUnreachable" === rT,
        hT = {
          switch: ho((!xT || VT) && void 0 === YT, VT || oT.switch),
          switchLabel: VT ? "tryAgain" : "switch",
          rename: ho(!0, wT.rename),
          delete: ho(!xT, oT.delete),
          deleteWaits: !xT && ro(YT, dT),
          people: ho(void 0 !== TT.baf2IslandInvitable || yT && xT && void 0 === YT && void 0 === GT, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        mT = !xT && oT.delete;
      if (void 0 === GT) return NT ? {
        ...hT,
        delete: ho(!xT, !1),
        deleteWaits: !1,
        note: mT ? {
          key: `${OG}islandsCoopKeepOwn`
        } : null
      } : hT;
      const WT = GT.baf2CoopState,
        BT = GT.baf2CoopMembers.length > 1,
        FT = {
          ...hT,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== WT && "member" === GT.baf2CoopRole) return {
        ...FT,
        dismiss: ho(!0, wT.rename),
        note: {
          key: mo[WT],
          names: {
            owner: GT.baf2CoopOwner
          }
        }
      };
      if (void 0 !== WT) {
        let TT = {
          key: `${OG}islandsCoopOwnLost`
        };
        return mT && BT ? TT = {
          key: `${OG}islandsCoopDeleteMembers`
        } : mT && NT && (TT = {
          key: `${OG}islandsCoopKeepOwn`
        }), {
          ...FT,
          delete: ho(!xT, oT.delete && !BT && !NT),
          deleteWaits: hT.deleteWaits && !BT && !NT,
          note: TT
        }
      }
      if ("member" === GT.baf2CoopRole) return {
        ...hT,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: ho(!0, xT ? wT.switch : wT.rename)
      };
      const RT = GT.baf2CoopManageHere;
      let ST = null;
      var AT;
      RT || xT ? mT && BT ? ST = {
        key: `${OG}islandsCoopDeleteMembers`
      } : mT && NT && (ST = {
        key: `${OG}islandsCoopKeepOwn`
      }) : ST = {
        key: null !== (AT = GT.baf2CoopLeft) && void 0 !== AT && AT.length ? `${OG}islandsCoopManageThereClaim` : `${OG}islandsCoopManageThere`
      };
      return {
        ...hT,
        rename: ho(!0, wT.rename && RT),
        delete: ho(!xT, oT.delete && !BT && !NT),
        deleteWaits: hT.deleteWaits && !BT && !NT,
        people: "enabled",
        peopleLabel: "players",
        unshare: ho(RT && xT && !BT, wT.change),
        remove: RT,
        note: ST
      }
    }

    function Fo(TT) {
      var wT;
      const NT = TT.baf2IslandCoop;
      if ("owner" !== (null === NT || void 0 === NT ? void 0 : NT.baf2CoopRole) || void 0 !== NT.baf2CoopState || null === (wT = NT.baf2CoopLeft) || void 0 === wT || !wT.length) return null;
      const dT = TT.baf2IslandActive && NT.baf2CoopManageHere;
      return {
        left: NT.baf2CoopLeft,
        claim: dT,
        goThere: !dT && NT.baf2CoopManageHere
      }
    }

    function Ro(TT) {
      return TT.baf2CoopMembers.length >= TT.baf2CoopMax
    }

    function So(TT, wT, NT) {
      return void 0 !== TT && wT < TT.answer && NT - TT.atMs < fy.e
    }
    const Ao = "buildAFactory2Game:";

    function Do(TT, wT) {
      return {
        onKeyDown: NT => {
          NT.stopPropagation(), NT.nativeEvent.isComposing || 229 === NT.nativeEvent.keyCode || ("Enter" === NT.key ? (NT.preventDefault(), TT()) : "Escape" === NT.key && (NT.preventDefault(), wT()))
        }
      }
    }

    function Mo(TT) {
      return {
        onKeyDown: wT => {
          "Escape" !== wT.key || wT.nativeEvent.isComposing || (wT.preventDefault(), wT.stopPropagation(), TT())
        }
      }
    }

    function uo(TT) {
      TT.currentTarget.select()
    }

    function fo(TT, wT) {
      (0, dT.useEffect)((() => {
        var NT;
        TT && (null === (NT = wT.current) || void 0 === NT || NT.scrollIntoView({
          block: "nearest"
        }))
      }), [TT, wT])
    }

    function ko(TT) {
      const [wT, NT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        const wT = document.querySelector(".UiRequests"),
          dT = TT.current;
        if (!wT || !dT || "undefined" === typeof ResizeObserver) return;
        const yT = () => {
          const TT = wT.getBoundingClientRect(),
            yT = dT.getBoundingClientRect(),
            rT = dT.parentElement,
            xT = rT && parseFloat(getComputedStyle(rT).paddingTop) || 0,
            YT = function(TT, wT, NT, dT) {
              if (!TT || TT.height <= 0 || TT.right <= wT.left || TT.left >= wT.right) return null;
              const yT = Math.max(dT, TT.bottom + 8);
              return {
                marginTop: Math.round(yT - dT),
                maxHeight: Math.max(0, Math.floor(NT - yT - dT))
              }
            }(TT, yT, window.innerHeight, xT);
          NT((TT => (null === TT || void 0 === TT ? void 0 : TT.marginTop) === (null === YT || void 0 === YT ? void 0 : YT.marginTop) && (null === TT || void 0 === TT ? void 0 : TT.maxHeight) === (null === YT || void 0 === YT ? void 0 : YT.maxHeight) ? TT : YT))
        };
        yT();
        const rT = new ResizeObserver(yT);
        return rT.observe(wT), window.addEventListener("resize", yT), () => {
          rT.disconnect(), window.removeEventListener("resize", yT)
        }
      }), [TT]), wT
    }

    function Xo() {
      (0, dT.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Uo(TT) {
      (0, dT.useEffect)((() => {
        var wT;
        null === (wT = TT.current) || void 0 === wT || wT.focus()
      }), [TT])
    }

    function bo(TT) {
      const [wT, NT] = (0, dT.useState)(Date.now);
      return (0, dT.useEffect)((() => {
        const wT = window.setInterval((() => {
          NT(Date.now())
        }), TT);
        return () => {
          window.clearInterval(wT)
        }
      }), [TT]), wT
    }

    function go(TT) {
      let {
        tier: wT,
        t: NT
      } = TT;
      const {
        kind: dT,
        short: yT
      } = RT(wT), rT = WT(wT, BT), xT = NT(`${Ao}${rT.key}`, {
        ...rT.params,
        name: NT(`${Ao}${ST(wT).nameKey}`)
      });
      return (0, Gr.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Gr.jsx)("span", {
          className: Vy()("Baf2IslandTierPip", {
            Stage: "tier" !== dT
          }),
          "aria-hidden": "true",
          children: yT
        }), xT]
      })
    }

    function eo(TT) {
      let {
        note: wT,
        className: NT,
        t: dT
      } = TT;
      return (0, Gr.jsx)("p", {
        className: Vy()("Baf2IslandNote", NT),
        children: Vo(dT, wT.key, wT.names, wT.params)
      })
    }
    const Lo = "buildAFactory2Game:";

    function Eo(TT) {
      let {
        message: wT,
        arrivedAtMs: NT,
        close: yT,
        leave: rT
      } = TT;
      const xT = Sx(),
        {
          t: YT
        } = (0, By.G)(),
        GT = bo(1e3),
        oT = (0, dT.useRef)(null);
      Xo(), (0, dT.useEffect)((() => {
        var TT;
        null === (TT = oT.current) || void 0 === TT || TT.focus()
      }), []);
      const VT = IG(NT, wT.baf2TransferInMs, GT),
        hT = NT + wT.baf2TransferInMs - 1e3,
        [mT, WT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        const TT = window.setTimeout((() => {
          WT(hT)
        }), Math.max(0, hT - Date.now()));
        return () => {
          window.clearTimeout(TT)
        }
      }), [hT]);
      const BT = mT === hT || GT >= hT,
        FT = wT.baf2TransferIsland,
        RT = wT.baf2TransferOwner;
      return (0, Gr.jsx)(yx.e, {
        close: yT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Gr.jsxs)("section", {
          ref: oT,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === RT ? Vo(YT, `${Lo}islandsTransferOwn`, {
                  island: FT
                }) : Vo(YT, `${Lo}islandsTransfer`, {
                  island: FT,
                  owner: RT
                })
              }), (0, Gr.jsx)("p", {
                children: BT ? YT(`${Lo}islandsTransferNow`) : YT(`${Lo}islandsTransferIn`, {
                  time: xr(YT, VT)
                })
              })]
            }), (0, Gr.jsx)(rx.k, {
              ariaLabel: YT(`${Lo}islandsClose`),
              onClick: yT
            })]
          }), !BT && (0, Gr.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Gr.jsx)("p", {
              className: "Baf2TransferNote",
              children: YT(`${Lo}islandsTransferNote`)
            }), (0, Gr.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Gr.jsx)(rx.f, {
                onClick: () => {
                  xT.send(Nw, {
                    baf2CoopAction: "stay"
                  }), rT()
                },
                children: YT(`${Lo}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var io = NT(1826),
      co = NT(1349),
      Ko = NT.n(co);
    const jo = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Po = "buildAFactory2Game:",
      qo = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function zo(TT, wT, NT) {
      return void 0 === wT ? NT : "string" === typeof wT ? wT : Array.isArray(wT) ? wT.map((wT => "string" === typeof wT ? wT : "translationKey" in wT ? TT(wT.translationKey) : "")).join("") : TT(wT.translationKey)
    }

    function so(TT) {
      const wT = {};
      for (const [NT, dT] of Object.entries(null !== TT && void 0 !== TT ? TT : {})) wT[NT] = dT < 0 ? rr(dT) : dT.toLocaleString("en-US");
      return wT
    }

    function ao(TT, wT) {
      const NT = wT ? "touch" : "mouse";
      return {
        use: TT(`${Po}lookUse_${NT}`),
        Use: TT(`${Po}lookUseStart_${NT}`)
      }
    }
    const po = (0, dT.memo)((function(TT) {
      let {
        item: wT
      } = TT;
      return (0, Gr.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Gr.jsx)(Ry.b, {
          itemName: wT,
          amount: 0
        })
      })
    }));

    function no(TT) {
      let {
        label: wT,
        percent: NT,
        progress: dT
      } = TT;
      return (0, Gr.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${wT}: ${dT}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": NT,
          children: (0, Gr.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${NT}%`
            }
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: dT
        })]
      })
    }

    function vo(TT) {
      let {
        chips: wT
      } = TT;
      return (0, Gr.jsx)("span", {
        className: "Baf2QuestChips",
        children: wT.map((TT => {
          let [wT, NT, dT] = TT;
          const yT = NT >= dT;
          return (0, Gr.jsxs)("span", {
            className: Vy()("Baf2QuestChip", {
              Met: yT
            }),
            children: [(0, Gr.jsx)(po, {
              item: wT
            }), (0, Gr.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: yT ? `\u2713${dT}` : `${NT}/${dT}`
            })]
          }, wT)
        }))
      })
    }

    function Jo(TT, wT) {
      const {
        key: NT,
        params: dT
      } = WT(wT, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return TT(`${Po}${NT}`, {
        ...dT,
        name: TT(`${Po}${ST(wT).nameKey}`)
      })
    }

    function Oo(TT) {
      let {
        core: wT,
        t: NT
      } = TT;
      const [dT, yT] = wT, rT = yT > 0 ? Math.floor(100 * dT / yT) : 100;
      return (0, Gr.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": NT(`${Po}questCoreLabel`, {
          have: String(dT),
          need: String(yT)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": rT,
        children: [(0, Gr.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: NT(`${Po}questCore`, {
            percent: String(rT)
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Gr.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${rT}%`
            }
          })
        })]
      })
    }

    function Co(TT) {
      let {
        rows: wT,
        t: NT
      } = TT;
      const dT = wT.filter((TT => TT.done)).length;
      return (0, Gr.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": NT(`${Po}questStepsProgress`, {
          done: String(dT),
          total: String(wT.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": wT.length,
        "aria-valuenow": dT,
        children: wT.map((TT => (0, Gr.jsx)("span", {
          className: Vy()("Baf2QuestSegment", {
            Done: TT.done,
            Current: TT.current
          })
        }, TT.id)))
      })
    }
    const Zo = (0, dT.memo)(to, Io);

    function Io(TT, wT) {
      const NT = NT => TT.view.itemNames[NT] === wT.view.itemNames[NT];
      return TT.t === wT.t && TT.extra === wT.extra && (null === TT.row.item || NT(TT.row.item)) && TT.row.madeFor.every(NT) && TT.row.also.every(NT) && Ko()(TT.row, wT.row)
    }

    function to(TT) {
      let {
        row: wT,
        view: NT,
        t: dT,
        extra: yT
      } = TT;
      const {
        isTouchScreen: rT
      } = (0, Yy.i)(["isTouchScreen"]), xT = wT.item ? function(TT, wT, NT) {
        return 1 !== NT && jo.has(TT) ? Wy(wT) : null
      }(wT.key, wT.item, wT.total) : null, YT = xT ? dT(xT) : wT.item ? zo(dT, NT.itemNames[wT.item], wT.item) : "", GT = wT.also.map((TT => zo(dT, NT.itemNames[TT], TT))), oT = GT.join(", "), VT = function(TT, wT) {
        var NT;
        return wT.length < 2 ? null !== (NT = wT[0]) && void 0 !== NT ? NT : "" : TT(`${Po}listAnd`, {
          rest: wT.slice(0, -1).join(TT(`${Po}listComma`)),
          last: wT[wT.length - 1]
        })
      }(dT, [YT, ...GT]), hT = dT(`${Po}${wT.key}`, {
        ...ao(dT, rT),
        ...so(wT.params),
        item: YT,
        also: oT,
        itemList: VT,
        total: String(wT.total)
      }), [mT, ...WT] = hT.split("\n"), BT = wT.total > 1 && !wT.done && !wT.away;
      return (0, Gr.jsxs)("li", {
        className: Vy()("Baf2QuestStep", {
          Done: wT.done,
          Current: wT.current,
          JustFinished: wT.justFinished,
          Away: wT.away
        }),
        children: [!wT.done && null !== wT.item && (0, Gr.jsx)(po, {
          item: wT.item
        }), (wT.done || null === wT.item) && (0, Gr.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: wT.done ? "\u2713" : "\u25cb"
        }), (0, Gr.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Gr.jsx)("strong", {
            children: mT
          }), WT.length > 0 && (0, Gr.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: WT.join(" ")
          }), !wT.done && wT.madeFor.length > 0 && (0, Gr.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: dT("buildAFactory2Game:questRowFor", {
              items: wT.madeFor.map((TT => zo(dT, NT.itemNames[TT], TT))).join(" \u2192 ")
            })
          }), BT && (0, Gr.jsx)(no, {
            label: mT,
            percent: Math.round(100 * wT.amount / wT.total),
            progress: `${wT.amount.toLocaleString("en-US")}/${wT.total.toLocaleString("en-US")}`
          }), !wT.done && !wT.away && wT.chips && wT.chips.length > 0 && (0, Gr.jsx)(vo, {
            chips: wT.chips
          }), yT]
        })]
      })
    }
    const Qo = "buildAFactory2Game:",
      Ho = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      TV = {
        on: `${Qo}tutorialButtonOn`,
        hud: `${Qo}tutorialButtonHud`,
        off: `${Qo}tutorialButtonOff`
      },
      wV = {
        on: `${Qo}tutorialPickedOn`,
        hud: `${Qo}tutorialPickedHud`,
        off: `${Qo}tutorialPickedOff`
      };
    class NV {
      constructor(TT, wT, NT) {
        this.requests = TT, this.quests = wT, this.toasts = NT
      }
      next() {
        const TT = function(TT) {
            return gT[(gT.indexOf(TT) + 1) % gT.length]
          }(this.quests.get().tutorial),
          wT = this.quests.setTutorial(TT);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: TT,
          baf2TutorialSeq: wT
        }), this.toasts.show({
          baf2ToastText: [(0, pT.od)({
            translationKey: wV[TT]
          }, pT.y.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function dV(TT, wT) {
      let [NT, dT] = wT;
      return TT(`${Po}${NT}`, so(dT))
    }

    function yV(TT) {
      let [wT, NT] = TT;
      return wT + JSON.stringify(NT)
    }

    function rV(TT) {
      let {
        goal: wT,
        t: NT
      } = TT;
      return wT ? (0, Gr.jsx)("span", {
        className: "Baf2BookGoal",
        children: NT(`${Po}${wT}`)
      }) : null
    }

    function xV(TT) {
      let {
        view: wT,
        t: NT
      } = TT;
      if (!wT.name) return null;
      const dT = Ly(wT.rows);
      return (0, Gr.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: NT(`${Po}currentQuest`)
        }), (0, Gr.jsx)("strong", {
          className: "Baf2BookTitle",
          children: dV(NT, wT.name)
        }), (0, Gr.jsx)(rV, {
          goal: wT.goal,
          t: NT
        }), dT.length > 1 && (0, Gr.jsx)(Co, {
          rows: dT,
          t: NT
        }), (0, Gr.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: wT.rows.map((TT => (0, Gr.jsx)(Zo, {
            row: TT,
            view: wT,
            t: NT
          }, TT.id)))
        }), wT.reward && (0, Gr.jsxs)("span", {
          className: "Baf2BookReward",
          children: [NT(`${Po}questReward`), (0, Gr.jsx)(po, {
            item: wT.reward
          }), zo(NT, wT.itemNames[wT.reward], wT.reward)]
        })]
      })
    }

    function YV(TT) {
      let {
        quest: wT,
        upcoming: NT,
        t: dT
      } = TT;
      return (0, Gr.jsxs)("li", {
        className: Vy()("Baf2BookQuest", {
          Done: wT[3],
          Upcoming: NT
        }),
        children: [(0, Gr.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: wT[3] ? "\u2713" : "\u25cb"
        }), (0, Gr.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Gr.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dV(dT, wT)
          }), (0, Gr.jsx)(rV, {
            goal: wT[2],
            t: dT
          })]
        })]
      })
    }

    function GV(TT) {
      let {
        done: wT,
        total: NT,
        t: dT
      } = TT;
      const yT = NT > 0 ? Math.round(100 * wT / NT) : 0,
        rT = dT(`${Po}questBookChapterProgress`, {
          done: String(wT),
          total: String(NT)
        });
      return (0, Gr.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": rT,
          "aria-valuemin": 0,
          "aria-valuemax": NT,
          "aria-valuenow": wT,
          children: (0, Gr.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${yT}%`
            }
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2BookProgressText",
          children: rT
        })]
      })
    }

    function oV(TT) {
      let {
        view: wT,
        tier: NT,
        quests: dT,
        t: yT
      } = TT;
      const rT = NT === wT.tier,
        xT = (null !== dT && void 0 !== dT ? dT : []).filter((TT => !TT[4])),
        YT = (null !== dT && void 0 !== dT ? dT : []).filter((TT => TT[4])),
        GT = xT.filter((TT => TT[3])).length,
        oT = rT && wT.name ? yV(wT.name) : null,
        VT = xT.findIndex((TT => !TT[3] && yV(TT) === oT));
      return (0, Gr.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Gr.jsx)("h3", {
            children: Jo(yT, NT)
          }), xT.length > 0 && (0, Gr.jsx)(GV, {
            done: GT,
            total: xT.length,
            t: yT
          }), rT && wT.core && (0, Gr.jsx)(Oo, {
            core: wT.core,
            t: yT
          })]
        }), (0, Gr.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === dT && rT && (0, Gr.jsx)(xV, {
            view: wT,
            t: yT
          }), xT.map(((TT, NT) => NT === VT ? (0, Gr.jsx)(xV, {
            view: wT,
            t: yT
          }, yV(TT)) : (0, Gr.jsx)(YV, {
            quest: TT,
            upcoming: !TT[3],
            t: yT
          }, yV(TT))))]
        }), rT && wT.side && (0, Gr.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Gr.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: yT(`${Po}questSide`)
          }), (0, Gr.jsx)("strong", {
            className: "Baf2BookTitle",
            children: dV(yT, wT.side.name)
          }), (0, Gr.jsx)(rV, {
            goal: wT.side.goal,
            t: yT
          }), (0, Gr.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Gr.jsx)(Zo, {
              row: wT.side.row,
              view: wT,
              t: yT
            })
          })]
        }), YT.length > 0 && (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: yT(`${Po}questBookSidesDone`)
          }), (0, Gr.jsx)("ol", {
            className: "Baf2BookQuests",
            children: YT.map((TT => (0, Gr.jsx)(YV, {
              quest: TT,
              upcoming: !1,
              t: yT
            }, yV(TT))))
          })]
        })]
      })
    }

    function VV(TT) {
      var wT, NT, rT;
      let {
        store: xT,
        tutorial: YT,
        close: GT
      } = TT;
      const {
        t: oT
      } = (0, By.G)(), hT = (0, io.j)(ky, xT.get()), mT = null !== (wT = hT.tier) && void 0 !== wT ? wT : 1, [WT, BT] = (0, dT.useState)(null), ST = (null === WT || void 0 === WT ? void 0 : WT.at) === mT ? WT.tier : mT, AT = (0, dT.useRef)(null), DT = null !== hT.chapters;
      (0, dT.useEffect)((() => {
        var TT;
        AT.current && (AT.current.scrollTop = 0);
        const wT = null === (TT = AT.current) || void 0 === TT ? void 0 : TT.querySelector(".Baf2BookQuest.Current");
        if (AT.current && wT) {
          const TT = wT.getBoundingClientRect().bottom - AT.current.getBoundingClientRect().bottom;
          TT > 0 && (AT.current.scrollTop += Math.min(TT, wT.getBoundingClientRect().top - AT.current.getBoundingClientRect().top))
        }
      }), [ST, DT]);
      const MT = null === (NT = hT.chapters) || void 0 === NT ? void 0 : NT.find((TT => {
        let [wT] = TT;
        return wT === ST
      }));
      return (0, Gr.jsx)(yx.e, {
        close: GT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: qo,
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: oT(`${Po}questBookTitle`)
            }), (0, Gr.jsx)(rx.m, {
              className: "Baf2BookTutorialButton",
              disabled: !hT.tutorialKnown,
              ariaLabel: oT(TV[hT.tutorial]),
              title: oT(TV[hT.tutorial]),
              onClick: () => {
                YT.next()
              },
              children: (0, Gr.jsx)(Fy.d, {
                name: Ho[hT.tutorial]
              })
            }), (0, Gr.jsx)(rx.k, {
              onClick: GT
            })]
          }), (0, Gr.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": oT(`${Po}questBookChapters`),
            "data-pad-initial-area": !0,
            children: yT.slice(0, VT()).map(((TT, wT) => {
              const NT = wT + 1,
                {
                  kind: dT,
                  short: yT
                } = RT(NT),
                rT = FT(NT, mT),
                xT = rT ? oT(`${Po}coreAtomicHidden`) : Jo(oT, NT);
              return (0, Gr.jsx)("li", {
                children: (0, Gr.jsx)("button", {
                  type: "button",
                  className: Vy()({
                    Stage: "tier" !== dT,
                    Atomic: "atomic" === dT,
                    Current: NT === mT,
                    Selected: NT === ST
                  }),
                  disabled: NT > mT,
                  "aria-pressed": NT === ST,
                  "aria-label": xT,
                  title: rT ? void 0 : xT,
                  onClick: () => {
                    BT({
                      tier: NT,
                      at: mT
                    })
                  },
                  children: rT ? "?" : yT
                })
              }, TT.nameKey)
            }))
          }), (0, Gr.jsxs)("div", {
            ref: AT,
            className: "Baf2BookBody",
            children: [gy(hT) && ST === mT && (0, Gr.jsx)("p", {
              className: "Baf2BookEmpty",
              children: oT(`${Po}questBookAllDone`)
            }), (0, Gr.jsx)(oV, {
              view: hT,
              tier: ST,
              quests: null !== (rT = null === MT || void 0 === MT ? void 0 : MT[1]) && void 0 !== rT ? rT : null,
              t: oT
            })]
          })]
        })
      })
    }
    const hV = "buildAFactory2Game:";

    function mV(TT) {
      let {
        tiers: wT,
        from: NT,
        tier: dT,
        shown: yT,
        XW: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), YT = wT.map(((TT, wT) => {
        const YT = NT + wT,
          {
            kind: GT,
            short: oT
          } = RT(YT),
          VT = FT(YT, dT);
        return (0, Gr.jsx)("li", {
          children: (0, Gr.jsx)("button", {
            type: "button",
            className: Vy()({
              Stage: "tier" !== GT,
              Silhouette: VT,
              Reached: YT <= dT,
              Current: YT === dT,
              Next: YT === dT + 1,
              Selected: YT === yT
            }),
            disabled: VT,
            "aria-pressed": YT === yT,
            "aria-label": VT ? xT(`${hV}coreAtomicHidden`) : void 0,
            title: VT ? void 0 : xT(`${hV}${TT.nameKey}`),
            onClick: () => {
              rT(YT)
            },
            children: VT ? "?" : oT
          })
        }, TT.nameKey)
      }));
      return (0, Gr.jsx)(Gr.Fragment, {
        children: YT
      })
    }

    function WV(TT) {
      let {
        id: wT,
        label: NT,
        tiers: dT,
        from: yT,
        ...rT
      } = TT;
      return (0, Gr.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Gr.jsx)("span", {
          id: wT,
          className: "Baf2CoreLadderLabel",
          children: NT
        }), (0, Gr.jsx)("ol", {
          "aria-labelledby": wT,
          children: (0, Gr.jsx)(mV, {
            ...rT,
            tiers: dT,
            from: yT
          })
        })]
      })
    }

    function BV(TT) {
      const {
        t: wT
      } = (0, By.G)(), NT = yT.findIndex((TT => void 0 !== TT.stage)), dT = yT.findIndex((TT => void 0 !== TT.reactorTier)), rT = NT < 0 ? yT : yT.slice(0, NT), xT = NT < 0 ? [] : yT.slice(NT, dT < 0 ? void 0 : dT), GT = dT < 0 || !YT() ? [] : yT.slice(dT);
      return (0, Gr.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Gr.jsx)(WV, {
          ...TT,
          id: "baf2CoreTiersLabel",
          label: wT(`${hV}coreTiersLabel`),
          tiers: rT,
          from: 1
        }), xT.length > 0 && (0, Gr.jsx)(WV, {
          ...TT,
          id: "baf2CoreStagesLabel",
          label: wT(`${hV}coreStagesLabel`),
          tiers: xT,
          from: NT + 1
        }), GT.length > 0 && (0, Gr.jsx)(WV, {
          ...TT,
          id: "baf2CoreAtomicLabel",
          label: wT(`${hV}coreAtomicLabel`),
          tiers: GT,
          from: dT + 1
        })]
      })
    }
    const FV = "buildAFactory2Game:";

    function RV(TT) {
      let {
        item: wT,
        itemNames: NT,
        children: dT
      } = TT;
      return (0, Gr.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Gr.jsx)(Sy.d, {
          text: NT[wT]
        }), dT]
      })
    }

    function SV(TT) {
      const wT = new Map;
      for (const {
          block: dT
        }
        of TT.newDeposits) {
        var NT;
        wT.set(dT, (null !== (NT = wT.get(dT)) && void 0 !== NT ? NT : 0) + 1)
      }
      return [...wT]
    }

    function AV(TT) {
      let {
        value: wT,
        label: NT,
        more: dT
      } = TT;
      return (0, Gr.jsxs)("li", {
        children: [(0, Gr.jsx)("strong", {
          children: wT
        }), (0, Gr.jsx)("span", {
          children: NT
        }), dT > 0 && (0, Gr.jsxs)("em", {
          children: ["+", dT]
        })]
      })
    }

    function DV(TT) {
      let {
        items: wT,
        itemNames: NT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), [rT, xT] = (0, dT.useState)(null), YT = null !== rT && wT.includes(rT) ? rT : null;
      return (0, Gr.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Gr.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: yT(`${FV}coreRewardUnlocks`)
        }), (0, Gr.jsx)("ul", {
          children: wT.map((TT => (0, Gr.jsx)("li", {
            children: (0, Gr.jsx)("button", {
              type: "button",
              className: Vy()("Baf2PanelIcon", {
                Picked: TT === YT
              }),
              title: (0, py.g)(yT, TT),
              "aria-label": (0, py.g)(yT, TT),
              "aria-pressed": TT === YT,
              onClick: () => {
                xT(TT === YT ? null : TT)
              },
              children: (0, Gr.jsx)(Ry.b, {
                itemName: TT,
                amount: 0
              })
            })
          }, TT)))
        }), (0, Gr.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== YT && (0, Gr.jsxs)(Gr.Fragment, {
            children: [(0, Gr.jsx)(Sy.d, {
              text: NT[YT]
            }), " \xb7 ", (0, Gr.jsx)(Sy.d, {
              text: NT[lT(YT)]
            })]
          }), null === YT && yT(`${FV}coreRecipeTap`)]
        })]
      })
    }

    function MV(TT) {
      var wT, NT;
      let {
        def: dT,
        tier: yT,
        itemNames: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), YT = yT > 1 ? ST(yT - 1) : void 0, GT = Math.round(2 * dT.islandRadius), oT = YT ? Math.round(2 * YT.islandRadius) : GT, VT = yT >= 3 ? md(yT) : null;
      return (0, Gr.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Gr.jsxs)("ul", {
          className: Vy()("Baf2CoreStats", {
            Four: null !== VT
          }),
          children: [(0, Gr.jsx)(AV, {
            value: `${GT}\xd7${GT}`,
            label: xT(`${FV}coreStatIsland`),
            more: GT - oT
          }), (0, Gr.jsx)(AV, {
            value: String(dT.machineAllowance),
            label: xT(`${FV}coreStatMachines`),
            more: dT.machineAllowance - (null !== (wT = null === YT || void 0 === YT ? void 0 : YT.machineAllowance) && void 0 !== wT ? wT : dT.machineAllowance)
          }), (0, Gr.jsx)(AV, {
            value: String(dT.beltAllowance),
            label: xT(`${FV}coreStatBelts`),
            more: dT.beltAllowance - (null !== (NT = null === YT || void 0 === YT ? void 0 : YT.beltAllowance) && void 0 !== NT ? NT : dT.beltAllowance)
          }), null !== VT && (0, Gr.jsx)(AV, {
            value: String(VT),
            label: xT(`${FV}coreStatStorage`),
            more: VT - (YT ? md(yT - 1) : VT)
          })]
        }), dT.reward && (0, Gr.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Gr.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xT(`${FV}coreRewardItem`)
          }), (0, Gr.jsx)(RV, {
            item: dT.reward,
            itemNames: rT
          })]
        }), dT.newDeposits.length > 0 && (0, Gr.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Gr.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xT(dT.newDeposits.length > 1 ? `${FV}coreRewardDeposits` : `${FV}coreRewardDeposit`)
          }), SV(dT).map((TT => {
            let [wT, NT] = TT;
            return (0, Gr.jsx)(RV, {
              item: wT,
              itemNames: rT,
              children: NT > 1 && ` \xd7${NT}`
            }, wT)
          }))]
        }), dT.unlocks.length > 0 && (0, Gr.jsx)(DV, {
          items: dT.unlocks,
          itemNames: rT
        }), (0, Gr.jsx)(uV, {
          tier: yT
        })]
      })
    }

    function uV(TT) {
      let {
        tier: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), dT = dy[wT];
      if (!dT) return null;
      const yT = Ny(wT, 0, 0).barrierMax !== Ny(wT - 1, 0, 0).barrierMax;
      return (0, Gr.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: yT ? Id.Chestplate : Zd,
            amount: 0
          })
        }), NT(`${FV}gearPerkLine`, {
          perk: NT(`${FV}${dT}`)
        })]
      })
    }

    function fV(TT, wT) {
      return null === TT ? wT : TT.value
    }

    function kV(TT, wT, NT, dT) {
      return null === TT || NT - TT.atMs >= dT ? null : Object.is(TT.value, wT) ? TT.armed ? null : TT : TT.armed ? TT : {
        ...TT,
        armed: !0
      }
    }

    function XV(TT, wT) {
      const NT = wT.filter((wT => {
        var NT;
        return !1 !== (null === (NT = TT.get(wT)) || void 0 === NT ? void 0 : NT.value)
      }));
      for (const [dT, yT] of TT) yT.value && !wT.includes(dT) && NT.push(dT);
      return NT
    }

    function UV(TT, wT) {
      const [NT, yT] = (0, dT.useState)((() => new Map)), rT = () => {
        yT((wT => function(TT, wT, NT, dT) {
          var yT;
          let rT = null;
          for (const [xT, YT] of TT) {
            const yT = kV(YT, wT(xT), NT, dT);
            yT !== YT && (rT ??= new Map(TT), null === yT ? rT.delete(xT) : rT.set(xT, yT))
          }
          return null !== (yT = rT) && void 0 !== yT ? yT : TT
        }(wT, TT, Date.now(), fy.e)))
      };
      (0, dT.useEffect)((() => {
        rT()
      }), [wT]), (0, dT.useEffect)((() => {
        if (0 === NT.size) return;
        const TT = Math.min(...[...NT.values()].map((TT => TT.atMs))),
          wT = setTimeout(rT, Math.max(0, TT + fy.e - Date.now()) + 1);
        return () => {
          clearTimeout(wT)
        }
      }), [NT, wT]);
      return [NT, (wT, NT) => {
        yT((dT => {
          const yT = new Map(dT);
          return yT.set(wT, function(TT, wT, NT) {
            return {
              value: TT,
              atMs: NT,
              armed: !Object.is(TT, wT)
            }
          }(NT, TT(wT), Date.now())), yT
        }))
      }]
    }
    const lV = "buildAFactory2Game:";

    function bV(TT) {
      let {
        message: wT,
        itemNames: NT
      } = TT;
      const yT = Sx(),
        {
          t: rT
        } = (0, By.G)(),
        [xT, YT] = (0, dT.useState)(!1),
        [GT, oT] = function(TT) {
          const [wT, NT] = UV((wT => TT.includes(wT)), TT);
          return [XV(wT, TT), NT]
        }(wT.baf2CoreBankPaused),
        VT = new Set(GT),
        hT = [...wT.baf2CoreBanked];
      for (const dT of VT) hT.some((TT => {
        let [wT] = TT;
        return wT === dT
      })) || hT.push([dT, 0]);
      return 0 === hT.length ? null : (0, Gr.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Gr.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": xT,
          onClick: () => {
            YT(!xT)
          },
          children: [(0, Gr.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: rT(`${lV}coreBankedLater`)
          }), (0, Gr.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: hT.map((TT => {
              let [wT, NT] = TT;
              const dT = VT.has(wT);
              return (0, Gr.jsxs)("span", {
                className: Vy()({
                  Paused: dT
                }),
                title: dT ? rT(`${lV}coreBankPausedTag`) : void 0,
                children: [(0, Gr.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Gr.jsx)(Ry.b, {
                    itemName: wT,
                    amount: 0
                  })
                }), NT, dT && (0, Gr.jsx)(Fy.d, {
                  name: "pause"
                })]
              }, wT)
            }))
          }), (0, Gr.jsx)(Fy.d, {
            name: xT ? "angle-up" : "angle-down"
          })]
        }), xT && (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)("ul", {
            children: hT.map((TT => {
              let [wT, dT] = TT;
              const xT = VT.has(wT);
              return (0, Gr.jsxs)("li", {
                children: [(0, Gr.jsxs)(RV, {
                  item: wT,
                  itemNames: NT,
                  children: [(0, Gr.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: dT
                  }), xT && (0, Gr.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: rT(`${lV}coreBankPausedTag`)
                  })]
                }), (0, Gr.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Gr.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === dT,
                    onClick: () => {
                      yT.send(DT, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: wT,
                        baf2CoreAmount: dT
                      })
                    },
                    children: rT(`${lV}coreTake`)
                  }), (0, Gr.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      yT.send(DT, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: wT
                      }), oT(wT, !xT)
                    },
                    children: rT(xT ? `${lV}coreBankResume` : `${lV}coreBankStop`)
                  })]
                })]
              }, wT)
            }))
          }), (0, Gr.jsx)("p", {
            className: "Baf2CoreHint",
            children: rT(`${lV}coreBankNote`)
          })]
        })]
      })
    }
    const gV = "buildAFactory2Game:";

    function eV(TT) {
      const wT = Math.max(0, Math.floor(TT));
      return `${Math.floor(wT/60)}:${String(wT%60).padStart(2,"0")}`
    }

    function LV(TT) {
      let {
        item: wT
      } = TT;
      return (0, Gr.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Gr.jsx)(Ry.b, {
          itemName: wT,
          amount: 0
        })
      })
    }

    function EV() {
      return (0, Gr.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Gr.jsx)(Fy.d, {
          name: "bolt"
        })
      })
    }

    function iV(TT) {
      let {
        charge: wT,
        hint: NT,
        itemNames: dT
      } = TT;
      const yT = Sx(),
        {
          t: rT
        } = (0, By.G)(),
        [xT, YT, GT, oT, VT, hT, mT] = wT,
        [WT, BT] = function(TT) {
          var wT;
          const [NT, dT] = UV((() => TT), TT);
          return [fV(null !== (wT = NT.get("")) && void 0 !== wT ? wT : null, TT), TT => {
            dT("", TT)
          }]
        }(mT),
        FT = WT === mT ? hT : !WT,
        RT = oT >= VT,
        ST = xT.find((TT => {
          let [, wT, NT] = TT;
          return NT < .9 * wT
        }));
      let AT = `${gV}coreChargeWaiting`,
        MT = {};
      return RT ? AT = `${gV}coreChargeDone` : WT ? AT = `${gV}coreChargeStopped` : FT && NT ? (AT = `${gV}${NT[0]}`, MT = {
        item: (0, py.g)(rT, NT[1])
      }) : FT && ST ? (AT = `${gV}coreChargeShort`, MT = {
        item: (0, py.g)(rT, ST[0])
      }) : FT && YT > 0 && !GT ? AT = `${gV}coreChargePower` : FT && (AT = `${gV}coreChargeRunning`), (0, Gr.jsxs)("div", {
        className: Vy()("Baf2CoreCharge", {
          Waiting: !FT && !RT,
          Done: RT
        }),
        children: [(0, Gr.jsxs)("h4", {
          children: [rT(`${gV}coreChargeTitle`), (0, Gr.jsx)("span", {
            children: rT(`${gV}coreChargeProgress`, {
              done: eV(oT),
              need: eV(VT)
            })
          })]
        }), (0, Gr.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Gr.jsx)("div", {
            style: {
              width: 100 * Math.min(oT, VT) / VT + "%"
            }
          })
        }), (0, Gr.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [xT.map((TT => {
            var wT;
            let [NT, yT, xT] = TT;
            const YT = xT >= .9 * yT;
            return (0, Gr.jsxs)("li", {
              className: Vy()({
                Done: YT,
                Short: FT && !YT
              }),
              children: [(0, Gr.jsx)(LV, {
                item: NT
              }), (0, Gr.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Gr.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Gr.jsx)(Sy.d, {
                    text: null !== (wT = dT[NT]) && void 0 !== wT ? wT : NT
                  }), (0, Gr.jsx)("span", {
                    children: rT(`${gV}coreChargeItem`, {
                      now: String(xT),
                      need: String(yT)
                    })
                  })]
                }), (0, Gr.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Gr.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*xT/yT)}%`
                    }
                  })
                })]
              })]
            }, NT)
          })), YT > 0 && (0, Gr.jsxs)("li", {
            className: Vy()("Baf2CoreChargePower", {
              Short: FT && !GT
            }),
            children: [(0, Gr.jsx)(EV, {}), (0, Gr.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Gr.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Gr.jsx)("span", {
                  children: rT(`${gV}coreChargePowerRow`, {
                    power: yw(YT)
                  })
                })
              })
            })]
          })]
        }), (0, Gr.jsx)("p", {
          className: "Baf2CoreHint",
          children: rT(AT, MT)
        }), !RT && (FT || WT) && (0, Gr.jsx)("button", {
          type: "button",
          className: Vy()("Baf2CoreChargeToggle", {
            Stopped: WT
          }),
          onClick: () => {
            yT.send(DT, {
              baf2CoreAction: "chargePause"
            }), BT(!WT)
          },
          children: rT(WT ? `${gV}coreChargeRestart` : `${gV}coreChargeStop`)
        })]
      })
    }

    function cV(TT) {
      let {
        charge: wT,
        reached: NT,
        itemNames: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)();
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2CoreCharge", {
          Done: NT
        }),
        children: [(0, Gr.jsxs)("h4", {
          children: [yT(`${gV}coreChargeTitle`), (0, Gr.jsx)("span", {
            children: yT(`${gV}coreChargeSpecTime`, {
              time: eV(wT.seconds)
            })
          })]
        }), (0, Gr.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [wT.items.map((TT => {
            var wT;
            let {
              item: rT,
              amount: xT
            } = TT;
            return (0, Gr.jsxs)("li", {
              className: Vy()({
                Done: NT
              }),
              children: [(0, Gr.jsx)(LV, {
                item: rT
              }), (0, Gr.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Gr.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Gr.jsx)(Sy.d, {
                    text: null !== (wT = dT[rT]) && void 0 !== wT ? wT : rT
                  }), (0, Gr.jsx)("span", {
                    children: yT(`${gV}coreChargeSpecItem`, {
                      need: String(xT)
                    })
                  })]
                })
              })]
            }, rT)
          })), wT.powerPerS > 0 && (0, Gr.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Gr.jsx)(EV, {}), (0, Gr.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Gr.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Gr.jsx)("span", {
                  children: yT(`${gV}coreChargePowerRow`, {
                    power: yw(wT.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const KV = "buildAFactory2Game:";

    function jV(TT) {
      let {
        def: wT,
        reached: NT,
        banked: dT,
        itemNames: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)();
      return (0, Gr.jsx)("ul", {
        className: "Baf2CoreCost",
        children: wT.cost.map((TT => {
          let {
            item: wT,
            amount: xT
          } = TT;
          const YT = NT ? 0 : dT(wT);
          return (0, Gr.jsx)("li", {
            children: (0, Gr.jsx)(RV, {
              item: wT,
              itemNames: yT,
              children: (0, Gr.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: YT > 0 ? rT(`${KV}coreBankedFor`, {
                  amount: String(YT),
                  total: String(xT)
                }) : `\xd7${xT}`
              })
            })
          }, wT)
        }))
      })
    }

    function PV(TT, wT) {
      if (wT >= VT()) return TT(`${KV}coreMaxTier`);
      const NT = oT[wT + 1];
      return NT && !NT.startsWith("upgradeCore") ? TT(`${KV}coreGateQuest`, {
        quest: TT(`${KV}quest_${NT}`)
      }) : TT(`${KV}coreGateClosed`)
    }

    function qV() {
      const {
        t: TT
      } = (0, By.G)(), wT = Sx(), NT = (0, dT.useRef)(null), yT = (0, dT.useRef)(Date.now());
      return fo(!0, NT), (0, Gr.jsx)("div", {
        ref: NT,
        className: "Baf2CoreGrow",
        children: (0, Gr.jsx)(rx.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - yT.current >= 600 && wT.send(DT, {
              baf2CoreAction: "submit"
            })
          },
          children: TT(`${KV}coreGrow`)
        })
      })
    }

    function zV(TT) {
      let {
        message: wT,
        itemNames: NT,
        next: dT
      } = TT;
      const yT = Sx(),
        {
          t: rT
        } = (0, By.G)(),
        xT = wT.baf2CoreTier,
        YT = wT.baf2CoreReady,
        GT = wT.baf2CoreNeeds.filter((TT => {
          let [, wT, NT, dT] = TT;
          return dT > 0 && wT < NT
        })),
        oT = wT.baf2CoreNeeds.every((TT => {
          let [, wT, NT] = TT;
          return wT >= NT
        })),
        VT = wT.baf2CoreKeep;
      return (0, Gr.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [YT && (0, Gr.jsx)(qV, {}), (0, Gr.jsx)("h3", {
            children: rT(`${KV}coreBring`)
          }), (0, Gr.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: wT.baf2CoreNeeds.map((TT => {
              let [wT, dT, xT, YT] = TT;
              return (0, Gr.jsxs)("li", {
                className: Vy()({
                  Done: dT >= xT
                }),
                children: [(0, Gr.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Gr.jsx)(Ry.b, {
                    itemName: wT,
                    amount: 0
                  })
                }), (0, Gr.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Gr.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Gr.jsx)(Sy.d, {
                      text: NT[wT]
                    }), (0, Gr.jsxs)("span", {
                      children: [dT, "/", xT]
                    })]
                  }), (0, Gr.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Gr.jsx)("div", {
                      style: {
                        width: 100 * dT / xT + "%"
                      }
                    }), YT > 0 && (0, Gr.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * YT / xT + "%"
                      }
                    })]
                  })]
                }), YT > 0 && dT < xT && (0, Gr.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    yT.send(DT, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: wT
                    })
                  },
                  children: rT(`${KV}coreDeposit`, {
                    amount: String(YT)
                  })
                })]
              }, wT)
            }))
          }), wT.baf2CoreCharge && (0, Gr.jsx)(iV, {
            charge: wT.baf2CoreCharge,
            hint: wT.baf2CoreChargeHint,
            itemNames: NT
          }), !YT && GT.length > 1 && (0, Gr.jsx)(rx.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              yT.send(DT, {
                baf2CoreAction: "submit"
              })
            },
            children: rT(`${KV}coreHandOver`)
          }), !YT && void 0 !== VT && (0, Gr.jsx)("p", {
            className: "Baf2CoreHint",
            children: rT(`${KV}coreKeepRest`, {
              item: (0, py.g)(rT, VT)
            })
          }), !YT && !oT && 0 === GT.length && void 0 === VT && (0, Gr.jsx)("p", {
            className: "Baf2CoreHint",
            children: rT(`${KV}coreNothingHeld`)
          }), (0, Gr.jsx)(bV, {
            message: wT,
            itemNames: NT
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Gr.jsx)("h3", {
            children: rT(`${KV}coreRewards`)
          }), (0, Gr.jsx)(MV, {
            def: dT,
            tier: xT + 1,
            itemNames: NT
          })]
        })]
      })
    }

    function sV(TT) {
      let {
        message: wT,
        itemNames: NT,
        shown: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), rT = wT.baf2CoreTier, xT = ST(dT), YT = dT <= rT, GT = new Map(wT.baf2CoreBanked), oT = !AT(rT, MT(wT)) && dT === rT;
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2CoreBody", {
          Locked: !YT
        }),
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Gr.jsx)("h3", {
            children: yT(YT ? `${KV}coreItTook` : `${KV}coreItNeeds`)
          }), 0 === xT.cost.length && (0, Gr.jsx)("p", {
            className: "Baf2CoreHint",
            children: yT(`${KV}coreTierStart`)
          }), xT.cost.length > 0 && (0, Gr.jsx)(jV, {
            def: xT,
            reached: YT,
            banked: TT => {
              var wT;
              return function(TT, wT, NT, dT) {
                let yT = TT;
                for (let xT = wT + 2; xT <= NT; xT++) {
                  var rT;
                  const TT = ST(xT).cost.find((TT => TT.item === dT)),
                    wT = Math.min(yT, null !== (rT = null === TT || void 0 === TT ? void 0 : TT.amount) && void 0 !== rT ? rT : 0);
                  if (xT === NT) return wT;
                  yT -= wT
                }
                return 0
              }(null !== (wT = GT.get(TT)) && void 0 !== wT ? wT : 0, rT, dT, TT)
            },
            itemNames: NT
          }), xT.charge && (0, Gr.jsx)(cV, {
            charge: xT.charge,
            reached: YT,
            itemNames: NT
          }), oT && (0, Gr.jsxs)(Gr.Fragment, {
            children: [(0, Gr.jsx)("p", {
              className: "Baf2CoreHint",
              children: PV(yT, rT)
            }), (0, Gr.jsx)(bV, {
              message: wT,
              itemNames: NT
            })]
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Gr.jsx)("h3", {
            children: yT(YT ? `${KV}coreGave` : `${KV}coreLockedRewards`)
          }), (0, Gr.jsx)(MV, {
            def: xT,
            tier: dT,
            itemNames: NT
          })]
        })]
      })
    }

    function aV(TT, wT) {
      const {
        key: NT,
        params: dT
      } = WT(wT - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return TT(`${KV}${NT}`, dT)
    }
    const pV = "buildAFactory2Game:",
      nV = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      vV = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function JV(TT) {
      let {
        view: wT,
        close: NT,
        askIslands: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), [xT, YT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        if (!xT) return;
        const TT = window.setTimeout((() => {
          YT(!1)
        }), fy.e);
        return () => {
          window.clearTimeout(TT)
        }
      }), [xT]);
      const {
        message: GT,
        itemNames: oT
      } = wT, VT = GT.baf2CoreTier, hT = ST(VT), mT = AT(VT, MT(GT)), [FT, RT] = GT.baf2CoreMachines, [DT, uT] = GT.baf2CoreBelts, fT = GT.baf2CoreStorage, kT = GT.baf2CoreReady, [XT, UT] = (0, dT.useState)(null), lT = (null === XT || void 0 === XT ? void 0 : XT.at) === VT && XT.ready === kT ? XT.tier : mT ? VT + 1 : VT;
      let bT = "coreTierLocked";
      lT <= VT ? bT = "coreTierReached" : lT === VT + 1 && (bT = "coreTierNext");
      const gT = rT(`${pV}${ST(lT).nameKey}`),
        eT = lT === VT + 1 ? mT : null,
        LT = WT(lT, {
          tier: bT,
          stage: nV[bT],
          atomic: vV[bT]
        }),
        ET = rT(`${pV}${LT.key}`, {
          ...LT.params,
          name: gT
        }),
        iT = WT(VT, BT),
        cT = rT(`${pV}${iT.key}`, {
          ...iT.params,
          name: rT(`${pV}${hT.nameKey}`)
        });
      return (0, Gr.jsx)(yx.e, {
        close: NT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2CoreTitle",
                children: rT(`${pV}coreTitle`)
              }), void 0 !== GT.baf2CoreIslandName && (0, Gr.jsx)("p", {
                className: "Baf2CoreIsland",
                children: GT.baf2CoreIslandName
              }), (0, Gr.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Gr.jsx)("span", {
                  children: cT
                }), (0, Gr.jsx)("span", {
                  className: Vy()({
                    Full: FT >= RT
                  }),
                  children: rT(`${pV}coreMachineCount`, {
                    amount: String(FT),
                    total: String(RT)
                  })
                }), (0, Gr.jsx)("span", {
                  className: Vy()({
                    Full: DT >= uT
                  }),
                  children: rT(`${pV}coreBeltCount`, {
                    amount: String(DT),
                    total: String(uT)
                  })
                }), void 0 !== fT && (0, Gr.jsx)("span", {
                  className: Vy()({
                    Full: fT[0] >= fT[1]
                  }),
                  children: rT(`${pV}coreStorageCount`, {
                    amount: String(fT[0]),
                    total: String(fT[1])
                  })
                })]
              })]
            }), (0, Gr.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [GT.baf2CoreIslands && (0, Gr.jsx)(rx.f, {
                className: "Baf2CoreIslandsButton",
                disabled: xT,
                onClick: () => {
                  YT(!0), yT()
                },
                children: rT(`${pV}islandsOpenButton`)
              }), (0, Gr.jsx)(rx.k, {
                onClick: NT
              })]
            })]
          }), (0, Gr.jsx)(BV, {
            tier: VT,
            shown: lT,
            XW: TT => {
              UT({
                tier: TT,
                at: VT,
                ready: kT
              })
            }
          }), (0, Gr.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ET, lT > VT + 1 && (0, Gr.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: aV(rT, lT)
            })]
          }), 6 === lT && lT > VT && (0, Gr.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: rT(`${pV}coreStagesNote`)
          }), 11 === lT && lT > VT && (0, Gr.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: rT(`${pV}coreAtomicNote`)
          }), eT && (0, Gr.jsx)(zV, {
            message: GT,
            itemNames: oT,
            next: eT
          }), !eT && (0, Gr.jsx)(sV, {
            message: GT,
            itemNames: oT,
            shown: lT
          })]
        })
      })
    }
    const OV = {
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
    const CV = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Oy,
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

    function ZV(TT) {
      return TT.baf2DropCometOreOnly ? "dropCometOre" : TT.baf2DropCometIsotope ? "seed" === TT.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function IV(TT) {
      let {
        message: wT,
        quests: NT,
        close: yT,
        leave: rT
      } = TT;
      const xT = Sx(),
        {
          t: YT
        } = (0, By.G)(),
        GT = (0, io.j)(ky, NT.get()),
        oT = function(TT) {
          var wT;
          if (!eT(TT.tutorial)) return null;
          const NT = TT.rows.find((TT => TT.current)),
            dT = NT ? OV[NT.key] : void 0;
          return null !== (wT = null !== dT && void 0 !== dT ? dT : TT.side ? OV[TT.side.row.key] : void 0) && void 0 !== wT ? wT : null
        }(GT),
        VT = null === GT.tier || Iy(GT.tier),
        hT = VT ? CV : CV.filter((TT => {
          let {
            item: wT
          } = TT;
          return wT !== Oy
        })),
        [mT, WT] = (0, dT.useState)(null),
        BT = null !== mT && void 0 !== mT ? mT : !wT.baf2DropFoundSalvage && VT,
        FT = wT.baf2DropRuinDistance,
        RT = wT.baf2DropComet,
        ST = wT.baf2DropOldWorks,
        AT = wT.baf2DropGrove,
        DT = function(TT) {
          return 2 + Number(void 0 !== TT.baf2DropComet) + Number(!!TT.baf2DropOwedComet || void 0 !== TT.baf2DropOwedWaitMinutes) + Number(void 0 !== TT.baf2DropDigDistance) + Number(void 0 !== TT.baf2DropOldWorks) + Number(void 0 !== TT.baf2DropGrove)
        }(wT),
        MT = TT => {
          xT.send("baf2Drop", {
            baf2DropTo: TT
          }), rT()
        };
      let uT = YT("buildAFactory2Game:dropRuinNone");
      if (null !== FT) {
        let TT = wT.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        wT.baf2DropRuinOldWorks && (TT = "dropRuinOldWorks");
        const NT = void 0 === wT.baf2DropRuinCluster ? YT("buildAFactory2Game:dropRuinOpen") : YT("buildAFactory2Game:dropRuinCluster", {
          count: String(wT.baf2DropRuinCluster)
        });
        uT = `${YT(`buildAFactory2Game:${TT}`,{distance:String(FT)})} ${NT}`
      }
      let fT = YT("buildAFactory2Game:dropBelowDescription");
      void 0 !== wT.baf2DropBelowLook && (fT = YT("buildAFactory2Game:dropBelowLook", {
        look: YT(wT.baf2DropBelowLook)
      }));
      const kT = "buildAFactory2Game:wildsRegion_survivorGrove" === wT.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        XT = xr(YT, 60 * function(TT) {
          const [wT, NT] = (0, dT.useState)((() => Date.now())), [yT, rT] = (0, dT.useState)(wT);
          return (0, dT.useEffect)((() => {
            const TT = Date.now();
            NT(TT), rT(TT)
          }), [TT]), (0, dT.useEffect)((() => {
            const TT = window.setInterval((() => {
              rT(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(TT)
            }
          }), []), Math.max(1, TT.baf2DropRenewMinutes - Math.floor((yT - wT) / 6e4))
        }(wT)),
        UT = function(TT, wT, NT) {
          return "ruin" === TT && !NT || "owed" === TT && !wT.baf2DropOwedComet ? null : TT
        }(oT, wT, null !== FT),
        lT = function(TT) {
          for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
          return Vy()("Baf2DropTile", ...NT, {
            Wanted: UT === TT
          })
        };
      return (0, Gr.jsx)(yx.e, {
        close: yT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Gr.jsxs)("section", {
          className: Vy()("Baf2Panel Baf2DropMap", {
            Many: DT >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: YT("buildAFactory2Game:dropMapTitle")
              }), (0, Gr.jsx)("p", {
                children: YT("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Gr.jsx)(rx.k, {
              onClick: yT
            })]
          }), (0, Gr.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== RT && (0, Gr.jsxs)(rx.B, {
              className: lT("comet", "Baf2DropComet"),
              onClick: () => {
                MT("comet")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropComet")
              }), (0, Gr.jsx)("span", {
                children: YT(`buildAFactory2Game:${ZV(wT)}`, {
                  distance: String(RT)
                })
              })]
            }), wT.baf2DropOwedComet && (0, Gr.jsxs)(rx.B, {
              className: lT("owed", "Baf2DropComet"),
              onClick: () => {
                MT("owed")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropOwedComet")
              }), (0, Gr.jsx)("span", {
                children: wT.baf2DropOwedIsotope ? YT("buildAFactory2Game:dropOwedIsotopeDescription") : YT("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== wT.baf2DropOwedWaitMinutes && (0, Gr.jsxs)(rx.B, {
              className: lT("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropOwedComet")
              }), (0, Gr.jsx)("span", {
                children: YT("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(wT.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Gr.jsxs)(rx.f, {
              className: lT("below"),
              onClick: () => {
                MT("below")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropBelow")
              }), (0, Gr.jsx)("span", {
                children: fT
              })]
            }), void 0 !== wT.baf2DropDigDistance && (0, Gr.jsxs)(rx.r, {
              className: lT("dig"),
              onClick: () => {
                MT("dig")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropDig")
              }), (0, Gr.jsx)("span", {
                children: YT("buildAFactory2Game:dropDigDescription", {
                  distance: String(wT.baf2DropDigDistance),
                  y: rr(wT.baf2DropDigY)
                })
              })]
            }), void 0 !== AT && (0, Gr.jsxs)(rx.r, {
              className: lT("grove", "Baf2DropGrove"),
              onClick: () => {
                MT("grove")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropGrove")
              }), (0, Gr.jsx)("span", {
                children: YT(`buildAFactory2Game:${kT}`, {
                  distance: String(AT)
                })
              })]
            }), (0, Gr.jsxs)(rx.m, {
              className: lT("ruin"),
              disabled: null === FT,
              onClick: () => {
                MT("ruin")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropRuin")
              }), (0, Gr.jsx)("span", {
                children: uT
              })]
            }), void 0 !== ST && (0, Gr.jsxs)(rx.Q, {
              className: lT("works"),
              onClick: () => {
                MT("works")
              },
              children: [(0, Gr.jsx)("strong", {
                children: YT("buildAFactory2Game:dropOldWorks")
              }), (0, Gr.jsx)("span", {
                children: YT("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(ST)
                })
              })]
            })]
          }), (0, Gr.jsx)("p", {
            className: "Baf2DropRenew",
            children: YT("buildAFactory2Game:dropRenew", {
              time: XT
            })
          }), (0, Gr.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: BT,
            onToggle: TT => {
              TT.currentTarget.open !== BT && WT(TT.currentTarget.open)
            },
            children: [(0, Gr.jsx)("summary", {
              children: YT("buildAFactory2Game:dropSalvageWhat")
            }), (0, Gr.jsx)("p", {
              children: YT("buildAFactory2Game:dropSalvageIntro")
            }), (0, Gr.jsx)("ul", {
              children: hT.map((TT => {
                let {
                  item: wT,
                  nameKey: NT,
                  useKey: dT,
                  params: yT
                } = TT;
                return (0, Gr.jsxs)("li", {
                  children: [(0, Gr.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Gr.jsx)(Ry.b, {
                      itemName: wT,
                      amount: 0
                    })
                  }), (0, Gr.jsxs)("span", {
                    children: [(0, Gr.jsx)("strong", {
                      children: YT(NT)
                    }), ": ", YT(dT, yT)]
                  })]
                }, wT)
              }))
            })]
          })]
        })
      })
    }
    const tV = "buildAFactory2Game:";

    function QV(TT, wT) {
      return TT.sendIslandEdit(Nw, {
        baf2CoopAction: "leave",
        baf2IslandId: wT.baf2IslandId
      })
    }

    function HV(TT) {
      let {
        card: wT,
        canRename: NT,
        done: yT,
        t: rT
      } = TT;
      const xT = Sx(),
        [YT, GT] = (0, dT.useState)(wT.baf2IslandName),
        oT = tG(YT),
        VT = "" === oT || QG(oT),
        hT = () => {
          !VT && NT && (oT !== wT.baf2IslandName ? yT(xT.sendIslandEdit(ww, {
            baf2IslandsAction: "rename",
            baf2IslandId: wT.baf2IslandId,
            baf2IslandName: oT
          })) : yT(null))
        },
        mT = () => {
          yT(null)
        };
      return (0, Gr.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Mo(mT),
        children: [(0, Gr.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [rT(`${tV}islandsRenameLabel`), (0, Gr.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: YT,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: uo,
            onChange: TT => {
              GT(TT.target.value)
            },
            ...Do(hT, mT)
          })]
        }), "" === oT && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: rT(`${tV}islandsRenameEmpty`)
        }), QG(oT) && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: rT(`${tV}islandsNameReserved`)
        }), (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Gr.jsx)(rx.r, {
            disabled: VT || !NT,
            onClick: hT,
            children: rT(`${tV}islandsRenameSave`)
          }), (0, Gr.jsx)(rx.f, {
            onClick: mT,
            children: rT(`${tV}islandsCancel`)
          })]
        })]
      })
    }

    function Th(TT) {
      let {
        card: wT,
        canDelete: NT,
        done: yT,
        t: rT
      } = TT;
      const xT = Sx(),
        [YT, GT] = (0, dT.useState)(""),
        oT = function(TT, wT) {
          return tG(TT).toLowerCase() === tG(wT).toLowerCase()
        }(YT, wT.baf2IslandName),
        VT = () => {
          oT && NT && yT(xT.sendIslandEdit(ww, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: wT.baf2IslandId
          }))
        },
        hT = () => {
          yT(null)
        },
        mT = oo("name"),
        [WT, BT = ""] = rT(`${tV}islandsDeleteConfirm`, {
          name: mT
        }).split(mT);
      return (0, Gr.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Mo(hT),
        children: [(0, Gr.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Gr.jsxs)("span", {
            children: [WT, (0, Gr.jsx)("strong", {
              children: wT.baf2IslandName
            }), BT]
          }), (0, Gr.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: YT,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: uo,
            onChange: TT => {
              GT(TT.target.value)
            },
            ...Do(VT, hT)
          })]
        }), Fo(wT) && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: rT(`${tV}islandsDeleteLeftBack`)
        }), (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Gr.jsx)(rx.Q, {
            disabled: !oT || !NT,
            onClick: VT,
            children: rT(`${tV}islandsDeleteForGood`)
          }), (0, Gr.jsx)(rx.f, {
            onClick: hT,
            children: rT(`${tV}islandsCancel`)
          })]
        })]
      })
    }

    function wh(TT) {
      let {
        members: wT,
        t: NT
      } = TT;
      const dT = wT.length;
      return (0, Gr.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Gr.jsxs)("span", {
          children: [1 === dT ? NT(`${tV}islandsPlayersOne`) : NT(`${tV}islandsPlayers`, {
            count: String(dT)
          }), " "]
        }), wT.map(((TT, wT) => (0, Gr.jsxs)("span", {
          className: Vy()("Baf2IslandMember", {
            Here: TT.baf2MemberHere
          }),
          title: TT.baf2MemberHere ? NT(`${tV}islandsPlayerHere`) : void 0,
          children: [TT.baf2MemberName, wT < dT - 1 ? ", " : ""]
        }, TT.baf2MemberKey)))]
      })
    }

    function Nh(TT) {
      let {
        card: wT,
        answered: NT,
        nowMs: yT,
        t: rT
      } = TT;
      const xT = Sx(),
        [YT, GT] = (0, dT.useState)(new Map),
        oT = Fo(wT);
      if (!oT) return null;
      return (0, Gr.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Gr.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: rT(`${tV}islandsLeftTitle`)
        }), (0, Gr.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: oT.left.map((TT => {
            const dT = TT.baf2LeftKey,
              VT = So(YT.get(dT), NT, yT),
              hT = function(TT) {
                return 1 === TT ? [`${OG}islandsLeftItemsOne`] : [`${OG}islandsLeftItems`, {
                  count: String(TT)
                }]
              }(TT.baf2LeftItems);
            return (0, Gr.jsx)("li", {
              className: Vy()("Baf2IslandPerson", {
                Pending: VT
              }),
              children: (0, Gr.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Gr.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: TT.baf2LeftName
                }), (0, Gr.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: rT(hT[0], hT[1])
                }), oT.claim && (0, Gr.jsx)(rx.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: VT,
                  onClick: () => {
                    (TT => {
                      const NT = xT.sendIslandEdit(Nw, {
                        baf2CoopAction: "claim",
                        baf2IslandId: wT.baf2IslandId,
                        baf2LeftKey: TT
                      });
                      GT((wT => new Map(wT).set(TT, {
                        atMs: Date.now(),
                        answer: NT
                      })))
                    })(dT)
                  },
                  children: rT(`${tV}islandsClaim`)
                })]
              })
            }, dT)
          }))
        }), oT.goThere && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: rT(`${tV}islandsClaimGoThere`)
        })]
      })
    }

    function dh(TT) {
      let {
        card: wT,
        view: NT,
        blocked: yT,
        maxIslands: rT,
        answered: xT,
        nowMs: YT,
        done: GT,
        openSocial: oT,
        t: VT
      } = TT;
      const hT = Sx(),
        [mT, WT] = (0, dT.useState)(new Map),
        [BT, FT] = (0, dT.useState)(new Map),
        [RT, ST] = (0, dT.useState)(null),
        AT = (0, dT.useRef)(null);
      Uo(AT);
      const DT = wT.baf2IslandId,
        MT = wT.baf2IslandCoop,
        uT = null !== MT && void 0 !== MT && MT.baf2CoopMembers.some((TT => TT.baf2MemberKey === RT)) ? RT : null,
        fT = function(TT, wT) {
          const NT = TT.baf2IslandCoop;
          return NT && Ro(NT) || null !== wT ? void 0 : TT.baf2IslandInvitable
        }(wT, yT),
        kT = function(TT, wT) {
          const NT = TT.baf2IslandCoop;
          return NT && Ro(NT) ? {
            key: `${OG}islandsCoopFull`,
            params: {
              max: String(NT.baf2CoopMax)
            }
          } : void 0 !== TT.baf2IslandInvitable && null === wT || NT && !NT.baf2CoopManageHere ? null : "degraded" === wT || "stuck" === wT ? {
            key: `${OG}islandsInviteNotLoaded`
          } : null === wT || function(TT) {
            return "notHome" === TT || "wilds" === TT || "visiting" === TT
          }(wT) || No(wT) ? {
            key: `${OG}islandsInviteGoThere`
          } : {
            key: `${OG}islandsInviteBusy`
          }
        }(wT, yT),
        XT = () => {
          var TT;
          ST(null), null === (TT = AT.current) || void 0 === TT || TT.focus()
        };
      return (0, Gr.jsxs)("div", {
        ref: AT,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Mo(null === uT ? GT : XT),
        children: [MT && (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: VT(`${tV}islandsPlayersTitle`, {
              count: String(MT.baf2CoopMembers.length),
              max: String(MT.baf2CoopMax)
            })
          }), (0, Gr.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: MT.baf2CoopMembers.map(((TT, wT) => {
              const dT = TT.baf2MemberKey,
                yT = So(mT.get(dT), xT, YT);
              return (0, Gr.jsxs)("li", {
                className: Vy()("Baf2IslandPerson", {
                  Pending: yT
                }),
                children: [(0, Gr.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Gr.jsx)("span", {
                    className: Vy()("Baf2IslandPersonName", {
                      Here: TT.baf2MemberHere
                    }),
                    children: TT.baf2MemberName
                  }), TT.baf2MemberHere && (0, Gr.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: VT(`${tV}islandsPlayerHere`)
                  }), 0 === wT && (0, Gr.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: VT(`${tV}islandsPlayerOwner`)
                  }), NT.remove && wT > 0 && !yT && uT !== dT && (0, Gr.jsx)(rx.R, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var TT;
                      ST(dT), null === (TT = AT.current) || void 0 === TT || TT.focus()
                    },
                    children: VT(`${tV}islandsRemove`)
                  })]
                }), uT === dT && (0, Gr.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Gr.jsx)("p", {
                    children: Vo(VT, `${tV}islandsRemoveConfirm`, {
                      player: TT.baf2MemberName
                    })
                  }), (0, Gr.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Gr.jsx)(rx.Q, {
                      onClick: () => {
                        (TT => {
                          const wT = hT.sendIslandEdit(Nw, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: DT,
                            baf2MemberKey: TT.baf2MemberKey
                          });
                          WT((NT => new Map(NT).set(TT.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: wT
                          }))), XT()
                        })(TT)
                      },
                      children: VT(`${tV}islandsRemoveYes`)
                    }), (0, Gr.jsx)(rx.f, {
                      onClick: XT,
                      children: VT(`${tV}islandsCancel`)
                    })]
                  })]
                })]
              }, dT)
            }))
          })]
        }), (void 0 !== fT || null !== kT) && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: VT(`${tV}islandsInviteTitle`)
        }), !MT && (void 0 !== fT || null !== kT) && (0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: VT(`${tV}islandsInviteShareNote`)
        }), 0 === (null === fT || void 0 === fT ? void 0 : fT.length) && (0, Gr.jsx)(yh, {
          openSocial: oT,
          t: VT
        }), void 0 !== fT && fT.length > 0 && (0, Gr.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: fT.map((TT => {
            const wT = !0 === TT.baf2InvitableSent || So(BT.get(TT.baf2InvitableId), xT, YT);
            return (0, Gr.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Gr.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Gr.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: TT.baf2InvitableName
                }), TT.baf2InvitableFull && !wT && (0, Gr.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: VT(`${tV}islandsInviteTheirFull`, {
                    max: String(rT)
                  })
                }), (wT || !TT.baf2InvitableFull) && (0, Gr.jsx)(rx.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: wT,
                  onClick: () => {
                    (TT => {
                      const wT = hT.sendIslandEdit(Nw, {
                        baf2CoopAction: "invite",
                        baf2IslandId: DT,
                        baf2InvitableId: TT
                      });
                      FT((NT => new Map(NT).set(TT, {
                        atMs: Date.now(),
                        answer: wT
                      })))
                    })(TT.baf2InvitableId)
                  },
                  children: VT(wT ? `${tV}islandsInvited` : `${tV}islandsInvite`)
                })]
              })
            }, TT.baf2InvitableId)
          }))
        }), kT && (0, Gr.jsx)(eo, {
          note: kT,
          t: VT
        }), (0, Gr.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Gr.jsx)(rx.f, {
            onClick: GT,
            children: VT(`${tV}islandsDone`)
          })
        })]
      })
    }

    function yh(TT) {
      let {
        openSocial: wT,
        t: NT
      } = TT;
      return (0, Gr.jsxs)(Gr.Fragment, {
        children: [(0, Gr.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: NT(wT ? `${tV}islandsInviteNobody` : `${tV}islandsInviteNobodyGuest`)
        }), wT && (0, Gr.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Gr.jsx)(rx.f, {
            onClick: wT,
            children: NT("socialBar:social")
          })
        })]
      })
    }

    function rh(TT) {
      let {
        className: wT,
        text: NT,
        ConfirmButton: yT,
        confirmLabel: rT,
        canConfirm: xT,
        send: YT,
        done: GT,
        t: oT
      } = TT;
      const VT = (0, dT.useRef)(null);
      Uo(VT);
      const hT = () => {
        GT(null)
      };
      return (0, Gr.jsxs)("div", {
        ref: VT,
        tabIndex: -1,
        className: Vy()("Baf2IslandForm", wT),
        ...Mo(hT),
        children: [(0, Gr.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: NT
        }), (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Gr.jsx)(yT, {
            disabled: !xT,
            onClick: () => {
              xT && GT(YT())
            },
            children: rT
          }), (0, Gr.jsx)(rx.f, {
            onClick: hT,
            children: oT(`${tV}islandsCancel`)
          })]
        })]
      })
    }

    function xh(TT) {
      return "hidden" !== TT
    }

    function Yh(TT) {
      var wT, NT;
      let {
        card: yT,
        keepOwn: rT,
        blocked: xT,
        maxIslands: YT,
        serverNowMs: GT,
        nowMs: oT,
        actions: VT,
        full: hT,
        waits: mT,
        answered: WT,
        mode: BT,
        setMode: FT,
        pending: RT,
        onSent: ST,
        switchTo: AT,
        leave: DT,
        coopOn: MT,
        openSocial: uT,
        t: fT
      } = TT;
      const kT = Sx(),
        XT = yT.baf2IslandActive,
        UT = XT ? null : function(TT, wT) {
          if (TT <= 0) return null;
          const NT = wT - TT;
          if (NT < wr) return [`${OG}islandsPlayedJustNow`];
          if (NT < CG) return [`${OG}islandsPlayedMinutes`, {
            minutes: String(Math.floor(NT / wr))
          }];
          if (NT < ZG) return [`${OG}islandsPlayedHours`, {
            hours: String(Math.floor(NT / CG))
          }];
          const dT = Math.floor(NT / ZG);
          return 1 === dT ? [`${OG}islandsPlayedDay`] : [`${OG}islandsPlayedDays`, {
            days: String(dT)
          }]
        }(yT.baf2IslandLastPlayedMs, GT),
        lT = void 0 === (bT = yT.baf2IslandItems) ? null : 0 === bT ? [`${OG}islandsItemsNone`] : 1 === bT ? [`${OG}islandsItemsOne`] : [`${OG}islandsItems`, {
          count: String(bT)
        }];
      var bT;
      const gT = function(TT) {
          return TT ? 1 === TT ? [`${OG}islandsWaitingOne`] : [`${OG}islandsWaiting`, {
            count: String(TT)
          }] : null
        }(yT.baf2IslandWaiting),
        eT = yT.baf2IslandUnreadable,
        LT = yT.baf2IslandCoop,
        ET = Bo(yT, VT, rT, hT, MT, xT),
        iT = (0, dT.useRef)(null);
      fo(null !== BT, iT);
      const cT = () => {
          var TT;
          FT(null), null === (TT = iT.current) || void 0 === TT || TT.focus()
        },
        KT = (TT, wT) => {
          cT(), null !== TT && ST(TT, wT)
        },
        jT = (TT, wT) => fT(`${tV}${TT}`, {
          time: xr(fT, wT)
        });
      return (0, Gr.jsxs)("li", {
        ref: iT,
        tabIndex: -1,
        className: Vy()("Baf2IslandCard", {
          Active: XT,
          Pending: RT,
          Shared: void 0 !== LT
        }),
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Gr.jsx)("strong", {
            className: "Baf2IslandName",
            children: yT.baf2IslandName
          }), XT && (0, Gr.jsx)("span", {
            className: "Baf2IslandBadge",
            children: fT(`${tV}islandsOnThis`)
          }), LT && (0, Gr.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: fT(`${tV}islandsShared`)
          })]
        }), "member" === (null === LT || void 0 === LT ? void 0 : LT.baf2CoopRole) && (0, Gr.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Vo(fT, `${tV}islandsSharedBy`, {
            owner: LT.baf2CoopOwner
          })
        }), void 0 !== eT && (0, Gr.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: fT("newer" === eT ? `${tV}islandsUnreadable` : `${tV}islandsDamaged`)
        }), "corrupt" === eT && hT && (0, Gr.jsx)("p", {
          className: "Baf2IslandStats",
          children: fT(`${tV}islandsDamagedFull`)
        }), void 0 === eT && (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)(go, {
            tier: yT.baf2IslandTier,
            t: fT
          }), (0, Gr.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Gr.jsx)("span", {
              children: 1 === yT.baf2IslandQuestsDone ? fT(`${tV}islandsQuestsDoneOne`) : fT(`${tV}islandsQuestsDone`, {
                count: String(yT.baf2IslandQuestsDone)
              })
            }), (0, Gr.jsx)("span", {
              children: 1 === yT.baf2IslandMachines ? fT(`${tV}islandsMachinesOne`) : fT(`${tV}islandsMachines`, {
                count: String(yT.baf2IslandMachines)
              })
            }), lT && (0, Gr.jsx)("span", {
              children: fT(lT[0], lT[1])
            }), gT && (0, Gr.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: fT(gT[0], gT[1])
            }), UT && (0, Gr.jsx)("span", {
              children: fT(UT[0], UT[1])
            })]
          })]
        }), LT && void 0 === LT.baf2CoopState && "people" !== BT && (0, Gr.jsx)(wh, {
          members: LT.baf2CoopMembers,
          t: fT
        }), null === BT && (0, Gr.jsx)(Nh, {
          card: yT,
          answered: WT,
          nowMs: oT,
          t: fT
        }), ET.note && (0, Gr.jsx)(eo, {
          note: ET.note,
          className: Vy()({
            Unreachable: void 0 !== (null === LT || void 0 === LT ? void 0 : LT.baf2CoopState)
          }),
          t: fT
        }), "rename" === BT && (0, Gr.jsx)(HV, {
          card: yT,
          canRename: "enabled" === ET.rename,
          done: KT,
          t: fT
        }), "delete" === BT && (0, Gr.jsx)(Th, {
          card: yT,
          canDelete: "enabled" === ET.delete,
          done: TT => {
            KT(TT, LT ? "delete" : void 0)
          },
          t: fT
        }), "people" === BT && (0, Gr.jsx)(dh, {
          card: yT,
          view: ET,
          blocked: xT,
          maxIslands: YT,
          answered: WT,
          nowMs: oT,
          done: cT,
          openSocial: uT,
          t: fT
        }), "leave" === BT && (0, Gr.jsx)(rh, {
          className: "Leave",
          text: Vo(fT, `${tV}islandsLeaveConfirm`, {
            island: yT.baf2IslandName,
            owner: null !== (wT = null === (NT = yT.baf2IslandCoop) || void 0 === NT ? void 0 : NT.baf2CoopOwner) && void 0 !== wT ? wT : ""
          }),
          ConfirmButton: rx.Q,
          confirmLabel: fT(`${tV}islandsLeaveYes`),
          canConfirm: "enabled" === ET.leave,
          send: () => QV(kT, yT),
          done: TT => {
            KT(TT, "leave"), null !== TT && XT && DT()
          },
          t: fT
        }), "unshare" === BT && (0, Gr.jsx)(rh, {
          className: "Unshare",
          text: Vo(fT, `${tV}islandsStopSharingConfirm`, {
            island: yT.baf2IslandName
          }),
          ConfirmButton: rx.r,
          confirmLabel: fT(`${tV}islandsStopSharing`),
          canConfirm: "enabled" === ET.unshare,
          send: () => kT.sendIslandEdit(Nw, {
            baf2CoopAction: "unshare",
            baf2IslandId: yT.baf2IslandId
          }),
          done: TT => {
            KT(TT), null !== TT && DT()
          },
          t: fT
        }), null === BT && !RT && (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": yT.baf2IslandName,
          children: [xh(ET.switch) && (0, Gr.jsx)(rx.r, {
            disabled: "enabled" !== ET.switch,
            onClick: AT,
            children: "tryAgain" === ET.switchLabel ? fT(`${tV}islandsTryAgain`) : mT.switch > 0 ? jT("islandsSwitchIn", mT.switch) : fT(`${tV}islandsSwitch`)
          }), xh(ET.rename) && (0, Gr.jsx)(rx.f, {
            disabled: "enabled" !== ET.rename,
            onClick: () => {
              FT("rename")
            },
            children: fT(`${tV}islandsRename`)
          }), xh(ET.people) && (0, Gr.jsx)(rx.f, {
            disabled: "enabled" !== ET.people,
            onClick: () => {
              FT("people")
            },
            children: fT("players" === ET.peopleLabel ? `${tV}islandsPlayersButton` : `${tV}islandsInviteButton`)
          }), xh(ET.unshare) && (0, Gr.jsx)(rx.f, {
            disabled: "enabled" !== ET.unshare,
            onClick: () => {
              FT("unshare")
            },
            children: fT(`${tV}islandsStopSharing`)
          }), xh(ET.dismiss) && (0, Gr.jsx)(rx.f, {
            disabled: "enabled" !== ET.dismiss,
            onClick: () => {
              ST(QV(kT, yT), "dismiss"), XT && DT()
            },
            children: fT(`${tV}islandsDismiss`)
          }), xh(ET.leave) && (0, Gr.jsx)(rx.R, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ET.leave,
            onClick: () => {
              FT("leave")
            },
            children: XT && mT.switch > 0 ? jT("islandsLeaveIn", mT.switch) : fT(`${tV}islandsLeave`)
          }), xh(ET.delete) && (0, Gr.jsx)(rx.R, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ET.delete,
            onClick: () => {
              FT("delete")
            },
            children: mT.change > 0 && ET.deleteWaits ? jT("islandsDeleteIn", mT.change) : fT(`${tV}islandsDelete`)
          })]
        })]
      })
    }
    const Gh = "buildAFactory2Game:";

    function oh(TT) {
      let {
        invite: wT,
        actions: NT,
        full: yT,
        maxIslands: rT,
        waitSeconds: xT,
        focus: YT,
        focused: GT,
        join: oT,
        decline: VT,
        t: hT
      } = TT;
      const [mT, WT] = (0, dT.useState)(!1), BT = (0, dT.useRef)(null);
      fo(mT, BT), (0, dT.useEffect)((() => {
        var TT;
        YT && (WT(!0), null === (TT = BT.current) || void 0 === TT || TT.focus(), GT())
      }), [YT, GT]);
      const FT = function(TT, wT, NT, dT, yT) {
          return NT ? {
            join: !1,
            note: {
              key: `${OG}islandsJoinTooMany`,
              params: {
                max: String(dT)
              }
            }
          } : TT.baf2InvitePlayers >= yT ? {
            join: !1,
            note: {
              key: `${OG}islandsJoinFull`
            }
          } : {
            join: wT.switch,
            note: null
          }
        }(wT, NT, yT, rT, 10),
        RT = wT.baf2InviteIsland,
        ST = wT.baf2InvitePlayers,
        AT = () => {
          var TT;
          WT(!1), null === (TT = BT.current) || void 0 === TT || TT.focus()
        },
        DT = xT > 0 && null === FT.note ? hT(`${Gh}islandsJoinIn`, {
          time: xr(hT, xT)
        }) : hT(`${Gh}islandsJoin`);
      return (0, Gr.jsxs)("li", {
        ref: BT,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...mT ? Mo(AT) : {},
        children: [(0, Gr.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Gr.jsx)("strong", {
            className: "Baf2IslandName",
            children: RT
          })
        }), (0, Gr.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Vo(hT, `${Gh}islandsInvitedBy`, {
            owner: wT.baf2InviteOwner
          })
        }), (0, Gr.jsx)(go, {
          tier: wT.baf2InviteTier,
          t: hT
        }), (0, Gr.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Gr.jsx)("span", {
            children: 1 === ST ? hT(`${Gh}islandsPlayersCountOne`) : hT(`${Gh}islandsPlayersCount`, {
              count: String(ST)
            })
          })
        }), FT.note && (0, Gr.jsx)(eo, {
          note: FT.note,
          t: hT
        }), mT && (0, Gr.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Vo(hT, `${Gh}islandsJoinConfirm`, {
            island: RT
          })
        }), !mT && (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": RT,
          children: [(0, Gr.jsx)(rx.r, {
            disabled: !FT.join,
            onClick: () => {
              var TT;
              WT(!0), null === (TT = BT.current) || void 0 === TT || TT.focus()
            },
            children: DT
          }), (0, Gr.jsx)(rx.f, {
            onClick: VT,
            children: hT(`${Gh}islandsDecline`)
          })]
        }), mT && (0, Gr.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Gr.jsx)(rx.r, {
            disabled: !FT.join,
            onClick: oT,
            children: hT(`${Gh}islandsJoinYes`)
          }), (0, Gr.jsx)(rx.f, {
            onClick: AT,
            children: hT(`${Gh}islandsCancel`)
          })]
        })]
      })
    }

    function Vh(TT) {
      let {
        invites: wT,
        actions: NT,
        full: dT,
        maxIslands: yT,
        waitSeconds: rT,
        focus: xT,
        focused: YT,
        leave: GT,
        declined: oT,
        t: VT
      } = TT;
      const hT = Sx();
      return (0, Gr.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Gr.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: VT(`${Gh}islandsInvitesTitle`)
        }), (0, Gr.jsx)("ul", {
          className: "Baf2IslandCards",
          children: wT.map((TT => {
            const wT = TT.baf2InviteId;
            return (0, Gr.jsx)(oh, {
              invite: TT,
              actions: NT,
              full: dT,
              maxIslands: yT,
              waitSeconds: rT,
              focus: xT === wT,
              focused: YT,
              join: () => {
                hT.send(Nw, {
                  baf2CoopAction: "accept",
                  baf2InviteId: wT
                }), GT()
              },
              decline: () => {
                hT.send(Nw, {
                  baf2CoopAction: "decline",
                  baf2InviteId: wT
                }), oT(wT)
              },
              t: VT
            }, wT)
          }))
        })]
      })
    }
    const hh = "buildAFactory2Game:";

    function mh(TT) {
      let {
        cards: wT,
        activeName: NT,
        canStart: yT,
        waitSeconds: rT,
        leave: xT,
        t: YT
      } = TT;
      const GT = Sx(),
        [oT, VT] = (0, dT.useState)(!1),
        [hT, mT] = (0, dT.useState)(""),
        WT = (0, dT.useRef)(null);
      fo(oT, WT), (0, dT.useEffect)((() => {
        var TT;
        oT && (null === (TT = WT.current) || void 0 === TT || TT.focus())
      }), [oT]);
      const BT = HG(wT),
        FT = tG(hT),
        RT = QG(FT),
        ST = () => {
          yT && !RT && (GT.send(ww, {
            baf2IslandsAction: "new",
            baf2IslandName: FT === BT ? "" : FT
          }), xT())
        },
        AT = () => {
          var TT;
          VT(!1), null === (TT = WT.current) || void 0 === TT || TT.focus()
        };
      return (0, Gr.jsxs)("li", {
        ref: WT,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...oT ? Mo(AT) : {},
        children: [(0, Gr.jsx)("strong", {
          className: "Baf2IslandName",
          children: YT(`${hh}islandsNewTitle`)
        }), !oT && (0, Gr.jsx)("p", {
          className: "Baf2IslandStats",
          children: YT(`${hh}islandsNewNote`)
        }), oT && (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Vo(YT, `${hh}islandsNewConfirm`, {
              name: NT
            })
          }), (0, Gr.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [YT(`${hh}islandsNewNameLabel`), (0, Gr.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: hT,
              placeholder: BT,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: uo,
              onChange: TT => {
                mT(TT.target.value)
              },
              ...Do(ST, AT)
            })]
          }), RT && (0, Gr.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: YT(`${hh}islandsNameReserved`)
          })]
        }), (0, Gr.jsxs)("div", {
          className: Vy()("Baf2IslandButtons", {
            Stacked: oT
          }),
          children: [(0, Gr.jsx)(rx.r, {
            disabled: !yT || oT && RT,
            onClick: () => {
              if (!oT) return mT(BT), void VT(!0);
              ST()
            },
            children: rT > 0 ? YT(`${hh}islandsNewIn`, {
              time: xr(YT, rT)
            }) : YT(oT ? `${hh}islandsNewConfirmButton` : `${hh}islandsNew`)
          }), oT && (0, Gr.jsx)(rx.f, {
            onClick: AT,
            children: YT(`${hh}islandsCancel`)
          })]
        })]
      })
    }

    function Wh(TT) {
      var wT, NT;
      let {
        message: yT,
        arrivedAtMs: rT,
        close: xT,
        leave: YT,
        openSocial: GT
      } = TT;
      const oT = Sx(),
        {
          t: VT
        } = (0, By.G)(),
        hT = bo(1e3),
        [mT, WT] = (0, dT.useState)(null),
        [BT, FT] = (0, dT.useState)(new Map),
        [RT, ST] = (0, dT.useState)(new Set),
        AT = yT.baf2IslandCards,
        DT = function(TT, wT, NT, dT) {
          return (null !== TT && void 0 !== TT ? TT : []).filter((TT => wT + TT.baf2InviteLeftMs > NT && !dT.has(TT.baf2InviteId)))
        }(yT.baf2IslandsInvites, rT, hT, RT),
        MT = DT.map((TT => TT.baf2InviteId)).join(" "),
        uT = (0, dT.useRef)(null),
        fT = ko(uT);
      Xo(), (0, dT.useEffect)((() => {
        var TT, wT;
        null !== (TT = uT.current) && void 0 !== TT && TT.contains(document.activeElement) || (null === (wT = uT.current) || void 0 === wT || wT.focus())
      }), [yT, MT]), (0, dT.useEffect)((() => {
        FT((TT => function(TT, wT, NT, dT) {
          const yT = new Map;
          for (const rT of wT) {
            const wT = TT.get(rT.baf2IslandId);
            wT && (void 0 !== wT.untilGone || dT < wT.answer) && Yo(wT, rT, NT) && yT.set(rT.baf2IslandId, wT)
          }
          return yT.size === TT.size ? TT : yT
        }(TT, yT.baf2IslandCards, Date.now(), yT.baf2IslandsAnswered)))
      }), [yT]);
      const kT = IG(rT, yT.baf2IslandsWaitMs, hT),
        XT = yT.baf2IslandsBlocked,
        UT = yo(XT, kT),
        lT = function(TT, wT) {
          const NT = yo(TT, 0);
          return {
            switch: NT.switch ? wT : 0,
            change: NT.change ? wT : 0
          }
        }(XT, kT),
        bT = AT.length >= yT.baf2IslandsMax,
        gT = AT.length > 0,
        eT = function(TT, wT, NT) {
          return TT + Math.max(0, NT - wT)
        }(yT.baf2IslandsNowMs, rT, hT),
        LT = null !== (wT = null === (NT = AT.find((TT => TT.baf2IslandActive))) || void 0 === NT ? void 0 : NT.baf2IslandName) && void 0 !== wT ? wT : "",
        ET = function(TT) {
          const wT = TT.filter(Wo).length;
          return wT <= 1 && wT < TT.length
        }(AT),
        iT = !0 === yT.baf2IslandsCoop,
        cT = function(TT, wT) {
          const NT = TT.find((TT => TT.baf2IslandActive)),
            dT = null === NT || void 0 === NT ? void 0 : NT.baf2IslandCoop;
          return NT && "member" === (null === dT || void 0 === dT ? void 0 : dT.baf2CoopRole) ? {
            key: `${OG}islandsKeepOwnMember`,
            names: {
              owner: dT.baf2CoopOwner,
              island: NT.baf2IslandName
            }
          } : {
            key: wT ? `${OG}islandsKeepOwn` : `${OG}islandsKeepOwnSolo`
          }
        }(AT, iT),
        [KT, jT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        void 0 !== yT.baf2IslandsFocusInvite && jT(yT.baf2IslandsFocusInvite)
      }), [yT]);
      const PT = (0, dT.useCallback)((() => {
          jT(null)
        }), []),
        qT = mT ? AT.find((TT => TT.baf2IslandId === mT.id)) : void 0,
        zT = mT && qT && "hidden" !== Bo(qT, UT, ET, bT, iT, XT)[mT.mode] ? mT : null;
      return (0, Gr.jsx)(yx.e, {
        close: xT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Gr.jsxs)("section", {
          ref: uT,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: fT ? {
            marginTop: `${fT.marginTop}px`,
            maxHeight: `${fT.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: VT(`${hh}islandsTitle`)
              }), gT && (0, Gr.jsx)("p", {
                children: VT(`${hh}islandsSubtitle`, {
                  count: String(AT.length),
                  max: String(yT.baf2IslandsMax)
                })
              })]
            }), (0, Gr.jsx)(rx.k, {
              ariaLabel: VT(`${hh}islandsClose`),
              onClick: xT
            })]
          }), (0, Gr.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== XT && (0, Gr.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Vo(VT, To(XT, wo(AT)), {
                island: LT
              })
            }), gT && DT.length > 0 && (0, Gr.jsx)(Vh, {
              invites: DT,
              actions: UT,
              full: bT,
              maxIslands: yT.baf2IslandsMax,
              waitSeconds: lT.switch,
              focus: KT,
              focused: PT,
              leave: YT,
              declined: TT => {
                ST((wT => new Set(wT).add(TT)))
              },
              t: VT
            }), gT && (0, Gr.jsxs)(Gr.Fragment, {
              children: [bT && (0, Gr.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: VT(`${hh}islandsFull`, {
                  max: String(yT.baf2IslandsMax)
                })
              }), (0, Gr.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Vo(VT, cT.key, cT.names)
              }), (0, Gr.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [AT.map((TT => {
                  const wT = TT.baf2IslandId;
                  return (0, Gr.jsx)(Yh, {
                    card: TT,
                    keepOwn: ET,
                    coopOn: iT,
                    openSocial: GT,
                    blocked: XT,
                    maxIslands: yT.baf2IslandsMax,
                    serverNowMs: eT,
                    nowMs: hT,
                    actions: UT,
                    full: bT,
                    waits: lT,
                    answered: yT.baf2IslandsAnswered,
                    mode: (null === zT || void 0 === zT ? void 0 : zT.id) === wT ? zT.mode : null,
                    setMode: TT => {
                      WT(null === TT ? null : {
                        id: wT,
                        mode: TT
                      })
                    },
                    pending: Yo(BT.get(wT), TT, hT),
                    onSent: (NT, dT) => {
                      FT((yT => {
                        const rT = {
                          atMs: Date.now(),
                          from: TT.baf2IslandName,
                          answer: NT
                        };
                        return new Map(yT).set(wT, dT ? {
                          ...rT,
                          untilGone: dT
                        } : rT)
                      }))
                    },
                    leave: YT,
                    switchTo: () => {
                      oT.send(ww, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: wT
                      }), YT()
                    },
                    t: VT
                  }, wT)
                })), !bT && (0, Gr.jsx)(mh, {
                  cards: AT,
                  activeName: LT,
                  canStart: UT.change,
                  waitSeconds: lT.change,
                  leave: YT,
                  t: VT
                })]
              })]
            })]
          })]
        })
      })
    }
    var Bh = NT(4767);
    const Fh = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Vy: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Rh = Object.keys(Fh),
      Sh = new Set([...Object.keys(zw), ...[...kw.Press.recipes, ...kw["Wire Mill"].recipes].map((TT => TT.output))]),
      Ah = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Dh = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Mh = / Bar$|Alloy$/,
      uh = /Porkchop|Beef|Mutton|Venison|Steak/,
      fh = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const kh = (0, dT.memo)((function(TT) {
      let {
        item: wT,
        name: NT,
        amount: dT,
        selected: yT,
        small: rT,
        onPick: xT
      } = TT;
      return (0, Gr.jsxs)("button", {
        type: "button",
        className: Vy()("Baf2TermTile", {
          On: yT,
          Small: rT
        }),
        "aria-label": `${NT}: ${dT}`,
        "aria-pressed": yT,
        onClick: () => {
          xT(wT)
        },
        children: [(0, Gr.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2TermCount",
          children: yr(dT, 1e4)
        }), !rT && (0, Gr.jsx)("span", {
          className: "Baf2TermName",
          children: NT
        })]
      })
    }));

    function Xh(TT) {
      let {
        store: wT,
        close: NT,
        send: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), {
        isTouchScreen: xT
      } = (0, Yy.i)(["isTouchScreen"]);
      ! function(TT) {
        const [wT, NT] = (0, dT.useState)(TT.version);
        (0, dT.useEffect)((() => (NT(TT.version), TT.subscribe((() => {
          NT(TT.version)
        })))), [TT])
      }(wT);
      const [YT, GT] = (0, dT.useState)("all"), [oT, VT] = (0, dT.useState)(!1), [hT, mT] = (0, dT.useState)(""), [WT, BT] = (0, dT.useState)(""), [FT, RT] = (0, dT.useState)(null), [ST, AT] = (0, dT.useState)(!1), [DT, MT, uT] = function() {
        const TT = (0, dT.useRef)(null),
          [wT, NT] = (0, dT.useState)(!1),
          yT = () => {
            const wT = TT.current;
            NT(null !== wT && wT.scrollLeft + wT.clientWidth < wT.scrollWidth - 1)
          };
        return (0, dT.useEffect)(yT), (0, dT.useEffect)((() => {
          const wT = TT.current;
          if (!wT) return;
          const NT = new ResizeObserver(yT);
          return NT.observe(wT), () => {
            NT.disconnect()
          }
        }), []), [TT, wT, yT]
      }(), fT = (0, dT.useMemo)((() => new Map), [rT]), kT = TT => {
        let wT = fT.get(TT);
        return void 0 === wT && (wT = function(TT, wT) {
          const NT = /^(.+) \((.+)\)$/.exec(TT);
          return NT ? wT(NT[2], NT[1]) : TT
        }((0, py.g)(rT, TT), ((TT, wT) => rT("buildAFactory2Game:terminalTileKind", {
          kind: TT,
          base: wT
        }))), fT.set(TT, wT)), wT
      }, XT = wT.isReadOnly(), UT = ST && !XT, lT = wT.recent(), bT = wT.items(), gT = WT.trim().toLowerCase(), eT = UT ? wT.heldItems(FT) : ("recent" === YT ? lT : bT).filter((TT => {
        const wT = kT(TT);
        return ("all" === YT || "recent" === YT || function(TT) {
          return ty(TT) ? "farm" : Ah.test(TT) ? "nuclear" : Mh.test(TT) ? "bars" : uh.test(TT) ? "farm" : Dh.test(TT) ? "Vy" : Sh.has(TT) ? "parts" : fh.test(TT) ? "farm" : "other"
        }(TT) === YT) && ("" === gT || wT.toLowerCase().includes(gT)) && ("" === hT || wT.toUpperCase().startsWith(hT))
      })), LT = new Set(bT.map((TT => kT(TT).charAt(0).toUpperCase()))), ET = TT => UT ? wT.heldAmount(TT) : wT.amount(TT), iT = !UT && "recent" !== YT && lT.length > 0, cT = function(TT, wT) {
        return null !== TT && wT.includes(TT) ? TT : null
      }(FT, iT ? [...eT, ...lT] : eT), KT = null === cT ? 0 : wT.amount(cT), jT = null === cT ? 0 : ET(cT), PT = (0, dT.useCallback)((TT => {
        RT((wT => wT === TT ? null : TT))
      }), []), qT = TT => jT > 0 || UT && null === cT && "fill" === TT && eT.length > 0, zT = UT ? [
        ["one", rT("buildAFactory2Game:terminalStoreOne")],
        ["stack", rT("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", rT(null === cT ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", rT("buildAFactory2Game:terminalTakeOne")],
        ["stack", rT("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", rT("buildAFactory2Game:terminalFill")]
      ], sT = UT ? rT("buildAFactory2Game:terminalStoreEmpty") : "" !== hT ? rT("buildAFactory2Game:terminalEmptyLetter", {
        letter: hT
      }) : "" !== gT ? rT("buildAFactory2Game:terminalEmptySearch", {
        query: WT
      }) : rT("buildAFactory2Game:terminalEmpty");
      return (0, Gr.jsx)(yx.e, {
        close: NT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              children: [(0, Gr.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: rT(wT.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Gr.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Gr.jsx)("span", {
                  className: Vy()({
                    Off: UT
                  }),
                  children: rT("buildAFactory2Game:terminalSubtitle", {
                    count: String(wT.siloCount())
                  })
                }), !XT && (0, Gr.jsx)("span", {
                  className: Vy()({
                    Off: !UT
                  }),
                  children: rT("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !XT && (0, Gr.jsx)(Bh.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: rT("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: rT("buildAFactory2Game:terminalModeStore")
              }],
              value: UT ? "store" : "take",
              onChange: TT => {
                AT("store" === TT), RT(null)
              },
              ariaLabel: rT("buildAFactory2Game:terminalModes")
            }), (0, Gr.jsx)(rx.k, {
              onClick: NT
            })]
          }), (0, Gr.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Gr.jsxs)("div", {
              className: Vy()("Baf2TermTools", {
                Hidden: UT
              }),
              children: [(0, Gr.jsx)("div", {
                ref: DT,
                className: Vy()("Baf2TermChips", {
                  MoreRight: MT
                }),
                onScroll: uT,
                children: oT ? (0, Gr.jsxs)(Gr.Fragment, {
                  children: [(0, Gr.jsx)("button", {
                    type: "button",
                    "aria-label": rT("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      VT(!1), mT("")
                    },
                    children: "\u2190"
                  }), [...LT].sort().map((TT => (0, Gr.jsx)("button", {
                    type: "button",
                    className: Vy()({
                      On: hT === TT
                    }),
                    onClick: () => {
                      mT(hT === TT ? "" : TT)
                    },
                    children: TT
                  }, TT)))]
                }) : (0, Gr.jsxs)(Gr.Fragment, {
                  children: [(0, Gr.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      VT(!0)
                    },
                    children: rT("buildAFactory2Game:terminalLetters")
                  }), Rh.map((TT => (0, Gr.jsx)("button", {
                    type: "button",
                    className: Vy()({
                      On: YT === TT
                    }),
                    onClick: () => {
                      GT(TT)
                    },
                    children: rT(Fh[TT])
                  }, TT)))]
                })
              }), !xT && (0, Gr.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: WT,
                placeholder: rT("buildAFactory2Game:terminalSearch"),
                "aria-label": rT("buildAFactory2Game:terminalSearch"),
                onChange: TT => {
                  BT(TT.target.value)
                },
                onKeyDown: TT => {
                  TT.stopPropagation()
                }
              }), (0, Gr.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": rT("buildAFactory2Game:terminalResort"),
                title: rT("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  wT.resort()
                },
                children: "\u21c5"
              })]
            }), iT && (0, Gr.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Gr.jsx)("span", {
                children: rT(Fh.recent)
              }), lT.map((TT => (0, Gr.jsx)(kh, {
                item: TT,
                name: kT(TT),
                amount: wT.amount(TT),
                selected: cT === TT,
                small: !0,
                onPick: PT
              }, TT)))]
            }), (0, Gr.jsx)("div", {
              className: "Baf2TermTiles",
              children: eT.length > 0 ? eT.map((TT => (0, Gr.jsx)(kh, {
                item: TT,
                name: kT(TT),
                amount: ET(TT),
                selected: cT === TT,
                onPick: PT
              }, TT))) : (0, Gr.jsx)("p", {
                className: "Baf2TermEmpty",
                children: sT
              })
            }), (0, Gr.jsxs)("div", {
              className: Vy()("Baf2TermActions", {
                Hidden: UT && 0 === eT.length
              }),
              children: [(0, Gr.jsx)("span", {
                className: "Baf2TermPicked",
                children: XT ? (0, Gr.jsxs)(Gr.Fragment, {
                  children: [null !== cT && KT > 0 ? kT(cT) : rT("buildAFactory2Game:terminalVisiting"), (0, Gr.jsx)("small", {
                    children: rT("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== cT ? (0, Gr.jsxs)(Gr.Fragment, {
                  children: [kT(cT), (0, Gr.jsx)("small", {
                    children: rT("buildAFactory2Game:terminalStored", {
                      amount: KT.toLocaleString()
                    })
                  })]
                }) : rT(UT ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !XT && zT.map((TT => {
                let [NT, dT] = TT;
                const rT = "fill" === NT ? rx.m : rx.f;
                return (0, Gr.jsx)(rT, {
                  className: "Baf2TermTake",
                  disabled: !qT(NT),
                  onClick: () => {
                    (TT => {
                      qT(TT) && yT(null === cT ? wT.putAll() : UT ? wT.put(TT, cT) : wT.take(TT, cT))
                    })(NT)
                  },
                  children: dT
                }, NT)
              }))]
            })]
          })]
        })
      })
    }

    function Uh(TT) {
      let {
        kind: wT,
        icon: NT,
        label: dT,
        number: yT,
        preview: rT,
        note: xT,
        tone: YT = null,
        share: GT,
        onExplain: oT
      } = TT;
      return (0, Gr.jsxs)("button", {
        type: "button",
        className: Vy()("NxLane", wT, {
          Warn: "warn" === YT,
          Danger: "danger" === YT
        }),
        onClick: oT,
        children: [(0, Gr.jsxs)("span", {
          className: "NxLaneHead",
          children: [NT, (0, Gr.jsx)("span", {
            className: "NxLaneLabel",
            children: dT
          })]
        }), (0, Gr.jsxs)("span", {
          className: "NxLaneNum",
          children: [yT, rT && (0, Gr.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", rT]
          })]
        }), (0, Gr.jsx)("span", {
          className: "NxLaneNote",
          children: xT
        }), void 0 !== GT && (0, Gr.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, GT)) + "%"
          }
        })]
      })
    }

    function lh(TT) {
      let {
        kind: wT,
        step: NT,
        short: dT,
        planned: yT
      } = TT;
      return (0, Gr.jsx)("i", {
        className: Vy()("NxPipe", wT, `Step${NT}`, {
          Short: dT,
          Planned: yT
        }),
        "aria-hidden": "true"
      })
    }

    function bh(TT) {
      let {
        max: wT,
        bands: NT,
        ticks: dT,
        now: yT,
        settle: rT,
        settleTone: xT,
        onExplain: YT
      } = TT;
      const GT = TT => Math.max(0, Math.min(wT, TT)) / wT * 100 + "%";
      let oT = 0;
      return (0, Gr.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: YT,
        children: [(0, Gr.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [NT.map((TT => {
            const wT = {
              bottom: GT(oT),
              height: `calc(${GT(TT.upTo)} - ${GT(oT)})`
            };
            return oT = TT.upTo, (0, Gr.jsx)("i", {
              className: Vy()("NxGaugeBand", TT.kind),
              style: wT
            }, TT.kind)
          })), null !== yT && (0, Gr.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: GT(yT)
            }
          }), void 0 !== rT && null !== rT && (0, Gr.jsx)("i", {
            className: Vy()("NxGaugeSettle", {
              Bad: "bad" === xT
            }),
            style: {
              bottom: GT(rT)
            }
          })]
        }), (0, Gr.jsx)("span", {
          className: "NxGaugeTicks",
          children: dT.map((TT => (0, Gr.jsx)("small", {
            style: {
              bottom: GT(TT)
            },
            children: TT
          }, TT)))
        })]
      })
    }

    function gh(TT) {
      const [wT, NT] = (0, dT.useState)(null), [yT, rT] = (0, dT.useState)((() => {
        try {
          return null === window.localStorage.getItem(TT)
        } catch {
          return !1
        }
      })), xT = (0, dT.useRef)(null);
      (0, dT.useEffect)((() => () => {
        null !== xT.current && clearTimeout(xT.current)
      }), []);
      const YT = (0, dT.useCallback)((wT => {
          NT(wT), rT(!1);
          try {
            window.localStorage.setItem(TT, "1")
          } catch {}
          null !== xT.current && clearTimeout(xT.current), xT.current = setTimeout((() => {
            xT.current = null, NT(null)
          }), 5e3)
        }), [TT]),
        GT = (0, dT.useCallback)(((wT, NT) => {
          const dT = `${TT}:${wT}`;
          try {
            if (null !== window.localStorage.getItem(dT)) return;
            window.localStorage.setItem(dT, "1")
          } catch {
            return
          }
          YT(NT)
        }), [YT, TT]);
      return {
        explained: wT,
        hinting: yT,
        explain: YT,
        explainOnce: GT
      }
    }

    function eh(TT) {
      let {
        text: wT,
        tone: NT,
        explained: dT
      } = TT;
      return (0, Gr.jsxs)("p", {
        className: Vy()("NxStatus", null === dT ? NT : "Explain"),
        "aria-live": "polite",
        children: [null !== dT && (0, Gr.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== dT && void 0 !== dT ? dT : wT]
      })
    }
    const Lh = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Eh(TT, wT) {
      const NT = Number(TT[wT]);
      return 1 === NT || 2 === NT || 3 === NT ? NT : 0
    }

    function ih(TT) {
      return !!TG("reactor", TT.baf2RxNeed) || void 0 !== TT.baf2RxLayout && TT.baf2RxNeed.some((TT => {
        let [wT, NT] = TT;
        return NT > 0 && Lh.includes(wT)
      }))
    }
    const ch = "buildAFactory2Game:";

    function Kh(TT) {
      let {
        status: wT,
        store: NT,
        busy: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)();
      return function(TT) {
        return 0 !== (TT.baf2RxFlags & jT) && (!TT.baf2RxFormed || void 0 !== TT.baf2RxLayout)
      }(wT) ? (0, Gr.jsx)(rx.m, {
        disabled: !ih(wT) || dT,
        onClick: () => {
          NT.tap("fill", (() => {
            NT.send("fill")
          }))
        },
        children: yT(void 0 !== wT.baf2RxLayout ? `${ch}rxFillLayout` : `${ch}rxFill`)
      }) : null
    }

    function jh(TT) {
      let {
        status: wT,
        store: NT,
        readOnly: yT,
        bare: rT = !1
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), YT = wT.baf2RxLayout, [GT, oT, VT] = wT.baf2RxDims, hT = (0, dT.useMemo)((() => {
        if (void 0 === YT) return 0;
        const TT = Uint8Array.from(YT, ((TT, wT) => Eh(YT, wT)));
        return LY([GT - 2, oT - 2, VT - 2], TT).max
      }), [YT, GT, oT, VT]);
      return void 0 === YT ? null : (0, Gr.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!rT && (0, Gr.jsx)("span", {
          className: "Baf2RxHint",
          children: xT(`${ch}rxLayoutLine`, {
            amount: YG(hT)
          })
        }), !yT && (0, Gr.jsx)(rx.f, {
          onClick: () => {
            NT.send("layout", 0)
          },
          children: xT(`${ch}rxLayoutHide`)
        })]
      })
    }
    const Ph = "buildAFactory2Game:",
      qh = {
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

    function zh(TT) {
      let {
        id: wT,
        title: NT,
        body: dT,
        bodyParams: yT,
        yes: rT,
        cancel: xT,
        confirm: YT
      } = TT;
      const {
        t: GT
      } = (0, By.G)();
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": wT,
        children: [(0, Gr.jsx)("h3", {
          id: wT,
          children: GT(NT)
        }), (0, Gr.jsx)("p", {
          children: GT(dT, yT)
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Gr.jsx)(rx.j, {
            onClick: xT,
            children: GT(`${Ph}rxCancel`)
          }), (0, Gr.jsx)(rx.Q, {
            onClick: YT,
            children: GT(rT)
          })]
        })]
      })
    }

    function sh(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }

    function ah(TT) {
      let {
        kind: wT,
        cap: NT,
        busy: yT = !1,
        whyNot: rT = null,
        apart: xT
      } = TT;
      const {
        t: YT
      } = (0, By.G)(), [GT, oT] = (0, dT.useState)(!1), VT = null !== rT, hT = (0, dT.useRef)(null);
      if ((0, dT.useEffect)((() => {
          VT && oT(!1)
        }), [VT]), (0, dT.useLayoutEffect)((() => {
          var TT;
          const wT = null === (TT = hT.current) || void 0 === TT ? void 0 : TT.firstElementChild;
          VT ? null === wT || void 0 === wT || wT.setAttribute("aria-disabled", "true") : yT || null === wT || void 0 === wT || wT.removeAttribute("aria-disabled")
        })), !GT || VT) return (0, Gr.jsx)("span", {
        ref: hT,
        className: "Baf2RxApartWrap",
        children: (0, Gr.jsx)(rx.j, {
          disabled: yT,
          className: Vy()({
            Baf2RxNotYet: VT
          }),
          onClick: () => {
            rT ? rT() : oT(!0)
          },
          children: YT(`${Ph}rxApart`)
        })
      });
      const mT = "battery" === wT,
        WT = void 0 === NT ? `${Ph}batApartConfirmBodyPlan` : `${Ph}batApartConfirmBody`;
      return (0, Gr.jsx)(zh, {
        id: `baf2ApartTitle_${wT}`,
        title: mT ? `${Ph}batApartConfirmTitle` : `${Ph}rxApartConfirmTitle`,
        body: mT ? WT : `${Ph}rxApartConfirmBody`,
        bodyParams: void 0 === NT ? void 0 : {
          cap: NT
        },
        yes: `${Ph}rxApart`,
        cancel: () => {
          oT(!1)
        },
        confirm: () => {
          oT(!1), xT()
        }
      })
    }

    function ph(TT) {
      let {
        mood: wT,
        big: NT
      } = TT;
      const dT = qh[wT],
        yT = [];
      return dT.rows.forEach(((TT, wT) => {
        for (let NT = 0; NT < TT.length; NT++) "." !== TT[NT] && yT.push((0, Gr.jsx)("rect", {
          x: NT + 1,
          y: wT + 1,
          width: 1,
          height: 1,
          fill: "w" === TT[NT] ? "#8fd3ff" : dT.colour
        }, `${NT},${wT}`))
      })), (0, Gr.jsxs)("svg", {
        className: Vy()("Baf2RxFace", {
          Big: NT,
          Alarm: "alarm" === wT
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Gr.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Gr.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), yT]
      })
    }

    function nh(TT) {
      return dr(TT, "+").replace("+", "")
    }

    function vh(TT) {
      let {
        kind: wT,
        dims: NT,
        cap: dT,
        disabled: yT,
        compact: rT,
        resize: xT
      } = TT;
      const {
        t: YT
      } = (0, By.G)(), {
        min: GT,
        max: oT
      } = eN(wT), VT = Math.min(dT, oT), hT = [`${Ph}rxWide`, `${Ph}rxTall`, `${Ph}rxDeep`], mT = {
        w: String(NT[0]),
        h: String(NT[1]),
        d: String(NT[2]),
        blocks: String(xG(wT, NT))
      };
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Gr.jsx)("div", {
          className: "Baf2RxSteppers",
          children: NT.map(((TT, wT) => {
            const rT = dT => {
                const yT = [NT[0], NT[1], NT[2]];
                yT[wT] = TT + dT, xT(yT)
              },
              mT = TT >= VT;
            return (0, Gr.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Gr.jsx)("button", {
                type: "button",
                "aria-label": YT(`${Ph}rxSmaller`),
                disabled: yT || TT <= GT,
                onClick: () => {
                  rT(-1)
                },
                children: "\u2212"
              }), (0, Gr.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [TT, (0, Gr.jsx)("small", {
                  children: YT(hT[wT])
                })]
              }), (0, Gr.jsx)("button", {
                type: "button",
                "aria-label": YT(`${Ph}rxBigger`),
                disabled: yT || mT,
                onClick: () => {
                  rT(1)
                },
                children: mT && dT < oT ? "\ud83d\udd12" : "+"
              })]
            }, hT[wT])
          }))
        }), !rT && (0, Gr.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === wT ? YT(`${Ph}rxSizeLine`, {
            ...mT,
            water: String(rG(NT))
          }) : YT(`${Ph}batSizeLine`, mT)
        })]
      })
    }

    function Jh(TT) {
      let {
        on: wT,
        label: NT,
        disabled: dT,
        locked: yT,
        pending: rT,
        toggle: xT
      } = TT;
      return (0, Gr.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": wT,
        disabled: dT,
        "aria-disabled": yT || void 0,
        className: Vy()("Baf2RxSwitch", {
          On: wT,
          Locked: yT,
          Pending: rT
        }),
        onClick: xT,
        children: [(0, Gr.jsx)("span", {
          className: "Baf2RxKnob"
        }), NT]
      })
    }
    const Oh = "buildAFactory2Game:",
      Ch = .95;

    function Zh(TT, wT) {
      return 0 !== (TT.baf2RxFlags & wT)
    }

    function Ih(TT) {
      return "cryo" === TT ? rw.p : rw.s
    }

    function th(TT) {
      var wT, NT, dT, yT, rT, xT, YT, GT, oT;
      return TT.baf2RxCryo ? {
        Rm: "cryo",
        usePerS: null !== (yT = TT.baf2RxCryoUse) && void 0 !== yT ? yT : 0,
        needPerS: null !== (rT = TT.baf2RxCryoNeed) && void 0 !== rT ? rT : 0,
        inPerS: null !== (xT = TT.baf2RxCryoIn) && void 0 !== xT ? xT : 0,
        stored: null !== (YT = TT.baf2RxCryoStored) && void 0 !== YT ? YT : 0,
        makersShort: null !== (GT = TT.baf2RxMixersShort) && void 0 !== GT ? GT : 0,
        waterBeside: null !== (oT = TT.baf2RxWaterUse) && void 0 !== oT ? oT : 0,
        pct: TT.baf2RxWater
      } : {
        Rm: "water",
        usePerS: null !== (wT = TT.baf2RxWaterUse) && void 0 !== wT ? wT : 0,
        needPerS: null !== (NT = TT.baf2RxWaterNeed) && void 0 !== NT ? NT : 0,
        inPerS: TT.baf2RxWaterIn,
        stored: TT.baf2RxWaterStored,
        makersShort: null !== (dT = TT.baf2RxCondensersShort) && void 0 !== dT ? dT : 0,
        waterBeside: 0,
        pct: TT.baf2RxWater
      }
    }

    function Qh(TT) {
      const wT = "running" === TT.baf2RxState || "idle" === TT.baf2RxState;
      return TT.baf2RxFormed && TT.baf2RxTarget !== TT.baf2RxThrottle && wT ? Hh(TT, TT.baf2RxTarget) : null
    }

    function Hh(TT, wT) {
      const [NT, dT, yT, , , , rT, , xT] = TT.baf2RxStats, YT = Zh(TT, cT), GT = th(TT), oT = GT.pct / 100, {
        gen: VT,
        out: hT,
        load: mT
      } = function(TT, wT, NT, dT) {
        const yT = NT ? kY : 1,
          rT = Math.min(TT.fuelHeat * yT * Math.max(0, Math.min(1, wT)), TT.size * yT);
        return {
          gen: rT,
          out: rT,
          load: pY(rT, TT.cooling, dT)
        }
      }({
        fuelHeat: NT,
        cooling: dT,
        size: yT
      }, wT / 100, YT, oT), WT = vY(rT || eY(...TT.baf2RxDims)), BT = TT.baf2RxHeat, FT = Math.abs(mT - BT), RT = function(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rw.s;
        const rT = NT ? kY : 1,
          xT = Math.min(TT.fuelHeat * rT * wT / 100, TT.size * rT),
          YT = xT,
          GT = TT.fuelHeat * rT,
          oT = TT.cooling * aY(dT.pct / 100),
          VT = GT > 0 && oT < TT.size * rT ? Math.floor(100 * oT / GT) : 100,
          hT = xT * yT - dT.inPerS;
        return {
          out: YT,
          hotAbove: VT >= 100 ? null : Math.max(0, VT),
          waterSecs: dT.pct >= 100 && hT > 1e-6 ? Math.max(0, dT.stored) / hT : null
        }
      }({
        fuelHeat: NT,
        cooling: dT,
        size: yT
      }, wT, YT, {
        pct: GT.pct,
        inPerS: GT.inPerS,
        stored: GT.stored
      }, Ih(GT.Rm));
      return {
        pct: wT,
        out: hT,
        coolPerS: VT * Ih(GT.Rm),
        pelletsPerMin: xT > 0 ? hT / xT * 60 : 0,
        settle: mT,
        settleS: FT > 2 ? WT * Math.log(FT / 2) : 0,
        overheatS: mT > 100 && BT < 100 ? WT * Math.log((mT - BT) / (mT - 100)) : null,
        hotAbove: RT.hotAbove,
        coolantSecs: RT.waterSecs
      }
    }

    function Tm(TT) {
      return TT.baf2RxThrottle <= 0 && "running" !== TT.baf2RxState ? 0 : Hh(TT, TT.baf2RxTarget).pelletsPerMin / 60
    }

    function wm(TT, wT) {
      if (TT <= 0 || wT <= 0) return 0;
      const NT = TT / wT;
      return NT < .25 ? 1 : NT < .5 ? 2 : NT < .8 ? 3 : 4
    }

    function Nm(TT, wT) {
      const NT = {};
      for (const [dT, yT] of Object.entries(wT.params)) NT[dT] = "time" === dT ? xr(TT, yT) : "amount" === dT ? YG(yT) : String(Math.round(yT));
      return TT(wT.key, NT)
    }

    function dm(TT, wT) {
      return {
        key: `${Oh}${TT}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: wT
      }
    }

    function ym(TT) {
      var wT;
      const NT = Zh(TT, cT),
        dT = "running" === TT.baf2RxState,
        yT = ZY(TT),
        rT = TT.baf2RxHeat;
      var xT;
      if (dT && rT > uY) return {
        key: null !== (xT = yT.fix) && void 0 !== xT ? xT : `${Oh}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const YT = dT ? Hh(TT, TT.baf2RxTarget).coolantSecs : null,
        GT = "cryo" === th(TT).Rm;
      if (null !== YT && YT >= 1 && YT <= 30) return dm(GT ? "rxWarnCryo" : "rxWarnWater", "bad");
      const oT = bY(eY(...TT.baf2RxDims)).waste,
        VT = dT ? wG(TT, oT, Tm(TT)).fullInS : null;
      if (null !== VT && VT <= 120 && TT.baf2RxWaste >= .5 * oT) return dm("rxWarnWaste", "warn");
      if (null !== YT && YT >= 1) return dm(GT ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: YT
      });
      const hT = "noWater" === TT.baf2RxState && rT > uY;
      if (TT.baf2RxDamage >= 1 && !hT) return dm("rxDamagedHeals", "warn", {
        pct: TT.baf2RxDamage
      });
      if (TT.baf2RxCryoCut) return dm("rxFix_cryoCut", "warn");
      const mT = th(TT);
      if ("noWater" === TT.baf2RxState && "cryo" === mT.Rm) return dm("noWater" === TT.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const WT = yT.fix === `${Oh}rxFix_scramCool` || "idle" === TT.baf2RxState && TT.baf2RxTarget <= 0;
      if (WT && TT.baf2RxFuel <= 0) return dm("rxFix_noFuel", "warn");
      if (WT && TT.baf2RxWaterIn <= 0 && (null !== (wT = TT.baf2RxCryoIn) && void 0 !== wT ? wT : 0) <= 0) return dm("rxFix_noWater", "warn");
      const BT = yT.fix === `${Oh}rxFix_scramCool` ? tY(TT) : null;
      if (null !== BT) return {
        key: BT.key,
        params: {
          amount: BT.amount
        },
        tone: "info"
      };
      if ("running" !== TT.baf2RxState && "idle" !== TT.baf2RxState && null !== yT.fix) return {
        key: yT.fix,
        params: {},
        tone: "scram" === TT.baf2RxState ? "info" : hT ? "bad" : "warn"
      };
      var FT;
      if ("idle" === TT.baf2RxState && TT.baf2RxTarget <= 0) return {
        key: null !== (FT = yT.fix) && void 0 !== FT ? FT : `${Oh}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const RT = TT.baf2RxCryoStarved;
      if ("cryo" === mT.Rm && RT && mT.needPerS > 0 && mT.usePerS < Ch * mT.needPerS) return dm("noWater" === RT ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const ST = "cryo" === mT.Rm,
        AT = mT.needPerS > 0 && mT.usePerS < Ch * mT.needPerS;
      if (ST ? AT || mT.makersShort > 0 && mT.pct < 100 : mT.pct < 100) {
        const wT = ST && AT ? Math.floor(100 * mT.usePerS / mT.needPerS) : Math.min(100, mT.pct);
        if (mT.makersShort > 0) {
          return dm(`${ST?"rxCryoShortLine":"rxWaterShortLine"}${1===mT.makersShort?"One":""}${!ST&&TT.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: wT,
            count: mT.makersShort
          })
        }
        return dm(ST ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: wT
        })
      }
      const DT = function(TT) {
        const [wT, NT, dT] = TT.baf2RxStats, yT = th(TT), rT = nY({
          fuelHeat: wT,
          cooling: NT,
          size: dT
        }, "cryo" === yT.Rm ? rw.i : 1, !0);
        return Math.max(0, rT * Ih(yT.Rm) - yT.inPerS)
      }(TT);
      if (NT && DT > 0) return dm("cryo" === mT.Rm ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(DT)
      });
      if (rT >= zY) return dm("rxHotLine", "warn");
      const MT = Hh(TT, TT.baf2RxTarget);
      var uT;
      if (null !== MT.overheatS) return dm("rxWillOverheat", "bad", {
        pct: TT.baf2RxTarget,
        time: MT.overheatS,
        safe: null !== (uT = MT.hotAbove) && void 0 !== uT ? uT : 100
      });
      if (Math.abs(MT.settle - rT) >= 3) return dm("rxSettling", "info", {
        pct: TT.baf2RxTarget,
        heat: Math.round(MT.settle),
        time: MT.settleS
      });
      const fT = tY(TT);
      if (null !== fT) return {
        key: fT.key,
        params: {
          amount: fT.amount
        },
        tone: "info"
      };
      const kT = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== wT && ("running" !== wT || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === TT.rods ? `${JY}rxLimitNoRods` : `${JY}rxLimit_${qY(TT)}`
      }({
        rods: TT.baf2RxStats[3],
        ...IY(TT)
      }, TT.baf2RxState, TT.baf2RxOut >= Ch * TT.baf2RxMaxNow, !1);
      if (kT === `${Oh}rxLimit_size`) {
        const [wT, , NT, dT] = TT.baf2RxStats, yT = dT > 0 && wT > 0 ? Math.ceil(NT / (wT / dT) - 1e-9) : dT, rT = TT.baf2RxDims.every((TT => TT >= eN("reactor").max));
        if (yT < dT) return dm(rT ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: yT,
          have: dT
        });
        if (rT) return dm("rxLimit_sizeMax", "info")
      }
      return null !== kT ? {
        key: kT,
        params: {},
        tone: "info"
      } : dm("rxSteady", "ok", {
        pct: TT.baf2RxTarget
      })
    }

    function rm(TT) {
      var wT;
      if (TT.melted) return dm("rxMeltedBody", "bad");
      if (-1 === TT.bad) return dm("rxFix_noRoom", "warn");
      if (TT.bad > 0) return dm(1 === TT.bad ? "rxBadOne" : "rxBad", "warn", {
        count: TT.bad
      });
      if (TT.left > 0) {
        const wT = 1 === TT.left ? "One" : "";
        return dm(TT.canFill ? `rxPlanLeft${wT}` : `rxPlanLeftNoFill${wT}`, "info", {
          count: TT.left
        })
      }
      if (0 === TT.rods) return dm("rxLimitNoRods", "warn");
      const NT = null !== (wT = TT.idle) && void 0 !== wT ? wT : 0;
      return NT > 0 ? dm(1 === NT ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: NT
      }) : dm("rxPlanReady", "ok")
    }

    function xm(TT) {
      return Math.floor(Math.max(0, TT[1] - 1) / 2)
    }

    function Ym(TT) {
      if (TT >= iY && TT < cY) {
        const wT = TT - iY;
        return {
          key: 0 === wT ? `${Oh}rxWhy_rodAlone` : 1 === wT ? `${Oh}rxWhy_rodOne` : `${Oh}rxWhy_rod`,
          params: {
            count: String(wT),
            heat: String(WY * (1 + BY * wT))
          }
        }
      }
      return TT === cY ? {
        key: `${Oh}rxWhy_channel`,
        params: {
          amount: String(RY)
        }
      } : TT === KY ? {
        key: `${Oh}rxWhy_deadChannel`,
        params: {}
      } : TT === jY ? {
        key: `${Oh}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Oh}rxWhy_core`,
        params: {}
      }
    }
    const Gm = "buildAFactory2Game:";

    function om(TT, wT) {
      return 0 !== (TT.baf2RxFlags & wT)
    }

    function Vm(TT) {
      let {
        status: wT,
        pending: NT,
        store: dT,
        explain: yT
      } = TT;
      const {
        t: rT
      } = (0, By.G)(), xT = om(wT, iT), YT = wT.baf2RxTarget, GT = wT.baf2RxThrottle, oT = function(TT) {
        return {
          press: () => {
            TT.throttlePress()
          },
          drag: wT => {
            TT.throttleDrag(wT)
          },
          release: () => {
            TT.throttleRelease()
          }
        }
      }(dT), VT = null === (hT = Hh(wT, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, hT - 10),
        red: hT
      };
      var hT;
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2RxThrottle", {
          Off: xT
        }),
        onClick: () => {
          xT && yT(`${Gm}rxWhy_startFirst`)
        },
        children: [(0, Gr.jsx)("span", {
          className: "HideNarrow",
          children: rT(`${Gm}rxThrottle`)
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Gr.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: YT,
            disabled: xT,
            style: xT ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": rT(`${Gm}rxThrottle`),
            onPointerDown: () => {
              oT.press();
              const TT = () => {
                window.removeEventListener("pointerup", TT), window.removeEventListener("pointercancel", TT), oT.release()
              };
              window.addEventListener("pointerup", TT), window.addEventListener("pointercancel", TT)
            },
            onKeyUp: oT.release,
            onChange: TT => {
              oT.drag(Number(TT.target.value))
            }
          }), (0, Gr.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${VT.amber}%, #ffb020 ${VT.amber}% ${VT.red}%, #ff3b30 ${VT.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Gr.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${GT}% + ${8*(1-GT/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Gr.jsxs)("b", {
          children: [`${YT}%`, (0, Gr.jsx)("i", {
            className: Vy()("Baf2RxPendingDot", {
              On: NT
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function hm(TT) {
      let {
        status: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), dT = Hh(wT, wT.baf2RxTarget), yT = th(wT).Rm, rT = NT("cryo" === yT ? `${Gm}rxRateCryo` : `${Gm}rxRateWater`, {
        rate: nh(dT.coolPerS)
      }), xT = NT(`${Gm}rxChain`, {
        pct: String(wT.baf2RxTarget),
        out: YG(dT.out),
        heat: String(Math.round(dT.settle)),
        coolant: rT
      }), YT = null !== dT.coolantSecs ? dT.coolantSecs >= 1 ? NT("cryo" === yT ? `${Gm}rxThrottleCryoOut` : `${Gm}rxThrottleWaterOut`, {
        time: xr(NT, dT.coolantSecs)
      }) : NT("cryo" === yT ? `${Gm}rxThrottleCryoDry` : `${Gm}rxThrottleWaterDry`) : null;
      return (0, Gr.jsxs)("p", {
        className: "Baf2RxChain",
        children: [xT, null !== YT ? (0, Gr.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", YT]
        }) : (0, Gr.jsxs)("span", {
          children: [" \xb7 ", NT(`${Gm}rxChainPellets`, {
            amount: GG(dT.pelletsPerMin)
          })]
        })]
      })
    }

    function mm(TT) {
      let {
        view: wT,
        store: NT,
        explain: yT,
        explainOnce: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), {
        status: YT
      } = wT, [GT, oT] = (0, dT.useState)(!1), VT = om(YT, iT), mT = om(YT, cT), WT = !om(YT, PT), BT = YT.baf2RxHeat > 100;
      return (0, Gr.jsxs)(Gr.Fragment, {
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Gr.jsx)(Vm, {
            status: YT,
            pending: wT.throttlePending,
            store: NT,
            explain: yT
          }), (0, Gr.jsx)(Jh, {
            on: mT,
            label: mT ? xT(`${Gm}rxOdLeft`, {
              time: xr(xT, YT.baf2RxOdLeft)
            }) : xT(`${Gm}rxOverdrive`),
            locked: WT,
            pending: 0 !== (wT.pendingFlags & cT),
            toggle: () => {
              WT ? yT(`${Gm}rxOverdriveTier`, {
                amount: String(hT(13))
              }) : mT ? NT.setFlag(cT, !1) : wT.odConfirmed ? NT.setFlag(cT, !0) : oT(!0)
            }
          }), VT || wT.startGuard ? (0, Gr.jsx)(rx.r, {
            disabled: wT.busy.has("start") || wT.startGuard,
            onClick: () => {
              NT.tap("start", (() => {
                NT.setFlag(iT, !1)
              }))
            },
            children: xT(wT.startGuard ? `${Gm}rxStarting` : `${Gm}rxStart`)
          }) : (0, Gr.jsx)("span", {
            className: Vy()("Baf2RxScram", {
              Pulse: BT
            }),
            children: (0, Gr.jsx)(rx.Q, {
              onClick: () => {
                NT.shutDown()
              },
              children: xT(`${Gm}rxScram`)
            })
          })]
        }), (0, Gr.jsx)(hm, {
          status: YT
        }), GT && (0, Gr.jsx)(zh, {
          id: "baf2RxOdTitle",
          title: `${Gm}rxOdConfirmTitle`,
          body: `${Gm}rxOdConfirmBody`,
          yes: `${Gm}rxOdConfirm`,
          cancel: () => {
            oT(!1)
          },
          confirm: () => {
            oT(!1), NT.tap("odConfirm", (() => {
              NT.confirmOverdrive(), NT.setFlag(cT, !0)
            })), rT(`${Gm}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Wm(TT) {
      let {
        view: wT,
        store: NT,
        keepSize: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), {
        status: rT
      } = wT;
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Gr.jsx)(vh, {
          kind: "reactor",
          dims: wT.dims,
          cap: rT.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: TT => {
            NT.resize(TT)
          }
        }), dT ? (0, Gr.jsx)(rx.j, {
          onClick: dT,
          children: yT(`${Gm}rxKeepSize`)
        }) : (0, Gr.jsxs)(Gr.Fragment, {
          children: [(0, Gr.jsx)(Jh, {
            on: wT.guide,
            label: yT(`${Gm}rxGuide`),
            toggle: () => {
              NT.toggleGuide()
            }
          }), om(rT, zT) && (0, Gr.jsx)(Jh, {
            on: wT.starter,
            label: yT(`${Gm}rxStarter`),
            toggle: () => {
              NT.toggleStarter()
            }
          }), (0, Gr.jsx)(Kh, {
            status: rT,
            store: NT,
            busy: wT.busy.has("fill")
          })]
        })]
      })
    }

    function Bm(TT) {
      let {
        need: wT,
        kind: NT = "reactor",
        explain: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), rT = wT.length <= 3, xT = wT.reduce(((TT, wT) => {
        let [, NT] = wT;
        return TT + NT
      }), 0);
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2RxParts", {
          Compact: !rT
        }),
        onClick: () => {
          dT("battery" === NT ? `${Gm}batWhy_store` : `${Gm}rxShellHint`)
        },
        children: [xT > 0 && (0, Gr.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === xT ? yT(`${Gm}rxBlocksOne`) : yT(`${Gm}rxBlocks`, {
            blocks: String(xT)
          })
        }), 0 === wT.length ? (0, Gr.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: yT("battery" === NT ? `${Gm}batPartsDone` : `${Gm}rxShellDone`)
        }) : HY(wT).map((TT => {
          let [wT, NT, dT] = TT;
          const xT = function(TT) {
            const wT = yG[TT];
            if (void 0 === wT) return null;
            const [NT, dT, yT] = NG[wT].colour.map((TT => Math.round(255 * TT)));
            return `rgb(${NT}, ${dT}, ${yT})`
          }(wT);
          return (0, Gr.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, py.g)(yT, wT),
            children: [(0, Gr.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === xT ? {
                visibility: "hidden"
              } : {
                background: xT
              },
              title: yT(`${Gm}rxShopGhost`)
            }), (0, Gr.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Gr.jsx)(Ry.b, {
                itemName: wT,
                amount: 0
              })
            }), (0, Gr.jsx)("span", {
              className: "Baf2RxChipName",
              children: rT ? `${NT} ${YT=(0,py.g)(yT,wT),YT.replace(/^(Reactor|Battery) (?=\S)/,"")}` : NT
            }), dT >= NT ? (0, Gr.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Gr.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: rT ? yT(`${Gm}rxShopShort`, {
                count: String(NT - dT)
              }) : "\u2212" + (NT - dT)
            })]
          }, wT);
          var YT
        }))]
      })
    }
    const Fm = "buildAFactory2Game:";

    function Rm(TT) {
      var wT, NT, yT, rT, xT, YT, GT;
      let {
        store: oT,
        close: VT
      } = TT;
      const {
        t: hT
      } = (0, By.G)(), mT = Sx(), WT = sh(oT), {
        explained: BT,
        explain: FT
      } = gh("baf2RxExplained"), RT = (0, dT.useCallback)(((TT, wT) => {
        FT(hT(TT, wT))
      }), [FT, hT]), ST = null === WT || void 0 === WT ? void 0 : WT.status, AT = !0 === (null === ST || void 0 === ST ? void 0 : ST.baf2BatReadOnly), DT = TT => {
        ST && mT.send(LT, ET(ST.baf2BatAt, TT))
      }, [MT, uT, fT] = null !== (wT = null === WT || void 0 === WT ? void 0 : WT.dims) && void 0 !== wT ? wT : [0, 0, 0], kT = YG(null !== (NT = null === WT || void 0 === WT ? void 0 : WT.capacity) && void 0 !== NT ? NT : 0), XT = !0 === (null === ST || void 0 === ST ? void 0 : ST.baf2BatFormed), UT = null !== (yT = null === ST || void 0 === ST ? void 0 : ST.baf2BatStored) && void 0 !== yT ? yT : 0, lT = Math.max(1, null !== (rT = null === ST || void 0 === ST ? void 0 : ST.baf2BatIslandCap) && void 0 !== rT ? rT : 1), bT = Math.min(100, 100 * UT / lT), gT = null === ST || void 0 === ST ? void 0 : ST.baf2BatNetPerS, eT = function(TT, wT, NT) {
        return NT > 0 && wT >= NT ? "full" : void 0 !== TT && TT >= .05 ? "charging" : void 0 !== TT && TT <= -.05 && wT > 0 ? "draining" : "steady"
      }(gT, UT, null !== (xT = null === ST || void 0 === ST ? void 0 : ST.baf2BatIslandCap) && void 0 !== xT ? xT : 0), iT = null !== (YT = null === ST || void 0 === ST ? void 0 : ST.baf2BatMadePerS) && void 0 !== YT ? YT : 0, cT = null !== (GT = null === ST || void 0 === ST ? void 0 : ST.baf2BatUsedPerS) && void 0 !== GT ? GT : 0;
      let KT, jT = {},
        PT = "info";
      if (ST)
        if (XT) "charging" === eT ? (KT = `${Fm}batLine_charging`, jT = {
          time: xr(hT, (lT - UT) / Math.max(.05, null !== gT && void 0 !== gT ? gT : 0))
        }, PT = "ok") : "draining" === eT ? (KT = `${Fm}batLine_draining`, jT = {
          time: xr(hT, UT / Math.max(.05, -(null !== gT && void 0 !== gT ? gT : 0)))
        }, PT = "warn") : KT = "full" === eT ? `${Fm}batLine_full` : UT <= 0 && cT > 0 ? `${Fm}batLine_empty` : `${Fm}batLine_steady`;
        else {
          var qT;
          const TT = rm({
            left: ST.baf2BatNeed.reduce(((TT, wT) => {
              let [, NT] = wT;
              return TT + NT
            }), 0),
            bad: ST.baf2BatBad,
            rods: 1,
            canFill: !0 === ST.baf2BatCanFill,
            melted: !1
          });
          KT = TT.key, jT = {
            count: String(null !== (qT = TT.params.count) && void 0 !== qT ? qT : 0)
          }, PT = TT.tone
        }
      else KT = `${Fm}batLine_steady`;
      const zT = Math.max(iT, cT, 1);
      return (0, Gr.jsx)(yx.e, {
        close: VT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Gr.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Gr.jsx)(Ry.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Gr.jsxs)("div", {
                children: [(0, Gr.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: hT(`${Fm}batTitle`)
                }), ST && (0, Gr.jsxs)("p", {
                  className: Vy()("Baf2RxSubtitle", {
                    good: XT && "charging" === eT,
                    warn: XT && "draining" === eT
                  }),
                  children: [MT, "\xd7", uT, "\xd7", fT, " \xb7 ", hT(XT ? `${Fm}batState_${eT}` : `${Fm}rxSubPlanShort`)]
                })]
              })]
            }), (0, Gr.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [ST && !AT && (0, Gr.jsx)(ah, {
                kind: "battery",
                cap: XT ? kT : void 0,
                busy: null === WT || void 0 === WT ? void 0 : WT.busy.has("apart"),
                apart: () => {
                  oT.tap("apart", (() => {
                    DT("apart")
                  }))
                }
              }), (0, Gr.jsx)(rx.k, {
                onClick: VT
              })]
            })]
          }), WT && ST && (0, Gr.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Gr.jsxs)("div", {
              className: Vy()("Baf2RxFlow Baf2BatFlow", {
                Plan: !XT
              }),
              children: [(0, Gr.jsx)(Uh, {
                kind: "Power",
                label: hT(`${Fm}batMade`),
                number: XT ? `\u26a1 ${YG(iT)}/s` : "\u2014",
                note: hT(`${Fm}batMadeNote`),
                share: XT ? iT / zT : void 0,
                onExplain: () => {
                  RT(`${Fm}batWhy_made`)
                }
              }), (0, Gr.jsx)(lh, {
                kind: "Power",
                step: XT ? wm(iT, zT) : 0,
                planned: !XT
              }), (0, Gr.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  RT(`${Fm}batWhy_store`)
                },
                children: [(0, Gr.jsx)(bh, {
                  max: 100,
                  bands: [{
                    upTo: XT ? bT : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Gr.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Gr.jsx)("b", {
                    className: "Baf2BatStored",
                    children: XT ? hT(`${Fm}batStoredOf`, {
                      amount: YG(UT),
                      cap: YG(ST.baf2BatIslandCap)
                    }) : hT(`${Fm}batWillHold`, {
                      cap: kT
                    })
                  }), (0, Gr.jsx)("span", {
                    children: hT(`${Fm}batAdds`, {
                      cap: kT
                    })
                  }), XT && (0, Gr.jsx)("small", {
                    children: hT(`${Fm}batBreakNote`, {
                      cap: kT
                    })
                  })]
                })]
              }), (0, Gr.jsx)(lh, {
                kind: "Power",
                step: XT ? wm(cT, zT) : 0,
                planned: !XT
              }), (0, Gr.jsx)(Uh, {
                kind: "Power",
                label: hT(`${Fm}batUsed`),
                number: XT ? `\u26a1 ${YG(cT)}/s` : "\u2014",
                note: hT(`${Fm}batUsedNote`),
                share: XT ? cT / zT : void 0,
                onExplain: () => {
                  RT(`${Fm}batWhy_used`)
                }
              })]
            }), (0, Gr.jsx)(eh, {
              text: hT(KT, jT),
              tone: PT,
              explained: BT
            }), AT ? (0, Gr.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: hT(`${Fm}rxNotYours`)
            }) : !XT && (0, Gr.jsxs)(Gr.Fragment, {
              children: [(0, Gr.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Gr.jsx)(vh, {
                  kind: "battery",
                  dims: WT.dims,
                  cap: ST.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: TT => {
                    oT.resize(TT)
                  }
                }), (0, Gr.jsx)(Jh, {
                  on: WT.guide,
                  label: hT(`${Fm}rxGuide`),
                  toggle: () => {
                    oT.toggleGuide()
                  }
                }), ST.baf2BatCanFill && (0, Gr.jsx)(rx.m, {
                  disabled: !TG("battery", ST.baf2BatNeed) || WT.busy.has("fill"),
                  onClick: () => {
                    oT.tap("fill", (() => {
                      DT("fill")
                    }))
                  },
                  children: hT(`${Fm}rxFill`)
                })]
              }), (0, Gr.jsx)(Bm, {
                need: ST.baf2BatNeed,
                kind: "battery",
                explain: RT
              })]
            })]
          })]
        })
      })
    }
    const Sm = "buildAFactory2Game:",
      Am = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Dm(TT, wT) {
      return TT === EY ? null : wT ? "#4a4440" : TT < cY ? Am[TT - iY] : TT === cY ? "#3fd0f0" : TT === KY ? "#2c3e4c" : "#55585e"
    }

    function Mm(TT) {
      let {
        inner: wT,
        looks: NT,
        layer: dT,
        setLayer: yT,
        glow: rT,
        melted: xT,
        explain: YT
      } = TT;
      const {
        t: GT
      } = (0, By.G)(), [oT, VT, hT] = wT, mT = Math.max(0, Math.min(VT - 1, dT)), WT = [];
      for (let FT = 0; FT < hT; FT++)
        for (let TT = 0; TT < oT; TT++) {
          var BT;
          const wT = null !== (BT = NT[(mT * hT + FT) * oT + TT]) && void 0 !== BT ? BT : EY,
            dT = Dm(wT, xT),
            yT = wT >= iY && wT < cY;
          WT.push(null === dT ? (0, Gr.jsx)("circle", {
            cx: TT + .5,
            cy: FT + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${TT},${FT}`) : (0, Gr.jsx)("rect", {
            x: TT + .06,
            y: FT + .06,
            width: .88,
            height: .88,
            fill: dT,
            opacity: yT && !xT ? .5 + .5 * rT : 1,
            onClick: TT => {
              TT.stopPropagation();
              const NT = Ym(wT);
              YT(NT.key, NT.params)
            }
          }, `${TT},${FT}`))
        }
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Gr.jsx)("svg", {
          className: Vy()("Baf2RxMapGrid", {
            Melted: xT
          }),
          viewBox: `0 0 ${Math.max(1,oT)} ${Math.max(1,hT)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": GT(`${Sm}rxWhy_core`),
          onClick: () => {
            YT(`${Sm}rxWhy_core`, {})
          },
          children: WT
        }), VT > 1 && (0, Gr.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Gr.jsx)("button", {
            type: "button",
            "aria-label": GT(`${Sm}rxLayerDown`),
            disabled: mT <= 0,
            onClick: () => {
              yT(mT - 1)
            },
            children: "\u25bc"
          }), (0, Gr.jsxs)("span", {
            children: [(0, Gr.jsx)("span", {
              className: "HideNarrow",
              children: GT(`${Sm}rxLayer`, {
                n: String(mT + 1),
                of: String(VT)
              })
            }), (0, Gr.jsx)("span", {
              className: "ShowNarrow",
              children: GT(`${Sm}rxLayerShort`, {
                n: String(mT + 1),
                of: String(VT)
              })
            })]
          }), (0, Gr.jsx)("button", {
            type: "button",
            "aria-label": GT(`${Sm}rxLayerUp`),
            disabled: mT >= VT - 1,
            onClick: () => {
              yT(mT + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const um = "buildAFactory2Game:",
      fm = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: fY,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: CY,
        kind: "red"
      }],
      km = [50, fY, 100];

    function Xm(TT) {
      let {
        stats: wT,
        t: NT,
        explain: dT
      } = TT;
      const yT = qY(wT),
        rT = Math.max(1, wT.fuelHeat, wT.cooling, wT.size),
        xT = [
          ["fuel", `${um}rxBarRods`, wT.fuelHeat],
          ["cooling", `${um}rxBarCooling`, wT.cooling],
          ["size", `${um}rxBarSize`, wT.size]
        ];
      return (0, Gr.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          dT(`${um}rxWhy_bars`)
        },
        children: [(0, Gr.jsx)("span", {
          className: "Baf2RxMostLine",
          children: NT(`${um}rxMost`, {
            amount: YG(Math.min(wT.fuelHeat, wT.cooling, wT.size))
          })
        }), (0, Gr.jsx)("span", {
          className: "Baf2RxMostBars",
          children: xT.map((TT => {
            let [wT, dT, xT] = TT;
            return (0, Gr.jsxs)("span", {
              className: Vy()("Baf2RxMostBar", wT, {
                Low: wT === yT
              }),
              children: [(0, Gr.jsx)("small", {
                children: NT(dT)
              }), (0, Gr.jsx)("i", {
                children: (0, Gr.jsx)("b", {
                  style: {
                    width: 100 * xT / rT + "%"
                  }
                })
              })]
            }, wT)
          }))
        })]
      })
    }

    function Um(TT) {
      var wT;
      let {
        view: NT,
        heat: yT,
        settle: rT,
        settleLine: xT,
        settleBad: YT,
        explain: GT
      } = TT;
      const {
        t: oT
      } = (0, By.G)(), {
        status: VT
      } = NT, hT = VT.baf2RxAt.join(","), [mT, WT] = (0, dT.useState)((() => xm(NT.inner)));
      (0, dT.useEffect)((() => {
        WT(xm(NT.inner))
      }), [hT, NT.inner[1]]);
      const BT = null !== (wT = NT.plan) && void 0 !== wT ? wT : IY(VT),
        FT = NT.plan ? NT.plan.powerPerUnit : VT.baf2RxStats[8],
        RT = null === yT ? null : "alarm" === (ST = OY(VT)) ? "red" : "hot" === ST ? "hot" : "warm" === ST ? "warm" : "cold";
      var ST;
      const AT = !VT.baf2RxFormed && function(TT, wT) {
          return 0 !== (TT.baf2RxFlags & wT)
        }(VT, KT),
        DT = VT.baf2RxDamage,
        MT = VT.baf2RxDamageTrend;
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2RxCore", null !== RT && void 0 !== RT ? RT : "plan"),
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Gr.jsx)(Mm, {
            inner: NT.inner,
            looks: NT.looks,
            layer: mT,
            setLayer: WT,
            glow: VT.baf2RxFormed ? VT.baf2RxThrottle / 100 : 1,
            melted: AT,
            explain: GT
          }), (0, Gr.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              GT(`${um}rxWhy_heat`)
            },
            children: [null !== yT ? (0, Gr.jsxs)(Gr.Fragment, {
              children: [(0, Gr.jsx)("b", {
                children: oT(`${um}rxHeatPct`, {
                  pct: String(yT)
                })
              }), (0, Gr.jsx)("span", {
                className: Vy()("Baf2RxBand", RT),
                children: oT(`${um}rxBand_${RT}`)
              })]
            }) : (0, Gr.jsx)("b", {
              children: oT(`${um}rxHeat`)
            }), null !== xT && (0, Gr.jsx)("span", {
              className: Vy()("Baf2RxSettle", {
                Bad: YT
              }),
              children: xT
            }), DT >= 1 && (0, Gr.jsxs)("span", {
              className: Vy()("Baf2RxDamage", MT),
              children: [oT(`${um}rxDamageLine`, {
                pct: String(DT)
              }), " \xb7 ", oT(`${um}rxDamage_${MT}`), (0, Gr.jsx)("i", {
                children: (0, Gr.jsx)("b", {
                  style: {
                    width: `${Math.min(100,DT)}%`
                  }
                })
              })]
            })]
          }), (0, Gr.jsx)(bh, {
            max: CY,
            bands: fm,
            ticks: km,
            now: yT,
            settle: rT,
            settleTone: YT ? "bad" : null,
            onExplain: () => {
              GT(`${um}rxWhy_heat`)
            }
          })]
        }), (0, Gr.jsx)(Xm, {
          stats: BT,
          t: oT,
          explain: GT
        }), FT > 0 && (0, Gr.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            GT(`${um}rxWhy_perPellet`)
          },
          children: oT(`${um}rxPerPellet`, {
            amount: YG(FT)
          })
        })]
      })
    }

    function lm(TT, wT) {
      var NT;
      if (!TT.baf2RxStore) return {
        note: wT(`${um}rxUpTo`, {
          amount: YG(TT.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [dT, yT] = TT.baf2RxStore, rT = yT > 0 ? dT / yT : 0, xT = String(Math.floor(100 * rT)), YT = null !== (NT = TT.baf2RxStoreNetPerS) && void 0 !== NT ? NT : 0, GT = function(TT) {
        var wT, NT;
        const [dT, yT] = null !== (wT = TT.baf2RxStore) && void 0 !== wT ? wT : [0, 0], rT = null !== (NT = TT.baf2RxStoreNetPerS) && void 0 !== NT ? NT : 0;
        return yT > 0 && dT >= yT - 1 ? "running" === TT.baf2RxState ? `${Oh}rxStoreFull` : `${Oh}rxStoreFullOnly` : rT > .05 ? `${Oh}rxStoreLine` : rT < -.05 ? "running" === TT.baf2RxState ? `${Oh}rxStoreUsesMore` : `${Oh}rxStoreDraining` : `${Oh}rxStorePct`
      }(TT);
      return {
        note: wT(GT, GT === `${um}rxStoreLine` ? {
          pct: xT,
          time: xr(wT, (yT - dT) / YT)
        } : {
          pct: xT
        }),
        share: rT
      }
    }

    function bm(TT) {
      let {
        view: wT,
        explain: NT,
        preview: dT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), {
        status: rT
      } = wT, xT = bY(eY(...wT.dims)), YT = Tm(rT), GT = Math.min(Math.round(rT.baf2RxFuel), xT.fuel), oT = "running" === rT.baf2RxState, VT = oT ? wm(rT.baf2RxOut, rT.baf2RxMaxNow) : 0, hT = function(TT, wT, NT) {
        const dT = th(TT),
          yT = "cryo" === dT.Rm,
          rT = NT ? NT.coolantSecs : dT.pct >= 100 && TT.baf2RxOut >= 1 ? Hh(TT, TT.baf2RxThrottle).coolantSecs : null;
        let xT, YT = !1;
        if (dT.pct < 100) {
          const NT = 1 === dT.makersShort,
            rT = !yT && TT.baf2RxCryoOpen ? "OrCryo" : "";
          xT = dT.makersShort > 0 ? wT(yT ? `${um}rxCryoAddMixer${NT?"":"s"}` : `${um}rxWaterAddCondenser${NT?"":"s"}${rT}`, {
            count: String(dT.makersShort)
          }) : wT(`${um}rxWaterNeeds`, {
            rate: nh(dT.needPerS)
          })
        } else if (null !== rT) xT = wT(`${um}rxWaterRunsOut`, {
          time: xr(wT, rT)
        });
        else if (dT.waterBeside > 0) xT = wT(`${um}rxCryoPlusWater`, {
          rate: nh(dT.waterBeside)
        });
        else {
          const TT = function(TT) {
            return TT.inPerS <= 0 ? "rxWaterNoSupply" : TT.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(dT);
          YT = "rxWaterNoSupply" === TT, xT = wT(`${um}${TT}`, {
            amount: YG(dT.stored)
          })
        }
        return {
          kind: yT ? "Cryo" : "Water",
          label: wT(yT ? `${um}rxCryo` : `${um}rxWater`),
          number: `${nh(dT.usePerS)}/s`,
          preview: NT ? `${nh(NT.coolPerS)}/s` : null,
          note: xT,
          tone: "noWater" === TT.baf2RxState ? "danger" : YT ? "warn" : (GT = dT.pct, oT = rT, GT < 100 ? "danger" : null === oT ? null : oT < 300 ? "danger" : "warn"),
          share: dT.pct / 100,
          why: yT ? `${um}rxWhy_cryo` : `${um}rxWhy_water`,
          short: dT.pct < 100
        };
        var GT, oT
      }(rT, yT, dT), mT = wG(rT, xT.waste, YT), WT = lm(rT, yT), BT = Hh(rT, rT.baf2RxTarget), FT = oT && Math.abs(BT.settle - rT.baf2RxHeat) >= 3, RT = dT ? dT.pelletsPerMin / 60 : null;
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Gr.jsx)(Uh, {
            kind: "Fuel",
            label: yT(`${um}rxFuel`),
            number: String(GT),
            preview: null !== RT && RT > 0 && rT.baf2RxFuel > 0 ? xr(yT, rT.baf2RxFuel / RT) : null,
            note: rT.baf2RxFuel <= 0 ? yT(`${um}rxFuelEmpty`) : YT > 0 ? yT(`${um}rxFuelLeft`, {
              time: xr(yT, rT.baf2RxFuel / YT)
            }) : yT(1 === GT ? `${um}rxFuelPellet` : `${um}rxFuelPellets`),
            tone: "noFuel" === rT.baf2RxState ? "danger" : rT.baf2RxFuel < 2 ? "warn" : null,
            share: rT.baf2RxFuel / xT.fuel,
            onExplain: () => {
              NT(`${um}rxWhy_fuel`)
            }
          }), (0, Gr.jsx)(Uh, {
            kind: hT.kind,
            label: hT.label,
            number: hT.number,
            preview: hT.preview,
            note: hT.note,
            tone: hT.tone,
            share: hT.share,
            onExplain: () => {
              NT(hT.why)
            }
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Gr.jsx)(lh, {
            kind: "Fuel",
            step: VT,
            short: "noFuel" === rT.baf2RxState
          }), (0, Gr.jsx)(lh, {
            kind: hT.kind,
            step: VT,
            short: hT.short || "noWater" === rT.baf2RxState
          })]
        }), (0, Gr.jsx)(Um, {
          view: wT,
          heat: rT.baf2RxHeat,
          settle: Math.min(CY, BT.settle),
          settleLine: FT ? yT(`${um}rxHeatSettles`, {
            pct: String(Math.round(BT.settle)),
            time: xr(yT, BT.settleS)
          }) : null,
          settleBad: BT.settle > 100,
          explain: NT
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Gr.jsx)(lh, {
            kind: "Power",
            step: VT
          }), (0, Gr.jsx)(lh, {
            kind: "Waste",
            step: oT && rT.baf2RxFuel - rT.baf2RxPu > 0 ? VT : 0,
            short: mT.full
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Gr.jsx)(Uh, {
            kind: "Power",
            label: yT(`${um}rxPowerOut`),
            number: `\u26a1 ${YG(rT.baf2RxOut)}/s`,
            preview: dT ? YG(dT.out) : null,
            note: WT.note,
            share: WT.share,
            onExplain: () => {
              NT(`${um}rxWhy_power`)
            }
          }), (0, Gr.jsx)(Uh, {
            kind: "Waste",
            label: yT(`${um}rxWaste`),
            number: `${Math.floor(rT.baf2RxWaste)}/${xT.waste}`,
            note: mT.full ? yT(`${um}rxWasteFull`) : null !== mT.fullInS ? yT(`${um}rxWasteFullIn`, {
              time: xr(yT, mT.fullInS)
            }) : yT(`${um}rxWasteSpent`),
            tone: "wasteFull" === rT.baf2RxState ? "danger" : mT.full ? "warn" : null,
            share: rT.baf2RxWaste / xT.waste,
            onExplain: () => {
              NT(`${um}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function gm(TT) {
      let {
        view: wT,
        explain: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = wT.plan;
      if (!yT) return null;
      const rT = yT.fuelHeat <= 0 ? null : yT.cooling > 0 ? Math.min(CY, 100 * yT.fuelHeat / yT.cooling) : CY,
        xT = dT(`${um}rxPlanAtFull`);
      return (0, Gr.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Gr.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Gr.jsx)(Uh, {
            kind: "Fuel",
            label: dT(`${um}rxFuel`),
            number: dT(`${um}rxPlanPerMin`, {
              amount: GG(yT.pelletsPerMin)
            }),
            note: dT(`${um}rxPlanPellets`),
            onExplain: () => {
              NT(`${um}rxWhy_fuel`)
            }
          }), (0, Gr.jsx)(Uh, {
            kind: "Water",
            label: dT(`${um}rxWater`),
            number: `${nh(yT.waterPerS)}/s`,
            note: wT.status.baf2RxCryoOpen && yT.waterPerS > 0 ? dT(`${um}rxPlanOrCryo`, {
              rate: nh(nY(yT, rw.i) * rw.p)
            }) : xT,
            onExplain: () => {
              NT(`${um}rxWhy_water`)
            }
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Gr.jsx)(lh, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Gr.jsx)(lh, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Gr.jsx)(Um, {
          view: wT,
          heat: null,
          settle: rT,
          settleLine: null === rT ? null : dT(`${um}rxPlanHeat`, {
            pct: String(Math.round(rT))
          }),
          settleBad: null !== rT && rT > 100,
          explain: NT
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Gr.jsx)(lh, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Gr.jsx)(lh, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Gr.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Gr.jsx)(Uh, {
            kind: "Power",
            label: dT(`${um}rxPowerOut`),
            number: `\u26a1 ${YG(yT.max)}/s`,
            note: xT,
            onExplain: () => {
              NT(`${um}rxWhy_power`)
            }
          }), (0, Gr.jsx)(Uh, {
            kind: "Waste",
            label: dT(`${um}rxWaste`),
            number: dT(`${um}rxPlanPerMin`, {
              amount: GG(yT.pelletsPerMin)
            }),
            note: dT(`${um}rxWasteSpent`),
            onExplain: () => {
              NT(`${um}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const em = "buildAFactory2Game:";

    function Lm(TT, wT) {
      return 0 !== (TT.baf2RxFlags & wT)
    }

    function Em(TT) {
      var wT, NT;
      let {
        store: yT,
        close: rT
      } = TT;
      const {
        t: xT
      } = (0, By.G)(), YT = sh(yT), {
        explained: GT,
        hinting: oT,
        explain: VT,
        explainOnce: hT
      } = gh("baf2RxExplained"), mT = (0, dT.useCallback)(((TT, wT) => {
        VT(xT(TT, wT))
      }), [VT, xT]), WT = (0, dT.useCallback)(((TT, wT) => {
        hT(TT, xT(TT, wT))
      }), [hT, xT]), [BT, FT] = (0, dT.useState)(!1), [RT, ST] = (0, dT.useState)(!1), AT = null === YT || void 0 === YT ? void 0 : YT.status, DT = null === AT || void 0 === AT ? void 0 : AT.baf2RxAt.join(","), MT = !0 === (null === AT || void 0 === AT ? void 0 : AT.baf2RxFormed);
      (0, dT.useEffect)((() => {
        ST(!1), FT(!1)
      }), [DT, MT]), (0, dT.useEffect)((() => () => {
        yT.closed()
      }), [yT]);
      const uT = void 0 !== AT && Lm(AT, qT),
        fT = AT ? MT ? OY(AT) : null !== YT && void 0 !== YT && YT.plan ? function(TT, wT) {
          if (TT <= 0) return "off";
          if (wT <= 0) return "alarm";
          const NT = 100 * TT / wT;
          return NT < 50 ? "calm" : NT < zY ? "warm" : NT <= 100 ? "hot" : "alarm"
        }(YT.plan.fuelHeat, YT.plan.cooling) : "off" : "off",
        kT = AT ? ZY(AT) : null,
        XT = YT ? MT ? ym(YT.status) : function(TT) {
          var wT, NT;
          const {
            status: dT
          } = TT;
          return rm({
            left: dT.baf2RxNeed.reduce(((TT, wT) => {
              let [, NT] = wT;
              return TT + NT
            }), 0),
            bad: dT.baf2RxBad,
            rods: null !== (wT = null === (NT = TT.plan) || void 0 === NT ? void 0 : NT.rods) && void 0 !== wT ? wT : 0,
            canFill: Lm(dT, jT),
            melted: Lm(dT, KT),
            idle: TT.looks.reduce(((TT, wT) => TT + (wT === KY ? 1 : 0)), 0)
          })
        }(YT) : null,
        UT = oT && null !== XT && ("ok" === XT.tone || "info" === XT.tone),
        lT = AT ? function(TT) {
          const wT = 0 !== (TT.baf2RxFlags & iT),
            NT = TT.baf2RxHeat < XY;
          return 0 !== (TT.baf2RxFlags & KT) || NT && (wT || !TT.baf2RxFormed) ? null : TT.baf2RxFormed && !wT ? {
            key: `${JY}rxApartScram`,
            params: {}
          } : {
            key: `${JY}rxApartCooling`,
            params: {
              pct: String(XY)
            }
          }
        }(AT) : null,
        [bT, gT, eT] = null !== (wT = null === YT || void 0 === YT ? void 0 : YT.dims) && void 0 !== wT ? wT : [0, 0, 0],
        LT = `${bT}\xd7${gT}\xd7${eT}`;
      return (0, Gr.jsx)(yx.e, {
        close: rT,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Gr.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Gr.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Gr.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Gr.jsx)(ph, {
                mood: fT
              }), (0, Gr.jsxs)("div", {
                children: [(0, Gr.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: xT(`${em}rxTitle`)
                }), YT && (0, Gr.jsxs)("p", {
                  className: Vy()("Baf2RxSubtitle", MT && (null === kT || void 0 === kT ? void 0 : kT.tone)),
                  children: [MT && !uT ? (0, Gr.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": xT(`${em}rxChangeSize`),
                    onClick: () => {
                      if (!AT) return;
                      const TT = Lm(AT, iT);
                      var wT;
                      (wT = {
                        scram: TT,
                        heat: AT.baf2RxHeat
                      }).scram && wT.heat < XY ? FT(!0) : mT(TT ? `${em}rxResizeCooling` : `${em}rxResizeHot`, {
                        pct: String(XY)
                      })
                    },
                    children: [LT, " \u270e"]
                  }) : LT, " \xb7 ", xT(MT ? null !== (NT = null === kT || void 0 === kT ? void 0 : kT.label) && void 0 !== NT ? NT : `${em}rxState_running` : `${em}rxSubPlanShort`)]
                })]
              })]
            }), (0, Gr.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [YT && !uT && (0, Gr.jsx)(ah, {
                kind: "reactor",
                busy: YT.busy.has("apart"),
                whyNot: lT ? () => {
                  mT(lT.key, lT.params)
                } : null,
                apart: () => {
                  yT.tap("apart", (() => {
                    yT.send("apart")
                  }))
                }
              }), (0, Gr.jsx)(rx.k, {
                onClick: rT
              })]
            })]
          }), YT && XT && (0, Gr.jsxs)("div", {
            className: "Baf2RxBody",
            children: [MT ? (0, Gr.jsx)(bm, {
              view: YT,
              explain: mT,
              preview: Qh(YT.status)
            }) : (0, Gr.jsx)(gm, {
              view: YT,
              explain: mT
            }), (0, Gr.jsx)(eh, {
              text: UT ? `${Nm(xT,XT)} ${xT(`${em}rxTapHint`)}` : Nm(xT, XT),
              tone: XT.tone,
              explained: GT
            }), uT ? (0, Gr.jsxs)(Gr.Fragment, {
              children: [(0, Gr.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: xT(`${em}rxNotYours`)
              }), (0, Gr.jsx)(jh, {
                status: YT.status,
                store: yT,
                readOnly: !0
              })]
            }) : MT && !RT ? (0, Gr.jsxs)(Gr.Fragment, {
              children: [(0, Gr.jsx)(mm, {
                view: YT,
                store: yT,
                explain: mT,
                explainOnce: WT
              }), void 0 !== YT.status.baf2RxLayout && ih(YT.status) && (0, Gr.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Gr.jsx)(jh, {
                  status: YT.status,
                  store: yT,
                  readOnly: !1,
                  bare: !0
                }), (0, Gr.jsx)(Kh, {
                  status: YT.status,
                  store: yT,
                  busy: YT.busy.has("fill")
                })]
              })]
            }) : (0, Gr.jsxs)(Gr.Fragment, {
              children: [(0, Gr.jsx)(Wm, {
                view: YT,
                store: yT,
                keepSize: MT ? () => {
                  ST(!1)
                } : void 0
              }), QY(YT.dims, YT.status.baf2RxDims) && (0, Gr.jsx)(Bm, {
                need: YT.status.baf2RxNeed,
                explain: mT
              }), (0, Gr.jsx)(jh, {
                status: YT.status,
                store: yT,
                readOnly: !1
              })]
            }), BT && (0, Gr.jsx)(zh, {
              id: "baf2ResizeTitle",
              title: `${em}rxResizeConfirmTitle`,
              body: `${em}rxResizeConfirmBody`,
              yes: `${em}rxChangeSize`,
              cancel: () => {
                FT(!1)
              },
              confirm: () => {
                FT(!1), ST(!0)
              }
            })]
          })]
        })
      })
    }
    class im {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(TT) {
        this.view = TT;
        for (const wT of this.listeners) wT()
      }
      get() {
        return this.view
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function cm(TT) {
      let {
        requests: wT,
        store: NT,
        power: yT,
        water: rT,
        reactor: xT,
        battery: YT,
        collider: GT,
        terminal: oT,
        quests: VT,
        tutorial: hT,
        close: mT,
        leave: WT,
        askIslands: BT,
        showCore: FT,
        openSocial: RT
      } = TT;
      const {
        userContext: ST
      } = (0, hY.b)(), AT = VY.featureFlags.useSocialFeatures && ST.isLoggedIn(), [DT, MT] = (0, dT.useState)((() => NT.get()));
      (0, dT.useEffect)((() => NT.subscribe((() => {
        MT(NT.get())
      }))), [NT]);
      const uT = "islands" === (null === DT || void 0 === DT ? void 0 : DT.kind) ? DT.backToCore : void 0;
      return (0, Gr.jsxs)(Ox, {
        requests: wT,
        children: ["core" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(JV, {
          view: DT.core,
          close: mT,
          askIslands: BT
        }), "dropMap" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(IV, {
          message: DT.dropMap,
          quests: VT,
          close: mT,
          leave: WT
        }), "islands" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Wh, {
          message: DT.islands,
          arrivedAtMs: DT.arrivedAtMs,
          close: uT ? () => {
            FT(uT)
          } : mT,
          leave: WT,
          openSocial: AT ? RT : null
        }), "quests" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(VV, {
          store: VT,
          tutorial: hT,
          close: mT
        }), "transfer" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Eo, {
          message: DT.transfer,
          arrivedAtMs: DT.arrivedAtMs,
          close: mT,
          leave: WT
        }), "power" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Wx, {
          store: yT,
          close: mT
        }), "water" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Jx, {
          store: rT,
          close: mT
        }), "reactor" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Em, {
          store: xT,
          close: mT
        }), "battery" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Rm, {
          store: YT,
          close: mT
        }), "collider" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(JG, {
          store: GT,
          close: mT
        }), "terminal" === (null === DT || void 0 === DT ? void 0 : DT.kind) && (0, Gr.jsx)(Xh, {
          store: oT,
          close: mT,
          send: TT => {
            wT.send(xw, TT)
          }
        })]
      })
    }
    var Km = NT(64257);

    function jm(TT, wT) {
      return TT.distSq - wT.distSq
    }
    class Pm {
      constructor() {
        this.list = [], this.pool = []
      }
      add(TT, wT, NT, dT) {
        let yT = this.pool[this.list.length];
        yT || (yT = {
          x: 0,
          y: 0,
          distSq: 0,
          element: wT,
          liftRem: NT,
          dot: dT
        }, this.pool.push(yT)), yT.x = TT.x, yT.y = TT.y, yT.distSq = TT.distSq, yT.element = wT, yT.liftRem = NT, yT.dot = dT, this.list.push(yT)
      }
    }
    class qm {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = TT, this.sizes = new WeakMap, this.observer = new ResizeObserver((TT => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const wT of TT) {
            const TT = wT.borderBoxSize[0];
            "dot" !== wT.target.dataset.crowded && 0 !== TT.inlineSize && 0 !== TT.blockSize && this.sizes.set(wT.target, {
              width: TT.inlineSize,
              height: TT.blockSize
            })
          }
        })), this.remPx = 16, this.gh = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.lD = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.lD)
      }
      observe(TT) {
        this.observer.observe(TT)
      }
      unobserve(TT) {
        this.observer.unobserve(TT)
      }
      run(TT) {
        const wT = TT.list;
        wT.sort(jm);
        const NT = this.pxPerVw,
          dT = this.pxPerVh;
        this.gh.length = 0, this.hud && this.gh.push(...this.hud.boxes(performance.now()));
        for (const rT of wT) {
          var yT;
          const TT = this.sizes.get(rT.element);
          let wT = "no";
          if (TT && TT.width > 0) {
            const yT = rT.x * NT,
              xT = rT.y * dT - rT.liftRem * this.remPx;
            this.fit(yT, xT, TT.width, TT.height) || (wT = rT.dot && this.fit(yT, xT, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (yT = rT.element.dataset.crowded) && void 0 !== yT ? yT : "no") !== wT && ("no" === wT ? delete rT.element.dataset.crowded : rT.element.dataset.crowded = wT), "hidden" !== wT && (0, Km.d)(rT.element, rT.x, rT.y)
        }
        wT.length = 0
      }
      fit(TT, wT, NT, dT) {
        const yT = TT - NT / 2,
          rT = TT + NT / 2,
          xT = wT - dT,
          YT = this.gh;
        for (let GT = 0; GT < YT.length; GT += 4)
          if (yT < YT[GT + 1] - 2 && rT > YT[GT] + 2 && xT < YT[GT + 3] - 2 && wT > YT[GT + 2] + 2) return !1;
        return YT.push(yT, rT, xT, wT), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.lD)
      }
    }
    const zm = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class sm {
      constructor() {
        this.cards = zm.map((TT => document.getElementsByClassName(TT))), this.watched = zm.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(TT) {
        TT - this.refreshedAt > 1e3 && (this.refreshedAt = TT, this.stale = !0);
        for (let NT = 0; NT < this.cards.length; NT++) {
          var wT;
          const TT = null !== (wT = this.cards[NT][0]) && void 0 !== wT ? wT : null;
          TT !== this.watched[NT] && this.watch(NT, TT)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let TT = 0; TT < this.watched.length; TT++) this.watch(TT, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const TT = this.list;
        TT.length = 0;
        for (const wT of this.watched) {
          if (!wT || wT.closest(".NoRoom")) continue;
          const NT = wT.getBoundingClientRect();
          let dT = NT.top,
            yT = NT.bottom;
          if (wT === this.watched[0] && this.hud) {
            const TT = this.hud.getBoundingClientRect();
            dT = Math.max(dT, TT.top), yT = Math.min(yT, TT.bottom)
          }
          NT.width > 0 && yT > dT && TT.push(NT.left, NT.right, dT, yT)
        }
      }
      watch(TT, wT) {
        const NT = this.watched[TT];
        var dT, yT;
        (NT && this.sizes.unobserve(NT), this.watched[TT] = wT, this.stale = !0, wT && this.sizes.observe(wT), 0 === TT) && (null === (dT = this.hud) || void 0 === dT || dT.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (yT = null === wT || void 0 === wT ? void 0 : wT.closest(".Baf2QuestHud")) && void 0 !== yT ? yT : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var am = NT(64260);
    class pm {
      constructor(TT) {
        this.onElement = TT, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(TT) {
        const wT = [];
        for (let NT = 0; NT + 4 < TT.length; NT += 5) {
          const dT = [TT[NT], TT[NT + 1], TT[NT + 2]];
          wT.push({
            key: dT.join(","),
            pos: dT,
            status: Cd[TT[NT + 3]],
            kind: Sw[TT[NT + 4]]
          })
        }
        this.markers = wT, this.keys = new Set(wT.map((TT => {
          let {
            key: wT
          } = TT;
          return wT
        }))), this.notify()
      }
      covers(TT) {
        return this.keys.has(TT)
      }
      get() {
        return this.markers
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      bind(TT) {
        let wT = this.refs.get(TT);
        return wT || (wT = wT => {
          const NT = this.elements.get(TT);
          var dT, yT;
          NT && (null === (dT = this.onElement) || void 0 === dT || dT.call(this, NT, !1));
          wT ? (this.elements.set(TT, wT), null === (yT = this.onElement) || void 0 === yT || yT.call(this, wT, !0)) : (this.elements.delete(TT), this.refs.delete(TT))
        }, this.refs.set(TT, wT)), wT
      }
      onAfterRender(TT, wT, NT) {
        for (const dT of this.markers) {
          const yT = this.elements.get(dT.key);
          if (!yT) continue;
          const rT = (0, am.c)(yT, TT, wT, dT.pos, 1.05, 24);
          rT && NT.add(rT, yT, .45, !0)
        }
      }
      notify() {
        for (const TT of this.listeners) TT()
      }
    }
    const nm = {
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
    const Jm = (0, dT.memo)((function(TT) {
        let {
          status: wT,
          kind: NT,
          bindRef: dT
        } = TT;
        const {
          t: yT
        } = (0, By.G)(), rT = function(TT, wT) {
          var NT;
          if ("noFuel" === TT) {
            var dT, yT;
            const TT = null === (dT = kw[wT]) || void 0 === dT || null === (yT = dT.fuels) || void 0 === yT ? void 0 : yT.find((TT => Cw.includes(TT)));
            return null !== TT && void 0 !== TT ? TT : nm.noFuel
          }
          return void 0 !== (null === (NT = kw[wT]) || void 0 === NT ? void 0 : NT.cryoMade) ? "noOutlet" === TT ? "Fluid Pipe" : "noInput" === TT ? "Biomass" : nm[TT] : nm[TT]
        }(wT, NT);
        return (0, Gr.jsxs)("div", {
          className: Vy()("Baf2StallMarker", wT),
          ref: dT,
          hidden: !0,
          children: [rT && (0, Gr.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Gr.jsx)(Ry.b, {
              itemName: rT,
              amount: 0
            })
          }), (0, Gr.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === wT ? "?" : "!"
          }), (0, Gr.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: yT(`buildAFactory2Game:stallTag_${wT}`)
          })]
        })
      })),
      Om = (0, dT.memo)((function(TT) {
        let {
          controller: wT
        } = TT;
        const [NT, yT] = (0, dT.useState)((() => wT.get()));
        return (0, dT.useEffect)((() => (yT(wT.get()), wT.subscribe((() => {
          yT(wT.get())
        })))), [wT]), (0, Gr.jsx)("div", {
          className: "Baf2StallMarkers",
          children: NT.map((TT => (0, Gr.jsx)(Jm, {
            status: TT.status,
            kind: TT.kind,
            bindRef: wT.bind(TT.key)
          }, TT.key)))
        })
      })),
      Cm = xN.n + 150;
    class Zm {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(TT, wT) {
        const NT = wT - TT;
        null === this.offset || NT < this.offset ? this.offset = NT : this.offset = Math.min(NT, this.offset + .02 * (wT - this.sampledAt)), this.sampledAt = wT
      }
      toLocal(TT) {
        var wT;
        return TT + (null !== (wT = this.offset) && void 0 !== wT ? wT : 0) + Cm
      }
    }
    var Im = NT(64268);
    const tm = 15 * Math.PI / 180,
      Qm = Math.SQRT2,
      Hm = [4, 2];

    function TW(TT, wT) {
      const NT = [1 / 0, 1 / 0, 1 / 0],
        dT = [-1 / 0, -1 / 0, -1 / 0];
      for (const GT of TT)
        for (let TT = 0; TT < 3; TT++) NT[TT] = Math.min(NT[TT], GT[TT]), dT[TT] = Math.max(dT[TT], GT[TT]);
      const yT = (NT[0] + dT[0]) / 2,
        rT = (NT[1] + dT[1]) / 2,
        xT = (NT[2] + dT[2]) / 2;
      let YT = 0;
      for (const GT of TT) YT = Math.max(YT, Math.hypot(GT[0] - yT, GT[1] - rT, GT[2] - xT));
      return {
        x: yT,
        y: rT,
        z: xT,
        r: YT + wT
      }
    }

    function wW(TT, wT, NT) {
      const dT = wT.x - TT.x,
        yT = wT.y - TT.y,
        rT = wT.z - TT.z,
        xT = Math.sqrt(dT * dT + yT * yT + rT * rT);
      if (xT <= wT.r + 8) return 1;
      const YT = wT.r / xT,
        GT = Math.sqrt(1 - YT * YT),
        oT = GT < -TT.cosHalf,
        VT = (dT * TT.dx + yT * TT.dy + rT * TT.dz) / xT;
      if (!oT && VT < TT.cosHalf * GT - TT.sinHalf * YT) return 0;
      const hT = NT * Qm * TT.frameMs * TT.pxPerBlock / (xT - wT.r);
      for (let mT = 0; mT < Hm.length; mT++)
        if (hT * Hm[mT] <= 1) return Hm[mT];
      return 1
    }

    function NW(TT, wT) {
      return {
        name: TT,
        at: wT,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const dW = [0, 0, 0];

    function yW(TT, wT, NT) {
      let [, dT, yT, rT, xT, YT] = wT;
      const GT = xN.i * (null !== xT && void 0 !== xT ? xT : 1),
        oT = [];
      for (let WT = 0; WT < dT.length; WT += 3) oT.push([dT[WT] + .5, dT[WT + 1] + .65, dT[WT + 2] + .5]);
      const VT = [];
      for (let WT = 0; WT < oT.length - 1; WT++) {
        const [TT, wT] = [oT[WT], oT[WT + 1]];
        VT.push([(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2])
      }
      const hT = oT.slice(1, -1),
        mT = new Uint8Array(hT.length);
      for (const WT of null !== YT && void 0 !== YT ? YT : []) mT[WT >> 1] |= 1 & WT ? 2 : 1;
      return {
        island: TT,
        length: hT.length,
        loop: rT,
        cellsPerMs: GT,
        edges: VT,
        gW: hT,
        bounds: TW([...VT, ...hT], .3),
        changed: !0,
        culled: !1,
        hide: mT,
        items: yT.map((TT => {
          let [wT, dT] = TT;
          return NW(wT, (0, xN.G)(wT, dT, NT, GT).at)
        }))
      }
    }

    function rW(TT, wT) {
      const {
        items: NT
      } = TT;
      if (0 === NT.length) return;
      const dT = TT.length / TT.cellsPerMs,
        yT = Math.floor((wT - NT[0].at) / dT) - 1;
      if (yT > 0)
        for (const rT of NT) rT.at += yT * dT
    }

    function xW(TT, wT) {
      const NT = Math.min(Math.floor(wT), TT.length - 1),
        dT = TT.hide[NT];
      return 0 !== dT && 0 !== (dT & (wT - NT < .5 ? 1 : 2))
    }

    function YW(TT, wT) {
      const NT = Math.min(Math.floor(wT), TT.length - 1),
        dT = wT - NT,
        yT = dT < .5,
        rT = yT ? TT.edges[NT] : TT.gW[NT],
        xT = yT ? TT.gW[NT] : TT.edges[NT + 1],
        YT = yT ? 2 * dT : 2 * dT - 1;
      dW[0] = rT[0] + (xT[0] - rT[0]) * YT, dW[1] = rT[1] + (xT[1] - rT[1]) * YT, dW[2] = rT[2] + (xT[2] - rT[2]) * YT
    }
    const GW = Math.PI / 4;
    class oW {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new Zm, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.lD = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(TT) {
        const wT = performance.now();
        this.clock.sample(TT.baf2BeltLinesAt, wT), this.queue(TT.baf2BeltLinesAt, TT, 0, null, null, 0), this.applyDue(wT)
      }
      onMoves(TT) {
        const wT = performance.now(),
          NT = TT.baf2BeltMovesAt;
        this.clock.sample(NT, wT);
        for (const [dT, yT, rT, xT] of TT.baf2BeltMoveList) null === yT ? this.queue(NT - rT, null, dT, null, null, null !== xT && void 0 !== xT ? xT : 0) : this.queue(NT - rT, null, dT, yT, null !== xT && void 0 !== xT ? xT : null, 0);
        this.applyDue(wT)
      }
      start(TT) {
        this.pool = new Im.d(TT, {
          scale: .3,
          yaw: GW
        }, 64), this.lD(), window.addEventListener("resize", this.lD)
      }
      onAfterRender(TT) {
        const {
          pool: wT
        } = this;
        if (!wT) return;
        const NT = performance.now(),
          dT = NT - this.lastRenderAt;
        this.lastRenderAt = NT, dT < 100 && (this.frameMs += .1 * (dT - this.frameMs));
        const yT = NT + this.frameMs;
        this.applyDue(yT);
        const rT = TT.cameraPosition,
          xT = wT.follow(rT);
        this.setView(TT, rT);
        const YT = this.frame++;
        for (let GT = 0; GT < this.shown.length; GT++) {
          const TT = this.shown[GT],
            NT = wW(this.view, TT.bounds, TT.cellsPerMs),
            dT = TT.culled && 0 !== NT;
          if (TT.culled = 0 === NT, !xT && !TT.changed && !dT && (0 === NT || (YT + GT) % NT !== 0)) continue;
          TT.changed = !1, TT.loop && (rW(TT, yT), (0, xN.A)(TT.items, TT.length, yT, TT.cellsPerMs));
          let rT = TT.length;
          for (let YT = 0; YT < TT.items.length; YT++) {
            const NT = TT.items[YT],
              dT = (0, xN.H)(NT.at, rT, yT, TT.cellsPerMs);
            if (rT = dT - xN.q, xW(TT, dT)) {
              null === NT.kind || NT.hidden || (NT.kind.hide(NT.slot), NT.hidden = !0);
              continue
            }
            let GT = NT.kind;
            if (null === GT) {
              if (GT = wT.kindOf(NT.name), null === GT) continue;
              NT.kind = GT, NT.slot = GT.take(), NT.hidden = !0, NT.drawn = NaN
            } else if (dT === NT.drawn && !NT.hidden && !xT) continue;
            YW(TT, dT), GT.write(NT.slot, dW[0], dW[1], dW[2]), NT.hidden = !1, NT.drawn = dT
          }
        }
        wT.commit()
      }
      dispose() {
        var TT;
        window.removeEventListener("resize", this.lD), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (TT = this.pool) || void 0 === TT || TT.dispose(), this.pool = null
      }
      setView(TT, wT) {
        const {
          cameraDir: NT,
          lastDir: dT
        } = this, yT = TT.cameraDirection;
        for (let VT = 0; VT < 3; VT++) dT[VT] = NT[VT], NT[VT] = yT[VT];
        const rT = NT[0] * dT[0] + NT[1] * dT[1] + NT[2] * dT[2],
          xT = Number.isNaN(rT) ? 0 : Math.acos(Math.min(1, Math.max(-1, rT))),
          {
            width: YT,
            height: GT
          } = this,
          oT = TT.tanHalfFovX;
        ! function(TT, wT, NT, dT, yT, rT, xT) {
          let YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          TT.x = wT[0], TT.y = wT[1], TT.z = wT[2], TT.dx = NT[0], TT.dy = NT[1], TT.dz = NT[2];
          const GT = Math.min(Math.PI, Math.atan(Math.sqrt(dT * dT + yT * yT)) + tm + YT);
          TT.cosHalf = Math.cos(GT), TT.sinHalf = Math.sin(GT), TT.pxPerBlock = rT / (2 * yT), TT.frameMs = xT
        }(this.view, wT, NT, oT, oT * GT / YT, GT * window.devicePixelRatio, this.frameMs, xT)
      }
      queue(TT, wT, NT, dT, yT, rT) {
        const xT = Math.max(this.clock.toLocal(TT), this.lastPendingAt);
        this.lastPendingAt = xT, this.pending.push({
          at: xT,
          lines: wT,
          line: NT,
          name: dT,
          pos: yT,
          idx: rT
        })
      }
      applyDue(TT) {
        const {
          pending: wT
        } = this;
        for (; this.pendingHead < wT.length && wT[this.pendingHead].at <= TT;) {
          const TT = wT[this.pendingHead++];
          if (TT.lines) this.applyLines(TT.lines, TT.at), TT.lines = null;
          else {
            const wT = this.lines.get(TT.line);
            wT && this.applyMove(wT, TT, TT.at)
          }
        }
        this.pendingHead === wT.length ? (wT.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > wT.length && (wT.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(TT, wT) {
        this.clearIsland(TT.baf2BeltIsland);
        for (const NT of TT.baf2BeltLineList) this.lines.set(NT[0], yW(TT.baf2BeltIsland, NT, wT));
        this.shown = [...this.lines.values()]
      }
      applyMove(TT, wT, NT) {
        let {
          name: dT,
          pos: yT,
          idx: rT
        } = wT;
        TT.changed = !0, TT.loop && (rW(TT, NT), (0, xN.A)(TT.items, TT.length, NT, TT.cellsPerMs)), null !== dT && null !== yT ? (0, xN.D)(TT.items, TT.length, NW(dT, NT), yT, NT, TT.cellsPerMs) : null !== dT ? TT.items.push(NW(dT, NT)) : TT.items.length > rT && this.release((0, xN.K)(TT.items, TT.length, NT, TT.cellsPerMs, rT))
      }
      clearIsland(TT) {
        for (const [wT, NT] of this.lines)
          if (NT.island === TT) {
            for (const TT of NT.items) this.release(TT);
            this.lines.delete(wT)
          }
      }
      release(TT) {
        null !== TT.kind && (TT.kind.release(TT.slot), TT.kind = null, TT.slot = -1, TT.hidden = !0, TT.drawn = NaN)
      }
    }
    var VW = NT(40474),
      hW = NT(64272);

    function mW(TT) {
      let {
        depth: wT,
        store: NT,
        t: yT
      } = TT;
      const rT = function(TT) {
        const [wT, NT] = (0, dT.useState)(TT.lastPlayerY());
        return (0, io.i)(Xy, NT), (0, dT.useEffect)((() => {
          NT(TT.lastPlayerY())
        }), [TT]), wT
      }(NT);
      if (null === rT) return null;
      const [xT, YT] = wT, GT = rT > xT ? xT : null !== YT && rT < YT ? YT : null, oT = {
        y: rr(rT),
        target: null === GT ? "" : rr(GT)
      };
      return (0, Gr.jsx)("span", {
        className: Vy()("Baf2QuestDepth", {
          Reached: null === GT
        }),
        children: yT(`${Po}${null===GT?"questDepthReached":"questDepth"}`, oT)
      })
    }

    function WW(TT) {
      let {
        also: wT,
        view: NT,
        t: dT
      } = TT;
      return (0, Gr.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Gr.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Gr.jsx)("strong", {
            children: dT(`${Po}questAlsoDownHere`)
          }), (0, Gr.jsx)("span", {
            className: "Baf2QuestChips",
            children: wT.map((TT => {
              let [wT, yT, rT, xT] = TT;
              return (0, Gr.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": dT(`${Po}questAlsoItem`, {
                  item: zo(dT, NT.itemNames[wT], wT),
                  have: String(yT),
                  need: String(rT)
                }),
                children: [(0, Gr.jsx)(po, {
                  item: wT
                }), (0, Gr.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${yT}/${rT}`
                }), null !== xT && (0, Gr.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: dT(`${Po}questAlsoDepth`, {
                    y: rr(xT)
                  })
                })]
              }, wT)
            }))
          })]
        })]
      })
    }
    var BW = NT(5936);

    function FW(TT) {
      let {
        expanded: wT,
        inventoryOpen: NT,
        children: yT
      } = TT;
      const rT = (0, dT.useRef)(null);
      return (0, dT.useEffect)((() => {
        const TT = rT.current,
          dT = null === TT || void 0 === TT ? void 0 : TT.closest(".RightElements"),
          yT = null === TT || void 0 === TT ? void 0 : TT.firstElementChild;
        if (!TT || !dT || !yT) return;
        return (0, hW.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [dT, yT], (() => {
          const rT = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === rT.length) return;
          const xT = Math.max(...rT.map((TT => TT.getBoundingClientRect().bottom))),
            YT = dT.getBoundingClientRect(),
            GT = NT ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (GT) {
            const wT = parseFloat(getComputedStyle(yT).marginLeft) + parseFloat(getComputedStyle(yT).marginRight),
              NT = YT.right - GT.getBoundingClientRect().right - 8 - wT;
            TT.style.setProperty("--baf2-quest-room", `${NT}px`), TT.classList.toggle("NoRoom", NT < 150)
          } else TT.style.removeProperty("--baf2-quest-room"), TT.classList.remove("NoRoom");
          const oT = xT - YT.top + 8,
            VT = function(TT, wT, NT) {
              const dT = wT.getBoundingClientRect(),
                yT = TT.getBoundingClientRect(),
                rT = (0, BW.o)(yT.left, yT.right, dT.top + NT);
              if (null !== rT && rT < dT.bottom) return rT - dT.top;
              return dT.height - (parseFloat(getComputedStyle(wT).paddingBottom) || 0)
            }(TT, dT, oT) - 8,
            hT = window.innerHeight / 2 - YT.top,
            mT = function(TT) {
              const wT = TT.firstElementChild,
                NT = wT ? wT.scrollHeight - wT.clientHeight : 0;
              return TT.getBoundingClientRect().height + Math.max(0, NT)
            }(yT),
            {
              top: WT,
              maxHeight: BT
            } = function(TT, wT, NT, dT, yT) {
              const rT = Math.min(NT, Math.max(0, wT - TT)),
                xT = yT ? TT : Math.max(TT, Math.min(dT - rT / 2, wT - rT));
              return {
                top: xT,
                maxHeight: Math.max(0, wT - xT)
              }
            }(oT, VT, mT, hT, (0, Yr.b)());
          let FT = BT;
          !wT && mT > BT && (FT = mT <= BT + 8 ? mT : function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            if (wT.every((wT => wT.bottom <= TT))) return TT;
            let dT = 0;
            for (const {
                bottom: yT
              }
              of wT) yT > TT + NT || yT <= dT || wT.some((TT => TT.top < yT - .5 && TT.bottom > yT + .5)) || (dT = yT);
            return dT > 0 ? dT : TT
          }(BT, function(TT) {
            const wT = TT.getBoundingClientRect().top,
              NT = [],
              dT = document.createTreeWalker(TT, NodeFilter.SHOW_TEXT),
              yT = document.createRange(),
              rT = TT => {
                TT.height > 0 && NT.push({
                  top: TT.top - wT,
                  bottom: TT.bottom - wT
                })
              };
            for (let GT = dT.nextNode(); GT; GT = dT.nextNode()) {
              var xT, YT;
              if (null !== (xT = GT.textContent) && void 0 !== xT && xT.trim() && (null === (YT = GT.parentElement) || void 0 === YT || !YT.closest(".Baf2QuestStepMark"))) {
                yT.selectNodeContents(GT);
                for (const TT of yT.getClientRects()) rT(TT)
              }
            }
            for (const GT of TT.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) rT(GT.getBoundingClientRect());
            return NT
          }(yT), 8)), TT.style.top = `${WT}px`, TT.style.maxHeight = `${FT}px`
        }))
      }), [NT, wT]), (0, Gr.jsx)("div", {
        ref: rT,
        className: Vy()("Baf2QuestHud", {
          Expanded: wT
        }),
        children: yT
      })
    }

    function RW(TT) {
      let {
        amount: wT,
        t: NT
      } = TT;
      return (0, Gr.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Gr.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Gr.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: NT(`${Po}questStepsDone`, {
            amount: String(wT)
          })
        })]
      })
    }

    function SW(TT) {
      let {
        pulse: wT
      } = TT;
      return 0 === wT ? null : (0, Gr.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, wT)
    }

    function AW(TT) {
      var wT;
      let {
        store: NT
      } = TT;
      const yT = (0, io.j)(ky, NT.get()),
        [rT, xT] = (0, dT.useState)(!1),
        {
          t: YT
        } = (0, By.G)(),
        GT = (0, Yr.e)(),
        {
          openInGameMenuName: oT,
          openEverythingMenuName: VT
        } = (0, Yy.i)(["openInGameMenuName", "openEverythingMenuName"]),
        hT = "inventory" === oT && null === VT,
        mT = null !== oT && !hT || null !== VT;
      if (! function(TT) {
          return null !== TT.name || null !== TT.side
        }(yT) || mT || "off" === yT.tutorial) return null;
      const WT = Ly(yT.rows),
        BT = WT.filter((TT => TT.done)).length,
        FT = function(TT, wT) {
          const NT = cy(TT);
          let dT = 0;
          return TT.filter(((TT, yT) => !!TT.justFinished || !(TT.done || yT < NT || dT > wT) && (dT++, !0)))
        }(yT.rows, GT ? 0 : 2),
        RT = GT ? FT : function(TT, wT) {
          const NT = wT.filter((TT => !TT.justFinished));
          if (NT.length < 2) return [...wT];
          const dT = TT.indexOf(NT[0]),
            yT = TT.indexOf(NT[NT.length - 1]),
            rT = new Set(Ly(TT));
          return TT.filter(((TT, NT) => wT.includes(TT) || TT.done && rT.has(TT) && NT > dT && NT < yT))
        }(yT.rows, FT),
        ST = rT ? yT.rows : RT,
        AT = rT || GT ? [] : function(TT, wT) {
          const NT = new Array(wT.length + 1).fill(0),
            dT = new Set(Ly(TT));
          let yT = 0;
          for (const rT of TT) yT < wT.length && rT === wT[yT] ? yT++ : rT.done && dT.has(rT) && NT[yT]++;
          return NT
        }(yT.rows, RT),
        DT = rT || RT.length < yT.rows.length || null !== yT.reward,
        MT = ey(yT),
        uT = MT ? YT(`${Po}questLineComplete`) : yT.tier ? Jo(YT, yT.tier) : YT(`${Po}currentQuest`),
        fT = function(TT) {
          var wT, NT;
          if (ey(TT)) return null;
          const dT = null === (wT = TT.chapters) || void 0 === wT ? void 0 : wT.find((wT => {
            let [NT] = wT;
            return NT === TT.tier
          }));
          if (!dT) return null;
          const yT = dT[1].filter((TT => !TT[4]));
          if (0 === yT.length) return null;
          const rT = null === (NT = TT.name) || void 0 === NT ? void 0 : NT[0],
            xT = TT => yT.findIndex((wT => wT[0] === rT && (!TT || !wT[3]))),
            YT = xT(!0),
            GT = YT >= 0 ? YT : xT(!1);
          if (GT >= 0) return [GT + 1, yT.length];
          const oT = yT.filter((TT => TT[3])).length;
          return [Math.min(oT + 1, yT.length), yT.length]
        }(yT);
      return (0, Gr.jsx)(VW.g, {
        placement: "topRight",
        children: (0, Gr.jsx)(FW, {
          expanded: rT,
          inventoryOpen: hT,
          children: (0, Gr.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: qo,
            children: [null !== yT.name && (0, Gr.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Gr.jsx)(SW, {
                pulse: yT.pulse
              }), (0, Gr.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Gr.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [uT, fT && (0, Gr.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": YT(`${Po}questPlaceLabel`, {
                      n: String(fT[0]),
                      total: String(fT[1])
                    }),
                    children: YT(`${Po}questPlace`, {
                      n: String(fT[0]),
                      total: String(fT[1])
                    })
                  }), yT.tier && yT.core && !MT && (0, Gr.jsx)(Oo, {
                    core: yT.core,
                    t: YT
                  })]
                })
              }), (0, Gr.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: YT(`${Po}${yT.name[0]}`, so(yT.name[1]))
              }), (WT.length > 1 || DT) && (0, Gr.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [WT.length > 1 && (0, Gr.jsx)(Co, {
                  rows: WT,
                  t: YT
                }), DT && (0, Gr.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": rT,
                  onClick: () => {
                    xT(!rT)
                  },
                  children: [(0, Gr.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: YT(`${Po}questStepsToggle`, {
                      done: String(BT),
                      total: String(WT.length)
                    })
                  }), (0, Gr.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: rT ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Gr.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [ST.map(((TT, wT) => {
                  var rT;
                  const xT = TT.current && yT.depth;
                  return (0, Gr.jsxs)(dT.Fragment, {
                    children: [(null !== (rT = AT[wT]) && void 0 !== rT ? rT : 0) > 0 && (0, Gr.jsx)(RW, {
                      amount: AT[wT],
                      t: YT
                    }), (0, Gr.jsx)(Zo, {
                      row: TT,
                      view: yT,
                      t: YT,
                      extra: xT && (0, Gr.jsx)(mW, {
                        depth: xT,
                        store: NT,
                        t: YT
                      })
                    })]
                  }, TT.id)
                })), (null !== (wT = AT[ST.length]) && void 0 !== wT ? wT : 0) > 0 && (0, Gr.jsx)(RW, {
                  amount: AT[ST.length],
                  t: YT
                }), yT.also.length > 0 && (0, Gr.jsx)(WW, {
                  also: yT.also,
                  view: yT,
                  t: YT
                })]
              }), rT && yT.reward && (0, Gr.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [YT(`${Po}questReward`), (0, Gr.jsx)(po, {
                  item: yT.reward
                }), zo(YT, yT.itemNames[yT.reward], yT.reward)]
              })]
            }), yT.side && (0, Gr.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [by(yT, Date.now()) && (0, Gr.jsx)(SW, {
                pulse: yT.sideCameUpAt
              }), (0, Gr.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: YT(`${Po}questSide`)
              }), (0, Gr.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: YT(`${Po}${yT.side.name[0]}`, so(yT.side.name[1]))
              }), (0, Gr.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Gr.jsx)(Zo, {
                  row: yT.side.row,
                  view: yT,
                  t: YT
                })
              })]
            })]
          })
        })
      })
    }
    const DW = "baf2ToastView";
    class MW {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = TT, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: TT,
          holdMs: wT
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const TT = this.dropCovered();
          TT && this.show(TT.message, TT.holdMs)
        }), 250));
        const NT = this.dropCovered();
        null !== NT && (NT.holdMs > 0 || "baf2ToastCelebrate" === NT.message.baf2ToastStyle) && "baf2ToastCelebrate" !== TT.baf2ToastStyle && this.show(NT.message, NT.holdMs);
        const dT = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== TT.baf2ToastStyle && dT > 0) return this.pending = {
          message: TT,
          holdMs: wT
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const TT = this.pending;
          this.pending = null, TT && this.present(TT.message, TT.holdMs)
        }), dT));
        this.present(TT, wT)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(TT, wT) {
        this.clearTimers(), this.pending = null;
        const NT = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: TT.baf2ToastText,
          style: TT.baf2ToastStyle,
          swapped: NT,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === TT.baf2ToastStyle ? 1500 : wT), this.Xh();
        const dT = Math.min(8e3, Math.max(1e3, TT.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), dT)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Xh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Xh()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const TT = this.covering;
        return this.covering = null, TT
      }
      Xh() {
        My.h.Xh(DW, this.view, !0)
      }
    }
    var uW = NT(93);
    const fW = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function kW(TT) {
      let {
        store: wT
      } = TT;
      const NT = (0, io.j)(DW, wT.get()),
        {
          openInGameMenuName: dT,
          openEverythingMenuName: yT
        } = (0, Yy.i)(["openInGameMenuName", "openEverythingMenuName"]),
        rT = NT && (0, Gr.jsxs)("div", {
          className: Vy()("Baf2Toast", fW[NT.style], {
            Swapped: NT.swapped,
            Leaving: NT.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === NT.style && (0, Gr.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Gr.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Gr.jsx)(Sy.d, {
              text: NT.text
            })
          })]
        }, NT.id);
      return null !== dT && null === yT ? (0, uW.createPortal)((0, Gr.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: rT
      }), document.body) : (0, Gr.jsx)(VW.g, {
        children: rT
      })
    }
    const XW = "baf2AreaView";
    class UW {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(TT, wT) {
        wT && function(TT) {
          return "home" === TT.baf2AreaPlace && void 0 !== TT.baf2AreaNameText
        }(TT) ? this.held = TT : this.show(TT)
      }
      release() {
        const TT = this.held;
        null !== TT && this.show(TT)
      }
      show(TT) {
        this.clearTimer(), this.held = null;
        const wT = void 0 === TT.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: TT,
          ms: wT
        }, this.Xh(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Xh()
        }), wT)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Xh() {
        My.h.Xh(XW, this.view, !0)
      }
    }

    function lW(TT) {
      var wT;
      let {
        store: NT
      } = TT;
      const {
        t: dT
      } = (0, By.G)(), yT = (0, io.j)(XW, NT.get());
      if (!yT) return null;
      const {
        area: rT
      } = yT, xT = rT.baf2AreaResetMinutes;
      return (0, Gr.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": rT.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${yT.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Gr.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), rT.baf2AreaHeading && (0, Gr.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: dT(rT.baf2AreaHeading)
        }), (0, Gr.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (wT = rT.baf2AreaNameText) && void 0 !== wT ? wT : dT(rT.baf2AreaName)
        }), rT.baf2AreaNote && (0, Gr.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: dT(rT.baf2AreaNote)
        }), void 0 !== xT && (0, Gr.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: dT("buildAFactory2Game:areaWildsReset", {
            time: xr(dT, 60 * xT)
          })
        })]
      }, yT.id)
    }
    const bW = "baf2GearGauge";
    class gW {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Sm(TT) {
        var wT;
        if (this.clearLinger(), null === TT.gearPowerKind) return void this.set(null);
        const NT = "jetpack" === TT.gearPowerKind && (dT = TT.gearChargeState, yT = TT.gearCharge, "flying" === dT || "charging" === dT || "outOfCharge" === dT || "ceiling" === dT || "offPlot" === dT || "noPower" === dT && yT <= 0);
        var dT, yT;
        const rT = !0 === (null === (wT = this.view) || void 0 === wT ? void 0 : wT.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          xT = NT || "jetpack" === TT.gearPowerKind && rT;
        this.set({
          gauge: TT,
          jetShown: xT
        }), xT && !NT && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(TT) {
        this.view = TT, My.h.Xh(bW, TT, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const eW = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function LW(TT) {
      let {
        store: wT
      } = TT;
      const NT = (0, io.j)(bW, wT.get());
      return NT ? "jetpack" === NT.gauge.gearPowerKind ? (0, Gr.jsx)(EW, {
        view: NT
      }) : (0, Gr.jsx)(iW, {
        gauge: NT.gauge
      }) : null
    }

    function EW(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), {
        gauge: dT
      } = wT, yT = dT.gearChargeMax > 0 ? Math.max(0, Math.min(1, dT.gearCharge / dT.gearChargeMax)) : 0, rT = eW[dT.gearChargeState], xT = rT ? NT(rT) : null;
      return (0, Gr.jsxs)("div", {
        className: Vy()("Baf2JetArc", {
          Shown: wT.jetShown,
          Low: yT < .2,
          Warm: yT >= .2 && yT < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - yT)
        },
        "aria-hidden": !wT.jetShown,
        children: [(0, Gr.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Gr.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: cW,
            pathLength: 100
          }), (0, Gr.jsx)("path", {
            className: "Baf2JetArcFill",
            d: cW,
            pathLength: 100
          })]
        }), (0, Gr.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * yT), "%"]
        }), xT && (0, Gr.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: xT
        })]
      })
    }

    function iW(TT) {
      let {
        gauge: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), dT = function(TT, wT) {
        switch (wT.gearPowerKind) {
          case "skyPack":
            return TT("buildAFactory2Game:gearSkyPack", {
              charge: wT.gearCharge,
              max: wT.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return TT("buildAFactory2Game:gearIslandDraw", {
              power: yw(wT.gearIslandPower),
              cost: yw(wT.gearCostPerUse)
            });
          case "barrier":
            return TT("buildAFactory2Game:gearBarrier", {
              shield: Math.round(wT.gearCharge),
              max: wT.gearChargeMax,
              power: yw(wT.gearIslandPower)
            });
          default:
            return null
        }
      }(NT, wT);
      return null === dT ? null : (0, Gr.jsx)(VW.g, {
        children: (0, Gr.jsx)("div", {
          className: Vy()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === wT.gearChargeState || "outOfCharge" === wT.gearChargeState
          }),
          role: "status",
          children: dT
        })
      })
    }
    const cW = (() => {
      const TT = TT => {
        const wT = TT * Math.PI / 180;
        return `${(40*Math.cos(wT)).toFixed(2)} ${(40*Math.sin(wT)).toFixed(2)}`
      };
      return `M ${TT(160)} A 40 40 0 1 1 ${TT(380)}`
    })();
    class KW {
      constructor(TT) {
        this.onElement = TT, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Sm(TT) {
        let wT = TT.baf2LabelsReset || TT.baf2LabelsIsland !== this.island;
        wT && (this.labels.clear(), this.island = TT.baf2LabelsIsland);
        for (const [NT, dT, yT, rT, xT] of TT.baf2LabelsList) {
          const TT = `${NT},${dT},${yT}`,
            YT = this.labels.get(TT);
          null === rT ? wT = this.labels.delete(TT) || wT : YT && YT.item === rT && (YT.count === xT || YT.count >= 0 && xT >= 0) ? YT.count !== xT && (YT.count = xT, this.writeCount(TT, xT)) : (this.labels.set(TT, {
            key: TT,
            pos: [NT, dT, yT],
            item: rT,
            count: xT
          }), this.writeCount(TT, xT), wT = !0)
        }
        if (this.changes++, wT) {
          this.snapshot = [...this.labels.values()];
          for (const TT of this.listeners) TT()
        }
      }
      bindCount(TT) {
        const wT = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${TT}`;
        let NT = this.countRefs.get(wT);
        return NT || (NT = NT => {
          var dT, yT;
          NT ? (this.countElements.set(wT, NT), this.writeCount(TT, null !== (dT = null === (yT = this.labels.get(TT)) || void 0 === yT ? void 0 : yT.count) && void 0 !== dT ? dT : -1)) : (this.countElements.delete(wT), this.countRefs.delete(wT))
        }, this.countRefs.set(wT, NT)), NT
      }
      setCountWords(TT) {
        this.countWords = TT;
        for (const [wT, NT] of this.labels) this.writePart(`words|${wT}`, TT(NT.count), NT.count)
      }
      writeCount(TT, wT) {
        this.writePart(`bare|${TT}`, yr(wT), wT), this.countElements.has(`words|${TT}`) && this.writePart(`words|${TT}`, this.countWords(wT), wT)
      }
      writePart(TT, wT, NT) {
        const dT = this.countElements.get(TT);
        if (!dT || NT < 0) return;
        const yT = dT.firstChild;
        yT && 3 === yT.nodeType && !yT.nextSibling ? yT.nodeValue !== wT && (yT.nodeValue = wT) : dT.textContent !== wT && (dT.textContent = wT)
      }
      list() {
        return this.snapshot
      }
      at(TT) {
        return this.labels.get(`${TT[0]},${TT[1]},${TT[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      bind(TT) {
        let wT = this.refs.get(TT);
        return wT || (wT = wT => {
          const NT = this.elements.get(TT);
          var dT, yT;
          NT && (null === (dT = this.onElement) || void 0 === dT || dT.call(this, NT, !1));
          wT ? (this.elements.set(TT, wT), null === (yT = this.onElement) || void 0 === yT || yT.call(this, wT, !0)) : (this.elements.delete(TT), this.refs.delete(TT))
        }, this.refs.set(TT, wT)), wT
      }
      onAfterRender(TT, wT, NT, dT) {
        for (const yT of this.snapshot) {
          const rT = this.elements.get(yT.key);
          if (!rT) continue;
          if (dT(yT.key)) {
            (0, Km.e)(rT, !0);
            continue
          }
          const xT = (0, am.c)(rT, TT, wT, yT.pos, 1.1, 24);
          xT && NT.add(xT, rT, 0, !1)
        }
      }
    }
    const jW = (0, dT.memo)((function(TT) {
        let {
          item: wT
        } = TT;
        return (0, Gr.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Gr.jsx)(Ry.b, {
            itemName: wT,
            amount: 0
          })
        })
      })),
      PW = (0, dT.memo)((function(TT) {
        let {
          label: wT,
          bindRef: NT,
          countRef: dT,
          wordsRef: yT
        } = TT;
        return (0, Gr.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: NT,
          hidden: !0,
          children: [(0, Gr.jsx)(jW, {
            item: wT.item
          }), wT.count >= 0 && (0, Gr.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Gr.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: yT
            }), (0, Gr.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: dT
            })]
          })]
        })
      })),
      qW = (0, dT.memo)((function(TT) {
        let {
          store: wT
        } = TT;
        const {
          t: NT
        } = (0, By.G)(), [yT, rT] = (0, dT.useState)((() => wT.list()));
        return (0, dT.useEffect)((() => (rT(wT.list()), wT.subscribe((() => {
          rT(wT.list())
        })))), [wT]), (0, dT.useEffect)((() => {
          wT.setCountWords((TT => NT("buildAFactory2Game:labelSiloCount", {
            count: yr(TT)
          })))
        }), [wT, NT]), (0, Gr.jsx)("div", {
          className: "Baf2IslandLabels",
          children: yT.map((TT => -2 === TT.count ? null : (0, Gr.jsx)(PW, {
            label: TT,
            bindRef: wT.bind(TT.key),
            countRef: wT.bindCount(TT.key),
            wordsRef: wT.bindCount(TT.key, "words")
          }, TT.key)))
        })
      })),
      zW = {
        read: () => !0,
        write: () => {}
      };

    function sW(TT) {
      return `${TT[0]},${TT[1]},${TT[2]}`
    }

    function aW(TT) {
      let [wT, NT, dT, yT, rT, xT, YT, GT, oT, VT, hT, mT] = TT;
      const WT = void 0 === hT || void 0 === mT ? function(TT) {
        return [Math.floor((TT - 1) / 2), 0]
      }(rT) : [hT, mT];
      return {
        kind: 0 === GT ? "reactor" : "battery",
        box: iN([wT, NT, dT], yT, rT, xT, YT, WT),
        formed: 1 === oT,
        level: VT
      }
    }
    class pW {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zW;
        this.guideSetting = TT, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = TT.read()
      }
      Sm(TT) {
        var wT;
        const NT = new Map;
        for (const dT of TT.baf2RxPlanList) {
          const TT = aW(dT);
          NT.set(sW(TT.box.ctrl), TT)
        }
        this.plans = NT, this.layouts = new Map((null !== (wT = TT.baf2RxLayouts) && void 0 !== wT ? wT : []).map((TT => {
          let [wT, NT, dT, yT] = TT;
          return [sW([wT, NT, dT]), yT]
        }))), this.predicted.clear(), TT.baf2RxFormedAt && (this.formed = {
          ctrl: TT.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const dT of [...this.startersOff]) {
          const TT = NT.get(dT);
          TT && !TT.formed || this.startersOff.delete(dT)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((TT => this.planByKey(TT)))
      }
      planAt(TT) {
        return this.planByKey(sW(TT))
      }
      predictSize(TT, wT) {
        this.predicted.set(sW(TT), wT), this.changed()
      }
      unpredict(TT) {
        this.predicted.delete(sW(TT)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(TT) {
        var wT;
        const NT = sW(TT);
        return this.predicted.has(NT) ? null : null !== (wT = this.layouts.get(NT)) && void 0 !== wT ? wT : null
      }
      showsStarter(TT) {
        return !this.startersOff.has(sW(TT))
      }
      setStarter(TT, wT) {
        const NT = sW(TT);
        wT ? this.startersOff.delete(NT) : this.startersOff.add(NT), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(TT) {
        this.guide = TT, this.guideSetting.write(TT), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(TT) {
        const wT = this.plans.get(TT);
        if (!wT) return null;
        const NT = this.predicted.get(TT);
        return NT ? {
          ...wT,
          box: KN(wT.box, wT.kind, NT[0], NT[1], NT[2])
        } : wT
      }
      changed() {
        this.version++;
        for (const TT of this.listeners) TT()
      }
    }
    var nW = NT(884),
      vW = NT(64100);

    function JW(TT, wT) {
      const NT = TT.w - 2,
        dT = TT.d - 2;
      return 1 === function(TT, wT, NT, dT) {
        const [yT, rT, xT] = TT;
        if (Number(yT <= 2) + Number(rT <= 2) + Number(xT <= 2) >= 2) return function(TT, wT, NT) {
          return (TT + wT + NT) % 2 === 0 ? 1 : 3
        }(wT, NT, dT);
        const [YT, GT] = yT >= rT && yT >= xT ? [NT, dT] : rT >= xT ? [wT, dT] : [wT, NT];
        return YT % 2 === 0 && GT % 2 === 0 ? 1 : 3
      }([NT, TT.h - 2, dT], wT % NT, Math.floor(wT / (NT * dT)), Math.floor(wT / NT) % dT) ? "rod" : "channel"
    }

    function OW(TT, wT, NT) {
      if ("reactor" !== TT.kind || TT.formed || !wT) return !1;
      const dT = qN(TT.box);
      for (let yT = 0; yT < dT; yT++) {
        const TT = NT(yT);
        if (null !== TT && MN(TT)) return !1
      }
      return !0
    }

    function CW(TT, wT, NT, dT, yT) {
      var rT;
      let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const YT = vN(TT.box, wT),
        GT = ZN(TT.kind, YT, NT);
      if ("wrong" === GT || "blocked" === GT) return "wrong";
      if (!yT) return null;
      if ("inside" === YT && "reactor" === TT.kind && "Air" === uN(NT)) {
        if (null !== xT) {
          var oT;
          const NT = Lh[Eh(xT, JN(TT.box, wT))];
          return NT && null !== (oT = dG(NT)) && void 0 !== oT ? oT : null
        }
        if (dT) return JW(TT.box, JN(TT.box, wT))
      }
      if ("missing" !== GT) return null;
      const VT = IN(TT.kind, YT);
      return null === VT ? null : null !== (rT = dG(VT)) && void 0 !== rT ? rT : null
    }
    const ZW = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function IW(TT, wT, NT) {
      const dT = NT => {
        const dT = wT(pN(TT.box, NT));
        return null !== dT && function(TT, wT) {
          return "reactor" !== TT.kind || wT !== sN(TT.box) && "inside" !== vN(TT.box, wT)
        }(TT, NT) && "ok" !== ZN(TT.kind, vN(TT.box, NT), dT)
      };
      if (NT) {
        const rT = nN(TT.box, [Math.floor(NT[0]), Math.floor(NT[1]), Math.floor(NT[2])]);
        if (rT >= 0 && (dT(rT) || (yT = rT, "reactor" === TT.kind && "inside" === vN(TT.box, yT) && "Air" === wT(pN(TT.box, yT))))) return rT
      }
      var yT;
      const rT = qN(TT.box);
      for (let xT = 0; xT < rT; xT++)
        if (dT(xT)) return xT;
      return -1
    }

    function tW(TT, wT) {
      return Math.floor(wT / (TT.w * TT.d))
    }

    function QW(TT, wT, NT) {
      return NT >= 0 && tW(TT, wT) > tW(TT, NT)
    }

    function HW(TT, wT) {
      return wT >= 0 && TT.h >= 3 && tW(TT, wT) === TT.h - 1
    }

    function TB(TT) {
      const wT = uN(TT);
      return wT === oN || "Collider" === wT || "Laser" === wT || wT.startsWith("_Collider ")
    }

    function wB(TT, wT, NT, dT) {
      if (dT(TT)) return null;
      if (!ZW.every((wT => {
          let [dT, yT, rT] = wT;
          const xT = NT([TT[0] + dT, TT[1] + yT, TT[2] + rT]);
          return null !== xT && !gN("reactor", xT) && "reactor" !== fN(xT)
        }))) return null;
      const yT = eN("reactor").min,
        rT = iN([TT[0], TT[1], TT[2]], function(TT, wT) {
          const NT = wT[0] - (TT[0] + .5),
            dT = wT[2] - (TT[2] + .5);
          return Math.abs(NT) >= Math.abs(dT) ? NT >= 0 ? 2 : 4 : dT >= 0 ? 1 : 3
        }(TT, wT), yT, yT, yT, cN("reactor", yT)),
        xT = sN(rT);
      let YT = !0;
      for (let GT = 0; GT < qN(rT) && YT; GT++) {
        if (GT === xT) continue;
        const TT = pN(rT, GT),
          wT = NT(TT);
        YT = !dT(TT) && (null === wT || !TB(wT))
      }
      return {
        box: rT,
        fits: YT
      }
    }
    const NB = NG,
      dB = "baf2Goal",
      yB = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      rB = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      xB = .4;

    function YB(TT, wT) {
      let [NT, dT, yT] = TT;
      const rT = (0, vW.t)([NT - .02, dT - .02, yT - .02], [NT + 1.02, dT + 1.02, yT + 1.02], .07);
      return wT && (rT.push([
        [NT + .5, dT + 1 + .7, yT + .5],
        [.08, 1.4, .08]
      ]), rT.push([
        [NT + .5, dT + 1 + 1.4 + .2, yT + .5],
        [xB, xB, xB]
      ])), rT
    }

    function GB(TT, wT) {
      let [NT, dT, yT] = wT;
      return TT.isBlockInLoadedChunk(NT, dT, yT) ? TT.blockIdToBlockName(TT.getBlockId(NT, dT, yT)) : null
    }
    let oB = null;
    const VB = new Set;
    let hB = null;

    function mB(TT) {
      oB = TT;
      for (const wT of VB) wT(TT)
    }
    class WB {
      constructor(TT) {
        var wT;
        this.plans = TT, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (wT = TT => {
          var wT, NT;
          this.setGoal(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.goal) && void 0 !== wT ? wT : null, null !== (NT = null === TT || void 0 === TT ? void 0 : TT.startsBattery) && void 0 !== NT && NT)
        }, hB ??= [My.h.subscribe("setDirectionArrow", (TT => {
          let {
            id: wT,
            position: NT,
            text: dT
          } = TT;
          wT === dB && mB({
            goal: [Math.floor(NT[0]), Math.floor(NT[1]), Math.floor(NT[2])],
            startsBattery: JSON.stringify(null !== dT && void 0 !== dT ? dT : null).includes("arrowStartBattery")
          })
        })), My.h.subscribe("clearDirectionArrow", (TT => {
          let {
            id: wT
          } = TT;
          null !== wT && wT !== dB || mB(null)
        }))], VB.add(wT), wT(oB), () => {
          VB.delete(wT)
        })
      }
      onAfterRender(TT, wT) {
        const NT = performance.now();
        if (this.cues.length > 0) {
          const wT = .55 + .45 * Math.sin(NT / 1100 * Math.PI * 2);
          for (const NT of this.cues) TT.setGameMesh(NT, {
            visibility: wT
          })
        }
        if (NT - this.lastCheckMs < 150) return;
        this.lastCheckMs = NT;
        const dT = this.plans.all().filter((TT => {
            const [NT, dT, yT] = TT.box.ctrl;
            return (!TT.formed || null !== this.plans.layoutOf(TT.box.ctrl)) && (NT - wT[0]) ** 2 + (dT - wT[1]) ** 2 + (yT - wT[2]) ** 2 <= 2304
          })),
          yT = function(TT, wT) {
            const NT = nW.e.ph,
              dT = new Map;
            for (const rT of wT) {
              const wT = pN(rT.box, 0),
                xT = pN(rT.box, qN(rT.box) - 1),
                YT = [Math.min(wT[0], xT[0]), Math.min(wT[1], xT[1]), Math.min(wT[2], xT[2])].map((TT => Math.floor(TT / NT))),
                GT = [Math.max(wT[0], xT[0]), Math.max(wT[1], xT[1]), Math.max(wT[2], xT[2])].map((TT => Math.floor(TT / NT)));
              for (let NT = YT[0]; NT <= GT[0]; NT++)
                for (let wT = YT[1]; wT <= GT[1]; wT++)
                  for (let rT = YT[2]; rT <= GT[2]; rT++) {
                    var yT;
                    dT.set(`${NT},${wT},${rT}`, null !== (yT = TT.getChunkVersion(NT, wT, rT)) && void 0 !== yT ? yT : -1)
                  }
            }
            return dT
          }(TT, dT);
        this.plans.getVersion() === this.storeVersion && (function(TT, wT) {
          if (TT.size !== wT.size) return !1;
          for (const [NT, dT] of TT)
            if (wT.get(NT) !== dT) return !1;
          return !0
        }(yT, this.chunkVersions) || NT - this.lastRescanMs < 600) || (this.lastRescanMs = NT, this.storeVersion = this.plans.getVersion(), this.chunkVersions = yT, this.redraw(TT, dT))
      }
      dispose(TT) {
        this.unwatch(), oB = null, this.clearMeshes(TT), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(TT, wT) {
        var NT;
        (null === TT || void 0 === TT ? void 0 : TT.join()) === (null === (NT = this.goal) || void 0 === NT ? void 0 : NT.join()) && wT === this.startsBattery || (this.goal = TT, this.startsBattery = wT, this.storeVersion = -1)
      }
      redraw(TT, wT) {
        const NT = wT => GB(TT, wT),
          dT = new Map,
          yT = [],
          rT = this.plans.guideOn();
        for (const oT of wT) {
          const TT = rT && OW(oT, this.plans.showsStarter(oT.box.ctrl), (TT => NT(pN(oT.box, TT)))),
            wT = "reactor" === oT.kind ? this.plans.layoutOf(oT.box.ctrl) : null,
            xT = rT && !oT.formed ? IW(oT, NT, this.goal) : -1;
          xT >= 0 && yT.push([pN(oT.box, xT), HW(oT.box, xT)]);
          const YT = qN(oT.box);
          for (let yT = 0; yT < YT; yT++) {
            const YT = pN(oT.box, yT),
              GT = NT(YT),
              VT = null === GT ? null : CW(oT, yT, GT, TT, rT, wT);
            if (null !== VT) {
              const TT = "wrong" !== VT && QW(oT.box, yT, xT),
                wT = TT ? `${VT}Dim` : VT;
              let NT = dT.get(wT);
              NT || (NT = {
                draw: {
                  ghost: VT,
                  dim: TT
                },
                list: []
              }, dT.set(wT, NT)), NT.list.push(YT)
            }
          }
        }
        if (rT && this.startsBattery && this.goal) {
          const [TT, wT, yT] = this.goal, rT = [];
          for (const [dT, xT, YT] of yB) {
            const GT = [TT + dT, wT + xT, yT + YT];
            "Air" === NT(GT) && rT.push(GT)
          }
          if (rT.length > 0) {
            var xT;
            const TT = null !== (xT = dT.get("cell")) && void 0 !== xT ? xT : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            TT.list.push(...rT), dT.set("cell", TT)
          }
        }
        const YT = [...dT.keys()].sort(),
          GT = [...YT.map((TT => `${TT}:${dT.get(TT).list.join(";")}`)), `cue:${yT.join(";")}`].join("|");
        if (GT !== this.shownKey) {
          this.shownKey = GT, this.clearMeshes(TT);
          for (const wT of YT) {
            const {
              draw: NT,
              list: yT
            } = dT.get(wT);
            this.meshes.push(this.build(TT, NT, yT))
          }
          for (const [wT, NT] of yT) this.cues.push((0, vW.n)(TT, YB(wT, NT), rB))
        }
      }
      build(TT, wT, NT) {
        let {
          ghost: dT,
          dim: yT
        } = wT;
        const {
          size: rT,
          colour: xT,
          alpha: YT
        } = NB[dT], GT = NT[0], oT = [], VT = [];
        for (const [hT, mT, WT] of NT)(0, vW.i)(oT, VT, [hT - GT[0] + .5, mT - GT[1] + .5, WT - GT[2] + .5], [rT, rT, rT]);
        return TT.createGameMesh({
          positions: oT,
          indices: VT
        }, {
          rgb: xT,
          alpha: YT * (yT ? .3 : 1)
        }, GT)
      }
      clearMeshes(TT) {
        for (const wT of [...this.meshes, ...this.cues]) TT.disposeGameMesh(wT);
        this.meshes = [], this.cues = []
      }
    }
    const BB = [.56, .83, 1],
      FB = [1, .3, .25];
    class RB {
      constructor(TT) {
        this.plans = TT, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(TT, wT, NT) {
        var dT;
        const yT = performance.now();
        if (yT - this.lastCheckMs < 150) return;
        this.lastCheckMs = yT;
        const rT = wT => GB(TT, wT),
          xT = null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name,
          YT = xT && "Reactor Frame" === uN(xT) ? TT.getTargetedBlock() : null,
          GT = YT ? [YT.iW[0], YT.iW[1], YT.iW[2]] : null,
          oT = null !== GT && "Air" === rT(GT) && GT.every(((TT, wT) => Math.abs(TT + .5 - NT[wT]) <= 8)) ? wB(GT, NT, rT, (TT => this.inPlan(TT))) : null,
          VT = oT ? `${oT.box.ctrl.join()}|${oT.box.rot}|${oT.fits}` : "";
        VT !== this.shownKey && this.show(TT, VT, oT)
      }
      dispose(TT) {
        this.clear(TT), this.shownKey = ""
      }
      inPlan(TT) {
        return this.plans.all().some((wT => nN(wT.box, TT) >= 0))
      }
      show(TT, wT, NT) {
        if (this.clear(TT), this.shownKey = wT, !NT) return;
        const {
          box: dT,
          fits: yT
        } = NT, rT = yT ? BB : FB, {
          lo: xT,
          hi: YT
        } = oG(dT);
        this.meshes.push((0, vW.n)(TT, (0, vW.t)(xT, YT, .05), {
          rgb: rT,
          alpha: 1
        }));
        const GT = [],
          oT = pN(dT, 0)[1];
        for (let VT = 0; VT < dT.w * dT.d; VT++) {
          const [TT, , wT] = pN(dT, VT);
          GT.push([
            [TT + .5, oT + .02 + .01, wT + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, vW.n)(TT, GT, {
          rgb: rT,
          alpha: .25
        }))
      }
      clear(TT) {
        for (const wT of this.meshes) TT.disposeGameMesh(wT);
        this.meshes = []
      }
    }
    const SB = "buildAFactory2Game:";

    function AB(TT, wT, NT) {
      const dT = TT => {
          const [NT, dT, yT] = TT.box.ctrl;
          return NT === wT[0] && dT === wT[1] && yT === wT[2]
        },
        yT = TT.find((TT => dT(TT) || nN(TT.box, wT) >= 0));
      if (!yT) return null;
      const rT = function(TT, wT, NT) {
        const {
          w: dT,
          h: yT,
          d: rT
        } = TT.box, xT = "reactor" === TT.kind ? `${SB}rxTitle` : `${SB}batTitle`;
        if (TT.formed) return {
          key: `${SB}lookPlanFormed`,
          kindKey: xT,
          w: dT,
          h: yT,
          d: rT,
          count: 0
        };
        let YT = 0,
          GT = 0;
        for (let VT = 0; VT < qN(TT.box); VT++) {
          const wT = NT(pN(TT.box, VT)),
            dT = null === wT ? "ok" : ZN(TT.kind, vN(TT.box, VT), wT);
          YT += "missing" === dT ? 1 : 0, GT += "wrong" === dT || "blocked" === dT ? 1 : 0
        }
        const oT = function(TT, wT, NT) {
          if (wT < 0 || null === NT) return;
          const dT = vN(TT.box, wT),
            yT = ZN(TT.kind, dT, NT);
          return "blocked" === yT ? `${SB}lookWhy_blocked` : "wrong" === yT ? "ctrl" === dT ? `${SB}lookWhy_ctrl` : `${SB}lookWhy_reactor_${dT}` : void 0
        }(TT, nN(TT.box, wT), NT([wT[0], wT[1], wT[2]]));
        if (YT > 0) return {
          key: `${SB}lookPlanToBuild`,
          kindKey: xT,
          w: dT,
          h: yT,
          d: rT,
          count: YT,
          why: oT
        };
        if (GT > 0) return {
          key: `${SB}lookPlanTakeOut`,
          kindKey: xT,
          w: dT,
          h: yT,
          d: rT,
          count: GT,
          why: oT
        };
        return {
          key: "reactor" === TT.kind ? `${SB}lookPlanNoRods` : `${SB}lookPlanDone`,
          kindKey: xT,
          w: dT,
          h: yT,
          d: rT,
          count: 0
        }
      }(yT, wT, NT);
      return "reactor" === yT.kind && dT(yT) ? {
        ...rT,
        ctrl: !0
      } : rT
    }

    function DB(TT, wT) {
      return TT === wT || null !== TT && null !== wT && TT.key === wT.key && TT.kindKey === wT.kindKey && TT.w === wT.w && TT.h === wT.h && TT.d === wT.d && TT.count === wT.count && TT.why === wT.why && TT.ctrl === wT.ctrl
    }

    function MB() {
      return performance.now()
    }
    class uB {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MB;
        this.now = TT, this.sentAt = void 0, this.sentAt = TT()
      }
      answered() {
        return this.age() > fy.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class fB {
      constructor() {
        this.echoes = []
      }
      add(TT) {
        this.echoes = this.echoes.filter((TT => !TT.answered())), this.echoes.push(TT)
      }
      answered() {
        var TT, wT;
        return null === (TT = null === (wT = this.echoes.at(-1)) || void 0 === wT ? void 0 : wT.answered()) || void 0 === TT || TT
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((TT => TT.answered()))
      }
      age() {
        var TT, wT;
        return null !== (TT = null === (wT = this.echoes.at(-1)) || void 0 === wT ? void 0 : wT.age()) && void 0 !== TT ? TT : null
      }
      clear() {
        this.echoes = []
      }
    }
    class kB {
      constructor(TT) {
        this.send = TT, this.value = null, this.sent = null, this.echoes = new fB, this.down = !1, this.timer = null
      }
      shown(TT) {
        return null === this.value ? TT : this.down || this.value !== this.sent ? this.value : TT === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), TT) : this.value
      }
      pendingFor(TT) {
        return null !== this.value && this.value === this.sent && TT !== this.value ? this.echoes.age() : null
      }
      assume(TT, wT) {
        this.disarm(), this.down = !1, this.value = TT, this.sent = TT, this.echoes.clear(), this.echoes.add(wT)
      }
      press() {
        this.down = !0
      }
      drag(TT) {
        this.value = TT, this.arm(this.down ? 1e3 : 400)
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
      arm(TT) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), TT)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class XB {
      constructor() {
        this.pending = new Map
      }
      set(TT, wT, NT) {
        var dT;
        const yT = null !== (dT = this.pending.get(TT)) && void 0 !== dT ? dT : {
          on: wT,
          echoes: new fB
        };
        yT.on = wT, yT.echoes.add(NT), this.pending.set(TT, yT)
      }
      shown(TT) {
        let wT = TT;
        for (const [NT, {
            on: dT,
            echoes: yT
          }] of this.pending) 0 !== (TT & NT) === dT && yT.agreeCounts() || yT.answered() ? this.pending.delete(NT) : wT = dT ? wT | NT : wT & ~NT;
        return wT
      }
      pendingMask() {
        let TT = 0;
        for (const wT of this.pending.keys()) TT |= wT;
        return TT
      }
      pendingFor(TT) {
        let wT = null;
        for (const [dT, {
            on: yT,
            echoes: rT
          }] of this.pending) {
          if (void 0 !== TT && 0 !== (TT & dT) === yT) continue;
          const xT = rT.age();
          var NT;
          if (null !== xT) wT = Math.max(null !== (NT = wT) && void 0 !== NT ? NT : 0, xT)
        }
        return wT
      }
      clear() {
        this.pending.clear()
      }
    }
    class UB {
      constructor() {
        this.dims = null, this.echoes = new fB, this.unmet = null
      }
      shown(TT) {
        var wT;
        return this.dims && (lB(this.dims, TT) && this.echoes.agreeCounts() || this.echoes.answered()) && (lB(this.dims, TT) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (wT = this.dims) && void 0 !== wT ? wT : TT
      }
      takeUnmet() {
        const TT = this.unmet;
        return this.unmet = null, TT
      }
      set(TT, wT) {
        this.dims = TT, this.echoes.add(wT)
      }
      pendingFor(TT) {
        return null === this.dims || TT && lB(this.dims, TT) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function lB(TT, wT) {
      return TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
    }
    class bB {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MB;
        this.now = TT, this.taps = new Map
      }
      tap(TT, wT, NT) {
        return !this.busy(TT) && (this.taps.set(TT, {
          at: this.now(),
          done: wT
        }), NT(), !0)
      }
      settle(TT) {
        for (const [wT, NT] of [...this.taps]) NT.done(TT) && this.taps.delete(wT)
      }
      busy(TT) {
        const wT = this.taps.get(TT);
        return !!wT && (!(this.now() - wT.at >= fy.e) || (this.taps.delete(TT), !1))
      }
      busyIds() {
        const TT = new Set;
        for (const wT of [...this.taps.keys()]) this.busy(wT) && TT.add(wT);
        return TT
      }
      clear() {
        this.taps.clear()
      }
    }

    function gB() {
      return performance.now()
    }

    function eB(TT) {
      const wT = TT.baf2RxNeed.map((TT => {
        let [wT, NT] = TT;
        return [wT, NT]
      }));
      return JSON.stringify([TT.baf2RxFormed, wT, TT.baf2RxBad, TT.baf2RxCells])
    }

    function LB(TT, wT) {
      const NT = 0 !== (wT & iT),
        dT = 0 !== (TT.baf2RxFlags & iT);
      return !NT || dT || "running" !== TT.baf2RxState && "idle" !== TT.baf2RxState ? !NT && dT && "scram" === TT.baf2RxState && TT.baf2RxFuel > 0 ? "idle" : TT.baf2RxState : "scram"
    }

    function EB(TT) {
      return JSON.stringify([TT.baf2BatFormed, TT.baf2BatNeed, TT.baf2BatBad])
    }

    function iB(TT) {
      return TT.join(",")
    }
    class cB {
      constructor() {
        this.listeners = new Set
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      notify() {
        for (const TT of this.listeners) TT()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class KB {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(TT, wT) {
        this.lastAt = TT, this.lastUntil = TT + wT
      }
      answered(TT) {
        return this.lastAt >= TT || TT < this.lastUntil
      }
    }
    class jB {
      constructor(TT, wT) {
        this.send = TT, this.now = wT, this.hold = new UB, this.picked = null, this.notTaken = null
      }
      shown(TT) {
        const wT = this.hold.shown(TT);
        if (this.hold.takeUnmet() && this.picked) {
          var NT;
          const {
            plans: wT,
            ctrl: dT,
            at: yT
          } = this.picked;
          this.picked = null, wT.unpredict(dT), null === (NT = this.notTaken) || void 0 === NT || NT.call(this, TT, yT)
        }
        return wT
      }
      pendingFor(TT) {
        return this.hold.pendingFor(TT)
      }
      XW(TT, wT, NT) {
        TT.predictSize(wT, NT), this.picked = {
          plans: TT,
          ctrl: wT,
          at: this.now()
        }, this.send(ET(wT, "plan", ...NT)), this.hold.set(NT, new uB(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class PB {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : gB;
        this.plans = TT, this.readInterior = wT, this.sendRequest = NT, this.now = dT, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new XB, this.throttle = void 0, this.oneShots = void 0, this.listeners = new cB, this.redraw = null, this.size = new jB(NT, dT), this.oneShots = new bB(dT), this.throttle = new kB((TT => this.sendEchoed("throttle", TT)))
      }
      set(TT) {
        !TT.baf2RxOpen && this.raw && iB(this.raw.baf2RxAt) === iB(TT.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(TT), this.Xh(TT)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(TT) {
        this.size.notTaken = TT
      }
      resize(TT) {
        this.raw && (this.size.XW(this.plans, this.raw.baf2RxAt, TT), this.Xh(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const TT = this.raw.baf2RxAt;
        this.plans.setStarter(TT, !this.plans.showsStarter(TT)), this.Xh(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Xh(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Xh(this.raw)
      }
      send(TT) {
        if (this.raw) {
          for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
          this.sendRequest(ET(this.raw.baf2RxAt, TT, ...NT))
        }
      }
      tap(TT, wT) {
        this.raw && this.oneShots.tap(TT, function(TT, wT) {
          if ("start" === TT) return TT => 0 === (TT.baf2RxFlags & iT);
          if ("odConfirm" === TT) return TT => 0 !== (TT.baf2RxFlags & cT);
          const NT = eB(wT);
          return TT => eB(TT) !== NT
        }(TT, this.raw), wT) && ("start" === TT && (this.startedAt = this.now()), this.Xh(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(iT, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(TT, wT) {
        if (!this.raw) return;
        const NT = TT === iT ? this.sendEchoed(wT ? "scram" : "start") : this.sendEchoed("od", wT ? 1 : 0);
        this.flags.set(TT, wT, NT), wT && TT === iT && this.throttle.assume(0, NT), this.Xh(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(TT) {
        this.throttle.drag(TT), this.raw && this.Xh(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Xh(this.raw)
      }
      subscribe(TT) {
        return this.listeners.subscribe(TT)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(TT) {
        for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
        return this.sendRequest(ET(this.raw.baf2RxAt, TT, ...NT)), new uB(this.now)
      }
      Xh(TT) {
        var wT;
        this.raw = TT;
        const NT = this.flags.shown(TT.baf2RxFlags),
          dT = {
            ...TT,
            baf2RxFlags: NT,
            baf2RxTarget: this.throttle.shown(TT.baf2RxTarget),
            baf2RxState: LB(TT, NT)
          },
          yT = this.size.shown(dT.baf2RxDims),
          rT = this.throttle.pendingFor(),
          xT = [this.throttle.pendingFor(TT.baf2RxTarget), this.flags.pendingFor(TT.baf2RxFlags), this.size.pendingFor(TT.baf2RxDims)].some((TT => null !== TT)),
          YT = this.oneShots.busyIds(),
          GT = dT.baf2RxAt;
        let oT, VT, hT = null,
          mT = [Math.max(0, yT[0] - 2), Math.max(0, yT[1] - 2), Math.max(0, yT[2] - 2)];
        if (dT.baf2RxFormed) {
          const [TT, wT, NT] = dT.baf2RxDims;
          mT = [Math.max(0, TT - 2), Math.max(0, wT - 2), Math.max(0, NT - 2)], oT = Array.from(dT.baf2RxCells, Number), VT = `${mT.join(",")}:${dT.baf2RxCells}`
        } else {
          var WT;
          const TT = null === (WT = this.plans.planAt(GT)) || void 0 === WT ? void 0 : WT.box,
            wT = TT ? KN(TT, "reactor", ...yT) : iN(GT, 1, ...yT, cN("reactor", yT[0])),
            NT = this.readInterior(wT);
          hT = LY(mT, NT), oT = NT, VT = `${mT.join(",")}:${NT.join("")}`
        }(null === (wT = this.looksOf) || void 0 === wT ? void 0 : wT.key) !== VT && (this.looksOf = {
          key: VT,
          looks: PY(mT, oT)
        }), this.view = {
          status: dT,
          dims: yT,
          plan: hT,
          inner: mT,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(GT),
          odConfirmed: this.odConfirmed || 0 !== (dT.baf2RxFlags & sT),
          guide: this.plans.guideOn(),
          throttlePending: null !== rT,
          pendingFlags: this.flags.pendingMask(),
          busy: YT,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (xT || YT.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Xh(this.raw)
        }), 250))
      }
    }
    class qB {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gB;
        this.plans = TT, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new cB, this.redraw = null, this.size = new jB(wT, NT), this.oneShots = new bB(NT)
      }
      set(TT) {
        !TT.baf2BatOpen && this.view && iB(this.view.status.baf2BatAt) === iB(TT.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(TT), this.Xh(TT)
      }
      tap(TT, wT) {
        if (!this.view) return;
        const NT = EB(this.view.status);
        this.oneShots.tap(TT, (TT => EB(TT) !== NT), wT) && this.Xh(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(TT) {
        this.size.notTaken = TT
      }
      resize(TT) {
        this.view && (this.size.XW(this.plans, this.view.status.baf2BatAt, TT), this.Xh(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Xh(this.view.status)
      }
      subscribe(TT) {
        return this.listeners.subscribe(TT)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Xh(TT) {
        const wT = this.size.shown(TT.baf2BatDims),
          NT = this.oneShots.busyIds();
        this.view = {
          status: TT,
          dims: wT,
          capacity: QY(wT, TT.baf2BatDims) ? TT.baf2BatCapacity : sY(...wT),
          guide: this.plans.guideOn(),
          busy: NT
        }, this.listeners.notify(), NT.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Xh(this.view.status)
        }), 250))
      }
    }
    const zB = "buildAFactory2Game:";

    function sB() {
      var TT;
      const wT = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!wT) return null;
      const NT = wT.querySelector(".ExitButton");
      return function(TT, wT) {
        const NT = wT ? wT.left - 8 : TT.right;
        return {
          left: TT.left,
          top: TT.top,
          width: Math.max(0, NT - TT.left),
          height: TT.height
        }
      }(wT.getBoundingClientRect(), null !== (TT = null === NT || void 0 === NT ? void 0 : NT.getBoundingClientRect()) && void 0 !== TT ? TT : null)
    }
    const aB = (0, dT.memo)((function(TT) {
      let {
        store: wT
      } = TT;
      const {
        t: NT
      } = (0, By.G)(), [yT, rT] = (0, dT.useState)((() => wT.get())), [xT, YT] = (0, dT.useState)((() => performance.now()));
      (0, dT.useEffect)((() => (rT(wT.get()), wT.subscribe((() => {
        rT(wT.get()), YT(performance.now())
      })))), [wT]);
      const {
        alarm: GT,
        boomAt: oT
      } = yT, VT = null !== GT && null !== GT.secs, [hT, mT] = (0, dT.useState)(null);
      (0, dT.useEffect)((() => {
        if (!VT) return;
        mT(sB());
        const TT = setInterval((() => {
          YT(performance.now()), mT(sB())
        }), 250);
        return () => {
          clearInterval(TT)
        }
      }), [VT]);
      const [WT, BT] = (0, dT.useState)(!1);
      return (0, dT.useEffect)((() => {
        if (oT === -1 / 0) return;
        BT(!0);
        const TT = setTimeout((() => {
          BT(!1)
        }), 1300);
        return () => {
          clearTimeout(TT)
        }
      }), [oT]), (0, Gr.jsxs)(Gr.Fragment, {
        children: [null !== GT && (0, Gr.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: NT(GT.hot ? `${zB}rxAlarmSiren` : `${zB}rxAlarmDamaged`, {
            amount: String(GT.damage)
          })
        }), null !== GT && null !== GT.secs && (0, Gr.jsx)("div", {
          className: hT ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== hT && void 0 !== hT ? hT : void 0,
          "aria-live": "assertive",
          children: NT(`${zB}rxAlarmCountdown`, {
            amount: String((FT = GT.secs, RT = xT - GT.receivedAt, Math.max(1, Math.ceil(FT - RT / 1e3))))
          })
        }), WT && (0, Gr.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var FT, RT
    }));
    class pB {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Sm(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const NT = TT.baf2RxAlarmAt.join(",");
        let dT = this.snapshot.boomAt;
        if (TT.baf2RxAlarmBoom) this.byReactor.delete(NT), dT = wT;
        else if (TT.baf2RxAlarmDamage <= 0) this.byReactor.delete(NT);
        else {
          var yT;
          this.byReactor.set(NT, {
            damage: TT.baf2RxAlarmDamage,
            secs: null !== (yT = TT.baf2RxAlarmSecs) && void 0 !== yT ? yT : null,
            hot: !0 === TT.baf2RxAlarmHot,
            receivedAt: wT
          })
        }
        this.Xh(dT)
      }
      retain(TT) {
        let wT = !1;
        for (const NT of [...this.byReactor.keys()]) TT.has(NT) || (this.byReactor.delete(NT), wT = !0);
        wT && this.Xh(this.snapshot.boomAt)
      }
      has(TT) {
        return this.byReactor.has(TT)
      }
      get() {
        return this.snapshot
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Xh(TT) {
        let wT = null;
        for (const NT of this.byReactor.values())(!wT || NT.damage > wT.damage) && (wT = NT);
        this.snapshot = {
          alarm: wT,
          boomAt: TT
        };
        for (const NT of this.listeners) NT()
      }
    }
    const nB = {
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

    function vB(TT) {
      return [TT[0], TT[1], TT[2]]
    }

    function JB(TT) {
      return `${TT[0]},${TT[1]},${TT[2]}`
    }
    class OB {
      constructor(TT) {
        if (this.plans = TT, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var TT;
            return {
              active: this.glows.flatMap((TT => {
                let {
                  record: wT
                } = TT;
                return wT ? [wT] : []
              })),
              log: [...null !== (TT = this.devLog) && void 0 !== TT ? TT : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var TT;
        return null !== (TT = this.devLog) && void 0 !== TT ? TT : []
      }
      check(TT, wT, NT) {
        const dT = new Set(wT.map((TT => JB(TT.box.ctrl))));
        for (const xT of function(TT, wT) {
            const NT = [],
              dT = new Map(TT);
            TT.clear();
            for (const yT of wT) {
              const wT = sW(yT.box.ctrl),
                rT = yT.formed ? yT.level : 0;
              TT.set(wT, rT), rT > 0 && 0 === dT.get(wT) && NT.push(yT)
            }
            return NT
          }(this.levels, this.plans.all())) dT.has(JB(xT.box.ctrl)) && this.show(TT, xT, "on", NT);
        const yT = this.plans.lastFormed();
        if (null === yT || yT.receivedAt <= this.flashedAt) return null;
        this.flashedAt = yT.receivedAt;
        const rT = function(TT, wT) {
          var NT;
          const dT = sW(TT);
          return null !== (NT = wT.find((TT => sW(TT.box.ctrl) === dT))) && void 0 !== NT ? NT : null
        }(yT.ctrl, wT);
        return rT && this.show(TT, rT, "formed", NT), rT
      }
      fade(TT, wT) {
        0 !== this.glows.length && (this.glows = this.glows.filter((NT => {
          let {
            mesh: dT,
            glow: yT,
            startMs: rT,
            record: xT
          } = NT;
          const YT = (wT - rT) / nB[yT].ms;
          return YT >= 1 ? (TT.disposeGameMesh(dT), xT && (xT.endMs = wT), !1) : (TT.setGameMesh(dT, {
            visibility: "formed" === yT ? 1 - YT : Math.sin(Math.PI * YT)
          }), !0)
        })))
      }
      dispose(TT) {
        for (const {
            mesh: NT
          }
          of this.glows) TT.disposeGameMesh(NT);
        this.glows = [], this.levels.clear();
        const wT = "undefined" !== typeof window ? window : null;
        (null === wT || void 0 === wT ? void 0 : wT.baf2Glows) === this.devAccessor && delete wT.baf2Glows
      }
      show(TT, wT, NT, dT) {
        const {
          lo: yT,
          hi: rT
        } = oG(wT.box);
        let xT = null;
        this.devLog && (xT = {
          glow: NT,
          ctrl: vB(wT.box.ctrl),
          lo: vB(yT),
          hi: vB(rT),
          startMs: dT,
          endMs: null
        }, this.devLog.push(xT), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(TT, NT, (0, vW.t)(yT, rT, nB[NT].thick)),
          glow: NT,
          startMs: dT,
          record: xT
        })
      }
      build(TT, wT, NT) {
        const dT = (0, vW.n)(TT, NT, {
          rgb: nB[wT].colour,
          alpha: 1
        });
        return TT.setGameMesh(dT, {
          visibility: 0
        }), dT
      }
    }
    const CB = 1 / .6,
      ZB = {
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
        blendMode: mY.g.Standard,
        soft: !0
      },
      IB = {
        ...ZB,
        size: [.25, .4],
        count: 2
      };

    function tB(TT) {
      return {
        colours: [TT, TT],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: mY.g.Add,
        soft: !1
      }
    }
    const QB = tB([150, 225, 255]),
      HB = tB([185, 145, 255]),
      TF = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function wF(TT) {
      const wT = kw[TT];
      return null === wT.fuelSlot || Zw(wT) ? TF.includes(TT) ? HB : QB : ZB
    }
    const NF = {
        kind: "smokePuff"
      },
      dF = [.2, .025, .2];

    function yF(TT, wT) {
      const [
        [NT, dT, yT],
        [rT, xT, YT]
      ] = TT.colours;
      return {
        texture: TT.soft ? NF : "square_particle",
        capacity: wT,
        minLifeTime: TT.life[0] / CB,
        maxLifeTime: TT.life[1] / CB,
        minEmitPower: TT.power[0] * CB,
        maxEmitPower: TT.power[1] * CB,
        minSize: TT.size[0],
        maxSize: TT.size[1],
        emitRate: 0,
        gravity: [0, TT.lift * CB * CB, 0],
        dir1: [-TT.spread, 1, -TT.spread],
        dir2: [TT.spread, 1, TT.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [NT, dT, yT, TT.alpha],
          maxColor: [rT, xT, YT, TT.alpha]
        }, {
          timeFraction: 1,
          minColor: [NT, dT, yT, 0],
          maxColor: [rT, xT, YT, 0]
        }],
        blendMode: TT.blendMode
      }
    }
    class rF {
      constructor(TT) {
        this.fixed = TT, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(TT, wT, NT) {
        var dT;
        if (NT === this.lastFrame) return !1;
        this.lastFrame = NT;
        const yT = this.at;
        yT[0] = wT[0] + .5, yT[1] = wT[1] + 1.025, yT[2] = wT[2] + .5;
        const rT = null !== (dT = this.fixed) && void 0 !== dT ? dT : YT() ? IB : ZB;
        let xT = this.particles.get(rT);
        return xT || (xT = TT.createParticles(function(TT) {
          return yF(TT, Math.ceil(12 * TT.count * TT.life[1]) + TT.count)
        }(rT), {
          pos: yT,
          half: dF
        }), this.particles.set(rT, xT)), xT.moveTo(yT), xT.emit(rT.count), !0
      }
      dispose() {
        for (const TT of this.particles.values()) TT.stop();
        this.particles.clear()
      }
    }
    class xF {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(TT) {
        this.indexed = !0;
        for (const wT of Sw) {
          const NT = wF(wT);
          for (let dT = 1; dT <= 4; dT++) {
            const yT = TT.blockNameToBlockId(`${wT}|meta|rot${dT}|Running`, !0);
            if (null === yT) continue;
            let rT = this.pufferIndexByStyle.get(NT);
            void 0 === rT && (rT = this.pufferList.push(new rF(NT === ZB ? null : NT)) - 1, this.pufferIndexByStyle.set(NT, rT)), this.pufferIndexById[yT] = rT + 1
          }
        }
      }
      onAfterRender(TT, wT) {
        this.indexed || this.index(TT);
        const NT = performance.now(),
          dT = 0 === this.lastMs ? 0 : Math.min(NT - this.lastMs, 250) / 1e3;
        this.lastMs = NT, this.frame++, TT.particlesEnabled() ? (this.scan(TT, wT), this.puff(TT, dT)) : this.sources = []
      }
      dispose() {
        for (const TT of this.pufferList) TT.dispose();
        this.sources = [], this.found = []
      }
      scan(TT, wT) {
        0 === this.scanRow && (this.origin = [Math.floor(wT[0]) - 12, Math.floor(wT[1]) - 6, Math.floor(wT[2]) - 12]);
        const NT = Math.min(this.scanRow + 16, 325),
          [dT, yT, rT] = this.origin,
          xT = this.hits;
        xT.length = 0;
        for (let YT = this.scanRow; YT < NT; YT++) {
          const wT = dT + YT % 25,
            NT = yT + Math.floor(YT / 25);
          TT.scanBlocks(wT, NT, rT, wT + 1, NT + 1, rT + 25, this.pufferIndexById, xT)
        }
        for (let YT = 0; YT < xT.length; YT += 4) {
          const TT = xT[YT + 3];
          this.found.push({
            pos: [xT[YT], xT[YT + 1], xT[YT + 2]],
            mV: TT,
            puffer: this.pufferList[this.pufferIndexById[TT] - 1]
          })
        }
        this.scanRow = NT, 325 === NT && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(TT, wT) {
        const NT = this.sources.length;
        if (0 !== NT) {
          this.budget = Math.min(this.budget + Math.min(NT / 1.2, 12) * wT, 2);
          for (let wT = 0; wT < NT && this.budget >= 1; wT++) {
            const wT = this.sources[this.cursor % NT];
            this.cursor = (this.cursor + 1) % NT, TT.getBlockId(wT.pos[0], wT.pos[1], wT.pos[2]) === wT.mV && (wT.puffer.puff(TT, wT.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const YF = {
        ...tB([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      GF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function oF(TT) {
      return 0 === TT.spots.length ? 0 : Math.min(1 * TT.level, 4)
    }

    function VF(TT) {
      return 0 === TT.glass.length ? 0 : Math.min(.75 * TT.level, 3)
    }

    function hF(TT) {
      return `${TT.ctrl.join(",")}:${TT.rot}:${TT.cu},${TT.cv}:${TT.w},${TT.h},${TT.d}`
    }

    function mF(TT, wT) {
      const NT = wT.w - 2,
        dT = wT.h - 2,
        yT = wT.d - 2,
        rT = [];
      for (let xT = 0; xT < NT * dT * yT; xT++) {
        const YT = xT % NT,
          GT = Math.floor(xT / NT) % yT,
          oT = Math.floor(xT / (NT * yT));
        if (YT > 0 && YT < NT - 1 && GT > 0 && GT < yT - 1 && oT > 0 && oT < dT - 1) continue;
        const VT = pN(wT, ON(wT, xT)),
          hT = GB(TT, VT);
        if (null !== hT && "Fuel Rod" === uN(hT))
          for (const wT of GF) {
            const NT = [VT[0] + wT[0], VT[1] + wT[1], VT[2] + wT[2]];
            BF(TT, NT) && rT.push(FF(NT, wT))
          }
      }
      return rT
    }

    function WF(TT, wT) {
      const {
        lo: NT,
        hi: dT
      } = oG(wT), yT = [];
      for (let rT = NT[0]; rT < dT[0]; rT++)
        for (let wT = NT[1]; wT < dT[1]; wT++) {
          const xT = rT === NT[0] || rT === dT[0] - 1 || wT === NT[1] || wT === dT[1] - 1 ? 1 : Math.max(1, dT[2] - 1 - NT[2]);
          for (let YT = NT[2]; YT < dT[2]; YT += xT) {
            const xT = [rT, wT, YT];
            if (!BF(TT, xT)) continue;
            const GT = rT === NT[0] ? GF[1] : rT === dT[0] - 1 ? GF[0] : YT === NT[2] ? GF[5] : YT === dT[2] - 1 ? GF[4] : wT === NT[1] ? GF[3] : GF[2];
            yT.push(FF(xT, GT))
          }
        }
      return yT
    }

    function BF(TT, wT) {
      const NT = GB(TT, wT);
      return null !== NT && "Reactor Glass" === uN(NT)
    }

    function FF(TT, wT) {
      return [
        [TT[0] + .5 + .55 * wT[0], TT[1] + .5 + .55 * wT[1], TT[2] + .5 + .55 * wT[2]],
        [0 === wT[0] ? .4 : .02, 0 === wT[1] ? .4 : .02, 0 === wT[2] ? .4 : .02]
      ]
    }
    class RF {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(TT, wT, NT, dT) {
        const yT = [],
          rT = new Set;
        for (const oT of wT) {
          var xT, YT, GT;
          const {
            box: wT
          } = oT;
          if ("reactor" !== oT.kind || oT.level <= 0 || (wT.ctrl[0] - NT[0]) ** 2 + (wT.ctrl[1] - NT[1]) ** 2 + (wT.ctrl[2] - NT[2]) ** 2 > 576) continue;
          const VT = hF(wT);
          rT.add(VT);
          let hT = this.spots.get(VT);
          if ((!hT || dT - hT.at > 3e3) && (hT = {
              at: dT,
              spots: mF(TT, wT),
              glass: WF(TT, wT)
            }, this.spots.set(VT, hT)), 0 === hT.spots.length && 0 === hT.glass.length) continue;
          const mT = this.sparking.find((TT => TT.key === VT));
          yT.push({
            key: VT,
            level: oT.level,
            spots: hT.spots,
            glass: hT.glass,
            budget: null !== (xT = null === mT || void 0 === mT ? void 0 : mT.budget) && void 0 !== xT ? xT : 0,
            cursor: null !== (YT = null === mT || void 0 === mT ? void 0 : mT.cursor) && void 0 !== YT ? YT : 0,
            glassBudget: null !== (GT = null === mT || void 0 === mT ? void 0 : mT.glassBudget) && void 0 !== GT ? GT : 0
          })
        }
        for (const oT of this.spots.keys()) rT.has(oT) || this.spots.delete(oT);
        this.sparking = yT
      }
      emit(TT, wT, NT) {
        var dT;
        if (0 === this.sparking.length || !TT.particlesEnabled() || NT === this.lastFrame) return;
        this.lastFrame = NT;
        let yT = 0,
          rT = 0;
        for (const BT of this.sparking) yT += oF(BT), rT += VF(BT);
        const xT = yT > 8 ? 8 / yT : 1,
          YT = rT > 6 ? 6 / rT : 1;
        let GT, oT = null,
          VT = null;
        for (const BT of this.sparking) BT.budget = Math.min(BT.budget + oF(BT) * xT * wT, 2), BT.budget >= 1 && (!oT || BT.budget > oT.budget) && (oT = BT), BT.glassBudget = Math.min(BT.glassBudget + VF(BT) * YT * wT, 2), BT.glassBudget >= 1 && (!VT || BT.glassBudget > VT.glassBudget) && (VT = BT);
        if (oT) oT.budget--, GT = oT.spots[oT.cursor++ % oT.spots.length];
        else {
          if (!VT) return;
          VT.glassBudget--, GT = VT.glass[Math.floor(Math.random() * VT.glass.length)]
        }
        const [hT, mT] = GT, WT = null !== (dT = this.emitter) && void 0 !== dT ? dT : this.create(TT, hT, mT);
        WT.moveTo(hT, mT), WT.emit(YF.count)
      }
      dispose() {
        var TT;
        null === (TT = this.emitter) || void 0 === TT || TT.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(TT, wT, NT) {
        const dT = Math.ceil(14 * YF.count * YF.life[1]) + YF.count;
        return this.emitter = TT.createParticles(yF(YF, dT), {
          pos: wT,
          half: NT
        }), this.emitter
      }
    }
    const SF = [2, 3.2],
      AF = 1 / 3,
      DF = 1 / .6,
      MF = {
        texture: NF,
        capacity: Math.ceil(18 * SF[1]) + 4,
        minLifeTime: SF[0] / DF,
        maxLifeTime: SF[1] / DF,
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
        blendMode: mY.g.Standard
      };
    class uF {
      constructor(TT) {
        this.plans = TT, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new RF, this.frame = 0, this.outline = new OB(TT)
      }
      onAfterRender(TT, wT, NT) {
        const dT = performance.now(),
          yT = 0 === this.lastMs ? 0 : Math.min(dT - this.lastMs, 250) / 1e3;
        if (this.lastMs = dT, this.outline.fade(TT, dT), this.puff(TT, yT, NT), this.sparks.emit(TT, yT, this.frame++), dT - this.lastCheckMs < 150) return;
        this.lastCheckMs = dT;
        const rT = this.plans.all().filter((TT => TT.formed && fF(TT.box.ctrl, NT) <= 4096));
        this.plumes = rT.filter((TT => "reactor" === TT.kind && TT.level > 0)).map((TT => ({
          box: TT.box,
          level: TT.level
        }))), this.updateHums(TT, wT, rT, NT), this.sparks.update(TT, rT, NT, dT), this.chimeFormed(TT, wT, rT, dT)
      }
      dispose(TT) {
        var wT;
        this.outline.dispose(TT), null === (wT = this.steam) || void 0 === wT || wT.dispose(), this.steam = null, this.sparks.dispose();
        for (const NT of this.hums.values()) NT.stop();
        this.hums.clear()
      }
      chimeFormed(TT, wT, NT, dT) {
        const yT = this.outline.check(TT, NT, dT);
        yT && TT.playSound(wT, "exp_levelup", .6, 1, {
          vT: [yT.box.ctrl[0] + .5, yT.box.ctrl[1], yT.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(TT, wT, NT) {
        const dT = this.plumes;
        if (0 === dT.length || !TT.particlesEnabled()) return void(this.plumeBudget = 0);
        const yT = dT.reduce(((TT, wT) => TT + 3 * wT.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + yT * wT, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let rT = this.plumeCursor % (yT / 3);
        this.plumeCursor++;
        let xT = dT[0];
        for (const hT of dT) {
          if (rT < hT.level) {
            xT = hT;
            break
          }
          rT -= hT.level
        }
        const {
          lo: YT,
          hi: GT
        } = oG(xT.box);
        if (function(TT, wT, NT) {
            const dT = Math.max(TT[0] - NT[0], 0, NT[0] - wT[0]),
              yT = Math.max(TT[2] - NT[2], 0, NT[2] - wT[2]);
            return Math.hypot(dT, NT[1] - wT[1], yT)
          }(YT, GT, NT) < 6 && Math.random() > AF) return;
        const oT = [(YT[0] + GT[0]) / 2, GT[1] + .05, (YT[2] + GT[2]) / 2],
          VT = [(GT[0] - YT[0]) / 2 - .5, .05, (GT[2] - YT[2]) / 2 - .5];
        this.steam ??= TT.createParticles(MF, {
          pos: oT,
          half: VT
        }), this.steam.moveTo(oT, VT), this.steam.emit(1)
      }
      updateHums(TT, wT, NT, dT) {
        const yT = new Map;
        for (const xT of NT) "reactor" === xT.kind && xT.level > 0 && fF(xT.box.ctrl, dT) <= 576 && yT.set(`${rT=xT.box.ctrl,`${rT[0]},${rT[1]},${rT[2]}`}:${xT.level}`, xT);
        var rT;
        for (const [xT, YT] of this.hums) yT.has(xT) || (YT.stop(), this.hums.delete(xT));
        for (const [xT, YT] of yT) {
          if (this.hums.has(xT)) continue;
          const {
            lo: NT,
            hi: dT
          } = oG(YT.box), yT = [(NT[0] + dT[0]) / 2, NT[1], (NT[2] + dT[2]) / 2], rT = TT.playSound(wT, "rocketEngineLoop", .08 + .06 * YT.level, .55, {
            vT: yT,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          rT && this.hums.set(xT, rT)
        }
      }
    }

    function fF(TT, wT) {
      return (TT[0] - wT[0]) ** 2 + (TT[1] - wT[1]) ** 2 + (TT[2] - wT[2]) ** 2
    }
    class kF {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Sm(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const dT = [TT.baf2BombAt[0], TT.baf2BombAt[1], TT.baf2BombAt[2]],
          yT = TT.baf2BombR;
        if (TT.baf2BombBoom) {
          const TT = Math.hypot(wT[0] - dT[0], wT[1] - dT[1], wT[2] - dT[2]);
          this.Xh({
            fuse: null,
            blast: {
              at: dT,
              r: yT,
              receivedAt: NT,
              distance: TT,
              flash: TT <= 3 * yT
            }
          })
        } else this.Xh({
          ...this.snapshot,
          fuse: TT.baf2BombMs > 0 ? {
            at: dT,
            r: yT,
            endsAt: NT + TT.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Xh(TT) {
        this.snapshot = TT;
        for (const wT of this.listeners) wT()
      }
    }
    const XF = (0, dT.memo)((function(TT) {
      var wT;
      let {
        store: NT
      } = TT;
      const {
        t: yT
      } = (0, By.G)(), [rT, xT] = (0, dT.useState)((() => NT.get())), [YT, GT] = (0, dT.useState)((() => performance.now()));
      (0, dT.useEffect)((() => (xT(NT.get()), NT.subscribe((() => {
        xT(NT.get()), GT(performance.now())
      })))), [NT]);
      const {
        fuse: oT,
        blast: VT
      } = rT;
      (0, dT.useEffect)((() => {
        if (!oT) return;
        const TT = setInterval((() => {
          GT(performance.now())
        }), 250);
        return () => {
          clearInterval(TT)
        }
      }), [oT]);
      const [hT, mT] = (0, dT.useState)(!1);
      (0, dT.useEffect)((() => {
        if (null === VT || void 0 === VT || !VT.flash) return;
        mT(!0);
        const TT = setTimeout((() => {
          mT(!1)
        }), 2500);
        return () => {
          clearTimeout(TT)
        }
      }), [VT]);
      const WT = oT ? function(TT, wT) {
        return TT.endsAt <= wT ? 0 : Math.ceil((TT.endsAt - wT) / 1e3)
      }(oT, YT) : 0;
      return (0, Gr.jsxs)(Gr.Fragment, {
        children: [WT > 0 && (0, Gr.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: yT("buildAFactory2Game:bombCountdown", {
            amount: String(WT),
            radius: String(null !== (wT = null === oT || void 0 === oT ? void 0 : oT.r) && void 0 !== wT ? wT : 0)
          })
        }), hT && (0, Gr.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function UF(TT) {
      const wT = Math.min(4, Math.max(1, TT / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * TT / 4)),
        capSpread: Math.min(5 * TT / 8, 24 * wT),
        capThick: 6 * wT,
        stemHalfWidth: 3 * wT,
        puffScale: wT
      }
    }
    class lF {
      constructor() {
        this.held = !1
      }
      hold(TT) {
        TT.getCameraFar() < 1e3 && (TT.setCameraFar(1e3), this.held = !0)
      }
      release(TT) {
        this.held && (this.held = !1, TT.setCameraFar(null))
      }
    }
    const bF = 1 / .6,
      gF = [.2, .1, .2],
      eF = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      LF = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: mY.g.Standard,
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
      EF = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: mY.g.Standard,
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
      iF = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: mY.g.Standard,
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
      cF = {
        texture: NF,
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
        blendMode: mY.g.Add
      };
    class KF {
      constructor(TT) {
        this.store = TT, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new lF, this.timers = []
      }
      onAfterRender(TT, wT) {
        const NT = performance.now(),
          dT = 0 === this.lastMs ? 0 : Math.min(NT - this.lastMs, 250) / 1e3;
        this.lastMs = NT;
        const {
          fuse: yT,
          blast: rT
        } = this.store.get();
        null !== rT && rT !== this.shownBlast && (this.shownBlast = rT, this.startBlast(TT, wT, rT, NT));
        const xT = TT.particlesEnabled();
        null !== yT && yT.endsAt > NT && xT ? this.emitBeacon(TT, yT, dT, NT) : this.beaconBudget = 0, null !== this.cloud && (NT - this.cloud.startMs > 33e3 ? this.disposeCloud(TT) : (this.far.hold(TT), xT && this.emitCloud(TT, dT, NT)))
      }
      dispose(TT) {
        var wT;
        null === (wT = this.beacon) || void 0 === wT || wT.dispose(), this.beacon = null, this.disposeCloud(TT);
        for (const NT of this.timers) clearTimeout(NT);
        this.timers.length = 0
      }
      emitBeacon(TT, wT, NT, dT) {
        const yT = wT.endsAt - dT < 5e3 ? 350 : 1e3,
          rT = .5 + .5 * Math.sin(2 * Math.PI * dT / yT);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * rT * NT, 4), this.beaconBudget < 1) return;
        const xT = Math.floor(this.beaconBudget);
        this.beaconBudget -= xT;
        const [YT, GT, oT] = wT.at, VT = [YT + .5, GT + 1.1, oT + .5];
        this.beacon ??= TT.createParticles(cF, {
          pos: VT,
          half: gF
        }), this.beacon.moveTo(VT), this.beacon.emit(xT)
      }
      startBlast(TT, wT, NT, dT) {
        var yT;
        null === (yT = this.beacon) || void 0 === yT || yT.dispose(), this.beacon = null, this.disposeCloud(TT);
        const rT = (0, VY.isMobile)() ? .5 : 1;
        this.streams = [LF, EF, iF].map((TT => {
          const wT = Math.round(TT.count * rT);
          return {
            spec: TT,
            particles: null,
            rate: wT / ((TT.toMs - TT.fromMs) / 1e3),
            budget: 0,
            left: wT
          }
        })), this.cloud = {
          blast: NT,
          startMs: dT
        };
        const xT = Math.max(.25, 1 - NT.distance / (6 * NT.r)),
          YT = NT.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [NT, dT, yT] of eF) PF(TT, wT, NT, xT * dT, yT)
        }), YT))
      }
      emitCloud(TT, wT, NT) {
        const {
          blast: dT,
          startMs: yT
        } = this.cloud, rT = NT - yT, [xT, YT, GT] = dT.at, oT = UF(dT.r);
        for (const VT of this.streams) {
          const {
            spec: NT
          } = VT;
          if (VT.left <= 0 || rT < NT.fromMs) continue;
          VT.budget += VT.rate * wT;
          const yT = Math.min(Math.floor(VT.budget), VT.left);
          if (yT < 1) continue;
          VT.budget -= yT, VT.left -= yT;
          const hT = VT.particles ??= this.createStream(TT, NT, dT);
          if (NT === LF) {
            const TT = oT.stemHalfWidth;
            hT.moveTo([xT, YT + 1, GT], [TT, 1, TT])
          } else if (NT === EF) {
            const TT = oT.capSpread * Math.min(1, (rT - NT.fromMs) / 3e3),
              wT = Math.sqrt(Math.random()),
              dT = 2 * Math.random() * Math.PI,
              yT = Math.cos(dT) * wT,
              VT = Math.sin(dT) * wT,
              mT = xT + yT * TT,
              WT = GT + VT * TT,
              BT = oT.capThick,
              FT = YT + oT.capHeight + BT * (1 - wT * wT) * 2;
            hT.setDirections([.7 * yT, .05, .7 * VT], [yT, .2, VT]), hT.moveTo([mT, FT, WT], [BT, BT, BT])
          } else {
            this.ringAngle += 2.39996;
            const TT = Math.cos(this.ringAngle),
              wT = Math.sin(this.ringAngle);
            hT.setDirections([TT, .05, wT], [TT, .1, wT]), hT.moveTo([xT + 2 * TT, YT + .5, GT + 2 * wT], [0, .5, 0])
          }
          hT.emit(yT)
        }
      }
      createStream(TT, wT, NT) {
        const {
          r: dT
        } = NT, yT = Math.max(wT.life[0], dT / 25), rT = wT === iF ? [.9 * yT, yT] : wT.life, xT = UF(dT), YT = wT === iF ? 1 : xT.puffScale, GT = {
          texture: NF,
          capacity: wT.count + 4,
          minLifeTime: rT[0] / bF,
          maxLifeTime: rT[1] / bF,
          minSize: wT.size[0] * YT,
          maxSize: wT.size[1] * YT,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, wT.gravity * bF * bF, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: wT.from[0],
            maxColor: wT.from[1]
          }, {
            timeFraction: .6,
            minColor: jF(wT.from[0], wT.to[0]),
            maxColor: jF(wT.from[1], wT.to[1])
          }, {
            timeFraction: 1,
            minColor: wT.to[0],
            maxColor: wT.to[1]
          }],
          blendMode: wT.blend
        };
        if (wT === LF) {
          const TT = xT.capHeight / ((rT[0] + rT[1]) / 2);
          GT.minEmitPower = .9 * TT * bF, GT.maxEmitPower = 1.05 * TT * bF, GT.dir1 = [-.1, 1, -.1], GT.dir2 = [.1, 1, .1]
        } else wT === EF ? (GT.minEmitPower = 1.2, GT.maxEmitPower = 2, GT.dir1 = [-1, .05, -1], GT.dir2 = [1, .2, 1]) : (GT.minEmitPower = 39.583333333333336, GT.maxEmitPower = 41.66666666666667, GT.dir1 = [1, 0, 0], GT.dir2 = [1, 0, 0]);
        return TT.createParticles(GT, {
          pos: NT.at
        })
      }
      disposeCloud(TT) {
        for (const NT of this.streams) {
          var wT;
          null === (wT = NT.particles) || void 0 === wT || wT.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(TT)
      }
    }

    function jF(TT, wT) {
      return [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2, .75 * TT[3]]
    }

    function PF(TT, wT, NT, dT, yT) {
      try {
        TT.playSound(wT, NT, dT, yT)
      } catch (rT) {
        console.error(rT)
      }
    }
    const qF = {
        capacity: 720,
        perS: 100
      },
      zF = {
        capacity: 320,
        perS: 44
      };
    class sF {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(TT, wT) {
        this.zone = {
          centre: [...TT.centre],
          r: TT.r,
          band: TT.band ? [TT.band[0], TT.band[1]] : void 0
        }, this.endsAt = wT
      }
      stop() {
        this.zone = null
      }
      Sm(TT, wT) {
        const {
          baf2FalloutMs: NT,
          baf2FalloutAt: dT,
          baf2FalloutR: yT,
          baf2FalloutY: rT
        } = TT;
        NT > 0 && dT && void 0 !== yT ? this.start({
          centre: dT,
          r: yT,
          band: rT
        }, wT + NT) : this.stop()
      }
      perS(TT, wT, NT) {
        const dT = this.zone;
        if (!dT) return 0;
        const yT = this.endsAt - TT;
        return yT <= 0 ? (this.zone = null, 0) : dT.band && (wT[1] < dT.band[0] || wT[1] > dT.band[1]) || Math.hypot(wT[0] - dT.centre[0], wT[2] - dT.centre[2]) > dT.r ? 0 : NT.perS * Math.min(1, yT / 5e3)
      }
    }
    const aF = [5, 7],
      pF = [24, 8, 24],
      nF = .5,
      vF = 1 / .6,
      JF = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class OF {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, VY.isMobile)();
        this.state = new sF, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(TT) {
          return TT ? zF : qF
        }(TT)
      }
      startFallout(TT, wT) {
        this.state.start(TT, wT)
      }
      stopFallout() {
        this.state.stop()
      }
      Sm(TT) {
        this.state.Sm(TT, performance.now())
      }
      onAfterRender(TT, wT) {
        var NT;
        const dT = performance.now(),
          yT = 0 === this.lastMs ? 0 : Math.min(dT - this.lastMs, 250) / 1e3;
        this.lastMs = dT;
        const rT = this.state.perS(dT, wT, this.tier);
        if (rT <= 0 || !TT.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + rT * yT, rT / 4);
        const xT = Math.floor(this.budget);
        if (xT < 1) return;
        this.budget -= xT;
        const YT = this.at;
        YT[0] = wT[0], YT[1] = wT[1] + 12, YT[2] = wT[2];
        const GT = null !== (NT = this.systems) && void 0 !== NT ? NT : this.create(TT, YT),
          oT = this.amounts;
        oT[0] = 0, oT[1] = 0;
        for (let VT = 0; VT < xT; VT++) oT[Math.random() < .3 ? 1 : 0]++;
        for (let VT = 0; VT < GT.length; VT++) oT[VT] > 0 && (GT[VT].moveTo(YT, pF), GT[VT].emit(oT[VT]))
      }
      dispose() {
        for (const wT of null !== (TT = this.systems) && void 0 !== TT ? TT : []) {
          var TT;
          wT.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(TT, wT) {
        return this.systems = JF.map((NT => {
          let {
            rgba: [dT, yT, rT, xT],
            share: YT
          } = NT;
          const GT = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * YT),
            minLifeTime: aF[0] / vF,
            maxLifeTime: aF[1] / vF,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [nF, -1, nF],
            colorGradients: [{
              timeFraction: 0,
              minColor: [dT, yT, rT, 0]
            }, {
              timeFraction: .15,
              minColor: [dT, yT, rT, xT]
            }, {
              timeFraction: .8,
              minColor: [dT, yT, rT, xT]
            }, {
              timeFraction: 1,
              minColor: [dT, yT, rT, 0]
            }],
            blendMode: mY.g.Standard
          };
          return TT.createParticles(GT, {
            pos: wT,
            half: pF
          })
        })), this.systems
      }
    }
    const CF = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function ZF(TT) {
      const wT = /\|rot(\d)/.exec(TT);
      return CF[wT ? Number(wT[1]) : 1]
    }
    var IF = NT(718),
      tF = NT(43252);
    const QF = new Set(IF.m);

    function HF(TT) {
      if (-2 !== TT.count) return null;
      const wT = tT(TT.item);
      return null !== wT && QF.has(wT) ? wT : null
    }

    function TR(TT) {
      const {
        width: wT,
        height: NT
      } = (0, tF.e)(TT).hitBoxDimensions;
      return .55 / Math.max(wT, NT)
    }

    function wR(TT, wT, NT) {
      if (!NT) return !1;
      const dT = TT[0] + .5 - wT[0],
        yT = TT[1] + .5 - wT[1],
        rT = TT[2] + .5 - wT[2];
      return dT * dT + yT * yT + rT * rT <= 576
    }

    function NR(TT, wT) {
      return Math.atan2(TT[0], TT[2]) + Math.PI + wT
    }

    function dR(TT, wT) {
      const NT = 2 * Math.PI;
      return (TT + NT * wT / 1e4) % NT
    }
    class yR {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = TT, this.now = wT, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = TT.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(TT, wT) {
        if (0 === this.farms.size) return;
        const NT = this.now(),
          dT = Number.isNaN(this.frameMs) ? 0 : Math.min(NT - this.frameMs, 100);
        this.frameMs = NT, NT - this.checkedMs >= 1e3 && (this.checkedMs = NT, this.check(TT, wT));
        for (const yT of this.farms.values()) yT.shown && yT.running && null !== yT.model && dT > 0 && (yT.spin = dR(yT.spin, dT), yT.model.setPose(yT.feet, NR(yT.front, yT.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const TT of this.farms.values()) this.drop(TT);
        this.farms.clear()
      }
      sync() {
        const TT = new Set;
        for (const wT of this.labels.list()) {
          const NT = HF(wT);
          if (null === NT) continue;
          TT.add(wT.key);
          const dT = this.farms.get(wT.key);
          if ((null === dT || void 0 === dT ? void 0 : dT.mob) === NT) continue;
          dT && this.drop(dT);
          const [yT, rT, xT] = wT.pos;
          this.farms.set(wT.key, {
            pos: wT.pos,
            feet: [yT + .5, rT + 1, xT + .5],
            mob: NT,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [wT, NT] of this.farms) TT.has(wT) || (this.drop(NT), this.farms.delete(wT));
        this.checkedMs = -1 / 0
      }
      check(TT, wT) {
        for (const NT of this.farms.values()) {
          const [dT, yT, rT] = NT.pos, xT = GB(TT, NT.pos);
          null !== xT && uN(xT) === nT && wR(NT.pos, wT, "Air" === GB(TT, [dT, yT + 1, rT])) ? (NT.running = xT.endsWith("|Running"), NT.front = ZF(xT), null === NT.model && (NT.model = TT.createMobModel(NT.mob, TR(NT.mob)), null === NT.model) || (NT.model.setPose(NT.feet, NR(NT.front, NT.spin)), NT.shown || (NT.model.setVisible(!0), NT.shown = !0))) : (NT.shown && null !== NT.model && NT.model.setVisible(!1), NT.shown = !1)
        }
      }
      drop(TT) {
        var wT;
        null === (wT = TT.model) || void 0 === wT || wT.dispose(), TT.model = null, TT.shown = !1
      }
    }
    class rR {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(TT) {
        var wT;
        this.island = TT.baf2ColIsland, this.islandSite = (wT = TT.baf2ColSite) && 8 === wT.length ? {
          spawnXZ: [wT[0], wT[1]],
          coreXZ: [wT[2], wT[3]],
          minXZ: [wT[4], wT[5]],
          maxXZ: [wT[6], wT[7]]
        } : null, this.views = TT.baf2ColList.map((TT => ({
          entry: Vw(TT)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(TT) {
        this.status = TT, this.emit()
      }
      onOpen(TT) {
        this.openHeld = TT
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
        return this.views.map((TT => TT.entry))
      }
      entryAtRoot(TT) {
        var wT;
        return null === (wT = this.views.find((wT => {
          let {
            entry: NT
          } = wT;
          return NT.focus[0] === TT[0] && NT.focus[1] === TT[1] + 1 && NT.focus[2] === TT[2]
        }))) || void 0 === wT ? void 0 : wT.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(TT, wT) {
        return BG(this.entries(), TT, wT)
      }
      lookSource() {
        return {
          handles: TT => dd(TT) >= 0 || yd(TT),
          line: (TT, wT) => this.lookLine(TT, wT),
          version: () => this.beamsVersion
        }
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const TT of this.listeners) TT()
      }
    }
    const xR = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((TT => TT / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((TT => [TT, TT + 1, TT + 2, TT, TT + 2, TT + 3]))
    };

    function YR(TT, wT, NT, dT, yT, rT, xT) {
      let YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const GT = Math.cos(YT),
        oT = Math.sin(YT),
        VT = TT.positions.length / 3,
        {
          positions: hT,
          indices: mT
        } = xR;
      for (let WT = 0; WT < hT.length; WT += 3) {
        const YT = hT[WT] * yT,
          VT = hT[WT + 2] * xT;
        TT.positions.push(wT + YT * GT + VT * oT, NT + hT[WT + 1] * rT, dT - YT * oT + VT * GT)
      }
      for (const WT of mT) TT.indices.push(VT + WT)
    }

    function GR(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return wT < 1 ? {
        rgb: TT,
        alpha: wT
      } : {
        rgb: TT,
        alpha: 1,
        opaque: !0
      }
    }
    class oR {
      constructor(TT, wT) {
        this.style = TT, this.perSource = wT, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(TT) {
        this.sources = TT, 0 === TT.length && (this.budget = 0)
      }
      wm(TT, wT, NT) {
        const dT = this.sources.length;
        if (0 !== dT) {
          var yT, rT;
          this.budget = Math.min(this.budget + (yT = dT, rT = this.perSource, Math.min(yT * rT, gG) * wT), 2);
          for (let wT = 0; wT < dT && this.budget >= 1; wT++) {
            const wT = this.sources[this.cursor % dT];
            this.cursor = (this.cursor + 1) % dT;
            if (!(Math.max(Math.abs(wT.x - NT[0]), Math.abs(wT.y - NT[1]), Math.abs(wT.z - NT[2])) > 32)) return this.puff(TT, wT), void this.budget--
          }
        }
      }
      dispose() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.dispose(), this.particles = null, this.sources = []
      }
      puff(TT, wT) {
        let {
          x: NT,
          y: dT,
          z: yT,
          h: rT,
          faces: xT
        } = wT;
        const YT = function(TT, wT, NT, dT, yT) {
            const [rT, xT, YT] = yT[Math.floor(Math.random() * yT.length)], GT = .04, oT = (TT, wT, NT) => TT > 0 ? wT + NT + GT : TT < 0 ? wT - GT : wT + .1, VT = (TT, wT, NT) => TT > 0 ? wT + NT + GT : TT < 0 ? wT - GT : wT + NT - .1, hT = [oT(rT, TT, 1), oT(xT, wT, dT), oT(YT, NT, 1)], mT = [VT(rT, TT, 1), VT(xT, wT, dT), VT(YT, NT, 1)];
            return {
              pos: [(hT[0] + mT[0]) / 2, (hT[1] + mT[1]) / 2, (hT[2] + mT[2]) / 2],
              half: [(mT[0] - hT[0]) / 2, (mT[1] - hT[1]) / 2, (mT[2] - hT[2]) / 2],
              out: [rT, xT, YT]
            }
          }(NT, dT, yT, rT, xT),
          {
            style: GT
          } = this,
          oT = this.particles ??= TT.createParticles(yF(GT, Math.ceil(GT.count * gG * GT.life[1]) + 4), YT);
        oT.moveTo(YT.pos, YT.half);
        const [VT, hT, mT] = YT.out, WT = GT.spread;
        oT.setDirections([VT - WT, .6 + hT, mT - WT], [VT + WT, 1 + hT, mT + WT]), oT.emit(GT.count)
      }
    }
    const VR = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class hR {
      constructor() {
        this.green = new oR(LG.green, lG), this.pink = new oR(LG.pink, bG), this.colliders = [], this.lastMs = 0
      }
      setSources(TT) {
        this.colliders = TT;
        const wT = [],
          NT = [];
        for (const dT of TT) {
          const [TT, yT, rT] = dT.focus;
          wT.push({
            x: TT,
            y: yT - 1,
            z: rT,
            h: 2,
            faces: VR
          });
          for (let wT = 0; wT < 4; wT++) {
            if (!dT.live[wT]) continue;
            const [TT, yT, rT] = Yd(dT.focus, wT, tN.LASER_D), [xT, , YT] = xd[wT], GT = VR.filter((TT => TT[0] !== xT || TT[2] !== YT || 0 !== TT[1]));
            NT.push({
              x: TT,
              y: yT,
              z: rT,
              h: 1,
              faces: GT
            })
          }
        }
        this.green.setSources(wT), this.pink.setSources(NT)
      }
      onAfterRender(TT) {
        const wT = performance.now(),
          NT = 0 === this.lastMs ? 0 : Math.min(wT - this.lastMs, 250) / 1e3;
        if (this.lastMs = wT, 0 === this.colliders.length || !TT.particlesEnabled()) return;
        const dT = TT.getCameraPosition();
        this.green.wm(TT, NT, dT), this.pink.wm(TT, NT, dT)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const mR = 1.04,
      WR = GR([1, 120 / 255, 220 / 255]),
      BR = GR([1, .25, .25], .35);
    class FR {
      constructor(TT) {
        this.store = TT, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new hR
      }
      onAfterRender(TT) {
        this.store.version() !== this.builtVersion && this.rebuild(TT);
        const wT = performance.now();
        for (const NT of this.beams) {
          const dT = 1 + .35 * Math.sin(wT / 700 * Math.PI * 2 + NT.phase);
          TT.setGameMesh(NT.mesh, {
            scale: [NT.alongX ? 1 : dT, dT, NT.alongX ? dT : 1]
          })
        }
        this.glow.onAfterRender(TT)
      }
      dispose(TT) {
        this.clear(TT), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(TT) {
        this.clear(TT), this.builtVersion = this.store.version();
        const wT = [];
        for (const {
            entry: NT
          }
          of this.store.colliders()) NT.on && NT.live.some(Boolean) && (this.addBeams(TT, NT), wT.push(NT)), NT.blockers.length > 0 && this.addMarkers(TT, NT);
        this.glow.setSources(wT)
      }
      addBeams(TT, wT) {
        const [NT, dT, yT] = wT.focus, rT = UG - .25, xT = (.25 + UG) / 2;
        for (let YT = 0; YT < 4; YT++) {
          if (!wT.live[YT]) continue;
          const [GT, , oT] = xd[YT], VT = 0 !== GT, hT = {
            positions: [],
            indices: []
          };
          YR(hT, 0, 0, 0, VT ? rT : .2, .2, VT ? .2 : rT);
          const mT = [NT + .5 + GT * xT, dT + .5, yT + .5 + oT * xT],
            WT = TT.createGameMesh(hT, WR, mT);
          this.meshes.push(WT), this.beams.push({
            mesh: WT,
            alongX: VT,
            phase: YT * Math.PI / 2
          })
        }
      }
      addMarkers(TT, wT) {
        const NT = wT.blockers[0],
          dT = {
            positions: [],
            indices: []
          };
        for (const [yT, rT, xT] of wT.blockers) YR(dT, yT - NT[0] + .5, rT - NT[1] + .5, xT - NT[2] + .5, mR, mR, mR);
        this.meshes.push(TT.createGameMesh(dT, BR, NT))
      }
      clear(TT) {
        for (const wT of this.meshes) TT.disposeGameMesh(wT);
        this.meshes = [], this.beams = []
      }
    }
    const RR = [.56, .83, 1],
      SR = [1, .73, .08],
      AR = [1, .25, .25],
      DR = [.85, .85, .85],
      MR = [.3, .45, .6];

    function uR(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const xT = yT / 2,
        YT = yT + rT;
      for (const GT of [-xT, xT])
        for (const yT of [-xT, xT]) YR(TT, wT, NT + GT, dT + yT, YT, rT, rT), YR(TT, wT + GT, NT, dT + yT, rT, YT, rT), YR(TT, wT + GT, NT + yT, dT, rT, rT, YT)
    }

    function fR(TT) {
      return wT => TT.isBlockInLoadedChunk(wT[0], wT[1], wT[2]) && 0 === TT.getBlockId(wT[0], wT[1], wT[2])
    }

    function kR(TT) {
      return TT.map((TT => {
        let {
          free: wT,
          blocked: NT,
          gaps: dT,
          supports: yT
        } = TT;
        return `${wT.join(";")}|${NT.join(";")}|${dT.join(";")}|${yT.join(";")}`
      })).join("/")
    }

    function XR(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const rT = wT[0],
        xT = {
          positions: [],
          indices: []
        };
      for (const [YT, GT, oT] of wT) uR(xT, YT - rT[0] + .5, GT - rT[1] + .5, oT - rT[2] + .5, dT, yT);
      return TT.createGameMesh(xT, NT, rT)
    }
    class UR {
      constructor(TT) {
        this.store = TT, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(TT, wT, NT) {
        var dT;
        const yT = null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name;
        if (yT !== HN && yT !== QN) return void("" !== this.shownKey && this.show(TT, "", []));
        const rT = performance.now();
        if (rT - this.lastCheckMs >= 200 && (this.lastCheckMs = rT, yT === HN ? this.check(TT, NT) : this.preview(TT, NT)), this.pulses.length > 0) {
          const wT = 1 + .12 * Math.sin(rT / 1e3 * 1.25 * Math.PI * 2),
            NT = [wT, wT, wT];
          for (const dT of this.pulses) TT.setGameMesh(dT, {
            scale: NT
          })
        }
      }
      dispose(TT) {
        this.clear(TT), this.shownKey = ""
      }
      check(TT, wT) {
        const NT = fR(TT),
          dT = [];
        for (const {
            entry: rT
          }
          of this.store.colliders()) {
          rT.focus.every(((TT, NT) => Math.abs(TT + .5 - wT[NT]) <= tN.GHOST_REACH)) && dT.push(XG(rT, NT))
        }
        const yT = kR(dT);
        yT !== this.shownKey && this.show(TT, yT, dT)
      }
      preview(TT, wT) {
        const NT = TT.getTargetedBlock(),
          dT = NT ? [NT.iW[0], NT.iW[1], NT.iW[2]] : null,
          yT = null !== dT && dT.every(((TT, NT) => Math.abs(TT + .5 - wT[NT]) <= 8)),
          rT = this.store.site(),
          xT = yT && rT ? function(TT, wT, NT) {
            const dT = rd(TT);
            if (!dT.every(wT)) return null;
            const yT = Vd(TT, NT);
            return {
              column: dT,
              spots: XG({
                focus: dT[1],
                lasers: [!1, !1, !1, !1],
                open: yT,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, wT),
              fits: yT.filter(Boolean).length >= tN.MIN_SPOTS
            }
          }(dT, fR(TT), rT) : null,
          YT = xT ? [xT.spots] : [],
          GT = xT ? `preview ${dT.join(",")}|${xT.fits}|${kR(YT)}` : "";
        var oT, VT;
        GT !== this.shownKey && this.show(TT, GT, YT, null !== (oT = null === xT || void 0 === xT ? void 0 : xT.column) && void 0 !== oT ? oT : [], null === (VT = null === xT || void 0 === xT ? void 0 : xT.fits) || void 0 === VT || VT)
      }
      show(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          yT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(TT), this.shownKey = wT, dT.length > 0 && this.meshes.push(XR(TT, dT, GR(yT ? DR : AR)));
        for (const {
            free: rT,
            blocked: xT,
            gaps: YT,
            supports: GT
          }
          of NT) {
          for (const [wT, NT, dT] of rT) {
            const yT = {
              positions: [],
              indices: []
            };
            uR(yT, 0, 0, 0);
            const rT = TT.createGameMesh(yT, GR(RR), [wT + .5, NT + .5, dT + .5]);
            this.meshes.push(rT), this.pulses.push(rT)
          }
          xT.length > 0 && this.meshes.push(XR(TT, xT, GR(SR))), YT.length > 0 && this.meshes.push(XR(TT, YT, GR(AR), 1.06, .07)), GT.length > 0 && this.meshes.push(XR(TT, GT, GR(MR)))
        }
      }
      clear(TT) {
        for (const wT of this.meshes) TT.disposeGameMesh(wT);
        this.meshes = [], this.pulses = []
      }
    }
    class lR {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(TT) {
        if (!TT.baf2TermOpen) return !1;
        TT.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [wT, NT] of TT.baf2TermItems) NT > 0 ? this.stored.set(wT, NT) : this.stored.delete(wT);
        if (TT.baf2TermHeld && (this.held = new Map(TT.baf2TermHeld)), this.pending = this.pending.filter((wT => wT.seq > TT.baf2TermAcked)), this.silos = TT.baf2TermSilos, this.readOnly = TT.baf2TermReadOnly, this.pocket = !0 === TT.baf2TermPocket, TT.baf2TermReset) this.resort();
        else {
          const TT = new Set(this.order);
          for (const wT of this.stored.keys()) TT.has(wT) || this.order.push(wT)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((TT, wT) => this.amount(wT) - this.amount(TT) || TT.localeCompare(wT))), this.changed()
      }
      take(TT, wT) {
        const NT = Yw(TT, this.amount(wT));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: wT,
          amount: NT,
          put: !1
        }), this.recents = [wT, ...this.recents.filter((TT => TT !== wT))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: TT,
          baf2TerminalItem: wT
        }
      }
      put(TT, wT) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: wT,
          amount: Yw(TT, this.heldAmount(wT)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: TT,
          baf2TerminalItem: wT
        }
      }
      putAll() {
        this.seq++;
        for (const TT of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: TT,
          amount: this.heldAmount(TT),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(TT) {
        var wT;
        let NT = null !== (wT = this.stored.get(TT)) && void 0 !== wT ? wT : 0;
        for (const dT of this.pending) dT.item === TT && (NT += dT.put ? dT.amount : -dT.amount);
        return Math.max(0, NT)
      }
      heldAmount(TT) {
        var wT;
        let NT = null !== (wT = this.held.get(TT)) && void 0 !== wT ? wT : 0;
        for (const dT of this.pending) dT.put && dT.item === TT && (NT -= dT.amount);
        return Math.max(0, NT)
      }
      heldItems() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((wT => wT === TT || this.heldAmount(wT) > 0))
      }
      items() {
        return this.order.filter((TT => this.amount(TT) > 0))
      }
      recent() {
        return this.recents.filter((TT => this.amount(TT) > 0))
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
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      changed() {
        this.version++;
        for (const TT of this.listeners) TT()
      }
    }
    var bR = NT(43216);
    const gR = {
      isBlock: TT => void 0 !== bT.i[TT],
      harvestType: TT => {
        var wT;
        return null === (wT = bT.i[TT]) || void 0 === wT ? void 0 : wT.harvestType
      },
      harvestLevel: TT => {
        var wT;
        return null === (wT = bT.i[TT]) || void 0 === wT ? void 0 : wT.harvestLevel
      },
      dropsNothing: TT => {
        var wT;
        return null === (null === (wT = bT.i[TT]) || void 0 === wT ? void 0 : wT.drops)
      },
      displayName: TT => {
        var wT;
        return null === (wT = gx.p[TT]) || void 0 === wT ? void 0 : wT.displayName
      },
      description: TT => {
        var wT;
        return null === (wT = gx.p[TT]) || void 0 === wT ? void 0 : wT.description
      },
      harvests: TT => {
        var wT;
        return null === (wT = gx.p[TT]) || void 0 === wT ? void 0 : wT.harvests
      },
      level: TT => {
        var wT;
        return null === (wT = gx.p[TT]) || void 0 === wT ? void 0 : wT.level
      }
    };

    function eR(TT, wT, NT) {
      return function(TT, wT, NT, dT) {
        var yT, rT;
        const xT = wT.split("|")[0],
          YT = TT.isBlock(wT) ? wT : TT.isBlock(xT) ? xT : null;
        if (null === YT || "rock" !== TT.harvestType(YT) || TT.dropsNothing(YT) && !ld.has(xT)) return null;
        const GT = NT && "rock" === TT.harvests(NT) ? null !== (yT = TT.level(NT)) && void 0 !== yT ? yT : 0 : null,
          oT = null !== (rT = null !== dT && void 0 !== dT ? dT : TT.harvestLevel(YT)) && void 0 !== rT ? rT : 0;
        return (null !== GT ? oT <= GT : 0 === TT.harvestLevel(YT)) ? null : Sd(TT, oT)
      }(gR, TT, wT, NT)
    }

    function LR(TT, wT) {
      return function(TT, wT, NT) {
        if (wT === Rd[0]) return [(0, pT.od)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, pT.y.whiteUiText)];
        const dT = NT.split("|")[0],
          yT = TT.isBlock(dT) ? TT.displayName(dT) : void 0,
          rT = "string" === typeof yT ? yT : yT && "translationKey" in yT ? `$t(${yT.translationKey})` : dT;
        return [(0, pT.od)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: rT
          }
        }, pT.y.whiteUiText), (0, pT.od)({
          translationKey: `item:${(0,pT.Jd)(wT)}`
        }, pT.y.yellowUiText)]
      }(gR, TT, wT)
    }
    const ER = "buildAFactory2Game:";
    const iR = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cR(TT) {
      return TT.endsWith(" Ore")
    }
    const KR = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      jR = [],
      PR = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: KR,
        plan: null,
        atomic: jR
      },
      qR = "buildAFactory2Game:",
      zR = new Set(["Splitter", "Sorting Gate"]),
      sR = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class aR {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = TT, this.planAt = wT, this.tierOf = NT, this.mV = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = PR, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(TT, wT, NT) {
        var dT, yT, rT;
        let xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const YT = null !== (dT = null === (yT = TT.nH(wT)) || void 0 === yT ? void 0 : yT.name) && void 0 !== dT ? dT : null,
          GT = TT.isPlayerCrouching(wT),
          oT = 0 === NT ? null : this.resolve(TT, NT),
          VT = null !== oT && null !== xT && zR.has(oT.rootName) && function(TT, wT) {
            return sR.some((NT => {
              let [dT, yT] = NT;
              const rT = TT.getBlockId(wT[0] + dT, wT[1], wT[2] + yT);
              return 0 !== rT && "Express Belt" === TT.getMetaInfo(rT).rootName
            }))
          }(TT, xT),
          hT = this.updatePlan(0 === NT ? null : xT),
          mT = this.tierOf(),
          WT = null === xT ? null : (0, bR.g)(NT),
          BT = null !== WT && null !== xT && (0, bR.h)(function(TT) {
            return (wT, NT, dT) => TT.getBlockId(wT, NT, dT)
          }(TT), xT[0], xT[1], xT[2], WT),
          FT = this.readAfloat(TT, NT, xT);
        if (NT === this.mV && BT === this.missesMaker && FT === this.afloat && YT === this.held && GT === this.crouching && VT === this.express && mT === this.tier && !hT && (!this.targetsLive || !this.liveMoved(xT))) return;
        this.mV = NT, this.missesMaker = BT, this.afloat = FT, this.held = YT, this.crouching = GT, this.express = VT;
        const RT = VT && oT ? function(TT) {
          if (null === TT.info) return null;
          return TT.express ??= {
            ...TT.info,
            detail: `${qR}lookKeepsUpExpress`,
            detailItem: null
          }, TT.express
        }(oT) : null !== oT && BT && null !== WT ? this.besideMaker(oT, NT, WT) : null !== oT && FT ? this.hanging(oT) : null !== (rT = null === oT || void 0 === oT ? void 0 : oT.info) && void 0 !== rT ? rT : null;
        this.tier = mT;
        const ST = oT && RT ? function(TT, wT) {
          var NT, dT;
          const yT = bT.i[TT];
          if (!TT.endsWith(" Ore") || "rock" !== (null === yT || void 0 === yT ? void 0 : yT.harvestType) || 0 === yT.harvestLevel) return null;
          const rT = null !== (NT = yT.harvestLevel) && void 0 !== NT ? NT : 0,
            xT = wT ? gx.p[wT] : void 0;
          if ("rock" === (null === xT || void 0 === xT ? void 0 : xT.harvests) && (null !== (dT = xT.level) && void 0 !== dT ? dT : 0) >= rT) return null;
          const YT = (GT = rT, Sd(gR, GT));
          var GT;
          if (null === YT) return null;
          const oT = (0, py.c)(YT),
            VT = /^[AEIOU]/.test(YT) ? "An" : "";
          if ("rock" === (null === xT || void 0 === xT ? void 0 : xT.harvests) && wT) return {
            key: `${qR}lookToolTooWeak${VT}`,
            held: (0, py.c)(wT),
            needed: oT
          };
          return {
            key: YT === Rd[0] ? `${qR}lookNeedAnyPickaxe` : `${qR}lookNeedPickaxe${VT}`,
            held: null,
            needed: oT
          }
        }(oT.rootName, YT) : null;
        this.targetsLive = !0 === (null === oT || void 0 === oT ? void 0 : oT.live) && null !== xT;
        let AT = null;
        this.targetsLive && oT && xT && this.live && (this.livePos[0] = xT[0], this.livePos[1] = xT[1], this.livePos[2] = xT[2], this.liveVersion = this.live.version(), AT = this.live.line(oT.rootName, xT));
        const DT = null === RT ? KR : function(TT, wT, NT) {
            const dT = function(TT, wT, NT) {
              const dT = kN(TT);
              if (null === dT) return null;
              const yT = `${ER}lookPortMode_${dT}`,
                rT = ed(wT);
              if (rT && NT) return {
                mode: null,
                detail: yT,
                next: `${ER}lookWrenchPickUp`,
                nextState: null
              };
              const xT = XN(TT),
                YT = null === xT ? null : kN(xT);
              return null === YT ? {
                mode: null,
                detail: yT,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: yT,
                next: rT ? `${ER}lookWrenchNext` : `${ER}lookPortWrench`,
                nextState: `${ER}lookPortState_${YT}`
              }
            }(TT, wT, NT);
            if (null !== dT) return dT;
            const yT = Od(TT, wT, NT);
            return null === yT.mode && null === yT.next ? KR : yT
          }(TT.blockIdToBlockName(NT), YT, GT),
          MT = this.plan,
          uT = oT && RT ? this.rowsOf(oT.rootName, mT) : jR,
          fT = this.snapshot;
        if (!(null === RT ? !fT.visible : fT.visible && RT === fT.info && (kT = ST, XT = fT.tool, kT === XT || null !== kT && null !== XT && kT.key === XT.key && kT.held === XT.held && kT.needed === XT.needed) && function(TT, wT) {
            return TT === wT || null !== TT && null !== wT && TT.key === wT.key && JSON.stringify([TT.params, TT.keys]) === JSON.stringify([wT.params, wT.keys])
          }(AT, fT.live) && function(TT, wT) {
            return TT.mode === wT.mode && TT.detail === wT.detail && TT.next === wT.next && TT.nextState === wT.nextState
          }(DT, fT.wrench) && DB(MT, fT.plan) && uT === fT.atomic)) {
          var kT, XT;
          this.snapshot = null === RT ? {
            ...fT,
            visible: !1
          } : {
            info: RT,
            visible: !0,
            tool: ST,
            live: AT,
            wrench: DT,
            plan: MT,
            atomic: uT
          };
          for (const TT of this.listeners) TT()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = PR, this.mV = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(TT, wT, NT) {
        if (null === NT || 0 === wT || !YT() || !cR(this.resolve(TT, wT).rootName)) return !1;
        const dT = `${NT[0]},${NT[1]},${NT[2]},${wT}`,
          yT = performance.now();
        return dT === this.afloatKey && yT - this.afloatAt < pR ? this.afloat : (this.afloatKey = dT, this.afloatAt = yT, function(TT, wT) {
          for (const [NT, dT, yT] of iR) {
            const rT = wT(TT[0] + NT, TT[1] + dT, TT[2] + yT);
            if (void 0 === rT || null !== rT && !cR(rT)) return !1
          }
          return !0
        }(NT, ((wT, NT, dT) => function(TT, wT, NT, dT) {
          if (!TT.isBlockInLoadedChunk(wT, NT, dT)) return;
          const yT = TT.getBlockId(wT, NT, dT);
          return 0 === yT ? null : TT.getMetaInfo(yT).rootName
        }(TT, wT, NT, dT))))
      }
      liveMoved(TT) {
        var wT;
        const {
          livePos: NT
        } = this;
        return null === TT || TT[0] !== NT[0] || TT[1] !== NT[1] || TT[2] !== NT[2] || (null === (wT = this.live) || void 0 === wT ? void 0 : wT.version()) !== this.liveVersion
      }
      updatePlan(TT) {
        const wT = null === TT ? "" : TT.join(","),
          NT = performance.now();
        if (wT === this.planPos && NT - this.planMs < 250) return !1;
        this.planPos = wT, this.planMs = NT;
        const dT = null === TT ? null : this.planAt([TT[0], TT[1], TT[2]]),
          yT = !DB(dT, this.plan);
        return this.plan = dT, yT
      }
      besideMaker(TT, wT, NT) {
        let {
          info: dT
        } = TT;
        if (null === dT) return null;
        let yT = this.besideMakerById.get(wT);
        if (void 0 === yT) {
          const TT = "cryo" === NT ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          yT = {
            ...dT,
            detail: `${qR}${TT}`,
            detailItem: null
          }, this.besideMakerById.set(wT, yT)
        }
        return yT
      }
      hanging(TT) {
        let {
          info: wT,
          rootName: NT
        } = TT;
        if (null === wT) return null;
        let dT = this.afloatByRoot.get(NT);
        return void 0 === dT && (dT = {
          ...wT,
          detail: `${qR}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(NT, dT)), dT
      }
      rowsOf(TT, wT) {
        if (null === wT) return jR;
        const NT = `${TT}|${wT}`;
        let dT = this.rowsByKey.get(NT);
        if (void 0 === dT) {
          const yT = function(TT, wT) {
            var NT;
            if (!(TT in kw)) return [];
            const dT = null !== (NT = Xw[TT]) && void 0 !== NT ? NT : [],
              yT = new Map;
            for (const xT of Xr(TT, wT))
              if ((dT.includes(xT) || kr(xT.output) && ur(xT.output) > dw(TT)) && ur(xT.output) <= wT) {
                var rT;
                const TT = null !== (rT = yT.get(xT.output)) && void 0 !== rT ? rT : [];
                TT.push(xT.input), yT.set(xT.output, TT)
              } return lr([...yT], (TT => {
              let [wT] = TT;
              return -ur(wT)
            })).map((TT => {
              let [wT, NT] = TT;
              return {
                output: wT,
                inputs: NT
              }
            }))
          }(TT, wT);
          dT = yT.length > 0 ? yT : jR, this.rowsByKey.set(NT, dT)
        }
        return dT
      }
      resolve(TT, wT) {
        const {
          rootId: NT,
          rootName: dT
        } = TT.getMetaInfo(wT), yT = (0, rN.n)(dT) ? wT : NT;
        let rT = this.byRootId.get(yT);
        const xT = YT();
        if (void 0 === rT || rT.nuclear !== xT) {
          var GT;
          const NT = function(TT) {
            return Xd(gR, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT)
          }(dT, TT.blockIdToBlockName(wT));
          rT = {
            info: NT,
            rootName: dT,
            live: null !== NT && !0 === (null === (GT = this.live) || void 0 === GT ? void 0 : GT.handles(dT)),
            nuclear: xT
          }, this.byRootId.set(yT, rT)
        }
        return rT
      }
    }
    const pR = 500;
    var nR = NT(37589);
    const vR = (0, dT.memo)((function(TT) {
        var wT, NT;
        let {
          store: yT
        } = TT;
        const {
          t: rT
        } = (0, By.G)(), [xT, YT] = (0, dT.useState)(null), {
          top: GT
        } = (0, nR.F)(xT), [oT, VT] = (0, dT.useState)((() => yT.get()));
        (0, dT.useEffect)((() => (VT(yT.get()), yT.subscribe((() => {
          VT(yT.get())
        })))), [yT]);
        const hT = null !== oT.info;
        (0, dT.useEffect)((() => {
          if (null === GT || !hT) return;
          const TT = document.documentElement;
          return TT.style.setProperty("--baf2-look-target-top", `${GT}px`), () => {
            TT.style.removeProperty("--baf2-look-target-top")
          }
        }), [GT, hT]);
        const {
          openInGameMenuName: mT,
          openEverythingMenuName: WT,
          isTouchScreen: BT
        } = (0, Yy.i)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: FT,
          tool: RT,
          live: ST,
          wrench: AT,
          atomic: DT
        } = oT, MT = oT.visible && null === mT && null === WT;
        if (null === FT) return null;
        const uT = null !== AT.detail ? rT(AT.detail) : null !== (wT = oT.plan) && void 0 !== wT && wT.ctrl ? rT("buildAFactory2Game:lookPlanCtrl") : null !== FT.detail ? rT(FT.detail, null === FT.detailItem ? void 0 : {
          item: rT(FT.detailItem)
        }) : null;
        return (0, Gr.jsxs)("div", {
          ref: YT,
          className: Vy()("Baf2LookTarget", {
            Visible: MT
          }),
          style: null === GT ? void 0 : {
            top: GT
          },
          "aria-hidden": !MT,
          children: [(0, Gr.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: rT(FT.name)
          }), null !== oT.plan && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: rT(oT.plan.key, {
              kind: rT(oT.plan.kindKey),
              w: String(oT.plan.w),
              h: String(oT.plan.h),
              d: String(oT.plan.d),
              count: String(oT.plan.count)
            })
          }), void 0 !== (null === (NT = oT.plan) || void 0 === NT ? void 0 : NT.why) && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: rT(oT.plan.why)
          }), null !== AT.mode && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: rT(AT.mode)
          }), null !== RT ? (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: rT(RT.key, {
              item: rT(RT.needed),
              held: null === RT.held ? "" : rT(RT.held)
            })
          }) : null !== ST ? (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: rT(ST.key, EG(rT, ST))
          }) : null !== uT && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: uT
          }), DT.length > 0 && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: rT("buildAFactory2Game:lookAtomicRecipes", {
              list: DT.map((TT => {
                let {
                  output: wT,
                  inputs: NT
                } = TT;
                const dT = NT.length > 1 ? ` ${rT("buildAFactory2Game:recipeMore",{count:String(NT.length-1)})}` : "";
                return `${rT((0,py.c)(NT[0]))}${dT} \u2192 ${rT((0,py.c)(wT))}`
              })).join(", ")
            })
          }), null !== AT.next && (0, Gr.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: rT(AT.next, {
              state: null === AT.nextState ? "" : rT(AT.nextState),
              use: rT(BT ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      JR = [],
      OR = [
        [0, -1, 0]
      ];

    function CR(TT) {
      const wT = [TT];
      for (let NT = 1; NT <= 4; NT++) NT > 1 && wT.push(`${TT}|meta|rot${NT}`), wT.push(`${TT}|meta|rot${NT}|Running`);
      return wT
    }

    function ZR(TT, wT) {
      return [Math.floor(TT[0] / wT), Math.floor(TT[1] / wT), Math.floor(TT[2] / wT)]
    }

    function IR(TT, wT, NT) {
      return `${TT},${wT},${NT}`
    }

    function tR(TT) {
      const wT = TT.split("|")[0];
      if (!TN(wT)) return JR;
      const NT = kw[wT];
      if (Jw(NT)) return OR;
      const dT = ZF(TT);
      return Ow(NT) ? [
        [-dT[0], -dT[1], -dT[2]]
      ] : hy(NT) ? function(TT, wT) {
        const NT = TT[0] - 2 * wT[0],
          dT = TT[2] - 2 * wT[2],
          yT = [];
        for (let rT = -1; rT <= 1; rT++)
          for (let wT = -1; wT <= 1; wT++) yT.push([NT + rT, TT[1], dT + wT]);
        return yT
      }([0, 0, 0], dT) : JR
    }
    const QR = [.5, .5, .5],
      HR = [.2, .8, .3],
      TS = [.45, 1, .5];
    class wS {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(TT) {
        this.indexed = !0;
        for (const wT of Sw)
          for (const NT of CR(wT)) {
            const wT = TT.blockNameToBlockId(NT, !0),
              dT = tR(NT);
            null !== wT && dT.length > 0 && (this.offsetsList.push(dT), this.offsetsIndexById[wT] = this.offsetsList.length)
          }
      }
      onAfterRender(TT, wT) {
        this.indexed || this.index(TT);
        const NT = performance.now();
        if (NT - this.lastCheckMs < 100) return;
        this.lastCheckMs = NT, this.checks++;
        const dT = nW.e.ph,
          [yT, rT, xT] = ZR(wT, dT);
        let YT = !1;
        const GT = [];
        let oT = 0;
        for (let VT = yT - 2; VT <= yT + 2; VT++)
          for (let wT = rT - 1; wT <= rT + 1; wT++)
            for (let yT = xT - 2; yT <= xT + 2; yT++) {
              const rT = oT++,
                xT = IR(VT, wT, yT),
                hT = TT.getChunkVersion(VT, wT, yT);
              let mT = this.chunks.get(xT);
              null !== hT ? (mT || (mT = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(xT, mT)), mT.seenAt = this.checks, mT.checkedVersion !== hT && (mT.checkedVersion = hT, YT = !0), mT.scannedVersion !== hT && NT - mT.scannedAt >= 500 && GT.push({
                slot: rT,
                entry: mT,
                origin: [VT * dT, wT * dT, yT * dT]
              })) : (YT ||= void 0 !== mT, this.chunks.delete(xT))
            }
        this.scanDue(TT, GT) && (YT = !0);
        for (const [VT, hT] of this.chunks) hT.seenAt !== this.checks && (YT ||= hT.machines.length > 0, this.chunks.delete(VT));
        for (const VT of this.chunks.values())
          for (const [wT, NT, dT] of VT.cellChunks)(Math.abs(wT - yT) > 2 || Math.abs(NT - rT) > 1 || Math.abs(dT - xT) > 2) && this.watchCellChunk(TT, wT, NT, dT) && (YT = !0);
        for (const [VT, hT] of this.cellChunks) hT.seenAt !== this.checks && this.cellChunks.delete(VT);
        YT && this.refresh(TT)
      }
      dispose(TT) {
        this.clearMeshes(TT), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(TT, wT) {
        const NT = Math.max(wT.findIndex((TT => {
          let {
            slot: wT
          } = TT;
          return wT >= this.scanFrom
        })), 0);
        let dT = 96;
        for (let yT = 0; yT < wT.length; yT++) {
          const {
            slot: rT,
            entry: xT,
            origin: YT
          } = wT[(NT + yT) % wT.length];
          if (dT -= this.scan(TT, xT, YT), dT <= 0) {
            this.scanFrom = rT + 1;
            break
          }
        }
        return wT.length > 0
      }
      scan(TT, wT, NT) {
        let [dT, yT, rT] = NT;
        const xT = nW.e.ph,
          YT = this.hits;
        YT.length = 0;
        const GT = TT.scanBlocks(dT, yT, rT, dT + xT, yT + xT, rT + xT, this.offsetsIndexById, YT),
          oT = [];
        for (let VT = 0; VT < YT.length; VT += 4) oT.push({
          pos: [YT[VT], YT[VT + 1], YT[VT + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[YT[VT + 3]] - 1]
        });
        return wT.machines = oT, wT.cellChunks = function(TT, wT) {
          const NT = new Set,
            dT = [];
          for (const {
              pos: yT,
              offsets: rT
            }
            of TT)
            for (const [TT, xT, YT] of rT) {
              const rT = ZR([yT[0] + TT, yT[1] + xT, yT[2] + YT], wT),
                GT = IR(...rT);
              NT.has(GT) || (NT.add(GT), dT.push(rT))
            }
          return dT
        }(oT, xT), wT.scannedVersion = wT.checkedVersion, wT.scannedAt = performance.now(), Math.max(GT, 1)
      }
      watchCellChunk(TT, wT, NT, dT) {
        const yT = IR(wT, NT, dT),
          rT = TT.getChunkVersion(wT, NT, dT),
          xT = this.cellChunks.get(yT);
        return null === rT ? this.cellChunks.delete(yT) : (null === xT || void 0 === xT ? void 0 : xT.version) === rT ? (xT.seenAt = this.checks, !1) : (this.cellChunks.set(yT, {
          version: rT,
          seenAt: this.checks
        }), !0)
      }
      refresh(TT) {
        const wT = function(TT, wT) {
            const NT = new Set,
              dT = [];
            for (const {
                pos: yT,
                offsets: rT
              }
              of TT)
              for (const [TT, xT, YT] of rT) {
                const rT = yT[0] + TT,
                  GT = yT[1] + xT,
                  oT = yT[2] + YT,
                  VT = `${rT},${GT},${oT}`;
                NT.has(VT) || (NT.add(VT), wT(rT, GT, oT) && dT.push([rT, GT, oT]))
              }
            return dT
          }([...this.chunks.values()].flatMap((TT => TT.machines)), ((wT, NT, dT) => TT.isBlockInLoadedChunk(wT, NT, dT) && 0 === TT.getBlockId(wT, NT, dT))),
          NT = wT.join(";");
        NT !== this.shownKey && (this.shownKey = NT, this.clearMeshes(TT), wT.length > 0 && (this.meshes = [this.build(TT, wT, !1), this.build(TT, wT, !0)]))
      }
      build(TT, wT, NT) {
        const dT = wT[0],
          yT = [],
          rT = [];
        for (const [xT, YT, GT] of wT)(0, vW.g)(yT, rT, [xT - dT[0] + .5, YT - dT[1] + .5, GT - dT[2] + .5], QR, NT);
        return TT.createGameMesh({
          positions: yT,
          indices: rT
        }, {
          rgb: NT ? TS : HR,
          alpha: .4
        }, dT)
      }
      clearMeshes(TT) {
        for (const wT of this.meshes) TT.disposeGameMesh(wT);
        this.meshes = []
      }
    }
    const NS = 1 / .6,
      dS = 200,
      yS = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      rS = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      xS = 2 * Math.PI / 3;
    class YS {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yS;
        this.style = TT, this.particles = null, this.points = new Float32Array(800), this.budget = dS, this.lastMs = 0
      }
      static blade() {
        return new YS(rS)
      }
      Sm(TT, wT) {
        const NT = Math.min(wT.arcStruck, wT.arcPoints.length);
        this.draw(TT, [wT.arcFrom, ...wT.arcPoints], wT.arcPoints.slice(0, NT))
      }
      onBlade(TT, wT) {
        const [NT, dT, yT] = wT.bladeCentre, [rT, xT] = wT.bladeFacing, YT = NT - 1.5 * rT, GT = yT - 1.5 * xT, oT = Math.atan2(xT, rT), VT = [];
        for (let hT = 0; hT <= 8; hT++) {
          const TT = oT - xS / 2 + xS * hT / 8;
          VT.push([YT + 2.5 * Math.cos(TT), dT, GT + 2.5 * Math.sin(TT)])
        }
        this.draw(TT, VT, wT.bladeStruck)
      }
      dispose() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.stop(), this.particles = null
      }
      draw(TT, wT, NT) {
        if (!TT.particlesEnabled() || wT.length < 2) return;
        const dT = performance.now();
        this.budget = Math.min(dS, this.budget + (dT - this.lastMs) / 1e3 * dS), this.lastMs = dT;
        const yT = [];
        let rT = 0,
          xT = wT[0];
        for (const ST of wT.slice(1)) {
          const TT = Math.min(48, Math.round(Math.hypot(ST[0] - xT[0], ST[1] - xT[1], ST[2] - xT[2]) * this.style.perBlock));
          yT.push([xT, ST, TT]), rT += TT, xT = ST
        }
        const YT = NT.length;
        rT += 10 * YT;
        const GT = rT > this.budget ? this.budget / rT : 1;
        if (0 === rT || GT * rT < 1) return;
        const oT = wT[0],
          [VT, hT, mT] = oT,
          WT = this.points;
        let BT = 0;
        const FT = (TT, wT, NT, dT) => {
          const yT = 4 * BT;
          WT[yT] = TT - VT, WT[yT + 1] = wT - hT, WT[yT + 2] = NT - mT, WT[yT + 3] = dT, BT++
        };
        yT.forEach(((TT, wT) => {
          let [NT, dT, yT] = TT;
          const rT = Math.min(Math.floor(yT * GT), dS - BT),
            xT = Math.hypot(dT[0] - NT[0], dT[1] - NT[1], dT[2] - NT[2]),
            YT = 0 === wT && xT > 0 ? Math.min(.5, .1 * xT) / xT : 0;
          for (let GT = 0; GT < rT; GT++) {
            const TT = YT + (GT + .5) / rT * (1 - YT);
            FT(NT[0] + (dT[0] - NT[0]) * TT, NT[1] + (dT[1] - NT[1]) * TT, NT[2] + (dT[2] - NT[2]) * TT, .15)
          }
        }));
        const RT = Math.floor(10 * GT);
        for (let ST = 0; ST < YT; ST++) {
          const [TT, wT, dT] = NT[ST];
          for (let NT = 0; NT < RT && BT < dS; NT++) FT(TT, wT, dT, 2.5)
        }
        this.budget -= BT, this.particles ??= TT.createParticles(function(TT) {
          const [wT, NT] = TT.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: TT.life[0] / NS,
            maxLifeTime: TT.life[1] / NS,
            minSize: TT.size[0],
            maxSize: TT.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [wT[0], wT[1], wT[2], 1],
              maxColor: [NT[0], NT[1], NT[2], 1]
            }, {
              timeFraction: 1,
              minColor: [wT[0], wT[1], wT[2], 0],
              maxColor: [NT[0], NT[1], NT[2], 0]
            }],
            blendMode: mY.g.Add
          }
        }(this.style), {
          pos: oT
        }), this.particles.emitPoints(oT, WT, BT)
      }
    }
    const GS = new Set(["Sky Spring"]);

    function oS(TT, wT, NT) {
      const dT = TT.split("|")[0];
      return "Air" !== wT || NT || ! function(TT) {
        const wT = TT.split("|")[0];
        return void 0 !== tw[wT] || GS.has(wT)
      }(dT) ? null : TT
    }
    class VS {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(TT) {
        const wT = TT - this.lastTapAt >= 300;
        return this.lastTapAt = TT, wT
      }
    }
    class hS {
      constructor() {
        this.presses = new VS, this.predicted = null
      }
      tap(TT, wT) {
        const NT = this.presses.isNewPress(wT);
        return NT && (this.predicted = {
          station: TT,
          at: wT
        }), NT
      }
      consumeServerOpen(TT, wT) {
        const NT = this.predicted;
        return !(null === NT || NT.station !== TT || wT - NT.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class mS {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(TT, wT) {
        return TT && (this.thrustAt = wT), wT - this.thrustAt < 200
      }
    }
    const WS = [.1, .05, .1],
      BS = {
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
        blendMode: mY.g.OneOne
      };
    class FS {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new mS, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Sm(TT, wT) {
        for (const [NT, dT] of wT.baf2JetFlames) TT.isLocalPlayer(NT) || (dT ? this.lit.add(NT) : this.lit.delete(NT))
      }
      onAfterRender(TT, wT) {
        const NT = performance.now(),
          dT = this.hold.lit(this.selfThrusting(TT, wT), NT);
        for (const [yT, rT] of this.flames)(yT === wT ? dT : this.lit.has(yT)) || this.setEmitting(rT, !1), yT === wT || TT.getPositionView(yT) ? !rT.emitting && NT - rT.offAt >= 1300 && (rT.particles.stop(), this.flames.delete(yT)) : (rT.particles.dispose(), this.flames.delete(yT), this.lit.delete(yT));
        dT && this.draw(TT, wT, wT);
        for (const yT of this.lit) this.draw(TT, wT, yT)
      }
      dispose() {
        for (const TT of this.flames.values()) TT.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(TT, wT) {
        var NT;
        const dT = TT.getLocalPlayerMovement();
        return !!dT && (null !== (yT = {
          option: null !== (NT = TT.getClientOption(wT, "jumpHoldThrust")) && void 0 !== NT ? NT : null,
          jumping: dT.jumpHeld,
          onGround: dT.onGround,
          alive: TT.isAlive(wT)
        }).option && yT.option.maxUpSpeed >= 0 && yT.jumping && !yT.onGround && yT.alive);
        var yT
      }
      draw(TT, wT, NT) {
        var dT, yT;
        const rT = this.pos;
        if (!TT.readDrawnPosition(NT, rT)) return;
        const xT = TT.readDrawnPosition(wT, this.camera) ? this.camera : rT;
        if (!((rT[0] - xT[0]) ** 2 + (rT[1] - xT[1]) ** 2 + (rT[2] - xT[2]) ** 2 < 1600) || !TT.particlesEnabled()) {
          const TT = this.flames.get(NT);
          return void(TT && this.setEmitting(TT, !1))
        }
        const YT = null !== (dT = this.flames.get(NT)) && void 0 !== dT ? dT : this.create(TT, NT, rT),
          GT = null !== (yT = TT.getDrawnHeading(NT)) && void 0 !== yT ? yT : 0,
          oT = this.at;
        oT[0] = rT[0] - .35 * Math.sin(GT), oT[1] = rT[1] + 1.05, oT[2] = rT[2] - .35 * Math.cos(GT), YT.particles.moveTo(oT), this.setEmitting(YT, !0)
      }
      setEmitting(TT, wT) {
        TT.emitting !== wT && (TT.emitting = wT, wT || (TT.offAt = performance.now()), TT.particles.setEmitRate(wT ? 60 : 0))
      }
      create(TT, wT, NT) {
        const dT = {
          particles: TT.createParticles(BS, {
            pos: NT,
            half: WS
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(wT, dT), dT
      }
    }

    function RS(TT) {
      return "Reactor Frame" === CN("reactor", TT)
    }

    function SS(TT) {
      return gN("reactor", TT) && !RS(TT) && (TT.startsWith("Reactor Glass") || TT.startsWith("Reactor Port"))
    }
    const AS = "baf2Goal";
    class DS {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [My.h.subscribe("setDirectionArrow", (TT => {
          let {
            id: wT,
            position: NT
          } = TT;
          wT === AS && (this.goal = NT, this.checkedAt = -1 / 0)
        })), My.h.subscribe("clearDirectionArrow", (TT => {
          let {
            id: wT
          } = TT;
          null !== wT && wT !== AS || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const TT of this.subs) My.h.unsubscribe(TT)
      }
      sideOf(TT, wT, NT, dT) {
        const yT = this.goal;
        if (!yT) return 0;
        NT - this.checkedAt > 1e3 && (this.checkedAt = NT, this.open = function(TT, wT) {
          const [NT, dT, yT] = TT.map(Math.floor);
          if (!SS(wT(NT, dT, yT))) return null;
          for (const [rT, xT] of [
              [1, 0],
              [0, 1]
            ]) {
            const TT = wT(NT + rT, dT, yT + xT),
              YT = wT(NT - rT, dT, yT - xT);
            if (RS(YT) && SS(TT)) return [rT, 0, xT];
            if (RS(TT) && SS(YT)) return [0 - rT, 0, 0 - xT]
          }
          return null
        }(yT, ((wT, NT, dT) => TT.blockIdToBlockName(TT.getBlockId(wT, NT, dT)))));
        const rT = this.open;
        if (!rT) return 0;
        const xT = dT(yT);
        if (Math.abs(xT.x - wT.x) > .05 || Math.abs(xT.y - wT.y) > .05) return 0;
        const YT = dT([yT[0] + rT[0], yT[1], yT[2] + rT[2]]).x - xT.x;
        return Math.abs(YT) < .3 ? 0 : YT > 0 ? 1 : -1
      }
    }
    class MS {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new DS, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.kW = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.lD = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((TT => {
          for (const wT of TT) wT.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(wT.target, wT.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.kW || this.clear()
        }, window.addEventListener("resize", this.lD)
      }
      onAfterRender(TT, wT) {
        var NT;
        this.api = TT, this.project = null !== (NT = null === wT || void 0 === wT ? void 0 : wT.projectWorldPosToScreenPos) && void 0 !== NT ? NT : null, this.queued || this.kW || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.kW = !0;
        for (const TT of this.moved.keys()) TT.style.transform = "";
        this.moved.clear();
        for (const TT of this.sideLabels.keys()) TT.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.lD)
      }
      clear() {
        for (const rT of this.moved.keys()) rT.isConnected || this.moved.delete(rT);
        for (const rT of this.sideLabels.keys()) rT.isConnected || this.sideLabels.delete(rT);
        if (0 === this.arrows.length) return;
        const TT = performance.now(),
          wT = TT - this.refreshedAt > 1e3;
        wT && (this.refreshedAt = TT, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const NT = this.trackerBox(),
          dT = this.barsBox(),
          yT = this.toastBox(wT);
        (NT || dT || yT) && wT && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let rT = 0; rT < this.arrows.length; rT++) {
          const wT = this.arrows[rT];
          this.labelOffsets.set(wT, this.runLabelAside(wT, TT));
          const xT = (NT ? this.shiftLeftOf(wT, NT) : 0) || this.shiftOnScreen(wT),
            YT = Math.min(dT ? this.liftAbove(wT, dT, xT) : 0, yT ? this.liftAbove(wT, yT, xT) : 0),
            GT = this.moved.get(wT);
          if (0 !== xT || 0 !== YT) {
            const TT = 0 === YT ? `translateX(${xT}px)` : `translate(${xT}px, ${YT}px)`;
            GT !== TT && (wT.style.transform = TT, this.moved.set(wT, TT))
          } else void 0 !== GT && (wT.style.transform = "", this.moved.delete(wT))
        }
      }
      trackerBox() {
        var TT, wT;
        const NT = null !== (TT = this.tracker) && void 0 !== TT && TT.isConnected ? this.tracker : null !== (wT = this.trackers[0]) && void 0 !== wT ? wT : null;
        if (NT !== this.tracker && this.watch(NT), this.boxStale && NT) {
          var dT, yT, rT;
          this.boxStale = !1;
          const TT = NT.closest(".NoRoom") ? null : NT.getBoundingClientRect(),
            wT = TT && TT.width > 0 ? null === (dT = this.hud) || void 0 === dT ? void 0 : dT.getBoundingClientRect() : void 0,
            xT = TT && wT ? Math.max(TT.top, wT.top) : null !== (yT = null === TT || void 0 === TT ? void 0 : TT.top) && void 0 !== yT ? yT : 0,
            YT = TT && wT ? Math.min(TT.bottom, wT.bottom) : null !== (rT = null === TT || void 0 === TT ? void 0 : TT.bottom) && void 0 !== rT ? rT : 0;
          this.box = TT && TT.width > 0 && YT > xT ? {
            left: TT.left,
            top: xT,
            right: TT.right,
            bottom: YT
          } : null
        }
        return NT ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var TT;
          this.barsStale = !1;
          const wT = null === (TT = this.statBars[0]) || void 0 === TT ? void 0 : TT.getBoundingClientRect();
          this.bars = wT && wT.width > 0 && wT.height > 0 ? {
            left: wT.left,
            top: wT.top,
            right: wT.right,
            bottom: wT.bottom
          } : null
        }
        return this.bars
      }
      toastBox(TT) {
        var wT;
        const NT = null !== (wT = this.toasts[0]) && void 0 !== wT ? wT : null;
        if (NT !== this.toastEl || TT && NT) {
          this.toastEl = NT;
          const TT = null === NT || void 0 === NT ? void 0 : NT.getBoundingClientRect();
          this.toast = TT && TT.width > 0 && TT.height > 0 ? {
            left: TT.left,
            top: TT.top,
            right: TT.right,
            bottom: TT.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(TT, wT, NT) {
        var dT;
        const yT = this.anchorOf(TT);
        if (!yT) return 0;
        const rT = yT.x + NT + (null !== (dT = this.labelOffsets.get(TT)) && void 0 !== dT ? dT : 0),
          {
            halfWidth: xT,
            labelled: YT
          } = this.extentOf(TT),
          GT = yT.y + this.em * (YT ? 6.2 : 3);
        return GT < wT.top - 6 || rT + xT < wT.left - 6 || rT - xT > wT.right + 6 ? 0 : wT.top - 6 - GT
      }
      watch(TT) {
        var wT, NT;
        this.tracker && this.sizes.unobserve(this.tracker), null === (wT = this.hud) || void 0 === wT || wT.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = TT, this.hud = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.closest(".Baf2QuestHud")) && void 0 !== NT ? NT : null, this.box = null, this.boxStale = !0, TT && this.sizes.observe(TT), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(TT, wT) {
        var NT;
        const dT = this.anchorOf(TT);
        if (!dT) return 0;
        const {
          y: yT
        } = dT, rT = dT.x + (null !== (NT = this.labelOffsets.get(TT)) && void 0 !== NT ? NT : 0), xT = this.em, {
          halfWidth: YT,
          labelled: GT
        } = this.extentOf(TT), oT = yT - xT, VT = rT + YT;
        return yT + xT * (GT ? 6.2 : 3) < wT.top || oT > wT.bottom || VT < wT.left - 6 || rT - YT > wT.right ? 0 : Math.max(wT.left - 6 - VT, 6 - (rT - YT))
      }
      shiftOnScreen(TT) {
        var wT;
        const NT = this.anchorOf(TT);
        if (!NT) return 0;
        const {
          halfWidth: dT
        } = this.extentOf(TT), yT = NT.x + (null !== (wT = this.labelOffsets.get(TT)) && void 0 !== wT ? wT : 0), rT = yT + dT - (this.innerWidth - 6);
        return rT > 0 ? -rT : Math.max(0, 6 - (yT - dT))
      }
      runLabelAside(TT, wT) {
        var NT;
        let dT = null;
        for (let xT = 0; xT < TT.children.length; xT++) TT.children[xT].classList.contains("DirectionArrowLabel") && (dT = TT.children[xT]);
        if (!dT) return 0;
        const yT = TT.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(TT) : null,
          rT = (yT && this.api ? this.side.sideOf(this.api, {
            x: yT.x / this.innerWidth * 100,
            y: yT.y / this.innerHeight * 100
          }, wT, this.project) : 0) * this.halfWidthOf(dT);
        return rT !== (null !== (NT = this.sideLabels.get(dT)) && void 0 !== NT ? NT : 0) && (dT.style.transform = 0 === rT ? "" : `translateX(-50%) translateX(${rT}px)`, 0 === rT ? this.sideLabels.delete(dT) : this.sideLabels.set(dT, rT)), rT
      }
      extentOf(TT) {
        let wT = this.em,
          NT = !1;
        for (let dT = 0; dT < TT.children.length; dT++) {
          const yT = TT.children[dT],
            rT = yT.classList.contains("DirectionArrowLabel");
          NT ||= rT, (rT || yT.classList.contains("DirectionArrowDistance")) && (wT = Math.max(wT, this.halfWidthOf(yT)))
        }
        return {
          halfWidth: wT,
          labelled: NT
        }
      }
      halfWidthOf(TT) {
        let wT = this.halfWidths.get(TT);
        return void 0 === wT && (wT = TT.offsetWidth / 2, this.halfWidths.set(TT, wT), this.sizes.observe(TT), this.labels.add(TT)), wT
      }
      forgetGoneLabels() {
        for (const TT of this.labels) TT.isConnected || (this.sizes.unobserve(TT), this.halfWidths.delete(TT), this.labels.delete(TT))
      }
      anchorOf(TT) {
        const wT = TT.style.translate,
          NT = this.anchors.get(TT);
        if (NT && NT.translate === wT && NT.innerWidth === this.innerWidth && NT.innerHeight === this.innerHeight) return NT;
        const dT = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(wT);
        if (!dT) return null;
        const yT = {
          translate: wT,
          x: parseFloat(dT[1]) / 100 * this.innerWidth,
          y: parseFloat(dT[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(TT, yT), yT
      }
    }
    const uS = "Baf2ArrowText";

    function fS(TT, wT) {
      const NT = TT.rows.find((TT => TT.current));
      return eT(TT.tutorial) && null !== NT && void 0 !== NT && NT.item && Ey(NT) && UT(NT.item).includes(wT) ? NT.item : null
    }
    const kS = new class {
      constructor(TT) {
        this.select = TT, this.picks = new Map
      }
      open(TT, wT, NT) {
        const dT = fS(wT, TT);
        null !== dT && this.XW(TT, dT, NT)
      }
      follow(TT, wT) {
        if (YT())
          for (const [NT, {
              item: dT,
              had: yT
            }] of this.picks) {
            const rT = fS(TT, NT);
            rT !== dT && (null !== rT && wT(dT) > yT ? this.XW(NT, rT, wT) : this.picks.delete(NT))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      XW(TT, wT, NT) {
        this.picks.set(TT, {
          item: wT,
          had: NT(wT)
        }), this.select(TT, wT)
      }
    }(uy.m);

    function XS(TT) {
      return wT => {
        let NT = 0;
        for (const dT of TT.getInventoryItems())(null === dT || void 0 === dT ? void 0 : dT.name) === wT && (NT += null === dT.amount ? 1 : Math.max(dT.amount, 0));
        return NT
      }
    }

    function US(TT, wT, NT, dT) {
      TT.getClientOption(wT, "canCraft") && "inventory" !== Yy.b.get("openInGameMenuName") && (kS.open(NT, dT.get(), XS(TT)), My.h.Xh("toggleMenu", `inventory|${NT}`))
    }
    let lS = null,
      bS = !1;

    function gS(TT) {
      const wT = (0, Yr.b)();
      TT === lS && wT === bS || (lS = TT, bS = wT, (0, uy.n)(function(TT, wT) {
        const NT = new Map;
        for (let dT = TT + 1; dT <= yT.length; dT++) {
          const yT = br(dT, TT, wT);
          if (yT)
            for (const wT of ST(dT).unlocks) NT.set(wT, {
              ...yT,
              stepsAway: dT - TT
            })
        }
        return NT
      }(TT, wT)))
    }

    function eS() {
      return (0, uy.s)(lr(Object.keys(XT), ur)), () => {
        (0, uy.s)([])
      }
    }

    function LS(TT, wT, NT) {
      var dT, yT;
      const rT = TT.getTargetedBlock();
      if (!rT || ! function(TT, wT, NT) {
          if ("Chest" !== wT) return !1;
          const dT = TT.split("|")[0];
          if (!TN(dT) || 0 === kw[dT].outputSlots.length) return !1;
          const yT = ZF(TT);
          return NT[0] === yT[0] && NT[1] === yT[1] && NT[2] === yT[2]
        }(NT, null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name, rT.normal)) return !1;
      const [xT, YT, GT] = rT.iW, oT = TT.getBlockId(xT, YT, GT);
      return 0 === oT || !0 === (null === (yT = bT.i[oT]) || void 0 === yT ? void 0 : yT.canBePlacedOver)
    }
    var ES = NT(12045);
    const iS = new Set(xN.e);
    class cS {
      constructor(TT) {
        this.toasts = TT, this.lastAt = -1 / 0
      }
      onAltAction(TT, wT, NT) {
        const dT = TT.getTargetedBlock();
        if (!dT || function(TT) {
            const wT = TT.split("|")[0];
            return TN(wT) || null !== Bd(wT) || fT(wT) || xN.e.includes(wT)
          }(NT) && !iS.has(NT.split("|")[0])) return;
        const yT = TT.nH(wT);
        if (!yT || !iS.has(yT.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const rT = yT.typeObj.id,
          [xT, YT, GT] = dT.iW,
          oT = TT.getBlockId(xT, YT, GT),
          VT = bT.i[oT];
        (0 === oT || null !== VT && void 0 !== VT && VT.Rm || null !== VT && void 0 !== VT && VT.canBePlacedOver) && TT.isSolidToPlayerBlockId(rT) && TT.canModifyBlockAt(xT, YT, GT) && TT.bNT(xT, YT, GT, rT) && !TT.bNT(xT, YT, GT, rT, wT) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, pT.od)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, pT.y.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class KS {
      constructor(TT) {
        this.show = TT, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(TT, wT, NT) {
        var dT;
        if (!wT) return this.started = null, void this.gatedThisHold.clear();
        if (!TT) return void(this.started = null);
        const yT = `${TT.x},${TT.y},${TT.z},${TT.held}`;
        if (yT === this.started) return;
        this.started = yT;
        const rT = Ud(TT.y) ? eR(TT.block, TT.held, TT.level) : null;
        if (null === rT || this.gatedThisHold.has(yT)) return;
        this.gatedThisHold.add(yT);
        const xT = TT.block.split("|")[0];
        NT - (null !== (dT = this.hintedAt.get(xT)) && void 0 !== dT ? dT : -1 / 0) < 5e3 || (this.hintedAt.set(xT, NT), this.show({
          baf2ToastText: LR(rT, TT.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var jS = NT(46);

    function PS(TT, wT) {
      const NT = [...TT.baf2CoreBankPaused];
      for (const [yT] of TT.baf2CoreBanked) NT.push(yT);
      for (const xT of yT) {
        for (const {
            item: TT
          }
          of xT.cost) NT.push(TT);
        for (const TT of xT.newDeposits) NT.push(TT.block);
        for (const TT of xT.unlocks) NT.push(TT, lT(TT));
        xT.reward && NT.push(xT.reward);
        for (const {
            item: TT
          }
          of null !== (dT = null === (rT = xT.charge) || void 0 === rT ? void 0 : rT.items) && void 0 !== dT ? dT : []) {
          var dT, rT;
          NT.push(TT)
        }
      }
      return {
        message: TT,
        itemNames: wT([...new Set(NT)])
      }
    }
    const qS = "baf2MultiblockGuide";
    const zS = new Map;
    const sS = function(TT, wT, NT, yT) {
      let {
        localPlayerId: rT
      } = yT;
      const xT = new Cx,
        YT = new im,
        oT = new sm,
        VT = new qm(oT),
        hT = (TT, wT) => {
          wT ? VT.observe(TT) : VT.unobserve(TT)
        },
        mT = new Pm,
        WT = new pm(hT),
        BT = TT => WT.covers(TT),
        FT = new oW;
      let RT;
      const ST = new Fx(((TT, wT) => {
          RT.sendMessageToServer(TT, wT)
        })),
        AT = () => {
          ST.send("baf2QuestBookRequest", null)
        },
        MT = TT => {
          ST.send(LT, TT)
        },
        uT = TT => function(TT, wT, NT) {
          const dT = {};
          for (const yT of NT) {
            let NT = zS.get(yT);
            void 0 === NT && (NT = TT.getItemStat(wT, yT, "displayName"), zS.set(yT, NT)), dT[yT] = NT
          }
          return dT
        }(RT, rT, TT),
        kT = new ly(AT),
        XT = new MW((() => Yy.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        UT = new NV(ST, kT, XT),
        lT = new UW,
        gT = new cS(XT),
        eT = new KS((TT => {
          XT.show(TT, TT.baf2ToastMs)
        })),
        iT = new KW(hT),
        cT = new yR(iT),
        KT = new Yx,
        jT = new lR,
        PT = new Ex,
        qT = new pW({
          read: () => !1 !== jS.i.getItem(qS),
          write: TT => {
            jS.i.setItem(qS, TT)
          }
        }),
        zT = new WB(qT),
        sT = new RB(qT),
        aT = new PB(qT, (TT => function(TT, wT) {
          const NT = eY(wT.w, wT.h, wT.d),
            dT = new Uint8Array(NT);
          for (let yT = 0; yT < NT; yT++) {
            const NT = GB(TT, pN(wT, ON(wT, yT)));
            dT[yT] = null === NT ? 0 : UY(NT)
          }
          return dT
        }(RT, TT)), MT),
        vT = new qB(qT, MT),
        JT = new KB,
        OT = (TT, wT) => {
          let [NT, dT, yT] = TT;
          JT.answered(wT) || XT.show({
            baf2ToastText: [(0, pT.od)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: NT,
                h: dT,
                d: yT
              }
            }, pT.y.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      aT.onSizeNotTaken(OT), vT.onSizeNotTaken(OT);
      const CT = new pB,
        ZT = new uF(qT),
        QT = new kF,
        HT = new KF(QT),
        Tw = new OF,
        Nw = new rR,
        dw = new FR(Nw),
        yw = new UR(Nw),
        Yw = Nw.lookSource(),
        Gw = new aR({
          handles: TT => Yw.handles(TT) || TT === nT,
          line: (TT, wT) => TT === nT ? function(TT, wT, NT) {
            var dT;
            const yT = tT(null === (dT = wT.at(NT)) || void 0 === dT ? void 0 : dT.item);
            return null === yT ? {
              key: `${qR}lookFarmEmpty`
            } : {
              key: TT.blockIdToBlockName(TT.getBlockId(NT[0], NT[1], NT[2])).endsWith("|Running") ? `${qR}lookFarmRunning` : `${qR}lookFarmWaiting`,
              keys: {
                mob: IT(yT)
              }
            }
          }(RT, iT, wT) : Yw.line(TT, wT),
          version: () => Yw.version() + iT.version()
        }, (TT => AB(qT.all(), TT, (TT => GB(RT, TT)))), (() => kT.get().tier)),
        ow = new xF,
        Vw = new wS,
        mw = new YS,
        Ww = YS.blade(),
        Bw = new FS,
        Fw = new gW,
        Rw = new MS,
        Aw = new hS,
        Dw = new VS;
      let Mw = -1 / 0,
        uw = -1 / 0,
        fw = -1 / 0;
      const Xw = () => {
          ST.send(ww, {
            baf2IslandsAction: "close"
          }), fw = Date.now()
        },
        Uw = [];

      function lw(TT) {
        var wT, NT, dT, yT, rT, xT, GT;
        "core" === (null === (wT = YT.get()) || void 0 === wT ? void 0 : wT.kind) && "core" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && ST.send(DT, {
          baf2CoreAction: "close"
        }), "power" === (null === (NT = YT.get()) || void 0 === NT ? void 0 : NT.kind) && "power" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && ST.send("baf2PowerClose", null), "water" === (null === (dT = YT.get()) || void 0 === dT ? void 0 : dT.kind) && "water" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && ST.send(rw.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (yT = YT.get()) || void 0 === yT ? void 0 : yT.kind) && "terminal" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && ST.send(xw, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (rT = YT.get()) || void 0 === rT ? void 0 : rT.kind) && "islands" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && Xw();
        const oT = Nw.getStatus();
        "collider" === (null === (xT = YT.get()) || void 0 === xT ? void 0 : xT.kind) && "collider" !== (null === TT || void 0 === TT ? void 0 : TT.kind) && oT && ST.send(hw, {
          baf2ColAt: oT.baf2ColAt,
          baf2ColAction: "close"
        });
        const VT = TT => "reactor" === TT || "battery" === TT;
        if (VT(null === (GT = YT.get()) || void 0 === GT ? void 0 : GT.kind) && !VT(null === TT || void 0 === TT ? void 0 : TT.kind)) {
          var hT, mT, WT;
          const TT = "reactor" === (null === (hT = YT.get()) || void 0 === hT ? void 0 : hT.kind) ? null === (mT = aT.get()) || void 0 === mT ? void 0 : mT.status.baf2RxAt : null === (WT = vT.get()) || void 0 === WT ? void 0 : WT.status.baf2BatAt;
          TT && MT(ET(TT, "close"))
        }
        "quests" === (null === TT || void 0 === TT ? void 0 : TT.kind) && AT(), YT.set(TT), null === TT && lT.release()
      }

      function bw() {
        (0, xy.m)(), lw(null)
      }
      let gw = new Set,
        ew = !1;
      const Lw = {
        onCreate: TT => {
          RT = TT, RT.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const wT of Sw) {
            const TT = kw[wT].inputSlots ? oY(xT) : xY(wT, xT, KT, ST);
            Uw.push((0, yy.e)(wT, TT))
          }
          Uw.push((0, xy.W)((0, dT.createElement)(dT.Fragment, null, (0, dT.createElement)(Om, {
            controller: WT
          }), (0, dT.createElement)(qW, {
            store: iT
          }), (0, dT.createElement)(vR, {
            store: Gw
          }), (0, dT.createElement)(AW, {
            store: kT
          }), (0, dT.createElement)(kW, {
            store: XT
          }), (0, dT.createElement)(lW, {
            store: lT
          }), (0, dT.createElement)(LW, {
            store: Fw
          }), (0, dT.createElement)(aB, {
            store: CT
          }), (0, dT.createElement)(XF, {
            store: QT
          })), {
            content: (0, dT.createElement)(cm, {
              requests: ST,
              store: YT,
              power: KT,
              water: PT,
              reactor: aT,
              battery: vT,
              collider: Nw,
              terminal: jT,
              quests: kT,
              tutorial: UT,
              close: xy.n,
              leave: () => {
                lT.dropHeld(), (0, xy.m)()
              },
              askIslands: () => {
                fw = -1 / 0, Mw = Date.now(), ST.send(ww, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, xy.m)(), Yy.b.set({
                  openEverythingMenuName: NN.i.SOCIAL
                })
              },
              showCore: TT => {
                lw({
                  kind: "core",
                  core: TT
                }), ST.send(DT, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              lw(null)
            }
          })), Uw.push((0, ry.q)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              lw({
                kind: "quests"
              }), (0, xy.F)()
            }
          })), Uw.push(function(TT, wT) {
            let NT = null,
              dT = () => {};
            const yT = wT => {
              var yT;
              let {
                tutorial: rT,
                tutorialKnown: xT
              } = wT;
              (null === (yT = NT) || void 0 === yT ? void 0 : yT.tutorial) === rT && NT.tutorialKnown === xT || (NT = {
                tutorial: rT,
                tutorialKnown: xT
              }, dT = (0, ry.q)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: TV[rT],
                icon: {
                  kind: "icon",
                  name: Ho[rT]
                },
                iconOnly: !0,
                disabled: !xT,
                className: "Baf2TutorialButton",
                onClick: () => {
                  TT.next()
                }
              }))
            };
            yT(wT.get());
            const rT = My.h.subscribe(ky, yT);
            return () => {
              My.h.unsubscribe(rT), dT()
            }
          }(UT, kT)), ew = !1, Uw.push((0, Yr.g)((() => {
            null !== lS && gS(lS)
          }))), Uw.push(eS()), Uw.push(function() {
            const TT = My.h.subscribe(ky, sy),
              wT = () => {
                if (zy) {
                  const TT = zy;
                  zy = null, (0, uy.q)(TT)
                }
              },
              NT = My.h.subscribe("toggleMenu", (TT => {
                "inventory" === (null === TT || void 0 === TT ? void 0 : TT.split("|")[0]) && wT()
              })),
              dT = My.h.subscribe("appManagerUpdated|openInGameMenuName", (TT => {
                "inventory" === TT && wT()
              }));
            return () => {
              My.h.unsubscribe(TT), My.h.unsubscribe(NT), My.h.unsubscribe(dT)
            }
          }()), Uw.push(function(TT) {
            const wT = XS(TT),
              NT = My.h.subscribe(ky, (TT => {
                kS.follow(TT, wT)
              }));
            return () => {
              My.h.unsubscribe(NT), kS.clear()
            }
          }(RT)), Uw.push(function() {
            const TT = document.documentElement,
              wT = (0, hW.b)(".InvenBodyRight", [], (() => {
                const wT = document.querySelector(".InvenBodyRight");
                wT && TT.style.setProperty("--baf2-backpack-width", `${wT.offsetWidth}px`)
              }));
            return () => {
              wT(), TT.style.removeProperty("--baf2-backpack-width")
            }
          }()), Uw.push(function() {
            const TT = document.documentElement;
            return TT.classList.add(uS), () => {
              TT.classList.remove(uS)
            }
          }()), Uw.push((() => {
            VT.dispose(), oT.dispose()
          })), FT.start(RT), Uw.push((() => {
            FT.dispose(), Bw.dispose(), cT.dispose()
          }))
        },
        onClose: () => {
          (0, uy.q)([]), zy = null, qy = new Set, lS = null, (0, uy.n)(new Map), zS.clear();
          for (const TT of Uw) TT();
          kT.dispose(), Gw.dispose(), XT.dispose(), lT.dispose(), ow.dispose(), Vw.dispose(RT), zT.dispose(RT), sT.dispose(RT), ZT.dispose(RT), HT.dispose(RT), QT.dispose(), Tw.dispose(), qT.dispose(), aT.dispose(), vT.dispose(), CT.dispose(), mw.dispose(), Ww.dispose(), Fw.dispose(), dw.dispose(RT), yw.dispose(RT), Nw.dispose(), Rw.dispose()
        },
        onAfterRender: (TT, wT) => {
          var NT, dT, yT;
          try {
            FT.onAfterRender(wT)
          } catch (oT) {
            console.error("Error drawing BAF2 belt items", oT)
          }
          try {
            Bw.onAfterRender(RT, rT)
          } catch (oT) {
            console.error("Error drawing BAF2 jet flames", oT)
          }
          ew || (ew = !0, ST.send("baf2ClientReady", null));
          const xT = RT.getPositionView(rT);
          WT.onAfterRender(wT, xT, mT), iT.onAfterRender(wT, xT, mT, BT), VT.run(mT), ow.onAfterRender(RT, xT), Vw.onAfterRender(RT, xT), cT.onAfterRender(RT, xT), zT.onAfterRender(RT, xT), sT.onAfterRender(RT, rT, xT), ZT.onAfterRender(RT, rT, xT), HT.onAfterRender(RT, rT), Tw.onAfterRender(RT, xT), kT.onPlayerY(xT[1]), dw.onAfterRender(RT), yw.onAfterRender(RT, rT, xT);
          const GT = RT.getTargetedBlock();
          Gw.onAfterRender(RT, rT, null !== (NT = null === GT || void 0 === GT ? void 0 : GT.H6) && void 0 !== NT ? NT : 0, null !== (dT = null === GT || void 0 === GT ? void 0 : GT.position) && void 0 !== dT ? dT : null), Rw.onAfterRender(RT, wT), eT.onMining(function(TT, wT) {
            var NT, dT;
            const yT = TT.getMiningBlock();
            if (!yT) return null;
            const rT = (0, bT.f)(TT.getBlockId(yT[0], yT[1], yT[2])),
              xT = null !== (NT = null === (dT = TT.nH(wT)) || void 0 === dT ? void 0 : dT.name) && void 0 !== NT ? NT : null,
              YT = TT.getItemStat(wT, rT.split("|")[0], "harvestLevel");
            return {
              block: rT,
              x: yT[0],
              y: yT[1],
              z: yT[2],
              held: xT,
              level: YT
            }
          }(RT, rT), RT.isMining(), performance.now()), "dropMap" === (null === (yT = YT.get()) || void 0 === yT ? void 0 : yT.kind) && Ud(xT[1]) && bw()
        },
        onPlayerChangeBlock: (TT, wT, NT, dT, yT, xT) => {
          TT === rT && function(TT, wT, NT, dT, yT, rT, xT) {
            const YT = oS(rT, xT, TT.isPlayerCrouching(wT));
            if (null === YT) return;
            if (TT.fm(NT, dT, yT, YT), !TT.getClientOption(wT, "canPickUpItems")) return;
            const GT = tw[YT.split("|")[0]];
            var oT, VT, hT;
            void 0 !== GT && (oT = TT.getInventoryItems(), VT = GT, hT = nW.e.maxItemStackSize, TT.getInventoryFreeSlotCount(wT) > 0 || oT.some((TT => null !== TT && TT.name === VT && null !== TT.amount && TT.amount < hT))) && TT.playSound(wT, (0, ES.g)("pickUp"), .5, 1)
          }(RT, TT, wT, NT, dT, yT, xT)
        },
        onPlayerAltAction: (TT, wT, NT, dT, yT) => {
          var xT, YT;
          if (!RT.getClientOption(rT, "canPickUpItems")) return;
          const GT = null !== (xT = null === (YT = RT.nH(rT)) || void 0 === YT ? void 0 : YT.name) && void 0 !== xT ? xT : null,
            oT = function(TT, wT) {
              const NT = TT.split("|")[0];
              return fT(NT) && wT !== Zd && "Sky Pack" !== wT ? NT : null
            }(yT, GT);
          if (null !== oT) return void(Aw.tap(oT, performance.now()) && US(RT, rT, oT, kT));
          if (!ed(GT)) return;
          const VT = Dw.isNewPress(performance.now()),
            hT = function(TT, wT, NT) {
              return !ed(wT) || NT ? null : sd(TT)
            }(yT, GT, RT.isPlayerCrouching(rT));
          null !== hT && VT && RT.fm(wT, NT, dT, hT)
        },
        onPlayerAttemptAltAction: (TT, wT, NT, dT, yT) => {
          if (function(TT, wT, NT, dT, yT) {
              "Workbench" === dT.split("|")[0] && TT.getClientOption(NT, "canCraft") && (kS.open("Workbench", yT.get(), XS(TT)), wT.send("baf2WorkbenchOpened", null))
            }(RT, ST, rT, yT, kT), LS(RT, rT, yT)) return "preventAction";
          gT.onAltAction(RT, rT, yT)
        },
        onReceivedMessageFromServer: (TT, wT) => {
          if ("baf2MachineStatus" === TT) {
            var NT, dT, yT, oT, VT, hT, mT, BT, AT, DT, MT, fT, UT, bT, gT, eT;
            const TT = wT,
              rT = TT.baf2MachineTaught;
            xT.set(TT.baf2MachinePos, {
              status: TT.baf2MachineStatus,
              power: null !== (NT = TT.baf2MachinePower) && void 0 !== NT ? NT : null,
              opLeftMs: null !== (dT = TT.baf2MachineOpLeftMs) && void 0 !== dT ? dT : null,
              dug: TT.baf2MachineYield ? {
                item: TT.baf2MachineYield,
                name: uT([TT.baf2MachineYield])[TT.baf2MachineYield]
              } : null,
              powerCap: null !== (yT = TT.baf2MachinePowerCap) && void 0 !== yT ? yT : null,
              powerRates: null !== (oT = TT.baf2MachinePowerRates) && void 0 !== oT ? oT : null,
              coupled: !0 === TT.baf2MachineCoupled,
              couplerLevel: null !== (VT = TT.baf2MachineCoupler) && void 0 !== VT ? VT : 1,
              taught: rT,
              taughtName: rT ? uT([rT])[rT] : null,
              tier: null !== (hT = TT.baf2MachineTier) && void 0 !== hT ? hT : null,
              input: null !== (mT = TT.baf2MachineInput) && void 0 !== mT ? mT : null,
              inertCoupler: null !== (BT = TT.baf2MachineInertCoupler) && void 0 !== BT ? BT : null,
              inputShort: null !== (AT = TT.baf2MachineInputShort) && void 0 !== AT ? AT : null,
              field: null !== (DT = TT.baf2MachineField) && void 0 !== DT ? DT : null,
              noSeeds: !0 === TT.baf2MachineNoSeeds,
              fuelFed: !0 === TT.baf2MachineFuelFed,
              fuelFeeds: !0 === TT.baf2MachineFuelFeeds,
              coreFull: !0 === TT.baf2MachineCoreFull,
              waterUnpowered: !0 === TT.baf2MachineWaterUnpowered,
              powerShort: !0 === TT.baf2MachinePowerShort,
              powerWait: !0 === TT.baf2MachinePowerWait,
              reactorPowered: !0 === TT.baf2MachineReactorPowered,
              fuelLeftMs: null !== (MT = TT.baf2MachineFuelLeftMs) && void 0 !== MT ? MT : null,
              burning: null !== (fT = TT.baf2MachineBurning) && void 0 !== fT ? fT : null,
              fuelKeep: null !== (UT = TT.baf2MachineFuelKeep) && void 0 !== UT ? UT : null,
              water: null !== (bT = TT.baf2MachineWater) && void 0 !== bT ? bT : null,
              farm: null !== (gT = TT.baf2MachineFarm) && void 0 !== gT ? gT : null,
              cryo: null !== (eT = TT.baf2MachineCryo) && void 0 !== eT ? eT : null
            })
          } else if ("baf2StationOpen" === TT) {
            const TT = wT.baf2Station;
            Aw.consumeServerOpen(TT, performance.now()) || US(RT, rT, TT, kT)
          } else if ("baf2Power" === TT) {
            const TT = wT;
            KT.set(TT), TT.baf2PowerOpen && (lw({
              kind: "power"
            }), (0, xy.F)())
          } else if (TT === rw.B) {
            const TT = wT;
            PT.set(TT), TT.baf2WaterOpen && (lw({
              kind: "water"
            }), (0, xy.F)())
          } else if ("baf2RxPlans" === TT) {
            var LT, ET, cT;
            const TT = wT;
            qT.Sm(TT);
            const NT = new Set(TT.baf2RxPlanList.map((TT => {
              let [wT, NT, dT] = TT;
              return `${wT},${NT},${dT}`
            })));
            CT.retain(NT);
            const dT = null === (LT = YT.get()) || void 0 === LT ? void 0 : LT.kind,
              yT = "reactor" === dT ? null === (ET = aT.get()) || void 0 === ET ? void 0 : ET.status.baf2RxAt : "battery" === dT ? null === (cT = vT.get()) || void 0 === cT ? void 0 : cT.status.baf2BatAt : void 0;
            yT && gw.has(yT.join(",")) && !NT.has(yT.join(",")) && bw(), gw = NT
          } else if ("baf2RxStatus" === TT) {
            const TT = wT;
            aT.set(TT), TT.baf2RxOpen && (lw({
              kind: "reactor"
            }), (0, xy.F)())
          } else if ("baf2BatStatus" === TT) {
            const TT = wT;
            vT.set(TT), TT.baf2BatOpen && (lw({
              kind: "battery"
            }), (0, xy.F)())
          } else if ("baf2RxAlarm" === TT) CT.Sm(wT);
          else if ("baf2Bomb" === TT) QT.Sm(wT, RT.getPositionView(rT));
          else if ("baf2Fallout" === TT) Tw.Sm(wT);
          else if ("baf2ColBeams" === TT) Nw.onBeams(wT);
          else if ("baf2ColStatus" === TT) {
            const TT = wT;
            var zT, sT;
            if (Nw.onStatus(TT), TT.baf2ColOpen) Nw.onOpen(null !== (zT = null === (sT = RT.nH(rT)) || void 0 === sT ? void 0 : sT.name) && void 0 !== zT ? zT : null), lw({
              kind: "collider"
            }), (0, xy.F)()
          } else if ("baf2Terminal" === TT) {
            const TT = wT;
            var pT;
            if (jT.apply(TT)) TT.baf2TermReset && (lw({
              kind: "terminal"
            }), (0, xy.F)());
            else "terminal" === (null === (pT = YT.get()) || void 0 === pT ? void 0 : pT.kind) && (YT.set(null), (0, xy.m)())
          } else if ("baf2Core" === TT) {
            var nT;
            const TT = wT;
            if (GT(!0 === TT.baf2CoreNuclear), function(TT, wT) {
                return "core" === (null === TT || void 0 === TT ? void 0 : TT.kind) && wT.baf2CoreTier > TT.core.message.baf2CoreTier
              }(YT.get(), TT)) return void(0, xy.m)();
            if (TT.baf2CoreRefresh && "core" !== (null === (nT = YT.get()) || void 0 === nT ? void 0 : nT.kind)) return;
            lw({
              kind: "core",
              core: PS(TT, uT)
            }), TT.baf2CoreRefresh || (0, xy.F)()
          } else if ("baf2WrenchUndo" === TT) {
            const {
              baf2WrenchPos: TT,
              baf2WrenchBlock: NT
            } = wT;
            RT.fm(TT[0], TT[1], TT[2], NT)
          } else if ("baf2Toast" === TT) {
            const TT = wT;
            JT.heard(performance.now(), TT.baf2ToastMs), XT.show(TT)
          } else if ("baf2Area" === TT) lT.arrive(wT, null !== YT.get());
          else if ("baf2Quest" === TT) {
            const TT = wT;
            GT(!0 === TT.baf2QuestNuclear), kT.set(TT, function(TT, wT) {
              var NT, dT, yT, rT, xT;
              const YT = [];
              for (const [, , VT, , , , , , hT, mT] of TT.baf2QuestSteps) null !== VT && YT.push(VT), YT.push(...null !== hT && void 0 !== hT ? hT : [], ...null !== mT && void 0 !== mT ? mT : []);
              TT.baf2QuestReward && YT.push(TT.baf2QuestReward);
              const GT = null === (NT = TT.baf2QuestSide) || void 0 === NT ? void 0 : NT[2][2];
              GT && YT.push(GT), YT.push(...null !== (dT = null === (yT = TT.baf2QuestSide) || void 0 === yT ? void 0 : yT[2][8]) && void 0 !== dT ? dT : [], ...null !== (rT = null === (xT = TT.baf2QuestSide) || void 0 === xT ? void 0 : xT[2][9]) && void 0 !== rT ? rT : []);
              for (const [VT] of null !== (oT = TT.baf2QuestAlso) && void 0 !== oT ? oT : []) {
                var oT;
                YT.push(VT)
              }
              return wT(YT)
            }(TT, uT)), gS(TT.baf2QuestTier)
          } else if ("baf2Route" === TT) ! function(TT, wT) {
            let {
              baf2RouteCells: NT,
              baf2RouteInto: dT
            } = wT;
            0 !== NT.length && dT ? TT.setRouteChevrons({
              cells: NT.map(((TT, wT) => {
                const [yT, , rT] = function(TT, wT, NT) {
                  const dT = NT + 1 < TT.length ? TT[NT + 1] : wT;
                  return [dT[0] - TT[NT][0], 0, dT[2] - TT[NT][2]]
                }(NT, dT, wT);
                return {
                  pos: TT,
                  way: [yT, rT]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : TT.setRouteChevrons(null)
          }(RT, wT);
          else if ("baf2QuestBook" === TT) kT.setBook(wT);
          else if ("baf2Stalls" === TT) WT.set(wT.baf2StallCells);
          else if (TT === xN.p) FT.onMoves(wT);
          else if (TT === xN.k) FT.onLines(wT);
          else if ("baf2Labels" === TT) iT.Sm(wT);
          else if ("baf2DropMap" === TT) lw({
            kind: "dropMap",
            dropMap: wT
          }), (0, xy.F)();
          else if ("baf2Islands" === TT) {
            var OT, ZT;
            const TT = wT;
            if (ST.syncIslandEdits(TT.baf2IslandsAnswered), !TT.baf2IslandsOpen && "islands" !== (null === (OT = YT.get()) || void 0 === OT ? void 0 : OT.kind)) return;
            if (TT.baf2IslandsOpen) {
              var IT, tT;
              const wT = Yy.b.get("openEverythingMenuName"),
                NT = "other" !== (Gw = {
                  askedAtMs: Mw,
                  reaskedAtMs: uw,
                  nowMs: Date.now(),
                  panel: null !== (IT = null === (tT = YT.get()) || void 0 === tT ? void 0 : tT.kind) && void 0 !== IT ? IT : null,
                  inGameMenu: Yy.b.get("openInGameMenuName"),
                  everythingMenu: null === wT ? null : wT === NN.i.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== TT.baf2IslandsFocusInvite
                }).everythingMenu && (!!Gw.focusInvite || "islands" === Gw.panel && "clientGame" === Gw.inGameMenu || !(Gw.nowMs - Gw.reaskedAtMs < fy.e) && (Gw.nowMs - Gw.askedAtMs < fy.e ? "core" === Gw.panel && "clientGame" === Gw.inGameMenu && null === Gw.everythingMenu : "shop" === Gw.everythingMenu || null === Gw.inGameMenu));
              if (Mw = -1 / 0, uw = -1 / 0, !NT) return void Xw()
            }
            const NT = (dw = TT.baf2IslandsOpen, yw = "islands" === (null === (ZT = YT.get()) || void 0 === ZT ? void 0 : ZT.kind), xw = fw, Yw = Date.now(), dw && !yw && Yw - xw < fy.e);
            lw({
              kind: "islands",
              islands: TT,
              arrivedAtMs: Date.now(),
              backToCore: Go(YT.get())
            }), NT && (fw = -1 / 0, uw = Date.now(), ST.send(ww, {
              baf2IslandsAction: "open"
            })), TT.baf2IslandsOpen && ("clientGame" !== Yy.b.get("openInGameMenuName") && (0, Gy.i)(), (0, xy.F)())
          } else if ("baf2CoopTransfer" === TT) {
            var HT;
            const TT = wT;
            TT.baf2TransferOn ? (lw({
              kind: "transfer",
              transfer: TT,
              arrivedAtMs: Date.now()
            }), (0, xy.F)()) : "transfer" === (null === (HT = YT.get()) || void 0 === HT ? void 0 : HT.kind) && (0, xy.m)()
          } else "baf2IslandLeft" === TT ? (lT.dropHeld(), null !== YT.get() && bw(), "inventory" === Yy.b.get("openInGameMenuName") && (0, Gy.i)()) : "baf2Arc" === TT ? mw.Sm(RT, wT) : "baf2Blade" === TT ? Ww.onBlade(RT, wT) : "baf2JetFlame" === TT ? Bw.Sm(RT, wT) : "baf2GearPower" === TT && Fw.Sm(wT);
          var dw, yw, xw, Yw, Gw
        }
      };
      return Lw
    }
  },
  64247: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      g: () => YT
    });
    var dT = NT(433),
      yT = NT(37370),
      rT = NT(5825);

    function xT(TT) {
      const wT = (0, rT.d)(TT);
      return (0, dT.bc)(TT, void 0 === wT ? void 0 : (0, yT.displayNameOf)(wT))
    }

    function YT(TT, wT) {
      return TT(xT(wT))
    }
  },
  64272: (TT, wT, NT) => {
    function dT(TT, wT, NT) {
      const dT = new Set,
        yT = new ResizeObserver(NT),
        rT = () => {
          const wT = new Set(document.querySelectorAll(TT));
          let rT = !1;
          for (const TT of dT) wT.has(TT) || (yT.unobserve(TT), dT.delete(TT), rT = !0);
          for (const TT of wT) dT.has(TT) || (yT.observe(TT), xT.observe(TT, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), dT.add(TT));
          rT && NT()
        },
        xT = new MutationObserver((wT => {
          wT.some((TT => "attributes" === TT.type)) && NT(), wT.some((wT => function(TT, wT, NT) {
            if ("childList" !== TT.type) return !1;
            for (const dT of TT.addedNodes)
              if (dT instanceof Element && (dT.matches(wT) || dT.querySelector(wT))) return !0;
            for (const dT of TT.removedNodes)
              if (dT instanceof Element)
                for (const TT of NT)
                  if (dT.contains(TT)) return !0;
            return !1
          }(wT, TT, dT))) && rT()
        }));
      xT.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const YT of wT) yT.observe(YT);
      return window.addEventListener("resize", NT), rT(), NT(), () => {
        yT.disconnect(), xT.disconnect(), window.removeEventListener("resize", NT)
      }
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  64250: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => YT,
      g: () => xT
    });
    var dT = NT(1143);
    const yT = "(max-height: 420px), (max-width: 650px)";

    function rT() {
      return (0, dT.b)(yT)
    }

    function xT(TT) {
      return (0, dT.f)(yT, TT)
    }

    function YT() {
      return (0, dT.d)(yT)
    }
  },
  43252: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => BT
    });
    var dT = NT(884),
      yT = NT(43056);
    const rT = 1.2,
      xT = {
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
        aV: .5,
        fyT: !1
      },
      YT = {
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
        aV: .5,
        fyT: !1
      },
      GT = {
        physicsBodyDimensions: {
          width: dT.e.WW,
          height: dT.e.FW
        },
        hitBoxDimensions: {
          width: dT.e.WW + .4,
          height: dT.e.FW + .6
        },
        eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
        rideHeight: dT.e.FW - .3,
        aV: .5,
        fyT: !1
      },
      oT = {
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
        aV: .5,
        fyT: !1
      },
      VT = {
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
        aV: .5,
        fyT: !1
      },
      hT = {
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
        aV: .5,
        fyT: !1
      },
      mT = {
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
        aV: .5,
        fyT: !1
      },
      WT = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: yT.e.aV,
          fyT: !0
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        Camel: {
          modelScale: rT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Cave Golem": xT,
        "Draugr Zombie": {
          ...GT,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": GT,
        "Frost Golem": xT,
        "Frost Zombie": {
          ...GT,
          defaultPose: "zombie"
        },
        "Frost Skeleton": GT,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          aV: .5,
          fyT: !1
        },
        Wolf: oT,
        Bear: VT,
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
          aV: .5,
          fyT: !1
        },
        Stag: hT,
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
          aV: .5,
          fyT: !1
        },
        Gorilla: mT,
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
          aV: .5,
          fyT: !1
        },
        "Draugr Huntress": GT,
        "Magma Golem": xT,
        "Spirit Golem": xT,
        "Spirit Wolf": oT,
        "Spirit Bear": VT,
        "Spirit Stag": hT,
        "Spirit Gorilla": mT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: dT.e.WW,
            height: dT.e.FW
          },
          hitBoxDimensions: {
            width: dT.e.WW + .4,
            height: dT.e.FW + .6
          },
          eyeHeight: dT.e.FW * dT.e.playerEyeToHeightRatio,
          rideHeight: dT.e.FW - .1,
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        Zombie: {
          ...GT,
          defaultPose: "zombie"
        },
        Skeleton: GT,
        Mummy: {
          ...GT,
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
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
          aV: .5,
          fyT: !1
        },
        "Iron Guardian": YT,
        "Gold Guardian": YT,
        "Diamond Guardian": YT,
        "Moonstone Guardian": YT,
        "Iron Goofy Golem": YT,
        "Gold Goofy Golem": YT,
        "Diamond Goofy Golem": YT,
        "Moonstone Goofy Golem": YT,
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
          aV: .5,
          fyT: !1
        }
      };

    function BT(TT) {
      return WT[TT]
    }
  },
  43223: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => fT,
      C: () => kT,
      G: () => uT,
      H: () => MT,
      K: () => mT,
      O: () => FT,
      S: () => ST,
      U: () => yT,
      e: () => VT,
      i: () => GT,
      k: () => DT,
      l: () => oT,
      p: () => YT,
      s: () => xT,
      v: () => rT,
      y: () => WT
    });
    var dT = NT(12150);

    function yT(TT) {
      return Math.floor(TT).toLocaleString("en-US")
    }
    const rT = 2e3,
      xT = .005,
      YT = .001,
      GT = 2,
      oT = "Fluid Tank",
      VT = "Coolant Mixer",
      hT = 144;

    function mT(TT) {
      const wT = TT.split("|")[0];
      return (0, dT.n)(wT) ? wT === dT.d ? "cryo" : "water" : null
    }
    const WT = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      BT = 63;

    function FT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const NT = wT ? function(TT, wT, NT) {
        const dT = WT.findIndex((dT => {
          let [yT, rT, xT] = dT;
          return yT === TT && rT === wT && xT === NT
        }));
        return dT < 0 ? 0 : 1 << dT
      }(wT[0], wT[1], wT[2]) : 0;
      return "maker" === TT ? {
        kind: TT,
        faces: NT
      } : "user" === TT ? {
        kind: TT,
        faces: BT & ~NT
      } : {
        kind: TT,
        faces: BT
      }
    }

    function RT(TT) {
      return "pipe" === TT || "tank" === TT || "maker" === TT
    }

    function ST(TT, wT, NT) {
      return 0 !== (TT.faces & 1 << NT) && 0 !== (wT.faces & 1 << (1 ^ NT)) && (RT(TT.kind) || RT(wT.kind))
    }
    const AT = (TT, wT, NT, dT) => ({
        input: TT,
        inputAmount: dT,
        output: wT,
        outputAmount: NT
      }),
      DT = {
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
          recipes: [AT("Uranium Grit", "Uranium Pellet", 1, 12), AT("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [AT("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hT,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function MT(TT, wT) {
      return 1e3 * (null !== wT && void 0 !== wT ? wT : 0) / TT.opMs
    }

    function uT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const NT = MT(DT["Coolant Mixer"], hT) * wT;
      return TT <= 0 ? 0 : Math.ceil(TT / NT - 1e-9)
    }
    const fT = "baf2Water",
      kT = "baf2WaterRequest"
  },
  41081: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT
    });
    const dT = {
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
  43216: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => UT,
      g: () => MT,
      h: () => DT
    });
    var dT = NT(12068),
      yT = NT(12081),
      rT = NT(12150),
      xT = NT(43223),
      YT = NT(12143);
    const GT = (0, xT.O)("pipe"),
      oT = (0, xT.O)("tank"),
      VT = (0, xT.O)("port"),
      hT = "Reactor Port";

    function mT(TT, wT, NT) {
      const dT = new Set([rT.g, rT.d, hT, ...wT, ...NT, ...TT ? [xT.l] : []]);
      return {
        makers: new Set(wT),
        roots: dT
      }
    }
    const WT = {
        water: mT(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xT.e]),
        cryo: mT(!1, [xT.e], [])
      },
      BT = new Set([...WT.water.roots, ...WT.cryo.roots]),
      FT = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      RT = yT.e.map((TT => FT[TT])),
      ST = RT.map((TT => {
        let [wT, NT, dT] = TT;
        return xT.y.findIndex((TT => {
          let [yT, rT, xT] = TT;
          return yT === wT && rT === NT && xT === dT
        }))
      }));

    function AT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const NT = dT.i[TT],
        yT = null === NT || void 0 === NT ? void 0 : NT.meta.rootName,
        mT = WT[wT];
      if (!yT || !mT.roots.has(yT)) return null;
      if ((0, rT.n)(yT)) return (0, xT.K)(NT.name) === wT ? GT : null;
      if (yT === xT.l) return oT;
      if (yT === hT) return NT.name.endsWith("|Water") ? VT : null;
      const [BT, FT] = YT.e[(NT.meta.rot || 1) - 1];
      return (0, xT.O)(mT.makers.has(yT) ? "maker" : "user", [-BT, 0, -FT])
    }

    function DT(TT, wT, NT, yT) {
      let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: YT
      } = WT[rT];
      return RT.some(((oT, VT) => {
        var hT, mT;
        let [WT, BT, FT] = oT;
        const RT = TT(wT + WT, NT + BT, yT + FT),
          DT = AT(RT, rT);
        return null !== DT && YT.has(null !== (hT = null === (mT = dT.i[RT]) || void 0 === mT ? void 0 : mT.meta.rootName) && void 0 !== hT ? hT : "") && !(0, xT.S)(GT, DT, ST[VT])
      }))
    }

    function MT(TT) {
      const wT = dT.i[TT];
      return wT ? (0, xT.K)(wT.name) : null
    }
    let uT = null;

    function fT(TT) {
      if (!uT) {
        uT = new Map;
        for (const TT of ["water", "cryo"])
          for (let wT = 0; wT < 64; wT++)
            for (const NT of [!1, !0]) uT.set((0, rT.r)(TT, wT, NT), {
              Rm: TT,
              mask: wT,
              full: NT
            })
      }
      return uT.get(TT)
    }
    const kT = new Map(Array.from({
      length: rT.j + 1
    }, ((TT, wT) => [(0, rT.s)(wT), wT])));

    function XT(TT, wT, NT, yT, rT, xT) {
      return RT.some(((YT, GT) => {
        var oT, VT, hT;
        let [mT, WT, BT] = YT;
        if (0 === (xT >> GT & 1)) return !1;
        const FT = null !== (oT = null === (VT = dT.i[TT(wT + mT, NT + WT, yT + BT)]) || void 0 === VT ? void 0 : VT.name) && void 0 !== oT ? oT : "",
          RT = fT(FT);
        return RT ? RT.Rm === rT && RT.full : (null !== (hT = function(TT) {
          var wT;
          return null !== (wT = kT.get(TT)) && void 0 !== wT ? wT : null
        }(FT)) && void 0 !== hT ? hT : 0) > 0
      }))
    }
    class UT {
      constructor() {
        this.reshapeOffsets = RT
      }
      handles(TT) {
        return null !== MT(TT)
      }
      affects(TT) {
        var wT, NT;
        return BT.has(null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.meta.rootName) && void 0 !== wT ? wT : "")
      }
      placedBy(TT) {
        var wT;
        return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootName) === rT.d ? rT.g : null
      }
      shape(TT, wT, NT, yT, YT, oT) {
        var VT, hT, mT;
        const WT = null !== (VT = null === (hT = dT.i[YT]) || void 0 === hT ? void 0 : hT.name) && void 0 !== VT ? VT : "",
          BT = oT || WT !== rT.g ? null !== (mT = (0, xT.K)(WT)) && void 0 !== mT ? mT : "water" : function(TT, wT, NT, dT) {
            return RT.some(((yT, rT) => {
              let [YT, oT, VT] = yT;
              const hT = AT(TT(wT + YT, NT + oT, dT + VT), "cryo");
              return null !== hT && "port" !== hT.kind && (0, xT.S)(GT, hT, ST[rT])
            })) ? "cryo" : "water"
          }(TT, wT, NT, yT),
          FT = function(TT, wT, NT, dT) {
            let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              rT = 0;
            return RT.forEach(((YT, oT) => {
              let [VT, hT, mT] = YT;
              const WT = AT(TT(wT + VT, NT + hT, dT + mT), yT);
              WT && (0, xT.S)(GT, WT, ST[oT]) && (rT |= 1 << oT)
            })), rT
          }(TT, wT, NT, yT, BT),
          DT = oT ? function(TT) {
            var wT;
            return !0 === (null === (wT = fT(TT)) || void 0 === wT ? void 0 : wT.full)
          }(WT) : XT(TT, wT, NT, yT, BT, FT);
        return (0, dT.j)((0, rT.r)(BT, FT, DT))
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);