/*! For license information please see li2brt.152.e13cc3cc.chunk.js.LICENSE.txt */
export const id = 152;
export const ids = [152];
export const modules = {
  8784: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Graph: () => sT,
      debug: () => LN,
      default: () => iN,
      graphlib: () => rT,
      layout: () => BN,
      util: () => EN,
      version: () => rw
    });
    var dT = Object.defineProperty,
      yT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? dT(TT, wT, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: NT
      }) : TT[wT] = NT)(TT, "symbol" != typeof wT ? wT + "" : wT, NT),
      rT = {};
    ((TT, wT) => {
      for (var NT in wT) dT(TT, NT, {
        get: wT[NT],
        enumerable: !0
      })
    })(rT, {
      Graph: () => sT,
      alg: () => ST
    });
    var xT = Object.defineProperty,
      YT = (TT, wT) => {
        for (var NT in wT) xT(TT, NT, {
          get: wT[NT],
          enumerable: !0
        })
      },
      GT = class {
        constructor(TT) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, TT && (this._isDirected = !("directed" in TT) || TT.directed, this._isMultigraph = "multigraph" in TT && TT.multigraph, this._isCompound = "compound" in TT && TT.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(TT) {
          return this._label = TT, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(TT) {
          return this._defaultNodeLabelFn = "function" != typeof TT ? () => TT : TT, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((TT => 0 === Object.keys(this._in[TT]).length))
        }
        sinks() {
          return this.nodes().filter((TT => 0 === Object.keys(this._out[TT]).length))
        }
        setNodes(TT, wT) {
          return TT.forEach((TT => {
            void 0 !== wT ? this.setNode(TT, wT) : this.setNode(TT)
          })), this
        }
        setNode(TT, wT) {
          return TT in this._nodes ? (arguments.length > 1 && (this._nodes[TT] = wT), this) : (this._nodes[TT] = arguments.length > 1 ? wT : this._defaultNodeLabelFn(TT), this._isCompound && (this._parent[TT] = "\0", this._children[TT] = {}, this._children["\0"][TT] = !0), this._in[TT] = {}, this._preds[TT] = {}, this._out[TT] = {}, this._sucs[TT] = {}, ++this._nodeCount, this)
        }
        node(TT) {
          return this._nodes[TT]
        }
        hasNode(TT) {
          return TT in this._nodes
        }
        removeNode(TT) {
          if (TT in this._nodes) {
            let wT = TT => this.removeEdge(this._edgeObjs[TT]);
            delete this._nodes[TT], this._isCompound && (this._removeFromParentsChildList(TT), delete this._parent[TT], this.children(TT).forEach((TT => {
              this.setParent(TT)
            })), delete this._children[TT]), Object.keys(this._in[TT]).forEach(wT), delete this._in[TT], delete this._preds[TT], Object.keys(this._out[TT]).forEach(wT), delete this._out[TT], delete this._sucs[TT], --this._nodeCount
          }
          return this
        }
        setParent(TT, wT) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === wT) wT = "\0";
          else {
            for (let NT = wT += ""; void 0 !== NT; NT = this.parent(NT))
              if (NT === TT) throw new Error("Setting " + wT + " as parent of " + TT + " would create a cycle");
            this.setNode(wT)
          }
          return this.setNode(TT), this._removeFromParentsChildList(TT), this._parent[TT] = wT, this._children[wT][TT] = !0, this
        }
        parent(TT) {
          if (this._isCompound) {
            let wT = this._parent[TT];
            if ("\0" !== wT) return wT
          }
        }
        children() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let wT = this._children[TT];
            if (wT) return Object.keys(wT)
          } else {
            if ("\0" === TT) return this.nodes();
            if (this.hasNode(TT)) return []
          }
          return []
        }
        predecessors(TT) {
          let wT = this._preds[TT];
          if (wT) return Object.keys(wT)
        }
        successors(TT) {
          let wT = this._sucs[TT];
          if (wT) return Object.keys(wT)
        }
        neighbors(TT) {
          let wT = this.predecessors(TT);
          if (wT) {
            let NT = new Set(wT),
              dT = this.successors(TT);
            if (dT)
              for (let TT of dT) NT.add(TT);
            return Array.from(NT.values())
          }
        }
        isLeaf(TT) {
          var wT;
          let NT;
          return NT = this.isDirected() ? this.successors(TT) : this.neighbors(TT), 0 === (null != (wT = null == NT ? void 0 : NT.length) ? wT : 0)
        }
        filterNodes(TT) {
          let wT = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          wT.setGraph(this.graph()), Object.entries(this._nodes).forEach((NT => {
            let [dT, yT] = NT;
            TT(dT) && wT.setNode(dT, yT)
          })), Object.values(this._edgeObjs).forEach((TT => {
            wT.hasNode(TT.v) && wT.hasNode(TT.w) && wT.setEdge(TT, this.edge(TT))
          }));
          let NT = {},
            dT = TT => {
              let yT = this.parent(TT);
              return !yT || wT.hasNode(yT) ? (NT[TT] = yT, yT) : yT in NT ? NT[yT] : dT(yT)
            };
          return this._isCompound && wT.nodes().forEach((TT => wT.setParent(TT, dT(TT)))), wT
        }
        setDefaultEdgeLabel(TT) {
          return this._defaultEdgeLabelFn = "function" != typeof TT ? () => TT : TT, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(TT, wT) {
          return TT.reduce(((TT, NT) => (void 0 !== wT ? this.setEdge(TT, NT, wT) : this.setEdge(TT, NT), NT))), this
        }
        setEdge(TT, wT, NT, dT) {
          let yT, rT, xT, YT, GT = !1;
          "object" == typeof TT && null !== TT && "v" in TT ? (yT = TT.v, rT = TT.w, xT = TT.name, 2 === arguments.length && (YT = wT, GT = !0)) : (yT = TT, rT = wT, xT = dT, arguments.length > 2 && (YT = NT, GT = !0)), yT = "" + yT, rT = "" + rT, void 0 !== xT && (xT = "" + xT);
          let VT = hT(this._isDirected, yT, rT, xT);
          if (VT in this._edgeLabels) return GT && (this._edgeLabels[VT] = YT), this;
          if (void 0 !== xT && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(yT), this.setNode(rT), this._edgeLabels[VT] = GT ? YT : this._defaultEdgeLabelFn(yT, rT, xT);
          let mT = function(TT, wT, NT, dT) {
            let yT = "" + wT,
              rT = "" + NT;
            if (!TT && yT > rT) {
              let TT = yT;
              yT = rT, rT = TT
            }
            let xT = {
              v: yT,
              w: rT
            };
            return dT && (xT.name = dT), xT
          }(this._isDirected, yT, rT, xT);
          return yT = mT.v, rT = mT.w, Object.freeze(mT), this._edgeObjs[VT] = mT, oT(this._preds[rT], yT), oT(this._sucs[yT], rT), this._in[rT][VT] = mT, this._out[yT][VT] = mT, this._edgeCount++, this
        }
        edge(TT, wT, NT) {
          let dT = 1 === arguments.length ? mT(this._isDirected, TT) : hT(this._isDirected, TT, wT, NT);
          return this._edgeLabels[dT]
        }
        edgeAsObj(TT, wT, NT) {
          let dT = 1 === arguments.length ? this.edge(TT) : this.edge(TT, wT, NT);
          return "object" != typeof dT || null === dT ? {
            label: dT
          } : dT
        }
        hasEdge(TT, wT, NT) {
          return (1 === arguments.length ? mT(this._isDirected, TT) : hT(this._isDirected, TT, wT, NT)) in this._edgeLabels
        }
        removeEdge(TT, wT, NT) {
          let dT = 1 === arguments.length ? mT(this._isDirected, TT) : hT(this._isDirected, TT, wT, NT),
            yT = this._edgeObjs[dT];
          if (yT) {
            let TT = yT.v,
              wT = yT.w;
            delete this._edgeLabels[dT], delete this._edgeObjs[dT], VT(this._preds[wT], TT), VT(this._sucs[TT], wT), delete this._in[wT][dT], delete this._out[TT][dT], this._edgeCount--
          }
          return this
        }
        inEdges(TT, wT) {
          return this.isDirected() ? this.filterEdges(this._in[TT], TT, wT) : this.nodeEdges(TT, wT)
        }
        outEdges(TT, wT) {
          return this.isDirected() ? this.filterEdges(this._out[TT], TT, wT) : this.nodeEdges(TT, wT)
        }
        nodeEdges(TT, wT) {
          if (TT in this._nodes) return this.filterEdges({
            ...this._in[TT],
            ...this._out[TT]
          }, TT, wT)
        }
        _removeFromParentsChildList(TT) {
          delete this._children[this._parent[TT]][TT]
        }
        filterEdges(TT, wT, NT) {
          if (!TT) return;
          let dT = Object.values(TT);
          return NT ? dT.filter((TT => TT.v === wT && TT.w === NT || TT.v === NT && TT.w === wT)) : dT
        }
      };

    function oT(TT, wT) {
      TT[wT] ? TT[wT]++ : TT[wT] = 1
    }

    function VT(TT, wT) {
      void 0 !== TT[wT] && !--TT[wT] && delete TT[wT]
    }

    function hT(TT, wT, NT, dT) {
      let yT = "" + wT,
        rT = "" + NT;
      if (!TT && yT > rT) {
        let TT = yT;
        yT = rT, rT = TT
      }
      return yT + "\x01" + rT + "\x01" + (void 0 === dT ? "\0" : dT)
    }

    function mT(TT, wT) {
      return hT(TT, wT.v, wT.w, wT.name)
    }

    function WT(TT) {
      let wT = {
          options: {
            directed: TT.isDirected(),
            multigraph: TT.isMultigraph(),
            compound: TT.isCompound()
          },
          nodes: BT(TT),
          edges: FT(TT)
        },
        NT = TT.graph();
      return void 0 !== NT && (wT.value = structuredClone(NT)), wT
    }

    function BT(TT) {
      return TT.nodes().map((wT => {
        let NT = TT.node(wT),
          dT = TT.parent(wT),
          yT = {
            v: wT
          };
        return void 0 !== NT && (yT.value = NT), void 0 !== dT && (yT.parent = dT), yT
      }))
    }

    function FT(TT) {
      return TT.edges().map((wT => {
        let NT = TT.edge(wT),
          dT = {
            v: wT.v,
            w: wT.w
          };
        return void 0 !== wT.name && (dT.name = wT.name), void 0 !== NT && (dT.value = NT), dT
      }))
    }

    function RT(TT) {
      let wT = new GT(TT.options);
      return void 0 !== TT.value && wT.setGraph(TT.value), TT.nodes.forEach((TT => {
        wT.setNode(TT.v, TT.value), TT.parent && wT.setParent(TT.v, TT.parent)
      })), TT.edges.forEach((TT => {
        wT.setEdge({
          v: TT.v,
          w: TT.w,
          name: TT.name
        }, TT.value)
      })), wT
    }
    YT({}, {
      read: () => RT,
      write: () => WT
    });
    var ST = {};
    YT(ST, {
      CycleException: () => eT,
      bellmanFord: () => DT,
      components: () => MT,
      dijkstra: () => kT,
      dijkstraAll: () => XT,
      findCycles: () => lT,
      floydWarshall: () => gT,
      isAcyclic: () => ET,
      postorder: () => jT,
      preorder: () => PT,
      prim: () => qT,
      shortestPaths: () => zT,
      tarjan: () => UT,
      topsort: () => LT
    });
    var AT = () => 1;

    function DT(TT, wT, NT, dT) {
      return function(TT, wT, NT, dT) {
        let yT, rT = {},
          xT = 0,
          YT = TT.nodes(),
          GT = function(TT) {
            let wT = rT[TT.v],
              dT = rT[TT.w];
            if (!wT || !dT) return;
            let xT = NT(TT);
            wT.distance + xT < dT.distance && (rT[TT.w] = {
              distance: wT.distance + xT,
              predecessor: TT.v
            }, yT = !0)
          },
          oT = function() {
            YT.forEach((function(TT) {
              dT(TT).forEach((function(wT) {
                let NT = wT.v === TT ? wT.v : wT.w,
                  dT = NT === wT.v ? wT.w : wT.v;
                GT({
                  v: NT,
                  w: dT
                })
              }))
            }))
          };
        YT.forEach((function(TT) {
          let NT = TT === wT ? 0 : Number.POSITIVE_INFINITY;
          rT[TT] = {
            distance: NT,
            predecessor: ""
          }
        }));
        let VT = YT.length;
        for (let hT = 1; hT < VT && (yT = !1, xT++, oT(), yT); hT++);
        if (xT === VT - 1 && (yT = !1, oT(), yT)) throw new Error("The graph contains a negative weight cycle");
        return rT
      }(TT, String(wT), NT || AT, dT || function(wT) {
        var NT;
        return null != (NT = TT.outEdges(wT)) ? NT : []
      })
    }

    function MT(TT) {
      let wT, NT = {},
        dT = [];

      function yT(dT) {
        var rT, xT;
        dT in NT || (NT[dT] = !0, wT.push(dT), null == (rT = TT.successors(dT)) || rT.forEach(yT), null == (xT = TT.predecessors(dT)) || xT.forEach(yT))
      }
      return TT.nodes().forEach((function(TT) {
        wT = [], yT(TT), wT.length && dT.push(wT)
      })), dT
    }
    var uT = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((TT => TT.key))
        }
        has(TT) {
          return TT in this._keyIndices
        }
        priority(TT) {
          let wT = this._keyIndices[TT];
          if (void 0 !== wT) return this._arr[wT].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(TT, wT) {
          let NT = this._keyIndices,
            dT = String(TT);
          if (!(dT in NT)) {
            let TT = this._arr,
              yT = TT.length;
            return NT[dT] = yT, TT.push({
              key: dT,
              priority: wT
            }), this._decrease(yT), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let TT = this._arr.pop();
          return delete this._keyIndices[TT.key], this._heapify(0), TT.key
        }
        decrease(TT, wT) {
          let NT = this._keyIndices[TT];
          if (void 0 === NT) throw new Error(`Key not found: ${TT}`);
          let dT = this._arr[NT].priority;
          if (wT > dT) throw new Error(`New priority is greater than current priority. Key: ${TT} Old: ${dT} New: ${wT}`);
          this._arr[NT].priority = wT, this._decrease(NT)
        }
        _heapify(TT) {
          let wT = this._arr,
            NT = 2 * TT,
            dT = NT + 1,
            yT = TT;
          NT < wT.length && (yT = wT[NT].priority < wT[yT].priority ? NT : yT, dT < wT.length && (yT = wT[dT].priority < wT[yT].priority ? dT : yT), yT !== TT && (this._swap(TT, yT), this._heapify(yT)))
        }
        _decrease(TT) {
          let wT, NT = this._arr,
            dT = NT[TT].priority;
          for (; 0 !== TT && (wT = TT >> 1, !(NT[wT].priority < dT));) this._swap(TT, wT), TT = wT
        }
        _swap(TT, wT) {
          let NT = this._arr,
            dT = this._keyIndices,
            yT = NT[TT],
            rT = NT[wT];
          NT[TT] = rT, NT[wT] = yT, dT[rT.key] = TT, dT[yT.key] = wT
        }
      },
      fT = () => 1;

    function kT(TT, wT, NT, dT) {
      return function(TT, wT, NT, dT) {
        let yT, rT, xT = {},
          YT = new uT,
          GT = function(TT) {
            let wT = TT.v !== yT ? TT.v : TT.w,
              dT = xT[wT];
            if (!dT) return;
            let GT = NT(TT),
              oT = rT.distance + GT;
            if (GT < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + TT + " Weight: " + GT);
            oT < dT.distance && (dT.distance = oT, dT.predecessor = yT, YT.decrease(wT, oT))
          };
        for (TT.nodes().forEach((function(TT) {
            let NT = TT === wT ? 0 : Number.POSITIVE_INFINITY;
            xT[TT] = {
              distance: NT,
              predecessor: ""
            }, YT.add(TT, NT)
          })); YT.size() > 0;) {
          yT = YT.removeMin();
          let TT = xT[yT];
          if (!TT || TT.distance === Number.POSITIVE_INFINITY) break;
          rT = TT, dT(yT).forEach(GT)
        }
        return xT
      }(TT, String(wT), NT || fT, dT || function(wT) {
        var NT;
        return null != (NT = TT.outEdges(wT)) ? NT : []
      })
    }

    function XT(TT, wT, NT) {
      return TT.nodes().reduce((function(dT, yT) {
        return dT[yT] = kT(TT, yT, wT, NT), dT
      }), {})
    }

    function UT(TT) {
      let wT = 0,
        NT = [],
        dT = {},
        yT = [];

      function rT(xT) {
        var YT;
        let GT = dT[xT] = {
          onStack: !0,
          lowlink: wT,
          index: wT++
        };
        if (NT.push(xT), null == (YT = TT.successors(xT)) || YT.forEach((function(TT) {
            if (TT in dT) {
              let wT = dT[TT];
              null != wT && wT.onStack && (GT.lowlink = Math.min(GT.lowlink, wT.index))
            } else {
              rT(TT);
              let wT = dT[TT];
              wT && (GT.lowlink = Math.min(GT.lowlink, wT.lowlink))
            }
          })), GT.lowlink === GT.index) {
          let TT, wT = [];
          do {
            TT = NT.pop();
            let yT = dT[TT];
            yT && (yT.onStack = !1), wT.push(TT)
          } while (xT !== TT);
          yT.push(wT)
        }
      }
      return TT.nodes().forEach((function(TT) {
        TT in dT || rT(TT)
      })), yT
    }

    function lT(TT) {
      return UT(TT).filter((function(wT) {
        var NT;
        let dT = wT[0];
        return !!dT && (wT.length > 1 || 1 === wT.length && (null != (NT = TT.outEdges(dT, dT)) ? NT : []).length > 0)
      }))
    }
    var bT = () => 1;

    function gT(TT, wT, NT) {
      return function(TT, wT, NT) {
        let dT = {},
          yT = TT.nodes();
        return yT.forEach((function(TT) {
          let rT = {};
          dT[TT] = rT, rT[TT] = {
            distance: 0,
            predecessor: ""
          }, yT.forEach((function(wT) {
            TT !== wT && (rT[wT] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), NT(TT).forEach((function(NT) {
            let dT = NT.v === TT ? NT.w : NT.v,
              yT = wT(NT);
            rT[dT] = {
              distance: yT,
              predecessor: TT
            }
          }))
        })), yT.forEach((function(TT) {
          let wT = dT[TT];
          wT && yT.forEach((function(NT) {
            let rT = dT[NT];
            rT && yT.forEach((function(NT) {
              let dT = rT[TT],
                yT = wT[NT],
                xT = rT[NT];
              if (dT && yT && xT) {
                let TT = dT.distance + yT.distance;
                TT < xT.distance && (xT.distance = TT, xT.predecessor = yT.predecessor)
              }
            }))
          }))
        })), dT
      }(TT, wT || bT, NT || function(wT) {
        var NT;
        return null != (NT = TT.outEdges(wT)) ? NT : []
      })
    }
    var eT = class extends Error {
      constructor(TT) {
        super(TT), this.name = "CycleException"
      }
    };

    function LT(TT) {
      let wT = {},
        NT = {},
        dT = [];
      if (TT.sinks().forEach((function yT(rT) {
          var xT;
          if (rT in NT) throw new eT;
          rT in wT || (NT[rT] = !0, wT[rT] = !0, null == (xT = TT.predecessors(rT)) || xT.forEach(yT), delete NT[rT], dT.push(rT))
        })), Object.keys(wT).length !== TT.nodeCount()) throw new eT;
      return dT
    }

    function ET(TT) {
      try {
        LT(TT)
      } catch (wT) {
        if (wT instanceof eT) return !1;
        throw wT
      }
      return !0
    }

    function iT(TT, wT, NT, dT, yT) {
      Array.isArray(wT) || (wT = [wT]);
      let rT = wT => {
          var NT;
          return null != (NT = TT.isDirected() ? TT.successors(wT) : TT.neighbors(wT)) ? NT : []
        },
        xT = {};
      return wT.forEach((function(wT) {
        if (!TT.hasNode(wT)) throw new Error("Graph does not have node: " + wT);
        yT = cT(TT, wT, "post" === NT, xT, rT, dT, yT)
      })), yT
    }

    function cT(TT, wT, NT, dT, yT, rT, xT) {
      return wT in dT || (dT[wT] = !0, NT || (xT = rT(xT, wT)), yT(wT).forEach((function(wT) {
        xT = cT(TT, wT, NT, dT, yT, rT, xT)
      })), NT && (xT = rT(xT, wT))), xT
    }

    function KT(TT, wT, NT) {
      return iT(TT, wT, NT, (function(TT, wT) {
        return TT.push(wT), TT
      }), [])
    }

    function jT(TT, wT) {
      return KT(TT, wT, "post")
    }

    function PT(TT, wT) {
      return KT(TT, wT, "pre")
    }

    function qT(TT, wT) {
      var NT;
      let dT, yT = new GT,
        rT = {},
        xT = new uT;

      function YT(TT) {
        let NT = TT.v === dT ? TT.w : TT.v,
          yT = xT.priority(NT);
        if (void 0 !== yT) {
          let YT = wT(TT);
          YT < yT && (rT[NT] = dT, xT.decrease(NT, YT))
        }
      }
      if (0 === TT.nodeCount()) return yT;
      TT.nodes().forEach((function(TT) {
        xT.add(TT, Number.POSITIVE_INFINITY), yT.setNode(TT)
      }));
      let oT = TT.nodes()[0];
      void 0 !== oT && xT.decrease(oT, 0);
      let VT = !1;
      for (; xT.size() > 0;) {
        if (dT = xT.removeMin(), dT in rT) yT.setEdge(dT, rT[dT]);
        else {
          if (VT) throw new Error("Input graph is not connected: " + TT);
          VT = !0
        }
        null == (NT = TT.nodeEdges(dT)) || NT.forEach(YT)
      }
      return yT
    }

    function zT(TT, wT, NT, dT) {
      return function(TT, wT, NT, dT) {
        if (void 0 === NT) return kT(TT, wT, NT, dT);
        let yT = !1,
          rT = TT.nodes();
        for (let xT = 0; xT < rT.length; xT++) {
          let YT = rT[xT];
          if (void 0 === YT) continue;
          let GT = dT(YT);
          for (let TT = 0; TT < GT.length; TT++) {
            let wT = GT[TT];
            if (!wT) continue;
            let dT = wT.v === YT ? wT.v : wT.w;
            NT({
              v: dT,
              w: dT === wT.v ? wT.w : wT.v
            }) < 0 && (yT = !0)
          }
          if (yT) return DT(TT, wT, NT, dT)
        }
        return kT(TT, wT, NT, dT)
      }(TT, wT, NT, null != dT ? dT : wT => {
        var NT;
        return null != (NT = TT.outEdges(wT)) ? NT : []
      })
    }
    var sT = GT;

    function aT(TT, wT, NT, dT) {
      let yT = dT;
      for (; TT.hasNode(yT);) yT = HT(dT);
      return NT.dummy = wT, TT.setNode(yT, NT), yT
    }

    function pT(TT) {
      let wT = new sT({
        multigraph: TT.isMultigraph()
      }).setGraph(TT.graph());
      return TT.nodes().forEach((NT => {
        TT.children(NT).length || wT.setNode(NT, TT.node(NT))
      })), TT.edges().forEach((NT => {
        wT.setEdge(NT, TT.edge(NT))
      })), wT
    }

    function nT(TT, wT) {
      let NT, dT, yT = TT.x,
        rT = TT.y,
        xT = wT.x - yT,
        YT = wT.y - rT,
        GT = TT.width / 2,
        oT = TT.height / 2;
      if (!xT && !YT) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(YT) * GT > Math.abs(xT) * oT ? (YT < 0 && (oT = -oT), NT = oT * xT / YT, dT = oT) : (xT < 0 && (GT = -GT), NT = GT, dT = GT * YT / xT), {
        x: yT + NT,
        y: rT + dT
      }
    }

    function vT(TT) {
      let wT = Tw(ZT(TT) + 1).map((() => []));
      return TT.nodes().forEach((NT => {
        let dT = TT.node(NT),
          yT = dT.rank;
        void 0 !== yT && (wT[yT] || (wT[yT] = []), wT[yT][dT.order] = NT)
      })), wT
    }

    function JT(TT, wT, NT, dT) {
      let yT = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (yT.rank = NT, yT.order = dT), aT(TT, "border", yT, wT)
    }
    var OT = 65535;

    function CT(TT, wT) {
      if (wT.length > OT) {
        let NT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OT,
            NT = [];
          for (let dT = 0; dT < TT.length; dT += wT) {
            let yT = TT.slice(dT, dT + wT);
            NT.push(yT)
          }
          return NT
        }(wT);
        return TT(...NT.map((wT => TT(...wT))))
      }
      return TT(...wT)
    }

    function ZT(TT) {
      let wT = TT.nodes().map((wT => {
        let NT = TT.node(wT).rank;
        return void 0 === NT ? Number.MIN_VALUE : NT
      }));
      return CT(Math.max, wT)
    }

    function IT(TT, wT) {
      let NT = Date.now();
      try {
        return wT()
      } finally {
        console.log(TT + " time: " + (Date.now() - NT) + "ms")
      }
    }

    function tT(TT, wT) {
      return wT()
    }
    var QT = 0;

    function HT(TT) {
      return TT + "" + ++QT
    }

    function Tw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == wT && (wT = TT, TT = 0);
      let dT = TT => TT < wT;
      NT < 0 && (dT = TT => wT < TT);
      let yT = [];
      for (let rT = TT; dT(rT); rT += NT) yT.push(rT);
      return yT
    }

    function ww(TT, wT) {
      let NT = {};
      for (let dT of wT) void 0 !== TT[dT] && (NT[dT] = TT[dT]);
      return NT
    }

    function Nw(TT, wT) {
      let NT;
      return NT = "string" == typeof wT ? TT => TT[wT] : wT, Object.entries(TT).reduce(((TT, wT) => {
        let [dT, yT] = wT;
        return TT[dT] = NT(yT, dT), TT
      }), {})
    }
    var dw = "\0";

    function yw(TT, wT, NT) {
      var dT, yT, rT, xT, YT, GT;
      if (!(TT && wT && NT && "edge" === wT.dummy && "edge" === NT.dummy && wT.edgeObj && NT.edgeObj && TT[wT.edgeObj.v] && TT[NT.edgeObj.v] && TT[wT.edgeObj.w] && TT[NT.edgeObj.w])) return 0;
      let oT = !0;
      wT.edgeObj.w === NT.edgeObj.w && (oT = !1);
      let VT = oT ? null != (yT = null == (dT = TT[wT.edgeObj.v]) ? void 0 : dT.rank) ? yT : NaN : null != (xT = null == (rT = TT[wT.edgeObj.w]) ? void 0 : rT.rank) ? xT : NaN,
        hT = Object.entries(TT).find((TT => {
          var NT, dT;
          return (null == (NT = TT[1].edgeObj) ? void 0 : NT.v) === wT.edgeObj.v && (null == (dT = TT[1].edgeObj) ? void 0 : dT.w) === wT.edgeObj.w && TT[1].rank === VT
        })),
        mT = Object.entries(TT).find((TT => {
          var wT, dT;
          return (null == (wT = TT[1].edgeObj) ? void 0 : wT.v) === NT.edgeObj.v && (null == (dT = TT[1].edgeObj) ? void 0 : dT.w) === NT.edgeObj.w && TT[1].rank === VT
        }));
      if (!hT || !mT) return 0;
      let WT = null != (YT = hT[1].order) ? YT : NaN,
        BT = null != (GT = mT[1].order) ? GT : NaN;
      return isNaN(WT - BT) ? 0 : WT - BT
    }
    var rw = "3.1.1";

    function xw(TT) {
      TT._prev._next = TT._next, TT._next._prev = TT._prev, delete TT._next, delete TT._prev
    }

    function Yw(TT, wT) {
      if ("_next" !== TT && "_prev" !== TT) return wT
    }
    var Gw = class {
        constructor() {
          yT(this, "_sentinel");
          let TT = {};
          TT._next = TT._prev = TT, this._sentinel = TT
        }
        dequeue() {
          let TT = this._sentinel,
            wT = TT._prev;
          if (wT !== TT) return xw(wT), wT
        }
        enqueue(TT) {
          let wT = this._sentinel;
          TT._prev && TT._next && xw(TT), TT._next = wT._next, wT._next._prev = TT, wT._next = TT, TT._prev = wT
        }
        toString() {
          let TT = [],
            wT = this._sentinel,
            NT = wT._prev;
          for (; NT !== wT;) TT.push(JSON.stringify(NT, Yw)), NT = NT._prev;
          return "[" + TT.join(", ") + "]"
        }
      },
      ow = () => 1;

    function Vw(TT, wT) {
      if (TT.nodeCount() <= 1) return [];
      let NT = function(TT, wT) {
        let NT = new sT,
          dT = 0,
          yT = 0;
        TT.nodes().forEach((TT => {
          NT.setNode(TT, {
            v: TT,
            in: 0,
            out: 0
          })
        })), TT.edges().forEach((TT => {
          let rT = NT.edge(TT.v, TT.w) || 0,
            xT = wT(TT),
            YT = rT + xT;
          NT.setEdge(TT.v, TT.w, YT);
          let GT = NT.node(TT.v),
            oT = NT.node(TT.w);
          yT = Math.max(yT, GT.out += xT), dT = Math.max(dT, oT.in += xT)
        }));
        let rT = function(TT) {
            let wT = [];
            for (let NT = 0; NT < TT; NT++) wT.push(NT);
            return wT
          }(yT + dT + 3).map((() => new Gw)),
          xT = dT + 1;
        return NT.nodes().forEach((TT => {
          mw(rT, xT, NT.node(TT))
        })), {
          graph: NT,
          buckets: rT,
          zeroIdx: xT
        }
      }(TT, wT || ow);
      return function(TT, wT, NT) {
        var dT;
        let yT, rT = [],
          xT = wT[wT.length - 1],
          YT = wT[0];
        for (; TT.nodeCount();) {
          for (; yT = YT.dequeue();) hw(TT, wT, NT, yT);
          for (; yT = xT.dequeue();) hw(TT, wT, NT, yT);
          if (TT.nodeCount())
            for (let xT = wT.length - 2; xT > 0; --xT)
              if (yT = null == (dT = wT[xT]) ? void 0 : dT.dequeue(), yT) {
                rT = rT.concat(hw(TT, wT, NT, yT, !0) || []);
                break
              }
        }
        return rT
      }(NT.graph, NT.buckets, NT.zeroIdx).flatMap((wT => TT.outEdges(wT.v, wT.w) || []))
    }

    function hw(TT, wT, NT, dT, yT) {
      let rT = [],
        xT = yT ? rT : void 0;
      return (TT.inEdges(dT.v) || []).forEach((dT => {
        let xT = TT.edge(dT),
          YT = TT.node(dT.v);
        yT && rT.push({
          v: dT.v,
          w: dT.w
        }), YT.out -= xT, mw(wT, NT, YT)
      })), (TT.outEdges(dT.v) || []).forEach((dT => {
        let yT = TT.edge(dT),
          rT = dT.w,
          xT = TT.node(rT);
        xT.in -= yT, mw(wT, NT, xT)
      })), TT.removeNode(dT.v), xT
    }

    function mw(TT, wT, NT) {
      var dT, yT, rT;
      NT.out ? NT.in ? null == (rT = TT[NT.out - NT.in + wT]) || rT.enqueue(NT) : null == (yT = TT[TT.length - 1]) || yT.enqueue(NT) : null == (dT = TT[0]) || dT.enqueue(NT)
    }

    function Ww(TT, wT) {
      var NT;
      ("greedy" === TT.graph().acyclicer ? Vw(TT, (NT = TT, TT => NT.edge(TT).weight)) : function(TT, wT) {
        let NT = [],
          dT = {},
          yT = {};

        function rT(wT) {
          Object.hasOwn(yT, wT) || (yT[wT] = !0, dT[wT] = !0, TT.outEdges(wT).forEach((TT => {
            Object.hasOwn(dT, TT.w) ? NT.push(TT) : rT(TT.w)
          })), delete dT[wT])
        }

        function xT(rT) {
          var YT;
          Object.hasOwn(yT, rT) || (yT[rT] = !0, dT[rT] = !0, null == (YT = TT.outEdges(rT)) || YT.forEach((yT => {
            var YT, GT;
            Object.hasOwn(dT, yT.w) || (null == (YT = wT.node(rT)) ? void 0 : YT.rank) > (null == (GT = wT.node(yT.w)) ? void 0 : GT.rank) && function(TT, wT, NT) {
              let dT = new Set;

              function yT(wT) {
                var rT;
                if (TT.sources().includes(wT)) return !0;
                dT.add(wT);
                for (let xT of null != (rT = TT.inEdges(wT)) ? rT : [])
                  if ((xT.v !== NT.v || xT.w !== NT.w) && !dT.has(xT.v) && yT(xT.v)) return !0;
                return !1
              }
              return yT(wT)
            }(TT, yT.w, yT) ? NT.push(yT) : xT(yT.w)
          })), delete dT[rT])
        }
        let YT = rT;
        return wT && "function" == typeof wT.node && (YT = xT), TT.sources().forEach(YT), TT.nodes().forEach(YT), NT
      }(TT, null != wT ? wT : null)).forEach((wT => {
        let NT = TT.edge(wT);
        TT.removeEdge(wT), NT.forwardName = wT.name, NT.reversed = !0, TT.setEdge(wT.w, wT.v, NT, HT("rev"))
      }))
    }

    function Bw(TT) {
      TT.graph().dummyChains = [], TT.edges().forEach((wT => function(TT, wT) {
        let NT, dT, yT, rT = wT.v,
          xT = TT.node(rT).rank,
          YT = wT.w,
          GT = TT.node(YT).rank,
          oT = wT.name,
          VT = TT.edge(wT),
          hT = VT.labelRank;
        if (GT === xT + 1) return;
        for (TT.removeEdge(wT), yT = 0, ++xT; xT < GT; ++yT, ++xT) VT.points = [], dT = {
          width: 0,
          height: 0,
          edgeLabel: VT,
          edgeObj: wT,
          rank: xT
        }, NT = aT(TT, "edge", dT, "_d"), xT === hT && (dT.width = VT.width, dT.height = VT.height, dT.dummy = "edge-label", dT.labelpos = VT.labelpos), TT.setEdge(rT, NT, {
          weight: VT.weight
        }, oT), 0 === yT && TT.graph().dummyChains.push(NT), rT = NT;
        TT.setEdge(rT, YT, {
          weight: VT.weight
        }, oT)
      }(TT, wT)))
    }

    function Fw(TT) {
      let wT = {};
      TT.sources().forEach((function NT(dT) {
        let yT = TT.node(dT);
        if (Object.hasOwn(wT, dT)) return yT.rank;
        wT[dT] = !0;
        let rT = TT.outEdges(dT),
          xT = rT ? rT.map((wT => null == wT ? Number.POSITIVE_INFINITY : NT(wT.w) - TT.edge(wT).minlen)) : [],
          YT = CT(Math.min, xT);
        return YT === Number.POSITIVE_INFINITY && (YT = 0), yT.rank = YT
      }))
    }

    function Rw(TT, wT) {
      return TT.node(wT.w).rank - TT.node(wT.v).rank - TT.edge(wT).minlen
    }
    var Sw = function(TT) {
      let wT = new sT({
          directed: !1
        }),
        NT = TT.nodes();
      if (0 === NT.length) throw new Error("Graph must have at least one node");
      let dT, yT, rT = NT[0],
        xT = TT.nodeCount();
      for (wT.setNode(rT, {}); Aw(wT, TT) < xT && (dT = Dw(wT, TT), dT);) yT = wT.hasNode(dT.v) ? Rw(TT, dT) : -Rw(TT, dT), Mw(wT, TT, yT);
      return wT
    };

    function Aw(TT, wT) {
      return TT.nodes().forEach((function NT(dT) {
        let yT = wT.nodeEdges(dT);
        yT && yT.forEach((yT => {
          let rT = yT.v,
            xT = dT === rT ? yT.w : rT;
          !TT.hasNode(xT) && !Rw(wT, yT) && (TT.setNode(xT, {}), TT.setEdge(dT, xT, {}), NT(xT))
        }))
      })), TT.nodeCount()
    }

    function Dw(TT, wT) {
      return wT.edges().reduce(((NT, dT) => {
        let yT = Number.POSITIVE_INFINITY;
        return TT.hasNode(dT.v) !== TT.hasNode(dT.w) && (yT = Rw(wT, dT)), yT < NT[0] ? [yT, dT] : NT
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Mw(TT, wT, NT) {
      TT.nodes().forEach((TT => wT.node(TT).rank += NT))
    }
    var {
      preorder: uw,
      postorder: fw
    } = ST, kw = Xw;

    function Xw(TT) {
      TT = function(TT) {
        let wT = (new sT).setGraph(TT.graph());
        return TT.nodes().forEach((NT => wT.setNode(NT, TT.node(NT)))), TT.edges().forEach((NT => {
          let dT = wT.edge(NT.v, NT.w) || {
              weight: 0,
              minlen: 1
            },
            yT = TT.edge(NT);
          wT.setEdge(NT.v, NT.w, {
            weight: dT.weight + yT.weight,
            minlen: Math.max(dT.minlen, yT.minlen)
          })
        })), wT
      }(TT), Fw(TT);
      let wT, NT, dT = Sw(TT);
      for (bw(dT), Uw(dT, TT); wT = ew(dT);) NT = Lw(dT, TT, wT), Ew(dT, TT, wT, NT)
    }

    function Uw(TT, wT) {
      let NT = fw(TT, TT.nodes());
      NT = NT.slice(0, NT.length - 1), NT.forEach((NT => function(TT, wT, NT) {
        let dT = TT.node(NT).parent,
          yT = TT.edge(NT, dT);
        yT.cutvalue = lw(TT, wT, NT)
      }(TT, wT, NT)))
    }

    function lw(TT, wT, NT) {
      let dT = TT.node(NT).parent,
        yT = !0,
        rT = wT.edge(NT, dT),
        xT = 0;
      rT || (yT = !1, rT = wT.edge(dT, NT)), xT = rT.weight;
      let YT = wT.nodeEdges(NT);
      return YT && YT.forEach((rT => {
        let YT = rT.v === NT,
          GT = YT ? rT.w : rT.v;
        if (GT !== dT) {
          let dT = YT === yT,
            oT = wT.edge(rT).weight;
          if (xT += dT ? oT : -oT, function(TT, wT, NT) {
              return TT.hasEdge(wT, NT)
            }(TT, NT, GT)) {
            let wT = TT.edge(NT, GT).cutvalue;
            xT += dT ? -wT : wT
          }
        }
      })), xT
    }

    function bw(TT, wT) {
      arguments.length < 2 && (wT = TT.nodes()[0]), gw(TT, {}, 1, wT)
    }

    function gw(TT, wT, NT, dT, yT) {
      let rT = NT,
        xT = TT.node(dT);
      wT[dT] = !0;
      let YT = TT.neighbors(dT);
      return YT && YT.forEach((yT => {
        Object.hasOwn(wT, yT) || (NT = gw(TT, wT, NT, yT, dT))
      })), xT.low = rT, xT.lim = NT++, yT ? xT.parent = yT : delete xT.parent, NT
    }

    function ew(TT) {
      return TT.edges().find((wT => TT.edge(wT).cutvalue < 0))
    }

    function Lw(TT, wT, NT) {
      let dT = NT.v,
        yT = NT.w;
      wT.hasEdge(dT, yT) || (dT = NT.w, yT = NT.v);
      let rT = TT.node(dT),
        xT = TT.node(yT),
        YT = rT,
        GT = !1;
      return rT.lim > xT.lim && (YT = xT, GT = !0), wT.edges().filter((wT => GT === iw(TT, TT.node(wT.v), YT) && GT !== iw(TT, TT.node(wT.w), YT))).reduce(((TT, NT) => Rw(wT, NT) < Rw(wT, TT) ? NT : TT))
    }

    function Ew(TT, wT, NT, dT) {
      let yT = NT.v,
        rT = NT.w;
      TT.removeEdge(yT, rT), TT.setEdge(dT.v, dT.w, {}), bw(TT), Uw(TT, wT),
        function(TT, wT) {
          let NT = TT.nodes().find((wT => !TT.node(wT).parent));
          if (!NT) return;
          let dT = uw(TT, [NT]);
          dT = dT.slice(1), dT.forEach((NT => {
            let dT = TT.node(NT).parent,
              yT = wT.edge(NT, dT),
              rT = !1;
            yT || (yT = wT.edge(dT, NT), rT = !0), wT.node(NT).rank = wT.node(dT).rank + (rT ? yT.minlen : -yT.minlen)
          }))
        }(TT, wT)
    }

    function iw(TT, wT, NT) {
      return NT.low <= wT.lim && wT.lim <= NT.lim
    }
    Xw.initLowLimValues = bw, Xw.initCutValues = Uw, Xw.calcCutValue = lw, Xw.leaveEdge = ew, Xw.enterEdge = Lw, Xw.exchangeEdges = Ew;
    var Kw = function(TT) {
      let wT = TT.graph().ranker;
      if ("function" == typeof wT) return wT(TT);
      switch (wT) {
        case "network-simplex":
        default:
          Pw(TT);
          break;
        case "tight-tree":
          ! function(TT) {
            Fw(TT), Sw(TT)
          }(TT);
          break;
        case "longest-path":
          jw(TT);
        case "none":
      }
    };
    var jw = Fw;

    function Pw(TT) {
      kw(TT)
    }
    var qw = function(TT) {
      let wT = function(TT) {
          let wT = {},
            NT = 0;

          function dT(yT) {
            let rT = NT;
            TT.children(yT).forEach(dT), wT[yT] = {
              low: rT,
              lim: NT++
            }
          }
          return TT.children(dw).forEach(dT), wT
        }(TT),
        NT = TT.graph();
      if (!Array.isArray(NT.dummyChains)) return;
      NT.dummyChains.forEach((NT => {
        let dT = TT.node(NT),
          yT = dT.edgeObj,
          rT = function(TT, wT, NT, dT) {
            let yT, rT = [],
              xT = [],
              YT = Math.min(wT[NT].low, wT[dT].low),
              GT = Math.max(wT[NT].lim, wT[dT].lim);
            yT = NT;
            do {
              yT = TT.parent(yT), rT.push(yT)
            } while (yT && (wT[yT].low > YT || GT > wT[yT].lim));
            let oT = yT,
              VT = dT;
            for (;
              (VT = TT.parent(VT)) !== oT;) xT.push(VT);
            return {
              path: rT.concat(xT.reverse()),
              lca: oT
            }
          }(TT, wT, yT.v, yT.w),
          xT = rT.path,
          YT = rT.lca,
          GT = 0,
          oT = xT[GT],
          VT = !0;
        for (; NT !== yT.w;) {
          if (dT = TT.node(NT), VT) {
            for (;
              (oT = xT[GT]) !== YT && TT.node(oT).maxRank < dT.rank;) GT++;
            oT === YT && (VT = !1)
          }
          if (!VT) {
            for (; GT < xT.length - 1 && TT.node(xT[GT + 1]).minRank <= dT.rank;) GT++;
            oT = xT[GT]
          }
          void 0 !== oT && TT.setParent(NT, oT), NT = TT.successors(NT)[0]
        }
      }))
    };

    function zw(TT) {
      let wT = aT(TT, "root", {}, "_root"),
        NT = function(TT) {
          let wT = {};

          function NT(dT, yT) {
            let rT = TT.children(dT);
            rT && rT.length && rT.forEach((TT => NT(TT, yT + 1))), wT[dT] = yT
          }
          return TT.children(dw).forEach((TT => NT(TT, 1))), wT
        }(TT),
        dT = Object.values(NT),
        yT = CT(Math.max, dT) - 1,
        rT = 2 * yT + 1;
      TT.graph().nestingRoot = wT, TT.edges().forEach((wT => TT.edge(wT).minlen *= rT));
      let xT = function(TT) {
        return TT.edges().reduce(((wT, NT) => wT + TT.edge(NT).weight), 0)
      }(TT) + 1;
      TT.children(dw).forEach((dT => {
        sw(TT, wT, rT, xT, yT, NT, dT)
      })), TT.graph().nodeRankFactor = rT
    }

    function sw(TT, wT, NT, dT, yT, rT, xT) {
      var YT;
      let GT = TT.children(xT);
      if (!GT.length) return void(xT !== wT && TT.setEdge(wT, xT, {
        weight: 0,
        minlen: NT
      }));
      let oT = JT(TT, "_bt"),
        VT = JT(TT, "_bb"),
        hT = TT.node(xT);
      TT.setParent(oT, xT), hT.borderTop = oT, TT.setParent(VT, xT), hT.borderBottom = VT, GT.forEach((YT => {
        var GT;
        sw(TT, wT, NT, dT, yT, rT, YT);
        let hT = TT.node(YT),
          mT = hT.borderTop ? hT.borderTop : YT,
          WT = hT.borderBottom ? hT.borderBottom : YT,
          BT = hT.borderTop ? dT : 2 * dT,
          FT = mT !== WT ? 1 : yT - (null != (GT = rT[xT]) ? GT : 0) + 1;
        TT.setEdge(oT, mT, {
          weight: BT,
          minlen: FT,
          nestingEdge: !0
        }), TT.setEdge(WT, VT, {
          weight: BT,
          minlen: FT,
          nestingEdge: !0
        })
      })), TT.parent(xT) || TT.setEdge(wT, oT, {
        weight: 0,
        minlen: yT + (null != (YT = rT[xT]) ? YT : 0)
      })
    }
    var aw = function(TT) {
      TT.children(dw).forEach((function wT(NT) {
        let dT = TT.children(NT),
          yT = TT.node(NT);
        if (dT.length && dT.forEach(wT), yT && Object.hasOwn(yT, "minRank")) {
          yT.borderLeft = [], yT.borderRight = [];
          for (let wT = yT.minRank, dT = yT.maxRank + 1; wT < dT; ++wT) pw(TT, "borderLeft", "_bl", NT, yT, wT), pw(TT, "borderRight", "_br", NT, yT, wT)
        }
      }))
    };

    function pw(TT, wT, NT, dT, yT, rT) {
      let xT = {
          width: 0,
          height: 0,
          rank: rT,
          borderType: wT
        },
        YT = yT[wT][rT - 1],
        GT = aT(TT, "border", xT, NT);
      yT[wT][rT] = GT, TT.setParent(GT, dT), YT && TT.setEdge(YT, GT, {
        weight: 1
      })
    }

    function nw(TT) {
      var wT;
      let NT = null == (wT = TT.graph().rankdir) ? void 0 : wT.toLowerCase();
      ("bt" === NT || "rl" === NT) && function(TT) {
        TT.nodes().forEach((wT => Ow(TT.node(wT)))), TT.edges().forEach((wT => {
          var NT;
          let dT = TT.edge(wT);
          null == (NT = dT.points) || NT.forEach(Ow), Object.hasOwn(dT, "y") && Ow(dT)
        }))
      }(TT), ("lr" === NT || "rl" === NT) && (function(TT) {
        TT.nodes().forEach((wT => Cw(TT.node(wT)))), TT.edges().forEach((wT => {
          var NT;
          let dT = TT.edge(wT);
          null == (NT = dT.points) || NT.forEach(Cw), Object.hasOwn(dT, "x") && Cw(dT)
        }))
      }(TT), vw(TT))
    }

    function vw(TT) {
      TT.nodes().forEach((wT => Jw(TT.node(wT)))), TT.edges().forEach((wT => Jw(TT.edge(wT))))
    }

    function Jw(TT) {
      let wT = TT.width;
      TT.width = TT.height, TT.height = wT
    }

    function Ow(TT) {
      TT.y = -TT.y
    }

    function Cw(TT) {
      let wT = TT.x;
      TT.x = TT.y, TT.y = wT
    }

    function Zw(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        NT = {},
        dT = TT.nodes().filter((wT => !TT.children(wT).length)),
        yT = dT.map((wT => TT.node(wT).rank)),
        rT = Tw(CT(Math.max, yT) + 1).map((() => []));
      return dT.sort(((wT, NT) => TT.node(wT).rank - TT.node(NT).rank)).forEach((function dT(yT) {
        if (NT[yT]) return;
        NT[yT] = !0;
        let xT = TT.node(yT);
        rT[xT.rank].push(yT);
        let YT = TT.successors(yT);
        YT && [...YT].sort(((NT, dT) => function(NT, dT) {
          let yT = TT.node(NT),
            rT = TT.node(dT);
          return yw(wT, yT, rT)
        }(NT, dT))).forEach(dT)
      })), rT
    }

    function Iw(TT, wT) {
      let NT = 0;
      for (let dT = 1; dT < wT.length; ++dT) NT += tw(TT, wT[dT - 1], wT[dT]);
      return NT
    }

    function tw(TT, wT, NT) {
      let dT = function(TT, wT) {
          return TT.reduce(((TT, NT, dT) => (TT[NT] = wT[dT], TT)), {})
        }(NT, NT.map(((TT, wT) => wT))),
        yT = wT.flatMap((wT => {
          let NT = TT.outEdges(wT);
          return NT ? NT.map((wT => ({
            pos: dT[wT.w],
            weight: TT.edge(wT).weight
          }))).sort(((TT, wT) => TT.pos - wT.pos)) : []
        })),
        rT = 1;
      for (; rT < NT.length;) rT <<= 1;
      let xT = 2 * rT - 1;
      rT -= 1;
      let YT = new Array(xT).fill(0),
        GT = 0;
      return yT.forEach((TT => {
        let wT = TT.pos + rT;
        YT[wT] += TT.weight;
        let NT = 0;
        for (; wT > 0;) wT % 2 && (NT += YT[wT + 1]), wT = wT - 1 >> 1, YT[wT] += TT.weight;
        GT += TT.weight * NT
      })), GT
    }

    function Qw(TT, wT) {
      let NT = {};
      return TT.forEach(((TT, wT) => {
          let dT = {
            indegree: 0,
            in: [],
            out: [],
            vs: [TT.v],
            i: wT
          };
          void 0 !== TT.barycenter && (dT.barycenter = TT.barycenter, dT.weight = TT.weight), NT[TT.v] = dT
        })), wT.edges().forEach((TT => {
          let wT = NT[TT.v],
            dT = NT[TT.w];
          void 0 !== wT && void 0 !== dT && (dT.indegree++, wT.out.push(dT))
        })),
        function(TT) {
          let wT = [];

          function NT(TT) {
            return wT => {
              wT.merged || (void 0 === wT.barycenter || void 0 === TT.barycenter || wT.barycenter >= TT.barycenter) && function(TT, wT) {
                let NT = 0,
                  dT = 0;
                TT.weight && (NT += TT.barycenter * TT.weight, dT += TT.weight), wT.weight && (NT += wT.barycenter * wT.weight, dT += wT.weight), TT.vs = wT.vs.concat(TT.vs), TT.barycenter = NT / dT, TT.weight = dT, TT.i = Math.min(wT.i, TT.i), wT.merged = !0
              }(TT, wT)
            }
          }

          function dT(wT) {
            return NT => {
              NT.in.push(wT), 0 === --NT.indegree && TT.push(NT)
            }
          }
          for (; TT.length;) {
            let yT = TT.pop();
            wT.push(yT), yT.in.reverse().forEach(NT(yT)), yT.out.forEach(dT(yT))
          }
          return wT.filter((TT => !TT.merged)).map((TT => ww(TT, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(NT).filter((TT => !TT.indegree)))
    }

    function Hw(TT, wT, NT, dT, yT) {
      let rT = {},
        xT = null,
        YT = null,
        GT = yT;
      "boolean" == typeof wT ? (GT = wT, rT = {}) : wT && (rT = wT, xT = null != NT ? NT : null, YT = null != dT ? dT : null);
      let oT = function(TT, wT) {
          let NT = {
            lhs: [],
            rhs: []
          };
          return TT.forEach((TT => {
            wT(TT) ? NT.lhs.push(TT) : NT.rhs.push(TT)
          })), NT
        }(TT, (TT => Object.hasOwn(TT, "barycenter"))),
        VT = oT.lhs,
        hT = oT.rhs.sort(((TT, wT) => wT.i - TT.i)),
        mT = [],
        WT = 0,
        BT = 0,
        FT = 0;
      VT.sort(function(TT, wT, NT) {
        return (dT, yT) => {
          if (dT.barycenter < yT.barycenter) return -1;
          if (dT.barycenter > yT.barycenter) return 1;
          if (TT && ("string" == typeof dT.vs[0] || "string" == typeof yT.vs[0])) {
            let NT = TT.node(dT.vs[0]),
              rT = TT.node(yT.vs[0]),
              xT = yw(wT, NT, rT);
            if (0 !== xT) return xT
          }
          return NT ? yT.i - dT.i : dT.i - yT.i
        }
      }(YT, xT, !!GT));
      for (let [ST, AT] of Object.entries(rT)) {
        let TT = VT.findIndex((TT => TT.vs[0] === ST));
        VT.splice(TT + 1, 0, AT)
      }
      FT = TN(mT, hT, FT), VT.forEach((TT => {
        FT += TT.vs.length, mT.push(TT.vs), WT += TT.barycenter * TT.weight, BT += TT.weight, FT = TN(mT, hT, FT)
      }));
      let RT = {
        vs: mT.flat(1)
      };
      return BT && (RT.barycenter = WT / BT, RT.weight = BT), RT
    }

    function TN(TT, wT, NT) {
      let dT;
      for (; wT.length && (dT = wT[wT.length - 1]).i <= NT;) wT.pop(), TT.push(dT.vs), NT++;
      return NT
    }

    function wN(TT, wT, NT, dT, yT) {
      var rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT;
      let RT = null,
        ST = yT;
      "boolean" == typeof dT ? (ST = dT, RT = null) : void 0 !== dT && (RT = dT);
      let AT = TT.children(wT),
        DT = TT.node(wT),
        MT = DT ? DT.borderLeft : void 0,
        uT = DT ? DT.borderRight : void 0,
        fT = {};
      MT && (AT = AT.filter((TT => TT !== MT && TT !== uT)));
      let kT = function(TT) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((wT => {
          let NT = TT.inEdges(wT);
          if (!NT || !NT.length) return {
            v: wT
          };
          {
            let dT = NT.reduce(((wT, NT) => {
              let dT = TT.edge(NT),
                yT = TT.node(NT.v);
              return {
                sum: wT.sum + dT.weight * yT.order,
                weight: wT.weight + dT.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: wT,
              barycenter: dT.sum / dT.weight,
              weight: dT.weight
            }
          }
        }))
      }(TT, AT);
      kT.forEach((wT => {
        if (TT.children(wT.v).length) {
          let {
            result: dT
          } = wN(TT, wT.v, NT, RT, ST);
          fT[wT.v] = dT, Object.hasOwn(dT, "barycenter") && function(TT, wT) {
            void 0 !== TT.barycenter ? (TT.barycenter = (TT.barycenter * TT.weight + wT.barycenter * wT.weight) / (TT.weight + wT.weight), TT.weight += wT.weight) : (TT.barycenter = wT.barycenter, TT.weight = wT.weight)
          }(wT, dT)
        }
      }));
      let XT = Qw(kT, NT);
      ! function(TT, wT) {
        TT.forEach((TT => {
          TT.vs = TT.vs.flatMap((TT => wT[TT] ? wT[TT].vs : TT))
        }))
      }(XT, fT);
      let UT = {},
        lT = !1;
      for (let gT = 0; gT < XT.length; gT++)
        for (let wT = gT + 1; wT < XT.length; wT++)
          if (XT[gT] && XT[wT] && null != (rT = XT[gT]) && rT.barycenter && null != (xT = XT[wT]) && xT.barycenter && (null == (YT = XT[gT]) ? void 0 : YT.barycenter) === XT[wT].barycenter) {
            let NT = null != (oT = null == (GT = XT[gT]) ? void 0 : GT.vs[0]) ? oT : "",
              dT = null != (hT = null == (VT = XT[wT]) ? void 0 : VT.vs[0]) ? hT : "",
              yT = TT.node(NT),
              rT = TT.node(dT);
            if ("edge" === yT.dummy && "edge" === rT.dummy && (null == (mT = yT.edgeObj) ? void 0 : mT.v) === (null == (WT = rT.edgeObj) ? void 0 : WT.v) && (null == (BT = yT.edgeObj) ? void 0 : BT.w) === (null == (FT = rT.edgeObj) ? void 0 : FT.w)) {
              if (yT.edgeLabel.reversed) {
                UT[dT] = XT[gT], XT.splice(gT, 1), gT--;
                break
              }
              UT[NT] = XT[wT], XT.splice(wT, 1), wT--
            } else lT = !0
          } let bT = Hw(XT, UT, RT, TT, ST);
      if (MT && uT) {
        bT.vs = [MT, bT.vs, uT].flat(1);
        let wT = TT.predecessors(MT);
        if (wT && wT.length) {
          let NT = TT.node(wT[0]),
            dT = TT.predecessors(uT),
            yT = TT.node(dT[0]);
          Object.hasOwn(bT, "barycenter") || (bT.barycenter = 0, bT.weight = 0), bT.barycenter = (bT.barycenter * bT.weight + NT.order + yT.order) / (bT.weight + 2), bT.weight += 2
        }
      }
      return Object.defineProperty(bT, "result", {
        value: bT,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(bT, "usedBias", {
        value: lT,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), bT
    }

    function NN(TT, wT, NT, dT) {
      dT || (dT = TT.nodes());
      let yT = function(TT) {
          let wT;
          for (; TT.hasNode(wT = HT("_root")););
          return wT
        }(TT),
        rT = new sT({
          compound: !0
        }).setGraph({
          root: yT
        }).setDefaultNodeLabel((wT => TT.node(wT)));
      return dT.forEach((dT => {
        let xT = TT.node(dT),
          YT = TT.parent(dT);
        if (xT.rank === wT || xT.minRank <= wT && wT <= xT.maxRank) {
          rT.setNode(dT), rT.setParent(dT, YT || yT);
          let GT = TT[NT](dT);
          GT && GT.forEach((wT => {
            let NT = wT.v === dT ? wT.w : wT.v,
              yT = rT.edge(NT, dT),
              xT = void 0 !== yT ? yT.weight : 0;
            rT.setEdge(NT, dT, {
              weight: TT.edge(wT).weight + xT
            })
          })), Object.hasOwn(xT, "minRank") && rT.setNode(dT, {
            borderLeft: xT.borderLeft[wT],
            borderRight: xT.borderRight[wT]
          })
        }
      })), rT
    }

    function dN(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof wT.customOrder) return void wT.customOrder(TT, dN);
      let dT = ZT(TT),
        yT = yN(TT, Tw(1, dT + 1), "inEdges"),
        rT = yN(TT, Tw(dT - 1, -1, -1), "outEdges"),
        xT = Zw(TT, NT);
      if (xN(TT, xT), wT.disableOptimalOrderHeuristic) return;
      let YT, GT = Number.POSITIVE_INFINITY,
        oT = wT.constraints || [];
      for (let VT = 0, hT = 0; hT < 4; ++VT, ++hT) {
        rN(VT % 2 ? yT : rT, VT % 4 >= 2, oT, NT), xT = vT(TT);
        let wT = Iw(TT, xT);
        wT < GT ? (hT = 0, YT = Object.assign({}, xT), GT = wT) : wT === GT && (YT = structuredClone(xT))
      }
      xN(TT, YT)
    }

    function yN(TT, wT, NT) {
      let dT = new Map,
        yT = (TT, wT) => {
          dT.has(TT) || dT.set(TT, []), dT.get(TT).push(wT)
        };
      for (let rT of TT.nodes()) {
        let wT = TT.node(rT);
        if ("number" == typeof wT.rank && yT(wT.rank, rT), "number" == typeof wT.minRank && "number" == typeof wT.maxRank)
          for (let TT = wT.minRank; TT <= wT.maxRank; TT++) TT !== wT.rank && yT(TT, rT)
      }
      return wT.map((function(wT) {
        return NN(TT, wT, NT, dT.get(wT) || [])
      }))
    }

    function rN(TT, wT, NT, dT) {
      let yT = !0,
        rT = new sT;
      TT.forEach((function(TT) {
        NT.forEach((TT => rT.setEdge(TT.left, TT.right)));
        let xT = TT.graph().root,
          {
            result: YT,
            usedBias: GT
          } = wN(TT, xT, rT, dT, yT);
        wT && GT && (yT = !yT), YT.vs.forEach(((wT, NT) => TT.node(wT).order = NT)),
          function(TT, wT, NT) {
            let dT, yT = {};
            NT.forEach((NT => {
              let rT, xT, YT = TT.parent(NT);
              for (; YT;) {
                if (rT = TT.parent(YT), rT ? (xT = yT[rT], yT[rT] = YT) : (xT = dT, dT = YT), xT && xT !== YT) return void wT.setEdge(xT, YT);
                YT = rT
              }
            }))
          }(TT, rT, YT.vs)
      }))
    }

    function xN(TT, wT) {
      Object.values(wT).forEach((wT => wT.forEach(((wT, NT) => TT.node(wT).order = NT))))
    }

    function YN(TT, wT, NT) {
      if (wT > NT) {
        let TT = wT;
        wT = NT, NT = TT
      }
      let dT = TT[wT];
      dT || (TT[wT] = dT = {}), dT[NT] = !0
    }

    function GN(TT, wT, NT) {
      if (wT > NT) {
        let TT = wT;
        wT = NT, NT = TT
      }
      let dT = TT[wT];
      return void 0 !== dT && Object.hasOwn(dT, NT)
    }

    function oN(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        rT = {},
        xT = function(TT, wT, NT, dT) {
          let yT = new sT,
            rT = TT.graph(),
            xT = function(TT, wT, NT) {
              return (dT, yT, rT) => {
                let xT, YT = dT.node(yT),
                  GT = dT.node(rT),
                  oT = 0;
                if (oT += YT.width / 2, Object.hasOwn(YT, "labelpos")) switch (YT.labelpos.toLowerCase()) {
                  case "l":
                    xT = -YT.width / 2;
                    break;
                  case "r":
                    xT = YT.width / 2
                }
                if (xT && (oT += NT ? xT : -xT), xT = void 0, oT += (YT.dummy ? wT : TT) / 2, oT += (GT.dummy ? wT : TT) / 2, oT += GT.width / 2, Object.hasOwn(GT, "labelpos")) switch (GT.labelpos.toLowerCase()) {
                  case "l":
                    xT = GT.width / 2;
                    break;
                  case "r":
                    xT = -GT.width / 2
                }
                return xT && (oT += NT ? xT : -xT), oT
              }
            }(rT.nodesep, rT.edgesep, dT);
          return wT.forEach((wT => {
            let dT;
            wT.forEach((wT => {
              let rT = NT[wT];
              if (void 0 !== rT) {
                if (yT.setNode(rT), void 0 !== dT) {
                  let YT = NT[dT];
                  if (void 0 !== YT) {
                    let NT = yT.edge(YT, rT);
                    yT.setEdge(YT, rT, Math.max(xT(TT, wT, dT), NT || 0))
                  }
                }
                dT = wT
              }
            }))
          })), yT
        }(TT, wT, NT, yT),
        YT = yT ? "borderLeft" : "borderRight";

      function GT(TT, wT) {
        let NT = xT.nodes().slice(),
          dT = {},
          yT = NT.pop();
        for (; yT;) {
          if (dT[yT]) TT(yT);
          else {
            dT[yT] = !0, NT.push(yT);
            for (let TT of wT(yT)) NT.push(TT)
          }
          yT = NT.pop()
        }
      }
      return GT((function(TT) {
        let wT = xT.inEdges(TT);
        rT[TT] = wT ? wT.reduce(((TT, wT) => {
          var NT;
          let dT = null != (NT = rT[wT.v]) ? NT : 0,
            yT = xT.edge(wT);
          return Math.max(TT, dT + (void 0 !== yT ? yT : 0))
        }), 0) : 0
      }), (function(TT) {
        return xT.predecessors(TT) || []
      })), GT((function(wT) {
        let NT = xT.outEdges(wT),
          dT = Number.POSITIVE_INFINITY;
        NT && (dT = NT.reduce(((TT, wT) => {
          let NT = rT[wT.w],
            dT = xT.edge(wT);
          return Math.min(TT, (void 0 !== NT ? NT : 0) - (void 0 !== dT ? dT : 0))
        }), Number.POSITIVE_INFINITY));
        let yT = TT.node(wT);
        dT !== Number.POSITIVE_INFINITY && yT.borderType !== YT && (rT[wT] = Math.max(void 0 !== rT[wT] ? rT[wT] : 0, dT))
      }), (function(TT) {
        return xT.successors(TT) || []
      })), Object.keys(dT).forEach((TT => {
        var wT;
        let dT = NT[TT];
        void 0 !== dT && (rT[TT] = null != (wT = rT[dT]) ? wT : 0)
      })), rT
    }

    function VN(TT, wT) {
      let NT, dT = vT(TT),
        yT = Object.assign(function(TT, wT) {
          let NT = {};
          return wT.length && wT.reduce((function(wT, dT) {
            let yT = 0,
              rT = 0,
              xT = wT.length,
              YT = dT[dT.length - 1];
            return dT.forEach(((wT, GT) => {
              let oT = function(TT, wT) {
                  if (TT.node(wT).dummy) {
                    let NT = TT.predecessors(wT);
                    if (NT) return NT.find((wT => TT.node(wT).dummy))
                  }
                }(TT, wT),
                VT = oT ? TT.node(oT).order : xT;
              (oT || wT === YT) && (dT.slice(rT, GT + 1).forEach((wT => {
                let dT = TT.predecessors(wT);
                dT && dT.forEach((dT => {
                  let rT = TT.node(dT),
                    xT = rT.order;
                  (xT < yT || VT < xT) && (!rT.dummy || !TT.node(wT).dummy) && YN(NT, dT, wT)
                }))
              })), rT = GT + 1, yT = VT)
            })), dT
          })), NT
        }(TT, dT), function(TT, wT) {
          let NT = {};

          function dT(wT, dT, yT, rT, xT) {
            Tw(dT, yT).forEach((dT => {
              let yT = wT[dT];
              if (void 0 !== yT && TT.node(yT).dummy) {
                let wT = TT.predecessors(yT);
                wT && wT.forEach((wT => {
                  if (void 0 === wT) return;
                  let dT = TT.node(wT);
                  dT.dummy && (dT.order < rT || dT.order > xT) && YN(NT, wT, yT)
                }))
              }
            }))
          }
          return wT.length && wT.reduce((function(wT, NT) {
            let yT = -1,
              rT = -1,
              xT = 0;
            return NT.forEach(((YT, GT) => {
              if ("border" === TT.node(YT).dummy) {
                let wT = TT.predecessors(YT);
                if (wT && wT.length) {
                  let YT = wT[0];
                  if (void 0 === YT) return;
                  rT = TT.node(YT).order, dT(NT, xT, GT, yT, rT), xT = GT, yT = rT
                }
              }
              dT(NT, xT, NT.length, rT, wT.length)
            })), NT
          })), NT
        }(TT, dT)),
        rT = {};
      ["u", "d"].forEach((xT => {
        NT = "u" === xT ? dT : Object.values(dT).reverse(), ["l", "r"].forEach((dT => {
          "r" === dT && (NT = NT.map((TT => Object.values(TT).reverse())));
          let YT = function(TT, wT, NT, dT, yT) {
              let rT = {},
                xT = {},
                YT = {};
              return wT.forEach((TT => {
                TT.forEach(((TT, wT) => {
                  rT[TT] = TT, xT[TT] = TT, YT[TT] = wT
                }))
              })), wT.forEach((wT => {
                let GT = -1,
                  oT = -1,
                  VT = !1,
                  hT = wT,
                  mT = wT.findIndex((wT => (null == yT ? void 0 : yT.includes(wT)) || hN(wT, TT, yT)));
                mT > 0 && (hT = [wT[mT], ...wT.slice(0, mT), ...wT.slice(mT + 1)], VT = !0), hT.forEach((wT => {
                  var hT;
                  let mT = dT(wT);
                  if (mT && mT.length) {
                    null != yT && yT.includes(wT) && (mT = mT.filter((wT => hN(wT, TT, yT))));
                    let dT = mT.sort(((TT, wT) => {
                        let NT = YT[TT],
                          dT = YT[wT];
                        return (void 0 !== NT ? NT : 0) - (void 0 !== dT ? dT : 0)
                      })),
                      WT = (dT.length - 1) / 2;
                    for (let TT = Math.floor(WT), yT = Math.ceil(WT); TT <= yT; ++TT) {
                      let yT = dT[TT];
                      if (void 0 === yT) continue;
                      let mT = YT[yT];
                      if (void 0 !== mT && xT[wT] === wT && GT < mT && YT[yT] !== oT && !GN(NT, wT, yT)) {
                        let TT = rT[yT];
                        void 0 !== TT && (xT[yT] = wT, xT[wT] = rT[wT] = TT, GT = mT, VT && (GT = -1, oT = null != (hT = YT[yT]) ? hT : -1, VT = !1))
                      }
                    }
                  }
                }))
              })), {
                root: rT,
                align: xT
              }
            }(TT, NT, yT, (wT => ("u" === xT ? TT.predecessors(wT) : TT.successors(wT)) || []), wT),
            GT = oN(TT, NT, YT.root, YT.align, "r" === dT);
          "r" === dT && (GT = Nw(GT, (TT => -TT))), rT[xT + dT] = GT
        }))
      }));
      let xT = function(TT, wT) {
        return Object.values(wT).reduce(((wT, NT) => {
          let dT = Number.NEGATIVE_INFINITY,
            yT = Number.POSITIVE_INFINITY;
          Object.entries(NT).forEach((wT => {
            let [NT, rT] = wT, xT = function(TT, wT) {
              return TT.node(wT).width
            }(TT, NT) / 2;
            dT = Math.max(rT + xT, dT), yT = Math.min(rT - xT, yT)
          }));
          let rT = dT - yT;
          return rT < wT[0] && (wT = [rT, NT]), wT
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(TT, rT);
      return function(TT, wT) {
          let NT = Object.values(wT),
            dT = CT(Math.min, NT),
            yT = CT(Math.max, NT);
          ["u", "d"].forEach((NT => {
            ["l", "r"].forEach((rT => {
              let xT = NT + rT,
                YT = TT[xT];
              if (!YT || YT === wT) return;
              let GT = Object.values(YT),
                oT = dT - CT(Math.min, GT);
              "l" !== rT && (oT = yT - CT(Math.max, GT)), oT && (TT[xT] = Nw(YT, (TT => TT + oT)))
            }))
          }))
        }(rT, xT),
        function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            NT = TT.ul;
          return NT ? Nw(NT, ((NT, dT) => {
            var yT, rT;
            if (wT) {
              let NT = wT.toLowerCase(),
                yT = TT[NT];
              if (yT && void 0 !== yT[dT]) return yT[dT]
            }
            let xT = Object.values(TT).map((TT => {
              let wT = TT[dT];
              return void 0 !== wT ? wT : 0
            })).sort(((TT, wT) => TT - wT));
            return ((null != (yT = xT[1]) ? yT : 0) + (null != (rT = xT[2]) ? rT : 0)) / 2
          })) : {}
        }(rT, TT.graph().align)
    }

    function hN(TT, wT, NT) {
      var dT;
      if (!NT) return !1;
      let yT = null == (dT = wT.node(TT)) ? void 0 : dT.edgeObj;
      if (!yT || wT.node(TT).edgeLabel.reversed) return !1;
      let rT = NT.indexOf(null == yT ? void 0 : yT.v),
        xT = NT.indexOf(null == yT ? void 0 : yT.w);
      return -1 !== rT && -1 !== xT && rT === (xT + 1) % NT.length || rT === (xT - 1) % NT.length
    }

    function mN(TT, wT) {
      (function(TT) {
        let wT = vT(TT),
          NT = TT.graph(),
          dT = NT.ranksep,
          yT = NT.rankalign,
          rT = 0;
        wT.forEach((wT => {
          let NT = wT.reduce(((wT, NT) => {
            var dT;
            let yT = null != (dT = TT.node(NT).height) ? dT : 0;
            return wT > yT ? wT : yT
          }), 0);
          wT.forEach((wT => {
            let dT = TT.node(wT);
            dT.y = "top" === yT ? rT + dT.height / 2 : "bottom" === yT ? rT + NT - dT.height / 2 : rT + NT / 2
          })), rT += NT + dT
        }))
      })(TT = pT(TT)), Object.entries(VN(TT, wT)).forEach((wT => {
        let [NT, dT] = wT;
        return TT.node(NT).x = dT
      }))
    }
    var WN = new WeakMap;

    function BN(TT) {
      return RN(TT, tT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), TT
    }

    function FN(TT, wT, NT) {
      let dT = wT;
      for (; void 0 !== dT;) {
        let wT = TT.parent(dT);
        if (wT === NT) return dT;
        dT = wT
      }
    }

    function RN(TT, wT, NT) {
      var dT;
      let yT = TT.nodes().filter((wT => TT.children(wT).length)),
        rT = {};
      yT.forEach((dT => {
        let yT = TT.node(dT);
        if (yT && yT.rankdir) {
          let xT = new sT({
            multigraph: !0,
            compound: !0
          });
          xT.setGraph({
            rankdir: yT.rankdir
          });
          let YT = TT.children(dT);
          YT.forEach((wT => {
            let NT = {
              ...TT.node(wT)
            };
            xT.setNode(wT, NT);
            let yT = TT.parent(wT);
            yT && yT !== dT && YT.includes(yT) && xT.setParent(wT, yT)
          }));
          let GT = new Set;
          TT.edges().forEach((wT => {
            let NT = FN(TT, wT.v, dT),
              yT = FN(TT, wT.w, dT);
            if (NT && yT && NT !== yT) {
              let dT = `${NT}\0${yT}`;
              GT.has(dT) || (GT.add(dT), xT.setEdge(NT, yT, {
                ...TT.edge(wT)
              }))
            }
          })), RN(xT, wT, NT);
          let oT = bN(xT);
          SN(oT, wT, NT, null), AN(xT, oT);
          let VT = 1 / 0,
            hT = 1 / 0,
            mT = -1 / 0,
            WT = -1 / 0;
          xT.nodes().forEach((TT => {
            if (TT === dT) return;
            let wT = xT.node(TT);
            wT && "number" == typeof wT.x && "number" == typeof wT.y && "number" == typeof wT.width && "number" == typeof wT.height && (VT = Math.min(VT, wT.x - wT.width / 2), mT = Math.max(mT, wT.x + wT.width / 2), hT = Math.min(hT, wT.y - wT.height / 2), WT = Math.max(WT, wT.y + wT.height / 2))
          })), (!isFinite(VT) || !isFinite(hT) || !isFinite(mT) || !isFinite(WT)) && (VT = hT = 0, mT = WT = 0);
          let BT = mT - VT,
            FT = WT - hT;
          rT[dT] = {
            minX: VT,
            Ld: hT,
            maxX: mT,
            Ed: WT,
            width: BT,
            height: FT,
            offsetX: VT,
            offsetY: hT
          }, yT._dagreClusterSubgraph = xT
        }
      }));
      let xT = [],
        YT = new Map;
      yT.forEach((wT => {
        let NT = TT.node(wT);
        NT && NT.rankdir && rT[wT] && YT.set(wT, (TT.children(wT) || []).filter((TT => TT !== wT)))
      }));
      let GT = new Set([...YT.values()].flat()),
        oT = new Map;
      YT.forEach(((wT, NT) => {
        GT.has(NT) || oT.set(NT, (wT => {
          let NT = [],
            dT = (TT.children(wT) || []).filter((TT => TT !== wT));
          for (; dT.length > 0;) {
            let wT = dT.shift();
            NT.push(wT), (TT.children(wT) || []).filter((TT => TT !== wT)).forEach((TT => dT.push(TT)))
          }
          return NT
        })(NT))
      }));
      let VT = new Set([...oT.values()].flat()),
        hT = TT => {
          for (let [wT, NT] of oT)
            if (NT.includes(TT)) return wT;
          return TT
        },
        mT = [];
      TT.edges().forEach((wT => {
        (VT.has(wT.v) || VT.has(wT.w)) && mT.push({
          edge: wT,
          label: TT.edge(wT)
        })
      }));
      let WT = new Map;
      VT.forEach((wT => {
        let NT = TT.parent(wT);
        WT.set(wT, "string" == typeof NT ? NT : void 0)
      })), oT.forEach(((wT, NT) => {
        let dT = TT.node(NT),
          yT = [];
        wT.forEach((wT => {
          let NT = TT.node(wT);
          NT && (yT.push({
            id: wT,
            node: NT,
            parent: WT.get(wT)
          }), TT.removeNode(wT))
        }));
        let YT = mT.filter((TT => {
            let {
              edge: NT
            } = TT;
            return wT.includes(NT.v) || wT.includes(NT.w)
          })),
          GT = rT[NT];
        dT && (xT.push({
          clusterId: NT,
          subgraph: dT._dagreClusterSubgraph,
          bounds: GT,
          children: wT,
          removedNodes: yT,
          removedEdges: YT
        }), dT.width = GT.width, dT.height = GT.height)
      }));
      let BT = new Set;
      mT.forEach((wT => {
        let {
          edge: NT,
          label: dT
        } = wT, yT = hT(NT.v), rT = hT(NT.w);
        if (yT !== rT && TT.hasNode(yT) && TT.hasNode(rT)) {
          let wT = `${yT}\0${rT}`;
          BT.has(wT) || (BT.add(wT), TT.setEdge(yT, rT, {
            ...dT,
            width: 0,
            height: 0
          }))
        }
      }));
      let FT = bN(TT),
        RT = SN(FT, wT, NT, null != (dT = WN.get(TT)) ? dT : null);
      WN.set(TT, RT), AN(TT, FT), BT.forEach((wT => {
        let NT = wT.indexOf("\0"),
          dT = wT.slice(0, NT),
          yT = wT.slice(NT + 1);
        TT.hasEdge(dT, yT) && TT.removeEdge(dT, yT)
      })), xT.forEach((wT => {
        let {
          clusterId: NT,
          subgraph: dT,
          bounds: yT,
          removedNodes: rT,
          removedEdges: xT
        } = wT;
        var YT, GT;
        let oT = TT.node(NT),
          VT = null != (YT = null == oT ? void 0 : oT.x) ? YT : 0,
          hT = null != (GT = null == oT ? void 0 : oT.y) ? GT : 0,
          mT = (yT.minX + yT.maxX) / 2,
          WT = (yT.Ld + yT.Ed) / 2;
        rT.forEach((wT => {
          let {
            id: NT,
            node: dT,
            parent: yT
          } = wT;
          TT.setNode(NT, dT), void 0 !== yT && TT.setParent(NT, yT)
        })), xT.forEach((wT => {
          let {
            edge: NT,
            label: dT
          } = wT;
          TT.setEdge(NT, dT)
        })), dT.nodes().forEach((wT => {
          if (wT === NT) return;
          let yT = dT.node(wT),
            rT = TT.node(wT);
          rT && yT && "number" == typeof yT.x && "number" == typeof yT.y && (rT.x = VT + (yT.x - mT), rT.y = hT + (yT.y - WT))
        })), delete oT._dagreClusterSubgraph
      })), yT.forEach((wT => {
        var NT, dT;
        let yT = TT.node(wT),
          xT = rT[wT];
        if (yT && yT.rankdir && yT._dagreClusterSubgraph && xT) {
          let rT = yT._dagreClusterSubgraph,
            YT = null != (NT = yT.x) ? NT : 0,
            GT = null != (dT = yT.y) ? dT : 0,
            oT = (xT.minX + xT.maxX) / 2,
            VT = (xT.Ld + xT.Ed) / 2;
          rT.nodes().forEach((NT => {
            if (NT === wT) return;
            let dT = rT.node(NT),
              yT = TT.node(NT);
            if (yT && dT && "number" == typeof dT.x && "number" == typeof dT.y) {
              let TT = dT.x - oT,
                wT = dT.y - VT;
              yT.x = YT + TT, yT.y = GT + wT
            }
          })), delete yT._dagreClusterSubgraph
        }
      }))
    }

    function SN(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var yT, rT;
      let xT = !1 !== (null == NT ? void 0 : NT.useDynamic),
        YT = xT && null != (yT = null == dT ? void 0 : dT.graph) ? yT : null,
        GT = xT && null != (rT = null == dT ? void 0 : dT.rawNodes) ? rT : null;
      wT("    makeSpaceForEdgeLabels", (() => function(TT) {
        let wT = TT.graph();
        wT.ranksep /= 2, TT.edges().forEach((NT => {
          var dT;
          let yT = TT.edge(NT);
          yT.minlen *= 2, "c" !== (null != (dT = yT.labelpos) ? dT : "r").toLowerCase() && ("TB" === wT.rankdir || "BT" === wT.rankdir ? yT.width += yT.labeloffset : yT.height += yT.labeloffset)
        }))
      }(TT))), wT("    removeSelfEdges", (() => function(TT) {
        TT.edges().forEach((wT => {
          if (wT.v === wT.w) {
            let NT = TT.node(wT.v);
            NT.selfEdges || (NT.selfEdges = []), NT.selfEdges.push({
              e: wT,
              label: TT.edge(wT)
            }), TT.removeEdge(wT)
          }
        }))
      }(TT))), wT("    acyclic", (() => Ww(TT, YT))), wT("    nestingGraph.run", (() => zw(TT))), wT("    rank", (() => Kw(pT(TT)))), wT("    injectEdgeLabelProxies", (() => function(TT) {
        TT.edges().forEach((wT => {
          let NT = TT.edge(wT);
          if (NT.width && NT.height) {
            let NT = TT.node(wT.v),
              dT = {
                rank: (TT.node(wT.w).rank - NT.rank) / 2 + NT.rank,
                e: wT
              };
            aT(TT, "edge-proxy", dT, "_ep")
          }
        }))
      }(TT))), wT("    removeEmptyRanks", (() => function(TT) {
        let wT = TT.nodes().map((wT => TT.node(wT).rank)).filter((TT => void 0 !== TT)),
          NT = CT(Math.min, wT),
          dT = [];
        TT.nodes().forEach((wT => {
          let yT = TT.node(wT).rank - NT;
          dT[yT] || (dT[yT] = []), dT[yT].push(wT)
        }));
        let yT = 0,
          rT = TT.graph().nodeRankFactor;
        Array.from(dT).forEach(((wT, NT) => {
          void 0 === wT && NT % rT !== 0 ? --yT : void 0 !== wT && yT && wT.forEach((wT => TT.node(wT).rank += yT))
        }))
      }(TT))), wT("    nestingGraph.cleanup", (() => function(TT) {
        let wT = TT.graph();
        TT.removeNode(wT.nestingRoot), delete wT.nestingRoot, TT.edges().forEach((wT => {
          TT.edge(wT).nestingEdge && TT.removeEdge(wT)
        }))
      }(TT))), wT("    normalizeRanks", (() => function(TT) {
        let wT = TT.nodes().map((wT => {
            let NT = TT.node(wT).rank;
            return void 0 === NT ? Number.MAX_VALUE : NT
          })),
          NT = CT(Math.min, wT);
        TT.nodes().forEach((wT => {
          let dT = TT.node(wT);
          Object.hasOwn(dT, "rank") && (dT.rank -= NT)
        }))
      }(TT))), wT("    assignRankMinMax", (() => function(TT) {
        let wT = 0;
        TT.nodes().forEach((NT => {
          let dT = TT.node(NT);
          dT.borderTop && (dT.minRank = TT.node(dT.borderTop).rank, dT.maxRank = TT.node(dT.borderBottom).rank, wT = Math.max(wT, dT.maxRank))
        })), TT.graph().maxRank = wT
      }(TT))), wT("    removeEdgeLabelProxies", (() => function(TT) {
        TT.nodes().forEach((wT => {
          let NT = TT.node(wT);
          if ("edge-proxy" === NT.dummy) {
            let dT = NT;
            TT.edge(dT.e).labelRank = NT.rank, TT.removeNode(wT)
          }
        }))
      }(TT))), wT("    normalize.run", (() => Bw(TT))), wT("    parentDummyChains", (() => qw(TT))), wT("    addBorderSegments", (() => aw(TT))), wT("    order", (() => dN(TT, NT, GT))), wT("    insertSelfEdges", (() => function(TT) {
        vT(TT).forEach((wT => {
          let NT = 0;
          wT.forEach(((wT, dT) => {
            let yT = TT.node(wT);
            "number" != typeof yT.rank && (yT.rank = 0), yT.order = dT + NT, (yT.selfEdges || []).forEach((wT => {
              aT(TT, "selfedge", {
                width: wT.label.width,
                height: wT.label.height,
                rank: yT.rank,
                order: dT + ++NT,
                e: wT.e,
                edgeLabel: wT.label
              }, "_se"), (!Array.isArray(wT.label.points) || 7 !== wT.label.points.length) && (wT.label.points = [{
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
            })), delete yT.selfEdges
          }))
        }))
      }(TT))), wT("    adjustCoordinateSystem", (() => function(TT) {
        var wT;
        let NT = null == (wT = TT.graph().rankdir) ? void 0 : wT.toLowerCase();
        ("lr" === NT || "rl" === NT) && vw(TT)
      }(TT))), wT("    position", (() => mN(TT, NT.corePath))), wT("    positionSelfEdges", (() => function(TT) {
        TT.nodes().forEach((wT => {
          let NT = TT.node(wT),
            dT = TT => "number" == typeof TT && isFinite(TT);
          if ("selfedge" === NT.dummy) {
            let yT = NT,
              rT = TT.node(yT.e.v),
              xT = dT(null == rT ? void 0 : rT.x) ? rT.x : 0,
              YT = dT(null == rT ? void 0 : rT.y) ? rT.y : 0,
              GT = dT(null == rT ? void 0 : rT.width) ? rT.width : 0,
              oT = dT(null == rT ? void 0 : rT.height) ? rT.height : 0,
              VT = dT(NT.x) ? NT.x : xT,
              hT = dT(NT.y) ? NT.y : YT,
              mT = GT / 2,
              WT = oT / 2;
            yT.edgeLabel.points = [{
              x: VT + mT,
              y: hT - WT
            }, {
              x: VT + mT,
              y: hT - WT
            }, {
              x: VT,
              y: hT
            }, {
              x: VT - mT,
              y: hT + WT
            }, {
              x: VT - mT,
              y: hT + WT
            }, {
              x: VT,
              y: hT
            }, {
              x: VT,
              y: hT
            }], yT.edgeLabel.x = VT, yT.edgeLabel.y = hT, TT.setEdge(yT.e, yT.edgeLabel), TT.removeNode(wT)
          } else NT && Array.isArray(NT.selfEdges) && NT.selfEdges.forEach((TT => {
            if (!Array.isArray(TT.label.points) || 7 !== TT.label.points.length) {
              let wT = dT(NT.x) ? NT.x : 0,
                yT = dT(NT.y) ? NT.y : 0,
                rT = (dT(NT.width) ? NT.width : 0) / 2,
                xT = (dT(NT.height) ? NT.height : 0) / 2;
              TT.label.points = [{
                x: wT + rT,
                y: yT - xT
              }, {
                x: wT + rT,
                y: yT - xT
              }, {
                x: wT,
                y: yT
              }, {
                x: wT - rT,
                y: yT + xT
              }, {
                x: wT - rT,
                y: yT + xT
              }, {
                x: wT,
                y: yT
              }, {
                x: wT,
                y: yT
              }]
            }
          }))
        }))
      }(TT)));
      let oT = JSON.parse(JSON.stringify(TT._nodes));
      return wT("    removeBorderNodes", (() => function(TT) {
        TT.nodes().forEach((wT => {
          if (TT.children(wT).length) {
            let NT = TT.node(wT),
              dT = TT.node(NT.borderTop),
              yT = TT.node(NT.borderBottom),
              rT = TT.node(NT.borderLeft[NT.borderLeft.length - 1]),
              xT = TT.node(NT.borderRight[NT.borderRight.length - 1]);
            NT.width = Math.abs(xT.x - rT.x), NT.height = Math.abs(yT.y - dT.y), NT.x = rT.x + NT.width / 2, NT.y = dT.y + NT.height / 2
          }
        })), TT.nodes().forEach((wT => {
          "border" === TT.node(wT).dummy && TT.removeNode(wT)
        }))
      }(TT))), wT("    normalize.undo", (() => function(TT) {
        TT.graph().dummyChains.forEach((wT => {
          let NT, dT = TT.node(wT),
            yT = dT.edgeLabel;
          for (TT.setEdge(dT.edgeObj, yT); dT.dummy;) NT = TT.successors(wT)[0], TT.removeNode(wT), yT.points.push({
            x: dT.x,
            y: dT.y
          }), "edge-label" === dT.dummy && (yT.x = dT.x, yT.y = dT.y, yT.width = dT.width, yT.height = dT.height), wT = NT, dT = TT.node(wT)
        }))
      }(TT))), wT("    fixupEdgeLabelCoords", (() => function(TT) {
        TT.edges().forEach((wT => {
          let NT = TT.edge(wT);
          if (Object.hasOwn(NT, "x")) switch (("l" === NT.labelpos || "r" === NT.labelpos) && (NT.width -= NT.labeloffset), NT.labelpos) {
            case "l":
              NT.x -= NT.width / 2 + NT.labeloffset;
              break;
            case "r":
              NT.x += NT.width / 2 + NT.labeloffset
          }
        }))
      }(TT))), wT("    undoCoordinateSystem", (() => nw(TT))), wT("    translateGraph", (() => function(TT) {
        let wT = Number.POSITIVE_INFINITY,
          NT = 0,
          dT = Number.POSITIVE_INFINITY,
          yT = 0,
          rT = TT.graph(),
          xT = rT.marginx || 0,
          YT = rT.marginy || 0;

        function GT(TT) {
          let rT = TT.x,
            xT = TT.y,
            YT = TT.width,
            GT = TT.height;
          wT = Math.min(wT, rT - YT / 2), NT = Math.max(NT, rT + YT / 2), dT = Math.min(dT, xT - GT / 2), yT = Math.max(yT, xT + GT / 2)
        }
        TT.nodes().forEach((wT => GT(TT.node(wT)))), TT.edges().forEach((wT => {
          let NT = TT.edge(wT);
          Object.hasOwn(NT, "x") && GT(NT)
        })), wT -= xT, dT -= YT, TT.nodes().forEach((NT => {
          let yT = TT.node(NT);
          yT.x -= wT, yT.y -= dT
        })), TT.edges().forEach((NT => {
          let yT = TT.edge(NT);
          yT.points.forEach((TT => {
            TT.x -= wT, TT.y -= dT
          })), Object.hasOwn(yT, "x") && (yT.x -= wT), Object.hasOwn(yT, "y") && (yT.y -= dT)
        })), rT.width = NT - wT + xT, rT.height = yT - dT + YT
      }(TT))), wT("    assignNodeIntersects", (() => function(TT) {
        TT.edges().forEach((wT => {
          if (wT.v === wT.w) return;
          let NT, dT, yT = TT.edge(wT),
            rT = TT.node(wT.v),
            xT = TT.node(wT.w);
          yT.points ? (NT = yT.points[0], dT = yT.points[yT.points.length - 1]) : (yT.points = [], NT = xT, dT = rT), yT.points.unshift(nT(rT, NT)), yT.points.push(nT(xT, dT))
        }))
      }(TT))), wT("    reversePoints", (() => function(TT) {
        TT.edges().forEach((wT => {
          let NT = TT.edge(wT);
          NT.reversed && NT.points.reverse()
        }))
      }(TT))), wT("    acyclic.undo", (() => function(TT) {
        TT.edges().forEach((wT => {
          let NT = TT.edge(wT);
          if (NT.reversed) {
            TT.removeEdge(wT);
            let dT = NT.forwardName;
            delete NT.reversed, delete NT.forwardName, TT.setEdge(wT.w, wT.v, NT, dT)
          }
        }))
      }(TT))), {
        graph: TT,
        rawNodes: oT
      }
    }

    function AN(TT, wT) {
      TT.nodes().forEach((NT => {
        let dT = TT.node(NT),
          yT = wT.node(NT);
        dT && (dT.x = yT.x, dT.y = yT.y, dT.order = yT.order, dT.rank = yT.rank, wT.children(NT).length && (dT.width = yT.width, dT.height = yT.height))
      })), TT.edges().forEach((NT => {
        let dT = TT.edge(NT),
          yT = wT.edge(NT);
        dT.points = yT.points, Object.hasOwn(yT, "x") && (dT.x = yT.x, dT.y = yT.y)
      })), TT.graph().width = wT.graph().width, TT.graph().height = wT.graph().height
    }
    var DN = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      MN = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      uN = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      fN = ["width", "height", "rank"],
      kN = {
        width: 0,
        height: 0
      },
      XN = ["minlen", "weight", "width", "height", "labeloffset"],
      UN = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      lN = ["labelpos"];

    function bN(TT) {
      let wT = new sT({
          multigraph: !0,
          compound: !0
        }),
        NT = eN(TT.graph());
      return wT.setGraph(Object.assign({}, MN, gN(NT, DN), ww(NT, uN))), TT.nodes().forEach((NT => {
        let dT = gN(eN(TT.node(NT)), fN);
        Object.keys(kN).forEach((TT => {
          void 0 === dT[TT] && (dT[TT] = kN[TT])
        })), wT.setNode(NT, dT);
        let yT = TT.parent(NT);
        void 0 !== yT && wT.setParent(NT, yT)
      })), TT.edges().forEach((NT => {
        let dT = eN(TT.edge(NT));
        wT.setEdge(NT, Object.assign({}, UN, gN(dT, XN), ww(dT, lN)))
      })), wT
    }

    function gN(TT, wT) {
      return Nw(ww(TT, wT), Number)
    }

    function eN(TT) {
      let wT = {};
      return TT && Object.entries(TT).forEach((TT => {
        let [NT, dT] = TT;
        "string" == typeof NT && (NT = NT.toLowerCase()), wT[NT] = dT
      })), wT
    }

    function LN(TT) {
      let wT = vT(TT),
        NT = new sT({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return TT.nodes().forEach((wT => {
        NT.setNode(wT, {
          label: wT
        }), NT.setParent(wT, "layer" + TT.node(wT).rank)
      })), TT.edges().forEach((TT => NT.setEdge(TT.v, TT.w, {}, TT.name))), wT.forEach(((TT, wT) => {
        let dT = "layer" + wT;
        NT.setNode(dT, {
          rank: "same"
        }), TT.reduce(((TT, wT) => (NT.setEdge(TT, wT, {
          style: "invis"
        }), wT)))
      })), NT
    }
    var EN = {
        time: IT,
        notime: tT
      },
      iN = {
        graphlib: rT,
        version: rw,
        layout: BN,
        debug: LN,
        util: {
          time: IT,
          notime: tT
        }
      }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);