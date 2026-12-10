export const id = 13;
export const ids = [13];
export const modules = {
  40625: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    const mr = new Map;

    function xr(rr) {
      var Wr;
      return null === rr ? null : null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
    }

    function Vr(rr, Wr) {
      return mr.set(rr, Wr), () => {
        mr.get(rr) === Wr && mr.delete(rr)
      }
    }
  },
  64074: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(44179);
    const xr = [0, 0, 0];
    class Vr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xr;
        this.pool = rr, this.origin = Wr, this.count = 0, this.free = []
      }
      take() {
        var rr;
        const Wr = null !== (rr = this.free.pop()) && void 0 !== rr ? rr : this.count++;
        return Wr >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Wr + 1)), this.hide(Wr), Wr
      }
      release(rr) {
        this.hide(rr), this.free.push(rr)
      }
      write(rr, Wr, or, xr) {
        const {
          records: Vr
        } = this.pool, {
          origin: Zr
        } = this, dr = rr * mr.e;
        Vr[dr] = Wr - Zr[0], Vr[dr + 1] = or - Zr[1], Vr[dr + 2] = xr - Zr[2], Vr[dr + mr.i] = 0, this.pool.markDirty(rr)
      }
      hide(rr) {
        this.pool.records[rr * mr.e + mr.i] = 1, this.pool.markDirty(rr)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Zr {
      constructor(rr, Wr, or) {
        this.api = rr, this.model = Wr, this.initialCapacity = or, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(rr) {
        let Wr = this.kinds.get(rr);
        if (void 0 === Wr) {
          const or = this.api.createInstancePool({
            ...this.model,
            item: rr
          }, this.initialCapacity);
          null === or || void 0 === or || or.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Wr = or && new Vr(or, this.origin), this.kinds.set(rr, Wr)
        }
        return Wr
      }
      follow(rr) {
        const {
          origin: Wr
        } = this;
        if (Math.abs(rr[0] - Wr[0]) <= 512 && Math.abs(rr[1] - Wr[1]) <= 512 && Math.abs(rr[2] - Wr[2]) <= 512) return !1;
        Wr[0] = Math.floor(rr[0]), Wr[1] = Math.floor(rr[1]), Wr[2] = Math.floor(rr[2]);
        for (const or of this.kinds.values()) null === or || void 0 === or || or.pool.setOrigin(Wr[0], Wr[1], Wr[2]);
        return !0
      }
      commit() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.commit()
      }
      dispose() {
        for (const rr of this.kinds.values()) null === rr || void 0 === rr || rr.dispose();
        this.kinds.clear()
      }
    }
  },
  64054: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => Jz
    });
    var mr = or(68);
    const xr = [{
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
      Vr = 10;
    let Zr = !0;

    function dr() {
      return Zr
    }

    function Rr(rr) {
      Zr = rr
    }
    const gr = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Xr() {
      return Zr ? xr.length : Vr
    }

    function nr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = xr[rr - 1]) || void 0 === or ? void 0 : or.reactorTier) && void 0 !== Wr ? Wr : 0
    }

    function Sr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nr(rr) > 0;
      return or && !Zr ? "hidden" : rr <= Wr ? "open" : or ? Wr < 5 ? "hidden" : Wr < Vr ? "teaser" : "locked" : "locked"
    }

    function Er(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: mr,
        n: xr
      } = Ur(rr);
      return {
        key: Wr[mr],
        params: {
          [mr]: or ? String(xr) : xr
        }
      }
    }
    const Br = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Nr(rr, Wr) {
      return nr(rr) > 0 && Wr < Vr
    }

    function Ur(rr) {
      const Wr = nr(rr);
      if (Wr > 0) return {
        kind: "atomic",
        n: Wr,
        short: `A${Wr}`
      };
      const or = function(rr) {
        return rr >= 6 && rr <= 10 ? rr - 6 + 1 : 0
      }(rr);
      return or > 0 ? {
        kind: "stage",
        n: or,
        short: `S${or}`
      } : {
        kind: "tier",
        n: rr,
        short: String(rr)
      }
    }

    function zr(rr) {
      return xr[Math.max(1, Math.min(rr, xr.length)) - 1]
    }

    function Dr(rr, Wr) {
      return rr < Wr ? function(rr) {
        var Wr;
        return null !== (Wr = xr[rr]) && void 0 !== Wr ? Wr : null
      }(rr) : null
    }
    const pr = "baf2CoreRequest";

    function Kr(rr) {
      var Wr;
      return null !== (Wr = rr.baf2CoreOpen) && void 0 !== Wr ? Wr : Vr
    }
    const Lr = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function lr(rr) {
      return Lr.includes(rr)
    }
    const Qr = (rr, Wr) => Wr.map((Wr => [Wr, [rr]])),
      Fr = Object.fromEntries([...Qr("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Qr("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Qr("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Qr("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Qr("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Qr("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Qr("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Qr("Parts Bench", ["Focus Lens"]), ...Qr("Machine Bench", ["Laser", "Collider"]), ...Qr("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Qr("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Qr("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Qr("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Qr("Tool Bench", ["Mob Cage"]), ...Qr("Tool Bench", ["Pocket Terminal"]), ...Qr("Tool Bench", ["Comet Beacon"]), ...Qr("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ar(rr) {
      var Wr;
      return null !== (Wr = Fr[rr]) && void 0 !== Wr ? Wr : ["Workbench"]
    }

    function Cr(rr) {
      return ar(rr)[0]
    }
    xr.slice(1).map(((rr, Wr) => `Core Tier ${Wr+2}`));
    var Ar = or(11845);
    const fr = ["on", "hud", "off"];

    function wr(rr) {
      return "on" === rr
    }
    const Or = "baf2RxRequest";

    function kr(rr, Wr) {
      for (var or = arguments.length, mr = new Array(or > 2 ? or - 2 : 0), xr = 2; xr < or; xr++) mr[xr - 2] = arguments[xr];
      return {
        baf2RxAt: [rr[0], rr[1], rr[2]],
        baf2RxVerb: Wr,
        baf2RxArgs: mr
      }
    }
    const hr = 2,
      cr = 4,
      br = 8,
      Gr = 16,
      tr = 32,
      er = 64,
      Ir = 128,
      vr = 256,
      Mr = 512;
    var Jr = or(423);
    const qr = "Mob Farm",
      Hr = {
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
      ur = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Tr = {
        1: 20,
        2: 60,
        3: 120
      },
      Yr = "Caged ",
      sr = " Spawner Block";

    function yr(rr) {
      return `lifeform:${(0,Jr.Td)(rr)}`
    }

    function ir(rr) {
      if (!rr) return null;
      if (rr.startsWith(Yr)) {
        const Wr = rr.slice(6);
        return ur.includes(Wr) ? Wr : null
      }
      if (rr.endsWith(sr)) {
        const Wr = rr.slice(0, -14);
        return void 0 !== Hr[Wr] ? Wr : null
      }
      return null
    }

    function Pr(rr) {
      return !0 === rr.mobFarm
    }

    function jr(rr, Wr) {
      return Tr[Hr[Wr]] * rr.opMs / 1e3
    }
    const rW = new Map;
    const WW = "baf2IslandsRequest",
      oW = "baf2CoopRequest";

    function mW(rr) {
      const Wr = xr.findIndex((Wr => Wr.unlocks.includes(rr)));
      return Wr < 0 ? 1 : Wr + 1
    }

    function xW(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    var VW = or(43308);
    const ZW = "baf2TerminalRequest";

    function dW(rr, Wr) {
      const or = "number" === typeof rr ? rr : "one" === rr ? 1 : "stack" === rr ? 99 : Wr;
      return Math.min(Wr, or)
    }
    const RW = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function gW(rr) {
      return [0, 1, 2, 3].map((Wr => 0 !== (rr & 1 << Wr)))
    }

    function XW(rr) {
      const Wr = [];
      for (let or = 8; or + 2 < rr.length; or += 3) Wr.push([rr[or], rr[or + 1], rr[or + 2]]);
      return {
        focus: [rr[0], rr[1], rr[2]],
        lasers: gW(rr[3]),
        open: gW(rr[4]),
        live: gW(rr[5]),
        on: 1 === rr[6],
        state: RW[rr[7]],
        blockers: Wr
      }
    }
    const nW = "baf2ColRequest",
      SW = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      EW = [{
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
    const BW = "Biomass",
      NW = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function UW(rr) {
      return {
        input: BW,
        inputAmount: 1,
        output: rr,
        outputAmount: 1
      }
    }
    const zW = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      DW = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      pW = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      KW = function(rr, Wr) {
        return {
          input: rr,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Wr,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      LW = function(rr, Wr) {
        return {
          ...KW(rr, Wr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      lW = DW.map((rr => LW(rr, "Biomass", 2))),
      QW = {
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
          recipes: [KW("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), KW("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), KW("Raw Gold", "Gold Grit", 2), KW("Messy Stone", "Sand"), KW("Gravel", "Sand"), KW("Raw Voltite", "Voltite Dust", 2), KW("Moonstone", "Moonstone Dust", 4), KW("Wheat Seeds", "Fertiliser"), KW("Raw Uranium", "Uranium Grit", 2), LW("Mossy Messy Stone", "Sand"), ...lW],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [KW("Iron Grit", "Iron Bar"), KW("Copper Grit", "Copper Bar"), KW("Gold Grit", "Gold Bar"), KW("Raw Iron", "Iron Bar"), KW("Raw Copper", "Copper Bar"), KW("Raw Gold", "Gold Bar"), KW("Sand", "Glass"), KW("Messy Stone", "Stone"), ...Jr.Uc.map((rr => KW(rr, "Charcoal", 1, 4))), KW("Wheat", "Bread", 1, 2), ...DW.map(((rr, Wr) => LW(rr, pW[Wr])))],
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
          recipes: [KW("Iron Bar", "Iron Plate"), KW("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [KW("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [KW("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [KW("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), KW("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), KW("Raw Gold", "Gold Grit", 3), KW("Raw Voltite", "Voltite Dust", 3), KW("Messy Stone", "Sand", 2), KW("Gravel", "Sand", 2), KW("Moonstone", "Moonstone Dust", 6), KW("Raw Uranium", "Uranium Grit", 3), LW("Mossy Messy Stone", "Sand", 2), ...lW],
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
          table: SW
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [KW("Coal", "Diamond", 1, 24), KW("Voltite Dust", "Moonstone", 1, 12)],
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
        ...VW.g
      },
      FW = {
        Crusher: [KW("Spent Pellet", "Glow Dust"), KW("Wheat Seeds", "Biomass"), KW("Wheat", "Biomass"), KW("Dead Bush", "Biomass"), KW("Dusk Moss", "Biomass"), KW("Rotten Flesh", "Biomass"), KW("Bone", "Biomass", 2)],
        "Shatter Mill": [KW("Spent Pellet", "Glow Dust"), KW("Wheat Seeds", "Biomass"), KW("Wheat", "Biomass"), KW("Dead Bush", "Biomass"), KW("Dusk Moss", "Biomass"), KW("Rotten Flesh", "Biomass"), KW("Bone", "Biomass", 2), ...Jr.Uc.map((rr => KW(rr, "Biomass")))],
        Smelter: [KW("Biomass", "Fertiliser", 2)],
        Press: [KW("Coal", "Graphite", 1, 4)]
      },
      aW = "Power Coupler",
      CW = "Advanced Coupler",
      AW = "Nova Coupler",
      fW = [{
        item: aW,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: CW,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: AW,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const wW = new Map;

    function OW(rr) {
      var Wr, or;
      return null !== (Wr = null !== (or = rr.fuelSlot) && void 0 !== or ? or : rr.couplerSlot) && void 0 !== Wr ? Wr : null
    }

    function kW(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!rr.couplable) throw new Error(`${rr.kind} takes no Power Coupler`);
      let or = wW.get(rr);
      or || (or = [], wW.set(rr, or));
      let mr = or[Wr];
      if (!mr) {
        var xr;
        const {
          divisor: Vr,
          powerPerS: Zr
        } = fW[Wr - 1], dr = rr.opMs / Vr, Rr = void 0 !== rr.fluidMade || void 0 !== rr.cryoMade ? rr.powerPerOp : Zr * dr / 1e3;
        mr = {
          ...rr,
          fuelSlot: null,
          couplerSlot: null !== (xr = OW(rr)) && void 0 !== xr ? xr : void 0,
          opMs: dr,
          powerPerOp: Rr,
          coupled: !0
        }, Wr > 1 && (mr = {
          ...mr,
          couplerLevel: Wr
        }), or[Wr] = mr
      }
      return mr
    }
    const hW = new Map;
    const cW = new Map;

    function bW(rr, Wr) {
      if (null === Wr || (or = Wr, !NW.includes(or))) return rr;
      var or;
      let mr = cW.get(Wr);
      return mr || (mr = {
        ...rr,
        recipes: [UW(Wr)]
      }, cW.set(Wr, mr)), mr
    }

    function GW(rr) {
      return !0 === rr.synth
    }
    const tW = (rr, Wr, or, mr) => ({
        output: rr,
        outputAmount: Wr,
        tier: or,
        inputs: mr.map((rr => {
          let [Wr, or] = rr;
          return {
            item: Wr,
            amount: or
          }
        }))
      }),
      eW = Object.fromEntries([tW("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), tW("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), tW("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), tW("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), tW("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), tW("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), tW("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), tW("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), tW("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), tW("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), tW("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), tW("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), tW("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), tW("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), tW("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), tW("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), tW("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), tW("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), tW("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), tW("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), tW("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), tW("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), tW("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), tW("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), tW("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), tW("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), tW("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), tW("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), tW("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), tW("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((rr => [rr.output, rr]))),
      IW = new Map;

    function vW(rr, Wr) {
      let or = QW[rr];
      if (Wr.atomic && (or = function(rr) {
          const Wr = FW[rr.kind];
          if (!Wr) return rr;
          let or = hW.get(rr.kind);
          if (!or) {
            const mr = new Set(Wr.map((rr => rr.input))),
              xr = rr.recipes.filter((rr => !mr.has(rr.input)));
            or = {
              ...rr,
              recipes: [...xr, ...Wr]
            }, hW.set(rr.kind, or)
          }
          return or
        }(or)), or.synth) return bW(or, Wr.taught);
      if (Wr.coupled && or.couplable) return kW(or, Wr.level);
      const mr = or.inputSlots && null !== Wr.taught ? eW[Wr.taught] : void 0;
      if (!mr) return or;
      const xr = `${rr}|${mr.output}`;
      let Vr = IW.get(xr);
      return Vr || (Vr = {
        ...or,
        bench: mr
      }, IW.set(xr, Vr)), Vr
    }
    const MW = ["Diamond", "Moonstone"];

    function JW(rr) {
      return new Set(rr.flatMap((rr => rr.bonus ? [rr.output, rr.bonus.item] : [rr.output])).filter((rr => !MW.includes(rr))))
    }
    const qW = Object.values(QW).flatMap((rr => rr.recipes));
    JW(qW.filter((rr => !0 !== rr.nuclear))), JW([...qW.filter((rr => !0 === rr.nuclear)), ...Object.values(FW).flat()]);

    function HW(rr) {
      return null === rr.inputSlot && void 0 === rr.inputSlots && void 0 === rr.powerMade && void 0 === rr.fluidMade && !rr.treeCutter && void 0 === rr.table
    }

    function uW(rr) {
      return !0 === rr.treeCutter
    }
    const TW = ["Voltite Cell"];

    function YW(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = rr.fuels) || void 0 === or ? void 0 : or.some((rr => TW.includes(rr)))) && void 0 !== Wr && Wr
    }
    const sW = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Jr.Uc.map((rr => [rr, 8e3]))),
        ...Object.fromEntries(Jr.id.map((rr => [rr, 2e3]))),
        "Voltite Cell": 12e4
      },
      yW = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      iW = {
        "Uranium Deposit": 4e3
      };

    function PW(rr) {
      var Wr;
      return null !== (Wr = Object.keys(yW).find((Wr => yW[Wr] === rr))) && void 0 !== Wr ? Wr : null
    }

    function jW(rr) {
      return zW.includes(rr)
    }

    function ro(rr) {
      return !0 !== rr.nuclear || dr()
    }
    var Wo = or(412);
    var oo = or(11927),
      mo = or(11851),
      xo = or(11934),
      Vo = or(11920);
    const Zo = "Reactor Controller",
      Ro = "Reactor Port",
      go = "Battery Cell",
      Xo = ["fuel", "water", "waste"],
      no = {
        fuel: Ro,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      So = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Eo = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Bo = "Reactor Frame",
      No = "Reactor Glass",
      Uo = {
        edge: [Bo],
        cap: [No, Ro],
        wall: [No, Ro],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Zo]
      },
      zo = {
        edge: [go],
        cap: [go],
        wall: [go],
        inside: [go],
        ctrl: [go]
      },
      Do = ["edge", "cap", "wall", "inside"],
      po = ["Reactor Slag"];

    function Ko(rr) {
      return po.includes(Lo(rr))
    }

    function Lo(rr) {
      const Wr = rr.indexOf("|");
      return Wr < 0 ? rr : rr.slice(0, Wr)
    }

    function Qo(rr) {
      return Lo(rr) === Zo ? "reactor" : null
    }

    function Fo(rr) {
      return Lo(rr) !== Ro ? null : rr.endsWith("|Water") ? "water" : rr.endsWith("|Waste") ? "waste" : "fuel"
    }

    function ao(rr) {
      const Wr = Fo(rr);
      return null === Wr ? null : fo(no[Xo[(Xo.indexOf(Wr) + 1) % Xo.length]], function(rr) {
        return rr.includes(Co)
      }(rr))
    }
    const Co = "|meta|rot1|Formed",
      Ao = new Set([Bo, No, Ro]);

    function fo(rr, Wr) {
      var or;
      const mr = Lo(rr);
      if (!Ao.has(mr)) return rr;
      if (mr !== Ro) return Wr ? mr + Co : mr;
      const xr = null !== (or = Fo(rr)) && void 0 !== or ? or : "fuel";
      return Wr ? "fuel" === xr ? mr + Co : `${mr}${Co}|${"water"===xr?"Water":"Waste"}` : no[xr]
    }

    function wo(rr, Wr) {
      const or = so(rr, Wr);
      if ("Air" === or) return !1;
      const mr = "reactor" === rr ? Uo : zo;
      return Do.some((rr => mr[rr].includes(or))) || "reactor" === rr && po.includes(or)
    }

    function Oo(rr) {
      return Eo[rr]
    }

    function ko(rr) {
      var Wr;
      return null !== (Wr = So[rr]) && void 0 !== Wr ? Wr : So[1]
    }

    function ho(rr) {
      const [Wr, , or] = ko(rr);
      return [or, 0, -Wr]
    }

    function co(rr, Wr, or, mr, xr, Vr) {
      return {
        ctrl: [rr[0], rr[1], rr[2]],
        rot: So[Wr] ? Wr : 1,
        w: or,
        h: mr,
        d: xr,
        cu: Vr[0],
        cv: Vr[1]
      }
    }

    function bo(rr, Wr) {
      return "reactor" === rr ? [Math.floor((Wr - 1) / 2), 0] : [0, 0]
    }

    function Go(rr, Wr, or, mr, xr) {
      let Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr.rot;
      if (or === rr.w && mr === rr.h && xr === rr.d && Vr === rr.rot) return rr;
      const [Zr] = bo(Wr, rr.w);
      if (rr.cu === Zr && rr.cv <= 1) return co(rr.ctrl, Vr, or, mr, xr, bo(Wr, or));
      const dr = (rr, Wr) => Math.max(1, Math.min(Wr, rr));
      return co(rr.ctrl, Vr, or, mr, xr, [dr(rr.cu, or - 2), 0 === rr.cv ? 0 : dr(rr.cv, mr - 2)])
    }
    const to = 11,
      eo = 2 * to + 1;
    new Uint8Array(eo * eo * eo);

    function Io(rr) {
      return rr.w * rr.h * rr.d
    }

    function vo(rr) {
      const Wr = ho(rr.rot);
      return [rr.ctrl[0] - Wr[0] * rr.cu, rr.ctrl[1] - rr.cv, rr.ctrl[2] - Wr[2] * rr.cu]
    }

    function Mo(rr) {
      return rr.cv * rr.d * rr.w + rr.cu
    }

    function Jo(rr, Wr) {
      const or = Wr % rr.w,
        mr = Math.floor(Wr / rr.w) % rr.d;
      return [or, Math.floor(Wr / (rr.w * rr.d)), mr]
    }

    function qo(rr, Wr) {
      const [or, mr, xr] = Jo(rr, Wr), Vr = vo(rr), Zr = ko(rr.rot), dr = ho(rr.rot);
      return [Vr[0] + dr[0] * or - Zr[0] * xr, Vr[1] + mr, Vr[2] + dr[2] * or - Zr[2] * xr]
    }

    function Ho(rr, Wr) {
      const or = vo(rr),
        mr = ko(rr.rot),
        xr = ho(rr.rot),
        Vr = Wr[0] - or[0],
        Zr = Wr[2] - or[2],
        dr = Vr * xr[0] + Zr * xr[2],
        Rr = -(Vr * mr[0] + Zr * mr[2]),
        gr = Wr[1] - or[1];
      return dr < 0 || dr >= rr.w || gr < 0 || gr >= rr.h || Rr < 0 || Rr >= rr.d ? -1 : (gr * rr.d + Rr) * rr.w + dr
    }

    function uo(rr, Wr) {
      if (Wr === Mo(rr)) return "ctrl";
      const [or, mr, xr] = Jo(rr, Wr), Vr = 0 === mr || mr === rr.h - 1, Zr = Number(0 === or || or === rr.w - 1) + Number(Vr) + Number(0 === xr || xr === rr.d - 1);
      return Zr >= 2 ? "edge" : 1 === Zr ? Vr ? "cap" : "wall" : "inside"
    }

    function To(rr, Wr) {
      const [or, mr, xr] = Jo(rr, Wr);
      return 0 === or || or === rr.w - 1 || 0 === mr || mr === rr.h - 1 || 0 === xr || xr === rr.d - 1 ? -1 : ((mr - 1) * (rr.d - 2) + (xr - 1)) * (rr.w - 2) + (or - 1)
    }

    function Yo(rr, Wr) {
      const or = rr.w - 2,
        mr = rr.d - 2,
        xr = Wr % or + 1,
        Vr = Math.floor(Wr / or) % mr + 1;
      return ((Math.floor(Wr / (or * mr)) + 1) * rr.d + Vr) * rr.w + xr
    }

    function so(rr, Wr) {
      const or = Lo(Wr);
      return "reactor" === rr && or === Zo ? Bo : or
    }

    function yo(rr, Wr, or) {
      const mr = "ctrl" === Wr ? Lo(or) : so(rr, or);
      return ("reactor" === rr ? Uo : zo)[Wr].includes(mr) ? "ok" : "Air" === mr ? "missing" : wo(rr, or) ? "wrong" : "blocked"
    }

    function io(rr, Wr) {
      return "battery" === rr ? go : "inside" === Wr ? null : function(rr, Wr) {
        if ("inside" === Wr || "ctrl" === Wr || "battery" === rr) return null;
        return "edge" === Wr ? Bo : No
      }(rr, Wr)
    }
    const Po = {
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
      jo = "Collider",
      rm = "Laser",
      Wm = "Star Alloy",
      om = "Glow Dust",
      mm = [jo, "_Collider Focus"];

    function xm(rr) {
      return mm.indexOf(Lo(rr))
    }

    function Vm(rr) {
      return Lo(rr) === rm
    }

    function Zm(rr) {
      return [
        [rr[0], rr[1], rr[2]],
        [rr[0], rr[1] + 1, rr[2]]
      ]
    }
    const dm = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Rm(rr, Wr, or) {
      const mr = dm[Wr];
      return [rr[0] + mr[0] * or, rr[1], rr[2] + mr[2] * or]
    }

    function gm(rr, Wr) {
      if (Wr[1] !== rr[1]) return null;
      const or = Wr[0] - rr[0],
        mr = Wr[2] - rr[2];
      if (0 !== or === (0 !== mr)) return null;
      const xr = Math.abs(or + mr);
      if (xr > Po.LASER_D) return null;
      return {
        dir: mr < 0 ? 0 : or > 0 ? 1 : mr > 0 ? 2 : 3,
        Cg: xr
      }
    }

    function Xm(rr, Wr, or) {
      const mr = Wr => Math.abs(rr[0] - Wr[0]) <= 1 && Math.abs(rr[1] - Wr[1]) <= 1;
      return mr(Wr) || mr(or)
    }

    function nm(rr, Wr) {
      return function(rr, Wr, or, mr) {
        return [0, 1, 2, 3].map((xr => {
          for (let Vr = 1; Vr <= Po.LASER_D; Vr++) {
            const Zr = Rm(rr, xr, Vr);
            if (Xm([Zr[0], Zr[2]], Wr, or) || !mr(Zr)) return !1
          }
          return !0
        }))
      }(Zm(rr)[1], Wr.spawnXZ, Wr.coreXZ, (rr => rr[1] >= oo.s && rr[1] < oo.s + oo.v && rr[0] >= Wr.minXZ[0] && rr[0] <= Wr.maxXZ[0] && rr[2] >= Wr.minXZ[1] && rr[2] <= Wr.maxXZ[1]))
    }
    const Sm = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Em(rr) {
      return Math.max(48 + 16 * rr, zr(rr).machineAllowance)
    }
    const Bm = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Nm(rr) {
      const Wr = rr.split("|")[0];
      return Bm.includes(Wr) ? "Solar Panel" : Wr === xo.b ? "Fluid Pipe" : xm(Wr) >= 0 ? "Collider" : (or = Wr, Sm.includes(or) ? Wr : null);
      var or
    }
    const Um = "buildAFactory2Game:solarPanelDescription";
    const zm = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Dm(rr, Wr) {
      var or;
      return null !== (or = zm.find((or => {
        var mr;
        return (null !== (mr = rr.level(or)) && void 0 !== mr ? mr : 0) >= Wr
      }))) && void 0 !== or ? or : null
    }
    const pm = "buildAFactory2Game:";
    let Km = null;
    const Lm = {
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
      lm = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Qm = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Fm = {
        "Loot Chest": `${pm}lookRuinChestName`
      };

    function am(rr, Wr) {
      var or, mr, xr;
      let Vr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr;
      if ("Solar Panel" === Nm(Wr)) return {
        name: (0, Jr.$d)(rr.displayName("Solar Panel")),
        detail: Um,
        detailItem: null
      };
      const Zr = Wr.endsWith(" Ore"),
        Rr = (Km ??= new Set([...Object.keys((0, mo.h)()), ...Object.keys((0, xo.q)())].map((rr => rr.split("|")[0]))), Km).has(Wr),
        gr = Zr || Rr ? null : function(rr) {
          var Wr;
          return rr.endsWith(" Log") && !rr.startsWith("Barkless ") ? "lookLog" : rr.endsWith(" Sapling") ? "lookSapling" : rr.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Wr = Lm[rr]) && void 0 !== Wr ? Wr : null
        }(Wr);
      if (!rr.isBlock(Wr) || !Zr && !Rr && null === gr) return null;
      const Xr = null !== (or = Fm[Wr]) && void 0 !== or ? or : (0, Jr.$b)(Wr, null !== (mr = rr.displayName(Vr)) && void 0 !== mr ? mr : rr.displayName(Wr));
      if (null !== gr) return {
        name: Xr,
        detail: `${pm}${gr}`,
        detailItem: null
      };
      const nr = null !== (xr = lm[Wr]) && void 0 !== xr ? xr : dr() ? Qm[Wr] : void 0;
      if (Rr && void 0 !== nr) return {
        name: Xr,
        detail: `${pm}${nr}`,
        detailItem: null
      };
      const Sr = yW[Wr];
      if (void 0 !== Sr) return {
        name: Xr,
        detail: `${pm}lookDeposit`,
        detailItem: (0, Jr.$b)(Sr, rr.displayName(Sr))
      };
      const Er = rr.harvestLevel(Wr);
      if (Zr && "rock" === rr.harvestType(Wr) && 0 !== Er) {
        const Wr = Dm(rr, null !== Er && void 0 !== Er ? Er : 0);
        if (Wr === zm[0]) return {
          name: Xr,
          detail: `${pm}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Wr) return {
          name: Xr,
          detail: `${pm}lookPickaxe`,
          detailItem: (0, Jr.$b)(Wr, rr.displayName(Wr))
        }
      }
      return {
        name: Xr,
        detail: (0, Jr.$d)(rr.description(Wr)),
        detailItem: null
      }
    }

    function Cm(rr) {
      return rr < oo.s - 24
    }
    const Am = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const fm = "Wrench",
      wm = "Nova Wrench";

    function Om(rr) {
      return rr === fm || rr === wm
    }
    const km = [...oo.I, "Belt Lift", "Belt Drop"];
    const hm = ["Belt Lift", "Belt Drop"],
      cm = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function bm(rr) {
      return rr.split("|")[0]
    }

    function Gm(rr) {
      const Wr = /\|rot(\d)/.exec(rr);
      return Wr ? Number(Wr[1]) : 1
    }

    function tm(rr) {
      return rr % 4 + 1
    }

    function em(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Wr && "" === or ? rr : `${rr}|meta|rot${Wr}${or}`
    }

    function Im(rr) {
      return bm(rr) === oo.C ? (0, oo.Q)(rr) ? "gateRight" : "gateLeft" : (0, oo.V)(rr)
    }

    function Mm(rr) {
      const Wr = bm(rr),
        or = Gm(rr);
      if (oo.I.includes(Wr)) return (0, oo.L)(Wr, tm(or), null);
      if (Wr === oo.i) return (0, oo._)(tm(or), (0, oo.S)(rr));
      if (Wr === oo.D) {
        const mr = cm[(0, oo.V)(rr)];
        return null === mr ? em(Wr, tm(or)) : em(Wr, or, oo.F[mr])
      }
      return Wr === oo.C ? (0, oo.Q)(rr) ? em(Wr, tm(or)) : em(Wr, or, oo.o) : Vo.e.includes(Wr) && !hm.includes(Wr) || jW(Wr) ? em(Wr, tm(or)) : null
    }

    function Jm(rr) {
      return Vo.e.includes(rr) || jW(rr) || null !== Nm(rr)
    }

    function qm(rr) {
      return "Solar Panel" === Nm(rr)
    }
    const Hm = "buildAFactory2Game:",
      um = {
        leftFront: `${Hm}lookSplitDetail_leftFront`,
        frontRight: `${Hm}lookSplitDetail_frontRight`,
        gateRight: `${Hm}lookGateDetail_gateRight`
      };

    function Tm(rr, Wr) {
      var or;
      let mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const xr = Im(rr),
        Vr = null === xr ? null : `${Hm}${xr.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${xr}`,
        Zr = null === xr ? null : null !== (or = um[xr]) && void 0 !== or ? or : null;
      if (Om(Wr) && mr) {
        const or = bm(rr);
        return Wr === wm && dr() && function(rr) {
          return km.includes(bm(rr))
        }(rr) ? {
          mode: Vr,
          detail: Zr,
          next: `${Hm}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Vr,
          detail: Zr,
          next: Jm(or) && !qm(or) ? `${Hm}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Rr = Om(Wr) ? Mm(rr) : null;
      if (null === Rr) return {
        mode: Vr,
        detail: Zr,
        next: null,
        nextState: null
      };
      const gr = Im(Rr);
      return null === gr || Gm(Rr) !== Gm(rr) ? {
        mode: Vr,
        detail: Zr,
        next: `${Hm}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Vr,
        detail: Zr,
        next: `${Hm}lookWrenchNext`,
        nextState: `${Hm}lookWrenchState_${gr}`
      }
    }
    const Ym = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const sm = "Arc Caster",
      ym = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      im = (Object.values(ym), "Jet Chestplate"),
      Pm = "Nova Jet Chestplate",
      jm = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      rx = Object.values(jm);

    function Wx(rr, Wr, or) {
      return Math.min(function(rr) {
        return dr() && nr(rr) >= 5 ? 20 : 10
      }(or), Math.floor(function(rr, Wr) {
        return Math.max(0, rr) + (dr() ? Math.max(0, Wr) : 0)
      }(rr, Wr) / 5))
    }

    function ox(rr, Wr, or) {
      const mr = Wx(Wr, or, rr),
        xr = nr(rr),
        Vr = (xr >= 3 ? 55 : xr >= 1 ? 50 : rr >= 8 ? 45 : 30) + mr,
        Zr = Math.max(100 + mr, 2 * Vr);
      return {
        arcDamage: Vr,
        arcPierce: rr >= 7 ? 2 : 1,
        arcChain: rr >= 10,
        barrierMax: (xr >= 4 ? 100 : xr >= 2 ? 90 : rr >= 9 ? 80 : rr >= 6 ? 60 : 40) + 5 * mr,
        barrierRegenPerS: xr >= 5 ? 20 : rr >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * mr,
        novaShieldRegenPerS: 32,
        bladeDamage: Zr,
        bladePunch: Math.round(.5 * Zr),
        forgeRank: mr
      }
    }
    const mx = {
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
    var xx = or(40625),
      Vx = or(3978),
      Zx = or(3976),
      dx = or(20),
      Rx = or(1920),
      gx = or(1247),
      Xx = or.n(gx);

    function nx(rr) {
      return !0 === rr.field
    }
    const Sx = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Ex(rr) {
      return Sx.has(rr) ? `buildAFactory2Game:itemPlural_${(0,Jr.Td)(rr)}` : null
    }
    var Bx = or(1329),
      Nx = or(1644),
      Ux = or(2439),
      zx = or(2286),
      Dx = or(1672),
      px = or(40616),
      Kx = or(25),
      Lx = or(40613),
      lx = or(44183);
    const Qx = "baf2QuestView",
      Fx = "baf2PlayerY",
      ax = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Cx {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = rr, this.view = {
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
      set(rr, Wr) {
        var or, mr, xr, Vr, Zr, dr, Rr, gr;
        const Xr = JSON.stringify(rr.baf2QuestName) === JSON.stringify(this.view.name),
          nr = new Set(this.view.rows.filter((rr => rr.done)).map((rr => rr.id))),
          Sr = new Set(this.view.rows.filter((rr => rr.justFinished)).map((rr => rr.id))),
          Er = rr.baf2QuestSide,
          Br = null !== Er && !0 === rr.baf2QuestSideFocus;
        let Nr = !1,
          Ur = 0;
        const zr = rr.baf2QuestSteps.map((rr => {
            const Wr = bx(rr, ax.has(rr[0]) ? rr[0] : "" + Ur++),
              or = Xr && Wr.done && !nr.has(Wr.id);
            return Wr.justFinished = or || Xr && Wr.done && Sr.has(Wr.id), Nr ||= or, Wr
          })),
          Dr = cx(zr);
        Dr >= 0 && !Br && (zr[Dr].current = !0);
        const pr = !Xr && null !== rr.baf2QuestName,
          Kr = JSON.stringify(Er && [Er[0], Er[1]]),
          Lr = Kr === JSON.stringify(null !== (or = null === (mr = this.view.side) || void 0 === mr ? void 0 : mr.name) && void 0 !== or ? or : null),
          lr = null !== Er && !this.sidesSeen.has(Kr);
        lr && this.sidesSeen.add(Kr), this.serverTutorial = null !== (xr = rr.baf2QuestTutorial) && void 0 !== xr ? xr : "on", (null !== (Vr = rr.baf2QuestTutorialSeq) && void 0 !== Vr ? Vr : 0) >= this.pickSeq && this.endPick();
        const Qr = !Xr || !Lr || rr.baf2QuestTier !== this.view.tier;
        this.view = {
          name: rr.baf2QuestName,
          rows: zr,
          reward: rr.baf2QuestReward,
          goal: rr.baf2QuestGoal,
          pulse: this.view.pulse + (Nr || pr ? 1 : 0),
          itemNames: Wr,
          side: Er && {
            name: [Er[0], Er[1]],
            row: {
              ...bx(Er[2], "side"),
              current: Br
            },
            goal: null !== (Zr = Er[3]) && void 0 !== Zr ? Zr : null
          },
          sideCameUpAt: lr ? Date.now() : this.view.sideCameUpAt,
          tier: rr.baf2QuestTier,
          core: rr.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (dr = rr.baf2QuestAlso) && void 0 !== dr ? dr : [],
          depth: null !== (Rr = rr.baf2QuestDepth) && void 0 !== Rr ? Rr : null,
          tutorial: null !== (gr = this.pickedTutorial) && void 0 !== gr ? gr : this.serverTutorial,
          tutorialKnown: !0
        }, this.Un(), Nr && this.scheduleClear(), Qr && this.requestBook()
      }
      setTutorial(rr) {
        return this.endPick(), this.pickedTutorial = rr, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Un()
        }), lx.b), this.view = {
          ...this.view,
          tutorial: rr
        }, this.Un(), this.pickSeq
      }
      onPlayerY(rr) {
        const Wr = Math.floor(rr);
        Wr !== this.playerY && (this.playerY = Wr, this.view.depth && Kx.l.Un(Fx, Wr))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(rr) {
        this.view = {
          ...this.view,
          chapters: rr.baf2BookChapters
        }, this.Un()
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
            rows: this.view.rows.map((rr => rr.justFinished ? {
              ...rr,
              justFinished: !1
            } : rr))
          }, this.Un()
        }), 2400)
      }
      Un() {
        Kx.l.Un(Qx, this.view, !0)
      }
    }

    function Ax(rr, Wr) {
      return rr.sideCameUpAt > 0 && Wr - rr.sideCameUpAt < 2400
    }

    function fx(rr) {
      return (null === rr.name || wx(rr)) && null === rr.side && null !== rr.chapters
    }

    function wx(rr) {
      var Wr;
      return "quest_forgeOngoing" === (null === (Wr = rr.name) || void 0 === Wr ? void 0 : Wr[0])
    }

    function Ox(rr) {
      return rr.filter((rr => !ax.has(rr.key)))
    }

    function kx(rr) {
      return rr.key.startsWith("stepCraft")
    }

    function hx(rr, Wr) {
      const or = new Set,
        mr = rr.side ? [...rr.rows, rr.side.row] : rr.rows;
      for (const Vr of mr)
        if (!Vr.done) {
          !Vr.item || Wr && !kx(Vr) || or.add(Vr.item);
          for (const [rr, Wr, mr] of null !== (xr = Vr.chips) && void 0 !== xr ? xr : []) {
            var xr;
            Wr < mr && or.add(rr)
          }
        } return or
    }

    function cx(rr) {
      const Wr = rr.findIndex((rr => !rr.done && !rr.away));
      return Wr >= 0 ? Wr : rr.findIndex((rr => !rr.done))
    }

    function bx(rr, Wr) {
      let [or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr] = rr;
      return {
        id: Wr,
        key: or,
        params: mr,
        item: xr,
        amount: Vr,
        total: Zr,
        done: dr,
        chips: null !== Rr && void 0 !== Rr ? Rr : null,
        current: !1,
        away: !0 === gr,
        madeFor: null !== Xr && void 0 !== Xr ? Xr : [],
        also: null !== nr && void 0 !== nr ? nr : [],
        justFinished: !1
      }
    }
    const Gx = "baf2QuestItems",
      tx = new Set;
    let ex = new Set,
      Ix = null;

    function vx(rr) {
      const Wr = wr(rr.tutorial),
        or = Wr ? hx(rr, !0) : tx;
      "inventory" === dx.d.get("openInGameMenuName") ? (Ix = null, (0, Lx.t)(or)) : Ix = or;
      const mr = Wr ? hx(rr, !1) : tx;
      (0, px.c)(mr, ex) || (ex = mr, Kx.l.Un(Gx, ex))
    }

    function Mx() {
      return (0, Dx.d)(Gx, (() => ex))
    }
    var Jx = or(64058);
    const qx = [{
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

    function Hx(rr, Wr) {
      return [`Deposit Seed (${rr})`, {
        item: yW[`${rr} Deposit`],
        amount: Wr
      }]
    }
    const ux = Object.fromEntries([Hx("Coal", 8), Hx("Iron", 8), Hx("Copper", 8), Hx("Gold", 6), Hx("Voltite", 4), Hx("Uranium", 4)]),
      Tx = "Relay Coil",
      Yx = new Map;

    function sx(rr) {
      let Wr = Yx.get(rr);
      if (!Wr) {
        const or = Math.max(1, rr);
        Wr = qx.filter((rr => {
          var Wr;
          return or >= rr.fromTier && or <= (null !== (Wr = rr.untilTier) && void 0 !== Wr ? Wr : 1 / 0)
        })).map((rr => rr.later && or >= rr.later.tier ? {
          ...rr,
          weight: rr.later.weight
        } : rr)), Yx.set(rr, Wr)
      }
      return Wr
    }

    function yx(rr) {
      return sx(rr).some((rr => {
        let {
          item: Wr
        } = rr;
        return Wr === Tx
      }))
    }

    function ix(rr) {
      return rr.startsWith("Deposit Seed (")
    }

    function Px(rr, Wr) {
      const or = sx(rr);
      return Wr ? or.filter((rr => Wr(rr.item))) : or
    }

    function jx(rr) {
      return rr.reduce(((rr, Wr) => rr + Wr.weight), 0)
    }

    function rV(rr, Wr) {
      const or = Px(rr, Wr),
        mr = jx(or);
      return or.map((rr => ({
        find: rr,
        chance: rr.weight / mr
      })))
    }
    const WV = 6e4,
      oV = new Intl.NumberFormat("en-US");

    function mV(rr, Wr) {
      const or = rr >= 10 ? Math.round(rr) : Math.round(10 * rr) / 10;
      return 0 === or ? "0" : `${Wr}${oV.format(or)}`
    }

    function xV(rr) {
      return rr < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? oV.format(rr) : rr < 1e6 ? `${rr<1e5?Math.floor(rr/100)/10:Math.floor(rr/1e3)}k` : Math.floor(rr / 1e5) / 10 + "M"
    }

    function VV(rr) {
      return rr < 0 ? "\u2212" + -rr : String(rr)
    }

    function ZV(rr, Wr) {
      const or = Math.max(1, Math.round(Wr));
      if (or < 60) return rr("buildAFactory2Game:durationSeconds", {
        seconds: String(or)
      });
      const mr = Math.round(or / 60);
      if (mr < 60) return rr("buildAFactory2Game:durationMinutes", {
        minutes: String(mr)
      });
      const xr = String(Math.floor(mr / 60));
      return mr % 60 === 0 ? rr("buildAFactory2Game:durationWholeHours", {
        hours: xr
      }) : rr("buildAFactory2Game:durationHours", {
        hours: xr,
        minutes: String(mr % 60)
      })
    }
    var dV = or(64061),
      RV = or(1425);

    function gV(rr, Wr) {
      return null !== rr && rr > Wr + 1
    }

    function XV(rr) {
      const Wr = 100 * rr;
      return String(Wr <= 0 || Wr >= 1 ? Math.round(Wr) : Math.max(.1, Math.round(10 * Wr) / 10))
    }

    function nV(rr) {
      let {
        item: Wr,
        amount: or
      } = rr;
      return (0, RV.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, RV.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), or > 1 && (0, RV.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", or]
        })]
      })
    }

    function SV(rr) {
      let {
        label: Wr,
        names: or
      } = rr;
      const [xr, Vr] = (0, mr.useState)(!1), Zr = or.join(" / ");
      return (0, RV.jsxs)(RV.Fragment, {
        children: [(0, RV.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Zr,
          "aria-expanded": xr,
          onClick: () => {
            Vr(!xr)
          },
          children: Wr
        }), xr && (0, RV.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Zr
        })]
      })
    }

    function EV(rr) {
      let {
        tier: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), {
        key: mr,
        params: xr
      } = Er(Wr, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Vr = or(`buildAFactory2Game:${mr}`, xr);
      return (0, RV.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, RV.jsx)(Nx.e, {
          name: "lock"
        }), Vr]
      })
    }
    const BV = (0, mr.createContext)(null);

    function NV() {
      const {
        t: rr
      } = (0, Bx.v)(), Wr = (0, mr.useContext)(BV);
      return (0, mr.useEffect)((() => null === Wr || void 0 === Wr ? void 0 : Wr()), [Wr]), (0, RV.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: rr("buildAFactory2Game:recipeForQuest"),
        "aria-label": rr("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function UV(rr) {
      let {
        title: Wr,
        count: or,
        children: xr,
        startOpen: Vr = !0
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), [dr, Rr] = (0, mr.useState)((() => Vr && !(0, dV.b)())), [gr, Xr] = (0, mr.useState)(0), nr = (0, mr.useCallback)((() => (Xr((rr => rr + 1)), () => {
        Xr((rr => rr - 1))
      })), []);
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2Recipes", {
          Open: dr
        }),
        children: [(0, RV.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Rr(!dr)
          },
          "aria-expanded": dr,
          children: [Zr("buildAFactory2Game:recipesToggle", {
            title: Wr,
            count: String(or)
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: dr ? "\u25be" : "\u25b8"
          })]
        }), dr && (0, RV.jsxs)(BV.Provider, {
          value: nr,
          children: [(0, RV.jsx)("ul", {
            className: "Baf2RecipeList",
            children: xr
          }), gr > 0 && (0, RV.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, RV.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Zr("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const zV = "buildAFactory2Game:",
      DV = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const pV = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      KV = {
        "Uranium Grit": Vr,
        "Raw Uranium": Vr
      };

    function LV(rr) {
      var Wr;
      return null !== (Wr = KV[rr]) && void 0 !== Wr ? Wr : Math.max(mW(rr), pV[rr] ? mW(pV[rr]) : 1, function(rr) {
        const Wr = xr.findIndex((Wr => Wr.cost.some((Wr => Wr.item === rr))));
        return Wr > Vr ? Wr : 1
      }(rr))
    }

    function lV(rr, Wr) {
      return QV(Wr) ? LV(Wr) : function(rr) {
        if (DV.has(rr)) return 1;
        const Wr = xr.findIndex((Wr => Wr.newDeposits.some((Wr => {
          let {
            block: or
          } = Wr;
          return or === rr
        }))));
        return Wr < 0 ? 1 : Wr + 1
      }(rr)
    }

    function QV(rr) {
      return rr in KV || nr(LV(rr)) > 0
    }

    function FV(rr, Wr) {
      return vW(rr, {
        coupled: !1,
        taught: null,
        atomic: dr() && Wr >= 11
      }).recipes
    }

    function aV(rr, Wr) {
      const or = Sr(rr, Wr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nr(rr) > 0);
      return "open" === or || "locked" === or
    }

    function CV(rr, Wr) {
      return rr.map(((rr, or) => ({
        value: rr,
        idx: or,
        tier: Wr(rr)
      }))).sort(((rr, Wr) => rr.tier - Wr.tier || rr.idx - Wr.idx)).map((rr => {
        let {
          value: Wr
        } = rr;
        return Wr
      }))
    }

    function AV(rr, Wr, or) {
      const mr = Sr(rr, Wr);
      if ("hidden" === mr || "open" === mr) return null;
      if ("teaser" === mr) return {
        tag: {
          translationKey: `${zV}${or?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${zV}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const xr = Er(rr, {
          tier: or ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Vr = Er(rr, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${zV}${xr.key}`,
          params: xr.params
        },
        reason: {
          translationKey: `${zV}${Vr.key}`,
          params: Vr.params
        }
      }
    }

    function fV(rr) {
      return !ix(rr)
    }

    function wV(rr) {
      let {
        seconds: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)();
      return (0, RV.jsx)(UV, {
        title: or("buildAFactory2Game:recipesCuts", {
          seconds: Wr
        }),
        count: 1,
        children: (0, RV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RV.jsx)(nV, {
            item: "Maple Sapling",
            amount: 1
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RV.jsx)(nV, {
            item: "Maple Log",
            amount: 1
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipeName",
            children: or("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function OV(rr) {
      let {
        fertilised: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)();
      return (0, RV.jsxs)(UV, {
        title: or("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, RV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RV.jsx)(nV, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RV.jsx)(nV, {
            item: "Wheat",
            amount: 1
          }), (0, RV.jsx)(nV, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipeName",
            children: or("buildAFactory2Game:recipeField")
          })]
        }), (0, RV.jsxs)("li", {
          className: Xx()("Baf2Recipe", {
            InUse: Wr
          }),
          children: [(0, RV.jsx)(nV, {
            item: "Fertiliser",
            amount: 1
          }), (0, RV.jsx)("span", {
            className: "Baf2RecipeName",
            children: or("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function kV(rr) {
      let {
        tier: Wr,
        seconds: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = function(rr) {
        return rr >= 5 ? EW : SW
      }(Wr);
      return (0, RV.jsx)(UV, {
        title: mr("buildAFactory2Game:recipesBringsUp", {
          seconds: or
        }),
        count: xr.length,
        children: xr.map((rr => {
          let {
            item: Wr,
            chance: or
          } = rr;
          return (0, RV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RV.jsx)(nV, {
              item: Wr,
              amount: 1
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(mr, Wr)
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: mr("buildAFactory2Game:recipeChance", {
                percent: XV(or)
              })
            })]
          }, Wr)
        }))
      })
    }

    function hV(rr) {
      let {
        tier: Wr,
        seconds: or,
        noSeeds: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), Vr = Mx(), Zr = rV(Wr, mr ? fV : void 0), dr = mr && rV(Wr).length > Zr.length, Rr = yx(Wr);
      return (0, RV.jsxs)(UV, {
        title: xr("buildAFactory2Game:recipesRecycles", {
          seconds: or
        }),
        count: Zr.length,
        children: [Zr.map((rr => {
          let {
            find: Wr,
            chance: or
          } = rr;
          return (0, RV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Vr.has(Wr.item) && (0, RV.jsx)(NV, {}), (0, RV.jsx)(nV, {
              item: Wr.item,
              amount: Wr.amount
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(xr, Wr.item)
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: xr("buildAFactory2Game:recipeChance", {
                percent: XV(or)
              })
            })]
          }, Wr.item)
        })), dr && (0, RV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RV.jsx)("span", {
            className: "Baf2RecipeName",
            children: xr("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Rr && (0, RV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RV.jsx)("span", {
            className: "Baf2RecipeName",
            children: xr("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function cV(rr) {
      let {
        tier: Wr,
        seconds: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = Object.entries(ux).filter((rr => {
        let [, {
          item: or
        }] = rr;
        return aV(LV(or), Wr, QV(or))
      }));
      return (0, RV.jsx)(UV, {
        title: mr("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: or
        }),
        count: xr.length,
        children: xr.map((rr => {
          let [Wr, {
            item: or,
            amount: xr
          }] = rr;
          return (0, RV.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RV.jsx)(nV, {
              item: Wr,
              amount: 1
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RV.jsx)(nV, {
              item: or,
              amount: xr
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(mr, or)
            })]
          }, Wr)
        }))
      })
    }

    function bV(rr) {
      let {
        tier: Wr,
        seconds: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = Mx(), Vr = CV(Object.entries(yW).filter((rr => {
        let [or, mr] = rr;
        return aV(lV(or, mr), Wr, QV(mr))
      })), (rr => {
        let [Wr, or] = rr;
        return lV(Wr, or)
      }));
      return (0, RV.jsx)(UV, {
        title: mr("buildAFactory2Game:recipesDigs", {
          seconds: or
        }),
        count: Vr.length,
        children: Vr.map((rr => {
          let [or, Vr] = rr;
          const Zr = lV(or, Vr),
            dr = Zr > Wr ? Zr : null,
            Rr = iW[or],
            gr = null === dr && xr.has(Vr);
          return (0, RV.jsxs)("li", {
            className: Xx()("Baf2Recipe", {
              Locked: null !== dr,
              Far: gV(dr, Wr)
            }),
            children: [gr && (0, RV.jsx)(NV, {}), (0, RV.jsx)(nV, {
              item: or,
              amount: 1
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RV.jsx)(nV, {
              item: Vr,
              amount: 1
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(mr, Vr)
            }), void 0 !== Rr && (0, RV.jsx)("span", {
              className: "Baf2RecipeMore",
              children: mr("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Rr)
              })
            }), null !== dr && (0, RV.jsx)(EV, {
              tier: dr
            })]
          }, or)
        }))
      })
    }

    function GV(rr) {
      var Wr;
      let {
        def: or,
        seconds: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)();
      return (0, RV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RV.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Wr = or.fuels) && void 0 !== Wr ? Wr : []).map((rr => (0, RV.jsx)(nV, {
            item: rr,
            amount: 1
          }, rr))), (0, RV.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RV.jsx)(Nx.e, {
              name: "bolt"
            }), xr("buildAFactory2Game:recipePower", {
              power: xW(or.powerMade),
              seconds: mr
            })]
          })]
        })
      })
    }

    function tV(rr) {
      let {
        def: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)();
      return (0, RV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RV.jsx)(Nx.e, {
              name: "bolt"
            }), or("buildAFactory2Game:recipeMixer", {
              cryo: mV((0, VW.x)(Wr, Wr.cryoMade), "")
            })]
          })
        })
      })
    }

    function eV(rr) {
      let {
        def: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)();
      return (0, RV.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RV.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RV.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RV.jsx)(Nx.e, {
              name: "bolt"
            }), or("buildAFactory2Game:recipeCondenser", {
              power: mV((0, VW.x)(Wr, Wr.powerPerOp), ""),
              water: mV((0, VW.x)(Wr, Wr.fluidMade), "")
            })]
          })
        })
      })
    }

    function IV(rr) {
      let {
        kind: Wr,
        def: or,
        input: mr,
        tier: xr,
        noSeeds: Vr = !1
      } = rr;
      const Zr = String(or.opMs / 1e3);
      return uW(or) ? (0, RV.jsx)(wV, {
        seconds: Zr
      }) : or.field ? (0, RV.jsx)(OV, {
        fertilised: null !== mr
      }) : or.table ? (0, RV.jsx)(kV, {
        tier: xr,
        seconds: Zr
      }) : or.recycles ? (0, RV.jsxs)(RV.Fragment, {
        children: [(0, RV.jsx)(hV, {
          tier: xr,
          seconds: Zr,
          noSeeds: Vr
        }), (0, RV.jsx)(cV, {
          tier: xr,
          seconds: Zr
        })]
      }) : HW(or) ? (0, RV.jsx)(bV, {
        tier: xr,
        seconds: Zr
      }) : void 0 !== or.fluidMade ? (0, RV.jsx)(eV, {
        def: or
      }) : void 0 !== or.cryoMade ? (0, RV.jsx)(tV, {
        def: or
      }) : void 0 !== or.powerMade ? (0, RV.jsx)(GV, {
        def: or,
        seconds: Zr
      }) : (0, RV.jsx)(vV, {
        kind: Wr,
        input: mr,
        tier: xr,
        seconds: Zr
      })
    }

    function vV(rr) {
      let {
        kind: Wr,
        input: or,
        tier: mr,
        seconds: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), Zr = Mx(), dr = CV(function(rr) {
        const Wr = new Map;
        for (const xr of rr) {
          var or, mr;
          const rr = [xr.output, xr.outputAmount, xr.inputAmount, null === (or = xr.bonus) || void 0 === or ? void 0 : or.item, null === (mr = xr.bonus) || void 0 === mr ? void 0 : mr.chance].join("|"),
            Vr = Wr.get(rr);
          Vr ? Vr.inputs.push(xr.input) : Wr.set(rr, {
            inputs: [xr.input],
            inputAmount: xr.inputAmount,
            output: xr.output,
            outputAmount: xr.outputAmount,
            bonus: xr.bonus
          })
        }
        return [...Wr.values()]
      }(FV(Wr, mr).filter(ro)), (rr => LV(rr.output))).filter((rr => aV(LV(rr.output), mr, QV(rr.output))));
      return (0, RV.jsx)(UV, {
        title: Vr("buildAFactory2Game:recipesEach", {
          seconds: xr
        }),
        count: dr.length,
        children: dr.map((rr => {
          const Wr = null !== or && rr.inputs.includes(or),
            xr = rr.inputs.length > 3 ? [Wr ? or : rr.inputs[0]] : rr.inputs,
            dr = LV(rr.output) > mr ? LV(rr.output) : null,
            Rr = null === dr && Zr.has(rr.output);
          return (0, RV.jsxs)("li", {
            className: Xx()("Baf2Recipe", {
              InUse: Wr,
              Locked: null !== dr,
              Far: gV(dr, mr)
            }),
            children: [Rr && (0, RV.jsx)(NV, {}), xr.map(((Wr, or) => (0, RV.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [or > 0 && (0, RV.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, RV.jsx)(nV, {
                item: Wr,
                amount: rr.inputAmount
              })]
            }, Wr))), xr.length < rr.inputs.length && (0, RV.jsx)(SV, {
              label: Vr("buildAFactory2Game:recipeMore", {
                count: String(rr.inputs.length - xr.length)
              }),
              names: rr.inputs.filter((rr => !xr.includes(rr))).map((rr => (0, Jx.f)(Vr, rr)))
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RV.jsx)(nV, {
              item: rr.output,
              amount: rr.outputAmount
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(Vr, rr.output)
            }), rr.bonus && (0, RV.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Vr("buildAFactory2Game:recipeBonus", {
                percent: XV(rr.bonus.chance)
              }), (0, RV.jsx)(nV, {
                item: rr.bonus.item,
                amount: 1
              })]
            }), null !== dr && (0, RV.jsx)(EV, {
              tier: dr
            })]
          }, `${rr.output}|${rr.inputs[0]}`)
        }))
      })
    }

    function MV(rr) {
      let {
        taught: Wr,
        tier: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = Mx(), Vr = CV(Object.values(eW), (rr => rr.tier)).filter((rr => aV(rr.tier, or)));
      return (0, RV.jsx)(UV, {
        title: mr("buildAFactory2Game:benchCanMake"),
        count: Vr.length,
        startOpen: !1,
        children: Vr.map((rr => {
          const Vr = rr.tier > or,
            Zr = !Vr && xr.has(rr.output);
          return (0, RV.jsxs)("li", {
            className: Xx()("Baf2Recipe", {
              InUse: rr.output === Wr,
              Locked: Vr,
              Far: gV(Vr ? rr.tier : null, or)
            }),
            children: [Zr && (0, RV.jsx)(NV, {}), (0, RV.jsx)(nV, {
              item: rr.output,
              amount: rr.outputAmount
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(mr, rr.output)
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), rr.inputs.map((rr => (0, RV.jsx)(nV, {
              item: rr.item,
              amount: rr.amount
            }, rr.item))), Vr && (0, RV.jsx)(EV, {
              tier: rr.tier
            })]
          }, rr.output)
        }))
      })
    }
    var JV, qV, HV, uV, TV;
    const YV = QW.Generator,
      sV = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      yV = 1e3 * (null !== (JV = YV.powerMade) && void 0 !== JV ? JV : 0) / YV.opMs,
      iV = Math.min(...(null !== (qV = YV.fuels) && void 0 !== qV ? qV : []).map((rr => sW[rr]))) / 1e3,
      PV = QW["Volt Engine"],
      jV = 1e3 * (null !== (HV = PV.powerMade) && void 0 !== HV ? HV : 0) / PV.opMs,
      rZ = sW[null !== (uV = null === (TV = PV.fuels) || void 0 === TV ? void 0 : TV[0]) && void 0 !== uV ? uV : ""] / 1e3;

    function WZ(rr) {
      let {
        item: Wr,
        label: or,
        value: mr,
        note: xr,
        dim: Vr
      } = rr;
      return (0, RV.jsxs)("li", {
        className: Xx()("Baf2PowerRow", {
          Dim: Vr
        }),
        children: [(0, RV.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, RV.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, RV.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: or
          }), xr && (0, RV.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: xr
          })]
        }), (0, RV.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: mr
        })]
      })
    }

    function oZ(rr, Wr, or, mr) {
      var xr;
      const Vr = void 0 === mr ? QW[rr] : function(rr, Wr) {
          if (null === Wr) return rr;
          let or = rW.get(Wr);
          return or || (or = {
            ...rr,
            powerPerOp: jr(rr, Wr),
            farmMob: Wr
          }, rW.set(Wr, or)), or
        }(QW[rr], mr),
        Zr = Wr && Vr.couplable ? kW(Vr, or) : Vr;
      return 1e3 * (null !== (xr = Zr.powerPerOp) && void 0 !== xr ? xr : 0) / Zr.opMs
    }

    function mZ(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr, Rr;
      let {
        message: gr
      } = rr;
      const {
        t: Xr
      } = (0, Bx.v)(), nr = (rr, Wr) => Xr("buildAFactory2Game:powerPerSecond", {
        rate: mV(rr, Wr)
      }), [Sr, Er] = gr.baf2PowerGenerators, Br = gr.baf2PowerGeneratorFuel, Nr = gr.baf2PowerSunPanels, Ur = null !== (Wr = gr.baf2PowerSunShare) && void 0 !== Wr ? Wr : 1, zr = gr.baf2PowerVaults, Dr = gr.baf2PowerUsers, [pr, Kr] = null !== (or = gr.baf2PowerEngines) && void 0 !== or ? or : [0, 0], Lr = null !== (mr = gr.baf2PowerEngineCells) && void 0 !== mr ? mr : 0, lr = null !== (xr = gr.baf2PowerPads) && void 0 !== xr ? xr : 0, Qr = null !== (Vr = gr.baf2PowerCharge) && void 0 !== Vr ? Vr : 0, [Fr, ar] = null !== (Zr = gr.baf2PowerReactors) && void 0 !== Zr ? Zr : [0, 0], [Cr, Ar] = null !== (dr = gr.baf2PowerBatteries) && void 0 !== dr ? dr : [0, 0];
      let fr = Xr("buildAFactory2Game:powerEngineCells", {
        amount: String(Lr)
      });
      Lr > 0 && Kr > 0 && (fr = Xr("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Lr),
        time: ZV(Xr, Lr * rZ / Kr)
      }));
      let wr = Xr("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Br)
      });
      Br > 0 && Er > 0 && (wr = Xr("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Br),
        time: ZV(Xr, Br * iV / Er)
      }));
      const Or = Sr + pr + Nr + Fr;
      return (0, RV.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, RV.jsxs)("section", {
          children: [(0, RV.jsxs)("h3", {
            children: [Xr("buildAFactory2Game:powerMaking"), (0, RV.jsx)("span", {
              children: nr(gr.baf2PowerMadePerS, "+")
            })]
          }), (0, RV.jsxs)("ul", {
            children: [0 === Or && (0, RV.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Xr("buildAFactory2Game:powerNoMakers")
            }), Sr > 0 && (0, RV.jsx)(WZ, {
              item: "Generator",
              label: `${(0,Jx.f)(Xr,"Generator")} \xd7${Sr}`,
              note: `${Xr("buildAFactory2Game:powerRunning",{amount:String(Er)})} \xb7 ${wr}`,
              value: nr(Er * yV, "+"),
              dim: 0 === Er
            }), pr > 0 && (0, RV.jsx)(WZ, {
              item: "Volt Engine",
              label: `${(0,Jx.f)(Xr,"Volt Engine")} \xd7${pr}`,
              note: `${Xr("buildAFactory2Game:powerRunning",{amount:String(Kr)})} \xb7 ${fr}`,
              value: nr(Kr * jV, "+"),
              dim: 0 === Kr
            }), Nr > 0 && (0, RV.jsx)(WZ, {
              item: "Solar Panel",
              label: `${(0,Jx.f)(Xr,"Solar Panel")} \xd7${Nr}`,
              note: Xr(Ur < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: nr(4 * Nr * Ur, "+")
            }), Fr > 0 && (0, RV.jsx)(WZ, {
              item: "Reactor Frame",
              label: `${Xr("buildAFactory2Game:powerReactors")} \xd7${Fr}`,
              note: Xr("buildAFactory2Game:powerRunning", {
                amount: String(ar)
              }),
              value: nr(null !== (Rr = gr.baf2PowerReactorPerS) && void 0 !== Rr ? Rr : 0, "+"),
              dim: 0 === ar
            })]
          })]
        }), (0, RV.jsxs)("section", {
          children: [(0, RV.jsxs)("h3", {
            children: [Xr("buildAFactory2Game:powerStorage"), (0, RV.jsx)("span", {
              children: xW(gr.baf2PowerCap)
            })]
          }), (zr > 0 || Cr > 0) && (0, RV.jsxs)("ul", {
            children: [zr > 0 && (0, RV.jsx)(WZ, {
              item: "Charge Vault",
              label: `${(0,Jx.f)(Xr,"Charge Vault")} \xd7${zr}`,
              value: `+${xW(8e3*zr)}`
            }), Cr > 0 && (0, RV.jsx)(WZ, {
              item: "Battery Cell",
              label: `${Xr("buildAFactory2Game:powerBatteries")} \xd7${Cr}`,
              value: `+${xW(Ar)}`
            })]
          })]
        }), (0, RV.jsxs)("section", {
          children: [(0, RV.jsxs)("h3", {
            children: [Xr("buildAFactory2Game:powerUsing"), (0, RV.jsx)("span", {
              children: nr(gr.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, RV.jsxs)("ul", {
            children: [0 === Dr.length && 0 === lr && 0 === Qr && (0, RV.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Xr("buildAFactory2Game:powerNoUsers")
            }), Dr.map((rr => {
              let [Wr, or, mr, xr, Vr = 1, Zr] = rr, dr = or ? Xr(sV[Vr - 1], {
                name: (0, Jx.f)(Xr, Wr)
              }) : (0, Jx.f)(Xr, Wr);
              return void 0 !== Zr && (dr = Xr("buildAFactory2Game:powerFarmName", {
                name: dr,
                mob: Xr(yr(Zr))
              })), (0, RV.jsx)(WZ, {
                item: Wr,
                label: `${dr} \xd7${mr}`,
                note: Xr("buildAFactory2Game:powerRunning", {
                  amount: String(xr)
                }),
                value: xr > 0 ? nr(xr * oZ(Wr, or, Vr, Zr), "\u2212") : Xr("buildAFactory2Game:powerIdle"),
                dim: 0 === xr
              }, `${Wr}|${or}|${Vr}|${Zr}`)
            })), lr > 0 && (0, RV.jsx)(WZ, {
              item: "Charging Pad",
              label: `${(0,Jx.f)(Xr,"Charging Pad")} \xd7${lr}`,
              value: Xr("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Qr > 0 && (0, RV.jsx)(WZ, {
              item: "Homestead Core",
              label: Xr("buildAFactory2Game:powerCharge"),
              value: nr(Qr, "\u2212")
            }), gr.baf2PowerStarved > 0 && (0, RV.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, RV.jsx)(Nx.e, {
                name: "triangle-exclamation"
              }), Xr("buildAFactory2Game:powerStarved", {
                amount: String(gr.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var xZ = or(6268),
      VZ = or(1733),
      ZZ = or(40055);
    class dZ extends ZZ.d {}

    function RZ(rr, Wr) {
      const or = () => {
          const or = rr.get();
          if (!or || !Wr) return or;
          const [mr, xr, Vr] = or.baf2PowerAt;
          return mr === Wr[0] && xr === Wr[1] && Vr === Wr[2] ? or : null
        },
        [xr, Vr] = (0, mr.useState)(or);
      return (0, mr.useEffect)((() => (Vr(or()), rr.subscribe((() => {
        Vr(or())
      })))), [rr, ...null !== Wr && void 0 !== Wr ? Wr : []]), xr
    }

    function gZ(rr) {
      return {
        stored: rr.baf2PowerStored,
        cap: rr.baf2PowerCap,
        madePerS: rr.baf2PowerMadePerS,
        usedPerS: rr.baf2PowerUsedPerS
      }
    }

    function XZ(rr) {
      let {
        stored: Wr,
        cap: or
      } = rr;
      return (0, RV.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, RV.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Wr/Math.max(1,or))}%`
          }
        })
      })
    }

    function nZ(rr) {
      let {
        figures: Wr,
        labelled: or = !1
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = Wr.madePerS - Wr.usedPerS, {
        text: Vr,
        draining: Zr
      } = function(rr, Wr) {
        let {
          stored: or,
          cap: mr,
          madePerS: xr,
          usedPerS: Vr
        } = Wr;
        const Zr = xr - Vr;
        return or >= mr ? {
          text: rr("buildAFactory2Game:powerFull"),
          draining: !1
        } : Zr > .05 ? {
          text: rr("buildAFactory2Game:powerFullIn", {
            time: ZV(rr, (mr - or) / Zr)
          }),
          draining: !1
        } : Zr < -.05 ? {
          text: rr("buildAFactory2Game:powerEmptyIn", {
            time: ZV(rr, or / -Zr)
          }),
          draining: !0
        } : {
          text: rr("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(mr, Wr);
      return (0, RV.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, RV.jsx)(XZ, {
          stored: Wr.stored,
          cap: Wr.cap
        }), (0, RV.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, RV.jsx)("span", {
            children: mr(or ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: xW(Wr.stored),
              cap: xW(Wr.cap)
            })
          }), (0, RV.jsxs)("span", {
            className: Xx()("Baf2PowerNet", {
              Draining: Zr
            }),
            children: [mr("buildAFactory2Game:powerPerSecond", {
              rate: mV(Math.abs(xr), xr < 0 ? "\u2212" : "+")
            }), " \xb7 ", Vr]
          })]
        })]
      })
    }

    function SZ(rr) {
      let {
        stored: Wr,
        cap: or,
        rates: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)();
      return mr ? (0, RV.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RV.jsx)(nZ, {
          figures: {
            stored: Wr,
            cap: or,
            madePerS: mr[0],
            usedPerS: mr[1]
          },
          labelled: !0
        })
      }) : (0, RV.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RV.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, RV.jsx)(XZ, {
            stored: Wr,
            cap: or
          }), (0, RV.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, RV.jsx)("span", {
              children: xr("buildAFactory2Game:powerStoredLabelled", {
                stored: xW(Wr),
                cap: xW(or)
              })
            })
          })]
        })
      })
    }

    function EZ(rr) {
      let {
        store: Wr,
        close: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = RZ(Wr);
      return (0, RV.jsx)(xZ.c, {
        close: or,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2PowerTitle",
                children: mr("buildAFactory2Game:powerTitle")
              }), (0, RV.jsx)("p", {
                children: mr("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, RV.jsx)(VZ.k, {
              onClick: or
            })]
          }), xr && (0, RV.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, RV.jsx)(nZ, {
              figures: gZ(xr)
            }), (0, RV.jsx)(mZ, {
              message: xr
            })]
          })]
        })
      })
    }

    function BZ(rr) {
      var Wr;
      let {
        kind: or,
        def: xr,
        OW: Vr,
        power: Zr,
        stored: dr,
        cap: Rr
      } = rr;
      const {
        t: gr
      } = (0, Bx.v)(), Xr = RZ(Zr, Vr), [nr, Sr] = (0, mr.useState)(!1);
      return (0, RV.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, RV.jsx)(IV, {
          kind: or,
          def: xr,
          input: null,
          tier: null !== (Wr = null === Xr || void 0 === Xr ? void 0 : Xr.baf2PowerTier) && void 0 !== Wr ? Wr : 1
        }), (0, RV.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: gr("buildAFactory2Game:powerTitle")
        }), Xr && (0, RV.jsx)(nZ, {
          figures: gZ(Xr)
        }), !Xr && (0, RV.jsx)(SZ, {
          stored: dr,
          cap: Rr,
          rates: null
        }), Xr && (0, RV.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Sr(!nr)
          },
          "aria-expanded": nr,
          children: gr(nr ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Xr && nr && (0, RV.jsx)(mZ, {
          message: Xr
        })]
      })
    }
    class NZ {
      constructor(rr) {
        this.sendMessageToServer = rr, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(rr, Wr) {
        this.sendMessageToServer(rr, Wr)
      }
      sendIslandEdit(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = or, this.send(rr, Wr), this.islandEdits.count
      }
      syncIslandEdits(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: or
        } = this, mr = Wr - or.lastAtMs < lx.b;
        or.count = mr ? Math.max(or.count, rr) : rr
      }
    }
    const UZ = (0, mr.createContext)(null);

    function zZ() {
      const rr = (0, mr.useContext)(UZ);
      if (!rr) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return rr
    }

    function DZ(rr, Wr) {
      return null !== Wr && void 0 !== Wr ? Wr : 1 === rr
    }

    function pZ(rr, Wr) {
      return rr.every((rr => {
        var or;
        let [mr, , xr] = rr;
        return !DZ(xr, null === (or = Wr.get(mr)) || void 0 === or ? void 0 : or.pn)
      }))
    }

    function KZ(rr, Wr, or) {
      if (0 === rr.size) return rr;
      const mr = new Map(rr);
      for (const [xr, Vr] of rr) {
        const rr = Wr.find((rr => {
          let [Wr] = rr;
          return Wr === xr
        }));
        (!rr || Vr.pn === (1 === rr[2]) || Vr.atMs < or) && mr.delete(xr)
      }
      return mr
    }

    function LZ(rr) {
      var Wr;
      let {
        OW: or,
        input: xr,
        drops: Vr,
        seconds: Zr
      } = rr;
      const {
        t: dr
      } = (0, Bx.v)(), Rr = zZ(), [gr, Xr] = (0, mr.useState)(new Map);
      (0, mr.useEffect)((() => {
        Vr && Xr((rr => KZ(rr, Vr, Date.now() - lx.b)))
      }), [Vr]), (0, mr.useEffect)((() => {
        const rr = function(rr, Wr) {
          let or = null;
          for (const {
              atMs: mr
            }
            of rr.values()) or = null === or ? mr : Math.min(or, mr);
          return null === or ? null : or + Wr
        }(gr, lx.b);
        if (null === rr || !Vr) return;
        const Wr = setTimeout((() => {
          Xr((rr => KZ(rr, Vr, Date.now() - lx.b)))
        }), Math.max(0, rr - Date.now()) + 1);
        return () => {
          clearTimeout(Wr)
        }
      }), [gr, Vr]);
      const nr = ir(xr),
        Sr = null !== nr && null !== Vr && pZ(Vr, gr),
        Er = function(rr, Wr, or) {
          return null === rr || null === Wr || pZ(Wr, or) ? 0 : Tr[Hr[rr]]
        }(nr, Vr, gr);
      return (0, RV.jsxs)(UV, {
        title: dr("buildAFactory2Game:farmDropsTitle", {
          seconds: Zr
        }),
        count: null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.length) && void 0 !== Wr ? Wr : 0,
        children: [Er > 0 && (0, RV.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: dr("buildAFactory2Game:farmDropsPower", {
            power: String(Er)
          })
        }), (null === nr || !Vr) && (0, RV.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: dr("buildAFactory2Game:farmDropsEmpty")
        }), Sr && (0, RV.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: dr("buildAFactory2Game:farmDropsAllVoided")
        }), null !== nr && (null === Vr || void 0 === Vr ? void 0 : Vr.map((rr => {
          var Wr;
          let [mr, xr, Vr] = rr;
          const Zr = xr < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            nr = DZ(Vr, null === (Wr = gr.get(mr)) || void 0 === Wr ? void 0 : Wr.pn);
          return (0, RV.jsxs)("li", {
            className: Xx()("Baf2Recipe Baf2FarmDrop", {
              Voided: !nr
            }),
            children: [(0, RV.jsx)(nV, {
              item: mr,
              amount: 1
            }), (0, RV.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Jx.f)(dr, mr)
            }), (0, RV.jsx)("span", {
              className: "Baf2FarmRate",
              children: dr(Zr, {
                amount: String(xr)
              })
            }), (0, RV.jsx)("button", {
              type: "button",
              className: Xx()("Baf2FarmToggle SmallTextBold", {
                Kept: nr
              }),
              "aria-pressed": nr,
              onClick: () => {
                Xr(new Map(gr).set(mr, {
                  pn: !nr,
                  atMs: Date.now()
                })), Rr.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [or[0], or[1], or[2]],
                  baf2FarmVoidItem: mr
                })
              },
              children: dr(nr ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, mr)
        })))]
      })
    }
    var lZ;
    const QZ = String(null !== (lZ = QW.Synthesizer.waterPerOp) && void 0 !== lZ ? lZ : 0);

    function FZ(rr) {
      let {
        OW: Wr,
        taught: or
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), Vr = zZ(), [Zr, dr] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        null !== Zr && or === Zr && dr(null)
      }), [Zr, or]);
      const Rr = null !== Zr && void 0 !== Zr ? Zr : or;
      let gr = xr("buildAFactory2Game:synthPick");
      return null !== Rr && (gr = xr("buildAFactory2Game:synthGrows", {
        name: (0, Jx.f)(xr, Rr),
        input: (0, Jx.f)(xr, BW),
        water: QZ
      })), (0, RV.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, RV.jsx)("div", {
          className: Xx()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Rr
          }),
          children: gr
        }), (0, RV.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: NW.map(((rr, or) => {
            const mr = (0, Jx.f)(xr, rr),
              Zr = rr === Rr;
            return (0, RV.jsx)("li", {
              children: (0, RV.jsx)("button", {
                type: "button",
                className: Xx()("Baf2SynthTile", {
                  Selected: Zr
                }),
                title: mr,
                "aria-label": mr,
                "aria-pressed": Zr,
                onClick: () => {
                  Zr || (dr(rr), Vr.send("baf2Synth", {
                    baf2SynthAt: [Wr[0], Wr[1], Wr[2]],
                    baf2SynthChoice: or
                  }))
                },
                children: (0, RV.jsx)(Ux.b, {
                  itemName: rr,
                  amount: 0
                })
              })
            }, rr)
          }))
        })]
      })
    }
    const aZ = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function CZ(rr) {
      let {
        kind: Wr,
        tier: or,
        coupled: mr,
        level: xr,
        slot: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), Rr = mW(aW);
      if (!mr && null !== or && or < Rr) return (0, RV.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, RV.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, RV.jsx)(Nx.e, {
            name: "lock"
          })
        }), (0, RV.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Zr("buildAFactory2Game:upgradeLocked")
        }), (0, RV.jsx)("span", {
          className: "Baf2TierTag",
          children: Zr("buildAFactory2Game:tierTag", {
            tier: String(Rr)
          })
        })]
      });
      const gr = function(rr, Wr) {
          if (dr() && "Crusher" !== rr && null !== Wr) {
            if (AZ(AW, Wr)) return {
              item: AW,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (AZ(CW, Wr)) return {
              item: CW,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: aW,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Wr, or),
        Xr = Zr(mr ? aZ[xr - 1] : gr.emptyKey),
        nr = null !== or ? function(rr, Wr, or, mr) {
          if (!dr() || !or || "Crusher" === rr || Wr < 10) return null;
          const xr = mW(AW);
          if (mr < 3 && xr > 1 && (2 === mr || Wr >= xr)) return {
            tier: xr,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Vr = mW(CW);
          if (1 === mr && Vr > 1) return {
            tier: Vr,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Wr, or, mr, xr) : null;
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2UpgradeSocket", {
          Fitted: mr
        }),
        children: [(0, RV.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [mr && Vr, !mr && (0, RV.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, RV.jsx)(Ux.b, {
              itemName: gr.item,
              amount: 0
            })
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, RV.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Zr("buildAFactory2Game:upgradeTitle")
          }), (0, RV.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Xr
          }), mr && xr >= 2 && "Crusher" === Wr && (0, RV.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Zr("buildAFactory2Game:couplerCrusherHint")
          }), nr && null !== or && or < nr.tier && (0, RV.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, RV.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, RV.jsx)(Nx.e, {
                name: "lock"
              })
            }), Zr(nr.lockedKey), (0, RV.jsx)("span", {
              className: "Baf2TierTag",
              children: Zr("buildAFactory2Game:tierTag", {
                tier: String(nr.tier)
              })
            })]
          }), nr && null !== or && or >= nr.tier && (0, RV.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Zr(nr.nextKey)
          })]
        })]
      })
    }

    function AZ(rr, Wr) {
      const or = mW(rr);
      return or > 1 && Wr >= or
    }
    var fZ = or(41100);
    const wZ = (0, VW.x)(QW.Condenser, QW.Condenser.fluidMade),
      OZ = .05;
    class kZ extends ZZ.d {}

    function hZ(rr) {
      return mV(rr, "")
    }

    function cZ(rr, Wr, or) {
      return rr(Wr ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: or
      })
    }

    function bZ(rr, Wr, or, mr) {
      return or <= OZ && mr <= OZ ? null : mr <= OZ || or <= OZ ? cZ(rr, Wr, mr <= OZ ? mV(or, "+") : mV(mr, "\u2212")) : rr(Wr ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: hZ(or),
        used: hZ(mr)
      })
    }

    function GZ(rr, Wr) {
      return Math.min(100, 100 * rr / Math.max(1, Wr))
    }

    function tZ(rr) {
      let {
        stored: Wr,
        cap: or,
        netPerS: mr,
        rates: xr,
        cryo: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), dr = function(rr, Wr, or, mr) {
        return or <= 0 ? rr("buildAFactory2Game:waterNoStorage") : Wr >= or ? rr("buildAFactory2Game:powerFull") : mr > OZ ? rr("buildAFactory2Game:powerFullIn", {
          time: ZV(rr, (or - Wr) / mr)
        }) : mr < -.05 ? Wr <= 0 ? rr("buildAFactory2Game:waterEmpty") : rr("buildAFactory2Game:powerEmptyIn", {
          time: ZV(rr, Wr / -mr)
        }) : rr("buildAFactory2Game:powerSteady")
      }(Zr, Wr, or, mr), Rr = or > 0 && Wr < or && Math.abs(mr) <= OZ, gr = Zr(Vr ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Xr = null !== xr ? `${xr} \xb7 ${dr}` : Rr ? gr : `${gr} \xb7 ${dr}`;
      return (0, RV.jsxs)(RV.Fragment, {
        children: [(0, RV.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, RV.jsx)("div", {
            style: {
              width: `${GZ(Wr,or)}%`
            }
          })
        }), (0, RV.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, RV.jsx)("span", {
            children: or > 0 && Zr("buildAFactory2Game:powerStored", {
              stored: (0, VW.E)(Wr),
              cap: (0, VW.E)(or)
            })
          }), (0, RV.jsx)("span", {
            className: Xx()("Baf2WaterNet", {
              Draining: mr < -.05
            }),
            children: Xr
          })]
        })]
      })
    }

    function eZ(rr) {
      let {
        water: Wr,
        at: or,
        side: mr = null
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), Vr = zZ(), [Zr, dr, Rr] = Wr;
      return (0, RV.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, RV.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: xr(null === mr ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${mr}`)
          }), (0, RV.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Vr.send(VW.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [or[0], or[1], or[2]],
                baf2WaterOpenCryo: "cryoOut" === mr
              })
            },
            children: xr("buildAFactory2Game:waterDetails")
          })]
        }), (0, RV.jsx)(tZ, {
          stored: Zr,
          cap: dr,
          netPerS: Rr,
          rates: cZ(xr, "cryoOut" === mr, mV(Math.abs(Rr), Rr < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === mr
        })]
      })
    }

    function IZ(rr, Wr) {
      var or, mr, xr;
      const Vr = !0 === Wr.baf2WaterCryo,
        Zr = null !== (or = null === (mr = Wr.baf2WaterMakers.find((rr => rr[0] === (Vr ? VW.b : "Condenser")))) || void 0 === mr ? void 0 : mr[1]) && void 0 !== or ? or : 0,
        dr = [],
        Rr = (Wr, or, mr) => {
          Wr > 0 && dr.push(rr(1 === Wr ? or : mr, {
            count: String(Wr)
          }))
        };
      return Vr ? Rr(Zr, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Rr(Zr, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Rr(null !== (xr = Wr.baf2WaterPipes) && void 0 !== xr ? xr : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Rr(Wr.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), dr.join(" \xb7 ")
    }

    function vZ(rr, Wr) {
      if (!0 === Wr.baf2WaterCryo) return function(rr, Wr) {
        const or = QW[VW.b];
        switch (Wr.baf2WaterThis) {
          case "pipe":
            return {
              text: rr("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: rr("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var mr;
            const [xr, Vr] = null !== (mr = Wr.baf2WaterThisRates) && void 0 !== mr ? mr : [(0, VW.x)(or, or.cryoMade), (0, VW.x)(or, or.powerPerOp)];
            return !0 === Wr.baf2WaterDriven ? {
              text: rr("buildAFactory2Game:cryoThisMixerDriven", {
                rate: hZ(xr)
              }),
              bad: !1
            } : {
              text: rr("buildAFactory2Game:cryoThisMixer", {
                rate: hZ(xr),
                power: hZ(Vr)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: rr("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(rr, Wr);
      const or = !0 === Wr.baf2WaterDriven,
        mr = QW.Condenser;
      switch (Wr.baf2WaterThis) {
        case "pipe":
          return {
            text: rr("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: rr("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: rr("buildAFactory2Game:waterThisTank", {
              tank: (0, VW.E)(VW.o),
              cap: (0, VW.E)(Wr.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var xr;
          const [Vr, Zr] = null !== (xr = Wr.baf2WaterThisRates) && void 0 !== xr ? xr : [wZ, (0, VW.x)(mr, mr.powerPerOp)];
          return or ? {
            text: rr("buildAFactory2Game:waterThisCondenserDriven", {
              rate: hZ(Vr)
            }),
            bad: !1
          } : {
            text: rr("buildAFactory2Game:waterThisCondenser", {
              rate: hZ(Vr),
              power: hZ(Zr)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: rr("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function MZ(rr, Wr) {
      const or = Wr.baf2WaterMakers.some((rr => !0 === rr[5]));
      if (!0 === Wr.baf2WaterCryo) {
        const mr = Wr.baf2WaterUsedPerS - Wr.baf2WaterMadePerS,
          xr = or || mr <= OZ ? 0 : (0, VW.w)(mr);
        return 0 === xr ? null : xr > 1 ? rr("buildAFactory2Game:cryoNextMixers", {
          mixers: String(xr)
        }) : rr("buildAFactory2Game:cryoNextOne")
      }
      const mr = or ? null : function(rr, Wr) {
        const or = Wr - rr;
        return or <= OZ ? null : Math.ceil(or / wZ)
      }(Wr.baf2WaterMadePerS, Wr.baf2WaterUsedPerS);
      return null === mr ? null : mr > 1 ? rr("buildAFactory2Game:waterNextCondensers", {
        condensers: String(mr)
      }) : rr("buildAFactory2Game:waterNextOne")
    }

    function JZ(rr) {
      let {
        item: Wr,
        label: or,
        note: mr,
        value: xr,
        dim: Vr,
        bad: Zr
      } = rr;
      return (0, RV.jsxs)("li", {
        className: Xx()("Baf2WaterRow", {
          Dim: Vr,
          Bad: Zr
        }),
        children: [(0, RV.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, RV.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, RV.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: or
          }), mr && (0, RV.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: mr
          })]
        }), (0, RV.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: xr
        })]
      })
    }

    function qZ(rr) {
      return fZ.n[rr] ? rr : "Reactor Port"
    }

    function HZ(rr) {
      let {
        message: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), mr = !0 === Wr.baf2WaterCryo, xr = (rr, Wr) => cZ(or, mr, mV(rr, Wr));
      return (0, RV.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, RV.jsxs)("section", {
          children: [(0, RV.jsxs)("h3", {
            children: [or("buildAFactory2Game:waterMakes"), (0, RV.jsx)("span", {
              children: xr(Wr.baf2WaterMadePerS, "+")
            })]
          }), (0, RV.jsxs)("ul", {
            children: [0 === Wr.baf2WaterMakers.length && (0, RV.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: or(mr ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Wr.baf2WaterMakers.map((rr => {
              let [Wr, mr, Vr, Zr, dr, Rr] = rr;
              const gr = or("buildAFactory2Game:powerRunning", {
                amount: String(Vr)
              });
              let Xr = dr > 0 ? or("buildAFactory2Game:waterMakerPower", {
                running: gr,
                power: hZ(dr)
              }) : gr;
              return Rr && (Xr = or(0 === Vr && Zr <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, RV.jsx)(JZ, {
                item: Wr,
                label: `${(0,Jx.f)(or,Wr)} \xd7${mr}`,
                note: Xr,
                value: Vr > 0 || Rr && Zr > 0 ? xr(Zr, "+") : or("buildAFactory2Game:powerIdle"),
                dim: 0 === Vr && !Rr,
                bad: Rr
              }, Wr)
            }))]
          })]
        }), (0, RV.jsxs)("section", {
          children: [(0, RV.jsxs)("h3", {
            children: [or("buildAFactory2Game:waterUses"), (0, RV.jsx)("span", {
              children: xr(Wr.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, RV.jsxs)("ul", {
            children: [0 === Wr.baf2WaterUsers.length && (0, RV.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: or(mr ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Wr.baf2WaterUsers.map((rr => {
              let [Wr, mr, Vr, Zr] = rr;
              const dr = fZ.n[Wr] ? (0, Jx.f)(or, Wr) : Wr;
              return (0, RV.jsx)(JZ, {
                item: qZ(Wr),
                label: mr > 1 ? `${dr} \xd7${mr}` : dr,
                note: Zr ? or("buildAFactory2Game:waterPortFirst") : void 0,
                value: Vr > 0 ? xr(Vr, "\u2212") : or("buildAFactory2Game:powerIdle"),
                dim: 0 === Vr
              }, Wr)
            }))]
          })]
        })]
      })
    }

    function uZ(rr) {
      var Wr, or, mr, xr, Vr;
      let {
        store: Zr,
        close: dr
      } = rr;
      const {
        t: Rr
      } = (0, Bx.v)(), gr = (0, ZZ.h)(Zr), Xr = null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.baf2WaterStored) && void 0 !== Wr ? Wr : 0, nr = null !== (or = null === gr || void 0 === gr ? void 0 : gr.baf2WaterCap) && void 0 !== or ? or : 0, Sr = null !== (mr = null === gr || void 0 === gr ? void 0 : gr.baf2WaterMadePerS) && void 0 !== mr ? mr : 0, Er = null !== (xr = null === gr || void 0 === gr ? void 0 : gr.baf2WaterUsedPerS) && void 0 !== xr ? xr : 0, Br = null !== (Vr = null === gr || void 0 === gr ? void 0 : gr.baf2WaterNetPerS) && void 0 !== Vr ? Vr : Sr - Er, Nr = gr && vZ(Rr, gr), Ur = gr && MZ(Rr, gr), zr = !0 === (null === gr || void 0 === gr ? void 0 : gr.baf2WaterCryo);
      return (0, RV.jsx)(xZ.c, {
        close: dr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== gr && nr <= 0 ? (0, RV.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, RV.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, RV.jsx)(Ux.b, {
                  itemName: zr ? xo.f : VW.h,
                  amount: 0
                })
              }), (0, RV.jsxs)("div", {
                children: [(0, RV.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Rr(zr ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), gr && (0, RV.jsx)("p", {
                  children: IZ(Rr, gr)
                })]
              })]
            }), (0, RV.jsx)(VZ.k, {
              onClick: dr
            })]
          }), gr && Nr && (0, RV.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, RV.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, RV.jsx)(tZ, {
                stored: Xr,
                cap: nr,
                netPerS: Br,
                cryo: zr,
                rates: bZ(Rr, zr, Sr, Er)
              })
            }), (0, RV.jsx)("div", {
              className: Xx()("Baf2WaterThis", {
                Bad: Nr.bad
              }),
              children: Nr.text
            }), gr.baf2WaterDriven && (0, RV.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, RV.jsx)(Nx.e, {
                name: "bolt"
              }), Rr(zr ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Ur && (0, RV.jsx)("p", {
              className: "Baf2WaterNext",
              children: Ur
            }), (0, RV.jsx)(HZ, {
              message: gr
            })]
          })]
        })
      })
    }

    function TZ(rr) {
      let {
        requests: Wr,
        children: or
      } = rr;
      return (0, RV.jsx)(UZ.Provider, {
        value: Wr,
        children: (0, RV.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: rr => {
            rr.repeat && "Enter" === rr.key && (rr.preventDefault(), rr.stopPropagation())
          },
          children: or
        })
      })
    }
    class YZ {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(rr, Wr) {
        const or = this.get(rr);
        or && null === Wr.opLeftMs && null === Wr.fuelLeftMs && Wr.status === or.status ? Wr = {
          ...Wr,
          opLeftMs: or.opLeftMs,
          fuelLeftMs: or.fuelLeftMs,
          burning: or.burning
        } : this.updates++, this.pos = rr, this.view = Wr;
        for (const mr of this.listeners) mr()
      }
      get(rr) {
        return null !== this.pos && this.pos[0] === rr[0] && this.pos[1] === rr[1] && this.pos[2] === rr[2] ? this.view : null
      }
      forget(rr) {
        null !== this.get(rr) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function sZ(rr, Wr, or, mr) {
      return "noFuel" === Wr && mr && !YW(QW[rr]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Wr && !0 === (null === or || void 0 === or ? void 0 : or.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Wr && !0 === (null === or || void 0 === or ? void 0 : or.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Wr && !0 === (null === or || void 0 === or ? void 0 : or.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Wr && !0 === (null === or || void 0 === or ? void 0 : or.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : yZ(Wr, or) ? "buildAFactory2Game:machineStatus_noInputShort" : function(rr, Wr) {
        const or = QW[rr];
        if ("noFuel" === Wr && void 0 !== or.fuels) return YW(or) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (or.mobFarm && ("noInput" === Wr || "badInput" === Wr)) return `buildAFactory2Game:machineStatus_${Wr}MobFarm`;
        if ("outputFull" === Wr && (void 0 !== or.table || or.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Wr && GW(or)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== or.cryoMade && ("noInput" === Wr || "noOutlet" === Wr || "fluidFull" === Wr)) return `buildAFactory2Game:machineStatus_${Wr}Mixer`;
        return `buildAFactory2Game:machineStatus_${Wr}`
      }(rr, Wr)
    }

    function yZ(rr, Wr) {
      return "noInput" === rr && null !== Wr && void 0 !== Wr && Wr.input && Wr.inputShort ? {
        input: Wr.input,
        short: Wr.inputShort
      } : null
    }

    function iZ(rr) {
      return nx(rr) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== rr.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function PZ(rr) {
      const Wr = (0, Jr.Td)(rr);
      return `Baf2Pane Baf2Pane${Wr.charAt(0).toUpperCase()}${Wr.slice(1)}`
    }

    function jZ(rr, Wr) {
      const [or, xr] = (0, mr.useState)((() => rr.get(Wr)));
      return (0, mr.useEffect)((() => {
        xr(rr.get(Wr));
        const or = rr.subscribe((() => {
          xr(rr.get(Wr))
        }));
        return () => {
          or(), rr.forget(Wr)
        }
      }), [rr, ...Wr]), or
    }

    function rd(rr, Wr, or, mr) {
      const xr = QW[rr],
        Vr = Wr && xr.couplable ? kW(xr, or) : xr,
        Zr = null !== mr && HW(Vr) ? function(rr, Wr) {
          var or;
          return null !== (or = null !== Wr && HW(rr) ? iW[Wr] : void 0) && void 0 !== or ? or : rr.opMs
        }(Vr, PW(mr)) : Vr.opMs;
      return Zr === Vr.opMs ? Vr : {
        ...Vr,
        opMs: Zr
      }
    }

    function Wd(rr) {
      let {
        running: Wr,
        opMs: or,
        opLeftMs: mr,
        updateCount: xr
      } = rr;
      return (0, RV.jsx)("div", {
        className: Xx()("Baf2MachineProgress", {
          Running: Wr
        }),
        children: (0, RV.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: or / 1e3 + "s",
            animationDelay: null === mr ? void 0 : (mr - or) / 1e3 + "s"
          }
        }, xr)
      })
    }

    function od(rr) {
      let {
        running: Wr,
        leftMs: or,
        periodMs: mr,
        updateCount: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), Zr = Math.min(Math.max(null !== or && void 0 !== or ? or : 0, 0), mr), dr = Wr && Zr > 0, Rr = Vr("buildAFactory2Game:machineBarFuel");
      return (0, RV.jsx)("div", {
        className: Xx()("Baf2FuelBurn", {
          Draining: dr
        }),
        role: "img",
        title: Rr,
        "aria-label": Rr,
        children: (0, RV.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: dr ? {
            animationDuration: mr / 1e3 + "s",
            animationDelay: (Zr - mr) / 1e3 + "s"
          } : {
            transform: `scaleY(${Zr/mr})`
          }
        }, xr)
      })
    }

    function md(rr, Wr, or) {
      let [mr, xr] = or;
      const Vr = 1 !== mr ? Ex(Wr) : null;
      return {
        amount: mr,
        have: xr,
        item: rr(Vr || (0, Jx.e)(Wr))
      }
    }

    function xd(rr) {
      return HW(rr) ? "buildAFactory2Game:machineBarMining" : uW(rr) ? "buildAFactory2Game:machineBarCutting" : void 0 !== rr.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Vd(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr, Dr, pr;
      let {
        kind: Kr,
        OW: Lr,
        store: lr,
        power: Qr,
        renderSlot: Fr
      } = rr;
      const {
        t: ar
      } = (0, Bx.v)(), Cr = jZ(lr, Lr), Ar = QW[Kr], fr = null !== (Wr = null === Cr || void 0 === Cr ? void 0 : Cr.coupled) && void 0 !== Wr && Wr, wr = null !== (or = null === Cr || void 0 === Cr ? void 0 : Cr.couplerLevel) && void 0 !== or ? or : 1, Or = rd(Kr, fr, wr, null !== (mr = null === Cr || void 0 === Cr || null === (xr = Cr.dug) || void 0 === xr ? void 0 : xr.item) && void 0 !== mr ? mr : null), kr = null !== (Vr = null === Cr || void 0 === Cr ? void 0 : Cr.status) && void 0 !== Vr ? Vr : null, hr = null !== (Zr = null === Cr || void 0 === Cr ? void 0 : Cr.power) && void 0 !== Zr ? Zr : null, cr = null !== (dr = null === Cr || void 0 === Cr ? void 0 : Cr.opLeftMs) && void 0 !== dr ? dr : null, br = null !== (Rr = null === Cr || void 0 === Cr ? void 0 : Cr.dug) && void 0 !== Rr ? Rr : null, Gr = null !== br && HW(Ar) ? iW[null !== (gr = PW(br.item)) && void 0 !== gr ? gr : ""] : void 0, tr = void 0 === Gr ? null : 6e4 / Gr, er = null !== (Xr = null === Cr || void 0 === Cr ? void 0 : Cr.powerCap) && void 0 !== Xr ? Xr : 4e3, Ir = null !== (nr = null === Cr || void 0 === Cr ? void 0 : Cr.tier) && void 0 !== nr ? nr : null, vr = void 0 !== Or.powerMade, Mr = null !== Ar.fuelSlot ? Fr(Ar.fuelSlot) : null, Jr = OW(Ar), qr = !fr && !0 === (null === Cr || void 0 === Cr ? void 0 : Cr.fuelFed), Hr = !fr && !0 === (null === Cr || void 0 === Cr ? void 0 : Cr.fuelFeeds), ur = null !== Ar.fuelSlot && !fr, Tr = null !== (Sr = null === Cr || void 0 === Cr ? void 0 : Cr.fuelLeftMs) && void 0 !== Sr ? Sr : null, Yr = function(rr, Wr, or) {
        var mr;
        const xr = null === Wr ? void 0 : sW[Wr];
        return Math.max(null !== (mr = null !== xr && void 0 !== xr ? xr : or) && void 0 !== mr ? mr : 0, rr.opMs)
      }(Or, null !== (Er = null === Cr || void 0 === Cr ? void 0 : Cr.burning) && void 0 !== Er ? Er : null, Tr), sr = null !== (Br = null === Cr || void 0 === Cr ? void 0 : Cr.fuelKeep) && void 0 !== Br ? Br : null, yr = null === kr ? null : sZ(Kr, kr, Cr, qr), ir = null === kr ? null : yZ(kr, Cr);
      return (0, RV.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RV.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ar((0, Jx.e)(Kr))
          }), br && (0, RV.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ar("Tree Cutter" === Kr ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, RV.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RV.jsx)(Ux.b, {
                itemName: br.item,
                amount: 0
              })
            }), (0, RV.jsx)(zx.d, {
              text: br.name
            })]
          }), null !== tr && (0, RV.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ar("buildAFactory2Game:machineDigsFixed", {
              perMin: String(tr)
            })
          }), (null === Cr || void 0 === Cr ? void 0 : Cr.field) && (0, RV.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, RV.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RV.jsx)(Ux.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), ar("buildAFactory2Game:machineField", {
              planted: String(Cr.field[0]),
              ripe: String(Cr.field[1])
            })]
          }), (0, RV.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RV.jsxs)("div", {
              className: Xx()("Baf2MachineColumn", {
                Baf2Burns: ur
              }),
              children: [null !== Or.inputSlot && (0, RV.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, RV.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ar(iZ(Or))
                }), Fr(Or.inputSlot)]
              }), null !== Ar.fuelSlot && !fr && (0, RV.jsxs)("div", {
                className: Xx()("Baf2MachineSlot", {
                  Baf2FuelFed: qr
                }),
                children: [(0, RV.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [qr && (0, RV.jsx)(Nx.e, {
                    name: "fire"
                  }), ar("buildAFactory2Game:machineFuel")]
                }), (0, RV.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, RV.jsx)(od, {
                    running: "running" === kr,
                    leftMs: Tr,
                    periodMs: Yr,
                    updateCount: lr.updateCount
                  }), Mr]
                })]
              }), null !== Ar.fuelSlot && fr && (0, RV.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, RV.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ar("buildAFactory2Game:machineFuel")
                }), (0, RV.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ar("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ar("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, RV.jsx)(Nx.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, RV.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, RV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ar(xd(Or))
              }), (0, RV.jsx)(Wd, {
                running: "running" === kr,
                opMs: Or.opMs,
                opLeftMs: cr,
                updateCount: lr.updateCount
              })]
            }), Or.outputSlots.length > 0 && (0, RV.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ar("buildAFactory2Game:machineOutput")
              }), (0, RV.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Or.outputSlots.map((rr => (0, RV.jsx)("div", {
                  children: Fr(rr)
                }, rr)))
              })]
            }), null !== hr && vr && (0, RV.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, RV.jsx)("div", {
                style: {
                  height: 100 * hr / er + "%"
                }
              })
            })]
          }), ur && null !== sr && (0, RV.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RV.jsx)(Nx.e, {
              name: "arrows-rotate"
            }), ar(uW(Or) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(sr)
            })]
          }), (qr || Hr) && (0, RV.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RV.jsx)(Nx.e, {
              name: "fire"
            }), ar(qr ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Ar.couplable && (0, RV.jsx)(CZ, {
            kind: Kr,
            tier: Ir,
            coupled: fr,
            level: wr,
            slot: Jr === Ar.fuelSlot ? Mr : null !== Jr ? Fr(Jr) : null
          }), null !== hr && !vr && !0 === (null === Cr || void 0 === Cr ? void 0 : Cr.reactorPowered) && (0, RV.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ar("buildAFactory2Game:machineReactorPowered")
          }), null !== hr && !vr && !0 !== (null === Cr || void 0 === Cr ? void 0 : Cr.reactorPowered) && (0, RV.jsx)(SZ, {
            stored: hr,
            cap: er,
            rates: null !== (Nr = null === Cr || void 0 === Cr ? void 0 : Cr.powerRates) && void 0 !== Nr ? Nr : null
          }), (null === Cr || void 0 === Cr ? void 0 : Cr.water) && (0, RV.jsx)(eZ, {
            water: Cr.water,
            at: Lr,
            side: Cr.cryo ? "waterIn" : null
          }), (null === Cr || void 0 === Cr ? void 0 : Cr.cryo) && (0, RV.jsx)(eZ, {
            water: Cr.cryo,
            at: Lr,
            side: "cryoOut"
          }), null !== Cr && void 0 !== Cr && Cr.inertCoupler ? (0, RV.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ar("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Jx.f)(ar, Cr.inertCoupler)
            })
          }) : null !== yr && (0, RV.jsx)("div", {
            className: Xx()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== kr
            }),
            children: ar(yr, ir ? md(ar, ir.input, ir.short) : void 0)
          })]
        }), (0, RV.jsxs)("div", {
          className: Xx()("Baf2MachineSide", {
            Baf2SynthSide: GW(Ar)
          }),
          children: [GW(Ar) && (0, RV.jsx)(FZ, {
            OW: Lr,
            taught: null !== (Ur = null === Cr || void 0 === Cr ? void 0 : Cr.taught) && void 0 !== Ur ? Ur : null
          }, Lr.join(",")), vr && (0, RV.jsx)(BZ, {
            kind: Kr,
            def: Or,
            OW: Lr,
            power: Qr,
            stored: null !== hr && void 0 !== hr ? hr : 0,
            cap: er
          }), Pr(Ar) && (0, RV.jsx)(LZ, {
            OW: Lr,
            input: null !== (zr = null === Cr || void 0 === Cr ? void 0 : Cr.input) && void 0 !== zr ? zr : null,
            drops: null !== (Dr = null === Cr || void 0 === Cr ? void 0 : Cr.farm) && void 0 !== Dr ? Dr : null,
            seconds: String(Or.opMs / 1e3)
          }), !vr && !Pr(Ar) && !GW(Ar) && (0, RV.jsx)(IV, {
            kind: Kr,
            def: Or,
            input: null !== (pr = null === Cr || void 0 === Cr ? void 0 : Cr.input) && void 0 !== pr ? pr : null,
            tier: null !== Ir && void 0 !== Ir ? Ir : 1,
            noSeeds: !0 === (null === Cr || void 0 === Cr ? void 0 : Cr.noSeeds)
          })]
        })]
      })
    }

    function Zd(rr, Wr, or, mr) {
      var xr;
      const Vr = QW[rr],
        Zr = [Vr.inputSlot, Vr.fuelSlot, ...null !== (xr = Vr.inputSlots) && void 0 !== xr ? xr : []].filter((rr => null !== rr));
      return {
        render: xr => {
          let {
            OW: Vr,
            renderSlot: Zr
          } = xr;
          return (0, RV.jsx)(TZ, {
            requests: mr,
            children: (0, RV.jsx)(Vd, {
              kind: rr,
              OW: Vr,
              store: Wr,
              power: or,
              renderSlot: Zr
            })
          })
        },
        quickMoveRange: Zr.length > 0 ? [Math.min(...Zr), Math.max(...Zr) + 1] : [0, 0],
        className: PZ(rr)
      }
    }
    const dd = "Assembler";

    function Rd(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr;
      let {
        OW: Xr,
        store: nr,
        renderSlot: Sr
      } = rr;
      const {
        t: Er
      } = (0, Bx.v)(), Br = jZ(nr, Xr), Nr = null !== (Wr = null === Br || void 0 === Br ? void 0 : Br.tier) && void 0 !== Wr ? Wr : 1, Ur = null !== (or = null === Br || void 0 === Br ? void 0 : Br.taught) && void 0 !== or ? or : null, zr = vW(dd, {
        coupled: !1,
        taught: Ur
      }), Dr = null !== (mr = zr.bench) && void 0 !== mr ? mr : null, pr = null !== (xr = null === Br || void 0 === Br ? void 0 : Br.status) && void 0 !== xr ? xr : null, Kr = null !== (Vr = null === Br || void 0 === Br ? void 0 : Br.power) && void 0 !== Vr ? Vr : null, Lr = null !== (Zr = null === Br || void 0 === Br ? void 0 : Br.powerCap) && void 0 !== Zr ? Zr : 4e3;
      return (0, RV.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RV.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Er((0, Jx.e)(dd))
          }), Dr && (0, RV.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Er("buildAFactory2Game:benchMakes"), (0, RV.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, RV.jsx)(Ux.b, {
                itemName: Dr.output,
                amount: 0
              })
            }), (null === Br || void 0 === Br ? void 0 : Br.taughtName) && (0, RV.jsx)(zx.d, {
              text: Br.taughtName
            }), Dr.outputAmount > 1 && (0, RV.jsxs)("span", {
              children: ["\xd7", Dr.outputAmount]
            })]
          }), !Dr && (0, RV.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Er("buildAFactory2Game:benchTeachHint")
          }), (0, RV.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RV.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (dr = zr.inputSlots) && void 0 !== dr ? dr : []).map(((rr, Wr) => {
                const or = null === Dr || void 0 === Dr ? void 0 : Dr.inputs[Wr];
                return (0, RV.jsxs)("div", {
                  className: Xx()("Baf2BenchInput", {
                    Spare: !or
                  }),
                  children: [(0, RV.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Sr(rr), or && (0, RV.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, RV.jsx)(Ux.b, {
                        itemName: or.item,
                        amount: 0
                      })
                    })]
                  }), (0, RV.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: or ? `\xd7${or.amount}` : "\xa0"
                  })]
                }, rr)
              }))
            }), (0, RV.jsx)(Wd, {
              running: "running" === pr,
              opMs: zr.opMs,
              opLeftMs: null !== (Rr = null === Br || void 0 === Br ? void 0 : Br.opLeftMs) && void 0 !== Rr ? Rr : null,
              updateCount: nr.updateCount
            }), (0, RV.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RV.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Er("buildAFactory2Game:machineOutput")
              }), (0, RV.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: zr.outputSlots.map((rr => (0, RV.jsx)("div", {
                  children: Sr(rr)
                }, rr)))
              })]
            })]
          }), null !== Kr && (0, RV.jsx)(SZ, {
            stored: Kr,
            cap: Lr,
            rates: null !== (gr = null === Br || void 0 === Br ? void 0 : Br.powerRates) && void 0 !== gr ? gr : null
          }), null !== pr && (0, RV.jsx)("div", {
            className: Xx()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== pr
            }),
            children: Er(sZ(dd, pr, Br, !1))
          }), Dr && Dr.inputs.length > 1 && (0, RV.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Er("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, RV.jsx)(MV, {
            taught: Ur,
            tier: Nr
          }), Dr && (0, RV.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Er("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function gd(rr) {
      var Wr;
      const or = null !== (Wr = QW[dd].inputSlots) && void 0 !== Wr ? Wr : [];
      return {
        render: Wr => {
          let {
            OW: or,
            renderSlot: mr
          } = Wr;
          return (0, RV.jsx)(Rd, {
            OW: or,
            store: rr,
            renderSlot: mr
          })
        },
        quickMoveRange: [Math.min(...or), Math.max(...or) + 1],
        className: PZ(dd)
      }
    }
    var Xd = or(103),
      nd = or(1267),
      Sd = or(3673);
    const Ed = 600,
      Bd = .5,
      Nd = 4,
      Ud = 1200,
      zd = 140,
      Dd = 100,
      pd = 32,
      Kd = 16,
      Ld = 100.5,
      ld = 90,
      Qd = 1.5,
      Fd = 50;

    function Cd(rr) {
      switch (Lo(rr)) {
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
    const Ad = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fd(rr) {
      const Wr = Math.ceil(60 * rr / Dd);
      return {
        fuel: Math.max(pd, Wr),
        waste: Math.max(Kd, Wr)
      }
    }

    function wd(rr, Wr, or) {
      const [mr, xr, Vr] = [rr - 2, Wr - 2, or - 2];
      return 2 * (mr * xr + xr * Vr + Vr * mr) * zd
    }

    function Od(rr, Wr, or) {
      return Math.max(0, rr - 2) * Math.max(0, Wr - 2) * Math.max(0, or - 2)
    }

    function kd(rr, Wr) {
      const [or, mr, xr] = rr, Vr = or * mr * xr, Zr = new Float32Array(Vr);
      let dr = 0,
        Rr = 0,
        gr = 0,
        Xr = 0,
        nr = 0;
      const Sr = (rr, Vr, Zr) => rr < 0 || rr >= or || Vr < 0 || Vr >= mr || Zr < 0 || Zr >= xr ? 0 : Wr[(Vr * xr + Zr) * or + rr];
      for (let Ur = 0; Ur < mr; Ur++)
        for (let rr = 0; rr < xr; rr++)
          for (let mr = 0; mr < or; mr++) {
            const Vr = (Ur * xr + rr) * or + mr,
              Er = Wr[Vr];
            if (1 === Er) {
              dr++;
              let Wr = 0;
              for (const [or, xr, Vr] of Ad) {
                const Zr = Sr(mr + or, Ur + xr, rr + Vr);
                1 !== Zr && 2 !== Zr || Wr++
              }
              Zr[Vr] = Ed * (1 + Bd * Math.min(Wr, Nd)), Xr += Zr[Vr]
            } else if (2 === Er) Rr++;
            else if (3 === Er) {
              gr++;
              Ad.some((Wr => {
                let [or, xr, Vr] = Wr;
                return 1 === Sr(mr + or, Ur + xr, rr + Vr)
              })) && (nr += Ud)
            }
          }
      const Er = wd(or + 2, mr + 2, xr + 2),
        Br = Math.min(Xr, nr, Er),
        Nr = dr > 0 ? Xr * Dd / dr : 0;
      return {
        rods: dr,
        graphite: Rr,
        channels: gr,
        fuelHeat: Xr,
        cooling: nr,
        size: Er,
        max: Br,
        vol: Vr,
        powerPerUnit: Nr,
        pelletsPerMin: Nr > 0 ? Br / Nr * 60 : 0,
        waterPerS: Br * VW.l,
        rodHeat: Zr
      }
    }
    const hd = 0,
      cd = 1,
      bd = 6,
      Gd = 7,
      td = 8;

    function ed(rr, Wr) {
      const [or, mr, xr] = rr, Vr = new Uint8Array(or * mr * xr), Zr = (rr, Vr, Zr) => rr < 0 || rr >= or || Vr < 0 || Vr >= mr || Zr < 0 || Zr >= xr ? 0 : Wr[(Vr * xr + Zr) * or + rr];
      for (let dr = 0; dr < mr; dr++)
        for (let rr = 0; rr < xr; rr++)
          for (let mr = 0; mr < or; mr++) {
            const Rr = (dr * xr + rr) * or + mr,
              gr = Wr[Rr];
            if (1 === gr) {
              let Wr = 0;
              for (const [or, xr, Vr] of Ad) {
                const Rr = Zr(mr + or, dr + xr, rr + Vr);
                Wr += 1 === Rr || 2 === Rr ? 1 : 0
              }
              Vr[Rr] = cd + Math.min(Wr, Nd)
            } else if (3 === gr) {
              const Wr = Ad.some((Wr => {
                let [or, xr, Vr] = Wr;
                return 1 === Zr(mr + or, dr + xr, rr + Vr)
              }));
              Vr[Rr] = Wr ? bd : Gd
            } else 2 === gr && (Vr[Rr] = td)
          }
      return Vr
    }

    function Id(rr) {
      return rr.fuelHeat <= rr.cooling && rr.fuelHeat <= rr.size ? "fuel" : rr.cooling <= rr.size ? "cooling" : "size"
    }
    const vd = ld;

    function Md(rr, Wr, or) {
      return Math.round(rr * Wr * or * 25e3 * (1 + .25 * (Math.min(rr, Wr, or) - 2)))
    }

    function Jd(rr) {
      return Math.max(0, Math.min(VW.d, rr))
    }

    function qd(rr, Wr, or) {
      const mr = Wr * Jd(or);
      return rr <= 0 ? 0 : mr > 0 ? Math.min(200, 100 * rr / mr) : 200
    }

    function Hd(rr, Wr) {
      const or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Qd : 1;
      return Math.min(rr.fuelHeat * or, rr.cooling * Jd(Wr), rr.size * or)
    }

    function ud(rr) {
      return 2 + rr / 10
    }
    const Td = "buildAFactory2Game:";

    function Yd(rr) {
      var Wr;
      return null !== (Wr = rr.baf2RxMood) && void 0 !== Wr ? Wr : function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const or = [
          ["calm", 50],
          ["warm", vd],
          ["hot", Ld]
        ];
        for (const [mr, xr] of or)
          if (rr < xr + (mr === Wr ? 3 : 0)) return mr;
        return "alarm"
      }(rr.baf2RxHeat)
    }
    const sd = 120;

    function yd(rr) {
      const Wr = rr.baf2RxState;
      if ("running" === Wr && rr.baf2RxHeat > Ld) return {
        label: `${Td}rxState_tooHot`,
        tone: "bad",
        fix: `${Td}rxFix_tooHot`
      };
      switch (Wr) {
        case "running":
          return {
            label: `${Td}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Td}rxState_idle`, tone: "off", fix: `${Td}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Td}rxState_scram`, tone: "off", fix: rr.baf2RxHeat < Fd ? `${Td}rxFix_scramCool` : `${Td}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Td}rxState_${Wr}`, tone: "off", fix: `${Td}rxFix_${Wr}`
          };
        case "melted":
          return {
            label: `${Td}rxState_melted`, tone: "bad", fix: `${Td}rxFix_melted`
          };
        default:
          return {
            label: `${Td}rxState_${Wr}`, tone: "warn", fix: `${Td}rxFix_${Wr}`
          }
      }
    }

    function Pd(rr) {
      const [Wr, or, mr] = rr.baf2RxStats;
      return {
        fuelHeat: Wr,
        cooling: or * (rr.baf2RxCryo ? Math.max(1, Jd(rr.baf2RxWater / 100)) : 1),
        size: mr
      }
    }

    function jd(rr) {
      var Wr;
      const or = "idle" === rr.baf2RxState || "running" === rr.baf2RxState && rr.baf2RxHeat <= Ld || "scram" === rr.baf2RxState && rr.baf2RxHeat < Fd;
      if (0 === (rr.baf2RxFlags & Mr) || !rr.baf2RxFormed || !or) return null;
      const {
        fuelHeat: mr,
        cooling: xr,
        size: Vr
      } = Pd(rr), Zr = Math.min(mr, xr, Vr), dr = Id({
        fuelHeat: mr,
        cooling: xr,
        size: Vr
      }), Rr = "cooling" === dr && !0 === rr.baf2RxCryoOpen && !rr.baf2RxCryo, gr = null !== (Wr = rr.baf2RxCells) && void 0 !== Wr ? Wr : "", Xr = ("fuel" === dr || "cooling" === dr && !0 === rr.baf2RxCryo) && gr.length > 0 && !gr.includes(String(0)), nr = Rr ? "Cryo" : "scram" === rr.baf2RxState ? "Off" : "";
      return Zr < 12e3 ? {
        key: `${Td}rxGrow_${Xr?"full":dr}${nr}`,
        amount: Zr
      } : null
    }

    function rR(rr, Wr) {
      return rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
    }

    function WR(rr) {
      return [...rr].sort(((rr, Wr) => Number(Wr[2] < Wr[1]) - Number(rr[2] < rr[1])))
    }

    function oR(rr, Wr) {
      return Wr.some((Wr => {
        let [or, mr] = Wr;
        return !(mr <= 0) && ["edge", "cap", "wall", "inside"].some((Wr => or === io(rr, Wr)))
      }))
    }

    function mR(rr, Wr, or) {
      const mr = rr.baf2RxFuel - rr.baf2RxPu > 0 ? or : 0;
      return {
        full: rr.baf2RxWaste > Wr - 3,
        fullInS: mr > 0 ? Math.max(0, Wr - rr.baf2RxWaste) / mr : null
      }
    }
    const xR = {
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

    function VR(rr) {
      return ZR[rr]
    }
    const ZR = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function dR(rr) {
      let [Wr, or, mr] = rr;
      return Math.ceil(wd(Wr, or, mr) * VW.l)
    }

    function RR(rr, Wr) {
      return "battery" === rr ? Wr[0] * Wr[1] * Wr[2] : function(rr) {
        let [Wr, or, mr] = rr;
        return Wr * or * mr - Math.max(0, Wr - 2) * Math.max(0, or - 2) * Math.max(0, mr - 2)
      }(Wr) - 1
    }

    function gR(rr) {
      const Wr = Math.max(0, rr);
      if (Wr < 10) return String(Math.round(10 * Wr) / 10);
      if (Wr < 1e4) return Math.round(Wr).toLocaleString("en-US");
      if (Wr < 1e6) return `${Wr<1e5?(Math.floor(Wr/100)/10).toFixed(1):Math.floor(Wr/1e3)}k`;
      const or = Wr / 1e6;
      return `${or<10?(Math.floor(100*or)/100).toFixed(2):or<100?(Math.floor(10*or)/10).toFixed(1):Math.floor(or)}M`
    }

    function XR(rr) {
      return rr <= 0 ? "0" : rr >= 10 ? String(Math.round(rr)) : rr.toFixed(rr >= 1 ? 1 : 2)
    }

    function nR(rr) {
      const Wr = qo(rr, 0),
        or = qo(rr, Io(rr) - 1);
      return {
        lo: [Math.min(Wr[0], or[0]), Math.min(Wr[1], or[1]), Math.min(Wr[2], or[2])],
        hi: [Math.max(Wr[0], or[0]) + 1, Math.max(Wr[1], or[1]) + 1, Math.max(Wr[2], or[2]) + 1]
      }
    }
    const SR = "buildAFactory2Game:",
      ER = [`${SR}colNorth`, `${SR}colEast`, `${SR}colSouth`, `${SR}colWest`];

    function BR(rr) {
      return function(rr) {
        if (!Number.isFinite(rr)) return "";
        const Wr = Math.max(1, Math.round(rr));
        if (Wr < 60) return `${Wr}s`;
        const or = Wr % 60;
        return 0 === or ? Wr / 60 + "m" : `${Math.floor(Wr/60)}m ${or}s`
      }(function(rr) {
        const Wr = Po.FOCUS_BY_LASERS[Math.max(0, Math.min(4, rr))];
        return Wr > 0 ? Po.NOVA_FOCUS / Wr : 1 / 0
      }(rr))
    }

    function NR(rr) {
      const Wr = Math.abs(Math.round(rr));
      return Wr < 1e3 ? Math.round(rr).toLocaleString("en-US") : Wr < 1e6 ? `${Wr<1e5?(rr/1e3).toFixed(1).replace(/\.0$/,""):Math.round(rr/1e3)}k` : `${(rr/1e6).toFixed(Wr<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function UR(rr, Wr, or) {
      if (xm(Wr) >= 0) {
        const Wr = function(rr, Wr) {
          return rr.find((rr => {
            let {
              focus: or
            } = rr;
            return or[0] === Wr[0] && or[2] === Wr[2] && (Wr[1] === or[1] || Wr[1] === or[1] - 1)
          }))
        }(rr, or);
        if (!Wr) return null;
        const xr = function(rr) {
          let Wr = 0,
            or = 0;
          for (let mr = 0; mr < 4; mr++) Wr += rr.laser[mr] ? 1 : 0, or += rr.live[mr] ? 1 : 0;
          return {
            lasers: Wr,
            live: or,
            focusPerS: Po.FOCUS_BY_LASERS[or],
            drawPerS: Po.LASER_DRAW * or
          }
        }({
          laser: Wr.lasers,
          live: Wr.live
        });
        if (0 === xr.lasers || "noLasers" === Wr.state) return {
          key: `${SR}lookColNoLasers`
        };
        if (0 === xr.live) return {
          key: `${SR}lookColOff_blocked`
        };
        if (!(Wr.on && xr.live > 0) && ("running" !== (mr = Wr.state) && "slowed" !== mr)) return {
          key: `${SR}lookColOff_${Wr.state}`
        };
        if (xr.live < xr.lasers) return {
          key: `${SR}lookColLasersSome`,
          params: {
            lasers: String(xr.lasers),
            live: String(xr.live)
          }
        };
        const Vr = Wr.open.filter(Boolean).length;
        return Vr < 4 ? {
          key: `${SR}lookColLasersSpots`,
          params: {
            live: String(xr.live),
            spots: String(Vr),
            time: BR(xr.live)
          }
        } : {
          key: `${SR}lookColLasers`,
          params: {
            live: String(xr.live),
            time: BR(xr.live)
          }
        }
      }
      var mr;
      if (!Vm(Wr)) return null;
      const xr = function(rr, Wr) {
        for (const or of rr) {
          const rr = gm(or.focus, [Wr[0], Wr[1], Wr[2]]);
          if (rr && rr.Cg === Po.LASER_D && or.lasers[rr.dir]) return {
            entry: or,
            dir: rr.dir
          }
        }
        return null
      }(rr, or);
      if (!xr) return {
        key: `${SR}lookLaserNoCollider`
      };
      const {
        entry: Vr,
        dir: Zr
      } = xr;
      return Vr.open[Zr] ? Vr.live[Zr] ? {
        key: Vr.on ? `${SR}lookLaserFiring` : `${SR}lookLaserReady`
      } : {
        key: `${SR}lookLaserBlocked`
      } : {
        key: `${SR}lookLaserClosed`
      }
    }

    function zR(rr, Wr) {
      const or = [];
      for (let mr = 1; mr < Po.LASER_D; mr++) rr & 1 << Wr * (Po.LASER_D - 1) + mr - 1 && or.push(mr);
      return or
    }
    const DR = {
      firing: `${SR}colSlotFiring`,
      ready: `${SR}colSlotReady`,
      blocked: `${SR}colSlotBlocked`,
      empty: `${SR}colSlotEmpty`,
      closed: `${SR}colSlotClosed`
    };

    function pR(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Vr = gW(rr),
        Zr = gW(Wr),
        dr = gW(or),
        Rr = dr.filter(Boolean).length,
        gr = Vr.filter(Boolean).length,
        Xr = [0, 1, 2, 3].map((rr => Zr[rr] ? Vr[rr] ? dr[rr] ? mr ? "firing" : "ready" : "blocked" : (rr => zR(xr, rr).length > 0)(rr) ? "blocked" : "empty" : "closed")),
        nr = Xr.indexOf("blocked"),
        Sr = nr < 0 && gr > 0 ? Xr.indexOf("empty") : -1;
      return Xr.map(((rr, Wr) => {
        const or = Wr === nr ? {
          key: `${SR}colSlotClear`
        } : Wr === Sr ? {
          key: `${SR}colSlotAdd`,
          params: {
            time: BR(Math.min(4, Rr + 1))
          }
        } : null;
        return {
          dir: Wr,
          tone: rr,
          title: {
            key: "blocked" !== rr || Vr[Wr] ? DR[rr] : `${SR}colSlotGap`,
            keys: {
              dir: ER[Wr]
            }
          },
          hint: or
        }
      }))
    }

    function KR(rr) {
      var Wr;
      return "noPower" === rr.baf2ColState && rr.baf2ColRxState ? yd({
        baf2RxState: rr.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Wr = rr.baf2ColRxHeat) && void 0 !== Wr ? Wr : 0
      }) : null
    }

    function LR(rr) {
      const Wr = gW(rr.baf2ColSpots).filter(Boolean).length,
        or = gW(rr.baf2ColLive);
      let mr = 0,
        xr = 0;
      return gW(rr.baf2ColLasers).forEach(((rr, Wr) => {
        rr && (mr++, xr += or[Wr] ? 0 : 1)
      })), xr > 0 ? {
        key: `${SR}colSubSome`,
        params: {
          blocked: String(xr),
          lasers: String(mr)
        }
      } : Wr < 4 ? {
        key: `${SR}colSubSpots`,
        params: {
          lasers: String(mr),
          spots: String(Wr)
        }
      } : {
        key: `${SR}colSub`,
        params: {
          lasers: String(mr)
        }
      }
    }

    function lR(rr) {
      const Wr = KR(rr);
      if ("idle" === rr.baf2ColRxState && Wr) return {
        key: `${SR}colState_noPowerIdle`
      };
      if (Wr) return {
        key: `${SR}colState_noPowerReactor`,
        keys: {
          state: Wr.label
        }
      };
      if ("noInput" !== rr.baf2ColState) return {
        key: `${SR}colState_${rr.baf2ColState}`
      };
      const or = String(Math.max(0, Po.NOVA_SA - rr.baf2ColSa)),
        mr = String(Math.max(0, Po.NOVA_GD - rr.baf2ColGd));
      return "0" !== or && "0" !== mr ? {
        key: `${SR}colState_noInput`,
        params: {
          sa: or,
          gd: mr
        }
      } : "0" !== or ? {
        key: `${SR}colState_noStarAlloy`,
        params: {
          sa: or
        }
      } : "0" !== mr ? {
        key: `${SR}colState_noGlowDust`,
        params: {
          gd: mr
        }
      } : {
        key: `${SR}colState_running`
      }
    }

    function QR(rr) {
      return rr.baf2ColP < 0 ? `${SR}colNext` : function(rr) {
        const Wr = rr.baf2ColState;
        return rr.baf2ColP >= 0 && ("blocked" === Wr || "noLasers" === Wr || "noPower" === Wr)
      }(rr) ? `${SR}colStalled` : null === FR(rr) ? `${SR}colMaking` : `${SR}colNovaIn`
    }

    function FR(rr) {
      if (rr.baf2ColP < 0 || rr.baf2ColWant <= 0) return null;
      const Wr = rr.baf2ColFocusPerS * Math.min(1, rr.baf2ColDraw / rr.baf2ColWant);
      return Wr > 0 ? Math.max(0, Po.NOVA_FOCUS - rr.baf2ColP) / Wr : null
    }

    function aR(rr, Wr) {
      const or = [];
      for (let mr = 1; mr <= 3; mr++) {
        const xr = [rr[0], rr[1] - mr, rr[2]];
        if (!Wr(xr)) return or;
        or.push(xr)
      }
      return []
    }

    function CR(rr, Wr) {
      const or = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let mr = 0; mr < 4; mr++) {
        const xr = mr,
          Vr = Rm(rr.focus, xr, Po.LASER_D);
        if (rr.lasers[mr] || !rr.open[mr] || !Wr(Vr)) continue;
        const Zr = [];
        for (let or = 1; or < Po.LASER_D; or++) {
          const mr = Rm(rr.focus, xr, or);
          Wr(mr) || Zr.push(mr)
        }
        or.supports.push(...aR(Vr, Wr)), 0 === Zr.length ? or.free.push(Vr) : (or.blocked.push(Vr), or.gaps.push(...Zr))
      }
      return or
    }
    const AR = Po.LASER_D - .25,
      fR = 4,
      wR = 2,
      OR = 16;
    const kR = {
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
        blendMode: Sd.e.Standard,
        soft: !0
      },
      hR = {
        green: kR,
        pink: {
          ...kR,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function cR(rr, Wr) {
      const or = {
        ...Wr.params
      };
      for (const [xr, Vr] of Object.entries(null !== (mr = Wr.keys) && void 0 !== mr ? mr : {})) {
        var mr;
        or[xr] = rr(Vr)
      }
      return or
    }
    const bR = "buildAFactory2Game:",
      GR = 2 * Po.LASER_D + 1,
      tR = Po.LASER_D;

    function eR(rr) {
      return rr(`${bR}colFocusTip`, {
        need: NR(Po.NOVA_FOCUS)
      })
    }

    function IR(rr, Wr) {
      return rr(Wr.key, cR(rr, Wr))
    }

    function vR(rr) {
      const Wr = rr.getStatus();
      return {
        status: Wr,
        entry: Wr ? rr.entryAtRoot(Wr.baf2ColAt) : void 0
      }
    }

    function MR(rr, Wr) {
      return {
        left: 100 * (tR + rr) / GR + "%",
        top: 100 * (tR + Wr) / GR + "%"
      }
    }

    function JR(rr) {
      let {
        status: Wr,
        entry: or
      } = rr;
      const mr = gW(Wr.baf2ColLasers),
        xr = gW(Wr.baf2ColSpots),
        Vr = gW(Wr.baf2ColLive),
        Zr = !0 === (null === or || void 0 === or ? void 0 : or.on),
        dr = Po.LASER_D,
        Rr = [];
      for (let Er = 0; Er < 4; Er++) {
        const [rr, , Wr] = dm[Er];
        if (Vr[Er]) {
          const or = 100 * (dr - 1) / GR,
            mr = rr + Wr > 0 ? 100 * (tR + 1) / GR : 100 * (tR - (dr - 1)) / GR,
            xr = 100 * (tR + .35) / GR,
            Vr = 30 / GR,
            gr = 0 !== rr ? {
              left: `${mr}%`,
              width: `${or}%`,
              top: `${xr}%`,
              height: `${Vr}%`
            } : {
              top: `${mr}%`,
              height: `${or}%`,
              left: `${xr}%`,
              width: `${Vr}%`
            };
          Rr.push((0, RV.jsx)("i", {
            className: Xx()("Baf2ColDiagramBeam", {
              Off: !Zr
            }),
            style: gr
          }, `beam${Er}`))
        }
        const or = mr[Er] ? "Baf2ColDiagramLaser" : xr[Er] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Rr.push((0, RV.jsx)("i", {
          className: or,
          style: MR(rr * dr, Wr * dr)
        }, `spot${Er}`))
      }
      for (let Er = 0; Er < 4; Er++) {
        if (mr[Er] || !xr[Er]) continue;
        const [rr, , or] = dm[Er];
        for (const mr of zR(null !== (gr = Wr.baf2ColGaps) && void 0 !== gr ? gr : 0, Er)) {
          var gr;
          Rr.push((0, RV.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: MR(rr * mr, or * mr)
          }, `gap${Er},${mr}`))
        }
      }
      for (const [Er, , Br] of null !== (Xr = null === or || void 0 === or ? void 0 : or.blockers) && void 0 !== Xr ? Xr : []) {
        var Xr, nr, Sr;
        const rr = Er - (null !== (nr = null === or || void 0 === or ? void 0 : or.focus[0]) && void 0 !== nr ? nr : 0),
          Wr = Br - (null !== (Sr = null === or || void 0 === or ? void 0 : or.focus[2]) && void 0 !== Sr ? Sr : 0);
        Rr.push((0, RV.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: MR(rr, Wr)
        }, `block${rr},${Wr}`))
      }
      return (0, RV.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Rr, (0, RV.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function qR(rr) {
      let {
        status: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), mr = gW(Wr.baf2ColLive).filter(Boolean).length;
      return (0, RV.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, RV.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: eR(or),
          children: or(`${bR}colLadder`)
        }), (0, RV.jsx)("ul", {
          children: [1, 2, 3, 4].map((rr => (0, RV.jsx)("li", {
            className: Xx()({
              On: rr === mr
            }),
            children: or(`${bR}colLadderChip`, {
              lasers: String(rr),
              time: BR(rr)
            })
          }, rr)))
        })]
      })
    }

    function HR(rr) {
      let {
        item: Wr,
        held: or,
        need: mr,
        cap: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), Zr = Math.min(or, mr);
      return (0, RV.jsxs)("li", {
        className: Xx()("Baf2ColTile", {
          Short: or < mr
        }),
        children: [(0, RV.jsx)(uR, {
          item: Wr
        }), (0, RV.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Vr(`${bR}colOutOf`, {
            amount: String(Zr),
            cap: String(mr)
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, RV.jsx)("i", {
            style: {
              width: 100 * Zr / mr + "%"
            }
          })
        }), or > mr && (0, RV.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Vr(`${bR}colIntakeHeld`, {
            amount: String(or),
            cap: String(xr)
          })
        })]
      })
    }

    function uR(rr) {
      let {
        item: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)();
      return (0, RV.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, RV.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Jx.f)(or, Wr)
        })]
      })
    }

    function TR(rr) {
      switch (rr.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function YR(rr) {
      var Wr, or, xr;
      let {
        store: Vr,
        close: Zr
      } = rr;
      const {
        t: dr
      } = (0, Bx.v)(), Rr = zZ(), {
        status: gr,
        entry: Xr
      } = function(rr) {
        const [Wr, or] = (0, mr.useState)((() => vR(rr)));
        return (0, mr.useEffect)((() => (or(vR(rr)), rr.subscribe((() => {
          or(vR(rr))
        })))), [rr]), Wr
      }(Vr), [nr, Sr] = (0, mr.useState)(null), Er = null === gr || void 0 === gr ? void 0 : gr.baf2ColHold;
      (0, mr.useEffect)((() => {
        Sr(null)
      }), [Er]);
      const Br = (0, mr.useRef)({
          p: -1,
          n: 0
        }),
        Nr = null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.baf2ColP) && void 0 !== Wr ? Wr : -1;
      Nr < Br.current.p && Br.current.n++, Br.current.p = Nr;
      const Ur = (0, mr.useRef)(null),
        [zr] = (0, mr.useState)((() => {
          return (rr = Vr.heldAtOpen()) === Wm || rr === om ? {
            key: `${SR}colBeltItIn`,
            item: rr
          } : null;
          var rr
        }));
      if (!gr) return null;
      const Dr = gr.baf2ColMember,
        pr = gr.baf2ColP >= 0,
        Kr = function(rr, Wr) {
          if (rr.baf2ColP >= 0 && rr.baf2ColDraw > 0) {
            const Wr = rr.baf2ColWant > 0 ? Math.min(1, rr.baf2ColDraw / rr.baf2ColWant) : 0;
            return {
              focus: rr.baf2ColFocusPerS * Wr,
              draw: rr.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === rr.baf2ColState && Wr && Wr.draw > 0 ? {
            ...Wr,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(gr, Ur.current);
      Ur.current = Kr.draw > 0 ? Kr : null;
      const Lr = "slowed" === gr.baf2ColState || "noPower" === gr.baf2ColState,
        lr = FR(gr),
        Qr = null !== nr && void 0 !== nr ? nr : gr.baf2ColHold,
        Fr = function(rr) {
          var Wr, or;
          return "idle" === rr.baf2ColRxState ? null : null !== (Wr = null === (or = KR(rr)) || void 0 === or ? void 0 : or.fix) && void 0 !== Wr ? Wr : null
        }(gr),
        ar = null === Fr && null === zr ? function(rr) {
          var Wr;
          const or = rr.baf2ColSentTo;
          if (!or) return null;
          const mr = null !== (Wr = rr.baf2ColSentHeld) && void 0 !== Wr ? Wr : null;
          return {
            key: null === mr ? `${SR}colNovaSentToMachine` : `${SR}colNovaSentTo`,
            target: or,
            held: mr
          }
        }(gr) : null,
        Cr = pr ? dr(`${bR}colFocusOf`, {
          focus: NR(gr.baf2ColP),
          need: NR(Po.NOVA_FOCUS)
        }) : null;
      return (0, RV.jsx)(xZ.c, {
        close: Zr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, RV.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RV.jsx)(Ux.b, {
                  itemName: jo,
                  amount: 0
                })
              }), (0, RV.jsxs)("div", {
                children: [(0, RV.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Jx.f)(dr, jo)
                }), (0, RV.jsx)("p", {
                  children: IR(dr, LR(gr))
                })]
              })]
            }), (0, RV.jsx)(VZ.k, {
              onClick: Zr
            })]
          }), (0, RV.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, RV.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, RV.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, RV.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: dr(QR(gr), {
                    time: null === lr ? "" : ZV(dr, lr)
                  })
                }), (0, RV.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, RV.jsx)("i", {
                    style: {
                      width: (pr ? 100 * gr.baf2ColP / Po.NOVA_FOCUS : 0) + "%"
                    }
                  }, Br.current.n)
                }), (0, RV.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, RV.jsxs)("span", {
                    title: eR(dr),
                    children: [(0, RV.jsx)("b", {
                      children: NR(Kr.focus)
                    }), " ", dr(`${bR}colFocusPerS`)]
                  }), (0, RV.jsxs)("span", {
                    className: Xx()("Baf2ColDraw", {
                      Short: Lr
                    }),
                    children: [(0, RV.jsx)(Nx.e, {
                      name: "bolt"
                    }), Lr ? dr(`${bR}colDrawOf`, {
                      draw: NR(gr.baf2ColDraw),
                      want: NR(gr.baf2ColWant)
                    }) : dr(`${bR}colPowerPerS`, {
                      rate: NR(Kr.draw)
                    })]
                  }), null !== Cr && (0, RV.jsx)("span", {
                    className: "Soft",
                    children: Cr
                  })]
                })]
              }), (0, RV.jsx)("p", {
                className: Xx()("Baf2ColState", TR(gr)),
                children: IR(dr, lR(gr))
              }), null !== Fr && (0, RV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dr(Fr)
              }), null === Fr && null !== zr && (0, RV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dr(zr.key, {
                  item: (0, Jx.f)(dr, zr.item)
                })
              }), ar && (0, RV.jsx)("p", {
                className: "Baf2ColStateFix",
                children: dr(ar.key, {
                  target: (0, Jx.f)(dr, ar.target),
                  amount: String(null !== (or = ar.held) && void 0 !== or ? or : 0)
                })
              }), (0, RV.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, RV.jsx)(HR, {
                  item: Wm,
                  held: gr.baf2ColSa,
                  need: Po.NOVA_SA,
                  cap: Po.SA_CAP
                }), (0, RV.jsx)(HR, {
                  item: om,
                  held: gr.baf2ColGd,
                  need: Po.NOVA_GD,
                  cap: Po.GD_CAP
                }), (0, RV.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, RV.jsx)(uR, {
                    item: "Nova Matter"
                  }), (0, RV.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: dr(`${bR}colNovaHeld`, {
                      amount: String(gr.baf2ColOut),
                      cap: String(Po.OUT_CAP)
                    })
                  }), Dr && (0, RV.jsx)(VZ.n, {
                    className: "Baf2ColTake",
                    disabled: 0 === gr.baf2ColOut,
                    onClick: () => {
                      Rr.send(nW, {
                        baf2ColAt: gr.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: dr(`${bR}colTake`)
                  })]
                })]
              }), Dr && (0, RV.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Qr,
                className: Xx()("Baf2ColHold", {
                  On: Qr
                }),
                onClick: rr => {
                  rr.detail > 0 && rr.currentTarget.blur(), Sr(!Qr), Rr.send(nW, {
                    baf2ColAt: gr.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Qr
                  })
                },
                children: [(0, RV.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, RV.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, RV.jsx)("b", {
                    children: dr(`${bR}colHold`)
                  }), (0, RV.jsx)("span", {
                    children: dr(`${bR}colHoldNote`)
                  })]
                })]
              })]
            }), (0, RV.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, RV.jsx)(JR, {
                status: gr,
                entry: Xr
              }), (0, RV.jsx)("ul", {
                className: "Baf2ColSlots",
                children: pR(gr.baf2ColLasers, gr.baf2ColSpots, gr.baf2ColLive, Kr.beamsOn, null !== (xr = gr.baf2ColGaps) && void 0 !== xr ? xr : 0).map((rr => (0, RV.jsxs)("li", {
                  className: rr.tone,
                  children: [(0, RV.jsx)("b", {
                    children: IR(dr, rr.title)
                  }), null !== rr.hint && (0, RV.jsx)("span", {
                    children: IR(dr, rr.hint)
                  })]
                }, rr.dir)))
              }), (0, RV.jsx)(qR, {
                status: gr
              })]
            })]
          })]
        })
      })
    }
    const sR = "buildAFactory2Game:",
      yR = 36e5,
      iR = 864e5;

    function PR(rr, Wr, or) {
      return Math.max(0, Math.ceil((rr + Wr - Math.max(or, rr)) / 1e3))
    }

    function jR(rr) {
      return rr.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function rg(rr) {
      return "Homestead" === rr
    }

    function Wg(rr) {
      return function(rr) {
        let Wr = 0;
        for (const or of rr) {
          const rr = /^Island ([1-9]\d{0,5})$/.exec(or);
          rr && (Wr = Math.max(Wr, Number(rr[1])))
        }
        return `Island ${Wr+1}`
      }(rr.map((rr => rr.baf2IslandName)))
    }

    function og(rr, Wr) {
      return function(rr) {
        return `${sR}islandsBlocked${rr[0].toUpperCase()}${rr.slice(1)}`
      }("degraded" === rr && 0 === Wr ? "stuck" : rr)
    }

    function mg(rr) {
      return rr.filter((rr => {
        var Wr;
        return !rr.baf2IslandActive && void 0 === rr.baf2IslandUnreadable && void 0 === (null === (Wr = rr.baf2IslandCoop) || void 0 === Wr ? void 0 : Wr.baf2CoopState)
      })).length
    }

    function xg(rr) {
      return "coopMoving" === rr || "coopUnreachable" === rr
    }

    function Vg(rr, Wr) {
      const or = Wr > 0;
      return {
        change: null === rr && !or,
        switch: (null === rr || "degraded" === rr || xg(rr)) && !or,
        rename: "loading" !== rr && "degraded" !== rr && "stuck" !== rr
      }
    }

    function Zg(rr, Wr) {
      return void 0 === rr || "corrupt" === rr && Wr
    }
    const dg = lx.b + 15e3;

    function Rg(rr, Wr, or) {
      if (null !== rr && void 0 !== rr && rr.untilGone) {
        var mr;
        return !("dismiss" === rr.untilGone && void 0 === (null === (mr = Wr.baf2IslandCoop) || void 0 === mr ? void 0 : mr.baf2CoopState)) && or - rr.atMs < dg
      }
      return void 0 !== rr && or - rr.atMs < lx.b && Wr.baf2IslandName === rr.from
    }

    function gg(rr) {
      return "core" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.core : "islands" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.backToCore : void 0
    }

    function Xg(rr) {
      return `\0${rr}\0`
    }

    function ng(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mr = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Vr of Object.keys(or)) mr[Vr] = Xg(Vr);
      let xr = Object.keys(mr).length > 0 ? rr(Wr, mr) : rr(Wr);
      for (const [Vr, Zr] of Object.entries(or)) xr = xr.split(Xg(Vr)).join(Zr);
      return xr
    }

    function Sg(rr, Wr) {
      return rr ? Wr ? "enabled" : "disabled" : "hidden"
    }
    const Eg = {
      removed: `${sR}islandsCoopRemoved`,
      deleted: `${sR}islandsCoopDeleted`,
      notReady: `${sR}islandsCoopNotReady`,
      gone: `${sR}islandsCoopGone`
    };

    function Bg(rr) {
      var Wr;
      return "member" !== (null === (Wr = rr.baf2IslandCoop) || void 0 === Wr ? void 0 : Wr.baf2CoopRole) && "newer" !== rr.baf2IslandUnreadable
    }

    function Ng(rr, Wr, or, mr, xr, Vr) {
      const Zr = rr.baf2IslandActive,
        dr = rr.baf2IslandUnreadable,
        Rr = rr.baf2IslandCoop,
        gr = function(rr, Wr, or) {
          return {
            switch: rr.switch && void 0 === Wr,
            delete: rr.change && Zg(Wr, or)
          }
        }(Wr, dr, mr),
        Xr = Zr && void 0 !== Rr && void 0 === Rr.baf2CoopState && "coopUnreachable" === Vr,
        nr = {
          switch: Sg((!Zr || Xr) && void 0 === dr, Xr || gr.switch),
          switchLabel: Xr ? "tryAgain" : "switch",
          rename: Sg(!0, Wr.rename),
          delete: Sg(!Zr, gr.delete),
          deleteWaits: !Zr && Zg(dr, mr),
          people: Sg(void 0 !== rr.baf2IslandInvitable || xr && Zr && void 0 === dr && void 0 === Rr, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Sr = !Zr && gr.delete;
      if (void 0 === Rr) return or ? {
        ...nr,
        delete: Sg(!Zr, !1),
        deleteWaits: !1,
        note: Sr ? {
          key: `${sR}islandsCoopKeepOwn`
        } : null
      } : nr;
      const Er = Rr.baf2CoopState,
        Br = Rr.baf2CoopMembers.length > 1,
        Nr = {
          ...nr,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Er && "member" === Rr.baf2CoopRole) return {
        ...Nr,
        dismiss: Sg(!0, Wr.rename),
        note: {
          key: Eg[Er],
          names: {
            owner: Rr.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Er) {
        let rr = {
          key: `${sR}islandsCoopOwnLost`
        };
        return Sr && Br ? rr = {
          key: `${sR}islandsCoopDeleteMembers`
        } : Sr && or && (rr = {
          key: `${sR}islandsCoopKeepOwn`
        }), {
          ...Nr,
          delete: Sg(!Zr, gr.delete && !Br && !or),
          deleteWaits: nr.deleteWaits && !Br && !or,
          note: rr
        }
      }
      if ("member" === Rr.baf2CoopRole) return {
        ...nr,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Sg(!0, Zr ? Wr.switch : Wr.rename)
      };
      const Ur = Rr.baf2CoopManageHere;
      let zr = null;
      var Dr;
      Ur || Zr ? Sr && Br ? zr = {
        key: `${sR}islandsCoopDeleteMembers`
      } : Sr && or && (zr = {
        key: `${sR}islandsCoopKeepOwn`
      }) : zr = {
        key: null !== (Dr = Rr.baf2CoopLeft) && void 0 !== Dr && Dr.length ? `${sR}islandsCoopManageThereClaim` : `${sR}islandsCoopManageThere`
      };
      return {
        ...nr,
        rename: Sg(!0, Wr.rename && Ur),
        delete: Sg(!Zr, gr.delete && !Br && !or),
        deleteWaits: nr.deleteWaits && !Br && !or,
        people: "enabled",
        peopleLabel: "players",
        unshare: Sg(Ur && Zr && !Br, Wr.change),
        remove: Ur,
        note: zr
      }
    }

    function Ug(rr) {
      var Wr;
      const or = rr.baf2IslandCoop;
      if ("owner" !== (null === or || void 0 === or ? void 0 : or.baf2CoopRole) || void 0 !== or.baf2CoopState || null === (Wr = or.baf2CoopLeft) || void 0 === Wr || !Wr.length) return null;
      const mr = rr.baf2IslandActive && or.baf2CoopManageHere;
      return {
        left: or.baf2CoopLeft,
        claim: mr,
        goThere: !mr && or.baf2CoopManageHere
      }
    }

    function zg(rr) {
      return rr.baf2CoopMembers.length >= rr.baf2CoopMax
    }

    function Dg(rr, Wr, or) {
      return void 0 !== rr && Wr < rr.answer && or - rr.atMs < lx.b
    }
    const pg = "buildAFactory2Game:";

    function Kg(rr, Wr) {
      return {
        onKeyDown: or => {
          or.stopPropagation(), or.nativeEvent.isComposing || 229 === or.nativeEvent.keyCode || ("Enter" === or.key ? (or.preventDefault(), rr()) : "Escape" === or.key && (or.preventDefault(), Wr()))
        }
      }
    }

    function Lg(rr) {
      return {
        onKeyDown: Wr => {
          "Escape" !== Wr.key || Wr.nativeEvent.isComposing || (Wr.preventDefault(), Wr.stopPropagation(), rr())
        }
      }
    }

    function lg(rr) {
      rr.currentTarget.select()
    }

    function Qg(rr, Wr) {
      (0, mr.useEffect)((() => {
        var or;
        rr && (null === (or = Wr.current) || void 0 === or || or.scrollIntoView({
          block: "nearest"
        }))
      }), [rr, Wr])
    }

    function Fg(rr) {
      const [Wr, or] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        const Wr = document.querySelector(".UiRequests"),
          mr = rr.current;
        if (!Wr || !mr || "undefined" === typeof ResizeObserver) return;
        const xr = () => {
          const rr = Wr.getBoundingClientRect(),
            xr = mr.getBoundingClientRect(),
            Vr = mr.parentElement,
            Zr = Vr && parseFloat(getComputedStyle(Vr).paddingTop) || 0,
            dr = function(rr, Wr, or, mr) {
              if (!rr || rr.height <= 0 || rr.right <= Wr.left || rr.left >= Wr.right) return null;
              const xr = Math.max(mr, rr.bottom + 8);
              return {
                marginTop: Math.round(xr - mr),
                maxHeight: Math.max(0, Math.floor(or - xr - mr))
              }
            }(rr, xr, window.innerHeight, Zr);
          or((rr => (null === rr || void 0 === rr ? void 0 : rr.marginTop) === (null === dr || void 0 === dr ? void 0 : dr.marginTop) && (null === rr || void 0 === rr ? void 0 : rr.maxHeight) === (null === dr || void 0 === dr ? void 0 : dr.maxHeight) ? rr : dr))
        };
        xr();
        const Vr = new ResizeObserver(xr);
        return Vr.observe(Wr), window.addEventListener("resize", xr), () => {
          Vr.disconnect(), window.removeEventListener("resize", xr)
        }
      }), [rr]), Wr
    }

    function ag() {
      (0, mr.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Cg(rr) {
      (0, mr.useEffect)((() => {
        var Wr;
        null === (Wr = rr.current) || void 0 === Wr || Wr.focus()
      }), [rr])
    }

    function Ag(rr) {
      const [Wr, or] = (0, mr.useState)(Date.now);
      return (0, mr.useEffect)((() => {
        const Wr = window.setInterval((() => {
          or(Date.now())
        }), rr);
        return () => {
          window.clearInterval(Wr)
        }
      }), [rr]), Wr
    }

    function fg(rr) {
      let {
        tier: Wr,
        t: or
      } = rr;
      const {
        kind: mr,
        short: xr
      } = Ur(Wr), Vr = Er(Wr, Br), Zr = or(`${pg}${Vr.key}`, {
        ...Vr.params,
        name: or(`${pg}${zr(Wr).nameKey}`)
      });
      return (0, RV.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, RV.jsx)("span", {
          className: Xx()("Baf2IslandTierPip", {
            Stage: "tier" !== mr
          }),
          "aria-hidden": "true",
          children: xr
        }), Zr]
      })
    }

    function wg(rr) {
      let {
        note: Wr,
        className: or,
        t: mr
      } = rr;
      return (0, RV.jsx)("p", {
        className: Xx()("Baf2IslandNote", or),
        children: ng(mr, Wr.key, Wr.names, Wr.params)
      })
    }
    const Og = "buildAFactory2Game:";

    function kg(rr) {
      let {
        message: Wr,
        arrivedAtMs: or,
        close: xr,
        leave: Vr
      } = rr;
      const Zr = zZ(),
        {
          t: dr
        } = (0, Bx.v)(),
        Rr = Ag(1e3),
        gr = (0, mr.useRef)(null);
      ag(), (0, mr.useEffect)((() => {
        var rr;
        null === (rr = gr.current) || void 0 === rr || rr.focus()
      }), []);
      const Xr = PR(or, Wr.baf2TransferInMs, Rr),
        nr = or + Wr.baf2TransferInMs - 1e3,
        [Sr, Er] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        const rr = window.setTimeout((() => {
          Er(nr)
        }), Math.max(0, nr - Date.now()));
        return () => {
          window.clearTimeout(rr)
        }
      }), [nr]);
      const Br = Sr === nr || Rr >= nr,
        Nr = Wr.baf2TransferIsland,
        Ur = Wr.baf2TransferOwner;
      return (0, RV.jsx)(xZ.c, {
        close: xr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RV.jsxs)("section", {
          ref: gr,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Ur ? ng(dr, `${Og}islandsTransferOwn`, {
                  island: Nr
                }) : ng(dr, `${Og}islandsTransfer`, {
                  island: Nr,
                  owner: Ur
                })
              }), (0, RV.jsx)("p", {
                children: Br ? dr(`${Og}islandsTransferNow`) : dr(`${Og}islandsTransferIn`, {
                  time: ZV(dr, Xr)
                })
              })]
            }), (0, RV.jsx)(VZ.k, {
              ariaLabel: dr(`${Og}islandsClose`),
              onClick: xr
            })]
          }), !Br && (0, RV.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, RV.jsx)("p", {
              className: "Baf2TransferNote",
              children: dr(`${Og}islandsTransferNote`)
            }), (0, RV.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, RV.jsx)(VZ.e, {
                onClick: () => {
                  Zr.send(oW, {
                    baf2CoopAction: "stay"
                  }), Vr()
                },
                children: dr(`${Og}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var hg = or(1725),
      cg = or(1272),
      bg = or.n(cg);
    const Gg = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const tg = "buildAFactory2Game:",
      eg = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Ig(rr, Wr, or) {
      return void 0 === Wr ? or : "string" === typeof Wr ? Wr : Array.isArray(Wr) ? Wr.map((Wr => "string" === typeof Wr ? Wr : "translationKey" in Wr ? rr(Wr.translationKey) : "")).join("") : rr(Wr.translationKey)
    }

    function vg(rr) {
      const Wr = {};
      for (const [or, mr] of Object.entries(null !== rr && void 0 !== rr ? rr : {})) Wr[or] = mr < 0 ? VV(mr) : mr.toLocaleString("en-US");
      return Wr
    }

    function Mg(rr, Wr) {
      const or = Wr ? "touch" : "mouse";
      return {
        use: rr(`${tg}lookUse_${or}`),
        Use: rr(`${tg}lookUseStart_${or}`)
      }
    }
    const Jg = (0, mr.memo)((function(rr) {
      let {
        item: Wr
      } = rr;
      return (0, RV.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, RV.jsx)(Ux.b, {
          itemName: Wr,
          amount: 0
        })
      })
    }));

    function qg(rr) {
      let {
        label: Wr,
        percent: or,
        progress: mr
      } = rr;
      return (0, RV.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, RV.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Wr}: ${mr}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": or,
          children: (0, RV.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${or}%`
            }
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: mr
        })]
      })
    }

    function Hg(rr) {
      let {
        chips: Wr
      } = rr;
      return (0, RV.jsx)("span", {
        className: "Baf2QuestChips",
        children: Wr.map((rr => {
          let [Wr, or, mr] = rr;
          const xr = or >= mr;
          return (0, RV.jsxs)("span", {
            className: Xx()("Baf2QuestChip", {
              Met: xr
            }),
            children: [(0, RV.jsx)(Jg, {
              item: Wr
            }), (0, RV.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: xr ? `\u2713${mr}` : `${or}/${mr}`
            })]
          }, Wr)
        }))
      })
    }

    function ug(rr, Wr) {
      const {
        key: or,
        params: mr
      } = Er(Wr, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return rr(`${tg}${or}`, {
        ...mr,
        name: rr(`${tg}${zr(Wr).nameKey}`)
      })
    }

    function Tg(rr) {
      let {
        core: Wr,
        t: or
      } = rr;
      const [mr, xr] = Wr, Vr = xr > 0 ? Math.floor(100 * mr / xr) : 100;
      return (0, RV.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": or(`${tg}questCoreLabel`, {
          have: String(mr),
          need: String(xr)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Vr,
        children: [(0, RV.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: or(`${tg}questCore`, {
            percent: String(Vr)
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, RV.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Vr}%`
            }
          })
        })]
      })
    }

    function Yg(rr) {
      let {
        rows: Wr,
        t: or
      } = rr;
      const mr = Wr.filter((rr => rr.done)).length;
      return (0, RV.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": or(`${tg}questStepsProgress`, {
          done: String(mr),
          total: String(Wr.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Wr.length,
        "aria-valuenow": mr,
        children: Wr.map((rr => (0, RV.jsx)("span", {
          className: Xx()("Baf2QuestSegment", {
            Done: rr.done,
            Current: rr.current
          })
        }, rr.id)))
      })
    }
    const sg = (0, mr.memo)(ig, yg);

    function yg(rr, Wr) {
      const or = or => rr.view.itemNames[or] === Wr.view.itemNames[or];
      return rr.t === Wr.t && rr.extra === Wr.extra && (null === rr.row.item || or(rr.row.item)) && rr.row.madeFor.every(or) && rr.row.also.every(or) && bg()(rr.row, Wr.row)
    }

    function ig(rr) {
      let {
        row: Wr,
        view: or,
        t: mr,
        extra: xr
      } = rr;
      const {
        isTouchScreen: Vr
      } = (0, dx.s)(["isTouchScreen"]), Zr = Wr.item ? function(rr, Wr, or) {
        return 1 !== or && Gg.has(rr) ? Ex(Wr) : null
      }(Wr.key, Wr.item, Wr.total) : null, dr = Zr ? mr(Zr) : Wr.item ? Ig(mr, or.itemNames[Wr.item], Wr.item) : "", Rr = Wr.also.map((rr => Ig(mr, or.itemNames[rr], rr))), gr = Rr.join(", "), Xr = function(rr, Wr) {
        var or;
        return Wr.length < 2 ? null !== (or = Wr[0]) && void 0 !== or ? or : "" : rr(`${tg}listAnd`, {
          rest: Wr.slice(0, -1).join(rr(`${tg}listComma`)),
          last: Wr[Wr.length - 1]
        })
      }(mr, [dr, ...Rr]), nr = mr(`${tg}${Wr.key}`, {
        ...Mg(mr, Vr),
        ...vg(Wr.params),
        item: dr,
        also: gr,
        itemList: Xr,
        total: String(Wr.total)
      }), [Sr, ...Er] = nr.split("\n"), Br = Wr.total > 1 && !Wr.done && !Wr.away;
      return (0, RV.jsxs)("li", {
        className: Xx()("Baf2QuestStep", {
          Done: Wr.done,
          Current: Wr.current,
          JustFinished: Wr.justFinished,
          Away: Wr.away
        }),
        children: [!Wr.done && null !== Wr.item && (0, RV.jsx)(Jg, {
          item: Wr.item
        }), (Wr.done || null === Wr.item) && (0, RV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Wr.done ? "\u2713" : "\u25cb"
        }), (0, RV.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RV.jsx)("strong", {
            children: Sr
          }), Er.length > 0 && (0, RV.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Er.join(" ")
          }), !Wr.done && Wr.madeFor.length > 0 && (0, RV.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: mr("buildAFactory2Game:questRowFor", {
              items: Wr.madeFor.map((rr => Ig(mr, or.itemNames[rr], rr))).join(" \u2192 ")
            })
          }), Br && (0, RV.jsx)(qg, {
            label: Sr,
            percent: Math.round(100 * Wr.amount / Wr.total),
            progress: `${Wr.amount.toLocaleString("en-US")}/${Wr.total.toLocaleString("en-US")}`
          }), !Wr.done && !Wr.away && Wr.chips && Wr.chips.length > 0 && (0, RV.jsx)(Hg, {
            chips: Wr.chips
          }), xr]
        })]
      })
    }
    const Pg = "buildAFactory2Game:",
      jg = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      rX = {
        on: `${Pg}tutorialButtonOn`,
        hud: `${Pg}tutorialButtonHud`,
        off: `${Pg}tutorialButtonOff`
      },
      WX = {
        on: `${Pg}tutorialPickedOn`,
        hud: `${Pg}tutorialPickedHud`,
        off: `${Pg}tutorialPickedOff`
      };
    class oX {
      constructor(rr, Wr, or) {
        this.requests = rr, this.quests = Wr, this.toasts = or
      }
      next() {
        const rr = function(rr) {
            return fr[(fr.indexOf(rr) + 1) % fr.length]
          }(this.quests.get().tutorial),
          Wr = this.quests.setTutorial(rr);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: rr,
          baf2TutorialSeq: Wr
        }), this.toasts.show({
          baf2ToastText: [(0, Jr.wd)({
            translationKey: WX[rr]
          }, Jr.E.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function mX(rr, Wr) {
      let [or, mr] = Wr;
      return rr(`${tg}${or}`, vg(mr))
    }

    function xX(rr) {
      let [Wr, or] = rr;
      return Wr + JSON.stringify(or)
    }

    function VX(rr) {
      let {
        goal: Wr,
        t: or
      } = rr;
      return Wr ? (0, RV.jsx)("span", {
        className: "Baf2BookGoal",
        children: or(`${tg}${Wr}`)
      }) : null
    }

    function ZX(rr) {
      let {
        view: Wr,
        t: or
      } = rr;
      if (!Wr.name) return null;
      const mr = Ox(Wr.rows);
      return (0, RV.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, RV.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: or(`${tg}currentQuest`)
        }), (0, RV.jsx)("strong", {
          className: "Baf2BookTitle",
          children: mX(or, Wr.name)
        }), (0, RV.jsx)(VX, {
          goal: Wr.goal,
          t: or
        }), mr.length > 1 && (0, RV.jsx)(Yg, {
          rows: mr,
          t: or
        }), (0, RV.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Wr.rows.map((rr => (0, RV.jsx)(sg, {
            row: rr,
            view: Wr,
            t: or
          }, rr.id)))
        }), Wr.reward && (0, RV.jsxs)("span", {
          className: "Baf2BookReward",
          children: [or(`${tg}questReward`), (0, RV.jsx)(Jg, {
            item: Wr.reward
          }), Ig(or, Wr.itemNames[Wr.reward], Wr.reward)]
        })]
      })
    }

    function dX(rr) {
      let {
        quest: Wr,
        upcoming: or,
        t: mr
      } = rr;
      return (0, RV.jsxs)("li", {
        className: Xx()("Baf2BookQuest", {
          Done: Wr[3],
          Upcoming: or
        }),
        children: [(0, RV.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Wr[3] ? "\u2713" : "\u25cb"
        }), (0, RV.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, RV.jsx)("strong", {
            className: "Baf2BookTitle",
            children: mX(mr, Wr)
          }), (0, RV.jsx)(VX, {
            goal: Wr[2],
            t: mr
          })]
        })]
      })
    }

    function RX(rr) {
      let {
        done: Wr,
        total: or,
        t: mr
      } = rr;
      const xr = or > 0 ? Math.round(100 * Wr / or) : 0,
        Vr = mr(`${tg}questBookChapterProgress`, {
          done: String(Wr),
          total: String(or)
        });
      return (0, RV.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, RV.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Vr,
          "aria-valuemin": 0,
          "aria-valuemax": or,
          "aria-valuenow": Wr,
          children: (0, RV.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${xr}%`
            }
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Vr
        })]
      })
    }

    function gX(rr) {
      let {
        view: Wr,
        tier: or,
        quests: mr,
        t: xr
      } = rr;
      const Vr = or === Wr.tier,
        Zr = (null !== mr && void 0 !== mr ? mr : []).filter((rr => !rr[4])),
        dr = (null !== mr && void 0 !== mr ? mr : []).filter((rr => rr[4])),
        Rr = Zr.filter((rr => rr[3])).length,
        gr = Vr && Wr.name ? xX(Wr.name) : null,
        Xr = Zr.findIndex((rr => !rr[3] && xX(rr) === gr));
      return (0, RV.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, RV.jsx)("h3", {
            children: ug(xr, or)
          }), Zr.length > 0 && (0, RV.jsx)(RX, {
            done: Rr,
            total: Zr.length,
            t: xr
          }), Vr && Wr.core && (0, RV.jsx)(Tg, {
            core: Wr.core,
            t: xr
          })]
        }), (0, RV.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === mr && Vr && (0, RV.jsx)(ZX, {
            view: Wr,
            t: xr
          }), Zr.map(((rr, or) => or === Xr ? (0, RV.jsx)(ZX, {
            view: Wr,
            t: xr
          }, xX(rr)) : (0, RV.jsx)(dX, {
            quest: rr,
            upcoming: !rr[3],
            t: xr
          }, xX(rr))))]
        }), Vr && Wr.side && (0, RV.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, RV.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: xr(`${tg}questSide`)
          }), (0, RV.jsx)("strong", {
            className: "Baf2BookTitle",
            children: mX(xr, Wr.side.name)
          }), (0, RV.jsx)(VX, {
            goal: Wr.side.goal,
            t: xr
          }), (0, RV.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, RV.jsx)(sg, {
              row: Wr.side.row,
              view: Wr,
              t: xr
            })
          })]
        }), dr.length > 0 && (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: xr(`${tg}questBookSidesDone`)
          }), (0, RV.jsx)("ol", {
            className: "Baf2BookQuests",
            children: dr.map((rr => (0, RV.jsx)(dX, {
              quest: rr,
              upcoming: !1,
              t: xr
            }, xX(rr))))
          })]
        })]
      })
    }

    function XX(rr) {
      var Wr, or, Vr;
      let {
        store: Zr,
        tutorial: dr,
        close: Rr
      } = rr;
      const {
        t: gr
      } = (0, Bx.v)(), nr = (0, hg.i)(Qx, Zr.get()), Sr = null !== (Wr = nr.tier) && void 0 !== Wr ? Wr : 1, [Er, Br] = (0, mr.useState)(null), zr = (null === Er || void 0 === Er ? void 0 : Er.at) === Sr ? Er.tier : Sr, Dr = (0, mr.useRef)(null), pr = null !== nr.chapters;
      (0, mr.useEffect)((() => {
        var rr;
        Dr.current && (Dr.current.scrollTop = 0);
        const Wr = null === (rr = Dr.current) || void 0 === rr ? void 0 : rr.querySelector(".Baf2BookQuest.Current");
        if (Dr.current && Wr) {
          const rr = Wr.getBoundingClientRect().bottom - Dr.current.getBoundingClientRect().bottom;
          rr > 0 && (Dr.current.scrollTop += Math.min(rr, Wr.getBoundingClientRect().top - Dr.current.getBoundingClientRect().top))
        }
      }), [zr, pr]);
      const Kr = null === (or = nr.chapters) || void 0 === or ? void 0 : or.find((rr => {
        let [Wr] = rr;
        return Wr === zr
      }));
      return (0, RV.jsx)(xZ.c, {
        close: Rr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: eg,
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: gr(`${tg}questBookTitle`)
            }), (0, RV.jsx)(VZ.n, {
              className: "Baf2BookTutorialButton",
              disabled: !nr.tutorialKnown,
              ariaLabel: gr(rX[nr.tutorial]),
              title: gr(rX[nr.tutorial]),
              onClick: () => {
                dr.next()
              },
              children: (0, RV.jsx)(Nx.e, {
                name: jg[nr.tutorial]
              })
            }), (0, RV.jsx)(VZ.k, {
              onClick: Rr
            })]
          }), (0, RV.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": gr(`${tg}questBookChapters`),
            "data-pad-initial-area": !0,
            children: xr.slice(0, Xr()).map(((rr, Wr) => {
              const or = Wr + 1,
                {
                  kind: mr,
                  short: xr
                } = Ur(or),
                Vr = Nr(or, Sr),
                Zr = Vr ? gr(`${tg}coreAtomicHidden`) : ug(gr, or);
              return (0, RV.jsx)("li", {
                children: (0, RV.jsx)("button", {
                  type: "button",
                  className: Xx()({
                    Stage: "tier" !== mr,
                    Atomic: "atomic" === mr,
                    Current: or === Sr,
                    Selected: or === zr
                  }),
                  disabled: or > Sr,
                  "aria-pressed": or === zr,
                  "aria-label": Zr,
                  title: Vr ? void 0 : Zr,
                  onClick: () => {
                    Br({
                      tier: or,
                      at: Sr
                    })
                  },
                  children: Vr ? "?" : xr
                })
              }, rr.nameKey)
            }))
          }), (0, RV.jsxs)("div", {
            ref: Dr,
            className: "Baf2BookBody",
            children: [fx(nr) && zr === Sr && (0, RV.jsx)("p", {
              className: "Baf2BookEmpty",
              children: gr(`${tg}questBookAllDone`)
            }), (0, RV.jsx)(gX, {
              view: nr,
              tier: zr,
              quests: null !== (Vr = null === Kr || void 0 === Kr ? void 0 : Kr[1]) && void 0 !== Vr ? Vr : null,
              t: gr
            })]
          })]
        })
      })
    }
    const nX = "buildAFactory2Game:";

    function SX(rr) {
      let {
        tiers: Wr,
        from: or,
        tier: mr,
        shown: xr,
        OE: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), dr = Wr.map(((rr, Wr) => {
        const dr = or + Wr,
          {
            kind: Rr,
            short: gr
          } = Ur(dr),
          Xr = Nr(dr, mr);
        return (0, RV.jsx)("li", {
          children: (0, RV.jsx)("button", {
            type: "button",
            className: Xx()({
              Stage: "tier" !== Rr,
              Silhouette: Xr,
              Reached: dr <= mr,
              Current: dr === mr,
              Next: dr === mr + 1,
              Selected: dr === xr
            }),
            disabled: Xr,
            "aria-pressed": dr === xr,
            "aria-label": Xr ? Zr(`${nX}coreAtomicHidden`) : void 0,
            title: Xr ? void 0 : Zr(`${nX}${rr.nameKey}`),
            onClick: () => {
              Vr(dr)
            },
            children: Xr ? "?" : gr
          })
        }, rr.nameKey)
      }));
      return (0, RV.jsx)(RV.Fragment, {
        children: dr
      })
    }

    function EX(rr) {
      let {
        id: Wr,
        label: or,
        tiers: mr,
        from: xr,
        ...Vr
      } = rr;
      return (0, RV.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, RV.jsx)("span", {
          id: Wr,
          className: "Baf2CoreLadderLabel",
          children: or
        }), (0, RV.jsx)("ol", {
          "aria-labelledby": Wr,
          children: (0, RV.jsx)(SX, {
            ...Vr,
            tiers: mr,
            from: xr
          })
        })]
      })
    }

    function BX(rr) {
      const {
        t: Wr
      } = (0, Bx.v)(), or = xr.findIndex((rr => void 0 !== rr.stage)), mr = xr.findIndex((rr => void 0 !== rr.reactorTier)), Vr = or < 0 ? xr : xr.slice(0, or), Zr = or < 0 ? [] : xr.slice(or, mr < 0 ? void 0 : mr), Rr = mr < 0 || !dr() ? [] : xr.slice(mr);
      return (0, RV.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, RV.jsx)(EX, {
          ...rr,
          id: "baf2CoreTiersLabel",
          label: Wr(`${nX}coreTiersLabel`),
          tiers: Vr,
          from: 1
        }), Zr.length > 0 && (0, RV.jsx)(EX, {
          ...rr,
          id: "baf2CoreStagesLabel",
          label: Wr(`${nX}coreStagesLabel`),
          tiers: Zr,
          from: or + 1
        }), Rr.length > 0 && (0, RV.jsx)(EX, {
          ...rr,
          id: "baf2CoreAtomicLabel",
          label: Wr(`${nX}coreAtomicLabel`),
          tiers: Rr,
          from: mr + 1
        })]
      })
    }
    const NX = "buildAFactory2Game:";

    function UX(rr) {
      let {
        item: Wr,
        itemNames: or,
        children: mr
      } = rr;
      return (0, RV.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RV.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, RV.jsx)(zx.d, {
          text: or[Wr]
        }), mr]
      })
    }

    function zX(rr) {
      const Wr = new Map;
      for (const {
          block: mr
        }
        of rr.newDeposits) {
        var or;
        Wr.set(mr, (null !== (or = Wr.get(mr)) && void 0 !== or ? or : 0) + 1)
      }
      return [...Wr]
    }

    function DX(rr) {
      let {
        value: Wr,
        label: or,
        more: mr
      } = rr;
      return (0, RV.jsxs)("li", {
        children: [(0, RV.jsx)("strong", {
          children: Wr
        }), (0, RV.jsx)("span", {
          children: or
        }), mr > 0 && (0, RV.jsxs)("em", {
          children: ["+", mr]
        })]
      })
    }

    function pX(rr) {
      let {
        items: Wr,
        itemNames: or
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), [Vr, Zr] = (0, mr.useState)(null), dr = null !== Vr && Wr.includes(Vr) ? Vr : null;
      return (0, RV.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, RV.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: xr(`${NX}coreRewardUnlocks`)
        }), (0, RV.jsx)("ul", {
          children: Wr.map((rr => (0, RV.jsx)("li", {
            children: (0, RV.jsx)("button", {
              type: "button",
              className: Xx()("Baf2PanelIcon", {
                Picked: rr === dr
              }),
              title: (0, Jx.f)(xr, rr),
              "aria-label": (0, Jx.f)(xr, rr),
              "aria-pressed": rr === dr,
              onClick: () => {
                Zr(rr === dr ? null : rr)
              },
              children: (0, RV.jsx)(Ux.b, {
                itemName: rr,
                amount: 0
              })
            })
          }, rr)))
        }), (0, RV.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== dr && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)(zx.d, {
              text: or[dr]
            }), " \xb7 ", (0, RV.jsx)(zx.d, {
              text: or[Cr(dr)]
            })]
          }), null === dr && xr(`${NX}coreRecipeTap`)]
        })]
      })
    }

    function KX(rr) {
      var Wr, or;
      let {
        def: mr,
        tier: xr,
        itemNames: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), dr = xr > 1 ? zr(xr - 1) : void 0, Rr = Math.round(2 * mr.islandRadius), gr = dr ? Math.round(2 * dr.islandRadius) : Rr, Xr = xr >= 3 ? Em(xr) : null;
      return (0, RV.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, RV.jsxs)("ul", {
          className: Xx()("Baf2CoreStats", {
            Four: null !== Xr
          }),
          children: [(0, RV.jsx)(DX, {
            value: `${Rr}\xd7${Rr}`,
            label: Zr(`${NX}coreStatIsland`),
            more: Rr - gr
          }), (0, RV.jsx)(DX, {
            value: String(mr.machineAllowance),
            label: Zr(`${NX}coreStatMachines`),
            more: mr.machineAllowance - (null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.machineAllowance) && void 0 !== Wr ? Wr : mr.machineAllowance)
          }), (0, RV.jsx)(DX, {
            value: String(mr.beltAllowance),
            label: Zr(`${NX}coreStatBelts`),
            more: mr.beltAllowance - (null !== (or = null === dr || void 0 === dr ? void 0 : dr.beltAllowance) && void 0 !== or ? or : mr.beltAllowance)
          }), null !== Xr && (0, RV.jsx)(DX, {
            value: String(Xr),
            label: Zr(`${NX}coreStatStorage`),
            more: Xr - (dr ? Em(xr - 1) : Xr)
          })]
        }), mr.reward && (0, RV.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RV.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Zr(`${NX}coreRewardItem`)
          }), (0, RV.jsx)(UX, {
            item: mr.reward,
            itemNames: Vr
          })]
        }), mr.newDeposits.length > 0 && (0, RV.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RV.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Zr(mr.newDeposits.length > 1 ? `${NX}coreRewardDeposits` : `${NX}coreRewardDeposit`)
          }), zX(mr).map((rr => {
            let [Wr, or] = rr;
            return (0, RV.jsx)(UX, {
              item: Wr,
              itemNames: Vr,
              children: or > 1 && ` \xd7${or}`
            }, Wr)
          }))]
        }), mr.unlocks.length > 0 && (0, RV.jsx)(pX, {
          items: mr.unlocks,
          itemNames: Vr
        }), (0, RV.jsx)(LX, {
          tier: xr
        })]
      })
    }

    function LX(rr) {
      let {
        tier: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), mr = mx[Wr];
      if (!mr) return null;
      const xr = ox(Wr, 0, 0).barrierMax !== ox(Wr - 1, 0, 0).barrierMax;
      return (0, RV.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RV.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: xr ? ym.Chestplate : sm,
            amount: 0
          })
        }), or(`${NX}gearPerkLine`, {
          perk: or(`${NX}${mr}`)
        })]
      })
    }

    function lX(rr, Wr) {
      return null === rr ? Wr : rr.value
    }

    function QX(rr, Wr, or, mr) {
      return null === rr || or - rr.atMs >= mr ? null : Object.is(rr.value, Wr) ? rr.armed ? null : rr : rr.armed ? rr : {
        ...rr,
        armed: !0
      }
    }

    function FX(rr, Wr) {
      const or = Wr.filter((Wr => {
        var or;
        return !1 !== (null === (or = rr.get(Wr)) || void 0 === or ? void 0 : or.value)
      }));
      for (const [mr, xr] of rr) xr.value && !Wr.includes(mr) && or.push(mr);
      return or
    }

    function aX(rr, Wr) {
      const [or, xr] = (0, mr.useState)((() => new Map)), Vr = () => {
        xr((Wr => function(rr, Wr, or, mr) {
          var xr;
          let Vr = null;
          for (const [Zr, dr] of rr) {
            const xr = QX(dr, Wr(Zr), or, mr);
            xr !== dr && (Vr ??= new Map(rr), null === xr ? Vr.delete(Zr) : Vr.set(Zr, xr))
          }
          return null !== (xr = Vr) && void 0 !== xr ? xr : rr
        }(Wr, rr, Date.now(), lx.b)))
      };
      (0, mr.useEffect)((() => {
        Vr()
      }), [Wr]), (0, mr.useEffect)((() => {
        if (0 === or.size) return;
        const rr = Math.min(...[...or.values()].map((rr => rr.atMs))),
          Wr = setTimeout(Vr, Math.max(0, rr + lx.b - Date.now()) + 1);
        return () => {
          clearTimeout(Wr)
        }
      }), [or, Wr]);
      return [or, (Wr, or) => {
        xr((mr => {
          const xr = new Map(mr);
          return xr.set(Wr, function(rr, Wr, or) {
            return {
              value: rr,
              atMs: or,
              armed: !Object.is(rr, Wr)
            }
          }(or, rr(Wr), Date.now())), xr
        }))
      }]
    }
    const CX = "buildAFactory2Game:";

    function AX(rr) {
      let {
        message: Wr,
        itemNames: or
      } = rr;
      const xr = zZ(),
        {
          t: Vr
        } = (0, Bx.v)(),
        [Zr, dr] = (0, mr.useState)(!1),
        [Rr, gr] = function(rr) {
          const [Wr, or] = aX((Wr => rr.includes(Wr)), rr);
          return [FX(Wr, rr), or]
        }(Wr.baf2CoreBankPaused),
        Xr = new Set(Rr),
        nr = [...Wr.baf2CoreBanked];
      for (const mr of Xr) nr.some((rr => {
        let [Wr] = rr;
        return Wr === mr
      })) || nr.push([mr, 0]);
      return 0 === nr.length ? null : (0, RV.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, RV.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Zr,
          onClick: () => {
            dr(!Zr)
          },
          children: [(0, RV.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Vr(`${CX}coreBankedLater`)
          }), (0, RV.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: nr.map((rr => {
              let [Wr, or] = rr;
              const mr = Xr.has(Wr);
              return (0, RV.jsxs)("span", {
                className: Xx()({
                  Paused: mr
                }),
                title: mr ? Vr(`${CX}coreBankPausedTag`) : void 0,
                children: [(0, RV.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, RV.jsx)(Ux.b, {
                    itemName: Wr,
                    amount: 0
                  })
                }), or, mr && (0, RV.jsx)(Nx.e, {
                  name: "pause"
                })]
              }, Wr)
            }))
          }), (0, RV.jsx)(Nx.e, {
            name: Zr ? "angle-up" : "angle-down"
          })]
        }), Zr && (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)("ul", {
            children: nr.map((rr => {
              let [Wr, mr] = rr;
              const Zr = Xr.has(Wr);
              return (0, RV.jsxs)("li", {
                children: [(0, RV.jsxs)(UX, {
                  item: Wr,
                  itemNames: or,
                  children: [(0, RV.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: mr
                  }), Zr && (0, RV.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Vr(`${CX}coreBankPausedTag`)
                  })]
                }), (0, RV.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, RV.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === mr,
                    onClick: () => {
                      xr.send(pr, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Wr,
                        baf2CoreAmount: mr
                      })
                    },
                    children: Vr(`${CX}coreTake`)
                  }), (0, RV.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      xr.send(pr, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Wr
                      }), gr(Wr, !Zr)
                    },
                    children: Vr(Zr ? `${CX}coreBankResume` : `${CX}coreBankStop`)
                  })]
                })]
              }, Wr)
            }))
          }), (0, RV.jsx)("p", {
            className: "Baf2CoreHint",
            children: Vr(`${CX}coreBankNote`)
          })]
        })]
      })
    }
    const fX = "buildAFactory2Game:";

    function wX(rr) {
      const Wr = Math.max(0, Math.floor(rr));
      return `${Math.floor(Wr/60)}:${String(Wr%60).padStart(2,"0")}`
    }

    function OX(rr) {
      let {
        item: Wr
      } = rr;
      return (0, RV.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, RV.jsx)(Ux.b, {
          itemName: Wr,
          amount: 0
        })
      })
    }

    function kX() {
      return (0, RV.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, RV.jsx)(Nx.e, {
          name: "bolt"
        })
      })
    }

    function hX(rr) {
      let {
        charge: Wr,
        hint: or,
        itemNames: mr
      } = rr;
      const xr = zZ(),
        {
          t: Vr
        } = (0, Bx.v)(),
        [Zr, dr, Rr, gr, Xr, nr, Sr] = Wr,
        [Er, Br] = function(rr) {
          var Wr;
          const [or, mr] = aX((() => rr), rr);
          return [lX(null !== (Wr = or.get("")) && void 0 !== Wr ? Wr : null, rr), rr => {
            mr("", rr)
          }]
        }(Sr),
        Nr = Er === Sr ? nr : !Er,
        Ur = gr >= Xr,
        zr = Zr.find((rr => {
          let [, Wr, or] = rr;
          return or < .9 * Wr
        }));
      let Dr = `${fX}coreChargeWaiting`,
        Kr = {};
      return Ur ? Dr = `${fX}coreChargeDone` : Er ? Dr = `${fX}coreChargeStopped` : Nr && or ? (Dr = `${fX}${or[0]}`, Kr = {
        item: (0, Jx.f)(Vr, or[1])
      }) : Nr && zr ? (Dr = `${fX}coreChargeShort`, Kr = {
        item: (0, Jx.f)(Vr, zr[0])
      }) : Nr && dr > 0 && !Rr ? Dr = `${fX}coreChargePower` : Nr && (Dr = `${fX}coreChargeRunning`), (0, RV.jsxs)("div", {
        className: Xx()("Baf2CoreCharge", {
          Waiting: !Nr && !Ur,
          Done: Ur
        }),
        children: [(0, RV.jsxs)("h4", {
          children: [Vr(`${fX}coreChargeTitle`), (0, RV.jsx)("span", {
            children: Vr(`${fX}coreChargeProgress`, {
              done: wX(gr),
              need: wX(Xr)
            })
          })]
        }), (0, RV.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, RV.jsx)("div", {
            style: {
              width: 100 * Math.min(gr, Xr) / Xr + "%"
            }
          })
        }), (0, RV.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Zr.map((rr => {
            var Wr;
            let [or, xr, Zr] = rr;
            const dr = Zr >= .9 * xr;
            return (0, RV.jsxs)("li", {
              className: Xx()({
                Done: dr,
                Short: Nr && !dr
              }),
              children: [(0, RV.jsx)(OX, {
                item: or
              }), (0, RV.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, RV.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RV.jsx)(zx.d, {
                    text: null !== (Wr = mr[or]) && void 0 !== Wr ? Wr : or
                  }), (0, RV.jsx)("span", {
                    children: Vr(`${fX}coreChargeItem`, {
                      now: String(Zr),
                      need: String(xr)
                    })
                  })]
                }), (0, RV.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, RV.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Zr/xr)}%`
                    }
                  })
                })]
              })]
            }, or)
          })), dr > 0 && (0, RV.jsxs)("li", {
            className: Xx()("Baf2CoreChargePower", {
              Short: Nr && !Rr
            }),
            children: [(0, RV.jsx)(kX, {}), (0, RV.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RV.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RV.jsx)("span", {
                  children: Vr(`${fX}coreChargePowerRow`, {
                    power: xW(dr)
                  })
                })
              })
            })]
          })]
        }), (0, RV.jsx)("p", {
          className: "Baf2CoreHint",
          children: Vr(Dr, Kr)
        }), !Ur && (Nr || Er) && (0, RV.jsx)("button", {
          type: "button",
          className: Xx()("Baf2CoreChargeToggle", {
            Stopped: Er
          }),
          onClick: () => {
            xr.send(pr, {
              baf2CoreAction: "chargePause"
            }), Br(!Er)
          },
          children: Vr(Er ? `${fX}coreChargeRestart` : `${fX}coreChargeStop`)
        })]
      })
    }

    function cX(rr) {
      let {
        charge: Wr,
        reached: or,
        itemNames: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)();
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2CoreCharge", {
          Done: or
        }),
        children: [(0, RV.jsxs)("h4", {
          children: [xr(`${fX}coreChargeTitle`), (0, RV.jsx)("span", {
            children: xr(`${fX}coreChargeSpecTime`, {
              time: wX(Wr.seconds)
            })
          })]
        }), (0, RV.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Wr.items.map((rr => {
            var Wr;
            let {
              item: Vr,
              amount: Zr
            } = rr;
            return (0, RV.jsxs)("li", {
              className: Xx()({
                Done: or
              }),
              children: [(0, RV.jsx)(OX, {
                item: Vr
              }), (0, RV.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, RV.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RV.jsx)(zx.d, {
                    text: null !== (Wr = mr[Vr]) && void 0 !== Wr ? Wr : Vr
                  }), (0, RV.jsx)("span", {
                    children: xr(`${fX}coreChargeSpecItem`, {
                      need: String(Zr)
                    })
                  })]
                })
              })]
            }, Vr)
          })), Wr.powerPerS > 0 && (0, RV.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, RV.jsx)(kX, {}), (0, RV.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RV.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RV.jsx)("span", {
                  children: xr(`${fX}coreChargePowerRow`, {
                    power: xW(Wr.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const bX = "buildAFactory2Game:";

    function GX(rr) {
      let {
        def: Wr,
        reached: or,
        banked: mr,
        itemNames: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)();
      return (0, RV.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Wr.cost.map((rr => {
          let {
            item: Wr,
            amount: Zr
          } = rr;
          const dr = or ? 0 : mr(Wr);
          return (0, RV.jsx)("li", {
            children: (0, RV.jsx)(UX, {
              item: Wr,
              itemNames: xr,
              children: (0, RV.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: dr > 0 ? Vr(`${bX}coreBankedFor`, {
                  amount: String(dr),
                  total: String(Zr)
                }) : `\xd7${Zr}`
              })
            })
          }, Wr)
        }))
      })
    }

    function tX(rr, Wr) {
      if (Wr >= Xr()) return rr(`${bX}coreMaxTier`);
      const or = gr[Wr + 1];
      return or && !or.startsWith("upgradeCore") ? rr(`${bX}coreGateQuest`, {
        quest: rr(`${bX}quest_${or}`)
      }) : rr(`${bX}coreGateClosed`)
    }

    function eX() {
      const {
        t: rr
      } = (0, Bx.v)(), Wr = zZ(), or = (0, mr.useRef)(null), xr = (0, mr.useRef)(Date.now());
      return Qg(!0, or), (0, RV.jsx)("div", {
        ref: or,
        className: "Baf2CoreGrow",
        children: (0, RV.jsx)(VZ.n, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - xr.current >= 600 && Wr.send(pr, {
              baf2CoreAction: "submit"
            })
          },
          children: rr(`${bX}coreGrow`)
        })
      })
    }

    function IX(rr) {
      let {
        message: Wr,
        itemNames: or,
        next: mr
      } = rr;
      const xr = zZ(),
        {
          t: Vr
        } = (0, Bx.v)(),
        Zr = Wr.baf2CoreTier,
        dr = Wr.baf2CoreReady,
        Rr = Wr.baf2CoreNeeds.filter((rr => {
          let [, Wr, or, mr] = rr;
          return mr > 0 && Wr < or
        })),
        gr = Wr.baf2CoreNeeds.every((rr => {
          let [, Wr, or] = rr;
          return Wr >= or
        })),
        Xr = Wr.baf2CoreKeep;
      return (0, RV.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [dr && (0, RV.jsx)(eX, {}), (0, RV.jsx)("h3", {
            children: Vr(`${bX}coreBring`)
          }), (0, RV.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Wr.baf2CoreNeeds.map((rr => {
              let [Wr, mr, Zr, dr] = rr;
              return (0, RV.jsxs)("li", {
                className: Xx()({
                  Done: mr >= Zr
                }),
                children: [(0, RV.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, RV.jsx)(Ux.b, {
                    itemName: Wr,
                    amount: 0
                  })
                }), (0, RV.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, RV.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, RV.jsx)(zx.d, {
                      text: or[Wr]
                    }), (0, RV.jsxs)("span", {
                      children: [mr, "/", Zr]
                    })]
                  }), (0, RV.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, RV.jsx)("div", {
                      style: {
                        width: 100 * mr / Zr + "%"
                      }
                    }), dr > 0 && (0, RV.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * dr / Zr + "%"
                      }
                    })]
                  })]
                }), dr > 0 && mr < Zr && (0, RV.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    xr.send(pr, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Wr
                    })
                  },
                  children: Vr(`${bX}coreDeposit`, {
                    amount: String(dr)
                  })
                })]
              }, Wr)
            }))
          }), Wr.baf2CoreCharge && (0, RV.jsx)(hX, {
            charge: Wr.baf2CoreCharge,
            hint: Wr.baf2CoreChargeHint,
            itemNames: or
          }), !dr && Rr.length > 1 && (0, RV.jsx)(VZ.n, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              xr.send(pr, {
                baf2CoreAction: "submit"
              })
            },
            children: Vr(`${bX}coreHandOver`)
          }), !dr && void 0 !== Xr && (0, RV.jsx)("p", {
            className: "Baf2CoreHint",
            children: Vr(`${bX}coreKeepRest`, {
              item: (0, Jx.f)(Vr, Xr)
            })
          }), !dr && !gr && 0 === Rr.length && void 0 === Xr && (0, RV.jsx)("p", {
            className: "Baf2CoreHint",
            children: Vr(`${bX}coreNothingHeld`)
          }), (0, RV.jsx)(AX, {
            message: Wr,
            itemNames: or
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RV.jsx)("h3", {
            children: Vr(`${bX}coreRewards`)
          }), (0, RV.jsx)(KX, {
            def: mr,
            tier: Zr + 1,
            itemNames: or
          })]
        })]
      })
    }

    function vX(rr) {
      let {
        message: Wr,
        itemNames: or,
        shown: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), Vr = Wr.baf2CoreTier, Zr = zr(mr), dr = mr <= Vr, Rr = new Map(Wr.baf2CoreBanked), gr = !Dr(Vr, Kr(Wr)) && mr === Vr;
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2CoreBody", {
          Locked: !dr
        }),
        children: [(0, RV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RV.jsx)("h3", {
            children: xr(dr ? `${bX}coreItTook` : `${bX}coreItNeeds`)
          }), 0 === Zr.cost.length && (0, RV.jsx)("p", {
            className: "Baf2CoreHint",
            children: xr(`${bX}coreTierStart`)
          }), Zr.cost.length > 0 && (0, RV.jsx)(GX, {
            def: Zr,
            reached: dr,
            banked: rr => {
              var Wr;
              return function(rr, Wr, or, mr) {
                let xr = rr;
                for (let Zr = Wr + 2; Zr <= or; Zr++) {
                  var Vr;
                  const rr = zr(Zr).cost.find((rr => rr.item === mr)),
                    Wr = Math.min(xr, null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.amount) && void 0 !== Vr ? Vr : 0);
                  if (Zr === or) return Wr;
                  xr -= Wr
                }
                return 0
              }(null !== (Wr = Rr.get(rr)) && void 0 !== Wr ? Wr : 0, Vr, mr, rr)
            },
            itemNames: or
          }), Zr.charge && (0, RV.jsx)(cX, {
            charge: Zr.charge,
            reached: dr,
            itemNames: or
          }), gr && (0, RV.jsxs)(RV.Fragment, {
            children: [(0, RV.jsx)("p", {
              className: "Baf2CoreHint",
              children: tX(xr, Vr)
            }), (0, RV.jsx)(AX, {
              message: Wr,
              itemNames: or
            })]
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RV.jsx)("h3", {
            children: xr(dr ? `${bX}coreGave` : `${bX}coreLockedRewards`)
          }), (0, RV.jsx)(KX, {
            def: Zr,
            tier: mr,
            itemNames: or
          })]
        })]
      })
    }

    function MX(rr, Wr) {
      const {
        key: or,
        params: mr
      } = Er(Wr - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return rr(`${bX}${or}`, mr)
    }
    const JX = "buildAFactory2Game:",
      qX = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      HX = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function uX(rr) {
      let {
        view: Wr,
        close: or,
        askIslands: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), [Zr, dr] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => {
        if (!Zr) return;
        const rr = window.setTimeout((() => {
          dr(!1)
        }), lx.b);
        return () => {
          window.clearTimeout(rr)
        }
      }), [Zr]);
      const {
        message: Rr,
        itemNames: gr
      } = Wr, Xr = Rr.baf2CoreTier, nr = zr(Xr), Sr = Dr(Xr, Kr(Rr)), [Nr, Ur] = Rr.baf2CoreMachines, [pr, Lr] = Rr.baf2CoreBelts, lr = Rr.baf2CoreStorage, Qr = Rr.baf2CoreReady, [Fr, ar] = (0, mr.useState)(null), Cr = (null === Fr || void 0 === Fr ? void 0 : Fr.at) === Xr && Fr.ready === Qr ? Fr.tier : Sr ? Xr + 1 : Xr;
      let Ar = "coreTierLocked";
      Cr <= Xr ? Ar = "coreTierReached" : Cr === Xr + 1 && (Ar = "coreTierNext");
      const fr = Vr(`${JX}${zr(Cr).nameKey}`),
        wr = Cr === Xr + 1 ? Sr : null,
        Or = Er(Cr, {
          tier: Ar,
          stage: qX[Ar],
          atomic: HX[Ar]
        }),
        kr = Vr(`${JX}${Or.key}`, {
          ...Or.params,
          name: fr
        }),
        hr = Er(Xr, Br),
        cr = Vr(`${JX}${hr.key}`, {
          ...hr.params,
          name: Vr(`${JX}${nr.nameKey}`)
        });
      return (0, RV.jsx)(xZ.c, {
        close: or,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Vr(`${JX}coreTitle`)
              }), void 0 !== Rr.baf2CoreIslandName && (0, RV.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Rr.baf2CoreIslandName
              }), (0, RV.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, RV.jsx)("span", {
                  children: cr
                }), (0, RV.jsx)("span", {
                  className: Xx()({
                    Full: Nr >= Ur
                  }),
                  children: Vr(`${JX}coreMachineCount`, {
                    amount: String(Nr),
                    total: String(Ur)
                  })
                }), (0, RV.jsx)("span", {
                  className: Xx()({
                    Full: pr >= Lr
                  }),
                  children: Vr(`${JX}coreBeltCount`, {
                    amount: String(pr),
                    total: String(Lr)
                  })
                }), void 0 !== lr && (0, RV.jsx)("span", {
                  className: Xx()({
                    Full: lr[0] >= lr[1]
                  }),
                  children: Vr(`${JX}coreStorageCount`, {
                    amount: String(lr[0]),
                    total: String(lr[1])
                  })
                })]
              })]
            }), (0, RV.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Rr.baf2CoreIslands && (0, RV.jsx)(VZ.e, {
                className: "Baf2CoreIslandsButton",
                disabled: Zr,
                onClick: () => {
                  dr(!0), xr()
                },
                children: Vr(`${JX}islandsOpenButton`)
              }), (0, RV.jsx)(VZ.k, {
                onClick: or
              })]
            })]
          }), (0, RV.jsx)(BX, {
            tier: Xr,
            shown: Cr,
            OE: rr => {
              ar({
                tier: rr,
                at: Xr,
                ready: Qr
              })
            }
          }), (0, RV.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [kr, Cr > Xr + 1 && (0, RV.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: MX(Vr, Cr)
            })]
          }), 6 === Cr && Cr > Xr && (0, RV.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Vr(`${JX}coreStagesNote`)
          }), 11 === Cr && Cr > Xr && (0, RV.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Vr(`${JX}coreAtomicNote`)
          }), wr && (0, RV.jsx)(IX, {
            message: Rr,
            itemNames: gr,
            next: wr
          }), !wr && (0, RV.jsx)(vX, {
            message: Rr,
            itemNames: gr,
            shown: Cr
          })]
        })
      })
    }
    const TX = {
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
    const YX = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Tx,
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

    function sX(rr) {
      return rr.baf2DropCometOreOnly ? "dropCometOre" : rr.baf2DropCometIsotope ? "seed" === rr.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function yX(rr) {
      let {
        message: Wr,
        quests: or,
        close: xr,
        leave: Vr
      } = rr;
      const Zr = zZ(),
        {
          t: dr
        } = (0, Bx.v)(),
        Rr = (0, hg.i)(Qx, or.get()),
        gr = function(rr) {
          var Wr;
          if (!wr(rr.tutorial)) return null;
          const or = rr.rows.find((rr => rr.current)),
            mr = or ? TX[or.key] : void 0;
          return null !== (Wr = null !== mr && void 0 !== mr ? mr : rr.side ? TX[rr.side.row.key] : void 0) && void 0 !== Wr ? Wr : null
        }(Rr),
        Xr = null === Rr.tier || yx(Rr.tier),
        nr = Xr ? YX : YX.filter((rr => {
          let {
            item: Wr
          } = rr;
          return Wr !== Tx
        })),
        [Sr, Er] = (0, mr.useState)(null),
        Br = null !== Sr && void 0 !== Sr ? Sr : !Wr.baf2DropFoundSalvage && Xr,
        Nr = Wr.baf2DropRuinDistance,
        Ur = Wr.baf2DropComet,
        zr = Wr.baf2DropOldWorks,
        Dr = Wr.baf2DropGrove,
        pr = function(rr) {
          return 2 + Number(void 0 !== rr.baf2DropComet) + Number(!!rr.baf2DropOwedComet || void 0 !== rr.baf2DropOwedWaitMinutes) + Number(void 0 !== rr.baf2DropDigDistance) + Number(void 0 !== rr.baf2DropOldWorks) + Number(void 0 !== rr.baf2DropGrove)
        }(Wr),
        Kr = rr => {
          Zr.send("baf2Drop", {
            baf2DropTo: rr
          }), Vr()
        };
      let Lr = dr("buildAFactory2Game:dropRuinNone");
      if (null !== Nr) {
        let rr = Wr.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Wr.baf2DropRuinOldWorks && (rr = "dropRuinOldWorks");
        const or = void 0 === Wr.baf2DropRuinCluster ? dr("buildAFactory2Game:dropRuinOpen") : dr("buildAFactory2Game:dropRuinCluster", {
          count: String(Wr.baf2DropRuinCluster)
        });
        Lr = `${dr(`buildAFactory2Game:${rr}`,{QS:String(Nr)})} ${or}`
      }
      let lr = dr("buildAFactory2Game:dropBelowDescription");
      void 0 !== Wr.baf2DropBelowLook && (lr = dr("buildAFactory2Game:dropBelowLook", {
        look: dr(Wr.baf2DropBelowLook)
      }));
      const Qr = "buildAFactory2Game:wildsRegion_survivorGrove" === Wr.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Fr = ZV(dr, 60 * function(rr) {
          const [Wr, or] = (0, mr.useState)((() => Date.now())), [xr, Vr] = (0, mr.useState)(Wr);
          return (0, mr.useEffect)((() => {
            const rr = Date.now();
            or(rr), Vr(rr)
          }), [rr]), (0, mr.useEffect)((() => {
            const rr = window.setInterval((() => {
              Vr(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(rr)
            }
          }), []), Math.max(1, rr.baf2DropRenewMinutes - Math.floor((xr - Wr) / 6e4))
        }(Wr)),
        ar = function(rr, Wr, or) {
          return "ruin" === rr && !or || "owed" === rr && !Wr.baf2DropOwedComet ? null : rr
        }(gr, Wr, null !== Nr),
        Cr = function(rr) {
          for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
          return Xx()("Baf2DropTile", ...or, {
            Wanted: ar === rr
          })
        };
      return (0, RV.jsx)(xZ.c, {
        close: xr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RV.jsxs)("section", {
          className: Xx()("Baf2Panel Baf2DropMap", {
            Many: pr >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: dr("buildAFactory2Game:dropMapTitle")
              }), (0, RV.jsx)("p", {
                children: dr("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, RV.jsx)(VZ.k, {
              onClick: xr
            })]
          }), (0, RV.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Ur && (0, RV.jsxs)(VZ.H, {
              className: Cr("comet", "Baf2DropComet"),
              onClick: () => {
                Kr("comet")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropComet")
              }), (0, RV.jsx)("span", {
                children: dr(`buildAFactory2Game:${sX(Wr)}`, {
                  QS: String(Ur)
                })
              })]
            }), Wr.baf2DropOwedComet && (0, RV.jsxs)(VZ.H, {
              className: Cr("owed", "Baf2DropComet"),
              onClick: () => {
                Kr("owed")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropOwedComet")
              }), (0, RV.jsx)("span", {
                children: Wr.baf2DropOwedIsotope ? dr("buildAFactory2Game:dropOwedIsotopeDescription") : dr("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Wr.baf2DropOwedWaitMinutes && (0, RV.jsxs)(VZ.H, {
              className: Cr("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropOwedComet")
              }), (0, RV.jsx)("span", {
                children: dr("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Wr.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, RV.jsxs)(VZ.e, {
              className: Cr("below"),
              onClick: () => {
                Kr("below")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropBelow")
              }), (0, RV.jsx)("span", {
                children: lr
              })]
            }), void 0 !== Wr.baf2DropDigDistance && (0, RV.jsxs)(VZ.v, {
              className: Cr("dig"),
              onClick: () => {
                Kr("dig")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropDig")
              }), (0, RV.jsx)("span", {
                children: dr("buildAFactory2Game:dropDigDescription", {
                  QS: String(Wr.baf2DropDigDistance),
                  y: VV(Wr.baf2DropDigY)
                })
              })]
            }), void 0 !== Dr && (0, RV.jsxs)(VZ.v, {
              className: Cr("grove", "Baf2DropGrove"),
              onClick: () => {
                Kr("grove")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropGrove")
              }), (0, RV.jsx)("span", {
                children: dr(`buildAFactory2Game:${Qr}`, {
                  QS: String(Dr)
                })
              })]
            }), (0, RV.jsxs)(VZ.n, {
              className: Cr("ruin"),
              disabled: null === Nr,
              onClick: () => {
                Kr("ruin")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropRuin")
              }), (0, RV.jsx)("span", {
                children: Lr
              })]
            }), void 0 !== zr && (0, RV.jsxs)(VZ.T, {
              className: Cr("works"),
              onClick: () => {
                Kr("works")
              },
              children: [(0, RV.jsx)("strong", {
                children: dr("buildAFactory2Game:dropOldWorks")
              }), (0, RV.jsx)("span", {
                children: dr("buildAFactory2Game:dropOldWorksDescription", {
                  QS: String(zr)
                })
              })]
            })]
          }), (0, RV.jsx)("p", {
            className: "Baf2DropRenew",
            children: dr("buildAFactory2Game:dropRenew", {
              time: Fr
            })
          }), (0, RV.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Br,
            onToggle: rr => {
              rr.currentTarget.open !== Br && Er(rr.currentTarget.open)
            },
            children: [(0, RV.jsx)("summary", {
              children: dr("buildAFactory2Game:dropSalvageWhat")
            }), (0, RV.jsx)("p", {
              children: dr("buildAFactory2Game:dropSalvageIntro")
            }), (0, RV.jsx)("ul", {
              children: nr.map((rr => {
                let {
                  item: Wr,
                  nameKey: or,
                  useKey: mr,
                  params: xr
                } = rr;
                return (0, RV.jsxs)("li", {
                  children: [(0, RV.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, RV.jsx)(Ux.b, {
                      itemName: Wr,
                      amount: 0
                    })
                  }), (0, RV.jsxs)("span", {
                    children: [(0, RV.jsx)("strong", {
                      children: dr(or)
                    }), ": ", dr(mr, xr)]
                  })]
                }, Wr)
              }))
            })]
          })]
        })
      })
    }
    const iX = "buildAFactory2Game:";

    function PX(rr, Wr) {
      return rr.sendIslandEdit(oW, {
        baf2CoopAction: "leave",
        baf2IslandId: Wr.baf2IslandId
      })
    }

    function jX(rr) {
      let {
        card: Wr,
        canRename: or,
        done: xr,
        t: Vr
      } = rr;
      const Zr = zZ(),
        [dr, Rr] = (0, mr.useState)(Wr.baf2IslandName),
        gr = jR(dr),
        Xr = "" === gr || rg(gr),
        nr = () => {
          !Xr && or && (gr !== Wr.baf2IslandName ? xr(Zr.sendIslandEdit(WW, {
            baf2IslandsAction: "rename",
            baf2IslandId: Wr.baf2IslandId,
            baf2IslandName: gr
          })) : xr(null))
        },
        Sr = () => {
          xr(null)
        };
      return (0, RV.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Lg(Sr),
        children: [(0, RV.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Vr(`${iX}islandsRenameLabel`), (0, RV.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dr,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lg,
            onChange: rr => {
              Rr(rr.target.value)
            },
            ...Kg(nr, Sr)
          })]
        }), "" === gr && (0, RV.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Vr(`${iX}islandsRenameEmpty`)
        }), rg(gr) && (0, RV.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Vr(`${iX}islandsNameReserved`)
        }), (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RV.jsx)(VZ.v, {
            disabled: Xr || !or,
            onClick: nr,
            children: Vr(`${iX}islandsRenameSave`)
          }), (0, RV.jsx)(VZ.e, {
            onClick: Sr,
            children: Vr(`${iX}islandsCancel`)
          })]
        })]
      })
    }

    function rn(rr) {
      let {
        card: Wr,
        canDelete: or,
        done: xr,
        t: Vr
      } = rr;
      const Zr = zZ(),
        [dr, Rr] = (0, mr.useState)(""),
        gr = function(rr, Wr) {
          return jR(rr).toLowerCase() === jR(Wr).toLowerCase()
        }(dr, Wr.baf2IslandName),
        Xr = () => {
          gr && or && xr(Zr.sendIslandEdit(WW, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Wr.baf2IslandId
          }))
        },
        nr = () => {
          xr(null)
        },
        Sr = Xg("name"),
        [Er, Br = ""] = Vr(`${iX}islandsDeleteConfirm`, {
          name: Sr
        }).split(Sr);
      return (0, RV.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Lg(nr),
        children: [(0, RV.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, RV.jsxs)("span", {
            children: [Er, (0, RV.jsx)("strong", {
              children: Wr.baf2IslandName
            }), Br]
          }), (0, RV.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: dr,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lg,
            onChange: rr => {
              Rr(rr.target.value)
            },
            ...Kg(Xr, nr)
          })]
        }), Ug(Wr) && (0, RV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Vr(`${iX}islandsDeleteLeftBack`)
        }), (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RV.jsx)(VZ.T, {
            disabled: !gr || !or,
            onClick: Xr,
            children: Vr(`${iX}islandsDeleteForGood`)
          }), (0, RV.jsx)(VZ.e, {
            onClick: nr,
            children: Vr(`${iX}islandsCancel`)
          })]
        })]
      })
    }

    function Wn(rr) {
      let {
        members: Wr,
        t: or
      } = rr;
      const mr = Wr.length;
      return (0, RV.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, RV.jsxs)("span", {
          children: [1 === mr ? or(`${iX}islandsPlayersOne`) : or(`${iX}islandsPlayers`, {
            count: String(mr)
          }), " "]
        }), Wr.map(((rr, Wr) => (0, RV.jsxs)("span", {
          className: Xx()("Baf2IslandMember", {
            Here: rr.baf2MemberHere
          }),
          title: rr.baf2MemberHere ? or(`${iX}islandsPlayerHere`) : void 0,
          children: [rr.baf2MemberName, Wr < mr - 1 ? ", " : ""]
        }, rr.baf2MemberKey)))]
      })
    }

    function mn(rr) {
      let {
        card: Wr,
        answered: or,
        nowMs: xr,
        t: Vr
      } = rr;
      const Zr = zZ(),
        [dr, Rr] = (0, mr.useState)(new Map),
        gr = Ug(Wr);
      if (!gr) return null;
      return (0, RV.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, RV.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Vr(`${iX}islandsLeftTitle`)
        }), (0, RV.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: gr.left.map((rr => {
            const mr = rr.baf2LeftKey,
              Xr = Dg(dr.get(mr), or, xr),
              nr = function(rr) {
                return 1 === rr ? [`${sR}islandsLeftItemsOne`] : [`${sR}islandsLeftItems`, {
                  count: String(rr)
                }]
              }(rr.baf2LeftItems);
            return (0, RV.jsx)("li", {
              className: Xx()("Baf2IslandPerson", {
                Pending: Xr
              }),
              children: (0, RV.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RV.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: rr.baf2LeftName
                }), (0, RV.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Vr(nr[0], nr[1])
                }), gr.claim && (0, RV.jsx)(VZ.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Xr,
                  onClick: () => {
                    (rr => {
                      const or = Zr.sendIslandEdit(oW, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Wr.baf2IslandId,
                        baf2LeftKey: rr
                      });
                      Rr((Wr => new Map(Wr).set(rr, {
                        atMs: Date.now(),
                        answer: or
                      })))
                    })(mr)
                  },
                  children: Vr(`${iX}islandsClaim`)
                })]
              })
            }, mr)
          }))
        }), gr.goThere && (0, RV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Vr(`${iX}islandsClaimGoThere`)
        })]
      })
    }

    function xn(rr) {
      let {
        card: Wr,
        view: or,
        blocked: xr,
        maxIslands: Vr,
        answered: Zr,
        nowMs: dr,
        done: Rr,
        openSocial: gr,
        t: Xr
      } = rr;
      const nr = zZ(),
        [Sr, Er] = (0, mr.useState)(new Map),
        [Br, Nr] = (0, mr.useState)(new Map),
        [Ur, zr] = (0, mr.useState)(null),
        Dr = (0, mr.useRef)(null);
      Cg(Dr);
      const pr = Wr.baf2IslandId,
        Kr = Wr.baf2IslandCoop,
        Lr = null !== Kr && void 0 !== Kr && Kr.baf2CoopMembers.some((rr => rr.baf2MemberKey === Ur)) ? Ur : null,
        lr = function(rr, Wr) {
          const or = rr.baf2IslandCoop;
          return or && zg(or) || null !== Wr ? void 0 : rr.baf2IslandInvitable
        }(Wr, xr),
        Qr = function(rr, Wr) {
          const or = rr.baf2IslandCoop;
          return or && zg(or) ? {
            key: `${sR}islandsCoopFull`,
            params: {
              max: String(or.baf2CoopMax)
            }
          } : void 0 !== rr.baf2IslandInvitable && null === Wr || or && !or.baf2CoopManageHere ? null : "degraded" === Wr || "stuck" === Wr ? {
            key: `${sR}islandsInviteNotLoaded`
          } : null === Wr || function(rr) {
            return "notHome" === rr || "wilds" === rr || "visiting" === rr
          }(Wr) || xg(Wr) ? {
            key: `${sR}islandsInviteGoThere`
          } : {
            key: `${sR}islandsInviteBusy`
          }
        }(Wr, xr),
        Fr = () => {
          var rr;
          zr(null), null === (rr = Dr.current) || void 0 === rr || rr.focus()
        };
      return (0, RV.jsxs)("div", {
        ref: Dr,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Lg(null === Lr ? Rr : Fr),
        children: [Kr && (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Xr(`${iX}islandsPlayersTitle`, {
              count: String(Kr.baf2CoopMembers.length),
              max: String(Kr.baf2CoopMax)
            })
          }), (0, RV.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Kr.baf2CoopMembers.map(((rr, Wr) => {
              const mr = rr.baf2MemberKey,
                xr = Dg(Sr.get(mr), Zr, dr);
              return (0, RV.jsxs)("li", {
                className: Xx()("Baf2IslandPerson", {
                  Pending: xr
                }),
                children: [(0, RV.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, RV.jsx)("span", {
                    className: Xx()("Baf2IslandPersonName", {
                      Here: rr.baf2MemberHere
                    }),
                    children: rr.baf2MemberName
                  }), rr.baf2MemberHere && (0, RV.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Xr(`${iX}islandsPlayerHere`)
                  }), 0 === Wr && (0, RV.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Xr(`${iX}islandsPlayerOwner`)
                  }), or.remove && Wr > 0 && !xr && Lr !== mr && (0, RV.jsx)(VZ.X, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var rr;
                      zr(mr), null === (rr = Dr.current) || void 0 === rr || rr.focus()
                    },
                    children: Xr(`${iX}islandsRemove`)
                  })]
                }), Lr === mr && (0, RV.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, RV.jsx)("p", {
                    children: ng(Xr, `${iX}islandsRemoveConfirm`, {
                      player: rr.baf2MemberName
                    })
                  }), (0, RV.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, RV.jsx)(VZ.T, {
                      onClick: () => {
                        (rr => {
                          const Wr = nr.sendIslandEdit(oW, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: pr,
                            baf2MemberKey: rr.baf2MemberKey
                          });
                          Er((or => new Map(or).set(rr.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Wr
                          }))), Fr()
                        })(rr)
                      },
                      children: Xr(`${iX}islandsRemoveYes`)
                    }), (0, RV.jsx)(VZ.e, {
                      onClick: Fr,
                      children: Xr(`${iX}islandsCancel`)
                    })]
                  })]
                })]
              }, mr)
            }))
          })]
        }), (void 0 !== lr || null !== Qr) && (0, RV.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Xr(`${iX}islandsInviteTitle`)
        }), !Kr && (void 0 !== lr || null !== Qr) && (0, RV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Xr(`${iX}islandsInviteShareNote`)
        }), 0 === (null === lr || void 0 === lr ? void 0 : lr.length) && (0, RV.jsx)(Vn, {
          openSocial: gr,
          t: Xr
        }), void 0 !== lr && lr.length > 0 && (0, RV.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: lr.map((rr => {
            const Wr = !0 === rr.baf2InvitableSent || Dg(Br.get(rr.baf2InvitableId), Zr, dr);
            return (0, RV.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, RV.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RV.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: rr.baf2InvitableName
                }), rr.baf2InvitableFull && !Wr && (0, RV.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Xr(`${iX}islandsInviteTheirFull`, {
                    max: String(Vr)
                  })
                }), (Wr || !rr.baf2InvitableFull) && (0, RV.jsx)(VZ.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Wr,
                  onClick: () => {
                    (rr => {
                      const Wr = nr.sendIslandEdit(oW, {
                        baf2CoopAction: "invite",
                        baf2IslandId: pr,
                        baf2InvitableId: rr
                      });
                      Nr((or => new Map(or).set(rr, {
                        atMs: Date.now(),
                        answer: Wr
                      })))
                    })(rr.baf2InvitableId)
                  },
                  children: Xr(Wr ? `${iX}islandsInvited` : `${iX}islandsInvite`)
                })]
              })
            }, rr.baf2InvitableId)
          }))
        }), Qr && (0, RV.jsx)(wg, {
          note: Qr,
          t: Xr
        }), (0, RV.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RV.jsx)(VZ.e, {
            onClick: Rr,
            children: Xr(`${iX}islandsDone`)
          })
        })]
      })
    }

    function Vn(rr) {
      let {
        openSocial: Wr,
        t: or
      } = rr;
      return (0, RV.jsxs)(RV.Fragment, {
        children: [(0, RV.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: or(Wr ? `${iX}islandsInviteNobody` : `${iX}islandsInviteNobodyGuest`)
        }), Wr && (0, RV.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RV.jsx)(VZ.e, {
            onClick: Wr,
            children: or("socialBar:social")
          })
        })]
      })
    }

    function Zn(rr) {
      let {
        className: Wr,
        text: or,
        ConfirmButton: xr,
        confirmLabel: Vr,
        canConfirm: Zr,
        send: dr,
        done: Rr,
        t: gr
      } = rr;
      const Xr = (0, mr.useRef)(null);
      Cg(Xr);
      const nr = () => {
        Rr(null)
      };
      return (0, RV.jsxs)("div", {
        ref: Xr,
        tabIndex: -1,
        className: Xx()("Baf2IslandForm", Wr),
        ...Lg(nr),
        children: [(0, RV.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: or
        }), (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RV.jsx)(xr, {
            disabled: !Zr,
            onClick: () => {
              Zr && Rr(dr())
            },
            children: Vr
          }), (0, RV.jsx)(VZ.e, {
            onClick: nr,
            children: gr(`${iX}islandsCancel`)
          })]
        })]
      })
    }

    function dn(rr) {
      return "hidden" !== rr
    }

    function Rn(rr) {
      var Wr, or;
      let {
        card: xr,
        keepOwn: Vr,
        blocked: Zr,
        maxIslands: dr,
        serverNowMs: Rr,
        nowMs: gr,
        actions: Xr,
        full: nr,
        waits: Sr,
        answered: Er,
        mode: Br,
        setMode: Nr,
        pending: Ur,
        onSent: zr,
        switchTo: Dr,
        leave: pr,
        coopOn: Kr,
        openSocial: Lr,
        t: lr
      } = rr;
      const Qr = zZ(),
        Fr = xr.baf2IslandActive,
        ar = Fr ? null : function(rr, Wr) {
          if (rr <= 0) return null;
          const or = Wr - rr;
          if (or < WV) return [`${sR}islandsPlayedJustNow`];
          if (or < yR) return [`${sR}islandsPlayedMinutes`, {
            minutes: String(Math.floor(or / WV))
          }];
          if (or < iR) return [`${sR}islandsPlayedHours`, {
            hours: String(Math.floor(or / yR))
          }];
          const mr = Math.floor(or / iR);
          return 1 === mr ? [`${sR}islandsPlayedDay`] : [`${sR}islandsPlayedDays`, {
            days: String(mr)
          }]
        }(xr.baf2IslandLastPlayedMs, Rr),
        Cr = void 0 === (Ar = xr.baf2IslandItems) ? null : 0 === Ar ? [`${sR}islandsItemsNone`] : 1 === Ar ? [`${sR}islandsItemsOne`] : [`${sR}islandsItems`, {
          count: String(Ar)
        }];
      var Ar;
      const fr = function(rr) {
          return rr ? 1 === rr ? [`${sR}islandsWaitingOne`] : [`${sR}islandsWaiting`, {
            count: String(rr)
          }] : null
        }(xr.baf2IslandWaiting),
        wr = xr.baf2IslandUnreadable,
        Or = xr.baf2IslandCoop,
        kr = Ng(xr, Xr, Vr, nr, Kr, Zr),
        hr = (0, mr.useRef)(null);
      Qg(null !== Br, hr);
      const cr = () => {
          var rr;
          Nr(null), null === (rr = hr.current) || void 0 === rr || rr.focus()
        },
        br = (rr, Wr) => {
          cr(), null !== rr && zr(rr, Wr)
        },
        Gr = (rr, Wr) => lr(`${iX}${rr}`, {
          time: ZV(lr, Wr)
        });
      return (0, RV.jsxs)("li", {
        ref: hr,
        tabIndex: -1,
        className: Xx()("Baf2IslandCard", {
          Active: Fr,
          Pending: Ur,
          Shared: void 0 !== Or
        }),
        children: [(0, RV.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, RV.jsx)("strong", {
            className: "Baf2IslandName",
            children: xr.baf2IslandName
          }), Fr && (0, RV.jsx)("span", {
            className: "Baf2IslandBadge",
            children: lr(`${iX}islandsOnThis`)
          }), Or && (0, RV.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: lr(`${iX}islandsShared`)
          })]
        }), "member" === (null === Or || void 0 === Or ? void 0 : Or.baf2CoopRole) && (0, RV.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ng(lr, `${iX}islandsSharedBy`, {
            owner: Or.baf2CoopOwner
          })
        }), void 0 !== wr && (0, RV.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: lr("newer" === wr ? `${iX}islandsUnreadable` : `${iX}islandsDamaged`)
        }), "corrupt" === wr && nr && (0, RV.jsx)("p", {
          className: "Baf2IslandStats",
          children: lr(`${iX}islandsDamagedFull`)
        }), void 0 === wr && (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)(fg, {
            tier: xr.baf2IslandTier,
            t: lr
          }), (0, RV.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, RV.jsx)("span", {
              children: 1 === xr.baf2IslandQuestsDone ? lr(`${iX}islandsQuestsDoneOne`) : lr(`${iX}islandsQuestsDone`, {
                count: String(xr.baf2IslandQuestsDone)
              })
            }), (0, RV.jsx)("span", {
              children: 1 === xr.baf2IslandMachines ? lr(`${iX}islandsMachinesOne`) : lr(`${iX}islandsMachines`, {
                count: String(xr.baf2IslandMachines)
              })
            }), Cr && (0, RV.jsx)("span", {
              children: lr(Cr[0], Cr[1])
            }), fr && (0, RV.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: lr(fr[0], fr[1])
            }), ar && (0, RV.jsx)("span", {
              children: lr(ar[0], ar[1])
            })]
          })]
        }), Or && void 0 === Or.baf2CoopState && "people" !== Br && (0, RV.jsx)(Wn, {
          members: Or.baf2CoopMembers,
          t: lr
        }), null === Br && (0, RV.jsx)(mn, {
          card: xr,
          answered: Er,
          nowMs: gr,
          t: lr
        }), kr.note && (0, RV.jsx)(wg, {
          note: kr.note,
          className: Xx()({
            Unreachable: void 0 !== (null === Or || void 0 === Or ? void 0 : Or.baf2CoopState)
          }),
          t: lr
        }), "rename" === Br && (0, RV.jsx)(jX, {
          card: xr,
          canRename: "enabled" === kr.rename,
          done: br,
          t: lr
        }), "delete" === Br && (0, RV.jsx)(rn, {
          card: xr,
          canDelete: "enabled" === kr.delete,
          done: rr => {
            br(rr, Or ? "delete" : void 0)
          },
          t: lr
        }), "people" === Br && (0, RV.jsx)(xn, {
          card: xr,
          view: kr,
          blocked: Zr,
          maxIslands: dr,
          answered: Er,
          nowMs: gr,
          done: cr,
          openSocial: Lr,
          t: lr
        }), "leave" === Br && (0, RV.jsx)(Zn, {
          className: "Leave",
          text: ng(lr, `${iX}islandsLeaveConfirm`, {
            island: xr.baf2IslandName,
            owner: null !== (Wr = null === (or = xr.baf2IslandCoop) || void 0 === or ? void 0 : or.baf2CoopOwner) && void 0 !== Wr ? Wr : ""
          }),
          ConfirmButton: VZ.T,
          confirmLabel: lr(`${iX}islandsLeaveYes`),
          canConfirm: "enabled" === kr.leave,
          send: () => PX(Qr, xr),
          done: rr => {
            br(rr, "leave"), null !== rr && Fr && pr()
          },
          t: lr
        }), "unshare" === Br && (0, RV.jsx)(Zn, {
          className: "Unshare",
          text: ng(lr, `${iX}islandsStopSharingConfirm`, {
            island: xr.baf2IslandName
          }),
          ConfirmButton: VZ.v,
          confirmLabel: lr(`${iX}islandsStopSharing`),
          canConfirm: "enabled" === kr.unshare,
          send: () => Qr.sendIslandEdit(oW, {
            baf2CoopAction: "unshare",
            baf2IslandId: xr.baf2IslandId
          }),
          done: rr => {
            br(rr), null !== rr && pr()
          },
          t: lr
        }), null === Br && !Ur && (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": xr.baf2IslandName,
          children: [dn(kr.switch) && (0, RV.jsx)(VZ.v, {
            disabled: "enabled" !== kr.switch,
            onClick: Dr,
            children: "tryAgain" === kr.switchLabel ? lr(`${iX}islandsTryAgain`) : Sr.switch > 0 ? Gr("islandsSwitchIn", Sr.switch) : lr(`${iX}islandsSwitch`)
          }), dn(kr.rename) && (0, RV.jsx)(VZ.e, {
            disabled: "enabled" !== kr.rename,
            onClick: () => {
              Nr("rename")
            },
            children: lr(`${iX}islandsRename`)
          }), dn(kr.people) && (0, RV.jsx)(VZ.e, {
            disabled: "enabled" !== kr.people,
            onClick: () => {
              Nr("people")
            },
            children: lr("players" === kr.peopleLabel ? `${iX}islandsPlayersButton` : `${iX}islandsInviteButton`)
          }), dn(kr.unshare) && (0, RV.jsx)(VZ.e, {
            disabled: "enabled" !== kr.unshare,
            onClick: () => {
              Nr("unshare")
            },
            children: lr(`${iX}islandsStopSharing`)
          }), dn(kr.dismiss) && (0, RV.jsx)(VZ.e, {
            disabled: "enabled" !== kr.dismiss,
            onClick: () => {
              zr(PX(Qr, xr), "dismiss"), Fr && pr()
            },
            children: lr(`${iX}islandsDismiss`)
          }), dn(kr.leave) && (0, RV.jsx)(VZ.X, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== kr.leave,
            onClick: () => {
              Nr("leave")
            },
            children: Fr && Sr.switch > 0 ? Gr("islandsLeaveIn", Sr.switch) : lr(`${iX}islandsLeave`)
          }), dn(kr.delete) && (0, RV.jsx)(VZ.X, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== kr.delete,
            onClick: () => {
              Nr("delete")
            },
            children: Sr.change > 0 && kr.deleteWaits ? Gr("islandsDeleteIn", Sr.change) : lr(`${iX}islandsDelete`)
          })]
        })]
      })
    }
    const gn = "buildAFactory2Game:";

    function Xn(rr) {
      let {
        invite: Wr,
        actions: or,
        full: xr,
        maxIslands: Vr,
        waitSeconds: Zr,
        focus: dr,
        focused: Rr,
        join: gr,
        decline: Xr,
        t: nr
      } = rr;
      const [Sr, Er] = (0, mr.useState)(!1), Br = (0, mr.useRef)(null);
      Qg(Sr, Br), (0, mr.useEffect)((() => {
        var rr;
        dr && (Er(!0), null === (rr = Br.current) || void 0 === rr || rr.focus(), Rr())
      }), [dr, Rr]);
      const Nr = function(rr, Wr, or, mr, xr) {
          return or ? {
            join: !1,
            note: {
              key: `${sR}islandsJoinTooMany`,
              params: {
                max: String(mr)
              }
            }
          } : rr.baf2InvitePlayers >= xr ? {
            join: !1,
            note: {
              key: `${sR}islandsJoinFull`
            }
          } : {
            join: Wr.switch,
            note: null
          }
        }(Wr, or, xr, Vr, 10),
        Ur = Wr.baf2InviteIsland,
        zr = Wr.baf2InvitePlayers,
        Dr = () => {
          var rr;
          Er(!1), null === (rr = Br.current) || void 0 === rr || rr.focus()
        },
        pr = Zr > 0 && null === Nr.note ? nr(`${gn}islandsJoinIn`, {
          time: ZV(nr, Zr)
        }) : nr(`${gn}islandsJoin`);
      return (0, RV.jsxs)("li", {
        ref: Br,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Sr ? Lg(Dr) : {},
        children: [(0, RV.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, RV.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ur
          })
        }), (0, RV.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ng(nr, `${gn}islandsInvitedBy`, {
            owner: Wr.baf2InviteOwner
          })
        }), (0, RV.jsx)(fg, {
          tier: Wr.baf2InviteTier,
          t: nr
        }), (0, RV.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, RV.jsx)("span", {
            children: 1 === zr ? nr(`${gn}islandsPlayersCountOne`) : nr(`${gn}islandsPlayersCount`, {
              count: String(zr)
            })
          })
        }), Nr.note && (0, RV.jsx)(wg, {
          note: Nr.note,
          t: nr
        }), Sr && (0, RV.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ng(nr, `${gn}islandsJoinConfirm`, {
            island: Ur
          })
        }), !Sr && (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ur,
          children: [(0, RV.jsx)(VZ.v, {
            disabled: !Nr.join,
            onClick: () => {
              var rr;
              Er(!0), null === (rr = Br.current) || void 0 === rr || rr.focus()
            },
            children: pr
          }), (0, RV.jsx)(VZ.e, {
            onClick: Xr,
            children: nr(`${gn}islandsDecline`)
          })]
        }), Sr && (0, RV.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RV.jsx)(VZ.v, {
            disabled: !Nr.join,
            onClick: gr,
            children: nr(`${gn}islandsJoinYes`)
          }), (0, RV.jsx)(VZ.e, {
            onClick: Dr,
            children: nr(`${gn}islandsCancel`)
          })]
        })]
      })
    }

    function nn(rr) {
      let {
        invites: Wr,
        actions: or,
        full: mr,
        maxIslands: xr,
        waitSeconds: Vr,
        focus: Zr,
        focused: dr,
        leave: Rr,
        declined: gr,
        t: Xr
      } = rr;
      const nr = zZ();
      return (0, RV.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, RV.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Xr(`${gn}islandsInvitesTitle`)
        }), (0, RV.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Wr.map((rr => {
            const Wr = rr.baf2InviteId;
            return (0, RV.jsx)(Xn, {
              invite: rr,
              actions: or,
              full: mr,
              maxIslands: xr,
              waitSeconds: Vr,
              focus: Zr === Wr,
              focused: dr,
              join: () => {
                nr.send(oW, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Wr
                }), Rr()
              },
              decline: () => {
                nr.send(oW, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Wr
                }), gr(Wr)
              },
              t: Xr
            }, Wr)
          }))
        })]
      })
    }
    const Sn = "buildAFactory2Game:";

    function En(rr) {
      let {
        cards: Wr,
        activeName: or,
        canStart: xr,
        waitSeconds: Vr,
        leave: Zr,
        t: dr
      } = rr;
      const Rr = zZ(),
        [gr, Xr] = (0, mr.useState)(!1),
        [nr, Sr] = (0, mr.useState)(""),
        Er = (0, mr.useRef)(null);
      Qg(gr, Er), (0, mr.useEffect)((() => {
        var rr;
        gr && (null === (rr = Er.current) || void 0 === rr || rr.focus())
      }), [gr]);
      const Br = Wg(Wr),
        Nr = jR(nr),
        Ur = rg(Nr),
        zr = () => {
          xr && !Ur && (Rr.send(WW, {
            baf2IslandsAction: "new",
            baf2IslandName: Nr === Br ? "" : Nr
          }), Zr())
        },
        Dr = () => {
          var rr;
          Xr(!1), null === (rr = Er.current) || void 0 === rr || rr.focus()
        };
      return (0, RV.jsxs)("li", {
        ref: Er,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...gr ? Lg(Dr) : {},
        children: [(0, RV.jsx)("strong", {
          className: "Baf2IslandName",
          children: dr(`${Sn}islandsNewTitle`)
        }), !gr && (0, RV.jsx)("p", {
          className: "Baf2IslandStats",
          children: dr(`${Sn}islandsNewNote`)
        }), gr && (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: ng(dr, `${Sn}islandsNewConfirm`, {
              name: or
            })
          }), (0, RV.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [dr(`${Sn}islandsNewNameLabel`), (0, RV.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: nr,
              placeholder: Br,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: lg,
              onChange: rr => {
                Sr(rr.target.value)
              },
              ...Kg(zr, Dr)
            })]
          }), Ur && (0, RV.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: dr(`${Sn}islandsNameReserved`)
          })]
        }), (0, RV.jsxs)("div", {
          className: Xx()("Baf2IslandButtons", {
            Stacked: gr
          }),
          children: [(0, RV.jsx)(VZ.v, {
            disabled: !xr || gr && Ur,
            onClick: () => {
              if (!gr) return Sr(Br), void Xr(!0);
              zr()
            },
            children: Vr > 0 ? dr(`${Sn}islandsNewIn`, {
              time: ZV(dr, Vr)
            }) : dr(gr ? `${Sn}islandsNewConfirmButton` : `${Sn}islandsNew`)
          }), gr && (0, RV.jsx)(VZ.e, {
            onClick: Dr,
            children: dr(`${Sn}islandsCancel`)
          })]
        })]
      })
    }

    function Bn(rr) {
      var Wr, or;
      let {
        message: xr,
        arrivedAtMs: Vr,
        close: Zr,
        leave: dr,
        openSocial: Rr
      } = rr;
      const gr = zZ(),
        {
          t: Xr
        } = (0, Bx.v)(),
        nr = Ag(1e3),
        [Sr, Er] = (0, mr.useState)(null),
        [Br, Nr] = (0, mr.useState)(new Map),
        [Ur, zr] = (0, mr.useState)(new Set),
        Dr = xr.baf2IslandCards,
        pr = function(rr, Wr, or, mr) {
          return (null !== rr && void 0 !== rr ? rr : []).filter((rr => Wr + rr.baf2InviteLeftMs > or && !mr.has(rr.baf2InviteId)))
        }(xr.baf2IslandsInvites, Vr, nr, Ur),
        Kr = pr.map((rr => rr.baf2InviteId)).join(" "),
        Lr = (0, mr.useRef)(null),
        lr = Fg(Lr);
      ag(), (0, mr.useEffect)((() => {
        var rr, Wr;
        null !== (rr = Lr.current) && void 0 !== rr && rr.contains(document.activeElement) || (null === (Wr = Lr.current) || void 0 === Wr || Wr.focus())
      }), [xr, Kr]), (0, mr.useEffect)((() => {
        Nr((rr => function(rr, Wr, or, mr) {
          const xr = new Map;
          for (const Vr of Wr) {
            const Wr = rr.get(Vr.baf2IslandId);
            Wr && (void 0 !== Wr.untilGone || mr < Wr.answer) && Rg(Wr, Vr, or) && xr.set(Vr.baf2IslandId, Wr)
          }
          return xr.size === rr.size ? rr : xr
        }(rr, xr.baf2IslandCards, Date.now(), xr.baf2IslandsAnswered)))
      }), [xr]);
      const Qr = PR(Vr, xr.baf2IslandsWaitMs, nr),
        Fr = xr.baf2IslandsBlocked,
        ar = Vg(Fr, Qr),
        Cr = function(rr, Wr) {
          const or = Vg(rr, 0);
          return {
            switch: or.switch ? Wr : 0,
            change: or.change ? Wr : 0
          }
        }(Fr, Qr),
        Ar = Dr.length >= xr.baf2IslandsMax,
        fr = Dr.length > 0,
        wr = function(rr, Wr, or) {
          return rr + Math.max(0, or - Wr)
        }(xr.baf2IslandsNowMs, Vr, nr),
        Or = null !== (Wr = null === (or = Dr.find((rr => rr.baf2IslandActive))) || void 0 === or ? void 0 : or.baf2IslandName) && void 0 !== Wr ? Wr : "",
        kr = function(rr) {
          const Wr = rr.filter(Bg).length;
          return Wr <= 1 && Wr < rr.length
        }(Dr),
        hr = !0 === xr.baf2IslandsCoop,
        cr = function(rr, Wr) {
          const or = rr.find((rr => rr.baf2IslandActive)),
            mr = null === or || void 0 === or ? void 0 : or.baf2IslandCoop;
          return or && "member" === (null === mr || void 0 === mr ? void 0 : mr.baf2CoopRole) ? {
            key: `${sR}islandsKeepOwnMember`,
            names: {
              owner: mr.baf2CoopOwner,
              island: or.baf2IslandName
            }
          } : {
            key: Wr ? `${sR}islandsKeepOwn` : `${sR}islandsKeepOwnSolo`
          }
        }(Dr, hr),
        [br, Gr] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        void 0 !== xr.baf2IslandsFocusInvite && Gr(xr.baf2IslandsFocusInvite)
      }), [xr]);
      const tr = (0, mr.useCallback)((() => {
          Gr(null)
        }), []),
        er = Sr ? Dr.find((rr => rr.baf2IslandId === Sr.id)) : void 0,
        Ir = Sr && er && "hidden" !== Ng(er, ar, kr, Ar, hr, Fr)[Sr.mode] ? Sr : null;
      return (0, RV.jsx)(xZ.c, {
        close: Zr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RV.jsxs)("section", {
          ref: Lr,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: lr ? {
            marginTop: `${lr.marginTop}px`,
            maxHeight: `${lr.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Xr(`${Sn}islandsTitle`)
              }), fr && (0, RV.jsx)("p", {
                children: Xr(`${Sn}islandsSubtitle`, {
                  count: String(Dr.length),
                  max: String(xr.baf2IslandsMax)
                })
              })]
            }), (0, RV.jsx)(VZ.k, {
              ariaLabel: Xr(`${Sn}islandsClose`),
              onClick: Zr
            })]
          }), (0, RV.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Fr && (0, RV.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: ng(Xr, og(Fr, mg(Dr)), {
                island: Or
              })
            }), fr && pr.length > 0 && (0, RV.jsx)(nn, {
              invites: pr,
              actions: ar,
              full: Ar,
              maxIslands: xr.baf2IslandsMax,
              waitSeconds: Cr.switch,
              focus: br,
              focused: tr,
              leave: dr,
              declined: rr => {
                zr((Wr => new Set(Wr).add(rr)))
              },
              t: Xr
            }), fr && (0, RV.jsxs)(RV.Fragment, {
              children: [Ar && (0, RV.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Xr(`${Sn}islandsFull`, {
                  max: String(xr.baf2IslandsMax)
                })
              }), (0, RV.jsx)("p", {
                className: "Baf2IslandsNote",
                children: ng(Xr, cr.key, cr.names)
              }), (0, RV.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Dr.map((rr => {
                  const Wr = rr.baf2IslandId;
                  return (0, RV.jsx)(Rn, {
                    card: rr,
                    keepOwn: kr,
                    coopOn: hr,
                    openSocial: Rr,
                    blocked: Fr,
                    maxIslands: xr.baf2IslandsMax,
                    serverNowMs: wr,
                    nowMs: nr,
                    actions: ar,
                    full: Ar,
                    waits: Cr,
                    answered: xr.baf2IslandsAnswered,
                    mode: (null === Ir || void 0 === Ir ? void 0 : Ir.id) === Wr ? Ir.mode : null,
                    setMode: rr => {
                      Er(null === rr ? null : {
                        id: Wr,
                        mode: rr
                      })
                    },
                    pending: Rg(Br.get(Wr), rr, nr),
                    onSent: (or, mr) => {
                      Nr((xr => {
                        const Vr = {
                          atMs: Date.now(),
                          from: rr.baf2IslandName,
                          answer: or
                        };
                        return new Map(xr).set(Wr, mr ? {
                          ...Vr,
                          untilGone: mr
                        } : Vr)
                      }))
                    },
                    leave: dr,
                    switchTo: () => {
                      gr.send(WW, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Wr
                      }), dr()
                    },
                    t: Xr
                  }, Wr)
                })), !Ar && (0, RV.jsx)(En, {
                  cards: Dr,
                  activeName: Or,
                  canStart: ar.change,
                  waitSeconds: Cr.change,
                  leave: dr,
                  t: Xr
                })]
              })]
            })]
          })]
        })
      })
    }
    var Nn = or(4618);
    const Un = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Om: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      zn = Object.keys(Un),
      Dn = new Set([...Object.keys(eW), ...[...QW.Press.recipes, ...QW["Wire Mill"].recipes].map((rr => rr.output))]),
      pn = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Kn = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Ln = / Bar$|Alloy$/,
      Qn = /Porkchop|Beef|Mutton|Venison|Steak/,
      Fn = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const an = (0, mr.memo)((function(rr) {
      let {
        item: Wr,
        name: or,
        amount: mr,
        selected: xr,
        small: Vr,
        onPick: Zr
      } = rr;
      return (0, RV.jsxs)("button", {
        type: "button",
        className: Xx()("Baf2TermTile", {
          On: xr,
          Small: Vr
        }),
        "aria-label": `${or}: ${mr}`,
        "aria-pressed": xr,
        onClick: () => {
          Zr(Wr)
        },
        children: [(0, RV.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2TermCount",
          children: xV(mr, 1e4)
        }), !Vr && (0, RV.jsx)("span", {
          className: "Baf2TermName",
          children: or
        })]
      })
    }));

    function Cn(rr) {
      let {
        store: Wr,
        close: or,
        send: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), {
        isTouchScreen: Zr
      } = (0, dx.s)(["isTouchScreen"]);
      ! function(rr) {
        const [Wr, or] = (0, mr.useState)(rr.version);
        (0, mr.useEffect)((() => (or(rr.version), rr.subscribe((() => {
          or(rr.version)
        })))), [rr])
      }(Wr);
      const [dr, Rr] = (0, mr.useState)("all"), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(""), [Er, Br] = (0, mr.useState)(""), [Nr, Ur] = (0, mr.useState)(null), [zr, Dr] = (0, mr.useState)(!1), [pr, Kr, Lr] = function() {
        const rr = (0, mr.useRef)(null),
          [Wr, or] = (0, mr.useState)(!1),
          xr = () => {
            const Wr = rr.current;
            or(null !== Wr && Wr.scrollLeft + Wr.clientWidth < Wr.scrollWidth - 1)
          };
        return (0, mr.useEffect)(xr), (0, mr.useEffect)((() => {
          const Wr = rr.current;
          if (!Wr) return;
          const or = new ResizeObserver(xr);
          return or.observe(Wr), () => {
            or.disconnect()
          }
        }), []), [rr, Wr, xr]
      }(), lr = (0, mr.useMemo)((() => new Map), [Vr]), Qr = rr => {
        let Wr = lr.get(rr);
        return void 0 === Wr && (Wr = function(rr, Wr) {
          const or = /^(.+) \((.+)\)$/.exec(rr);
          return or ? Wr(or[2], or[1]) : rr
        }((0, Jx.f)(Vr, rr), ((rr, Wr) => Vr("buildAFactory2Game:terminalTileKind", {
          kind: rr,
          base: Wr
        }))), lr.set(rr, Wr)), Wr
      }, Fr = Wr.isReadOnly(), ar = zr && !Fr, Cr = Wr.recent(), Ar = Wr.items(), fr = Er.trim().toLowerCase(), wr = ar ? Wr.heldItems(Nr) : ("recent" === dr ? Cr : Ar).filter((rr => {
        const Wr = Qr(rr);
        return ("all" === dr || "recent" === dr || function(rr) {
          return ix(rr) ? "farm" : pn.test(rr) ? "nuclear" : Ln.test(rr) ? "bars" : Qn.test(rr) ? "farm" : Kn.test(rr) ? "Om" : Dn.has(rr) ? "parts" : Fn.test(rr) ? "farm" : "other"
        }(rr) === dr) && ("" === fr || Wr.toLowerCase().includes(fr)) && ("" === nr || Wr.toUpperCase().startsWith(nr))
      })), Or = new Set(Ar.map((rr => Qr(rr).charAt(0).toUpperCase()))), kr = rr => ar ? Wr.heldAmount(rr) : Wr.amount(rr), hr = !ar && "recent" !== dr && Cr.length > 0, cr = function(rr, Wr) {
        return null !== rr && Wr.includes(rr) ? rr : null
      }(Nr, hr ? [...wr, ...Cr] : wr), br = null === cr ? 0 : Wr.amount(cr), Gr = null === cr ? 0 : kr(cr), tr = (0, mr.useCallback)((rr => {
        Ur((Wr => Wr === rr ? null : rr))
      }), []), er = rr => Gr > 0 || ar && null === cr && "fill" === rr && wr.length > 0, Ir = ar ? [
        ["one", Vr("buildAFactory2Game:terminalStoreOne")],
        ["stack", Vr("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Vr(null === cr ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Vr("buildAFactory2Game:terminalTakeOne")],
        ["stack", Vr("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Vr("buildAFactory2Game:terminalFill")]
      ], vr = ar ? Vr("buildAFactory2Game:terminalStoreEmpty") : "" !== nr ? Vr("buildAFactory2Game:terminalEmptyLetter", {
        letter: nr
      }) : "" !== fr ? Vr("buildAFactory2Game:terminalEmptySearch", {
        query: Er
      }) : Vr("buildAFactory2Game:terminalEmpty");
      return (0, RV.jsx)(xZ.c, {
        close: or,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              children: [(0, RV.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Vr(Wr.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, RV.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, RV.jsx)("span", {
                  className: Xx()({
                    Off: ar
                  }),
                  children: Vr("buildAFactory2Game:terminalSubtitle", {
                    count: String(Wr.siloCount())
                  })
                }), !Fr && (0, RV.jsx)("span", {
                  className: Xx()({
                    Off: !ar
                  }),
                  children: Vr("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Fr && (0, RV.jsx)(Nn.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Vr("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Vr("buildAFactory2Game:terminalModeStore")
              }],
              value: ar ? "store" : "take",
              onChange: rr => {
                Dr("store" === rr), Ur(null)
              },
              ariaLabel: Vr("buildAFactory2Game:terminalModes")
            }), (0, RV.jsx)(VZ.k, {
              onClick: or
            })]
          }), (0, RV.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, RV.jsxs)("div", {
              className: Xx()("Baf2TermTools", {
                Hidden: ar
              }),
              children: [(0, RV.jsx)("div", {
                ref: pr,
                className: Xx()("Baf2TermChips", {
                  MoreRight: Kr
                }),
                onScroll: Lr,
                children: gr ? (0, RV.jsxs)(RV.Fragment, {
                  children: [(0, RV.jsx)("button", {
                    type: "button",
                    "aria-label": Vr("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Xr(!1), Sr("")
                    },
                    children: "\u2190"
                  }), [...Or].sort().map((rr => (0, RV.jsx)("button", {
                    type: "button",
                    className: Xx()({
                      On: nr === rr
                    }),
                    onClick: () => {
                      Sr(nr === rr ? "" : rr)
                    },
                    children: rr
                  }, rr)))]
                }) : (0, RV.jsxs)(RV.Fragment, {
                  children: [(0, RV.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Xr(!0)
                    },
                    children: Vr("buildAFactory2Game:terminalLetters")
                  }), zn.map((rr => (0, RV.jsx)("button", {
                    type: "button",
                    className: Xx()({
                      On: dr === rr
                    }),
                    onClick: () => {
                      Rr(rr)
                    },
                    children: Vr(Un[rr])
                  }, rr)))]
                })
              }), !Zr && (0, RV.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Er,
                placeholder: Vr("buildAFactory2Game:terminalSearch"),
                "aria-label": Vr("buildAFactory2Game:terminalSearch"),
                onChange: rr => {
                  Br(rr.target.value)
                },
                onKeyDown: rr => {
                  rr.stopPropagation()
                }
              }), (0, RV.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Vr("buildAFactory2Game:terminalResort"),
                title: Vr("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Wr.resort()
                },
                children: "\u21c5"
              })]
            }), hr && (0, RV.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, RV.jsx)("span", {
                children: Vr(Un.recent)
              }), Cr.map((rr => (0, RV.jsx)(an, {
                item: rr,
                name: Qr(rr),
                amount: Wr.amount(rr),
                selected: cr === rr,
                small: !0,
                onPick: tr
              }, rr)))]
            }), (0, RV.jsx)("div", {
              className: "Baf2TermTiles",
              children: wr.length > 0 ? wr.map((rr => (0, RV.jsx)(an, {
                item: rr,
                name: Qr(rr),
                amount: kr(rr),
                selected: cr === rr,
                onPick: tr
              }, rr))) : (0, RV.jsx)("p", {
                className: "Baf2TermEmpty",
                children: vr
              })
            }), (0, RV.jsxs)("div", {
              className: Xx()("Baf2TermActions", {
                Hidden: ar && 0 === wr.length
              }),
              children: [(0, RV.jsx)("span", {
                className: "Baf2TermPicked",
                children: Fr ? (0, RV.jsxs)(RV.Fragment, {
                  children: [null !== cr && br > 0 ? Qr(cr) : Vr("buildAFactory2Game:terminalVisiting"), (0, RV.jsx)("small", {
                    children: Vr("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== cr ? (0, RV.jsxs)(RV.Fragment, {
                  children: [Qr(cr), (0, RV.jsx)("small", {
                    children: Vr("buildAFactory2Game:terminalStored", {
                      amount: br.toLocaleString()
                    })
                  })]
                }) : Vr(ar ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Fr && Ir.map((rr => {
                let [or, mr] = rr;
                const Vr = "fill" === or ? VZ.n : VZ.e;
                return (0, RV.jsx)(Vr, {
                  className: "Baf2TermTake",
                  disabled: !er(or),
                  onClick: () => {
                    (rr => {
                      er(rr) && xr(null === cr ? Wr.putAll() : ar ? Wr.put(rr, cr) : Wr.take(rr, cr))
                    })(or)
                  },
                  children: mr
                }, or)
              }))]
            })]
          })]
        })
      })
    }

    function An(rr) {
      let {
        kind: Wr,
        icon: or,
        label: mr,
        number: xr,
        preview: Vr,
        note: Zr,
        tone: dr = null,
        share: Rr,
        onExplain: gr
      } = rr;
      return (0, RV.jsxs)("button", {
        type: "button",
        className: Xx()("NxLane", Wr, {
          Warn: "warn" === dr,
          Danger: "danger" === dr
        }),
        onClick: gr,
        children: [(0, RV.jsxs)("span", {
          className: "NxLaneHead",
          children: [or, (0, RV.jsx)("span", {
            className: "NxLaneLabel",
            children: mr
          })]
        }), (0, RV.jsxs)("span", {
          className: "NxLaneNum",
          children: [xr, Vr && (0, RV.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Vr]
          })]
        }), (0, RV.jsx)("span", {
          className: "NxLaneNote",
          children: Zr
        }), void 0 !== Rr && (0, RV.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Rr)) + "%"
          }
        })]
      })
    }

    function fn(rr) {
      let {
        kind: Wr,
        step: or,
        short: mr,
        planned: xr
      } = rr;
      return (0, RV.jsx)("i", {
        className: Xx()("NxPipe", Wr, `Step${or}`, {
          Short: mr,
          Planned: xr
        }),
        "aria-hidden": "true"
      })
    }

    function wn(rr) {
      let {
        max: Wr,
        bands: or,
        ticks: mr,
        now: xr,
        settle: Vr,
        settleTone: Zr,
        onExplain: dr
      } = rr;
      const Rr = rr => Math.max(0, Math.min(Wr, rr)) / Wr * 100 + "%";
      let gr = 0;
      return (0, RV.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: dr,
        children: [(0, RV.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [or.map((rr => {
            const Wr = {
              bottom: Rr(gr),
              height: `calc(${Rr(rr.upTo)} - ${Rr(gr)})`
            };
            return gr = rr.upTo, (0, RV.jsx)("i", {
              className: Xx()("NxGaugeBand", rr.kind),
              style: Wr
            }, rr.kind)
          })), null !== xr && (0, RV.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Rr(xr)
            }
          }), void 0 !== Vr && null !== Vr && (0, RV.jsx)("i", {
            className: Xx()("NxGaugeSettle", {
              Bad: "bad" === Zr
            }),
            style: {
              bottom: Rr(Vr)
            }
          })]
        }), (0, RV.jsx)("span", {
          className: "NxGaugeTicks",
          children: mr.map((rr => (0, RV.jsx)("small", {
            style: {
              bottom: Rr(rr)
            },
            children: rr
          }, rr)))
        })]
      })
    }

    function On(rr) {
      const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)((() => {
        try {
          return null === window.localStorage.getItem(rr)
        } catch {
          return !1
        }
      })), Zr = (0, mr.useRef)(null);
      (0, mr.useEffect)((() => () => {
        null !== Zr.current && clearTimeout(Zr.current)
      }), []);
      const dr = (0, mr.useCallback)((Wr => {
          or(Wr), Vr(!1);
          try {
            window.localStorage.setItem(rr, "1")
          } catch {}
          null !== Zr.current && clearTimeout(Zr.current), Zr.current = setTimeout((() => {
            Zr.current = null, or(null)
          }), 5e3)
        }), [rr]),
        Rr = (0, mr.useCallback)(((Wr, or) => {
          const mr = `${rr}:${Wr}`;
          try {
            if (null !== window.localStorage.getItem(mr)) return;
            window.localStorage.setItem(mr, "1")
          } catch {
            return
          }
          dr(or)
        }), [dr, rr]);
      return {
        explained: Wr,
        hinting: xr,
        explain: dr,
        explainOnce: Rr
      }
    }

    function kn(rr) {
      let {
        text: Wr,
        tone: or,
        explained: mr
      } = rr;
      return (0, RV.jsxs)("p", {
        className: Xx()("NxStatus", null === mr ? or : "Explain"),
        "aria-live": "polite",
        children: [null !== mr && (0, RV.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== mr && void 0 !== mr ? mr : Wr]
      })
    }
    const hn = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function cn(rr, Wr) {
      const or = Number(rr[Wr]);
      return 1 === or || 2 === or || 3 === or ? or : 0
    }

    function bn(rr) {
      return !!oR("reactor", rr.baf2RxNeed) || void 0 !== rr.baf2RxLayout && rr.baf2RxNeed.some((rr => {
        let [Wr, or] = rr;
        return or > 0 && hn.includes(Wr)
      }))
    }
    const Gn = "buildAFactory2Game:";

    function tn(rr) {
      let {
        status: Wr,
        store: or,
        busy: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)();
      return function(rr) {
        return 0 !== (rr.baf2RxFlags & Gr) && (!rr.baf2RxFormed || void 0 !== rr.baf2RxLayout)
      }(Wr) ? (0, RV.jsx)(VZ.n, {
        disabled: !bn(Wr) || mr,
        onClick: () => {
          or.tap("fill", (() => {
            or.send("fill")
          }))
        },
        children: xr(void 0 !== Wr.baf2RxLayout ? `${Gn}rxFillLayout` : `${Gn}rxFill`)
      }) : null
    }

    function en(rr) {
      let {
        status: Wr,
        store: or,
        readOnly: xr,
        bare: Vr = !1
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), dr = Wr.baf2RxLayout, [Rr, gr, Xr] = Wr.baf2RxDims, nr = (0, mr.useMemo)((() => {
        if (void 0 === dr) return 0;
        const rr = Uint8Array.from(dr, ((rr, Wr) => cn(dr, Wr)));
        return kd([Rr - 2, gr - 2, Xr - 2], rr).max
      }), [dr, Rr, gr, Xr]);
      return void 0 === dr ? null : (0, RV.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Vr && (0, RV.jsx)("span", {
          className: "Baf2RxHint",
          children: Zr(`${Gn}rxLayoutLine`, {
            amount: gR(nr)
          })
        }), !xr && (0, RV.jsx)(VZ.e, {
          onClick: () => {
            or.send("layout", 0)
          },
          children: Zr(`${Gn}rxLayoutHide`)
        })]
      })
    }
    const In = "buildAFactory2Game:",
      vn = {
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

    function Mn(rr) {
      let {
        id: Wr,
        title: or,
        body: mr,
        bodyParams: xr,
        yes: Vr,
        cancel: Zr,
        confirm: dr
      } = rr;
      const {
        t: Rr
      } = (0, Bx.v)();
      return (0, RV.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Wr,
        children: [(0, RV.jsx)("h3", {
          id: Wr,
          children: Rr(or)
        }), (0, RV.jsx)("p", {
          children: Rr(mr, xr)
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, RV.jsx)(VZ.g, {
            onClick: Zr,
            children: Rr(`${In}rxCancel`)
          }), (0, RV.jsx)(VZ.T, {
            onClick: dr,
            children: Rr(Vr)
          })]
        })]
      })
    }

    function Jn(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }

    function qn(rr) {
      let {
        kind: Wr,
        cap: or,
        busy: xr = !1,
        whyNot: Vr = null,
        apart: Zr
      } = rr;
      const {
        t: dr
      } = (0, Bx.v)(), [Rr, gr] = (0, mr.useState)(!1), Xr = null !== Vr, nr = (0, mr.useRef)(null);
      if ((0, mr.useEffect)((() => {
          Xr && gr(!1)
        }), [Xr]), (0, mr.useLayoutEffect)((() => {
          var rr;
          const Wr = null === (rr = nr.current) || void 0 === rr ? void 0 : rr.firstElementChild;
          Xr ? null === Wr || void 0 === Wr || Wr.setAttribute("aria-disabled", "true") : xr || null === Wr || void 0 === Wr || Wr.removeAttribute("aria-disabled")
        })), !Rr || Xr) return (0, RV.jsx)("span", {
        ref: nr,
        className: "Baf2RxApartWrap",
        children: (0, RV.jsx)(VZ.g, {
          disabled: xr,
          className: Xx()({
            Baf2RxNotYet: Xr
          }),
          onClick: () => {
            Vr ? Vr() : gr(!0)
          },
          children: dr(`${In}rxApart`)
        })
      });
      const Sr = "battery" === Wr,
        Er = void 0 === or ? `${In}batApartConfirmBodyPlan` : `${In}batApartConfirmBody`;
      return (0, RV.jsx)(Mn, {
        id: `baf2ApartTitle_${Wr}`,
        title: Sr ? `${In}batApartConfirmTitle` : `${In}rxApartConfirmTitle`,
        body: Sr ? Er : `${In}rxApartConfirmBody`,
        bodyParams: void 0 === or ? void 0 : {
          cap: or
        },
        yes: `${In}rxApart`,
        cancel: () => {
          gr(!1)
        },
        confirm: () => {
          gr(!1), Zr()
        }
      })
    }

    function Hn(rr) {
      let {
        mood: Wr,
        big: or
      } = rr;
      const mr = vn[Wr],
        xr = [];
      return mr.rows.forEach(((rr, Wr) => {
        for (let or = 0; or < rr.length; or++) "." !== rr[or] && xr.push((0, RV.jsx)("rect", {
          x: or + 1,
          y: Wr + 1,
          width: 1,
          height: 1,
          fill: "w" === rr[or] ? "#8fd3ff" : mr.colour
        }, `${or},${Wr}`))
      })), (0, RV.jsxs)("svg", {
        className: Xx()("Baf2RxFace", {
          Big: or,
          Alarm: "alarm" === Wr
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, RV.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, RV.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), xr]
      })
    }

    function un(rr) {
      return mV(rr, "+").replace("+", "")
    }

    function Tn(rr) {
      let {
        kind: Wr,
        dims: or,
        cap: mr,
        disabled: xr,
        compact: Vr,
        resize: Zr
      } = rr;
      const {
        t: dr
      } = (0, Bx.v)(), {
        min: Rr,
        max: gr
      } = Oo(Wr), Xr = Math.min(mr, gr), nr = [`${In}rxWide`, `${In}rxTall`, `${In}rxDeep`], Sr = {
        w: String(or[0]),
        h: String(or[1]),
        d: String(or[2]),
        blocks: String(RR(Wr, or))
      };
      return (0, RV.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, RV.jsx)("div", {
          className: "Baf2RxSteppers",
          children: or.map(((rr, Wr) => {
            const Vr = mr => {
                const xr = [or[0], or[1], or[2]];
                xr[Wr] = rr + mr, Zr(xr)
              },
              Sr = rr >= Xr;
            return (0, RV.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, RV.jsx)("button", {
                type: "button",
                "aria-label": dr(`${In}rxSmaller`),
                disabled: xr || rr <= Rr,
                onClick: () => {
                  Vr(-1)
                },
                children: "\u2212"
              }), (0, RV.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [rr, (0, RV.jsx)("small", {
                  children: dr(nr[Wr])
                })]
              }), (0, RV.jsx)("button", {
                type: "button",
                "aria-label": dr(`${In}rxBigger`),
                disabled: xr || Sr,
                onClick: () => {
                  Vr(1)
                },
                children: Sr && mr < gr ? "\ud83d\udd12" : "+"
              })]
            }, nr[Wr])
          }))
        }), !Vr && (0, RV.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Wr ? dr(`${In}rxSizeLine`, {
            ...Sr,
            water: String(dR(or))
          }) : dr(`${In}batSizeLine`, Sr)
        })]
      })
    }

    function Yn(rr) {
      let {
        on: Wr,
        label: or,
        disabled: mr,
        locked: xr,
        pending: Vr,
        toggle: Zr
      } = rr;
      return (0, RV.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Wr,
        disabled: mr,
        "aria-disabled": xr || void 0,
        className: Xx()("Baf2RxSwitch", {
          On: Wr,
          Locked: xr,
          Pending: Vr
        }),
        onClick: Zr,
        children: [(0, RV.jsx)("span", {
          className: "Baf2RxKnob"
        }), or]
      })
    }
    const sn = "buildAFactory2Game:",
      yn = .95;

    function Pn(rr, Wr) {
      return 0 !== (rr.baf2RxFlags & Wr)
    }

    function jn(rr) {
      return "cryo" === rr ? VW.i : VW.l
    }

    function rS(rr) {
      var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr;
      return rr.baf2RxCryo ? {
        ES: "cryo",
        usePerS: null !== (xr = rr.baf2RxCryoUse) && void 0 !== xr ? xr : 0,
        needPerS: null !== (Vr = rr.baf2RxCryoNeed) && void 0 !== Vr ? Vr : 0,
        inPerS: null !== (Zr = rr.baf2RxCryoIn) && void 0 !== Zr ? Zr : 0,
        stored: null !== (dr = rr.baf2RxCryoStored) && void 0 !== dr ? dr : 0,
        makersShort: null !== (Rr = rr.baf2RxMixersShort) && void 0 !== Rr ? Rr : 0,
        waterBeside: null !== (gr = rr.baf2RxWaterUse) && void 0 !== gr ? gr : 0,
        pct: rr.baf2RxWater
      } : {
        ES: "water",
        usePerS: null !== (Wr = rr.baf2RxWaterUse) && void 0 !== Wr ? Wr : 0,
        needPerS: null !== (or = rr.baf2RxWaterNeed) && void 0 !== or ? or : 0,
        inPerS: rr.baf2RxWaterIn,
        stored: rr.baf2RxWaterStored,
        makersShort: null !== (mr = rr.baf2RxCondensersShort) && void 0 !== mr ? mr : 0,
        waterBeside: 0,
        pct: rr.baf2RxWater
      }
    }

    function WS(rr) {
      const Wr = "running" === rr.baf2RxState || "idle" === rr.baf2RxState;
      return rr.baf2RxFormed && rr.baf2RxTarget !== rr.baf2RxThrottle && Wr ? oS(rr, rr.baf2RxTarget) : null
    }

    function oS(rr, Wr) {
      const [or, mr, xr, , , , Vr, , Zr] = rr.baf2RxStats, dr = Pn(rr, cr), Rr = rS(rr), gr = Rr.pct / 100, {
        gen: Xr,
        out: nr,
        load: Sr
      } = function(rr, Wr, or, mr) {
        const xr = or ? Qd : 1,
          Vr = Math.min(rr.fuelHeat * xr * Math.max(0, Math.min(1, Wr)), rr.size * xr);
        return {
          gen: Vr,
          out: Vr,
          load: qd(Vr, rr.cooling, mr)
        }
      }({
        fuelHeat: or,
        cooling: mr,
        size: xr
      }, Wr / 100, dr, gr), Er = ud(Vr || Od(...rr.baf2RxDims)), Br = rr.baf2RxHeat, Nr = Math.abs(Sr - Br), Ur = function(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VW.l;
        const Vr = or ? Qd : 1,
          Zr = Math.min(rr.fuelHeat * Vr * Wr / 100, rr.size * Vr),
          dr = Zr,
          Rr = rr.fuelHeat * Vr,
          gr = rr.cooling * Jd(mr.pct / 100),
          Xr = Rr > 0 && gr < rr.size * Vr ? Math.floor(100 * gr / Rr) : 100,
          nr = Zr * xr - mr.inPerS;
        return {
          out: dr,
          hotAbove: Xr >= 100 ? null : Math.max(0, Xr),
          waterSecs: mr.pct >= 100 && nr > 1e-6 ? Math.max(0, mr.stored) / nr : null
        }
      }({
        fuelHeat: or,
        cooling: mr,
        size: xr
      }, Wr, dr, {
        pct: Rr.pct,
        inPerS: Rr.inPerS,
        stored: Rr.stored
      }, jn(Rr.ES));
      return {
        pct: Wr,
        out: nr,
        coolPerS: Xr * jn(Rr.ES),
        pelletsPerMin: Zr > 0 ? nr / Zr * 60 : 0,
        settle: Sr,
        settleS: Nr > 2 ? Er * Math.log(Nr / 2) : 0,
        overheatS: Sr > 100 && Br < 100 ? Er * Math.log((Sr - Br) / (Sr - 100)) : null,
        hotAbove: Ur.hotAbove,
        coolantSecs: Ur.waterSecs
      }
    }

    function mS(rr) {
      return rr.baf2RxThrottle <= 0 && "running" !== rr.baf2RxState ? 0 : oS(rr, rr.baf2RxTarget).pelletsPerMin / 60
    }

    function xS(rr, Wr) {
      if (rr <= 0 || Wr <= 0) return 0;
      const or = rr / Wr;
      return or < .25 ? 1 : or < .5 ? 2 : or < .8 ? 3 : 4
    }

    function VS(rr, Wr) {
      const or = {};
      for (const [mr, xr] of Object.entries(Wr.params)) or[mr] = "time" === mr ? ZV(rr, xr) : "amount" === mr ? gR(xr) : String(Math.round(xr));
      return rr(Wr.key, or)
    }

    function ZS(rr, Wr) {
      return {
        key: `${sn}${rr}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Wr
      }
    }

    function dS(rr) {
      var Wr;
      const or = Pn(rr, cr),
        mr = "running" === rr.baf2RxState,
        xr = yd(rr),
        Vr = rr.baf2RxHeat;
      var Zr;
      if (mr && Vr > Ld) return {
        key: null !== (Zr = xr.fix) && void 0 !== Zr ? Zr : `${sn}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const dr = mr ? oS(rr, rr.baf2RxTarget).coolantSecs : null,
        Rr = "cryo" === rS(rr).ES;
      if (null !== dr && dr >= 1 && dr <= 30) return ZS(Rr ? "rxWarnCryo" : "rxWarnWater", "bad");
      const gr = fd(Od(...rr.baf2RxDims)).waste,
        Xr = mr ? mR(rr, gr, mS(rr)).fullInS : null;
      if (null !== Xr && Xr <= 120 && rr.baf2RxWaste >= .5 * gr) return ZS("rxWarnWaste", "warn");
      if (null !== dr && dr >= 1) return ZS(Rr ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: dr
      });
      const nr = "noWater" === rr.baf2RxState && Vr > Ld;
      if (rr.baf2RxDamage >= 1 && !nr) return ZS("rxDamagedHeals", "warn", {
        pct: rr.baf2RxDamage
      });
      if (rr.baf2RxCryoCut) return ZS("rxFix_cryoCut", "warn");
      const Sr = rS(rr);
      if ("noWater" === rr.baf2RxState && "cryo" === Sr.ES) return ZS("noWater" === rr.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Er = xr.fix === `${sn}rxFix_scramCool` || "idle" === rr.baf2RxState && rr.baf2RxTarget <= 0;
      if (Er && rr.baf2RxFuel <= 0) return ZS("rxFix_noFuel", "warn");
      if (Er && rr.baf2RxWaterIn <= 0 && (null !== (Wr = rr.baf2RxCryoIn) && void 0 !== Wr ? Wr : 0) <= 0) return ZS("rxFix_noWater", "warn");
      const Br = xr.fix === `${sn}rxFix_scramCool` ? jd(rr) : null;
      if (null !== Br) return {
        key: Br.key,
        params: {
          amount: Br.amount
        },
        tone: "info"
      };
      if ("running" !== rr.baf2RxState && "idle" !== rr.baf2RxState && null !== xr.fix) return {
        key: xr.fix,
        params: {},
        tone: "scram" === rr.baf2RxState ? "info" : nr ? "bad" : "warn"
      };
      var Nr;
      if ("idle" === rr.baf2RxState && rr.baf2RxTarget <= 0) return {
        key: null !== (Nr = xr.fix) && void 0 !== Nr ? Nr : `${sn}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Ur = rr.baf2RxCryoStarved;
      if ("cryo" === Sr.ES && Ur && Sr.needPerS > 0 && Sr.usePerS < yn * Sr.needPerS) return ZS("noWater" === Ur ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const zr = "cryo" === Sr.ES,
        Dr = Sr.needPerS > 0 && Sr.usePerS < yn * Sr.needPerS;
      if (zr ? Dr || Sr.makersShort > 0 && Sr.pct < 100 : Sr.pct < 100) {
        const Wr = zr && Dr ? Math.floor(100 * Sr.usePerS / Sr.needPerS) : Math.min(100, Sr.pct);
        if (Sr.makersShort > 0) {
          return ZS(`${zr?"rxCryoShortLine":"rxWaterShortLine"}${1===Sr.makersShort?"One":""}${!zr&&rr.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Wr,
            count: Sr.makersShort
          })
        }
        return ZS(zr ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Wr
        })
      }
      const pr = function(rr) {
        const [Wr, or, mr] = rr.baf2RxStats, xr = rS(rr), Vr = Hd({
          fuelHeat: Wr,
          cooling: or,
          size: mr
        }, "cryo" === xr.ES ? VW.d : 1, !0);
        return Math.max(0, Vr * jn(xr.ES) - xr.inPerS)
      }(rr);
      if (or && pr > 0) return ZS("cryo" === Sr.ES ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(pr)
      });
      if (Vr >= vd) return ZS("rxHotLine", "warn");
      const Kr = oS(rr, rr.baf2RxTarget);
      var Lr;
      if (null !== Kr.overheatS) return ZS("rxWillOverheat", "bad", {
        pct: rr.baf2RxTarget,
        time: Kr.overheatS,
        safe: null !== (Lr = Kr.hotAbove) && void 0 !== Lr ? Lr : 100
      });
      if (Math.abs(Kr.settle - Vr) >= 3) return ZS("rxSettling", "info", {
        pct: rr.baf2RxTarget,
        heat: Math.round(Kr.settle),
        time: Kr.settleS
      });
      const lr = jd(rr);
      if (null !== lr) return {
        key: lr.key,
        params: {
          amount: lr.amount
        },
        tone: "info"
      };
      const Qr = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Wr && ("running" !== Wr || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === rr.rods ? `${Td}rxLimitNoRods` : `${Td}rxLimit_${Id(rr)}`
      }({
        rods: rr.baf2RxStats[3],
        ...Pd(rr)
      }, rr.baf2RxState, rr.baf2RxOut >= yn * rr.baf2RxMaxNow, !1);
      if (Qr === `${sn}rxLimit_size`) {
        const [Wr, , or, mr] = rr.baf2RxStats, xr = mr > 0 && Wr > 0 ? Math.ceil(or / (Wr / mr) - 1e-9) : mr, Vr = rr.baf2RxDims.every((rr => rr >= Oo("reactor").max));
        if (xr < mr) return ZS(Vr ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: xr,
          have: mr
        });
        if (Vr) return ZS("rxLimit_sizeMax", "info")
      }
      return null !== Qr ? {
        key: Qr,
        params: {},
        tone: "info"
      } : ZS("rxSteady", "ok", {
        pct: rr.baf2RxTarget
      })
    }

    function RS(rr) {
      var Wr;
      if (rr.melted) return ZS("rxMeltedBody", "bad");
      if (-1 === rr.bad) return ZS("rxFix_noRoom", "warn");
      if (rr.bad > 0) return ZS(1 === rr.bad ? "rxBadOne" : "rxBad", "warn", {
        count: rr.bad
      });
      if (rr.left > 0) {
        const Wr = 1 === rr.left ? "One" : "";
        return ZS(rr.canFill ? `rxPlanLeft${Wr}` : `rxPlanLeftNoFill${Wr}`, "info", {
          count: rr.left
        })
      }
      if (0 === rr.rods) return ZS("rxLimitNoRods", "warn");
      const or = null !== (Wr = rr.idle) && void 0 !== Wr ? Wr : 0;
      return or > 0 ? ZS(1 === or ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: or
      }) : ZS("rxPlanReady", "ok")
    }

    function gS(rr) {
      return Math.floor(Math.max(0, rr[1] - 1) / 2)
    }

    function XS(rr) {
      if (rr >= cd && rr < bd) {
        const Wr = rr - cd;
        return {
          key: 0 === Wr ? `${sn}rxWhy_rodAlone` : 1 === Wr ? `${sn}rxWhy_rodOne` : `${sn}rxWhy_rod`,
          params: {
            count: String(Wr),
            heat: String(Ed * (1 + Bd * Wr))
          }
        }
      }
      return rr === bd ? {
        key: `${sn}rxWhy_channel`,
        params: {
          amount: String(Ud)
        }
      } : rr === Gd ? {
        key: `${sn}rxWhy_deadChannel`,
        params: {}
      } : rr === td ? {
        key: `${sn}rxWhy_graphite`,
        params: {}
      } : {
        key: `${sn}rxWhy_core`,
        params: {}
      }
    }
    const nS = "buildAFactory2Game:";

    function SS(rr, Wr) {
      return 0 !== (rr.baf2RxFlags & Wr)
    }

    function ES(rr) {
      let {
        status: Wr,
        pending: or,
        store: mr,
        explain: xr
      } = rr;
      const {
        t: Vr
      } = (0, Bx.v)(), Zr = SS(Wr, hr), dr = Wr.baf2RxTarget, Rr = Wr.baf2RxThrottle, gr = function(rr) {
        return {
          press: () => {
            rr.throttlePress()
          },
          drag: Wr => {
            rr.throttleDrag(Wr)
          },
          release: () => {
            rr.throttleRelease()
          }
        }
      }(mr), Xr = null === (nr = oS(Wr, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, nr - 10),
        red: nr
      };
      var nr;
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2RxThrottle", {
          Off: Zr
        }),
        onClick: () => {
          Zr && xr(`${nS}rxWhy_startFirst`)
        },
        children: [(0, RV.jsx)("span", {
          className: "HideNarrow",
          children: Vr(`${nS}rxThrottle`)
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, RV.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: dr,
            disabled: Zr,
            style: Zr ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Vr(`${nS}rxThrottle`),
            onPointerDown: () => {
              gr.press();
              const rr = () => {
                window.removeEventListener("pointerup", rr), window.removeEventListener("pointercancel", rr), gr.release()
              };
              window.addEventListener("pointerup", rr), window.addEventListener("pointercancel", rr)
            },
            onKeyUp: gr.release,
            onChange: rr => {
              gr.drag(Number(rr.target.value))
            }
          }), (0, RV.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Xr.amber}%, #ffb020 ${Xr.amber}% ${Xr.red}%, #ff3b30 ${Xr.red}%)`
            },
            "aria-hidden": "true"
          }), (0, RV.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Rr}% + ${8*(1-Rr/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, RV.jsxs)("b", {
          children: [`${dr}%`, (0, RV.jsx)("i", {
            className: Xx()("Baf2RxPendingDot", {
              On: or
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function BS(rr) {
      let {
        status: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), mr = oS(Wr, Wr.baf2RxTarget), xr = rS(Wr).ES, Vr = or("cryo" === xr ? `${nS}rxRateCryo` : `${nS}rxRateWater`, {
        rate: un(mr.coolPerS)
      }), Zr = or(`${nS}rxChain`, {
        pct: String(Wr.baf2RxTarget),
        out: gR(mr.out),
        heat: String(Math.round(mr.settle)),
        coolant: Vr
      }), dr = null !== mr.coolantSecs ? mr.coolantSecs >= 1 ? or("cryo" === xr ? `${nS}rxThrottleCryoOut` : `${nS}rxThrottleWaterOut`, {
        time: ZV(or, mr.coolantSecs)
      }) : or("cryo" === xr ? `${nS}rxThrottleCryoDry` : `${nS}rxThrottleWaterDry`) : null;
      return (0, RV.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Zr, null !== dr ? (0, RV.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", dr]
        }) : (0, RV.jsxs)("span", {
          children: [" \xb7 ", or(`${nS}rxChainPellets`, {
            amount: XR(mr.pelletsPerMin)
          })]
        })]
      })
    }

    function NS(rr) {
      let {
        view: Wr,
        store: or,
        explain: xr,
        explainOnce: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), {
        status: dr
      } = Wr, [Rr, gr] = (0, mr.useState)(!1), Xr = SS(dr, hr), Sr = SS(dr, cr), Er = !SS(dr, tr), Br = dr.baf2RxHeat > 100;
      return (0, RV.jsxs)(RV.Fragment, {
        children: [(0, RV.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, RV.jsx)(ES, {
            status: dr,
            pending: Wr.throttlePending,
            store: or,
            explain: xr
          }), (0, RV.jsx)(Yn, {
            on: Sr,
            label: Sr ? Zr(`${nS}rxOdLeft`, {
              time: ZV(Zr, dr.baf2RxOdLeft)
            }) : Zr(`${nS}rxOverdrive`),
            locked: Er,
            pending: 0 !== (Wr.pendingFlags & cr),
            toggle: () => {
              Er ? xr(`${nS}rxOverdriveTier`, {
                amount: String(nr(13))
              }) : Sr ? or.setFlag(cr, !1) : Wr.odConfirmed ? or.setFlag(cr, !0) : gr(!0)
            }
          }), Xr || Wr.startGuard ? (0, RV.jsx)(VZ.v, {
            disabled: Wr.busy.has("start") || Wr.startGuard,
            onClick: () => {
              or.tap("start", (() => {
                or.setFlag(hr, !1)
              }))
            },
            children: Zr(Wr.startGuard ? `${nS}rxStarting` : `${nS}rxStart`)
          }) : (0, RV.jsx)("span", {
            className: Xx()("Baf2RxScram", {
              Pulse: Br
            }),
            children: (0, RV.jsx)(VZ.T, {
              onClick: () => {
                or.shutDown()
              },
              children: Zr(`${nS}rxScram`)
            })
          })]
        }), (0, RV.jsx)(BS, {
          status: dr
        }), Rr && (0, RV.jsx)(Mn, {
          id: "baf2RxOdTitle",
          title: `${nS}rxOdConfirmTitle`,
          body: `${nS}rxOdConfirmBody`,
          yes: `${nS}rxOdConfirm`,
          cancel: () => {
            gr(!1)
          },
          confirm: () => {
            gr(!1), or.tap("odConfirm", (() => {
              or.confirmOverdrive(), or.setFlag(cr, !0)
            })), Vr(`${nS}rxWhy_overdrive`)
          }
        })]
      })
    }

    function US(rr) {
      let {
        view: Wr,
        store: or,
        keepSize: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), {
        status: Vr
      } = Wr;
      return (0, RV.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, RV.jsx)(Tn, {
          kind: "reactor",
          dims: Wr.dims,
          cap: Vr.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: rr => {
            or.resize(rr)
          }
        }), mr ? (0, RV.jsx)(VZ.g, {
          onClick: mr,
          children: xr(`${nS}rxKeepSize`)
        }) : (0, RV.jsxs)(RV.Fragment, {
          children: [(0, RV.jsx)(Yn, {
            on: Wr.guide,
            label: xr(`${nS}rxGuide`),
            toggle: () => {
              or.toggleGuide()
            }
          }), SS(Vr, Ir) && (0, RV.jsx)(Yn, {
            on: Wr.starter,
            label: xr(`${nS}rxStarter`),
            toggle: () => {
              or.toggleStarter()
            }
          }), (0, RV.jsx)(tn, {
            status: Vr,
            store: or,
            busy: Wr.busy.has("fill")
          })]
        })]
      })
    }

    function zS(rr) {
      let {
        need: Wr,
        kind: or = "reactor",
        explain: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), Vr = Wr.length <= 3, Zr = Wr.reduce(((rr, Wr) => {
        let [, or] = Wr;
        return rr + or
      }), 0);
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2RxParts", {
          Compact: !Vr
        }),
        onClick: () => {
          mr("battery" === or ? `${nS}batWhy_store` : `${nS}rxShellHint`)
        },
        children: [Zr > 0 && (0, RV.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Zr ? xr(`${nS}rxBlocksOne`) : xr(`${nS}rxBlocks`, {
            blocks: String(Zr)
          })
        }), 0 === Wr.length ? (0, RV.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: xr("battery" === or ? `${nS}batPartsDone` : `${nS}rxShellDone`)
        }) : WR(Wr).map((rr => {
          let [Wr, or, mr] = rr;
          const Zr = function(rr) {
            const Wr = ZR[rr];
            if (void 0 === Wr) return null;
            const [or, mr, xr] = xR[Wr].colour.map((rr => Math.round(255 * rr)));
            return `rgb(${or}, ${mr}, ${xr})`
          }(Wr);
          return (0, RV.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Jx.f)(xr, Wr),
            children: [(0, RV.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Zr ? {
                visibility: "hidden"
              } : {
                background: Zr
              },
              title: xr(`${nS}rxShopGhost`)
            }), (0, RV.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, RV.jsx)(Ux.b, {
                itemName: Wr,
                amount: 0
              })
            }), (0, RV.jsx)("span", {
              className: "Baf2RxChipName",
              children: Vr ? `${or} ${dr=(0,Jx.f)(xr,Wr),dr.replace(/^(Reactor|Battery) (?=\S)/,"")}` : or
            }), mr >= or ? (0, RV.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, RV.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Vr ? xr(`${nS}rxShopShort`, {
                count: String(or - mr)
              }) : "\u2212" + (or - mr)
            })]
          }, Wr);
          var dr
        }))]
      })
    }
    const DS = "buildAFactory2Game:";

    function pS(rr) {
      var Wr, or, xr, Vr, Zr, dr, Rr;
      let {
        store: gr,
        close: Xr
      } = rr;
      const {
        t: nr
      } = (0, Bx.v)(), Sr = zZ(), Er = Jn(gr), {
        explained: Br,
        explain: Nr
      } = On("baf2RxExplained"), Ur = (0, mr.useCallback)(((rr, Wr) => {
        Nr(nr(rr, Wr))
      }), [Nr, nr]), zr = null === Er || void 0 === Er ? void 0 : Er.status, Dr = !0 === (null === zr || void 0 === zr ? void 0 : zr.baf2BatReadOnly), pr = rr => {
        zr && Sr.send(Or, kr(zr.baf2BatAt, rr))
      }, [Kr, Lr, lr] = null !== (Wr = null === Er || void 0 === Er ? void 0 : Er.dims) && void 0 !== Wr ? Wr : [0, 0, 0], Qr = gR(null !== (or = null === Er || void 0 === Er ? void 0 : Er.capacity) && void 0 !== or ? or : 0), Fr = !0 === (null === zr || void 0 === zr ? void 0 : zr.baf2BatFormed), ar = null !== (xr = null === zr || void 0 === zr ? void 0 : zr.baf2BatStored) && void 0 !== xr ? xr : 0, Cr = Math.max(1, null !== (Vr = null === zr || void 0 === zr ? void 0 : zr.baf2BatIslandCap) && void 0 !== Vr ? Vr : 1), Ar = Math.min(100, 100 * ar / Cr), fr = null === zr || void 0 === zr ? void 0 : zr.baf2BatNetPerS, wr = function(rr, Wr, or) {
        return or > 0 && Wr >= or ? "full" : void 0 !== rr && rr >= .05 ? "charging" : void 0 !== rr && rr <= -.05 && Wr > 0 ? "draining" : "steady"
      }(fr, ar, null !== (Zr = null === zr || void 0 === zr ? void 0 : zr.baf2BatIslandCap) && void 0 !== Zr ? Zr : 0), hr = null !== (dr = null === zr || void 0 === zr ? void 0 : zr.baf2BatMadePerS) && void 0 !== dr ? dr : 0, cr = null !== (Rr = null === zr || void 0 === zr ? void 0 : zr.baf2BatUsedPerS) && void 0 !== Rr ? Rr : 0;
      let br, Gr = {},
        tr = "info";
      if (zr)
        if (Fr) "charging" === wr ? (br = `${DS}batLine_charging`, Gr = {
          time: ZV(nr, (Cr - ar) / Math.max(.05, null !== fr && void 0 !== fr ? fr : 0))
        }, tr = "ok") : "draining" === wr ? (br = `${DS}batLine_draining`, Gr = {
          time: ZV(nr, ar / Math.max(.05, -(null !== fr && void 0 !== fr ? fr : 0)))
        }, tr = "warn") : br = "full" === wr ? `${DS}batLine_full` : ar <= 0 && cr > 0 ? `${DS}batLine_empty` : `${DS}batLine_steady`;
        else {
          var er;
          const rr = RS({
            left: zr.baf2BatNeed.reduce(((rr, Wr) => {
              let [, or] = Wr;
              return rr + or
            }), 0),
            bad: zr.baf2BatBad,
            rods: 1,
            canFill: !0 === zr.baf2BatCanFill,
            melted: !1
          });
          br = rr.key, Gr = {
            count: String(null !== (er = rr.params.count) && void 0 !== er ? er : 0)
          }, tr = rr.tone
        }
      else br = `${DS}batLine_steady`;
      const Ir = Math.max(hr, cr, 1);
      return (0, RV.jsx)(xZ.c, {
        close: Xr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RV.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RV.jsx)(Ux.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, RV.jsxs)("div", {
                children: [(0, RV.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: nr(`${DS}batTitle`)
                }), zr && (0, RV.jsxs)("p", {
                  className: Xx()("Baf2RxSubtitle", {
                    good: Fr && "charging" === wr,
                    warn: Fr && "draining" === wr
                  }),
                  children: [Kr, "\xd7", Lr, "\xd7", lr, " \xb7 ", nr(Fr ? `${DS}batState_${wr}` : `${DS}rxSubPlanShort`)]
                })]
              })]
            }), (0, RV.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [zr && !Dr && (0, RV.jsx)(qn, {
                kind: "battery",
                cap: Fr ? Qr : void 0,
                busy: null === Er || void 0 === Er ? void 0 : Er.busy.has("apart"),
                apart: () => {
                  gr.tap("apart", (() => {
                    pr("apart")
                  }))
                }
              }), (0, RV.jsx)(VZ.k, {
                onClick: Xr
              })]
            })]
          }), Er && zr && (0, RV.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, RV.jsxs)("div", {
              className: Xx()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Fr
              }),
              children: [(0, RV.jsx)(An, {
                kind: "Power",
                label: nr(`${DS}batMade`),
                number: Fr ? `\u26a1 ${gR(hr)}/s` : "\u2014",
                note: nr(`${DS}batMadeNote`),
                share: Fr ? hr / Ir : void 0,
                onExplain: () => {
                  Ur(`${DS}batWhy_made`)
                }
              }), (0, RV.jsx)(fn, {
                kind: "Power",
                step: Fr ? xS(hr, Ir) : 0,
                planned: !Fr
              }), (0, RV.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Ur(`${DS}batWhy_store`)
                },
                children: [(0, RV.jsx)(wn, {
                  max: 100,
                  bands: [{
                    upTo: Fr ? Ar : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, RV.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, RV.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Fr ? nr(`${DS}batStoredOf`, {
                      amount: gR(ar),
                      cap: gR(zr.baf2BatIslandCap)
                    }) : nr(`${DS}batWillHold`, {
                      cap: Qr
                    })
                  }), (0, RV.jsx)("span", {
                    children: nr(`${DS}batAdds`, {
                      cap: Qr
                    })
                  }), Fr && (0, RV.jsx)("small", {
                    children: nr(`${DS}batBreakNote`, {
                      cap: Qr
                    })
                  })]
                })]
              }), (0, RV.jsx)(fn, {
                kind: "Power",
                step: Fr ? xS(cr, Ir) : 0,
                planned: !Fr
              }), (0, RV.jsx)(An, {
                kind: "Power",
                label: nr(`${DS}batUsed`),
                number: Fr ? `\u26a1 ${gR(cr)}/s` : "\u2014",
                note: nr(`${DS}batUsedNote`),
                share: Fr ? cr / Ir : void 0,
                onExplain: () => {
                  Ur(`${DS}batWhy_used`)
                }
              })]
            }), (0, RV.jsx)(kn, {
              text: nr(br, Gr),
              tone: tr,
              explained: Br
            }), Dr ? (0, RV.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: nr(`${DS}rxNotYours`)
            }) : !Fr && (0, RV.jsxs)(RV.Fragment, {
              children: [(0, RV.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, RV.jsx)(Tn, {
                  kind: "battery",
                  dims: Er.dims,
                  cap: zr.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: rr => {
                    gr.resize(rr)
                  }
                }), (0, RV.jsx)(Yn, {
                  on: Er.guide,
                  label: nr(`${DS}rxGuide`),
                  toggle: () => {
                    gr.toggleGuide()
                  }
                }), zr.baf2BatCanFill && (0, RV.jsx)(VZ.n, {
                  disabled: !oR("battery", zr.baf2BatNeed) || Er.busy.has("fill"),
                  onClick: () => {
                    gr.tap("fill", (() => {
                      pr("fill")
                    }))
                  },
                  children: nr(`${DS}rxFill`)
                })]
              }), (0, RV.jsx)(zS, {
                need: zr.baf2BatNeed,
                kind: "battery",
                explain: Ur
              })]
            })]
          })]
        })
      })
    }
    const KS = "buildAFactory2Game:",
      LS = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function lS(rr, Wr) {
      return rr === hd ? null : Wr ? "#4a4440" : rr < bd ? LS[rr - cd] : rr === bd ? "#3fd0f0" : rr === Gd ? "#2c3e4c" : "#55585e"
    }

    function QS(rr) {
      let {
        inner: Wr,
        looks: or,
        layer: mr,
        setLayer: xr,
        glow: Vr,
        melted: Zr,
        explain: dr
      } = rr;
      const {
        t: Rr
      } = (0, Bx.v)(), [gr, Xr, nr] = Wr, Sr = Math.max(0, Math.min(Xr - 1, mr)), Er = [];
      for (let Nr = 0; Nr < nr; Nr++)
        for (let rr = 0; rr < gr; rr++) {
          var Br;
          const Wr = null !== (Br = or[(Sr * nr + Nr) * gr + rr]) && void 0 !== Br ? Br : hd,
            mr = lS(Wr, Zr),
            xr = Wr >= cd && Wr < bd;
          Er.push(null === mr ? (0, RV.jsx)("circle", {
            cx: rr + .5,
            cy: Nr + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${rr},${Nr}`) : (0, RV.jsx)("rect", {
            x: rr + .06,
            y: Nr + .06,
            width: .88,
            height: .88,
            fill: mr,
            opacity: xr && !Zr ? .5 + .5 * Vr : 1,
            onClick: rr => {
              rr.stopPropagation();
              const or = XS(Wr);
              dr(or.key, or.params)
            }
          }, `${rr},${Nr}`))
        }
      return (0, RV.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, RV.jsx)("svg", {
          className: Xx()("Baf2RxMapGrid", {
            Melted: Zr
          }),
          viewBox: `0 0 ${Math.max(1,gr)} ${Math.max(1,nr)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Rr(`${KS}rxWhy_core`),
          onClick: () => {
            dr(`${KS}rxWhy_core`, {})
          },
          children: Er
        }), Xr > 1 && (0, RV.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, RV.jsx)("button", {
            type: "button",
            "aria-label": Rr(`${KS}rxLayerDown`),
            disabled: Sr <= 0,
            onClick: () => {
              xr(Sr - 1)
            },
            children: "\u25bc"
          }), (0, RV.jsxs)("span", {
            children: [(0, RV.jsx)("span", {
              className: "HideNarrow",
              children: Rr(`${KS}rxLayer`, {
                n: String(Sr + 1),
                of: String(Xr)
              })
            }), (0, RV.jsx)("span", {
              className: "ShowNarrow",
              children: Rr(`${KS}rxLayerShort`, {
                n: String(Sr + 1),
                of: String(Xr)
              })
            })]
          }), (0, RV.jsx)("button", {
            type: "button",
            "aria-label": Rr(`${KS}rxLayerUp`),
            disabled: Sr >= Xr - 1,
            onClick: () => {
              xr(Sr + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const FS = "buildAFactory2Game:",
      aS = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: ld,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: sd,
        kind: "red"
      }],
      CS = [50, ld, 100];

    function AS(rr) {
      let {
        stats: Wr,
        t: or,
        explain: mr
      } = rr;
      const xr = Id(Wr),
        Vr = Math.max(1, Wr.fuelHeat, Wr.cooling, Wr.size),
        Zr = [
          ["fuel", `${FS}rxBarRods`, Wr.fuelHeat],
          ["cooling", `${FS}rxBarCooling`, Wr.cooling],
          ["size", `${FS}rxBarSize`, Wr.size]
        ];
      return (0, RV.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          mr(`${FS}rxWhy_bars`)
        },
        children: [(0, RV.jsx)("span", {
          className: "Baf2RxMostLine",
          children: or(`${FS}rxMost`, {
            amount: gR(Math.min(Wr.fuelHeat, Wr.cooling, Wr.size))
          })
        }), (0, RV.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Zr.map((rr => {
            let [Wr, mr, Zr] = rr;
            return (0, RV.jsxs)("span", {
              className: Xx()("Baf2RxMostBar", Wr, {
                Low: Wr === xr
              }),
              children: [(0, RV.jsx)("small", {
                children: or(mr)
              }), (0, RV.jsx)("i", {
                children: (0, RV.jsx)("b", {
                  style: {
                    width: 100 * Zr / Vr + "%"
                  }
                })
              })]
            }, Wr)
          }))
        })]
      })
    }

    function fS(rr) {
      var Wr;
      let {
        view: or,
        heat: xr,
        settle: Vr,
        settleLine: Zr,
        settleBad: dr,
        explain: Rr
      } = rr;
      const {
        t: gr
      } = (0, Bx.v)(), {
        status: Xr
      } = or, nr = Xr.baf2RxAt.join(","), [Sr, Er] = (0, mr.useState)((() => gS(or.inner)));
      (0, mr.useEffect)((() => {
        Er(gS(or.inner))
      }), [nr, or.inner[1]]);
      const Br = null !== (Wr = or.plan) && void 0 !== Wr ? Wr : Pd(Xr),
        Nr = or.plan ? or.plan.powerPerUnit : Xr.baf2RxStats[8],
        Ur = null === xr ? null : "alarm" === (zr = Yd(Xr)) ? "red" : "hot" === zr ? "hot" : "warm" === zr ? "warm" : "cold";
      var zr;
      const Dr = !Xr.baf2RxFormed && function(rr, Wr) {
          return 0 !== (rr.baf2RxFlags & Wr)
        }(Xr, br),
        pr = Xr.baf2RxDamage,
        Kr = Xr.baf2RxDamageTrend;
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2RxCore", null !== Ur && void 0 !== Ur ? Ur : "plan"),
        children: [(0, RV.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, RV.jsx)(QS, {
            inner: or.inner,
            looks: or.looks,
            layer: Sr,
            setLayer: Er,
            glow: Xr.baf2RxFormed ? Xr.baf2RxThrottle / 100 : 1,
            melted: Dr,
            explain: Rr
          }), (0, RV.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Rr(`${FS}rxWhy_heat`)
            },
            children: [null !== xr ? (0, RV.jsxs)(RV.Fragment, {
              children: [(0, RV.jsx)("b", {
                children: gr(`${FS}rxHeatPct`, {
                  pct: String(xr)
                })
              }), (0, RV.jsx)("span", {
                className: Xx()("Baf2RxBand", Ur),
                children: gr(`${FS}rxBand_${Ur}`)
              })]
            }) : (0, RV.jsx)("b", {
              children: gr(`${FS}rxHeat`)
            }), null !== Zr && (0, RV.jsx)("span", {
              className: Xx()("Baf2RxSettle", {
                Bad: dr
              }),
              children: Zr
            }), pr >= 1 && (0, RV.jsxs)("span", {
              className: Xx()("Baf2RxDamage", Kr),
              children: [gr(`${FS}rxDamageLine`, {
                pct: String(pr)
              }), " \xb7 ", gr(`${FS}rxDamage_${Kr}`), (0, RV.jsx)("i", {
                children: (0, RV.jsx)("b", {
                  style: {
                    width: `${Math.min(100,pr)}%`
                  }
                })
              })]
            })]
          }), (0, RV.jsx)(wn, {
            max: sd,
            bands: aS,
            ticks: CS,
            now: xr,
            settle: Vr,
            settleTone: dr ? "bad" : null,
            onExplain: () => {
              Rr(`${FS}rxWhy_heat`)
            }
          })]
        }), (0, RV.jsx)(AS, {
          stats: Br,
          t: gr,
          explain: Rr
        }), Nr > 0 && (0, RV.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Rr(`${FS}rxWhy_perPellet`)
          },
          children: gr(`${FS}rxPerPellet`, {
            amount: gR(Nr)
          })
        })]
      })
    }

    function wS(rr, Wr) {
      var or;
      if (!rr.baf2RxStore) return {
        note: Wr(`${FS}rxUpTo`, {
          amount: gR(rr.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [mr, xr] = rr.baf2RxStore, Vr = xr > 0 ? mr / xr : 0, Zr = String(Math.floor(100 * Vr)), dr = null !== (or = rr.baf2RxStoreNetPerS) && void 0 !== or ? or : 0, Rr = function(rr) {
        var Wr, or;
        const [mr, xr] = null !== (Wr = rr.baf2RxStore) && void 0 !== Wr ? Wr : [0, 0], Vr = null !== (or = rr.baf2RxStoreNetPerS) && void 0 !== or ? or : 0;
        return xr > 0 && mr >= xr - 1 ? "running" === rr.baf2RxState ? `${sn}rxStoreFull` : `${sn}rxStoreFullOnly` : Vr > .05 ? `${sn}rxStoreLine` : Vr < -.05 ? "running" === rr.baf2RxState ? `${sn}rxStoreUsesMore` : `${sn}rxStoreDraining` : `${sn}rxStorePct`
      }(rr);
      return {
        note: Wr(Rr, Rr === `${FS}rxStoreLine` ? {
          pct: Zr,
          time: ZV(Wr, (xr - mr) / dr)
        } : {
          pct: Zr
        }),
        share: Vr
      }
    }

    function OS(rr) {
      let {
        view: Wr,
        explain: or,
        preview: mr
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), {
        status: Vr
      } = Wr, Zr = fd(Od(...Wr.dims)), dr = mS(Vr), Rr = Math.min(Math.round(Vr.baf2RxFuel), Zr.fuel), gr = "running" === Vr.baf2RxState, Xr = gr ? xS(Vr.baf2RxOut, Vr.baf2RxMaxNow) : 0, nr = function(rr, Wr, or) {
        const mr = rS(rr),
          xr = "cryo" === mr.ES,
          Vr = or ? or.coolantSecs : mr.pct >= 100 && rr.baf2RxOut >= 1 ? oS(rr, rr.baf2RxThrottle).coolantSecs : null;
        let Zr, dr = !1;
        if (mr.pct < 100) {
          const or = 1 === mr.makersShort,
            Vr = !xr && rr.baf2RxCryoOpen ? "OrCryo" : "";
          Zr = mr.makersShort > 0 ? Wr(xr ? `${FS}rxCryoAddMixer${or?"":"s"}` : `${FS}rxWaterAddCondenser${or?"":"s"}${Vr}`, {
            count: String(mr.makersShort)
          }) : Wr(`${FS}rxWaterNeeds`, {
            rate: un(mr.needPerS)
          })
        } else if (null !== Vr) Zr = Wr(`${FS}rxWaterRunsOut`, {
          time: ZV(Wr, Vr)
        });
        else if (mr.waterBeside > 0) Zr = Wr(`${FS}rxCryoPlusWater`, {
          rate: un(mr.waterBeside)
        });
        else {
          const rr = function(rr) {
            return rr.inPerS <= 0 ? "rxWaterNoSupply" : rr.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(mr);
          dr = "rxWaterNoSupply" === rr, Zr = Wr(`${FS}${rr}`, {
            amount: gR(mr.stored)
          })
        }
        return {
          kind: xr ? "Cryo" : "Water",
          label: Wr(xr ? `${FS}rxCryo` : `${FS}rxWater`),
          number: `${un(mr.usePerS)}/s`,
          preview: or ? `${un(or.coolPerS)}/s` : null,
          note: Zr,
          tone: "noWater" === rr.baf2RxState ? "danger" : dr ? "warn" : (Rr = mr.pct, gr = Vr, Rr < 100 ? "danger" : null === gr ? null : gr < 300 ? "danger" : "warn"),
          share: mr.pct / 100,
          why: xr ? `${FS}rxWhy_cryo` : `${FS}rxWhy_water`,
          short: mr.pct < 100
        };
        var Rr, gr
      }(Vr, xr, mr), Sr = mR(Vr, Zr.waste, dr), Er = wS(Vr, xr), Br = oS(Vr, Vr.baf2RxTarget), Nr = gr && Math.abs(Br.settle - Vr.baf2RxHeat) >= 3, Ur = mr ? mr.pelletsPerMin / 60 : null;
      return (0, RV.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RV.jsx)(An, {
            kind: "Fuel",
            label: xr(`${FS}rxFuel`),
            number: String(Rr),
            preview: null !== Ur && Ur > 0 && Vr.baf2RxFuel > 0 ? ZV(xr, Vr.baf2RxFuel / Ur) : null,
            note: Vr.baf2RxFuel <= 0 ? xr(`${FS}rxFuelEmpty`) : dr > 0 ? xr(`${FS}rxFuelLeft`, {
              time: ZV(xr, Vr.baf2RxFuel / dr)
            }) : xr(1 === Rr ? `${FS}rxFuelPellet` : `${FS}rxFuelPellets`),
            tone: "noFuel" === Vr.baf2RxState ? "danger" : Vr.baf2RxFuel < 2 ? "warn" : null,
            share: Vr.baf2RxFuel / Zr.fuel,
            onExplain: () => {
              or(`${FS}rxWhy_fuel`)
            }
          }), (0, RV.jsx)(An, {
            kind: nr.kind,
            label: nr.label,
            number: nr.number,
            preview: nr.preview,
            note: nr.note,
            tone: nr.tone,
            share: nr.share,
            onExplain: () => {
              or(nr.why)
            }
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RV.jsx)(fn, {
            kind: "Fuel",
            step: Xr,
            short: "noFuel" === Vr.baf2RxState
          }), (0, RV.jsx)(fn, {
            kind: nr.kind,
            step: Xr,
            short: nr.short || "noWater" === Vr.baf2RxState
          })]
        }), (0, RV.jsx)(fS, {
          view: Wr,
          heat: Vr.baf2RxHeat,
          settle: Math.min(sd, Br.settle),
          settleLine: Nr ? xr(`${FS}rxHeatSettles`, {
            pct: String(Math.round(Br.settle)),
            time: ZV(xr, Br.settleS)
          }) : null,
          settleBad: Br.settle > 100,
          explain: or
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RV.jsx)(fn, {
            kind: "Power",
            step: Xr
          }), (0, RV.jsx)(fn, {
            kind: "Waste",
            step: gr && Vr.baf2RxFuel - Vr.baf2RxPu > 0 ? Xr : 0,
            short: Sr.full
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RV.jsx)(An, {
            kind: "Power",
            label: xr(`${FS}rxPowerOut`),
            number: `\u26a1 ${gR(Vr.baf2RxOut)}/s`,
            preview: mr ? gR(mr.out) : null,
            note: Er.note,
            share: Er.share,
            onExplain: () => {
              or(`${FS}rxWhy_power`)
            }
          }), (0, RV.jsx)(An, {
            kind: "Waste",
            label: xr(`${FS}rxWaste`),
            number: `${Math.floor(Vr.baf2RxWaste)}/${Zr.waste}`,
            note: Sr.full ? xr(`${FS}rxWasteFull`) : null !== Sr.fullInS ? xr(`${FS}rxWasteFullIn`, {
              time: ZV(xr, Sr.fullInS)
            }) : xr(`${FS}rxWasteSpent`),
            tone: "wasteFull" === Vr.baf2RxState ? "danger" : Sr.full ? "warn" : null,
            share: Vr.baf2RxWaste / Zr.waste,
            onExplain: () => {
              or(`${FS}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function kS(rr) {
      let {
        view: Wr,
        explain: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = Wr.plan;
      if (!xr) return null;
      const Vr = xr.fuelHeat <= 0 ? null : xr.cooling > 0 ? Math.min(sd, 100 * xr.fuelHeat / xr.cooling) : sd,
        Zr = mr(`${FS}rxPlanAtFull`);
      return (0, RV.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, RV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RV.jsx)(An, {
            kind: "Fuel",
            label: mr(`${FS}rxFuel`),
            number: mr(`${FS}rxPlanPerMin`, {
              amount: XR(xr.pelletsPerMin)
            }),
            note: mr(`${FS}rxPlanPellets`),
            onExplain: () => {
              or(`${FS}rxWhy_fuel`)
            }
          }), (0, RV.jsx)(An, {
            kind: "Water",
            label: mr(`${FS}rxWater`),
            number: `${un(xr.waterPerS)}/s`,
            note: Wr.status.baf2RxCryoOpen && xr.waterPerS > 0 ? mr(`${FS}rxPlanOrCryo`, {
              rate: un(Hd(xr, VW.d) * VW.i)
            }) : Zr,
            onExplain: () => {
              or(`${FS}rxWhy_water`)
            }
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RV.jsx)(fn, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, RV.jsx)(fn, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, RV.jsx)(fS, {
          view: Wr,
          heat: null,
          settle: Vr,
          settleLine: null === Vr ? null : mr(`${FS}rxPlanHeat`, {
            pct: String(Math.round(Vr))
          }),
          settleBad: null !== Vr && Vr > 100,
          explain: or
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RV.jsx)(fn, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, RV.jsx)(fn, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, RV.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RV.jsx)(An, {
            kind: "Power",
            label: mr(`${FS}rxPowerOut`),
            number: `\u26a1 ${gR(xr.max)}/s`,
            note: Zr,
            onExplain: () => {
              or(`${FS}rxWhy_power`)
            }
          }), (0, RV.jsx)(An, {
            kind: "Waste",
            label: mr(`${FS}rxWaste`),
            number: mr(`${FS}rxPlanPerMin`, {
              amount: XR(xr.pelletsPerMin)
            }),
            note: mr(`${FS}rxWasteSpent`),
            onExplain: () => {
              or(`${FS}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const hS = "buildAFactory2Game:";

    function cS(rr, Wr) {
      return 0 !== (rr.baf2RxFlags & Wr)
    }

    function bS(rr) {
      var Wr, or;
      let {
        store: xr,
        close: Vr
      } = rr;
      const {
        t: Zr
      } = (0, Bx.v)(), dr = Jn(xr), {
        explained: Rr,
        hinting: gr,
        explain: Xr,
        explainOnce: nr
      } = On("baf2RxExplained"), Sr = (0, mr.useCallback)(((rr, Wr) => {
        Xr(Zr(rr, Wr))
      }), [Xr, Zr]), Er = (0, mr.useCallback)(((rr, Wr) => {
        nr(rr, Zr(rr, Wr))
      }), [nr, Zr]), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1), Dr = null === dr || void 0 === dr ? void 0 : dr.status, pr = null === Dr || void 0 === Dr ? void 0 : Dr.baf2RxAt.join(","), Kr = !0 === (null === Dr || void 0 === Dr ? void 0 : Dr.baf2RxFormed);
      (0, mr.useEffect)((() => {
        zr(!1), Nr(!1)
      }), [pr, Kr]), (0, mr.useEffect)((() => () => {
        xr.closed()
      }), [xr]);
      const Lr = void 0 !== Dr && cS(Dr, er),
        lr = Dr ? Kr ? Yd(Dr) : null !== dr && void 0 !== dr && dr.plan ? function(rr, Wr) {
          if (rr <= 0) return "off";
          if (Wr <= 0) return "alarm";
          const or = 100 * rr / Wr;
          return or < 50 ? "calm" : or < vd ? "warm" : or <= 100 ? "hot" : "alarm"
        }(dr.plan.fuelHeat, dr.plan.cooling) : "off" : "off",
        Qr = Dr ? yd(Dr) : null,
        Fr = dr ? Kr ? dS(dr.status) : function(rr) {
          var Wr, or;
          const {
            status: mr
          } = rr;
          return RS({
            left: mr.baf2RxNeed.reduce(((rr, Wr) => {
              let [, or] = Wr;
              return rr + or
            }), 0),
            bad: mr.baf2RxBad,
            rods: null !== (Wr = null === (or = rr.plan) || void 0 === or ? void 0 : or.rods) && void 0 !== Wr ? Wr : 0,
            canFill: cS(mr, Gr),
            melted: cS(mr, br),
            idle: rr.looks.reduce(((rr, Wr) => rr + (Wr === Gd ? 1 : 0)), 0)
          })
        }(dr) : null,
        ar = gr && null !== Fr && ("ok" === Fr.tone || "info" === Fr.tone),
        Cr = Dr ? function(rr) {
          const Wr = 0 !== (rr.baf2RxFlags & hr),
            or = rr.baf2RxHeat < Fd;
          return 0 !== (rr.baf2RxFlags & br) || or && (Wr || !rr.baf2RxFormed) ? null : rr.baf2RxFormed && !Wr ? {
            key: `${Td}rxApartScram`,
            params: {}
          } : {
            key: `${Td}rxApartCooling`,
            params: {
              pct: String(Fd)
            }
          }
        }(Dr) : null,
        [Ar, fr, wr] = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.dims) && void 0 !== Wr ? Wr : [0, 0, 0],
        Or = `${Ar}\xd7${fr}\xd7${wr}`;
      return (0, RV.jsx)(xZ.c, {
        close: Vr,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RV.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, RV.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RV.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RV.jsx)(Hn, {
                mood: lr
              }), (0, RV.jsxs)("div", {
                children: [(0, RV.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Zr(`${hS}rxTitle`)
                }), dr && (0, RV.jsxs)("p", {
                  className: Xx()("Baf2RxSubtitle", Kr && (null === Qr || void 0 === Qr ? void 0 : Qr.tone)),
                  children: [Kr && !Lr ? (0, RV.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Zr(`${hS}rxChangeSize`),
                    onClick: () => {
                      if (!Dr) return;
                      const rr = cS(Dr, hr);
                      var Wr;
                      (Wr = {
                        scram: rr,
                        heat: Dr.baf2RxHeat
                      }).scram && Wr.heat < Fd ? Nr(!0) : Sr(rr ? `${hS}rxResizeCooling` : `${hS}rxResizeHot`, {
                        pct: String(Fd)
                      })
                    },
                    children: [Or, " \u270e"]
                  }) : Or, " \xb7 ", Zr(Kr ? null !== (or = null === Qr || void 0 === Qr ? void 0 : Qr.label) && void 0 !== or ? or : `${hS}rxState_running` : `${hS}rxSubPlanShort`)]
                })]
              })]
            }), (0, RV.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [dr && !Lr && (0, RV.jsx)(qn, {
                kind: "reactor",
                busy: dr.busy.has("apart"),
                whyNot: Cr ? () => {
                  Sr(Cr.key, Cr.params)
                } : null,
                apart: () => {
                  xr.tap("apart", (() => {
                    xr.send("apart")
                  }))
                }
              }), (0, RV.jsx)(VZ.k, {
                onClick: Vr
              })]
            })]
          }), dr && Fr && (0, RV.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Kr ? (0, RV.jsx)(OS, {
              view: dr,
              explain: Sr,
              preview: WS(dr.status)
            }) : (0, RV.jsx)(kS, {
              view: dr,
              explain: Sr
            }), (0, RV.jsx)(kn, {
              text: ar ? `${VS(Zr,Fr)} ${Zr(`${hS}rxTapHint`)}` : VS(Zr, Fr),
              tone: Fr.tone,
              explained: Rr
            }), Lr ? (0, RV.jsxs)(RV.Fragment, {
              children: [(0, RV.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Zr(`${hS}rxNotYours`)
              }), (0, RV.jsx)(en, {
                status: dr.status,
                store: xr,
                readOnly: !0
              })]
            }) : Kr && !Ur ? (0, RV.jsxs)(RV.Fragment, {
              children: [(0, RV.jsx)(NS, {
                view: dr,
                store: xr,
                explain: Sr,
                explainOnce: Er
              }), void 0 !== dr.status.baf2RxLayout && bn(dr.status) && (0, RV.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, RV.jsx)(en, {
                  status: dr.status,
                  store: xr,
                  readOnly: !1,
                  bare: !0
                }), (0, RV.jsx)(tn, {
                  status: dr.status,
                  store: xr,
                  busy: dr.busy.has("fill")
                })]
              })]
            }) : (0, RV.jsxs)(RV.Fragment, {
              children: [(0, RV.jsx)(US, {
                view: dr,
                store: xr,
                keepSize: Kr ? () => {
                  zr(!1)
                } : void 0
              }), rR(dr.dims, dr.status.baf2RxDims) && (0, RV.jsx)(zS, {
                need: dr.status.baf2RxNeed,
                explain: Sr
              }), (0, RV.jsx)(en, {
                status: dr.status,
                store: xr,
                readOnly: !1
              })]
            }), Br && (0, RV.jsx)(Mn, {
              id: "baf2ResizeTitle",
              title: `${hS}rxResizeConfirmTitle`,
              body: `${hS}rxResizeConfirmBody`,
              yes: `${hS}rxChangeSize`,
              cancel: () => {
                Nr(!1)
              },
              confirm: () => {
                Nr(!1), zr(!0)
              }
            })]
          })]
        })
      })
    }
    class GS {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(rr) {
        this.view = rr;
        for (const Wr of this.listeners) Wr()
      }
      get() {
        return this.view
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function tS(rr) {
      let {
        requests: Wr,
        store: or,
        power: xr,
        water: Vr,
        reactor: Zr,
        battery: dr,
        collider: Rr,
        terminal: gr,
        quests: Xr,
        tutorial: nr,
        close: Sr,
        leave: Er,
        askIslands: Br,
        showCore: Nr,
        openSocial: Ur
      } = rr;
      const {
        userContext: zr
      } = (0, nd.d)(), Dr = Xd.featureFlags.useSocialFeatures && zr.isLoggedIn(), [pr, Kr] = (0, mr.useState)((() => or.get()));
      (0, mr.useEffect)((() => or.subscribe((() => {
        Kr(or.get())
      }))), [or]);
      const Lr = "islands" === (null === pr || void 0 === pr ? void 0 : pr.kind) ? pr.backToCore : void 0;
      return (0, RV.jsxs)(TZ, {
        requests: Wr,
        children: ["core" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(uX, {
          view: pr.core,
          close: Sr,
          askIslands: Br
        }), "dropMap" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(yX, {
          message: pr.dropMap,
          quests: Xr,
          close: Sr,
          leave: Er
        }), "islands" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(Bn, {
          message: pr.islands,
          arrivedAtMs: pr.arrivedAtMs,
          close: Lr ? () => {
            Nr(Lr)
          } : Sr,
          leave: Er,
          openSocial: Dr ? Ur : null
        }), "quests" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(XX, {
          store: Xr,
          tutorial: nr,
          close: Sr
        }), "transfer" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(kg, {
          message: pr.transfer,
          arrivedAtMs: pr.arrivedAtMs,
          close: Sr,
          leave: Er
        }), "power" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(EZ, {
          store: xr,
          close: Sr
        }), "water" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(uZ, {
          store: Vr,
          close: Sr
        }), "reactor" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(bS, {
          store: Zr,
          close: Sr
        }), "battery" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(pS, {
          store: dr,
          close: Sr
        }), "collider" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(YR, {
          store: Rr,
          close: Sr
        }), "terminal" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, RV.jsx)(Cn, {
          store: gr,
          close: Sr,
          send: rr => {
            Wr.send(ZW, rr)
          }
        })]
      })
    }
    var eS = or(64064);

    function IS(rr, Wr) {
      return rr.distSq - Wr.distSq
    }
    class vS {
      constructor() {
        this.list = [], this.pool = []
      }
      add(rr, Wr, or, mr) {
        let xr = this.pool[this.list.length];
        xr || (xr = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Wr,
          liftRem: or,
          dot: mr
        }, this.pool.push(xr)), xr.x = rr.x, xr.y = rr.y, xr.distSq = rr.distSq, xr.element = Wr, xr.liftRem = or, xr.dot = mr, this.list.push(xr)
      }
    }
    class MS {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = rr, this.sizes = new WeakMap, this.observer = new ResizeObserver((rr => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Wr of rr) {
            const rr = Wr.borderBoxSize[0];
            "dot" !== Wr.target.dataset.crowded && 0 !== rr.inlineSize && 0 !== rr.blockSize && this.sizes.set(Wr.target, {
              width: rr.inlineSize,
              height: rr.blockSize
            })
          }
        })), this.remPx = 16, this.pn = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Dp = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Dp)
      }
      observe(rr) {
        this.observer.observe(rr)
      }
      unobserve(rr) {
        this.observer.unobserve(rr)
      }
      run(rr) {
        const Wr = rr.list;
        Wr.sort(IS);
        const or = this.pxPerVw,
          mr = this.pxPerVh;
        this.pn.length = 0, this.hud && this.pn.push(...this.hud.boxes(performance.now()));
        for (const Vr of Wr) {
          var xr;
          const rr = this.sizes.get(Vr.element);
          let Wr = "no";
          if (rr && rr.width > 0) {
            const xr = Vr.x * or,
              Zr = Vr.y * mr - Vr.liftRem * this.remPx;
            this.fit(xr, Zr, rr.width, rr.height) || (Wr = Vr.dot && this.fit(xr, Zr, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (xr = Vr.element.dataset.crowded) && void 0 !== xr ? xr : "no") !== Wr && ("no" === Wr ? delete Vr.element.dataset.crowded : Vr.element.dataset.crowded = Wr), "hidden" !== Wr && (0, eS.d)(Vr.element, Vr.x, Vr.y)
        }
        Wr.length = 0
      }
      fit(rr, Wr, or, mr) {
        const xr = rr - or / 2,
          Vr = rr + or / 2,
          Zr = Wr - mr,
          dr = this.pn;
        for (let Rr = 0; Rr < dr.length; Rr += 4)
          if (xr < dr[Rr + 1] - 2 && Vr > dr[Rr] + 2 && Zr < dr[Rr + 3] - 2 && Wr > dr[Rr + 2] + 2) return !1;
        return dr.push(xr, Vr, Zr, Wr), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Dp)
      }
    }
    const JS = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class qS {
      constructor() {
        this.cards = JS.map((rr => document.getElementsByClassName(rr))), this.watched = JS.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(rr) {
        rr - this.refreshedAt > 1e3 && (this.refreshedAt = rr, this.stale = !0);
        for (let or = 0; or < this.cards.length; or++) {
          var Wr;
          const rr = null !== (Wr = this.cards[or][0]) && void 0 !== Wr ? Wr : null;
          rr !== this.watched[or] && this.watch(or, rr)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let rr = 0; rr < this.watched.length; rr++) this.watch(rr, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const rr = this.list;
        rr.length = 0;
        for (const Wr of this.watched) {
          if (!Wr || Wr.closest(".NoRoom")) continue;
          const or = Wr.getBoundingClientRect();
          let mr = or.top,
            xr = or.bottom;
          if (Wr === this.watched[0] && this.hud) {
            const rr = this.hud.getBoundingClientRect();
            mr = Math.max(mr, rr.top), xr = Math.min(xr, rr.bottom)
          }
          or.width > 0 && xr > mr && rr.push(or.left, or.right, mr, xr)
        }
      }
      watch(rr, Wr) {
        const or = this.watched[rr];
        var mr, xr;
        (or && this.sizes.unobserve(or), this.watched[rr] = Wr, this.stale = !0, Wr && this.sizes.observe(Wr), 0 === rr) && (null === (mr = this.hud) || void 0 === mr || mr.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.closest(".Baf2QuestHud")) && void 0 !== xr ? xr : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var HS = or(64069);
    class uS {
      constructor(rr) {
        this.onElement = rr, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(rr) {
        const Wr = [];
        for (let or = 0; or + 4 < rr.length; or += 5) {
          const mr = [rr[or], rr[or + 1], rr[or + 2]];
          Wr.push({
            key: mr.join(","),
            pos: mr,
            status: Ym[rr[or + 3]],
            kind: zW[rr[or + 4]]
          })
        }
        this.markers = Wr, this.keys = new Set(Wr.map((rr => {
          let {
            key: Wr
          } = rr;
          return Wr
        }))), this.notify()
      }
      covers(rr) {
        return this.keys.has(rr)
      }
      get() {
        return this.markers
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      bind(rr) {
        let Wr = this.refs.get(rr);
        return Wr || (Wr = Wr => {
          const or = this.elements.get(rr);
          var mr, xr;
          or && (null === (mr = this.onElement) || void 0 === mr || mr.call(this, or, !1));
          Wr ? (this.elements.set(rr, Wr), null === (xr = this.onElement) || void 0 === xr || xr.call(this, Wr, !0)) : (this.elements.delete(rr), this.refs.delete(rr))
        }, this.refs.set(rr, Wr)), Wr
      }
      onAfterRender(rr, Wr, or) {
        for (const mr of this.markers) {
          const xr = this.elements.get(mr.key);
          if (!xr) continue;
          const Vr = (0, HS.e)(xr, rr, Wr, mr.pos, 1.05, 24);
          Vr && or.add(Vr, xr, .45, !0)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    }
    const TS = {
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
    const YS = (0, mr.memo)((function(rr) {
        let {
          status: Wr,
          kind: or,
          bindRef: mr
        } = rr;
        const {
          t: xr
        } = (0, Bx.v)(), Vr = function(rr, Wr) {
          var or;
          if ("noFuel" === rr) {
            var mr, xr;
            const rr = null === (mr = QW[Wr]) || void 0 === mr || null === (xr = mr.fuels) || void 0 === xr ? void 0 : xr.find((rr => TW.includes(rr)));
            return null !== rr && void 0 !== rr ? rr : TS.noFuel
          }
          return void 0 !== (null === (or = QW[Wr]) || void 0 === or ? void 0 : or.cryoMade) ? "noOutlet" === rr ? "Fluid Pipe" : "noInput" === rr ? "Biomass" : TS[rr] : TS[rr]
        }(Wr, or);
        return (0, RV.jsxs)("div", {
          className: Xx()("Baf2StallMarker", Wr),
          ref: mr,
          hidden: !0,
          children: [Vr && (0, RV.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, RV.jsx)(Ux.b, {
              itemName: Vr,
              amount: 0
            })
          }), (0, RV.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Wr ? "?" : "!"
          }), (0, RV.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: xr(`buildAFactory2Game:stallTag_${Wr}`)
          })]
        })
      })),
      sS = (0, mr.memo)((function(rr) {
        let {
          controller: Wr
        } = rr;
        const [or, xr] = (0, mr.useState)((() => Wr.get()));
        return (0, mr.useEffect)((() => (xr(Wr.get()), Wr.subscribe((() => {
          xr(Wr.get())
        })))), [Wr]), (0, RV.jsx)("div", {
          className: "Baf2StallMarkers",
          children: or.map((rr => (0, RV.jsx)(YS, {
            status: rr.status,
            kind: rr.kind,
            bindRef: Wr.bind(rr.key)
          }, rr.key)))
        })
      })),
      yS = Vo.o + 150;
    class iS {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(rr, Wr) {
        const or = Wr - rr;
        null === this.offset || or < this.offset ? this.offset = or : this.offset = Math.min(or, this.offset + .02 * (Wr - this.sampledAt)), this.sampledAt = Wr
      }
      toLocal(rr) {
        var Wr;
        return rr + (null !== (Wr = this.offset) && void 0 !== Wr ? Wr : 0) + yS
      }
    }
    var PS = or(64074);
    const jS = 15 * Math.PI / 180,
      rE = Math.SQRT2,
      WE = [4, 2];

    function oE(rr, Wr) {
      const or = [1 / 0, 1 / 0, 1 / 0],
        mr = [-1 / 0, -1 / 0, -1 / 0];
      for (const Rr of rr)
        for (let rr = 0; rr < 3; rr++) or[rr] = Math.min(or[rr], Rr[rr]), mr[rr] = Math.max(mr[rr], Rr[rr]);
      const xr = (or[0] + mr[0]) / 2,
        Vr = (or[1] + mr[1]) / 2,
        Zr = (or[2] + mr[2]) / 2;
      let dr = 0;
      for (const Rr of rr) dr = Math.max(dr, Math.hypot(Rr[0] - xr, Rr[1] - Vr, Rr[2] - Zr));
      return {
        x: xr,
        y: Vr,
        z: Zr,
        r: dr + Wr
      }
    }

    function mE(rr, Wr, or) {
      const mr = Wr.x - rr.x,
        xr = Wr.y - rr.y,
        Vr = Wr.z - rr.z,
        Zr = Math.sqrt(mr * mr + xr * xr + Vr * Vr);
      if (Zr <= Wr.r + 8) return 1;
      const dr = Wr.r / Zr,
        Rr = Math.sqrt(1 - dr * dr),
        gr = Rr < -rr.cosHalf,
        Xr = (mr * rr.dx + xr * rr.dy + Vr * rr.dz) / Zr;
      if (!gr && Xr < rr.cosHalf * Rr - rr.sinHalf * dr) return 0;
      const nr = or * rE * rr.frameMs * rr.pxPerBlock / (Zr - Wr.r);
      for (let Sr = 0; Sr < WE.length; Sr++)
        if (nr * WE[Sr] <= 1) return WE[Sr];
      return 1
    }

    function xE(rr, Wr) {
      return {
        name: rr,
        at: Wr,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const VE = [0, 0, 0];

    function ZE(rr, Wr, or) {
      let [, mr, xr, Vr, Zr, dr] = Wr;
      const Rr = Vo.i * (null !== Zr && void 0 !== Zr ? Zr : 1),
        gr = [];
      for (let Er = 0; Er < mr.length; Er += 3) gr.push([mr[Er] + .5, mr[Er + 1] + .65, mr[Er + 2] + .5]);
      const Xr = [];
      for (let Er = 0; Er < gr.length - 1; Er++) {
        const [rr, Wr] = [gr[Er], gr[Er + 1]];
        Xr.push([(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2])
      }
      const nr = gr.slice(1, -1),
        Sr = new Uint8Array(nr.length);
      for (const Er of null !== dr && void 0 !== dr ? dr : []) Sr[Er >> 1] |= 1 & Er ? 2 : 1;
      return {
        island: rr,
        length: nr.length,
        loop: Vr,
        cellsPerMs: Rr,
        edges: Xr,
        KE: nr,
        bounds: oE([...Xr, ...nr], .3),
        changed: !0,
        culled: !1,
        hide: Sr,
        items: xr.map((rr => {
          let [Wr, mr] = rr;
          return xE(Wr, (0, Vo.H)(Wr, mr, or, Rr).at)
        }))
      }
    }

    function dE(rr, Wr) {
      const {
        items: or
      } = rr;
      if (0 === or.length) return;
      const mr = rr.length / rr.cellsPerMs,
        xr = Math.floor((Wr - or[0].at) / mr) - 1;
      if (xr > 0)
        for (const Vr of or) Vr.at += xr * mr
    }

    function RE(rr, Wr) {
      const or = Math.min(Math.floor(Wr), rr.length - 1),
        mr = rr.hide[or];
      return 0 !== mr && 0 !== (mr & (Wr - or < .5 ? 1 : 2))
    }

    function gE(rr, Wr) {
      const or = Math.min(Math.floor(Wr), rr.length - 1),
        mr = Wr - or,
        xr = mr < .5,
        Vr = xr ? rr.edges[or] : rr.KE[or],
        Zr = xr ? rr.KE[or] : rr.edges[or + 1],
        dr = xr ? 2 * mr : 2 * mr - 1;
      VE[0] = Vr[0] + (Zr[0] - Vr[0]) * dr, VE[1] = Vr[1] + (Zr[1] - Vr[1]) * dr, VE[2] = Vr[2] + (Zr[2] - Vr[2]) * dr
    }
    const XE = Math.PI / 4;
    class nE {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new iS, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Dp = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(rr) {
        const Wr = performance.now();
        this.clock.sample(rr.baf2BeltLinesAt, Wr), this.queue(rr.baf2BeltLinesAt, rr, 0, null, null, 0), this.applyDue(Wr)
      }
      onMoves(rr) {
        const Wr = performance.now(),
          or = rr.baf2BeltMovesAt;
        this.clock.sample(or, Wr);
        for (const [mr, xr, Vr, Zr] of rr.baf2BeltMoveList) null === xr ? this.queue(or - Vr, null, mr, null, null, null !== Zr && void 0 !== Zr ? Zr : 0) : this.queue(or - Vr, null, mr, xr, null !== Zr && void 0 !== Zr ? Zr : null, 0);
        this.applyDue(Wr)
      }
      start(rr) {
        this.pool = new PS.e(rr, {
          scale: .3,
          yaw: XE
        }, 64), this.Dp(), window.addEventListener("resize", this.Dp)
      }
      onAfterRender(rr) {
        const {
          pool: Wr
        } = this;
        if (!Wr) return;
        const or = performance.now(),
          mr = or - this.lastRenderAt;
        this.lastRenderAt = or, mr < 100 && (this.frameMs += .1 * (mr - this.frameMs));
        const xr = or + this.frameMs;
        this.applyDue(xr);
        const Vr = rr.cameraPosition,
          Zr = Wr.follow(Vr);
        this.setView(rr, Vr);
        const dr = this.frame++;
        for (let Rr = 0; Rr < this.shown.length; Rr++) {
          const rr = this.shown[Rr],
            or = mE(this.view, rr.bounds, rr.cellsPerMs),
            mr = rr.culled && 0 !== or;
          if (rr.culled = 0 === or, !Zr && !rr.changed && !mr && (0 === or || (dr + Rr) % or !== 0)) continue;
          rr.changed = !1, rr.loop && (dE(rr, xr), (0, Vo.C)(rr.items, rr.length, xr, rr.cellsPerMs));
          let Vr = rr.length;
          for (let dr = 0; dr < rr.items.length; dr++) {
            const or = rr.items[dr],
              mr = (0, Vo.L)(or.at, Vr, xr, rr.cellsPerMs);
            if (Vr = mr - Vo.u, RE(rr, mr)) {
              null === or.kind || or.hidden || (or.kind.hide(or.slot), or.hidden = !0);
              continue
            }
            let Rr = or.kind;
            if (null === Rr) {
              if (Rr = Wr.kindOf(or.name), null === Rr) continue;
              or.kind = Rr, or.slot = Rr.take(), or.hidden = !0, or.drawn = NaN
            } else if (mr === or.drawn && !or.hidden && !Zr) continue;
            gE(rr, mr), Rr.write(or.slot, VE[0], VE[1], VE[2]), or.hidden = !1, or.drawn = mr
          }
        }
        Wr.commit()
      }
      dispose() {
        var rr;
        window.removeEventListener("resize", this.Dp), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (rr = this.pool) || void 0 === rr || rr.dispose(), this.pool = null
      }
      setView(rr, Wr) {
        const {
          cameraDir: or,
          lastDir: mr
        } = this, xr = rr.cameraDirection;
        for (let Xr = 0; Xr < 3; Xr++) mr[Xr] = or[Xr], or[Xr] = xr[Xr];
        const Vr = or[0] * mr[0] + or[1] * mr[1] + or[2] * mr[2],
          Zr = Number.isNaN(Vr) ? 0 : Math.acos(Math.min(1, Math.max(-1, Vr))),
          {
            width: dr,
            height: Rr
          } = this,
          gr = rr.tanHalfFovX;
        ! function(rr, Wr, or, mr, xr, Vr, Zr) {
          let dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          rr.x = Wr[0], rr.y = Wr[1], rr.z = Wr[2], rr.dx = or[0], rr.dy = or[1], rr.dz = or[2];
          const Rr = Math.min(Math.PI, Math.atan(Math.sqrt(mr * mr + xr * xr)) + jS + dr);
          rr.cosHalf = Math.cos(Rr), rr.sinHalf = Math.sin(Rr), rr.pxPerBlock = Vr / (2 * xr), rr.frameMs = Zr
        }(this.view, Wr, or, gr, gr * Rr / dr, Rr * window.devicePixelRatio, this.frameMs, Zr)
      }
      queue(rr, Wr, or, mr, xr, Vr) {
        const Zr = Math.max(this.clock.toLocal(rr), this.lastPendingAt);
        this.lastPendingAt = Zr, this.pending.push({
          at: Zr,
          lines: Wr,
          line: or,
          name: mr,
          pos: xr,
          idx: Vr
        })
      }
      applyDue(rr) {
        const {
          pending: Wr
        } = this;
        for (; this.pendingHead < Wr.length && Wr[this.pendingHead].at <= rr;) {
          const rr = Wr[this.pendingHead++];
          if (rr.lines) this.applyLines(rr.lines, rr.at), rr.lines = null;
          else {
            const Wr = this.lines.get(rr.line);
            Wr && this.applyMove(Wr, rr, rr.at)
          }
        }
        this.pendingHead === Wr.length ? (Wr.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Wr.length && (Wr.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(rr, Wr) {
        this.clearIsland(rr.baf2BeltIsland);
        for (const or of rr.baf2BeltLineList) this.lines.set(or[0], ZE(rr.baf2BeltIsland, or, Wr));
        this.shown = [...this.lines.values()]
      }
      applyMove(rr, Wr, or) {
        let {
          name: mr,
          pos: xr,
          idx: Vr
        } = Wr;
        rr.changed = !0, rr.loop && (dE(rr, or), (0, Vo.C)(rr.items, rr.length, or, rr.cellsPerMs)), null !== mr && null !== xr ? (0, Vo.E)(rr.items, rr.length, xE(mr, or), xr, or, rr.cellsPerMs) : null !== mr ? rr.items.push(xE(mr, or)) : rr.items.length > Vr && this.release((0, Vo.M)(rr.items, rr.length, or, rr.cellsPerMs, Vr))
      }
      clearIsland(rr) {
        for (const [Wr, or] of this.lines)
          if (or.island === rr) {
            for (const rr of or.items) this.release(rr);
            this.lines.delete(Wr)
          }
      }
      release(rr) {
        null !== rr.kind && (rr.kind.release(rr.slot), rr.kind = null, rr.slot = -1, rr.hidden = !0, rr.drawn = NaN)
      }
    }
    var SE = or(40486),
      EE = or(64077);

    function BE(rr) {
      let {
        depth: Wr,
        store: or,
        t: xr
      } = rr;
      const Vr = function(rr) {
        const [Wr, or] = (0, mr.useState)(rr.lastPlayerY());
        return (0, hg.e)(Fx, or), (0, mr.useEffect)((() => {
          or(rr.lastPlayerY())
        }), [rr]), Wr
      }(or);
      if (null === Vr) return null;
      const [Zr, dr] = Wr, Rr = Vr > Zr ? Zr : null !== dr && Vr < dr ? dr : null, gr = {
        y: VV(Vr),
        target: null === Rr ? "" : VV(Rr)
      };
      return (0, RV.jsx)("span", {
        className: Xx()("Baf2QuestDepth", {
          Reached: null === Rr
        }),
        children: xr(`${tg}${null===Rr?"questDepthReached":"questDepth"}`, gr)
      })
    }

    function NE(rr) {
      let {
        also: Wr,
        view: or,
        t: mr
      } = rr;
      return (0, RV.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, RV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, RV.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RV.jsx)("strong", {
            children: mr(`${tg}questAlsoDownHere`)
          }), (0, RV.jsx)("span", {
            className: "Baf2QuestChips",
            children: Wr.map((rr => {
              let [Wr, xr, Vr, Zr] = rr;
              return (0, RV.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": mr(`${tg}questAlsoItem`, {
                  item: Ig(mr, or.itemNames[Wr], Wr),
                  have: String(xr),
                  need: String(Vr)
                }),
                children: [(0, RV.jsx)(Jg, {
                  item: Wr
                }), (0, RV.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${xr}/${Vr}`
                }), null !== Zr && (0, RV.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: mr(`${tg}questAlsoDepth`, {
                    y: VV(Zr)
                  })
                })]
              }, Wr)
            }))
          })]
        })]
      })
    }
    var UE = or(5728);

    function zE(rr) {
      let {
        expanded: Wr,
        inventoryOpen: or,
        children: xr
      } = rr;
      const Vr = (0, mr.useRef)(null);
      return (0, mr.useEffect)((() => {
        const rr = Vr.current,
          Wr = null === rr || void 0 === rr ? void 0 : rr.closest(".RightElements"),
          mr = null === rr || void 0 === rr ? void 0 : rr.firstElementChild;
        if (!rr || !Wr || !mr) return;
        return (0, EE.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Wr, mr], (() => {
          const xr = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === xr.length) return;
          const Vr = Math.max(...xr.map((rr => rr.getBoundingClientRect().bottom))),
            Zr = Wr.getBoundingClientRect(),
            dr = or ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (dr) {
            const Wr = parseFloat(getComputedStyle(mr).marginLeft) + parseFloat(getComputedStyle(mr).marginRight),
              or = Zr.right - dr.getBoundingClientRect().right - 8 - Wr;
            rr.style.setProperty("--baf2-quest-room", `${or}px`), rr.classList.toggle("NoRoom", or < 150)
          } else rr.style.removeProperty("--baf2-quest-room"), rr.classList.remove("NoRoom");
          const Rr = Vr - Zr.top + 8,
            gr = function(rr, Wr, or) {
              const mr = Wr.getBoundingClientRect(),
                xr = rr.getBoundingClientRect(),
                Vr = (0, UE.o)(xr.left, xr.right, mr.top + or);
              if (null !== Vr && Vr < mr.bottom) return Vr - mr.top;
              return mr.height - (parseFloat(getComputedStyle(Wr).paddingBottom) || 0)
            }(rr, Wr, Rr) - 8,
            Xr = window.innerHeight / 2 - Zr.top,
            {
              top: nr,
              maxHeight: Sr
            } = function(rr, Wr, or, mr, xr) {
              const Vr = Math.min(or, Math.max(0, Wr - rr)),
                Zr = xr ? rr : Math.max(rr, Math.min(mr - Vr / 2, Wr - Vr));
              return {
                top: Zr,
                maxHeight: Math.max(0, Wr - Zr)
              }
            }(Rr, gr, function(rr) {
              const Wr = rr.firstElementChild,
                or = Wr ? Wr.scrollHeight - Wr.clientHeight : 0;
              return rr.getBoundingClientRect().height + Math.max(0, or)
            }(mr), Xr, (0, dV.b)());
          rr.style.top = `${nr}px`, rr.style.maxHeight = `${Sr}px`
        }))
      }), [or]), (0, RV.jsx)("div", {
        ref: Vr,
        className: Xx()("Baf2QuestHud", {
          Expanded: Wr
        }),
        children: xr
      })
    }

    function DE(rr) {
      let {
        amount: Wr,
        t: or
      } = rr;
      return (0, RV.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, RV.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, RV.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: or(`${tg}questStepsDone`, {
            amount: String(Wr)
          })
        })]
      })
    }

    function pE(rr) {
      let {
        pulse: Wr
      } = rr;
      return 0 === Wr ? null : (0, RV.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Wr)
    }

    function KE(rr) {
      var Wr;
      let {
        store: or
      } = rr;
      const xr = (0, hg.i)(Qx, or.get()),
        [Vr, Zr] = (0, mr.useState)(!1),
        {
          t: dr
        } = (0, Bx.v)(),
        Rr = (0, dV.e)(),
        {
          openInGameMenuName: gr,
          openEverythingMenuName: Xr
        } = (0, dx.s)(["openInGameMenuName", "openEverythingMenuName"]),
        nr = "inventory" === gr && null === Xr,
        Sr = null !== gr && !nr || null !== Xr;
      if (! function(rr) {
          return null !== rr.name || null !== rr.side
        }(xr) || Sr || "off" === xr.tutorial) return null;
      const Er = Ox(xr.rows),
        Br = Er.filter((rr => rr.done)).length,
        Nr = function(rr, Wr) {
          const or = cx(rr);
          let mr = 0;
          return rr.filter(((rr, xr) => !!rr.justFinished || !(rr.done || xr < or || mr > Wr) && (mr++, !0)))
        }(xr.rows, Rr ? 0 : 2),
        Ur = Rr ? Nr : function(rr, Wr) {
          const or = Wr.filter((rr => !rr.justFinished));
          if (or.length < 2) return [...Wr];
          const mr = rr.indexOf(or[0]),
            xr = rr.indexOf(or[or.length - 1]),
            Vr = new Set(Ox(rr));
          return rr.filter(((rr, or) => Wr.includes(rr) || rr.done && Vr.has(rr) && or > mr && or < xr))
        }(xr.rows, Nr),
        zr = Vr ? xr.rows : Ur,
        Dr = Vr || Rr ? [] : function(rr, Wr) {
          const or = new Array(Wr.length + 1).fill(0),
            mr = new Set(Ox(rr));
          let xr = 0;
          for (const Vr of rr) xr < Wr.length && Vr === Wr[xr] ? xr++ : Vr.done && mr.has(Vr) && or[xr]++;
          return or
        }(xr.rows, Ur),
        pr = Vr || Ur.length < xr.rows.length || null !== xr.reward,
        Kr = wx(xr),
        Lr = Kr ? dr(`${tg}questLineComplete`) : xr.tier ? ug(dr, xr.tier) : dr(`${tg}currentQuest`),
        lr = function(rr) {
          var Wr, or;
          if (wx(rr)) return null;
          const mr = null === (Wr = rr.chapters) || void 0 === Wr ? void 0 : Wr.find((Wr => {
            let [or] = Wr;
            return or === rr.tier
          }));
          if (!mr) return null;
          const xr = mr[1].filter((rr => !rr[4]));
          if (0 === xr.length) return null;
          const Vr = null === (or = rr.name) || void 0 === or ? void 0 : or[0],
            Zr = rr => xr.findIndex((Wr => Wr[0] === Vr && (!rr || !Wr[3]))),
            dr = Zr(!0),
            Rr = dr >= 0 ? dr : Zr(!1);
          if (Rr >= 0) return [Rr + 1, xr.length];
          const gr = xr.filter((rr => rr[3])).length;
          return [Math.min(gr + 1, xr.length), xr.length]
        }(xr);
      return (0, RV.jsx)(SE.d, {
        placement: "topRight",
        children: (0, RV.jsx)(zE, {
          expanded: Vr,
          inventoryOpen: nr,
          children: (0, RV.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: eg,
            children: [null !== xr.name && (0, RV.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, RV.jsx)(pE, {
                pulse: xr.pulse
              }), (0, RV.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, RV.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Lr, lr && (0, RV.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": dr(`${tg}questPlaceLabel`, {
                      n: String(lr[0]),
                      total: String(lr[1])
                    }),
                    children: dr(`${tg}questPlace`, {
                      n: String(lr[0]),
                      total: String(lr[1])
                    })
                  }), xr.tier && xr.core && !Kr && (0, RV.jsx)(Tg, {
                    core: xr.core,
                    t: dr
                  })]
                })
              }), (0, RV.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dr(`${tg}${xr.name[0]}`, vg(xr.name[1]))
              }), (Er.length > 1 || pr) && (0, RV.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Er.length > 1 && (0, RV.jsx)(Yg, {
                  rows: Er,
                  t: dr
                }), pr && (0, RV.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Vr,
                  onClick: () => {
                    Zr(!Vr)
                  },
                  children: [(0, RV.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: dr(`${tg}questStepsToggle`, {
                      done: String(Br),
                      total: String(Er.length)
                    })
                  }), (0, RV.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Vr ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, RV.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [zr.map(((rr, Wr) => {
                  var Vr;
                  const Zr = rr.current && xr.depth;
                  return (0, RV.jsxs)(mr.Fragment, {
                    children: [(null !== (Vr = Dr[Wr]) && void 0 !== Vr ? Vr : 0) > 0 && (0, RV.jsx)(DE, {
                      amount: Dr[Wr],
                      t: dr
                    }), (0, RV.jsx)(sg, {
                      row: rr,
                      view: xr,
                      t: dr,
                      extra: Zr && (0, RV.jsx)(BE, {
                        depth: Zr,
                        store: or,
                        t: dr
                      })
                    })]
                  }, rr.id)
                })), (null !== (Wr = Dr[zr.length]) && void 0 !== Wr ? Wr : 0) > 0 && (0, RV.jsx)(DE, {
                  amount: Dr[zr.length],
                  t: dr
                }), xr.also.length > 0 && (0, RV.jsx)(NE, {
                  also: xr.also,
                  view: xr,
                  t: dr
                })]
              }), Vr && xr.reward && (0, RV.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [dr(`${tg}questReward`), (0, RV.jsx)(Jg, {
                  item: xr.reward
                }), Ig(dr, xr.itemNames[xr.reward], xr.reward)]
              })]
            }), xr.side && (0, RV.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ax(xr, Date.now()) && (0, RV.jsx)(pE, {
                pulse: xr.sideCameUpAt
              }), (0, RV.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: dr(`${tg}questSide`)
              }), (0, RV.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: dr(`${tg}${xr.side.name[0]}`, vg(xr.side.name[1]))
              }), (0, RV.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, RV.jsx)(sg, {
                  row: xr.side.row,
                  view: xr,
                  t: dr
                })
              })]
            })]
          })
        })
      })
    }
    const LE = "baf2ToastView";
    class lE {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = rr, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: rr,
          holdMs: Wr
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const rr = this.dropCovered();
          rr && this.show(rr.message, rr.holdMs)
        }), 250));
        const or = this.dropCovered();
        null !== or && (or.holdMs > 0 || "baf2ToastCelebrate" === or.message.baf2ToastStyle) && "baf2ToastCelebrate" !== rr.baf2ToastStyle && this.show(or.message, or.holdMs);
        const mr = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== rr.baf2ToastStyle && mr > 0) return this.pending = {
          message: rr,
          holdMs: Wr
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const rr = this.pending;
          this.pending = null, rr && this.present(rr.message, rr.holdMs)
        }), mr));
        this.present(rr, Wr)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(rr, Wr) {
        this.clearTimers(), this.pending = null;
        const or = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: rr.baf2ToastText,
          style: rr.baf2ToastStyle,
          swapped: or,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === rr.baf2ToastStyle ? 1500 : Wr), this.Un();
        const mr = Math.min(8e3, Math.max(1e3, rr.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), mr)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Un(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Un()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const rr = this.covering;
        return this.covering = null, rr
      }
      Un() {
        Kx.l.Un(LE, this.view, !0)
      }
    }
    var QE = or(79);
    const FE = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function aE(rr) {
      let {
        store: Wr
      } = rr;
      const or = (0, hg.i)(LE, Wr.get()),
        {
          openInGameMenuName: mr,
          openEverythingMenuName: xr
        } = (0, dx.s)(["openInGameMenuName", "openEverythingMenuName"]),
        Vr = or && (0, RV.jsxs)("div", {
          className: Xx()("Baf2Toast", FE[or.style], {
            Swapped: or.swapped,
            Leaving: or.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === or.style && (0, RV.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, RV.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, RV.jsx)(zx.d, {
              text: or.text
            })
          })]
        }, or.id);
      return null !== mr && null === xr ? (0, QE.createPortal)((0, RV.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Vr
      }), document.body) : (0, RV.jsx)(SE.d, {
        children: Vr
      })
    }
    const CE = "baf2AreaView";
    class AE {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(rr, Wr) {
        Wr && function(rr) {
          return "home" === rr.baf2AreaPlace && void 0 !== rr.baf2AreaNameText
        }(rr) ? this.held = rr : this.show(rr)
      }
      release() {
        const rr = this.held;
        null !== rr && this.show(rr)
      }
      show(rr) {
        this.clearTimer(), this.held = null;
        const Wr = void 0 === rr.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: rr,
          ms: Wr
        }, this.Un(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Un()
        }), Wr)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Un() {
        Kx.l.Un(CE, this.view, !0)
      }
    }

    function fE(rr) {
      var Wr;
      let {
        store: or
      } = rr;
      const {
        t: mr
      } = (0, Bx.v)(), xr = (0, hg.i)(CE, or.get());
      if (!xr) return null;
      const {
        area: Vr
      } = xr, Zr = Vr.baf2AreaResetMinutes;
      return (0, RV.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Vr.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${xr.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, RV.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Vr.baf2AreaHeading && (0, RV.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: mr(Vr.baf2AreaHeading)
        }), (0, RV.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Wr = Vr.baf2AreaNameText) && void 0 !== Wr ? Wr : mr(Vr.baf2AreaName)
        }), Vr.baf2AreaNote && (0, RV.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: mr(Vr.baf2AreaNote)
        }), void 0 !== Zr && (0, RV.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: mr("buildAFactory2Game:areaWildsReset", {
            time: ZV(mr, 60 * Zr)
          })
        })]
      }, xr.id)
    }
    const wE = "baf2GearGauge";
    class OE {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      NS(rr) {
        var Wr;
        if (this.clearLinger(), null === rr.gearPowerKind) return void this.set(null);
        const or = "jetpack" === rr.gearPowerKind && (mr = rr.gearChargeState, xr = rr.gearCharge, "flying" === mr || "charging" === mr || "outOfCharge" === mr || "ceiling" === mr || "offPlot" === mr || "noPower" === mr && xr <= 0);
        var mr, xr;
        const Vr = !0 === (null === (Wr = this.view) || void 0 === Wr ? void 0 : Wr.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Zr = or || "jetpack" === rr.gearPowerKind && Vr;
        this.set({
          gauge: rr,
          jetShown: Zr
        }), Zr && !or && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(rr) {
        this.view = rr, Kx.l.Un(wE, rr, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const kE = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function hE(rr) {
      let {
        store: Wr
      } = rr;
      const or = (0, hg.i)(wE, Wr.get());
      return or ? "jetpack" === or.gauge.gearPowerKind ? (0, RV.jsx)(cE, {
        view: or
      }) : (0, RV.jsx)(bE, {
        gauge: or.gauge
      }) : null
    }

    function cE(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), {
        gauge: mr
      } = Wr, xr = mr.gearChargeMax > 0 ? Math.max(0, Math.min(1, mr.gearCharge / mr.gearChargeMax)) : 0, Vr = kE[mr.gearChargeState], Zr = Vr ? or(Vr) : null;
      return (0, RV.jsxs)("div", {
        className: Xx()("Baf2JetArc", {
          Shown: Wr.jetShown,
          Low: xr < .2,
          Warm: xr >= .2 && xr < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - xr)
        },
        "aria-hidden": !Wr.jetShown,
        children: [(0, RV.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, RV.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: GE,
            pathLength: 100
          }), (0, RV.jsx)("path", {
            className: "Baf2JetArcFill",
            d: GE,
            pathLength: 100
          })]
        }), (0, RV.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * xr), "%"]
        }), Zr && (0, RV.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Zr
        })]
      })
    }

    function bE(rr) {
      let {
        gauge: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), mr = function(rr, Wr) {
        switch (Wr.gearPowerKind) {
          case "skyPack":
            return rr("buildAFactory2Game:gearSkyPack", {
              charge: Wr.gearCharge,
              max: Wr.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return rr("buildAFactory2Game:gearIslandDraw", {
              power: xW(Wr.gearIslandPower),
              cost: xW(Wr.gearCostPerUse)
            });
          case "barrier":
            return rr("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Wr.gearCharge),
              max: Wr.gearChargeMax,
              power: xW(Wr.gearIslandPower)
            });
          default:
            return null
        }
      }(or, Wr);
      return null === mr ? null : (0, RV.jsx)(SE.d, {
        children: (0, RV.jsx)("div", {
          className: Xx()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Wr.gearChargeState || "outOfCharge" === Wr.gearChargeState
          }),
          role: "status",
          children: mr
        })
      })
    }
    const GE = (() => {
      const rr = rr => {
        const Wr = rr * Math.PI / 180;
        return `${(40*Math.cos(Wr)).toFixed(2)} ${(40*Math.sin(Wr)).toFixed(2)}`
      };
      return `M ${rr(160)} A 40 40 0 1 1 ${rr(380)}`
    })();
    class tE {
      constructor(rr) {
        this.onElement = rr, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      NS(rr) {
        let Wr = rr.baf2LabelsReset || rr.baf2LabelsIsland !== this.island;
        Wr && (this.labels.clear(), this.island = rr.baf2LabelsIsland);
        for (const [or, mr, xr, Vr, Zr] of rr.baf2LabelsList) {
          const rr = `${or},${mr},${xr}`,
            dr = this.labels.get(rr);
          null === Vr ? Wr = this.labels.delete(rr) || Wr : dr && dr.item === Vr && (dr.count === Zr || dr.count >= 0 && Zr >= 0) ? dr.count !== Zr && (dr.count = Zr, this.writeCount(rr, Zr)) : (this.labels.set(rr, {
            key: rr,
            pos: [or, mr, xr],
            item: Vr,
            count: Zr
          }), this.writeCount(rr, Zr), Wr = !0)
        }
        if (this.changes++, Wr) {
          this.snapshot = [...this.labels.values()];
          for (const rr of this.listeners) rr()
        }
      }
      bindCount(rr) {
        const Wr = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${rr}`;
        let or = this.countRefs.get(Wr);
        return or || (or = or => {
          var mr, xr;
          or ? (this.countElements.set(Wr, or), this.writeCount(rr, null !== (mr = null === (xr = this.labels.get(rr)) || void 0 === xr ? void 0 : xr.count) && void 0 !== mr ? mr : -1)) : (this.countElements.delete(Wr), this.countRefs.delete(Wr))
        }, this.countRefs.set(Wr, or)), or
      }
      setCountWords(rr) {
        this.countWords = rr;
        for (const [Wr, or] of this.labels) this.writePart(`words|${Wr}`, rr(or.count), or.count)
      }
      writeCount(rr, Wr) {
        this.writePart(`bare|${rr}`, xV(Wr), Wr), this.countElements.has(`words|${rr}`) && this.writePart(`words|${rr}`, this.countWords(Wr), Wr)
      }
      writePart(rr, Wr, or) {
        const mr = this.countElements.get(rr);
        if (!mr || or < 0) return;
        const xr = mr.firstChild;
        xr && 3 === xr.nodeType && !xr.nextSibling ? xr.nodeValue !== Wr && (xr.nodeValue = Wr) : mr.textContent !== Wr && (mr.textContent = Wr)
      }
      list() {
        return this.snapshot
      }
      at(rr) {
        return this.labels.get(`${rr[0]},${rr[1]},${rr[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      bind(rr) {
        let Wr = this.refs.get(rr);
        return Wr || (Wr = Wr => {
          const or = this.elements.get(rr);
          var mr, xr;
          or && (null === (mr = this.onElement) || void 0 === mr || mr.call(this, or, !1));
          Wr ? (this.elements.set(rr, Wr), null === (xr = this.onElement) || void 0 === xr || xr.call(this, Wr, !0)) : (this.elements.delete(rr), this.refs.delete(rr))
        }, this.refs.set(rr, Wr)), Wr
      }
      onAfterRender(rr, Wr, or, mr) {
        for (const xr of this.snapshot) {
          const Vr = this.elements.get(xr.key);
          if (!Vr) continue;
          if (mr(xr.key)) {
            (0, eS.h)(Vr, !0);
            continue
          }
          const Zr = (0, HS.e)(Vr, rr, Wr, xr.pos, 1.1, 24);
          Zr && or.add(Zr, Vr, 0, !1)
        }
      }
    }
    const eE = (0, mr.memo)((function(rr) {
        let {
          item: Wr
        } = rr;
        return (0, RV.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, RV.jsx)(Ux.b, {
            itemName: Wr,
            amount: 0
          })
        })
      })),
      IE = (0, mr.memo)((function(rr) {
        let {
          label: Wr,
          bindRef: or,
          countRef: mr,
          wordsRef: xr
        } = rr;
        return (0, RV.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: or,
          hidden: !0,
          children: [(0, RV.jsx)(eE, {
            item: Wr.item
          }), Wr.count >= 0 && (0, RV.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, RV.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: xr
            }), (0, RV.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: mr
            })]
          })]
        })
      })),
      vE = (0, mr.memo)((function(rr) {
        let {
          store: Wr
        } = rr;
        const {
          t: or
        } = (0, Bx.v)(), [xr, Vr] = (0, mr.useState)((() => Wr.list()));
        return (0, mr.useEffect)((() => (Vr(Wr.list()), Wr.subscribe((() => {
          Vr(Wr.list())
        })))), [Wr]), (0, mr.useEffect)((() => {
          Wr.setCountWords((rr => or("buildAFactory2Game:labelSiloCount", {
            count: xV(rr)
          })))
        }), [Wr, or]), (0, RV.jsx)("div", {
          className: "Baf2IslandLabels",
          children: xr.map((rr => -2 === rr.count ? null : (0, RV.jsx)(IE, {
            label: rr,
            bindRef: Wr.bind(rr.key),
            countRef: Wr.bindCount(rr.key),
            wordsRef: Wr.bindCount(rr.key, "words")
          }, rr.key)))
        })
      })),
      ME = {
        read: () => !0,
        write: () => {}
      };

    function JE(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }

    function qE(rr) {
      let [Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr] = rr;
      const Er = void 0 === nr || void 0 === Sr ? function(rr) {
        return [Math.floor((rr - 1) / 2), 0]
      }(Vr) : [nr, Sr];
      return {
        kind: 0 === Rr ? "reactor" : "battery",
        box: co([Wr, or, mr], xr, Vr, Zr, dr, Er),
        formed: 1 === gr,
        level: Xr
      }
    }
    class HE {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ME;
        this.guideSetting = rr, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = rr.read()
      }
      NS(rr) {
        var Wr;
        const or = new Map;
        for (const mr of rr.baf2RxPlanList) {
          const rr = qE(mr);
          or.set(JE(rr.box.ctrl), rr)
        }
        this.plans = or, this.layouts = new Map((null !== (Wr = rr.baf2RxLayouts) && void 0 !== Wr ? Wr : []).map((rr => {
          let [Wr, or, mr, xr] = rr;
          return [JE([Wr, or, mr]), xr]
        }))), this.predicted.clear(), rr.baf2RxFormedAt && (this.formed = {
          ctrl: rr.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const mr of [...this.startersOff]) {
          const rr = or.get(mr);
          rr && !rr.formed || this.startersOff.delete(mr)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((rr => this.planByKey(rr)))
      }
      planAt(rr) {
        return this.planByKey(JE(rr))
      }
      predictSize(rr, Wr) {
        this.predicted.set(JE(rr), Wr), this.changed()
      }
      unpredict(rr) {
        this.predicted.delete(JE(rr)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(rr) {
        var Wr;
        const or = JE(rr);
        return this.predicted.has(or) ? null : null !== (Wr = this.layouts.get(or)) && void 0 !== Wr ? Wr : null
      }
      showsStarter(rr) {
        return !this.startersOff.has(JE(rr))
      }
      setStarter(rr, Wr) {
        const or = JE(rr);
        Wr ? this.startersOff.delete(or) : this.startersOff.add(or), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(rr) {
        this.guide = rr, this.guideSetting.write(rr), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(rr) {
        const Wr = this.plans.get(rr);
        if (!Wr) return null;
        const or = this.predicted.get(rr);
        return or ? {
          ...Wr,
          box: Go(Wr.box, Wr.kind, or[0], or[1], or[2])
        } : Wr
      }
      changed() {
        this.version++;
        for (const rr of this.listeners) rr()
      }
    }
    var uE = or(860),
      TE = or(63902);

    function YE(rr, Wr) {
      const or = rr.w - 2,
        mr = rr.d - 2;
      return 1 === function(rr, Wr, or, mr) {
        const [xr, Vr, Zr] = rr;
        if (Number(xr <= 2) + Number(Vr <= 2) + Number(Zr <= 2) >= 2) return function(rr, Wr, or) {
          return (rr + Wr + or) % 2 === 0 ? 1 : 3
        }(Wr, or, mr);
        const [dr, Rr] = xr >= Vr && xr >= Zr ? [or, mr] : Vr >= Zr ? [Wr, mr] : [Wr, or];
        return dr % 2 === 0 && Rr % 2 === 0 ? 1 : 3
      }([or, rr.h - 2, mr], Wr % or, Math.floor(Wr / (or * mr)), Math.floor(Wr / or) % mr) ? "rod" : "channel"
    }

    function sE(rr, Wr, or) {
      if ("reactor" !== rr.kind || rr.formed || !Wr) return !1;
      const mr = Io(rr.box);
      for (let xr = 0; xr < mr; xr++) {
        const rr = or(xr);
        if (null !== rr && Ko(rr)) return !1
      }
      return !0
    }

    function yE(rr, Wr, or, mr, xr) {
      var Vr;
      let Zr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const dr = uo(rr.box, Wr),
        Rr = yo(rr.kind, dr, or);
      if ("wrong" === Rr || "blocked" === Rr) return "wrong";
      if (!xr) return null;
      if ("inside" === dr && "reactor" === rr.kind && "Air" === Lo(or)) {
        if (null !== Zr) {
          var gr;
          const or = hn[cn(Zr, To(rr.box, Wr))];
          return or && null !== (gr = VR(or)) && void 0 !== gr ? gr : null
        }
        if (mr) return YE(rr.box, To(rr.box, Wr))
      }
      if ("missing" !== Rr) return null;
      const Xr = io(rr.kind, dr);
      return null === Xr ? null : null !== (Vr = VR(Xr)) && void 0 !== Vr ? Vr : null
    }
    const iE = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function PE(rr, Wr, or) {
      const mr = or => {
        const mr = Wr(qo(rr.box, or));
        return null !== mr && function(rr, Wr) {
          return "reactor" !== rr.kind || Wr !== Mo(rr.box) && "inside" !== uo(rr.box, Wr)
        }(rr, or) && "ok" !== yo(rr.kind, uo(rr.box, or), mr)
      };
      if (or) {
        const Vr = Ho(rr.box, [Math.floor(or[0]), Math.floor(or[1]), Math.floor(or[2])]);
        if (Vr >= 0 && (mr(Vr) || (xr = Vr, "reactor" === rr.kind && "inside" === uo(rr.box, xr) && "Air" === Wr(qo(rr.box, xr))))) return Vr
      }
      var xr;
      const Vr = Io(rr.box);
      for (let Zr = 0; Zr < Vr; Zr++)
        if (mr(Zr)) return Zr;
      return -1
    }

    function jE(rr, Wr) {
      return Math.floor(Wr / (rr.w * rr.d))
    }

    function rB(rr, Wr, or) {
      return or >= 0 && jE(rr, Wr) > jE(rr, or)
    }

    function WB(rr, Wr) {
      return Wr >= 0 && rr.h >= 3 && jE(rr, Wr) === rr.h - 1
    }

    function oB(rr) {
      const Wr = Lo(rr);
      return Wr === go || "Collider" === Wr || "Laser" === Wr || Wr.startsWith("_Collider ")
    }

    function mB(rr, Wr, or, mr) {
      if (mr(rr)) return null;
      if (!iE.every((Wr => {
          let [mr, xr, Vr] = Wr;
          const Zr = or([rr[0] + mr, rr[1] + xr, rr[2] + Vr]);
          return null !== Zr && !wo("reactor", Zr) && "reactor" !== Qo(Zr)
        }))) return null;
      const xr = Oo("reactor").min,
        Vr = co([rr[0], rr[1], rr[2]], function(rr, Wr) {
          const or = Wr[0] - (rr[0] + .5),
            mr = Wr[2] - (rr[2] + .5);
          return Math.abs(or) >= Math.abs(mr) ? or >= 0 ? 2 : 4 : mr >= 0 ? 1 : 3
        }(rr, Wr), xr, xr, xr, bo("reactor", xr)),
        Zr = Mo(Vr);
      let dr = !0;
      for (let Rr = 0; Rr < Io(Vr) && dr; Rr++) {
        if (Rr === Zr) continue;
        const rr = qo(Vr, Rr),
          Wr = or(rr);
        dr = !mr(rr) && (null === Wr || !oB(Wr))
      }
      return {
        box: Vr,
        fits: dr
      }
    }
    const xB = xR,
      VB = "baf2Goal",
      ZB = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      dB = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      RB = .4;

    function gB(rr, Wr) {
      let [or, mr, xr] = rr;
      const Vr = (0, TE.m)([or - .02, mr - .02, xr - .02], [or + 1.02, mr + 1.02, xr + 1.02], .07);
      return Wr && (Vr.push([
        [or + .5, mr + 1 + .7, xr + .5],
        [.08, 1.4, .08]
      ]), Vr.push([
        [or + .5, mr + 1 + 1.4 + .2, xr + .5],
        [RB, RB, RB]
      ])), Vr
    }

    function XB(rr, Wr) {
      let [or, mr, xr] = Wr;
      return rr.isBlockInLoadedChunk(or, mr, xr) ? rr.blockIdToBlockName(rr.getBlockId(or, mr, xr)) : null
    }
    let nB = null;
    const SB = new Set;
    let EB = null;

    function BB(rr) {
      nB = rr;
      for (const Wr of SB) Wr(rr)
    }
    class NB {
      constructor(rr) {
        var Wr;
        this.plans = rr, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Wr = rr => {
          var Wr, or;
          this.setGoal(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.goal) && void 0 !== Wr ? Wr : null, null !== (or = null === rr || void 0 === rr ? void 0 : rr.startsBattery) && void 0 !== or && or)
        }, EB ??= [Kx.l.subscribe("setDirectionArrow", (rr => {
          let {
            id: Wr,
            position: or,
            text: mr
          } = rr;
          Wr === VB && BB({
            goal: [Math.floor(or[0]), Math.floor(or[1]), Math.floor(or[2])],
            startsBattery: JSON.stringify(null !== mr && void 0 !== mr ? mr : null).includes("arrowStartBattery")
          })
        })), Kx.l.subscribe("clearDirectionArrow", (rr => {
          let {
            id: Wr
          } = rr;
          null !== Wr && Wr !== VB || BB(null)
        }))], SB.add(Wr), Wr(nB), () => {
          SB.delete(Wr)
        })
      }
      onAfterRender(rr, Wr) {
        const or = performance.now();
        if (this.cues.length > 0) {
          const Wr = .55 + .45 * Math.sin(or / 1100 * Math.PI * 2);
          for (const or of this.cues) rr.setGameMesh(or, {
            visibility: Wr
          })
        }
        if (or - this.lastCheckMs < 150) return;
        this.lastCheckMs = or;
        const mr = this.plans.all().filter((rr => {
            const [or, mr, xr] = rr.box.ctrl;
            return (!rr.formed || null !== this.plans.layoutOf(rr.box.ctrl)) && (or - Wr[0]) ** 2 + (mr - Wr[1]) ** 2 + (xr - Wr[2]) ** 2 <= 2304
          })),
          xr = function(rr, Wr) {
            const or = uE.c.Gn,
              mr = new Map;
            for (const Vr of Wr) {
              const Wr = qo(Vr.box, 0),
                Zr = qo(Vr.box, Io(Vr.box) - 1),
                dr = [Math.min(Wr[0], Zr[0]), Math.min(Wr[1], Zr[1]), Math.min(Wr[2], Zr[2])].map((rr => Math.floor(rr / or))),
                Rr = [Math.max(Wr[0], Zr[0]), Math.max(Wr[1], Zr[1]), Math.max(Wr[2], Zr[2])].map((rr => Math.floor(rr / or)));
              for (let or = dr[0]; or <= Rr[0]; or++)
                for (let Wr = dr[1]; Wr <= Rr[1]; Wr++)
                  for (let Vr = dr[2]; Vr <= Rr[2]; Vr++) {
                    var xr;
                    mr.set(`${or},${Wr},${Vr}`, null !== (xr = rr.getChunkVersion(or, Wr, Vr)) && void 0 !== xr ? xr : -1)
                  }
            }
            return mr
          }(rr, mr);
        this.plans.getVersion() === this.storeVersion && (function(rr, Wr) {
          if (rr.size !== Wr.size) return !1;
          for (const [or, mr] of rr)
            if (Wr.get(or) !== mr) return !1;
          return !0
        }(xr, this.chunkVersions) || or - this.lastRescanMs < 600) || (this.lastRescanMs = or, this.storeVersion = this.plans.getVersion(), this.chunkVersions = xr, this.redraw(rr, mr))
      }
      dispose(rr) {
        this.unwatch(), nB = null, this.clearMeshes(rr), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(rr, Wr) {
        var or;
        (null === rr || void 0 === rr ? void 0 : rr.join()) === (null === (or = this.goal) || void 0 === or ? void 0 : or.join()) && Wr === this.startsBattery || (this.goal = rr, this.startsBattery = Wr, this.storeVersion = -1)
      }
      redraw(rr, Wr) {
        const or = Wr => XB(rr, Wr),
          mr = new Map,
          xr = [],
          Vr = this.plans.guideOn();
        for (const gr of Wr) {
          const rr = Vr && sE(gr, this.plans.showsStarter(gr.box.ctrl), (rr => or(qo(gr.box, rr)))),
            Wr = "reactor" === gr.kind ? this.plans.layoutOf(gr.box.ctrl) : null,
            Zr = Vr && !gr.formed ? PE(gr, or, this.goal) : -1;
          Zr >= 0 && xr.push([qo(gr.box, Zr), WB(gr.box, Zr)]);
          const dr = Io(gr.box);
          for (let xr = 0; xr < dr; xr++) {
            const dr = qo(gr.box, xr),
              Rr = or(dr),
              Xr = null === Rr ? null : yE(gr, xr, Rr, rr, Vr, Wr);
            if (null !== Xr) {
              const rr = "wrong" !== Xr && rB(gr.box, xr, Zr),
                Wr = rr ? `${Xr}Dim` : Xr;
              let or = mr.get(Wr);
              or || (or = {
                draw: {
                  ghost: Xr,
                  dim: rr
                },
                list: []
              }, mr.set(Wr, or)), or.list.push(dr)
            }
          }
        }
        if (Vr && this.startsBattery && this.goal) {
          const [rr, Wr, xr] = this.goal, Vr = [];
          for (const [mr, Zr, dr] of ZB) {
            const Rr = [rr + mr, Wr + Zr, xr + dr];
            "Air" === or(Rr) && Vr.push(Rr)
          }
          if (Vr.length > 0) {
            var Zr;
            const rr = null !== (Zr = mr.get("cell")) && void 0 !== Zr ? Zr : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            rr.list.push(...Vr), mr.set("cell", rr)
          }
        }
        const dr = [...mr.keys()].sort(),
          Rr = [...dr.map((rr => `${rr}:${mr.get(rr).list.join(";")}`)), `cue:${xr.join(";")}`].join("|");
        if (Rr !== this.shownKey) {
          this.shownKey = Rr, this.clearMeshes(rr);
          for (const Wr of dr) {
            const {
              draw: or,
              list: xr
            } = mr.get(Wr);
            this.meshes.push(this.build(rr, or, xr))
          }
          for (const [Wr, or] of xr) this.cues.push((0, TE.h)(rr, gB(Wr, or), dB))
        }
      }
      build(rr, Wr, or) {
        let {
          ghost: mr,
          dim: xr
        } = Wr;
        const {
          size: Vr,
          colour: Zr,
          alpha: dr
        } = xB[mr], Rr = or[0], gr = [], Xr = [];
        for (const [nr, Sr, Er] of or)(0, TE.e)(gr, Xr, [nr - Rr[0] + .5, Sr - Rr[1] + .5, Er - Rr[2] + .5], [Vr, Vr, Vr]);
        return rr.createGameMesh({
          positions: gr,
          indices: Xr
        }, {
          rgb: Zr,
          alpha: dr * (xr ? .3 : 1)
        }, Rr)
      }
      clearMeshes(rr) {
        for (const Wr of [...this.meshes, ...this.cues]) rr.disposeGameMesh(Wr);
        this.meshes = [], this.cues = []
      }
    }
    const UB = [.56, .83, 1],
      zB = [1, .3, .25];
    class DB {
      constructor(rr) {
        this.plans = rr, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(rr, Wr, or) {
        var mr;
        const xr = performance.now();
        if (xr - this.lastCheckMs < 150) return;
        this.lastCheckMs = xr;
        const Vr = Wr => XB(rr, Wr),
          Zr = null === (mr = rr.iH(Wr)) || void 0 === mr ? void 0 : mr.name,
          dr = Zr && "Reactor Frame" === Lo(Zr) ? rr.getTargetedBlock() : null,
          Rr = dr ? [dr.bE[0], dr.bE[1], dr.bE[2]] : null,
          gr = null !== Rr && "Air" === Vr(Rr) && Rr.every(((rr, Wr) => Math.abs(rr + .5 - or[Wr]) <= 8)) ? mB(Rr, or, Vr, (rr => this.inPlan(rr))) : null,
          Xr = gr ? `${gr.box.ctrl.join()}|${gr.box.rot}|${gr.fits}` : "";
        Xr !== this.shownKey && this.show(rr, Xr, gr)
      }
      dispose(rr) {
        this.clear(rr), this.shownKey = ""
      }
      inPlan(rr) {
        return this.plans.all().some((Wr => Ho(Wr.box, rr) >= 0))
      }
      show(rr, Wr, or) {
        if (this.clear(rr), this.shownKey = Wr, !or) return;
        const {
          box: mr,
          fits: xr
        } = or, Vr = xr ? UB : zB, {
          lo: Zr,
          hi: dr
        } = nR(mr);
        this.meshes.push((0, TE.h)(rr, (0, TE.m)(Zr, dr, .05), {
          rgb: Vr,
          alpha: 1
        }));
        const Rr = [],
          gr = qo(mr, 0)[1];
        for (let Xr = 0; Xr < mr.w * mr.d; Xr++) {
          const [rr, , Wr] = qo(mr, Xr);
          Rr.push([
            [rr + .5, gr + .02 + .01, Wr + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, TE.h)(rr, Rr, {
          rgb: Vr,
          alpha: .25
        }))
      }
      clear(rr) {
        for (const Wr of this.meshes) rr.disposeGameMesh(Wr);
        this.meshes = []
      }
    }
    const pB = "buildAFactory2Game:";

    function KB(rr, Wr, or) {
      const mr = rr => {
          const [or, mr, xr] = rr.box.ctrl;
          return or === Wr[0] && mr === Wr[1] && xr === Wr[2]
        },
        xr = rr.find((rr => mr(rr) || Ho(rr.box, Wr) >= 0));
      if (!xr) return null;
      const Vr = function(rr, Wr, or) {
        const {
          w: mr,
          h: xr,
          d: Vr
        } = rr.box, Zr = "reactor" === rr.kind ? `${pB}rxTitle` : `${pB}batTitle`;
        if (rr.formed) return {
          key: `${pB}lookPlanFormed`,
          kindKey: Zr,
          w: mr,
          h: xr,
          d: Vr,
          count: 0
        };
        let dr = 0,
          Rr = 0;
        for (let Xr = 0; Xr < Io(rr.box); Xr++) {
          const Wr = or(qo(rr.box, Xr)),
            mr = null === Wr ? "ok" : yo(rr.kind, uo(rr.box, Xr), Wr);
          dr += "missing" === mr ? 1 : 0, Rr += "wrong" === mr || "blocked" === mr ? 1 : 0
        }
        const gr = function(rr, Wr, or) {
          if (Wr < 0 || null === or) return;
          const mr = uo(rr.box, Wr),
            xr = yo(rr.kind, mr, or);
          return "blocked" === xr ? `${pB}lookWhy_blocked` : "wrong" === xr ? "ctrl" === mr ? `${pB}lookWhy_ctrl` : `${pB}lookWhy_reactor_${mr}` : void 0
        }(rr, Ho(rr.box, Wr), or([Wr[0], Wr[1], Wr[2]]));
        if (dr > 0) return {
          key: `${pB}lookPlanToBuild`,
          kindKey: Zr,
          w: mr,
          h: xr,
          d: Vr,
          count: dr,
          why: gr
        };
        if (Rr > 0) return {
          key: `${pB}lookPlanTakeOut`,
          kindKey: Zr,
          w: mr,
          h: xr,
          d: Vr,
          count: Rr,
          why: gr
        };
        return {
          key: "reactor" === rr.kind ? `${pB}lookPlanNoRods` : `${pB}lookPlanDone`,
          kindKey: Zr,
          w: mr,
          h: xr,
          d: Vr,
          count: 0
        }
      }(xr, Wr, or);
      return "reactor" === xr.kind && mr(xr) ? {
        ...Vr,
        ctrl: !0
      } : Vr
    }

    function LB(rr, Wr) {
      return rr === Wr || null !== rr && null !== Wr && rr.key === Wr.key && rr.kindKey === Wr.kindKey && rr.w === Wr.w && rr.h === Wr.h && rr.d === Wr.d && rr.count === Wr.count && rr.why === Wr.why && rr.ctrl === Wr.ctrl
    }

    function lB() {
      return performance.now()
    }
    class QB {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB;
        this.now = rr, this.sentAt = void 0, this.sentAt = rr()
      }
      answered() {
        return this.age() > lx.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class FB {
      constructor() {
        this.echoes = []
      }
      add(rr) {
        this.echoes = this.echoes.filter((rr => !rr.answered())), this.echoes.push(rr)
      }
      answered() {
        var rr, Wr;
        return null === (rr = null === (Wr = this.echoes.at(-1)) || void 0 === Wr ? void 0 : Wr.answered()) || void 0 === rr || rr
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((rr => rr.answered()))
      }
      age() {
        var rr, Wr;
        return null !== (rr = null === (Wr = this.echoes.at(-1)) || void 0 === Wr ? void 0 : Wr.age()) && void 0 !== rr ? rr : null
      }
      clear() {
        this.echoes = []
      }
    }
    class aB {
      constructor(rr) {
        this.send = rr, this.value = null, this.sent = null, this.echoes = new FB, this.down = !1, this.timer = null
      }
      shown(rr) {
        return null === this.value ? rr : this.down || this.value !== this.sent ? this.value : rr === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), rr) : this.value
      }
      pendingFor(rr) {
        return null !== this.value && this.value === this.sent && rr !== this.value ? this.echoes.age() : null
      }
      assume(rr, Wr) {
        this.disarm(), this.down = !1, this.value = rr, this.sent = rr, this.echoes.clear(), this.echoes.add(Wr)
      }
      press() {
        this.down = !0
      }
      drag(rr) {
        this.value = rr, this.arm(this.down ? 1e3 : 400)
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
      arm(rr) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), rr)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class CB {
      constructor() {
        this.pending = new Map
      }
      set(rr, Wr, or) {
        var mr;
        const xr = null !== (mr = this.pending.get(rr)) && void 0 !== mr ? mr : {
          on: Wr,
          echoes: new FB
        };
        xr.on = Wr, xr.echoes.add(or), this.pending.set(rr, xr)
      }
      shown(rr) {
        let Wr = rr;
        for (const [or, {
            on: mr,
            echoes: xr
          }] of this.pending) 0 !== (rr & or) === mr && xr.agreeCounts() || xr.answered() ? this.pending.delete(or) : Wr = mr ? Wr | or : Wr & ~or;
        return Wr
      }
      pendingMask() {
        let rr = 0;
        for (const Wr of this.pending.keys()) rr |= Wr;
        return rr
      }
      pendingFor(rr) {
        let Wr = null;
        for (const [mr, {
            on: xr,
            echoes: Vr
          }] of this.pending) {
          if (void 0 !== rr && 0 !== (rr & mr) === xr) continue;
          const Zr = Vr.age();
          var or;
          if (null !== Zr) Wr = Math.max(null !== (or = Wr) && void 0 !== or ? or : 0, Zr)
        }
        return Wr
      }
      clear() {
        this.pending.clear()
      }
    }
    class AB {
      constructor() {
        this.dims = null, this.echoes = new FB, this.unmet = null
      }
      shown(rr) {
        var Wr;
        return this.dims && (fB(this.dims, rr) && this.echoes.agreeCounts() || this.echoes.answered()) && (fB(this.dims, rr) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Wr = this.dims) && void 0 !== Wr ? Wr : rr
      }
      takeUnmet() {
        const rr = this.unmet;
        return this.unmet = null, rr
      }
      set(rr, Wr) {
        this.dims = rr, this.echoes.add(Wr)
      }
      pendingFor(rr) {
        return null === this.dims || rr && fB(this.dims, rr) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function fB(rr, Wr) {
      return rr[0] === Wr[0] && rr[1] === Wr[1] && rr[2] === Wr[2]
    }
    class wB {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lB;
        this.now = rr, this.taps = new Map
      }
      tap(rr, Wr, or) {
        return !this.busy(rr) && (this.taps.set(rr, {
          at: this.now(),
          done: Wr
        }), or(), !0)
      }
      settle(rr) {
        for (const [Wr, or] of [...this.taps]) or.done(rr) && this.taps.delete(Wr)
      }
      busy(rr) {
        const Wr = this.taps.get(rr);
        return !!Wr && (!(this.now() - Wr.at >= lx.b) || (this.taps.delete(rr), !1))
      }
      busyIds() {
        const rr = new Set;
        for (const Wr of [...this.taps.keys()]) this.busy(Wr) && rr.add(Wr);
        return rr
      }
      clear() {
        this.taps.clear()
      }
    }

    function OB() {
      return performance.now()
    }

    function kB(rr) {
      const Wr = rr.baf2RxNeed.map((rr => {
        let [Wr, or] = rr;
        return [Wr, or]
      }));
      return JSON.stringify([rr.baf2RxFormed, Wr, rr.baf2RxBad, rr.baf2RxCells])
    }

    function hB(rr, Wr) {
      const or = 0 !== (Wr & hr),
        mr = 0 !== (rr.baf2RxFlags & hr);
      return !or || mr || "running" !== rr.baf2RxState && "idle" !== rr.baf2RxState ? !or && mr && "scram" === rr.baf2RxState && rr.baf2RxFuel > 0 ? "idle" : rr.baf2RxState : "scram"
    }

    function cB(rr) {
      return JSON.stringify([rr.baf2BatFormed, rr.baf2BatNeed, rr.baf2BatBad])
    }

    function bB(rr) {
      return rr.join(",")
    }
    class GB {
      constructor() {
        this.listeners = new Set
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class tB {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(rr, Wr) {
        this.lastAt = rr, this.lastUntil = rr + Wr
      }
      answered(rr) {
        return this.lastAt >= rr || rr < this.lastUntil
      }
    }
    class eB {
      constructor(rr, Wr) {
        this.send = rr, this.now = Wr, this.hold = new AB, this.picked = null, this.notTaken = null
      }
      shown(rr) {
        const Wr = this.hold.shown(rr);
        if (this.hold.takeUnmet() && this.picked) {
          var or;
          const {
            plans: Wr,
            ctrl: mr,
            at: xr
          } = this.picked;
          this.picked = null, Wr.unpredict(mr), null === (or = this.notTaken) || void 0 === or || or.call(this, rr, xr)
        }
        return Wr
      }
      pendingFor(rr) {
        return this.hold.pendingFor(rr)
      }
      OE(rr, Wr, or) {
        rr.predictSize(Wr, or), this.picked = {
          plans: rr,
          ctrl: Wr,
          at: this.now()
        }, this.send(kr(Wr, "plan", ...or)), this.hold.set(or, new QB(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class IB {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OB;
        this.plans = rr, this.readInterior = Wr, this.sendRequest = or, this.now = mr, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new CB, this.throttle = void 0, this.oneShots = void 0, this.listeners = new GB, this.redraw = null, this.size = new eB(or, mr), this.oneShots = new wB(mr), this.throttle = new aB((rr => this.sendEchoed("throttle", rr)))
      }
      set(rr) {
        !rr.baf2RxOpen && this.raw && bB(this.raw.baf2RxAt) === bB(rr.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(rr), this.Un(rr)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(rr) {
        this.size.notTaken = rr
      }
      resize(rr) {
        this.raw && (this.size.OE(this.plans, this.raw.baf2RxAt, rr), this.Un(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const rr = this.raw.baf2RxAt;
        this.plans.setStarter(rr, !this.plans.showsStarter(rr)), this.Un(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Un(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Un(this.raw)
      }
      send(rr) {
        if (this.raw) {
          for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
          this.sendRequest(kr(this.raw.baf2RxAt, rr, ...or))
        }
      }
      tap(rr, Wr) {
        this.raw && this.oneShots.tap(rr, function(rr, Wr) {
          if ("start" === rr) return rr => 0 === (rr.baf2RxFlags & hr);
          if ("odConfirm" === rr) return rr => 0 !== (rr.baf2RxFlags & cr);
          const or = kB(Wr);
          return rr => kB(rr) !== or
        }(rr, this.raw), Wr) && ("start" === rr && (this.startedAt = this.now()), this.Un(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(hr, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(rr, Wr) {
        if (!this.raw) return;
        const or = rr === hr ? this.sendEchoed(Wr ? "scram" : "start") : this.sendEchoed("od", Wr ? 1 : 0);
        this.flags.set(rr, Wr, or), Wr && rr === hr && this.throttle.assume(0, or), this.Un(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(rr) {
        this.throttle.drag(rr), this.raw && this.Un(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Un(this.raw)
      }
      subscribe(rr) {
        return this.listeners.subscribe(rr)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(rr) {
        for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
        return this.sendRequest(kr(this.raw.baf2RxAt, rr, ...or)), new QB(this.now)
      }
      Un(rr) {
        var Wr;
        this.raw = rr;
        const or = this.flags.shown(rr.baf2RxFlags),
          mr = {
            ...rr,
            baf2RxFlags: or,
            baf2RxTarget: this.throttle.shown(rr.baf2RxTarget),
            baf2RxState: hB(rr, or)
          },
          xr = this.size.shown(mr.baf2RxDims),
          Vr = this.throttle.pendingFor(),
          Zr = [this.throttle.pendingFor(rr.baf2RxTarget), this.flags.pendingFor(rr.baf2RxFlags), this.size.pendingFor(rr.baf2RxDims)].some((rr => null !== rr)),
          dr = this.oneShots.busyIds(),
          Rr = mr.baf2RxAt;
        let gr, Xr, nr = null,
          Sr = [Math.max(0, xr[0] - 2), Math.max(0, xr[1] - 2), Math.max(0, xr[2] - 2)];
        if (mr.baf2RxFormed) {
          const [rr, Wr, or] = mr.baf2RxDims;
          Sr = [Math.max(0, rr - 2), Math.max(0, Wr - 2), Math.max(0, or - 2)], gr = Array.from(mr.baf2RxCells, Number), Xr = `${Sr.join(",")}:${mr.baf2RxCells}`
        } else {
          var Er;
          const rr = null === (Er = this.plans.planAt(Rr)) || void 0 === Er ? void 0 : Er.box,
            Wr = rr ? Go(rr, "reactor", ...xr) : co(Rr, 1, ...xr, bo("reactor", xr[0])),
            or = this.readInterior(Wr);
          nr = kd(Sr, or), gr = or, Xr = `${Sr.join(",")}:${or.join("")}`
        }(null === (Wr = this.looksOf) || void 0 === Wr ? void 0 : Wr.key) !== Xr && (this.looksOf = {
          key: Xr,
          looks: ed(Sr, gr)
        }), this.view = {
          status: mr,
          dims: xr,
          plan: nr,
          inner: Sr,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Rr),
          odConfirmed: this.odConfirmed || 0 !== (mr.baf2RxFlags & vr),
          guide: this.plans.guideOn(),
          throttlePending: null !== Vr,
          pendingFlags: this.flags.pendingMask(),
          busy: dr,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Zr || dr.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Un(this.raw)
        }), 250))
      }
    }
    class vB {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OB;
        this.plans = rr, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new GB, this.redraw = null, this.size = new eB(Wr, or), this.oneShots = new wB(or)
      }
      set(rr) {
        !rr.baf2BatOpen && this.view && bB(this.view.status.baf2BatAt) === bB(rr.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(rr), this.Un(rr)
      }
      tap(rr, Wr) {
        if (!this.view) return;
        const or = cB(this.view.status);
        this.oneShots.tap(rr, (rr => cB(rr) !== or), Wr) && this.Un(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(rr) {
        this.size.notTaken = rr
      }
      resize(rr) {
        this.view && (this.size.OE(this.plans, this.view.status.baf2BatAt, rr), this.Un(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Un(this.view.status)
      }
      subscribe(rr) {
        return this.listeners.subscribe(rr)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Un(rr) {
        const Wr = this.size.shown(rr.baf2BatDims),
          or = this.oneShots.busyIds();
        this.view = {
          status: rr,
          dims: Wr,
          capacity: rR(Wr, rr.baf2BatDims) ? rr.baf2BatCapacity : Md(...Wr),
          guide: this.plans.guideOn(),
          busy: or
        }, this.listeners.notify(), or.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Un(this.view.status)
        }), 250))
      }
    }
    const MB = "buildAFactory2Game:";

    function JB() {
      var rr;
      const Wr = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Wr) return null;
      const or = Wr.querySelector(".ExitButton");
      return function(rr, Wr) {
        const or = Wr ? Wr.left - 8 : rr.right;
        return {
          left: rr.left,
          top: rr.top,
          width: Math.max(0, or - rr.left),
          height: rr.height
        }
      }(Wr.getBoundingClientRect(), null !== (rr = null === or || void 0 === or ? void 0 : or.getBoundingClientRect()) && void 0 !== rr ? rr : null)
    }
    const qB = (0, mr.memo)((function(rr) {
      let {
        store: Wr
      } = rr;
      const {
        t: or
      } = (0, Bx.v)(), [xr, Vr] = (0, mr.useState)((() => Wr.get())), [Zr, dr] = (0, mr.useState)((() => performance.now()));
      (0, mr.useEffect)((() => (Vr(Wr.get()), Wr.subscribe((() => {
        Vr(Wr.get()), dr(performance.now())
      })))), [Wr]);
      const {
        alarm: Rr,
        boomAt: gr
      } = xr, Xr = null !== Rr && null !== Rr.secs, [nr, Sr] = (0, mr.useState)(null);
      (0, mr.useEffect)((() => {
        if (!Xr) return;
        Sr(JB());
        const rr = setInterval((() => {
          dr(performance.now()), Sr(JB())
        }), 250);
        return () => {
          clearInterval(rr)
        }
      }), [Xr]);
      const [Er, Br] = (0, mr.useState)(!1);
      return (0, mr.useEffect)((() => {
        if (gr === -1 / 0) return;
        Br(!0);
        const rr = setTimeout((() => {
          Br(!1)
        }), 1300);
        return () => {
          clearTimeout(rr)
        }
      }), [gr]), (0, RV.jsxs)(RV.Fragment, {
        children: [null !== Rr && (0, RV.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: or(Rr.hot ? `${MB}rxAlarmSiren` : `${MB}rxAlarmDamaged`, {
            amount: String(Rr.damage)
          })
        }), null !== Rr && null !== Rr.secs && (0, RV.jsx)("div", {
          className: nr ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== nr && void 0 !== nr ? nr : void 0,
          "aria-live": "assertive",
          children: or(`${MB}rxAlarmCountdown`, {
            amount: String((Nr = Rr.secs, Ur = Zr - Rr.receivedAt, Math.max(1, Math.ceil(Nr - Ur / 1e3))))
          })
        }), Er && (0, RV.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Nr, Ur
    }));
    class HB {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      NS(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const or = rr.baf2RxAlarmAt.join(",");
        let mr = this.snapshot.boomAt;
        if (rr.baf2RxAlarmBoom) this.byReactor.delete(or), mr = Wr;
        else if (rr.baf2RxAlarmDamage <= 0) this.byReactor.delete(or);
        else {
          var xr;
          this.byReactor.set(or, {
            damage: rr.baf2RxAlarmDamage,
            secs: null !== (xr = rr.baf2RxAlarmSecs) && void 0 !== xr ? xr : null,
            hot: !0 === rr.baf2RxAlarmHot,
            receivedAt: Wr
          })
        }
        this.Un(mr)
      }
      retain(rr) {
        let Wr = !1;
        for (const or of [...this.byReactor.keys()]) rr.has(or) || (this.byReactor.delete(or), Wr = !0);
        Wr && this.Un(this.snapshot.boomAt)
      }
      has(rr) {
        return this.byReactor.has(rr)
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Un(rr) {
        let Wr = null;
        for (const or of this.byReactor.values())(!Wr || or.damage > Wr.damage) && (Wr = or);
        this.snapshot = {
          alarm: Wr,
          boomAt: rr
        };
        for (const or of this.listeners) or()
      }
    }
    const uB = {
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

    function TB(rr) {
      return [rr[0], rr[1], rr[2]]
    }

    function YB(rr) {
      return `${rr[0]},${rr[1]},${rr[2]}`
    }
    class sB {
      constructor(rr) {
        if (this.plans = rr, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var rr;
            return {
              active: this.glows.flatMap((rr => {
                let {
                  record: Wr
                } = rr;
                return Wr ? [Wr] : []
              })),
              log: [...null !== (rr = this.devLog) && void 0 !== rr ? rr : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var rr;
        return null !== (rr = this.devLog) && void 0 !== rr ? rr : []
      }
      check(rr, Wr, or) {
        const mr = new Set(Wr.map((rr => YB(rr.box.ctrl))));
        for (const Zr of function(rr, Wr) {
            const or = [],
              mr = new Map(rr);
            rr.clear();
            for (const xr of Wr) {
              const Wr = JE(xr.box.ctrl),
                Vr = xr.formed ? xr.level : 0;
              rr.set(Wr, Vr), Vr > 0 && 0 === mr.get(Wr) && or.push(xr)
            }
            return or
          }(this.levels, this.plans.all())) mr.has(YB(Zr.box.ctrl)) && this.show(rr, Zr, "on", or);
        const xr = this.plans.lastFormed();
        if (null === xr || xr.receivedAt <= this.flashedAt) return null;
        this.flashedAt = xr.receivedAt;
        const Vr = function(rr, Wr) {
          var or;
          const mr = JE(rr);
          return null !== (or = Wr.find((rr => JE(rr.box.ctrl) === mr))) && void 0 !== or ? or : null
        }(xr.ctrl, Wr);
        return Vr && this.show(rr, Vr, "formed", or), Vr
      }
      fade(rr, Wr) {
        0 !== this.glows.length && (this.glows = this.glows.filter((or => {
          let {
            mesh: mr,
            glow: xr,
            startMs: Vr,
            record: Zr
          } = or;
          const dr = (Wr - Vr) / uB[xr].ms;
          return dr >= 1 ? (rr.disposeGameMesh(mr), Zr && (Zr.endMs = Wr), !1) : (rr.setGameMesh(mr, {
            visibility: "formed" === xr ? 1 - dr : Math.sin(Math.PI * dr)
          }), !0)
        })))
      }
      dispose(rr) {
        for (const {
            mesh: or
          }
          of this.glows) rr.disposeGameMesh(or);
        this.glows = [], this.levels.clear();
        const Wr = "undefined" !== typeof window ? window : null;
        (null === Wr || void 0 === Wr ? void 0 : Wr.baf2Glows) === this.devAccessor && delete Wr.baf2Glows
      }
      show(rr, Wr, or, mr) {
        const {
          lo: xr,
          hi: Vr
        } = nR(Wr.box);
        let Zr = null;
        this.devLog && (Zr = {
          glow: or,
          ctrl: TB(Wr.box.ctrl),
          lo: TB(xr),
          hi: TB(Vr),
          startMs: mr,
          endMs: null
        }, this.devLog.push(Zr), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(rr, or, (0, TE.m)(xr, Vr, uB[or].thick)),
          glow: or,
          startMs: mr,
          record: Zr
        })
      }
      build(rr, Wr, or) {
        const mr = (0, TE.h)(rr, or, {
          rgb: uB[Wr].colour,
          alpha: 1
        });
        return rr.setGameMesh(mr, {
          visibility: 0
        }), mr
      }
    }
    const yB = 1 / .6,
      iB = {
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
        blendMode: Sd.e.Standard,
        soft: !0
      },
      PB = {
        ...iB,
        size: [.25, .4],
        count: 2
      };

    function jB(rr) {
      return {
        colours: [rr, rr],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Sd.e.Add,
        soft: !1
      }
    }
    const rN = jB([150, 225, 255]),
      WN = jB([185, 145, 255]),
      oN = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function mN(rr) {
      const Wr = QW[rr];
      return null === Wr.fuelSlot || YW(Wr) ? oN.includes(rr) ? WN : rN : iB
    }
    const xN = {
        kind: "smokePuff"
      },
      VN = [.2, .025, .2];

    function ZN(rr, Wr) {
      const [
        [or, mr, xr],
        [Vr, Zr, dr]
      ] = rr.colours;
      return {
        texture: rr.soft ? xN : "square_particle",
        capacity: Wr,
        minLifeTime: rr.life[0] / yB,
        maxLifeTime: rr.life[1] / yB,
        minEmitPower: rr.power[0] * yB,
        maxEmitPower: rr.power[1] * yB,
        minSize: rr.size[0],
        maxSize: rr.size[1],
        emitRate: 0,
        gravity: [0, rr.lift * yB * yB, 0],
        dir1: [-rr.spread, 1, -rr.spread],
        dir2: [rr.spread, 1, rr.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [or, mr, xr, rr.alpha],
          maxColor: [Vr, Zr, dr, rr.alpha]
        }, {
          timeFraction: 1,
          minColor: [or, mr, xr, 0],
          maxColor: [Vr, Zr, dr, 0]
        }],
        blendMode: rr.blendMode
      }
    }
    class dN {
      constructor(rr) {
        this.fixed = rr, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(rr, Wr, or) {
        var mr;
        if (or === this.lastFrame) return !1;
        this.lastFrame = or;
        const xr = this.at;
        xr[0] = Wr[0] + .5, xr[1] = Wr[1] + 1.025, xr[2] = Wr[2] + .5;
        const Vr = null !== (mr = this.fixed) && void 0 !== mr ? mr : dr() ? PB : iB;
        let Zr = this.particles.get(Vr);
        return Zr || (Zr = rr.createParticles(function(rr) {
          return ZN(rr, Math.ceil(12 * rr.count * rr.life[1]) + rr.count)
        }(Vr), {
          pos: xr,
          half: VN
        }), this.particles.set(Vr, Zr)), Zr.moveTo(xr), Zr.emit(Vr.count), !0
      }
      dispose() {
        for (const rr of this.particles.values()) rr.stop();
        this.particles.clear()
      }
    }
    class RN {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(rr) {
        this.indexed = !0;
        for (const Wr of zW) {
          const or = mN(Wr);
          for (let mr = 1; mr <= 4; mr++) {
            const xr = rr.blockNameToBlockId(`${Wr}|meta|rot${mr}|Running`, !0);
            if (null === xr) continue;
            let Vr = this.pufferIndexByStyle.get(or);
            void 0 === Vr && (Vr = this.pufferList.push(new dN(or === iB ? null : or)) - 1, this.pufferIndexByStyle.set(or, Vr)), this.pufferIndexById[xr] = Vr + 1
          }
        }
      }
      onAfterRender(rr, Wr) {
        this.indexed || this.index(rr);
        const or = performance.now(),
          mr = 0 === this.lastMs ? 0 : Math.min(or - this.lastMs, 250) / 1e3;
        this.lastMs = or, this.frame++, rr.particlesEnabled() ? (this.scan(rr, Wr), this.puff(rr, mr)) : this.sources = []
      }
      dispose() {
        for (const rr of this.pufferList) rr.dispose();
        this.sources = [], this.found = []
      }
      scan(rr, Wr) {
        0 === this.scanRow && (this.origin = [Math.floor(Wr[0]) - 12, Math.floor(Wr[1]) - 6, Math.floor(Wr[2]) - 12]);
        const or = Math.min(this.scanRow + 16, 325),
          [mr, xr, Vr] = this.origin,
          Zr = this.hits;
        Zr.length = 0;
        for (let dr = this.scanRow; dr < or; dr++) {
          const Wr = mr + dr % 25,
            or = xr + Math.floor(dr / 25);
          rr.scanBlocks(Wr, or, Vr, Wr + 1, or + 1, Vr + 25, this.pufferIndexById, Zr)
        }
        for (let dr = 0; dr < Zr.length; dr += 4) {
          const rr = Zr[dr + 3];
          this.found.push({
            pos: [Zr[dr], Zr[dr + 1], Zr[dr + 2]],
            bX: rr,
            puffer: this.pufferList[this.pufferIndexById[rr] - 1]
          })
        }
        this.scanRow = or, 325 === or && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(rr, Wr) {
        const or = this.sources.length;
        if (0 !== or) {
          this.budget = Math.min(this.budget + Math.min(or / 1.2, 12) * Wr, 2);
          for (let Wr = 0; Wr < or && this.budget >= 1; Wr++) {
            const Wr = this.sources[this.cursor % or];
            this.cursor = (this.cursor + 1) % or, rr.getBlockId(Wr.pos[0], Wr.pos[1], Wr.pos[2]) === Wr.bX && (Wr.puffer.puff(rr, Wr.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const gN = {
        ...jB([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      XN = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function nN(rr) {
      return 0 === rr.spots.length ? 0 : Math.min(1 * rr.level, 4)
    }

    function SN(rr) {
      return 0 === rr.glass.length ? 0 : Math.min(.75 * rr.level, 3)
    }

    function EN(rr) {
      return `${rr.ctrl.join(",")}:${rr.rot}:${rr.cu},${rr.cv}:${rr.w},${rr.h},${rr.d}`
    }

    function BN(rr, Wr) {
      const or = Wr.w - 2,
        mr = Wr.h - 2,
        xr = Wr.d - 2,
        Vr = [];
      for (let Zr = 0; Zr < or * mr * xr; Zr++) {
        const dr = Zr % or,
          Rr = Math.floor(Zr / or) % xr,
          gr = Math.floor(Zr / (or * xr));
        if (dr > 0 && dr < or - 1 && Rr > 0 && Rr < xr - 1 && gr > 0 && gr < mr - 1) continue;
        const Xr = qo(Wr, Yo(Wr, Zr)),
          nr = XB(rr, Xr);
        if (null !== nr && "Fuel Rod" === Lo(nr))
          for (const Wr of XN) {
            const or = [Xr[0] + Wr[0], Xr[1] + Wr[1], Xr[2] + Wr[2]];
            UN(rr, or) && Vr.push(zN(or, Wr))
          }
      }
      return Vr
    }

    function NN(rr, Wr) {
      const {
        lo: or,
        hi: mr
      } = nR(Wr), xr = [];
      for (let Vr = or[0]; Vr < mr[0]; Vr++)
        for (let Wr = or[1]; Wr < mr[1]; Wr++) {
          const Zr = Vr === or[0] || Vr === mr[0] - 1 || Wr === or[1] || Wr === mr[1] - 1 ? 1 : Math.max(1, mr[2] - 1 - or[2]);
          for (let dr = or[2]; dr < mr[2]; dr += Zr) {
            const Zr = [Vr, Wr, dr];
            if (!UN(rr, Zr)) continue;
            const Rr = Vr === or[0] ? XN[1] : Vr === mr[0] - 1 ? XN[0] : dr === or[2] ? XN[5] : dr === mr[2] - 1 ? XN[4] : Wr === or[1] ? XN[3] : XN[2];
            xr.push(zN(Zr, Rr))
          }
        }
      return xr
    }

    function UN(rr, Wr) {
      const or = XB(rr, Wr);
      return null !== or && "Reactor Glass" === Lo(or)
    }

    function zN(rr, Wr) {
      return [
        [rr[0] + .5 + .55 * Wr[0], rr[1] + .5 + .55 * Wr[1], rr[2] + .5 + .55 * Wr[2]],
        [0 === Wr[0] ? .4 : .02, 0 === Wr[1] ? .4 : .02, 0 === Wr[2] ? .4 : .02]
      ]
    }
    class DN {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(rr, Wr, or, mr) {
        const xr = [],
          Vr = new Set;
        for (const gr of Wr) {
          var Zr, dr, Rr;
          const {
            box: Wr
          } = gr;
          if ("reactor" !== gr.kind || gr.level <= 0 || (Wr.ctrl[0] - or[0]) ** 2 + (Wr.ctrl[1] - or[1]) ** 2 + (Wr.ctrl[2] - or[2]) ** 2 > 576) continue;
          const Xr = EN(Wr);
          Vr.add(Xr);
          let nr = this.spots.get(Xr);
          if ((!nr || mr - nr.at > 3e3) && (nr = {
              at: mr,
              spots: BN(rr, Wr),
              glass: NN(rr, Wr)
            }, this.spots.set(Xr, nr)), 0 === nr.spots.length && 0 === nr.glass.length) continue;
          const Sr = this.sparking.find((rr => rr.key === Xr));
          xr.push({
            key: Xr,
            level: gr.level,
            spots: nr.spots,
            glass: nr.glass,
            budget: null !== (Zr = null === Sr || void 0 === Sr ? void 0 : Sr.budget) && void 0 !== Zr ? Zr : 0,
            cursor: null !== (dr = null === Sr || void 0 === Sr ? void 0 : Sr.cursor) && void 0 !== dr ? dr : 0,
            glassBudget: null !== (Rr = null === Sr || void 0 === Sr ? void 0 : Sr.glassBudget) && void 0 !== Rr ? Rr : 0
          })
        }
        for (const gr of this.spots.keys()) Vr.has(gr) || this.spots.delete(gr);
        this.sparking = xr
      }
      emit(rr, Wr, or) {
        var mr;
        if (0 === this.sparking.length || !rr.particlesEnabled() || or === this.lastFrame) return;
        this.lastFrame = or;
        let xr = 0,
          Vr = 0;
        for (const Br of this.sparking) xr += nN(Br), Vr += SN(Br);
        const Zr = xr > 8 ? 8 / xr : 1,
          dr = Vr > 6 ? 6 / Vr : 1;
        let Rr, gr = null,
          Xr = null;
        for (const Br of this.sparking) Br.budget = Math.min(Br.budget + nN(Br) * Zr * Wr, 2), Br.budget >= 1 && (!gr || Br.budget > gr.budget) && (gr = Br), Br.glassBudget = Math.min(Br.glassBudget + SN(Br) * dr * Wr, 2), Br.glassBudget >= 1 && (!Xr || Br.glassBudget > Xr.glassBudget) && (Xr = Br);
        if (gr) gr.budget--, Rr = gr.spots[gr.cursor++ % gr.spots.length];
        else {
          if (!Xr) return;
          Xr.glassBudget--, Rr = Xr.glass[Math.floor(Math.random() * Xr.glass.length)]
        }
        const [nr, Sr] = Rr, Er = null !== (mr = this.emitter) && void 0 !== mr ? mr : this.create(rr, nr, Sr);
        Er.moveTo(nr, Sr), Er.emit(gN.count)
      }
      dispose() {
        var rr;
        null === (rr = this.emitter) || void 0 === rr || rr.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(rr, Wr, or) {
        const mr = Math.ceil(14 * gN.count * gN.life[1]) + gN.count;
        return this.emitter = rr.createParticles(ZN(gN, mr), {
          pos: Wr,
          half: or
        }), this.emitter
      }
    }
    const pN = [2, 3.2],
      KN = 1 / 3,
      LN = 1 / .6,
      lN = {
        texture: xN,
        capacity: Math.ceil(18 * pN[1]) + 4,
        minLifeTime: pN[0] / LN,
        maxLifeTime: pN[1] / LN,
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
        blendMode: Sd.e.Standard
      };
    class QN {
      constructor(rr) {
        this.plans = rr, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new DN, this.frame = 0, this.outline = new sB(rr)
      }
      onAfterRender(rr, Wr, or) {
        const mr = performance.now(),
          xr = 0 === this.lastMs ? 0 : Math.min(mr - this.lastMs, 250) / 1e3;
        if (this.lastMs = mr, this.outline.fade(rr, mr), this.puff(rr, xr, or), this.sparks.emit(rr, xr, this.frame++), mr - this.lastCheckMs < 150) return;
        this.lastCheckMs = mr;
        const Vr = this.plans.all().filter((rr => rr.formed && FN(rr.box.ctrl, or) <= 4096));
        this.plumes = Vr.filter((rr => "reactor" === rr.kind && rr.level > 0)).map((rr => ({
          box: rr.box,
          level: rr.level
        }))), this.updateHums(rr, Wr, Vr, or), this.sparks.update(rr, Vr, or, mr), this.chimeFormed(rr, Wr, Vr, mr)
      }
      dispose(rr) {
        var Wr;
        this.outline.dispose(rr), null === (Wr = this.steam) || void 0 === Wr || Wr.dispose(), this.steam = null, this.sparks.dispose();
        for (const or of this.hums.values()) or.stop();
        this.hums.clear()
      }
      chimeFormed(rr, Wr, or, mr) {
        const xr = this.outline.check(rr, or, mr);
        xr && rr.playSound(Wr, "exp_levelup", .6, 1, {
          KV: [xr.box.ctrl[0] + .5, xr.box.ctrl[1], xr.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(rr, Wr, or) {
        const mr = this.plumes;
        if (0 === mr.length || !rr.particlesEnabled()) return void(this.plumeBudget = 0);
        const xr = mr.reduce(((rr, Wr) => rr + 3 * Wr.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + xr * Wr, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Vr = this.plumeCursor % (xr / 3);
        this.plumeCursor++;
        let Zr = mr[0];
        for (const nr of mr) {
          if (Vr < nr.level) {
            Zr = nr;
            break
          }
          Vr -= nr.level
        }
        const {
          lo: dr,
          hi: Rr
        } = nR(Zr.box);
        if (function(rr, Wr, or) {
            const mr = Math.max(rr[0] - or[0], 0, or[0] - Wr[0]),
              xr = Math.max(rr[2] - or[2], 0, or[2] - Wr[2]);
            return Math.hypot(mr, or[1] - Wr[1], xr)
          }(dr, Rr, or) < 6 && Math.random() > KN) return;
        const gr = [(dr[0] + Rr[0]) / 2, Rr[1] + .05, (dr[2] + Rr[2]) / 2],
          Xr = [(Rr[0] - dr[0]) / 2 - .5, .05, (Rr[2] - dr[2]) / 2 - .5];
        this.steam ??= rr.createParticles(lN, {
          pos: gr,
          half: Xr
        }), this.steam.moveTo(gr, Xr), this.steam.emit(1)
      }
      updateHums(rr, Wr, or, mr) {
        const xr = new Map;
        for (const Zr of or) "reactor" === Zr.kind && Zr.level > 0 && FN(Zr.box.ctrl, mr) <= 576 && xr.set(`${Vr=Zr.box.ctrl,`${Vr[0]},${Vr[1]},${Vr[2]}`}:${Zr.level}`, Zr);
        var Vr;
        for (const [Zr, dr] of this.hums) xr.has(Zr) || (dr.stop(), this.hums.delete(Zr));
        for (const [Zr, dr] of xr) {
          if (this.hums.has(Zr)) continue;
          const {
            lo: or,
            hi: mr
          } = nR(dr.box), xr = [(or[0] + mr[0]) / 2, or[1], (or[2] + mr[2]) / 2], Vr = rr.playSound(Wr, "rocketEngineLoop", .08 + .06 * dr.level, .55, {
            KV: xr,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Vr && this.hums.set(Zr, Vr)
        }
      }
    }

    function FN(rr, Wr) {
      return (rr[0] - Wr[0]) ** 2 + (rr[1] - Wr[1]) ** 2 + (rr[2] - Wr[2]) ** 2
    }
    class aN {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      NS(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const mr = [rr.baf2BombAt[0], rr.baf2BombAt[1], rr.baf2BombAt[2]],
          xr = rr.baf2BombR;
        if (rr.baf2BombBoom) {
          const rr = Math.hypot(Wr[0] - mr[0], Wr[1] - mr[1], Wr[2] - mr[2]);
          this.Un({
            fuse: null,
            blast: {
              at: mr,
              r: xr,
              receivedAt: or,
              QS: rr,
              flash: rr <= 3 * xr
            }
          })
        } else this.Un({
          ...this.snapshot,
          fuse: rr.baf2BombMs > 0 ? {
            at: mr,
            r: xr,
            endsAt: or + rr.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Un(rr) {
        this.snapshot = rr;
        for (const Wr of this.listeners) Wr()
      }
    }
    const CN = (0, mr.memo)((function(rr) {
      var Wr;
      let {
        store: or
      } = rr;
      const {
        t: xr
      } = (0, Bx.v)(), [Vr, Zr] = (0, mr.useState)((() => or.get())), [dr, Rr] = (0, mr.useState)((() => performance.now()));
      (0, mr.useEffect)((() => (Zr(or.get()), or.subscribe((() => {
        Zr(or.get()), Rr(performance.now())
      })))), [or]);
      const {
        fuse: gr,
        blast: Xr
      } = Vr;
      (0, mr.useEffect)((() => {
        if (!gr) return;
        const rr = setInterval((() => {
          Rr(performance.now())
        }), 250);
        return () => {
          clearInterval(rr)
        }
      }), [gr]);
      const [nr, Sr] = (0, mr.useState)(!1);
      (0, mr.useEffect)((() => {
        if (null === Xr || void 0 === Xr || !Xr.flash) return;
        Sr(!0);
        const rr = setTimeout((() => {
          Sr(!1)
        }), 2500);
        return () => {
          clearTimeout(rr)
        }
      }), [Xr]);
      const Er = gr ? function(rr, Wr) {
        return rr.endsAt <= Wr ? 0 : Math.ceil((rr.endsAt - Wr) / 1e3)
      }(gr, dr) : 0;
      return (0, RV.jsxs)(RV.Fragment, {
        children: [Er > 0 && (0, RV.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: xr("buildAFactory2Game:bombCountdown", {
            amount: String(Er),
            radius: String(null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.r) && void 0 !== Wr ? Wr : 0)
          })
        }), nr && (0, RV.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function AN(rr) {
      const Wr = Math.min(4, Math.max(1, rr / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * rr / 4)),
        capSpread: Math.min(5 * rr / 8, 24 * Wr),
        capThick: 6 * Wr,
        stemHalfWidth: 3 * Wr,
        puffScale: Wr
      }
    }
    class fN {
      constructor() {
        this.held = !1
      }
      hold(rr) {
        rr.getCameraFar() < 1e3 && (rr.setCameraFar(1e3), this.held = !0)
      }
      release(rr) {
        this.held && (this.held = !1, rr.setCameraFar(null))
      }
    }
    const wN = 1 / .6,
      ON = [.2, .1, .2],
      kN = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      hN = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Sd.e.Standard,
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
      cN = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Sd.e.Standard,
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
      bN = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Sd.e.Standard,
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
      GN = {
        texture: xN,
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
        blendMode: Sd.e.Add
      };
    class tN {
      constructor(rr) {
        this.store = rr, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new fN, this.timers = []
      }
      onAfterRender(rr, Wr) {
        const or = performance.now(),
          mr = 0 === this.lastMs ? 0 : Math.min(or - this.lastMs, 250) / 1e3;
        this.lastMs = or;
        const {
          fuse: xr,
          blast: Vr
        } = this.store.get();
        null !== Vr && Vr !== this.shownBlast && (this.shownBlast = Vr, this.startBlast(rr, Wr, Vr, or));
        const Zr = rr.particlesEnabled();
        null !== xr && xr.endsAt > or && Zr ? this.emitBeacon(rr, xr, mr, or) : this.beaconBudget = 0, null !== this.cloud && (or - this.cloud.startMs > 33e3 ? this.disposeCloud(rr) : (this.far.hold(rr), Zr && this.emitCloud(rr, mr, or)))
      }
      dispose(rr) {
        var Wr;
        null === (Wr = this.beacon) || void 0 === Wr || Wr.dispose(), this.beacon = null, this.disposeCloud(rr);
        for (const or of this.timers) clearTimeout(or);
        this.timers.length = 0
      }
      emitBeacon(rr, Wr, or, mr) {
        const xr = Wr.endsAt - mr < 5e3 ? 350 : 1e3,
          Vr = .5 + .5 * Math.sin(2 * Math.PI * mr / xr);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Vr * or, 4), this.beaconBudget < 1) return;
        const Zr = Math.floor(this.beaconBudget);
        this.beaconBudget -= Zr;
        const [dr, Rr, gr] = Wr.at, Xr = [dr + .5, Rr + 1.1, gr + .5];
        this.beacon ??= rr.createParticles(GN, {
          pos: Xr,
          half: ON
        }), this.beacon.moveTo(Xr), this.beacon.emit(Zr)
      }
      startBlast(rr, Wr, or, mr) {
        var xr;
        null === (xr = this.beacon) || void 0 === xr || xr.dispose(), this.beacon = null, this.disposeCloud(rr);
        const Vr = (0, Xd.isMobile)() ? .5 : 1;
        this.streams = [hN, cN, bN].map((rr => {
          const Wr = Math.round(rr.count * Vr);
          return {
            spec: rr,
            particles: null,
            rate: Wr / ((rr.toMs - rr.fromMs) / 1e3),
            budget: 0,
            left: Wr
          }
        })), this.cloud = {
          blast: or,
          startMs: mr
        };
        const Zr = Math.max(.25, 1 - or.QS / (6 * or.r)),
          dr = or.QS / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [or, mr, xr] of kN) IN(rr, Wr, or, Zr * mr, xr)
        }), dr))
      }
      emitCloud(rr, Wr, or) {
        const {
          blast: mr,
          startMs: xr
        } = this.cloud, Vr = or - xr, [Zr, dr, Rr] = mr.at, gr = AN(mr.r);
        for (const Xr of this.streams) {
          const {
            spec: or
          } = Xr;
          if (Xr.left <= 0 || Vr < or.fromMs) continue;
          Xr.budget += Xr.rate * Wr;
          const xr = Math.min(Math.floor(Xr.budget), Xr.left);
          if (xr < 1) continue;
          Xr.budget -= xr, Xr.left -= xr;
          const nr = Xr.particles ??= this.createStream(rr, or, mr);
          if (or === hN) {
            const rr = gr.stemHalfWidth;
            nr.moveTo([Zr, dr + 1, Rr], [rr, 1, rr])
          } else if (or === cN) {
            const rr = gr.capSpread * Math.min(1, (Vr - or.fromMs) / 3e3),
              Wr = Math.sqrt(Math.random()),
              mr = 2 * Math.random() * Math.PI,
              xr = Math.cos(mr) * Wr,
              Xr = Math.sin(mr) * Wr,
              Sr = Zr + xr * rr,
              Er = Rr + Xr * rr,
              Br = gr.capThick,
              Nr = dr + gr.capHeight + Br * (1 - Wr * Wr) * 2;
            nr.setDirections([.7 * xr, .05, .7 * Xr], [xr, .2, Xr]), nr.moveTo([Sr, Nr, Er], [Br, Br, Br])
          } else {
            this.ringAngle += 2.39996;
            const rr = Math.cos(this.ringAngle),
              Wr = Math.sin(this.ringAngle);
            nr.setDirections([rr, .05, Wr], [rr, .1, Wr]), nr.moveTo([Zr + 2 * rr, dr + .5, Rr + 2 * Wr], [0, .5, 0])
          }
          nr.emit(xr)
        }
      }
      createStream(rr, Wr, or) {
        const {
          r: mr
        } = or, xr = Math.max(Wr.life[0], mr / 25), Vr = Wr === bN ? [.9 * xr, xr] : Wr.life, Zr = AN(mr), dr = Wr === bN ? 1 : Zr.puffScale, Rr = {
          texture: xN,
          capacity: Wr.count + 4,
          minLifeTime: Vr[0] / wN,
          maxLifeTime: Vr[1] / wN,
          minSize: Wr.size[0] * dr,
          maxSize: Wr.size[1] * dr,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Wr.gravity * wN * wN, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Wr.from[0],
            maxColor: Wr.from[1]
          }, {
            timeFraction: .6,
            minColor: eN(Wr.from[0], Wr.to[0]),
            maxColor: eN(Wr.from[1], Wr.to[1])
          }, {
            timeFraction: 1,
            minColor: Wr.to[0],
            maxColor: Wr.to[1]
          }],
          blendMode: Wr.blend
        };
        if (Wr === hN) {
          const rr = Zr.capHeight / ((Vr[0] + Vr[1]) / 2);
          Rr.minEmitPower = .9 * rr * wN, Rr.maxEmitPower = 1.05 * rr * wN, Rr.dir1 = [-.1, 1, -.1], Rr.dir2 = [.1, 1, .1]
        } else Wr === cN ? (Rr.minEmitPower = 1.2, Rr.maxEmitPower = 2, Rr.dir1 = [-1, .05, -1], Rr.dir2 = [1, .2, 1]) : (Rr.minEmitPower = 39.583333333333336, Rr.maxEmitPower = 41.66666666666667, Rr.dir1 = [1, 0, 0], Rr.dir2 = [1, 0, 0]);
        return rr.createParticles(Rr, {
          pos: or.at
        })
      }
      disposeCloud(rr) {
        for (const or of this.streams) {
          var Wr;
          null === (Wr = or.particles) || void 0 === Wr || Wr.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(rr)
      }
    }

    function eN(rr, Wr) {
      return [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2, .75 * rr[3]]
    }

    function IN(rr, Wr, or, mr, xr) {
      try {
        rr.playSound(Wr, or, mr, xr)
      } catch (Vr) {
        console.error(Vr)
      }
    }
    const vN = {
        capacity: 720,
        perS: 100
      },
      MN = {
        capacity: 320,
        perS: 44
      };
    class JN {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(rr, Wr) {
        this.zone = {
          centre: [...rr.centre],
          r: rr.r,
          band: rr.band ? [rr.band[0], rr.band[1]] : void 0
        }, this.endsAt = Wr
      }
      stop() {
        this.zone = null
      }
      NS(rr, Wr) {
        const {
          baf2FalloutMs: or,
          baf2FalloutAt: mr,
          baf2FalloutR: xr,
          baf2FalloutY: Vr
        } = rr;
        or > 0 && mr && void 0 !== xr ? this.start({
          centre: mr,
          r: xr,
          band: Vr
        }, Wr + or) : this.stop()
      }
      perS(rr, Wr, or) {
        const mr = this.zone;
        if (!mr) return 0;
        const xr = this.endsAt - rr;
        return xr <= 0 ? (this.zone = null, 0) : mr.band && (Wr[1] < mr.band[0] || Wr[1] > mr.band[1]) || Math.hypot(Wr[0] - mr.centre[0], Wr[2] - mr.centre[2]) > mr.r ? 0 : or.perS * Math.min(1, xr / 5e3)
      }
    }
    const qN = [5, 7],
      HN = [24, 8, 24],
      uN = .5,
      TN = 1 / .6,
      YN = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class sN {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Xd.isMobile)();
        this.state = new JN, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(rr) {
          return rr ? MN : vN
        }(rr)
      }
      startFallout(rr, Wr) {
        this.state.start(rr, Wr)
      }
      stopFallout() {
        this.state.stop()
      }
      NS(rr) {
        this.state.NS(rr, performance.now())
      }
      onAfterRender(rr, Wr) {
        var or;
        const mr = performance.now(),
          xr = 0 === this.lastMs ? 0 : Math.min(mr - this.lastMs, 250) / 1e3;
        this.lastMs = mr;
        const Vr = this.state.perS(mr, Wr, this.tier);
        if (Vr <= 0 || !rr.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Vr * xr, Vr / 4);
        const Zr = Math.floor(this.budget);
        if (Zr < 1) return;
        this.budget -= Zr;
        const dr = this.at;
        dr[0] = Wr[0], dr[1] = Wr[1] + 12, dr[2] = Wr[2];
        const Rr = null !== (or = this.systems) && void 0 !== or ? or : this.create(rr, dr),
          gr = this.amounts;
        gr[0] = 0, gr[1] = 0;
        for (let Xr = 0; Xr < Zr; Xr++) gr[Math.random() < .3 ? 1 : 0]++;
        for (let Xr = 0; Xr < Rr.length; Xr++) gr[Xr] > 0 && (Rr[Xr].moveTo(dr, HN), Rr[Xr].emit(gr[Xr]))
      }
      dispose() {
        for (const Wr of null !== (rr = this.systems) && void 0 !== rr ? rr : []) {
          var rr;
          Wr.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(rr, Wr) {
        return this.systems = YN.map((or => {
          let {
            rgba: [mr, xr, Vr, Zr],
            share: dr
          } = or;
          const Rr = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * dr),
            minLifeTime: qN[0] / TN,
            maxLifeTime: qN[1] / TN,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [uN, -1, uN],
            colorGradients: [{
              timeFraction: 0,
              minColor: [mr, xr, Vr, 0]
            }, {
              timeFraction: .15,
              minColor: [mr, xr, Vr, Zr]
            }, {
              timeFraction: .8,
              minColor: [mr, xr, Vr, Zr]
            }, {
              timeFraction: 1,
              minColor: [mr, xr, Vr, 0]
            }],
            blendMode: Sd.e.Standard
          };
          return rr.createParticles(Rr, {
            pos: Wr,
            half: HN
          })
        })), this.systems
      }
    }
    const yN = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function iN(rr) {
      const Wr = /\|rot(\d)/.exec(rr);
      return yN[Wr ? Number(Wr[1]) : 1]
    }
    var PN = or(697),
      jN = or(43342);
    const rU = new Set(PN.m);

    function WU(rr) {
      if (-2 !== rr.count) return null;
      const Wr = ir(rr.item);
      return null !== Wr && rU.has(Wr) ? Wr : null
    }

    function oU(rr) {
      const {
        width: Wr,
        height: or
      } = (0, jN.d)(rr).hitBoxDimensions;
      return .55 / Math.max(Wr, or)
    }

    function mU(rr, Wr, or) {
      if (!or) return !1;
      const mr = rr[0] + .5 - Wr[0],
        xr = rr[1] + .5 - Wr[1],
        Vr = rr[2] + .5 - Wr[2];
      return mr * mr + xr * xr + Vr * Vr <= 576
    }

    function xU(rr, Wr) {
      return Math.atan2(rr[0], rr[2]) + Math.PI + Wr
    }

    function VU(rr, Wr) {
      const or = 2 * Math.PI;
      return (rr + or * Wr / 1e4) % or
    }
    class ZU {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = rr, this.now = Wr, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = rr.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(rr, Wr) {
        if (0 === this.farms.size) return;
        const or = this.now(),
          mr = Number.isNaN(this.frameMs) ? 0 : Math.min(or - this.frameMs, 100);
        this.frameMs = or, or - this.checkedMs >= 1e3 && (this.checkedMs = or, this.check(rr, Wr));
        for (const xr of this.farms.values()) xr.shown && xr.running && null !== xr.model && mr > 0 && (xr.spin = VU(xr.spin, mr), xr.model.setPose(xr.feet, xU(xr.front, xr.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const rr of this.farms.values()) this.drop(rr);
        this.farms.clear()
      }
      sync() {
        const rr = new Set;
        for (const Wr of this.labels.list()) {
          const or = WU(Wr);
          if (null === or) continue;
          rr.add(Wr.key);
          const mr = this.farms.get(Wr.key);
          if ((null === mr || void 0 === mr ? void 0 : mr.mob) === or) continue;
          mr && this.drop(mr);
          const [xr, Vr, Zr] = Wr.pos;
          this.farms.set(Wr.key, {
            pos: Wr.pos,
            feet: [xr + .5, Vr + 1, Zr + .5],
            mob: or,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Wr, or] of this.farms) rr.has(Wr) || (this.drop(or), this.farms.delete(Wr));
        this.checkedMs = -1 / 0
      }
      check(rr, Wr) {
        for (const or of this.farms.values()) {
          const [mr, xr, Vr] = or.pos, Zr = XB(rr, or.pos);
          null !== Zr && Lo(Zr) === qr && mU(or.pos, Wr, "Air" === XB(rr, [mr, xr + 1, Vr])) ? (or.running = Zr.endsWith("|Running"), or.front = iN(Zr), null === or.model && (or.model = rr.createMobModel(or.mob, oU(or.mob)), null === or.model) || (or.model.setPose(or.feet, xU(or.front, or.spin)), or.shown || (or.model.setVisible(!0), or.shown = !0))) : (or.shown && null !== or.model && or.model.setVisible(!1), or.shown = !1)
        }
      }
      drop(rr) {
        var Wr;
        null === (Wr = rr.model) || void 0 === Wr || Wr.dispose(), rr.model = null, rr.shown = !1
      }
    }
    class dU {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(rr) {
        var Wr;
        this.island = rr.baf2ColIsland, this.islandSite = (Wr = rr.baf2ColSite) && 8 === Wr.length ? {
          spawnXZ: [Wr[0], Wr[1]],
          coreXZ: [Wr[2], Wr[3]],
          minXZ: [Wr[4], Wr[5]],
          maxXZ: [Wr[6], Wr[7]]
        } : null, this.views = rr.baf2ColList.map((rr => ({
          entry: XW(rr)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(rr) {
        this.status = rr, this.emit()
      }
      onOpen(rr) {
        this.openHeld = rr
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
        return this.views.map((rr => rr.entry))
      }
      entryAtRoot(rr) {
        var Wr;
        return null === (Wr = this.views.find((Wr => {
          let {
            entry: or
          } = Wr;
          return or.focus[0] === rr[0] && or.focus[1] === rr[1] + 1 && or.focus[2] === rr[2]
        }))) || void 0 === Wr ? void 0 : Wr.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(rr, Wr) {
        return UR(this.entries(), rr, Wr)
      }
      lookSource() {
        return {
          handles: rr => xm(rr) >= 0 || Vm(rr),
          line: (rr, Wr) => this.lookLine(rr, Wr),
          version: () => this.beamsVersion
        }
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const rr of this.listeners) rr()
      }
    }
    const RU = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((rr => rr / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((rr => [rr, rr + 1, rr + 2, rr, rr + 2, rr + 3]))
    };

    function gU(rr, Wr, or, mr, xr, Vr, Zr) {
      let dr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Rr = Math.cos(dr),
        gr = Math.sin(dr),
        Xr = rr.positions.length / 3,
        {
          positions: nr,
          indices: Sr
        } = RU;
      for (let Er = 0; Er < nr.length; Er += 3) {
        const dr = nr[Er] * xr,
          Xr = nr[Er + 2] * Zr;
        rr.positions.push(Wr + dr * Rr + Xr * gr, or + nr[Er + 1] * Vr, mr - dr * gr + Xr * Rr)
      }
      for (const Er of Sr) rr.indices.push(Xr + Er)
    }

    function XU(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Wr < 1 ? {
        rgb: rr,
        alpha: Wr
      } : {
        rgb: rr,
        alpha: 1,
        opaque: !0
      }
    }
    class nU {
      constructor(rr, Wr) {
        this.style = rr, this.perSource = Wr, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(rr) {
        this.sources = rr, 0 === rr.length && (this.budget = 0)
      }
      yn(rr, Wr, or) {
        const mr = this.sources.length;
        if (0 !== mr) {
          var xr, Vr;
          this.budget = Math.min(this.budget + (xr = mr, Vr = this.perSource, Math.min(xr * Vr, OR) * Wr), 2);
          for (let Wr = 0; Wr < mr && this.budget >= 1; Wr++) {
            const Wr = this.sources[this.cursor % mr];
            this.cursor = (this.cursor + 1) % mr;
            if (!(Math.max(Math.abs(Wr.x - or[0]), Math.abs(Wr.y - or[1]), Math.abs(Wr.z - or[2])) > 32)) return this.puff(rr, Wr), void this.budget--
          }
        }
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.dispose(), this.particles = null, this.sources = []
      }
      puff(rr, Wr) {
        let {
          x: or,
          y: mr,
          z: xr,
          h: Vr,
          faces: Zr
        } = Wr;
        const dr = function(rr, Wr, or, mr, xr) {
            const [Vr, Zr, dr] = xr[Math.floor(Math.random() * xr.length)], Rr = .04, gr = (rr, Wr, or) => rr > 0 ? Wr + or + Rr : rr < 0 ? Wr - Rr : Wr + .1, Xr = (rr, Wr, or) => rr > 0 ? Wr + or + Rr : rr < 0 ? Wr - Rr : Wr + or - .1, nr = [gr(Vr, rr, 1), gr(Zr, Wr, mr), gr(dr, or, 1)], Sr = [Xr(Vr, rr, 1), Xr(Zr, Wr, mr), Xr(dr, or, 1)];
            return {
              pos: [(nr[0] + Sr[0]) / 2, (nr[1] + Sr[1]) / 2, (nr[2] + Sr[2]) / 2],
              half: [(Sr[0] - nr[0]) / 2, (Sr[1] - nr[1]) / 2, (Sr[2] - nr[2]) / 2],
              out: [Vr, Zr, dr]
            }
          }(or, mr, xr, Vr, Zr),
          {
            style: Rr
          } = this,
          gr = this.particles ??= rr.createParticles(ZN(Rr, Math.ceil(Rr.count * OR * Rr.life[1]) + 4), dr);
        gr.moveTo(dr.pos, dr.half);
        const [Xr, nr, Sr] = dr.out, Er = Rr.spread;
        gr.setDirections([Xr - Er, .6 + nr, Sr - Er], [Xr + Er, 1 + nr, Sr + Er]), gr.emit(Rr.count)
      }
    }
    const SU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class EU {
      constructor() {
        this.green = new nU(hR.green, fR), this.pink = new nU(hR.pink, wR), this.colliders = [], this.lastMs = 0
      }
      setSources(rr) {
        this.colliders = rr;
        const Wr = [],
          or = [];
        for (const mr of rr) {
          const [rr, xr, Vr] = mr.focus;
          Wr.push({
            x: rr,
            y: xr - 1,
            z: Vr,
            h: 2,
            faces: SU
          });
          for (let Wr = 0; Wr < 4; Wr++) {
            if (!mr.live[Wr]) continue;
            const [rr, xr, Vr] = Rm(mr.focus, Wr, Po.LASER_D), [Zr, , dr] = dm[Wr], Rr = SU.filter((rr => rr[0] !== Zr || rr[2] !== dr || 0 !== rr[1]));
            or.push({
              x: rr,
              y: xr,
              z: Vr,
              h: 1,
              faces: Rr
            })
          }
        }
        this.green.setSources(Wr), this.pink.setSources(or)
      }
      onAfterRender(rr) {
        const Wr = performance.now(),
          or = 0 === this.lastMs ? 0 : Math.min(Wr - this.lastMs, 250) / 1e3;
        if (this.lastMs = Wr, 0 === this.colliders.length || !rr.particlesEnabled()) return;
        const mr = rr.getCameraPosition();
        this.green.yn(rr, or, mr), this.pink.yn(rr, or, mr)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const BU = 1.04,
      NU = XU([1, 120 / 255, 220 / 255]),
      UU = XU([1, .25, .25], .35);
    class zU {
      constructor(rr) {
        this.store = rr, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new EU
      }
      onAfterRender(rr) {
        this.store.version() !== this.builtVersion && this.rebuild(rr);
        const Wr = performance.now();
        for (const or of this.beams) {
          const mr = 1 + .35 * Math.sin(Wr / 700 * Math.PI * 2 + or.phase);
          rr.setGameMesh(or.mesh, {
            scale: [or.alongX ? 1 : mr, mr, or.alongX ? mr : 1]
          })
        }
        this.glow.onAfterRender(rr)
      }
      dispose(rr) {
        this.clear(rr), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(rr) {
        this.clear(rr), this.builtVersion = this.store.version();
        const Wr = [];
        for (const {
            entry: or
          }
          of this.store.colliders()) or.on && or.live.some(Boolean) && (this.addBeams(rr, or), Wr.push(or)), or.blockers.length > 0 && this.addMarkers(rr, or);
        this.glow.setSources(Wr)
      }
      addBeams(rr, Wr) {
        const [or, mr, xr] = Wr.focus, Vr = AR - .25, Zr = (.25 + AR) / 2;
        for (let dr = 0; dr < 4; dr++) {
          if (!Wr.live[dr]) continue;
          const [Rr, , gr] = dm[dr], Xr = 0 !== Rr, nr = {
            positions: [],
            indices: []
          };
          gU(nr, 0, 0, 0, Xr ? Vr : .2, .2, Xr ? .2 : Vr);
          const Sr = [or + .5 + Rr * Zr, mr + .5, xr + .5 + gr * Zr],
            Er = rr.createGameMesh(nr, NU, Sr);
          this.meshes.push(Er), this.beams.push({
            mesh: Er,
            alongX: Xr,
            phase: dr * Math.PI / 2
          })
        }
      }
      addMarkers(rr, Wr) {
        const or = Wr.blockers[0],
          mr = {
            positions: [],
            indices: []
          };
        for (const [xr, Vr, Zr] of Wr.blockers) gU(mr, xr - or[0] + .5, Vr - or[1] + .5, Zr - or[2] + .5, BU, BU, BU);
        this.meshes.push(rr.createGameMesh(mr, UU, or))
      }
      clear(rr) {
        for (const Wr of this.meshes) rr.disposeGameMesh(Wr);
        this.meshes = [], this.beams = []
      }
    }
    const DU = [.56, .83, 1],
      pU = [1, .73, .08],
      KU = [1, .25, .25],
      LU = [.85, .85, .85],
      lU = [.3, .45, .6];

    function QU(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Vr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Zr = xr / 2,
        dr = xr + Vr;
      for (const Rr of [-Zr, Zr])
        for (const xr of [-Zr, Zr]) gU(rr, Wr, or + Rr, mr + xr, dr, Vr, Vr), gU(rr, Wr + Rr, or, mr + xr, Vr, dr, Vr), gU(rr, Wr + Rr, or + xr, mr, Vr, Vr, dr)
    }

    function FU(rr) {
      return Wr => rr.isBlockInLoadedChunk(Wr[0], Wr[1], Wr[2]) && 0 === rr.getBlockId(Wr[0], Wr[1], Wr[2])
    }

    function aU(rr) {
      return rr.map((rr => {
        let {
          free: Wr,
          blocked: or,
          gaps: mr,
          supports: xr
        } = rr;
        return `${Wr.join(";")}|${or.join(";")}|${mr.join(";")}|${xr.join(";")}`
      })).join("/")
    }

    function CU(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Vr = Wr[0],
        Zr = {
          positions: [],
          indices: []
        };
      for (const [dr, Rr, gr] of Wr) QU(Zr, dr - Vr[0] + .5, Rr - Vr[1] + .5, gr - Vr[2] + .5, mr, xr);
      return rr.createGameMesh(Zr, or, Vr)
    }
    class AU {
      constructor(rr) {
        this.store = rr, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(rr, Wr, or) {
        var mr;
        const xr = null === (mr = rr.iH(Wr)) || void 0 === mr ? void 0 : mr.name;
        if (xr !== rm && xr !== jo) return void("" !== this.shownKey && this.show(rr, "", []));
        const Vr = performance.now();
        if (Vr - this.lastCheckMs >= 200 && (this.lastCheckMs = Vr, xr === rm ? this.check(rr, or) : this.preview(rr, or)), this.pulses.length > 0) {
          const Wr = 1 + .12 * Math.sin(Vr / 1e3 * 1.25 * Math.PI * 2),
            or = [Wr, Wr, Wr];
          for (const mr of this.pulses) rr.setGameMesh(mr, {
            scale: or
          })
        }
      }
      dispose(rr) {
        this.clear(rr), this.shownKey = ""
      }
      check(rr, Wr) {
        const or = FU(rr),
          mr = [];
        for (const {
            entry: Vr
          }
          of this.store.colliders()) {
          Vr.focus.every(((rr, or) => Math.abs(rr + .5 - Wr[or]) <= Po.GHOST_REACH)) && mr.push(CR(Vr, or))
        }
        const xr = aU(mr);
        xr !== this.shownKey && this.show(rr, xr, mr)
      }
      preview(rr, Wr) {
        const or = rr.getTargetedBlock(),
          mr = or ? [or.bE[0], or.bE[1], or.bE[2]] : null,
          xr = null !== mr && mr.every(((rr, or) => Math.abs(rr + .5 - Wr[or]) <= 8)),
          Vr = this.store.site(),
          Zr = xr && Vr ? function(rr, Wr, or) {
            const mr = Zm(rr);
            if (!mr.every(Wr)) return null;
            const xr = nm(rr, or);
            return {
              column: mr,
              spots: CR({
                focus: mr[1],
                lasers: [!1, !1, !1, !1],
                open: xr,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Wr),
              fits: xr.filter(Boolean).length >= Po.MIN_SPOTS
            }
          }(mr, FU(rr), Vr) : null,
          dr = Zr ? [Zr.spots] : [],
          Rr = Zr ? `preview ${mr.join(",")}|${Zr.fits}|${aU(dr)}` : "";
        var gr, Xr;
        Rr !== this.shownKey && this.show(rr, Rr, dr, null !== (gr = null === Zr || void 0 === Zr ? void 0 : Zr.column) && void 0 !== gr ? gr : [], null === (Xr = null === Zr || void 0 === Zr ? void 0 : Zr.fits) || void 0 === Xr || Xr)
      }
      show(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          xr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(rr), this.shownKey = Wr, mr.length > 0 && this.meshes.push(CU(rr, mr, XU(xr ? LU : KU)));
        for (const {
            free: Vr,
            blocked: Zr,
            gaps: dr,
            supports: Rr
          }
          of or) {
          for (const [Wr, or, mr] of Vr) {
            const xr = {
              positions: [],
              indices: []
            };
            QU(xr, 0, 0, 0);
            const Vr = rr.createGameMesh(xr, XU(DU), [Wr + .5, or + .5, mr + .5]);
            this.meshes.push(Vr), this.pulses.push(Vr)
          }
          Zr.length > 0 && this.meshes.push(CU(rr, Zr, XU(pU))), dr.length > 0 && this.meshes.push(CU(rr, dr, XU(KU), 1.06, .07)), Rr.length > 0 && this.meshes.push(CU(rr, Rr, XU(lU)))
        }
      }
      clear(rr) {
        for (const Wr of this.meshes) rr.disposeGameMesh(Wr);
        this.meshes = [], this.pulses = []
      }
    }
    class fU {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(rr) {
        if (!rr.baf2TermOpen) return !1;
        rr.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Wr, or] of rr.baf2TermItems) or > 0 ? this.stored.set(Wr, or) : this.stored.delete(Wr);
        if (rr.baf2TermHeld && (this.held = new Map(rr.baf2TermHeld)), this.pending = this.pending.filter((Wr => Wr.seq > rr.baf2TermAcked)), this.silos = rr.baf2TermSilos, this.readOnly = rr.baf2TermReadOnly, this.pocket = !0 === rr.baf2TermPocket, rr.baf2TermReset) this.resort();
        else {
          const rr = new Set(this.order);
          for (const Wr of this.stored.keys()) rr.has(Wr) || this.order.push(Wr)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((rr, Wr) => this.amount(Wr) - this.amount(rr) || rr.localeCompare(Wr))), this.changed()
      }
      take(rr, Wr) {
        const or = dW(rr, this.amount(Wr));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Wr,
          amount: or,
          put: !1
        }), this.recents = [Wr, ...this.recents.filter((rr => rr !== Wr))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: rr,
          baf2TerminalItem: Wr
        }
      }
      put(rr, Wr) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Wr,
          amount: dW(rr, this.heldAmount(Wr)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: rr,
          baf2TerminalItem: Wr
        }
      }
      putAll() {
        this.seq++;
        for (const rr of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: rr,
          amount: this.heldAmount(rr),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(rr) {
        var Wr;
        let or = null !== (Wr = this.stored.get(rr)) && void 0 !== Wr ? Wr : 0;
        for (const mr of this.pending) mr.item === rr && (or += mr.put ? mr.amount : -mr.amount);
        return Math.max(0, or)
      }
      heldAmount(rr) {
        var Wr;
        let or = null !== (Wr = this.held.get(rr)) && void 0 !== Wr ? Wr : 0;
        for (const mr of this.pending) mr.put && mr.item === rr && (or -= mr.amount);
        return Math.max(0, or)
      }
      heldItems() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Wr => Wr === rr || this.heldAmount(Wr) > 0))
      }
      items() {
        return this.order.filter((rr => this.amount(rr) > 0))
      }
      recent() {
        return this.recents.filter((rr => this.amount(rr) > 0))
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
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      changed() {
        this.version++;
        for (const rr of this.listeners) rr()
      }
    }
    var wU = or(43300);
    const OU = {
      isBlock: rr => void 0 !== Ar.g[rr],
      harvestType: rr => {
        var Wr;
        return null === (Wr = Ar.g[rr]) || void 0 === Wr ? void 0 : Wr.harvestType
      },
      harvestLevel: rr => {
        var Wr;
        return null === (Wr = Ar.g[rr]) || void 0 === Wr ? void 0 : Wr.harvestLevel
      },
      dropsNothing: rr => {
        var Wr;
        return null === (null === (Wr = Ar.g[rr]) || void 0 === Wr ? void 0 : Wr.drops)
      },
      displayName: rr => {
        var Wr;
        return null === (Wr = fZ.n[rr]) || void 0 === Wr ? void 0 : Wr.displayName
      },
      description: rr => {
        var Wr;
        return null === (Wr = fZ.n[rr]) || void 0 === Wr ? void 0 : Wr.description
      },
      harvests: rr => {
        var Wr;
        return null === (Wr = fZ.n[rr]) || void 0 === Wr ? void 0 : Wr.harvests
      },
      level: rr => {
        var Wr;
        return null === (Wr = fZ.n[rr]) || void 0 === Wr ? void 0 : Wr.level
      }
    };

    function kU(rr, Wr, or) {
      return function(rr, Wr, or, mr) {
        var xr, Vr;
        const Zr = Wr.split("|")[0],
          dr = rr.isBlock(Wr) ? Wr : rr.isBlock(Zr) ? Zr : null;
        if (null === dr || "rock" !== rr.harvestType(dr) || rr.dropsNothing(dr) && !Am.has(Zr)) return null;
        const Rr = or && "rock" === rr.harvests(or) ? null !== (xr = rr.level(or)) && void 0 !== xr ? xr : 0 : null,
          gr = null !== (Vr = null !== mr && void 0 !== mr ? mr : rr.harvestLevel(dr)) && void 0 !== Vr ? Vr : 0;
        return (null !== Rr ? gr <= Rr : 0 === rr.harvestLevel(dr)) ? null : Dm(rr, gr)
      }(OU, rr, Wr, or)
    }

    function hU(rr, Wr) {
      return function(rr, Wr, or) {
        if (Wr === zm[0]) return [(0, Jr.wd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Jr.E.whiteUiText)];
        const mr = or.split("|")[0],
          xr = rr.isBlock(mr) ? rr.displayName(mr) : void 0,
          Vr = "string" === typeof xr ? xr : xr && "translationKey" in xr ? `$t(${xr.translationKey})` : mr;
        return [(0, Jr.wd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Vr
          }
        }, Jr.E.whiteUiText), (0, Jr.wd)({
          translationKey: `item:${(0,Jr.Td)(Wr)}`
        }, Jr.E.yellowUiText)]
      }(OU, rr, Wr)
    }
    const cU = "buildAFactory2Game:";
    const bU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function GU(rr) {
      return rr.endsWith(" Ore")
    }
    const tU = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      eU = [],
      IU = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: tU,
        plan: null,
        atomic: eU
      },
      vU = "buildAFactory2Game:",
      MU = new Set(["Splitter", "Sorting Gate"]),
      JU = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class qU {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = rr, this.planAt = Wr, this.tierOf = or, this.bX = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = IU, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(rr, Wr, or) {
        var mr, xr, Vr;
        let Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const dr = null !== (mr = null === (xr = rr.iH(Wr)) || void 0 === xr ? void 0 : xr.name) && void 0 !== mr ? mr : null,
          Rr = rr.isPlayerCrouching(Wr),
          gr = 0 === or ? null : this.resolve(rr, or),
          Xr = null !== gr && null !== Zr && MU.has(gr.rootName) && function(rr, Wr) {
            return JU.some((or => {
              let [mr, xr] = or;
              const Vr = rr.getBlockId(Wr[0] + mr, Wr[1], Wr[2] + xr);
              return 0 !== Vr && "Express Belt" === rr.getMetaInfo(Vr).rootName
            }))
          }(rr, Zr),
          nr = this.updatePlan(0 === or ? null : Zr),
          Sr = this.tierOf(),
          Er = null === Zr ? null : (0, wU.f)(or),
          Br = null !== Er && null !== Zr && (0, wU.h)(function(rr) {
            return (Wr, or, mr) => rr.getBlockId(Wr, or, mr)
          }(rr), Zr[0], Zr[1], Zr[2], Er),
          Nr = this.readAfloat(rr, or, Zr);
        if (or === this.bX && Br === this.missesMaker && Nr === this.afloat && dr === this.held && Rr === this.crouching && Xr === this.express && Sr === this.tier && !nr && (!this.targetsLive || !this.liveMoved(Zr))) return;
        this.bX = or, this.missesMaker = Br, this.afloat = Nr, this.held = dr, this.crouching = Rr, this.express = Xr;
        const Ur = Xr && gr ? function(rr) {
          if (null === rr.info) return null;
          return rr.express ??= {
            ...rr.info,
            detail: `${vU}lookKeepsUpExpress`,
            detailItem: null
          }, rr.express
        }(gr) : null !== gr && Br && null !== Er ? this.besideMaker(gr, or, Er) : null !== gr && Nr ? this.hanging(gr) : null !== (Vr = null === gr || void 0 === gr ? void 0 : gr.info) && void 0 !== Vr ? Vr : null;
        this.tier = Sr;
        const zr = gr && Ur ? function(rr, Wr) {
          var or, mr;
          const xr = Ar.g[rr];
          if (!rr.endsWith(" Ore") || "rock" !== (null === xr || void 0 === xr ? void 0 : xr.harvestType) || 0 === xr.harvestLevel) return null;
          const Vr = null !== (or = xr.harvestLevel) && void 0 !== or ? or : 0,
            Zr = Wr ? fZ.n[Wr] : void 0;
          if ("rock" === (null === Zr || void 0 === Zr ? void 0 : Zr.harvests) && (null !== (mr = Zr.level) && void 0 !== mr ? mr : 0) >= Vr) return null;
          const dr = (Rr = Vr, Dm(OU, Rr));
          var Rr;
          if (null === dr) return null;
          const gr = (0, Jx.e)(dr),
            Xr = /^[AEIOU]/.test(dr) ? "An" : "";
          if ("rock" === (null === Zr || void 0 === Zr ? void 0 : Zr.harvests) && Wr) return {
            key: `${vU}lookToolTooWeak${Xr}`,
            held: (0, Jx.e)(Wr),
            needed: gr
          };
          return {
            key: dr === zm[0] ? `${vU}lookNeedAnyPickaxe` : `${vU}lookNeedPickaxe${Xr}`,
            held: null,
            needed: gr
          }
        }(gr.rootName, dr) : null;
        this.targetsLive = !0 === (null === gr || void 0 === gr ? void 0 : gr.live) && null !== Zr;
        let Dr = null;
        this.targetsLive && gr && Zr && this.live && (this.livePos[0] = Zr[0], this.livePos[1] = Zr[1], this.livePos[2] = Zr[2], this.liveVersion = this.live.version(), Dr = this.live.line(gr.rootName, Zr));
        const pr = null === Ur ? tU : function(rr, Wr, or) {
            const mr = function(rr, Wr, or) {
              const mr = Fo(rr);
              if (null === mr) return null;
              const xr = `${cU}lookPortMode_${mr}`,
                Vr = Om(Wr);
              if (Vr && or) return {
                mode: null,
                detail: xr,
                next: `${cU}lookWrenchPickUp`,
                nextState: null
              };
              const Zr = ao(rr),
                dr = null === Zr ? null : Fo(Zr);
              return null === dr ? {
                mode: null,
                detail: xr,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: xr,
                next: Vr ? `${cU}lookWrenchNext` : `${cU}lookPortWrench`,
                nextState: `${cU}lookPortState_${dr}`
              }
            }(rr, Wr, or);
            if (null !== mr) return mr;
            const xr = Tm(rr, Wr, or);
            return null === xr.mode && null === xr.next ? tU : xr
          }(rr.blockIdToBlockName(or), dr, Rr),
          Kr = this.plan,
          Lr = gr && Ur ? this.rowsOf(gr.rootName, Sr) : eU,
          lr = this.snapshot;
        if (!(null === Ur ? !lr.visible : lr.visible && Ur === lr.info && (Qr = zr, Fr = lr.tool, Qr === Fr || null !== Qr && null !== Fr && Qr.key === Fr.key && Qr.held === Fr.held && Qr.needed === Fr.needed) && function(rr, Wr) {
            return rr === Wr || null !== rr && null !== Wr && rr.key === Wr.key && JSON.stringify([rr.params, rr.keys]) === JSON.stringify([Wr.params, Wr.keys])
          }(Dr, lr.live) && function(rr, Wr) {
            return rr.mode === Wr.mode && rr.detail === Wr.detail && rr.next === Wr.next && rr.nextState === Wr.nextState
          }(pr, lr.wrench) && LB(Kr, lr.plan) && Lr === lr.atomic)) {
          var Qr, Fr;
          this.snapshot = null === Ur ? {
            ...lr,
            visible: !1
          } : {
            info: Ur,
            visible: !0,
            tool: zr,
            live: Dr,
            wrench: pr,
            plan: Kr,
            atomic: Lr
          };
          for (const rr of this.listeners) rr()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = IU, this.bX = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(rr, Wr, or) {
        if (null === or || 0 === Wr || !dr() || !GU(this.resolve(rr, Wr).rootName)) return !1;
        const mr = `${or[0]},${or[1]},${or[2]},${Wr}`,
          xr = performance.now();
        return mr === this.afloatKey && xr - this.afloatAt < HU ? this.afloat : (this.afloatKey = mr, this.afloatAt = xr, function(rr, Wr) {
          for (const [or, mr, xr] of bU) {
            const Vr = Wr(rr[0] + or, rr[1] + mr, rr[2] + xr);
            if (void 0 === Vr || null !== Vr && !GU(Vr)) return !1
          }
          return !0
        }(or, ((Wr, or, mr) => function(rr, Wr, or, mr) {
          if (!rr.isBlockInLoadedChunk(Wr, or, mr)) return;
          const xr = rr.getBlockId(Wr, or, mr);
          return 0 === xr ? null : rr.getMetaInfo(xr).rootName
        }(rr, Wr, or, mr))))
      }
      liveMoved(rr) {
        var Wr;
        const {
          livePos: or
        } = this;
        return null === rr || rr[0] !== or[0] || rr[1] !== or[1] || rr[2] !== or[2] || (null === (Wr = this.live) || void 0 === Wr ? void 0 : Wr.version()) !== this.liveVersion
      }
      updatePlan(rr) {
        const Wr = null === rr ? "" : rr.join(","),
          or = performance.now();
        if (Wr === this.planPos && or - this.planMs < 250) return !1;
        this.planPos = Wr, this.planMs = or;
        const mr = null === rr ? null : this.planAt([rr[0], rr[1], rr[2]]),
          xr = !LB(mr, this.plan);
        return this.plan = mr, xr
      }
      besideMaker(rr, Wr, or) {
        let {
          info: mr
        } = rr;
        if (null === mr) return null;
        let xr = this.besideMakerById.get(Wr);
        if (void 0 === xr) {
          const rr = "cryo" === or ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          xr = {
            ...mr,
            detail: `${vU}${rr}`,
            detailItem: null
          }, this.besideMakerById.set(Wr, xr)
        }
        return xr
      }
      hanging(rr) {
        let {
          info: Wr,
          rootName: or
        } = rr;
        if (null === Wr) return null;
        let mr = this.afloatByRoot.get(or);
        return void 0 === mr && (mr = {
          ...Wr,
          detail: `${vU}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(or, mr)), mr
      }
      rowsOf(rr, Wr) {
        if (null === Wr) return eU;
        const or = `${rr}|${Wr}`;
        let mr = this.rowsByKey.get(or);
        if (void 0 === mr) {
          const xr = function(rr, Wr) {
            var or;
            if (!(rr in QW)) return [];
            const mr = null !== (or = FW[rr]) && void 0 !== or ? or : [],
              xr = new Map;
            for (const Zr of FV(rr, Wr))
              if ((mr.includes(Zr) || QV(Zr.output) && LV(Zr.output) > mW(rr)) && LV(Zr.output) <= Wr) {
                var Vr;
                const rr = null !== (Vr = xr.get(Zr.output)) && void 0 !== Vr ? Vr : [];
                rr.push(Zr.input), xr.set(Zr.output, rr)
              } return CV([...xr], (rr => {
              let [Wr] = rr;
              return -LV(Wr)
            })).map((rr => {
              let [Wr, or] = rr;
              return {
                output: Wr,
                inputs: or
              }
            }))
          }(rr, Wr);
          mr = xr.length > 0 ? xr : eU, this.rowsByKey.set(or, mr)
        }
        return mr
      }
      resolve(rr, Wr) {
        const {
          rootId: or,
          rootName: mr
        } = rr.getMetaInfo(Wr), xr = (0, xo.h)(mr) ? Wr : or;
        let Vr = this.byRootId.get(xr);
        const Zr = dr();
        if (void 0 === Vr || Vr.nuclear !== Zr) {
          var Rr;
          const or = function(rr) {
            return am(OU, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr)
          }(mr, rr.blockIdToBlockName(Wr));
          Vr = {
            info: or,
            rootName: mr,
            live: null !== or && !0 === (null === (Rr = this.live) || void 0 === Rr ? void 0 : Rr.handles(mr)),
            nuclear: Zr
          }, this.byRootId.set(xr, Vr)
        }
        return Vr
      }
    }
    const HU = 500;
    var uU = or(37595);
    const TU = (0, mr.memo)((function(rr) {
        var Wr, or;
        let {
          store: xr
        } = rr;
        const {
          t: Vr
        } = (0, Bx.v)(), [Zr, dr] = (0, mr.useState)(null), {
          top: Rr
        } = (0, uU.G)(Zr), [gr, Xr] = (0, mr.useState)((() => xr.get()));
        (0, mr.useEffect)((() => (Xr(xr.get()), xr.subscribe((() => {
          Xr(xr.get())
        })))), [xr]);
        const nr = null !== gr.info;
        (0, mr.useEffect)((() => {
          if (null === Rr || !nr) return;
          const rr = document.documentElement;
          return rr.style.setProperty("--baf2-look-target-top", `${Rr}px`), () => {
            rr.style.removeProperty("--baf2-look-target-top")
          }
        }), [Rr, nr]);
        const {
          openInGameMenuName: Sr,
          openEverythingMenuName: Er,
          isTouchScreen: Br
        } = (0, dx.s)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
          info: Nr,
          tool: Ur,
          live: zr,
          wrench: Dr,
          atomic: pr
        } = gr, Kr = gr.visible && null === Sr && null === Er;
        if (null === Nr) return null;
        const Lr = null !== Dr.detail ? Vr(Dr.detail) : null !== (Wr = gr.plan) && void 0 !== Wr && Wr.ctrl ? Vr("buildAFactory2Game:lookPlanCtrl") : null !== Nr.detail ? Vr(Nr.detail, null === Nr.detailItem ? void 0 : {
          item: Vr(Nr.detailItem)
        }) : null;
        return (0, RV.jsxs)("div", {
          ref: dr,
          className: Xx()("Baf2LookTarget", {
            Visible: Kr
          }),
          style: null === Rr ? void 0 : {
            top: Rr
          },
          "aria-hidden": !Kr,
          children: [(0, RV.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Vr(Nr.name)
          }), null !== gr.plan && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vr(gr.plan.key, {
              kind: Vr(gr.plan.kindKey),
              w: String(gr.plan.w),
              h: String(gr.plan.h),
              d: String(gr.plan.d),
              count: String(gr.plan.count)
            })
          }), void 0 !== (null === (or = gr.plan) || void 0 === or ? void 0 : or.why) && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Vr(gr.plan.why)
          }), null !== Dr.mode && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vr(Dr.mode)
          }), null !== Ur ? (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Vr(Ur.key, {
              item: Vr(Ur.needed),
              held: null === Ur.held ? "" : Vr(Ur.held)
            })
          }) : null !== zr ? (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vr(zr.key, cR(Vr, zr))
          }) : null !== Lr && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Lr
          }), pr.length > 0 && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vr("buildAFactory2Game:lookAtomicRecipes", {
              list: pr.map((rr => {
                let {
                  output: Wr,
                  inputs: or
                } = rr;
                const mr = or.length > 1 ? ` ${Vr("buildAFactory2Game:recipeMore",{count:String(or.length-1)})}` : "";
                return `${Vr((0,Jx.e)(or[0]))}${mr} \u2192 ${Vr((0,Jx.e)(Wr))}`
              })).join(", ")
            })
          }), null !== Dr.next && (0, RV.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Vr(Dr.next, {
              state: null === Dr.nextState ? "" : Vr(Dr.nextState),
              use: Vr(Br ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      YU = [],
      sU = [
        [0, -1, 0]
      ];

    function yU(rr) {
      const Wr = [rr];
      for (let or = 1; or <= 4; or++) or > 1 && Wr.push(`${rr}|meta|rot${or}`), Wr.push(`${rr}|meta|rot${or}|Running`);
      return Wr
    }

    function iU(rr, Wr) {
      return [Math.floor(rr[0] / Wr), Math.floor(rr[1] / Wr), Math.floor(rr[2] / Wr)]
    }

    function PU(rr, Wr, or) {
      return `${rr},${Wr},${or}`
    }

    function jU(rr) {
      const Wr = rr.split("|")[0];
      if (!jW(Wr)) return YU;
      const or = QW[Wr];
      if (HW(or)) return sU;
      const mr = iN(rr);
      return uW(or) ? [
        [-mr[0], -mr[1], -mr[2]]
      ] : nx(or) ? function(rr, Wr) {
        const or = rr[0] - 2 * Wr[0],
          mr = rr[2] - 2 * Wr[2],
          xr = [];
        for (let Vr = -1; Vr <= 1; Vr++)
          for (let Wr = -1; Wr <= 1; Wr++) xr.push([or + Vr, rr[1], mr + Wr]);
        return xr
      }([0, 0, 0], mr) : YU
    }
    const rz = [.5, .5, .5],
      Wz = [.2, .8, .3],
      oz = [.45, 1, .5];
    class mz {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(rr) {
        this.indexed = !0;
        for (const Wr of zW)
          for (const or of yU(Wr)) {
            const Wr = rr.blockNameToBlockId(or, !0),
              mr = jU(or);
            null !== Wr && mr.length > 0 && (this.offsetsList.push(mr), this.offsetsIndexById[Wr] = this.offsetsList.length)
          }
      }
      onAfterRender(rr, Wr) {
        this.indexed || this.index(rr);
        const or = performance.now();
        if (or - this.lastCheckMs < 100) return;
        this.lastCheckMs = or, this.checks++;
        const mr = uE.c.Gn,
          [xr, Vr, Zr] = iU(Wr, mr);
        let dr = !1;
        const Rr = [];
        let gr = 0;
        for (let Xr = xr - 2; Xr <= xr + 2; Xr++)
          for (let Wr = Vr - 1; Wr <= Vr + 1; Wr++)
            for (let xr = Zr - 2; xr <= Zr + 2; xr++) {
              const Vr = gr++,
                Zr = PU(Xr, Wr, xr),
                nr = rr.getChunkVersion(Xr, Wr, xr);
              let Sr = this.chunks.get(Zr);
              null !== nr ? (Sr || (Sr = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Zr, Sr)), Sr.seenAt = this.checks, Sr.checkedVersion !== nr && (Sr.checkedVersion = nr, dr = !0), Sr.scannedVersion !== nr && or - Sr.scannedAt >= 500 && Rr.push({
                slot: Vr,
                entry: Sr,
                origin: [Xr * mr, Wr * mr, xr * mr]
              })) : (dr ||= void 0 !== Sr, this.chunks.delete(Zr))
            }
        this.scanDue(rr, Rr) && (dr = !0);
        for (const [Xr, nr] of this.chunks) nr.seenAt !== this.checks && (dr ||= nr.machines.length > 0, this.chunks.delete(Xr));
        for (const Xr of this.chunks.values())
          for (const [Wr, or, mr] of Xr.cellChunks)(Math.abs(Wr - xr) > 2 || Math.abs(or - Vr) > 1 || Math.abs(mr - Zr) > 2) && this.watchCellChunk(rr, Wr, or, mr) && (dr = !0);
        for (const [Xr, nr] of this.cellChunks) nr.seenAt !== this.checks && this.cellChunks.delete(Xr);
        dr && this.refresh(rr)
      }
      dispose(rr) {
        this.clearMeshes(rr), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(rr, Wr) {
        const or = Math.max(Wr.findIndex((rr => {
          let {
            slot: Wr
          } = rr;
          return Wr >= this.scanFrom
        })), 0);
        let mr = 96;
        for (let xr = 0; xr < Wr.length; xr++) {
          const {
            slot: Vr,
            entry: Zr,
            origin: dr
          } = Wr[(or + xr) % Wr.length];
          if (mr -= this.scan(rr, Zr, dr), mr <= 0) {
            this.scanFrom = Vr + 1;
            break
          }
        }
        return Wr.length > 0
      }
      scan(rr, Wr, or) {
        let [mr, xr, Vr] = or;
        const Zr = uE.c.Gn,
          dr = this.hits;
        dr.length = 0;
        const Rr = rr.scanBlocks(mr, xr, Vr, mr + Zr, xr + Zr, Vr + Zr, this.offsetsIndexById, dr),
          gr = [];
        for (let Xr = 0; Xr < dr.length; Xr += 4) gr.push({
          pos: [dr[Xr], dr[Xr + 1], dr[Xr + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[dr[Xr + 3]] - 1]
        });
        return Wr.machines = gr, Wr.cellChunks = function(rr, Wr) {
          const or = new Set,
            mr = [];
          for (const {
              pos: xr,
              offsets: Vr
            }
            of rr)
            for (const [rr, Zr, dr] of Vr) {
              const Vr = iU([xr[0] + rr, xr[1] + Zr, xr[2] + dr], Wr),
                Rr = PU(...Vr);
              or.has(Rr) || (or.add(Rr), mr.push(Vr))
            }
          return mr
        }(gr, Zr), Wr.scannedVersion = Wr.checkedVersion, Wr.scannedAt = performance.now(), Math.max(Rr, 1)
      }
      watchCellChunk(rr, Wr, or, mr) {
        const xr = PU(Wr, or, mr),
          Vr = rr.getChunkVersion(Wr, or, mr),
          Zr = this.cellChunks.get(xr);
        return null === Vr ? this.cellChunks.delete(xr) : (null === Zr || void 0 === Zr ? void 0 : Zr.version) === Vr ? (Zr.seenAt = this.checks, !1) : (this.cellChunks.set(xr, {
          version: Vr,
          seenAt: this.checks
        }), !0)
      }
      refresh(rr) {
        const Wr = function(rr, Wr) {
            const or = new Set,
              mr = [];
            for (const {
                pos: xr,
                offsets: Vr
              }
              of rr)
              for (const [rr, Zr, dr] of Vr) {
                const Vr = xr[0] + rr,
                  Rr = xr[1] + Zr,
                  gr = xr[2] + dr,
                  Xr = `${Vr},${Rr},${gr}`;
                or.has(Xr) || (or.add(Xr), Wr(Vr, Rr, gr) && mr.push([Vr, Rr, gr]))
              }
            return mr
          }([...this.chunks.values()].flatMap((rr => rr.machines)), ((Wr, or, mr) => rr.isBlockInLoadedChunk(Wr, or, mr) && 0 === rr.getBlockId(Wr, or, mr))),
          or = Wr.join(";");
        or !== this.shownKey && (this.shownKey = or, this.clearMeshes(rr), Wr.length > 0 && (this.meshes = [this.build(rr, Wr, !1), this.build(rr, Wr, !0)]))
      }
      build(rr, Wr, or) {
        const mr = Wr[0],
          xr = [],
          Vr = [];
        for (const [Zr, dr, Rr] of Wr)(0, TE.d)(xr, Vr, [Zr - mr[0] + .5, dr - mr[1] + .5, Rr - mr[2] + .5], rz, or);
        return rr.createGameMesh({
          positions: xr,
          indices: Vr
        }, {
          rgb: or ? oz : Wz,
          alpha: .4
        }, mr)
      }
      clearMeshes(rr) {
        for (const Wr of this.meshes) rr.disposeGameMesh(Wr);
        this.meshes = []
      }
    }
    const xz = 1 / .6,
      Vz = 200,
      Zz = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      dz = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Rz = 2 * Math.PI / 3;
    class gz {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zz;
        this.style = rr, this.particles = null, this.points = new Float32Array(800), this.budget = Vz, this.lastMs = 0
      }
      static blade() {
        return new gz(dz)
      }
      NS(rr, Wr) {
        const or = Math.min(Wr.arcStruck, Wr.arcPoints.length);
        this.draw(rr, [Wr.arcFrom, ...Wr.arcPoints], Wr.arcPoints.slice(0, or))
      }
      onBlade(rr, Wr) {
        const [or, mr, xr] = Wr.bladeCentre, [Vr, Zr] = Wr.bladeFacing, dr = or - 1.5 * Vr, Rr = xr - 1.5 * Zr, gr = Math.atan2(Zr, Vr), Xr = [];
        for (let nr = 0; nr <= 8; nr++) {
          const rr = gr - Rz / 2 + Rz * nr / 8;
          Xr.push([dr + 2.5 * Math.cos(rr), mr, Rr + 2.5 * Math.sin(rr)])
        }
        this.draw(rr, Xr, Wr.bladeStruck)
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null
      }
      draw(rr, Wr, or) {
        if (!rr.particlesEnabled() || Wr.length < 2) return;
        const mr = performance.now();
        this.budget = Math.min(Vz, this.budget + (mr - this.lastMs) / 1e3 * Vz), this.lastMs = mr;
        const xr = [];
        let Vr = 0,
          Zr = Wr[0];
        for (const zr of Wr.slice(1)) {
          const rr = Math.min(48, Math.round(Math.hypot(zr[0] - Zr[0], zr[1] - Zr[1], zr[2] - Zr[2]) * this.style.perBlock));
          xr.push([Zr, zr, rr]), Vr += rr, Zr = zr
        }
        const dr = or.length;
        Vr += 10 * dr;
        const Rr = Vr > this.budget ? this.budget / Vr : 1;
        if (0 === Vr || Rr * Vr < 1) return;
        const gr = Wr[0],
          [Xr, nr, Sr] = gr,
          Er = this.points;
        let Br = 0;
        const Nr = (rr, Wr, or, mr) => {
          const xr = 4 * Br;
          Er[xr] = rr - Xr, Er[xr + 1] = Wr - nr, Er[xr + 2] = or - Sr, Er[xr + 3] = mr, Br++
        };
        xr.forEach(((rr, Wr) => {
          let [or, mr, xr] = rr;
          const Vr = Math.min(Math.floor(xr * Rr), Vz - Br),
            Zr = Math.hypot(mr[0] - or[0], mr[1] - or[1], mr[2] - or[2]),
            dr = 0 === Wr && Zr > 0 ? Math.min(.5, .1 * Zr) / Zr : 0;
          for (let Rr = 0; Rr < Vr; Rr++) {
            const rr = dr + (Rr + .5) / Vr * (1 - dr);
            Nr(or[0] + (mr[0] - or[0]) * rr, or[1] + (mr[1] - or[1]) * rr, or[2] + (mr[2] - or[2]) * rr, .15)
          }
        }));
        const Ur = Math.floor(10 * Rr);
        for (let zr = 0; zr < dr; zr++) {
          const [rr, Wr, mr] = or[zr];
          for (let or = 0; or < Ur && Br < Vz; or++) Nr(rr, Wr, mr, 2.5)
        }
        this.budget -= Br, this.particles ??= rr.createParticles(function(rr) {
          const [Wr, or] = rr.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: rr.life[0] / xz,
            maxLifeTime: rr.life[1] / xz,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Wr[0], Wr[1], Wr[2], 1],
              maxColor: [or[0], or[1], or[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Wr[0], Wr[1], Wr[2], 0],
              maxColor: [or[0], or[1], or[2], 0]
            }],
            blendMode: Sd.e.Add
          }
        }(this.style), {
          pos: gr
        }), this.particles.emitPoints(gr, Er, Br)
      }
    }
    const Xz = new Set(["Sky Spring"]);

    function nz(rr, Wr, or) {
      const mr = rr.split("|")[0];
      return "Air" !== Wr || or || ! function(rr) {
        const Wr = rr.split("|")[0];
        return void 0 !== yW[Wr] || Xz.has(Wr)
      }(mr) ? null : rr
    }
    class Sz {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(rr) {
        const Wr = rr - this.lastTapAt >= 300;
        return this.lastTapAt = rr, Wr
      }
    }
    class Ez {
      constructor() {
        this.presses = new Sz, this.predicted = null
      }
      tap(rr, Wr) {
        const or = this.presses.isNewPress(Wr);
        return or && (this.predicted = {
          station: rr,
          at: Wr
        }), or
      }
      consumeServerOpen(rr, Wr) {
        const or = this.predicted;
        return !(null === or || or.station !== rr || Wr - or.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Bz {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(rr, Wr) {
        return rr && (this.thrustAt = Wr), Wr - this.thrustAt < 200
      }
    }
    const Nz = [.1, .05, .1],
      Uz = {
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
        blendMode: Sd.e.OneOne
      };
    class zz {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Bz, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      NS(rr, Wr) {
        for (const [or, mr] of Wr.baf2JetFlames) rr.isLocalPlayer(or) || (mr ? this.lit.add(or) : this.lit.delete(or))
      }
      onAfterRender(rr, Wr) {
        const or = performance.now(),
          mr = this.hold.lit(this.selfThrusting(rr, Wr), or);
        for (const [xr, Vr] of this.flames)(xr === Wr ? mr : this.lit.has(xr)) || this.setEmitting(Vr, !1), xr === Wr || rr.getPositionView(xr) ? !Vr.emitting && or - Vr.offAt >= 1300 && (Vr.particles.stop(), this.flames.delete(xr)) : (Vr.particles.dispose(), this.flames.delete(xr), this.lit.delete(xr));
        mr && this.draw(rr, Wr, Wr);
        for (const xr of this.lit) this.draw(rr, Wr, xr)
      }
      dispose() {
        for (const rr of this.flames.values()) rr.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(rr, Wr) {
        var or;
        const mr = rr.getLocalPlayerMovement();
        return !!mr && (null !== (xr = {
          option: null !== (or = rr.getClientOption(Wr, "jumpHoldThrust")) && void 0 !== or ? or : null,
          jumping: mr.jumpHeld,
          onGround: mr.onGround,
          alive: rr.isAlive(Wr)
        }).option && xr.option.maxUpSpeed >= 0 && xr.jumping && !xr.onGround && xr.alive);
        var xr
      }
      draw(rr, Wr, or) {
        var mr, xr;
        const Vr = this.pos;
        if (!rr.readDrawnPosition(or, Vr)) return;
        const Zr = rr.readDrawnPosition(Wr, this.camera) ? this.camera : Vr;
        if (!((Vr[0] - Zr[0]) ** 2 + (Vr[1] - Zr[1]) ** 2 + (Vr[2] - Zr[2]) ** 2 < 1600) || !rr.particlesEnabled()) {
          const rr = this.flames.get(or);
          return void(rr && this.setEmitting(rr, !1))
        }
        const dr = null !== (mr = this.flames.get(or)) && void 0 !== mr ? mr : this.create(rr, or, Vr),
          Rr = null !== (xr = rr.getDrawnHeading(or)) && void 0 !== xr ? xr : 0,
          gr = this.at;
        gr[0] = Vr[0] - .35 * Math.sin(Rr), gr[1] = Vr[1] + 1.05, gr[2] = Vr[2] - .35 * Math.cos(Rr), dr.particles.moveTo(gr), this.setEmitting(dr, !0)
      }
      setEmitting(rr, Wr) {
        rr.emitting !== Wr && (rr.emitting = Wr, Wr || (rr.offAt = performance.now()), rr.particles.setEmitRate(Wr ? 60 : 0))
      }
      create(rr, Wr, or) {
        const mr = {
          particles: rr.createParticles(Uz, {
            pos: or,
            half: Nz
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Wr, mr), mr
      }
    }

    function Dz(rr) {
      return "Reactor Frame" === so("reactor", rr)
    }

    function pz(rr) {
      return wo("reactor", rr) && !Dz(rr) && (rr.startsWith("Reactor Glass") || rr.startsWith("Reactor Port"))
    }
    const Kz = "baf2Goal";
    class Lz {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Kx.l.subscribe("setDirectionArrow", (rr => {
          let {
            id: Wr,
            position: or
          } = rr;
          Wr === Kz && (this.goal = or, this.checkedAt = -1 / 0)
        })), Kx.l.subscribe("clearDirectionArrow", (rr => {
          let {
            id: Wr
          } = rr;
          null !== Wr && Wr !== Kz || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const rr of this.subs) Kx.l.unsubscribe(rr)
      }
      sideOf(rr, Wr, or, mr) {
        const xr = this.goal;
        if (!xr) return 0;
        or - this.checkedAt > 1e3 && (this.checkedAt = or, this.open = function(rr, Wr) {
          const [or, mr, xr] = rr.map(Math.floor);
          if (!pz(Wr(or, mr, xr))) return null;
          for (const [Vr, Zr] of [
              [1, 0],
              [0, 1]
            ]) {
            const rr = Wr(or + Vr, mr, xr + Zr),
              dr = Wr(or - Vr, mr, xr - Zr);
            if (Dz(dr) && pz(rr)) return [Vr, 0, Zr];
            if (Dz(rr) && pz(dr)) return [0 - Vr, 0, 0 - Zr]
          }
          return null
        }(xr, ((Wr, or, mr) => rr.blockIdToBlockName(rr.getBlockId(Wr, or, mr)))));
        const Vr = this.open;
        if (!Vr) return 0;
        const Zr = mr(xr);
        if (Math.abs(Zr.x - Wr.x) > .05 || Math.abs(Zr.y - Wr.y) > .05) return 0;
        const dr = mr([xr[0] + Vr[0], xr[1], xr[2] + Vr[2]]).x - Zr.x;
        return Math.abs(dr) < .3 ? 0 : dr > 0 ? 1 : -1
      }
    }
    class lz {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Lz, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.wE = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Dp = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((rr => {
          for (const Wr of rr) Wr.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Wr.target, Wr.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.wE || this.clear()
        }, window.addEventListener("resize", this.Dp)
      }
      onAfterRender(rr, Wr) {
        var or;
        this.api = rr, this.project = null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.projectWorldPosToScreenPos) && void 0 !== or ? or : null, this.queued || this.wE || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.wE = !0;
        for (const rr of this.moved.keys()) rr.style.transform = "";
        this.moved.clear();
        for (const rr of this.sideLabels.keys()) rr.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Dp)
      }
      clear() {
        for (const Vr of this.moved.keys()) Vr.isConnected || this.moved.delete(Vr);
        for (const Vr of this.sideLabels.keys()) Vr.isConnected || this.sideLabels.delete(Vr);
        if (0 === this.arrows.length) return;
        const rr = performance.now(),
          Wr = rr - this.refreshedAt > 1e3;
        Wr && (this.refreshedAt = rr, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const or = this.trackerBox(),
          mr = this.barsBox(),
          xr = this.toastBox(Wr);
        (or || mr || xr) && Wr && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Vr = 0; Vr < this.arrows.length; Vr++) {
          const Wr = this.arrows[Vr];
          this.labelOffsets.set(Wr, this.runLabelAside(Wr, rr));
          const Zr = (or ? this.shiftLeftOf(Wr, or) : 0) || this.shiftOnScreen(Wr),
            dr = Math.min(mr ? this.liftAbove(Wr, mr, Zr) : 0, xr ? this.liftAbove(Wr, xr, Zr) : 0),
            Rr = this.moved.get(Wr);
          if (0 !== Zr || 0 !== dr) {
            const rr = 0 === dr ? `translateX(${Zr}px)` : `translate(${Zr}px, ${dr}px)`;
            Rr !== rr && (Wr.style.transform = rr, this.moved.set(Wr, rr))
          } else void 0 !== Rr && (Wr.style.transform = "", this.moved.delete(Wr))
        }
      }
      trackerBox() {
        var rr, Wr;
        const or = null !== (rr = this.tracker) && void 0 !== rr && rr.isConnected ? this.tracker : null !== (Wr = this.trackers[0]) && void 0 !== Wr ? Wr : null;
        if (or !== this.tracker && this.watch(or), this.boxStale && or) {
          var mr, xr, Vr;
          this.boxStale = !1;
          const rr = or.closest(".NoRoom") ? null : or.getBoundingClientRect(),
            Wr = rr && rr.width > 0 ? null === (mr = this.hud) || void 0 === mr ? void 0 : mr.getBoundingClientRect() : void 0,
            Zr = rr && Wr ? Math.max(rr.top, Wr.top) : null !== (xr = null === rr || void 0 === rr ? void 0 : rr.top) && void 0 !== xr ? xr : 0,
            dr = rr && Wr ? Math.min(rr.bottom, Wr.bottom) : null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.bottom) && void 0 !== Vr ? Vr : 0;
          this.box = rr && rr.width > 0 && dr > Zr ? {
            left: rr.left,
            top: Zr,
            right: rr.right,
            bottom: dr
          } : null
        }
        return or ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var rr;
          this.barsStale = !1;
          const Wr = null === (rr = this.statBars[0]) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
          this.bars = Wr && Wr.width > 0 && Wr.height > 0 ? {
            left: Wr.left,
            top: Wr.top,
            right: Wr.right,
            bottom: Wr.bottom
          } : null
        }
        return this.bars
      }
      toastBox(rr) {
        var Wr;
        const or = null !== (Wr = this.toasts[0]) && void 0 !== Wr ? Wr : null;
        if (or !== this.toastEl || rr && or) {
          this.toastEl = or;
          const rr = null === or || void 0 === or ? void 0 : or.getBoundingClientRect();
          this.toast = rr && rr.width > 0 && rr.height > 0 ? {
            left: rr.left,
            top: rr.top,
            right: rr.right,
            bottom: rr.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(rr, Wr, or) {
        var mr;
        const xr = this.anchorOf(rr);
        if (!xr) return 0;
        const Vr = xr.x + or + (null !== (mr = this.labelOffsets.get(rr)) && void 0 !== mr ? mr : 0),
          {
            halfWidth: Zr,
            labelled: dr
          } = this.extentOf(rr),
          Rr = xr.y + this.em * (dr ? 6.2 : 3);
        return Rr < Wr.top - 6 || Vr + Zr < Wr.left - 6 || Vr - Zr > Wr.right + 6 ? 0 : Wr.top - 6 - Rr
      }
      watch(rr) {
        var Wr, or;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Wr = this.hud) || void 0 === Wr || Wr.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = rr, this.hud = null !== (or = null === rr || void 0 === rr ? void 0 : rr.closest(".Baf2QuestHud")) && void 0 !== or ? or : null, this.box = null, this.boxStale = !0, rr && this.sizes.observe(rr), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(rr, Wr) {
        var or;
        const mr = this.anchorOf(rr);
        if (!mr) return 0;
        const {
          y: xr
        } = mr, Vr = mr.x + (null !== (or = this.labelOffsets.get(rr)) && void 0 !== or ? or : 0), Zr = this.em, {
          halfWidth: dr,
          labelled: Rr
        } = this.extentOf(rr), gr = xr - Zr, Xr = Vr + dr;
        return xr + Zr * (Rr ? 6.2 : 3) < Wr.top || gr > Wr.bottom || Xr < Wr.left - 6 || Vr - dr > Wr.right ? 0 : Math.max(Wr.left - 6 - Xr, 6 - (Vr - dr))
      }
      shiftOnScreen(rr) {
        var Wr;
        const or = this.anchorOf(rr);
        if (!or) return 0;
        const {
          halfWidth: mr
        } = this.extentOf(rr), xr = or.x + (null !== (Wr = this.labelOffsets.get(rr)) && void 0 !== Wr ? Wr : 0), Vr = xr + mr - (this.innerWidth - 6);
        return Vr > 0 ? -Vr : Math.max(0, 6 - (xr - mr))
      }
      runLabelAside(rr, Wr) {
        var or;
        let mr = null;
        for (let Zr = 0; Zr < rr.children.length; Zr++) rr.children[Zr].classList.contains("DirectionArrowLabel") && (mr = rr.children[Zr]);
        if (!mr) return 0;
        const xr = rr.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(rr) : null,
          Vr = (xr && this.api ? this.side.sideOf(this.api, {
            x: xr.x / this.innerWidth * 100,
            y: xr.y / this.innerHeight * 100
          }, Wr, this.project) : 0) * this.halfWidthOf(mr);
        return Vr !== (null !== (or = this.sideLabels.get(mr)) && void 0 !== or ? or : 0) && (mr.style.transform = 0 === Vr ? "" : `translateX(-50%) translateX(${Vr}px)`, 0 === Vr ? this.sideLabels.delete(mr) : this.sideLabels.set(mr, Vr)), Vr
      }
      extentOf(rr) {
        let Wr = this.em,
          or = !1;
        for (let mr = 0; mr < rr.children.length; mr++) {
          const xr = rr.children[mr],
            Vr = xr.classList.contains("DirectionArrowLabel");
          or ||= Vr, (Vr || xr.classList.contains("DirectionArrowDistance")) && (Wr = Math.max(Wr, this.halfWidthOf(xr)))
        }
        return {
          halfWidth: Wr,
          labelled: or
        }
      }
      halfWidthOf(rr) {
        let Wr = this.halfWidths.get(rr);
        return void 0 === Wr && (Wr = rr.offsetWidth / 2, this.halfWidths.set(rr, Wr), this.sizes.observe(rr), this.labels.add(rr)), Wr
      }
      forgetGoneLabels() {
        for (const rr of this.labels) rr.isConnected || (this.sizes.unobserve(rr), this.halfWidths.delete(rr), this.labels.delete(rr))
      }
      anchorOf(rr) {
        const Wr = rr.style.translate,
          or = this.anchors.get(rr);
        if (or && or.translate === Wr && or.innerWidth === this.innerWidth && or.innerHeight === this.innerHeight) return or;
        const mr = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Wr);
        if (!mr) return null;
        const xr = {
          translate: Wr,
          x: parseFloat(mr[1]) / 100 * this.innerWidth,
          y: parseFloat(mr[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(rr, xr), xr
      }
    }
    const Qz = "Baf2ArrowText";

    function Fz(rr, Wr) {
      const or = rr.rows.find((rr => rr.current));
      return wr(rr.tutorial) && null !== or && void 0 !== or && or.item && kx(or) && ar(or.item).includes(Wr) ? or.item : null
    }
    const az = new class {
      constructor(rr) {
        this.select = rr, this.picks = new Map
      }
      open(rr, Wr, or) {
        const mr = Fz(Wr, rr);
        null !== mr && this.OE(rr, mr, or)
      }
      follow(rr, Wr) {
        if (dr())
          for (const [or, {
              item: mr,
              had: xr
            }] of this.picks) {
            const Vr = Fz(rr, or);
            Vr !== mr && (null !== Vr && Wr(mr) > xr ? this.OE(or, Vr, Wr) : this.picks.delete(or))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      OE(rr, Wr, or) {
        this.picks.set(rr, {
          item: Wr,
          had: or(Wr)
        }), this.select(rr, Wr)
      }
    }(Lx.p);

    function Cz(rr) {
      return Wr => {
        let or = 0;
        for (const mr of rr.getInventoryItems())(null === mr || void 0 === mr ? void 0 : mr.name) === Wr && (or += null === mr.amount ? 1 : Math.max(mr.amount, 0));
        return or
      }
    }

    function Az(rr, Wr, or, mr) {
      rr.getClientOption(Wr, "canCraft") && "inventory" !== dx.d.get("openInGameMenuName") && (az.open(or, mr.get(), Cz(rr)), Kx.l.Un("toggleMenu", `inventory|${or}`))
    }
    let fz = null,
      wz = !1;

    function Oz(rr) {
      const Wr = (0, dV.b)();
      rr === fz && Wr === wz || (fz = rr, wz = Wr, (0, Lx.q)(function(rr, Wr) {
        const or = new Map;
        for (let mr = rr + 1; mr <= xr.length; mr++) {
          const xr = AV(mr, rr, Wr);
          if (xr)
            for (const Wr of zr(mr).unlocks) or.set(Wr, {
              ...xr,
              stepsAway: mr - rr
            })
        }
        return or
      }(rr, Wr)))
    }

    function kz() {
      return (0, Lx.w)(CV(Object.keys(Fr), LV)), () => {
        (0, Lx.w)([])
      }
    }

    function hz(rr, Wr, or) {
      var mr, xr;
      const Vr = rr.getTargetedBlock();
      if (!Vr || ! function(rr, Wr, or) {
          if ("Chest" !== Wr) return !1;
          const mr = rr.split("|")[0];
          if (!jW(mr) || 0 === QW[mr].outputSlots.length) return !1;
          const xr = iN(rr);
          return or[0] === xr[0] && or[1] === xr[1] && or[2] === xr[2]
        }(or, null === (mr = rr.iH(Wr)) || void 0 === mr ? void 0 : mr.name, Vr.normal)) return !1;
      const [Zr, dr, Rr] = Vr.bE, gr = rr.getBlockId(Zr, dr, Rr);
      return 0 === gr || !0 === (null === (xr = Ar.g[gr]) || void 0 === xr ? void 0 : xr.canBePlacedOver)
    }
    var cz = or(40094);
    const bz = new Set(Vo.e);
    class Gz {
      constructor(rr) {
        this.toasts = rr, this.lastAt = -1 / 0
      }
      onAltAction(rr, Wr, or) {
        const mr = rr.getTargetedBlock();
        if (!mr || function(rr) {
            const Wr = rr.split("|")[0];
            return jW(Wr) || null !== Nm(Wr) || lr(Wr) || Vo.e.includes(Wr)
          }(or) && !bz.has(or.split("|")[0])) return;
        const xr = rr.iH(Wr);
        if (!xr || !bz.has(xr.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Vr = xr.typeObj.id,
          [Zr, dr, Rr] = mr.bE,
          gr = rr.getBlockId(Zr, dr, Rr),
          Xr = Ar.g[gr];
        (0 === gr || null !== Xr && void 0 !== Xr && Xr.ES || null !== Xr && void 0 !== Xr && Xr.canBePlacedOver) && rr.isSolidToPlayerBlockId(Vr) && rr.canModifyBlockAt(Zr, dr, Rr) && rr.dor(Zr, dr, Rr, Vr) && !rr.dor(Zr, dr, Rr, Vr, Wr) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Jr.wd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Jr.E.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class tz {
      constructor(rr) {
        this.show = rr, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(rr, Wr, or) {
        var mr;
        if (!Wr) return this.started = null, void this.gatedThisHold.clear();
        if (!rr) return void(this.started = null);
        const xr = `${rr.x},${rr.y},${rr.z},${rr.held}`;
        if (xr === this.started) return;
        this.started = xr;
        const Vr = Cm(rr.y) ? kU(rr.block, rr.held, rr.level) : null;
        if (null === Vr || this.gatedThisHold.has(xr)) return;
        this.gatedThisHold.add(xr);
        const Zr = rr.block.split("|")[0];
        or - (null !== (mr = this.hintedAt.get(Zr)) && void 0 !== mr ? mr : -1 / 0) < 5e3 || (this.hintedAt.set(Zr, or), this.show({
          baf2ToastText: hU(Vr, rr.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var ez = or(37);

    function Iz(rr, Wr) {
      const or = [...rr.baf2CoreBankPaused];
      for (const [xr] of rr.baf2CoreBanked) or.push(xr);
      for (const Zr of xr) {
        for (const {
            item: rr
          }
          of Zr.cost) or.push(rr);
        for (const rr of Zr.newDeposits) or.push(rr.block);
        for (const rr of Zr.unlocks) or.push(rr, Cr(rr));
        Zr.reward && or.push(Zr.reward);
        for (const {
            item: rr
          }
          of null !== (mr = null === (Vr = Zr.charge) || void 0 === Vr ? void 0 : Vr.items) && void 0 !== mr ? mr : []) {
          var mr, Vr;
          or.push(rr)
        }
      }
      return {
        message: rr,
        itemNames: Wr([...new Set(or)])
      }
    }
    const vz = "baf2MultiblockGuide";
    const Mz = new Map;
    const Jz = function(rr, Wr, or, xr) {
      let {
        localPlayerId: Vr
      } = xr;
      const Zr = new YZ,
        dr = new GS,
        gr = new qS,
        Xr = new MS(gr),
        nr = (rr, Wr) => {
          Wr ? Xr.observe(rr) : Xr.unobserve(rr)
        },
        Sr = new vS,
        Er = new uS(nr),
        Br = rr => Er.covers(rr),
        Nr = new nE;
      let Ur;
      const zr = new NZ(((rr, Wr) => {
          Ur.sendMessageToServer(rr, Wr)
        })),
        Dr = () => {
          zr.send("baf2QuestBookRequest", null)
        },
        Kr = rr => {
          zr.send(Or, rr)
        },
        Lr = rr => function(rr, Wr, or) {
          const mr = {};
          for (const xr of or) {
            let or = Mz.get(xr);
            void 0 === or && (or = rr.getItemStat(Wr, xr, "displayName"), Mz.set(xr, or)), mr[xr] = or
          }
          return mr
        }(Ur, Vr, rr),
        Qr = new Cx(Dr),
        Fr = new lE((() => dx.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        ar = new oX(zr, Qr, Fr),
        Cr = new AE,
        fr = new Gz(Fr),
        wr = new tz((rr => {
          Fr.show(rr, rr.baf2ToastMs)
        })),
        hr = new tE(nr),
        cr = new ZU(hr),
        br = new dZ,
        Gr = new fU,
        tr = new kZ,
        er = new HE({
          read: () => !1 !== ez.g.getItem(vz),
          write: rr => {
            ez.g.setItem(vz, rr)
          }
        }),
        Ir = new NB(er),
        vr = new DB(er),
        Mr = new IB(er, (rr => function(rr, Wr) {
          const or = Od(Wr.w, Wr.h, Wr.d),
            mr = new Uint8Array(or);
          for (let xr = 0; xr < or; xr++) {
            const or = XB(rr, qo(Wr, Yo(Wr, xr)));
            mr[xr] = null === or ? 0 : Cd(or)
          }
          return mr
        }(Ur, rr)), Kr),
        Hr = new vB(er, Kr),
        ur = new tB,
        Tr = (rr, Wr) => {
          let [or, mr, xr] = rr;
          ur.answered(Wr) || Fr.show({
            baf2ToastText: [(0, Jr.wd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: or,
                h: mr,
                d: xr
              }
            }, Jr.E.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Mr.onSizeNotTaken(Tr), Hr.onSizeNotTaken(Tr);
      const Yr = new HB,
        sr = new QN(er),
        Pr = new aN,
        jr = new tN(Pr),
        rW = new sN,
        oW = new dU,
        mW = new zU(oW),
        xW = new AU(oW),
        dW = oW.lookSource(),
        RW = new qU({
          handles: rr => dW.handles(rr) || rr === qr,
          line: (rr, Wr) => rr === qr ? function(rr, Wr, or) {
            var mr;
            const xr = ir(null === (mr = Wr.at(or)) || void 0 === mr ? void 0 : mr.item);
            return null === xr ? {
              key: `${vU}lookFarmEmpty`
            } : {
              key: rr.blockIdToBlockName(rr.getBlockId(or[0], or[1], or[2])).endsWith("|Running") ? `${vU}lookFarmRunning` : `${vU}lookFarmWaiting`,
              keys: {
                mob: yr(xr)
              }
            }
          }(Ur, hr, Wr) : dW.line(rr, Wr),
          version: () => dW.version() + hr.version()
        }, (rr => KB(er.all(), rr, (rr => XB(Ur, rr)))), (() => Qr.get().tier)),
        gW = new RN,
        XW = new mz,
        SW = new gz,
        EW = gz.blade(),
        BW = new zz,
        NW = new OE,
        UW = new lz,
        DW = new Ez,
        pW = new Sz;
      let KW = -1 / 0,
        LW = -1 / 0,
        lW = -1 / 0;
      const FW = () => {
          zr.send(WW, {
            baf2IslandsAction: "close"
          }), lW = Date.now()
        },
        aW = [];

      function CW(rr) {
        var Wr, or, mr, xr, Vr, Zr, Rr;
        "core" === (null === (Wr = dr.get()) || void 0 === Wr ? void 0 : Wr.kind) && "core" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && zr.send(pr, {
          baf2CoreAction: "close"
        }), "power" === (null === (or = dr.get()) || void 0 === or ? void 0 : or.kind) && "power" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && zr.send("baf2PowerClose", null), "water" === (null === (mr = dr.get()) || void 0 === mr ? void 0 : mr.kind) && "water" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && zr.send(VW.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (xr = dr.get()) || void 0 === xr ? void 0 : xr.kind) && "terminal" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && zr.send(ZW, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Vr = dr.get()) || void 0 === Vr ? void 0 : Vr.kind) && "islands" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && FW();
        const gr = oW.getStatus();
        "collider" === (null === (Zr = dr.get()) || void 0 === Zr ? void 0 : Zr.kind) && "collider" !== (null === rr || void 0 === rr ? void 0 : rr.kind) && gr && zr.send(nW, {
          baf2ColAt: gr.baf2ColAt,
          baf2ColAction: "close"
        });
        const Xr = rr => "reactor" === rr || "battery" === rr;
        if (Xr(null === (Rr = dr.get()) || void 0 === Rr ? void 0 : Rr.kind) && !Xr(null === rr || void 0 === rr ? void 0 : rr.kind)) {
          var nr, Sr, Er;
          const rr = "reactor" === (null === (nr = dr.get()) || void 0 === nr ? void 0 : nr.kind) ? null === (Sr = Mr.get()) || void 0 === Sr ? void 0 : Sr.status.baf2RxAt : null === (Er = Hr.get()) || void 0 === Er ? void 0 : Er.status.baf2BatAt;
          rr && Kr(kr(rr, "close"))
        }
        "quests" === (null === rr || void 0 === rr ? void 0 : rr.kind) && Dr(), dr.set(rr), null === rr && Cr.release()
      }

      function AW() {
        (0, Zx.l)(), CW(null)
      }
      let fW = new Set,
        wW = !1;
      const OW = {
        onCreate: rr => {
          Ur = rr, Ur.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Wr of zW) {
            const rr = QW[Wr].inputSlots ? gd(Zr) : Zd(Wr, Zr, br, zr);
            aW.push((0, xx.h)(Wr, rr))
          }
          aW.push((0, Zx.P)((0, mr.createElement)(mr.Fragment, null, (0, mr.createElement)(sS, {
            controller: Er
          }), (0, mr.createElement)(vE, {
            store: hr
          }), (0, mr.createElement)(TU, {
            store: RW
          }), (0, mr.createElement)(KE, {
            store: Qr
          }), (0, mr.createElement)(aE, {
            store: Fr
          }), (0, mr.createElement)(fE, {
            store: Cr
          }), (0, mr.createElement)(hE, {
            store: NW
          }), (0, mr.createElement)(qB, {
            store: Yr
          }), (0, mr.createElement)(CN, {
            store: Pr
          })), {
            content: (0, mr.createElement)(tS, {
              requests: zr,
              store: dr,
              power: br,
              water: tr,
              reactor: Mr,
              battery: Hr,
              collider: oW,
              terminal: Gr,
              quests: Qr,
              tutorial: ar,
              close: Zx.o,
              leave: () => {
                Cr.dropHeld(), (0, Zx.l)()
              },
              askIslands: () => {
                lW = -1 / 0, KW = Date.now(), zr.send(WW, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Zx.l)(), dx.d.set({
                  openEverythingMenuName: Wo.o.SOCIAL
                })
              },
              showCore: rr => {
                CW({
                  kind: "core",
                  core: rr
                }), zr.send(pr, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              CW(null)
            }
          })), aW.push((0, Vx.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              CW({
                kind: "quests"
              }), (0, Zx.C)()
            }
          })), aW.push(function(rr, Wr) {
            let or = null,
              mr = () => {};
            const xr = Wr => {
              var xr;
              let {
                tutorial: Vr,
                tutorialKnown: Zr
              } = Wr;
              (null === (xr = or) || void 0 === xr ? void 0 : xr.tutorial) === Vr && or.tutorialKnown === Zr || (or = {
                tutorial: Vr,
                tutorialKnown: Zr
              }, mr = (0, Vx.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: rX[Vr],
                icon: {
                  kind: "icon",
                  name: jg[Vr]
                },
                iconOnly: !0,
                disabled: !Zr,
                className: "Baf2TutorialButton",
                onClick: () => {
                  rr.next()
                }
              }))
            };
            xr(Wr.get());
            const Vr = Kx.l.subscribe(Qx, xr);
            return () => {
              Kx.l.unsubscribe(Vr), mr()
            }
          }(ar, Qr)), wW = !1, aW.push((0, dV.i)((() => {
            null !== fz && Oz(fz)
          }))), aW.push(kz()), aW.push(function() {
            const rr = Kx.l.subscribe(Qx, vx),
              Wr = () => {
                if (Ix) {
                  const rr = Ix;
                  Ix = null, (0, Lx.t)(rr)
                }
              },
              or = Kx.l.subscribe("toggleMenu", (rr => {
                "inventory" === (null === rr || void 0 === rr ? void 0 : rr.split("|")[0]) && Wr()
              })),
              mr = Kx.l.subscribe("appManagerUpdated|openInGameMenuName", (rr => {
                "inventory" === rr && Wr()
              }));
            return () => {
              Kx.l.unsubscribe(rr), Kx.l.unsubscribe(or), Kx.l.unsubscribe(mr)
            }
          }()), aW.push(function(rr) {
            const Wr = Cz(rr),
              or = Kx.l.subscribe(Qx, (rr => {
                az.follow(rr, Wr)
              }));
            return () => {
              Kx.l.unsubscribe(or), az.clear()
            }
          }(Ur)), aW.push(function() {
            const rr = document.documentElement,
              Wr = (0, EE.b)(".InvenBodyRight", [], (() => {
                const Wr = document.querySelector(".InvenBodyRight");
                Wr && rr.style.setProperty("--baf2-backpack-width", `${Wr.offsetWidth}px`)
              }));
            return () => {
              Wr(), rr.style.removeProperty("--baf2-backpack-width")
            }
          }()), aW.push(function() {
            const rr = document.documentElement;
            return rr.classList.add(Qz), () => {
              rr.classList.remove(Qz)
            }
          }()), aW.push((() => {
            Xr.dispose(), gr.dispose()
          })), Nr.start(Ur), aW.push((() => {
            Nr.dispose(), BW.dispose(), cr.dispose()
          }))
        },
        onClose: () => {
          (0, Lx.t)([]), Ix = null, ex = new Set, fz = null, (0, Lx.q)(new Map), Mz.clear();
          for (const rr of aW) rr();
          Qr.dispose(), RW.dispose(), Fr.dispose(), Cr.dispose(), gW.dispose(), XW.dispose(Ur), Ir.dispose(Ur), vr.dispose(Ur), sr.dispose(Ur), jr.dispose(Ur), Pr.dispose(), rW.dispose(), er.dispose(), Mr.dispose(), Hr.dispose(), Yr.dispose(), SW.dispose(), EW.dispose(), NW.dispose(), mW.dispose(Ur), xW.dispose(Ur), oW.dispose(), UW.dispose()
        },
        onAfterRender: (rr, Wr) => {
          var or, mr, xr;
          try {
            Nr.onAfterRender(Wr)
          } catch (gr) {
            console.error("Error drawing BAF2 belt items", gr)
          }
          try {
            BW.onAfterRender(Ur, Vr)
          } catch (gr) {
            console.error("Error drawing BAF2 jet flames", gr)
          }
          wW || (wW = !0, zr.send("baf2ClientReady", null));
          const Zr = Ur.getPositionView(Vr);
          Er.onAfterRender(Wr, Zr, Sr), hr.onAfterRender(Wr, Zr, Sr, Br), Xr.run(Sr), gW.onAfterRender(Ur, Zr), XW.onAfterRender(Ur, Zr), cr.onAfterRender(Ur, Zr), Ir.onAfterRender(Ur, Zr), vr.onAfterRender(Ur, Vr, Zr), sr.onAfterRender(Ur, Vr, Zr), jr.onAfterRender(Ur, Vr), rW.onAfterRender(Ur, Zr), Qr.onPlayerY(Zr[1]), mW.onAfterRender(Ur), xW.onAfterRender(Ur, Vr, Zr);
          const Rr = Ur.getTargetedBlock();
          RW.onAfterRender(Ur, Vr, null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.eT) && void 0 !== or ? or : 0, null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.position) && void 0 !== mr ? mr : null), UW.onAfterRender(Ur, Wr), wr.onMining(function(rr, Wr) {
            var or, mr;
            const xr = rr.getMiningBlock();
            if (!xr) return null;
            const Vr = (0, Ar.e)(rr.getBlockId(xr[0], xr[1], xr[2])),
              Zr = null !== (or = null === (mr = rr.iH(Wr)) || void 0 === mr ? void 0 : mr.name) && void 0 !== or ? or : null,
              dr = rr.getItemStat(Wr, Vr.split("|")[0], "harvestLevel");
            return {
              block: Vr,
              x: xr[0],
              y: xr[1],
              z: xr[2],
              held: Zr,
              level: dr
            }
          }(Ur, Vr), Ur.isMining(), performance.now()), "dropMap" === (null === (xr = dr.get()) || void 0 === xr ? void 0 : xr.kind) && Cm(Zr[1]) && AW()
        },
        onPlayerChangeBlock: (rr, Wr, or, mr, xr, Zr) => {
          rr === Vr && function(rr, Wr, or, mr, xr, Vr, Zr) {
            const dr = nz(Vr, Zr, rr.isPlayerCrouching(Wr));
            if (null === dr) return;
            if (rr.LS(or, mr, xr, dr), !rr.getClientOption(Wr, "canPickUpItems")) return;
            const Rr = yW[dr.split("|")[0]];
            var gr, Xr, nr;
            void 0 !== Rr && (gr = rr.getInventoryItems(), Xr = Rr, nr = uE.c.maxItemStackSize, rr.getInventoryFreeSlotCount(Wr) > 0 || gr.some((rr => null !== rr && rr.name === Xr && null !== rr.amount && rr.amount < nr))) && rr.playSound(Wr, (0, cz.f)("pickUp"), .5, 1)
          }(Ur, rr, Wr, or, mr, xr, Zr)
        },
        onPlayerAltAction: (rr, Wr, or, mr, xr) => {
          var Zr, dr;
          if (!Ur.getClientOption(Vr, "canPickUpItems")) return;
          const Rr = null !== (Zr = null === (dr = Ur.iH(Vr)) || void 0 === dr ? void 0 : dr.name) && void 0 !== Zr ? Zr : null,
            gr = function(rr, Wr) {
              const or = rr.split("|")[0];
              return lr(or) && Wr !== sm && "Sky Pack" !== Wr ? or : null
            }(xr, Rr);
          if (null !== gr) return void(DW.tap(gr, performance.now()) && Az(Ur, Vr, gr, Qr));
          if (!Om(Rr)) return;
          const Xr = pW.isNewPress(performance.now()),
            nr = function(rr, Wr, or) {
              return !Om(Wr) || or ? null : Mm(rr)
            }(xr, Rr, Ur.isPlayerCrouching(Vr));
          null !== nr && Xr && Ur.LS(Wr, or, mr, nr)
        },
        onPlayerAttemptAltAction: (rr, Wr, or, mr, xr) => {
          if (function(rr, Wr, or, mr, xr) {
              "Workbench" === mr.split("|")[0] && rr.getClientOption(or, "canCraft") && (az.open("Workbench", xr.get(), Cz(rr)), Wr.send("baf2WorkbenchOpened", null))
            }(Ur, zr, Vr, xr, Qr), hz(Ur, Vr, xr)) return "preventAction";
          fr.onAltAction(Ur, Vr, xr)
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          if ("baf2MachineStatus" === rr) {
            var or, mr, xr, gr, Xr, nr, Sr, Br, Dr, pr, Kr, lr, ar, Ar, fr, wr;
            const rr = Wr,
              Vr = rr.baf2MachineTaught;
            Zr.set(rr.baf2MachinePos, {
              status: rr.baf2MachineStatus,
              power: null !== (or = rr.baf2MachinePower) && void 0 !== or ? or : null,
              opLeftMs: null !== (mr = rr.baf2MachineOpLeftMs) && void 0 !== mr ? mr : null,
              dug: rr.baf2MachineYield ? {
                item: rr.baf2MachineYield,
                name: Lr([rr.baf2MachineYield])[rr.baf2MachineYield]
              } : null,
              powerCap: null !== (xr = rr.baf2MachinePowerCap) && void 0 !== xr ? xr : null,
              powerRates: null !== (gr = rr.baf2MachinePowerRates) && void 0 !== gr ? gr : null,
              coupled: !0 === rr.baf2MachineCoupled,
              couplerLevel: null !== (Xr = rr.baf2MachineCoupler) && void 0 !== Xr ? Xr : 1,
              taught: Vr,
              taughtName: Vr ? Lr([Vr])[Vr] : null,
              tier: null !== (nr = rr.baf2MachineTier) && void 0 !== nr ? nr : null,
              input: null !== (Sr = rr.baf2MachineInput) && void 0 !== Sr ? Sr : null,
              inertCoupler: null !== (Br = rr.baf2MachineInertCoupler) && void 0 !== Br ? Br : null,
              inputShort: null !== (Dr = rr.baf2MachineInputShort) && void 0 !== Dr ? Dr : null,
              field: null !== (pr = rr.baf2MachineField) && void 0 !== pr ? pr : null,
              noSeeds: !0 === rr.baf2MachineNoSeeds,
              fuelFed: !0 === rr.baf2MachineFuelFed,
              fuelFeeds: !0 === rr.baf2MachineFuelFeeds,
              coreFull: !0 === rr.baf2MachineCoreFull,
              waterUnpowered: !0 === rr.baf2MachineWaterUnpowered,
              powerShort: !0 === rr.baf2MachinePowerShort,
              powerWait: !0 === rr.baf2MachinePowerWait,
              reactorPowered: !0 === rr.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Kr = rr.baf2MachineFuelLeftMs) && void 0 !== Kr ? Kr : null,
              burning: null !== (lr = rr.baf2MachineBurning) && void 0 !== lr ? lr : null,
              fuelKeep: null !== (ar = rr.baf2MachineFuelKeep) && void 0 !== ar ? ar : null,
              water: null !== (Ar = rr.baf2MachineWater) && void 0 !== Ar ? Ar : null,
              farm: null !== (fr = rr.baf2MachineFarm) && void 0 !== fr ? fr : null,
              cryo: null !== (wr = rr.baf2MachineCryo) && void 0 !== wr ? wr : null
            })
          } else if ("baf2StationOpen" === rr) {
            const rr = Wr.baf2Station;
            DW.consumeServerOpen(rr, performance.now()) || Az(Ur, Vr, rr, Qr)
          } else if ("baf2Power" === rr) {
            const rr = Wr;
            br.set(rr), rr.baf2PowerOpen && (CW({
              kind: "power"
            }), (0, Zx.C)())
          } else if (rr === VW.u) {
            const rr = Wr;
            tr.set(rr), rr.baf2WaterOpen && (CW({
              kind: "water"
            }), (0, Zx.C)())
          } else if ("baf2RxPlans" === rr) {
            var Or, kr, cr;
            const rr = Wr;
            er.NS(rr);
            const or = new Set(rr.baf2RxPlanList.map((rr => {
              let [Wr, or, mr] = rr;
              return `${Wr},${or},${mr}`
            })));
            Yr.retain(or);
            const mr = null === (Or = dr.get()) || void 0 === Or ? void 0 : Or.kind,
              xr = "reactor" === mr ? null === (kr = Mr.get()) || void 0 === kr ? void 0 : kr.status.baf2RxAt : "battery" === mr ? null === (cr = Hr.get()) || void 0 === cr ? void 0 : cr.status.baf2BatAt : void 0;
            xr && fW.has(xr.join(",")) && !or.has(xr.join(",")) && AW(), fW = or
          } else if ("baf2RxStatus" === rr) {
            const rr = Wr;
            Mr.set(rr), rr.baf2RxOpen && (CW({
              kind: "reactor"
            }), (0, Zx.C)())
          } else if ("baf2BatStatus" === rr) {
            const rr = Wr;
            Hr.set(rr), rr.baf2BatOpen && (CW({
              kind: "battery"
            }), (0, Zx.C)())
          } else if ("baf2RxAlarm" === rr) Yr.NS(Wr);
          else if ("baf2Bomb" === rr) Pr.NS(Wr, Ur.getPositionView(Vr));
          else if ("baf2Fallout" === rr) rW.NS(Wr);
          else if ("baf2ColBeams" === rr) oW.onBeams(Wr);
          else if ("baf2ColStatus" === rr) {
            const rr = Wr;
            var Ir, vr;
            if (oW.onStatus(rr), rr.baf2ColOpen) oW.onOpen(null !== (Ir = null === (vr = Ur.iH(Vr)) || void 0 === vr ? void 0 : vr.name) && void 0 !== Ir ? Ir : null), CW({
              kind: "collider"
            }), (0, Zx.C)()
          } else if ("baf2Terminal" === rr) {
            const rr = Wr;
            var Jr;
            if (Gr.apply(rr)) rr.baf2TermReset && (CW({
              kind: "terminal"
            }), (0, Zx.C)());
            else "terminal" === (null === (Jr = dr.get()) || void 0 === Jr ? void 0 : Jr.kind) && (dr.set(null), (0, Zx.l)())
          } else if ("baf2Core" === rr) {
            var qr;
            const rr = Wr;
            if (Rr(!0 === rr.baf2CoreNuclear), function(rr, Wr) {
                return "core" === (null === rr || void 0 === rr ? void 0 : rr.kind) && Wr.baf2CoreTier > rr.core.message.baf2CoreTier
              }(dr.get(), rr)) return void(0, Zx.l)();
            if (rr.baf2CoreRefresh && "core" !== (null === (qr = dr.get()) || void 0 === qr ? void 0 : qr.kind)) return;
            CW({
              kind: "core",
              core: Iz(rr, Lr)
            }), rr.baf2CoreRefresh || (0, Zx.C)()
          } else if ("baf2WrenchUndo" === rr) {
            const {
              baf2WrenchPos: rr,
              baf2WrenchBlock: or
            } = Wr;
            Ur.LS(rr[0], rr[1], rr[2], or)
          } else if ("baf2Toast" === rr) {
            const rr = Wr;
            ur.heard(performance.now(), rr.baf2ToastMs), Fr.show(rr)
          } else if ("baf2Area" === rr) Cr.arrive(Wr, null !== dr.get());
          else if ("baf2Quest" === rr) {
            const rr = Wr;
            Rr(!0 === rr.baf2QuestNuclear), Qr.set(rr, function(rr, Wr) {
              var or, mr, xr, Vr, Zr;
              const dr = [];
              for (const [, , Xr, , , , , , nr, Sr] of rr.baf2QuestSteps) null !== Xr && dr.push(Xr), dr.push(...null !== nr && void 0 !== nr ? nr : [], ...null !== Sr && void 0 !== Sr ? Sr : []);
              rr.baf2QuestReward && dr.push(rr.baf2QuestReward);
              const Rr = null === (or = rr.baf2QuestSide) || void 0 === or ? void 0 : or[2][2];
              Rr && dr.push(Rr), dr.push(...null !== (mr = null === (xr = rr.baf2QuestSide) || void 0 === xr ? void 0 : xr[2][8]) && void 0 !== mr ? mr : [], ...null !== (Vr = null === (Zr = rr.baf2QuestSide) || void 0 === Zr ? void 0 : Zr[2][9]) && void 0 !== Vr ? Vr : []);
              for (const [Xr] of null !== (gr = rr.baf2QuestAlso) && void 0 !== gr ? gr : []) {
                var gr;
                dr.push(Xr)
              }
              return Wr(dr)
            }(rr, Lr)), Oz(rr.baf2QuestTier)
          } else if ("baf2Route" === rr) ! function(rr, Wr) {
            let {
              baf2RouteCells: or,
              baf2RouteInto: mr
            } = Wr;
            0 !== or.length && mr ? rr.setRouteChevrons({
              cells: or.map(((rr, Wr) => {
                const [xr, , Vr] = function(rr, Wr, or) {
                  const mr = or + 1 < rr.length ? rr[or + 1] : Wr;
                  return [mr[0] - rr[or][0], 0, mr[2] - rr[or][2]]
                }(or, mr, Wr);
                return {
                  pos: rr,
                  way: [xr, Vr]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : rr.setRouteChevrons(null)
          }(Ur, Wr);
          else if ("baf2QuestBook" === rr) Qr.setBook(Wr);
          else if ("baf2Stalls" === rr) Er.set(Wr.baf2StallCells);
          else if (rr === Vo.s) Nr.onMoves(Wr);
          else if (rr === Vo.k) Nr.onLines(Wr);
          else if ("baf2Labels" === rr) hr.NS(Wr);
          else if ("baf2DropMap" === rr) CW({
            kind: "dropMap",
            dropMap: Wr
          }), (0, Zx.C)();
          else if ("baf2Islands" === rr) {
            var Tr, sr;
            const rr = Wr;
            if (zr.syncIslandEdits(rr.baf2IslandsAnswered), !rr.baf2IslandsOpen && "islands" !== (null === (Tr = dr.get()) || void 0 === Tr ? void 0 : Tr.kind)) return;
            if (rr.baf2IslandsOpen) {
              var yr, ir;
              const Wr = dx.d.get("openEverythingMenuName"),
                or = "other" !== (RW = {
                  askedAtMs: KW,
                  reaskedAtMs: LW,
                  nowMs: Date.now(),
                  panel: null !== (yr = null === (ir = dr.get()) || void 0 === ir ? void 0 : ir.kind) && void 0 !== yr ? yr : null,
                  inGameMenu: dx.d.get("openInGameMenuName"),
                  everythingMenu: null === Wr ? null : Wr === Wo.o.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== rr.baf2IslandsFocusInvite
                }).everythingMenu && (!!RW.focusInvite || "islands" === RW.panel && "clientGame" === RW.inGameMenu || !(RW.nowMs - RW.reaskedAtMs < lx.b) && (RW.nowMs - RW.askedAtMs < lx.b ? "core" === RW.panel && "clientGame" === RW.inGameMenu && null === RW.everythingMenu : "shop" === RW.everythingMenu || null === RW.inGameMenu));
              if (KW = -1 / 0, LW = -1 / 0, !or) return void FW()
            }
            const or = (mW = rr.baf2IslandsOpen, xW = "islands" === (null === (sr = dr.get()) || void 0 === sr ? void 0 : sr.kind), ZW = lW, dW = Date.now(), mW && !xW && dW - ZW < lx.b);
            CW({
              kind: "islands",
              islands: rr,
              arrivedAtMs: Date.now(),
              backToCore: gg(dr.get())
            }), or && (lW = -1 / 0, LW = Date.now(), zr.send(WW, {
              baf2IslandsAction: "open"
            })), rr.baf2IslandsOpen && ("clientGame" !== dx.d.get("openInGameMenuName") && (0, Rx.f)(), (0, Zx.C)())
          } else if ("baf2CoopTransfer" === rr) {
            var jr;
            const rr = Wr;
            rr.baf2TransferOn ? (CW({
              kind: "transfer",
              transfer: rr,
              arrivedAtMs: Date.now()
            }), (0, Zx.C)()) : "transfer" === (null === (jr = dr.get()) || void 0 === jr ? void 0 : jr.kind) && (0, Zx.l)()
          } else "baf2IslandLeft" === rr ? (Cr.dropHeld(), null !== dr.get() && AW(), "inventory" === dx.d.get("openInGameMenuName") && (0, Rx.f)()) : "baf2Arc" === rr ? SW.NS(Ur, Wr) : "baf2Blade" === rr ? EW.onBlade(Ur, Wr) : "baf2JetFlame" === rr ? BW.NS(Ur, Wr) : "baf2GearPower" === rr && NW.NS(Wr);
          var mW, xW, ZW, dW, RW
        }
      };
      return OW
    }
  },
  64058: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr,
      f: () => dr
    });
    var mr = or(423),
      xr = or(37416),
      Vr = or(5636);

    function Zr(rr) {
      const Wr = (0, Vr.e)(rr);
      return (0, mr.$b)(rr, void 0 === Wr ? void 0 : (0, xr.displayNameOf)(Wr))
    }

    function dr(rr, Wr) {
      return rr(Zr(Wr))
    }
  },
  64077: (rr, Wr, or) => {
    function mr(rr, Wr, or) {
      const mr = new Set,
        xr = new ResizeObserver(or),
        Vr = () => {
          const Wr = new Set(document.querySelectorAll(rr));
          let Vr = !1;
          for (const rr of mr) Wr.has(rr) || (xr.unobserve(rr), mr.delete(rr), Vr = !0);
          for (const rr of Wr) mr.has(rr) || (xr.observe(rr), Zr.observe(rr, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), mr.add(rr));
          Vr && or()
        },
        Zr = new MutationObserver((Wr => {
          Wr.some((rr => "attributes" === rr.type)) && or(), Wr.some((Wr => function(rr, Wr, or) {
            if ("childList" !== rr.type) return !1;
            for (const mr of rr.addedNodes)
              if (mr instanceof Element && (mr.matches(Wr) || mr.querySelector(Wr))) return !0;
            for (const mr of rr.removedNodes)
              if (mr instanceof Element)
                for (const rr of or)
                  if (mr.contains(rr)) return !0;
            return !1
          }(Wr, rr, mr))) && Vr()
        }));
      Zr.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const dr of Wr) xr.observe(dr);
      return window.addEventListener("resize", or), Vr(), or(), () => {
        xr.disconnect(), Zr.disconnect(), window.removeEventListener("resize", or)
      }
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  64061: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr,
      e: () => dr,
      i: () => Zr
    });
    var mr = or(1099);
    const xr = "(max-height: 420px), (max-width: 650px)";

    function Vr() {
      return (0, mr.d)(xr)
    }

    function Zr(rr) {
      return (0, mr.j)(xr, rr)
    }

    function dr() {
      return (0, mr.g)(xr)
    }
  },
  43342: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Br
    });
    var mr = or(860),
      xr = or(43127);
    const Vr = 1.2,
      Zr = {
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
        nn: .5,
        Exr: !1
      },
      dr = {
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
        nn: .5,
        Exr: !1
      },
      Rr = {
        physicsBodyDimensions: {
          width: mr.c.lE,
          height: mr.c.QE
        },
        hitBoxDimensions: {
          width: mr.c.lE + .4,
          height: mr.c.QE + .6
        },
        eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
        rideHeight: mr.c.QE - .3,
        nn: .5,
        Exr: !1
      },
      gr = {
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
        nn: .5,
        Exr: !1
      },
      Xr = {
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
        nn: .5,
        Exr: !1
      },
      nr = {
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
        nn: .5,
        Exr: !1
      },
      Sr = {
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
        nn: .5,
        Exr: !1
      },
      Er = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: xr.e.nn,
          Exr: !0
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        Camel: {
          modelScale: Vr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Cave Golem": Zr,
        "Draugr Zombie": {
          ...Rr,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Rr,
        "Frost Golem": Zr,
        "Frost Zombie": {
          ...Rr,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Rr,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          nn: .5,
          Exr: !1
        },
        Wolf: gr,
        Bear: Xr,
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
          nn: .5,
          Exr: !1
        },
        Stag: nr,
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
          nn: .5,
          Exr: !1
        },
        Gorilla: Sr,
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
          nn: .5,
          Exr: !1
        },
        "Draugr Huntress": Rr,
        "Magma Golem": Zr,
        "Spirit Golem": Zr,
        "Spirit Wolf": gr,
        "Spirit Bear": Xr,
        "Spirit Stag": nr,
        "Spirit Gorilla": Sr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: mr.c.lE,
            height: mr.c.QE
          },
          hitBoxDimensions: {
            width: mr.c.lE + .4,
            height: mr.c.QE + .6
          },
          eyeHeight: mr.c.QE * mr.c.playerEyeToHeightRatio,
          rideHeight: mr.c.QE - .1,
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        Zombie: {
          ...Rr,
          defaultPose: "zombie"
        },
        Skeleton: Rr,
        Mummy: {
          ...Rr,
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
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
          nn: .5,
          Exr: !1
        },
        "Iron Guardian": dr,
        "Gold Guardian": dr,
        "Diamond Guardian": dr,
        "Moonstone Guardian": dr,
        "Iron Goofy Golem": dr,
        "Gold Goofy Golem": dr,
        "Diamond Goofy Golem": dr,
        "Moonstone Goofy Golem": dr,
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
          nn: .5,
          Exr: !1
        }
      };

    function Br(rr) {
      return Er[rr]
    }
  },
  43308: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Sr,
      C: () => Nr,
      D: () => zr,
      E: () => xr,
      b: () => Xr,
      d: () => Rr,
      g: () => pr,
      h: () => gr,
      i: () => dr,
      l: () => Zr,
      o: () => Vr,
      r: () => Er,
      u: () => lr,
      v: () => Qr,
      w: () => Lr,
      x: () => Kr
    });
    var mr = or(11934);

    function xr(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    const Vr = 2e3,
      Zr = .005,
      dr = .001,
      Rr = 2,
      gr = "Fluid Tank",
      Xr = "Coolant Mixer",
      nr = 144;

    function Sr(rr) {
      const Wr = rr.split("|")[0];
      return (0, mr.h)(Wr) ? Wr === mr.b ? "cryo" : "water" : null
    }
    const Er = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Br = 63;

    function Nr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const or = Wr ? function(rr, Wr, or) {
        const mr = Er.findIndex((mr => {
          let [xr, Vr, Zr] = mr;
          return xr === rr && Vr === Wr && Zr === or
        }));
        return mr < 0 ? 0 : 1 << mr
      }(Wr[0], Wr[1], Wr[2]) : 0;
      return "maker" === rr ? {
        kind: rr,
        faces: or
      } : "user" === rr ? {
        kind: rr,
        faces: Br & ~or
      } : {
        kind: rr,
        faces: Br
      }
    }

    function Ur(rr) {
      return "pipe" === rr || "tank" === rr || "maker" === rr
    }

    function zr(rr, Wr, or) {
      return 0 !== (rr.faces & 1 << or) && 0 !== (Wr.faces & 1 << (1 ^ or)) && (Ur(rr.kind) || Ur(Wr.kind))
    }
    const Dr = (rr, Wr, or, mr) => ({
        input: rr,
        inputAmount: mr,
        output: Wr,
        outputAmount: or
      }),
      pr = {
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
          recipes: [Dr("Uranium Grit", "Uranium Pellet", 1, 12), Dr("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Dr("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: nr,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Kr(rr, Wr) {
      return 1e3 * (null !== Wr && void 0 !== Wr ? Wr : 0) / rr.opMs
    }

    function Lr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const or = Kr(pr["Coolant Mixer"], nr) * Wr;
      return rr <= 0 ? 0 : Math.ceil(rr / or - 1e-9)
    }
    const lr = "baf2Water",
      Qr = "baf2WaterRequest"
  },
  41124: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => mr
    });
    const mr = {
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
  43300: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => ar,
      f: () => Kr,
      h: () => pr
    });
    var mr = or(11845),
      xr = or(11863),
      Vr = or(11934),
      Zr = or(43308),
      dr = or(11927);
    const Rr = (0, Zr.C)("pipe"),
      gr = (0, Zr.C)("tank"),
      Xr = (0, Zr.C)("port"),
      nr = "Reactor Port";

    function Sr(rr, Wr, or) {
      const mr = new Set([Vr.f, Vr.b, nr, ...Wr, ...or, ...rr ? [Zr.h] : []]);
      return {
        makers: new Set(Wr),
        roots: mr
      }
    }
    const Er = {
        water: Sr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Zr.b]),
        cryo: Sr(!1, [Zr.b], [])
      },
      Br = new Set([...Er.water.roots, ...Er.cryo.roots]),
      Nr = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ur = xr.h.map((rr => Nr[rr])),
      zr = Ur.map((rr => {
        let [Wr, or, mr] = rr;
        return Zr.r.findIndex((rr => {
          let [xr, Vr, Zr] = rr;
          return xr === Wr && Vr === or && Zr === mr
        }))
      }));

    function Dr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const or = mr.g[rr],
        xr = null === or || void 0 === or ? void 0 : or.meta.rootName,
        Sr = Er[Wr];
      if (!xr || !Sr.roots.has(xr)) return null;
      if ((0, Vr.h)(xr)) return (0, Zr.B)(or.name) === Wr ? Rr : null;
      if (xr === Zr.h) return gr;
      if (xr === nr) return or.name.endsWith("|Water") ? Xr : null;
      const [Br, Nr] = dr.e[(or.meta.rot || 1) - 1];
      return (0, Zr.C)(Sr.makers.has(xr) ? "maker" : "user", [-Br, 0, -Nr])
    }

    function pr(rr, Wr, or, xr) {
      let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dr
      } = Er[Vr];
      return Ur.some(((gr, Xr) => {
        var nr, Sr;
        let [Er, Br, Nr] = gr;
        const Ur = rr(Wr + Er, or + Br, xr + Nr),
          pr = Dr(Ur, Vr);
        return null !== pr && dr.has(null !== (nr = null === (Sr = mr.g[Ur]) || void 0 === Sr ? void 0 : Sr.meta.rootName) && void 0 !== nr ? nr : "") && !(0, Zr.D)(Rr, pr, zr[Xr])
      }))
    }

    function Kr(rr) {
      const Wr = mr.g[rr];
      return Wr ? (0, Zr.B)(Wr.name) : null
    }
    let Lr = null;

    function lr(rr) {
      if (!Lr) {
        Lr = new Map;
        for (const rr of ["water", "cryo"])
          for (let Wr = 0; Wr < 64; Wr++)
            for (const or of [!1, !0]) Lr.set((0, Vr.k)(rr, Wr, or), {
              ES: rr,
              mask: Wr,
              full: or
            })
      }
      return Lr.get(rr)
    }
    const Qr = new Map(Array.from({
      length: Vr.g + 1
    }, ((rr, Wr) => [(0, Vr.m)(Wr), Wr])));

    function Fr(rr, Wr, or, xr, Vr, Zr) {
      return Ur.some(((dr, Rr) => {
        var gr, Xr, nr;
        let [Sr, Er, Br] = dr;
        if (0 === (Zr >> Rr & 1)) return !1;
        const Nr = null !== (gr = null === (Xr = mr.g[rr(Wr + Sr, or + Er, xr + Br)]) || void 0 === Xr ? void 0 : Xr.name) && void 0 !== gr ? gr : "",
          Ur = lr(Nr);
        return Ur ? Ur.ES === Vr && Ur.full : (null !== (nr = function(rr) {
          var Wr;
          return null !== (Wr = Qr.get(rr)) && void 0 !== Wr ? Wr : null
        }(Nr)) && void 0 !== nr ? nr : 0) > 0
      }))
    }
    class ar {
      constructor() {
        this.reshapeOffsets = Ur
      }
      handles(rr) {
        return null !== Kr(rr)
      }
      affects(rr) {
        var Wr, or;
        return Br.has(null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : "")
      }
      placedBy(rr) {
        var Wr;
        return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootName) === Vr.b ? Vr.f : null
      }
      shape(rr, Wr, or, xr, dr, gr) {
        var Xr, nr, Sr;
        const Er = null !== (Xr = null === (nr = mr.g[dr]) || void 0 === nr ? void 0 : nr.name) && void 0 !== Xr ? Xr : "",
          Br = gr || Er !== Vr.f ? null !== (Sr = (0, Zr.B)(Er)) && void 0 !== Sr ? Sr : "water" : function(rr, Wr, or, mr) {
            return Ur.some(((xr, Vr) => {
              let [dr, gr, Xr] = xr;
              const nr = Dr(rr(Wr + dr, or + gr, mr + Xr), "cryo");
              return null !== nr && "port" !== nr.kind && (0, Zr.D)(Rr, nr, zr[Vr])
            })) ? "cryo" : "water"
          }(rr, Wr, or, xr),
          Nr = function(rr, Wr, or, mr) {
            let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Vr = 0;
            return Ur.forEach(((dr, gr) => {
              let [Xr, nr, Sr] = dr;
              const Er = Dr(rr(Wr + Xr, or + nr, mr + Sr), xr);
              Er && (0, Zr.D)(Rr, Er, zr[gr]) && (Vr |= 1 << gr)
            })), Vr
          }(rr, Wr, or, xr, Br),
          pr = gr ? function(rr) {
            var Wr;
            return !0 === (null === (Wr = lr(rr)) || void 0 === Wr ? void 0 : Wr.full)
          }(Er) : Fr(rr, Wr, or, xr, Br, Nr);
        return (0, mr.i)((0, Vr.k)(Br, Nr, pr))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);