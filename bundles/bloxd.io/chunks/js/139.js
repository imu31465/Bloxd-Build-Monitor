/*! For license information please see gn1nl.139.c0a8e7ab.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8111: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Graph: () => MU,
      debug: () => zF,
      default: () => SF,
      graphlib: () => gU,
      layout: () => KF,
      util: () => JF,
      version: () => gu
    });
    var tU = Object.defineProperty,
      aU = (UU, uU, FU) => ((UU, uU, FU) => uU in UU ? tU(UU, uU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FU
      }) : UU[uU] = FU)(UU, "symbol" != typeof uU ? uU + "" : uU, FU),
      gU = {};
    ((UU, uU) => {
      for (var FU in uU) tU(UU, FU, {
        get: uU[FU],
        enumerable: !0
      })
    })(gU, {
      Graph: () => MU,
      alg: () => bU
    });
    var pU = Object.defineProperty,
      nU = (UU, uU) => {
        for (var FU in uU) pU(UU, FU, {
          get: uU[FU],
          enumerable: !0
        })
      },
      NU = class {
        constructor(UU) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, UU && (this._isDirected = !("directed" in UU) || UU.directed, this._isMultigraph = "multigraph" in UU && UU.multigraph, this._isCompound = "compound" in UU && UU.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(UU) {
          return this._label = UU, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(UU) {
          return this._defaultNodeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((UU => 0 === Object.keys(this._in[UU]).length))
        }
        sinks() {
          return this.nodes().filter((UU => 0 === Object.keys(this._out[UU]).length))
        }
        setNodes(UU, uU) {
          return UU.forEach((UU => {
            void 0 !== uU ? this.setNode(UU, uU) : this.setNode(UU)
          })), this
        }
        setNode(UU, uU) {
          return UU in this._nodes ? (arguments.length > 1 && (this._nodes[UU] = uU), this) : (this._nodes[UU] = arguments.length > 1 ? uU : this._defaultNodeLabelFn(UU), this._isCompound && (this._parent[UU] = "\0", this._children[UU] = {}, this._children["\0"][UU] = !0), this._in[UU] = {}, this._preds[UU] = {}, this._out[UU] = {}, this._sucs[UU] = {}, ++this._nodeCount, this)
        }
        node(UU) {
          return this._nodes[UU]
        }
        hasNode(UU) {
          return UU in this._nodes
        }
        removeNode(UU) {
          if (UU in this._nodes) {
            let uU = UU => this.removeEdge(this._edgeObjs[UU]);
            delete this._nodes[UU], this._isCompound && (this._removeFromParentsChildList(UU), delete this._parent[UU], this.children(UU).forEach((UU => {
              this.setParent(UU)
            })), delete this._children[UU]), Object.keys(this._in[UU]).forEach(uU), delete this._in[UU], delete this._preds[UU], Object.keys(this._out[UU]).forEach(uU), delete this._out[UU], delete this._sucs[UU], --this._nodeCount
          }
          return this
        }
        setParent(UU, uU) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === uU) uU = "\0";
          else {
            for (let FU = uU += ""; void 0 !== FU; FU = this.parent(FU))
              if (FU === UU) throw new Error("Setting " + uU + " as parent of " + UU + " would create a cycle");
            this.setNode(uU)
          }
          return this.setNode(UU), this._removeFromParentsChildList(UU), this._parent[UU] = uU, this._children[uU][UU] = !0, this
        }
        parent(UU) {
          if (this._isCompound) {
            let uU = this._parent[UU];
            if ("\0" !== uU) return uU
          }
        }
        children() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let uU = this._children[UU];
            if (uU) return Object.keys(uU)
          } else {
            if ("\0" === UU) return this.nodes();
            if (this.hasNode(UU)) return []
          }
          return []
        }
        predecessors(UU) {
          let uU = this._preds[UU];
          if (uU) return Object.keys(uU)
        }
        successors(UU) {
          let uU = this._sucs[UU];
          if (uU) return Object.keys(uU)
        }
        neighbors(UU) {
          let uU = this.predecessors(UU);
          if (uU) {
            let FU = new Set(uU),
              tU = this.successors(UU);
            if (tU)
              for (let UU of tU) FU.add(UU);
            return Array.from(FU.values())
          }
        }
        isLeaf(UU) {
          var uU;
          let FU;
          return FU = this.isDirected() ? this.successors(UU) : this.neighbors(UU), 0 === (null != (uU = null == FU ? void 0 : FU.length) ? uU : 0)
        }
        filterNodes(UU) {
          let uU = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          uU.setGraph(this.graph()), Object.entries(this._nodes).forEach((FU => {
            let [tU, aU] = FU;
            UU(tU) && uU.setNode(tU, aU)
          })), Object.values(this._edgeObjs).forEach((UU => {
            uU.hasNode(UU.v) && uU.hasNode(UU.w) && uU.setEdge(UU, this.edge(UU))
          }));
          let FU = {},
            tU = UU => {
              let aU = this.parent(UU);
              return !aU || uU.hasNode(aU) ? (FU[UU] = aU, aU) : aU in FU ? FU[aU] : tU(aU)
            };
          return this._isCompound && uU.nodes().forEach((UU => uU.setParent(UU, tU(UU)))), uU
        }
        setDefaultEdgeLabel(UU) {
          return this._defaultEdgeLabelFn = "function" != typeof UU ? () => UU : UU, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(UU, uU) {
          return UU.reduce(((UU, FU) => (void 0 !== uU ? this.setEdge(UU, FU, uU) : this.setEdge(UU, FU), FU))), this
        }
        setEdge(UU, uU, FU, tU) {
          let aU, gU, pU, nU, NU = !1;
          "object" == typeof UU && null !== UU && "v" in UU ? (aU = UU.v, gU = UU.w, pU = UU.name, 2 === arguments.length && (nU = uU, NU = !0)) : (aU = UU, gU = uU, pU = tU, arguments.length > 2 && (nU = FU, NU = !0)), aU = "" + aU, gU = "" + gU, void 0 !== pU && (pU = "" + pU);
          let AU = oU(this._isDirected, aU, gU, pU);
          if (AU in this._edgeLabels) return NU && (this._edgeLabels[AU] = nU), this;
          if (void 0 !== pU && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(aU), this.setNode(gU), this._edgeLabels[AU] = NU ? nU : this._defaultEdgeLabelFn(aU, gU, pU);
          let WU = function(UU, uU, FU, tU) {
            let aU = "" + uU,
              gU = "" + FU;
            if (!UU && aU > gU) {
              let UU = aU;
              aU = gU, gU = UU
            }
            let pU = {
              v: aU,
              w: gU
            };
            return tU && (pU.name = tU), pU
          }(this._isDirected, aU, gU, pU);
          return aU = WU.v, gU = WU.w, Object.freeze(WU), this._edgeObjs[AU] = WU, dU(this._preds[gU], aU), dU(this._sucs[aU], gU), this._in[gU][AU] = WU, this._out[aU][AU] = WU, this._edgeCount++, this
        }
        edge(UU, uU, FU) {
          let tU = 1 === arguments.length ? WU(this._isDirected, UU) : oU(this._isDirected, UU, uU, FU);
          return this._edgeLabels[tU]
        }
        edgeAsObj(UU, uU, FU) {
          let tU = 1 === arguments.length ? this.edge(UU) : this.edge(UU, uU, FU);
          return "object" != typeof tU || null === tU ? {
            label: tU
          } : tU
        }
        hasEdge(UU, uU, FU) {
          return (1 === arguments.length ? WU(this._isDirected, UU) : oU(this._isDirected, UU, uU, FU)) in this._edgeLabels
        }
        removeEdge(UU, uU, FU) {
          let tU = 1 === arguments.length ? WU(this._isDirected, UU) : oU(this._isDirected, UU, uU, FU),
            aU = this._edgeObjs[tU];
          if (aU) {
            let UU = aU.v,
              uU = aU.w;
            delete this._edgeLabels[tU], delete this._edgeObjs[tU], AU(this._preds[uU], UU), AU(this._sucs[UU], uU), delete this._in[uU][tU], delete this._out[UU][tU], this._edgeCount--
          }
          return this
        }
        inEdges(UU, uU) {
          return this.isDirected() ? this.filterEdges(this._in[UU], UU, uU) : this.nodeEdges(UU, uU)
        }
        outEdges(UU, uU) {
          return this.isDirected() ? this.filterEdges(this._out[UU], UU, uU) : this.nodeEdges(UU, uU)
        }
        nodeEdges(UU, uU) {
          if (UU in this._nodes) return this.filterEdges({
            ...this._in[UU],
            ...this._out[UU]
          }, UU, uU)
        }
        _removeFromParentsChildList(UU) {
          delete this._children[this._parent[UU]][UU]
        }
        filterEdges(UU, uU, FU) {
          if (!UU) return;
          let tU = Object.values(UU);
          return FU ? tU.filter((UU => UU.v === uU && UU.w === FU || UU.v === FU && UU.w === uU)) : tU
        }
      };

    function dU(UU, uU) {
      UU[uU] ? UU[uU]++ : UU[uU] = 1
    }

    function AU(UU, uU) {
      void 0 !== UU[uU] && !--UU[uU] && delete UU[uU]
    }

    function oU(UU, uU, FU, tU) {
      let aU = "" + uU,
        gU = "" + FU;
      if (!UU && aU > gU) {
        let UU = aU;
        aU = gU, gU = UU
      }
      return aU + "\x01" + gU + "\x01" + (void 0 === tU ? "\0" : tU)
    }

    function WU(UU, uU) {
      return oU(UU, uU.v, uU.w, uU.name)
    }

    function KU(UU) {
      let uU = {
          options: {
            directed: UU.isDirected(),
            multigraph: UU.isMultigraph(),
            compound: UU.isCompound()
          },
          nodes: xU(UU),
          edges: LU(UU)
        },
        FU = UU.graph();
      return void 0 !== FU && (uU.value = structuredClone(FU)), uU
    }

    function xU(UU) {
      return UU.nodes().map((uU => {
        let FU = UU.node(uU),
          tU = UU.parent(uU),
          aU = {
            v: uU
          };
        return void 0 !== FU && (aU.value = FU), void 0 !== tU && (aU.parent = tU), aU
      }))
    }

    function LU(UU) {
      return UU.edges().map((uU => {
        let FU = UU.edge(uU),
          tU = {
            v: uU.v,
            w: uU.w
          };
        return void 0 !== uU.name && (tU.name = uU.name), void 0 !== FU && (tU.value = FU), tU
      }))
    }

    function eU(UU) {
      let uU = new NU(UU.options);
      return void 0 !== UU.value && uU.setGraph(UU.value), UU.nodes.forEach((UU => {
        uU.setNode(UU.v, UU.value), UU.parent && uU.setParent(UU.v, UU.parent)
      })), UU.edges.forEach((UU => {
        uU.setEdge({
          v: UU.v,
          w: UU.w,
          name: UU.name
        }, UU.value)
      })), uU
    }
    nU({}, {
      read: () => eU,
      write: () => KU
    });
    var bU = {};
    nU(bU, {
      CycleException: () => zU,
      bellmanFord: () => CU,
      components: () => vU,
      dijkstra: () => GU,
      dijkstraAll: () => PU,
      findCycles: () => EU,
      floydWarshall: () => cU,
      isAcyclic: () => SU,
      postorder: () => rU,
      preorder: () => IU,
      prim: () => kU,
      shortestPaths: () => BU,
      tarjan: () => hU,
      topsort: () => JU
    });
    var qU = () => 1;

    function CU(UU, uU, FU, tU) {
      return function(UU, uU, FU, tU) {
        let aU, gU = {},
          pU = 0,
          nU = UU.nodes(),
          NU = function(UU) {
            let uU = gU[UU.v],
              tU = gU[UU.w];
            if (!uU || !tU) return;
            let pU = FU(UU);
            uU.distance + pU < tU.distance && (gU[UU.w] = {
              distance: uU.distance + pU,
              predecessor: UU.v
            }, aU = !0)
          },
          dU = function() {
            nU.forEach((function(UU) {
              tU(UU).forEach((function(uU) {
                let FU = uU.v === UU ? uU.v : uU.w,
                  tU = FU === uU.v ? uU.w : uU.v;
                NU({
                  v: FU,
                  w: tU
                })
              }))
            }))
          };
        nU.forEach((function(UU) {
          let FU = UU === uU ? 0 : Number.POSITIVE_INFINITY;
          gU[UU] = {
            distance: FU,
            predecessor: ""
          }
        }));
        let AU = nU.length;
        for (let oU = 1; oU < AU && (aU = !1, pU++, dU(), aU); oU++);
        if (pU === AU - 1 && (aU = !1, dU(), aU)) throw new Error("The graph contains a negative weight cycle");
        return gU
      }(UU, String(uU), FU || qU, tU || function(uU) {
        var FU;
        return null != (FU = UU.outEdges(uU)) ? FU : []
      })
    }

    function vU(UU) {
      let uU, FU = {},
        tU = [];

      function aU(tU) {
        var gU, pU;
        tU in FU || (FU[tU] = !0, uU.push(tU), null == (gU = UU.successors(tU)) || gU.forEach(aU), null == (pU = UU.predecessors(tU)) || pU.forEach(aU))
      }
      return UU.nodes().forEach((function(UU) {
        uU = [], aU(UU), uU.length && tU.push(uU)
      })), tU
    }
    var iU = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((UU => UU.key))
        }
        has(UU) {
          return UU in this._keyIndices
        }
        priority(UU) {
          let uU = this._keyIndices[UU];
          if (void 0 !== uU) return this._arr[uU].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(UU, uU) {
          let FU = this._keyIndices,
            tU = String(UU);
          if (!(tU in FU)) {
            let UU = this._arr,
              aU = UU.length;
            return FU[tU] = aU, UU.push({
              key: tU,
              priority: uU
            }), this._decrease(aU), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let UU = this._arr.pop();
          return delete this._keyIndices[UU.key], this._heapify(0), UU.key
        }
        decrease(UU, uU) {
          let FU = this._keyIndices[UU];
          if (void 0 === FU) throw new Error(`Key not found: ${UU}`);
          let tU = this._arr[FU].priority;
          if (uU > tU) throw new Error(`New priority is greater than current priority. Key: ${UU} Old: ${tU} New: ${uU}`);
          this._arr[FU].priority = uU, this._decrease(FU)
        }
        _heapify(UU) {
          let uU = this._arr,
            FU = 2 * UU,
            tU = FU + 1,
            aU = UU;
          FU < uU.length && (aU = uU[FU].priority < uU[aU].priority ? FU : aU, tU < uU.length && (aU = uU[tU].priority < uU[aU].priority ? tU : aU), aU !== UU && (this._swap(UU, aU), this._heapify(aU)))
        }
        _decrease(UU) {
          let uU, FU = this._arr,
            tU = FU[UU].priority;
          for (; 0 !== UU && (uU = UU >> 1, !(FU[uU].priority < tU));) this._swap(UU, uU), UU = uU
        }
        _swap(UU, uU) {
          let FU = this._arr,
            tU = this._keyIndices,
            aU = FU[UU],
            gU = FU[uU];
          FU[UU] = gU, FU[uU] = aU, tU[gU.key] = UU, tU[aU.key] = uU
        }
      },
      sU = () => 1;

    function GU(UU, uU, FU, tU) {
      return function(UU, uU, FU, tU) {
        let aU, gU, pU = {},
          nU = new iU,
          NU = function(UU) {
            let uU = UU.v !== aU ? UU.v : UU.w,
              tU = pU[uU];
            if (!tU) return;
            let NU = FU(UU),
              dU = gU.distance + NU;
            if (NU < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + UU + " Weight: " + NU);
            dU < tU.distance && (tU.distance = dU, tU.predecessor = aU, nU.decrease(uU, dU))
          };
        for (UU.nodes().forEach((function(UU) {
            let FU = UU === uU ? 0 : Number.POSITIVE_INFINITY;
            pU[UU] = {
              distance: FU,
              predecessor: ""
            }, nU.add(UU, FU)
          })); nU.size() > 0;) {
          aU = nU.removeMin();
          let UU = pU[aU];
          if (!UU || UU.distance === Number.POSITIVE_INFINITY) break;
          gU = UU, tU(aU).forEach(NU)
        }
        return pU
      }(UU, String(uU), FU || sU, tU || function(uU) {
        var FU;
        return null != (FU = UU.outEdges(uU)) ? FU : []
      })
    }

    function PU(UU, uU, FU) {
      return UU.nodes().reduce((function(tU, aU) {
        return tU[aU] = GU(UU, aU, uU, FU), tU
      }), {})
    }

    function hU(UU) {
      let uU = 0,
        FU = [],
        tU = {},
        aU = [];

      function gU(pU) {
        var nU;
        let NU = tU[pU] = {
          onStack: !0,
          lowlink: uU,
          index: uU++
        };
        if (FU.push(pU), null == (nU = UU.successors(pU)) || nU.forEach((function(UU) {
            if (UU in tU) {
              let uU = tU[UU];
              null != uU && uU.onStack && (NU.lowlink = Math.min(NU.lowlink, uU.index))
            } else {
              gU(UU);
              let uU = tU[UU];
              uU && (NU.lowlink = Math.min(NU.lowlink, uU.lowlink))
            }
          })), NU.lowlink === NU.index) {
          let UU, uU = [];
          do {
            UU = FU.pop();
            let aU = tU[UU];
            aU && (aU.onStack = !1), uU.push(UU)
          } while (pU !== UU);
          aU.push(uU)
        }
      }
      return UU.nodes().forEach((function(UU) {
        UU in tU || gU(UU)
      })), aU
    }

    function EU(UU) {
      return hU(UU).filter((function(uU) {
        var FU;
        let tU = uU[0];
        return !!tU && (uU.length > 1 || 1 === uU.length && (null != (FU = UU.outEdges(tU, tU)) ? FU : []).length > 0)
      }))
    }
    var yU = () => 1;

    function cU(UU, uU, FU) {
      return function(UU, uU, FU) {
        let tU = {},
          aU = UU.nodes();
        return aU.forEach((function(UU) {
          let gU = {};
          tU[UU] = gU, gU[UU] = {
            distance: 0,
            predecessor: ""
          }, aU.forEach((function(uU) {
            UU !== uU && (gU[uU] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), FU(UU).forEach((function(FU) {
            let tU = FU.v === UU ? FU.w : FU.v,
              aU = uU(FU);
            gU[tU] = {
              distance: aU,
              predecessor: UU
            }
          }))
        })), aU.forEach((function(UU) {
          let uU = tU[UU];
          uU && aU.forEach((function(FU) {
            let gU = tU[FU];
            gU && aU.forEach((function(FU) {
              let tU = gU[UU],
                aU = uU[FU],
                pU = gU[FU];
              if (tU && aU && pU) {
                let UU = tU.distance + aU.distance;
                UU < pU.distance && (pU.distance = UU, pU.predecessor = aU.predecessor)
              }
            }))
          }))
        })), tU
      }(UU, uU || yU, FU || function(uU) {
        var FU;
        return null != (FU = UU.outEdges(uU)) ? FU : []
      })
    }
    var zU = class extends Error {
      constructor(UU) {
        super(UU), this.name = "CycleException"
      }
    };

    function JU(UU) {
      let uU = {},
        FU = {},
        tU = [];
      if (UU.sinks().forEach((function aU(gU) {
          var pU;
          if (gU in FU) throw new zU;
          gU in uU || (FU[gU] = !0, uU[gU] = !0, null == (pU = UU.predecessors(gU)) || pU.forEach(aU), delete FU[gU], tU.push(gU))
        })), Object.keys(uU).length !== UU.nodeCount()) throw new zU;
      return tU
    }

    function SU(UU) {
      try {
        JU(UU)
      } catch (uU) {
        if (uU instanceof zU) return !1;
        throw uU
      }
      return !0
    }

    function ZU(UU, uU, FU, tU, aU) {
      Array.isArray(uU) || (uU = [uU]);
      let gU = uU => {
          var FU;
          return null != (FU = UU.isDirected() ? UU.successors(uU) : UU.neighbors(uU)) ? FU : []
        },
        pU = {};
      return uU.forEach((function(uU) {
        if (!UU.hasNode(uU)) throw new Error("Graph does not have node: " + uU);
        aU = jU(UU, uU, "post" === FU, pU, gU, tU, aU)
      })), aU
    }

    function jU(UU, uU, FU, tU, aU, gU, pU) {
      return uU in tU || (tU[uU] = !0, FU || (pU = gU(pU, uU)), aU(uU).forEach((function(uU) {
        pU = jU(UU, uU, FU, tU, aU, gU, pU)
      })), FU && (pU = gU(pU, uU))), pU
    }

    function QU(UU, uU, FU) {
      return ZU(UU, uU, FU, (function(UU, uU) {
        return UU.push(uU), UU
      }), [])
    }

    function rU(UU, uU) {
      return QU(UU, uU, "post")
    }

    function IU(UU, uU) {
      return QU(UU, uU, "pre")
    }

    function kU(UU, uU) {
      var FU;
      let tU, aU = new NU,
        gU = {},
        pU = new iU;

      function nU(UU) {
        let FU = UU.v === tU ? UU.w : UU.v,
          aU = pU.priority(FU);
        if (void 0 !== aU) {
          let nU = uU(UU);
          nU < aU && (gU[FU] = tU, pU.decrease(FU, nU))
        }
      }
      if (0 === UU.nodeCount()) return aU;
      UU.nodes().forEach((function(UU) {
        pU.add(UU, Number.POSITIVE_INFINITY), aU.setNode(UU)
      }));
      let dU = UU.nodes()[0];
      void 0 !== dU && pU.decrease(dU, 0);
      let AU = !1;
      for (; pU.size() > 0;) {
        if (tU = pU.removeMin(), tU in gU) aU.setEdge(tU, gU[tU]);
        else {
          if (AU) throw new Error("Input graph is not connected: " + UU);
          AU = !0
        }
        null == (FU = UU.nodeEdges(tU)) || FU.forEach(nU)
      }
      return aU
    }

    function BU(UU, uU, FU, tU) {
      return function(UU, uU, FU, tU) {
        if (void 0 === FU) return GU(UU, uU, FU, tU);
        let aU = !1,
          gU = UU.nodes();
        for (let pU = 0; pU < gU.length; pU++) {
          let nU = gU[pU];
          if (void 0 === nU) continue;
          let NU = tU(nU);
          for (let UU = 0; UU < NU.length; UU++) {
            let uU = NU[UU];
            if (!uU) continue;
            let tU = uU.v === nU ? uU.v : uU.w;
            FU({
              v: tU,
              w: tU === uU.v ? uU.w : uU.v
            }) < 0 && (aU = !0)
          }
          if (aU) return CU(UU, uU, FU, tU)
        }
        return GU(UU, uU, FU, tU)
      }(UU, uU, FU, null != tU ? tU : uU => {
        var FU;
        return null != (FU = UU.outEdges(uU)) ? FU : []
      })
    }
    var MU = NU;

    function XU(UU, uU, FU, tU) {
      let aU = tU;
      for (; UU.hasNode(aU);) aU = DU(tU);
      return FU.dummy = uU, UU.setNode(aU, FU), aU
    }

    function RU(UU) {
      let uU = new MU({
        multigraph: UU.isMultigraph()
      }).setGraph(UU.graph());
      return UU.nodes().forEach((FU => {
        UU.children(FU).length || uU.setNode(FU, UU.node(FU))
      })), UU.edges().forEach((FU => {
        uU.setEdge(FU, UU.edge(FU))
      })), uU
    }

    function fU(UU, uU) {
      let FU, tU, aU = UU.x,
        gU = UU.y,
        pU = uU.x - aU,
        nU = uU.y - gU,
        NU = UU.width / 2,
        dU = UU.height / 2;
      if (!pU && !nU) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(nU) * NU > Math.abs(pU) * dU ? (nU < 0 && (dU = -dU), FU = dU * pU / nU, tU = dU) : (pU < 0 && (NU = -NU), FU = NU, tU = NU * nU / pU), {
        x: aU + FU,
        y: gU + tU
      }
    }

    function lU(UU) {
      let uU = Uu(mU(UU) + 1).map((() => []));
      return UU.nodes().forEach((FU => {
        let tU = UU.node(FU),
          aU = tU.rank;
        void 0 !== aU && (uU[aU] || (uU[aU] = []), uU[aU][tU.order] = FU)
      })), uU
    }

    function OU(UU, uU, FU, tU) {
      let aU = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (aU.rank = FU, aU.order = tU), XU(UU, "border", aU, uU)
    }
    var TU = 65535;

    function HU(UU, uU) {
      if (uU.length > TU) {
        let FU = function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU,
            FU = [];
          for (let tU = 0; tU < UU.length; tU += uU) {
            let aU = UU.slice(tU, tU + uU);
            FU.push(aU)
          }
          return FU
        }(uU);
        return UU(...FU.map((uU => UU(...uU))))
      }
      return UU(...uU)
    }

    function mU(UU) {
      let uU = UU.nodes().map((uU => {
        let FU = UU.node(uU).rank;
        return void 0 === FU ? Number.MIN_VALUE : FU
      }));
      return HU(Math.max, uU)
    }

    function wU(UU, uU) {
      let FU = Date.now();
      try {
        return uU()
      } finally {
        console.log(UU + " time: " + (Date.now() - FU) + "ms")
      }
    }

    function YU(UU, uU) {
      return uU()
    }
    var VU = 0;

    function DU(UU) {
      return UU + "" + ++VU
    }

    function Uu(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == uU && (uU = UU, UU = 0);
      let tU = UU => UU < uU;
      FU < 0 && (tU = UU => uU < UU);
      let aU = [];
      for (let gU = UU; tU(gU); gU += FU) aU.push(gU);
      return aU
    }

    function uu(UU, uU) {
      let FU = {};
      for (let tU of uU) void 0 !== UU[tU] && (FU[tU] = UU[tU]);
      return FU
    }

    function Fu(UU, uU) {
      let FU;
      return FU = "string" == typeof uU ? UU => UU[uU] : uU, Object.entries(UU).reduce(((UU, uU) => {
        let [tU, aU] = uU;
        return UU[tU] = FU(aU, tU), UU
      }), {})
    }
    var tu = "\0";

    function au(UU, uU, FU) {
      var tU, aU, gU, pU, nU, NU;
      if (!(UU && uU && FU && "edge" === uU.dummy && "edge" === FU.dummy && uU.edgeObj && FU.edgeObj && UU[uU.edgeObj.v] && UU[FU.edgeObj.v] && UU[uU.edgeObj.w] && UU[FU.edgeObj.w])) return 0;
      let dU = !0;
      uU.edgeObj.w === FU.edgeObj.w && (dU = !1);
      let AU = dU ? null != (aU = null == (tU = UU[uU.edgeObj.v]) ? void 0 : tU.rank) ? aU : NaN : null != (pU = null == (gU = UU[uU.edgeObj.w]) ? void 0 : gU.rank) ? pU : NaN,
        oU = Object.entries(UU).find((UU => {
          var FU, tU;
          return (null == (FU = UU[1].edgeObj) ? void 0 : FU.v) === uU.edgeObj.v && (null == (tU = UU[1].edgeObj) ? void 0 : tU.w) === uU.edgeObj.w && UU[1].rank === AU
        })),
        WU = Object.entries(UU).find((UU => {
          var uU, tU;
          return (null == (uU = UU[1].edgeObj) ? void 0 : uU.v) === FU.edgeObj.v && (null == (tU = UU[1].edgeObj) ? void 0 : tU.w) === FU.edgeObj.w && UU[1].rank === AU
        }));
      if (!oU || !WU) return 0;
      let KU = null != (nU = oU[1].order) ? nU : NaN,
        xU = null != (NU = WU[1].order) ? NU : NaN;
      return isNaN(KU - xU) ? 0 : KU - xU
    }
    var gu = "3.1.1";

    function pu(UU) {
      UU._prev._next = UU._next, UU._next._prev = UU._prev, delete UU._next, delete UU._prev
    }

    function nu(UU, uU) {
      if ("_next" !== UU && "_prev" !== UU) return uU
    }
    var Nu = class {
        constructor() {
          aU(this, "_sentinel");
          let UU = {};
          UU._next = UU._prev = UU, this._sentinel = UU
        }
        dequeue() {
          let UU = this._sentinel,
            uU = UU._prev;
          if (uU !== UU) return pu(uU), uU
        }
        enqueue(UU) {
          let uU = this._sentinel;
          UU._prev && UU._next && pu(UU), UU._next = uU._next, uU._next._prev = UU, uU._next = UU, UU._prev = uU
        }
        toString() {
          let UU = [],
            uU = this._sentinel,
            FU = uU._prev;
          for (; FU !== uU;) UU.push(JSON.stringify(FU, nu)), FU = FU._prev;
          return "[" + UU.join(", ") + "]"
        }
      },
      du = () => 1;

    function Au(UU, uU) {
      if (UU.nodeCount() <= 1) return [];
      let FU = function(UU, uU) {
        let FU = new MU,
          tU = 0,
          aU = 0;
        UU.nodes().forEach((UU => {
          FU.setNode(UU, {
            v: UU,
            in: 0,
            out: 0
          })
        })), UU.edges().forEach((UU => {
          let gU = FU.edge(UU.v, UU.w) || 0,
            pU = uU(UU),
            nU = gU + pU;
          FU.setEdge(UU.v, UU.w, nU);
          let NU = FU.node(UU.v),
            dU = FU.node(UU.w);
          aU = Math.max(aU, NU.out += pU), tU = Math.max(tU, dU.in += pU)
        }));
        let gU = function(UU) {
            let uU = [];
            for (let FU = 0; FU < UU; FU++) uU.push(FU);
            return uU
          }(aU + tU + 3).map((() => new Nu)),
          pU = tU + 1;
        return FU.nodes().forEach((UU => {
          Wu(gU, pU, FU.node(UU))
        })), {
          graph: FU,
          buckets: gU,
          zeroIdx: pU
        }
      }(UU, uU || du);
      return function(UU, uU, FU) {
        var tU;
        let aU, gU = [],
          pU = uU[uU.length - 1],
          nU = uU[0];
        for (; UU.nodeCount();) {
          for (; aU = nU.dequeue();) ou(UU, uU, FU, aU);
          for (; aU = pU.dequeue();) ou(UU, uU, FU, aU);
          if (UU.nodeCount())
            for (let pU = uU.length - 2; pU > 0; --pU)
              if (aU = null == (tU = uU[pU]) ? void 0 : tU.dequeue(), aU) {
                gU = gU.concat(ou(UU, uU, FU, aU, !0) || []);
                break
              }
        }
        return gU
      }(FU.graph, FU.buckets, FU.zeroIdx).flatMap((uU => UU.outEdges(uU.v, uU.w) || []))
    }

    function ou(UU, uU, FU, tU, aU) {
      let gU = [],
        pU = aU ? gU : void 0;
      return (UU.inEdges(tU.v) || []).forEach((tU => {
        let pU = UU.edge(tU),
          nU = UU.node(tU.v);
        aU && gU.push({
          v: tU.v,
          w: tU.w
        }), nU.out -= pU, Wu(uU, FU, nU)
      })), (UU.outEdges(tU.v) || []).forEach((tU => {
        let aU = UU.edge(tU),
          gU = tU.w,
          pU = UU.node(gU);
        pU.in -= aU, Wu(uU, FU, pU)
      })), UU.removeNode(tU.v), pU
    }

    function Wu(UU, uU, FU) {
      var tU, aU, gU;
      FU.out ? FU.in ? null == (gU = UU[FU.out - FU.in + uU]) || gU.enqueue(FU) : null == (aU = UU[UU.length - 1]) || aU.enqueue(FU) : null == (tU = UU[0]) || tU.enqueue(FU)
    }

    function Ku(UU, uU) {
      var FU;
      ("greedy" === UU.graph().acyclicer ? Au(UU, (FU = UU, UU => FU.edge(UU).weight)) : function(UU, uU) {
        let FU = [],
          tU = {},
          aU = {};

        function gU(uU) {
          Object.hasOwn(aU, uU) || (aU[uU] = !0, tU[uU] = !0, UU.outEdges(uU).forEach((UU => {
            Object.hasOwn(tU, UU.w) ? FU.push(UU) : gU(UU.w)
          })), delete tU[uU])
        }

        function pU(gU) {
          var nU;
          Object.hasOwn(aU, gU) || (aU[gU] = !0, tU[gU] = !0, null == (nU = UU.outEdges(gU)) || nU.forEach((aU => {
            var nU, NU;
            Object.hasOwn(tU, aU.w) || (null == (nU = uU.node(gU)) ? void 0 : nU.rank) > (null == (NU = uU.node(aU.w)) ? void 0 : NU.rank) && function(UU, uU, FU) {
              let tU = new Set;

              function aU(uU) {
                var gU;
                if (UU.sources().includes(uU)) return !0;
                tU.add(uU);
                for (let pU of null != (gU = UU.inEdges(uU)) ? gU : [])
                  if ((pU.v !== FU.v || pU.w !== FU.w) && !tU.has(pU.v) && aU(pU.v)) return !0;
                return !1
              }
              return aU(uU)
            }(UU, aU.w, aU) ? FU.push(aU) : pU(aU.w)
          })), delete tU[gU])
        }
        let nU = gU;
        return uU && "function" == typeof uU.node && (nU = pU), UU.sources().forEach(nU), UU.nodes().forEach(nU), FU
      }(UU, null != uU ? uU : null)).forEach((uU => {
        let FU = UU.edge(uU);
        UU.removeEdge(uU), FU.forwardName = uU.name, FU.reversed = !0, UU.setEdge(uU.w, uU.v, FU, DU("rev"))
      }))
    }

    function xu(UU) {
      UU.graph().dummyChains = [], UU.edges().forEach((uU => function(UU, uU) {
        let FU, tU, aU, gU = uU.v,
          pU = UU.node(gU).rank,
          nU = uU.w,
          NU = UU.node(nU).rank,
          dU = uU.name,
          AU = UU.edge(uU),
          oU = AU.labelRank;
        if (NU === pU + 1) return;
        for (UU.removeEdge(uU), aU = 0, ++pU; pU < NU; ++aU, ++pU) AU.points = [], tU = {
          width: 0,
          height: 0,
          edgeLabel: AU,
          edgeObj: uU,
          rank: pU
        }, FU = XU(UU, "edge", tU, "_d"), pU === oU && (tU.width = AU.width, tU.height = AU.height, tU.dummy = "edge-label", tU.labelpos = AU.labelpos), UU.setEdge(gU, FU, {
          weight: AU.weight
        }, dU), 0 === aU && UU.graph().dummyChains.push(FU), gU = FU;
        UU.setEdge(gU, nU, {
          weight: AU.weight
        }, dU)
      }(UU, uU)))
    }

    function Lu(UU) {
      let uU = {};
      UU.sources().forEach((function FU(tU) {
        let aU = UU.node(tU);
        if (Object.hasOwn(uU, tU)) return aU.rank;
        uU[tU] = !0;
        let gU = UU.outEdges(tU),
          pU = gU ? gU.map((uU => null == uU ? Number.POSITIVE_INFINITY : FU(uU.w) - UU.edge(uU).minlen)) : [],
          nU = HU(Math.min, pU);
        return nU === Number.POSITIVE_INFINITY && (nU = 0), aU.rank = nU
      }))
    }

    function eu(UU, uU) {
      return UU.node(uU.w).rank - UU.node(uU.v).rank - UU.edge(uU).minlen
    }
    var bu = function(UU) {
      let uU = new MU({
          directed: !1
        }),
        FU = UU.nodes();
      if (0 === FU.length) throw new Error("Graph must have at least one node");
      let tU, aU, gU = FU[0],
        pU = UU.nodeCount();
      for (uU.setNode(gU, {}); qu(uU, UU) < pU && (tU = Cu(uU, UU), tU);) aU = uU.hasNode(tU.v) ? eu(UU, tU) : -eu(UU, tU), vu(uU, UU, aU);
      return uU
    };

    function qu(UU, uU) {
      return UU.nodes().forEach((function FU(tU) {
        let aU = uU.nodeEdges(tU);
        aU && aU.forEach((aU => {
          let gU = aU.v,
            pU = tU === gU ? aU.w : gU;
          !UU.hasNode(pU) && !eu(uU, aU) && (UU.setNode(pU, {}), UU.setEdge(tU, pU, {}), FU(pU))
        }))
      })), UU.nodeCount()
    }

    function Cu(UU, uU) {
      return uU.edges().reduce(((FU, tU) => {
        let aU = Number.POSITIVE_INFINITY;
        return UU.hasNode(tU.v) !== UU.hasNode(tU.w) && (aU = eu(uU, tU)), aU < FU[0] ? [aU, tU] : FU
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function vu(UU, uU, FU) {
      UU.nodes().forEach((UU => uU.node(UU).rank += FU))
    }
    var {
      preorder: iu,
      postorder: su
    } = bU, Gu = Pu;

    function Pu(UU) {
      UU = function(UU) {
        let uU = (new MU).setGraph(UU.graph());
        return UU.nodes().forEach((FU => uU.setNode(FU, UU.node(FU)))), UU.edges().forEach((FU => {
          let tU = uU.edge(FU.v, FU.w) || {
              weight: 0,
              minlen: 1
            },
            aU = UU.edge(FU);
          uU.setEdge(FU.v, FU.w, {
            weight: tU.weight + aU.weight,
            minlen: Math.max(tU.minlen, aU.minlen)
          })
        })), uU
      }(UU), Lu(UU);
      let uU, FU, tU = bu(UU);
      for (yu(tU), hu(tU, UU); uU = zu(tU);) FU = Ju(tU, UU, uU), Su(tU, UU, uU, FU)
    }

    function hu(UU, uU) {
      let FU = su(UU, UU.nodes());
      FU = FU.slice(0, FU.length - 1), FU.forEach((FU => function(UU, uU, FU) {
        let tU = UU.node(FU).parent,
          aU = UU.edge(FU, tU);
        aU.cutvalue = Eu(UU, uU, FU)
      }(UU, uU, FU)))
    }

    function Eu(UU, uU, FU) {
      let tU = UU.node(FU).parent,
        aU = !0,
        gU = uU.edge(FU, tU),
        pU = 0;
      gU || (aU = !1, gU = uU.edge(tU, FU)), pU = gU.weight;
      let nU = uU.nodeEdges(FU);
      return nU && nU.forEach((gU => {
        let nU = gU.v === FU,
          NU = nU ? gU.w : gU.v;
        if (NU !== tU) {
          let tU = nU === aU,
            dU = uU.edge(gU).weight;
          if (pU += tU ? dU : -dU, function(UU, uU, FU) {
              return UU.hasEdge(uU, FU)
            }(UU, FU, NU)) {
            let uU = UU.edge(FU, NU).cutvalue;
            pU += tU ? -uU : uU
          }
        }
      })), pU
    }

    function yu(UU, uU) {
      arguments.length < 2 && (uU = UU.nodes()[0]), cu(UU, {}, 1, uU)
    }

    function cu(UU, uU, FU, tU, aU) {
      let gU = FU,
        pU = UU.node(tU);
      uU[tU] = !0;
      let nU = UU.neighbors(tU);
      return nU && nU.forEach((aU => {
        Object.hasOwn(uU, aU) || (FU = cu(UU, uU, FU, aU, tU))
      })), pU.low = gU, pU.lim = FU++, aU ? pU.parent = aU : delete pU.parent, FU
    }

    function zu(UU) {
      return UU.edges().find((uU => UU.edge(uU).cutvalue < 0))
    }

    function Ju(UU, uU, FU) {
      let tU = FU.v,
        aU = FU.w;
      uU.hasEdge(tU, aU) || (tU = FU.w, aU = FU.v);
      let gU = UU.node(tU),
        pU = UU.node(aU),
        nU = gU,
        NU = !1;
      return gU.lim > pU.lim && (nU = pU, NU = !0), uU.edges().filter((uU => NU === Zu(UU, UU.node(uU.v), nU) && NU !== Zu(UU, UU.node(uU.w), nU))).reduce(((UU, FU) => eu(uU, FU) < eu(uU, UU) ? FU : UU))
    }

    function Su(UU, uU, FU, tU) {
      let aU = FU.v,
        gU = FU.w;
      UU.removeEdge(aU, gU), UU.setEdge(tU.v, tU.w, {}), yu(UU), hu(UU, uU),
        function(UU, uU) {
          let FU = UU.nodes().find((uU => !UU.node(uU).parent));
          if (!FU) return;
          let tU = iu(UU, [FU]);
          tU = tU.slice(1), tU.forEach((FU => {
            let tU = UU.node(FU).parent,
              aU = uU.edge(FU, tU),
              gU = !1;
            aU || (aU = uU.edge(tU, FU), gU = !0), uU.node(FU).rank = uU.node(tU).rank + (gU ? aU.minlen : -aU.minlen)
          }))
        }(UU, uU)
    }

    function Zu(UU, uU, FU) {
      return FU.low <= uU.lim && uU.lim <= FU.lim
    }
    Pu.initLowLimValues = yu, Pu.initCutValues = hu, Pu.calcCutValue = Eu, Pu.leaveEdge = zu, Pu.enterEdge = Ju, Pu.exchangeEdges = Su;
    var ju = function(UU) {
      let uU = UU.graph().ranker;
      if ("function" == typeof uU) return uU(UU);
      switch (uU) {
        case "network-simplex":
        default:
          ru(UU);
          break;
        case "tight-tree":
          ! function(UU) {
            Lu(UU), bu(UU)
          }(UU);
          break;
        case "longest-path":
          Qu(UU);
        case "none":
      }
    };
    var Qu = Lu;

    function ru(UU) {
      Gu(UU)
    }
    var Iu = function(UU) {
      let uU = function(UU) {
          let uU = {},
            FU = 0;

          function tU(aU) {
            let gU = FU;
            UU.children(aU).forEach(tU), uU[aU] = {
              low: gU,
              lim: FU++
            }
          }
          return UU.children(tu).forEach(tU), uU
        }(UU),
        FU = UU.graph();
      if (!Array.isArray(FU.dummyChains)) return;
      FU.dummyChains.forEach((FU => {
        let tU = UU.node(FU),
          aU = tU.edgeObj,
          gU = function(UU, uU, FU, tU) {
            let aU, gU = [],
              pU = [],
              nU = Math.min(uU[FU].low, uU[tU].low),
              NU = Math.max(uU[FU].lim, uU[tU].lim);
            aU = FU;
            do {
              aU = UU.parent(aU), gU.push(aU)
            } while (aU && (uU[aU].low > nU || NU > uU[aU].lim));
            let dU = aU,
              AU = tU;
            for (;
              (AU = UU.parent(AU)) !== dU;) pU.push(AU);
            return {
              path: gU.concat(pU.reverse()),
              lca: dU
            }
          }(UU, uU, aU.v, aU.w),
          pU = gU.path,
          nU = gU.lca,
          NU = 0,
          dU = pU[NU],
          AU = !0;
        for (; FU !== aU.w;) {
          if (tU = UU.node(FU), AU) {
            for (;
              (dU = pU[NU]) !== nU && UU.node(dU).maxRank < tU.rank;) NU++;
            dU === nU && (AU = !1)
          }
          if (!AU) {
            for (; NU < pU.length - 1 && UU.node(pU[NU + 1]).minRank <= tU.rank;) NU++;
            dU = pU[NU]
          }
          void 0 !== dU && UU.setParent(FU, dU), FU = UU.successors(FU)[0]
        }
      }))
    };

    function ku(UU) {
      let uU = XU(UU, "root", {}, "_root"),
        FU = function(UU) {
          let uU = {};

          function FU(tU, aU) {
            let gU = UU.children(tU);
            gU && gU.length && gU.forEach((UU => FU(UU, aU + 1))), uU[tU] = aU
          }
          return UU.children(tu).forEach((UU => FU(UU, 1))), uU
        }(UU),
        tU = Object.values(FU),
        aU = HU(Math.max, tU) - 1,
        gU = 2 * aU + 1;
      UU.graph().nestingRoot = uU, UU.edges().forEach((uU => UU.edge(uU).minlen *= gU));
      let pU = function(UU) {
        return UU.edges().reduce(((uU, FU) => uU + UU.edge(FU).weight), 0)
      }(UU) + 1;
      UU.children(tu).forEach((tU => {
        Bu(UU, uU, gU, pU, aU, FU, tU)
      })), UU.graph().nodeRankFactor = gU
    }

    function Bu(UU, uU, FU, tU, aU, gU, pU) {
      var nU;
      let NU = UU.children(pU);
      if (!NU.length) return void(pU !== uU && UU.setEdge(uU, pU, {
        weight: 0,
        minlen: FU
      }));
      let dU = OU(UU, "_bt"),
        AU = OU(UU, "_bb"),
        oU = UU.node(pU);
      UU.setParent(dU, pU), oU.borderTop = dU, UU.setParent(AU, pU), oU.borderBottom = AU, NU.forEach((nU => {
        var NU;
        Bu(UU, uU, FU, tU, aU, gU, nU);
        let oU = UU.node(nU),
          WU = oU.borderTop ? oU.borderTop : nU,
          KU = oU.borderBottom ? oU.borderBottom : nU,
          xU = oU.borderTop ? tU : 2 * tU,
          LU = WU !== KU ? 1 : aU - (null != (NU = gU[pU]) ? NU : 0) + 1;
        UU.setEdge(dU, WU, {
          weight: xU,
          minlen: LU,
          nestingEdge: !0
        }), UU.setEdge(KU, AU, {
          weight: xU,
          minlen: LU,
          nestingEdge: !0
        })
      })), UU.parent(pU) || UU.setEdge(uU, dU, {
        weight: 0,
        minlen: aU + (null != (nU = gU[pU]) ? nU : 0)
      })
    }
    var Mu = function(UU) {
      UU.children(tu).forEach((function uU(FU) {
        let tU = UU.children(FU),
          aU = UU.node(FU);
        if (tU.length && tU.forEach(uU), aU && Object.hasOwn(aU, "minRank")) {
          aU.borderLeft = [], aU.borderRight = [];
          for (let uU = aU.minRank, tU = aU.maxRank + 1; uU < tU; ++uU) Xu(UU, "borderLeft", "_bl", FU, aU, uU), Xu(UU, "borderRight", "_br", FU, aU, uU)
        }
      }))
    };

    function Xu(UU, uU, FU, tU, aU, gU) {
      let pU = {
          width: 0,
          height: 0,
          rank: gU,
          borderType: uU
        },
        nU = aU[uU][gU - 1],
        NU = XU(UU, "border", pU, FU);
      aU[uU][gU] = NU, UU.setParent(NU, tU), nU && UU.setEdge(nU, NU, {
        weight: 1
      })
    }

    function Ru(UU) {
      var uU;
      let FU = null == (uU = UU.graph().rankdir) ? void 0 : uU.toLowerCase();
      ("bt" === FU || "rl" === FU) && function(UU) {
        UU.nodes().forEach((uU => Ou(UU.node(uU)))), UU.edges().forEach((uU => {
          var FU;
          let tU = UU.edge(uU);
          null == (FU = tU.points) || FU.forEach(Ou), Object.hasOwn(tU, "y") && Ou(tU)
        }))
      }(UU), ("lr" === FU || "rl" === FU) && (function(UU) {
        UU.nodes().forEach((uU => Tu(UU.node(uU)))), UU.edges().forEach((uU => {
          var FU;
          let tU = UU.edge(uU);
          null == (FU = tU.points) || FU.forEach(Tu), Object.hasOwn(tU, "x") && Tu(tU)
        }))
      }(UU), fu(UU))
    }

    function fu(UU) {
      UU.nodes().forEach((uU => lu(UU.node(uU)))), UU.edges().forEach((uU => lu(UU.edge(uU))))
    }

    function lu(UU) {
      let uU = UU.width;
      UU.width = UU.height, UU.height = uU
    }

    function Ou(UU) {
      UU.y = -UU.y
    }

    function Tu(UU) {
      let uU = UU.x;
      UU.x = UU.y, UU.y = uU
    }

    function Hu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FU = {},
        tU = UU.nodes().filter((uU => !UU.children(uU).length)),
        aU = tU.map((uU => UU.node(uU).rank)),
        gU = Uu(HU(Math.max, aU) + 1).map((() => []));
      return tU.sort(((uU, FU) => UU.node(uU).rank - UU.node(FU).rank)).forEach((function tU(aU) {
        if (FU[aU]) return;
        FU[aU] = !0;
        let pU = UU.node(aU);
        gU[pU.rank].push(aU);
        let nU = UU.successors(aU);
        nU && [...nU].sort(((FU, tU) => function(FU, tU) {
          let aU = UU.node(FU),
            gU = UU.node(tU);
          return au(uU, aU, gU)
        }(FU, tU))).forEach(tU)
      })), gU
    }

    function mu(UU, uU) {
      let FU = 0;
      for (let tU = 1; tU < uU.length; ++tU) FU += wu(UU, uU[tU - 1], uU[tU]);
      return FU
    }

    function wu(UU, uU, FU) {
      let tU = function(UU, uU) {
          return UU.reduce(((UU, FU, tU) => (UU[FU] = uU[tU], UU)), {})
        }(FU, FU.map(((UU, uU) => uU))),
        aU = uU.flatMap((uU => {
          let FU = UU.outEdges(uU);
          return FU ? FU.map((uU => ({
            pos: tU[uU.w],
            weight: UU.edge(uU).weight
          }))).sort(((UU, uU) => UU.pos - uU.pos)) : []
        })),
        gU = 1;
      for (; gU < FU.length;) gU <<= 1;
      let pU = 2 * gU - 1;
      gU -= 1;
      let nU = new Array(pU).fill(0),
        NU = 0;
      return aU.forEach((UU => {
        let uU = UU.pos + gU;
        nU[uU] += UU.weight;
        let FU = 0;
        for (; uU > 0;) uU % 2 && (FU += nU[uU + 1]), uU = uU - 1 >> 1, nU[uU] += UU.weight;
        NU += UU.weight * FU
      })), NU
    }

    function Yu(UU, uU) {
      let FU = {};
      return UU.forEach(((UU, uU) => {
          let tU = {
            indegree: 0,
            in: [],
            out: [],
            vs: [UU.v],
            i: uU
          };
          void 0 !== UU.barycenter && (tU.barycenter = UU.barycenter, tU.weight = UU.weight), FU[UU.v] = tU
        })), uU.edges().forEach((UU => {
          let uU = FU[UU.v],
            tU = FU[UU.w];
          void 0 !== uU && void 0 !== tU && (tU.indegree++, uU.out.push(tU))
        })),
        function(UU) {
          let uU = [];

          function FU(UU) {
            return uU => {
              uU.merged || (void 0 === uU.barycenter || void 0 === UU.barycenter || uU.barycenter >= UU.barycenter) && function(UU, uU) {
                let FU = 0,
                  tU = 0;
                UU.weight && (FU += UU.barycenter * UU.weight, tU += UU.weight), uU.weight && (FU += uU.barycenter * uU.weight, tU += uU.weight), UU.vs = uU.vs.concat(UU.vs), UU.barycenter = FU / tU, UU.weight = tU, UU.i = Math.min(uU.i, UU.i), uU.merged = !0
              }(UU, uU)
            }
          }

          function tU(uU) {
            return FU => {
              FU.in.push(uU), 0 === --FU.indegree && UU.push(FU)
            }
          }
          for (; UU.length;) {
            let aU = UU.pop();
            uU.push(aU), aU.in.reverse().forEach(FU(aU)), aU.out.forEach(tU(aU))
          }
          return uU.filter((UU => !UU.merged)).map((UU => uu(UU, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(FU).filter((UU => !UU.indegree)))
    }

    function Vu(UU, uU, FU, tU, aU) {
      let gU = {},
        pU = null,
        nU = null,
        NU = aU;
      "boolean" == typeof uU ? (NU = uU, gU = {}) : uU && (gU = uU, pU = null != FU ? FU : null, nU = null != tU ? tU : null);
      let dU = function(UU, uU) {
          let FU = {
            lhs: [],
            rhs: []
          };
          return UU.forEach((UU => {
            uU(UU) ? FU.lhs.push(UU) : FU.rhs.push(UU)
          })), FU
        }(UU, (UU => Object.hasOwn(UU, "barycenter"))),
        AU = dU.lhs,
        oU = dU.rhs.sort(((UU, uU) => uU.i - UU.i)),
        WU = [],
        KU = 0,
        xU = 0,
        LU = 0;
      AU.sort(function(UU, uU, FU) {
        return (tU, aU) => {
          if (tU.barycenter < aU.barycenter) return -1;
          if (tU.barycenter > aU.barycenter) return 1;
          if (UU && ("string" == typeof tU.vs[0] || "string" == typeof aU.vs[0])) {
            let FU = UU.node(tU.vs[0]),
              gU = UU.node(aU.vs[0]),
              pU = au(uU, FU, gU);
            if (0 !== pU) return pU
          }
          return FU ? aU.i - tU.i : tU.i - aU.i
        }
      }(nU, pU, !!NU));
      for (let [bU, qU] of Object.entries(gU)) {
        let UU = AU.findIndex((UU => UU.vs[0] === bU));
        AU.splice(UU + 1, 0, qU)
      }
      LU = Du(WU, oU, LU), AU.forEach((UU => {
        LU += UU.vs.length, WU.push(UU.vs), KU += UU.barycenter * UU.weight, xU += UU.weight, LU = Du(WU, oU, LU)
      }));
      let eU = {
        vs: WU.flat(1)
      };
      return xU && (eU.barycenter = KU / xU, eU.weight = xU), eU
    }

    function Du(UU, uU, FU) {
      let tU;
      for (; uU.length && (tU = uU[uU.length - 1]).i <= FU;) uU.pop(), UU.push(tU.vs), FU++;
      return FU
    }

    function UF(UU, uU, FU, tU, aU) {
      var gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU;
      let eU = null,
        bU = aU;
      "boolean" == typeof tU ? (bU = tU, eU = null) : void 0 !== tU && (eU = tU);
      let qU = UU.children(uU),
        CU = UU.node(uU),
        vU = CU ? CU.borderLeft : void 0,
        iU = CU ? CU.borderRight : void 0,
        sU = {};
      vU && (qU = qU.filter((UU => UU !== vU && UU !== iU)));
      let GU = function(UU) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((uU => {
          let FU = UU.inEdges(uU);
          if (!FU || !FU.length) return {
            v: uU
          };
          {
            let tU = FU.reduce(((uU, FU) => {
              let tU = UU.edge(FU),
                aU = UU.node(FU.v);
              return {
                sum: uU.sum + tU.weight * aU.order,
                weight: uU.weight + tU.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: uU,
              barycenter: tU.sum / tU.weight,
              weight: tU.weight
            }
          }
        }))
      }(UU, qU);
      GU.forEach((uU => {
        if (UU.children(uU.v).length) {
          let {
            result: tU
          } = UF(UU, uU.v, FU, eU, bU);
          sU[uU.v] = tU, Object.hasOwn(tU, "barycenter") && function(UU, uU) {
            void 0 !== UU.barycenter ? (UU.barycenter = (UU.barycenter * UU.weight + uU.barycenter * uU.weight) / (UU.weight + uU.weight), UU.weight += uU.weight) : (UU.barycenter = uU.barycenter, UU.weight = uU.weight)
          }(uU, tU)
        }
      }));
      let PU = Yu(GU, FU);
      ! function(UU, uU) {
        UU.forEach((UU => {
          UU.vs = UU.vs.flatMap((UU => uU[UU] ? uU[UU].vs : UU))
        }))
      }(PU, sU);
      let hU = {},
        EU = !1;
      for (let cU = 0; cU < PU.length; cU++)
        for (let uU = cU + 1; uU < PU.length; uU++)
          if (PU[cU] && PU[uU] && null != (gU = PU[cU]) && gU.barycenter && null != (pU = PU[uU]) && pU.barycenter && (null == (nU = PU[cU]) ? void 0 : nU.barycenter) === PU[uU].barycenter) {
            let FU = null != (dU = null == (NU = PU[cU]) ? void 0 : NU.vs[0]) ? dU : "",
              tU = null != (oU = null == (AU = PU[uU]) ? void 0 : AU.vs[0]) ? oU : "",
              aU = UU.node(FU),
              gU = UU.node(tU);
            if ("edge" === aU.dummy && "edge" === gU.dummy && (null == (WU = aU.edgeObj) ? void 0 : WU.v) === (null == (KU = gU.edgeObj) ? void 0 : KU.v) && (null == (xU = aU.edgeObj) ? void 0 : xU.w) === (null == (LU = gU.edgeObj) ? void 0 : LU.w)) {
              if (aU.edgeLabel.reversed) {
                hU[tU] = PU[cU], PU.splice(cU, 1), cU--;
                break
              }
              hU[FU] = PU[uU], PU.splice(uU, 1), uU--
            } else EU = !0
          } let yU = Vu(PU, hU, eU, UU, bU);
      if (vU && iU) {
        yU.vs = [vU, yU.vs, iU].flat(1);
        let uU = UU.predecessors(vU);
        if (uU && uU.length) {
          let FU = UU.node(uU[0]),
            tU = UU.predecessors(iU),
            aU = UU.node(tU[0]);
          Object.hasOwn(yU, "barycenter") || (yU.barycenter = 0, yU.weight = 0), yU.barycenter = (yU.barycenter * yU.weight + FU.order + aU.order) / (yU.weight + 2), yU.weight += 2
        }
      }
      return Object.defineProperty(yU, "result", {
        value: yU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(yU, "usedBias", {
        value: EU,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), yU
    }

    function uF(UU, uU, FU, tU) {
      tU || (tU = UU.nodes());
      let aU = function(UU) {
          let uU;
          for (; UU.hasNode(uU = DU("_root")););
          return uU
        }(UU),
        gU = new MU({
          compound: !0
        }).setGraph({
          root: aU
        }).setDefaultNodeLabel((uU => UU.node(uU)));
      return tU.forEach((tU => {
        let pU = UU.node(tU),
          nU = UU.parent(tU);
        if (pU.rank === uU || pU.minRank <= uU && uU <= pU.maxRank) {
          gU.setNode(tU), gU.setParent(tU, nU || aU);
          let NU = UU[FU](tU);
          NU && NU.forEach((uU => {
            let FU = uU.v === tU ? uU.w : uU.v,
              aU = gU.edge(FU, tU),
              pU = void 0 !== aU ? aU.weight : 0;
            gU.setEdge(FU, tU, {
              weight: UU.edge(uU).weight + pU
            })
          })), Object.hasOwn(pU, "minRank") && gU.setNode(tU, {
            borderLeft: pU.borderLeft[uU],
            borderRight: pU.borderRight[uU]
          })
        }
      })), gU
    }

    function FF(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof uU.customOrder) return void uU.customOrder(UU, FF);
      let tU = mU(UU),
        aU = tF(UU, Uu(1, tU + 1), "inEdges"),
        gU = tF(UU, Uu(tU - 1, -1, -1), "outEdges"),
        pU = Hu(UU, FU);
      if (gF(UU, pU), uU.disableOptimalOrderHeuristic) return;
      let nU, NU = Number.POSITIVE_INFINITY,
        dU = uU.constraints || [];
      for (let AU = 0, oU = 0; oU < 4; ++AU, ++oU) {
        aF(AU % 2 ? aU : gU, AU % 4 >= 2, dU, FU), pU = lU(UU);
        let uU = mu(UU, pU);
        uU < NU ? (oU = 0, nU = Object.assign({}, pU), NU = uU) : uU === NU && (nU = structuredClone(pU))
      }
      gF(UU, nU)
    }

    function tF(UU, uU, FU) {
      let tU = new Map,
        aU = (UU, uU) => {
          tU.has(UU) || tU.set(UU, []), tU.get(UU).push(uU)
        };
      for (let gU of UU.nodes()) {
        let uU = UU.node(gU);
        if ("number" == typeof uU.rank && aU(uU.rank, gU), "number" == typeof uU.minRank && "number" == typeof uU.maxRank)
          for (let UU = uU.minRank; UU <= uU.maxRank; UU++) UU !== uU.rank && aU(UU, gU)
      }
      return uU.map((function(uU) {
        return uF(UU, uU, FU, tU.get(uU) || [])
      }))
    }

    function aF(UU, uU, FU, tU) {
      let aU = !0,
        gU = new MU;
      UU.forEach((function(UU) {
        FU.forEach((UU => gU.setEdge(UU.left, UU.right)));
        let pU = UU.graph().root,
          {
            result: nU,
            usedBias: NU
          } = UF(UU, pU, gU, tU, aU);
        uU && NU && (aU = !aU), nU.vs.forEach(((uU, FU) => UU.node(uU).order = FU)),
          function(UU, uU, FU) {
            let tU, aU = {};
            FU.forEach((FU => {
              let gU, pU, nU = UU.parent(FU);
              for (; nU;) {
                if (gU = UU.parent(nU), gU ? (pU = aU[gU], aU[gU] = nU) : (pU = tU, tU = nU), pU && pU !== nU) return void uU.setEdge(pU, nU);
                nU = gU
              }
            }))
          }(UU, gU, nU.vs)
      }))
    }

    function gF(UU, uU) {
      Object.values(uU).forEach((uU => uU.forEach(((uU, FU) => UU.node(uU).order = FU))))
    }

    function pF(UU, uU, FU) {
      if (uU > FU) {
        let UU = uU;
        uU = FU, FU = UU
      }
      let tU = UU[uU];
      tU || (UU[uU] = tU = {}), tU[FU] = !0
    }

    function nF(UU, uU, FU) {
      if (uU > FU) {
        let UU = uU;
        uU = FU, FU = UU
      }
      let tU = UU[uU];
      return void 0 !== tU && Object.hasOwn(tU, FU)
    }

    function NF(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gU = {},
        pU = function(UU, uU, FU, tU) {
          let aU = new MU,
            gU = UU.graph(),
            pU = function(UU, uU, FU) {
              return (tU, aU, gU) => {
                let pU, nU = tU.node(aU),
                  NU = tU.node(gU),
                  dU = 0;
                if (dU += nU.width / 2, Object.hasOwn(nU, "labelpos")) switch (nU.labelpos.toLowerCase()) {
                  case "l":
                    pU = -nU.width / 2;
                    break;
                  case "r":
                    pU = nU.width / 2
                }
                if (pU && (dU += FU ? pU : -pU), pU = void 0, dU += (nU.dummy ? uU : UU) / 2, dU += (NU.dummy ? uU : UU) / 2, dU += NU.width / 2, Object.hasOwn(NU, "labelpos")) switch (NU.labelpos.toLowerCase()) {
                  case "l":
                    pU = NU.width / 2;
                    break;
                  case "r":
                    pU = -NU.width / 2
                }
                return pU && (dU += FU ? pU : -pU), dU
              }
            }(gU.nodesep, gU.edgesep, tU);
          return uU.forEach((uU => {
            let tU;
            uU.forEach((uU => {
              let gU = FU[uU];
              if (void 0 !== gU) {
                if (aU.setNode(gU), void 0 !== tU) {
                  let nU = FU[tU];
                  if (void 0 !== nU) {
                    let FU = aU.edge(nU, gU);
                    aU.setEdge(nU, gU, Math.max(pU(UU, uU, tU), FU || 0))
                  }
                }
                tU = uU
              }
            }))
          })), aU
        }(UU, uU, FU, aU),
        nU = aU ? "borderLeft" : "borderRight";

      function NU(UU, uU) {
        let FU = pU.nodes().slice(),
          tU = {},
          aU = FU.pop();
        for (; aU;) {
          if (tU[aU]) UU(aU);
          else {
            tU[aU] = !0, FU.push(aU);
            for (let UU of uU(aU)) FU.push(UU)
          }
          aU = FU.pop()
        }
      }
      return NU((function(UU) {
        let uU = pU.inEdges(UU);
        gU[UU] = uU ? uU.reduce(((UU, uU) => {
          var FU;
          let tU = null != (FU = gU[uU.v]) ? FU : 0,
            aU = pU.edge(uU);
          return Math.max(UU, tU + (void 0 !== aU ? aU : 0))
        }), 0) : 0
      }), (function(UU) {
        return pU.predecessors(UU) || []
      })), NU((function(uU) {
        let FU = pU.outEdges(uU),
          tU = Number.POSITIVE_INFINITY;
        FU && (tU = FU.reduce(((UU, uU) => {
          let FU = gU[uU.w],
            tU = pU.edge(uU);
          return Math.min(UU, (void 0 !== FU ? FU : 0) - (void 0 !== tU ? tU : 0))
        }), Number.POSITIVE_INFINITY));
        let aU = UU.node(uU);
        tU !== Number.POSITIVE_INFINITY && aU.borderType !== nU && (gU[uU] = Math.max(void 0 !== gU[uU] ? gU[uU] : 0, tU))
      }), (function(UU) {
        return pU.successors(UU) || []
      })), Object.keys(tU).forEach((UU => {
        var uU;
        let tU = FU[UU];
        void 0 !== tU && (gU[UU] = null != (uU = gU[tU]) ? uU : 0)
      })), gU
    }

    function dF(UU, uU) {
      let FU, tU = lU(UU),
        aU = Object.assign(function(UU, uU) {
          let FU = {};
          return uU.length && uU.reduce((function(uU, tU) {
            let aU = 0,
              gU = 0,
              pU = uU.length,
              nU = tU[tU.length - 1];
            return tU.forEach(((uU, NU) => {
              let dU = function(UU, uU) {
                  if (UU.node(uU).dummy) {
                    let FU = UU.predecessors(uU);
                    if (FU) return FU.find((uU => UU.node(uU).dummy))
                  }
                }(UU, uU),
                AU = dU ? UU.node(dU).order : pU;
              (dU || uU === nU) && (tU.slice(gU, NU + 1).forEach((uU => {
                let tU = UU.predecessors(uU);
                tU && tU.forEach((tU => {
                  let gU = UU.node(tU),
                    pU = gU.order;
                  (pU < aU || AU < pU) && (!gU.dummy || !UU.node(uU).dummy) && pF(FU, tU, uU)
                }))
              })), gU = NU + 1, aU = AU)
            })), tU
          })), FU
        }(UU, tU), function(UU, uU) {
          let FU = {};

          function tU(uU, tU, aU, gU, pU) {
            Uu(tU, aU).forEach((tU => {
              let aU = uU[tU];
              if (void 0 !== aU && UU.node(aU).dummy) {
                let uU = UU.predecessors(aU);
                uU && uU.forEach((uU => {
                  if (void 0 === uU) return;
                  let tU = UU.node(uU);
                  tU.dummy && (tU.order < gU || tU.order > pU) && pF(FU, uU, aU)
                }))
              }
            }))
          }
          return uU.length && uU.reduce((function(uU, FU) {
            let aU = -1,
              gU = -1,
              pU = 0;
            return FU.forEach(((nU, NU) => {
              if ("border" === UU.node(nU).dummy) {
                let uU = UU.predecessors(nU);
                if (uU && uU.length) {
                  let nU = uU[0];
                  if (void 0 === nU) return;
                  gU = UU.node(nU).order, tU(FU, pU, NU, aU, gU), pU = NU, aU = gU
                }
              }
              tU(FU, pU, FU.length, gU, uU.length)
            })), FU
          })), FU
        }(UU, tU)),
        gU = {};
      ["u", "d"].forEach((pU => {
        FU = "u" === pU ? tU : Object.values(tU).reverse(), ["l", "r"].forEach((tU => {
          "r" === tU && (FU = FU.map((UU => Object.values(UU).reverse())));
          let nU = function(UU, uU, FU, tU, aU) {
              let gU = {},
                pU = {},
                nU = {};
              return uU.forEach((UU => {
                UU.forEach(((UU, uU) => {
                  gU[UU] = UU, pU[UU] = UU, nU[UU] = uU
                }))
              })), uU.forEach((uU => {
                let NU = -1,
                  dU = -1,
                  AU = !1,
                  oU = uU,
                  WU = uU.findIndex((uU => (null == aU ? void 0 : aU.includes(uU)) || AF(uU, UU, aU)));
                WU > 0 && (oU = [uU[WU], ...uU.slice(0, WU), ...uU.slice(WU + 1)], AU = !0), oU.forEach((uU => {
                  var oU;
                  let WU = tU(uU);
                  if (WU && WU.length) {
                    null != aU && aU.includes(uU) && (WU = WU.filter((uU => AF(uU, UU, aU))));
                    let tU = WU.sort(((UU, uU) => {
                        let FU = nU[UU],
                          tU = nU[uU];
                        return (void 0 !== FU ? FU : 0) - (void 0 !== tU ? tU : 0)
                      })),
                      KU = (tU.length - 1) / 2;
                    for (let UU = Math.floor(KU), aU = Math.ceil(KU); UU <= aU; ++UU) {
                      let aU = tU[UU];
                      if (void 0 === aU) continue;
                      let WU = nU[aU];
                      if (void 0 !== WU && pU[uU] === uU && NU < WU && nU[aU] !== dU && !nF(FU, uU, aU)) {
                        let UU = gU[aU];
                        void 0 !== UU && (pU[aU] = uU, pU[uU] = gU[uU] = UU, NU = WU, AU && (NU = -1, dU = null != (oU = nU[aU]) ? oU : -1, AU = !1))
                      }
                    }
                  }
                }))
              })), {
                root: gU,
                align: pU
              }
            }(UU, FU, aU, (uU => ("u" === pU ? UU.predecessors(uU) : UU.successors(uU)) || []), uU),
            NU = NF(UU, FU, nU.root, nU.align, "r" === tU);
          "r" === tU && (NU = Fu(NU, (UU => -UU))), gU[pU + tU] = NU
        }))
      }));
      let pU = function(UU, uU) {
        return Object.values(uU).reduce(((uU, FU) => {
          let tU = Number.NEGATIVE_INFINITY,
            aU = Number.POSITIVE_INFINITY;
          Object.entries(FU).forEach((uU => {
            let [FU, gU] = uU, pU = function(UU, uU) {
              return UU.node(uU).width
            }(UU, FU) / 2;
            tU = Math.max(gU + pU, tU), aU = Math.min(gU - pU, aU)
          }));
          let gU = tU - aU;
          return gU < uU[0] && (uU = [gU, FU]), uU
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(UU, gU);
      return function(UU, uU) {
          let FU = Object.values(uU),
            tU = HU(Math.min, FU),
            aU = HU(Math.max, FU);
          ["u", "d"].forEach((FU => {
            ["l", "r"].forEach((gU => {
              let pU = FU + gU,
                nU = UU[pU];
              if (!nU || nU === uU) return;
              let NU = Object.values(nU),
                dU = tU - HU(Math.min, NU);
              "l" !== gU && (dU = aU - HU(Math.max, NU)), dU && (UU[pU] = Fu(nU, (UU => UU + dU)))
            }))
          }))
        }(gU, pU),
        function(UU) {
          let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            FU = UU.ul;
          return FU ? Fu(FU, ((FU, tU) => {
            var aU, gU;
            if (uU) {
              let FU = uU.toLowerCase(),
                aU = UU[FU];
              if (aU && void 0 !== aU[tU]) return aU[tU]
            }
            let pU = Object.values(UU).map((UU => {
              let uU = UU[tU];
              return void 0 !== uU ? uU : 0
            })).sort(((UU, uU) => UU - uU));
            return ((null != (aU = pU[1]) ? aU : 0) + (null != (gU = pU[2]) ? gU : 0)) / 2
          })) : {}
        }(gU, UU.graph().align)
    }

    function AF(UU, uU, FU) {
      var tU;
      if (!FU) return !1;
      let aU = null == (tU = uU.node(UU)) ? void 0 : tU.edgeObj;
      if (!aU || uU.node(UU).edgeLabel.reversed) return !1;
      let gU = FU.indexOf(null == aU ? void 0 : aU.v),
        pU = FU.indexOf(null == aU ? void 0 : aU.w);
      return -1 !== gU && -1 !== pU && gU === (pU + 1) % FU.length || gU === (pU - 1) % FU.length
    }

    function oF(UU, uU) {
      (function(UU) {
        let uU = lU(UU),
          FU = UU.graph(),
          tU = FU.ranksep,
          aU = FU.rankalign,
          gU = 0;
        uU.forEach((uU => {
          let FU = uU.reduce(((uU, FU) => {
            var tU;
            let aU = null != (tU = UU.node(FU).height) ? tU : 0;
            return uU > aU ? uU : aU
          }), 0);
          uU.forEach((uU => {
            let tU = UU.node(uU);
            tU.y = "top" === aU ? gU + tU.height / 2 : "bottom" === aU ? gU + FU - tU.height / 2 : gU + FU / 2
          })), gU += FU + tU
        }))
      })(UU = RU(UU)), Object.entries(dF(UU, uU)).forEach((uU => {
        let [FU, tU] = uU;
        return UU.node(FU).x = tU
      }))
    }
    var WF = new WeakMap;

    function KF(UU) {
      return LF(UU, YU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), UU
    }

    function xF(UU, uU, FU) {
      let tU = uU;
      for (; void 0 !== tU;) {
        let uU = UU.parent(tU);
        if (uU === FU) return tU;
        tU = uU
      }
    }

    function LF(UU, uU, FU) {
      var tU;
      let aU = UU.nodes().filter((uU => UU.children(uU).length)),
        gU = {};
      aU.forEach((tU => {
        let aU = UU.node(tU);
        if (aU && aU.rankdir) {
          let pU = new MU({
            multigraph: !0,
            compound: !0
          });
          pU.setGraph({
            rankdir: aU.rankdir
          });
          let nU = UU.children(tU);
          nU.forEach((uU => {
            let FU = {
              ...UU.node(uU)
            };
            pU.setNode(uU, FU);
            let aU = UU.parent(uU);
            aU && aU !== tU && nU.includes(aU) && pU.setParent(uU, aU)
          }));
          let NU = new Set;
          UU.edges().forEach((uU => {
            let FU = xF(UU, uU.v, tU),
              aU = xF(UU, uU.w, tU);
            if (FU && aU && FU !== aU) {
              let tU = `${FU}\0${aU}`;
              NU.has(tU) || (NU.add(tU), pU.setEdge(FU, aU, {
                ...UU.edge(uU)
              }))
            }
          })), LF(pU, uU, FU);
          let dU = EF(pU);
          eF(dU, uU, FU, null), bF(pU, dU);
          let AU = 1 / 0,
            oU = 1 / 0,
            WU = -1 / 0,
            KU = -1 / 0;
          pU.nodes().forEach((UU => {
            if (UU === tU) return;
            let uU = pU.node(UU);
            uU && "number" == typeof uU.x && "number" == typeof uU.y && "number" == typeof uU.width && "number" == typeof uU.height && (AU = Math.min(AU, uU.x - uU.width / 2), WU = Math.max(WU, uU.x + uU.width / 2), oU = Math.min(oU, uU.y - uU.height / 2), KU = Math.max(KU, uU.y + uU.height / 2))
          })), (!isFinite(AU) || !isFinite(oU) || !isFinite(WU) || !isFinite(KU)) && (AU = oU = 0, WU = KU = 0);
          let xU = WU - AU,
            LU = KU - oU;
          gU[tU] = {
            minX: AU,
            gF: oU,
            maxX: WU,
            pF: KU,
            width: xU,
            height: LU,
            offsetX: AU,
            offsetY: oU
          }, aU._dagreClusterSubgraph = pU
        }
      }));
      let pU = [],
        nU = new Map;
      aU.forEach((uU => {
        let FU = UU.node(uU);
        FU && FU.rankdir && gU[uU] && nU.set(uU, (UU.children(uU) || []).filter((UU => UU !== uU)))
      }));
      let NU = new Set([...nU.values()].flat()),
        dU = new Map;
      nU.forEach(((uU, FU) => {
        NU.has(FU) || dU.set(FU, (uU => {
          let FU = [],
            tU = (UU.children(uU) || []).filter((UU => UU !== uU));
          for (; tU.length > 0;) {
            let uU = tU.shift();
            FU.push(uU), (UU.children(uU) || []).filter((UU => UU !== uU)).forEach((UU => tU.push(UU)))
          }
          return FU
        })(FU))
      }));
      let AU = new Set([...dU.values()].flat()),
        oU = UU => {
          for (let [uU, FU] of dU)
            if (FU.includes(UU)) return uU;
          return UU
        },
        WU = [];
      UU.edges().forEach((uU => {
        (AU.has(uU.v) || AU.has(uU.w)) && WU.push({
          edge: uU,
          label: UU.edge(uU)
        })
      }));
      let KU = new Map;
      AU.forEach((uU => {
        let FU = UU.parent(uU);
        KU.set(uU, "string" == typeof FU ? FU : void 0)
      })), dU.forEach(((uU, FU) => {
        let tU = UU.node(FU),
          aU = [];
        uU.forEach((uU => {
          let FU = UU.node(uU);
          FU && (aU.push({
            id: uU,
            node: FU,
            parent: KU.get(uU)
          }), UU.removeNode(uU))
        }));
        let nU = WU.filter((UU => {
            let {
              edge: FU
            } = UU;
            return uU.includes(FU.v) || uU.includes(FU.w)
          })),
          NU = gU[FU];
        tU && (pU.push({
          clusterId: FU,
          subgraph: tU._dagreClusterSubgraph,
          bounds: NU,
          children: uU,
          removedNodes: aU,
          removedEdges: nU
        }), tU.width = NU.width, tU.height = NU.height)
      }));
      let xU = new Set;
      WU.forEach((uU => {
        let {
          edge: FU,
          label: tU
        } = uU, aU = oU(FU.v), gU = oU(FU.w);
        if (aU !== gU && UU.hasNode(aU) && UU.hasNode(gU)) {
          let uU = `${aU}\0${gU}`;
          xU.has(uU) || (xU.add(uU), UU.setEdge(aU, gU, {
            ...tU,
            width: 0,
            height: 0
          }))
        }
      }));
      let LU = EF(UU),
        eU = eF(LU, uU, FU, null != (tU = WF.get(UU)) ? tU : null);
      WF.set(UU, eU), bF(UU, LU), xU.forEach((uU => {
        let FU = uU.indexOf("\0"),
          tU = uU.slice(0, FU),
          aU = uU.slice(FU + 1);
        UU.hasEdge(tU, aU) && UU.removeEdge(tU, aU)
      })), pU.forEach((uU => {
        let {
          clusterId: FU,
          subgraph: tU,
          bounds: aU,
          removedNodes: gU,
          removedEdges: pU
        } = uU;
        var nU, NU;
        let dU = UU.node(FU),
          AU = null != (nU = null == dU ? void 0 : dU.x) ? nU : 0,
          oU = null != (NU = null == dU ? void 0 : dU.y) ? NU : 0,
          WU = (aU.minX + aU.maxX) / 2,
          KU = (aU.gF + aU.pF) / 2;
        gU.forEach((uU => {
          let {
            id: FU,
            node: tU,
            parent: aU
          } = uU;
          UU.setNode(FU, tU), void 0 !== aU && UU.setParent(FU, aU)
        })), pU.forEach((uU => {
          let {
            edge: FU,
            label: tU
          } = uU;
          UU.setEdge(FU, tU)
        })), tU.nodes().forEach((uU => {
          if (uU === FU) return;
          let aU = tU.node(uU),
            gU = UU.node(uU);
          gU && aU && "number" == typeof aU.x && "number" == typeof aU.y && (gU.x = AU + (aU.x - WU), gU.y = oU + (aU.y - KU))
        })), delete dU._dagreClusterSubgraph
      })), aU.forEach((uU => {
        var FU, tU;
        let aU = UU.node(uU),
          pU = gU[uU];
        if (aU && aU.rankdir && aU._dagreClusterSubgraph && pU) {
          let gU = aU._dagreClusterSubgraph,
            nU = null != (FU = aU.x) ? FU : 0,
            NU = null != (tU = aU.y) ? tU : 0,
            dU = (pU.minX + pU.maxX) / 2,
            AU = (pU.gF + pU.pF) / 2;
          gU.nodes().forEach((FU => {
            if (FU === uU) return;
            let tU = gU.node(FU),
              aU = UU.node(FU);
            if (aU && tU && "number" == typeof tU.x && "number" == typeof tU.y) {
              let UU = tU.x - dU,
                uU = tU.y - AU;
              aU.x = nU + UU, aU.y = NU + uU
            }
          })), delete aU._dagreClusterSubgraph
        }
      }))
    }

    function eF(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var aU, gU;
      let pU = !1 !== (null == FU ? void 0 : FU.useDynamic),
        nU = pU && null != (aU = null == tU ? void 0 : tU.graph) ? aU : null,
        NU = pU && null != (gU = null == tU ? void 0 : tU.rawNodes) ? gU : null;
      uU("    makeSpaceForEdgeLabels", (() => function(UU) {
        let uU = UU.graph();
        uU.ranksep /= 2, UU.edges().forEach((FU => {
          var tU;
          let aU = UU.edge(FU);
          aU.minlen *= 2, "c" !== (null != (tU = aU.labelpos) ? tU : "r").toLowerCase() && ("TB" === uU.rankdir || "BT" === uU.rankdir ? aU.width += aU.labeloffset : aU.height += aU.labeloffset)
        }))
      }(UU))), uU("    removeSelfEdges", (() => function(UU) {
        UU.edges().forEach((uU => {
          if (uU.v === uU.w) {
            let FU = UU.node(uU.v);
            FU.selfEdges || (FU.selfEdges = []), FU.selfEdges.push({
              e: uU,
              label: UU.edge(uU)
            }), UU.removeEdge(uU)
          }
        }))
      }(UU))), uU("    acyclic", (() => Ku(UU, nU))), uU("    nestingGraph.run", (() => ku(UU))), uU("    rank", (() => ju(RU(UU)))), uU("    injectEdgeLabelProxies", (() => function(UU) {
        UU.edges().forEach((uU => {
          let FU = UU.edge(uU);
          if (FU.width && FU.height) {
            let FU = UU.node(uU.v),
              tU = {
                rank: (UU.node(uU.w).rank - FU.rank) / 2 + FU.rank,
                e: uU
              };
            XU(UU, "edge-proxy", tU, "_ep")
          }
        }))
      }(UU))), uU("    removeEmptyRanks", (() => function(UU) {
        let uU = UU.nodes().map((uU => UU.node(uU).rank)).filter((UU => void 0 !== UU)),
          FU = HU(Math.min, uU),
          tU = [];
        UU.nodes().forEach((uU => {
          let aU = UU.node(uU).rank - FU;
          tU[aU] || (tU[aU] = []), tU[aU].push(uU)
        }));
        let aU = 0,
          gU = UU.graph().nodeRankFactor;
        Array.from(tU).forEach(((uU, FU) => {
          void 0 === uU && FU % gU !== 0 ? --aU : void 0 !== uU && aU && uU.forEach((uU => UU.node(uU).rank += aU))
        }))
      }(UU))), uU("    nestingGraph.cleanup", (() => function(UU) {
        let uU = UU.graph();
        UU.removeNode(uU.nestingRoot), delete uU.nestingRoot, UU.edges().forEach((uU => {
          UU.edge(uU).nestingEdge && UU.removeEdge(uU)
        }))
      }(UU))), uU("    normalizeRanks", (() => function(UU) {
        let uU = UU.nodes().map((uU => {
            let FU = UU.node(uU).rank;
            return void 0 === FU ? Number.MAX_VALUE : FU
          })),
          FU = HU(Math.min, uU);
        UU.nodes().forEach((uU => {
          let tU = UU.node(uU);
          Object.hasOwn(tU, "rank") && (tU.rank -= FU)
        }))
      }(UU))), uU("    assignRankMinMax", (() => function(UU) {
        let uU = 0;
        UU.nodes().forEach((FU => {
          let tU = UU.node(FU);
          tU.borderTop && (tU.minRank = UU.node(tU.borderTop).rank, tU.maxRank = UU.node(tU.borderBottom).rank, uU = Math.max(uU, tU.maxRank))
        })), UU.graph().maxRank = uU
      }(UU))), uU("    removeEdgeLabelProxies", (() => function(UU) {
        UU.nodes().forEach((uU => {
          let FU = UU.node(uU);
          if ("edge-proxy" === FU.dummy) {
            let tU = FU;
            UU.edge(tU.e).labelRank = FU.rank, UU.removeNode(uU)
          }
        }))
      }(UU))), uU("    normalize.run", (() => xu(UU))), uU("    parentDummyChains", (() => Iu(UU))), uU("    addBorderSegments", (() => Mu(UU))), uU("    order", (() => FF(UU, FU, NU))), uU("    insertSelfEdges", (() => function(UU) {
        lU(UU).forEach((uU => {
          let FU = 0;
          uU.forEach(((uU, tU) => {
            let aU = UU.node(uU);
            "number" != typeof aU.rank && (aU.rank = 0), aU.order = tU + FU, (aU.selfEdges || []).forEach((uU => {
              XU(UU, "selfedge", {
                width: uU.label.width,
                height: uU.label.height,
                rank: aU.rank,
                order: tU + ++FU,
                e: uU.e,
                edgeLabel: uU.label
              }, "_se"), (!Array.isArray(uU.label.points) || 7 !== uU.label.points.length) && (uU.label.points = [{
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
            })), delete aU.selfEdges
          }))
        }))
      }(UU))), uU("    adjustCoordinateSystem", (() => function(UU) {
        var uU;
        let FU = null == (uU = UU.graph().rankdir) ? void 0 : uU.toLowerCase();
        ("lr" === FU || "rl" === FU) && fu(UU)
      }(UU))), uU("    position", (() => oF(UU, FU.corePath))), uU("    positionSelfEdges", (() => function(UU) {
        UU.nodes().forEach((uU => {
          let FU = UU.node(uU),
            tU = UU => "number" == typeof UU && isFinite(UU);
          if ("selfedge" === FU.dummy) {
            let aU = FU,
              gU = UU.node(aU.e.v),
              pU = tU(null == gU ? void 0 : gU.x) ? gU.x : 0,
              nU = tU(null == gU ? void 0 : gU.y) ? gU.y : 0,
              NU = tU(null == gU ? void 0 : gU.width) ? gU.width : 0,
              dU = tU(null == gU ? void 0 : gU.height) ? gU.height : 0,
              AU = tU(FU.x) ? FU.x : pU,
              oU = tU(FU.y) ? FU.y : nU,
              WU = NU / 2,
              KU = dU / 2;
            aU.edgeLabel.points = [{
              x: AU + WU,
              y: oU - KU
            }, {
              x: AU + WU,
              y: oU - KU
            }, {
              x: AU,
              y: oU
            }, {
              x: AU - WU,
              y: oU + KU
            }, {
              x: AU - WU,
              y: oU + KU
            }, {
              x: AU,
              y: oU
            }, {
              x: AU,
              y: oU
            }], aU.edgeLabel.x = AU, aU.edgeLabel.y = oU, UU.setEdge(aU.e, aU.edgeLabel), UU.removeNode(uU)
          } else FU && Array.isArray(FU.selfEdges) && FU.selfEdges.forEach((UU => {
            if (!Array.isArray(UU.label.points) || 7 !== UU.label.points.length) {
              let uU = tU(FU.x) ? FU.x : 0,
                aU = tU(FU.y) ? FU.y : 0,
                gU = (tU(FU.width) ? FU.width : 0) / 2,
                pU = (tU(FU.height) ? FU.height : 0) / 2;
              UU.label.points = [{
                x: uU + gU,
                y: aU - pU
              }, {
                x: uU + gU,
                y: aU - pU
              }, {
                x: uU,
                y: aU
              }, {
                x: uU - gU,
                y: aU + pU
              }, {
                x: uU - gU,
                y: aU + pU
              }, {
                x: uU,
                y: aU
              }, {
                x: uU,
                y: aU
              }]
            }
          }))
        }))
      }(UU)));
      let dU = JSON.parse(JSON.stringify(UU._nodes));
      return uU("    removeBorderNodes", (() => function(UU) {
        UU.nodes().forEach((uU => {
          if (UU.children(uU).length) {
            let FU = UU.node(uU),
              tU = UU.node(FU.borderTop),
              aU = UU.node(FU.borderBottom),
              gU = UU.node(FU.borderLeft[FU.borderLeft.length - 1]),
              pU = UU.node(FU.borderRight[FU.borderRight.length - 1]);
            FU.width = Math.abs(pU.x - gU.x), FU.height = Math.abs(aU.y - tU.y), FU.x = gU.x + FU.width / 2, FU.y = tU.y + FU.height / 2
          }
        })), UU.nodes().forEach((uU => {
          "border" === UU.node(uU).dummy && UU.removeNode(uU)
        }))
      }(UU))), uU("    normalize.undo", (() => function(UU) {
        UU.graph().dummyChains.forEach((uU => {
          let FU, tU = UU.node(uU),
            aU = tU.edgeLabel;
          for (UU.setEdge(tU.edgeObj, aU); tU.dummy;) FU = UU.successors(uU)[0], UU.removeNode(uU), aU.points.push({
            x: tU.x,
            y: tU.y
          }), "edge-label" === tU.dummy && (aU.x = tU.x, aU.y = tU.y, aU.width = tU.width, aU.height = tU.height), uU = FU, tU = UU.node(uU)
        }))
      }(UU))), uU("    fixupEdgeLabelCoords", (() => function(UU) {
        UU.edges().forEach((uU => {
          let FU = UU.edge(uU);
          if (Object.hasOwn(FU, "x")) switch (("l" === FU.labelpos || "r" === FU.labelpos) && (FU.width -= FU.labeloffset), FU.labelpos) {
            case "l":
              FU.x -= FU.width / 2 + FU.labeloffset;
              break;
            case "r":
              FU.x += FU.width / 2 + FU.labeloffset
          }
        }))
      }(UU))), uU("    undoCoordinateSystem", (() => Ru(UU))), uU("    translateGraph", (() => function(UU) {
        let uU = Number.POSITIVE_INFINITY,
          FU = 0,
          tU = Number.POSITIVE_INFINITY,
          aU = 0,
          gU = UU.graph(),
          pU = gU.marginx || 0,
          nU = gU.marginy || 0;

        function NU(UU) {
          let gU = UU.x,
            pU = UU.y,
            nU = UU.width,
            NU = UU.height;
          uU = Math.min(uU, gU - nU / 2), FU = Math.max(FU, gU + nU / 2), tU = Math.min(tU, pU - NU / 2), aU = Math.max(aU, pU + NU / 2)
        }
        UU.nodes().forEach((uU => NU(UU.node(uU)))), UU.edges().forEach((uU => {
          let FU = UU.edge(uU);
          Object.hasOwn(FU, "x") && NU(FU)
        })), uU -= pU, tU -= nU, UU.nodes().forEach((FU => {
          let aU = UU.node(FU);
          aU.x -= uU, aU.y -= tU
        })), UU.edges().forEach((FU => {
          let aU = UU.edge(FU);
          aU.points.forEach((UU => {
            UU.x -= uU, UU.y -= tU
          })), Object.hasOwn(aU, "x") && (aU.x -= uU), Object.hasOwn(aU, "y") && (aU.y -= tU)
        })), gU.width = FU - uU + pU, gU.height = aU - tU + nU
      }(UU))), uU("    assignNodeIntersects", (() => function(UU) {
        UU.edges().forEach((uU => {
          if (uU.v === uU.w) return;
          let FU, tU, aU = UU.edge(uU),
            gU = UU.node(uU.v),
            pU = UU.node(uU.w);
          aU.points ? (FU = aU.points[0], tU = aU.points[aU.points.length - 1]) : (aU.points = [], FU = pU, tU = gU), aU.points.unshift(fU(gU, FU)), aU.points.push(fU(pU, tU))
        }))
      }(UU))), uU("    reversePoints", (() => function(UU) {
        UU.edges().forEach((uU => {
          let FU = UU.edge(uU);
          FU.reversed && FU.points.reverse()
        }))
      }(UU))), uU("    acyclic.undo", (() => function(UU) {
        UU.edges().forEach((uU => {
          let FU = UU.edge(uU);
          if (FU.reversed) {
            UU.removeEdge(uU);
            let tU = FU.forwardName;
            delete FU.reversed, delete FU.forwardName, UU.setEdge(uU.w, uU.v, FU, tU)
          }
        }))
      }(UU))), {
        graph: UU,
        rawNodes: dU
      }
    }

    function bF(UU, uU) {
      UU.nodes().forEach((FU => {
        let tU = UU.node(FU),
          aU = uU.node(FU);
        tU && (tU.x = aU.x, tU.y = aU.y, tU.order = aU.order, tU.rank = aU.rank, uU.children(FU).length && (tU.width = aU.width, tU.height = aU.height))
      })), UU.edges().forEach((FU => {
        let tU = UU.edge(FU),
          aU = uU.edge(FU);
        tU.points = aU.points, Object.hasOwn(aU, "x") && (tU.x = aU.x, tU.y = aU.y)
      })), UU.graph().width = uU.graph().width, UU.graph().height = uU.graph().height
    }
    var qF = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      CF = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      vF = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      iF = ["width", "height", "rank"],
      sF = {
        width: 0,
        height: 0
      },
      GF = ["minlen", "weight", "width", "height", "labeloffset"],
      PF = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      hF = ["labelpos"];

    function EF(UU) {
      let uU = new MU({
          multigraph: !0,
          compound: !0
        }),
        FU = cF(UU.graph());
      return uU.setGraph(Object.assign({}, CF, yF(FU, qF), uu(FU, vF))), UU.nodes().forEach((FU => {
        let tU = yF(cF(UU.node(FU)), iF);
        Object.keys(sF).forEach((UU => {
          void 0 === tU[UU] && (tU[UU] = sF[UU])
        })), uU.setNode(FU, tU);
        let aU = UU.parent(FU);
        void 0 !== aU && uU.setParent(FU, aU)
      })), UU.edges().forEach((FU => {
        let tU = cF(UU.edge(FU));
        uU.setEdge(FU, Object.assign({}, PF, yF(tU, GF), uu(tU, hF)))
      })), uU
    }

    function yF(UU, uU) {
      return Fu(uu(UU, uU), Number)
    }

    function cF(UU) {
      let uU = {};
      return UU && Object.entries(UU).forEach((UU => {
        let [FU, tU] = UU;
        "string" == typeof FU && (FU = FU.toLowerCase()), uU[FU] = tU
      })), uU
    }

    function zF(UU) {
      let uU = lU(UU),
        FU = new MU({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return UU.nodes().forEach((uU => {
        FU.setNode(uU, {
          label: uU
        }), FU.setParent(uU, "layer" + UU.node(uU).rank)
      })), UU.edges().forEach((UU => FU.setEdge(UU.v, UU.w, {}, UU.name))), uU.forEach(((UU, uU) => {
        let tU = "layer" + uU;
        FU.setNode(tU, {
          rank: "same"
        }), UU.reduce(((UU, uU) => (FU.setEdge(UU, uU, {
          style: "invis"
        }), uU)))
      })), FU
    }
    var JF = {
        time: wU,
        notime: YU
      },
      SF = {
        graphlib: gU,
        version: gu,
        layout: KF,
        debug: zF,
        util: {
          time: wU,
          notime: YU
        }
      }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);