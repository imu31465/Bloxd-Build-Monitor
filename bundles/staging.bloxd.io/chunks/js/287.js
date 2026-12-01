export const id = 287;
export const ids = [287];
export const modules = {
  41061: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(41067);
    const fe = [0, 0, 0];
    class Ee {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe;
        this.pool = ee, this.origin = Me, this.count = 0, this.free = []
      }
      take() {
        var ee;
        const Me = null !== (ee = this.free.pop()) && void 0 !== ee ? ee : this.count++;
        return Me >= this.pool.TK && this.pool.grow(Math.max(2 * this.pool.TK, Me + 1)), this.hide(Me), Me
      }
      release(ee) {
        this.hide(ee), this.free.push(ee)
      }
      write(ee, Me, Pe, fe) {
        const {
          records: Ee
        } = this.pool, {
          origin: Ne
        } = this, Qe = ee * Be.e;
        Ee[Qe] = Me - Ne[0], Ee[Qe + 1] = Pe - Ne[1], Ee[Qe + 2] = fe - Ne[2], Ee[Qe + Be.h] = 0, this.pool.markDirty(ee)
      }
      hide(ee) {
        this.pool.records[ee * Be.e + Be.h] = 1, this.pool.markDirty(ee)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Ne {
      constructor(ee, Me, Pe) {
        this.api = ee, this.model = Me, this.initialCapacity = Pe, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ee) {
        let Me = this.kinds.get(ee);
        if (void 0 === Me) {
          const Pe = this.api.createInstancePool({
            ...this.model,
            item: ee
          }, this.initialCapacity);
          null === Pe || void 0 === Pe || Pe.setOrigin(this.origin[0], this.origin[1], this.origin[2]), Me = Pe && new Ee(Pe, this.origin), this.kinds.set(ee, Me)
        }
        return Me
      }
      follow(ee) {
        const {
          origin: Me
        } = this;
        if (Math.abs(ee[0] - Me[0]) <= 512 && Math.abs(ee[1] - Me[1]) <= 512 && Math.abs(ee[2] - Me[2]) <= 512) return !1;
        Me[0] = Math.floor(ee[0]), Me[1] = Math.floor(ee[1]), Me[2] = Math.floor(ee[2]);
        for (const Pe of this.kinds.values()) null === Pe || void 0 === Pe || Pe.pool.setOrigin(Me[0], Me[1], Me[2]);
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
  41082: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Qe,
      h: () => Fe
    });
    const Be = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fe = [0, 1, 2, 0, 2, 3],
      Ee = [4, 5];

    function Ne(ee, Me, Pe, Be, fe) {
      for (let Ne = 0; Ne < 6; Ne++) Ee.includes(Ne) === fe && ge(ee, Me, Pe, Be, Ne)
    }

    function Qe(ee, Me, Pe, Be) {
      for (let fe = 0; fe < 6; fe++) ge(ee, Me, Pe, Be, fe)
    }

    function Fe(ee, Me, Pe, Ee, Ne) {
      for (let Qe = 0; Qe < 6; Qe++)
        for (const Fe of [0, 1]) {
          const [ge, Ue, Ke] = [Fe + 2, Fe + 1, (Fe + 3) % 4], ke = ee.length / 3;
          for (const [Me, fe] of [
              [Fe, Ue],
              [ge, Ue],
              [ge, Ke],
              [Fe, Ke]
            ])
            for (let Fe = 0; Fe < 3; Fe++) {
              const ge = Be[3 * (4 * Qe + Me) + Fe],
                Ue = Be[3 * (4 * Qe + fe) + Fe];
              ee.push((ge + (Ue - ge) * Ne) * Ee / 2 + Pe[Fe])
            }
          for (const ee of fe) Me.push(ke + ee)
        }
    }

    function ge(ee, Me, Pe, Ee, Ne) {
      let [Qe, Fe, ge] = Pe, [Ue, Ke, ke] = Ee;
      const ie = ee.length / 3;
      for (let fe = 4 * Ne; fe < 4 * Ne + 4; fe++) ee.push(Be[3 * fe] * Ue / 2 + Qe, Be[3 * fe + 1] * Ke / 2 + Fe, Be[3 * fe + 2] * ke / 2 + ge);
      for (const Be of fe) Me.push(ie + Be)
    }
  },
  41027: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => mu
    });
    var Be = Pe(59);
    const fe = [{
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
      Ee = 10;
    let Ne = !0;

    function Qe() {
      return Ne
    }

    function Fe(ee) {
      Ne = ee
    }
    const ge = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Ue() {
      return Ne ? fe.length : Ee
    }

    function Ke(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = fe[ee - 1]) || void 0 === Pe ? void 0 : Pe.reactorTier) && void 0 !== Me ? Me : 0
    }

    function ke(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke(ee) > 0;
      return Pe && !Ne ? "hidden" : ee <= Me ? "open" : Pe ? Me < 5 ? "hidden" : Me < Ee ? "teaser" : "locked" : "locked"
    }

    function ie(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Be,
        n: fe
      } = Oe(ee);
      return {
        key: Me[Be],
        params: {
          [Be]: Pe ? String(fe) : fe
        }
      }
    }
    const de = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function me(ee, Me) {
      return Ke(ee) > 0 && Me < Ee
    }

    function Oe(ee) {
      const Me = Ke(ee);
      if (Me > 0) return {
        kind: "atomic",
        n: Me,
        short: `A${Me}`
      };
      const Pe = function(ee) {
        return ee >= 6 && ee <= 10 ? ee - 6 + 1 : 0
      }(ee);
      return Pe > 0 ? {
        kind: "stage",
        n: Pe,
        short: `S${Pe}`
      } : {
        kind: "tier",
        n: ee,
        short: String(ee)
      }
    }

    function Re(ee) {
      return fe[Math.max(1, Math.min(ee, fe.length)) - 1]
    }

    function ue(ee, Me) {
      return ee < Me ? function(ee) {
        var Me;
        return null !== (Me = fe[ee]) && void 0 !== Me ? Me : null
      }(ee) : null
    }
    const Ze = "baf2coresubmit",
      Se = "baf2corebankpause",
      re = "baf2coredeposit",
      Ie = "baf2corechargepause";

    function De(ee) {
      var Me;
      return null !== (Me = ee.baf2CoreOpen) && void 0 !== Me ? Me : Ee
    }
    const be = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function ve(ee) {
      return be.includes(ee)
    }
    const ne = (ee, Me) => Me.map((Me => [Me, [ee]])),
      Ae = Object.fromEntries([...ne("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ne("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ne("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ne("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ne("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ne("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ne("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ne("Parts Bench", ["Focus Lens"]), ...ne("Machine Bench", ["Laser", "Collider"]), ...ne("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ne("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ne("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ne("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ne("Tool Bench", ["Mob Cage"]), ...ne("Tool Bench", ["Pocket Terminal"]), ...ne("Tool Bench", ["Comet Beacon"]), ...ne("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ae(ee) {
      var Me;
      return null !== (Me = Ae[ee]) && void 0 !== Me ? Me : ["Workbench"]
    }

    function oe(ee) {
      return ae(ee)[0]
    }
    fe.slice(1).map(((ee, Me) => `Core Tier ${Me+2}`));
    var we = Pe(10699);
    const Je = ["on", "hud", "off"];

    function Xe(ee) {
      return "on" === ee
    }
    var le = Pe(349);
    const Ge = "Mob Farm",
      Ve = {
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
      ye = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Le = {
        1: 20,
        2: 60,
        3: 120
      },
      Ce = "baf2farmvoid",
      We = "Caged ",
      Ye = " Spawner Block";

    function Te(ee) {
      return `lifeform:${(0,le.De)(ee)}`
    }

    function xe(ee) {
      if (!ee) return null;
      if (ee.startsWith(We)) {
        const Me = ee.slice(6);
        return ye.includes(Me) ? Me : null
      }
      if (ee.endsWith(Ye)) {
        const Me = ee.slice(0, -14);
        return void 0 !== Ve[Me] ? Me : null
      }
      return null
    }

    function He(ee) {
      return !0 === ee.mobFarm
    }

    function qe(ee, Me) {
      return Le[Ve[Me]] * ee.opMs / 1e3
    }
    const ze = new Map;
    const pe = "baf2islands",
      ce = "baf2islandnew";

    function je(ee) {
      const Me = fe.findIndex((Me => Me.unlocks.includes(ee)));
      return Me < 0 ? 1 : Me + 1
    }

    function se(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    var he = Pe(40971);
    const te = "baf2terminaltake",
      eM = "baf2terminalput",
      MM = ["one", "stack", "fill"];

    function PM(ee, Me, Pe) {
      return `${te} ${ee} ${Me} ${Pe}`
    }

    function BM(ee, Me, Pe) {
      return `${eM} ${ee} ${Me} ${Pe}`
    }

    function fM(ee) {
      return `${eM} ${ee}`
    }
    const EM = [
      [`${te} `, "take"],
      [`${eM} `, "put"]
    ];

    function NM(ee) {
      const Me = EM.find((Me => {
        let [Pe] = Me;
        return ee.startsWith(Pe)
      }));
      if (!Me) return null;
      const [Pe, Be] = Me, [fe, Ee, ...Ne] = ee.slice(Pe.length).trim().split(" "), Qe = Number(fe);
      if (!Number.isSafeInteger(Qe) || Qe <= 0) return null;
      if ("put" === Be && void 0 === Ee) return {
        kind: "putAll",
        seq: Qe
      };
      const Fe = function(ee) {
        if (MM.includes(ee)) return ee;
        const Me = Number(ee);
        return /^\d+$/.test(ee) && Number.isSafeInteger(Me) && Me > 0 ? Me : null
      }(null !== Ee && void 0 !== Ee ? Ee : "");
      return null === Fe || 0 === Ne.length ? null : {
        kind: Be,
        seq: Qe,
        mode: Fe,
        item: Ne.join(" ")
      }
    }

    function QM(ee, Me) {
      const Pe = "number" === typeof ee ? ee : "one" === ee ? 1 : "stack" === ee ? 99 : Me;
      return Math.min(Me, Pe)
    }

    function FM(ee, Me) {
      const Pe = ee => "number" === typeof ee ? ee : "one" === ee ? 1 : 99;
      return "fill" === ee || "fill" === Me ? "fill" : Pe(ee) + Pe(Me)
    }

    function gM(ee, Me) {
      const Pe = NM(ee),
        Be = NM(Me),
        fe = Pe && Be ? function(ee, Me) {
          return "take" === ee.kind || "take" === Me.kind ? "take" === ee.kind && "take" === Me.kind && ee.item === Me.item ? {
            ...Me,
            mode: FM(ee.mode, Me.mode)
          } : null : "putAll" === ee.kind || "putAll" === Me.kind ? {
            kind: "putAll",
            seq: Me.seq
          } : ee.item === Me.item ? {
            ...Me,
            mode: FM(ee.mode, Me.mode)
          } : null
        }(Pe, Be) : null;
      return fe ? "putAll" === (Ee = fe).kind ? fM(Ee.seq) : "put" === Ee.kind ? BM(Ee.seq, Ee.mode, Ee.item) : PM(Ee.seq, Ee.mode, Ee.item) : null;
      var Ee
    }
    const UM = "baf2rx";

    function KM(ee, Me) {
      for (var Pe = arguments.length, Be = new Array(Pe > 2 ? Pe - 2 : 0), fe = 2; fe < Pe; fe++) Be[fe - 2] = arguments[fe];
      return [UM, ee[0], ee[1], ee[2], Me, ...Be].join(" ")
    }
    const kM = 2,
      iM = 4,
      dM = 8,
      mM = 16,
      OM = 32,
      RM = 64,
      uM = 128,
      ZM = 256,
      SM = 512,
      rM = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      IM = [{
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
    const DM = "Biomass",
      bM = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function vM(ee) {
      return {
        input: DM,
        inputAmount: 1,
        output: ee,
        outputAmount: 1
      }
    }
    const nM = "baf2synth",
      AM = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      aM = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      oM = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      wM = function(ee, Me) {
        return {
          input: ee,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: Me,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      JM = function(ee, Me) {
        return {
          ...wM(ee, Me, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      XM = aM.map((ee => JM(ee, "Biomass", 2))),
      lM = {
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
          recipes: [wM("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), wM("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), wM("Raw Gold", "Gold Grit", 2), wM("Messy Stone", "Sand"), wM("Gravel", "Sand"), wM("Raw Voltite", "Voltite Dust", 2), wM("Moonstone", "Moonstone Dust", 4), wM("Wheat Seeds", "Fertiliser"), wM("Raw Uranium", "Uranium Grit", 2), JM("Mossy Messy Stone", "Sand"), ...XM],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [wM("Iron Grit", "Iron Bar"), wM("Copper Grit", "Copper Bar"), wM("Gold Grit", "Gold Bar"), wM("Raw Iron", "Iron Bar"), wM("Raw Copper", "Copper Bar"), wM("Raw Gold", "Gold Bar"), wM("Sand", "Glass"), wM("Messy Stone", "Stone"), ...le.Tc.map((ee => wM(ee, "Charcoal", 1, 4))), wM("Wheat", "Bread", 1, 2), ...aM.map(((ee, Me) => JM(ee, oM[Me])))],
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
          recipes: [wM("Iron Bar", "Iron Plate"), wM("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [wM("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [wM("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [wM("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), wM("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), wM("Raw Gold", "Gold Grit", 3), wM("Raw Voltite", "Voltite Dust", 3), wM("Messy Stone", "Sand", 2), wM("Gravel", "Sand", 2), wM("Moonstone", "Moonstone Dust", 6), wM("Raw Uranium", "Uranium Grit", 3), JM("Mossy Messy Stone", "Sand", 2), ...XM],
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
          table: rM
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [wM("Coal", "Diamond", 1, 24), wM("Voltite Dust", "Moonstone", 1, 12)],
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
        ...he.k
      },
      GM = {
        Crusher: [wM("Spent Pellet", "Glow Dust"), wM("Wheat Seeds", "Biomass"), wM("Wheat", "Biomass"), wM("Dead Bush", "Biomass"), wM("Dusk Moss", "Biomass"), wM("Rotten Flesh", "Biomass"), wM("Bone", "Biomass", 2)],
        "Shatter Mill": [wM("Spent Pellet", "Glow Dust"), wM("Wheat Seeds", "Biomass"), wM("Wheat", "Biomass"), wM("Dead Bush", "Biomass"), wM("Dusk Moss", "Biomass"), wM("Rotten Flesh", "Biomass"), wM("Bone", "Biomass", 2), ...le.Tc.map((ee => wM(ee, "Biomass")))],
        Smelter: [wM("Biomass", "Fertiliser", 2)],
        Press: [wM("Coal", "Graphite", 1, 4)]
      },
      VM = "Power Coupler",
      yM = "Advanced Coupler",
      LM = "Nova Coupler",
      CM = [{
        item: VM,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: yM,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: LM,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const WM = new Map;

    function YM(ee) {
      var Me, Pe;
      return null !== (Me = null !== (Pe = ee.fuelSlot) && void 0 !== Pe ? Pe : ee.couplerSlot) && void 0 !== Me ? Me : null
    }

    function TM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ee.couplable) throw new Error(`${ee.kind} takes no Power Coupler`);
      let Pe = WM.get(ee);
      Pe || (Pe = [], WM.set(ee, Pe));
      let Be = Pe[Me];
      if (!Be) {
        var fe;
        const {
          divisor: Ee,
          powerPerS: Ne
        } = CM[Me - 1], Qe = ee.opMs / Ee, Fe = void 0 !== ee.fluidMade || void 0 !== ee.cryoMade ? ee.powerPerOp : Ne * Qe / 1e3;
        Be = {
          ...ee,
          fuelSlot: null,
          couplerSlot: null !== (fe = YM(ee)) && void 0 !== fe ? fe : void 0,
          opMs: Qe,
          powerPerOp: Fe,
          coupled: !0
        }, Me > 1 && (Be = {
          ...Be,
          couplerLevel: Me
        }), Pe[Me] = Be
      }
      return Be
    }
    const xM = new Map;
    const HM = new Map;

    function qM(ee, Me) {
      if (null === Me || (Pe = Me, !bM.includes(Pe))) return ee;
      var Pe;
      let Be = HM.get(Me);
      return Be || (Be = {
        ...ee,
        recipes: [vM(Me)]
      }, HM.set(Me, Be)), Be
    }

    function zM(ee) {
      return !0 === ee.synth
    }
    const pM = (ee, Me, Pe, Be) => ({
        output: ee,
        outputAmount: Me,
        tier: Pe,
        inputs: Be.map((ee => {
          let [Me, Pe] = ee;
          return {
            item: Me,
            amount: Pe
          }
        }))
      }),
      cM = Object.fromEntries([pM("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), pM("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), pM("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), pM("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), pM("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), pM("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), pM("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), pM("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), pM("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), pM("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), pM("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), pM("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), pM("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), pM("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), pM("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), pM("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), pM("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), pM("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), pM("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), pM("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), pM("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), pM("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), pM("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), pM("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), pM("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), pM("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), pM("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), pM("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), pM("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), pM("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ee => [ee.output, ee]))),
      jM = new Map;

    function sM(ee, Me) {
      let Pe = lM[ee];
      if (Me.atomic && (Pe = function(ee) {
          const Me = GM[ee.kind];
          if (!Me) return ee;
          let Pe = xM.get(ee.kind);
          if (!Pe) {
            const Be = new Set(Me.map((ee => ee.input))),
              fe = ee.recipes.filter((ee => !Be.has(ee.input)));
            Pe = {
              ...ee,
              recipes: [...fe, ...Me]
            }, xM.set(ee.kind, Pe)
          }
          return Pe
        }(Pe)), Pe.synth) return qM(Pe, Me.taught);
      if (Me.coupled && Pe.couplable) return TM(Pe, Me.level);
      const Be = Pe.inputSlots && null !== Me.taught ? cM[Me.taught] : void 0;
      if (!Be) return Pe;
      const fe = `${ee}|${Be.output}`;
      let Ee = jM.get(fe);
      return Ee || (Ee = {
        ...Pe,
        bench: Be
      }, jM.set(fe, Ee)), Ee
    }
    const hM = ["Diamond", "Moonstone"];

    function tM(ee) {
      return new Set(ee.flatMap((ee => ee.bonus ? [ee.output, ee.bonus.item] : [ee.output])).filter((ee => !hM.includes(ee))))
    }
    const eP = Object.values(lM).flatMap((ee => ee.recipes));
    tM(eP.filter((ee => !0 !== ee.nuclear))), tM([...eP.filter((ee => !0 === ee.nuclear)), ...Object.values(GM).flat()]);

    function MP(ee) {
      return null === ee.inputSlot && void 0 === ee.inputSlots && void 0 === ee.powerMade && void 0 === ee.fluidMade && !ee.treeCutter && void 0 === ee.table
    }

    function PP(ee) {
      return !0 === ee.treeCutter
    }
    const BP = ["Voltite Cell"];

    function fP(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = ee.fuels) || void 0 === Pe ? void 0 : Pe.some((ee => BP.includes(ee)))) && void 0 !== Me && Me
    }
    const EP = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(le.Tc.map((ee => [ee, 8e3]))),
        ...Object.fromEntries(le.Dd.map((ee => [ee, 2e3]))),
        "Voltite Cell": 12e4
      },
      NP = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      QP = {
        "Uranium Deposit": 4e3
      };

    function FP(ee) {
      var Me;
      return null !== (Me = Object.keys(NP).find((Me => NP[Me] === ee))) && void 0 !== Me ? Me : null
    }

    function gP(ee) {
      return AM.includes(ee)
    }

    function UP(ee) {
      return !0 !== ee.nuclear || Qe()
    }
    var KP = Pe(340);
    var kP = Pe(10793),
      iP = Pe(10714),
      dP = Pe(10795),
      mP = Pe(10791);
    const OP = "Reactor Controller",
      RP = "Reactor Port",
      uP = "Battery Cell",
      ZP = ["fuel", "water", "waste"],
      SP = {
        fuel: RP,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      rP = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      IP = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      DP = "Reactor Frame",
      bP = "Reactor Glass",
      vP = {
        edge: [DP],
        cap: [bP, RP],
        wall: [bP, RP],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [OP]
      },
      nP = {
        edge: [uP],
        cap: [uP],
        wall: [uP],
        inside: [uP],
        ctrl: [uP]
      },
      AP = ["edge", "cap", "wall", "inside"],
      aP = ["Reactor Slag"];

    function oP(ee) {
      return aP.includes(wP(ee))
    }

    function wP(ee) {
      const Me = ee.indexOf("|");
      return Me < 0 ? ee : ee.slice(0, Me)
    }

    function JP(ee) {
      return wP(ee) === OP ? "reactor" : null
    }

    function XP(ee) {
      return wP(ee) !== RP ? null : ee.endsWith("|Water") ? "water" : ee.endsWith("|Waste") ? "waste" : "fuel"
    }

    function lP(ee) {
      const Me = XP(ee);
      return null === Me ? null : yP(SP[ZP[(ZP.indexOf(Me) + 1) % ZP.length]], function(ee) {
        return ee.includes(GP)
      }(ee))
    }
    const GP = "|meta|rot1|Formed",
      VP = new Set([DP, bP, RP]);

    function yP(ee, Me) {
      var Pe;
      const Be = wP(ee);
      if (!VP.has(Be)) return ee;
      if (Be !== RP) return Me ? Be + GP : Be;
      const fe = null !== (Pe = XP(ee)) && void 0 !== Pe ? Pe : "fuel";
      return Me ? "fuel" === fe ? Be + GP : `${Be}${GP}|${"water"===fe?"Water":"Waste"}` : SP[fe]
    }

    function LP(ee, Me) {
      const Pe = BB(ee, Me);
      if ("Air" === Pe) return !1;
      const Be = "reactor" === ee ? vP : nP;
      return AP.some((ee => Be[ee].includes(Pe))) || "reactor" === ee && aP.includes(Pe)
    }

    function CP(ee) {
      return IP[ee]
    }

    function WP(ee) {
      var Me;
      return null !== (Me = rP[ee]) && void 0 !== Me ? Me : rP[1]
    }

    function YP(ee) {
      const [Me, , Pe] = WP(ee);
      return [Pe, 0, -Me]
    }

    function TP(ee, Me, Pe, Be, fe, Ee) {
      return {
        ctrl: [ee[0], ee[1], ee[2]],
        rot: rP[Me] ? Me : 1,
        w: Pe,
        h: Be,
        d: fe,
        cu: Ee[0],
        cv: Ee[1]
      }
    }

    function xP(ee, Me) {
      return "reactor" === ee ? [Math.floor((Me - 1) / 2), 0] : [0, 0]
    }

    function HP(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.rot;
      if (Pe === ee.w && Be === ee.h && fe === ee.d && Ee === ee.rot) return ee;
      const [Ne] = xP(Me, ee.w);
      if (ee.cu === Ne && ee.cv <= 1) return TP(ee.ctrl, Ee, Pe, Be, fe, xP(Me, Pe));
      const Qe = (ee, Me) => Math.max(1, Math.min(Me, ee));
      return TP(ee.ctrl, Ee, Pe, Be, fe, [Qe(ee.cu, Pe - 2), 0 === ee.cv ? 0 : Qe(ee.cv, Be - 2)])
    }
    const qP = 11,
      zP = 2 * qP + 1;
    new Uint8Array(zP * zP * zP);

    function pP(ee) {
      return ee.w * ee.h * ee.d
    }

    function cP(ee) {
      const Me = YP(ee.rot);
      return [ee.ctrl[0] - Me[0] * ee.cu, ee.ctrl[1] - ee.cv, ee.ctrl[2] - Me[2] * ee.cu]
    }

    function jP(ee) {
      return ee.cv * ee.d * ee.w + ee.cu
    }

    function sP(ee, Me) {
      const Pe = Me % ee.w,
        Be = Math.floor(Me / ee.w) % ee.d;
      return [Pe, Math.floor(Me / (ee.w * ee.d)), Be]
    }

    function hP(ee, Me) {
      const [Pe, Be, fe] = sP(ee, Me), Ee = cP(ee), Ne = WP(ee.rot), Qe = YP(ee.rot);
      return [Ee[0] + Qe[0] * Pe - Ne[0] * fe, Ee[1] + Be, Ee[2] + Qe[2] * Pe - Ne[2] * fe]
    }

    function tP(ee, Me) {
      const Pe = cP(ee),
        Be = WP(ee.rot),
        fe = YP(ee.rot),
        Ee = Me[0] - Pe[0],
        Ne = Me[2] - Pe[2],
        Qe = Ee * fe[0] + Ne * fe[2],
        Fe = -(Ee * Be[0] + Ne * Be[2]),
        ge = Me[1] - Pe[1];
      return Qe < 0 || Qe >= ee.w || ge < 0 || ge >= ee.h || Fe < 0 || Fe >= ee.d ? -1 : (ge * ee.d + Fe) * ee.w + Qe
    }

    function eB(ee, Me) {
      if (Me === jP(ee)) return "ctrl";
      const [Pe, Be, fe] = sP(ee, Me), Ee = 0 === Be || Be === ee.h - 1, Ne = Number(0 === Pe || Pe === ee.w - 1) + Number(Ee) + Number(0 === fe || fe === ee.d - 1);
      return Ne >= 2 ? "edge" : 1 === Ne ? Ee ? "cap" : "wall" : "inside"
    }

    function MB(ee, Me) {
      const [Pe, Be, fe] = sP(ee, Me);
      return 0 === Pe || Pe === ee.w - 1 || 0 === Be || Be === ee.h - 1 || 0 === fe || fe === ee.d - 1 ? -1 : ((Be - 1) * (ee.d - 2) + (fe - 1)) * (ee.w - 2) + (Pe - 1)
    }

    function PB(ee, Me) {
      const Pe = ee.w - 2,
        Be = ee.d - 2,
        fe = Me % Pe + 1,
        Ee = Math.floor(Me / Pe) % Be + 1;
      return ((Math.floor(Me / (Pe * Be)) + 1) * ee.d + Ee) * ee.w + fe
    }

    function BB(ee, Me) {
      const Pe = wP(Me);
      return "reactor" === ee && Pe === OP ? DP : Pe
    }

    function fB(ee, Me, Pe) {
      const Be = "ctrl" === Me ? wP(Pe) : BB(ee, Pe);
      return ("reactor" === ee ? vP : nP)[Me].includes(Be) ? "ok" : "Air" === Be ? "missing" : LP(ee, Pe) ? "wrong" : "blocked"
    }

    function EB(ee, Me) {
      return "battery" === ee ? uP : "inside" === Me ? null : function(ee, Me) {
        if ("inside" === Me || "ctrl" === Me || "battery" === ee) return null;
        return "edge" === Me ? DP : bP
      }(ee, Me)
    }
    const NB = {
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
      QB = "Collider",
      FB = "Laser",
      gB = "Star Alloy",
      UB = "Glow Dust",
      KB = [QB, "_Collider Focus"];

    function kB(ee) {
      return KB.indexOf(wP(ee))
    }

    function iB(ee) {
      return wP(ee) === FB
    }

    function dB(ee) {
      return [
        [ee[0], ee[1], ee[2]],
        [ee[0], ee[1] + 1, ee[2]]
      ]
    }
    const mB = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function OB(ee, Me, Pe) {
      const Be = mB[Me];
      return [ee[0] + Be[0] * Pe, ee[1], ee[2] + Be[2] * Pe]
    }

    function RB(ee, Me) {
      if (Me[1] !== ee[1]) return null;
      const Pe = Me[0] - ee[0],
        Be = Me[2] - ee[2];
      if (0 !== Pe === (0 !== Be)) return null;
      const fe = Math.abs(Pe + Be);
      if (fe > NB.LASER_D) return null;
      return {
        dir: Be < 0 ? 0 : Pe > 0 ? 1 : Be > 0 ? 2 : 3,
        KQ: fe
      }
    }

    function uB(ee, Me, Pe) {
      const Be = Me => Math.abs(ee[0] - Me[0]) <= 1 && Math.abs(ee[1] - Me[1]) <= 1;
      return Be(Me) || Be(Pe)
    }

    function ZB(ee, Me) {
      return function(ee, Me, Pe, Be) {
        return [0, 1, 2, 3].map((fe => {
          for (let Ee = 1; Ee <= NB.LASER_D; Ee++) {
            const Ne = OB(ee, fe, Ee);
            if (uB([Ne[0], Ne[2]], Me, Pe) || !Be(Ne)) return !1
          }
          return !0
        }))
      }(dB(ee)[1], Me.spawnXZ, Me.coreXZ, (ee => ee[1] >= kP.p && ee[1] < kP.p + kP.q && ee[0] >= Me.minXZ[0] && ee[0] <= Me.maxXZ[0] && ee[2] >= Me.minXZ[1] && ee[2] <= Me.maxXZ[1]))
    }
    const SB = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function rB(ee) {
      return Math.max(48 + 16 * ee, Re(ee).machineAllowance)
    }
    const IB = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function DB(ee) {
      const Me = ee.split("|")[0];
      return IB.includes(Me) ? "Solar Panel" : Me === dP.d ? "Fluid Pipe" : kB(Me) >= 0 ? "Collider" : (Pe = Me, SB.includes(Pe) ? Me : null);
      var Pe
    }
    const bB = "buildAFactory2Game:solarPanelDescription";
    const vB = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function nB(ee, Me) {
      var Pe;
      return null !== (Pe = vB.find((Pe => {
        var Be;
        return (null !== (Be = ee.level(Pe)) && void 0 !== Be ? Be : 0) >= Me
      }))) && void 0 !== Pe ? Pe : null
    }
    const AB = "buildAFactory2Game:";
    let aB = null;
    const oB = {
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
      wB = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      JB = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      XB = {
        "Loot Chest": `${AB}lookRuinChestName`
      };

    function lB(ee, Me) {
      var Pe, Be, fe;
      let Ee = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me;
      if ("Solar Panel" === DB(Me)) return {
        name: (0, le.Pe)(ee.displayName("Solar Panel")),
        detail: bB,
        detailItem: null
      };
      const Ne = Me.endsWith(" Ore"),
        Fe = (aB ??= new Set([...Object.keys((0, iP.h)()), ...Object.keys((0, dP.q)())].map((ee => ee.split("|")[0]))), aB).has(Me),
        ge = Ne || Fe ? null : function(ee) {
          var Me;
          return ee.endsWith(" Log") && !ee.startsWith("Barkless ") ? "lookLog" : ee.endsWith(" Sapling") ? "lookSapling" : ee.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (Me = oB[ee]) && void 0 !== Me ? Me : null
        }(Me);
      if (!ee.isBlock(Me) || !Ne && !Fe && null === ge) return null;
      const Ue = null !== (Pe = XB[Me]) && void 0 !== Pe ? Pe : (0, le.Vb)(Me, null !== (Be = ee.displayName(Ee)) && void 0 !== Be ? Be : ee.displayName(Me));
      if (null !== ge) return {
        name: Ue,
        detail: `${AB}${ge}`,
        detailItem: null
      };
      const Ke = null !== (fe = wB[Me]) && void 0 !== fe ? fe : Qe() ? JB[Me] : void 0;
      if (Fe && void 0 !== Ke) return {
        name: Ue,
        detail: `${AB}${Ke}`,
        detailItem: null
      };
      const ke = NP[Me];
      if (void 0 !== ke) return {
        name: Ue,
        detail: `${AB}lookDeposit`,
        detailItem: (0, le.Vb)(ke, ee.displayName(ke))
      };
      const ie = ee.harvestLevel(Me);
      if (Ne && "rock" === ee.harvestType(Me) && 0 !== ie) {
        const Me = nB(ee, null !== ie && void 0 !== ie ? ie : 0);
        if (Me === vB[0]) return {
          name: Ue,
          detail: `${AB}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== Me) return {
          name: Ue,
          detail: `${AB}lookPickaxe`,
          detailItem: (0, le.Vb)(Me, ee.displayName(Me))
        }
      }
      return {
        name: Ue,
        detail: (0, le.Pe)(ee.description(Me)),
        detailItem: null
      }
    }

    function GB(ee) {
      return ee < kP.p - 24
    }
    const VB = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const yB = "Wrench",
      LB = "Nova Wrench";

    function CB(ee) {
      return ee === yB || ee === LB
    }
    const WB = [...kP.B, "Belt Lift", "Belt Drop"];
    const YB = ["Belt Lift", "Belt Drop"],
      TB = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function xB(ee) {
      return ee.split("|")[0]
    }

    function HB(ee) {
      const Me = /\|rot(\d)/.exec(ee);
      return Me ? Number(Me[1]) : 1
    }

    function qB(ee) {
      return ee % 4 + 1
    }

    function zB(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === Me && "" === Pe ? ee : `${ee}|meta|rot${Me}${Pe}`
    }

    function pB(ee) {
      return xB(ee) === kP.w ? (0, kP.L)(ee) ? "gateRight" : "gateLeft" : (0, kP.R)(ee)
    }

    function cB(ee) {
      const Me = xB(ee),
        Pe = HB(ee);
      if (kP.B.includes(Me)) return (0, kP.F)(Me, qB(Pe), null);
      if (Me === kP.h) return (0, kP.Y)(qB(Pe), (0, kP.P)(ee));
      if (Me === kP.y) {
        const Be = TB[(0, kP.R)(ee)];
        return null === Be ? zB(Me, qB(Pe)) : zB(Me, Pe, kP.z[Be])
      }
      return Me === kP.w ? (0, kP.L)(ee) ? zB(Me, qB(Pe)) : zB(Me, Pe, kP.n) : mP.b.includes(Me) && !YB.includes(Me) || gP(Me) ? zB(Me, qB(Pe)) : null
    }

    function jB(ee) {
      return mP.b.includes(ee) || gP(ee) || null !== DB(ee)
    }

    function sB(ee) {
      return "Solar Panel" === DB(ee)
    }
    const hB = "buildAFactory2Game:",
      tB = {
        leftFront: `${hB}lookSplitDetail_leftFront`,
        frontRight: `${hB}lookSplitDetail_frontRight`,
        gateRight: `${hB}lookGateDetail_gateRight`
      };

    function ef(ee, Me) {
      var Pe;
      let Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const fe = pB(ee),
        Ee = null === fe ? null : `${hB}${fe.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${fe}`,
        Ne = null === fe ? null : null !== (Pe = tB[fe]) && void 0 !== Pe ? Pe : null;
      if (CB(Me) && Be) {
        const Pe = xB(ee);
        return Me === LB && Qe() && function(ee) {
          return WB.includes(xB(ee))
        }(ee) ? {
          mode: Ee,
          detail: Ne,
          next: `${hB}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Ee,
          detail: Ne,
          next: jB(Pe) && !sB(Pe) ? `${hB}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Fe = CB(Me) ? cB(ee) : null;
      if (null === Fe) return {
        mode: Ee,
        detail: Ne,
        next: null,
        nextState: null
      };
      const ge = pB(Fe);
      return null === ge || HB(Fe) !== HB(ee) ? {
        mode: Ee,
        detail: Ne,
        next: `${hB}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Ee,
        detail: Ne,
        next: `${hB}lookWrenchNext`,
        nextState: `${hB}lookWrenchState_${ge}`
      }
    }
    const Mf = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Pf = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Bf(ee) {
      return [0, 1, 2, 3].map((Me => 0 !== (ee & 1 << Me)))
    }

    function ff(ee) {
      const Me = [];
      for (let Pe = 8; Pe + 2 < ee.length; Pe += 3) Me.push([ee[Pe], ee[Pe + 1], ee[Pe + 2]]);
      return {
        focus: [ee[0], ee[1], ee[2]],
        lasers: Bf(ee[3]),
        open: Bf(ee[4]),
        live: Bf(ee[5]),
        on: 1 === ee[6],
        state: Pf[ee[7]],
        blockers: Me
      }
    }
    const Ef = "Arc Caster",
      Nf = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Qf = (Object.values(Nf), "Jet Chestplate"),
      Ff = "Nova Jet Chestplate",
      gf = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Uf = Object.values(gf);

    function Kf(ee, Me, Pe) {
      return Math.min(function(ee) {
        return Qe() && Ke(ee) >= 5 ? 20 : 10
      }(Pe), Math.floor(function(ee, Me) {
        return Math.max(0, ee) + (Qe() ? Math.max(0, Me) : 0)
      }(ee, Me) / 5))
    }

    function kf(ee, Me, Pe) {
      const Be = Kf(Me, Pe, ee),
        fe = Ke(ee),
        Ee = (fe >= 3 ? 55 : fe >= 1 ? 50 : ee >= 8 ? 45 : 30) + Be,
        Ne = Math.max(100 + Be, 2 * Ee);
      return {
        arcDamage: Ee,
        arcPierce: ee >= 7 ? 2 : 1,
        arcChain: ee >= 10,
        barrierMax: (fe >= 4 ? 100 : fe >= 2 ? 90 : ee >= 9 ? 80 : ee >= 6 ? 60 : 40) + 5 * Be,
        barrierRegenPerS: fe >= 5 ? 20 : ee >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Be,
        novaShieldRegenPerS: 32,
        bladeDamage: Ne,
        bladePunch: Math.round(.5 * Ne),
        forgeRank: Be
      }
    }
    const df = {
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
    var mf = Pe(39290),
      Of = Pe(3551),
      Rf = Pe(3547),
      uf = Pe(24),
      Zf = Pe(1901),
      Sf = Pe(1251),
      rf = Pe.n(Sf);

    function If(ee) {
      return !0 === ee.field
    }
    const Df = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function bf(ee) {
      return Df.has(ee) ? `buildAFactory2Game:itemPlural_${(0,le.De)(ee)}` : null
    }
    var vf = Pe(1355),
      nf = Pe(1585),
      Af = Pe(2261),
      af = Pe(2242),
      of = Pe(1650),
      wf = Pe(39281),
      Jf = Pe(26),
      Xf = Pe(39276);
    const lf = "baf2QuestView",
      Gf = "baf2PlayerY",
      Vf = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class yf {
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
      set(ee, Me) {
        var Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
        const Ue = JSON.stringify(ee.baf2QuestName) === JSON.stringify(this.view.name),
          Ke = new Set(this.view.rows.filter((ee => ee.done)).map((ee => ee.id))),
          ke = new Set(this.view.rows.filter((ee => ee.justFinished)).map((ee => ee.id))),
          ie = ee.baf2QuestSide,
          de = null !== ie && !0 === ee.baf2QuestSideFocus;
        let me = !1,
          Oe = 0;
        const Re = ee.baf2QuestSteps.map((ee => {
            const Me = qf(ee, Vf.has(ee[0]) ? ee[0] : "" + Oe++),
              Pe = Ue && Me.done && !Ke.has(Me.id);
            return Me.justFinished = Pe || Ue && Me.done && ke.has(Me.id), me ||= Pe, Me
          })),
          ue = Hf(Re);
        ue >= 0 && !de && (Re[ue].current = !0);
        const Ze = !Ue && null !== ee.baf2QuestName,
          Se = JSON.stringify(ie && [ie[0], ie[1]]),
          re = Se === JSON.stringify(null !== (Pe = null === (Be = this.view.side) || void 0 === Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null),
          Ie = null !== ie && !this.sidesSeen.has(Se);
        Ie && this.sidesSeen.add(Se), this.serverTutorial = null !== (fe = ee.baf2QuestTutorial) && void 0 !== fe ? fe : "on", (null !== (Ee = ee.baf2QuestTutorialSeq) && void 0 !== Ee ? Ee : 0) >= this.pickSeq && this.endPick();
        const De = !Ue || !re || ee.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ee.baf2QuestName,
          rows: Re,
          reward: ee.baf2QuestReward,
          goal: ee.baf2QuestGoal,
          pulse: this.view.pulse + (me || Ze ? 1 : 0),
          itemNames: Me,
          side: ie && {
            name: [ie[0], ie[1]],
            row: {
              ...qf(ie[2], "side"),
              current: de
            },
            goal: null !== (Ne = ie[3]) && void 0 !== Ne ? Ne : null
          },
          sideCameUpAt: Ie ? Date.now() : this.view.sideCameUpAt,
          tier: ee.baf2QuestTier,
          core: ee.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Qe = ee.baf2QuestAlso) && void 0 !== Qe ? Qe : [],
          depth: null !== (Fe = ee.baf2QuestDepth) && void 0 !== Fe ? Fe : null,
          tutorial: null !== (ge = this.pickedTutorial) && void 0 !== ge ? ge : this.serverTutorial,
          tutorialKnown: !0
        }, this.cU(), me && this.scheduleClear(), De && this.requestBook()
      }
      setTutorial(ee) {
        return this.endPick(), this.pickedTutorial = ee, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.cU()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: ee
        }, this.cU(), this.pickSeq
      }
      onPlayerY(ee) {
        const Me = Math.floor(ee);
        Me !== this.playerY && (this.playerY = Me, this.view.depth && Jf.i.cU(Gf, Me))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ee) {
        this.view = {
          ...this.view,
          chapters: ee.baf2BookChapters
        }, this.cU()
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
          }, this.cU()
        }), 2400)
      }
      cU() {
        Jf.i.cU(lf, this.view, !0)
      }
    }

    function Lf(ee, Me) {
      return ee.sideCameUpAt > 0 && Me - ee.sideCameUpAt < 2400
    }

    function Cf(ee) {
      return (null === ee.name || Wf(ee)) && null === ee.side && null !== ee.chapters
    }

    function Wf(ee) {
      var Me;
      return "quest_forgeOngoing" === (null === (Me = ee.name) || void 0 === Me ? void 0 : Me[0])
    }

    function Yf(ee) {
      return ee.filter((ee => !Vf.has(ee.key)))
    }

    function Tf(ee) {
      return ee.key.startsWith("stepCraft")
    }

    function xf(ee, Me) {
      const Pe = new Set,
        Be = ee.side ? [...ee.rows, ee.side.row] : ee.rows;
      for (const Ee of Be)
        if (!Ee.done) {
          !Ee.item || Me && !Tf(Ee) || Pe.add(Ee.item);
          for (const [ee, Me, Be] of null !== (fe = Ee.chips) && void 0 !== fe ? fe : []) {
            var fe;
            Me < Be && Pe.add(ee)
          }
        } return Pe
    }

    function Hf(ee) {
      const Me = ee.findIndex((ee => !ee.done && !ee.away));
      return Me >= 0 ? Me : ee.findIndex((ee => !ee.done))
    }

    function qf(ee, Me) {
      let [Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke] = ee;
      return {
        id: Me,
        key: Pe,
        params: Be,
        item: fe,
        amount: Ee,
        total: Ne,
        done: Qe,
        chips: null !== Fe && void 0 !== Fe ? Fe : null,
        current: !1,
        away: !0 === ge,
        madeFor: null !== Ue && void 0 !== Ue ? Ue : [],
        also: null !== Ke && void 0 !== Ke ? Ke : [],
        justFinished: !1
      }
    }
    const zf = "baf2QuestItems",
      pf = new Set;
    let jf = new Set,
      sf = null;

    function hf(ee) {
      const Me = Xe(ee.tutorial),
        Pe = Me ? xf(ee, !0) : pf;
      "inventory" === uf.d.get("openInGameMenuName") ? (sf = null, (0, Xf.B)(Pe)) : sf = Pe;
      const Be = Me ? xf(ee, !1) : pf;
      (0, wf.c)(Be, jf) || (jf = Be, Jf.i.cU(zf, jf))
    }

    function tf() {
      return (0, of.b)(zf, (() => jf))
    }
    var eE = Pe(41036);
    const ME = [{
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

    function PE(ee, Me) {
      return [`Deposit Seed (${ee})`, {
        item: NP[`${ee} Deposit`],
        amount: Me
      }]
    }
    const BE = Object.fromEntries([PE("Coal", 8), PE("Iron", 8), PE("Copper", 8), PE("Gold", 6), PE("Voltite", 4), PE("Uranium", 4)]),
      fE = "Relay Coil",
      EE = new Map;

    function NE(ee) {
      let Me = EE.get(ee);
      if (!Me) {
        const Pe = Math.max(1, ee);
        Me = ME.filter((ee => {
          var Me;
          return Pe >= ee.fromTier && Pe <= (null !== (Me = ee.untilTier) && void 0 !== Me ? Me : 1 / 0)
        })).map((ee => ee.later && Pe >= ee.later.tier ? {
          ...ee,
          weight: ee.later.weight
        } : ee)), EE.set(ee, Me)
      }
      return Me
    }

    function QE(ee) {
      return NE(ee).some((ee => {
        let {
          item: Me
        } = ee;
        return Me === fE
      }))
    }

    function FE(ee) {
      return ee.startsWith("Deposit Seed (")
    }

    function gE(ee, Me) {
      const Pe = NE(ee);
      return Me ? Pe.filter((ee => Me(ee.item))) : Pe
    }

    function UE(ee) {
      return ee.reduce(((ee, Me) => ee + Me.weight), 0)
    }

    function KE(ee, Me) {
      const Pe = gE(ee, Me),
        Be = UE(Pe);
      return Pe.map((ee => ({
        find: ee,
        chance: ee.weight / Be
      })))
    }
    const kE = 6e4,
      iE = new Intl.NumberFormat("en-US");

    function dE(ee, Me) {
      const Pe = ee >= 10 ? Math.round(ee) : Math.round(10 * ee) / 10;
      return 0 === Pe ? "0" : `${Me}${iE.format(Pe)}`
    }

    function mE(ee) {
      return ee < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? iE.format(ee) : ee < 1e6 ? `${ee<1e5?Math.floor(ee/100)/10:Math.floor(ee/1e3)}k` : Math.floor(ee / 1e5) / 10 + "M"
    }

    function OE(ee) {
      return ee < 0 ? "\u2212" + -ee : String(ee)
    }

    function RE(ee, Me) {
      const Pe = Math.max(1, Math.round(Me));
      if (Pe < 60) return ee("buildAFactory2Game:durationSeconds", {
        seconds: String(Pe)
      });
      const Be = Math.round(Pe / 60);
      if (Be < 60) return ee("buildAFactory2Game:durationMinutes", {
        minutes: String(Be)
      });
      const fe = String(Math.floor(Be / 60));
      return Be % 60 === 0 ? ee("buildAFactory2Game:durationWholeHours", {
        hours: fe
      }) : ee("buildAFactory2Game:durationHours", {
        hours: fe,
        minutes: String(Be % 60)
      })
    }
    var uE = Pe(41041),
      ZE = Pe(1456);

    function SE(ee, Me) {
      return null !== ee && ee > Me + 1
    }

    function rE(ee) {
      const Me = 100 * ee;
      return String(Me <= 0 || Me >= 1 ? Math.round(Me) : Math.max(.1, Math.round(10 * Me) / 10))
    }

    function IE(ee) {
      let {
        item: Me,
        amount: Pe
      } = ee;
      return (0, ZE.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), Pe > 1 && (0, ZE.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Pe]
        })]
      })
    }

    function DE(ee) {
      let {
        label: Me,
        names: Pe
      } = ee;
      const [fe, Ee] = (0, Be.useState)(!1), Ne = Pe.join(" / ");
      return (0, ZE.jsxs)(ZE.Fragment, {
        children: [(0, ZE.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Ne,
          "aria-expanded": fe,
          onClick: () => {
            Ee(!fe)
          },
          children: Me
        }), fe && (0, ZE.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Ne
        })]
      })
    }

    function bE(ee) {
      let {
        tier: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), {
        key: Be,
        params: fe
      } = ie(Me, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Ee = Pe(`buildAFactory2Game:${Be}`, fe);
      return (0, ZE.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, ZE.jsx)(nf.c, {
          name: "lock"
        }), Ee]
      })
    }
    const vE = (0, Be.createContext)(null);

    function nE() {
      const {
        t: ee
      } = (0, vf.A)(), Me = (0, Be.useContext)(vE);
      return (0, Be.useEffect)((() => null === Me || void 0 === Me ? void 0 : Me()), [Me]), (0, ZE.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ee("buildAFactory2Game:recipeForQuest"),
        "aria-label": ee("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function AE(ee) {
      let {
        title: Me,
        count: Pe,
        children: fe,
        startOpen: Ee = !0
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), [Qe, Fe] = (0, Be.useState)((() => Ee && !(0, uE.e)())), [ge, Ue] = (0, Be.useState)(0), Ke = (0, Be.useCallback)((() => (Ue((ee => ee + 1)), () => {
        Ue((ee => ee - 1))
      })), []);
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2Recipes", {
          Open: Qe
        }),
        children: [(0, ZE.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Fe(!Qe)
          },
          "aria-expanded": Qe,
          children: [Ne("buildAFactory2Game:recipesToggle", {
            title: Me,
            count: String(Pe)
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Qe ? "\u25be" : "\u25b8"
          })]
        }), Qe && (0, ZE.jsxs)(vE.Provider, {
          value: Ke,
          children: [(0, ZE.jsx)("ul", {
            className: "Baf2RecipeList",
            children: fe
          }), ge > 0 && (0, ZE.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, ZE.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Ne("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const aE = "buildAFactory2Game:",
      oE = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const wE = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      JE = {
        "Uranium Grit": Ee,
        "Raw Uranium": Ee
      };

    function XE(ee) {
      var Me;
      return null !== (Me = JE[ee]) && void 0 !== Me ? Me : Math.max(je(ee), wE[ee] ? je(wE[ee]) : 1, function(ee) {
        const Me = fe.findIndex((Me => Me.cost.some((Me => Me.item === ee))));
        return Me > Ee ? Me : 1
      }(ee))
    }

    function lE(ee, Me) {
      return GE(Me) ? XE(Me) : function(ee) {
        if (oE.has(ee)) return 1;
        const Me = fe.findIndex((Me => Me.newDeposits.some((Me => {
          let {
            block: Pe
          } = Me;
          return Pe === ee
        }))));
        return Me < 0 ? 1 : Me + 1
      }(ee)
    }

    function GE(ee) {
      return ee in JE || Ke(XE(ee)) > 0
    }

    function VE(ee, Me) {
      return sM(ee, {
        coupled: !1,
        taught: null,
        atomic: Qe() && Me >= 11
      }).recipes
    }

    function yE(ee, Me) {
      const Pe = ke(ee, Me, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ke(ee) > 0);
      return "open" === Pe || "locked" === Pe
    }

    function LE(ee, Me) {
      return ee.map(((ee, Pe) => ({
        value: ee,
        idx: Pe,
        tier: Me(ee)
      }))).sort(((ee, Me) => ee.tier - Me.tier || ee.idx - Me.idx)).map((ee => {
        let {
          value: Me
        } = ee;
        return Me
      }))
    }

    function CE(ee, Me, Pe) {
      const Be = ke(ee, Me);
      if ("hidden" === Be || "open" === Be) return null;
      if ("teaser" === Be) return {
        tag: {
          translationKey: `${aE}${Pe?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${aE}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const fe = ie(ee, {
          tier: Pe ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Ee = ie(ee, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${aE}${fe.key}`,
          params: fe.params
        },
        reason: {
          translationKey: `${aE}${Ee.key}`,
          params: Ee.params
        }
      }
    }

    function WE(ee) {
      return !FE(ee)
    }

    function YE(ee) {
      let {
        seconds: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)();
      return (0, ZE.jsx)(AE, {
        title: Pe("buildAFactory2Game:recipesCuts", {
          seconds: Me
        }),
        count: 1,
        children: (0, ZE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, ZE.jsx)(IE, {
            item: "Maple Sapling",
            amount: 1
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ZE.jsx)(IE, {
            item: "Maple Log",
            amount: 1
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipeName",
            children: Pe("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function TE(ee) {
      let {
        fertilised: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)();
      return (0, ZE.jsxs)(AE, {
        title: Pe("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, ZE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, ZE.jsx)(IE, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ZE.jsx)(IE, {
            item: "Wheat",
            amount: 1
          }), (0, ZE.jsx)(IE, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipeName",
            children: Pe("buildAFactory2Game:recipeField")
          })]
        }), (0, ZE.jsxs)("li", {
          className: rf()("Baf2Recipe", {
            InUse: Me
          }),
          children: [(0, ZE.jsx)(IE, {
            item: "Fertiliser",
            amount: 1
          }), (0, ZE.jsx)("span", {
            className: "Baf2RecipeName",
            children: Pe("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function xE(ee) {
      let {
        tier: Me,
        seconds: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = function(ee) {
        return ee >= 5 ? IM : rM
      }(Me);
      return (0, ZE.jsx)(AE, {
        title: Be("buildAFactory2Game:recipesBringsUp", {
          seconds: Pe
        }),
        count: fe.length,
        children: fe.map((ee => {
          let {
            item: Me,
            chance: Pe
          } = ee;
          return (0, ZE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, ZE.jsx)(IE, {
              item: Me,
              amount: 1
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Be, Me)
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Be("buildAFactory2Game:recipeChance", {
                percent: rE(Pe)
              })
            })]
          }, Me)
        }))
      })
    }

    function HE(ee) {
      let {
        tier: Me,
        seconds: Pe,
        noSeeds: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = tf(), Ne = KE(Me, Be ? WE : void 0), Qe = Be && KE(Me).length > Ne.length, Fe = QE(Me);
      return (0, ZE.jsxs)(AE, {
        title: fe("buildAFactory2Game:recipesRecycles", {
          seconds: Pe
        }),
        count: Ne.length,
        children: [Ne.map((ee => {
          let {
            find: Me,
            chance: Pe
          } = ee;
          return (0, ZE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [Ee.has(Me.item) && (0, ZE.jsx)(nE, {}), (0, ZE.jsx)(IE, {
              item: Me.item,
              amount: Me.amount
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(fe, Me.item)
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: fe("buildAFactory2Game:recipeChance", {
                percent: rE(Pe)
              })
            })]
          }, Me.item)
        })), Qe && (0, ZE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ZE.jsx)("span", {
            className: "Baf2RecipeName",
            children: fe("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Fe && (0, ZE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ZE.jsx)("span", {
            className: "Baf2RecipeName",
            children: fe("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function qE(ee) {
      let {
        tier: Me,
        seconds: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = Object.entries(BE).filter((ee => {
        let [, {
          item: Pe
        }] = ee;
        return yE(XE(Pe), Me, GE(Pe))
      }));
      return (0, ZE.jsx)(AE, {
        title: Be("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Pe
        }),
        count: fe.length,
        children: fe.map((ee => {
          let [Me, {
            item: Pe,
            amount: fe
          }] = ee;
          return (0, ZE.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, ZE.jsx)(IE, {
              item: Me,
              amount: 1
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ZE.jsx)(IE, {
              item: Pe,
              amount: fe
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Be, Pe)
            })]
          }, Me)
        }))
      })
    }

    function zE(ee) {
      let {
        tier: Me,
        seconds: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = tf(), Ee = LE(Object.entries(NP).filter((ee => {
        let [Pe, Be] = ee;
        return yE(lE(Pe, Be), Me, GE(Be))
      })), (ee => {
        let [Me, Pe] = ee;
        return lE(Me, Pe)
      }));
      return (0, ZE.jsx)(AE, {
        title: Be("buildAFactory2Game:recipesDigs", {
          seconds: Pe
        }),
        count: Ee.length,
        children: Ee.map((ee => {
          let [Pe, Ee] = ee;
          const Ne = lE(Pe, Ee),
            Qe = Ne > Me ? Ne : null,
            Fe = QP[Pe],
            ge = null === Qe && fe.has(Ee);
          return (0, ZE.jsxs)("li", {
            className: rf()("Baf2Recipe", {
              Locked: null !== Qe,
              Far: SE(Qe, Me)
            }),
            children: [ge && (0, ZE.jsx)(nE, {}), (0, ZE.jsx)(IE, {
              item: Pe,
              amount: 1
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ZE.jsx)(IE, {
              item: Ee,
              amount: 1
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Be, Ee)
            }), void 0 !== Fe && (0, ZE.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Be("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Fe)
              })
            }), null !== Qe && (0, ZE.jsx)(bE, {
              tier: Qe
            })]
          }, Pe)
        }))
      })
    }

    function pE(ee) {
      var Me;
      let {
        def: Pe,
        seconds: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)();
      return (0, ZE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ZE.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (Me = Pe.fuels) && void 0 !== Me ? Me : []).map((ee => (0, ZE.jsx)(IE, {
            item: ee,
            amount: 1
          }, ee))), (0, ZE.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, ZE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ZE.jsx)(nf.c, {
              name: "bolt"
            }), fe("buildAFactory2Game:recipePower", {
              power: se(Pe.powerMade),
              seconds: Be
            })]
          })]
        })
      })
    }

    function cE(ee) {
      let {
        def: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)();
      return (0, ZE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ZE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ZE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ZE.jsx)(nf.c, {
              name: "bolt"
            }), Pe("buildAFactory2Game:recipeMixer", {
              cryo: dE((0, he.O)(Me, Me.cryoMade), "")
            })]
          })
        })
      })
    }

    function jE(ee) {
      let {
        def: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)();
      return (0, ZE.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, ZE.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, ZE.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, ZE.jsx)(nf.c, {
              name: "bolt"
            }), Pe("buildAFactory2Game:recipeCondenser", {
              power: dE((0, he.O)(Me, Me.powerPerOp), ""),
              water: dE((0, he.O)(Me, Me.fluidMade), "")
            })]
          })
        })
      })
    }

    function sE(ee) {
      let {
        kind: Me,
        def: Pe,
        input: Be,
        tier: fe,
        noSeeds: Ee = !1
      } = ee;
      const Ne = String(Pe.opMs / 1e3);
      return PP(Pe) ? (0, ZE.jsx)(YE, {
        seconds: Ne
      }) : Pe.field ? (0, ZE.jsx)(TE, {
        fertilised: null !== Be
      }) : Pe.table ? (0, ZE.jsx)(xE, {
        tier: fe,
        seconds: Ne
      }) : Pe.recycles ? (0, ZE.jsxs)(ZE.Fragment, {
        children: [(0, ZE.jsx)(HE, {
          tier: fe,
          seconds: Ne,
          noSeeds: Ee
        }), (0, ZE.jsx)(qE, {
          tier: fe,
          seconds: Ne
        })]
      }) : MP(Pe) ? (0, ZE.jsx)(zE, {
        tier: fe,
        seconds: Ne
      }) : void 0 !== Pe.fluidMade ? (0, ZE.jsx)(jE, {
        def: Pe
      }) : void 0 !== Pe.cryoMade ? (0, ZE.jsx)(cE, {
        def: Pe
      }) : void 0 !== Pe.powerMade ? (0, ZE.jsx)(pE, {
        def: Pe,
        seconds: Ne
      }) : (0, ZE.jsx)(hE, {
        kind: Me,
        input: Be,
        tier: fe,
        seconds: Ne
      })
    }

    function hE(ee) {
      let {
        kind: Me,
        input: Pe,
        tier: Be,
        seconds: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), Ne = tf(), Qe = LE(function(ee) {
        const Me = new Map;
        for (const fe of ee) {
          var Pe, Be;
          const ee = [fe.output, fe.outputAmount, fe.inputAmount, null === (Pe = fe.bonus) || void 0 === Pe ? void 0 : Pe.item, null === (Be = fe.bonus) || void 0 === Be ? void 0 : Be.chance].join("|"),
            Ee = Me.get(ee);
          Ee ? Ee.inputs.push(fe.input) : Me.set(ee, {
            inputs: [fe.input],
            inputAmount: fe.inputAmount,
            output: fe.output,
            outputAmount: fe.outputAmount,
            bonus: fe.bonus
          })
        }
        return [...Me.values()]
      }(VE(Me, Be).filter(UP)), (ee => XE(ee.output))).filter((ee => yE(XE(ee.output), Be, GE(ee.output))));
      return (0, ZE.jsx)(AE, {
        title: Ee("buildAFactory2Game:recipesEach", {
          seconds: fe
        }),
        count: Qe.length,
        children: Qe.map((ee => {
          const Me = null !== Pe && ee.inputs.includes(Pe),
            fe = ee.inputs.length > 3 ? [Me ? Pe : ee.inputs[0]] : ee.inputs,
            Qe = XE(ee.output) > Be ? XE(ee.output) : null,
            Fe = null === Qe && Ne.has(ee.output);
          return (0, ZE.jsxs)("li", {
            className: rf()("Baf2Recipe", {
              InUse: Me,
              Locked: null !== Qe,
              Far: SE(Qe, Be)
            }),
            children: [Fe && (0, ZE.jsx)(nE, {}), fe.map(((Me, Pe) => (0, ZE.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Pe > 0 && (0, ZE.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, ZE.jsx)(IE, {
                item: Me,
                amount: ee.inputAmount
              })]
            }, Me))), fe.length < ee.inputs.length && (0, ZE.jsx)(DE, {
              label: Ee("buildAFactory2Game:recipeMore", {
                count: String(ee.inputs.length - fe.length)
              }),
              names: ee.inputs.filter((ee => !fe.includes(ee))).map((ee => (0, eE.c)(Ee, ee)))
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, ZE.jsx)(IE, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Ee, ee.output)
            }), ee.bonus && (0, ZE.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Ee("buildAFactory2Game:recipeBonus", {
                percent: rE(ee.bonus.chance)
              }), (0, ZE.jsx)(IE, {
                item: ee.bonus.item,
                amount: 1
              })]
            }), null !== Qe && (0, ZE.jsx)(bE, {
              tier: Qe
            })]
          }, `${ee.output}|${ee.inputs[0]}`)
        }))
      })
    }

    function tE(ee) {
      let {
        taught: Me,
        tier: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = tf(), Ee = LE(Object.values(cM), (ee => ee.tier)).filter((ee => yE(ee.tier, Pe)));
      return (0, ZE.jsx)(AE, {
        title: Be("buildAFactory2Game:benchCanMake"),
        count: Ee.length,
        startOpen: !1,
        children: Ee.map((ee => {
          const Ee = ee.tier > Pe,
            Ne = !Ee && fe.has(ee.output);
          return (0, ZE.jsxs)("li", {
            className: rf()("Baf2Recipe", {
              InUse: ee.output === Me,
              Locked: Ee,
              Far: SE(Ee ? ee.tier : null, Pe)
            }),
            children: [Ne && (0, ZE.jsx)(nE, {}), (0, ZE.jsx)(IE, {
              item: ee.output,
              amount: ee.outputAmount
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Be, ee.output)
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ee.inputs.map((ee => (0, ZE.jsx)(IE, {
              item: ee.item,
              amount: ee.amount
            }, ee.item))), Ee && (0, ZE.jsx)(bE, {
              tier: ee.tier
            })]
          }, ee.output)
        }))
      })
    }
    var eN, MN, PN, BN, fN;
    const EN = lM.Generator,
      NN = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      QN = 1e3 * (null !== (eN = EN.powerMade) && void 0 !== eN ? eN : 0) / EN.opMs,
      FN = Math.min(...(null !== (MN = EN.fuels) && void 0 !== MN ? MN : []).map((ee => EP[ee]))) / 1e3,
      gN = lM["Volt Engine"],
      UN = 1e3 * (null !== (PN = gN.powerMade) && void 0 !== PN ? PN : 0) / gN.opMs,
      KN = EP[null !== (BN = null === (fN = gN.fuels) || void 0 === fN ? void 0 : fN[0]) && void 0 !== BN ? BN : ""] / 1e3;

    function kN(ee) {
      let {
        item: Me,
        label: Pe,
        value: Be,
        note: fe,
        dim: Ee
      } = ee;
      return (0, ZE.jsxs)("li", {
        className: rf()("Baf2PowerRow", {
          Dim: Ee
        }),
        children: [(0, ZE.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, ZE.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, ZE.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Pe
          }), fe && (0, ZE.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: fe
          })]
        }), (0, ZE.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Be
        })]
      })
    }

    function iN(ee, Me, Pe, Be) {
      var fe;
      const Ee = void 0 === Be ? lM[ee] : function(ee, Me) {
          if (null === Me) return ee;
          let Pe = ze.get(Me);
          return Pe || (Pe = {
            ...ee,
            powerPerOp: qe(ee, Me),
            farmMob: Me
          }, ze.set(Me, Pe)), Pe
        }(lM[ee], Be),
        Ne = Me && Ee.couplable ? TM(Ee, Pe) : Ee;
      return 1e3 * (null !== (fe = Ne.powerPerOp) && void 0 !== fe ? fe : 0) / Ne.opMs
    }

    function dN(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe, Fe;
      let {
        message: ge
      } = ee;
      const {
        t: Ue
      } = (0, vf.A)(), Ke = (ee, Me) => Ue("buildAFactory2Game:powerPerSecond", {
        rate: dE(ee, Me)
      }), [ke, ie] = ge.baf2PowerGenerators, de = ge.baf2PowerGeneratorFuel, me = ge.baf2PowerSunPanels, Oe = null !== (Me = ge.baf2PowerSunShare) && void 0 !== Me ? Me : 1, Re = ge.baf2PowerVaults, ue = ge.baf2PowerUsers, [Ze, Se] = null !== (Pe = ge.baf2PowerEngines) && void 0 !== Pe ? Pe : [0, 0], re = null !== (Be = ge.baf2PowerEngineCells) && void 0 !== Be ? Be : 0, Ie = null !== (fe = ge.baf2PowerPads) && void 0 !== fe ? fe : 0, De = null !== (Ee = ge.baf2PowerCharge) && void 0 !== Ee ? Ee : 0, [be, ve] = null !== (Ne = ge.baf2PowerReactors) && void 0 !== Ne ? Ne : [0, 0], [ne, Ae] = null !== (Qe = ge.baf2PowerBatteries) && void 0 !== Qe ? Qe : [0, 0];
      let ae = Ue("buildAFactory2Game:powerEngineCells", {
        amount: String(re)
      });
      re > 0 && Se > 0 && (ae = Ue("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(re),
        time: RE(Ue, re * KN / Se)
      }));
      let oe = Ue("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(de)
      });
      de > 0 && ie > 0 && (oe = Ue("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(de),
        time: RE(Ue, de * FN / ie)
      }));
      const we = ke + Ze + me + be;
      return (0, ZE.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, ZE.jsxs)("section", {
          children: [(0, ZE.jsxs)("h3", {
            children: [Ue("buildAFactory2Game:powerMaking"), (0, ZE.jsx)("span", {
              children: Ke(ge.baf2PowerMadePerS, "+")
            })]
          }), (0, ZE.jsxs)("ul", {
            children: [0 === we && (0, ZE.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ue("buildAFactory2Game:powerNoMakers")
            }), ke > 0 && (0, ZE.jsx)(kN, {
              item: "Generator",
              label: `${(0,eE.c)(Ue,"Generator")} \xd7${ke}`,
              note: `${Ue("buildAFactory2Game:powerRunning",{amount:String(ie)})} \xb7 ${oe}`,
              value: Ke(ie * QN, "+"),
              dim: 0 === ie
            }), Ze > 0 && (0, ZE.jsx)(kN, {
              item: "Volt Engine",
              label: `${(0,eE.c)(Ue,"Volt Engine")} \xd7${Ze}`,
              note: `${Ue("buildAFactory2Game:powerRunning",{amount:String(Se)})} \xb7 ${ae}`,
              value: Ke(Se * UN, "+"),
              dim: 0 === Se
            }), me > 0 && (0, ZE.jsx)(kN, {
              item: "Solar Panel",
              label: `${(0,eE.c)(Ue,"Solar Panel")} \xd7${me}`,
              note: Ue(Oe < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Ke(4 * me * Oe, "+")
            }), be > 0 && (0, ZE.jsx)(kN, {
              item: "Reactor Frame",
              label: `${Ue("buildAFactory2Game:powerReactors")} \xd7${be}`,
              note: Ue("buildAFactory2Game:powerRunning", {
                amount: String(ve)
              }),
              value: Ke(null !== (Fe = ge.baf2PowerReactorPerS) && void 0 !== Fe ? Fe : 0, "+"),
              dim: 0 === ve
            })]
          })]
        }), (0, ZE.jsxs)("section", {
          children: [(0, ZE.jsxs)("h3", {
            children: [Ue("buildAFactory2Game:powerStorage"), (0, ZE.jsx)("span", {
              children: se(ge.baf2PowerCap)
            })]
          }), (Re > 0 || ne > 0) && (0, ZE.jsxs)("ul", {
            children: [Re > 0 && (0, ZE.jsx)(kN, {
              item: "Charge Vault",
              label: `${(0,eE.c)(Ue,"Charge Vault")} \xd7${Re}`,
              value: `+${se(8e3*Re)}`
            }), ne > 0 && (0, ZE.jsx)(kN, {
              item: "Battery Cell",
              label: `${Ue("buildAFactory2Game:powerBatteries")} \xd7${ne}`,
              value: `+${se(Ae)}`
            })]
          })]
        }), (0, ZE.jsxs)("section", {
          children: [(0, ZE.jsxs)("h3", {
            children: [Ue("buildAFactory2Game:powerUsing"), (0, ZE.jsx)("span", {
              children: Ke(ge.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, ZE.jsxs)("ul", {
            children: [0 === ue.length && 0 === Ie && 0 === De && (0, ZE.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Ue("buildAFactory2Game:powerNoUsers")
            }), ue.map((ee => {
              let [Me, Pe, Be, fe, Ee = 1, Ne] = ee, Qe = Pe ? Ue(NN[Ee - 1], {
                name: (0, eE.c)(Ue, Me)
              }) : (0, eE.c)(Ue, Me);
              return void 0 !== Ne && (Qe = Ue("buildAFactory2Game:powerFarmName", {
                name: Qe,
                mob: Ue(Te(Ne))
              })), (0, ZE.jsx)(kN, {
                item: Me,
                label: `${Qe} \xd7${Be}`,
                note: Ue("buildAFactory2Game:powerRunning", {
                  amount: String(fe)
                }),
                value: fe > 0 ? Ke(fe * iN(Me, Pe, Ee, Ne), "\u2212") : Ue("buildAFactory2Game:powerIdle"),
                dim: 0 === fe
              }, `${Me}|${Pe}|${Ee}|${Ne}`)
            })), Ie > 0 && (0, ZE.jsx)(kN, {
              item: "Charging Pad",
              label: `${(0,eE.c)(Ue,"Charging Pad")} \xd7${Ie}`,
              value: Ue("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), De > 0 && (0, ZE.jsx)(kN, {
              item: "Homestead Core",
              label: Ue("buildAFactory2Game:powerCharge"),
              value: Ke(De, "\u2212")
            }), ge.baf2PowerStarved > 0 && (0, ZE.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, ZE.jsx)(nf.c, {
                name: "triangle-exclamation"
              }), Ue("buildAFactory2Game:powerStarved", {
                amount: String(ge.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var mN = Pe(5522),
      ON = Pe(1702);
    class RN {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(ee) {
        this.message = ee;
        for (const Me of this.listeners) Me()
      }
      get() {
        return this.message
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }
    class uN extends RN {}

    function ZN(ee, Me) {
      const Pe = () => {
          const Pe = ee.get();
          if (!Pe || !Me) return Pe;
          const [Be, fe, Ee] = Pe.baf2PowerAt;
          return Be === Me[0] && fe === Me[1] && Ee === Me[2] ? Pe : null
        },
        [fe, Ee] = (0, Be.useState)(Pe);
      return (0, Be.useEffect)((() => (Ee(Pe()), ee.subscribe((() => {
        Ee(Pe())
      })))), [ee, ...null !== Me && void 0 !== Me ? Me : []]), fe
    }

    function SN(ee) {
      return {
        stored: ee.baf2PowerStored,
        cap: ee.baf2PowerCap,
        madePerS: ee.baf2PowerMadePerS,
        usedPerS: ee.baf2PowerUsedPerS
      }
    }

    function rN(ee) {
      let {
        stored: Me,
        cap: Pe
      } = ee;
      return (0, ZE.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, ZE.jsx)("div", {
          style: {
            width: `${Math.min(100,100*Me/Math.max(1,Pe))}%`
          }
        })
      })
    }

    function IN(ee) {
      let {
        figures: Me,
        labelled: Pe = !1
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = Me.madePerS - Me.usedPerS, {
        text: Ee,
        draining: Ne
      } = function(ee, Me) {
        let {
          stored: Pe,
          cap: Be,
          madePerS: fe,
          usedPerS: Ee
        } = Me;
        const Ne = fe - Ee;
        return Pe >= Be ? {
          text: ee("buildAFactory2Game:powerFull"),
          draining: !1
        } : Ne > .05 ? {
          text: ee("buildAFactory2Game:powerFullIn", {
            time: RE(ee, (Be - Pe) / Ne)
          }),
          draining: !1
        } : Ne < -.05 ? {
          text: ee("buildAFactory2Game:powerEmptyIn", {
            time: RE(ee, Pe / -Ne)
          }),
          draining: !0
        } : {
          text: ee("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Be, Me);
      return (0, ZE.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, ZE.jsx)(rN, {
          stored: Me.stored,
          cap: Me.cap
        }), (0, ZE.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, ZE.jsx)("span", {
            children: Be(Pe ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: se(Me.stored),
              cap: se(Me.cap)
            })
          }), (0, ZE.jsxs)("span", {
            className: rf()("Baf2PowerNet", {
              Draining: Ne
            }),
            children: [Be("buildAFactory2Game:powerPerSecond", {
              rate: dE(Math.abs(fe), fe < 0 ? "\u2212" : "+")
            }), " \xb7 ", Ee]
          })]
        })]
      })
    }

    function DN(ee) {
      let {
        stored: Me,
        cap: Pe,
        rates: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)();
      return Be ? (0, ZE.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, ZE.jsx)(IN, {
          figures: {
            stored: Me,
            cap: Pe,
            madePerS: Be[0],
            usedPerS: Be[1]
          },
          labelled: !0
        })
      }) : (0, ZE.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, ZE.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, ZE.jsx)(rN, {
            stored: Me,
            cap: Pe
          }), (0, ZE.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, ZE.jsx)("span", {
              children: fe("buildAFactory2Game:powerStoredLabelled", {
                stored: se(Me),
                cap: se(Pe)
              })
            })
          })]
        })
      })
    }

    function bN(ee) {
      let {
        store: Me,
        close: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = ZN(Me);
      return (0, ZE.jsx)(mN.c, {
        close: Pe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Be("buildAFactory2Game:powerTitle")
              }), (0, ZE.jsx)("p", {
                children: Be("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, ZE.jsx)(ON.n, {
              onClick: Pe
            })]
          }), fe && (0, ZE.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, ZE.jsx)(IN, {
              figures: SN(fe)
            }), (0, ZE.jsx)(dN, {
              message: fe
            })]
          })]
        })
      })
    }

    function vN(ee) {
      var Me;
      let {
        kind: Pe,
        def: fe,
        jB: Ee,
        power: Ne,
        stored: Qe,
        cap: Fe
      } = ee;
      const {
        t: ge
      } = (0, vf.A)(), Ue = ZN(Ne, Ee), [Ke, ke] = (0, Be.useState)(!1);
      return (0, ZE.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, ZE.jsx)(sE, {
          kind: Pe,
          def: fe,
          input: null,
          tier: null !== (Me = null === Ue || void 0 === Ue ? void 0 : Ue.baf2PowerTier) && void 0 !== Me ? Me : 1
        }), (0, ZE.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: ge("buildAFactory2Game:powerTitle")
        }), Ue && (0, ZE.jsx)(IN, {
          figures: SN(Ue)
        }), !Ue && (0, ZE.jsx)(DN, {
          stored: Qe,
          cap: Fe,
          rates: null
        }), Ue && (0, ZE.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            ke(!Ke)
          },
          "aria-expanded": Ke,
          children: ge(Ke ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Ue && Ke && (0, ZE.jsx)(dN, {
          message: Ue
        })]
      })
    }
    const nN = 2500,
      AN = 17500,
      aN = `${re} `;
    const oN = ["plan", "throttle"];

    function wN(ee) {
      if (ee.startsWith(`${nM} `)) return ee.slice(0, ee.lastIndexOf(" "));
      const Me = ee.split(" ");
      return Me[0] === UM && oN.includes(Me[4]) ? Me.slice(0, 5).join(" ") : null
    }
    class JN {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = ee, this.now = Me, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.TQe = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = Me()
      }
      enqueue(ee) {
        this.queue(ee, this.nextTicket());
        const Me = this.TQe + this.pending.length;
        return this.flush(), Me
      }
      track(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Pe = this.nextTicket();
        if (!Me.urgent) return this.queue(ee, Pe), this.flush(), Pe;
        const {
          supersedes: Be
        } = Me;
        for (let Ee = this.pending.length - 1; Ee >= this.urgent; Ee--) {
          const Me = this.pending[Ee];
          (Me.command === ee || null !== Be && void 0 !== Be && Be(Me.command)) && (this.pending.splice(Ee, 1), this.markLeft(Me.tickets))
        }
        const fe = this.pending.findIndex((Me => {
          let {
            command: Pe
          } = Me;
          return Pe === ee
        }));
        return -1 !== fe ? this.pending[fe].tickets.push(Pe) : (this.pending.splice(this.urgent, 0, {
          command: ee,
          tickets: [Pe]
        }), this.urgent += 1), this.flush(), Pe
      }
      leftAt(ee) {
        const Me = this.leftTimes.get(ee);
        return void 0 !== Me ? Me : this.pending.some((Me => {
          let {
            tickets: Pe
          } = Me;
          return Pe.includes(ee)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let ee = !0;
        return () => {
          ee && (ee = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(ee) {
        var Me;
        return (null === (Me = this.pending.at(-1)) || void 0 === Me ? void 0 : Me.command) === ee
      }
      sent() {
        return this.TQe
      }
      clear() {
        for (const {
            tickets: ee
          }
          of this.pending) this.markLeft(ee);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(ee) {
        const Me = this.now();
        for (const Pe of ee) this.leftTimes.set(Pe, Me);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(ee, Me) {
        const Pe = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === Pe || void 0 === Pe ? void 0 : Pe.command) === ee) return void(! function(ee) {
          return ee === Ie || ee.startsWith(`${Se} `) || ee.startsWith(`${Ce} `)
        }(ee) ? Pe.tickets.push(Me) : (this.pending.pop(), this.markLeft([...Pe.tickets, Me])));
        const Be = void 0 === Pe ? null : gM(Pe.command, ee);
        if (null !== Be && void 0 !== Pe) return Pe.command = Be, void Pe.tickets.push(Me);
        const fe = wN(ee);
        if (null !== fe && void 0 !== Pe && wN(Pe.command) === fe) return Pe.command = ee, void Pe.tickets.push(Me);
        if (null !== Pe && void 0 !== Pe && Pe.command.startsWith(aN) && ee.startsWith(aN)) {
          const Be = ee.slice(aN.length);
          if (Pe.command.slice(aN.length).split(",").includes(Be)) return void Pe.tickets.push(Me);
          const fe = `${Pe.command},${Be}`;
          if (fe.length <= 119) return Pe.command = fe, void Pe.tickets.push(Me)
        }
        this.pending.push({
          command: ee,
          tickets: [Me]
        })
      }
      flush() {
        const ee = this.now();
        for (this.tokens = Math.min(5, this.tokens + (ee - this.refilledAt) / nN), this.refilledAt = ee; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.TQe += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: ee,
            tickets: Me
          } = this.pending.shift();
          this.markLeft(Me), this.send(ee)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * nN)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class XN {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new JN(ee, Me)
      }
      send(ee) {
        return this.queue.enqueue(ee)
      }
      sent() {
        return this.queue.sent()
      }
      track(ee, Me) {
        return this.queue.track(ee, Me)
      }
      leftAt(ee) {
        return this.queue.leftAt(ee)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(ee) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = Me, this.send(ee), this.islandEdits.count
      }
      syncIslandEdits(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Pe
        } = this, Be = Me - Pe.lastAtMs < AN;
        Pe.count = Be ? Math.max(Pe.count, ee) : ee
      }
      clear() {
        this.queue.clear()
      }
    }
    const lN = (0, Be.createContext)(null);

    function GN() {
      const ee = (0, Be.useContext)(lN);
      if (!ee) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return ee
    }

    function VN(ee, Me) {
      return null !== Me && void 0 !== Me ? Me : 1 === ee
    }

    function yN(ee, Me) {
      return ee.every((ee => {
        var Pe;
        let [Be, , fe] = ee;
        return !VN(fe, null === (Pe = Me.get(Be)) || void 0 === Pe ? void 0 : Pe.hU)
      }))
    }

    function LN(ee, Me, Pe) {
      if (0 === ee.size) return ee;
      const Be = new Map(ee);
      for (const [fe, Ee] of ee) {
        const ee = Me.find((ee => {
          let [Me] = ee;
          return Me === fe
        }));
        (!ee || Ee.hU === (1 === ee[2]) || Ee.atMs < Pe) && Be.delete(fe)
      }
      return Be
    }

    function CN(ee) {
      var Me;
      let {
        jB: Pe,
        input: fe,
        drops: Ee,
        seconds: Ne
      } = ee;
      const {
        t: Qe
      } = (0, vf.A)(), Fe = GN(), [ge, Ue] = (0, Be.useState)(new Map);
      (0, Be.useEffect)((() => {
        Ee && Ue((ee => LN(ee, Ee, Date.now() - AN)))
      }), [Ee]), (0, Be.useEffect)((() => {
        const ee = function(ee, Me) {
          let Pe = null;
          for (const {
              atMs: Be
            }
            of ee.values()) Pe = null === Pe ? Be : Math.min(Pe, Be);
          return null === Pe ? null : Pe + Me
        }(ge, AN);
        if (null === ee || !Ee) return;
        const Me = setTimeout((() => {
          Ue((ee => LN(ee, Ee, Date.now() - AN)))
        }), Math.max(0, ee - Date.now()) + 1);
        return () => {
          clearTimeout(Me)
        }
      }), [ge, Ee]);
      const Ke = xe(fe),
        ke = null !== Ke && null !== Ee && yN(Ee, ge),
        ie = function(ee, Me, Pe) {
          return null === ee || null === Me || yN(Me, Pe) ? 0 : Le[Ve[ee]]
        }(Ke, Ee, ge);
      return (0, ZE.jsxs)(AE, {
        title: Qe("buildAFactory2Game:farmDropsTitle", {
          seconds: Ne
        }),
        count: null !== (Me = null === Ee || void 0 === Ee ? void 0 : Ee.length) && void 0 !== Me ? Me : 0,
        children: [ie > 0 && (0, ZE.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Qe("buildAFactory2Game:farmDropsPower", {
            power: String(ie)
          })
        }), (null === Ke || !Ee) && (0, ZE.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Qe("buildAFactory2Game:farmDropsEmpty")
        }), ke && (0, ZE.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Qe("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Ke && (null === Ee || void 0 === Ee ? void 0 : Ee.map((ee => {
          var Me;
          let [Be, fe, Ee] = ee;
          const Ne = fe < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Ke = VN(Ee, null === (Me = ge.get(Be)) || void 0 === Me ? void 0 : Me.hU);
          return (0, ZE.jsxs)("li", {
            className: rf()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Ke
            }),
            children: [(0, ZE.jsx)(IE, {
              item: Be,
              amount: 1
            }), (0, ZE.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, eE.c)(Qe, Be)
            }), (0, ZE.jsx)("span", {
              className: "Baf2FarmRate",
              children: Qe(Ne, {
                amount: String(fe)
              })
            }), (0, ZE.jsx)("button", {
              type: "button",
              className: rf()("Baf2FarmToggle SmallTextBold", {
                Kept: Ke
              }),
              "aria-pressed": Ke,
              onClick: () => {
                Ue(new Map(ge).set(Be, {
                  hU: !Ke,
                  atMs: Date.now()
                })), Fe.send(function(ee, Me, Pe, Be) {
                  return `${Ce} ${ee} ${Me} ${Pe} ${Be}`
                }(Pe[0], Pe[1], Pe[2], Be))
              },
              children: Qe(Ke ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Be)
        })))]
      })
    }
    var WN;
    const YN = String(null !== (WN = lM.Synthesizer.waterPerOp) && void 0 !== WN ? WN : 0);

    function TN(ee) {
      let {
        jB: Me,
        taught: Pe
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = GN(), [Ne, Qe] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        null !== Ne && Pe === Ne && Qe(null)
      }), [Ne, Pe]);
      const Fe = null !== Ne && void 0 !== Ne ? Ne : Pe;
      let ge = fe("buildAFactory2Game:synthPick");
      return null !== Fe && (ge = fe("buildAFactory2Game:synthGrows", {
        name: (0, eE.c)(fe, Fe),
        input: (0, eE.c)(fe, DM),
        water: YN
      })), (0, ZE.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, ZE.jsx)("div", {
          className: rf()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Fe
          }),
          children: ge
        }), (0, ZE.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: bM.map(((ee, Pe) => {
            const Be = (0, eE.c)(fe, ee),
              Ne = ee === Fe;
            return (0, ZE.jsx)("li", {
              children: (0, ZE.jsx)("button", {
                type: "button",
                className: rf()("Baf2SynthTile", {
                  Selected: Ne
                }),
                title: Be,
                "aria-label": Be,
                "aria-pressed": Ne,
                onClick: () => {
                  Ne || (Qe(ee), Ee.send(`${nM} ${Me[0]} ${Me[1]} ${Me[2]} ${Pe}`))
                },
                children: (0, ZE.jsx)(Af.d, {
                  itemName: ee,
                  amount: 0
                })
              })
            }, ee)
          }))
        })]
      })
    }
    const xN = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function HN(ee) {
      let {
        kind: Me,
        tier: Pe,
        coupled: Be,
        level: fe,
        slot: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Fe = je(VM);
      if (!Be && null !== Pe && Pe < Fe) return (0, ZE.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, ZE.jsx)(nf.c, {
            name: "lock"
          })
        }), (0, ZE.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Ne("buildAFactory2Game:upgradeLocked")
        }), (0, ZE.jsx)("span", {
          className: "Baf2TierTag",
          children: Ne("buildAFactory2Game:tierTag", {
            tier: String(Fe)
          })
        })]
      });
      const ge = function(ee, Me) {
          if (Qe() && "Crusher" !== ee && null !== Me) {
            if (qN(LM, Me)) return {
              item: LM,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (qN(yM, Me)) return {
              item: yM,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: VM,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(Me, Pe),
        Ue = Ne(Be ? xN[fe - 1] : ge.emptyKey),
        Ke = null !== Pe ? function(ee, Me, Pe, Be) {
          if (!Qe() || !Pe || "Crusher" === ee || Me < 10) return null;
          const fe = je(LM);
          if (Be < 3 && fe > 1 && (2 === Be || Me >= fe)) return {
            tier: fe,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Ee = je(yM);
          if (1 === Be && Ee > 1) return {
            tier: Ee,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(Me, Pe, Be, fe) : null;
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2UpgradeSocket", {
          Fitted: Be
        }),
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Be && Ee, !Be && (0, ZE.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, ZE.jsx)(Af.d, {
              itemName: ge.item,
              amount: 0
            })
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, ZE.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Ne("buildAFactory2Game:upgradeTitle")
          }), (0, ZE.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ue
          }), Be && fe >= 2 && "Crusher" === Me && (0, ZE.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Ne("buildAFactory2Game:couplerCrusherHint")
          }), Ke && null !== Pe && Pe < Ke.tier && (0, ZE.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, ZE.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, ZE.jsx)(nf.c, {
                name: "lock"
              })
            }), Ne(Ke.lockedKey), (0, ZE.jsx)("span", {
              className: "Baf2TierTag",
              children: Ne("buildAFactory2Game:tierTag", {
                tier: String(Ke.tier)
              })
            })]
          }), Ke && null !== Pe && Pe >= Ke.tier && (0, ZE.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Ne(Ke.nextKey)
          })]
        })]
      })
    }

    function qN(ee, Me) {
      const Pe = je(ee);
      return Pe > 1 && Me >= Pe
    }
    var zN = Pe(39497);
    const pN = (0, he.O)(lM.Condenser, lM.Condenser.fluidMade),
      cN = .05;
    class jN extends RN {}

    function sN(ee) {
      return dE(ee, "")
    }

    function hN(ee, Me, Pe) {
      return ee(Me ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Pe
      })
    }

    function tN(ee, Me, Pe, Be) {
      return Pe <= cN && Be <= cN ? null : Be <= cN || Pe <= cN ? hN(ee, Me, Be <= cN ? dE(Pe, "+") : dE(Be, "\u2212")) : ee(Me ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: sN(Pe),
        used: sN(Be)
      })
    }

    function eQ(ee, Me) {
      return Math.min(100, 100 * ee / Math.max(1, Me))
    }

    function MQ(ee) {
      let {
        stored: Me,
        cap: Pe,
        netPerS: Be,
        rates: fe,
        cryo: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Qe = function(ee, Me, Pe, Be) {
        return Pe <= 0 ? ee("buildAFactory2Game:waterNoStorage") : Me >= Pe ? ee("buildAFactory2Game:powerFull") : Be > cN ? ee("buildAFactory2Game:powerFullIn", {
          time: RE(ee, (Pe - Me) / Be)
        }) : Be < -.05 ? Me <= 0 ? ee("buildAFactory2Game:waterEmpty") : ee("buildAFactory2Game:powerEmptyIn", {
          time: RE(ee, Me / -Be)
        }) : ee("buildAFactory2Game:powerSteady")
      }(Ne, Me, Pe, Be), Fe = Pe > 0 && Me < Pe && Math.abs(Be) <= cN, ge = Ne(Ee ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Ue = null !== fe ? `${fe} \xb7 ${Qe}` : Fe ? ge : `${ge} \xb7 ${Qe}`;
      return (0, ZE.jsxs)(ZE.Fragment, {
        children: [(0, ZE.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, ZE.jsx)("div", {
            style: {
              width: `${eQ(Me,Pe)}%`
            }
          })
        }), (0, ZE.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, ZE.jsx)("span", {
            children: Pe > 0 && Ne("buildAFactory2Game:powerStored", {
              stored: (0, he._)(Me),
              cap: (0, he._)(Pe)
            })
          }), (0, ZE.jsx)("span", {
            className: rf()("Baf2WaterNet", {
              Draining: Be < -.05
            }),
            children: Ue
          })]
        })]
      })
    }

    function PQ(ee) {
      let {
        water: Me,
        at: Pe,
        side: Be = null
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = GN(), [Ne, Qe, Fe] = Me;
      return (0, ZE.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, ZE.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: fe(null === Be ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Be}`)
          }), (0, ZE.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Ee.send(`${he.G} ${Pe[0]} ${Pe[1]} ${Pe[2]}${"cryoOut"===Be?" cryo":""}`)
            },
            children: fe("buildAFactory2Game:waterDetails")
          })]
        }), (0, ZE.jsx)(MQ, {
          stored: Ne,
          cap: Qe,
          netPerS: Fe,
          rates: hN(fe, "cryoOut" === Be, dE(Math.abs(Fe), Fe < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Be
        })]
      })
    }

    function BQ(ee, Me) {
      var Pe, Be, fe;
      const Ee = !0 === Me.baf2WaterCryo,
        Ne = null !== (Pe = null === (Be = Me.baf2WaterMakers.find((ee => ee[0] === (Ee ? he.e : "Condenser")))) || void 0 === Be ? void 0 : Be[1]) && void 0 !== Pe ? Pe : 0,
        Qe = [],
        Fe = (Me, Pe, Be) => {
          Me > 0 && Qe.push(ee(1 === Me ? Pe : Be, {
            count: String(Me)
          }))
        };
      return Ee ? Fe(Ne, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Fe(Ne, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Fe(null !== (fe = Me.baf2WaterPipes) && void 0 !== fe ? fe : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Fe(Me.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Qe.join(" \xb7 ")
    }

    function fQ(ee, Me) {
      if (!0 === Me.baf2WaterCryo) return function(ee, Me) {
        const Pe = lM[he.e];
        switch (Me.baf2WaterThis) {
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
            var Be;
            const [fe, Ee] = null !== (Be = Me.baf2WaterThisRates) && void 0 !== Be ? Be : [(0, he.O)(Pe, Pe.cryoMade), (0, he.O)(Pe, Pe.powerPerOp)];
            return !0 === Me.baf2WaterDriven ? {
              text: ee("buildAFactory2Game:cryoThisMixerDriven", {
                rate: sN(fe)
              }),
              bad: !1
            } : {
              text: ee("buildAFactory2Game:cryoThisMixer", {
                rate: sN(fe),
                power: sN(Ee)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ee("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ee, Me);
      const Pe = !0 === Me.baf2WaterDriven,
        Be = lM.Condenser;
      switch (Me.baf2WaterThis) {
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
              tank: (0, he._)(he.v),
              cap: (0, he._)(Me.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var fe;
          const [Ee, Ne] = null !== (fe = Me.baf2WaterThisRates) && void 0 !== fe ? fe : [pN, (0, he.O)(Be, Be.powerPerOp)];
          return Pe ? {
            text: ee("buildAFactory2Game:waterThisCondenserDriven", {
              rate: sN(Ee)
            }),
            bad: !1
          } : {
            text: ee("buildAFactory2Game:waterThisCondenser", {
              rate: sN(Ee),
              power: sN(Ne)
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

    function EQ(ee, Me) {
      const Pe = Me.baf2WaterMakers.some((ee => !0 === ee[5]));
      if (!0 === Me.baf2WaterCryo) {
        const Be = Me.baf2WaterUsedPerS - Me.baf2WaterMadePerS,
          fe = Pe || Be <= cN ? 0 : (0, he.K)(Be);
        return 0 === fe ? null : fe > 1 ? ee("buildAFactory2Game:cryoNextMixers", {
          mixers: String(fe)
        }) : ee("buildAFactory2Game:cryoNextOne")
      }
      const Be = Pe ? null : function(ee, Me) {
        const Pe = Me - ee;
        return Pe <= cN ? null : Math.ceil(Pe / pN)
      }(Me.baf2WaterMadePerS, Me.baf2WaterUsedPerS);
      return null === Be ? null : Be > 1 ? ee("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Be)
      }) : ee("buildAFactory2Game:waterNextOne")
    }

    function NQ(ee) {
      let {
        item: Me,
        label: Pe,
        note: Be,
        value: fe,
        dim: Ee,
        bad: Ne
      } = ee;
      return (0, ZE.jsxs)("li", {
        className: rf()("Baf2WaterRow", {
          Dim: Ee,
          Bad: Ne
        }),
        children: [(0, ZE.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, ZE.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, ZE.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Pe
          }), Be && (0, ZE.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Be
          })]
        }), (0, ZE.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: fe
        })]
      })
    }

    function QQ(ee) {
      return zN.k[ee] ? ee : "Reactor Port"
    }

    function FQ(ee) {
      let {
        message: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), Be = !0 === Me.baf2WaterCryo, fe = (ee, Me) => hN(Pe, Be, dE(ee, Me));
      return (0, ZE.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, ZE.jsxs)("section", {
          children: [(0, ZE.jsxs)("h3", {
            children: [Pe("buildAFactory2Game:waterMakes"), (0, ZE.jsx)("span", {
              children: fe(Me.baf2WaterMadePerS, "+")
            })]
          }), (0, ZE.jsxs)("ul", {
            children: [0 === Me.baf2WaterMakers.length && (0, ZE.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Pe(Be ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), Me.baf2WaterMakers.map((ee => {
              let [Me, Be, Ee, Ne, Qe, Fe] = ee;
              const ge = Pe("buildAFactory2Game:powerRunning", {
                amount: String(Ee)
              });
              let Ue = Qe > 0 ? Pe("buildAFactory2Game:waterMakerPower", {
                running: ge,
                power: sN(Qe)
              }) : ge;
              return Fe && (Ue = Pe(0 === Ee && Ne <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, ZE.jsx)(NQ, {
                item: Me,
                label: `${(0,eE.c)(Pe,Me)} \xd7${Be}`,
                note: Ue,
                value: Ee > 0 || Fe && Ne > 0 ? fe(Ne, "+") : Pe("buildAFactory2Game:powerIdle"),
                dim: 0 === Ee && !Fe,
                bad: Fe
              }, Me)
            }))]
          })]
        }), (0, ZE.jsxs)("section", {
          children: [(0, ZE.jsxs)("h3", {
            children: [Pe("buildAFactory2Game:waterUses"), (0, ZE.jsx)("span", {
              children: fe(Me.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, ZE.jsxs)("ul", {
            children: [0 === Me.baf2WaterUsers.length && (0, ZE.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Pe(Be ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), Me.baf2WaterUsers.map((ee => {
              let [Me, Be, Ee, Ne] = ee;
              const Qe = zN.k[Me] ? (0, eE.c)(Pe, Me) : Me;
              return (0, ZE.jsx)(NQ, {
                item: QQ(Me),
                label: Be > 1 ? `${Qe} \xd7${Be}` : Qe,
                note: Ne ? Pe("buildAFactory2Game:waterPortFirst") : void 0,
                value: Ee > 0 ? fe(Ee, "\u2212") : Pe("buildAFactory2Game:powerIdle"),
                dim: 0 === Ee
              }, Me)
            }))]
          })]
        })]
      })
    }

    function gQ(ee) {
      var Me, Pe, fe, Ee, Ne;
      let {
        store: Qe,
        close: Fe
      } = ee;
      const {
        t: ge
      } = (0, vf.A)(), Ue = function(ee) {
        const [Me, Pe] = (0, Be.useState)((() => ee.get()));
        return (0, Be.useEffect)((() => (Pe(ee.get()), ee.subscribe((() => {
          Pe(ee.get())
        })))), [ee]), Me
      }(Qe), Ke = null !== (Me = null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterStored) && void 0 !== Me ? Me : 0, ke = null !== (Pe = null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterCap) && void 0 !== Pe ? Pe : 0, ie = null !== (fe = null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterMadePerS) && void 0 !== fe ? fe : 0, de = null !== (Ee = null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterUsedPerS) && void 0 !== Ee ? Ee : 0, me = null !== (Ne = null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterNetPerS) && void 0 !== Ne ? Ne : ie - de, Oe = Ue && fQ(ge, Ue), Re = Ue && EQ(ge, Ue), ue = !0 === (null === Ue || void 0 === Ue ? void 0 : Ue.baf2WaterCryo);
      return (0, ZE.jsx)(mN.c, {
        close: Fe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Ue && ke <= 0 ? (0, ZE.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, ZE.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, ZE.jsx)(Af.d, {
                  itemName: ue ? dP.g : he.o,
                  amount: 0
                })
              }), (0, ZE.jsxs)("div", {
                children: [(0, ZE.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: ge(ue ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Ue && (0, ZE.jsx)("p", {
                  children: BQ(ge, Ue)
                })]
              })]
            }), (0, ZE.jsx)(ON.n, {
              onClick: Fe
            })]
          }), Ue && Oe && (0, ZE.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, ZE.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, ZE.jsx)(MQ, {
                stored: Ke,
                cap: ke,
                netPerS: me,
                cryo: ue,
                rates: tN(ge, ue, ie, de)
              })
            }), (0, ZE.jsx)("div", {
              className: rf()("Baf2WaterThis", {
                Bad: Oe.bad
              }),
              children: Oe.text
            }), Ue.baf2WaterDriven && (0, ZE.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, ZE.jsx)(nf.c, {
                name: "bolt"
              }), ge(ue ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Re && (0, ZE.jsx)("p", {
              className: "Baf2WaterNext",
              children: Re
            }), (0, ZE.jsx)(FQ, {
              message: Ue
            })]
          })]
        })
      })
    }
    class UQ {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ee, Me) {
        const Pe = this.get(ee);
        Pe && null === Me.opLeftMs && null === Me.fuelLeftMs && Me.status === Pe.status ? Me = {
          ...Me,
          opLeftMs: Pe.opLeftMs,
          fuelLeftMs: Pe.fuelLeftMs,
          burning: Pe.burning
        } : this.updates++, this.pos = ee, this.view = Me;
        for (const Be of this.listeners) Be()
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

    function KQ(ee, Me, Pe, Be) {
      return "noFuel" === Me && Be && !fP(lM[ee]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === Me && !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === Me && !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === Me && !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === Me && !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : kQ(Me, Pe) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ee, Me) {
        const Pe = lM[ee];
        if ("noFuel" === Me && void 0 !== Pe.fuels) return fP(Pe) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Pe.mobFarm && ("noInput" === Me || "badInput" === Me)) return `buildAFactory2Game:machineStatus_${Me}MobFarm`;
        if ("outputFull" === Me && (void 0 !== Pe.table || Pe.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === Me && zM(Pe)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Pe.cryoMade && ("noInput" === Me || "noOutlet" === Me || "fluidFull" === Me)) return `buildAFactory2Game:machineStatus_${Me}Mixer`;
        return `buildAFactory2Game:machineStatus_${Me}`
      }(ee, Me)
    }

    function kQ(ee, Me) {
      return "noInput" === ee && null !== Me && void 0 !== Me && Me.input && Me.inputShort ? {
        input: Me.input,
        short: Me.inputShort
      } : null
    }

    function iQ(ee) {
      return If(ee) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ee.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function dQ(ee) {
      const Me = (0, le.De)(ee);
      return `Baf2Pane Baf2Pane${Me.charAt(0).toUpperCase()}${Me.slice(1)}`
    }

    function mQ(ee, Me) {
      const [Pe, fe] = (0, Be.useState)((() => ee.get(Me)));
      return (0, Be.useEffect)((() => {
        fe(ee.get(Me));
        const Pe = ee.subscribe((() => {
          fe(ee.get(Me))
        }));
        return () => {
          Pe(), ee.forget(Me)
        }
      }), [ee, ...Me]), Pe
    }

    function OQ(ee, Me, Pe, Be) {
      const fe = lM[ee],
        Ee = Me && fe.couplable ? TM(fe, Pe) : fe,
        Ne = null !== Be && MP(Ee) ? function(ee, Me) {
          var Pe;
          return null !== (Pe = null !== Me && MP(ee) ? QP[Me] : void 0) && void 0 !== Pe ? Pe : ee.opMs
        }(Ee, FP(Be)) : Ee.opMs;
      return Ne === Ee.opMs ? Ee : {
        ...Ee,
        opMs: Ne
      }
    }

    function RQ(ee) {
      let {
        running: Me,
        opMs: Pe,
        opLeftMs: Be,
        updateCount: fe
      } = ee;
      return (0, ZE.jsx)("div", {
        className: rf()("Baf2MachineProgress", {
          Running: Me
        }),
        children: (0, ZE.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Pe / 1e3 + "s",
            animationDelay: null === Be ? void 0 : (Be - Pe) / 1e3 + "s"
          }
        }, fe)
      })
    }

    function uQ(ee) {
      let {
        running: Me,
        leftMs: Pe,
        periodMs: Be,
        updateCount: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), Ne = Math.min(Math.max(null !== Pe && void 0 !== Pe ? Pe : 0, 0), Be), Qe = Me && Ne > 0, Fe = Ee("buildAFactory2Game:machineBarFuel");
      return (0, ZE.jsx)("div", {
        className: rf()("Baf2FuelBurn", {
          Draining: Qe
        }),
        role: "img",
        title: Fe,
        "aria-label": Fe,
        children: (0, ZE.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Qe ? {
            animationDuration: Be / 1e3 + "s",
            animationDelay: (Ne - Be) / 1e3 + "s"
          } : {
            transform: `scaleY(${Ne/Be})`
          }
        }, fe)
      })
    }

    function ZQ(ee, Me, Pe) {
      let [Be, fe] = Pe;
      const Ee = 1 !== Be ? bf(Me) : null;
      return {
        amount: Be,
        have: fe,
        item: ee(Ee || (0, eE.b)(Me))
      }
    }

    function SQ(ee) {
      return MP(ee) ? "buildAFactory2Game:machineBarMining" : PP(ee) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ee.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function rQ(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze;
      let {
        kind: Se,
        jB: re,
        store: Ie,
        power: De,
        renderSlot: be
      } = ee;
      const {
        t: ve
      } = (0, vf.A)(), ne = mQ(Ie, re), Ae = lM[Se], ae = null !== (Me = null === ne || void 0 === ne ? void 0 : ne.coupled) && void 0 !== Me && Me, oe = null !== (Pe = null === ne || void 0 === ne ? void 0 : ne.couplerLevel) && void 0 !== Pe ? Pe : 1, we = OQ(Se, ae, oe, null !== (Be = null === ne || void 0 === ne || null === (fe = ne.dug) || void 0 === fe ? void 0 : fe.item) && void 0 !== Be ? Be : null), Je = null !== (Ee = null === ne || void 0 === ne ? void 0 : ne.status) && void 0 !== Ee ? Ee : null, Xe = null !== (Ne = null === ne || void 0 === ne ? void 0 : ne.power) && void 0 !== Ne ? Ne : null, le = null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.opLeftMs) && void 0 !== Qe ? Qe : null, Ge = null !== (Fe = null === ne || void 0 === ne ? void 0 : ne.dug) && void 0 !== Fe ? Fe : null, Ve = null !== Ge && MP(Ae) ? QP[null !== (ge = FP(Ge.item)) && void 0 !== ge ? ge : ""] : void 0, ye = void 0 === Ve ? null : 6e4 / Ve, Le = null !== (Ue = null === ne || void 0 === ne ? void 0 : ne.powerCap) && void 0 !== Ue ? Ue : 4e3, Ce = null !== (Ke = null === ne || void 0 === ne ? void 0 : ne.tier) && void 0 !== Ke ? Ke : null, We = void 0 !== we.powerMade, Ye = null !== Ae.fuelSlot ? be(Ae.fuelSlot) : null, Te = YM(Ae), xe = !ae && !0 === (null === ne || void 0 === ne ? void 0 : ne.fuelFed), qe = !ae && !0 === (null === ne || void 0 === ne ? void 0 : ne.fuelFeeds), ze = null !== Ae.fuelSlot && !ae, pe = null !== (ke = null === ne || void 0 === ne ? void 0 : ne.fuelLeftMs) && void 0 !== ke ? ke : null, ce = function(ee, Me, Pe) {
        var Be;
        const fe = null === Me ? void 0 : EP[Me];
        return Math.max(null !== (Be = null !== fe && void 0 !== fe ? fe : Pe) && void 0 !== Be ? Be : 0, ee.opMs)
      }(we, null !== (ie = null === ne || void 0 === ne ? void 0 : ne.burning) && void 0 !== ie ? ie : null, pe), je = null !== (de = null === ne || void 0 === ne ? void 0 : ne.fuelKeep) && void 0 !== de ? de : null, se = null === Je ? null : KQ(Se, Je, ne, xe), he = null === Je ? null : kQ(Je, ne);
      return (0, ZE.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, ZE.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ve((0, eE.b)(Se))
          }), Ge && (0, ZE.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ve("Tree Cutter" === Se ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, ZE.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, ZE.jsx)(Af.d, {
                itemName: Ge.item,
                amount: 0
              })
            }), (0, ZE.jsx)(af.e, {
              text: Ge.name
            })]
          }), null !== ye && (0, ZE.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ve("buildAFactory2Game:machineDigsFixed", {
              perMin: String(ye)
            })
          }), (null === ne || void 0 === ne ? void 0 : ne.field) && (0, ZE.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, ZE.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, ZE.jsx)(Af.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), ve("buildAFactory2Game:machineField", {
              planted: String(ne.field[0]),
              ripe: String(ne.field[1])
            })]
          }), (0, ZE.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, ZE.jsxs)("div", {
              className: rf()("Baf2MachineColumn", {
                Baf2Burns: ze
              }),
              children: [null !== we.inputSlot && (0, ZE.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, ZE.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ve(iQ(we))
                }), be(we.inputSlot)]
              }), null !== Ae.fuelSlot && !ae && (0, ZE.jsxs)("div", {
                className: rf()("Baf2MachineSlot", {
                  Baf2FuelFed: xe
                }),
                children: [(0, ZE.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [xe && (0, ZE.jsx)(nf.c, {
                    name: "fire"
                  }), ve("buildAFactory2Game:machineFuel")]
                }), (0, ZE.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, ZE.jsx)(uQ, {
                    running: "running" === Je,
                    leftMs: pe,
                    periodMs: ce,
                    updateCount: Ie.updateCount
                  }), Ye]
                })]
              }), null !== Ae.fuelSlot && ae && (0, ZE.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, ZE.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ve("buildAFactory2Game:machineFuel")
                }), (0, ZE.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ve("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ve("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, ZE.jsx)(nf.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, ZE.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, ZE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ve(SQ(we))
              }), (0, ZE.jsx)(RQ, {
                running: "running" === Je,
                opMs: we.opMs,
                opLeftMs: le,
                updateCount: Ie.updateCount
              })]
            }), we.outputSlots.length > 0 && (0, ZE.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, ZE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ve("buildAFactory2Game:machineOutput")
              }), (0, ZE.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: we.outputSlots.map((ee => (0, ZE.jsx)("div", {
                  children: be(ee)
                }, ee)))
              })]
            }), null !== Xe && We && (0, ZE.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, ZE.jsx)("div", {
                style: {
                  height: 100 * Xe / Le + "%"
                }
              })
            })]
          }), ze && null !== je && (0, ZE.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, ZE.jsx)(nf.c, {
              name: "arrows-rotate"
            }), ve(PP(we) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(je)
            })]
          }), (xe || qe) && (0, ZE.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, ZE.jsx)(nf.c, {
              name: "fire"
            }), ve(xe ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Ae.couplable && (0, ZE.jsx)(HN, {
            kind: Se,
            tier: Ce,
            coupled: ae,
            level: oe,
            slot: Te === Ae.fuelSlot ? Ye : null !== Te ? be(Te) : null
          }), null !== Xe && !We && !0 === (null === ne || void 0 === ne ? void 0 : ne.reactorPowered) && (0, ZE.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ve("buildAFactory2Game:machineReactorPowered")
          }), null !== Xe && !We && !0 !== (null === ne || void 0 === ne ? void 0 : ne.reactorPowered) && (0, ZE.jsx)(DN, {
            stored: Xe,
            cap: Le,
            rates: null !== (me = null === ne || void 0 === ne ? void 0 : ne.powerRates) && void 0 !== me ? me : null
          }), (null === ne || void 0 === ne ? void 0 : ne.water) && (0, ZE.jsx)(PQ, {
            water: ne.water,
            at: re,
            side: ne.cryo ? "waterIn" : null
          }), (null === ne || void 0 === ne ? void 0 : ne.cryo) && (0, ZE.jsx)(PQ, {
            water: ne.cryo,
            at: re,
            side: "cryoOut"
          }), null !== ne && void 0 !== ne && ne.inertCoupler ? (0, ZE.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ve("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, eE.c)(ve, ne.inertCoupler)
            })
          }) : null !== se && (0, ZE.jsx)("div", {
            className: rf()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Je
            }),
            children: ve(se, he ? ZQ(ve, he.input, he.short) : void 0)
          })]
        }), (0, ZE.jsxs)("div", {
          className: rf()("Baf2MachineSide", {
            Baf2SynthSide: zM(Ae)
          }),
          children: [zM(Ae) && (0, ZE.jsx)(TN, {
            jB: re,
            taught: null !== (Oe = null === ne || void 0 === ne ? void 0 : ne.taught) && void 0 !== Oe ? Oe : null
          }, re.join(",")), We && (0, ZE.jsx)(vN, {
            kind: Se,
            def: we,
            jB: re,
            power: De,
            stored: null !== Xe && void 0 !== Xe ? Xe : 0,
            cap: Le
          }), He(Ae) && (0, ZE.jsx)(CN, {
            jB: re,
            input: null !== (Re = null === ne || void 0 === ne ? void 0 : ne.input) && void 0 !== Re ? Re : null,
            drops: null !== (ue = null === ne || void 0 === ne ? void 0 : ne.farm) && void 0 !== ue ? ue : null,
            seconds: String(we.opMs / 1e3)
          }), !We && !He(Ae) && !zM(Ae) && (0, ZE.jsx)(sE, {
            kind: Se,
            def: we,
            input: null !== (Ze = null === ne || void 0 === ne ? void 0 : ne.input) && void 0 !== Ze ? Ze : null,
            tier: null !== Ce && void 0 !== Ce ? Ce : 1,
            noSeeds: !0 === (null === ne || void 0 === ne ? void 0 : ne.noSeeds)
          })]
        })]
      })
    }

    function IQ(ee, Me, Pe, Be) {
      var fe;
      const Ee = lM[ee],
        Ne = [Ee.inputSlot, Ee.fuelSlot, ...null !== (fe = Ee.inputSlots) && void 0 !== fe ? fe : []].filter((ee => null !== ee));
      return {
        render: fe => {
          let {
            jB: Ee,
            renderSlot: Ne
          } = fe;
          return (0, ZE.jsx)(lN.Provider, {
            value: Be,
            children: (0, ZE.jsx)(rQ, {
              kind: ee,
              jB: Ee,
              store: Me,
              power: Pe,
              renderSlot: Ne
            })
          })
        },
        quickMoveRange: Ne.length > 0 ? [Math.min(...Ne), Math.max(...Ne) + 1] : [0, 0],
        className: dQ(ee)
      }
    }
    const DQ = "Assembler";

    function bQ(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
      let {
        jB: Ue,
        store: Ke,
        renderSlot: ke
      } = ee;
      const {
        t: ie
      } = (0, vf.A)(), de = mQ(Ke, Ue), me = null !== (Me = null === de || void 0 === de ? void 0 : de.tier) && void 0 !== Me ? Me : 1, Oe = null !== (Pe = null === de || void 0 === de ? void 0 : de.taught) && void 0 !== Pe ? Pe : null, Re = sM(DQ, {
        coupled: !1,
        taught: Oe
      }), ue = null !== (Be = Re.bench) && void 0 !== Be ? Be : null, Ze = null !== (fe = null === de || void 0 === de ? void 0 : de.status) && void 0 !== fe ? fe : null, Se = null !== (Ee = null === de || void 0 === de ? void 0 : de.power) && void 0 !== Ee ? Ee : null, re = null !== (Ne = null === de || void 0 === de ? void 0 : de.powerCap) && void 0 !== Ne ? Ne : 4e3;
      return (0, ZE.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, ZE.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ie((0, eE.b)(DQ))
          }), ue && (0, ZE.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [ie("buildAFactory2Game:benchMakes"), (0, ZE.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, ZE.jsx)(Af.d, {
                itemName: ue.output,
                amount: 0
              })
            }), (null === de || void 0 === de ? void 0 : de.taughtName) && (0, ZE.jsx)(af.e, {
              text: de.taughtName
            }), ue.outputAmount > 1 && (0, ZE.jsxs)("span", {
              children: ["\xd7", ue.outputAmount]
            })]
          }), !ue && (0, ZE.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: ie("buildAFactory2Game:benchTeachHint")
          }), (0, ZE.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, ZE.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Qe = Re.inputSlots) && void 0 !== Qe ? Qe : []).map(((ee, Me) => {
                const Pe = null === ue || void 0 === ue ? void 0 : ue.inputs[Me];
                return (0, ZE.jsxs)("div", {
                  className: rf()("Baf2BenchInput", {
                    Spare: !Pe
                  }),
                  children: [(0, ZE.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [ke(ee), Pe && (0, ZE.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, ZE.jsx)(Af.d, {
                        itemName: Pe.item,
                        amount: 0
                      })
                    })]
                  }), (0, ZE.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Pe ? `\xd7${Pe.amount}` : "\xa0"
                  })]
                }, ee)
              }))
            }), (0, ZE.jsx)(RQ, {
              running: "running" === Ze,
              opMs: Re.opMs,
              opLeftMs: null !== (Fe = null === de || void 0 === de ? void 0 : de.opLeftMs) && void 0 !== Fe ? Fe : null,
              updateCount: Ke.updateCount
            }), (0, ZE.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, ZE.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ie("buildAFactory2Game:machineOutput")
              }), (0, ZE.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Re.outputSlots.map((ee => (0, ZE.jsx)("div", {
                  children: ke(ee)
                }, ee)))
              })]
            })]
          }), null !== Se && (0, ZE.jsx)(DN, {
            stored: Se,
            cap: re,
            rates: null !== (ge = null === de || void 0 === de ? void 0 : de.powerRates) && void 0 !== ge ? ge : null
          }), null !== Ze && (0, ZE.jsx)("div", {
            className: rf()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Ze
            }),
            children: ie(KQ(DQ, Ze, de, !1))
          }), ue && ue.inputs.length > 1 && (0, ZE.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: ie("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, ZE.jsx)(tE, {
            taught: Oe,
            tier: me
          }), ue && (0, ZE.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: ie("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function vQ(ee) {
      var Me;
      const Pe = null !== (Me = lM[DQ].inputSlots) && void 0 !== Me ? Me : [];
      return {
        render: Me => {
          let {
            jB: Pe,
            renderSlot: Be
          } = Me;
          return (0, ZE.jsx)(bQ, {
            jB: Pe,
            store: ee,
            renderSlot: Be
          })
        },
        quickMoveRange: [Math.min(...Pe), Math.max(...Pe) + 1],
        className: dQ(DQ)
      }
    }
    var nQ = Pe(105),
      AQ = Pe(1272),
      aQ = Pe(3133);
    const oQ = 600,
      wQ = .5,
      JQ = 4,
      XQ = 1200,
      lQ = 140,
      GQ = 100,
      VQ = 32,
      yQ = 16,
      LQ = 100.5,
      CQ = 90,
      WQ = 1.5,
      YQ = 50;

    function TQ(ee) {
      switch (wP(ee)) {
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
    const xQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function HQ(ee) {
      const Me = Math.ceil(60 * ee / GQ);
      return {
        fuel: Math.max(VQ, Me),
        waste: Math.max(yQ, Me)
      }
    }

    function qQ(ee, Me, Pe) {
      const [Be, fe, Ee] = [ee - 2, Me - 2, Pe - 2];
      return 2 * (Be * fe + fe * Ee + Ee * Be) * lQ
    }

    function zQ(ee, Me, Pe) {
      return Math.max(0, ee - 2) * Math.max(0, Me - 2) * Math.max(0, Pe - 2)
    }

    function pQ(ee, Me) {
      const [Pe, Be, fe] = ee, Ee = Pe * Be * fe, Ne = new Float32Array(Ee);
      let Qe = 0,
        Fe = 0,
        ge = 0,
        Ue = 0,
        Ke = 0;
      const ke = (ee, Ee, Ne) => ee < 0 || ee >= Pe || Ee < 0 || Ee >= Be || Ne < 0 || Ne >= fe ? 0 : Me[(Ee * fe + Ne) * Pe + ee];
      for (let Oe = 0; Oe < Be; Oe++)
        for (let ee = 0; ee < fe; ee++)
          for (let Be = 0; Be < Pe; Be++) {
            const Ee = (Oe * fe + ee) * Pe + Be,
              ie = Me[Ee];
            if (1 === ie) {
              Qe++;
              let Me = 0;
              for (const [Pe, fe, Ee] of xQ) {
                const Ne = ke(Be + Pe, Oe + fe, ee + Ee);
                1 !== Ne && 2 !== Ne || Me++
              }
              Ne[Ee] = oQ * (1 + wQ * Math.min(Me, JQ)), Ue += Ne[Ee]
            } else if (2 === ie) Fe++;
            else if (3 === ie) {
              ge++;
              xQ.some((Me => {
                let [Pe, fe, Ee] = Me;
                return 1 === ke(Be + Pe, Oe + fe, ee + Ee)
              })) && (Ke += XQ)
            }
          }
      const ie = qQ(Pe + 2, Be + 2, fe + 2),
        de = Math.min(Ue, Ke, ie),
        me = Qe > 0 ? Ue * GQ / Qe : 0;
      return {
        rods: Qe,
        graphite: Fe,
        channels: ge,
        fuelHeat: Ue,
        cooling: Ke,
        size: ie,
        max: de,
        vol: Ee,
        powerPerUnit: me,
        pelletsPerMin: me > 0 ? de / me * 60 : 0,
        waterPerS: de * he.s,
        rodHeat: Ne
      }
    }
    const cQ = 0,
      jQ = 1,
      sQ = 6,
      hQ = 7,
      tQ = 8;

    function eF(ee, Me) {
      const [Pe, Be, fe] = ee, Ee = new Uint8Array(Pe * Be * fe), Ne = (ee, Ee, Ne) => ee < 0 || ee >= Pe || Ee < 0 || Ee >= Be || Ne < 0 || Ne >= fe ? 0 : Me[(Ee * fe + Ne) * Pe + ee];
      for (let Qe = 0; Qe < Be; Qe++)
        for (let ee = 0; ee < fe; ee++)
          for (let Be = 0; Be < Pe; Be++) {
            const Fe = (Qe * fe + ee) * Pe + Be,
              ge = Me[Fe];
            if (1 === ge) {
              let Me = 0;
              for (const [Pe, fe, Ee] of xQ) {
                const Fe = Ne(Be + Pe, Qe + fe, ee + Ee);
                Me += 1 === Fe || 2 === Fe ? 1 : 0
              }
              Ee[Fe] = jQ + Math.min(Me, JQ)
            } else if (3 === ge) {
              const Me = xQ.some((Me => {
                let [Pe, fe, Ee] = Me;
                return 1 === Ne(Be + Pe, Qe + fe, ee + Ee)
              }));
              Ee[Fe] = Me ? sQ : hQ
            } else 2 === ge && (Ee[Fe] = tQ)
          }
      return Ee
    }

    function MF(ee) {
      return ee.fuelHeat <= ee.cooling && ee.fuelHeat <= ee.size ? "fuel" : ee.cooling <= ee.size ? "cooling" : "size"
    }
    const PF = CQ;

    function BF(ee, Me, Pe) {
      return Math.round(ee * Me * Pe * 25e3 * (1 + .25 * (Math.min(ee, Me, Pe) - 2)))
    }

    function fF(ee) {
      return Math.max(0, Math.min(he.g, ee))
    }

    function EF(ee, Me, Pe) {
      const Be = Me * fF(Pe);
      return ee <= 0 ? 0 : Be > 0 ? Math.min(200, 100 * ee / Be) : 200
    }

    function NF(ee, Me) {
      const Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? WQ : 1;
      return Math.min(ee.fuelHeat * Pe, ee.cooling * fF(Me), ee.size * Pe)
    }

    function QF(ee) {
      return 2 + ee / 10
    }
    const FF = "buildAFactory2Game:";

    function gF(ee) {
      var Me;
      return null !== (Me = ee.baf2RxMood) && void 0 !== Me ? Me : function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Pe = [
          ["calm", 50],
          ["warm", PF],
          ["hot", LQ]
        ];
        for (const [Be, fe] of Pe)
          if (ee < fe + (Be === Me ? 3 : 0)) return Be;
        return "alarm"
      }(ee.baf2RxHeat)
    }
    const UF = 120;

    function KF(ee) {
      const Me = ee.baf2RxState;
      if ("running" === Me && ee.baf2RxHeat > LQ) return {
        label: `${FF}rxState_tooHot`,
        tone: "bad",
        fix: `${FF}rxFix_tooHot`
      };
      switch (Me) {
        case "running":
          return {
            label: `${FF}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${FF}rxState_idle`, tone: "off", fix: `${FF}rxFix_idle`
          };
        case "scram":
          return {
            label: `${FF}rxState_scram`, tone: "off", fix: ee.baf2RxHeat < YQ ? `${FF}rxFix_scramCool` : `${FF}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${FF}rxState_${Me}`, tone: "off", fix: `${FF}rxFix_${Me}`
          };
        case "melted":
          return {
            label: `${FF}rxState_melted`, tone: "bad", fix: `${FF}rxFix_melted`
          };
        default:
          return {
            label: `${FF}rxState_${Me}`, tone: "warn", fix: `${FF}rxFix_${Me}`
          }
      }
    }

    function kF(ee) {
      const [Me, Pe, Be] = ee.baf2RxStats;
      return {
        fuelHeat: Me,
        cooling: Pe * (ee.baf2RxCryo ? Math.max(1, fF(ee.baf2RxWater / 100)) : 1),
        size: Be
      }
    }

    function iF(ee) {
      var Me;
      const Pe = "idle" === ee.baf2RxState || "running" === ee.baf2RxState && ee.baf2RxHeat <= LQ || "scram" === ee.baf2RxState && ee.baf2RxHeat < YQ;
      if (0 === (ee.baf2RxFlags & SM) || !ee.baf2RxFormed || !Pe) return null;
      const {
        fuelHeat: Be,
        cooling: fe,
        size: Ee
      } = kF(ee), Ne = Math.min(Be, fe, Ee), Qe = MF({
        fuelHeat: Be,
        cooling: fe,
        size: Ee
      }), Fe = "cooling" === Qe && !0 === ee.baf2RxCryoOpen && !ee.baf2RxCryo, ge = null !== (Me = ee.baf2RxCells) && void 0 !== Me ? Me : "", Ue = ("fuel" === Qe || "cooling" === Qe && !0 === ee.baf2RxCryo) && ge.length > 0 && !ge.includes(String(0)), Ke = Fe ? "Cryo" : "scram" === ee.baf2RxState ? "Off" : "";
      return Ne < 12e3 ? {
        key: `${FF}rxGrow_${Ue?"full":Qe}${Ke}`,
        amount: Ne
      } : null
    }

    function dF(ee, Me) {
      return ee[0] === Me[0] && ee[1] === Me[1] && ee[2] === Me[2]
    }

    function mF(ee) {
      return [...ee].sort(((ee, Me) => Number(Me[2] < Me[1]) - Number(ee[2] < ee[1])))
    }

    function OF(ee, Me) {
      return Me.some((Me => {
        let [Pe, Be] = Me;
        return !(Be <= 0) && ["edge", "cap", "wall", "inside"].some((Me => Pe === EB(ee, Me)))
      }))
    }

    function RF(ee, Me, Pe) {
      const Be = ee.baf2RxFuel - ee.baf2RxPu > 0 ? Pe : 0;
      return {
        full: ee.baf2RxWaste > Me - 3,
        fullInS: Be > 0 ? Math.max(0, Me - ee.baf2RxWaste) / Be : null
      }
    }
    const uF = {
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

    function ZF(ee) {
      return SF[ee]
    }
    const SF = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function rF(ee) {
      let [Me, Pe, Be] = ee;
      return Math.ceil(qQ(Me, Pe, Be) * he.s)
    }

    function IF(ee, Me) {
      return "battery" === ee ? Me[0] * Me[1] * Me[2] : function(ee) {
        let [Me, Pe, Be] = ee;
        return Me * Pe * Be - Math.max(0, Me - 2) * Math.max(0, Pe - 2) * Math.max(0, Be - 2)
      }(Me) - 1
    }

    function DF(ee) {
      const Me = Math.max(0, ee);
      if (Me < 10) return String(Math.round(10 * Me) / 10);
      if (Me < 1e4) return Math.round(Me).toLocaleString("en-US");
      if (Me < 1e6) return `${Me<1e5?(Math.floor(Me/100)/10).toFixed(1):Math.floor(Me/1e3)}k`;
      const Pe = Me / 1e6;
      return `${Pe<10?(Math.floor(100*Pe)/100).toFixed(2):Pe<100?(Math.floor(10*Pe)/10).toFixed(1):Math.floor(Pe)}M`
    }

    function bF(ee) {
      return ee <= 0 ? "0" : ee >= 10 ? String(Math.round(ee)) : ee.toFixed(ee >= 1 ? 1 : 2)
    }

    function vF(ee) {
      const Me = hP(ee, 0),
        Pe = hP(ee, pP(ee) - 1);
      return {
        lo: [Math.min(Me[0], Pe[0]), Math.min(Me[1], Pe[1]), Math.min(Me[2], Pe[2])],
        hi: [Math.max(Me[0], Pe[0]) + 1, Math.max(Me[1], Pe[1]) + 1, Math.max(Me[2], Pe[2]) + 1]
      }
    }

    function nF(ee, Me, Pe) {
      const Be = [Me[0] - ee[0], Me[1] - ee[1], Me[2] - ee[2]],
        fe = [(ee[0] + Me[0]) / 2, (ee[1] + Me[1]) / 2, (ee[2] + Me[2]) / 2],
        Ee = [];
      for (let Ne = 0; Ne < 3; Ne++) {
        const Qe = (Ne + 1) % 3,
          Fe = (Ne + 2) % 3;
        for (const ge of [ee[Qe], Me[Qe]])
          for (const Ue of [ee[Fe], Me[Fe]]) {
            const ee = [0, 0, 0],
              Me = [Pe, Pe, Pe];
            ee[Ne] = fe[Ne], Me[Ne] = Be[Ne] + Pe, ee[Qe] = ge, ee[Fe] = Ue, Ee.push([ee, Me])
          }
      }
      return Ee
    }
    const AF = "buildAFactory2Game:",
      aF = [`${AF}colNorth`, `${AF}colEast`, `${AF}colSouth`, `${AF}colWest`];

    function oF(ee, Me) {
      const [Pe, Be, fe] = ee.baf2ColAt;
      return `baf2col ${Pe} ${Be} ${fe} ${Me}`
    }

    function wF(ee) {
      return function(ee) {
        if (!Number.isFinite(ee)) return "";
        const Me = Math.max(1, Math.round(ee));
        if (Me < 60) return `${Me}s`;
        const Pe = Me % 60;
        return 0 === Pe ? Me / 60 + "m" : `${Math.floor(Me/60)}m ${Pe}s`
      }(function(ee) {
        const Me = NB.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ee))];
        return Me > 0 ? NB.NOVA_FOCUS / Me : 1 / 0
      }(ee))
    }

    function JF(ee) {
      const Me = Math.abs(Math.round(ee));
      return Me < 1e3 ? Math.round(ee).toLocaleString("en-US") : Me < 1e6 ? `${Me<1e5?(ee/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ee/1e3)}k` : `${(ee/1e6).toFixed(Me<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function XF(ee, Me, Pe) {
      if (kB(Me) >= 0) {
        const Me = function(ee, Me) {
          return ee.find((ee => {
            let {
              focus: Pe
            } = ee;
            return Pe[0] === Me[0] && Pe[2] === Me[2] && (Me[1] === Pe[1] || Me[1] === Pe[1] - 1)
          }))
        }(ee, Pe);
        if (!Me) return null;
        const fe = function(ee) {
          let Me = 0,
            Pe = 0;
          for (let Be = 0; Be < 4; Be++) Me += ee.laser[Be] ? 1 : 0, Pe += ee.live[Be] ? 1 : 0;
          return {
            lasers: Me,
            live: Pe,
            focusPerS: NB.FOCUS_BY_LASERS[Pe],
            drawPerS: NB.LASER_DRAW * Pe
          }
        }({
          laser: Me.lasers,
          live: Me.live
        });
        if (0 === fe.lasers || "noLasers" === Me.state) return {
          key: `${AF}lookColNoLasers`
        };
        if (0 === fe.live) return {
          key: `${AF}lookColOff_blocked`
        };
        if (!(Me.on && fe.live > 0) && ("running" !== (Be = Me.state) && "slowed" !== Be)) return {
          key: `${AF}lookColOff_${Me.state}`
        };
        if (fe.live < fe.lasers) return {
          key: `${AF}lookColLasersSome`,
          params: {
            lasers: String(fe.lasers),
            live: String(fe.live)
          }
        };
        const Ee = Me.open.filter(Boolean).length;
        return Ee < 4 ? {
          key: `${AF}lookColLasersSpots`,
          params: {
            live: String(fe.live),
            spots: String(Ee),
            time: wF(fe.live)
          }
        } : {
          key: `${AF}lookColLasers`,
          params: {
            live: String(fe.live),
            time: wF(fe.live)
          }
        }
      }
      var Be;
      if (!iB(Me)) return null;
      const fe = function(ee, Me) {
        for (const Pe of ee) {
          const ee = RB(Pe.focus, [Me[0], Me[1], Me[2]]);
          if (ee && ee.KQ === NB.LASER_D && Pe.lasers[ee.dir]) return {
            entry: Pe,
            dir: ee.dir
          }
        }
        return null
      }(ee, Pe);
      if (!fe) return {
        key: `${AF}lookLaserNoCollider`
      };
      const {
        entry: Ee,
        dir: Ne
      } = fe;
      return Ee.open[Ne] ? Ee.live[Ne] ? {
        key: Ee.on ? `${AF}lookLaserFiring` : `${AF}lookLaserReady`
      } : {
        key: `${AF}lookLaserBlocked`
      } : {
        key: `${AF}lookLaserClosed`
      }
    }

    function lF(ee, Me) {
      const Pe = [];
      for (let Be = 1; Be < NB.LASER_D; Be++) ee & 1 << Me * (NB.LASER_D - 1) + Be - 1 && Pe.push(Be);
      return Pe
    }
    const GF = {
      firing: `${AF}colSlotFiring`,
      ready: `${AF}colSlotReady`,
      blocked: `${AF}colSlotBlocked`,
      empty: `${AF}colSlotEmpty`,
      closed: `${AF}colSlotClosed`
    };

    function VF(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Ee = Bf(ee),
        Ne = Bf(Me),
        Qe = Bf(Pe),
        Fe = Qe.filter(Boolean).length,
        ge = Ee.filter(Boolean).length,
        Ue = [0, 1, 2, 3].map((ee => Ne[ee] ? Ee[ee] ? Qe[ee] ? Be ? "firing" : "ready" : "blocked" : (ee => lF(fe, ee).length > 0)(ee) ? "blocked" : "empty" : "closed")),
        Ke = Ue.indexOf("blocked"),
        ke = Ke < 0 && ge > 0 ? Ue.indexOf("empty") : -1;
      return Ue.map(((ee, Me) => {
        const Pe = Me === Ke ? {
          key: `${AF}colSlotClear`
        } : Me === ke ? {
          key: `${AF}colSlotAdd`,
          params: {
            time: wF(Math.min(4, Fe + 1))
          }
        } : null;
        return {
          dir: Me,
          tone: ee,
          title: {
            key: "blocked" !== ee || Ee[Me] ? GF[ee] : `${AF}colSlotGap`,
            keys: {
              dir: aF[Me]
            }
          },
          hint: Pe
        }
      }))
    }

    function yF(ee) {
      var Me;
      return "noPower" === ee.baf2ColState && ee.baf2ColRxState ? KF({
        baf2RxState: ee.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (Me = ee.baf2ColRxHeat) && void 0 !== Me ? Me : 0
      }) : null
    }

    function LF(ee) {
      const Me = Bf(ee.baf2ColSpots).filter(Boolean).length,
        Pe = Bf(ee.baf2ColLive);
      let Be = 0,
        fe = 0;
      return Bf(ee.baf2ColLasers).forEach(((ee, Me) => {
        ee && (Be++, fe += Pe[Me] ? 0 : 1)
      })), fe > 0 ? {
        key: `${AF}colSubSome`,
        params: {
          blocked: String(fe),
          lasers: String(Be)
        }
      } : Me < 4 ? {
        key: `${AF}colSubSpots`,
        params: {
          lasers: String(Be),
          spots: String(Me)
        }
      } : {
        key: `${AF}colSub`,
        params: {
          lasers: String(Be)
        }
      }
    }

    function CF(ee) {
      const Me = yF(ee);
      if ("idle" === ee.baf2ColRxState && Me) return {
        key: `${AF}colState_noPowerIdle`
      };
      if (Me) return {
        key: `${AF}colState_noPowerReactor`,
        keys: {
          state: Me.label
        }
      };
      if ("noInput" !== ee.baf2ColState) return {
        key: `${AF}colState_${ee.baf2ColState}`
      };
      const Pe = String(Math.max(0, NB.NOVA_SA - ee.baf2ColSa)),
        Be = String(Math.max(0, NB.NOVA_GD - ee.baf2ColGd));
      return "0" !== Pe && "0" !== Be ? {
        key: `${AF}colState_noInput`,
        params: {
          sa: Pe,
          gd: Be
        }
      } : "0" !== Pe ? {
        key: `${AF}colState_noStarAlloy`,
        params: {
          sa: Pe
        }
      } : "0" !== Be ? {
        key: `${AF}colState_noGlowDust`,
        params: {
          gd: Be
        }
      } : {
        key: `${AF}colState_running`
      }
    }

    function WF(ee) {
      return ee.baf2ColP < 0 ? `${AF}colNext` : function(ee) {
        const Me = ee.baf2ColState;
        return ee.baf2ColP >= 0 && ("blocked" === Me || "noLasers" === Me || "noPower" === Me)
      }(ee) ? `${AF}colStalled` : null === YF(ee) ? `${AF}colMaking` : `${AF}colNovaIn`
    }

    function YF(ee) {
      if (ee.baf2ColP < 0 || ee.baf2ColWant <= 0) return null;
      const Me = ee.baf2ColFocusPerS * Math.min(1, ee.baf2ColDraw / ee.baf2ColWant);
      return Me > 0 ? Math.max(0, NB.NOVA_FOCUS - ee.baf2ColP) / Me : null
    }

    function TF(ee, Me) {
      const Pe = [];
      for (let Be = 1; Be <= 3; Be++) {
        const fe = [ee[0], ee[1] - Be, ee[2]];
        if (!Me(fe)) return Pe;
        Pe.push(fe)
      }
      return []
    }

    function xF(ee, Me) {
      const Pe = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Be = 0; Be < 4; Be++) {
        const fe = Be,
          Ee = OB(ee.focus, fe, NB.LASER_D);
        if (ee.lasers[Be] || !ee.open[Be] || !Me(Ee)) continue;
        const Ne = [];
        for (let Pe = 1; Pe < NB.LASER_D; Pe++) {
          const Be = OB(ee.focus, fe, Pe);
          Me(Be) || Ne.push(Be)
        }
        Pe.supports.push(...TF(Ee, Me)), 0 === Ne.length ? Pe.free.push(Ee) : (Pe.blocked.push(Ee), Pe.gaps.push(...Ne))
      }
      return Pe
    }
    const HF = NB.LASER_D - .25,
      qF = 4,
      zF = 2,
      pF = 16;
    const cF = {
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
        blendMode: aQ.g.Standard,
        soft: !0
      },
      jF = {
        green: cF,
        pink: {
          ...cF,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function sF(ee, Me) {
      const Pe = {
        ...Me.params
      };
      for (const [fe, Ee] of Object.entries(null !== (Be = Me.keys) && void 0 !== Be ? Be : {})) {
        var Be;
        Pe[fe] = ee(Ee)
      }
      return Pe
    }
    const hF = "buildAFactory2Game:",
      tF = 2 * NB.LASER_D + 1,
      eg = NB.LASER_D;

    function Mg(ee) {
      return ee(`${hF}colFocusTip`, {
        need: JF(NB.NOVA_FOCUS)
      })
    }

    function Pg(ee, Me) {
      return ee(Me.key, sF(ee, Me))
    }

    function Bg(ee) {
      const Me = ee.getStatus();
      return {
        status: Me,
        entry: Me ? ee.entryAtRoot(Me.baf2ColAt) : void 0
      }
    }

    function fg(ee, Me) {
      return {
        left: 100 * (eg + ee) / tF + "%",
        top: 100 * (eg + Me) / tF + "%"
      }
    }

    function Eg(ee) {
      let {
        status: Me,
        entry: Pe
      } = ee;
      const Be = Bf(Me.baf2ColLasers),
        fe = Bf(Me.baf2ColSpots),
        Ee = Bf(Me.baf2ColLive),
        Ne = !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.on),
        Qe = NB.LASER_D,
        Fe = [];
      for (let ie = 0; ie < 4; ie++) {
        const [ee, , Me] = mB[ie];
        if (Ee[ie]) {
          const Pe = 100 * (Qe - 1) / tF,
            Be = ee + Me > 0 ? 100 * (eg + 1) / tF : 100 * (eg - (Qe - 1)) / tF,
            fe = 100 * (eg + .35) / tF,
            Ee = 30 / tF,
            ge = 0 !== ee ? {
              left: `${Be}%`,
              width: `${Pe}%`,
              top: `${fe}%`,
              height: `${Ee}%`
            } : {
              top: `${Be}%`,
              height: `${Pe}%`,
              left: `${fe}%`,
              width: `${Ee}%`
            };
          Fe.push((0, ZE.jsx)("i", {
            className: rf()("Baf2ColDiagramBeam", {
              Off: !Ne
            }),
            style: ge
          }, `beam${ie}`))
        }
        const Pe = Be[ie] ? "Baf2ColDiagramLaser" : fe[ie] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Fe.push((0, ZE.jsx)("i", {
          className: Pe,
          style: fg(ee * Qe, Me * Qe)
        }, `spot${ie}`))
      }
      for (let ie = 0; ie < 4; ie++) {
        if (Be[ie] || !fe[ie]) continue;
        const [ee, , Pe] = mB[ie];
        for (const Be of lF(null !== (ge = Me.baf2ColGaps) && void 0 !== ge ? ge : 0, ie)) {
          var ge;
          Fe.push((0, ZE.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: fg(ee * Be, Pe * Be)
          }, `gap${ie},${Be}`))
        }
      }
      for (const [ie, , de] of null !== (Ue = null === Pe || void 0 === Pe ? void 0 : Pe.blockers) && void 0 !== Ue ? Ue : []) {
        var Ue, Ke, ke;
        const ee = ie - (null !== (Ke = null === Pe || void 0 === Pe ? void 0 : Pe.focus[0]) && void 0 !== Ke ? Ke : 0),
          Me = de - (null !== (ke = null === Pe || void 0 === Pe ? void 0 : Pe.focus[2]) && void 0 !== ke ? ke : 0);
        Fe.push((0, ZE.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: fg(ee, Me)
        }, `block${ee},${Me}`))
      }
      return (0, ZE.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Fe, (0, ZE.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Ng(ee) {
      let {
        status: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), Be = Bf(Me.baf2ColLive).filter(Boolean).length;
      return (0, ZE.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Mg(Pe),
          children: Pe(`${hF}colLadder`)
        }), (0, ZE.jsx)("ul", {
          children: [1, 2, 3, 4].map((ee => (0, ZE.jsx)("li", {
            className: rf()({
              On: ee === Be
            }),
            children: Pe(`${hF}colLadderChip`, {
              lasers: String(ee),
              time: wF(ee)
            })
          }, ee)))
        })]
      })
    }

    function Qg(ee) {
      let {
        item: Me,
        Gg: Pe,
        need: Be,
        cap: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), Ne = Math.min(Pe, Be);
      return (0, ZE.jsxs)("li", {
        className: rf()("Baf2ColTile", {
          Short: Pe < Be
        }),
        children: [(0, ZE.jsx)(Fg, {
          item: Me
        }), (0, ZE.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Ee(`${hF}colOutOf`, {
            amount: String(Ne),
            cap: String(Be)
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, ZE.jsx)("i", {
            style: {
              width: 100 * Ne / Be + "%"
            }
          })
        }), Pe > Be && (0, ZE.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Ee(`${hF}colIntakeHeld`, {
            amount: String(Pe),
            cap: String(fe)
          })
        })]
      })
    }

    function Fg(ee) {
      let {
        item: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)();
      return (0, ZE.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, eE.c)(Pe, Me)
        })]
      })
    }

    function gg(ee) {
      switch (ee.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Ug(ee) {
      var Me, Pe, fe;
      let {
        store: Ee,
        close: Ne
      } = ee;
      const {
        t: Qe
      } = (0, vf.A)(), Fe = GN(), {
        status: ge,
        entry: Ue
      } = function(ee) {
        const [Me, Pe] = (0, Be.useState)((() => Bg(ee)));
        return (0, Be.useEffect)((() => (Pe(Bg(ee)), ee.subscribe((() => {
          Pe(Bg(ee))
        })))), [ee]), Me
      }(Ee), [Ke, ke] = (0, Be.useState)(null), ie = null === ge || void 0 === ge ? void 0 : ge.baf2ColHold;
      (0, Be.useEffect)((() => {
        ke(null)
      }), [ie]);
      const de = (0, Be.useRef)({
          p: -1,
          n: 0
        }),
        me = null !== (Me = null === ge || void 0 === ge ? void 0 : ge.baf2ColP) && void 0 !== Me ? Me : -1;
      me < de.current.p && de.current.n++, de.current.p = me;
      const Oe = (0, Be.useRef)(null),
        [Re] = (0, Be.useState)((() => {
          return (ee = Ee.heldAtOpen()) === gB || ee === UB ? {
            key: `${AF}colBeltItIn`,
            item: ee
          } : null;
          var ee
        }));
      if (!ge) return null;
      const ue = ge.baf2ColMember,
        Ze = ge.baf2ColP >= 0,
        Se = function(ee, Me) {
          if (ee.baf2ColP >= 0 && ee.baf2ColDraw > 0) {
            const Me = ee.baf2ColWant > 0 ? Math.min(1, ee.baf2ColDraw / ee.baf2ColWant) : 0;
            return {
              focus: ee.baf2ColFocusPerS * Me,
              draw: ee.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ee.baf2ColState && Me && Me.draw > 0 ? {
            ...Me,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(ge, Oe.current);
      Oe.current = Se.draw > 0 ? Se : null;
      const re = "slowed" === ge.baf2ColState || "noPower" === ge.baf2ColState,
        Ie = YF(ge),
        De = null !== Ke && void 0 !== Ke ? Ke : ge.baf2ColHold,
        be = function(ee) {
          var Me, Pe;
          return "idle" === ee.baf2ColRxState ? null : null !== (Me = null === (Pe = yF(ee)) || void 0 === Pe ? void 0 : Pe.fix) && void 0 !== Me ? Me : null
        }(ge),
        ve = null === be && null === Re ? function(ee) {
          var Me;
          const Pe = ee.baf2ColSentTo;
          if (!Pe) return null;
          const Be = null !== (Me = ee.baf2ColSentHeld) && void 0 !== Me ? Me : null;
          return {
            key: null === Be ? `${AF}colNovaSentToMachine` : `${AF}colNovaSentTo`,
            target: Pe,
            Gg: Be
          }
        }(ge) : null,
        ne = Ze ? Qe(`${hF}colFocusOf`, {
          focus: JF(ge.baf2ColP),
          need: JF(NB.NOVA_FOCUS)
        }) : null;
      return (0, ZE.jsx)(mN.c, {
        close: Ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, ZE.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, ZE.jsx)(Af.d, {
                  itemName: QB,
                  amount: 0
                })
              }), (0, ZE.jsxs)("div", {
                children: [(0, ZE.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, eE.c)(Qe, QB)
                }), (0, ZE.jsx)("p", {
                  children: Pg(Qe, LF(ge))
                })]
              })]
            }), (0, ZE.jsx)(ON.n, {
              onClick: Ne
            })]
          }), (0, ZE.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, ZE.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, ZE.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, ZE.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Qe(WF(ge), {
                    time: null === Ie ? "" : RE(Qe, Ie)
                  })
                }), (0, ZE.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, ZE.jsx)("i", {
                    style: {
                      width: (Ze ? 100 * ge.baf2ColP / NB.NOVA_FOCUS : 0) + "%"
                    }
                  }, de.current.n)
                }), (0, ZE.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, ZE.jsxs)("span", {
                    title: Mg(Qe),
                    children: [(0, ZE.jsx)("b", {
                      children: JF(Se.focus)
                    }), " ", Qe(`${hF}colFocusPerS`)]
                  }), (0, ZE.jsxs)("span", {
                    className: rf()("Baf2ColDraw", {
                      Short: re
                    }),
                    children: [(0, ZE.jsx)(nf.c, {
                      name: "bolt"
                    }), re ? Qe(`${hF}colDrawOf`, {
                      draw: JF(ge.baf2ColDraw),
                      want: JF(ge.baf2ColWant)
                    }) : Qe(`${hF}colPowerPerS`, {
                      rate: JF(Se.draw)
                    })]
                  }), null !== ne && (0, ZE.jsx)("span", {
                    className: "Soft",
                    children: ne
                  })]
                })]
              }), (0, ZE.jsx)("p", {
                className: rf()("Baf2ColState", gg(ge)),
                children: Pg(Qe, CF(ge))
              }), null !== be && (0, ZE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Qe(be)
              }), null === be && null !== Re && (0, ZE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Qe(Re.key, {
                  item: (0, eE.c)(Qe, Re.item)
                })
              }), ve && (0, ZE.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Qe(ve.key, {
                  target: (0, eE.c)(Qe, ve.target),
                  amount: String(null !== (Pe = ve.Gg) && void 0 !== Pe ? Pe : 0)
                })
              }), (0, ZE.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, ZE.jsx)(Qg, {
                  item: gB,
                  Gg: ge.baf2ColSa,
                  need: NB.NOVA_SA,
                  cap: NB.SA_CAP
                }), (0, ZE.jsx)(Qg, {
                  item: UB,
                  Gg: ge.baf2ColGd,
                  need: NB.NOVA_GD,
                  cap: NB.GD_CAP
                }), (0, ZE.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, ZE.jsx)(Fg, {
                    item: "Nova Matter"
                  }), (0, ZE.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Qe(`${hF}colNovaHeld`, {
                      amount: String(ge.baf2ColOut),
                      cap: String(NB.OUT_CAP)
                    })
                  }), ue && (0, ZE.jsx)(ON.o, {
                    className: "Baf2ColTake",
                    disabled: 0 === ge.baf2ColOut,
                    onClick: () => {
                      Fe.send(oF(ge, "take"))
                    },
                    children: Qe(`${hF}colTake`)
                  })]
                })]
              }), ue && (0, ZE.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": De,
                className: rf()("Baf2ColHold", {
                  On: De
                }),
                onClick: ee => {
                  ee.detail > 0 && ee.currentTarget.blur(), ke(!De), Fe.send(oF(ge, "hold " + (De ? 0 : 1)))
                },
                children: [(0, ZE.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, ZE.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, ZE.jsx)("b", {
                    children: Qe(`${hF}colHold`)
                  }), (0, ZE.jsx)("span", {
                    children: Qe(`${hF}colHoldNote`)
                  })]
                })]
              })]
            }), (0, ZE.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, ZE.jsx)(Eg, {
                status: ge,
                entry: Ue
              }), (0, ZE.jsx)("ul", {
                className: "Baf2ColSlots",
                children: VF(ge.baf2ColLasers, ge.baf2ColSpots, ge.baf2ColLive, Se.beamsOn, null !== (fe = ge.baf2ColGaps) && void 0 !== fe ? fe : 0).map((ee => (0, ZE.jsxs)("li", {
                  className: ee.tone,
                  children: [(0, ZE.jsx)("b", {
                    children: Pg(Qe, ee.title)
                  }), null !== ee.hint && (0, ZE.jsx)("span", {
                    children: Pg(Qe, ee.hint)
                  })]
                }, ee.dir)))
              }), (0, ZE.jsx)(Ng, {
                status: ge
              })]
            })]
          })]
        })
      })
    }
    const Kg = "buildAFactory2Game:",
      kg = 36e5,
      ig = 864e5;

    function dg(ee, Me, Pe) {
      return Math.max(0, Math.ceil((ee + Me - Math.max(Pe, ee)) / 1e3))
    }

    function mg(ee) {
      return ee.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function Og(ee) {
      return "Homestead" === ee
    }

    function Rg(ee) {
      return function(ee) {
        let Me = 0;
        for (const Pe of ee) {
          const ee = /^Island ([1-9]\d{0,5})$/.exec(Pe);
          ee && (Me = Math.max(Me, Number(ee[1])))
        }
        return `Island ${Me+1}`
      }(ee.map((ee => ee.baf2IslandName)))
    }

    function ug(ee, Me) {
      return function(ee) {
        return `${Kg}islandsBlocked${ee[0].toUpperCase()}${ee.slice(1)}`
      }("degraded" === ee && 0 === Me ? "stuck" : ee)
    }

    function Zg(ee) {
      return ee.filter((ee => {
        var Me;
        return !ee.baf2IslandActive && void 0 === ee.baf2IslandUnreadable && void 0 === (null === (Me = ee.baf2IslandCoop) || void 0 === Me ? void 0 : Me.baf2CoopState)
      })).length
    }

    function Sg(ee) {
      return "coopMoving" === ee || "coopUnreachable" === ee
    }

    function rg(ee, Me) {
      const Pe = Me > 0;
      return {
        change: null === ee && !Pe,
        switch: (null === ee || "degraded" === ee || Sg(ee)) && !Pe,
        rename: "loading" !== ee && "degraded" !== ee && "stuck" !== ee
      }
    }

    function Ig(ee, Me) {
      return void 0 === ee || "corrupt" === ee && Me
    }
    const Dg = AN;

    function bg(ee, Me, Pe) {
      if (null !== ee && void 0 !== ee && ee.untilGone) {
        var Be;
        return !("dismiss" === ee.untilGone && void 0 === (null === (Be = Me.baf2IslandCoop) || void 0 === Be ? void 0 : Be.baf2CoopState)) && Pe - ee.atMs < 32500
      }
      return void 0 !== ee && Pe - ee.atMs < Dg && Me.baf2IslandName === ee.from
    }
    const vg = AN;

    function ng(ee) {
      return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.core : "islands" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.backToCore : void 0
    }

    function Ag(ee) {
      return `\0${ee}\0`
    }

    function ag(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Be = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Ee of Object.keys(Pe)) Be[Ee] = Ag(Ee);
      let fe = Object.keys(Be).length > 0 ? ee(Me, Be) : ee(Me);
      for (const [Ee, Ne] of Object.entries(Pe)) fe = fe.split(Ag(Ee)).join(Ne);
      return fe
    }

    function og(ee, Me) {
      return ee ? Me ? "enabled" : "disabled" : "hidden"
    }
    const wg = {
      removed: `${Kg}islandsCoopRemoved`,
      deleted: `${Kg}islandsCoopDeleted`,
      notReady: `${Kg}islandsCoopNotReady`,
      gone: `${Kg}islandsCoopGone`
    };

    function Jg(ee) {
      var Me;
      return "member" !== (null === (Me = ee.baf2IslandCoop) || void 0 === Me ? void 0 : Me.baf2CoopRole) && "newer" !== ee.baf2IslandUnreadable
    }

    function Xg(ee, Me, Pe, Be, fe, Ee) {
      const Ne = ee.baf2IslandActive,
        Qe = ee.baf2IslandUnreadable,
        Fe = ee.baf2IslandCoop,
        ge = function(ee, Me, Pe) {
          return {
            switch: ee.switch && void 0 === Me,
            delete: ee.change && Ig(Me, Pe)
          }
        }(Me, Qe, Be),
        Ue = Ne && void 0 !== Fe && void 0 === Fe.baf2CoopState && "coopUnreachable" === Ee,
        Ke = {
          switch: og((!Ne || Ue) && void 0 === Qe, Ue || ge.switch),
          switchLabel: Ue ? "tryAgain" : "switch",
          rename: og(!0, Me.rename),
          delete: og(!Ne, ge.delete),
          deleteWaits: !Ne && Ig(Qe, Be),
          people: og(void 0 !== ee.baf2IslandInvitable || fe && Ne && void 0 === Qe && void 0 === Fe, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        ke = !Ne && ge.delete;
      if (void 0 === Fe) return Pe ? {
        ...Ke,
        delete: og(!Ne, !1),
        deleteWaits: !1,
        note: ke ? {
          key: `${Kg}islandsCoopKeepOwn`
        } : null
      } : Ke;
      const ie = Fe.baf2CoopState,
        de = Fe.baf2CoopMembers.length > 1,
        me = {
          ...Ke,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== ie && "member" === Fe.baf2CoopRole) return {
        ...me,
        dismiss: og(!0, Me.rename),
        note: {
          key: wg[ie],
          names: {
            owner: Fe.baf2CoopOwner
          }
        }
      };
      if (void 0 !== ie) {
        let ee = {
          key: `${Kg}islandsCoopOwnLost`
        };
        return ke && de ? ee = {
          key: `${Kg}islandsCoopDeleteMembers`
        } : ke && Pe && (ee = {
          key: `${Kg}islandsCoopKeepOwn`
        }), {
          ...me,
          delete: og(!Ne, ge.delete && !de && !Pe),
          deleteWaits: Ke.deleteWaits && !de && !Pe,
          note: ee
        }
      }
      if ("member" === Fe.baf2CoopRole) return {
        ...Ke,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: og(!0, Ne ? Me.switch : Me.rename)
      };
      const Oe = Fe.baf2CoopManageHere;
      let Re = null;
      var ue;
      Oe || Ne ? ke && de ? Re = {
        key: `${Kg}islandsCoopDeleteMembers`
      } : ke && Pe && (Re = {
        key: `${Kg}islandsCoopKeepOwn`
      }) : Re = {
        key: null !== (ue = Fe.baf2CoopLeft) && void 0 !== ue && ue.length ? `${Kg}islandsCoopManageThereClaim` : `${Kg}islandsCoopManageThere`
      };
      return {
        ...Ke,
        rename: og(!0, Me.rename && Oe),
        delete: og(!Ne, ge.delete && !de && !Pe),
        deleteWaits: Ke.deleteWaits && !de && !Pe,
        people: "enabled",
        peopleLabel: "players",
        unshare: og(Oe && Ne && !de, Me.change),
        remove: Oe,
        note: Re
      }
    }

    function lg(ee) {
      var Me;
      const Pe = ee.baf2IslandCoop;
      if ("owner" !== (null === Pe || void 0 === Pe ? void 0 : Pe.baf2CoopRole) || void 0 !== Pe.baf2CoopState || null === (Me = Pe.baf2CoopLeft) || void 0 === Me || !Me.length) return null;
      const Be = ee.baf2IslandActive && Pe.baf2CoopManageHere;
      return {
        left: Pe.baf2CoopLeft,
        claim: Be,
        goThere: !Be && Pe.baf2CoopManageHere
      }
    }

    function Gg(ee) {
      return ee.baf2CoopMembers.length >= ee.baf2CoopMax
    }

    function Vg(ee, Me, Pe) {
      return void 0 !== ee && Me < ee.answer && Pe - ee.atMs < Dg
    }
    const yg = "buildAFactory2Game:";

    function Lg(ee, Me) {
      return {
        onKeyDown: Pe => {
          Pe.stopPropagation(), Pe.nativeEvent.isComposing || 229 === Pe.nativeEvent.keyCode || ("Enter" === Pe.key ? (Pe.preventDefault(), ee()) : "Escape" === Pe.key && (Pe.preventDefault(), Me()))
        }
      }
    }

    function Cg(ee) {
      return {
        onKeyDown: Me => {
          "Escape" !== Me.key || Me.nativeEvent.isComposing || (Me.preventDefault(), Me.stopPropagation(), ee())
        }
      }
    }

    function Wg(ee) {
      ee.currentTarget.select()
    }

    function Yg(ee, Me) {
      (0, Be.useEffect)((() => {
        var Pe;
        ee && (null === (Pe = Me.current) || void 0 === Pe || Pe.scrollIntoView({
          block: "nearest"
        }))
      }), [ee, Me])
    }

    function Tg(ee) {
      const [Me, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        const Me = document.querySelector(".UiRequests"),
          Be = ee.current;
        if (!Me || !Be || "undefined" === typeof ResizeObserver) return;
        const fe = () => {
          const ee = Me.getBoundingClientRect(),
            fe = Be.getBoundingClientRect(),
            Ee = Be.parentElement,
            Ne = Ee && parseFloat(getComputedStyle(Ee).paddingTop) || 0,
            Qe = function(ee, Me, Pe, Be) {
              if (!ee || ee.height <= 0 || ee.right <= Me.left || ee.left >= Me.right) return null;
              const fe = Math.max(Be, ee.bottom + 8);
              return {
                marginTop: Math.round(fe - Be),
                maxHeight: Math.max(0, Math.floor(Pe - fe - Be))
              }
            }(ee, fe, window.innerHeight, Ne);
          Pe((ee => (null === ee || void 0 === ee ? void 0 : ee.marginTop) === (null === Qe || void 0 === Qe ? void 0 : Qe.marginTop) && (null === ee || void 0 === ee ? void 0 : ee.maxHeight) === (null === Qe || void 0 === Qe ? void 0 : Qe.maxHeight) ? ee : Qe))
        };
        fe();
        const Ee = new ResizeObserver(fe);
        return Ee.observe(Me), window.addEventListener("resize", fe), () => {
          Ee.disconnect(), window.removeEventListener("resize", fe)
        }
      }), [ee]), Me
    }

    function xg() {
      (0, Be.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Hg(ee) {
      (0, Be.useEffect)((() => {
        var Me;
        null === (Me = ee.current) || void 0 === Me || Me.focus()
      }), [ee])
    }

    function qg(ee) {
      const [Me, Pe] = (0, Be.useState)(Date.now);
      return (0, Be.useEffect)((() => {
        const Me = window.setInterval((() => {
          Pe(Date.now())
        }), ee);
        return () => {
          window.clearInterval(Me)
        }
      }), [ee]), Me
    }

    function zg(ee) {
      let {
        tier: Me,
        t: Pe
      } = ee;
      const {
        kind: Be,
        short: fe
      } = Oe(Me), Ee = ie(Me, de), Ne = Pe(`${yg}${Ee.key}`, {
        ...Ee.params,
        name: Pe(`${yg}${Re(Me).nameKey}`)
      });
      return (0, ZE.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, ZE.jsx)("span", {
          className: rf()("Baf2IslandTierPip", {
            Stage: "tier" !== Be
          }),
          "aria-hidden": "true",
          children: fe
        }), Ne]
      })
    }

    function pg(ee) {
      let {
        note: Me,
        className: Pe,
        t: Be
      } = ee;
      return (0, ZE.jsx)("p", {
        className: rf()("Baf2IslandNote", Pe),
        children: ag(Be, Me.key, Me.names, Me.params)
      })
    }
    const cg = "buildAFactory2Game:";

    function jg(ee) {
      let {
        message: Me,
        arrivedAtMs: Pe,
        close: fe,
        leave: Ee
      } = ee;
      const Ne = GN(),
        {
          t: Qe
        } = (0, vf.A)(),
        Fe = qg(1e3),
        ge = (0, Be.useRef)(null);
      xg(), (0, Be.useEffect)((() => {
        var ee;
        null === (ee = ge.current) || void 0 === ee || ee.focus()
      }), []);
      const Ue = dg(Pe, Me.baf2TransferInMs, Fe),
        Ke = Pe + Me.baf2TransferInMs - 1e3,
        [ke, ie] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        const ee = window.setTimeout((() => {
          ie(Ke)
        }), Math.max(0, Ke - Date.now()));
        return () => {
          window.clearTimeout(ee)
        }
      }), [Ke]);
      const de = ke === Ke || Fe >= Ke,
        me = Me.baf2TransferIsland,
        Oe = Me.baf2TransferOwner;
      return (0, ZE.jsx)(mN.c, {
        close: fe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, ZE.jsxs)("section", {
          ref: ge,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Oe ? ag(Qe, `${cg}islandsTransferOwn`, {
                  island: me
                }) : ag(Qe, `${cg}islandsTransfer`, {
                  island: me,
                  owner: Oe
                })
              }), (0, ZE.jsx)("p", {
                children: de ? Qe(`${cg}islandsTransferNow`) : Qe(`${cg}islandsTransferIn`, {
                  time: RE(Qe, Ue)
                })
              })]
            }), (0, ZE.jsx)(ON.n, {
              ariaLabel: Qe(`${cg}islandsClose`),
              onClick: fe
            })]
          }), !de && (0, ZE.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, ZE.jsx)("p", {
              className: "Baf2TransferNote",
              children: Qe(`${cg}islandsTransferNote`)
            }), (0, ZE.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, ZE.jsx)(ON.h, {
                onClick: () => {
                  Ne.send("baf2coopstay"), Ee()
                },
                children: Qe(`${cg}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var sg = Pe(1697),
      hg = Pe(1280),
      tg = Pe.n(hg);
    const eU = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const MU = "buildAFactory2Game:",
      PU = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function BU(ee, Me, Pe) {
      return void 0 === Me ? Pe : "string" === typeof Me ? Me : Array.isArray(Me) ? Me.map((Me => "string" === typeof Me ? Me : "translationKey" in Me ? ee(Me.translationKey) : "")).join("") : ee(Me.translationKey)
    }

    function fU(ee) {
      const Me = {};
      for (const [Pe, Be] of Object.entries(null !== ee && void 0 !== ee ? ee : {})) Me[Pe] = Be < 0 ? OE(Be) : Be.toLocaleString("en-US");
      return Me
    }

    function EU(ee, Me) {
      const Pe = Me ? "touch" : "mouse";
      return {
        use: ee(`${MU}lookUse_${Pe}`),
        Use: ee(`${MU}lookUseStart_${Pe}`)
      }
    }
    const NU = (0, Be.memo)((function(ee) {
      let {
        item: Me
      } = ee;
      return (0, ZE.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, ZE.jsx)(Af.d, {
          itemName: Me,
          amount: 0
        })
      })
    }));

    function QU(ee) {
      let {
        label: Me,
        percent: Pe,
        progress: Be
      } = ee;
      return (0, ZE.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${Me}: ${Be}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Pe,
          children: (0, ZE.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Pe}%`
            }
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Be
        })]
      })
    }

    function FU(ee) {
      let {
        chips: Me
      } = ee;
      return (0, ZE.jsx)("span", {
        className: "Baf2QuestChips",
        children: Me.map((ee => {
          let [Me, Pe, Be] = ee;
          const fe = Pe >= Be;
          return (0, ZE.jsxs)("span", {
            className: rf()("Baf2QuestChip", {
              Met: fe
            }),
            children: [(0, ZE.jsx)(NU, {
              item: Me
            }), (0, ZE.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: fe ? `\u2713${Be}` : `${Pe}/${Be}`
            })]
          }, Me)
        }))
      })
    }

    function gU(ee, Me) {
      const {
        key: Pe,
        params: Be
      } = ie(Me, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ee(`${MU}${Pe}`, {
        ...Be,
        name: ee(`${MU}${Re(Me).nameKey}`)
      })
    }

    function UU(ee) {
      let {
        core: Me,
        t: Pe
      } = ee;
      const [Be, fe] = Me, Ee = fe > 0 ? Math.floor(100 * Be / fe) : 100;
      return (0, ZE.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Pe(`${MU}questCoreLabel`, {
          have: String(Be),
          need: String(fe)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ee,
        children: [(0, ZE.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Pe(`${MU}questCore`, {
            percent: String(Ee)
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, ZE.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Ee}%`
            }
          })
        })]
      })
    }

    function KU(ee) {
      let {
        rows: Me,
        t: Pe
      } = ee;
      const Be = Me.filter((ee => ee.done)).length;
      return (0, ZE.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Pe(`${MU}questStepsProgress`, {
          done: String(Be),
          total: String(Me.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": Me.length,
        "aria-valuenow": Be,
        children: Me.map((ee => (0, ZE.jsx)("span", {
          className: rf()("Baf2QuestSegment", {
            Done: ee.done,
            Current: ee.current
          })
        }, ee.id)))
      })
    }
    const kU = (0, Be.memo)(dU, iU);

    function iU(ee, Me) {
      const Pe = Pe => ee.view.itemNames[Pe] === Me.view.itemNames[Pe];
      return ee.t === Me.t && ee.extra === Me.extra && (null === ee.row.item || Pe(ee.row.item)) && ee.row.madeFor.every(Pe) && ee.row.also.every(Pe) && tg()(ee.row, Me.row)
    }

    function dU(ee) {
      let {
        row: Me,
        view: Pe,
        t: Be,
        extra: fe
      } = ee;
      const {
        isTouchScreen: Ee
      } = (0, uf.o)(["isTouchScreen"]), Ne = Me.item ? function(ee, Me, Pe) {
        return 1 !== Pe && eU.has(ee) ? bf(Me) : null
      }(Me.key, Me.item, Me.total) : null, Qe = Ne ? Be(Ne) : Me.item ? BU(Be, Pe.itemNames[Me.item], Me.item) : "", Fe = Me.also.map((ee => BU(Be, Pe.itemNames[ee], ee))), ge = Fe.join(", "), Ue = function(ee, Me) {
        var Pe;
        return Me.length < 2 ? null !== (Pe = Me[0]) && void 0 !== Pe ? Pe : "" : ee(`${MU}listAnd`, {
          rest: Me.slice(0, -1).join(ee(`${MU}listComma`)),
          last: Me[Me.length - 1]
        })
      }(Be, [Qe, ...Fe]), Ke = Be(`${MU}${Me.key}`, {
        ...EU(Be, Ee),
        ...fU(Me.params),
        item: Qe,
        also: ge,
        itemList: Ue,
        total: String(Me.total)
      }), [ke, ...ie] = Ke.split("\n"), de = Me.total > 1 && !Me.done && !Me.away;
      return (0, ZE.jsxs)("li", {
        className: rf()("Baf2QuestStep", {
          Done: Me.done,
          Current: Me.current,
          JustFinished: Me.justFinished,
          Away: Me.away
        }),
        children: [!Me.done && null !== Me.item && (0, ZE.jsx)(NU, {
          item: Me.item
        }), (Me.done || null === Me.item) && (0, ZE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: Me.done ? "\u2713" : "\u25cb"
        }), (0, ZE.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, ZE.jsx)("strong", {
            children: ke
          }), ie.length > 0 && (0, ZE.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: ie.join(" ")
          }), !Me.done && Me.madeFor.length > 0 && (0, ZE.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Be("buildAFactory2Game:questRowFor", {
              items: Me.madeFor.map((ee => BU(Be, Pe.itemNames[ee], ee))).join(" \u2192 ")
            })
          }), de && (0, ZE.jsx)(QU, {
            label: ke,
            percent: Math.round(100 * Me.amount / Me.total),
            progress: `${Me.amount.toLocaleString("en-US")}/${Me.total.toLocaleString("en-US")}`
          }), !Me.done && !Me.away && Me.chips && Me.chips.length > 0 && (0, ZE.jsx)(FU, {
            chips: Me.chips
          }), fe]
        })]
      })
    }
    const mU = "buildAFactory2Game:",
      OU = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      RU = {
        on: `${mU}tutorialButtonOn`,
        hud: `${mU}tutorialButtonHud`,
        off: `${mU}tutorialButtonOff`
      },
      uU = {
        on: `${mU}tutorialPickedOn`,
        hud: `${mU}tutorialPickedHud`,
        off: `${mU}tutorialPickedOff`
      };
    class ZU {
      constructor(ee, Me, Pe) {
        this.commands = ee, this.quests = Me, this.toasts = Pe
      }
      next() {
        const ee = function(ee) {
            return Je[(Je.indexOf(ee) + 1) % Je.length]
          }(this.quests.get().tutorial),
          Me = this.quests.setTutorial(ee);
        this.commands.send(`baf2tutorial ${ee} ${Me}`), this.toasts.show({
          baf2ToastText: [(0, le.fe)({
            translationKey: uU[ee]
          }, le.D.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function SU(ee, Me) {
      let [Pe, Be] = Me;
      return ee(`${MU}${Pe}`, fU(Be))
    }

    function rU(ee) {
      let [Me, Pe] = ee;
      return Me + JSON.stringify(Pe)
    }

    function IU(ee) {
      let {
        goal: Me,
        t: Pe
      } = ee;
      return Me ? (0, ZE.jsx)("span", {
        className: "Baf2BookGoal",
        children: Pe(`${MU}${Me}`)
      }) : null
    }

    function DU(ee) {
      let {
        view: Me,
        t: Pe
      } = ee;
      if (!Me.name) return null;
      const Be = Yf(Me.rows);
      return (0, ZE.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Pe(`${MU}currentQuest`)
        }), (0, ZE.jsx)("strong", {
          className: "Baf2BookTitle",
          children: SU(Pe, Me.name)
        }), (0, ZE.jsx)(IU, {
          goal: Me.goal,
          t: Pe
        }), Be.length > 1 && (0, ZE.jsx)(KU, {
          rows: Be,
          t: Pe
        }), (0, ZE.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: Me.rows.map((ee => (0, ZE.jsx)(kU, {
            row: ee,
            view: Me,
            t: Pe
          }, ee.id)))
        }), Me.reward && (0, ZE.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Pe(`${MU}questReward`), (0, ZE.jsx)(NU, {
            item: Me.reward
          }), BU(Pe, Me.itemNames[Me.reward], Me.reward)]
        })]
      })
    }

    function bU(ee) {
      let {
        quest: Me,
        upcoming: Pe,
        t: Be
      } = ee;
      return (0, ZE.jsxs)("li", {
        className: rf()("Baf2BookQuest", {
          Done: Me[3],
          Upcoming: Pe
        }),
        children: [(0, ZE.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: Me[3] ? "\u2713" : "\u25cb"
        }), (0, ZE.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, ZE.jsx)("strong", {
            className: "Baf2BookTitle",
            children: SU(Be, Me)
          }), (0, ZE.jsx)(IU, {
            goal: Me[2],
            t: Be
          })]
        })]
      })
    }

    function vU(ee) {
      let {
        done: Me,
        total: Pe,
        t: Be
      } = ee;
      const fe = Pe > 0 ? Math.round(100 * Me / Pe) : 0,
        Ee = Be(`${MU}questBookChapterProgress`, {
          done: String(Me),
          total: String(Pe)
        });
      return (0, ZE.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Ee,
          "aria-valuemin": 0,
          "aria-valuemax": Pe,
          "aria-valuenow": Me,
          children: (0, ZE.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${fe}%`
            }
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Ee
        })]
      })
    }

    function nU(ee) {
      let {
        view: Me,
        tier: Pe,
        quests: Be,
        t: fe
      } = ee;
      const Ee = Pe === Me.tier,
        Ne = (null !== Be && void 0 !== Be ? Be : []).filter((ee => !ee[4])),
        Qe = (null !== Be && void 0 !== Be ? Be : []).filter((ee => ee[4])),
        Fe = Ne.filter((ee => ee[3])).length,
        ge = Ee && Me.name ? rU(Me.name) : null,
        Ue = Ne.findIndex((ee => !ee[3] && rU(ee) === ge));
      return (0, ZE.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, ZE.jsx)("h3", {
            children: gU(fe, Pe)
          }), Ne.length > 0 && (0, ZE.jsx)(vU, {
            done: Fe,
            total: Ne.length,
            t: fe
          }), Ee && Me.core && (0, ZE.jsx)(UU, {
            core: Me.core,
            t: fe
          })]
        }), (0, ZE.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Be && Ee && (0, ZE.jsx)(DU, {
            view: Me,
            t: fe
          }), Ne.map(((ee, Pe) => Pe === Ue ? (0, ZE.jsx)(DU, {
            view: Me,
            t: fe
          }, rU(ee)) : (0, ZE.jsx)(bU, {
            quest: ee,
            upcoming: !ee[3],
            t: fe
          }, rU(ee))))]
        }), Ee && Me.side && (0, ZE.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, ZE.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: fe(`${MU}questSide`)
          }), (0, ZE.jsx)("strong", {
            className: "Baf2BookTitle",
            children: SU(fe, Me.side.name)
          }), (0, ZE.jsx)(IU, {
            goal: Me.side.goal,
            t: fe
          }), (0, ZE.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, ZE.jsx)(kU, {
              row: Me.side.row,
              view: Me,
              t: fe
            })
          })]
        }), Qe.length > 0 && (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: fe(`${MU}questBookSidesDone`)
          }), (0, ZE.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Qe.map((ee => (0, ZE.jsx)(bU, {
              quest: ee,
              upcoming: !1,
              t: fe
            }, rU(ee))))
          })]
        })]
      })
    }

    function AU(ee) {
      var Me, Pe, Ee;
      let {
        store: Ne,
        tutorial: Qe,
        close: Fe
      } = ee;
      const {
        t: ge
      } = (0, vf.A)(), Ke = (0, sg.i)(lf, Ne.get()), ke = null !== (Me = Ke.tier) && void 0 !== Me ? Me : 1, [ie, de] = (0, Be.useState)(null), Re = (null === ie || void 0 === ie ? void 0 : ie.at) === ke ? ie.tier : ke, ue = (0, Be.useRef)(null), Ze = null !== Ke.chapters;
      (0, Be.useEffect)((() => {
        var ee;
        ue.current && (ue.current.scrollTop = 0);
        const Me = null === (ee = ue.current) || void 0 === ee ? void 0 : ee.querySelector(".Baf2BookQuest.Current");
        if (ue.current && Me) {
          const ee = Me.getBoundingClientRect().bottom - ue.current.getBoundingClientRect().bottom;
          ee > 0 && (ue.current.scrollTop += Math.min(ee, Me.getBoundingClientRect().top - ue.current.getBoundingClientRect().top))
        }
      }), [Re, Ze]);
      const Se = null === (Pe = Ke.chapters) || void 0 === Pe ? void 0 : Pe.find((ee => {
        let [Me] = ee;
        return Me === Re
      }));
      return (0, ZE.jsx)(mN.c, {
        close: Fe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: PU,
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: ge(`${MU}questBookTitle`)
            }), (0, ZE.jsx)(ON.o, {
              className: "Baf2BookTutorialButton",
              disabled: !Ke.tutorialKnown,
              ariaLabel: ge(RU[Ke.tutorial]),
              title: ge(RU[Ke.tutorial]),
              onClick: () => {
                Qe.next()
              },
              children: (0, ZE.jsx)(nf.c, {
                name: OU[Ke.tutorial]
              })
            }), (0, ZE.jsx)(ON.n, {
              onClick: Fe
            })]
          }), (0, ZE.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": ge(`${MU}questBookChapters`),
            "data-pad-initial-area": !0,
            children: fe.slice(0, Ue()).map(((ee, Me) => {
              const Pe = Me + 1,
                {
                  kind: Be,
                  short: fe
                } = Oe(Pe),
                Ee = me(Pe, ke),
                Ne = Ee ? ge(`${MU}coreAtomicHidden`) : gU(ge, Pe);
              return (0, ZE.jsx)("li", {
                children: (0, ZE.jsx)("button", {
                  type: "button",
                  className: rf()({
                    Stage: "tier" !== Be,
                    Atomic: "atomic" === Be,
                    Current: Pe === ke,
                    Selected: Pe === Re
                  }),
                  disabled: Pe > ke,
                  "aria-pressed": Pe === Re,
                  "aria-label": Ne,
                  title: Ee ? void 0 : Ne,
                  onClick: () => {
                    de({
                      tier: Pe,
                      at: ke
                    })
                  },
                  children: Ee ? "?" : fe
                })
              }, ee.nameKey)
            }))
          }), (0, ZE.jsxs)("div", {
            ref: ue,
            className: "Baf2BookBody",
            children: [Cf(Ke) && Re === ke && (0, ZE.jsx)("p", {
              className: "Baf2BookEmpty",
              children: ge(`${MU}questBookAllDone`)
            }), (0, ZE.jsx)(nU, {
              view: Ke,
              tier: Re,
              quests: null !== (Ee = null === Se || void 0 === Se ? void 0 : Se[1]) && void 0 !== Ee ? Ee : null,
              t: ge
            })]
          })]
        })
      })
    }
    const aU = "buildAFactory2Game:";

    function oU(ee) {
      let {
        tiers: Me,
        from: Pe,
        tier: Be,
        shown: fe,
        ki: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Qe = Me.map(((ee, Me) => {
        const Qe = Pe + Me,
          {
            kind: Fe,
            short: ge
          } = Oe(Qe),
          Ue = me(Qe, Be);
        return (0, ZE.jsx)("li", {
          children: (0, ZE.jsx)("button", {
            type: "button",
            className: rf()({
              Stage: "tier" !== Fe,
              Silhouette: Ue,
              Reached: Qe <= Be,
              Current: Qe === Be,
              Next: Qe === Be + 1,
              Selected: Qe === fe
            }),
            disabled: Ue,
            "aria-pressed": Qe === fe,
            "aria-label": Ue ? Ne(`${aU}coreAtomicHidden`) : void 0,
            title: Ue ? void 0 : Ne(`${aU}${ee.nameKey}`),
            onClick: () => {
              Ee(Qe)
            },
            children: Ue ? "?" : ge
          })
        }, ee.nameKey)
      }));
      return (0, ZE.jsx)(ZE.Fragment, {
        children: Qe
      })
    }

    function wU(ee) {
      let {
        id: Me,
        label: Pe,
        tiers: Be,
        from: fe,
        ...Ee
      } = ee;
      return (0, ZE.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, ZE.jsx)("span", {
          id: Me,
          className: "Baf2CoreLadderLabel",
          children: Pe
        }), (0, ZE.jsx)("ol", {
          "aria-labelledby": Me,
          children: (0, ZE.jsx)(oU, {
            ...Ee,
            tiers: Be,
            from: fe
          })
        })]
      })
    }

    function JU(ee) {
      const {
        t: Me
      } = (0, vf.A)(), Pe = fe.findIndex((ee => void 0 !== ee.stage)), Be = fe.findIndex((ee => void 0 !== ee.reactorTier)), Ee = Pe < 0 ? fe : fe.slice(0, Pe), Ne = Pe < 0 ? [] : fe.slice(Pe, Be < 0 ? void 0 : Be), Fe = Be < 0 || !Qe() ? [] : fe.slice(Be);
      return (0, ZE.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, ZE.jsx)(wU, {
          ...ee,
          id: "baf2CoreTiersLabel",
          label: Me(`${aU}coreTiersLabel`),
          tiers: Ee,
          from: 1
        }), Ne.length > 0 && (0, ZE.jsx)(wU, {
          ...ee,
          id: "baf2CoreStagesLabel",
          label: Me(`${aU}coreStagesLabel`),
          tiers: Ne,
          from: Pe + 1
        }), Fe.length > 0 && (0, ZE.jsx)(wU, {
          ...ee,
          id: "baf2CoreAtomicLabel",
          label: Me(`${aU}coreAtomicLabel`),
          tiers: Fe,
          from: Be + 1
        })]
      })
    }
    const XU = "buildAFactory2Game:";

    function lU(ee) {
      let {
        item: Me,
        itemNames: Pe,
        children: Be
      } = ee;
      return (0, ZE.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, ZE.jsx)(af.e, {
          text: Pe[Me]
        }), Be]
      })
    }

    function GU(ee) {
      const Me = new Map;
      for (const {
          block: Be
        }
        of ee.newDeposits) {
        var Pe;
        Me.set(Be, (null !== (Pe = Me.get(Be)) && void 0 !== Pe ? Pe : 0) + 1)
      }
      return [...Me]
    }

    function VU(ee) {
      let {
        value: Me,
        label: Pe,
        more: Be
      } = ee;
      return (0, ZE.jsxs)("li", {
        children: [(0, ZE.jsx)("strong", {
          children: Me
        }), (0, ZE.jsx)("span", {
          children: Pe
        }), Be > 0 && (0, ZE.jsxs)("em", {
          children: ["+", Be]
        })]
      })
    }

    function yU(ee) {
      let {
        items: Me,
        itemNames: Pe
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), [Ee, Ne] = (0, Be.useState)(null), Qe = null !== Ee && Me.includes(Ee) ? Ee : null;
      return (0, ZE.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, ZE.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: fe(`${XU}coreRewardUnlocks`)
        }), (0, ZE.jsx)("ul", {
          children: Me.map((ee => (0, ZE.jsx)("li", {
            children: (0, ZE.jsx)("button", {
              type: "button",
              className: rf()("Baf2PanelIcon", {
                Picked: ee === Qe
              }),
              title: (0, eE.c)(fe, ee),
              "aria-label": (0, eE.c)(fe, ee),
              "aria-pressed": ee === Qe,
              onClick: () => {
                Ne(ee === Qe ? null : ee)
              },
              children: (0, ZE.jsx)(Af.d, {
                itemName: ee,
                amount: 0
              })
            })
          }, ee)))
        }), (0, ZE.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Qe && (0, ZE.jsxs)(ZE.Fragment, {
            children: [(0, ZE.jsx)(af.e, {
              text: Pe[Qe]
            }), " \xb7 ", (0, ZE.jsx)(af.e, {
              text: Pe[oe(Qe)]
            })]
          }), null === Qe && fe(`${XU}coreRecipeTap`)]
        })]
      })
    }

    function LU(ee) {
      var Me, Pe;
      let {
        def: Be,
        tier: fe,
        itemNames: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Qe = fe > 1 ? Re(fe - 1) : void 0, Fe = Math.round(2 * Be.islandRadius), ge = Qe ? Math.round(2 * Qe.islandRadius) : Fe, Ue = fe >= 3 ? rB(fe) : null;
      return (0, ZE.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, ZE.jsxs)("ul", {
          className: rf()("Baf2CoreStats", {
            Four: null !== Ue
          }),
          children: [(0, ZE.jsx)(VU, {
            value: `${Fe}\xd7${Fe}`,
            label: Ne(`${XU}coreStatIsland`),
            more: Fe - ge
          }), (0, ZE.jsx)(VU, {
            value: String(Be.machineAllowance),
            label: Ne(`${XU}coreStatMachines`),
            more: Be.machineAllowance - (null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.machineAllowance) && void 0 !== Me ? Me : Be.machineAllowance)
          }), (0, ZE.jsx)(VU, {
            value: String(Be.beltAllowance),
            label: Ne(`${XU}coreStatBelts`),
            more: Be.beltAllowance - (null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.beltAllowance) && void 0 !== Pe ? Pe : Be.beltAllowance)
          }), null !== Ue && (0, ZE.jsx)(VU, {
            value: String(Ue),
            label: Ne(`${XU}coreStatStorage`),
            more: Ue - (Qe ? rB(fe - 1) : Ue)
          })]
        }), Be.reward && (0, ZE.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, ZE.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ne(`${XU}coreRewardItem`)
          }), (0, ZE.jsx)(lU, {
            item: Be.reward,
            itemNames: Ee
          })]
        }), Be.newDeposits.length > 0 && (0, ZE.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, ZE.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Ne(Be.newDeposits.length > 1 ? `${XU}coreRewardDeposits` : `${XU}coreRewardDeposit`)
          }), GU(Be).map((ee => {
            let [Me, Pe] = ee;
            return (0, ZE.jsx)(lU, {
              item: Me,
              itemNames: Ee,
              children: Pe > 1 && ` \xd7${Pe}`
            }, Me)
          }))]
        }), Be.unlocks.length > 0 && (0, ZE.jsx)(yU, {
          items: Be.unlocks,
          itemNames: Ee
        }), (0, ZE.jsx)(CU, {
          tier: fe
        })]
      })
    }

    function CU(ee) {
      let {
        tier: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), Be = df[Me];
      if (!Be) return null;
      const fe = kf(Me, 0, 0).barrierMax !== kf(Me - 1, 0, 0).barrierMax;
      return (0, ZE.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: fe ? Nf.Chestplate : Ef,
            amount: 0
          })
        }), Pe(`${XU}gearPerkLine`, {
          perk: Pe(`${XU}${Be}`)
        })]
      })
    }

    function WU(ee, Me) {
      return null === ee ? Me : ee.value
    }

    function YU(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === ee || Pe - ee.atMs >= Be ? null : fe(ee.value, Me) ? ee.armed ? null : ee : ee.armed ? ee : {
        ...ee,
        armed: !0
      }
    }

    function TU(ee, Me) {
      const Pe = Me.filter((Me => {
        var Pe;
        return !1 !== (null === (Pe = ee.get(Me)) || void 0 === Pe ? void 0 : Pe.value)
      }));
      for (const [Be, fe] of ee) fe.value && !Me.includes(Be) && Pe.push(Be);
      return Pe
    }

    function xU(ee, Me, Pe, fe) {
      const [Ee, Ne] = (0, Be.useState)((() => new Map)), Qe = () => {
        Ne((Me => function(ee, Me, Pe, Be) {
          var fe;
          let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            Ne = null;
          for (const [Qe, Fe] of ee) {
            const fe = YU(Fe, Me(Qe), Pe, Be, Ee);
            fe !== Fe && (Ne ??= new Map(ee), null === fe ? Ne.delete(Qe) : Ne.set(Qe, fe))
          }
          return null !== (fe = Ne) && void 0 !== fe ? fe : ee
        }(Me, ee, Date.now(), Pe, fe)))
      };
      (0, Be.useEffect)((() => {
        Qe()
      }), [Me, Pe]), (0, Be.useEffect)((() => {
        if (0 === Ee.size) return;
        const ee = Math.min(...[...Ee.values()].map((ee => ee.atMs))),
          Me = setTimeout(Qe, Math.max(0, ee + Pe - Date.now()) + 1);
        return () => {
          clearTimeout(Me)
        }
      }), [Ee, Me, Pe]);
      return [Ee, (Me, Pe) => {
        Ne((Be => {
          const Ee = new Map(Be);
          return Ee.set(Me, function(ee, Me, Pe) {
            return {
              value: ee,
              atMs: Pe,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(ee, Me)
            }
          }(Pe, ee(Me), Date.now(), fe)), Ee
        }))
      }]
    }
    const HU = "buildAFactory2Game:";

    function qU(ee) {
      let {
        message: Me,
        itemNames: Pe
      } = ee;
      const fe = GN(),
        {
          t: Ee
        } = (0, vf.A)(),
        [Ne, Qe] = (0, Be.useState)(!1),
        [Fe, ge] = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AN;
          const [Pe, Be] = xU((Me => ee.includes(Me)), ee, Me, Object.is);
          return [TU(Pe, ee), Be]
        }(Me.baf2CoreBankPaused),
        Ue = new Set(Fe),
        Ke = [...Me.baf2CoreBanked];
      for (const Be of Ue) Ke.some((ee => {
        let [Me] = ee;
        return Me === Be
      })) || Ke.push([Be, 0]);
      return 0 === Ke.length ? null : (0, ZE.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, ZE.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Ne,
          onClick: () => {
            Qe(!Ne)
          },
          children: [(0, ZE.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Ee(`${HU}coreBankedLater`)
          }), (0, ZE.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Ke.map((ee => {
              let [Me, Pe] = ee;
              const Be = Ue.has(Me);
              return (0, ZE.jsxs)("span", {
                className: rf()({
                  Paused: Be
                }),
                title: Be ? Ee(`${HU}coreBankPausedTag`) : void 0,
                children: [(0, ZE.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, ZE.jsx)(Af.d, {
                    itemName: Me,
                    amount: 0
                  })
                }), Pe, Be && (0, ZE.jsx)(nf.c, {
                  name: "pause"
                })]
              }, Me)
            }))
          }), (0, ZE.jsx)(nf.c, {
            name: Ne ? "angle-up" : "angle-down"
          })]
        }), Ne && (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)("ul", {
            children: Ke.map((ee => {
              let [Me, Be] = ee;
              const Ne = Ue.has(Me);
              return (0, ZE.jsxs)("li", {
                children: [(0, ZE.jsxs)(lU, {
                  item: Me,
                  itemNames: Pe,
                  children: [(0, ZE.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Be
                  }), Ne && (0, ZE.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Ee(`${HU}coreBankPausedTag`)
                  })]
                }), (0, ZE.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, ZE.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Be,
                    onClick: () => {
                      fe.send(`baf2corewithdraw ${Be} ${Me}`)
                    },
                    children: Ee(`${HU}coreTake`)
                  }), (0, ZE.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      fe.send(`${Se} ${Me}`), ge(Me, !Ne)
                    },
                    children: Ee(Ne ? `${HU}coreBankResume` : `${HU}coreBankStop`)
                  })]
                })]
              }, Me)
            }))
          }), (0, ZE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ee(`${HU}coreBankNote`)
          })]
        })]
      })
    }
    const zU = "buildAFactory2Game:";

    function pU(ee) {
      const Me = Math.max(0, Math.floor(ee));
      return `${Math.floor(Me/60)}:${String(Me%60).padStart(2,"0")}`
    }

    function cU(ee) {
      let {
        item: Me
      } = ee;
      return (0, ZE.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, ZE.jsx)(Af.d, {
          itemName: Me,
          amount: 0
        })
      })
    }

    function jU() {
      return (0, ZE.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, ZE.jsx)(nf.c, {
          name: "bolt"
        })
      })
    }

    function sU(ee) {
      let {
        charge: Me,
        hint: Pe,
        itemNames: Be
      } = ee;
      const fe = GN(),
        {
          t: Ee
        } = (0, vf.A)(),
        [Ne, Qe, Fe, ge, Ue, Ke, ke] = Me,
        [ie, de] = function(ee) {
          var Me;
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AN,
            Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [fe, Ee] = xU((() => ee), ee, Pe, Be);
          return [WU(null !== (Me = fe.get("")) && void 0 !== Me ? Me : null, ee), ee => {
            Ee("", ee)
          }]
        }(ke),
        me = ie === ke ? Ke : !ie,
        Oe = ge >= Ue,
        Re = Ne.find((ee => {
          let [, Me, Pe] = ee;
          return Pe < .9 * Me
        }));
      let ue = `${zU}coreChargeWaiting`,
        Ze = {};
      return Oe ? ue = `${zU}coreChargeDone` : ie ? ue = `${zU}coreChargeStopped` : me && Pe ? (ue = `${zU}${Pe[0]}`, Ze = {
        item: (0, eE.c)(Ee, Pe[1])
      }) : me && Re ? (ue = `${zU}coreChargeShort`, Ze = {
        item: (0, eE.c)(Ee, Re[0])
      }) : me && Qe > 0 && !Fe ? ue = `${zU}coreChargePower` : me && (ue = `${zU}coreChargeRunning`), (0, ZE.jsxs)("div", {
        className: rf()("Baf2CoreCharge", {
          Waiting: !me && !Oe,
          Done: Oe
        }),
        children: [(0, ZE.jsxs)("h4", {
          children: [Ee(`${zU}coreChargeTitle`), (0, ZE.jsx)("span", {
            children: Ee(`${zU}coreChargeProgress`, {
              done: pU(ge),
              need: pU(Ue)
            })
          })]
        }), (0, ZE.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, ZE.jsx)("div", {
            style: {
              width: 100 * Math.min(ge, Ue) / Ue + "%"
            }
          })
        }), (0, ZE.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Ne.map((ee => {
            var Me;
            let [Pe, fe, Ne] = ee;
            const Qe = Ne >= .9 * fe;
            return (0, ZE.jsxs)("li", {
              className: rf()({
                Done: Qe,
                Short: me && !Qe
              }),
              children: [(0, ZE.jsx)(cU, {
                item: Pe
              }), (0, ZE.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, ZE.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, ZE.jsx)(af.e, {
                    text: null !== (Me = Be[Pe]) && void 0 !== Me ? Me : Pe
                  }), (0, ZE.jsx)("span", {
                    children: Ee(`${zU}coreChargeItem`, {
                      now: String(Ne),
                      need: String(fe)
                    })
                  })]
                }), (0, ZE.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, ZE.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Ne/fe)}%`
                    }
                  })
                })]
              })]
            }, Pe)
          })), Qe > 0 && (0, ZE.jsxs)("li", {
            className: rf()("Baf2CoreChargePower", {
              Short: me && !Fe
            }),
            children: [(0, ZE.jsx)(jU, {}), (0, ZE.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, ZE.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, ZE.jsx)("span", {
                  children: Ee(`${zU}coreChargePowerRow`, {
                    power: se(Qe)
                  })
                })
              })
            })]
          })]
        }), (0, ZE.jsx)("p", {
          className: "Baf2CoreHint",
          children: Ee(ue, Ze)
        }), !Oe && (me || ie) && (0, ZE.jsx)("button", {
          type: "button",
          className: rf()("Baf2CoreChargeToggle", {
            Stopped: ie
          }),
          onClick: () => {
            fe.send(Ie), de(!ie)
          },
          children: Ee(ie ? `${zU}coreChargeRestart` : `${zU}coreChargeStop`)
        })]
      })
    }

    function hU(ee) {
      let {
        charge: Me,
        reached: Pe,
        itemNames: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)();
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2CoreCharge", {
          Done: Pe
        }),
        children: [(0, ZE.jsxs)("h4", {
          children: [fe(`${zU}coreChargeTitle`), (0, ZE.jsx)("span", {
            children: fe(`${zU}coreChargeSpecTime`, {
              time: pU(Me.seconds)
            })
          })]
        }), (0, ZE.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Me.items.map((ee => {
            var Me;
            let {
              item: Ee,
              amount: Ne
            } = ee;
            return (0, ZE.jsxs)("li", {
              className: rf()({
                Done: Pe
              }),
              children: [(0, ZE.jsx)(cU, {
                item: Ee
              }), (0, ZE.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, ZE.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, ZE.jsx)(af.e, {
                    text: null !== (Me = Be[Ee]) && void 0 !== Me ? Me : Ee
                  }), (0, ZE.jsx)("span", {
                    children: fe(`${zU}coreChargeSpecItem`, {
                      need: String(Ne)
                    })
                  })]
                })
              })]
            }, Ee)
          })), Me.powerPerS > 0 && (0, ZE.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, ZE.jsx)(jU, {}), (0, ZE.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, ZE.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, ZE.jsx)("span", {
                  children: fe(`${zU}coreChargePowerRow`, {
                    power: se(Me.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const tU = "buildAFactory2Game:";

    function eK(ee) {
      let {
        def: Me,
        reached: Pe,
        banked: Be,
        itemNames: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)();
      return (0, ZE.jsx)("ul", {
        className: "Baf2CoreCost",
        children: Me.cost.map((ee => {
          let {
            item: Me,
            amount: Ne
          } = ee;
          const Qe = Pe ? 0 : Be(Me);
          return (0, ZE.jsx)("li", {
            children: (0, ZE.jsx)(lU, {
              item: Me,
              itemNames: fe,
              children: (0, ZE.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Qe > 0 ? Ee(`${tU}coreBankedFor`, {
                  amount: String(Qe),
                  total: String(Ne)
                }) : `\xd7${Ne}`
              })
            })
          }, Me)
        }))
      })
    }

    function MK(ee, Me) {
      if (Me >= Ue()) return ee(`${tU}coreMaxTier`);
      const Pe = ge[Me + 1];
      return Pe && !Pe.startsWith("upgradeCore") ? ee(`${tU}coreGateQuest`, {
        quest: ee(`${tU}quest_${Pe}`)
      }) : ee(`${tU}coreGateClosed`)
    }

    function PK() {
      const {
        t: ee
      } = (0, vf.A)(), Me = GN(), Pe = (0, Be.useRef)(null), fe = (0, Be.useRef)(Date.now());
      return Yg(!0, Pe), (0, ZE.jsx)("div", {
        ref: Pe,
        className: "Baf2CoreGrow",
        children: (0, ZE.jsx)(ON.o, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - fe.current >= 600 && Me.send(Ze)
          },
          children: ee(`${tU}coreGrow`)
        })
      })
    }

    function BK(ee) {
      let {
        message: Me,
        itemNames: Pe,
        next: Be
      } = ee;
      const fe = GN(),
        {
          t: Ee
        } = (0, vf.A)(),
        Ne = Me.baf2CoreTier,
        Qe = Me.baf2CoreReady,
        Fe = Me.baf2CoreNeeds.filter((ee => {
          let [, Me, Pe, Be] = ee;
          return Be > 0 && Me < Pe
        })),
        ge = Me.baf2CoreNeeds.every((ee => {
          let [, Me, Pe] = ee;
          return Me >= Pe
        })),
        Ue = Me.baf2CoreKeep;
      return (0, ZE.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Qe && (0, ZE.jsx)(PK, {}), (0, ZE.jsx)("h3", {
            children: Ee(`${tU}coreBring`)
          }), (0, ZE.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: Me.baf2CoreNeeds.map((ee => {
              let [Me, Be, Ne, Qe] = ee;
              return (0, ZE.jsxs)("li", {
                className: rf()({
                  Done: Be >= Ne
                }),
                children: [(0, ZE.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, ZE.jsx)(Af.d, {
                    itemName: Me,
                    amount: 0
                  })
                }), (0, ZE.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, ZE.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, ZE.jsx)(af.e, {
                      text: Pe[Me]
                    }), (0, ZE.jsxs)("span", {
                      children: [Be, "/", Ne]
                    })]
                  }), (0, ZE.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, ZE.jsx)("div", {
                      style: {
                        width: 100 * Be / Ne + "%"
                      }
                    }), Qe > 0 && (0, ZE.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Qe / Ne + "%"
                      }
                    })]
                  })]
                }), Qe > 0 && Be < Ne && (0, ZE.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    fe.send(`${re} ${Me}`)
                  },
                  children: Ee(`${tU}coreDeposit`, {
                    amount: String(Qe)
                  })
                })]
              }, Me)
            }))
          }), Me.baf2CoreCharge && (0, ZE.jsx)(sU, {
            charge: Me.baf2CoreCharge,
            hint: Me.baf2CoreChargeHint,
            itemNames: Pe
          }), !Qe && Fe.length > 1 && (0, ZE.jsx)(ON.o, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              fe.send(Ze)
            },
            children: Ee(`${tU}coreHandOver`)
          }), !Qe && void 0 !== Ue && (0, ZE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ee(`${tU}coreKeepRest`, {
              item: (0, eE.c)(Ee, Ue)
            })
          }), !Qe && !ge && 0 === Fe.length && void 0 === Ue && (0, ZE.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ee(`${tU}coreNothingHeld`)
          }), (0, ZE.jsx)(qU, {
            message: Me,
            itemNames: Pe
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ZE.jsx)("h3", {
            children: Ee(`${tU}coreRewards`)
          }), (0, ZE.jsx)(LU, {
            def: Be,
            tier: Ne + 1,
            itemNames: Pe
          })]
        })]
      })
    }

    function fK(ee) {
      let {
        message: Me,
        itemNames: Pe,
        shown: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = Me.baf2CoreTier, Ne = Re(Be), Qe = Be <= Ee, Fe = new Map(Me.baf2CoreBanked), ge = !ue(Ee, De(Me)) && Be === Ee;
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2CoreBody", {
          Locked: !Qe
        }),
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ZE.jsx)("h3", {
            children: fe(Qe ? `${tU}coreItTook` : `${tU}coreItNeeds`)
          }), 0 === Ne.cost.length && (0, ZE.jsx)("p", {
            className: "Baf2CoreHint",
            children: fe(`${tU}coreTierStart`)
          }), Ne.cost.length > 0 && (0, ZE.jsx)(eK, {
            def: Ne,
            reached: Qe,
            banked: ee => {
              var Me;
              return function(ee, Me, Pe, Be) {
                let fe = ee;
                for (let Ne = Me + 2; Ne <= Pe; Ne++) {
                  var Ee;
                  const ee = Re(Ne).cost.find((ee => ee.item === Be)),
                    Me = Math.min(fe, null !== (Ee = null === ee || void 0 === ee ? void 0 : ee.amount) && void 0 !== Ee ? Ee : 0);
                  if (Ne === Pe) return Me;
                  fe -= Me
                }
                return 0
              }(null !== (Me = Fe.get(ee)) && void 0 !== Me ? Me : 0, Ee, Be, ee)
            },
            itemNames: Pe
          }), Ne.charge && (0, ZE.jsx)(hU, {
            charge: Ne.charge,
            reached: Qe,
            itemNames: Pe
          }), ge && (0, ZE.jsxs)(ZE.Fragment, {
            children: [(0, ZE.jsx)("p", {
              className: "Baf2CoreHint",
              children: MK(fe, Ee)
            }), (0, ZE.jsx)(qU, {
              message: Me,
              itemNames: Pe
            })]
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, ZE.jsx)("h3", {
            children: fe(Qe ? `${tU}coreGave` : `${tU}coreLockedRewards`)
          }), (0, ZE.jsx)(LU, {
            def: Ne,
            tier: Be,
            itemNames: Pe
          })]
        })]
      })
    }

    function EK(ee, Me) {
      const {
        key: Pe,
        params: Be
      } = ie(Me - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ee(`${tU}${Pe}`, Be)
    }
    const NK = "buildAFactory2Game:",
      QK = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      FK = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function gK(ee) {
      let {
        view: Me,
        close: Pe,
        askIslands: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), [Ne, Qe] = (0, Be.useState)(!1);
      (0, Be.useEffect)((() => {
        if (!Ne) return;
        const ee = window.setTimeout((() => {
          Qe(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(ee)
        }
      }), [Ne]);
      const {
        message: Fe,
        itemNames: ge
      } = Me, Ue = Fe.baf2CoreTier, Ke = Re(Ue), ke = ue(Ue, De(Fe)), [me, Oe] = Fe.baf2CoreMachines, [Ze, Se] = Fe.baf2CoreBelts, re = Fe.baf2CoreStorage, Ie = Fe.baf2CoreReady, [be, ve] = (0, Be.useState)(null), ne = (null === be || void 0 === be ? void 0 : be.at) === Ue && be.ready === Ie ? be.tier : ke ? Ue + 1 : Ue;
      let Ae = "coreTierLocked";
      ne <= Ue ? Ae = "coreTierReached" : ne === Ue + 1 && (Ae = "coreTierNext");
      const ae = Ee(`${NK}${Re(ne).nameKey}`),
        oe = ne === Ue + 1 ? ke : null,
        we = ie(ne, {
          tier: Ae,
          stage: QK[Ae],
          atomic: FK[Ae]
        }),
        Je = Ee(`${NK}${we.key}`, {
          ...we.params,
          name: ae
        }),
        Xe = ie(Ue, de),
        le = Ee(`${NK}${Xe.key}`, {
          ...Xe.params,
          name: Ee(`${NK}${Ke.nameKey}`)
        });
      return (0, ZE.jsx)(mN.c, {
        close: Pe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Ee(`${NK}coreTitle`)
              }), void 0 !== Fe.baf2CoreIslandName && (0, ZE.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Fe.baf2CoreIslandName
              }), (0, ZE.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, ZE.jsx)("span", {
                  children: le
                }), (0, ZE.jsx)("span", {
                  className: rf()({
                    Full: me >= Oe
                  }),
                  children: Ee(`${NK}coreMachineCount`, {
                    amount: String(me),
                    total: String(Oe)
                  })
                }), (0, ZE.jsx)("span", {
                  className: rf()({
                    Full: Ze >= Se
                  }),
                  children: Ee(`${NK}coreBeltCount`, {
                    amount: String(Ze),
                    total: String(Se)
                  })
                }), void 0 !== re && (0, ZE.jsx)("span", {
                  className: rf()({
                    Full: re[0] >= re[1]
                  }),
                  children: Ee(`${NK}coreStorageCount`, {
                    amount: String(re[0]),
                    total: String(re[1])
                  })
                })]
              })]
            }), (0, ZE.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Fe.baf2CoreIslands && (0, ZE.jsx)(ON.h, {
                className: "Baf2CoreIslandsButton",
                disabled: Ne,
                onClick: () => {
                  Qe(!0), fe()
                },
                children: Ee(`${NK}islandsOpenButton`)
              }), (0, ZE.jsx)(ON.n, {
                onClick: Pe
              })]
            })]
          }), (0, ZE.jsx)(JU, {
            tier: Ue,
            shown: ne,
            ki: ee => {
              ve({
                tier: ee,
                at: Ue,
                ready: Ie
              })
            }
          }), (0, ZE.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Je, ne > Ue + 1 && (0, ZE.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: EK(Ee, ne)
            })]
          }), 6 === ne && ne > Ue && (0, ZE.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ee(`${NK}coreStagesNote`)
          }), 11 === ne && ne > Ue && (0, ZE.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Ee(`${NK}coreAtomicNote`)
          }), oe && (0, ZE.jsx)(BK, {
            message: Fe,
            itemNames: ge,
            next: oe
          }), !oe && (0, ZE.jsx)(fK, {
            message: Fe,
            itemNames: ge,
            shown: ne
          })]
        })
      })
    }
    const UK = {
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
    const KK = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: fE,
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

    function kK(ee) {
      return ee.baf2DropCometOreOnly ? "dropCometOre" : ee.baf2DropCometIsotope ? "seed" === ee.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function iK(ee) {
      let {
        message: Me,
        quests: Pe,
        close: fe,
        leave: Ee
      } = ee;
      const Ne = GN(),
        {
          t: Qe
        } = (0, vf.A)(),
        Fe = (0, sg.i)(lf, Pe.get()),
        ge = function(ee) {
          var Me;
          if (!Xe(ee.tutorial)) return null;
          const Pe = ee.rows.find((ee => ee.current)),
            Be = Pe ? UK[Pe.key] : void 0;
          return null !== (Me = null !== Be && void 0 !== Be ? Be : ee.side ? UK[ee.side.row.key] : void 0) && void 0 !== Me ? Me : null
        }(Fe),
        Ue = null === Fe.tier || QE(Fe.tier),
        Ke = Ue ? KK : KK.filter((ee => {
          let {
            item: Me
          } = ee;
          return Me !== fE
        })),
        [ke, ie] = (0, Be.useState)(null),
        de = null !== ke && void 0 !== ke ? ke : !Me.baf2DropFoundSalvage && Ue,
        me = Me.baf2DropRuinDistance,
        Oe = Me.baf2DropComet,
        Re = Me.baf2DropOldWorks,
        ue = Me.baf2DropGrove,
        Ze = function(ee) {
          return 2 + Number(void 0 !== ee.baf2DropComet) + Number(!!ee.baf2DropOwedComet || void 0 !== ee.baf2DropOwedWaitMinutes) + Number(void 0 !== ee.baf2DropDigDistance) + Number(void 0 !== ee.baf2DropOldWorks) + Number(void 0 !== ee.baf2DropGrove)
        }(Me),
        Se = ee => {
          Ne.send(function(ee) {
            return `baf2drop ${ee}`
          }(ee)), Ee()
        };
      let re = Qe("buildAFactory2Game:dropRuinNone");
      if (null !== me) {
        let ee = Me.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        Me.baf2DropRuinOldWorks && (ee = "dropRuinOldWorks");
        const Pe = void 0 === Me.baf2DropRuinCluster ? Qe("buildAFactory2Game:dropRuinOpen") : Qe("buildAFactory2Game:dropRuinCluster", {
          count: String(Me.baf2DropRuinCluster)
        });
        re = `${Qe(`buildAFactory2Game:${ee}`,{distance:String(me)})} ${Pe}`
      }
      let Ie = Qe("buildAFactory2Game:dropBelowDescription");
      void 0 !== Me.baf2DropBelowLook && (Ie = Qe("buildAFactory2Game:dropBelowLook", {
        look: Qe(Me.baf2DropBelowLook)
      }));
      const De = "buildAFactory2Game:wildsRegion_survivorGrove" === Me.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        be = RE(Qe, 60 * function(ee) {
          const [Me, Pe] = (0, Be.useState)((() => Date.now())), [fe, Ee] = (0, Be.useState)(Me);
          return (0, Be.useEffect)((() => {
            const ee = Date.now();
            Pe(ee), Ee(ee)
          }), [ee]), (0, Be.useEffect)((() => {
            const ee = window.setInterval((() => {
              Ee(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ee)
            }
          }), []), Math.max(1, ee.baf2DropRenewMinutes - Math.floor((fe - Me) / 6e4))
        }(Me)),
        ve = function(ee, Me, Pe) {
          return "ruin" === ee && !Pe || "owed" === ee && !Me.baf2DropOwedComet ? null : ee
        }(ge, Me, null !== me),
        ne = function(ee) {
          for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
          return rf()("Baf2DropTile", ...Pe, {
            Wanted: ve === ee
          })
        };
      return (0, ZE.jsx)(mN.c, {
        close: fe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, ZE.jsxs)("section", {
          className: rf()("Baf2Panel Baf2DropMap", {
            Many: Ze >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Qe("buildAFactory2Game:dropMapTitle")
              }), (0, ZE.jsx)("p", {
                children: Qe("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, ZE.jsx)(ON.n, {
              onClick: fe
            })]
          }), (0, ZE.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Oe && (0, ZE.jsxs)(ON.E, {
              className: ne("comet", "Baf2DropComet"),
              onClick: () => {
                Se("comet")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropComet")
              }), (0, ZE.jsx)("span", {
                children: Qe(`buildAFactory2Game:${kK(Me)}`, {
                  distance: String(Oe)
                })
              })]
            }), Me.baf2DropOwedComet && (0, ZE.jsxs)(ON.E, {
              className: ne("owed", "Baf2DropComet"),
              onClick: () => {
                Se("owed")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropOwedComet")
              }), (0, ZE.jsx)("span", {
                children: Me.baf2DropOwedIsotope ? Qe("buildAFactory2Game:dropOwedIsotopeDescription") : Qe("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== Me.baf2DropOwedWaitMinutes && (0, ZE.jsxs)(ON.E, {
              className: ne("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropOwedComet")
              }), (0, ZE.jsx)("span", {
                children: Qe("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(Me.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, ZE.jsxs)(ON.h, {
              className: ne("below"),
              onClick: () => {
                Se("below")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropBelow")
              }), (0, ZE.jsx)("span", {
                children: Ie
              })]
            }), void 0 !== Me.baf2DropDigDistance && (0, ZE.jsxs)(ON.v, {
              className: ne("dig"),
              onClick: () => {
                Se("dig")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropDig")
              }), (0, ZE.jsx)("span", {
                children: Qe("buildAFactory2Game:dropDigDescription", {
                  distance: String(Me.baf2DropDigDistance),
                  y: OE(Me.baf2DropDigY)
                })
              })]
            }), void 0 !== ue && (0, ZE.jsxs)(ON.v, {
              className: ne("grove", "Baf2DropGrove"),
              onClick: () => {
                Se("grove")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropGrove")
              }), (0, ZE.jsx)("span", {
                children: Qe(`buildAFactory2Game:${De}`, {
                  distance: String(ue)
                })
              })]
            }), (0, ZE.jsxs)(ON.o, {
              className: ne("ruin"),
              disabled: null === me,
              onClick: () => {
                Se("ruin")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropRuin")
              }), (0, ZE.jsx)("span", {
                children: re
              })]
            }), void 0 !== Re && (0, ZE.jsxs)(ON.K, {
              className: ne("works"),
              onClick: () => {
                Se("works")
              },
              children: [(0, ZE.jsx)("strong", {
                children: Qe("buildAFactory2Game:dropOldWorks")
              }), (0, ZE.jsx)("span", {
                children: Qe("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Re)
                })
              })]
            })]
          }), (0, ZE.jsx)("p", {
            className: "Baf2DropRenew",
            children: Qe("buildAFactory2Game:dropRenew", {
              time: be
            })
          }), (0, ZE.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: de,
            onToggle: ee => {
              ee.currentTarget.open !== de && ie(ee.currentTarget.open)
            },
            children: [(0, ZE.jsx)("summary", {
              children: Qe("buildAFactory2Game:dropSalvageWhat")
            }), (0, ZE.jsx)("p", {
              children: Qe("buildAFactory2Game:dropSalvageIntro")
            }), (0, ZE.jsx)("ul", {
              children: Ke.map((ee => {
                let {
                  item: Me,
                  nameKey: Pe,
                  useKey: Be,
                  params: fe
                } = ee;
                return (0, ZE.jsxs)("li", {
                  children: [(0, ZE.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, ZE.jsx)(Af.d, {
                      itemName: Me,
                      amount: 0
                    })
                  }), (0, ZE.jsxs)("span", {
                    children: [(0, ZE.jsx)("strong", {
                      children: Qe(Pe)
                    }), ": ", Qe(Be, fe)]
                  })]
                }, Me)
              }))
            })]
          })]
        })
      })
    }
    const dK = "buildAFactory2Game:";

    function mK(ee, Me) {
      return ee.sendIslandEdit(`baf2coopleave ${Me.baf2IslandId}`)
    }

    function OK(ee) {
      let {
        card: Me,
        canRename: Pe,
        done: fe,
        t: Ee
      } = ee;
      const Ne = GN(),
        [Qe, Fe] = (0, Be.useState)(Me.baf2IslandName),
        ge = mg(Qe),
        Ue = "" === ge || Og(ge),
        Ke = () => {
          !Ue && Pe && (ge !== Me.baf2IslandName ? fe(Ne.sendIslandEdit(`baf2islandrename ${Me.baf2IslandId} ${ge}`)) : fe(null))
        },
        ke = () => {
          fe(null)
        };
      return (0, ZE.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Cg(ke),
        children: [(0, ZE.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Ee(`${dK}islandsRenameLabel`), (0, ZE.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Qe,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Wg,
            onChange: ee => {
              Fe(ee.target.value)
            },
            ...Lg(Ke, ke)
          })]
        }), "" === ge && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ee(`${dK}islandsRenameEmpty`)
        }), Og(ge) && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Ee(`${dK}islandsNameReserved`)
        }), (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, ZE.jsx)(ON.v, {
            disabled: Ue || !Pe,
            onClick: Ke,
            children: Ee(`${dK}islandsRenameSave`)
          }), (0, ZE.jsx)(ON.h, {
            onClick: ke,
            children: Ee(`${dK}islandsCancel`)
          })]
        })]
      })
    }

    function RK(ee) {
      let {
        card: Me,
        canDelete: Pe,
        done: fe,
        t: Ee
      } = ee;
      const Ne = GN(),
        [Qe, Fe] = (0, Be.useState)(""),
        ge = function(ee, Me) {
          return mg(ee).toLowerCase() === mg(Me).toLowerCase()
        }(Qe, Me.baf2IslandName),
        Ue = () => {
          ge && Pe && fe(Ne.sendIslandEdit(`baf2islanddelete ${Me.baf2IslandId}`))
        },
        Ke = () => {
          fe(null)
        },
        ke = Ag("name"),
        [ie, de = ""] = Ee(`${dK}islandsDeleteConfirm`, {
          name: ke
        }).split(ke);
      return (0, ZE.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Cg(Ke),
        children: [(0, ZE.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, ZE.jsxs)("span", {
            children: [ie, (0, ZE.jsx)("strong", {
              children: Me.baf2IslandName
            }), de]
          }), (0, ZE.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Qe,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Wg,
            onChange: ee => {
              Fe(ee.target.value)
            },
            ...Lg(Ue, Ke)
          })]
        }), lg(Me) && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ee(`${dK}islandsDeleteLeftBack`)
        }), (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, ZE.jsx)(ON.K, {
            disabled: !ge || !Pe,
            onClick: Ue,
            children: Ee(`${dK}islandsDeleteForGood`)
          }), (0, ZE.jsx)(ON.h, {
            onClick: Ke,
            children: Ee(`${dK}islandsCancel`)
          })]
        })]
      })
    }

    function uK(ee) {
      let {
        members: Me,
        t: Pe
      } = ee;
      const Be = Me.length;
      return (0, ZE.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, ZE.jsxs)("span", {
          children: [1 === Be ? Pe(`${dK}islandsPlayersOne`) : Pe(`${dK}islandsPlayers`, {
            count: String(Be)
          }), " "]
        }), Me.map(((ee, Me) => (0, ZE.jsxs)("span", {
          className: rf()("Baf2IslandMember", {
            Here: ee.baf2MemberHere
          }),
          title: ee.baf2MemberHere ? Pe(`${dK}islandsPlayerHere`) : void 0,
          children: [ee.baf2MemberName, Me < Be - 1 ? ", " : ""]
        }, ee.baf2MemberKey)))]
      })
    }

    function ZK(ee) {
      let {
        card: Me,
        answered: Pe,
        nowMs: fe,
        t: Ee
      } = ee;
      const Ne = GN(),
        [Qe, Fe] = (0, Be.useState)(new Map),
        ge = lg(Me);
      if (!ge) return null;
      return (0, ZE.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, ZE.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ee(`${dK}islandsLeftTitle`)
        }), (0, ZE.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: ge.left.map((ee => {
            const Be = ee.baf2LeftKey,
              Ue = Vg(Qe.get(Be), Pe, fe),
              Ke = function(ee) {
                return 1 === ee ? [`${Kg}islandsLeftItemsOne`] : [`${Kg}islandsLeftItems`, {
                  count: String(ee)
                }]
              }(ee.baf2LeftItems);
            return (0, ZE.jsx)("li", {
              className: rf()("Baf2IslandPerson", {
                Pending: Ue
              }),
              children: (0, ZE.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, ZE.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2LeftName
                }), (0, ZE.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ee(Ke[0], Ke[1])
                }), ge.claim && (0, ZE.jsx)(ON.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Ue,
                  onClick: () => {
                    (ee => {
                      const Pe = Ne.sendIslandEdit(`baf2coopclaim ${Me.baf2IslandId} ${ee}`);
                      Fe((Me => new Map(Me).set(ee, {
                        atMs: Date.now(),
                        answer: Pe
                      })))
                    })(Be)
                  },
                  children: Ee(`${dK}islandsClaim`)
                })]
              })
            }, Be)
          }))
        }), ge.goThere && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ee(`${dK}islandsClaimGoThere`)
        })]
      })
    }

    function SK(ee) {
      let {
        card: Me,
        view: Pe,
        blocked: fe,
        maxIslands: Ee,
        answered: Ne,
        nowMs: Qe,
        done: Fe,
        openSocial: ge,
        t: Ue
      } = ee;
      const Ke = GN(),
        [ke, ie] = (0, Be.useState)(new Map),
        [de, me] = (0, Be.useState)(new Map),
        [Oe, Re] = (0, Be.useState)(null),
        ue = (0, Be.useRef)(null);
      Hg(ue);
      const Ze = Me.baf2IslandId,
        Se = Me.baf2IslandCoop,
        re = null !== Se && void 0 !== Se && Se.baf2CoopMembers.some((ee => ee.baf2MemberKey === Oe)) ? Oe : null,
        Ie = function(ee, Me) {
          const Pe = ee.baf2IslandCoop;
          return Pe && Gg(Pe) || null !== Me ? void 0 : ee.baf2IslandInvitable
        }(Me, fe),
        De = function(ee, Me) {
          const Pe = ee.baf2IslandCoop;
          return Pe && Gg(Pe) ? {
            key: `${Kg}islandsCoopFull`,
            params: {
              max: String(Pe.baf2CoopMax)
            }
          } : void 0 !== ee.baf2IslandInvitable && null === Me || Pe && !Pe.baf2CoopManageHere ? null : "degraded" === Me || "stuck" === Me ? {
            key: `${Kg}islandsInviteNotLoaded`
          } : null === Me || function(ee) {
            return "notHome" === ee || "wilds" === ee || "visiting" === ee
          }(Me) || Sg(Me) ? {
            key: `${Kg}islandsInviteGoThere`
          } : {
            key: `${Kg}islandsInviteBusy`
          }
        }(Me, fe),
        be = () => {
          var ee;
          Re(null), null === (ee = ue.current) || void 0 === ee || ee.focus()
        };
      return (0, ZE.jsxs)("div", {
        ref: ue,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Cg(null === re ? Fe : be),
        children: [Se && (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Ue(`${dK}islandsPlayersTitle`, {
              count: String(Se.baf2CoopMembers.length),
              max: String(Se.baf2CoopMax)
            })
          }), (0, ZE.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: Se.baf2CoopMembers.map(((ee, Me) => {
              const Be = ee.baf2MemberKey,
                fe = Vg(ke.get(Be), Ne, Qe);
              return (0, ZE.jsxs)("li", {
                className: rf()("Baf2IslandPerson", {
                  Pending: fe
                }),
                children: [(0, ZE.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, ZE.jsx)("span", {
                    className: rf()("Baf2IslandPersonName", {
                      Here: ee.baf2MemberHere
                    }),
                    children: ee.baf2MemberName
                  }), ee.baf2MemberHere && (0, ZE.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Ue(`${dK}islandsPlayerHere`)
                  }), 0 === Me && (0, ZE.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Ue(`${dK}islandsPlayerOwner`)
                  }), Pe.remove && Me > 0 && !fe && re !== Be && (0, ZE.jsx)(ON.O, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ee;
                      Re(Be), null === (ee = ue.current) || void 0 === ee || ee.focus()
                    },
                    children: Ue(`${dK}islandsRemove`)
                  })]
                }), re === Be && (0, ZE.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, ZE.jsx)("p", {
                    children: ag(Ue, `${dK}islandsRemoveConfirm`, {
                      player: ee.baf2MemberName
                    })
                  }), (0, ZE.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, ZE.jsx)(ON.K, {
                      onClick: () => {
                        (ee => {
                          const Me = Ke.sendIslandEdit(`baf2coopremove ${Ze} ${ee.baf2MemberKey}`);
                          ie((Pe => new Map(Pe).set(ee.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: Me
                          }))), be()
                        })(ee)
                      },
                      children: Ue(`${dK}islandsRemoveYes`)
                    }), (0, ZE.jsx)(ON.h, {
                      onClick: be,
                      children: Ue(`${dK}islandsCancel`)
                    })]
                  })]
                })]
              }, Be)
            }))
          })]
        }), (void 0 !== Ie || null !== De) && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Ue(`${dK}islandsInviteTitle`)
        }), !Se && (void 0 !== Ie || null !== De) && (0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ue(`${dK}islandsInviteShareNote`)
        }), 0 === (null === Ie || void 0 === Ie ? void 0 : Ie.length) && (0, ZE.jsx)(rK, {
          openSocial: ge,
          t: Ue
        }), void 0 !== Ie && Ie.length > 0 && (0, ZE.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Ie.map((ee => {
            const Me = !0 === ee.baf2InvitableSent || Vg(de.get(ee.baf2InvitableId), Ne, Qe);
            return (0, ZE.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, ZE.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, ZE.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ee.baf2InvitableName
                }), ee.baf2InvitableFull && !Me && (0, ZE.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Ue(`${dK}islandsInviteTheirFull`, {
                    max: String(Ee)
                  })
                }), (Me || !ee.baf2InvitableFull) && (0, ZE.jsx)(ON.v, {
                  className: "Baf2IslandPersonButton",
                  disabled: Me,
                  onClick: () => {
                    (ee => {
                      const Me = Ke.sendIslandEdit(`baf2coopinvite ${Ze} ${ee}`);
                      me((Pe => new Map(Pe).set(ee, {
                        atMs: Date.now(),
                        answer: Me
                      })))
                    })(ee.baf2InvitableId)
                  },
                  children: Ue(Me ? `${dK}islandsInvited` : `${dK}islandsInvite`)
                })]
              })
            }, ee.baf2InvitableId)
          }))
        }), De && (0, ZE.jsx)(pg, {
          note: De,
          t: Ue
        }), (0, ZE.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, ZE.jsx)(ON.h, {
            onClick: Fe,
            children: Ue(`${dK}islandsDone`)
          })
        })]
      })
    }

    function rK(ee) {
      let {
        openSocial: Me,
        t: Pe
      } = ee;
      return (0, ZE.jsxs)(ZE.Fragment, {
        children: [(0, ZE.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Pe(Me ? `${dK}islandsInviteNobody` : `${dK}islandsInviteNobodyGuest`)
        }), Me && (0, ZE.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, ZE.jsx)(ON.h, {
            onClick: Me,
            children: Pe("socialBar:social")
          })
        })]
      })
    }

    function IK(ee) {
      let {
        className: Me,
        text: Pe,
        ConfirmButton: fe,
        confirmLabel: Ee,
        canConfirm: Ne,
        send: Qe,
        done: Fe,
        t: ge
      } = ee;
      const Ue = (0, Be.useRef)(null);
      Hg(Ue);
      const Ke = () => {
        Fe(null)
      };
      return (0, ZE.jsxs)("div", {
        ref: Ue,
        tabIndex: -1,
        className: rf()("Baf2IslandForm", Me),
        ...Cg(Ke),
        children: [(0, ZE.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Pe
        }), (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, ZE.jsx)(fe, {
            disabled: !Ne,
            onClick: () => {
              Ne && Fe(Qe())
            },
            children: Ee
          }), (0, ZE.jsx)(ON.h, {
            onClick: Ke,
            children: ge(`${dK}islandsCancel`)
          })]
        })]
      })
    }

    function DK(ee) {
      return "hidden" !== ee
    }

    function bK(ee) {
      var Me, Pe;
      let {
        card: fe,
        keepOwn: Ee,
        blocked: Ne,
        maxIslands: Qe,
        serverNowMs: Fe,
        nowMs: ge,
        actions: Ue,
        full: Ke,
        waits: ke,
        answered: ie,
        mode: de,
        setMode: me,
        pending: Oe,
        onSent: Re,
        switchTo: ue,
        leave: Ze,
        coopOn: Se,
        openSocial: re,
        t: Ie
      } = ee;
      const De = GN(),
        be = fe.baf2IslandActive,
        ve = be ? null : function(ee, Me) {
          if (ee <= 0) return null;
          const Pe = Me - ee;
          if (Pe < kE) return [`${Kg}islandsPlayedJustNow`];
          if (Pe < kg) return [`${Kg}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Pe / kE))
          }];
          if (Pe < ig) return [`${Kg}islandsPlayedHours`, {
            hours: String(Math.floor(Pe / kg))
          }];
          const Be = Math.floor(Pe / ig);
          return 1 === Be ? [`${Kg}islandsPlayedDay`] : [`${Kg}islandsPlayedDays`, {
            days: String(Be)
          }]
        }(fe.baf2IslandLastPlayedMs, Fe),
        ne = void 0 === (Ae = fe.baf2IslandItems) ? null : 0 === Ae ? [`${Kg}islandsItemsNone`] : 1 === Ae ? [`${Kg}islandsItemsOne`] : [`${Kg}islandsItems`, {
          count: String(Ae)
        }];
      var Ae;
      const ae = function(ee) {
          return ee ? 1 === ee ? [`${Kg}islandsWaitingOne`] : [`${Kg}islandsWaiting`, {
            count: String(ee)
          }] : null
        }(fe.baf2IslandWaiting),
        oe = fe.baf2IslandUnreadable,
        we = fe.baf2IslandCoop,
        Je = Xg(fe, Ue, Ee, Ke, Se, Ne),
        Xe = (0, Be.useRef)(null);
      Yg(null !== de, Xe);
      const le = () => {
          var ee;
          me(null), null === (ee = Xe.current) || void 0 === ee || ee.focus()
        },
        Ge = (ee, Me) => {
          le(), null !== ee && Re(ee, Me)
        },
        Ve = (ee, Me) => Ie(`${dK}${ee}`, {
          time: RE(Ie, Me)
        });
      return (0, ZE.jsxs)("li", {
        ref: Xe,
        tabIndex: -1,
        className: rf()("Baf2IslandCard", {
          Active: be,
          Pending: Oe,
          Shared: void 0 !== we
        }),
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, ZE.jsx)("strong", {
            className: "Baf2IslandName",
            children: fe.baf2IslandName
          }), be && (0, ZE.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Ie(`${dK}islandsOnThis`)
          }), we && (0, ZE.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Ie(`${dK}islandsShared`)
          })]
        }), "member" === (null === we || void 0 === we ? void 0 : we.baf2CoopRole) && (0, ZE.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ag(Ie, `${dK}islandsSharedBy`, {
            owner: we.baf2CoopOwner
          })
        }), void 0 !== oe && (0, ZE.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Ie("newer" === oe ? `${dK}islandsUnreadable` : `${dK}islandsDamaged`)
        }), "corrupt" === oe && Ke && (0, ZE.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ie(`${dK}islandsDamagedFull`)
        }), void 0 === oe && (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)(zg, {
            tier: fe.baf2IslandTier,
            t: Ie
          }), (0, ZE.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, ZE.jsx)("span", {
              children: 1 === fe.baf2IslandQuestsDone ? Ie(`${dK}islandsQuestsDoneOne`) : Ie(`${dK}islandsQuestsDone`, {
                count: String(fe.baf2IslandQuestsDone)
              })
            }), (0, ZE.jsx)("span", {
              children: 1 === fe.baf2IslandMachines ? Ie(`${dK}islandsMachinesOne`) : Ie(`${dK}islandsMachines`, {
                count: String(fe.baf2IslandMachines)
              })
            }), ne && (0, ZE.jsx)("span", {
              children: Ie(ne[0], ne[1])
            }), ae && (0, ZE.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Ie(ae[0], ae[1])
            }), ve && (0, ZE.jsx)("span", {
              children: Ie(ve[0], ve[1])
            })]
          })]
        }), we && void 0 === we.baf2CoopState && "people" !== de && (0, ZE.jsx)(uK, {
          members: we.baf2CoopMembers,
          t: Ie
        }), null === de && (0, ZE.jsx)(ZK, {
          card: fe,
          answered: ie,
          nowMs: ge,
          t: Ie
        }), Je.note && (0, ZE.jsx)(pg, {
          note: Je.note,
          className: rf()({
            Unreachable: void 0 !== (null === we || void 0 === we ? void 0 : we.baf2CoopState)
          }),
          t: Ie
        }), "rename" === de && (0, ZE.jsx)(OK, {
          card: fe,
          canRename: "enabled" === Je.rename,
          done: Ge,
          t: Ie
        }), "delete" === de && (0, ZE.jsx)(RK, {
          card: fe,
          canDelete: "enabled" === Je.delete,
          done: ee => {
            Ge(ee, we ? "delete" : void 0)
          },
          t: Ie
        }), "people" === de && (0, ZE.jsx)(SK, {
          card: fe,
          view: Je,
          blocked: Ne,
          maxIslands: Qe,
          answered: ie,
          nowMs: ge,
          done: le,
          openSocial: re,
          t: Ie
        }), "leave" === de && (0, ZE.jsx)(IK, {
          className: "Leave",
          text: ag(Ie, `${dK}islandsLeaveConfirm`, {
            island: fe.baf2IslandName,
            owner: null !== (Me = null === (Pe = fe.baf2IslandCoop) || void 0 === Pe ? void 0 : Pe.baf2CoopOwner) && void 0 !== Me ? Me : ""
          }),
          ConfirmButton: ON.K,
          confirmLabel: Ie(`${dK}islandsLeaveYes`),
          canConfirm: "enabled" === Je.leave,
          send: () => mK(De, fe),
          done: ee => {
            Ge(ee, "leave"), null !== ee && be && Ze()
          },
          t: Ie
        }), "unshare" === de && (0, ZE.jsx)(IK, {
          className: "Unshare",
          text: ag(Ie, `${dK}islandsStopSharingConfirm`, {
            island: fe.baf2IslandName
          }),
          ConfirmButton: ON.v,
          confirmLabel: Ie(`${dK}islandsStopSharing`),
          canConfirm: "enabled" === Je.unshare,
          send: () => De.sendIslandEdit(`baf2coopunshare ${fe.baf2IslandId}`),
          done: ee => {
            Ge(ee), null !== ee && Ze()
          },
          t: Ie
        }), null === de && !Oe && (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": fe.baf2IslandName,
          children: [DK(Je.switch) && (0, ZE.jsx)(ON.v, {
            disabled: "enabled" !== Je.switch,
            onClick: ue,
            children: "tryAgain" === Je.switchLabel ? Ie(`${dK}islandsTryAgain`) : ke.switch > 0 ? Ve("islandsSwitchIn", ke.switch) : Ie(`${dK}islandsSwitch`)
          }), DK(Je.rename) && (0, ZE.jsx)(ON.h, {
            disabled: "enabled" !== Je.rename,
            onClick: () => {
              me("rename")
            },
            children: Ie(`${dK}islandsRename`)
          }), DK(Je.people) && (0, ZE.jsx)(ON.h, {
            disabled: "enabled" !== Je.people,
            onClick: () => {
              me("people")
            },
            children: Ie("players" === Je.peopleLabel ? `${dK}islandsPlayersButton` : `${dK}islandsInviteButton`)
          }), DK(Je.unshare) && (0, ZE.jsx)(ON.h, {
            disabled: "enabled" !== Je.unshare,
            onClick: () => {
              me("unshare")
            },
            children: Ie(`${dK}islandsStopSharing`)
          }), DK(Je.dismiss) && (0, ZE.jsx)(ON.h, {
            disabled: "enabled" !== Je.dismiss,
            onClick: () => {
              Re(mK(De, fe), "dismiss"), be && Ze()
            },
            children: Ie(`${dK}islandsDismiss`)
          }), DK(Je.leave) && (0, ZE.jsx)(ON.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Je.leave,
            onClick: () => {
              me("leave")
            },
            children: be && ke.switch > 0 ? Ve("islandsLeaveIn", ke.switch) : Ie(`${dK}islandsLeave`)
          }), DK(Je.delete) && (0, ZE.jsx)(ON.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Je.delete,
            onClick: () => {
              me("delete")
            },
            children: ke.change > 0 && Je.deleteWaits ? Ve("islandsDeleteIn", ke.change) : Ie(`${dK}islandsDelete`)
          })]
        })]
      })
    }
    const vK = "buildAFactory2Game:";

    function nK(ee) {
      let {
        invite: Me,
        actions: Pe,
        full: fe,
        maxIslands: Ee,
        waitSeconds: Ne,
        focus: Qe,
        focused: Fe,
        join: ge,
        decline: Ue,
        t: Ke
      } = ee;
      const [ke, ie] = (0, Be.useState)(!1), de = (0, Be.useRef)(null);
      Yg(ke, de), (0, Be.useEffect)((() => {
        var ee;
        Qe && (ie(!0), null === (ee = de.current) || void 0 === ee || ee.focus(), Fe())
      }), [Qe, Fe]);
      const me = function(ee, Me, Pe, Be, fe) {
          return Pe ? {
            join: !1,
            note: {
              key: `${Kg}islandsJoinTooMany`,
              params: {
                max: String(Be)
              }
            }
          } : ee.baf2InvitePlayers >= fe ? {
            join: !1,
            note: {
              key: `${Kg}islandsJoinFull`
            }
          } : {
            join: Me.switch,
            note: null
          }
        }(Me, Pe, fe, Ee, 10),
        Oe = Me.baf2InviteIsland,
        Re = Me.baf2InvitePlayers,
        ue = () => {
          var ee;
          ie(!1), null === (ee = de.current) || void 0 === ee || ee.focus()
        },
        Ze = Ne > 0 && null === me.note ? Ke(`${vK}islandsJoinIn`, {
          time: RE(Ke, Ne)
        }) : Ke(`${vK}islandsJoin`);
      return (0, ZE.jsxs)("li", {
        ref: de,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...ke ? Cg(ue) : {},
        children: [(0, ZE.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, ZE.jsx)("strong", {
            className: "Baf2IslandName",
            children: Oe
          })
        }), (0, ZE.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: ag(Ke, `${vK}islandsInvitedBy`, {
            owner: Me.baf2InviteOwner
          })
        }), (0, ZE.jsx)(zg, {
          tier: Me.baf2InviteTier,
          t: Ke
        }), (0, ZE.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, ZE.jsx)("span", {
            children: 1 === Re ? Ke(`${vK}islandsPlayersCountOne`) : Ke(`${vK}islandsPlayersCount`, {
              count: String(Re)
            })
          })
        }), me.note && (0, ZE.jsx)(pg, {
          note: me.note,
          t: Ke
        }), ke && (0, ZE.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: ag(Ke, `${vK}islandsJoinConfirm`, {
            island: Oe
          })
        }), !ke && (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Oe,
          children: [(0, ZE.jsx)(ON.v, {
            disabled: !me.join,
            onClick: () => {
              var ee;
              ie(!0), null === (ee = de.current) || void 0 === ee || ee.focus()
            },
            children: Ze
          }), (0, ZE.jsx)(ON.h, {
            onClick: Ue,
            children: Ke(`${vK}islandsDecline`)
          })]
        }), ke && (0, ZE.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, ZE.jsx)(ON.v, {
            disabled: !me.join,
            onClick: ge,
            children: Ke(`${vK}islandsJoinYes`)
          }), (0, ZE.jsx)(ON.h, {
            onClick: ue,
            children: Ke(`${vK}islandsCancel`)
          })]
        })]
      })
    }

    function AK(ee) {
      let {
        invites: Me,
        actions: Pe,
        full: Be,
        maxIslands: fe,
        waitSeconds: Ee,
        focus: Ne,
        focused: Qe,
        leave: Fe,
        declined: ge,
        t: Ue
      } = ee;
      const Ke = GN();
      return (0, ZE.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, ZE.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Ue(`${vK}islandsInvitesTitle`)
        }), (0, ZE.jsx)("ul", {
          className: "Baf2IslandCards",
          children: Me.map((ee => {
            const Me = ee.baf2InviteId;
            return (0, ZE.jsx)(nK, {
              invite: ee,
              actions: Pe,
              full: Be,
              maxIslands: fe,
              waitSeconds: Ee,
              focus: Ne === Me,
              focused: Qe,
              join: () => {
                Ke.send(`baf2coopaccept ${Me}`), Fe()
              },
              decline: () => {
                Ke.send(`baf2coopdecline ${Me}`), ge(Me)
              },
              t: Ue
            }, Me)
          }))
        })]
      })
    }
    const aK = "buildAFactory2Game:";

    function oK(ee) {
      let {
        cards: Me,
        activeName: Pe,
        canStart: fe,
        waitSeconds: Ee,
        leave: Ne,
        t: Qe
      } = ee;
      const Fe = GN(),
        [ge, Ue] = (0, Be.useState)(!1),
        [Ke, ke] = (0, Be.useState)(""),
        ie = (0, Be.useRef)(null);
      Yg(ge, ie), (0, Be.useEffect)((() => {
        var ee;
        ge && (null === (ee = ie.current) || void 0 === ee || ee.focus())
      }), [ge]);
      const de = Rg(Me),
        me = mg(Ke),
        Oe = Og(me),
        Re = () => {
          fe && !Oe && (Fe.send("" === me || me === de ? ce : `${ce} ${me}`), Ne())
        },
        ue = () => {
          var ee;
          Ue(!1), null === (ee = ie.current) || void 0 === ee || ee.focus()
        };
      return (0, ZE.jsxs)("li", {
        ref: ie,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...ge ? Cg(ue) : {},
        children: [(0, ZE.jsx)("strong", {
          className: "Baf2IslandName",
          children: Qe(`${aK}islandsNewTitle`)
        }), !ge && (0, ZE.jsx)("p", {
          className: "Baf2IslandStats",
          children: Qe(`${aK}islandsNewNote`)
        }), ge && (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: ag(Qe, `${aK}islandsNewConfirm`, {
              name: Pe
            })
          }), (0, ZE.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Qe(`${aK}islandsNewNameLabel`), (0, ZE.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Ke,
              placeholder: de,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Wg,
              onChange: ee => {
                ke(ee.target.value)
              },
              ...Lg(Re, ue)
            })]
          }), Oe && (0, ZE.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Qe(`${aK}islandsNameReserved`)
          })]
        }), (0, ZE.jsxs)("div", {
          className: rf()("Baf2IslandButtons", {
            Stacked: ge
          }),
          children: [(0, ZE.jsx)(ON.v, {
            disabled: !fe || ge && Oe,
            onClick: () => {
              if (!ge) return ke(de), void Ue(!0);
              Re()
            },
            children: Ee > 0 ? Qe(`${aK}islandsNewIn`, {
              time: RE(Qe, Ee)
            }) : Qe(ge ? `${aK}islandsNewConfirmButton` : `${aK}islandsNew`)
          }), ge && (0, ZE.jsx)(ON.h, {
            onClick: ue,
            children: Qe(`${aK}islandsCancel`)
          })]
        })]
      })
    }

    function wK(ee) {
      var Me, Pe;
      let {
        message: fe,
        arrivedAtMs: Ee,
        close: Ne,
        leave: Qe,
        openSocial: Fe
      } = ee;
      const ge = GN(),
        {
          t: Ue
        } = (0, vf.A)(),
        Ke = qg(1e3),
        [ke, ie] = (0, Be.useState)(null),
        [de, me] = (0, Be.useState)(new Map),
        [Oe, Re] = (0, Be.useState)(new Set),
        ue = fe.baf2IslandCards,
        Ze = function(ee, Me, Pe, Be) {
          return (null !== ee && void 0 !== ee ? ee : []).filter((ee => Me + ee.baf2InviteLeftMs > Pe && !Be.has(ee.baf2InviteId)))
        }(fe.baf2IslandsInvites, Ee, Ke, Oe),
        Se = Ze.map((ee => ee.baf2InviteId)).join(" "),
        re = (0, Be.useRef)(null),
        Ie = Tg(re);
      xg(), (0, Be.useEffect)((() => {
        var ee, Me;
        null !== (ee = re.current) && void 0 !== ee && ee.contains(document.activeElement) || (null === (Me = re.current) || void 0 === Me || Me.focus())
      }), [fe, Se]), (0, Be.useEffect)((() => {
        me((ee => function(ee, Me, Pe, Be) {
          const fe = new Map;
          for (const Ee of Me) {
            const Me = ee.get(Ee.baf2IslandId);
            Me && (void 0 !== Me.untilGone || Be < Me.answer) && bg(Me, Ee, Pe) && fe.set(Ee.baf2IslandId, Me)
          }
          return fe.size === ee.size ? ee : fe
        }(ee, fe.baf2IslandCards, Date.now(), fe.baf2IslandsAnswered)))
      }), [fe]);
      const De = dg(Ee, fe.baf2IslandsWaitMs, Ke),
        be = fe.baf2IslandsBlocked,
        ve = rg(be, De),
        ne = function(ee, Me) {
          const Pe = rg(ee, 0);
          return {
            switch: Pe.switch ? Me : 0,
            change: Pe.change ? Me : 0
          }
        }(be, De),
        Ae = ue.length >= fe.baf2IslandsMax,
        ae = ue.length > 0,
        oe = function(ee, Me, Pe) {
          return ee + Math.max(0, Pe - Me)
        }(fe.baf2IslandsNowMs, Ee, Ke),
        we = null !== (Me = null === (Pe = ue.find((ee => ee.baf2IslandActive))) || void 0 === Pe ? void 0 : Pe.baf2IslandName) && void 0 !== Me ? Me : "",
        Je = function(ee) {
          const Me = ee.filter(Jg).length;
          return Me <= 1 && Me < ee.length
        }(ue),
        Xe = !0 === fe.baf2IslandsCoop,
        le = function(ee, Me) {
          const Pe = ee.find((ee => ee.baf2IslandActive)),
            Be = null === Pe || void 0 === Pe ? void 0 : Pe.baf2IslandCoop;
          return Pe && "member" === (null === Be || void 0 === Be ? void 0 : Be.baf2CoopRole) ? {
            key: `${Kg}islandsKeepOwnMember`,
            names: {
              owner: Be.baf2CoopOwner,
              island: Pe.baf2IslandName
            }
          } : {
            key: Me ? `${Kg}islandsKeepOwn` : `${Kg}islandsKeepOwnSolo`
          }
        }(ue, Xe),
        [Ge, Ve] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        void 0 !== fe.baf2IslandsFocusInvite && Ve(fe.baf2IslandsFocusInvite)
      }), [fe]);
      const ye = (0, Be.useCallback)((() => {
          Ve(null)
        }), []),
        Le = ke ? ue.find((ee => ee.baf2IslandId === ke.id)) : void 0,
        Ce = ke && Le && "hidden" !== Xg(Le, ve, Je, Ae, Xe, be)[ke.mode] ? ke : null;
      return (0, ZE.jsx)(mN.c, {
        close: Ne,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, ZE.jsxs)("section", {
          ref: re,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Ie ? {
            marginTop: `${Ie.marginTop}px`,
            maxHeight: `${Ie.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Ue(`${aK}islandsTitle`)
              }), ae && (0, ZE.jsx)("p", {
                children: Ue(`${aK}islandsSubtitle`, {
                  count: String(ue.length),
                  max: String(fe.baf2IslandsMax)
                })
              })]
            }), (0, ZE.jsx)(ON.n, {
              ariaLabel: Ue(`${aK}islandsClose`),
              onClick: Ne
            })]
          }), (0, ZE.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== be && (0, ZE.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: ag(Ue, ug(be, Zg(ue)), {
                island: we
              })
            }), ae && Ze.length > 0 && (0, ZE.jsx)(AK, {
              invites: Ze,
              actions: ve,
              full: Ae,
              maxIslands: fe.baf2IslandsMax,
              waitSeconds: ne.switch,
              focus: Ge,
              focused: ye,
              leave: Qe,
              declined: ee => {
                Re((Me => new Set(Me).add(ee)))
              },
              t: Ue
            }), ae && (0, ZE.jsxs)(ZE.Fragment, {
              children: [Ae && (0, ZE.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Ue(`${aK}islandsFull`, {
                  max: String(fe.baf2IslandsMax)
                })
              }), (0, ZE.jsx)("p", {
                className: "Baf2IslandsNote",
                children: ag(Ue, le.key, le.names)
              }), (0, ZE.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [ue.map((ee => {
                  const Me = ee.baf2IslandId;
                  return (0, ZE.jsx)(bK, {
                    card: ee,
                    keepOwn: Je,
                    coopOn: Xe,
                    openSocial: Fe,
                    blocked: be,
                    maxIslands: fe.baf2IslandsMax,
                    serverNowMs: oe,
                    nowMs: Ke,
                    actions: ve,
                    full: Ae,
                    waits: ne,
                    answered: fe.baf2IslandsAnswered,
                    mode: (null === Ce || void 0 === Ce ? void 0 : Ce.id) === Me ? Ce.mode : null,
                    setMode: ee => {
                      ie(null === ee ? null : {
                        id: Me,
                        mode: ee
                      })
                    },
                    pending: bg(de.get(Me), ee, Ke),
                    onSent: (Pe, Be) => {
                      me((fe => {
                        const Ee = {
                          atMs: Date.now(),
                          from: ee.baf2IslandName,
                          answer: Pe
                        };
                        return new Map(fe).set(Me, Be ? {
                          ...Ee,
                          untilGone: Be
                        } : Ee)
                      }))
                    },
                    leave: Qe,
                    switchTo: () => {
                      ge.send(`baf2islandswitch ${Me}`), Qe()
                    },
                    t: Ue
                  }, Me)
                })), !Ae && (0, ZE.jsx)(oK, {
                  cards: ue,
                  activeName: we,
                  canStart: ve.change,
                  waitSeconds: ne.change,
                  leave: Qe,
                  t: Ue
                })]
              })]
            })]
          })]
        })
      })
    }
    var JK = Pe(4410);
    const XK = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        pM: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      lK = Object.keys(XK),
      GK = new Set([...Object.keys(cM), ...[...lM.Press.recipes, ...lM["Wire Mill"].recipes].map((ee => ee.output))]),
      VK = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      yK = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      LK = / Bar$|Alloy$/,
      CK = /Porkchop|Beef|Mutton|Venison|Steak/,
      WK = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const YK = (0, Be.memo)((function(ee) {
      let {
        item: Me,
        name: Pe,
        amount: Be,
        selected: fe,
        small: Ee,
        onPick: Ne
      } = ee;
      return (0, ZE.jsxs)("button", {
        type: "button",
        className: rf()("Baf2TermTile", {
          On: fe,
          Small: Ee
        }),
        "aria-label": `${Pe}: ${Be}`,
        "aria-pressed": fe,
        onClick: () => {
          Ne(Me)
        },
        children: [(0, ZE.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2TermCount",
          children: mE(Be, 1e4)
        }), !Ee && (0, ZE.jsx)("span", {
          className: "Baf2TermName",
          children: Pe
        })]
      })
    }));

    function TK(ee) {
      let {
        store: Me,
        close: Pe,
        send: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), {
        isTouchScreen: Ne
      } = (0, uf.o)(["isTouchScreen"]);
      ! function(ee) {
        const [Me, Pe] = (0, Be.useState)(ee.version);
        (0, Be.useEffect)((() => (Pe(ee.version), ee.subscribe((() => {
          Pe(ee.version)
        })))), [ee])
      }(Me);
      const [Qe, Fe] = (0, Be.useState)("all"), [ge, Ue] = (0, Be.useState)(!1), [Ke, ke] = (0, Be.useState)(""), [ie, de] = (0, Be.useState)(""), [me, Oe] = (0, Be.useState)(null), [Re, ue] = (0, Be.useState)(!1), [Ze, Se, re] = function() {
        const ee = (0, Be.useRef)(null),
          [Me, Pe] = (0, Be.useState)(!1),
          fe = () => {
            const Me = ee.current;
            Pe(null !== Me && Me.scrollLeft + Me.clientWidth < Me.scrollWidth - 1)
          };
        return (0, Be.useEffect)(fe), (0, Be.useEffect)((() => {
          const Me = ee.current;
          if (!Me) return;
          const Pe = new ResizeObserver(fe);
          return Pe.observe(Me), () => {
            Pe.disconnect()
          }
        }), []), [ee, Me, fe]
      }(), Ie = (0, Be.useMemo)((() => new Map), [Ee]), De = ee => {
        let Me = Ie.get(ee);
        return void 0 === Me && (Me = function(ee, Me) {
          const Pe = /^(.+) \((.+)\)$/.exec(ee);
          return Pe ? Me(Pe[2], Pe[1]) : ee
        }((0, eE.c)(Ee, ee), ((ee, Me) => Ee("buildAFactory2Game:terminalTileKind", {
          kind: ee,
          base: Me
        }))), Ie.set(ee, Me)), Me
      }, be = Me.isReadOnly(), ve = Re && !be, ne = Me.recent(), Ae = Me.items(), ae = ie.trim().toLowerCase(), oe = ve ? Me.heldItems(me) : ("recent" === Qe ? ne : Ae).filter((ee => {
        const Me = De(ee);
        return ("all" === Qe || "recent" === Qe || function(ee) {
          return FE(ee) ? "farm" : VK.test(ee) ? "nuclear" : LK.test(ee) ? "bars" : CK.test(ee) ? "farm" : yK.test(ee) ? "pM" : GK.has(ee) ? "parts" : WK.test(ee) ? "farm" : "other"
        }(ee) === Qe) && ("" === ae || Me.toLowerCase().includes(ae)) && ("" === Ke || Me.toUpperCase().startsWith(Ke))
      })), we = new Set(Ae.map((ee => De(ee).charAt(0).toUpperCase()))), Je = ee => ve ? Me.heldAmount(ee) : Me.amount(ee), Xe = !ve && "recent" !== Qe && ne.length > 0, le = function(ee, Me) {
        return null !== ee && Me.includes(ee) ? ee : null
      }(me, Xe ? [...oe, ...ne] : oe), Ge = null === le ? 0 : Me.amount(le), Ve = null === le ? 0 : Je(le), ye = (0, Be.useCallback)((ee => {
        Oe((Me => Me === ee ? null : ee))
      }), []), Le = ee => Ve > 0 || ve && null === le && "fill" === ee && oe.length > 0, Ce = ve ? [
        ["one", Ee("buildAFactory2Game:terminalStoreOne")],
        ["stack", Ee("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Ee(null === le ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Ee("buildAFactory2Game:terminalTakeOne")],
        ["stack", Ee("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Ee("buildAFactory2Game:terminalFill")]
      ], We = ve ? Ee("buildAFactory2Game:terminalStoreEmpty") : "" !== Ke ? Ee("buildAFactory2Game:terminalEmptyLetter", {
        letter: Ke
      }) : "" !== ae ? Ee("buildAFactory2Game:terminalEmptySearch", {
        query: ie
      }) : Ee("buildAFactory2Game:terminalEmpty");
      return (0, ZE.jsx)(mN.c, {
        close: Pe,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              children: [(0, ZE.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Ee(Me.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, ZE.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, ZE.jsx)("span", {
                  className: rf()({
                    Off: ve
                  }),
                  children: Ee("buildAFactory2Game:terminalSubtitle", {
                    count: String(Me.siloCount())
                  })
                }), !be && (0, ZE.jsx)("span", {
                  className: rf()({
                    Off: !ve
                  }),
                  children: Ee("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !be && (0, ZE.jsx)(JK.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Ee("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Ee("buildAFactory2Game:terminalModeStore")
              }],
              value: ve ? "store" : "take",
              onChange: ee => {
                ue("store" === ee), Oe(null)
              },
              ariaLabel: Ee("buildAFactory2Game:terminalModes")
            }), (0, ZE.jsx)(ON.n, {
              onClick: Pe
            })]
          }), (0, ZE.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, ZE.jsxs)("div", {
              className: rf()("Baf2TermTools", {
                Hidden: ve
              }),
              children: [(0, ZE.jsx)("div", {
                ref: Ze,
                className: rf()("Baf2TermChips", {
                  MoreRight: Se
                }),
                onScroll: re,
                children: ge ? (0, ZE.jsxs)(ZE.Fragment, {
                  children: [(0, ZE.jsx)("button", {
                    type: "button",
                    "aria-label": Ee("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Ue(!1), ke("")
                    },
                    children: "\u2190"
                  }), [...we].sort().map((ee => (0, ZE.jsx)("button", {
                    type: "button",
                    className: rf()({
                      On: Ke === ee
                    }),
                    onClick: () => {
                      ke(Ke === ee ? "" : ee)
                    },
                    children: ee
                  }, ee)))]
                }) : (0, ZE.jsxs)(ZE.Fragment, {
                  children: [(0, ZE.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Ue(!0)
                    },
                    children: Ee("buildAFactory2Game:terminalLetters")
                  }), lK.map((ee => (0, ZE.jsx)("button", {
                    type: "button",
                    className: rf()({
                      On: Qe === ee
                    }),
                    onClick: () => {
                      Fe(ee)
                    },
                    children: Ee(XK[ee])
                  }, ee)))]
                })
              }), !Ne && (0, ZE.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: ie,
                placeholder: Ee("buildAFactory2Game:terminalSearch"),
                "aria-label": Ee("buildAFactory2Game:terminalSearch"),
                onChange: ee => {
                  de(ee.target.value)
                },
                onKeyDown: ee => {
                  ee.stopPropagation()
                }
              }), (0, ZE.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Ee("buildAFactory2Game:terminalResort"),
                title: Ee("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  Me.resort()
                },
                children: "\u21c5"
              })]
            }), Xe && (0, ZE.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, ZE.jsx)("span", {
                children: Ee(XK.recent)
              }), ne.map((ee => (0, ZE.jsx)(YK, {
                item: ee,
                name: De(ee),
                amount: Me.amount(ee),
                selected: le === ee,
                small: !0,
                onPick: ye
              }, ee)))]
            }), (0, ZE.jsx)("div", {
              className: "Baf2TermTiles",
              children: oe.length > 0 ? oe.map((ee => (0, ZE.jsx)(YK, {
                item: ee,
                name: De(ee),
                amount: Je(ee),
                selected: le === ee,
                onPick: ye
              }, ee))) : (0, ZE.jsx)("p", {
                className: "Baf2TermEmpty",
                children: We
              })
            }), (0, ZE.jsxs)("div", {
              className: rf()("Baf2TermActions", {
                Hidden: ve && 0 === oe.length
              }),
              children: [(0, ZE.jsx)("span", {
                className: "Baf2TermPicked",
                children: be ? (0, ZE.jsxs)(ZE.Fragment, {
                  children: [null !== le && Ge > 0 ? De(le) : Ee("buildAFactory2Game:terminalVisiting"), (0, ZE.jsx)("small", {
                    children: Ee("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== le ? (0, ZE.jsxs)(ZE.Fragment, {
                  children: [De(le), (0, ZE.jsx)("small", {
                    children: Ee("buildAFactory2Game:terminalStored", {
                      amount: Ge.toLocaleString()
                    })
                  })]
                }) : Ee(ve ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !be && Ce.map((ee => {
                let [Pe, Be] = ee;
                const Ee = "fill" === Pe ? ON.o : ON.h;
                return (0, ZE.jsx)(Ee, {
                  className: "Baf2TermTake",
                  disabled: !Le(Pe),
                  onClick: () => {
                    (ee => {
                      Le(ee) && fe(null === le ? Me.putAll() : ve ? Me.put(ee, le) : Me.take(ee, le))
                    })(Pe)
                  },
                  children: Be
                }, Pe)
              }))]
            })]
          })]
        })
      })
    }

    function xK(ee) {
      let {
        kind: Me,
        icon: Pe,
        label: Be,
        number: fe,
        preview: Ee,
        note: Ne,
        tone: Qe = null,
        share: Fe,
        onExplain: ge
      } = ee;
      return (0, ZE.jsxs)("button", {
        type: "button",
        className: rf()("NxLane", Me, {
          Warn: "warn" === Qe,
          Danger: "danger" === Qe
        }),
        onClick: ge,
        children: [(0, ZE.jsxs)("span", {
          className: "NxLaneHead",
          children: [Pe, (0, ZE.jsx)("span", {
            className: "NxLaneLabel",
            children: Be
          })]
        }), (0, ZE.jsxs)("span", {
          className: "NxLaneNum",
          children: [fe, Ee && (0, ZE.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Ee]
          })]
        }), (0, ZE.jsx)("span", {
          className: "NxLaneNote",
          children: Ne
        }), void 0 !== Fe && (0, ZE.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Fe)) + "%"
          }
        })]
      })
    }

    function HK(ee) {
      let {
        kind: Me,
        step: Pe,
        short: Be,
        planned: fe
      } = ee;
      return (0, ZE.jsx)("i", {
        className: rf()("NxPipe", Me, `Step${Pe}`, {
          Short: Be,
          Planned: fe
        }),
        "aria-hidden": "true"
      })
    }

    function qK(ee) {
      let {
        max: Me,
        bands: Pe,
        ticks: Be,
        now: fe,
        settle: Ee,
        settleTone: Ne,
        onExplain: Qe
      } = ee;
      const Fe = ee => Math.max(0, Math.min(Me, ee)) / Me * 100 + "%";
      let ge = 0;
      return (0, ZE.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Qe,
        children: [(0, ZE.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Pe.map((ee => {
            const Me = {
              bottom: Fe(ge),
              height: `calc(${Fe(ee.upTo)} - ${Fe(ge)})`
            };
            return ge = ee.upTo, (0, ZE.jsx)("i", {
              className: rf()("NxGaugeBand", ee.kind),
              style: Me
            }, ee.kind)
          })), null !== fe && (0, ZE.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Fe(fe)
            }
          }), void 0 !== Ee && null !== Ee && (0, ZE.jsx)("i", {
            className: rf()("NxGaugeSettle", {
              Bad: "bad" === Ne
            }),
            style: {
              bottom: Fe(Ee)
            }
          })]
        }), (0, ZE.jsx)("span", {
          className: "NxGaugeTicks",
          children: Be.map((ee => (0, ZE.jsx)("small", {
            style: {
              bottom: Fe(ee)
            },
            children: ee
          }, ee)))
        })]
      })
    }

    function zK(ee) {
      const [Me, Pe] = (0, Be.useState)(null), [fe, Ee] = (0, Be.useState)((() => {
        try {
          return null === window.localStorage.getItem(ee)
        } catch {
          return !1
        }
      })), Ne = (0, Be.useRef)(null);
      (0, Be.useEffect)((() => () => {
        null !== Ne.current && clearTimeout(Ne.current)
      }), []);
      const Qe = (0, Be.useCallback)((Me => {
          Pe(Me), Ee(!1);
          try {
            window.localStorage.setItem(ee, "1")
          } catch {}
          null !== Ne.current && clearTimeout(Ne.current), Ne.current = setTimeout((() => {
            Ne.current = null, Pe(null)
          }), 5e3)
        }), [ee]),
        Fe = (0, Be.useCallback)(((Me, Pe) => {
          const Be = `${ee}:${Me}`;
          try {
            if (null !== window.localStorage.getItem(Be)) return;
            window.localStorage.setItem(Be, "1")
          } catch {
            return
          }
          Qe(Pe)
        }), [Qe, ee]);
      return {
        explained: Me,
        hinting: fe,
        explain: Qe,
        explainOnce: Fe
      }
    }

    function pK(ee) {
      let {
        text: Me,
        tone: Pe,
        explained: Be
      } = ee;
      return (0, ZE.jsxs)("p", {
        className: rf()("NxStatus", null === Be ? Pe : "Explain"),
        "aria-live": "polite",
        children: [null !== Be && (0, ZE.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Be && void 0 !== Be ? Be : Me]
      })
    }
    const cK = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function jK(ee, Me) {
      const Pe = Number(ee[Me]);
      return 1 === Pe || 2 === Pe || 3 === Pe ? Pe : 0
    }

    function sK(ee) {
      return !!OF("reactor", ee.baf2RxNeed) || void 0 !== ee.baf2RxLayout && ee.baf2RxNeed.some((ee => {
        let [Me, Pe] = ee;
        return Pe > 0 && cK.includes(Me)
      }))
    }
    const hK = "buildAFactory2Game:";

    function tK(ee) {
      let {
        status: Me,
        store: Pe,
        busy: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)();
      return function(ee) {
        return 0 !== (ee.baf2RxFlags & mM) && (!ee.baf2RxFormed || void 0 !== ee.baf2RxLayout)
      }(Me) ? (0, ZE.jsx)(ON.o, {
        disabled: !sK(Me) || Be,
        onClick: () => {
          Pe.tap("fill", (() => {
            Pe.send("fill")
          }))
        },
        children: fe(void 0 !== Me.baf2RxLayout ? `${hK}rxFillLayout` : `${hK}rxFill`)
      }) : null
    }

    function ek(ee) {
      let {
        status: Me,
        store: Pe,
        readOnly: fe,
        bare: Ee = !1
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Qe = Me.baf2RxLayout, [Fe, ge, Ue] = Me.baf2RxDims, Ke = (0, Be.useMemo)((() => {
        if (void 0 === Qe) return 0;
        const ee = Uint8Array.from(Qe, ((ee, Me) => jK(Qe, Me)));
        return pQ([Fe - 2, ge - 2, Ue - 2], ee).max
      }), [Qe, Fe, ge, Ue]);
      return void 0 === Qe ? null : (0, ZE.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Ee && (0, ZE.jsx)("span", {
          className: "Baf2RxHint",
          children: Ne(`${hK}rxLayoutLine`, {
            amount: DF(Ke)
          })
        }), !fe && (0, ZE.jsx)(ON.h, {
          onClick: () => {
            Pe.send("layout", 0)
          },
          children: Ne(`${hK}rxLayoutHide`)
        })]
      })
    }
    const Mk = "buildAFactory2Game:",
      Pk = {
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

    function Bk(ee) {
      let {
        id: Me,
        title: Pe,
        body: Be,
        bodyParams: fe,
        yes: Ee,
        cancel: Ne,
        confirm: Qe
      } = ee;
      const {
        t: Fe
      } = (0, vf.A)();
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": Me,
        children: [(0, ZE.jsx)("h3", {
          id: Me,
          children: Fe(Pe)
        }), (0, ZE.jsx)("p", {
          children: Fe(Be, fe)
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, ZE.jsx)(ON.k, {
            onClick: Ne,
            children: Fe(`${Mk}rxCancel`)
          }), (0, ZE.jsx)(ON.K, {
            onClick: Qe,
            children: Fe(Ee)
          })]
        })]
      })
    }

    function fk(ee) {
      const [Me, Pe] = (0, Be.useState)((() => ee.get()));
      return (0, Be.useEffect)((() => (Pe(ee.get()), ee.subscribe((() => {
        Pe(ee.get())
      })))), [ee]), Me
    }

    function Ek(ee) {
      let {
        kind: Me,
        cap: Pe,
        busy: fe = !1,
        whyNot: Ee = null,
        apart: Ne
      } = ee;
      const {
        t: Qe
      } = (0, vf.A)(), [Fe, ge] = (0, Be.useState)(!1), Ue = null !== Ee, Ke = (0, Be.useRef)(null);
      if ((0, Be.useEffect)((() => {
          Ue && ge(!1)
        }), [Ue]), (0, Be.useLayoutEffect)((() => {
          var ee;
          const Me = null === (ee = Ke.current) || void 0 === ee ? void 0 : ee.firstElementChild;
          Ue ? null === Me || void 0 === Me || Me.setAttribute("aria-disabled", "true") : fe || null === Me || void 0 === Me || Me.removeAttribute("aria-disabled")
        })), !Fe || Ue) return (0, ZE.jsx)("span", {
        ref: Ke,
        className: "Baf2RxApartWrap",
        children: (0, ZE.jsx)(ON.k, {
          disabled: fe,
          className: rf()({
            Baf2RxNotYet: Ue
          }),
          onClick: () => {
            Ee ? Ee() : ge(!0)
          },
          children: Qe(`${Mk}rxApart`)
        })
      });
      const ke = "battery" === Me,
        ie = void 0 === Pe ? `${Mk}batApartConfirmBodyPlan` : `${Mk}batApartConfirmBody`;
      return (0, ZE.jsx)(Bk, {
        id: `baf2ApartTitle_${Me}`,
        title: ke ? `${Mk}batApartConfirmTitle` : `${Mk}rxApartConfirmTitle`,
        body: ke ? ie : `${Mk}rxApartConfirmBody`,
        bodyParams: void 0 === Pe ? void 0 : {
          cap: Pe
        },
        yes: `${Mk}rxApart`,
        cancel: () => {
          ge(!1)
        },
        confirm: () => {
          ge(!1), Ne()
        }
      })
    }

    function Nk(ee) {
      let {
        mood: Me,
        big: Pe
      } = ee;
      const Be = Pk[Me],
        fe = [];
      return Be.rows.forEach(((ee, Me) => {
        for (let Pe = 0; Pe < ee.length; Pe++) "." !== ee[Pe] && fe.push((0, ZE.jsx)("rect", {
          x: Pe + 1,
          y: Me + 1,
          width: 1,
          height: 1,
          fill: "w" === ee[Pe] ? "#8fd3ff" : Be.colour
        }, `${Pe},${Me}`))
      })), (0, ZE.jsxs)("svg", {
        className: rf()("Baf2RxFace", {
          Big: Pe,
          Alarm: "alarm" === Me
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, ZE.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, ZE.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), fe]
      })
    }

    function Qk(ee) {
      return dE(ee, "+").replace("+", "")
    }

    function Fk(ee) {
      let {
        kind: Me,
        dims: Pe,
        cap: Be,
        disabled: fe,
        compact: Ee,
        resize: Ne
      } = ee;
      const {
        t: Qe
      } = (0, vf.A)(), {
        min: Fe,
        max: ge
      } = CP(Me), Ue = Math.min(Be, ge), Ke = [`${Mk}rxWide`, `${Mk}rxTall`, `${Mk}rxDeep`], ke = {
        w: String(Pe[0]),
        h: String(Pe[1]),
        d: String(Pe[2]),
        blocks: String(IF(Me, Pe))
      };
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, ZE.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Pe.map(((ee, Me) => {
            const Ee = Be => {
                const fe = [Pe[0], Pe[1], Pe[2]];
                fe[Me] = ee + Be, Ne(fe)
              },
              ke = ee >= Ue;
            return (0, ZE.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, ZE.jsx)("button", {
                type: "button",
                "aria-label": Qe(`${Mk}rxSmaller`),
                disabled: fe || ee <= Fe,
                onClick: () => {
                  Ee(-1)
                },
                children: "\u2212"
              }), (0, ZE.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ee, (0, ZE.jsx)("small", {
                  children: Qe(Ke[Me])
                })]
              }), (0, ZE.jsx)("button", {
                type: "button",
                "aria-label": Qe(`${Mk}rxBigger`),
                disabled: fe || ke,
                onClick: () => {
                  Ee(1)
                },
                children: ke && Be < ge ? "\ud83d\udd12" : "+"
              })]
            }, Ke[Me])
          }))
        }), !Ee && (0, ZE.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === Me ? Qe(`${Mk}rxSizeLine`, {
            ...ke,
            water: String(rF(Pe))
          }) : Qe(`${Mk}batSizeLine`, ke)
        })]
      })
    }

    function gk(ee) {
      let {
        on: Me,
        label: Pe,
        disabled: Be,
        locked: fe,
        pending: Ee,
        toggle: Ne
      } = ee;
      return (0, ZE.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": Me,
        disabled: Be,
        "aria-disabled": fe || void 0,
        className: rf()("Baf2RxSwitch", {
          On: Me,
          Locked: fe,
          Pending: Ee
        }),
        onClick: Ne,
        children: [(0, ZE.jsx)("span", {
          className: "Baf2RxKnob"
        }), Pe]
      })
    }
    const Uk = "buildAFactory2Game:",
      Kk = .95;

    function kk(ee, Me) {
      return 0 !== (ee.baf2RxFlags & Me)
    }

    function ik(ee) {
      return "cryo" === ee ? he.r : he.s
    }

    function dk(ee) {
      var Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
      return ee.baf2RxCryo ? {
        Si: "cryo",
        usePerS: null !== (fe = ee.baf2RxCryoUse) && void 0 !== fe ? fe : 0,
        needPerS: null !== (Ee = ee.baf2RxCryoNeed) && void 0 !== Ee ? Ee : 0,
        inPerS: null !== (Ne = ee.baf2RxCryoIn) && void 0 !== Ne ? Ne : 0,
        stored: null !== (Qe = ee.baf2RxCryoStored) && void 0 !== Qe ? Qe : 0,
        makersShort: null !== (Fe = ee.baf2RxMixersShort) && void 0 !== Fe ? Fe : 0,
        waterBeside: null !== (ge = ee.baf2RxWaterUse) && void 0 !== ge ? ge : 0,
        pct: ee.baf2RxWater
      } : {
        Si: "water",
        usePerS: null !== (Me = ee.baf2RxWaterUse) && void 0 !== Me ? Me : 0,
        needPerS: null !== (Pe = ee.baf2RxWaterNeed) && void 0 !== Pe ? Pe : 0,
        inPerS: ee.baf2RxWaterIn,
        stored: ee.baf2RxWaterStored,
        makersShort: null !== (Be = ee.baf2RxCondensersShort) && void 0 !== Be ? Be : 0,
        waterBeside: 0,
        pct: ee.baf2RxWater
      }
    }

    function mk(ee) {
      const Me = "running" === ee.baf2RxState || "idle" === ee.baf2RxState;
      return ee.baf2RxFormed && ee.baf2RxTarget !== ee.baf2RxThrottle && Me ? Ok(ee, ee.baf2RxTarget) : null
    }

    function Ok(ee, Me) {
      const [Pe, Be, fe, , , , Ee, , Ne] = ee.baf2RxStats, Qe = kk(ee, iM), Fe = dk(ee), ge = Fe.pct / 100, {
        gen: Ue,
        out: Ke,
        load: ke
      } = function(ee, Me, Pe, Be) {
        const fe = Pe ? WQ : 1,
          Ee = Math.min(ee.fuelHeat * fe * Math.max(0, Math.min(1, Me)), ee.size * fe);
        return {
          gen: Ee,
          out: Ee,
          load: EF(Ee, ee.cooling, Be)
        }
      }({
        fuelHeat: Pe,
        cooling: Be,
        size: fe
      }, Me / 100, Qe, ge), ie = QF(Ee || zQ(...ee.baf2RxDims)), de = ee.baf2RxHeat, me = Math.abs(ke - de), Oe = function(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : he.s;
        const Ee = Pe ? WQ : 1,
          Ne = Math.min(ee.fuelHeat * Ee * Me / 100, ee.size * Ee),
          Qe = Ne,
          Fe = ee.fuelHeat * Ee,
          ge = ee.cooling * fF(Be.pct / 100),
          Ue = Fe > 0 && ge < ee.size * Ee ? Math.floor(100 * ge / Fe) : 100,
          Ke = Ne * fe - Be.inPerS;
        return {
          out: Qe,
          hotAbove: Ue >= 100 ? null : Math.max(0, Ue),
          waterSecs: Be.pct >= 100 && Ke > 1e-6 ? Math.max(0, Be.stored) / Ke : null
        }
      }({
        fuelHeat: Pe,
        cooling: Be,
        size: fe
      }, Me, Qe, {
        pct: Fe.pct,
        inPerS: Fe.inPerS,
        stored: Fe.stored
      }, ik(Fe.Si));
      return {
        pct: Me,
        out: Ke,
        coolPerS: Ue * ik(Fe.Si),
        pelletsPerMin: Ne > 0 ? Ke / Ne * 60 : 0,
        settle: ke,
        settleS: me > 2 ? ie * Math.log(me / 2) : 0,
        overheatS: ke > 100 && de < 100 ? ie * Math.log((ke - de) / (ke - 100)) : null,
        hotAbove: Oe.hotAbove,
        coolantSecs: Oe.waterSecs
      }
    }

    function Rk(ee) {
      return ee.baf2RxThrottle <= 0 && "running" !== ee.baf2RxState ? 0 : Ok(ee, ee.baf2RxTarget).pelletsPerMin / 60
    }

    function uk(ee, Me) {
      if (ee <= 0 || Me <= 0) return 0;
      const Pe = ee / Me;
      return Pe < .25 ? 1 : Pe < .5 ? 2 : Pe < .8 ? 3 : 4
    }

    function Zk(ee, Me) {
      const Pe = {};
      for (const [Be, fe] of Object.entries(Me.params)) Pe[Be] = "time" === Be ? RE(ee, fe) : "amount" === Be ? DF(fe) : String(Math.round(fe));
      return ee(Me.key, Pe)
    }

    function Sk(ee, Me) {
      return {
        key: `${Uk}${ee}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: Me
      }
    }

    function rk(ee) {
      var Me;
      const Pe = kk(ee, iM),
        Be = "running" === ee.baf2RxState,
        fe = KF(ee),
        Ee = ee.baf2RxHeat;
      var Ne;
      if (Be && Ee > LQ) return {
        key: null !== (Ne = fe.fix) && void 0 !== Ne ? Ne : `${Uk}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Qe = Be ? Ok(ee, ee.baf2RxTarget).coolantSecs : null,
        Fe = "cryo" === dk(ee).Si;
      if (null !== Qe && Qe >= 1 && Qe <= 30) return Sk(Fe ? "rxWarnCryo" : "rxWarnWater", "bad");
      const ge = HQ(zQ(...ee.baf2RxDims)).waste,
        Ue = Be ? RF(ee, ge, Rk(ee)).fullInS : null;
      if (null !== Ue && Ue <= 120 && ee.baf2RxWaste >= .5 * ge) return Sk("rxWarnWaste", "warn");
      if (null !== Qe && Qe >= 1) return Sk(Fe ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Qe
      });
      const Ke = "noWater" === ee.baf2RxState && Ee > LQ;
      if (ee.baf2RxDamage >= 1 && !Ke) return Sk("rxDamagedHeals", "warn", {
        pct: ee.baf2RxDamage
      });
      if (ee.baf2RxCryoCut) return Sk("rxFix_cryoCut", "warn");
      const ke = dk(ee);
      if ("noWater" === ee.baf2RxState && "cryo" === ke.Si) return Sk("noWater" === ee.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const ie = fe.fix === `${Uk}rxFix_scramCool` || "idle" === ee.baf2RxState && ee.baf2RxTarget <= 0;
      if (ie && ee.baf2RxFuel <= 0) return Sk("rxFix_noFuel", "warn");
      if (ie && ee.baf2RxWaterIn <= 0 && (null !== (Me = ee.baf2RxCryoIn) && void 0 !== Me ? Me : 0) <= 0) return Sk("rxFix_noWater", "warn");
      const de = fe.fix === `${Uk}rxFix_scramCool` ? iF(ee) : null;
      if (null !== de) return {
        key: de.key,
        params: {
          amount: de.amount
        },
        tone: "info"
      };
      if ("running" !== ee.baf2RxState && "idle" !== ee.baf2RxState && null !== fe.fix) return {
        key: fe.fix,
        params: {},
        tone: "scram" === ee.baf2RxState ? "info" : Ke ? "bad" : "warn"
      };
      var me;
      if ("idle" === ee.baf2RxState && ee.baf2RxTarget <= 0) return {
        key: null !== (me = fe.fix) && void 0 !== me ? me : `${Uk}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Oe = ee.baf2RxCryoStarved;
      if ("cryo" === ke.Si && Oe && ke.needPerS > 0 && ke.usePerS < Kk * ke.needPerS) return Sk("noWater" === Oe ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Re = "cryo" === ke.Si,
        ue = ke.needPerS > 0 && ke.usePerS < Kk * ke.needPerS;
      if (Re ? ue || ke.makersShort > 0 && ke.pct < 100 : ke.pct < 100) {
        const Me = Re && ue ? Math.floor(100 * ke.usePerS / ke.needPerS) : Math.min(100, ke.pct);
        if (ke.makersShort > 0) {
          return Sk(`${Re?"rxCryoShortLine":"rxWaterShortLine"}${1===ke.makersShort?"One":""}${!Re&&ee.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: Me,
            count: ke.makersShort
          })
        }
        return Sk(Re ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: Me
        })
      }
      const Ze = function(ee) {
        const [Me, Pe, Be] = ee.baf2RxStats, fe = dk(ee), Ee = NF({
          fuelHeat: Me,
          cooling: Pe,
          size: Be
        }, "cryo" === fe.Si ? he.g : 1, !0);
        return Math.max(0, Ee * ik(fe.Si) - fe.inPerS)
      }(ee);
      if (Pe && Ze > 0) return Sk("cryo" === ke.Si ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(Ze)
      });
      if (Ee >= PF) return Sk("rxHotLine", "warn");
      const Se = Ok(ee, ee.baf2RxTarget);
      var re;
      if (null !== Se.overheatS) return Sk("rxWillOverheat", "bad", {
        pct: ee.baf2RxTarget,
        time: Se.overheatS,
        safe: null !== (re = Se.hotAbove) && void 0 !== re ? re : 100
      });
      if (Math.abs(Se.settle - Ee) >= 3) return Sk("rxSettling", "info", {
        pct: ee.baf2RxTarget,
        heat: Math.round(Se.settle),
        time: Se.settleS
      });
      const Ie = iF(ee);
      if (null !== Ie) return {
        key: Ie.key,
        params: {
          amount: Ie.amount
        },
        tone: "info"
      };
      const De = function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== Me && ("running" !== Me || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ee.rods ? `${FF}rxLimitNoRods` : `${FF}rxLimit_${MF(ee)}`
      }({
        rods: ee.baf2RxStats[3],
        ...kF(ee)
      }, ee.baf2RxState, ee.baf2RxOut >= Kk * ee.baf2RxMaxNow, !1);
      if (De === `${Uk}rxLimit_size`) {
        const [Me, , Pe, Be] = ee.baf2RxStats, fe = Be > 0 && Me > 0 ? Math.ceil(Pe / (Me / Be) - 1e-9) : Be, Ee = ee.baf2RxDims.every((ee => ee >= CP("reactor").max));
        if (fe < Be) return Sk(Ee ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: fe,
          have: Be
        });
        if (Ee) return Sk("rxLimit_sizeMax", "info")
      }
      return null !== De ? {
        key: De,
        params: {},
        tone: "info"
      } : Sk("rxSteady", "ok", {
        pct: ee.baf2RxTarget
      })
    }

    function Ik(ee) {
      var Me;
      if (ee.melted) return Sk("rxMeltedBody", "bad");
      if (-1 === ee.bad) return Sk("rxFix_noRoom", "warn");
      if (ee.bad > 0) return Sk(1 === ee.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ee.bad
      });
      if (ee.left > 0) {
        const Me = 1 === ee.left ? "One" : "";
        return Sk(ee.canFill ? `rxPlanLeft${Me}` : `rxPlanLeftNoFill${Me}`, "info", {
          count: ee.left
        })
      }
      if (0 === ee.rods) return Sk("rxLimitNoRods", "warn");
      const Pe = null !== (Me = ee.idle) && void 0 !== Me ? Me : 0;
      return Pe > 0 ? Sk(1 === Pe ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Pe
      }) : Sk("rxPlanReady", "ok")
    }

    function Dk(ee) {
      return Math.floor(Math.max(0, ee[1] - 1) / 2)
    }

    function bk(ee) {
      if (ee >= jQ && ee < sQ) {
        const Me = ee - jQ;
        return {
          key: 0 === Me ? `${Uk}rxWhy_rodAlone` : 1 === Me ? `${Uk}rxWhy_rodOne` : `${Uk}rxWhy_rod`,
          params: {
            count: String(Me),
            heat: String(oQ * (1 + wQ * Me))
          }
        }
      }
      return ee === sQ ? {
        key: `${Uk}rxWhy_channel`,
        params: {
          amount: String(XQ)
        }
      } : ee === hQ ? {
        key: `${Uk}rxWhy_deadChannel`,
        params: {}
      } : ee === tQ ? {
        key: `${Uk}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Uk}rxWhy_core`,
        params: {}
      }
    }
    const vk = "buildAFactory2Game:";

    function nk(ee, Me) {
      return 0 !== (ee.baf2RxFlags & Me)
    }

    function Ak(ee) {
      let {
        status: Me,
        pending: Pe,
        store: Be,
        explain: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), Ne = nk(Me, kM), Qe = Me.baf2RxTarget, Fe = Me.baf2RxThrottle, ge = function(ee) {
        return {
          press: () => {
            ee.throttlePress()
          },
          drag: Me => {
            ee.throttleDrag(Me)
          },
          release: () => {
            ee.throttleRelease()
          }
        }
      }(Be), Ue = null === (Ke = Ok(Me, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Ke - 10),
        red: Ke
      };
      var Ke;
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2RxThrottle", {
          Off: Ne
        }),
        onClick: () => {
          Ne && fe(`${vk}rxWhy_startFirst`)
        },
        children: [(0, ZE.jsx)("span", {
          className: "HideNarrow",
          children: Ee(`${vk}rxThrottle`)
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, ZE.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Qe,
            disabled: Ne,
            style: Ne ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Ee(`${vk}rxThrottle`),
            onPointerDown: () => {
              ge.press();
              const ee = () => {
                window.removeEventListener("pointerup", ee), window.removeEventListener("pointercancel", ee), ge.release()
              };
              window.addEventListener("pointerup", ee), window.addEventListener("pointercancel", ee)
            },
            onKeyUp: ge.release,
            onChange: ee => {
              ge.drag(Number(ee.target.value))
            }
          }), (0, ZE.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Ue.amber}%, #ffb020 ${Ue.amber}% ${Ue.red}%, #ff3b30 ${Ue.red}%)`
            },
            "aria-hidden": "true"
          }), (0, ZE.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Fe}% + ${8*(1-Fe/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, ZE.jsxs)("b", {
          children: [`${Qe}%`, (0, ZE.jsx)("i", {
            className: rf()("Baf2RxPendingDot", {
              On: Pe
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function ak(ee) {
      let {
        status: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), Be = Ok(Me, Me.baf2RxTarget), fe = dk(Me).Si, Ee = Pe("cryo" === fe ? `${vk}rxRateCryo` : `${vk}rxRateWater`, {
        rate: Qk(Be.coolPerS)
      }), Ne = Pe(`${vk}rxChain`, {
        pct: String(Me.baf2RxTarget),
        out: DF(Be.out),
        heat: String(Math.round(Be.settle)),
        coolant: Ee
      }), Qe = null !== Be.coolantSecs ? Be.coolantSecs >= 1 ? Pe("cryo" === fe ? `${vk}rxThrottleCryoOut` : `${vk}rxThrottleWaterOut`, {
        time: RE(Pe, Be.coolantSecs)
      }) : Pe("cryo" === fe ? `${vk}rxThrottleCryoDry` : `${vk}rxThrottleWaterDry`) : null;
      return (0, ZE.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Ne, null !== Qe ? (0, ZE.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Qe]
        }) : (0, ZE.jsxs)("span", {
          children: [" \xb7 ", Pe(`${vk}rxChainPellets`, {
            amount: bF(Be.pelletsPerMin)
          })]
        })]
      })
    }

    function wk(ee) {
      let {
        view: Me,
        store: Pe,
        explain: fe,
        explainOnce: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), {
        status: Qe
      } = Me, [Fe, ge] = (0, Be.useState)(!1), Ue = nk(Qe, kM), ke = nk(Qe, iM), ie = !nk(Qe, OM), de = Qe.baf2RxHeat > 100;
      return (0, ZE.jsxs)(ZE.Fragment, {
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, ZE.jsx)(Ak, {
            status: Qe,
            pending: Me.throttlePending,
            store: Pe,
            explain: fe
          }), (0, ZE.jsx)(gk, {
            on: ke,
            label: ke ? Ne(`${vk}rxOdLeft`, {
              time: RE(Ne, Qe.baf2RxOdLeft)
            }) : Ne(`${vk}rxOverdrive`),
            locked: ie,
            pending: 0 !== (Me.pendingFlags & iM),
            toggle: () => {
              ie ? fe(`${vk}rxOverdriveTier`, {
                amount: String(Ke(13))
              }) : ke ? Pe.setFlag(iM, !1) : Me.odConfirmed ? Pe.setFlag(iM, !0) : ge(!0)
            }
          }), Ue || Me.startGuard ? (0, ZE.jsx)(ON.v, {
            disabled: Me.busy.has("start") || Me.startGuard,
            onClick: () => {
              Pe.tap("start", (() => {
                Pe.setFlag(kM, !1)
              }))
            },
            children: Ne(Me.startGuard ? `${vk}rxStarting` : `${vk}rxStart`)
          }) : (0, ZE.jsx)("span", {
            className: rf()("Baf2RxScram", {
              Pulse: de
            }),
            children: (0, ZE.jsx)(ON.K, {
              onClick: () => {
                Pe.shutDown()
              },
              children: Ne(`${vk}rxScram`)
            })
          })]
        }), (0, ZE.jsx)(ak, {
          status: Qe
        }), Fe && (0, ZE.jsx)(Bk, {
          id: "baf2RxOdTitle",
          title: `${vk}rxOdConfirmTitle`,
          body: `${vk}rxOdConfirmBody`,
          yes: `${vk}rxOdConfirm`,
          cancel: () => {
            ge(!1)
          },
          confirm: () => {
            ge(!1), Pe.tap("odConfirm", (() => {
              Pe.confirmOverdrive(), Pe.setFlag(iM, !0)
            })), Ee(`${vk}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Jk(ee) {
      let {
        view: Me,
        store: Pe,
        keepSize: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), {
        status: Ee
      } = Me;
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, ZE.jsx)(Fk, {
          kind: "reactor",
          dims: Me.dims,
          cap: Ee.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ee => {
            Pe.resize(ee)
          }
        }), Be ? (0, ZE.jsx)(ON.k, {
          onClick: Be,
          children: fe(`${vk}rxKeepSize`)
        }) : (0, ZE.jsxs)(ZE.Fragment, {
          children: [(0, ZE.jsx)(gk, {
            on: Me.guide,
            label: fe(`${vk}rxGuide`),
            toggle: () => {
              Pe.toggleGuide()
            }
          }), nk(Ee, uM) && (0, ZE.jsx)(gk, {
            on: Me.starter,
            label: fe(`${vk}rxStarter`),
            toggle: () => {
              Pe.toggleStarter()
            }
          }), (0, ZE.jsx)(tK, {
            status: Ee,
            store: Pe,
            busy: Me.busy.has("fill")
          })]
        })]
      })
    }

    function Xk(ee) {
      let {
        need: Me,
        kind: Pe = "reactor",
        explain: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = Me.length <= 3, Ne = Me.reduce(((ee, Me) => {
        let [, Pe] = Me;
        return ee + Pe
      }), 0);
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2RxParts", {
          Compact: !Ee
        }),
        onClick: () => {
          Be("battery" === Pe ? `${vk}batWhy_store` : `${vk}rxShellHint`)
        },
        children: [Ne > 0 && (0, ZE.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Ne ? fe(`${vk}rxBlocksOne`) : fe(`${vk}rxBlocks`, {
            blocks: String(Ne)
          })
        }), 0 === Me.length ? (0, ZE.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: fe("battery" === Pe ? `${vk}batPartsDone` : `${vk}rxShellDone`)
        }) : mF(Me).map((ee => {
          let [Me, Pe, Be] = ee;
          const Ne = function(ee) {
            const Me = SF[ee];
            if (void 0 === Me) return null;
            const [Pe, Be, fe] = uF[Me].colour.map((ee => Math.round(255 * ee)));
            return `rgb(${Pe}, ${Be}, ${fe})`
          }(Me);
          return (0, ZE.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, eE.c)(fe, Me),
            children: [(0, ZE.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Ne ? {
                visibility: "hidden"
              } : {
                background: Ne
              },
              title: fe(`${vk}rxShopGhost`)
            }), (0, ZE.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, ZE.jsx)(Af.d, {
                itemName: Me,
                amount: 0
              })
            }), (0, ZE.jsx)("span", {
              className: "Baf2RxChipName",
              children: Ee ? `${Pe} ${Qe=(0,eE.c)(fe,Me),Qe.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Pe
            }), Be >= Pe ? (0, ZE.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, ZE.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Ee ? fe(`${vk}rxShopShort`, {
                count: String(Pe - Be)
              }) : "\u2212" + (Pe - Be)
            })]
          }, Me);
          var Qe
        }))]
      })
    }
    const lk = "buildAFactory2Game:";

    function Gk(ee) {
      var Me, Pe, fe, Ee, Ne, Qe, Fe;
      let {
        store: ge,
        close: Ue
      } = ee;
      const {
        t: Ke
      } = (0, vf.A)(), ke = GN(), ie = fk(ge), {
        explained: de,
        explain: me
      } = zK("baf2RxExplained"), Oe = (0, Be.useCallback)(((ee, Me) => {
        me(Ke(ee, Me))
      }), [me, Ke]), Re = null === ie || void 0 === ie ? void 0 : ie.status, ue = !0 === (null === Re || void 0 === Re ? void 0 : Re.baf2BatReadOnly), Ze = ee => {
        Re && ke.send(KM(Re.baf2BatAt, ee))
      }, [Se, re, Ie] = null !== (Me = null === ie || void 0 === ie ? void 0 : ie.dims) && void 0 !== Me ? Me : [0, 0, 0], De = DF(null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.TK) && void 0 !== Pe ? Pe : 0), be = !0 === (null === Re || void 0 === Re ? void 0 : Re.baf2BatFormed), ve = null !== (fe = null === Re || void 0 === Re ? void 0 : Re.baf2BatStored) && void 0 !== fe ? fe : 0, ne = Math.max(1, null !== (Ee = null === Re || void 0 === Re ? void 0 : Re.baf2BatIslandCap) && void 0 !== Ee ? Ee : 1), Ae = Math.min(100, 100 * ve / ne), ae = null === Re || void 0 === Re ? void 0 : Re.baf2BatNetPerS, oe = function(ee, Me, Pe) {
        return Pe > 0 && Me >= Pe ? "full" : void 0 !== ee && ee >= .05 ? "charging" : void 0 !== ee && ee <= -.05 && Me > 0 ? "draining" : "steady"
      }(ae, ve, null !== (Ne = null === Re || void 0 === Re ? void 0 : Re.baf2BatIslandCap) && void 0 !== Ne ? Ne : 0), we = null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.baf2BatMadePerS) && void 0 !== Qe ? Qe : 0, Je = null !== (Fe = null === Re || void 0 === Re ? void 0 : Re.baf2BatUsedPerS) && void 0 !== Fe ? Fe : 0;
      let Xe, le = {},
        Ge = "info";
      if (Re)
        if (be) "charging" === oe ? (Xe = `${lk}batLine_charging`, le = {
          time: RE(Ke, (ne - ve) / Math.max(.05, null !== ae && void 0 !== ae ? ae : 0))
        }, Ge = "ok") : "draining" === oe ? (Xe = `${lk}batLine_draining`, le = {
          time: RE(Ke, ve / Math.max(.05, -(null !== ae && void 0 !== ae ? ae : 0)))
        }, Ge = "warn") : Xe = "full" === oe ? `${lk}batLine_full` : ve <= 0 && Je > 0 ? `${lk}batLine_empty` : `${lk}batLine_steady`;
        else {
          var Ve;
          const ee = Ik({
            left: Re.baf2BatNeed.reduce(((ee, Me) => {
              let [, Pe] = Me;
              return ee + Pe
            }), 0),
            bad: Re.baf2BatBad,
            rods: 1,
            canFill: !0 === Re.baf2BatCanFill,
            melted: !1
          });
          Xe = ee.key, le = {
            count: String(null !== (Ve = ee.params.count) && void 0 !== Ve ? Ve : 0)
          }, Ge = ee.tone
        }
      else Xe = `${lk}batLine_steady`;
      const ye = Math.max(we, Je, 1);
      return (0, ZE.jsx)(mN.c, {
        close: Ue,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, ZE.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, ZE.jsx)(Af.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, ZE.jsxs)("div", {
                children: [(0, ZE.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Ke(`${lk}batTitle`)
                }), Re && (0, ZE.jsxs)("p", {
                  className: rf()("Baf2RxSubtitle", {
                    good: be && "charging" === oe,
                    warn: be && "draining" === oe
                  }),
                  children: [Se, "\xd7", re, "\xd7", Ie, " \xb7 ", Ke(be ? `${lk}batState_${oe}` : `${lk}rxSubPlanShort`)]
                })]
              })]
            }), (0, ZE.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Re && !ue && (0, ZE.jsx)(Ek, {
                kind: "battery",
                cap: be ? De : void 0,
                busy: null === ie || void 0 === ie ? void 0 : ie.busy.has("apart"),
                apart: () => {
                  ge.tap("apart", (() => {
                    Ze("apart")
                  }))
                }
              }), (0, ZE.jsx)(ON.n, {
                onClick: Ue
              })]
            })]
          }), ie && Re && (0, ZE.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, ZE.jsxs)("div", {
              className: rf()("Baf2RxFlow Baf2BatFlow", {
                Plan: !be
              }),
              children: [(0, ZE.jsx)(xK, {
                kind: "Power",
                label: Ke(`${lk}batMade`),
                number: be ? `\u26a1 ${DF(we)}/s` : "\u2014",
                note: Ke(`${lk}batMadeNote`),
                share: be ? we / ye : void 0,
                onExplain: () => {
                  Oe(`${lk}batWhy_made`)
                }
              }), (0, ZE.jsx)(HK, {
                kind: "Power",
                step: be ? uk(we, ye) : 0,
                planned: !be
              }), (0, ZE.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Oe(`${lk}batWhy_store`)
                },
                children: [(0, ZE.jsx)(qK, {
                  max: 100,
                  bands: [{
                    upTo: be ? Ae : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, ZE.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, ZE.jsx)("b", {
                    className: "Baf2BatStored",
                    children: be ? Ke(`${lk}batStoredOf`, {
                      amount: DF(ve),
                      cap: DF(Re.baf2BatIslandCap)
                    }) : Ke(`${lk}batWillHold`, {
                      cap: De
                    })
                  }), (0, ZE.jsx)("span", {
                    children: Ke(`${lk}batAdds`, {
                      cap: De
                    })
                  }), be && (0, ZE.jsx)("small", {
                    children: Ke(`${lk}batBreakNote`, {
                      cap: De
                    })
                  })]
                })]
              }), (0, ZE.jsx)(HK, {
                kind: "Power",
                step: be ? uk(Je, ye) : 0,
                planned: !be
              }), (0, ZE.jsx)(xK, {
                kind: "Power",
                label: Ke(`${lk}batUsed`),
                number: be ? `\u26a1 ${DF(Je)}/s` : "\u2014",
                note: Ke(`${lk}batUsedNote`),
                share: be ? Je / ye : void 0,
                onExplain: () => {
                  Oe(`${lk}batWhy_used`)
                }
              })]
            }), (0, ZE.jsx)(pK, {
              text: Ke(Xe, le),
              tone: Ge,
              explained: de
            }), ue ? (0, ZE.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Ke(`${lk}rxNotYours`)
            }) : !be && (0, ZE.jsxs)(ZE.Fragment, {
              children: [(0, ZE.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, ZE.jsx)(Fk, {
                  kind: "battery",
                  dims: ie.dims,
                  cap: Re.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ee => {
                    ge.resize(ee)
                  }
                }), (0, ZE.jsx)(gk, {
                  on: ie.guide,
                  label: Ke(`${lk}rxGuide`),
                  toggle: () => {
                    ge.toggleGuide()
                  }
                }), Re.baf2BatCanFill && (0, ZE.jsx)(ON.o, {
                  disabled: !OF("battery", Re.baf2BatNeed) || ie.busy.has("fill"),
                  onClick: () => {
                    ge.tap("fill", (() => {
                      Ze("fill")
                    }))
                  },
                  children: Ke(`${lk}rxFill`)
                })]
              }), (0, ZE.jsx)(Xk, {
                need: Re.baf2BatNeed,
                kind: "battery",
                explain: Oe
              })]
            })]
          })]
        })
      })
    }
    const Vk = "buildAFactory2Game:",
      yk = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Lk(ee, Me) {
      return ee === cQ ? null : Me ? "#4a4440" : ee < sQ ? yk[ee - jQ] : ee === sQ ? "#3fd0f0" : ee === hQ ? "#2c3e4c" : "#55585e"
    }

    function Ck(ee) {
      let {
        inner: Me,
        looks: Pe,
        layer: Be,
        setLayer: fe,
        glow: Ee,
        melted: Ne,
        explain: Qe
      } = ee;
      const {
        t: Fe
      } = (0, vf.A)(), [ge, Ue, Ke] = Me, ke = Math.max(0, Math.min(Ue - 1, Be)), ie = [];
      for (let me = 0; me < Ke; me++)
        for (let ee = 0; ee < ge; ee++) {
          var de;
          const Me = null !== (de = Pe[(ke * Ke + me) * ge + ee]) && void 0 !== de ? de : cQ,
            Be = Lk(Me, Ne),
            fe = Me >= jQ && Me < sQ;
          ie.push(null === Be ? (0, ZE.jsx)("circle", {
            cx: ee + .5,
            cy: me + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ee},${me}`) : (0, ZE.jsx)("rect", {
            x: ee + .06,
            y: me + .06,
            width: .88,
            height: .88,
            fill: Be,
            opacity: fe && !Ne ? .5 + .5 * Ee : 1,
            onClick: ee => {
              ee.stopPropagation();
              const Pe = bk(Me);
              Qe(Pe.key, Pe.params)
            }
          }, `${ee},${me}`))
        }
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, ZE.jsx)("svg", {
          className: rf()("Baf2RxMapGrid", {
            Melted: Ne
          }),
          viewBox: `0 0 ${Math.max(1,ge)} ${Math.max(1,Ke)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Fe(`${Vk}rxWhy_core`),
          onClick: () => {
            Qe(`${Vk}rxWhy_core`, {})
          },
          children: ie
        }), Ue > 1 && (0, ZE.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, ZE.jsx)("button", {
            type: "button",
            "aria-label": Fe(`${Vk}rxLayerDown`),
            disabled: ke <= 0,
            onClick: () => {
              fe(ke - 1)
            },
            children: "\u25bc"
          }), (0, ZE.jsxs)("span", {
            children: [(0, ZE.jsx)("span", {
              className: "HideNarrow",
              children: Fe(`${Vk}rxLayer`, {
                n: String(ke + 1),
                of: String(Ue)
              })
            }), (0, ZE.jsx)("span", {
              className: "ShowNarrow",
              children: Fe(`${Vk}rxLayerShort`, {
                n: String(ke + 1),
                of: String(Ue)
              })
            })]
          }), (0, ZE.jsx)("button", {
            type: "button",
            "aria-label": Fe(`${Vk}rxLayerUp`),
            disabled: ke >= Ue - 1,
            onClick: () => {
              fe(ke + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Wk = "buildAFactory2Game:",
      Yk = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: CQ,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: UF,
        kind: "red"
      }],
      Tk = [50, CQ, 100];

    function xk(ee) {
      let {
        stats: Me,
        t: Pe,
        explain: Be
      } = ee;
      const fe = MF(Me),
        Ee = Math.max(1, Me.fuelHeat, Me.cooling, Me.size),
        Ne = [
          ["fuel", `${Wk}rxBarRods`, Me.fuelHeat],
          ["cooling", `${Wk}rxBarCooling`, Me.cooling],
          ["size", `${Wk}rxBarSize`, Me.size]
        ];
      return (0, ZE.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Be(`${Wk}rxWhy_bars`)
        },
        children: [(0, ZE.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Pe(`${Wk}rxMost`, {
            amount: DF(Math.min(Me.fuelHeat, Me.cooling, Me.size))
          })
        }), (0, ZE.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Ne.map((ee => {
            let [Me, Be, Ne] = ee;
            return (0, ZE.jsxs)("span", {
              className: rf()("Baf2RxMostBar", Me, {
                Low: Me === fe
              }),
              children: [(0, ZE.jsx)("small", {
                children: Pe(Be)
              }), (0, ZE.jsx)("i", {
                children: (0, ZE.jsx)("b", {
                  style: {
                    width: 100 * Ne / Ee + "%"
                  }
                })
              })]
            }, Me)
          }))
        })]
      })
    }

    function Hk(ee) {
      var Me;
      let {
        view: Pe,
        heat: fe,
        settle: Ee,
        settleLine: Ne,
        settleBad: Qe,
        explain: Fe
      } = ee;
      const {
        t: ge
      } = (0, vf.A)(), {
        status: Ue
      } = Pe, Ke = Ue.baf2RxAt.join(","), [ke, ie] = (0, Be.useState)((() => Dk(Pe.inner)));
      (0, Be.useEffect)((() => {
        ie(Dk(Pe.inner))
      }), [Ke, Pe.inner[1]]);
      const de = null !== (Me = Pe.plan) && void 0 !== Me ? Me : kF(Ue),
        me = Pe.plan ? Pe.plan.powerPerUnit : Ue.baf2RxStats[8],
        Oe = null === fe ? null : "alarm" === (Re = gF(Ue)) ? "red" : "hot" === Re ? "hot" : "warm" === Re ? "warm" : "cold";
      var Re;
      const ue = !Ue.baf2RxFormed && function(ee, Me) {
          return 0 !== (ee.baf2RxFlags & Me)
        }(Ue, dM),
        Ze = Ue.baf2RxDamage,
        Se = Ue.baf2RxDamageTrend;
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2RxCore", null !== Oe && void 0 !== Oe ? Oe : "plan"),
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, ZE.jsx)(Ck, {
            inner: Pe.inner,
            looks: Pe.looks,
            layer: ke,
            setLayer: ie,
            glow: Ue.baf2RxFormed ? Ue.baf2RxThrottle / 100 : 1,
            melted: ue,
            explain: Fe
          }), (0, ZE.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Fe(`${Wk}rxWhy_heat`)
            },
            children: [null !== fe ? (0, ZE.jsxs)(ZE.Fragment, {
              children: [(0, ZE.jsx)("b", {
                children: ge(`${Wk}rxHeatPct`, {
                  pct: String(fe)
                })
              }), (0, ZE.jsx)("span", {
                className: rf()("Baf2RxBand", Oe),
                children: ge(`${Wk}rxBand_${Oe}`)
              })]
            }) : (0, ZE.jsx)("b", {
              children: ge(`${Wk}rxHeat`)
            }), null !== Ne && (0, ZE.jsx)("span", {
              className: rf()("Baf2RxSettle", {
                Bad: Qe
              }),
              children: Ne
            }), Ze >= 1 && (0, ZE.jsxs)("span", {
              className: rf()("Baf2RxDamage", Se),
              children: [ge(`${Wk}rxDamageLine`, {
                pct: String(Ze)
              }), " \xb7 ", ge(`${Wk}rxDamage_${Se}`), (0, ZE.jsx)("i", {
                children: (0, ZE.jsx)("b", {
                  style: {
                    width: `${Math.min(100,Ze)}%`
                  }
                })
              })]
            })]
          }), (0, ZE.jsx)(qK, {
            max: UF,
            bands: Yk,
            ticks: Tk,
            now: fe,
            settle: Ee,
            settleTone: Qe ? "bad" : null,
            onExplain: () => {
              Fe(`${Wk}rxWhy_heat`)
            }
          })]
        }), (0, ZE.jsx)(xk, {
          stats: de,
          t: ge,
          explain: Fe
        }), me > 0 && (0, ZE.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Fe(`${Wk}rxWhy_perPellet`)
          },
          children: ge(`${Wk}rxPerPellet`, {
            amount: DF(me)
          })
        })]
      })
    }

    function qk(ee, Me) {
      var Pe;
      if (!ee.baf2RxStore) return {
        note: Me(`${Wk}rxUpTo`, {
          amount: DF(ee.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Be, fe] = ee.baf2RxStore, Ee = fe > 0 ? Be / fe : 0, Ne = String(Math.floor(100 * Ee)), Qe = null !== (Pe = ee.baf2RxStoreNetPerS) && void 0 !== Pe ? Pe : 0, Fe = function(ee) {
        var Me, Pe;
        const [Be, fe] = null !== (Me = ee.baf2RxStore) && void 0 !== Me ? Me : [0, 0], Ee = null !== (Pe = ee.baf2RxStoreNetPerS) && void 0 !== Pe ? Pe : 0;
        return fe > 0 && Be >= fe - 1 ? "running" === ee.baf2RxState ? `${Uk}rxStoreFull` : `${Uk}rxStoreFullOnly` : Ee > .05 ? `${Uk}rxStoreLine` : Ee < -.05 ? "running" === ee.baf2RxState ? `${Uk}rxStoreUsesMore` : `${Uk}rxStoreDraining` : `${Uk}rxStorePct`
      }(ee);
      return {
        note: Me(Fe, Fe === `${Wk}rxStoreLine` ? {
          pct: Ne,
          time: RE(Me, (fe - Be) / Qe)
        } : {
          pct: Ne
        }),
        share: Ee
      }
    }

    function zk(ee) {
      let {
        view: Me,
        explain: Pe,
        preview: Be
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), {
        status: Ee
      } = Me, Ne = HQ(zQ(...Me.dims)), Qe = Rk(Ee), Fe = Math.min(Math.round(Ee.baf2RxFuel), Ne.fuel), ge = "running" === Ee.baf2RxState, Ue = ge ? uk(Ee.baf2RxOut, Ee.baf2RxMaxNow) : 0, Ke = function(ee, Me, Pe) {
        const Be = dk(ee),
          fe = "cryo" === Be.Si,
          Ee = Pe ? Pe.coolantSecs : Be.pct >= 100 && ee.baf2RxOut >= 1 ? Ok(ee, ee.baf2RxThrottle).coolantSecs : null;
        let Ne, Qe = !1;
        if (Be.pct < 100) {
          const Pe = 1 === Be.makersShort,
            Ee = !fe && ee.baf2RxCryoOpen ? "OrCryo" : "";
          Ne = Be.makersShort > 0 ? Me(fe ? `${Wk}rxCryoAddMixer${Pe?"":"s"}` : `${Wk}rxWaterAddCondenser${Pe?"":"s"}${Ee}`, {
            count: String(Be.makersShort)
          }) : Me(`${Wk}rxWaterNeeds`, {
            rate: Qk(Be.needPerS)
          })
        } else if (null !== Ee) Ne = Me(`${Wk}rxWaterRunsOut`, {
          time: RE(Me, Ee)
        });
        else if (Be.waterBeside > 0) Ne = Me(`${Wk}rxCryoPlusWater`, {
          rate: Qk(Be.waterBeside)
        });
        else {
          const ee = function(ee) {
            return ee.inPerS <= 0 ? "rxWaterNoSupply" : ee.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Be);
          Qe = "rxWaterNoSupply" === ee, Ne = Me(`${Wk}${ee}`, {
            amount: DF(Be.stored)
          })
        }
        return {
          kind: fe ? "Cryo" : "Water",
          label: Me(fe ? `${Wk}rxCryo` : `${Wk}rxWater`),
          number: `${Qk(Be.usePerS)}/s`,
          preview: Pe ? `${Qk(Pe.coolPerS)}/s` : null,
          note: Ne,
          tone: "noWater" === ee.baf2RxState ? "danger" : Qe ? "warn" : (Fe = Be.pct, ge = Ee, Fe < 100 ? "danger" : null === ge ? null : ge < 300 ? "danger" : "warn"),
          share: Be.pct / 100,
          why: fe ? `${Wk}rxWhy_cryo` : `${Wk}rxWhy_water`,
          short: Be.pct < 100
        };
        var Fe, ge
      }(Ee, fe, Be), ke = RF(Ee, Ne.waste, Qe), ie = qk(Ee, fe), de = Ok(Ee, Ee.baf2RxTarget), me = ge && Math.abs(de.settle - Ee.baf2RxHeat) >= 3, Oe = Be ? Be.pelletsPerMin / 60 : null;
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ZE.jsx)(xK, {
            kind: "Fuel",
            label: fe(`${Wk}rxFuel`),
            number: String(Fe),
            preview: null !== Oe && Oe > 0 && Ee.baf2RxFuel > 0 ? RE(fe, Ee.baf2RxFuel / Oe) : null,
            note: Ee.baf2RxFuel <= 0 ? fe(`${Wk}rxFuelEmpty`) : Qe > 0 ? fe(`${Wk}rxFuelLeft`, {
              time: RE(fe, Ee.baf2RxFuel / Qe)
            }) : fe(1 === Fe ? `${Wk}rxFuelPellet` : `${Wk}rxFuelPellets`),
            tone: "noFuel" === Ee.baf2RxState ? "danger" : Ee.baf2RxFuel < 2 ? "warn" : null,
            share: Ee.baf2RxFuel / Ne.fuel,
            onExplain: () => {
              Pe(`${Wk}rxWhy_fuel`)
            }
          }), (0, ZE.jsx)(xK, {
            kind: Ke.kind,
            label: Ke.label,
            number: Ke.number,
            preview: Ke.preview,
            note: Ke.note,
            tone: Ke.tone,
            share: Ke.share,
            onExplain: () => {
              Pe(Ke.why)
            }
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ZE.jsx)(HK, {
            kind: "Fuel",
            step: Ue,
            short: "noFuel" === Ee.baf2RxState
          }), (0, ZE.jsx)(HK, {
            kind: Ke.kind,
            step: Ue,
            short: Ke.short || "noWater" === Ee.baf2RxState
          })]
        }), (0, ZE.jsx)(Hk, {
          view: Me,
          heat: Ee.baf2RxHeat,
          settle: Math.min(UF, de.settle),
          settleLine: me ? fe(`${Wk}rxHeatSettles`, {
            pct: String(Math.round(de.settle)),
            time: RE(fe, de.settleS)
          }) : null,
          settleBad: de.settle > 100,
          explain: Pe
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ZE.jsx)(HK, {
            kind: "Power",
            step: Ue
          }), (0, ZE.jsx)(HK, {
            kind: "Waste",
            step: ge && Ee.baf2RxFuel - Ee.baf2RxPu > 0 ? Ue : 0,
            short: ke.full
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ZE.jsx)(xK, {
            kind: "Power",
            label: fe(`${Wk}rxPowerOut`),
            number: `\u26a1 ${DF(Ee.baf2RxOut)}/s`,
            preview: Be ? DF(Be.out) : null,
            note: ie.note,
            share: ie.share,
            onExplain: () => {
              Pe(`${Wk}rxWhy_power`)
            }
          }), (0, ZE.jsx)(xK, {
            kind: "Waste",
            label: fe(`${Wk}rxWaste`),
            number: `${Math.floor(Ee.baf2RxWaste)}/${Ne.waste}`,
            note: ke.full ? fe(`${Wk}rxWasteFull`) : null !== ke.fullInS ? fe(`${Wk}rxWasteFullIn`, {
              time: RE(fe, ke.fullInS)
            }) : fe(`${Wk}rxWasteSpent`),
            tone: "wasteFull" === Ee.baf2RxState ? "danger" : ke.full ? "warn" : null,
            share: Ee.baf2RxWaste / Ne.waste,
            onExplain: () => {
              Pe(`${Wk}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function pk(ee) {
      let {
        view: Me,
        explain: Pe
      } = ee;
      const {
        t: Be
      } = (0, vf.A)(), fe = Me.plan;
      if (!fe) return null;
      const Ee = fe.fuelHeat <= 0 ? null : fe.cooling > 0 ? Math.min(UF, 100 * fe.fuelHeat / fe.cooling) : UF,
        Ne = Be(`${Wk}rxPlanAtFull`);
      return (0, ZE.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, ZE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ZE.jsx)(xK, {
            kind: "Fuel",
            label: Be(`${Wk}rxFuel`),
            number: Be(`${Wk}rxPlanPerMin`, {
              amount: bF(fe.pelletsPerMin)
            }),
            note: Be(`${Wk}rxPlanPellets`),
            onExplain: () => {
              Pe(`${Wk}rxWhy_fuel`)
            }
          }), (0, ZE.jsx)(xK, {
            kind: "Water",
            label: Be(`${Wk}rxWater`),
            number: `${Qk(fe.waterPerS)}/s`,
            note: Me.status.baf2RxCryoOpen && fe.waterPerS > 0 ? Be(`${Wk}rxPlanOrCryo`, {
              rate: Qk(NF(fe, he.g) * he.r)
            }) : Ne,
            onExplain: () => {
              Pe(`${Wk}rxWhy_water`)
            }
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ZE.jsx)(HK, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, ZE.jsx)(HK, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, ZE.jsx)(Hk, {
          view: Me,
          heat: null,
          settle: Ee,
          settleLine: null === Ee ? null : Be(`${Wk}rxPlanHeat`, {
            pct: String(Math.round(Ee))
          }),
          settleBad: null !== Ee && Ee > 100,
          explain: Pe
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, ZE.jsx)(HK, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, ZE.jsx)(HK, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, ZE.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, ZE.jsx)(xK, {
            kind: "Power",
            label: Be(`${Wk}rxPowerOut`),
            number: `\u26a1 ${DF(fe.max)}/s`,
            note: Ne,
            onExplain: () => {
              Pe(`${Wk}rxWhy_power`)
            }
          }), (0, ZE.jsx)(xK, {
            kind: "Waste",
            label: Be(`${Wk}rxWaste`),
            number: Be(`${Wk}rxPlanPerMin`, {
              amount: bF(fe.pelletsPerMin)
            }),
            note: Be(`${Wk}rxWasteSpent`),
            onExplain: () => {
              Pe(`${Wk}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const ck = "buildAFactory2Game:",
      jk = {
        key: `${ck}rxWaiting`,
        params: {},
        tone: "info"
      };

    function sk(ee, Me) {
      return 0 !== (ee.baf2RxFlags & Me)
    }

    function hk(ee) {
      var Me, Pe;
      let {
        store: fe,
        close: Ee
      } = ee;
      const {
        t: Ne
      } = (0, vf.A)(), Qe = fk(fe), {
        explained: Fe,
        hinting: ge,
        explain: Ue,
        explainOnce: Ke
      } = zK("baf2RxExplained"), ke = (0, Be.useCallback)(((ee, Me) => {
        Ue(Ne(ee, Me))
      }), [Ue, Ne]), ie = (0, Be.useCallback)(((ee, Me) => {
        Ke(ee, Ne(ee, Me))
      }), [Ke, Ne]), [de, me] = (0, Be.useState)(!1), [Oe, Re] = (0, Be.useState)(!1), ue = null === Qe || void 0 === Qe ? void 0 : Qe.status, Ze = null === ue || void 0 === ue ? void 0 : ue.baf2RxAt.join(","), Se = !0 === (null === ue || void 0 === ue ? void 0 : ue.baf2RxFormed);
      (0, Be.useEffect)((() => {
        Re(!1), me(!1)
      }), [Ze, Se]), (0, Be.useEffect)((() => (fe.opened(), () => {
        fe.closed()
      })), [fe]);
      const re = void 0 !== ue && sk(ue, RM),
        Ie = ue ? Se ? gF(ue) : null !== Qe && void 0 !== Qe && Qe.plan ? function(ee, Me) {
          if (ee <= 0) return "off";
          if (Me <= 0) return "alarm";
          const Pe = 100 * ee / Me;
          return Pe < 50 ? "calm" : Pe < PF ? "warm" : Pe <= 100 ? "hot" : "alarm"
        }(Qe.plan.fuelHeat, Qe.plan.cooling) : "off" : "off",
        De = ue ? KF(ue) : null,
        be = Qe ? Qe.waiting ? jk : Se ? rk(Qe.status) : function(ee) {
          var Me, Pe;
          const {
            status: Be
          } = ee;
          return Ik({
            left: Be.baf2RxNeed.reduce(((ee, Me) => {
              let [, Pe] = Me;
              return ee + Pe
            }), 0),
            bad: Be.baf2RxBad,
            rods: null !== (Me = null === (Pe = ee.plan) || void 0 === Pe ? void 0 : Pe.rods) && void 0 !== Me ? Me : 0,
            canFill: sk(Be, mM),
            melted: sk(Be, dM),
            idle: ee.looks.reduce(((ee, Me) => ee + (Me === hQ ? 1 : 0)), 0)
          })
        }(Qe) : null,
        ve = ge && null !== be && ("ok" === be.tone || "info" === be.tone),
        ne = ue ? function(ee) {
          const Me = 0 !== (ee.baf2RxFlags & kM),
            Pe = ee.baf2RxHeat < YQ;
          return 0 !== (ee.baf2RxFlags & dM) || Pe && (Me || !ee.baf2RxFormed) ? null : ee.baf2RxFormed && !Me ? {
            key: `${FF}rxApartScram`,
            params: {}
          } : {
            key: `${FF}rxApartCooling`,
            params: {
              pct: String(YQ)
            }
          }
        }(ue) : null,
        [Ae, ae, oe] = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.dims) && void 0 !== Me ? Me : [0, 0, 0],
        we = `${Ae}\xd7${ae}\xd7${oe}`;
      return (0, ZE.jsx)(mN.c, {
        close: Ee,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, ZE.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, ZE.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, ZE.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, ZE.jsx)(Nk, {
                mood: Ie
              }), (0, ZE.jsxs)("div", {
                children: [(0, ZE.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Ne(`${ck}rxTitle`)
                }), Qe && (0, ZE.jsxs)("p", {
                  className: rf()("Baf2RxSubtitle", Se && (null === De || void 0 === De ? void 0 : De.tone)),
                  children: [Se && !re ? (0, ZE.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Ne(`${ck}rxChangeSize`),
                    onClick: () => {
                      if (!ue) return;
                      const ee = sk(ue, kM);
                      var Me;
                      (Me = {
                        scram: ee,
                        heat: ue.baf2RxHeat
                      }).scram && Me.heat < YQ ? me(!0) : ke(ee ? `${ck}rxResizeCooling` : `${ck}rxResizeHot`, {
                        pct: String(YQ)
                      })
                    },
                    children: [we, " \u270e"]
                  }) : we, " \xb7 ", Ne(Se ? null !== (Pe = null === De || void 0 === De ? void 0 : De.label) && void 0 !== Pe ? Pe : `${ck}rxState_running` : `${ck}rxSubPlanShort`)]
                })]
              })]
            }), (0, ZE.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Qe && !re && (0, ZE.jsx)(Ek, {
                kind: "reactor",
                busy: Qe.busy.has("apart"),
                whyNot: ne ? () => {
                  ke(ne.key, ne.params)
                } : null,
                apart: () => {
                  fe.tap("apart", (() => {
                    fe.send("apart")
                  }))
                }
              }), (0, ZE.jsx)(ON.n, {
                onClick: Ee
              })]
            })]
          }), Qe && be && (0, ZE.jsxs)("div", {
            className: "Baf2RxBody",
            children: [Se ? (0, ZE.jsx)(zk, {
              view: Qe,
              explain: ke,
              preview: mk(Qe.status)
            }) : (0, ZE.jsx)(pk, {
              view: Qe,
              explain: ke
            }), (0, ZE.jsx)(pK, {
              text: ve ? `${Zk(Ne,be)} ${Ne(`${ck}rxTapHint`)}` : Zk(Ne, be),
              tone: be.tone,
              explained: Fe
            }), re ? (0, ZE.jsxs)(ZE.Fragment, {
              children: [(0, ZE.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Ne(`${ck}rxNotYours`)
              }), (0, ZE.jsx)(ek, {
                status: Qe.status,
                store: fe,
                readOnly: !0
              })]
            }) : Se && !Oe ? (0, ZE.jsxs)(ZE.Fragment, {
              children: [(0, ZE.jsx)(wk, {
                view: Qe,
                store: fe,
                explain: ke,
                explainOnce: ie
              }), void 0 !== Qe.status.baf2RxLayout && sK(Qe.status) && (0, ZE.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, ZE.jsx)(ek, {
                  status: Qe.status,
                  store: fe,
                  readOnly: !1,
                  bare: !0
                }), (0, ZE.jsx)(tK, {
                  status: Qe.status,
                  store: fe,
                  busy: Qe.busy.has("fill")
                })]
              })]
            }) : (0, ZE.jsxs)(ZE.Fragment, {
              children: [(0, ZE.jsx)(Jk, {
                view: Qe,
                store: fe,
                keepSize: Se ? () => {
                  Re(!1)
                } : void 0
              }), dF(Qe.dims, Qe.status.baf2RxDims) && (0, ZE.jsx)(Xk, {
                need: Qe.status.baf2RxNeed,
                explain: ke
              }), (0, ZE.jsx)(ek, {
                status: Qe.status,
                store: fe,
                readOnly: !1
              })]
            }), de && (0, ZE.jsx)(Bk, {
              id: "baf2ResizeTitle",
              title: `${ck}rxResizeConfirmTitle`,
              body: `${ck}rxResizeConfirmBody`,
              yes: `${ck}rxChangeSize`,
              cancel: () => {
                me(!1)
              },
              confirm: () => {
                me(!1), Re(!0)
              }
            })]
          })]
        })
      })
    }
    class tk {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ee) {
        this.view = ee;
        for (const Me of this.listeners) Me()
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

    function ei(ee) {
      let {
        commands: Me,
        store: Pe,
        power: fe,
        water: Ee,
        reactor: Ne,
        battery: Qe,
        collider: Fe,
        terminal: ge,
        quests: Ue,
        tutorial: Ke,
        close: ke,
        leave: ie,
        askIslands: de,
        showCore: me,
        openSocial: Oe
      } = ee;
      const {
        userContext: Re
      } = (0, AQ.c)(), ue = nQ.featureFlags.useSocialFeatures && Re.isLoggedIn(), [Ze, Se] = (0, Be.useState)((() => Pe.get()));
      (0, Be.useEffect)((() => Pe.subscribe((() => {
        Se(Pe.get())
      }))), [Pe]);
      const re = "islands" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) ? Ze.backToCore : void 0;
      return (0, ZE.jsxs)(lN.Provider, {
        value: Me,
        children: ["core" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(gK, {
          view: Ze.core,
          close: ke,
          askIslands: de
        }), "dropMap" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(iK, {
          message: Ze.dropMap,
          quests: Ue,
          close: ke,
          leave: ie
        }), "islands" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(wK, {
          message: Ze.islands,
          arrivedAtMs: Ze.arrivedAtMs,
          close: re ? () => {
            me(re)
          } : ke,
          leave: ie,
          openSocial: ue ? Oe : null
        }), "quests" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(AU, {
          store: Ue,
          tutorial: Ke,
          close: ke
        }), "transfer" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(jg, {
          message: Ze.transfer,
          arrivedAtMs: Ze.arrivedAtMs,
          close: ke,
          leave: ie
        }), "power" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(bN, {
          store: fe,
          close: ke
        }), "water" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(gQ, {
          store: Ee,
          close: ke
        }), "reactor" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(hk, {
          store: Ne,
          close: ke
        }), "battery" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(Gk, {
          store: Qe,
          close: ke
        }), "collider" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(Ug, {
          store: Fe,
          close: ke
        }), "terminal" === (null === Ze || void 0 === Ze ? void 0 : Ze.kind) && (0, ZE.jsx)(TK, {
          store: ge,
          close: ke,
          send: ee => {
            Me.send(ee)
          }
        })]
      })
    }
    var Mi = Pe(41046);

    function Pi(ee, Me) {
      return ee.distSq - Me.distSq
    }
    class Bi {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ee, Me, Pe, Be) {
        let fe = this.pool[this.list.length];
        fe || (fe = {
          x: 0,
          y: 0,
          distSq: 0,
          element: Me,
          liftRem: Pe,
          dot: Be
        }, this.pool.push(fe)), fe.x = ee.x, fe.y = ee.y, fe.distSq = ee.distSq, fe.element = Me, fe.liftRem = Pe, fe.dot = Be, this.list.push(fe)
      }
    }
    class fi {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ee, this.sizes = new WeakMap, this.observer = new ResizeObserver((ee => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const Me of ee) {
            const ee = Me.borderBoxSize[0];
            "dot" !== Me.target.dataset.crowded && 0 !== ee.inlineSize && 0 !== ee.blockSize && this.sizes.set(Me.target, {
              width: ee.inlineSize,
              height: ee.blockSize
            })
          }
        })), this.remPx = 16, this.hU = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.nS = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.nS)
      }
      observe(ee) {
        this.observer.observe(ee)
      }
      unobserve(ee) {
        this.observer.unobserve(ee)
      }
      run(ee) {
        const Me = ee.list;
        Me.sort(Pi);
        const Pe = this.pxPerVw,
          Be = this.pxPerVh;
        this.hU.length = 0, this.hud && this.hU.push(...this.hud.boxes(performance.now()));
        for (const Ee of Me) {
          var fe;
          const ee = this.sizes.get(Ee.element);
          let Me = "no";
          if (ee && ee.width > 0) {
            const fe = Ee.x * Pe,
              Ne = Ee.y * Be - Ee.liftRem * this.remPx;
            this.fit(fe, Ne, ee.width, ee.height) || (Me = Ee.dot && this.fit(fe, Ne, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (fe = Ee.element.dataset.crowded) && void 0 !== fe ? fe : "no") !== Me && ("no" === Me ? delete Ee.element.dataset.crowded : Ee.element.dataset.crowded = Me), "hidden" !== Me && (0, Mi.c)(Ee.element, Ee.x, Ee.y)
        }
        Me.length = 0
      }
      fit(ee, Me, Pe, Be) {
        const fe = ee - Pe / 2,
          Ee = ee + Pe / 2,
          Ne = Me - Be,
          Qe = this.hU;
        for (let Fe = 0; Fe < Qe.length; Fe += 4)
          if (fe < Qe[Fe + 1] - 2 && Ee > Qe[Fe] + 2 && Ne < Qe[Fe + 3] - 2 && Me > Qe[Fe + 2] + 2) return !1;
        return Qe.push(fe, Ee, Ne, Me), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.nS)
      }
    }
    const Ei = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ni {
      constructor() {
        this.cards = Ei.map((ee => document.getElementsByClassName(ee))), this.watched = Ei.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ee) {
        ee - this.refreshedAt > 1e3 && (this.refreshedAt = ee, this.stale = !0);
        for (let Pe = 0; Pe < this.cards.length; Pe++) {
          var Me;
          const ee = null !== (Me = this.cards[Pe][0]) && void 0 !== Me ? Me : null;
          ee !== this.watched[Pe] && this.watch(Pe, ee)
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
        for (const Me of this.watched) {
          if (!Me || Me.closest(".NoRoom")) continue;
          const Pe = Me.getBoundingClientRect();
          let Be = Pe.top,
            fe = Pe.bottom;
          if (Me === this.watched[0] && this.hud) {
            const ee = this.hud.getBoundingClientRect();
            Be = Math.max(Be, ee.top), fe = Math.min(fe, ee.bottom)
          }
          Pe.width > 0 && fe > Be && ee.push(Pe.left, Pe.right, Be, fe)
        }
      }
      watch(ee, Me) {
        const Pe = this.watched[ee];
        var Be, fe;
        (Pe && this.sizes.unobserve(Pe), this.watched[ee] = Me, this.stale = !0, Me && this.sizes.observe(Me), 0 === ee) && (null === (Be = this.hud) || void 0 === Be || Be.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (fe = null === Me || void 0 === Me ? void 0 : Me.closest(".Baf2QuestHud")) && void 0 !== fe ? fe : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Qi = Pe(41053);
    class Fi {
      constructor(ee) {
        this.onElement = ee, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ee) {
        const Me = [];
        for (let Pe = 0; Pe + 4 < ee.length; Pe += 5) {
          const Be = [ee[Pe], ee[Pe + 1], ee[Pe + 2]];
          Me.push({
            key: Be.join(","),
            pos: Be,
            status: Mf[ee[Pe + 3]],
            kind: AM[ee[Pe + 4]]
          })
        }
        this.markers = Me, this.keys = new Set(Me.map((ee => {
          let {
            key: Me
          } = ee;
          return Me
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
        let Me = this.refs.get(ee);
        return Me || (Me = Me => {
          const Pe = this.elements.get(ee);
          var Be, fe;
          Pe && (null === (Be = this.onElement) || void 0 === Be || Be.call(this, Pe, !1));
          Me ? (this.elements.set(ee, Me), null === (fe = this.onElement) || void 0 === fe || fe.call(this, Me, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Me)), Me
      }
      onAfterRender(ee, Me, Pe) {
        for (const Be of this.markers) {
          const fe = this.elements.get(Be.key);
          if (!fe) continue;
          const Ee = (0, Qi.d)(fe, ee, Me, Be.pos, 1.05, 24);
          Ee && Pe.add(Ee, fe, .45, !0)
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    const gi = {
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
    const Ui = (0, Be.memo)((function(ee) {
        let {
          status: Me,
          kind: Pe,
          bindRef: Be
        } = ee;
        const {
          t: fe
        } = (0, vf.A)(), Ee = function(ee, Me) {
          var Pe;
          if ("noFuel" === ee) {
            var Be, fe;
            const ee = null === (Be = lM[Me]) || void 0 === Be || null === (fe = Be.fuels) || void 0 === fe ? void 0 : fe.find((ee => BP.includes(ee)));
            return null !== ee && void 0 !== ee ? ee : gi.noFuel
          }
          return void 0 !== (null === (Pe = lM[Me]) || void 0 === Pe ? void 0 : Pe.cryoMade) ? "noOutlet" === ee ? "Fluid Pipe" : "noInput" === ee ? "Biomass" : gi[ee] : gi[ee]
        }(Me, Pe);
        return (0, ZE.jsxs)("div", {
          className: rf()("Baf2StallMarker", Me),
          ref: Be,
          hidden: !0,
          children: [Ee && (0, ZE.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, ZE.jsx)(Af.d, {
              itemName: Ee,
              amount: 0
            })
          }), (0, ZE.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === Me ? "?" : "!"
          }), (0, ZE.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: fe(`buildAFactory2Game:stallTag_${Me}`)
          })]
        })
      })),
      Ki = (0, Be.memo)((function(ee) {
        let {
          controller: Me
        } = ee;
        const [Pe, fe] = (0, Be.useState)((() => Me.get()));
        return (0, Be.useEffect)((() => (fe(Me.get()), Me.subscribe((() => {
          fe(Me.get())
        })))), [Me]), (0, ZE.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Pe.map((ee => (0, ZE.jsx)(Ui, {
            status: ee.status,
            kind: ee.kind,
            bindRef: Me.bind(ee.key)
          }, ee.key)))
        })
      })),
      ki = mP.k + 150;
    class ii {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ee, Me) {
        const Pe = Me - ee;
        null === this.offset || Pe < this.offset ? this.offset = Pe : this.offset = Math.min(Pe, this.offset + .02 * (Me - this.sampledAt)), this.sampledAt = Me
      }
      toLocal(ee) {
        var Me;
        return ee + (null !== (Me = this.offset) && void 0 !== Me ? Me : 0) + ki
      }
    }
    var di = Pe(41061);
    const mi = 15 * Math.PI / 180,
      Oi = Math.SQRT2,
      Ri = [4, 2];

    function ui(ee, Me) {
      const Pe = [1 / 0, 1 / 0, 1 / 0],
        Be = [-1 / 0, -1 / 0, -1 / 0];
      for (const Fe of ee)
        for (let ee = 0; ee < 3; ee++) Pe[ee] = Math.min(Pe[ee], Fe[ee]), Be[ee] = Math.max(Be[ee], Fe[ee]);
      const fe = (Pe[0] + Be[0]) / 2,
        Ee = (Pe[1] + Be[1]) / 2,
        Ne = (Pe[2] + Be[2]) / 2;
      let Qe = 0;
      for (const Fe of ee) Qe = Math.max(Qe, Math.hypot(Fe[0] - fe, Fe[1] - Ee, Fe[2] - Ne));
      return {
        x: fe,
        y: Ee,
        z: Ne,
        r: Qe + Me
      }
    }

    function Zi(ee, Me, Pe) {
      const Be = Me.x - ee.x,
        fe = Me.y - ee.y,
        Ee = Me.z - ee.z,
        Ne = Math.sqrt(Be * Be + fe * fe + Ee * Ee);
      if (Ne <= Me.r + 8) return 1;
      const Qe = Me.r / Ne,
        Fe = Math.sqrt(1 - Qe * Qe),
        ge = Fe < -ee.cosHalf,
        Ue = (Be * ee.dx + fe * ee.dy + Ee * ee.dz) / Ne;
      if (!ge && Ue < ee.cosHalf * Fe - ee.sinHalf * Qe) return 0;
      const Ke = Pe * Oi * ee.frameMs * ee.pxPerBlock / (Ne - Me.r);
      for (let ke = 0; ke < Ri.length; ke++)
        if (Ke * Ri[ke] <= 1) return Ri[ke];
      return 1
    }

    function Si(ee, Me) {
      return {
        name: ee,
        at: Me,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const ri = [0, 0, 0];

    function Ii(ee, Me, Pe) {
      let [, Be, fe, Ee, Ne, Qe] = Me;
      const Fe = mP.d * (null !== Ne && void 0 !== Ne ? Ne : 1),
        ge = [];
      for (let ie = 0; ie < Be.length; ie += 3) ge.push([Be[ie] + .5, Be[ie + 1] + .65, Be[ie + 2] + .5]);
      const Ue = [];
      for (let ie = 0; ie < ge.length - 1; ie++) {
        const [ee, Me] = [ge[ie], ge[ie + 1]];
        Ue.push([(ee[0] + Me[0]) / 2, (ee[1] + Me[1]) / 2, (ee[2] + Me[2]) / 2])
      }
      const Ke = ge.slice(1, -1),
        ke = new Uint8Array(Ke.length);
      for (const ie of null !== Qe && void 0 !== Qe ? Qe : []) ke[ie >> 1] |= 1 & ie ? 2 : 1;
      return {
        island: ee,
        length: Ke.length,
        loop: Ee,
        cellsPerMs: Fe,
        edges: Ue,
        ti: Ke,
        bounds: ui([...Ue, ...Ke], .3),
        changed: !0,
        culled: !1,
        hide: ke,
        items: fe.map((ee => {
          let [Me, Be] = ee;
          return Si(Me, (0, mP.I)(Me, Be, Pe, Fe).at)
        }))
      }
    }

    function Di(ee, Me) {
      const {
        items: Pe
      } = ee;
      if (0 === Pe.length) return;
      const Be = ee.length / ee.cellsPerMs,
        fe = Math.floor((Me - Pe[0].at) / Be) - 1;
      if (fe > 0)
        for (const Ee of Pe) Ee.at += fe * Be
    }

    function bi(ee, Me) {
      const Pe = Math.min(Math.floor(Me), ee.length - 1),
        Be = ee.hide[Pe];
      return 0 !== Be && 0 !== (Be & (Me - Pe < .5 ? 1 : 2))
    }

    function vi(ee, Me) {
      const Pe = Math.min(Math.floor(Me), ee.length - 1),
        Be = Me - Pe,
        fe = Be < .5,
        Ee = fe ? ee.edges[Pe] : ee.ti[Pe],
        Ne = fe ? ee.ti[Pe] : ee.edges[Pe + 1],
        Qe = fe ? 2 * Be : 2 * Be - 1;
      ri[0] = Ee[0] + (Ne[0] - Ee[0]) * Qe, ri[1] = Ee[1] + (Ne[1] - Ee[1]) * Qe, ri[2] = Ee[2] + (Ne[2] - Ee[2]) * Qe
    }
    const ni = Math.PI / 4;
    class Ai {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new ii, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.nS = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ee) {
        const Me = performance.now();
        this.clock.sample(ee.baf2BeltLinesAt, Me), this.queue(ee.baf2BeltLinesAt, ee, 0, null, null, 0), this.applyDue(Me)
      }
      onMoves(ee) {
        const Me = performance.now(),
          Pe = ee.baf2BeltMovesAt;
        this.clock.sample(Pe, Me);
        for (const [Be, fe, Ee, Ne] of ee.baf2BeltMoveList) null === fe ? this.queue(Pe - Ee, null, Be, null, null, null !== Ne && void 0 !== Ne ? Ne : 0) : this.queue(Pe - Ee, null, Be, fe, null !== Ne && void 0 !== Ne ? Ne : null, 0);
        this.applyDue(Me)
      }
      start(ee) {
        this.pool = new di.b(ee, {
          scale: .3,
          yaw: ni
        }, 64), this.nS(), window.addEventListener("resize", this.nS)
      }
      onAfterRender(ee) {
        const {
          pool: Me
        } = this;
        if (!Me) return;
        const Pe = performance.now(),
          Be = Pe - this.lastRenderAt;
        this.lastRenderAt = Pe, Be < 100 && (this.frameMs += .1 * (Be - this.frameMs));
        const fe = Pe + this.frameMs;
        this.applyDue(fe);
        const Ee = ee.cameraPosition,
          Ne = Me.follow(Ee);
        this.setView(ee, Ee);
        const Qe = this.frame++;
        for (let Fe = 0; Fe < this.shown.length; Fe++) {
          const ee = this.shown[Fe],
            Pe = Zi(this.view, ee.bounds, ee.cellsPerMs),
            Be = ee.culled && 0 !== Pe;
          if (ee.culled = 0 === Pe, !Ne && !ee.changed && !Be && (0 === Pe || (Qe + Fe) % Pe !== 0)) continue;
          ee.changed = !1, ee.loop && (Di(ee, fe), (0, mP.B)(ee.items, ee.length, fe, ee.cellsPerMs));
          let Ee = ee.length;
          for (let Qe = 0; Qe < ee.items.length; Qe++) {
            const Pe = ee.items[Qe],
              Be = (0, mP.J)(Pe.at, Ee, fe, ee.cellsPerMs);
            if (Ee = Be - mP.q, bi(ee, Be)) {
              null === Pe.kind || Pe.hidden || (Pe.kind.hide(Pe.slot), Pe.hidden = !0);
              continue
            }
            let Fe = Pe.kind;
            if (null === Fe) {
              if (Fe = Me.kindOf(Pe.name), null === Fe) continue;
              Pe.kind = Fe, Pe.slot = Fe.take(), Pe.hidden = !0, Pe.drawn = NaN
            } else if (Be === Pe.drawn && !Pe.hidden && !Ne) continue;
            vi(ee, Be), Fe.write(Pe.slot, ri[0], ri[1], ri[2]), Pe.hidden = !1, Pe.drawn = Be
          }
        }
        Me.commit()
      }
      dispose() {
        var ee;
        window.removeEventListener("resize", this.nS), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ee = this.pool) || void 0 === ee || ee.dispose(), this.pool = null
      }
      setView(ee, Me) {
        const {
          cameraDir: Pe,
          lastDir: Be
        } = this, fe = ee.cameraDirection;
        for (let Ue = 0; Ue < 3; Ue++) Be[Ue] = Pe[Ue], Pe[Ue] = fe[Ue];
        const Ee = Pe[0] * Be[0] + Pe[1] * Be[1] + Pe[2] * Be[2],
          Ne = Number.isNaN(Ee) ? 0 : Math.acos(Math.min(1, Math.max(-1, Ee))),
          {
            width: Qe,
            height: Fe
          } = this,
          ge = ee.tanHalfFovX;
        ! function(ee, Me, Pe, Be, fe, Ee, Ne) {
          let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ee.x = Me[0], ee.y = Me[1], ee.z = Me[2], ee.dx = Pe[0], ee.dy = Pe[1], ee.dz = Pe[2];
          const Fe = Math.min(Math.PI, Math.atan(Math.sqrt(Be * Be + fe * fe)) + mi + Qe);
          ee.cosHalf = Math.cos(Fe), ee.sinHalf = Math.sin(Fe), ee.pxPerBlock = Ee / (2 * fe), ee.frameMs = Ne
        }(this.view, Me, Pe, ge, ge * Fe / Qe, Fe * window.devicePixelRatio, this.frameMs, Ne)
      }
      queue(ee, Me, Pe, Be, fe, Ee) {
        const Ne = Math.max(this.clock.toLocal(ee), this.lastPendingAt);
        this.lastPendingAt = Ne, this.pending.push({
          at: Ne,
          lines: Me,
          line: Pe,
          name: Be,
          pos: fe,
          idx: Ee
        })
      }
      applyDue(ee) {
        const {
          pending: Me
        } = this;
        for (; this.pendingHead < Me.length && Me[this.pendingHead].at <= ee;) {
          const ee = Me[this.pendingHead++];
          if (ee.lines) this.applyLines(ee.lines, ee.at), ee.lines = null;
          else {
            const Me = this.lines.get(ee.line);
            Me && this.applyMove(Me, ee, ee.at)
          }
        }
        this.pendingHead === Me.length ? (Me.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Me.length && (Me.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ee, Me) {
        this.clearIsland(ee.baf2BeltIsland);
        for (const Pe of ee.baf2BeltLineList) this.lines.set(Pe[0], Ii(ee.baf2BeltIsland, Pe, Me));
        this.shown = [...this.lines.values()]
      }
      applyMove(ee, Me, Pe) {
        let {
          name: Be,
          pos: fe,
          idx: Ee
        } = Me;
        ee.changed = !0, ee.loop && (Di(ee, Pe), (0, mP.B)(ee.items, ee.length, Pe, ee.cellsPerMs)), null !== Be && null !== fe ? (0, mP.F)(ee.items, ee.length, Si(Be, Pe), fe, Pe, ee.cellsPerMs) : null !== Be ? ee.items.push(Si(Be, Pe)) : ee.items.length > Ee && this.release((0, mP.M)(ee.items, ee.length, Pe, ee.cellsPerMs, Ee))
      }
      clearIsland(ee) {
        for (const [Me, Pe] of this.lines)
          if (Pe.island === ee) {
            for (const ee of Pe.items) this.release(ee);
            this.lines.delete(Me)
          }
      }
      release(ee) {
        null !== ee.kind && (ee.kind.release(ee.slot), ee.kind = null, ee.slot = -1, ee.hidden = !0, ee.drawn = NaN)
      }
    }
    var ai = Pe(39134),
      oi = Pe(41074);

    function wi(ee) {
      let {
        depth: Me,
        store: Pe,
        t: fe
      } = ee;
      const Ee = function(ee) {
        const [Me, Pe] = (0, Be.useState)(ee.lastPlayerY());
        return (0, sg.h)(Gf, Pe), (0, Be.useEffect)((() => {
          Pe(ee.lastPlayerY())
        }), [ee]), Me
      }(Pe);
      if (null === Ee) return null;
      const [Ne, Qe] = Me, Fe = Ee > Ne ? Ne : null !== Qe && Ee < Qe ? Qe : null, ge = {
        y: OE(Ee),
        target: null === Fe ? "" : OE(Fe)
      };
      return (0, ZE.jsx)("span", {
        className: rf()("Baf2QuestDepth", {
          Reached: null === Fe
        }),
        children: fe(`${MU}${null===Fe?"questDepthReached":"questDepth"}`, ge)
      })
    }

    function Ji(ee) {
      let {
        also: Me,
        view: Pe,
        t: Be
      } = ee;
      return (0, ZE.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, ZE.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, ZE.jsx)("strong", {
            children: Be(`${MU}questAlsoDownHere`)
          }), (0, ZE.jsx)("span", {
            className: "Baf2QuestChips",
            children: Me.map((ee => {
              let [Me, fe, Ee, Ne] = ee;
              return (0, ZE.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Be(`${MU}questAlsoItem`, {
                  item: BU(Be, Pe.itemNames[Me], Me),
                  have: String(fe),
                  need: String(Ee)
                }),
                children: [(0, ZE.jsx)(NU, {
                  item: Me
                }), (0, ZE.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${fe}/${Ee}`
                }), null !== Ne && (0, ZE.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Be(`${MU}questAlsoDepth`, {
                    y: OE(Ne)
                  })
                })]
              }, Me)
            }))
          })]
        })]
      })
    }
    var Xi = Pe(4857),
      li = Pe(2454);

    function Gi(ee) {
      let {
        expanded: Me,
        inventoryOpen: Pe,
        children: fe
      } = ee;
      const Ee = (0, Be.useRef)(null);
      return (0, Be.useEffect)((() => {
        const ee = Ee.current,
          Me = null === ee || void 0 === ee ? void 0 : ee.closest(".RightElements"),
          Be = null === ee || void 0 === ee ? void 0 : ee.firstElementChild;
        if (!ee || !Me || !Be) return;
        const fe = li.h.add(ee);
        let Ne = "";
        const Qe = (0, oi.c)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [Me, Be], (() => {
          const fe = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === fe.length) return;
          const Ee = Math.max(...fe.map((ee => ee.getBoundingClientRect().bottom))),
            Qe = Me.getBoundingClientRect(),
            Fe = Pe ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Fe) {
            const Me = parseFloat(getComputedStyle(Be).marginLeft) + parseFloat(getComputedStyle(Be).marginRight),
              Pe = Qe.right - Fe.getBoundingClientRect().right - 8 - Me;
            ee.style.setProperty("--baf2-quest-room", `${Pe}px`), ee.classList.toggle("NoRoom", Pe < 150)
          } else ee.style.removeProperty("--baf2-quest-room"), ee.classList.remove("NoRoom");
          const ge = Ee - Qe.top + 8,
            Ue = function(ee, Me, Pe) {
              const Be = Me.getBoundingClientRect(),
                fe = ee.getBoundingClientRect(),
                Ee = (0, Xi.i)(fe.left, fe.right, Be.top + Pe);
              if (null !== Ee && Ee < Be.bottom) return Ee - Be.top;
              return Be.height - (parseFloat(getComputedStyle(Me).paddingBottom) || 0)
            }(ee, Me, ge) - 8,
            Ke = window.innerHeight / 2 - Qe.top,
            {
              top: ke,
              maxHeight: ie
            } = function(ee, Me, Pe, Be, fe) {
              const Ee = Math.min(Pe, Math.max(0, Me - ee)),
                Ne = fe ? ee : Math.max(ee, Math.min(Be - Ee / 2, Me - Ee));
              return {
                top: Ne,
                maxHeight: Math.max(0, Me - Ne)
              }
            }(ge, Ue, function(ee) {
              const Me = ee.firstElementChild,
                Pe = Me ? Me.scrollHeight - Me.clientHeight : 0;
              return ee.getBoundingClientRect().height + Math.max(0, Pe)
            }(Be), Ke, (0, uE.e)()),
            de = `${ke} ${ie} ${ee.classList.contains("NoRoom")}`;
          de !== Ne && (Ne = de, ee.style.top = `${ke}px`, ee.style.maxHeight = `${ie}px`, li.h.changed())
        }));
        return () => {
          Qe(), fe()
        }
      }), [Pe]), (0, ZE.jsx)("div", {
        ref: Ee,
        className: rf()("Baf2QuestHud", {
          Expanded: Me
        }),
        children: fe
      })
    }

    function Vi(ee) {
      let {
        amount: Me,
        t: Pe
      } = ee;
      return (0, ZE.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, ZE.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, ZE.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Pe(`${MU}questStepsDone`, {
            amount: String(Me)
          })
        })]
      })
    }

    function yi(ee) {
      let {
        pulse: Me
      } = ee;
      return 0 === Me ? null : (0, ZE.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, Me)
    }

    function Li(ee) {
      var Me;
      let {
        store: Pe
      } = ee;
      const fe = (0, sg.i)(lf, Pe.get()),
        [Ee, Ne] = (0, Be.useState)(!1),
        {
          t: Qe
        } = (0, vf.A)(),
        Fe = (0, uE.h)(),
        {
          openInGameMenuName: ge,
          openEverythingMenuName: Ue
        } = (0, uf.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Ke = "inventory" === ge && null === Ue,
        ke = null !== ge && !Ke || null !== Ue;
      if (! function(ee) {
          return null !== ee.name || null !== ee.side
        }(fe) || ke || "off" === fe.tutorial) return null;
      const ie = Yf(fe.rows),
        de = ie.filter((ee => ee.done)).length,
        me = function(ee, Me) {
          const Pe = Hf(ee);
          let Be = 0;
          return ee.filter(((ee, fe) => !!ee.justFinished || !(ee.done || fe < Pe || Be > Me) && (Be++, !0)))
        }(fe.rows, Fe ? 0 : 2),
        Oe = Fe ? me : function(ee, Me) {
          const Pe = Me.filter((ee => !ee.justFinished));
          if (Pe.length < 2) return [...Me];
          const Be = ee.indexOf(Pe[0]),
            fe = ee.indexOf(Pe[Pe.length - 1]),
            Ee = new Set(Yf(ee));
          return ee.filter(((ee, Pe) => Me.includes(ee) || ee.done && Ee.has(ee) && Pe > Be && Pe < fe))
        }(fe.rows, me),
        Re = Ee ? fe.rows : Oe,
        ue = Ee || Fe ? [] : function(ee, Me) {
          const Pe = new Array(Me.length + 1).fill(0),
            Be = new Set(Yf(ee));
          let fe = 0;
          for (const Ee of ee) fe < Me.length && Ee === Me[fe] ? fe++ : Ee.done && Be.has(Ee) && Pe[fe]++;
          return Pe
        }(fe.rows, Oe),
        Ze = Ee || Oe.length < fe.rows.length || null !== fe.reward,
        Se = Wf(fe),
        re = Se ? Qe(`${MU}questLineComplete`) : fe.tier ? gU(Qe, fe.tier) : Qe(`${MU}currentQuest`),
        Ie = function(ee) {
          var Me, Pe;
          if (Wf(ee)) return null;
          const Be = null === (Me = ee.chapters) || void 0 === Me ? void 0 : Me.find((Me => {
            let [Pe] = Me;
            return Pe === ee.tier
          }));
          if (!Be) return null;
          const fe = Be[1].filter((ee => !ee[4]));
          if (0 === fe.length) return null;
          const Ee = null === (Pe = ee.name) || void 0 === Pe ? void 0 : Pe[0],
            Ne = ee => fe.findIndex((Me => Me[0] === Ee && (!ee || !Me[3]))),
            Qe = Ne(!0),
            Fe = Qe >= 0 ? Qe : Ne(!1);
          if (Fe >= 0) return [Fe + 1, fe.length];
          const ge = fe.filter((ee => ee[3])).length;
          return [Math.min(ge + 1, fe.length), fe.length]
        }(fe);
      return (0, ZE.jsx)(ai.i, {
        placement: "topRight",
        children: (0, ZE.jsx)(Gi, {
          expanded: Ee,
          inventoryOpen: Ke,
          children: (0, ZE.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: PU,
            children: [null !== fe.name && (0, ZE.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, ZE.jsx)(yi, {
                pulse: fe.pulse
              }), (0, ZE.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, ZE.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [re, Ie && (0, ZE.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Qe(`${MU}questPlaceLabel`, {
                      n: String(Ie[0]),
                      total: String(Ie[1])
                    }),
                    children: Qe(`${MU}questPlace`, {
                      n: String(Ie[0]),
                      total: String(Ie[1])
                    })
                  }), fe.tier && fe.core && !Se && (0, ZE.jsx)(UU, {
                    core: fe.core,
                    t: Qe
                  })]
                })
              }), (0, ZE.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Qe(`${MU}${fe.name[0]}`, fU(fe.name[1]))
              }), (ie.length > 1 || Ze) && (0, ZE.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [ie.length > 1 && (0, ZE.jsx)(KU, {
                  rows: ie,
                  t: Qe
                }), Ze && (0, ZE.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Ee,
                  onClick: () => {
                    Ne(!Ee)
                  },
                  children: [(0, ZE.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Qe(`${MU}questStepsToggle`, {
                      done: String(de),
                      total: String(ie.length)
                    })
                  }), (0, ZE.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Ee ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, ZE.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Re.map(((ee, Me) => {
                  var Ee;
                  const Ne = ee.current && fe.depth;
                  return (0, ZE.jsxs)(Be.Fragment, {
                    children: [(null !== (Ee = ue[Me]) && void 0 !== Ee ? Ee : 0) > 0 && (0, ZE.jsx)(Vi, {
                      amount: ue[Me],
                      t: Qe
                    }), (0, ZE.jsx)(kU, {
                      row: ee,
                      view: fe,
                      t: Qe,
                      extra: Ne && (0, ZE.jsx)(wi, {
                        depth: Ne,
                        store: Pe,
                        t: Qe
                      })
                    })]
                  }, ee.id)
                })), (null !== (Me = ue[Re.length]) && void 0 !== Me ? Me : 0) > 0 && (0, ZE.jsx)(Vi, {
                  amount: ue[Re.length],
                  t: Qe
                }), fe.also.length > 0 && (0, ZE.jsx)(Ji, {
                  also: fe.also,
                  view: fe,
                  t: Qe
                })]
              }), Ee && fe.reward && (0, ZE.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Qe(`${MU}questReward`), (0, ZE.jsx)(NU, {
                  item: fe.reward
                }), BU(Qe, fe.itemNames[fe.reward], fe.reward)]
              })]
            }), fe.side && (0, ZE.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Lf(fe, Date.now()) && (0, ZE.jsx)(yi, {
                pulse: fe.sideCameUpAt
              }), (0, ZE.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Qe(`${MU}questSide`)
              }), (0, ZE.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Qe(`${MU}${fe.side.name[0]}`, fU(fe.side.name[1]))
              }), (0, ZE.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, ZE.jsx)(kU, {
                  row: fe.side.row,
                  view: fe,
                  t: Qe
                })
              })]
            })]
          })
        })
      })
    }
    const Ci = "baf2ToastView";
    class Wi {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ee, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ee,
          holdMs: Me
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ee = this.dropCovered();
          ee && this.show(ee.message, ee.holdMs)
        }), 250));
        const Pe = this.dropCovered();
        null !== Pe && (Pe.holdMs > 0 || "baf2ToastCelebrate" === Pe.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ee.baf2ToastStyle && this.show(Pe.message, Pe.holdMs);
        const Be = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ee.baf2ToastStyle && Be > 0) return this.pending = {
          message: ee,
          holdMs: Me
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ee = this.pending;
          this.pending = null, ee && this.present(ee.message, ee.holdMs)
        }), Be));
        this.present(ee, Me)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ee, Me) {
        this.clearTimers(), this.pending = null;
        const Pe = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ee.baf2ToastText,
          style: ee.baf2ToastStyle,
          swapped: Pe,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ee.baf2ToastStyle ? 1500 : Me), this.cU();
        const Be = Math.min(8e3, Math.max(1e3, ee.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Be)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.cU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.cU()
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
      cU() {
        Jf.i.cU(Ci, this.view, !0)
      }
    }
    var Yi = Pe(80);
    const Ti = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function xi(ee) {
      let {
        store: Me
      } = ee;
      const Pe = (0, sg.i)(Ci, Me.get()),
        {
          openInGameMenuName: Be,
          openEverythingMenuName: fe
        } = (0, uf.o)(["openInGameMenuName", "openEverythingMenuName"]),
        Ee = Pe && (0, ZE.jsxs)("div", {
          className: rf()("Baf2Toast", Ti[Pe.style], {
            Swapped: Pe.swapped,
            Leaving: Pe.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Pe.style && (0, ZE.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, ZE.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, ZE.jsx)(af.e, {
              text: Pe.text
            })
          })]
        }, Pe.id);
      return null !== Be && null === fe ? (0, Yi.createPortal)((0, ZE.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Ee
      }), document.body) : (0, ZE.jsx)(ai.i, {
        children: Ee
      })
    }
    const Hi = "baf2AreaView";
    class qi {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.Gg = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.Gg = null
      }
      arrive(ee, Me) {
        Me && function(ee) {
          return "home" === ee.baf2AreaPlace && void 0 !== ee.baf2AreaNameText
        }(ee) ? this.Gg = ee : this.show(ee)
      }
      release() {
        const ee = this.Gg;
        null !== ee && this.show(ee)
      }
      show(ee) {
        this.clearTimer(), this.Gg = null;
        const Me = void 0 === ee.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ee,
          ms: Me
        }, this.cU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.cU()
        }), Me)
      }
      dispose() {
        this.clearTimer(), this.Gg = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      cU() {
        Jf.i.cU(Hi, this.view, !0)
      }
    }
    var zi = Pe(2452);

    function ci(ee) {
      var Me;
      let {
        store: Pe
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), Ee = (0, sg.i)(Hi, Pe.get()), [Ne, Qe] = (0, Be.useState)(null);
      if ((0, zi.f)(Ne), !Ee) return null;
      const {
        area: Fe
      } = Ee, ge = Fe.baf2AreaResetMinutes;
      return (0, ZE.jsxs)("div", {
        ref: Qe,
        className: "Baf2AreaBanner",
        "data-baf2-place": Fe.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Ee.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ZE.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Fe.baf2AreaHeading && (0, ZE.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: fe(Fe.baf2AreaHeading)
        }), (0, ZE.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (Me = Fe.baf2AreaNameText) && void 0 !== Me ? Me : fe(Fe.baf2AreaName)
        }), Fe.baf2AreaNote && (0, ZE.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: fe(Fe.baf2AreaNote)
        }), void 0 !== ge && (0, ZE.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: fe("buildAFactory2Game:areaWildsReset", {
            time: RE(fe, 60 * ge)
          })
        })]
      }, Ee.id)
    }
    const ji = "baf2GearGauge";
    class si {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      WO(ee) {
        var Me;
        if (this.clearLinger(), null === ee.gearPowerKind) return void this.set(null);
        const Pe = "jetpack" === ee.gearPowerKind && (Be = ee.gearChargeState, fe = ee.gearCharge, "flying" === Be || "charging" === Be || "outOfCharge" === Be || "ceiling" === Be || "offPlot" === Be || "noPower" === Be && fe <= 0);
        var Be, fe;
        const Ee = !0 === (null === (Me = this.view) || void 0 === Me ? void 0 : Me.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Ne = Pe || "jetpack" === ee.gearPowerKind && Ee;
        this.set({
          gauge: ee,
          jetShown: Ne
        }), Ne && !Pe && (this.lingerTimer = setTimeout((() => {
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
        this.view = ee, Jf.i.cU(ji, ee, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const ti = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function ed(ee) {
      let {
        store: Me
      } = ee;
      const Pe = (0, sg.i)(ji, Me.get());
      return Pe ? "jetpack" === Pe.gauge.gearPowerKind ? (0, ZE.jsx)(Md, {
        view: Pe
      }) : (0, ZE.jsx)(Pd, {
        gauge: Pe.gauge
      }) : null
    }

    function Md(ee) {
      let {
        view: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), {
        gauge: Be
      } = Me, fe = Be.gearChargeMax > 0 ? Math.max(0, Math.min(1, Be.gearCharge / Be.gearChargeMax)) : 0, Ee = ti[Be.gearChargeState], Ne = Ee ? Pe(Ee) : null;
      return (0, ZE.jsxs)("div", {
        className: rf()("Baf2JetArc", {
          Shown: Me.jetShown,
          Low: fe < .2,
          Warm: fe >= .2 && fe < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - fe)
        },
        "aria-hidden": !Me.jetShown,
        children: [(0, ZE.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, ZE.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Bd,
            pathLength: 100
          }), (0, ZE.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Bd,
            pathLength: 100
          })]
        }), (0, ZE.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * fe), "%"]
        }), Ne && (0, ZE.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Ne
        })]
      })
    }

    function Pd(ee) {
      let {
        gauge: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), Be = function(ee, Me) {
        switch (Me.gearPowerKind) {
          case "skyPack":
            return ee("buildAFactory2Game:gearSkyPack", {
              charge: Me.gearCharge,
              max: Me.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ee("buildAFactory2Game:gearIslandDraw", {
              power: se(Me.gearIslandPower),
              cost: se(Me.gearCostPerUse)
            });
          case "barrier":
            return ee("buildAFactory2Game:gearBarrier", {
              shield: Math.round(Me.gearCharge),
              max: Me.gearChargeMax,
              power: se(Me.gearIslandPower)
            });
          default:
            return null
        }
      }(Pe, Me);
      return null === Be ? null : (0, ZE.jsx)(ai.i, {
        children: (0, ZE.jsx)("div", {
          className: rf()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === Me.gearChargeState || "outOfCharge" === Me.gearChargeState
          }),
          role: "status",
          children: Be
        })
      })
    }
    const Bd = (() => {
      const ee = ee => {
        const Me = ee * Math.PI / 180;
        return `${(40*Math.cos(Me)).toFixed(2)} ${(40*Math.sin(Me)).toFixed(2)}`
      };
      return `M ${ee(160)} A 40 40 0 1 1 ${ee(380)}`
    })();
    class fd {
      constructor(ee) {
        this.onElement = ee, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      WO(ee) {
        let Me = ee.baf2LabelsReset || ee.baf2LabelsIsland !== this.island;
        Me && (this.labels.clear(), this.island = ee.baf2LabelsIsland);
        for (const [Pe, Be, fe, Ee, Ne] of ee.baf2LabelsList) {
          const ee = `${Pe},${Be},${fe}`,
            Qe = this.labels.get(ee);
          null === Ee ? Me = this.labels.delete(ee) || Me : Qe && Qe.item === Ee && (Qe.count === Ne || Qe.count >= 0 && Ne >= 0) ? Qe.count !== Ne && (Qe.count = Ne, this.writeCount(ee, Ne)) : (this.labels.set(ee, {
            key: ee,
            pos: [Pe, Be, fe],
            item: Ee,
            count: Ne
          }), this.writeCount(ee, Ne), Me = !0)
        }
        if (this.changes++, Me) {
          this.snapshot = [...this.labels.values()];
          for (const ee of this.listeners) ee()
        }
      }
      bindCount(ee) {
        const Me = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ee}`;
        let Pe = this.countRefs.get(Me);
        return Pe || (Pe = Pe => {
          var Be, fe;
          Pe ? (this.countElements.set(Me, Pe), this.writeCount(ee, null !== (Be = null === (fe = this.labels.get(ee)) || void 0 === fe ? void 0 : fe.count) && void 0 !== Be ? Be : -1)) : (this.countElements.delete(Me), this.countRefs.delete(Me))
        }, this.countRefs.set(Me, Pe)), Pe
      }
      setCountWords(ee) {
        this.countWords = ee;
        for (const [Me, Pe] of this.labels) this.writePart(`words|${Me}`, ee(Pe.count), Pe.count)
      }
      writeCount(ee, Me) {
        this.writePart(`bare|${ee}`, mE(Me), Me), this.countElements.has(`words|${ee}`) && this.writePart(`words|${ee}`, this.countWords(Me), Me)
      }
      writePart(ee, Me, Pe) {
        const Be = this.countElements.get(ee);
        if (!Be || Pe < 0) return;
        const fe = Be.firstChild;
        fe && 3 === fe.nodeType && !fe.nextSibling ? fe.nodeValue !== Me && (fe.nodeValue = Me) : Be.textContent !== Me && (Be.textContent = Me)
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
        let Me = this.refs.get(ee);
        return Me || (Me = Me => {
          const Pe = this.elements.get(ee);
          var Be, fe;
          Pe && (null === (Be = this.onElement) || void 0 === Be || Be.call(this, Pe, !1));
          Me ? (this.elements.set(ee, Me), null === (fe = this.onElement) || void 0 === fe || fe.call(this, Me, !0)) : (this.elements.delete(ee), this.refs.delete(ee))
        }, this.refs.set(ee, Me)), Me
      }
      onAfterRender(ee, Me, Pe, Be) {
        for (const fe of this.snapshot) {
          const Ee = this.elements.get(fe.key);
          if (!Ee) continue;
          if (Be(fe.key)) {
            (0, Mi.g)(Ee, !0);
            continue
          }
          const Ne = (0, Qi.d)(Ee, ee, Me, fe.pos, 1.1, 24);
          Ne && Pe.add(Ne, Ee, 0, !1)
        }
      }
    }
    const Ed = (0, Be.memo)((function(ee) {
        let {
          item: Me
        } = ee;
        return (0, ZE.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, ZE.jsx)(Af.d, {
            itemName: Me,
            amount: 0
          })
        })
      })),
      Nd = (0, Be.memo)((function(ee) {
        let {
          label: Me,
          bindRef: Pe,
          countRef: Be,
          wordsRef: fe
        } = ee;
        return (0, ZE.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Pe,
          hidden: !0,
          children: [(0, ZE.jsx)(Ed, {
            item: Me.item
          }), Me.count >= 0 && (0, ZE.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, ZE.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: fe
            }), (0, ZE.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Be
            })]
          })]
        })
      })),
      Qd = (0, Be.memo)((function(ee) {
        let {
          store: Me
        } = ee;
        const {
          t: Pe
        } = (0, vf.A)(), [fe, Ee] = (0, Be.useState)((() => Me.list()));
        return (0, Be.useEffect)((() => (Ee(Me.list()), Me.subscribe((() => {
          Ee(Me.list())
        })))), [Me]), (0, Be.useEffect)((() => {
          Me.setCountWords((ee => Pe("buildAFactory2Game:labelSiloCount", {
            count: mE(ee)
          })))
        }), [Me, Pe]), (0, ZE.jsx)("div", {
          className: "Baf2IslandLabels",
          children: fe.map((ee => -2 === ee.count ? null : (0, ZE.jsx)(Nd, {
            label: ee,
            bindRef: Me.bind(ee.key),
            countRef: Me.bindCount(ee.key),
            wordsRef: Me.bindCount(ee.key, "words")
          }, ee.key)))
        })
      })),
      Fd = {
        read: () => !0,
        write: () => {}
      };

    function gd(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }

    function Ud(ee) {
      let [Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke] = ee;
      const ie = void 0 === Ke || void 0 === ke ? function(ee) {
        return [Math.floor((ee - 1) / 2), 0]
      }(Ee) : [Ke, ke];
      return {
        kind: 0 === Fe ? "reactor" : "battery",
        box: TP([Me, Pe, Be], fe, Ee, Ne, Qe, ie),
        formed: 1 === ge,
        level: Ue
      }
    }
    class Kd {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fd;
        this.guideSetting = ee, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ee.read()
      }
      WO(ee) {
        var Me;
        const Pe = new Map;
        for (const Be of ee.baf2RxPlanList) {
          const ee = Ud(Be);
          Pe.set(gd(ee.box.ctrl), ee)
        }
        this.plans = Pe, this.layouts = new Map((null !== (Me = ee.baf2RxLayouts) && void 0 !== Me ? Me : []).map((ee => {
          let [Me, Pe, Be, fe] = ee;
          return [gd([Me, Pe, Be]), fe]
        }))), this.predicted.clear(), ee.baf2RxFormedAt && (this.formed = {
          ctrl: ee.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Be of [...this.startersOff]) {
          const ee = Pe.get(Be);
          ee && !ee.formed || this.startersOff.delete(Be)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ee => this.planByKey(ee)))
      }
      planAt(ee) {
        return this.planByKey(gd(ee))
      }
      predictSize(ee, Me) {
        this.predicted.set(gd(ee), Me), this.changed()
      }
      unpredict(ee) {
        this.predicted.delete(gd(ee)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ee) {
        var Me;
        const Pe = gd(ee);
        return this.predicted.has(Pe) ? null : null !== (Me = this.layouts.get(Pe)) && void 0 !== Me ? Me : null
      }
      showsStarter(ee) {
        return !this.startersOff.has(gd(ee))
      }
      setStarter(ee, Me) {
        const Pe = gd(ee);
        Me ? this.startersOff.delete(Pe) : this.startersOff.add(Pe), this.changed()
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
        const Me = this.plans.get(ee);
        if (!Me) return null;
        const Pe = this.predicted.get(ee);
        return Pe ? {
          ...Me,
          box: HP(Me.box, Me.kind, Pe[0], Pe[1], Pe[2])
        } : Me
      }
      changed() {
        this.version++;
        for (const ee of this.listeners) ee()
      }
    }
    var kd = Pe(219);
    const dd = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function md(ee, Me, Pe, Be) {
      const fe = ee.length / 3;
      for (let Ee = 0; Ee < dd.length / 3; Ee++) ee.push(dd[3 * Ee] * Be[0] / 2 + Pe[0], dd[3 * Ee + 1] * Be[1] / 2 + Pe[1], dd[3 * Ee + 2] * Be[2] / 2 + Pe[2]);
      for (let Ee = fe; Ee < fe + 24; Ee += 4) Me.push(Ee, Ee + 1, Ee + 2, Ee, Ee + 2, Ee + 3)
    }

    function Od(ee, Me, Pe) {
      const Be = Me[0][0],
        fe = [],
        Ee = [];
      for (const [Ne, Qe] of Me) md(fe, Ee, [Ne[0] - Be[0], Ne[1] - Be[1], Ne[2] - Be[2]], Qe);
      return ee.createGameMesh({
        positions: fe,
        indices: Ee
      }, Pe, Be)
    }

    function Rd(ee, Me) {
      const Pe = ee.w - 2,
        Be = ee.d - 2;
      return 1 === function(ee, Me, Pe, Be) {
        const [fe, Ee, Ne] = ee;
        if (Number(fe <= 2) + Number(Ee <= 2) + Number(Ne <= 2) >= 2) return function(ee, Me, Pe) {
          return (ee + Me + Pe) % 2 === 0 ? 1 : 3
        }(Me, Pe, Be);
        const [Qe, Fe] = fe >= Ee && fe >= Ne ? [Pe, Be] : Ee >= Ne ? [Me, Be] : [Me, Pe];
        return Qe % 2 === 0 && Fe % 2 === 0 ? 1 : 3
      }([Pe, ee.h - 2, Be], Me % Pe, Math.floor(Me / (Pe * Be)), Math.floor(Me / Pe) % Be) ? "rod" : "channel"
    }

    function ud(ee, Me, Pe) {
      if ("reactor" !== ee.kind || ee.formed || !Me) return !1;
      const Be = pP(ee.box);
      for (let fe = 0; fe < Be; fe++) {
        const ee = Pe(fe);
        if (null !== ee && oP(ee)) return !1
      }
      return !0
    }

    function Zd(ee, Me, Pe, Be, fe) {
      var Ee;
      let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Qe = eB(ee.box, Me),
        Fe = fB(ee.kind, Qe, Pe);
      if ("wrong" === Fe || "blocked" === Fe) return "wrong";
      if (!fe) return null;
      if ("inside" === Qe && "reactor" === ee.kind && "Air" === wP(Pe)) {
        if (null !== Ne) {
          var ge;
          const Pe = cK[jK(Ne, MB(ee.box, Me))];
          return Pe && null !== (ge = ZF(Pe)) && void 0 !== ge ? ge : null
        }
        if (Be) return Rd(ee.box, MB(ee.box, Me))
      }
      if ("missing" !== Fe) return null;
      const Ue = EB(ee.kind, Qe);
      return null === Ue ? null : null !== (Ee = ZF(Ue)) && void 0 !== Ee ? Ee : null
    }
    const Sd = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function rd(ee, Me, Pe) {
      const Be = Pe => {
        const Be = Me(hP(ee.box, Pe));
        return null !== Be && function(ee, Me) {
          return "reactor" !== ee.kind || Me !== jP(ee.box) && "inside" !== eB(ee.box, Me)
        }(ee, Pe) && "ok" !== fB(ee.kind, eB(ee.box, Pe), Be)
      };
      if (Pe) {
        const Ee = tP(ee.box, [Math.floor(Pe[0]), Math.floor(Pe[1]), Math.floor(Pe[2])]);
        if (Ee >= 0 && (Be(Ee) || (fe = Ee, "reactor" === ee.kind && "inside" === eB(ee.box, fe) && "Air" === Me(hP(ee.box, fe))))) return Ee
      }
      var fe;
      const Ee = pP(ee.box);
      for (let Ne = 0; Ne < Ee; Ne++)
        if (Be(Ne)) return Ne;
      return -1
    }

    function Id(ee, Me) {
      return Math.floor(Me / (ee.w * ee.d))
    }

    function Dd(ee, Me, Pe) {
      return Pe >= 0 && Id(ee, Me) > Id(ee, Pe)
    }

    function bd(ee, Me) {
      return Me >= 0 && ee.h >= 3 && Id(ee, Me) === ee.h - 1
    }

    function vd(ee) {
      const Me = wP(ee);
      return Me === uP || "Collider" === Me || "Laser" === Me || Me.startsWith("_Collider ")
    }

    function nd(ee, Me, Pe, Be) {
      if (Be(ee)) return null;
      if (!Sd.every((Me => {
          let [Be, fe, Ee] = Me;
          const Ne = Pe([ee[0] + Be, ee[1] + fe, ee[2] + Ee]);
          return null !== Ne && !LP("reactor", Ne) && "reactor" !== JP(Ne)
        }))) return null;
      const fe = CP("reactor").min,
        Ee = TP([ee[0], ee[1], ee[2]], function(ee, Me) {
          const Pe = Me[0] - (ee[0] + .5),
            Be = Me[2] - (ee[2] + .5);
          return Math.abs(Pe) >= Math.abs(Be) ? Pe >= 0 ? 2 : 4 : Be >= 0 ? 1 : 3
        }(ee, Me), fe, fe, fe, xP("reactor", fe)),
        Ne = jP(Ee);
      let Qe = !0;
      for (let Fe = 0; Fe < pP(Ee) && Qe; Fe++) {
        if (Fe === Ne) continue;
        const ee = hP(Ee, Fe),
          Me = Pe(ee);
        Qe = !Be(ee) && (null === Me || !vd(Me))
      }
      return {
        box: Ee,
        fits: Qe
      }
    }
    const Ad = uF,
      od = "baf2Goal",
      wd = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Jd = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Xd = .4;

    function ld(ee, Me) {
      let [Pe, Be, fe] = ee;
      const Ee = nF([Pe - .02, Be - .02, fe - .02], [Pe + 1.02, Be + 1.02, fe + 1.02], .07);
      return Me && (Ee.push([
        [Pe + .5, Be + 1 + .7, fe + .5],
        [.08, 1.4, .08]
      ]), Ee.push([
        [Pe + .5, Be + 1 + 1.4 + .2, fe + .5],
        [Xd, Xd, Xd]
      ])), Ee
    }

    function Gd(ee, Me) {
      let [Pe, Be, fe] = Me;
      return ee.isBlockInLoadedChunk(Pe, Be, fe) ? ee.blockIdToBlockName(ee.getBlockId(Pe, Be, fe)) : null
    }
    let Vd = null;
    const yd = new Set;
    let Ld = null;

    function Cd(ee) {
      Vd = ee;
      for (const Me of yd) Me(ee)
    }
    class Wd {
      constructor(ee) {
        var Me;
        this.plans = ee, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (Me = ee => {
          var Me, Pe;
          this.setGoal(null !== (Me = null === ee || void 0 === ee ? void 0 : ee.goal) && void 0 !== Me ? Me : null, null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.startsBattery) && void 0 !== Pe && Pe)
        }, Ld ??= [Jf.i.subscribe("setDirectionArrow", (ee => {
          let {
            id: Me,
            position: Pe,
            text: Be
          } = ee;
          Me === od && Cd({
            goal: [Math.floor(Pe[0]), Math.floor(Pe[1]), Math.floor(Pe[2])],
            startsBattery: JSON.stringify(null !== Be && void 0 !== Be ? Be : null).includes("arrowStartBattery")
          })
        })), Jf.i.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Me
          } = ee;
          null !== Me && Me !== od || Cd(null)
        }))], yd.add(Me), Me(Vd), () => {
          yd.delete(Me)
        })
      }
      onAfterRender(ee, Me) {
        const Pe = performance.now();
        if (this.cues.length > 0) {
          const Me = .55 + .45 * Math.sin(Pe / 1100 * Math.PI * 2);
          for (const Pe of this.cues) ee.setGameMesh(Pe, {
            visibility: Me
          })
        }
        if (Pe - this.lastCheckMs < 150) return;
        this.lastCheckMs = Pe;
        const Be = this.plans.all().filter((ee => {
            const [Pe, Be, fe] = ee.box.ctrl;
            return (!ee.formed || null !== this.plans.layoutOf(ee.box.ctrl)) && (Pe - Me[0]) ** 2 + (Be - Me[1]) ** 2 + (fe - Me[2]) ** 2 <= 2304
          })),
          fe = function(ee, Me) {
            const Pe = kd.e.UK,
              Be = new Map;
            for (const Ee of Me) {
              const Me = hP(Ee.box, 0),
                Ne = hP(Ee.box, pP(Ee.box) - 1),
                Qe = [Math.min(Me[0], Ne[0]), Math.min(Me[1], Ne[1]), Math.min(Me[2], Ne[2])].map((ee => Math.floor(ee / Pe))),
                Fe = [Math.max(Me[0], Ne[0]), Math.max(Me[1], Ne[1]), Math.max(Me[2], Ne[2])].map((ee => Math.floor(ee / Pe)));
              for (let Pe = Qe[0]; Pe <= Fe[0]; Pe++)
                for (let Me = Qe[1]; Me <= Fe[1]; Me++)
                  for (let Ee = Qe[2]; Ee <= Fe[2]; Ee++) {
                    var fe;
                    Be.set(`${Pe},${Me},${Ee}`, null !== (fe = ee.getChunkVersion(Pe, Me, Ee)) && void 0 !== fe ? fe : -1)
                  }
            }
            return Be
          }(ee, Be);
        this.plans.getVersion() === this.storeVersion && (function(ee, Me) {
          if (ee.size !== Me.size) return !1;
          for (const [Pe, Be] of ee)
            if (Me.get(Pe) !== Be) return !1;
          return !0
        }(fe, this.chunkVersions) || Pe - this.lastRescanMs < 600) || (this.lastRescanMs = Pe, this.storeVersion = this.plans.getVersion(), this.chunkVersions = fe, this.redraw(ee, Be))
      }
      dispose(ee) {
        this.unwatch(), Vd = null, this.clearMeshes(ee), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ee, Me) {
        var Pe;
        (null === ee || void 0 === ee ? void 0 : ee.join()) === (null === (Pe = this.goal) || void 0 === Pe ? void 0 : Pe.join()) && Me === this.startsBattery || (this.goal = ee, this.startsBattery = Me, this.storeVersion = -1)
      }
      redraw(ee, Me) {
        const Pe = Me => Gd(ee, Me),
          Be = new Map,
          fe = [],
          Ee = this.plans.guideOn();
        for (const ge of Me) {
          const ee = Ee && ud(ge, this.plans.showsStarter(ge.box.ctrl), (ee => Pe(hP(ge.box, ee)))),
            Me = "reactor" === ge.kind ? this.plans.layoutOf(ge.box.ctrl) : null,
            Ne = Ee && !ge.formed ? rd(ge, Pe, this.goal) : -1;
          Ne >= 0 && fe.push([hP(ge.box, Ne), bd(ge.box, Ne)]);
          const Qe = pP(ge.box);
          for (let fe = 0; fe < Qe; fe++) {
            const Qe = hP(ge.box, fe),
              Fe = Pe(Qe),
              Ue = null === Fe ? null : Zd(ge, fe, Fe, ee, Ee, Me);
            if (null !== Ue) {
              const ee = "wrong" !== Ue && Dd(ge.box, fe, Ne),
                Me = ee ? `${Ue}Dim` : Ue;
              let Pe = Be.get(Me);
              Pe || (Pe = {
                draw: {
                  ghost: Ue,
                  dim: ee
                },
                list: []
              }, Be.set(Me, Pe)), Pe.list.push(Qe)
            }
          }
        }
        if (Ee && this.startsBattery && this.goal) {
          const [ee, Me, fe] = this.goal, Ee = [];
          for (const [Be, Ne, Qe] of wd) {
            const Fe = [ee + Be, Me + Ne, fe + Qe];
            "Air" === Pe(Fe) && Ee.push(Fe)
          }
          if (Ee.length > 0) {
            var Ne;
            const ee = null !== (Ne = Be.get("cell")) && void 0 !== Ne ? Ne : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ee.list.push(...Ee), Be.set("cell", ee)
          }
        }
        const Qe = [...Be.keys()].sort(),
          Fe = [...Qe.map((ee => `${ee}:${Be.get(ee).list.join(";")}`)), `cue:${fe.join(";")}`].join("|");
        if (Fe !== this.shownKey) {
          this.shownKey = Fe, this.clearMeshes(ee);
          for (const Me of Qe) {
            const {
              draw: Pe,
              list: fe
            } = Be.get(Me);
            this.meshes.push(this.build(ee, Pe, fe))
          }
          for (const [Me, Pe] of fe) this.cues.push(Od(ee, ld(Me, Pe), Jd))
        }
      }
      build(ee, Me, Pe) {
        let {
          ghost: Be,
          dim: fe
        } = Me;
        const {
          size: Ee,
          colour: Ne,
          alpha: Qe
        } = Ad[Be], Fe = Pe[0], ge = [], Ue = [];
        for (const [Ke, ke, ie] of Pe) md(ge, Ue, [Ke - Fe[0] + .5, ke - Fe[1] + .5, ie - Fe[2] + .5], [Ee, Ee, Ee]);
        return ee.createGameMesh({
          positions: ge,
          indices: Ue
        }, {
          rgb: Ne,
          alpha: Qe * (fe ? .3 : 1)
        }, Fe)
      }
      clearMeshes(ee) {
        for (const Me of [...this.meshes, ...this.cues]) ee.disposeGameMesh(Me);
        this.meshes = [], this.cues = []
      }
    }
    const Yd = [.56, .83, 1],
      Td = [1, .3, .25];
    class xd {
      constructor(ee) {
        this.plans = ee, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Me, Pe) {
        var Be;
        const fe = performance.now();
        if (fe - this.lastCheckMs < 150) return;
        this.lastCheckMs = fe;
        const Ee = Me => Gd(ee, Me),
          Ne = null === (Be = ee.Pfe(Me)) || void 0 === Be ? void 0 : Be.name,
          Qe = Ne && "Reactor Frame" === wP(Ne) ? ee.getTargetedBlock() : null,
          Fe = Qe ? [Qe.mO[0], Qe.mO[1], Qe.mO[2]] : null,
          ge = null !== Fe && "Air" === Ee(Fe) && Fe.every(((ee, Me) => Math.abs(ee + .5 - Pe[Me]) <= 8)) ? nd(Fe, Pe, Ee, (ee => this.inPlan(ee))) : null,
          Ue = ge ? `${ge.box.ctrl.join()}|${ge.box.rot}|${ge.fits}` : "";
        Ue !== this.shownKey && this.show(ee, Ue, ge)
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      inPlan(ee) {
        return this.plans.all().some((Me => tP(Me.box, ee) >= 0))
      }
      show(ee, Me, Pe) {
        if (this.clear(ee), this.shownKey = Me, !Pe) return;
        const {
          box: Be,
          fits: fe
        } = Pe, Ee = fe ? Yd : Td, {
          lo: Ne,
          hi: Qe
        } = vF(Be);
        this.meshes.push(Od(ee, nF(Ne, Qe, .05), {
          rgb: Ee,
          alpha: 1
        }));
        const Fe = [],
          ge = hP(Be, 0)[1];
        for (let Ue = 0; Ue < Be.w * Be.d; Ue++) {
          const [ee, , Me] = hP(Be, Ue);
          Fe.push([
            [ee + .5, ge + .02 + .01, Me + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(Od(ee, Fe, {
          rgb: Ee,
          alpha: .25
        }))
      }
      clear(ee) {
        for (const Me of this.meshes) ee.disposeGameMesh(Me);
        this.meshes = []
      }
    }
    const Hd = "buildAFactory2Game:";

    function qd(ee, Me, Pe) {
      const Be = ee => {
          const [Pe, Be, fe] = ee.box.ctrl;
          return Pe === Me[0] && Be === Me[1] && fe === Me[2]
        },
        fe = ee.find((ee => Be(ee) || tP(ee.box, Me) >= 0));
      if (!fe) return null;
      const Ee = function(ee, Me, Pe) {
        const {
          w: Be,
          h: fe,
          d: Ee
        } = ee.box, Ne = "reactor" === ee.kind ? `${Hd}rxTitle` : `${Hd}batTitle`;
        if (ee.formed) return {
          key: `${Hd}lookPlanFormed`,
          kindKey: Ne,
          w: Be,
          h: fe,
          d: Ee,
          count: 0
        };
        let Qe = 0,
          Fe = 0;
        for (let Ue = 0; Ue < pP(ee.box); Ue++) {
          const Me = Pe(hP(ee.box, Ue)),
            Be = null === Me ? "ok" : fB(ee.kind, eB(ee.box, Ue), Me);
          Qe += "missing" === Be ? 1 : 0, Fe += "wrong" === Be || "blocked" === Be ? 1 : 0
        }
        const ge = function(ee, Me, Pe) {
          if (Me < 0 || null === Pe) return;
          const Be = eB(ee.box, Me),
            fe = fB(ee.kind, Be, Pe);
          return "blocked" === fe ? `${Hd}lookWhy_blocked` : "wrong" === fe ? "ctrl" === Be ? `${Hd}lookWhy_ctrl` : `${Hd}lookWhy_reactor_${Be}` : void 0
        }(ee, tP(ee.box, Me), Pe([Me[0], Me[1], Me[2]]));
        if (Qe > 0) return {
          key: `${Hd}lookPlanToBuild`,
          kindKey: Ne,
          w: Be,
          h: fe,
          d: Ee,
          count: Qe,
          why: ge
        };
        if (Fe > 0) return {
          key: `${Hd}lookPlanTakeOut`,
          kindKey: Ne,
          w: Be,
          h: fe,
          d: Ee,
          count: Fe,
          why: ge
        };
        return {
          key: "reactor" === ee.kind ? `${Hd}lookPlanNoRods` : `${Hd}lookPlanDone`,
          kindKey: Ne,
          w: Be,
          h: fe,
          d: Ee,
          count: 0
        }
      }(fe, Me, Pe);
      return "reactor" === fe.kind && Be(fe) ? {
        ...Ee,
        ctrl: !0
      } : Ee
    }

    function zd(ee, Me) {
      return ee === Me || null !== ee && null !== Me && ee.key === Me.key && ee.kindKey === Me.kindKey && ee.w === Me.w && ee.h === Me.h && ee.d === Me.d && ee.count === Me.count && ee.why === Me.why && ee.ctrl === Me.ctrl
    }

    function pd() {
      return performance.now()
    }
    class cd {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pd;
        this.ticket = ee, this.sent = Me, this.backstopMs = Pe, this.now = Be, this.queuedAt = void 0, this.queuedAt = Be()
      }
      answered() {
        const ee = this.now(),
          Me = this.sent.leftAt(this.ticket);
        return null !== Me && ee - Me > 4e3 || ee - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class jd {
      constructor() {
        this.echoes = []
      }
      add(ee) {
        this.echoes = this.echoes.filter((ee => !ee.answered())), this.echoes.push(ee)
      }
      answered() {
        var ee, Me;
        return null === (ee = null === (Me = this.echoes.at(-1)) || void 0 === Me ? void 0 : Me.answered()) || void 0 === ee || ee
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ee => ee.answered()))
      }
      age() {
        var ee, Me;
        return null !== (ee = null === (Me = this.echoes.at(-1)) || void 0 === Me ? void 0 : Me.age()) && void 0 !== ee ? ee : null
      }
      clear() {
        this.echoes = []
      }
    }
    class sd {
      constructor(ee) {
        this.send = ee, this.value = null, this.sent = null, this.echoes = new jd, this.down = !1, this.timer = null
      }
      shown(ee) {
        return null === this.value ? ee : this.down || this.value !== this.sent ? this.value : ee === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ee) : this.value
      }
      pendingFor(ee) {
        return null !== this.value && this.value === this.sent && ee !== this.value ? this.echoes.age() : null
      }
      assume(ee, Me) {
        this.disarm(), this.down = !1, this.value = ee, this.sent = ee, this.echoes.clear(), this.echoes.add(Me)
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
    class hd {
      constructor() {
        this.pending = new Map
      }
      set(ee, Me, Pe) {
        var Be;
        const fe = null !== (Be = this.pending.get(ee)) && void 0 !== Be ? Be : {
          on: Me,
          echoes: new jd
        };
        fe.on = Me, fe.echoes.add(Pe), this.pending.set(ee, fe)
      }
      shown(ee) {
        let Me = ee;
        for (const [Pe, {
            on: Be,
            echoes: fe
          }] of this.pending) 0 !== (ee & Pe) === Be && fe.agreeCounts() || fe.answered() ? this.pending.delete(Pe) : Me = Be ? Me | Pe : Me & ~Pe;
        return Me
      }
      pendingMask() {
        let ee = 0;
        for (const Me of this.pending.keys()) ee |= Me;
        return ee
      }
      pendingFor(ee) {
        let Me = null;
        for (const [Be, {
            on: fe,
            echoes: Ee
          }] of this.pending) {
          if (void 0 !== ee && 0 !== (ee & Be) === fe) continue;
          const Ne = Ee.age();
          var Pe;
          if (null !== Ne) Me = Math.max(null !== (Pe = Me) && void 0 !== Pe ? Pe : 0, Ne)
        }
        return Me
      }
      clear() {
        this.pending.clear()
      }
    }
    class td {
      constructor() {
        this.dims = null, this.echoes = new jd, this.unmet = null
      }
      shown(ee) {
        var Me;
        return this.dims && (em(this.dims, ee) && this.echoes.agreeCounts() || this.echoes.answered()) && (em(this.dims, ee) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Me = this.dims) && void 0 !== Me ? Me : ee
      }
      takeUnmet() {
        const ee = this.unmet;
        return this.unmet = null, ee
      }
      set(ee, Me) {
        this.dims = ee, this.echoes.add(Me)
      }
      pendingFor(ee) {
        return null === this.dims || ee && em(this.dims, ee) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function em(ee, Me) {
      return ee[0] === Me[0] && ee[1] === Me[1] && ee[2] === Me[2]
    }
    class Mm {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pd;
        this.now = ee, this.taps = new Map
      }
      tap(ee, Me, Pe) {
        return !this.busy(ee) && (this.taps.set(ee, {
          at: this.now(),
          done: Me
        }), Pe(), !0)
      }
      settle(ee) {
        for (const [Me, Pe] of [...this.taps]) Pe.done(ee) && this.taps.delete(Me)
      }
      busy(ee) {
        const Me = this.taps.get(ee);
        return !!Me && (!(this.now() - Me.at >= 3e3) || (this.taps.delete(ee), !1))
      }
      busyIds() {
        const ee = new Set;
        for (const Me of [...this.taps.keys()]) this.busy(Me) && ee.add(Me);
        return ee
      }
      clear() {
        this.taps.clear()
      }
    }

    function Pm(ee) {
      return {
        send: Me => ee.track(Me),
        sendUrgent: (Me, Pe) => ee.track(Me, {
          urgent: !0,
          supersedes: Pe
        }),
        leftAt: Me => ee.leftAt(Me),
        holdReserve: () => ee.holdUrgentReserve(),
        answerMs: AN
      }
    }

    function Bm() {
      return performance.now()
    }

    function fm(ee) {
      const Me = ee.baf2RxNeed.map((ee => {
        let [Me, Pe] = ee;
        return [Me, Pe]
      }));
      return JSON.stringify([ee.baf2RxFormed, Me, ee.baf2RxBad, ee.baf2RxCells])
    }

    function Em(ee, Me) {
      const Pe = 0 !== (Me & kM),
        Be = 0 !== (ee.baf2RxFlags & kM);
      return !Pe || Be || "running" !== ee.baf2RxState && "idle" !== ee.baf2RxState ? !Pe && Be && "scram" === ee.baf2RxState && ee.baf2RxFuel > 0 ? "idle" : ee.baf2RxState : "scram"
    }

    function Nm(ee) {
      return JSON.stringify([ee.baf2BatFormed, ee.baf2BatNeed, ee.baf2BatBad])
    }

    function Qm(ee) {
      return ee.join(",")
    }
    class Fm {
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
    class gm {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ee, Me) {
        this.lastAt = ee, this.lastUntil = ee + Me
      }
      answered(ee) {
        return this.lastAt >= ee || ee < this.lastUntil
      }
    }
    class Um {
      constructor(ee, Me) {
        this.link = ee, this.now = Me, this.hold = new td, this.picked = null, this.notTaken = null
      }
      shown(ee) {
        const Me = this.hold.shown(ee);
        if (this.hold.takeUnmet() && this.picked) {
          var Pe;
          const {
            plans: Me,
            ctrl: Be,
            at: fe
          } = this.picked;
          this.picked = null, Me.unpredict(Be), null === (Pe = this.notTaken) || void 0 === Pe || Pe.call(this, ee, fe)
        }
        return Me
      }
      pendingFor(ee) {
        return this.hold.pendingFor(ee)
      }
      ki(ee, Me, Pe) {
        ee.predictSize(Me, Pe), this.picked = {
          plans: ee,
          ctrl: Me,
          at: this.now()
        };
        const Be = this.link.send(KM(Me, "plan", ...Pe));
        this.hold.set(Pe, new cd(Be, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Km {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bm;
        this.plans = ee, this.readInterior = Me, this.link = Pe, this.now = Be, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new hd, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Fm, this.redraw = null, this.releaseReserve = null, this.size = new Um(Pe, Be), this.oneShots = new Mm(Be), this.throttle = new sd((ee => this.echo(this.link.send(this.command("throttle", ee)))))
      }
      set(ee) {
        !ee.baf2RxOpen && this.raw && Qm(this.raw.baf2RxAt) === Qm(ee.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ee), this.cU(ee)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.raw && (this.size.ki(this.plans, this.raw.baf2RxAt, ee), this.cU(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ee = this.raw.baf2RxAt;
        this.plans.setStarter(ee, !this.plans.showsStarter(ee)), this.cU(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.cU(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.cU(this.raw)
      }
      send(ee) {
        if (this.raw) {
          for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
          this.link.send(this.command(ee, ...Pe))
        }
      }
      tap(ee, Me) {
        this.raw && this.oneShots.tap(ee, function(ee, Me) {
          if ("start" === ee) return ee => 0 === (ee.baf2RxFlags & kM);
          if ("odConfirm" === ee) return ee => 0 !== (ee.baf2RxFlags & iM);
          const Pe = fm(Me);
          return ee => fm(ee) !== Pe
        }(ee, this.raw), Me) && ("start" === ee && (this.startedAt = this.now()), this.cU(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(kM, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ee, Me) {
        if (!this.raw) return;
        const Pe = ee === kM ? this.command(Me ? "scram" : "start") : this.command("od", Me ? 1 : 0),
          Be = Me && ee === kM,
          fe = `${UM} ${this.raw.baf2RxAt.join(" ")} `,
          Ee = this.echo(Be ? this.link.sendUrgent(Pe, (ee => {
            const Me = ee.startsWith(fe) ? ee.slice(fe.length).split(" ")[0] : null;
            return "throttle" === Me || "start" === Me
          })) : this.link.send(Pe));
        this.flags.set(ee, Me, Ee), Be && this.throttle.assume(0, Ee), this.cU(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ee) {
        this.throttle.drag(ee), this.raw && this.cU(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.cU(this.raw)
      }
      subscribe(ee) {
        return this.listeners.subscribe(ee)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var ee;
        this.throttle.release(), null === (ee = this.releaseReserve) || void 0 === ee || ee.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        return KM(this.raw.baf2RxAt, ee, ...Pe)
      }
      echo(ee) {
        return new cd(ee, this.link, this.link.answerMs, this.now)
      }
      cU(ee) {
        var Me;
        this.raw = ee;
        const Pe = this.flags.shown(ee.baf2RxFlags),
          Be = {
            ...ee,
            baf2RxFlags: Pe,
            baf2RxTarget: this.throttle.shown(ee.baf2RxTarget),
            baf2RxState: Em(ee, Pe)
          },
          fe = this.size.shown(Be.baf2RxDims),
          Ee = this.throttle.pendingFor(),
          Ne = [this.throttle.pendingFor(ee.baf2RxTarget), this.flags.pendingFor(ee.baf2RxFlags), this.size.pendingFor(ee.baf2RxDims)].filter((ee => null !== ee)),
          Qe = Ne.length > 0 ? Math.max(...Ne) : null,
          Fe = this.oneShots.busyIds(),
          ge = Be.baf2RxAt;
        let Ue, Ke, ke = null,
          ie = [Math.max(0, fe[0] - 2), Math.max(0, fe[1] - 2), Math.max(0, fe[2] - 2)];
        if (Be.baf2RxFormed) {
          const [ee, Me, Pe] = Be.baf2RxDims;
          ie = [Math.max(0, ee - 2), Math.max(0, Me - 2), Math.max(0, Pe - 2)], Ue = Array.from(Be.baf2RxCells, Number), Ke = `${ie.join(",")}:${Be.baf2RxCells}`
        } else {
          var de;
          const ee = null === (de = this.plans.planAt(ge)) || void 0 === de ? void 0 : de.box,
            Me = ee ? HP(ee, "reactor", ...fe) : TP(ge, 1, ...fe, xP("reactor", fe[0])),
            Pe = this.readInterior(Me);
          ke = pQ(ie, Pe), Ue = Pe, Ke = `${ie.join(",")}:${Pe.join("")}`
        }(null === (Me = this.looksOf) || void 0 === Me ? void 0 : Me.key) !== Ke && (this.looksOf = {
          key: Ke,
          looks: eF(ie, Ue)
        }), this.view = {
          status: Be,
          dims: fe,
          plan: ke,
          inner: ie,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(ge),
          odConfirmed: this.odConfirmed || 0 !== (Be.baf2RxFlags & ZM),
          guide: this.plans.guideOn(),
          throttlePending: null !== Ee,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== Qe && Qe >= 5e3,
          busy: Fe,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== Qe || Fe.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.cU(this.raw)
        }), 250))
      }
    }
    class km {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bm;
        this.plans = ee, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Fm, this.redraw = null, this.size = new Um(Me, Pe), this.oneShots = new Mm(Pe)
      }
      set(ee) {
        !ee.baf2BatOpen && this.view && Qm(this.view.status.baf2BatAt) === Qm(ee.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ee), this.cU(ee)
      }
      tap(ee, Me) {
        if (!this.view) return;
        const Pe = Nm(this.view.status);
        this.oneShots.tap(ee, (ee => Nm(ee) !== Pe), Me) && this.cU(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ee) {
        this.size.notTaken = ee
      }
      resize(ee) {
        this.view && (this.size.ki(this.plans, this.view.status.baf2BatAt, ee), this.cU(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.cU(this.view.status)
      }
      subscribe(ee) {
        return this.listeners.subscribe(ee)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      cU(ee) {
        const Me = this.size.shown(ee.baf2BatDims),
          Pe = this.oneShots.busyIds();
        this.view = {
          status: ee,
          dims: Me,
          TK: dF(Me, ee.baf2BatDims) ? ee.baf2BatCapacity : BF(...Me),
          guide: this.plans.guideOn(),
          busy: Pe
        }, this.listeners.notify(), Pe.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.cU(this.view.status)
        }), 250))
      }
    }
    const im = "buildAFactory2Game:";

    function dm() {
      var ee;
      const Me = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!Me) return null;
      const Pe = Me.querySelector(".ExitButton");
      return function(ee, Me) {
        const Pe = Me ? Me.left - 8 : ee.right;
        return {
          left: ee.left,
          top: ee.top,
          width: Math.max(0, Pe - ee.left),
          height: ee.height
        }
      }(Me.getBoundingClientRect(), null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.getBoundingClientRect()) && void 0 !== ee ? ee : null)
    }
    const mm = (0, Be.memo)((function(ee) {
      let {
        store: Me
      } = ee;
      const {
        t: Pe
      } = (0, vf.A)(), [fe, Ee] = (0, Be.useState)((() => Me.get())), [Ne, Qe] = (0, Be.useState)((() => performance.now()));
      (0, Be.useEffect)((() => (Ee(Me.get()), Me.subscribe((() => {
        Ee(Me.get()), Qe(performance.now())
      })))), [Me]);
      const {
        alarm: Fe,
        boomAt: ge
      } = fe, Ue = null !== Fe && null !== Fe.secs, [Ke, ke] = (0, Be.useState)(null);
      (0, Be.useEffect)((() => {
        if (!Ue) return;
        ke(dm());
        const ee = setInterval((() => {
          Qe(performance.now()), ke(dm())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [Ue]);
      const [ie, de] = (0, Be.useState)(null);
      (0, zi.f)(ie);
      const [me, Oe] = (0, Be.useState)(!1);
      return (0, Be.useEffect)((() => {
        if (ge === -1 / 0) return;
        Oe(!0);
        const ee = setTimeout((() => {
          Oe(!1)
        }), 1300);
        return () => {
          clearTimeout(ee)
        }
      }), [ge]), (0, ZE.jsxs)(ZE.Fragment, {
        children: [null !== Fe && (0, ZE.jsx)("div", {
          ref: de,
          className: "Baf2RxSiren",
          role: "alert",
          children: Pe(Fe.hot ? `${im}rxAlarmSiren` : `${im}rxAlarmDamaged`, {
            amount: String(Fe.damage)
          })
        }), null !== Fe && null !== Fe.secs && (0, ZE.jsx)("div", {
          className: Ke ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Ke && void 0 !== Ke ? Ke : void 0,
          "aria-live": "assertive",
          children: Pe(`${im}rxAlarmCountdown`, {
            amount: String((Re = Fe.secs, ue = Ne - Fe.receivedAt, Math.max(1, Math.ceil(Re - ue / 1e3))))
          })
        }), me && (0, ZE.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Re, ue
    }));
    class Om {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      WO(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Pe = ee.baf2RxAlarmAt.join(",");
        let Be = this.snapshot.boomAt;
        if (ee.baf2RxAlarmBoom) this.byReactor.delete(Pe), Be = Me;
        else if (ee.baf2RxAlarmDamage <= 0) this.byReactor.delete(Pe);
        else {
          var fe;
          this.byReactor.set(Pe, {
            damage: ee.baf2RxAlarmDamage,
            secs: null !== (fe = ee.baf2RxAlarmSecs) && void 0 !== fe ? fe : null,
            hot: !0 === ee.baf2RxAlarmHot,
            receivedAt: Me
          })
        }
        this.cU(Be)
      }
      retain(ee) {
        let Me = !1;
        for (const Pe of [...this.byReactor.keys()]) ee.has(Pe) || (this.byReactor.delete(Pe), Me = !0);
        Me && this.cU(this.snapshot.boomAt)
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
      cU(ee) {
        let Me = null;
        for (const Pe of this.byReactor.values())(!Me || Pe.damage > Me.damage) && (Me = Pe);
        this.snapshot = {
          alarm: Me,
          boomAt: ee
        };
        for (const Pe of this.listeners) Pe()
      }
    }
    const Rm = {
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

    function um(ee) {
      return [ee[0], ee[1], ee[2]]
    }

    function Zm(ee) {
      return `${ee[0]},${ee[1]},${ee[2]}`
    }
    class Sm {
      constructor(ee) {
        if (this.plans = ee, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ee;
            return {
              active: this.glows.flatMap((ee => {
                let {
                  record: Me
                } = ee;
                return Me ? [Me] : []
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
      check(ee, Me, Pe) {
        const Be = new Set(Me.map((ee => Zm(ee.box.ctrl))));
        for (const Ne of function(ee, Me) {
            const Pe = [],
              Be = new Map(ee);
            ee.clear();
            for (const fe of Me) {
              const Me = gd(fe.box.ctrl),
                Ee = fe.formed ? fe.level : 0;
              ee.set(Me, Ee), Ee > 0 && 0 === Be.get(Me) && Pe.push(fe)
            }
            return Pe
          }(this.levels, this.plans.all())) Be.has(Zm(Ne.box.ctrl)) && this.show(ee, Ne, "on", Pe);
        const fe = this.plans.lastFormed();
        if (null === fe || fe.receivedAt <= this.flashedAt) return null;
        this.flashedAt = fe.receivedAt;
        const Ee = function(ee, Me) {
          var Pe;
          const Be = gd(ee);
          return null !== (Pe = Me.find((ee => gd(ee.box.ctrl) === Be))) && void 0 !== Pe ? Pe : null
        }(fe.ctrl, Me);
        return Ee && this.show(ee, Ee, "formed", Pe), Ee
      }
      fade(ee, Me) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Pe => {
          let {
            mesh: Be,
            glow: fe,
            startMs: Ee,
            record: Ne
          } = Pe;
          const Qe = (Me - Ee) / Rm[fe].ms;
          return Qe >= 1 ? (ee.disposeGameMesh(Be), Ne && (Ne.endMs = Me), !1) : (ee.setGameMesh(Be, {
            visibility: "formed" === fe ? 1 - Qe : Math.sin(Math.PI * Qe)
          }), !0)
        })))
      }
      dispose(ee) {
        for (const {
            mesh: Pe
          }
          of this.glows) ee.disposeGameMesh(Pe);
        this.glows = [], this.levels.clear();
        const Me = "undefined" !== typeof window ? window : null;
        (null === Me || void 0 === Me ? void 0 : Me.baf2Glows) === this.devAccessor && delete Me.baf2Glows
      }
      show(ee, Me, Pe, Be) {
        const {
          lo: fe,
          hi: Ee
        } = vF(Me.box);
        let Ne = null;
        this.devLog && (Ne = {
          glow: Pe,
          ctrl: um(Me.box.ctrl),
          lo: um(fe),
          hi: um(Ee),
          startMs: Be,
          endMs: null
        }, this.devLog.push(Ne), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ee, Pe, nF(fe, Ee, Rm[Pe].thick)),
          glow: Pe,
          startMs: Be,
          record: Ne
        })
      }
      build(ee, Me, Pe) {
        const Be = Od(ee, Pe, {
          rgb: Rm[Me].colour,
          alpha: 1
        });
        return ee.setGameMesh(Be, {
          visibility: 0
        }), Be
      }
    }
    const rm = 1 / .6,
      Im = {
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
        blendMode: aQ.g.Standard,
        soft: !0
      },
      Dm = {
        ...Im,
        size: [.25, .4],
        count: 2
      };

    function bm(ee) {
      return {
        colours: [ee, ee],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: aQ.g.Add,
        soft: !1
      }
    }
    const nm = bm([150, 225, 255]),
      Am = bm([185, 145, 255]),
      am = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function om(ee) {
      const Me = lM[ee];
      return null === Me.fuelSlot || fP(Me) ? am.includes(ee) ? Am : nm : Im
    }
    const wm = {
        kind: "smokePuff"
      },
      Jm = [.2, .025, .2];

    function Xm(ee, Me) {
      const [
        [Pe, Be, fe],
        [Ee, Ne, Qe]
      ] = ee.colours;
      return {
        texture: ee.soft ? wm : "square_particle",
        TK: Me,
        minLifeTime: ee.life[0] / rm,
        maxLifeTime: ee.life[1] / rm,
        minEmitPower: ee.power[0] * rm,
        maxEmitPower: ee.power[1] * rm,
        minSize: ee.size[0],
        maxSize: ee.size[1],
        emitRate: 0,
        gravity: [0, ee.lift * rm * rm, 0],
        dir1: [-ee.spread, 1, -ee.spread],
        dir2: [ee.spread, 1, ee.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Pe, Be, fe, ee.alpha],
          maxColor: [Ee, Ne, Qe, ee.alpha]
        }, {
          timeFraction: 1,
          minColor: [Pe, Be, fe, 0],
          maxColor: [Ee, Ne, Qe, 0]
        }],
        blendMode: ee.blendMode
      }
    }
    class lm {
      constructor(ee) {
        this.fixed = ee, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ee, Me, Pe) {
        var Be;
        if (Pe === this.lastFrame) return !1;
        this.lastFrame = Pe;
        const fe = this.at;
        fe[0] = Me[0] + .5, fe[1] = Me[1] + 1.025, fe[2] = Me[2] + .5;
        const Ee = null !== (Be = this.fixed) && void 0 !== Be ? Be : Qe() ? Dm : Im;
        let Ne = this.particles.get(Ee);
        return Ne || (Ne = ee.createParticles(function(ee) {
          return Xm(ee, Math.ceil(12 * ee.count * ee.life[1]) + ee.count)
        }(Ee), {
          pos: fe,
          half: Jm
        }), this.particles.set(Ee, Ne)), Ne.moveTo(fe), Ne.emit(Ee.count), !0
      }
      dispose() {
        for (const ee of this.particles.values()) ee.stop();
        this.particles.clear()
      }
    }
    class Gm {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ee) {
        this.indexed = !0;
        for (const Me of AM) {
          const Pe = om(Me);
          for (let Be = 1; Be <= 4; Be++) {
            const fe = ee.blockNameToBlockId(`${Me}|meta|rot${Be}|Running`, !0);
            if (null === fe) continue;
            let Ee = this.pufferIndexByStyle.get(Pe);
            void 0 === Ee && (Ee = this.pufferList.push(new lm(Pe === Im ? null : Pe)) - 1, this.pufferIndexByStyle.set(Pe, Ee)), this.pufferIndexById[fe] = Ee + 1
          }
        }
      }
      onAfterRender(ee, Me) {
        this.indexed || this.index(ee);
        const Pe = performance.now(),
          Be = 0 === this.lastMs ? 0 : Math.min(Pe - this.lastMs, 250) / 1e3;
        this.lastMs = Pe, this.frame++, ee.particlesEnabled() ? (this.scan(ee, Me), this.puff(ee, Be)) : this.sources = []
      }
      dispose() {
        for (const ee of this.pufferList) ee.dispose();
        this.sources = [], this.found = []
      }
      scan(ee, Me) {
        0 === this.scanRow && (this.origin = [Math.floor(Me[0]) - 12, Math.floor(Me[1]) - 6, Math.floor(Me[2]) - 12]);
        const Pe = Math.min(this.scanRow + 16, 325),
          [Be, fe, Ee] = this.origin,
          Ne = this.hits;
        Ne.length = 0;
        for (let Qe = this.scanRow; Qe < Pe; Qe++) {
          const Me = Be + Qe % 25,
            Pe = fe + Math.floor(Qe / 25);
          ee.scanBlocks(Me, Pe, Ee, Me + 1, Pe + 1, Ee + 25, this.pufferIndexById, Ne)
        }
        for (let Qe = 0; Qe < Ne.length; Qe += 4) {
          const ee = Ne[Qe + 3];
          this.found.push({
            pos: [Ne[Qe], Ne[Qe + 1], Ne[Qe + 2]],
            bQ: ee,
            puffer: this.pufferList[this.pufferIndexById[ee] - 1]
          })
        }
        this.scanRow = Pe, 325 === Pe && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ee, Me) {
        const Pe = this.sources.length;
        if (0 !== Pe) {
          this.budget = Math.min(this.budget + Math.min(Pe / 1.2, 12) * Me, 2);
          for (let Me = 0; Me < Pe && this.budget >= 1; Me++) {
            const Me = this.sources[this.cursor % Pe];
            this.cursor = (this.cursor + 1) % Pe, ee.getBlockId(Me.pos[0], Me.pos[1], Me.pos[2]) === Me.bQ && (Me.puffer.puff(ee, Me.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Vm = {
        ...bm([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ym = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Lm(ee) {
      return 0 === ee.spots.length ? 0 : Math.min(1 * ee.level, 4)
    }

    function Cm(ee) {
      return 0 === ee.glass.length ? 0 : Math.min(.75 * ee.level, 3)
    }

    function Wm(ee) {
      return `${ee.ctrl.join(",")}:${ee.rot}:${ee.cu},${ee.cv}:${ee.w},${ee.h},${ee.d}`
    }

    function Ym(ee, Me) {
      const Pe = Me.w - 2,
        Be = Me.h - 2,
        fe = Me.d - 2,
        Ee = [];
      for (let Ne = 0; Ne < Pe * Be * fe; Ne++) {
        const Qe = Ne % Pe,
          Fe = Math.floor(Ne / Pe) % fe,
          ge = Math.floor(Ne / (Pe * fe));
        if (Qe > 0 && Qe < Pe - 1 && Fe > 0 && Fe < fe - 1 && ge > 0 && ge < Be - 1) continue;
        const Ue = hP(Me, PB(Me, Ne)),
          Ke = Gd(ee, Ue);
        if (null !== Ke && "Fuel Rod" === wP(Ke))
          for (const Me of ym) {
            const Pe = [Ue[0] + Me[0], Ue[1] + Me[1], Ue[2] + Me[2]];
            xm(ee, Pe) && Ee.push(Hm(Pe, Me))
          }
      }
      return Ee
    }

    function Tm(ee, Me) {
      const {
        lo: Pe,
        hi: Be
      } = vF(Me), fe = [];
      for (let Ee = Pe[0]; Ee < Be[0]; Ee++)
        for (let Me = Pe[1]; Me < Be[1]; Me++) {
          const Ne = Ee === Pe[0] || Ee === Be[0] - 1 || Me === Pe[1] || Me === Be[1] - 1 ? 1 : Math.max(1, Be[2] - 1 - Pe[2]);
          for (let Qe = Pe[2]; Qe < Be[2]; Qe += Ne) {
            const Ne = [Ee, Me, Qe];
            if (!xm(ee, Ne)) continue;
            const Fe = Ee === Pe[0] ? ym[1] : Ee === Be[0] - 1 ? ym[0] : Qe === Pe[2] ? ym[5] : Qe === Be[2] - 1 ? ym[4] : Me === Pe[1] ? ym[3] : ym[2];
            fe.push(Hm(Ne, Fe))
          }
        }
      return fe
    }

    function xm(ee, Me) {
      const Pe = Gd(ee, Me);
      return null !== Pe && "Reactor Glass" === wP(Pe)
    }

    function Hm(ee, Me) {
      return [
        [ee[0] + .5 + .55 * Me[0], ee[1] + .5 + .55 * Me[1], ee[2] + .5 + .55 * Me[2]],
        [0 === Me[0] ? .4 : .02, 0 === Me[1] ? .4 : .02, 0 === Me[2] ? .4 : .02]
      ]
    }
    class qm {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ee, Me, Pe, Be) {
        const fe = [],
          Ee = new Set;
        for (const ge of Me) {
          var Ne, Qe, Fe;
          const {
            box: Me
          } = ge;
          if ("reactor" !== ge.kind || ge.level <= 0 || (Me.ctrl[0] - Pe[0]) ** 2 + (Me.ctrl[1] - Pe[1]) ** 2 + (Me.ctrl[2] - Pe[2]) ** 2 > 576) continue;
          const Ue = Wm(Me);
          Ee.add(Ue);
          let Ke = this.spots.get(Ue);
          if ((!Ke || Be - Ke.at > 3e3) && (Ke = {
              at: Be,
              spots: Ym(ee, Me),
              glass: Tm(ee, Me)
            }, this.spots.set(Ue, Ke)), 0 === Ke.spots.length && 0 === Ke.glass.length) continue;
          const ke = this.sparking.find((ee => ee.key === Ue));
          fe.push({
            key: Ue,
            level: ge.level,
            spots: Ke.spots,
            glass: Ke.glass,
            budget: null !== (Ne = null === ke || void 0 === ke ? void 0 : ke.budget) && void 0 !== Ne ? Ne : 0,
            cursor: null !== (Qe = null === ke || void 0 === ke ? void 0 : ke.cursor) && void 0 !== Qe ? Qe : 0,
            glassBudget: null !== (Fe = null === ke || void 0 === ke ? void 0 : ke.glassBudget) && void 0 !== Fe ? Fe : 0
          })
        }
        for (const ge of this.spots.keys()) Ee.has(ge) || this.spots.delete(ge);
        this.sparking = fe
      }
      emit(ee, Me, Pe) {
        var Be;
        if (0 === this.sparking.length || !ee.particlesEnabled() || Pe === this.lastFrame) return;
        this.lastFrame = Pe;
        let fe = 0,
          Ee = 0;
        for (const de of this.sparking) fe += Lm(de), Ee += Cm(de);
        const Ne = fe > 8 ? 8 / fe : 1,
          Qe = Ee > 6 ? 6 / Ee : 1;
        let Fe, ge = null,
          Ue = null;
        for (const de of this.sparking) de.budget = Math.min(de.budget + Lm(de) * Ne * Me, 2), de.budget >= 1 && (!ge || de.budget > ge.budget) && (ge = de), de.glassBudget = Math.min(de.glassBudget + Cm(de) * Qe * Me, 2), de.glassBudget >= 1 && (!Ue || de.glassBudget > Ue.glassBudget) && (Ue = de);
        if (ge) ge.budget--, Fe = ge.spots[ge.cursor++ % ge.spots.length];
        else {
          if (!Ue) return;
          Ue.glassBudget--, Fe = Ue.glass[Math.floor(Math.random() * Ue.glass.length)]
        }
        const [Ke, ke] = Fe, ie = null !== (Be = this.emitter) && void 0 !== Be ? Be : this.create(ee, Ke, ke);
        ie.moveTo(Ke, ke), ie.emit(Vm.count)
      }
      dispose() {
        var ee;
        null === (ee = this.emitter) || void 0 === ee || ee.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ee, Me, Pe) {
        const Be = Math.ceil(14 * Vm.count * Vm.life[1]) + Vm.count;
        return this.emitter = ee.createParticles(Xm(Vm, Be), {
          pos: Me,
          half: Pe
        }), this.emitter
      }
    }
    const zm = [2, 3.2],
      pm = 1 / 3,
      cm = 1 / .6,
      jm = {
        texture: wm,
        TK: Math.ceil(18 * zm[1]) + 4,
        minLifeTime: zm[0] / cm,
        maxLifeTime: zm[1] / cm,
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
        blendMode: aQ.g.Standard
      };
    class sm {
      constructor(ee) {
        this.plans = ee, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new qm, this.frame = 0, this.outline = new Sm(ee)
      }
      onAfterRender(ee, Me, Pe) {
        const Be = performance.now(),
          fe = 0 === this.lastMs ? 0 : Math.min(Be - this.lastMs, 250) / 1e3;
        if (this.lastMs = Be, this.outline.fade(ee, Be), this.puff(ee, fe, Pe), this.sparks.emit(ee, fe, this.frame++), Be - this.lastCheckMs < 150) return;
        this.lastCheckMs = Be;
        const Ee = this.plans.all().filter((ee => ee.formed && hm(ee.box.ctrl, Pe) <= 4096));
        this.plumes = Ee.filter((ee => "reactor" === ee.kind && ee.level > 0)).map((ee => ({
          box: ee.box,
          level: ee.level
        }))), this.updateHums(ee, Me, Ee, Pe), this.sparks.update(ee, Ee, Pe, Be), this.chimeFormed(ee, Me, Ee, Be)
      }
      dispose(ee) {
        var Me;
        this.outline.dispose(ee), null === (Me = this.steam) || void 0 === Me || Me.dispose(), this.steam = null, this.sparks.dispose();
        for (const Pe of this.hums.values()) Pe.stop();
        this.hums.clear()
      }
      chimeFormed(ee, Me, Pe, Be) {
        const fe = this.outline.check(ee, Pe, Be);
        fe && ee.playSound(Me, "exp_levelup", .6, 1, {
          bE: [fe.box.ctrl[0] + .5, fe.box.ctrl[1], fe.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ee, Me, Pe) {
        const Be = this.plumes;
        if (0 === Be.length || !ee.particlesEnabled()) return void(this.plumeBudget = 0);
        const fe = Be.reduce(((ee, Me) => ee + 3 * Me.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + fe * Me, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Ee = this.plumeCursor % (fe / 3);
        this.plumeCursor++;
        let Ne = Be[0];
        for (const Ke of Be) {
          if (Ee < Ke.level) {
            Ne = Ke;
            break
          }
          Ee -= Ke.level
        }
        const {
          lo: Qe,
          hi: Fe
        } = vF(Ne.box);
        if (function(ee, Me, Pe) {
            const Be = Math.max(ee[0] - Pe[0], 0, Pe[0] - Me[0]),
              fe = Math.max(ee[2] - Pe[2], 0, Pe[2] - Me[2]);
            return Math.hypot(Be, Pe[1] - Me[1], fe)
          }(Qe, Fe, Pe) < 6 && Math.random() > pm) return;
        const ge = [(Qe[0] + Fe[0]) / 2, Fe[1] + .05, (Qe[2] + Fe[2]) / 2],
          Ue = [(Fe[0] - Qe[0]) / 2 - .5, .05, (Fe[2] - Qe[2]) / 2 - .5];
        this.steam ??= ee.createParticles(jm, {
          pos: ge,
          half: Ue
        }), this.steam.moveTo(ge, Ue), this.steam.emit(1)
      }
      updateHums(ee, Me, Pe, Be) {
        const fe = new Map;
        for (const Ne of Pe) "reactor" === Ne.kind && Ne.level > 0 && hm(Ne.box.ctrl, Be) <= 576 && fe.set(`${Ee=Ne.box.ctrl,`${Ee[0]},${Ee[1]},${Ee[2]}`}:${Ne.level}`, Ne);
        var Ee;
        for (const [Ne, Qe] of this.hums) fe.has(Ne) || (Qe.stop(), this.hums.delete(Ne));
        for (const [Ne, Qe] of fe) {
          if (this.hums.has(Ne)) continue;
          const {
            lo: Pe,
            hi: Be
          } = vF(Qe.box), fe = [(Pe[0] + Be[0]) / 2, Pe[1], (Pe[2] + Be[2]) / 2], Ee = ee.playSound(Me, "rocketEngineLoop", .08 + .06 * Qe.level, .55, {
            bE: fe,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Ee && this.hums.set(Ne, Ee)
        }
      }
    }

    function hm(ee, Me) {
      return (ee[0] - Me[0]) ** 2 + (ee[1] - Me[1]) ** 2 + (ee[2] - Me[2]) ** 2
    }
    class tm {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      WO(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Be = [ee.baf2BombAt[0], ee.baf2BombAt[1], ee.baf2BombAt[2]],
          fe = ee.baf2BombR;
        if (ee.baf2BombBoom) {
          const ee = Math.hypot(Me[0] - Be[0], Me[1] - Be[1], Me[2] - Be[2]);
          this.cU({
            fuse: null,
            blast: {
              at: Be,
              r: fe,
              receivedAt: Pe,
              distance: ee,
              flash: ee <= 3 * fe
            }
          })
        } else this.cU({
          ...this.snapshot,
          fuse: ee.baf2BombMs > 0 ? {
            at: Be,
            r: fe,
            endsAt: Pe + ee.baf2BombMs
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
      cU(ee) {
        this.snapshot = ee;
        for (const Me of this.listeners) Me()
      }
    }
    const eO = (0, Be.memo)((function(ee) {
      var Me;
      let {
        store: Pe
      } = ee;
      const {
        t: fe
      } = (0, vf.A)(), [Ee, Ne] = (0, Be.useState)((() => Pe.get())), [Qe, Fe] = (0, Be.useState)((() => performance.now()));
      (0, Be.useEffect)((() => (Ne(Pe.get()), Pe.subscribe((() => {
        Ne(Pe.get()), Fe(performance.now())
      })))), [Pe]);
      const {
        fuse: ge,
        blast: Ue
      } = Ee;
      (0, Be.useEffect)((() => {
        if (!ge) return;
        const ee = setInterval((() => {
          Fe(performance.now())
        }), 250);
        return () => {
          clearInterval(ee)
        }
      }), [ge]);
      const [Ke, ke] = (0, Be.useState)(null);
      (0, zi.f)(Ke);
      const [ie, de] = (0, Be.useState)(!1);
      (0, Be.useEffect)((() => {
        if (null === Ue || void 0 === Ue || !Ue.flash) return;
        de(!0);
        const ee = setTimeout((() => {
          de(!1)
        }), 2500);
        return () => {
          clearTimeout(ee)
        }
      }), [Ue]);
      const me = ge ? function(ee, Me) {
        return ee.endsAt <= Me ? 0 : Math.ceil((ee.endsAt - Me) / 1e3)
      }(ge, Qe) : 0;
      return (0, ZE.jsxs)(ZE.Fragment, {
        children: [me > 0 && (0, ZE.jsx)("div", {
          ref: ke,
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: fe("buildAFactory2Game:bombCountdown", {
            amount: String(me),
            radius: String(null !== (Me = null === ge || void 0 === ge ? void 0 : ge.r) && void 0 !== Me ? Me : 0)
          })
        }), ie && (0, ZE.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function MO(ee) {
      const Me = Math.min(4, Math.max(1, ee / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ee / 4)),
        capSpread: Math.min(5 * ee / 8, 24 * Me),
        capThick: 6 * Me,
        stemHalfWidth: 3 * Me,
        puffScale: Me
      }
    }
    class PO {
      constructor() {
        this.Gg = !1
      }
      hold(ee) {
        ee.getCameraFar() < 1e3 && (ee.setCameraFar(1e3), this.Gg = !0)
      }
      release(ee) {
        this.Gg && (this.Gg = !1, ee.setCameraFar(null))
      }
    }
    const BO = 1 / .6,
      fO = [.2, .1, .2],
      EO = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      NO = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: aQ.g.Standard,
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
      QO = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: aQ.g.Standard,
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
      FO = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: aQ.g.Standard,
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
      gO = {
        texture: wm,
        TK: Math.ceil(120) + 4,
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
        blendMode: aQ.g.Add
      };
    class UO {
      constructor(ee) {
        this.store = ee, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new PO, this.timers = []
      }
      onAfterRender(ee, Me) {
        const Pe = performance.now(),
          Be = 0 === this.lastMs ? 0 : Math.min(Pe - this.lastMs, 250) / 1e3;
        this.lastMs = Pe;
        const {
          fuse: fe,
          blast: Ee
        } = this.store.get();
        null !== Ee && Ee !== this.shownBlast && (this.shownBlast = Ee, this.startBlast(ee, Me, Ee, Pe));
        const Ne = ee.particlesEnabled();
        null !== fe && fe.endsAt > Pe && Ne ? this.emitBeacon(ee, fe, Be, Pe) : this.beaconBudget = 0, null !== this.cloud && (Pe - this.cloud.startMs > 33e3 ? this.disposeCloud(ee) : (this.far.hold(ee), Ne && this.emitCloud(ee, Be, Pe)))
      }
      dispose(ee) {
        var Me;
        null === (Me = this.beacon) || void 0 === Me || Me.dispose(), this.beacon = null, this.disposeCloud(ee);
        for (const Pe of this.timers) clearTimeout(Pe);
        this.timers.length = 0
      }
      emitBeacon(ee, Me, Pe, Be) {
        const fe = Me.endsAt - Be < 5e3 ? 350 : 1e3,
          Ee = .5 + .5 * Math.sin(2 * Math.PI * Be / fe);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Ee * Pe, 4), this.beaconBudget < 1) return;
        const Ne = Math.floor(this.beaconBudget);
        this.beaconBudget -= Ne;
        const [Qe, Fe, ge] = Me.at, Ue = [Qe + .5, Fe + 1.1, ge + .5];
        this.beacon ??= ee.createParticles(gO, {
          pos: Ue,
          half: fO
        }), this.beacon.moveTo(Ue), this.beacon.emit(Ne)
      }
      startBlast(ee, Me, Pe, Be) {
        var fe;
        null === (fe = this.beacon) || void 0 === fe || fe.dispose(), this.beacon = null, this.disposeCloud(ee);
        const Ee = (0, nQ.isMobile)() ? .5 : 1;
        this.streams = [NO, QO, FO].map((ee => {
          const Me = Math.round(ee.count * Ee);
          return {
            spec: ee,
            particles: null,
            rate: Me / ((ee.toMs - ee.fromMs) / 1e3),
            budget: 0,
            left: Me
          }
        })), this.cloud = {
          blast: Pe,
          startMs: Be
        };
        const Ne = Math.max(.25, 1 - Pe.distance / (6 * Pe.r)),
          Qe = Pe.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Pe, Be, fe] of EO) kO(ee, Me, Pe, Ne * Be, fe)
        }), Qe))
      }
      emitCloud(ee, Me, Pe) {
        const {
          blast: Be,
          startMs: fe
        } = this.cloud, Ee = Pe - fe, [Ne, Qe, Fe] = Be.at, ge = MO(Be.r);
        for (const Ue of this.streams) {
          const {
            spec: Pe
          } = Ue;
          if (Ue.left <= 0 || Ee < Pe.fromMs) continue;
          Ue.budget += Ue.rate * Me;
          const fe = Math.min(Math.floor(Ue.budget), Ue.left);
          if (fe < 1) continue;
          Ue.budget -= fe, Ue.left -= fe;
          const Ke = Ue.particles ??= this.createStream(ee, Pe, Be);
          if (Pe === NO) {
            const ee = ge.stemHalfWidth;
            Ke.moveTo([Ne, Qe + 1, Fe], [ee, 1, ee])
          } else if (Pe === QO) {
            const ee = ge.capSpread * Math.min(1, (Ee - Pe.fromMs) / 3e3),
              Me = Math.sqrt(Math.random()),
              Be = 2 * Math.random() * Math.PI,
              fe = Math.cos(Be) * Me,
              Ue = Math.sin(Be) * Me,
              ke = Ne + fe * ee,
              ie = Fe + Ue * ee,
              de = ge.capThick,
              me = Qe + ge.capHeight + de * (1 - Me * Me) * 2;
            Ke.setDirections([.7 * fe, .05, .7 * Ue], [fe, .2, Ue]), Ke.moveTo([ke, me, ie], [de, de, de])
          } else {
            this.ringAngle += 2.39996;
            const ee = Math.cos(this.ringAngle),
              Me = Math.sin(this.ringAngle);
            Ke.setDirections([ee, .05, Me], [ee, .1, Me]), Ke.moveTo([Ne + 2 * ee, Qe + .5, Fe + 2 * Me], [0, .5, 0])
          }
          Ke.emit(fe)
        }
      }
      createStream(ee, Me, Pe) {
        const {
          r: Be
        } = Pe, fe = Math.max(Me.life[0], Be / 25), Ee = Me === FO ? [.9 * fe, fe] : Me.life, Ne = MO(Be), Qe = Me === FO ? 1 : Ne.puffScale, Fe = {
          texture: wm,
          TK: Me.count + 4,
          minLifeTime: Ee[0] / BO,
          maxLifeTime: Ee[1] / BO,
          minSize: Me.size[0] * Qe,
          maxSize: Me.size[1] * Qe,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, Me.gravity * BO * BO, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: Me.from[0],
            maxColor: Me.from[1]
          }, {
            timeFraction: .6,
            minColor: KO(Me.from[0], Me.to[0]),
            maxColor: KO(Me.from[1], Me.to[1])
          }, {
            timeFraction: 1,
            minColor: Me.to[0],
            maxColor: Me.to[1]
          }],
          blendMode: Me.blend
        };
        if (Me === NO) {
          const ee = Ne.capHeight / ((Ee[0] + Ee[1]) / 2);
          Fe.minEmitPower = .9 * ee * BO, Fe.maxEmitPower = 1.05 * ee * BO, Fe.dir1 = [-.1, 1, -.1], Fe.dir2 = [.1, 1, .1]
        } else Me === QO ? (Fe.minEmitPower = 1.2, Fe.maxEmitPower = 2, Fe.dir1 = [-1, .05, -1], Fe.dir2 = [1, .2, 1]) : (Fe.minEmitPower = 39.583333333333336, Fe.maxEmitPower = 41.66666666666667, Fe.dir1 = [1, 0, 0], Fe.dir2 = [1, 0, 0]);
        return ee.createParticles(Fe, {
          pos: Pe.at
        })
      }
      disposeCloud(ee) {
        for (const Pe of this.streams) {
          var Me;
          null === (Me = Pe.particles) || void 0 === Me || Me.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ee)
      }
    }

    function KO(ee, Me) {
      return [(ee[0] + Me[0]) / 2, (ee[1] + Me[1]) / 2, (ee[2] + Me[2]) / 2, .75 * ee[3]]
    }

    function kO(ee, Me, Pe, Be, fe) {
      try {
        ee.playSound(Me, Pe, Be, fe)
      } catch (Ee) {
        console.error(Ee)
      }
    }
    const iO = {
        TK: 720,
        perS: 100
      },
      dO = {
        TK: 320,
        perS: 44
      };
    class mO {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ee, Me) {
        this.zone = {
          centre: [...ee.centre],
          r: ee.r,
          band: ee.band ? [ee.band[0], ee.band[1]] : void 0
        }, this.endsAt = Me
      }
      stop() {
        this.zone = null
      }
      WO(ee, Me) {
        const {
          baf2FalloutMs: Pe,
          baf2FalloutAt: Be,
          baf2FalloutR: fe,
          baf2FalloutY: Ee
        } = ee;
        Pe > 0 && Be && void 0 !== fe ? this.start({
          centre: Be,
          r: fe,
          band: Ee
        }, Me + Pe) : this.stop()
      }
      perS(ee, Me, Pe) {
        const Be = this.zone;
        if (!Be) return 0;
        const fe = this.endsAt - ee;
        return fe <= 0 ? (this.zone = null, 0) : Be.band && (Me[1] < Be.band[0] || Me[1] > Be.band[1]) || Math.hypot(Me[0] - Be.centre[0], Me[2] - Be.centre[2]) > Be.r ? 0 : Pe.perS * Math.min(1, fe / 5e3)
      }
    }
    const OO = [5, 7],
      RO = [24, 8, 24],
      uO = .5,
      ZO = 1 / .6,
      SO = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class rO {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nQ.isMobile)();
        this.state = new mO, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ee) {
          return ee ? dO : iO
        }(ee)
      }
      startFallout(ee, Me) {
        this.state.start(ee, Me)
      }
      stopFallout() {
        this.state.stop()
      }
      WO(ee) {
        this.state.WO(ee, performance.now())
      }
      onAfterRender(ee, Me) {
        var Pe;
        const Be = performance.now(),
          fe = 0 === this.lastMs ? 0 : Math.min(Be - this.lastMs, 250) / 1e3;
        this.lastMs = Be;
        const Ee = this.state.perS(Be, Me, this.tier);
        if (Ee <= 0 || !ee.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Ee * fe, Ee / 4);
        const Ne = Math.floor(this.budget);
        if (Ne < 1) return;
        this.budget -= Ne;
        const Qe = this.at;
        Qe[0] = Me[0], Qe[1] = Me[1] + 12, Qe[2] = Me[2];
        const Fe = null !== (Pe = this.systems) && void 0 !== Pe ? Pe : this.create(ee, Qe),
          ge = this.amounts;
        ge[0] = 0, ge[1] = 0;
        for (let Ue = 0; Ue < Ne; Ue++) ge[Math.random() < .3 ? 1 : 0]++;
        for (let Ue = 0; Ue < Fe.length; Ue++) ge[Ue] > 0 && (Fe[Ue].moveTo(Qe, RO), Fe[Ue].emit(ge[Ue]))
      }
      dispose() {
        for (const Me of null !== (ee = this.systems) && void 0 !== ee ? ee : []) {
          var ee;
          Me.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ee, Me) {
        return this.systems = SO.map((Pe => {
          let {
            rgba: [Be, fe, Ee, Ne],
            share: Qe
          } = Pe;
          const Fe = {
            texture: "square_particle",
            TK: Math.ceil(this.tier.TK * Qe),
            minLifeTime: OO[0] / ZO,
            maxLifeTime: OO[1] / ZO,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [uO, -1, uO],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Be, fe, Ee, 0]
            }, {
              timeFraction: .15,
              minColor: [Be, fe, Ee, Ne]
            }, {
              timeFraction: .8,
              minColor: [Be, fe, Ee, Ne]
            }, {
              timeFraction: 1,
              minColor: [Be, fe, Ee, 0]
            }],
            blendMode: aQ.g.Standard
          };
          return ee.createParticles(Fe, {
            pos: Me,
            half: RO
          })
        })), this.systems
      }
    }
    const IO = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function DO(ee) {
      const Me = /\|rot(\d)/.exec(ee);
      return IO[Me ? Number(Me[1]) : 1]
    }
    var bO = Pe(663),
      vO = Pe(41012);
    const nO = new Set(bO.p);

    function AO(ee) {
      if (-2 !== ee.count) return null;
      const Me = xe(ee.item);
      return null !== Me && nO.has(Me) ? Me : null
    }

    function aO(ee) {
      const {
        width: Me,
        height: Pe
      } = (0, vO.e)(ee).hitBoxDimensions;
      return .55 / Math.max(Me, Pe)
    }

    function oO(ee, Me, Pe) {
      if (!Pe) return !1;
      const Be = ee[0] + .5 - Me[0],
        fe = ee[1] + .5 - Me[1],
        Ee = ee[2] + .5 - Me[2];
      return Be * Be + fe * fe + Ee * Ee <= 576
    }

    function wO(ee, Me) {
      return Math.atan2(ee[0], ee[2]) + Math.PI + Me
    }

    function JO(ee, Me) {
      const Pe = 2 * Math.PI;
      return (ee + Pe * Me / 1e4) % Pe
    }
    class XO {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ee, this.now = Me, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ee.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ee, Me) {
        if (0 === this.farms.size) return;
        const Pe = this.now(),
          Be = Number.isNaN(this.frameMs) ? 0 : Math.min(Pe - this.frameMs, 100);
        this.frameMs = Pe, Pe - this.checkedMs >= 1e3 && (this.checkedMs = Pe, this.check(ee, Me));
        for (const fe of this.farms.values()) fe.shown && fe.running && null !== fe.model && Be > 0 && (fe.spin = JO(fe.spin, Be), fe.model.setPose(fe.feet, wO(fe.front, fe.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ee of this.farms.values()) this.drop(ee);
        this.farms.clear()
      }
      sync() {
        const ee = new Set;
        for (const Me of this.labels.list()) {
          const Pe = AO(Me);
          if (null === Pe) continue;
          ee.add(Me.key);
          const Be = this.farms.get(Me.key);
          if ((null === Be || void 0 === Be ? void 0 : Be.mob) === Pe) continue;
          Be && this.drop(Be);
          const [fe, Ee, Ne] = Me.pos;
          this.farms.set(Me.key, {
            pos: Me.pos,
            feet: [fe + .5, Ee + 1, Ne + .5],
            mob: Pe,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [Me, Pe] of this.farms) ee.has(Me) || (this.drop(Pe), this.farms.delete(Me));
        this.checkedMs = -1 / 0
      }
      check(ee, Me) {
        for (const Pe of this.farms.values()) {
          const [Be, fe, Ee] = Pe.pos, Ne = Gd(ee, Pe.pos);
          null !== Ne && wP(Ne) === Ge && oO(Pe.pos, Me, "Air" === Gd(ee, [Be, fe + 1, Ee])) ? (Pe.running = Ne.endsWith("|Running"), Pe.front = DO(Ne), null === Pe.model && (Pe.model = ee.createMobModel(Pe.mob, aO(Pe.mob)), null === Pe.model) || (Pe.model.setPose(Pe.feet, wO(Pe.front, Pe.spin)), Pe.shown || (Pe.model.setVisible(!0), Pe.shown = !0))) : (Pe.shown && null !== Pe.model && Pe.model.setVisible(!1), Pe.shown = !1)
        }
      }
      drop(ee) {
        var Me;
        null === (Me = ee.model) || void 0 === Me || Me.dispose(), ee.model = null, ee.shown = !1
      }
    }
    class lO {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ee) {
        var Me;
        this.island = ee.baf2ColIsland, this.islandSite = (Me = ee.baf2ColSite) && 8 === Me.length ? {
          spawnXZ: [Me[0], Me[1]],
          coreXZ: [Me[2], Me[3]],
          minXZ: [Me[4], Me[5]],
          maxXZ: [Me[6], Me[7]]
        } : null, this.views = ee.baf2ColList.map((ee => ({
          entry: ff(ee)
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
        var Me;
        return null === (Me = this.views.find((Me => {
          let {
            entry: Pe
          } = Me;
          return Pe.focus[0] === ee[0] && Pe.focus[1] === ee[1] + 1 && Pe.focus[2] === ee[2]
        }))) || void 0 === Me ? void 0 : Me.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ee, Me) {
        return XF(this.entries(), ee, Me)
      }
      lookSource() {
        return {
          handles: ee => kB(ee) >= 0 || iB(ee),
          line: (ee, Me) => this.lookLine(ee, Me),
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
    const GO = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ee => ee / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ee => [ee, ee + 1, ee + 2, ee, ee + 2, ee + 3]))
    };

    function VO(ee, Me, Pe, Be, fe, Ee, Ne) {
      let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Fe = Math.cos(Qe),
        ge = Math.sin(Qe),
        Ue = ee.positions.length / 3,
        {
          positions: Ke,
          indices: ke
        } = GO;
      for (let ie = 0; ie < Ke.length; ie += 3) {
        const Qe = Ke[ie] * fe,
          Ue = Ke[ie + 2] * Ne;
        ee.positions.push(Me + Qe * Fe + Ue * ge, Pe + Ke[ie + 1] * Ee, Be - Qe * ge + Ue * Fe)
      }
      for (const ie of ke) ee.indices.push(Ue + ie)
    }

    function yO(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return Me < 1 ? {
        rgb: ee,
        alpha: Me
      } : {
        rgb: ee,
        alpha: 1,
        opaque: !0
      }
    }
    class LO {
      constructor(ee, Me) {
        this.style = ee, this.perSource = Me, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ee) {
        this.sources = ee, 0 === ee.length && (this.budget = 0)
      }
      IK(ee, Me, Pe) {
        const Be = this.sources.length;
        if (0 !== Be) {
          var fe, Ee;
          this.budget = Math.min(this.budget + (fe = Be, Ee = this.perSource, Math.min(fe * Ee, pF) * Me), 2);
          for (let Me = 0; Me < Be && this.budget >= 1; Me++) {
            const Me = this.sources[this.cursor % Be];
            this.cursor = (this.cursor + 1) % Be;
            if (!(Math.max(Math.abs(Me.x - Pe[0]), Math.abs(Me.y - Pe[1]), Math.abs(Me.z - Pe[2])) > 32)) return this.puff(ee, Me), void this.budget--
          }
        }
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.dispose(), this.particles = null, this.sources = []
      }
      puff(ee, Me) {
        let {
          x: Pe,
          y: Be,
          z: fe,
          h: Ee,
          faces: Ne
        } = Me;
        const Qe = function(ee, Me, Pe, Be, fe) {
            const [Ee, Ne, Qe] = fe[Math.floor(Math.random() * fe.length)], Fe = .04, ge = (ee, Me, Pe) => ee > 0 ? Me + Pe + Fe : ee < 0 ? Me - Fe : Me + .1, Ue = (ee, Me, Pe) => ee > 0 ? Me + Pe + Fe : ee < 0 ? Me - Fe : Me + Pe - .1, Ke = [ge(Ee, ee, 1), ge(Ne, Me, Be), ge(Qe, Pe, 1)], ke = [Ue(Ee, ee, 1), Ue(Ne, Me, Be), Ue(Qe, Pe, 1)];
            return {
              pos: [(Ke[0] + ke[0]) / 2, (Ke[1] + ke[1]) / 2, (Ke[2] + ke[2]) / 2],
              half: [(ke[0] - Ke[0]) / 2, (ke[1] - Ke[1]) / 2, (ke[2] - Ke[2]) / 2],
              out: [Ee, Ne, Qe]
            }
          }(Pe, Be, fe, Ee, Ne),
          {
            style: Fe
          } = this,
          ge = this.particles ??= ee.createParticles(Xm(Fe, Math.ceil(Fe.count * pF * Fe.life[1]) + 4), Qe);
        ge.moveTo(Qe.pos, Qe.half);
        const [Ue, Ke, ke] = Qe.out, ie = Fe.spread;
        ge.setDirections([Ue - ie, .6 + Ke, ke - ie], [Ue + ie, 1 + Ke, ke + ie]), ge.emit(Fe.count)
      }
    }
    const CO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class WO {
      constructor() {
        this.green = new LO(jF.green, qF), this.pink = new LO(jF.pink, zF), this.colliders = [], this.lastMs = 0
      }
      setSources(ee) {
        this.colliders = ee;
        const Me = [],
          Pe = [];
        for (const Be of ee) {
          const [ee, fe, Ee] = Be.focus;
          Me.push({
            x: ee,
            y: fe - 1,
            z: Ee,
            h: 2,
            faces: CO
          });
          for (let Me = 0; Me < 4; Me++) {
            if (!Be.live[Me]) continue;
            const [ee, fe, Ee] = OB(Be.focus, Me, NB.LASER_D), [Ne, , Qe] = mB[Me], Fe = CO.filter((ee => ee[0] !== Ne || ee[2] !== Qe || 0 !== ee[1]));
            Pe.push({
              x: ee,
              y: fe,
              z: Ee,
              h: 1,
              faces: Fe
            })
          }
        }
        this.green.setSources(Me), this.pink.setSources(Pe)
      }
      onAfterRender(ee) {
        const Me = performance.now(),
          Pe = 0 === this.lastMs ? 0 : Math.min(Me - this.lastMs, 250) / 1e3;
        if (this.lastMs = Me, 0 === this.colliders.length || !ee.particlesEnabled()) return;
        const Be = ee.getCameraPosition();
        this.green.IK(ee, Pe, Be), this.pink.IK(ee, Pe, Be)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const YO = 1.04,
      TO = yO([1, 120 / 255, 220 / 255]),
      xO = yO([1, .25, .25], .35);
    class HO {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new WO
      }
      onAfterRender(ee) {
        this.store.version() !== this.builtVersion && this.rebuild(ee);
        const Me = performance.now();
        for (const Pe of this.beams) {
          const Be = 1 + .35 * Math.sin(Me / 700 * Math.PI * 2 + Pe.phase);
          ee.setGameMesh(Pe.mesh, {
            scale: [Pe.alongX ? 1 : Be, Be, Pe.alongX ? Be : 1]
          })
        }
        this.glow.onAfterRender(ee)
      }
      dispose(ee) {
        this.clear(ee), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ee) {
        this.clear(ee), this.builtVersion = this.store.version();
        const Me = [];
        for (const {
            entry: Pe
          }
          of this.store.colliders()) Pe.on && Pe.live.some(Boolean) && (this.addBeams(ee, Pe), Me.push(Pe)), Pe.blockers.length > 0 && this.addMarkers(ee, Pe);
        this.glow.setSources(Me)
      }
      addBeams(ee, Me) {
        const [Pe, Be, fe] = Me.focus, Ee = HF - .25, Ne = (.25 + HF) / 2;
        for (let Qe = 0; Qe < 4; Qe++) {
          if (!Me.live[Qe]) continue;
          const [Fe, , ge] = mB[Qe], Ue = 0 !== Fe, Ke = {
            positions: [],
            indices: []
          };
          VO(Ke, 0, 0, 0, Ue ? Ee : .2, .2, Ue ? .2 : Ee);
          const ke = [Pe + .5 + Fe * Ne, Be + .5, fe + .5 + ge * Ne],
            ie = ee.createGameMesh(Ke, TO, ke);
          this.meshes.push(ie), this.beams.push({
            mesh: ie,
            alongX: Ue,
            phase: Qe * Math.PI / 2
          })
        }
      }
      addMarkers(ee, Me) {
        const Pe = Me.blockers[0],
          Be = {
            positions: [],
            indices: []
          };
        for (const [fe, Ee, Ne] of Me.blockers) VO(Be, fe - Pe[0] + .5, Ee - Pe[1] + .5, Ne - Pe[2] + .5, YO, YO, YO);
        this.meshes.push(ee.createGameMesh(Be, xO, Pe))
      }
      clear(ee) {
        for (const Me of this.meshes) ee.disposeGameMesh(Me);
        this.meshes = [], this.beams = []
      }
    }
    const qO = [.56, .83, 1],
      zO = [1, .73, .08],
      pO = [1, .25, .25],
      cO = [.85, .85, .85],
      jO = [.3, .45, .6];

    function sO(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Ne = fe / 2,
        Qe = fe + Ee;
      for (const Fe of [-Ne, Ne])
        for (const fe of [-Ne, Ne]) VO(ee, Me, Pe + Fe, Be + fe, Qe, Ee, Ee), VO(ee, Me + Fe, Pe, Be + fe, Ee, Qe, Ee), VO(ee, Me + Fe, Pe + fe, Be, Ee, Ee, Qe)
    }

    function hO(ee) {
      return Me => ee.isBlockInLoadedChunk(Me[0], Me[1], Me[2]) && 0 === ee.getBlockId(Me[0], Me[1], Me[2])
    }

    function tO(ee) {
      return ee.map((ee => {
        let {
          free: Me,
          blocked: Pe,
          gaps: Be,
          supports: fe
        } = ee;
        return `${Me.join(";")}|${Pe.join(";")}|${Be.join(";")}|${fe.join(";")}`
      })).join("/")
    }

    function eR(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Ee = Me[0],
        Ne = {
          positions: [],
          indices: []
        };
      for (const [Qe, Fe, ge] of Me) sO(Ne, Qe - Ee[0] + .5, Fe - Ee[1] + .5, ge - Ee[2] + .5, Be, fe);
      return ee.createGameMesh(Ne, Pe, Ee)
    }
    class MR {
      constructor(ee) {
        this.store = ee, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ee, Me, Pe) {
        var Be;
        const fe = null === (Be = ee.Pfe(Me)) || void 0 === Be ? void 0 : Be.name;
        if (fe !== FB && fe !== QB) return void("" !== this.shownKey && this.show(ee, "", []));
        const Ee = performance.now();
        if (Ee - this.lastCheckMs >= 200 && (this.lastCheckMs = Ee, fe === FB ? this.check(ee, Pe) : this.preview(ee, Pe)), this.pulses.length > 0) {
          const Me = 1 + .12 * Math.sin(Ee / 1e3 * 1.25 * Math.PI * 2),
            Pe = [Me, Me, Me];
          for (const Be of this.pulses) ee.setGameMesh(Be, {
            scale: Pe
          })
        }
      }
      dispose(ee) {
        this.clear(ee), this.shownKey = ""
      }
      check(ee, Me) {
        const Pe = hO(ee),
          Be = [];
        for (const {
            entry: Ee
          }
          of this.store.colliders()) {
          Ee.focus.every(((ee, Pe) => Math.abs(ee + .5 - Me[Pe]) <= NB.GHOST_REACH)) && Be.push(xF(Ee, Pe))
        }
        const fe = tO(Be);
        fe !== this.shownKey && this.show(ee, fe, Be)
      }
      preview(ee, Me) {
        const Pe = ee.getTargetedBlock(),
          Be = Pe ? [Pe.mO[0], Pe.mO[1], Pe.mO[2]] : null,
          fe = null !== Be && Be.every(((ee, Pe) => Math.abs(ee + .5 - Me[Pe]) <= 8)),
          Ee = this.store.site(),
          Ne = fe && Ee ? function(ee, Me, Pe) {
            const Be = dB(ee);
            if (!Be.every(Me)) return null;
            const fe = ZB(ee, Pe);
            return {
              column: Be,
              spots: xF({
                focus: Be[1],
                lasers: [!1, !1, !1, !1],
                open: fe,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, Me),
              fits: fe.filter(Boolean).length >= NB.MIN_SPOTS
            }
          }(Be, hO(ee), Ee) : null,
          Qe = Ne ? [Ne.spots] : [],
          Fe = Ne ? `preview ${Be.join(",")}|${Ne.fits}|${tO(Qe)}` : "";
        var ge, Ue;
        Fe !== this.shownKey && this.show(ee, Fe, Qe, null !== (ge = null === Ne || void 0 === Ne ? void 0 : Ne.column) && void 0 !== ge ? ge : [], null === (Ue = null === Ne || void 0 === Ne ? void 0 : Ne.fits) || void 0 === Ue || Ue)
      }
      show(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          fe = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ee), this.shownKey = Me, Be.length > 0 && this.meshes.push(eR(ee, Be, yO(fe ? cO : pO)));
        for (const {
            free: Ee,
            blocked: Ne,
            gaps: Qe,
            supports: Fe
          }
          of Pe) {
          for (const [Me, Pe, Be] of Ee) {
            const fe = {
              positions: [],
              indices: []
            };
            sO(fe, 0, 0, 0);
            const Ee = ee.createGameMesh(fe, yO(qO), [Me + .5, Pe + .5, Be + .5]);
            this.meshes.push(Ee), this.pulses.push(Ee)
          }
          Ne.length > 0 && this.meshes.push(eR(ee, Ne, yO(zO))), Qe.length > 0 && this.meshes.push(eR(ee, Qe, yO(pO), 1.06, .07)), Fe.length > 0 && this.meshes.push(eR(ee, Fe, yO(jO)))
        }
      }
      clear(ee) {
        for (const Me of this.meshes) ee.disposeGameMesh(Me);
        this.meshes = [], this.pulses = []
      }
    }
    class PR {
      constructor() {
        this.stored = new Map, this.Gg = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ee) {
        if (!ee.baf2TermOpen) return !1;
        ee.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [Me, Pe] of ee.baf2TermItems) Pe > 0 ? this.stored.set(Me, Pe) : this.stored.delete(Me);
        if (ee.baf2TermHeld && (this.Gg = new Map(ee.baf2TermHeld)), this.pending = this.pending.filter((Me => Me.seq > ee.baf2TermAcked)), this.silos = ee.baf2TermSilos, this.readOnly = ee.baf2TermReadOnly, this.pocket = !0 === ee.baf2TermPocket, ee.baf2TermReset) this.resort();
        else {
          const ee = new Set(this.order);
          for (const Me of this.stored.keys()) ee.has(Me) || this.order.push(Me)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ee, Me) => this.amount(Me) - this.amount(ee) || ee.localeCompare(Me))), this.changed()
      }
      take(ee, Me) {
        const Pe = QM(ee, this.amount(Me));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Me,
          amount: Pe,
          put: !1
        }), this.recents = [Me, ...this.recents.filter((ee => ee !== Me))].slice(0, 6), this.changed(), PM(this.seq, ee, Me)
      }
      put(ee, Me) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: Me,
          amount: QM(ee, this.heldAmount(Me)),
          put: !0
        }), this.changed(), BM(this.seq, ee, Me)
      }
      putAll() {
        this.seq++;
        for (const ee of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ee,
          amount: this.heldAmount(ee),
          put: !0
        });
        return this.changed(), fM(this.seq)
      }
      amount(ee) {
        var Me;
        let Pe = null !== (Me = this.stored.get(ee)) && void 0 !== Me ? Me : 0;
        for (const Be of this.pending) Be.item === ee && (Pe += Be.put ? Be.amount : -Be.amount);
        return Math.max(0, Pe)
      }
      heldAmount(ee) {
        var Me;
        let Pe = null !== (Me = this.Gg.get(ee)) && void 0 !== Me ? Me : 0;
        for (const Be of this.pending) Be.put && Be.item === ee && (Pe -= Be.amount);
        return Math.max(0, Pe)
      }
      heldItems() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((Me => Me === ee || this.heldAmount(Me) > 0))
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
    var BR = Pe(40968);
    const fR = {
      isBlock: ee => void 0 !== we.h[ee],
      harvestType: ee => {
        var Me;
        return null === (Me = we.h[ee]) || void 0 === Me ? void 0 : Me.harvestType
      },
      harvestLevel: ee => {
        var Me;
        return null === (Me = we.h[ee]) || void 0 === Me ? void 0 : Me.harvestLevel
      },
      dropsNothing: ee => {
        var Me;
        return null === (null === (Me = we.h[ee]) || void 0 === Me ? void 0 : Me.drops)
      },
      displayName: ee => {
        var Me;
        return null === (Me = zN.k[ee]) || void 0 === Me ? void 0 : Me.displayName
      },
      description: ee => {
        var Me;
        return null === (Me = zN.k[ee]) || void 0 === Me ? void 0 : Me.description
      },
      harvests: ee => {
        var Me;
        return null === (Me = zN.k[ee]) || void 0 === Me ? void 0 : Me.harvests
      },
      level: ee => {
        var Me;
        return null === (Me = zN.k[ee]) || void 0 === Me ? void 0 : Me.level
      }
    };

    function ER(ee, Me, Pe) {
      return function(ee, Me, Pe, Be) {
        var fe, Ee;
        const Ne = Me.split("|")[0],
          Qe = ee.isBlock(Me) ? Me : ee.isBlock(Ne) ? Ne : null;
        if (null === Qe || "rock" !== ee.harvestType(Qe) || ee.dropsNothing(Qe) && !VB.has(Ne)) return null;
        const Fe = Pe && "rock" === ee.harvests(Pe) ? null !== (fe = ee.level(Pe)) && void 0 !== fe ? fe : 0 : null,
          ge = null !== (Ee = null !== Be && void 0 !== Be ? Be : ee.harvestLevel(Qe)) && void 0 !== Ee ? Ee : 0;
        return (null !== Fe ? ge <= Fe : 0 === ee.harvestLevel(Qe)) ? null : nB(ee, ge)
      }(fR, ee, Me, Pe)
    }

    function NR(ee, Me) {
      return function(ee, Me, Pe) {
        if (Me === vB[0]) return [(0, le.fe)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, le.D.whiteUiText)];
        const Be = Pe.split("|")[0],
          fe = ee.isBlock(Be) ? ee.displayName(Be) : void 0,
          Ee = "string" === typeof fe ? fe : fe && "translationKey" in fe ? `$t(${fe.translationKey})` : Be;
        return [(0, le.fe)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Ee
          }
        }, le.D.whiteUiText), (0, le.fe)({
          translationKey: `item:${(0,le.De)(Me)}`
        }, le.D.yellowUiText)]
      }(fR, ee, Me)
    }
    const QR = "buildAFactory2Game:";
    const FR = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function gR(ee) {
      return ee.endsWith(" Ore")
    }
    const UR = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      KR = [],
      kR = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: UR,
        plan: null,
        atomic: KR
      },
      iR = "buildAFactory2Game:",
      dR = new Set(["Splitter", "Sorting Gate"]),
      mR = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class OR {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ee, this.planAt = Me, this.tierOf = Pe, this.bQ = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.Gg = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = kR, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ee, Me, Pe) {
        var Be, fe, Ee;
        let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Qe = null !== (Be = null === (fe = ee.Pfe(Me)) || void 0 === fe ? void 0 : fe.name) && void 0 !== Be ? Be : null,
          Fe = ee.isPlayerCrouching(Me),
          ge = 0 === Pe ? null : this.resolve(ee, Pe),
          Ue = null !== ge && null !== Ne && dR.has(ge.rootName) && function(ee, Me) {
            return mR.some((Pe => {
              let [Be, fe] = Pe;
              const Ee = ee.getBlockId(Me[0] + Be, Me[1], Me[2] + fe);
              return 0 !== Ee && "Express Belt" === ee.getMetaInfo(Ee).rootName
            }))
          }(ee, Ne),
          Ke = this.updatePlan(0 === Pe ? null : Ne),
          ke = this.tierOf(),
          ie = null === Ne ? null : (0, BR.d)(Pe),
          de = null !== ie && null !== Ne && (0, BR.e)(function(ee) {
            return (Me, Pe, Be) => ee.getBlockId(Me, Pe, Be)
          }(ee), Ne[0], Ne[1], Ne[2], ie),
          me = this.readAfloat(ee, Pe, Ne);
        if (Pe === this.bQ && de === this.missesMaker && me === this.afloat && Qe === this.Gg && Fe === this.crouching && Ue === this.express && ke === this.tier && !Ke && (!this.targetsLive || !this.liveMoved(Ne))) return;
        this.bQ = Pe, this.missesMaker = de, this.afloat = me, this.Gg = Qe, this.crouching = Fe, this.express = Ue;
        const Oe = Ue && ge ? function(ee) {
          if (null === ee.info) return null;
          return ee.express ??= {
            ...ee.info,
            detail: `${iR}lookKeepsUpExpress`,
            detailItem: null
          }, ee.express
        }(ge) : null !== ge && de && null !== ie ? this.besideMaker(ge, Pe, ie) : null !== ge && me ? this.hanging(ge) : null !== (Ee = null === ge || void 0 === ge ? void 0 : ge.info) && void 0 !== Ee ? Ee : null;
        this.tier = ke;
        const Re = ge && Oe ? function(ee, Me) {
          var Pe, Be;
          const fe = we.h[ee];
          if (!ee.endsWith(" Ore") || "rock" !== (null === fe || void 0 === fe ? void 0 : fe.harvestType) || 0 === fe.harvestLevel) return null;
          const Ee = null !== (Pe = fe.harvestLevel) && void 0 !== Pe ? Pe : 0,
            Ne = Me ? zN.k[Me] : void 0;
          if ("rock" === (null === Ne || void 0 === Ne ? void 0 : Ne.harvests) && (null !== (Be = Ne.level) && void 0 !== Be ? Be : 0) >= Ee) return null;
          const Qe = (Fe = Ee, nB(fR, Fe));
          var Fe;
          if (null === Qe) return null;
          const ge = (0, eE.b)(Qe),
            Ue = /^[AEIOU]/.test(Qe) ? "An" : "";
          if ("rock" === (null === Ne || void 0 === Ne ? void 0 : Ne.harvests) && Me) return {
            key: `${iR}lookToolTooWeak${Ue}`,
            Gg: (0, eE.b)(Me),
            needed: ge
          };
          return {
            key: Qe === vB[0] ? `${iR}lookNeedAnyPickaxe` : `${iR}lookNeedPickaxe${Ue}`,
            Gg: null,
            needed: ge
          }
        }(ge.rootName, Qe) : null;
        this.targetsLive = !0 === (null === ge || void 0 === ge ? void 0 : ge.live) && null !== Ne;
        let ue = null;
        this.targetsLive && ge && Ne && this.live && (this.livePos[0] = Ne[0], this.livePos[1] = Ne[1], this.livePos[2] = Ne[2], this.liveVersion = this.live.version(), ue = this.live.line(ge.rootName, Ne));
        const Ze = null === Oe ? UR : function(ee, Me, Pe) {
            const Be = function(ee, Me, Pe) {
              const Be = XP(ee);
              if (null === Be) return null;
              const fe = `${QR}lookPortMode_${Be}`,
                Ee = CB(Me);
              if (Ee && Pe) return {
                mode: null,
                detail: fe,
                next: `${QR}lookWrenchPickUp`,
                nextState: null
              };
              const Ne = lP(ee),
                Qe = null === Ne ? null : XP(Ne);
              return null === Qe ? {
                mode: null,
                detail: fe,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: fe,
                next: Ee ? `${QR}lookWrenchNext` : `${QR}lookPortWrench`,
                nextState: `${QR}lookPortState_${Qe}`
              }
            }(ee, Me, Pe);
            if (null !== Be) return Be;
            const fe = ef(ee, Me, Pe);
            return null === fe.mode && null === fe.next ? UR : fe
          }(ee.blockIdToBlockName(Pe), Qe, Fe),
          Se = this.plan,
          re = ge && Oe ? this.rowsOf(ge.rootName, ke) : KR,
          Ie = this.snapshot;
        if (!(null === Oe ? !Ie.visible : Ie.visible && Oe === Ie.info && (De = Re, be = Ie.tool, De === be || null !== De && null !== be && De.key === be.key && De.Gg === be.Gg && De.needed === be.needed) && function(ee, Me) {
            return ee === Me || null !== ee && null !== Me && ee.key === Me.key && JSON.stringify([ee.params, ee.keys]) === JSON.stringify([Me.params, Me.keys])
          }(ue, Ie.live) && function(ee, Me) {
            return ee.mode === Me.mode && ee.detail === Me.detail && ee.next === Me.next && ee.nextState === Me.nextState
          }(Ze, Ie.wrench) && zd(Se, Ie.plan) && re === Ie.atomic)) {
          var De, be;
          this.snapshot = null === Oe ? {
            ...Ie,
            visible: !1
          } : {
            info: Oe,
            visible: !0,
            tool: Re,
            live: ue,
            wrench: Ze,
            plan: Se,
            atomic: re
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
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = kR, this.bQ = 0, this.Gg = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ee, Me, Pe) {
        if (null === Pe || 0 === Me || !Qe() || !gR(this.resolve(ee, Me).rootName)) return !1;
        const Be = `${Pe[0]},${Pe[1]},${Pe[2]},${Me}`,
          fe = performance.now();
        return Be === this.afloatKey && fe - this.afloatAt < RR ? this.afloat : (this.afloatKey = Be, this.afloatAt = fe, function(ee, Me) {
          for (const [Pe, Be, fe] of FR) {
            const Ee = Me(ee[0] + Pe, ee[1] + Be, ee[2] + fe);
            if (void 0 === Ee || null !== Ee && !gR(Ee)) return !1
          }
          return !0
        }(Pe, ((Me, Pe, Be) => function(ee, Me, Pe, Be) {
          if (!ee.isBlockInLoadedChunk(Me, Pe, Be)) return;
          const fe = ee.getBlockId(Me, Pe, Be);
          return 0 === fe ? null : ee.getMetaInfo(fe).rootName
        }(ee, Me, Pe, Be))))
      }
      liveMoved(ee) {
        var Me;
        const {
          livePos: Pe
        } = this;
        return null === ee || ee[0] !== Pe[0] || ee[1] !== Pe[1] || ee[2] !== Pe[2] || (null === (Me = this.live) || void 0 === Me ? void 0 : Me.version()) !== this.liveVersion
      }
      updatePlan(ee) {
        const Me = null === ee ? "" : ee.join(","),
          Pe = performance.now();
        if (Me === this.planPos && Pe - this.planMs < 250) return !1;
        this.planPos = Me, this.planMs = Pe;
        const Be = null === ee ? null : this.planAt([ee[0], ee[1], ee[2]]),
          fe = !zd(Be, this.plan);
        return this.plan = Be, fe
      }
      besideMaker(ee, Me, Pe) {
        let {
          info: Be
        } = ee;
        if (null === Be) return null;
        let fe = this.besideMakerById.get(Me);
        if (void 0 === fe) {
          const ee = "cryo" === Pe ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          fe = {
            ...Be,
            detail: `${iR}${ee}`,
            detailItem: null
          }, this.besideMakerById.set(Me, fe)
        }
        return fe
      }
      hanging(ee) {
        let {
          info: Me,
          rootName: Pe
        } = ee;
        if (null === Me) return null;
        let Be = this.afloatByRoot.get(Pe);
        return void 0 === Be && (Be = {
          ...Me,
          detail: `${iR}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Pe, Be)), Be
      }
      rowsOf(ee, Me) {
        if (null === Me) return KR;
        const Pe = `${ee}|${Me}`;
        let Be = this.rowsByKey.get(Pe);
        if (void 0 === Be) {
          const fe = function(ee, Me) {
            var Pe;
            if (!(ee in lM)) return [];
            const Be = null !== (Pe = GM[ee]) && void 0 !== Pe ? Pe : [],
              fe = new Map;
            for (const Ne of VE(ee, Me))
              if ((Be.includes(Ne) || GE(Ne.output) && XE(Ne.output) > je(ee)) && XE(Ne.output) <= Me) {
                var Ee;
                const ee = null !== (Ee = fe.get(Ne.output)) && void 0 !== Ee ? Ee : [];
                ee.push(Ne.input), fe.set(Ne.output, ee)
              } return LE([...fe], (ee => {
              let [Me] = ee;
              return -XE(Me)
            })).map((ee => {
              let [Me, Pe] = ee;
              return {
                output: Me,
                inputs: Pe
              }
            }))
          }(ee, Me);
          Be = fe.length > 0 ? fe : KR, this.rowsByKey.set(Pe, Be)
        }
        return Be
      }
      resolve(ee, Me) {
        const {
          rootId: Pe,
          rootName: Be
        } = ee.getMetaInfo(Me), fe = (0, dP.k)(Be) ? Me : Pe;
        let Ee = this.byRootId.get(fe);
        const Ne = Qe();
        if (void 0 === Ee || Ee.nuclear !== Ne) {
          var Fe;
          const Pe = function(ee) {
            return lB(fR, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee)
          }(Be, ee.blockIdToBlockName(Me));
          Ee = {
            info: Pe,
            rootName: Be,
            live: null !== Pe && !0 === (null === (Fe = this.live) || void 0 === Fe ? void 0 : Fe.handles(Be)),
            nuclear: Ne
          }, this.byRootId.set(fe, Ee)
        }
        return Ee
      }
    }
    const RR = 500;
    const uR = (0, Be.memo)((function(ee) {
      var Me, Pe;
      let {
        store: fe
      } = ee;
      const {
        t: Ee
      } = (0, vf.A)(), [Ne, Qe] = (0, Be.useState)((() => fe.get()));
      (0, Be.useEffect)((() => (Qe(fe.get()), fe.subscribe((() => {
        Qe(fe.get())
      })))), [fe]);
      const {
        openInGameMenuName: Fe,
        openEverythingMenuName: ge,
        isTouchScreen: Ue
      } = (0, uf.o)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: Ke,
        tool: ke,
        live: ie,
        wrench: de,
        atomic: me
      } = Ne, Oe = Ne.visible && null === Fe && null === ge, [Re, ue] = (0, Be.useState)(null);
      if ((0, zi.f)(Oe ? Re : null), null === Ke) return null;
      const Ze = null !== de.detail ? Ee(de.detail) : null !== (Me = Ne.plan) && void 0 !== Me && Me.ctrl ? Ee("buildAFactory2Game:lookPlanCtrl") : null !== Ke.detail ? Ee(Ke.detail, null === Ke.detailItem ? void 0 : {
        item: Ee(Ke.detailItem)
      }) : null;
      return (0, ZE.jsxs)("div", {
        ref: ue,
        className: rf()("Baf2LookTarget", {
          Visible: Oe
        }),
        "aria-hidden": !Oe,
        children: [(0, ZE.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: Ee(Ke.name)
        }), null !== Ne.plan && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ee(Ne.plan.key, {
            kind: Ee(Ne.plan.kindKey),
            w: String(Ne.plan.w),
            h: String(Ne.plan.h),
            d: String(Ne.plan.d),
            count: String(Ne.plan.count)
          })
        }), void 0 !== (null === (Pe = Ne.plan) || void 0 === Pe ? void 0 : Pe.why) && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Ee(Ne.plan.why)
        }), null !== de.mode && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ee(de.mode)
        }), null !== ke ? (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: Ee(ke.key, {
            item: Ee(ke.needed),
            Gg: null === ke.Gg ? "" : Ee(ke.Gg)
          })
        }) : null !== ie ? (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ee(ie.key, sF(Ee, ie))
        }) : null !== Ze && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ze
        }), me.length > 0 && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ee("buildAFactory2Game:lookAtomicRecipes", {
            list: me.map((ee => {
              let {
                output: Me,
                inputs: Pe
              } = ee;
              const Be = Pe.length > 1 ? ` ${Ee("buildAFactory2Game:recipeMore",{count:String(Pe.length-1)})}` : "";
              return `${Ee((0,eE.b)(Pe[0]))}${Be} \u2192 ${Ee((0,eE.b)(Me))}`
            })).join(", ")
          })
        }), null !== de.next && (0, ZE.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: Ee(de.next, {
            state: null === de.nextState ? "" : Ee(de.nextState),
            use: Ee(Ue ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var ZR = Pe(41082);
    const SR = [],
      rR = [
        [0, -1, 0]
      ];

    function IR(ee) {
      const Me = [ee];
      for (let Pe = 1; Pe <= 4; Pe++) Pe > 1 && Me.push(`${ee}|meta|rot${Pe}`), Me.push(`${ee}|meta|rot${Pe}|Running`);
      return Me
    }

    function DR(ee, Me) {
      return [Math.floor(ee[0] / Me), Math.floor(ee[1] / Me), Math.floor(ee[2] / Me)]
    }

    function bR(ee, Me, Pe) {
      return `${ee},${Me},${Pe}`
    }

    function vR(ee) {
      const Me = ee.split("|")[0];
      if (!gP(Me)) return SR;
      const Pe = lM[Me];
      if (MP(Pe)) return rR;
      const Be = DO(ee);
      return PP(Pe) ? [
        [-Be[0], -Be[1], -Be[2]]
      ] : If(Pe) ? function(ee, Me) {
        const Pe = ee[0] - 2 * Me[0],
          Be = ee[2] - 2 * Me[2],
          fe = [];
        for (let Ee = -1; Ee <= 1; Ee++)
          for (let Me = -1; Me <= 1; Me++) fe.push([Pe + Ee, ee[1], Be + Me]);
        return fe
      }([0, 0, 0], Be) : SR
    }
    const nR = [.5, .5, .5],
      AR = [.2, .8, .3],
      aR = [.45, 1, .5];
    class oR {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ee) {
        this.indexed = !0;
        for (const Me of AM)
          for (const Pe of IR(Me)) {
            const Me = ee.blockNameToBlockId(Pe, !0),
              Be = vR(Pe);
            null !== Me && Be.length > 0 && (this.offsetsList.push(Be), this.offsetsIndexById[Me] = this.offsetsList.length)
          }
      }
      onAfterRender(ee, Me) {
        this.indexed || this.index(ee);
        const Pe = performance.now();
        if (Pe - this.lastCheckMs < 100) return;
        this.lastCheckMs = Pe, this.checks++;
        const Be = kd.e.UK,
          [fe, Ee, Ne] = DR(Me, Be);
        let Qe = !1;
        const Fe = [];
        let ge = 0;
        for (let Ue = fe - 2; Ue <= fe + 2; Ue++)
          for (let Me = Ee - 1; Me <= Ee + 1; Me++)
            for (let fe = Ne - 2; fe <= Ne + 2; fe++) {
              const Ee = ge++,
                Ne = bR(Ue, Me, fe),
                Ke = ee.getChunkVersion(Ue, Me, fe);
              let ke = this.chunks.get(Ne);
              null !== Ke ? (ke || (ke = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Ne, ke)), ke.seenAt = this.checks, ke.checkedVersion !== Ke && (ke.checkedVersion = Ke, Qe = !0), ke.scannedVersion !== Ke && Pe - ke.scannedAt >= 500 && Fe.push({
                slot: Ee,
                entry: ke,
                origin: [Ue * Be, Me * Be, fe * Be]
              })) : (Qe ||= void 0 !== ke, this.chunks.delete(Ne))
            }
        this.scanDue(ee, Fe) && (Qe = !0);
        for (const [Ue, Ke] of this.chunks) Ke.seenAt !== this.checks && (Qe ||= Ke.machines.length > 0, this.chunks.delete(Ue));
        for (const Ue of this.chunks.values())
          for (const [Me, Pe, Be] of Ue.cellChunks)(Math.abs(Me - fe) > 2 || Math.abs(Pe - Ee) > 1 || Math.abs(Be - Ne) > 2) && this.watchCellChunk(ee, Me, Pe, Be) && (Qe = !0);
        for (const [Ue, Ke] of this.cellChunks) Ke.seenAt !== this.checks && this.cellChunks.delete(Ue);
        Qe && this.refresh(ee)
      }
      dispose(ee) {
        this.clearMeshes(ee), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ee, Me) {
        const Pe = Math.max(Me.findIndex((ee => {
          let {
            slot: Me
          } = ee;
          return Me >= this.scanFrom
        })), 0);
        let Be = 96;
        for (let fe = 0; fe < Me.length; fe++) {
          const {
            slot: Ee,
            entry: Ne,
            origin: Qe
          } = Me[(Pe + fe) % Me.length];
          if (Be -= this.scan(ee, Ne, Qe), Be <= 0) {
            this.scanFrom = Ee + 1;
            break
          }
        }
        return Me.length > 0
      }
      scan(ee, Me, Pe) {
        let [Be, fe, Ee] = Pe;
        const Ne = kd.e.UK,
          Qe = this.hits;
        Qe.length = 0;
        const Fe = ee.scanBlocks(Be, fe, Ee, Be + Ne, fe + Ne, Ee + Ne, this.offsetsIndexById, Qe),
          ge = [];
        for (let Ue = 0; Ue < Qe.length; Ue += 4) ge.push({
          pos: [Qe[Ue], Qe[Ue + 1], Qe[Ue + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Qe[Ue + 3]] - 1]
        });
        return Me.machines = ge, Me.cellChunks = function(ee, Me) {
          const Pe = new Set,
            Be = [];
          for (const {
              pos: fe,
              offsets: Ee
            }
            of ee)
            for (const [ee, Ne, Qe] of Ee) {
              const Ee = DR([fe[0] + ee, fe[1] + Ne, fe[2] + Qe], Me),
                Fe = bR(...Ee);
              Pe.has(Fe) || (Pe.add(Fe), Be.push(Ee))
            }
          return Be
        }(ge, Ne), Me.scannedVersion = Me.checkedVersion, Me.scannedAt = performance.now(), Math.max(Fe, 1)
      }
      watchCellChunk(ee, Me, Pe, Be) {
        const fe = bR(Me, Pe, Be),
          Ee = ee.getChunkVersion(Me, Pe, Be),
          Ne = this.cellChunks.get(fe);
        return null === Ee ? this.cellChunks.delete(fe) : (null === Ne || void 0 === Ne ? void 0 : Ne.version) === Ee ? (Ne.seenAt = this.checks, !1) : (this.cellChunks.set(fe, {
          version: Ee,
          seenAt: this.checks
        }), !0)
      }
      refresh(ee) {
        const Me = function(ee, Me) {
            const Pe = new Set,
              Be = [];
            for (const {
                pos: fe,
                offsets: Ee
              }
              of ee)
              for (const [ee, Ne, Qe] of Ee) {
                const Ee = fe[0] + ee,
                  Fe = fe[1] + Ne,
                  ge = fe[2] + Qe,
                  Ue = `${Ee},${Fe},${ge}`;
                Pe.has(Ue) || (Pe.add(Ue), Me(Ee, Fe, ge) && Be.push([Ee, Fe, ge]))
              }
            return Be
          }([...this.chunks.values()].flatMap((ee => ee.machines)), ((Me, Pe, Be) => ee.isBlockInLoadedChunk(Me, Pe, Be) && 0 === ee.getBlockId(Me, Pe, Be))),
          Pe = Me.join(";");
        Pe !== this.shownKey && (this.shownKey = Pe, this.clearMeshes(ee), Me.length > 0 && (this.meshes = [this.build(ee, Me, !1), this.build(ee, Me, !0)]))
      }
      build(ee, Me, Pe) {
        const Be = Me[0],
          fe = [],
          Ee = [];
        for (const [Ne, Qe, Fe] of Me)(0, ZR.e)(fe, Ee, [Ne - Be[0] + .5, Qe - Be[1] + .5, Fe - Be[2] + .5], nR, Pe);
        return ee.createGameMesh({
          positions: fe,
          indices: Ee
        }, {
          rgb: Pe ? aR : AR,
          alpha: .4
        }, Be)
      }
      clearMeshes(ee) {
        for (const Me of this.meshes) ee.disposeGameMesh(Me);
        this.meshes = []
      }
    }
    const wR = 1 / .6,
      JR = 200,
      XR = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      lR = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      GR = 2 * Math.PI / 3;
    class VR {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XR;
        this.style = ee, this.particles = null, this.points = new Float32Array(800), this.budget = JR, this.lastMs = 0
      }
      static blade() {
        return new VR(lR)
      }
      WO(ee, Me) {
        const Pe = Math.min(Me.arcStruck, Me.arcPoints.length);
        this.draw(ee, [Me.arcFrom, ...Me.arcPoints], Me.arcPoints.slice(0, Pe))
      }
      onBlade(ee, Me) {
        const [Pe, Be, fe] = Me.bladeCentre, [Ee, Ne] = Me.bladeFacing, Qe = Pe - 1.5 * Ee, Fe = fe - 1.5 * Ne, ge = Math.atan2(Ne, Ee), Ue = [];
        for (let Ke = 0; Ke <= 8; Ke++) {
          const ee = ge - GR / 2 + GR * Ke / 8;
          Ue.push([Qe + 2.5 * Math.cos(ee), Be, Fe + 2.5 * Math.sin(ee)])
        }
        this.draw(ee, Ue, Me.bladeStruck)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
      draw(ee, Me, Pe) {
        if (!ee.particlesEnabled() || Me.length < 2) return;
        const Be = performance.now();
        this.budget = Math.min(JR, this.budget + (Be - this.lastMs) / 1e3 * JR), this.lastMs = Be;
        const fe = [];
        let Ee = 0,
          Ne = Me[0];
        for (const Re of Me.slice(1)) {
          const ee = Math.min(48, Math.round(Math.hypot(Re[0] - Ne[0], Re[1] - Ne[1], Re[2] - Ne[2]) * this.style.perBlock));
          fe.push([Ne, Re, ee]), Ee += ee, Ne = Re
        }
        const Qe = Pe.length;
        Ee += 10 * Qe;
        const Fe = Ee > this.budget ? this.budget / Ee : 1;
        if (0 === Ee || Fe * Ee < 1) return;
        const ge = Me[0],
          [Ue, Ke, ke] = ge,
          ie = this.points;
        let de = 0;
        const me = (ee, Me, Pe, Be) => {
          const fe = 4 * de;
          ie[fe] = ee - Ue, ie[fe + 1] = Me - Ke, ie[fe + 2] = Pe - ke, ie[fe + 3] = Be, de++
        };
        fe.forEach(((ee, Me) => {
          let [Pe, Be, fe] = ee;
          const Ee = Math.min(Math.floor(fe * Fe), JR - de),
            Ne = Math.hypot(Be[0] - Pe[0], Be[1] - Pe[1], Be[2] - Pe[2]),
            Qe = 0 === Me && Ne > 0 ? Math.min(.5, .1 * Ne) / Ne : 0;
          for (let Fe = 0; Fe < Ee; Fe++) {
            const ee = Qe + (Fe + .5) / Ee * (1 - Qe);
            me(Pe[0] + (Be[0] - Pe[0]) * ee, Pe[1] + (Be[1] - Pe[1]) * ee, Pe[2] + (Be[2] - Pe[2]) * ee, .15)
          }
        }));
        const Oe = Math.floor(10 * Fe);
        for (let Re = 0; Re < Qe; Re++) {
          const [ee, Me, Be] = Pe[Re];
          for (let Pe = 0; Pe < Oe && de < JR; Pe++) me(ee, Me, Be, 2.5)
        }
        this.budget -= de, this.particles ??= ee.createParticles(function(ee) {
          const [Me, Pe] = ee.colours;
          return {
            texture: "square_particle",
            TK: 400,
            minLifeTime: ee.life[0] / wR,
            maxLifeTime: ee.life[1] / wR,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [Me[0], Me[1], Me[2], 1],
              maxColor: [Pe[0], Pe[1], Pe[2], 1]
            }, {
              timeFraction: 1,
              minColor: [Me[0], Me[1], Me[2], 0],
              maxColor: [Pe[0], Pe[1], Pe[2], 0]
            }],
            blendMode: aQ.g.Add
          }
        }(this.style), {
          pos: ge
        }), this.particles.emitPoints(ge, ie, de)
      }
    }
    const yR = new Set(["Sky Spring"]);

    function LR(ee, Me, Pe) {
      const Be = ee.split("|")[0];
      return "Air" !== Me || Pe || ! function(ee) {
        const Me = ee.split("|")[0];
        return void 0 !== NP[Me] || yR.has(Me)
      }(Be) ? null : ee
    }
    class CR {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ee) {
        const Me = ee - this.lastTapAt >= 300;
        return this.lastTapAt = ee, Me
      }
    }
    class WR {
      constructor() {
        this.presses = new CR, this.predicted = null
      }
      tap(ee, Me) {
        const Pe = this.presses.isNewPress(Me);
        return Pe && (this.predicted = {
          station: ee,
          at: Me
        }), Pe
      }
      consumeServerOpen(ee, Me) {
        const Pe = this.predicted;
        return !(null === Pe || Pe.station !== ee || Me - Pe.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class YR {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ee, Me) {
        return ee && (this.thrustAt = Me), Me - this.thrustAt < 200
      }
    }
    const TR = [.1, .05, .1],
      xR = {
        texture: "effect_5",
        TK: Math.ceil(48),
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
        blendMode: aQ.g.OneOne
      };
    class HR {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new YR, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      WO(ee, Me) {
        for (const [Pe, Be] of Me.baf2JetFlames) ee.isLocalPlayer(Pe) || (Be ? this.lit.add(Pe) : this.lit.delete(Pe))
      }
      onAfterRender(ee, Me) {
        const Pe = performance.now(),
          Be = this.hold.lit(this.selfThrusting(ee, Me), Pe);
        for (const [fe, Ee] of this.flames)(fe === Me ? Be : this.lit.has(fe)) || this.setEmitting(Ee, !1), fe === Me || ee.getPositionView(fe) ? !Ee.emitting && Pe - Ee.offAt >= 1300 && (Ee.particles.stop(), this.flames.delete(fe)) : (Ee.particles.dispose(), this.flames.delete(fe), this.lit.delete(fe));
        Be && this.draw(ee, Me, Me);
        for (const fe of this.lit) this.draw(ee, Me, fe)
      }
      dispose() {
        for (const ee of this.flames.values()) ee.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ee, Me) {
        var Pe;
        const Be = ee.getLocalPlayerMovement();
        return !!Be && (null !== (fe = {
          option: null !== (Pe = ee.getClientOption(Me, "jumpHoldThrust")) && void 0 !== Pe ? Pe : null,
          jumping: Be.jumpHeld,
          onGround: Be.onGround,
          alive: ee.isAlive(Me)
        }).option && fe.option.maxUpSpeed >= 0 && fe.jumping && !fe.onGround && fe.alive);
        var fe
      }
      draw(ee, Me, Pe) {
        var Be, fe;
        const Ee = this.pos;
        if (!ee.readDrawnPosition(Pe, Ee)) return;
        const Ne = ee.readDrawnPosition(Me, this.camera) ? this.camera : Ee;
        if (!((Ee[0] - Ne[0]) ** 2 + (Ee[1] - Ne[1]) ** 2 + (Ee[2] - Ne[2]) ** 2 < 1600) || !ee.particlesEnabled()) {
          const ee = this.flames.get(Pe);
          return void(ee && this.setEmitting(ee, !1))
        }
        const Qe = null !== (Be = this.flames.get(Pe)) && void 0 !== Be ? Be : this.create(ee, Pe, Ee),
          Fe = null !== (fe = ee.getDrawnHeading(Pe)) && void 0 !== fe ? fe : 0,
          ge = this.at;
        ge[0] = Ee[0] - .35 * Math.sin(Fe), ge[1] = Ee[1] + 1.05, ge[2] = Ee[2] - .35 * Math.cos(Fe), Qe.particles.moveTo(ge), this.setEmitting(Qe, !0)
      }
      setEmitting(ee, Me) {
        ee.emitting !== Me && (ee.emitting = Me, Me || (ee.offAt = performance.now()), ee.particles.setEmitRate(Me ? 60 : 0))
      }
      create(ee, Me, Pe) {
        const Be = {
          particles: ee.createParticles(xR, {
            pos: Pe,
            half: TR
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(Me, Be), Be
      }
    }

    function qR(ee) {
      return "Reactor Frame" === BB("reactor", ee)
    }

    function zR(ee) {
      return LP("reactor", ee) && !qR(ee) && (ee.startsWith("Reactor Glass") || ee.startsWith("Reactor Port"))
    }
    const pR = "baf2Goal";
    class cR {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Jf.i.subscribe("setDirectionArrow", (ee => {
          let {
            id: Me,
            position: Pe
          } = ee;
          Me === pR && (this.goal = Pe, this.checkedAt = -1 / 0)
        })), Jf.i.subscribe("clearDirectionArrow", (ee => {
          let {
            id: Me
          } = ee;
          null !== Me && Me !== pR || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ee of this.subs) Jf.i.unsubscribe(ee)
      }
      sideOf(ee, Me, Pe, Be) {
        const fe = this.goal;
        if (!fe) return 0;
        Pe - this.checkedAt > 1e3 && (this.checkedAt = Pe, this.open = function(ee, Me) {
          const [Pe, Be, fe] = ee.map(Math.floor);
          if (!zR(Me(Pe, Be, fe))) return null;
          for (const [Ee, Ne] of [
              [1, 0],
              [0, 1]
            ]) {
            const ee = Me(Pe + Ee, Be, fe + Ne),
              Qe = Me(Pe - Ee, Be, fe - Ne);
            if (qR(Qe) && zR(ee)) return [Ee, 0, Ne];
            if (qR(ee) && zR(Qe)) return [0 - Ee, 0, 0 - Ne]
          }
          return null
        }(fe, ((Me, Pe, Be) => ee.blockIdToBlockName(ee.getBlockId(Me, Pe, Be)))));
        const Ee = this.open;
        if (!Ee) return 0;
        const Ne = Be(fe);
        if (Math.abs(Ne.x - Me.x) > .05 || Math.abs(Ne.y - Me.y) > .05) return 0;
        const Qe = Be([fe[0] + Ee[0], fe[1], fe[2] + Ee[2]]).x - Ne.x;
        return Math.abs(Qe) < .3 ? 0 : Qe > 0 ? 1 : -1
      }
    }
    class jR {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new cR, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Jd = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.nS = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ee => {
          for (const Me of ee) Me.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(Me.target, Me.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Jd || this.clear()
        }, window.addEventListener("resize", this.nS)
      }
      onAfterRender(ee, Me) {
        var Pe;
        this.api = ee, this.project = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.projectWorldPosToScreenPos) && void 0 !== Pe ? Pe : null, this.queued || this.Jd || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Jd = !0;
        for (const ee of this.moved.keys()) ee.style.transform = "";
        this.moved.clear();
        for (const ee of this.sideLabels.keys()) ee.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.nS)
      }
      clear() {
        for (const Ee of this.moved.keys()) Ee.isConnected || this.moved.delete(Ee);
        for (const Ee of this.sideLabels.keys()) Ee.isConnected || this.sideLabels.delete(Ee);
        if (0 === this.arrows.length) return;
        const ee = performance.now(),
          Me = ee - this.refreshedAt > 1e3;
        Me && (this.refreshedAt = ee, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Pe = this.trackerBox(),
          Be = this.barsBox(),
          fe = this.toastBox(Me);
        (Pe || Be || fe) && Me && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Ee = 0; Ee < this.arrows.length; Ee++) {
          const Me = this.arrows[Ee];
          this.labelOffsets.set(Me, this.runLabelAside(Me, ee));
          const Ne = (Pe ? this.shiftLeftOf(Me, Pe) : 0) || this.shiftOnScreen(Me),
            Qe = Math.min(Be ? this.liftAbove(Me, Be, Ne) : 0, fe ? this.liftAbove(Me, fe, Ne) : 0),
            Fe = this.moved.get(Me);
          if (0 !== Ne || 0 !== Qe) {
            const ee = 0 === Qe ? `translateX(${Ne}px)` : `translate(${Ne}px, ${Qe}px)`;
            Fe !== ee && (Me.style.transform = ee, this.moved.set(Me, ee))
          } else void 0 !== Fe && (Me.style.transform = "", this.moved.delete(Me))
        }
      }
      trackerBox() {
        var ee, Me;
        const Pe = null !== (ee = this.tracker) && void 0 !== ee && ee.isConnected ? this.tracker : null !== (Me = this.trackers[0]) && void 0 !== Me ? Me : null;
        if (Pe !== this.tracker && this.watch(Pe), this.boxStale && Pe) {
          var Be, fe, Ee;
          this.boxStale = !1;
          const ee = Pe.closest(".NoRoom") ? null : Pe.getBoundingClientRect(),
            Me = ee && ee.width > 0 ? null === (Be = this.hud) || void 0 === Be ? void 0 : Be.getBoundingClientRect() : void 0,
            Ne = ee && Me ? Math.max(ee.top, Me.top) : null !== (fe = null === ee || void 0 === ee ? void 0 : ee.top) && void 0 !== fe ? fe : 0,
            Qe = ee && Me ? Math.min(ee.bottom, Me.bottom) : null !== (Ee = null === ee || void 0 === ee ? void 0 : ee.bottom) && void 0 !== Ee ? Ee : 0;
          this.box = ee && ee.width > 0 && Qe > Ne ? {
            left: ee.left,
            top: Ne,
            right: ee.right,
            bottom: Qe
          } : null
        }
        return Pe ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ee;
          this.barsStale = !1;
          const Me = null === (ee = this.statBars[0]) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
          this.bars = Me && Me.width > 0 && Me.height > 0 ? {
            left: Me.left,
            top: Me.top,
            right: Me.right,
            bottom: Me.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ee) {
        var Me;
        const Pe = null !== (Me = this.toasts[0]) && void 0 !== Me ? Me : null;
        if (Pe !== this.toastEl || ee && Pe) {
          this.toastEl = Pe;
          const ee = null === Pe || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
          this.toast = ee && ee.width > 0 && ee.height > 0 ? {
            left: ee.left,
            top: ee.top,
            right: ee.right,
            bottom: ee.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ee, Me, Pe) {
        var Be;
        const fe = this.anchorOf(ee);
        if (!fe) return 0;
        const Ee = fe.x + Pe + (null !== (Be = this.labelOffsets.get(ee)) && void 0 !== Be ? Be : 0),
          {
            halfWidth: Ne,
            labelled: Qe
          } = this.extentOf(ee),
          Fe = fe.y + this.em * (Qe ? 6.2 : 3);
        return Fe < Me.top - 6 || Ee + Ne < Me.left - 6 || Ee - Ne > Me.right + 6 ? 0 : Me.top - 6 - Fe
      }
      watch(ee) {
        var Me, Pe;
        this.tracker && this.sizes.unobserve(this.tracker), null === (Me = this.hud) || void 0 === Me || Me.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ee, this.hud = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.closest(".Baf2QuestHud")) && void 0 !== Pe ? Pe : null, this.box = null, this.boxStale = !0, ee && this.sizes.observe(ee), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ee, Me) {
        var Pe;
        const Be = this.anchorOf(ee);
        if (!Be) return 0;
        const {
          y: fe
        } = Be, Ee = Be.x + (null !== (Pe = this.labelOffsets.get(ee)) && void 0 !== Pe ? Pe : 0), Ne = this.em, {
          halfWidth: Qe,
          labelled: Fe
        } = this.extentOf(ee), ge = fe - Ne, Ue = Ee + Qe;
        return fe + Ne * (Fe ? 6.2 : 3) < Me.top || ge > Me.bottom || Ue < Me.left - 6 || Ee - Qe > Me.right ? 0 : Math.max(Me.left - 6 - Ue, 6 - (Ee - Qe))
      }
      shiftOnScreen(ee) {
        var Me;
        const Pe = this.anchorOf(ee);
        if (!Pe) return 0;
        const {
          halfWidth: Be
        } = this.extentOf(ee), fe = Pe.x + (null !== (Me = this.labelOffsets.get(ee)) && void 0 !== Me ? Me : 0), Ee = fe + Be - (this.innerWidth - 6);
        return Ee > 0 ? -Ee : Math.max(0, 6 - (fe - Be))
      }
      runLabelAside(ee, Me) {
        var Pe;
        let Be = null;
        for (let Ne = 0; Ne < ee.children.length; Ne++) ee.children[Ne].classList.contains("DirectionArrowLabel") && (Be = ee.children[Ne]);
        if (!Be) return 0;
        const fe = ee.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ee) : null,
          Ee = (fe && this.api ? this.side.sideOf(this.api, {
            x: fe.x / this.innerWidth * 100,
            y: fe.y / this.innerHeight * 100
          }, Me, this.project) : 0) * this.halfWidthOf(Be);
        return Ee !== (null !== (Pe = this.sideLabels.get(Be)) && void 0 !== Pe ? Pe : 0) && (Be.style.transform = 0 === Ee ? "" : `translateX(-50%) translateX(${Ee}px)`, 0 === Ee ? this.sideLabels.delete(Be) : this.sideLabels.set(Be, Ee)), Ee
      }
      extentOf(ee) {
        let Me = this.em,
          Pe = !1;
        for (let Be = 0; Be < ee.children.length; Be++) {
          const fe = ee.children[Be],
            Ee = fe.classList.contains("DirectionArrowLabel");
          Pe ||= Ee, (Ee || fe.classList.contains("DirectionArrowDistance")) && (Me = Math.max(Me, this.halfWidthOf(fe)))
        }
        return {
          halfWidth: Me,
          labelled: Pe
        }
      }
      halfWidthOf(ee) {
        let Me = this.halfWidths.get(ee);
        return void 0 === Me && (Me = ee.offsetWidth / 2, this.halfWidths.set(ee, Me), this.sizes.observe(ee), this.labels.add(ee)), Me
      }
      forgetGoneLabels() {
        for (const ee of this.labels) ee.isConnected || (this.sizes.unobserve(ee), this.halfWidths.delete(ee), this.labels.delete(ee))
      }
      anchorOf(ee) {
        const Me = ee.style.translate,
          Pe = this.anchors.get(ee);
        if (Pe && Pe.translate === Me && Pe.innerWidth === this.innerWidth && Pe.innerHeight === this.innerHeight) return Pe;
        const Be = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Me);
        if (!Be) return null;
        const fe = {
          translate: Me,
          x: parseFloat(Be[1]) / 100 * this.innerWidth,
          y: parseFloat(Be[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ee, fe), fe
      }
    }
    const sR = "Baf2ArrowText";

    function hR(ee, Me) {
      const Pe = ee.rows.find((ee => ee.current));
      return Xe(ee.tutorial) && null !== Pe && void 0 !== Pe && Pe.item && Tf(Pe) && ae(Pe.item).includes(Me) ? Pe.item : null
    }
    const tR = new class {
      constructor(ee) {
        this.select = ee, this.picks = new Map
      }
      open(ee, Me, Pe) {
        const Be = hR(Me, ee);
        null !== Be && this.ki(ee, Be, Pe)
      }
      follow(ee, Me) {
        if (Qe())
          for (const [Pe, {
              item: Be,
              had: fe
            }] of this.picks) {
            const Ee = hR(ee, Pe);
            Ee !== Be && (null !== Ee && Me(Be) > fe ? this.ki(Pe, Ee, Me) : this.picks.delete(Pe))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      ki(ee, Me, Pe) {
        this.picks.set(ee, {
          item: Me,
          had: Pe(Me)
        }), this.select(ee, Me)
      }
    }(Xf.u);

    function eu(ee) {
      return Me => {
        let Pe = 0;
        for (const Be of ee.getInventoryItems())(null === Be || void 0 === Be ? void 0 : Be.name) === Me && (Pe += null === Be.amount ? 1 : Math.max(Be.amount, 0));
        return Pe
      }
    }

    function Mu(ee, Me, Pe, Be) {
      ee.getClientOption(Me, "canCraft") && "inventory" !== uf.d.get("openInGameMenuName") && (tR.open(Pe, Be.get(), eu(ee)), Jf.i.cU("toggleMenu", `inventory|${Pe}`))
    }
    let Pu = null,
      Bu = !1;

    function fu(ee) {
      const Me = (0, uE.e)();
      ee === Pu && Me === Bu || (Pu = ee, Bu = Me, (0, Xf.x)(function(ee, Me) {
        const Pe = new Map;
        for (let Be = ee + 1; Be <= fe.length; Be++) {
          const fe = CE(Be, ee, Me);
          if (fe)
            for (const Me of Re(Be).unlocks) Pe.set(Me, {
              ...fe,
              stepsAway: Be - ee
            })
        }
        return Pe
      }(ee, Me)))
    }

    function Eu() {
      return (0, Xf.D)(LE(Object.keys(Ae), XE)), () => {
        (0, Xf.D)([])
      }
    }

    function Nu(ee, Me, Pe) {
      var Be, fe;
      const Ee = ee.getTargetedBlock();
      if (!Ee || ! function(ee, Me, Pe) {
          if ("Chest" !== Me) return !1;
          const Be = ee.split("|")[0];
          if (!gP(Be) || 0 === lM[Be].outputSlots.length) return !1;
          const fe = DO(ee);
          return Pe[0] === fe[0] && Pe[1] === fe[1] && Pe[2] === fe[2]
        }(Pe, null === (Be = ee.Pfe(Me)) || void 0 === Be ? void 0 : Be.name, Ee.normal)) return !1;
      const [Ne, Qe, Fe] = Ee.mO, ge = ee.getBlockId(Ne, Qe, Fe);
      return 0 === ge || !0 === (null === (fe = we.h[ge]) || void 0 === fe ? void 0 : fe.canBePlacedOver)
    }
    var Qu = Pe(38855);
    const Fu = new Set(mP.b);
    class gu {
      constructor(ee) {
        this.toasts = ee, this.lastAt = -1 / 0
      }
      onAltAction(ee, Me, Pe) {
        const Be = ee.getTargetedBlock();
        if (!Be || function(ee) {
            const Me = ee.split("|")[0];
            return gP(Me) || null !== DB(Me) || ve(Me) || mP.b.includes(Me)
          }(Pe) && !Fu.has(Pe.split("|")[0])) return;
        const fe = ee.Pfe(Me);
        if (!fe || !Fu.has(fe.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Ee = fe.typeObj.id,
          [Ne, Qe, Fe] = Be.mO,
          ge = ee.getBlockId(Ne, Qe, Fe),
          Ue = we.h[ge];
        (0 === ge || null !== Ue && void 0 !== Ue && Ue.Si || null !== Ue && void 0 !== Ue && Ue.canBePlacedOver) && ee.isSolidToPlayerBlockId(Ee) && ee.canModifyBlockAt(Ne, Qe, Fe) && ee.DBe(Ne, Qe, Fe, Ee) && !ee.DBe(Ne, Qe, Fe, Ee, Me) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, le.fe)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, le.D.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Uu {
      constructor(ee) {
        this.show = ee, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ee, Me, Pe) {
        var Be;
        if (!Me) return this.started = null, void this.gatedThisHold.clear();
        if (!ee) return void(this.started = null);
        const fe = `${ee.x},${ee.y},${ee.z},${ee.Gg}`;
        if (fe === this.started) return;
        this.started = fe;
        const Ee = GB(ee.y) ? ER(ee.block, ee.Gg, ee.level) : null;
        if (null === Ee || this.gatedThisHold.has(fe)) return;
        this.gatedThisHold.add(fe);
        const Ne = ee.block.split("|")[0];
        Pe - (null !== (Be = this.hintedAt.get(Ne)) && void 0 !== Be ? Be : -1 / 0) < 5e3 || (this.hintedAt.set(Ne, Pe), this.show({
          baf2ToastText: NR(Ee, ee.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Ku = Pe(36);

    function ku(ee, Me) {
      const Pe = [...ee.baf2CoreBankPaused];
      for (const [fe] of ee.baf2CoreBanked) Pe.push(fe);
      for (const Ne of fe) {
        for (const {
            item: ee
          }
          of Ne.cost) Pe.push(ee);
        for (const ee of Ne.newDeposits) Pe.push(ee.block);
        for (const ee of Ne.unlocks) Pe.push(ee, oe(ee));
        Ne.reward && Pe.push(Ne.reward);
        for (const {
            item: ee
          }
          of null !== (Be = null === (Ee = Ne.charge) || void 0 === Ee ? void 0 : Ee.items) && void 0 !== Be ? Be : []) {
          var Be, Ee;
          Pe.push(ee)
        }
      }
      return {
        message: ee,
        itemNames: Me([...new Set(Pe)])
      }
    }
    const iu = "baf2MultiblockGuide";
    const du = new Map;
    const mu = function(ee, Me, Pe, fe) {
      let {
        localPlayerId: Ee
      } = fe;
      const Ne = new UQ,
        Qe = new tk,
        ge = new Ni,
        Ue = new fi(ge),
        Ke = (ee, Me) => {
          Me ? Ue.observe(ee) : Ue.unobserve(ee)
        },
        ke = new Bi,
        ie = new Fi(Ke),
        de = ee => ie.covers(ee),
        me = new Ai;
      let Oe;
      const Re = new XN((ee => {
          Oe.sendCommand(ee)
        })),
        ue = () => {
          Re.send("baf2questbook")
        },
        Ze = ee => function(ee, Me, Pe) {
          const Be = {};
          for (const fe of Pe) {
            let Pe = du.get(fe);
            void 0 === Pe && (Pe = ee.getItemStat(Me, fe, "displayName"), du.set(fe, Pe)), Be[fe] = Pe
          }
          return Be
        }(Oe, Ee, ee),
        Se = new yf(ue),
        re = new Wi((() => uf.d.get("loadingOverlayVisible"))),
        Ie = new ZU(Re, Se, re),
        De = new qi,
        be = new gu(re),
        ne = new Uu((ee => {
          re.show(ee, ee.baf2ToastMs)
        })),
        Ae = new fd(Ke),
        ae = new XO(Ae),
        oe = new uN,
        Je = new PR,
        Xe = new jN,
        Ve = new Kd({
          read: () => !1 !== Ku.k.getItem(iu),
          write: ee => {
            Ku.k.setItem(iu, ee)
          }
        }),
        ye = new Wd(Ve),
        Le = new xd(Ve),
        Ce = new Km(Ve, (ee => function(ee, Me) {
          const Pe = zQ(Me.w, Me.h, Me.d),
            Be = new Uint8Array(Pe);
          for (let fe = 0; fe < Pe; fe++) {
            const Pe = Gd(ee, hP(Me, PB(Me, fe)));
            Be[fe] = null === Pe ? 0 : TQ(Pe)
          }
          return Be
        }(Oe, ee)), Pm(Re)),
        We = new km(Ve, Pm(Re)),
        Ye = new gm,
        He = (ee, Me) => {
          let [Pe, Be, fe] = ee;
          Ye.answered(Me) || re.show({
            baf2ToastText: [(0, le.fe)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Pe,
                h: Be,
                d: fe
              }
            }, le.D.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Ce.onSizeNotTaken(He), We.onSizeNotTaken(He);
      const qe = new Om,
        ze = new sm(Ve),
        ce = new tm,
        je = new UO(ce),
        se = new rO,
        te = new lO,
        eM = new HO(te),
        MM = new MR(te),
        PM = te.lookSource(),
        BM = new OR({
          handles: ee => PM.handles(ee) || ee === Ge,
          line: (ee, Me) => ee === Ge ? function(ee, Me, Pe) {
            var Be;
            const fe = xe(null === (Be = Me.at(Pe)) || void 0 === Be ? void 0 : Be.item);
            return null === fe ? {
              key: `${iR}lookFarmEmpty`
            } : {
              key: ee.blockIdToBlockName(ee.getBlockId(Pe[0], Pe[1], Pe[2])).endsWith("|Running") ? `${iR}lookFarmRunning` : `${iR}lookFarmWaiting`,
              keys: {
                mob: Te(fe)
              }
            }
          }(Oe, Ae, Me) : PM.line(ee, Me),
          version: () => PM.version() + Ae.version()
        }, (ee => qd(Ve.all(), ee, (ee => Gd(Oe, ee)))), (() => Se.get().tier)),
        fM = new Gm,
        EM = new oR,
        NM = new VR,
        QM = VR.blade(),
        FM = new HR,
        gM = new si,
        UM = new jR,
        kM = new WR,
        iM = new CR;
      let dM = -1 / 0,
        mM = 0,
        OM = -1 / 0,
        RM = -1 / 0;
      const uM = () => {
          Re.send("baf2islandsclose"), RM = Date.now()
        },
        ZM = [];

      function SM(ee) {
        var Me, Pe, Be, fe, Ee, Ne, Fe;
        "core" === (null === (Me = Qe.get()) || void 0 === Me ? void 0 : Me.kind) && "core" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Re.send("baf2coreclose"), "power" === (null === (Pe = Qe.get()) || void 0 === Pe ? void 0 : Pe.kind) && "power" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Re.send("baf2powerclose"), "water" === (null === (Be = Qe.get()) || void 0 === Be ? void 0 : Be.kind) && "water" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Re.send(he.y), "terminal" === (null === (fe = Qe.get()) || void 0 === fe ? void 0 : fe.kind) && "terminal" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && Re.send("baf2terminalclose"), "islands" === (null === (Ee = Qe.get()) || void 0 === Ee ? void 0 : Ee.kind) && "islands" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && uM();
        const ge = te.getStatus();
        "collider" === (null === (Ne = Qe.get()) || void 0 === Ne ? void 0 : Ne.kind) && "collider" !== (null === ee || void 0 === ee ? void 0 : ee.kind) && ge && Re.send(oF(ge, "close"));
        const Ue = ee => "reactor" === ee || "battery" === ee;
        if (Ue(null === (Fe = Qe.get()) || void 0 === Fe ? void 0 : Fe.kind) && !Ue(null === ee || void 0 === ee ? void 0 : ee.kind)) {
          var Ke, ke, ie;
          const ee = "reactor" === (null === (Ke = Qe.get()) || void 0 === Ke ? void 0 : Ke.kind) ? null === (ke = Ce.get()) || void 0 === ke ? void 0 : ke.status.baf2RxAt : null === (ie = We.get()) || void 0 === ie ? void 0 : ie.status.baf2BatAt;
          ee && Re.send(KM(ee, "close"))
        }
        "quests" === (null === ee || void 0 === ee ? void 0 : ee.kind) && ue(), Qe.set(ee), null === ee && De.release()
      }

      function rM() {
        (0, Rf.n)(), SM(null)
      }
      let IM = new Set,
        DM = !1;
      const bM = {
        onCreate: ee => {
          Oe = ee, Oe.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const Me of AM) {
            const ee = lM[Me].inputSlots ? vQ(Ne) : IQ(Me, Ne, oe, Re);
            ZM.push((0, mf.d)(Me, ee))
          }
          ZM.push((0, Rf.S)((0, Be.createElement)(Be.Fragment, null, (0, Be.createElement)(Ki, {
            controller: ie
          }), (0, Be.createElement)(Qd, {
            store: Ae
          }), (0, Be.createElement)(uR, {
            store: BM
          }), (0, Be.createElement)(Li, {
            store: Se
          }), (0, Be.createElement)(xi, {
            store: re
          }), (0, Be.createElement)(ci, {
            store: De
          }), (0, Be.createElement)(ed, {
            store: gM
          }), (0, Be.createElement)(mm, {
            store: qe
          }), (0, Be.createElement)(eO, {
            store: ce
          })), {
            content: (0, Be.createElement)(ei, {
              commands: Re,
              store: Qe,
              power: oe,
              water: Xe,
              reactor: Ce,
              battery: We,
              collider: te,
              terminal: Je,
              quests: Se,
              tutorial: Ie,
              close: Rf.r,
              leave: () => {
                De.dropHeld(), (0, Rf.n)()
              },
              askIslands: () => {
                RM = -1 / 0, dM = Date.now(), mM = Re.send(pe)
              },
              openSocial: () => {
                (0, Rf.n)(), uf.d.set({
                  openEverythingMenuName: KP.r.SOCIAL
                })
              },
              showCore: ee => {
                SM({
                  kind: "core",
                  core: ee
                }), Re.send("baf2corereopen")
              }
            }),
            onClose: () => {
              SM(null)
            }
          })), ZM.push((0, Of.v)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              SM({
                kind: "quests"
              }), (0, Rf.I)()
            }
          })), ZM.push(function(ee, Me) {
            let Pe = null,
              Be = () => {};
            const fe = Me => {
              var fe;
              let {
                tutorial: Ee,
                tutorialKnown: Ne
              } = Me;
              (null === (fe = Pe) || void 0 === fe ? void 0 : fe.tutorial) === Ee && Pe.tutorialKnown === Ne || (Pe = {
                tutorial: Ee,
                tutorialKnown: Ne
              }, Be = (0, Of.v)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: RU[Ee],
                icon: {
                  kind: "icon",
                  name: OU[Ee]
                },
                iconOnly: !0,
                disabled: !Ne,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ee.next()
                }
              }))
            };
            fe(Me.get());
            const Ee = Jf.i.subscribe(lf, fe);
            return () => {
              Jf.i.unsubscribe(Ee), Be()
            }
          }(Ie, Se)), DM = !1, ZM.push((0, uE.l)((() => {
            null !== Pu && fu(Pu)
          }))), ZM.push(Eu()), ZM.push(function() {
            const ee = Jf.i.subscribe(lf, hf),
              Me = () => {
                if (sf) {
                  const ee = sf;
                  sf = null, (0, Xf.B)(ee)
                }
              },
              Pe = Jf.i.subscribe("toggleMenu", (ee => {
                "inventory" === (null === ee || void 0 === ee ? void 0 : ee.split("|")[0]) && Me()
              })),
              Be = Jf.i.subscribe("appManagerUpdated|openInGameMenuName", (ee => {
                "inventory" === ee && Me()
              }));
            return () => {
              Jf.i.unsubscribe(ee), Jf.i.unsubscribe(Pe), Jf.i.unsubscribe(Be)
            }
          }()), ZM.push(function(ee) {
            const Me = eu(ee),
              Pe = Jf.i.subscribe(lf, (ee => {
                tR.follow(ee, Me)
              }));
            return () => {
              Jf.i.unsubscribe(Pe), tR.clear()
            }
          }(Oe)), ZM.push(function() {
            const ee = document.documentElement,
              Me = (0, oi.c)(".InvenBodyRight", [], (() => {
                const Me = document.querySelector(".InvenBodyRight");
                Me && ee.style.setProperty("--baf2-backpack-width", `${Me.offsetWidth}px`)
              }));
            return () => {
              Me(), ee.style.removeProperty("--baf2-backpack-width")
            }
          }()), ZM.push(function() {
            const ee = document.documentElement;
            return ee.classList.add(sR), () => {
              ee.classList.remove(sR)
            }
          }()), ZM.push((() => {
            Ue.dispose(), ge.dispose()
          })), me.start(Oe), ZM.push((() => {
            me.dispose(), FM.dispose(), ae.dispose()
          }))
        },
        onClose: () => {
          (0, Xf.B)([]), sf = null, jf = new Set, Pu = null, (0, Xf.x)(new Map), du.clear();
          for (const ee of ZM) ee();
          Se.dispose(), BM.dispose(), re.dispose(), De.dispose(), fM.dispose(), EM.dispose(Oe), ye.dispose(Oe), Le.dispose(Oe), ze.dispose(Oe), je.dispose(Oe), ce.dispose(), se.dispose(), Ve.dispose(), Ce.dispose(), We.dispose(), qe.dispose(), NM.dispose(), QM.dispose(), gM.dispose(), eM.dispose(Oe), MM.dispose(Oe), te.dispose(), UM.dispose(), Re.clear()
        },
        onAfterRender: (ee, Me) => {
          var Pe, Be, fe;
          try {
            me.onAfterRender(Me)
          } catch (ge) {
            console.error("Error drawing BAF2 belt items", ge)
          }
          try {
            FM.onAfterRender(Oe, Ee)
          } catch (ge) {
            console.error("Error drawing BAF2 jet flames", ge)
          }
          DM || (DM = !0, Re.send("baf2clientready"));
          const Ne = Oe.getPositionView(Ee);
          ie.onAfterRender(Me, Ne, ke), Ae.onAfterRender(Me, Ne, ke, de), Ue.run(ke), fM.onAfterRender(Oe, Ne), EM.onAfterRender(Oe, Ne), ae.onAfterRender(Oe, Ne), ye.onAfterRender(Oe, Ne), Le.onAfterRender(Oe, Ee, Ne), ze.onAfterRender(Oe, Ee, Ne), je.onAfterRender(Oe, Ee), se.onAfterRender(Oe, Ne), Se.onPlayerY(Ne[1]), eM.onAfterRender(Oe), MM.onAfterRender(Oe, Ee, Ne);
          const Fe = Oe.getTargetedBlock();
          BM.onAfterRender(Oe, Ee, null !== (Pe = null === Fe || void 0 === Fe ? void 0 : Fe.Xee) && void 0 !== Pe ? Pe : 0, null !== (Be = null === Fe || void 0 === Fe ? void 0 : Fe.position) && void 0 !== Be ? Be : null), UM.onAfterRender(Oe, Me), ne.onMining(function(ee, Me) {
            var Pe, Be;
            const fe = ee.getMiningBlock();
            if (!fe) return null;
            const Ee = (0, we.f)(ee.getBlockId(fe[0], fe[1], fe[2])),
              Ne = null !== (Pe = null === (Be = ee.Pfe(Me)) || void 0 === Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null,
              Qe = ee.getItemStat(Me, Ee.split("|")[0], "harvestLevel");
            return {
              block: Ee,
              x: fe[0],
              y: fe[1],
              z: fe[2],
              Gg: Ne,
              level: Qe
            }
          }(Oe, Ee), Oe.isMining(), performance.now()), "dropMap" === (null === (fe = Qe.get()) || void 0 === fe ? void 0 : fe.kind) && GB(Ne[1]) && rM()
        },
        onPlayerChangeBlock: (ee, Me, Pe, Be, fe, Ne) => {
          ee === Ee && function(ee, Me, Pe, Be, fe, Ee, Ne) {
            const Qe = LR(Ee, Ne, ee.isPlayerCrouching(Me));
            if (null === Qe) return;
            if (ee.HO(Pe, Be, fe, Qe), !ee.getClientOption(Me, "canPickUpItems")) return;
            const Fe = NP[Qe.split("|")[0]];
            var ge, Ue, Ke;
            void 0 !== Fe && (ge = ee.getInventoryItems(), Ue = Fe, Ke = kd.e.maxItemStackSize, ee.getInventoryFreeSlotCount(Me) > 0 || ge.some((ee => null !== ee && ee.name === Ue && null !== ee.amount && ee.amount < Ke))) && ee.playSound(Me, (0, Qu.f)("pickUp"), .5, 1)
          }(Oe, ee, Me, Pe, Be, fe, Ne)
        },
        onPlayerAltAction: (ee, Me, Pe, Be, fe) => {
          var Ne, Qe;
          if (!Oe.getClientOption(Ee, "canPickUpItems")) return;
          const Fe = null !== (Ne = null === (Qe = Oe.Pfe(Ee)) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== Ne ? Ne : null,
            ge = function(ee, Me) {
              const Pe = ee.split("|")[0];
              return ve(Pe) && Me !== Ef && "Sky Pack" !== Me ? Pe : null
            }(fe, Fe);
          if (null !== ge) return void(kM.tap(ge, performance.now()) && Mu(Oe, Ee, ge, Se));
          if (!CB(Fe)) return;
          const Ue = iM.isNewPress(performance.now()),
            Ke = function(ee, Me, Pe) {
              return !CB(Me) || Pe ? null : cB(ee)
            }(fe, Fe, Oe.isPlayerCrouching(Ee));
          null !== Ke && Ue && Oe.HO(Me, Pe, Be, Ke)
        },
        onPlayerAttemptAltAction: (ee, Me, Pe, Be, fe) => {
          if (function(ee, Me, Pe, Be, fe) {
              "Workbench" === Be.split("|")[0] && ee.getClientOption(Pe, "canCraft") && (tR.open("Workbench", fe.get(), eu(ee)), Me.send("baf2station Workbench"))
            }(Oe, Re, Ee, fe, Se), Nu(Oe, Ee, fe)) return "preventAction";
          be.onAltAction(Oe, Ee, fe)
        },
        onReceivedMessageFromServer: (ee, Me) => {
          if ("baf2MachineStatus" === ee) {
            var Pe, Be, fe, ge, Ue, Ke, ke, de, ue, Ie, be, ve, ne, ae, we, le;
            const ee = Me,
              Ee = ee.baf2MachineTaught;
            Ne.set(ee.baf2MachinePos, {
              status: ee.baf2MachineStatus,
              power: null !== (Pe = ee.baf2MachinePower) && void 0 !== Pe ? Pe : null,
              opLeftMs: null !== (Be = ee.baf2MachineOpLeftMs) && void 0 !== Be ? Be : null,
              dug: ee.baf2MachineYield ? {
                item: ee.baf2MachineYield,
                name: Ze([ee.baf2MachineYield])[ee.baf2MachineYield]
              } : null,
              powerCap: null !== (fe = ee.baf2MachinePowerCap) && void 0 !== fe ? fe : null,
              powerRates: null !== (ge = ee.baf2MachinePowerRates) && void 0 !== ge ? ge : null,
              coupled: !0 === ee.baf2MachineCoupled,
              couplerLevel: null !== (Ue = ee.baf2MachineCoupler) && void 0 !== Ue ? Ue : 1,
              taught: Ee,
              taughtName: Ee ? Ze([Ee])[Ee] : null,
              tier: null !== (Ke = ee.baf2MachineTier) && void 0 !== Ke ? Ke : null,
              input: null !== (ke = ee.baf2MachineInput) && void 0 !== ke ? ke : null,
              inertCoupler: null !== (de = ee.baf2MachineInertCoupler) && void 0 !== de ? de : null,
              inputShort: null !== (ue = ee.baf2MachineInputShort) && void 0 !== ue ? ue : null,
              field: null !== (Ie = ee.baf2MachineField) && void 0 !== Ie ? Ie : null,
              noSeeds: !0 === ee.baf2MachineNoSeeds,
              fuelFed: !0 === ee.baf2MachineFuelFed,
              fuelFeeds: !0 === ee.baf2MachineFuelFeeds,
              coreFull: !0 === ee.baf2MachineCoreFull,
              waterUnpowered: !0 === ee.baf2MachineWaterUnpowered,
              powerShort: !0 === ee.baf2MachinePowerShort,
              powerWait: !0 === ee.baf2MachinePowerWait,
              reactorPowered: !0 === ee.baf2MachineReactorPowered,
              fuelLeftMs: null !== (be = ee.baf2MachineFuelLeftMs) && void 0 !== be ? be : null,
              burning: null !== (ve = ee.baf2MachineBurning) && void 0 !== ve ? ve : null,
              fuelKeep: null !== (ne = ee.baf2MachineFuelKeep) && void 0 !== ne ? ne : null,
              water: null !== (ae = ee.baf2MachineWater) && void 0 !== ae ? ae : null,
              farm: null !== (we = ee.baf2MachineFarm) && void 0 !== we ? we : null,
              cryo: null !== (le = ee.baf2MachineCryo) && void 0 !== le ? le : null
            })
          } else if ("baf2StationOpen" === ee) {
            const ee = Me.baf2Station;
            kM.consumeServerOpen(ee, performance.now()) || Mu(Oe, Ee, ee, Se)
          } else if ("baf2Power" === ee) {
            const ee = Me;
            oe.set(ee), ee.baf2PowerOpen && (SM({
              kind: "power"
            }), (0, Rf.I)())
          } else if (ee === he.D) {
            const ee = Me;
            Xe.set(ee), ee.baf2WaterOpen && (SM({
              kind: "water"
            }), (0, Rf.I)())
          } else if ("baf2RxPlans" === ee) {
            var Ge, ye, Le;
            const ee = Me;
            Ve.WO(ee);
            const Pe = new Set(ee.baf2RxPlanList.map((ee => {
              let [Me, Pe, Be] = ee;
              return `${Me},${Pe},${Be}`
            })));
            qe.retain(Pe);
            const Be = null === (Ge = Qe.get()) || void 0 === Ge ? void 0 : Ge.kind,
              fe = "reactor" === Be ? null === (ye = Ce.get()) || void 0 === ye ? void 0 : ye.status.baf2RxAt : "battery" === Be ? null === (Le = We.get()) || void 0 === Le ? void 0 : Le.status.baf2BatAt : void 0;
            fe && IM.has(fe.join(",")) && !Pe.has(fe.join(",")) && rM(), IM = Pe
          } else if ("baf2RxStatus" === ee) {
            const ee = Me;
            Ce.set(ee), ee.baf2RxOpen && (SM({
              kind: "reactor"
            }), (0, Rf.I)())
          } else if ("baf2BatStatus" === ee) {
            const ee = Me;
            We.set(ee), ee.baf2BatOpen && (SM({
              kind: "battery"
            }), (0, Rf.I)())
          } else if ("baf2RxAlarm" === ee) qe.WO(Me);
          else if ("baf2Bomb" === ee) ce.WO(Me, Oe.getPositionView(Ee));
          else if ("baf2Fallout" === ee) se.WO(Me);
          else if ("baf2ColBeams" === ee) te.onBeams(Me);
          else if ("baf2ColStatus" === ee) {
            const ee = Me;
            var Te, xe;
            if (te.onStatus(ee), ee.baf2ColOpen) te.onOpen(null !== (Te = null === (xe = Oe.Pfe(Ee)) || void 0 === xe ? void 0 : xe.name) && void 0 !== Te ? Te : null), SM({
              kind: "collider"
            }), (0, Rf.I)()
          } else if ("baf2Terminal" === ee) {
            const ee = Me;
            var He;
            if (Je.apply(ee)) ee.baf2TermReset && (SM({
              kind: "terminal"
            }), (0, Rf.I)());
            else "terminal" === (null === (He = Qe.get()) || void 0 === He ? void 0 : He.kind) && (Qe.set(null), (0, Rf.n)())
          } else if ("baf2Core" === ee) {
            var ze;
            const ee = Me;
            if (Fe(!0 === ee.baf2CoreNuclear), function(ee, Me) {
                return "core" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Me.baf2CoreTier > ee.core.message.baf2CoreTier
              }(Qe.get(), ee)) return void(0, Rf.n)();
            if (ee.baf2CoreRefresh && "core" !== (null === (ze = Qe.get()) || void 0 === ze ? void 0 : ze.kind)) return;
            SM({
              kind: "core",
              core: ku(ee, Ze)
            }), ee.baf2CoreRefresh || (0, Rf.I)()
          } else if ("baf2WrenchUndo" === ee) {
            const {
              baf2WrenchPos: ee,
              baf2WrenchBlock: Pe
            } = Me;
            Oe.HO(ee[0], ee[1], ee[2], Pe)
          } else if ("baf2Toast" === ee) {
            const ee = Me;
            Ye.heard(performance.now(), ee.baf2ToastMs), re.show(ee)
          } else if ("baf2Area" === ee) De.arrive(Me, null !== Qe.get());
          else if ("baf2Quest" === ee) {
            const ee = Me;
            Fe(!0 === ee.baf2QuestNuclear), Se.set(ee, function(ee, Me) {
              var Pe, Be, fe, Ee, Ne;
              const Qe = [];
              for (const [, , Ue, , , , , , Ke, ke] of ee.baf2QuestSteps) null !== Ue && Qe.push(Ue), Qe.push(...null !== Ke && void 0 !== Ke ? Ke : [], ...null !== ke && void 0 !== ke ? ke : []);
              ee.baf2QuestReward && Qe.push(ee.baf2QuestReward);
              const Fe = null === (Pe = ee.baf2QuestSide) || void 0 === Pe ? void 0 : Pe[2][2];
              Fe && Qe.push(Fe), Qe.push(...null !== (Be = null === (fe = ee.baf2QuestSide) || void 0 === fe ? void 0 : fe[2][8]) && void 0 !== Be ? Be : [], ...null !== (Ee = null === (Ne = ee.baf2QuestSide) || void 0 === Ne ? void 0 : Ne[2][9]) && void 0 !== Ee ? Ee : []);
              for (const [Ue] of null !== (ge = ee.baf2QuestAlso) && void 0 !== ge ? ge : []) {
                var ge;
                Qe.push(Ue)
              }
              return Me(Qe)
            }(ee, Ze)), fu(ee.baf2QuestTier)
          } else if ("baf2Route" === ee) ! function(ee, Me) {
            let {
              baf2RouteCells: Pe,
              baf2RouteInto: Be
            } = Me;
            0 !== Pe.length && Be ? ee.setRouteChevrons({
              cells: Pe.map(((ee, Me) => {
                const [fe, , Ee] = function(ee, Me, Pe) {
                  const Be = Pe + 1 < ee.length ? ee[Pe + 1] : Me;
                  return [Be[0] - ee[Pe][0], 0, Be[2] - ee[Pe][2]]
                }(Pe, Be, Me);
                return {
                  pos: ee,
                  way: [fe, Ee]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ee.setRouteChevrons(null)
          }(Oe, Me);
          else if ("baf2QuestBook" === ee) Se.setBook(Me);
          else if ("baf2Stalls" === ee) ie.set(Me.baf2StallCells);
          else if (ee === mP.m) me.onMoves(Me);
          else if (ee === mP.h) me.onLines(Me);
          else if ("baf2Labels" === ee) Ae.WO(Me);
          else if ("baf2DropMap" === ee) SM({
            kind: "dropMap",
            dropMap: Me
          }), (0, Rf.I)();
          else if ("baf2Islands" === ee) {
            var je, eM;
            const ee = Me;
            if (Re.syncIslandEdits(ee.baf2IslandsAnswered), !ee.baf2IslandsOpen && "islands" !== (null === (je = Qe.get()) || void 0 === je ? void 0 : je.kind)) return;
            if (ee.baf2IslandsOpen) {
              var MM, PM;
              const Me = uf.d.get("openEverythingMenuName"),
                Pe = Re.sent() >= mM,
                Be = "other" !== (iM = {
                  askedAtMs: dM,
                  askSent: Pe,
                  reaskedAtMs: OM,
                  nowMs: Date.now(),
                  panel: null !== (MM = null === (PM = Qe.get()) || void 0 === PM ? void 0 : PM.kind) && void 0 !== MM ? MM : null,
                  inGameMenu: uf.d.get("openInGameMenuName"),
                  everythingMenu: null === Me ? null : Me === KP.r.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== ee.baf2IslandsFocusInvite
                }).everythingMenu && (!!iM.focusInvite || "islands" === iM.panel && "clientGame" === iM.inGameMenu || !(iM.nowMs - iM.reaskedAtMs < vg) && (iM.askSent && iM.nowMs - iM.askedAtMs < vg ? "core" === iM.panel && "clientGame" === iM.inGameMenu && null === iM.everythingMenu : "shop" === iM.everythingMenu || null === iM.inGameMenu));
              if (Pe && (dM = -1 / 0), OM = -1 / 0, !Be) return void uM()
            }
            const Pe = (fM = ee.baf2IslandsOpen, EM = "islands" === (null === (eM = Qe.get()) || void 0 === eM ? void 0 : eM.kind), UM = RM, KM = Date.now(), fM && !EM && KM - UM < vg);
            SM({
              kind: "islands",
              islands: ee,
              arrivedAtMs: Date.now(),
              backToCore: ng(Qe.get())
            }), Pe && (RM = -1 / 0, OM = Date.now(), Re.send(pe)), ee.baf2IslandsOpen && ("clientGame" !== uf.d.get("openInGameMenuName") && (0, Zf.g)(), (0, Rf.I)())
          } else if ("baf2CoopTransfer" === ee) {
            var BM;
            const ee = Me;
            ee.baf2TransferOn ? (SM({
              kind: "transfer",
              transfer: ee,
              arrivedAtMs: Date.now()
            }), (0, Rf.I)()) : "transfer" === (null === (BM = Qe.get()) || void 0 === BM ? void 0 : BM.kind) && (0, Rf.n)()
          } else "baf2IslandLeft" === ee ? (De.dropHeld(), null !== Qe.get() && rM(), "inventory" === uf.d.get("openInGameMenuName") && (0, Zf.g)()) : "baf2Arc" === ee ? NM.WO(Oe, Me) : "baf2Blade" === ee ? QM.onBlade(Oe, Me) : "baf2JetFlame" === ee ? FM.WO(Oe, Me) : "baf2GearPower" === ee && gM.WO(Me);
          var fM, EM, UM, KM, iM
        }
      };
      return bM
    }
  },
  41036: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(36133),
      Ee = Pe(4737);

    function Ne(ee) {
      const Me = (0, Ee.e)(ee);
      return (0, Be.Vb)(ee, void 0 === Me ? void 0 : (0, fe.displayNameOf)(Me))
    }

    function Qe(ee, Me) {
      return ee(Ne(Me))
    }
  },
  41074: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      const Be = new Set,
        fe = new ResizeObserver(Pe),
        Ee = () => {
          const Me = new Set(document.querySelectorAll(ee));
          let Ee = !1;
          for (const ee of Be) Me.has(ee) || (fe.unobserve(ee), Be.delete(ee), Ee = !0);
          for (const ee of Me) Be.has(ee) || (fe.observe(ee), Ne.observe(ee, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Be.add(ee));
          Ee && Pe()
        },
        Ne = new MutationObserver((Me => {
          Me.some((ee => "attributes" === ee.type)) && Pe(), Me.some((Me => function(ee, Me, Pe) {
            if ("childList" !== ee.type) return !1;
            for (const Be of ee.addedNodes)
              if (Be instanceof Element && (Be.matches(Me) || Be.querySelector(Me))) return !0;
            for (const Be of ee.removedNodes)
              if (Be instanceof Element)
                for (const ee of Pe)
                  if (Be.contains(ee)) return !0;
            return !1
          }(Me, ee, Be))) && Ee()
        }));
      Ne.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Qe of Me) fe.observe(Qe);
      return window.addEventListener("resize", Pe), Ee(), Pe(), () => {
        fe.disconnect(), Ne.disconnect(), window.removeEventListener("resize", Pe)
      }
    }
    Pe.d(Me, {
      c: () => Be
    })
  },
  41053: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = Pe(41046);
    const fe = 5,
      Ee = [0, 0, 0],
      Ne = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Qe(ee, Me, Pe, Qe, Fe, ge) {
      let [Ue, Ke, ke] = Qe;
      const ie = (Ue + .5 - Pe[0]) ** 2 + (Ke - Pe[1]) ** 2 + (ke + .5 - Pe[2]) ** 2;
      let de = null;
      ie <= ge ** 2 && (Ee[0] = Ue + .5, Ee[1] = Ke + Fe, Ee[2] = ke + .5, de = Me.projectWorldPosToViewport(Ee));
      const me = null !== de && de.x > -fe && de.x < 100 + fe && de.y > -fe && de.y < 100 + fe;
      return (0, Be.g)(ee, !me), me ? (Ne.x = de.x, Ne.y = de.y, Ne.distSq = ie, Ne) : null
    }
  },
  41041: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => Qe,
      l: () => Ne
    });
    var Be = Pe(869);
    const fe = "(max-height: 420px), (max-width: 650px)";

    function Ee() {
      return (0, Be.d)(fe)
    }

    function Ne(ee) {
      return (0, Be.l)(fe, ee)
    }

    function Qe() {
      return (0, Be.h)(fe)
    }
  },
  41046: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee) {
      let Me = Be.get(ee);
      return Me || (Me = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Be.set(ee, Me)), Me
    }

    function Ee(ee, Me) {
      const Pe = fe(ee);
      Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
    }

    function Ne(ee, Me, Pe) {
      const Be = fe(ee);
      Be.x === Me && Be.y === Pe || (Be.x = Me, Be.y = Pe, ee.style.translate = `${Me}vw ${Pe}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);