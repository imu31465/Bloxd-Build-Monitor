export const id = 13;
export const ids = [13];
export const modules = {
  38907: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      e: () => ye
    });
    const Me = new Map;

    function qe(ee) {
      var Pe;
      return null === ee ? null : null !== (Pe = Me.get(ee)) && void 0 !== Pe ? Pe : null
    }

    function ye(ee, Pe) {
      return Me.set(ee, Pe), () => {
        Me.get(ee) === Pe && Me.delete(ee)
      }
    }
  },
  66043: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye
    });
    var Me = Ne(46234);
    const qe = [0, 0, 0];
    class ye {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qe;
        this.pool = ee, this.origin = Pe, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Pe = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Pe >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, Pe + 1)), this.hide(Pe), Pe
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Pe, Ne, qe) {
        const {
          records: ye
        } = this.pool, {
          origin: Ye
        } = this, te = ee * Me.c;
        ye[te] = Pe - Ye[0], ye[te + 1] = Ne - Ye[1], ye[te + 2] = qe - Ye[2], ye[te + Me.g] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * Me.c + Me.g] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ye {
      constructor(ee, Pe, Ne) {
        this.api = ee, this.model = Pe, this.initialCapacity = Ne, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Pe = this.kinds.get(ee);
        if (void 0 === Pe) {
          const Ne = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === Ne || void 0 === Ne || Ne.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Pe = Ne && new ye(Ne, this.origin), this.kinds.set(ee, Pe)
        }
        return Pe
      }
      follow(ee) {
        const {
          origin: Pe
        } = this;
        if (Math.abs(ee[0] - Pe[0]) <= 512 && Math.abs(ee[1] - Pe[1]) <= 512 && Math.abs(ee[2] - Pe[2]) <= 512) return !1;
        Pe[0] = Math.floor(ee[0]), Pe[1] = Math.floor(ee[1]), Pe[2] = Math.floor(ee[2]);
        for (const Ne of this.kinds.values()) null === Ne || void 0 === Ne || Ne.pool.setOrigin(Pe[0], Pe[1], Pe[2]);
        return !0
      }
      commit() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.commit()
      }
      dispose() {
        for (const ee of this.kinds.values()) null === ee || void 0 === ee || ee.dispose();
        this.kinds.clear()
      }
    }
  },
  66007: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => CH
    });
    var Me = Ne(64);
    const qe = [{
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
      ye = 10;
    let Ye = !0;

    function te() {
      return Ye
    }

    function le(ee) {
      Ye = ee
    }
    const se = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Qe() {
      return Ye ? qe.length : ye
    }

    function xe(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = qe[ee - 1]) || void 0 === Ne ? void 0 : Ne.reactorTier) && void 0 !== Pe ? Pe : 0
    }

    function Re(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xe(ee) > 0;
      return Ne && !Ye ? "hidden" : ee <= Pe ? "open" : Ne ? Pe < 5 ? "hidden" : Pe < ye ? "teaser" : "locked" : "locked"
    }

    function Le(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Me,
        n: qe
      } = ue(ee);
      return {
        key: Pe[Me],
        params: {
          [Me]: Ne ? String(qe) : qe
        }
      }
    }
    const me = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function he(ee, Pe) {
      return xe(ee) > 0 && Pe < ye
    }

    function ue(ee) {
      const Pe = xe(ee);
      if (Pe > 0) return {
        kind: "atomic",
        n: Pe,
        short: `A${Pe}`
      };
      const Ne = function(ee) {
        return ee >= 6 && ee <= 10 ? ee - 6 + 1 : 0
      }(ee);
      return Ne > 0 ? {
        kind: "stage",
        n: Ne,
        short: `S${Ne}`
      } : {
        kind: "tier",
        n: ee,
        short: String(ee)
      }
    }

    function He(ee) {
      return qe[Math.max(1, Math.min(ee, qe.length)) - 1]
    }

    function Xe(ee, Pe) {
      return ee < Pe ? function(ee) {
        var Pe;
        return null !== (Pe = qe[ee]) && void 0 !== Pe ? Pe : null
      }(ee) : null
    }
    const de = "baf2CoreRequest";

    function Ve(ee) {
      var Pe;
      return null !== (Pe = ee.baf2CoreOpen) && void 0 !== Pe ? Pe : ye
    }
    const Fe = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Se(ee) {
      return Fe.includes(ee)
    }
    const Ze = (ee, Pe) => Pe.map((Pe => [Pe, [ee]])),
      je = Object.fromEntries([...Ze("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ze("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ze("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Ze("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Ze("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Ze("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Ze("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Ze("Parts Bench", ["Focus Lens"]), ...Ze("Machine Bench", ["Laser", "Collider"]), ...Ze("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Ze("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Ze("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Ze("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Ze("Tool Bench", ["Mob Cage"]), ...Ze("Tool Bench", ["Pocket Terminal"]), ...Ze("Tool Bench", ["Comet Beacon"]), ...Ze("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Ke(ee) {
      var Pe;
      return null !== (Pe = je[ee]) && void 0 !== Pe ? Pe : ["Workbench"]
    }

    function ze(ee) {
      return Ke(ee)[0]
    }
    qe.slice(1).map(((ee, Pe) => `Core Tier ${Pe+2}`));
    var We = Ne(9736);
    const ke = ["on", "hud", "off"];

    function De(ee) {
      return "on" === ee
    }
    const Je = "baf2RxRequest";

    function ve(ee, Pe) {
      for (var Ne = arguments.length, Me = new Array(Ne > 2 ? Ne - 2 : 0), qe = 2; qe < Ne; qe++) Me[qe - 2] = arguments[qe];
      return {
        baf2RxAt: [ee[0], ee[1], ee[2]],
        baf2RxVerb: Pe,
        baf2RxArgs: Me
      }
    }
    const pe = 2,
      Ae = 4,
      ne = 8,
      Ue = 16,
      we = 32,
      Ee = 64,
      Te = 128,
      oe = 256,
      ge = 512;
    var Ge = Ne(459);
    const re = "Mob Farm",
      Be = {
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
      Ce = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      fe = {
        1: 20,
        2: 60,
        3: 120
      },
      Ie = "Caged ",
      ie = " Spawner Block";

    function Oe(ee) {
      return `lifeform:${(0,Ge.td)(ee)}`
    }

    function ce(ee) {
      if (!ee) return null;
      if (ee.startsWith(Ie)) {
        const Pe = ee.slice(6);
        return Ce.includes(Pe) ? Pe : null
      }
      if (ee.endsWith(ie)) {
        const Pe = ee.slice(0, -14);
        return void 0 !== Be[Pe] ? Pe : null
      }
      return null
    }

    function ae(ee) {
      return !0 === ee.mobFarm
    }

    function be(ee, Pe) {
      return fe[Be[Pe]] * ee.opMs / 1e3
    }
    const eP = new Map;
    const PP = "baf2IslandsRequest",
      NP = "baf2CoopRequest";

    function MP(ee) {
      const Pe = qe.findIndex((Pe => Pe.unlocks.includes(ee)));
      return Pe < 0 ? 1 : Pe + 1
    }

    function qP(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    var yP = Ne(45392);
    const YP = "baf2TerminalRequest";

    function tP(ee, Pe) {
      const Ne = "number" === typeof ee ? ee : "one" === ee ? 1 : "stack" === ee ? 99 : Pe;
      return Math.min(Pe, Ne)
    }
    const lP = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function sP(ee) {
      return [0, 1, 2, 3].map((Pe => 0 !== (ee & 1 << Pe)))
    }

    function QP(ee) {
      const Pe = [];
      for (let Ne = 8; Ne + 2 < ee.length; Ne += 3) Pe.push([ee[Ne], ee[Ne + 1], ee[Ne + 2]]);
      return {
        focus: [ee[0], ee[1], ee[2]],
        lasers: sP(ee[3]),
        open: sP(ee[4]),
        live: sP(ee[5]),
        on: 1 === ee[6],
        state: lP[ee[7]],
        blockers: Pe
      }
    }
    const xP = "baf2ColRequest",
      RP = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      LP = [{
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
    const mP = "Biomass",
      hP = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function uP(ee) {
      return {
        input: mP,
        inputAmount: 1,
        output: ee,
        outputAmount: 1
      }
    }
    const HP = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      XP = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      dP = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      VP = function(ee, Pe) {
        return {
          input: ee,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Pe,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      FP = function(ee, Pe) {
        return {
          ...VP(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      SP = XP.map((ee => FP(ee, "Biomass", 2))),
      ZP = {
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
          recipes: [VP("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), VP("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), VP("Raw Gold", "Gold Grit", 2), VP("Messy Stone", "Sand"), VP("Gravel", "Sand"), VP("Raw Voltite", "Voltite Dust", 2), VP("Moonstone", "Moonstone Dust", 4), VP("Wheat Seeds", "Fertiliser"), VP("Raw Uranium", "Uranium Grit", 2), FP("Mossy Messy Stone", "Sand"), ...SP],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [VP("Iron Grit", "Iron Bar"), VP("Copper Grit", "Copper Bar"), VP("Gold Grit", "Gold Bar"), VP("Raw Iron", "Iron Bar"), VP("Raw Copper", "Copper Bar"), VP("Raw Gold", "Gold Bar"), VP("Sand", "Glass"), VP("Messy Stone", "Stone"), ...Ge.Dc.map((ee => VP(ee, "Charcoal", 1, 4))), VP("Wheat", "Bread", 1, 2), ...XP.map(((ee, Pe) => FP(ee, dP[Pe])))],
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
          recipes: [VP("Iron Bar", "Iron Plate"), VP("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [VP("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [VP("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [VP("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), VP("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), VP("Raw Gold", "Gold Grit", 3), VP("Raw Voltite", "Voltite Dust", 3), VP("Messy Stone", "Sand", 2), VP("Gravel", "Sand", 2), VP("Moonstone", "Moonstone Dust", 6), VP("Raw Uranium", "Uranium Grit", 3), FP("Mossy Messy Stone", "Sand", 2), ...SP],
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
          table: RP
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [VP("Coal", "Diamond", 1, 24), VP("Voltite Dust", "Moonstone", 1, 12)],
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
        ...yP.h
      },
      jP = {
        Crusher: [VP("Spent Pellet", "Glow Dust"), VP("Wheat Seeds", "Biomass"), VP("Wheat", "Biomass"), VP("Dead Bush", "Biomass"), VP("Dusk Moss", "Biomass"), VP("Rotten Flesh", "Biomass"), VP("Bone", "Biomass", 2)],
        "Shatter Mill": [VP("Spent Pellet", "Glow Dust"), VP("Wheat Seeds", "Biomass"), VP("Wheat", "Biomass"), VP("Dead Bush", "Biomass"), VP("Dusk Moss", "Biomass"), VP("Rotten Flesh", "Biomass"), VP("Bone", "Biomass", 2), ...Ge.Dc.map((ee => VP(ee, "Biomass")))],
        Smelter: [VP("Biomass", "Fertiliser", 2)],
        Press: [VP("Coal", "Graphite", 1, 4)]
      },
      KP = "Power Coupler",
      zP = "Advanced Coupler",
      WP = "Nova Coupler",
      kP = [{
        item: KP,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: zP,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: WP,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const DP = new Map;

    function JP(ee) {
      var Pe, Ne;
      return null !== (Pe = null !== (Ne = ee.fuelSlot) && void 0 !== Ne ? Ne : ee.couplerSlot) && void 0 !== Pe ? Pe : null
    }

    function vP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ee.couplable) throw new Error(`${ee.kind} takes no Power Coupler`);
      let Ne = DP.get(ee);
      Ne || (Ne = [], DP.set(ee, Ne));
      let Me = Ne[Pe];
      if (!Me) {
        var qe;
        const {
          divisor: ye,
          powerPerS: Ye
        } = kP[Pe - 1], te = ee.opMs / ye, le = void 0 !== ee.fluidMade || void 0 !== ee.cryoMade ? ee.powerPerOp : Ye * te / 1e3;
        Me = {
          ...ee,
          fuelSlot: null,
          couplerSlot: null !== (qe = JP(ee)) && void 0 !== qe ? qe : void 0,
          opMs: te,
          powerPerOp: le,
          coupled: !0
        }, Pe > 1 && (Me = {
          ...Me,
          couplerLevel: Pe
        }), Ne[Pe] = Me
      }
      return Me
    }
    const pP = new Map;
    const AP = new Map;

    function nP(ee, Pe) {
      if (null === Pe || (Ne = Pe, !hP.includes(Ne))) return ee;
      var Ne;
      let Me = AP.get(Pe);
      return Me || (Me = {
        ...ee,
        recipes: [uP(Pe)]
      }, AP.set(Pe, Me)), Me
    }

    function UP(ee) {
      return !0 === ee.synth
    }
    const wP = (ee, Pe, Ne, Me) => ({
        output: ee,
        outputAmount: Pe,
        tier: Ne,
        inputs: Me.map((ee => {
          let [Pe, Ne] = ee;
          return {
            item: Pe,
            amount: Ne
          }
        }))
      }),
      EP = Object.fromEntries([wP("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), wP("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), wP("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), wP("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), wP("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), wP("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), wP("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), wP("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), wP("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), wP("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), wP("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), wP("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), wP("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), wP("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), wP("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), wP("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), wP("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), wP("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), wP("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), wP("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), wP("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), wP("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), wP("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), wP("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), wP("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), wP("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), wP("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), wP("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), wP("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), wP("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ee => [ee.output, ee]))),
      TP = new Map;

    function oP(ee, Pe) {
      let Ne = ZP[ee];
      if (Pe.atomic && (Ne = function(ee) {
          const Pe = jP[ee.kind];
          if (!Pe) return ee;
          let Ne = pP.get(ee.kind);
          if (!Ne) {
            const Me = new Set(Pe.map((ee => ee.input))),
              qe = ee.recipes.filter((ee => !Me.has(ee.input)));
            Ne = {
              ...ee,
              recipes: [...qe, ...Pe]
            }, pP.set(ee.kind, Ne)
          }
          return Ne
        }(Ne)), Ne.synth) return nP(Ne, Pe.taught);
      if (Pe.coupled && Ne.couplable) return vP(Ne, Pe.level);
      const Me = Ne.inputSlots && null !== Pe.taught ? EP[Pe.taught] : void 0;
      if (!Me) return Ne;
      const qe = `${ee}|${Me.output}`;
      let ye = TP.get(qe);
      return ye || (ye = {
        ...Ne,
        bench: Me
      }, TP.set(qe, ye)), ye
    }
    const gP = ["Diamond", "Moonstone"];

    function GP(ee) {
      return new Set(ee.flatMap((ee => ee.bonus ? [ee.output, ee.bonus.item] : [ee.output])).filter((ee => !gP.includes(ee))))
    }
    const rP = Object.values(ZP).flatMap((ee => ee.recipes));
    GP(rP.filter((ee => !0 !== ee.nuclear))), GP([...rP.filter((ee => !0 === ee.nuclear)), ...Object.values(jP).flat()]);

    function BP(ee) {
      return null === ee.inputSlot && void 0 === ee.inputSlots && void 0 === ee.powerMade && void 0 === ee.fluidMade && !ee.treeCutter && void 0 === ee.table
    }

    function CP(ee) {
      return !0 === ee.treeCutter
    }
    const fP = ["Voltite Cell"];

    function IP(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = ee.fuels) || void 0 === Ne ? void 0 : Ne.some((ee => fP.includes(ee)))) && void 0 !== Pe && Pe
    }
    const iP = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Ge.Dc.map((ee => [ee, 8e3]))),
        ...Object.fromEntries(Ge.Sc.map((ee => [ee, 2e3]))),
        "Voltite Cell": 12e4
      },
      OP = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      cP = {
        "Uranium Deposit": 4e3
      };

    function aP(ee) {
      var Pe;
      return null !== (Pe = Object.keys(OP).find((Pe => OP[Pe] === ee))) && void 0 !== Pe ? Pe : null
    }

    function bP(ee) {
      return HP.includes(ee)
    }

    function eN(ee) {
      return !0 !== ee.nuclear || te()
    }
    var PN = Ne(449);
    var NN = Ne(9812),
      MN = Ne(9749),
      qN = Ne(9827),
      yN = Ne(9809);
    const YN = "Reactor Controller",
      tN = "Reactor Port",
      lN = "Battery Cell",
      sN = ["fuel", "water", "waste"],
      QN = {
        fuel: tN,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      xN = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      RN = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      LN = "Reactor Frame",
      mN = "Reactor Glass",
      hN = {
        edge: [LN],
        cap: [mN, tN],
        wall: [mN, tN],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [YN]
      },
      uN = {
        edge: [lN],
        cap: [lN],
        wall: [lN],
        inside: [lN],
        ctrl: [lN]
      },
      HN = ["edge", "cap", "wall", "inside"],
      XN = ["Reactor Slag"];

    function dN(ee) {
      return XN.includes(VN(ee))
    }

    function VN(ee) {
      const Pe = ee.indexOf("|");
      return Pe < 0 ? ee : ee.slice(0, Pe)
    }

    function FN(ee) {
      return VN(ee) === YN ? "reactor" : null
    }

    function SN(ee) {
      return VN(ee) !== tN ? null : ee.endsWith("|Water") ? "water" : ee.endsWith("|Waste") ? "waste" : "fuel"
    }

    function ZN(ee) {
      const Pe = SN(ee);
      return null === Pe ? null : zN(QN[sN[(sN.indexOf(Pe) + 1) % sN.length]], function(ee) {
        return ee.includes(jN)
      }(ee))
    }
    const jN = "|meta|rot1|Formed",
      KN = new Set([LN, mN, tN]);

    function zN(ee, Pe) {
      var Ne;
      const Me = VN(ee);
      if (!KN.has(Me)) return ee;
      if (Me !== tN) return Pe ? Me + jN : Me;
      const qe = null !== (Ne = SN(ee)) && void 0 !== Ne ? Ne : "fuel";
      return Pe ? "fuel" === qe ? Me + jN : `${Me}${jN}|${"water"===qe?"Water":"Waste"}` : QN[qe]
    }

    function WN(ee, Pe) {
      const Ne = fN(ee, Pe);
      if ("Air" === Ne) return !1;
      const Me = "reactor" === ee ? hN : uN;
      return HN.some((ee => Me[ee].includes(Ne))) || "reactor" === ee && XN.includes(Ne)
    }

    function kN(ee) {
      return RN[ee]
    }

    function DN(ee) {
      var Pe;
      return null !== (Pe = xN[ee]) && void 0 !== Pe ? Pe : xN[1]
    }

    function JN(ee) {
      const [Pe, , Ne] = DN(ee);
      return [Ne, 0, -Pe]
    }

    function vN(ee, Pe, Ne, Me, qe, ye) {
      return {
        ctrl: [ee[0], ee[1], ee[2]],
        rot: xN[Pe] ? Pe : 1,
        w: Ne,
        h: Me,
        d: qe,
        cu: ye[0],
        cv: ye[1]
      }
    }

    function pN(ee, Pe) {
      return "reactor" === ee ? [Math.floor((Pe - 1) / 2), 0] : [0, 0]
    }

    function AN(ee, Pe, Ne, Me, qe) {
      let ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.rot;
      if (Ne === ee.w && Me === ee.h && qe === ee.d && ye === ee.rot) return ee;
      const [Ye] = pN(Pe, ee.w);
      if (ee.cu === Ye && ee.cv <= 1) return vN(ee.ctrl, ye, Ne, Me, qe, pN(Pe, Ne));
      const te = (ee, Pe) => Math.max(1, Math.min(Pe, ee));
      return vN(ee.ctrl, ye, Ne, Me, qe, [te(ee.cu, Ne - 2), 0 === ee.cv ? 0 : te(ee.cv, Me - 2)])
    }
    const nN = 11,
      UN = 2 * nN + 1;
    new Uint8Array(UN * UN * UN);

    function wN(ee) {
      return ee.w * ee.h * ee.d
    }

    function EN(ee) {
      const Pe = JN(ee.rot);
      return [ee.ctrl[0] - Pe[0] * ee.cu, ee.ctrl[1] - ee.cv, ee.ctrl[2] - Pe[2] * ee.cu]
    }

    function TN(ee) {
      return ee.cv * ee.d * ee.w + ee.cu
    }

    function oN(ee, Pe) {
      const Ne = Pe % ee.w,
        Me = Math.floor(Pe / ee.w) % ee.d;
      return [Ne, Math.floor(Pe / (ee.w * ee.d)), Me]
    }

    function gN(ee, Pe) {
      const [Ne, Me, qe] = oN(ee, Pe), ye = EN(ee), Ye = DN(ee.rot), te = JN(ee.rot);
      return [ye[0] + te[0] * Ne - Ye[0] * qe, ye[1] + Me, ye[2] + te[2] * Ne - Ye[2] * qe]
    }

    function GN(ee, Pe) {
      const Ne = EN(ee),
        Me = DN(ee.rot),
        qe = JN(ee.rot),
        ye = Pe[0] - Ne[0],
        Ye = Pe[2] - Ne[2],
        te = ye * qe[0] + Ye * qe[2],
        le = -(ye * Me[0] + Ye * Me[2]),
        se = Pe[1] - Ne[1];
      return te < 0 || te >= ee.w || se < 0 || se >= ee.h || le < 0 || le >= ee.d ? -1 : (se * ee.d + le) * ee.w + te
    }

    function rN(ee, Pe) {
      if (Pe === TN(ee)) return "ctrl";
      const [Ne, Me, qe] = oN(ee, Pe), ye = 0 === Me || Me === ee.h - 1, Ye = Number(0 === Ne || Ne === ee.w - 1) + Number(ye) + Number(0 === qe || qe === ee.d - 1);
      return Ye >= 2 ? "edge" : 1 === Ye ? ye ? "cap" : "wall" : "inside"
    }

    function BN(ee, Pe) {
      const [Ne, Me, qe] = oN(ee, Pe);
      return 0 === Ne || Ne === ee.w - 1 || 0 === Me || Me === ee.h - 1 || 0 === qe || qe === ee.d - 1 ? -1 : ((Me - 1) * (ee.d - 2) + (qe - 1)) * (ee.w - 2) + (Ne - 1)
    }

    function CN(ee, Pe) {
      const Ne = ee.w - 2,
        Me = ee.d - 2,
        qe = Pe % Ne + 1,
        ye = Math.floor(Pe / Ne) % Me + 1;
      return ((Math.floor(Pe / (Ne * Me)) + 1) * ee.d + ye) * ee.w + qe
    }

    function fN(ee, Pe) {
      const Ne = VN(Pe);
      return "reactor" === ee && Ne === YN ? LN : Ne
    }

    function IN(ee, Pe, Ne) {
      const Me = "ctrl" === Pe ? VN(Ne) : fN(ee, Ne);
      return ("reactor" === ee ? hN : uN)[Pe].includes(Me) ? "ok" : "Air" === Me ? "missing" : WN(ee, Ne) ? "wrong" : "blocked"
    }

    function iN(ee, Pe) {
      return "battery" === ee ? lN : "inside" === Pe ? null : function(ee, Pe) {
        if ("inside" === Pe || "ctrl" === Pe || "battery" === ee) return null;
        return "edge" === Pe ? LN : mN
      }(ee, Pe)
    }
    const ON = {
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
      cN = "Collider",
      aN = "Laser",
      bN = "Star Alloy",
      eM = "Glow Dust",
      PM = [cN, "_Collider Focus"];

    function NM(ee) {
      return PM.indexOf(VN(ee))
    }

    function MM(ee) {
      return VN(ee) === aN
    }

    function qM(ee) {
      return [
        [ee[0], ee[1], ee[2]],
        [ee[0], ee[1] + 1, ee[2]]
      ]
    }
    const yM = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function YM(ee, Pe, Ne) {
      const Me = yM[Pe];
      return [ee[0] + Me[0] * Ne, ee[1], ee[2] + Me[2] * Ne]
    }

    function tM(ee, Pe) {
      if (Pe[1] !== ee[1]) return null;
      const Ne = Pe[0] - ee[0],
        Me = Pe[2] - ee[2];
      if (0 !== Ne === (0 !== Me)) return null;
      const qe = Math.abs(Ne + Me);
      if (qe > ON.LASER_D) return null;
      return {
        dir: Me < 0 ? 0 : Ne > 0 ? 1 : Me > 0 ? 2 : 3,
        sl: qe
      }
    }

    function lM(ee, Pe, Ne) {
      const Me = Pe => Math.abs(ee[0] - Pe[0]) <= 1 && Math.abs(ee[1] - Pe[1]) <= 1;
      return Me(Pe) || Me(Ne)
    }

    function sM(ee, Pe) {
      return function(ee, Pe, Ne, Me) {
        return [0, 1, 2, 3].map((qe => {
          for (let ye = 1; ye <= ON.LASER_D; ye++) {
            const Ye = YM(ee, qe, ye);
            if (lM([Ye[0], Ye[2]], Pe, Ne) || !Me(Ye)) return !1
          }
          return !0
        }))
      }(qM(ee)[1], Pe.spawnXZ, Pe.coreXZ, (ee => ee[1] >= NN.o && ee[1] < NN.o + NN.q && ee[0] >= Pe.minXZ[0] && ee[0] <= Pe.maxXZ[0] && ee[2] >= Pe.minXZ[1] && ee[2] <= Pe.maxXZ[1]))
    }
    const QM = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function xM(ee) {
      return Math.max(48 + 16 * ee, He(ee).machineAllowance)
    }
    const RM = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function LM(ee) {
      const Pe = ee.split("|")[0];
      return RM.includes(Pe) ? "Solar Panel" : Pe === qN.e ? "Fluid Pipe" : NM(Pe) >= 0 ? "Collider" : (Ne = Pe, QM.includes(Ne) ? Pe : null);
      var Ne
    }
    const mM = "buildAFactory2Game:solarPanelDescription";
    const hM = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function uM(ee, Pe) {
      var Ne;
      return null !== (Ne = hM.find((Ne => {
        var Me;
        return (null !== (Me = ee.level(Ne)) && void 0 !== Me ? Me : 0) >= Pe
      }))) && void 0 !== Ne ? Ne : null
    }
    const HM = "buildAFactory2Game:";
    let XM = null;
    const dM = {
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
      VM = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      FM = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      SM = {
        "Loot Chest": `${HM}lookRuinChestName`
      };

    function ZM(ee, Pe) {
      var Ne, Me, qe;
      let ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe;
      if ("Solar Panel" === LM(Pe)) return {
        name: (0, Ge.zd)(ee.displayName("Solar Panel")),
        detail: mM,
        detailItem: null
      };
      const Ye = Pe.endsWith(" Ore"),
        le = (XM ??= new Set([...Object.keys((0, MN.f)()), ...Object.keys((0, qN.t)())].map((ee => ee.split("|")[0]))), XM).has(Pe),
        se = Ye || le ? null : function(ee) {
          var Pe;
          return ee.endsWith(" Log") && !ee.startsWith("Barkless ") ? "lookLog" : ee.endsWith(" Sapling") ? "lookSapling" : ee.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Pe = dM[ee]) && void 0 !== Pe ? Pe : null
        }(Pe);
      if (!ee.isBlock(Pe) || !Ye && !le && null === se) return null;
      const Qe = null !== (Ne = SM[Pe]) && void 0 !== Ne ? Ne : (0, Ge.Ub)(Pe, null !== (Me = ee.displayName(ye)) && void 0 !== Me ? Me : ee.displayName(Pe));
      if (null !== se) return {
        name: Qe,
        detail: `${HM}${se}`,
        detailItem: null
      };
      const xe = null !== (qe = VM[Pe]) && void 0 !== qe ? qe : te() ? FM[Pe] : void 0;
      if (le && void 0 !== xe) return {
        name: Qe,
        detail: `${HM}${xe}`,
        detailItem: null
      };
      const Re = OP[Pe];
      if (void 0 !== Re) return {
        name: Qe,
        detail: `${HM}lookDeposit`,
        detailItem: (0, Ge.Ub)(Re, ee.displayName(Re))
      };
      const Le = ee.harvestLevel(Pe);
      if (Ye && "rock" === ee.harvestType(Pe) && 0 !== Le) {
        const Pe = uM(ee, null !== Le && void 0 !== Le ? Le : 0);
        if (Pe === hM[0]) return {
          name: Qe,
          detail: `${HM}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Pe) return {
          name: Qe,
          detail: `${HM}lookPickaxe`,
          detailItem: (0, Ge.Ub)(Pe, ee.displayName(Pe))
        }
      }
      return {
        name: Qe,
        detail: (0, Ge.zd)(ee.description(Pe)),
        detailItem: null
      }
    }

    function jM(ee) {
      return ee < NN.o - 24
    }
    const KM = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const zM = "Wrench",
      WM = "Nova Wrench";

    function kM(ee) {
      return ee === zM || ee === WM
    }
    const DM = [...NN.K, "Belt Lift", "Belt Drop"];
    const JM = ["Belt Lift", "Belt Drop"],
      vM = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function pM(ee) {
      return ee.split("|")[0]
    }

    function AM(ee) {
      const Pe = /\|rot(\d)/.exec(ee);
      return Pe ? Number(Pe[1]) : 1
    }

    function nM(ee) {
      return ee % 4 + 1
    }

    function UM(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Pe && "" === Ne ? ee : `${ee}|meta|rot${Pe}${Ne}`
    }

    function wM(ee) {
      return pM(ee) === NN.z ? (0, NN.R)(ee) ? "gateRight" : "gateLeft" : (0, NN.X)(ee)
    }

    function EM(ee) {
      const Pe = pM(ee),
        Ne = AM(ee);
      if (NN.K.includes(Pe)) return (0, NN.O)(Pe, nM(Ne), null);
      if (Pe === NN.i) return (0, NN.ab)(nM(Ne), (0, NN.T)(ee));
      if (Pe === NN.D) {
        const Me = vM[(0, NN.X)(ee)];
        return null === Me ? UM(Pe, nM(Ne)) : UM(Pe, Ne, NN.G[Me])
      }
      return Pe === NN.z ? (0, NN.R)(ee) ? UM(Pe, nM(Ne)) : UM(Pe, Ne, NN.m) : yN.c.includes(Pe) && !JM.includes(Pe) || bP(Pe) ? UM(Pe, nM(Ne)) : null
    }

    function TM(ee) {
      return yN.c.includes(ee) || bP(ee) || null !== LM(ee)
    }

    function oM(ee) {
      return "Solar Panel" === LM(ee)
    }
    const gM = "buildAFactory2Game:",
      GM = {
        leftFront: `${gM}lookSplitDetail_leftFront`,
        frontRight: `${gM}lookSplitDetail_frontRight`,
        gateRight: `${gM}lookGateDetail_gateRight`
      };

    function rM(ee, Pe) {
      var Ne;
      let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const qe = wM(ee),
        ye = null === qe ? null : `${gM}${qe.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${qe}`,
        Ye = null === qe ? null : null !== (Ne = GM[qe]) && void 0 !== Ne ? Ne : null;
      if (kM(Pe) && Me) {
        const Ne = pM(ee);
        return Pe === WM && te() && function(ee) {
          return DM.includes(pM(ee))
        }(ee) ? {
          mode: ye,
          detail: Ye,
          next: `${gM}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: ye,
          detail: Ye,
          next: TM(Ne) && !oM(Ne) ? `${gM}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const le = kM(Pe) ? EM(ee) : null;
      if (null === le) return {
        mode: ye,
        detail: Ye,
        next: null,
        nextState: null
      };
      const se = wM(le);
      return null === se || AM(le) !== AM(ee) ? {
        mode: ye,
        detail: Ye,
        next: `${gM}lookWrenchTurn`,
        nextState: null
      } : {
        mode: ye,
        detail: Ye,
        next: `${gM}lookWrenchNext`,
        nextState: `${gM}lookWrenchState_${se}`
      }
    }
    const BM = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const CM = "Arc Caster",
      fM = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      IM = (Object.values(fM), "Jet Chestplate"),
      iM = "Nova Jet Chestplate",
      OM = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      cM = Object.values(OM);

    function aM(ee, Pe, Ne) {
      return Math.min(function(ee) {
        return te() && xe(ee) >= 5 ? 20 : 10
      }(Ne), Math.floor(function(ee, Pe) {
        return Math.max(0, ee) + (te() ? Math.max(0, Pe) : 0)
      }(ee, Pe) / 5))
    }

    function bM(ee, Pe, Ne) {
      const Me = aM(Pe, Ne, ee),
        qe = xe(ee),
        ye = (qe >= 3 ? 55 : qe >= 1 ? 50 : ee >= 8 ? 45 : 30) + Me,
        Ye = Math.max(100 + Me, 2 * ye);
      return {
        arcDamage: ye,
        arcPierce: ee >= 7 ? 2 : 1,
        arcChain: ee >= 10,
        barrierMax: (qe >= 4 ? 100 : qe >= 2 ? 90 : ee >= 9 ? 80 : ee >= 6 ? 60 : 40) + 5 * Me,
        barrierRegenPerS: qe >= 5 ? 20 : ee >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Me,
        novaShieldRegenPerS: 32,
        bladeDamage: Ye,
        bladePunch: Math.round(.5 * Ye),
        forgeRank: Me
      }
    }
    const eq = {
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
    var Pq = Ne(38907),
      Nq = Ne(4295),
      Mq = Ne(4286),
      qq = Ne(23),
      yq = Ne(2197),
      Yq = Ne(1381),
      tq = Ne(1389),
      lq = Ne(1373),
      sq = Ne.n(lq);

    function Qq(ee) {
      return !0 === ee.field
    }
    const xq = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Rq(ee) {
      return xq.has(ee) ? `buildAFactory2Game:itemPlural_${(0,Ge.td)(ee)}` : null
    }
    var Lq = Ne(1535),
      mq = Ne(1874),
      hq = Ne(2814),
      uq = Ne(2610),
      Hq = Ne(1895),
      Xq = Ne(42133),
      dq = Ne(29),
      Vq = Ne(42124),
      Fq = Ne(46244);
    const Sq = "baf2QuestView",
      Zq = "baf2PlayerY",
      jq = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Kq {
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
      set(ee, Pe) {
        var Ne, Me, qe, ye, Ye, te, le, se;
        const Qe = JSON.stringify(ee.baf2QuestName) === JSON.stringify(this.view.name),
          xe = new Set(this.view.rows.filter((ee => ee.done)).map((ee => ee.id))),
          Re = new Set(this.view.rows.filter((ee => ee.justFinished)).map((ee => ee.id))),
          Le = ee.baf2QuestSide,
          me = null !== Le && !0 === ee.baf2QuestSideFocus;
        let he = !1,
          ue = 0;
        const He = ee.baf2QuestSteps.map((ee => {
            const Pe = Aq(ee, jq.has(ee[0]) ? ee[0] : "" + ue++),
              Ne = Qe && Pe.done && !xe.has(Pe.id);
            return Pe.justFinished = Ne || Qe && Pe.done && Re.has(Pe.id), he ||= Ne, Pe
          })),
          Xe = pq(He);
        Xe >= 0 && !me && (He[Xe].current = !0);
        const de = !Qe && null !== ee.baf2QuestName,
          Ve = JSON.stringify(Le && [Le[0], Le[1]]),
          Fe = Ve === JSON.stringify(null !== (Ne = null === (Me = this.view.side) || void 0 === Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null),
          Se = null !== Le && !this.sidesSeen.has(Ve);
        Se && this.sidesSeen.add(Ve), this.serverTutorial = null !== (qe = ee.baf2QuestTutorial) && void 0 !== qe ? qe : "on", (null !== (ye = ee.baf2QuestTutorialSeq) && void 0 !== ye ? ye : 0) >= this.pickSeq && this.endPick();
        const Ze = !Qe || !Fe || ee.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ee.baf2QuestName,
          rows: He,
          reward: ee.baf2QuestReward,
          goal: ee.baf2QuestGoal,
          pulse: this.view.pulse + (he || de ? 1 : 0),
          itemNames: Pe,
          side: Le && {
            name: [Le[0], Le[1]],
            row: {
              ...Aq(Le[2], "side"),
              current: me
            },
            goal: null !== (Ye = Le[3]) && void 0 !== Ye ? Ye : null
          },
          sideCameUpAt: Se ? Date.now() : this.view.sideCameUpAt,
          tier: ee.baf2QuestTier,
          core: ee.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (te = ee.baf2QuestAlso) && void 0 !== te ? te : [],
          depth: null !== (le = ee.baf2QuestDepth) && void 0 !== le ? le : null,
          tutorial: null !== (se = this.pickedTutorial) && void 0 !== se ? se : this.serverTutorial,
          tutorialKnown: !0
        }, this.Dx(), he && this.scheduleClear(), Ze && this.requestBook()
      }
      setTutorial(ee) {
        return this.endPick(), this.pickedTutorial = ee, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Dx()
        }), Fq.e), this.view = {
          ...this.view,
          tutorial: ee
        }, this.Dx(), this.pickSeq
      }
      onPlayerY(ee) {
        const Pe = Math.floor(ee);
        Pe !== this.playerY && (this.playerY = Pe, this.view.depth && dq.l.Dx(Zq, Pe))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ee) {
        this.view = {
          ...this.view,
          chapters: ee.baf2BookChapters
        }, this.Dx()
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
          }, this.Dx()
        }), 2400)
      }
      Dx() {
        dq.l.Dx(Sq, this.view, !0)
      }
    }

    function zq(ee, Pe) {
      return ee.sideCameUpAt > 0 && Pe - ee.sideCameUpAt < 2400
    }

    function Wq(ee) {
      return (null === ee.name || kq(ee)) && null === ee.side && null !== ee.chapters
    }

    function kq(ee) {
      var Pe;
      return "quest_forgeOngoing" === (null === (Pe = ee.name) || void 0 === Pe ? void 0 : Pe[0])
    }

    function Dq(ee) {
      return ee.filter((ee => !jq.has(ee.key)))
    }

    function Jq(ee) {
      return ee.key.startsWith("stepCraft")
    }

    function vq(ee, Pe) {
      const Ne = new Set,
        Me = ee.side ? [...ee.rows, ee.side.row] : ee.rows;
      for (const ye of Me)
        if (!ye.done) {
          !ye.item || Pe && !Jq(ye) || Ne.add(ye.item);
          for (const [ee, Pe, Me] of null !== (qe = ye.chips) && void 0 !== qe ? qe : []) {
            var qe;
            Pe < Me && Ne.add(ee)
          }
        } return Ne
    }

    function pq(ee) {
      const Pe = ee.findIndex((ee => !ee.done && !ee.away));
      return Pe >= 0 ? Pe : ee.findIndex((ee => !ee.done))
    }

    function Aq(ee, Pe) {
      let [Ne, Me, qe, ye, Ye, te, le, se, Qe, xe] = ee;
      return {
        id: Pe,
        key: Ne,
        params: Me,
        item: qe,
        amount: ye,
        total: Ye,
        done: te,
        chips: null !== le && void 0 !== le ? le : null,
        current: !1,
        away: !0 === se,
        madeFor: null !== Qe && void 0 !== Qe ? Qe : [],
        also: null !== xe && void 0 !== xe ? xe : [],
        justFinished: !1
      }
    }
    const nq = "baf2QuestItems",
      Uq = new Set;
    let wq = new Set,
      Eq = null;

    function Tq(ee) {
      var Pe;
      const Ne = De(ee.tutorial),
        Me = Ne ? vq(ee, !0) : Uq;
      "inventory" === (null === (Pe = Yq.h.topDialog()) || void 0 === Pe ? void 0 : Pe.menu) ? (Eq = null, (0, Vq.v)(Me)) : Eq = Me;
      const qe = Ne ? vq(ee, !1) : Uq;
      (0, Xq.b)(qe, wq) || (wq = qe, dq.l.Dx(nq, wq))
    }

    function oq() {
      const ee = dq.l.subscribe(Sq, Tq),
        Pe = dq.l.subscribe("appManagerUpdated|menuStack", (ee => {
          "inventory" === (0, tq.w)(ee) && (() => {
            if (Eq) {
              const ee = Eq;
              Eq = null, (0, Vq.v)(ee)
            }
          })()
        }));
      return () => {
        dq.l.unsubscribe(ee), dq.l.unsubscribe(Pe)
      }
    }

    function gq() {
      return (0, Hq.c)(nq, (() => wq))
    }
    var Gq = Ne(66014);
    const rq = [{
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

    function Bq(ee, Pe) {
      return [`Deposit Seed (${ee})`, {
        item: OP[`${ee} Deposit`],
        amount: Pe
      }]
    }
    const Cq = Object.fromEntries([Bq("Coal", 8), Bq("Iron", 8), Bq("Copper", 8), Bq("Gold", 6), Bq("Voltite", 4), Bq("Uranium", 4)]),
      fq = "Relay Coil",
      Iq = new Map;

    function iq(ee) {
      let Pe = Iq.get(ee);
      if (!Pe) {
        const Ne = Math.max(1, ee);
        Pe = rq.filter((ee => {
          var Pe;
          return Ne >= ee.fromTier && Ne <= (null !== (Pe = ee.untilTier) && void 0 !== Pe ? Pe : 1 / 0)
        })).map((ee => ee.later && Ne >= ee.later.tier ? {
          ...ee,
          weight: ee.later.weight
        } : ee)), Iq.set(ee, Pe)
      }
      return Pe
    }

    function Oq(ee) {
      return iq(ee).some((ee => {
        let {
          item: Pe
        } = ee;
        return Pe === fq
      }))
    }

    function cq(ee, Pe) {
      var Ne, Me;
      const qe = null !== (Ne = null === (Me = rq.find((Pe => Pe.item === ee))) || void 0 === Me ? void 0 : Me.amount) && void 0 !== Ne ? Ne : 1;
      return Pe && ee === fq ? 2 * qe : qe
    }

    function aq(ee) {
      return ee.startsWith("Deposit Seed (")
    }

    function bq(ee, Pe) {
      const Ne = iq(ee);
      return Pe ? Ne.filter((ee => Pe(ee.item))) : Ne
    }

    function ey(ee) {
      return ee.reduce(((ee, Pe) => ee + Pe.weight), 0)
    }

    function Py(ee, Pe) {
      const Ne = bq(ee, Pe),
        Me = ey(Ne);
      return Ne.map((ee => ({
        find: ee,
        chance: ee.weight / Me
      })))
    }
    const Ny = 6e4,
      My = new Intl.NumberFormat("en-US");

    function qy(ee, Pe) {
      const Ne = ee >= 10 ? Math.round(ee) : Math.round(10 * ee) / 10;
      return 0 === Ne ? "0" : `${Pe}${My.format(Ne)}`
    }

    function yy(ee) {
      return ee < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? My.format(ee) : ee < 1e6 ? `${ee<1e5?Math.floor(ee/100)/10:Math.floor(ee/1e3)}k` : Math.floor(ee / 1e5) / 10 + "M"
    }

    function Yy(ee) {
      return ee < 0 ? "\u2212" + -ee : String(ee)
    }

    function ty(ee, Pe) {
      const Ne = Math.max(1, Math.round(Pe));
      if (Ne < 60) return ee("buildAFactory2Game:durationSeconds", {
        seconds: String(Ne)
      });
      const Me = Math.round(Ne / 60);
      if (Me < 60) return ee("buildAFactory2Game:durationMinutes", {
        minutes: String(Me)
      });
      const qe = String(Math.floor(Me / 60));
      return Me % 60 === 0 ? ee("buildAFactory2Game:durationWholeHours", {
        hours: qe
      }) : ee("buildAFactory2Game:durationHours", {
        hours: qe,
        minutes: String(Me % 60)
      })
    }
    var ly = Ne(66023),
      sy = Ne(1411);

    function Qy(ee, Pe) {
      return null !== ee && ee > Pe + 1
    }

    function xy(ee) {
      const Pe = 100 * ee;
      return String(Pe <= 0 || Pe >= 1 ? Math.round(Pe) : Math.max(.1, Math.round(10 * Pe) / 10))
    }

    function Ry(ee) {
      let {
        item: Pe,
        amount: Ne
      } = ee;
      return (0, sy.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, sy.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), Ne > 1 && (0, sy.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Ne]
        })]
      })
    }

    function Ly(ee) {
      let {
        label: Pe,
        names: Ne
      } = ee;
      const [qe, ye] = (0, Me.useState)(!1), Ye = Ne.join(" / ");
      return (0, sy.jsxs)(sy.Fragment, {
        children: [(0, sy.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Ye,
          "aria-expanded": qe,
          onClick: () => {
            ye(!qe)
          },
          children: Pe
        }), qe && (0, sy.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Ye
        })]
      })
    }

    function my(ee) {
      let {
        tier: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), {
        key: Me,
        params: qe
      } = Le(Pe, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), ye = Ne(`buildAFactory2Game:${Me}`, qe);
      return (0, sy.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, sy.jsx)(mq.b, {
          name: "lock"
        }), ye]
      })
    }
    const hy = (0, Me.createContext)(null);

    function uy() {
      const {
        t: ee
      } = (0, Lq.D)(), Pe = (0, Me.useContext)(hy);
      return (0, Me.useEffect)((() => null === Pe || void 0 === Pe ? void 0 : Pe()), [Pe]), (0, sy.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ee("buildAFactory2Game:recipeForQuest"),
        "aria-label": ee("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Hy(ee) {
      let {
        title: Pe,
        count: Ne,
        children: qe,
        startOpen: ye = !0
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), [te, le] = (0, Me.useState)((() => ye && !(0, ly.d)())), [se, Qe] = (0, Me.useState)(0), xe = (0, Me.useCallback)((() => (Qe((ee => ee + 1)), () => {
        Qe((ee => ee - 1))
      })), []);
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2Recipes", {
          Open: te
        }),
        children: [(0, sy.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            le(!te)
          },
          "aria-expanded": te,
          children: [Ye("buildAFactory2Game:recipesToggle", {
            title: Pe,
            count: String(Ne)
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: te ? "\u25be" : "\u25b8"
          })]
        }), te && (0, sy.jsxs)(hy.Provider, {
          value: xe,
          children: [(0, sy.jsx)("ul", {
            className: "Baf2RecipeList",
            children: qe
          }), se > 0 && (0, sy.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, sy.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Ye("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Xy = "buildAFactory2Game:",
      dy = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const Vy = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Fy = {
        "Uranium Grit": ye,
        "Raw Uranium": ye
      };

    function Sy(ee) {
      var Pe;
      return null !== (Pe = Fy[ee]) && void 0 !== Pe ? Pe : Math.max(MP(ee), Vy[ee] ? MP(Vy[ee]) : 1, function(ee) {
        const Pe = qe.findIndex((Pe => Pe.cost.some((Pe => Pe.item === ee))));
        return Pe > ye ? Pe : 1
      }(ee))
    }

    function Zy(ee, Pe) {
      return jy(Pe) ? Sy(Pe) : function(ee) {
        if (dy.has(ee)) return 1;
        const Pe = qe.findIndex((Pe => Pe.newDeposits.some((Pe => {
          let {
            block: Ne
          } = Pe;
          return Ne === ee
        }))));
        return Pe < 0 ? 1 : Pe + 1
      }(ee)
    }

    function jy(ee) {
      return ee in Fy || xe(Sy(ee)) > 0
    }

    function Ky(ee, Pe) {
      return oP(ee, {
        coupled: !1,
        taught: null,
        atomic: te() && Pe >= 11
      }).recipes
    }

    function zy(ee, Pe) {
      const Ne = Re(ee, Pe, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xe(ee) > 0);
      return "open" === Ne || "locked" === Ne
    }

    function Wy(ee, Pe) {
      return ee.map(((ee, Ne) => ({
        value: ee,
        idx: Ne,
        tier: Pe(ee)
      }))).sort(((ee, Pe) => ee.tier - Pe.tier || ee.idx - Pe.idx)).map((ee => {
        let {
          value: Pe
        } = ee;
        return Pe
      }))
    }

    function ky(ee, Pe, Ne) {
      const Me = Re(ee, Pe);
      if ("hidden" === Me || "open" === Me) return null;
      if ("teaser" === Me) return {
        tag: {
          translationKey: `${Xy}${Ne?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Xy}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const qe = Le(ee, {
          tier: Ne ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        ye = Le(ee, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Xy}${qe.key}`,
          params: qe.params
        },
        reason: {
          translationKey: `${Xy}${ye.key}`,
          params: ye.params
        }
      }
    }

    function Dy(ee) {
      return !aq(ee)
    }

    function Jy(ee) {
      let {
        seconds: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)();
      return (0, sy.jsx)(Hy, {
        title: Ne("buildAFactory2Game:recipesCuts", {
          seconds: Pe
        }),
        count: 1,
        children: (0, sy.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, sy.jsx)(Ry, {
            item: "Maple Sapling",
            amount: 1
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sy.jsx)(Ry, {
            item: "Maple Log",
            amount: 1
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ne("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function vy(ee) {
      let {
        fertilised: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)();
      return (0, sy.jsxs)(Hy, {
        title: Ne("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, sy.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, sy.jsx)(Ry, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sy.jsx)(Ry, {
            item: "Wheat",
            amount: 1
          }), (0, sy.jsx)(Ry, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ne("buildAFactory2Game:recipeField")
          })]
        }), (0, sy.jsxs)("li", {
          className: sq()("Baf2Recipe", {
            InUse: Pe
          }),
          children: [(0, sy.jsx)(Ry, {
            item: "Fertiliser",
            amount: 1
          }), (0, sy.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ne("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function py(ee) {
      let {
        tier: Pe,
        seconds: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = function(ee) {
        return ee >= 5 ? LP : RP
      }(Pe);
      return (0, sy.jsx)(Hy, {
        title: Me("buildAFactory2Game:recipesBringsUp", {
          seconds: Ne
        }),
        count: qe.length,
        children: qe.map((ee => {
          let {
            item: Pe,
            chance: Ne
          } = ee;
          return (0, sy.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, sy.jsx)(Ry, {
              item: Pe,
              amount: 1
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(Me, Pe)
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Me("buildAFactory2Game:recipeChance", {
                percent: xy(Ne)
              })
            })]
          }, Pe)
        }))
      })
    }

    function Ay(ee) {
      let {
        tier: Pe,
        seconds: Ne,
        noSeeds: Me,
        doubleRelay: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), Ye = gq(), te = Py(Pe, Me ? Dy : void 0), le = Me && Py(Pe).length > te.length, se = Oq(Pe);
      return (0, sy.jsxs)(Hy, {
        title: ye("buildAFactory2Game:recipesRecycles", {
          seconds: Ne
        }),
        count: te.length,
        children: [te.map((ee => {
          let {
            find: Pe,
            chance: Ne
          } = ee;
          return (0, sy.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Ye.has(Pe.item) && (0, sy.jsx)(uy, {}), (0, sy.jsx)(Ry, {
              item: Pe.item,
              amount: cq(Pe.item, qe)
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(ye, Pe.item)
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ye("buildAFactory2Game:recipeChance", {
                percent: xy(Ne)
              })
            })]
          }, Pe.item)
        })), le && (0, sy.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sy.jsx)("span", {
            className: "Baf2RecipeName",
            children: ye("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), se && (0, sy.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sy.jsx)("span", {
            className: "Baf2RecipeName",
            children: ye("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function ny(ee) {
      let {
        tier: Pe,
        seconds: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = Object.entries(Cq).filter((ee => {
        let [, {
          item: Ne
        }] = ee;
        return zy(Sy(Ne), Pe, jy(Ne))
      }));
      return (0, sy.jsx)(Hy, {
        title: Me("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Ne
        }),
        count: qe.length,
        children: qe.map((ee => {
          let [Pe, {
            item: Ne,
            amount: qe
          }] = ee;
          return (0, sy.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, sy.jsx)(Ry, {
              item: Pe,
              amount: 1
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sy.jsx)(Ry, {
              item: Ne,
              amount: qe
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(Me, Ne)
            })]
          }, Pe)
        }))
      })
    }

    function Uy(ee) {
      let {
        tier: Pe,
        seconds: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = gq(), ye = Wy(Object.entries(OP).filter((ee => {
        let [Ne, Me] = ee;
        return zy(Zy(Ne, Me), Pe, jy(Me))
      })), (ee => {
        let [Pe, Ne] = ee;
        return Zy(Pe, Ne)
      }));
      return (0, sy.jsx)(Hy, {
        title: Me("buildAFactory2Game:recipesDigs", {
          seconds: Ne
        }),
        count: ye.length,
        children: ye.map((ee => {
          let [Ne, ye] = ee;
          const Ye = Zy(Ne, ye),
            te = Ye > Pe ? Ye : null,
            le = cP[Ne],
            se = null === te && qe.has(ye);
          return (0, sy.jsxs)("li", {
            className: sq()("Baf2Recipe", {
              Locked: null !== te,
              Far: Qy(te, Pe)
            }),
            children: [se && (0, sy.jsx)(uy, {}), (0, sy.jsx)(Ry, {
              item: Ne,
              amount: 1
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sy.jsx)(Ry, {
              item: ye,
              amount: 1
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(Me, ye)
            }), void 0 !== le && (0, sy.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Me("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / le)
              })
            }), null !== te && (0, sy.jsx)(my, {
              tier: te
            })]
          }, Ne)
        }))
      })
    }

    function wy(ee) {
      var Pe;
      let {
        def: Ne,
        seconds: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)();
      return (0, sy.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sy.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Pe = Ne.fuels) && void 0 !== Pe ? Pe : []).map((ee => (0, sy.jsx)(Ry, {
            item: ee,
            amount: 1
          }, ee))), (0, sy.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, sy.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sy.jsx)(mq.b, {
              name: "bolt"
            }), qe("buildAFactory2Game:recipePower", {
              power: qP(Ne.powerMade),
              seconds: Me
            })]
          })]
        })
      })
    }

    function Ey(ee) {
      let {
        def: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)();
      return (0, sy.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sy.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sy.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sy.jsx)(mq.b, {
              name: "bolt"
            }), Ne("buildAFactory2Game:recipeMixer", {
              cryo: qy((0, yP.F)(Pe, Pe.cryoMade), "")
            })]
          })
        })
      })
    }

    function Ty(ee) {
      let {
        def: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)();
      return (0, sy.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, sy.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, sy.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, sy.jsx)(mq.b, {
              name: "bolt"
            }), Ne("buildAFactory2Game:recipeCondenser", {
              power: qy((0, yP.F)(Pe, Pe.powerPerOp), ""),
              water: qy((0, yP.F)(Pe, Pe.fluidMade), "")
            })]
          })
        })
      })
    }

    function oy(ee) {
      let {
        kind: Pe,
        def: Ne,
        input: Me,
        tier: qe,
        noSeeds: ye = !1,
        doubleRelay: Ye = !1
      } = ee;
      const te = String(Ne.opMs / 1e3);
      return CP(Ne) ? (0, sy.jsx)(Jy, {
        seconds: te
      }) : Ne.field ? (0, sy.jsx)(vy, {
        fertilised: null !== Me
      }) : Ne.table ? (0, sy.jsx)(py, {
        tier: qe,
        seconds: te
      }) : Ne.recycles ? (0, sy.jsxs)(sy.Fragment, {
        children: [(0, sy.jsx)(Ay, {
          tier: qe,
          seconds: te,
          noSeeds: ye,
          doubleRelay: Ye
        }), (0, sy.jsx)(ny, {
          tier: qe,
          seconds: te
        })]
      }) : BP(Ne) ? (0, sy.jsx)(Uy, {
        tier: qe,
        seconds: te
      }) : void 0 !== Ne.fluidMade ? (0, sy.jsx)(Ty, {
        def: Ne
      }) : void 0 !== Ne.cryoMade ? (0, sy.jsx)(Ey, {
        def: Ne
      }) : void 0 !== Ne.powerMade ? (0, sy.jsx)(wy, {
        def: Ne,
        seconds: te
      }) : (0, sy.jsx)(gy, {
        kind: Pe,
        input: Me,
        tier: qe,
        seconds: te
      })
    }

    function gy(ee) {
      let {
        kind: Pe,
        input: Ne,
        tier: Me,
        seconds: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), Ye = gq(), te = Wy(function(ee) {
        const Pe = new Map;
        for (const qe of ee) {
          var Ne, Me;
          const ee = [qe.output, qe.outputAmount, qe.inputAmount, null === (Ne = qe.bonus) || void 0 === Ne ? void 0 : Ne.item, null === (Me = qe.bonus) || void 0 === Me ? void 0 : Me.chance].join("|"),
            ye = Pe.get(ee);
          ye ? ye.inputs.push(qe.input) : Pe.set(ee, {
            inputs: [qe.input],
            inputAmount: qe.inputAmount,
            output: qe.output,
            outputAmount: qe.outputAmount,
            bonus: qe.bonus
          })
        }
        return [...Pe.values()]
      }(Ky(Pe, Me).filter(eN)), (ee => Sy(ee.output))).filter((ee => zy(Sy(ee.output), Me, jy(ee.output))));
      return (0, sy.jsx)(Hy, {
        title: ye("buildAFactory2Game:recipesEach", {
          seconds: qe
        }),
        count: te.length,
        children: te.map((ee => {
          const Pe = null !== Ne && ee.inputs.includes(Ne),
            qe = ee.inputs.length > 3 ? [Pe ? Ne : ee.inputs[0]] : ee.inputs,
            te = Sy(ee.output) > Me ? Sy(ee.output) : null,
            le = null === te && Ye.has(ee.output);
          return (0, sy.jsxs)("li", {
            className: sq()("Baf2Recipe", {
              InUse: Pe,
              Locked: null !== te,
              Far: Qy(te, Me)
            }),
            children: [le && (0, sy.jsx)(uy, {}), qe.map(((Pe, Ne) => (0, sy.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Ne > 0 && (0, sy.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, sy.jsx)(Ry, {
                item: Pe,
                amount: ee.inputAmount
              })]
            }, Pe))), qe.length < ee.inputs.length && (0, sy.jsx)(Ly, {
              label: ye("buildAFactory2Game:recipeMore", {
                count: String(ee.inputs.length - qe.length)
              }),
              names: ee.inputs.filter((ee => !qe.includes(ee))).map((ee => (0, Gq.f)(ye, ee)))
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, sy.jsx)(Ry, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(ye, ee.output)
            }), ee.bonus && (0, sy.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [ye("buildAFactory2Game:recipeBonus", {
                percent: xy(ee.bonus.chance)
              }), (0, sy.jsx)(Ry, {
                item: ee.bonus.item,
                amount: 1
              })]
            }), null !== te && (0, sy.jsx)(my, {
              tier: te
            })]
          }, `${ee.output}|${ee.inputs[0]}`)
        }))
      })
    }

    function Gy(ee) {
      let {
        taught: Pe,
        tier: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = gq(), ye = Wy(Object.values(EP), (ee => ee.tier)).filter((ee => zy(ee.tier, Ne)));
      return (0, sy.jsx)(Hy, {
        title: Me("buildAFactory2Game:benchCanMake"),
        count: ye.length,
        startOpen: !1,
        children: ye.map((ee => {
          const ye = ee.tier > Ne,
            Ye = !ye && qe.has(ee.output);
          return (0, sy.jsxs)("li", {
            className: sq()("Baf2Recipe", {
              InUse: ee.output === Pe,
              Locked: ye,
              Far: Qy(ye ? ee.tier : null, Ne)
            }),
            children: [Ye && (0, sy.jsx)(uy, {}), (0, sy.jsx)(Ry, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(Me, ee.output)
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ee.inputs.map((ee => (0, sy.jsx)(Ry, {
              item: ee.item,
              amount: ee.amount
            }, ee.item))), ye && (0, sy.jsx)(my, {
              tier: ee.tier
            })]
          }, ee.output)
        }))
      })
    }
    var ry, By, Cy, fy, Iy;
    const iy = ZP.Generator,
      Oy = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      cy = 1e3 * (null !== (ry = iy.powerMade) && void 0 !== ry ? ry : 0) / iy.opMs,
      ay = Math.min(...(null !== (By = iy.fuels) && void 0 !== By ? By : []).map((ee => iP[ee]))) / 1e3,
      by = ZP["Volt Engine"],
      eY = 1e3 * (null !== (Cy = by.powerMade) && void 0 !== Cy ? Cy : 0) / by.opMs,
      PY = iP[null !== (fy = null === (Iy = by.fuels) || void 0 === Iy ? void 0 : Iy[0]) && void 0 !== fy ? fy : ""] / 1e3;

    function NY(ee) {
      let {
        item: Pe,
        label: Ne,
        value: Me,
        note: qe,
        dim: ye
      } = ee;
      return (0, sy.jsxs)("li", {
        className: sq()("Baf2PowerRow", {
          Dim: ye
        }),
        children: [(0, sy.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, sy.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, sy.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Ne
          }), qe && (0, sy.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: qe
          })]
        }), (0, sy.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Me
        })]
      })
    }

    function MY(ee, Pe, Ne, Me) {
      var qe;
      const ye = void 0 === Me ? ZP[ee] : function(ee, Pe) {
          if (null === Pe) return ee;
          let Ne = eP.get(Pe);
          return Ne || (Ne = {
            ...ee,
            powerPerOp: be(ee, Pe),
            farmMob: Pe
          }, eP.set(Pe, Ne)), Ne
        }(ZP[ee], Me),
        Ye = Pe && ye.couplable ? vP(ye, Ne) : ye;
      return 1e3 * (null !== (qe = Ye.powerPerOp) && void 0 !== qe ? qe : 0) / Ye.opMs
    }

    function qY(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te, le;
      let {
        message: se
      } = ee;
      const {
        t: Qe
      } = (0, Lq.D)(), xe = (ee, Pe) => Qe("buildAFactory2Game:powerPerSecond", {
        rate: qy(ee, Pe)
      }), [Re, Le] = se.baf2PowerGenerators, me = se.baf2PowerGeneratorFuel, he = se.baf2PowerSunPanels, ue = null !== (Pe = se.baf2PowerSunShare) && void 0 !== Pe ? Pe : 1, He = se.baf2PowerVaults, Xe = se.baf2PowerUsers, [de, Ve] = null !== (Ne = se.baf2PowerEngines) && void 0 !== Ne ? Ne : [0, 0], Fe = null !== (Me = se.baf2PowerEngineCells) && void 0 !== Me ? Me : 0, Se = null !== (qe = se.baf2PowerPads) && void 0 !== qe ? qe : 0, Ze = null !== (ye = se.baf2PowerCharge) && void 0 !== ye ? ye : 0, [je, Ke] = null !== (Ye = se.baf2PowerReactors) && void 0 !== Ye ? Ye : [0, 0], [ze, We] = null !== (te = se.baf2PowerBatteries) && void 0 !== te ? te : [0, 0];
      let ke = Qe("buildAFactory2Game:powerEngineCells", {
        amount: String(Fe)
      });
      Fe > 0 && Ve > 0 && (ke = Qe("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Fe),
        time: ty(Qe, Fe * PY / Ve)
      }));
      let De = Qe("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(me)
      });
      me > 0 && Le > 0 && (De = Qe("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(me),
        time: ty(Qe, me * ay / Le)
      }));
      const Je = Re + de + he + je;
      return (0, sy.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, sy.jsxs)("section", {
          children: [(0, sy.jsxs)("h3", {
            children: [Qe("buildAFactory2Game:powerMaking"), (0, sy.jsx)("span", {
              children: xe(se.baf2PowerMadePerS, "+")
            })]
          }), (0, sy.jsxs)("ul", {
            children: [0 === Je && (0, sy.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Qe("buildAFactory2Game:powerNoMakers")
            }), Re > 0 && (0, sy.jsx)(NY, {
              item: "Generator",
              label: `${(0,Gq.f)(Qe,"Generator")} \xd7${Re}`,
              note: `${Qe("buildAFactory2Game:powerRunning",{amount:String(Le)})} \xb7 ${De}`,
              value: xe(Le * cy, "+"),
              dim: 0 === Le
            }), de > 0 && (0, sy.jsx)(NY, {
              item: "Volt Engine",
              label: `${(0,Gq.f)(Qe,"Volt Engine")} \xd7${de}`,
              note: `${Qe("buildAFactory2Game:powerRunning",{amount:String(Ve)})} \xb7 ${ke}`,
              value: xe(Ve * eY, "+"),
              dim: 0 === Ve
            }), he > 0 && (0, sy.jsx)(NY, {
              item: "Solar Panel",
              label: `${(0,Gq.f)(Qe,"Solar Panel")} \xd7${he}`,
              note: Qe(ue < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: xe(4 * he * ue, "+")
            }), je > 0 && (0, sy.jsx)(NY, {
              item: "Reactor Frame",
              label: `${Qe("buildAFactory2Game:powerReactors")} \xd7${je}`,
              note: Qe("buildAFactory2Game:powerRunning", {
                amount: String(Ke)
              }),
              value: xe(null !== (le = se.baf2PowerReactorPerS) && void 0 !== le ? le : 0, "+"),
              dim: 0 === Ke
            })]
          })]
        }), (0, sy.jsxs)("section", {
          children: [(0, sy.jsxs)("h3", {
            children: [Qe("buildAFactory2Game:powerStorage"), (0, sy.jsx)("span", {
              children: qP(se.baf2PowerCap)
            })]
          }), (He > 0 || ze > 0) && (0, sy.jsxs)("ul", {
            children: [He > 0 && (0, sy.jsx)(NY, {
              item: "Charge Vault",
              label: `${(0,Gq.f)(Qe,"Charge Vault")} \xd7${He}`,
              value: `+${qP(8e3*He)}`
            }), ze > 0 && (0, sy.jsx)(NY, {
              item: "Battery Cell",
              label: `${Qe("buildAFactory2Game:powerBatteries")} \xd7${ze}`,
              value: `+${qP(We)}`
            })]
          })]
        }), (0, sy.jsxs)("section", {
          children: [(0, sy.jsxs)("h3", {
            children: [Qe("buildAFactory2Game:powerUsing"), (0, sy.jsx)("span", {
              children: xe(se.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, sy.jsxs)("ul", {
            children: [0 === Xe.length && 0 === Se && 0 === Ze && (0, sy.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Qe("buildAFactory2Game:powerNoUsers")
            }), Xe.map((ee => {
              let [Pe, Ne, Me, qe, ye = 1, Ye] = ee, te = Ne ? Qe(Oy[ye - 1], {
                name: (0, Gq.f)(Qe, Pe)
              }) : (0, Gq.f)(Qe, Pe);
              return void 0 !== Ye && (te = Qe("buildAFactory2Game:powerFarmName", {
                name: te,
                mob: Qe(Oe(Ye))
              })), (0, sy.jsx)(NY, {
                item: Pe,
                label: `${te} \xd7${Me}`,
                note: Qe("buildAFactory2Game:powerRunning", {
                  amount: String(qe)
                }),
                value: qe > 0 ? xe(qe * MY(Pe, Ne, ye, Ye), "\u2212") : Qe("buildAFactory2Game:powerIdle"),
                dim: 0 === qe
              }, `${Pe}|${Ne}|${ye}|${Ye}`)
            })), Se > 0 && (0, sy.jsx)(NY, {
              item: "Charging Pad",
              label: `${(0,Gq.f)(Qe,"Charging Pad")} \xd7${Se}`,
              value: Qe("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Ze > 0 && (0, sy.jsx)(NY, {
              item: "Homestead Core",
              label: Qe("buildAFactory2Game:powerCharge"),
              value: xe(Ze, "\u2212")
            }), se.baf2PowerStarved > 0 && (0, sy.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, sy.jsx)(mq.b, {
                name: "triangle-exclamation"
              }), Qe("buildAFactory2Game:powerStarved", {
                amount: String(se.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var yY = Ne(7031),
      YY = Ne(1974),
      tY = Ne(6700);
    class lY extends tY.e {}

    function sY(ee, Pe) {
      const Ne = () => {
          const Ne = ee.get();
          if (!Ne || !Pe) return Ne;
          const [Me, qe, ye] = Ne.baf2PowerAt;
          return Me === Pe[0] && qe === Pe[1] && ye === Pe[2] ? Ne : null
        },
        [qe, ye] = (0, Me.useState)(Ne);
      return (0, Me.useEffect)((() => (ye(Ne()), ee.subscribe((() => {
        ye(Ne())
      })))), [ee, ...null !== Pe && void 0 !== Pe ? Pe : []]), qe
    }

    function QY(ee) {
      return {
        stored: ee.baf2PowerStored,
        cap: ee.baf2PowerCap,
        madePerS: ee.baf2PowerMadePerS,
        usedPerS: ee.baf2PowerUsedPerS
      }
    }

    function xY(ee) {
      let {
        stored: Pe,
        cap: Ne
      } = ee;
      return (0, sy.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, sy.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Pe/Math.max(1,Ne))}%`
          }
        })
      })
    }

    function RY(ee) {
      let {
        figures: Pe,
        labelled: Ne = !1
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = Pe.madePerS - Pe.usedPerS, {
        text: ye,
        draining: Ye
      } = function(ee, Pe) {
        let {
          stored: Ne,
          cap: Me,
          madePerS: qe,
          usedPerS: ye
        } = Pe;
        const Ye = qe - ye;
        return Ne >= Me ? {
          text: ee("buildAFactory2Game:powerFull"),
          draining: !1
        } : Ye > .05 ? {
          text: ee("buildAFactory2Game:powerFullIn", {
            time: ty(ee, (Me - Ne) / Ye)
          }),
          draining: !1
        } : Ye < -.05 ? {
          text: ee("buildAFactory2Game:powerEmptyIn", {
            time: ty(ee, Ne / -Ye)
          }),
          draining: !0
        } : {
          text: ee("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Me, Pe);
      return (0, sy.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, sy.jsx)(xY, {
          stored: Pe.stored,
          cap: Pe.cap
        }), (0, sy.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, sy.jsx)("span", {
            children: Me(Ne ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: qP(Pe.stored),
              cap: qP(Pe.cap)
            })
          }), (0, sy.jsxs)("span", {
            className: sq()("Baf2PowerNet", {
              Draining: Ye
            }),
            children: [Me("buildAFactory2Game:powerPerSecond", {
              rate: qy(Math.abs(qe), qe < 0 ? "\u2212" : "+")
            }), " \xb7 ", ye]
          })]
        })]
      })
    }

    function LY(ee) {
      let {
        stored: Pe,
        cap: Ne,
        rates: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)();
      return Me ? (0, sy.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, sy.jsx)(RY, {
          figures: {
            stored: Pe,
            cap: Ne,
            madePerS: Me[0],
            usedPerS: Me[1]
          },
          labelled: !0
        })
      }) : (0, sy.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, sy.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, sy.jsx)(xY, {
            stored: Pe,
            cap: Ne
          }), (0, sy.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, sy.jsx)("span", {
              children: qe("buildAFactory2Game:powerStoredLabelled", {
                stored: qP(Pe),
                cap: qP(Ne)
              })
            })
          })]
        })
      })
    }

    function mY(ee) {
      let {
        store: Pe,
        close: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = sY(Pe);
      return (0, sy.jsx)(yY.c, {
        close: Ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Me("buildAFactory2Game:powerTitle")
              }), (0, sy.jsx)("p", {
                children: Me("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, sy.jsx)(YY.l, {
              onClick: Ne
            })]
          }), qe && (0, sy.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, sy.jsx)(RY, {
              figures: QY(qe)
            }), (0, sy.jsx)(qY, {
              message: qe
            })]
          })]
        })
      })
    }

    function hY(ee) {
      var Pe;
      let {
        kind: Ne,
        def: qe,
        jP: ye,
        power: Ye,
        stored: te,
        cap: le
      } = ee;
      const {
        t: se
      } = (0, Lq.D)(), Qe = sY(Ye, ye), [xe, Re] = (0, Me.useState)(!1);
      return (0, sy.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, sy.jsx)(oy, {
          kind: Ne,
          def: qe,
          input: null,
          tier: null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.baf2PowerTier) && void 0 !== Pe ? Pe : 1
        }), (0, sy.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: se("buildAFactory2Game:powerTitle")
        }), Qe && (0, sy.jsx)(RY, {
          figures: QY(Qe)
        }), !Qe && (0, sy.jsx)(LY, {
          stored: te,
          cap: le,
          rates: null
        }), Qe && (0, sy.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Re(!xe)
          },
          "aria-expanded": xe,
          children: se(xe ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Qe && xe && (0, sy.jsx)(qY, {
          message: Qe
        })]
      })
    }
    class uY {
      constructor(ee) {
        this.sendMessageToServer = ee, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ee, Pe) {
        this.sendMessageToServer(ee, Pe)
      }
      sendIslandEdit(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Ne, this.send(ee, Pe), this.islandEdits.count
      }
      syncIslandEdits(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Ne
        } = this, Me = Pe - Ne.lastAtMs < Fq.e;
        Ne.count = Me ? Math.max(Ne.count, ee) : ee
      }
    }
    const HY = (0, Me.createContext)(null);

    function XY() {
      const ee = (0, Me.useContext)(HY);
      if (!ee) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ee
    }

    function dY(ee, Pe) {
      return null !== Pe && void 0 !== Pe ? Pe : 1 === ee
    }

    function VY(ee, Pe) {
      return ee.every((ee => {
        var Ne;
        let [Me, , qe] = ee;
        return !dY(qe, null === (Ne = Pe.get(Me)) || void 0 === Ne ? void 0 : Ne.Ax)
      }))
    }

    function FY(ee, Pe, Ne) {
      if (0 === ee.size) return ee;
      const Me = new Map(ee);
      for (const [qe, ye] of ee) {
        const ee = Pe.find((ee => {
          let [Pe] = ee;
          return Pe === qe
        }));
        (!ee || ye.Ax === (1 === ee[2]) || ye.atMs < Ne) && Me.delete(qe)
      }
      return Me
    }

    function SY(ee) {
      var Pe;
      let {
        jP: Ne,
        input: qe,
        drops: ye,
        seconds: Ye
      } = ee;
      const {
        t: te
      } = (0, Lq.D)(), le = XY(), [se, Qe] = (0, Me.useState)(new Map);
      (0, Me.useEffect)((() => {
        ye && Qe((ee => FY(ee, ye, Date.now() - Fq.e)))
      }), [ye]), (0, Me.useEffect)((() => {
        const ee = function(ee, Pe) {
          let Ne = null;
          for (const {
              atMs: Me
            }
            of ee.values()) Ne = null === Ne ? Me : Math.min(Ne, Me);
          return null === Ne ? null : Ne + Pe
        }(se, Fq.e);
        if (null === ee || !ye) return;
        const Pe = setTimeout((() => {
          Qe((ee => FY(ee, ye, Date.now() - Fq.e)))
        }), Math.max(0, ee - Date.now()) + 1);
        return () => {
          clearTimeout(Pe)
        }
      }), [se, ye]);
      const xe = ce(qe),
        Re = null !== xe && null !== ye && VY(ye, se),
        Le = function(ee, Pe, Ne) {
          return null === ee || null === Pe || VY(Pe, Ne) ? 0 : fe[Be[ee]]
        }(xe, ye, se);
      return (0, sy.jsxs)(Hy, {
        title: te("buildAFactory2Game:farmDropsTitle", {
          seconds: Ye
        }),
        count: null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.length) && void 0 !== Pe ? Pe : 0,
        children: [Le > 0 && (0, sy.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: te("buildAFactory2Game:farmDropsPower", {
            power: String(Le)
          })
        }), (null === xe || !ye) && (0, sy.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: te("buildAFactory2Game:farmDropsEmpty")
        }), Re && (0, sy.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: te("buildAFactory2Game:farmDropsAllVoided")
        }), null !== xe && (null === ye || void 0 === ye ? void 0 : ye.map((ee => {
          var Pe;
          let [Me, qe, ye] = ee;
          const Ye = qe < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            xe = dY(ye, null === (Pe = se.get(Me)) || void 0 === Pe ? void 0 : Pe.Ax);
          return (0, sy.jsxs)("li", {
            className: sq()("Baf2Recipe Baf2FarmDrop", {
              Voided: !xe
            }),
            children: [(0, sy.jsx)(Ry, {
              item: Me,
              amount: 1
            }), (0, sy.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Gq.f)(te, Me)
            }), (0, sy.jsx)("span", {
              className: "Baf2FarmRate",
              children: te(Ye, {
                amount: String(qe)
              })
            }), (0, sy.jsx)("button", {
              type: "button",
              className: sq()("Baf2FarmToggle SmallTextBold", {
                Kept: xe
              }),
              "aria-pressed": xe,
              onClick: () => {
                Qe(new Map(se).set(Me, {
                  Ax: !xe,
                  atMs: Date.now()
                })), le.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Ne[0], Ne[1], Ne[2]],
                  baf2FarmVoidItem: Me
                })
              },
              children: te(xe ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Me)
        })))]
      })
    }
    var ZY;
    const jY = String(null !== (ZY = ZP.Synthesizer.waterPerOp) && void 0 !== ZY ? ZY : 0);

    function KY(ee) {
      let {
        jP: Pe,
        taught: Ne
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), ye = XY(), [Ye, te] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        null !== Ye && Ne === Ye && te(null)
      }), [Ye, Ne]);
      const le = null !== Ye && void 0 !== Ye ? Ye : Ne;
      let se = qe("buildAFactory2Game:synthPick");
      return null !== le && (se = qe("buildAFactory2Game:synthGrows", {
        name: (0, Gq.f)(qe, le),
        input: (0, Gq.f)(qe, mP),
        water: jY
      })), (0, sy.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, sy.jsx)("div", {
          className: sq()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === le
          }),
          children: se
        }), (0, sy.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: hP.map(((ee, Ne) => {
            const Me = (0, Gq.f)(qe, ee),
              Ye = ee === le;
            return (0, sy.jsx)("li", {
              children: (0, sy.jsx)("button", {
                type: "button",
                className: sq()("Baf2SynthTile", {
                  Selected: Ye
                }),
                title: Me,
                "aria-label": Me,
                "aria-pressed": Ye,
                onClick: () => {
                  Ye || (te(ee), ye.send("baf2Synth", {
                    baf2SynthAt: [Pe[0], Pe[1], Pe[2]],
                    baf2SynthChoice: Ne
                  }))
                },
                children: (0, sy.jsx)(hq.c, {
                  itemName: ee,
                  amount: 0
                })
              })
            }, ee)
          }))
        })]
      })
    }
    const zY = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function WY(ee) {
      let {
        kind: Pe,
        tier: Ne,
        coupled: Me,
        level: qe,
        slot: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), le = MP(KP);
      if (!Me && null !== Ne && Ne < le) return (0, sy.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, sy.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, sy.jsx)(mq.b, {
            name: "lock"
          })
        }), (0, sy.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Ye("buildAFactory2Game:upgradeLocked")
        }), (0, sy.jsx)("span", {
          className: "Baf2TierTag",
          children: Ye("buildAFactory2Game:tierTag", {
            tier: String(le)
          })
        })]
      });
      const se = function(ee, Pe) {
          if (te() && "Crusher" !== ee && null !== Pe) {
            if (kY(WP, Pe)) return {
              item: WP,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (kY(zP, Pe)) return {
              item: zP,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: KP,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Pe, Ne),
        Qe = Ye(Me ? zY[qe - 1] : se.emptyKey),
        xe = null !== Ne ? function(ee, Pe, Ne, Me) {
          if (!te() || !Ne || "Crusher" === ee || Pe < 10) return null;
          const qe = MP(WP);
          if (Me < 3 && qe > 1 && (2 === Me || Pe >= qe)) return {
            tier: qe,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const ye = MP(zP);
          if (1 === Me && ye > 1) return {
            tier: ye,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Pe, Ne, Me, qe) : null;
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2UpgradeSocket", {
          Fitted: Me
        }),
        children: [(0, sy.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Me && ye, !Me && (0, sy.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, sy.jsx)(hq.c, {
              itemName: se.item,
              amount: 0
            })
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, sy.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Ye("buildAFactory2Game:upgradeTitle")
          }), (0, sy.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Qe
          }), Me && qe >= 2 && "Crusher" === Pe && (0, sy.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ye("buildAFactory2Game:couplerCrusherHint")
          }), xe && null !== Ne && Ne < xe.tier && (0, sy.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, sy.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, sy.jsx)(mq.b, {
                name: "lock"
              })
            }), Ye(xe.lockedKey), (0, sy.jsx)("span", {
              className: "Baf2TierTag",
              children: Ye("buildAFactory2Game:tierTag", {
                tier: String(xe.tier)
              })
            })]
          }), xe && null !== Ne && Ne >= xe.tier && (0, sy.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Ye(xe.nextKey)
          })]
        })]
      })
    }

    function kY(ee, Pe) {
      const Ne = MP(ee);
      return Ne > 1 && Pe >= Ne
    }
    var DY = Ne(9731);
    const JY = (0, yP.F)(ZP.Condenser, ZP.Condenser.fluidMade),
      vY = .05;
    class pY extends tY.e {}

    function AY(ee) {
      return qy(ee, "")
    }

    function nY(ee, Pe, Ne) {
      return ee(Pe ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Ne
      })
    }

    function UY(ee, Pe, Ne, Me) {
      return Ne <= vY && Me <= vY ? null : Me <= vY || Ne <= vY ? nY(ee, Pe, Me <= vY ? qy(Ne, "+") : qy(Me, "\u2212")) : ee(Pe ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: AY(Ne),
        used: AY(Me)
      })
    }

    function wY(ee, Pe) {
      return Math.min(100, 100 * ee / Math.max(1, Pe))
    }

    function EY(ee) {
      let {
        stored: Pe,
        cap: Ne,
        netPerS: Me,
        rates: qe,
        cryo: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), te = function(ee, Pe, Ne, Me) {
        return Ne <= 0 ? ee("buildAFactory2Game:waterNoStorage") : Pe >= Ne ? ee("buildAFactory2Game:powerFull") : Me > vY ? ee("buildAFactory2Game:powerFullIn", {
          time: ty(ee, (Ne - Pe) / Me)
        }) : Me < -.05 ? Pe <= 0 ? ee("buildAFactory2Game:waterEmpty") : ee("buildAFactory2Game:powerEmptyIn", {
          time: ty(ee, Pe / -Me)
        }) : ee("buildAFactory2Game:powerSteady")
      }(Ye, Pe, Ne, Me), le = Ne > 0 && Pe < Ne && Math.abs(Me) <= vY, se = Ye(ye ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Qe = null !== qe ? `${qe} \xb7 ${te}` : le ? se : `${se} \xb7 ${te}`;
      return (0, sy.jsxs)(sy.Fragment, {
        children: [(0, sy.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, sy.jsx)("div", {
            style: {
              width: `${wY(Pe,Ne)}%`
            }
          })
        }), (0, sy.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, sy.jsx)("span", {
            children: Ne > 0 && Ye("buildAFactory2Game:powerStored", {
              stored: (0, yP.N)(Pe),
              cap: (0, yP.N)(Ne)
            })
          }), (0, sy.jsx)("span", {
            className: sq()("Baf2WaterNet", {
              Draining: Me < -.05
            }),
            children: Qe
          })]
        })]
      })
    }

    function TY(ee) {
      let {
        water: Pe,
        at: Ne,
        side: Me = null
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), ye = XY(), [Ye, te, le] = Pe;
      return (0, sy.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, sy.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: qe(null === Me ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Me}`)
          }), (0, sy.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              ye.send(yP.A, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Ne[0], Ne[1], Ne[2]],
                baf2WaterOpenCryo: "cryoOut" === Me
              })
            },
            children: qe("buildAFactory2Game:waterDetails")
          })]
        }), (0, sy.jsx)(EY, {
          stored: Ye,
          cap: te,
          netPerS: le,
          rates: nY(qe, "cryoOut" === Me, qy(Math.abs(le), le < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Me
        })]
      })
    }

    function oY(ee, Pe) {
      var Ne, Me, qe;
      const ye = !0 === Pe.baf2WaterCryo,
        Ye = null !== (Ne = null === (Me = Pe.baf2WaterMakers.find((ee => ee[0] === (ye ? yP.d : "Condenser")))) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Ne ? Ne : 0,
        te = [],
        le = (Pe, Ne, Me) => {
          Pe > 0 && te.push(ee(1 === Pe ? Ne : Me, {
            count: String(Pe)
          }))
        };
      return ye ? le(Ye, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : le(Ye, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), le(null !== (qe = Pe.baf2WaterPipes) && void 0 !== qe ? qe : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), le(Pe.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), te.join(" \xb7 ")
    }

    function gY(ee, Pe) {
      if (!0 === Pe.baf2WaterCryo) return function(ee, Pe) {
        const Ne = ZP[yP.d];
        switch (Pe.baf2WaterThis) {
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
            var Me;
            const [qe, ye] = null !== (Me = Pe.baf2WaterThisRates) && void 0 !== Me ? Me : [(0, yP.F)(Ne, Ne.cryoMade), (0, yP.F)(Ne, Ne.powerPerOp)];
            return !0 === Pe.baf2WaterDriven ? {
              text: ee("buildAFactory2Game:cryoThisMixerDriven", {
                rate: AY(qe)
              }),
              bad: !1
            } : {
              text: ee("buildAFactory2Game:cryoThisMixer", {
                rate: AY(qe),
                power: AY(ye)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ee("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ee, Pe);
      const Ne = !0 === Pe.baf2WaterDriven,
        Me = ZP.Condenser;
      switch (Pe.baf2WaterThis) {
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
              tank: (0, yP.N)(yP.r),
              cap: (0, yP.N)(Pe.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var qe;
          const [ye, Ye] = null !== (qe = Pe.baf2WaterThisRates) && void 0 !== qe ? qe : [JY, (0, yP.F)(Me, Me.powerPerOp)];
          return Ne ? {
            text: ee("buildAFactory2Game:waterThisCondenserDriven", {
              rate: AY(ye)
            }),
            bad: !1
          } : {
            text: ee("buildAFactory2Game:waterThisCondenser", {
              rate: AY(ye),
              power: AY(Ye)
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

    function GY(ee, Pe) {
      const Ne = Pe.baf2WaterMakers.some((ee => !0 === ee[5]));
      if (!0 === Pe.baf2WaterCryo) {
        const Me = Pe.baf2WaterUsedPerS - Pe.baf2WaterMadePerS,
          qe = Ne || Me <= vY ? 0 : (0, yP.D)(Me);
        return 0 === qe ? null : qe > 1 ? ee("buildAFactory2Game:cryoNextMixers", {
          mixers: String(qe)
        }) : ee("buildAFactory2Game:cryoNextOne")
      }
      const Me = Ne ? null : function(ee, Pe) {
        const Ne = Pe - ee;
        return Ne <= vY ? null : Math.ceil(Ne / JY)
      }(Pe.baf2WaterMadePerS, Pe.baf2WaterUsedPerS);
      return null === Me ? null : Me > 1 ? ee("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Me)
      }) : ee("buildAFactory2Game:waterNextOne")
    }

    function rY(ee) {
      let {
        item: Pe,
        label: Ne,
        note: Me,
        value: qe,
        dim: ye,
        bad: Ye
      } = ee;
      return (0, sy.jsxs)("li", {
        className: sq()("Baf2WaterRow", {
          Dim: ye,
          Bad: Ye
        }),
        children: [(0, sy.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, sy.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, sy.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Ne
          }), Me && (0, sy.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Me
          })]
        }), (0, sy.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: qe
        })]
      })
    }

    function BY(ee) {
      return DY.t[ee] ? ee : "Reactor Port"
    }

    function CY(ee) {
      let {
        message: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), Me = !0 === Pe.baf2WaterCryo, qe = (ee, Pe) => nY(Ne, Me, qy(ee, Pe));
      return (0, sy.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, sy.jsxs)("section", {
          children: [(0, sy.jsxs)("h3", {
            children: [Ne("buildAFactory2Game:waterMakes"), (0, sy.jsx)("span", {
              children: qe(Pe.baf2WaterMadePerS, "+")
            })]
          }), (0, sy.jsxs)("ul", {
            children: [0 === Pe.baf2WaterMakers.length && (0, sy.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ne(Me ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Pe.baf2WaterMakers.map((ee => {
              let [Pe, Me, ye, Ye, te, le] = ee;
              const se = Ne("buildAFactory2Game:powerRunning", {
                amount: String(ye)
              });
              let Qe = te > 0 ? Ne("buildAFactory2Game:waterMakerPower", {
                running: se,
                power: AY(te)
              }) : se;
              return le && (Qe = Ne(0 === ye && Ye <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, sy.jsx)(rY, {
                item: Pe,
                label: `${(0,Gq.f)(Ne,Pe)} \xd7${Me}`,
                note: Qe,
                value: ye > 0 || le && Ye > 0 ? qe(Ye, "+") : Ne("buildAFactory2Game:powerIdle"),
                dim: 0 === ye && !le,
                bad: le
              }, Pe)
            }))]
          })]
        }), (0, sy.jsxs)("section", {
          children: [(0, sy.jsxs)("h3", {
            children: [Ne("buildAFactory2Game:waterUses"), (0, sy.jsx)("span", {
              children: qe(Pe.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, sy.jsxs)("ul", {
            children: [0 === Pe.baf2WaterUsers.length && (0, sy.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ne(Me ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Pe.baf2WaterUsers.map((ee => {
              let [Pe, Me, ye, Ye] = ee;
              const te = DY.t[Pe] ? (0, Gq.f)(Ne, Pe) : Pe;
              return (0, sy.jsx)(rY, {
                item: BY(Pe),
                label: Me > 1 ? `${te} \xd7${Me}` : te,
                note: Ye ? Ne("buildAFactory2Game:waterPortFirst") : void 0,
                value: ye > 0 ? qe(ye, "\u2212") : Ne("buildAFactory2Game:powerIdle"),
                dim: 0 === ye
              }, Pe)
            }))]
          })]
        })]
      })
    }

    function fY(ee) {
      var Pe, Ne, Me, qe, ye;
      let {
        store: Ye,
        close: te
      } = ee;
      const {
        t: le
      } = (0, Lq.D)(), se = (0, tY.h)(Ye), Qe = null !== (Pe = null === se || void 0 === se ? void 0 : se.baf2WaterStored) && void 0 !== Pe ? Pe : 0, xe = null !== (Ne = null === se || void 0 === se ? void 0 : se.baf2WaterCap) && void 0 !== Ne ? Ne : 0, Re = null !== (Me = null === se || void 0 === se ? void 0 : se.baf2WaterMadePerS) && void 0 !== Me ? Me : 0, Le = null !== (qe = null === se || void 0 === se ? void 0 : se.baf2WaterUsedPerS) && void 0 !== qe ? qe : 0, me = null !== (ye = null === se || void 0 === se ? void 0 : se.baf2WaterNetPerS) && void 0 !== ye ? ye : Re - Le, he = se && gY(le, se), ue = se && GY(le, se), He = !0 === (null === se || void 0 === se ? void 0 : se.baf2WaterCryo);
      return (0, sy.jsx)(yY.c, {
        close: te,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== se && xe <= 0 ? (0, sy.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, sy.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, sy.jsx)(hq.c, {
                  itemName: He ? qN.g : yP.i,
                  amount: 0
                })
              }), (0, sy.jsxs)("div", {
                children: [(0, sy.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: le(He ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), se && (0, sy.jsx)("p", {
                  children: oY(le, se)
                })]
              })]
            }), (0, sy.jsx)(YY.l, {
              onClick: te
            })]
          }), se && he && (0, sy.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, sy.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, sy.jsx)(EY, {
                stored: Qe,
                cap: xe,
                netPerS: me,
                cryo: He,
                rates: UY(le, He, Re, Le)
              })
            }), (0, sy.jsx)("div", {
              className: sq()("Baf2WaterThis", {
                Bad: he.bad
              }),
              children: he.text
            }), se.baf2WaterDriven && (0, sy.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, sy.jsx)(mq.b, {
                name: "bolt"
              }), le(He ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), ue && (0, sy.jsx)("p", {
              className: "Baf2WaterNext",
              children: ue
            }), (0, sy.jsx)(CY, {
              message: se
            })]
          })]
        })
      })
    }

    function IY(ee) {
      let {
        requests: Pe,
        children: Ne
      } = ee;
      return (0, sy.jsx)(HY.Provider, {
        value: Pe,
        children: (0, sy.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ee => {
            ee.repeat && "Enter" === ee.key && (ee.preventDefault(), ee.stopPropagation())
          },
          children: Ne
        })
      })
    }
    class iY {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ee, Pe) {
        const Ne = this.get(ee);
        Ne && null === Pe.opLeftMs && null === Pe.fuelLeftMs && Pe.status === Ne.status ? Pe = {
          ...Pe,
          opLeftMs: Ne.opLeftMs,
          fuelLeftMs: Ne.fuelLeftMs,
          burning: Ne.burning
        } : this.updates++, this.pos = ee, this.view = Pe;
        for (const Me of this.listeners) Me()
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

    function OY(ee, Pe, Ne, Me) {
      return "noFuel" === Pe && Me && !IP(ZP[ee]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Pe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Pe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Pe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Pe && !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : cY(Pe, Ne) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ee, Pe) {
        const Ne = ZP[ee];
        if ("noFuel" === Pe && void 0 !== Ne.fuels) return IP(Ne) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Ne.mobFarm && ("noInput" === Pe || "badInput" === Pe)) return `buildAFactory2Game:machineStatus_${Pe}MobFarm`;
        if ("outputFull" === Pe && (void 0 !== Ne.table || Ne.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Pe && UP(Ne)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Ne.cryoMade && ("noInput" === Pe || "noOutlet" === Pe || "fluidFull" === Pe)) return `buildAFactory2Game:machineStatus_${Pe}Mixer`;
        return `buildAFactory2Game:machineStatus_${Pe}`
      }(ee, Pe)
    }

    function cY(ee, Pe) {
      return "noInput" === ee && null !== Pe && void 0 !== Pe && Pe.input && Pe.inputShort ? {
        input: Pe.input,
        short: Pe.inputShort
      } : null
    }

    function aY(ee) {
      return Qq(ee) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ee.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function bY(ee) {
      const Pe = (0, Ge.td)(ee);
      return `Baf2Pane Baf2Pane${Pe.charAt(0).toUpperCase()}${Pe.slice(1)}`
    }

    function et(ee, Pe) {
      const [Ne, qe] = (0, Me.useState)((() => ee.get(Pe)));
      return (0, Me.useEffect)((() => {
        qe(ee.get(Pe));
        const Ne = ee.subscribe((() => {
          qe(ee.get(Pe))
        }));
        return () => {
          Ne(), ee.forget(Pe)
        }
      }), [ee, ...Pe]), Ne
    }

    function Pt(ee, Pe, Ne, Me) {
      const qe = ZP[ee],
        ye = Pe && qe.couplable ? vP(qe, Ne) : qe,
        Ye = null !== Me && BP(ye) ? function(ee, Pe) {
          var Ne;
          return null !== (Ne = null !== Pe && BP(ee) ? cP[Pe] : void 0) && void 0 !== Ne ? Ne : ee.opMs
        }(ye, aP(Me)) : ye.opMs;
      return Ye === ye.opMs ? ye : {
        ...ye,
        opMs: Ye
      }
    }

    function Nt(ee) {
      let {
        running: Pe,
        opMs: Ne,
        opLeftMs: Me,
        updateCount: qe
      } = ee;
      return (0, sy.jsx)("div", {
        className: sq()("Baf2MachineProgress", {
          Running: Pe
        }),
        children: (0, sy.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Ne / 1e3 + "s",
            animationDelay: null === Me ? void 0 : (Me - Ne) / 1e3 + "s"
          }
        }, qe)
      })
    }

    function Mt(ee) {
      let {
        running: Pe,
        leftMs: Ne,
        periodMs: Me,
        updateCount: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), Ye = Math.min(Math.max(null !== Ne && void 0 !== Ne ? Ne : 0, 0), Me), te = Pe && Ye > 0, le = ye("buildAFactory2Game:machineBarFuel");
      return (0, sy.jsx)("div", {
        className: sq()("Baf2FuelBurn", {
          Draining: te
        }),
        role: "img",
        title: le,
        "aria-label": le,
        children: (0, sy.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: te ? {
            animationDuration: Me / 1e3 + "s",
            animationDelay: (Ye - Me) / 1e3 + "s"
          } : {
            transform: `scaleY(${Ye/Me})`
          }
        }, qe)
      })
    }

    function qt(ee, Pe, Ne) {
      let [Me, qe] = Ne;
      const ye = 1 !== Me ? Rq(Pe) : null;
      return {
        amount: Me,
        have: qe,
        item: ee(ye || (0, Gq.e)(Pe))
      }
    }

    function yt(ee) {
      return BP(ee) ? "buildAFactory2Game:machineBarMining" : CP(ee) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ee.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Yt(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de;
      let {
        kind: Ve,
        jP: Fe,
        store: Se,
        power: Ze,
        renderSlot: je
      } = ee;
      const {
        t: Ke
      } = (0, Lq.D)(), ze = et(Se, Fe), We = ZP[Ve], ke = null !== (Pe = null === ze || void 0 === ze ? void 0 : ze.coupled) && void 0 !== Pe && Pe, De = null !== (Ne = null === ze || void 0 === ze ? void 0 : ze.couplerLevel) && void 0 !== Ne ? Ne : 1, Je = Pt(Ve, ke, De, null !== (Me = null === ze || void 0 === ze || null === (qe = ze.dug) || void 0 === qe ? void 0 : qe.item) && void 0 !== Me ? Me : null), ve = null !== (ye = null === ze || void 0 === ze ? void 0 : ze.status) && void 0 !== ye ? ye : null, pe = null !== (Ye = null === ze || void 0 === ze ? void 0 : ze.power) && void 0 !== Ye ? Ye : null, Ae = null !== (te = null === ze || void 0 === ze ? void 0 : ze.opLeftMs) && void 0 !== te ? te : null, ne = null !== (le = null === ze || void 0 === ze ? void 0 : ze.dug) && void 0 !== le ? le : null, Ue = null !== ne && BP(We) ? cP[null !== (se = aP(ne.item)) && void 0 !== se ? se : ""] : void 0, we = void 0 === Ue ? null : 6e4 / Ue, Ee = null !== (Qe = null === ze || void 0 === ze ? void 0 : ze.powerCap) && void 0 !== Qe ? Qe : 4e3, Te = null !== (xe = null === ze || void 0 === ze ? void 0 : ze.tier) && void 0 !== xe ? xe : null, oe = void 0 !== Je.powerMade, ge = null !== We.fuelSlot ? je(We.fuelSlot) : null, Ge = JP(We), re = !ke && !0 === (null === ze || void 0 === ze ? void 0 : ze.fuelFed), Be = !ke && !0 === (null === ze || void 0 === ze ? void 0 : ze.fuelFeeds), Ce = null !== We.fuelSlot && !ke, fe = null !== (Re = null === ze || void 0 === ze ? void 0 : ze.fuelLeftMs) && void 0 !== Re ? Re : null, Ie = function(ee, Pe, Ne) {
        var Me;
        const qe = null === Pe ? void 0 : iP[Pe];
        return Math.max(null !== (Me = null !== qe && void 0 !== qe ? qe : Ne) && void 0 !== Me ? Me : 0, ee.opMs)
      }(Je, null !== (Le = null === ze || void 0 === ze ? void 0 : ze.burning) && void 0 !== Le ? Le : null, fe), ie = null !== (me = null === ze || void 0 === ze ? void 0 : ze.fuelKeep) && void 0 !== me ? me : null, Oe = null === ve ? null : OY(Ve, ve, ze, re), ce = null === ve ? null : cY(ve, ze);
      return (0, sy.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, sy.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Ke((0, Gq.e)(Ve))
          }), ne && (0, sy.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Ke("Tree Cutter" === Ve ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, sy.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, sy.jsx)(hq.c, {
                itemName: ne.item,
                amount: 0
              })
            }), (0, sy.jsx)(uq.b, {
              text: ne.name
            })]
          }), null !== we && (0, sy.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Ke("buildAFactory2Game:machineDigsFixed", {
              perMin: String(we)
            })
          }), (null === ze || void 0 === ze ? void 0 : ze.field) && (0, sy.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, sy.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, sy.jsx)(hq.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), Ke("buildAFactory2Game:machineField", {
              planted: String(ze.field[0]),
              ripe: String(ze.field[1])
            })]
          }), (0, sy.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, sy.jsxs)("div", {
              className: sq()("Baf2MachineColumn", {
                Baf2Burns: Ce
              }),
              children: [null !== Je.inputSlot && (0, sy.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, sy.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Ke(aY(Je))
                }), je(Je.inputSlot)]
              }), null !== We.fuelSlot && !ke && (0, sy.jsxs)("div", {
                className: sq()("Baf2MachineSlot", {
                  Baf2FuelFed: re
                }),
                children: [(0, sy.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [re && (0, sy.jsx)(mq.b, {
                    name: "fire"
                  }), Ke("buildAFactory2Game:machineFuel")]
                }), (0, sy.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, sy.jsx)(Mt, {
                    running: "running" === ve,
                    leftMs: fe,
                    periodMs: Ie,
                    updateCount: Se.updateCount
                  }), ge]
                })]
              }), null !== We.fuelSlot && ke && (0, sy.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, sy.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Ke("buildAFactory2Game:machineFuel")
                }), (0, sy.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Ke("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Ke("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, sy.jsx)(mq.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, sy.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, sy.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ke(yt(Je))
              }), (0, sy.jsx)(Nt, {
                running: "running" === ve,
                opMs: Je.opMs,
                opLeftMs: Ae,
                updateCount: Se.updateCount
              })]
            }), Je.outputSlots.length > 0 && (0, sy.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, sy.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Ke("buildAFactory2Game:machineOutput")
              }), (0, sy.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Je.outputSlots.map((ee => (0, sy.jsx)("div", {
                  children: je(ee)
                }, ee)))
              })]
            }), null !== pe && oe && (0, sy.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, sy.jsx)("div", {
                style: {
                  height: 100 * pe / Ee + "%"
                }
              })
            })]
          }), Ce && null !== ie && (0, sy.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, sy.jsx)(mq.b, {
              name: "arrows-rotate"
            }), Ke(CP(Je) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(ie)
            })]
          }), (re || Be) && (0, sy.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, sy.jsx)(mq.b, {
              name: "fire"
            }), Ke(re ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), We.couplable && (0, sy.jsx)(WY, {
            kind: Ve,
            tier: Te,
            coupled: ke,
            level: De,
            slot: Ge === We.fuelSlot ? ge : null !== Ge ? je(Ge) : null
          }), null !== pe && !oe && !0 === (null === ze || void 0 === ze ? void 0 : ze.reactorPowered) && (0, sy.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Ke("buildAFactory2Game:machineReactorPowered")
          }), null !== pe && !oe && !0 !== (null === ze || void 0 === ze ? void 0 : ze.reactorPowered) && (0, sy.jsx)(LY, {
            stored: pe,
            cap: Ee,
            rates: null !== (he = null === ze || void 0 === ze ? void 0 : ze.powerRates) && void 0 !== he ? he : null
          }), (null === ze || void 0 === ze ? void 0 : ze.water) && (0, sy.jsx)(TY, {
            water: ze.water,
            at: Fe,
            side: ze.cryo ? "waterIn" : null
          }), (null === ze || void 0 === ze ? void 0 : ze.cryo) && (0, sy.jsx)(TY, {
            water: ze.cryo,
            at: Fe,
            side: "cryoOut"
          }), null !== ze && void 0 !== ze && ze.inertCoupler ? (0, sy.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Ke("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Gq.f)(Ke, ze.inertCoupler)
            })
          }) : null !== Oe && (0, sy.jsx)("div", {
            className: sq()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== ve
            }),
            children: Ke(Oe, ce ? qt(Ke, ce.input, ce.short) : void 0)
          })]
        }), (0, sy.jsxs)("div", {
          className: sq()("Baf2MachineSide", {
            Baf2SynthSide: UP(We)
          }),
          children: [UP(We) && (0, sy.jsx)(KY, {
            jP: Fe,
            taught: null !== (ue = null === ze || void 0 === ze ? void 0 : ze.taught) && void 0 !== ue ? ue : null
          }, Fe.join(",")), oe && (0, sy.jsx)(hY, {
            kind: Ve,
            def: Je,
            jP: Fe,
            power: Ze,
            stored: null !== pe && void 0 !== pe ? pe : 0,
            cap: Ee
          }), ae(We) && (0, sy.jsx)(SY, {
            jP: Fe,
            input: null !== (He = null === ze || void 0 === ze ? void 0 : ze.input) && void 0 !== He ? He : null,
            drops: null !== (Xe = null === ze || void 0 === ze ? void 0 : ze.farm) && void 0 !== Xe ? Xe : null,
            seconds: String(Je.opMs / 1e3)
          }), !oe && !ae(We) && !UP(We) && (0, sy.jsx)(oy, {
            kind: Ve,
            def: Je,
            input: null !== (de = null === ze || void 0 === ze ? void 0 : ze.input) && void 0 !== de ? de : null,
            tier: null !== Te && void 0 !== Te ? Te : 1,
            noSeeds: !0 === (null === ze || void 0 === ze ? void 0 : ze.noSeeds),
            doubleRelay: !0 === (null === ze || void 0 === ze ? void 0 : ze.doubleRelay)
          })]
        })]
      })
    }

    function tt(ee, Pe, Ne, Me) {
      var qe;
      const ye = ZP[ee],
        Ye = [ye.inputSlot, ye.fuelSlot, ...null !== (qe = ye.inputSlots) && void 0 !== qe ? qe : []].filter((ee => null !== ee));
      return {
        render: qe => {
          let {
            jP: ye,
            renderSlot: Ye
          } = qe;
          return (0, sy.jsx)(IY, {
            requests: Me,
            children: (0, sy.jsx)(Yt, {
              kind: ee,
              jP: ye,
              store: Pe,
              power: Ne,
              renderSlot: Ye
            })
          })
        },
        quickMoveRange: Ye.length > 0 ? [Math.min(...Ye), Math.max(...Ye) + 1] : [0, 0],
        className: bY(ee)
      }
    }
    const lt = "Assembler";

    function st(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te, le, se;
      let {
        jP: Qe,
        store: xe,
        renderSlot: Re
      } = ee;
      const {
        t: Le
      } = (0, Lq.D)(), me = et(xe, Qe), he = null !== (Pe = null === me || void 0 === me ? void 0 : me.tier) && void 0 !== Pe ? Pe : 1, ue = null !== (Ne = null === me || void 0 === me ? void 0 : me.taught) && void 0 !== Ne ? Ne : null, He = oP(lt, {
        coupled: !1,
        taught: ue
      }), Xe = null !== (Me = He.bench) && void 0 !== Me ? Me : null, de = null !== (qe = null === me || void 0 === me ? void 0 : me.status) && void 0 !== qe ? qe : null, Ve = null !== (ye = null === me || void 0 === me ? void 0 : me.power) && void 0 !== ye ? ye : null, Fe = null !== (Ye = null === me || void 0 === me ? void 0 : me.powerCap) && void 0 !== Ye ? Ye : 4e3;
      return (0, sy.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, sy.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Le((0, Gq.e)(lt))
          }), Xe && (0, sy.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Le("buildAFactory2Game:benchMakes"), (0, sy.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, sy.jsx)(hq.c, {
                itemName: Xe.output,
                amount: 0
              })
            }), (null === me || void 0 === me ? void 0 : me.taughtName) && (0, sy.jsx)(uq.b, {
              text: me.taughtName
            }), Xe.outputAmount > 1 && (0, sy.jsxs)("span", {
              children: ["\xd7", Xe.outputAmount]
            })]
          }), !Xe && (0, sy.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Le("buildAFactory2Game:benchTeachHint")
          }), (0, sy.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, sy.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (te = He.inputSlots) && void 0 !== te ? te : []).map(((ee, Pe) => {
                const Ne = null === Xe || void 0 === Xe ? void 0 : Xe.inputs[Pe];
                return (0, sy.jsxs)("div", {
                  className: sq()("Baf2BenchInput", {
                    Spare: !Ne
                  }),
                  children: [(0, sy.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Re(ee), Ne && (0, sy.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, sy.jsx)(hq.c, {
                        itemName: Ne.item,
                        amount: 0
                      })
                    })]
                  }), (0, sy.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Ne ? `\xd7${Ne.amount}` : "\xa0"
                  })]
                }, ee)
              }))
            }), (0, sy.jsx)(Nt, {
              running: "running" === de,
              opMs: He.opMs,
              opLeftMs: null !== (le = null === me || void 0 === me ? void 0 : me.opLeftMs) && void 0 !== le ? le : null,
              updateCount: xe.updateCount
            }), (0, sy.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, sy.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Le("buildAFactory2Game:machineOutput")
              }), (0, sy.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: He.outputSlots.map((ee => (0, sy.jsx)("div", {
                  children: Re(ee)
                }, ee)))
              })]
            })]
          }), null !== Ve && (0, sy.jsx)(LY, {
            stored: Ve,
            cap: Fe,
            rates: null !== (se = null === me || void 0 === me ? void 0 : me.powerRates) && void 0 !== se ? se : null
          }), null !== de && (0, sy.jsx)("div", {
            className: sq()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== de
            }),
            children: Le(OY(lt, de, me, !1))
          }), Xe && Xe.inputs.length > 1 && (0, sy.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Le("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, sy.jsx)(Gy, {
            taught: ue,
            tier: he
          }), Xe && (0, sy.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Le("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Qt(ee) {
      var Pe;
      const Ne = null !== (Pe = ZP[lt].inputSlots) && void 0 !== Pe ? Pe : [];
      return {
        render: Pe => {
          let {
            jP: Ne,
            renderSlot: Me
          } = Pe;
          return (0, sy.jsx)(st, {
            jP: Ne,
            store: ee,
            renderSlot: Me
          })
        },
        quickMoveRange: [Math.min(...Ne), Math.max(...Ne) + 1],
        className: bY(lt)
      }
    }
    var xt = Ne(99),
      Rt = Ne(1458),
      Lt = Ne(3955);
    const mt = 600,
      ht = .5,
      ut = 4,
      Ht = 1200,
      Xt = 140,
      dt = 100,
      Vt = 32,
      Ft = 16,
      St = 100.5,
      Zt = 90,
      jt = 1.5,
      Kt = 50;

    function zt(ee) {
      switch (VN(ee)) {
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
    const Wt = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kt(ee) {
      const Pe = Math.ceil(60 * ee / dt);
      return {
        fuel: Math.max(Vt, Pe),
        waste: Math.max(Ft, Pe)
      }
    }

    function Dt(ee, Pe, Ne) {
      const [Me, qe, ye] = [ee - 2, Pe - 2, Ne - 2];
      return 2 * (Me * qe + qe * ye + ye * Me) * Xt
    }

    function Jt(ee, Pe, Ne) {
      return Math.max(0, ee - 2) * Math.max(0, Pe - 2) * Math.max(0, Ne - 2)
    }

    function vt(ee, Pe) {
      const [Ne, Me, qe] = ee, ye = Ne * Me * qe, Ye = new Float32Array(ye);
      let te = 0,
        le = 0,
        se = 0,
        Qe = 0,
        xe = 0;
      const Re = (ee, ye, Ye) => ee < 0 || ee >= Ne || ye < 0 || ye >= Me || Ye < 0 || Ye >= qe ? 0 : Pe[(ye * qe + Ye) * Ne + ee];
      for (let ue = 0; ue < Me; ue++)
        for (let ee = 0; ee < qe; ee++)
          for (let Me = 0; Me < Ne; Me++) {
            const ye = (ue * qe + ee) * Ne + Me,
              Le = Pe[ye];
            if (1 === Le) {
              te++;
              let Pe = 0;
              for (const [Ne, qe, ye] of Wt) {
                const Ye = Re(Me + Ne, ue + qe, ee + ye);
                1 !== Ye && 2 !== Ye || Pe++
              }
              Ye[ye] = mt * (1 + ht * Math.min(Pe, ut)), Qe += Ye[ye]
            } else if (2 === Le) le++;
            else if (3 === Le) {
              se++;
              Wt.some((Pe => {
                let [Ne, qe, ye] = Pe;
                return 1 === Re(Me + Ne, ue + qe, ee + ye)
              })) && (xe += Ht)
            }
          }
      const Le = Dt(Ne + 2, Me + 2, qe + 2),
        me = Math.min(Qe, xe, Le),
        he = te > 0 ? Qe * dt / te : 0;
      return {
        rods: te,
        graphite: le,
        channels: se,
        fuelHeat: Qe,
        cooling: xe,
        size: Le,
        max: me,
        vol: ye,
        powerPerUnit: he,
        pelletsPerMin: he > 0 ? me / he * 60 : 0,
        waterPerS: me * yP.p,
        rodHeat: Ye
      }
    }
    const pt = 0,
      At = 1,
      nt = 6,
      Ut = 7,
      wt = 8;

    function Et(ee, Pe) {
      const [Ne, Me, qe] = ee, ye = new Uint8Array(Ne * Me * qe), Ye = (ee, ye, Ye) => ee < 0 || ee >= Ne || ye < 0 || ye >= Me || Ye < 0 || Ye >= qe ? 0 : Pe[(ye * qe + Ye) * Ne + ee];
      for (let te = 0; te < Me; te++)
        for (let ee = 0; ee < qe; ee++)
          for (let Me = 0; Me < Ne; Me++) {
            const le = (te * qe + ee) * Ne + Me,
              se = Pe[le];
            if (1 === se) {
              let Pe = 0;
              for (const [Ne, qe, ye] of Wt) {
                const le = Ye(Me + Ne, te + qe, ee + ye);
                Pe += 1 === le || 2 === le ? 1 : 0
              }
              ye[le] = At + Math.min(Pe, ut)
            } else if (3 === se) {
              const Pe = Wt.some((Pe => {
                let [Ne, qe, ye] = Pe;
                return 1 === Ye(Me + Ne, te + qe, ee + ye)
              }));
              ye[le] = Pe ? nt : Ut
            } else 2 === se && (ye[le] = wt)
          }
      return ye
    }

    function Tt(ee) {
      return ee.fuelHeat <= ee.cooling && ee.fuelHeat <= ee.size ? "fuel" : ee.cooling <= ee.size ? "cooling" : "size"
    }
    const ot = Zt;

    function gt(ee, Pe, Ne) {
      return Math.round(ee * Pe * Ne * 25e3 * (1 + .25 * (Math.min(ee, Pe, Ne) - 2)))
    }

    function Gt(ee) {
      return Math.max(0, Math.min(yP.f, ee))
    }

    function rt(ee, Pe, Ne) {
      const Me = Pe * Gt(Ne);
      return ee <= 0 ? 0 : Me > 0 ? Math.min(200, 100 * ee / Me) : 200
    }

    function Bt(ee, Pe) {
      const Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? jt : 1;
      return Math.min(ee.fuelHeat * Ne, ee.cooling * Gt(Pe), ee.size * Ne)
    }

    function Ct(ee) {
      return 2 + ee / 10
    }
    const ft = "buildAFactory2Game:";

    function It(ee) {
      var Pe;
      return null !== (Pe = ee.baf2RxMood) && void 0 !== Pe ? Pe : function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Ne = [
          ["calm", 50],
          ["warm", ot],
          ["hot", St]
        ];
        for (const [Me, qe] of Ne)
          if (ee < qe + (Me === Pe ? 3 : 0)) return Me;
        return "alarm"
      }(ee.baf2RxHeat)
    }
    const it = 120;

    function Ot(ee) {
      const Pe = ee.baf2RxState;
      if ("running" === Pe && ee.baf2RxHeat > St) return {
        label: `${ft}rxState_tooHot`,
        tone: "bad",
        fix: `${ft}rxFix_tooHot`
      };
      switch (Pe) {
        case "running":
          return {
            label: `${ft}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${ft}rxState_idle`, tone: "off", fix: `${ft}rxFix_idle`
          };
        case "scram":
          return {
            label: `${ft}rxState_scram`, tone: "off", fix: ee.baf2RxHeat < Kt ? `${ft}rxFix_scramCool` : `${ft}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${ft}rxState_${Pe}`, tone: "off", fix: `${ft}rxFix_${Pe}`
          };
        case "melted":
          return {
            label: `${ft}rxState_melted`, tone: "bad", fix: `${ft}rxFix_melted`
          };
        default:
          return {
            label: `${ft}rxState_${Pe}`, tone: "warn", fix: `${ft}rxFix_${Pe}`
          }
      }
    }

    function ct(ee) {
      const [Pe, Ne, Me] = ee.baf2RxStats;
      return {
        fuelHeat: Pe,
        cooling: Ne * (ee.baf2RxCryo ? Math.max(1, Gt(ee.baf2RxWater / 100)) : 1),
        size: Me
      }
    }

    function bt(ee) {
      var Pe;
      const Ne = "idle" === ee.baf2RxState || "running" === ee.baf2RxState && ee.baf2RxHeat <= St || "scram" === ee.baf2RxState && ee.baf2RxHeat < Kt;
      if (0 === (ee.baf2RxFlags & ge) || !ee.baf2RxFormed || !Ne) return null;
      const {
        fuelHeat: Me,
        cooling: qe,
        size: ye
      } = ct(ee), Ye = Math.min(Me, qe, ye), te = Tt({
        fuelHeat: Me,
        cooling: qe,
        size: ye
      }), le = "cooling" === te && !0 === ee.baf2RxCryoOpen && !ee.baf2RxCryo, se = null !== (Pe = ee.baf2RxCells) && void 0 !== Pe ? Pe : "", Qe = ("fuel" === te || "cooling" === te && !0 === ee.baf2RxCryo) && se.length > 0 && !se.includes(String(0)), xe = le ? "Cryo" : "scram" === ee.baf2RxState ? "Off" : "";
      return Ye < 12e3 ? {
        key: `${ft}rxGrow_${Qe?"full":te}${xe}`,
        amount: Ye
      } : null
    }

    function el(ee, Pe) {
      return ee[0] === Pe[0] && ee[1] === Pe[1] && ee[2] === Pe[2]
    }

    function Pl(ee) {
      return [...ee].sort(((ee, Pe) => Number(Pe[2] < Pe[1]) - Number(ee[2] < ee[1])))
    }

    function Nl(ee, Pe) {
      return Pe.some((Pe => {
        let [Ne, Me] = Pe;
        return !(Me <= 0) && ["edge", "cap", "wall", "inside"].some((Pe => Ne === iN(ee, Pe)))
      }))
    }

    function Ml(ee, Pe, Ne) {
      const Me = ee.baf2RxFuel - ee.baf2RxPu > 0 ? Ne : 0;
      return {
        full: ee.baf2RxWaste > Pe - 3,
        fullInS: Me > 0 ? Math.max(0, Pe - ee.baf2RxWaste) / Me : null
      }
    }
    const ql = {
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

    function yl(ee) {
      return Yl[ee]
    }
    const Yl = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function tl(ee) {
      let [Pe, Ne, Me] = ee;
      return Math.ceil(Dt(Pe, Ne, Me) * yP.p)
    }

    function ll(ee, Pe) {
      return "battery" === ee ? Pe[0] * Pe[1] * Pe[2] : function(ee) {
        let [Pe, Ne, Me] = ee;
        return Pe * Ne * Me - Math.max(0, Pe - 2) * Math.max(0, Ne - 2) * Math.max(0, Me - 2)
      }(Pe) - 1
    }

    function sl(ee) {
      const Pe = Math.max(0, ee);
      if (Pe < 10) return String(Math.round(10 * Pe) / 10);
      if (Pe < 1e4) return Math.round(Pe).toLocaleString("en-US");
      if (Pe < 1e6) return `${Pe<1e5?(Math.floor(Pe/100)/10).toFixed(1):Math.floor(Pe/1e3)}k`;
      const Ne = Pe / 1e6;
      return `${Ne<10?(Math.floor(100*Ne)/100).toFixed(2):Ne<100?(Math.floor(10*Ne)/10).toFixed(1):Math.floor(Ne)}M`
    }

    function Ql(ee) {
      return ee <= 0 ? "0" : ee >= 10 ? String(Math.round(ee)) : ee.toFixed(ee >= 1 ? 1 : 2)
    }

    function xl(ee) {
      const Pe = gN(ee, 0),
        Ne = gN(ee, wN(ee) - 1);
      return {
        lo: [Math.min(Pe[0], Ne[0]), Math.min(Pe[1], Ne[1]), Math.min(Pe[2], Ne[2])],
        hi: [Math.max(Pe[0], Ne[0]) + 1, Math.max(Pe[1], Ne[1]) + 1, Math.max(Pe[2], Ne[2]) + 1]
      }
    }
    const Rl = "buildAFactory2Game:",
      Ll = [`${Rl}colNorth`, `${Rl}colEast`, `${Rl}colSouth`, `${Rl}colWest`];

    function ml(ee) {
      return function(ee) {
        if (!Number.isFinite(ee)) return "";
        const Pe = Math.max(1, Math.round(ee));
        if (Pe < 60) return `${Pe}s`;
        const Ne = Pe % 60;
        return 0 === Ne ? Pe / 60 + "m" : `${Math.floor(Pe/60)}m ${Ne}s`
      }(function(ee) {
        const Pe = ON.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ee))];
        return Pe > 0 ? ON.NOVA_FOCUS / Pe : 1 / 0
      }(ee))
    }

    function hl(ee) {
      const Pe = Math.abs(Math.round(ee));
      return Pe < 1e3 ? Math.round(ee).toLocaleString("en-US") : Pe < 1e6 ? `${Pe<1e5?(ee/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ee/1e3)}k` : `${(ee/1e6).toFixed(Pe<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function ul(ee, Pe, Ne) {
      if (NM(Pe) >= 0) {
        const Pe = function(ee, Pe) {
          return ee.find((ee => {
            let {
              focus: Ne
            } = ee;
            return Ne[0] === Pe[0] && Ne[2] === Pe[2] && (Pe[1] === Ne[1] || Pe[1] === Ne[1] - 1)
          }))
        }(ee, Ne);
        if (!Pe) return null;
        const qe = function(ee) {
          let Pe = 0,
            Ne = 0;
          for (let Me = 0; Me < 4; Me++) Pe += ee.laser[Me] ? 1 : 0, Ne += ee.live[Me] ? 1 : 0;
          return {
            lasers: Pe,
            live: Ne,
            focusPerS: ON.FOCUS_BY_LASERS[Ne],
            drawPerS: ON.LASER_DRAW * Ne
          }
        }({
          laser: Pe.lasers,
          live: Pe.live
        });
        if (0 === qe.lasers || "noLasers" === Pe.state) return {
          key: `${Rl}lookColNoLasers`
        };
        if (0 === qe.live) return {
          key: `${Rl}lookColOff_blocked`
        };
        if (!(Pe.on && qe.live > 0) && ("running" !== (Me = Pe.state) && "slowed" !== Me)) return {
          key: `${Rl}lookColOff_${Pe.state}`
        };
        if (qe.live < qe.lasers) return {
          key: `${Rl}lookColLasersSome`,
          params: {
            lasers: String(qe.lasers),
            live: String(qe.live)
          }
        };
        const ye = Pe.open.filter(Boolean).length;
        return ye < 4 ? {
          key: `${Rl}lookColLasersSpots`,
          params: {
            live: String(qe.live),
            spots: String(ye),
            time: ml(qe.live)
          }
        } : {
          key: `${Rl}lookColLasers`,
          params: {
            live: String(qe.live),
            time: ml(qe.live)
          }
        }
      }
      var Me;
      if (!MM(Pe)) return null;
      const qe = function(ee, Pe) {
        for (const Ne of ee) {
          const ee = tM(Ne.focus, [Pe[0], Pe[1], Pe[2]]);
          if (ee && ee.sl === ON.LASER_D && Ne.lasers[ee.dir]) return {
            entry: Ne,
            dir: ee.dir
          }
        }
        return null
      }(ee, Ne);
      if (!qe) return {
        key: `${Rl}lookLaserNoCollider`
      };
      const {
        entry: ye,
        dir: Ye
      } = qe;
      return ye.open[Ye] ? ye.live[Ye] ? {
        key: ye.on ? `${Rl}lookLaserFiring` : `${Rl}lookLaserReady`
      } : {
        key: `${Rl}lookLaserBlocked`
      } : {
        key: `${Rl}lookLaserClosed`
      }
    }

    function Hl(ee, Pe) {
      const Ne = [];
      for (let Me = 1; Me < ON.LASER_D; Me++) ee & 1 << Pe * (ON.LASER_D - 1) + Me - 1 && Ne.push(Me);
      return Ne
    }
    const Xl = {
      firing: `${Rl}colSlotFiring`,
      ready: `${Rl}colSlotReady`,
      blocked: `${Rl}colSlotBlocked`,
      empty: `${Rl}colSlotEmpty`,
      closed: `${Rl}colSlotClosed`
    };

    function dl(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const ye = sP(ee),
        Ye = sP(Pe),
        te = sP(Ne),
        le = te.filter(Boolean).length,
        se = ye.filter(Boolean).length,
        Qe = [0, 1, 2, 3].map((ee => Ye[ee] ? ye[ee] ? te[ee] ? Me ? "firing" : "ready" : "blocked" : (ee => Hl(qe, ee).length > 0)(ee) ? "blocked" : "empty" : "closed")),
        xe = Qe.indexOf("blocked"),
        Re = xe < 0 && se > 0 ? Qe.indexOf("empty") : -1;
      return Qe.map(((ee, Pe) => {
        const Ne = Pe === xe ? {
          key: `${Rl}colSlotClear`
        } : Pe === Re ? {
          key: `${Rl}colSlotAdd`,
          params: {
            time: ml(Math.min(4, le + 1))
          }
        } : null;
        return {
          dir: Pe,
          tone: ee,
          title: {
            key: "blocked" !== ee || ye[Pe] ? Xl[ee] : `${Rl}colSlotGap`,
            keys: {
              dir: Ll[Pe]
            }
          },
          hint: Ne
        }
      }))
    }

    function Vl(ee) {
      var Pe;
      return "noPower" === ee.baf2ColState && ee.baf2ColRxState ? Ot({
        baf2RxState: ee.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Pe = ee.baf2ColRxHeat) && void 0 !== Pe ? Pe : 0
      }) : null
    }

    function Fl(ee) {
      const Pe = sP(ee.baf2ColSpots).filter(Boolean).length,
        Ne = sP(ee.baf2ColLive);
      let Me = 0,
        qe = 0;
      return sP(ee.baf2ColLasers).forEach(((ee, Pe) => {
        ee && (Me++, qe += Ne[Pe] ? 0 : 1)
      })), qe > 0 ? {
        key: `${Rl}colSubSome`,
        params: {
          blocked: String(qe),
          lasers: String(Me)
        }
      } : Pe < 4 ? {
        key: `${Rl}colSubSpots`,
        params: {
          lasers: String(Me),
          spots: String(Pe)
        }
      } : {
        key: `${Rl}colSub`,
        params: {
          lasers: String(Me)
        }
      }
    }

    function Sl(ee) {
      const Pe = Vl(ee);
      if ("idle" === ee.baf2ColRxState && Pe) return {
        key: `${Rl}colState_noPowerIdle`
      };
      if (Pe) return {
        key: `${Rl}colState_noPowerReactor`,
        keys: {
          state: Pe.label
        }
      };
      if ("noInput" !== ee.baf2ColState) return {
        key: `${Rl}colState_${ee.baf2ColState}`
      };
      const Ne = String(Math.max(0, ON.NOVA_SA - ee.baf2ColSa)),
        Me = String(Math.max(0, ON.NOVA_GD - ee.baf2ColGd));
      return "0" !== Ne && "0" !== Me ? {
        key: `${Rl}colState_noInput`,
        params: {
          sa: Ne,
          gd: Me
        }
      } : "0" !== Ne ? {
        key: `${Rl}colState_noStarAlloy`,
        params: {
          sa: Ne
        }
      } : "0" !== Me ? {
        key: `${Rl}colState_noGlowDust`,
        params: {
          gd: Me
        }
      } : {
        key: `${Rl}colState_running`
      }
    }

    function Zl(ee) {
      return ee.baf2ColP < 0 ? `${Rl}colNext` : function(ee) {
        const Pe = ee.baf2ColState;
        return ee.baf2ColP >= 0 && ("blocked" === Pe || "noLasers" === Pe || "noPower" === Pe)
      }(ee) ? `${Rl}colStalled` : null === jl(ee) ? `${Rl}colMaking` : `${Rl}colNovaIn`
    }

    function jl(ee) {
      if (ee.baf2ColP < 0 || ee.baf2ColWant <= 0) return null;
      const Pe = ee.baf2ColFocusPerS * Math.min(1, ee.baf2ColDraw / ee.baf2ColWant);
      return Pe > 0 ? Math.max(0, ON.NOVA_FOCUS - ee.baf2ColP) / Pe : null
    }

    function Kl(ee, Pe) {
      const Ne = [];
      for (let Me = 1; Me <= 3; Me++) {
        const qe = [ee[0], ee[1] - Me, ee[2]];
        if (!Pe(qe)) return Ne;
        Ne.push(qe)
      }
      return []
    }

    function zl(ee, Pe) {
      const Ne = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Me = 0; Me < 4; Me++) {
        const qe = Me,
          ye = YM(ee.focus, qe, ON.LASER_D);
        if (ee.lasers[Me] || !ee.open[Me] || !Pe(ye)) continue;
        const Ye = [];
        for (let Ne = 1; Ne < ON.LASER_D; Ne++) {
          const Me = YM(ee.focus, qe, Ne);
          Pe(Me) || Ye.push(Me)
        }
        Ne.supports.push(...Kl(ye, Pe)), 0 === Ye.length ? Ne.free.push(ye) : (Ne.blocked.push(ye), Ne.gaps.push(...Ye))
      }
      return Ne
    }
    const Wl = ON.LASER_D - .25,
      kl = 4,
      Dl = 2,
      Jl = 16;
    const vl = {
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
        blendMode: Lt.i.Standard,
        soft: !0
      },
      pl = {
        green: vl,
        pink: {
          ...vl,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Al(ee, Pe) {
      const Ne = {
        ...Pe.params
      };
      for (const [qe, ye] of Object.entries(null !== (Me = Pe.keys) && void 0 !== Me ? Me : {})) {
        var Me;
        Ne[qe] = ee(ye)
      }
      return Ne
    }
    const nl = "buildAFactory2Game:",
      Ul = 2 * ON.LASER_D + 1,
      wl = ON.LASER_D;

    function El(ee) {
      return ee(`${nl}colFocusTip`, {
        need: hl(ON.NOVA_FOCUS)
      })
    }

    function Tl(ee, Pe) {
      return ee(Pe.key, Al(ee, Pe))
    }

    function ol(ee) {
      const Pe = ee.getStatus();
      return {
        status: Pe,
        entry: Pe ? ee.entryAtRoot(Pe.baf2ColAt) : void 0
      }
    }

    function gl(ee, Pe) {
      return {
        left: 100 * (wl + ee) / Ul + "%",
        top: 100 * (wl + Pe) / Ul + "%"
      }
    }

    function Gl(ee) {
      let {
        status: Pe,
        entry: Ne
      } = ee;
      const Me = sP(Pe.baf2ColLasers),
        qe = sP(Pe.baf2ColSpots),
        ye = sP(Pe.baf2ColLive),
        Ye = !0 === (null === Ne || void 0 === Ne ? void 0 : Ne.on),
        te = ON.LASER_D,
        le = [];
      for (let Le = 0; Le < 4; Le++) {
        const [ee, , Pe] = yM[Le];
        if (ye[Le]) {
          const Ne = 100 * (te - 1) / Ul,
            Me = ee + Pe > 0 ? 100 * (wl + 1) / Ul : 100 * (wl - (te - 1)) / Ul,
            qe = 100 * (wl + .35) / Ul,
            ye = 30 / Ul,
            se = 0 !== ee ? {
              left: `${Me}%`,
              width: `${Ne}%`,
              top: `${qe}%`,
              height: `${ye}%`
            } : {
              top: `${Me}%`,
              height: `${Ne}%`,
              left: `${qe}%`,
              width: `${ye}%`
            };
          le.push((0, sy.jsx)("i", {
            className: sq()("Baf2ColDiagramBeam", {
              Off: !Ye
            }),
            style: se
          }, `beam${Le}`))
        }
        const Ne = Me[Le] ? "Baf2ColDiagramLaser" : qe[Le] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        le.push((0, sy.jsx)("i", {
          className: Ne,
          style: gl(ee * te, Pe * te)
        }, `spot${Le}`))
      }
      for (let Le = 0; Le < 4; Le++) {
        if (Me[Le] || !qe[Le]) continue;
        const [ee, , Ne] = yM[Le];
        for (const Me of Hl(null !== (se = Pe.baf2ColGaps) && void 0 !== se ? se : 0, Le)) {
          var se;
          le.push((0, sy.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: gl(ee * Me, Ne * Me)
          }, `gap${Le},${Me}`))
        }
      }
      for (const [Le, , me] of null !== (Qe = null === Ne || void 0 === Ne ? void 0 : Ne.blockers) && void 0 !== Qe ? Qe : []) {
        var Qe, xe, Re;
        const ee = Le - (null !== (xe = null === Ne || void 0 === Ne ? void 0 : Ne.focus[0]) && void 0 !== xe ? xe : 0),
          Pe = me - (null !== (Re = null === Ne || void 0 === Ne ? void 0 : Ne.focus[2]) && void 0 !== Re ? Re : 0);
        le.push((0, sy.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: gl(ee, Pe)
        }, `block${ee},${Pe}`))
      }
      return (0, sy.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [le, (0, sy.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function rl(ee) {
      let {
        status: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), Me = sP(Pe.baf2ColLive).filter(Boolean).length;
      return (0, sy.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, sy.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: El(Ne),
          children: Ne(`${nl}colLadder`)
        }), (0, sy.jsx)("ul", {
          children: [1, 2, 3, 4].map((ee => (0, sy.jsx)("li", {
            className: sq()({
              On: ee === Me
            }),
            children: Ne(`${nl}colLadderChip`, {
              lasers: String(ee),
              time: ml(ee)
            })
          }, ee)))
        })]
      })
    }

    function Bl(ee) {
      let {
        item: Pe,
        held: Ne,
        need: Me,
        cap: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), Ye = Math.min(Ne, Me);
      return (0, sy.jsxs)("li", {
        className: sq()("Baf2ColTile", {
          Short: Ne < Me
        }),
        children: [(0, sy.jsx)(Cl, {
          item: Pe
        }), (0, sy.jsx)("b", {
          className: "Baf2ColTileValue",
          children: ye(`${nl}colOutOf`, {
            amount: String(Ye),
            cap: String(Me)
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, sy.jsx)("i", {
            style: {
              width: 100 * Ye / Me + "%"
            }
          })
        }), Ne > Me && (0, sy.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: ye(`${nl}colIntakeHeld`, {
            amount: String(Ne),
            cap: String(qe)
          })
        })]
      })
    }

    function Cl(ee) {
      let {
        item: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)();
      return (0, sy.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, sy.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Gq.f)(Ne, Pe)
        })]
      })
    }

    function fl(ee) {
      switch (ee.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Il(ee) {
      var Pe, Ne, qe;
      let {
        store: ye,
        close: Ye
      } = ee;
      const {
        t: te
      } = (0, Lq.D)(), le = XY(), {
        status: se,
        entry: Qe
      } = function(ee) {
        const [Pe, Ne] = (0, Me.useState)((() => ol(ee)));
        return (0, Me.useEffect)((() => (Ne(ol(ee)), ee.subscribe((() => {
          Ne(ol(ee))
        })))), [ee]), Pe
      }(ye), [xe, Re] = (0, Me.useState)(null), Le = null === se || void 0 === se ? void 0 : se.baf2ColHold;
      (0, Me.useEffect)((() => {
        Re(null)
      }), [Le]);
      const me = (0, Me.useRef)({
          p: -1,
          n: 0
        }),
        he = null !== (Pe = null === se || void 0 === se ? void 0 : se.baf2ColP) && void 0 !== Pe ? Pe : -1;
      he < me.current.p && me.current.n++, me.current.p = he;
      const ue = (0, Me.useRef)(null),
        [He] = (0, Me.useState)((() => {
          return (ee = ye.heldAtOpen()) === bN || ee === eM ? {
            key: `${Rl}colBeltItIn`,
            item: ee
          } : null;
          var ee
        }));
      if (!se) return null;
      const Xe = se.baf2ColMember,
        de = se.baf2ColP >= 0,
        Ve = function(ee, Pe) {
          if (ee.baf2ColP >= 0 && ee.baf2ColDraw > 0) {
            const Pe = ee.baf2ColWant > 0 ? Math.min(1, ee.baf2ColDraw / ee.baf2ColWant) : 0;
            return {
              focus: ee.baf2ColFocusPerS * Pe,
              draw: ee.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ee.baf2ColState && Pe && Pe.draw > 0 ? {
            ...Pe,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(se, ue.current);
      ue.current = Ve.draw > 0 ? Ve : null;
      const Fe = "slowed" === se.baf2ColState || "noPower" === se.baf2ColState,
        Se = jl(se),
        Ze = null !== xe && void 0 !== xe ? xe : se.baf2ColHold,
        je = function(ee) {
          var Pe, Ne;
          return "idle" === ee.baf2ColRxState ? null : null !== (Pe = null === (Ne = Vl(ee)) || void 0 === Ne ? void 0 : Ne.fix) && void 0 !== Pe ? Pe : null
        }(se),
        Ke = null === je && null === He ? function(ee) {
          var Pe;
          const Ne = ee.baf2ColSentTo;
          if (!Ne) return null;
          const Me = null !== (Pe = ee.baf2ColSentHeld) && void 0 !== Pe ? Pe : null;
          return {
            key: null === Me ? `${Rl}colNovaSentToMachine` : `${Rl}colNovaSentTo`,
            target: Ne,
            held: Me
          }
        }(se) : null,
        ze = de ? te(`${nl}colFocusOf`, {
          focus: hl(se.baf2ColP),
          need: hl(ON.NOVA_FOCUS)
        }) : null;
      return (0, sy.jsx)(yY.c, {
        close: Ye,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, sy.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, sy.jsx)(hq.c, {
                  itemName: cN,
                  amount: 0
                })
              }), (0, sy.jsxs)("div", {
                children: [(0, sy.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Gq.f)(te, cN)
                }), (0, sy.jsx)("p", {
                  children: Tl(te, Fl(se))
                })]
              })]
            }), (0, sy.jsx)(YY.l, {
              onClick: Ye
            })]
          }), (0, sy.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, sy.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, sy.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, sy.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: te(Zl(se), {
                    time: null === Se ? "" : ty(te, Se)
                  })
                }), (0, sy.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, sy.jsx)("i", {
                    style: {
                      width: (de ? 100 * se.baf2ColP / ON.NOVA_FOCUS : 0) + "%"
                    }
                  }, me.current.n)
                }), (0, sy.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, sy.jsxs)("span", {
                    title: El(te),
                    children: [(0, sy.jsx)("b", {
                      children: hl(Ve.focus)
                    }), " ", te(`${nl}colFocusPerS`)]
                  }), (0, sy.jsxs)("span", {
                    className: sq()("Baf2ColDraw", {
                      Short: Fe
                    }),
                    children: [(0, sy.jsx)(mq.b, {
                      name: "bolt"
                    }), Fe ? te(`${nl}colDrawOf`, {
                      draw: hl(se.baf2ColDraw),
                      want: hl(se.baf2ColWant)
                    }) : te(`${nl}colPowerPerS`, {
                      rate: hl(Ve.draw)
                    })]
                  }), null !== ze && (0, sy.jsx)("span", {
                    className: "Soft",
                    children: ze
                  })]
                })]
              }), (0, sy.jsx)("p", {
                className: sq()("Baf2ColState", fl(se)),
                children: Tl(te, Sl(se))
              }), null !== je && (0, sy.jsx)("p", {
                className: "Baf2ColStateFix",
                children: te(je)
              }), null === je && null !== He && (0, sy.jsx)("p", {
                className: "Baf2ColStateFix",
                children: te(He.key, {
                  item: (0, Gq.f)(te, He.item)
                })
              }), Ke && (0, sy.jsx)("p", {
                className: "Baf2ColStateFix",
                children: te(Ke.key, {
                  target: (0, Gq.f)(te, Ke.target),
                  amount: String(null !== (Ne = Ke.held) && void 0 !== Ne ? Ne : 0)
                })
              }), (0, sy.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, sy.jsx)(Bl, {
                  item: bN,
                  held: se.baf2ColSa,
                  need: ON.NOVA_SA,
                  cap: ON.SA_CAP
                }), (0, sy.jsx)(Bl, {
                  item: eM,
                  held: se.baf2ColGd,
                  need: ON.NOVA_GD,
                  cap: ON.GD_CAP
                }), (0, sy.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, sy.jsx)(Cl, {
                    item: "Nova Matter"
                  }), (0, sy.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: te(`${nl}colNovaHeld`, {
                      amount: String(se.baf2ColOut),
                      cap: String(ON.OUT_CAP)
                    })
                  }), Xe && (0, sy.jsx)(YY.m, {
                    className: "Baf2ColTake",
                    disabled: 0 === se.baf2ColOut,
                    onClick: () => {
                      le.send(xP, {
                        baf2ColAt: se.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: te(`${nl}colTake`)
                  })]
                })]
              }), Xe && (0, sy.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Ze,
                className: sq()("Baf2ColHold", {
                  On: Ze
                }),
                onClick: ee => {
                  ee.detail > 0 && ee.currentTarget.blur(), Re(!Ze), le.send(xP, {
                    baf2ColAt: se.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Ze
                  })
                },
                children: [(0, sy.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, sy.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, sy.jsx)("b", {
                    children: te(`${nl}colHold`)
                  }), (0, sy.jsx)("span", {
                    children: te(`${nl}colHoldNote`)
                  })]
                })]
              })]
            }), (0, sy.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, sy.jsx)(Gl, {
                status: se,
                entry: Qe
              }), (0, sy.jsx)("ul", {
                className: "Baf2ColSlots",
                children: dl(se.baf2ColLasers, se.baf2ColSpots, se.baf2ColLive, Ve.beamsOn, null !== (qe = se.baf2ColGaps) && void 0 !== qe ? qe : 0).map((ee => (0, sy.jsxs)("li", {
                  className: ee.tone,
                  children: [(0, sy.jsx)("b", {
                    children: Tl(te, ee.title)
                  }), null !== ee.hint && (0, sy.jsx)("span", {
                    children: Tl(te, ee.hint)
                  })]
                }, ee.dir)))
              }), (0, sy.jsx)(rl, {
                status: se
              })]
            })]
          })]
        })
      })
    }
    const il = "buildAFactory2Game:",
      Ol = 36e5,
      cl = 864e5;

    function al(ee, Pe, Ne) {
      return Math.max(0, Math.ceil((ee + Pe - Math.max(Ne, ee)) / 1e3))
    }

    function bl(ee) {
      return ee.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function es(ee) {
      return "Homestead" === ee
    }

    function Ps(ee) {
      return function(ee) {
        let Pe = 0;
        for (const Ne of ee) {
          const ee = /^Island ([1-9]\d{0,5})$/.exec(Ne);
          ee && (Pe = Math.max(Pe, Number(ee[1])))
        }
        return `Island ${Pe+1}`
      }(ee.map((ee => ee.baf2IslandName)))
    }

    function Ns(ee, Pe) {
      return function(ee) {
        return `${il}islandsBlocked${ee[0].toUpperCase()}${ee.slice(1)}`
      }("degraded" === ee && 0 === Pe ? "stuck" : ee)
    }

    function Ms(ee) {
      return ee.filter((ee => {
        var Pe;
        return !ee.baf2IslandActive && void 0 === ee.baf2IslandUnreadable && void 0 === (null === (Pe = ee.baf2IslandCoop) || void 0 === Pe ? void 0 : Pe.baf2CoopState)
      })).length
    }

    function qs(ee) {
      return "coopMoving" === ee || "coopUnreachable" === ee
    }

    function ys(ee, Pe) {
      const Ne = Pe > 0;
      return {
        change: null === ee && !Ne,
        switch: (null === ee || "degraded" === ee || qs(ee)) && !Ne,
        rename: "loading" !== ee && "degraded" !== ee && "stuck" !== ee
      }
    }

    function Ys(ee, Pe) {
      return void 0 === ee || "corrupt" === ee && Pe
    }
    const ts = Fq.e + 15e3;

    function ls(ee, Pe, Ne) {
      if (null !== ee && void 0 !== ee && ee.untilGone) {
        var Me;
        return !("dismiss" === ee.untilGone && void 0 === (null === (Me = Pe.baf2IslandCoop) || void 0 === Me ? void 0 : Me.baf2CoopState)) && Ne - ee.atMs < ts
      }
      return void 0 !== ee && Ne - ee.atMs < Fq.e && Pe.baf2IslandName === ee.from
    }

    function ss(ee) {
      return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.core : "islands" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.backToCore : void 0
    }

    function Qs(ee) {
      return `\0${ee}\0`
    }

    function xs(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Me = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const ye of Object.keys(Ne)) Me[ye] = Qs(ye);
      let qe = Object.keys(Me).length > 0 ? ee(Pe, Me) : ee(Pe);
      for (const [ye, Ye] of Object.entries(Ne)) qe = qe.split(Qs(ye)).join(Ye);
      return qe
    }

    function Rs(ee, Pe) {
      return ee ? Pe ? "enabled" : "disabled" : "hidden"
    }
    const Ls = {
      removed: `${il}islandsCoopRemoved`,
      deleted: `${il}islandsCoopDeleted`,
      notReady: `${il}islandsCoopNotReady`,
      gone: `${il}islandsCoopGone`
    };

    function ms(ee) {
      var Pe;
      return "member" !== (null === (Pe = ee.baf2IslandCoop) || void 0 === Pe ? void 0 : Pe.baf2CoopRole) && "newer" !== ee.baf2IslandUnreadable
    }

    function hs(ee, Pe, Ne, Me, qe, ye) {
      const Ye = ee.baf2IslandActive,
        te = ee.baf2IslandUnreadable,
        le = ee.baf2IslandCoop,
        se = function(ee, Pe, Ne) {
          return {
            switch: ee.switch && void 0 === Pe,
            delete: ee.change && Ys(Pe, Ne)
          }
        }(Pe, te, Me),
        Qe = Ye && void 0 !== le && void 0 === le.baf2CoopState && "coopUnreachable" === ye,
        xe = {
          switch: Rs((!Ye || Qe) && void 0 === te, Qe || se.switch),
          switchLabel: Qe ? "tryAgain" : "switch",
          rename: Rs(!0, Pe.rename),
          delete: Rs(!Ye, se.delete),
          deleteWaits: !Ye && Ys(te, Me),
          people: Rs(void 0 !== ee.baf2IslandInvitable || qe && Ye && void 0 === te && void 0 === le, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Re = !Ye && se.delete;
      if (void 0 === le) return Ne ? {
        ...xe,
        delete: Rs(!Ye, !1),
        deleteWaits: !1,
        note: Re ? {
          key: `${il}islandsCoopKeepOwn`
        } : null
      } : xe;
      const Le = le.baf2CoopState,
        me = le.baf2CoopMembers.length > 1,
        he = {
          ...xe,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Le && "member" === le.baf2CoopRole) return {
        ...he,
        dismiss: Rs(!0, Pe.rename),
        note: {
          key: Ls[Le],
          names: {
            owner: le.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Le) {
        let ee = {
          key: `${il}islandsCoopOwnLost`
        };
        return Re && me ? ee = {
          key: `${il}islandsCoopDeleteMembers`
        } : Re && Ne && (ee = {
          key: `${il}islandsCoopKeepOwn`
        }), {
          ...he,
          delete: Rs(!Ye, se.delete && !me && !Ne),
          deleteWaits: xe.deleteWaits && !me && !Ne,
          note: ee
        }
      }
      if ("member" === le.baf2CoopRole) return {
        ...xe,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Rs(!0, Ye ? Pe.switch : Pe.rename)
      };
      const ue = le.baf2CoopManageHere;
      let He = null;
      var Xe;
      ue || Ye ? Re && me ? He = {
        key: `${il}islandsCoopDeleteMembers`
      } : Re && Ne && (He = {
        key: `${il}islandsCoopKeepOwn`
      }) : He = {
        key: null !== (Xe = le.baf2CoopLeft) && void 0 !== Xe && Xe.length ? `${il}islandsCoopManageThereClaim` : `${il}islandsCoopManageThere`
      };
      return {
        ...xe,
        rename: Rs(!0, Pe.rename && ue),
        delete: Rs(!Ye, se.delete && !me && !Ne),
        deleteWaits: xe.deleteWaits && !me && !Ne,
        people: "enabled",
        peopleLabel: "players",
        unshare: Rs(ue && Ye && !me, Pe.change),
        remove: ue,
        note: He
      }
    }

    function us(ee) {
      var Pe;
      const Ne = ee.baf2IslandCoop;
      if ("owner" !== (null === Ne || void 0 === Ne ? void 0 : Ne.baf2CoopRole) || void 0 !== Ne.baf2CoopState || null === (Pe = Ne.baf2CoopLeft) || void 0 === Pe || !Pe.length) return null;
      const Me = ee.baf2IslandActive && Ne.baf2CoopManageHere;
      return {
        left: Ne.baf2CoopLeft,
        claim: Me,
        goThere: !Me && Ne.baf2CoopManageHere
      }
    }

    function Hs(ee) {
      return ee.baf2CoopMembers.length >= ee.baf2CoopMax
    }

    function Xs(ee, Pe, Ne) {
      return void 0 !== ee && Pe < ee.answer && Ne - ee.atMs < Fq.e
    }
    const ds = "buildAFactory2Game:";

    function Vs(ee, Pe) {
      return {
        onKeyDown: Ne => {
          Ne.stopPropagation(), Ne.nativeEvent.isComposing || 229 === Ne.nativeEvent.keyCode || ("Enter" === Ne.key ? (Ne.preventDefault(), ee()) : "Escape" === Ne.key && (Ne.preventDefault(), Pe()))
        }
      }
    }

    function Fs(ee) {
      return {
        onKeyDown: Pe => {
          "Escape" !== Pe.key || Pe.nativeEvent.isComposing || (Pe.preventDefault(), Pe.stopPropagation(), ee())
        }
      }
    }

    function Ss(ee) {
      ee.currentTarget.select()
    }

    function Zs(ee, Pe) {
      (0, Me.useEffect)((() => {
        var Ne;
        ee && (null === (Ne = Pe.current) || void 0 === Ne || Ne.scrollIntoView({
          block: "nearest"
        }))
      }), [ee, Pe])
    }

    function Ks(ee) {
      const [Pe, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        const Pe = document.querySelector(".UiRequests"),
          Me = ee.current;
        if (!Pe || !Me || "undefined" === typeof ResizeObserver) return;
        const qe = () => {
          const ee = Pe.getBoundingClientRect(),
            qe = Me.getBoundingClientRect(),
            ye = Me.parentElement,
            Ye = ye && parseFloat(getComputedStyle(ye).paddingTop) || 0,
            te = function(ee, Pe, Ne, Me) {
              if (!ee || ee.height <= 0 || ee.right <= Pe.left || ee.left >= Pe.right) return null;
              const qe = Math.max(Me, ee.bottom + 8);
              return {
                marginTop: Math.round(qe - Me),
                maxHeight: Math.max(0, Math.floor(Ne - qe - Me))
              }
            }(ee, qe, window.innerHeight, Ye);
          Ne((ee => (null === ee || void 0 === ee ? void 0 : ee.marginTop) === (null === te || void 0 === te ? void 0 : te.marginTop) && (null === ee || void 0 === ee ? void 0 : ee.maxHeight) === (null === te || void 0 === te ? void 0 : te.maxHeight) ? ee : te))
        };
        qe();
        const ye = new ResizeObserver(qe);
        return ye.observe(Pe), window.addEventListener("resize", qe), () => {
          ye.disconnect(), window.removeEventListener("resize", qe)
        }
      }), [ee]), Pe
    }

    function zs() {
      (0, Me.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Ws(ee) {
      (0, Me.useEffect)((() => {
        var Pe;
        null === (Pe = ee.current) || void 0 === Pe || Pe.focus()
      }), [ee])
    }

    function ks(ee) {
      const [Pe, Ne] = (0, Me.useState)(Date.now);
      return (0, Me.useEffect)((() => {
        const Pe = window.setInterval((() => {
          Ne(Date.now())
        }), ee);
        return () => {
          window.clearInterval(Pe)
        }
      }), [ee]), Pe
    }

    function Ds(ee) {
      let {
        tier: Pe,
        t: Ne
      } = ee;
      const {
        kind: Me,
        short: qe
      } = ue(Pe), ye = Le(Pe, me), Ye = Ne(`${ds}${ye.key}`, {
        ...ye.params,
        name: Ne(`${ds}${He(Pe).nameKey}`)
      });
      return (0, sy.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, sy.jsx)("span", {
          className: sq()("Baf2IslandTierPip", {
            Stage: "tier" !== Me
          }),
          "aria-hidden": "true",
          children: qe
        }), Ye]
      })
    }

    function vs(ee) {
      let {
        note: Pe,
        className: Ne,
        t: Me
      } = ee;
      return (0, sy.jsx)("p", {
        className: sq()("Baf2IslandNote", Ne),
        children: xs(Me, Pe.key, Pe.names, Pe.params)
      })
    }
    const ps = "buildAFactory2Game:";

    function As(ee) {
      let {
        message: Pe,
        arrivedAtMs: Ne,
        close: qe,
        leave: ye
      } = ee;
      const Ye = XY(),
        {
          t: te
        } = (0, Lq.D)(),
        le = ks(1e3),
        se = (0, Me.useRef)(null);
      zs(), (0, Me.useEffect)((() => {
        var ee;
        null === (ee = se.current) || void 0 === ee || ee.focus()
      }), []);
      const Qe = al(Ne, Pe.baf2TransferInMs, le),
        xe = Ne + Pe.baf2TransferInMs - 1e3,
        [Re, Le] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        const ee = window.setTimeout((() => {
          Le(xe)
        }), Math.max(0, xe - Date.now()));
        return () => {
          window.clearTimeout(ee)
        }
      }), [xe]);
      const me = Re === xe || le >= xe,
        he = Pe.baf2TransferIsland,
        ue = Pe.baf2TransferOwner;
      return (0, sy.jsx)(yY.c, {
        close: qe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, sy.jsxs)("section", {
          ref: se,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === ue ? xs(te, `${ps}islandsTransferOwn`, {
                  island: he
                }) : xs(te, `${ps}islandsTransfer`, {
                  island: he,
                  owner: ue
                })
              }), (0, sy.jsx)("p", {
                children: me ? te(`${ps}islandsTransferNow`) : te(`${ps}islandsTransferIn`, {
                  time: ty(te, Qe)
                })
              })]
            }), (0, sy.jsx)(YY.l, {
              ariaLabel: te(`${ps}islandsClose`),
              onClick: qe
            })]
          }), !me && (0, sy.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, sy.jsx)("p", {
              className: "Baf2TransferNote",
              children: te(`${ps}islandsTransferNote`)
            }), (0, sy.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, sy.jsx)(YY.e, {
                onClick: () => {
                  Ye.send(NP, {
                    baf2CoopAction: "stay"
                  }), ye()
                },
                children: te(`${ps}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var ns = Ne(1966),
      Us = Ne(1472),
      ws = Ne.n(Us);
    const Es = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Ts = "buildAFactory2Game:",
      os = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function gs(ee, Pe, Ne) {
      return void 0 === Pe ? Ne : "string" === typeof Pe ? Pe : Array.isArray(Pe) ? Pe.map((Pe => "string" === typeof Pe ? Pe : "translationKey" in Pe ? ee(Pe.translationKey) : "")).join("") : ee(Pe.translationKey)
    }

    function Gs(ee) {
      const Pe = {};
      for (const [Ne, Me] of Object.entries(null !== ee && void 0 !== ee ? ee : {})) Pe[Ne] = Me < 0 ? Yy(Me) : Me.toLocaleString("en-US");
      return Pe
    }

    function rs(ee, Pe) {
      const Ne = Pe ? "touch" : "mouse";
      return {
        use: ee(`${Ts}lookUse_${Ne}`),
        Use: ee(`${Ts}lookUseStart_${Ne}`)
      }
    }
    const Bs = (0, Me.memo)((function(ee) {
      let {
        item: Pe
      } = ee;
      return (0, sy.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, sy.jsx)(hq.c, {
          itemName: Pe,
          amount: 0
        })
      })
    }));

    function Cs(ee) {
      let {
        label: Pe,
        percent: Ne,
        progress: Me
      } = ee;
      return (0, sy.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, sy.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Pe}: ${Me}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ne,
          children: (0, sy.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Ne}%`
            }
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Me
        })]
      })
    }

    function fs(ee) {
      let {
        chips: Pe
      } = ee;
      return (0, sy.jsx)("span", {
        className: "Baf2QuestChips",
        children: Pe.map((ee => {
          let [Pe, Ne, Me] = ee;
          const qe = Ne >= Me;
          return (0, sy.jsxs)("span", {
            className: sq()("Baf2QuestChip", {
              Met: qe
            }),
            children: [(0, sy.jsx)(Bs, {
              item: Pe
            }), (0, sy.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: qe ? `\u2713${Me}` : `${Ne}/${Me}`
            })]
          }, Pe)
        }))
      })
    }

    function Is(ee, Pe) {
      const {
        key: Ne,
        params: Me
      } = Le(Pe, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ee(`${Ts}${Ne}`, {
        ...Me,
        name: ee(`${Ts}${He(Pe).nameKey}`)
      })
    }

    function is(ee) {
      let {
        core: Pe,
        t: Ne
      } = ee;
      const [Me, qe] = Pe, ye = qe > 0 ? Math.floor(100 * Me / qe) : 100;
      return (0, sy.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Ne(`${Ts}questCoreLabel`, {
          have: String(Me),
          need: String(qe)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ye,
        children: [(0, sy.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Ne(`${Ts}questCore`, {
            percent: String(ye)
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, sy.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${ye}%`
            }
          })
        })]
      })
    }

    function Os(ee) {
      let {
        rows: Pe,
        t: Ne
      } = ee;
      const Me = Pe.filter((ee => ee.done)).length;
      return (0, sy.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Ne(`${Ts}questStepsProgress`, {
          done: String(Me),
          total: String(Pe.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Pe.length,
        "aria-valuenow": Me,
        children: Pe.map((ee => (0, sy.jsx)("span", {
          className: sq()("Baf2QuestSegment", {
            Done: ee.done,
            Current: ee.current
          })
        }, ee.id)))
      })
    }
    const cs = (0, Me.memo)(bs, as);

    function as(ee, Pe) {
      const Ne = Ne => ee.view.itemNames[Ne] === Pe.view.itemNames[Ne];
      return ee.t === Pe.t && ee.extra === Pe.extra && (null === ee.row.item || Ne(ee.row.item)) && ee.row.madeFor.every(Ne) && ee.row.also.every(Ne) && ws()(ee.row, Pe.row)
    }

    function bs(ee) {
      let {
        row: Pe,
        view: Ne,
        t: Me,
        extra: qe
      } = ee;
      const {
        isTouchScreen: ye
      } = (0, qq.m)(["isTouchScreen"]), Ye = Pe.item ? function(ee, Pe, Ne) {
        return 1 !== Ne && Es.has(ee) ? Rq(Pe) : null
      }(Pe.key, Pe.item, Pe.total) : null, te = Ye ? Me(Ye) : Pe.item ? gs(Me, Ne.itemNames[Pe.item], Pe.item) : "", le = Pe.also.map((ee => gs(Me, Ne.itemNames[ee], ee))), se = le.join(", "), Qe = function(ee, Pe) {
        var Ne;
        return Pe.length < 2 ? null !== (Ne = Pe[0]) && void 0 !== Ne ? Ne : "" : ee(`${Ts}listAnd`, {
          rest: Pe.slice(0, -1).join(ee(`${Ts}listComma`)),
          last: Pe[Pe.length - 1]
        })
      }(Me, [te, ...le]), xe = Me(`${Ts}${Pe.key}`, {
        ...rs(Me, ye),
        ...Gs(Pe.params),
        item: te,
        also: se,
        itemList: Qe,
        total: String(Pe.total)
      }), [Re, ...Le] = xe.split("\n"), me = Pe.total > 1 && !Pe.done && !Pe.away;
      return (0, sy.jsxs)("li", {
        className: sq()("Baf2QuestStep", {
          Done: Pe.done,
          Current: Pe.current,
          JustFinished: Pe.justFinished,
          Away: Pe.away
        }),
        children: [!Pe.done && null !== Pe.item && (0, sy.jsx)(Bs, {
          item: Pe.item
        }), (Pe.done || null === Pe.item) && (0, sy.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Pe.done ? "\u2713" : "\u25cb"
        }), (0, sy.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, sy.jsx)("strong", {
            children: Re
          }), Le.length > 0 && (0, sy.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Le.join(" ")
          }), !Pe.done && Pe.madeFor.length > 0 && (0, sy.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Me("buildAFactory2Game:questRowFor", {
              items: Pe.madeFor.map((ee => gs(Me, Ne.itemNames[ee], ee))).join(" \u2192 ")
            })
          }), me && (0, sy.jsx)(Cs, {
            label: Re,
            percent: Math.round(100 * Pe.amount / Pe.total),
            progress: `${Pe.amount.toLocaleString("en-US")}/${Pe.total.toLocaleString("en-US")}`
          }), !Pe.done && !Pe.away && Pe.chips && Pe.chips.length > 0 && (0, sy.jsx)(fs, {
            chips: Pe.chips
          }), qe]
        })]
      })
    }
    const eQ = "buildAFactory2Game:",
      PQ = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      NQ = {
        on: `${eQ}tutorialButtonOn`,
        hud: `${eQ}tutorialButtonHud`,
        off: `${eQ}tutorialButtonOff`
      },
      MQ = {
        on: `${eQ}tutorialPickedOn`,
        hud: `${eQ}tutorialPickedHud`,
        off: `${eQ}tutorialPickedOff`
      };
    class qQ {
      constructor(ee, Pe, Ne) {
        this.requests = ee, this.quests = Pe, this.toasts = Ne
      }
      next() {
        const ee = function(ee) {
            return ke[(ke.indexOf(ee) + 1) % ke.length]
          }(this.quests.get().tutorial),
          Pe = this.quests.setTutorial(ee);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ee,
          baf2TutorialSeq: Pe
        }), this.toasts.show({
          baf2ToastText: [(0, Ge.bd)({
            translationKey: MQ[ee]
          }, Ge.x.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function yQ(ee, Pe) {
      let [Ne, Me] = Pe;
      return ee(`${Ts}${Ne}`, Gs(Me))
    }

    function YQ(ee) {
      let [Pe, Ne] = ee;
      return Pe + JSON.stringify(Ne)
    }

    function tQ(ee) {
      let {
        goal: Pe,
        t: Ne
      } = ee;
      return Pe ? (0, sy.jsx)("span", {
        className: "Baf2BookGoal",
        children: Ne(`${Ts}${Pe}`)
      }) : null
    }

    function lQ(ee) {
      let {
        view: Pe,
        t: Ne
      } = ee;
      if (!Pe.name) return null;
      const Me = Dq(Pe.rows);
      return (0, sy.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, sy.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Ne(`${Ts}currentQuest`)
        }), (0, sy.jsx)("strong", {
          className: "Baf2BookTitle",
          children: yQ(Ne, Pe.name)
        }), (0, sy.jsx)(tQ, {
          goal: Pe.goal,
          t: Ne
        }), Me.length > 1 && (0, sy.jsx)(Os, {
          rows: Me,
          t: Ne
        }), (0, sy.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Pe.rows.map((ee => (0, sy.jsx)(cs, {
            row: ee,
            view: Pe,
            t: Ne
          }, ee.id)))
        }), Pe.reward && (0, sy.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Ne(`${Ts}questReward`), (0, sy.jsx)(Bs, {
            item: Pe.reward
          }), gs(Ne, Pe.itemNames[Pe.reward], Pe.reward)]
        })]
      })
    }

    function sQ(ee) {
      let {
        quest: Pe,
        upcoming: Ne,
        t: Me
      } = ee;
      return (0, sy.jsxs)("li", {
        className: sq()("Baf2BookQuest", {
          Done: Pe[3],
          Upcoming: Ne
        }),
        children: [(0, sy.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Pe[3] ? "\u2713" : "\u25cb"
        }), (0, sy.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, sy.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yQ(Me, Pe)
          }), (0, sy.jsx)(tQ, {
            goal: Pe[2],
            t: Me
          })]
        })]
      })
    }

    function QQ(ee) {
      let {
        done: Pe,
        total: Ne,
        t: Me
      } = ee;
      const qe = Ne > 0 ? Math.round(100 * Pe / Ne) : 0,
        ye = Me(`${Ts}questBookChapterProgress`, {
          done: String(Pe),
          total: String(Ne)
        });
      return (0, sy.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, sy.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": ye,
          "aria-valuemin": 0,
          "aria-valuemax": Ne,
          "aria-valuenow": Pe,
          children: (0, sy.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${qe}%`
            }
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2BookProgressText",
          children: ye
        })]
      })
    }

    function xQ(ee) {
      let {
        view: Pe,
        tier: Ne,
        quests: Me,
        t: qe
      } = ee;
      const ye = Ne === Pe.tier,
        Ye = (null !== Me && void 0 !== Me ? Me : []).filter((ee => !ee[4])),
        te = (null !== Me && void 0 !== Me ? Me : []).filter((ee => ee[4])),
        le = Ye.filter((ee => ee[3])).length,
        se = ye && Pe.name ? YQ(Pe.name) : null,
        Qe = Ye.findIndex((ee => !ee[3] && YQ(ee) === se));
      return (0, sy.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, sy.jsx)("h3", {
            children: Is(qe, Ne)
          }), Ye.length > 0 && (0, sy.jsx)(QQ, {
            done: le,
            total: Ye.length,
            t: qe
          }), ye && Pe.core && (0, sy.jsx)(is, {
            core: Pe.core,
            t: qe
          })]
        }), (0, sy.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Me && ye && (0, sy.jsx)(lQ, {
            view: Pe,
            t: qe
          }), Ye.map(((ee, Ne) => Ne === Qe ? (0, sy.jsx)(lQ, {
            view: Pe,
            t: qe
          }, YQ(ee)) : (0, sy.jsx)(sQ, {
            quest: ee,
            upcoming: !ee[3],
            t: qe
          }, YQ(ee))))]
        }), ye && Pe.side && (0, sy.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, sy.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: qe(`${Ts}questSide`)
          }), (0, sy.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yQ(qe, Pe.side.name)
          }), (0, sy.jsx)(tQ, {
            goal: Pe.side.goal,
            t: qe
          }), (0, sy.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, sy.jsx)(cs, {
              row: Pe.side.row,
              view: Pe,
              t: qe
            })
          })]
        }), te.length > 0 && (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: qe(`${Ts}questBookSidesDone`)
          }), (0, sy.jsx)("ol", {
            className: "Baf2BookQuests",
            children: te.map((ee => (0, sy.jsx)(sQ, {
              quest: ee,
              upcoming: !1,
              t: qe
            }, YQ(ee))))
          })]
        })]
      })
    }

    function RQ(ee) {
      var Pe, Ne, ye;
      let {
        store: Ye,
        tutorial: te,
        close: le
      } = ee;
      const {
        t: se
      } = (0, Lq.D)(), xe = (0, ns.k)(Sq, Ye.get()), Re = null !== (Pe = xe.tier) && void 0 !== Pe ? Pe : 1, [Le, me] = (0, Me.useState)(null), He = (null === Le || void 0 === Le ? void 0 : Le.at) === Re ? Le.tier : Re, Xe = (0, Me.useRef)(null), de = null !== xe.chapters;
      (0, Me.useEffect)((() => {
        var ee;
        Xe.current && (Xe.current.scrollTop = 0);
        const Pe = null === (ee = Xe.current) || void 0 === ee ? void 0 : ee.querySelector(".Baf2BookQuest.Current");
        if (Xe.current && Pe) {
          const ee = Pe.getBoundingClientRect().bottom - Xe.current.getBoundingClientRect().bottom;
          ee > 0 && (Xe.current.scrollTop += Math.min(ee, Pe.getBoundingClientRect().top - Xe.current.getBoundingClientRect().top))
        }
      }), [He, de]);
      const Ve = null === (Ne = xe.chapters) || void 0 === Ne ? void 0 : Ne.find((ee => {
        let [Pe] = ee;
        return Pe === He
      }));
      return (0, sy.jsx)(yY.c, {
        close: le,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: os,
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: se(`${Ts}questBookTitle`)
            }), (0, sy.jsx)(YY.m, {
              className: "Baf2BookTutorialButton",
              disabled: !xe.tutorialKnown,
              ariaLabel: se(NQ[xe.tutorial]),
              title: se(NQ[xe.tutorial]),
              onClick: () => {
                te.next()
              },
              children: (0, sy.jsx)(mq.b, {
                name: PQ[xe.tutorial]
              })
            }), (0, sy.jsx)(YY.l, {
              onClick: le
            })]
          }), (0, sy.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": se(`${Ts}questBookChapters`),
            "data-pad-initial-area": !0,
            children: qe.slice(0, Qe()).map(((ee, Pe) => {
              const Ne = Pe + 1,
                {
                  kind: Me,
                  short: qe
                } = ue(Ne),
                ye = he(Ne, Re),
                Ye = ye ? se(`${Ts}coreAtomicHidden`) : Is(se, Ne);
              return (0, sy.jsx)("li", {
                children: (0, sy.jsx)("button", {
                  type: "button",
                  className: sq()({
                    Stage: "tier" !== Me,
                    Atomic: "atomic" === Me,
                    Current: Ne === Re,
                    Selected: Ne === He
                  }),
                  disabled: Ne > Re,
                  "aria-pressed": Ne === He,
                  "aria-label": Ye,
                  title: ye ? void 0 : Ye,
                  onClick: () => {
                    me({
                      tier: Ne,
                      at: Re
                    })
                  },
                  children: ye ? "?" : qe
                })
              }, ee.nameKey)
            }))
          }), (0, sy.jsxs)("div", {
            ref: Xe,
            className: "Baf2BookBody",
            children: [Wq(xe) && He === Re && (0, sy.jsx)("p", {
              className: "Baf2BookEmpty",
              children: se(`${Ts}questBookAllDone`)
            }), (0, sy.jsx)(xQ, {
              view: xe,
              tier: He,
              quests: null !== (ye = null === Ve || void 0 === Ve ? void 0 : Ve[1]) && void 0 !== ye ? ye : null,
              t: se
            })]
          })]
        })
      })
    }
    const LQ = "buildAFactory2Game:";

    function mQ(ee) {
      let {
        tiers: Pe,
        from: Ne,
        tier: Me,
        shown: qe,
        JL: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), te = Pe.map(((ee, Pe) => {
        const te = Ne + Pe,
          {
            kind: le,
            short: se
          } = ue(te),
          Qe = he(te, Me);
        return (0, sy.jsx)("li", {
          children: (0, sy.jsx)("button", {
            type: "button",
            className: sq()({
              Stage: "tier" !== le,
              Silhouette: Qe,
              Reached: te <= Me,
              Current: te === Me,
              Next: te === Me + 1,
              Selected: te === qe
            }),
            disabled: Qe,
            "aria-pressed": te === qe,
            "aria-label": Qe ? Ye(`${LQ}coreAtomicHidden`) : void 0,
            title: Qe ? void 0 : Ye(`${LQ}${ee.nameKey}`),
            onClick: () => {
              ye(te)
            },
            children: Qe ? "?" : se
          })
        }, ee.nameKey)
      }));
      return (0, sy.jsx)(sy.Fragment, {
        children: te
      })
    }

    function hQ(ee) {
      let {
        id: Pe,
        label: Ne,
        tiers: Me,
        from: qe,
        ...ye
      } = ee;
      return (0, sy.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, sy.jsx)("span", {
          id: Pe,
          className: "Baf2CoreLadderLabel",
          children: Ne
        }), (0, sy.jsx)("ol", {
          "aria-labelledby": Pe,
          children: (0, sy.jsx)(mQ, {
            ...ye,
            tiers: Me,
            from: qe
          })
        })]
      })
    }

    function uQ(ee) {
      const {
        t: Pe
      } = (0, Lq.D)(), Ne = qe.findIndex((ee => void 0 !== ee.stage)), Me = qe.findIndex((ee => void 0 !== ee.reactorTier)), ye = Ne < 0 ? qe : qe.slice(0, Ne), Ye = Ne < 0 ? [] : qe.slice(Ne, Me < 0 ? void 0 : Me), le = Me < 0 || !te() ? [] : qe.slice(Me);
      return (0, sy.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, sy.jsx)(hQ, {
          ...ee,
          id: "baf2CoreTiersLabel",
          label: Pe(`${LQ}coreTiersLabel`),
          tiers: ye,
          from: 1
        }), Ye.length > 0 && (0, sy.jsx)(hQ, {
          ...ee,
          id: "baf2CoreStagesLabel",
          label: Pe(`${LQ}coreStagesLabel`),
          tiers: Ye,
          from: Ne + 1
        }), le.length > 0 && (0, sy.jsx)(hQ, {
          ...ee,
          id: "baf2CoreAtomicLabel",
          label: Pe(`${LQ}coreAtomicLabel`),
          tiers: le,
          from: Me + 1
        })]
      })
    }
    const HQ = "buildAFactory2Game:";

    function XQ(ee) {
      let {
        item: Pe,
        itemNames: Ne,
        children: Me
      } = ee;
      return (0, sy.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, sy.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, sy.jsx)(uq.b, {
          text: Ne[Pe]
        }), Me]
      })
    }

    function dQ(ee) {
      const Pe = new Map;
      for (const {
          block: Me
        }
        of ee.newDeposits) {
        var Ne;
        Pe.set(Me, (null !== (Ne = Pe.get(Me)) && void 0 !== Ne ? Ne : 0) + 1)
      }
      return [...Pe]
    }

    function VQ(ee) {
      let {
        value: Pe,
        label: Ne,
        more: Me
      } = ee;
      return (0, sy.jsxs)("li", {
        children: [(0, sy.jsx)("strong", {
          children: Pe
        }), (0, sy.jsx)("span", {
          children: Ne
        }), Me > 0 && (0, sy.jsxs)("em", {
          children: ["+", Me]
        })]
      })
    }

    function FQ(ee) {
      let {
        items: Pe,
        itemNames: Ne
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), [ye, Ye] = (0, Me.useState)(null), te = null !== ye && Pe.includes(ye) ? ye : null;
      return (0, sy.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, sy.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: qe(`${HQ}coreRewardUnlocks`)
        }), (0, sy.jsx)("ul", {
          children: Pe.map((ee => (0, sy.jsx)("li", {
            children: (0, sy.jsx)("button", {
              type: "button",
              className: sq()("Baf2PanelIcon", {
                Picked: ee === te
              }),
              title: (0, Gq.f)(qe, ee),
              "aria-label": (0, Gq.f)(qe, ee),
              "aria-pressed": ee === te,
              onClick: () => {
                Ye(ee === te ? null : ee)
              },
              children: (0, sy.jsx)(hq.c, {
                itemName: ee,
                amount: 0
              })
            })
          }, ee)))
        }), (0, sy.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== te && (0, sy.jsxs)(sy.Fragment, {
            children: [(0, sy.jsx)(uq.b, {
              text: Ne[te]
            }), " \xb7 ", (0, sy.jsx)(uq.b, {
              text: Ne[ze(te)]
            })]
          }), null === te && qe(`${HQ}coreRecipeTap`)]
        })]
      })
    }

    function SQ(ee) {
      var Pe, Ne;
      let {
        def: Me,
        tier: qe,
        itemNames: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), te = qe > 1 ? He(qe - 1) : void 0, le = Math.round(2 * Me.islandRadius), se = te ? Math.round(2 * te.islandRadius) : le, Qe = qe >= 3 ? xM(qe) : null;
      return (0, sy.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, sy.jsxs)("ul", {
          className: sq()("Baf2CoreStats", {
            Four: null !== Qe
          }),
          children: [(0, sy.jsx)(VQ, {
            value: `${le}\xd7${le}`,
            label: Ye(`${HQ}coreStatIsland`),
            more: le - se
          }), (0, sy.jsx)(VQ, {
            value: String(Me.machineAllowance),
            label: Ye(`${HQ}coreStatMachines`),
            more: Me.machineAllowance - (null !== (Pe = null === te || void 0 === te ? void 0 : te.machineAllowance) && void 0 !== Pe ? Pe : Me.machineAllowance)
          }), (0, sy.jsx)(VQ, {
            value: String(Me.beltAllowance),
            label: Ye(`${HQ}coreStatBelts`),
            more: Me.beltAllowance - (null !== (Ne = null === te || void 0 === te ? void 0 : te.beltAllowance) && void 0 !== Ne ? Ne : Me.beltAllowance)
          }), null !== Qe && (0, sy.jsx)(VQ, {
            value: String(Qe),
            label: Ye(`${HQ}coreStatStorage`),
            more: Qe - (te ? xM(qe - 1) : Qe)
          })]
        }), Me.reward && (0, sy.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, sy.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ye(`${HQ}coreRewardItem`)
          }), (0, sy.jsx)(XQ, {
            item: Me.reward,
            itemNames: ye
          })]
        }), Me.newDeposits.length > 0 && (0, sy.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, sy.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ye(Me.newDeposits.length > 1 ? `${HQ}coreRewardDeposits` : `${HQ}coreRewardDeposit`)
          }), dQ(Me).map((ee => {
            let [Pe, Ne] = ee;
            return (0, sy.jsx)(XQ, {
              item: Pe,
              itemNames: ye,
              children: Ne > 1 && ` \xd7${Ne}`
            }, Pe)
          }))]
        }), Me.unlocks.length > 0 && (0, sy.jsx)(FQ, {
          items: Me.unlocks,
          itemNames: ye
        }), (0, sy.jsx)(ZQ, {
          tier: qe
        })]
      })
    }

    function ZQ(ee) {
      let {
        tier: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), Me = eq[Pe];
      if (!Me) return null;
      const qe = bM(Pe, 0, 0).barrierMax !== bM(Pe - 1, 0, 0).barrierMax;
      return (0, sy.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, sy.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: qe ? fM.Chestplate : CM,
            amount: 0
          })
        }), Ne(`${HQ}gearPerkLine`, {
          perk: Ne(`${HQ}${Me}`)
        })]
      })
    }

    function jQ(ee, Pe) {
      return null === ee ? Pe : ee.value
    }

    function KQ(ee, Pe, Ne, Me) {
      return null === ee || Ne - ee.atMs >= Me ? null : Object.is(ee.value, Pe) ? ee.armed ? null : ee : ee.armed ? ee : {
        ...ee,
        armed: !0
      }
    }

    function zQ(ee, Pe) {
      const Ne = Pe.filter((Pe => {
        var Ne;
        return !1 !== (null === (Ne = ee.get(Pe)) || void 0 === Ne ? void 0 : Ne.value)
      }));
      for (const [Me, qe] of ee) qe.value && !Pe.includes(Me) && Ne.push(Me);
      return Ne
    }

    function WQ(ee, Pe) {
      const [Ne, qe] = (0, Me.useState)((() => new Map)), ye = () => {
        qe((Pe => function(ee, Pe, Ne, Me) {
          var qe;
          let ye = null;
          for (const [Ye, te] of ee) {
            const qe = KQ(te, Pe(Ye), Ne, Me);
            qe !== te && (ye ??= new Map(ee), null === qe ? ye.delete(Ye) : ye.set(Ye, qe))
          }
          return null !== (qe = ye) && void 0 !== qe ? qe : ee
        }(Pe, ee, Date.now(), Fq.e)))
      };
      (0, Me.useEffect)((() => {
        ye()
      }), [Pe]), (0, Me.useEffect)((() => {
        if (0 === Ne.size) return;
        const ee = Math.min(...[...Ne.values()].map((ee => ee.atMs))),
          Pe = setTimeout(ye, Math.max(0, ee + Fq.e - Date.now()) + 1);
        return () => {
          clearTimeout(Pe)
        }
      }), [Ne, Pe]);
      return [Ne, (Pe, Ne) => {
        qe((Me => {
          const qe = new Map(Me);
          return qe.set(Pe, function(ee, Pe, Ne) {
            return {
              value: ee,
              atMs: Ne,
              armed: !Object.is(ee, Pe)
            }
          }(Ne, ee(Pe), Date.now())), qe
        }))
      }]
    }
    const kQ = "buildAFactory2Game:";

    function DQ(ee) {
      let {
        message: Pe,
        itemNames: Ne
      } = ee;
      const qe = XY(),
        {
          t: ye
        } = (0, Lq.D)(),
        [Ye, te] = (0, Me.useState)(!1),
        [le, se] = function(ee) {
          const [Pe, Ne] = WQ((Pe => ee.includes(Pe)), ee);
          return [zQ(Pe, ee), Ne]
        }(Pe.baf2CoreBankPaused),
        Qe = new Set(le),
        xe = [...Pe.baf2CoreBanked];
      for (const Me of Qe) xe.some((ee => {
        let [Pe] = ee;
        return Pe === Me
      })) || xe.push([Me, 0]);
      return 0 === xe.length ? null : (0, sy.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, sy.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Ye,
          onClick: () => {
            te(!Ye)
          },
          children: [(0, sy.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: ye(`${kQ}coreBankedLater`)
          }), (0, sy.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: xe.map((ee => {
              let [Pe, Ne] = ee;
              const Me = Qe.has(Pe);
              return (0, sy.jsxs)("span", {
                className: sq()({
                  Paused: Me
                }),
                title: Me ? ye(`${kQ}coreBankPausedTag`) : void 0,
                children: [(0, sy.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, sy.jsx)(hq.c, {
                    itemName: Pe,
                    amount: 0
                  })
                }), Ne, Me && (0, sy.jsx)(mq.b, {
                  name: "pause"
                })]
              }, Pe)
            }))
          }), (0, sy.jsx)(mq.b, {
            name: Ye ? "angle-up" : "angle-down"
          })]
        }), Ye && (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)("ul", {
            children: xe.map((ee => {
              let [Pe, Me] = ee;
              const Ye = Qe.has(Pe);
              return (0, sy.jsxs)("li", {
                children: [(0, sy.jsxs)(XQ, {
                  item: Pe,
                  itemNames: Ne,
                  children: [(0, sy.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Me
                  }), Ye && (0, sy.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: ye(`${kQ}coreBankPausedTag`)
                  })]
                }), (0, sy.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, sy.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Me,
                    onClick: () => {
                      qe.send(de, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: Pe,
                        baf2CoreAmount: Me
                      })
                    },
                    children: ye(`${kQ}coreTake`)
                  }), (0, sy.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      qe.send(de, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: Pe
                      }), se(Pe, !Ye)
                    },
                    children: ye(Ye ? `${kQ}coreBankResume` : `${kQ}coreBankStop`)
                  })]
                })]
              }, Pe)
            }))
          }), (0, sy.jsx)("p", {
            className: "Baf2CoreHint",
            children: ye(`${kQ}coreBankNote`)
          })]
        })]
      })
    }
    const JQ = "buildAFactory2Game:";

    function vQ(ee) {
      const Pe = Math.max(0, Math.floor(ee));
      return `${Math.floor(Pe/60)}:${String(Pe%60).padStart(2,"0")}`
    }

    function pQ(ee) {
      let {
        item: Pe
      } = ee;
      return (0, sy.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, sy.jsx)(hq.c, {
          itemName: Pe,
          amount: 0
        })
      })
    }

    function AQ() {
      return (0, sy.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, sy.jsx)(mq.b, {
          name: "bolt"
        })
      })
    }

    function nQ(ee) {
      let {
        charge: Pe,
        hint: Ne,
        itemNames: Me
      } = ee;
      const qe = XY(),
        {
          t: ye
        } = (0, Lq.D)(),
        [Ye, te, le, se, Qe, xe, Re] = Pe,
        [Le, me] = function(ee) {
          var Pe;
          const [Ne, Me] = WQ((() => ee), ee);
          return [jQ(null !== (Pe = Ne.get("")) && void 0 !== Pe ? Pe : null, ee), ee => {
            Me("", ee)
          }]
        }(Re),
        he = Le === Re ? xe : !Le,
        ue = se >= Qe,
        He = Ye.find((ee => {
          let [, Pe, Ne] = ee;
          return Ne < .9 * Pe
        }));
      let Xe = `${JQ}coreChargeWaiting`,
        Ve = {};
      return ue ? Xe = `${JQ}coreChargeDone` : Le ? Xe = `${JQ}coreChargeStopped` : he && Ne ? (Xe = `${JQ}${Ne[0]}`, Ve = {
        item: (0, Gq.f)(ye, Ne[1])
      }) : he && He ? (Xe = `${JQ}coreChargeShort`, Ve = {
        item: (0, Gq.f)(ye, He[0])
      }) : he && te > 0 && !le ? Xe = `${JQ}coreChargePower` : he && (Xe = `${JQ}coreChargeRunning`), (0, sy.jsxs)("div", {
        className: sq()("Baf2CoreCharge", {
          Waiting: !he && !ue,
          Done: ue
        }),
        children: [(0, sy.jsxs)("h4", {
          children: [ye(`${JQ}coreChargeTitle`), (0, sy.jsx)("span", {
            children: ye(`${JQ}coreChargeProgress`, {
              done: vQ(se),
              need: vQ(Qe)
            })
          })]
        }), (0, sy.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, sy.jsx)("div", {
            style: {
              width: 100 * Math.min(se, Qe) / Qe + "%"
            }
          })
        }), (0, sy.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ye.map((ee => {
            var Pe;
            let [Ne, qe, Ye] = ee;
            const te = Ye >= .9 * qe;
            return (0, sy.jsxs)("li", {
              className: sq()({
                Done: te,
                Short: he && !te
              }),
              children: [(0, sy.jsx)(pQ, {
                item: Ne
              }), (0, sy.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, sy.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, sy.jsx)(uq.b, {
                    text: null !== (Pe = Me[Ne]) && void 0 !== Pe ? Pe : Ne
                  }), (0, sy.jsx)("span", {
                    children: ye(`${JQ}coreChargeItem`, {
                      now: String(Ye),
                      need: String(qe)
                    })
                  })]
                }), (0, sy.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, sy.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Ye/qe)}%`
                    }
                  })
                })]
              })]
            }, Ne)
          })), te > 0 && (0, sy.jsxs)("li", {
            className: sq()("Baf2CoreChargePower", {
              Short: he && !le
            }),
            children: [(0, sy.jsx)(AQ, {}), (0, sy.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, sy.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, sy.jsx)("span", {
                  children: ye(`${JQ}coreChargePowerRow`, {
                    power: qP(te)
                  })
                })
              })
            })]
          })]
        }), (0, sy.jsx)("p", {
          className: "Baf2CoreHint",
          children: ye(Xe, Ve)
        }), !ue && (he || Le) && (0, sy.jsx)("button", {
          type: "button",
          className: sq()("Baf2CoreChargeToggle", {
            Stopped: Le
          }),
          onClick: () => {
            qe.send(de, {
              baf2CoreAction: "chargePause"
            }), me(!Le)
          },
          children: ye(Le ? `${JQ}coreChargeRestart` : `${JQ}coreChargeStop`)
        })]
      })
    }

    function UQ(ee) {
      let {
        charge: Pe,
        reached: Ne,
        itemNames: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)();
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2CoreCharge", {
          Done: Ne
        }),
        children: [(0, sy.jsxs)("h4", {
          children: [qe(`${JQ}coreChargeTitle`), (0, sy.jsx)("span", {
            children: qe(`${JQ}coreChargeSpecTime`, {
              time: vQ(Pe.seconds)
            })
          })]
        }), (0, sy.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Pe.items.map((ee => {
            var Pe;
            let {
              item: ye,
              amount: Ye
            } = ee;
            return (0, sy.jsxs)("li", {
              className: sq()({
                Done: Ne
              }),
              children: [(0, sy.jsx)(pQ, {
                item: ye
              }), (0, sy.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, sy.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, sy.jsx)(uq.b, {
                    text: null !== (Pe = Me[ye]) && void 0 !== Pe ? Pe : ye
                  }), (0, sy.jsx)("span", {
                    children: qe(`${JQ}coreChargeSpecItem`, {
                      need: String(Ye)
                    })
                  })]
                })
              })]
            }, ye)
          })), Pe.powerPerS > 0 && (0, sy.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, sy.jsx)(AQ, {}), (0, sy.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, sy.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, sy.jsx)("span", {
                  children: qe(`${JQ}coreChargePowerRow`, {
                    power: qP(Pe.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const wQ = "buildAFactory2Game:";

    function EQ(ee) {
      let {
        def: Pe,
        reached: Ne,
        banked: Me,
        itemNames: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)();
      return (0, sy.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Pe.cost.map((ee => {
          let {
            item: Pe,
            amount: Ye
          } = ee;
          const te = Ne ? 0 : Me(Pe);
          return (0, sy.jsx)("li", {
            children: (0, sy.jsx)(XQ, {
              item: Pe,
              itemNames: qe,
              children: (0, sy.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: te > 0 ? ye(`${wQ}coreBankedFor`, {
                  amount: String(te),
                  total: String(Ye)
                }) : `\xd7${Ye}`
              })
            })
          }, Pe)
        }))
      })
    }

    function TQ(ee, Pe) {
      if (Pe >= Qe()) return ee(`${wQ}coreMaxTier`);
      const Ne = se[Pe + 1];
      return Ne && !Ne.startsWith("upgradeCore") ? ee(`${wQ}coreGateQuest`, {
        quest: ee(`${wQ}quest_${Ne}`)
      }) : ee(`${wQ}coreGateClosed`)
    }

    function oQ() {
      const {
        t: ee
      } = (0, Lq.D)(), Pe = XY(), Ne = (0, Me.useRef)(null), qe = (0, Me.useRef)(Date.now());
      return Zs(!0, Ne), (0, sy.jsx)("div", {
        ref: Ne,
        className: "Baf2CoreGrow",
        children: (0, sy.jsx)(YY.m, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - qe.current >= 600 && Pe.send(de, {
              baf2CoreAction: "submit"
            })
          },
          children: ee(`${wQ}coreGrow`)
        })
      })
    }

    function gQ(ee) {
      let {
        message: Pe,
        itemNames: Ne,
        next: Me
      } = ee;
      const qe = XY(),
        {
          t: ye
        } = (0, Lq.D)(),
        Ye = Pe.baf2CoreTier,
        te = Pe.baf2CoreReady,
        le = Pe.baf2CoreNeeds.filter((ee => {
          let [, Pe, Ne, Me] = ee;
          return Me > 0 && Pe < Ne
        })),
        se = Pe.baf2CoreNeeds.every((ee => {
          let [, Pe, Ne] = ee;
          return Pe >= Ne
        })),
        Qe = Pe.baf2CoreKeep;
      return (0, sy.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [te && (0, sy.jsx)(oQ, {}), (0, sy.jsx)("h3", {
            children: ye(`${wQ}coreBring`)
          }), (0, sy.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Pe.baf2CoreNeeds.map((ee => {
              let [Pe, Me, Ye, te] = ee;
              return (0, sy.jsxs)("li", {
                className: sq()({
                  Done: Me >= Ye
                }),
                children: [(0, sy.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, sy.jsx)(hq.c, {
                    itemName: Pe,
                    amount: 0
                  })
                }), (0, sy.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, sy.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, sy.jsx)(uq.b, {
                      text: Ne[Pe]
                    }), (0, sy.jsxs)("span", {
                      children: [Me, "/", Ye]
                    })]
                  }), (0, sy.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, sy.jsx)("div", {
                      style: {
                        width: 100 * Me / Ye + "%"
                      }
                    }), te > 0 && (0, sy.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * te / Ye + "%"
                      }
                    })]
                  })]
                }), te > 0 && Me < Ye && (0, sy.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    qe.send(de, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: Pe
                    })
                  },
                  children: ye(`${wQ}coreDeposit`, {
                    amount: String(te)
                  })
                })]
              }, Pe)
            }))
          }), Pe.baf2CoreCharge && (0, sy.jsx)(nQ, {
            charge: Pe.baf2CoreCharge,
            hint: Pe.baf2CoreChargeHint,
            itemNames: Ne
          }), !te && le.length > 1 && (0, sy.jsx)(YY.m, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              qe.send(de, {
                baf2CoreAction: "submit"
              })
            },
            children: ye(`${wQ}coreHandOver`)
          }), !te && void 0 !== Qe && (0, sy.jsx)("p", {
            className: "Baf2CoreHint",
            children: ye(`${wQ}coreKeepRest`, {
              item: (0, Gq.f)(ye, Qe)
            })
          }), !te && !se && 0 === le.length && void 0 === Qe && (0, sy.jsx)("p", {
            className: "Baf2CoreHint",
            children: ye(`${wQ}coreNothingHeld`)
          }), (0, sy.jsx)(DQ, {
            message: Pe,
            itemNames: Ne
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sy.jsx)("h3", {
            children: ye(`${wQ}coreRewards`)
          }), (0, sy.jsx)(SQ, {
            def: Me,
            tier: Ye + 1,
            itemNames: Ne
          })]
        })]
      })
    }

    function GQ(ee) {
      let {
        message: Pe,
        itemNames: Ne,
        shown: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), ye = Pe.baf2CoreTier, Ye = He(Me), te = Me <= ye, le = new Map(Pe.baf2CoreBanked), se = !Xe(ye, Ve(Pe)) && Me === ye;
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2CoreBody", {
          Locked: !te
        }),
        children: [(0, sy.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sy.jsx)("h3", {
            children: qe(te ? `${wQ}coreItTook` : `${wQ}coreItNeeds`)
          }), 0 === Ye.cost.length && (0, sy.jsx)("p", {
            className: "Baf2CoreHint",
            children: qe(`${wQ}coreTierStart`)
          }), Ye.cost.length > 0 && (0, sy.jsx)(EQ, {
            def: Ye,
            reached: te,
            banked: ee => {
              var Pe;
              return function(ee, Pe, Ne, Me) {
                let qe = ee;
                for (let Ye = Pe + 2; Ye <= Ne; Ye++) {
                  var ye;
                  const ee = He(Ye).cost.find((ee => ee.item === Me)),
                    Pe = Math.min(qe, null !== (ye = null === ee || void 0 === ee ? void 0 : ee.amount) && void 0 !== ye ? ye : 0);
                  if (Ye === Ne) return Pe;
                  qe -= Pe
                }
                return 0
              }(null !== (Pe = le.get(ee)) && void 0 !== Pe ? Pe : 0, ye, Me, ee)
            },
            itemNames: Ne
          }), Ye.charge && (0, sy.jsx)(UQ, {
            charge: Ye.charge,
            reached: te,
            itemNames: Ne
          }), se && (0, sy.jsxs)(sy.Fragment, {
            children: [(0, sy.jsx)("p", {
              className: "Baf2CoreHint",
              children: TQ(qe, ye)
            }), (0, sy.jsx)(DQ, {
              message: Pe,
              itemNames: Ne
            })]
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, sy.jsx)("h3", {
            children: qe(te ? `${wQ}coreGave` : `${wQ}coreLockedRewards`)
          }), (0, sy.jsx)(SQ, {
            def: Ye,
            tier: Me,
            itemNames: Ne
          })]
        })]
      })
    }

    function rQ(ee, Pe) {
      const {
        key: Ne,
        params: Me
      } = Le(Pe - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ee(`${wQ}${Ne}`, Me)
    }
    const BQ = "buildAFactory2Game:",
      CQ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      fQ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function IQ(ee) {
      let {
        view: Pe,
        close: Ne,
        askIslands: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), [Ye, te] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        if (!Ye) return;
        const ee = window.setTimeout((() => {
          te(!1)
        }), Fq.e);
        return () => {
          window.clearTimeout(ee)
        }
      }), [Ye]);
      const {
        message: le,
        itemNames: se
      } = Pe, Qe = le.baf2CoreTier, xe = He(Qe), Re = Xe(Qe, Ve(le)), [he, ue] = le.baf2CoreMachines, [de, Fe] = le.baf2CoreBelts, Se = le.baf2CoreStorage, Ze = le.baf2CoreReady, [je, Ke] = (0, Me.useState)(null), ze = (null === je || void 0 === je ? void 0 : je.at) === Qe && je.ready === Ze ? je.tier : Re ? Qe + 1 : Qe;
      let We = "coreTierLocked";
      ze <= Qe ? We = "coreTierReached" : ze === Qe + 1 && (We = "coreTierNext");
      const ke = ye(`${BQ}${He(ze).nameKey}`),
        De = ze === Qe + 1 ? Re : null,
        Je = Le(ze, {
          tier: We,
          stage: CQ[We],
          atomic: fQ[We]
        }),
        ve = ye(`${BQ}${Je.key}`, {
          ...Je.params,
          name: ke
        }),
        pe = Le(Qe, me),
        Ae = ye(`${BQ}${pe.key}`, {
          ...pe.params,
          name: ye(`${BQ}${xe.nameKey}`)
        });
      return (0, sy.jsx)(yY.c, {
        close: Ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2CoreTitle",
                children: ye(`${BQ}coreTitle`)
              }), void 0 !== le.baf2CoreIslandName && (0, sy.jsx)("p", {
                className: "Baf2CoreIsland",
                children: le.baf2CoreIslandName
              }), (0, sy.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, sy.jsx)("span", {
                  children: Ae
                }), (0, sy.jsx)("span", {
                  className: sq()({
                    Full: he >= ue
                  }),
                  children: ye(`${BQ}coreMachineCount`, {
                    amount: String(he),
                    total: String(ue)
                  })
                }), (0, sy.jsx)("span", {
                  className: sq()({
                    Full: de >= Fe
                  }),
                  children: ye(`${BQ}coreBeltCount`, {
                    amount: String(de),
                    total: String(Fe)
                  })
                }), void 0 !== Se && (0, sy.jsx)("span", {
                  className: sq()({
                    Full: Se[0] >= Se[1]
                  }),
                  children: ye(`${BQ}coreStorageCount`, {
                    amount: String(Se[0]),
                    total: String(Se[1])
                  })
                })]
              })]
            }), (0, sy.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [le.baf2CoreIslands && (0, sy.jsx)(YY.e, {
                className: "Baf2CoreIslandsButton",
                disabled: Ye,
                onClick: () => {
                  te(!0), qe()
                },
                children: ye(`${BQ}islandsOpenButton`)
              }), (0, sy.jsx)(YY.l, {
                onClick: Ne
              })]
            })]
          }), (0, sy.jsx)(uQ, {
            tier: Qe,
            shown: ze,
            JL: ee => {
              Ke({
                tier: ee,
                at: Qe,
                ready: Ze
              })
            }
          }), (0, sy.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [ve, ze > Qe + 1 && (0, sy.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: rQ(ye, ze)
            })]
          }), 6 === ze && ze > Qe && (0, sy.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ye(`${BQ}coreStagesNote`)
          }), 11 === ze && ze > Qe && (0, sy.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ye(`${BQ}coreAtomicNote`)
          }), De && (0, sy.jsx)(gQ, {
            message: le,
            itemNames: se,
            next: De
          }), !De && (0, sy.jsx)(GQ, {
            message: le,
            itemNames: se,
            shown: ze
          })]
        })
      })
    }
    const iQ = {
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
    const OQ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: fq,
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

    function cQ(ee) {
      return ee.baf2DropCometOreOnly ? "dropCometOre" : ee.baf2DropCometIsotope ? "seed" === ee.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function aQ(ee) {
      let {
        message: Pe,
        quests: Ne,
        close: qe,
        leave: ye
      } = ee;
      const Ye = XY(),
        {
          t: te
        } = (0, Lq.D)(),
        le = (0, ns.k)(Sq, Ne.get()),
        se = function(ee) {
          var Pe;
          if (!De(ee.tutorial)) return null;
          const Ne = ee.rows.find((ee => ee.current)),
            Me = Ne ? iQ[Ne.key] : void 0;
          return null !== (Pe = null !== Me && void 0 !== Me ? Me : ee.side ? iQ[ee.side.row.key] : void 0) && void 0 !== Pe ? Pe : null
        }(le),
        Qe = null === le.tier || Oq(le.tier),
        xe = Qe ? OQ : OQ.filter((ee => {
          let {
            item: Pe
          } = ee;
          return Pe !== fq
        })),
        [Re, Le] = (0, Me.useState)(null),
        me = null !== Re && void 0 !== Re ? Re : !Pe.baf2DropFoundSalvage && Qe,
        he = Pe.baf2DropRuinDistance,
        ue = Pe.baf2DropComet,
        He = Pe.baf2DropOldWorks,
        Xe = Pe.baf2DropGrove,
        de = function(ee) {
          return 2 + Number(void 0 !== ee.baf2DropComet) + Number(!!ee.baf2DropOwedComet || void 0 !== ee.baf2DropOwedWaitMinutes) + Number(void 0 !== ee.baf2DropDigDistance) + Number(void 0 !== ee.baf2DropOldWorks) + Number(void 0 !== ee.baf2DropGrove)
        }(Pe),
        Ve = ee => {
          Ye.send("baf2Drop", {
            baf2DropTo: ee
          }), ye()
        };
      let Fe = te("buildAFactory2Game:dropRuinNone");
      if (null !== he) {
        let ee = Pe.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Pe.baf2DropRuinOldWorks && (ee = "dropRuinOldWorks");
        const Ne = void 0 === Pe.baf2DropRuinCluster ? te("buildAFactory2Game:dropRuinOpen") : te("buildAFactory2Game:dropRuinCluster", {
          count: String(Pe.baf2DropRuinCluster)
        });
        Fe = `${te(`buildAFactory2Game:${ee}`,{distance:String(he)})} ${Ne}`
      }
      let Se = te("buildAFactory2Game:dropBelowDescription");
      void 0 !== Pe.baf2DropBelowLook && (Se = te("buildAFactory2Game:dropBelowLook", {
        look: te(Pe.baf2DropBelowLook)
      }));
      const Ze = "buildAFactory2Game:wildsRegion_survivorGrove" === Pe.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        je = ty(te, 60 * function(ee) {
          const [Pe, Ne] = (0, Me.useState)((() => Date.now())), [qe, ye] = (0, Me.useState)(Pe);
          return (0, Me.useEffect)((() => {
            const ee = Date.now();
            Ne(ee), ye(ee)
          }), [ee]), (0, Me.useEffect)((() => {
            const ee = window.setInterval((() => {
              ye(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ee)
            }
          }), []), Math.max(1, ee.baf2DropRenewMinutes - Math.floor((qe - Pe) / 6e4))
        }(Pe)),
        Ke = function(ee, Pe, Ne) {
          return "ruin" === ee && !Ne || "owed" === ee && !Pe.baf2DropOwedComet ? null : ee
        }(se, Pe, null !== he),
        ze = function(ee) {
          for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
          return sq()("Baf2DropTile", ...Ne, {
            Wanted: Ke === ee
          })
        };
      return (0, sy.jsx)(yY.c, {
        close: qe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, sy.jsxs)("section", {
          className: sq()("Baf2Panel Baf2DropMap", {
            Many: de >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: te("buildAFactory2Game:dropMapTitle")
              }), (0, sy.jsx)("p", {
                children: te("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, sy.jsx)(YY.l, {
              onClick: qe
            })]
          }), (0, sy.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== ue && (0, sy.jsxs)(YY.D, {
              className: ze("comet", "Baf2DropComet"),
              onClick: () => {
                Ve("comet")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropComet")
              }), (0, sy.jsx)("span", {
                children: te(`buildAFactory2Game:${cQ(Pe)}`, {
                  distance: String(ue)
                })
              })]
            }), Pe.baf2DropOwedComet && (0, sy.jsxs)(YY.D, {
              className: ze("owed", "Baf2DropComet"),
              onClick: () => {
                Ve("owed")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropOwedComet")
              }), (0, sy.jsx)("span", {
                children: Pe.baf2DropOwedIsotope ? te("buildAFactory2Game:dropOwedIsotopeDescription") : te("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Pe.baf2DropOwedWaitMinutes && (0, sy.jsxs)(YY.D, {
              className: ze("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropOwedComet")
              }), (0, sy.jsx)("span", {
                children: te("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Pe.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, sy.jsxs)(YY.e, {
              className: ze("below"),
              onClick: () => {
                Ve("below")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropBelow")
              }), (0, sy.jsx)("span", {
                children: Se
              })]
            }), void 0 !== Pe.baf2DropDigDistance && (0, sy.jsxs)(YY.r, {
              className: ze("dig"),
              onClick: () => {
                Ve("dig")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropDig")
              }), (0, sy.jsx)("span", {
                children: te("buildAFactory2Game:dropDigDescription", {
                  distance: String(Pe.baf2DropDigDistance),
                  y: Yy(Pe.baf2DropDigY)
                })
              })]
            }), void 0 !== Xe && (0, sy.jsxs)(YY.r, {
              className: ze("grove", "Baf2DropGrove"),
              onClick: () => {
                Ve("grove")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropGrove")
              }), (0, sy.jsx)("span", {
                children: te(`buildAFactory2Game:${Ze}`, {
                  distance: String(Xe)
                })
              })]
            }), (0, sy.jsxs)(YY.m, {
              className: ze("ruin"),
              disabled: null === he,
              onClick: () => {
                Ve("ruin")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropRuin")
              }), (0, sy.jsx)("span", {
                children: Fe
              })]
            }), void 0 !== He && (0, sy.jsxs)(YY.R, {
              className: ze("works"),
              onClick: () => {
                Ve("works")
              },
              children: [(0, sy.jsx)("strong", {
                children: te("buildAFactory2Game:dropOldWorks")
              }), (0, sy.jsx)("span", {
                children: te("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(He)
                })
              })]
            })]
          }), (0, sy.jsx)("p", {
            className: "Baf2DropRenew",
            children: te("buildAFactory2Game:dropRenew", {
              time: je
            })
          }), (0, sy.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: me,
            onToggle: ee => {
              ee.currentTarget.open !== me && Le(ee.currentTarget.open)
            },
            children: [(0, sy.jsx)("summary", {
              children: te("buildAFactory2Game:dropSalvageWhat")
            }), (0, sy.jsx)("p", {
              children: te("buildAFactory2Game:dropSalvageIntro")
            }), (0, sy.jsx)("ul", {
              children: xe.map((ee => {
                let {
                  item: Pe,
                  nameKey: Ne,
                  useKey: Me,
                  params: qe
                } = ee;
                return (0, sy.jsxs)("li", {
                  children: [(0, sy.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, sy.jsx)(hq.c, {
                      itemName: Pe,
                      amount: 0
                    })
                  }), (0, sy.jsxs)("span", {
                    children: [(0, sy.jsx)("strong", {
                      children: te(Ne)
                    }), ": ", te(Me, qe)]
                  })]
                }, Pe)
              }))
            })]
          })]
        })
      })
    }
    const bQ = "buildAFactory2Game:";

    function ex(ee, Pe) {
      return ee.sendIslandEdit(NP, {
        baf2CoopAction: "leave",
        baf2IslandId: Pe.baf2IslandId
      })
    }

    function Px(ee) {
      let {
        card: Pe,
        canRename: Ne,
        done: qe,
        t: ye
      } = ee;
      const Ye = XY(),
        [te, le] = (0, Me.useState)(Pe.baf2IslandName),
        se = bl(te),
        Qe = "" === se || es(se),
        xe = () => {
          !Qe && Ne && (se !== Pe.baf2IslandName ? qe(Ye.sendIslandEdit(PP, {
            baf2IslandsAction: "rename",
            baf2IslandId: Pe.baf2IslandId,
            baf2IslandName: se
          })) : qe(null))
        },
        Re = () => {
          qe(null)
        };
      return (0, sy.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Fs(Re),
        children: [(0, sy.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [ye(`${bQ}islandsRenameLabel`), (0, sy.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: te,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ss,
            onChange: ee => {
              le(ee.target.value)
            },
            ...Vs(xe, Re)
          })]
        }), "" === se && (0, sy.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ye(`${bQ}islandsRenameEmpty`)
        }), es(se) && (0, sy.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ye(`${bQ}islandsNameReserved`)
        }), (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, sy.jsx)(YY.r, {
            disabled: Qe || !Ne,
            onClick: xe,
            children: ye(`${bQ}islandsRenameSave`)
          }), (0, sy.jsx)(YY.e, {
            onClick: Re,
            children: ye(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function Nx(ee) {
      let {
        card: Pe,
        canDelete: Ne,
        done: qe,
        t: ye
      } = ee;
      const Ye = XY(),
        [te, le] = (0, Me.useState)(""),
        se = function(ee, Pe) {
          return bl(ee).toLowerCase() === bl(Pe).toLowerCase()
        }(te, Pe.baf2IslandName),
        Qe = () => {
          se && Ne && qe(Ye.sendIslandEdit(PP, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: Pe.baf2IslandId
          }))
        },
        xe = () => {
          qe(null)
        },
        Re = Qs("name"),
        [Le, me = ""] = ye(`${bQ}islandsDeleteConfirm`, {
          name: Re
        }).split(Re);
      return (0, sy.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Fs(xe),
        children: [(0, sy.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, sy.jsxs)("span", {
            children: [Le, (0, sy.jsx)("strong", {
              children: Pe.baf2IslandName
            }), me]
          }), (0, sy.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: te,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Ss,
            onChange: ee => {
              le(ee.target.value)
            },
            ...Vs(Qe, xe)
          })]
        }), us(Pe) && (0, sy.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ye(`${bQ}islandsDeleteLeftBack`)
        }), (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, sy.jsx)(YY.R, {
            disabled: !se || !Ne,
            onClick: Qe,
            children: ye(`${bQ}islandsDeleteForGood`)
          }), (0, sy.jsx)(YY.e, {
            onClick: xe,
            children: ye(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function Mx(ee) {
      let {
        members: Pe,
        t: Ne
      } = ee;
      const Me = Pe.length;
      return (0, sy.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, sy.jsxs)("span", {
          children: [1 === Me ? Ne(`${bQ}islandsPlayersOne`) : Ne(`${bQ}islandsPlayers`, {
            count: String(Me)
          }), " "]
        }), Pe.map(((ee, Pe) => (0, sy.jsxs)("span", {
          className: sq()("Baf2IslandMember", {
            Here: ee.baf2MemberHere
          }),
          title: ee.baf2MemberHere ? Ne(`${bQ}islandsPlayerHere`) : void 0,
          children: [ee.baf2MemberName, Pe < Me - 1 ? ", " : ""]
        }, ee.baf2MemberKey)))]
      })
    }

    function qx(ee) {
      let {
        card: Pe,
        answered: Ne,
        nowMs: qe,
        t: ye
      } = ee;
      const Ye = XY(),
        [te, le] = (0, Me.useState)(new Map),
        se = us(Pe);
      if (!se) return null;
      return (0, sy.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, sy.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ye(`${bQ}islandsLeftTitle`)
        }), (0, sy.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: se.left.map((ee => {
            const Me = ee.baf2LeftKey,
              Qe = Xs(te.get(Me), Ne, qe),
              xe = function(ee) {
                return 1 === ee ? [`${il}islandsLeftItemsOne`] : [`${il}islandsLeftItems`, {
                  count: String(ee)
                }]
              }(ee.baf2LeftItems);
            return (0, sy.jsx)("li", {
              className: sq()("Baf2IslandPerson", {
                Pending: Qe
              }),
              children: (0, sy.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, sy.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2LeftName
                }), (0, sy.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ye(xe[0], xe[1])
                }), se.claim && (0, sy.jsx)(YY.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Qe,
                  onClick: () => {
                    (ee => {
                      const Ne = Ye.sendIslandEdit(NP, {
                        baf2CoopAction: "claim",
                        baf2IslandId: Pe.baf2IslandId,
                        baf2LeftKey: ee
                      });
                      le((Pe => new Map(Pe).set(ee, {
                        atMs: Date.now(),
                        answer: Ne
                      })))
                    })(Me)
                  },
                  children: ye(`${bQ}islandsClaim`)
                })]
              })
            }, Me)
          }))
        }), se.goThere && (0, sy.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ye(`${bQ}islandsClaimGoThere`)
        })]
      })
    }

    function yx(ee) {
      let {
        card: Pe,
        view: Ne,
        blocked: qe,
        maxIslands: ye,
        answered: Ye,
        nowMs: te,
        done: le,
        openSocial: se,
        t: Qe
      } = ee;
      const xe = XY(),
        [Re, Le] = (0, Me.useState)(new Map),
        [me, he] = (0, Me.useState)(new Map),
        [ue, He] = (0, Me.useState)(null),
        Xe = (0, Me.useRef)(null);
      Ws(Xe);
      const de = Pe.baf2IslandId,
        Ve = Pe.baf2IslandCoop,
        Fe = null !== Ve && void 0 !== Ve && Ve.baf2CoopMembers.some((ee => ee.baf2MemberKey === ue)) ? ue : null,
        Se = function(ee, Pe) {
          const Ne = ee.baf2IslandCoop;
          return Ne && Hs(Ne) || null !== Pe ? void 0 : ee.baf2IslandInvitable
        }(Pe, qe),
        Ze = function(ee, Pe) {
          const Ne = ee.baf2IslandCoop;
          return Ne && Hs(Ne) ? {
            key: `${il}islandsCoopFull`,
            params: {
              max: String(Ne.baf2CoopMax)
            }
          } : void 0 !== ee.baf2IslandInvitable && null === Pe || Ne && !Ne.baf2CoopManageHere ? null : "degraded" === Pe || "stuck" === Pe ? {
            key: `${il}islandsInviteNotLoaded`
          } : null === Pe || function(ee) {
            return "notHome" === ee || "wilds" === ee || "visiting" === ee
          }(Pe) || qs(Pe) ? {
            key: `${il}islandsInviteGoThere`
          } : {
            key: `${il}islandsInviteBusy`
          }
        }(Pe, qe),
        je = () => {
          var ee;
          He(null), null === (ee = Xe.current) || void 0 === ee || ee.focus()
        };
      return (0, sy.jsxs)("div", {
        ref: Xe,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Fs(null === Fe ? le : je),
        children: [Ve && (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Qe(`${bQ}islandsPlayersTitle`, {
              count: String(Ve.baf2CoopMembers.length),
              max: String(Ve.baf2CoopMax)
            })
          }), (0, sy.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Ve.baf2CoopMembers.map(((ee, Pe) => {
              const Me = ee.baf2MemberKey,
                qe = Xs(Re.get(Me), Ye, te);
              return (0, sy.jsxs)("li", {
                className: sq()("Baf2IslandPerson", {
                  Pending: qe
                }),
                children: [(0, sy.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, sy.jsx)("span", {
                    className: sq()("Baf2IslandPersonName", {
                      Here: ee.baf2MemberHere
                    }),
                    children: ee.baf2MemberName
                  }), ee.baf2MemberHere && (0, sy.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Qe(`${bQ}islandsPlayerHere`)
                  }), 0 === Pe && (0, sy.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Qe(`${bQ}islandsPlayerOwner`)
                  }), Ne.remove && Pe > 0 && !qe && Fe !== Me && (0, sy.jsx)(YY.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ee;
                      He(Me), null === (ee = Xe.current) || void 0 === ee || ee.focus()
                    },
                    children: Qe(`${bQ}islandsRemove`)
                  })]
                }), Fe === Me && (0, sy.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, sy.jsx)("p", {
                    children: xs(Qe, `${bQ}islandsRemoveConfirm`, {
                      player: ee.baf2MemberName
                    })
                  }), (0, sy.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, sy.jsx)(YY.R, {
                      onClick: () => {
                        (ee => {
                          const Pe = xe.sendIslandEdit(NP, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: de,
                            baf2MemberKey: ee.baf2MemberKey
                          });
                          Le((Ne => new Map(Ne).set(ee.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Pe
                          }))), je()
                        })(ee)
                      },
                      children: Qe(`${bQ}islandsRemoveYes`)
                    }), (0, sy.jsx)(YY.e, {
                      onClick: je,
                      children: Qe(`${bQ}islandsCancel`)
                    })]
                  })]
                })]
              }, Me)
            }))
          })]
        }), (void 0 !== Se || null !== Ze) && (0, sy.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Qe(`${bQ}islandsInviteTitle`)
        }), !Ve && (void 0 !== Se || null !== Ze) && (0, sy.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Qe(`${bQ}islandsInviteShareNote`)
        }), 0 === (null === Se || void 0 === Se ? void 0 : Se.length) && (0, sy.jsx)(Yx, {
          openSocial: se,
          t: Qe
        }), void 0 !== Se && Se.length > 0 && (0, sy.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Se.map((ee => {
            const Pe = !0 === ee.baf2InvitableSent || Xs(me.get(ee.baf2InvitableId), Ye, te);
            return (0, sy.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, sy.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, sy.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2InvitableName
                }), ee.baf2InvitableFull && !Pe && (0, sy.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Qe(`${bQ}islandsInviteTheirFull`, {
                    max: String(ye)
                  })
                }), (Pe || !ee.baf2InvitableFull) && (0, sy.jsx)(YY.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: Pe,
                  onClick: () => {
                    (ee => {
                      const Pe = xe.sendIslandEdit(NP, {
                        baf2CoopAction: "invite",
                        baf2IslandId: de,
                        baf2InvitableId: ee
                      });
                      he((Ne => new Map(Ne).set(ee, {
                        atMs: Date.now(),
                        answer: Pe
                      })))
                    })(ee.baf2InvitableId)
                  },
                  children: Qe(Pe ? `${bQ}islandsInvited` : `${bQ}islandsInvite`)
                })]
              })
            }, ee.baf2InvitableId)
          }))
        }), Ze && (0, sy.jsx)(vs, {
          note: Ze,
          t: Qe
        }), (0, sy.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, sy.jsx)(YY.e, {
            onClick: le,
            children: Qe(`${bQ}islandsDone`)
          })
        })]
      })
    }

    function Yx(ee) {
      let {
        openSocial: Pe,
        t: Ne
      } = ee;
      return (0, sy.jsxs)(sy.Fragment, {
        children: [(0, sy.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ne(Pe ? `${bQ}islandsInviteNobody` : `${bQ}islandsInviteNobodyGuest`)
        }), Pe && (0, sy.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, sy.jsx)(YY.e, {
            onClick: Pe,
            children: Ne("socialBar:social")
          })
        })]
      })
    }

    function tx(ee) {
      let {
        className: Pe,
        text: Ne,
        ConfirmButton: qe,
        confirmLabel: ye,
        canConfirm: Ye,
        send: te,
        done: le,
        t: se
      } = ee;
      const Qe = (0, Me.useRef)(null);
      Ws(Qe);
      const xe = () => {
        le(null)
      };
      return (0, sy.jsxs)("div", {
        ref: Qe,
        tabIndex: -1,
        className: sq()("Baf2IslandForm", Pe),
        ...Fs(xe),
        children: [(0, sy.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Ne
        }), (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, sy.jsx)(qe, {
            disabled: !Ye,
            onClick: () => {
              Ye && le(te())
            },
            children: ye
          }), (0, sy.jsx)(YY.e, {
            onClick: xe,
            children: se(`${bQ}islandsCancel`)
          })]
        })]
      })
    }

    function lx(ee) {
      return "hidden" !== ee
    }

    function sx(ee) {
      var Pe, Ne;
      let {
        card: qe,
        keepOwn: ye,
        blocked: Ye,
        maxIslands: te,
        serverNowMs: le,
        nowMs: se,
        actions: Qe,
        full: xe,
        waits: Re,
        answered: Le,
        mode: me,
        setMode: he,
        pending: ue,
        onSent: He,
        switchTo: Xe,
        leave: de,
        coopOn: Ve,
        openSocial: Fe,
        t: Se
      } = ee;
      const Ze = XY(),
        je = qe.baf2IslandActive,
        Ke = je ? null : function(ee, Pe) {
          if (ee <= 0) return null;
          const Ne = Pe - ee;
          if (Ne < Ny) return [`${il}islandsPlayedJustNow`];
          if (Ne < Ol) return [`${il}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Ne / Ny))
          }];
          if (Ne < cl) return [`${il}islandsPlayedHours`, {
            hours: String(Math.floor(Ne / Ol))
          }];
          const Me = Math.floor(Ne / cl);
          return 1 === Me ? [`${il}islandsPlayedDay`] : [`${il}islandsPlayedDays`, {
            days: String(Me)
          }]
        }(qe.baf2IslandLastPlayedMs, le),
        ze = void 0 === (We = qe.baf2IslandItems) ? null : 0 === We ? [`${il}islandsItemsNone`] : 1 === We ? [`${il}islandsItemsOne`] : [`${il}islandsItems`, {
          count: String(We)
        }];
      var We;
      const ke = function(ee) {
          return ee ? 1 === ee ? [`${il}islandsWaitingOne`] : [`${il}islandsWaiting`, {
            count: String(ee)
          }] : null
        }(qe.baf2IslandWaiting),
        De = qe.baf2IslandUnreadable,
        Je = qe.baf2IslandCoop,
        ve = hs(qe, Qe, ye, xe, Ve, Ye),
        pe = (0, Me.useRef)(null);
      Zs(null !== me, pe);
      const Ae = () => {
          var ee;
          he(null), null === (ee = pe.current) || void 0 === ee || ee.focus()
        },
        ne = (ee, Pe) => {
          Ae(), null !== ee && He(ee, Pe)
        },
        Ue = (ee, Pe) => Se(`${bQ}${ee}`, {
          time: ty(Se, Pe)
        });
      return (0, sy.jsxs)("li", {
        ref: pe,
        tabIndex: -1,
        className: sq()("Baf2IslandCard", {
          Active: je,
          Pending: ue,
          Shared: void 0 !== Je
        }),
        children: [(0, sy.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, sy.jsx)("strong", {
            className: "Baf2IslandName",
            children: qe.baf2IslandName
          }), je && (0, sy.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Se(`${bQ}islandsOnThis`)
          }), Je && (0, sy.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Se(`${bQ}islandsShared`)
          })]
        }), "member" === (null === Je || void 0 === Je ? void 0 : Je.baf2CoopRole) && (0, sy.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: xs(Se, `${bQ}islandsSharedBy`, {
            owner: Je.baf2CoopOwner
          })
        }), void 0 !== De && (0, sy.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Se("newer" === De ? `${bQ}islandsUnreadable` : `${bQ}islandsDamaged`)
        }), "corrupt" === De && xe && (0, sy.jsx)("p", {
          className: "Baf2IslandStats",
          children: Se(`${bQ}islandsDamagedFull`)
        }), void 0 === De && (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)(Ds, {
            tier: qe.baf2IslandTier,
            t: Se
          }), (0, sy.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, sy.jsx)("span", {
              children: 1 === qe.baf2IslandQuestsDone ? Se(`${bQ}islandsQuestsDoneOne`) : Se(`${bQ}islandsQuestsDone`, {
                count: String(qe.baf2IslandQuestsDone)
              })
            }), (0, sy.jsx)("span", {
              children: 1 === qe.baf2IslandMachines ? Se(`${bQ}islandsMachinesOne`) : Se(`${bQ}islandsMachines`, {
                count: String(qe.baf2IslandMachines)
              })
            }), ze && (0, sy.jsx)("span", {
              children: Se(ze[0], ze[1])
            }), ke && (0, sy.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Se(ke[0], ke[1])
            }), Ke && (0, sy.jsx)("span", {
              children: Se(Ke[0], Ke[1])
            })]
          })]
        }), Je && void 0 === Je.baf2CoopState && "people" !== me && (0, sy.jsx)(Mx, {
          members: Je.baf2CoopMembers,
          t: Se
        }), null === me && (0, sy.jsx)(qx, {
          card: qe,
          answered: Le,
          nowMs: se,
          t: Se
        }), ve.note && (0, sy.jsx)(vs, {
          note: ve.note,
          className: sq()({
            Unreachable: void 0 !== (null === Je || void 0 === Je ? void 0 : Je.baf2CoopState)
          }),
          t: Se
        }), "rename" === me && (0, sy.jsx)(Px, {
          card: qe,
          canRename: "enabled" === ve.rename,
          done: ne,
          t: Se
        }), "delete" === me && (0, sy.jsx)(Nx, {
          card: qe,
          canDelete: "enabled" === ve.delete,
          done: ee => {
            ne(ee, Je ? "delete" : void 0)
          },
          t: Se
        }), "people" === me && (0, sy.jsx)(yx, {
          card: qe,
          view: ve,
          blocked: Ye,
          maxIslands: te,
          answered: Le,
          nowMs: se,
          done: Ae,
          openSocial: Fe,
          t: Se
        }), "leave" === me && (0, sy.jsx)(tx, {
          className: "Leave",
          text: xs(Se, `${bQ}islandsLeaveConfirm`, {
            island: qe.baf2IslandName,
            owner: null !== (Pe = null === (Ne = qe.baf2IslandCoop) || void 0 === Ne ? void 0 : Ne.baf2CoopOwner) && void 0 !== Pe ? Pe : ""
          }),
          ConfirmButton: YY.R,
          confirmLabel: Se(`${bQ}islandsLeaveYes`),
          canConfirm: "enabled" === ve.leave,
          send: () => ex(Ze, qe),
          done: ee => {
            ne(ee, "leave"), null !== ee && je && de()
          },
          t: Se
        }), "unshare" === me && (0, sy.jsx)(tx, {
          className: "Unshare",
          text: xs(Se, `${bQ}islandsStopSharingConfirm`, {
            island: qe.baf2IslandName
          }),
          ConfirmButton: YY.r,
          confirmLabel: Se(`${bQ}islandsStopSharing`),
          canConfirm: "enabled" === ve.unshare,
          send: () => Ze.sendIslandEdit(NP, {
            baf2CoopAction: "unshare",
            baf2IslandId: qe.baf2IslandId
          }),
          done: ee => {
            ne(ee), null !== ee && de()
          },
          t: Se
        }), null === me && !ue && (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": qe.baf2IslandName,
          children: [lx(ve.switch) && (0, sy.jsx)(YY.r, {
            disabled: "enabled" !== ve.switch,
            onClick: Xe,
            children: "tryAgain" === ve.switchLabel ? Se(`${bQ}islandsTryAgain`) : Re.switch > 0 ? Ue("islandsSwitchIn", Re.switch) : Se(`${bQ}islandsSwitch`)
          }), lx(ve.rename) && (0, sy.jsx)(YY.e, {
            disabled: "enabled" !== ve.rename,
            onClick: () => {
              he("rename")
            },
            children: Se(`${bQ}islandsRename`)
          }), lx(ve.people) && (0, sy.jsx)(YY.e, {
            disabled: "enabled" !== ve.people,
            onClick: () => {
              he("people")
            },
            children: Se("players" === ve.peopleLabel ? `${bQ}islandsPlayersButton` : `${bQ}islandsInviteButton`)
          }), lx(ve.unshare) && (0, sy.jsx)(YY.e, {
            disabled: "enabled" !== ve.unshare,
            onClick: () => {
              he("unshare")
            },
            children: Se(`${bQ}islandsStopSharing`)
          }), lx(ve.dismiss) && (0, sy.jsx)(YY.e, {
            disabled: "enabled" !== ve.dismiss,
            onClick: () => {
              He(ex(Ze, qe), "dismiss"), je && de()
            },
            children: Se(`${bQ}islandsDismiss`)
          }), lx(ve.leave) && (0, sy.jsx)(YY.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ve.leave,
            onClick: () => {
              he("leave")
            },
            children: je && Re.switch > 0 ? Ue("islandsLeaveIn", Re.switch) : Se(`${bQ}islandsLeave`)
          }), lx(ve.delete) && (0, sy.jsx)(YY.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== ve.delete,
            onClick: () => {
              he("delete")
            },
            children: Re.change > 0 && ve.deleteWaits ? Ue("islandsDeleteIn", Re.change) : Se(`${bQ}islandsDelete`)
          })]
        })]
      })
    }
    const Qx = "buildAFactory2Game:";

    function xx(ee) {
      let {
        invite: Pe,
        actions: Ne,
        full: qe,
        maxIslands: ye,
        waitSeconds: Ye,
        focus: te,
        focused: le,
        join: se,
        decline: Qe,
        t: xe
      } = ee;
      const [Re, Le] = (0, Me.useState)(!1), me = (0, Me.useRef)(null);
      Zs(Re, me), (0, Me.useEffect)((() => {
        var ee;
        te && (Le(!0), null === (ee = me.current) || void 0 === ee || ee.focus(), le())
      }), [te, le]);
      const he = function(ee, Pe, Ne, Me, qe) {
          return Ne ? {
            join: !1,
            note: {
              key: `${il}islandsJoinTooMany`,
              params: {
                max: String(Me)
              }
            }
          } : ee.baf2InvitePlayers >= qe ? {
            join: !1,
            note: {
              key: `${il}islandsJoinFull`
            }
          } : {
            join: Pe.switch,
            note: null
          }
        }(Pe, Ne, qe, ye, 10),
        ue = Pe.baf2InviteIsland,
        He = Pe.baf2InvitePlayers,
        Xe = () => {
          var ee;
          Le(!1), null === (ee = me.current) || void 0 === ee || ee.focus()
        },
        de = Ye > 0 && null === he.note ? xe(`${Qx}islandsJoinIn`, {
          time: ty(xe, Ye)
        }) : xe(`${Qx}islandsJoin`);
      return (0, sy.jsxs)("li", {
        ref: me,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Re ? Fs(Xe) : {},
        children: [(0, sy.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, sy.jsx)("strong", {
            className: "Baf2IslandName",
            children: ue
          })
        }), (0, sy.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: xs(xe, `${Qx}islandsInvitedBy`, {
            owner: Pe.baf2InviteOwner
          })
        }), (0, sy.jsx)(Ds, {
          tier: Pe.baf2InviteTier,
          t: xe
        }), (0, sy.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, sy.jsx)("span", {
            children: 1 === He ? xe(`${Qx}islandsPlayersCountOne`) : xe(`${Qx}islandsPlayersCount`, {
              count: String(He)
            })
          })
        }), he.note && (0, sy.jsx)(vs, {
          note: he.note,
          t: xe
        }), Re && (0, sy.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: xs(xe, `${Qx}islandsJoinConfirm`, {
            island: ue
          })
        }), !Re && (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": ue,
          children: [(0, sy.jsx)(YY.r, {
            disabled: !he.join,
            onClick: () => {
              var ee;
              Le(!0), null === (ee = me.current) || void 0 === ee || ee.focus()
            },
            children: de
          }), (0, sy.jsx)(YY.e, {
            onClick: Qe,
            children: xe(`${Qx}islandsDecline`)
          })]
        }), Re && (0, sy.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, sy.jsx)(YY.r, {
            disabled: !he.join,
            onClick: se,
            children: xe(`${Qx}islandsJoinYes`)
          }), (0, sy.jsx)(YY.e, {
            onClick: Xe,
            children: xe(`${Qx}islandsCancel`)
          })]
        })]
      })
    }

    function Rx(ee) {
      let {
        invites: Pe,
        actions: Ne,
        full: Me,
        maxIslands: qe,
        waitSeconds: ye,
        focus: Ye,
        focused: te,
        leave: le,
        declined: se,
        t: Qe
      } = ee;
      const xe = XY();
      return (0, sy.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, sy.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Qe(`${Qx}islandsInvitesTitle`)
        }), (0, sy.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Pe.map((ee => {
            const Pe = ee.baf2InviteId;
            return (0, sy.jsx)(xx, {
              invite: ee,
              actions: Ne,
              full: Me,
              maxIslands: qe,
              waitSeconds: ye,
              focus: Ye === Pe,
              focused: te,
              join: () => {
                xe.send(NP, {
                  baf2CoopAction: "accept",
                  baf2InviteId: Pe
                }), le()
              },
              decline: () => {
                xe.send(NP, {
                  baf2CoopAction: "decline",
                  baf2InviteId: Pe
                }), se(Pe)
              },
              t: Qe
            }, Pe)
          }))
        })]
      })
    }
    const Lx = "buildAFactory2Game:";

    function mx(ee) {
      let {
        cards: Pe,
        activeName: Ne,
        canStart: qe,
        waitSeconds: ye,
        leave: Ye,
        t: te
      } = ee;
      const le = XY(),
        [se, Qe] = (0, Me.useState)(!1),
        [xe, Re] = (0, Me.useState)(""),
        Le = (0, Me.useRef)(null);
      Zs(se, Le), (0, Me.useEffect)((() => {
        var ee;
        se && (null === (ee = Le.current) || void 0 === ee || ee.focus())
      }), [se]);
      const me = Ps(Pe),
        he = bl(xe),
        ue = es(he),
        He = () => {
          qe && !ue && (le.send(PP, {
            baf2IslandsAction: "new",
            baf2IslandName: he === me ? "" : he
          }), Ye())
        },
        Xe = () => {
          var ee;
          Qe(!1), null === (ee = Le.current) || void 0 === ee || ee.focus()
        };
      return (0, sy.jsxs)("li", {
        ref: Le,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...se ? Fs(Xe) : {},
        children: [(0, sy.jsx)("strong", {
          className: "Baf2IslandName",
          children: te(`${Lx}islandsNewTitle`)
        }), !se && (0, sy.jsx)("p", {
          className: "Baf2IslandStats",
          children: te(`${Lx}islandsNewNote`)
        }), se && (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: xs(te, `${Lx}islandsNewConfirm`, {
              name: Ne
            })
          }), (0, sy.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [te(`${Lx}islandsNewNameLabel`), (0, sy.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: xe,
              placeholder: me,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Ss,
              onChange: ee => {
                Re(ee.target.value)
              },
              ...Vs(He, Xe)
            })]
          }), ue && (0, sy.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: te(`${Lx}islandsNameReserved`)
          })]
        }), (0, sy.jsxs)("div", {
          className: sq()("Baf2IslandButtons", {
            Stacked: se
          }),
          children: [(0, sy.jsx)(YY.r, {
            disabled: !qe || se && ue,
            onClick: () => {
              if (!se) return Re(me), void Qe(!0);
              He()
            },
            children: ye > 0 ? te(`${Lx}islandsNewIn`, {
              time: ty(te, ye)
            }) : te(se ? `${Lx}islandsNewConfirmButton` : `${Lx}islandsNew`)
          }), se && (0, sy.jsx)(YY.e, {
            onClick: Xe,
            children: te(`${Lx}islandsCancel`)
          })]
        })]
      })
    }

    function hx(ee) {
      var Pe, Ne;
      let {
        message: qe,
        arrivedAtMs: ye,
        close: Ye,
        leave: te,
        openSocial: le
      } = ee;
      const se = XY(),
        {
          t: Qe
        } = (0, Lq.D)(),
        xe = ks(1e3),
        [Re, Le] = (0, Me.useState)(null),
        [me, he] = (0, Me.useState)(new Map),
        [ue, He] = (0, Me.useState)(new Set),
        Xe = qe.baf2IslandCards,
        de = function(ee, Pe, Ne, Me) {
          return (null !== ee && void 0 !== ee ? ee : []).filter((ee => Pe + ee.baf2InviteLeftMs > Ne && !Me.has(ee.baf2InviteId)))
        }(qe.baf2IslandsInvites, ye, xe, ue),
        Ve = de.map((ee => ee.baf2InviteId)).join(" "),
        Fe = (0, Me.useRef)(null),
        Se = Ks(Fe);
      zs(), (0, Me.useEffect)((() => {
        var ee, Pe;
        null !== (ee = Fe.current) && void 0 !== ee && ee.contains(document.activeElement) || (null === (Pe = Fe.current) || void 0 === Pe || Pe.focus())
      }), [qe, Ve]), (0, Me.useEffect)((() => {
        he((ee => function(ee, Pe, Ne, Me) {
          const qe = new Map;
          for (const ye of Pe) {
            const Pe = ee.get(ye.baf2IslandId);
            Pe && (void 0 !== Pe.untilGone || Me < Pe.answer) && ls(Pe, ye, Ne) && qe.set(ye.baf2IslandId, Pe)
          }
          return qe.size === ee.size ? ee : qe
        }(ee, qe.baf2IslandCards, Date.now(), qe.baf2IslandsAnswered)))
      }), [qe]);
      const Ze = al(ye, qe.baf2IslandsWaitMs, xe),
        je = qe.baf2IslandsBlocked,
        Ke = ys(je, Ze),
        ze = function(ee, Pe) {
          const Ne = ys(ee, 0);
          return {
            switch: Ne.switch ? Pe : 0,
            change: Ne.change ? Pe : 0
          }
        }(je, Ze),
        We = Xe.length >= qe.baf2IslandsMax,
        ke = Xe.length > 0,
        De = function(ee, Pe, Ne) {
          return ee + Math.max(0, Ne - Pe)
        }(qe.baf2IslandsNowMs, ye, xe),
        Je = null !== (Pe = null === (Ne = Xe.find((ee => ee.baf2IslandActive))) || void 0 === Ne ? void 0 : Ne.baf2IslandName) && void 0 !== Pe ? Pe : "",
        ve = function(ee) {
          const Pe = ee.filter(ms).length;
          return Pe <= 1 && Pe < ee.length
        }(Xe),
        pe = !0 === qe.baf2IslandsCoop,
        Ae = function(ee, Pe) {
          const Ne = ee.find((ee => ee.baf2IslandActive)),
            Me = null === Ne || void 0 === Ne ? void 0 : Ne.baf2IslandCoop;
          return Ne && "member" === (null === Me || void 0 === Me ? void 0 : Me.baf2CoopRole) ? {
            key: `${il}islandsKeepOwnMember`,
            names: {
              owner: Me.baf2CoopOwner,
              island: Ne.baf2IslandName
            }
          } : {
            key: Pe ? `${il}islandsKeepOwn` : `${il}islandsKeepOwnSolo`
          }
        }(Xe, pe),
        [ne, Ue] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        void 0 !== qe.baf2IslandsFocusInvite && Ue(qe.baf2IslandsFocusInvite)
      }), [qe]);
      const we = (0, Me.useCallback)((() => {
          Ue(null)
        }), []),
        Ee = Re ? Xe.find((ee => ee.baf2IslandId === Re.id)) : void 0,
        Te = Re && Ee && "hidden" !== hs(Ee, Ke, ve, We, pe, je)[Re.mode] ? Re : null;
      return (0, sy.jsx)(yY.c, {
        close: Ye,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, sy.jsxs)("section", {
          ref: Fe,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Se ? {
            marginTop: `${Se.marginTop}px`,
            maxHeight: `${Se.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Qe(`${Lx}islandsTitle`)
              }), ke && (0, sy.jsx)("p", {
                children: Qe(`${Lx}islandsSubtitle`, {
                  count: String(Xe.length),
                  max: String(qe.baf2IslandsMax)
                })
              })]
            }), (0, sy.jsx)(YY.l, {
              ariaLabel: Qe(`${Lx}islandsClose`),
              onClick: Ye
            })]
          }), (0, sy.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== je && (0, sy.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: xs(Qe, Ns(je, Ms(Xe)), {
                island: Je
              })
            }), ke && de.length > 0 && (0, sy.jsx)(Rx, {
              invites: de,
              actions: Ke,
              full: We,
              maxIslands: qe.baf2IslandsMax,
              waitSeconds: ze.switch,
              focus: ne,
              focused: we,
              leave: te,
              declined: ee => {
                He((Pe => new Set(Pe).add(ee)))
              },
              t: Qe
            }), ke && (0, sy.jsxs)(sy.Fragment, {
              children: [We && (0, sy.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Qe(`${Lx}islandsFull`, {
                  max: String(qe.baf2IslandsMax)
                })
              }), (0, sy.jsx)("p", {
                className: "Baf2IslandsNote",
                children: xs(Qe, Ae.key, Ae.names)
              }), (0, sy.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Xe.map((ee => {
                  const Pe = ee.baf2IslandId;
                  return (0, sy.jsx)(sx, {
                    card: ee,
                    keepOwn: ve,
                    coopOn: pe,
                    openSocial: le,
                    blocked: je,
                    maxIslands: qe.baf2IslandsMax,
                    serverNowMs: De,
                    nowMs: xe,
                    actions: Ke,
                    full: We,
                    waits: ze,
                    answered: qe.baf2IslandsAnswered,
                    mode: (null === Te || void 0 === Te ? void 0 : Te.id) === Pe ? Te.mode : null,
                    setMode: ee => {
                      Le(null === ee ? null : {
                        id: Pe,
                        mode: ee
                      })
                    },
                    pending: ls(me.get(Pe), ee, xe),
                    onSent: (Ne, Me) => {
                      he((qe => {
                        const ye = {
                          atMs: Date.now(),
                          from: ee.baf2IslandName,
                          answer: Ne
                        };
                        return new Map(qe).set(Pe, Me ? {
                          ...ye,
                          untilGone: Me
                        } : ye)
                      }))
                    },
                    leave: te,
                    switchTo: () => {
                      se.send(PP, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: Pe
                      }), te()
                    },
                    t: Qe
                  }, Pe)
                })), !We && (0, sy.jsx)(mx, {
                  cards: Xe,
                  activeName: Je,
                  canStart: Ke.change,
                  waitSeconds: ze.change,
                  leave: te,
                  t: Qe
                })]
              })]
            })]
          })]
        })
      })
    }
    var ux = Ne(5060);
    const Hx = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        LN: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Xx = Object.keys(Hx),
      dx = new Set([...Object.keys(EP), ...[...ZP.Press.recipes, ...ZP["Wire Mill"].recipes].map((ee => ee.output))]),
      Vx = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Fx = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Sx = / Bar$|Alloy$/,
      Zx = /Porkchop|Beef|Mutton|Venison|Steak/,
      jx = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Kx = (0, Me.memo)((function(ee) {
      let {
        item: Pe,
        name: Ne,
        amount: Me,
        selected: qe,
        small: ye,
        onPick: Ye
      } = ee;
      return (0, sy.jsxs)("button", {
        type: "button",
        className: sq()("Baf2TermTile", {
          On: qe,
          Small: ye
        }),
        "aria-label": `${Ne}: ${Me}`,
        "aria-pressed": qe,
        onClick: () => {
          Ye(Pe)
        },
        children: [(0, sy.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2TermCount",
          children: yy(Me, 1e4)
        }), !ye && (0, sy.jsx)("span", {
          className: "Baf2TermName",
          children: Ne
        })]
      })
    }));

    function zx(ee) {
      let {
        store: Pe,
        close: Ne,
        send: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), {
        isTouchScreen: Ye
      } = (0, qq.m)(["isTouchScreen"]);
      ! function(ee) {
        const [Pe, Ne] = (0, Me.useState)(ee.version);
        (0, Me.useEffect)((() => (Ne(ee.version), ee.subscribe((() => {
          Ne(ee.version)
        })))), [ee])
      }(Pe);
      const [te, le] = (0, Me.useState)("all"), [se, Qe] = (0, Me.useState)(!1), [xe, Re] = (0, Me.useState)(""), [Le, me] = (0, Me.useState)(""), [he, ue] = (0, Me.useState)(null), [He, Xe] = (0, Me.useState)(!1), [de, Ve, Fe] = function() {
        const ee = (0, Me.useRef)(null),
          [Pe, Ne] = (0, Me.useState)(!1),
          qe = () => {
            const Pe = ee.current;
            Ne(null !== Pe && Pe.scrollLeft + Pe.clientWidth < Pe.scrollWidth - 1)
          };
        return (0, Me.useEffect)(qe), (0, Me.useEffect)((() => {
          const Pe = ee.current;
          if (!Pe) return;
          const Ne = new ResizeObserver(qe);
          return Ne.observe(Pe), () => {
            Ne.disconnect()
          }
        }), []), [ee, Pe, qe]
      }(), Se = (0, Me.useMemo)((() => new Map), [ye]), Ze = ee => {
        let Pe = Se.get(ee);
        return void 0 === Pe && (Pe = function(ee, Pe) {
          const Ne = /^(.+) \((.+)\)$/.exec(ee);
          return Ne ? Pe(Ne[2], Ne[1]) : ee
        }((0, Gq.f)(ye, ee), ((ee, Pe) => ye("buildAFactory2Game:terminalTileKind", {
          kind: ee,
          base: Pe
        }))), Se.set(ee, Pe)), Pe
      }, je = Pe.isReadOnly(), Ke = He && !je, ze = Pe.recent(), We = Pe.items(), ke = Le.trim().toLowerCase(), De = Ke ? Pe.heldItems(he) : ("recent" === te ? ze : We).filter((ee => {
        const Pe = Ze(ee);
        return ("all" === te || "recent" === te || function(ee) {
          return aq(ee) ? "farm" : Vx.test(ee) ? "nuclear" : Sx.test(ee) ? "bars" : Zx.test(ee) ? "farm" : Fx.test(ee) ? "LN" : dx.has(ee) ? "parts" : jx.test(ee) ? "farm" : "other"
        }(ee) === te) && ("" === ke || Pe.toLowerCase().includes(ke)) && ("" === xe || Pe.toUpperCase().startsWith(xe))
      })), Je = new Set(We.map((ee => Ze(ee).charAt(0).toUpperCase()))), ve = ee => Ke ? Pe.heldAmount(ee) : Pe.amount(ee), pe = !Ke && "recent" !== te && ze.length > 0, Ae = function(ee, Pe) {
        return null !== ee && Pe.includes(ee) ? ee : null
      }(he, pe ? [...De, ...ze] : De), ne = null === Ae ? 0 : Pe.amount(Ae), Ue = null === Ae ? 0 : ve(Ae), we = (0, Me.useCallback)((ee => {
        ue((Pe => Pe === ee ? null : ee))
      }), []), Ee = ee => Ue > 0 || Ke && null === Ae && "fill" === ee && De.length > 0, Te = Ke ? [
        ["one", ye("buildAFactory2Game:terminalStoreOne")],
        ["stack", ye("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", ye(null === Ae ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", ye("buildAFactory2Game:terminalTakeOne")],
        ["stack", ye("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", ye("buildAFactory2Game:terminalFill")]
      ], oe = Ke ? ye("buildAFactory2Game:terminalStoreEmpty") : "" !== xe ? ye("buildAFactory2Game:terminalEmptyLetter", {
        letter: xe
      }) : "" !== ke ? ye("buildAFactory2Game:terminalEmptySearch", {
        query: Le
      }) : ye("buildAFactory2Game:terminalEmpty");
      return (0, sy.jsx)(yY.c, {
        close: Ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              children: [(0, sy.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: ye(Pe.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, sy.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, sy.jsx)("span", {
                  className: sq()({
                    Off: Ke
                  }),
                  children: ye("buildAFactory2Game:terminalSubtitle", {
                    count: String(Pe.siloCount())
                  })
                }), !je && (0, sy.jsx)("span", {
                  className: sq()({
                    Off: !Ke
                  }),
                  children: ye("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !je && (0, sy.jsx)(ux.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: ye("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: ye("buildAFactory2Game:terminalModeStore")
              }],
              value: Ke ? "store" : "take",
              onChange: ee => {
                Xe("store" === ee), ue(null)
              },
              ariaLabel: ye("buildAFactory2Game:terminalModes")
            }), (0, sy.jsx)(YY.l, {
              onClick: Ne
            })]
          }), (0, sy.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, sy.jsxs)("div", {
              className: sq()("Baf2TermTools", {
                Hidden: Ke
              }),
              children: [(0, sy.jsx)("div", {
                ref: de,
                className: sq()("Baf2TermChips", {
                  MoreRight: Ve
                }),
                onScroll: Fe,
                children: se ? (0, sy.jsxs)(sy.Fragment, {
                  children: [(0, sy.jsx)("button", {
                    type: "button",
                    "aria-label": ye("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Qe(!1), Re("")
                    },
                    children: "\u2190"
                  }), [...Je].sort().map((ee => (0, sy.jsx)("button", {
                    type: "button",
                    className: sq()({
                      On: xe === ee
                    }),
                    onClick: () => {
                      Re(xe === ee ? "" : ee)
                    },
                    children: ee
                  }, ee)))]
                }) : (0, sy.jsxs)(sy.Fragment, {
                  children: [(0, sy.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Qe(!0)
                    },
                    children: ye("buildAFactory2Game:terminalLetters")
                  }), Xx.map((ee => (0, sy.jsx)("button", {
                    type: "button",
                    className: sq()({
                      On: te === ee
                    }),
                    onClick: () => {
                      le(ee)
                    },
                    children: ye(Hx[ee])
                  }, ee)))]
                })
              }), !Ye && (0, sy.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Le,
                placeholder: ye("buildAFactory2Game:terminalSearch"),
                "aria-label": ye("buildAFactory2Game:terminalSearch"),
                onChange: ee => {
                  me(ee.target.value)
                },
                onKeyDown: ee => {
                  ee.stopPropagation()
                }
              }), (0, sy.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": ye("buildAFactory2Game:terminalResort"),
                title: ye("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Pe.resort()
                },
                children: "\u21c5"
              })]
            }), pe && (0, sy.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, sy.jsx)("span", {
                children: ye(Hx.recent)
              }), ze.map((ee => (0, sy.jsx)(Kx, {
                item: ee,
                name: Ze(ee),
                amount: Pe.amount(ee),
                selected: Ae === ee,
                small: !0,
                onPick: we
              }, ee)))]
            }), (0, sy.jsx)("div", {
              className: "Baf2TermTiles",
              children: De.length > 0 ? De.map((ee => (0, sy.jsx)(Kx, {
                item: ee,
                name: Ze(ee),
                amount: ve(ee),
                selected: Ae === ee,
                onPick: we
              }, ee))) : (0, sy.jsx)("p", {
                className: "Baf2TermEmpty",
                children: oe
              })
            }), (0, sy.jsxs)("div", {
              className: sq()("Baf2TermActions", {
                Hidden: Ke && 0 === De.length
              }),
              children: [(0, sy.jsx)("span", {
                className: "Baf2TermPicked",
                children: je ? (0, sy.jsxs)(sy.Fragment, {
                  children: [null !== Ae && ne > 0 ? Ze(Ae) : ye("buildAFactory2Game:terminalVisiting"), (0, sy.jsx)("small", {
                    children: ye("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Ae ? (0, sy.jsxs)(sy.Fragment, {
                  children: [Ze(Ae), (0, sy.jsx)("small", {
                    children: ye("buildAFactory2Game:terminalStored", {
                      amount: ne.toLocaleString()
                    })
                  })]
                }) : ye(Ke ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !je && Te.map((ee => {
                let [Ne, Me] = ee;
                const ye = "fill" === Ne ? YY.m : YY.e;
                return (0, sy.jsx)(ye, {
                  className: "Baf2TermTake",
                  disabled: !Ee(Ne),
                  onClick: () => {
                    (ee => {
                      Ee(ee) && qe(null === Ae ? Pe.putAll() : Ke ? Pe.put(ee, Ae) : Pe.take(ee, Ae))
                    })(Ne)
                  },
                  children: Me
                }, Ne)
              }))]
            })]
          })]
        })
      })
    }

    function Wx(ee) {
      let {
        kind: Pe,
        icon: Ne,
        label: Me,
        number: qe,
        preview: ye,
        note: Ye,
        tone: te = null,
        share: le,
        onExplain: se
      } = ee;
      return (0, sy.jsxs)("button", {
        type: "button",
        className: sq()("NxLane", Pe, {
          Warn: "warn" === te,
          Danger: "danger" === te
        }),
        onClick: se,
        children: [(0, sy.jsxs)("span", {
          className: "NxLaneHead",
          children: [Ne, (0, sy.jsx)("span", {
            className: "NxLaneLabel",
            children: Me
          })]
        }), (0, sy.jsxs)("span", {
          className: "NxLaneNum",
          children: [qe, ye && (0, sy.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", ye]
          })]
        }), (0, sy.jsx)("span", {
          className: "NxLaneNote",
          children: Ye
        }), void 0 !== le && (0, sy.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, le)) + "%"
          }
        })]
      })
    }

    function kx(ee) {
      let {
        kind: Pe,
        step: Ne,
        short: Me,
        planned: qe
      } = ee;
      return (0, sy.jsx)("i", {
        className: sq()("NxPipe", Pe, `Step${Ne}`, {
          Short: Me,
          Planned: qe
        }),
        "aria-hidden": "true"
      })
    }

    function Dx(ee) {
      let {
        max: Pe,
        bands: Ne,
        ticks: Me,
        now: qe,
        settle: ye,
        settleTone: Ye,
        onExplain: te
      } = ee;
      const le = ee => Math.max(0, Math.min(Pe, ee)) / Pe * 100 + "%";
      let se = 0;
      return (0, sy.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: te,
        children: [(0, sy.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Ne.map((ee => {
            const Pe = {
              bottom: le(se),
              height: `calc(${le(ee.upTo)} - ${le(se)})`
            };
            return se = ee.upTo, (0, sy.jsx)("i", {
              className: sq()("NxGaugeBand", ee.kind),
              style: Pe
            }, ee.kind)
          })), null !== qe && (0, sy.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: le(qe)
            }
          }), void 0 !== ye && null !== ye && (0, sy.jsx)("i", {
            className: sq()("NxGaugeSettle", {
              Bad: "bad" === Ye
            }),
            style: {
              bottom: le(ye)
            }
          })]
        }), (0, sy.jsx)("span", {
          className: "NxGaugeTicks",
          children: Me.map((ee => (0, sy.jsx)("small", {
            style: {
              bottom: le(ee)
            },
            children: ee
          }, ee)))
        })]
      })
    }

    function Jx(ee) {
      const [Pe, Ne] = (0, Me.useState)(null), [qe, ye] = (0, Me.useState)((() => {
        try {
          return null === window.localStorage.getItem(ee)
        } catch {
          return !1
        }
      })), Ye = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => () => {
        null !== Ye.current && clearTimeout(Ye.current)
      }), []);
      const te = (0, Me.useCallback)((Pe => {
          Ne(Pe), ye(!1);
          try {
            window.localStorage.setItem(ee, "1")
          } catch {}
          null !== Ye.current && clearTimeout(Ye.current), Ye.current = setTimeout((() => {
            Ye.current = null, Ne(null)
          }), 5e3)
        }), [ee]),
        le = (0, Me.useCallback)(((Pe, Ne) => {
          const Me = `${ee}:${Pe}`;
          try {
            if (null !== window.localStorage.getItem(Me)) return;
            window.localStorage.setItem(Me, "1")
          } catch {
            return
          }
          te(Ne)
        }), [te, ee]);
      return {
        explained: Pe,
        hinting: qe,
        explain: te,
        explainOnce: le
      }
    }

    function vx(ee) {
      let {
        text: Pe,
        tone: Ne,
        explained: Me
      } = ee;
      return (0, sy.jsxs)("p", {
        className: sq()("NxStatus", null === Me ? Ne : "Explain"),
        "aria-live": "polite",
        children: [null !== Me && (0, sy.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Me && void 0 !== Me ? Me : Pe]
      })
    }
    const px = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Ax(ee, Pe) {
      const Ne = Number(ee[Pe]);
      return 1 === Ne || 2 === Ne || 3 === Ne ? Ne : 0
    }

    function nx(ee) {
      return !!Nl("reactor", ee.baf2RxNeed) || void 0 !== ee.baf2RxLayout && ee.baf2RxNeed.some((ee => {
        let [Pe, Ne] = ee;
        return Ne > 0 && px.includes(Pe)
      }))
    }
    const Ux = "buildAFactory2Game:";

    function wx(ee) {
      let {
        status: Pe,
        store: Ne,
        busy: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)();
      return function(ee) {
        return 0 !== (ee.baf2RxFlags & Ue) && (!ee.baf2RxFormed || void 0 !== ee.baf2RxLayout)
      }(Pe) ? (0, sy.jsx)(YY.m, {
        disabled: !nx(Pe) || Me,
        onClick: () => {
          Ne.tap("fill", (() => {
            Ne.send("fill")
          }))
        },
        children: qe(void 0 !== Pe.baf2RxLayout ? `${Ux}rxFillLayout` : `${Ux}rxFill`)
      }) : null
    }

    function Ex(ee) {
      let {
        status: Pe,
        store: Ne,
        readOnly: qe,
        bare: ye = !1
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), te = Pe.baf2RxLayout, [le, se, Qe] = Pe.baf2RxDims, xe = (0, Me.useMemo)((() => {
        if (void 0 === te) return 0;
        const ee = Uint8Array.from(te, ((ee, Pe) => Ax(te, Pe)));
        return vt([le - 2, se - 2, Qe - 2], ee).max
      }), [te, le, se, Qe]);
      return void 0 === te ? null : (0, sy.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!ye && (0, sy.jsx)("span", {
          className: "Baf2RxHint",
          children: Ye(`${Ux}rxLayoutLine`, {
            amount: sl(xe)
          })
        }), !qe && (0, sy.jsx)(YY.e, {
          onClick: () => {
            Ne.send("layout", 0)
          },
          children: Ye(`${Ux}rxLayoutHide`)
        })]
      })
    }
    const Tx = "buildAFactory2Game:",
      ox = {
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

    function gx(ee) {
      let {
        id: Pe,
        title: Ne,
        body: Me,
        bodyParams: qe,
        yes: ye,
        cancel: Ye,
        confirm: te
      } = ee;
      const {
        t: le
      } = (0, Lq.D)();
      return (0, sy.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Pe,
        children: [(0, sy.jsx)("h3", {
          id: Pe,
          children: le(Ne)
        }), (0, sy.jsx)("p", {
          children: le(Me, qe)
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, sy.jsx)(YY.i, {
            onClick: Ye,
            children: le(`${Tx}rxCancel`)
          }), (0, sy.jsx)(YY.R, {
            onClick: te,
            children: le(ye)
          })]
        })]
      })
    }

    function Gx(ee) {
      const [Pe, Ne] = (0, Me.useState)((() => ee.get()));
      return (0, Me.useEffect)((() => (Ne(ee.get()), ee.subscribe((() => {
        Ne(ee.get())
      })))), [ee]), Pe
    }

    function rx(ee) {
      let {
        kind: Pe,
        cap: Ne,
        busy: qe = !1,
        whyNot: ye = null,
        apart: Ye
      } = ee;
      const {
        t: te
      } = (0, Lq.D)(), [le, se] = (0, Me.useState)(!1), Qe = null !== ye, xe = (0, Me.useRef)(null);
      if ((0, Me.useEffect)((() => {
          Qe && se(!1)
        }), [Qe]), (0, Me.useLayoutEffect)((() => {
          var ee;
          const Pe = null === (ee = xe.current) || void 0 === ee ? void 0 : ee.firstElementChild;
          Qe ? null === Pe || void 0 === Pe || Pe.setAttribute("aria-disabled", "true") : qe || null === Pe || void 0 === Pe || Pe.removeAttribute("aria-disabled")
        })), !le || Qe) return (0, sy.jsx)("span", {
        ref: xe,
        className: "Baf2RxApartWrap",
        children: (0, sy.jsx)(YY.i, {
          disabled: qe,
          className: sq()({
            Baf2RxNotYet: Qe
          }),
          onClick: () => {
            ye ? ye() : se(!0)
          },
          children: te(`${Tx}rxApart`)
        })
      });
      const Re = "battery" === Pe,
        Le = void 0 === Ne ? `${Tx}batApartConfirmBodyPlan` : `${Tx}batApartConfirmBody`;
      return (0, sy.jsx)(gx, {
        id: `baf2ApartTitle_${Pe}`,
        title: Re ? `${Tx}batApartConfirmTitle` : `${Tx}rxApartConfirmTitle`,
        body: Re ? Le : `${Tx}rxApartConfirmBody`,
        bodyParams: void 0 === Ne ? void 0 : {
          cap: Ne
        },
        yes: `${Tx}rxApart`,
        cancel: () => {
          se(!1)
        },
        confirm: () => {
          se(!1), Ye()
        }
      })
    }

    function Bx(ee) {
      let {
        mood: Pe,
        big: Ne
      } = ee;
      const Me = ox[Pe],
        qe = [];
      return Me.rows.forEach(((ee, Pe) => {
        for (let Ne = 0; Ne < ee.length; Ne++) "." !== ee[Ne] && qe.push((0, sy.jsx)("rect", {
          x: Ne + 1,
          y: Pe + 1,
          width: 1,
          height: 1,
          fill: "w" === ee[Ne] ? "#8fd3ff" : Me.colour
        }, `${Ne},${Pe}`))
      })), (0, sy.jsxs)("svg", {
        className: sq()("Baf2RxFace", {
          Big: Ne,
          Alarm: "alarm" === Pe
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, sy.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, sy.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), qe]
      })
    }

    function Cx(ee) {
      return qy(ee, "+").replace("+", "")
    }

    function fx(ee) {
      let {
        kind: Pe,
        dims: Ne,
        cap: Me,
        disabled: qe,
        compact: ye,
        resize: Ye
      } = ee;
      const {
        t: te
      } = (0, Lq.D)(), {
        min: le,
        max: se
      } = kN(Pe), Qe = Math.min(Me, se), xe = [`${Tx}rxWide`, `${Tx}rxTall`, `${Tx}rxDeep`], Re = {
        w: String(Ne[0]),
        h: String(Ne[1]),
        d: String(Ne[2]),
        blocks: String(ll(Pe, Ne))
      };
      return (0, sy.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, sy.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Ne.map(((ee, Pe) => {
            const ye = Me => {
                const qe = [Ne[0], Ne[1], Ne[2]];
                qe[Pe] = ee + Me, Ye(qe)
              },
              Re = ee >= Qe;
            return (0, sy.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, sy.jsx)("button", {
                type: "button",
                "aria-label": te(`${Tx}rxSmaller`),
                disabled: qe || ee <= le,
                onClick: () => {
                  ye(-1)
                },
                children: "\u2212"
              }), (0, sy.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ee, (0, sy.jsx)("small", {
                  children: te(xe[Pe])
                })]
              }), (0, sy.jsx)("button", {
                type: "button",
                "aria-label": te(`${Tx}rxBigger`),
                disabled: qe || Re,
                onClick: () => {
                  ye(1)
                },
                children: Re && Me < se ? "\ud83d\udd12" : "+"
              })]
            }, xe[Pe])
          }))
        }), !ye && (0, sy.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Pe ? te(`${Tx}rxSizeLine`, {
            ...Re,
            water: String(tl(Ne))
          }) : te(`${Tx}batSizeLine`, Re)
        })]
      })
    }

    function Ix(ee) {
      let {
        on: Pe,
        label: Ne,
        disabled: Me,
        locked: qe,
        pending: ye,
        toggle: Ye
      } = ee;
      return (0, sy.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Pe,
        disabled: Me,
        "aria-disabled": qe || void 0,
        className: sq()("Baf2RxSwitch", {
          On: Pe,
          Locked: qe,
          Pending: ye
        }),
        onClick: Ye,
        children: [(0, sy.jsx)("span", {
          className: "Baf2RxKnob"
        }), Ne]
      })
    }
    const ix = "buildAFactory2Game:",
      Ox = .95;

    function cx(ee, Pe) {
      return 0 !== (ee.baf2RxFlags & Pe)
    }

    function ax(ee) {
      return "cryo" === ee ? yP.m : yP.p
    }

    function bx(ee) {
      var Pe, Ne, Me, qe, ye, Ye, te, le, se;
      return ee.baf2RxCryo ? {
        dR: "cryo",
        usePerS: null !== (qe = ee.baf2RxCryoUse) && void 0 !== qe ? qe : 0,
        needPerS: null !== (ye = ee.baf2RxCryoNeed) && void 0 !== ye ? ye : 0,
        inPerS: null !== (Ye = ee.baf2RxCryoIn) && void 0 !== Ye ? Ye : 0,
        stored: null !== (te = ee.baf2RxCryoStored) && void 0 !== te ? te : 0,
        makersShort: null !== (le = ee.baf2RxMixersShort) && void 0 !== le ? le : 0,
        waterBeside: null !== (se = ee.baf2RxWaterUse) && void 0 !== se ? se : 0,
        pct: ee.baf2RxWater
      } : {
        dR: "water",
        usePerS: null !== (Pe = ee.baf2RxWaterUse) && void 0 !== Pe ? Pe : 0,
        needPerS: null !== (Ne = ee.baf2RxWaterNeed) && void 0 !== Ne ? Ne : 0,
        inPerS: ee.baf2RxWaterIn,
        stored: ee.baf2RxWaterStored,
        makersShort: null !== (Me = ee.baf2RxCondensersShort) && void 0 !== Me ? Me : 0,
        waterBeside: 0,
        pct: ee.baf2RxWater
      }
    }

    function eR(ee) {
      const Pe = "running" === ee.baf2RxState || "idle" === ee.baf2RxState;
      return ee.baf2RxFormed && ee.baf2RxTarget !== ee.baf2RxThrottle && Pe ? PR(ee, ee.baf2RxTarget) : null
    }

    function PR(ee, Pe) {
      const [Ne, Me, qe, , , , ye, , Ye] = ee.baf2RxStats, te = cx(ee, Ae), le = bx(ee), se = le.pct / 100, {
        gen: Qe,
        out: xe,
        load: Re
      } = function(ee, Pe, Ne, Me) {
        const qe = Ne ? jt : 1,
          ye = Math.min(ee.fuelHeat * qe * Math.max(0, Math.min(1, Pe)), ee.size * qe);
        return {
          gen: ye,
          out: ye,
          load: rt(ye, ee.cooling, Me)
        }
      }({
        fuelHeat: Ne,
        cooling: Me,
        size: qe
      }, Pe / 100, te, se), Le = Ct(ye || Jt(...ee.baf2RxDims)), me = ee.baf2RxHeat, he = Math.abs(Re - me), ue = function(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : yP.p;
        const ye = Ne ? jt : 1,
          Ye = Math.min(ee.fuelHeat * ye * Pe / 100, ee.size * ye),
          te = Ye,
          le = ee.fuelHeat * ye,
          se = ee.cooling * Gt(Me.pct / 100),
          Qe = le > 0 && se < ee.size * ye ? Math.floor(100 * se / le) : 100,
          xe = Ye * qe - Me.inPerS;
        return {
          out: te,
          hotAbove: Qe >= 100 ? null : Math.max(0, Qe),
          waterSecs: Me.pct >= 100 && xe > 1e-6 ? Math.max(0, Me.stored) / xe : null
        }
      }({
        fuelHeat: Ne,
        cooling: Me,
        size: qe
      }, Pe, te, {
        pct: le.pct,
        inPerS: le.inPerS,
        stored: le.stored
      }, ax(le.dR));
      return {
        pct: Pe,
        out: xe,
        coolPerS: Qe * ax(le.dR),
        pelletsPerMin: Ye > 0 ? xe / Ye * 60 : 0,
        settle: Re,
        settleS: he > 2 ? Le * Math.log(he / 2) : 0,
        overheatS: Re > 100 && me < 100 ? Le * Math.log((Re - me) / (Re - 100)) : null,
        hotAbove: ue.hotAbove,
        coolantSecs: ue.waterSecs
      }
    }

    function NR(ee) {
      return ee.baf2RxThrottle <= 0 && "running" !== ee.baf2RxState ? 0 : PR(ee, ee.baf2RxTarget).pelletsPerMin / 60
    }

    function MR(ee, Pe) {
      if (ee <= 0 || Pe <= 0) return 0;
      const Ne = ee / Pe;
      return Ne < .25 ? 1 : Ne < .5 ? 2 : Ne < .8 ? 3 : 4
    }

    function qR(ee, Pe) {
      const Ne = {};
      for (const [Me, qe] of Object.entries(Pe.params)) Ne[Me] = "time" === Me ? ty(ee, qe) : "amount" === Me ? sl(qe) : String(Math.round(qe));
      return ee(Pe.key, Ne)
    }

    function yR(ee, Pe) {
      return {
        key: `${ix}${ee}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Pe
      }
    }

    function YR(ee) {
      var Pe;
      const Ne = cx(ee, Ae),
        Me = "running" === ee.baf2RxState,
        qe = Ot(ee),
        ye = ee.baf2RxHeat;
      var Ye;
      if (Me && ye > St) return {
        key: null !== (Ye = qe.fix) && void 0 !== Ye ? Ye : `${ix}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const te = Me ? PR(ee, ee.baf2RxTarget).coolantSecs : null,
        le = "cryo" === bx(ee).dR;
      if (null !== te && te >= 1 && te <= 30) return yR(le ? "rxWarnCryo" : "rxWarnWater", "bad");
      const se = kt(Jt(...ee.baf2RxDims)).waste,
        Qe = Me ? Ml(ee, se, NR(ee)).fullInS : null;
      if (null !== Qe && Qe <= 120 && ee.baf2RxWaste >= .5 * se) return yR("rxWarnWaste", "warn");
      if (null !== te && te >= 1) return yR(le ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: te
      });
      const xe = "noWater" === ee.baf2RxState && ye > St;
      if (ee.baf2RxDamage >= 1 && !xe) return yR("rxDamagedHeals", "warn", {
        pct: ee.baf2RxDamage
      });
      if (ee.baf2RxCryoCut) return yR("rxFix_cryoCut", "warn");
      const Re = bx(ee);
      if ("noWater" === ee.baf2RxState && "cryo" === Re.dR) return yR("noWater" === ee.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Le = qe.fix === `${ix}rxFix_scramCool` || "idle" === ee.baf2RxState && ee.baf2RxTarget <= 0;
      if (Le && ee.baf2RxFuel <= 0) return yR("rxFix_noFuel", "warn");
      if (Le && ee.baf2RxWaterIn <= 0 && (null !== (Pe = ee.baf2RxCryoIn) && void 0 !== Pe ? Pe : 0) <= 0) return yR("rxFix_noWater", "warn");
      const me = qe.fix === `${ix}rxFix_scramCool` ? bt(ee) : null;
      if (null !== me) return {
        key: me.key,
        params: {
          amount: me.amount
        },
        tone: "info"
      };
      if ("running" !== ee.baf2RxState && "idle" !== ee.baf2RxState && null !== qe.fix) return {
        key: qe.fix,
        params: {},
        tone: "scram" === ee.baf2RxState ? "info" : xe ? "bad" : "warn"
      };
      var he;
      if ("idle" === ee.baf2RxState && ee.baf2RxTarget <= 0) return {
        key: null !== (he = qe.fix) && void 0 !== he ? he : `${ix}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const ue = ee.baf2RxCryoStarved;
      if ("cryo" === Re.dR && ue && Re.needPerS > 0 && Re.usePerS < Ox * Re.needPerS) return yR("noWater" === ue ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const He = "cryo" === Re.dR,
        Xe = Re.needPerS > 0 && Re.usePerS < Ox * Re.needPerS;
      if (He ? Xe || Re.makersShort > 0 && Re.pct < 100 : Re.pct < 100) {
        const Pe = He && Xe ? Math.floor(100 * Re.usePerS / Re.needPerS) : Math.min(100, Re.pct);
        if (Re.makersShort > 0) {
          return yR(`${He?"rxCryoShortLine":"rxWaterShortLine"}${1===Re.makersShort?"One":""}${!He&&ee.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Pe,
            count: Re.makersShort
          })
        }
        return yR(He ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Pe
        })
      }
      const de = function(ee) {
        const [Pe, Ne, Me] = ee.baf2RxStats, qe = bx(ee), ye = Bt({
          fuelHeat: Pe,
          cooling: Ne,
          size: Me
        }, "cryo" === qe.dR ? yP.f : 1, !0);
        return Math.max(0, ye * ax(qe.dR) - qe.inPerS)
      }(ee);
      if (Ne && de > 0) return yR("cryo" === Re.dR ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(de)
      });
      if (ye >= ot) return yR("rxHotLine", "warn");
      const Ve = PR(ee, ee.baf2RxTarget);
      var Fe;
      if (null !== Ve.overheatS) return yR("rxWillOverheat", "bad", {
        pct: ee.baf2RxTarget,
        time: Ve.overheatS,
        safe: null !== (Fe = Ve.hotAbove) && void 0 !== Fe ? Fe : 100
      });
      if (Math.abs(Ve.settle - ye) >= 3) return yR("rxSettling", "info", {
        pct: ee.baf2RxTarget,
        heat: Math.round(Ve.settle),
        time: Ve.settleS
      });
      const Se = bt(ee);
      if (null !== Se) return {
        key: Se.key,
        params: {
          amount: Se.amount
        },
        tone: "info"
      };
      const Ze = function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Pe && ("running" !== Pe || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ee.rods ? `${ft}rxLimitNoRods` : `${ft}rxLimit_${Tt(ee)}`
      }({
        rods: ee.baf2RxStats[3],
        ...ct(ee)
      }, ee.baf2RxState, ee.baf2RxOut >= Ox * ee.baf2RxMaxNow, !1);
      if (Ze === `${ix}rxLimit_size`) {
        const [Pe, , Ne, Me] = ee.baf2RxStats, qe = Me > 0 && Pe > 0 ? Math.ceil(Ne / (Pe / Me) - 1e-9) : Me, ye = ee.baf2RxDims.every((ee => ee >= kN("reactor").max));
        if (qe < Me) return yR(ye ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: qe,
          have: Me
        });
        if (ye) return yR("rxLimit_sizeMax", "info")
      }
      return null !== Ze ? {
        key: Ze,
        params: {},
        tone: "info"
      } : yR("rxSteady", "ok", {
        pct: ee.baf2RxTarget
      })
    }

    function tR(ee) {
      var Pe;
      if (ee.melted) return yR("rxMeltedBody", "bad");
      if (-1 === ee.bad) return yR("rxFix_noRoom", "warn");
      if (ee.bad > 0) return yR(1 === ee.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ee.bad
      });
      if (ee.left > 0) {
        const Pe = 1 === ee.left ? "One" : "";
        return yR(ee.canFill ? `rxPlanLeft${Pe}` : `rxPlanLeftNoFill${Pe}`, "info", {
          count: ee.left
        })
      }
      if (0 === ee.rods) return yR("rxLimitNoRods", "warn");
      const Ne = null !== (Pe = ee.idle) && void 0 !== Pe ? Pe : 0;
      return Ne > 0 ? yR(1 === Ne ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Ne
      }) : yR("rxPlanReady", "ok")
    }

    function lR(ee) {
      return Math.floor(Math.max(0, ee[1] - 1) / 2)
    }

    function sR(ee) {
      if (ee >= At && ee < nt) {
        const Pe = ee - At;
        return {
          key: 0 === Pe ? `${ix}rxWhy_rodAlone` : 1 === Pe ? `${ix}rxWhy_rodOne` : `${ix}rxWhy_rod`,
          params: {
            count: String(Pe),
            heat: String(mt * (1 + ht * Pe))
          }
        }
      }
      return ee === nt ? {
        key: `${ix}rxWhy_channel`,
        params: {
          amount: String(Ht)
        }
      } : ee === Ut ? {
        key: `${ix}rxWhy_deadChannel`,
        params: {}
      } : ee === wt ? {
        key: `${ix}rxWhy_graphite`,
        params: {}
      } : {
        key: `${ix}rxWhy_core`,
        params: {}
      }
    }
    const QR = "buildAFactory2Game:";

    function xR(ee, Pe) {
      return 0 !== (ee.baf2RxFlags & Pe)
    }

    function RR(ee) {
      let {
        status: Pe,
        pending: Ne,
        store: Me,
        explain: qe
      } = ee;
      const {
        t: ye
      } = (0, Lq.D)(), Ye = xR(Pe, pe), te = Pe.baf2RxTarget, le = Pe.baf2RxThrottle, se = function(ee) {
        return {
          press: () => {
            ee.throttlePress()
          },
          drag: Pe => {
            ee.throttleDrag(Pe)
          },
          release: () => {
            ee.throttleRelease()
          }
        }
      }(Me), Qe = null === (xe = PR(Pe, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, xe - 10),
        red: xe
      };
      var xe;
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2RxThrottle", {
          Off: Ye
        }),
        onClick: () => {
          Ye && qe(`${QR}rxWhy_startFirst`)
        },
        children: [(0, sy.jsx)("span", {
          className: "HideNarrow",
          children: ye(`${QR}rxThrottle`)
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, sy.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: te,
            disabled: Ye,
            style: Ye ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": ye(`${QR}rxThrottle`),
            onPointerDown: () => {
              se.press();
              const ee = () => {
                window.removeEventListener("pointerup", ee), window.removeEventListener("pointercancel", ee), se.release()
              };
              window.addEventListener("pointerup", ee), window.addEventListener("pointercancel", ee)
            },
            onKeyUp: se.release,
            onChange: ee => {
              se.drag(Number(ee.target.value))
            }
          }), (0, sy.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Qe.amber}%, #ffb020 ${Qe.amber}% ${Qe.red}%, #ff3b30 ${Qe.red}%)`
            },
            "aria-hidden": "true"
          }), (0, sy.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${le}% + ${8*(1-le/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, sy.jsxs)("b", {
          children: [`${te}%`, (0, sy.jsx)("i", {
            className: sq()("Baf2RxPendingDot", {
              On: Ne
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function LR(ee) {
      let {
        status: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), Me = PR(Pe, Pe.baf2RxTarget), qe = bx(Pe).dR, ye = Ne("cryo" === qe ? `${QR}rxRateCryo` : `${QR}rxRateWater`, {
        rate: Cx(Me.coolPerS)
      }), Ye = Ne(`${QR}rxChain`, {
        pct: String(Pe.baf2RxTarget),
        out: sl(Me.out),
        heat: String(Math.round(Me.settle)),
        coolant: ye
      }), te = null !== Me.coolantSecs ? Me.coolantSecs >= 1 ? Ne("cryo" === qe ? `${QR}rxThrottleCryoOut` : `${QR}rxThrottleWaterOut`, {
        time: ty(Ne, Me.coolantSecs)
      }) : Ne("cryo" === qe ? `${QR}rxThrottleCryoDry` : `${QR}rxThrottleWaterDry`) : null;
      return (0, sy.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Ye, null !== te ? (0, sy.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", te]
        }) : (0, sy.jsxs)("span", {
          children: [" \xb7 ", Ne(`${QR}rxChainPellets`, {
            amount: Ql(Me.pelletsPerMin)
          })]
        })]
      })
    }

    function mR(ee) {
      let {
        view: Pe,
        store: Ne,
        explain: qe,
        explainOnce: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), {
        status: te
      } = Pe, [le, se] = (0, Me.useState)(!1), Qe = xR(te, pe), Re = xR(te, Ae), Le = !xR(te, we), me = te.baf2RxHeat > 100;
      return (0, sy.jsxs)(sy.Fragment, {
        children: [(0, sy.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, sy.jsx)(RR, {
            status: te,
            pending: Pe.throttlePending,
            store: Ne,
            explain: qe
          }), (0, sy.jsx)(Ix, {
            on: Re,
            label: Re ? Ye(`${QR}rxOdLeft`, {
              time: ty(Ye, te.baf2RxOdLeft)
            }) : Ye(`${QR}rxOverdrive`),
            locked: Le,
            pending: 0 !== (Pe.pendingFlags & Ae),
            toggle: () => {
              Le ? qe(`${QR}rxOverdriveTier`, {
                amount: String(xe(13))
              }) : Re ? Ne.setFlag(Ae, !1) : Pe.odConfirmed ? Ne.setFlag(Ae, !0) : se(!0)
            }
          }), Qe || Pe.startGuard ? (0, sy.jsx)(YY.r, {
            disabled: Pe.busy.has("start") || Pe.startGuard,
            onClick: () => {
              Ne.tap("start", (() => {
                Ne.setFlag(pe, !1)
              }))
            },
            children: Ye(Pe.startGuard ? `${QR}rxStarting` : `${QR}rxStart`)
          }) : (0, sy.jsx)("span", {
            className: sq()("Baf2RxScram", {
              Pulse: me
            }),
            children: (0, sy.jsx)(YY.R, {
              onClick: () => {
                Ne.shutDown()
              },
              children: Ye(`${QR}rxScram`)
            })
          })]
        }), (0, sy.jsx)(LR, {
          status: te
        }), le && (0, sy.jsx)(gx, {
          id: "baf2RxOdTitle",
          title: `${QR}rxOdConfirmTitle`,
          body: `${QR}rxOdConfirmBody`,
          yes: `${QR}rxOdConfirm`,
          cancel: () => {
            se(!1)
          },
          confirm: () => {
            se(!1), Ne.tap("odConfirm", (() => {
              Ne.confirmOverdrive(), Ne.setFlag(Ae, !0)
            })), ye(`${QR}rxWhy_overdrive`)
          }
        })]
      })
    }

    function hR(ee) {
      let {
        view: Pe,
        store: Ne,
        keepSize: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), {
        status: ye
      } = Pe;
      return (0, sy.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, sy.jsx)(fx, {
          kind: "reactor",
          dims: Pe.dims,
          cap: ye.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ee => {
            Ne.resize(ee)
          }
        }), Me ? (0, sy.jsx)(YY.i, {
          onClick: Me,
          children: qe(`${QR}rxKeepSize`)
        }) : (0, sy.jsxs)(sy.Fragment, {
          children: [(0, sy.jsx)(Ix, {
            on: Pe.guide,
            label: qe(`${QR}rxGuide`),
            toggle: () => {
              Ne.toggleGuide()
            }
          }), xR(ye, Te) && (0, sy.jsx)(Ix, {
            on: Pe.starter,
            label: qe(`${QR}rxStarter`),
            toggle: () => {
              Ne.toggleStarter()
            }
          }), (0, sy.jsx)(wx, {
            status: ye,
            store: Ne,
            busy: Pe.busy.has("fill")
          })]
        })]
      })
    }

    function uR(ee) {
      let {
        need: Pe,
        kind: Ne = "reactor",
        explain: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), ye = Pe.length <= 3, Ye = Pe.reduce(((ee, Pe) => {
        let [, Ne] = Pe;
        return ee + Ne
      }), 0);
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2RxParts", {
          Compact: !ye
        }),
        onClick: () => {
          Me("battery" === Ne ? `${QR}batWhy_store` : `${QR}rxShellHint`)
        },
        children: [Ye > 0 && (0, sy.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Ye ? qe(`${QR}rxBlocksOne`) : qe(`${QR}rxBlocks`, {
            blocks: String(Ye)
          })
        }), 0 === Pe.length ? (0, sy.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: qe("battery" === Ne ? `${QR}batPartsDone` : `${QR}rxShellDone`)
        }) : Pl(Pe).map((ee => {
          let [Pe, Ne, Me] = ee;
          const Ye = function(ee) {
            const Pe = Yl[ee];
            if (void 0 === Pe) return null;
            const [Ne, Me, qe] = ql[Pe].colour.map((ee => Math.round(255 * ee)));
            return `rgb(${Ne}, ${Me}, ${qe})`
          }(Pe);
          return (0, sy.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Gq.f)(qe, Pe),
            children: [(0, sy.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Ye ? {
                visibility: "hidden"
              } : {
                background: Ye
              },
              title: qe(`${QR}rxShopGhost`)
            }), (0, sy.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, sy.jsx)(hq.c, {
                itemName: Pe,
                amount: 0
              })
            }), (0, sy.jsx)("span", {
              className: "Baf2RxChipName",
              children: ye ? `${Ne} ${te=(0,Gq.f)(qe,Pe),te.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Ne
            }), Me >= Ne ? (0, sy.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, sy.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: ye ? qe(`${QR}rxShopShort`, {
                count: String(Ne - Me)
              }) : "\u2212" + (Ne - Me)
            })]
          }, Pe);
          var te
        }))]
      })
    }
    const HR = "buildAFactory2Game:";

    function XR(ee) {
      var Pe, Ne, qe, ye, Ye, te, le;
      let {
        store: se,
        close: Qe
      } = ee;
      const {
        t: xe
      } = (0, Lq.D)(), Re = XY(), Le = Gx(se), {
        explained: me,
        explain: he
      } = Jx("baf2RxExplained"), ue = (0, Me.useCallback)(((ee, Pe) => {
        he(xe(ee, Pe))
      }), [he, xe]), He = null === Le || void 0 === Le ? void 0 : Le.status, Xe = !0 === (null === He || void 0 === He ? void 0 : He.baf2BatReadOnly), de = ee => {
        He && Re.send(Je, ve(He.baf2BatAt, ee))
      }, [Ve, Fe, Se] = null !== (Pe = null === Le || void 0 === Le ? void 0 : Le.dims) && void 0 !== Pe ? Pe : [0, 0, 0], Ze = sl(null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.capacity) && void 0 !== Ne ? Ne : 0), je = !0 === (null === He || void 0 === He ? void 0 : He.baf2BatFormed), Ke = null !== (qe = null === He || void 0 === He ? void 0 : He.baf2BatStored) && void 0 !== qe ? qe : 0, ze = Math.max(1, null !== (ye = null === He || void 0 === He ? void 0 : He.baf2BatIslandCap) && void 0 !== ye ? ye : 1), We = Math.min(100, 100 * Ke / ze), ke = null === He || void 0 === He ? void 0 : He.baf2BatNetPerS, De = function(ee, Pe, Ne) {
        return Ne > 0 && Pe >= Ne ? "full" : void 0 !== ee && ee >= .05 ? "charging" : void 0 !== ee && ee <= -.05 && Pe > 0 ? "draining" : "steady"
      }(ke, Ke, null !== (Ye = null === He || void 0 === He ? void 0 : He.baf2BatIslandCap) && void 0 !== Ye ? Ye : 0), pe = null !== (te = null === He || void 0 === He ? void 0 : He.baf2BatMadePerS) && void 0 !== te ? te : 0, Ae = null !== (le = null === He || void 0 === He ? void 0 : He.baf2BatUsedPerS) && void 0 !== le ? le : 0;
      let ne, Ue = {},
        we = "info";
      if (He)
        if (je) "charging" === De ? (ne = `${HR}batLine_charging`, Ue = {
          time: ty(xe, (ze - Ke) / Math.max(.05, null !== ke && void 0 !== ke ? ke : 0))
        }, we = "ok") : "draining" === De ? (ne = `${HR}batLine_draining`, Ue = {
          time: ty(xe, Ke / Math.max(.05, -(null !== ke && void 0 !== ke ? ke : 0)))
        }, we = "warn") : ne = "full" === De ? `${HR}batLine_full` : Ke <= 0 && Ae > 0 ? `${HR}batLine_empty` : `${HR}batLine_steady`;
        else {
          var Ee;
          const ee = tR({
            left: He.baf2BatNeed.reduce(((ee, Pe) => {
              let [, Ne] = Pe;
              return ee + Ne
            }), 0),
            bad: He.baf2BatBad,
            rods: 1,
            canFill: !0 === He.baf2BatCanFill,
            melted: !1
          });
          ne = ee.key, Ue = {
            count: String(null !== (Ee = ee.params.count) && void 0 !== Ee ? Ee : 0)
          }, we = ee.tone
        }
      else ne = `${HR}batLine_steady`;
      const Te = Math.max(pe, Ae, 1);
      return (0, sy.jsx)(yY.c, {
        close: Qe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, sy.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, sy.jsx)(hq.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, sy.jsxs)("div", {
                children: [(0, sy.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: xe(`${HR}batTitle`)
                }), He && (0, sy.jsxs)("p", {
                  className: sq()("Baf2RxSubtitle", {
                    good: je && "charging" === De,
                    warn: je && "draining" === De
                  }),
                  children: [Ve, "\xd7", Fe, "\xd7", Se, " \xb7 ", xe(je ? `${HR}batState_${De}` : `${HR}rxSubPlanShort`)]
                })]
              })]
            }), (0, sy.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [He && !Xe && (0, sy.jsx)(rx, {
                kind: "battery",
                cap: je ? Ze : void 0,
                busy: null === Le || void 0 === Le ? void 0 : Le.busy.has("apart"),
                apart: () => {
                  se.tap("apart", (() => {
                    de("apart")
                  }))
                }
              }), (0, sy.jsx)(YY.l, {
                onClick: Qe
              })]
            })]
          }), Le && He && (0, sy.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, sy.jsxs)("div", {
              className: sq()("Baf2RxFlow Baf2BatFlow", {
                Plan: !je
              }),
              children: [(0, sy.jsx)(Wx, {
                kind: "Power",
                label: xe(`${HR}batMade`),
                number: je ? `\u26a1 ${sl(pe)}/s` : "\u2014",
                note: xe(`${HR}batMadeNote`),
                share: je ? pe / Te : void 0,
                onExplain: () => {
                  ue(`${HR}batWhy_made`)
                }
              }), (0, sy.jsx)(kx, {
                kind: "Power",
                step: je ? MR(pe, Te) : 0,
                planned: !je
              }), (0, sy.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  ue(`${HR}batWhy_store`)
                },
                children: [(0, sy.jsx)(Dx, {
                  max: 100,
                  bands: [{
                    upTo: je ? We : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, sy.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, sy.jsx)("b", {
                    className: "Baf2BatStored",
                    children: je ? xe(`${HR}batStoredOf`, {
                      amount: sl(Ke),
                      cap: sl(He.baf2BatIslandCap)
                    }) : xe(`${HR}batWillHold`, {
                      cap: Ze
                    })
                  }), (0, sy.jsx)("span", {
                    children: xe(`${HR}batAdds`, {
                      cap: Ze
                    })
                  }), je && (0, sy.jsx)("small", {
                    children: xe(`${HR}batBreakNote`, {
                      cap: Ze
                    })
                  })]
                })]
              }), (0, sy.jsx)(kx, {
                kind: "Power",
                step: je ? MR(Ae, Te) : 0,
                planned: !je
              }), (0, sy.jsx)(Wx, {
                kind: "Power",
                label: xe(`${HR}batUsed`),
                number: je ? `\u26a1 ${sl(Ae)}/s` : "\u2014",
                note: xe(`${HR}batUsedNote`),
                share: je ? Ae / Te : void 0,
                onExplain: () => {
                  ue(`${HR}batWhy_used`)
                }
              })]
            }), (0, sy.jsx)(vx, {
              text: xe(ne, Ue),
              tone: we,
              explained: me
            }), Xe ? (0, sy.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: xe(`${HR}rxNotYours`)
            }) : !je && (0, sy.jsxs)(sy.Fragment, {
              children: [(0, sy.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, sy.jsx)(fx, {
                  kind: "battery",
                  dims: Le.dims,
                  cap: He.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ee => {
                    se.resize(ee)
                  }
                }), (0, sy.jsx)(Ix, {
                  on: Le.guide,
                  label: xe(`${HR}rxGuide`),
                  toggle: () => {
                    se.toggleGuide()
                  }
                }), He.baf2BatCanFill && (0, sy.jsx)(YY.m, {
                  disabled: !Nl("battery", He.baf2BatNeed) || Le.busy.has("fill"),
                  onClick: () => {
                    se.tap("fill", (() => {
                      de("fill")
                    }))
                  },
                  children: xe(`${HR}rxFill`)
                })]
              }), (0, sy.jsx)(uR, {
                need: He.baf2BatNeed,
                kind: "battery",
                explain: ue
              })]
            })]
          })]
        })
      })
    }
    const dR = "buildAFactory2Game:",
      VR = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function FR(ee, Pe) {
      return ee === pt ? null : Pe ? "#4a4440" : ee < nt ? VR[ee - At] : ee === nt ? "#3fd0f0" : ee === Ut ? "#2c3e4c" : "#55585e"
    }

    function SR(ee) {
      let {
        inner: Pe,
        looks: Ne,
        layer: Me,
        setLayer: qe,
        glow: ye,
        melted: Ye,
        explain: te
      } = ee;
      const {
        t: le
      } = (0, Lq.D)(), [se, Qe, xe] = Pe, Re = Math.max(0, Math.min(Qe - 1, Me)), Le = [];
      for (let he = 0; he < xe; he++)
        for (let ee = 0; ee < se; ee++) {
          var me;
          const Pe = null !== (me = Ne[(Re * xe + he) * se + ee]) && void 0 !== me ? me : pt,
            Me = FR(Pe, Ye),
            qe = Pe >= At && Pe < nt;
          Le.push(null === Me ? (0, sy.jsx)("circle", {
            cx: ee + .5,
            cy: he + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ee},${he}`) : (0, sy.jsx)("rect", {
            x: ee + .06,
            y: he + .06,
            width: .88,
            height: .88,
            fill: Me,
            opacity: qe && !Ye ? .5 + .5 * ye : 1,
            onClick: ee => {
              ee.stopPropagation();
              const Ne = sR(Pe);
              te(Ne.key, Ne.params)
            }
          }, `${ee},${he}`))
        }
      return (0, sy.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, sy.jsx)("svg", {
          className: sq()("Baf2RxMapGrid", {
            Melted: Ye
          }),
          viewBox: `0 0 ${Math.max(1,se)} ${Math.max(1,xe)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": le(`${dR}rxWhy_core`),
          onClick: () => {
            te(`${dR}rxWhy_core`, {})
          },
          children: Le
        }), Qe > 1 && (0, sy.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, sy.jsx)("button", {
            type: "button",
            "aria-label": le(`${dR}rxLayerDown`),
            disabled: Re <= 0,
            onClick: () => {
              qe(Re - 1)
            },
            children: "\u25bc"
          }), (0, sy.jsxs)("span", {
            children: [(0, sy.jsx)("span", {
              className: "HideNarrow",
              children: le(`${dR}rxLayer`, {
                n: String(Re + 1),
                of: String(Qe)
              })
            }), (0, sy.jsx)("span", {
              className: "ShowNarrow",
              children: le(`${dR}rxLayerShort`, {
                n: String(Re + 1),
                of: String(Qe)
              })
            })]
          }), (0, sy.jsx)("button", {
            type: "button",
            "aria-label": le(`${dR}rxLayerUp`),
            disabled: Re >= Qe - 1,
            onClick: () => {
              qe(Re + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ZR = "buildAFactory2Game:",
      jR = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Zt,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: it,
        kind: "red"
      }],
      KR = [50, Zt, 100];

    function zR(ee) {
      let {
        stats: Pe,
        t: Ne,
        explain: Me
      } = ee;
      const qe = Tt(Pe),
        ye = Math.max(1, Pe.fuelHeat, Pe.cooling, Pe.size),
        Ye = [
          ["fuel", `${ZR}rxBarRods`, Pe.fuelHeat],
          ["cooling", `${ZR}rxBarCooling`, Pe.cooling],
          ["size", `${ZR}rxBarSize`, Pe.size]
        ];
      return (0, sy.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Me(`${ZR}rxWhy_bars`)
        },
        children: [(0, sy.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Ne(`${ZR}rxMost`, {
            amount: sl(Math.min(Pe.fuelHeat, Pe.cooling, Pe.size))
          })
        }), (0, sy.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Ye.map((ee => {
            let [Pe, Me, Ye] = ee;
            return (0, sy.jsxs)("span", {
              className: sq()("Baf2RxMostBar", Pe, {
                Low: Pe === qe
              }),
              children: [(0, sy.jsx)("small", {
                children: Ne(Me)
              }), (0, sy.jsx)("i", {
                children: (0, sy.jsx)("b", {
                  style: {
                    width: 100 * Ye / ye + "%"
                  }
                })
              })]
            }, Pe)
          }))
        })]
      })
    }

    function WR(ee) {
      var Pe;
      let {
        view: Ne,
        heat: qe,
        settle: ye,
        settleLine: Ye,
        settleBad: te,
        explain: le
      } = ee;
      const {
        t: se
      } = (0, Lq.D)(), {
        status: Qe
      } = Ne, xe = Qe.baf2RxAt.join(","), [Re, Le] = (0, Me.useState)((() => lR(Ne.inner)));
      (0, Me.useEffect)((() => {
        Le(lR(Ne.inner))
      }), [xe, Ne.inner[1]]);
      const me = null !== (Pe = Ne.plan) && void 0 !== Pe ? Pe : ct(Qe),
        he = Ne.plan ? Ne.plan.powerPerUnit : Qe.baf2RxStats[8],
        ue = null === qe ? null : "alarm" === (He = It(Qe)) ? "red" : "hot" === He ? "hot" : "warm" === He ? "warm" : "cold";
      var He;
      const Xe = !Qe.baf2RxFormed && function(ee, Pe) {
          return 0 !== (ee.baf2RxFlags & Pe)
        }(Qe, ne),
        de = Qe.baf2RxDamage,
        Ve = Qe.baf2RxDamageTrend;
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2RxCore", null !== ue && void 0 !== ue ? ue : "plan"),
        children: [(0, sy.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, sy.jsx)(SR, {
            inner: Ne.inner,
            looks: Ne.looks,
            layer: Re,
            setLayer: Le,
            glow: Qe.baf2RxFormed ? Qe.baf2RxThrottle / 100 : 1,
            melted: Xe,
            explain: le
          }), (0, sy.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              le(`${ZR}rxWhy_heat`)
            },
            children: [null !== qe ? (0, sy.jsxs)(sy.Fragment, {
              children: [(0, sy.jsx)("b", {
                children: se(`${ZR}rxHeatPct`, {
                  pct: String(qe)
                })
              }), (0, sy.jsx)("span", {
                className: sq()("Baf2RxBand", ue),
                children: se(`${ZR}rxBand_${ue}`)
              })]
            }) : (0, sy.jsx)("b", {
              children: se(`${ZR}rxHeat`)
            }), null !== Ye && (0, sy.jsx)("span", {
              className: sq()("Baf2RxSettle", {
                Bad: te
              }),
              children: Ye
            }), de >= 1 && (0, sy.jsxs)("span", {
              className: sq()("Baf2RxDamage", Ve),
              children: [se(`${ZR}rxDamageLine`, {
                pct: String(de)
              }), " \xb7 ", se(`${ZR}rxDamage_${Ve}`), (0, sy.jsx)("i", {
                children: (0, sy.jsx)("b", {
                  style: {
                    width: `${Math.min(100,de)}%`
                  }
                })
              })]
            })]
          }), (0, sy.jsx)(Dx, {
            max: it,
            bands: jR,
            ticks: KR,
            now: qe,
            settle: ye,
            settleTone: te ? "bad" : null,
            onExplain: () => {
              le(`${ZR}rxWhy_heat`)
            }
          })]
        }), (0, sy.jsx)(zR, {
          stats: me,
          t: se,
          explain: le
        }), he > 0 && (0, sy.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            le(`${ZR}rxWhy_perPellet`)
          },
          children: se(`${ZR}rxPerPellet`, {
            amount: sl(he)
          })
        })]
      })
    }

    function kR(ee, Pe) {
      var Ne;
      if (!ee.baf2RxStore) return {
        note: Pe(`${ZR}rxUpTo`, {
          amount: sl(ee.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Me, qe] = ee.baf2RxStore, ye = qe > 0 ? Me / qe : 0, Ye = String(Math.floor(100 * ye)), te = null !== (Ne = ee.baf2RxStoreNetPerS) && void 0 !== Ne ? Ne : 0, le = function(ee) {
        var Pe, Ne;
        const [Me, qe] = null !== (Pe = ee.baf2RxStore) && void 0 !== Pe ? Pe : [0, 0], ye = null !== (Ne = ee.baf2RxStoreNetPerS) && void 0 !== Ne ? Ne : 0;
        return qe > 0 && Me >= qe - 1 ? "running" === ee.baf2RxState ? `${ix}rxStoreFull` : `${ix}rxStoreFullOnly` : ye > .05 ? `${ix}rxStoreLine` : ye < -.05 ? "running" === ee.baf2RxState ? `${ix}rxStoreUsesMore` : `${ix}rxStoreDraining` : `${ix}rxStorePct`
      }(ee);
      return {
        note: Pe(le, le === `${ZR}rxStoreLine` ? {
          pct: Ye,
          time: ty(Pe, (qe - Me) / te)
        } : {
          pct: Ye
        }),
        share: ye
      }
    }

    function DR(ee) {
      let {
        view: Pe,
        explain: Ne,
        preview: Me
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), {
        status: ye
      } = Pe, Ye = kt(Jt(...Pe.dims)), te = NR(ye), le = Math.min(Math.round(ye.baf2RxFuel), Ye.fuel), se = "running" === ye.baf2RxState, Qe = se ? MR(ye.baf2RxOut, ye.baf2RxMaxNow) : 0, xe = function(ee, Pe, Ne) {
        const Me = bx(ee),
          qe = "cryo" === Me.dR,
          ye = Ne ? Ne.coolantSecs : Me.pct >= 100 && ee.baf2RxOut >= 1 ? PR(ee, ee.baf2RxThrottle).coolantSecs : null;
        let Ye, te = !1;
        if (Me.pct < 100) {
          const Ne = 1 === Me.makersShort,
            ye = !qe && ee.baf2RxCryoOpen ? "OrCryo" : "";
          Ye = Me.makersShort > 0 ? Pe(qe ? `${ZR}rxCryoAddMixer${Ne?"":"s"}` : `${ZR}rxWaterAddCondenser${Ne?"":"s"}${ye}`, {
            count: String(Me.makersShort)
          }) : Pe(`${ZR}rxWaterNeeds`, {
            rate: Cx(Me.needPerS)
          })
        } else if (null !== ye) Ye = Pe(`${ZR}rxWaterRunsOut`, {
          time: ty(Pe, ye)
        });
        else if (Me.waterBeside > 0) Ye = Pe(`${ZR}rxCryoPlusWater`, {
          rate: Cx(Me.waterBeside)
        });
        else {
          const ee = function(ee) {
            return ee.inPerS <= 0 ? "rxWaterNoSupply" : ee.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Me);
          te = "rxWaterNoSupply" === ee, Ye = Pe(`${ZR}${ee}`, {
            amount: sl(Me.stored)
          })
        }
        return {
          kind: qe ? "Cryo" : "Water",
          label: Pe(qe ? `${ZR}rxCryo` : `${ZR}rxWater`),
          number: `${Cx(Me.usePerS)}/s`,
          preview: Ne ? `${Cx(Ne.coolPerS)}/s` : null,
          note: Ye,
          tone: "noWater" === ee.baf2RxState ? "danger" : te ? "warn" : (le = Me.pct, se = ye, le < 100 ? "danger" : null === se ? null : se < 300 ? "danger" : "warn"),
          share: Me.pct / 100,
          why: qe ? `${ZR}rxWhy_cryo` : `${ZR}rxWhy_water`,
          short: Me.pct < 100
        };
        var le, se
      }(ye, qe, Me), Re = Ml(ye, Ye.waste, te), Le = kR(ye, qe), me = PR(ye, ye.baf2RxTarget), he = se && Math.abs(me.settle - ye.baf2RxHeat) >= 3, ue = Me ? Me.pelletsPerMin / 60 : null;
      return (0, sy.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sy.jsx)(Wx, {
            kind: "Fuel",
            label: qe(`${ZR}rxFuel`),
            number: String(le),
            preview: null !== ue && ue > 0 && ye.baf2RxFuel > 0 ? ty(qe, ye.baf2RxFuel / ue) : null,
            note: ye.baf2RxFuel <= 0 ? qe(`${ZR}rxFuelEmpty`) : te > 0 ? qe(`${ZR}rxFuelLeft`, {
              time: ty(qe, ye.baf2RxFuel / te)
            }) : qe(1 === le ? `${ZR}rxFuelPellet` : `${ZR}rxFuelPellets`),
            tone: "noFuel" === ye.baf2RxState ? "danger" : ye.baf2RxFuel < 2 ? "warn" : null,
            share: ye.baf2RxFuel / Ye.fuel,
            onExplain: () => {
              Ne(`${ZR}rxWhy_fuel`)
            }
          }), (0, sy.jsx)(Wx, {
            kind: xe.kind,
            label: xe.label,
            number: xe.number,
            preview: xe.preview,
            note: xe.note,
            tone: xe.tone,
            share: xe.share,
            onExplain: () => {
              Ne(xe.why)
            }
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sy.jsx)(kx, {
            kind: "Fuel",
            step: Qe,
            short: "noFuel" === ye.baf2RxState
          }), (0, sy.jsx)(kx, {
            kind: xe.kind,
            step: Qe,
            short: xe.short || "noWater" === ye.baf2RxState
          })]
        }), (0, sy.jsx)(WR, {
          view: Pe,
          heat: ye.baf2RxHeat,
          settle: Math.min(it, me.settle),
          settleLine: he ? qe(`${ZR}rxHeatSettles`, {
            pct: String(Math.round(me.settle)),
            time: ty(qe, me.settleS)
          }) : null,
          settleBad: me.settle > 100,
          explain: Ne
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sy.jsx)(kx, {
            kind: "Power",
            step: Qe
          }), (0, sy.jsx)(kx, {
            kind: "Waste",
            step: se && ye.baf2RxFuel - ye.baf2RxPu > 0 ? Qe : 0,
            short: Re.full
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sy.jsx)(Wx, {
            kind: "Power",
            label: qe(`${ZR}rxPowerOut`),
            number: `\u26a1 ${sl(ye.baf2RxOut)}/s`,
            preview: Me ? sl(Me.out) : null,
            note: Le.note,
            share: Le.share,
            onExplain: () => {
              Ne(`${ZR}rxWhy_power`)
            }
          }), (0, sy.jsx)(Wx, {
            kind: "Waste",
            label: qe(`${ZR}rxWaste`),
            number: `${Math.floor(ye.baf2RxWaste)}/${Ye.waste}`,
            note: Re.full ? qe(`${ZR}rxWasteFull`) : null !== Re.fullInS ? qe(`${ZR}rxWasteFullIn`, {
              time: ty(qe, Re.fullInS)
            }) : qe(`${ZR}rxWasteSpent`),
            tone: "wasteFull" === ye.baf2RxState ? "danger" : Re.full ? "warn" : null,
            share: ye.baf2RxWaste / Ye.waste,
            onExplain: () => {
              Ne(`${ZR}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function JR(ee) {
      let {
        view: Pe,
        explain: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = Pe.plan;
      if (!qe) return null;
      const ye = qe.fuelHeat <= 0 ? null : qe.cooling > 0 ? Math.min(it, 100 * qe.fuelHeat / qe.cooling) : it,
        Ye = Me(`${ZR}rxPlanAtFull`);
      return (0, sy.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, sy.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sy.jsx)(Wx, {
            kind: "Fuel",
            label: Me(`${ZR}rxFuel`),
            number: Me(`${ZR}rxPlanPerMin`, {
              amount: Ql(qe.pelletsPerMin)
            }),
            note: Me(`${ZR}rxPlanPellets`),
            onExplain: () => {
              Ne(`${ZR}rxWhy_fuel`)
            }
          }), (0, sy.jsx)(Wx, {
            kind: "Water",
            label: Me(`${ZR}rxWater`),
            number: `${Cx(qe.waterPerS)}/s`,
            note: Pe.status.baf2RxCryoOpen && qe.waterPerS > 0 ? Me(`${ZR}rxPlanOrCryo`, {
              rate: Cx(Bt(qe, yP.f) * yP.m)
            }) : Ye,
            onExplain: () => {
              Ne(`${ZR}rxWhy_water`)
            }
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sy.jsx)(kx, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, sy.jsx)(kx, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, sy.jsx)(WR, {
          view: Pe,
          heat: null,
          settle: ye,
          settleLine: null === ye ? null : Me(`${ZR}rxPlanHeat`, {
            pct: String(Math.round(ye))
          }),
          settleBad: null !== ye && ye > 100,
          explain: Ne
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, sy.jsx)(kx, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, sy.jsx)(kx, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, sy.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, sy.jsx)(Wx, {
            kind: "Power",
            label: Me(`${ZR}rxPowerOut`),
            number: `\u26a1 ${sl(qe.max)}/s`,
            note: Ye,
            onExplain: () => {
              Ne(`${ZR}rxWhy_power`)
            }
          }), (0, sy.jsx)(Wx, {
            kind: "Waste",
            label: Me(`${ZR}rxWaste`),
            number: Me(`${ZR}rxPlanPerMin`, {
              amount: Ql(qe.pelletsPerMin)
            }),
            note: Me(`${ZR}rxWasteSpent`),
            onExplain: () => {
              Ne(`${ZR}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const vR = "buildAFactory2Game:";

    function pR(ee, Pe) {
      return 0 !== (ee.baf2RxFlags & Pe)
    }

    function AR(ee) {
      var Pe, Ne;
      let {
        store: qe,
        close: ye
      } = ee;
      const {
        t: Ye
      } = (0, Lq.D)(), te = Gx(qe), {
        explained: le,
        hinting: se,
        explain: Qe,
        explainOnce: xe
      } = Jx("baf2RxExplained"), Re = (0, Me.useCallback)(((ee, Pe) => {
        Qe(Ye(ee, Pe))
      }), [Qe, Ye]), Le = (0, Me.useCallback)(((ee, Pe) => {
        xe(ee, Ye(ee, Pe))
      }), [xe, Ye]), [me, he] = (0, Me.useState)(!1), [ue, He] = (0, Me.useState)(!1), Xe = null === te || void 0 === te ? void 0 : te.status, de = null === Xe || void 0 === Xe ? void 0 : Xe.baf2RxAt.join(","), Ve = !0 === (null === Xe || void 0 === Xe ? void 0 : Xe.baf2RxFormed);
      (0, Me.useEffect)((() => {
        He(!1), he(!1)
      }), [de, Ve]), (0, Me.useEffect)((() => () => {
        qe.closed()
      }), [qe]);
      const Fe = void 0 !== Xe && pR(Xe, Ee),
        Se = Xe ? Ve ? It(Xe) : null !== te && void 0 !== te && te.plan ? function(ee, Pe) {
          if (ee <= 0) return "off";
          if (Pe <= 0) return "alarm";
          const Ne = 100 * ee / Pe;
          return Ne < 50 ? "calm" : Ne < ot ? "warm" : Ne <= 100 ? "hot" : "alarm"
        }(te.plan.fuelHeat, te.plan.cooling) : "off" : "off",
        Ze = Xe ? Ot(Xe) : null,
        je = te ? Ve ? YR(te.status) : function(ee) {
          var Pe, Ne;
          const {
            status: Me
          } = ee;
          return tR({
            left: Me.baf2RxNeed.reduce(((ee, Pe) => {
              let [, Ne] = Pe;
              return ee + Ne
            }), 0),
            bad: Me.baf2RxBad,
            rods: null !== (Pe = null === (Ne = ee.plan) || void 0 === Ne ? void 0 : Ne.rods) && void 0 !== Pe ? Pe : 0,
            canFill: pR(Me, Ue),
            melted: pR(Me, ne),
            idle: ee.looks.reduce(((ee, Pe) => ee + (Pe === Ut ? 1 : 0)), 0)
          })
        }(te) : null,
        Ke = se && null !== je && ("ok" === je.tone || "info" === je.tone),
        ze = Xe ? function(ee) {
          const Pe = 0 !== (ee.baf2RxFlags & pe),
            Ne = ee.baf2RxHeat < Kt;
          return 0 !== (ee.baf2RxFlags & ne) || Ne && (Pe || !ee.baf2RxFormed) ? null : ee.baf2RxFormed && !Pe ? {
            key: `${ft}rxApartScram`,
            params: {}
          } : {
            key: `${ft}rxApartCooling`,
            params: {
              pct: String(Kt)
            }
          }
        }(Xe) : null,
        [We, ke, De] = null !== (Pe = null === te || void 0 === te ? void 0 : te.dims) && void 0 !== Pe ? Pe : [0, 0, 0],
        Je = `${We}\xd7${ke}\xd7${De}`;
      return (0, sy.jsx)(yY.c, {
        close: ye,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, sy.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, sy.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, sy.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, sy.jsx)(Bx, {
                mood: Se
              }), (0, sy.jsxs)("div", {
                children: [(0, sy.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Ye(`${vR}rxTitle`)
                }), te && (0, sy.jsxs)("p", {
                  className: sq()("Baf2RxSubtitle", Ve && (null === Ze || void 0 === Ze ? void 0 : Ze.tone)),
                  children: [Ve && !Fe ? (0, sy.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Ye(`${vR}rxChangeSize`),
                    onClick: () => {
                      if (!Xe) return;
                      const ee = pR(Xe, pe);
                      var Pe;
                      (Pe = {
                        scram: ee,
                        heat: Xe.baf2RxHeat
                      }).scram && Pe.heat < Kt ? he(!0) : Re(ee ? `${vR}rxResizeCooling` : `${vR}rxResizeHot`, {
                        pct: String(Kt)
                      })
                    },
                    children: [Je, " \u270e"]
                  }) : Je, " \xb7 ", Ye(Ve ? null !== (Ne = null === Ze || void 0 === Ze ? void 0 : Ze.label) && void 0 !== Ne ? Ne : `${vR}rxState_running` : `${vR}rxSubPlanShort`)]
                })]
              })]
            }), (0, sy.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [te && !Fe && (0, sy.jsx)(rx, {
                kind: "reactor",
                busy: te.busy.has("apart"),
                whyNot: ze ? () => {
                  Re(ze.key, ze.params)
                } : null,
                apart: () => {
                  qe.tap("apart", (() => {
                    qe.send("apart")
                  }))
                }
              }), (0, sy.jsx)(YY.l, {
                onClick: ye
              })]
            })]
          }), te && je && (0, sy.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Ve ? (0, sy.jsx)(DR, {
              view: te,
              explain: Re,
              preview: eR(te.status)
            }) : (0, sy.jsx)(JR, {
              view: te,
              explain: Re
            }), (0, sy.jsx)(vx, {
              text: Ke ? `${qR(Ye,je)} ${Ye(`${vR}rxTapHint`)}` : qR(Ye, je),
              tone: je.tone,
              explained: le
            }), Fe ? (0, sy.jsxs)(sy.Fragment, {
              children: [(0, sy.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Ye(`${vR}rxNotYours`)
              }), (0, sy.jsx)(Ex, {
                status: te.status,
                store: qe,
                readOnly: !0
              })]
            }) : Ve && !ue ? (0, sy.jsxs)(sy.Fragment, {
              children: [(0, sy.jsx)(mR, {
                view: te,
                store: qe,
                explain: Re,
                explainOnce: Le
              }), void 0 !== te.status.baf2RxLayout && nx(te.status) && (0, sy.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, sy.jsx)(Ex, {
                  status: te.status,
                  store: qe,
                  readOnly: !1,
                  bare: !0
                }), (0, sy.jsx)(wx, {
                  status: te.status,
                  store: qe,
                  busy: te.busy.has("fill")
                })]
              })]
            }) : (0, sy.jsxs)(sy.Fragment, {
              children: [(0, sy.jsx)(hR, {
                view: te,
                store: qe,
                keepSize: Ve ? () => {
                  He(!1)
                } : void 0
              }), el(te.dims, te.status.baf2RxDims) && (0, sy.jsx)(uR, {
                need: te.status.baf2RxNeed,
                explain: Re
              }), (0, sy.jsx)(Ex, {
                status: te.status,
                store: qe,
                readOnly: !1
              })]
            }), me && (0, sy.jsx)(gx, {
              id: "baf2ResizeTitle",
              title: `${vR}rxResizeConfirmTitle`,
              body: `${vR}rxResizeConfirmBody`,
              yes: `${vR}rxChangeSize`,
              cancel: () => {
                he(!1)
              },
              confirm: () => {
                he(!1), He(!0)
              }
            })]
          })]
        })
      })
    }
    class nR {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ee) {
        this.view = ee;
        for (const Pe of this.listeners) Pe()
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

    function UR(ee) {
      let {
        requests: Pe,
        store: Ne,
        power: qe,
        water: ye,
        reactor: Ye,
        battery: te,
        collider: le,
        terminal: se,
        quests: Qe,
        tutorial: xe,
        close: Re,
        leave: Le,
        askIslands: me,
        showCore: he,
        openSocial: ue
      } = ee;
      const {
        userContext: He
      } = (0, Rt.d)(), Xe = xt.featureFlags.useSocialFeatures && He.isLoggedIn(), [de, Ve] = (0, Me.useState)((() => Ne.get()));
      (0, Me.useEffect)((() => Ne.subscribe((() => {
        Ve(Ne.get())
      }))), [Ne]);
      const Fe = "islands" === (null === de || void 0 === de ? void 0 : de.kind) ? de.backToCore : void 0;
      return (0, sy.jsxs)(IY, {
        requests: Pe,
        children: ["core" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(IQ, {
          view: de.core,
          close: Re,
          askIslands: me
        }), "dropMap" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(aQ, {
          message: de.dropMap,
          quests: Qe,
          close: Re,
          leave: Le
        }), "islands" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(hx, {
          message: de.islands,
          arrivedAtMs: de.arrivedAtMs,
          close: Fe ? () => {
            he(Fe)
          } : Re,
          leave: Le,
          openSocial: Xe ? ue : null
        }), "quests" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(RQ, {
          store: Qe,
          tutorial: xe,
          close: Re
        }), "transfer" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(As, {
          message: de.transfer,
          arrivedAtMs: de.arrivedAtMs,
          close: Re,
          leave: Le
        }), "power" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(mY, {
          store: qe,
          close: Re
        }), "water" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(fY, {
          store: ye,
          close: Re
        }), "reactor" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(AR, {
          store: Ye,
          close: Re
        }), "battery" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(XR, {
          store: te,
          close: Re
        }), "collider" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(Il, {
          store: le,
          close: Re
        }), "terminal" === (null === de || void 0 === de ? void 0 : de.kind) && (0, sy.jsx)(zx, {
          store: se,
          close: Re,
          send: ee => {
            Pe.send(YP, ee)
          }
        })]
      })
    }
    var wR = Ne(66031);

    function ER(ee, Pe) {
      return ee.distSq - Pe.distSq
    }
    class TR {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ee, Pe, Ne, Me) {
        let qe = this.pool[this.list.length];
        qe || (qe = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Pe,
          liftRem: Ne,
          dot: Me
        }, this.pool.push(qe)), qe.x = ee.x, qe.y = ee.y, qe.distSq = ee.distSq, qe.element = Pe, qe.liftRem = Ne, qe.dot = Me, this.list.push(qe)
      }
    }
    class oR {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ee, this.sizes = new WeakMap, this.observer = new ResizeObserver((ee => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Pe of ee) {
            const ee = Pe.borderBoxSize[0];
            "dot" !== Pe.target.dataset.crowded && 0 !== ee.inlineSize && 0 !== ee.blockSize && this.sizes.set(Pe.target, {
              width: ee.inlineSize,
              height: ee.blockSize
            })
          }
        })), this.remPx = 16, this.Ax = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.cX = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.cX)
      }
      observe(ee) {
        this.observer.observe(ee)
      }
      unobserve(ee) {
        this.observer.unobserve(ee)
      }
      run(ee) {
        const Pe = ee.list;
        Pe.sort(ER);
        const Ne = this.pxPerVw,
          Me = this.pxPerVh;
        this.Ax.length = 0, this.hud && this.Ax.push(...this.hud.boxes(performance.now()));
        for (const ye of Pe) {
          var qe;
          const ee = this.sizes.get(ye.element);
          let Pe = "no";
          if (ee && ee.width > 0) {
            const qe = ye.x * Ne,
              Ye = ye.y * Me - ye.liftRem * this.remPx;
            this.fit(qe, Ye, ee.width, ee.height) || (Pe = ye.dot && this.fit(qe, Ye, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (qe = ye.element.dataset.crowded) && void 0 !== qe ? qe : "no") !== Pe && ("no" === Pe ? delete ye.element.dataset.crowded : ye.element.dataset.crowded = Pe), "hidden" !== Pe && (0, wR.d)(ye.element, ye.x, ye.y)
        }
        Pe.length = 0
      }
      fit(ee, Pe, Ne, Me) {
        const qe = ee - Ne / 2,
          ye = ee + Ne / 2,
          Ye = Pe - Me,
          te = this.Ax;
        for (let le = 0; le < te.length; le += 4)
          if (qe < te[le + 1] - 2 && ye > te[le] + 2 && Ye < te[le + 3] - 2 && Pe > te[le + 2] + 2) return !1;
        return te.push(qe, ye, Ye, Pe), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.cX)
      }
    }
    const gR = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class GR {
      constructor() {
        this.cards = gR.map((ee => document.getElementsByClassName(ee))), this.watched = gR.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ee) {
        ee - this.refreshedAt > 1e3 && (this.refreshedAt = ee, this.stale = !0);
        for (let Ne = 0; Ne < this.cards.length; Ne++) {
          var Pe;
          const ee = null !== (Pe = this.cards[Ne][0]) && void 0 !== Pe ? Pe : null;
          ee !== this.watched[Ne] && this.watch(Ne, ee)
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
        for (const Pe of this.watched) {
          if (!Pe || Pe.closest(".NoRoom")) continue;
          const Ne = Pe.getBoundingClientRect();
          let Me = Ne.top,
            qe = Ne.bottom;
          if (Pe === this.watched[0] && this.hud) {
            const ee = this.hud.getBoundingClientRect();
            Me = Math.max(Me, ee.top), qe = Math.min(qe, ee.bottom)
          }
          Ne.width > 0 && qe > Me && ee.push(Ne.left, Ne.right, Me, qe)
        }
      }
      watch(ee, Pe) {
        const Ne = this.watched[ee];
        var Me, qe;
        (Ne && this.sizes.unobserve(Ne), this.watched[ee] = Pe, this.stale = !0, Pe && this.sizes.observe(Pe), 0 === ee) && (null === (Me = this.hud) || void 0 === Me || Me.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.closest(".Baf2QuestHud")) && void 0 !== qe ? qe : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var rR = Ne(66040);
    class BR {
      constructor(ee) {
        this.onElement = ee, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ee) {
        const Pe = [];
        for (let Ne = 0; Ne + 4 < ee.length; Ne += 5) {
          const Me = [ee[Ne], ee[Ne + 1], ee[Ne + 2]];
          Pe.push({
            key: Me.join(","),
            pos: Me,
            status: BM[ee[Ne + 3]],
            kind: HP[ee[Ne + 4]]
          })
        }
        this.markers = Pe, this.keys = new Set(Pe.map((ee => {
          let {
            key: Pe
          } = ee;
          return Pe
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
        let Pe = this.refs.get(ee);
        return Pe || (Pe = Pe => {
          const Ne = this.elements.get(ee);
          var Me, qe;
          Ne && (null === (Me = this.onElement) || void 0 === Me || Me.call(this, Ne, !1));
          Pe ? (this.elements.set(ee, Pe), null === (qe = this.onElement) || void 0 === qe || qe.call(this, Pe, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Pe)), Pe
      }
      onAfterRender(ee, Pe, Ne) {
        for (const Me of this.markers) {
          const qe = this.elements.get(Me.key);
          if (!qe) continue;
          const ye = (0, rR.c)(qe, ee, Pe, Me.pos, 1.05, 24);
          ye && Ne.add(ye, qe, .45, !0)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    const CR = {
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
    const fR = (0, Me.memo)((function(ee) {
        let {
          status: Pe,
          kind: Ne,
          bindRef: Me
        } = ee;
        const {
          t: qe
        } = (0, Lq.D)(), ye = function(ee, Pe) {
          var Ne;
          if ("noFuel" === ee) {
            var Me, qe;
            const ee = null === (Me = ZP[Pe]) || void 0 === Me || null === (qe = Me.fuels) || void 0 === qe ? void 0 : qe.find((ee => fP.includes(ee)));
            return null !== ee && void 0 !== ee ? ee : CR.noFuel
          }
          return void 0 !== (null === (Ne = ZP[Pe]) || void 0 === Ne ? void 0 : Ne.cryoMade) ? "noOutlet" === ee ? "Fluid Pipe" : "noInput" === ee ? "Biomass" : CR[ee] : CR[ee]
        }(Pe, Ne);
        return (0, sy.jsxs)("div", {
          className: sq()("Baf2StallMarker", Pe),
          ref: Me,
          hidden: !0,
          children: [ye && (0, sy.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, sy.jsx)(hq.c, {
              itemName: ye,
              amount: 0
            })
          }), (0, sy.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Pe ? "?" : "!"
          }), (0, sy.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: qe(`buildAFactory2Game:stallTag_${Pe}`)
          })]
        })
      })),
      IR = (0, Me.memo)((function(ee) {
        let {
          controller: Pe
        } = ee;
        const [Ne, qe] = (0, Me.useState)((() => Pe.get()));
        return (0, Me.useEffect)((() => (qe(Pe.get()), Pe.subscribe((() => {
          qe(Pe.get())
        })))), [Pe]), (0, sy.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Ne.map((ee => (0, sy.jsx)(fR, {
            status: ee.status,
            kind: ee.kind,
            bindRef: Pe.bind(ee.key)
          }, ee.key)))
        })
      })),
      iR = yN.h + 150;
    class OR {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ee, Pe) {
        const Ne = Pe - ee;
        null === this.offset || Ne < this.offset ? this.offset = Ne : this.offset = Math.min(Ne, this.offset + .02 * (Pe - this.sampledAt)), this.sampledAt = Pe
      }
      toLocal(ee) {
        var Pe;
        return ee + (null !== (Pe = this.offset) && void 0 !== Pe ? Pe : 0) + iR
      }
    }
    var cR = Ne(66043);
    const aR = 15 * Math.PI / 180,
      bR = Math.SQRT2,
      eL = [4, 2];

    function PL(ee, Pe) {
      const Ne = [1 / 0, 1 / 0, 1 / 0],
        Me = [-1 / 0, -1 / 0, -1 / 0];
      for (const le of ee)
        for (let ee = 0; ee < 3; ee++) Ne[ee] = Math.min(Ne[ee], le[ee]), Me[ee] = Math.max(Me[ee], le[ee]);
      const qe = (Ne[0] + Me[0]) / 2,
        ye = (Ne[1] + Me[1]) / 2,
        Ye = (Ne[2] + Me[2]) / 2;
      let te = 0;
      for (const le of ee) te = Math.max(te, Math.hypot(le[0] - qe, le[1] - ye, le[2] - Ye));
      return {
        x: qe,
        y: ye,
        z: Ye,
        r: te + Pe
      }
    }

    function NL(ee, Pe, Ne) {
      const Me = Pe.x - ee.x,
        qe = Pe.y - ee.y,
        ye = Pe.z - ee.z,
        Ye = Math.sqrt(Me * Me + qe * qe + ye * ye);
      if (Ye <= Pe.r + 8) return 1;
      const te = Pe.r / Ye,
        le = Math.sqrt(1 - te * te),
        se = le < -ee.cosHalf,
        Qe = (Me * ee.dx + qe * ee.dy + ye * ee.dz) / Ye;
      if (!se && Qe < ee.cosHalf * le - ee.sinHalf * te) return 0;
      const xe = Ne * bR * ee.frameMs * ee.pxPerBlock / (Ye - Pe.r);
      for (let Re = 0; Re < eL.length; Re++)
        if (xe * eL[Re] <= 1) return eL[Re];
      return 1
    }

    function ML(ee, Pe) {
      return {
        name: ee,
        at: Pe,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const qL = [0, 0, 0];

    function yL(ee, Pe, Ne) {
      let [, Me, qe, ye, Ye, te] = Pe;
      const le = yN.d * (null !== Ye && void 0 !== Ye ? Ye : 1),
        se = [];
      for (let Le = 0; Le < Me.length; Le += 3) se.push([Me[Le] + .5, Me[Le + 1] + .65, Me[Le + 2] + .5]);
      const Qe = [];
      for (let Le = 0; Le < se.length - 1; Le++) {
        const [ee, Pe] = [se[Le], se[Le + 1]];
        Qe.push([(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2])
      }
      const xe = se.slice(1, -1),
        Re = new Uint8Array(xe.length);
      for (const Le of null !== te && void 0 !== te ? te : []) Re[Le >> 1] |= 1 & Le ? 2 : 1;
      return {
        island: ee,
        length: xe.length,
        loop: ye,
        cellsPerMs: le,
        edges: Qe,
        PL: xe,
        bounds: PL([...Qe, ...xe], .3),
        changed: !0,
        culled: !1,
        hide: Re,
        items: qe.map((ee => {
          let [Pe, Me] = ee;
          return ML(Pe, (0, yN.D)(Pe, Me, Ne, le).at)
        }))
      }
    }

    function YL(ee, Pe) {
      const {
        items: Ne
      } = ee;
      if (0 === Ne.length) return;
      const Me = ee.length / ee.cellsPerMs,
        qe = Math.floor((Pe - Ne[0].at) / Me) - 1;
      if (qe > 0)
        for (const ye of Ne) ye.at += qe * Me
    }

    function tL(ee, Pe) {
      const Ne = Math.min(Math.floor(Pe), ee.length - 1),
        Me = ee.hide[Ne];
      return 0 !== Me && 0 !== (Me & (Pe - Ne < .5 ? 1 : 2))
    }

    function lL(ee, Pe) {
      const Ne = Math.min(Math.floor(Pe), ee.length - 1),
        Me = Pe - Ne,
        qe = Me < .5,
        ye = qe ? ee.edges[Ne] : ee.PL[Ne],
        Ye = qe ? ee.PL[Ne] : ee.edges[Ne + 1],
        te = qe ? 2 * Me : 2 * Me - 1;
      qL[0] = ye[0] + (Ye[0] - ye[0]) * te, qL[1] = ye[1] + (Ye[1] - ye[1]) * te, qL[2] = ye[2] + (Ye[2] - ye[2]) * te
    }
    const sL = Math.PI / 4;
    class QL {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new OR, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.cX = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ee) {
        const Pe = performance.now();
        this.clock.sample(ee.baf2BeltLinesAt, Pe), this.queue(ee.baf2BeltLinesAt, ee, 0, null, null, 0), this.applyDue(Pe)
      }
      onMoves(ee) {
        const Pe = performance.now(),
          Ne = ee.baf2BeltMovesAt;
        this.clock.sample(Ne, Pe);
        for (const [Me, qe, ye, Ye] of ee.baf2BeltMoveList) null === qe ? this.queue(Ne - ye, null, Me, null, null, null !== Ye && void 0 !== Ye ? Ye : 0) : this.queue(Ne - ye, null, Me, qe, null !== Ye && void 0 !== Ye ? Ye : null, 0);
        this.applyDue(Pe)
      }
      start(ee) {
        this.pool = new cR.c(ee, {
          scale: .3,
          yaw: sL
        }, 64), this.cX(), window.addEventListener("resize", this.cX)
      }
      onAfterRender(ee) {
        const {
          pool: Pe
        } = this;
        if (!Pe) return;
        const Ne = performance.now(),
          Me = Ne - this.lastRenderAt;
        this.lastRenderAt = Ne, Me < 100 && (this.frameMs += .1 * (Me - this.frameMs));
        const qe = Ne + this.frameMs;
        this.applyDue(qe);
        const ye = ee.cameraPosition,
          Ye = Pe.follow(ye);
        this.setView(ee, ye);
        const te = this.frame++;
        for (let le = 0; le < this.shown.length; le++) {
          const ee = this.shown[le],
            Ne = NL(this.view, ee.bounds, ee.cellsPerMs),
            Me = ee.culled && 0 !== Ne;
          if (ee.culled = 0 === Ne, !Ye && !ee.changed && !Me && (0 === Ne || (te + le) % Ne !== 0)) continue;
          ee.changed = !1, ee.loop && (YL(ee, qe), (0, yN.x)(ee.items, ee.length, qe, ee.cellsPerMs));
          let ye = ee.length;
          for (let te = 0; te < ee.items.length; te++) {
            const Ne = ee.items[te],
              Me = (0, yN.E)(Ne.at, ye, qe, ee.cellsPerMs);
            if (ye = Me - yN.p, tL(ee, Me)) {
              null === Ne.kind || Ne.hidden || (Ne.kind.hide(Ne.slot), Ne.hidden = !0);
              continue
            }
            let le = Ne.kind;
            if (null === le) {
              if (le = Pe.kindOf(Ne.name), null === le) continue;
              Ne.kind = le, Ne.slot = le.take(), Ne.hidden = !0, Ne.drawn = NaN
            } else if (Me === Ne.drawn && !Ne.hidden && !Ye) continue;
            lL(ee, Me), le.write(Ne.slot, qL[0], qL[1], qL[2]), Ne.hidden = !1, Ne.drawn = Me
          }
        }
        Pe.commit()
      }
      dispose() {
        var ee;
        window.removeEventListener("resize", this.cX), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ee = this.pool) || void 0 === ee || ee.dispose(), this.pool = null
      }
      setView(ee, Pe) {
        const {
          cameraDir: Ne,
          lastDir: Me
        } = this, qe = ee.cameraDirection;
        for (let Qe = 0; Qe < 3; Qe++) Me[Qe] = Ne[Qe], Ne[Qe] = qe[Qe];
        const ye = Ne[0] * Me[0] + Ne[1] * Me[1] + Ne[2] * Me[2],
          Ye = Number.isNaN(ye) ? 0 : Math.acos(Math.min(1, Math.max(-1, ye))),
          {
            width: te,
            height: le
          } = this,
          se = ee.tanHalfFovX;
        ! function(ee, Pe, Ne, Me, qe, ye, Ye) {
          let te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ee.x = Pe[0], ee.y = Pe[1], ee.z = Pe[2], ee.dx = Ne[0], ee.dy = Ne[1], ee.dz = Ne[2];
          const le = Math.min(Math.PI, Math.atan(Math.sqrt(Me * Me + qe * qe)) + aR + te);
          ee.cosHalf = Math.cos(le), ee.sinHalf = Math.sin(le), ee.pxPerBlock = ye / (2 * qe), ee.frameMs = Ye
        }(this.view, Pe, Ne, se, se * le / te, le * window.devicePixelRatio, this.frameMs, Ye)
      }
      queue(ee, Pe, Ne, Me, qe, ye) {
        const Ye = Math.max(this.clock.toLocal(ee), this.lastPendingAt);
        this.lastPendingAt = Ye, this.pending.push({
          at: Ye,
          lines: Pe,
          line: Ne,
          name: Me,
          pos: qe,
          idx: ye
        })
      }
      applyDue(ee) {
        const {
          pending: Pe
        } = this;
        for (; this.pendingHead < Pe.length && Pe[this.pendingHead].at <= ee;) {
          const ee = Pe[this.pendingHead++];
          if (ee.lines) this.applyLines(ee.lines, ee.at), ee.lines = null;
          else {
            const Pe = this.lines.get(ee.line);
            Pe && this.applyMove(Pe, ee, ee.at)
          }
        }
        this.pendingHead === Pe.length ? (Pe.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Pe.length && (Pe.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ee, Pe) {
        this.clearIsland(ee.baf2BeltIsland);
        for (const Ne of ee.baf2BeltLineList) this.lines.set(Ne[0], yL(ee.baf2BeltIsland, Ne, Pe));
        this.shown = [...this.lines.values()]
      }
      applyMove(ee, Pe, Ne) {
        let {
          name: Me,
          pos: qe,
          idx: ye
        } = Pe;
        ee.changed = !0, ee.loop && (YL(ee, Ne), (0, yN.x)(ee.items, ee.length, Ne, ee.cellsPerMs)), null !== Me && null !== qe ? (0, yN.B)(ee.items, ee.length, ML(Me, Ne), qe, Ne, ee.cellsPerMs) : null !== Me ? ee.items.push(ML(Me, Ne)) : ee.items.length > ye && this.release((0, yN.I)(ee.items, ee.length, Ne, ee.cellsPerMs, ye))
      }
      clearIsland(ee) {
        for (const [Pe, Ne] of this.lines)
          if (Ne.island === ee) {
            for (const ee of Ne.items) this.release(ee);
            this.lines.delete(Pe)
          }
      }
      release(ee) {
        null !== ee.kind && (ee.kind.release(ee.slot), ee.kind = null, ee.slot = -1, ee.hidden = !0, ee.drawn = NaN)
      }
    }
    var xL = Ne(41984),
      RL = Ne(66047);

    function LL(ee) {
      let {
        depth: Pe,
        store: Ne,
        t: qe
      } = ee;
      const ye = function(ee) {
        const [Pe, Ne] = (0, Me.useState)(ee.lastPlayerY());
        return (0, ns.i)(Zq, Ne), (0, Me.useEffect)((() => {
          Ne(ee.lastPlayerY())
        }), [ee]), Pe
      }(Ne);
      if (null === ye) return null;
      const [Ye, te] = Pe, le = ye > Ye ? Ye : null !== te && ye < te ? te : null, se = {
        y: Yy(ye),
        target: null === le ? "" : Yy(le)
      };
      return (0, sy.jsx)("span", {
        className: sq()("Baf2QuestDepth", {
          Reached: null === le
        }),
        children: qe(`${Ts}${null===le?"questDepthReached":"questDepth"}`, se)
      })
    }

    function mL(ee) {
      let {
        also: Pe,
        view: Ne,
        t: Me
      } = ee;
      return (0, sy.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, sy.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, sy.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, sy.jsx)("strong", {
            children: Me(`${Ts}questAlsoDownHere`)
          }), (0, sy.jsx)("span", {
            className: "Baf2QuestChips",
            children: Pe.map((ee => {
              let [Pe, qe, ye, Ye] = ee;
              return (0, sy.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Me(`${Ts}questAlsoItem`, {
                  item: gs(Me, Ne.itemNames[Pe], Pe),
                  have: String(qe),
                  need: String(ye)
                }),
                children: [(0, sy.jsx)(Bs, {
                  item: Pe
                }), (0, sy.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${qe}/${ye}`
                }), null !== Ye && (0, sy.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Me(`${Ts}questAlsoDepth`, {
                    y: Yy(Ye)
                  })
                })]
              }, Pe)
            }))
          })]
        })]
      })
    }

    function hL(ee) {
      const Pe = ee.firstElementChild,
        Ne = Pe ? Pe.scrollHeight - Pe.clientHeight : 0;
      return ee.getBoundingClientRect().height + Math.max(0, Ne)
    }

    function uL(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (Pe.every((Pe => Pe.bottom <= ee))) return ee;
      let Me = 0;
      for (const {
          bottom: qe
        }
        of Pe) {
        if (qe > ee + Ne || qe <= Me) continue;
        Pe.some((ee => ee.top < qe - .5 && ee.bottom > qe + .5)) || (Me = qe)
      }
      return Me > 0 ? Me : ee
    }

    function HL(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      const Ne = ee.getBoundingClientRect().top,
        Me = [],
        qe = document.createTreeWalker(Pe, NodeFilter.SHOW_TEXT),
        ye = document.createRange(),
        Ye = ee => {
          ee.height > 0 && Me.push({
            top: ee.top - Ne,
            bottom: ee.bottom - Ne
          })
        };
      for (let se = qe.nextNode(); se; se = qe.nextNode()) {
        var te, le;
        if (null !== (te = se.textContent) && void 0 !== te && te.trim() && (null === (le = se.parentElement) || void 0 === le || !le.closest(".Baf2QuestStepMark"))) {
          ye.selectNodeContents(se);
          for (const ee of ye.getClientRects()) Ye(ee)
        }
      }
      for (const se of Pe.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) Ye(se.getBoundingClientRect());
      return Me
    }
    var XL = Ne(6426);

    function dL(ee) {
      let {
        expanded: Pe,
        inventoryOpen: Ne,
        children: qe
      } = ee;
      const ye = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        const ee = ye.current,
          Me = null === ee || void 0 === ee ? void 0 : ee.closest(".RightElements"),
          qe = null === ee || void 0 === ee ? void 0 : ee.firstElementChild;
        if (!ee || !Me || !qe) return;
        return (0, RL.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Me, qe], (() => {
          const ye = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === ye.length) return;
          const Ye = Math.max(...ye.map((ee => ee.getBoundingClientRect().bottom))),
            te = Me.getBoundingClientRect(),
            le = Ne ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (le) {
            const Pe = parseFloat(getComputedStyle(qe).marginLeft) + parseFloat(getComputedStyle(qe).marginRight),
              Ne = te.right - le.getBoundingClientRect().right - 8 - Pe;
            ee.style.setProperty("--baf2-quest-room", `${Ne}px`), ee.classList.toggle("NoRoom", Ne < 150)
          } else ee.style.removeProperty("--baf2-quest-room"), ee.classList.remove("NoRoom");
          const se = Ye - te.top + 8,
            Qe = function(ee, Pe, Ne) {
              const Me = Pe.getBoundingClientRect(),
                qe = ee.getBoundingClientRect(),
                ye = (0, XL.m)(qe.left, qe.right, Me.top + Ne);
              if (null !== ye && ye < Me.bottom) return ye - Me.top;
              return Me.height - (parseFloat(getComputedStyle(Pe).paddingBottom) || 0)
            }(ee, Me, se) - 8,
            xe = window.innerHeight / 2 - te.top;
          ee.classList.remove("Tight");
          const Re = hL(qe),
            {
              top: Le,
              maxHeight: me
            } = function(ee, Pe, Ne, Me, qe) {
              const ye = Math.min(Ne, Math.max(0, Pe - ee)),
                Ye = qe ? ee : Math.max(ee, Math.min(Me - ye / 2, Pe - ye));
              return {
                top: Ye,
                maxHeight: Math.max(0, Pe - Ye)
              }
            }(se, Qe, Re, xe, (0, ly.d)());
          let he = me;
          if (!Pe && Re > me) {
            he = Re <= me + 8 ? Re : uL(me, HL(qe), 8);
            const Pe = qe.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (Pe && HL(qe, Pe).some((ee => ee.bottom > he))) {
              ee.classList.add("Tight");
              const Pe = hL(qe);
              he = Pe <= me + 8 ? Pe : uL(me, HL(qe), 8)
            }
          }
          ee.style.top = `${Le}px`, ee.style.maxHeight = `${he}px`
        }))
      }), [Ne, Pe]), (0, sy.jsx)("div", {
        ref: ye,
        className: sq()("Baf2QuestHud", {
          Expanded: Pe
        }),
        children: qe
      })
    }

    function VL(ee) {
      let {
        amount: Pe,
        t: Ne
      } = ee;
      return (0, sy.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, sy.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, sy.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Ne(`${Ts}questStepsDone`, {
            amount: String(Pe)
          })
        })]
      })
    }

    function FL(ee) {
      let {
        pulse: Pe
      } = ee;
      return 0 === Pe ? null : (0, sy.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Pe)
    }

    function SL(ee) {
      var Pe;
      let {
        store: Ne
      } = ee;
      const qe = (0, ns.k)(Sq, Ne.get()),
        [ye, Ye] = (0, Me.useState)(!1),
        {
          t: te
        } = (0, Lq.D)(),
        le = (0, ly.f)(),
        se = (0, Yq.n)(),
        Qe = "inventory" === (0, tq.w)(se),
        xe = se.length > 0 && !Qe;
      if (! function(ee) {
          return null !== ee.name || null !== ee.side
        }(qe) || xe || "off" === qe.tutorial) return null;
      const Re = Dq(qe.rows),
        Le = Re.filter((ee => ee.done)).length,
        me = function(ee, Pe) {
          const Ne = pq(ee);
          let Me = 0;
          return ee.filter(((ee, qe) => !!ee.justFinished || !(ee.done || qe < Ne || Me > Pe) && (Me++, !0)))
        }(qe.rows, le ? 0 : 2),
        he = le ? me : function(ee, Pe) {
          const Ne = Pe.filter((ee => !ee.justFinished));
          if (Ne.length < 2) return [...Pe];
          const Me = ee.indexOf(Ne[0]),
            qe = ee.indexOf(Ne[Ne.length - 1]),
            ye = new Set(Dq(ee));
          return ee.filter(((ee, Ne) => Pe.includes(ee) || ee.done && ye.has(ee) && Ne > Me && Ne < qe))
        }(qe.rows, me),
        ue = ye ? qe.rows : he,
        He = ye || le ? [] : function(ee, Pe) {
          const Ne = new Array(Pe.length + 1).fill(0),
            Me = new Set(Dq(ee));
          let qe = 0;
          for (const ye of ee) qe < Pe.length && ye === Pe[qe] ? qe++ : ye.done && Me.has(ye) && Ne[qe]++;
          return Ne
        }(qe.rows, he),
        Xe = ye || he.length < qe.rows.length || null !== qe.reward,
        de = kq(qe),
        Ve = de ? te(`${Ts}questLineComplete`) : qe.tier ? Is(te, qe.tier) : te(`${Ts}currentQuest`),
        Fe = function(ee) {
          var Pe, Ne;
          if (kq(ee)) return null;
          const Me = null === (Pe = ee.chapters) || void 0 === Pe ? void 0 : Pe.find((Pe => {
            let [Ne] = Pe;
            return Ne === ee.tier
          }));
          if (!Me) return null;
          const qe = Me[1].filter((ee => !ee[4]));
          if (0 === qe.length) return null;
          const ye = null === (Ne = ee.name) || void 0 === Ne ? void 0 : Ne[0],
            Ye = ee => qe.findIndex((Pe => Pe[0] === ye && (!ee || !Pe[3]))),
            te = Ye(!0),
            le = te >= 0 ? te : Ye(!1);
          if (le >= 0) return [le + 1, qe.length];
          const se = qe.filter((ee => ee[3])).length;
          return [Math.min(se + 1, qe.length), qe.length]
        }(qe);
      return (0, sy.jsx)(xL.f, {
        placement: "topRight",
        children: (0, sy.jsx)(dL, {
          expanded: ye,
          inventoryOpen: Qe,
          children: (0, sy.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: os,
            children: [null !== qe.name && (0, sy.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, sy.jsx)(FL, {
                pulse: qe.pulse
              }), (0, sy.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, sy.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [Ve, Fe && (0, sy.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": te(`${Ts}questPlaceLabel`, {
                      n: String(Fe[0]),
                      total: String(Fe[1])
                    }),
                    children: te(`${Ts}questPlace`, {
                      n: String(Fe[0]),
                      total: String(Fe[1])
                    })
                  }), qe.tier && qe.core && !de && (0, sy.jsx)(is, {
                    core: qe.core,
                    t: te
                  })]
                })
              }), (0, sy.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: te(`${Ts}${qe.name[0]}`, Gs(qe.name[1]))
              }), (Re.length > 1 || Xe) && (0, sy.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Re.length > 1 && (0, sy.jsx)(Os, {
                  rows: Re,
                  t: te
                }), Xe && (0, sy.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": ye,
                  onClick: () => {
                    Ye(!ye)
                  },
                  children: [(0, sy.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: te(`${Ts}questStepsToggle`, {
                      done: String(Le),
                      total: String(Re.length)
                    })
                  }), (0, sy.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: ye ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, sy.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [ue.map(((ee, Pe) => {
                  var ye;
                  const Ye = ee.current && qe.depth;
                  return (0, sy.jsxs)(Me.Fragment, {
                    children: [(null !== (ye = He[Pe]) && void 0 !== ye ? ye : 0) > 0 && (0, sy.jsx)(VL, {
                      amount: He[Pe],
                      t: te
                    }), (0, sy.jsx)(cs, {
                      row: ee,
                      view: qe,
                      t: te,
                      extra: Ye && (0, sy.jsx)(LL, {
                        depth: Ye,
                        store: Ne,
                        t: te
                      })
                    })]
                  }, ee.id)
                })), (null !== (Pe = He[ue.length]) && void 0 !== Pe ? Pe : 0) > 0 && (0, sy.jsx)(VL, {
                  amount: He[ue.length],
                  t: te
                }), qe.also.length > 0 && (0, sy.jsx)(mL, {
                  also: qe.also,
                  view: qe,
                  t: te
                })]
              }), ye && qe.reward && (0, sy.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [te(`${Ts}questReward`), (0, sy.jsx)(Bs, {
                  item: qe.reward
                }), gs(te, qe.itemNames[qe.reward], qe.reward)]
              })]
            }), qe.side && (0, sy.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [zq(qe, Date.now()) && (0, sy.jsx)(FL, {
                pulse: qe.sideCameUpAt
              }), (0, sy.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: te(`${Ts}questSide`)
              }), (0, sy.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: te(`${Ts}${qe.side.name[0]}`, Gs(qe.side.name[1]))
              }), (0, sy.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, sy.jsx)(cs, {
                  row: qe.side.row,
                  view: qe,
                  t: te
                })
              })]
            })]
          })
        })
      })
    }
    const ZL = "baf2ToastView";
    class jL {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ee, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ee,
          holdMs: Pe
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ee = this.dropCovered();
          ee && this.show(ee.message, ee.holdMs)
        }), 250));
        const Ne = this.dropCovered();
        null !== Ne && (Ne.holdMs > 0 || "baf2ToastCelebrate" === Ne.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ee.baf2ToastStyle && this.show(Ne.message, Ne.holdMs);
        const Me = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ee.baf2ToastStyle && Me > 0) return this.pending = {
          message: ee,
          holdMs: Pe
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ee = this.pending;
          this.pending = null, ee && this.present(ee.message, ee.holdMs)
        }), Me));
        this.present(ee, Pe)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ee, Pe) {
        this.clearTimers(), this.pending = null;
        const Ne = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ee.baf2ToastText,
          style: ee.baf2ToastStyle,
          swapped: Ne,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ee.baf2ToastStyle ? 1500 : Pe), this.Dx();
        const Me = Math.min(8e3, Math.max(1e3, ee.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Me)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Dx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Dx()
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
      Dx() {
        dq.l.Dx(ZL, this.view, !0)
      }
    }
    var KL = Ne(80);
    const zL = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function WL(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = (0, ns.k)(ZL, Pe.get()),
        Me = null !== (0, Yq.v)(),
        qe = Ne && (0, sy.jsxs)("div", {
          className: sq()("Baf2Toast", zL[Ne.style], {
            Swapped: Ne.swapped,
            Leaving: Ne.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Ne.style && (0, sy.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, sy.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, sy.jsx)(uq.b, {
              text: Ne.text
            })
          })]
        }, Ne.id);
      return Me ? (0, KL.createPortal)((0, sy.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: qe
      }), document.body) : (0, sy.jsx)(xL.f, {
        children: qe
      })
    }
    const kL = "baf2AreaView";
    class DL {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ee, Pe) {
        Pe && function(ee) {
          return "home" === ee.baf2AreaPlace && void 0 !== ee.baf2AreaNameText
        }(ee) ? this.held = ee : this.show(ee)
      }
      release() {
        const ee = this.held;
        null !== ee && this.show(ee)
      }
      show(ee) {
        this.clearTimer(), this.held = null;
        const Pe = void 0 === ee.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ee,
          ms: Pe
        }, this.Dx(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Dx()
        }), Pe)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Dx() {
        dq.l.Dx(kL, this.view, !0)
      }
    }

    function JL(ee) {
      var Pe;
      let {
        store: Ne
      } = ee;
      const {
        t: Me
      } = (0, Lq.D)(), qe = (0, ns.k)(kL, Ne.get());
      if (!qe) return null;
      const {
        area: ye
      } = qe, Ye = ye.baf2AreaResetMinutes;
      return (0, sy.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": ye.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${qe.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, sy.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), ye.baf2AreaHeading && (0, sy.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Me(ye.baf2AreaHeading)
        }), (0, sy.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Pe = ye.baf2AreaNameText) && void 0 !== Pe ? Pe : Me(ye.baf2AreaName)
        }), ye.baf2AreaNote && (0, sy.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Me(ye.baf2AreaNote)
        }), void 0 !== Ye && (0, sy.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Me("buildAFactory2Game:areaWildsReset", {
            time: ty(Me, 60 * Ye)
          })
        })]
      }, qe.id)
    }
    const vL = "baf2GearGauge";
    class pL {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      VR(ee) {
        var Pe;
        if (this.clearLinger(), null === ee.gearPowerKind) return void this.set(null);
        const Ne = "jetpack" === ee.gearPowerKind && (Me = ee.gearChargeState, qe = ee.gearCharge, "flying" === Me || "charging" === Me || "outOfCharge" === Me || "ceiling" === Me || "offPlot" === Me || "noPower" === Me && qe <= 0);
        var Me, qe;
        const ye = !0 === (null === (Pe = this.view) || void 0 === Pe ? void 0 : Pe.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Ye = Ne || "jetpack" === ee.gearPowerKind && ye;
        this.set({
          gauge: ee,
          jetShown: Ye
        }), Ye && !Ne && (this.lingerTimer = setTimeout((() => {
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
        this.view = ee, dq.l.Dx(vL, ee, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const AL = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function nL(ee) {
      let {
        store: Pe
      } = ee;
      const Ne = (0, ns.k)(vL, Pe.get());
      return Ne ? "jetpack" === Ne.gauge.gearPowerKind ? (0, sy.jsx)(UL, {
        view: Ne
      }) : (0, sy.jsx)(wL, {
        gauge: Ne.gauge
      }) : null
    }

    function UL(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), {
        gauge: Me
      } = Pe, qe = Me.gearChargeMax > 0 ? Math.max(0, Math.min(1, Me.gearCharge / Me.gearChargeMax)) : 0, ye = AL[Me.gearChargeState], Ye = ye ? Ne(ye) : null;
      return (0, sy.jsxs)("div", {
        className: sq()("Baf2JetArc", {
          Shown: Pe.jetShown,
          Low: qe < .2,
          Warm: qe >= .2 && qe < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - qe)
        },
        "aria-hidden": !Pe.jetShown,
        children: [(0, sy.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, sy.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: EL,
            pathLength: 100
          }), (0, sy.jsx)("path", {
            className: "Baf2JetArcFill",
            d: EL,
            pathLength: 100
          })]
        }), (0, sy.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * qe), "%"]
        }), Ye && (0, sy.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Ye
        })]
      })
    }

    function wL(ee) {
      let {
        gauge: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), Me = function(ee, Pe) {
        switch (Pe.gearPowerKind) {
          case "skyPack":
            return ee("buildAFactory2Game:gearSkyPack", {
              charge: Pe.gearCharge,
              max: Pe.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ee("buildAFactory2Game:gearIslandDraw", {
              power: qP(Pe.gearIslandPower),
              cost: qP(Pe.gearCostPerUse)
            });
          case "barrier":
            return ee("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Pe.gearCharge),
              max: Pe.gearChargeMax,
              power: qP(Pe.gearIslandPower)
            });
          default:
            return null
        }
      }(Ne, Pe);
      return null === Me ? null : (0, sy.jsx)(xL.f, {
        children: (0, sy.jsx)("div", {
          className: sq()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Pe.gearChargeState || "outOfCharge" === Pe.gearChargeState
          }),
          role: "status",
          children: Me
        })
      })
    }
    const EL = (() => {
      const ee = ee => {
        const Pe = ee * Math.PI / 180;
        return `${(40*Math.cos(Pe)).toFixed(2)} ${(40*Math.sin(Pe)).toFixed(2)}`
      };
      return `M ${ee(160)} A 40 40 0 1 1 ${ee(380)}`
    })();
    class TL {
      constructor(ee) {
        this.onElement = ee, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      VR(ee) {
        let Pe = ee.baf2LabelsReset || ee.baf2LabelsIsland !== this.island;
        Pe && (this.labels.clear(), this.island = ee.baf2LabelsIsland);
        for (const [Ne, Me, qe, ye, Ye] of ee.baf2LabelsList) {
          const ee = `${Ne},${Me},${qe}`,
            te = this.labels.get(ee);
          null === ye ? Pe = this.labels.delete(ee) || Pe : te && te.item === ye && (te.count === Ye || te.count >= 0 && Ye >= 0) ? te.count !== Ye && (te.count = Ye, this.writeCount(ee, Ye)) : (this.labels.set(ee, {
            key: ee,
            pos: [Ne, Me, qe],
            item: ye,
            count: Ye
          }), this.writeCount(ee, Ye), Pe = !0)
        }
        if (this.changes++, Pe) {
          this.snapshot = [...this.labels.values()];
          for (const ee of this.listeners) ee()
        }
      }
      bindCount(ee) {
        const Pe = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ee}`;
        let Ne = this.countRefs.get(Pe);
        return Ne || (Ne = Ne => {
          var Me, qe;
          Ne ? (this.countElements.set(Pe, Ne), this.writeCount(ee, null !== (Me = null === (qe = this.labels.get(ee)) || void 0 === qe ? void 0 : qe.count) && void 0 !== Me ? Me : -1)) : (this.countElements.delete(Pe), this.countRefs.delete(Pe))
        }, this.countRefs.set(Pe, Ne)), Ne
      }
      setCountWords(ee) {
        this.countWords = ee;
        for (const [Pe, Ne] of this.labels) this.writePart(`words|${Pe}`, ee(Ne.count), Ne.count)
      }
      writeCount(ee, Pe) {
        this.writePart(`bare|${ee}`, yy(Pe), Pe), this.countElements.has(`words|${ee}`) && this.writePart(`words|${ee}`, this.countWords(Pe), Pe)
      }
      writePart(ee, Pe, Ne) {
        const Me = this.countElements.get(ee);
        if (!Me || Ne < 0) return;
        const qe = Me.firstChild;
        qe && 3 === qe.nodeType && !qe.nextSibling ? qe.nodeValue !== Pe && (qe.nodeValue = Pe) : Me.textContent !== Pe && (Me.textContent = Pe)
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
        let Pe = this.refs.get(ee);
        return Pe || (Pe = Pe => {
          const Ne = this.elements.get(ee);
          var Me, qe;
          Ne && (null === (Me = this.onElement) || void 0 === Me || Me.call(this, Ne, !1));
          Pe ? (this.elements.set(ee, Pe), null === (qe = this.onElement) || void 0 === qe || qe.call(this, Pe, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Pe)), Pe
      }
      onAfterRender(ee, Pe, Ne, Me) {
        for (const qe of this.snapshot) {
          const ye = this.elements.get(qe.key);
          if (!ye) continue;
          if (Me(qe.key)) {
            (0, wR.h)(ye, !0);
            continue
          }
          const Ye = (0, rR.c)(ye, ee, Pe, qe.pos, 1.1, 24);
          Ye && Ne.add(Ye, ye, 0, !1)
        }
      }
    }
    const oL = (0, Me.memo)((function(ee) {
        let {
          item: Pe
        } = ee;
        return (0, sy.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, sy.jsx)(hq.c, {
            itemName: Pe,
            amount: 0
          })
        })
      })),
      gL = (0, Me.memo)((function(ee) {
        let {
          label: Pe,
          bindRef: Ne,
          countRef: Me,
          wordsRef: qe
        } = ee;
        return (0, sy.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Ne,
          hidden: !0,
          children: [(0, sy.jsx)(oL, {
            item: Pe.item
          }), Pe.count >= 0 && (0, sy.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, sy.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: qe
            }), (0, sy.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Me
            })]
          })]
        })
      })),
      GL = (0, Me.memo)((function(ee) {
        let {
          store: Pe
        } = ee;
        const {
          t: Ne
        } = (0, Lq.D)(), [qe, ye] = (0, Me.useState)((() => Pe.list()));
        return (0, Me.useEffect)((() => (ye(Pe.list()), Pe.subscribe((() => {
          ye(Pe.list())
        })))), [Pe]), (0, Me.useEffect)((() => {
          Pe.setCountWords((ee => Ne("buildAFactory2Game:labelSiloCount", {
            count: yy(ee)
          })))
        }), [Pe, Ne]), (0, sy.jsx)("div", {
          className: "Baf2IslandLabels",
          children: qe.map((ee => -2 === ee.count ? null : (0, sy.jsx)(gL, {
            label: ee,
            bindRef: Pe.bind(ee.key),
            countRef: Pe.bindCount(ee.key),
            wordsRef: Pe.bindCount(ee.key, "words")
          }, ee.key)))
        })
      })),
      rL = {
        read: () => !0,
        write: () => {}
      };

    function BL(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }

    function CL(ee) {
      let [Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re] = ee;
      const Le = void 0 === xe || void 0 === Re ? function(ee) {
        return [Math.floor((ee - 1) / 2), 0]
      }(ye) : [xe, Re];
      return {
        kind: 0 === le ? "reactor" : "battery",
        box: vN([Pe, Ne, Me], qe, ye, Ye, te, Le),
        formed: 1 === se,
        level: Qe
      }
    }
    class fL {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rL;
        this.guideSetting = ee, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ee.read()
      }
      VR(ee) {
        var Pe;
        const Ne = new Map;
        for (const Me of ee.baf2RxPlanList) {
          const ee = CL(Me);
          Ne.set(BL(ee.box.ctrl), ee)
        }
        this.plans = Ne, this.layouts = new Map((null !== (Pe = ee.baf2RxLayouts) && void 0 !== Pe ? Pe : []).map((ee => {
          let [Pe, Ne, Me, qe] = ee;
          return [BL([Pe, Ne, Me]), qe]
        }))), this.predicted.clear(), ee.baf2RxFormedAt && (this.formed = {
          ctrl: ee.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Me of [...this.startersOff]) {
          const ee = Ne.get(Me);
          ee && !ee.formed || this.startersOff.delete(Me)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ee => this.planByKey(ee)))
      }
      planAt(ee) {
        return this.planByKey(BL(ee))
      }
      predictSize(ee, Pe) {
        this.predicted.set(BL(ee), Pe), this.changed()
      }
      unpredict(ee) {
        this.predicted.delete(BL(ee)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ee) {
        var Pe;
        const Ne = BL(ee);
        return this.predicted.has(Ne) ? null : null !== (Pe = this.layouts.get(Ne)) && void 0 !== Pe ? Pe : null
      }
      showsStarter(ee) {
        return !this.startersOff.has(BL(ee))
      }
      setStarter(ee, Pe) {
        const Ne = BL(ee);
        Pe ? this.startersOff.delete(Ne) : this.startersOff.add(Ne), this.changed()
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
        const Pe = this.plans.get(ee);
        if (!Pe) return null;
        const Ne = this.predicted.get(ee);
        return Ne ? {
          ...Pe,
          box: AN(Pe.box, Pe.kind, Ne[0], Ne[1], Ne[2])
        } : Pe
      }
      changed() {
        this.version++;
        for (const ee of this.listeners) ee()
      }
    }
    var IL = Ne(923),
      iL = Ne(65850);

    function OL(ee, Pe) {
      const Ne = ee.w - 2,
        Me = ee.d - 2;
      return 1 === function(ee, Pe, Ne, Me) {
        const [qe, ye, Ye] = ee;
        if (Number(qe <= 2) + Number(ye <= 2) + Number(Ye <= 2) >= 2) return function(ee, Pe, Ne) {
          return (ee + Pe + Ne) % 2 === 0 ? 1 : 3
        }(Pe, Ne, Me);
        const [te, le] = qe >= ye && qe >= Ye ? [Ne, Me] : ye >= Ye ? [Pe, Me] : [Pe, Ne];
        return te % 2 === 0 && le % 2 === 0 ? 1 : 3
      }([Ne, ee.h - 2, Me], Pe % Ne, Math.floor(Pe / (Ne * Me)), Math.floor(Pe / Ne) % Me) ? "rod" : "channel"
    }

    function cL(ee, Pe, Ne) {
      if ("reactor" !== ee.kind || ee.formed || !Pe) return !1;
      const Me = wN(ee.box);
      for (let qe = 0; qe < Me; qe++) {
        const ee = Ne(qe);
        if (null !== ee && dN(ee)) return !1
      }
      return !0
    }

    function aL(ee, Pe, Ne, Me, qe) {
      var ye;
      let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const te = rN(ee.box, Pe),
        le = IN(ee.kind, te, Ne);
      if ("wrong" === le || "blocked" === le) return "wrong";
      if (!qe) return null;
      if ("inside" === te && "reactor" === ee.kind && "Air" === VN(Ne)) {
        if (null !== Ye) {
          var se;
          const Ne = px[Ax(Ye, BN(ee.box, Pe))];
          return Ne && null !== (se = yl(Ne)) && void 0 !== se ? se : null
        }
        if (Me) return OL(ee.box, BN(ee.box, Pe))
      }
      if ("missing" !== le) return null;
      const Qe = iN(ee.kind, te);
      return null === Qe ? null : null !== (ye = yl(Qe)) && void 0 !== ye ? ye : null
    }
    const bL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function em(ee, Pe, Ne) {
      const Me = Ne => {
        const Me = Pe(gN(ee.box, Ne));
        return null !== Me && function(ee, Pe) {
          return "reactor" !== ee.kind || Pe !== TN(ee.box) && "inside" !== rN(ee.box, Pe)
        }(ee, Ne) && "ok" !== IN(ee.kind, rN(ee.box, Ne), Me)
      };
      if (Ne) {
        const ye = GN(ee.box, [Math.floor(Ne[0]), Math.floor(Ne[1]), Math.floor(Ne[2])]);
        if (ye >= 0 && (Me(ye) || (qe = ye, "reactor" === ee.kind && "inside" === rN(ee.box, qe) && "Air" === Pe(gN(ee.box, qe))))) return ye
      }
      var qe;
      const ye = wN(ee.box);
      for (let Ye = 0; Ye < ye; Ye++)
        if (Me(Ye)) return Ye;
      return -1
    }

    function Pm(ee, Pe) {
      return Math.floor(Pe / (ee.w * ee.d))
    }

    function Nm(ee, Pe, Ne) {
      return Ne >= 0 && Pm(ee, Pe) > Pm(ee, Ne)
    }

    function Mm(ee, Pe) {
      return Pe >= 0 && ee.h >= 3 && Pm(ee, Pe) === ee.h - 1
    }

    function qm(ee) {
      const Pe = VN(ee);
      return Pe === lN || "Collider" === Pe || "Laser" === Pe || Pe.startsWith("_Collider ")
    }

    function ym(ee, Pe, Ne, Me) {
      if (Me(ee)) return null;
      if (!bL.every((Pe => {
          let [Me, qe, ye] = Pe;
          const Ye = Ne([ee[0] + Me, ee[1] + qe, ee[2] + ye]);
          return null !== Ye && !WN("reactor", Ye) && "reactor" !== FN(Ye)
        }))) return null;
      const qe = kN("reactor").min,
        ye = vN([ee[0], ee[1], ee[2]], function(ee, Pe) {
          const Ne = Pe[0] - (ee[0] + .5),
            Me = Pe[2] - (ee[2] + .5);
          return Math.abs(Ne) >= Math.abs(Me) ? Ne >= 0 ? 2 : 4 : Me >= 0 ? 1 : 3
        }(ee, Pe), qe, qe, qe, pN("reactor", qe)),
        Ye = TN(ye);
      let te = !0;
      for (let le = 0; le < wN(ye) && te; le++) {
        if (le === Ye) continue;
        const ee = gN(ye, le),
          Pe = Ne(ee);
        te = !Me(ee) && (null === Pe || !qm(Pe))
      }
      return {
        box: ye,
        fits: te
      }
    }
    const Ym = ql,
      tm = "baf2Goal",
      lm = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      sm = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Qm = .4;

    function xm(ee, Pe) {
      let [Ne, Me, qe] = ee;
      const ye = (0, iL.p)([Ne - .02, Me - .02, qe - .02], [Ne + 1.02, Me + 1.02, qe + 1.02], .07);
      return Pe && (ye.push([
        [Ne + .5, Me + 1 + .7, qe + .5],
        [.08, 1.4, .08]
      ]), ye.push([
        [Ne + .5, Me + 1 + 1.4 + .2, qe + .5],
        [Qm, Qm, Qm]
      ])), ye
    }

    function Rm(ee, Pe) {
      let [Ne, Me, qe] = Pe;
      return ee.isBlockInLoadedChunk(Ne, Me, qe) ? ee.blockIdToBlockName(ee.getBlockId(Ne, Me, qe)) : null
    }
    let Lm = null;
    const mm = new Set;
    let hm = null;

    function um(ee) {
      Lm = ee;
      for (const Pe of mm) Pe(ee)
    }
    class Hm {
      constructor(ee) {
        var Pe;
        this.plans = ee, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Pe = ee => {
          var Pe, Ne;
          this.setGoal(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.goal) && void 0 !== Pe ? Pe : null, null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.startsBattery) && void 0 !== Ne && Ne)
        }, hm ??= [dq.l.subscribe("setDirectionArrow", (ee => {
          let {
            id: Pe,
            position: Ne,
            text: Me
          } = ee;
          Pe === tm && um({
            goal: [Math.floor(Ne[0]), Math.floor(Ne[1]), Math.floor(Ne[2])],
            startsBattery: JSON.stringify(null !== Me && void 0 !== Me ? Me : null).includes("arrowStartBattery")
          })
        })), dq.l.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Pe
          } = ee;
          null !== Pe && Pe !== tm || um(null)
        }))], mm.add(Pe), Pe(Lm), () => {
          mm.delete(Pe)
        })
      }
      onAfterRender(ee, Pe) {
        const Ne = performance.now();
        if (this.cues.length > 0) {
          const Pe = .55 + .45 * Math.sin(Ne / 1100 * Math.PI * 2);
          for (const Ne of this.cues) ee.setGameMesh(Ne, {
            visibility: Pe
          })
        }
        if (Ne - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ne;
        const Me = this.plans.all().filter((ee => {
            const [Ne, Me, qe] = ee.box.ctrl;
            return (!ee.formed || null !== this.plans.layoutOf(ee.box.ctrl)) && (Ne - Pe[0]) ** 2 + (Me - Pe[1]) ** 2 + (qe - Pe[2]) ** 2 <= 2304
          })),
          qe = function(ee, Pe) {
            const Ne = IL.d.ix,
              Me = new Map;
            for (const ye of Pe) {
              const Pe = gN(ye.box, 0),
                Ye = gN(ye.box, wN(ye.box) - 1),
                te = [Math.min(Pe[0], Ye[0]), Math.min(Pe[1], Ye[1]), Math.min(Pe[2], Ye[2])].map((ee => Math.floor(ee / Ne))),
                le = [Math.max(Pe[0], Ye[0]), Math.max(Pe[1], Ye[1]), Math.max(Pe[2], Ye[2])].map((ee => Math.floor(ee / Ne)));
              for (let Ne = te[0]; Ne <= le[0]; Ne++)
                for (let Pe = te[1]; Pe <= le[1]; Pe++)
                  for (let ye = te[2]; ye <= le[2]; ye++) {
                    var qe;
                    Me.set(`${Ne},${Pe},${ye}`, null !== (qe = ee.getChunkVersion(Ne, Pe, ye)) && void 0 !== qe ? qe : -1)
                  }
            }
            return Me
          }(ee, Me);
        this.plans.getVersion() === this.storeVersion && (function(ee, Pe) {
          if (ee.size !== Pe.size) return !1;
          for (const [Ne, Me] of ee)
            if (Pe.get(Ne) !== Me) return !1;
          return !0
        }(qe, this.chunkVersions) || Ne - this.lastRescanMs < 600) || (this.lastRescanMs = Ne, this.storeVersion = this.plans.getVersion(), this.chunkVersions = qe, this.redraw(ee, Me))
      }
      dispose(ee) {
        this.unwatch(), Lm = null, this.clearMeshes(ee), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ee, Pe) {
        var Ne;
        (null === ee || void 0 === ee ? void 0 : ee.join()) === (null === (Ne = this.goal) || void 0 === Ne ? void 0 : Ne.join()) && Pe === this.startsBattery || (this.goal = ee, this.startsBattery = Pe, this.storeVersion = -1)
      }
      redraw(ee, Pe) {
        const Ne = Pe => Rm(ee, Pe),
          Me = new Map,
          qe = [],
          ye = this.plans.guideOn();
        for (const se of Pe) {
          const ee = ye && cL(se, this.plans.showsStarter(se.box.ctrl), (ee => Ne(gN(se.box, ee)))),
            Pe = "reactor" === se.kind ? this.plans.layoutOf(se.box.ctrl) : null,
            Ye = ye && !se.formed ? em(se, Ne, this.goal) : -1;
          Ye >= 0 && qe.push([gN(se.box, Ye), Mm(se.box, Ye)]);
          const te = wN(se.box);
          for (let qe = 0; qe < te; qe++) {
            const te = gN(se.box, qe),
              le = Ne(te),
              Qe = null === le ? null : aL(se, qe, le, ee, ye, Pe);
            if (null !== Qe) {
              const ee = "wrong" !== Qe && Nm(se.box, qe, Ye),
                Pe = ee ? `${Qe}Dim` : Qe;
              let Ne = Me.get(Pe);
              Ne || (Ne = {
                draw: {
                  ghost: Qe,
                  dim: ee
                },
                list: []
              }, Me.set(Pe, Ne)), Ne.list.push(te)
            }
          }
        }
        if (ye && this.startsBattery && this.goal) {
          const [ee, Pe, qe] = this.goal, ye = [];
          for (const [Me, Ye, te] of lm) {
            const le = [ee + Me, Pe + Ye, qe + te];
            "Air" === Ne(le) && ye.push(le)
          }
          if (ye.length > 0) {
            var Ye;
            const ee = null !== (Ye = Me.get("cell")) && void 0 !== Ye ? Ye : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ee.list.push(...ye), Me.set("cell", ee)
          }
        }
        const te = [...Me.keys()].sort(),
          le = [...te.map((ee => `${ee}:${Me.get(ee).list.join(";")}`)), `cue:${qe.join(";")}`].join("|");
        if (le !== this.shownKey) {
          this.shownKey = le, this.clearMeshes(ee);
          for (const Pe of te) {
            const {
              draw: Ne,
              list: qe
            } = Me.get(Pe);
            this.meshes.push(this.build(ee, Ne, qe))
          }
          for (const [Pe, Ne] of qe) this.cues.push((0, iL.m)(ee, xm(Pe, Ne), sm))
        }
      }
      build(ee, Pe, Ne) {
        let {
          ghost: Me,
          dim: qe
        } = Pe;
        const {
          size: ye,
          colour: Ye,
          alpha: te
        } = Ym[Me], le = Ne[0], se = [], Qe = [];
        for (const [xe, Re, Le] of Ne)(0, iL.i)(se, Qe, [xe - le[0] + .5, Re - le[1] + .5, Le - le[2] + .5], [ye, ye, ye]);
        return ee.createGameMesh({
          positions: se,
          indices: Qe
        }, {
          rgb: Ye,
          alpha: te * (qe ? .3 : 1)
        }, le)
      }
      clearMeshes(ee) {
        for (const Pe of [...this.meshes, ...this.cues]) ee.disposeGameMesh(Pe);
        this.meshes = [], this.cues = []
      }
    }
    const Xm = [.56, .83, 1],
      dm = [1, .3, .25];
    class Vm {
      constructor(ee) {
        this.plans = ee, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Pe, Ne) {
        var Me;
        const qe = performance.now();
        if (qe - this.lastCheckMs < 150) return;
        this.lastCheckMs = qe;
        const ye = Pe => Rm(ee, Pe),
          Ye = null === (Me = ee.yE(Pe)) || void 0 === Me ? void 0 : Me.name,
          te = Ye && "Reactor Frame" === VN(Ye) ? ee.getTargetedBlock() : null,
          le = te ? [te.pL[0], te.pL[1], te.pL[2]] : null,
          se = null !== le && "Air" === ye(le) && le.every(((ee, Pe) => Math.abs(ee + .5 - Ne[Pe]) <= 8)) ? ym(le, Ne, ye, (ee => this.inPlan(ee))) : null,
          Qe = se ? `${se.box.ctrl.join()}|${se.box.rot}|${se.fits}` : "";
        Qe !== this.shownKey && this.show(ee, Qe, se)
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      inPlan(ee) {
        return this.plans.all().some((Pe => GN(Pe.box, ee) >= 0))
      }
      show(ee, Pe, Ne) {
        if (this.clear(ee), this.shownKey = Pe, !Ne) return;
        const {
          box: Me,
          fits: qe
        } = Ne, ye = qe ? Xm : dm, {
          lo: Ye,
          hi: te
        } = xl(Me);
        this.meshes.push((0, iL.m)(ee, (0, iL.p)(Ye, te, .05), {
          rgb: ye,
          alpha: 1
        }));
        const le = [],
          se = gN(Me, 0)[1];
        for (let Qe = 0; Qe < Me.w * Me.d; Qe++) {
          const [ee, , Pe] = gN(Me, Qe);
          le.push([
            [ee + .5, se + .02 + .01, Pe + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, iL.m)(ee, le, {
          rgb: ye,
          alpha: .25
        }))
      }
      clear(ee) {
        for (const Pe of this.meshes) ee.disposeGameMesh(Pe);
        this.meshes = []
      }
    }
    const Fm = "buildAFactory2Game:";

    function Sm(ee, Pe, Ne) {
      const Me = ee => {
          const [Ne, Me, qe] = ee.box.ctrl;
          return Ne === Pe[0] && Me === Pe[1] && qe === Pe[2]
        },
        qe = ee.find((ee => Me(ee) || GN(ee.box, Pe) >= 0));
      if (!qe) return null;
      const ye = function(ee, Pe, Ne) {
        const {
          w: Me,
          h: qe,
          d: ye
        } = ee.box, Ye = "reactor" === ee.kind ? `${Fm}rxTitle` : `${Fm}batTitle`;
        if (ee.formed) return {
          key: `${Fm}lookPlanFormed`,
          kindKey: Ye,
          w: Me,
          h: qe,
          d: ye,
          count: 0
        };
        let te = 0,
          le = 0;
        for (let Qe = 0; Qe < wN(ee.box); Qe++) {
          const Pe = Ne(gN(ee.box, Qe)),
            Me = null === Pe ? "ok" : IN(ee.kind, rN(ee.box, Qe), Pe);
          te += "missing" === Me ? 1 : 0, le += "wrong" === Me || "blocked" === Me ? 1 : 0
        }
        const se = function(ee, Pe, Ne) {
          if (Pe < 0 || null === Ne) return;
          const Me = rN(ee.box, Pe),
            qe = IN(ee.kind, Me, Ne);
          return "blocked" === qe ? `${Fm}lookWhy_blocked` : "wrong" === qe ? "ctrl" === Me ? `${Fm}lookWhy_ctrl` : `${Fm}lookWhy_reactor_${Me}` : void 0
        }(ee, GN(ee.box, Pe), Ne([Pe[0], Pe[1], Pe[2]]));
        if (te > 0) return {
          key: `${Fm}lookPlanToBuild`,
          kindKey: Ye,
          w: Me,
          h: qe,
          d: ye,
          count: te,
          why: se
        };
        if (le > 0) return {
          key: `${Fm}lookPlanTakeOut`,
          kindKey: Ye,
          w: Me,
          h: qe,
          d: ye,
          count: le,
          why: se
        };
        return {
          key: "reactor" === ee.kind ? `${Fm}lookPlanNoRods` : `${Fm}lookPlanDone`,
          kindKey: Ye,
          w: Me,
          h: qe,
          d: ye,
          count: 0
        }
      }(qe, Pe, Ne);
      return "reactor" === qe.kind && Me(qe) ? {
        ...ye,
        ctrl: !0
      } : ye
    }

    function Zm(ee, Pe) {
      return ee === Pe || null !== ee && null !== Pe && ee.key === Pe.key && ee.kindKey === Pe.kindKey && ee.w === Pe.w && ee.h === Pe.h && ee.d === Pe.d && ee.count === Pe.count && ee.why === Pe.why && ee.ctrl === Pe.ctrl
    }

    function jm() {
      return performance.now()
    }
    class Km {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jm;
        this.now = ee, this.sentAt = void 0, this.sentAt = ee()
      }
      answered() {
        return this.age() > Fq.e
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class zm {
      constructor() {
        this.echoes = []
      }
      add(ee) {
        this.echoes = this.echoes.filter((ee => !ee.answered())), this.echoes.push(ee)
      }
      answered() {
        var ee, Pe;
        return null === (ee = null === (Pe = this.echoes.at(-1)) || void 0 === Pe ? void 0 : Pe.answered()) || void 0 === ee || ee
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ee => ee.answered()))
      }
      age() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.echoes.at(-1)) || void 0 === Pe ? void 0 : Pe.age()) && void 0 !== ee ? ee : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Wm {
      constructor(ee) {
        this.send = ee, this.value = null, this.sent = null, this.echoes = new zm, this.down = !1, this.timer = null
      }
      shown(ee) {
        return null === this.value ? ee : this.down || this.value !== this.sent ? this.value : ee === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ee) : this.value
      }
      pendingFor(ee) {
        return null !== this.value && this.value === this.sent && ee !== this.value ? this.echoes.age() : null
      }
      assume(ee, Pe) {
        this.disarm(), this.down = !1, this.value = ee, this.sent = ee, this.echoes.clear(), this.echoes.add(Pe)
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
    class km {
      constructor() {
        this.pending = new Map
      }
      set(ee, Pe, Ne) {
        var Me;
        const qe = null !== (Me = this.pending.get(ee)) && void 0 !== Me ? Me : {
          on: Pe,
          echoes: new zm
        };
        qe.on = Pe, qe.echoes.add(Ne), this.pending.set(ee, qe)
      }
      shown(ee) {
        let Pe = ee;
        for (const [Ne, {
            on: Me,
            echoes: qe
          }] of this.pending) 0 !== (ee & Ne) === Me && qe.agreeCounts() || qe.answered() ? this.pending.delete(Ne) : Pe = Me ? Pe | Ne : Pe & ~Ne;
        return Pe
      }
      pendingMask() {
        let ee = 0;
        for (const Pe of this.pending.keys()) ee |= Pe;
        return ee
      }
      pendingFor(ee) {
        let Pe = null;
        for (const [Me, {
            on: qe,
            echoes: ye
          }] of this.pending) {
          if (void 0 !== ee && 0 !== (ee & Me) === qe) continue;
          const Ye = ye.age();
          var Ne;
          if (null !== Ye) Pe = Math.max(null !== (Ne = Pe) && void 0 !== Ne ? Ne : 0, Ye)
        }
        return Pe
      }
      clear() {
        this.pending.clear()
      }
    }
    class Dm {
      constructor() {
        this.dims = null, this.echoes = new zm, this.unmet = null
      }
      shown(ee) {
        var Pe;
        return this.dims && (Jm(this.dims, ee) && this.echoes.agreeCounts() || this.echoes.answered()) && (Jm(this.dims, ee) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Pe = this.dims) && void 0 !== Pe ? Pe : ee
      }
      takeUnmet() {
        const ee = this.unmet;
        return this.unmet = null, ee
      }
      set(ee, Pe) {
        this.dims = ee, this.echoes.add(Pe)
      }
      pendingFor(ee) {
        return null === this.dims || ee && Jm(this.dims, ee) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Jm(ee, Pe) {
      return ee[0] === Pe[0] && ee[1] === Pe[1] && ee[2] === Pe[2]
    }
    class pm {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jm;
        this.now = ee, this.taps = new Map
      }
      tap(ee, Pe, Ne) {
        return !this.busy(ee) && (this.taps.set(ee, {
          at: this.now(),
          done: Pe
        }), Ne(), !0)
      }
      settle(ee) {
        for (const [Pe, Ne] of [...this.taps]) Ne.done(ee) && this.taps.delete(Pe)
      }
      busy(ee) {
        const Pe = this.taps.get(ee);
        return !!Pe && (!(this.now() - Pe.at >= Fq.e) || (this.taps.delete(ee), !1))
      }
      busyIds() {
        const ee = new Set;
        for (const Pe of [...this.taps.keys()]) this.busy(Pe) && ee.add(Pe);
        return ee
      }
      clear() {
        this.taps.clear()
      }
    }

    function Am() {
      return performance.now()
    }

    function nm(ee) {
      const Pe = ee.baf2RxNeed.map((ee => {
        let [Pe, Ne] = ee;
        return [Pe, Ne]
      }));
      return JSON.stringify([ee.baf2RxFormed, Pe, ee.baf2RxBad, ee.baf2RxCells])
    }

    function Um(ee, Pe) {
      const Ne = 0 !== (Pe & pe),
        Me = 0 !== (ee.baf2RxFlags & pe);
      return !Ne || Me || "running" !== ee.baf2RxState && "idle" !== ee.baf2RxState ? !Ne && Me && "scram" === ee.baf2RxState && ee.baf2RxFuel > 0 ? "idle" : ee.baf2RxState : "scram"
    }

    function wm(ee) {
      return JSON.stringify([ee.baf2BatFormed, ee.baf2BatNeed, ee.baf2BatBad])
    }

    function Em(ee) {
      return ee.join(",")
    }
    class Tm {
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
    class om {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ee, Pe) {
        this.lastAt = ee, this.lastUntil = ee + Pe
      }
      answered(ee) {
        return this.lastAt >= ee || ee < this.lastUntil
      }
    }
    class gm {
      constructor(ee, Pe) {
        this.send = ee, this.now = Pe, this.hold = new Dm, this.picked = null, this.notTaken = null
      }
      shown(ee) {
        const Pe = this.hold.shown(ee);
        if (this.hold.takeUnmet() && this.picked) {
          var Ne;
          const {
            plans: Pe,
            ctrl: Me,
            at: qe
          } = this.picked;
          this.picked = null, Pe.unpredict(Me), null === (Ne = this.notTaken) || void 0 === Ne || Ne.call(this, ee, qe)
        }
        return Pe
      }
      pendingFor(ee) {
        return this.hold.pendingFor(ee)
      }
      JL(ee, Pe, Ne) {
        ee.predictSize(Pe, Ne), this.picked = {
          plans: ee,
          ctrl: Pe,
          at: this.now()
        }, this.send(ve(Pe, "plan", ...Ne)), this.hold.set(Ne, new Km(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Gm {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Am;
        this.plans = ee, this.readInterior = Pe, this.sendRequest = Ne, this.now = Me, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new km, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Tm, this.redraw = null, this.size = new gm(Ne, Me), this.oneShots = new pm(Me), this.throttle = new Wm((ee => this.sendEchoed("throttle", ee)))
      }
      set(ee) {
        !ee.baf2RxOpen && this.raw && Em(this.raw.baf2RxAt) === Em(ee.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ee), this.Dx(ee)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.raw && (this.size.JL(this.plans, this.raw.baf2RxAt, ee), this.Dx(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ee = this.raw.baf2RxAt;
        this.plans.setStarter(ee, !this.plans.showsStarter(ee)), this.Dx(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Dx(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Dx(this.raw)
      }
      send(ee) {
        if (this.raw) {
          for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
          this.sendRequest(ve(this.raw.baf2RxAt, ee, ...Ne))
        }
      }
      tap(ee, Pe) {
        this.raw && this.oneShots.tap(ee, function(ee, Pe) {
          if ("start" === ee) return ee => 0 === (ee.baf2RxFlags & pe);
          if ("odConfirm" === ee) return ee => 0 !== (ee.baf2RxFlags & Ae);
          const Ne = nm(Pe);
          return ee => nm(ee) !== Ne
        }(ee, this.raw), Pe) && ("start" === ee && (this.startedAt = this.now()), this.Dx(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(pe, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ee, Pe) {
        if (!this.raw) return;
        const Ne = ee === pe ? this.sendEchoed(Pe ? "scram" : "start") : this.sendEchoed("od", Pe ? 1 : 0);
        this.flags.set(ee, Pe, Ne), Pe && ee === pe && this.throttle.assume(0, Ne), this.Dx(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ee) {
        this.throttle.drag(ee), this.raw && this.Dx(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Dx(this.raw)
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
        for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
        return this.sendRequest(ve(this.raw.baf2RxAt, ee, ...Ne)), new Km(this.now)
      }
      Dx(ee) {
        var Pe;
        this.raw = ee;
        const Ne = this.flags.shown(ee.baf2RxFlags),
          Me = {
            ...ee,
            baf2RxFlags: Ne,
            baf2RxTarget: this.throttle.shown(ee.baf2RxTarget),
            baf2RxState: Um(ee, Ne)
          },
          qe = this.size.shown(Me.baf2RxDims),
          ye = this.throttle.pendingFor(),
          Ye = [this.throttle.pendingFor(ee.baf2RxTarget), this.flags.pendingFor(ee.baf2RxFlags), this.size.pendingFor(ee.baf2RxDims)].some((ee => null !== ee)),
          te = this.oneShots.busyIds(),
          le = Me.baf2RxAt;
        let se, Qe, xe = null,
          Re = [Math.max(0, qe[0] - 2), Math.max(0, qe[1] - 2), Math.max(0, qe[2] - 2)];
        if (Me.baf2RxFormed) {
          const [ee, Pe, Ne] = Me.baf2RxDims;
          Re = [Math.max(0, ee - 2), Math.max(0, Pe - 2), Math.max(0, Ne - 2)], se = Array.from(Me.baf2RxCells, Number), Qe = `${Re.join(",")}:${Me.baf2RxCells}`
        } else {
          var Le;
          const ee = null === (Le = this.plans.planAt(le)) || void 0 === Le ? void 0 : Le.box,
            Pe = ee ? AN(ee, "reactor", ...qe) : vN(le, 1, ...qe, pN("reactor", qe[0])),
            Ne = this.readInterior(Pe);
          xe = vt(Re, Ne), se = Ne, Qe = `${Re.join(",")}:${Ne.join("")}`
        }(null === (Pe = this.looksOf) || void 0 === Pe ? void 0 : Pe.key) !== Qe && (this.looksOf = {
          key: Qe,
          looks: Et(Re, se)
        }), this.view = {
          status: Me,
          dims: qe,
          plan: xe,
          inner: Re,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(le),
          odConfirmed: this.odConfirmed || 0 !== (Me.baf2RxFlags & oe),
          guide: this.plans.guideOn(),
          throttlePending: null !== ye,
          pendingFlags: this.flags.pendingMask(),
          busy: te,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Ye || te.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Dx(this.raw)
        }), 250))
      }
    }
    class rm {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Am;
        this.plans = ee, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Tm, this.redraw = null, this.size = new gm(Pe, Ne), this.oneShots = new pm(Ne)
      }
      set(ee) {
        !ee.baf2BatOpen && this.view && Em(this.view.status.baf2BatAt) === Em(ee.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ee), this.Dx(ee)
      }
      tap(ee, Pe) {
        if (!this.view) return;
        const Ne = wm(this.view.status);
        this.oneShots.tap(ee, (ee => wm(ee) !== Ne), Pe) && this.Dx(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.view && (this.size.JL(this.plans, this.view.status.baf2BatAt, ee), this.Dx(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Dx(this.view.status)
      }
      subscribe(ee) {
        return this.listeners.subscribe(ee)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Dx(ee) {
        const Pe = this.size.shown(ee.baf2BatDims),
          Ne = this.oneShots.busyIds();
        this.view = {
          status: ee,
          dims: Pe,
          capacity: el(Pe, ee.baf2BatDims) ? ee.baf2BatCapacity : gt(...Pe),
          guide: this.plans.guideOn(),
          busy: Ne
        }, this.listeners.notify(), Ne.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Dx(this.view.status)
        }), 250))
      }
    }
    const Bm = "buildAFactory2Game:";

    function Cm() {
      var ee;
      const Pe = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Pe) return null;
      const Ne = Pe.querySelector(".ExitButton");
      return function(ee, Pe) {
        const Ne = Pe ? Pe.left - 8 : ee.right;
        return {
          left: ee.left,
          top: ee.top,
          width: Math.max(0, Ne - ee.left),
          height: ee.height
        }
      }(Pe.getBoundingClientRect(), null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.getBoundingClientRect()) && void 0 !== ee ? ee : null)
    }
    const fm = (0, Me.memo)((function(ee) {
      let {
        store: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Lq.D)(), [qe, ye] = (0, Me.useState)((() => Pe.get())), [Ye, te] = (0, Me.useState)((() => performance.now()));
      (0, Me.useEffect)((() => (ye(Pe.get()), Pe.subscribe((() => {
        ye(Pe.get()), te(performance.now())
      })))), [Pe]);
      const {
        alarm: le,
        boomAt: se
      } = qe, Qe = null !== le && null !== le.secs, [xe, Re] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        if (!Qe) return;
        Re(Cm());
        const ee = setInterval((() => {
          te(performance.now()), Re(Cm())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [Qe]);
      const [Le, me] = (0, Me.useState)(!1);
      return (0, Me.useEffect)((() => {
        if (se === -1 / 0) return;
        me(!0);
        const ee = setTimeout((() => {
          me(!1)
        }), 1300);
        return () => {
          clearTimeout(ee)
        }
      }), [se]), (0, sy.jsxs)(sy.Fragment, {
        children: [null !== le && (0, sy.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Ne(le.hot ? `${Bm}rxAlarmSiren` : `${Bm}rxAlarmDamaged`, {
            amount: String(le.damage)
          })
        }), null !== le && null !== le.secs && (0, sy.jsx)("div", {
          className: xe ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== xe && void 0 !== xe ? xe : void 0,
          "aria-live": "assertive",
          children: Ne(`${Bm}rxAlarmCountdown`, {
            amount: String((he = le.secs, ue = Ye - le.receivedAt, Math.max(1, Math.ceil(he - ue / 1e3))))
          })
        }), Le && (0, sy.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var he, ue
    }));
    class Im {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      VR(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ne = ee.baf2RxAlarmAt.join(",");
        let Me = this.snapshot.boomAt;
        if (ee.baf2RxAlarmBoom) this.byReactor.delete(Ne), Me = Pe;
        else if (ee.baf2RxAlarmDamage <= 0) this.byReactor.delete(Ne);
        else {
          var qe;
          this.byReactor.set(Ne, {
            damage: ee.baf2RxAlarmDamage,
            secs: null !== (qe = ee.baf2RxAlarmSecs) && void 0 !== qe ? qe : null,
            hot: !0 === ee.baf2RxAlarmHot,
            receivedAt: Pe
          })
        }
        this.Dx(Me)
      }
      retain(ee) {
        let Pe = !1;
        for (const Ne of [...this.byReactor.keys()]) ee.has(Ne) || (this.byReactor.delete(Ne), Pe = !0);
        Pe && this.Dx(this.snapshot.boomAt)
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
      Dx(ee) {
        let Pe = null;
        for (const Ne of this.byReactor.values())(!Pe || Ne.damage > Pe.damage) && (Pe = Ne);
        this.snapshot = {
          alarm: Pe,
          boomAt: ee
        };
        for (const Ne of this.listeners) Ne()
      }
    }
    const im = {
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

    function Om(ee) {
      return [ee[0], ee[1], ee[2]]
    }

    function cm(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    class am {
      constructor(ee) {
        if (this.plans = ee, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ee;
            return {
              active: this.glows.flatMap((ee => {
                let {
                  record: Pe
                } = ee;
                return Pe ? [Pe] : []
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
      check(ee, Pe, Ne) {
        const Me = new Set(Pe.map((ee => cm(ee.box.ctrl))));
        for (const Ye of function(ee, Pe) {
            const Ne = [],
              Me = new Map(ee);
            ee.clear();
            for (const qe of Pe) {
              const Pe = BL(qe.box.ctrl),
                ye = qe.formed ? qe.level : 0;
              ee.set(Pe, ye), ye > 0 && 0 === Me.get(Pe) && Ne.push(qe)
            }
            return Ne
          }(this.levels, this.plans.all())) Me.has(cm(Ye.box.ctrl)) && this.show(ee, Ye, "on", Ne);
        const qe = this.plans.lastFormed();
        if (null === qe || qe.receivedAt <= this.flashedAt) return null;
        this.flashedAt = qe.receivedAt;
        const ye = function(ee, Pe) {
          var Ne;
          const Me = BL(ee);
          return null !== (Ne = Pe.find((ee => BL(ee.box.ctrl) === Me))) && void 0 !== Ne ? Ne : null
        }(qe.ctrl, Pe);
        return ye && this.show(ee, ye, "formed", Ne), ye
      }
      fade(ee, Pe) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Ne => {
          let {
            mesh: Me,
            glow: qe,
            startMs: ye,
            record: Ye
          } = Ne;
          const te = (Pe - ye) / im[qe].ms;
          return te >= 1 ? (ee.disposeGameMesh(Me), Ye && (Ye.endMs = Pe), !1) : (ee.setGameMesh(Me, {
            visibility: "formed" === qe ? 1 - te : Math.sin(Math.PI * te)
          }), !0)
        })))
      }
      dispose(ee) {
        for (const {
            mesh: Ne
          }
          of this.glows) ee.disposeGameMesh(Ne);
        this.glows = [], this.levels.clear();
        const Pe = "undefined" !== typeof window ? window : null;
        (null === Pe || void 0 === Pe ? void 0 : Pe.baf2Glows) === this.devAccessor && delete Pe.baf2Glows
      }
      show(ee, Pe, Ne, Me) {
        const {
          lo: qe,
          hi: ye
        } = xl(Pe.box);
        let Ye = null;
        this.devLog && (Ye = {
          glow: Ne,
          ctrl: Om(Pe.box.ctrl),
          lo: Om(qe),
          hi: Om(ye),
          startMs: Me,
          endMs: null
        }, this.devLog.push(Ye), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ee, Ne, (0, iL.p)(qe, ye, im[Ne].thick)),
          glow: Ne,
          startMs: Me,
          record: Ye
        })
      }
      build(ee, Pe, Ne) {
        const Me = (0, iL.m)(ee, Ne, {
          rgb: im[Pe].colour,
          alpha: 1
        });
        return ee.setGameMesh(Me, {
          visibility: 0
        }), Me
      }
    }
    const bm = 1 / .6,
      eh = {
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
        blendMode: Lt.i.Standard,
        soft: !0
      },
      Ph = {
        ...eh,
        size: [.25, .4],
        count: 2
      };

    function Nh(ee) {
      return {
        colours: [ee, ee],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Lt.i.Add,
        soft: !1
      }
    }
    const Mh = Nh([150, 225, 255]),
      qh = Nh([185, 145, 255]),
      yh = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Yh(ee) {
      const Pe = ZP[ee];
      return null === Pe.fuelSlot || IP(Pe) ? yh.includes(ee) ? qh : Mh : eh
    }
    const th = {
        kind: "smokePuff"
      },
      lh = [.2, .025, .2];

    function sh(ee, Pe) {
      const [
        [Ne, Me, qe],
        [ye, Ye, te]
      ] = ee.colours;
      return {
        texture: ee.soft ? th : "square_particle",
        capacity: Pe,
        minLifeTime: ee.life[0] / bm,
        maxLifeTime: ee.life[1] / bm,
        minEmitPower: ee.power[0] * bm,
        maxEmitPower: ee.power[1] * bm,
        minSize: ee.size[0],
        maxSize: ee.size[1],
        emitRate: 0,
        gravity: [0, ee.lift * bm * bm, 0],
        dir1: [-ee.spread, 1, -ee.spread],
        dir2: [ee.spread, 1, ee.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ne, Me, qe, ee.alpha],
          maxColor: [ye, Ye, te, ee.alpha]
        }, {
          timeFraction: 1,
          minColor: [Ne, Me, qe, 0],
          maxColor: [ye, Ye, te, 0]
        }],
        blendMode: ee.blendMode
      }
    }
    class Qh {
      constructor(ee) {
        this.fixed = ee, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ee, Pe, Ne) {
        var Me;
        if (Ne === this.lastFrame) return !1;
        this.lastFrame = Ne;
        const qe = this.at;
        qe[0] = Pe[0] + .5, qe[1] = Pe[1] + 1.025, qe[2] = Pe[2] + .5;
        const ye = null !== (Me = this.fixed) && void 0 !== Me ? Me : te() ? Ph : eh;
        let Ye = this.particles.get(ye);
        return Ye || (Ye = ee.createParticles(function(ee) {
          return sh(ee, Math.ceil(12 * ee.count * ee.life[1]) + ee.count)
        }(ye), {
          pos: qe,
          half: lh
        }), this.particles.set(ye, Ye)), Ye.moveTo(qe), Ye.emit(ye.count), !0
      }
      dispose() {
        for (const ee of this.particles.values()) ee.stop();
        this.particles.clear()
      }
    }
    class xh {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ee) {
        this.indexed = !0;
        for (const Pe of HP) {
          const Ne = Yh(Pe);
          for (let Me = 1; Me <= 4; Me++) {
            const qe = ee.blockNameToBlockId(`${Pe}|meta|rot${Me}|Running`, !0);
            if (null === qe) continue;
            let ye = this.pufferIndexByStyle.get(Ne);
            void 0 === ye && (ye = this.pufferList.push(new Qh(Ne === eh ? null : Ne)) - 1, this.pufferIndexByStyle.set(Ne, ye)), this.pufferIndexById[qe] = ye + 1
          }
        }
      }
      onAfterRender(ee, Pe) {
        this.indexed || this.index(ee);
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250) / 1e3;
        this.lastMs = Ne, this.frame++, ee.particlesEnabled() ? (this.scan(ee, Pe), this.puff(ee, Me)) : this.sources = []
      }
      dispose() {
        for (const ee of this.pufferList) ee.dispose();
        this.sources = [], this.found = []
      }
      scan(ee, Pe) {
        0 === this.scanRow && (this.origin = [Math.floor(Pe[0]) - 12, Math.floor(Pe[1]) - 6, Math.floor(Pe[2]) - 12]);
        const Ne = Math.min(this.scanRow + 16, 325),
          [Me, qe, ye] = this.origin,
          Ye = this.hits;
        Ye.length = 0;
        for (let te = this.scanRow; te < Ne; te++) {
          const Pe = Me + te % 25,
            Ne = qe + Math.floor(te / 25);
          ee.scanBlocks(Pe, Ne, ye, Pe + 1, Ne + 1, ye + 25, this.pufferIndexById, Ye)
        }
        for (let te = 0; te < Ye.length; te += 4) {
          const ee = Ye[te + 3];
          this.found.push({
            pos: [Ye[te], Ye[te + 1], Ye[te + 2]],
            xt: ee,
            puffer: this.pufferList[this.pufferIndexById[ee] - 1]
          })
        }
        this.scanRow = Ne, 325 === Ne && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ee, Pe) {
        const Ne = this.sources.length;
        if (0 !== Ne) {
          this.budget = Math.min(this.budget + Math.min(Ne / 1.2, 12) * Pe, 2);
          for (let Pe = 0; Pe < Ne && this.budget >= 1; Pe++) {
            const Pe = this.sources[this.cursor % Ne];
            this.cursor = (this.cursor + 1) % Ne, ee.getBlockId(Pe.pos[0], Pe.pos[1], Pe.pos[2]) === Pe.xt && (Pe.puffer.puff(ee, Pe.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Rh = {
        ...Nh([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Lh = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function mh(ee) {
      return 0 === ee.spots.length ? 0 : Math.min(1 * ee.level, 4)
    }

    function hh(ee) {
      return 0 === ee.glass.length ? 0 : Math.min(.75 * ee.level, 3)
    }

    function uh(ee) {
      return `${ee.ctrl.join(",")}:${ee.rot}:${ee.cu},${ee.cv}:${ee.w},${ee.h},${ee.d}`
    }

    function Hh(ee, Pe) {
      const Ne = Pe.w - 2,
        Me = Pe.h - 2,
        qe = Pe.d - 2,
        ye = [];
      for (let Ye = 0; Ye < Ne * Me * qe; Ye++) {
        const te = Ye % Ne,
          le = Math.floor(Ye / Ne) % qe,
          se = Math.floor(Ye / (Ne * qe));
        if (te > 0 && te < Ne - 1 && le > 0 && le < qe - 1 && se > 0 && se < Me - 1) continue;
        const Qe = gN(Pe, CN(Pe, Ye)),
          xe = Rm(ee, Qe);
        if (null !== xe && "Fuel Rod" === VN(xe))
          for (const Pe of Lh) {
            const Ne = [Qe[0] + Pe[0], Qe[1] + Pe[1], Qe[2] + Pe[2]];
            dh(ee, Ne) && ye.push(Vh(Ne, Pe))
          }
      }
      return ye
    }

    function Xh(ee, Pe) {
      const {
        lo: Ne,
        hi: Me
      } = xl(Pe), qe = [];
      for (let ye = Ne[0]; ye < Me[0]; ye++)
        for (let Pe = Ne[1]; Pe < Me[1]; Pe++) {
          const Ye = ye === Ne[0] || ye === Me[0] - 1 || Pe === Ne[1] || Pe === Me[1] - 1 ? 1 : Math.max(1, Me[2] - 1 - Ne[2]);
          for (let te = Ne[2]; te < Me[2]; te += Ye) {
            const Ye = [ye, Pe, te];
            if (!dh(ee, Ye)) continue;
            const le = ye === Ne[0] ? Lh[1] : ye === Me[0] - 1 ? Lh[0] : te === Ne[2] ? Lh[5] : te === Me[2] - 1 ? Lh[4] : Pe === Ne[1] ? Lh[3] : Lh[2];
            qe.push(Vh(Ye, le))
          }
        }
      return qe
    }

    function dh(ee, Pe) {
      const Ne = Rm(ee, Pe);
      return null !== Ne && "Reactor Glass" === VN(Ne)
    }

    function Vh(ee, Pe) {
      return [
        [ee[0] + .5 + .55 * Pe[0], ee[1] + .5 + .55 * Pe[1], ee[2] + .5 + .55 * Pe[2]],
        [0 === Pe[0] ? .4 : .02, 0 === Pe[1] ? .4 : .02, 0 === Pe[2] ? .4 : .02]
      ]
    }
    class Fh {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ee, Pe, Ne, Me) {
        const qe = [],
          ye = new Set;
        for (const se of Pe) {
          var Ye, te, le;
          const {
            box: Pe
          } = se;
          if ("reactor" !== se.kind || se.level <= 0 || (Pe.ctrl[0] - Ne[0]) ** 2 + (Pe.ctrl[1] - Ne[1]) ** 2 + (Pe.ctrl[2] - Ne[2]) ** 2 > 576) continue;
          const Qe = uh(Pe);
          ye.add(Qe);
          let xe = this.spots.get(Qe);
          if ((!xe || Me - xe.at > 3e3) && (xe = {
              at: Me,
              spots: Hh(ee, Pe),
              glass: Xh(ee, Pe)
            }, this.spots.set(Qe, xe)), 0 === xe.spots.length && 0 === xe.glass.length) continue;
          const Re = this.sparking.find((ee => ee.key === Qe));
          qe.push({
            key: Qe,
            level: se.level,
            spots: xe.spots,
            glass: xe.glass,
            budget: null !== (Ye = null === Re || void 0 === Re ? void 0 : Re.budget) && void 0 !== Ye ? Ye : 0,
            cursor: null !== (te = null === Re || void 0 === Re ? void 0 : Re.cursor) && void 0 !== te ? te : 0,
            glassBudget: null !== (le = null === Re || void 0 === Re ? void 0 : Re.glassBudget) && void 0 !== le ? le : 0
          })
        }
        for (const se of this.spots.keys()) ye.has(se) || this.spots.delete(se);
        this.sparking = qe
      }
      emit(ee, Pe, Ne) {
        var Me;
        if (0 === this.sparking.length || !ee.particlesEnabled() || Ne === this.lastFrame) return;
        this.lastFrame = Ne;
        let qe = 0,
          ye = 0;
        for (const me of this.sparking) qe += mh(me), ye += hh(me);
        const Ye = qe > 8 ? 8 / qe : 1,
          te = ye > 6 ? 6 / ye : 1;
        let le, se = null,
          Qe = null;
        for (const me of this.sparking) me.budget = Math.min(me.budget + mh(me) * Ye * Pe, 2), me.budget >= 1 && (!se || me.budget > se.budget) && (se = me), me.glassBudget = Math.min(me.glassBudget + hh(me) * te * Pe, 2), me.glassBudget >= 1 && (!Qe || me.glassBudget > Qe.glassBudget) && (Qe = me);
        if (se) se.budget--, le = se.spots[se.cursor++ % se.spots.length];
        else {
          if (!Qe) return;
          Qe.glassBudget--, le = Qe.glass[Math.floor(Math.random() * Qe.glass.length)]
        }
        const [xe, Re] = le, Le = null !== (Me = this.emitter) && void 0 !== Me ? Me : this.create(ee, xe, Re);
        Le.moveTo(xe, Re), Le.emit(Rh.count)
      }
      dispose() {
        var ee;
        null === (ee = this.emitter) || void 0 === ee || ee.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ee, Pe, Ne) {
        const Me = Math.ceil(14 * Rh.count * Rh.life[1]) + Rh.count;
        return this.emitter = ee.createParticles(sh(Rh, Me), {
          pos: Pe,
          half: Ne
        }), this.emitter
      }
    }
    const Sh = [2, 3.2],
      Zh = 1 / 3,
      jh = 1 / .6,
      Kh = {
        texture: th,
        capacity: Math.ceil(18 * Sh[1]) + 4,
        minLifeTime: Sh[0] / jh,
        maxLifeTime: Sh[1] / jh,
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
        blendMode: Lt.i.Standard
      };
    class zh {
      constructor(ee) {
        this.plans = ee, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Fh, this.frame = 0, this.outline = new am(ee)
      }
      onAfterRender(ee, Pe, Ne) {
        const Me = performance.now(),
          qe = 0 === this.lastMs ? 0 : Math.min(Me - this.lastMs, 250) / 1e3;
        if (this.lastMs = Me, this.outline.fade(ee, Me), this.puff(ee, qe, Ne), this.sparks.emit(ee, qe, this.frame++), Me - this.lastCheckMs < 150) return;
        this.lastCheckMs = Me;
        const ye = this.plans.all().filter((ee => ee.formed && Wh(ee.box.ctrl, Ne) <= 4096));
        this.plumes = ye.filter((ee => "reactor" === ee.kind && ee.level > 0)).map((ee => ({
          box: ee.box,
          level: ee.level
        }))), this.updateHums(ee, Pe, ye, Ne), this.sparks.update(ee, ye, Ne, Me), this.chimeFormed(ee, Pe, ye, Me)
      }
      dispose(ee) {
        var Pe;
        this.outline.dispose(ee), null === (Pe = this.steam) || void 0 === Pe || Pe.dispose(), this.steam = null, this.sparks.dispose();
        for (const Ne of this.hums.values()) Ne.stop();
        this.hums.clear()
      }
      chimeFormed(ee, Pe, Ne, Me) {
        const qe = this.outline.check(ee, Ne, Me);
        qe && ee.playSound(Pe, "exp_levelup", .6, 1, {
          Ze: [qe.box.ctrl[0] + .5, qe.box.ctrl[1], qe.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ee, Pe, Ne) {
        const Me = this.plumes;
        if (0 === Me.length || !ee.particlesEnabled()) return void(this.plumeBudget = 0);
        const qe = Me.reduce(((ee, Pe) => ee + 3 * Pe.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + qe * Pe, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let ye = this.plumeCursor % (qe / 3);
        this.plumeCursor++;
        let Ye = Me[0];
        for (const xe of Me) {
          if (ye < xe.level) {
            Ye = xe;
            break
          }
          ye -= xe.level
        }
        const {
          lo: te,
          hi: le
        } = xl(Ye.box);
        if (function(ee, Pe, Ne) {
            const Me = Math.max(ee[0] - Ne[0], 0, Ne[0] - Pe[0]),
              qe = Math.max(ee[2] - Ne[2], 0, Ne[2] - Pe[2]);
            return Math.hypot(Me, Ne[1] - Pe[1], qe)
          }(te, le, Ne) < 6 && Math.random() > Zh) return;
        const se = [(te[0] + le[0]) / 2, le[1] + .05, (te[2] + le[2]) / 2],
          Qe = [(le[0] - te[0]) / 2 - .5, .05, (le[2] - te[2]) / 2 - .5];
        this.steam ??= ee.createParticles(Kh, {
          pos: se,
          half: Qe
        }), this.steam.moveTo(se, Qe), this.steam.emit(1)
      }
      updateHums(ee, Pe, Ne, Me) {
        const qe = new Map;
        for (const Ye of Ne) "reactor" === Ye.kind && Ye.level > 0 && Wh(Ye.box.ctrl, Me) <= 576 && qe.set(`${ye=Ye.box.ctrl,`${ye[0]},${ye[1]},${ye[2]}`}:${Ye.level}`, Ye);
        var ye;
        for (const [Ye, te] of this.hums) qe.has(Ye) || (te.stop(), this.hums.delete(Ye));
        for (const [Ye, te] of qe) {
          if (this.hums.has(Ye)) continue;
          const {
            lo: Ne,
            hi: Me
          } = xl(te.box), qe = [(Ne[0] + Me[0]) / 2, Ne[1], (Ne[2] + Me[2]) / 2], ye = ee.playSound(Pe, "rocketEngineLoop", .08 + .06 * te.level, .55, {
            Ze: qe,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          ye && this.hums.set(Ye, ye)
        }
      }
    }

    function Wh(ee, Pe) {
      return (ee[0] - Pe[0]) ** 2 + (ee[1] - Pe[1]) ** 2 + (ee[2] - Pe[2]) ** 2
    }
    class kh {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      VR(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Me = [ee.baf2BombAt[0], ee.baf2BombAt[1], ee.baf2BombAt[2]],
          qe = ee.baf2BombR;
        if (ee.baf2BombBoom) {
          const ee = Math.hypot(Pe[0] - Me[0], Pe[1] - Me[1], Pe[2] - Me[2]);
          this.Dx({
            fuse: null,
            blast: {
              at: Me,
              r: qe,
              receivedAt: Ne,
              distance: ee,
              flash: ee <= 3 * qe
            }
          })
        } else this.Dx({
          ...this.snapshot,
          fuse: ee.baf2BombMs > 0 ? {
            at: Me,
            r: qe,
            endsAt: Ne + ee.baf2BombMs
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
      Dx(ee) {
        this.snapshot = ee;
        for (const Pe of this.listeners) Pe()
      }
    }
    const Dh = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        store: Ne
      } = ee;
      const {
        t: qe
      } = (0, Lq.D)(), [ye, Ye] = (0, Me.useState)((() => Ne.get())), [te, le] = (0, Me.useState)((() => performance.now()));
      (0, Me.useEffect)((() => (Ye(Ne.get()), Ne.subscribe((() => {
        Ye(Ne.get()), le(performance.now())
      })))), [Ne]);
      const {
        fuse: se,
        blast: Qe
      } = ye;
      (0, Me.useEffect)((() => {
        if (!se) return;
        const ee = setInterval((() => {
          le(performance.now())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [se]);
      const [xe, Re] = (0, Me.useState)(!1);
      (0, Me.useEffect)((() => {
        if (null === Qe || void 0 === Qe || !Qe.flash) return;
        Re(!0);
        const ee = setTimeout((() => {
          Re(!1)
        }), 2500);
        return () => {
          clearTimeout(ee)
        }
      }), [Qe]);
      const Le = se ? function(ee, Pe) {
        return ee.endsAt <= Pe ? 0 : Math.ceil((ee.endsAt - Pe) / 1e3)
      }(se, te) : 0;
      return (0, sy.jsxs)(sy.Fragment, {
        children: [Le > 0 && (0, sy.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: qe("buildAFactory2Game:bombCountdown", {
            amount: String(Le),
            radius: String(null !== (Pe = null === se || void 0 === se ? void 0 : se.r) && void 0 !== Pe ? Pe : 0)
          })
        }), xe && (0, sy.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Jh(ee) {
      const Pe = Math.min(4, Math.max(1, ee / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ee / 4)),
        capSpread: Math.min(5 * ee / 8, 24 * Pe),
        capThick: 6 * Pe,
        stemHalfWidth: 3 * Pe,
        puffScale: Pe
      }
    }
    class vh {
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
    const ph = 1 / .6,
      Ah = [.2, .1, .2],
      nh = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Uh = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Lt.i.Standard,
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
      wh = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Lt.i.Standard,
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
      Eh = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Lt.i.Standard,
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
      Th = {
        texture: th,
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
        blendMode: Lt.i.Add
      };
    class oh {
      constructor(ee) {
        this.store = ee, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new vh, this.timers = []
      }
      onAfterRender(ee, Pe) {
        const Ne = performance.now(),
          Me = 0 === this.lastMs ? 0 : Math.min(Ne - this.lastMs, 250) / 1e3;
        this.lastMs = Ne;
        const {
          fuse: qe,
          blast: ye
        } = this.store.get();
        null !== ye && ye !== this.shownBlast && (this.shownBlast = ye, this.startBlast(ee, Pe, ye, Ne));
        const Ye = ee.particlesEnabled();
        null !== qe && qe.endsAt > Ne && Ye ? this.emitBeacon(ee, qe, Me, Ne) : this.beaconBudget = 0, null !== this.cloud && (Ne - this.cloud.startMs > 33e3 ? this.disposeCloud(ee) : (this.far.hold(ee), Ye && this.emitCloud(ee, Me, Ne)))
      }
      dispose(ee) {
        var Pe;
        null === (Pe = this.beacon) || void 0 === Pe || Pe.dispose(), this.beacon = null, this.disposeCloud(ee);
        for (const Ne of this.timers) clearTimeout(Ne);
        this.timers.length = 0
      }
      emitBeacon(ee, Pe, Ne, Me) {
        const qe = Pe.endsAt - Me < 5e3 ? 350 : 1e3,
          ye = .5 + .5 * Math.sin(2 * Math.PI * Me / qe);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * ye * Ne, 4), this.beaconBudget < 1) return;
        const Ye = Math.floor(this.beaconBudget);
        this.beaconBudget -= Ye;
        const [te, le, se] = Pe.at, Qe = [te + .5, le + 1.1, se + .5];
        this.beacon ??= ee.createParticles(Th, {
          pos: Qe,
          half: Ah
        }), this.beacon.moveTo(Qe), this.beacon.emit(Ye)
      }
      startBlast(ee, Pe, Ne, Me) {
        var qe;
        null === (qe = this.beacon) || void 0 === qe || qe.dispose(), this.beacon = null, this.disposeCloud(ee);
        const ye = (0, xt.isMobile)() ? .5 : 1;
        this.streams = [Uh, wh, Eh].map((ee => {
          const Pe = Math.round(ee.count * ye);
          return {
            spec: ee,
            particles: null,
            rate: Pe / ((ee.toMs - ee.fromMs) / 1e3),
            budget: 0,
            left: Pe
          }
        })), this.cloud = {
          blast: Ne,
          startMs: Me
        };
        const Ye = Math.max(.25, 1 - Ne.distance / (6 * Ne.r)),
          te = Ne.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Ne, Me, qe] of nh) Gh(ee, Pe, Ne, Ye * Me, qe)
        }), te))
      }
      emitCloud(ee, Pe, Ne) {
        const {
          blast: Me,
          startMs: qe
        } = this.cloud, ye = Ne - qe, [Ye, te, le] = Me.at, se = Jh(Me.r);
        for (const Qe of this.streams) {
          const {
            spec: Ne
          } = Qe;
          if (Qe.left <= 0 || ye < Ne.fromMs) continue;
          Qe.budget += Qe.rate * Pe;
          const qe = Math.min(Math.floor(Qe.budget), Qe.left);
          if (qe < 1) continue;
          Qe.budget -= qe, Qe.left -= qe;
          const xe = Qe.particles ??= this.createStream(ee, Ne, Me);
          if (Ne === Uh) {
            const ee = se.stemHalfWidth;
            xe.moveTo([Ye, te + 1, le], [ee, 1, ee])
          } else if (Ne === wh) {
            const ee = se.capSpread * Math.min(1, (ye - Ne.fromMs) / 3e3),
              Pe = Math.sqrt(Math.random()),
              Me = 2 * Math.random() * Math.PI,
              qe = Math.cos(Me) * Pe,
              Qe = Math.sin(Me) * Pe,
              Re = Ye + qe * ee,
              Le = le + Qe * ee,
              me = se.capThick,
              he = te + se.capHeight + me * (1 - Pe * Pe) * 2;
            xe.setDirections([.7 * qe, .05, .7 * Qe], [qe, .2, Qe]), xe.moveTo([Re, he, Le], [me, me, me])
          } else {
            this.ringAngle += 2.39996;
            const ee = Math.cos(this.ringAngle),
              Pe = Math.sin(this.ringAngle);
            xe.setDirections([ee, .05, Pe], [ee, .1, Pe]), xe.moveTo([Ye + 2 * ee, te + .5, le + 2 * Pe], [0, .5, 0])
          }
          xe.emit(qe)
        }
      }
      createStream(ee, Pe, Ne) {
        const {
          r: Me
        } = Ne, qe = Math.max(Pe.life[0], Me / 25), ye = Pe === Eh ? [.9 * qe, qe] : Pe.life, Ye = Jh(Me), te = Pe === Eh ? 1 : Ye.puffScale, le = {
          texture: th,
          capacity: Pe.count + 4,
          minLifeTime: ye[0] / ph,
          maxLifeTime: ye[1] / ph,
          minSize: Pe.size[0] * te,
          maxSize: Pe.size[1] * te,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Pe.gravity * ph * ph, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Pe.from[0],
            maxColor: Pe.from[1]
          }, {
            timeFraction: .6,
            minColor: gh(Pe.from[0], Pe.to[0]),
            maxColor: gh(Pe.from[1], Pe.to[1])
          }, {
            timeFraction: 1,
            minColor: Pe.to[0],
            maxColor: Pe.to[1]
          }],
          blendMode: Pe.blend
        };
        if (Pe === Uh) {
          const ee = Ye.capHeight / ((ye[0] + ye[1]) / 2);
          le.minEmitPower = .9 * ee * ph, le.maxEmitPower = 1.05 * ee * ph, le.dir1 = [-.1, 1, -.1], le.dir2 = [.1, 1, .1]
        } else Pe === wh ? (le.minEmitPower = 1.2, le.maxEmitPower = 2, le.dir1 = [-1, .05, -1], le.dir2 = [1, .2, 1]) : (le.minEmitPower = 39.583333333333336, le.maxEmitPower = 41.66666666666667, le.dir1 = [1, 0, 0], le.dir2 = [1, 0, 0]);
        return ee.createParticles(le, {
          pos: Ne.at
        })
      }
      disposeCloud(ee) {
        for (const Ne of this.streams) {
          var Pe;
          null === (Pe = Ne.particles) || void 0 === Pe || Pe.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ee)
      }
    }

    function gh(ee, Pe) {
      return [(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2, .75 * ee[3]]
    }

    function Gh(ee, Pe, Ne, Me, qe) {
      try {
        ee.playSound(Pe, Ne, Me, qe)
      } catch (ye) {
        console.error(ye)
      }
    }
    const rh = {
        capacity: 720,
        perS: 100
      },
      Bh = {
        capacity: 320,
        perS: 44
      };
    class Ch {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ee, Pe) {
        this.zone = {
          centre: [...ee.centre],
          r: ee.r,
          band: ee.band ? [ee.band[0], ee.band[1]] : void 0
        }, this.endsAt = Pe
      }
      stop() {
        this.zone = null
      }
      VR(ee, Pe) {
        const {
          baf2FalloutMs: Ne,
          baf2FalloutAt: Me,
          baf2FalloutR: qe,
          baf2FalloutY: ye
        } = ee;
        Ne > 0 && Me && void 0 !== qe ? this.start({
          centre: Me,
          r: qe,
          band: ye
        }, Pe + Ne) : this.stop()
      }
      perS(ee, Pe, Ne) {
        const Me = this.zone;
        if (!Me) return 0;
        const qe = this.endsAt - ee;
        return qe <= 0 ? (this.zone = null, 0) : Me.band && (Pe[1] < Me.band[0] || Pe[1] > Me.band[1]) || Math.hypot(Pe[0] - Me.centre[0], Pe[2] - Me.centre[2]) > Me.r ? 0 : Ne.perS * Math.min(1, qe / 5e3)
      }
    }
    const fh = [5, 7],
      Ih = [24, 8, 24],
      ih = .5,
      Oh = 1 / .6,
      ch = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class ah {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, xt.isMobile)();
        this.state = new Ch, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ee) {
          return ee ? Bh : rh
        }(ee)
      }
      startFallout(ee, Pe) {
        this.state.start(ee, Pe)
      }
      stopFallout() {
        this.state.stop()
      }
      VR(ee) {
        this.state.VR(ee, performance.now())
      }
      onAfterRender(ee, Pe) {
        var Ne;
        const Me = performance.now(),
          qe = 0 === this.lastMs ? 0 : Math.min(Me - this.lastMs, 250) / 1e3;
        this.lastMs = Me;
        const ye = this.state.perS(Me, Pe, this.tier);
        if (ye <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + ye * qe, ye / 4);
        const Ye = Math.floor(this.budget);
        if (Ye < 1) return;
        this.budget -= Ye;
        const te = this.at;
        te[0] = Pe[0], te[1] = Pe[1] + 12, te[2] = Pe[2];
        const le = null !== (Ne = this.systems) && void 0 !== Ne ? Ne : this.create(ee, te),
          se = this.amounts;
        se[0] = 0, se[1] = 0;
        for (let Qe = 0; Qe < Ye; Qe++) se[Math.random() < .3 ? 1 : 0]++;
        for (let Qe = 0; Qe < le.length; Qe++) se[Qe] > 0 && (le[Qe].moveTo(te, Ih), le[Qe].emit(se[Qe]))
      }
      dispose() {
        for (const Pe of null !== (ee = this.systems) && void 0 !== ee ? ee : []) {
          var ee;
          Pe.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ee, Pe) {
        return this.systems = ch.map((Ne => {
          let {
            rgba: [Me, qe, ye, Ye],
            share: te
          } = Ne;
          const le = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * te),
            minLifeTime: fh[0] / Oh,
            maxLifeTime: fh[1] / Oh,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [ih, -1, ih],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Me, qe, ye, 0]
            }, {
              timeFraction: .15,
              minColor: [Me, qe, ye, Ye]
            }, {
              timeFraction: .8,
              minColor: [Me, qe, ye, Ye]
            }, {
              timeFraction: 1,
              minColor: [Me, qe, ye, 0]
            }],
            blendMode: Lt.i.Standard
          };
          return ee.createParticles(le, {
            pos: Pe,
            half: Ih
          })
        })), this.systems
      }
    }
    const bh = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function eu(ee) {
      const Pe = /\|rot(\d)/.exec(ee);
      return bh[Pe ? Number(Pe[1]) : 1]
    }
    var Pu = Ne(749),
      Nu = Ne(45424);
    const Mu = new Set(Pu.p);

    function qu(ee) {
      if (-2 !== ee.count) return null;
      const Pe = ce(ee.item);
      return null !== Pe && Mu.has(Pe) ? Pe : null
    }

    function yu(ee) {
      const {
        width: Pe,
        height: Ne
      } = (0, Nu.d)(ee).hitBoxDimensions;
      return .55 / Math.max(Pe, Ne)
    }

    function Yu(ee, Pe, Ne) {
      if (!Ne) return !1;
      const Me = ee[0] + .5 - Pe[0],
        qe = ee[1] + .5 - Pe[1],
        ye = ee[2] + .5 - Pe[2];
      return Me * Me + qe * qe + ye * ye <= 576
    }

    function tu(ee, Pe) {
      return Math.atan2(ee[0], ee[2]) + Math.PI + Pe
    }

    function lu(ee, Pe) {
      const Ne = 2 * Math.PI;
      return (ee + Ne * Pe / 1e4) % Ne
    }
    class su {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ee, this.now = Pe, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ee.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ee, Pe) {
        if (0 === this.farms.size) return;
        const Ne = this.now(),
          Me = Number.isNaN(this.frameMs) ? 0 : Math.min(Ne - this.frameMs, 100);
        this.frameMs = Ne, Ne - this.checkedMs >= 1e3 && (this.checkedMs = Ne, this.check(ee, Pe));
        for (const qe of this.farms.values()) qe.shown && qe.running && null !== qe.model && Me > 0 && (qe.spin = lu(qe.spin, Me), qe.model.setPose(qe.feet, tu(qe.front, qe.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ee of this.farms.values()) this.drop(ee);
        this.farms.clear()
      }
      sync() {
        const ee = new Set;
        for (const Pe of this.labels.list()) {
          const Ne = qu(Pe);
          if (null === Ne) continue;
          ee.add(Pe.key);
          const Me = this.farms.get(Pe.key);
          if ((null === Me || void 0 === Me ? void 0 : Me.mob) === Ne) continue;
          Me && this.drop(Me);
          const [qe, ye, Ye] = Pe.pos;
          this.farms.set(Pe.key, {
            pos: Pe.pos,
            feet: [qe + .5, ye + 1, Ye + .5],
            mob: Ne,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Pe, Ne] of this.farms) ee.has(Pe) || (this.drop(Ne), this.farms.delete(Pe));
        this.checkedMs = -1 / 0
      }
      check(ee, Pe) {
        for (const Ne of this.farms.values()) {
          const [Me, qe, ye] = Ne.pos, Ye = Rm(ee, Ne.pos);
          null !== Ye && VN(Ye) === re && Yu(Ne.pos, Pe, "Air" === Rm(ee, [Me, qe + 1, ye])) ? (Ne.running = Ye.endsWith("|Running"), Ne.front = eu(Ye), null === Ne.model && (Ne.model = ee.createMobModel(Ne.mob, yu(Ne.mob)), null === Ne.model) || (Ne.model.setPose(Ne.feet, tu(Ne.front, Ne.spin)), Ne.shown || (Ne.model.setVisible(!0), Ne.shown = !0))) : (Ne.shown && null !== Ne.model && Ne.model.setVisible(!1), Ne.shown = !1)
        }
      }
      drop(ee) {
        var Pe;
        null === (Pe = ee.model) || void 0 === Pe || Pe.dispose(), ee.model = null, ee.shown = !1
      }
    }
    class Qu {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ee) {
        var Pe;
        this.island = ee.baf2ColIsland, this.islandSite = (Pe = ee.baf2ColSite) && 8 === Pe.length ? {
          spawnXZ: [Pe[0], Pe[1]],
          coreXZ: [Pe[2], Pe[3]],
          minXZ: [Pe[4], Pe[5]],
          maxXZ: [Pe[6], Pe[7]]
        } : null, this.views = ee.baf2ColList.map((ee => ({
          entry: QP(ee)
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
        var Pe;
        return null === (Pe = this.views.find((Pe => {
          let {
            entry: Ne
          } = Pe;
          return Ne.focus[0] === ee[0] && Ne.focus[1] === ee[1] + 1 && Ne.focus[2] === ee[2]
        }))) || void 0 === Pe ? void 0 : Pe.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ee, Pe) {
        return ul(this.entries(), ee, Pe)
      }
      lookSource() {
        return {
          handles: ee => NM(ee) >= 0 || MM(ee),
          line: (ee, Pe) => this.lookLine(ee, Pe),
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
    const xu = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ee => ee / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ee => [ee, ee + 1, ee + 2, ee, ee + 2, ee + 3]))
    };

    function Ru(ee, Pe, Ne, Me, qe, ye, Ye) {
      let te = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const le = Math.cos(te),
        se = Math.sin(te),
        Qe = ee.positions.length / 3,
        {
          positions: xe,
          indices: Re
        } = xu;
      for (let Le = 0; Le < xe.length; Le += 3) {
        const te = xe[Le] * qe,
          Qe = xe[Le + 2] * Ye;
        ee.positions.push(Pe + te * le + Qe * se, Ne + xe[Le + 1] * ye, Me - te * se + Qe * le)
      }
      for (const Le of Re) ee.indices.push(Qe + Le)
    }

    function Lu(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Pe < 1 ? {
        rgb: ee,
        alpha: Pe
      } : {
        rgb: ee,
        alpha: 1,
        opaque: !0
      }
    }
    class mu {
      constructor(ee, Pe) {
        this.style = ee, this.perSource = Pe, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ee) {
        this.sources = ee, 0 === ee.length && (this.budget = 0)
      }
      tR(ee, Pe, Ne) {
        const Me = this.sources.length;
        if (0 !== Me) {
          var qe, ye;
          this.budget = Math.min(this.budget + (qe = Me, ye = this.perSource, Math.min(qe * ye, Jl) * Pe), 2);
          for (let Pe = 0; Pe < Me && this.budget >= 1; Pe++) {
            const Pe = this.sources[this.cursor % Me];
            this.cursor = (this.cursor + 1) % Me;
            if (!(Math.max(Math.abs(Pe.x - Ne[0]), Math.abs(Pe.y - Ne[1]), Math.abs(Pe.z - Ne[2])) > 32)) return this.puff(ee, Pe), void this.budget--
          }
        }
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.dispose(), this.particles = null, this.sources = []
      }
      puff(ee, Pe) {
        let {
          x: Ne,
          y: Me,
          z: qe,
          h: ye,
          faces: Ye
        } = Pe;
        const te = function(ee, Pe, Ne, Me, qe) {
            const [ye, Ye, te] = qe[Math.floor(Math.random() * qe.length)], le = .04, se = (ee, Pe, Ne) => ee > 0 ? Pe + Ne + le : ee < 0 ? Pe - le : Pe + .1, Qe = (ee, Pe, Ne) => ee > 0 ? Pe + Ne + le : ee < 0 ? Pe - le : Pe + Ne - .1, xe = [se(ye, ee, 1), se(Ye, Pe, Me), se(te, Ne, 1)], Re = [Qe(ye, ee, 1), Qe(Ye, Pe, Me), Qe(te, Ne, 1)];
            return {
              pos: [(xe[0] + Re[0]) / 2, (xe[1] + Re[1]) / 2, (xe[2] + Re[2]) / 2],
              half: [(Re[0] - xe[0]) / 2, (Re[1] - xe[1]) / 2, (Re[2] - xe[2]) / 2],
              out: [ye, Ye, te]
            }
          }(Ne, Me, qe, ye, Ye),
          {
            style: le
          } = this,
          se = this.particles ??= ee.createParticles(sh(le, Math.ceil(le.count * Jl * le.life[1]) + 4), te);
        se.moveTo(te.pos, te.half);
        const [Qe, xe, Re] = te.out, Le = le.spread;
        se.setDirections([Qe - Le, .6 + xe, Re - Le], [Qe + Le, 1 + xe, Re + Le]), se.emit(le.count)
      }
    }
    const hu = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class uu {
      constructor() {
        this.green = new mu(pl.green, kl), this.pink = new mu(pl.pink, Dl), this.colliders = [], this.lastMs = 0
      }
      setSources(ee) {
        this.colliders = ee;
        const Pe = [],
          Ne = [];
        for (const Me of ee) {
          const [ee, qe, ye] = Me.focus;
          Pe.push({
            x: ee,
            y: qe - 1,
            z: ye,
            h: 2,
            faces: hu
          });
          for (let Pe = 0; Pe < 4; Pe++) {
            if (!Me.live[Pe]) continue;
            const [ee, qe, ye] = YM(Me.focus, Pe, ON.LASER_D), [Ye, , te] = yM[Pe], le = hu.filter((ee => ee[0] !== Ye || ee[2] !== te || 0 !== ee[1]));
            Ne.push({
              x: ee,
              y: qe,
              z: ye,
              h: 1,
              faces: le
            })
          }
        }
        this.green.setSources(Pe), this.pink.setSources(Ne)
      }
      onAfterRender(ee) {
        const Pe = performance.now(),
          Ne = 0 === this.lastMs ? 0 : Math.min(Pe - this.lastMs, 250) / 1e3;
        if (this.lastMs = Pe, 0 === this.colliders.length || !ee.particlesEnabled()) return;
        const Me = ee.getCameraPosition();
        this.green.tR(ee, Ne, Me), this.pink.tR(ee, Ne, Me)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Hu = 1.04,
      Xu = Lu([1, 120 / 255, 220 / 255]),
      du = Lu([1, .25, .25], .35);
    class Vu {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new uu
      }
      onAfterRender(ee) {
        this.store.version() !== this.builtVersion && this.rebuild(ee);
        const Pe = performance.now();
        for (const Ne of this.beams) {
          const Me = 1 + .35 * Math.sin(Pe / 700 * Math.PI * 2 + Ne.phase);
          ee.setGameMesh(Ne.mesh, {
            scale: [Ne.alongX ? 1 : Me, Me, Ne.alongX ? Me : 1]
          })
        }
        this.glow.onAfterRender(ee)
      }
      dispose(ee) {
        this.clear(ee), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ee) {
        this.clear(ee), this.builtVersion = this.store.version();
        const Pe = [];
        for (const {
            entry: Ne
          }
          of this.store.colliders()) Ne.on && Ne.live.some(Boolean) && (this.addBeams(ee, Ne), Pe.push(Ne)), Ne.blockers.length > 0 && this.addMarkers(ee, Ne);
        this.glow.setSources(Pe)
      }
      addBeams(ee, Pe) {
        const [Ne, Me, qe] = Pe.focus, ye = Wl - .25, Ye = (.25 + Wl) / 2;
        for (let te = 0; te < 4; te++) {
          if (!Pe.live[te]) continue;
          const [le, , se] = yM[te], Qe = 0 !== le, xe = {
            positions: [],
            indices: []
          };
          Ru(xe, 0, 0, 0, Qe ? ye : .2, .2, Qe ? .2 : ye);
          const Re = [Ne + .5 + le * Ye, Me + .5, qe + .5 + se * Ye],
            Le = ee.createGameMesh(xe, Xu, Re);
          this.meshes.push(Le), this.beams.push({
            mesh: Le,
            alongX: Qe,
            phase: te * Math.PI / 2
          })
        }
      }
      addMarkers(ee, Pe) {
        const Ne = Pe.blockers[0],
          Me = {
            positions: [],
            indices: []
          };
        for (const [qe, ye, Ye] of Pe.blockers) Ru(Me, qe - Ne[0] + .5, ye - Ne[1] + .5, Ye - Ne[2] + .5, Hu, Hu, Hu);
        this.meshes.push(ee.createGameMesh(Me, du, Ne))
      }
      clear(ee) {
        for (const Pe of this.meshes) ee.disposeGameMesh(Pe);
        this.meshes = [], this.beams = []
      }
    }
    const Fu = [.56, .83, 1],
      Su = [1, .73, .08],
      Zu = [1, .25, .25],
      ju = [.85, .85, .85],
      Ku = [.3, .45, .6];

    function zu(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Ye = qe / 2,
        te = qe + ye;
      for (const le of [-Ye, Ye])
        for (const qe of [-Ye, Ye]) Ru(ee, Pe, Ne + le, Me + qe, te, ye, ye), Ru(ee, Pe + le, Ne, Me + qe, ye, te, ye), Ru(ee, Pe + le, Ne + qe, Me, ye, ye, te)
    }

    function Wu(ee) {
      return Pe => ee.isBlockInLoadedChunk(Pe[0], Pe[1], Pe[2]) && 0 === ee.getBlockId(Pe[0], Pe[1], Pe[2])
    }

    function ku(ee) {
      return ee.map((ee => {
        let {
          free: Pe,
          blocked: Ne,
          gaps: Me,
          supports: qe
        } = ee;
        return `${Pe.join(";")}|${Ne.join(";")}|${Me.join(";")}|${qe.join(";")}`
      })).join("/")
    }

    function Du(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const ye = Pe[0],
        Ye = {
          positions: [],
          indices: []
        };
      for (const [te, le, se] of Pe) zu(Ye, te - ye[0] + .5, le - ye[1] + .5, se - ye[2] + .5, Me, qe);
      return ee.createGameMesh(Ye, Ne, ye)
    }
    class Ju {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Pe, Ne) {
        var Me;
        const qe = null === (Me = ee.yE(Pe)) || void 0 === Me ? void 0 : Me.name;
        if (qe !== aN && qe !== cN) return void("" !== this.shownKey && this.show(ee, "", []));
        const ye = performance.now();
        if (ye - this.lastCheckMs >= 200 && (this.lastCheckMs = ye, qe === aN ? this.check(ee, Ne) : this.preview(ee, Ne)), this.pulses.length > 0) {
          const Pe = 1 + .12 * Math.sin(ye / 1e3 * 1.25 * Math.PI * 2),
            Ne = [Pe, Pe, Pe];
          for (const Me of this.pulses) ee.setGameMesh(Me, {
            scale: Ne
          })
        }
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      check(ee, Pe) {
        const Ne = Wu(ee),
          Me = [];
        for (const {
            entry: ye
          }
          of this.store.colliders()) {
          ye.focus.every(((ee, Ne) => Math.abs(ee + .5 - Pe[Ne]) <= ON.GHOST_REACH)) && Me.push(zl(ye, Ne))
        }
        const qe = ku(Me);
        qe !== this.shownKey && this.show(ee, qe, Me)
      }
      preview(ee, Pe) {
        const Ne = ee.getTargetedBlock(),
          Me = Ne ? [Ne.pL[0], Ne.pL[1], Ne.pL[2]] : null,
          qe = null !== Me && Me.every(((ee, Ne) => Math.abs(ee + .5 - Pe[Ne]) <= 8)),
          ye = this.store.site(),
          Ye = qe && ye ? function(ee, Pe, Ne) {
            const Me = qM(ee);
            if (!Me.every(Pe)) return null;
            const qe = sM(ee, Ne);
            return {
              column: Me,
              spots: zl({
                focus: Me[1],
                lasers: [!1, !1, !1, !1],
                open: qe,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Pe),
              fits: qe.filter(Boolean).length >= ON.MIN_SPOTS
            }
          }(Me, Wu(ee), ye) : null,
          te = Ye ? [Ye.spots] : [],
          le = Ye ? `preview ${Me.join(",")}|${Ye.fits}|${ku(te)}` : "";
        var se, Qe;
        le !== this.shownKey && this.show(ee, le, te, null !== (se = null === Ye || void 0 === Ye ? void 0 : Ye.column) && void 0 !== se ? se : [], null === (Qe = null === Ye || void 0 === Ye ? void 0 : Ye.fits) || void 0 === Qe || Qe)
      }
      show(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          qe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ee), this.shownKey = Pe, Me.length > 0 && this.meshes.push(Du(ee, Me, Lu(qe ? ju : Zu)));
        for (const {
            free: ye,
            blocked: Ye,
            gaps: te,
            supports: le
          }
          of Ne) {
          for (const [Pe, Ne, Me] of ye) {
            const qe = {
              positions: [],
              indices: []
            };
            zu(qe, 0, 0, 0);
            const ye = ee.createGameMesh(qe, Lu(Fu), [Pe + .5, Ne + .5, Me + .5]);
            this.meshes.push(ye), this.pulses.push(ye)
          }
          Ye.length > 0 && this.meshes.push(Du(ee, Ye, Lu(Su))), te.length > 0 && this.meshes.push(Du(ee, te, Lu(Zu), 1.06, .07)), le.length > 0 && this.meshes.push(Du(ee, le, Lu(Ku)))
        }
      }
      clear(ee) {
        for (const Pe of this.meshes) ee.disposeGameMesh(Pe);
        this.meshes = [], this.pulses = []
      }
    }
    class vu {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ee) {
        if (!ee.baf2TermOpen) return !1;
        ee.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Pe, Ne] of ee.baf2TermItems) Ne > 0 ? this.stored.set(Pe, Ne) : this.stored.delete(Pe);
        if (ee.baf2TermHeld && (this.held = new Map(ee.baf2TermHeld)), this.pending = this.pending.filter((Pe => Pe.seq > ee.baf2TermAcked)), this.silos = ee.baf2TermSilos, this.readOnly = ee.baf2TermReadOnly, this.pocket = !0 === ee.baf2TermPocket, ee.baf2TermReset) this.resort();
        else {
          const ee = new Set(this.order);
          for (const Pe of this.stored.keys()) ee.has(Pe) || this.order.push(Pe)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ee, Pe) => this.amount(Pe) - this.amount(ee) || ee.localeCompare(Pe))), this.changed()
      }
      take(ee, Pe) {
        const Ne = tP(ee, this.amount(Pe));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Pe,
          amount: Ne,
          put: !1
        }), this.recents = [Pe, ...this.recents.filter((ee => ee !== Pe))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ee,
          baf2TerminalItem: Pe
        }
      }
      put(ee, Pe) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Pe,
          amount: tP(ee, this.heldAmount(Pe)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ee,
          baf2TerminalItem: Pe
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
        var Pe;
        let Ne = null !== (Pe = this.stored.get(ee)) && void 0 !== Pe ? Pe : 0;
        for (const Me of this.pending) Me.item === ee && (Ne += Me.put ? Me.amount : -Me.amount);
        return Math.max(0, Ne)
      }
      heldAmount(ee) {
        var Pe;
        let Ne = null !== (Pe = this.held.get(ee)) && void 0 !== Pe ? Pe : 0;
        for (const Me of this.pending) Me.put && Me.item === ee && (Ne -= Me.amount);
        return Math.max(0, Ne)
      }
      heldItems() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Pe => Pe === ee || this.heldAmount(Pe) > 0))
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
    var pu = Ne(45387);
    const Au = {
      isBlock: ee => void 0 !== We.e[ee],
      harvestType: ee => {
        var Pe;
        return null === (Pe = We.e[ee]) || void 0 === Pe ? void 0 : Pe.harvestType
      },
      harvestLevel: ee => {
        var Pe;
        return null === (Pe = We.e[ee]) || void 0 === Pe ? void 0 : Pe.harvestLevel
      },
      dropsNothing: ee => {
        var Pe;
        return null === (null === (Pe = We.e[ee]) || void 0 === Pe ? void 0 : Pe.drops)
      },
      displayName: ee => {
        var Pe;
        return null === (Pe = DY.t[ee]) || void 0 === Pe ? void 0 : Pe.displayName
      },
      description: ee => {
        var Pe;
        return null === (Pe = DY.t[ee]) || void 0 === Pe ? void 0 : Pe.description
      },
      harvests: ee => {
        var Pe;
        return null === (Pe = DY.t[ee]) || void 0 === Pe ? void 0 : Pe.harvests
      },
      level: ee => {
        var Pe;
        return null === (Pe = DY.t[ee]) || void 0 === Pe ? void 0 : Pe.level
      }
    };

    function nu(ee, Pe, Ne) {
      return function(ee, Pe, Ne, Me) {
        var qe, ye;
        const Ye = Pe.split("|")[0],
          te = ee.isBlock(Pe) ? Pe : ee.isBlock(Ye) ? Ye : null;
        if (null === te || "rock" !== ee.harvestType(te) || ee.dropsNothing(te) && !KM.has(Ye)) return null;
        const le = Ne && "rock" === ee.harvests(Ne) ? null !== (qe = ee.level(Ne)) && void 0 !== qe ? qe : 0 : null,
          se = null !== (ye = null !== Me && void 0 !== Me ? Me : ee.harvestLevel(te)) && void 0 !== ye ? ye : 0;
        return (null !== le ? se <= le : 0 === ee.harvestLevel(te)) ? null : uM(ee, se)
      }(Au, ee, Pe, Ne)
    }

    function Uu(ee, Pe) {
      return function(ee, Pe, Ne) {
        if (Pe === hM[0]) return [(0, Ge.bd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Ge.x.whiteUiText)];
        const Me = Ne.split("|")[0],
          qe = ee.isBlock(Me) ? ee.displayName(Me) : void 0,
          ye = "string" === typeof qe ? qe : qe && "translationKey" in qe ? `$t(${qe.translationKey})` : Me;
        return [(0, Ge.bd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: ye
          }
        }, Ge.x.whiteUiText), (0, Ge.bd)({
          translationKey: `item:${(0,Ge.td)(Pe)}`
        }, Ge.x.yellowUiText)]
      }(Au, ee, Pe)
    }
    const wu = "buildAFactory2Game:";
    const Eu = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Tu(ee) {
      return ee.endsWith(" Ore")
    }
    const ou = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      gu = [],
      Gu = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: ou,
        plan: null,
        atomic: gu
      },
      ru = "buildAFactory2Game:",
      Bu = new Set(["Splitter", "Sorting Gate"]),
      Cu = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class fu {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ee, this.planAt = Pe, this.tierOf = Ne, this.xt = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Gu, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ee, Pe, Ne) {
        var Me, qe, ye;
        let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const te = null !== (Me = null === (qe = ee.yE(Pe)) || void 0 === qe ? void 0 : qe.name) && void 0 !== Me ? Me : null,
          le = ee.isPlayerCrouching(Pe),
          se = 0 === Ne ? null : this.resolve(ee, Ne),
          Qe = null !== se && null !== Ye && Bu.has(se.rootName) && function(ee, Pe) {
            return Cu.some((Ne => {
              let [Me, qe] = Ne;
              const ye = ee.getBlockId(Pe[0] + Me, Pe[1], Pe[2] + qe);
              return 0 !== ye && "Express Belt" === ee.getMetaInfo(ye).rootName
            }))
          }(ee, Ye),
          xe = this.updatePlan(0 === Ne ? null : Ye),
          Re = this.tierOf(),
          Le = null === Ye ? null : (0, pu.g)(Ne),
          me = null !== Le && null !== Ye && (0, pu.h)(function(ee) {
            return (Pe, Ne, Me) => ee.getBlockId(Pe, Ne, Me)
          }(ee), Ye[0], Ye[1], Ye[2], Le),
          he = this.readAfloat(ee, Ne, Ye);
        if (Ne === this.xt && me === this.missesMaker && he === this.afloat && te === this.held && le === this.crouching && Qe === this.express && Re === this.tier && !xe && (!this.targetsLive || !this.liveMoved(Ye))) return;
        this.xt = Ne, this.missesMaker = me, this.afloat = he, this.held = te, this.crouching = le, this.express = Qe;
        const ue = Qe && se ? function(ee) {
          if (null === ee.info) return null;
          return ee.express ??= {
            ...ee.info,
            detail: `${ru}lookKeepsUpExpress`,
            detailItem: null
          }, ee.express
        }(se) : null !== se && me && null !== Le ? this.besideMaker(se, Ne, Le) : null !== se && he ? this.hanging(se) : null !== (ye = null === se || void 0 === se ? void 0 : se.info) && void 0 !== ye ? ye : null;
        this.tier = Re;
        const He = se && ue ? function(ee, Pe) {
          var Ne, Me;
          const qe = We.e[ee];
          if (!ee.endsWith(" Ore") || "rock" !== (null === qe || void 0 === qe ? void 0 : qe.harvestType) || 0 === qe.harvestLevel) return null;
          const ye = null !== (Ne = qe.harvestLevel) && void 0 !== Ne ? Ne : 0,
            Ye = Pe ? DY.t[Pe] : void 0;
          if ("rock" === (null === Ye || void 0 === Ye ? void 0 : Ye.harvests) && (null !== (Me = Ye.level) && void 0 !== Me ? Me : 0) >= ye) return null;
          const te = (le = ye, uM(Au, le));
          var le;
          if (null === te) return null;
          const se = (0, Gq.e)(te),
            Qe = /^[AEIOU]/.test(te) ? "An" : "";
          if ("rock" === (null === Ye || void 0 === Ye ? void 0 : Ye.harvests) && Pe) return {
            key: `${ru}lookToolTooWeak${Qe}`,
            held: (0, Gq.e)(Pe),
            needed: se
          };
          return {
            key: te === hM[0] ? `${ru}lookNeedAnyPickaxe` : `${ru}lookNeedPickaxe${Qe}`,
            held: null,
            needed: se
          }
        }(se.rootName, te) : null;
        this.targetsLive = !0 === (null === se || void 0 === se ? void 0 : se.live) && null !== Ye;
        let Xe = null;
        this.targetsLive && se && Ye && this.live && (this.livePos[0] = Ye[0], this.livePos[1] = Ye[1], this.livePos[2] = Ye[2], this.liveVersion = this.live.version(), Xe = this.live.line(se.rootName, Ye));
        const de = null === ue ? ou : function(ee, Pe, Ne) {
            const Me = function(ee, Pe, Ne) {
              const Me = SN(ee);
              if (null === Me) return null;
              const qe = `${wu}lookPortMode_${Me}`,
                ye = kM(Pe);
              if (ye && Ne) return {
                mode: null,
                detail: qe,
                next: `${wu}lookWrenchPickUp`,
                nextState: null
              };
              const Ye = ZN(ee),
                te = null === Ye ? null : SN(Ye);
              return null === te ? {
                mode: null,
                detail: qe,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: qe,
                next: ye ? `${wu}lookWrenchNext` : `${wu}lookPortWrench`,
                nextState: `${wu}lookPortState_${te}`
              }
            }(ee, Pe, Ne);
            if (null !== Me) return Me;
            const qe = rM(ee, Pe, Ne);
            return null === qe.mode && null === qe.next ? ou : qe
          }(ee.blockIdToBlockName(Ne), te, le),
          Ve = this.plan,
          Fe = se && ue ? this.rowsOf(se.rootName, Re) : gu,
          Se = this.snapshot;
        if (!(null === ue ? !Se.visible : Se.visible && ue === Se.info && (Ze = He, je = Se.tool, Ze === je || null !== Ze && null !== je && Ze.key === je.key && Ze.held === je.held && Ze.needed === je.needed) && function(ee, Pe) {
            return ee === Pe || null !== ee && null !== Pe && ee.key === Pe.key && JSON.stringify([ee.params, ee.keys]) === JSON.stringify([Pe.params, Pe.keys])
          }(Xe, Se.live) && function(ee, Pe) {
            return ee.mode === Pe.mode && ee.detail === Pe.detail && ee.next === Pe.next && ee.nextState === Pe.nextState
          }(de, Se.wrench) && Zm(Ve, Se.plan) && Fe === Se.atomic)) {
          var Ze, je;
          this.snapshot = null === ue ? {
            ...Se,
            visible: !1
          } : {
            info: ue,
            visible: !0,
            tool: He,
            live: Xe,
            wrench: de,
            plan: Ve,
            atomic: Fe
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Gu, this.xt = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ee, Pe, Ne) {
        if (null === Ne || 0 === Pe || !te() || !Tu(this.resolve(ee, Pe).rootName)) return !1;
        const Me = `${Ne[0]},${Ne[1]},${Ne[2]},${Pe}`,
          qe = performance.now();
        return Me === this.afloatKey && qe - this.afloatAt < Iu ? this.afloat : (this.afloatKey = Me, this.afloatAt = qe, function(ee, Pe) {
          for (const [Ne, Me, qe] of Eu) {
            const ye = Pe(ee[0] + Ne, ee[1] + Me, ee[2] + qe);
            if (void 0 === ye || null !== ye && !Tu(ye)) return !1
          }
          return !0
        }(Ne, ((Pe, Ne, Me) => function(ee, Pe, Ne, Me) {
          if (!ee.isBlockInLoadedChunk(Pe, Ne, Me)) return;
          const qe = ee.getBlockId(Pe, Ne, Me);
          return 0 === qe ? null : ee.getMetaInfo(qe).rootName
        }(ee, Pe, Ne, Me))))
      }
      liveMoved(ee) {
        var Pe;
        const {
          livePos: Ne
        } = this;
        return null === ee || ee[0] !== Ne[0] || ee[1] !== Ne[1] || ee[2] !== Ne[2] || (null === (Pe = this.live) || void 0 === Pe ? void 0 : Pe.version()) !== this.liveVersion
      }
      updatePlan(ee) {
        const Pe = null === ee ? "" : ee.join(","),
          Ne = performance.now();
        if (Pe === this.planPos && Ne - this.planMs < 250) return !1;
        this.planPos = Pe, this.planMs = Ne;
        const Me = null === ee ? null : this.planAt([ee[0], ee[1], ee[2]]),
          qe = !Zm(Me, this.plan);
        return this.plan = Me, qe
      }
      besideMaker(ee, Pe, Ne) {
        let {
          info: Me
        } = ee;
        if (null === Me) return null;
        let qe = this.besideMakerById.get(Pe);
        if (void 0 === qe) {
          const ee = "cryo" === Ne ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          qe = {
            ...Me,
            detail: `${ru}${ee}`,
            detailItem: null
          }, this.besideMakerById.set(Pe, qe)
        }
        return qe
      }
      hanging(ee) {
        let {
          info: Pe,
          rootName: Ne
        } = ee;
        if (null === Pe) return null;
        let Me = this.afloatByRoot.get(Ne);
        return void 0 === Me && (Me = {
          ...Pe,
          detail: `${ru}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Ne, Me)), Me
      }
      rowsOf(ee, Pe) {
        if (null === Pe) return gu;
        const Ne = `${ee}|${Pe}`;
        let Me = this.rowsByKey.get(Ne);
        if (void 0 === Me) {
          const qe = function(ee, Pe) {
            var Ne;
            if (!(ee in ZP)) return [];
            const Me = null !== (Ne = jP[ee]) && void 0 !== Ne ? Ne : [],
              qe = new Map;
            for (const Ye of Ky(ee, Pe))
              if ((Me.includes(Ye) || jy(Ye.output) && Sy(Ye.output) > MP(ee)) && Sy(Ye.output) <= Pe) {
                var ye;
                const ee = null !== (ye = qe.get(Ye.output)) && void 0 !== ye ? ye : [];
                ee.push(Ye.input), qe.set(Ye.output, ee)
              } return Wy([...qe], (ee => {
              let [Pe] = ee;
              return -Sy(Pe)
            })).map((ee => {
              let [Pe, Ne] = ee;
              return {
                output: Pe,
                inputs: Ne
              }
            }))
          }(ee, Pe);
          Me = qe.length > 0 ? qe : gu, this.rowsByKey.set(Ne, Me)
        }
        return Me
      }
      resolve(ee, Pe) {
        const {
          rootId: Ne,
          rootName: Me
        } = ee.getMetaInfo(Pe), qe = (0, qN.o)(Me) ? Pe : Ne;
        let ye = this.byRootId.get(qe);
        const Ye = te();
        if (void 0 === ye || ye.nuclear !== Ye) {
          var le;
          const Ne = function(ee) {
            return ZM(Au, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee)
          }(Me, ee.blockIdToBlockName(Pe));
          ye = {
            info: Ne,
            rootName: Me,
            live: null !== Ne && !0 === (null === (le = this.live) || void 0 === le ? void 0 : le.handles(Me)),
            nuclear: Ye
          }, this.byRootId.set(qe, ye)
        }
        return ye
      }
    }
    const Iu = 500;
    var iu = Ne(42034);
    const Ou = (0, Me.memo)((function(ee) {
        var Pe, Ne;
        let {
          store: qe
        } = ee;
        const {
          t: ye
        } = (0, Lq.D)(), [Ye, te] = (0, Me.useState)(null), {
          top: le
        } = (0, iu.E)(Ye), [se, Qe] = (0, Me.useState)((() => qe.get()));
        (0, Me.useEffect)((() => (Qe(qe.get()), qe.subscribe((() => {
          Qe(qe.get())
        })))), [qe]);
        const xe = null !== se.info;
        (0, Me.useEffect)((() => {
          if (null === le || !xe) return;
          const ee = document.documentElement;
          return ee.style.setProperty("--baf2-look-target-top", `${le}px`), () => {
            ee.style.removeProperty("--baf2-look-target-top")
          }
        }), [le, xe]);
        const {
          isTouchScreen: Re
        } = (0, qq.m)(["isTouchScreen"]), Le = (0, Yq.n)().length > 0, {
          info: me,
          tool: he,
          live: ue,
          wrench: He,
          atomic: Xe
        } = se, de = se.visible && !Le;
        if (null === me) return null;
        const Ve = null !== He.detail ? ye(He.detail) : null !== (Pe = se.plan) && void 0 !== Pe && Pe.ctrl ? ye("buildAFactory2Game:lookPlanCtrl") : null !== me.detail ? ye(me.detail, null === me.detailItem ? void 0 : {
          item: ye(me.detailItem)
        }) : null;
        return (0, sy.jsxs)("div", {
          ref: te,
          className: sq()("Baf2LookTarget", {
            Visible: de
          }),
          style: null === le ? void 0 : {
            top: le
          },
          "aria-hidden": !de,
          children: [(0, sy.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: ye(me.name)
          }), null !== se.plan && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ye(se.plan.key, {
              kind: ye(se.plan.kindKey),
              w: String(se.plan.w),
              h: String(se.plan.h),
              d: String(se.plan.d),
              count: String(se.plan.count)
            })
          }), void 0 !== (null === (Ne = se.plan) || void 0 === Ne ? void 0 : Ne.why) && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ye(se.plan.why)
          }), null !== He.mode && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ye(He.mode)
          }), null !== he ? (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ye(he.key, {
              item: ye(he.needed),
              held: null === he.held ? "" : ye(he.held)
            })
          }) : null !== ue ? (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ye(ue.key, Al(ye, ue))
          }) : null !== Ve && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Ve
          }), Xe.length > 0 && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ye("buildAFactory2Game:lookAtomicRecipes", {
              list: Xe.map((ee => {
                let {
                  output: Pe,
                  inputs: Ne
                } = ee;
                const Me = Ne.length > 1 ? ` ${ye("buildAFactory2Game:recipeMore",{count:String(Ne.length-1)})}` : "";
                return `${ye((0,Gq.e)(Ne[0]))}${Me} \u2192 ${ye((0,Gq.e)(Pe))}`
              })).join(", ")
            })
          }), null !== He.next && (0, sy.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ye(He.next, {
              state: null === He.nextState ? "" : ye(He.nextState),
              use: ye(Re ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      cu = [],
      au = [
        [0, -1, 0]
      ];

    function bu(ee) {
      const Pe = [ee];
      for (let Ne = 1; Ne <= 4; Ne++) Ne > 1 && Pe.push(`${ee}|meta|rot${Ne}`), Pe.push(`${ee}|meta|rot${Ne}|Running`);
      return Pe
    }

    function eH(ee, Pe) {
      return [Math.floor(ee[0] / Pe), Math.floor(ee[1] / Pe), Math.floor(ee[2] / Pe)]
    }

    function PH(ee, Pe, Ne) {
      return `${ee},${Pe},${Ne}`
    }

    function NH(ee) {
      const Pe = ee.split("|")[0];
      if (!bP(Pe)) return cu;
      const Ne = ZP[Pe];
      if (BP(Ne)) return au;
      const Me = eu(ee);
      return CP(Ne) ? [
        [-Me[0], -Me[1], -Me[2]]
      ] : Qq(Ne) ? function(ee, Pe) {
        const Ne = ee[0] - 2 * Pe[0],
          Me = ee[2] - 2 * Pe[2],
          qe = [];
        for (let ye = -1; ye <= 1; ye++)
          for (let Pe = -1; Pe <= 1; Pe++) qe.push([Ne + ye, ee[1], Me + Pe]);
        return qe
      }([0, 0, 0], Me) : cu
    }
    const MH = [.5, .5, .5],
      qH = [.2, .8, .3],
      yH = [.45, 1, .5];
    class YH {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ee) {
        this.indexed = !0;
        for (const Pe of HP)
          for (const Ne of bu(Pe)) {
            const Pe = ee.blockNameToBlockId(Ne, !0),
              Me = NH(Ne);
            null !== Pe && Me.length > 0 && (this.offsetsList.push(Me), this.offsetsIndexById[Pe] = this.offsetsList.length)
          }
      }
      onAfterRender(ee, Pe) {
        this.indexed || this.index(ee);
        const Ne = performance.now();
        if (Ne - this.lastCheckMs < 100) return;
        this.lastCheckMs = Ne, this.checks++;
        const Me = IL.d.ix,
          [qe, ye, Ye] = eH(Pe, Me);
        let te = !1;
        const le = [];
        let se = 0;
        for (let Qe = qe - 2; Qe <= qe + 2; Qe++)
          for (let Pe = ye - 1; Pe <= ye + 1; Pe++)
            for (let qe = Ye - 2; qe <= Ye + 2; qe++) {
              const ye = se++,
                Ye = PH(Qe, Pe, qe),
                xe = ee.getChunkVersion(Qe, Pe, qe);
              let Re = this.chunks.get(Ye);
              null !== xe ? (Re || (Re = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Ye, Re)), Re.seenAt = this.checks, Re.checkedVersion !== xe && (Re.checkedVersion = xe, te = !0), Re.scannedVersion !== xe && Ne - Re.scannedAt >= 500 && le.push({
                slot: ye,
                entry: Re,
                origin: [Qe * Me, Pe * Me, qe * Me]
              })) : (te ||= void 0 !== Re, this.chunks.delete(Ye))
            }
        this.scanDue(ee, le) && (te = !0);
        for (const [Qe, xe] of this.chunks) xe.seenAt !== this.checks && (te ||= xe.machines.length > 0, this.chunks.delete(Qe));
        for (const Qe of this.chunks.values())
          for (const [Pe, Ne, Me] of Qe.cellChunks)(Math.abs(Pe - qe) > 2 || Math.abs(Ne - ye) > 1 || Math.abs(Me - Ye) > 2) && this.watchCellChunk(ee, Pe, Ne, Me) && (te = !0);
        for (const [Qe, xe] of this.cellChunks) xe.seenAt !== this.checks && this.cellChunks.delete(Qe);
        te && this.refresh(ee)
      }
      dispose(ee) {
        this.clearMeshes(ee), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ee, Pe) {
        const Ne = Math.max(Pe.findIndex((ee => {
          let {
            slot: Pe
          } = ee;
          return Pe >= this.scanFrom
        })), 0);
        let Me = 96;
        for (let qe = 0; qe < Pe.length; qe++) {
          const {
            slot: ye,
            entry: Ye,
            origin: te
          } = Pe[(Ne + qe) % Pe.length];
          if (Me -= this.scan(ee, Ye, te), Me <= 0) {
            this.scanFrom = ye + 1;
            break
          }
        }
        return Pe.length > 0
      }
      scan(ee, Pe, Ne) {
        let [Me, qe, ye] = Ne;
        const Ye = IL.d.ix,
          te = this.hits;
        te.length = 0;
        const le = ee.scanBlocks(Me, qe, ye, Me + Ye, qe + Ye, ye + Ye, this.offsetsIndexById, te),
          se = [];
        for (let Qe = 0; Qe < te.length; Qe += 4) se.push({
          pos: [te[Qe], te[Qe + 1], te[Qe + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[te[Qe + 3]] - 1]
        });
        return Pe.machines = se, Pe.cellChunks = function(ee, Pe) {
          const Ne = new Set,
            Me = [];
          for (const {
              pos: qe,
              offsets: ye
            }
            of ee)
            for (const [ee, Ye, te] of ye) {
              const ye = eH([qe[0] + ee, qe[1] + Ye, qe[2] + te], Pe),
                le = PH(...ye);
              Ne.has(le) || (Ne.add(le), Me.push(ye))
            }
          return Me
        }(se, Ye), Pe.scannedVersion = Pe.checkedVersion, Pe.scannedAt = performance.now(), Math.max(le, 1)
      }
      watchCellChunk(ee, Pe, Ne, Me) {
        const qe = PH(Pe, Ne, Me),
          ye = ee.getChunkVersion(Pe, Ne, Me),
          Ye = this.cellChunks.get(qe);
        return null === ye ? this.cellChunks.delete(qe) : (null === Ye || void 0 === Ye ? void 0 : Ye.version) === ye ? (Ye.seenAt = this.checks, !1) : (this.cellChunks.set(qe, {
          version: ye,
          seenAt: this.checks
        }), !0)
      }
      refresh(ee) {
        const Pe = function(ee, Pe) {
            const Ne = new Set,
              Me = [];
            for (const {
                pos: qe,
                offsets: ye
              }
              of ee)
              for (const [ee, Ye, te] of ye) {
                const ye = qe[0] + ee,
                  le = qe[1] + Ye,
                  se = qe[2] + te,
                  Qe = `${ye},${le},${se}`;
                Ne.has(Qe) || (Ne.add(Qe), Pe(ye, le, se) && Me.push([ye, le, se]))
              }
            return Me
          }([...this.chunks.values()].flatMap((ee => ee.machines)), ((Pe, Ne, Me) => ee.isBlockInLoadedChunk(Pe, Ne, Me) && 0 === ee.getBlockId(Pe, Ne, Me))),
          Ne = Pe.join(";");
        Ne !== this.shownKey && (this.shownKey = Ne, this.clearMeshes(ee), Pe.length > 0 && (this.meshes = [this.build(ee, Pe, !1), this.build(ee, Pe, !0)]))
      }
      build(ee, Pe, Ne) {
        const Me = Pe[0],
          qe = [],
          ye = [];
        for (const [Ye, te, le] of Pe)(0, iL.f)(qe, ye, [Ye - Me[0] + .5, te - Me[1] + .5, le - Me[2] + .5], MH, Ne);
        return ee.createGameMesh({
          positions: qe,
          indices: ye
        }, {
          rgb: Ne ? yH : qH,
          alpha: .4
        }, Me)
      }
      clearMeshes(ee) {
        for (const Pe of this.meshes) ee.disposeGameMesh(Pe);
        this.meshes = []
      }
    }
    const tH = 1 / .6,
      lH = 200,
      sH = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      QH = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      xH = 2 * Math.PI / 3;
    class RH {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sH;
        this.style = ee, this.particles = null, this.points = new Float32Array(800), this.budget = lH, this.lastMs = 0
      }
      static blade() {
        return new RH(QH)
      }
      VR(ee, Pe) {
        const Ne = Math.min(Pe.arcStruck, Pe.arcPoints.length);
        this.draw(ee, [Pe.arcFrom, ...Pe.arcPoints], Pe.arcPoints.slice(0, Ne))
      }
      onBlade(ee, Pe) {
        const [Ne, Me, qe] = Pe.bladeCentre, [ye, Ye] = Pe.bladeFacing, te = Ne - 1.5 * ye, le = qe - 1.5 * Ye, se = Math.atan2(Ye, ye), Qe = [];
        for (let xe = 0; xe <= 8; xe++) {
          const ee = se - xH / 2 + xH * xe / 8;
          Qe.push([te + 2.5 * Math.cos(ee), Me, le + 2.5 * Math.sin(ee)])
        }
        this.draw(ee, Qe, Pe.bladeStruck)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
      draw(ee, Pe, Ne) {
        if (!ee.particlesEnabled() || Pe.length < 2) return;
        const Me = performance.now();
        this.budget = Math.min(lH, this.budget + (Me - this.lastMs) / 1e3 * lH), this.lastMs = Me;
        const qe = [];
        let ye = 0,
          Ye = Pe[0];
        for (const He of Pe.slice(1)) {
          const ee = Math.min(48, Math.round(Math.hypot(He[0] - Ye[0], He[1] - Ye[1], He[2] - Ye[2]) * this.style.perBlock));
          qe.push([Ye, He, ee]), ye += ee, Ye = He
        }
        const te = Ne.length;
        ye += 10 * te;
        const le = ye > this.budget ? this.budget / ye : 1;
        if (0 === ye || le * ye < 1) return;
        const se = Pe[0],
          [Qe, xe, Re] = se,
          Le = this.points;
        let me = 0;
        const he = (ee, Pe, Ne, Me) => {
          const qe = 4 * me;
          Le[qe] = ee - Qe, Le[qe + 1] = Pe - xe, Le[qe + 2] = Ne - Re, Le[qe + 3] = Me, me++
        };
        qe.forEach(((ee, Pe) => {
          let [Ne, Me, qe] = ee;
          const ye = Math.min(Math.floor(qe * le), lH - me),
            Ye = Math.hypot(Me[0] - Ne[0], Me[1] - Ne[1], Me[2] - Ne[2]),
            te = 0 === Pe && Ye > 0 ? Math.min(.5, .1 * Ye) / Ye : 0;
          for (let le = 0; le < ye; le++) {
            const ee = te + (le + .5) / ye * (1 - te);
            he(Ne[0] + (Me[0] - Ne[0]) * ee, Ne[1] + (Me[1] - Ne[1]) * ee, Ne[2] + (Me[2] - Ne[2]) * ee, .15)
          }
        }));
        const ue = Math.floor(10 * le);
        for (let He = 0; He < te; He++) {
          const [ee, Pe, Me] = Ne[He];
          for (let Ne = 0; Ne < ue && me < lH; Ne++) he(ee, Pe, Me, 2.5)
        }
        this.budget -= me, this.particles ??= ee.createParticles(function(ee) {
          const [Pe, Ne] = ee.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ee.life[0] / tH,
            maxLifeTime: ee.life[1] / tH,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Pe[0], Pe[1], Pe[2], 1],
              maxColor: [Ne[0], Ne[1], Ne[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Pe[0], Pe[1], Pe[2], 0],
              maxColor: [Ne[0], Ne[1], Ne[2], 0]
            }],
            blendMode: Lt.i.Add
          }
        }(this.style), {
          pos: se
        }), this.particles.emitPoints(se, Le, me)
      }
    }
    const LH = new Set(["Sky Spring"]);

    function mH(ee, Pe, Ne) {
      const Me = ee.split("|")[0];
      return "Air" !== Pe || Ne || ! function(ee) {
        const Pe = ee.split("|")[0];
        return void 0 !== OP[Pe] || LH.has(Pe)
      }(Me) ? null : ee
    }
    class hH {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ee) {
        const Pe = ee - this.lastTapAt >= 300;
        return this.lastTapAt = ee, Pe
      }
    }
    class uH {
      constructor() {
        this.presses = new hH, this.predicted = null
      }
      tap(ee, Pe) {
        const Ne = this.presses.isNewPress(Pe);
        return Ne && (this.predicted = {
          station: ee,
          at: Pe
        }), Ne
      }
      consumeServerOpen(ee, Pe) {
        const Ne = this.predicted;
        return !(null === Ne || Ne.station !== ee || Pe - Ne.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class HH {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ee, Pe) {
        return ee && (this.thrustAt = Pe), Pe - this.thrustAt < 200
      }
    }
    const XH = [.1, .05, .1],
      dH = {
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
        blendMode: Lt.i.OneOne
      };
    class VH {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new HH, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      VR(ee, Pe) {
        for (const [Ne, Me] of Pe.baf2JetFlames) ee.isLocalPlayer(Ne) || (Me ? this.lit.add(Ne) : this.lit.delete(Ne))
      }
      onAfterRender(ee, Pe) {
        const Ne = performance.now(),
          Me = this.hold.lit(this.selfThrusting(ee, Pe), Ne);
        for (const [qe, ye] of this.flames)(qe === Pe ? Me : this.lit.has(qe)) || this.setEmitting(ye, !1), qe === Pe || ee.getPositionView(qe) ? !ye.emitting && Ne - ye.offAt >= 1300 && (ye.particles.stop(), this.flames.delete(qe)) : (ye.particles.dispose(), this.flames.delete(qe), this.lit.delete(qe));
        Me && this.draw(ee, Pe, Pe);
        for (const qe of this.lit) this.draw(ee, Pe, qe)
      }
      dispose() {
        for (const ee of this.flames.values()) ee.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ee, Pe) {
        var Ne;
        const Me = ee.getLocalPlayerMovement();
        return !!Me && (null !== (qe = {
          option: null !== (Ne = ee.getClientOption(Pe, "jumpHoldThrust")) && void 0 !== Ne ? Ne : null,
          jumping: Me.jumpHeld,
          onGround: Me.onGround,
          alive: ee.isAlive(Pe)
        }).option && qe.option.maxUpSpeed >= 0 && qe.jumping && !qe.onGround && qe.alive);
        var qe
      }
      draw(ee, Pe, Ne) {
        var Me, qe;
        const ye = this.pos;
        if (!ee.readDrawnPosition(Ne, ye)) return;
        const Ye = ee.readDrawnPosition(Pe, this.camera) ? this.camera : ye;
        if (!((ye[0] - Ye[0]) ** 2 + (ye[1] - Ye[1]) ** 2 + (ye[2] - Ye[2]) ** 2 < 1600) || !ee.particlesEnabled()) {
          const ee = this.flames.get(Ne);
          return void(ee && this.setEmitting(ee, !1))
        }
        const te = null !== (Me = this.flames.get(Ne)) && void 0 !== Me ? Me : this.create(ee, Ne, ye),
          le = null !== (qe = ee.getDrawnHeading(Ne)) && void 0 !== qe ? qe : 0,
          se = this.at;
        se[0] = ye[0] - .35 * Math.sin(le), se[1] = ye[1] + 1.05, se[2] = ye[2] - .35 * Math.cos(le), te.particles.moveTo(se), this.setEmitting(te, !0)
      }
      setEmitting(ee, Pe) {
        ee.emitting !== Pe && (ee.emitting = Pe, Pe || (ee.offAt = performance.now()), ee.particles.setEmitRate(Pe ? 60 : 0))
      }
      create(ee, Pe, Ne) {
        const Me = {
          particles: ee.createParticles(dH, {
            pos: Ne,
            half: XH
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Pe, Me), Me
      }
    }

    function FH(ee) {
      return "Reactor Frame" === fN("reactor", ee)
    }

    function SH(ee) {
      return WN("reactor", ee) && !FH(ee) && (ee.startsWith("Reactor Glass") || ee.startsWith("Reactor Port"))
    }
    const ZH = "baf2Goal";
    class jH {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [dq.l.subscribe("setDirectionArrow", (ee => {
          let {
            id: Pe,
            position: Ne
          } = ee;
          Pe === ZH && (this.goal = Ne, this.checkedAt = -1 / 0)
        })), dq.l.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Pe
          } = ee;
          null !== Pe && Pe !== ZH || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ee of this.subs) dq.l.unsubscribe(ee)
      }
      sideOf(ee, Pe, Ne, Me) {
        const qe = this.goal;
        if (!qe) return 0;
        Ne - this.checkedAt > 1e3 && (this.checkedAt = Ne, this.open = function(ee, Pe) {
          const [Ne, Me, qe] = ee.map(Math.floor);
          if (!SH(Pe(Ne, Me, qe))) return null;
          for (const [ye, Ye] of [
              [1, 0],
              [0, 1]
            ]) {
            const ee = Pe(Ne + ye, Me, qe + Ye),
              te = Pe(Ne - ye, Me, qe - Ye);
            if (FH(te) && SH(ee)) return [ye, 0, Ye];
            if (FH(ee) && SH(te)) return [0 - ye, 0, 0 - Ye]
          }
          return null
        }(qe, ((Pe, Ne, Me) => ee.blockIdToBlockName(ee.getBlockId(Pe, Ne, Me)))));
        const ye = this.open;
        if (!ye) return 0;
        const Ye = Me(qe);
        if (Math.abs(Ye.x - Pe.x) > .05 || Math.abs(Ye.y - Pe.y) > .05) return 0;
        const te = Me([qe[0] + ye[0], qe[1], qe[2] + ye[2]]).x - Ye.x;
        return Math.abs(te) < .3 ? 0 : te > 0 ? 1 : -1
      }
    }
    class KH {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new jH, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.DL = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.cX = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ee => {
          for (const Pe of ee) Pe.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Pe.target, Pe.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.DL || this.clear()
        }, window.addEventListener("resize", this.cX)
      }
      onAfterRender(ee, Pe) {
        var Ne;
        this.api = ee, this.project = null !== (Ne = null === Pe || void 0 === Pe ? void 0 : Pe.projectWorldPosToScreenPos) && void 0 !== Ne ? Ne : null, this.queued || this.DL || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.DL = !0;
        for (const ee of this.moved.keys()) ee.style.transform = "";
        this.moved.clear();
        for (const ee of this.sideLabels.keys()) ee.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.cX)
      }
      clear() {
        for (const ye of this.moved.keys()) ye.isConnected || this.moved.delete(ye);
        for (const ye of this.sideLabels.keys()) ye.isConnected || this.sideLabels.delete(ye);
        if (0 === this.arrows.length) return;
        const ee = performance.now(),
          Pe = ee - this.refreshedAt > 1e3;
        Pe && (this.refreshedAt = ee, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Ne = this.trackerBox(),
          Me = this.barsBox(),
          qe = this.toastBox(Pe);
        (Ne || Me || qe) && Pe && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let ye = 0; ye < this.arrows.length; ye++) {
          const Pe = this.arrows[ye];
          this.labelOffsets.set(Pe, this.runLabelAside(Pe, ee));
          const Ye = (Ne ? this.shiftLeftOf(Pe, Ne) : 0) || this.shiftOnScreen(Pe),
            te = Math.min(Me ? this.liftAbove(Pe, Me, Ye) : 0, qe ? this.liftAbove(Pe, qe, Ye) : 0),
            le = this.moved.get(Pe);
          if (0 !== Ye || 0 !== te) {
            const ee = 0 === te ? `translateX(${Ye}px)` : `translate(${Ye}px, ${te}px)`;
            le !== ee && (Pe.style.transform = ee, this.moved.set(Pe, ee))
          } else void 0 !== le && (Pe.style.transform = "", this.moved.delete(Pe))
        }
      }
      trackerBox() {
        var ee, Pe;
        const Ne = null !== (ee = this.tracker) && void 0 !== ee && ee.isConnected ? this.tracker : null !== (Pe = this.trackers[0]) && void 0 !== Pe ? Pe : null;
        if (Ne !== this.tracker && this.watch(Ne), this.boxStale && Ne) {
          var Me, qe, ye;
          this.boxStale = !1;
          const ee = Ne.closest(".NoRoom") ? null : Ne.getBoundingClientRect(),
            Pe = ee && ee.width > 0 ? null === (Me = this.hud) || void 0 === Me ? void 0 : Me.getBoundingClientRect() : void 0,
            Ye = ee && Pe ? Math.max(ee.top, Pe.top) : null !== (qe = null === ee || void 0 === ee ? void 0 : ee.top) && void 0 !== qe ? qe : 0,
            te = ee && Pe ? Math.min(ee.bottom, Pe.bottom) : null !== (ye = null === ee || void 0 === ee ? void 0 : ee.bottom) && void 0 !== ye ? ye : 0;
          this.box = ee && ee.width > 0 && te > Ye ? {
            left: ee.left,
            top: Ye,
            right: ee.right,
            bottom: te
          } : null
        }
        return Ne ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ee;
          this.barsStale = !1;
          const Pe = null === (ee = this.statBars[0]) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
          this.bars = Pe && Pe.width > 0 && Pe.height > 0 ? {
            left: Pe.left,
            top: Pe.top,
            right: Pe.right,
            bottom: Pe.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ee) {
        var Pe;
        const Ne = null !== (Pe = this.toasts[0]) && void 0 !== Pe ? Pe : null;
        if (Ne !== this.toastEl || ee && Ne) {
          this.toastEl = Ne;
          const ee = null === Ne || void 0 === Ne ? void 0 : Ne.getBoundingClientRect();
          this.toast = ee && ee.width > 0 && ee.height > 0 ? {
            left: ee.left,
            top: ee.top,
            right: ee.right,
            bottom: ee.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ee, Pe, Ne) {
        var Me;
        const qe = this.anchorOf(ee);
        if (!qe) return 0;
        const ye = qe.x + Ne + (null !== (Me = this.labelOffsets.get(ee)) && void 0 !== Me ? Me : 0),
          {
            halfWidth: Ye,
            labelled: te
          } = this.extentOf(ee),
          le = qe.y + this.em * (te ? 6.2 : 3);
        return le < Pe.top - 6 || ye + Ye < Pe.left - 6 || ye - Ye > Pe.right + 6 ? 0 : Pe.top - 6 - le
      }
      watch(ee) {
        var Pe, Ne;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Pe = this.hud) || void 0 === Pe || Pe.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ee, this.hud = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.closest(".Baf2QuestHud")) && void 0 !== Ne ? Ne : null, this.box = null, this.boxStale = !0, ee && this.sizes.observe(ee), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ee, Pe) {
        var Ne;
        const Me = this.anchorOf(ee);
        if (!Me) return 0;
        const {
          y: qe
        } = Me, ye = Me.x + (null !== (Ne = this.labelOffsets.get(ee)) && void 0 !== Ne ? Ne : 0), Ye = this.em, {
          halfWidth: te,
          labelled: le
        } = this.extentOf(ee), se = qe - Ye, Qe = ye + te;
        return qe + Ye * (le ? 6.2 : 3) < Pe.top || se > Pe.bottom || Qe < Pe.left - 6 || ye - te > Pe.right ? 0 : Math.max(Pe.left - 6 - Qe, 6 - (ye - te))
      }
      shiftOnScreen(ee) {
        var Pe;
        const Ne = this.anchorOf(ee);
        if (!Ne) return 0;
        const {
          halfWidth: Me
        } = this.extentOf(ee), qe = Ne.x + (null !== (Pe = this.labelOffsets.get(ee)) && void 0 !== Pe ? Pe : 0), ye = qe + Me - (this.innerWidth - 6);
        return ye > 0 ? -ye : Math.max(0, 6 - (qe - Me))
      }
      runLabelAside(ee, Pe) {
        var Ne;
        let Me = null;
        for (let Ye = 0; Ye < ee.children.length; Ye++) ee.children[Ye].classList.contains("DirectionArrowLabel") && (Me = ee.children[Ye]);
        if (!Me) return 0;
        const qe = ee.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ee) : null,
          ye = (qe && this.api ? this.side.sideOf(this.api, {
            x: qe.x / this.innerWidth * 100,
            y: qe.y / this.innerHeight * 100
          }, Pe, this.project) : 0) * this.halfWidthOf(Me);
        return ye !== (null !== (Ne = this.sideLabels.get(Me)) && void 0 !== Ne ? Ne : 0) && (Me.style.transform = 0 === ye ? "" : `translateX(-50%) translateX(${ye}px)`, 0 === ye ? this.sideLabels.delete(Me) : this.sideLabels.set(Me, ye)), ye
      }
      extentOf(ee) {
        let Pe = this.em,
          Ne = !1;
        for (let Me = 0; Me < ee.children.length; Me++) {
          const qe = ee.children[Me],
            ye = qe.classList.contains("DirectionArrowLabel");
          Ne ||= ye, (ye || qe.classList.contains("DirectionArrowDistance")) && (Pe = Math.max(Pe, this.halfWidthOf(qe)))
        }
        return {
          halfWidth: Pe,
          labelled: Ne
        }
      }
      halfWidthOf(ee) {
        let Pe = this.halfWidths.get(ee);
        return void 0 === Pe && (Pe = ee.offsetWidth / 2, this.halfWidths.set(ee, Pe), this.sizes.observe(ee), this.labels.add(ee)), Pe
      }
      forgetGoneLabels() {
        for (const ee of this.labels) ee.isConnected || (this.sizes.unobserve(ee), this.halfWidths.delete(ee), this.labels.delete(ee))
      }
      anchorOf(ee) {
        const Pe = ee.style.translate,
          Ne = this.anchors.get(ee);
        if (Ne && Ne.translate === Pe && Ne.innerWidth === this.innerWidth && Ne.innerHeight === this.innerHeight) return Ne;
        const Me = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Pe);
        if (!Me) return null;
        const qe = {
          translate: Pe,
          x: parseFloat(Me[1]) / 100 * this.innerWidth,
          y: parseFloat(Me[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ee, qe), qe
      }
    }
    const zH = "Baf2ArrowText";

    function WH(ee, Pe) {
      const Ne = ee.rows.find((ee => ee.current));
      return De(ee.tutorial) && null !== Ne && void 0 !== Ne && Ne.item && Jq(Ne) && Ke(Ne.item).includes(Pe) ? Ne.item : null
    }
    const kH = new class {
      constructor(ee) {
        this.select = ee, this.picks = new Map
      }
      open(ee, Pe, Ne) {
        const Me = WH(Pe, ee);
        null !== Me && this.JL(ee, Me, Ne)
      }
      follow(ee, Pe) {
        if (te())
          for (const [Ne, {
              item: Me,
              had: qe
            }] of this.picks) {
            const ye = WH(ee, Ne);
            ye !== Me && (null !== ye && Pe(Me) > qe ? this.JL(Ne, ye, Pe) : this.picks.delete(Ne))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      JL(ee, Pe, Ne) {
        this.picks.set(ee, {
          item: Pe,
          had: Ne(Pe)
        }), this.select(ee, Pe)
      }
    }(Vq.o);

    function DH(ee) {
      return Pe => {
        let Ne = 0;
        for (const Me of ee.getInventoryItems())(null === Me || void 0 === Me ? void 0 : Me.name) === Pe && (Ne += null === Me.amount ? 1 : Math.max(Me.amount, 0));
        return Ne
      }
    }

    function JH(ee, Pe, Ne, Me) {
      var qe;
      ee.getClientOption(Pe, "canCraft") && "inventory" !== (null === (qe = Yq.h.topDialog()) || void 0 === qe ? void 0 : qe.menu) && (kH.open(Ne, Me.get(), DH(ee)), Yq.h.toggleDialog("inventory", Ne))
    }
    let vH = null,
      pH = !1;

    function AH(ee) {
      const Pe = (0, ly.d)();
      ee === vH && Pe === pH || (vH = ee, pH = Pe, (0, Vq.r)(function(ee, Pe) {
        const Ne = new Map;
        for (let Me = ee + 1; Me <= qe.length; Me++) {
          const qe = ky(Me, ee, Pe);
          if (qe)
            for (const Pe of He(Me).unlocks) Ne.set(Pe, {
              ...qe,
              stepsAway: Me - ee
            })
        }
        return Ne
      }(ee, Pe)))
    }

    function nH() {
      return (0, Vq.w)(Wy(Object.keys(je), Sy)), () => {
        (0, Vq.w)([])
      }
    }

    function UH(ee, Pe, Ne) {
      var Me, qe;
      const ye = ee.getTargetedBlock();
      if (!ye || ! function(ee, Pe, Ne) {
          if ("Chest" !== Pe) return !1;
          const Me = ee.split("|")[0];
          if (!bP(Me) || 0 === ZP[Me].outputSlots.length) return !1;
          const qe = eu(ee);
          return Ne[0] === qe[0] && Ne[1] === qe[1] && Ne[2] === qe[2]
        }(Ne, null === (Me = ee.yE(Pe)) || void 0 === Me ? void 0 : Me.name, ye.normal)) return !1;
      const [Ye, te, le] = ye.pL, se = ee.getBlockId(Ye, te, le);
      return 0 === se || !0 === (null === (qe = We.e[se]) || void 0 === qe ? void 0 : qe.canBePlacedOver)
    }
    var wH = Ne(13351);
    const EH = new Set(yN.c);
    class TH {
      constructor(ee) {
        this.toasts = ee, this.lastAt = -1 / 0
      }
      onAltAction(ee, Pe, Ne) {
        const Me = ee.getTargetedBlock();
        if (!Me || function(ee) {
            const Pe = ee.split("|")[0];
            return bP(Pe) || null !== LM(Pe) || Se(Pe) || yN.c.includes(Pe)
          }(Ne) && !EH.has(Ne.split("|")[0])) return;
        const qe = ee.yE(Pe);
        if (!qe || !EH.has(qe.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const ye = qe.typeObj.id,
          [Ye, te, le] = Me.pL,
          se = ee.getBlockId(Ye, te, le),
          Qe = We.e[se];
        (0 === se || null !== Qe && void 0 !== Qe && Qe.dR || null !== Qe && void 0 !== Qe && Qe.canBePlacedOver) && ee.isSolidToPlayerBlockId(ye) && ee.canModifyBlockAt(Ye, te, le) && ee.MNe(Ye, te, le, ye) && !ee.MNe(Ye, te, le, ye, Pe) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Ge.bd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Ge.x.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class oH {
      constructor(ee) {
        this.show = ee, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ee, Pe, Ne) {
        var Me;
        if (!Pe) return this.started = null, void this.gatedThisHold.clear();
        if (!ee) return void(this.started = null);
        const qe = `${ee.x},${ee.y},${ee.z},${ee.held}`;
        if (qe === this.started) return;
        this.started = qe;
        const ye = jM(ee.y) ? nu(ee.block, ee.held, ee.level) : null;
        if (null === ye || this.gatedThisHold.has(qe)) return;
        this.gatedThisHold.add(qe);
        const Ye = ee.block.split("|")[0];
        Ne - (null !== (Me = this.hintedAt.get(Ye)) && void 0 !== Me ? Me : -1 / 0) < 5e3 || (this.hintedAt.set(Ye, Ne), this.show({
          baf2ToastText: Uu(ye, ee.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var gH = Ne(37);

    function GH(ee, Pe) {
      const Ne = [...ee.baf2CoreBankPaused];
      for (const [qe] of ee.baf2CoreBanked) Ne.push(qe);
      for (const Ye of qe) {
        for (const {
            item: ee
          }
          of Ye.cost) Ne.push(ee);
        for (const ee of Ye.newDeposits) Ne.push(ee.block);
        for (const ee of Ye.unlocks) Ne.push(ee, ze(ee));
        Ye.reward && Ne.push(Ye.reward);
        for (const {
            item: ee
          }
          of null !== (Me = null === (ye = Ye.charge) || void 0 === ye ? void 0 : ye.items) && void 0 !== Me ? Me : []) {
          var Me, ye;
          Ne.push(ee)
        }
      }
      return {
        message: ee,
        itemNames: Pe([...new Set(Ne)])
      }
    }
    const rH = "baf2MultiblockGuide";
    const BH = new Map;
    const CH = function(ee, Pe, Ne, qe) {
      let {
        localPlayerId: ye
      } = qe;
      const Ye = new iY,
        te = new nR,
        se = new GR,
        Qe = new oR(se),
        xe = (ee, Pe) => {
          Pe ? Qe.observe(ee) : Qe.unobserve(ee)
        },
        Re = new TR,
        Le = new BR(xe),
        me = ee => Le.covers(ee),
        he = new QL;
      let ue;
      const He = new uY(((ee, Pe) => {
          ue.sendMessageToServer(ee, Pe)
        })),
        Xe = () => {
          He.send("baf2QuestBookRequest", null)
        },
        Ve = ee => {
          He.send(Je, ee)
        },
        Fe = ee => function(ee, Pe, Ne) {
          const Me = {};
          for (const qe of Ne) {
            let Ne = BH.get(qe);
            void 0 === Ne && (Ne = ee.getItemStat(Pe, qe, "displayName"), BH.set(qe, Ne)), Me[qe] = Ne
          }
          return Me
        }(ue, ye, ee),
        Ze = new Kq(Xe),
        je = new jL((() => qq.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Ke = new qQ(He, Ze, je),
        ze = new DL,
        ke = new TH(je),
        De = new oH((ee => {
          je.show(ee, ee.baf2ToastMs)
        })),
        pe = new TL(xe),
        Ae = new su(pe),
        ne = new lY,
        Ue = new vu,
        we = new pY,
        Ee = new fL({
          read: () => !1 !== gH.k.getItem(rH),
          write: ee => {
            gH.k.setItem(rH, ee)
          }
        }),
        Te = new Hm(Ee),
        oe = new Vm(Ee),
        ge = new Gm(Ee, (ee => function(ee, Pe) {
          const Ne = Jt(Pe.w, Pe.h, Pe.d),
            Me = new Uint8Array(Ne);
          for (let qe = 0; qe < Ne; qe++) {
            const Ne = Rm(ee, gN(Pe, CN(Pe, qe)));
            Me[qe] = null === Ne ? 0 : zt(Ne)
          }
          return Me
        }(ue, ee)), Ve),
        Be = new rm(Ee, Ve),
        Ce = new om,
        fe = (ee, Pe) => {
          let [Ne, Me, qe] = ee;
          Ce.answered(Pe) || je.show({
            baf2ToastText: [(0, Ge.bd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Ne,
                h: Me,
                d: qe
              }
            }, Ge.x.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      ge.onSizeNotTaken(fe), Be.onSizeNotTaken(fe);
      const Ie = new Im,
        ie = new zh(Ee),
        ae = new kh,
        be = new oh(ae),
        eP = new ah,
        NP = new Qu,
        MP = new Vu(NP),
        qP = new Ju(NP),
        tP = NP.lookSource(),
        lP = new fu({
          handles: ee => tP.handles(ee) || ee === re,
          line: (ee, Pe) => ee === re ? function(ee, Pe, Ne) {
            var Me;
            const qe = ce(null === (Me = Pe.at(Ne)) || void 0 === Me ? void 0 : Me.item);
            return null === qe ? {
              key: `${ru}lookFarmEmpty`
            } : {
              key: ee.blockIdToBlockName(ee.getBlockId(Ne[0], Ne[1], Ne[2])).endsWith("|Running") ? `${ru}lookFarmRunning` : `${ru}lookFarmWaiting`,
              keys: {
                mob: Oe(qe)
              }
            }
          }(ue, pe, Pe) : tP.line(ee, Pe),
          version: () => tP.version() + pe.version()
        }, (ee => Sm(Ee.all(), ee, (ee => Rm(ue, ee)))), (() => Ze.get().tier)),
        sP = new xh,
        QP = new YH,
        RP = new RH,
        LP = RH.blade(),
        mP = new VH,
        hP = new pL,
        uP = new KH,
        XP = new uH,
        dP = new hH;
      let VP = -1 / 0,
        FP = -1 / 0,
        SP = -1 / 0;
      const jP = () => {
          He.send(PP, {
            baf2IslandsAction: "close"
          }), SP = Date.now()
        },
        KP = [];

      function zP(ee) {
        var Pe, Ne, Me, qe, ye, Ye, le;
        "core" === (null === (Pe = te.get()) || void 0 === Pe ? void 0 : Pe.kind) && "core" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && He.send(de, {
          baf2CoreAction: "close"
        }), "power" === (null === (Ne = te.get()) || void 0 === Ne ? void 0 : Ne.kind) && "power" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && He.send("baf2PowerClose", null), "water" === (null === (Me = te.get()) || void 0 === Me ? void 0 : Me.kind) && "water" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && He.send(yP.A, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (qe = te.get()) || void 0 === qe ? void 0 : qe.kind) && "terminal" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && He.send(YP, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (ye = te.get()) || void 0 === ye ? void 0 : ye.kind) && "islands" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && jP();
        const se = NP.getStatus();
        "collider" === (null === (Ye = te.get()) || void 0 === Ye ? void 0 : Ye.kind) && "collider" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && se && He.send(xP, {
          baf2ColAt: se.baf2ColAt,
          baf2ColAction: "close"
        });
        const Qe = ee => "reactor" === ee || "battery" === ee;
        if (Qe(null === (le = te.get()) || void 0 === le ? void 0 : le.kind) && !Qe(null === ee || void 0 === ee ? void 0 : ee.kind)) {
          var xe, Re, Le;
          const ee = "reactor" === (null === (xe = te.get()) || void 0 === xe ? void 0 : xe.kind) ? null === (Re = ge.get()) || void 0 === Re ? void 0 : Re.status.baf2RxAt : null === (Le = Be.get()) || void 0 === Le ? void 0 : Le.status.baf2BatAt;
          ee && Ve(ve(ee, "close"))
        }
        "quests" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Xe(), te.set(ee), null === ee && ze.release()
      }

      function WP() {
        (0, Mq.n)(), zP(null)
      }
      let kP = new Set,
        DP = !1;
      const JP = {
        onCreate: ee => {
          ue = ee, ue.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Pe of HP) {
            const ee = ZP[Pe].inputSlots ? Qt(Ye) : tt(Pe, Ye, ne, He);
            KP.push((0, Pq.e)(Pe, ee))
          }
          KP.push((0, Mq.P)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(IR, {
            controller: Le
          }), (0, Me.createElement)(GL, {
            store: pe
          }), (0, Me.createElement)(Ou, {
            store: lP
          }), (0, Me.createElement)(SL, {
            store: Ze
          }), (0, Me.createElement)(WL, {
            store: je
          }), (0, Me.createElement)(JL, {
            store: ze
          }), (0, Me.createElement)(nL, {
            store: hP
          }), (0, Me.createElement)(fm, {
            store: Ie
          }), (0, Me.createElement)(Dh, {
            store: ae
          })), {
            content: (0, Me.createElement)(UR, {
              requests: He,
              store: te,
              power: ne,
              water: we,
              reactor: ge,
              battery: Be,
              collider: NP,
              terminal: Ue,
              quests: Ze,
              tutorial: Ke,
              close: Mq.o,
              leave: () => {
                ze.dropHeld(), (0, Mq.n)()
              },
              askIslands: () => {
                SP = -1 / 0, VP = Date.now(), He.send(PP, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Mq.n)(), Yq.h.openPage(PN.k.SOCIAL)
              },
              showCore: ee => {
                zP({
                  kind: "core",
                  core: ee
                }), He.send(de, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              zP(null)
            }
          })), KP.push((0, Nq.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              zP({
                kind: "quests"
              }), (0, Mq.B)()
            }
          })), KP.push(function(ee, Pe) {
            let Ne = null,
              Me = () => {};
            const qe = Pe => {
              var qe;
              let {
                tutorial: ye,
                tutorialKnown: Ye
              } = Pe;
              (null === (qe = Ne) || void 0 === qe ? void 0 : qe.tutorial) === ye && Ne.tutorialKnown === Ye || (Ne = {
                tutorial: ye,
                tutorialKnown: Ye
              }, Me = (0, Nq.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: NQ[ye],
                icon: {
                  kind: "icon",
                  name: PQ[ye]
                },
                iconOnly: !0,
                disabled: !Ye,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ee.next()
                }
              }))
            };
            qe(Pe.get());
            const ye = dq.l.subscribe(Sq, qe);
            return () => {
              dq.l.unsubscribe(ye), Me()
            }
          }(Ke, Ze)), DP = !1, KP.push((0, ly.j)((() => {
            null !== vH && AH(vH)
          }))), KP.push(nH()), KP.push(oq()), KP.push(function(ee) {
            const Pe = DH(ee),
              Ne = dq.l.subscribe(Sq, (ee => {
                kH.follow(ee, Pe)
              }));
            return () => {
              dq.l.unsubscribe(Ne), kH.clear()
            }
          }(ue)), KP.push(function() {
            const ee = document.documentElement,
              Pe = (0, RL.c)(".InvenBodyRight", [], (() => {
                const Pe = document.querySelector(".InvenBodyRight");
                Pe && ee.style.setProperty("--baf2-backpack-width", `${Pe.offsetWidth}px`)
              }));
            return () => {
              Pe(), ee.style.removeProperty("--baf2-backpack-width")
            }
          }()), KP.push(function() {
            const ee = document.documentElement;
            return ee.classList.add(zH), () => {
              ee.classList.remove(zH)
            }
          }()), KP.push((() => {
            Qe.dispose(), se.dispose()
          })), he.start(ue), KP.push((() => {
            he.dispose(), mP.dispose(), Ae.dispose()
          }))
        },
        onClose: () => {
          (0, Vq.v)([]), Eq = null, wq = new Set, vH = null, (0, Vq.r)(new Map), BH.clear();
          for (const ee of KP) ee();
          Ze.dispose(), lP.dispose(), je.dispose(), ze.dispose(), sP.dispose(), QP.dispose(ue), Te.dispose(ue), oe.dispose(ue), ie.dispose(ue), be.dispose(ue), ae.dispose(), eP.dispose(), Ee.dispose(), ge.dispose(), Be.dispose(), Ie.dispose(), RP.dispose(), LP.dispose(), hP.dispose(), MP.dispose(ue), qP.dispose(ue), NP.dispose(), uP.dispose()
        },
        onAfterRender: (ee, Pe) => {
          var Ne, Me, qe;
          try {
            he.onAfterRender(Pe)
          } catch (se) {
            console.error("Error drawing BAF2 belt items", se)
          }
          try {
            mP.onAfterRender(ue, ye)
          } catch (se) {
            console.error("Error drawing BAF2 jet flames", se)
          }
          DP || (DP = !0, He.send("baf2ClientReady", null));
          const Ye = ue.getPositionView(ye);
          Le.onAfterRender(Pe, Ye, Re), pe.onAfterRender(Pe, Ye, Re, me), Qe.run(Re), sP.onAfterRender(ue, Ye), QP.onAfterRender(ue, Ye), Ae.onAfterRender(ue, Ye), Te.onAfterRender(ue, Ye), oe.onAfterRender(ue, ye, Ye), ie.onAfterRender(ue, ye, Ye), be.onAfterRender(ue, ye), eP.onAfterRender(ue, Ye), Ze.onPlayerY(Ye[1]), MP.onAfterRender(ue), qP.onAfterRender(ue, ye, Ye);
          const le = ue.getTargetedBlock();
          lP.onAfterRender(ue, ye, null !== (Ne = null === le || void 0 === le ? void 0 : le.TE) && void 0 !== Ne ? Ne : 0, null !== (Me = null === le || void 0 === le ? void 0 : le.position) && void 0 !== Me ? Me : null), uP.onAfterRender(ue, Pe), De.onMining(function(ee, Pe) {
            var Ne, Me;
            const qe = ee.getMiningBlock();
            if (!qe) return null;
            const ye = (0, We.d)(ee.getBlockId(qe[0], qe[1], qe[2])),
              Ye = null !== (Ne = null === (Me = ee.yE(Pe)) || void 0 === Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null,
              te = ee.getItemStat(Pe, ye.split("|")[0], "harvestLevel");
            return {
              block: ye,
              x: qe[0],
              y: qe[1],
              z: qe[2],
              held: Ye,
              level: te
            }
          }(ue, ye), ue.isMining(), performance.now()), "dropMap" === (null === (qe = te.get()) || void 0 === qe ? void 0 : qe.kind) && jM(Ye[1]) && WP()
        },
        onPlayerChangeBlock: (ee, Pe, Ne, Me, qe, Ye) => {
          ee === ye && function(ee, Pe, Ne, Me, qe, ye, Ye) {
            const te = mH(ye, Ye, ee.isPlayerCrouching(Pe));
            if (null === te) return;
            if (ee.KR(Ne, Me, qe, te), !ee.getClientOption(Pe, "canPickUpItems")) return;
            const le = OP[te.split("|")[0]];
            var se, Qe, xe;
            void 0 !== le && (se = ee.getInventoryItems(), Qe = le, xe = IL.d.maxItemStackSize, ee.getInventoryFreeSlotCount(Pe) > 0 || se.some((ee => null !== ee && ee.name === Qe && null !== ee.amount && ee.amount < xe))) && ee.playSound(Pe, (0, wH.e)("pickUp"), .5, 1)
          }(ue, ee, Pe, Ne, Me, qe, Ye)
        },
        onPlayerAltAction: (ee, Pe, Ne, Me, qe) => {
          var Ye, te;
          if (!ue.getClientOption(ye, "canPickUpItems")) return;
          const le = null !== (Ye = null === (te = ue.yE(ye)) || void 0 === te ? void 0 : te.name) && void 0 !== Ye ? Ye : null,
            se = function(ee, Pe) {
              const Ne = ee.split("|")[0];
              return Se(Ne) && Pe !== CM && "Sky Pack" !== Pe ? Ne : null
            }(qe, le);
          if (null !== se) return void(XP.tap(se, performance.now()) && JH(ue, ye, se, Ze));
          if (!kM(le)) return;
          const Qe = dP.isNewPress(performance.now()),
            xe = function(ee, Pe, Ne) {
              return !kM(Pe) || Ne ? null : EM(ee)
            }(qe, le, ue.isPlayerCrouching(ye));
          null !== xe && Qe && ue.KR(Pe, Ne, Me, xe)
        },
        onPlayerAttemptAltAction: (ee, Pe, Ne, Me, qe) => {
          if (function(ee, Pe, Ne, Me, qe) {
              "Workbench" === Me.split("|")[0] && ee.getClientOption(Ne, "canCraft") && (kH.open("Workbench", qe.get(), DH(ee)), Pe.send("baf2WorkbenchOpened", null))
            }(ue, He, ye, qe, Ze), UH(ue, ye, qe)) return "preventAction";
          ke.onAltAction(ue, ye, qe)
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          if ("baf2MachineStatus" === ee) {
            var Ne, Me, qe, se, Qe, xe, Re, me, Xe, de, Ve, Se, Ke, We, ke, De;
            const ee = Pe,
              ye = ee.baf2MachineTaught;
            Ye.set(ee.baf2MachinePos, {
              status: ee.baf2MachineStatus,
              power: null !== (Ne = ee.baf2MachinePower) && void 0 !== Ne ? Ne : null,
              opLeftMs: null !== (Me = ee.baf2MachineOpLeftMs) && void 0 !== Me ? Me : null,
              dug: ee.baf2MachineYield ? {
                item: ee.baf2MachineYield,
                name: Fe([ee.baf2MachineYield])[ee.baf2MachineYield]
              } : null,
              powerCap: null !== (qe = ee.baf2MachinePowerCap) && void 0 !== qe ? qe : null,
              powerRates: null !== (se = ee.baf2MachinePowerRates) && void 0 !== se ? se : null,
              coupled: !0 === ee.baf2MachineCoupled,
              couplerLevel: null !== (Qe = ee.baf2MachineCoupler) && void 0 !== Qe ? Qe : 1,
              taught: ye,
              taughtName: ye ? Fe([ye])[ye] : null,
              tier: null !== (xe = ee.baf2MachineTier) && void 0 !== xe ? xe : null,
              input: null !== (Re = ee.baf2MachineInput) && void 0 !== Re ? Re : null,
              inertCoupler: null !== (me = ee.baf2MachineInertCoupler) && void 0 !== me ? me : null,
              inputShort: null !== (Xe = ee.baf2MachineInputShort) && void 0 !== Xe ? Xe : null,
              field: null !== (de = ee.baf2MachineField) && void 0 !== de ? de : null,
              noSeeds: !0 === ee.baf2MachineNoSeeds,
              doubleRelay: !0 === ee.baf2MachineDoubleRelay,
              fuelFed: !0 === ee.baf2MachineFuelFed,
              fuelFeeds: !0 === ee.baf2MachineFuelFeeds,
              coreFull: !0 === ee.baf2MachineCoreFull,
              waterUnpowered: !0 === ee.baf2MachineWaterUnpowered,
              powerShort: !0 === ee.baf2MachinePowerShort,
              powerWait: !0 === ee.baf2MachinePowerWait,
              reactorPowered: !0 === ee.baf2MachineReactorPowered,
              fuelLeftMs: null !== (Ve = ee.baf2MachineFuelLeftMs) && void 0 !== Ve ? Ve : null,
              burning: null !== (Se = ee.baf2MachineBurning) && void 0 !== Se ? Se : null,
              fuelKeep: null !== (Ke = ee.baf2MachineFuelKeep) && void 0 !== Ke ? Ke : null,
              water: null !== (We = ee.baf2MachineWater) && void 0 !== We ? We : null,
              farm: null !== (ke = ee.baf2MachineFarm) && void 0 !== ke ? ke : null,
              cryo: null !== (De = ee.baf2MachineCryo) && void 0 !== De ? De : null
            })
          } else if ("baf2StationOpen" === ee) {
            const ee = Pe.baf2Station;
            XP.consumeServerOpen(ee, performance.now()) || JH(ue, ye, ee, Ze)
          } else if ("baf2Power" === ee) {
            const ee = Pe;
            ne.set(ee), ee.baf2PowerOpen && (zP({
              kind: "power"
            }), (0, Mq.B)())
          } else if (ee === yP.w) {
            const ee = Pe;
            we.set(ee), ee.baf2WaterOpen && (zP({
              kind: "water"
            }), (0, Mq.B)())
          } else if ("baf2RxPlans" === ee) {
            var Je, ve, Ae;
            const ee = Pe;
            Ee.VR(ee);
            const Ne = new Set(ee.baf2RxPlanList.map((ee => {
              let [Pe, Ne, Me] = ee;
              return `${Pe},${Ne},${Me}`
            })));
            Ie.retain(Ne);
            const Me = null === (Je = te.get()) || void 0 === Je ? void 0 : Je.kind,
              qe = "reactor" === Me ? null === (ve = ge.get()) || void 0 === ve ? void 0 : ve.status.baf2RxAt : "battery" === Me ? null === (Ae = Be.get()) || void 0 === Ae ? void 0 : Ae.status.baf2BatAt : void 0;
            qe && kP.has(qe.join(",")) && !Ne.has(qe.join(",")) && WP(), kP = Ne
          } else if ("baf2RxStatus" === ee) {
            const ee = Pe;
            ge.set(ee), ee.baf2RxOpen && (zP({
              kind: "reactor"
            }), (0, Mq.B)())
          } else if ("baf2BatStatus" === ee) {
            const ee = Pe;
            Be.set(ee), ee.baf2BatOpen && (zP({
              kind: "battery"
            }), (0, Mq.B)())
          } else if ("baf2RxAlarm" === ee) Ie.VR(Pe);
          else if ("baf2Bomb" === ee) ae.VR(Pe, ue.getPositionView(ye));
          else if ("baf2Fallout" === ee) eP.VR(Pe);
          else if ("baf2ColBeams" === ee) NP.onBeams(Pe);
          else if ("baf2ColStatus" === ee) {
            const ee = Pe;
            var Te, oe;
            if (NP.onStatus(ee), ee.baf2ColOpen) NP.onOpen(null !== (Te = null === (oe = ue.yE(ye)) || void 0 === oe ? void 0 : oe.name) && void 0 !== Te ? Te : null), zP({
              kind: "collider"
            }), (0, Mq.B)()
          } else if ("baf2Terminal" === ee) {
            const ee = Pe;
            var Ge;
            if (Ue.apply(ee)) ee.baf2TermReset && (zP({
              kind: "terminal"
            }), (0, Mq.B)());
            else "terminal" === (null === (Ge = te.get()) || void 0 === Ge ? void 0 : Ge.kind) && (te.set(null), (0, Mq.n)())
          } else if ("baf2Core" === ee) {
            var re;
            const ee = Pe;
            if (le(!0 === ee.baf2CoreNuclear), function(ee, Pe) {
                return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Pe.baf2CoreTier > ee.core.message.baf2CoreTier
              }(te.get(), ee)) return void(0, Mq.n)();
            if (ee.baf2CoreRefresh && "core" !== (null === (re = te.get()) || void 0 === re ? void 0 : re.kind)) return;
            zP({
              kind: "core",
              core: GH(ee, Fe)
            }), ee.baf2CoreRefresh || (0, Mq.B)()
          } else if ("baf2WrenchUndo" === ee) {
            const {
              baf2WrenchPos: ee,
              baf2WrenchBlock: Ne
            } = Pe;
            ue.KR(ee[0], ee[1], ee[2], Ne)
          } else if ("baf2Toast" === ee) {
            const ee = Pe;
            Ce.heard(performance.now(), ee.baf2ToastMs), je.show(ee)
          } else if ("baf2Area" === ee) ze.arrive(Pe, null !== te.get());
          else if ("baf2Quest" === ee) {
            const ee = Pe;
            le(!0 === ee.baf2QuestNuclear), Ze.set(ee, function(ee, Pe) {
              var Ne, Me, qe, ye, Ye;
              const te = [];
              for (const [, , Qe, , , , , , xe, Re] of ee.baf2QuestSteps) null !== Qe && te.push(Qe), te.push(...null !== xe && void 0 !== xe ? xe : [], ...null !== Re && void 0 !== Re ? Re : []);
              ee.baf2QuestReward && te.push(ee.baf2QuestReward);
              const le = null === (Ne = ee.baf2QuestSide) || void 0 === Ne ? void 0 : Ne[2][2];
              le && te.push(le), te.push(...null !== (Me = null === (qe = ee.baf2QuestSide) || void 0 === qe ? void 0 : qe[2][8]) && void 0 !== Me ? Me : [], ...null !== (ye = null === (Ye = ee.baf2QuestSide) || void 0 === Ye ? void 0 : Ye[2][9]) && void 0 !== ye ? ye : []);
              for (const [Qe] of null !== (se = ee.baf2QuestAlso) && void 0 !== se ? se : []) {
                var se;
                te.push(Qe)
              }
              return Pe(te)
            }(ee, Fe)), AH(ee.baf2QuestTier)
          } else if ("baf2Route" === ee) ! function(ee, Pe) {
            let {
              baf2RouteCells: Ne,
              baf2RouteInto: Me
            } = Pe;
            0 !== Ne.length && Me ? ee.setRouteChevrons({
              cells: Ne.map(((ee, Pe) => {
                const [qe, , ye] = function(ee, Pe, Ne) {
                  const Me = Ne + 1 < ee.length ? ee[Ne + 1] : Pe;
                  return [Me[0] - ee[Ne][0], 0, Me[2] - ee[Ne][2]]
                }(Ne, Me, Pe);
                return {
                  pos: ee,
                  way: [qe, ye]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ee.setRouteChevrons(null)
          }(ue, Pe);
          else if ("baf2QuestBook" === ee) Ze.setBook(Pe);
          else if ("baf2Stalls" === ee) Le.set(Pe.baf2StallCells);
          else if (ee === yN.l) he.onMoves(Pe);
          else if (ee === yN.e) he.onLines(Pe);
          else if ("baf2Labels" === ee) pe.VR(Pe);
          else if ("baf2DropMap" === ee) zP({
            kind: "dropMap",
            dropMap: Pe
          }), (0, Mq.B)();
          else if ("baf2Islands" === ee) {
            var fe, ie;
            const ee = Pe;
            if (He.syncIslandEdits(ee.baf2IslandsAnswered), !ee.baf2IslandsOpen && "islands" !== (null === (fe = te.get()) || void 0 === fe ? void 0 : fe.kind)) return;
            if (ee.baf2IslandsOpen) {
              var Oe, ce;
              const Pe = Yq.h.stack(),
                Ne = "other" !== (QP = {
                  askedAtMs: VP,
                  reaskedAtMs: FP,
                  nowMs: Date.now(),
                  panel: null !== (Oe = null === (ce = te.get()) || void 0 === ce ? void 0 : ce.kind) && void 0 !== Oe ? Oe : null,
                  inGameMenu: (0, tq.w)(Pe),
                  everythingMenu: (0, tq.j)(Pe, PN.k.SHOP) ? "shop" : (0, tq.g)(Pe) ? "other" : null,
                  focusInvite: void 0 !== ee.baf2IslandsFocusInvite
                }).everythingMenu && (!!QP.focusInvite || "islands" === QP.panel && "clientGame" === QP.inGameMenu || !(QP.nowMs - QP.reaskedAtMs < Fq.e) && (QP.nowMs - QP.askedAtMs < Fq.e ? "core" === QP.panel && "clientGame" === QP.inGameMenu && null === QP.everythingMenu : "shop" === QP.everythingMenu || null === QP.inGameMenu));
              if (VP = -1 / 0, FP = -1 / 0, !Ne) return void jP()
            }
            const Ne = (YP = ee.baf2IslandsOpen, tP = "islands" === (null === (ie = te.get()) || void 0 === ie ? void 0 : ie.kind), lP = SP, sP = Date.now(), YP && !tP && sP - lP < Fq.e);
            var be;
            if (zP({
                kind: "islands",
                islands: ee,
                arrivedAtMs: Date.now(),
                backToCore: ss(te.get())
              }), Ne && (SP = -1 / 0, FP = Date.now(), He.send(PP, {
                baf2IslandsAction: "open"
              })), ee.baf2IslandsOpen) "clientGame" !== (null === (be = Yq.h.topDialog()) || void 0 === be ? void 0 : be.menu) && (0, yq.e)(), (0, Mq.B)()
          } else if ("baf2CoopTransfer" === ee) {
            var MP;
            const ee = Pe;
            ee.baf2TransferOn ? (zP({
              kind: "transfer",
              transfer: ee,
              arrivedAtMs: Date.now()
            }), (0, Mq.B)()) : "transfer" === (null === (MP = te.get()) || void 0 === MP ? void 0 : MP.kind) && (0, Mq.n)()
          } else if ("baf2IslandLeft" === ee) {
            var qP;
            ze.dropHeld(), null !== te.get() && WP(), "inventory" === (null === (qP = Yq.h.topDialog()) || void 0 === qP ? void 0 : qP.menu) && (0, yq.e)()
          } else "baf2Arc" === ee ? RP.VR(ue, Pe) : "baf2Blade" === ee ? LP.onBlade(ue, Pe) : "baf2JetFlame" === ee ? mP.VR(ue, Pe) : "baf2GearPower" === ee && hP.VR(Pe);
          var YP, tP, lP, sP, QP
        }
      };
      return JP
    }
  },
  66014: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      f: () => te
    });
    var Me = Ne(459),
      qe = Ne(38923),
      ye = Ne(6316);

    function Ye(ee) {
      const Pe = (0, ye.c)(ee);
      return (0, Me.Ub)(ee, void 0 === Pe ? void 0 : (0, qe.displayNameOf)(Pe))
    }

    function te(ee, Pe) {
      return ee(Ye(Pe))
    }
  },
  66047: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      const Me = new Set,
        qe = new ResizeObserver(Ne),
        ye = () => {
          const Pe = new Set(document.querySelectorAll(ee));
          let ye = !1;
          for (const ee of Me) Pe.has(ee) || (qe.unobserve(ee), Me.delete(ee), ye = !0);
          for (const ee of Pe) Me.has(ee) || (qe.observe(ee), Ye.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Me.add(ee));
          ye && Ne()
        },
        Ye = new MutationObserver((Pe => {
          Pe.some((ee => "attributes" === ee.type)) && Ne(), Pe.some((Pe => function(ee, Pe, Ne) {
            if ("childList" !== ee.type) return !1;
            for (const Me of ee.addedNodes)
              if (Me instanceof Element && (Me.matches(Pe) || Me.querySelector(Pe))) return !0;
            for (const Me of ee.removedNodes)
              if (Me instanceof Element)
                for (const ee of Ne)
                  if (Me.contains(ee)) return !0;
            return !1
          }(Pe, ee, Me))) && ye()
        }));
      Ye.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const te of Pe) qe.observe(te);
      return window.addEventListener("resize", Ne), ye(), Ne(), () => {
        qe.disconnect(), Ye.disconnect(), window.removeEventListener("resize", Ne)
      }
    }
    Ne.d(Pe, {
      c: () => Me
    })
  },
  66023: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      f: () => te,
      j: () => Ye
    });
    var Me = Ne(1163);
    const qe = "(max-height: 420px), (max-width: 650px)";

    function ye() {
      return (0, Me.e)(qe)
    }

    function Ye(ee) {
      return (0, Me.k)(qe, ee)
    }

    function te() {
      return (0, Me.i)(qe)
    }
  },
  45424: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => me
    });
    var Me = Ne(923),
      qe = Ne(45237);
    const ye = 1.2,
      Ye = {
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
        Nx: .5,
        bMe: !1
      },
      te = {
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
        Nx: .5,
        bMe: !1
      },
      le = {
        physicsBodyDimensions: {
          width: Me.d.ZL,
          height: Me.d.jL
        },
        hitBoxDimensions: {
          width: Me.d.ZL + .4,
          height: Me.d.jL + .6
        },
        eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
        rideHeight: Me.d.jL - .3,
        Nx: .5,
        bMe: !1
      },
      se = {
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
        Nx: .5,
        bMe: !1
      },
      Qe = {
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
        Nx: .5,
        bMe: !1
      },
      xe = {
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
        Nx: .5,
        bMe: !1
      },
      Re = {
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
        Nx: .5,
        bMe: !1
      },
      Le = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: qe.e.Nx,
          bMe: !0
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        Camel: {
          modelScale: ye,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Cave Golem": Ye,
        "Draugr Zombie": {
          ...le,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": le,
        "Frost Golem": Ye,
        "Frost Zombie": {
          ...le,
          defaultPose: "zombie"
        },
        "Frost Skeleton": le,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Nx: .5,
          bMe: !1
        },
        Wolf: se,
        Bear: Qe,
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
          Nx: .5,
          bMe: !1
        },
        Stag: xe,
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
          Nx: .5,
          bMe: !1
        },
        Gorilla: Re,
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
          Nx: .5,
          bMe: !1
        },
        "Draugr Huntress": le,
        "Magma Golem": Ye,
        "Spirit Golem": Ye,
        "Spirit Wolf": se,
        "Spirit Bear": Qe,
        "Spirit Stag": xe,
        "Spirit Gorilla": Re,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Me.d.ZL,
            height: Me.d.jL
          },
          hitBoxDimensions: {
            width: Me.d.ZL + .4,
            height: Me.d.jL + .6
          },
          eyeHeight: Me.d.jL * Me.d.playerEyeToHeightRatio,
          rideHeight: Me.d.jL - .1,
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        Zombie: {
          ...le,
          defaultPose: "zombie"
        },
        Skeleton: le,
        Mummy: {
          ...le,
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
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
          Nx: .5,
          bMe: !1
        },
        "Iron Guardian": te,
        "Gold Guardian": te,
        "Diamond Guardian": te,
        "Moonstone Guardian": te,
        "Iron Goofy Golem": te,
        "Gold Goofy Golem": te,
        "Diamond Goofy Golem": te,
        "Moonstone Goofy Golem": te,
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
          Nx: .5,
          bMe: !1
        }
      };

    function me(ee) {
      return Le[ee]
    }
  },
  45392: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Ze,
      D: () => Fe,
      F: () => Ve,
      G: () => Re,
      I: () => he,
      L: () => He,
      N: () => qe,
      d: () => Qe,
      f: () => le,
      h: () => de,
      i: () => se,
      m: () => te,
      p: () => Ye,
      r: () => ye,
      s: () => Le,
      w: () => Se
    });
    var Me = Ne(9827);

    function qe(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const ye = 2e3,
      Ye = .005,
      te = .001,
      le = 2,
      se = "Fluid Tank",
      Qe = "Coolant Mixer",
      xe = 144;

    function Re(ee) {
      const Pe = ee.split("|")[0];
      return (0, Me.o)(Pe) ? Pe === Me.e ? "cryo" : "water" : null
    }
    const Le = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      me = 63;

    function he(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ne = Pe ? function(ee, Pe, Ne) {
        const Me = Le.findIndex((Me => {
          let [qe, ye, Ye] = Me;
          return qe === ee && ye === Pe && Ye === Ne
        }));
        return Me < 0 ? 0 : 1 << Me
      }(Pe[0], Pe[1], Pe[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: Ne
      } : "user" === ee ? {
        kind: ee,
        faces: me & ~Ne
      } : {
        kind: ee,
        faces: me
      }
    }

    function ue(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function He(ee, Pe, Ne) {
      return 0 !== (ee.faces & 1 << Ne) && 0 !== (Pe.faces & 1 << (1 ^ Ne)) && (ue(ee.kind) || ue(Pe.kind))
    }
    const Xe = (ee, Pe, Ne, Me) => ({
        input: ee,
        inputAmount: Me,
        output: Pe,
        outputAmount: Ne
      }),
      de = {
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
          recipes: [Xe("Uranium Grit", "Uranium Pellet", 1, 12), Xe("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Xe("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xe,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Ve(ee, Pe) {
      return 1e3 * (null !== Pe && void 0 !== Pe ? Pe : 0) / ee.opMs
    }

    function Fe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ne = Ve(de["Coolant Mixer"], xe) * Pe;
      return ee <= 0 ? 0 : Math.ceil(ee / Ne - 1e-9)
    }
    const Se = "baf2Water",
      Ze = "baf2WaterRequest"
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
  45387: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ke,
      g: () => Ve,
      h: () => de
    });
    var Me = Ne(9736),
      qe = Ne(9764),
      ye = Ne(9827),
      Ye = Ne(45392),
      te = Ne(9812);
    const le = (0, Ye.I)("pipe"),
      se = (0, Ye.I)("tank"),
      Qe = (0, Ye.I)("port"),
      xe = "Reactor Port";

    function Re(ee, Pe, Ne) {
      const Me = new Set([ye.g, ye.e, xe, ...Pe, ...Ne, ...ee ? [Ye.i] : []]);
      return {
        makers: new Set(Pe),
        roots: Me
      }
    }
    const Le = {
        water: Re(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ye.d]),
        cryo: Re(!1, [Ye.d], [])
      },
      me = new Set([...Le.water.roots, ...Le.cryo.roots]),
      he = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ue = qe.f.map((ee => he[ee])),
      He = ue.map((ee => {
        let [Pe, Ne, Me] = ee;
        return Ye.s.findIndex((ee => {
          let [qe, ye, Ye] = ee;
          return qe === Pe && ye === Ne && Ye === Me
        }))
      }));

    function Xe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Ne = Me.e[ee],
        qe = null === Ne || void 0 === Ne ? void 0 : Ne.meta.rootName,
        Re = Le[Pe];
      if (!qe || !Re.roots.has(qe)) return null;
      if ((0, ye.o)(qe)) return (0, Ye.G)(Ne.name) === Pe ? le : null;
      if (qe === Ye.i) return se;
      if (qe === xe) return Ne.name.endsWith("|Water") ? Qe : null;
      const [me, he] = te.f[(Ne.meta.rot || 1) - 1];
      return (0, Ye.I)(Re.makers.has(qe) ? "maker" : "user", [-me, 0, -he])
    }

    function de(ee, Pe, Ne, qe) {
      let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: te
      } = Le[ye];
      return ue.some(((se, Qe) => {
        var xe, Re;
        let [Le, me, he] = se;
        const ue = ee(Pe + Le, Ne + me, qe + he),
          de = Xe(ue, ye);
        return null !== de && te.has(null !== (xe = null === (Re = Me.e[ue]) || void 0 === Re ? void 0 : Re.meta.rootName) && void 0 !== xe ? xe : "") && !(0, Ye.L)(le, de, He[Qe])
      }))
    }

    function Ve(ee) {
      const Pe = Me.e[ee];
      return Pe ? (0, Ye.G)(Pe.name) : null
    }
    let Fe = null;

    function Se(ee) {
      if (!Fe) {
        Fe = new Map;
        for (const ee of ["water", "cryo"])
          for (let Pe = 0; Pe < 64; Pe++)
            for (const Ne of [!1, !0]) Fe.set((0, ye.q)(ee, Pe, Ne), {
              dR: ee,
              mask: Pe,
              full: Ne
            })
      }
      return Fe.get(ee)
    }
    const Ze = new Map(Array.from({
      length: ye.k + 1
    }, ((ee, Pe) => [(0, ye.r)(Pe), Pe])));

    function je(ee, Pe, Ne, qe, ye, Ye) {
      return ue.some(((te, le) => {
        var se, Qe, xe;
        let [Re, Le, me] = te;
        if (0 === (Ye >> le & 1)) return !1;
        const he = null !== (se = null === (Qe = Me.e[ee(Pe + Re, Ne + Le, qe + me)]) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== se ? se : "",
          ue = Se(he);
        return ue ? ue.dR === ye && ue.full : (null !== (xe = function(ee) {
          var Pe;
          return null !== (Pe = Ze.get(ee)) && void 0 !== Pe ? Pe : null
        }(he)) && void 0 !== xe ? xe : 0) > 0
      }))
    }
    class Ke {
      constructor() {
        this.reshapeOffsets = ue
      }
      handles(ee) {
        return null !== Ve(ee)
      }
      affects(ee) {
        var Pe, Ne;
        return me.has(null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.meta.rootName) && void 0 !== Pe ? Pe : "")
      }
      placedBy(ee) {
        var Pe;
        return (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootName) === ye.e ? ye.g : null
      }
      shape(ee, Pe, Ne, qe, te, se) {
        var Qe, xe, Re;
        const Le = null !== (Qe = null === (xe = Me.e[te]) || void 0 === xe ? void 0 : xe.name) && void 0 !== Qe ? Qe : "",
          me = se || Le !== ye.g ? null !== (Re = (0, Ye.G)(Le)) && void 0 !== Re ? Re : "water" : function(ee, Pe, Ne, Me) {
            return ue.some(((qe, ye) => {
              let [te, se, Qe] = qe;
              const xe = Xe(ee(Pe + te, Ne + se, Me + Qe), "cryo");
              return null !== xe && "port" !== xe.kind && (0, Ye.L)(le, xe, He[ye])
            })) ? "cryo" : "water"
          }(ee, Pe, Ne, qe),
          he = function(ee, Pe, Ne, Me) {
            let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ye = 0;
            return ue.forEach(((te, se) => {
              let [Qe, xe, Re] = te;
              const Le = Xe(ee(Pe + Qe, Ne + xe, Me + Re), qe);
              Le && (0, Ye.L)(le, Le, He[se]) && (ye |= 1 << se)
            })), ye
          }(ee, Pe, Ne, qe, me),
          de = se ? function(ee) {
            var Pe;
            return !0 === (null === (Pe = Se(ee)) || void 0 === Pe ? void 0 : Pe.full)
          }(Le) : je(ee, Pe, Ne, qe, me, he);
        return (0, Me.h)((0, ye.q)(me, he, de))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);