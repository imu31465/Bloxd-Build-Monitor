/*! For license information please see i61msn.144.9406fa82.chunk.js.LICENSE.txt */
export const id = 144;
export const ids = [144];
export const modules = {
  8505: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Graph: () => eP,
      debug: () => mR,
      default: () => rR,
      graphlib: () => sP,
      layout: () => vR,
      util: () => OR,
      version: () => sJ
    });
    var AP = Object.defineProperty,
      fP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? AP(PP, JP, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: RP
      }) : PP[JP] = RP)(PP, "symbol" != typeof JP ? JP + "" : JP, RP),
      sP = {};
    ((PP, JP) => {
      for (var RP in JP) AP(PP, RP, {
        get: JP[RP],
        enumerable: !0
      })
    })(sP, {
      Graph: () => eP,
      alg: () => xP
    });
    var SP = Object.defineProperty,
      GP = (PP, JP) => {
        for (var RP in JP) SP(PP, RP, {
          get: JP[RP],
          enumerable: !0
        })
      },
      lP = class {
        constructor(PP) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, PP && (this._isDirected = !("directed" in PP) || PP.directed, this._isMultigraph = "multigraph" in PP && PP.multigraph, this._isCompound = "compound" in PP && PP.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(PP) {
          return this._label = PP, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(PP) {
          return this._defaultNodeLabelFn = "function" != typeof PP ? () => PP : PP, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((PP => 0 === Object.keys(this._in[PP]).length))
        }
        sinks() {
          return this.nodes().filter((PP => 0 === Object.keys(this._out[PP]).length))
        }
        setNodes(PP, JP) {
          return PP.forEach((PP => {
            void 0 !== JP ? this.setNode(PP, JP) : this.setNode(PP)
          })), this
        }
        setNode(PP, JP) {
          return PP in this._nodes ? (arguments.length > 1 && (this._nodes[PP] = JP), this) : (this._nodes[PP] = arguments.length > 1 ? JP : this._defaultNodeLabelFn(PP), this._isCompound && (this._parent[PP] = "\0", this._children[PP] = {}, this._children["\0"][PP] = !0), this._in[PP] = {}, this._preds[PP] = {}, this._out[PP] = {}, this._sucs[PP] = {}, ++this._nodeCount, this)
        }
        node(PP) {
          return this._nodes[PP]
        }
        hasNode(PP) {
          return PP in this._nodes
        }
        removeNode(PP) {
          if (PP in this._nodes) {
            let JP = PP => this.removeEdge(this._edgeObjs[PP]);
            delete this._nodes[PP], this._isCompound && (this._removeFromParentsChildList(PP), delete this._parent[PP], this.children(PP).forEach((PP => {
              this.setParent(PP)
            })), delete this._children[PP]), Object.keys(this._in[PP]).forEach(JP), delete this._in[PP], delete this._preds[PP], Object.keys(this._out[PP]).forEach(JP), delete this._out[PP], delete this._sucs[PP], --this._nodeCount
          }
          return this
        }
        setParent(PP, JP) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === JP) JP = "\0";
          else {
            for (let RP = JP += ""; void 0 !== RP; RP = this.parent(RP))
              if (RP === PP) throw new Error("Setting " + JP + " as parent of " + PP + " would create a cycle");
            this.setNode(JP)
          }
          return this.setNode(PP), this._removeFromParentsChildList(PP), this._parent[PP] = JP, this._children[JP][PP] = !0, this
        }
        parent(PP) {
          if (this._isCompound) {
            let JP = this._parent[PP];
            if ("\0" !== JP) return JP
          }
        }
        children() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let JP = this._children[PP];
            if (JP) return Object.keys(JP)
          } else {
            if ("\0" === PP) return this.nodes();
            if (this.hasNode(PP)) return []
          }
          return []
        }
        predecessors(PP) {
          let JP = this._preds[PP];
          if (JP) return Object.keys(JP)
        }
        successors(PP) {
          let JP = this._sucs[PP];
          if (JP) return Object.keys(JP)
        }
        neighbors(PP) {
          let JP = this.predecessors(PP);
          if (JP) {
            let RP = new Set(JP),
              AP = this.successors(PP);
            if (AP)
              for (let PP of AP) RP.add(PP);
            return Array.from(RP.values())
          }
        }
        isLeaf(PP) {
          var JP;
          let RP;
          return RP = this.isDirected() ? this.successors(PP) : this.neighbors(PP), 0 === (null != (JP = null == RP ? void 0 : RP.length) ? JP : 0)
        }
        filterNodes(PP) {
          let JP = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          JP.setGraph(this.graph()), Object.entries(this._nodes).forEach((RP => {
            let [AP, fP] = RP;
            PP(AP) && JP.setNode(AP, fP)
          })), Object.values(this._edgeObjs).forEach((PP => {
            JP.hasNode(PP.v) && JP.hasNode(PP.w) && JP.setEdge(PP, this.edge(PP))
          }));
          let RP = {},
            AP = PP => {
              let fP = this.parent(PP);
              return !fP || JP.hasNode(fP) ? (RP[PP] = fP, fP) : fP in RP ? RP[fP] : AP(fP)
            };
          return this._isCompound && JP.nodes().forEach((PP => JP.setParent(PP, AP(PP)))), JP
        }
        setDefaultEdgeLabel(PP) {
          return this._defaultEdgeLabelFn = "function" != typeof PP ? () => PP : PP, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(PP, JP) {
          return PP.reduce(((PP, RP) => (void 0 !== JP ? this.setEdge(PP, RP, JP) : this.setEdge(PP, RP), RP))), this
        }
        setEdge(PP, JP, RP, AP) {
          let fP, sP, SP, GP, lP = !1;
          "object" == typeof PP && null !== PP && "v" in PP ? (fP = PP.v, sP = PP.w, SP = PP.name, 2 === arguments.length && (GP = JP, lP = !0)) : (fP = PP, sP = JP, SP = AP, arguments.length > 2 && (GP = RP, lP = !0)), fP = "" + fP, sP = "" + sP, void 0 !== SP && (SP = "" + SP);
          let IP = gP(this._isDirected, fP, sP, SP);
          if (IP in this._edgeLabels) return lP && (this._edgeLabels[IP] = GP), this;
          if (void 0 !== SP && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(fP), this.setNode(sP), this._edgeLabels[IP] = lP ? GP : this._defaultEdgeLabelFn(fP, sP, SP);
          let jP = function(PP, JP, RP, AP) {
            let fP = "" + JP,
              sP = "" + RP;
            if (!PP && fP > sP) {
              let PP = fP;
              fP = sP, sP = PP
            }
            let SP = {
              v: fP,
              w: sP
            };
            return AP && (SP.name = AP), SP
          }(this._isDirected, fP, sP, SP);
          return fP = jP.v, sP = jP.w, Object.freeze(jP), this._edgeObjs[IP] = jP, wP(this._preds[sP], fP), wP(this._sucs[fP], sP), this._in[sP][IP] = jP, this._out[fP][IP] = jP, this._edgeCount++, this
        }
        edge(PP, JP, RP) {
          let AP = 1 === arguments.length ? jP(this._isDirected, PP) : gP(this._isDirected, PP, JP, RP);
          return this._edgeLabels[AP]
        }
        edgeAsObj(PP, JP, RP) {
          let AP = 1 === arguments.length ? this.edge(PP) : this.edge(PP, JP, RP);
          return "object" != typeof AP || null === AP ? {
            label: AP
          } : AP
        }
        hasEdge(PP, JP, RP) {
          return (1 === arguments.length ? jP(this._isDirected, PP) : gP(this._isDirected, PP, JP, RP)) in this._edgeLabels
        }
        removeEdge(PP, JP, RP) {
          let AP = 1 === arguments.length ? jP(this._isDirected, PP) : gP(this._isDirected, PP, JP, RP),
            fP = this._edgeObjs[AP];
          if (fP) {
            let PP = fP.v,
              JP = fP.w;
            delete this._edgeLabels[AP], delete this._edgeObjs[AP], IP(this._preds[JP], PP), IP(this._sucs[PP], JP), delete this._in[JP][AP], delete this._out[PP][AP], this._edgeCount--
          }
          return this
        }
        inEdges(PP, JP) {
          return this.isDirected() ? this.filterEdges(this._in[PP], PP, JP) : this.nodeEdges(PP, JP)
        }
        outEdges(PP, JP) {
          return this.isDirected() ? this.filterEdges(this._out[PP], PP, JP) : this.nodeEdges(PP, JP)
        }
        nodeEdges(PP, JP) {
          if (PP in this._nodes) return this.filterEdges({
            ...this._in[PP],
            ...this._out[PP]
          }, PP, JP)
        }
        _removeFromParentsChildList(PP) {
          delete this._children[this._parent[PP]][PP]
        }
        filterEdges(PP, JP, RP) {
          if (!PP) return;
          let AP = Object.values(PP);
          return RP ? AP.filter((PP => PP.v === JP && PP.w === RP || PP.v === RP && PP.w === JP)) : AP
        }
      };

    function wP(PP, JP) {
      PP[JP] ? PP[JP]++ : PP[JP] = 1
    }

    function IP(PP, JP) {
      void 0 !== PP[JP] && !--PP[JP] && delete PP[JP]
    }

    function gP(PP, JP, RP, AP) {
      let fP = "" + JP,
        sP = "" + RP;
      if (!PP && fP > sP) {
        let PP = fP;
        fP = sP, sP = PP
      }
      return fP + "\x01" + sP + "\x01" + (void 0 === AP ? "\0" : AP)
    }

    function jP(PP, JP) {
      return gP(PP, JP.v, JP.w, JP.name)
    }

    function vP(PP) {
      let JP = {
          options: {
            directed: PP.isDirected(),
            multigraph: PP.isMultigraph(),
            compound: PP.isCompound()
          },
          nodes: yP(PP),
          edges: zP(PP)
        },
        RP = PP.graph();
      return void 0 !== RP && (JP.value = structuredClone(RP)), JP
    }

    function yP(PP) {
      return PP.nodes().map((JP => {
        let RP = PP.node(JP),
          AP = PP.parent(JP),
          fP = {
            v: JP
          };
        return void 0 !== RP && (fP.value = RP), void 0 !== AP && (fP.parent = AP), fP
      }))
    }

    function zP(PP) {
      return PP.edges().map((JP => {
        let RP = PP.edge(JP),
          AP = {
            v: JP.v,
            w: JP.w
          };
        return void 0 !== JP.name && (AP.name = JP.name), void 0 !== RP && (AP.value = RP), AP
      }))
    }

    function pP(PP) {
      let JP = new lP(PP.options);
      return void 0 !== PP.value && JP.setGraph(PP.value), PP.nodes.forEach((PP => {
        JP.setNode(PP.v, PP.value), PP.parent && JP.setParent(PP.v, PP.parent)
      })), PP.edges.forEach((PP => {
        JP.setEdge({
          v: PP.v,
          w: PP.w,
          name: PP.name
        }, PP.value)
      })), JP
    }
    GP({}, {
      read: () => pP,
      write: () => vP
    });
    var xP = {};
    GP(xP, {
      CycleException: () => mP,
      bellmanFord: () => HP,
      components: () => ZP,
      dijkstra: () => TP,
      dijkstraAll: () => hP,
      findCycles: () => YP,
      floydWarshall: () => WP,
      isAcyclic: () => rP,
      postorder: () => cP,
      preorder: () => FP,
      prim: () => kP,
      shortestPaths: () => qP,
      tarjan: () => aP,
      topsort: () => OP
    });
    var LP = () => 1;

    function HP(PP, JP, RP, AP) {
      return function(PP, JP, RP, AP) {
        let fP, sP = {},
          SP = 0,
          GP = PP.nodes(),
          lP = function(PP) {
            let JP = sP[PP.v],
              AP = sP[PP.w];
            if (!JP || !AP) return;
            let SP = RP(PP);
            JP.distance + SP < AP.distance && (sP[PP.w] = {
              distance: JP.distance + SP,
              predecessor: PP.v
            }, fP = !0)
          },
          wP = function() {
            GP.forEach((function(PP) {
              AP(PP).forEach((function(JP) {
                let RP = JP.v === PP ? JP.v : JP.w,
                  AP = RP === JP.v ? JP.w : JP.v;
                lP({
                  v: RP,
                  w: AP
                })
              }))
            }))
          };
        GP.forEach((function(PP) {
          let RP = PP === JP ? 0 : Number.POSITIVE_INFINITY;
          sP[PP] = {
            distance: RP,
            predecessor: ""
          }
        }));
        let IP = GP.length;
        for (let gP = 1; gP < IP && (fP = !1, SP++, wP(), fP); gP++);
        if (SP === IP - 1 && (fP = !1, wP(), fP)) throw new Error("The graph contains a negative weight cycle");
        return sP
      }(PP, String(JP), RP || LP, AP || function(JP) {
        var RP;
        return null != (RP = PP.outEdges(JP)) ? RP : []
      })
    }

    function ZP(PP) {
      let JP, RP = {},
        AP = [];

      function fP(AP) {
        var sP, SP;
        AP in RP || (RP[AP] = !0, JP.push(AP), null == (sP = PP.successors(AP)) || sP.forEach(fP), null == (SP = PP.predecessors(AP)) || SP.forEach(fP))
      }
      return PP.nodes().forEach((function(PP) {
        JP = [], fP(PP), JP.length && AP.push(JP)
      })), AP
    }
    var nP = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((PP => PP.key))
        }
        has(PP) {
          return PP in this._keyIndices
        }
        priority(PP) {
          let JP = this._keyIndices[PP];
          if (void 0 !== JP) return this._arr[JP].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(PP, JP) {
          let RP = this._keyIndices,
            AP = String(PP);
          if (!(AP in RP)) {
            let PP = this._arr,
              fP = PP.length;
            return RP[AP] = fP, PP.push({
              key: AP,
              priority: JP
            }), this._decrease(fP), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let PP = this._arr.pop();
          return delete this._keyIndices[PP.key], this._heapify(0), PP.key
        }
        decrease(PP, JP) {
          let RP = this._keyIndices[PP];
          if (void 0 === RP) throw new Error(`Key not found: ${PP}`);
          let AP = this._arr[RP].priority;
          if (JP > AP) throw new Error(`New priority is greater than current priority. Key: ${PP} Old: ${AP} New: ${JP}`);
          this._arr[RP].priority = JP, this._decrease(RP)
        }
        _heapify(PP) {
          let JP = this._arr,
            RP = 2 * PP,
            AP = RP + 1,
            fP = PP;
          RP < JP.length && (fP = JP[RP].priority < JP[fP].priority ? RP : fP, AP < JP.length && (fP = JP[AP].priority < JP[fP].priority ? AP : fP), fP !== PP && (this._swap(PP, fP), this._heapify(fP)))
        }
        _decrease(PP) {
          let JP, RP = this._arr,
            AP = RP[PP].priority;
          for (; 0 !== PP && (JP = PP >> 1, !(RP[JP].priority < AP));) this._swap(PP, JP), PP = JP
        }
        _swap(PP, JP) {
          let RP = this._arr,
            AP = this._keyIndices,
            fP = RP[PP],
            sP = RP[JP];
          RP[PP] = sP, RP[JP] = fP, AP[sP.key] = PP, AP[fP.key] = JP
        }
      },
      DP = () => 1;

    function TP(PP, JP, RP, AP) {
      return function(PP, JP, RP, AP) {
        let fP, sP, SP = {},
          GP = new nP,
          lP = function(PP) {
            let JP = PP.v !== fP ? PP.v : PP.w,
              AP = SP[JP];
            if (!AP) return;
            let lP = RP(PP),
              wP = sP.distance + lP;
            if (lP < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + PP + " Weight: " + lP);
            wP < AP.distance && (AP.distance = wP, AP.predecessor = fP, GP.decrease(JP, wP))
          };
        for (PP.nodes().forEach((function(PP) {
            let RP = PP === JP ? 0 : Number.POSITIVE_INFINITY;
            SP[PP] = {
              distance: RP,
              predecessor: ""
            }, GP.add(PP, RP)
          })); GP.size() > 0;) {
          fP = GP.removeMin();
          let PP = SP[fP];
          if (!PP || PP.distance === Number.POSITIVE_INFINITY) break;
          sP = PP, AP(fP).forEach(lP)
        }
        return SP
      }(PP, String(JP), RP || DP, AP || function(JP) {
        var RP;
        return null != (RP = PP.outEdges(JP)) ? RP : []
      })
    }

    function hP(PP, JP, RP) {
      return PP.nodes().reduce((function(AP, fP) {
        return AP[fP] = TP(PP, fP, JP, RP), AP
      }), {})
    }

    function aP(PP) {
      let JP = 0,
        RP = [],
        AP = {},
        fP = [];

      function sP(SP) {
        var GP;
        let lP = AP[SP] = {
          onStack: !0,
          lowlink: JP,
          index: JP++
        };
        if (RP.push(SP), null == (GP = PP.successors(SP)) || GP.forEach((function(PP) {
            if (PP in AP) {
              let JP = AP[PP];
              null != JP && JP.onStack && (lP.lowlink = Math.min(lP.lowlink, JP.index))
            } else {
              sP(PP);
              let JP = AP[PP];
              JP && (lP.lowlink = Math.min(lP.lowlink, JP.lowlink))
            }
          })), lP.lowlink === lP.index) {
          let PP, JP = [];
          do {
            PP = RP.pop();
            let fP = AP[PP];
            fP && (fP.onStack = !1), JP.push(PP)
          } while (SP !== PP);
          fP.push(JP)
        }
      }
      return PP.nodes().forEach((function(PP) {
        PP in AP || sP(PP)
      })), fP
    }

    function YP(PP) {
      return aP(PP).filter((function(JP) {
        var RP;
        let AP = JP[0];
        return !!AP && (JP.length > 1 || 1 === JP.length && (null != (RP = PP.outEdges(AP, AP)) ? RP : []).length > 0)
      }))
    }
    var iP = () => 1;

    function WP(PP, JP, RP) {
      return function(PP, JP, RP) {
        let AP = {},
          fP = PP.nodes();
        return fP.forEach((function(PP) {
          let sP = {};
          AP[PP] = sP, sP[PP] = {
            distance: 0,
            predecessor: ""
          }, fP.forEach((function(JP) {
            PP !== JP && (sP[JP] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), RP(PP).forEach((function(RP) {
            let AP = RP.v === PP ? RP.w : RP.v,
              fP = JP(RP);
            sP[AP] = {
              distance: fP,
              predecessor: PP
            }
          }))
        })), fP.forEach((function(PP) {
          let JP = AP[PP];
          JP && fP.forEach((function(RP) {
            let sP = AP[RP];
            sP && fP.forEach((function(RP) {
              let AP = sP[PP],
                fP = JP[RP],
                SP = sP[RP];
              if (AP && fP && SP) {
                let PP = AP.distance + fP.distance;
                PP < SP.distance && (SP.distance = PP, SP.predecessor = fP.predecessor)
              }
            }))
          }))
        })), AP
      }(PP, JP || iP, RP || function(JP) {
        var RP;
        return null != (RP = PP.outEdges(JP)) ? RP : []
      })
    }
    var mP = class extends Error {
      constructor(PP) {
        super(PP), this.name = "CycleException"
      }
    };

    function OP(PP) {
      let JP = {},
        RP = {},
        AP = [];
      if (PP.sinks().forEach((function fP(sP) {
          var SP;
          if (sP in RP) throw new mP;
          sP in JP || (RP[sP] = !0, JP[sP] = !0, null == (SP = PP.predecessors(sP)) || SP.forEach(fP), delete RP[sP], AP.push(sP))
        })), Object.keys(JP).length !== PP.nodeCount()) throw new mP;
      return AP
    }

    function rP(PP) {
      try {
        OP(PP)
      } catch (JP) {
        if (JP instanceof mP) return !1;
        throw JP
      }
      return !0
    }

    function XP(PP, JP, RP, AP, fP) {
      Array.isArray(JP) || (JP = [JP]);
      let sP = JP => {
          var RP;
          return null != (RP = PP.isDirected() ? PP.successors(JP) : PP.neighbors(JP)) ? RP : []
        },
        SP = {};
      return JP.forEach((function(JP) {
        if (!PP.hasNode(JP)) throw new Error("Graph does not have node: " + JP);
        fP = oP(PP, JP, "post" === RP, SP, sP, AP, fP)
      })), fP
    }

    function oP(PP, JP, RP, AP, fP, sP, SP) {
      return JP in AP || (AP[JP] = !0, RP || (SP = sP(SP, JP)), fP(JP).forEach((function(JP) {
        SP = oP(PP, JP, RP, AP, fP, sP, SP)
      })), RP && (SP = sP(SP, JP))), SP
    }

    function NP(PP, JP, RP) {
      return XP(PP, JP, RP, (function(PP, JP) {
        return PP.push(JP), PP
      }), [])
    }

    function cP(PP, JP) {
      return NP(PP, JP, "post")
    }

    function FP(PP, JP) {
      return NP(PP, JP, "pre")
    }

    function kP(PP, JP) {
      var RP;
      let AP, fP = new lP,
        sP = {},
        SP = new nP;

      function GP(PP) {
        let RP = PP.v === AP ? PP.w : PP.v,
          fP = SP.priority(RP);
        if (void 0 !== fP) {
          let GP = JP(PP);
          GP < fP && (sP[RP] = AP, SP.decrease(RP, GP))
        }
      }
      if (0 === PP.nodeCount()) return fP;
      PP.nodes().forEach((function(PP) {
        SP.add(PP, Number.POSITIVE_INFINITY), fP.setNode(PP)
      }));
      let wP = PP.nodes()[0];
      void 0 !== wP && SP.decrease(wP, 0);
      let IP = !1;
      for (; SP.size() > 0;) {
        if (AP = SP.removeMin(), AP in sP) fP.setEdge(AP, sP[AP]);
        else {
          if (IP) throw new Error("Input graph is not connected: " + PP);
          IP = !0
        }
        null == (RP = PP.nodeEdges(AP)) || RP.forEach(GP)
      }
      return fP
    }

    function qP(PP, JP, RP, AP) {
      return function(PP, JP, RP, AP) {
        if (void 0 === RP) return TP(PP, JP, RP, AP);
        let fP = !1,
          sP = PP.nodes();
        for (let SP = 0; SP < sP.length; SP++) {
          let GP = sP[SP];
          if (void 0 === GP) continue;
          let lP = AP(GP);
          for (let PP = 0; PP < lP.length; PP++) {
            let JP = lP[PP];
            if (!JP) continue;
            let AP = JP.v === GP ? JP.v : JP.w;
            RP({
              v: AP,
              w: AP === JP.v ? JP.w : JP.v
            }) < 0 && (fP = !0)
          }
          if (fP) return HP(PP, JP, RP, AP)
        }
        return TP(PP, JP, RP, AP)
      }(PP, JP, RP, null != AP ? AP : JP => {
        var RP;
        return null != (RP = PP.outEdges(JP)) ? RP : []
      })
    }
    var eP = lP;

    function dP(PP, JP, RP, AP) {
      let fP = AP;
      for (; PP.hasNode(fP);) fP = uP(AP);
      return RP.dummy = JP, PP.setNode(fP, RP), fP
    }

    function KP(PP) {
      let JP = new eP({
        multigraph: PP.isMultigraph()
      }).setGraph(PP.graph());
      return PP.nodes().forEach((RP => {
        PP.children(RP).length || JP.setNode(RP, PP.node(RP))
      })), PP.edges().forEach((RP => {
        JP.setEdge(RP, PP.edge(RP))
      })), JP
    }

    function BP(PP, JP) {
      let RP, AP, fP = PP.x,
        sP = PP.y,
        SP = JP.x - fP,
        GP = JP.y - sP,
        lP = PP.width / 2,
        wP = PP.height / 2;
      if (!SP && !GP) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(GP) * lP > Math.abs(SP) * wP ? (GP < 0 && (wP = -wP), RP = wP * SP / GP, AP = wP) : (SP < 0 && (lP = -lP), RP = lP, AP = lP * GP / SP), {
        x: fP + RP,
        y: sP + AP
      }
    }

    function QP(PP) {
      let JP = PJ(tP(PP) + 1).map((() => []));
      return PP.nodes().forEach((RP => {
        let AP = PP.node(RP),
          fP = AP.rank;
        void 0 !== fP && (JP[fP] || (JP[fP] = []), JP[fP][AP.order] = RP)
      })), JP
    }

    function CP(PP, JP, RP, AP) {
      let fP = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (fP.rank = RP, fP.order = AP), dP(PP, "border", fP, JP)
    }
    var MP = 65535;

    function UP(PP, JP) {
      if (JP.length > MP) {
        let RP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MP,
            RP = [];
          for (let AP = 0; AP < PP.length; AP += JP) {
            let fP = PP.slice(AP, AP + JP);
            RP.push(fP)
          }
          return RP
        }(JP);
        return PP(...RP.map((JP => PP(...JP))))
      }
      return PP(...JP)
    }

    function tP(PP) {
      let JP = PP.nodes().map((JP => {
        let RP = PP.node(JP).rank;
        return void 0 === RP ? Number.MIN_VALUE : RP
      }));
      return UP(Math.max, JP)
    }

    function bP(PP, JP) {
      let RP = Date.now();
      try {
        return JP()
      } finally {
        console.log(PP + " time: " + (Date.now() - RP) + "ms")
      }
    }

    function VP(PP, JP) {
      return JP()
    }
    var EP = 0;

    function uP(PP) {
      return PP + "" + ++EP
    }

    function PJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == JP && (JP = PP, PP = 0);
      let AP = PP => PP < JP;
      RP < 0 && (AP = PP => JP < PP);
      let fP = [];
      for (let sP = PP; AP(sP); sP += RP) fP.push(sP);
      return fP
    }

    function JJ(PP, JP) {
      let RP = {};
      for (let AP of JP) void 0 !== PP[AP] && (RP[AP] = PP[AP]);
      return RP
    }

    function RJ(PP, JP) {
      let RP;
      return RP = "string" == typeof JP ? PP => PP[JP] : JP, Object.entries(PP).reduce(((PP, JP) => {
        let [AP, fP] = JP;
        return PP[AP] = RP(fP, AP), PP
      }), {})
    }
    var AJ = "\0";

    function fJ(PP, JP, RP) {
      var AP, fP, sP, SP, GP, lP;
      if (!(PP && JP && RP && "edge" === JP.dummy && "edge" === RP.dummy && JP.edgeObj && RP.edgeObj && PP[JP.edgeObj.v] && PP[RP.edgeObj.v] && PP[JP.edgeObj.w] && PP[RP.edgeObj.w])) return 0;
      let wP = !0;
      JP.edgeObj.w === RP.edgeObj.w && (wP = !1);
      let IP = wP ? null != (fP = null == (AP = PP[JP.edgeObj.v]) ? void 0 : AP.rank) ? fP : NaN : null != (SP = null == (sP = PP[JP.edgeObj.w]) ? void 0 : sP.rank) ? SP : NaN,
        gP = Object.entries(PP).find((PP => {
          var RP, AP;
          return (null == (RP = PP[1].edgeObj) ? void 0 : RP.v) === JP.edgeObj.v && (null == (AP = PP[1].edgeObj) ? void 0 : AP.w) === JP.edgeObj.w && PP[1].rank === IP
        })),
        jP = Object.entries(PP).find((PP => {
          var JP, AP;
          return (null == (JP = PP[1].edgeObj) ? void 0 : JP.v) === RP.edgeObj.v && (null == (AP = PP[1].edgeObj) ? void 0 : AP.w) === RP.edgeObj.w && PP[1].rank === IP
        }));
      if (!gP || !jP) return 0;
      let vP = null != (GP = gP[1].order) ? GP : NaN,
        yP = null != (lP = jP[1].order) ? lP : NaN;
      return isNaN(vP - yP) ? 0 : vP - yP
    }
    var sJ = "3.1.1";

    function SJ(PP) {
      PP._prev._next = PP._next, PP._next._prev = PP._prev, delete PP._next, delete PP._prev
    }

    function GJ(PP, JP) {
      if ("_next" !== PP && "_prev" !== PP) return JP
    }
    var lJ = class {
        constructor() {
          fP(this, "_sentinel");
          let PP = {};
          PP._next = PP._prev = PP, this._sentinel = PP
        }
        dequeue() {
          let PP = this._sentinel,
            JP = PP._prev;
          if (JP !== PP) return SJ(JP), JP
        }
        enqueue(PP) {
          let JP = this._sentinel;
          PP._prev && PP._next && SJ(PP), PP._next = JP._next, JP._next._prev = PP, JP._next = PP, PP._prev = JP
        }
        toString() {
          let PP = [],
            JP = this._sentinel,
            RP = JP._prev;
          for (; RP !== JP;) PP.push(JSON.stringify(RP, GJ)), RP = RP._prev;
          return "[" + PP.join(", ") + "]"
        }
      },
      wJ = () => 1;

    function IJ(PP, JP) {
      if (PP.nodeCount() <= 1) return [];
      let RP = function(PP, JP) {
        let RP = new eP,
          AP = 0,
          fP = 0;
        PP.nodes().forEach((PP => {
          RP.setNode(PP, {
            v: PP,
            in: 0,
            out: 0
          })
        })), PP.edges().forEach((PP => {
          let sP = RP.edge(PP.v, PP.w) || 0,
            SP = JP(PP),
            GP = sP + SP;
          RP.setEdge(PP.v, PP.w, GP);
          let lP = RP.node(PP.v),
            wP = RP.node(PP.w);
          fP = Math.max(fP, lP.out += SP), AP = Math.max(AP, wP.in += SP)
        }));
        let sP = function(PP) {
            let JP = [];
            for (let RP = 0; RP < PP; RP++) JP.push(RP);
            return JP
          }(fP + AP + 3).map((() => new lJ)),
          SP = AP + 1;
        return RP.nodes().forEach((PP => {
          jJ(sP, SP, RP.node(PP))
        })), {
          graph: RP,
          buckets: sP,
          zeroIdx: SP
        }
      }(PP, JP || wJ);
      return function(PP, JP, RP) {
        var AP;
        let fP, sP = [],
          SP = JP[JP.length - 1],
          GP = JP[0];
        for (; PP.nodeCount();) {
          for (; fP = GP.dequeue();) gJ(PP, JP, RP, fP);
          for (; fP = SP.dequeue();) gJ(PP, JP, RP, fP);
          if (PP.nodeCount())
            for (let SP = JP.length - 2; SP > 0; --SP)
              if (fP = null == (AP = JP[SP]) ? void 0 : AP.dequeue(), fP) {
                sP = sP.concat(gJ(PP, JP, RP, fP, !0) || []);
                break
              }
        }
        return sP
      }(RP.graph, RP.buckets, RP.zeroIdx).flatMap((JP => PP.outEdges(JP.v, JP.w) || []))
    }

    function gJ(PP, JP, RP, AP, fP) {
      let sP = [],
        SP = fP ? sP : void 0;
      return (PP.inEdges(AP.v) || []).forEach((AP => {
        let SP = PP.edge(AP),
          GP = PP.node(AP.v);
        fP && sP.push({
          v: AP.v,
          w: AP.w
        }), GP.out -= SP, jJ(JP, RP, GP)
      })), (PP.outEdges(AP.v) || []).forEach((AP => {
        let fP = PP.edge(AP),
          sP = AP.w,
          SP = PP.node(sP);
        SP.in -= fP, jJ(JP, RP, SP)
      })), PP.removeNode(AP.v), SP
    }

    function jJ(PP, JP, RP) {
      var AP, fP, sP;
      RP.out ? RP.in ? null == (sP = PP[RP.out - RP.in + JP]) || sP.enqueue(RP) : null == (fP = PP[PP.length - 1]) || fP.enqueue(RP) : null == (AP = PP[0]) || AP.enqueue(RP)
    }

    function vJ(PP, JP) {
      var RP;
      ("greedy" === PP.graph().acyclicer ? IJ(PP, (RP = PP, PP => RP.edge(PP).weight)) : function(PP, JP) {
        let RP = [],
          AP = {},
          fP = {};

        function sP(JP) {
          Object.hasOwn(fP, JP) || (fP[JP] = !0, AP[JP] = !0, PP.outEdges(JP).forEach((PP => {
            Object.hasOwn(AP, PP.w) ? RP.push(PP) : sP(PP.w)
          })), delete AP[JP])
        }

        function SP(sP) {
          var GP;
          Object.hasOwn(fP, sP) || (fP[sP] = !0, AP[sP] = !0, null == (GP = PP.outEdges(sP)) || GP.forEach((fP => {
            var GP, lP;
            Object.hasOwn(AP, fP.w) || (null == (GP = JP.node(sP)) ? void 0 : GP.rank) > (null == (lP = JP.node(fP.w)) ? void 0 : lP.rank) && function(PP, JP, RP) {
              let AP = new Set;

              function fP(JP) {
                var sP;
                if (PP.sources().includes(JP)) return !0;
                AP.add(JP);
                for (let SP of null != (sP = PP.inEdges(JP)) ? sP : [])
                  if ((SP.v !== RP.v || SP.w !== RP.w) && !AP.has(SP.v) && fP(SP.v)) return !0;
                return !1
              }
              return fP(JP)
            }(PP, fP.w, fP) ? RP.push(fP) : SP(fP.w)
          })), delete AP[sP])
        }
        let GP = sP;
        return JP && "function" == typeof JP.node && (GP = SP), PP.sources().forEach(GP), PP.nodes().forEach(GP), RP
      }(PP, null != JP ? JP : null)).forEach((JP => {
        let RP = PP.edge(JP);
        PP.removeEdge(JP), RP.forwardName = JP.name, RP.reversed = !0, PP.setEdge(JP.w, JP.v, RP, uP("rev"))
      }))
    }

    function yJ(PP) {
      PP.graph().dummyChains = [], PP.edges().forEach((JP => function(PP, JP) {
        let RP, AP, fP, sP = JP.v,
          SP = PP.node(sP).rank,
          GP = JP.w,
          lP = PP.node(GP).rank,
          wP = JP.name,
          IP = PP.edge(JP),
          gP = IP.labelRank;
        if (lP === SP + 1) return;
        for (PP.removeEdge(JP), fP = 0, ++SP; SP < lP; ++fP, ++SP) IP.points = [], AP = {
          width: 0,
          height: 0,
          edgeLabel: IP,
          edgeObj: JP,
          rank: SP
        }, RP = dP(PP, "edge", AP, "_d"), SP === gP && (AP.width = IP.width, AP.height = IP.height, AP.dummy = "edge-label", AP.labelpos = IP.labelpos), PP.setEdge(sP, RP, {
          weight: IP.weight
        }, wP), 0 === fP && PP.graph().dummyChains.push(RP), sP = RP;
        PP.setEdge(sP, GP, {
          weight: IP.weight
        }, wP)
      }(PP, JP)))
    }

    function zJ(PP) {
      let JP = {};
      PP.sources().forEach((function RP(AP) {
        let fP = PP.node(AP);
        if (Object.hasOwn(JP, AP)) return fP.rank;
        JP[AP] = !0;
        let sP = PP.outEdges(AP),
          SP = sP ? sP.map((JP => null == JP ? Number.POSITIVE_INFINITY : RP(JP.w) - PP.edge(JP).minlen)) : [],
          GP = UP(Math.min, SP);
        return GP === Number.POSITIVE_INFINITY && (GP = 0), fP.rank = GP
      }))
    }

    function pJ(PP, JP) {
      return PP.node(JP.w).rank - PP.node(JP.v).rank - PP.edge(JP).minlen
    }
    var xJ = function(PP) {
      let JP = new eP({
          directed: !1
        }),
        RP = PP.nodes();
      if (0 === RP.length) throw new Error("Graph must have at least one node");
      let AP, fP, sP = RP[0],
        SP = PP.nodeCount();
      for (JP.setNode(sP, {}); LJ(JP, PP) < SP && (AP = HJ(JP, PP), AP);) fP = JP.hasNode(AP.v) ? pJ(PP, AP) : -pJ(PP, AP), ZJ(JP, PP, fP);
      return JP
    };

    function LJ(PP, JP) {
      return PP.nodes().forEach((function RP(AP) {
        let fP = JP.nodeEdges(AP);
        fP && fP.forEach((fP => {
          let sP = fP.v,
            SP = AP === sP ? fP.w : sP;
          !PP.hasNode(SP) && !pJ(JP, fP) && (PP.setNode(SP, {}), PP.setEdge(AP, SP, {}), RP(SP))
        }))
      })), PP.nodeCount()
    }

    function HJ(PP, JP) {
      return JP.edges().reduce(((RP, AP) => {
        let fP = Number.POSITIVE_INFINITY;
        return PP.hasNode(AP.v) !== PP.hasNode(AP.w) && (fP = pJ(JP, AP)), fP < RP[0] ? [fP, AP] : RP
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function ZJ(PP, JP, RP) {
      PP.nodes().forEach((PP => JP.node(PP).rank += RP))
    }
    var {
      preorder: nJ,
      postorder: DJ
    } = xP, TJ = hJ;

    function hJ(PP) {
      PP = function(PP) {
        let JP = (new eP).setGraph(PP.graph());
        return PP.nodes().forEach((RP => JP.setNode(RP, PP.node(RP)))), PP.edges().forEach((RP => {
          let AP = JP.edge(RP.v, RP.w) || {
              weight: 0,
              minlen: 1
            },
            fP = PP.edge(RP);
          JP.setEdge(RP.v, RP.w, {
            weight: AP.weight + fP.weight,
            minlen: Math.max(AP.minlen, fP.minlen)
          })
        })), JP
      }(PP), zJ(PP);
      let JP, RP, AP = xJ(PP);
      for (iJ(AP), aJ(AP, PP); JP = mJ(AP);) RP = OJ(AP, PP, JP), rJ(AP, PP, JP, RP)
    }

    function aJ(PP, JP) {
      let RP = DJ(PP, PP.nodes());
      RP = RP.slice(0, RP.length - 1), RP.forEach((RP => function(PP, JP, RP) {
        let AP = PP.node(RP).parent,
          fP = PP.edge(RP, AP);
        fP.cutvalue = YJ(PP, JP, RP)
      }(PP, JP, RP)))
    }

    function YJ(PP, JP, RP) {
      let AP = PP.node(RP).parent,
        fP = !0,
        sP = JP.edge(RP, AP),
        SP = 0;
      sP || (fP = !1, sP = JP.edge(AP, RP)), SP = sP.weight;
      let GP = JP.nodeEdges(RP);
      return GP && GP.forEach((sP => {
        let GP = sP.v === RP,
          lP = GP ? sP.w : sP.v;
        if (lP !== AP) {
          let AP = GP === fP,
            wP = JP.edge(sP).weight;
          if (SP += AP ? wP : -wP, function(PP, JP, RP) {
              return PP.hasEdge(JP, RP)
            }(PP, RP, lP)) {
            let JP = PP.edge(RP, lP).cutvalue;
            SP += AP ? -JP : JP
          }
        }
      })), SP
    }

    function iJ(PP, JP) {
      arguments.length < 2 && (JP = PP.nodes()[0]), WJ(PP, {}, 1, JP)
    }

    function WJ(PP, JP, RP, AP, fP) {
      let sP = RP,
        SP = PP.node(AP);
      JP[AP] = !0;
      let GP = PP.neighbors(AP);
      return GP && GP.forEach((fP => {
        Object.hasOwn(JP, fP) || (RP = WJ(PP, JP, RP, fP, AP))
      })), SP.low = sP, SP.lim = RP++, fP ? SP.parent = fP : delete SP.parent, RP
    }

    function mJ(PP) {
      return PP.edges().find((JP => PP.edge(JP).cutvalue < 0))
    }

    function OJ(PP, JP, RP) {
      let AP = RP.v,
        fP = RP.w;
      JP.hasEdge(AP, fP) || (AP = RP.w, fP = RP.v);
      let sP = PP.node(AP),
        SP = PP.node(fP),
        GP = sP,
        lP = !1;
      return sP.lim > SP.lim && (GP = SP, lP = !0), JP.edges().filter((JP => lP === XJ(PP, PP.node(JP.v), GP) && lP !== XJ(PP, PP.node(JP.w), GP))).reduce(((PP, RP) => pJ(JP, RP) < pJ(JP, PP) ? RP : PP))
    }

    function rJ(PP, JP, RP, AP) {
      let fP = RP.v,
        sP = RP.w;
      PP.removeEdge(fP, sP), PP.setEdge(AP.v, AP.w, {}), iJ(PP), aJ(PP, JP),
        function(PP, JP) {
          let RP = PP.nodes().find((JP => !PP.node(JP).parent));
          if (!RP) return;
          let AP = nJ(PP, [RP]);
          AP = AP.slice(1), AP.forEach((RP => {
            let AP = PP.node(RP).parent,
              fP = JP.edge(RP, AP),
              sP = !1;
            fP || (fP = JP.edge(AP, RP), sP = !0), JP.node(RP).rank = JP.node(AP).rank + (sP ? fP.minlen : -fP.minlen)
          }))
        }(PP, JP)
    }

    function XJ(PP, JP, RP) {
      return RP.low <= JP.lim && JP.lim <= RP.lim
    }
    hJ.initLowLimValues = iJ, hJ.initCutValues = aJ, hJ.calcCutValue = YJ, hJ.leaveEdge = mJ, hJ.enterEdge = OJ, hJ.exchangeEdges = rJ;
    var oJ = function(PP) {
      let JP = PP.graph().ranker;
      if ("function" == typeof JP) return JP(PP);
      switch (JP) {
        case "network-simplex":
        default:
          cJ(PP);
          break;
        case "tight-tree":
          ! function(PP) {
            zJ(PP), xJ(PP)
          }(PP);
          break;
        case "longest-path":
          NJ(PP);
        case "none":
      }
    };
    var NJ = zJ;

    function cJ(PP) {
      TJ(PP)
    }
    var FJ = function(PP) {
      let JP = function(PP) {
          let JP = {},
            RP = 0;

          function AP(fP) {
            let sP = RP;
            PP.children(fP).forEach(AP), JP[fP] = {
              low: sP,
              lim: RP++
            }
          }
          return PP.children(AJ).forEach(AP), JP
        }(PP),
        RP = PP.graph();
      if (!Array.isArray(RP.dummyChains)) return;
      RP.dummyChains.forEach((RP => {
        let AP = PP.node(RP),
          fP = AP.edgeObj,
          sP = function(PP, JP, RP, AP) {
            let fP, sP = [],
              SP = [],
              GP = Math.min(JP[RP].low, JP[AP].low),
              lP = Math.max(JP[RP].lim, JP[AP].lim);
            fP = RP;
            do {
              fP = PP.parent(fP), sP.push(fP)
            } while (fP && (JP[fP].low > GP || lP > JP[fP].lim));
            let wP = fP,
              IP = AP;
            for (;
              (IP = PP.parent(IP)) !== wP;) SP.push(IP);
            return {
              path: sP.concat(SP.reverse()),
              lca: wP
            }
          }(PP, JP, fP.v, fP.w),
          SP = sP.path,
          GP = sP.lca,
          lP = 0,
          wP = SP[lP],
          IP = !0;
        for (; RP !== fP.w;) {
          if (AP = PP.node(RP), IP) {
            for (;
              (wP = SP[lP]) !== GP && PP.node(wP).maxRank < AP.rank;) lP++;
            wP === GP && (IP = !1)
          }
          if (!IP) {
            for (; lP < SP.length - 1 && PP.node(SP[lP + 1]).minRank <= AP.rank;) lP++;
            wP = SP[lP]
          }
          void 0 !== wP && PP.setParent(RP, wP), RP = PP.successors(RP)[0]
        }
      }))
    };

    function kJ(PP) {
      let JP = dP(PP, "root", {}, "_root"),
        RP = function(PP) {
          let JP = {};

          function RP(AP, fP) {
            let sP = PP.children(AP);
            sP && sP.length && sP.forEach((PP => RP(PP, fP + 1))), JP[AP] = fP
          }
          return PP.children(AJ).forEach((PP => RP(PP, 1))), JP
        }(PP),
        AP = Object.values(RP),
        fP = UP(Math.max, AP) - 1,
        sP = 2 * fP + 1;
      PP.graph().nestingRoot = JP, PP.edges().forEach((JP => PP.edge(JP).minlen *= sP));
      let SP = function(PP) {
        return PP.edges().reduce(((JP, RP) => JP + PP.edge(RP).weight), 0)
      }(PP) + 1;
      PP.children(AJ).forEach((AP => {
        qJ(PP, JP, sP, SP, fP, RP, AP)
      })), PP.graph().nodeRankFactor = sP
    }

    function qJ(PP, JP, RP, AP, fP, sP, SP) {
      var GP;
      let lP = PP.children(SP);
      if (!lP.length) return void(SP !== JP && PP.setEdge(JP, SP, {
        weight: 0,
        minlen: RP
      }));
      let wP = CP(PP, "_bt"),
        IP = CP(PP, "_bb"),
        gP = PP.node(SP);
      PP.setParent(wP, SP), gP.borderTop = wP, PP.setParent(IP, SP), gP.borderBottom = IP, lP.forEach((GP => {
        var lP;
        qJ(PP, JP, RP, AP, fP, sP, GP);
        let gP = PP.node(GP),
          jP = gP.borderTop ? gP.borderTop : GP,
          vP = gP.borderBottom ? gP.borderBottom : GP,
          yP = gP.borderTop ? AP : 2 * AP,
          zP = jP !== vP ? 1 : fP - (null != (lP = sP[SP]) ? lP : 0) + 1;
        PP.setEdge(wP, jP, {
          weight: yP,
          minlen: zP,
          nestingEdge: !0
        }), PP.setEdge(vP, IP, {
          weight: yP,
          minlen: zP,
          nestingEdge: !0
        })
      })), PP.parent(SP) || PP.setEdge(JP, wP, {
        weight: 0,
        minlen: fP + (null != (GP = sP[SP]) ? GP : 0)
      })
    }
    var eJ = function(PP) {
      PP.children(AJ).forEach((function JP(RP) {
        let AP = PP.children(RP),
          fP = PP.node(RP);
        if (AP.length && AP.forEach(JP), fP && Object.hasOwn(fP, "minRank")) {
          fP.borderLeft = [], fP.borderRight = [];
          for (let JP = fP.minRank, AP = fP.maxRank + 1; JP < AP; ++JP) dJ(PP, "borderLeft", "_bl", RP, fP, JP), dJ(PP, "borderRight", "_br", RP, fP, JP)
        }
      }))
    };

    function dJ(PP, JP, RP, AP, fP, sP) {
      let SP = {
          width: 0,
          height: 0,
          rank: sP,
          borderType: JP
        },
        GP = fP[JP][sP - 1],
        lP = dP(PP, "border", SP, RP);
      fP[JP][sP] = lP, PP.setParent(lP, AP), GP && PP.setEdge(GP, lP, {
        weight: 1
      })
    }

    function KJ(PP) {
      var JP;
      let RP = null == (JP = PP.graph().rankdir) ? void 0 : JP.toLowerCase();
      ("bt" === RP || "rl" === RP) && function(PP) {
        PP.nodes().forEach((JP => CJ(PP.node(JP)))), PP.edges().forEach((JP => {
          var RP;
          let AP = PP.edge(JP);
          null == (RP = AP.points) || RP.forEach(CJ), Object.hasOwn(AP, "y") && CJ(AP)
        }))
      }(PP), ("lr" === RP || "rl" === RP) && (function(PP) {
        PP.nodes().forEach((JP => MJ(PP.node(JP)))), PP.edges().forEach((JP => {
          var RP;
          let AP = PP.edge(JP);
          null == (RP = AP.points) || RP.forEach(MJ), Object.hasOwn(AP, "x") && MJ(AP)
        }))
      }(PP), BJ(PP))
    }

    function BJ(PP) {
      PP.nodes().forEach((JP => QJ(PP.node(JP)))), PP.edges().forEach((JP => QJ(PP.edge(JP))))
    }

    function QJ(PP) {
      let JP = PP.width;
      PP.width = PP.height, PP.height = JP
    }

    function CJ(PP) {
      PP.y = -PP.y
    }

    function MJ(PP) {
      let JP = PP.x;
      PP.x = PP.y, PP.y = JP
    }

    function UJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        RP = {},
        AP = PP.nodes().filter((JP => !PP.children(JP).length)),
        fP = AP.map((JP => PP.node(JP).rank)),
        sP = PJ(UP(Math.max, fP) + 1).map((() => []));
      return AP.sort(((JP, RP) => PP.node(JP).rank - PP.node(RP).rank)).forEach((function AP(fP) {
        if (RP[fP]) return;
        RP[fP] = !0;
        let SP = PP.node(fP);
        sP[SP.rank].push(fP);
        let GP = PP.successors(fP);
        GP && [...GP].sort(((RP, AP) => function(RP, AP) {
          let fP = PP.node(RP),
            sP = PP.node(AP);
          return fJ(JP, fP, sP)
        }(RP, AP))).forEach(AP)
      })), sP
    }

    function tJ(PP, JP) {
      let RP = 0;
      for (let AP = 1; AP < JP.length; ++AP) RP += bJ(PP, JP[AP - 1], JP[AP]);
      return RP
    }

    function bJ(PP, JP, RP) {
      let AP = function(PP, JP) {
          return PP.reduce(((PP, RP, AP) => (PP[RP] = JP[AP], PP)), {})
        }(RP, RP.map(((PP, JP) => JP))),
        fP = JP.flatMap((JP => {
          let RP = PP.outEdges(JP);
          return RP ? RP.map((JP => ({
            pos: AP[JP.w],
            weight: PP.edge(JP).weight
          }))).sort(((PP, JP) => PP.pos - JP.pos)) : []
        })),
        sP = 1;
      for (; sP < RP.length;) sP <<= 1;
      let SP = 2 * sP - 1;
      sP -= 1;
      let GP = new Array(SP).fill(0),
        lP = 0;
      return fP.forEach((PP => {
        let JP = PP.pos + sP;
        GP[JP] += PP.weight;
        let RP = 0;
        for (; JP > 0;) JP % 2 && (RP += GP[JP + 1]), JP = JP - 1 >> 1, GP[JP] += PP.weight;
        lP += PP.weight * RP
      })), lP
    }

    function VJ(PP, JP) {
      let RP = {};
      return PP.forEach(((PP, JP) => {
          let AP = {
            indegree: 0,
            in: [],
            out: [],
            vs: [PP.v],
            i: JP
          };
          void 0 !== PP.barycenter && (AP.barycenter = PP.barycenter, AP.weight = PP.weight), RP[PP.v] = AP
        })), JP.edges().forEach((PP => {
          let JP = RP[PP.v],
            AP = RP[PP.w];
          void 0 !== JP && void 0 !== AP && (AP.indegree++, JP.out.push(AP))
        })),
        function(PP) {
          let JP = [];

          function RP(PP) {
            return JP => {
              JP.merged || (void 0 === JP.barycenter || void 0 === PP.barycenter || JP.barycenter >= PP.barycenter) && function(PP, JP) {
                let RP = 0,
                  AP = 0;
                PP.weight && (RP += PP.barycenter * PP.weight, AP += PP.weight), JP.weight && (RP += JP.barycenter * JP.weight, AP += JP.weight), PP.vs = JP.vs.concat(PP.vs), PP.barycenter = RP / AP, PP.weight = AP, PP.i = Math.min(JP.i, PP.i), JP.merged = !0
              }(PP, JP)
            }
          }

          function AP(JP) {
            return RP => {
              RP.in.push(JP), 0 === --RP.indegree && PP.push(RP)
            }
          }
          for (; PP.length;) {
            let fP = PP.pop();
            JP.push(fP), fP.in.reverse().forEach(RP(fP)), fP.out.forEach(AP(fP))
          }
          return JP.filter((PP => !PP.merged)).map((PP => JJ(PP, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(RP).filter((PP => !PP.indegree)))
    }

    function EJ(PP, JP, RP, AP, fP) {
      let sP = {},
        SP = null,
        GP = null,
        lP = fP;
      "boolean" == typeof JP ? (lP = JP, sP = {}) : JP && (sP = JP, SP = null != RP ? RP : null, GP = null != AP ? AP : null);
      let wP = function(PP, JP) {
          let RP = {
            lhs: [],
            rhs: []
          };
          return PP.forEach((PP => {
            JP(PP) ? RP.lhs.push(PP) : RP.rhs.push(PP)
          })), RP
        }(PP, (PP => Object.hasOwn(PP, "barycenter"))),
        IP = wP.lhs,
        gP = wP.rhs.sort(((PP, JP) => JP.i - PP.i)),
        jP = [],
        vP = 0,
        yP = 0,
        zP = 0;
      IP.sort(function(PP, JP, RP) {
        return (AP, fP) => {
          if (AP.barycenter < fP.barycenter) return -1;
          if (AP.barycenter > fP.barycenter) return 1;
          if (PP && ("string" == typeof AP.vs[0] || "string" == typeof fP.vs[0])) {
            let RP = PP.node(AP.vs[0]),
              sP = PP.node(fP.vs[0]),
              SP = fJ(JP, RP, sP);
            if (0 !== SP) return SP
          }
          return RP ? fP.i - AP.i : AP.i - fP.i
        }
      }(GP, SP, !!lP));
      for (let [xP, LP] of Object.entries(sP)) {
        let PP = IP.findIndex((PP => PP.vs[0] === xP));
        IP.splice(PP + 1, 0, LP)
      }
      zP = uJ(jP, gP, zP), IP.forEach((PP => {
        zP += PP.vs.length, jP.push(PP.vs), vP += PP.barycenter * PP.weight, yP += PP.weight, zP = uJ(jP, gP, zP)
      }));
      let pP = {
        vs: jP.flat(1)
      };
      return yP && (pP.barycenter = vP / yP, pP.weight = yP), pP
    }

    function uJ(PP, JP, RP) {
      let AP;
      for (; JP.length && (AP = JP[JP.length - 1]).i <= RP;) JP.pop(), PP.push(AP.vs), RP++;
      return RP
    }

    function PR(PP, JP, RP, AP, fP) {
      var sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP;
      let pP = null,
        xP = fP;
      "boolean" == typeof AP ? (xP = AP, pP = null) : void 0 !== AP && (pP = AP);
      let LP = PP.children(JP),
        HP = PP.node(JP),
        ZP = HP ? HP.borderLeft : void 0,
        nP = HP ? HP.borderRight : void 0,
        DP = {};
      ZP && (LP = LP.filter((PP => PP !== ZP && PP !== nP)));
      let TP = function(PP) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((JP => {
          let RP = PP.inEdges(JP);
          if (!RP || !RP.length) return {
            v: JP
          };
          {
            let AP = RP.reduce(((JP, RP) => {
              let AP = PP.edge(RP),
                fP = PP.node(RP.v);
              return {
                sum: JP.sum + AP.weight * fP.order,
                weight: JP.weight + AP.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: JP,
              barycenter: AP.sum / AP.weight,
              weight: AP.weight
            }
          }
        }))
      }(PP, LP);
      TP.forEach((JP => {
        if (PP.children(JP.v).length) {
          let {
            result: AP
          } = PR(PP, JP.v, RP, pP, xP);
          DP[JP.v] = AP, Object.hasOwn(AP, "barycenter") && function(PP, JP) {
            void 0 !== PP.barycenter ? (PP.barycenter = (PP.barycenter * PP.weight + JP.barycenter * JP.weight) / (PP.weight + JP.weight), PP.weight += JP.weight) : (PP.barycenter = JP.barycenter, PP.weight = JP.weight)
          }(JP, AP)
        }
      }));
      let hP = VJ(TP, RP);
      ! function(PP, JP) {
        PP.forEach((PP => {
          PP.vs = PP.vs.flatMap((PP => JP[PP] ? JP[PP].vs : PP))
        }))
      }(hP, DP);
      let aP = {},
        YP = !1;
      for (let WP = 0; WP < hP.length; WP++)
        for (let JP = WP + 1; JP < hP.length; JP++)
          if (hP[WP] && hP[JP] && null != (sP = hP[WP]) && sP.barycenter && null != (SP = hP[JP]) && SP.barycenter && (null == (GP = hP[WP]) ? void 0 : GP.barycenter) === hP[JP].barycenter) {
            let RP = null != (wP = null == (lP = hP[WP]) ? void 0 : lP.vs[0]) ? wP : "",
              AP = null != (gP = null == (IP = hP[JP]) ? void 0 : IP.vs[0]) ? gP : "",
              fP = PP.node(RP),
              sP = PP.node(AP);
            if ("edge" === fP.dummy && "edge" === sP.dummy && (null == (jP = fP.edgeObj) ? void 0 : jP.v) === (null == (vP = sP.edgeObj) ? void 0 : vP.v) && (null == (yP = fP.edgeObj) ? void 0 : yP.w) === (null == (zP = sP.edgeObj) ? void 0 : zP.w)) {
              if (fP.edgeLabel.reversed) {
                aP[AP] = hP[WP], hP.splice(WP, 1), WP--;
                break
              }
              aP[RP] = hP[JP], hP.splice(JP, 1), JP--
            } else YP = !0
          } let iP = EJ(hP, aP, pP, PP, xP);
      if (ZP && nP) {
        iP.vs = [ZP, iP.vs, nP].flat(1);
        let JP = PP.predecessors(ZP);
        if (JP && JP.length) {
          let RP = PP.node(JP[0]),
            AP = PP.predecessors(nP),
            fP = PP.node(AP[0]);
          Object.hasOwn(iP, "barycenter") || (iP.barycenter = 0, iP.weight = 0), iP.barycenter = (iP.barycenter * iP.weight + RP.order + fP.order) / (iP.weight + 2), iP.weight += 2
        }
      }
      return Object.defineProperty(iP, "result", {
        value: iP,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(iP, "usedBias", {
        value: YP,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), iP
    }

    function JR(PP, JP, RP, AP) {
      AP || (AP = PP.nodes());
      let fP = function(PP) {
          let JP;
          for (; PP.hasNode(JP = uP("_root")););
          return JP
        }(PP),
        sP = new eP({
          compound: !0
        }).setGraph({
          root: fP
        }).setDefaultNodeLabel((JP => PP.node(JP)));
      return AP.forEach((AP => {
        let SP = PP.node(AP),
          GP = PP.parent(AP);
        if (SP.rank === JP || SP.minRank <= JP && JP <= SP.maxRank) {
          sP.setNode(AP), sP.setParent(AP, GP || fP);
          let lP = PP[RP](AP);
          lP && lP.forEach((JP => {
            let RP = JP.v === AP ? JP.w : JP.v,
              fP = sP.edge(RP, AP),
              SP = void 0 !== fP ? fP.weight : 0;
            sP.setEdge(RP, AP, {
              weight: PP.edge(JP).weight + SP
            })
          })), Object.hasOwn(SP, "minRank") && sP.setNode(AP, {
            borderLeft: SP.borderLeft[JP],
            borderRight: SP.borderRight[JP]
          })
        }
      })), sP
    }

    function RR(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof JP.customOrder) return void JP.customOrder(PP, RR);
      let AP = tP(PP),
        fP = AR(PP, PJ(1, AP + 1), "inEdges"),
        sP = AR(PP, PJ(AP - 1, -1, -1), "outEdges"),
        SP = UJ(PP, RP);
      if (sR(PP, SP), JP.disableOptimalOrderHeuristic) return;
      let GP, lP = Number.POSITIVE_INFINITY,
        wP = JP.constraints || [];
      for (let IP = 0, gP = 0; gP < 4; ++IP, ++gP) {
        fR(IP % 2 ? fP : sP, IP % 4 >= 2, wP, RP), SP = QP(PP);
        let JP = tJ(PP, SP);
        JP < lP ? (gP = 0, GP = Object.assign({}, SP), lP = JP) : JP === lP && (GP = structuredClone(SP))
      }
      sR(PP, GP)
    }

    function AR(PP, JP, RP) {
      let AP = new Map,
        fP = (PP, JP) => {
          AP.has(PP) || AP.set(PP, []), AP.get(PP).push(JP)
        };
      for (let sP of PP.nodes()) {
        let JP = PP.node(sP);
        if ("number" == typeof JP.rank && fP(JP.rank, sP), "number" == typeof JP.minRank && "number" == typeof JP.maxRank)
          for (let PP = JP.minRank; PP <= JP.maxRank; PP++) PP !== JP.rank && fP(PP, sP)
      }
      return JP.map((function(JP) {
        return JR(PP, JP, RP, AP.get(JP) || [])
      }))
    }

    function fR(PP, JP, RP, AP) {
      let fP = !0,
        sP = new eP;
      PP.forEach((function(PP) {
        RP.forEach((PP => sP.setEdge(PP.left, PP.right)));
        let SP = PP.graph().root,
          {
            result: GP,
            usedBias: lP
          } = PR(PP, SP, sP, AP, fP);
        JP && lP && (fP = !fP), GP.vs.forEach(((JP, RP) => PP.node(JP).order = RP)),
          function(PP, JP, RP) {
            let AP, fP = {};
            RP.forEach((RP => {
              let sP, SP, GP = PP.parent(RP);
              for (; GP;) {
                if (sP = PP.parent(GP), sP ? (SP = fP[sP], fP[sP] = GP) : (SP = AP, AP = GP), SP && SP !== GP) return void JP.setEdge(SP, GP);
                GP = sP
              }
            }))
          }(PP, sP, GP.vs)
      }))
    }

    function sR(PP, JP) {
      Object.values(JP).forEach((JP => JP.forEach(((JP, RP) => PP.node(JP).order = RP))))
    }

    function SR(PP, JP, RP) {
      if (JP > RP) {
        let PP = JP;
        JP = RP, RP = PP
      }
      let AP = PP[JP];
      AP || (PP[JP] = AP = {}), AP[RP] = !0
    }

    function GR(PP, JP, RP) {
      if (JP > RP) {
        let PP = JP;
        JP = RP, RP = PP
      }
      let AP = PP[JP];
      return void 0 !== AP && Object.hasOwn(AP, RP)
    }

    function lR(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        sP = {},
        SP = function(PP, JP, RP, AP) {
          let fP = new eP,
            sP = PP.graph(),
            SP = function(PP, JP, RP) {
              return (AP, fP, sP) => {
                let SP, GP = AP.node(fP),
                  lP = AP.node(sP),
                  wP = 0;
                if (wP += GP.width / 2, Object.hasOwn(GP, "labelpos")) switch (GP.labelpos.toLowerCase()) {
                  case "l":
                    SP = -GP.width / 2;
                    break;
                  case "r":
                    SP = GP.width / 2
                }
                if (SP && (wP += RP ? SP : -SP), SP = void 0, wP += (GP.dummy ? JP : PP) / 2, wP += (lP.dummy ? JP : PP) / 2, wP += lP.width / 2, Object.hasOwn(lP, "labelpos")) switch (lP.labelpos.toLowerCase()) {
                  case "l":
                    SP = lP.width / 2;
                    break;
                  case "r":
                    SP = -lP.width / 2
                }
                return SP && (wP += RP ? SP : -SP), wP
              }
            }(sP.nodesep, sP.edgesep, AP);
          return JP.forEach((JP => {
            let AP;
            JP.forEach((JP => {
              let sP = RP[JP];
              if (void 0 !== sP) {
                if (fP.setNode(sP), void 0 !== AP) {
                  let GP = RP[AP];
                  if (void 0 !== GP) {
                    let RP = fP.edge(GP, sP);
                    fP.setEdge(GP, sP, Math.max(SP(PP, JP, AP), RP || 0))
                  }
                }
                AP = JP
              }
            }))
          })), fP
        }(PP, JP, RP, fP),
        GP = fP ? "borderLeft" : "borderRight";

      function lP(PP, JP) {
        let RP = SP.nodes().slice(),
          AP = {},
          fP = RP.pop();
        for (; fP;) {
          if (AP[fP]) PP(fP);
          else {
            AP[fP] = !0, RP.push(fP);
            for (let PP of JP(fP)) RP.push(PP)
          }
          fP = RP.pop()
        }
      }
      return lP((function(PP) {
        let JP = SP.inEdges(PP);
        sP[PP] = JP ? JP.reduce(((PP, JP) => {
          var RP;
          let AP = null != (RP = sP[JP.v]) ? RP : 0,
            fP = SP.edge(JP);
          return Math.max(PP, AP + (void 0 !== fP ? fP : 0))
        }), 0) : 0
      }), (function(PP) {
        return SP.predecessors(PP) || []
      })), lP((function(JP) {
        let RP = SP.outEdges(JP),
          AP = Number.POSITIVE_INFINITY;
        RP && (AP = RP.reduce(((PP, JP) => {
          let RP = sP[JP.w],
            AP = SP.edge(JP);
          return Math.min(PP, (void 0 !== RP ? RP : 0) - (void 0 !== AP ? AP : 0))
        }), Number.POSITIVE_INFINITY));
        let fP = PP.node(JP);
        AP !== Number.POSITIVE_INFINITY && fP.borderType !== GP && (sP[JP] = Math.max(void 0 !== sP[JP] ? sP[JP] : 0, AP))
      }), (function(PP) {
        return SP.successors(PP) || []
      })), Object.keys(AP).forEach((PP => {
        var JP;
        let AP = RP[PP];
        void 0 !== AP && (sP[PP] = null != (JP = sP[AP]) ? JP : 0)
      })), sP
    }

    function wR(PP, JP) {
      let RP, AP = QP(PP),
        fP = Object.assign(function(PP, JP) {
          let RP = {};
          return JP.length && JP.reduce((function(JP, AP) {
            let fP = 0,
              sP = 0,
              SP = JP.length,
              GP = AP[AP.length - 1];
            return AP.forEach(((JP, lP) => {
              let wP = function(PP, JP) {
                  if (PP.node(JP).dummy) {
                    let RP = PP.predecessors(JP);
                    if (RP) return RP.find((JP => PP.node(JP).dummy))
                  }
                }(PP, JP),
                IP = wP ? PP.node(wP).order : SP;
              (wP || JP === GP) && (AP.slice(sP, lP + 1).forEach((JP => {
                let AP = PP.predecessors(JP);
                AP && AP.forEach((AP => {
                  let sP = PP.node(AP),
                    SP = sP.order;
                  (SP < fP || IP < SP) && (!sP.dummy || !PP.node(JP).dummy) && SR(RP, AP, JP)
                }))
              })), sP = lP + 1, fP = IP)
            })), AP
          })), RP
        }(PP, AP), function(PP, JP) {
          let RP = {};

          function AP(JP, AP, fP, sP, SP) {
            PJ(AP, fP).forEach((AP => {
              let fP = JP[AP];
              if (void 0 !== fP && PP.node(fP).dummy) {
                let JP = PP.predecessors(fP);
                JP && JP.forEach((JP => {
                  if (void 0 === JP) return;
                  let AP = PP.node(JP);
                  AP.dummy && (AP.order < sP || AP.order > SP) && SR(RP, JP, fP)
                }))
              }
            }))
          }
          return JP.length && JP.reduce((function(JP, RP) {
            let fP = -1,
              sP = -1,
              SP = 0;
            return RP.forEach(((GP, lP) => {
              if ("border" === PP.node(GP).dummy) {
                let JP = PP.predecessors(GP);
                if (JP && JP.length) {
                  let GP = JP[0];
                  if (void 0 === GP) return;
                  sP = PP.node(GP).order, AP(RP, SP, lP, fP, sP), SP = lP, fP = sP
                }
              }
              AP(RP, SP, RP.length, sP, JP.length)
            })), RP
          })), RP
        }(PP, AP)),
        sP = {};
      ["u", "d"].forEach((SP => {
        RP = "u" === SP ? AP : Object.values(AP).reverse(), ["l", "r"].forEach((AP => {
          "r" === AP && (RP = RP.map((PP => Object.values(PP).reverse())));
          let GP = function(PP, JP, RP, AP, fP) {
              let sP = {},
                SP = {},
                GP = {};
              return JP.forEach((PP => {
                PP.forEach(((PP, JP) => {
                  sP[PP] = PP, SP[PP] = PP, GP[PP] = JP
                }))
              })), JP.forEach((JP => {
                let lP = -1,
                  wP = -1,
                  IP = !1,
                  gP = JP,
                  jP = JP.findIndex((JP => (null == fP ? void 0 : fP.includes(JP)) || IR(JP, PP, fP)));
                jP > 0 && (gP = [JP[jP], ...JP.slice(0, jP), ...JP.slice(jP + 1)], IP = !0), gP.forEach((JP => {
                  var gP;
                  let jP = AP(JP);
                  if (jP && jP.length) {
                    null != fP && fP.includes(JP) && (jP = jP.filter((JP => IR(JP, PP, fP))));
                    let AP = jP.sort(((PP, JP) => {
                        let RP = GP[PP],
                          AP = GP[JP];
                        return (void 0 !== RP ? RP : 0) - (void 0 !== AP ? AP : 0)
                      })),
                      vP = (AP.length - 1) / 2;
                    for (let PP = Math.floor(vP), fP = Math.ceil(vP); PP <= fP; ++PP) {
                      let fP = AP[PP];
                      if (void 0 === fP) continue;
                      let jP = GP[fP];
                      if (void 0 !== jP && SP[JP] === JP && lP < jP && GP[fP] !== wP && !GR(RP, JP, fP)) {
                        let PP = sP[fP];
                        void 0 !== PP && (SP[fP] = JP, SP[JP] = sP[JP] = PP, lP = jP, IP && (lP = -1, wP = null != (gP = GP[fP]) ? gP : -1, IP = !1))
                      }
                    }
                  }
                }))
              })), {
                root: sP,
                align: SP
              }
            }(PP, RP, fP, (JP => ("u" === SP ? PP.predecessors(JP) : PP.successors(JP)) || []), JP),
            lP = lR(PP, RP, GP.root, GP.align, "r" === AP);
          "r" === AP && (lP = RJ(lP, (PP => -PP))), sP[SP + AP] = lP
        }))
      }));
      let SP = function(PP, JP) {
        return Object.values(JP).reduce(((JP, RP) => {
          let AP = Number.NEGATIVE_INFINITY,
            fP = Number.POSITIVE_INFINITY;
          Object.entries(RP).forEach((JP => {
            let [RP, sP] = JP, SP = function(PP, JP) {
              return PP.node(JP).width
            }(PP, RP) / 2;
            AP = Math.max(sP + SP, AP), fP = Math.min(sP - SP, fP)
          }));
          let sP = AP - fP;
          return sP < JP[0] && (JP = [sP, RP]), JP
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(PP, sP);
      return function(PP, JP) {
          let RP = Object.values(JP),
            AP = UP(Math.min, RP),
            fP = UP(Math.max, RP);
          ["u", "d"].forEach((RP => {
            ["l", "r"].forEach((sP => {
              let SP = RP + sP,
                GP = PP[SP];
              if (!GP || GP === JP) return;
              let lP = Object.values(GP),
                wP = AP - UP(Math.min, lP);
              "l" !== sP && (wP = fP - UP(Math.max, lP)), wP && (PP[SP] = RJ(GP, (PP => PP + wP)))
            }))
          }))
        }(sP, SP),
        function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            RP = PP.ul;
          return RP ? RJ(RP, ((RP, AP) => {
            var fP, sP;
            if (JP) {
              let RP = JP.toLowerCase(),
                fP = PP[RP];
              if (fP && void 0 !== fP[AP]) return fP[AP]
            }
            let SP = Object.values(PP).map((PP => {
              let JP = PP[AP];
              return void 0 !== JP ? JP : 0
            })).sort(((PP, JP) => PP - JP));
            return ((null != (fP = SP[1]) ? fP : 0) + (null != (sP = SP[2]) ? sP : 0)) / 2
          })) : {}
        }(sP, PP.graph().align)
    }

    function IR(PP, JP, RP) {
      var AP;
      if (!RP) return !1;
      let fP = null == (AP = JP.node(PP)) ? void 0 : AP.edgeObj;
      if (!fP || JP.node(PP).edgeLabel.reversed) return !1;
      let sP = RP.indexOf(null == fP ? void 0 : fP.v),
        SP = RP.indexOf(null == fP ? void 0 : fP.w);
      return -1 !== sP && -1 !== SP && sP === (SP + 1) % RP.length || sP === (SP - 1) % RP.length
    }

    function gR(PP, JP) {
      (function(PP) {
        let JP = QP(PP),
          RP = PP.graph(),
          AP = RP.ranksep,
          fP = RP.rankalign,
          sP = 0;
        JP.forEach((JP => {
          let RP = JP.reduce(((JP, RP) => {
            var AP;
            let fP = null != (AP = PP.node(RP).height) ? AP : 0;
            return JP > fP ? JP : fP
          }), 0);
          JP.forEach((JP => {
            let AP = PP.node(JP);
            AP.y = "top" === fP ? sP + AP.height / 2 : "bottom" === fP ? sP + RP - AP.height / 2 : sP + RP / 2
          })), sP += RP + AP
        }))
      })(PP = KP(PP)), Object.entries(wR(PP, JP)).forEach((JP => {
        let [RP, AP] = JP;
        return PP.node(RP).x = AP
      }))
    }
    var jR = new WeakMap;

    function vR(PP) {
      return zR(PP, VP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), PP
    }

    function yR(PP, JP, RP) {
      let AP = JP;
      for (; void 0 !== AP;) {
        let JP = PP.parent(AP);
        if (JP === RP) return AP;
        AP = JP
      }
    }

    function zR(PP, JP, RP) {
      var AP;
      let fP = PP.nodes().filter((JP => PP.children(JP).length)),
        sP = {};
      fP.forEach((AP => {
        let fP = PP.node(AP);
        if (fP && fP.rankdir) {
          let SP = new eP({
            multigraph: !0,
            compound: !0
          });
          SP.setGraph({
            rankdir: fP.rankdir
          });
          let GP = PP.children(AP);
          GP.forEach((JP => {
            let RP = {
              ...PP.node(JP)
            };
            SP.setNode(JP, RP);
            let fP = PP.parent(JP);
            fP && fP !== AP && GP.includes(fP) && SP.setParent(JP, fP)
          }));
          let lP = new Set;
          PP.edges().forEach((JP => {
            let RP = yR(PP, JP.v, AP),
              fP = yR(PP, JP.w, AP);
            if (RP && fP && RP !== fP) {
              let AP = `${RP}\0${fP}`;
              lP.has(AP) || (lP.add(AP), SP.setEdge(RP, fP, {
                ...PP.edge(JP)
              }))
            }
          })), zR(SP, JP, RP);
          let wP = YR(SP);
          pR(wP, JP, RP, null), xR(SP, wP);
          let IP = 1 / 0,
            gP = 1 / 0,
            jP = -1 / 0,
            vP = -1 / 0;
          SP.nodes().forEach((PP => {
            if (PP === AP) return;
            let JP = SP.node(PP);
            JP && "number" == typeof JP.x && "number" == typeof JP.y && "number" == typeof JP.width && "number" == typeof JP.height && (IP = Math.min(IP, JP.x - JP.width / 2), jP = Math.max(jP, JP.x + JP.width / 2), gP = Math.min(gP, JP.y - JP.height / 2), vP = Math.max(vP, JP.y + JP.height / 2))
          })), (!isFinite(IP) || !isFinite(gP) || !isFinite(jP) || !isFinite(vP)) && (IP = gP = 0, jP = vP = 0);
          let yP = jP - IP,
            zP = vP - gP;
          sP[AP] = {
            minX: IP,
            cA: gP,
            maxX: jP,
            FA: vP,
            width: yP,
            height: zP,
            offsetX: IP,
            offsetY: gP
          }, fP._dagreClusterSubgraph = SP
        }
      }));
      let SP = [],
        GP = new Map;
      fP.forEach((JP => {
        let RP = PP.node(JP);
        RP && RP.rankdir && sP[JP] && GP.set(JP, (PP.children(JP) || []).filter((PP => PP !== JP)))
      }));
      let lP = new Set([...GP.values()].flat()),
        wP = new Map;
      GP.forEach(((JP, RP) => {
        lP.has(RP) || wP.set(RP, (JP => {
          let RP = [],
            AP = (PP.children(JP) || []).filter((PP => PP !== JP));
          for (; AP.length > 0;) {
            let JP = AP.shift();
            RP.push(JP), (PP.children(JP) || []).filter((PP => PP !== JP)).forEach((PP => AP.push(PP)))
          }
          return RP
        })(RP))
      }));
      let IP = new Set([...wP.values()].flat()),
        gP = PP => {
          for (let [JP, RP] of wP)
            if (RP.includes(PP)) return JP;
          return PP
        },
        jP = [];
      PP.edges().forEach((JP => {
        (IP.has(JP.v) || IP.has(JP.w)) && jP.push({
          edge: JP,
          label: PP.edge(JP)
        })
      }));
      let vP = new Map;
      IP.forEach((JP => {
        let RP = PP.parent(JP);
        vP.set(JP, "string" == typeof RP ? RP : void 0)
      })), wP.forEach(((JP, RP) => {
        let AP = PP.node(RP),
          fP = [];
        JP.forEach((JP => {
          let RP = PP.node(JP);
          RP && (fP.push({
            id: JP,
            node: RP,
            parent: vP.get(JP)
          }), PP.removeNode(JP))
        }));
        let GP = jP.filter((PP => {
            let {
              edge: RP
            } = PP;
            return JP.includes(RP.v) || JP.includes(RP.w)
          })),
          lP = sP[RP];
        AP && (SP.push({
          clusterId: RP,
          subgraph: AP._dagreClusterSubgraph,
          bounds: lP,
          children: JP,
          removedNodes: fP,
          removedEdges: GP
        }), AP.width = lP.width, AP.height = lP.height)
      }));
      let yP = new Set;
      jP.forEach((JP => {
        let {
          edge: RP,
          label: AP
        } = JP, fP = gP(RP.v), sP = gP(RP.w);
        if (fP !== sP && PP.hasNode(fP) && PP.hasNode(sP)) {
          let JP = `${fP}\0${sP}`;
          yP.has(JP) || (yP.add(JP), PP.setEdge(fP, sP, {
            ...AP,
            width: 0,
            height: 0
          }))
        }
      }));
      let zP = YR(PP),
        pP = pR(zP, JP, RP, null != (AP = jR.get(PP)) ? AP : null);
      jR.set(PP, pP), xR(PP, zP), yP.forEach((JP => {
        let RP = JP.indexOf("\0"),
          AP = JP.slice(0, RP),
          fP = JP.slice(RP + 1);
        PP.hasEdge(AP, fP) && PP.removeEdge(AP, fP)
      })), SP.forEach((JP => {
        let {
          clusterId: RP,
          subgraph: AP,
          bounds: fP,
          removedNodes: sP,
          removedEdges: SP
        } = JP;
        var GP, lP;
        let wP = PP.node(RP),
          IP = null != (GP = null == wP ? void 0 : wP.x) ? GP : 0,
          gP = null != (lP = null == wP ? void 0 : wP.y) ? lP : 0,
          jP = (fP.minX + fP.maxX) / 2,
          vP = (fP.cA + fP.FA) / 2;
        sP.forEach((JP => {
          let {
            id: RP,
            node: AP,
            parent: fP
          } = JP;
          PP.setNode(RP, AP), void 0 !== fP && PP.setParent(RP, fP)
        })), SP.forEach((JP => {
          let {
            edge: RP,
            label: AP
          } = JP;
          PP.setEdge(RP, AP)
        })), AP.nodes().forEach((JP => {
          if (JP === RP) return;
          let fP = AP.node(JP),
            sP = PP.node(JP);
          sP && fP && "number" == typeof fP.x && "number" == typeof fP.y && (sP.x = IP + (fP.x - jP), sP.y = gP + (fP.y - vP))
        })), delete wP._dagreClusterSubgraph
      })), fP.forEach((JP => {
        var RP, AP;
        let fP = PP.node(JP),
          SP = sP[JP];
        if (fP && fP.rankdir && fP._dagreClusterSubgraph && SP) {
          let sP = fP._dagreClusterSubgraph,
            GP = null != (RP = fP.x) ? RP : 0,
            lP = null != (AP = fP.y) ? AP : 0,
            wP = (SP.minX + SP.maxX) / 2,
            IP = (SP.cA + SP.FA) / 2;
          sP.nodes().forEach((RP => {
            if (RP === JP) return;
            let AP = sP.node(RP),
              fP = PP.node(RP);
            if (fP && AP && "number" == typeof AP.x && "number" == typeof AP.y) {
              let PP = AP.x - wP,
                JP = AP.y - IP;
              fP.x = GP + PP, fP.y = lP + JP
            }
          })), delete fP._dagreClusterSubgraph
        }
      }))
    }

    function pR(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var fP, sP;
      let SP = !1 !== (null == RP ? void 0 : RP.useDynamic),
        GP = SP && null != (fP = null == AP ? void 0 : AP.graph) ? fP : null,
        lP = SP && null != (sP = null == AP ? void 0 : AP.rawNodes) ? sP : null;
      JP("    makeSpaceForEdgeLabels", (() => function(PP) {
        let JP = PP.graph();
        JP.ranksep /= 2, PP.edges().forEach((RP => {
          var AP;
          let fP = PP.edge(RP);
          fP.minlen *= 2, "c" !== (null != (AP = fP.labelpos) ? AP : "r").toLowerCase() && ("TB" === JP.rankdir || "BT" === JP.rankdir ? fP.width += fP.labeloffset : fP.height += fP.labeloffset)
        }))
      }(PP))), JP("    removeSelfEdges", (() => function(PP) {
        PP.edges().forEach((JP => {
          if (JP.v === JP.w) {
            let RP = PP.node(JP.v);
            RP.selfEdges || (RP.selfEdges = []), RP.selfEdges.push({
              e: JP,
              label: PP.edge(JP)
            }), PP.removeEdge(JP)
          }
        }))
      }(PP))), JP("    acyclic", (() => vJ(PP, GP))), JP("    nestingGraph.run", (() => kJ(PP))), JP("    rank", (() => oJ(KP(PP)))), JP("    injectEdgeLabelProxies", (() => function(PP) {
        PP.edges().forEach((JP => {
          let RP = PP.edge(JP);
          if (RP.width && RP.height) {
            let RP = PP.node(JP.v),
              AP = {
                rank: (PP.node(JP.w).rank - RP.rank) / 2 + RP.rank,
                e: JP
              };
            dP(PP, "edge-proxy", AP, "_ep")
          }
        }))
      }(PP))), JP("    removeEmptyRanks", (() => function(PP) {
        let JP = PP.nodes().map((JP => PP.node(JP).rank)).filter((PP => void 0 !== PP)),
          RP = UP(Math.min, JP),
          AP = [];
        PP.nodes().forEach((JP => {
          let fP = PP.node(JP).rank - RP;
          AP[fP] || (AP[fP] = []), AP[fP].push(JP)
        }));
        let fP = 0,
          sP = PP.graph().nodeRankFactor;
        Array.from(AP).forEach(((JP, RP) => {
          void 0 === JP && RP % sP !== 0 ? --fP : void 0 !== JP && fP && JP.forEach((JP => PP.node(JP).rank += fP))
        }))
      }(PP))), JP("    nestingGraph.cleanup", (() => function(PP) {
        let JP = PP.graph();
        PP.removeNode(JP.nestingRoot), delete JP.nestingRoot, PP.edges().forEach((JP => {
          PP.edge(JP).nestingEdge && PP.removeEdge(JP)
        }))
      }(PP))), JP("    normalizeRanks", (() => function(PP) {
        let JP = PP.nodes().map((JP => {
            let RP = PP.node(JP).rank;
            return void 0 === RP ? Number.MAX_VALUE : RP
          })),
          RP = UP(Math.min, JP);
        PP.nodes().forEach((JP => {
          let AP = PP.node(JP);
          Object.hasOwn(AP, "rank") && (AP.rank -= RP)
        }))
      }(PP))), JP("    assignRankMinMax", (() => function(PP) {
        let JP = 0;
        PP.nodes().forEach((RP => {
          let AP = PP.node(RP);
          AP.borderTop && (AP.minRank = PP.node(AP.borderTop).rank, AP.maxRank = PP.node(AP.borderBottom).rank, JP = Math.max(JP, AP.maxRank))
        })), PP.graph().maxRank = JP
      }(PP))), JP("    removeEdgeLabelProxies", (() => function(PP) {
        PP.nodes().forEach((JP => {
          let RP = PP.node(JP);
          if ("edge-proxy" === RP.dummy) {
            let AP = RP;
            PP.edge(AP.e).labelRank = RP.rank, PP.removeNode(JP)
          }
        }))
      }(PP))), JP("    normalize.run", (() => yJ(PP))), JP("    parentDummyChains", (() => FJ(PP))), JP("    addBorderSegments", (() => eJ(PP))), JP("    order", (() => RR(PP, RP, lP))), JP("    insertSelfEdges", (() => function(PP) {
        QP(PP).forEach((JP => {
          let RP = 0;
          JP.forEach(((JP, AP) => {
            let fP = PP.node(JP);
            "number" != typeof fP.rank && (fP.rank = 0), fP.order = AP + RP, (fP.selfEdges || []).forEach((JP => {
              dP(PP, "selfedge", {
                width: JP.label.width,
                height: JP.label.height,
                rank: fP.rank,
                order: AP + ++RP,
                e: JP.e,
                edgeLabel: JP.label
              }, "_se"), (!Array.isArray(JP.label.points) || 7 !== JP.label.points.length) && (JP.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete fP.selfEdges
          }))
        }))
      }(PP))), JP("    adjustCoordinateSystem", (() => function(PP) {
        var JP;
        let RP = null == (JP = PP.graph().rankdir) ? void 0 : JP.toLowerCase();
        ("lr" === RP || "rl" === RP) && BJ(PP)
      }(PP))), JP("    position", (() => gR(PP, RP.corePath))), JP("    positionSelfEdges", (() => function(PP) {
        PP.nodes().forEach((JP => {
          let RP = PP.node(JP),
            AP = PP => "number" == typeof PP && isFinite(PP);
          if ("selfedge" === RP.dummy) {
            let fP = RP,
              sP = PP.node(fP.e.v),
              SP = AP(null == sP ? void 0 : sP.x) ? sP.x : 0,
              GP = AP(null == sP ? void 0 : sP.y) ? sP.y : 0,
              lP = AP(null == sP ? void 0 : sP.width) ? sP.width : 0,
              wP = AP(null == sP ? void 0 : sP.height) ? sP.height : 0,
              IP = AP(RP.x) ? RP.x : SP,
              gP = AP(RP.y) ? RP.y : GP,
              jP = lP / 2,
              vP = wP / 2;
            fP.edgeLabel.points = [{
              x: IP + jP,
              y: gP - vP
            }, {
              x: IP + jP,
              y: gP - vP
            }, {
              x: IP,
              y: gP
            }, {
              x: IP - jP,
              y: gP + vP
            }, {
              x: IP - jP,
              y: gP + vP
            }, {
              x: IP,
              y: gP
            }, {
              x: IP,
              y: gP
            }], fP.edgeLabel.x = IP, fP.edgeLabel.y = gP, PP.setEdge(fP.e, fP.edgeLabel), PP.removeNode(JP)
          } else RP && Array.isArray(RP.selfEdges) && RP.selfEdges.forEach((PP => {
            if (!Array.isArray(PP.label.points) || 7 !== PP.label.points.length) {
              let JP = AP(RP.x) ? RP.x : 0,
                fP = AP(RP.y) ? RP.y : 0,
                sP = (AP(RP.width) ? RP.width : 0) / 2,
                SP = (AP(RP.height) ? RP.height : 0) / 2;
              PP.label.points = [{
                x: JP + sP,
                y: fP - SP
              }, {
                x: JP + sP,
                y: fP - SP
              }, {
                x: JP,
                y: fP
              }, {
                x: JP - sP,
                y: fP + SP
              }, {
                x: JP - sP,
                y: fP + SP
              }, {
                x: JP,
                y: fP
              }, {
                x: JP,
                y: fP
              }]
            }
          }))
        }))
      }(PP)));
      let wP = JSON.parse(JSON.stringify(PP._nodes));
      return JP("    removeBorderNodes", (() => function(PP) {
        PP.nodes().forEach((JP => {
          if (PP.children(JP).length) {
            let RP = PP.node(JP),
              AP = PP.node(RP.borderTop),
              fP = PP.node(RP.borderBottom),
              sP = PP.node(RP.borderLeft[RP.borderLeft.length - 1]),
              SP = PP.node(RP.borderRight[RP.borderRight.length - 1]);
            RP.width = Math.abs(SP.x - sP.x), RP.height = Math.abs(fP.y - AP.y), RP.x = sP.x + RP.width / 2, RP.y = AP.y + RP.height / 2
          }
        })), PP.nodes().forEach((JP => {
          "border" === PP.node(JP).dummy && PP.removeNode(JP)
        }))
      }(PP))), JP("    normalize.undo", (() => function(PP) {
        PP.graph().dummyChains.forEach((JP => {
          let RP, AP = PP.node(JP),
            fP = AP.edgeLabel;
          for (PP.setEdge(AP.edgeObj, fP); AP.dummy;) RP = PP.successors(JP)[0], PP.removeNode(JP), fP.points.push({
            x: AP.x,
            y: AP.y
          }), "edge-label" === AP.dummy && (fP.x = AP.x, fP.y = AP.y, fP.width = AP.width, fP.height = AP.height), JP = RP, AP = PP.node(JP)
        }))
      }(PP))), JP("    fixupEdgeLabelCoords", (() => function(PP) {
        PP.edges().forEach((JP => {
          let RP = PP.edge(JP);
          if (Object.hasOwn(RP, "x")) switch (("l" === RP.labelpos || "r" === RP.labelpos) && (RP.width -= RP.labeloffset), RP.labelpos) {
            case "l":
              RP.x -= RP.width / 2 + RP.labeloffset;
              break;
            case "r":
              RP.x += RP.width / 2 + RP.labeloffset
          }
        }))
      }(PP))), JP("    undoCoordinateSystem", (() => KJ(PP))), JP("    translateGraph", (() => function(PP) {
        let JP = Number.POSITIVE_INFINITY,
          RP = 0,
          AP = Number.POSITIVE_INFINITY,
          fP = 0,
          sP = PP.graph(),
          SP = sP.marginx || 0,
          GP = sP.marginy || 0;

        function lP(PP) {
          let sP = PP.x,
            SP = PP.y,
            GP = PP.width,
            lP = PP.height;
          JP = Math.min(JP, sP - GP / 2), RP = Math.max(RP, sP + GP / 2), AP = Math.min(AP, SP - lP / 2), fP = Math.max(fP, SP + lP / 2)
        }
        PP.nodes().forEach((JP => lP(PP.node(JP)))), PP.edges().forEach((JP => {
          let RP = PP.edge(JP);
          Object.hasOwn(RP, "x") && lP(RP)
        })), JP -= SP, AP -= GP, PP.nodes().forEach((RP => {
          let fP = PP.node(RP);
          fP.x -= JP, fP.y -= AP
        })), PP.edges().forEach((RP => {
          let fP = PP.edge(RP);
          fP.points.forEach((PP => {
            PP.x -= JP, PP.y -= AP
          })), Object.hasOwn(fP, "x") && (fP.x -= JP), Object.hasOwn(fP, "y") && (fP.y -= AP)
        })), sP.width = RP - JP + SP, sP.height = fP - AP + GP
      }(PP))), JP("    assignNodeIntersects", (() => function(PP) {
        PP.edges().forEach((JP => {
          if (JP.v === JP.w) return;
          let RP, AP, fP = PP.edge(JP),
            sP = PP.node(JP.v),
            SP = PP.node(JP.w);
          fP.points ? (RP = fP.points[0], AP = fP.points[fP.points.length - 1]) : (fP.points = [], RP = SP, AP = sP), fP.points.unshift(BP(sP, RP)), fP.points.push(BP(SP, AP))
        }))
      }(PP))), JP("    reversePoints", (() => function(PP) {
        PP.edges().forEach((JP => {
          let RP = PP.edge(JP);
          RP.reversed && RP.points.reverse()
        }))
      }(PP))), JP("    acyclic.undo", (() => function(PP) {
        PP.edges().forEach((JP => {
          let RP = PP.edge(JP);
          if (RP.reversed) {
            PP.removeEdge(JP);
            let AP = RP.forwardName;
            delete RP.reversed, delete RP.forwardName, PP.setEdge(JP.w, JP.v, RP, AP)
          }
        }))
      }(PP))), {
        graph: PP,
        rawNodes: wP
      }
    }

    function xR(PP, JP) {
      PP.nodes().forEach((RP => {
        let AP = PP.node(RP),
          fP = JP.node(RP);
        AP && (AP.x = fP.x, AP.y = fP.y, AP.order = fP.order, AP.rank = fP.rank, JP.children(RP).length && (AP.width = fP.width, AP.height = fP.height))
      })), PP.edges().forEach((RP => {
        let AP = PP.edge(RP),
          fP = JP.edge(RP);
        AP.points = fP.points, Object.hasOwn(fP, "x") && (AP.x = fP.x, AP.y = fP.y)
      })), PP.graph().width = JP.graph().width, PP.graph().height = JP.graph().height
    }
    var LR = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      HR = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      ZR = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      nR = ["width", "height", "rank"],
      DR = {
        width: 0,
        height: 0
      },
      TR = ["minlen", "weight", "width", "height", "labeloffset"],
      hR = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      aR = ["labelpos"];

    function YR(PP) {
      let JP = new eP({
          multigraph: !0,
          compound: !0
        }),
        RP = WR(PP.graph());
      return JP.setGraph(Object.assign({}, HR, iR(RP, LR), JJ(RP, ZR))), PP.nodes().forEach((RP => {
        let AP = iR(WR(PP.node(RP)), nR);
        Object.keys(DR).forEach((PP => {
          void 0 === AP[PP] && (AP[PP] = DR[PP])
        })), JP.setNode(RP, AP);
        let fP = PP.parent(RP);
        void 0 !== fP && JP.setParent(RP, fP)
      })), PP.edges().forEach((RP => {
        let AP = WR(PP.edge(RP));
        JP.setEdge(RP, Object.assign({}, hR, iR(AP, TR), JJ(AP, aR)))
      })), JP
    }

    function iR(PP, JP) {
      return RJ(JJ(PP, JP), Number)
    }

    function WR(PP) {
      let JP = {};
      return PP && Object.entries(PP).forEach((PP => {
        let [RP, AP] = PP;
        "string" == typeof RP && (RP = RP.toLowerCase()), JP[RP] = AP
      })), JP
    }

    function mR(PP) {
      let JP = QP(PP),
        RP = new eP({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return PP.nodes().forEach((JP => {
        RP.setNode(JP, {
          label: JP
        }), RP.setParent(JP, "layer" + PP.node(JP).rank)
      })), PP.edges().forEach((PP => RP.setEdge(PP.v, PP.w, {}, PP.name))), JP.forEach(((PP, JP) => {
        let AP = "layer" + JP;
        RP.setNode(AP, {
          rank: "same"
        }), PP.reduce(((PP, JP) => (RP.setEdge(PP, JP, {
          style: "invis"
        }), JP)))
      })), RP
    }
    var OR = {
        time: bP,
        notime: VP
      },
      rR = {
        graphlib: sP,
        version: sJ,
        layout: vR,
        debug: mR,
        util: {
          time: bP,
          notime: VP
        }
      }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);