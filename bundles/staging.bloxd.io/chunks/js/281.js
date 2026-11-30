export const id = 281;
export const ids = [281];
export const modules = {
  40582: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(40585);
    const aC = [0, 0, 0];
    class PC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
        this.pool = CC, this.origin = DC, this.count = 0, this.free = []
      }
      take() {
        var CC;
        const DC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
        return DC >= this.pool.mc && this.pool.grow(Math.max(2 * this.pool.mc, DC + 1)), this.hide(DC), DC
      }
      release(CC) {
        this.hide(CC), this.free.push(CC)
      }
      write(CC, DC, lC, aC) {
        const {
          records: PC
        } = this.pool, {
          origin: AC
        } = this, KC = CC * oC.b;
        PC[KC] = DC - AC[0], PC[KC + 1] = lC - AC[1], PC[KC + 2] = aC - AC[2], PC[KC + oC.e] = 0, this.pool.markDirty(CC)
      }
      hide(CC) {
        this.pool.records[CC * oC.b + oC.e] = 1, this.pool.markDirty(CC)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class AC {
      constructor(CC, DC, lC) {
        this.api = CC, this.model = DC, this.initialCapacity = lC, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(CC) {
        let DC = this.kinds.get(CC);
        if (void 0 === DC) {
          const lC = this.api.createInstancePool({
            ...this.model,
            item: CC
          }, this.initialCapacity);
          null === lC || void 0 === lC || lC.setOrigin(this.origin[0], this.origin[1], this.origin[2]), DC = lC && new PC(lC, this.origin), this.kinds.set(CC, DC)
        }
        return DC
      }
      follow(CC) {
        const {
          origin: DC
        } = this;
        if (Math.abs(CC[0] - DC[0]) <= 512 && Math.abs(CC[1] - DC[1]) <= 512 && Math.abs(CC[2] - DC[2]) <= 512) return !1;
        DC[0] = Math.floor(CC[0]), DC[1] = Math.floor(CC[1]), DC[2] = Math.floor(CC[2]);
        for (const lC of this.kinds.values()) null === lC || void 0 === lC || lC.pool.setOrigin(DC[0], DC[1], DC[2]);
        return !0
      }
      commit() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.commit()
      }
      dispose() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.dispose();
        this.kinds.clear()
      }
    }
  },
  40598: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      g: () => KC,
      k: () => LC
    });
    const oC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      aC = [0, 1, 2, 0, 2, 3],
      PC = [4, 5];

    function AC(CC, DC, lC, oC, aC) {
      for (let AC = 0; AC < 6; AC++) PC.includes(AC) === aC && vC(CC, DC, lC, oC, AC)
    }

    function KC(CC, DC, lC, oC) {
      for (let aC = 0; aC < 6; aC++) vC(CC, DC, lC, oC, aC)
    }

    function LC(CC, DC, lC, PC, AC) {
      for (let KC = 0; KC < 6; KC++)
        for (const LC of [0, 1]) {
          const [vC, bC, cC] = [LC + 2, LC + 1, (LC + 3) % 4], hC = CC.length / 3;
          for (const [DC, aC] of [
              [LC, bC],
              [vC, bC],
              [vC, cC],
              [LC, cC]
            ])
            for (let LC = 0; LC < 3; LC++) {
              const vC = oC[3 * (4 * KC + DC) + LC],
                bC = oC[3 * (4 * KC + aC) + LC];
              CC.push((vC + (bC - vC) * AC) * PC / 2 + lC[LC])
            }
          for (const CC of aC) DC.push(hC + CC)
        }
    }

    function vC(CC, DC, lC, PC, AC) {
      let [KC, LC, vC] = lC, [bC, cC, hC] = PC;
      const kC = CC.length / 3;
      for (let aC = 4 * AC; aC < 4 * AC + 4; aC++) CC.push(oC[3 * aC] * bC / 2 + KC, oC[3 * aC + 1] * cC / 2 + LC, oC[3 * aC + 2] * hC / 2 + vC);
      for (const oC of aC) DC.push(kC + oC)
    }
  },
  40554: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => bX
    });
    var oC = lC(81);
    const aC = [{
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
      PC = 10;
    let AC = !0;

    function KC() {
      return AC
    }

    function LC(CC) {
      AC = CC
    }
    const vC = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function bC() {
      return AC ? aC.length : PC
    }

    function cC(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = aC[CC - 1]) || void 0 === lC ? void 0 : lC.reactorTier) && void 0 !== DC ? DC : 0
    }

    function hC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cC(CC) > 0;
      return lC && !AC ? "hidden" : CC <= DC ? "open" : lC ? DC < 5 ? "hidden" : DC < PC ? "teaser" : "locked" : "locked"
    }

    function kC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: oC,
        n: aC
      } = yC(CC);
      return {
        key: DC[oC],
        params: {
          [oC]: lC ? String(aC) : aC
        }
      }
    }
    const QC = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function rC(CC, DC) {
      return cC(CC) > 0 && DC < PC
    }

    function yC(CC) {
      const DC = cC(CC);
      if (DC > 0) return {
        kind: "atomic",
        n: DC,
        short: `A${DC}`
      };
      const lC = function(CC) {
        return CC >= 6 && CC <= 10 ? CC - 6 + 1 : 0
      }(CC);
      return lC > 0 ? {
        kind: "stage",
        n: lC,
        short: `S${lC}`
      } : {
        kind: "tier",
        n: CC,
        short: String(CC)
      }
    }

    function iC(CC) {
      return aC[Math.max(1, Math.min(CC, aC.length)) - 1]
    }

    function XC(CC, DC) {
      return CC < DC ? function(CC) {
        var DC;
        return null !== (DC = aC[CC]) && void 0 !== DC ? DC : null
      }(CC) : null
    }
    const RC = "baf2coresubmit",
      EC = "baf2corebankpause",
      xC = "baf2coredeposit",
      nC = "baf2corechargepause";

    function wC(CC) {
      var DC;
      return null !== (DC = CC.baf2CoreOpen) && void 0 !== DC ? DC : PC
    }
    const uC = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function jC(CC) {
      return uC.includes(CC)
    }
    const SC = (CC, DC) => DC.map((DC => [DC, [CC]])),
      BC = Object.fromEntries([...SC("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...SC("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...SC("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...SC("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...SC("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...SC("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...SC("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...SC("Parts Bench", ["Focus Lens"]), ...SC("Machine Bench", ["Laser", "Collider"]), ...SC("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...SC("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...SC("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...SC("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...SC("Tool Bench", ["Mob Cage"]), ...SC("Tool Bench", ["Pocket Terminal"]), ...SC("Tool Bench", ["Comet Beacon"]), ...SC("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function sC(CC) {
      var DC;
      return null !== (DC = BC[CC]) && void 0 !== DC ? DC : ["Workbench"]
    }

    function ZC(CC) {
      return sC(CC)[0]
    }
    aC.slice(1).map(((CC, DC) => `Core Tier ${DC+2}`));
    var UC = lC(10709);
    const TC = ["on", "hud", "off"];

    function dC(CC) {
      return "on" === CC
    }
    var MC = lC(382);
    const IC = "Mob Farm",
      eC = {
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
      qC = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      tC = {
        1: 20,
        2: 60,
        3: 120
      },
      FC = "baf2farmvoid",
      JC = "Caged ",
      OC = " Spawner Block";

    function VC(CC) {
      return `lifeform:${(0,MC.we)(CC)}`
    }

    function HC(CC) {
      if (!CC) return null;
      if (CC.startsWith(JC)) {
        const DC = CC.slice(6);
        return qC.includes(DC) ? DC : null
      }
      if (CC.endsWith(OC)) {
        const DC = CC.slice(0, -14);
        return void 0 !== eC[DC] ? DC : null
      }
      return null
    }

    function WC(CC) {
      return !0 === CC.mobFarm
    }

    function mC(CC, DC) {
      return tC[eC[DC]] * CC.opMs / 1e3
    }
    const fC = new Map;
    const GC = "baf2islands",
      gC = "baf2islandnew";

    function zC(CC) {
      const DC = aC.findIndex((DC => DC.unlocks.includes(CC)));
      return DC < 0 ? 1 : DC + 1
    }

    function YC(CC) {
      return Math.floor(CC).toLocaleString("en-US")
    }
    var NC = lC(40497);
    const pC = "baf2terminaltake",
      CD = "baf2terminalput",
      DD = ["one", "stack", "fill"];

    function lD(CC, DC, lC) {
      return `${pC} ${CC} ${DC} ${lC}`
    }

    function oD(CC, DC, lC) {
      return `${CD} ${CC} ${DC} ${lC}`
    }

    function aD(CC) {
      return `${CD} ${CC}`
    }
    const PD = [
      [`${pC} `, "take"],
      [`${CD} `, "put"]
    ];

    function AD(CC) {
      const DC = PD.find((DC => {
        let [lC] = DC;
        return CC.startsWith(lC)
      }));
      if (!DC) return null;
      const [lC, oC] = DC, [aC, PC, ...AC] = CC.slice(lC.length).trim().split(" "), KC = Number(aC);
      if (!Number.isSafeInteger(KC) || KC <= 0) return null;
      if ("put" === oC && void 0 === PC) return {
        kind: "putAll",
        seq: KC
      };
      const LC = function(CC) {
        if (DD.includes(CC)) return CC;
        const DC = Number(CC);
        return /^\d+$/.test(CC) && Number.isSafeInteger(DC) && DC > 0 ? DC : null
      }(null !== PC && void 0 !== PC ? PC : "");
      return null === LC || 0 === AC.length ? null : {
        kind: oC,
        seq: KC,
        mode: LC,
        item: AC.join(" ")
      }
    }

    function KD(CC, DC) {
      const lC = "number" === typeof CC ? CC : "one" === CC ? 1 : "stack" === CC ? 99 : DC;
      return Math.min(DC, lC)
    }

    function LD(CC, DC) {
      const lC = CC => "number" === typeof CC ? CC : "one" === CC ? 1 : 99;
      return "fill" === CC || "fill" === DC ? "fill" : lC(CC) + lC(DC)
    }

    function vD(CC, DC) {
      const lC = AD(CC),
        oC = AD(DC),
        aC = lC && oC ? function(CC, DC) {
          return "take" === CC.kind || "take" === DC.kind ? "take" === CC.kind && "take" === DC.kind && CC.item === DC.item ? {
            ...DC,
            mode: LD(CC.mode, DC.mode)
          } : null : "putAll" === CC.kind || "putAll" === DC.kind ? {
            kind: "putAll",
            seq: DC.seq
          } : CC.item === DC.item ? {
            ...DC,
            mode: LD(CC.mode, DC.mode)
          } : null
        }(lC, oC) : null;
      return aC ? "putAll" === (PC = aC).kind ? aD(PC.seq) : "put" === PC.kind ? oD(PC.seq, PC.mode, PC.item) : lD(PC.seq, PC.mode, PC.item) : null;
      var PC
    }
    const bD = "baf2rx";

    function cD(CC, DC) {
      for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
      return [bD, CC[0], CC[1], CC[2], DC, ...oC].join(" ")
    }
    const hD = 2,
      kD = 4,
      QD = 8,
      rD = 16,
      yD = 32,
      iD = 64,
      XD = 128,
      RD = 256,
      ED = 512,
      xD = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      nD = [{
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
    const wD = "Biomass",
      uD = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function jD(CC) {
      return {
        input: wD,
        inputAmount: 1,
        output: CC,
        outputAmount: 1
      }
    }
    const SD = "baf2synth",
      BD = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      sD = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      ZD = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      UD = function(CC, DC) {
        return {
          input: CC,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: DC,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      TD = function(CC, DC) {
        return {
          ...UD(CC, DC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      dD = sD.map((CC => TD(CC, "Biomass", 2))),
      MD = {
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
          recipes: [UD("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), UD("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), UD("Raw Gold", "Gold Grit", 2), UD("Messy Stone", "Sand"), UD("Gravel", "Sand"), UD("Raw Voltite", "Voltite Dust", 2), UD("Moonstone", "Moonstone Dust", 4), UD("Wheat Seeds", "Fertiliser"), UD("Raw Uranium", "Uranium Grit", 2), TD("Mossy Messy Stone", "Sand"), ...dD],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [UD("Iron Grit", "Iron Bar"), UD("Copper Grit", "Copper Bar"), UD("Gold Grit", "Gold Bar"), UD("Raw Iron", "Iron Bar"), UD("Raw Copper", "Copper Bar"), UD("Raw Gold", "Gold Bar"), UD("Sand", "Glass"), UD("Messy Stone", "Stone"), ...MC.dd.map((CC => UD(CC, "Charcoal", 1, 4))), UD("Wheat", "Bread", 1, 2), ...sD.map(((CC, DC) => TD(CC, ZD[DC])))],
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
          recipes: [UD("Iron Bar", "Iron Plate"), UD("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [UD("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [UD("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [UD("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), UD("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), UD("Raw Gold", "Gold Grit", 3), UD("Raw Voltite", "Voltite Dust", 3), UD("Messy Stone", "Sand", 2), UD("Gravel", "Sand", 2), UD("Moonstone", "Moonstone Dust", 6), UD("Raw Uranium", "Uranium Grit", 3), TD("Mossy Messy Stone", "Sand", 2), ...dD],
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
          table: xD
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [UD("Coal", "Diamond", 1, 24), UD("Voltite Dust", "Moonstone", 1, 12)],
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
        ...NC.i
      },
      ID = {
        Crusher: [UD("Spent Pellet", "Glow Dust"), UD("Wheat Seeds", "Biomass"), UD("Wheat", "Biomass"), UD("Dead Bush", "Biomass"), UD("Dusk Moss", "Biomass"), UD("Rotten Flesh", "Biomass"), UD("Bone", "Biomass", 2)],
        "Shatter Mill": [UD("Spent Pellet", "Glow Dust"), UD("Wheat Seeds", "Biomass"), UD("Wheat", "Biomass"), UD("Dead Bush", "Biomass"), UD("Dusk Moss", "Biomass"), UD("Rotten Flesh", "Biomass"), UD("Bone", "Biomass", 2), ...MC.dd.map((CC => UD(CC, "Biomass")))],
        Smelter: [UD("Biomass", "Fertiliser", 2)],
        Press: [UD("Coal", "Graphite", 1, 4)]
      },
      eD = "Power Coupler",
      qD = "Advanced Coupler",
      tD = "Nova Coupler",
      FD = [{
        item: eD,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: qD,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: tD,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const JD = new Map;

    function OD(CC) {
      var DC, lC;
      return null !== (DC = null !== (lC = CC.fuelSlot) && void 0 !== lC ? lC : CC.couplerSlot) && void 0 !== DC ? DC : null
    }

    function VD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!CC.couplable) throw new Error(`${CC.kind} takes no Power Coupler`);
      let lC = JD.get(CC);
      lC || (lC = [], JD.set(CC, lC));
      let oC = lC[DC];
      if (!oC) {
        var aC;
        const {
          divisor: PC,
          powerPerS: AC
        } = FD[DC - 1], KC = CC.opMs / PC, LC = void 0 !== CC.fluidMade || void 0 !== CC.cryoMade ? CC.powerPerOp : AC * KC / 1e3;
        oC = {
          ...CC,
          fuelSlot: null,
          couplerSlot: null !== (aC = OD(CC)) && void 0 !== aC ? aC : void 0,
          opMs: KC,
          powerPerOp: LC,
          coupled: !0
        }, DC > 1 && (oC = {
          ...oC,
          couplerLevel: DC
        }), lC[DC] = oC
      }
      return oC
    }
    const HD = new Map;
    const WD = new Map;

    function mD(CC, DC) {
      if (null === DC || (lC = DC, !uD.includes(lC))) return CC;
      var lC;
      let oC = WD.get(DC);
      return oC || (oC = {
        ...CC,
        recipes: [jD(DC)]
      }, WD.set(DC, oC)), oC
    }

    function fD(CC) {
      return !0 === CC.synth
    }
    const GD = (CC, DC, lC, oC) => ({
        output: CC,
        outputAmount: DC,
        tier: lC,
        inputs: oC.map((CC => {
          let [DC, lC] = CC;
          return {
            item: DC,
            amount: lC
          }
        }))
      }),
      gD = Object.fromEntries([GD("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), GD("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), GD("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), GD("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), GD("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), GD("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), GD("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), GD("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), GD("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), GD("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), GD("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), GD("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), GD("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), GD("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), GD("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), GD("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), GD("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), GD("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), GD("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), GD("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), GD("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), GD("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), GD("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), GD("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), GD("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), GD("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), GD("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), GD("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), GD("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), GD("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((CC => [CC.output, CC]))),
      zD = new Map;

    function YD(CC, DC) {
      let lC = MD[CC];
      if (DC.atomic && (lC = function(CC) {
          const DC = ID[CC.kind];
          if (!DC) return CC;
          let lC = HD.get(CC.kind);
          if (!lC) {
            const oC = new Set(DC.map((CC => CC.input))),
              aC = CC.recipes.filter((CC => !oC.has(CC.input)));
            lC = {
              ...CC,
              recipes: [...aC, ...DC]
            }, HD.set(CC.kind, lC)
          }
          return lC
        }(lC)), lC.synth) return mD(lC, DC.taught);
      if (DC.coupled && lC.couplable) return VD(lC, DC.level);
      const oC = lC.inputSlots && null !== DC.taught ? gD[DC.taught] : void 0;
      if (!oC) return lC;
      const aC = `${CC}|${oC.output}`;
      let PC = zD.get(aC);
      return PC || (PC = {
        ...lC,
        bench: oC
      }, zD.set(aC, PC)), PC
    }
    const ND = ["Diamond", "Moonstone"];

    function pD(CC) {
      return new Set(CC.flatMap((CC => CC.bonus ? [CC.output, CC.bonus.item] : [CC.output])).filter((CC => !ND.includes(CC))))
    }
    const Cl = Object.values(MD).flatMap((CC => CC.recipes));
    pD(Cl.filter((CC => !0 !== CC.nuclear))), pD([...Cl.filter((CC => !0 === CC.nuclear)), ...Object.values(ID).flat()]);

    function Dl(CC) {
      return null === CC.inputSlot && void 0 === CC.inputSlots && void 0 === CC.powerMade && void 0 === CC.fluidMade && !CC.treeCutter && void 0 === CC.table
    }

    function ll(CC) {
      return !0 === CC.treeCutter
    }
    const ol = ["Voltite Cell"];

    function al(CC) {
      var DC, lC;
      return null !== (DC = null === (lC = CC.fuels) || void 0 === lC ? void 0 : lC.some((CC => ol.includes(CC)))) && void 0 !== DC && DC
    }
    const Pl = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(MC.dd.map((CC => [CC, 8e3]))),
        ...Object.fromEntries(MC.Hd.map((CC => [CC, 2e3]))),
        "Voltite Cell": 12e4
      },
      Al = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Kl = {
        "Uranium Deposit": 4e3
      };

    function Ll(CC) {
      var DC;
      return null !== (DC = Object.keys(Al).find((DC => Al[DC] === CC))) && void 0 !== DC ? DC : null
    }

    function vl(CC) {
      return BD.includes(CC)
    }

    function bl(CC) {
      return !0 !== CC.nuclear || KC()
    }
    var cl = lC(368);
    var hl = lC(10787),
      kl = lC(10714),
      Ql = lC(10796),
      rl = lC(10778);
    const yl = "Reactor Controller",
      il = "Reactor Port",
      Xl = "Battery Cell",
      Rl = ["fuel", "water", "waste"],
      El = {
        fuel: il,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      xl = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      nl = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      wl = "Reactor Frame",
      ul = "Reactor Glass",
      jl = {
        edge: [wl],
        cap: [ul, il],
        wall: [ul, il],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [yl]
      },
      Sl = {
        edge: [Xl],
        cap: [Xl],
        wall: [Xl],
        inside: [Xl],
        ctrl: [Xl]
      },
      Bl = ["edge", "cap", "wall", "inside"],
      sl = ["Reactor Slag"];

    function Zl(CC) {
      return sl.includes(Ul(CC))
    }

    function Ul(CC) {
      const DC = CC.indexOf("|");
      return DC < 0 ? CC : CC.slice(0, DC)
    }

    function Tl(CC) {
      return Ul(CC) === yl ? "reactor" : null
    }

    function dl(CC) {
      return Ul(CC) !== il ? null : CC.endsWith("|Water") ? "water" : CC.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Ml(CC) {
      const DC = dl(CC);
      return null === DC ? null : ql(El[Rl[(Rl.indexOf(DC) + 1) % Rl.length]], function(CC) {
        return CC.includes(Il)
      }(CC))
    }
    const Il = "|meta|rot1|Formed",
      el = new Set([wl, ul, il]);

    function ql(CC, DC) {
      var lC;
      const oC = Ul(CC);
      if (!el.has(oC)) return CC;
      if (oC !== il) return DC ? oC + Il : oC;
      const aC = null !== (lC = dl(CC)) && void 0 !== lC ? lC : "fuel";
      return DC ? "fuel" === aC ? oC + Il : `${oC}${Il}|${"water"===aC?"Water":"Waste"}` : El[aC]
    }

    function tl(CC, DC) {
      const lC = ao(CC, DC);
      if ("Air" === lC) return !1;
      const oC = "reactor" === CC ? jl : Sl;
      return Bl.some((CC => oC[CC].includes(lC))) || "reactor" === CC && sl.includes(lC)
    }

    function Fl(CC) {
      return nl[CC]
    }

    function Jl(CC) {
      var DC;
      return null !== (DC = xl[CC]) && void 0 !== DC ? DC : xl[1]
    }

    function Ol(CC) {
      const [DC, , lC] = Jl(CC);
      return [lC, 0, -DC]
    }

    function Vl(CC, DC, lC, oC, aC, PC) {
      return {
        ctrl: [CC[0], CC[1], CC[2]],
        rot: xl[DC] ? DC : 1,
        w: lC,
        h: oC,
        d: aC,
        cu: PC[0],
        cv: PC[1]
      }
    }

    function Hl(CC, DC) {
      return "reactor" === CC ? [Math.floor((DC - 1) / 2), 0] : [0, 0]
    }

    function Wl(CC, DC, lC, oC, aC) {
      let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC.rot;
      if (lC === CC.w && oC === CC.h && aC === CC.d && PC === CC.rot) return CC;
      const [AC] = Hl(DC, CC.w);
      if (CC.cu === AC && CC.cv <= 1) return Vl(CC.ctrl, PC, lC, oC, aC, Hl(DC, lC));
      const KC = (CC, DC) => Math.max(1, Math.min(DC, CC));
      return Vl(CC.ctrl, PC, lC, oC, aC, [KC(CC.cu, lC - 2), 0 === CC.cv ? 0 : KC(CC.cv, oC - 2)])
    }
    const ml = 11,
      fl = 2 * ml + 1;
    new Uint8Array(fl * fl * fl);

    function Gl(CC) {
      return CC.w * CC.h * CC.d
    }

    function gl(CC) {
      const DC = Ol(CC.rot);
      return [CC.ctrl[0] - DC[0] * CC.cu, CC.ctrl[1] - CC.cv, CC.ctrl[2] - DC[2] * CC.cu]
    }

    function zl(CC) {
      return CC.cv * CC.d * CC.w + CC.cu
    }

    function Yl(CC, DC) {
      const lC = DC % CC.w,
        oC = Math.floor(DC / CC.w) % CC.d;
      return [lC, Math.floor(DC / (CC.w * CC.d)), oC]
    }

    function Nl(CC, DC) {
      const [lC, oC, aC] = Yl(CC, DC), PC = gl(CC), AC = Jl(CC.rot), KC = Ol(CC.rot);
      return [PC[0] + KC[0] * lC - AC[0] * aC, PC[1] + oC, PC[2] + KC[2] * lC - AC[2] * aC]
    }

    function pl(CC, DC) {
      const lC = gl(CC),
        oC = Jl(CC.rot),
        aC = Ol(CC.rot),
        PC = DC[0] - lC[0],
        AC = DC[2] - lC[2],
        KC = PC * aC[0] + AC * aC[2],
        LC = -(PC * oC[0] + AC * oC[2]),
        vC = DC[1] - lC[1];
      return KC < 0 || KC >= CC.w || vC < 0 || vC >= CC.h || LC < 0 || LC >= CC.d ? -1 : (vC * CC.d + LC) * CC.w + KC
    }

    function Co(CC, DC) {
      if (DC === zl(CC)) return "ctrl";
      const [lC, oC, aC] = Yl(CC, DC), PC = 0 === oC || oC === CC.h - 1, AC = Number(0 === lC || lC === CC.w - 1) + Number(PC) + Number(0 === aC || aC === CC.d - 1);
      return AC >= 2 ? "edge" : 1 === AC ? PC ? "cap" : "wall" : "inside"
    }

    function Do(CC, DC) {
      const [lC, oC, aC] = Yl(CC, DC);
      return 0 === lC || lC === CC.w - 1 || 0 === oC || oC === CC.h - 1 || 0 === aC || aC === CC.d - 1 ? -1 : ((oC - 1) * (CC.d - 2) + (aC - 1)) * (CC.w - 2) + (lC - 1)
    }

    function oo(CC, DC) {
      const lC = CC.w - 2,
        oC = CC.d - 2,
        aC = DC % lC + 1,
        PC = Math.floor(DC / lC) % oC + 1;
      return ((Math.floor(DC / (lC * oC)) + 1) * CC.d + PC) * CC.w + aC
    }

    function ao(CC, DC) {
      const lC = Ul(DC);
      return "reactor" === CC && lC === yl ? wl : lC
    }

    function Po(CC, DC, lC) {
      const oC = "ctrl" === DC ? Ul(lC) : ao(CC, lC);
      return ("reactor" === CC ? jl : Sl)[DC].includes(oC) ? "ok" : "Air" === oC ? "missing" : tl(CC, lC) ? "wrong" : "blocked"
    }

    function Ao(CC, DC) {
      return "battery" === CC ? Xl : "inside" === DC ? null : function(CC, DC) {
        if ("inside" === DC || "ctrl" === DC || "battery" === CC) return null;
        return "edge" === DC ? wl : ul
      }(CC, DC)
    }
    const Ko = {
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
      Lo = "Collider",
      vo = "Laser",
      bo = "Star Alloy",
      co = "Glow Dust",
      ho = [Lo, "_Collider Focus"];

    function ko(CC) {
      return ho.indexOf(Ul(CC))
    }

    function Qo(CC) {
      return Ul(CC) === vo
    }

    function ro(CC) {
      return [
        [CC[0], CC[1], CC[2]],
        [CC[0], CC[1] + 1, CC[2]]
      ]
    }
    const yo = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function io(CC, DC, lC) {
      const oC = yo[DC];
      return [CC[0] + oC[0] * lC, CC[1], CC[2] + oC[2] * lC]
    }

    function Xo(CC, DC) {
      if (DC[1] !== CC[1]) return null;
      const lC = DC[0] - CC[0],
        oC = DC[2] - CC[2];
      if (0 !== lC === (0 !== oC)) return null;
      const aC = Math.abs(lC + oC);
      if (aC > Ko.LASER_D) return null;
      return {
        dir: oC < 0 ? 0 : lC > 0 ? 1 : oC > 0 ? 2 : 3,
        rL: aC
      }
    }

    function Ro(CC, DC, lC) {
      const oC = DC => Math.abs(CC[0] - DC[0]) <= 1 && Math.abs(CC[1] - DC[1]) <= 1;
      return oC(DC) || oC(lC)
    }

    function Eo(CC, DC) {
      return function(CC, DC, lC, oC) {
        return [0, 1, 2, 3].map((aC => {
          for (let PC = 1; PC <= Ko.LASER_D; PC++) {
            const AC = io(CC, aC, PC);
            if (Ro([AC[0], AC[2]], DC, lC) || !oC(AC)) return !1
          }
          return !0
        }))
      }(ro(CC)[1], DC.spawnXZ, DC.coreXZ, (CC => CC[1] >= hl.q && CC[1] < hl.q + hl.t && CC[0] >= DC.minXZ[0] && CC[0] <= DC.maxXZ[0] && CC[2] >= DC.minXZ[1] && CC[2] <= DC.maxXZ[1]))
    }
    const xo = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function no(CC) {
      return Math.max(48 + 16 * CC, iC(CC).machineAllowance)
    }
    const wo = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function uo(CC) {
      const DC = CC.split("|")[0];
      return wo.includes(DC) ? "Solar Panel" : DC === Ql.c ? "Fluid Pipe" : ko(DC) >= 0 ? "Collider" : (lC = DC, xo.includes(lC) ? DC : null);
      var lC
    }
    const jo = "buildAFactory2Game:solarPanelDescription";
    const So = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Bo(CC, DC) {
      var lC;
      return null !== (lC = So.find((lC => {
        var oC;
        return (null !== (oC = CC.level(lC)) && void 0 !== oC ? oC : 0) >= DC
      }))) && void 0 !== lC ? lC : null
    }
    const so = "buildAFactory2Game:";
    let Zo = null;
    const Uo = {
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
      To = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Mo = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Io = {
        "Loot Chest": `${so}lookRuinChestName`
      };

    function eo(CC, DC) {
      var lC, oC, aC;
      let PC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC;
      if ("Solar Panel" === uo(DC)) return {
        name: (0, MC.Ge)(CC.displayName("Solar Panel")),
        detail: jo,
        detailItem: null
      };
      const AC = DC.endsWith(" Ore"),
        LC = (Zo ??= new Set([...Object.keys((0, kl.j)()), ...Object.keys((0, Ql.p)())].map((CC => CC.split("|")[0]))), Zo).has(DC),
        vC = AC || LC ? null : function(CC) {
          var DC;
          return CC.endsWith(" Log") && !CC.startsWith("Barkless ") ? "lookLog" : CC.endsWith(" Sapling") ? "lookSapling" : CC.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (DC = Uo[CC]) && void 0 !== DC ? DC : null
        }(DC);
      if (!CC.isBlock(DC) || !AC && !LC && null === vC) return null;
      const bC = null !== (lC = Io[DC]) && void 0 !== lC ? lC : (0, MC.ac)(DC, null !== (oC = CC.displayName(PC)) && void 0 !== oC ? oC : CC.displayName(DC));
      if (null !== vC) return {
        name: bC,
        detail: `${so}${vC}`,
        detailItem: null
      };
      const cC = null !== (aC = To[DC]) && void 0 !== aC ? aC : KC() ? Mo[DC] : void 0;
      if (LC && void 0 !== cC) return {
        name: bC,
        detail: `${so}${cC}`,
        detailItem: null
      };
      const hC = Al[DC];
      if (void 0 !== hC) return {
        name: bC,
        detail: `${so}lookDeposit`,
        detailItem: (0, MC.ac)(hC, CC.displayName(hC))
      };
      const kC = CC.harvestLevel(DC);
      if (AC && "rock" === CC.harvestType(DC) && 0 !== kC) {
        const DC = Bo(CC, null !== kC && void 0 !== kC ? kC : 0);
        if (DC === So[0]) return {
          name: bC,
          detail: `${so}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== DC) return {
          name: bC,
          detail: `${so}lookPickaxe`,
          detailItem: (0, MC.ac)(DC, CC.displayName(DC))
        }
      }
      return {
        name: bC,
        detail: (0, MC.Ge)(CC.description(DC)),
        detailItem: null
      }
    }

    function qo(CC) {
      return CC < hl.q - 24
    }
    const to = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Fo = "Wrench",
      Jo = "Nova Wrench";

    function Oo(CC) {
      return CC === Fo || CC === Jo
    }
    const Vo = [...hl.N, "Belt Lift", "Belt Drop"];
    const Ho = ["Belt Lift", "Belt Drop"],
      Wo = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function mo(CC) {
      return CC.split("|")[0]
    }

    function fo(CC) {
      const DC = /\|rot(\d)/.exec(CC);
      return DC ? Number(DC[1]) : 1
    }

    function Go(CC) {
      return CC % 4 + 1
    }

    function go(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === DC && "" === lC ? CC : `${CC}|meta|rot${DC}${lC}`
    }

    function zo(CC) {
      return mo(CC) === hl.B ? (0, hl.X)(CC) ? "gateRight" : "gateLeft" : (0, hl.cb)(CC)
    }

    function Yo(CC) {
      const DC = mo(CC),
        lC = fo(CC);
      if (hl.N.includes(DC)) return (0, hl.R)(DC, Go(lC), null);
      if (DC === hl.g) return (0, hl.gb)(Go(lC), (0, hl.$)(CC));
      if (DC === hl.F) {
        const oC = Wo[(0, hl.cb)(CC)];
        return null === oC ? go(DC, Go(lC)) : go(DC, lC, hl.J[oC])
      }
      return DC === hl.B ? (0, hl.X)(CC) ? go(DC, Go(lC)) : go(DC, lC, hl.o) : rl.e.includes(DC) && !Ho.includes(DC) || vl(DC) ? go(DC, Go(lC)) : null
    }

    function No(CC) {
      return rl.e.includes(CC) || vl(CC) || null !== uo(CC)
    }

    function po(CC) {
      return "Solar Panel" === uo(CC)
    }
    const Ca = "buildAFactory2Game:",
      Da = {
        leftFront: `${Ca}lookSplitDetail_leftFront`,
        frontRight: `${Ca}lookSplitDetail_frontRight`,
        gateRight: `${Ca}lookGateDetail_gateRight`
      };

    function la(CC, DC) {
      var lC;
      let oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aC = zo(CC),
        PC = null === aC ? null : `${Ca}${aC.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${aC}`,
        AC = null === aC ? null : null !== (lC = Da[aC]) && void 0 !== lC ? lC : null;
      if (Oo(DC) && oC) {
        const lC = mo(CC);
        return DC === Jo && KC() && function(CC) {
          return Vo.includes(mo(CC))
        }(CC) ? {
          mode: PC,
          detail: AC,
          next: `${Ca}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: PC,
          detail: AC,
          next: No(lC) && !po(lC) ? `${Ca}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const LC = Oo(DC) ? Yo(CC) : null;
      if (null === LC) return {
        mode: PC,
        detail: AC,
        next: null,
        nextState: null
      };
      const vC = zo(LC);
      return null === vC || fo(LC) !== fo(CC) ? {
        mode: PC,
        detail: AC,
        next: `${Ca}lookWrenchTurn`,
        nextState: null
      } : {
        mode: PC,
        detail: AC,
        next: `${Ca}lookWrenchNext`,
        nextState: `${Ca}lookWrenchState_${vC}`
      }
    }
    const oa = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const aa = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Pa(CC) {
      return [0, 1, 2, 3].map((DC => 0 !== (CC & 1 << DC)))
    }

    function Aa(CC) {
      const DC = [];
      for (let lC = 8; lC + 2 < CC.length; lC += 3) DC.push([CC[lC], CC[lC + 1], CC[lC + 2]]);
      return {
        focus: [CC[0], CC[1], CC[2]],
        lasers: Pa(CC[3]),
        open: Pa(CC[4]),
        live: Pa(CC[5]),
        on: 1 === CC[6],
        state: aa[CC[7]],
        blockers: DC
      }
    }
    const Ka = "Arc Caster",
      La = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      va = (Object.values(La), "Jet Chestplate"),
      ba = "Nova Jet Chestplate",
      ca = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      ha = Object.values(ca);

    function ka(CC, DC, lC) {
      return Math.min(function(CC) {
        return KC() && cC(CC) >= 5 ? 20 : 10
      }(lC), Math.floor(function(CC, DC) {
        return Math.max(0, CC) + (KC() ? Math.max(0, DC) : 0)
      }(CC, DC) / 5))
    }

    function Qa(CC, DC, lC) {
      const oC = ka(DC, lC, CC),
        aC = cC(CC),
        PC = (aC >= 3 ? 55 : aC >= 1 ? 50 : CC >= 8 ? 45 : 30) + oC,
        AC = Math.max(100 + oC, 2 * PC);
      return {
        arcDamage: PC,
        arcPierce: CC >= 7 ? 2 : 1,
        arcChain: CC >= 10,
        barrierMax: (aC >= 4 ? 100 : aC >= 2 ? 90 : CC >= 9 ? 80 : CC >= 6 ? 60 : 40) + 5 * oC,
        barrierRegenPerS: aC >= 5 ? 20 : CC >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * oC,
        novaShieldRegenPerS: 32,
        bladeDamage: AC,
        bladePunch: Math.round(.5 * AC),
        forgeRank: oC
      }
    }
    const ra = {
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
    var ya = lC(38883),
      ia = lC(3603),
      Xa = lC(3597),
      Ra = lC(22),
      Ea = lC(1885),
      xa = lC(1214),
      na = lC.n(xa);

    function wa(CC) {
      return !0 === CC.field
    }
    const ua = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function ja(CC) {
      return ua.has(CC) ? `buildAFactory2Game:itemPlural_${(0,MC.we)(CC)}` : null
    }
    var Sa = lC(1312),
      Ba = lC(1581),
      sa = lC(2203),
      Za = lC(2186),
      Ua = lC(1644),
      Ta = lC(38874),
      da = lC(29),
      Ma = lC(38871);
    const Ia = "baf2QuestView",
      ea = "baf2PlayerY",
      qa = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class ta {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = CC, this.view = {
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
      set(CC, DC) {
        var lC, oC, aC, PC, AC, KC, LC, vC;
        const bC = JSON.stringify(CC.baf2QuestName) === JSON.stringify(this.view.name),
          cC = new Set(this.view.rows.filter((CC => CC.done)).map((CC => CC.id))),
          hC = new Set(this.view.rows.filter((CC => CC.justFinished)).map((CC => CC.id))),
          kC = CC.baf2QuestSide,
          QC = null !== kC && !0 === CC.baf2QuestSideFocus;
        let rC = !1,
          yC = 0;
        const iC = CC.baf2QuestSteps.map((CC => {
            const DC = fa(CC, qa.has(CC[0]) ? CC[0] : "" + yC++),
              lC = bC && DC.done && !cC.has(DC.id);
            return DC.justFinished = lC || bC && DC.done && hC.has(DC.id), rC ||= lC, DC
          })),
          XC = ma(iC);
        XC >= 0 && !QC && (iC[XC].current = !0);
        const RC = !bC && null !== CC.baf2QuestName,
          EC = JSON.stringify(kC && [kC[0], kC[1]]),
          xC = EC === JSON.stringify(null !== (lC = null === (oC = this.view.side) || void 0 === oC ? void 0 : oC.name) && void 0 !== lC ? lC : null),
          nC = null !== kC && !this.sidesSeen.has(EC);
        nC && this.sidesSeen.add(EC), this.serverTutorial = null !== (aC = CC.baf2QuestTutorial) && void 0 !== aC ? aC : "on", (null !== (PC = CC.baf2QuestTutorialSeq) && void 0 !== PC ? PC : 0) >= this.pickSeq && this.endPick();
        const wC = !bC || !xC || CC.baf2QuestTier !== this.view.tier;
        this.view = {
          name: CC.baf2QuestName,
          rows: iC,
          reward: CC.baf2QuestReward,
          goal: CC.baf2QuestGoal,
          pulse: this.view.pulse + (rC || RC ? 1 : 0),
          itemNames: DC,
          side: kC && {
            name: [kC[0], kC[1]],
            row: {
              ...fa(kC[2], "side"),
              current: QC
            },
            goal: null !== (AC = kC[3]) && void 0 !== AC ? AC : null
          },
          sideCameUpAt: nC ? Date.now() : this.view.sideCameUpAt,
          tier: CC.baf2QuestTier,
          core: CC.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (KC = CC.baf2QuestAlso) && void 0 !== KC ? KC : [],
          depth: null !== (LC = CC.baf2QuestDepth) && void 0 !== LC ? LC : null,
          tutorial: null !== (vC = this.pickedTutorial) && void 0 !== vC ? vC : this.serverTutorial,
          tutorialKnown: !0
        }, this.zb(), rC && this.scheduleClear(), wC && this.requestBook()
      }
      setTutorial(CC) {
        return this.endPick(), this.pickedTutorial = CC, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.zb()
        }), 1e4), this.view = {
          ...this.view,
          tutorial: CC
        }, this.zb(), this.pickSeq
      }
      onPlayerY(CC) {
        const DC = Math.floor(CC);
        DC !== this.playerY && (this.playerY = DC, this.view.depth && da.h.zb(ea, DC))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(CC) {
        this.view = {
          ...this.view,
          chapters: CC.baf2BookChapters
        }, this.zb()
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
            rows: this.view.rows.map((CC => CC.justFinished ? {
              ...CC,
              justFinished: !1
            } : CC))
          }, this.zb()
        }), 2400)
      }
      zb() {
        da.h.zb(Ia, this.view, !0)
      }
    }

    function Fa(CC, DC) {
      return CC.sideCameUpAt > 0 && DC - CC.sideCameUpAt < 2400
    }

    function Ja(CC) {
      return (null === CC.name || Oa(CC)) && null === CC.side && null !== CC.chapters
    }

    function Oa(CC) {
      var DC;
      return "quest_forgeOngoing" === (null === (DC = CC.name) || void 0 === DC ? void 0 : DC[0])
    }

    function Va(CC) {
      return CC.filter((CC => !qa.has(CC.key)))
    }

    function Ha(CC) {
      return CC.key.startsWith("stepCraft")
    }

    function Wa(CC, DC) {
      const lC = new Set,
        oC = CC.side ? [...CC.rows, CC.side.row] : CC.rows;
      for (const PC of oC)
        if (!PC.done) {
          !PC.item || DC && !Ha(PC) || lC.add(PC.item);
          for (const [CC, DC, oC] of null !== (aC = PC.chips) && void 0 !== aC ? aC : []) {
            var aC;
            DC < oC && lC.add(CC)
          }
        } return lC
    }

    function ma(CC) {
      const DC = CC.findIndex((CC => !CC.done && !CC.away));
      return DC >= 0 ? DC : CC.findIndex((CC => !CC.done))
    }

    function fa(CC, DC) {
      let [lC, oC, aC, PC, AC, KC, LC, vC, bC, cC] = CC;
      return {
        id: DC,
        key: lC,
        params: oC,
        item: aC,
        amount: PC,
        total: AC,
        done: KC,
        chips: null !== LC && void 0 !== LC ? LC : null,
        current: !1,
        away: !0 === vC,
        madeFor: null !== bC && void 0 !== bC ? bC : [],
        also: null !== cC && void 0 !== cC ? cC : [],
        justFinished: !1
      }
    }
    const Ga = "baf2QuestItems",
      ga = new Set;
    let za = new Set,
      Ya = null;

    function Na(CC) {
      const DC = dC(CC.tutorial),
        lC = DC ? Wa(CC, !0) : ga;
      "inventory" === Ra.e.get("openInGameMenuName") ? (Ya = null, (0, Ma.t)(lC)) : Ya = lC;
      const oC = DC ? Wa(CC, !1) : ga;
      (0, Ta.d)(oC, za) || (za = oC, da.h.zb(Ga, za))
    }

    function pa() {
      return (0, Ua.c)(Ga, (() => za))
    }
    var CP = lC(40557);
    const DP = [{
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

    function lP(CC, DC) {
      return [`Deposit Seed (${CC})`, {
        item: Al[`${CC} Deposit`],
        amount: DC
      }]
    }
    const oP = Object.fromEntries([lP("Coal", 8), lP("Iron", 8), lP("Copper", 8), lP("Gold", 6), lP("Voltite", 4), lP("Uranium", 4)]),
      aP = "Relay Coil",
      PP = new Map;

    function AP(CC) {
      let DC = PP.get(CC);
      if (!DC) {
        const lC = Math.max(1, CC);
        DC = DP.filter((CC => {
          var DC;
          return lC >= CC.fromTier && lC <= (null !== (DC = CC.untilTier) && void 0 !== DC ? DC : 1 / 0)
        })).map((CC => CC.later && lC >= CC.later.tier ? {
          ...CC,
          weight: CC.later.weight
        } : CC)), PP.set(CC, DC)
      }
      return DC
    }

    function KP(CC) {
      return AP(CC).some((CC => {
        let {
          item: DC
        } = CC;
        return DC === aP
      }))
    }

    function LP(CC) {
      return CC.startsWith("Deposit Seed (")
    }

    function vP(CC, DC) {
      const lC = AP(CC);
      return DC ? lC.filter((CC => DC(CC.item))) : lC
    }

    function bP(CC) {
      return CC.reduce(((CC, DC) => CC + DC.weight), 0)
    }

    function cP(CC, DC) {
      const lC = vP(CC, DC),
        oC = bP(lC);
      return lC.map((CC => ({
        find: CC,
        chance: CC.weight / oC
      })))
    }
    const hP = 6e4,
      kP = new Intl.NumberFormat("en-US");

    function QP(CC, DC) {
      const lC = CC >= 10 ? Math.round(CC) : Math.round(10 * CC) / 10;
      return 0 === lC ? "0" : `${DC}${kP.format(lC)}`
    }

    function rP(CC) {
      return CC < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? kP.format(CC) : CC < 1e6 ? `${CC<1e5?Math.floor(CC/100)/10:Math.floor(CC/1e3)}k` : Math.floor(CC / 1e5) / 10 + "M"
    }

    function yP(CC) {
      return CC < 0 ? "\u2212" + -CC : String(CC)
    }

    function iP(CC, DC) {
      const lC = Math.max(1, Math.round(DC));
      if (lC < 60) return CC("buildAFactory2Game:durationSeconds", {
        seconds: String(lC)
      });
      const oC = Math.round(lC / 60);
      if (oC < 60) return CC("buildAFactory2Game:durationMinutes", {
        minutes: String(oC)
      });
      const aC = String(Math.floor(oC / 60));
      return oC % 60 === 0 ? CC("buildAFactory2Game:durationWholeHours", {
        hours: aC
      }) : CC("buildAFactory2Game:durationHours", {
        hours: aC,
        minutes: String(oC % 60)
      })
    }
    var XP = lC(40566),
      RP = lC(1431);

    function EP(CC, DC) {
      return null !== CC && CC > DC + 1
    }

    function xP(CC) {
      const DC = 100 * CC;
      return String(DC <= 0 || DC >= 1 ? Math.round(DC) : Math.max(.1, Math.round(10 * DC) / 10))
    }

    function nP(CC) {
      let {
        item: DC,
        amount: lC
      } = CC;
      return (0, RP.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, RP.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), lC > 1 && (0, RP.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", lC]
        })]
      })
    }

    function wP(CC) {
      let {
        label: DC,
        names: lC
      } = CC;
      const [aC, PC] = (0, oC.useState)(!1), AC = lC.join(" / ");
      return (0, RP.jsxs)(RP.Fragment, {
        children: [(0, RP.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: AC,
          "aria-expanded": aC,
          onClick: () => {
            PC(!aC)
          },
          children: DC
        }), aC && (0, RP.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: AC
        })]
      })
    }

    function uP(CC) {
      let {
        tier: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), {
        key: oC,
        params: aC
      } = kC(DC, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), PC = lC(`buildAFactory2Game:${oC}`, aC);
      return (0, RP.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, RP.jsx)(Ba.b, {
          name: "lock"
        }), PC]
      })
    }
    const jP = (0, oC.createContext)(null);

    function SP() {
      const {
        t: CC
      } = (0, Sa.E)(), DC = (0, oC.useContext)(jP);
      return (0, oC.useEffect)((() => null === DC || void 0 === DC ? void 0 : DC()), [DC]), (0, RP.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: CC("buildAFactory2Game:recipeForQuest"),
        "aria-label": CC("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function BP(CC) {
      let {
        title: DC,
        count: lC,
        children: aC,
        startOpen: PC = !0
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), [KC, LC] = (0, oC.useState)((() => PC && !(0, XP.d)())), [vC, bC] = (0, oC.useState)(0), cC = (0, oC.useCallback)((() => (bC((CC => CC + 1)), () => {
        bC((CC => CC - 1))
      })), []);
      return (0, RP.jsxs)("div", {
        className: na()("Baf2Recipes", {
          Open: KC
        }),
        children: [(0, RP.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            LC(!KC)
          },
          "aria-expanded": KC,
          children: [AC("buildAFactory2Game:recipesToggle", {
            title: DC,
            count: String(lC)
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: KC ? "\u25be" : "\u25b8"
          })]
        }), KC && (0, RP.jsxs)(jP.Provider, {
          value: cC,
          children: [(0, RP.jsx)("ul", {
            className: "Baf2RecipeList",
            children: aC
          }), vC > 0 && (0, RP.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, RP.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), AC("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const sP = "buildAFactory2Game:",
      ZP = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const UP = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      TP = {
        "Uranium Grit": PC,
        "Raw Uranium": PC
      };

    function dP(CC) {
      var DC;
      return null !== (DC = TP[CC]) && void 0 !== DC ? DC : Math.max(zC(CC), UP[CC] ? zC(UP[CC]) : 1, function(CC) {
        const DC = aC.findIndex((DC => DC.cost.some((DC => DC.item === CC))));
        return DC > PC ? DC : 1
      }(CC))
    }

    function MP(CC, DC) {
      return IP(DC) ? dP(DC) : function(CC) {
        if (ZP.has(CC)) return 1;
        const DC = aC.findIndex((DC => DC.newDeposits.some((DC => {
          let {
            block: lC
          } = DC;
          return lC === CC
        }))));
        return DC < 0 ? 1 : DC + 1
      }(CC)
    }

    function IP(CC) {
      return CC in TP || cC(dP(CC)) > 0
    }

    function eP(CC, DC) {
      return YD(CC, {
        coupled: !1,
        taught: null,
        atomic: KC() && DC >= 11
      }).recipes
    }

    function qP(CC, DC) {
      const lC = hC(CC, DC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cC(CC) > 0);
      return "open" === lC || "locked" === lC
    }

    function tP(CC, DC) {
      return CC.map(((CC, lC) => ({
        value: CC,
        idx: lC,
        tier: DC(CC)
      }))).sort(((CC, DC) => CC.tier - DC.tier || CC.idx - DC.idx)).map((CC => {
        let {
          value: DC
        } = CC;
        return DC
      }))
    }

    function FP(CC, DC, lC) {
      const oC = hC(CC, DC);
      if ("hidden" === oC || "open" === oC) return null;
      if ("teaser" === oC) return {
        tag: {
          translationKey: `${sP}${lC?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${sP}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const aC = kC(CC, {
          tier: lC ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        PC = kC(CC, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${sP}${aC.key}`,
          params: aC.params
        },
        reason: {
          translationKey: `${sP}${PC.key}`,
          params: PC.params
        }
      }
    }

    function JP(CC) {
      return !LP(CC)
    }

    function OP(CC) {
      let {
        seconds: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)();
      return (0, RP.jsx)(BP, {
        title: lC("buildAFactory2Game:recipesCuts", {
          seconds: DC
        }),
        count: 1,
        children: (0, RP.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RP.jsx)(nP, {
            item: "Maple Sapling",
            amount: 1
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RP.jsx)(nP, {
            item: "Maple Log",
            amount: 1
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipeName",
            children: lC("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function VP(CC) {
      let {
        fertilised: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)();
      return (0, RP.jsxs)(BP, {
        title: lC("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, RP.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, RP.jsx)(nP, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RP.jsx)(nP, {
            item: "Wheat",
            amount: 1
          }), (0, RP.jsx)(nP, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipeName",
            children: lC("buildAFactory2Game:recipeField")
          })]
        }), (0, RP.jsxs)("li", {
          className: na()("Baf2Recipe", {
            InUse: DC
          }),
          children: [(0, RP.jsx)(nP, {
            item: "Fertiliser",
            amount: 1
          }), (0, RP.jsx)("span", {
            className: "Baf2RecipeName",
            children: lC("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function HP(CC) {
      let {
        tier: DC,
        seconds: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = function(CC) {
        return CC >= 5 ? nD : xD
      }(DC);
      return (0, RP.jsx)(BP, {
        title: oC("buildAFactory2Game:recipesBringsUp", {
          seconds: lC
        }),
        count: aC.length,
        children: aC.map((CC => {
          let {
            item: DC,
            chance: lC
          } = CC;
          return (0, RP.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RP.jsx)(nP, {
              item: DC,
              amount: 1
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(oC, DC)
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: oC("buildAFactory2Game:recipeChance", {
                percent: xP(lC)
              })
            })]
          }, DC)
        }))
      })
    }

    function WP(CC) {
      let {
        tier: DC,
        seconds: lC,
        noSeeds: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), PC = pa(), AC = cP(DC, oC ? JP : void 0), KC = oC && cP(DC).length > AC.length, LC = KP(DC);
      return (0, RP.jsxs)(BP, {
        title: aC("buildAFactory2Game:recipesRecycles", {
          seconds: lC
        }),
        count: AC.length,
        children: [AC.map((CC => {
          let {
            find: DC,
            chance: lC
          } = CC;
          return (0, RP.jsxs)("li", {
            className: "Baf2Recipe",
            children: [PC.has(DC.item) && (0, RP.jsx)(SP, {}), (0, RP.jsx)(nP, {
              item: DC.item,
              amount: DC.amount
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(aC, DC.item)
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aC("buildAFactory2Game:recipeChance", {
                percent: xP(lC)
              })
            })]
          }, DC.item)
        })), KC && (0, RP.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RP.jsx)("span", {
            className: "Baf2RecipeName",
            children: aC("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), LC && (0, RP.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RP.jsx)("span", {
            className: "Baf2RecipeName",
            children: aC("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function mP(CC) {
      let {
        tier: DC,
        seconds: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = Object.entries(oP).filter((CC => {
        let [, {
          item: lC
        }] = CC;
        return qP(dP(lC), DC, IP(lC))
      }));
      return (0, RP.jsx)(BP, {
        title: oC("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: lC
        }),
        count: aC.length,
        children: aC.map((CC => {
          let [DC, {
            item: lC,
            amount: aC
          }] = CC;
          return (0, RP.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, RP.jsx)(nP, {
              item: DC,
              amount: 1
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RP.jsx)(nP, {
              item: lC,
              amount: aC
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(oC, lC)
            })]
          }, DC)
        }))
      })
    }

    function fP(CC) {
      let {
        tier: DC,
        seconds: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = pa(), PC = tP(Object.entries(Al).filter((CC => {
        let [lC, oC] = CC;
        return qP(MP(lC, oC), DC, IP(oC))
      })), (CC => {
        let [DC, lC] = CC;
        return MP(DC, lC)
      }));
      return (0, RP.jsx)(BP, {
        title: oC("buildAFactory2Game:recipesDigs", {
          seconds: lC
        }),
        count: PC.length,
        children: PC.map((CC => {
          let [lC, PC] = CC;
          const AC = MP(lC, PC),
            KC = AC > DC ? AC : null,
            LC = Kl[lC],
            vC = null === KC && aC.has(PC);
          return (0, RP.jsxs)("li", {
            className: na()("Baf2Recipe", {
              Locked: null !== KC,
              Far: EP(KC, DC)
            }),
            children: [vC && (0, RP.jsx)(SP, {}), (0, RP.jsx)(nP, {
              item: lC,
              amount: 1
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RP.jsx)(nP, {
              item: PC,
              amount: 1
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(oC, PC)
            }), void 0 !== LC && (0, RP.jsx)("span", {
              className: "Baf2RecipeMore",
              children: oC("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / LC)
              })
            }), null !== KC && (0, RP.jsx)(uP, {
              tier: KC
            })]
          }, lC)
        }))
      })
    }

    function GP(CC) {
      var DC;
      let {
        def: lC,
        seconds: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)();
      return (0, RP.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RP.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (DC = lC.fuels) && void 0 !== DC ? DC : []).map((CC => (0, RP.jsx)(nP, {
            item: CC,
            amount: 1
          }, CC))), (0, RP.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, RP.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RP.jsx)(Ba.b, {
              name: "bolt"
            }), aC("buildAFactory2Game:recipePower", {
              power: YC(lC.powerMade),
              seconds: oC
            })]
          })]
        })
      })
    }

    function gP(CC) {
      let {
        def: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)();
      return (0, RP.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RP.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RP.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RP.jsx)(Ba.b, {
              name: "bolt"
            }), lC("buildAFactory2Game:recipeMixer", {
              cryo: QP((0, NC.F)(DC, DC.cryoMade), "")
            })]
          })
        })
      })
    }

    function zP(CC) {
      let {
        def: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)();
      return (0, RP.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, RP.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, RP.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, RP.jsx)(Ba.b, {
              name: "bolt"
            }), lC("buildAFactory2Game:recipeCondenser", {
              power: QP((0, NC.F)(DC, DC.powerPerOp), ""),
              water: QP((0, NC.F)(DC, DC.fluidMade), "")
            })]
          })
        })
      })
    }

    function YP(CC) {
      let {
        kind: DC,
        def: lC,
        input: oC,
        tier: aC,
        noSeeds: PC = !1
      } = CC;
      const AC = String(lC.opMs / 1e3);
      return ll(lC) ? (0, RP.jsx)(OP, {
        seconds: AC
      }) : lC.field ? (0, RP.jsx)(VP, {
        fertilised: null !== oC
      }) : lC.table ? (0, RP.jsx)(HP, {
        tier: aC,
        seconds: AC
      }) : lC.recycles ? (0, RP.jsxs)(RP.Fragment, {
        children: [(0, RP.jsx)(WP, {
          tier: aC,
          seconds: AC,
          noSeeds: PC
        }), (0, RP.jsx)(mP, {
          tier: aC,
          seconds: AC
        })]
      }) : Dl(lC) ? (0, RP.jsx)(fP, {
        tier: aC,
        seconds: AC
      }) : void 0 !== lC.fluidMade ? (0, RP.jsx)(zP, {
        def: lC
      }) : void 0 !== lC.cryoMade ? (0, RP.jsx)(gP, {
        def: lC
      }) : void 0 !== lC.powerMade ? (0, RP.jsx)(GP, {
        def: lC,
        seconds: AC
      }) : (0, RP.jsx)(NP, {
        kind: DC,
        input: oC,
        tier: aC,
        seconds: AC
      })
    }

    function NP(CC) {
      let {
        kind: DC,
        input: lC,
        tier: oC,
        seconds: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), AC = pa(), KC = tP(function(CC) {
        const DC = new Map;
        for (const aC of CC) {
          var lC, oC;
          const CC = [aC.output, aC.outputAmount, aC.inputAmount, null === (lC = aC.bonus) || void 0 === lC ? void 0 : lC.item, null === (oC = aC.bonus) || void 0 === oC ? void 0 : oC.chance].join("|"),
            PC = DC.get(CC);
          PC ? PC.inputs.push(aC.input) : DC.set(CC, {
            inputs: [aC.input],
            inputAmount: aC.inputAmount,
            output: aC.output,
            outputAmount: aC.outputAmount,
            bonus: aC.bonus
          })
        }
        return [...DC.values()]
      }(eP(DC, oC).filter(bl)), (CC => dP(CC.output))).filter((CC => qP(dP(CC.output), oC, IP(CC.output))));
      return (0, RP.jsx)(BP, {
        title: PC("buildAFactory2Game:recipesEach", {
          seconds: aC
        }),
        count: KC.length,
        children: KC.map((CC => {
          const DC = null !== lC && CC.inputs.includes(lC),
            aC = CC.inputs.length > 3 ? [DC ? lC : CC.inputs[0]] : CC.inputs,
            KC = dP(CC.output) > oC ? dP(CC.output) : null,
            LC = null === KC && AC.has(CC.output);
          return (0, RP.jsxs)("li", {
            className: na()("Baf2Recipe", {
              InUse: DC,
              Locked: null !== KC,
              Far: EP(KC, oC)
            }),
            children: [LC && (0, RP.jsx)(SP, {}), aC.map(((DC, lC) => (0, RP.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [lC > 0 && (0, RP.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, RP.jsx)(nP, {
                item: DC,
                amount: CC.inputAmount
              })]
            }, DC))), aC.length < CC.inputs.length && (0, RP.jsx)(wP, {
              label: PC("buildAFactory2Game:recipeMore", {
                count: String(CC.inputs.length - aC.length)
              }),
              names: CC.inputs.filter((CC => !aC.includes(CC))).map((CC => (0, CP.h)(PC, CC)))
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, RP.jsx)(nP, {
              item: CC.output,
              amount: CC.outputAmount
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(PC, CC.output)
            }), CC.bonus && (0, RP.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [PC("buildAFactory2Game:recipeBonus", {
                percent: xP(CC.bonus.chance)
              }), (0, RP.jsx)(nP, {
                item: CC.bonus.item,
                amount: 1
              })]
            }), null !== KC && (0, RP.jsx)(uP, {
              tier: KC
            })]
          }, `${CC.output}|${CC.inputs[0]}`)
        }))
      })
    }

    function pP(CC) {
      let {
        taught: DC,
        tier: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = pa(), PC = tP(Object.values(gD), (CC => CC.tier)).filter((CC => qP(CC.tier, lC)));
      return (0, RP.jsx)(BP, {
        title: oC("buildAFactory2Game:benchCanMake"),
        count: PC.length,
        startOpen: !1,
        children: PC.map((CC => {
          const PC = CC.tier > lC,
            AC = !PC && aC.has(CC.output);
          return (0, RP.jsxs)("li", {
            className: na()("Baf2Recipe", {
              InUse: CC.output === DC,
              Locked: PC,
              Far: EP(PC ? CC.tier : null, lC)
            }),
            children: [AC && (0, RP.jsx)(SP, {}), (0, RP.jsx)(nP, {
              item: CC.output,
              amount: CC.outputAmount
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(oC, CC.output)
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), CC.inputs.map((CC => (0, RP.jsx)(nP, {
              item: CC.item,
              amount: CC.amount
            }, CC.item))), PC && (0, RP.jsx)(uP, {
              tier: CC.tier
            })]
          }, CC.output)
        }))
      })
    }
    var CA, DA, lA, oA, aA;
    const PA = MD.Generator,
      AA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      KA = 1e3 * (null !== (CA = PA.powerMade) && void 0 !== CA ? CA : 0) / PA.opMs,
      LA = Math.min(...(null !== (DA = PA.fuels) && void 0 !== DA ? DA : []).map((CC => Pl[CC]))) / 1e3,
      vA = MD["Volt Engine"],
      bA = 1e3 * (null !== (lA = vA.powerMade) && void 0 !== lA ? lA : 0) / vA.opMs,
      cA = Pl[null !== (oA = null === (aA = vA.fuels) || void 0 === aA ? void 0 : aA[0]) && void 0 !== oA ? oA : ""] / 1e3;

    function hA(CC) {
      let {
        item: DC,
        label: lC,
        value: oC,
        note: aC,
        dim: PC
      } = CC;
      return (0, RP.jsxs)("li", {
        className: na()("Baf2PowerRow", {
          Dim: PC
        }),
        children: [(0, RP.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), (0, RP.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, RP.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: lC
          }), aC && (0, RP.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: aC
          })]
        }), (0, RP.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: oC
        })]
      })
    }

    function kA(CC, DC, lC, oC) {
      var aC;
      const PC = void 0 === oC ? MD[CC] : function(CC, DC) {
          if (null === DC) return CC;
          let lC = fC.get(DC);
          return lC || (lC = {
            ...CC,
            powerPerOp: mC(CC, DC),
            farmMob: DC
          }, fC.set(DC, lC)), lC
        }(MD[CC], oC),
        AC = DC && PC.couplable ? VD(PC, lC) : PC;
      return 1e3 * (null !== (aC = AC.powerPerOp) && void 0 !== aC ? aC : 0) / AC.opMs
    }

    function QA(CC) {
      var DC, lC, oC, aC, PC, AC, KC, LC;
      let {
        message: vC
      } = CC;
      const {
        t: bC
      } = (0, Sa.E)(), cC = (CC, DC) => bC("buildAFactory2Game:powerPerSecond", {
        rate: QP(CC, DC)
      }), [hC, kC] = vC.baf2PowerGenerators, QC = vC.baf2PowerGeneratorFuel, rC = vC.baf2PowerSunPanels, yC = null !== (DC = vC.baf2PowerSunShare) && void 0 !== DC ? DC : 1, iC = vC.baf2PowerVaults, XC = vC.baf2PowerUsers, [RC, EC] = null !== (lC = vC.baf2PowerEngines) && void 0 !== lC ? lC : [0, 0], xC = null !== (oC = vC.baf2PowerEngineCells) && void 0 !== oC ? oC : 0, nC = null !== (aC = vC.baf2PowerPads) && void 0 !== aC ? aC : 0, wC = null !== (PC = vC.baf2PowerCharge) && void 0 !== PC ? PC : 0, [uC, jC] = null !== (AC = vC.baf2PowerReactors) && void 0 !== AC ? AC : [0, 0], [SC, BC] = null !== (KC = vC.baf2PowerBatteries) && void 0 !== KC ? KC : [0, 0];
      let sC = bC("buildAFactory2Game:powerEngineCells", {
        amount: String(xC)
      });
      xC > 0 && EC > 0 && (sC = bC("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(xC),
        time: iP(bC, xC * cA / EC)
      }));
      let ZC = bC("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(QC)
      });
      QC > 0 && kC > 0 && (ZC = bC("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(QC),
        time: iP(bC, QC * LA / kC)
      }));
      const UC = hC + RC + rC + uC;
      return (0, RP.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, RP.jsxs)("section", {
          children: [(0, RP.jsxs)("h3", {
            children: [bC("buildAFactory2Game:powerMaking"), (0, RP.jsx)("span", {
              children: cC(vC.baf2PowerMadePerS, "+")
            })]
          }), (0, RP.jsxs)("ul", {
            children: [0 === UC && (0, RP.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: bC("buildAFactory2Game:powerNoMakers")
            }), hC > 0 && (0, RP.jsx)(hA, {
              item: "Generator",
              label: `${(0,CP.h)(bC,"Generator")} \xd7${hC}`,
              note: `${bC("buildAFactory2Game:powerRunning",{amount:String(kC)})} \xb7 ${ZC}`,
              value: cC(kC * KA, "+"),
              dim: 0 === kC
            }), RC > 0 && (0, RP.jsx)(hA, {
              item: "Volt Engine",
              label: `${(0,CP.h)(bC,"Volt Engine")} \xd7${RC}`,
              note: `${bC("buildAFactory2Game:powerRunning",{amount:String(EC)})} \xb7 ${sC}`,
              value: cC(EC * bA, "+"),
              dim: 0 === EC
            }), rC > 0 && (0, RP.jsx)(hA, {
              item: "Solar Panel",
              label: `${(0,CP.h)(bC,"Solar Panel")} \xd7${rC}`,
              note: bC(yC < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: cC(4 * rC * yC, "+")
            }), uC > 0 && (0, RP.jsx)(hA, {
              item: "Reactor Frame",
              label: `${bC("buildAFactory2Game:powerReactors")} \xd7${uC}`,
              note: bC("buildAFactory2Game:powerRunning", {
                amount: String(jC)
              }),
              value: cC(null !== (LC = vC.baf2PowerReactorPerS) && void 0 !== LC ? LC : 0, "+"),
              dim: 0 === jC
            })]
          })]
        }), (0, RP.jsxs)("section", {
          children: [(0, RP.jsxs)("h3", {
            children: [bC("buildAFactory2Game:powerStorage"), (0, RP.jsx)("span", {
              children: YC(vC.baf2PowerCap)
            })]
          }), (iC > 0 || SC > 0) && (0, RP.jsxs)("ul", {
            children: [iC > 0 && (0, RP.jsx)(hA, {
              item: "Charge Vault",
              label: `${(0,CP.h)(bC,"Charge Vault")} \xd7${iC}`,
              value: `+${YC(8e3*iC)}`
            }), SC > 0 && (0, RP.jsx)(hA, {
              item: "Battery Cell",
              label: `${bC("buildAFactory2Game:powerBatteries")} \xd7${SC}`,
              value: `+${YC(BC)}`
            })]
          })]
        }), (0, RP.jsxs)("section", {
          children: [(0, RP.jsxs)("h3", {
            children: [bC("buildAFactory2Game:powerUsing"), (0, RP.jsx)("span", {
              children: cC(vC.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, RP.jsxs)("ul", {
            children: [0 === XC.length && 0 === nC && 0 === wC && (0, RP.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: bC("buildAFactory2Game:powerNoUsers")
            }), XC.map((CC => {
              let [DC, lC, oC, aC, PC = 1, AC] = CC, KC = lC ? bC(AA[PC - 1], {
                name: (0, CP.h)(bC, DC)
              }) : (0, CP.h)(bC, DC);
              return void 0 !== AC && (KC = bC("buildAFactory2Game:powerFarmName", {
                name: KC,
                mob: bC(VC(AC))
              })), (0, RP.jsx)(hA, {
                item: DC,
                label: `${KC} \xd7${oC}`,
                note: bC("buildAFactory2Game:powerRunning", {
                  amount: String(aC)
                }),
                value: aC > 0 ? cC(aC * kA(DC, lC, PC, AC), "\u2212") : bC("buildAFactory2Game:powerIdle"),
                dim: 0 === aC
              }, `${DC}|${lC}|${PC}|${AC}`)
            })), nC > 0 && (0, RP.jsx)(hA, {
              item: "Charging Pad",
              label: `${(0,CP.h)(bC,"Charging Pad")} \xd7${nC}`,
              value: bC("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), wC > 0 && (0, RP.jsx)(hA, {
              item: "Homestead Core",
              label: bC("buildAFactory2Game:powerCharge"),
              value: cC(wC, "\u2212")
            }), vC.baf2PowerStarved > 0 && (0, RP.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, RP.jsx)(Ba.b, {
                name: "triangle-exclamation"
              }), bC("buildAFactory2Game:powerStarved", {
                amount: String(vC.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var rA = lC(5584),
      yA = lC(1700);
    class iA {
      constructor() {
        this.message = null, this.listeners = new Set
      }
      set(CC) {
        this.message = CC;
        for (const DC of this.listeners) DC()
      }
      get() {
        return this.message
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }
    class XA extends iA {}

    function RA(CC, DC) {
      const lC = () => {
          const lC = CC.get();
          if (!lC || !DC) return lC;
          const [oC, aC, PC] = lC.baf2PowerAt;
          return oC === DC[0] && aC === DC[1] && PC === DC[2] ? lC : null
        },
        [aC, PC] = (0, oC.useState)(lC);
      return (0, oC.useEffect)((() => (PC(lC()), CC.subscribe((() => {
        PC(lC())
      })))), [CC, ...null !== DC && void 0 !== DC ? DC : []]), aC
    }

    function EA(CC) {
      return {
        stored: CC.baf2PowerStored,
        cap: CC.baf2PowerCap,
        madePerS: CC.baf2PowerMadePerS,
        usedPerS: CC.baf2PowerUsedPerS
      }
    }

    function xA(CC) {
      let {
        stored: DC,
        cap: lC
      } = CC;
      return (0, RP.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, RP.jsx)("div", {
          style: {
            width: `${Math.min(100,100*DC/Math.max(1,lC))}%`
          }
        })
      })
    }

    function nA(CC) {
      let {
        figures: DC,
        labelled: lC = !1
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = DC.madePerS - DC.usedPerS, {
        text: PC,
        draining: AC
      } = function(CC, DC) {
        let {
          stored: lC,
          cap: oC,
          madePerS: aC,
          usedPerS: PC
        } = DC;
        const AC = aC - PC;
        return lC >= oC ? {
          text: CC("buildAFactory2Game:powerFull"),
          draining: !1
        } : AC > .05 ? {
          text: CC("buildAFactory2Game:powerFullIn", {
            time: iP(CC, (oC - lC) / AC)
          }),
          draining: !1
        } : AC < -.05 ? {
          text: CC("buildAFactory2Game:powerEmptyIn", {
            time: iP(CC, lC / -AC)
          }),
          draining: !0
        } : {
          text: CC("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(oC, DC);
      return (0, RP.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, RP.jsx)(xA, {
          stored: DC.stored,
          cap: DC.cap
        }), (0, RP.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, RP.jsx)("span", {
            children: oC(lC ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: YC(DC.stored),
              cap: YC(DC.cap)
            })
          }), (0, RP.jsxs)("span", {
            className: na()("Baf2PowerNet", {
              Draining: AC
            }),
            children: [oC("buildAFactory2Game:powerPerSecond", {
              rate: QP(Math.abs(aC), aC < 0 ? "\u2212" : "+")
            }), " \xb7 ", PC]
          })]
        })]
      })
    }

    function wA(CC) {
      let {
        stored: DC,
        cap: lC,
        rates: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)();
      return oC ? (0, RP.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RP.jsx)(nA, {
          figures: {
            stored: DC,
            cap: lC,
            madePerS: oC[0],
            usedPerS: oC[1]
          },
          labelled: !0
        })
      }) : (0, RP.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, RP.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, RP.jsx)(xA, {
            stored: DC,
            cap: lC
          }), (0, RP.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, RP.jsx)("span", {
              children: aC("buildAFactory2Game:powerStoredLabelled", {
                stored: YC(DC),
                cap: YC(lC)
              })
            })
          })]
        })
      })
    }

    function uA(CC) {
      let {
        store: DC,
        close: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = RA(DC);
      return (0, RP.jsx)(rA.e, {
        close: lC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2PowerTitle",
                children: oC("buildAFactory2Game:powerTitle")
              }), (0, RP.jsx)("p", {
                children: oC("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, RP.jsx)(yA.i, {
              onClick: lC
            })]
          }), aC && (0, RP.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, RP.jsx)(nA, {
              figures: EA(aC)
            }), (0, RP.jsx)(QA, {
              message: aC
            })]
          })]
        })
      })
    }

    function jA(CC) {
      var DC;
      let {
        kind: lC,
        def: aC,
        RC: PC,
        power: AC,
        stored: KC,
        cap: LC
      } = CC;
      const {
        t: vC
      } = (0, Sa.E)(), bC = RA(AC, PC), [cC, hC] = (0, oC.useState)(!1);
      return (0, RP.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, RP.jsx)(YP, {
          kind: lC,
          def: aC,
          input: null,
          tier: null !== (DC = null === bC || void 0 === bC ? void 0 : bC.baf2PowerTier) && void 0 !== DC ? DC : 1
        }), (0, RP.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: vC("buildAFactory2Game:powerTitle")
        }), bC && (0, RP.jsx)(nA, {
          figures: EA(bC)
        }), !bC && (0, RP.jsx)(wA, {
          stored: KC,
          cap: LC,
          rates: null
        }), bC && (0, RP.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            hC(!cC)
          },
          "aria-expanded": cC,
          children: vC(cC ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), bC && cC && (0, RP.jsx)(QA, {
          message: bC
        })]
      })
    }
    const SA = 2500,
      BA = 17500,
      sA = `${xC} `;
    const ZA = ["plan", "throttle"];

    function UA(CC) {
      if (CC.startsWith(`${SD} `)) return CC.slice(0, CC.lastIndexOf(" "));
      const DC = CC.split(" ");
      return DC[0] === bD && ZA.includes(DC[4]) ? DC.slice(0, 5).join(" ") : null
    }
    class TA {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.send = CC, this.now = DC, this.tokens = 5, this.refilledAt = void 0, this.pending = [], this.timer = null, this.oKC = 0, this.urgent = 0, this.reserves = 0, this.lastTicket = 0, this.leftTimes = new Map, this.refilledAt = DC()
      }
      enqueue(CC) {
        this.queue(CC, this.nextTicket());
        const DC = this.oKC + this.pending.length;
        return this.flush(), DC
      }
      track(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = this.nextTicket();
        if (!DC.urgent) return this.queue(CC, lC), this.flush(), lC;
        const {
          supersedes: oC
        } = DC;
        for (let PC = this.pending.length - 1; PC >= this.urgent; PC--) {
          const DC = this.pending[PC];
          (DC.command === CC || null !== oC && void 0 !== oC && oC(DC.command)) && (this.pending.splice(PC, 1), this.markLeft(DC.tickets))
        }
        const aC = this.pending.findIndex((DC => {
          let {
            command: lC
          } = DC;
          return lC === CC
        }));
        return -1 !== aC ? this.pending[aC].tickets.push(lC) : (this.pending.splice(this.urgent, 0, {
          command: CC,
          tickets: [lC]
        }), this.urgent += 1), this.flush(), lC
      }
      leftAt(CC) {
        const DC = this.leftTimes.get(CC);
        return void 0 !== DC ? DC : this.pending.some((DC => {
          let {
            tickets: lC
          } = DC;
          return lC.includes(CC)
        })) ? null : -1 / 0
      }
      holdReserve() {
        this.reserves += 1;
        let CC = !0;
        return () => {
          CC && (CC = !1, this.reserves -= 1, this.flush())
        }
      }
      isWaitingLast(CC) {
        var DC;
        return (null === (DC = this.pending.at(-1)) || void 0 === DC ? void 0 : DC.command) === CC
      }
      sent() {
        return this.oKC
      }
      clear() {
        for (const {
            tickets: CC
          }
          of this.pending) this.markLeft(CC);
        this.pending.length = 0, this.urgent = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      nextTicket() {
        return this.lastTicket += 1, this.lastTicket
      }
      markLeft(CC) {
        const DC = this.now();
        for (const lC of CC) this.leftTimes.set(lC, DC);
        for (; this.leftTimes.size > 256;) this.leftTimes.delete(this.leftTimes.keys().next().value)
      }
      queue(CC, DC) {
        const lC = this.pending.length > this.urgent ? this.pending.at(-1) : void 0;
        if ((null === lC || void 0 === lC ? void 0 : lC.command) === CC) return void(! function(CC) {
          return CC === nC || CC.startsWith(`${EC} `) || CC.startsWith(`${FC} `)
        }(CC) ? lC.tickets.push(DC) : (this.pending.pop(), this.markLeft([...lC.tickets, DC])));
        const oC = void 0 === lC ? null : vD(lC.command, CC);
        if (null !== oC && void 0 !== lC) return lC.command = oC, void lC.tickets.push(DC);
        const aC = UA(CC);
        if (null !== aC && void 0 !== lC && UA(lC.command) === aC) return lC.command = CC, void lC.tickets.push(DC);
        if (null !== lC && void 0 !== lC && lC.command.startsWith(sA) && CC.startsWith(sA)) {
          const oC = CC.slice(sA.length);
          if (lC.command.slice(sA.length).split(",").includes(oC)) return void lC.tickets.push(DC);
          const aC = `${lC.command},${oC}`;
          if (aC.length <= 119) return lC.command = aC, void lC.tickets.push(DC)
        }
        this.pending.push({
          command: CC,
          tickets: [DC]
        })
      }
      flush() {
        const CC = this.now();
        for (this.tokens = Math.min(5, this.tokens + (CC - this.refilledAt) / SA), this.refilledAt = CC; this.pending.length > 0 && this.tokens >= this.tokensNeeded();) {
          this.tokens -= 1, this.oKC += 1, this.urgent > 0 && (this.urgent -= 1);
          const {
            command: CC,
            tickets: DC
          } = this.pending.shift();
          this.markLeft(DC), this.send(CC)
        }
        this.pending.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), Math.ceil((this.tokensNeeded() - this.tokens) * SA)))
      }
      tokensNeeded() {
        return this.urgent > 0 || 0 === this.reserves ? 1 : 2
      }
    }
    class dA {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.queue = void 0, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }, this.queue = new TA(CC, DC)
      }
      send(CC) {
        return this.queue.enqueue(CC)
      }
      sent() {
        return this.queue.sent()
      }
      track(CC, DC) {
        return this.queue.track(CC, DC)
      }
      leftAt(CC) {
        return this.queue.leftAt(CC)
      }
      holdUrgentReserve() {
        return this.queue.holdReserve()
      }
      sendIslandEdit(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        return this.queue.isWaitingLast(CC) || (this.islandEdits.count += 1), this.islandEdits.lastAtMs = DC, this.send(CC), this.islandEdits.count
      }
      syncIslandEdits(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: lC
        } = this, oC = DC - lC.lastAtMs < BA;
        lC.count = oC ? Math.max(lC.count, CC) : CC
      }
      clear() {
        this.queue.clear()
      }
    }
    const MA = (0, oC.createContext)(null);

    function IA() {
      const CC = (0, oC.useContext)(MA);
      if (!CC) throw new Error("A Build a Factory 2 panel outside Baf2Menu");
      return CC
    }

    function eA(CC, DC) {
      return null !== DC && void 0 !== DC ? DC : 1 === CC
    }

    function qA(CC, DC) {
      return CC.every((CC => {
        var lC;
        let [oC, , aC] = CC;
        return !eA(aC, null === (lC = DC.get(oC)) || void 0 === lC ? void 0 : lC.pb)
      }))
    }

    function tA(CC, DC, lC) {
      if (0 === CC.size) return CC;
      const oC = new Map(CC);
      for (const [aC, PC] of CC) {
        const CC = DC.find((CC => {
          let [DC] = CC;
          return DC === aC
        }));
        (!CC || PC.pb === (1 === CC[2]) || PC.atMs < lC) && oC.delete(aC)
      }
      return oC
    }

    function FA(CC) {
      var DC;
      let {
        RC: lC,
        input: aC,
        drops: PC,
        seconds: AC
      } = CC;
      const {
        t: KC
      } = (0, Sa.E)(), LC = IA(), [vC, bC] = (0, oC.useState)(new Map);
      (0, oC.useEffect)((() => {
        PC && bC((CC => tA(CC, PC, Date.now() - BA)))
      }), [PC]), (0, oC.useEffect)((() => {
        const CC = function(CC, DC) {
          let lC = null;
          for (const {
              atMs: oC
            }
            of CC.values()) lC = null === lC ? oC : Math.min(lC, oC);
          return null === lC ? null : lC + DC
        }(vC, BA);
        if (null === CC || !PC) return;
        const DC = setTimeout((() => {
          bC((CC => tA(CC, PC, Date.now() - BA)))
        }), Math.max(0, CC - Date.now()) + 1);
        return () => {
          clearTimeout(DC)
        }
      }), [vC, PC]);
      const cC = HC(aC),
        hC = null !== cC && null !== PC && qA(PC, vC),
        kC = function(CC, DC, lC) {
          return null === CC || null === DC || qA(DC, lC) ? 0 : tC[eC[CC]]
        }(cC, PC, vC);
      return (0, RP.jsxs)(BP, {
        title: KC("buildAFactory2Game:farmDropsTitle", {
          seconds: AC
        }),
        count: null !== (DC = null === PC || void 0 === PC ? void 0 : PC.length) && void 0 !== DC ? DC : 0,
        children: [kC > 0 && (0, RP.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: KC("buildAFactory2Game:farmDropsPower", {
            power: String(kC)
          })
        }), (null === cC || !PC) && (0, RP.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: KC("buildAFactory2Game:farmDropsEmpty")
        }), hC && (0, RP.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: KC("buildAFactory2Game:farmDropsAllVoided")
        }), null !== cC && (null === PC || void 0 === PC ? void 0 : PC.map((CC => {
          var DC;
          let [oC, aC, PC] = CC;
          const AC = aC < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            cC = eA(PC, null === (DC = vC.get(oC)) || void 0 === DC ? void 0 : DC.pb);
          return (0, RP.jsxs)("li", {
            className: na()("Baf2Recipe Baf2FarmDrop", {
              Voided: !cC
            }),
            children: [(0, RP.jsx)(nP, {
              item: oC,
              amount: 1
            }), (0, RP.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, CP.h)(KC, oC)
            }), (0, RP.jsx)("span", {
              className: "Baf2FarmRate",
              children: KC(AC, {
                amount: String(aC)
              })
            }), (0, RP.jsx)("button", {
              type: "button",
              className: na()("Baf2FarmToggle SmallTextBold", {
                Kept: cC
              }),
              "aria-pressed": cC,
              onClick: () => {
                bC(new Map(vC).set(oC, {
                  pb: !cC,
                  atMs: Date.now()
                })), LC.send(function(CC, DC, lC, oC) {
                  return `${FC} ${CC} ${DC} ${lC} ${oC}`
                }(lC[0], lC[1], lC[2], oC))
              },
              children: KC(cC ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, oC)
        })))]
      })
    }
    var JA;
    const OA = String(null !== (JA = MD.Synthesizer.waterPerOp) && void 0 !== JA ? JA : 0);

    function VA(CC) {
      let {
        RC: DC,
        taught: lC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), PC = IA(), [AC, KC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        null !== AC && lC === AC && KC(null)
      }), [AC, lC]);
      const LC = null !== AC && void 0 !== AC ? AC : lC;
      let vC = aC("buildAFactory2Game:synthPick");
      return null !== LC && (vC = aC("buildAFactory2Game:synthGrows", {
        name: (0, CP.h)(aC, LC),
        input: (0, CP.h)(aC, wD),
        water: OA
      })), (0, RP.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, RP.jsx)("div", {
          className: na()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === LC
          }),
          children: vC
        }), (0, RP.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: uD.map(((CC, lC) => {
            const oC = (0, CP.h)(aC, CC),
              AC = CC === LC;
            return (0, RP.jsx)("li", {
              children: (0, RP.jsx)("button", {
                type: "button",
                className: na()("Baf2SynthTile", {
                  Selected: AC
                }),
                title: oC,
                "aria-label": oC,
                "aria-pressed": AC,
                onClick: () => {
                  AC || (KC(CC), PC.send(`${SD} ${DC[0]} ${DC[1]} ${DC[2]} ${lC}`))
                },
                children: (0, RP.jsx)(sa.c, {
                  itemName: CC,
                  amount: 0
                })
              })
            }, CC)
          }))
        })]
      })
    }
    const HA = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function WA(CC) {
      let {
        kind: DC,
        tier: lC,
        coupled: oC,
        level: aC,
        slot: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), LC = zC(eD);
      if (!oC && null !== lC && lC < LC) return (0, RP.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, RP.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, RP.jsx)(Ba.b, {
            name: "lock"
          })
        }), (0, RP.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: AC("buildAFactory2Game:upgradeLocked")
        }), (0, RP.jsx)("span", {
          className: "Baf2TierTag",
          children: AC("buildAFactory2Game:tierTag", {
            tier: String(LC)
          })
        })]
      });
      const vC = function(CC, DC) {
          if (KC() && "Crusher" !== CC && null !== DC) {
            if (mA(tD, DC)) return {
              item: tD,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (mA(qD, DC)) return {
              item: qD,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: eD,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(DC, lC),
        bC = AC(oC ? HA[aC - 1] : vC.emptyKey),
        cC = null !== lC ? function(CC, DC, lC, oC) {
          if (!KC() || !lC || "Crusher" === CC || DC < 10) return null;
          const aC = zC(tD);
          if (oC < 3 && aC > 1 && (2 === oC || DC >= aC)) return {
            tier: aC,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const PC = zC(qD);
          if (1 === oC && PC > 1) return {
            tier: PC,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(DC, lC, oC, aC) : null;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2UpgradeSocket", {
          Fitted: oC
        }),
        children: [(0, RP.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [oC && PC, !oC && (0, RP.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, RP.jsx)(sa.c, {
              itemName: vC.item,
              amount: 0
            })
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, RP.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: AC("buildAFactory2Game:upgradeTitle")
          }), (0, RP.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: bC
          }), oC && aC >= 2 && "Crusher" === DC && (0, RP.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: AC("buildAFactory2Game:couplerCrusherHint")
          }), cC && null !== lC && lC < cC.tier && (0, RP.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, RP.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, RP.jsx)(Ba.b, {
                name: "lock"
              })
            }), AC(cC.lockedKey), (0, RP.jsx)("span", {
              className: "Baf2TierTag",
              children: AC("buildAFactory2Game:tierTag", {
                tier: String(cC.tier)
              })
            })]
          }), cC && null !== lC && lC >= cC.tier && (0, RP.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: AC(cC.nextKey)
          })]
        })]
      })
    }

    function mA(CC, DC) {
      const lC = zC(CC);
      return lC > 1 && DC >= lC
    }
    var fA = lC(39094);
    const GA = (0, NC.F)(MD.Condenser, MD.Condenser.fluidMade),
      gA = .05;
    class zA extends iA {}

    function YA(CC) {
      return QP(CC, "")
    }

    function NA(CC, DC, lC) {
      return CC(DC ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: lC
      })
    }

    function pA(CC, DC, lC, oC) {
      return lC <= gA && oC <= gA ? null : oC <= gA || lC <= gA ? NA(CC, DC, oC <= gA ? QP(lC, "+") : QP(oC, "\u2212")) : CC(DC ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: YA(lC),
        used: YA(oC)
      })
    }

    function CK(CC, DC) {
      return Math.min(100, 100 * CC / Math.max(1, DC))
    }

    function DK(CC) {
      let {
        stored: DC,
        cap: lC,
        netPerS: oC,
        rates: aC,
        cryo: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), KC = function(CC, DC, lC, oC) {
        return lC <= 0 ? CC("buildAFactory2Game:waterNoStorage") : DC >= lC ? CC("buildAFactory2Game:powerFull") : oC > gA ? CC("buildAFactory2Game:powerFullIn", {
          time: iP(CC, (lC - DC) / oC)
        }) : oC < -.05 ? DC <= 0 ? CC("buildAFactory2Game:waterEmpty") : CC("buildAFactory2Game:powerEmptyIn", {
          time: iP(CC, DC / -oC)
        }) : CC("buildAFactory2Game:powerSteady")
      }(AC, DC, lC, oC), LC = lC > 0 && DC < lC && Math.abs(oC) <= gA, vC = AC(PC ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), bC = null !== aC ? `${aC} \xb7 ${KC}` : LC ? vC : `${vC} \xb7 ${KC}`;
      return (0, RP.jsxs)(RP.Fragment, {
        children: [(0, RP.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, RP.jsx)("div", {
            style: {
              width: `${CK(DC,lC)}%`
            }
          })
        }), (0, RP.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, RP.jsx)("span", {
            children: lC > 0 && AC("buildAFactory2Game:powerStored", {
              stored: (0, NC.O)(DC),
              cap: (0, NC.O)(lC)
            })
          }), (0, RP.jsx)("span", {
            className: na()("Baf2WaterNet", {
              Draining: oC < -.05
            }),
            children: bC
          })]
        })]
      })
    }

    function lK(CC) {
      let {
        water: DC,
        at: lC,
        side: oC = null
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), PC = IA(), [AC, KC, LC] = DC;
      return (0, RP.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, RP.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: aC(null === oC ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${oC}`)
          }), (0, RP.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              PC.send(`${NC.B} ${lC[0]} ${lC[1]} ${lC[2]}${"cryoOut"===oC?" cryo":""}`)
            },
            children: aC("buildAFactory2Game:waterDetails")
          })]
        }), (0, RP.jsx)(DK, {
          stored: AC,
          cap: KC,
          netPerS: LC,
          rates: NA(aC, "cryoOut" === oC, QP(Math.abs(LC), LC < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === oC
        })]
      })
    }

    function oK(CC, DC) {
      var lC, oC, aC;
      const PC = !0 === DC.baf2WaterCryo,
        AC = null !== (lC = null === (oC = DC.baf2WaterMakers.find((CC => CC[0] === (PC ? NC.c : "Condenser")))) || void 0 === oC ? void 0 : oC[1]) && void 0 !== lC ? lC : 0,
        KC = [],
        LC = (DC, lC, oC) => {
          DC > 0 && KC.push(CC(1 === DC ? lC : oC, {
            count: String(DC)
          }))
        };
      return PC ? LC(AC, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : LC(AC, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), LC(null !== (aC = DC.baf2WaterPipes) && void 0 !== aC ? aC : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), LC(DC.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), KC.join(" \xb7 ")
    }

    function aK(CC, DC) {
      if (!0 === DC.baf2WaterCryo) return function(CC, DC) {
        const lC = MD[NC.c];
        switch (DC.baf2WaterThis) {
          case "pipe":
            return {
              text: CC("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: CC("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var oC;
            const [aC, PC] = null !== (oC = DC.baf2WaterThisRates) && void 0 !== oC ? oC : [(0, NC.F)(lC, lC.cryoMade), (0, NC.F)(lC, lC.powerPerOp)];
            return !0 === DC.baf2WaterDriven ? {
              text: CC("buildAFactory2Game:cryoThisMixerDriven", {
                rate: YA(aC)
              }),
              bad: !1
            } : {
              text: CC("buildAFactory2Game:cryoThisMixer", {
                rate: YA(aC),
                power: YA(PC)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: CC("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(CC, DC);
      const lC = !0 === DC.baf2WaterDriven,
        oC = MD.Condenser;
      switch (DC.baf2WaterThis) {
        case "pipe":
          return {
            text: CC("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: CC("buildAFactory2Game:waterThisTank", {
              tank: (0, NC.O)(NC.s),
              cap: (0, NC.O)(DC.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var aC;
          const [PC, AC] = null !== (aC = DC.baf2WaterThisRates) && void 0 !== aC ? aC : [GA, (0, NC.F)(oC, oC.powerPerOp)];
          return lC ? {
            text: CC("buildAFactory2Game:waterThisCondenserDriven", {
              rate: YA(PC)
            }),
            bad: !1
          } : {
            text: CC("buildAFactory2Game:waterThisCondenser", {
              rate: YA(PC),
              power: YA(AC)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: CC("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function PK(CC, DC) {
      const lC = DC.baf2WaterMakers.some((CC => !0 === CC[5]));
      if (!0 === DC.baf2WaterCryo) {
        const oC = DC.baf2WaterUsedPerS - DC.baf2WaterMadePerS,
          aC = lC || oC <= gA ? 0 : (0, NC.D)(oC);
        return 0 === aC ? null : aC > 1 ? CC("buildAFactory2Game:cryoNextMixers", {
          mixers: String(aC)
        }) : CC("buildAFactory2Game:cryoNextOne")
      }
      const oC = lC ? null : function(CC, DC) {
        const lC = DC - CC;
        return lC <= gA ? null : Math.ceil(lC / GA)
      }(DC.baf2WaterMadePerS, DC.baf2WaterUsedPerS);
      return null === oC ? null : oC > 1 ? CC("buildAFactory2Game:waterNextCondensers", {
        condensers: String(oC)
      }) : CC("buildAFactory2Game:waterNextOne")
    }

    function AK(CC) {
      let {
        item: DC,
        label: lC,
        note: oC,
        value: aC,
        dim: PC,
        bad: AC
      } = CC;
      return (0, RP.jsxs)("li", {
        className: na()("Baf2WaterRow", {
          Dim: PC,
          Bad: AC
        }),
        children: [(0, RP.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), (0, RP.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, RP.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: lC
          }), oC && (0, RP.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: oC
          })]
        }), (0, RP.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: aC
        })]
      })
    }

    function KK(CC) {
      return fA.s[CC] ? CC : "Reactor Port"
    }

    function LK(CC) {
      let {
        message: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), oC = !0 === DC.baf2WaterCryo, aC = (CC, DC) => NA(lC, oC, QP(CC, DC));
      return (0, RP.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, RP.jsxs)("section", {
          children: [(0, RP.jsxs)("h3", {
            children: [lC("buildAFactory2Game:waterMakes"), (0, RP.jsx)("span", {
              children: aC(DC.baf2WaterMadePerS, "+")
            })]
          }), (0, RP.jsxs)("ul", {
            children: [0 === DC.baf2WaterMakers.length && (0, RP.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: lC(oC ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), DC.baf2WaterMakers.map((CC => {
              let [DC, oC, PC, AC, KC, LC] = CC;
              const vC = lC("buildAFactory2Game:powerRunning", {
                amount: String(PC)
              });
              let bC = KC > 0 ? lC("buildAFactory2Game:waterMakerPower", {
                running: vC,
                power: YA(KC)
              }) : vC;
              return LC && (bC = lC(0 === PC && AC <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, RP.jsx)(AK, {
                item: DC,
                label: `${(0,CP.h)(lC,DC)} \xd7${oC}`,
                note: bC,
                value: PC > 0 || LC && AC > 0 ? aC(AC, "+") : lC("buildAFactory2Game:powerIdle"),
                dim: 0 === PC && !LC,
                bad: LC
              }, DC)
            }))]
          })]
        }), (0, RP.jsxs)("section", {
          children: [(0, RP.jsxs)("h3", {
            children: [lC("buildAFactory2Game:waterUses"), (0, RP.jsx)("span", {
              children: aC(DC.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, RP.jsxs)("ul", {
            children: [0 === DC.baf2WaterUsers.length && (0, RP.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: lC(oC ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), DC.baf2WaterUsers.map((CC => {
              let [DC, oC, PC, AC] = CC;
              const KC = fA.s[DC] ? (0, CP.h)(lC, DC) : DC;
              return (0, RP.jsx)(AK, {
                item: KK(DC),
                label: oC > 1 ? `${KC} \xd7${oC}` : KC,
                note: AC ? lC("buildAFactory2Game:waterPortFirst") : void 0,
                value: PC > 0 ? aC(PC, "\u2212") : lC("buildAFactory2Game:powerIdle"),
                dim: 0 === PC
              }, DC)
            }))]
          })]
        })]
      })
    }

    function vK(CC) {
      var DC, lC, aC, PC, AC;
      let {
        store: KC,
        close: LC
      } = CC;
      const {
        t: vC
      } = (0, Sa.E)(), bC = function(CC) {
        const [DC, lC] = (0, oC.useState)((() => CC.get()));
        return (0, oC.useEffect)((() => (lC(CC.get()), CC.subscribe((() => {
          lC(CC.get())
        })))), [CC]), DC
      }(KC), cC = null !== (DC = null === bC || void 0 === bC ? void 0 : bC.baf2WaterStored) && void 0 !== DC ? DC : 0, hC = null !== (lC = null === bC || void 0 === bC ? void 0 : bC.baf2WaterCap) && void 0 !== lC ? lC : 0, kC = null !== (aC = null === bC || void 0 === bC ? void 0 : bC.baf2WaterMadePerS) && void 0 !== aC ? aC : 0, QC = null !== (PC = null === bC || void 0 === bC ? void 0 : bC.baf2WaterUsedPerS) && void 0 !== PC ? PC : 0, rC = null !== (AC = null === bC || void 0 === bC ? void 0 : bC.baf2WaterNetPerS) && void 0 !== AC ? AC : kC - QC, yC = bC && aK(vC, bC), iC = bC && PK(vC, bC), XC = !0 === (null === bC || void 0 === bC ? void 0 : bC.baf2WaterCryo);
      return (0, RP.jsx)(rA.e, {
        close: LC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== bC && hC <= 0 ? (0, RP.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, RP.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, RP.jsx)(sa.c, {
                  itemName: XC ? Ql.e : NC.j,
                  amount: 0
                })
              }), (0, RP.jsxs)("div", {
                children: [(0, RP.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: vC(XC ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), bC && (0, RP.jsx)("p", {
                  children: oK(vC, bC)
                })]
              })]
            }), (0, RP.jsx)(yA.i, {
              onClick: LC
            })]
          }), bC && yC && (0, RP.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, RP.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, RP.jsx)(DK, {
                stored: cC,
                cap: hC,
                netPerS: rC,
                cryo: XC,
                rates: pA(vC, XC, kC, QC)
              })
            }), (0, RP.jsx)("div", {
              className: na()("Baf2WaterThis", {
                Bad: yC.bad
              }),
              children: yC.text
            }), bC.baf2WaterDriven && (0, RP.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, RP.jsx)(Ba.b, {
                name: "bolt"
              }), vC(XC ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), iC && (0, RP.jsx)("p", {
              className: "Baf2WaterNext",
              children: iC
            }), (0, RP.jsx)(LK, {
              message: bC
            })]
          })]
        })
      })
    }
    class bK {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(CC, DC) {
        const lC = this.get(CC);
        lC && null === DC.opLeftMs && null === DC.fuelLeftMs && DC.status === lC.status ? DC = {
          ...DC,
          opLeftMs: lC.opLeftMs,
          fuelLeftMs: lC.fuelLeftMs,
          burning: lC.burning
        } : this.updates++, this.pos = CC, this.view = DC;
        for (const oC of this.listeners) oC()
      }
      get(CC) {
        return null !== this.pos && this.pos[0] === CC[0] && this.pos[1] === CC[1] && this.pos[2] === CC[2] ? this.view : null
      }
      forget(CC) {
        null !== this.get(CC) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }

    function cK(CC, DC, lC, oC) {
      return "noFuel" === DC && oC && !al(MD[CC]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === DC && !0 === (null === lC || void 0 === lC ? void 0 : lC.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === DC && !0 === (null === lC || void 0 === lC ? void 0 : lC.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === DC && !0 === (null === lC || void 0 === lC ? void 0 : lC.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === DC && !0 === (null === lC || void 0 === lC ? void 0 : lC.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : hK(DC, lC) ? "buildAFactory2Game:machineStatus_noInputShort" : function(CC, DC) {
        const lC = MD[CC];
        if ("noFuel" === DC && void 0 !== lC.fuels) return al(lC) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (lC.mobFarm && ("noInput" === DC || "badInput" === DC)) return `buildAFactory2Game:machineStatus_${DC}MobFarm`;
        if ("outputFull" === DC && (void 0 !== lC.table || lC.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === DC && fD(lC)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== lC.cryoMade && ("noInput" === DC || "noOutlet" === DC || "fluidFull" === DC)) return `buildAFactory2Game:machineStatus_${DC}Mixer`;
        return `buildAFactory2Game:machineStatus_${DC}`
      }(CC, DC)
    }

    function hK(CC, DC) {
      return "noInput" === CC && null !== DC && void 0 !== DC && DC.input && DC.inputShort ? {
        input: DC.input,
        short: DC.inputShort
      } : null
    }

    function kK(CC) {
      return wa(CC) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== CC.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function QK(CC) {
      const DC = (0, MC.we)(CC);
      return `Baf2Pane Baf2Pane${DC.charAt(0).toUpperCase()}${DC.slice(1)}`
    }

    function rK(CC, DC) {
      const [lC, aC] = (0, oC.useState)((() => CC.get(DC)));
      return (0, oC.useEffect)((() => {
        aC(CC.get(DC));
        const lC = CC.subscribe((() => {
          aC(CC.get(DC))
        }));
        return () => {
          lC(), CC.forget(DC)
        }
      }), [CC, ...DC]), lC
    }

    function yK(CC, DC, lC, oC) {
      const aC = MD[CC],
        PC = DC && aC.couplable ? VD(aC, lC) : aC,
        AC = null !== oC && Dl(PC) ? function(CC, DC) {
          var lC;
          return null !== (lC = null !== DC && Dl(CC) ? Kl[DC] : void 0) && void 0 !== lC ? lC : CC.opMs
        }(PC, Ll(oC)) : PC.opMs;
      return AC === PC.opMs ? PC : {
        ...PC,
        opMs: AC
      }
    }

    function iK(CC) {
      let {
        running: DC,
        opMs: lC,
        opLeftMs: oC,
        updateCount: aC
      } = CC;
      return (0, RP.jsx)("div", {
        className: na()("Baf2MachineProgress", {
          Running: DC
        }),
        children: (0, RP.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: lC / 1e3 + "s",
            animationDelay: null === oC ? void 0 : (oC - lC) / 1e3 + "s"
          }
        }, aC)
      })
    }

    function XK(CC) {
      let {
        running: DC,
        leftMs: lC,
        periodMs: oC,
        updateCount: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), AC = Math.min(Math.max(null !== lC && void 0 !== lC ? lC : 0, 0), oC), KC = DC && AC > 0, LC = PC("buildAFactory2Game:machineBarFuel");
      return (0, RP.jsx)("div", {
        className: na()("Baf2FuelBurn", {
          Draining: KC
        }),
        role: "img",
        title: LC,
        "aria-label": LC,
        children: (0, RP.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: KC ? {
            animationDuration: oC / 1e3 + "s",
            animationDelay: (AC - oC) / 1e3 + "s"
          } : {
            transform: `scaleY(${AC/oC})`
          }
        }, aC)
      })
    }

    function RK(CC, DC, lC) {
      let [oC, aC] = lC;
      const PC = 1 !== oC ? ja(DC) : null;
      return {
        amount: oC,
        have: aC,
        item: CC(PC || (0, CP.d)(DC))
      }
    }

    function EK(CC) {
      return Dl(CC) ? "buildAFactory2Game:machineBarMining" : ll(CC) ? "buildAFactory2Game:machineBarCutting" : void 0 !== CC.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function xK(CC) {
      var DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC;
      let {
        kind: EC,
        RC: xC,
        store: nC,
        power: wC,
        renderSlot: uC
      } = CC;
      const {
        t: jC
      } = (0, Sa.E)(), SC = rK(nC, xC), BC = MD[EC], sC = null !== (DC = null === SC || void 0 === SC ? void 0 : SC.coupled) && void 0 !== DC && DC, ZC = null !== (lC = null === SC || void 0 === SC ? void 0 : SC.couplerLevel) && void 0 !== lC ? lC : 1, UC = yK(EC, sC, ZC, null !== (oC = null === SC || void 0 === SC || null === (aC = SC.dug) || void 0 === aC ? void 0 : aC.item) && void 0 !== oC ? oC : null), TC = null !== (PC = null === SC || void 0 === SC ? void 0 : SC.status) && void 0 !== PC ? PC : null, dC = null !== (AC = null === SC || void 0 === SC ? void 0 : SC.power) && void 0 !== AC ? AC : null, MC = null !== (KC = null === SC || void 0 === SC ? void 0 : SC.opLeftMs) && void 0 !== KC ? KC : null, IC = null !== (LC = null === SC || void 0 === SC ? void 0 : SC.dug) && void 0 !== LC ? LC : null, eC = null !== IC && Dl(BC) ? Kl[null !== (vC = Ll(IC.item)) && void 0 !== vC ? vC : ""] : void 0, qC = void 0 === eC ? null : 6e4 / eC, tC = null !== (bC = null === SC || void 0 === SC ? void 0 : SC.powerCap) && void 0 !== bC ? bC : 4e3, FC = null !== (cC = null === SC || void 0 === SC ? void 0 : SC.tier) && void 0 !== cC ? cC : null, JC = void 0 !== UC.powerMade, OC = null !== BC.fuelSlot ? uC(BC.fuelSlot) : null, VC = OD(BC), HC = !sC && !0 === (null === SC || void 0 === SC ? void 0 : SC.fuelFed), mC = !sC && !0 === (null === SC || void 0 === SC ? void 0 : SC.fuelFeeds), fC = null !== BC.fuelSlot && !sC, GC = null !== (hC = null === SC || void 0 === SC ? void 0 : SC.fuelLeftMs) && void 0 !== hC ? hC : null, gC = function(CC, DC, lC) {
        var oC;
        const aC = null === DC ? void 0 : Pl[DC];
        return Math.max(null !== (oC = null !== aC && void 0 !== aC ? aC : lC) && void 0 !== oC ? oC : 0, CC.opMs)
      }(UC, null !== (kC = null === SC || void 0 === SC ? void 0 : SC.burning) && void 0 !== kC ? kC : null, GC), zC = null !== (QC = null === SC || void 0 === SC ? void 0 : SC.fuelKeep) && void 0 !== QC ? QC : null, YC = null === TC ? null : cK(EC, TC, SC, HC), NC = null === TC ? null : hK(TC, SC);
      return (0, RP.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RP.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: jC((0, CP.d)(EC))
          }), IC && (0, RP.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [jC("Tree Cutter" === EC ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, RP.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RP.jsx)(sa.c, {
                itemName: IC.item,
                amount: 0
              })
            }), (0, RP.jsx)(Za.b, {
              text: IC.name
            })]
          }), null !== qC && (0, RP.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: jC("buildAFactory2Game:machineDigsFixed", {
              perMin: String(qC)
            })
          }), (null === SC || void 0 === SC ? void 0 : SC.field) && (0, RP.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, RP.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, RP.jsx)(sa.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), jC("buildAFactory2Game:machineField", {
              planted: String(SC.field[0]),
              ripe: String(SC.field[1])
            })]
          }), (0, RP.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RP.jsxs)("div", {
              className: na()("Baf2MachineColumn", {
                Baf2Burns: fC
              }),
              children: [null !== UC.inputSlot && (0, RP.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, RP.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jC(kK(UC))
                }), uC(UC.inputSlot)]
              }), null !== BC.fuelSlot && !sC && (0, RP.jsxs)("div", {
                className: na()("Baf2MachineSlot", {
                  Baf2FuelFed: HC
                }),
                children: [(0, RP.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [HC && (0, RP.jsx)(Ba.b, {
                    name: "fire"
                  }), jC("buildAFactory2Game:machineFuel")]
                }), (0, RP.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, RP.jsx)(XK, {
                    running: "running" === TC,
                    leftMs: GC,
                    periodMs: gC,
                    updateCount: nC.updateCount
                  }), OC]
                })]
              }), null !== BC.fuelSlot && sC && (0, RP.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, RP.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jC("buildAFactory2Game:machineFuel")
                }), (0, RP.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: jC("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": jC("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, RP.jsx)(Ba.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, RP.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, RP.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jC(EK(UC))
              }), (0, RP.jsx)(iK, {
                running: "running" === TC,
                opMs: UC.opMs,
                opLeftMs: MC,
                updateCount: nC.updateCount
              })]
            }), UC.outputSlots.length > 0 && (0, RP.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RP.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jC("buildAFactory2Game:machineOutput")
              }), (0, RP.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: UC.outputSlots.map((CC => (0, RP.jsx)("div", {
                  children: uC(CC)
                }, CC)))
              })]
            }), null !== dC && JC && (0, RP.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, RP.jsx)("div", {
                style: {
                  height: 100 * dC / tC + "%"
                }
              })
            })]
          }), fC && null !== zC && (0, RP.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RP.jsx)(Ba.b, {
              name: "arrows-rotate"
            }), jC(ll(UC) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(zC)
            })]
          }), (HC || mC) && (0, RP.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, RP.jsx)(Ba.b, {
              name: "fire"
            }), jC(HC ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), BC.couplable && (0, RP.jsx)(WA, {
            kind: EC,
            tier: FC,
            coupled: sC,
            level: ZC,
            slot: VC === BC.fuelSlot ? OC : null !== VC ? uC(VC) : null
          }), null !== dC && !JC && !0 === (null === SC || void 0 === SC ? void 0 : SC.reactorPowered) && (0, RP.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: jC("buildAFactory2Game:machineReactorPowered")
          }), null !== dC && !JC && !0 !== (null === SC || void 0 === SC ? void 0 : SC.reactorPowered) && (0, RP.jsx)(wA, {
            stored: dC,
            cap: tC,
            rates: null !== (rC = null === SC || void 0 === SC ? void 0 : SC.powerRates) && void 0 !== rC ? rC : null
          }), (null === SC || void 0 === SC ? void 0 : SC.water) && (0, RP.jsx)(lK, {
            water: SC.water,
            at: xC,
            side: SC.cryo ? "waterIn" : null
          }), (null === SC || void 0 === SC ? void 0 : SC.cryo) && (0, RP.jsx)(lK, {
            water: SC.cryo,
            at: xC,
            side: "cryoOut"
          }), null !== SC && void 0 !== SC && SC.inertCoupler ? (0, RP.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: jC("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, CP.h)(jC, SC.inertCoupler)
            })
          }) : null !== YC && (0, RP.jsx)("div", {
            className: na()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== TC
            }),
            children: jC(YC, NC ? RK(jC, NC.input, NC.short) : void 0)
          })]
        }), (0, RP.jsxs)("div", {
          className: na()("Baf2MachineSide", {
            Baf2SynthSide: fD(BC)
          }),
          children: [fD(BC) && (0, RP.jsx)(VA, {
            RC: xC,
            taught: null !== (yC = null === SC || void 0 === SC ? void 0 : SC.taught) && void 0 !== yC ? yC : null
          }, xC.join(",")), JC && (0, RP.jsx)(jA, {
            kind: EC,
            def: UC,
            RC: xC,
            power: wC,
            stored: null !== dC && void 0 !== dC ? dC : 0,
            cap: tC
          }), WC(BC) && (0, RP.jsx)(FA, {
            RC: xC,
            input: null !== (iC = null === SC || void 0 === SC ? void 0 : SC.input) && void 0 !== iC ? iC : null,
            drops: null !== (XC = null === SC || void 0 === SC ? void 0 : SC.farm) && void 0 !== XC ? XC : null,
            seconds: String(UC.opMs / 1e3)
          }), !JC && !WC(BC) && !fD(BC) && (0, RP.jsx)(YP, {
            kind: EC,
            def: UC,
            input: null !== (RC = null === SC || void 0 === SC ? void 0 : SC.input) && void 0 !== RC ? RC : null,
            tier: null !== FC && void 0 !== FC ? FC : 1,
            noSeeds: !0 === (null === SC || void 0 === SC ? void 0 : SC.noSeeds)
          })]
        })]
      })
    }

    function nK(CC, DC, lC, oC) {
      var aC;
      const PC = MD[CC],
        AC = [PC.inputSlot, PC.fuelSlot, ...null !== (aC = PC.inputSlots) && void 0 !== aC ? aC : []].filter((CC => null !== CC));
      return {
        render: aC => {
          let {
            RC: PC,
            renderSlot: AC
          } = aC;
          return (0, RP.jsx)(MA.Provider, {
            value: oC,
            children: (0, RP.jsx)(xK, {
              kind: CC,
              RC: PC,
              store: DC,
              power: lC,
              renderSlot: AC
            })
          })
        },
        quickMoveRange: AC.length > 0 ? [Math.min(...AC), Math.max(...AC) + 1] : [0, 0],
        className: QK(CC)
      }
    }
    const wK = "Assembler";

    function uK(CC) {
      var DC, lC, oC, aC, PC, AC, KC, LC, vC;
      let {
        RC: bC,
        store: cC,
        renderSlot: hC
      } = CC;
      const {
        t: kC
      } = (0, Sa.E)(), QC = rK(cC, bC), rC = null !== (DC = null === QC || void 0 === QC ? void 0 : QC.tier) && void 0 !== DC ? DC : 1, yC = null !== (lC = null === QC || void 0 === QC ? void 0 : QC.taught) && void 0 !== lC ? lC : null, iC = YD(wK, {
        coupled: !1,
        taught: yC
      }), XC = null !== (oC = iC.bench) && void 0 !== oC ? oC : null, RC = null !== (aC = null === QC || void 0 === QC ? void 0 : QC.status) && void 0 !== aC ? aC : null, EC = null !== (PC = null === QC || void 0 === QC ? void 0 : QC.power) && void 0 !== PC ? PC : null, xC = null !== (AC = null === QC || void 0 === QC ? void 0 : QC.powerCap) && void 0 !== AC ? AC : 4e3;
      return (0, RP.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, RP.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: kC((0, CP.d)(wK))
          }), XC && (0, RP.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [kC("buildAFactory2Game:benchMakes"), (0, RP.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, RP.jsx)(sa.c, {
                itemName: XC.output,
                amount: 0
              })
            }), (null === QC || void 0 === QC ? void 0 : QC.taughtName) && (0, RP.jsx)(Za.b, {
              text: QC.taughtName
            }), XC.outputAmount > 1 && (0, RP.jsxs)("span", {
              children: ["\xd7", XC.outputAmount]
            })]
          }), !XC && (0, RP.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: kC("buildAFactory2Game:benchTeachHint")
          }), (0, RP.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, RP.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (KC = iC.inputSlots) && void 0 !== KC ? KC : []).map(((CC, DC) => {
                const lC = null === XC || void 0 === XC ? void 0 : XC.inputs[DC];
                return (0, RP.jsxs)("div", {
                  className: na()("Baf2BenchInput", {
                    Spare: !lC
                  }),
                  children: [(0, RP.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [hC(CC), lC && (0, RP.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, RP.jsx)(sa.c, {
                        itemName: lC.item,
                        amount: 0
                      })
                    })]
                  }), (0, RP.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: lC ? `\xd7${lC.amount}` : "\xa0"
                  })]
                }, CC)
              }))
            }), (0, RP.jsx)(iK, {
              running: "running" === RC,
              opMs: iC.opMs,
              opLeftMs: null !== (LC = null === QC || void 0 === QC ? void 0 : QC.opLeftMs) && void 0 !== LC ? LC : null,
              updateCount: cC.updateCount
            }), (0, RP.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, RP.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: kC("buildAFactory2Game:machineOutput")
              }), (0, RP.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: iC.outputSlots.map((CC => (0, RP.jsx)("div", {
                  children: hC(CC)
                }, CC)))
              })]
            })]
          }), null !== EC && (0, RP.jsx)(wA, {
            stored: EC,
            cap: xC,
            rates: null !== (vC = null === QC || void 0 === QC ? void 0 : QC.powerRates) && void 0 !== vC ? vC : null
          }), null !== RC && (0, RP.jsx)("div", {
            className: na()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== RC
            }),
            children: kC(cK(wK, RC, QC, !1))
          }), XC && XC.inputs.length > 1 && (0, RP.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: kC("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, RP.jsx)(pP, {
            taught: yC,
            tier: rC
          }), XC && (0, RP.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: kC("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function jK(CC) {
      var DC;
      const lC = null !== (DC = MD[wK].inputSlots) && void 0 !== DC ? DC : [];
      return {
        render: DC => {
          let {
            RC: lC,
            renderSlot: oC
          } = DC;
          return (0, RP.jsx)(uK, {
            RC: lC,
            store: CC,
            renderSlot: oC
          })
        },
        quickMoveRange: [Math.min(...lC), Math.max(...lC) + 1],
        className: QK(wK)
      }
    }
    var SK = lC(125),
      BK = lC(1228),
      sK = lC(3176);
    const ZK = 600,
      UK = .5,
      TK = 4,
      dK = 1200,
      MK = 140,
      IK = 100,
      eK = 32,
      qK = 16,
      tK = 100.5,
      FK = 90,
      JK = 1.5,
      OK = 50;

    function VK(CC) {
      switch (Ul(CC)) {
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
    const HK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function WK(CC) {
      const DC = Math.ceil(60 * CC / IK);
      return {
        fuel: Math.max(eK, DC),
        waste: Math.max(qK, DC)
      }
    }

    function mK(CC, DC, lC) {
      const [oC, aC, PC] = [CC - 2, DC - 2, lC - 2];
      return 2 * (oC * aC + aC * PC + PC * oC) * MK
    }

    function fK(CC, DC, lC) {
      return Math.max(0, CC - 2) * Math.max(0, DC - 2) * Math.max(0, lC - 2)
    }

    function GK(CC, DC) {
      const [lC, oC, aC] = CC, PC = lC * oC * aC, AC = new Float32Array(PC);
      let KC = 0,
        LC = 0,
        vC = 0,
        bC = 0,
        cC = 0;
      const hC = (CC, PC, AC) => CC < 0 || CC >= lC || PC < 0 || PC >= oC || AC < 0 || AC >= aC ? 0 : DC[(PC * aC + AC) * lC + CC];
      for (let yC = 0; yC < oC; yC++)
        for (let CC = 0; CC < aC; CC++)
          for (let oC = 0; oC < lC; oC++) {
            const PC = (yC * aC + CC) * lC + oC,
              kC = DC[PC];
            if (1 === kC) {
              KC++;
              let DC = 0;
              for (const [lC, aC, PC] of HK) {
                const AC = hC(oC + lC, yC + aC, CC + PC);
                1 !== AC && 2 !== AC || DC++
              }
              AC[PC] = ZK * (1 + UK * Math.min(DC, TK)), bC += AC[PC]
            } else if (2 === kC) LC++;
            else if (3 === kC) {
              vC++;
              HK.some((DC => {
                let [lC, aC, PC] = DC;
                return 1 === hC(oC + lC, yC + aC, CC + PC)
              })) && (cC += dK)
            }
          }
      const kC = mK(lC + 2, oC + 2, aC + 2),
        QC = Math.min(bC, cC, kC),
        rC = KC > 0 ? bC * IK / KC : 0;
      return {
        rods: KC,
        graphite: LC,
        channels: vC,
        fuelHeat: bC,
        cooling: cC,
        size: kC,
        max: QC,
        vol: PC,
        powerPerUnit: rC,
        pelletsPerMin: rC > 0 ? QC / rC * 60 : 0,
        waterPerS: QC * NC.o,
        rodHeat: AC
      }
    }
    const gK = 0,
      zK = 1,
      YK = 6,
      NK = 7,
      pK = 8;

    function CL(CC, DC) {
      const [lC, oC, aC] = CC, PC = new Uint8Array(lC * oC * aC), AC = (CC, PC, AC) => CC < 0 || CC >= lC || PC < 0 || PC >= oC || AC < 0 || AC >= aC ? 0 : DC[(PC * aC + AC) * lC + CC];
      for (let KC = 0; KC < oC; KC++)
        for (let CC = 0; CC < aC; CC++)
          for (let oC = 0; oC < lC; oC++) {
            const LC = (KC * aC + CC) * lC + oC,
              vC = DC[LC];
            if (1 === vC) {
              let DC = 0;
              for (const [lC, aC, PC] of HK) {
                const LC = AC(oC + lC, KC + aC, CC + PC);
                DC += 1 === LC || 2 === LC ? 1 : 0
              }
              PC[LC] = zK + Math.min(DC, TK)
            } else if (3 === vC) {
              const DC = HK.some((DC => {
                let [lC, aC, PC] = DC;
                return 1 === AC(oC + lC, KC + aC, CC + PC)
              }));
              PC[LC] = DC ? YK : NK
            } else 2 === vC && (PC[LC] = pK)
          }
      return PC
    }

    function DL(CC) {
      return CC.fuelHeat <= CC.cooling && CC.fuelHeat <= CC.size ? "fuel" : CC.cooling <= CC.size ? "cooling" : "size"
    }
    const lL = FK;

    function oL(CC, DC, lC) {
      return Math.round(CC * DC * lC * 25e3 * (1 + .25 * (Math.min(CC, DC, lC) - 2)))
    }

    function aL(CC) {
      return Math.max(0, Math.min(NC.e, CC))
    }

    function PL(CC, DC, lC) {
      const oC = DC * aL(lC);
      return CC <= 0 ? 0 : oC > 0 ? Math.min(200, 100 * CC / oC) : 200
    }

    function AL(CC, DC) {
      const lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? JK : 1;
      return Math.min(CC.fuelHeat * lC, CC.cooling * aL(DC), CC.size * lC)
    }

    function KL(CC) {
      return 2 + CC / 10
    }
    const LL = "buildAFactory2Game:";

    function vL(CC) {
      var DC;
      return null !== (DC = CC.baf2RxMood) && void 0 !== DC ? DC : function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const lC = [
          ["calm", 50],
          ["warm", lL],
          ["hot", tK]
        ];
        for (const [oC, aC] of lC)
          if (CC < aC + (oC === DC ? 3 : 0)) return oC;
        return "alarm"
      }(CC.baf2RxHeat)
    }
    const bL = 120;

    function cL(CC) {
      const DC = CC.baf2RxState;
      if ("running" === DC && CC.baf2RxHeat > tK) return {
        label: `${LL}rxState_tooHot`,
        tone: "bad",
        fix: `${LL}rxFix_tooHot`
      };
      switch (DC) {
        case "running":
          return {
            label: `${LL}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${LL}rxState_idle`, tone: "off", fix: `${LL}rxFix_idle`
          };
        case "scram":
          return {
            label: `${LL}rxState_scram`, tone: "off", fix: CC.baf2RxHeat < OK ? `${LL}rxFix_scramCool` : `${LL}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${LL}rxState_${DC}`, tone: "off", fix: `${LL}rxFix_${DC}`
          };
        case "melted":
          return {
            label: `${LL}rxState_melted`, tone: "bad", fix: `${LL}rxFix_melted`
          };
        default:
          return {
            label: `${LL}rxState_${DC}`, tone: "warn", fix: `${LL}rxFix_${DC}`
          }
      }
    }

    function hL(CC) {
      const [DC, lC, oC] = CC.baf2RxStats;
      return {
        fuelHeat: DC,
        cooling: lC * (CC.baf2RxCryo ? Math.max(1, aL(CC.baf2RxWater / 100)) : 1),
        size: oC
      }
    }

    function kL(CC) {
      var DC;
      const lC = "idle" === CC.baf2RxState || "running" === CC.baf2RxState && CC.baf2RxHeat <= tK || "scram" === CC.baf2RxState && CC.baf2RxHeat < OK;
      if (0 === (CC.baf2RxFlags & ED) || !CC.baf2RxFormed || !lC) return null;
      const {
        fuelHeat: oC,
        cooling: aC,
        size: PC
      } = hL(CC), AC = Math.min(oC, aC, PC), KC = DL({
        fuelHeat: oC,
        cooling: aC,
        size: PC
      }), LC = "cooling" === KC && !0 === CC.baf2RxCryoOpen && !CC.baf2RxCryo, vC = null !== (DC = CC.baf2RxCells) && void 0 !== DC ? DC : "", bC = ("fuel" === KC || "cooling" === KC && !0 === CC.baf2RxCryo) && vC.length > 0 && !vC.includes(String(0)), cC = LC ? "Cryo" : "scram" === CC.baf2RxState ? "Off" : "";
      return AC < 12e3 ? {
        key: `${LL}rxGrow_${bC?"full":KC}${cC}`,
        amount: AC
      } : null
    }

    function QL(CC, DC) {
      return CC[0] === DC[0] && CC[1] === DC[1] && CC[2] === DC[2]
    }

    function rL(CC) {
      return [...CC].sort(((CC, DC) => Number(DC[2] < DC[1]) - Number(CC[2] < CC[1])))
    }

    function yL(CC, DC) {
      return DC.some((DC => {
        let [lC, oC] = DC;
        return !(oC <= 0) && ["edge", "cap", "wall", "inside"].some((DC => lC === Ao(CC, DC)))
      }))
    }

    function iL(CC, DC, lC) {
      const oC = CC.baf2RxFuel - CC.baf2RxPu > 0 ? lC : 0;
      return {
        full: CC.baf2RxWaste > DC - 3,
        fullInS: oC > 0 ? Math.max(0, DC - CC.baf2RxWaste) / oC : null
      }
    }
    const XL = {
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

    function RL(CC) {
      return EL[CC]
    }
    const EL = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function xL(CC) {
      let [DC, lC, oC] = CC;
      return Math.ceil(mK(DC, lC, oC) * NC.o)
    }

    function nL(CC, DC) {
      return "battery" === CC ? DC[0] * DC[1] * DC[2] : function(CC) {
        let [DC, lC, oC] = CC;
        return DC * lC * oC - Math.max(0, DC - 2) * Math.max(0, lC - 2) * Math.max(0, oC - 2)
      }(DC) - 1
    }

    function wL(CC) {
      const DC = Math.max(0, CC);
      if (DC < 10) return String(Math.round(10 * DC) / 10);
      if (DC < 1e4) return Math.round(DC).toLocaleString("en-US");
      if (DC < 1e6) return `${DC<1e5?(Math.floor(DC/100)/10).toFixed(1):Math.floor(DC/1e3)}k`;
      const lC = DC / 1e6;
      return `${lC<10?(Math.floor(100*lC)/100).toFixed(2):lC<100?(Math.floor(10*lC)/10).toFixed(1):Math.floor(lC)}M`
    }

    function uL(CC) {
      return CC <= 0 ? "0" : CC >= 10 ? String(Math.round(CC)) : CC.toFixed(CC >= 1 ? 1 : 2)
    }

    function jL(CC) {
      const DC = Nl(CC, 0),
        lC = Nl(CC, Gl(CC) - 1);
      return {
        lo: [Math.min(DC[0], lC[0]), Math.min(DC[1], lC[1]), Math.min(DC[2], lC[2])],
        hi: [Math.max(DC[0], lC[0]) + 1, Math.max(DC[1], lC[1]) + 1, Math.max(DC[2], lC[2]) + 1]
      }
    }

    function SL(CC, DC, lC) {
      const oC = [DC[0] - CC[0], DC[1] - CC[1], DC[2] - CC[2]],
        aC = [(CC[0] + DC[0]) / 2, (CC[1] + DC[1]) / 2, (CC[2] + DC[2]) / 2],
        PC = [];
      for (let AC = 0; AC < 3; AC++) {
        const KC = (AC + 1) % 3,
          LC = (AC + 2) % 3;
        for (const vC of [CC[KC], DC[KC]])
          for (const bC of [CC[LC], DC[LC]]) {
            const CC = [0, 0, 0],
              DC = [lC, lC, lC];
            CC[AC] = aC[AC], DC[AC] = oC[AC] + lC, CC[KC] = vC, CC[LC] = bC, PC.push([CC, DC])
          }
      }
      return PC
    }
    const BL = "buildAFactory2Game:",
      sL = [`${BL}colNorth`, `${BL}colEast`, `${BL}colSouth`, `${BL}colWest`];

    function ZL(CC, DC) {
      const [lC, oC, aC] = CC.baf2ColAt;
      return `baf2col ${lC} ${oC} ${aC} ${DC}`
    }

    function UL(CC) {
      return function(CC) {
        if (!Number.isFinite(CC)) return "";
        const DC = Math.max(1, Math.round(CC));
        if (DC < 60) return `${DC}s`;
        const lC = DC % 60;
        return 0 === lC ? DC / 60 + "m" : `${Math.floor(DC/60)}m ${lC}s`
      }(function(CC) {
        const DC = Ko.FOCUS_BY_LASERS[Math.max(0, Math.min(4, CC))];
        return DC > 0 ? Ko.NOVA_FOCUS / DC : 1 / 0
      }(CC))
    }

    function TL(CC) {
      const DC = Math.abs(Math.round(CC));
      return DC < 1e3 ? Math.round(CC).toLocaleString("en-US") : DC < 1e6 ? `${DC<1e5?(CC/1e3).toFixed(1).replace(/\.0$/,""):Math.round(CC/1e3)}k` : `${(CC/1e6).toFixed(DC<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function dL(CC, DC, lC) {
      if (ko(DC) >= 0) {
        const DC = function(CC, DC) {
          return CC.find((CC => {
            let {
              focus: lC
            } = CC;
            return lC[0] === DC[0] && lC[2] === DC[2] && (DC[1] === lC[1] || DC[1] === lC[1] - 1)
          }))
        }(CC, lC);
        if (!DC) return null;
        const aC = function(CC) {
          let DC = 0,
            lC = 0;
          for (let oC = 0; oC < 4; oC++) DC += CC.laser[oC] ? 1 : 0, lC += CC.live[oC] ? 1 : 0;
          return {
            lasers: DC,
            live: lC,
            focusPerS: Ko.FOCUS_BY_LASERS[lC],
            drawPerS: Ko.LASER_DRAW * lC
          }
        }({
          laser: DC.lasers,
          live: DC.live
        });
        if (0 === aC.lasers || "noLasers" === DC.state) return {
          key: `${BL}lookColNoLasers`
        };
        if (0 === aC.live) return {
          key: `${BL}lookColOff_blocked`
        };
        if (!(DC.on && aC.live > 0) && ("running" !== (oC = DC.state) && "slowed" !== oC)) return {
          key: `${BL}lookColOff_${DC.state}`
        };
        if (aC.live < aC.lasers) return {
          key: `${BL}lookColLasersSome`,
          params: {
            lasers: String(aC.lasers),
            live: String(aC.live)
          }
        };
        const PC = DC.open.filter(Boolean).length;
        return PC < 4 ? {
          key: `${BL}lookColLasersSpots`,
          params: {
            live: String(aC.live),
            spots: String(PC),
            time: UL(aC.live)
          }
        } : {
          key: `${BL}lookColLasers`,
          params: {
            live: String(aC.live),
            time: UL(aC.live)
          }
        }
      }
      var oC;
      if (!Qo(DC)) return null;
      const aC = function(CC, DC) {
        for (const lC of CC) {
          const CC = Xo(lC.focus, [DC[0], DC[1], DC[2]]);
          if (CC && CC.rL === Ko.LASER_D && lC.lasers[CC.dir]) return {
            entry: lC,
            dir: CC.dir
          }
        }
        return null
      }(CC, lC);
      if (!aC) return {
        key: `${BL}lookLaserNoCollider`
      };
      const {
        entry: PC,
        dir: AC
      } = aC;
      return PC.open[AC] ? PC.live[AC] ? {
        key: PC.on ? `${BL}lookLaserFiring` : `${BL}lookLaserReady`
      } : {
        key: `${BL}lookLaserBlocked`
      } : {
        key: `${BL}lookLaserClosed`
      }
    }

    function ML(CC, DC) {
      const lC = [];
      for (let oC = 1; oC < Ko.LASER_D; oC++) CC & 1 << DC * (Ko.LASER_D - 1) + oC - 1 && lC.push(oC);
      return lC
    }
    const IL = {
      firing: `${BL}colSlotFiring`,
      ready: `${BL}colSlotReady`,
      blocked: `${BL}colSlotBlocked`,
      empty: `${BL}colSlotEmpty`,
      closed: `${BL}colSlotClosed`
    };

    function eL(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const PC = Pa(CC),
        AC = Pa(DC),
        KC = Pa(lC),
        LC = KC.filter(Boolean).length,
        vC = PC.filter(Boolean).length,
        bC = [0, 1, 2, 3].map((CC => AC[CC] ? PC[CC] ? KC[CC] ? oC ? "firing" : "ready" : "blocked" : (CC => ML(aC, CC).length > 0)(CC) ? "blocked" : "empty" : "closed")),
        cC = bC.indexOf("blocked"),
        hC = cC < 0 && vC > 0 ? bC.indexOf("empty") : -1;
      return bC.map(((CC, DC) => {
        const lC = DC === cC ? {
          key: `${BL}colSlotClear`
        } : DC === hC ? {
          key: `${BL}colSlotAdd`,
          params: {
            time: UL(Math.min(4, LC + 1))
          }
        } : null;
        return {
          dir: DC,
          tone: CC,
          title: {
            key: "blocked" !== CC || PC[DC] ? IL[CC] : `${BL}colSlotGap`,
            keys: {
              dir: sL[DC]
            }
          },
          hint: lC
        }
      }))
    }

    function qL(CC) {
      var DC;
      return "noPower" === CC.baf2ColState && CC.baf2ColRxState ? cL({
        baf2RxState: CC.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (DC = CC.baf2ColRxHeat) && void 0 !== DC ? DC : 0
      }) : null
    }

    function tL(CC) {
      const DC = Pa(CC.baf2ColSpots).filter(Boolean).length,
        lC = Pa(CC.baf2ColLive);
      let oC = 0,
        aC = 0;
      return Pa(CC.baf2ColLasers).forEach(((CC, DC) => {
        CC && (oC++, aC += lC[DC] ? 0 : 1)
      })), aC > 0 ? {
        key: `${BL}colSubSome`,
        params: {
          blocked: String(aC),
          lasers: String(oC)
        }
      } : DC < 4 ? {
        key: `${BL}colSubSpots`,
        params: {
          lasers: String(oC),
          spots: String(DC)
        }
      } : {
        key: `${BL}colSub`,
        params: {
          lasers: String(oC)
        }
      }
    }

    function FL(CC) {
      const DC = qL(CC);
      if ("idle" === CC.baf2ColRxState && DC) return {
        key: `${BL}colState_noPowerIdle`
      };
      if (DC) return {
        key: `${BL}colState_noPowerReactor`,
        keys: {
          state: DC.label
        }
      };
      if ("noInput" !== CC.baf2ColState) return {
        key: `${BL}colState_${CC.baf2ColState}`
      };
      const lC = String(Math.max(0, Ko.NOVA_SA - CC.baf2ColSa)),
        oC = String(Math.max(0, Ko.NOVA_GD - CC.baf2ColGd));
      return "0" !== lC && "0" !== oC ? {
        key: `${BL}colState_noInput`,
        params: {
          sa: lC,
          gd: oC
        }
      } : "0" !== lC ? {
        key: `${BL}colState_noStarAlloy`,
        params: {
          sa: lC
        }
      } : "0" !== oC ? {
        key: `${BL}colState_noGlowDust`,
        params: {
          gd: oC
        }
      } : {
        key: `${BL}colState_running`
      }
    }

    function JL(CC) {
      return CC.baf2ColP < 0 ? `${BL}colNext` : function(CC) {
        const DC = CC.baf2ColState;
        return CC.baf2ColP >= 0 && ("blocked" === DC || "noLasers" === DC || "noPower" === DC)
      }(CC) ? `${BL}colStalled` : null === OL(CC) ? `${BL}colMaking` : `${BL}colNovaIn`
    }

    function OL(CC) {
      if (CC.baf2ColP < 0 || CC.baf2ColWant <= 0) return null;
      const DC = CC.baf2ColFocusPerS * Math.min(1, CC.baf2ColDraw / CC.baf2ColWant);
      return DC > 0 ? Math.max(0, Ko.NOVA_FOCUS - CC.baf2ColP) / DC : null
    }

    function VL(CC, DC) {
      const lC = [];
      for (let oC = 1; oC <= 3; oC++) {
        const aC = [CC[0], CC[1] - oC, CC[2]];
        if (!DC(aC)) return lC;
        lC.push(aC)
      }
      return []
    }

    function HL(CC, DC) {
      const lC = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let oC = 0; oC < 4; oC++) {
        const aC = oC,
          PC = io(CC.focus, aC, Ko.LASER_D);
        if (CC.lasers[oC] || !CC.open[oC] || !DC(PC)) continue;
        const AC = [];
        for (let lC = 1; lC < Ko.LASER_D; lC++) {
          const oC = io(CC.focus, aC, lC);
          DC(oC) || AC.push(oC)
        }
        lC.supports.push(...VL(PC, DC)), 0 === AC.length ? lC.free.push(PC) : (lC.blocked.push(PC), lC.gaps.push(...AC))
      }
      return lC
    }
    const WL = Ko.LASER_D - .25,
      mL = 4,
      fL = 2,
      GL = 16;
    const gL = {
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
        blendMode: sK.g.Standard,
        soft: !0
      },
      zL = {
        green: gL,
        pink: {
          ...gL,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function YL(CC, DC) {
      const lC = {
        ...DC.params
      };
      for (const [aC, PC] of Object.entries(null !== (oC = DC.keys) && void 0 !== oC ? oC : {})) {
        var oC;
        lC[aC] = CC(PC)
      }
      return lC
    }
    const NL = "buildAFactory2Game:",
      pL = 2 * Ko.LASER_D + 1,
      Cv = Ko.LASER_D;

    function Dv(CC) {
      return CC(`${NL}colFocusTip`, {
        need: TL(Ko.NOVA_FOCUS)
      })
    }

    function lv(CC, DC) {
      return CC(DC.key, YL(CC, DC))
    }

    function ov(CC) {
      const DC = CC.getStatus();
      return {
        status: DC,
        entry: DC ? CC.entryAtRoot(DC.baf2ColAt) : void 0
      }
    }

    function av(CC, DC) {
      return {
        left: 100 * (Cv + CC) / pL + "%",
        top: 100 * (Cv + DC) / pL + "%"
      }
    }

    function Pv(CC) {
      let {
        status: DC,
        entry: lC
      } = CC;
      const oC = Pa(DC.baf2ColLasers),
        aC = Pa(DC.baf2ColSpots),
        PC = Pa(DC.baf2ColLive),
        AC = !0 === (null === lC || void 0 === lC ? void 0 : lC.on),
        KC = Ko.LASER_D,
        LC = [];
      for (let kC = 0; kC < 4; kC++) {
        const [CC, , DC] = yo[kC];
        if (PC[kC]) {
          const lC = 100 * (KC - 1) / pL,
            oC = CC + DC > 0 ? 100 * (Cv + 1) / pL : 100 * (Cv - (KC - 1)) / pL,
            aC = 100 * (Cv + .35) / pL,
            PC = 30 / pL,
            vC = 0 !== CC ? {
              left: `${oC}%`,
              width: `${lC}%`,
              top: `${aC}%`,
              height: `${PC}%`
            } : {
              top: `${oC}%`,
              height: `${lC}%`,
              left: `${aC}%`,
              width: `${PC}%`
            };
          LC.push((0, RP.jsx)("i", {
            className: na()("Baf2ColDiagramBeam", {
              Off: !AC
            }),
            style: vC
          }, `beam${kC}`))
        }
        const lC = oC[kC] ? "Baf2ColDiagramLaser" : aC[kC] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        LC.push((0, RP.jsx)("i", {
          className: lC,
          style: av(CC * KC, DC * KC)
        }, `spot${kC}`))
      }
      for (let kC = 0; kC < 4; kC++) {
        if (oC[kC] || !aC[kC]) continue;
        const [CC, , lC] = yo[kC];
        for (const oC of ML(null !== (vC = DC.baf2ColGaps) && void 0 !== vC ? vC : 0, kC)) {
          var vC;
          LC.push((0, RP.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: av(CC * oC, lC * oC)
          }, `gap${kC},${oC}`))
        }
      }
      for (const [kC, , QC] of null !== (bC = null === lC || void 0 === lC ? void 0 : lC.blockers) && void 0 !== bC ? bC : []) {
        var bC, cC, hC;
        const CC = kC - (null !== (cC = null === lC || void 0 === lC ? void 0 : lC.focus[0]) && void 0 !== cC ? cC : 0),
          DC = QC - (null !== (hC = null === lC || void 0 === lC ? void 0 : lC.focus[2]) && void 0 !== hC ? hC : 0);
        LC.push((0, RP.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: av(CC, DC)
        }, `block${CC},${DC}`))
      }
      return (0, RP.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [LC, (0, RP.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Av(CC) {
      let {
        status: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), oC = Pa(DC.baf2ColLive).filter(Boolean).length;
      return (0, RP.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, RP.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Dv(lC),
          children: lC(`${NL}colLadder`)
        }), (0, RP.jsx)("ul", {
          children: [1, 2, 3, 4].map((CC => (0, RP.jsx)("li", {
            className: na()({
              On: CC === oC
            }),
            children: lC(`${NL}colLadderChip`, {
              lasers: String(CC),
              time: UL(CC)
            })
          }, CC)))
        })]
      })
    }

    function Kv(CC) {
      let {
        item: DC,
        eK: lC,
        need: oC,
        cap: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), AC = Math.min(lC, oC);
      return (0, RP.jsxs)("li", {
        className: na()("Baf2ColTile", {
          Short: lC < oC
        }),
        children: [(0, RP.jsx)(Lv, {
          item: DC
        }), (0, RP.jsx)("b", {
          className: "Baf2ColTileValue",
          children: PC(`${NL}colOutOf`, {
            amount: String(AC),
            cap: String(oC)
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, RP.jsx)("i", {
            style: {
              width: 100 * AC / oC + "%"
            }
          })
        }), lC > oC && (0, RP.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: PC(`${NL}colIntakeHeld`, {
            amount: String(lC),
            cap: String(aC)
          })
        })]
      })
    }

    function Lv(CC) {
      let {
        item: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)();
      return (0, RP.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, RP.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, CP.h)(lC, DC)
        })]
      })
    }

    function vv(CC) {
      switch (CC.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function bv(CC) {
      var DC, lC, aC;
      let {
        store: PC,
        close: AC
      } = CC;
      const {
        t: KC
      } = (0, Sa.E)(), LC = IA(), {
        status: vC,
        entry: bC
      } = function(CC) {
        const [DC, lC] = (0, oC.useState)((() => ov(CC)));
        return (0, oC.useEffect)((() => (lC(ov(CC)), CC.subscribe((() => {
          lC(ov(CC))
        })))), [CC]), DC
      }(PC), [cC, hC] = (0, oC.useState)(null), kC = null === vC || void 0 === vC ? void 0 : vC.baf2ColHold;
      (0, oC.useEffect)((() => {
        hC(null)
      }), [kC]);
      const QC = (0, oC.useRef)({
          p: -1,
          n: 0
        }),
        rC = null !== (DC = null === vC || void 0 === vC ? void 0 : vC.baf2ColP) && void 0 !== DC ? DC : -1;
      rC < QC.current.p && QC.current.n++, QC.current.p = rC;
      const yC = (0, oC.useRef)(null),
        [iC] = (0, oC.useState)((() => {
          return (CC = PC.heldAtOpen()) === bo || CC === co ? {
            key: `${BL}colBeltItIn`,
            item: CC
          } : null;
          var CC
        }));
      if (!vC) return null;
      const XC = vC.baf2ColMember,
        RC = vC.baf2ColP >= 0,
        EC = function(CC, DC) {
          if (CC.baf2ColP >= 0 && CC.baf2ColDraw > 0) {
            const DC = CC.baf2ColWant > 0 ? Math.min(1, CC.baf2ColDraw / CC.baf2ColWant) : 0;
            return {
              focus: CC.baf2ColFocusPerS * DC,
              draw: CC.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === CC.baf2ColState && DC && DC.draw > 0 ? {
            ...DC,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(vC, yC.current);
      yC.current = EC.draw > 0 ? EC : null;
      const xC = "slowed" === vC.baf2ColState || "noPower" === vC.baf2ColState,
        nC = OL(vC),
        wC = null !== cC && void 0 !== cC ? cC : vC.baf2ColHold,
        uC = function(CC) {
          var DC, lC;
          return "idle" === CC.baf2ColRxState ? null : null !== (DC = null === (lC = qL(CC)) || void 0 === lC ? void 0 : lC.fix) && void 0 !== DC ? DC : null
        }(vC),
        jC = null === uC && null === iC ? function(CC) {
          var DC;
          const lC = CC.baf2ColSentTo;
          if (!lC) return null;
          const oC = null !== (DC = CC.baf2ColSentHeld) && void 0 !== DC ? DC : null;
          return {
            key: null === oC ? `${BL}colNovaSentToMachine` : `${BL}colNovaSentTo`,
            target: lC,
            eK: oC
          }
        }(vC) : null,
        SC = RC ? KC(`${NL}colFocusOf`, {
          focus: TL(vC.baf2ColP),
          need: TL(Ko.NOVA_FOCUS)
        }) : null;
      return (0, RP.jsx)(rA.e, {
        close: AC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, RP.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RP.jsx)(sa.c, {
                  itemName: Lo,
                  amount: 0
                })
              }), (0, RP.jsxs)("div", {
                children: [(0, RP.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, CP.h)(KC, Lo)
                }), (0, RP.jsx)("p", {
                  children: lv(KC, tL(vC))
                })]
              })]
            }), (0, RP.jsx)(yA.i, {
              onClick: AC
            })]
          }), (0, RP.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, RP.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, RP.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, RP.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: KC(JL(vC), {
                    time: null === nC ? "" : iP(KC, nC)
                  })
                }), (0, RP.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, RP.jsx)("i", {
                    style: {
                      width: (RC ? 100 * vC.baf2ColP / Ko.NOVA_FOCUS : 0) + "%"
                    }
                  }, QC.current.n)
                }), (0, RP.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, RP.jsxs)("span", {
                    title: Dv(KC),
                    children: [(0, RP.jsx)("b", {
                      children: TL(EC.focus)
                    }), " ", KC(`${NL}colFocusPerS`)]
                  }), (0, RP.jsxs)("span", {
                    className: na()("Baf2ColDraw", {
                      Short: xC
                    }),
                    children: [(0, RP.jsx)(Ba.b, {
                      name: "bolt"
                    }), xC ? KC(`${NL}colDrawOf`, {
                      draw: TL(vC.baf2ColDraw),
                      want: TL(vC.baf2ColWant)
                    }) : KC(`${NL}colPowerPerS`, {
                      rate: TL(EC.draw)
                    })]
                  }), null !== SC && (0, RP.jsx)("span", {
                    className: "Soft",
                    children: SC
                  })]
                })]
              }), (0, RP.jsx)("p", {
                className: na()("Baf2ColState", vv(vC)),
                children: lv(KC, FL(vC))
              }), null !== uC && (0, RP.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KC(uC)
              }), null === uC && null !== iC && (0, RP.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KC(iC.key, {
                  item: (0, CP.h)(KC, iC.item)
                })
              }), jC && (0, RP.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KC(jC.key, {
                  target: (0, CP.h)(KC, jC.target),
                  amount: String(null !== (lC = jC.eK) && void 0 !== lC ? lC : 0)
                })
              }), (0, RP.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, RP.jsx)(Kv, {
                  item: bo,
                  eK: vC.baf2ColSa,
                  need: Ko.NOVA_SA,
                  cap: Ko.SA_CAP
                }), (0, RP.jsx)(Kv, {
                  item: co,
                  eK: vC.baf2ColGd,
                  need: Ko.NOVA_GD,
                  cap: Ko.GD_CAP
                }), (0, RP.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, RP.jsx)(Lv, {
                    item: "Nova Matter"
                  }), (0, RP.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: KC(`${NL}colNovaHeld`, {
                      amount: String(vC.baf2ColOut),
                      cap: String(Ko.OUT_CAP)
                    })
                  }), XC && (0, RP.jsx)(yA.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === vC.baf2ColOut,
                    onClick: () => {
                      LC.send(ZL(vC, "take"))
                    },
                    children: KC(`${NL}colTake`)
                  })]
                })]
              }), XC && (0, RP.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": wC,
                className: na()("Baf2ColHold", {
                  On: wC
                }),
                onClick: CC => {
                  CC.detail > 0 && CC.currentTarget.blur(), hC(!wC), LC.send(ZL(vC, "hold " + (wC ? 0 : 1)))
                },
                children: [(0, RP.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, RP.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, RP.jsx)("b", {
                    children: KC(`${NL}colHold`)
                  }), (0, RP.jsx)("span", {
                    children: KC(`${NL}colHoldNote`)
                  })]
                })]
              })]
            }), (0, RP.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, RP.jsx)(Pv, {
                status: vC,
                entry: bC
              }), (0, RP.jsx)("ul", {
                className: "Baf2ColSlots",
                children: eL(vC.baf2ColLasers, vC.baf2ColSpots, vC.baf2ColLive, EC.beamsOn, null !== (aC = vC.baf2ColGaps) && void 0 !== aC ? aC : 0).map((CC => (0, RP.jsxs)("li", {
                  className: CC.tone,
                  children: [(0, RP.jsx)("b", {
                    children: lv(KC, CC.title)
                  }), null !== CC.hint && (0, RP.jsx)("span", {
                    children: lv(KC, CC.hint)
                  })]
                }, CC.dir)))
              }), (0, RP.jsx)(Av, {
                status: vC
              })]
            })]
          })]
        })
      })
    }
    const cv = "buildAFactory2Game:",
      hv = 36e5,
      kv = 864e5;

    function Qv(CC, DC, lC) {
      return Math.max(0, Math.ceil((CC + DC - Math.max(lC, CC)) / 1e3))
    }

    function rv(CC) {
      return CC.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function yv(CC) {
      return "Homestead" === CC
    }

    function iv(CC) {
      return function(CC) {
        let DC = 0;
        for (const lC of CC) {
          const CC = /^Island ([1-9]\d{0,5})$/.exec(lC);
          CC && (DC = Math.max(DC, Number(CC[1])))
        }
        return `Island ${DC+1}`
      }(CC.map((CC => CC.baf2IslandName)))
    }

    function Xv(CC, DC) {
      return function(CC) {
        return `${cv}islandsBlocked${CC[0].toUpperCase()}${CC.slice(1)}`
      }("degraded" === CC && 0 === DC ? "stuck" : CC)
    }

    function Rv(CC) {
      return CC.filter((CC => {
        var DC;
        return !CC.baf2IslandActive && void 0 === CC.baf2IslandUnreadable && void 0 === (null === (DC = CC.baf2IslandCoop) || void 0 === DC ? void 0 : DC.baf2CoopState)
      })).length
    }

    function Ev(CC) {
      return "coopMoving" === CC || "coopUnreachable" === CC
    }

    function xv(CC, DC) {
      const lC = DC > 0;
      return {
        change: null === CC && !lC,
        switch: (null === CC || "degraded" === CC || Ev(CC)) && !lC,
        rename: "loading" !== CC && "degraded" !== CC && "stuck" !== CC
      }
    }

    function nv(CC, DC) {
      return void 0 === CC || "corrupt" === CC && DC
    }
    const wv = BA;

    function uv(CC, DC, lC) {
      if (null !== CC && void 0 !== CC && CC.untilGone) {
        var oC;
        return !("dismiss" === CC.untilGone && void 0 === (null === (oC = DC.baf2IslandCoop) || void 0 === oC ? void 0 : oC.baf2CoopState)) && lC - CC.atMs < 32500
      }
      return void 0 !== CC && lC - CC.atMs < wv && DC.baf2IslandName === CC.from
    }
    const jv = BA;

    function Sv(CC) {
      return "core" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.core : "islands" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.backToCore : void 0
    }

    function Bv(CC) {
      return `\0${CC}\0`
    }

    function sv(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const oC = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const PC of Object.keys(lC)) oC[PC] = Bv(PC);
      let aC = Object.keys(oC).length > 0 ? CC(DC, oC) : CC(DC);
      for (const [PC, AC] of Object.entries(lC)) aC = aC.split(Bv(PC)).join(AC);
      return aC
    }

    function Zv(CC, DC) {
      return CC ? DC ? "enabled" : "disabled" : "hidden"
    }
    const Uv = {
      removed: `${cv}islandsCoopRemoved`,
      deleted: `${cv}islandsCoopDeleted`,
      notReady: `${cv}islandsCoopNotReady`,
      gone: `${cv}islandsCoopGone`
    };

    function Tv(CC) {
      var DC;
      return "member" !== (null === (DC = CC.baf2IslandCoop) || void 0 === DC ? void 0 : DC.baf2CoopRole) && "newer" !== CC.baf2IslandUnreadable
    }

    function dv(CC, DC, lC, oC, aC, PC) {
      const AC = CC.baf2IslandActive,
        KC = CC.baf2IslandUnreadable,
        LC = CC.baf2IslandCoop,
        vC = function(CC, DC, lC) {
          return {
            switch: CC.switch && void 0 === DC,
            delete: CC.change && nv(DC, lC)
          }
        }(DC, KC, oC),
        bC = AC && void 0 !== LC && void 0 === LC.baf2CoopState && "coopUnreachable" === PC,
        cC = {
          switch: Zv((!AC || bC) && void 0 === KC, bC || vC.switch),
          switchLabel: bC ? "tryAgain" : "switch",
          rename: Zv(!0, DC.rename),
          delete: Zv(!AC, vC.delete),
          deleteWaits: !AC && nv(KC, oC),
          people: Zv(void 0 !== CC.baf2IslandInvitable || aC && AC && void 0 === KC && void 0 === LC, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        hC = !AC && vC.delete;
      if (void 0 === LC) return lC ? {
        ...cC,
        delete: Zv(!AC, !1),
        deleteWaits: !1,
        note: hC ? {
          key: `${cv}islandsCoopKeepOwn`
        } : null
      } : cC;
      const kC = LC.baf2CoopState,
        QC = LC.baf2CoopMembers.length > 1,
        rC = {
          ...cC,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== kC && "member" === LC.baf2CoopRole) return {
        ...rC,
        dismiss: Zv(!0, DC.rename),
        note: {
          key: Uv[kC],
          names: {
            owner: LC.baf2CoopOwner
          }
        }
      };
      if (void 0 !== kC) {
        let CC = {
          key: `${cv}islandsCoopOwnLost`
        };
        return hC && QC ? CC = {
          key: `${cv}islandsCoopDeleteMembers`
        } : hC && lC && (CC = {
          key: `${cv}islandsCoopKeepOwn`
        }), {
          ...rC,
          delete: Zv(!AC, vC.delete && !QC && !lC),
          deleteWaits: cC.deleteWaits && !QC && !lC,
          note: CC
        }
      }
      if ("member" === LC.baf2CoopRole) return {
        ...cC,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Zv(!0, AC ? DC.switch : DC.rename)
      };
      const yC = LC.baf2CoopManageHere;
      let iC = null;
      var XC;
      yC || AC ? hC && QC ? iC = {
        key: `${cv}islandsCoopDeleteMembers`
      } : hC && lC && (iC = {
        key: `${cv}islandsCoopKeepOwn`
      }) : iC = {
        key: null !== (XC = LC.baf2CoopLeft) && void 0 !== XC && XC.length ? `${cv}islandsCoopManageThereClaim` : `${cv}islandsCoopManageThere`
      };
      return {
        ...cC,
        rename: Zv(!0, DC.rename && yC),
        delete: Zv(!AC, vC.delete && !QC && !lC),
        deleteWaits: cC.deleteWaits && !QC && !lC,
        people: "enabled",
        peopleLabel: "players",
        unshare: Zv(yC && AC && !QC, DC.change),
        remove: yC,
        note: iC
      }
    }

    function Mv(CC) {
      var DC;
      const lC = CC.baf2IslandCoop;
      if ("owner" !== (null === lC || void 0 === lC ? void 0 : lC.baf2CoopRole) || void 0 !== lC.baf2CoopState || null === (DC = lC.baf2CoopLeft) || void 0 === DC || !DC.length) return null;
      const oC = CC.baf2IslandActive && lC.baf2CoopManageHere;
      return {
        left: lC.baf2CoopLeft,
        claim: oC,
        goThere: !oC && lC.baf2CoopManageHere
      }
    }

    function Iv(CC) {
      return CC.baf2CoopMembers.length >= CC.baf2CoopMax
    }

    function ev(CC, DC, lC) {
      return void 0 !== CC && DC < CC.answer && lC - CC.atMs < wv
    }
    const qv = "buildAFactory2Game:";

    function tv(CC, DC) {
      return {
        onKeyDown: lC => {
          lC.stopPropagation(), lC.nativeEvent.isComposing || 229 === lC.nativeEvent.keyCode || ("Enter" === lC.key ? (lC.preventDefault(), CC()) : "Escape" === lC.key && (lC.preventDefault(), DC()))
        }
      }
    }

    function Fv(CC) {
      return {
        onKeyDown: DC => {
          "Escape" !== DC.key || DC.nativeEvent.isComposing || (DC.preventDefault(), DC.stopPropagation(), CC())
        }
      }
    }

    function Jv(CC) {
      CC.currentTarget.select()
    }

    function Ov(CC, DC) {
      (0, oC.useEffect)((() => {
        var lC;
        CC && (null === (lC = DC.current) || void 0 === lC || lC.scrollIntoView({
          block: "nearest"
        }))
      }), [CC, DC])
    }

    function Vv(CC) {
      const [DC, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        const DC = document.querySelector(".UiRequests"),
          oC = CC.current;
        if (!DC || !oC || "undefined" === typeof ResizeObserver) return;
        const aC = () => {
          const CC = DC.getBoundingClientRect(),
            aC = oC.getBoundingClientRect(),
            PC = oC.parentElement,
            AC = PC && parseFloat(getComputedStyle(PC).paddingTop) || 0,
            KC = function(CC, DC, lC, oC) {
              if (!CC || CC.height <= 0 || CC.right <= DC.left || CC.left >= DC.right) return null;
              const aC = Math.max(oC, CC.bottom + 8);
              return {
                marginTop: Math.round(aC - oC),
                maxHeight: Math.max(0, Math.floor(lC - aC - oC))
              }
            }(CC, aC, window.innerHeight, AC);
          lC((CC => (null === CC || void 0 === CC ? void 0 : CC.marginTop) === (null === KC || void 0 === KC ? void 0 : KC.marginTop) && (null === CC || void 0 === CC ? void 0 : CC.maxHeight) === (null === KC || void 0 === KC ? void 0 : KC.maxHeight) ? CC : KC))
        };
        aC();
        const PC = new ResizeObserver(aC);
        return PC.observe(DC), window.addEventListener("resize", aC), () => {
          PC.disconnect(), window.removeEventListener("resize", aC)
        }
      }), [CC]), DC
    }

    function Hv() {
      (0, oC.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Wv(CC) {
      (0, oC.useEffect)((() => {
        var DC;
        null === (DC = CC.current) || void 0 === DC || DC.focus()
      }), [CC])
    }

    function mv(CC) {
      const [DC, lC] = (0, oC.useState)(Date.now);
      return (0, oC.useEffect)((() => {
        const DC = window.setInterval((() => {
          lC(Date.now())
        }), CC);
        return () => {
          window.clearInterval(DC)
        }
      }), [CC]), DC
    }

    function fv(CC) {
      let {
        tier: DC,
        t: lC
      } = CC;
      const {
        kind: oC,
        short: aC
      } = yC(DC), PC = kC(DC, QC), AC = lC(`${qv}${PC.key}`, {
        ...PC.params,
        name: lC(`${qv}${iC(DC).nameKey}`)
      });
      return (0, RP.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, RP.jsx)("span", {
          className: na()("Baf2IslandTierPip", {
            Stage: "tier" !== oC
          }),
          "aria-hidden": "true",
          children: aC
        }), AC]
      })
    }

    function Gv(CC) {
      let {
        note: DC,
        className: lC,
        t: oC
      } = CC;
      return (0, RP.jsx)("p", {
        className: na()("Baf2IslandNote", lC),
        children: sv(oC, DC.key, DC.names, DC.params)
      })
    }
    const gv = "buildAFactory2Game:";

    function zv(CC) {
      let {
        message: DC,
        arrivedAtMs: lC,
        close: aC,
        leave: PC
      } = CC;
      const AC = IA(),
        {
          t: KC
        } = (0, Sa.E)(),
        LC = mv(1e3),
        vC = (0, oC.useRef)(null);
      Hv(), (0, oC.useEffect)((() => {
        var CC;
        null === (CC = vC.current) || void 0 === CC || CC.focus()
      }), []);
      const bC = Qv(lC, DC.baf2TransferInMs, LC),
        cC = lC + DC.baf2TransferInMs - 1e3,
        [hC, kC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        const CC = window.setTimeout((() => {
          kC(cC)
        }), Math.max(0, cC - Date.now()));
        return () => {
          window.clearTimeout(CC)
        }
      }), [cC]);
      const QC = hC === cC || LC >= cC,
        rC = DC.baf2TransferIsland,
        yC = DC.baf2TransferOwner;
      return (0, RP.jsx)(rA.e, {
        close: aC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RP.jsxs)("section", {
          ref: vC,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === yC ? sv(KC, `${gv}islandsTransferOwn`, {
                  island: rC
                }) : sv(KC, `${gv}islandsTransfer`, {
                  island: rC,
                  owner: yC
                })
              }), (0, RP.jsx)("p", {
                children: QC ? KC(`${gv}islandsTransferNow`) : KC(`${gv}islandsTransferIn`, {
                  time: iP(KC, bC)
                })
              })]
            }), (0, RP.jsx)(yA.i, {
              ariaLabel: KC(`${gv}islandsClose`),
              onClick: aC
            })]
          }), !QC && (0, RP.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, RP.jsx)("p", {
              className: "Baf2TransferNote",
              children: KC(`${gv}islandsTransferNote`)
            }), (0, RP.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, RP.jsx)(yA.f, {
                onClick: () => {
                  AC.send("baf2coopstay"), PC()
                },
                children: KC(`${gv}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Yv = lC(1692),
      Nv = lC(1241),
      pv = lC.n(Nv);
    const Cb = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const Db = "buildAFactory2Game:",
      lb = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function ob(CC, DC, lC) {
      return void 0 === DC ? lC : "string" === typeof DC ? DC : Array.isArray(DC) ? DC.map((DC => "string" === typeof DC ? DC : "translationKey" in DC ? CC(DC.translationKey) : "")).join("") : CC(DC.translationKey)
    }

    function ab(CC) {
      const DC = {};
      for (const [lC, oC] of Object.entries(null !== CC && void 0 !== CC ? CC : {})) DC[lC] = oC < 0 ? yP(oC) : oC.toLocaleString("en-US");
      return DC
    }

    function Pb(CC, DC) {
      const lC = DC ? "touch" : "mouse";
      return {
        use: CC(`${Db}lookUse_${lC}`),
        Use: CC(`${Db}lookUseStart_${lC}`)
      }
    }
    const Ab = (0, oC.memo)((function(CC) {
      let {
        item: DC
      } = CC;
      return (0, RP.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, RP.jsx)(sa.c, {
          itemName: DC,
          amount: 0
        })
      })
    }));

    function Kb(CC) {
      let {
        label: DC,
        percent: lC,
        progress: oC
      } = CC;
      return (0, RP.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, RP.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${DC}: ${oC}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": lC,
          children: (0, RP.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${lC}%`
            }
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: oC
        })]
      })
    }

    function Lb(CC) {
      let {
        chips: DC
      } = CC;
      return (0, RP.jsx)("span", {
        className: "Baf2QuestChips",
        children: DC.map((CC => {
          let [DC, lC, oC] = CC;
          const aC = lC >= oC;
          return (0, RP.jsxs)("span", {
            className: na()("Baf2QuestChip", {
              Met: aC
            }),
            children: [(0, RP.jsx)(Ab, {
              item: DC
            }), (0, RP.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: aC ? `\u2713${oC}` : `${lC}/${oC}`
            })]
          }, DC)
        }))
      })
    }

    function vb(CC, DC) {
      const {
        key: lC,
        params: oC
      } = kC(DC, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return CC(`${Db}${lC}`, {
        ...oC,
        name: CC(`${Db}${iC(DC).nameKey}`)
      })
    }

    function bb(CC) {
      let {
        core: DC,
        t: lC
      } = CC;
      const [oC, aC] = DC, PC = aC > 0 ? Math.floor(100 * oC / aC) : 100;
      return (0, RP.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": lC(`${Db}questCoreLabel`, {
          have: String(oC),
          need: String(aC)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": PC,
        children: [(0, RP.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: lC(`${Db}questCore`, {
            percent: String(PC)
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, RP.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${PC}%`
            }
          })
        })]
      })
    }

    function cb(CC) {
      let {
        rows: DC,
        t: lC
      } = CC;
      const oC = DC.filter((CC => CC.done)).length;
      return (0, RP.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": lC(`${Db}questStepsProgress`, {
          done: String(oC),
          total: String(DC.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": DC.length,
        "aria-valuenow": oC,
        children: DC.map((CC => (0, RP.jsx)("span", {
          className: na()("Baf2QuestSegment", {
            Done: CC.done,
            Current: CC.current
          })
        }, CC.id)))
      })
    }
    const hb = (0, oC.memo)(Qb, kb);

    function kb(CC, DC) {
      const lC = lC => CC.view.itemNames[lC] === DC.view.itemNames[lC];
      return CC.t === DC.t && CC.extra === DC.extra && (null === CC.row.item || lC(CC.row.item)) && CC.row.madeFor.every(lC) && CC.row.also.every(lC) && pv()(CC.row, DC.row)
    }

    function Qb(CC) {
      let {
        row: DC,
        view: lC,
        t: oC,
        extra: aC
      } = CC;
      const {
        isTouchScreen: PC
      } = (0, Ra.n)(["isTouchScreen"]), AC = DC.item ? function(CC, DC, lC) {
        return 1 !== lC && Cb.has(CC) ? ja(DC) : null
      }(DC.key, DC.item, DC.total) : null, KC = AC ? oC(AC) : DC.item ? ob(oC, lC.itemNames[DC.item], DC.item) : "", LC = DC.also.map((CC => ob(oC, lC.itemNames[CC], CC))), vC = LC.join(", "), bC = function(CC, DC) {
        var lC;
        return DC.length < 2 ? null !== (lC = DC[0]) && void 0 !== lC ? lC : "" : CC(`${Db}listAnd`, {
          rest: DC.slice(0, -1).join(CC(`${Db}listComma`)),
          last: DC[DC.length - 1]
        })
      }(oC, [KC, ...LC]), cC = oC(`${Db}${DC.key}`, {
        ...Pb(oC, PC),
        ...ab(DC.params),
        item: KC,
        also: vC,
        itemList: bC,
        total: String(DC.total)
      }), [hC, ...kC] = cC.split("\n"), QC = DC.total > 1 && !DC.done && !DC.away;
      return (0, RP.jsxs)("li", {
        className: na()("Baf2QuestStep", {
          Done: DC.done,
          Current: DC.current,
          JustFinished: DC.justFinished,
          Away: DC.away
        }),
        children: [!DC.done && null !== DC.item && (0, RP.jsx)(Ab, {
          item: DC.item
        }), (DC.done || null === DC.item) && (0, RP.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: DC.done ? "\u2713" : "\u25cb"
        }), (0, RP.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RP.jsx)("strong", {
            children: hC
          }), kC.length > 0 && (0, RP.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kC.join(" ")
          }), !DC.done && DC.madeFor.length > 0 && (0, RP.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: oC("buildAFactory2Game:questRowFor", {
              items: DC.madeFor.map((CC => ob(oC, lC.itemNames[CC], CC))).join(" \u2192 ")
            })
          }), QC && (0, RP.jsx)(Kb, {
            label: hC,
            percent: Math.round(100 * DC.amount / DC.total),
            progress: `${DC.amount.toLocaleString("en-US")}/${DC.total.toLocaleString("en-US")}`
          }), !DC.done && !DC.away && DC.chips && DC.chips.length > 0 && (0, RP.jsx)(Lb, {
            chips: DC.chips
          }), aC]
        })]
      })
    }
    const rb = "buildAFactory2Game:",
      yb = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      ib = {
        on: `${rb}tutorialButtonOn`,
        hud: `${rb}tutorialButtonHud`,
        off: `${rb}tutorialButtonOff`
      },
      Xb = {
        on: `${rb}tutorialPickedOn`,
        hud: `${rb}tutorialPickedHud`,
        off: `${rb}tutorialPickedOff`
      };
    class Rb {
      constructor(CC, DC, lC) {
        this.commands = CC, this.quests = DC, this.toasts = lC
      }
      next() {
        const CC = function(CC) {
            return TC[(TC.indexOf(CC) + 1) % TC.length]
          }(this.quests.get().tutorial),
          DC = this.quests.setTutorial(CC);
        this.commands.send(`baf2tutorial ${CC} ${DC}`), this.toasts.show({
          baf2ToastText: [(0, MC.ee)({
            translationKey: Xb[CC]
          }, MC.I.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Eb(CC, DC) {
      let [lC, oC] = DC;
      return CC(`${Db}${lC}`, ab(oC))
    }

    function xb(CC) {
      let [DC, lC] = CC;
      return DC + JSON.stringify(lC)
    }

    function nb(CC) {
      let {
        goal: DC,
        t: lC
      } = CC;
      return DC ? (0, RP.jsx)("span", {
        className: "Baf2BookGoal",
        children: lC(`${Db}${DC}`)
      }) : null
    }

    function wb(CC) {
      let {
        view: DC,
        t: lC
      } = CC;
      if (!DC.name) return null;
      const oC = Va(DC.rows);
      return (0, RP.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, RP.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: lC(`${Db}currentQuest`)
        }), (0, RP.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Eb(lC, DC.name)
        }), (0, RP.jsx)(nb, {
          goal: DC.goal,
          t: lC
        }), oC.length > 1 && (0, RP.jsx)(cb, {
          rows: oC,
          t: lC
        }), (0, RP.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: DC.rows.map((CC => (0, RP.jsx)(hb, {
            row: CC,
            view: DC,
            t: lC
          }, CC.id)))
        }), DC.reward && (0, RP.jsxs)("span", {
          className: "Baf2BookReward",
          children: [lC(`${Db}questReward`), (0, RP.jsx)(Ab, {
            item: DC.reward
          }), ob(lC, DC.itemNames[DC.reward], DC.reward)]
        })]
      })
    }

    function ub(CC) {
      let {
        quest: DC,
        upcoming: lC,
        t: oC
      } = CC;
      return (0, RP.jsxs)("li", {
        className: na()("Baf2BookQuest", {
          Done: DC[3],
          Upcoming: lC
        }),
        children: [(0, RP.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: DC[3] ? "\u2713" : "\u25cb"
        }), (0, RP.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, RP.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Eb(oC, DC)
          }), (0, RP.jsx)(nb, {
            goal: DC[2],
            t: oC
          })]
        })]
      })
    }

    function jb(CC) {
      let {
        done: DC,
        total: lC,
        t: oC
      } = CC;
      const aC = lC > 0 ? Math.round(100 * DC / lC) : 0,
        PC = oC(`${Db}questBookChapterProgress`, {
          done: String(DC),
          total: String(lC)
        });
      return (0, RP.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, RP.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": PC,
          "aria-valuemin": 0,
          "aria-valuemax": lC,
          "aria-valuenow": DC,
          children: (0, RP.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${aC}%`
            }
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2BookProgressText",
          children: PC
        })]
      })
    }

    function Sb(CC) {
      let {
        view: DC,
        tier: lC,
        quests: oC,
        t: aC
      } = CC;
      const PC = lC === DC.tier,
        AC = (null !== oC && void 0 !== oC ? oC : []).filter((CC => !CC[4])),
        KC = (null !== oC && void 0 !== oC ? oC : []).filter((CC => CC[4])),
        LC = AC.filter((CC => CC[3])).length,
        vC = PC && DC.name ? xb(DC.name) : null,
        bC = AC.findIndex((CC => !CC[3] && xb(CC) === vC));
      return (0, RP.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, RP.jsx)("h3", {
            children: vb(aC, lC)
          }), AC.length > 0 && (0, RP.jsx)(jb, {
            done: LC,
            total: AC.length,
            t: aC
          }), PC && DC.core && (0, RP.jsx)(bb, {
            core: DC.core,
            t: aC
          })]
        }), (0, RP.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === oC && PC && (0, RP.jsx)(wb, {
            view: DC,
            t: aC
          }), AC.map(((CC, lC) => lC === bC ? (0, RP.jsx)(wb, {
            view: DC,
            t: aC
          }, xb(CC)) : (0, RP.jsx)(ub, {
            quest: CC,
            upcoming: !CC[3],
            t: aC
          }, xb(CC))))]
        }), PC && DC.side && (0, RP.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, RP.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: aC(`${Db}questSide`)
          }), (0, RP.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Eb(aC, DC.side.name)
          }), (0, RP.jsx)(nb, {
            goal: DC.side.goal,
            t: aC
          }), (0, RP.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, RP.jsx)(hb, {
              row: DC.side.row,
              view: DC,
              t: aC
            })
          })]
        }), KC.length > 0 && (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: aC(`${Db}questBookSidesDone`)
          }), (0, RP.jsx)("ol", {
            className: "Baf2BookQuests",
            children: KC.map((CC => (0, RP.jsx)(ub, {
              quest: CC,
              upcoming: !1,
              t: aC
            }, xb(CC))))
          })]
        })]
      })
    }

    function Bb(CC) {
      var DC, lC, PC;
      let {
        store: AC,
        tutorial: KC,
        close: LC
      } = CC;
      const {
        t: vC
      } = (0, Sa.E)(), cC = (0, Yv.k)(Ia, AC.get()), hC = null !== (DC = cC.tier) && void 0 !== DC ? DC : 1, [kC, QC] = (0, oC.useState)(null), iC = (null === kC || void 0 === kC ? void 0 : kC.at) === hC ? kC.tier : hC, XC = (0, oC.useRef)(null), RC = null !== cC.chapters;
      (0, oC.useEffect)((() => {
        var CC;
        XC.current && (XC.current.scrollTop = 0);
        const DC = null === (CC = XC.current) || void 0 === CC ? void 0 : CC.querySelector(".Baf2BookQuest.Current");
        if (XC.current && DC) {
          const CC = DC.getBoundingClientRect().bottom - XC.current.getBoundingClientRect().bottom;
          CC > 0 && (XC.current.scrollTop += Math.min(CC, DC.getBoundingClientRect().top - XC.current.getBoundingClientRect().top))
        }
      }), [iC, RC]);
      const EC = null === (lC = cC.chapters) || void 0 === lC ? void 0 : lC.find((CC => {
        let [DC] = CC;
        return DC === iC
      }));
      return (0, RP.jsx)(rA.e, {
        close: LC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: lb,
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: vC(`${Db}questBookTitle`)
            }), (0, RP.jsx)(yA.k, {
              className: "Baf2BookTutorialButton",
              disabled: !cC.tutorialKnown,
              ariaLabel: vC(ib[cC.tutorial]),
              title: vC(ib[cC.tutorial]),
              onClick: () => {
                KC.next()
              },
              children: (0, RP.jsx)(Ba.b, {
                name: yb[cC.tutorial]
              })
            }), (0, RP.jsx)(yA.i, {
              onClick: LC
            })]
          }), (0, RP.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": vC(`${Db}questBookChapters`),
            "data-pad-initial-area": !0,
            children: aC.slice(0, bC()).map(((CC, DC) => {
              const lC = DC + 1,
                {
                  kind: oC,
                  short: aC
                } = yC(lC),
                PC = rC(lC, hC),
                AC = PC ? vC(`${Db}coreAtomicHidden`) : vb(vC, lC);
              return (0, RP.jsx)("li", {
                children: (0, RP.jsx)("button", {
                  type: "button",
                  className: na()({
                    Stage: "tier" !== oC,
                    Atomic: "atomic" === oC,
                    Current: lC === hC,
                    Selected: lC === iC
                  }),
                  disabled: lC > hC,
                  "aria-pressed": lC === iC,
                  "aria-label": AC,
                  title: PC ? void 0 : AC,
                  onClick: () => {
                    QC({
                      tier: lC,
                      at: hC
                    })
                  },
                  children: PC ? "?" : aC
                })
              }, CC.nameKey)
            }))
          }), (0, RP.jsxs)("div", {
            ref: XC,
            className: "Baf2BookBody",
            children: [Ja(cC) && iC === hC && (0, RP.jsx)("p", {
              className: "Baf2BookEmpty",
              children: vC(`${Db}questBookAllDone`)
            }), (0, RP.jsx)(Sb, {
              view: cC,
              tier: iC,
              quests: null !== (PC = null === EC || void 0 === EC ? void 0 : EC[1]) && void 0 !== PC ? PC : null,
              t: vC
            })]
          })]
        })
      })
    }
    const sb = "buildAFactory2Game:";

    function Zb(CC) {
      let {
        tiers: DC,
        from: lC,
        tier: oC,
        shown: aC,
        yk: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), KC = DC.map(((CC, DC) => {
        const KC = lC + DC,
          {
            kind: LC,
            short: vC
          } = yC(KC),
          bC = rC(KC, oC);
        return (0, RP.jsx)("li", {
          children: (0, RP.jsx)("button", {
            type: "button",
            className: na()({
              Stage: "tier" !== LC,
              Silhouette: bC,
              Reached: KC <= oC,
              Current: KC === oC,
              Next: KC === oC + 1,
              Selected: KC === aC
            }),
            disabled: bC,
            "aria-pressed": KC === aC,
            "aria-label": bC ? AC(`${sb}coreAtomicHidden`) : void 0,
            title: bC ? void 0 : AC(`${sb}${CC.nameKey}`),
            onClick: () => {
              PC(KC)
            },
            children: bC ? "?" : vC
          })
        }, CC.nameKey)
      }));
      return (0, RP.jsx)(RP.Fragment, {
        children: KC
      })
    }

    function Ub(CC) {
      let {
        id: DC,
        label: lC,
        tiers: oC,
        from: aC,
        ...PC
      } = CC;
      return (0, RP.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, RP.jsx)("span", {
          id: DC,
          className: "Baf2CoreLadderLabel",
          children: lC
        }), (0, RP.jsx)("ol", {
          "aria-labelledby": DC,
          children: (0, RP.jsx)(Zb, {
            ...PC,
            tiers: oC,
            from: aC
          })
        })]
      })
    }

    function Tb(CC) {
      const {
        t: DC
      } = (0, Sa.E)(), lC = aC.findIndex((CC => void 0 !== CC.stage)), oC = aC.findIndex((CC => void 0 !== CC.reactorTier)), PC = lC < 0 ? aC : aC.slice(0, lC), AC = lC < 0 ? [] : aC.slice(lC, oC < 0 ? void 0 : oC), LC = oC < 0 || !KC() ? [] : aC.slice(oC);
      return (0, RP.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, RP.jsx)(Ub, {
          ...CC,
          id: "baf2CoreTiersLabel",
          label: DC(`${sb}coreTiersLabel`),
          tiers: PC,
          from: 1
        }), AC.length > 0 && (0, RP.jsx)(Ub, {
          ...CC,
          id: "baf2CoreStagesLabel",
          label: DC(`${sb}coreStagesLabel`),
          tiers: AC,
          from: lC + 1
        }), LC.length > 0 && (0, RP.jsx)(Ub, {
          ...CC,
          id: "baf2CoreAtomicLabel",
          label: DC(`${sb}coreAtomicLabel`),
          tiers: LC,
          from: oC + 1
        })]
      })
    }
    const db = "buildAFactory2Game:";

    function Mb(CC) {
      let {
        item: DC,
        itemNames: lC,
        children: oC
      } = CC;
      return (0, RP.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RP.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), (0, RP.jsx)(Za.b, {
          text: lC[DC]
        }), oC]
      })
    }

    function Ib(CC) {
      const DC = new Map;
      for (const {
          block: oC
        }
        of CC.newDeposits) {
        var lC;
        DC.set(oC, (null !== (lC = DC.get(oC)) && void 0 !== lC ? lC : 0) + 1)
      }
      return [...DC]
    }

    function eb(CC) {
      let {
        value: DC,
        label: lC,
        more: oC
      } = CC;
      return (0, RP.jsxs)("li", {
        children: [(0, RP.jsx)("strong", {
          children: DC
        }), (0, RP.jsx)("span", {
          children: lC
        }), oC > 0 && (0, RP.jsxs)("em", {
          children: ["+", oC]
        })]
      })
    }

    function qb(CC) {
      let {
        items: DC,
        itemNames: lC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), [PC, AC] = (0, oC.useState)(null), KC = null !== PC && DC.includes(PC) ? PC : null;
      return (0, RP.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, RP.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: aC(`${db}coreRewardUnlocks`)
        }), (0, RP.jsx)("ul", {
          children: DC.map((CC => (0, RP.jsx)("li", {
            children: (0, RP.jsx)("button", {
              type: "button",
              className: na()("Baf2PanelIcon", {
                Picked: CC === KC
              }),
              title: (0, CP.h)(aC, CC),
              "aria-label": (0, CP.h)(aC, CC),
              "aria-pressed": CC === KC,
              onClick: () => {
                AC(CC === KC ? null : CC)
              },
              children: (0, RP.jsx)(sa.c, {
                itemName: CC,
                amount: 0
              })
            })
          }, CC)))
        }), (0, RP.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== KC && (0, RP.jsxs)(RP.Fragment, {
            children: [(0, RP.jsx)(Za.b, {
              text: lC[KC]
            }), " \xb7 ", (0, RP.jsx)(Za.b, {
              text: lC[ZC(KC)]
            })]
          }), null === KC && aC(`${db}coreRecipeTap`)]
        })]
      })
    }

    function tb(CC) {
      var DC, lC;
      let {
        def: oC,
        tier: aC,
        itemNames: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), KC = aC > 1 ? iC(aC - 1) : void 0, LC = Math.round(2 * oC.islandRadius), vC = KC ? Math.round(2 * KC.islandRadius) : LC, bC = aC >= 3 ? no(aC) : null;
      return (0, RP.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, RP.jsxs)("ul", {
          className: na()("Baf2CoreStats", {
            Four: null !== bC
          }),
          children: [(0, RP.jsx)(eb, {
            value: `${LC}\xd7${LC}`,
            label: AC(`${db}coreStatIsland`),
            more: LC - vC
          }), (0, RP.jsx)(eb, {
            value: String(oC.machineAllowance),
            label: AC(`${db}coreStatMachines`),
            more: oC.machineAllowance - (null !== (DC = null === KC || void 0 === KC ? void 0 : KC.machineAllowance) && void 0 !== DC ? DC : oC.machineAllowance)
          }), (0, RP.jsx)(eb, {
            value: String(oC.beltAllowance),
            label: AC(`${db}coreStatBelts`),
            more: oC.beltAllowance - (null !== (lC = null === KC || void 0 === KC ? void 0 : KC.beltAllowance) && void 0 !== lC ? lC : oC.beltAllowance)
          }), null !== bC && (0, RP.jsx)(eb, {
            value: String(bC),
            label: AC(`${db}coreStatStorage`),
            more: bC - (KC ? no(aC - 1) : bC)
          })]
        }), oC.reward && (0, RP.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RP.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: AC(`${db}coreRewardItem`)
          }), (0, RP.jsx)(Mb, {
            item: oC.reward,
            itemNames: PC
          })]
        }), oC.newDeposits.length > 0 && (0, RP.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, RP.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: AC(oC.newDeposits.length > 1 ? `${db}coreRewardDeposits` : `${db}coreRewardDeposit`)
          }), Ib(oC).map((CC => {
            let [DC, lC] = CC;
            return (0, RP.jsx)(Mb, {
              item: DC,
              itemNames: PC,
              children: lC > 1 && ` \xd7${lC}`
            }, DC)
          }))]
        }), oC.unlocks.length > 0 && (0, RP.jsx)(qb, {
          items: oC.unlocks,
          itemNames: PC
        }), (0, RP.jsx)(Fb, {
          tier: aC
        })]
      })
    }

    function Fb(CC) {
      let {
        tier: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), oC = ra[DC];
      if (!oC) return null;
      const aC = Qa(DC, 0, 0).barrierMax !== Qa(DC - 1, 0, 0).barrierMax;
      return (0, RP.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, RP.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: aC ? La.Chestplate : Ka,
            amount: 0
          })
        }), lC(`${db}gearPerkLine`, {
          perk: lC(`${db}${oC}`)
        })]
      })
    }

    function Jb(CC, DC) {
      return null === CC ? DC : CC.value
    }

    function Ob(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is;
      return null === CC || lC - CC.atMs >= oC ? null : aC(CC.value, DC) ? CC.armed ? null : CC : CC.armed ? CC : {
        ...CC,
        armed: !0
      }
    }

    function Vb(CC, DC) {
      const lC = DC.filter((DC => {
        var lC;
        return !1 !== (null === (lC = CC.get(DC)) || void 0 === lC ? void 0 : lC.value)
      }));
      for (const [oC, aC] of CC) aC.value && !DC.includes(oC) && lC.push(oC);
      return lC
    }

    function Hb(CC, DC, lC, aC) {
      const [PC, AC] = (0, oC.useState)((() => new Map)), KC = () => {
        AC((DC => function(CC, DC, lC, oC) {
          var aC;
          let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
            AC = null;
          for (const [KC, LC] of CC) {
            const aC = Ob(LC, DC(KC), lC, oC, PC);
            aC !== LC && (AC ??= new Map(CC), null === aC ? AC.delete(KC) : AC.set(KC, aC))
          }
          return null !== (aC = AC) && void 0 !== aC ? aC : CC
        }(DC, CC, Date.now(), lC, aC)))
      };
      (0, oC.useEffect)((() => {
        KC()
      }), [DC, lC]), (0, oC.useEffect)((() => {
        if (0 === PC.size) return;
        const CC = Math.min(...[...PC.values()].map((CC => CC.atMs))),
          DC = setTimeout(KC, Math.max(0, CC + lC - Date.now()) + 1);
        return () => {
          clearTimeout(DC)
        }
      }), [PC, DC, lC]);
      return [PC, (DC, lC) => {
        AC((oC => {
          const PC = new Map(oC);
          return PC.set(DC, function(CC, DC, lC) {
            return {
              value: CC,
              atMs: lC,
              armed: !(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Object.is)(CC, DC)
            }
          }(lC, CC(DC), Date.now(), aC)), PC
        }))
      }]
    }
    const Wb = "buildAFactory2Game:";

    function mb(CC) {
      let {
        message: DC,
        itemNames: lC
      } = CC;
      const aC = IA(),
        {
          t: PC
        } = (0, Sa.E)(),
        [AC, KC] = (0, oC.useState)(!1),
        [LC, vC] = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BA;
          const [lC, oC] = Hb((DC => CC.includes(DC)), CC, DC, Object.is);
          return [Vb(lC, CC), oC]
        }(DC.baf2CoreBankPaused),
        bC = new Set(LC),
        cC = [...DC.baf2CoreBanked];
      for (const oC of bC) cC.some((CC => {
        let [DC] = CC;
        return DC === oC
      })) || cC.push([oC, 0]);
      return 0 === cC.length ? null : (0, RP.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, RP.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": AC,
          onClick: () => {
            KC(!AC)
          },
          children: [(0, RP.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: PC(`${Wb}coreBankedLater`)
          }), (0, RP.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: cC.map((CC => {
              let [DC, lC] = CC;
              const oC = bC.has(DC);
              return (0, RP.jsxs)("span", {
                className: na()({
                  Paused: oC
                }),
                title: oC ? PC(`${Wb}coreBankPausedTag`) : void 0,
                children: [(0, RP.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, RP.jsx)(sa.c, {
                    itemName: DC,
                    amount: 0
                  })
                }), lC, oC && (0, RP.jsx)(Ba.b, {
                  name: "pause"
                })]
              }, DC)
            }))
          }), (0, RP.jsx)(Ba.b, {
            name: AC ? "angle-up" : "angle-down"
          })]
        }), AC && (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)("ul", {
            children: cC.map((CC => {
              let [DC, oC] = CC;
              const AC = bC.has(DC);
              return (0, RP.jsxs)("li", {
                children: [(0, RP.jsxs)(Mb, {
                  item: DC,
                  itemNames: lC,
                  children: [(0, RP.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: oC
                  }), AC && (0, RP.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: PC(`${Wb}coreBankPausedTag`)
                  })]
                }), (0, RP.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, RP.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === oC,
                    onClick: () => {
                      aC.send(`baf2corewithdraw ${oC} ${DC}`)
                    },
                    children: PC(`${Wb}coreTake`)
                  }), (0, RP.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      aC.send(`${EC} ${DC}`), vC(DC, !AC)
                    },
                    children: PC(AC ? `${Wb}coreBankResume` : `${Wb}coreBankStop`)
                  })]
                })]
              }, DC)
            }))
          }), (0, RP.jsx)("p", {
            className: "Baf2CoreHint",
            children: PC(`${Wb}coreBankNote`)
          })]
        })]
      })
    }
    const fb = "buildAFactory2Game:";

    function Gb(CC) {
      const DC = Math.max(0, Math.floor(CC));
      return `${Math.floor(DC/60)}:${String(DC%60).padStart(2,"0")}`
    }

    function gb(CC) {
      let {
        item: DC
      } = CC;
      return (0, RP.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, RP.jsx)(sa.c, {
          itemName: DC,
          amount: 0
        })
      })
    }

    function zb() {
      return (0, RP.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, RP.jsx)(Ba.b, {
          name: "bolt"
        })
      })
    }

    function Yb(CC) {
      let {
        charge: DC,
        hint: lC,
        itemNames: oC
      } = CC;
      const aC = IA(),
        {
          t: PC
        } = (0, Sa.E)(),
        [AC, KC, LC, vC, bC, cC, hC] = DC,
        [kC, QC] = function(CC) {
          var DC;
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BA,
            oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Object.is;
          const [aC, PC] = Hb((() => CC), CC, lC, oC);
          return [Jb(null !== (DC = aC.get("")) && void 0 !== DC ? DC : null, CC), CC => {
            PC("", CC)
          }]
        }(hC),
        rC = kC === hC ? cC : !kC,
        yC = vC >= bC,
        iC = AC.find((CC => {
          let [, DC, lC] = CC;
          return lC < .9 * DC
        }));
      let XC = `${fb}coreChargeWaiting`,
        RC = {};
      return yC ? XC = `${fb}coreChargeDone` : kC ? XC = `${fb}coreChargeStopped` : rC && lC ? (XC = `${fb}${lC[0]}`, RC = {
        item: (0, CP.h)(PC, lC[1])
      }) : rC && iC ? (XC = `${fb}coreChargeShort`, RC = {
        item: (0, CP.h)(PC, iC[0])
      }) : rC && KC > 0 && !LC ? XC = `${fb}coreChargePower` : rC && (XC = `${fb}coreChargeRunning`), (0, RP.jsxs)("div", {
        className: na()("Baf2CoreCharge", {
          Waiting: !rC && !yC,
          Done: yC
        }),
        children: [(0, RP.jsxs)("h4", {
          children: [PC(`${fb}coreChargeTitle`), (0, RP.jsx)("span", {
            children: PC(`${fb}coreChargeProgress`, {
              done: Gb(vC),
              need: Gb(bC)
            })
          })]
        }), (0, RP.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, RP.jsx)("div", {
            style: {
              width: 100 * Math.min(vC, bC) / bC + "%"
            }
          })
        }), (0, RP.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [AC.map((CC => {
            var DC;
            let [lC, aC, AC] = CC;
            const KC = AC >= .9 * aC;
            return (0, RP.jsxs)("li", {
              className: na()({
                Done: KC,
                Short: rC && !KC
              }),
              children: [(0, RP.jsx)(gb, {
                item: lC
              }), (0, RP.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, RP.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RP.jsx)(Za.b, {
                    text: null !== (DC = oC[lC]) && void 0 !== DC ? DC : lC
                  }), (0, RP.jsx)("span", {
                    children: PC(`${fb}coreChargeItem`, {
                      now: String(AC),
                      need: String(aC)
                    })
                  })]
                }), (0, RP.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, RP.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*AC/aC)}%`
                    }
                  })
                })]
              })]
            }, lC)
          })), KC > 0 && (0, RP.jsxs)("li", {
            className: na()("Baf2CoreChargePower", {
              Short: rC && !LC
            }),
            children: [(0, RP.jsx)(zb, {}), (0, RP.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RP.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RP.jsx)("span", {
                  children: PC(`${fb}coreChargePowerRow`, {
                    power: YC(KC)
                  })
                })
              })
            })]
          })]
        }), (0, RP.jsx)("p", {
          className: "Baf2CoreHint",
          children: PC(XC, RC)
        }), !yC && (rC || kC) && (0, RP.jsx)("button", {
          type: "button",
          className: na()("Baf2CoreChargeToggle", {
            Stopped: kC
          }),
          onClick: () => {
            aC.send(nC), QC(!kC)
          },
          children: PC(kC ? `${fb}coreChargeRestart` : `${fb}coreChargeStop`)
        })]
      })
    }

    function Nb(CC) {
      let {
        charge: DC,
        reached: lC,
        itemNames: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)();
      return (0, RP.jsxs)("div", {
        className: na()("Baf2CoreCharge", {
          Done: lC
        }),
        children: [(0, RP.jsxs)("h4", {
          children: [aC(`${fb}coreChargeTitle`), (0, RP.jsx)("span", {
            children: aC(`${fb}coreChargeSpecTime`, {
              time: Gb(DC.seconds)
            })
          })]
        }), (0, RP.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [DC.items.map((CC => {
            var DC;
            let {
              item: PC,
              amount: AC
            } = CC;
            return (0, RP.jsxs)("li", {
              className: na()({
                Done: lC
              }),
              children: [(0, RP.jsx)(gb, {
                item: PC
              }), (0, RP.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, RP.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, RP.jsx)(Za.b, {
                    text: null !== (DC = oC[PC]) && void 0 !== DC ? DC : PC
                  }), (0, RP.jsx)("span", {
                    children: aC(`${fb}coreChargeSpecItem`, {
                      need: String(AC)
                    })
                  })]
                })
              })]
            }, PC)
          })), DC.powerPerS > 0 && (0, RP.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, RP.jsx)(zb, {}), (0, RP.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, RP.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, RP.jsx)("span", {
                  children: aC(`${fb}coreChargePowerRow`, {
                    power: YC(DC.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const pb = "buildAFactory2Game:";

    function Cc(CC) {
      let {
        def: DC,
        reached: lC,
        banked: oC,
        itemNames: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)();
      return (0, RP.jsx)("ul", {
        className: "Baf2CoreCost",
        children: DC.cost.map((CC => {
          let {
            item: DC,
            amount: AC
          } = CC;
          const KC = lC ? 0 : oC(DC);
          return (0, RP.jsx)("li", {
            children: (0, RP.jsx)(Mb, {
              item: DC,
              itemNames: aC,
              children: (0, RP.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: KC > 0 ? PC(`${pb}coreBankedFor`, {
                  amount: String(KC),
                  total: String(AC)
                }) : `\xd7${AC}`
              })
            })
          }, DC)
        }))
      })
    }

    function Dc(CC, DC) {
      if (DC >= bC()) return CC(`${pb}coreMaxTier`);
      const lC = vC[DC + 1];
      return lC && !lC.startsWith("upgradeCore") ? CC(`${pb}coreGateQuest`, {
        quest: CC(`${pb}quest_${lC}`)
      }) : CC(`${pb}coreGateClosed`)
    }

    function lc() {
      const {
        t: CC
      } = (0, Sa.E)(), DC = IA(), lC = (0, oC.useRef)(null), aC = (0, oC.useRef)(Date.now());
      return Ov(!0, lC), (0, RP.jsx)("div", {
        ref: lC,
        className: "Baf2CoreGrow",
        children: (0, RP.jsx)(yA.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - aC.current >= 600 && DC.send(RC)
          },
          children: CC(`${pb}coreGrow`)
        })
      })
    }

    function oc(CC) {
      let {
        message: DC,
        itemNames: lC,
        next: oC
      } = CC;
      const aC = IA(),
        {
          t: PC
        } = (0, Sa.E)(),
        AC = DC.baf2CoreTier,
        KC = DC.baf2CoreReady,
        LC = DC.baf2CoreNeeds.filter((CC => {
          let [, DC, lC, oC] = CC;
          return oC > 0 && DC < lC
        })),
        vC = DC.baf2CoreNeeds.every((CC => {
          let [, DC, lC] = CC;
          return DC >= lC
        })),
        bC = DC.baf2CoreKeep;
      return (0, RP.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [KC && (0, RP.jsx)(lc, {}), (0, RP.jsx)("h3", {
            children: PC(`${pb}coreBring`)
          }), (0, RP.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: DC.baf2CoreNeeds.map((CC => {
              let [DC, oC, AC, KC] = CC;
              return (0, RP.jsxs)("li", {
                className: na()({
                  Done: oC >= AC
                }),
                children: [(0, RP.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, RP.jsx)(sa.c, {
                    itemName: DC,
                    amount: 0
                  })
                }), (0, RP.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, RP.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, RP.jsx)(Za.b, {
                      text: lC[DC]
                    }), (0, RP.jsxs)("span", {
                      children: [oC, "/", AC]
                    })]
                  }), (0, RP.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, RP.jsx)("div", {
                      style: {
                        width: 100 * oC / AC + "%"
                      }
                    }), KC > 0 && (0, RP.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * KC / AC + "%"
                      }
                    })]
                  })]
                }), KC > 0 && oC < AC && (0, RP.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    aC.send(`${xC} ${DC}`)
                  },
                  children: PC(`${pb}coreDeposit`, {
                    amount: String(KC)
                  })
                })]
              }, DC)
            }))
          }), DC.baf2CoreCharge && (0, RP.jsx)(Yb, {
            charge: DC.baf2CoreCharge,
            hint: DC.baf2CoreChargeHint,
            itemNames: lC
          }), !KC && LC.length > 1 && (0, RP.jsx)(yA.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              aC.send(RC)
            },
            children: PC(`${pb}coreHandOver`)
          }), !KC && void 0 !== bC && (0, RP.jsx)("p", {
            className: "Baf2CoreHint",
            children: PC(`${pb}coreKeepRest`, {
              item: (0, CP.h)(PC, bC)
            })
          }), !KC && !vC && 0 === LC.length && void 0 === bC && (0, RP.jsx)("p", {
            className: "Baf2CoreHint",
            children: PC(`${pb}coreNothingHeld`)
          }), (0, RP.jsx)(mb, {
            message: DC,
            itemNames: lC
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RP.jsx)("h3", {
            children: PC(`${pb}coreRewards`)
          }), (0, RP.jsx)(tb, {
            def: oC,
            tier: AC + 1,
            itemNames: lC
          })]
        })]
      })
    }

    function ac(CC) {
      let {
        message: DC,
        itemNames: lC,
        shown: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), PC = DC.baf2CoreTier, AC = iC(oC), KC = oC <= PC, LC = new Map(DC.baf2CoreBanked), vC = !XC(PC, wC(DC)) && oC === PC;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2CoreBody", {
          Locked: !KC
        }),
        children: [(0, RP.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RP.jsx)("h3", {
            children: aC(KC ? `${pb}coreItTook` : `${pb}coreItNeeds`)
          }), 0 === AC.cost.length && (0, RP.jsx)("p", {
            className: "Baf2CoreHint",
            children: aC(`${pb}coreTierStart`)
          }), AC.cost.length > 0 && (0, RP.jsx)(Cc, {
            def: AC,
            reached: KC,
            banked: CC => {
              var DC;
              return function(CC, DC, lC, oC) {
                let aC = CC;
                for (let AC = DC + 2; AC <= lC; AC++) {
                  var PC;
                  const CC = iC(AC).cost.find((CC => CC.item === oC)),
                    DC = Math.min(aC, null !== (PC = null === CC || void 0 === CC ? void 0 : CC.amount) && void 0 !== PC ? PC : 0);
                  if (AC === lC) return DC;
                  aC -= DC
                }
                return 0
              }(null !== (DC = LC.get(CC)) && void 0 !== DC ? DC : 0, PC, oC, CC)
            },
            itemNames: lC
          }), AC.charge && (0, RP.jsx)(Nb, {
            charge: AC.charge,
            reached: KC,
            itemNames: lC
          }), vC && (0, RP.jsxs)(RP.Fragment, {
            children: [(0, RP.jsx)("p", {
              className: "Baf2CoreHint",
              children: Dc(aC, PC)
            }), (0, RP.jsx)(mb, {
              message: DC,
              itemNames: lC
            })]
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, RP.jsx)("h3", {
            children: aC(KC ? `${pb}coreGave` : `${pb}coreLockedRewards`)
          }), (0, RP.jsx)(tb, {
            def: AC,
            tier: oC,
            itemNames: lC
          })]
        })]
      })
    }

    function Pc(CC, DC) {
      const {
        key: lC,
        params: oC
      } = kC(DC - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return CC(`${pb}${lC}`, oC)
    }
    const Ac = "buildAFactory2Game:",
      Kc = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Lc = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function vc(CC) {
      let {
        view: DC,
        close: lC,
        askIslands: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), [AC, KC] = (0, oC.useState)(!1);
      (0, oC.useEffect)((() => {
        if (!AC) return;
        const CC = window.setTimeout((() => {
          KC(!1)
        }), 5e3);
        return () => {
          window.clearTimeout(CC)
        }
      }), [AC]);
      const {
        message: LC,
        itemNames: vC
      } = DC, bC = LC.baf2CoreTier, cC = iC(bC), hC = XC(bC, wC(LC)), [rC, yC] = LC.baf2CoreMachines, [RC, EC] = LC.baf2CoreBelts, xC = LC.baf2CoreStorage, nC = LC.baf2CoreReady, [uC, jC] = (0, oC.useState)(null), SC = (null === uC || void 0 === uC ? void 0 : uC.at) === bC && uC.ready === nC ? uC.tier : hC ? bC + 1 : bC;
      let BC = "coreTierLocked";
      SC <= bC ? BC = "coreTierReached" : SC === bC + 1 && (BC = "coreTierNext");
      const sC = PC(`${Ac}${iC(SC).nameKey}`),
        ZC = SC === bC + 1 ? hC : null,
        UC = kC(SC, {
          tier: BC,
          stage: Kc[BC],
          atomic: Lc[BC]
        }),
        TC = PC(`${Ac}${UC.key}`, {
          ...UC.params,
          name: sC
        }),
        dC = kC(bC, QC),
        MC = PC(`${Ac}${dC.key}`, {
          ...dC.params,
          name: PC(`${Ac}${cC.nameKey}`)
        });
      return (0, RP.jsx)(rA.e, {
        close: lC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2CoreTitle",
                children: PC(`${Ac}coreTitle`)
              }), void 0 !== LC.baf2CoreIslandName && (0, RP.jsx)("p", {
                className: "Baf2CoreIsland",
                children: LC.baf2CoreIslandName
              }), (0, RP.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, RP.jsx)("span", {
                  children: MC
                }), (0, RP.jsx)("span", {
                  className: na()({
                    Full: rC >= yC
                  }),
                  children: PC(`${Ac}coreMachineCount`, {
                    amount: String(rC),
                    total: String(yC)
                  })
                }), (0, RP.jsx)("span", {
                  className: na()({
                    Full: RC >= EC
                  }),
                  children: PC(`${Ac}coreBeltCount`, {
                    amount: String(RC),
                    total: String(EC)
                  })
                }), void 0 !== xC && (0, RP.jsx)("span", {
                  className: na()({
                    Full: xC[0] >= xC[1]
                  }),
                  children: PC(`${Ac}coreStorageCount`, {
                    amount: String(xC[0]),
                    total: String(xC[1])
                  })
                })]
              })]
            }), (0, RP.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [LC.baf2CoreIslands && (0, RP.jsx)(yA.f, {
                className: "Baf2CoreIslandsButton",
                disabled: AC,
                onClick: () => {
                  KC(!0), aC()
                },
                children: PC(`${Ac}islandsOpenButton`)
              }), (0, RP.jsx)(yA.i, {
                onClick: lC
              })]
            })]
          }), (0, RP.jsx)(Tb, {
            tier: bC,
            shown: SC,
            yk: CC => {
              jC({
                tier: CC,
                at: bC,
                ready: nC
              })
            }
          }), (0, RP.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [TC, SC > bC + 1 && (0, RP.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Pc(PC, SC)
            })]
          }), 6 === SC && SC > bC && (0, RP.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: PC(`${Ac}coreStagesNote`)
          }), 11 === SC && SC > bC && (0, RP.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: PC(`${Ac}coreAtomicNote`)
          }), ZC && (0, RP.jsx)(oc, {
            message: LC,
            itemNames: vC,
            next: ZC
          }), !ZC && (0, RP.jsx)(ac, {
            message: LC,
            itemNames: vC,
            shown: SC
          })]
        })
      })
    }
    const bc = {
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
    const cc = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: aP,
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

    function hc(CC) {
      return CC.baf2DropCometOreOnly ? "dropCometOre" : CC.baf2DropCometIsotope ? "seed" === CC.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function kc(CC) {
      let {
        message: DC,
        quests: lC,
        close: aC,
        leave: PC
      } = CC;
      const AC = IA(),
        {
          t: KC
        } = (0, Sa.E)(),
        LC = (0, Yv.k)(Ia, lC.get()),
        vC = function(CC) {
          var DC;
          if (!dC(CC.tutorial)) return null;
          const lC = CC.rows.find((CC => CC.current)),
            oC = lC ? bc[lC.key] : void 0;
          return null !== (DC = null !== oC && void 0 !== oC ? oC : CC.side ? bc[CC.side.row.key] : void 0) && void 0 !== DC ? DC : null
        }(LC),
        bC = null === LC.tier || KP(LC.tier),
        cC = bC ? cc : cc.filter((CC => {
          let {
            item: DC
          } = CC;
          return DC !== aP
        })),
        [hC, kC] = (0, oC.useState)(null),
        QC = null !== hC && void 0 !== hC ? hC : !DC.baf2DropFoundSalvage && bC,
        rC = DC.baf2DropRuinDistance,
        yC = DC.baf2DropComet,
        iC = DC.baf2DropOldWorks,
        XC = DC.baf2DropGrove,
        RC = function(CC) {
          return 2 + Number(void 0 !== CC.baf2DropComet) + Number(!!CC.baf2DropOwedComet || void 0 !== CC.baf2DropOwedWaitMinutes) + Number(void 0 !== CC.baf2DropDigDistance) + Number(void 0 !== CC.baf2DropOldWorks) + Number(void 0 !== CC.baf2DropGrove)
        }(DC),
        EC = CC => {
          AC.send(function(CC) {
            return `baf2drop ${CC}`
          }(CC)), PC()
        };
      let xC = KC("buildAFactory2Game:dropRuinNone");
      if (null !== rC) {
        let CC = DC.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        DC.baf2DropRuinOldWorks && (CC = "dropRuinOldWorks");
        const lC = void 0 === DC.baf2DropRuinCluster ? KC("buildAFactory2Game:dropRuinOpen") : KC("buildAFactory2Game:dropRuinCluster", {
          count: String(DC.baf2DropRuinCluster)
        });
        xC = `${KC(`buildAFactory2Game:${CC}`,{distance:String(rC)})} ${lC}`
      }
      let nC = KC("buildAFactory2Game:dropBelowDescription");
      void 0 !== DC.baf2DropBelowLook && (nC = KC("buildAFactory2Game:dropBelowLook", {
        look: KC(DC.baf2DropBelowLook)
      }));
      const wC = "buildAFactory2Game:wildsRegion_survivorGrove" === DC.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        uC = iP(KC, 60 * function(CC) {
          const [DC, lC] = (0, oC.useState)((() => Date.now())), [aC, PC] = (0, oC.useState)(DC);
          return (0, oC.useEffect)((() => {
            const CC = Date.now();
            lC(CC), PC(CC)
          }), [CC]), (0, oC.useEffect)((() => {
            const CC = window.setInterval((() => {
              PC(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(CC)
            }
          }), []), Math.max(1, CC.baf2DropRenewMinutes - Math.floor((aC - DC) / 6e4))
        }(DC)),
        jC = function(CC, DC, lC) {
          return "ruin" === CC && !lC || "owed" === CC && !DC.baf2DropOwedComet ? null : CC
        }(vC, DC, null !== rC),
        SC = function(CC) {
          for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
          return na()("Baf2DropTile", ...lC, {
            Wanted: jC === CC
          })
        };
      return (0, RP.jsx)(rA.e, {
        close: aC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, RP.jsxs)("section", {
          className: na()("Baf2Panel Baf2DropMap", {
            Many: RC >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: KC("buildAFactory2Game:dropMapTitle")
              }), (0, RP.jsx)("p", {
                children: KC("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, RP.jsx)(yA.i, {
              onClick: aC
            })]
          }), (0, RP.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== yC && (0, RP.jsxs)(yA.w, {
              className: SC("comet", "Baf2DropComet"),
              onClick: () => {
                EC("comet")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropComet")
              }), (0, RP.jsx)("span", {
                children: KC(`buildAFactory2Game:${hc(DC)}`, {
                  distance: String(yC)
                })
              })]
            }), DC.baf2DropOwedComet && (0, RP.jsxs)(yA.w, {
              className: SC("owed", "Baf2DropComet"),
              onClick: () => {
                EC("owed")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropOwedComet")
              }), (0, RP.jsx)("span", {
                children: DC.baf2DropOwedIsotope ? KC("buildAFactory2Game:dropOwedIsotopeDescription") : KC("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== DC.baf2DropOwedWaitMinutes && (0, RP.jsxs)(yA.w, {
              className: SC("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropOwedComet")
              }), (0, RP.jsx)("span", {
                children: KC("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(DC.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, RP.jsxs)(yA.f, {
              className: SC("below"),
              onClick: () => {
                EC("below")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropBelow")
              }), (0, RP.jsx)("span", {
                children: nC
              })]
            }), void 0 !== DC.baf2DropDigDistance && (0, RP.jsxs)(yA.r, {
              className: SC("dig"),
              onClick: () => {
                EC("dig")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropDig")
              }), (0, RP.jsx)("span", {
                children: KC("buildAFactory2Game:dropDigDescription", {
                  distance: String(DC.baf2DropDigDistance),
                  y: yP(DC.baf2DropDigY)
                })
              })]
            }), void 0 !== XC && (0, RP.jsxs)(yA.r, {
              className: SC("grove", "Baf2DropGrove"),
              onClick: () => {
                EC("grove")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropGrove")
              }), (0, RP.jsx)("span", {
                children: KC(`buildAFactory2Game:${wC}`, {
                  distance: String(XC)
                })
              })]
            }), (0, RP.jsxs)(yA.k, {
              className: SC("ruin"),
              disabled: null === rC,
              onClick: () => {
                EC("ruin")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropRuin")
              }), (0, RP.jsx)("span", {
                children: xC
              })]
            }), void 0 !== iC && (0, RP.jsxs)(yA.J, {
              className: SC("works"),
              onClick: () => {
                EC("works")
              },
              children: [(0, RP.jsx)("strong", {
                children: KC("buildAFactory2Game:dropOldWorks")
              }), (0, RP.jsx)("span", {
                children: KC("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(iC)
                })
              })]
            })]
          }), (0, RP.jsx)("p", {
            className: "Baf2DropRenew",
            children: KC("buildAFactory2Game:dropRenew", {
              time: uC
            })
          }), (0, RP.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: QC,
            onToggle: CC => {
              CC.currentTarget.open !== QC && kC(CC.currentTarget.open)
            },
            children: [(0, RP.jsx)("summary", {
              children: KC("buildAFactory2Game:dropSalvageWhat")
            }), (0, RP.jsx)("p", {
              children: KC("buildAFactory2Game:dropSalvageIntro")
            }), (0, RP.jsx)("ul", {
              children: cC.map((CC => {
                let {
                  item: DC,
                  nameKey: lC,
                  useKey: oC,
                  params: aC
                } = CC;
                return (0, RP.jsxs)("li", {
                  children: [(0, RP.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, RP.jsx)(sa.c, {
                      itemName: DC,
                      amount: 0
                    })
                  }), (0, RP.jsxs)("span", {
                    children: [(0, RP.jsx)("strong", {
                      children: KC(lC)
                    }), ": ", KC(oC, aC)]
                  })]
                }, DC)
              }))
            })]
          })]
        })
      })
    }
    const Qc = "buildAFactory2Game:";

    function rc(CC, DC) {
      return CC.sendIslandEdit(`baf2coopleave ${DC.baf2IslandId}`)
    }

    function yc(CC) {
      let {
        card: DC,
        canRename: lC,
        done: aC,
        t: PC
      } = CC;
      const AC = IA(),
        [KC, LC] = (0, oC.useState)(DC.baf2IslandName),
        vC = rv(KC),
        bC = "" === vC || yv(vC),
        cC = () => {
          !bC && lC && (vC !== DC.baf2IslandName ? aC(AC.sendIslandEdit(`baf2islandrename ${DC.baf2IslandId} ${vC}`)) : aC(null))
        },
        hC = () => {
          aC(null)
        };
      return (0, RP.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Fv(hC),
        children: [(0, RP.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [PC(`${Qc}islandsRenameLabel`), (0, RP.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KC,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Jv,
            onChange: CC => {
              LC(CC.target.value)
            },
            ...tv(cC, hC)
          })]
        }), "" === vC && (0, RP.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: PC(`${Qc}islandsRenameEmpty`)
        }), yv(vC) && (0, RP.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: PC(`${Qc}islandsNameReserved`)
        }), (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RP.jsx)(yA.r, {
            disabled: bC || !lC,
            onClick: cC,
            children: PC(`${Qc}islandsRenameSave`)
          }), (0, RP.jsx)(yA.f, {
            onClick: hC,
            children: PC(`${Qc}islandsCancel`)
          })]
        })]
      })
    }

    function ic(CC) {
      let {
        card: DC,
        canDelete: lC,
        done: aC,
        t: PC
      } = CC;
      const AC = IA(),
        [KC, LC] = (0, oC.useState)(""),
        vC = function(CC, DC) {
          return rv(CC).toLowerCase() === rv(DC).toLowerCase()
        }(KC, DC.baf2IslandName),
        bC = () => {
          vC && lC && aC(AC.sendIslandEdit(`baf2islanddelete ${DC.baf2IslandId}`))
        },
        cC = () => {
          aC(null)
        },
        hC = Bv("name"),
        [kC, QC = ""] = PC(`${Qc}islandsDeleteConfirm`, {
          name: hC
        }).split(hC);
      return (0, RP.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Fv(cC),
        children: [(0, RP.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, RP.jsxs)("span", {
            children: [kC, (0, RP.jsx)("strong", {
              children: DC.baf2IslandName
            }), QC]
          }), (0, RP.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KC,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Jv,
            onChange: CC => {
              LC(CC.target.value)
            },
            ...tv(bC, cC)
          })]
        }), Mv(DC) && (0, RP.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: PC(`${Qc}islandsDeleteLeftBack`)
        }), (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, RP.jsx)(yA.J, {
            disabled: !vC || !lC,
            onClick: bC,
            children: PC(`${Qc}islandsDeleteForGood`)
          }), (0, RP.jsx)(yA.f, {
            onClick: cC,
            children: PC(`${Qc}islandsCancel`)
          })]
        })]
      })
    }

    function Xc(CC) {
      let {
        members: DC,
        t: lC
      } = CC;
      const oC = DC.length;
      return (0, RP.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, RP.jsxs)("span", {
          children: [1 === oC ? lC(`${Qc}islandsPlayersOne`) : lC(`${Qc}islandsPlayers`, {
            count: String(oC)
          }), " "]
        }), DC.map(((CC, DC) => (0, RP.jsxs)("span", {
          className: na()("Baf2IslandMember", {
            Here: CC.baf2MemberHere
          }),
          title: CC.baf2MemberHere ? lC(`${Qc}islandsPlayerHere`) : void 0,
          children: [CC.baf2MemberName, DC < oC - 1 ? ", " : ""]
        }, CC.baf2MemberKey)))]
      })
    }

    function Rc(CC) {
      let {
        card: DC,
        answered: lC,
        nowMs: aC,
        t: PC
      } = CC;
      const AC = IA(),
        [KC, LC] = (0, oC.useState)(new Map),
        vC = Mv(DC);
      if (!vC) return null;
      return (0, RP.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, RP.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: PC(`${Qc}islandsLeftTitle`)
        }), (0, RP.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: vC.left.map((CC => {
            const oC = CC.baf2LeftKey,
              bC = ev(KC.get(oC), lC, aC),
              cC = function(CC) {
                return 1 === CC ? [`${cv}islandsLeftItemsOne`] : [`${cv}islandsLeftItems`, {
                  count: String(CC)
                }]
              }(CC.baf2LeftItems);
            return (0, RP.jsx)("li", {
              className: na()("Baf2IslandPerson", {
                Pending: bC
              }),
              children: (0, RP.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RP.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: CC.baf2LeftName
                }), (0, RP.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: PC(cC[0], cC[1])
                }), vC.claim && (0, RP.jsx)(yA.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: bC,
                  onClick: () => {
                    (CC => {
                      const lC = AC.sendIslandEdit(`baf2coopclaim ${DC.baf2IslandId} ${CC}`);
                      LC((DC => new Map(DC).set(CC, {
                        atMs: Date.now(),
                        answer: lC
                      })))
                    })(oC)
                  },
                  children: PC(`${Qc}islandsClaim`)
                })]
              })
            }, oC)
          }))
        }), vC.goThere && (0, RP.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: PC(`${Qc}islandsClaimGoThere`)
        })]
      })
    }

    function Ec(CC) {
      let {
        card: DC,
        view: lC,
        blocked: aC,
        maxIslands: PC,
        answered: AC,
        nowMs: KC,
        done: LC,
        openSocial: vC,
        t: bC
      } = CC;
      const cC = IA(),
        [hC, kC] = (0, oC.useState)(new Map),
        [QC, rC] = (0, oC.useState)(new Map),
        [yC, iC] = (0, oC.useState)(null),
        XC = (0, oC.useRef)(null);
      Wv(XC);
      const RC = DC.baf2IslandId,
        EC = DC.baf2IslandCoop,
        xC = null !== EC && void 0 !== EC && EC.baf2CoopMembers.some((CC => CC.baf2MemberKey === yC)) ? yC : null,
        nC = function(CC, DC) {
          const lC = CC.baf2IslandCoop;
          return lC && Iv(lC) || null !== DC ? void 0 : CC.baf2IslandInvitable
        }(DC, aC),
        wC = function(CC, DC) {
          const lC = CC.baf2IslandCoop;
          return lC && Iv(lC) ? {
            key: `${cv}islandsCoopFull`,
            params: {
              max: String(lC.baf2CoopMax)
            }
          } : void 0 !== CC.baf2IslandInvitable && null === DC || lC && !lC.baf2CoopManageHere ? null : "degraded" === DC || "stuck" === DC ? {
            key: `${cv}islandsInviteNotLoaded`
          } : null === DC || function(CC) {
            return "notHome" === CC || "wilds" === CC || "visiting" === CC
          }(DC) || Ev(DC) ? {
            key: `${cv}islandsInviteGoThere`
          } : {
            key: `${cv}islandsInviteBusy`
          }
        }(DC, aC),
        uC = () => {
          var CC;
          iC(null), null === (CC = XC.current) || void 0 === CC || CC.focus()
        };
      return (0, RP.jsxs)("div", {
        ref: XC,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Fv(null === xC ? LC : uC),
        children: [EC && (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: bC(`${Qc}islandsPlayersTitle`, {
              count: String(EC.baf2CoopMembers.length),
              max: String(EC.baf2CoopMax)
            })
          }), (0, RP.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: EC.baf2CoopMembers.map(((CC, DC) => {
              const oC = CC.baf2MemberKey,
                aC = ev(hC.get(oC), AC, KC);
              return (0, RP.jsxs)("li", {
                className: na()("Baf2IslandPerson", {
                  Pending: aC
                }),
                children: [(0, RP.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, RP.jsx)("span", {
                    className: na()("Baf2IslandPersonName", {
                      Here: CC.baf2MemberHere
                    }),
                    children: CC.baf2MemberName
                  }), CC.baf2MemberHere && (0, RP.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: bC(`${Qc}islandsPlayerHere`)
                  }), 0 === DC && (0, RP.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: bC(`${Qc}islandsPlayerOwner`)
                  }), lC.remove && DC > 0 && !aC && xC !== oC && (0, RP.jsx)(yA.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var CC;
                      iC(oC), null === (CC = XC.current) || void 0 === CC || CC.focus()
                    },
                    children: bC(`${Qc}islandsRemove`)
                  })]
                }), xC === oC && (0, RP.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, RP.jsx)("p", {
                    children: sv(bC, `${Qc}islandsRemoveConfirm`, {
                      player: CC.baf2MemberName
                    })
                  }), (0, RP.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, RP.jsx)(yA.J, {
                      onClick: () => {
                        (CC => {
                          const DC = cC.sendIslandEdit(`baf2coopremove ${RC} ${CC.baf2MemberKey}`);
                          kC((lC => new Map(lC).set(CC.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: DC
                          }))), uC()
                        })(CC)
                      },
                      children: bC(`${Qc}islandsRemoveYes`)
                    }), (0, RP.jsx)(yA.f, {
                      onClick: uC,
                      children: bC(`${Qc}islandsCancel`)
                    })]
                  })]
                })]
              }, oC)
            }))
          })]
        }), (void 0 !== nC || null !== wC) && (0, RP.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: bC(`${Qc}islandsInviteTitle`)
        }), !EC && (void 0 !== nC || null !== wC) && (0, RP.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: bC(`${Qc}islandsInviteShareNote`)
        }), 0 === (null === nC || void 0 === nC ? void 0 : nC.length) && (0, RP.jsx)(xc, {
          openSocial: vC,
          t: bC
        }), void 0 !== nC && nC.length > 0 && (0, RP.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: nC.map((CC => {
            const DC = !0 === CC.baf2InvitableSent || ev(QC.get(CC.baf2InvitableId), AC, KC);
            return (0, RP.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, RP.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, RP.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: CC.baf2InvitableName
                }), CC.baf2InvitableFull && !DC && (0, RP.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: bC(`${Qc}islandsInviteTheirFull`, {
                    max: String(PC)
                  })
                }), (DC || !CC.baf2InvitableFull) && (0, RP.jsx)(yA.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: DC,
                  onClick: () => {
                    (CC => {
                      const DC = cC.sendIslandEdit(`baf2coopinvite ${RC} ${CC}`);
                      rC((lC => new Map(lC).set(CC, {
                        atMs: Date.now(),
                        answer: DC
                      })))
                    })(CC.baf2InvitableId)
                  },
                  children: bC(DC ? `${Qc}islandsInvited` : `${Qc}islandsInvite`)
                })]
              })
            }, CC.baf2InvitableId)
          }))
        }), wC && (0, RP.jsx)(Gv, {
          note: wC,
          t: bC
        }), (0, RP.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RP.jsx)(yA.f, {
            onClick: LC,
            children: bC(`${Qc}islandsDone`)
          })
        })]
      })
    }

    function xc(CC) {
      let {
        openSocial: DC,
        t: lC
      } = CC;
      return (0, RP.jsxs)(RP.Fragment, {
        children: [(0, RP.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: lC(DC ? `${Qc}islandsInviteNobody` : `${Qc}islandsInviteNobodyGuest`)
        }), DC && (0, RP.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, RP.jsx)(yA.f, {
            onClick: DC,
            children: lC("socialBar:social")
          })
        })]
      })
    }

    function nc(CC) {
      let {
        className: DC,
        text: lC,
        ConfirmButton: aC,
        confirmLabel: PC,
        canConfirm: AC,
        send: KC,
        done: LC,
        t: vC
      } = CC;
      const bC = (0, oC.useRef)(null);
      Wv(bC);
      const cC = () => {
        LC(null)
      };
      return (0, RP.jsxs)("div", {
        ref: bC,
        tabIndex: -1,
        className: na()("Baf2IslandForm", DC),
        ...Fv(cC),
        children: [(0, RP.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: lC
        }), (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RP.jsx)(aC, {
            disabled: !AC,
            onClick: () => {
              AC && LC(KC())
            },
            children: PC
          }), (0, RP.jsx)(yA.f, {
            onClick: cC,
            children: vC(`${Qc}islandsCancel`)
          })]
        })]
      })
    }

    function wc(CC) {
      return "hidden" !== CC
    }

    function uc(CC) {
      var DC, lC;
      let {
        card: aC,
        keepOwn: PC,
        blocked: AC,
        maxIslands: KC,
        serverNowMs: LC,
        nowMs: vC,
        actions: bC,
        full: cC,
        waits: hC,
        answered: kC,
        mode: QC,
        setMode: rC,
        pending: yC,
        onSent: iC,
        switchTo: XC,
        leave: RC,
        coopOn: EC,
        openSocial: xC,
        t: nC
      } = CC;
      const wC = IA(),
        uC = aC.baf2IslandActive,
        jC = uC ? null : function(CC, DC) {
          if (CC <= 0) return null;
          const lC = DC - CC;
          if (lC < hP) return [`${cv}islandsPlayedJustNow`];
          if (lC < hv) return [`${cv}islandsPlayedMinutes`, {
            minutes: String(Math.floor(lC / hP))
          }];
          if (lC < kv) return [`${cv}islandsPlayedHours`, {
            hours: String(Math.floor(lC / hv))
          }];
          const oC = Math.floor(lC / kv);
          return 1 === oC ? [`${cv}islandsPlayedDay`] : [`${cv}islandsPlayedDays`, {
            days: String(oC)
          }]
        }(aC.baf2IslandLastPlayedMs, LC),
        SC = void 0 === (BC = aC.baf2IslandItems) ? null : 0 === BC ? [`${cv}islandsItemsNone`] : 1 === BC ? [`${cv}islandsItemsOne`] : [`${cv}islandsItems`, {
          count: String(BC)
        }];
      var BC;
      const sC = function(CC) {
          return CC ? 1 === CC ? [`${cv}islandsWaitingOne`] : [`${cv}islandsWaiting`, {
            count: String(CC)
          }] : null
        }(aC.baf2IslandWaiting),
        ZC = aC.baf2IslandUnreadable,
        UC = aC.baf2IslandCoop,
        TC = dv(aC, bC, PC, cC, EC, AC),
        dC = (0, oC.useRef)(null);
      Ov(null !== QC, dC);
      const MC = () => {
          var CC;
          rC(null), null === (CC = dC.current) || void 0 === CC || CC.focus()
        },
        IC = (CC, DC) => {
          MC(), null !== CC && iC(CC, DC)
        },
        eC = (CC, DC) => nC(`${Qc}${CC}`, {
          time: iP(nC, DC)
        });
      return (0, RP.jsxs)("li", {
        ref: dC,
        tabIndex: -1,
        className: na()("Baf2IslandCard", {
          Active: uC,
          Pending: yC,
          Shared: void 0 !== UC
        }),
        children: [(0, RP.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, RP.jsx)("strong", {
            className: "Baf2IslandName",
            children: aC.baf2IslandName
          }), uC && (0, RP.jsx)("span", {
            className: "Baf2IslandBadge",
            children: nC(`${Qc}islandsOnThis`)
          }), UC && (0, RP.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: nC(`${Qc}islandsShared`)
          })]
        }), "member" === (null === UC || void 0 === UC ? void 0 : UC.baf2CoopRole) && (0, RP.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: sv(nC, `${Qc}islandsSharedBy`, {
            owner: UC.baf2CoopOwner
          })
        }), void 0 !== ZC && (0, RP.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: nC("newer" === ZC ? `${Qc}islandsUnreadable` : `${Qc}islandsDamaged`)
        }), "corrupt" === ZC && cC && (0, RP.jsx)("p", {
          className: "Baf2IslandStats",
          children: nC(`${Qc}islandsDamagedFull`)
        }), void 0 === ZC && (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)(fv, {
            tier: aC.baf2IslandTier,
            t: nC
          }), (0, RP.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, RP.jsx)("span", {
              children: 1 === aC.baf2IslandQuestsDone ? nC(`${Qc}islandsQuestsDoneOne`) : nC(`${Qc}islandsQuestsDone`, {
                count: String(aC.baf2IslandQuestsDone)
              })
            }), (0, RP.jsx)("span", {
              children: 1 === aC.baf2IslandMachines ? nC(`${Qc}islandsMachinesOne`) : nC(`${Qc}islandsMachines`, {
                count: String(aC.baf2IslandMachines)
              })
            }), SC && (0, RP.jsx)("span", {
              children: nC(SC[0], SC[1])
            }), sC && (0, RP.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: nC(sC[0], sC[1])
            }), jC && (0, RP.jsx)("span", {
              children: nC(jC[0], jC[1])
            })]
          })]
        }), UC && void 0 === UC.baf2CoopState && "people" !== QC && (0, RP.jsx)(Xc, {
          members: UC.baf2CoopMembers,
          t: nC
        }), null === QC && (0, RP.jsx)(Rc, {
          card: aC,
          answered: kC,
          nowMs: vC,
          t: nC
        }), TC.note && (0, RP.jsx)(Gv, {
          note: TC.note,
          className: na()({
            Unreachable: void 0 !== (null === UC || void 0 === UC ? void 0 : UC.baf2CoopState)
          }),
          t: nC
        }), "rename" === QC && (0, RP.jsx)(yc, {
          card: aC,
          canRename: "enabled" === TC.rename,
          done: IC,
          t: nC
        }), "delete" === QC && (0, RP.jsx)(ic, {
          card: aC,
          canDelete: "enabled" === TC.delete,
          done: CC => {
            IC(CC, UC ? "delete" : void 0)
          },
          t: nC
        }), "people" === QC && (0, RP.jsx)(Ec, {
          card: aC,
          view: TC,
          blocked: AC,
          maxIslands: KC,
          answered: kC,
          nowMs: vC,
          done: MC,
          openSocial: xC,
          t: nC
        }), "leave" === QC && (0, RP.jsx)(nc, {
          className: "Leave",
          text: sv(nC, `${Qc}islandsLeaveConfirm`, {
            island: aC.baf2IslandName,
            owner: null !== (DC = null === (lC = aC.baf2IslandCoop) || void 0 === lC ? void 0 : lC.baf2CoopOwner) && void 0 !== DC ? DC : ""
          }),
          ConfirmButton: yA.J,
          confirmLabel: nC(`${Qc}islandsLeaveYes`),
          canConfirm: "enabled" === TC.leave,
          send: () => rc(wC, aC),
          done: CC => {
            IC(CC, "leave"), null !== CC && uC && RC()
          },
          t: nC
        }), "unshare" === QC && (0, RP.jsx)(nc, {
          className: "Unshare",
          text: sv(nC, `${Qc}islandsStopSharingConfirm`, {
            island: aC.baf2IslandName
          }),
          ConfirmButton: yA.r,
          confirmLabel: nC(`${Qc}islandsStopSharing`),
          canConfirm: "enabled" === TC.unshare,
          send: () => wC.sendIslandEdit(`baf2coopunshare ${aC.baf2IslandId}`),
          done: CC => {
            IC(CC), null !== CC && RC()
          },
          t: nC
        }), null === QC && !yC && (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": aC.baf2IslandName,
          children: [wc(TC.switch) && (0, RP.jsx)(yA.r, {
            disabled: "enabled" !== TC.switch,
            onClick: XC,
            children: "tryAgain" === TC.switchLabel ? nC(`${Qc}islandsTryAgain`) : hC.switch > 0 ? eC("islandsSwitchIn", hC.switch) : nC(`${Qc}islandsSwitch`)
          }), wc(TC.rename) && (0, RP.jsx)(yA.f, {
            disabled: "enabled" !== TC.rename,
            onClick: () => {
              rC("rename")
            },
            children: nC(`${Qc}islandsRename`)
          }), wc(TC.people) && (0, RP.jsx)(yA.f, {
            disabled: "enabled" !== TC.people,
            onClick: () => {
              rC("people")
            },
            children: nC("players" === TC.peopleLabel ? `${Qc}islandsPlayersButton` : `${Qc}islandsInviteButton`)
          }), wc(TC.unshare) && (0, RP.jsx)(yA.f, {
            disabled: "enabled" !== TC.unshare,
            onClick: () => {
              rC("unshare")
            },
            children: nC(`${Qc}islandsStopSharing`)
          }), wc(TC.dismiss) && (0, RP.jsx)(yA.f, {
            disabled: "enabled" !== TC.dismiss,
            onClick: () => {
              iC(rc(wC, aC), "dismiss"), uC && RC()
            },
            children: nC(`${Qc}islandsDismiss`)
          }), wc(TC.leave) && (0, RP.jsx)(yA.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== TC.leave,
            onClick: () => {
              rC("leave")
            },
            children: uC && hC.switch > 0 ? eC("islandsLeaveIn", hC.switch) : nC(`${Qc}islandsLeave`)
          }), wc(TC.delete) && (0, RP.jsx)(yA.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== TC.delete,
            onClick: () => {
              rC("delete")
            },
            children: hC.change > 0 && TC.deleteWaits ? eC("islandsDeleteIn", hC.change) : nC(`${Qc}islandsDelete`)
          })]
        })]
      })
    }
    const jc = "buildAFactory2Game:";

    function Sc(CC) {
      let {
        invite: DC,
        actions: lC,
        full: aC,
        maxIslands: PC,
        waitSeconds: AC,
        focus: KC,
        focused: LC,
        join: vC,
        decline: bC,
        t: cC
      } = CC;
      const [hC, kC] = (0, oC.useState)(!1), QC = (0, oC.useRef)(null);
      Ov(hC, QC), (0, oC.useEffect)((() => {
        var CC;
        KC && (kC(!0), null === (CC = QC.current) || void 0 === CC || CC.focus(), LC())
      }), [KC, LC]);
      const rC = function(CC, DC, lC, oC, aC) {
          return lC ? {
            join: !1,
            note: {
              key: `${cv}islandsJoinTooMany`,
              params: {
                max: String(oC)
              }
            }
          } : CC.baf2InvitePlayers >= aC ? {
            join: !1,
            note: {
              key: `${cv}islandsJoinFull`
            }
          } : {
            join: DC.switch,
            note: null
          }
        }(DC, lC, aC, PC, 10),
        yC = DC.baf2InviteIsland,
        iC = DC.baf2InvitePlayers,
        XC = () => {
          var CC;
          kC(!1), null === (CC = QC.current) || void 0 === CC || CC.focus()
        },
        RC = AC > 0 && null === rC.note ? cC(`${jc}islandsJoinIn`, {
          time: iP(cC, AC)
        }) : cC(`${jc}islandsJoin`);
      return (0, RP.jsxs)("li", {
        ref: QC,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...hC ? Fv(XC) : {},
        children: [(0, RP.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, RP.jsx)("strong", {
            className: "Baf2IslandName",
            children: yC
          })
        }), (0, RP.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: sv(cC, `${jc}islandsInvitedBy`, {
            owner: DC.baf2InviteOwner
          })
        }), (0, RP.jsx)(fv, {
          tier: DC.baf2InviteTier,
          t: cC
        }), (0, RP.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, RP.jsx)("span", {
            children: 1 === iC ? cC(`${jc}islandsPlayersCountOne`) : cC(`${jc}islandsPlayersCount`, {
              count: String(iC)
            })
          })
        }), rC.note && (0, RP.jsx)(Gv, {
          note: rC.note,
          t: cC
        }), hC && (0, RP.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: sv(cC, `${jc}islandsJoinConfirm`, {
            island: yC
          })
        }), !hC && (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": yC,
          children: [(0, RP.jsx)(yA.r, {
            disabled: !rC.join,
            onClick: () => {
              var CC;
              kC(!0), null === (CC = QC.current) || void 0 === CC || CC.focus()
            },
            children: RC
          }), (0, RP.jsx)(yA.f, {
            onClick: bC,
            children: cC(`${jc}islandsDecline`)
          })]
        }), hC && (0, RP.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, RP.jsx)(yA.r, {
            disabled: !rC.join,
            onClick: vC,
            children: cC(`${jc}islandsJoinYes`)
          }), (0, RP.jsx)(yA.f, {
            onClick: XC,
            children: cC(`${jc}islandsCancel`)
          })]
        })]
      })
    }

    function Bc(CC) {
      let {
        invites: DC,
        actions: lC,
        full: oC,
        maxIslands: aC,
        waitSeconds: PC,
        focus: AC,
        focused: KC,
        leave: LC,
        declined: vC,
        t: bC
      } = CC;
      const cC = IA();
      return (0, RP.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, RP.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: bC(`${jc}islandsInvitesTitle`)
        }), (0, RP.jsx)("ul", {
          className: "Baf2IslandCards",
          children: DC.map((CC => {
            const DC = CC.baf2InviteId;
            return (0, RP.jsx)(Sc, {
              invite: CC,
              actions: lC,
              full: oC,
              maxIslands: aC,
              waitSeconds: PC,
              focus: AC === DC,
              focused: KC,
              join: () => {
                cC.send(`baf2coopaccept ${DC}`), LC()
              },
              decline: () => {
                cC.send(`baf2coopdecline ${DC}`), vC(DC)
              },
              t: bC
            }, DC)
          }))
        })]
      })
    }
    const sc = "buildAFactory2Game:";

    function Zc(CC) {
      let {
        cards: DC,
        activeName: lC,
        canStart: aC,
        waitSeconds: PC,
        leave: AC,
        t: KC
      } = CC;
      const LC = IA(),
        [vC, bC] = (0, oC.useState)(!1),
        [cC, hC] = (0, oC.useState)(""),
        kC = (0, oC.useRef)(null);
      Ov(vC, kC), (0, oC.useEffect)((() => {
        var CC;
        vC && (null === (CC = kC.current) || void 0 === CC || CC.focus())
      }), [vC]);
      const QC = iv(DC),
        rC = rv(cC),
        yC = yv(rC),
        iC = () => {
          aC && !yC && (LC.send("" === rC || rC === QC ? gC : `${gC} ${rC}`), AC())
        },
        XC = () => {
          var CC;
          bC(!1), null === (CC = kC.current) || void 0 === CC || CC.focus()
        };
      return (0, RP.jsxs)("li", {
        ref: kC,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...vC ? Fv(XC) : {},
        children: [(0, RP.jsx)("strong", {
          className: "Baf2IslandName",
          children: KC(`${sc}islandsNewTitle`)
        }), !vC && (0, RP.jsx)("p", {
          className: "Baf2IslandStats",
          children: KC(`${sc}islandsNewNote`)
        }), vC && (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: sv(KC, `${sc}islandsNewConfirm`, {
              name: lC
            })
          }), (0, RP.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [KC(`${sc}islandsNewNameLabel`), (0, RP.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: cC,
              placeholder: QC,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Jv,
              onChange: CC => {
                hC(CC.target.value)
              },
              ...tv(iC, XC)
            })]
          }), yC && (0, RP.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: KC(`${sc}islandsNameReserved`)
          })]
        }), (0, RP.jsxs)("div", {
          className: na()("Baf2IslandButtons", {
            Stacked: vC
          }),
          children: [(0, RP.jsx)(yA.r, {
            disabled: !aC || vC && yC,
            onClick: () => {
              if (!vC) return hC(QC), void bC(!0);
              iC()
            },
            children: PC > 0 ? KC(`${sc}islandsNewIn`, {
              time: iP(KC, PC)
            }) : KC(vC ? `${sc}islandsNewConfirmButton` : `${sc}islandsNew`)
          }), vC && (0, RP.jsx)(yA.f, {
            onClick: XC,
            children: KC(`${sc}islandsCancel`)
          })]
        })]
      })
    }

    function Uc(CC) {
      var DC, lC;
      let {
        message: aC,
        arrivedAtMs: PC,
        close: AC,
        leave: KC,
        openSocial: LC
      } = CC;
      const vC = IA(),
        {
          t: bC
        } = (0, Sa.E)(),
        cC = mv(1e3),
        [hC, kC] = (0, oC.useState)(null),
        [QC, rC] = (0, oC.useState)(new Map),
        [yC, iC] = (0, oC.useState)(new Set),
        XC = aC.baf2IslandCards,
        RC = function(CC, DC, lC, oC) {
          return (null !== CC && void 0 !== CC ? CC : []).filter((CC => DC + CC.baf2InviteLeftMs > lC && !oC.has(CC.baf2InviteId)))
        }(aC.baf2IslandsInvites, PC, cC, yC),
        EC = RC.map((CC => CC.baf2InviteId)).join(" "),
        xC = (0, oC.useRef)(null),
        nC = Vv(xC);
      Hv(), (0, oC.useEffect)((() => {
        var CC, DC;
        null !== (CC = xC.current) && void 0 !== CC && CC.contains(document.activeElement) || (null === (DC = xC.current) || void 0 === DC || DC.focus())
      }), [aC, EC]), (0, oC.useEffect)((() => {
        rC((CC => function(CC, DC, lC, oC) {
          const aC = new Map;
          for (const PC of DC) {
            const DC = CC.get(PC.baf2IslandId);
            DC && (void 0 !== DC.untilGone || oC < DC.answer) && uv(DC, PC, lC) && aC.set(PC.baf2IslandId, DC)
          }
          return aC.size === CC.size ? CC : aC
        }(CC, aC.baf2IslandCards, Date.now(), aC.baf2IslandsAnswered)))
      }), [aC]);
      const wC = Qv(PC, aC.baf2IslandsWaitMs, cC),
        uC = aC.baf2IslandsBlocked,
        jC = xv(uC, wC),
        SC = function(CC, DC) {
          const lC = xv(CC, 0);
          return {
            switch: lC.switch ? DC : 0,
            change: lC.change ? DC : 0
          }
        }(uC, wC),
        BC = XC.length >= aC.baf2IslandsMax,
        sC = XC.length > 0,
        ZC = function(CC, DC, lC) {
          return CC + Math.max(0, lC - DC)
        }(aC.baf2IslandsNowMs, PC, cC),
        UC = null !== (DC = null === (lC = XC.find((CC => CC.baf2IslandActive))) || void 0 === lC ? void 0 : lC.baf2IslandName) && void 0 !== DC ? DC : "",
        TC = function(CC) {
          const DC = CC.filter(Tv).length;
          return DC <= 1 && DC < CC.length
        }(XC),
        dC = !0 === aC.baf2IslandsCoop,
        MC = function(CC, DC) {
          const lC = CC.find((CC => CC.baf2IslandActive)),
            oC = null === lC || void 0 === lC ? void 0 : lC.baf2IslandCoop;
          return lC && "member" === (null === oC || void 0 === oC ? void 0 : oC.baf2CoopRole) ? {
            key: `${cv}islandsKeepOwnMember`,
            names: {
              owner: oC.baf2CoopOwner,
              island: lC.baf2IslandName
            }
          } : {
            key: DC ? `${cv}islandsKeepOwn` : `${cv}islandsKeepOwnSolo`
          }
        }(XC, dC),
        [IC, eC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        void 0 !== aC.baf2IslandsFocusInvite && eC(aC.baf2IslandsFocusInvite)
      }), [aC]);
      const qC = (0, oC.useCallback)((() => {
          eC(null)
        }), []),
        tC = hC ? XC.find((CC => CC.baf2IslandId === hC.id)) : void 0,
        FC = hC && tC && "hidden" !== dv(tC, jC, TC, BC, dC, uC)[hC.mode] ? hC : null;
      return (0, RP.jsx)(rA.e, {
        close: AC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, RP.jsxs)("section", {
          ref: xC,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: nC ? {
            marginTop: `${nC.marginTop}px`,
            maxHeight: `${nC.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: bC(`${sc}islandsTitle`)
              }), sC && (0, RP.jsx)("p", {
                children: bC(`${sc}islandsSubtitle`, {
                  count: String(XC.length),
                  max: String(aC.baf2IslandsMax)
                })
              })]
            }), (0, RP.jsx)(yA.i, {
              ariaLabel: bC(`${sc}islandsClose`),
              onClick: AC
            })]
          }), (0, RP.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== uC && (0, RP.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: sv(bC, Xv(uC, Rv(XC)), {
                island: UC
              })
            }), sC && RC.length > 0 && (0, RP.jsx)(Bc, {
              invites: RC,
              actions: jC,
              full: BC,
              maxIslands: aC.baf2IslandsMax,
              waitSeconds: SC.switch,
              focus: IC,
              focused: qC,
              leave: KC,
              declined: CC => {
                iC((DC => new Set(DC).add(CC)))
              },
              t: bC
            }), sC && (0, RP.jsxs)(RP.Fragment, {
              children: [BC && (0, RP.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: bC(`${sc}islandsFull`, {
                  max: String(aC.baf2IslandsMax)
                })
              }), (0, RP.jsx)("p", {
                className: "Baf2IslandsNote",
                children: sv(bC, MC.key, MC.names)
              }), (0, RP.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [XC.map((CC => {
                  const DC = CC.baf2IslandId;
                  return (0, RP.jsx)(uc, {
                    card: CC,
                    keepOwn: TC,
                    coopOn: dC,
                    openSocial: LC,
                    blocked: uC,
                    maxIslands: aC.baf2IslandsMax,
                    serverNowMs: ZC,
                    nowMs: cC,
                    actions: jC,
                    full: BC,
                    waits: SC,
                    answered: aC.baf2IslandsAnswered,
                    mode: (null === FC || void 0 === FC ? void 0 : FC.id) === DC ? FC.mode : null,
                    setMode: CC => {
                      kC(null === CC ? null : {
                        id: DC,
                        mode: CC
                      })
                    },
                    pending: uv(QC.get(DC), CC, cC),
                    onSent: (lC, oC) => {
                      rC((aC => {
                        const PC = {
                          atMs: Date.now(),
                          from: CC.baf2IslandName,
                          answer: lC
                        };
                        return new Map(aC).set(DC, oC ? {
                          ...PC,
                          untilGone: oC
                        } : PC)
                      }))
                    },
                    leave: KC,
                    switchTo: () => {
                      vC.send(`baf2islandswitch ${DC}`), KC()
                    },
                    t: bC
                  }, DC)
                })), !BC && (0, RP.jsx)(Zc, {
                  cards: XC,
                  activeName: UC,
                  canStart: jC.change,
                  waitSeconds: SC.change,
                  leave: KC,
                  t: bC
                })]
              })]
            })]
          })]
        })
      })
    }
    var Tc = lC(4426);
    const dc = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        ul: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Mc = Object.keys(dc),
      Ic = new Set([...Object.keys(gD), ...[...MD.Press.recipes, ...MD["Wire Mill"].recipes].map((CC => CC.output))]),
      ec = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      qc = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      tc = / Bar$|Alloy$/,
      Fc = /Porkchop|Beef|Mutton|Venison|Steak/,
      Jc = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Oc = (0, oC.memo)((function(CC) {
      let {
        item: DC,
        name: lC,
        amount: oC,
        selected: aC,
        small: PC,
        onPick: AC
      } = CC;
      return (0, RP.jsxs)("button", {
        type: "button",
        className: na()("Baf2TermTile", {
          On: aC,
          Small: PC
        }),
        "aria-label": `${lC}: ${oC}`,
        "aria-pressed": aC,
        onClick: () => {
          AC(DC)
        },
        children: [(0, RP.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2TermCount",
          children: rP(oC, 1e4)
        }), !PC && (0, RP.jsx)("span", {
          className: "Baf2TermName",
          children: lC
        })]
      })
    }));

    function Vc(CC) {
      let {
        store: DC,
        close: lC,
        send: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), {
        isTouchScreen: AC
      } = (0, Ra.n)(["isTouchScreen"]);
      ! function(CC) {
        const [DC, lC] = (0, oC.useState)(CC.version);
        (0, oC.useEffect)((() => (lC(CC.version), CC.subscribe((() => {
          lC(CC.version)
        })))), [CC])
      }(DC);
      const [KC, LC] = (0, oC.useState)("all"), [vC, bC] = (0, oC.useState)(!1), [cC, hC] = (0, oC.useState)(""), [kC, QC] = (0, oC.useState)(""), [rC, yC] = (0, oC.useState)(null), [iC, XC] = (0, oC.useState)(!1), [RC, EC, xC] = function() {
        const CC = (0, oC.useRef)(null),
          [DC, lC] = (0, oC.useState)(!1),
          aC = () => {
            const DC = CC.current;
            lC(null !== DC && DC.scrollLeft + DC.clientWidth < DC.scrollWidth - 1)
          };
        return (0, oC.useEffect)(aC), (0, oC.useEffect)((() => {
          const DC = CC.current;
          if (!DC) return;
          const lC = new ResizeObserver(aC);
          return lC.observe(DC), () => {
            lC.disconnect()
          }
        }), []), [CC, DC, aC]
      }(), nC = (0, oC.useMemo)((() => new Map), [PC]), wC = CC => {
        let DC = nC.get(CC);
        return void 0 === DC && (DC = function(CC, DC) {
          const lC = /^(.+) \((.+)\)$/.exec(CC);
          return lC ? DC(lC[2], lC[1]) : CC
        }((0, CP.h)(PC, CC), ((CC, DC) => PC("buildAFactory2Game:terminalTileKind", {
          kind: CC,
          base: DC
        }))), nC.set(CC, DC)), DC
      }, uC = DC.isReadOnly(), jC = iC && !uC, SC = DC.recent(), BC = DC.items(), sC = kC.trim().toLowerCase(), ZC = jC ? DC.heldItems(rC) : ("recent" === KC ? SC : BC).filter((CC => {
        const DC = wC(CC);
        return ("all" === KC || "recent" === KC || function(CC) {
          return LP(CC) ? "farm" : ec.test(CC) ? "nuclear" : tc.test(CC) ? "bars" : Fc.test(CC) ? "farm" : qc.test(CC) ? "ul" : Ic.has(CC) ? "parts" : Jc.test(CC) ? "farm" : "other"
        }(CC) === KC) && ("" === sC || DC.toLowerCase().includes(sC)) && ("" === cC || DC.toUpperCase().startsWith(cC))
      })), UC = new Set(BC.map((CC => wC(CC).charAt(0).toUpperCase()))), TC = CC => jC ? DC.heldAmount(CC) : DC.amount(CC), dC = !jC && "recent" !== KC && SC.length > 0, MC = function(CC, DC) {
        return null !== CC && DC.includes(CC) ? CC : null
      }(rC, dC ? [...ZC, ...SC] : ZC), IC = null === MC ? 0 : DC.amount(MC), eC = null === MC ? 0 : TC(MC), qC = (0, oC.useCallback)((CC => {
        yC((DC => DC === CC ? null : CC))
      }), []), tC = CC => eC > 0 || jC && null === MC && "fill" === CC && ZC.length > 0, FC = jC ? [
        ["one", PC("buildAFactory2Game:terminalStoreOne")],
        ["stack", PC("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", PC(null === MC ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", PC("buildAFactory2Game:terminalTakeOne")],
        ["stack", PC("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", PC("buildAFactory2Game:terminalFill")]
      ], JC = jC ? PC("buildAFactory2Game:terminalStoreEmpty") : "" !== cC ? PC("buildAFactory2Game:terminalEmptyLetter", {
        letter: cC
      }) : "" !== sC ? PC("buildAFactory2Game:terminalEmptySearch", {
        query: kC
      }) : PC("buildAFactory2Game:terminalEmpty");
      return (0, RP.jsx)(rA.e, {
        close: lC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              children: [(0, RP.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: PC(DC.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, RP.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, RP.jsx)("span", {
                  className: na()({
                    Off: jC
                  }),
                  children: PC("buildAFactory2Game:terminalSubtitle", {
                    count: String(DC.siloCount())
                  })
                }), !uC && (0, RP.jsx)("span", {
                  className: na()({
                    Off: !jC
                  }),
                  children: PC("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !uC && (0, RP.jsx)(Tc.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: PC("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: PC("buildAFactory2Game:terminalModeStore")
              }],
              value: jC ? "store" : "take",
              onChange: CC => {
                XC("store" === CC), yC(null)
              },
              ariaLabel: PC("buildAFactory2Game:terminalModes")
            }), (0, RP.jsx)(yA.i, {
              onClick: lC
            })]
          }), (0, RP.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, RP.jsxs)("div", {
              className: na()("Baf2TermTools", {
                Hidden: jC
              }),
              children: [(0, RP.jsx)("div", {
                ref: RC,
                className: na()("Baf2TermChips", {
                  MoreRight: EC
                }),
                onScroll: xC,
                children: vC ? (0, RP.jsxs)(RP.Fragment, {
                  children: [(0, RP.jsx)("button", {
                    type: "button",
                    "aria-label": PC("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      bC(!1), hC("")
                    },
                    children: "\u2190"
                  }), [...UC].sort().map((CC => (0, RP.jsx)("button", {
                    type: "button",
                    className: na()({
                      On: cC === CC
                    }),
                    onClick: () => {
                      hC(cC === CC ? "" : CC)
                    },
                    children: CC
                  }, CC)))]
                }) : (0, RP.jsxs)(RP.Fragment, {
                  children: [(0, RP.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      bC(!0)
                    },
                    children: PC("buildAFactory2Game:terminalLetters")
                  }), Mc.map((CC => (0, RP.jsx)("button", {
                    type: "button",
                    className: na()({
                      On: KC === CC
                    }),
                    onClick: () => {
                      LC(CC)
                    },
                    children: PC(dc[CC])
                  }, CC)))]
                })
              }), !AC && (0, RP.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: kC,
                placeholder: PC("buildAFactory2Game:terminalSearch"),
                "aria-label": PC("buildAFactory2Game:terminalSearch"),
                onChange: CC => {
                  QC(CC.target.value)
                },
                onKeyDown: CC => {
                  CC.stopPropagation()
                }
              }), (0, RP.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": PC("buildAFactory2Game:terminalResort"),
                title: PC("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  DC.resort()
                },
                children: "\u21c5"
              })]
            }), dC && (0, RP.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, RP.jsx)("span", {
                children: PC(dc.recent)
              }), SC.map((CC => (0, RP.jsx)(Oc, {
                item: CC,
                name: wC(CC),
                amount: DC.amount(CC),
                selected: MC === CC,
                small: !0,
                onPick: qC
              }, CC)))]
            }), (0, RP.jsx)("div", {
              className: "Baf2TermTiles",
              children: ZC.length > 0 ? ZC.map((CC => (0, RP.jsx)(Oc, {
                item: CC,
                name: wC(CC),
                amount: TC(CC),
                selected: MC === CC,
                onPick: qC
              }, CC))) : (0, RP.jsx)("p", {
                className: "Baf2TermEmpty",
                children: JC
              })
            }), (0, RP.jsxs)("div", {
              className: na()("Baf2TermActions", {
                Hidden: jC && 0 === ZC.length
              }),
              children: [(0, RP.jsx)("span", {
                className: "Baf2TermPicked",
                children: uC ? (0, RP.jsxs)(RP.Fragment, {
                  children: [null !== MC && IC > 0 ? wC(MC) : PC("buildAFactory2Game:terminalVisiting"), (0, RP.jsx)("small", {
                    children: PC("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== MC ? (0, RP.jsxs)(RP.Fragment, {
                  children: [wC(MC), (0, RP.jsx)("small", {
                    children: PC("buildAFactory2Game:terminalStored", {
                      amount: IC.toLocaleString()
                    })
                  })]
                }) : PC(jC ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !uC && FC.map((CC => {
                let [lC, oC] = CC;
                const PC = "fill" === lC ? yA.k : yA.f;
                return (0, RP.jsx)(PC, {
                  className: "Baf2TermTake",
                  disabled: !tC(lC),
                  onClick: () => {
                    (CC => {
                      tC(CC) && aC(null === MC ? DC.putAll() : jC ? DC.put(CC, MC) : DC.take(CC, MC))
                    })(lC)
                  },
                  children: oC
                }, lC)
              }))]
            })]
          })]
        })
      })
    }

    function Hc(CC) {
      let {
        kind: DC,
        icon: lC,
        label: oC,
        number: aC,
        preview: PC,
        note: AC,
        tone: KC = null,
        share: LC,
        onExplain: vC
      } = CC;
      return (0, RP.jsxs)("button", {
        type: "button",
        className: na()("NxLane", DC, {
          Warn: "warn" === KC,
          Danger: "danger" === KC
        }),
        onClick: vC,
        children: [(0, RP.jsxs)("span", {
          className: "NxLaneHead",
          children: [lC, (0, RP.jsx)("span", {
            className: "NxLaneLabel",
            children: oC
          })]
        }), (0, RP.jsxs)("span", {
          className: "NxLaneNum",
          children: [aC, PC && (0, RP.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", PC]
          })]
        }), (0, RP.jsx)("span", {
          className: "NxLaneNote",
          children: AC
        }), void 0 !== LC && (0, RP.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, LC)) + "%"
          }
        })]
      })
    }

    function Wc(CC) {
      let {
        kind: DC,
        step: lC,
        short: oC,
        planned: aC
      } = CC;
      return (0, RP.jsx)("i", {
        className: na()("NxPipe", DC, `Step${lC}`, {
          Short: oC,
          Planned: aC
        }),
        "aria-hidden": "true"
      })
    }

    function mc(CC) {
      let {
        max: DC,
        bands: lC,
        ticks: oC,
        now: aC,
        settle: PC,
        settleTone: AC,
        onExplain: KC
      } = CC;
      const LC = CC => Math.max(0, Math.min(DC, CC)) / DC * 100 + "%";
      let vC = 0;
      return (0, RP.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: KC,
        children: [(0, RP.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [lC.map((CC => {
            const DC = {
              bottom: LC(vC),
              height: `calc(${LC(CC.upTo)} - ${LC(vC)})`
            };
            return vC = CC.upTo, (0, RP.jsx)("i", {
              className: na()("NxGaugeBand", CC.kind),
              style: DC
            }, CC.kind)
          })), null !== aC && (0, RP.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: LC(aC)
            }
          }), void 0 !== PC && null !== PC && (0, RP.jsx)("i", {
            className: na()("NxGaugeSettle", {
              Bad: "bad" === AC
            }),
            style: {
              bottom: LC(PC)
            }
          })]
        }), (0, RP.jsx)("span", {
          className: "NxGaugeTicks",
          children: oC.map((CC => (0, RP.jsx)("small", {
            style: {
              bottom: LC(CC)
            },
            children: CC
          }, CC)))
        })]
      })
    }

    function fc(CC) {
      const [DC, lC] = (0, oC.useState)(null), [aC, PC] = (0, oC.useState)((() => {
        try {
          return null === window.localStorage.getItem(CC)
        } catch {
          return !1
        }
      })), AC = (0, oC.useRef)(null);
      (0, oC.useEffect)((() => () => {
        null !== AC.current && clearTimeout(AC.current)
      }), []);
      const KC = (0, oC.useCallback)((DC => {
          lC(DC), PC(!1);
          try {
            window.localStorage.setItem(CC, "1")
          } catch {}
          null !== AC.current && clearTimeout(AC.current), AC.current = setTimeout((() => {
            AC.current = null, lC(null)
          }), 5e3)
        }), [CC]),
        LC = (0, oC.useCallback)(((DC, lC) => {
          const oC = `${CC}:${DC}`;
          try {
            if (null !== window.localStorage.getItem(oC)) return;
            window.localStorage.setItem(oC, "1")
          } catch {
            return
          }
          KC(lC)
        }), [KC, CC]);
      return {
        explained: DC,
        hinting: aC,
        explain: KC,
        explainOnce: LC
      }
    }

    function Gc(CC) {
      let {
        text: DC,
        tone: lC,
        explained: oC
      } = CC;
      return (0, RP.jsxs)("p", {
        className: na()("NxStatus", null === oC ? lC : "Explain"),
        "aria-live": "polite",
        children: [null !== oC && (0, RP.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== oC && void 0 !== oC ? oC : DC]
      })
    }
    const gc = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function zc(CC, DC) {
      const lC = Number(CC[DC]);
      return 1 === lC || 2 === lC || 3 === lC ? lC : 0
    }

    function Yc(CC) {
      return !!yL("reactor", CC.baf2RxNeed) || void 0 !== CC.baf2RxLayout && CC.baf2RxNeed.some((CC => {
        let [DC, lC] = CC;
        return lC > 0 && gc.includes(DC)
      }))
    }
    const Nc = "buildAFactory2Game:";

    function pc(CC) {
      let {
        status: DC,
        store: lC,
        busy: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)();
      return function(CC) {
        return 0 !== (CC.baf2RxFlags & rD) && (!CC.baf2RxFormed || void 0 !== CC.baf2RxLayout)
      }(DC) ? (0, RP.jsx)(yA.k, {
        disabled: !Yc(DC) || oC,
        onClick: () => {
          lC.tap("fill", (() => {
            lC.send("fill")
          }))
        },
        children: aC(void 0 !== DC.baf2RxLayout ? `${Nc}rxFillLayout` : `${Nc}rxFill`)
      }) : null
    }

    function Ch(CC) {
      let {
        status: DC,
        store: lC,
        readOnly: aC,
        bare: PC = !1
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), KC = DC.baf2RxLayout, [LC, vC, bC] = DC.baf2RxDims, cC = (0, oC.useMemo)((() => {
        if (void 0 === KC) return 0;
        const CC = Uint8Array.from(KC, ((CC, DC) => zc(KC, DC)));
        return GK([LC - 2, vC - 2, bC - 2], CC).max
      }), [KC, LC, vC, bC]);
      return void 0 === KC ? null : (0, RP.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!PC && (0, RP.jsx)("span", {
          className: "Baf2RxHint",
          children: AC(`${Nc}rxLayoutLine`, {
            amount: wL(cC)
          })
        }), !aC && (0, RP.jsx)(yA.f, {
          onClick: () => {
            lC.send("layout", 0)
          },
          children: AC(`${Nc}rxLayoutHide`)
        })]
      })
    }
    const Dh = "buildAFactory2Game:",
      lh = {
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

    function oh(CC) {
      let {
        id: DC,
        title: lC,
        body: oC,
        bodyParams: aC,
        yes: PC,
        cancel: AC,
        confirm: KC
      } = CC;
      const {
        t: LC
      } = (0, Sa.E)();
      return (0, RP.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": DC,
        children: [(0, RP.jsx)("h3", {
          id: DC,
          children: LC(lC)
        }), (0, RP.jsx)("p", {
          children: LC(oC, aC)
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, RP.jsx)(yA.h, {
            onClick: AC,
            children: LC(`${Dh}rxCancel`)
          }), (0, RP.jsx)(yA.J, {
            onClick: KC,
            children: LC(PC)
          })]
        })]
      })
    }

    function ah(CC) {
      const [DC, lC] = (0, oC.useState)((() => CC.get()));
      return (0, oC.useEffect)((() => (lC(CC.get()), CC.subscribe((() => {
        lC(CC.get())
      })))), [CC]), DC
    }

    function Ph(CC) {
      let {
        kind: DC,
        cap: lC,
        busy: aC = !1,
        whyNot: PC = null,
        apart: AC
      } = CC;
      const {
        t: KC
      } = (0, Sa.E)(), [LC, vC] = (0, oC.useState)(!1), bC = null !== PC, cC = (0, oC.useRef)(null);
      if ((0, oC.useEffect)((() => {
          bC && vC(!1)
        }), [bC]), (0, oC.useLayoutEffect)((() => {
          var CC;
          const DC = null === (CC = cC.current) || void 0 === CC ? void 0 : CC.firstElementChild;
          bC ? null === DC || void 0 === DC || DC.setAttribute("aria-disabled", "true") : aC || null === DC || void 0 === DC || DC.removeAttribute("aria-disabled")
        })), !LC || bC) return (0, RP.jsx)("span", {
        ref: cC,
        className: "Baf2RxApartWrap",
        children: (0, RP.jsx)(yA.h, {
          disabled: aC,
          className: na()({
            Baf2RxNotYet: bC
          }),
          onClick: () => {
            PC ? PC() : vC(!0)
          },
          children: KC(`${Dh}rxApart`)
        })
      });
      const hC = "battery" === DC,
        kC = void 0 === lC ? `${Dh}batApartConfirmBodyPlan` : `${Dh}batApartConfirmBody`;
      return (0, RP.jsx)(oh, {
        id: `baf2ApartTitle_${DC}`,
        title: hC ? `${Dh}batApartConfirmTitle` : `${Dh}rxApartConfirmTitle`,
        body: hC ? kC : `${Dh}rxApartConfirmBody`,
        bodyParams: void 0 === lC ? void 0 : {
          cap: lC
        },
        yes: `${Dh}rxApart`,
        cancel: () => {
          vC(!1)
        },
        confirm: () => {
          vC(!1), AC()
        }
      })
    }

    function Ah(CC) {
      let {
        mood: DC,
        big: lC
      } = CC;
      const oC = lh[DC],
        aC = [];
      return oC.rows.forEach(((CC, DC) => {
        for (let lC = 0; lC < CC.length; lC++) "." !== CC[lC] && aC.push((0, RP.jsx)("rect", {
          x: lC + 1,
          y: DC + 1,
          width: 1,
          height: 1,
          fill: "w" === CC[lC] ? "#8fd3ff" : oC.colour
        }, `${lC},${DC}`))
      })), (0, RP.jsxs)("svg", {
        className: na()("Baf2RxFace", {
          Big: lC,
          Alarm: "alarm" === DC
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, RP.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, RP.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), aC]
      })
    }

    function Kh(CC) {
      return QP(CC, "+").replace("+", "")
    }

    function Lh(CC) {
      let {
        kind: DC,
        dims: lC,
        cap: oC,
        disabled: aC,
        compact: PC,
        resize: AC
      } = CC;
      const {
        t: KC
      } = (0, Sa.E)(), {
        min: LC,
        max: vC
      } = Fl(DC), bC = Math.min(oC, vC), cC = [`${Dh}rxWide`, `${Dh}rxTall`, `${Dh}rxDeep`], hC = {
        w: String(lC[0]),
        h: String(lC[1]),
        d: String(lC[2]),
        blocks: String(nL(DC, lC))
      };
      return (0, RP.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, RP.jsx)("div", {
          className: "Baf2RxSteppers",
          children: lC.map(((CC, DC) => {
            const PC = oC => {
                const aC = [lC[0], lC[1], lC[2]];
                aC[DC] = CC + oC, AC(aC)
              },
              hC = CC >= bC;
            return (0, RP.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, RP.jsx)("button", {
                type: "button",
                "aria-label": KC(`${Dh}rxSmaller`),
                disabled: aC || CC <= LC,
                onClick: () => {
                  PC(-1)
                },
                children: "\u2212"
              }), (0, RP.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [CC, (0, RP.jsx)("small", {
                  children: KC(cC[DC])
                })]
              }), (0, RP.jsx)("button", {
                type: "button",
                "aria-label": KC(`${Dh}rxBigger`),
                disabled: aC || hC,
                onClick: () => {
                  PC(1)
                },
                children: hC && oC < vC ? "\ud83d\udd12" : "+"
              })]
            }, cC[DC])
          }))
        }), !PC && (0, RP.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === DC ? KC(`${Dh}rxSizeLine`, {
            ...hC,
            water: String(xL(lC))
          }) : KC(`${Dh}batSizeLine`, hC)
        })]
      })
    }

    function vh(CC) {
      let {
        on: DC,
        label: lC,
        disabled: oC,
        locked: aC,
        pending: PC,
        toggle: AC
      } = CC;
      return (0, RP.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": DC,
        disabled: oC,
        "aria-disabled": aC || void 0,
        className: na()("Baf2RxSwitch", {
          On: DC,
          Locked: aC,
          Pending: PC
        }),
        onClick: AC,
        children: [(0, RP.jsx)("span", {
          className: "Baf2RxKnob"
        }), lC]
      })
    }
    const bh = "buildAFactory2Game:",
      ch = .95;

    function hh(CC, DC) {
      return 0 !== (CC.baf2RxFlags & DC)
    }

    function kh(CC) {
      return "cryo" === CC ? NC.n : NC.o
    }

    function Qh(CC) {
      var DC, lC, oC, aC, PC, AC, KC, LC, vC;
      return CC.baf2RxCryo ? {
        Bk: "cryo",
        usePerS: null !== (aC = CC.baf2RxCryoUse) && void 0 !== aC ? aC : 0,
        needPerS: null !== (PC = CC.baf2RxCryoNeed) && void 0 !== PC ? PC : 0,
        inPerS: null !== (AC = CC.baf2RxCryoIn) && void 0 !== AC ? AC : 0,
        stored: null !== (KC = CC.baf2RxCryoStored) && void 0 !== KC ? KC : 0,
        makersShort: null !== (LC = CC.baf2RxMixersShort) && void 0 !== LC ? LC : 0,
        waterBeside: null !== (vC = CC.baf2RxWaterUse) && void 0 !== vC ? vC : 0,
        pct: CC.baf2RxWater
      } : {
        Bk: "water",
        usePerS: null !== (DC = CC.baf2RxWaterUse) && void 0 !== DC ? DC : 0,
        needPerS: null !== (lC = CC.baf2RxWaterNeed) && void 0 !== lC ? lC : 0,
        inPerS: CC.baf2RxWaterIn,
        stored: CC.baf2RxWaterStored,
        makersShort: null !== (oC = CC.baf2RxCondensersShort) && void 0 !== oC ? oC : 0,
        waterBeside: 0,
        pct: CC.baf2RxWater
      }
    }

    function rh(CC) {
      const DC = "running" === CC.baf2RxState || "idle" === CC.baf2RxState;
      return CC.baf2RxFormed && CC.baf2RxTarget !== CC.baf2RxThrottle && DC ? yh(CC, CC.baf2RxTarget) : null
    }

    function yh(CC, DC) {
      const [lC, oC, aC, , , , PC, , AC] = CC.baf2RxStats, KC = hh(CC, kD), LC = Qh(CC), vC = LC.pct / 100, {
        gen: bC,
        out: cC,
        load: hC
      } = function(CC, DC, lC, oC) {
        const aC = lC ? JK : 1,
          PC = Math.min(CC.fuelHeat * aC * Math.max(0, Math.min(1, DC)), CC.size * aC);
        return {
          gen: PC,
          out: PC,
          load: PL(PC, CC.cooling, oC)
        }
      }({
        fuelHeat: lC,
        cooling: oC,
        size: aC
      }, DC / 100, KC, vC), kC = KL(PC || fK(...CC.baf2RxDims)), QC = CC.baf2RxHeat, rC = Math.abs(hC - QC), yC = function(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : NC.o;
        const PC = lC ? JK : 1,
          AC = Math.min(CC.fuelHeat * PC * DC / 100, CC.size * PC),
          KC = AC,
          LC = CC.fuelHeat * PC,
          vC = CC.cooling * aL(oC.pct / 100),
          bC = LC > 0 && vC < CC.size * PC ? Math.floor(100 * vC / LC) : 100,
          cC = AC * aC - oC.inPerS;
        return {
          out: KC,
          hotAbove: bC >= 100 ? null : Math.max(0, bC),
          waterSecs: oC.pct >= 100 && cC > 1e-6 ? Math.max(0, oC.stored) / cC : null
        }
      }({
        fuelHeat: lC,
        cooling: oC,
        size: aC
      }, DC, KC, {
        pct: LC.pct,
        inPerS: LC.inPerS,
        stored: LC.stored
      }, kh(LC.Bk));
      return {
        pct: DC,
        out: cC,
        coolPerS: bC * kh(LC.Bk),
        pelletsPerMin: AC > 0 ? cC / AC * 60 : 0,
        settle: hC,
        settleS: rC > 2 ? kC * Math.log(rC / 2) : 0,
        overheatS: hC > 100 && QC < 100 ? kC * Math.log((hC - QC) / (hC - 100)) : null,
        hotAbove: yC.hotAbove,
        coolantSecs: yC.waterSecs
      }
    }

    function ih(CC) {
      return CC.baf2RxThrottle <= 0 && "running" !== CC.baf2RxState ? 0 : yh(CC, CC.baf2RxTarget).pelletsPerMin / 60
    }

    function Xh(CC, DC) {
      if (CC <= 0 || DC <= 0) return 0;
      const lC = CC / DC;
      return lC < .25 ? 1 : lC < .5 ? 2 : lC < .8 ? 3 : 4
    }

    function Rh(CC, DC) {
      const lC = {};
      for (const [oC, aC] of Object.entries(DC.params)) lC[oC] = "time" === oC ? iP(CC, aC) : "amount" === oC ? wL(aC) : String(Math.round(aC));
      return CC(DC.key, lC)
    }

    function Eh(CC, DC) {
      return {
        key: `${bh}${CC}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: DC
      }
    }

    function xh(CC) {
      var DC;
      const lC = hh(CC, kD),
        oC = "running" === CC.baf2RxState,
        aC = cL(CC),
        PC = CC.baf2RxHeat;
      var AC;
      if (oC && PC > tK) return {
        key: null !== (AC = aC.fix) && void 0 !== AC ? AC : `${bh}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const KC = oC ? yh(CC, CC.baf2RxTarget).coolantSecs : null,
        LC = "cryo" === Qh(CC).Bk;
      if (null !== KC && KC >= 1 && KC <= 30) return Eh(LC ? "rxWarnCryo" : "rxWarnWater", "bad");
      const vC = WK(fK(...CC.baf2RxDims)).waste,
        bC = oC ? iL(CC, vC, ih(CC)).fullInS : null;
      if (null !== bC && bC <= 120 && CC.baf2RxWaste >= .5 * vC) return Eh("rxWarnWaste", "warn");
      if (null !== KC && KC >= 1) return Eh(LC ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: KC
      });
      const cC = "noWater" === CC.baf2RxState && PC > tK;
      if (CC.baf2RxDamage >= 1 && !cC) return Eh("rxDamagedHeals", "warn", {
        pct: CC.baf2RxDamage
      });
      if (CC.baf2RxCryoCut) return Eh("rxFix_cryoCut", "warn");
      const hC = Qh(CC);
      if ("noWater" === CC.baf2RxState && "cryo" === hC.Bk) return Eh("noWater" === CC.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const kC = aC.fix === `${bh}rxFix_scramCool` || "idle" === CC.baf2RxState && CC.baf2RxTarget <= 0;
      if (kC && CC.baf2RxFuel <= 0) return Eh("rxFix_noFuel", "warn");
      if (kC && CC.baf2RxWaterIn <= 0 && (null !== (DC = CC.baf2RxCryoIn) && void 0 !== DC ? DC : 0) <= 0) return Eh("rxFix_noWater", "warn");
      const QC = aC.fix === `${bh}rxFix_scramCool` ? kL(CC) : null;
      if (null !== QC) return {
        key: QC.key,
        params: {
          amount: QC.amount
        },
        tone: "info"
      };
      if ("running" !== CC.baf2RxState && "idle" !== CC.baf2RxState && null !== aC.fix) return {
        key: aC.fix,
        params: {},
        tone: "scram" === CC.baf2RxState ? "info" : cC ? "bad" : "warn"
      };
      var rC;
      if ("idle" === CC.baf2RxState && CC.baf2RxTarget <= 0) return {
        key: null !== (rC = aC.fix) && void 0 !== rC ? rC : `${bh}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const yC = CC.baf2RxCryoStarved;
      if ("cryo" === hC.Bk && yC && hC.needPerS > 0 && hC.usePerS < ch * hC.needPerS) return Eh("noWater" === yC ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const iC = "cryo" === hC.Bk,
        XC = hC.needPerS > 0 && hC.usePerS < ch * hC.needPerS;
      if (iC ? XC || hC.makersShort > 0 && hC.pct < 100 : hC.pct < 100) {
        const DC = iC && XC ? Math.floor(100 * hC.usePerS / hC.needPerS) : Math.min(100, hC.pct);
        if (hC.makersShort > 0) {
          return Eh(`${iC?"rxCryoShortLine":"rxWaterShortLine"}${1===hC.makersShort?"One":""}${!iC&&CC.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: DC,
            count: hC.makersShort
          })
        }
        return Eh(iC ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: DC
        })
      }
      const RC = function(CC) {
        const [DC, lC, oC] = CC.baf2RxStats, aC = Qh(CC), PC = AL({
          fuelHeat: DC,
          cooling: lC,
          size: oC
        }, "cryo" === aC.Bk ? NC.e : 1, !0);
        return Math.max(0, PC * kh(aC.Bk) - aC.inPerS)
      }(CC);
      if (lC && RC > 0) return Eh("cryo" === hC.Bk ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(RC)
      });
      if (PC >= lL) return Eh("rxHotLine", "warn");
      const EC = yh(CC, CC.baf2RxTarget);
      var xC;
      if (null !== EC.overheatS) return Eh("rxWillOverheat", "bad", {
        pct: CC.baf2RxTarget,
        time: EC.overheatS,
        safe: null !== (xC = EC.hotAbove) && void 0 !== xC ? xC : 100
      });
      if (Math.abs(EC.settle - PC) >= 3) return Eh("rxSettling", "info", {
        pct: CC.baf2RxTarget,
        heat: Math.round(EC.settle),
        time: EC.settleS
      });
      const nC = kL(CC);
      if (null !== nC) return {
        key: nC.key,
        params: {
          amount: nC.amount
        },
        tone: "info"
      };
      const wC = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== DC && ("running" !== DC || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === CC.rods ? `${LL}rxLimitNoRods` : `${LL}rxLimit_${DL(CC)}`
      }({
        rods: CC.baf2RxStats[3],
        ...hL(CC)
      }, CC.baf2RxState, CC.baf2RxOut >= ch * CC.baf2RxMaxNow, !1);
      if (wC === `${bh}rxLimit_size`) {
        const [DC, , lC, oC] = CC.baf2RxStats, aC = oC > 0 && DC > 0 ? Math.ceil(lC / (DC / oC) - 1e-9) : oC, PC = CC.baf2RxDims.every((CC => CC >= Fl("reactor").max));
        if (aC < oC) return Eh(PC ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: aC,
          have: oC
        });
        if (PC) return Eh("rxLimit_sizeMax", "info")
      }
      return null !== wC ? {
        key: wC,
        params: {},
        tone: "info"
      } : Eh("rxSteady", "ok", {
        pct: CC.baf2RxTarget
      })
    }

    function nh(CC) {
      var DC;
      if (CC.melted) return Eh("rxMeltedBody", "bad");
      if (-1 === CC.bad) return Eh("rxFix_noRoom", "warn");
      if (CC.bad > 0) return Eh(1 === CC.bad ? "rxBadOne" : "rxBad", "warn", {
        count: CC.bad
      });
      if (CC.left > 0) {
        const DC = 1 === CC.left ? "One" : "";
        return Eh(CC.canFill ? `rxPlanLeft${DC}` : `rxPlanLeftNoFill${DC}`, "info", {
          count: CC.left
        })
      }
      if (0 === CC.rods) return Eh("rxLimitNoRods", "warn");
      const lC = null !== (DC = CC.idle) && void 0 !== DC ? DC : 0;
      return lC > 0 ? Eh(1 === lC ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: lC
      }) : Eh("rxPlanReady", "ok")
    }

    function wh(CC) {
      return Math.floor(Math.max(0, CC[1] - 1) / 2)
    }

    function uh(CC) {
      if (CC >= zK && CC < YK) {
        const DC = CC - zK;
        return {
          key: 0 === DC ? `${bh}rxWhy_rodAlone` : 1 === DC ? `${bh}rxWhy_rodOne` : `${bh}rxWhy_rod`,
          params: {
            count: String(DC),
            heat: String(ZK * (1 + UK * DC))
          }
        }
      }
      return CC === YK ? {
        key: `${bh}rxWhy_channel`,
        params: {
          amount: String(dK)
        }
      } : CC === NK ? {
        key: `${bh}rxWhy_deadChannel`,
        params: {}
      } : CC === pK ? {
        key: `${bh}rxWhy_graphite`,
        params: {}
      } : {
        key: `${bh}rxWhy_core`,
        params: {}
      }
    }
    const jh = "buildAFactory2Game:";

    function Sh(CC, DC) {
      return 0 !== (CC.baf2RxFlags & DC)
    }

    function Bh(CC) {
      let {
        status: DC,
        pending: lC,
        store: oC,
        explain: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), AC = Sh(DC, hD), KC = DC.baf2RxTarget, LC = DC.baf2RxThrottle, vC = function(CC) {
        return {
          press: () => {
            CC.throttlePress()
          },
          drag: DC => {
            CC.throttleDrag(DC)
          },
          release: () => {
            CC.throttleRelease()
          }
        }
      }(oC), bC = null === (cC = yh(DC, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, cC - 10),
        red: cC
      };
      var cC;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2RxThrottle", {
          Off: AC
        }),
        onClick: () => {
          AC && aC(`${jh}rxWhy_startFirst`)
        },
        children: [(0, RP.jsx)("span", {
          className: "HideNarrow",
          children: PC(`${jh}rxThrottle`)
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, RP.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: KC,
            disabled: AC,
            style: AC ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": PC(`${jh}rxThrottle`),
            onPointerDown: () => {
              vC.press();
              const CC = () => {
                window.removeEventListener("pointerup", CC), window.removeEventListener("pointercancel", CC), vC.release()
              };
              window.addEventListener("pointerup", CC), window.addEventListener("pointercancel", CC)
            },
            onKeyUp: vC.release,
            onChange: CC => {
              vC.drag(Number(CC.target.value))
            }
          }), (0, RP.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${bC.amber}%, #ffb020 ${bC.amber}% ${bC.red}%, #ff3b30 ${bC.red}%)`
            },
            "aria-hidden": "true"
          }), (0, RP.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${LC}% + ${8*(1-LC/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, RP.jsxs)("b", {
          children: [`${KC}%`, (0, RP.jsx)("i", {
            className: na()("Baf2RxPendingDot", {
              On: lC
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function sh(CC) {
      let {
        status: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), oC = yh(DC, DC.baf2RxTarget), aC = Qh(DC).Bk, PC = lC("cryo" === aC ? `${jh}rxRateCryo` : `${jh}rxRateWater`, {
        rate: Kh(oC.coolPerS)
      }), AC = lC(`${jh}rxChain`, {
        pct: String(DC.baf2RxTarget),
        out: wL(oC.out),
        heat: String(Math.round(oC.settle)),
        coolant: PC
      }), KC = null !== oC.coolantSecs ? oC.coolantSecs >= 1 ? lC("cryo" === aC ? `${jh}rxThrottleCryoOut` : `${jh}rxThrottleWaterOut`, {
        time: iP(lC, oC.coolantSecs)
      }) : lC("cryo" === aC ? `${jh}rxThrottleCryoDry` : `${jh}rxThrottleWaterDry`) : null;
      return (0, RP.jsxs)("p", {
        className: "Baf2RxChain",
        children: [AC, null !== KC ? (0, RP.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", KC]
        }) : (0, RP.jsxs)("span", {
          children: [" \xb7 ", lC(`${jh}rxChainPellets`, {
            amount: uL(oC.pelletsPerMin)
          })]
        })]
      })
    }

    function Zh(CC) {
      let {
        view: DC,
        store: lC,
        explain: aC,
        explainOnce: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), {
        status: KC
      } = DC, [LC, vC] = (0, oC.useState)(!1), bC = Sh(KC, hD), hC = Sh(KC, kD), kC = !Sh(KC, yD), QC = KC.baf2RxHeat > 100;
      return (0, RP.jsxs)(RP.Fragment, {
        children: [(0, RP.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, RP.jsx)(Bh, {
            status: KC,
            pending: DC.throttlePending,
            store: lC,
            explain: aC
          }), (0, RP.jsx)(vh, {
            on: hC,
            label: hC ? AC(`${jh}rxOdLeft`, {
              time: iP(AC, KC.baf2RxOdLeft)
            }) : AC(`${jh}rxOverdrive`),
            locked: kC,
            pending: 0 !== (DC.pendingFlags & kD),
            toggle: () => {
              kC ? aC(`${jh}rxOverdriveTier`, {
                amount: String(cC(13))
              }) : hC ? lC.setFlag(kD, !1) : DC.odConfirmed ? lC.setFlag(kD, !0) : vC(!0)
            }
          }), bC || DC.startGuard ? (0, RP.jsx)(yA.r, {
            disabled: DC.busy.has("start") || DC.startGuard,
            onClick: () => {
              lC.tap("start", (() => {
                lC.setFlag(hD, !1)
              }))
            },
            children: AC(DC.startGuard ? `${jh}rxStarting` : `${jh}rxStart`)
          }) : (0, RP.jsx)("span", {
            className: na()("Baf2RxScram", {
              Pulse: QC
            }),
            children: (0, RP.jsx)(yA.J, {
              onClick: () => {
                lC.shutDown()
              },
              children: AC(`${jh}rxScram`)
            })
          })]
        }), (0, RP.jsx)(sh, {
          status: KC
        }), LC && (0, RP.jsx)(oh, {
          id: "baf2RxOdTitle",
          title: `${jh}rxOdConfirmTitle`,
          body: `${jh}rxOdConfirmBody`,
          yes: `${jh}rxOdConfirm`,
          cancel: () => {
            vC(!1)
          },
          confirm: () => {
            vC(!1), lC.tap("odConfirm", (() => {
              lC.confirmOverdrive(), lC.setFlag(kD, !0)
            })), PC(`${jh}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Uh(CC) {
      let {
        view: DC,
        store: lC,
        keepSize: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), {
        status: PC
      } = DC;
      return (0, RP.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, RP.jsx)(Lh, {
          kind: "reactor",
          dims: DC.dims,
          cap: PC.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: CC => {
            lC.resize(CC)
          }
        }), oC ? (0, RP.jsx)(yA.h, {
          onClick: oC,
          children: aC(`${jh}rxKeepSize`)
        }) : (0, RP.jsxs)(RP.Fragment, {
          children: [(0, RP.jsx)(vh, {
            on: DC.guide,
            label: aC(`${jh}rxGuide`),
            toggle: () => {
              lC.toggleGuide()
            }
          }), Sh(PC, XD) && (0, RP.jsx)(vh, {
            on: DC.starter,
            label: aC(`${jh}rxStarter`),
            toggle: () => {
              lC.toggleStarter()
            }
          }), (0, RP.jsx)(pc, {
            status: PC,
            store: lC,
            busy: DC.busy.has("fill")
          })]
        })]
      })
    }

    function Th(CC) {
      let {
        need: DC,
        kind: lC = "reactor",
        explain: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), PC = DC.length <= 3, AC = DC.reduce(((CC, DC) => {
        let [, lC] = DC;
        return CC + lC
      }), 0);
      return (0, RP.jsxs)("div", {
        className: na()("Baf2RxParts", {
          Compact: !PC
        }),
        onClick: () => {
          oC("battery" === lC ? `${jh}batWhy_store` : `${jh}rxShellHint`)
        },
        children: [AC > 0 && (0, RP.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === AC ? aC(`${jh}rxBlocksOne`) : aC(`${jh}rxBlocks`, {
            blocks: String(AC)
          })
        }), 0 === DC.length ? (0, RP.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: aC("battery" === lC ? `${jh}batPartsDone` : `${jh}rxShellDone`)
        }) : rL(DC).map((CC => {
          let [DC, lC, oC] = CC;
          const AC = function(CC) {
            const DC = EL[CC];
            if (void 0 === DC) return null;
            const [lC, oC, aC] = XL[DC].colour.map((CC => Math.round(255 * CC)));
            return `rgb(${lC}, ${oC}, ${aC})`
          }(DC);
          return (0, RP.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, CP.h)(aC, DC),
            children: [(0, RP.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === AC ? {
                visibility: "hidden"
              } : {
                background: AC
              },
              title: aC(`${jh}rxShopGhost`)
            }), (0, RP.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, RP.jsx)(sa.c, {
                itemName: DC,
                amount: 0
              })
            }), (0, RP.jsx)("span", {
              className: "Baf2RxChipName",
              children: PC ? `${lC} ${KC=(0,CP.h)(aC,DC),KC.replace(/^(Reactor|Battery) (?=\S)/,"")}` : lC
            }), oC >= lC ? (0, RP.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, RP.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: PC ? aC(`${jh}rxShopShort`, {
                count: String(lC - oC)
              }) : "\u2212" + (lC - oC)
            })]
          }, DC);
          var KC
        }))]
      })
    }
    const dh = "buildAFactory2Game:";

    function Mh(CC) {
      var DC, lC, aC, PC, AC, KC, LC;
      let {
        store: vC,
        close: bC
      } = CC;
      const {
        t: cC
      } = (0, Sa.E)(), hC = IA(), kC = ah(vC), {
        explained: QC,
        explain: rC
      } = fc("baf2RxExplained"), yC = (0, oC.useCallback)(((CC, DC) => {
        rC(cC(CC, DC))
      }), [rC, cC]), iC = null === kC || void 0 === kC ? void 0 : kC.status, XC = !0 === (null === iC || void 0 === iC ? void 0 : iC.baf2BatReadOnly), RC = CC => {
        iC && hC.send(cD(iC.baf2BatAt, CC))
      }, [EC, xC, nC] = null !== (DC = null === kC || void 0 === kC ? void 0 : kC.dims) && void 0 !== DC ? DC : [0, 0, 0], wC = wL(null !== (lC = null === kC || void 0 === kC ? void 0 : kC.mc) && void 0 !== lC ? lC : 0), uC = !0 === (null === iC || void 0 === iC ? void 0 : iC.baf2BatFormed), jC = null !== (aC = null === iC || void 0 === iC ? void 0 : iC.baf2BatStored) && void 0 !== aC ? aC : 0, SC = Math.max(1, null !== (PC = null === iC || void 0 === iC ? void 0 : iC.baf2BatIslandCap) && void 0 !== PC ? PC : 1), BC = Math.min(100, 100 * jC / SC), sC = null === iC || void 0 === iC ? void 0 : iC.baf2BatNetPerS, ZC = function(CC, DC, lC) {
        return lC > 0 && DC >= lC ? "full" : void 0 !== CC && CC >= .05 ? "charging" : void 0 !== CC && CC <= -.05 && DC > 0 ? "draining" : "steady"
      }(sC, jC, null !== (AC = null === iC || void 0 === iC ? void 0 : iC.baf2BatIslandCap) && void 0 !== AC ? AC : 0), UC = null !== (KC = null === iC || void 0 === iC ? void 0 : iC.baf2BatMadePerS) && void 0 !== KC ? KC : 0, TC = null !== (LC = null === iC || void 0 === iC ? void 0 : iC.baf2BatUsedPerS) && void 0 !== LC ? LC : 0;
      let dC, MC = {},
        IC = "info";
      if (iC)
        if (uC) "charging" === ZC ? (dC = `${dh}batLine_charging`, MC = {
          time: iP(cC, (SC - jC) / Math.max(.05, null !== sC && void 0 !== sC ? sC : 0))
        }, IC = "ok") : "draining" === ZC ? (dC = `${dh}batLine_draining`, MC = {
          time: iP(cC, jC / Math.max(.05, -(null !== sC && void 0 !== sC ? sC : 0)))
        }, IC = "warn") : dC = "full" === ZC ? `${dh}batLine_full` : jC <= 0 && TC > 0 ? `${dh}batLine_empty` : `${dh}batLine_steady`;
        else {
          var eC;
          const CC = nh({
            left: iC.baf2BatNeed.reduce(((CC, DC) => {
              let [, lC] = DC;
              return CC + lC
            }), 0),
            bad: iC.baf2BatBad,
            rods: 1,
            canFill: !0 === iC.baf2BatCanFill,
            melted: !1
          });
          dC = CC.key, MC = {
            count: String(null !== (eC = CC.params.count) && void 0 !== eC ? eC : 0)
          }, IC = CC.tone
        }
      else dC = `${dh}batLine_steady`;
      const qC = Math.max(UC, TC, 1);
      return (0, RP.jsx)(rA.e, {
        close: bC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RP.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, RP.jsx)(sa.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, RP.jsxs)("div", {
                children: [(0, RP.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: cC(`${dh}batTitle`)
                }), iC && (0, RP.jsxs)("p", {
                  className: na()("Baf2RxSubtitle", {
                    good: uC && "charging" === ZC,
                    warn: uC && "draining" === ZC
                  }),
                  children: [EC, "\xd7", xC, "\xd7", nC, " \xb7 ", cC(uC ? `${dh}batState_${ZC}` : `${dh}rxSubPlanShort`)]
                })]
              })]
            }), (0, RP.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [iC && !XC && (0, RP.jsx)(Ph, {
                kind: "battery",
                cap: uC ? wC : void 0,
                busy: null === kC || void 0 === kC ? void 0 : kC.busy.has("apart"),
                apart: () => {
                  vC.tap("apart", (() => {
                    RC("apart")
                  }))
                }
              }), (0, RP.jsx)(yA.i, {
                onClick: bC
              })]
            })]
          }), kC && iC && (0, RP.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, RP.jsxs)("div", {
              className: na()("Baf2RxFlow Baf2BatFlow", {
                Plan: !uC
              }),
              children: [(0, RP.jsx)(Hc, {
                kind: "Power",
                label: cC(`${dh}batMade`),
                number: uC ? `\u26a1 ${wL(UC)}/s` : "\u2014",
                note: cC(`${dh}batMadeNote`),
                share: uC ? UC / qC : void 0,
                onExplain: () => {
                  yC(`${dh}batWhy_made`)
                }
              }), (0, RP.jsx)(Wc, {
                kind: "Power",
                step: uC ? Xh(UC, qC) : 0,
                planned: !uC
              }), (0, RP.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  yC(`${dh}batWhy_store`)
                },
                children: [(0, RP.jsx)(mc, {
                  max: 100,
                  bands: [{
                    upTo: uC ? BC : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, RP.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, RP.jsx)("b", {
                    className: "Baf2BatStored",
                    children: uC ? cC(`${dh}batStoredOf`, {
                      amount: wL(jC),
                      cap: wL(iC.baf2BatIslandCap)
                    }) : cC(`${dh}batWillHold`, {
                      cap: wC
                    })
                  }), (0, RP.jsx)("span", {
                    children: cC(`${dh}batAdds`, {
                      cap: wC
                    })
                  }), uC && (0, RP.jsx)("small", {
                    children: cC(`${dh}batBreakNote`, {
                      cap: wC
                    })
                  })]
                })]
              }), (0, RP.jsx)(Wc, {
                kind: "Power",
                step: uC ? Xh(TC, qC) : 0,
                planned: !uC
              }), (0, RP.jsx)(Hc, {
                kind: "Power",
                label: cC(`${dh}batUsed`),
                number: uC ? `\u26a1 ${wL(TC)}/s` : "\u2014",
                note: cC(`${dh}batUsedNote`),
                share: uC ? TC / qC : void 0,
                onExplain: () => {
                  yC(`${dh}batWhy_used`)
                }
              })]
            }), (0, RP.jsx)(Gc, {
              text: cC(dC, MC),
              tone: IC,
              explained: QC
            }), XC ? (0, RP.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: cC(`${dh}rxNotYours`)
            }) : !uC && (0, RP.jsxs)(RP.Fragment, {
              children: [(0, RP.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, RP.jsx)(Lh, {
                  kind: "battery",
                  dims: kC.dims,
                  cap: iC.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: CC => {
                    vC.resize(CC)
                  }
                }), (0, RP.jsx)(vh, {
                  on: kC.guide,
                  label: cC(`${dh}rxGuide`),
                  toggle: () => {
                    vC.toggleGuide()
                  }
                }), iC.baf2BatCanFill && (0, RP.jsx)(yA.k, {
                  disabled: !yL("battery", iC.baf2BatNeed) || kC.busy.has("fill"),
                  onClick: () => {
                    vC.tap("fill", (() => {
                      RC("fill")
                    }))
                  },
                  children: cC(`${dh}rxFill`)
                })]
              }), (0, RP.jsx)(Th, {
                need: iC.baf2BatNeed,
                kind: "battery",
                explain: yC
              })]
            })]
          })]
        })
      })
    }
    const Ih = "buildAFactory2Game:",
      eh = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function qh(CC, DC) {
      return CC === gK ? null : DC ? "#4a4440" : CC < YK ? eh[CC - zK] : CC === YK ? "#3fd0f0" : CC === NK ? "#2c3e4c" : "#55585e"
    }

    function th(CC) {
      let {
        inner: DC,
        looks: lC,
        layer: oC,
        setLayer: aC,
        glow: PC,
        melted: AC,
        explain: KC
      } = CC;
      const {
        t: LC
      } = (0, Sa.E)(), [vC, bC, cC] = DC, hC = Math.max(0, Math.min(bC - 1, oC)), kC = [];
      for (let rC = 0; rC < cC; rC++)
        for (let CC = 0; CC < vC; CC++) {
          var QC;
          const DC = null !== (QC = lC[(hC * cC + rC) * vC + CC]) && void 0 !== QC ? QC : gK,
            oC = qh(DC, AC),
            aC = DC >= zK && DC < YK;
          kC.push(null === oC ? (0, RP.jsx)("circle", {
            cx: CC + .5,
            cy: rC + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${CC},${rC}`) : (0, RP.jsx)("rect", {
            x: CC + .06,
            y: rC + .06,
            width: .88,
            height: .88,
            fill: oC,
            opacity: aC && !AC ? .5 + .5 * PC : 1,
            onClick: CC => {
              CC.stopPropagation();
              const lC = uh(DC);
              KC(lC.key, lC.params)
            }
          }, `${CC},${rC}`))
        }
      return (0, RP.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, RP.jsx)("svg", {
          className: na()("Baf2RxMapGrid", {
            Melted: AC
          }),
          viewBox: `0 0 ${Math.max(1,vC)} ${Math.max(1,cC)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": LC(`${Ih}rxWhy_core`),
          onClick: () => {
            KC(`${Ih}rxWhy_core`, {})
          },
          children: kC
        }), bC > 1 && (0, RP.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, RP.jsx)("button", {
            type: "button",
            "aria-label": LC(`${Ih}rxLayerDown`),
            disabled: hC <= 0,
            onClick: () => {
              aC(hC - 1)
            },
            children: "\u25bc"
          }), (0, RP.jsxs)("span", {
            children: [(0, RP.jsx)("span", {
              className: "HideNarrow",
              children: LC(`${Ih}rxLayer`, {
                n: String(hC + 1),
                of: String(bC)
              })
            }), (0, RP.jsx)("span", {
              className: "ShowNarrow",
              children: LC(`${Ih}rxLayerShort`, {
                n: String(hC + 1),
                of: String(bC)
              })
            })]
          }), (0, RP.jsx)("button", {
            type: "button",
            "aria-label": LC(`${Ih}rxLayerUp`),
            disabled: hC >= bC - 1,
            onClick: () => {
              aC(hC + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Fh = "buildAFactory2Game:",
      Jh = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: FK,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: bL,
        kind: "red"
      }],
      Oh = [50, FK, 100];

    function Vh(CC) {
      let {
        stats: DC,
        t: lC,
        explain: oC
      } = CC;
      const aC = DL(DC),
        PC = Math.max(1, DC.fuelHeat, DC.cooling, DC.size),
        AC = [
          ["fuel", `${Fh}rxBarRods`, DC.fuelHeat],
          ["cooling", `${Fh}rxBarCooling`, DC.cooling],
          ["size", `${Fh}rxBarSize`, DC.size]
        ];
      return (0, RP.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          oC(`${Fh}rxWhy_bars`)
        },
        children: [(0, RP.jsx)("span", {
          className: "Baf2RxMostLine",
          children: lC(`${Fh}rxMost`, {
            amount: wL(Math.min(DC.fuelHeat, DC.cooling, DC.size))
          })
        }), (0, RP.jsx)("span", {
          className: "Baf2RxMostBars",
          children: AC.map((CC => {
            let [DC, oC, AC] = CC;
            return (0, RP.jsxs)("span", {
              className: na()("Baf2RxMostBar", DC, {
                Low: DC === aC
              }),
              children: [(0, RP.jsx)("small", {
                children: lC(oC)
              }), (0, RP.jsx)("i", {
                children: (0, RP.jsx)("b", {
                  style: {
                    width: 100 * AC / PC + "%"
                  }
                })
              })]
            }, DC)
          }))
        })]
      })
    }

    function Hh(CC) {
      var DC;
      let {
        view: lC,
        heat: aC,
        settle: PC,
        settleLine: AC,
        settleBad: KC,
        explain: LC
      } = CC;
      const {
        t: vC
      } = (0, Sa.E)(), {
        status: bC
      } = lC, cC = bC.baf2RxAt.join(","), [hC, kC] = (0, oC.useState)((() => wh(lC.inner)));
      (0, oC.useEffect)((() => {
        kC(wh(lC.inner))
      }), [cC, lC.inner[1]]);
      const QC = null !== (DC = lC.plan) && void 0 !== DC ? DC : hL(bC),
        rC = lC.plan ? lC.plan.powerPerUnit : bC.baf2RxStats[8],
        yC = null === aC ? null : "alarm" === (iC = vL(bC)) ? "red" : "hot" === iC ? "hot" : "warm" === iC ? "warm" : "cold";
      var iC;
      const XC = !bC.baf2RxFormed && function(CC, DC) {
          return 0 !== (CC.baf2RxFlags & DC)
        }(bC, QD),
        RC = bC.baf2RxDamage,
        EC = bC.baf2RxDamageTrend;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2RxCore", null !== yC && void 0 !== yC ? yC : "plan"),
        children: [(0, RP.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, RP.jsx)(th, {
            inner: lC.inner,
            looks: lC.looks,
            layer: hC,
            setLayer: kC,
            glow: bC.baf2RxFormed ? bC.baf2RxThrottle / 100 : 1,
            melted: XC,
            explain: LC
          }), (0, RP.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              LC(`${Fh}rxWhy_heat`)
            },
            children: [null !== aC ? (0, RP.jsxs)(RP.Fragment, {
              children: [(0, RP.jsx)("b", {
                children: vC(`${Fh}rxHeatPct`, {
                  pct: String(aC)
                })
              }), (0, RP.jsx)("span", {
                className: na()("Baf2RxBand", yC),
                children: vC(`${Fh}rxBand_${yC}`)
              })]
            }) : (0, RP.jsx)("b", {
              children: vC(`${Fh}rxHeat`)
            }), null !== AC && (0, RP.jsx)("span", {
              className: na()("Baf2RxSettle", {
                Bad: KC
              }),
              children: AC
            }), RC >= 1 && (0, RP.jsxs)("span", {
              className: na()("Baf2RxDamage", EC),
              children: [vC(`${Fh}rxDamageLine`, {
                pct: String(RC)
              }), " \xb7 ", vC(`${Fh}rxDamage_${EC}`), (0, RP.jsx)("i", {
                children: (0, RP.jsx)("b", {
                  style: {
                    width: `${Math.min(100,RC)}%`
                  }
                })
              })]
            })]
          }), (0, RP.jsx)(mc, {
            max: bL,
            bands: Jh,
            ticks: Oh,
            now: aC,
            settle: PC,
            settleTone: KC ? "bad" : null,
            onExplain: () => {
              LC(`${Fh}rxWhy_heat`)
            }
          })]
        }), (0, RP.jsx)(Vh, {
          stats: QC,
          t: vC,
          explain: LC
        }), rC > 0 && (0, RP.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            LC(`${Fh}rxWhy_perPellet`)
          },
          children: vC(`${Fh}rxPerPellet`, {
            amount: wL(rC)
          })
        })]
      })
    }

    function Wh(CC, DC) {
      var lC;
      if (!CC.baf2RxStore) return {
        note: DC(`${Fh}rxUpTo`, {
          amount: wL(CC.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [oC, aC] = CC.baf2RxStore, PC = aC > 0 ? oC / aC : 0, AC = String(Math.floor(100 * PC)), KC = null !== (lC = CC.baf2RxStoreNetPerS) && void 0 !== lC ? lC : 0, LC = function(CC) {
        var DC, lC;
        const [oC, aC] = null !== (DC = CC.baf2RxStore) && void 0 !== DC ? DC : [0, 0], PC = null !== (lC = CC.baf2RxStoreNetPerS) && void 0 !== lC ? lC : 0;
        return aC > 0 && oC >= aC - 1 ? "running" === CC.baf2RxState ? `${bh}rxStoreFull` : `${bh}rxStoreFullOnly` : PC > .05 ? `${bh}rxStoreLine` : PC < -.05 ? "running" === CC.baf2RxState ? `${bh}rxStoreUsesMore` : `${bh}rxStoreDraining` : `${bh}rxStorePct`
      }(CC);
      return {
        note: DC(LC, LC === `${Fh}rxStoreLine` ? {
          pct: AC,
          time: iP(DC, (aC - oC) / KC)
        } : {
          pct: AC
        }),
        share: PC
      }
    }

    function mh(CC) {
      let {
        view: DC,
        explain: lC,
        preview: oC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), {
        status: PC
      } = DC, AC = WK(fK(...DC.dims)), KC = ih(PC), LC = Math.min(Math.round(PC.baf2RxFuel), AC.fuel), vC = "running" === PC.baf2RxState, bC = vC ? Xh(PC.baf2RxOut, PC.baf2RxMaxNow) : 0, cC = function(CC, DC, lC) {
        const oC = Qh(CC),
          aC = "cryo" === oC.Bk,
          PC = lC ? lC.coolantSecs : oC.pct >= 100 && CC.baf2RxOut >= 1 ? yh(CC, CC.baf2RxThrottle).coolantSecs : null;
        let AC, KC = !1;
        if (oC.pct < 100) {
          const lC = 1 === oC.makersShort,
            PC = !aC && CC.baf2RxCryoOpen ? "OrCryo" : "";
          AC = oC.makersShort > 0 ? DC(aC ? `${Fh}rxCryoAddMixer${lC?"":"s"}` : `${Fh}rxWaterAddCondenser${lC?"":"s"}${PC}`, {
            count: String(oC.makersShort)
          }) : DC(`${Fh}rxWaterNeeds`, {
            rate: Kh(oC.needPerS)
          })
        } else if (null !== PC) AC = DC(`${Fh}rxWaterRunsOut`, {
          time: iP(DC, PC)
        });
        else if (oC.waterBeside > 0) AC = DC(`${Fh}rxCryoPlusWater`, {
          rate: Kh(oC.waterBeside)
        });
        else {
          const CC = function(CC) {
            return CC.inPerS <= 0 ? "rxWaterNoSupply" : CC.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(oC);
          KC = "rxWaterNoSupply" === CC, AC = DC(`${Fh}${CC}`, {
            amount: wL(oC.stored)
          })
        }
        return {
          kind: aC ? "Cryo" : "Water",
          label: DC(aC ? `${Fh}rxCryo` : `${Fh}rxWater`),
          number: `${Kh(oC.usePerS)}/s`,
          preview: lC ? `${Kh(lC.coolPerS)}/s` : null,
          note: AC,
          tone: "noWater" === CC.baf2RxState ? "danger" : KC ? "warn" : (LC = oC.pct, vC = PC, LC < 100 ? "danger" : null === vC ? null : vC < 300 ? "danger" : "warn"),
          share: oC.pct / 100,
          why: aC ? `${Fh}rxWhy_cryo` : `${Fh}rxWhy_water`,
          short: oC.pct < 100
        };
        var LC, vC
      }(PC, aC, oC), hC = iL(PC, AC.waste, KC), kC = Wh(PC, aC), QC = yh(PC, PC.baf2RxTarget), rC = vC && Math.abs(QC.settle - PC.baf2RxHeat) >= 3, yC = oC ? oC.pelletsPerMin / 60 : null;
      return (0, RP.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RP.jsx)(Hc, {
            kind: "Fuel",
            label: aC(`${Fh}rxFuel`),
            number: String(LC),
            preview: null !== yC && yC > 0 && PC.baf2RxFuel > 0 ? iP(aC, PC.baf2RxFuel / yC) : null,
            note: PC.baf2RxFuel <= 0 ? aC(`${Fh}rxFuelEmpty`) : KC > 0 ? aC(`${Fh}rxFuelLeft`, {
              time: iP(aC, PC.baf2RxFuel / KC)
            }) : aC(1 === LC ? `${Fh}rxFuelPellet` : `${Fh}rxFuelPellets`),
            tone: "noFuel" === PC.baf2RxState ? "danger" : PC.baf2RxFuel < 2 ? "warn" : null,
            share: PC.baf2RxFuel / AC.fuel,
            onExplain: () => {
              lC(`${Fh}rxWhy_fuel`)
            }
          }), (0, RP.jsx)(Hc, {
            kind: cC.kind,
            label: cC.label,
            number: cC.number,
            preview: cC.preview,
            note: cC.note,
            tone: cC.tone,
            share: cC.share,
            onExplain: () => {
              lC(cC.why)
            }
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RP.jsx)(Wc, {
            kind: "Fuel",
            step: bC,
            short: "noFuel" === PC.baf2RxState
          }), (0, RP.jsx)(Wc, {
            kind: cC.kind,
            step: bC,
            short: cC.short || "noWater" === PC.baf2RxState
          })]
        }), (0, RP.jsx)(Hh, {
          view: DC,
          heat: PC.baf2RxHeat,
          settle: Math.min(bL, QC.settle),
          settleLine: rC ? aC(`${Fh}rxHeatSettles`, {
            pct: String(Math.round(QC.settle)),
            time: iP(aC, QC.settleS)
          }) : null,
          settleBad: QC.settle > 100,
          explain: lC
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RP.jsx)(Wc, {
            kind: "Power",
            step: bC
          }), (0, RP.jsx)(Wc, {
            kind: "Waste",
            step: vC && PC.baf2RxFuel - PC.baf2RxPu > 0 ? bC : 0,
            short: hC.full
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RP.jsx)(Hc, {
            kind: "Power",
            label: aC(`${Fh}rxPowerOut`),
            number: `\u26a1 ${wL(PC.baf2RxOut)}/s`,
            preview: oC ? wL(oC.out) : null,
            note: kC.note,
            share: kC.share,
            onExplain: () => {
              lC(`${Fh}rxWhy_power`)
            }
          }), (0, RP.jsx)(Hc, {
            kind: "Waste",
            label: aC(`${Fh}rxWaste`),
            number: `${Math.floor(PC.baf2RxWaste)}/${AC.waste}`,
            note: hC.full ? aC(`${Fh}rxWasteFull`) : null !== hC.fullInS ? aC(`${Fh}rxWasteFullIn`, {
              time: iP(aC, hC.fullInS)
            }) : aC(`${Fh}rxWasteSpent`),
            tone: "wasteFull" === PC.baf2RxState ? "danger" : hC.full ? "warn" : null,
            share: PC.baf2RxWaste / AC.waste,
            onExplain: () => {
              lC(`${Fh}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function fh(CC) {
      let {
        view: DC,
        explain: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = DC.plan;
      if (!aC) return null;
      const PC = aC.fuelHeat <= 0 ? null : aC.cooling > 0 ? Math.min(bL, 100 * aC.fuelHeat / aC.cooling) : bL,
        AC = oC(`${Fh}rxPlanAtFull`);
      return (0, RP.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, RP.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RP.jsx)(Hc, {
            kind: "Fuel",
            label: oC(`${Fh}rxFuel`),
            number: oC(`${Fh}rxPlanPerMin`, {
              amount: uL(aC.pelletsPerMin)
            }),
            note: oC(`${Fh}rxPlanPellets`),
            onExplain: () => {
              lC(`${Fh}rxWhy_fuel`)
            }
          }), (0, RP.jsx)(Hc, {
            kind: "Water",
            label: oC(`${Fh}rxWater`),
            number: `${Kh(aC.waterPerS)}/s`,
            note: DC.status.baf2RxCryoOpen && aC.waterPerS > 0 ? oC(`${Fh}rxPlanOrCryo`, {
              rate: Kh(AL(aC, NC.e) * NC.n)
            }) : AC,
            onExplain: () => {
              lC(`${Fh}rxWhy_water`)
            }
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RP.jsx)(Wc, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, RP.jsx)(Wc, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, RP.jsx)(Hh, {
          view: DC,
          heat: null,
          settle: PC,
          settleLine: null === PC ? null : oC(`${Fh}rxPlanHeat`, {
            pct: String(Math.round(PC))
          }),
          settleBad: null !== PC && PC > 100,
          explain: lC
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, RP.jsx)(Wc, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, RP.jsx)(Wc, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, RP.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, RP.jsx)(Hc, {
            kind: "Power",
            label: oC(`${Fh}rxPowerOut`),
            number: `\u26a1 ${wL(aC.max)}/s`,
            note: AC,
            onExplain: () => {
              lC(`${Fh}rxWhy_power`)
            }
          }), (0, RP.jsx)(Hc, {
            kind: "Waste",
            label: oC(`${Fh}rxWaste`),
            number: oC(`${Fh}rxPlanPerMin`, {
              amount: uL(aC.pelletsPerMin)
            }),
            note: oC(`${Fh}rxWasteSpent`),
            onExplain: () => {
              lC(`${Fh}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Gh = "buildAFactory2Game:",
      gh = {
        key: `${Gh}rxWaiting`,
        params: {},
        tone: "info"
      };

    function zh(CC, DC) {
      return 0 !== (CC.baf2RxFlags & DC)
    }

    function Yh(CC) {
      var DC, lC;
      let {
        store: aC,
        close: PC
      } = CC;
      const {
        t: AC
      } = (0, Sa.E)(), KC = ah(aC), {
        explained: LC,
        hinting: vC,
        explain: bC,
        explainOnce: cC
      } = fc("baf2RxExplained"), hC = (0, oC.useCallback)(((CC, DC) => {
        bC(AC(CC, DC))
      }), [bC, AC]), kC = (0, oC.useCallback)(((CC, DC) => {
        cC(CC, AC(CC, DC))
      }), [cC, AC]), [QC, rC] = (0, oC.useState)(!1), [yC, iC] = (0, oC.useState)(!1), XC = null === KC || void 0 === KC ? void 0 : KC.status, RC = null === XC || void 0 === XC ? void 0 : XC.baf2RxAt.join(","), EC = !0 === (null === XC || void 0 === XC ? void 0 : XC.baf2RxFormed);
      (0, oC.useEffect)((() => {
        iC(!1), rC(!1)
      }), [RC, EC]), (0, oC.useEffect)((() => (aC.opened(), () => {
        aC.closed()
      })), [aC]);
      const xC = void 0 !== XC && zh(XC, iD),
        nC = XC ? EC ? vL(XC) : null !== KC && void 0 !== KC && KC.plan ? function(CC, DC) {
          if (CC <= 0) return "off";
          if (DC <= 0) return "alarm";
          const lC = 100 * CC / DC;
          return lC < 50 ? "calm" : lC < lL ? "warm" : lC <= 100 ? "hot" : "alarm"
        }(KC.plan.fuelHeat, KC.plan.cooling) : "off" : "off",
        wC = XC ? cL(XC) : null,
        uC = KC ? KC.waiting ? gh : EC ? xh(KC.status) : function(CC) {
          var DC, lC;
          const {
            status: oC
          } = CC;
          return nh({
            left: oC.baf2RxNeed.reduce(((CC, DC) => {
              let [, lC] = DC;
              return CC + lC
            }), 0),
            bad: oC.baf2RxBad,
            rods: null !== (DC = null === (lC = CC.plan) || void 0 === lC ? void 0 : lC.rods) && void 0 !== DC ? DC : 0,
            canFill: zh(oC, rD),
            melted: zh(oC, QD),
            idle: CC.looks.reduce(((CC, DC) => CC + (DC === NK ? 1 : 0)), 0)
          })
        }(KC) : null,
        jC = vC && null !== uC && ("ok" === uC.tone || "info" === uC.tone),
        SC = XC ? function(CC) {
          const DC = 0 !== (CC.baf2RxFlags & hD),
            lC = CC.baf2RxHeat < OK;
          return 0 !== (CC.baf2RxFlags & QD) || lC && (DC || !CC.baf2RxFormed) ? null : CC.baf2RxFormed && !DC ? {
            key: `${LL}rxApartScram`,
            params: {}
          } : {
            key: `${LL}rxApartCooling`,
            params: {
              pct: String(OK)
            }
          }
        }(XC) : null,
        [BC, sC, ZC] = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.dims) && void 0 !== DC ? DC : [0, 0, 0],
        UC = `${BC}\xd7${sC}\xd7${ZC}`;
      return (0, RP.jsx)(rA.e, {
        close: PC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, RP.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, RP.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, RP.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, RP.jsx)(Ah, {
                mood: nC
              }), (0, RP.jsxs)("div", {
                children: [(0, RP.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: AC(`${Gh}rxTitle`)
                }), KC && (0, RP.jsxs)("p", {
                  className: na()("Baf2RxSubtitle", EC && (null === wC || void 0 === wC ? void 0 : wC.tone)),
                  children: [EC && !xC ? (0, RP.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": AC(`${Gh}rxChangeSize`),
                    onClick: () => {
                      if (!XC) return;
                      const CC = zh(XC, hD);
                      var DC;
                      (DC = {
                        scram: CC,
                        heat: XC.baf2RxHeat
                      }).scram && DC.heat < OK ? rC(!0) : hC(CC ? `${Gh}rxResizeCooling` : `${Gh}rxResizeHot`, {
                        pct: String(OK)
                      })
                    },
                    children: [UC, " \u270e"]
                  }) : UC, " \xb7 ", AC(EC ? null !== (lC = null === wC || void 0 === wC ? void 0 : wC.label) && void 0 !== lC ? lC : `${Gh}rxState_running` : `${Gh}rxSubPlanShort`)]
                })]
              })]
            }), (0, RP.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [KC && !xC && (0, RP.jsx)(Ph, {
                kind: "reactor",
                busy: KC.busy.has("apart"),
                whyNot: SC ? () => {
                  hC(SC.key, SC.params)
                } : null,
                apart: () => {
                  aC.tap("apart", (() => {
                    aC.send("apart")
                  }))
                }
              }), (0, RP.jsx)(yA.i, {
                onClick: PC
              })]
            })]
          }), KC && uC && (0, RP.jsxs)("div", {
            className: "Baf2RxBody",
            children: [EC ? (0, RP.jsx)(mh, {
              view: KC,
              explain: hC,
              preview: rh(KC.status)
            }) : (0, RP.jsx)(fh, {
              view: KC,
              explain: hC
            }), (0, RP.jsx)(Gc, {
              text: jC ? `${Rh(AC,uC)} ${AC(`${Gh}rxTapHint`)}` : Rh(AC, uC),
              tone: uC.tone,
              explained: LC
            }), xC ? (0, RP.jsxs)(RP.Fragment, {
              children: [(0, RP.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: AC(`${Gh}rxNotYours`)
              }), (0, RP.jsx)(Ch, {
                status: KC.status,
                store: aC,
                readOnly: !0
              })]
            }) : EC && !yC ? (0, RP.jsxs)(RP.Fragment, {
              children: [(0, RP.jsx)(Zh, {
                view: KC,
                store: aC,
                explain: hC,
                explainOnce: kC
              }), void 0 !== KC.status.baf2RxLayout && Yc(KC.status) && (0, RP.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, RP.jsx)(Ch, {
                  status: KC.status,
                  store: aC,
                  readOnly: !1,
                  bare: !0
                }), (0, RP.jsx)(pc, {
                  status: KC.status,
                  store: aC,
                  busy: KC.busy.has("fill")
                })]
              })]
            }) : (0, RP.jsxs)(RP.Fragment, {
              children: [(0, RP.jsx)(Uh, {
                view: KC,
                store: aC,
                keepSize: EC ? () => {
                  iC(!1)
                } : void 0
              }), QL(KC.dims, KC.status.baf2RxDims) && (0, RP.jsx)(Th, {
                need: KC.status.baf2RxNeed,
                explain: hC
              }), (0, RP.jsx)(Ch, {
                status: KC.status,
                store: aC,
                readOnly: !1
              })]
            }), QC && (0, RP.jsx)(oh, {
              id: "baf2ResizeTitle",
              title: `${Gh}rxResizeConfirmTitle`,
              body: `${Gh}rxResizeConfirmBody`,
              yes: `${Gh}rxChangeSize`,
              cancel: () => {
                rC(!1)
              },
              confirm: () => {
                rC(!1), iC(!0)
              }
            })]
          })]
        })
      })
    }
    class Nh {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(CC) {
        this.view = CC;
        for (const DC of this.listeners) DC()
      }
      get() {
        return this.view
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }

    function ph(CC) {
      let {
        commands: DC,
        store: lC,
        power: aC,
        water: PC,
        reactor: AC,
        battery: KC,
        collider: LC,
        terminal: vC,
        quests: bC,
        tutorial: cC,
        close: hC,
        leave: kC,
        askIslands: QC,
        showCore: rC,
        openSocial: yC
      } = CC;
      const {
        userContext: iC
      } = (0, BK.b)(), XC = SK.featureFlags.useSocialFeatures && iC.isLoggedIn(), [RC, EC] = (0, oC.useState)((() => lC.get()));
      (0, oC.useEffect)((() => lC.subscribe((() => {
        EC(lC.get())
      }))), [lC]);
      const xC = "islands" === (null === RC || void 0 === RC ? void 0 : RC.kind) ? RC.backToCore : void 0;
      return (0, RP.jsxs)(MA.Provider, {
        value: DC,
        children: ["core" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(vc, {
          view: RC.core,
          close: hC,
          askIslands: QC
        }), "dropMap" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(kc, {
          message: RC.dropMap,
          quests: bC,
          close: hC,
          leave: kC
        }), "islands" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(Uc, {
          message: RC.islands,
          arrivedAtMs: RC.arrivedAtMs,
          close: xC ? () => {
            rC(xC)
          } : hC,
          leave: kC,
          openSocial: XC ? yC : null
        }), "quests" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(Bb, {
          store: bC,
          tutorial: cC,
          close: hC
        }), "transfer" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(zv, {
          message: RC.transfer,
          arrivedAtMs: RC.arrivedAtMs,
          close: hC,
          leave: kC
        }), "power" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(uA, {
          store: aC,
          close: hC
        }), "water" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(vK, {
          store: PC,
          close: hC
        }), "reactor" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(Yh, {
          store: AC,
          close: hC
        }), "battery" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(Mh, {
          store: KC,
          close: hC
        }), "collider" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(bv, {
          store: LC,
          close: hC
        }), "terminal" === (null === RC || void 0 === RC ? void 0 : RC.kind) && (0, RP.jsx)(Vc, {
          store: vC,
          close: hC,
          send: CC => {
            DC.send(CC)
          }
        })]
      })
    }
    var Ck = lC(40568);

    function Dk(CC, DC) {
      return CC.distSq - DC.distSq
    }
    class lk {
      constructor() {
        this.list = [], this.pool = []
      }
      add(CC, DC, lC, oC) {
        let aC = this.pool[this.list.length];
        aC || (aC = {
          x: 0,
          y: 0,
          distSq: 0,
          element: DC,
          liftRem: lC,
          dot: oC
        }, this.pool.push(aC)), aC.x = CC.x, aC.y = CC.y, aC.distSq = CC.distSq, aC.element = DC, aC.liftRem = lC, aC.dot = oC, this.list.push(aC)
      }
    }
    class ak {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = CC, this.sizes = new WeakMap, this.observer = new ResizeObserver((CC => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const DC of CC) {
            const CC = DC.borderBoxSize[0];
            "dot" !== DC.target.dataset.crowded && 0 !== CC.inlineSize && 0 !== CC.blockSize && this.sizes.set(DC.target, {
              width: CC.inlineSize,
              height: CC.blockSize
            })
          }
        })), this.remPx = 16, this.pb = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.aE = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.aE)
      }
      observe(CC) {
        this.observer.observe(CC)
      }
      unobserve(CC) {
        this.observer.unobserve(CC)
      }
      run(CC) {
        const DC = CC.list;
        DC.sort(Dk);
        const lC = this.pxPerVw,
          oC = this.pxPerVh;
        this.pb.length = 0, this.hud && this.pb.push(...this.hud.boxes(performance.now()));
        for (const PC of DC) {
          var aC;
          const CC = this.sizes.get(PC.element);
          let DC = "no";
          if (CC && CC.width > 0) {
            const aC = PC.x * lC,
              AC = PC.y * oC - PC.liftRem * this.remPx;
            this.fit(aC, AC, CC.width, CC.height) || (DC = PC.dot && this.fit(aC, AC, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (aC = PC.element.dataset.crowded) && void 0 !== aC ? aC : "no") !== DC && ("no" === DC ? delete PC.element.dataset.crowded : PC.element.dataset.crowded = DC), "hidden" !== DC && (0, Ck.e)(PC.element, PC.x, PC.y)
        }
        DC.length = 0
      }
      fit(CC, DC, lC, oC) {
        const aC = CC - lC / 2,
          PC = CC + lC / 2,
          AC = DC - oC,
          KC = this.pb;
        for (let LC = 0; LC < KC.length; LC += 4)
          if (aC < KC[LC + 1] - 2 && PC > KC[LC] + 2 && AC < KC[LC + 3] - 2 && DC > KC[LC + 2] + 2) return !1;
        return KC.push(aC, PC, AC, DC), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.aE)
      }
    }
    const Pk = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer"];
    class Ak {
      constructor() {
        this.cards = Pk.map((CC => document.getElementsByClassName(CC))), this.watched = Pk.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(CC) {
        CC - this.refreshedAt > 1e3 && (this.refreshedAt = CC, this.stale = !0);
        for (let lC = 0; lC < this.cards.length; lC++) {
          var DC;
          const CC = null !== (DC = this.cards[lC][0]) && void 0 !== DC ? DC : null;
          CC !== this.watched[lC] && this.watch(lC, CC)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let CC = 0; CC < this.watched.length; CC++) this.watch(CC, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const CC = this.list;
        CC.length = 0;
        for (const DC of this.watched) {
          if (!DC || DC.closest(".NoRoom")) continue;
          const lC = DC.getBoundingClientRect();
          let oC = lC.top,
            aC = lC.bottom;
          if (DC === this.watched[0] && this.hud) {
            const CC = this.hud.getBoundingClientRect();
            oC = Math.max(oC, CC.top), aC = Math.min(aC, CC.bottom)
          }
          lC.width > 0 && aC > oC && CC.push(lC.left, lC.right, oC, aC)
        }
      }
      watch(CC, DC) {
        const lC = this.watched[CC];
        var oC, aC;
        (lC && this.sizes.unobserve(lC), this.watched[CC] = DC, this.stale = !0, DC && this.sizes.observe(DC), 0 === CC) && (null === (oC = this.hud) || void 0 === oC || oC.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (aC = null === DC || void 0 === DC ? void 0 : DC.closest(".Baf2QuestHud")) && void 0 !== aC ? aC : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Kk = lC(40575);
    class Lk {
      constructor(CC) {
        this.onElement = CC, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(CC) {
        const DC = [];
        for (let lC = 0; lC + 4 < CC.length; lC += 5) {
          const oC = [CC[lC], CC[lC + 1], CC[lC + 2]];
          DC.push({
            key: oC.join(","),
            pos: oC,
            status: oa[CC[lC + 3]],
            kind: BD[CC[lC + 4]]
          })
        }
        this.markers = DC, this.keys = new Set(DC.map((CC => {
          let {
            key: DC
          } = CC;
          return DC
        }))), this.notify()
      }
      covers(CC) {
        return this.keys.has(CC)
      }
      get() {
        return this.markers
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      bind(CC) {
        let DC = this.refs.get(CC);
        return DC || (DC = DC => {
          const lC = this.elements.get(CC);
          var oC, aC;
          lC && (null === (oC = this.onElement) || void 0 === oC || oC.call(this, lC, !1));
          DC ? (this.elements.set(CC, DC), null === (aC = this.onElement) || void 0 === aC || aC.call(this, DC, !0)) : (this.elements.delete(CC), this.refs.delete(CC))
        }, this.refs.set(CC, DC)), DC
      }
      onAfterRender(CC, DC, lC) {
        for (const oC of this.markers) {
          const aC = this.elements.get(oC.key);
          if (!aC) continue;
          const PC = (0, Kk.c)(aC, CC, DC, oC.pos, 1.05, 24);
          PC && lC.add(PC, aC, .45, !0)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }
    const vk = {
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
    const bk = (0, oC.memo)((function(CC) {
        let {
          status: DC,
          kind: lC,
          bindRef: oC
        } = CC;
        const {
          t: aC
        } = (0, Sa.E)(), PC = function(CC, DC) {
          var lC;
          if ("noFuel" === CC) {
            var oC, aC;
            const CC = null === (oC = MD[DC]) || void 0 === oC || null === (aC = oC.fuels) || void 0 === aC ? void 0 : aC.find((CC => ol.includes(CC)));
            return null !== CC && void 0 !== CC ? CC : vk.noFuel
          }
          return void 0 !== (null === (lC = MD[DC]) || void 0 === lC ? void 0 : lC.cryoMade) ? "noOutlet" === CC ? "Fluid Pipe" : "noInput" === CC ? "Biomass" : vk[CC] : vk[CC]
        }(DC, lC);
        return (0, RP.jsxs)("div", {
          className: na()("Baf2StallMarker", DC),
          ref: oC,
          hidden: !0,
          children: [PC && (0, RP.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, RP.jsx)(sa.c, {
              itemName: PC,
              amount: 0
            })
          }), (0, RP.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === DC ? "?" : "!"
          }), (0, RP.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: aC(`buildAFactory2Game:stallTag_${DC}`)
          })]
        })
      })),
      ck = (0, oC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const [lC, aC] = (0, oC.useState)((() => DC.get()));
        return (0, oC.useEffect)((() => (aC(DC.get()), DC.subscribe((() => {
          aC(DC.get())
        })))), [DC]), (0, RP.jsx)("div", {
          className: "Baf2StallMarkers",
          children: lC.map((CC => (0, RP.jsx)(bk, {
            status: CC.status,
            kind: CC.kind,
            bindRef: DC.bind(CC.key)
          }, CC.key)))
        })
      })),
      hk = rl.o + 150;
    class kk {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(CC, DC) {
        const lC = DC - CC;
        null === this.offset || lC < this.offset ? this.offset = lC : this.offset = Math.min(lC, this.offset + .02 * (DC - this.sampledAt)), this.sampledAt = DC
      }
      toLocal(CC) {
        var DC;
        return CC + (null !== (DC = this.offset) && void 0 !== DC ? DC : 0) + hk
      }
    }
    var Qk = lC(40582);
    const rk = 15 * Math.PI / 180,
      yk = Math.SQRT2,
      ik = [4, 2];

    function Xk(CC, DC) {
      const lC = [1 / 0, 1 / 0, 1 / 0],
        oC = [-1 / 0, -1 / 0, -1 / 0];
      for (const LC of CC)
        for (let CC = 0; CC < 3; CC++) lC[CC] = Math.min(lC[CC], LC[CC]), oC[CC] = Math.max(oC[CC], LC[CC]);
      const aC = (lC[0] + oC[0]) / 2,
        PC = (lC[1] + oC[1]) / 2,
        AC = (lC[2] + oC[2]) / 2;
      let KC = 0;
      for (const LC of CC) KC = Math.max(KC, Math.hypot(LC[0] - aC, LC[1] - PC, LC[2] - AC));
      return {
        x: aC,
        y: PC,
        z: AC,
        r: KC + DC
      }
    }

    function Rk(CC, DC, lC) {
      const oC = DC.x - CC.x,
        aC = DC.y - CC.y,
        PC = DC.z - CC.z,
        AC = Math.sqrt(oC * oC + aC * aC + PC * PC);
      if (AC <= DC.r + 8) return 1;
      const KC = DC.r / AC,
        LC = Math.sqrt(1 - KC * KC),
        vC = LC < -CC.cosHalf,
        bC = (oC * CC.dx + aC * CC.dy + PC * CC.dz) / AC;
      if (!vC && bC < CC.cosHalf * LC - CC.sinHalf * KC) return 0;
      const cC = lC * yk * CC.frameMs * CC.pxPerBlock / (AC - DC.r);
      for (let hC = 0; hC < ik.length; hC++)
        if (cC * ik[hC] <= 1) return ik[hC];
      return 1
    }

    function Ek(CC, DC) {
      return {
        name: CC,
        at: DC,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const xk = [0, 0, 0];

    function nk(CC, DC, lC) {
      let [, oC, aC, PC, AC, KC] = DC;
      const LC = rl.i * (null !== AC && void 0 !== AC ? AC : 1),
        vC = [];
      for (let kC = 0; kC < oC.length; kC += 3) vC.push([oC[kC] + .5, oC[kC + 1] + .65, oC[kC + 2] + .5]);
      const bC = [];
      for (let kC = 0; kC < vC.length - 1; kC++) {
        const [CC, DC] = [vC[kC], vC[kC + 1]];
        bC.push([(CC[0] + DC[0]) / 2, (CC[1] + DC[1]) / 2, (CC[2] + DC[2]) / 2])
      }
      const cC = vC.slice(1, -1),
        hC = new Uint8Array(cC.length);
      for (const kC of null !== KC && void 0 !== KC ? KC : []) hC[kC >> 1] |= 1 & kC ? 2 : 1;
      return {
        island: CC,
        length: cC.length,
        loop: PC,
        cellsPerMs: LC,
        edges: bC,
        hy: cC,
        bounds: Xk([...bC, ...cC], .3),
        changed: !0,
        culled: !1,
        hide: hC,
        items: aC.map((CC => {
          let [DC, oC] = CC;
          return Ek(DC, (0, rl.F)(DC, oC, lC, LC).at)
        }))
      }
    }

    function wk(CC, DC) {
      const {
        items: lC
      } = CC;
      if (0 === lC.length) return;
      const oC = CC.length / CC.cellsPerMs,
        aC = Math.floor((DC - lC[0].at) / oC) - 1;
      if (aC > 0)
        for (const PC of lC) PC.at += aC * oC
    }

    function uk(CC, DC) {
      const lC = Math.min(Math.floor(DC), CC.length - 1),
        oC = CC.hide[lC];
      return 0 !== oC && 0 !== (oC & (DC - lC < .5 ? 1 : 2))
    }

    function jk(CC, DC) {
      const lC = Math.min(Math.floor(DC), CC.length - 1),
        oC = DC - lC,
        aC = oC < .5,
        PC = aC ? CC.edges[lC] : CC.hy[lC],
        AC = aC ? CC.hy[lC] : CC.edges[lC + 1],
        KC = aC ? 2 * oC : 2 * oC - 1;
      xk[0] = PC[0] + (AC[0] - PC[0]) * KC, xk[1] = PC[1] + (AC[1] - PC[1]) * KC, xk[2] = PC[2] + (AC[2] - PC[2]) * KC
    }
    const Sk = Math.PI / 4;
    class Bk {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new kk, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.aE = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(CC) {
        const DC = performance.now();
        this.clock.sample(CC.baf2BeltLinesAt, DC), this.queue(CC.baf2BeltLinesAt, CC, 0, null, null, 0), this.applyDue(DC)
      }
      onMoves(CC) {
        const DC = performance.now(),
          lC = CC.baf2BeltMovesAt;
        this.clock.sample(lC, DC);
        for (const [oC, aC, PC, AC] of CC.baf2BeltMoveList) null === aC ? this.queue(lC - PC, null, oC, null, null, null !== AC && void 0 !== AC ? AC : 0) : this.queue(lC - PC, null, oC, aC, null !== AC && void 0 !== AC ? AC : null, 0);
        this.applyDue(DC)
      }
      start(CC) {
        this.pool = new Qk.c(CC, {
          scale: .3,
          yaw: Sk
        }, 64), this.aE(), window.addEventListener("resize", this.aE)
      }
      onAfterRender(CC) {
        const {
          pool: DC
        } = this;
        if (!DC) return;
        const lC = performance.now(),
          oC = lC - this.lastRenderAt;
        this.lastRenderAt = lC, oC < 100 && (this.frameMs += .1 * (oC - this.frameMs));
        const aC = lC + this.frameMs;
        this.applyDue(aC);
        const PC = CC.cameraPosition,
          AC = DC.follow(PC);
        this.setView(CC, PC);
        const KC = this.frame++;
        for (let LC = 0; LC < this.shown.length; LC++) {
          const CC = this.shown[LC],
            lC = Rk(this.view, CC.bounds, CC.cellsPerMs),
            oC = CC.culled && 0 !== lC;
          if (CC.culled = 0 === lC, !AC && !CC.changed && !oC && (0 === lC || (KC + LC) % lC !== 0)) continue;
          CC.changed = !1, CC.loop && (wk(CC, aC), (0, rl.C)(CC.items, CC.length, aC, CC.cellsPerMs));
          let PC = CC.length;
          for (let KC = 0; KC < CC.items.length; KC++) {
            const lC = CC.items[KC],
              oC = (0, rl.H)(lC.at, PC, aC, CC.cellsPerMs);
            if (PC = oC - rl.v, uk(CC, oC)) {
              null === lC.kind || lC.hidden || (lC.kind.hide(lC.slot), lC.hidden = !0);
              continue
            }
            let LC = lC.kind;
            if (null === LC) {
              if (LC = DC.kindOf(lC.name), null === LC) continue;
              lC.kind = LC, lC.slot = LC.take(), lC.hidden = !0, lC.drawn = NaN
            } else if (oC === lC.drawn && !lC.hidden && !AC) continue;
            jk(CC, oC), LC.write(lC.slot, xk[0], xk[1], xk[2]), lC.hidden = !1, lC.drawn = oC
          }
        }
        DC.commit()
      }
      dispose() {
        var CC;
        window.removeEventListener("resize", this.aE), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (CC = this.pool) || void 0 === CC || CC.dispose(), this.pool = null
      }
      setView(CC, DC) {
        const {
          cameraDir: lC,
          lastDir: oC
        } = this, aC = CC.cameraDirection;
        for (let bC = 0; bC < 3; bC++) oC[bC] = lC[bC], lC[bC] = aC[bC];
        const PC = lC[0] * oC[0] + lC[1] * oC[1] + lC[2] * oC[2],
          AC = Number.isNaN(PC) ? 0 : Math.acos(Math.min(1, Math.max(-1, PC))),
          {
            width: KC,
            height: LC
          } = this,
          vC = CC.tanHalfFovX;
        ! function(CC, DC, lC, oC, aC, PC, AC) {
          let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          CC.x = DC[0], CC.y = DC[1], CC.z = DC[2], CC.dx = lC[0], CC.dy = lC[1], CC.dz = lC[2];
          const LC = Math.min(Math.PI, Math.atan(Math.sqrt(oC * oC + aC * aC)) + rk + KC);
          CC.cosHalf = Math.cos(LC), CC.sinHalf = Math.sin(LC), CC.pxPerBlock = PC / (2 * aC), CC.frameMs = AC
        }(this.view, DC, lC, vC, vC * LC / KC, LC * window.devicePixelRatio, this.frameMs, AC)
      }
      queue(CC, DC, lC, oC, aC, PC) {
        const AC = Math.max(this.clock.toLocal(CC), this.lastPendingAt);
        this.lastPendingAt = AC, this.pending.push({
          at: AC,
          lines: DC,
          line: lC,
          name: oC,
          pos: aC,
          idx: PC
        })
      }
      applyDue(CC) {
        const {
          pending: DC
        } = this;
        for (; this.pendingHead < DC.length && DC[this.pendingHead].at <= CC;) {
          const CC = DC[this.pendingHead++];
          if (CC.lines) this.applyLines(CC.lines, CC.at), CC.lines = null;
          else {
            const DC = this.lines.get(CC.line);
            DC && this.applyMove(DC, CC, CC.at)
          }
        }
        this.pendingHead === DC.length ? (DC.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > DC.length && (DC.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(CC, DC) {
        this.clearIsland(CC.baf2BeltIsland);
        for (const lC of CC.baf2BeltLineList) this.lines.set(lC[0], nk(CC.baf2BeltIsland, lC, DC));
        this.shown = [...this.lines.values()]
      }
      applyMove(CC, DC, lC) {
        let {
          name: oC,
          pos: aC,
          idx: PC
        } = DC;
        CC.changed = !0, CC.loop && (wk(CC, lC), (0, rl.C)(CC.items, CC.length, lC, CC.cellsPerMs)), null !== oC && null !== aC ? (0, rl.E)(CC.items, CC.length, Ek(oC, lC), aC, lC, CC.cellsPerMs) : null !== oC ? CC.items.push(Ek(oC, lC)) : CC.items.length > PC && this.release((0, rl.I)(CC.items, CC.length, lC, CC.cellsPerMs, PC))
      }
      clearIsland(CC) {
        for (const [DC, lC] of this.lines)
          if (lC.island === CC) {
            for (const CC of lC.items) this.release(CC);
            this.lines.delete(DC)
          }
      }
      release(CC) {
        null !== CC.kind && (CC.kind.release(CC.slot), CC.kind = null, CC.slot = -1, CC.hidden = !0, CC.drawn = NaN)
      }
    }
    var sk = lC(38756),
      Zk = lC(40594);

    function Uk(CC) {
      let {
        depth: DC,
        store: lC,
        t: aC
      } = CC;
      const PC = function(CC) {
        const [DC, lC] = (0, oC.useState)(CC.lastPlayerY());
        return (0, Yv.h)(ea, lC), (0, oC.useEffect)((() => {
          lC(CC.lastPlayerY())
        }), [CC]), DC
      }(lC);
      if (null === PC) return null;
      const [AC, KC] = DC, LC = PC > AC ? AC : null !== KC && PC < KC ? KC : null, vC = {
        y: yP(PC),
        target: null === LC ? "" : yP(LC)
      };
      return (0, RP.jsx)("span", {
        className: na()("Baf2QuestDepth", {
          Reached: null === LC
        }),
        children: aC(`${Db}${null===LC?"questDepthReached":"questDepth"}`, vC)
      })
    }

    function Tk(CC) {
      let {
        also: DC,
        view: lC,
        t: oC
      } = CC;
      return (0, RP.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, RP.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, RP.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, RP.jsx)("strong", {
            children: oC(`${Db}questAlsoDownHere`)
          }), (0, RP.jsx)("span", {
            className: "Baf2QuestChips",
            children: DC.map((CC => {
              let [DC, aC, PC, AC] = CC;
              return (0, RP.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": oC(`${Db}questAlsoItem`, {
                  item: ob(oC, lC.itemNames[DC], DC),
                  have: String(aC),
                  need: String(PC)
                }),
                children: [(0, RP.jsx)(Ab, {
                  item: DC
                }), (0, RP.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${aC}/${PC}`
                }), null !== AC && (0, RP.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: oC(`${Db}questAlsoDepth`, {
                    y: yP(AC)
                  })
                })]
              }, DC)
            }))
          })]
        })]
      })
    }
    var dk = lC(4888);

    function Mk(CC) {
      let {
        expanded: DC,
        inventoryOpen: lC,
        children: aC
      } = CC;
      const PC = (0, oC.useRef)(null);
      return (0, oC.useEffect)((() => {
        const CC = PC.current,
          DC = null === CC || void 0 === CC ? void 0 : CC.closest(".RightElements"),
          oC = null === CC || void 0 === CC ? void 0 : CC.firstElementChild;
        if (!CC || !DC || !oC) return;
        return (0, Zk.b)(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory", [DC, oC], (() => {
          const aC = [...document.querySelectorAll(".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner")];
          if (0 === aC.length) return;
          const PC = Math.max(...aC.map((CC => CC.getBoundingClientRect().bottom))),
            AC = DC.getBoundingClientRect(),
            KC = lC ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (KC) {
            const DC = parseFloat(getComputedStyle(oC).marginLeft) + parseFloat(getComputedStyle(oC).marginRight),
              lC = AC.right - KC.getBoundingClientRect().right - 8 - DC;
            CC.style.setProperty("--baf2-quest-room", `${lC}px`), CC.classList.toggle("NoRoom", lC < 150)
          } else CC.style.removeProperty("--baf2-quest-room"), CC.classList.remove("NoRoom");
          const LC = PC - AC.top + 8,
            vC = function(CC, DC, lC) {
              const oC = DC.getBoundingClientRect(),
                aC = CC.getBoundingClientRect(),
                PC = (0, dk.i)(aC.left, aC.right, oC.top + lC);
              if (null !== PC && PC < oC.bottom) return PC - oC.top;
              return oC.height - (parseFloat(getComputedStyle(DC).paddingBottom) || 0)
            }(CC, DC, LC) - 8,
            bC = window.innerHeight / 2 - AC.top,
            {
              top: cC,
              maxHeight: hC
            } = function(CC, DC, lC, oC, aC) {
              const PC = Math.min(lC, Math.max(0, DC - CC)),
                AC = aC ? CC : Math.max(CC, Math.min(oC - PC / 2, DC - PC));
              return {
                top: AC,
                maxHeight: Math.max(0, DC - AC)
              }
            }(LC, vC, function(CC) {
              const DC = CC.firstElementChild,
                lC = DC ? DC.scrollHeight - DC.clientHeight : 0;
              return CC.getBoundingClientRect().height + Math.max(0, lC)
            }(oC), bC, (0, XP.d)());
          CC.style.top = `${cC}px`, CC.style.maxHeight = `${hC}px`
        }))
      }), [lC]), (0, RP.jsx)("div", {
        ref: PC,
        className: na()("Baf2QuestHud", {
          Expanded: DC
        }),
        children: aC
      })
    }

    function Ik(CC) {
      let {
        amount: DC,
        t: lC
      } = CC;
      return (0, RP.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, RP.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, RP.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: lC(`${Db}questStepsDone`, {
            amount: String(DC)
          })
        })]
      })
    }

    function ek(CC) {
      let {
        pulse: DC
      } = CC;
      return 0 === DC ? null : (0, RP.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, DC)
    }

    function qk(CC) {
      var DC;
      let {
        store: lC
      } = CC;
      const aC = (0, Yv.k)(Ia, lC.get()),
        [PC, AC] = (0, oC.useState)(!1),
        {
          t: KC
        } = (0, Sa.E)(),
        LC = (0, XP.h)(),
        {
          openInGameMenuName: vC,
          openEverythingMenuName: bC
        } = (0, Ra.n)(["openInGameMenuName", "openEverythingMenuName"]),
        cC = "inventory" === vC && null === bC,
        hC = null !== vC && !cC || null !== bC;
      if (! function(CC) {
          return null !== CC.name || null !== CC.side
        }(aC) || hC || "off" === aC.tutorial) return null;
      const kC = Va(aC.rows),
        QC = kC.filter((CC => CC.done)).length,
        rC = function(CC, DC) {
          const lC = ma(CC);
          let oC = 0;
          return CC.filter(((CC, aC) => !!CC.justFinished || !(CC.done || aC < lC || oC > DC) && (oC++, !0)))
        }(aC.rows, LC ? 0 : 2),
        yC = LC ? rC : function(CC, DC) {
          const lC = DC.filter((CC => !CC.justFinished));
          if (lC.length < 2) return [...DC];
          const oC = CC.indexOf(lC[0]),
            aC = CC.indexOf(lC[lC.length - 1]),
            PC = new Set(Va(CC));
          return CC.filter(((CC, lC) => DC.includes(CC) || CC.done && PC.has(CC) && lC > oC && lC < aC))
        }(aC.rows, rC),
        iC = PC ? aC.rows : yC,
        XC = PC || LC ? [] : function(CC, DC) {
          const lC = new Array(DC.length + 1).fill(0),
            oC = new Set(Va(CC));
          let aC = 0;
          for (const PC of CC) aC < DC.length && PC === DC[aC] ? aC++ : PC.done && oC.has(PC) && lC[aC]++;
          return lC
        }(aC.rows, yC),
        RC = PC || yC.length < aC.rows.length || null !== aC.reward,
        EC = Oa(aC),
        xC = EC ? KC(`${Db}questLineComplete`) : aC.tier ? vb(KC, aC.tier) : KC(`${Db}currentQuest`),
        nC = function(CC) {
          var DC, lC;
          if (Oa(CC)) return null;
          const oC = null === (DC = CC.chapters) || void 0 === DC ? void 0 : DC.find((DC => {
            let [lC] = DC;
            return lC === CC.tier
          }));
          if (!oC) return null;
          const aC = oC[1].filter((CC => !CC[4]));
          if (0 === aC.length) return null;
          const PC = null === (lC = CC.name) || void 0 === lC ? void 0 : lC[0],
            AC = CC => aC.findIndex((DC => DC[0] === PC && (!CC || !DC[3]))),
            KC = AC(!0),
            LC = KC >= 0 ? KC : AC(!1);
          if (LC >= 0) return [LC + 1, aC.length];
          const vC = aC.filter((CC => CC[3])).length;
          return [Math.min(vC + 1, aC.length), aC.length]
        }(aC);
      return (0, RP.jsx)(sk.f, {
        placement: "topRight",
        children: (0, RP.jsx)(Mk, {
          expanded: PC,
          inventoryOpen: cC,
          children: (0, RP.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: lb,
            children: [null !== aC.name && (0, RP.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, RP.jsx)(ek, {
                pulse: aC.pulse
              }), (0, RP.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, RP.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [xC, nC && (0, RP.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": KC(`${Db}questPlaceLabel`, {
                      n: String(nC[0]),
                      total: String(nC[1])
                    }),
                    children: KC(`${Db}questPlace`, {
                      n: String(nC[0]),
                      total: String(nC[1])
                    })
                  }), aC.tier && aC.core && !EC && (0, RP.jsx)(bb, {
                    core: aC.core,
                    t: KC
                  })]
                })
              }), (0, RP.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KC(`${Db}${aC.name[0]}`, ab(aC.name[1]))
              }), (kC.length > 1 || RC) && (0, RP.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [kC.length > 1 && (0, RP.jsx)(cb, {
                  rows: kC,
                  t: KC
                }), RC && (0, RP.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": PC,
                  onClick: () => {
                    AC(!PC)
                  },
                  children: [(0, RP.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: KC(`${Db}questStepsToggle`, {
                      done: String(QC),
                      total: String(kC.length)
                    })
                  }), (0, RP.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: PC ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, RP.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [iC.map(((CC, DC) => {
                  var PC;
                  const AC = CC.current && aC.depth;
                  return (0, RP.jsxs)(oC.Fragment, {
                    children: [(null !== (PC = XC[DC]) && void 0 !== PC ? PC : 0) > 0 && (0, RP.jsx)(Ik, {
                      amount: XC[DC],
                      t: KC
                    }), (0, RP.jsx)(hb, {
                      row: CC,
                      view: aC,
                      t: KC,
                      extra: AC && (0, RP.jsx)(Uk, {
                        depth: AC,
                        store: lC,
                        t: KC
                      })
                    })]
                  }, CC.id)
                })), (null !== (DC = XC[iC.length]) && void 0 !== DC ? DC : 0) > 0 && (0, RP.jsx)(Ik, {
                  amount: XC[iC.length],
                  t: KC
                }), aC.also.length > 0 && (0, RP.jsx)(Tk, {
                  also: aC.also,
                  view: aC,
                  t: KC
                })]
              }), PC && aC.reward && (0, RP.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [KC(`${Db}questReward`), (0, RP.jsx)(Ab, {
                  item: aC.reward
                }), ob(KC, aC.itemNames[aC.reward], aC.reward)]
              })]
            }), aC.side && (0, RP.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Fa(aC, Date.now()) && (0, RP.jsx)(ek, {
                pulse: aC.sideCameUpAt
              }), (0, RP.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: KC(`${Db}questSide`)
              }), (0, RP.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KC(`${Db}${aC.side.name[0]}`, ab(aC.side.name[1]))
              }), (0, RP.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, RP.jsx)(hb, {
                  row: aC.side.row,
                  view: aC,
                  t: KC
                })
              })]
            })]
          })
        })
      })
    }
    const tk = "baf2ToastView";
    class Fk {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = CC, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: CC,
          holdMs: DC
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const CC = this.dropCovered();
          CC && this.show(CC.message, CC.holdMs)
        }), 250));
        const lC = this.dropCovered();
        null !== lC && (lC.holdMs > 0 || "baf2ToastCelebrate" === lC.message.baf2ToastStyle) && "baf2ToastCelebrate" !== CC.baf2ToastStyle && this.show(lC.message, lC.holdMs);
        const oC = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== CC.baf2ToastStyle && oC > 0) return this.pending = {
          message: CC,
          holdMs: DC
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const CC = this.pending;
          this.pending = null, CC && this.present(CC.message, CC.holdMs)
        }), oC));
        this.present(CC, DC)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(CC, DC) {
        this.clearTimers(), this.pending = null;
        const lC = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: CC.baf2ToastText,
          style: CC.baf2ToastStyle,
          swapped: lC,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === CC.baf2ToastStyle ? 1500 : DC), this.zb();
        const oC = Math.min(8e3, Math.max(1e3, CC.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), oC)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.zb(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zb()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const CC = this.covering;
        return this.covering = null, CC
      }
      zb() {
        da.h.zb(tk, this.view, !0)
      }
    }
    var Jk = lC(100);
    const Ok = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Vk(CC) {
      let {
        store: DC
      } = CC;
      const lC = (0, Yv.k)(tk, DC.get()),
        {
          openInGameMenuName: oC,
          openEverythingMenuName: aC
        } = (0, Ra.n)(["openInGameMenuName", "openEverythingMenuName"]),
        PC = lC && (0, RP.jsxs)("div", {
          className: na()("Baf2Toast", Ok[lC.style], {
            Swapped: lC.swapped,
            Leaving: lC.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === lC.style && (0, RP.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, RP.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, RP.jsx)(Za.b, {
              text: lC.text
            })
          })]
        }, lC.id);
      return null !== oC && null === aC ? (0, Jk.createPortal)((0, RP.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: PC
      }), document.body) : (0, RP.jsx)(sk.f, {
        children: PC
      })
    }
    const Hk = "baf2AreaView";
    class Wk {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.eK = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.eK = null
      }
      arrive(CC, DC) {
        DC && function(CC) {
          return "home" === CC.baf2AreaPlace && void 0 !== CC.baf2AreaNameText
        }(CC) ? this.eK = CC : this.show(CC)
      }
      release() {
        const CC = this.eK;
        null !== CC && this.show(CC)
      }
      show(CC) {
        this.clearTimer(), this.eK = null;
        const DC = void 0 === CC.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: CC,
          ms: DC
        }, this.zb(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zb()
        }), DC)
      }
      dispose() {
        this.clearTimer(), this.eK = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      zb() {
        da.h.zb(Hk, this.view, !0)
      }
    }

    function mk(CC) {
      var DC;
      let {
        store: lC
      } = CC;
      const {
        t: oC
      } = (0, Sa.E)(), aC = (0, Yv.k)(Hk, lC.get());
      if (!aC) return null;
      const {
        area: PC
      } = aC, AC = PC.baf2AreaResetMinutes;
      return (0, RP.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": PC.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${aC.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, RP.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), PC.baf2AreaHeading && (0, RP.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: oC(PC.baf2AreaHeading)
        }), (0, RP.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (DC = PC.baf2AreaNameText) && void 0 !== DC ? DC : oC(PC.baf2AreaName)
        }), PC.baf2AreaNote && (0, RP.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: oC(PC.baf2AreaNote)
        }), void 0 !== AC && (0, RP.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: oC("buildAFactory2Game:areaWildsReset", {
            time: iP(oC, 60 * AC)
          })
        })]
      }, aC.id)
    }
    const fk = "baf2GearGauge";
    class Gk {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      my(CC) {
        var DC;
        if (this.clearLinger(), null === CC.gearPowerKind) return void this.set(null);
        const lC = "jetpack" === CC.gearPowerKind && (oC = CC.gearChargeState, aC = CC.gearCharge, "flying" === oC || "charging" === oC || "outOfCharge" === oC || "ceiling" === oC || "offPlot" === oC || "noPower" === oC && aC <= 0);
        var oC, aC;
        const PC = !0 === (null === (DC = this.view) || void 0 === DC ? void 0 : DC.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          AC = lC || "jetpack" === CC.gearPowerKind && PC;
        this.set({
          gauge: CC,
          jetShown: AC
        }), AC && !lC && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(CC) {
        this.view = CC, da.h.zb(fk, CC, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const gk = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function zk(CC) {
      let {
        store: DC
      } = CC;
      const lC = (0, Yv.k)(fk, DC.get());
      return lC ? "jetpack" === lC.gauge.gearPowerKind ? (0, RP.jsx)(Yk, {
        view: lC
      }) : (0, RP.jsx)(Nk, {
        gauge: lC.gauge
      }) : null
    }

    function Yk(CC) {
      let {
        view: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), {
        gauge: oC
      } = DC, aC = oC.gearChargeMax > 0 ? Math.max(0, Math.min(1, oC.gearCharge / oC.gearChargeMax)) : 0, PC = gk[oC.gearChargeState], AC = PC ? lC(PC) : null;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2JetArc", {
          Shown: DC.jetShown,
          Low: aC < .2,
          Warm: aC >= .2 && aC < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - aC)
        },
        "aria-hidden": !DC.jetShown,
        children: [(0, RP.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, RP.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: pk,
            pathLength: 100
          }), (0, RP.jsx)("path", {
            className: "Baf2JetArcFill",
            d: pk,
            pathLength: 100
          })]
        }), (0, RP.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * aC), "%"]
        }), AC && (0, RP.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: AC
        })]
      })
    }

    function Nk(CC) {
      let {
        gauge: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), oC = function(CC, DC) {
        switch (DC.gearPowerKind) {
          case "skyPack":
            return CC("buildAFactory2Game:gearSkyPack", {
              charge: DC.gearCharge,
              max: DC.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return CC("buildAFactory2Game:gearIslandDraw", {
              power: YC(DC.gearIslandPower),
              cost: YC(DC.gearCostPerUse)
            });
          case "barrier":
            return CC("buildAFactory2Game:gearBarrier", {
              shield: Math.round(DC.gearCharge),
              max: DC.gearChargeMax,
              power: YC(DC.gearIslandPower)
            });
          default:
            return null
        }
      }(lC, DC);
      return null === oC ? null : (0, RP.jsx)(sk.f, {
        children: (0, RP.jsx)("div", {
          className: na()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === DC.gearChargeState || "outOfCharge" === DC.gearChargeState
          }),
          role: "status",
          children: oC
        })
      })
    }
    const pk = (() => {
      const CC = CC => {
        const DC = CC * Math.PI / 180;
        return `${(40*Math.cos(DC)).toFixed(2)} ${(40*Math.sin(DC)).toFixed(2)}`
      };
      return `M ${CC(160)} A 40 40 0 1 1 ${CC(380)}`
    })();
    class CQ {
      constructor(CC) {
        this.onElement = CC, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      my(CC) {
        let DC = CC.baf2LabelsReset || CC.baf2LabelsIsland !== this.island;
        DC && (this.labels.clear(), this.island = CC.baf2LabelsIsland);
        for (const [lC, oC, aC, PC, AC] of CC.baf2LabelsList) {
          const CC = `${lC},${oC},${aC}`,
            KC = this.labels.get(CC);
          null === PC ? DC = this.labels.delete(CC) || DC : KC && KC.item === PC && (KC.count === AC || KC.count >= 0 && AC >= 0) ? KC.count !== AC && (KC.count = AC, this.writeCount(CC, AC)) : (this.labels.set(CC, {
            key: CC,
            pos: [lC, oC, aC],
            item: PC,
            count: AC
          }), this.writeCount(CC, AC), DC = !0)
        }
        if (this.changes++, DC) {
          this.snapshot = [...this.labels.values()];
          for (const CC of this.listeners) CC()
        }
      }
      bindCount(CC) {
        const DC = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${CC}`;
        let lC = this.countRefs.get(DC);
        return lC || (lC = lC => {
          var oC, aC;
          lC ? (this.countElements.set(DC, lC), this.writeCount(CC, null !== (oC = null === (aC = this.labels.get(CC)) || void 0 === aC ? void 0 : aC.count) && void 0 !== oC ? oC : -1)) : (this.countElements.delete(DC), this.countRefs.delete(DC))
        }, this.countRefs.set(DC, lC)), lC
      }
      setCountWords(CC) {
        this.countWords = CC;
        for (const [DC, lC] of this.labels) this.writePart(`words|${DC}`, CC(lC.count), lC.count)
      }
      writeCount(CC, DC) {
        this.writePart(`bare|${CC}`, rP(DC), DC), this.countElements.has(`words|${CC}`) && this.writePart(`words|${CC}`, this.countWords(DC), DC)
      }
      writePart(CC, DC, lC) {
        const oC = this.countElements.get(CC);
        if (!oC || lC < 0) return;
        const aC = oC.firstChild;
        aC && 3 === aC.nodeType && !aC.nextSibling ? aC.nodeValue !== DC && (aC.nodeValue = DC) : oC.textContent !== DC && (oC.textContent = DC)
      }
      list() {
        return this.snapshot
      }
      at(CC) {
        return this.labels.get(`${CC[0]},${CC[1]},${CC[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      bind(CC) {
        let DC = this.refs.get(CC);
        return DC || (DC = DC => {
          const lC = this.elements.get(CC);
          var oC, aC;
          lC && (null === (oC = this.onElement) || void 0 === oC || oC.call(this, lC, !1));
          DC ? (this.elements.set(CC, DC), null === (aC = this.onElement) || void 0 === aC || aC.call(this, DC, !0)) : (this.elements.delete(CC), this.refs.delete(CC))
        }, this.refs.set(CC, DC)), DC
      }
      onAfterRender(CC, DC, lC, oC) {
        for (const aC of this.snapshot) {
          const PC = this.elements.get(aC.key);
          if (!PC) continue;
          if (oC(aC.key)) {
            (0, Ck.f)(PC, !0);
            continue
          }
          const AC = (0, Kk.c)(PC, CC, DC, aC.pos, 1.1, 24);
          AC && lC.add(AC, PC, 0, !1)
        }
      }
    }
    const DQ = (0, oC.memo)((function(CC) {
        let {
          item: DC
        } = CC;
        return (0, RP.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, RP.jsx)(sa.c, {
            itemName: DC,
            amount: 0
          })
        })
      })),
      lQ = (0, oC.memo)((function(CC) {
        let {
          label: DC,
          bindRef: lC,
          countRef: oC,
          wordsRef: aC
        } = CC;
        return (0, RP.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: lC,
          hidden: !0,
          children: [(0, RP.jsx)(DQ, {
            item: DC.item
          }), DC.count >= 0 && (0, RP.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, RP.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: aC
            }), (0, RP.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: oC
            })]
          })]
        })
      })),
      oQ = (0, oC.memo)((function(CC) {
        let {
          store: DC
        } = CC;
        const {
          t: lC
        } = (0, Sa.E)(), [aC, PC] = (0, oC.useState)((() => DC.list()));
        return (0, oC.useEffect)((() => (PC(DC.list()), DC.subscribe((() => {
          PC(DC.list())
        })))), [DC]), (0, oC.useEffect)((() => {
          DC.setCountWords((CC => lC("buildAFactory2Game:labelSiloCount", {
            count: rP(CC)
          })))
        }), [DC, lC]), (0, RP.jsx)("div", {
          className: "Baf2IslandLabels",
          children: aC.map((CC => -2 === CC.count ? null : (0, RP.jsx)(lQ, {
            label: CC,
            bindRef: DC.bind(CC.key),
            countRef: DC.bindCount(CC.key),
            wordsRef: DC.bindCount(CC.key, "words")
          }, CC.key)))
        })
      })),
      aQ = {
        read: () => !0,
        write: () => {}
      };

    function PQ(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }

    function AQ(CC) {
      let [DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC] = CC;
      const kC = void 0 === cC || void 0 === hC ? function(CC) {
        return [Math.floor((CC - 1) / 2), 0]
      }(PC) : [cC, hC];
      return {
        kind: 0 === LC ? "reactor" : "battery",
        box: Vl([DC, lC, oC], aC, PC, AC, KC, kC),
        formed: 1 === vC,
        level: bC
      }
    }
    class KQ {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aQ;
        this.guideSetting = CC, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = CC.read()
      }
      my(CC) {
        var DC;
        const lC = new Map;
        for (const oC of CC.baf2RxPlanList) {
          const CC = AQ(oC);
          lC.set(PQ(CC.box.ctrl), CC)
        }
        this.plans = lC, this.layouts = new Map((null !== (DC = CC.baf2RxLayouts) && void 0 !== DC ? DC : []).map((CC => {
          let [DC, lC, oC, aC] = CC;
          return [PQ([DC, lC, oC]), aC]
        }))), this.predicted.clear(), CC.baf2RxFormedAt && (this.formed = {
          ctrl: CC.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const oC of [...this.startersOff]) {
          const CC = lC.get(oC);
          CC && !CC.formed || this.startersOff.delete(oC)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((CC => this.planByKey(CC)))
      }
      planAt(CC) {
        return this.planByKey(PQ(CC))
      }
      predictSize(CC, DC) {
        this.predicted.set(PQ(CC), DC), this.changed()
      }
      unpredict(CC) {
        this.predicted.delete(PQ(CC)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(CC) {
        var DC;
        const lC = PQ(CC);
        return this.predicted.has(lC) ? null : null !== (DC = this.layouts.get(lC)) && void 0 !== DC ? DC : null
      }
      showsStarter(CC) {
        return !this.startersOff.has(PQ(CC))
      }
      setStarter(CC, DC) {
        const lC = PQ(CC);
        DC ? this.startersOff.delete(lC) : this.startersOff.add(lC), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(CC) {
        this.guide = CC, this.guideSetting.write(CC), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(CC) {
        const DC = this.plans.get(CC);
        if (!DC) return null;
        const lC = this.predicted.get(CC);
        return lC ? {
          ...DC,
          box: Wl(DC.box, DC.kind, lC[0], lC[1], lC[2])
        } : DC
      }
      changed() {
        this.version++;
        for (const CC of this.listeners) CC()
      }
    }
    var LQ = lC(226);
    const vQ = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];

    function bQ(CC, DC, lC, oC) {
      const aC = CC.length / 3;
      for (let PC = 0; PC < vQ.length / 3; PC++) CC.push(vQ[3 * PC] * oC[0] / 2 + lC[0], vQ[3 * PC + 1] * oC[1] / 2 + lC[1], vQ[3 * PC + 2] * oC[2] / 2 + lC[2]);
      for (let PC = aC; PC < aC + 24; PC += 4) DC.push(PC, PC + 1, PC + 2, PC, PC + 2, PC + 3)
    }

    function cQ(CC, DC, lC) {
      const oC = DC[0][0],
        aC = [],
        PC = [];
      for (const [AC, KC] of DC) bQ(aC, PC, [AC[0] - oC[0], AC[1] - oC[1], AC[2] - oC[2]], KC);
      return CC.createGameMesh({
        positions: aC,
        indices: PC
      }, lC, oC)
    }

    function hQ(CC, DC) {
      const lC = CC.w - 2,
        oC = CC.d - 2;
      return 1 === function(CC, DC, lC, oC) {
        const [aC, PC, AC] = CC;
        if (Number(aC <= 2) + Number(PC <= 2) + Number(AC <= 2) >= 2) return function(CC, DC, lC) {
          return (CC + DC + lC) % 2 === 0 ? 1 : 3
        }(DC, lC, oC);
        const [KC, LC] = aC >= PC && aC >= AC ? [lC, oC] : PC >= AC ? [DC, oC] : [DC, lC];
        return KC % 2 === 0 && LC % 2 === 0 ? 1 : 3
      }([lC, CC.h - 2, oC], DC % lC, Math.floor(DC / (lC * oC)), Math.floor(DC / lC) % oC) ? "rod" : "channel"
    }

    function kQ(CC, DC, lC) {
      if ("reactor" !== CC.kind || CC.formed || !DC) return !1;
      const oC = Gl(CC.box);
      for (let aC = 0; aC < oC; aC++) {
        const CC = lC(aC);
        if (null !== CC && Zl(CC)) return !1
      }
      return !0
    }

    function QQ(CC, DC, lC, oC, aC) {
      var PC;
      let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const KC = Co(CC.box, DC),
        LC = Po(CC.kind, KC, lC);
      if ("wrong" === LC || "blocked" === LC) return "wrong";
      if (!aC) return null;
      if ("inside" === KC && "reactor" === CC.kind && "Air" === Ul(lC)) {
        if (null !== AC) {
          var vC;
          const lC = gc[zc(AC, Do(CC.box, DC))];
          return lC && null !== (vC = RL(lC)) && void 0 !== vC ? vC : null
        }
        if (oC) return hQ(CC.box, Do(CC.box, DC))
      }
      if ("missing" !== LC) return null;
      const bC = Ao(CC.kind, KC);
      return null === bC ? null : null !== (PC = RL(bC)) && void 0 !== PC ? PC : null
    }
    const rQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yQ(CC, DC, lC) {
      const oC = lC => {
        const oC = DC(Nl(CC.box, lC));
        return null !== oC && function(CC, DC) {
          return "reactor" !== CC.kind || DC !== zl(CC.box) && "inside" !== Co(CC.box, DC)
        }(CC, lC) && "ok" !== Po(CC.kind, Co(CC.box, lC), oC)
      };
      if (lC) {
        const PC = pl(CC.box, [Math.floor(lC[0]), Math.floor(lC[1]), Math.floor(lC[2])]);
        if (PC >= 0 && (oC(PC) || (aC = PC, "reactor" === CC.kind && "inside" === Co(CC.box, aC) && "Air" === DC(Nl(CC.box, aC))))) return PC
      }
      var aC;
      const PC = Gl(CC.box);
      for (let AC = 0; AC < PC; AC++)
        if (oC(AC)) return AC;
      return -1
    }

    function iQ(CC, DC) {
      return Math.floor(DC / (CC.w * CC.d))
    }

    function XQ(CC, DC, lC) {
      return lC >= 0 && iQ(CC, DC) > iQ(CC, lC)
    }

    function RQ(CC, DC) {
      return DC >= 0 && CC.h >= 3 && iQ(CC, DC) === CC.h - 1
    }

    function EQ(CC) {
      const DC = Ul(CC);
      return DC === Xl || "Collider" === DC || "Laser" === DC || DC.startsWith("_Collider ")
    }

    function xQ(CC, DC, lC, oC) {
      if (oC(CC)) return null;
      if (!rQ.every((DC => {
          let [oC, aC, PC] = DC;
          const AC = lC([CC[0] + oC, CC[1] + aC, CC[2] + PC]);
          return null !== AC && !tl("reactor", AC) && "reactor" !== Tl(AC)
        }))) return null;
      const aC = Fl("reactor").min,
        PC = Vl([CC[0], CC[1], CC[2]], function(CC, DC) {
          const lC = DC[0] - (CC[0] + .5),
            oC = DC[2] - (CC[2] + .5);
          return Math.abs(lC) >= Math.abs(oC) ? lC >= 0 ? 2 : 4 : oC >= 0 ? 1 : 3
        }(CC, DC), aC, aC, aC, Hl("reactor", aC)),
        AC = zl(PC);
      let KC = !0;
      for (let LC = 0; LC < Gl(PC) && KC; LC++) {
        if (LC === AC) continue;
        const CC = Nl(PC, LC),
          DC = lC(CC);
        KC = !oC(CC) && (null === DC || !EQ(DC))
      }
      return {
        box: PC,
        fits: KC
      }
    }
    const nQ = XL,
      wQ = "baf2Goal",
      uQ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      jQ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      SQ = .4;

    function BQ(CC, DC) {
      let [lC, oC, aC] = CC;
      const PC = SL([lC - .02, oC - .02, aC - .02], [lC + 1.02, oC + 1.02, aC + 1.02], .07);
      return DC && (PC.push([
        [lC + .5, oC + 1 + .7, aC + .5],
        [.08, 1.4, .08]
      ]), PC.push([
        [lC + .5, oC + 1 + 1.4 + .2, aC + .5],
        [SQ, SQ, SQ]
      ])), PC
    }

    function sQ(CC, DC) {
      let [lC, oC, aC] = DC;
      return CC.isBlockInLoadedChunk(lC, oC, aC) ? CC.blockIdToBlockName(CC.getBlockId(lC, oC, aC)) : null
    }
    let ZQ = null;
    const UQ = new Set;
    let TQ = null;

    function dQ(CC) {
      ZQ = CC;
      for (const DC of UQ) DC(CC)
    }
    class MQ {
      constructor(CC) {
        var DC;
        this.plans = CC, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (DC = CC => {
          var DC, lC;
          this.setGoal(null !== (DC = null === CC || void 0 === CC ? void 0 : CC.goal) && void 0 !== DC ? DC : null, null !== (lC = null === CC || void 0 === CC ? void 0 : CC.startsBattery) && void 0 !== lC && lC)
        }, TQ ??= [da.h.subscribe("setDirectionArrow", (CC => {
          let {
            id: DC,
            position: lC,
            text: oC
          } = CC;
          DC === wQ && dQ({
            goal: [Math.floor(lC[0]), Math.floor(lC[1]), Math.floor(lC[2])],
            startsBattery: JSON.stringify(null !== oC && void 0 !== oC ? oC : null).includes("arrowStartBattery")
          })
        })), da.h.subscribe("clearDirectionArrow", (CC => {
          let {
            id: DC
          } = CC;
          null !== DC && DC !== wQ || dQ(null)
        }))], UQ.add(DC), DC(ZQ), () => {
          UQ.delete(DC)
        })
      }
      onAfterRender(CC, DC) {
        const lC = performance.now();
        if (this.cues.length > 0) {
          const DC = .55 + .45 * Math.sin(lC / 1100 * Math.PI * 2);
          for (const lC of this.cues) CC.setGameMesh(lC, {
            visibility: DC
          })
        }
        if (lC - this.lastCheckMs < 150) return;
        this.lastCheckMs = lC;
        const oC = this.plans.all().filter((CC => {
            const [lC, oC, aC] = CC.box.ctrl;
            return (!CC.formed || null !== this.plans.layoutOf(CC.box.ctrl)) && (lC - DC[0]) ** 2 + (oC - DC[1]) ** 2 + (aC - DC[2]) ** 2 <= 2304
          })),
          aC = function(CC, DC) {
            const lC = LQ.c.kc,
              oC = new Map;
            for (const PC of DC) {
              const DC = Nl(PC.box, 0),
                AC = Nl(PC.box, Gl(PC.box) - 1),
                KC = [Math.min(DC[0], AC[0]), Math.min(DC[1], AC[1]), Math.min(DC[2], AC[2])].map((CC => Math.floor(CC / lC))),
                LC = [Math.max(DC[0], AC[0]), Math.max(DC[1], AC[1]), Math.max(DC[2], AC[2])].map((CC => Math.floor(CC / lC)));
              for (let lC = KC[0]; lC <= LC[0]; lC++)
                for (let DC = KC[1]; DC <= LC[1]; DC++)
                  for (let PC = KC[2]; PC <= LC[2]; PC++) {
                    var aC;
                    oC.set(`${lC},${DC},${PC}`, null !== (aC = CC.getChunkVersion(lC, DC, PC)) && void 0 !== aC ? aC : -1)
                  }
            }
            return oC
          }(CC, oC);
        this.plans.getVersion() === this.storeVersion && (function(CC, DC) {
          if (CC.size !== DC.size) return !1;
          for (const [lC, oC] of CC)
            if (DC.get(lC) !== oC) return !1;
          return !0
        }(aC, this.chunkVersions) || lC - this.lastRescanMs < 600) || (this.lastRescanMs = lC, this.storeVersion = this.plans.getVersion(), this.chunkVersions = aC, this.redraw(CC, oC))
      }
      dispose(CC) {
        this.unwatch(), ZQ = null, this.clearMeshes(CC), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(CC, DC) {
        var lC;
        (null === CC || void 0 === CC ? void 0 : CC.join()) === (null === (lC = this.goal) || void 0 === lC ? void 0 : lC.join()) && DC === this.startsBattery || (this.goal = CC, this.startsBattery = DC, this.storeVersion = -1)
      }
      redraw(CC, DC) {
        const lC = DC => sQ(CC, DC),
          oC = new Map,
          aC = [],
          PC = this.plans.guideOn();
        for (const vC of DC) {
          const CC = PC && kQ(vC, this.plans.showsStarter(vC.box.ctrl), (CC => lC(Nl(vC.box, CC)))),
            DC = "reactor" === vC.kind ? this.plans.layoutOf(vC.box.ctrl) : null,
            AC = PC && !vC.formed ? yQ(vC, lC, this.goal) : -1;
          AC >= 0 && aC.push([Nl(vC.box, AC), RQ(vC.box, AC)]);
          const KC = Gl(vC.box);
          for (let aC = 0; aC < KC; aC++) {
            const KC = Nl(vC.box, aC),
              LC = lC(KC),
              bC = null === LC ? null : QQ(vC, aC, LC, CC, PC, DC);
            if (null !== bC) {
              const CC = "wrong" !== bC && XQ(vC.box, aC, AC),
                DC = CC ? `${bC}Dim` : bC;
              let lC = oC.get(DC);
              lC || (lC = {
                draw: {
                  ghost: bC,
                  dim: CC
                },
                list: []
              }, oC.set(DC, lC)), lC.list.push(KC)
            }
          }
        }
        if (PC && this.startsBattery && this.goal) {
          const [CC, DC, aC] = this.goal, PC = [];
          for (const [oC, AC, KC] of uQ) {
            const LC = [CC + oC, DC + AC, aC + KC];
            "Air" === lC(LC) && PC.push(LC)
          }
          if (PC.length > 0) {
            var AC;
            const CC = null !== (AC = oC.get("cell")) && void 0 !== AC ? AC : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            CC.list.push(...PC), oC.set("cell", CC)
          }
        }
        const KC = [...oC.keys()].sort(),
          LC = [...KC.map((CC => `${CC}:${oC.get(CC).list.join(";")}`)), `cue:${aC.join(";")}`].join("|");
        if (LC !== this.shownKey) {
          this.shownKey = LC, this.clearMeshes(CC);
          for (const DC of KC) {
            const {
              draw: lC,
              list: aC
            } = oC.get(DC);
            this.meshes.push(this.build(CC, lC, aC))
          }
          for (const [DC, lC] of aC) this.cues.push(cQ(CC, BQ(DC, lC), jQ))
        }
      }
      build(CC, DC, lC) {
        let {
          ghost: oC,
          dim: aC
        } = DC;
        const {
          size: PC,
          colour: AC,
          alpha: KC
        } = nQ[oC], LC = lC[0], vC = [], bC = [];
        for (const [cC, hC, kC] of lC) bQ(vC, bC, [cC - LC[0] + .5, hC - LC[1] + .5, kC - LC[2] + .5], [PC, PC, PC]);
        return CC.createGameMesh({
          positions: vC,
          indices: bC
        }, {
          rgb: AC,
          alpha: KC * (aC ? .3 : 1)
        }, LC)
      }
      clearMeshes(CC) {
        for (const DC of [...this.meshes, ...this.cues]) CC.disposeGameMesh(DC);
        this.meshes = [], this.cues = []
      }
    }
    const IQ = [.56, .83, 1],
      eQ = [1, .3, .25];
    class qQ {
      constructor(CC) {
        this.plans = CC, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(CC, DC, lC) {
        var oC;
        const aC = performance.now();
        if (aC - this.lastCheckMs < 150) return;
        this.lastCheckMs = aC;
        const PC = DC => sQ(CC, DC),
          AC = null === (oC = CC.joC(DC)) || void 0 === oC ? void 0 : oC.name,
          KC = AC && "Reactor Frame" === Ul(AC) ? CC.getTargetedBlock() : null,
          LC = KC ? [KC.Ry[0], KC.Ry[1], KC.Ry[2]] : null,
          vC = null !== LC && "Air" === PC(LC) && LC.every(((CC, DC) => Math.abs(CC + .5 - lC[DC]) <= 8)) ? xQ(LC, lC, PC, (CC => this.inPlan(CC))) : null,
          bC = vC ? `${vC.box.ctrl.join()}|${vC.box.rot}|${vC.fits}` : "";
        bC !== this.shownKey && this.show(CC, bC, vC)
      }
      dispose(CC) {
        this.clear(CC), this.shownKey = ""
      }
      inPlan(CC) {
        return this.plans.all().some((DC => pl(DC.box, CC) >= 0))
      }
      show(CC, DC, lC) {
        if (this.clear(CC), this.shownKey = DC, !lC) return;
        const {
          box: oC,
          fits: aC
        } = lC, PC = aC ? IQ : eQ, {
          lo: AC,
          hi: KC
        } = jL(oC);
        this.meshes.push(cQ(CC, SL(AC, KC, .05), {
          rgb: PC,
          alpha: 1
        }));
        const LC = [],
          vC = Nl(oC, 0)[1];
        for (let bC = 0; bC < oC.w * oC.d; bC++) {
          const [CC, , DC] = Nl(oC, bC);
          LC.push([
            [CC + .5, vC + .02 + .01, DC + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push(cQ(CC, LC, {
          rgb: PC,
          alpha: .25
        }))
      }
      clear(CC) {
        for (const DC of this.meshes) CC.disposeGameMesh(DC);
        this.meshes = []
      }
    }
    const tQ = "buildAFactory2Game:";

    function FQ(CC, DC, lC) {
      const oC = CC => {
          const [lC, oC, aC] = CC.box.ctrl;
          return lC === DC[0] && oC === DC[1] && aC === DC[2]
        },
        aC = CC.find((CC => oC(CC) || pl(CC.box, DC) >= 0));
      if (!aC) return null;
      const PC = function(CC, DC, lC) {
        const {
          w: oC,
          h: aC,
          d: PC
        } = CC.box, AC = "reactor" === CC.kind ? `${tQ}rxTitle` : `${tQ}batTitle`;
        if (CC.formed) return {
          key: `${tQ}lookPlanFormed`,
          kindKey: AC,
          w: oC,
          h: aC,
          d: PC,
          count: 0
        };
        let KC = 0,
          LC = 0;
        for (let bC = 0; bC < Gl(CC.box); bC++) {
          const DC = lC(Nl(CC.box, bC)),
            oC = null === DC ? "ok" : Po(CC.kind, Co(CC.box, bC), DC);
          KC += "missing" === oC ? 1 : 0, LC += "wrong" === oC || "blocked" === oC ? 1 : 0
        }
        const vC = function(CC, DC, lC) {
          if (DC < 0 || null === lC) return;
          const oC = Co(CC.box, DC),
            aC = Po(CC.kind, oC, lC);
          return "blocked" === aC ? `${tQ}lookWhy_blocked` : "wrong" === aC ? "ctrl" === oC ? `${tQ}lookWhy_ctrl` : `${tQ}lookWhy_reactor_${oC}` : void 0
        }(CC, pl(CC.box, DC), lC([DC[0], DC[1], DC[2]]));
        if (KC > 0) return {
          key: `${tQ}lookPlanToBuild`,
          kindKey: AC,
          w: oC,
          h: aC,
          d: PC,
          count: KC,
          why: vC
        };
        if (LC > 0) return {
          key: `${tQ}lookPlanTakeOut`,
          kindKey: AC,
          w: oC,
          h: aC,
          d: PC,
          count: LC,
          why: vC
        };
        return {
          key: "reactor" === CC.kind ? `${tQ}lookPlanNoRods` : `${tQ}lookPlanDone`,
          kindKey: AC,
          w: oC,
          h: aC,
          d: PC,
          count: 0
        }
      }(aC, DC, lC);
      return "reactor" === aC.kind && oC(aC) ? {
        ...PC,
        ctrl: !0
      } : PC
    }

    function JQ(CC, DC) {
      return CC === DC || null !== CC && null !== DC && CC.key === DC.key && CC.kindKey === DC.kindKey && CC.w === DC.w && CC.h === DC.h && CC.d === DC.d && CC.count === DC.count && CC.why === DC.why && CC.ctrl === DC.ctrl
    }

    function OQ() {
      return performance.now()
    }
    class VQ {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OQ;
        this.ticket = CC, this.sent = DC, this.backstopMs = lC, this.now = oC, this.queuedAt = void 0, this.queuedAt = oC()
      }
      answered() {
        const CC = this.now(),
          DC = this.sent.leftAt(this.ticket);
        return null !== DC && CC - DC > 4e3 || CC - this.queuedAt > this.backstopMs
      }
      age() {
        return this.now() - this.queuedAt
      }
    }
    class HQ {
      constructor() {
        this.echoes = []
      }
      add(CC) {
        this.echoes = this.echoes.filter((CC => !CC.answered())), this.echoes.push(CC)
      }
      answered() {
        var CC, DC;
        return null === (CC = null === (DC = this.echoes.at(-1)) || void 0 === DC ? void 0 : DC.answered()) || void 0 === CC || CC
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((CC => CC.answered()))
      }
      age() {
        var CC, DC;
        return null !== (CC = null === (DC = this.echoes.at(-1)) || void 0 === DC ? void 0 : DC.age()) && void 0 !== CC ? CC : null
      }
      clear() {
        this.echoes = []
      }
    }
    class WQ {
      constructor(CC) {
        this.send = CC, this.value = null, this.sent = null, this.echoes = new HQ, this.down = !1, this.timer = null
      }
      shown(CC) {
        return null === this.value ? CC : this.down || this.value !== this.sent ? this.value : CC === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), CC) : this.value
      }
      pendingFor(CC) {
        return null !== this.value && this.value === this.sent && CC !== this.value ? this.echoes.age() : null
      }
      assume(CC, DC) {
        this.disarm(), this.down = !1, this.value = CC, this.sent = CC, this.echoes.clear(), this.echoes.add(DC)
      }
      press() {
        this.down = !0
      }
      drag(CC) {
        this.value = CC, this.arm(this.down ? 1e3 : 400)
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
      arm(CC) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), CC)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class mQ {
      constructor() {
        this.pending = new Map
      }
      set(CC, DC, lC) {
        var oC;
        const aC = null !== (oC = this.pending.get(CC)) && void 0 !== oC ? oC : {
          on: DC,
          echoes: new HQ
        };
        aC.on = DC, aC.echoes.add(lC), this.pending.set(CC, aC)
      }
      shown(CC) {
        let DC = CC;
        for (const [lC, {
            on: oC,
            echoes: aC
          }] of this.pending) 0 !== (CC & lC) === oC && aC.agreeCounts() || aC.answered() ? this.pending.delete(lC) : DC = oC ? DC | lC : DC & ~lC;
        return DC
      }
      pendingMask() {
        let CC = 0;
        for (const DC of this.pending.keys()) CC |= DC;
        return CC
      }
      pendingFor(CC) {
        let DC = null;
        for (const [oC, {
            on: aC,
            echoes: PC
          }] of this.pending) {
          if (void 0 !== CC && 0 !== (CC & oC) === aC) continue;
          const AC = PC.age();
          var lC;
          if (null !== AC) DC = Math.max(null !== (lC = DC) && void 0 !== lC ? lC : 0, AC)
        }
        return DC
      }
      clear() {
        this.pending.clear()
      }
    }
    class fQ {
      constructor() {
        this.dims = null, this.echoes = new HQ, this.unmet = null
      }
      shown(CC) {
        var DC;
        return this.dims && (GQ(this.dims, CC) && this.echoes.agreeCounts() || this.echoes.answered()) && (GQ(this.dims, CC) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (DC = this.dims) && void 0 !== DC ? DC : CC
      }
      takeUnmet() {
        const CC = this.unmet;
        return this.unmet = null, CC
      }
      set(CC, DC) {
        this.dims = CC, this.echoes.add(DC)
      }
      pendingFor(CC) {
        return null === this.dims || CC && GQ(this.dims, CC) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function GQ(CC, DC) {
      return CC[0] === DC[0] && CC[1] === DC[1] && CC[2] === DC[2]
    }
    class gQ {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OQ;
        this.now = CC, this.taps = new Map
      }
      tap(CC, DC, lC) {
        return !this.busy(CC) && (this.taps.set(CC, {
          at: this.now(),
          done: DC
        }), lC(), !0)
      }
      settle(CC) {
        for (const [DC, lC] of [...this.taps]) lC.done(CC) && this.taps.delete(DC)
      }
      busy(CC) {
        const DC = this.taps.get(CC);
        return !!DC && (!(this.now() - DC.at >= 3e3) || (this.taps.delete(CC), !1))
      }
      busyIds() {
        const CC = new Set;
        for (const DC of [...this.taps.keys()]) this.busy(DC) && CC.add(DC);
        return CC
      }
      clear() {
        this.taps.clear()
      }
    }

    function zQ(CC) {
      return {
        send: DC => CC.track(DC),
        sendUrgent: (DC, lC) => CC.track(DC, {
          urgent: !0,
          supersedes: lC
        }),
        leftAt: DC => CC.leftAt(DC),
        holdReserve: () => CC.holdUrgentReserve(),
        answerMs: BA
      }
    }

    function YQ() {
      return performance.now()
    }

    function NQ(CC) {
      const DC = CC.baf2RxNeed.map((CC => {
        let [DC, lC] = CC;
        return [DC, lC]
      }));
      return JSON.stringify([CC.baf2RxFormed, DC, CC.baf2RxBad, CC.baf2RxCells])
    }

    function pQ(CC, DC) {
      const lC = 0 !== (DC & hD),
        oC = 0 !== (CC.baf2RxFlags & hD);
      return !lC || oC || "running" !== CC.baf2RxState && "idle" !== CC.baf2RxState ? !lC && oC && "scram" === CC.baf2RxState && CC.baf2RxFuel > 0 ? "idle" : CC.baf2RxState : "scram"
    }

    function Cr(CC) {
      return JSON.stringify([CC.baf2BatFormed, CC.baf2BatNeed, CC.baf2BatBad])
    }

    function Dr(CC) {
      return CC.join(",")
    }
    class lr {
      constructor() {
        this.listeners = new Set
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class or {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(CC, DC) {
        this.lastAt = CC, this.lastUntil = CC + DC
      }
      answered(CC) {
        return this.lastAt >= CC || CC < this.lastUntil
      }
    }
    class ar {
      constructor(CC, DC) {
        this.link = CC, this.now = DC, this.hold = new fQ, this.picked = null, this.notTaken = null
      }
      shown(CC) {
        const DC = this.hold.shown(CC);
        if (this.hold.takeUnmet() && this.picked) {
          var lC;
          const {
            plans: DC,
            ctrl: oC,
            at: aC
          } = this.picked;
          this.picked = null, DC.unpredict(oC), null === (lC = this.notTaken) || void 0 === lC || lC.call(this, CC, aC)
        }
        return DC
      }
      pendingFor(CC) {
        return this.hold.pendingFor(CC)
      }
      yk(CC, DC, lC) {
        CC.predictSize(DC, lC), this.picked = {
          plans: CC,
          ctrl: DC,
          at: this.now()
        };
        const oC = this.link.send(cD(DC, "plan", ...lC));
        this.hold.set(lC, new VQ(oC, this.link, this.link.answerMs, this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Pr {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YQ;
        this.plans = CC, this.readInterior = DC, this.link = lC, this.now = oC, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new mQ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new lr, this.redraw = null, this.releaseReserve = null, this.size = new ar(lC, oC), this.oneShots = new gQ(oC), this.throttle = new WQ((CC => this.echo(this.link.send(this.command("throttle", CC)))))
      }
      set(CC) {
        !CC.baf2RxOpen && this.raw && Dr(this.raw.baf2RxAt) === Dr(CC.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(CC), this.zb(CC)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(CC) {
        this.size.notTaken = CC
      }
      resize(CC) {
        this.raw && (this.size.yk(this.plans, this.raw.baf2RxAt, CC), this.zb(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const CC = this.raw.baf2RxAt;
        this.plans.setStarter(CC, !this.plans.showsStarter(CC)), this.zb(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.zb(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.zb(this.raw)
      }
      send(CC) {
        if (this.raw) {
          for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
          this.link.send(this.command(CC, ...lC))
        }
      }
      tap(CC, DC) {
        this.raw && this.oneShots.tap(CC, function(CC, DC) {
          if ("start" === CC) return CC => 0 === (CC.baf2RxFlags & hD);
          if ("odConfirm" === CC) return CC => 0 !== (CC.baf2RxFlags & kD);
          const lC = NQ(DC);
          return CC => NQ(CC) !== lC
        }(CC, this.raw), DC) && ("start" === CC && (this.startedAt = this.now()), this.zb(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(hD, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(CC, DC) {
        if (!this.raw) return;
        const lC = CC === hD ? this.command(DC ? "scram" : "start") : this.command("od", DC ? 1 : 0),
          oC = DC && CC === hD,
          aC = `${bD} ${this.raw.baf2RxAt.join(" ")} `,
          PC = this.echo(oC ? this.link.sendUrgent(lC, (CC => {
            const DC = CC.startsWith(aC) ? CC.slice(aC.length).split(" ")[0] : null;
            return "throttle" === DC || "start" === DC
          })) : this.link.send(lC));
        this.flags.set(CC, DC, PC), oC && this.throttle.assume(0, PC), this.zb(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(CC) {
        this.throttle.drag(CC), this.raw && this.zb(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.zb(this.raw)
      }
      subscribe(CC) {
        return this.listeners.subscribe(CC)
      }
      opened() {
        this.releaseReserve ??= this.link.holdReserve()
      }
      closed() {
        var CC;
        this.throttle.release(), null === (CC = this.releaseReserve) || void 0 === CC || CC.call(this), this.releaseReserve = null
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      command(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        return cD(this.raw.baf2RxAt, CC, ...lC)
      }
      echo(CC) {
        return new VQ(CC, this.link, this.link.answerMs, this.now)
      }
      zb(CC) {
        var DC;
        this.raw = CC;
        const lC = this.flags.shown(CC.baf2RxFlags),
          oC = {
            ...CC,
            baf2RxFlags: lC,
            baf2RxTarget: this.throttle.shown(CC.baf2RxTarget),
            baf2RxState: pQ(CC, lC)
          },
          aC = this.size.shown(oC.baf2RxDims),
          PC = this.throttle.pendingFor(),
          AC = [this.throttle.pendingFor(CC.baf2RxTarget), this.flags.pendingFor(CC.baf2RxFlags), this.size.pendingFor(CC.baf2RxDims)].filter((CC => null !== CC)),
          KC = AC.length > 0 ? Math.max(...AC) : null,
          LC = this.oneShots.busyIds(),
          vC = oC.baf2RxAt;
        let bC, cC, hC = null,
          kC = [Math.max(0, aC[0] - 2), Math.max(0, aC[1] - 2), Math.max(0, aC[2] - 2)];
        if (oC.baf2RxFormed) {
          const [CC, DC, lC] = oC.baf2RxDims;
          kC = [Math.max(0, CC - 2), Math.max(0, DC - 2), Math.max(0, lC - 2)], bC = Array.from(oC.baf2RxCells, Number), cC = `${kC.join(",")}:${oC.baf2RxCells}`
        } else {
          var QC;
          const CC = null === (QC = this.plans.planAt(vC)) || void 0 === QC ? void 0 : QC.box,
            DC = CC ? Wl(CC, "reactor", ...aC) : Vl(vC, 1, ...aC, Hl("reactor", aC[0])),
            lC = this.readInterior(DC);
          hC = GK(kC, lC), bC = lC, cC = `${kC.join(",")}:${lC.join("")}`
        }(null === (DC = this.looksOf) || void 0 === DC ? void 0 : DC.key) !== cC && (this.looksOf = {
          key: cC,
          looks: CL(kC, bC)
        }), this.view = {
          status: oC,
          dims: aC,
          plan: hC,
          inner: kC,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(vC),
          odConfirmed: this.odConfirmed || 0 !== (oC.baf2RxFlags & RD),
          guide: this.plans.guideOn(),
          throttlePending: null !== PC,
          pendingFlags: this.flags.pendingMask(),
          waiting: null !== KC && KC >= 5e3,
          busy: LC,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (null !== KC || LC.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.zb(this.raw)
        }), 250))
      }
    }
    class Ar {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YQ;
        this.plans = CC, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new lr, this.redraw = null, this.size = new ar(DC, lC), this.oneShots = new gQ(lC)
      }
      set(CC) {
        !CC.baf2BatOpen && this.view && Dr(this.view.status.baf2BatAt) === Dr(CC.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(CC), this.zb(CC)
      }
      tap(CC, DC) {
        if (!this.view) return;
        const lC = Cr(this.view.status);
        this.oneShots.tap(CC, (CC => Cr(CC) !== lC), DC) && this.zb(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(CC) {
        this.size.notTaken = CC
      }
      resize(CC) {
        this.view && (this.size.yk(this.plans, this.view.status.baf2BatAt, CC), this.zb(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.zb(this.view.status)
      }
      subscribe(CC) {
        return this.listeners.subscribe(CC)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      zb(CC) {
        const DC = this.size.shown(CC.baf2BatDims),
          lC = this.oneShots.busyIds();
        this.view = {
          status: CC,
          dims: DC,
          mc: QL(DC, CC.baf2BatDims) ? CC.baf2BatCapacity : oL(...DC),
          guide: this.plans.guideOn(),
          busy: lC
        }, this.listeners.notify(), lC.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.zb(this.view.status)
        }), 250))
      }
    }
    const Kr = "buildAFactory2Game:";

    function Lr() {
      var CC;
      const DC = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!DC) return null;
      const lC = DC.querySelector(".ExitButton");
      return function(CC, DC) {
        const lC = DC ? DC.left - 8 : CC.right;
        return {
          left: CC.left,
          top: CC.top,
          width: Math.max(0, lC - CC.left),
          height: CC.height
        }
      }(DC.getBoundingClientRect(), null !== (CC = null === lC || void 0 === lC ? void 0 : lC.getBoundingClientRect()) && void 0 !== CC ? CC : null)
    }
    const vr = (0, oC.memo)((function(CC) {
      let {
        store: DC
      } = CC;
      const {
        t: lC
      } = (0, Sa.E)(), [aC, PC] = (0, oC.useState)((() => DC.get())), [AC, KC] = (0, oC.useState)((() => performance.now()));
      (0, oC.useEffect)((() => (PC(DC.get()), DC.subscribe((() => {
        PC(DC.get()), KC(performance.now())
      })))), [DC]);
      const {
        alarm: LC,
        boomAt: vC
      } = aC, bC = null !== LC && null !== LC.secs, [cC, hC] = (0, oC.useState)(null);
      (0, oC.useEffect)((() => {
        if (!bC) return;
        hC(Lr());
        const CC = setInterval((() => {
          KC(performance.now()), hC(Lr())
        }), 250);
        return () => {
          clearInterval(CC)
        }
      }), [bC]);
      const [kC, QC] = (0, oC.useState)(!1);
      return (0, oC.useEffect)((() => {
        if (vC === -1 / 0) return;
        QC(!0);
        const CC = setTimeout((() => {
          QC(!1)
        }), 1300);
        return () => {
          clearTimeout(CC)
        }
      }), [vC]), (0, RP.jsxs)(RP.Fragment, {
        children: [null !== LC && (0, RP.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: lC(LC.hot ? `${Kr}rxAlarmSiren` : `${Kr}rxAlarmDamaged`, {
            amount: String(LC.damage)
          })
        }), null !== LC && null !== LC.secs && (0, RP.jsx)("div", {
          className: cC ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== cC && void 0 !== cC ? cC : void 0,
          "aria-live": "assertive",
          children: lC(`${Kr}rxAlarmCountdown`, {
            amount: String((rC = LC.secs, yC = AC - LC.receivedAt, Math.max(1, Math.ceil(rC - yC / 1e3))))
          })
        }), kC && (0, RP.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var rC, yC
    }));
    class br {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      my(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const lC = CC.baf2RxAlarmAt.join(",");
        let oC = this.snapshot.boomAt;
        if (CC.baf2RxAlarmBoom) this.byReactor.delete(lC), oC = DC;
        else if (CC.baf2RxAlarmDamage <= 0) this.byReactor.delete(lC);
        else {
          var aC;
          this.byReactor.set(lC, {
            damage: CC.baf2RxAlarmDamage,
            secs: null !== (aC = CC.baf2RxAlarmSecs) && void 0 !== aC ? aC : null,
            hot: !0 === CC.baf2RxAlarmHot,
            receivedAt: DC
          })
        }
        this.zb(oC)
      }
      retain(CC) {
        let DC = !1;
        for (const lC of [...this.byReactor.keys()]) CC.has(lC) || (this.byReactor.delete(lC), DC = !0);
        DC && this.zb(this.snapshot.boomAt)
      }
      has(CC) {
        return this.byReactor.has(CC)
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      zb(CC) {
        let DC = null;
        for (const lC of this.byReactor.values())(!DC || lC.damage > DC.damage) && (DC = lC);
        this.snapshot = {
          alarm: DC,
          boomAt: CC
        };
        for (const lC of this.listeners) lC()
      }
    }
    const cr = {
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

    function hr(CC) {
      return [CC[0], CC[1], CC[2]]
    }

    function kr(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }
    class Qr {
      constructor(CC) {
        if (this.plans = CC, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var CC;
            return {
              active: this.glows.flatMap((CC => {
                let {
                  record: DC
                } = CC;
                return DC ? [DC] : []
              })),
              log: [...null !== (CC = this.devLog) && void 0 !== CC ? CC : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var CC;
        return null !== (CC = this.devLog) && void 0 !== CC ? CC : []
      }
      check(CC, DC, lC) {
        const oC = new Set(DC.map((CC => kr(CC.box.ctrl))));
        for (const AC of function(CC, DC) {
            const lC = [],
              oC = new Map(CC);
            CC.clear();
            for (const aC of DC) {
              const DC = PQ(aC.box.ctrl),
                PC = aC.formed ? aC.level : 0;
              CC.set(DC, PC), PC > 0 && 0 === oC.get(DC) && lC.push(aC)
            }
            return lC
          }(this.levels, this.plans.all())) oC.has(kr(AC.box.ctrl)) && this.show(CC, AC, "on", lC);
        const aC = this.plans.lastFormed();
        if (null === aC || aC.receivedAt <= this.flashedAt) return null;
        this.flashedAt = aC.receivedAt;
        const PC = function(CC, DC) {
          var lC;
          const oC = PQ(CC);
          return null !== (lC = DC.find((CC => PQ(CC.box.ctrl) === oC))) && void 0 !== lC ? lC : null
        }(aC.ctrl, DC);
        return PC && this.show(CC, PC, "formed", lC), PC
      }
      fade(CC, DC) {
        0 !== this.glows.length && (this.glows = this.glows.filter((lC => {
          let {
            mesh: oC,
            glow: aC,
            startMs: PC,
            record: AC
          } = lC;
          const KC = (DC - PC) / cr[aC].ms;
          return KC >= 1 ? (CC.disposeGameMesh(oC), AC && (AC.endMs = DC), !1) : (CC.setGameMesh(oC, {
            visibility: "formed" === aC ? 1 - KC : Math.sin(Math.PI * KC)
          }), !0)
        })))
      }
      dispose(CC) {
        for (const {
            mesh: lC
          }
          of this.glows) CC.disposeGameMesh(lC);
        this.glows = [], this.levels.clear();
        const DC = "undefined" !== typeof window ? window : null;
        (null === DC || void 0 === DC ? void 0 : DC.baf2Glows) === this.devAccessor && delete DC.baf2Glows
      }
      show(CC, DC, lC, oC) {
        const {
          lo: aC,
          hi: PC
        } = jL(DC.box);
        let AC = null;
        this.devLog && (AC = {
          glow: lC,
          ctrl: hr(DC.box.ctrl),
          lo: hr(aC),
          hi: hr(PC),
          startMs: oC,
          endMs: null
        }, this.devLog.push(AC), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(CC, lC, SL(aC, PC, cr[lC].thick)),
          glow: lC,
          startMs: oC,
          record: AC
        })
      }
      build(CC, DC, lC) {
        const oC = cQ(CC, lC, {
          rgb: cr[DC].colour,
          alpha: 1
        });
        return CC.setGameMesh(oC, {
          visibility: 0
        }), oC
      }
    }
    const rr = 1 / .6,
      yr = {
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
        blendMode: sK.g.Standard,
        soft: !0
      },
      ir = {
        ...yr,
        size: [.25, .4],
        count: 2
      };

    function Xr(CC) {
      return {
        colours: [CC, CC],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: sK.g.Add,
        soft: !1
      }
    }
    const Rr = Xr([150, 225, 255]),
      Er = Xr([185, 145, 255]),
      xr = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function nr(CC) {
      const DC = MD[CC];
      return null === DC.fuelSlot || al(DC) ? xr.includes(CC) ? Er : Rr : yr
    }
    const wr = {
        kind: "smokePuff"
      },
      ur = [.2, .025, .2];

    function jr(CC, DC) {
      const [
        [lC, oC, aC],
        [PC, AC, KC]
      ] = CC.colours;
      return {
        texture: CC.soft ? wr : "square_particle",
        mc: DC,
        minLifeTime: CC.life[0] / rr,
        maxLifeTime: CC.life[1] / rr,
        minEmitPower: CC.power[0] * rr,
        maxEmitPower: CC.power[1] * rr,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * rr * rr, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [lC, oC, aC, CC.alpha],
          maxColor: [PC, AC, KC, CC.alpha]
        }, {
          timeFraction: 1,
          minColor: [lC, oC, aC, 0],
          maxColor: [PC, AC, KC, 0]
        }],
        blendMode: CC.blendMode
      }
    }
    class Sr {
      constructor(CC) {
        this.fixed = CC, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(CC, DC, lC) {
        var oC;
        if (lC === this.lastFrame) return !1;
        this.lastFrame = lC;
        const aC = this.at;
        aC[0] = DC[0] + .5, aC[1] = DC[1] + 1.025, aC[2] = DC[2] + .5;
        const PC = null !== (oC = this.fixed) && void 0 !== oC ? oC : KC() ? ir : yr;
        let AC = this.particles.get(PC);
        return AC || (AC = CC.createParticles(function(CC) {
          return jr(CC, Math.ceil(12 * CC.count * CC.life[1]) + CC.count)
        }(PC), {
          pos: aC,
          half: ur
        }), this.particles.set(PC, AC)), AC.moveTo(aC), AC.emit(PC.count), !0
      }
      dispose() {
        for (const CC of this.particles.values()) CC.stop();
        this.particles.clear()
      }
    }
    class Br {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(CC) {
        this.indexed = !0;
        for (const DC of BD) {
          const lC = nr(DC);
          for (let oC = 1; oC <= 4; oC++) {
            const aC = CC.blockNameToBlockId(`${DC}|meta|rot${oC}|Running`, !0);
            if (null === aC) continue;
            let PC = this.pufferIndexByStyle.get(lC);
            void 0 === PC && (PC = this.pufferList.push(new Sr(lC === yr ? null : lC)) - 1, this.pufferIndexByStyle.set(lC, PC)), this.pufferIndexById[aC] = PC + 1
          }
        }
      }
      onAfterRender(CC, DC) {
        this.indexed || this.index(CC);
        const lC = performance.now(),
          oC = 0 === this.lastMs ? 0 : Math.min(lC - this.lastMs, 250) / 1e3;
        this.lastMs = lC, this.frame++, CC.particlesEnabled() ? (this.scan(CC, DC), this.puff(CC, oC)) : this.sources = []
      }
      dispose() {
        for (const CC of this.pufferList) CC.dispose();
        this.sources = [], this.found = []
      }
      scan(CC, DC) {
        0 === this.scanRow && (this.origin = [Math.floor(DC[0]) - 12, Math.floor(DC[1]) - 6, Math.floor(DC[2]) - 12]);
        const lC = Math.min(this.scanRow + 16, 325),
          [oC, aC, PC] = this.origin,
          AC = this.hits;
        AC.length = 0;
        for (let KC = this.scanRow; KC < lC; KC++) {
          const DC = oC + KC % 25,
            lC = aC + Math.floor(KC / 25);
          CC.scanBlocks(DC, lC, PC, DC + 1, lC + 1, PC + 25, this.pufferIndexById, AC)
        }
        for (let KC = 0; KC < AC.length; KC += 4) {
          const CC = AC[KC + 3];
          this.found.push({
            pos: [AC[KC], AC[KC + 1], AC[KC + 2]],
            xK: CC,
            puffer: this.pufferList[this.pufferIndexById[CC] - 1]
          })
        }
        this.scanRow = lC, 325 === lC && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(CC, DC) {
        const lC = this.sources.length;
        if (0 !== lC) {
          this.budget = Math.min(this.budget + Math.min(lC / 1.2, 12) * DC, 2);
          for (let DC = 0; DC < lC && this.budget >= 1; DC++) {
            const DC = this.sources[this.cursor % lC];
            this.cursor = (this.cursor + 1) % lC, CC.getBlockId(DC.pos[0], DC.pos[1], DC.pos[2]) === DC.xK && (DC.puffer.puff(CC, DC.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const sr = {
        ...Xr([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Zr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Ur(CC) {
      return 0 === CC.spots.length ? 0 : Math.min(1 * CC.level, 4)
    }

    function Tr(CC) {
      return 0 === CC.glass.length ? 0 : Math.min(.75 * CC.level, 3)
    }

    function dr(CC) {
      return `${CC.ctrl.join(",")}:${CC.rot}:${CC.cu},${CC.cv}:${CC.w},${CC.h},${CC.d}`
    }

    function Mr(CC, DC) {
      const lC = DC.w - 2,
        oC = DC.h - 2,
        aC = DC.d - 2,
        PC = [];
      for (let AC = 0; AC < lC * oC * aC; AC++) {
        const KC = AC % lC,
          LC = Math.floor(AC / lC) % aC,
          vC = Math.floor(AC / (lC * aC));
        if (KC > 0 && KC < lC - 1 && LC > 0 && LC < aC - 1 && vC > 0 && vC < oC - 1) continue;
        const bC = Nl(DC, oo(DC, AC)),
          cC = sQ(CC, bC);
        if (null !== cC && "Fuel Rod" === Ul(cC))
          for (const DC of Zr) {
            const lC = [bC[0] + DC[0], bC[1] + DC[1], bC[2] + DC[2]];
            er(CC, lC) && PC.push(qr(lC, DC))
          }
      }
      return PC
    }

    function Ir(CC, DC) {
      const {
        lo: lC,
        hi: oC
      } = jL(DC), aC = [];
      for (let PC = lC[0]; PC < oC[0]; PC++)
        for (let DC = lC[1]; DC < oC[1]; DC++) {
          const AC = PC === lC[0] || PC === oC[0] - 1 || DC === lC[1] || DC === oC[1] - 1 ? 1 : Math.max(1, oC[2] - 1 - lC[2]);
          for (let KC = lC[2]; KC < oC[2]; KC += AC) {
            const AC = [PC, DC, KC];
            if (!er(CC, AC)) continue;
            const LC = PC === lC[0] ? Zr[1] : PC === oC[0] - 1 ? Zr[0] : KC === lC[2] ? Zr[5] : KC === oC[2] - 1 ? Zr[4] : DC === lC[1] ? Zr[3] : Zr[2];
            aC.push(qr(AC, LC))
          }
        }
      return aC
    }

    function er(CC, DC) {
      const lC = sQ(CC, DC);
      return null !== lC && "Reactor Glass" === Ul(lC)
    }

    function qr(CC, DC) {
      return [
        [CC[0] + .5 + .55 * DC[0], CC[1] + .5 + .55 * DC[1], CC[2] + .5 + .55 * DC[2]],
        [0 === DC[0] ? .4 : .02, 0 === DC[1] ? .4 : .02, 0 === DC[2] ? .4 : .02]
      ]
    }
    class tr {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(CC, DC, lC, oC) {
        const aC = [],
          PC = new Set;
        for (const vC of DC) {
          var AC, KC, LC;
          const {
            box: DC
          } = vC;
          if ("reactor" !== vC.kind || vC.level <= 0 || (DC.ctrl[0] - lC[0]) ** 2 + (DC.ctrl[1] - lC[1]) ** 2 + (DC.ctrl[2] - lC[2]) ** 2 > 576) continue;
          const bC = dr(DC);
          PC.add(bC);
          let cC = this.spots.get(bC);
          if ((!cC || oC - cC.at > 3e3) && (cC = {
              at: oC,
              spots: Mr(CC, DC),
              glass: Ir(CC, DC)
            }, this.spots.set(bC, cC)), 0 === cC.spots.length && 0 === cC.glass.length) continue;
          const hC = this.sparking.find((CC => CC.key === bC));
          aC.push({
            key: bC,
            level: vC.level,
            spots: cC.spots,
            glass: cC.glass,
            budget: null !== (AC = null === hC || void 0 === hC ? void 0 : hC.budget) && void 0 !== AC ? AC : 0,
            cursor: null !== (KC = null === hC || void 0 === hC ? void 0 : hC.cursor) && void 0 !== KC ? KC : 0,
            glassBudget: null !== (LC = null === hC || void 0 === hC ? void 0 : hC.glassBudget) && void 0 !== LC ? LC : 0
          })
        }
        for (const vC of this.spots.keys()) PC.has(vC) || this.spots.delete(vC);
        this.sparking = aC
      }
      emit(CC, DC, lC) {
        var oC;
        if (0 === this.sparking.length || !CC.particlesEnabled() || lC === this.lastFrame) return;
        this.lastFrame = lC;
        let aC = 0,
          PC = 0;
        for (const QC of this.sparking) aC += Ur(QC), PC += Tr(QC);
        const AC = aC > 8 ? 8 / aC : 1,
          KC = PC > 6 ? 6 / PC : 1;
        let LC, vC = null,
          bC = null;
        for (const QC of this.sparking) QC.budget = Math.min(QC.budget + Ur(QC) * AC * DC, 2), QC.budget >= 1 && (!vC || QC.budget > vC.budget) && (vC = QC), QC.glassBudget = Math.min(QC.glassBudget + Tr(QC) * KC * DC, 2), QC.glassBudget >= 1 && (!bC || QC.glassBudget > bC.glassBudget) && (bC = QC);
        if (vC) vC.budget--, LC = vC.spots[vC.cursor++ % vC.spots.length];
        else {
          if (!bC) return;
          bC.glassBudget--, LC = bC.glass[Math.floor(Math.random() * bC.glass.length)]
        }
        const [cC, hC] = LC, kC = null !== (oC = this.emitter) && void 0 !== oC ? oC : this.create(CC, cC, hC);
        kC.moveTo(cC, hC), kC.emit(sr.count)
      }
      dispose() {
        var CC;
        null === (CC = this.emitter) || void 0 === CC || CC.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(CC, DC, lC) {
        const oC = Math.ceil(14 * sr.count * sr.life[1]) + sr.count;
        return this.emitter = CC.createParticles(jr(sr, oC), {
          pos: DC,
          half: lC
        }), this.emitter
      }
    }
    const Fr = [2, 3.2],
      Jr = 1 / 3,
      Or = 1 / .6,
      Vr = {
        texture: wr,
        mc: Math.ceil(18 * Fr[1]) + 4,
        minLifeTime: Fr[0] / Or,
        maxLifeTime: Fr[1] / Or,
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
        blendMode: sK.g.Standard
      };
    class Hr {
      constructor(CC) {
        this.plans = CC, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new tr, this.frame = 0, this.outline = new Qr(CC)
      }
      onAfterRender(CC, DC, lC) {
        const oC = performance.now(),
          aC = 0 === this.lastMs ? 0 : Math.min(oC - this.lastMs, 250) / 1e3;
        if (this.lastMs = oC, this.outline.fade(CC, oC), this.puff(CC, aC, lC), this.sparks.emit(CC, aC, this.frame++), oC - this.lastCheckMs < 150) return;
        this.lastCheckMs = oC;
        const PC = this.plans.all().filter((CC => CC.formed && Wr(CC.box.ctrl, lC) <= 4096));
        this.plumes = PC.filter((CC => "reactor" === CC.kind && CC.level > 0)).map((CC => ({
          box: CC.box,
          level: CC.level
        }))), this.updateHums(CC, DC, PC, lC), this.sparks.update(CC, PC, lC, oC), this.chimeFormed(CC, DC, PC, oC)
      }
      dispose(CC) {
        var DC;
        this.outline.dispose(CC), null === (DC = this.steam) || void 0 === DC || DC.dispose(), this.steam = null, this.sparks.dispose();
        for (const lC of this.hums.values()) lC.stop();
        this.hums.clear()
      }
      chimeFormed(CC, DC, lC, oC) {
        const aC = this.outline.check(CC, lC, oC);
        aC && CC.playSound(DC, "exp_levelup", .6, 1, {
          FC: [aC.box.ctrl[0] + .5, aC.box.ctrl[1], aC.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(CC, DC, lC) {
        const oC = this.plumes;
        if (0 === oC.length || !CC.particlesEnabled()) return void(this.plumeBudget = 0);
        const aC = oC.reduce(((CC, DC) => CC + 3 * DC.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + aC * DC, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let PC = this.plumeCursor % (aC / 3);
        this.plumeCursor++;
        let AC = oC[0];
        for (const cC of oC) {
          if (PC < cC.level) {
            AC = cC;
            break
          }
          PC -= cC.level
        }
        const {
          lo: KC,
          hi: LC
        } = jL(AC.box);
        if (function(CC, DC, lC) {
            const oC = Math.max(CC[0] - lC[0], 0, lC[0] - DC[0]),
              aC = Math.max(CC[2] - lC[2], 0, lC[2] - DC[2]);
            return Math.hypot(oC, lC[1] - DC[1], aC)
          }(KC, LC, lC) < 6 && Math.random() > Jr) return;
        const vC = [(KC[0] + LC[0]) / 2, LC[1] + .05, (KC[2] + LC[2]) / 2],
          bC = [(LC[0] - KC[0]) / 2 - .5, .05, (LC[2] - KC[2]) / 2 - .5];
        this.steam ??= CC.createParticles(Vr, {
          pos: vC,
          half: bC
        }), this.steam.moveTo(vC, bC), this.steam.emit(1)
      }
      updateHums(CC, DC, lC, oC) {
        const aC = new Map;
        for (const AC of lC) "reactor" === AC.kind && AC.level > 0 && Wr(AC.box.ctrl, oC) <= 576 && aC.set(`${PC=AC.box.ctrl,`${PC[0]},${PC[1]},${PC[2]}`}:${AC.level}`, AC);
        var PC;
        for (const [AC, KC] of this.hums) aC.has(AC) || (KC.stop(), this.hums.delete(AC));
        for (const [AC, KC] of aC) {
          if (this.hums.has(AC)) continue;
          const {
            lo: lC,
            hi: oC
          } = jL(KC.box), aC = [(lC[0] + oC[0]) / 2, lC[1], (lC[2] + oC[2]) / 2], PC = CC.playSound(DC, "rocketEngineLoop", .08 + .06 * KC.level, .55, {
            FC: aC,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          PC && this.hums.set(AC, PC)
        }
      }
    }

    function Wr(CC, DC) {
      return (CC[0] - DC[0]) ** 2 + (CC[1] - DC[1]) ** 2 + (CC[2] - DC[2]) ** 2
    }
    class mr {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      my(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const oC = [CC.baf2BombAt[0], CC.baf2BombAt[1], CC.baf2BombAt[2]],
          aC = CC.baf2BombR;
        if (CC.baf2BombBoom) {
          const CC = Math.hypot(DC[0] - oC[0], DC[1] - oC[1], DC[2] - oC[2]);
          this.zb({
            fuse: null,
            blast: {
              at: oC,
              r: aC,
              receivedAt: lC,
              distance: CC,
              flash: CC <= 3 * aC
            }
          })
        } else this.zb({
          ...this.snapshot,
          fuse: CC.baf2BombMs > 0 ? {
            at: oC,
            r: aC,
            endsAt: lC + CC.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      zb(CC) {
        this.snapshot = CC;
        for (const DC of this.listeners) DC()
      }
    }
    const fr = (0, oC.memo)((function(CC) {
      var DC;
      let {
        store: lC
      } = CC;
      const {
        t: aC
      } = (0, Sa.E)(), [PC, AC] = (0, oC.useState)((() => lC.get())), [KC, LC] = (0, oC.useState)((() => performance.now()));
      (0, oC.useEffect)((() => (AC(lC.get()), lC.subscribe((() => {
        AC(lC.get()), LC(performance.now())
      })))), [lC]);
      const {
        fuse: vC,
        blast: bC
      } = PC;
      (0, oC.useEffect)((() => {
        if (!vC) return;
        const CC = setInterval((() => {
          LC(performance.now())
        }), 250);
        return () => {
          clearInterval(CC)
        }
      }), [vC]);
      const [cC, hC] = (0, oC.useState)(!1);
      (0, oC.useEffect)((() => {
        if (null === bC || void 0 === bC || !bC.flash) return;
        hC(!0);
        const CC = setTimeout((() => {
          hC(!1)
        }), 2500);
        return () => {
          clearTimeout(CC)
        }
      }), [bC]);
      const kC = vC ? function(CC, DC) {
        return CC.endsAt <= DC ? 0 : Math.ceil((CC.endsAt - DC) / 1e3)
      }(vC, KC) : 0;
      return (0, RP.jsxs)(RP.Fragment, {
        children: [kC > 0 && (0, RP.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: aC("buildAFactory2Game:bombCountdown", {
            amount: String(kC),
            radius: String(null !== (DC = null === vC || void 0 === vC ? void 0 : vC.r) && void 0 !== DC ? DC : 0)
          })
        }), cC && (0, RP.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function Gr(CC) {
      const DC = Math.min(4, Math.max(1, CC / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * CC / 4)),
        capSpread: Math.min(5 * CC / 8, 24 * DC),
        capThick: 6 * DC,
        stemHalfWidth: 3 * DC,
        puffScale: DC
      }
    }
    class gr {
      constructor() {
        this.eK = !1
      }
      hold(CC) {
        CC.getCameraFar() < 1e3 && (CC.setCameraFar(1e3), this.eK = !0)
      }
      release(CC) {
        this.eK && (this.eK = !1, CC.setCameraFar(null))
      }
    }
    const zr = 1 / .6,
      Yr = [.2, .1, .2],
      Nr = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      pr = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: sK.g.Standard,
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
      Cy = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: sK.g.Standard,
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
      Dy = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: sK.g.Standard,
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
      ly = {
        texture: wr,
        mc: Math.ceil(120) + 4,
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
        blendMode: sK.g.Add
      };
    class oy {
      constructor(CC) {
        this.store = CC, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new gr, this.timers = []
      }
      onAfterRender(CC, DC) {
        const lC = performance.now(),
          oC = 0 === this.lastMs ? 0 : Math.min(lC - this.lastMs, 250) / 1e3;
        this.lastMs = lC;
        const {
          fuse: aC,
          blast: PC
        } = this.store.get();
        null !== PC && PC !== this.shownBlast && (this.shownBlast = PC, this.startBlast(CC, DC, PC, lC));
        const AC = CC.particlesEnabled();
        null !== aC && aC.endsAt > lC && AC ? this.emitBeacon(CC, aC, oC, lC) : this.beaconBudget = 0, null !== this.cloud && (lC - this.cloud.startMs > 33e3 ? this.disposeCloud(CC) : (this.far.hold(CC), AC && this.emitCloud(CC, oC, lC)))
      }
      dispose(CC) {
        var DC;
        null === (DC = this.beacon) || void 0 === DC || DC.dispose(), this.beacon = null, this.disposeCloud(CC);
        for (const lC of this.timers) clearTimeout(lC);
        this.timers.length = 0
      }
      emitBeacon(CC, DC, lC, oC) {
        const aC = DC.endsAt - oC < 5e3 ? 350 : 1e3,
          PC = .5 + .5 * Math.sin(2 * Math.PI * oC / aC);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * PC * lC, 4), this.beaconBudget < 1) return;
        const AC = Math.floor(this.beaconBudget);
        this.beaconBudget -= AC;
        const [KC, LC, vC] = DC.at, bC = [KC + .5, LC + 1.1, vC + .5];
        this.beacon ??= CC.createParticles(ly, {
          pos: bC,
          half: Yr
        }), this.beacon.moveTo(bC), this.beacon.emit(AC)
      }
      startBlast(CC, DC, lC, oC) {
        var aC;
        null === (aC = this.beacon) || void 0 === aC || aC.dispose(), this.beacon = null, this.disposeCloud(CC);
        const PC = (0, SK.isMobile)() ? .5 : 1;
        this.streams = [pr, Cy, Dy].map((CC => {
          const DC = Math.round(CC.count * PC);
          return {
            spec: CC,
            particles: null,
            rate: DC / ((CC.toMs - CC.fromMs) / 1e3),
            budget: 0,
            left: DC
          }
        })), this.cloud = {
          blast: lC,
          startMs: oC
        };
        const AC = Math.max(.25, 1 - lC.distance / (6 * lC.r)),
          KC = lC.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [lC, oC, aC] of Nr) Py(CC, DC, lC, AC * oC, aC)
        }), KC))
      }
      emitCloud(CC, DC, lC) {
        const {
          blast: oC,
          startMs: aC
        } = this.cloud, PC = lC - aC, [AC, KC, LC] = oC.at, vC = Gr(oC.r);
        for (const bC of this.streams) {
          const {
            spec: lC
          } = bC;
          if (bC.left <= 0 || PC < lC.fromMs) continue;
          bC.budget += bC.rate * DC;
          const aC = Math.min(Math.floor(bC.budget), bC.left);
          if (aC < 1) continue;
          bC.budget -= aC, bC.left -= aC;
          const cC = bC.particles ??= this.createStream(CC, lC, oC);
          if (lC === pr) {
            const CC = vC.stemHalfWidth;
            cC.moveTo([AC, KC + 1, LC], [CC, 1, CC])
          } else if (lC === Cy) {
            const CC = vC.capSpread * Math.min(1, (PC - lC.fromMs) / 3e3),
              DC = Math.sqrt(Math.random()),
              oC = 2 * Math.random() * Math.PI,
              aC = Math.cos(oC) * DC,
              bC = Math.sin(oC) * DC,
              hC = AC + aC * CC,
              kC = LC + bC * CC,
              QC = vC.capThick,
              rC = KC + vC.capHeight + QC * (1 - DC * DC) * 2;
            cC.setDirections([.7 * aC, .05, .7 * bC], [aC, .2, bC]), cC.moveTo([hC, rC, kC], [QC, QC, QC])
          } else {
            this.ringAngle += 2.39996;
            const CC = Math.cos(this.ringAngle),
              DC = Math.sin(this.ringAngle);
            cC.setDirections([CC, .05, DC], [CC, .1, DC]), cC.moveTo([AC + 2 * CC, KC + .5, LC + 2 * DC], [0, .5, 0])
          }
          cC.emit(aC)
        }
      }
      createStream(CC, DC, lC) {
        const {
          r: oC
        } = lC, aC = Math.max(DC.life[0], oC / 25), PC = DC === Dy ? [.9 * aC, aC] : DC.life, AC = Gr(oC), KC = DC === Dy ? 1 : AC.puffScale, LC = {
          texture: wr,
          mc: DC.count + 4,
          minLifeTime: PC[0] / zr,
          maxLifeTime: PC[1] / zr,
          minSize: DC.size[0] * KC,
          maxSize: DC.size[1] * KC,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, DC.gravity * zr * zr, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: DC.from[0],
            maxColor: DC.from[1]
          }, {
            timeFraction: .6,
            minColor: ay(DC.from[0], DC.to[0]),
            maxColor: ay(DC.from[1], DC.to[1])
          }, {
            timeFraction: 1,
            minColor: DC.to[0],
            maxColor: DC.to[1]
          }],
          blendMode: DC.blend
        };
        if (DC === pr) {
          const CC = AC.capHeight / ((PC[0] + PC[1]) / 2);
          LC.minEmitPower = .9 * CC * zr, LC.maxEmitPower = 1.05 * CC * zr, LC.dir1 = [-.1, 1, -.1], LC.dir2 = [.1, 1, .1]
        } else DC === Cy ? (LC.minEmitPower = 1.2, LC.maxEmitPower = 2, LC.dir1 = [-1, .05, -1], LC.dir2 = [1, .2, 1]) : (LC.minEmitPower = 39.583333333333336, LC.maxEmitPower = 41.66666666666667, LC.dir1 = [1, 0, 0], LC.dir2 = [1, 0, 0]);
        return CC.createParticles(LC, {
          pos: lC.at
        })
      }
      disposeCloud(CC) {
        for (const lC of this.streams) {
          var DC;
          null === (DC = lC.particles) || void 0 === DC || DC.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(CC)
      }
    }

    function ay(CC, DC) {
      return [(CC[0] + DC[0]) / 2, (CC[1] + DC[1]) / 2, (CC[2] + DC[2]) / 2, .75 * CC[3]]
    }

    function Py(CC, DC, lC, oC, aC) {
      try {
        CC.playSound(DC, lC, oC, aC)
      } catch (PC) {
        console.error(PC)
      }
    }
    const Ay = {
        mc: 720,
        perS: 100
      },
      Ky = {
        mc: 320,
        perS: 44
      };
    class Ly {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(CC, DC) {
        this.zone = {
          centre: [...CC.centre],
          r: CC.r,
          band: CC.band ? [CC.band[0], CC.band[1]] : void 0
        }, this.endsAt = DC
      }
      stop() {
        this.zone = null
      }
      my(CC, DC) {
        const {
          baf2FalloutMs: lC,
          baf2FalloutAt: oC,
          baf2FalloutR: aC,
          baf2FalloutY: PC
        } = CC;
        lC > 0 && oC && void 0 !== aC ? this.start({
          centre: oC,
          r: aC,
          band: PC
        }, DC + lC) : this.stop()
      }
      perS(CC, DC, lC) {
        const oC = this.zone;
        if (!oC) return 0;
        const aC = this.endsAt - CC;
        return aC <= 0 ? (this.zone = null, 0) : oC.band && (DC[1] < oC.band[0] || DC[1] > oC.band[1]) || Math.hypot(DC[0] - oC.centre[0], DC[2] - oC.centre[2]) > oC.r ? 0 : lC.perS * Math.min(1, aC / 5e3)
      }
    }
    const vy = [5, 7],
      by = [24, 8, 24],
      cy = .5,
      hy = 1 / .6,
      ky = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Qy {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, SK.isMobile)();
        this.state = new Ly, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(CC) {
          return CC ? Ky : Ay
        }(CC)
      }
      startFallout(CC, DC) {
        this.state.start(CC, DC)
      }
      stopFallout() {
        this.state.stop()
      }
      my(CC) {
        this.state.my(CC, performance.now())
      }
      onAfterRender(CC, DC) {
        var lC;
        const oC = performance.now(),
          aC = 0 === this.lastMs ? 0 : Math.min(oC - this.lastMs, 250) / 1e3;
        this.lastMs = oC;
        const PC = this.state.perS(oC, DC, this.tier);
        if (PC <= 0 || !CC.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + PC * aC, PC / 4);
        const AC = Math.floor(this.budget);
        if (AC < 1) return;
        this.budget -= AC;
        const KC = this.at;
        KC[0] = DC[0], KC[1] = DC[1] + 12, KC[2] = DC[2];
        const LC = null !== (lC = this.systems) && void 0 !== lC ? lC : this.create(CC, KC),
          vC = this.amounts;
        vC[0] = 0, vC[1] = 0;
        for (let bC = 0; bC < AC; bC++) vC[Math.random() < .3 ? 1 : 0]++;
        for (let bC = 0; bC < LC.length; bC++) vC[bC] > 0 && (LC[bC].moveTo(KC, by), LC[bC].emit(vC[bC]))
      }
      dispose() {
        for (const DC of null !== (CC = this.systems) && void 0 !== CC ? CC : []) {
          var CC;
          DC.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(CC, DC) {
        return this.systems = ky.map((lC => {
          let {
            rgba: [oC, aC, PC, AC],
            share: KC
          } = lC;
          const LC = {
            texture: "square_particle",
            mc: Math.ceil(this.tier.mc * KC),
            minLifeTime: vy[0] / hy,
            maxLifeTime: vy[1] / hy,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [cy, -1, cy],
            colorGradients: [{
              timeFraction: 0,
              minColor: [oC, aC, PC, 0]
            }, {
              timeFraction: .15,
              minColor: [oC, aC, PC, AC]
            }, {
              timeFraction: .8,
              minColor: [oC, aC, PC, AC]
            }, {
              timeFraction: 1,
              minColor: [oC, aC, PC, 0]
            }],
            blendMode: sK.g.Standard
          };
          return CC.createParticles(LC, {
            pos: DC,
            half: by
          })
        })), this.systems
      }
    }
    const ry = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function yy(CC) {
      const DC = /\|rot(\d)/.exec(CC);
      return ry[DC ? Number(DC[1]) : 1]
    }
    var iy = lC(693),
      Xy = lC(40543);
    const Ry = new Set(iy.m);

    function Ey(CC) {
      if (-2 !== CC.count) return null;
      const DC = HC(CC.item);
      return null !== DC && Ry.has(DC) ? DC : null
    }

    function xy(CC) {
      const {
        width: DC,
        height: lC
      } = (0, Xy.d)(CC).hitBoxDimensions;
      return .55 / Math.max(DC, lC)
    }

    function ny(CC, DC, lC) {
      if (!lC) return !1;
      const oC = CC[0] + .5 - DC[0],
        aC = CC[1] + .5 - DC[1],
        PC = CC[2] + .5 - DC[2];
      return oC * oC + aC * aC + PC * PC <= 576
    }

    function wy(CC, DC) {
      return Math.atan2(CC[0], CC[2]) + Math.PI + DC
    }

    function uy(CC, DC) {
      const lC = 2 * Math.PI;
      return (CC + lC * DC / 1e4) % lC
    }
    class jy {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = CC, this.now = DC, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = CC.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(CC, DC) {
        if (0 === this.farms.size) return;
        const lC = this.now(),
          oC = Number.isNaN(this.frameMs) ? 0 : Math.min(lC - this.frameMs, 100);
        this.frameMs = lC, lC - this.checkedMs >= 1e3 && (this.checkedMs = lC, this.check(CC, DC));
        for (const aC of this.farms.values()) aC.shown && aC.running && null !== aC.model && oC > 0 && (aC.spin = uy(aC.spin, oC), aC.model.setPose(aC.feet, wy(aC.front, aC.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const CC of this.farms.values()) this.drop(CC);
        this.farms.clear()
      }
      sync() {
        const CC = new Set;
        for (const DC of this.labels.list()) {
          const lC = Ey(DC);
          if (null === lC) continue;
          CC.add(DC.key);
          const oC = this.farms.get(DC.key);
          if ((null === oC || void 0 === oC ? void 0 : oC.mob) === lC) continue;
          oC && this.drop(oC);
          const [aC, PC, AC] = DC.pos;
          this.farms.set(DC.key, {
            pos: DC.pos,
            feet: [aC + .5, PC + 1, AC + .5],
            mob: lC,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [DC, lC] of this.farms) CC.has(DC) || (this.drop(lC), this.farms.delete(DC));
        this.checkedMs = -1 / 0
      }
      check(CC, DC) {
        for (const lC of this.farms.values()) {
          const [oC, aC, PC] = lC.pos, AC = sQ(CC, lC.pos);
          null !== AC && Ul(AC) === IC && ny(lC.pos, DC, "Air" === sQ(CC, [oC, aC + 1, PC])) ? (lC.running = AC.endsWith("|Running"), lC.front = yy(AC), null === lC.model && (lC.model = CC.createMobModel(lC.mob, xy(lC.mob)), null === lC.model) || (lC.model.setPose(lC.feet, wy(lC.front, lC.spin)), lC.shown || (lC.model.setVisible(!0), lC.shown = !0))) : (lC.shown && null !== lC.model && lC.model.setVisible(!1), lC.shown = !1)
        }
      }
      drop(CC) {
        var DC;
        null === (DC = CC.model) || void 0 === DC || DC.dispose(), CC.model = null, CC.shown = !1
      }
    }
    class Sy {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(CC) {
        var DC;
        this.island = CC.baf2ColIsland, this.islandSite = (DC = CC.baf2ColSite) && 8 === DC.length ? {
          spawnXZ: [DC[0], DC[1]],
          coreXZ: [DC[2], DC[3]],
          minXZ: [DC[4], DC[5]],
          maxXZ: [DC[6], DC[7]]
        } : null, this.views = CC.baf2ColList.map((CC => ({
          entry: Aa(CC)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(CC) {
        this.status = CC, this.emit()
      }
      onOpen(CC) {
        this.openHeld = CC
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
        return this.views.map((CC => CC.entry))
      }
      entryAtRoot(CC) {
        var DC;
        return null === (DC = this.views.find((DC => {
          let {
            entry: lC
          } = DC;
          return lC.focus[0] === CC[0] && lC.focus[1] === CC[1] + 1 && lC.focus[2] === CC[2]
        }))) || void 0 === DC ? void 0 : DC.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(CC, DC) {
        return dL(this.entries(), CC, DC)
      }
      lookSource() {
        return {
          handles: CC => ko(CC) >= 0 || Qo(CC),
          line: (CC, DC) => this.lookLine(CC, DC),
          version: () => this.beamsVersion
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const CC of this.listeners) CC()
      }
    }
    const By = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((CC => CC / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((CC => [CC, CC + 1, CC + 2, CC, CC + 2, CC + 3]))
    };

    function sy(CC, DC, lC, oC, aC, PC, AC) {
      let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const LC = Math.cos(KC),
        vC = Math.sin(KC),
        bC = CC.positions.length / 3,
        {
          positions: cC,
          indices: hC
        } = By;
      for (let kC = 0; kC < cC.length; kC += 3) {
        const KC = cC[kC] * aC,
          bC = cC[kC + 2] * AC;
        CC.positions.push(DC + KC * LC + bC * vC, lC + cC[kC + 1] * PC, oC - KC * vC + bC * LC)
      }
      for (const kC of hC) CC.indices.push(bC + kC)
    }

    function Zy(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return DC < 1 ? {
        rgb: CC,
        alpha: DC
      } : {
        rgb: CC,
        alpha: 1,
        opaque: !0
      }
    }
    class Uy {
      constructor(CC, DC) {
        this.style = CC, this.perSource = DC, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(CC) {
        this.sources = CC, 0 === CC.length && (this.budget = 0)
      }
      jc(CC, DC, lC) {
        const oC = this.sources.length;
        if (0 !== oC) {
          var aC, PC;
          this.budget = Math.min(this.budget + (aC = oC, PC = this.perSource, Math.min(aC * PC, GL) * DC), 2);
          for (let DC = 0; DC < oC && this.budget >= 1; DC++) {
            const DC = this.sources[this.cursor % oC];
            this.cursor = (this.cursor + 1) % oC;
            if (!(Math.max(Math.abs(DC.x - lC[0]), Math.abs(DC.y - lC[1]), Math.abs(DC.z - lC[2])) > 32)) return this.puff(CC, DC), void this.budget--
          }
        }
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.dispose(), this.particles = null, this.sources = []
      }
      puff(CC, DC) {
        let {
          x: lC,
          y: oC,
          z: aC,
          h: PC,
          faces: AC
        } = DC;
        const KC = function(CC, DC, lC, oC, aC) {
            const [PC, AC, KC] = aC[Math.floor(Math.random() * aC.length)], LC = .04, vC = (CC, DC, lC) => CC > 0 ? DC + lC + LC : CC < 0 ? DC - LC : DC + .1, bC = (CC, DC, lC) => CC > 0 ? DC + lC + LC : CC < 0 ? DC - LC : DC + lC - .1, cC = [vC(PC, CC, 1), vC(AC, DC, oC), vC(KC, lC, 1)], hC = [bC(PC, CC, 1), bC(AC, DC, oC), bC(KC, lC, 1)];
            return {
              pos: [(cC[0] + hC[0]) / 2, (cC[1] + hC[1]) / 2, (cC[2] + hC[2]) / 2],
              half: [(hC[0] - cC[0]) / 2, (hC[1] - cC[1]) / 2, (hC[2] - cC[2]) / 2],
              out: [PC, AC, KC]
            }
          }(lC, oC, aC, PC, AC),
          {
            style: LC
          } = this,
          vC = this.particles ??= CC.createParticles(jr(LC, Math.ceil(LC.count * GL * LC.life[1]) + 4), KC);
        vC.moveTo(KC.pos, KC.half);
        const [bC, cC, hC] = KC.out, kC = LC.spread;
        vC.setDirections([bC - kC, .6 + cC, hC - kC], [bC + kC, 1 + cC, hC + kC]), vC.emit(LC.count)
      }
    }
    const Ty = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class dy {
      constructor() {
        this.green = new Uy(zL.green, mL), this.pink = new Uy(zL.pink, fL), this.colliders = [], this.lastMs = 0
      }
      setSources(CC) {
        this.colliders = CC;
        const DC = [],
          lC = [];
        for (const oC of CC) {
          const [CC, aC, PC] = oC.focus;
          DC.push({
            x: CC,
            y: aC - 1,
            z: PC,
            h: 2,
            faces: Ty
          });
          for (let DC = 0; DC < 4; DC++) {
            if (!oC.live[DC]) continue;
            const [CC, aC, PC] = io(oC.focus, DC, Ko.LASER_D), [AC, , KC] = yo[DC], LC = Ty.filter((CC => CC[0] !== AC || CC[2] !== KC || 0 !== CC[1]));
            lC.push({
              x: CC,
              y: aC,
              z: PC,
              h: 1,
              faces: LC
            })
          }
        }
        this.green.setSources(DC), this.pink.setSources(lC)
      }
      onAfterRender(CC) {
        const DC = performance.now(),
          lC = 0 === this.lastMs ? 0 : Math.min(DC - this.lastMs, 250) / 1e3;
        if (this.lastMs = DC, 0 === this.colliders.length || !CC.particlesEnabled()) return;
        const oC = CC.getCameraPosition();
        this.green.jc(CC, lC, oC), this.pink.jc(CC, lC, oC)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const My = 1.04,
      Iy = Zy([1, 120 / 255, 220 / 255]),
      ey = Zy([1, .25, .25], .35);
    class qy {
      constructor(CC) {
        this.store = CC, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new dy
      }
      onAfterRender(CC) {
        this.store.version() !== this.builtVersion && this.rebuild(CC);
        const DC = performance.now();
        for (const lC of this.beams) {
          const oC = 1 + .35 * Math.sin(DC / 700 * Math.PI * 2 + lC.phase);
          CC.setGameMesh(lC.mesh, {
            scale: [lC.alongX ? 1 : oC, oC, lC.alongX ? oC : 1]
          })
        }
        this.glow.onAfterRender(CC)
      }
      dispose(CC) {
        this.clear(CC), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(CC) {
        this.clear(CC), this.builtVersion = this.store.version();
        const DC = [];
        for (const {
            entry: lC
          }
          of this.store.colliders()) lC.on && lC.live.some(Boolean) && (this.addBeams(CC, lC), DC.push(lC)), lC.blockers.length > 0 && this.addMarkers(CC, lC);
        this.glow.setSources(DC)
      }
      addBeams(CC, DC) {
        const [lC, oC, aC] = DC.focus, PC = WL - .25, AC = (.25 + WL) / 2;
        for (let KC = 0; KC < 4; KC++) {
          if (!DC.live[KC]) continue;
          const [LC, , vC] = yo[KC], bC = 0 !== LC, cC = {
            positions: [],
            indices: []
          };
          sy(cC, 0, 0, 0, bC ? PC : .2, .2, bC ? .2 : PC);
          const hC = [lC + .5 + LC * AC, oC + .5, aC + .5 + vC * AC],
            kC = CC.createGameMesh(cC, Iy, hC);
          this.meshes.push(kC), this.beams.push({
            mesh: kC,
            alongX: bC,
            phase: KC * Math.PI / 2
          })
        }
      }
      addMarkers(CC, DC) {
        const lC = DC.blockers[0],
          oC = {
            positions: [],
            indices: []
          };
        for (const [aC, PC, AC] of DC.blockers) sy(oC, aC - lC[0] + .5, PC - lC[1] + .5, AC - lC[2] + .5, My, My, My);
        this.meshes.push(CC.createGameMesh(oC, ey, lC))
      }
      clear(CC) {
        for (const DC of this.meshes) CC.disposeGameMesh(DC);
        this.meshes = [], this.beams = []
      }
    }
    const ty = [.56, .83, 1],
      Fy = [1, .73, .08],
      Jy = [1, .25, .25],
      Oy = [.85, .85, .85],
      Vy = [.3, .45, .6];

    function Hy(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const AC = aC / 2,
        KC = aC + PC;
      for (const LC of [-AC, AC])
        for (const aC of [-AC, AC]) sy(CC, DC, lC + LC, oC + aC, KC, PC, PC), sy(CC, DC + LC, lC, oC + aC, PC, KC, PC), sy(CC, DC + LC, lC + aC, oC, PC, PC, KC)
    }

    function Wy(CC) {
      return DC => CC.isBlockInLoadedChunk(DC[0], DC[1], DC[2]) && 0 === CC.getBlockId(DC[0], DC[1], DC[2])
    }

    function my(CC) {
      return CC.map((CC => {
        let {
          free: DC,
          blocked: lC,
          gaps: oC,
          supports: aC
        } = CC;
        return `${DC.join(";")}|${lC.join(";")}|${oC.join(";")}|${aC.join(";")}`
      })).join("/")
    }

    function fy(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const PC = DC[0],
        AC = {
          positions: [],
          indices: []
        };
      for (const [KC, LC, vC] of DC) Hy(AC, KC - PC[0] + .5, LC - PC[1] + .5, vC - PC[2] + .5, oC, aC);
      return CC.createGameMesh(AC, lC, PC)
    }
    class Gy {
      constructor(CC) {
        this.store = CC, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(CC, DC, lC) {
        var oC;
        const aC = null === (oC = CC.joC(DC)) || void 0 === oC ? void 0 : oC.name;
        if (aC !== vo && aC !== Lo) return void("" !== this.shownKey && this.show(CC, "", []));
        const PC = performance.now();
        if (PC - this.lastCheckMs >= 200 && (this.lastCheckMs = PC, aC === vo ? this.check(CC, lC) : this.preview(CC, lC)), this.pulses.length > 0) {
          const DC = 1 + .12 * Math.sin(PC / 1e3 * 1.25 * Math.PI * 2),
            lC = [DC, DC, DC];
          for (const oC of this.pulses) CC.setGameMesh(oC, {
            scale: lC
          })
        }
      }
      dispose(CC) {
        this.clear(CC), this.shownKey = ""
      }
      check(CC, DC) {
        const lC = Wy(CC),
          oC = [];
        for (const {
            entry: PC
          }
          of this.store.colliders()) {
          PC.focus.every(((CC, lC) => Math.abs(CC + .5 - DC[lC]) <= Ko.GHOST_REACH)) && oC.push(HL(PC, lC))
        }
        const aC = my(oC);
        aC !== this.shownKey && this.show(CC, aC, oC)
      }
      preview(CC, DC) {
        const lC = CC.getTargetedBlock(),
          oC = lC ? [lC.Ry[0], lC.Ry[1], lC.Ry[2]] : null,
          aC = null !== oC && oC.every(((CC, lC) => Math.abs(CC + .5 - DC[lC]) <= 8)),
          PC = this.store.site(),
          AC = aC && PC ? function(CC, DC, lC) {
            const oC = ro(CC);
            if (!oC.every(DC)) return null;
            const aC = Eo(CC, lC);
            return {
              column: oC,
              spots: HL({
                focus: oC[1],
                lasers: [!1, !1, !1, !1],
                open: aC,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, DC),
              fits: aC.filter(Boolean).length >= Ko.MIN_SPOTS
            }
          }(oC, Wy(CC), PC) : null,
          KC = AC ? [AC.spots] : [],
          LC = AC ? `preview ${oC.join(",")}|${AC.fits}|${my(KC)}` : "";
        var vC, bC;
        LC !== this.shownKey && this.show(CC, LC, KC, null !== (vC = null === AC || void 0 === AC ? void 0 : AC.column) && void 0 !== vC ? vC : [], null === (bC = null === AC || void 0 === AC ? void 0 : AC.fits) || void 0 === bC || bC)
      }
      show(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(CC), this.shownKey = DC, oC.length > 0 && this.meshes.push(fy(CC, oC, Zy(aC ? Oy : Jy)));
        for (const {
            free: PC,
            blocked: AC,
            gaps: KC,
            supports: LC
          }
          of lC) {
          for (const [DC, lC, oC] of PC) {
            const aC = {
              positions: [],
              indices: []
            };
            Hy(aC, 0, 0, 0);
            const PC = CC.createGameMesh(aC, Zy(ty), [DC + .5, lC + .5, oC + .5]);
            this.meshes.push(PC), this.pulses.push(PC)
          }
          AC.length > 0 && this.meshes.push(fy(CC, AC, Zy(Fy))), KC.length > 0 && this.meshes.push(fy(CC, KC, Zy(Jy), 1.06, .07)), LC.length > 0 && this.meshes.push(fy(CC, LC, Zy(Vy)))
        }
      }
      clear(CC) {
        for (const DC of this.meshes) CC.disposeGameMesh(DC);
        this.meshes = [], this.pulses = []
      }
    }
    class gy {
      constructor() {
        this.stored = new Map, this.eK = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(CC) {
        if (!CC.baf2TermOpen) return !1;
        CC.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [DC, lC] of CC.baf2TermItems) lC > 0 ? this.stored.set(DC, lC) : this.stored.delete(DC);
        if (CC.baf2TermHeld && (this.eK = new Map(CC.baf2TermHeld)), this.pending = this.pending.filter((DC => DC.seq > CC.baf2TermAcked)), this.silos = CC.baf2TermSilos, this.readOnly = CC.baf2TermReadOnly, this.pocket = !0 === CC.baf2TermPocket, CC.baf2TermReset) this.resort();
        else {
          const CC = new Set(this.order);
          for (const DC of this.stored.keys()) CC.has(DC) || this.order.push(DC)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((CC, DC) => this.amount(DC) - this.amount(CC) || CC.localeCompare(DC))), this.changed()
      }
      take(CC, DC) {
        const lC = KD(CC, this.amount(DC));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: DC,
          amount: lC,
          put: !1
        }), this.recents = [DC, ...this.recents.filter((CC => CC !== DC))].slice(0, 6), this.changed(), lD(this.seq, CC, DC)
      }
      put(CC, DC) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: DC,
          amount: KD(CC, this.heldAmount(DC)),
          put: !0
        }), this.changed(), oD(this.seq, CC, DC)
      }
      putAll() {
        this.seq++;
        for (const CC of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: CC,
          amount: this.heldAmount(CC),
          put: !0
        });
        return this.changed(), aD(this.seq)
      }
      amount(CC) {
        var DC;
        let lC = null !== (DC = this.stored.get(CC)) && void 0 !== DC ? DC : 0;
        for (const oC of this.pending) oC.item === CC && (lC += oC.put ? oC.amount : -oC.amount);
        return Math.max(0, lC)
      }
      heldAmount(CC) {
        var DC;
        let lC = null !== (DC = this.eK.get(CC)) && void 0 !== DC ? DC : 0;
        for (const oC of this.pending) oC.put && oC.item === CC && (lC -= oC.amount);
        return Math.max(0, lC)
      }
      heldItems() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((DC => DC === CC || this.heldAmount(DC) > 0))
      }
      items() {
        return this.order.filter((CC => this.amount(CC) > 0))
      }
      recent() {
        return this.recents.filter((CC => this.amount(CC) > 0))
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
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      changed() {
        this.version++;
        for (const CC of this.listeners) CC()
      }
    }
    var zy = lC(40489);
    const Yy = {
      isBlock: CC => void 0 !== UC.j[CC],
      harvestType: CC => {
        var DC;
        return null === (DC = UC.j[CC]) || void 0 === DC ? void 0 : DC.harvestType
      },
      harvestLevel: CC => {
        var DC;
        return null === (DC = UC.j[CC]) || void 0 === DC ? void 0 : DC.harvestLevel
      },
      dropsNothing: CC => {
        var DC;
        return null === (null === (DC = UC.j[CC]) || void 0 === DC ? void 0 : DC.drops)
      },
      displayName: CC => {
        var DC;
        return null === (DC = fA.s[CC]) || void 0 === DC ? void 0 : DC.displayName
      },
      description: CC => {
        var DC;
        return null === (DC = fA.s[CC]) || void 0 === DC ? void 0 : DC.description
      },
      harvests: CC => {
        var DC;
        return null === (DC = fA.s[CC]) || void 0 === DC ? void 0 : DC.harvests
      },
      level: CC => {
        var DC;
        return null === (DC = fA.s[CC]) || void 0 === DC ? void 0 : DC.level
      }
    };

    function Ny(CC, DC, lC) {
      return function(CC, DC, lC, oC) {
        var aC, PC;
        const AC = DC.split("|")[0],
          KC = CC.isBlock(DC) ? DC : CC.isBlock(AC) ? AC : null;
        if (null === KC || "rock" !== CC.harvestType(KC) || CC.dropsNothing(KC) && !to.has(AC)) return null;
        const LC = lC && "rock" === CC.harvests(lC) ? null !== (aC = CC.level(lC)) && void 0 !== aC ? aC : 0 : null,
          vC = null !== (PC = null !== oC && void 0 !== oC ? oC : CC.harvestLevel(KC)) && void 0 !== PC ? PC : 0;
        return (null !== LC ? vC <= LC : 0 === CC.harvestLevel(KC)) ? null : Bo(CC, vC)
      }(Yy, CC, DC, lC)
    }

    function py(CC, DC) {
      return function(CC, DC, lC) {
        if (DC === So[0]) return [(0, MC.ee)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, MC.I.whiteUiText)];
        const oC = lC.split("|")[0],
          aC = CC.isBlock(oC) ? CC.displayName(oC) : void 0,
          PC = "string" === typeof aC ? aC : aC && "translationKey" in aC ? `$t(${aC.translationKey})` : oC;
        return [(0, MC.ee)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: PC
          }
        }, MC.I.whiteUiText), (0, MC.ee)({
          translationKey: `item:${(0,MC.we)(DC)}`
        }, MC.I.yellowUiText)]
      }(Yy, CC, DC)
    }
    const Ci = "buildAFactory2Game:";
    const Di = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function li(CC) {
      return CC.endsWith(" Ore")
    }
    const oi = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      ai = [],
      Pi = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: oi,
        plan: null,
        atomic: ai
      },
      Ai = "buildAFactory2Game:",
      Ki = new Set(["Splitter", "Sorting Gate"]),
      Li = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class vi {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = CC, this.planAt = DC, this.tierOf = lC, this.xK = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.eK = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Pi, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(CC, DC, lC) {
        var oC, aC, PC;
        let AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const KC = null !== (oC = null === (aC = CC.joC(DC)) || void 0 === aC ? void 0 : aC.name) && void 0 !== oC ? oC : null,
          LC = CC.isPlayerCrouching(DC),
          vC = 0 === lC ? null : this.resolve(CC, lC),
          bC = null !== vC && null !== AC && Ki.has(vC.rootName) && function(CC, DC) {
            return Li.some((lC => {
              let [oC, aC] = lC;
              const PC = CC.getBlockId(DC[0] + oC, DC[1], DC[2] + aC);
              return 0 !== PC && "Express Belt" === CC.getMetaInfo(PC).rootName
            }))
          }(CC, AC),
          cC = this.updatePlan(0 === lC ? null : AC),
          hC = this.tierOf(),
          kC = null === AC ? null : (0, zy.f)(lC),
          QC = null !== kC && null !== AC && (0, zy.g)(function(CC) {
            return (DC, lC, oC) => CC.getBlockId(DC, lC, oC)
          }(CC), AC[0], AC[1], AC[2], kC),
          rC = this.readAfloat(CC, lC, AC);
        if (lC === this.xK && QC === this.missesMaker && rC === this.afloat && KC === this.eK && LC === this.crouching && bC === this.express && hC === this.tier && !cC && (!this.targetsLive || !this.liveMoved(AC))) return;
        this.xK = lC, this.missesMaker = QC, this.afloat = rC, this.eK = KC, this.crouching = LC, this.express = bC;
        const yC = bC && vC ? function(CC) {
          if (null === CC.info) return null;
          return CC.express ??= {
            ...CC.info,
            detail: `${Ai}lookKeepsUpExpress`,
            detailItem: null
          }, CC.express
        }(vC) : null !== vC && QC && null !== kC ? this.besideMaker(vC, lC, kC) : null !== vC && rC ? this.hanging(vC) : null !== (PC = null === vC || void 0 === vC ? void 0 : vC.info) && void 0 !== PC ? PC : null;
        this.tier = hC;
        const iC = vC && yC ? function(CC, DC) {
          var lC, oC;
          const aC = UC.j[CC];
          if (!CC.endsWith(" Ore") || "rock" !== (null === aC || void 0 === aC ? void 0 : aC.harvestType) || 0 === aC.harvestLevel) return null;
          const PC = null !== (lC = aC.harvestLevel) && void 0 !== lC ? lC : 0,
            AC = DC ? fA.s[DC] : void 0;
          if ("rock" === (null === AC || void 0 === AC ? void 0 : AC.harvests) && (null !== (oC = AC.level) && void 0 !== oC ? oC : 0) >= PC) return null;
          const KC = (LC = PC, Bo(Yy, LC));
          var LC;
          if (null === KC) return null;
          const vC = (0, CP.d)(KC),
            bC = /^[AEIOU]/.test(KC) ? "An" : "";
          if ("rock" === (null === AC || void 0 === AC ? void 0 : AC.harvests) && DC) return {
            key: `${Ai}lookToolTooWeak${bC}`,
            eK: (0, CP.d)(DC),
            needed: vC
          };
          return {
            key: KC === So[0] ? `${Ai}lookNeedAnyPickaxe` : `${Ai}lookNeedPickaxe${bC}`,
            eK: null,
            needed: vC
          }
        }(vC.rootName, KC) : null;
        this.targetsLive = !0 === (null === vC || void 0 === vC ? void 0 : vC.live) && null !== AC;
        let XC = null;
        this.targetsLive && vC && AC && this.live && (this.livePos[0] = AC[0], this.livePos[1] = AC[1], this.livePos[2] = AC[2], this.liveVersion = this.live.version(), XC = this.live.line(vC.rootName, AC));
        const RC = null === yC ? oi : function(CC, DC, lC) {
            const oC = function(CC, DC, lC) {
              const oC = dl(CC);
              if (null === oC) return null;
              const aC = `${Ci}lookPortMode_${oC}`,
                PC = Oo(DC);
              if (PC && lC) return {
                mode: null,
                detail: aC,
                next: `${Ci}lookWrenchPickUp`,
                nextState: null
              };
              const AC = Ml(CC),
                KC = null === AC ? null : dl(AC);
              return null === KC ? {
                mode: null,
                detail: aC,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: aC,
                next: PC ? `${Ci}lookWrenchNext` : `${Ci}lookPortWrench`,
                nextState: `${Ci}lookPortState_${KC}`
              }
            }(CC, DC, lC);
            if (null !== oC) return oC;
            const aC = la(CC, DC, lC);
            return null === aC.mode && null === aC.next ? oi : aC
          }(CC.blockIdToBlockName(lC), KC, LC),
          EC = this.plan,
          xC = vC && yC ? this.rowsOf(vC.rootName, hC) : ai,
          nC = this.snapshot;
        if (!(null === yC ? !nC.visible : nC.visible && yC === nC.info && (wC = iC, uC = nC.tool, wC === uC || null !== wC && null !== uC && wC.key === uC.key && wC.eK === uC.eK && wC.needed === uC.needed) && function(CC, DC) {
            return CC === DC || null !== CC && null !== DC && CC.key === DC.key && JSON.stringify([CC.params, CC.keys]) === JSON.stringify([DC.params, DC.keys])
          }(XC, nC.live) && function(CC, DC) {
            return CC.mode === DC.mode && CC.detail === DC.detail && CC.next === DC.next && CC.nextState === DC.nextState
          }(RC, nC.wrench) && JQ(EC, nC.plan) && xC === nC.atomic)) {
          var wC, uC;
          this.snapshot = null === yC ? {
            ...nC,
            visible: !1
          } : {
            info: yC,
            visible: !0,
            tool: iC,
            live: XC,
            wrench: RC,
            plan: EC,
            atomic: xC
          };
          for (const CC of this.listeners) CC()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Pi, this.xK = 0, this.eK = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(CC, DC, lC) {
        if (null === lC || 0 === DC || !KC() || !li(this.resolve(CC, DC).rootName)) return !1;
        const oC = `${lC[0]},${lC[1]},${lC[2]},${DC}`,
          aC = performance.now();
        return oC === this.afloatKey && aC - this.afloatAt < bi ? this.afloat : (this.afloatKey = oC, this.afloatAt = aC, function(CC, DC) {
          for (const [lC, oC, aC] of Di) {
            const PC = DC(CC[0] + lC, CC[1] + oC, CC[2] + aC);
            if (void 0 === PC || null !== PC && !li(PC)) return !1
          }
          return !0
        }(lC, ((DC, lC, oC) => function(CC, DC, lC, oC) {
          if (!CC.isBlockInLoadedChunk(DC, lC, oC)) return;
          const aC = CC.getBlockId(DC, lC, oC);
          return 0 === aC ? null : CC.getMetaInfo(aC).rootName
        }(CC, DC, lC, oC))))
      }
      liveMoved(CC) {
        var DC;
        const {
          livePos: lC
        } = this;
        return null === CC || CC[0] !== lC[0] || CC[1] !== lC[1] || CC[2] !== lC[2] || (null === (DC = this.live) || void 0 === DC ? void 0 : DC.version()) !== this.liveVersion
      }
      updatePlan(CC) {
        const DC = null === CC ? "" : CC.join(","),
          lC = performance.now();
        if (DC === this.planPos && lC - this.planMs < 250) return !1;
        this.planPos = DC, this.planMs = lC;
        const oC = null === CC ? null : this.planAt([CC[0], CC[1], CC[2]]),
          aC = !JQ(oC, this.plan);
        return this.plan = oC, aC
      }
      besideMaker(CC, DC, lC) {
        let {
          info: oC
        } = CC;
        if (null === oC) return null;
        let aC = this.besideMakerById.get(DC);
        if (void 0 === aC) {
          const CC = "cryo" === lC ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          aC = {
            ...oC,
            detail: `${Ai}${CC}`,
            detailItem: null
          }, this.besideMakerById.set(DC, aC)
        }
        return aC
      }
      hanging(CC) {
        let {
          info: DC,
          rootName: lC
        } = CC;
        if (null === DC) return null;
        let oC = this.afloatByRoot.get(lC);
        return void 0 === oC && (oC = {
          ...DC,
          detail: `${Ai}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(lC, oC)), oC
      }
      rowsOf(CC, DC) {
        if (null === DC) return ai;
        const lC = `${CC}|${DC}`;
        let oC = this.rowsByKey.get(lC);
        if (void 0 === oC) {
          const aC = function(CC, DC) {
            var lC;
            if (!(CC in MD)) return [];
            const oC = null !== (lC = ID[CC]) && void 0 !== lC ? lC : [],
              aC = new Map;
            for (const AC of eP(CC, DC))
              if ((oC.includes(AC) || IP(AC.output) && dP(AC.output) > zC(CC)) && dP(AC.output) <= DC) {
                var PC;
                const CC = null !== (PC = aC.get(AC.output)) && void 0 !== PC ? PC : [];
                CC.push(AC.input), aC.set(AC.output, CC)
              } return tP([...aC], (CC => {
              let [DC] = CC;
              return -dP(DC)
            })).map((CC => {
              let [DC, lC] = CC;
              return {
                output: DC,
                inputs: lC
              }
            }))
          }(CC, DC);
          oC = aC.length > 0 ? aC : ai, this.rowsByKey.set(lC, oC)
        }
        return oC
      }
      resolve(CC, DC) {
        const {
          rootId: lC,
          rootName: oC
        } = CC.getMetaInfo(DC), aC = (0, Ql.g)(oC) ? DC : lC;
        let PC = this.byRootId.get(aC);
        const AC = KC();
        if (void 0 === PC || PC.nuclear !== AC) {
          var LC;
          const lC = function(CC) {
            return eo(Yy, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC)
          }(oC, CC.blockIdToBlockName(DC));
          PC = {
            info: lC,
            rootName: oC,
            live: null !== lC && !0 === (null === (LC = this.live) || void 0 === LC ? void 0 : LC.handles(oC)),
            nuclear: AC
          }, this.byRootId.set(aC, PC)
        }
        return PC
      }
    }
    const bi = 500;
    const ci = (0, oC.memo)((function(CC) {
      var DC, lC;
      let {
        store: aC
      } = CC;
      const {
        t: PC
      } = (0, Sa.E)(), [AC, KC] = (0, oC.useState)((() => aC.get()));
      (0, oC.useEffect)((() => (KC(aC.get()), aC.subscribe((() => {
        KC(aC.get())
      })))), [aC]);
      const {
        openInGameMenuName: LC,
        openEverythingMenuName: vC,
        isTouchScreen: bC
      } = (0, Ra.n)(["openInGameMenuName", "openEverythingMenuName", "isTouchScreen"]), {
        info: cC,
        tool: hC,
        live: kC,
        wrench: QC,
        atomic: rC
      } = AC, yC = AC.visible && null === LC && null === vC;
      if (null === cC) return null;
      const iC = null !== QC.detail ? PC(QC.detail) : null !== (DC = AC.plan) && void 0 !== DC && DC.ctrl ? PC("buildAFactory2Game:lookPlanCtrl") : null !== cC.detail ? PC(cC.detail, null === cC.detailItem ? void 0 : {
        item: PC(cC.detailItem)
      }) : null;
      return (0, RP.jsxs)("div", {
        className: na()("Baf2LookTarget", {
          Visible: yC
        }),
        "aria-hidden": !yC,
        children: [(0, RP.jsx)("div", {
          className: "Baf2LookTargetName SmallTextBold",
          children: PC(cC.name)
        }), null !== AC.plan && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: PC(AC.plan.key, {
            kind: PC(AC.plan.kindKey),
            w: String(AC.plan.w),
            h: String(AC.plan.h),
            d: String(AC.plan.d),
            count: String(AC.plan.count)
          })
        }), void 0 !== (null === (lC = AC.plan) || void 0 === lC ? void 0 : lC.why) && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: PC(AC.plan.why)
        }), null !== QC.mode && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: PC(QC.mode)
        }), null !== hC ? (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail Warning",
          children: PC(hC.key, {
            item: PC(hC.needed),
            eK: null === hC.eK ? "" : PC(hC.eK)
          })
        }) : null !== kC ? (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: PC(kC.key, YL(PC, kC))
        }) : null !== iC && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: iC
        }), rC.length > 0 && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: PC("buildAFactory2Game:lookAtomicRecipes", {
            list: rC.map((CC => {
              let {
                output: DC,
                inputs: lC
              } = CC;
              const oC = lC.length > 1 ? ` ${PC("buildAFactory2Game:recipeMore",{count:String(lC.length-1)})}` : "";
              return `${PC((0,CP.d)(lC[0]))}${oC} \u2192 ${PC((0,CP.d)(DC))}`
            })).join(", ")
          })
        }), null !== QC.next && (0, RP.jsx)("div", {
          className: "Baf2LookTargetDetail",
          children: PC(QC.next, {
            state: null === QC.nextState ? "" : PC(QC.nextState),
            use: PC(bC ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
          })
        })]
      })
    }));
    var ki = lC(40598);
    const Qi = [],
      ri = [
        [0, -1, 0]
      ];

    function yi(CC) {
      const DC = [CC];
      for (let lC = 1; lC <= 4; lC++) lC > 1 && DC.push(`${CC}|meta|rot${lC}`), DC.push(`${CC}|meta|rot${lC}|Running`);
      return DC
    }

    function ii(CC, DC) {
      return [Math.floor(CC[0] / DC), Math.floor(CC[1] / DC), Math.floor(CC[2] / DC)]
    }

    function Xi(CC, DC, lC) {
      return `${CC},${DC},${lC}`
    }

    function Ri(CC) {
      const DC = CC.split("|")[0];
      if (!vl(DC)) return Qi;
      const lC = MD[DC];
      if (Dl(lC)) return ri;
      const oC = yy(CC);
      return ll(lC) ? [
        [-oC[0], -oC[1], -oC[2]]
      ] : wa(lC) ? function(CC, DC) {
        const lC = CC[0] - 2 * DC[0],
          oC = CC[2] - 2 * DC[2],
          aC = [];
        for (let PC = -1; PC <= 1; PC++)
          for (let DC = -1; DC <= 1; DC++) aC.push([lC + PC, CC[1], oC + DC]);
        return aC
      }([0, 0, 0], oC) : Qi
    }
    const Ei = [.5, .5, .5],
      xi = [.2, .8, .3],
      ni = [.45, 1, .5];
    class wi {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(CC) {
        this.indexed = !0;
        for (const DC of BD)
          for (const lC of yi(DC)) {
            const DC = CC.blockNameToBlockId(lC, !0),
              oC = Ri(lC);
            null !== DC && oC.length > 0 && (this.offsetsList.push(oC), this.offsetsIndexById[DC] = this.offsetsList.length)
          }
      }
      onAfterRender(CC, DC) {
        this.indexed || this.index(CC);
        const lC = performance.now();
        if (lC - this.lastCheckMs < 100) return;
        this.lastCheckMs = lC, this.checks++;
        const oC = LQ.c.kc,
          [aC, PC, AC] = ii(DC, oC);
        let KC = !1;
        const LC = [];
        let vC = 0;
        for (let bC = aC - 2; bC <= aC + 2; bC++)
          for (let DC = PC - 1; DC <= PC + 1; DC++)
            for (let aC = AC - 2; aC <= AC + 2; aC++) {
              const PC = vC++,
                AC = Xi(bC, DC, aC),
                cC = CC.getChunkVersion(bC, DC, aC);
              let hC = this.chunks.get(AC);
              null !== cC ? (hC || (hC = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(AC, hC)), hC.seenAt = this.checks, hC.checkedVersion !== cC && (hC.checkedVersion = cC, KC = !0), hC.scannedVersion !== cC && lC - hC.scannedAt >= 500 && LC.push({
                slot: PC,
                entry: hC,
                origin: [bC * oC, DC * oC, aC * oC]
              })) : (KC ||= void 0 !== hC, this.chunks.delete(AC))
            }
        this.scanDue(CC, LC) && (KC = !0);
        for (const [bC, cC] of this.chunks) cC.seenAt !== this.checks && (KC ||= cC.machines.length > 0, this.chunks.delete(bC));
        for (const bC of this.chunks.values())
          for (const [DC, lC, oC] of bC.cellChunks)(Math.abs(DC - aC) > 2 || Math.abs(lC - PC) > 1 || Math.abs(oC - AC) > 2) && this.watchCellChunk(CC, DC, lC, oC) && (KC = !0);
        for (const [bC, cC] of this.cellChunks) cC.seenAt !== this.checks && this.cellChunks.delete(bC);
        KC && this.refresh(CC)
      }
      dispose(CC) {
        this.clearMeshes(CC), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(CC, DC) {
        const lC = Math.max(DC.findIndex((CC => {
          let {
            slot: DC
          } = CC;
          return DC >= this.scanFrom
        })), 0);
        let oC = 96;
        for (let aC = 0; aC < DC.length; aC++) {
          const {
            slot: PC,
            entry: AC,
            origin: KC
          } = DC[(lC + aC) % DC.length];
          if (oC -= this.scan(CC, AC, KC), oC <= 0) {
            this.scanFrom = PC + 1;
            break
          }
        }
        return DC.length > 0
      }
      scan(CC, DC, lC) {
        let [oC, aC, PC] = lC;
        const AC = LQ.c.kc,
          KC = this.hits;
        KC.length = 0;
        const LC = CC.scanBlocks(oC, aC, PC, oC + AC, aC + AC, PC + AC, this.offsetsIndexById, KC),
          vC = [];
        for (let bC = 0; bC < KC.length; bC += 4) vC.push({
          pos: [KC[bC], KC[bC + 1], KC[bC + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[KC[bC + 3]] - 1]
        });
        return DC.machines = vC, DC.cellChunks = function(CC, DC) {
          const lC = new Set,
            oC = [];
          for (const {
              pos: aC,
              offsets: PC
            }
            of CC)
            for (const [CC, AC, KC] of PC) {
              const PC = ii([aC[0] + CC, aC[1] + AC, aC[2] + KC], DC),
                LC = Xi(...PC);
              lC.has(LC) || (lC.add(LC), oC.push(PC))
            }
          return oC
        }(vC, AC), DC.scannedVersion = DC.checkedVersion, DC.scannedAt = performance.now(), Math.max(LC, 1)
      }
      watchCellChunk(CC, DC, lC, oC) {
        const aC = Xi(DC, lC, oC),
          PC = CC.getChunkVersion(DC, lC, oC),
          AC = this.cellChunks.get(aC);
        return null === PC ? this.cellChunks.delete(aC) : (null === AC || void 0 === AC ? void 0 : AC.version) === PC ? (AC.seenAt = this.checks, !1) : (this.cellChunks.set(aC, {
          version: PC,
          seenAt: this.checks
        }), !0)
      }
      refresh(CC) {
        const DC = function(CC, DC) {
            const lC = new Set,
              oC = [];
            for (const {
                pos: aC,
                offsets: PC
              }
              of CC)
              for (const [CC, AC, KC] of PC) {
                const PC = aC[0] + CC,
                  LC = aC[1] + AC,
                  vC = aC[2] + KC,
                  bC = `${PC},${LC},${vC}`;
                lC.has(bC) || (lC.add(bC), DC(PC, LC, vC) && oC.push([PC, LC, vC]))
              }
            return oC
          }([...this.chunks.values()].flatMap((CC => CC.machines)), ((DC, lC, oC) => CC.isBlockInLoadedChunk(DC, lC, oC) && 0 === CC.getBlockId(DC, lC, oC))),
          lC = DC.join(";");
        lC !== this.shownKey && (this.shownKey = lC, this.clearMeshes(CC), DC.length > 0 && (this.meshes = [this.build(CC, DC, !1), this.build(CC, DC, !0)]))
      }
      build(CC, DC, lC) {
        const oC = DC[0],
          aC = [],
          PC = [];
        for (const [AC, KC, LC] of DC)(0, ki.d)(aC, PC, [AC - oC[0] + .5, KC - oC[1] + .5, LC - oC[2] + .5], Ei, lC);
        return CC.createGameMesh({
          positions: aC,
          indices: PC
        }, {
          rgb: lC ? ni : xi,
          alpha: .4
        }, oC)
      }
      clearMeshes(CC) {
        for (const DC of this.meshes) CC.disposeGameMesh(DC);
        this.meshes = []
      }
    }
    const ui = 1 / .6,
      ji = 200,
      Si = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      Bi = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      si = 2 * Math.PI / 3;
    class Zi {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Si;
        this.style = CC, this.particles = null, this.points = new Float32Array(800), this.budget = ji, this.lastMs = 0
      }
      static blade() {
        return new Zi(Bi)
      }
      my(CC, DC) {
        const lC = Math.min(DC.arcStruck, DC.arcPoints.length);
        this.draw(CC, [DC.arcFrom, ...DC.arcPoints], DC.arcPoints.slice(0, lC))
      }
      onBlade(CC, DC) {
        const [lC, oC, aC] = DC.bladeCentre, [PC, AC] = DC.bladeFacing, KC = lC - 1.5 * PC, LC = aC - 1.5 * AC, vC = Math.atan2(AC, PC), bC = [];
        for (let cC = 0; cC <= 8; cC++) {
          const CC = vC - si / 2 + si * cC / 8;
          bC.push([KC + 2.5 * Math.cos(CC), oC, LC + 2.5 * Math.sin(CC)])
        }
        this.draw(CC, bC, DC.bladeStruck)
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
      }
      draw(CC, DC, lC) {
        if (!CC.particlesEnabled() || DC.length < 2) return;
        const oC = performance.now();
        this.budget = Math.min(ji, this.budget + (oC - this.lastMs) / 1e3 * ji), this.lastMs = oC;
        const aC = [];
        let PC = 0,
          AC = DC[0];
        for (const iC of DC.slice(1)) {
          const CC = Math.min(48, Math.round(Math.hypot(iC[0] - AC[0], iC[1] - AC[1], iC[2] - AC[2]) * this.style.perBlock));
          aC.push([AC, iC, CC]), PC += CC, AC = iC
        }
        const KC = lC.length;
        PC += 10 * KC;
        const LC = PC > this.budget ? this.budget / PC : 1;
        if (0 === PC || LC * PC < 1) return;
        const vC = DC[0],
          [bC, cC, hC] = vC,
          kC = this.points;
        let QC = 0;
        const rC = (CC, DC, lC, oC) => {
          const aC = 4 * QC;
          kC[aC] = CC - bC, kC[aC + 1] = DC - cC, kC[aC + 2] = lC - hC, kC[aC + 3] = oC, QC++
        };
        aC.forEach(((CC, DC) => {
          let [lC, oC, aC] = CC;
          const PC = Math.min(Math.floor(aC * LC), ji - QC),
            AC = Math.hypot(oC[0] - lC[0], oC[1] - lC[1], oC[2] - lC[2]),
            KC = 0 === DC && AC > 0 ? Math.min(.5, .1 * AC) / AC : 0;
          for (let LC = 0; LC < PC; LC++) {
            const CC = KC + (LC + .5) / PC * (1 - KC);
            rC(lC[0] + (oC[0] - lC[0]) * CC, lC[1] + (oC[1] - lC[1]) * CC, lC[2] + (oC[2] - lC[2]) * CC, .15)
          }
        }));
        const yC = Math.floor(10 * LC);
        for (let iC = 0; iC < KC; iC++) {
          const [CC, DC, oC] = lC[iC];
          for (let lC = 0; lC < yC && QC < ji; lC++) rC(CC, DC, oC, 2.5)
        }
        this.budget -= QC, this.particles ??= CC.createParticles(function(CC) {
          const [DC, lC] = CC.colours;
          return {
            texture: "square_particle",
            mc: 400,
            minLifeTime: CC.life[0] / ui,
            maxLifeTime: CC.life[1] / ui,
            minSize: CC.size[0],
            maxSize: CC.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [DC[0], DC[1], DC[2], 1],
              maxColor: [lC[0], lC[1], lC[2], 1]
            }, {
              timeFraction: 1,
              minColor: [DC[0], DC[1], DC[2], 0],
              maxColor: [lC[0], lC[1], lC[2], 0]
            }],
            blendMode: sK.g.Add
          }
        }(this.style), {
          pos: vC
        }), this.particles.emitPoints(vC, kC, QC)
      }
    }
    const Ui = new Set(["Sky Spring"]);

    function Ti(CC, DC, lC) {
      const oC = CC.split("|")[0];
      return "Air" !== DC || lC || ! function(CC) {
        const DC = CC.split("|")[0];
        return void 0 !== Al[DC] || Ui.has(DC)
      }(oC) ? null : CC
    }
    class di {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(CC) {
        const DC = CC - this.lastTapAt >= 300;
        return this.lastTapAt = CC, DC
      }
    }
    class Mi {
      constructor() {
        this.presses = new di, this.predicted = null
      }
      tap(CC, DC) {
        const lC = this.presses.isNewPress(DC);
        return lC && (this.predicted = {
          station: CC,
          at: DC
        }), lC
      }
      consumeServerOpen(CC, DC) {
        const lC = this.predicted;
        return !(null === lC || lC.station !== CC || DC - lC.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Ii {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(CC, DC) {
        return CC && (this.thrustAt = DC), DC - this.thrustAt < 200
      }
    }
    const ei = [.1, .05, .1],
      qi = {
        texture: "effect_5",
        mc: Math.ceil(48),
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
        blendMode: sK.g.OneOne
      };
    class ti {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Ii, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      my(CC, DC) {
        for (const [lC, oC] of DC.baf2JetFlames) CC.isLocalPlayer(lC) || (oC ? this.lit.add(lC) : this.lit.delete(lC))
      }
      onAfterRender(CC, DC) {
        const lC = performance.now(),
          oC = this.hold.lit(this.selfThrusting(CC, DC), lC);
        for (const [aC, PC] of this.flames)(aC === DC ? oC : this.lit.has(aC)) || this.setEmitting(PC, !1), aC === DC || CC.getPositionView(aC) ? !PC.emitting && lC - PC.offAt >= 1300 && (PC.particles.stop(), this.flames.delete(aC)) : (PC.particles.dispose(), this.flames.delete(aC), this.lit.delete(aC));
        oC && this.draw(CC, DC, DC);
        for (const aC of this.lit) this.draw(CC, DC, aC)
      }
      dispose() {
        for (const CC of this.flames.values()) CC.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(CC, DC) {
        var lC;
        const oC = CC.getLocalPlayerMovement();
        return !!oC && (null !== (aC = {
          option: null !== (lC = CC.getClientOption(DC, "jumpHoldThrust")) && void 0 !== lC ? lC : null,
          jumping: oC.jumpHeld,
          onGround: oC.onGround,
          alive: CC.isAlive(DC)
        }).option && aC.option.maxUpSpeed >= 0 && aC.jumping && !aC.onGround && aC.alive);
        var aC
      }
      draw(CC, DC, lC) {
        var oC, aC;
        const PC = this.pos;
        if (!CC.readDrawnPosition(lC, PC)) return;
        const AC = CC.readDrawnPosition(DC, this.camera) ? this.camera : PC;
        if (!((PC[0] - AC[0]) ** 2 + (PC[1] - AC[1]) ** 2 + (PC[2] - AC[2]) ** 2 < 1600) || !CC.particlesEnabled()) {
          const CC = this.flames.get(lC);
          return void(CC && this.setEmitting(CC, !1))
        }
        const KC = null !== (oC = this.flames.get(lC)) && void 0 !== oC ? oC : this.create(CC, lC, PC),
          LC = null !== (aC = CC.getDrawnHeading(lC)) && void 0 !== aC ? aC : 0,
          vC = this.at;
        vC[0] = PC[0] - .35 * Math.sin(LC), vC[1] = PC[1] + 1.05, vC[2] = PC[2] - .35 * Math.cos(LC), KC.particles.moveTo(vC), this.setEmitting(KC, !0)
      }
      setEmitting(CC, DC) {
        CC.emitting !== DC && (CC.emitting = DC, DC || (CC.offAt = performance.now()), CC.particles.setEmitRate(DC ? 60 : 0))
      }
      create(CC, DC, lC) {
        const oC = {
          particles: CC.createParticles(qi, {
            pos: lC,
            half: ei
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(DC, oC), oC
      }
    }

    function Fi(CC) {
      return "Reactor Frame" === ao("reactor", CC)
    }

    function Ji(CC) {
      return tl("reactor", CC) && !Fi(CC) && (CC.startsWith("Reactor Glass") || CC.startsWith("Reactor Port"))
    }
    const Oi = "baf2Goal";
    class Vi {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [da.h.subscribe("setDirectionArrow", (CC => {
          let {
            id: DC,
            position: lC
          } = CC;
          DC === Oi && (this.goal = lC, this.checkedAt = -1 / 0)
        })), da.h.subscribe("clearDirectionArrow", (CC => {
          let {
            id: DC
          } = CC;
          null !== DC && DC !== Oi || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const CC of this.subs) da.h.unsubscribe(CC)
      }
      sideOf(CC, DC, lC, oC) {
        const aC = this.goal;
        if (!aC) return 0;
        lC - this.checkedAt > 1e3 && (this.checkedAt = lC, this.open = function(CC, DC) {
          const [lC, oC, aC] = CC.map(Math.floor);
          if (!Ji(DC(lC, oC, aC))) return null;
          for (const [PC, AC] of [
              [1, 0],
              [0, 1]
            ]) {
            const CC = DC(lC + PC, oC, aC + AC),
              KC = DC(lC - PC, oC, aC - AC);
            if (Fi(KC) && Ji(CC)) return [PC, 0, AC];
            if (Fi(CC) && Ji(KC)) return [0 - PC, 0, 0 - AC]
          }
          return null
        }(aC, ((DC, lC, oC) => CC.blockIdToBlockName(CC.getBlockId(DC, lC, oC)))));
        const PC = this.open;
        if (!PC) return 0;
        const AC = oC(aC);
        if (Math.abs(AC.x - DC.x) > .05 || Math.abs(AC.y - DC.y) > .05) return 0;
        const KC = oC([aC[0] + PC[0], aC[1], aC[2] + PC[2]]).x - AC.x;
        return Math.abs(KC) < .3 ? 0 : KC > 0 ? 1 : -1
      }
    }
    class Hi {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Vi, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.uQ = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.aE = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((CC => {
          for (const DC of CC) DC.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(DC.target, DC.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.uQ || this.clear()
        }, window.addEventListener("resize", this.aE)
      }
      onAfterRender(CC, DC) {
        var lC;
        this.api = CC, this.project = null !== (lC = null === DC || void 0 === DC ? void 0 : DC.projectWorldPosToScreenPos) && void 0 !== lC ? lC : null, this.queued || this.uQ || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.uQ = !0;
        for (const CC of this.moved.keys()) CC.style.transform = "";
        this.moved.clear();
        for (const CC of this.sideLabels.keys()) CC.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.aE)
      }
      clear() {
        for (const PC of this.moved.keys()) PC.isConnected || this.moved.delete(PC);
        for (const PC of this.sideLabels.keys()) PC.isConnected || this.sideLabels.delete(PC);
        if (0 === this.arrows.length) return;
        const CC = performance.now(),
          DC = CC - this.refreshedAt > 1e3;
        DC && (this.refreshedAt = CC, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const lC = this.trackerBox(),
          oC = this.barsBox(),
          aC = this.toastBox(DC);
        (lC || oC || aC) && DC && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let PC = 0; PC < this.arrows.length; PC++) {
          const DC = this.arrows[PC];
          this.labelOffsets.set(DC, this.runLabelAside(DC, CC));
          const AC = (lC ? this.shiftLeftOf(DC, lC) : 0) || this.shiftOnScreen(DC),
            KC = Math.min(oC ? this.liftAbove(DC, oC, AC) : 0, aC ? this.liftAbove(DC, aC, AC) : 0),
            LC = this.moved.get(DC);
          if (0 !== AC || 0 !== KC) {
            const CC = 0 === KC ? `translateX(${AC}px)` : `translate(${AC}px, ${KC}px)`;
            LC !== CC && (DC.style.transform = CC, this.moved.set(DC, CC))
          } else void 0 !== LC && (DC.style.transform = "", this.moved.delete(DC))
        }
      }
      trackerBox() {
        var CC, DC;
        const lC = null !== (CC = this.tracker) && void 0 !== CC && CC.isConnected ? this.tracker : null !== (DC = this.trackers[0]) && void 0 !== DC ? DC : null;
        if (lC !== this.tracker && this.watch(lC), this.boxStale && lC) {
          var oC, aC, PC;
          this.boxStale = !1;
          const CC = lC.closest(".NoRoom") ? null : lC.getBoundingClientRect(),
            DC = CC && CC.width > 0 ? null === (oC = this.hud) || void 0 === oC ? void 0 : oC.getBoundingClientRect() : void 0,
            AC = CC && DC ? Math.max(CC.top, DC.top) : null !== (aC = null === CC || void 0 === CC ? void 0 : CC.top) && void 0 !== aC ? aC : 0,
            KC = CC && DC ? Math.min(CC.bottom, DC.bottom) : null !== (PC = null === CC || void 0 === CC ? void 0 : CC.bottom) && void 0 !== PC ? PC : 0;
          this.box = CC && CC.width > 0 && KC > AC ? {
            left: CC.left,
            top: AC,
            right: CC.right,
            bottom: KC
          } : null
        }
        return lC ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var CC;
          this.barsStale = !1;
          const DC = null === (CC = this.statBars[0]) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
          this.bars = DC && DC.width > 0 && DC.height > 0 ? {
            left: DC.left,
            top: DC.top,
            right: DC.right,
            bottom: DC.bottom
          } : null
        }
        return this.bars
      }
      toastBox(CC) {
        var DC;
        const lC = null !== (DC = this.toasts[0]) && void 0 !== DC ? DC : null;
        if (lC !== this.toastEl || CC && lC) {
          this.toastEl = lC;
          const CC = null === lC || void 0 === lC ? void 0 : lC.getBoundingClientRect();
          this.toast = CC && CC.width > 0 && CC.height > 0 ? {
            left: CC.left,
            top: CC.top,
            right: CC.right,
            bottom: CC.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(CC, DC, lC) {
        var oC;
        const aC = this.anchorOf(CC);
        if (!aC) return 0;
        const PC = aC.x + lC + (null !== (oC = this.labelOffsets.get(CC)) && void 0 !== oC ? oC : 0),
          {
            halfWidth: AC,
            labelled: KC
          } = this.extentOf(CC),
          LC = aC.y + this.em * (KC ? 6.2 : 3);
        return LC < DC.top - 6 || PC + AC < DC.left - 6 || PC - AC > DC.right + 6 ? 0 : DC.top - 6 - LC
      }
      watch(CC) {
        var DC, lC;
        this.tracker && this.sizes.unobserve(this.tracker), null === (DC = this.hud) || void 0 === DC || DC.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = CC, this.hud = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.closest(".Baf2QuestHud")) && void 0 !== lC ? lC : null, this.box = null, this.boxStale = !0, CC && this.sizes.observe(CC), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(CC, DC) {
        var lC;
        const oC = this.anchorOf(CC);
        if (!oC) return 0;
        const {
          y: aC
        } = oC, PC = oC.x + (null !== (lC = this.labelOffsets.get(CC)) && void 0 !== lC ? lC : 0), AC = this.em, {
          halfWidth: KC,
          labelled: LC
        } = this.extentOf(CC), vC = aC - AC, bC = PC + KC;
        return aC + AC * (LC ? 6.2 : 3) < DC.top || vC > DC.bottom || bC < DC.left - 6 || PC - KC > DC.right ? 0 : Math.max(DC.left - 6 - bC, 6 - (PC - KC))
      }
      shiftOnScreen(CC) {
        var DC;
        const lC = this.anchorOf(CC);
        if (!lC) return 0;
        const {
          halfWidth: oC
        } = this.extentOf(CC), aC = lC.x + (null !== (DC = this.labelOffsets.get(CC)) && void 0 !== DC ? DC : 0), PC = aC + oC - (this.innerWidth - 6);
        return PC > 0 ? -PC : Math.max(0, 6 - (aC - oC))
      }
      runLabelAside(CC, DC) {
        var lC;
        let oC = null;
        for (let AC = 0; AC < CC.children.length; AC++) CC.children[AC].classList.contains("DirectionArrowLabel") && (oC = CC.children[AC]);
        if (!oC) return 0;
        const aC = CC.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(CC) : null,
          PC = (aC && this.api ? this.side.sideOf(this.api, {
            x: aC.x / this.innerWidth * 100,
            y: aC.y / this.innerHeight * 100
          }, DC, this.project) : 0) * this.halfWidthOf(oC);
        return PC !== (null !== (lC = this.sideLabels.get(oC)) && void 0 !== lC ? lC : 0) && (oC.style.transform = 0 === PC ? "" : `translateX(-50%) translateX(${PC}px)`, 0 === PC ? this.sideLabels.delete(oC) : this.sideLabels.set(oC, PC)), PC
      }
      extentOf(CC) {
        let DC = this.em,
          lC = !1;
        for (let oC = 0; oC < CC.children.length; oC++) {
          const aC = CC.children[oC],
            PC = aC.classList.contains("DirectionArrowLabel");
          lC ||= PC, (PC || aC.classList.contains("DirectionArrowDistance")) && (DC = Math.max(DC, this.halfWidthOf(aC)))
        }
        return {
          halfWidth: DC,
          labelled: lC
        }
      }
      halfWidthOf(CC) {
        let DC = this.halfWidths.get(CC);
        return void 0 === DC && (DC = CC.offsetWidth / 2, this.halfWidths.set(CC, DC), this.sizes.observe(CC), this.labels.add(CC)), DC
      }
      forgetGoneLabels() {
        for (const CC of this.labels) CC.isConnected || (this.sizes.unobserve(CC), this.halfWidths.delete(CC), this.labels.delete(CC))
      }
      anchorOf(CC) {
        const DC = CC.style.translate,
          lC = this.anchors.get(CC);
        if (lC && lC.translate === DC && lC.innerWidth === this.innerWidth && lC.innerHeight === this.innerHeight) return lC;
        const oC = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(DC);
        if (!oC) return null;
        const aC = {
          translate: DC,
          x: parseFloat(oC[1]) / 100 * this.innerWidth,
          y: parseFloat(oC[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(CC, aC), aC
      }
    }
    const Wi = "Baf2ArrowText";

    function mi(CC, DC) {
      const lC = CC.rows.find((CC => CC.current));
      return dC(CC.tutorial) && null !== lC && void 0 !== lC && lC.item && Ha(lC) && sC(lC.item).includes(DC) ? lC.item : null
    }
    const fi = new class {
      constructor(CC) {
        this.select = CC, this.picks = new Map
      }
      open(CC, DC, lC) {
        const oC = mi(DC, CC);
        null !== oC && this.yk(CC, oC, lC)
      }
      follow(CC, DC) {
        if (KC())
          for (const [lC, {
              item: oC,
              had: aC
            }] of this.picks) {
            const PC = mi(CC, lC);
            PC !== oC && (null !== PC && DC(oC) > aC ? this.yk(lC, PC, DC) : this.picks.delete(lC))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      yk(CC, DC, lC) {
        this.picks.set(CC, {
          item: DC,
          had: lC(DC)
        }), this.select(CC, DC)
      }
    }(Ma.p);

    function Gi(CC) {
      return DC => {
        let lC = 0;
        for (const oC of CC.getInventoryItems())(null === oC || void 0 === oC ? void 0 : oC.name) === DC && (lC += null === oC.amount ? 1 : Math.max(oC.amount, 0));
        return lC
      }
    }

    function gi(CC, DC, lC, oC) {
      CC.getClientOption(DC, "canCraft") && "inventory" !== Ra.e.get("openInGameMenuName") && (fi.open(lC, oC.get(), Gi(CC)), da.h.zb("toggleMenu", `inventory|${lC}`))
    }
    let zi = null,
      Yi = !1;

    function Ni(CC) {
      const DC = (0, XP.d)();
      CC === zi && DC === Yi || (zi = CC, Yi = DC, (0, Ma.s)(function(CC, DC) {
        const lC = new Map;
        for (let oC = CC + 1; oC <= aC.length; oC++) {
          const aC = FP(oC, CC, DC);
          if (aC)
            for (const DC of iC(oC).unlocks) lC.set(DC, {
              ...aC,
              stepsAway: oC - CC
            })
        }
        return lC
      }(CC, DC)))
    }

    function CX() {
      return (0, Ma.u)(tP(Object.keys(BC), dP)), () => {
        (0, Ma.u)([])
      }
    }

    function DX(CC, DC, lC) {
      var oC, aC;
      const PC = CC.getTargetedBlock();
      if (!PC || ! function(CC, DC, lC) {
          if ("Chest" !== DC) return !1;
          const oC = CC.split("|")[0];
          if (!vl(oC) || 0 === MD[oC].outputSlots.length) return !1;
          const aC = yy(CC);
          return lC[0] === aC[0] && lC[1] === aC[1] && lC[2] === aC[2]
        }(lC, null === (oC = CC.joC(DC)) || void 0 === oC ? void 0 : oC.name, PC.normal)) return !1;
      const [AC, KC, LC] = PC.Ry, vC = CC.getBlockId(AC, KC, LC);
      return 0 === vC || !0 === (null === (aC = UC.j[vC]) || void 0 === aC ? void 0 : aC.canBePlacedOver)
    }
    var lX = lC(38480);
    const oX = new Set(rl.e);
    class aX {
      constructor(CC) {
        this.toasts = CC, this.lastAt = -1 / 0
      }
      onAltAction(CC, DC, lC) {
        const oC = CC.getTargetedBlock();
        if (!oC || function(CC) {
            const DC = CC.split("|")[0];
            return vl(DC) || null !== uo(DC) || jC(DC) || rl.e.includes(DC)
          }(lC) && !oX.has(lC.split("|")[0])) return;
        const aC = CC.joC(DC);
        if (!aC || !oX.has(aC.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const PC = aC.typeObj.id,
          [AC, KC, LC] = oC.Ry,
          vC = CC.getBlockId(AC, KC, LC),
          bC = UC.j[vC];
        (0 === vC || null !== bC && void 0 !== bC && bC.Bk || null !== bC && void 0 !== bC && bC.canBePlacedOver) && CC.isSolidToPlayerBlockId(PC) && CC.canModifyBlockAt(AC, KC, LC) && CC.GlC(AC, KC, LC, PC) && !CC.GlC(AC, KC, LC, PC, DC) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, MC.ee)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, MC.I.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class PX {
      constructor(CC) {
        this.show = CC, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(CC, DC, lC) {
        var oC;
        if (!DC) return this.started = null, void this.gatedThisHold.clear();
        if (!CC) return void(this.started = null);
        const aC = `${CC.x},${CC.y},${CC.z},${CC.eK}`;
        if (aC === this.started) return;
        this.started = aC;
        const PC = qo(CC.y) ? Ny(CC.block, CC.eK, CC.level) : null;
        if (null === PC || this.gatedThisHold.has(aC)) return;
        this.gatedThisHold.add(aC);
        const AC = CC.block.split("|")[0];
        lC - (null !== (oC = this.hintedAt.get(AC)) && void 0 !== oC ? oC : -1 / 0) < 5e3 || (this.hintedAt.set(AC, lC), this.show({
          baf2ToastText: py(PC, CC.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var AX = lC(46);

    function KX(CC, DC) {
      const lC = [...CC.baf2CoreBankPaused];
      for (const [aC] of CC.baf2CoreBanked) lC.push(aC);
      for (const AC of aC) {
        for (const {
            item: CC
          }
          of AC.cost) lC.push(CC);
        for (const CC of AC.newDeposits) lC.push(CC.block);
        for (const CC of AC.unlocks) lC.push(CC, ZC(CC));
        AC.reward && lC.push(AC.reward);
        for (const {
            item: CC
          }
          of null !== (oC = null === (PC = AC.charge) || void 0 === PC ? void 0 : PC.items) && void 0 !== oC ? oC : []) {
          var oC, PC;
          lC.push(CC)
        }
      }
      return {
        message: CC,
        itemNames: DC([...new Set(lC)])
      }
    }
    const LX = "baf2MultiblockGuide";
    const vX = new Map;
    const bX = function(CC, DC, lC, aC) {
      let {
        localPlayerId: PC
      } = aC;
      const AC = new bK,
        KC = new Nh,
        vC = new Ak,
        bC = new ak(vC),
        cC = (CC, DC) => {
          DC ? bC.observe(CC) : bC.unobserve(CC)
        },
        hC = new lk,
        kC = new Lk(cC),
        QC = CC => kC.covers(CC),
        rC = new Bk;
      let yC;
      const iC = new dA((CC => {
          yC.sendCommand(CC)
        })),
        XC = () => {
          iC.send("baf2questbook")
        },
        RC = CC => function(CC, DC, lC) {
          const oC = {};
          for (const aC of lC) {
            let lC = vX.get(aC);
            void 0 === lC && (lC = CC.getItemStat(DC, aC, "displayName"), vX.set(aC, lC)), oC[aC] = lC
          }
          return oC
        }(yC, PC, CC),
        EC = new ta(XC),
        xC = new Fk((() => Ra.e.get("loadingOverlayVisible"))),
        nC = new Rb(iC, EC, xC),
        wC = new Wk,
        uC = new aX(xC),
        SC = new PX((CC => {
          xC.show(CC, CC.baf2ToastMs)
        })),
        BC = new CQ(cC),
        sC = new jy(BC),
        ZC = new XA,
        TC = new gy,
        dC = new zA,
        eC = new KQ({
          read: () => !1 !== AX.i.getItem(LX),
          write: CC => {
            AX.i.setItem(LX, CC)
          }
        }),
        qC = new MQ(eC),
        tC = new qQ(eC),
        FC = new Pr(eC, (CC => function(CC, DC) {
          const lC = fK(DC.w, DC.h, DC.d),
            oC = new Uint8Array(lC);
          for (let aC = 0; aC < lC; aC++) {
            const lC = sQ(CC, Nl(DC, oo(DC, aC)));
            oC[aC] = null === lC ? 0 : VK(lC)
          }
          return oC
        }(yC, CC)), zQ(iC)),
        JC = new Ar(eC, zQ(iC)),
        OC = new or,
        WC = (CC, DC) => {
          let [lC, oC, aC] = CC;
          OC.answered(DC) || xC.show({
            baf2ToastText: [(0, MC.ee)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: lC,
                h: oC,
                d: aC
              }
            }, MC.I.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      FC.onSizeNotTaken(WC), JC.onSizeNotTaken(WC);
      const mC = new br,
        fC = new Hr(eC),
        gC = new mr,
        zC = new oy(gC),
        YC = new Qy,
        pC = new Sy,
        CD = new qy(pC),
        DD = new Gy(pC),
        lD = pC.lookSource(),
        oD = new vi({
          handles: CC => lD.handles(CC) || CC === IC,
          line: (CC, DC) => CC === IC ? function(CC, DC, lC) {
            var oC;
            const aC = HC(null === (oC = DC.at(lC)) || void 0 === oC ? void 0 : oC.item);
            return null === aC ? {
              key: `${Ai}lookFarmEmpty`
            } : {
              key: CC.blockIdToBlockName(CC.getBlockId(lC[0], lC[1], lC[2])).endsWith("|Running") ? `${Ai}lookFarmRunning` : `${Ai}lookFarmWaiting`,
              keys: {
                mob: VC(aC)
              }
            }
          }(yC, BC, DC) : lD.line(CC, DC),
          version: () => lD.version() + BC.version()
        }, (CC => FQ(eC.all(), CC, (CC => sQ(yC, CC)))), (() => EC.get().tier)),
        aD = new Br,
        PD = new wi,
        AD = new Zi,
        KD = Zi.blade(),
        LD = new ti,
        vD = new Gk,
        bD = new Hi,
        hD = new Mi,
        kD = new di;
      let QD = -1 / 0,
        rD = 0,
        yD = -1 / 0,
        iD = -1 / 0;
      const XD = () => {
          iC.send("baf2islandsclose"), iD = Date.now()
        },
        RD = [];

      function ED(CC) {
        var DC, lC, oC, aC, PC, AC, LC;
        "core" === (null === (DC = KC.get()) || void 0 === DC ? void 0 : DC.kind) && "core" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && iC.send("baf2coreclose"), "power" === (null === (lC = KC.get()) || void 0 === lC ? void 0 : lC.kind) && "power" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && iC.send("baf2powerclose"), "water" === (null === (oC = KC.get()) || void 0 === oC ? void 0 : oC.kind) && "water" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && iC.send(NC.u), "terminal" === (null === (aC = KC.get()) || void 0 === aC ? void 0 : aC.kind) && "terminal" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && iC.send("baf2terminalclose"), "islands" === (null === (PC = KC.get()) || void 0 === PC ? void 0 : PC.kind) && "islands" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && XD();
        const vC = pC.getStatus();
        "collider" === (null === (AC = KC.get()) || void 0 === AC ? void 0 : AC.kind) && "collider" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && vC && iC.send(ZL(vC, "close"));
        const bC = CC => "reactor" === CC || "battery" === CC;
        if (bC(null === (LC = KC.get()) || void 0 === LC ? void 0 : LC.kind) && !bC(null === CC || void 0 === CC ? void 0 : CC.kind)) {
          var cC, hC, kC;
          const CC = "reactor" === (null === (cC = KC.get()) || void 0 === cC ? void 0 : cC.kind) ? null === (hC = FC.get()) || void 0 === hC ? void 0 : hC.status.baf2RxAt : null === (kC = JC.get()) || void 0 === kC ? void 0 : kC.status.baf2BatAt;
          CC && iC.send(cD(CC, "close"))
        }
        "quests" === (null === CC || void 0 === CC ? void 0 : CC.kind) && XC(), KC.set(CC), null === CC && wC.release()
      }

      function xD() {
        (0, Xa.k)(), ED(null)
      }
      let nD = new Set,
        wD = !1;
      const uD = {
        onCreate: CC => {
          yC = CC, yC.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const DC of BD) {
            const CC = MD[DC].inputSlots ? jK(AC) : nK(DC, AC, ZC, iC);
            RD.push((0, ya.g)(DC, CC))
          }
          RD.push((0, Xa.I)((0, oC.createElement)(oC.Fragment, null, (0, oC.createElement)(ck, {
            controller: kC
          }), (0, oC.createElement)(oQ, {
            store: BC
          }), (0, oC.createElement)(ci, {
            store: oD
          }), (0, oC.createElement)(qk, {
            store: EC
          }), (0, oC.createElement)(Vk, {
            store: xC
          }), (0, oC.createElement)(mk, {
            store: wC
          }), (0, oC.createElement)(zk, {
            store: vD
          }), (0, oC.createElement)(vr, {
            store: mC
          }), (0, oC.createElement)(fr, {
            store: gC
          })), {
            content: (0, oC.createElement)(ph, {
              commands: iC,
              store: KC,
              power: ZC,
              water: dC,
              reactor: FC,
              battery: JC,
              collider: pC,
              terminal: TC,
              quests: EC,
              tutorial: nC,
              close: Xa.l,
              leave: () => {
                wC.dropHeld(), (0, Xa.k)()
              },
              askIslands: () => {
                iD = -1 / 0, QD = Date.now(), rD = iC.send(GC)
              },
              openSocial: () => {
                (0, Xa.k)(), Ra.e.set({
                  openEverythingMenuName: cl.n.SOCIAL
                })
              },
              showCore: CC => {
                ED({
                  kind: "core",
                  core: CC
                }), iC.send("baf2corereopen")
              }
            }),
            onClose: () => {
              ED(null)
            }
          })), RD.push((0, ia.x)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              ED({
                kind: "quests"
              }), (0, Xa.x)()
            }
          })), RD.push(function(CC, DC) {
            let lC = null,
              oC = () => {};
            const aC = DC => {
              var aC;
              let {
                tutorial: PC,
                tutorialKnown: AC
              } = DC;
              (null === (aC = lC) || void 0 === aC ? void 0 : aC.tutorial) === PC && lC.tutorialKnown === AC || (lC = {
                tutorial: PC,
                tutorialKnown: AC
              }, oC = (0, ia.x)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: ib[PC],
                icon: {
                  kind: "icon",
                  name: yb[PC]
                },
                iconOnly: !0,
                disabled: !AC,
                className: "Baf2TutorialButton",
                onClick: () => {
                  CC.next()
                }
              }))
            };
            aC(DC.get());
            const PC = da.h.subscribe(Ia, aC);
            return () => {
              da.h.unsubscribe(PC), oC()
            }
          }(nC, EC)), wD = !1, RD.push((0, XP.k)((() => {
            null !== zi && Ni(zi)
          }))), RD.push(CX()), RD.push(function() {
            const CC = da.h.subscribe(Ia, Na),
              DC = () => {
                if (Ya) {
                  const CC = Ya;
                  Ya = null, (0, Ma.t)(CC)
                }
              },
              lC = da.h.subscribe("toggleMenu", (CC => {
                "inventory" === (null === CC || void 0 === CC ? void 0 : CC.split("|")[0]) && DC()
              })),
              oC = da.h.subscribe("appManagerUpdated|openInGameMenuName", (CC => {
                "inventory" === CC && DC()
              }));
            return () => {
              da.h.unsubscribe(CC), da.h.unsubscribe(lC), da.h.unsubscribe(oC)
            }
          }()), RD.push(function(CC) {
            const DC = Gi(CC),
              lC = da.h.subscribe(Ia, (CC => {
                fi.follow(CC, DC)
              }));
            return () => {
              da.h.unsubscribe(lC), fi.clear()
            }
          }(yC)), RD.push(function() {
            const CC = document.documentElement,
              DC = (0, Zk.b)(".InvenBodyRight", [], (() => {
                const DC = document.querySelector(".InvenBodyRight");
                DC && CC.style.setProperty("--baf2-backpack-width", `${DC.offsetWidth}px`)
              }));
            return () => {
              DC(), CC.style.removeProperty("--baf2-backpack-width")
            }
          }()), RD.push(function() {
            const CC = document.documentElement;
            return CC.classList.add(Wi), () => {
              CC.classList.remove(Wi)
            }
          }()), RD.push((() => {
            bC.dispose(), vC.dispose()
          })), rC.start(yC), RD.push((() => {
            rC.dispose(), LD.dispose(), sC.dispose()
          }))
        },
        onClose: () => {
          (0, Ma.t)([]), Ya = null, za = new Set, zi = null, (0, Ma.s)(new Map), vX.clear();
          for (const CC of RD) CC();
          EC.dispose(), oD.dispose(), xC.dispose(), wC.dispose(), aD.dispose(), PD.dispose(yC), qC.dispose(yC), tC.dispose(yC), fC.dispose(yC), zC.dispose(yC), gC.dispose(), YC.dispose(), eC.dispose(), FC.dispose(), JC.dispose(), mC.dispose(), AD.dispose(), KD.dispose(), vD.dispose(), CD.dispose(yC), DD.dispose(yC), pC.dispose(), bD.dispose(), iC.clear()
        },
        onAfterRender: (CC, DC) => {
          var lC, oC, aC;
          try {
            rC.onAfterRender(DC)
          } catch (vC) {
            console.error("Error drawing BAF2 belt items", vC)
          }
          try {
            LD.onAfterRender(yC, PC)
          } catch (vC) {
            console.error("Error drawing BAF2 jet flames", vC)
          }
          wD || (wD = !0, iC.send("baf2clientready"));
          const AC = yC.getPositionView(PC);
          kC.onAfterRender(DC, AC, hC), BC.onAfterRender(DC, AC, hC, QC), bC.run(hC), aD.onAfterRender(yC, AC), PD.onAfterRender(yC, AC), sC.onAfterRender(yC, AC), qC.onAfterRender(yC, AC), tC.onAfterRender(yC, PC, AC), fC.onAfterRender(yC, PC, AC), zC.onAfterRender(yC, PC), YC.onAfterRender(yC, AC), EC.onPlayerY(AC[1]), CD.onAfterRender(yC), DD.onAfterRender(yC, PC, AC);
          const LC = yC.getTargetedBlock();
          oD.onAfterRender(yC, PC, null !== (lC = null === LC || void 0 === LC ? void 0 : LC.ACC) && void 0 !== lC ? lC : 0, null !== (oC = null === LC || void 0 === LC ? void 0 : LC.position) && void 0 !== oC ? oC : null), bD.onAfterRender(yC, DC), SC.onMining(function(CC, DC) {
            var lC, oC;
            const aC = CC.getMiningBlock();
            if (!aC) return null;
            const PC = (0, UC.h)(CC.getBlockId(aC[0], aC[1], aC[2])),
              AC = null !== (lC = null === (oC = CC.joC(DC)) || void 0 === oC ? void 0 : oC.name) && void 0 !== lC ? lC : null,
              KC = CC.getItemStat(DC, PC.split("|")[0], "harvestLevel");
            return {
              block: PC,
              x: aC[0],
              y: aC[1],
              z: aC[2],
              eK: AC,
              level: KC
            }
          }(yC, PC), yC.isMining(), performance.now()), "dropMap" === (null === (aC = KC.get()) || void 0 === aC ? void 0 : aC.kind) && qo(AC[1]) && xD()
        },
        onPlayerChangeBlock: (CC, DC, lC, oC, aC, AC) => {
          CC === PC && function(CC, DC, lC, oC, aC, PC, AC) {
            const KC = Ti(PC, AC, CC.isPlayerCrouching(DC));
            if (null === KC) return;
            if (CC.zy(lC, oC, aC, KC), !CC.getClientOption(DC, "canPickUpItems")) return;
            const LC = Al[KC.split("|")[0]];
            var vC, bC, cC;
            void 0 !== LC && (vC = CC.getInventoryItems(), bC = LC, cC = LQ.c.maxItemStackSize, CC.getInventoryFreeSlotCount(DC) > 0 || vC.some((CC => null !== CC && CC.name === bC && null !== CC.amount && CC.amount < cC))) && CC.playSound(DC, (0, lX.f)("pickUp"), .5, 1)
          }(yC, CC, DC, lC, oC, aC, AC)
        },
        onPlayerAltAction: (CC, DC, lC, oC, aC) => {
          var AC, KC;
          if (!yC.getClientOption(PC, "canPickUpItems")) return;
          const LC = null !== (AC = null === (KC = yC.joC(PC)) || void 0 === KC ? void 0 : KC.name) && void 0 !== AC ? AC : null,
            vC = function(CC, DC) {
              const lC = CC.split("|")[0];
              return jC(lC) && DC !== Ka && "Sky Pack" !== DC ? lC : null
            }(aC, LC);
          if (null !== vC) return void(hD.tap(vC, performance.now()) && gi(yC, PC, vC, EC));
          if (!Oo(LC)) return;
          const bC = kD.isNewPress(performance.now()),
            cC = function(CC, DC, lC) {
              return !Oo(DC) || lC ? null : Yo(CC)
            }(aC, LC, yC.isPlayerCrouching(PC));
          null !== cC && bC && yC.zy(DC, lC, oC, cC)
        },
        onPlayerAttemptAltAction: (CC, DC, lC, oC, aC) => {
          if (function(CC, DC, lC, oC, aC) {
              "Workbench" === oC.split("|")[0] && CC.getClientOption(lC, "canCraft") && (fi.open("Workbench", aC.get(), Gi(CC)), DC.send("baf2station Workbench"))
            }(yC, iC, PC, aC, EC), DX(yC, PC, aC)) return "preventAction";
          uC.onAltAction(yC, PC, aC)
        },
        onReceivedMessageFromServer: (CC, DC) => {
          if ("baf2MachineStatus" === CC) {
            var lC, oC, aC, vC, bC, cC, hC, QC, XC, nC, uC, jC, SC, sC, UC, MC;
            const CC = DC,
              PC = CC.baf2MachineTaught;
            AC.set(CC.baf2MachinePos, {
              status: CC.baf2MachineStatus,
              power: null !== (lC = CC.baf2MachinePower) && void 0 !== lC ? lC : null,
              opLeftMs: null !== (oC = CC.baf2MachineOpLeftMs) && void 0 !== oC ? oC : null,
              dug: CC.baf2MachineYield ? {
                item: CC.baf2MachineYield,
                name: RC([CC.baf2MachineYield])[CC.baf2MachineYield]
              } : null,
              powerCap: null !== (aC = CC.baf2MachinePowerCap) && void 0 !== aC ? aC : null,
              powerRates: null !== (vC = CC.baf2MachinePowerRates) && void 0 !== vC ? vC : null,
              coupled: !0 === CC.baf2MachineCoupled,
              couplerLevel: null !== (bC = CC.baf2MachineCoupler) && void 0 !== bC ? bC : 1,
              taught: PC,
              taughtName: PC ? RC([PC])[PC] : null,
              tier: null !== (cC = CC.baf2MachineTier) && void 0 !== cC ? cC : null,
              input: null !== (hC = CC.baf2MachineInput) && void 0 !== hC ? hC : null,
              inertCoupler: null !== (QC = CC.baf2MachineInertCoupler) && void 0 !== QC ? QC : null,
              inputShort: null !== (XC = CC.baf2MachineInputShort) && void 0 !== XC ? XC : null,
              field: null !== (nC = CC.baf2MachineField) && void 0 !== nC ? nC : null,
              noSeeds: !0 === CC.baf2MachineNoSeeds,
              fuelFed: !0 === CC.baf2MachineFuelFed,
              fuelFeeds: !0 === CC.baf2MachineFuelFeeds,
              coreFull: !0 === CC.baf2MachineCoreFull,
              waterUnpowered: !0 === CC.baf2MachineWaterUnpowered,
              powerShort: !0 === CC.baf2MachinePowerShort,
              powerWait: !0 === CC.baf2MachinePowerWait,
              reactorPowered: !0 === CC.baf2MachineReactorPowered,
              fuelLeftMs: null !== (uC = CC.baf2MachineFuelLeftMs) && void 0 !== uC ? uC : null,
              burning: null !== (jC = CC.baf2MachineBurning) && void 0 !== jC ? jC : null,
              fuelKeep: null !== (SC = CC.baf2MachineFuelKeep) && void 0 !== SC ? SC : null,
              water: null !== (sC = CC.baf2MachineWater) && void 0 !== sC ? sC : null,
              farm: null !== (UC = CC.baf2MachineFarm) && void 0 !== UC ? UC : null,
              cryo: null !== (MC = CC.baf2MachineCryo) && void 0 !== MC ? MC : null
            })
          } else if ("baf2StationOpen" === CC) {
            const CC = DC.baf2Station;
            hD.consumeServerOpen(CC, performance.now()) || gi(yC, PC, CC, EC)
          } else if ("baf2Power" === CC) {
            const CC = DC;
            ZC.set(CC), CC.baf2PowerOpen && (ED({
              kind: "power"
            }), (0, Xa.x)())
          } else if (CC === NC.x) {
            const CC = DC;
            dC.set(CC), CC.baf2WaterOpen && (ED({
              kind: "water"
            }), (0, Xa.x)())
          } else if ("baf2RxPlans" === CC) {
            var IC, qC, tC;
            const CC = DC;
            eC.my(CC);
            const lC = new Set(CC.baf2RxPlanList.map((CC => {
              let [DC, lC, oC] = CC;
              return `${DC},${lC},${oC}`
            })));
            mC.retain(lC);
            const oC = null === (IC = KC.get()) || void 0 === IC ? void 0 : IC.kind,
              aC = "reactor" === oC ? null === (qC = FC.get()) || void 0 === qC ? void 0 : qC.status.baf2RxAt : "battery" === oC ? null === (tC = JC.get()) || void 0 === tC ? void 0 : tC.status.baf2BatAt : void 0;
            aC && nD.has(aC.join(",")) && !lC.has(aC.join(",")) && xD(), nD = lC
          } else if ("baf2RxStatus" === CC) {
            const CC = DC;
            FC.set(CC), CC.baf2RxOpen && (ED({
              kind: "reactor"
            }), (0, Xa.x)())
          } else if ("baf2BatStatus" === CC) {
            const CC = DC;
            JC.set(CC), CC.baf2BatOpen && (ED({
              kind: "battery"
            }), (0, Xa.x)())
          } else if ("baf2RxAlarm" === CC) mC.my(DC);
          else if ("baf2Bomb" === CC) gC.my(DC, yC.getPositionView(PC));
          else if ("baf2Fallout" === CC) YC.my(DC);
          else if ("baf2ColBeams" === CC) pC.onBeams(DC);
          else if ("baf2ColStatus" === CC) {
            const CC = DC;
            var VC, HC;
            if (pC.onStatus(CC), CC.baf2ColOpen) pC.onOpen(null !== (VC = null === (HC = yC.joC(PC)) || void 0 === HC ? void 0 : HC.name) && void 0 !== VC ? VC : null), ED({
              kind: "collider"
            }), (0, Xa.x)()
          } else if ("baf2Terminal" === CC) {
            const CC = DC;
            var WC;
            if (TC.apply(CC)) CC.baf2TermReset && (ED({
              kind: "terminal"
            }), (0, Xa.x)());
            else "terminal" === (null === (WC = KC.get()) || void 0 === WC ? void 0 : WC.kind) && (KC.set(null), (0, Xa.k)())
          } else if ("baf2Core" === CC) {
            var fC;
            const CC = DC;
            if (LC(!0 === CC.baf2CoreNuclear), function(CC, DC) {
                return "core" === (null === CC || void 0 === CC ? void 0 : CC.kind) && DC.baf2CoreTier > CC.core.message.baf2CoreTier
              }(KC.get(), CC)) return void(0, Xa.k)();
            if (CC.baf2CoreRefresh && "core" !== (null === (fC = KC.get()) || void 0 === fC ? void 0 : fC.kind)) return;
            ED({
              kind: "core",
              core: KX(CC, RC)
            }), CC.baf2CoreRefresh || (0, Xa.x)()
          } else if ("baf2WrenchUndo" === CC) {
            const {
              baf2WrenchPos: CC,
              baf2WrenchBlock: lC
            } = DC;
            yC.zy(CC[0], CC[1], CC[2], lC)
          } else if ("baf2Toast" === CC) {
            const CC = DC;
            OC.heard(performance.now(), CC.baf2ToastMs), xC.show(CC)
          } else if ("baf2Area" === CC) wC.arrive(DC, null !== KC.get());
          else if ("baf2Quest" === CC) {
            const CC = DC;
            LC(!0 === CC.baf2QuestNuclear), EC.set(CC, function(CC, DC) {
              var lC, oC, aC, PC, AC;
              const KC = [];
              for (const [, , bC, , , , , , cC, hC] of CC.baf2QuestSteps) null !== bC && KC.push(bC), KC.push(...null !== cC && void 0 !== cC ? cC : [], ...null !== hC && void 0 !== hC ? hC : []);
              CC.baf2QuestReward && KC.push(CC.baf2QuestReward);
              const LC = null === (lC = CC.baf2QuestSide) || void 0 === lC ? void 0 : lC[2][2];
              LC && KC.push(LC), KC.push(...null !== (oC = null === (aC = CC.baf2QuestSide) || void 0 === aC ? void 0 : aC[2][8]) && void 0 !== oC ? oC : [], ...null !== (PC = null === (AC = CC.baf2QuestSide) || void 0 === AC ? void 0 : AC[2][9]) && void 0 !== PC ? PC : []);
              for (const [bC] of null !== (vC = CC.baf2QuestAlso) && void 0 !== vC ? vC : []) {
                var vC;
                KC.push(bC)
              }
              return DC(KC)
            }(CC, RC)), Ni(CC.baf2QuestTier)
          } else if ("baf2Route" === CC) ! function(CC, DC) {
            let {
              baf2RouteCells: lC,
              baf2RouteInto: oC
            } = DC;
            0 !== lC.length && oC ? CC.setRouteChevrons({
              cells: lC.map(((CC, DC) => {
                const [aC, , PC] = function(CC, DC, lC) {
                  const oC = lC + 1 < CC.length ? CC[lC + 1] : DC;
                  return [oC[0] - CC[lC][0], 0, oC[2] - CC[lC][2]]
                }(lC, oC, DC);
                return {
                  pos: CC,
                  way: [aC, PC]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : CC.setRouteChevrons(null)
          }(yC, DC);
          else if ("baf2QuestBook" === CC) EC.setBook(DC);
          else if ("baf2Stalls" === CC) kC.set(DC.baf2StallCells);
          else if (CC === rl.s) rC.onMoves(DC);
          else if (CC === rl.m) rC.onLines(DC);
          else if ("baf2Labels" === CC) BC.my(DC);
          else if ("baf2DropMap" === CC) ED({
            kind: "dropMap",
            dropMap: DC
          }), (0, Xa.x)();
          else if ("baf2Islands" === CC) {
            var zC, CD;
            const CC = DC;
            if (iC.syncIslandEdits(CC.baf2IslandsAnswered), !CC.baf2IslandsOpen && "islands" !== (null === (zC = KC.get()) || void 0 === zC ? void 0 : zC.kind)) return;
            if (CC.baf2IslandsOpen) {
              var DD, lD;
              const DC = Ra.e.get("openEverythingMenuName"),
                lC = iC.sent() >= rD,
                oC = "other" !== (kD = {
                  askedAtMs: QD,
                  askSent: lC,
                  reaskedAtMs: yD,
                  nowMs: Date.now(),
                  panel: null !== (DD = null === (lD = KC.get()) || void 0 === lD ? void 0 : lD.kind) && void 0 !== DD ? DD : null,
                  inGameMenu: Ra.e.get("openInGameMenuName"),
                  everythingMenu: null === DC ? null : DC === cl.n.SHOP ? "shop" : "other",
                  focusInvite: void 0 !== CC.baf2IslandsFocusInvite
                }).everythingMenu && (!!kD.focusInvite || "islands" === kD.panel && "clientGame" === kD.inGameMenu || !(kD.nowMs - kD.reaskedAtMs < jv) && (kD.askSent && kD.nowMs - kD.askedAtMs < jv ? "core" === kD.panel && "clientGame" === kD.inGameMenu && null === kD.everythingMenu : "shop" === kD.everythingMenu || null === kD.inGameMenu));
              if (lC && (QD = -1 / 0), yD = -1 / 0, !oC) return void XD()
            }
            const lC = (aD = CC.baf2IslandsOpen, PD = "islands" === (null === (CD = KC.get()) || void 0 === CD ? void 0 : CD.kind), bD = iD, cD = Date.now(), aD && !PD && cD - bD < jv);
            ED({
              kind: "islands",
              islands: CC,
              arrivedAtMs: Date.now(),
              backToCore: Sv(KC.get())
            }), lC && (iD = -1 / 0, yD = Date.now(), iC.send(GC)), CC.baf2IslandsOpen && ("clientGame" !== Ra.e.get("openInGameMenuName") && (0, Ea.e)(), (0, Xa.x)())
          } else if ("baf2CoopTransfer" === CC) {
            var oD;
            const CC = DC;
            CC.baf2TransferOn ? (ED({
              kind: "transfer",
              transfer: CC,
              arrivedAtMs: Date.now()
            }), (0, Xa.x)()) : "transfer" === (null === (oD = KC.get()) || void 0 === oD ? void 0 : oD.kind) && (0, Xa.k)()
          } else "baf2IslandLeft" === CC ? (wC.dropHeld(), null !== KC.get() && xD(), "inventory" === Ra.e.get("openInGameMenuName") && (0, Ea.e)()) : "baf2Arc" === CC ? AD.my(yC, DC) : "baf2Blade" === CC ? KD.onBlade(yC, DC) : "baf2JetFlame" === CC ? LD.my(yC, DC) : "baf2GearPower" === CC && vD.my(DC);
          var aD, PD, bD, cD, kD
        }
      };
      return uD
    }
  },
  40557: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => KC
    });
    var oC = lC(382),
      aC = lC(35846),
      PC = lC(4738);

    function AC(CC) {
      const DC = (0, PC.c)(CC);
      return (0, oC.ac)(CC, void 0 === DC ? void 0 : (0, aC.displayNameOf)(DC))
    }

    function KC(CC, DC) {
      return CC(AC(DC))
    }
  },
  40594: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      const oC = new Set,
        aC = new ResizeObserver(lC),
        PC = () => {
          const DC = new Set(document.querySelectorAll(CC));
          let PC = !1;
          for (const CC of oC) DC.has(CC) || (aC.unobserve(CC), oC.delete(CC), PC = !0);
          for (const CC of DC) oC.has(CC) || (aC.observe(CC), AC.observe(CC, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), oC.add(CC));
          PC && lC()
        },
        AC = new MutationObserver((DC => {
          DC.some((CC => "attributes" === CC.type)) && lC(), DC.some((DC => function(CC, DC, lC) {
            if ("childList" !== CC.type) return !1;
            for (const oC of CC.addedNodes)
              if (oC instanceof Element && (oC.matches(DC) || oC.querySelector(DC))) return !0;
            for (const oC of CC.removedNodes)
              if (oC instanceof Element)
                for (const CC of lC)
                  if (oC.contains(CC)) return !0;
            return !1
          }(DC, CC, oC))) && PC()
        }));
      AC.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KC of DC) aC.observe(KC);
      return window.addEventListener("resize", lC), PC(), lC(), () => {
        aC.disconnect(), AC.disconnect(), window.removeEventListener("resize", lC)
      }
    }
    lC.d(DC, {
      b: () => oC
    })
  },
  40575: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(40568);
    const aC = 5,
      PC = [0, 0, 0],
      AC = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function KC(CC, DC, lC, KC, LC, vC) {
      let [bC, cC, hC] = KC;
      const kC = (bC + .5 - lC[0]) ** 2 + (cC - lC[1]) ** 2 + (hC + .5 - lC[2]) ** 2;
      let QC = null;
      kC <= vC ** 2 && (PC[0] = bC + .5, PC[1] = cC + LC, PC[2] = hC + .5, QC = DC.projectWorldPosToViewport(PC));
      const rC = null !== QC && QC.x > -aC && QC.x < 100 + aC && QC.y > -aC && QC.y < 100 + aC;
      return (0, oC.f)(CC, !rC), rC ? (AC.x = QC.x, AC.y = QC.y, AC.distSq = kC, AC) : null
    }
  },
  40566: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      h: () => KC,
      k: () => AC
    });
    var oC = lC(850);
    const aC = "(max-height: 420px), (max-width: 650px)";

    function PC() {
      return (0, oC.b)(aC)
    }

    function AC(CC) {
      return (0, oC.h)(aC, CC)
    }

    function KC() {
      return (0, oC.f)(aC)
    }
  },
  40568: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => PC
    });
    const oC = new WeakMap;

    function aC(CC) {
      let DC = oC.get(CC);
      return DC || (DC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, oC.set(CC, DC)), DC
    }

    function PC(CC, DC) {
      const lC = aC(CC);
      lC.hidden !== DC && (lC.hidden = DC, CC.hidden = DC)
    }

    function AC(CC, DC, lC) {
      const oC = aC(CC);
      oC.x === DC && oC.y === lC || (oC.x = DC, oC.y = lC, CC.style.translate = `${DC}vw ${lC}vh`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);