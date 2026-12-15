/*! For license information please see f5x29.161.b7c6d790.chunk.js.LICENSE.txt */
export const id = 161;
export const ids = [161];
export const modules = {
  9203: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Graph: () => RD,
      debug: () => bF,
      default: () => iF,
      graphlib: () => UD,
      layout: () => eF,
      util: () => TF,
      version: () => UJ
    });
    var kD = Object.defineProperty,
      sD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? kD(DD, JD, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FD
      }) : DD[JD] = FD)(DD, "symbol" != typeof JD ? JD + "" : JD, FD),
      UD = {};
    ((DD, JD) => {
      for (var FD in JD) kD(DD, FD, {
        get: JD[FD],
        enumerable: !0
      })
    })(UD, {
      Graph: () => RD,
      alg: () => GD
    });
    var xD = Object.defineProperty,
      dD = (DD, JD) => {
        for (var FD in JD) xD(DD, FD, {
          get: JD[FD],
          enumerable: !0
        })
      },
      uD = class {
        constructor(DD) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, DD && (this._isDirected = !("directed" in DD) || DD.directed, this._isMultigraph = "multigraph" in DD && DD.multigraph, this._isCompound = "compound" in DD && DD.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(DD) {
          return this._label = DD, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(DD) {
          return this._defaultNodeLabelFn = "function" != typeof DD ? () => DD : DD, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((DD => 0 === Object.keys(this._in[DD]).length))
        }
        sinks() {
          return this.nodes().filter((DD => 0 === Object.keys(this._out[DD]).length))
        }
        setNodes(DD, JD) {
          return DD.forEach((DD => {
            void 0 !== JD ? this.setNode(DD, JD) : this.setNode(DD)
          })), this
        }
        setNode(DD, JD) {
          return DD in this._nodes ? (arguments.length > 1 && (this._nodes[DD] = JD), this) : (this._nodes[DD] = arguments.length > 1 ? JD : this._defaultNodeLabelFn(DD), this._isCompound && (this._parent[DD] = "\0", this._children[DD] = {}, this._children["\0"][DD] = !0), this._in[DD] = {}, this._preds[DD] = {}, this._out[DD] = {}, this._sucs[DD] = {}, ++this._nodeCount, this)
        }
        node(DD) {
          return this._nodes[DD]
        }
        hasNode(DD) {
          return DD in this._nodes
        }
        removeNode(DD) {
          if (DD in this._nodes) {
            let JD = DD => this.removeEdge(this._edgeObjs[DD]);
            delete this._nodes[DD], this._isCompound && (this._removeFromParentsChildList(DD), delete this._parent[DD], this.children(DD).forEach((DD => {
              this.setParent(DD)
            })), delete this._children[DD]), Object.keys(this._in[DD]).forEach(JD), delete this._in[DD], delete this._preds[DD], Object.keys(this._out[DD]).forEach(JD), delete this._out[DD], delete this._sucs[DD], --this._nodeCount
          }
          return this
        }
        setParent(DD, JD) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === JD) JD = "\0";
          else {
            for (let FD = JD += ""; void 0 !== FD; FD = this.parent(FD))
              if (FD === DD) throw new Error("Setting " + JD + " as parent of " + DD + " would create a cycle");
            this.setNode(JD)
          }
          return this.setNode(DD), this._removeFromParentsChildList(DD), this._parent[DD] = JD, this._children[JD][DD] = !0, this
        }
        parent(DD) {
          if (this._isCompound) {
            let JD = this._parent[DD];
            if ("\0" !== JD) return JD
          }
        }
        children() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let JD = this._children[DD];
            if (JD) return Object.keys(JD)
          } else {
            if ("\0" === DD) return this.nodes();
            if (this.hasNode(DD)) return []
          }
          return []
        }
        predecessors(DD) {
          let JD = this._preds[DD];
          if (JD) return Object.keys(JD)
        }
        successors(DD) {
          let JD = this._sucs[DD];
          if (JD) return Object.keys(JD)
        }
        neighbors(DD) {
          let JD = this.predecessors(DD);
          if (JD) {
            let FD = new Set(JD),
              kD = this.successors(DD);
            if (kD)
              for (let DD of kD) FD.add(DD);
            return Array.from(FD.values())
          }
        }
        isLeaf(DD) {
          var JD;
          let FD;
          return FD = this.isDirected() ? this.successors(DD) : this.neighbors(DD), 0 === (null != (JD = null == FD ? void 0 : FD.length) ? JD : 0)
        }
        filterNodes(DD) {
          let JD = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          JD.setGraph(this.graph()), Object.entries(this._nodes).forEach((FD => {
            let [kD, sD] = FD;
            DD(kD) && JD.setNode(kD, sD)
          })), Object.values(this._edgeObjs).forEach((DD => {
            JD.hasNode(DD.v) && JD.hasNode(DD.w) && JD.setEdge(DD, this.edge(DD))
          }));
          let FD = {},
            kD = DD => {
              let sD = this.parent(DD);
              return !sD || JD.hasNode(sD) ? (FD[DD] = sD, sD) : sD in FD ? FD[sD] : kD(sD)
            };
          return this._isCompound && JD.nodes().forEach((DD => JD.setParent(DD, kD(DD)))), JD
        }
        setDefaultEdgeLabel(DD) {
          return this._defaultEdgeLabelFn = "function" != typeof DD ? () => DD : DD, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(DD, JD) {
          return DD.reduce(((DD, FD) => (void 0 !== JD ? this.setEdge(DD, FD, JD) : this.setEdge(DD, FD), FD))), this
        }
        setEdge(DD, JD, FD, kD) {
          let sD, UD, xD, dD, uD = !1;
          "object" == typeof DD && null !== DD && "v" in DD ? (sD = DD.v, UD = DD.w, xD = DD.name, 2 === arguments.length && (dD = JD, uD = !0)) : (sD = DD, UD = JD, xD = kD, arguments.length > 2 && (dD = FD, uD = !0)), sD = "" + sD, UD = "" + UD, void 0 !== xD && (xD = "" + xD);
          let zD = jD(this._isDirected, sD, UD, xD);
          if (zD in this._edgeLabels) return uD && (this._edgeLabels[zD] = dD), this;
          if (void 0 !== xD && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(sD), this.setNode(UD), this._edgeLabels[zD] = uD ? dD : this._defaultEdgeLabelFn(sD, UD, xD);
          let tD = function(DD, JD, FD, kD) {
            let sD = "" + JD,
              UD = "" + FD;
            if (!DD && sD > UD) {
              let DD = sD;
              sD = UD, UD = DD
            }
            let xD = {
              v: sD,
              w: UD
            };
            return kD && (xD.name = kD), xD
          }(this._isDirected, sD, UD, xD);
          return sD = tD.v, UD = tD.w, Object.freeze(tD), this._edgeObjs[zD] = tD, pD(this._preds[UD], sD), pD(this._sucs[sD], UD), this._in[UD][zD] = tD, this._out[sD][zD] = tD, this._edgeCount++, this
        }
        edge(DD, JD, FD) {
          let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD);
          return this._edgeLabels[kD]
        }
        edgeAsObj(DD, JD, FD) {
          let kD = 1 === arguments.length ? this.edge(DD) : this.edge(DD, JD, FD);
          return "object" != typeof kD || null === kD ? {
            label: kD
          } : kD
        }
        hasEdge(DD, JD, FD) {
          return (1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD)) in this._edgeLabels
        }
        removeEdge(DD, JD, FD) {
          let kD = 1 === arguments.length ? tD(this._isDirected, DD) : jD(this._isDirected, DD, JD, FD),
            sD = this._edgeObjs[kD];
          if (sD) {
            let DD = sD.v,
              JD = sD.w;
            delete this._edgeLabels[kD], delete this._edgeObjs[kD], zD(this._preds[JD], DD), zD(this._sucs[DD], JD), delete this._in[JD][kD], delete this._out[DD][kD], this._edgeCount--
          }
          return this
        }
        inEdges(DD, JD) {
          return this.isDirected() ? this.filterEdges(this._in[DD], DD, JD) : this.nodeEdges(DD, JD)
        }
        outEdges(DD, JD) {
          return this.isDirected() ? this.filterEdges(this._out[DD], DD, JD) : this.nodeEdges(DD, JD)
        }
        nodeEdges(DD, JD) {
          if (DD in this._nodes) return this.filterEdges({
            ...this._in[DD],
            ...this._out[DD]
          }, DD, JD)
        }
        _removeFromParentsChildList(DD) {
          delete this._children[this._parent[DD]][DD]
        }
        filterEdges(DD, JD, FD) {
          if (!DD) return;
          let kD = Object.values(DD);
          return FD ? kD.filter((DD => DD.v === JD && DD.w === FD || DD.v === FD && DD.w === JD)) : kD
        }
      };

    function pD(DD, JD) {
      DD[JD] ? DD[JD]++ : DD[JD] = 1
    }

    function zD(DD, JD) {
      void 0 !== DD[JD] && !--DD[JD] && delete DD[JD]
    }

    function jD(DD, JD, FD, kD) {
      let sD = "" + JD,
        UD = "" + FD;
      if (!DD && sD > UD) {
        let DD = sD;
        sD = UD, UD = DD
      }
      return sD + "\x01" + UD + "\x01" + (void 0 === kD ? "\0" : kD)
    }

    function tD(DD, JD) {
      return jD(DD, JD.v, JD.w, JD.name)
    }

    function eD(DD) {
      let JD = {
          options: {
            directed: DD.isDirected(),
            multigraph: DD.isMultigraph(),
            compound: DD.isCompound()
          },
          nodes: yD(DD),
          edges: hD(DD)
        },
        FD = DD.graph();
      return void 0 !== FD && (JD.value = structuredClone(FD)), JD
    }

    function yD(DD) {
      return DD.nodes().map((JD => {
        let FD = DD.node(JD),
          kD = DD.parent(JD),
          sD = {
            v: JD
          };
        return void 0 !== FD && (sD.value = FD), void 0 !== kD && (sD.parent = kD), sD
      }))
    }

    function hD(DD) {
      return DD.edges().map((JD => {
        let FD = DD.edge(JD),
          kD = {
            v: JD.v,
            w: JD.w
          };
        return void 0 !== JD.name && (kD.name = JD.name), void 0 !== FD && (kD.value = FD), kD
      }))
    }

    function rD(DD) {
      let JD = new uD(DD.options);
      return void 0 !== DD.value && JD.setGraph(DD.value), DD.nodes.forEach((DD => {
        JD.setNode(DD.v, DD.value), DD.parent && JD.setParent(DD.v, DD.parent)
      })), DD.edges.forEach((DD => {
        JD.setEdge({
          v: DD.v,
          w: DD.w,
          name: DD.name
        }, DD.value)
      })), JD
    }
    dD({}, {
      read: () => rD,
      write: () => eD
    });
    var GD = {};
    dD(GD, {
      CycleException: () => bD,
      bellmanFord: () => LD,
      components: () => SD,
      dijkstra: () => qD,
      dijkstraAll: () => ID,
      findCycles: () => CD,
      floydWarshall: () => VD,
      isAcyclic: () => iD,
      postorder: () => YD,
      preorder: () => MD,
      prim: () => ND,
      shortestPaths: () => aD,
      tarjan: () => cD,
      topsort: () => TD
    });
    var BD = () => 1;

    function LD(DD, JD, FD, kD) {
      return function(DD, JD, FD, kD) {
        let sD, UD = {},
          xD = 0,
          dD = DD.nodes(),
          uD = function(DD) {
            let JD = UD[DD.v],
              kD = UD[DD.w];
            if (!JD || !kD) return;
            let xD = FD(DD);
            JD.distance + xD < kD.distance && (UD[DD.w] = {
              distance: JD.distance + xD,
              predecessor: DD.v
            }, sD = !0)
          },
          pD = function() {
            dD.forEach((function(DD) {
              kD(DD).forEach((function(JD) {
                let FD = JD.v === DD ? JD.v : JD.w,
                  kD = FD === JD.v ? JD.w : JD.v;
                uD({
                  v: FD,
                  w: kD
                })
              }))
            }))
          };
        dD.forEach((function(DD) {
          let FD = DD === JD ? 0 : Number.POSITIVE_INFINITY;
          UD[DD] = {
            distance: FD,
            predecessor: ""
          }
        }));
        let zD = dD.length;
        for (let jD = 1; jD < zD && (sD = !1, xD++, pD(), sD); jD++);
        if (xD === zD - 1 && (sD = !1, pD(), sD)) throw new Error("The graph contains a negative weight cycle");
        return UD
      }(DD, String(JD), FD || BD, kD || function(JD) {
        var FD;
        return null != (FD = DD.outEdges(JD)) ? FD : []
      })
    }

    function SD(DD) {
      let JD, FD = {},
        kD = [];

      function sD(kD) {
        var UD, xD;
        kD in FD || (FD[kD] = !0, JD.push(kD), null == (UD = DD.successors(kD)) || UD.forEach(sD), null == (xD = DD.predecessors(kD)) || xD.forEach(sD))
      }
      return DD.nodes().forEach((function(DD) {
        JD = [], sD(DD), JD.length && kD.push(JD)
      })), kD
    }
    var fD = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((DD => DD.key))
        }
        has(DD) {
          return DD in this._keyIndices
        }
        priority(DD) {
          let JD = this._keyIndices[DD];
          if (void 0 !== JD) return this._arr[JD].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(DD, JD) {
          let FD = this._keyIndices,
            kD = String(DD);
          if (!(kD in FD)) {
            let DD = this._arr,
              sD = DD.length;
            return FD[kD] = sD, DD.push({
              key: kD,
              priority: JD
            }), this._decrease(sD), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let DD = this._arr.pop();
          return delete this._keyIndices[DD.key], this._heapify(0), DD.key
        }
        decrease(DD, JD) {
          let FD = this._keyIndices[DD];
          if (void 0 === FD) throw new Error(`Key not found: ${DD}`);
          let kD = this._arr[FD].priority;
          if (JD > kD) throw new Error(`New priority is greater than current priority. Key: ${DD} Old: ${kD} New: ${JD}`);
          this._arr[FD].priority = JD, this._decrease(FD)
        }
        _heapify(DD) {
          let JD = this._arr,
            FD = 2 * DD,
            kD = FD + 1,
            sD = DD;
          FD < JD.length && (sD = JD[FD].priority < JD[sD].priority ? FD : sD, kD < JD.length && (sD = JD[kD].priority < JD[sD].priority ? kD : sD), sD !== DD && (this._swap(DD, sD), this._heapify(sD)))
        }
        _decrease(DD) {
          let JD, FD = this._arr,
            kD = FD[DD].priority;
          for (; 0 !== DD && (JD = DD >> 1, !(FD[JD].priority < kD));) this._swap(DD, JD), DD = JD
        }
        _swap(DD, JD) {
          let FD = this._arr,
            kD = this._keyIndices,
            sD = FD[DD],
            UD = FD[JD];
          FD[DD] = UD, FD[JD] = sD, kD[UD.key] = DD, kD[sD.key] = JD
        }
      },
      nD = () => 1;

    function qD(DD, JD, FD, kD) {
      return function(DD, JD, FD, kD) {
        let sD, UD, xD = {},
          dD = new fD,
          uD = function(DD) {
            let JD = DD.v !== sD ? DD.v : DD.w,
              kD = xD[JD];
            if (!kD) return;
            let uD = FD(DD),
              pD = UD.distance + uD;
            if (uD < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + DD + " Weight: " + uD);
            pD < kD.distance && (kD.distance = pD, kD.predecessor = sD, dD.decrease(JD, pD))
          };
        for (DD.nodes().forEach((function(DD) {
            let FD = DD === JD ? 0 : Number.POSITIVE_INFINITY;
            xD[DD] = {
              distance: FD,
              predecessor: ""
            }, dD.add(DD, FD)
          })); dD.size() > 0;) {
          sD = dD.removeMin();
          let DD = xD[sD];
          if (!DD || DD.distance === Number.POSITIVE_INFINITY) break;
          UD = DD, kD(sD).forEach(uD)
        }
        return xD
      }(DD, String(JD), FD || nD, kD || function(JD) {
        var FD;
        return null != (FD = DD.outEdges(JD)) ? FD : []
      })
    }

    function ID(DD, JD, FD) {
      return DD.nodes().reduce((function(kD, sD) {
        return kD[sD] = qD(DD, sD, JD, FD), kD
      }), {})
    }

    function cD(DD) {
      let JD = 0,
        FD = [],
        kD = {},
        sD = [];

      function UD(xD) {
        var dD;
        let uD = kD[xD] = {
          onStack: !0,
          lowlink: JD,
          index: JD++
        };
        if (FD.push(xD), null == (dD = DD.successors(xD)) || dD.forEach((function(DD) {
            if (DD in kD) {
              let JD = kD[DD];
              null != JD && JD.onStack && (uD.lowlink = Math.min(uD.lowlink, JD.index))
            } else {
              UD(DD);
              let JD = kD[DD];
              JD && (uD.lowlink = Math.min(uD.lowlink, JD.lowlink))
            }
          })), uD.lowlink === uD.index) {
          let DD, JD = [];
          do {
            DD = FD.pop();
            let sD = kD[DD];
            sD && (sD.onStack = !1), JD.push(DD)
          } while (xD !== DD);
          sD.push(JD)
        }
      }
      return DD.nodes().forEach((function(DD) {
        DD in kD || UD(DD)
      })), sD
    }

    function CD(DD) {
      return cD(DD).filter((function(JD) {
        var FD;
        let kD = JD[0];
        return !!kD && (JD.length > 1 || 1 === JD.length && (null != (FD = DD.outEdges(kD, kD)) ? FD : []).length > 0)
      }))
    }
    var ZD = () => 1;

    function VD(DD, JD, FD) {
      return function(DD, JD, FD) {
        let kD = {},
          sD = DD.nodes();
        return sD.forEach((function(DD) {
          let UD = {};
          kD[DD] = UD, UD[DD] = {
            distance: 0,
            predecessor: ""
          }, sD.forEach((function(JD) {
            DD !== JD && (UD[JD] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), FD(DD).forEach((function(FD) {
            let kD = FD.v === DD ? FD.w : FD.v,
              sD = JD(FD);
            UD[kD] = {
              distance: sD,
              predecessor: DD
            }
          }))
        })), sD.forEach((function(DD) {
          let JD = kD[DD];
          JD && sD.forEach((function(FD) {
            let UD = kD[FD];
            UD && sD.forEach((function(FD) {
              let kD = UD[DD],
                sD = JD[FD],
                xD = UD[FD];
              if (kD && sD && xD) {
                let DD = kD.distance + sD.distance;
                DD < xD.distance && (xD.distance = DD, xD.predecessor = sD.predecessor)
              }
            }))
          }))
        })), kD
      }(DD, JD || ZD, FD || function(JD) {
        var FD;
        return null != (FD = DD.outEdges(JD)) ? FD : []
      })
    }
    var bD = class extends Error {
      constructor(DD) {
        super(DD), this.name = "CycleException"
      }
    };

    function TD(DD) {
      let JD = {},
        FD = {},
        kD = [];
      if (DD.sinks().forEach((function sD(UD) {
          var xD;
          if (UD in FD) throw new bD;
          UD in JD || (FD[UD] = !0, JD[UD] = !0, null == (xD = DD.predecessors(UD)) || xD.forEach(sD), delete FD[UD], kD.push(UD))
        })), Object.keys(JD).length !== DD.nodeCount()) throw new bD;
      return kD
    }

    function iD(DD) {
      try {
        TD(DD)
      } catch (JD) {
        if (JD instanceof bD) return !1;
        throw JD
      }
      return !0
    }

    function mD(DD, JD, FD, kD, sD) {
      Array.isArray(JD) || (JD = [JD]);
      let UD = JD => {
          var FD;
          return null != (FD = DD.isDirected() ? DD.successors(JD) : DD.neighbors(JD)) ? FD : []
        },
        xD = {};
      return JD.forEach((function(JD) {
        if (!DD.hasNode(JD)) throw new Error("Graph does not have node: " + JD);
        sD = KD(DD, JD, "post" === FD, xD, UD, kD, sD)
      })), sD
    }

    function KD(DD, JD, FD, kD, sD, UD, xD) {
      return JD in kD || (kD[JD] = !0, FD || (xD = UD(xD, JD)), sD(JD).forEach((function(JD) {
        xD = KD(DD, JD, FD, kD, sD, UD, xD)
      })), FD && (xD = UD(xD, JD))), xD
    }

    function ED(DD, JD, FD) {
      return mD(DD, JD, FD, (function(DD, JD) {
        return DD.push(JD), DD
      }), [])
    }

    function YD(DD, JD) {
      return ED(DD, JD, "post")
    }

    function MD(DD, JD) {
      return ED(DD, JD, "pre")
    }

    function ND(DD, JD) {
      var FD;
      let kD, sD = new uD,
        UD = {},
        xD = new fD;

      function dD(DD) {
        let FD = DD.v === kD ? DD.w : DD.v,
          sD = xD.priority(FD);
        if (void 0 !== sD) {
          let dD = JD(DD);
          dD < sD && (UD[FD] = kD, xD.decrease(FD, dD))
        }
      }
      if (0 === DD.nodeCount()) return sD;
      DD.nodes().forEach((function(DD) {
        xD.add(DD, Number.POSITIVE_INFINITY), sD.setNode(DD)
      }));
      let pD = DD.nodes()[0];
      void 0 !== pD && xD.decrease(pD, 0);
      let zD = !1;
      for (; xD.size() > 0;) {
        if (kD = xD.removeMin(), kD in UD) sD.setEdge(kD, UD[kD]);
        else {
          if (zD) throw new Error("Input graph is not connected: " + DD);
          zD = !0
        }
        null == (FD = DD.nodeEdges(kD)) || FD.forEach(dD)
      }
      return sD
    }

    function aD(DD, JD, FD, kD) {
      return function(DD, JD, FD, kD) {
        if (void 0 === FD) return qD(DD, JD, FD, kD);
        let sD = !1,
          UD = DD.nodes();
        for (let xD = 0; xD < UD.length; xD++) {
          let dD = UD[xD];
          if (void 0 === dD) continue;
          let uD = kD(dD);
          for (let DD = 0; DD < uD.length; DD++) {
            let JD = uD[DD];
            if (!JD) continue;
            let kD = JD.v === dD ? JD.v : JD.w;
            FD({
              v: kD,
              w: kD === JD.v ? JD.w : JD.v
            }) < 0 && (sD = !0)
          }
          if (sD) return LD(DD, JD, FD, kD)
        }
        return qD(DD, JD, FD, kD)
      }(DD, JD, FD, null != kD ? kD : JD => {
        var FD;
        return null != (FD = DD.outEdges(JD)) ? FD : []
      })
    }
    var RD = uD;

    function HD(DD, JD, FD, kD) {
      let sD = kD;
      for (; DD.hasNode(sD);) sD = AD(kD);
      return FD.dummy = JD, DD.setNode(sD, FD), sD
    }

    function oD(DD) {
      let JD = new RD({
        multigraph: DD.isMultigraph()
      }).setGraph(DD.graph());
      return DD.nodes().forEach((FD => {
        DD.children(FD).length || JD.setNode(FD, DD.node(FD))
      })), DD.edges().forEach((FD => {
        JD.setEdge(FD, DD.edge(FD))
      })), JD
    }

    function gD(DD, JD) {
      let FD, kD, sD = DD.x,
        UD = DD.y,
        xD = JD.x - sD,
        dD = JD.y - UD,
        uD = DD.width / 2,
        pD = DD.height / 2;
      if (!xD && !dD) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(dD) * uD > Math.abs(xD) * pD ? (dD < 0 && (pD = -pD), FD = pD * xD / dD, kD = pD) : (xD < 0 && (uD = -uD), FD = uD, kD = uD * dD / xD), {
        x: sD + FD,
        y: UD + kD
      }
    }

    function vD(DD) {
      let JD = DJ(QD(DD) + 1).map((() => []));
      return DD.nodes().forEach((FD => {
        let kD = DD.node(FD),
          sD = kD.rank;
        void 0 !== sD && (JD[sD] || (JD[sD] = []), JD[sD][kD.order] = FD)
      })), JD
    }

    function PD(DD, JD, FD, kD) {
      let sD = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (sD.rank = FD, sD.order = kD), HD(DD, "border", sD, JD)
    }
    var lD = 65535;

    function OD(DD, JD) {
      if (JD.length > lD) {
        let FD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lD,
            FD = [];
          for (let kD = 0; kD < DD.length; kD += JD) {
            let sD = DD.slice(kD, kD + JD);
            FD.push(sD)
          }
          return FD
        }(JD);
        return DD(...FD.map((JD => DD(...JD))))
      }
      return DD(...JD)
    }

    function QD(DD) {
      let JD = DD.nodes().map((JD => {
        let FD = DD.node(JD).rank;
        return void 0 === FD ? Number.MIN_VALUE : FD
      }));
      return OD(Math.max, JD)
    }

    function XD(DD, JD) {
      let FD = Date.now();
      try {
        return JD()
      } finally {
        console.log(DD + " time: " + (Date.now() - FD) + "ms")
      }
    }

    function wD(DD, JD) {
      return JD()
    }
    var WD = 0;

    function AD(DD) {
      return DD + "" + ++WD
    }

    function DJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == JD && (JD = DD, DD = 0);
      let kD = DD => DD < JD;
      FD < 0 && (kD = DD => JD < DD);
      let sD = [];
      for (let UD = DD; kD(UD); UD += FD) sD.push(UD);
      return sD
    }

    function JJ(DD, JD) {
      let FD = {};
      for (let kD of JD) void 0 !== DD[kD] && (FD[kD] = DD[kD]);
      return FD
    }

    function FJ(DD, JD) {
      let FD;
      return FD = "string" == typeof JD ? DD => DD[JD] : JD, Object.entries(DD).reduce(((DD, JD) => {
        let [kD, sD] = JD;
        return DD[kD] = FD(sD, kD), DD
      }), {})
    }
    var kJ = "\0";

    function sJ(DD, JD, FD) {
      var kD, sD, UD, xD, dD, uD;
      if (!(DD && JD && FD && "edge" === JD.dummy && "edge" === FD.dummy && JD.edgeObj && FD.edgeObj && DD[JD.edgeObj.v] && DD[FD.edgeObj.v] && DD[JD.edgeObj.w] && DD[FD.edgeObj.w])) return 0;
      let pD = !0;
      JD.edgeObj.w === FD.edgeObj.w && (pD = !1);
      let zD = pD ? null != (sD = null == (kD = DD[JD.edgeObj.v]) ? void 0 : kD.rank) ? sD : NaN : null != (xD = null == (UD = DD[JD.edgeObj.w]) ? void 0 : UD.rank) ? xD : NaN,
        jD = Object.entries(DD).find((DD => {
          var FD, kD;
          return (null == (FD = DD[1].edgeObj) ? void 0 : FD.v) === JD.edgeObj.v && (null == (kD = DD[1].edgeObj) ? void 0 : kD.w) === JD.edgeObj.w && DD[1].rank === zD
        })),
        tD = Object.entries(DD).find((DD => {
          var JD, kD;
          return (null == (JD = DD[1].edgeObj) ? void 0 : JD.v) === FD.edgeObj.v && (null == (kD = DD[1].edgeObj) ? void 0 : kD.w) === FD.edgeObj.w && DD[1].rank === zD
        }));
      if (!jD || !tD) return 0;
      let eD = null != (dD = jD[1].order) ? dD : NaN,
        yD = null != (uD = tD[1].order) ? uD : NaN;
      return isNaN(eD - yD) ? 0 : eD - yD
    }
    var UJ = "3.1.1";

    function xJ(DD) {
      DD._prev._next = DD._next, DD._next._prev = DD._prev, delete DD._next, delete DD._prev
    }

    function dJ(DD, JD) {
      if ("_next" !== DD && "_prev" !== DD) return JD
    }
    var uJ = class {
        constructor() {
          sD(this, "_sentinel");
          let DD = {};
          DD._next = DD._prev = DD, this._sentinel = DD
        }
        dequeue() {
          let DD = this._sentinel,
            JD = DD._prev;
          if (JD !== DD) return xJ(JD), JD
        }
        enqueue(DD) {
          let JD = this._sentinel;
          DD._prev && DD._next && xJ(DD), DD._next = JD._next, JD._next._prev = DD, JD._next = DD, DD._prev = JD
        }
        toString() {
          let DD = [],
            JD = this._sentinel,
            FD = JD._prev;
          for (; FD !== JD;) DD.push(JSON.stringify(FD, dJ)), FD = FD._prev;
          return "[" + DD.join(", ") + "]"
        }
      },
      pJ = () => 1;

    function zJ(DD, JD) {
      if (DD.nodeCount() <= 1) return [];
      let FD = function(DD, JD) {
        let FD = new RD,
          kD = 0,
          sD = 0;
        DD.nodes().forEach((DD => {
          FD.setNode(DD, {
            v: DD,
            in: 0,
            out: 0
          })
        })), DD.edges().forEach((DD => {
          let UD = FD.edge(DD.v, DD.w) || 0,
            xD = JD(DD),
            dD = UD + xD;
          FD.setEdge(DD.v, DD.w, dD);
          let uD = FD.node(DD.v),
            pD = FD.node(DD.w);
          sD = Math.max(sD, uD.out += xD), kD = Math.max(kD, pD.in += xD)
        }));
        let UD = function(DD) {
            let JD = [];
            for (let FD = 0; FD < DD; FD++) JD.push(FD);
            return JD
          }(sD + kD + 3).map((() => new uJ)),
          xD = kD + 1;
        return FD.nodes().forEach((DD => {
          tJ(UD, xD, FD.node(DD))
        })), {
          graph: FD,
          buckets: UD,
          zeroIdx: xD
        }
      }(DD, JD || pJ);
      return function(DD, JD, FD) {
        var kD;
        let sD, UD = [],
          xD = JD[JD.length - 1],
          dD = JD[0];
        for (; DD.nodeCount();) {
          for (; sD = dD.dequeue();) jJ(DD, JD, FD, sD);
          for (; sD = xD.dequeue();) jJ(DD, JD, FD, sD);
          if (DD.nodeCount())
            for (let xD = JD.length - 2; xD > 0; --xD)
              if (sD = null == (kD = JD[xD]) ? void 0 : kD.dequeue(), sD) {
                UD = UD.concat(jJ(DD, JD, FD, sD, !0) || []);
                break
              }
        }
        return UD
      }(FD.graph, FD.buckets, FD.zeroIdx).flatMap((JD => DD.outEdges(JD.v, JD.w) || []))
    }

    function jJ(DD, JD, FD, kD, sD) {
      let UD = [],
        xD = sD ? UD : void 0;
      return (DD.inEdges(kD.v) || []).forEach((kD => {
        let xD = DD.edge(kD),
          dD = DD.node(kD.v);
        sD && UD.push({
          v: kD.v,
          w: kD.w
        }), dD.out -= xD, tJ(JD, FD, dD)
      })), (DD.outEdges(kD.v) || []).forEach((kD => {
        let sD = DD.edge(kD),
          UD = kD.w,
          xD = DD.node(UD);
        xD.in -= sD, tJ(JD, FD, xD)
      })), DD.removeNode(kD.v), xD
    }

    function tJ(DD, JD, FD) {
      var kD, sD, UD;
      FD.out ? FD.in ? null == (UD = DD[FD.out - FD.in + JD]) || UD.enqueue(FD) : null == (sD = DD[DD.length - 1]) || sD.enqueue(FD) : null == (kD = DD[0]) || kD.enqueue(FD)
    }

    function eJ(DD, JD) {
      var FD;
      ("greedy" === DD.graph().acyclicer ? zJ(DD, (FD = DD, DD => FD.edge(DD).weight)) : function(DD, JD) {
        let FD = [],
          kD = {},
          sD = {};

        function UD(JD) {
          Object.hasOwn(sD, JD) || (sD[JD] = !0, kD[JD] = !0, DD.outEdges(JD).forEach((DD => {
            Object.hasOwn(kD, DD.w) ? FD.push(DD) : UD(DD.w)
          })), delete kD[JD])
        }

        function xD(UD) {
          var dD;
          Object.hasOwn(sD, UD) || (sD[UD] = !0, kD[UD] = !0, null == (dD = DD.outEdges(UD)) || dD.forEach((sD => {
            var dD, uD;
            Object.hasOwn(kD, sD.w) || (null == (dD = JD.node(UD)) ? void 0 : dD.rank) > (null == (uD = JD.node(sD.w)) ? void 0 : uD.rank) && function(DD, JD, FD) {
              let kD = new Set;

              function sD(JD) {
                var UD;
                if (DD.sources().includes(JD)) return !0;
                kD.add(JD);
                for (let xD of null != (UD = DD.inEdges(JD)) ? UD : [])
                  if ((xD.v !== FD.v || xD.w !== FD.w) && !kD.has(xD.v) && sD(xD.v)) return !0;
                return !1
              }
              return sD(JD)
            }(DD, sD.w, sD) ? FD.push(sD) : xD(sD.w)
          })), delete kD[UD])
        }
        let dD = UD;
        return JD && "function" == typeof JD.node && (dD = xD), DD.sources().forEach(dD), DD.nodes().forEach(dD), FD
      }(DD, null != JD ? JD : null)).forEach((JD => {
        let FD = DD.edge(JD);
        DD.removeEdge(JD), FD.forwardName = JD.name, FD.reversed = !0, DD.setEdge(JD.w, JD.v, FD, AD("rev"))
      }))
    }

    function yJ(DD) {
      DD.graph().dummyChains = [], DD.edges().forEach((JD => function(DD, JD) {
        let FD, kD, sD, UD = JD.v,
          xD = DD.node(UD).rank,
          dD = JD.w,
          uD = DD.node(dD).rank,
          pD = JD.name,
          zD = DD.edge(JD),
          jD = zD.labelRank;
        if (uD === xD + 1) return;
        for (DD.removeEdge(JD), sD = 0, ++xD; xD < uD; ++sD, ++xD) zD.points = [], kD = {
          width: 0,
          height: 0,
          edgeLabel: zD,
          edgeObj: JD,
          rank: xD
        }, FD = HD(DD, "edge", kD, "_d"), xD === jD && (kD.width = zD.width, kD.height = zD.height, kD.dummy = "edge-label", kD.labelpos = zD.labelpos), DD.setEdge(UD, FD, {
          weight: zD.weight
        }, pD), 0 === sD && DD.graph().dummyChains.push(FD), UD = FD;
        DD.setEdge(UD, dD, {
          weight: zD.weight
        }, pD)
      }(DD, JD)))
    }

    function hJ(DD) {
      let JD = {};
      DD.sources().forEach((function FD(kD) {
        let sD = DD.node(kD);
        if (Object.hasOwn(JD, kD)) return sD.rank;
        JD[kD] = !0;
        let UD = DD.outEdges(kD),
          xD = UD ? UD.map((JD => null == JD ? Number.POSITIVE_INFINITY : FD(JD.w) - DD.edge(JD).minlen)) : [],
          dD = OD(Math.min, xD);
        return dD === Number.POSITIVE_INFINITY && (dD = 0), sD.rank = dD
      }))
    }

    function rJ(DD, JD) {
      return DD.node(JD.w).rank - DD.node(JD.v).rank - DD.edge(JD).minlen
    }
    var GJ = function(DD) {
      let JD = new RD({
          directed: !1
        }),
        FD = DD.nodes();
      if (0 === FD.length) throw new Error("Graph must have at least one node");
      let kD, sD, UD = FD[0],
        xD = DD.nodeCount();
      for (JD.setNode(UD, {}); BJ(JD, DD) < xD && (kD = LJ(JD, DD), kD);) sD = JD.hasNode(kD.v) ? rJ(DD, kD) : -rJ(DD, kD), SJ(JD, DD, sD);
      return JD
    };

    function BJ(DD, JD) {
      return DD.nodes().forEach((function FD(kD) {
        let sD = JD.nodeEdges(kD);
        sD && sD.forEach((sD => {
          let UD = sD.v,
            xD = kD === UD ? sD.w : UD;
          !DD.hasNode(xD) && !rJ(JD, sD) && (DD.setNode(xD, {}), DD.setEdge(kD, xD, {}), FD(xD))
        }))
      })), DD.nodeCount()
    }

    function LJ(DD, JD) {
      return JD.edges().reduce(((FD, kD) => {
        let sD = Number.POSITIVE_INFINITY;
        return DD.hasNode(kD.v) !== DD.hasNode(kD.w) && (sD = rJ(JD, kD)), sD < FD[0] ? [sD, kD] : FD
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function SJ(DD, JD, FD) {
      DD.nodes().forEach((DD => JD.node(DD).rank += FD))
    }
    var {
      preorder: fJ,
      postorder: nJ
    } = GD, qJ = IJ;

    function IJ(DD) {
      DD = function(DD) {
        let JD = (new RD).setGraph(DD.graph());
        return DD.nodes().forEach((FD => JD.setNode(FD, DD.node(FD)))), DD.edges().forEach((FD => {
          let kD = JD.edge(FD.v, FD.w) || {
              weight: 0,
              minlen: 1
            },
            sD = DD.edge(FD);
          JD.setEdge(FD.v, FD.w, {
            weight: kD.weight + sD.weight,
            minlen: Math.max(kD.minlen, sD.minlen)
          })
        })), JD
      }(DD), hJ(DD);
      let JD, FD, kD = GJ(DD);
      for (ZJ(kD), cJ(kD, DD); JD = bJ(kD);) FD = TJ(kD, DD, JD), iJ(kD, DD, JD, FD)
    }

    function cJ(DD, JD) {
      let FD = nJ(DD, DD.nodes());
      FD = FD.slice(0, FD.length - 1), FD.forEach((FD => function(DD, JD, FD) {
        let kD = DD.node(FD).parent,
          sD = DD.edge(FD, kD);
        sD.cutvalue = CJ(DD, JD, FD)
      }(DD, JD, FD)))
    }

    function CJ(DD, JD, FD) {
      let kD = DD.node(FD).parent,
        sD = !0,
        UD = JD.edge(FD, kD),
        xD = 0;
      UD || (sD = !1, UD = JD.edge(kD, FD)), xD = UD.weight;
      let dD = JD.nodeEdges(FD);
      return dD && dD.forEach((UD => {
        let dD = UD.v === FD,
          uD = dD ? UD.w : UD.v;
        if (uD !== kD) {
          let kD = dD === sD,
            pD = JD.edge(UD).weight;
          if (xD += kD ? pD : -pD, function(DD, JD, FD) {
              return DD.hasEdge(JD, FD)
            }(DD, FD, uD)) {
            let JD = DD.edge(FD, uD).cutvalue;
            xD += kD ? -JD : JD
          }
        }
      })), xD
    }

    function ZJ(DD, JD) {
      arguments.length < 2 && (JD = DD.nodes()[0]), VJ(DD, {}, 1, JD)
    }

    function VJ(DD, JD, FD, kD, sD) {
      let UD = FD,
        xD = DD.node(kD);
      JD[kD] = !0;
      let dD = DD.neighbors(kD);
      return dD && dD.forEach((sD => {
        Object.hasOwn(JD, sD) || (FD = VJ(DD, JD, FD, sD, kD))
      })), xD.low = UD, xD.lim = FD++, sD ? xD.parent = sD : delete xD.parent, FD
    }

    function bJ(DD) {
      return DD.edges().find((JD => DD.edge(JD).cutvalue < 0))
    }

    function TJ(DD, JD, FD) {
      let kD = FD.v,
        sD = FD.w;
      JD.hasEdge(kD, sD) || (kD = FD.w, sD = FD.v);
      let UD = DD.node(kD),
        xD = DD.node(sD),
        dD = UD,
        uD = !1;
      return UD.lim > xD.lim && (dD = xD, uD = !0), JD.edges().filter((JD => uD === mJ(DD, DD.node(JD.v), dD) && uD !== mJ(DD, DD.node(JD.w), dD))).reduce(((DD, FD) => rJ(JD, FD) < rJ(JD, DD) ? FD : DD))
    }

    function iJ(DD, JD, FD, kD) {
      let sD = FD.v,
        UD = FD.w;
      DD.removeEdge(sD, UD), DD.setEdge(kD.v, kD.w, {}), ZJ(DD), cJ(DD, JD),
        function(DD, JD) {
          let FD = DD.nodes().find((JD => !DD.node(JD).parent));
          if (!FD) return;
          let kD = fJ(DD, [FD]);
          kD = kD.slice(1), kD.forEach((FD => {
            let kD = DD.node(FD).parent,
              sD = JD.edge(FD, kD),
              UD = !1;
            sD || (sD = JD.edge(kD, FD), UD = !0), JD.node(FD).rank = JD.node(kD).rank + (UD ? sD.minlen : -sD.minlen)
          }))
        }(DD, JD)
    }

    function mJ(DD, JD, FD) {
      return FD.low <= JD.lim && JD.lim <= FD.lim
    }
    IJ.initLowLimValues = ZJ, IJ.initCutValues = cJ, IJ.calcCutValue = CJ, IJ.leaveEdge = bJ, IJ.enterEdge = TJ, IJ.exchangeEdges = iJ;
    var KJ = function(DD) {
      let JD = DD.graph().ranker;
      if ("function" == typeof JD) return JD(DD);
      switch (JD) {
        case "network-simplex":
        default:
          YJ(DD);
          break;
        case "tight-tree":
          ! function(DD) {
            hJ(DD), GJ(DD)
          }(DD);
          break;
        case "longest-path":
          EJ(DD);
        case "none":
      }
    };
    var EJ = hJ;

    function YJ(DD) {
      qJ(DD)
    }
    var MJ = function(DD) {
      let JD = function(DD) {
          let JD = {},
            FD = 0;

          function kD(sD) {
            let UD = FD;
            DD.children(sD).forEach(kD), JD[sD] = {
              low: UD,
              lim: FD++
            }
          }
          return DD.children(kJ).forEach(kD), JD
        }(DD),
        FD = DD.graph();
      if (!Array.isArray(FD.dummyChains)) return;
      FD.dummyChains.forEach((FD => {
        let kD = DD.node(FD),
          sD = kD.edgeObj,
          UD = function(DD, JD, FD, kD) {
            let sD, UD = [],
              xD = [],
              dD = Math.min(JD[FD].low, JD[kD].low),
              uD = Math.max(JD[FD].lim, JD[kD].lim);
            sD = FD;
            do {
              sD = DD.parent(sD), UD.push(sD)
            } while (sD && (JD[sD].low > dD || uD > JD[sD].lim));
            let pD = sD,
              zD = kD;
            for (;
              (zD = DD.parent(zD)) !== pD;) xD.push(zD);
            return {
              path: UD.concat(xD.reverse()),
              lca: pD
            }
          }(DD, JD, sD.v, sD.w),
          xD = UD.path,
          dD = UD.lca,
          uD = 0,
          pD = xD[uD],
          zD = !0;
        for (; FD !== sD.w;) {
          if (kD = DD.node(FD), zD) {
            for (;
              (pD = xD[uD]) !== dD && DD.node(pD).maxRank < kD.rank;) uD++;
            pD === dD && (zD = !1)
          }
          if (!zD) {
            for (; uD < xD.length - 1 && DD.node(xD[uD + 1]).minRank <= kD.rank;) uD++;
            pD = xD[uD]
          }
          void 0 !== pD && DD.setParent(FD, pD), FD = DD.successors(FD)[0]
        }
      }))
    };

    function NJ(DD) {
      let JD = HD(DD, "root", {}, "_root"),
        FD = function(DD) {
          let JD = {};

          function FD(kD, sD) {
            let UD = DD.children(kD);
            UD && UD.length && UD.forEach((DD => FD(DD, sD + 1))), JD[kD] = sD
          }
          return DD.children(kJ).forEach((DD => FD(DD, 1))), JD
        }(DD),
        kD = Object.values(FD),
        sD = OD(Math.max, kD) - 1,
        UD = 2 * sD + 1;
      DD.graph().nestingRoot = JD, DD.edges().forEach((JD => DD.edge(JD).minlen *= UD));
      let xD = function(DD) {
        return DD.edges().reduce(((JD, FD) => JD + DD.edge(FD).weight), 0)
      }(DD) + 1;
      DD.children(kJ).forEach((kD => {
        aJ(DD, JD, UD, xD, sD, FD, kD)
      })), DD.graph().nodeRankFactor = UD
    }

    function aJ(DD, JD, FD, kD, sD, UD, xD) {
      var dD;
      let uD = DD.children(xD);
      if (!uD.length) return void(xD !== JD && DD.setEdge(JD, xD, {
        weight: 0,
        minlen: FD
      }));
      let pD = PD(DD, "_bt"),
        zD = PD(DD, "_bb"),
        jD = DD.node(xD);
      DD.setParent(pD, xD), jD.borderTop = pD, DD.setParent(zD, xD), jD.borderBottom = zD, uD.forEach((dD => {
        var uD;
        aJ(DD, JD, FD, kD, sD, UD, dD);
        let jD = DD.node(dD),
          tD = jD.borderTop ? jD.borderTop : dD,
          eD = jD.borderBottom ? jD.borderBottom : dD,
          yD = jD.borderTop ? kD : 2 * kD,
          hD = tD !== eD ? 1 : sD - (null != (uD = UD[xD]) ? uD : 0) + 1;
        DD.setEdge(pD, tD, {
          weight: yD,
          minlen: hD,
          nestingEdge: !0
        }), DD.setEdge(eD, zD, {
          weight: yD,
          minlen: hD,
          nestingEdge: !0
        })
      })), DD.parent(xD) || DD.setEdge(JD, pD, {
        weight: 0,
        minlen: sD + (null != (dD = UD[xD]) ? dD : 0)
      })
    }
    var RJ = function(DD) {
      DD.children(kJ).forEach((function JD(FD) {
        let kD = DD.children(FD),
          sD = DD.node(FD);
        if (kD.length && kD.forEach(JD), sD && Object.hasOwn(sD, "minRank")) {
          sD.borderLeft = [], sD.borderRight = [];
          for (let JD = sD.minRank, kD = sD.maxRank + 1; JD < kD; ++JD) HJ(DD, "borderLeft", "_bl", FD, sD, JD), HJ(DD, "borderRight", "_br", FD, sD, JD)
        }
      }))
    };

    function HJ(DD, JD, FD, kD, sD, UD) {
      let xD = {
          width: 0,
          height: 0,
          rank: UD,
          borderType: JD
        },
        dD = sD[JD][UD - 1],
        uD = HD(DD, "border", xD, FD);
      sD[JD][UD] = uD, DD.setParent(uD, kD), dD && DD.setEdge(dD, uD, {
        weight: 1
      })
    }

    function oJ(DD) {
      var JD;
      let FD = null == (JD = DD.graph().rankdir) ? void 0 : JD.toLowerCase();
      ("bt" === FD || "rl" === FD) && function(DD) {
        DD.nodes().forEach((JD => PJ(DD.node(JD)))), DD.edges().forEach((JD => {
          var FD;
          let kD = DD.edge(JD);
          null == (FD = kD.points) || FD.forEach(PJ), Object.hasOwn(kD, "y") && PJ(kD)
        }))
      }(DD), ("lr" === FD || "rl" === FD) && (function(DD) {
        DD.nodes().forEach((JD => lJ(DD.node(JD)))), DD.edges().forEach((JD => {
          var FD;
          let kD = DD.edge(JD);
          null == (FD = kD.points) || FD.forEach(lJ), Object.hasOwn(kD, "x") && lJ(kD)
        }))
      }(DD), gJ(DD))
    }

    function gJ(DD) {
      DD.nodes().forEach((JD => vJ(DD.node(JD)))), DD.edges().forEach((JD => vJ(DD.edge(JD))))
    }

    function vJ(DD) {
      let JD = DD.width;
      DD.width = DD.height, DD.height = JD
    }

    function PJ(DD) {
      DD.y = -DD.y
    }

    function lJ(DD) {
      let JD = DD.x;
      DD.x = DD.y, DD.y = JD
    }

    function OJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FD = {},
        kD = DD.nodes().filter((JD => !DD.children(JD).length)),
        sD = kD.map((JD => DD.node(JD).rank)),
        UD = DJ(OD(Math.max, sD) + 1).map((() => []));
      return kD.sort(((JD, FD) => DD.node(JD).rank - DD.node(FD).rank)).forEach((function kD(sD) {
        if (FD[sD]) return;
        FD[sD] = !0;
        let xD = DD.node(sD);
        UD[xD.rank].push(sD);
        let dD = DD.successors(sD);
        dD && [...dD].sort(((FD, kD) => function(FD, kD) {
          let sD = DD.node(FD),
            UD = DD.node(kD);
          return sJ(JD, sD, UD)
        }(FD, kD))).forEach(kD)
      })), UD
    }

    function QJ(DD, JD) {
      let FD = 0;
      for (let kD = 1; kD < JD.length; ++kD) FD += XJ(DD, JD[kD - 1], JD[kD]);
      return FD
    }

    function XJ(DD, JD, FD) {
      let kD = function(DD, JD) {
          return DD.reduce(((DD, FD, kD) => (DD[FD] = JD[kD], DD)), {})
        }(FD, FD.map(((DD, JD) => JD))),
        sD = JD.flatMap((JD => {
          let FD = DD.outEdges(JD);
          return FD ? FD.map((JD => ({
            pos: kD[JD.w],
            weight: DD.edge(JD).weight
          }))).sort(((DD, JD) => DD.pos - JD.pos)) : []
        })),
        UD = 1;
      for (; UD < FD.length;) UD <<= 1;
      let xD = 2 * UD - 1;
      UD -= 1;
      let dD = new Array(xD).fill(0),
        uD = 0;
      return sD.forEach((DD => {
        let JD = DD.pos + UD;
        dD[JD] += DD.weight;
        let FD = 0;
        for (; JD > 0;) JD % 2 && (FD += dD[JD + 1]), JD = JD - 1 >> 1, dD[JD] += DD.weight;
        uD += DD.weight * FD
      })), uD
    }

    function wJ(DD, JD) {
      let FD = {};
      return DD.forEach(((DD, JD) => {
          let kD = {
            indegree: 0,
            in: [],
            out: [],
            vs: [DD.v],
            i: JD
          };
          void 0 !== DD.barycenter && (kD.barycenter = DD.barycenter, kD.weight = DD.weight), FD[DD.v] = kD
        })), JD.edges().forEach((DD => {
          let JD = FD[DD.v],
            kD = FD[DD.w];
          void 0 !== JD && void 0 !== kD && (kD.indegree++, JD.out.push(kD))
        })),
        function(DD) {
          let JD = [];

          function FD(DD) {
            return JD => {
              JD.merged || (void 0 === JD.barycenter || void 0 === DD.barycenter || JD.barycenter >= DD.barycenter) && function(DD, JD) {
                let FD = 0,
                  kD = 0;
                DD.weight && (FD += DD.barycenter * DD.weight, kD += DD.weight), JD.weight && (FD += JD.barycenter * JD.weight, kD += JD.weight), DD.vs = JD.vs.concat(DD.vs), DD.barycenter = FD / kD, DD.weight = kD, DD.i = Math.min(JD.i, DD.i), JD.merged = !0
              }(DD, JD)
            }
          }

          function kD(JD) {
            return FD => {
              FD.in.push(JD), 0 === --FD.indegree && DD.push(FD)
            }
          }
          for (; DD.length;) {
            let sD = DD.pop();
            JD.push(sD), sD.in.reverse().forEach(FD(sD)), sD.out.forEach(kD(sD))
          }
          return JD.filter((DD => !DD.merged)).map((DD => JJ(DD, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(FD).filter((DD => !DD.indegree)))
    }

    function WJ(DD, JD, FD, kD, sD) {
      let UD = {},
        xD = null,
        dD = null,
        uD = sD;
      "boolean" == typeof JD ? (uD = JD, UD = {}) : JD && (UD = JD, xD = null != FD ? FD : null, dD = null != kD ? kD : null);
      let pD = function(DD, JD) {
          let FD = {
            lhs: [],
            rhs: []
          };
          return DD.forEach((DD => {
            JD(DD) ? FD.lhs.push(DD) : FD.rhs.push(DD)
          })), FD
        }(DD, (DD => Object.hasOwn(DD, "barycenter"))),
        zD = pD.lhs,
        jD = pD.rhs.sort(((DD, JD) => JD.i - DD.i)),
        tD = [],
        eD = 0,
        yD = 0,
        hD = 0;
      zD.sort(function(DD, JD, FD) {
        return (kD, sD) => {
          if (kD.barycenter < sD.barycenter) return -1;
          if (kD.barycenter > sD.barycenter) return 1;
          if (DD && ("string" == typeof kD.vs[0] || "string" == typeof sD.vs[0])) {
            let FD = DD.node(kD.vs[0]),
              UD = DD.node(sD.vs[0]),
              xD = sJ(JD, FD, UD);
            if (0 !== xD) return xD
          }
          return FD ? sD.i - kD.i : kD.i - sD.i
        }
      }(dD, xD, !!uD));
      for (let [GD, BD] of Object.entries(UD)) {
        let DD = zD.findIndex((DD => DD.vs[0] === GD));
        zD.splice(DD + 1, 0, BD)
      }
      hD = AJ(tD, jD, hD), zD.forEach((DD => {
        hD += DD.vs.length, tD.push(DD.vs), eD += DD.barycenter * DD.weight, yD += DD.weight, hD = AJ(tD, jD, hD)
      }));
      let rD = {
        vs: tD.flat(1)
      };
      return yD && (rD.barycenter = eD / yD, rD.weight = yD), rD
    }

    function AJ(DD, JD, FD) {
      let kD;
      for (; JD.length && (kD = JD[JD.length - 1]).i <= FD;) JD.pop(), DD.push(kD.vs), FD++;
      return FD
    }

    function DF(DD, JD, FD, kD, sD) {
      var UD, xD, dD, uD, pD, zD, jD, tD, eD, yD, hD;
      let rD = null,
        GD = sD;
      "boolean" == typeof kD ? (GD = kD, rD = null) : void 0 !== kD && (rD = kD);
      let BD = DD.children(JD),
        LD = DD.node(JD),
        SD = LD ? LD.borderLeft : void 0,
        fD = LD ? LD.borderRight : void 0,
        nD = {};
      SD && (BD = BD.filter((DD => DD !== SD && DD !== fD)));
      let qD = function(DD) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((JD => {
          let FD = DD.inEdges(JD);
          if (!FD || !FD.length) return {
            v: JD
          };
          {
            let kD = FD.reduce(((JD, FD) => {
              let kD = DD.edge(FD),
                sD = DD.node(FD.v);
              return {
                sum: JD.sum + kD.weight * sD.order,
                weight: JD.weight + kD.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: JD,
              barycenter: kD.sum / kD.weight,
              weight: kD.weight
            }
          }
        }))
      }(DD, BD);
      qD.forEach((JD => {
        if (DD.children(JD.v).length) {
          let {
            result: kD
          } = DF(DD, JD.v, FD, rD, GD);
          nD[JD.v] = kD, Object.hasOwn(kD, "barycenter") && function(DD, JD) {
            void 0 !== DD.barycenter ? (DD.barycenter = (DD.barycenter * DD.weight + JD.barycenter * JD.weight) / (DD.weight + JD.weight), DD.weight += JD.weight) : (DD.barycenter = JD.barycenter, DD.weight = JD.weight)
          }(JD, kD)
        }
      }));
      let ID = wJ(qD, FD);
      ! function(DD, JD) {
        DD.forEach((DD => {
          DD.vs = DD.vs.flatMap((DD => JD[DD] ? JD[DD].vs : DD))
        }))
      }(ID, nD);
      let cD = {},
        CD = !1;
      for (let VD = 0; VD < ID.length; VD++)
        for (let JD = VD + 1; JD < ID.length; JD++)
          if (ID[VD] && ID[JD] && null != (UD = ID[VD]) && UD.barycenter && null != (xD = ID[JD]) && xD.barycenter && (null == (dD = ID[VD]) ? void 0 : dD.barycenter) === ID[JD].barycenter) {
            let FD = null != (pD = null == (uD = ID[VD]) ? void 0 : uD.vs[0]) ? pD : "",
              kD = null != (jD = null == (zD = ID[JD]) ? void 0 : zD.vs[0]) ? jD : "",
              sD = DD.node(FD),
              UD = DD.node(kD);
            if ("edge" === sD.dummy && "edge" === UD.dummy && (null == (tD = sD.edgeObj) ? void 0 : tD.v) === (null == (eD = UD.edgeObj) ? void 0 : eD.v) && (null == (yD = sD.edgeObj) ? void 0 : yD.w) === (null == (hD = UD.edgeObj) ? void 0 : hD.w)) {
              if (sD.edgeLabel.reversed) {
                cD[kD] = ID[VD], ID.splice(VD, 1), VD--;
                break
              }
              cD[FD] = ID[JD], ID.splice(JD, 1), JD--
            } else CD = !0
          } let ZD = WJ(ID, cD, rD, DD, GD);
      if (SD && fD) {
        ZD.vs = [SD, ZD.vs, fD].flat(1);
        let JD = DD.predecessors(SD);
        if (JD && JD.length) {
          let FD = DD.node(JD[0]),
            kD = DD.predecessors(fD),
            sD = DD.node(kD[0]);
          Object.hasOwn(ZD, "barycenter") || (ZD.barycenter = 0, ZD.weight = 0), ZD.barycenter = (ZD.barycenter * ZD.weight + FD.order + sD.order) / (ZD.weight + 2), ZD.weight += 2
        }
      }
      return Object.defineProperty(ZD, "result", {
        value: ZD,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(ZD, "usedBias", {
        value: CD,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ZD
    }

    function JF(DD, JD, FD, kD) {
      kD || (kD = DD.nodes());
      let sD = function(DD) {
          let JD;
          for (; DD.hasNode(JD = AD("_root")););
          return JD
        }(DD),
        UD = new RD({
          compound: !0
        }).setGraph({
          root: sD
        }).setDefaultNodeLabel((JD => DD.node(JD)));
      return kD.forEach((kD => {
        let xD = DD.node(kD),
          dD = DD.parent(kD);
        if (xD.rank === JD || xD.minRank <= JD && JD <= xD.maxRank) {
          UD.setNode(kD), UD.setParent(kD, dD || sD);
          let uD = DD[FD](kD);
          uD && uD.forEach((JD => {
            let FD = JD.v === kD ? JD.w : JD.v,
              sD = UD.edge(FD, kD),
              xD = void 0 !== sD ? sD.weight : 0;
            UD.setEdge(FD, kD, {
              weight: DD.edge(JD).weight + xD
            })
          })), Object.hasOwn(xD, "minRank") && UD.setNode(kD, {
            borderLeft: xD.borderLeft[JD],
            borderRight: xD.borderRight[JD]
          })
        }
      })), UD
    }

    function FF(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof JD.customOrder) return void JD.customOrder(DD, FF);
      let kD = QD(DD),
        sD = kF(DD, DJ(1, kD + 1), "inEdges"),
        UD = kF(DD, DJ(kD - 1, -1, -1), "outEdges"),
        xD = OJ(DD, FD);
      if (UF(DD, xD), JD.disableOptimalOrderHeuristic) return;
      let dD, uD = Number.POSITIVE_INFINITY,
        pD = JD.constraints || [];
      for (let zD = 0, jD = 0; jD < 4; ++zD, ++jD) {
        sF(zD % 2 ? sD : UD, zD % 4 >= 2, pD, FD), xD = vD(DD);
        let JD = QJ(DD, xD);
        JD < uD ? (jD = 0, dD = Object.assign({}, xD), uD = JD) : JD === uD && (dD = structuredClone(xD))
      }
      UF(DD, dD)
    }

    function kF(DD, JD, FD) {
      let kD = new Map,
        sD = (DD, JD) => {
          kD.has(DD) || kD.set(DD, []), kD.get(DD).push(JD)
        };
      for (let UD of DD.nodes()) {
        let JD = DD.node(UD);
        if ("number" == typeof JD.rank && sD(JD.rank, UD), "number" == typeof JD.minRank && "number" == typeof JD.maxRank)
          for (let DD = JD.minRank; DD <= JD.maxRank; DD++) DD !== JD.rank && sD(DD, UD)
      }
      return JD.map((function(JD) {
        return JF(DD, JD, FD, kD.get(JD) || [])
      }))
    }

    function sF(DD, JD, FD, kD) {
      let sD = !0,
        UD = new RD;
      DD.forEach((function(DD) {
        FD.forEach((DD => UD.setEdge(DD.left, DD.right)));
        let xD = DD.graph().root,
          {
            result: dD,
            usedBias: uD
          } = DF(DD, xD, UD, kD, sD);
        JD && uD && (sD = !sD), dD.vs.forEach(((JD, FD) => DD.node(JD).order = FD)),
          function(DD, JD, FD) {
            let kD, sD = {};
            FD.forEach((FD => {
              let UD, xD, dD = DD.parent(FD);
              for (; dD;) {
                if (UD = DD.parent(dD), UD ? (xD = sD[UD], sD[UD] = dD) : (xD = kD, kD = dD), xD && xD !== dD) return void JD.setEdge(xD, dD);
                dD = UD
              }
            }))
          }(DD, UD, dD.vs)
      }))
    }

    function UF(DD, JD) {
      Object.values(JD).forEach((JD => JD.forEach(((JD, FD) => DD.node(JD).order = FD))))
    }

    function xF(DD, JD, FD) {
      if (JD > FD) {
        let DD = JD;
        JD = FD, FD = DD
      }
      let kD = DD[JD];
      kD || (DD[JD] = kD = {}), kD[FD] = !0
    }

    function dF(DD, JD, FD) {
      if (JD > FD) {
        let DD = JD;
        JD = FD, FD = DD
      }
      let kD = DD[JD];
      return void 0 !== kD && Object.hasOwn(kD, FD)
    }

    function uF(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        UD = {},
        xD = function(DD, JD, FD, kD) {
          let sD = new RD,
            UD = DD.graph(),
            xD = function(DD, JD, FD) {
              return (kD, sD, UD) => {
                let xD, dD = kD.node(sD),
                  uD = kD.node(UD),
                  pD = 0;
                if (pD += dD.width / 2, Object.hasOwn(dD, "labelpos")) switch (dD.labelpos.toLowerCase()) {
                  case "l":
                    xD = -dD.width / 2;
                    break;
                  case "r":
                    xD = dD.width / 2
                }
                if (xD && (pD += FD ? xD : -xD), xD = void 0, pD += (dD.dummy ? JD : DD) / 2, pD += (uD.dummy ? JD : DD) / 2, pD += uD.width / 2, Object.hasOwn(uD, "labelpos")) switch (uD.labelpos.toLowerCase()) {
                  case "l":
                    xD = uD.width / 2;
                    break;
                  case "r":
                    xD = -uD.width / 2
                }
                return xD && (pD += FD ? xD : -xD), pD
              }
            }(UD.nodesep, UD.edgesep, kD);
          return JD.forEach((JD => {
            let kD;
            JD.forEach((JD => {
              let UD = FD[JD];
              if (void 0 !== UD) {
                if (sD.setNode(UD), void 0 !== kD) {
                  let dD = FD[kD];
                  if (void 0 !== dD) {
                    let FD = sD.edge(dD, UD);
                    sD.setEdge(dD, UD, Math.max(xD(DD, JD, kD), FD || 0))
                  }
                }
                kD = JD
              }
            }))
          })), sD
        }(DD, JD, FD, sD),
        dD = sD ? "borderLeft" : "borderRight";

      function uD(DD, JD) {
        let FD = xD.nodes().slice(),
          kD = {},
          sD = FD.pop();
        for (; sD;) {
          if (kD[sD]) DD(sD);
          else {
            kD[sD] = !0, FD.push(sD);
            for (let DD of JD(sD)) FD.push(DD)
          }
          sD = FD.pop()
        }
      }
      return uD((function(DD) {
        let JD = xD.inEdges(DD);
        UD[DD] = JD ? JD.reduce(((DD, JD) => {
          var FD;
          let kD = null != (FD = UD[JD.v]) ? FD : 0,
            sD = xD.edge(JD);
          return Math.max(DD, kD + (void 0 !== sD ? sD : 0))
        }), 0) : 0
      }), (function(DD) {
        return xD.predecessors(DD) || []
      })), uD((function(JD) {
        let FD = xD.outEdges(JD),
          kD = Number.POSITIVE_INFINITY;
        FD && (kD = FD.reduce(((DD, JD) => {
          let FD = UD[JD.w],
            kD = xD.edge(JD);
          return Math.min(DD, (void 0 !== FD ? FD : 0) - (void 0 !== kD ? kD : 0))
        }), Number.POSITIVE_INFINITY));
        let sD = DD.node(JD);
        kD !== Number.POSITIVE_INFINITY && sD.borderType !== dD && (UD[JD] = Math.max(void 0 !== UD[JD] ? UD[JD] : 0, kD))
      }), (function(DD) {
        return xD.successors(DD) || []
      })), Object.keys(kD).forEach((DD => {
        var JD;
        let kD = FD[DD];
        void 0 !== kD && (UD[DD] = null != (JD = UD[kD]) ? JD : 0)
      })), UD
    }

    function pF(DD, JD) {
      let FD, kD = vD(DD),
        sD = Object.assign(function(DD, JD) {
          let FD = {};
          return JD.length && JD.reduce((function(JD, kD) {
            let sD = 0,
              UD = 0,
              xD = JD.length,
              dD = kD[kD.length - 1];
            return kD.forEach(((JD, uD) => {
              let pD = function(DD, JD) {
                  if (DD.node(JD).dummy) {
                    let FD = DD.predecessors(JD);
                    if (FD) return FD.find((JD => DD.node(JD).dummy))
                  }
                }(DD, JD),
                zD = pD ? DD.node(pD).order : xD;
              (pD || JD === dD) && (kD.slice(UD, uD + 1).forEach((JD => {
                let kD = DD.predecessors(JD);
                kD && kD.forEach((kD => {
                  let UD = DD.node(kD),
                    xD = UD.order;
                  (xD < sD || zD < xD) && (!UD.dummy || !DD.node(JD).dummy) && xF(FD, kD, JD)
                }))
              })), UD = uD + 1, sD = zD)
            })), kD
          })), FD
        }(DD, kD), function(DD, JD) {
          let FD = {};

          function kD(JD, kD, sD, UD, xD) {
            DJ(kD, sD).forEach((kD => {
              let sD = JD[kD];
              if (void 0 !== sD && DD.node(sD).dummy) {
                let JD = DD.predecessors(sD);
                JD && JD.forEach((JD => {
                  if (void 0 === JD) return;
                  let kD = DD.node(JD);
                  kD.dummy && (kD.order < UD || kD.order > xD) && xF(FD, JD, sD)
                }))
              }
            }))
          }
          return JD.length && JD.reduce((function(JD, FD) {
            let sD = -1,
              UD = -1,
              xD = 0;
            return FD.forEach(((dD, uD) => {
              if ("border" === DD.node(dD).dummy) {
                let JD = DD.predecessors(dD);
                if (JD && JD.length) {
                  let dD = JD[0];
                  if (void 0 === dD) return;
                  UD = DD.node(dD).order, kD(FD, xD, uD, sD, UD), xD = uD, sD = UD
                }
              }
              kD(FD, xD, FD.length, UD, JD.length)
            })), FD
          })), FD
        }(DD, kD)),
        UD = {};
      ["u", "d"].forEach((xD => {
        FD = "u" === xD ? kD : Object.values(kD).reverse(), ["l", "r"].forEach((kD => {
          "r" === kD && (FD = FD.map((DD => Object.values(DD).reverse())));
          let dD = function(DD, JD, FD, kD, sD) {
              let UD = {},
                xD = {},
                dD = {};
              return JD.forEach((DD => {
                DD.forEach(((DD, JD) => {
                  UD[DD] = DD, xD[DD] = DD, dD[DD] = JD
                }))
              })), JD.forEach((JD => {
                let uD = -1,
                  pD = -1,
                  zD = !1,
                  jD = JD,
                  tD = JD.findIndex((JD => (null == sD ? void 0 : sD.includes(JD)) || zF(JD, DD, sD)));
                tD > 0 && (jD = [JD[tD], ...JD.slice(0, tD), ...JD.slice(tD + 1)], zD = !0), jD.forEach((JD => {
                  var jD;
                  let tD = kD(JD);
                  if (tD && tD.length) {
                    null != sD && sD.includes(JD) && (tD = tD.filter((JD => zF(JD, DD, sD))));
                    let kD = tD.sort(((DD, JD) => {
                        let FD = dD[DD],
                          kD = dD[JD];
                        return (void 0 !== FD ? FD : 0) - (void 0 !== kD ? kD : 0)
                      })),
                      eD = (kD.length - 1) / 2;
                    for (let DD = Math.floor(eD), sD = Math.ceil(eD); DD <= sD; ++DD) {
                      let sD = kD[DD];
                      if (void 0 === sD) continue;
                      let tD = dD[sD];
                      if (void 0 !== tD && xD[JD] === JD && uD < tD && dD[sD] !== pD && !dF(FD, JD, sD)) {
                        let DD = UD[sD];
                        void 0 !== DD && (xD[sD] = JD, xD[JD] = UD[JD] = DD, uD = tD, zD && (uD = -1, pD = null != (jD = dD[sD]) ? jD : -1, zD = !1))
                      }
                    }
                  }
                }))
              })), {
                root: UD,
                align: xD
              }
            }(DD, FD, sD, (JD => ("u" === xD ? DD.predecessors(JD) : DD.successors(JD)) || []), JD),
            uD = uF(DD, FD, dD.root, dD.align, "r" === kD);
          "r" === kD && (uD = FJ(uD, (DD => -DD))), UD[xD + kD] = uD
        }))
      }));
      let xD = function(DD, JD) {
        return Object.values(JD).reduce(((JD, FD) => {
          let kD = Number.NEGATIVE_INFINITY,
            sD = Number.POSITIVE_INFINITY;
          Object.entries(FD).forEach((JD => {
            let [FD, UD] = JD, xD = function(DD, JD) {
              return DD.node(JD).width
            }(DD, FD) / 2;
            kD = Math.max(UD + xD, kD), sD = Math.min(UD - xD, sD)
          }));
          let UD = kD - sD;
          return UD < JD[0] && (JD = [UD, FD]), JD
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(DD, UD);
      return function(DD, JD) {
          let FD = Object.values(JD),
            kD = OD(Math.min, FD),
            sD = OD(Math.max, FD);
          ["u", "d"].forEach((FD => {
            ["l", "r"].forEach((UD => {
              let xD = FD + UD,
                dD = DD[xD];
              if (!dD || dD === JD) return;
              let uD = Object.values(dD),
                pD = kD - OD(Math.min, uD);
              "l" !== UD && (pD = sD - OD(Math.max, uD)), pD && (DD[xD] = FJ(dD, (DD => DD + pD)))
            }))
          }))
        }(UD, xD),
        function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            FD = DD.ul;
          return FD ? FJ(FD, ((FD, kD) => {
            var sD, UD;
            if (JD) {
              let FD = JD.toLowerCase(),
                sD = DD[FD];
              if (sD && void 0 !== sD[kD]) return sD[kD]
            }
            let xD = Object.values(DD).map((DD => {
              let JD = DD[kD];
              return void 0 !== JD ? JD : 0
            })).sort(((DD, JD) => DD - JD));
            return ((null != (sD = xD[1]) ? sD : 0) + (null != (UD = xD[2]) ? UD : 0)) / 2
          })) : {}
        }(UD, DD.graph().align)
    }

    function zF(DD, JD, FD) {
      var kD;
      if (!FD) return !1;
      let sD = null == (kD = JD.node(DD)) ? void 0 : kD.edgeObj;
      if (!sD || JD.node(DD).edgeLabel.reversed) return !1;
      let UD = FD.indexOf(null == sD ? void 0 : sD.v),
        xD = FD.indexOf(null == sD ? void 0 : sD.w);
      return -1 !== UD && -1 !== xD && UD === (xD + 1) % FD.length || UD === (xD - 1) % FD.length
    }

    function jF(DD, JD) {
      (function(DD) {
        let JD = vD(DD),
          FD = DD.graph(),
          kD = FD.ranksep,
          sD = FD.rankalign,
          UD = 0;
        JD.forEach((JD => {
          let FD = JD.reduce(((JD, FD) => {
            var kD;
            let sD = null != (kD = DD.node(FD).height) ? kD : 0;
            return JD > sD ? JD : sD
          }), 0);
          JD.forEach((JD => {
            let kD = DD.node(JD);
            kD.y = "top" === sD ? UD + kD.height / 2 : "bottom" === sD ? UD + FD - kD.height / 2 : UD + FD / 2
          })), UD += FD + kD
        }))
      })(DD = oD(DD)), Object.entries(pF(DD, JD)).forEach((JD => {
        let [FD, kD] = JD;
        return DD.node(FD).x = kD
      }))
    }
    var tF = new WeakMap;

    function eF(DD) {
      return hF(DD, wD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), DD
    }

    function yF(DD, JD, FD) {
      let kD = JD;
      for (; void 0 !== kD;) {
        let JD = DD.parent(kD);
        if (JD === FD) return kD;
        kD = JD
      }
    }

    function hF(DD, JD, FD) {
      var kD;
      let sD = DD.nodes().filter((JD => DD.children(JD).length)),
        UD = {};
      sD.forEach((kD => {
        let sD = DD.node(kD);
        if (sD && sD.rankdir) {
          let xD = new RD({
            multigraph: !0,
            compound: !0
          });
          xD.setGraph({
            rankdir: sD.rankdir
          });
          let dD = DD.children(kD);
          dD.forEach((JD => {
            let FD = {
              ...DD.node(JD)
            };
            xD.setNode(JD, FD);
            let sD = DD.parent(JD);
            sD && sD !== kD && dD.includes(sD) && xD.setParent(JD, sD)
          }));
          let uD = new Set;
          DD.edges().forEach((JD => {
            let FD = yF(DD, JD.v, kD),
              sD = yF(DD, JD.w, kD);
            if (FD && sD && FD !== sD) {
              let kD = `${FD}\0${sD}`;
              uD.has(kD) || (uD.add(kD), xD.setEdge(FD, sD, {
                ...DD.edge(JD)
              }))
            }
          })), hF(xD, JD, FD);
          let pD = CF(xD);
          rF(pD, JD, FD, null), GF(xD, pD);
          let zD = 1 / 0,
            jD = 1 / 0,
            tD = -1 / 0,
            eD = -1 / 0;
          xD.nodes().forEach((DD => {
            if (DD === kD) return;
            let JD = xD.node(DD);
            JD && "number" == typeof JD.x && "number" == typeof JD.y && "number" == typeof JD.width && "number" == typeof JD.height && (zD = Math.min(zD, JD.x - JD.width / 2), tD = Math.max(tD, JD.x + JD.width / 2), jD = Math.min(jD, JD.y - JD.height / 2), eD = Math.max(eD, JD.y + JD.height / 2))
          })), (!isFinite(zD) || !isFinite(jD) || !isFinite(tD) || !isFinite(eD)) && (zD = jD = 0, tD = eD = 0);
          let yD = tD - zD,
            hD = eD - jD;
          UD[kD] = {
            minX: zD,
            gD: jD,
            maxX: tD,
            vD: eD,
            width: yD,
            height: hD,
            offsetX: zD,
            offsetY: jD
          }, sD._dagreClusterSubgraph = xD
        }
      }));
      let xD = [],
        dD = new Map;
      sD.forEach((JD => {
        let FD = DD.node(JD);
        FD && FD.rankdir && UD[JD] && dD.set(JD, (DD.children(JD) || []).filter((DD => DD !== JD)))
      }));
      let uD = new Set([...dD.values()].flat()),
        pD = new Map;
      dD.forEach(((JD, FD) => {
        uD.has(FD) || pD.set(FD, (JD => {
          let FD = [],
            kD = (DD.children(JD) || []).filter((DD => DD !== JD));
          for (; kD.length > 0;) {
            let JD = kD.shift();
            FD.push(JD), (DD.children(JD) || []).filter((DD => DD !== JD)).forEach((DD => kD.push(DD)))
          }
          return FD
        })(FD))
      }));
      let zD = new Set([...pD.values()].flat()),
        jD = DD => {
          for (let [JD, FD] of pD)
            if (FD.includes(DD)) return JD;
          return DD
        },
        tD = [];
      DD.edges().forEach((JD => {
        (zD.has(JD.v) || zD.has(JD.w)) && tD.push({
          edge: JD,
          label: DD.edge(JD)
        })
      }));
      let eD = new Map;
      zD.forEach((JD => {
        let FD = DD.parent(JD);
        eD.set(JD, "string" == typeof FD ? FD : void 0)
      })), pD.forEach(((JD, FD) => {
        let kD = DD.node(FD),
          sD = [];
        JD.forEach((JD => {
          let FD = DD.node(JD);
          FD && (sD.push({
            id: JD,
            node: FD,
            parent: eD.get(JD)
          }), DD.removeNode(JD))
        }));
        let dD = tD.filter((DD => {
            let {
              edge: FD
            } = DD;
            return JD.includes(FD.v) || JD.includes(FD.w)
          })),
          uD = UD[FD];
        kD && (xD.push({
          clusterId: FD,
          subgraph: kD._dagreClusterSubgraph,
          bounds: uD,
          children: JD,
          removedNodes: sD,
          removedEdges: dD
        }), kD.width = uD.width, kD.height = uD.height)
      }));
      let yD = new Set;
      tD.forEach((JD => {
        let {
          edge: FD,
          label: kD
        } = JD, sD = jD(FD.v), UD = jD(FD.w);
        if (sD !== UD && DD.hasNode(sD) && DD.hasNode(UD)) {
          let JD = `${sD}\0${UD}`;
          yD.has(JD) || (yD.add(JD), DD.setEdge(sD, UD, {
            ...kD,
            width: 0,
            height: 0
          }))
        }
      }));
      let hD = CF(DD),
        rD = rF(hD, JD, FD, null != (kD = tF.get(DD)) ? kD : null);
      tF.set(DD, rD), GF(DD, hD), yD.forEach((JD => {
        let FD = JD.indexOf("\0"),
          kD = JD.slice(0, FD),
          sD = JD.slice(FD + 1);
        DD.hasEdge(kD, sD) && DD.removeEdge(kD, sD)
      })), xD.forEach((JD => {
        let {
          clusterId: FD,
          subgraph: kD,
          bounds: sD,
          removedNodes: UD,
          removedEdges: xD
        } = JD;
        var dD, uD;
        let pD = DD.node(FD),
          zD = null != (dD = null == pD ? void 0 : pD.x) ? dD : 0,
          jD = null != (uD = null == pD ? void 0 : pD.y) ? uD : 0,
          tD = (sD.minX + sD.maxX) / 2,
          eD = (sD.gD + sD.vD) / 2;
        UD.forEach((JD => {
          let {
            id: FD,
            node: kD,
            parent: sD
          } = JD;
          DD.setNode(FD, kD), void 0 !== sD && DD.setParent(FD, sD)
        })), xD.forEach((JD => {
          let {
            edge: FD,
            label: kD
          } = JD;
          DD.setEdge(FD, kD)
        })), kD.nodes().forEach((JD => {
          if (JD === FD) return;
          let sD = kD.node(JD),
            UD = DD.node(JD);
          UD && sD && "number" == typeof sD.x && "number" == typeof sD.y && (UD.x = zD + (sD.x - tD), UD.y = jD + (sD.y - eD))
        })), delete pD._dagreClusterSubgraph
      })), sD.forEach((JD => {
        var FD, kD;
        let sD = DD.node(JD),
          xD = UD[JD];
        if (sD && sD.rankdir && sD._dagreClusterSubgraph && xD) {
          let UD = sD._dagreClusterSubgraph,
            dD = null != (FD = sD.x) ? FD : 0,
            uD = null != (kD = sD.y) ? kD : 0,
            pD = (xD.minX + xD.maxX) / 2,
            zD = (xD.gD + xD.vD) / 2;
          UD.nodes().forEach((FD => {
            if (FD === JD) return;
            let kD = UD.node(FD),
              sD = DD.node(FD);
            if (sD && kD && "number" == typeof kD.x && "number" == typeof kD.y) {
              let DD = kD.x - pD,
                JD = kD.y - zD;
              sD.x = dD + DD, sD.y = uD + JD
            }
          })), delete sD._dagreClusterSubgraph
        }
      }))
    }

    function rF(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var sD, UD;
      let xD = !1 !== (null == FD ? void 0 : FD.useDynamic),
        dD = xD && null != (sD = null == kD ? void 0 : kD.graph) ? sD : null,
        uD = xD && null != (UD = null == kD ? void 0 : kD.rawNodes) ? UD : null;
      JD("    makeSpaceForEdgeLabels", (() => function(DD) {
        let JD = DD.graph();
        JD.ranksep /= 2, DD.edges().forEach((FD => {
          var kD;
          let sD = DD.edge(FD);
          sD.minlen *= 2, "c" !== (null != (kD = sD.labelpos) ? kD : "r").toLowerCase() && ("TB" === JD.rankdir || "BT" === JD.rankdir ? sD.width += sD.labeloffset : sD.height += sD.labeloffset)
        }))
      }(DD))), JD("    removeSelfEdges", (() => function(DD) {
        DD.edges().forEach((JD => {
          if (JD.v === JD.w) {
            let FD = DD.node(JD.v);
            FD.selfEdges || (FD.selfEdges = []), FD.selfEdges.push({
              e: JD,
              label: DD.edge(JD)
            }), DD.removeEdge(JD)
          }
        }))
      }(DD))), JD("    acyclic", (() => eJ(DD, dD))), JD("    nestingGraph.run", (() => NJ(DD))), JD("    rank", (() => KJ(oD(DD)))), JD("    injectEdgeLabelProxies", (() => function(DD) {
        DD.edges().forEach((JD => {
          let FD = DD.edge(JD);
          if (FD.width && FD.height) {
            let FD = DD.node(JD.v),
              kD = {
                rank: (DD.node(JD.w).rank - FD.rank) / 2 + FD.rank,
                e: JD
              };
            HD(DD, "edge-proxy", kD, "_ep")
          }
        }))
      }(DD))), JD("    removeEmptyRanks", (() => function(DD) {
        let JD = DD.nodes().map((JD => DD.node(JD).rank)).filter((DD => void 0 !== DD)),
          FD = OD(Math.min, JD),
          kD = [];
        DD.nodes().forEach((JD => {
          let sD = DD.node(JD).rank - FD;
          kD[sD] || (kD[sD] = []), kD[sD].push(JD)
        }));
        let sD = 0,
          UD = DD.graph().nodeRankFactor;
        Array.from(kD).forEach(((JD, FD) => {
          void 0 === JD && FD % UD !== 0 ? --sD : void 0 !== JD && sD && JD.forEach((JD => DD.node(JD).rank += sD))
        }))
      }(DD))), JD("    nestingGraph.cleanup", (() => function(DD) {
        let JD = DD.graph();
        DD.removeNode(JD.nestingRoot), delete JD.nestingRoot, DD.edges().forEach((JD => {
          DD.edge(JD).nestingEdge && DD.removeEdge(JD)
        }))
      }(DD))), JD("    normalizeRanks", (() => function(DD) {
        let JD = DD.nodes().map((JD => {
            let FD = DD.node(JD).rank;
            return void 0 === FD ? Number.MAX_VALUE : FD
          })),
          FD = OD(Math.min, JD);
        DD.nodes().forEach((JD => {
          let kD = DD.node(JD);
          Object.hasOwn(kD, "rank") && (kD.rank -= FD)
        }))
      }(DD))), JD("    assignRankMinMax", (() => function(DD) {
        let JD = 0;
        DD.nodes().forEach((FD => {
          let kD = DD.node(FD);
          kD.borderTop && (kD.minRank = DD.node(kD.borderTop).rank, kD.maxRank = DD.node(kD.borderBottom).rank, JD = Math.max(JD, kD.maxRank))
        })), DD.graph().maxRank = JD
      }(DD))), JD("    removeEdgeLabelProxies", (() => function(DD) {
        DD.nodes().forEach((JD => {
          let FD = DD.node(JD);
          if ("edge-proxy" === FD.dummy) {
            let kD = FD;
            DD.edge(kD.e).labelRank = FD.rank, DD.removeNode(JD)
          }
        }))
      }(DD))), JD("    normalize.run", (() => yJ(DD))), JD("    parentDummyChains", (() => MJ(DD))), JD("    addBorderSegments", (() => RJ(DD))), JD("    order", (() => FF(DD, FD, uD))), JD("    insertSelfEdges", (() => function(DD) {
        vD(DD).forEach((JD => {
          let FD = 0;
          JD.forEach(((JD, kD) => {
            let sD = DD.node(JD);
            "number" != typeof sD.rank && (sD.rank = 0), sD.order = kD + FD, (sD.selfEdges || []).forEach((JD => {
              HD(DD, "selfedge", {
                width: JD.label.width,
                height: JD.label.height,
                rank: sD.rank,
                order: kD + ++FD,
                e: JD.e,
                edgeLabel: JD.label
              }, "_se"), (!Array.isArray(JD.label.points) || 7 !== JD.label.points.length) && (JD.label.points = [{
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
            })), delete sD.selfEdges
          }))
        }))
      }(DD))), JD("    adjustCoordinateSystem", (() => function(DD) {
        var JD;
        let FD = null == (JD = DD.graph().rankdir) ? void 0 : JD.toLowerCase();
        ("lr" === FD || "rl" === FD) && gJ(DD)
      }(DD))), JD("    position", (() => jF(DD, FD.corePath))), JD("    positionSelfEdges", (() => function(DD) {
        DD.nodes().forEach((JD => {
          let FD = DD.node(JD),
            kD = DD => "number" == typeof DD && isFinite(DD);
          if ("selfedge" === FD.dummy) {
            let sD = FD,
              UD = DD.node(sD.e.v),
              xD = kD(null == UD ? void 0 : UD.x) ? UD.x : 0,
              dD = kD(null == UD ? void 0 : UD.y) ? UD.y : 0,
              uD = kD(null == UD ? void 0 : UD.width) ? UD.width : 0,
              pD = kD(null == UD ? void 0 : UD.height) ? UD.height : 0,
              zD = kD(FD.x) ? FD.x : xD,
              jD = kD(FD.y) ? FD.y : dD,
              tD = uD / 2,
              eD = pD / 2;
            sD.edgeLabel.points = [{
              x: zD + tD,
              y: jD - eD
            }, {
              x: zD + tD,
              y: jD - eD
            }, {
              x: zD,
              y: jD
            }, {
              x: zD - tD,
              y: jD + eD
            }, {
              x: zD - tD,
              y: jD + eD
            }, {
              x: zD,
              y: jD
            }, {
              x: zD,
              y: jD
            }], sD.edgeLabel.x = zD, sD.edgeLabel.y = jD, DD.setEdge(sD.e, sD.edgeLabel), DD.removeNode(JD)
          } else FD && Array.isArray(FD.selfEdges) && FD.selfEdges.forEach((DD => {
            if (!Array.isArray(DD.label.points) || 7 !== DD.label.points.length) {
              let JD = kD(FD.x) ? FD.x : 0,
                sD = kD(FD.y) ? FD.y : 0,
                UD = (kD(FD.width) ? FD.width : 0) / 2,
                xD = (kD(FD.height) ? FD.height : 0) / 2;
              DD.label.points = [{
                x: JD + UD,
                y: sD - xD
              }, {
                x: JD + UD,
                y: sD - xD
              }, {
                x: JD,
                y: sD
              }, {
                x: JD - UD,
                y: sD + xD
              }, {
                x: JD - UD,
                y: sD + xD
              }, {
                x: JD,
                y: sD
              }, {
                x: JD,
                y: sD
              }]
            }
          }))
        }))
      }(DD)));
      let pD = JSON.parse(JSON.stringify(DD._nodes));
      return JD("    removeBorderNodes", (() => function(DD) {
        DD.nodes().forEach((JD => {
          if (DD.children(JD).length) {
            let FD = DD.node(JD),
              kD = DD.node(FD.borderTop),
              sD = DD.node(FD.borderBottom),
              UD = DD.node(FD.borderLeft[FD.borderLeft.length - 1]),
              xD = DD.node(FD.borderRight[FD.borderRight.length - 1]);
            FD.width = Math.abs(xD.x - UD.x), FD.height = Math.abs(sD.y - kD.y), FD.x = UD.x + FD.width / 2, FD.y = kD.y + FD.height / 2
          }
        })), DD.nodes().forEach((JD => {
          "border" === DD.node(JD).dummy && DD.removeNode(JD)
        }))
      }(DD))), JD("    normalize.undo", (() => function(DD) {
        DD.graph().dummyChains.forEach((JD => {
          let FD, kD = DD.node(JD),
            sD = kD.edgeLabel;
          for (DD.setEdge(kD.edgeObj, sD); kD.dummy;) FD = DD.successors(JD)[0], DD.removeNode(JD), sD.points.push({
            x: kD.x,
            y: kD.y
          }), "edge-label" === kD.dummy && (sD.x = kD.x, sD.y = kD.y, sD.width = kD.width, sD.height = kD.height), JD = FD, kD = DD.node(JD)
        }))
      }(DD))), JD("    fixupEdgeLabelCoords", (() => function(DD) {
        DD.edges().forEach((JD => {
          let FD = DD.edge(JD);
          if (Object.hasOwn(FD, "x")) switch (("l" === FD.labelpos || "r" === FD.labelpos) && (FD.width -= FD.labeloffset), FD.labelpos) {
            case "l":
              FD.x -= FD.width / 2 + FD.labeloffset;
              break;
            case "r":
              FD.x += FD.width / 2 + FD.labeloffset
          }
        }))
      }(DD))), JD("    undoCoordinateSystem", (() => oJ(DD))), JD("    translateGraph", (() => function(DD) {
        let JD = Number.POSITIVE_INFINITY,
          FD = 0,
          kD = Number.POSITIVE_INFINITY,
          sD = 0,
          UD = DD.graph(),
          xD = UD.marginx || 0,
          dD = UD.marginy || 0;

        function uD(DD) {
          let UD = DD.x,
            xD = DD.y,
            dD = DD.width,
            uD = DD.height;
          JD = Math.min(JD, UD - dD / 2), FD = Math.max(FD, UD + dD / 2), kD = Math.min(kD, xD - uD / 2), sD = Math.max(sD, xD + uD / 2)
        }
        DD.nodes().forEach((JD => uD(DD.node(JD)))), DD.edges().forEach((JD => {
          let FD = DD.edge(JD);
          Object.hasOwn(FD, "x") && uD(FD)
        })), JD -= xD, kD -= dD, DD.nodes().forEach((FD => {
          let sD = DD.node(FD);
          sD.x -= JD, sD.y -= kD
        })), DD.edges().forEach((FD => {
          let sD = DD.edge(FD);
          sD.points.forEach((DD => {
            DD.x -= JD, DD.y -= kD
          })), Object.hasOwn(sD, "x") && (sD.x -= JD), Object.hasOwn(sD, "y") && (sD.y -= kD)
        })), UD.width = FD - JD + xD, UD.height = sD - kD + dD
      }(DD))), JD("    assignNodeIntersects", (() => function(DD) {
        DD.edges().forEach((JD => {
          if (JD.v === JD.w) return;
          let FD, kD, sD = DD.edge(JD),
            UD = DD.node(JD.v),
            xD = DD.node(JD.w);
          sD.points ? (FD = sD.points[0], kD = sD.points[sD.points.length - 1]) : (sD.points = [], FD = xD, kD = UD), sD.points.unshift(gD(UD, FD)), sD.points.push(gD(xD, kD))
        }))
      }(DD))), JD("    reversePoints", (() => function(DD) {
        DD.edges().forEach((JD => {
          let FD = DD.edge(JD);
          FD.reversed && FD.points.reverse()
        }))
      }(DD))), JD("    acyclic.undo", (() => function(DD) {
        DD.edges().forEach((JD => {
          let FD = DD.edge(JD);
          if (FD.reversed) {
            DD.removeEdge(JD);
            let kD = FD.forwardName;
            delete FD.reversed, delete FD.forwardName, DD.setEdge(JD.w, JD.v, FD, kD)
          }
        }))
      }(DD))), {
        graph: DD,
        rawNodes: pD
      }
    }

    function GF(DD, JD) {
      DD.nodes().forEach((FD => {
        let kD = DD.node(FD),
          sD = JD.node(FD);
        kD && (kD.x = sD.x, kD.y = sD.y, kD.order = sD.order, kD.rank = sD.rank, JD.children(FD).length && (kD.width = sD.width, kD.height = sD.height))
      })), DD.edges().forEach((FD => {
        let kD = DD.edge(FD),
          sD = JD.edge(FD);
        kD.points = sD.points, Object.hasOwn(sD, "x") && (kD.x = sD.x, kD.y = sD.y)
      })), DD.graph().width = JD.graph().width, DD.graph().height = JD.graph().height
    }
    var BF = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      LF = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      SF = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      fF = ["width", "height", "rank"],
      nF = {
        width: 0,
        height: 0
      },
      qF = ["minlen", "weight", "width", "height", "labeloffset"],
      IF = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      cF = ["labelpos"];

    function CF(DD) {
      let JD = new RD({
          multigraph: !0,
          compound: !0
        }),
        FD = VF(DD.graph());
      return JD.setGraph(Object.assign({}, LF, ZF(FD, BF), JJ(FD, SF))), DD.nodes().forEach((FD => {
        let kD = ZF(VF(DD.node(FD)), fF);
        Object.keys(nF).forEach((DD => {
          void 0 === kD[DD] && (kD[DD] = nF[DD])
        })), JD.setNode(FD, kD);
        let sD = DD.parent(FD);
        void 0 !== sD && JD.setParent(FD, sD)
      })), DD.edges().forEach((FD => {
        let kD = VF(DD.edge(FD));
        JD.setEdge(FD, Object.assign({}, IF, ZF(kD, qF), JJ(kD, cF)))
      })), JD
    }

    function ZF(DD, JD) {
      return FJ(JJ(DD, JD), Number)
    }

    function VF(DD) {
      let JD = {};
      return DD && Object.entries(DD).forEach((DD => {
        let [FD, kD] = DD;
        "string" == typeof FD && (FD = FD.toLowerCase()), JD[FD] = kD
      })), JD
    }

    function bF(DD) {
      let JD = vD(DD),
        FD = new RD({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return DD.nodes().forEach((JD => {
        FD.setNode(JD, {
          label: JD
        }), FD.setParent(JD, "layer" + DD.node(JD).rank)
      })), DD.edges().forEach((DD => FD.setEdge(DD.v, DD.w, {}, DD.name))), JD.forEach(((DD, JD) => {
        let kD = "layer" + JD;
        FD.setNode(kD, {
          rank: "same"
        }), DD.reduce(((DD, JD) => (FD.setEdge(DD, JD, {
          style: "invis"
        }), JD)))
      })), FD
    }
    var TF = {
        time: XD,
        notime: wD
      },
      iF = {
        graphlib: UD,
        version: UJ,
        layout: eF,
        debug: bF,
        util: {
          time: XD,
          notime: wD
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);