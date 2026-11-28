/*! For license information please see 75ii39.141.769d0c9c.chunk.js.LICENSE.txt */
export const id = 141;
export const ids = [141];
export const modules = {
  7505: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Graph: () => KJ,
      debug: () => zc,
      default: () => Vc,
      graphlib: () => nJ,
      layout: () => Rc,
      util: () => Qc,
      version: () => nZ
    });
    var eJ = Object.defineProperty,
      sJ = (JJ, ZJ, cJ) => ((JJ, ZJ, cJ) => ZJ in JJ ? eJ(JJ, ZJ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cJ
      }) : JJ[ZJ] = cJ)(JJ, "symbol" != typeof ZJ ? ZJ + "" : ZJ, cJ),
      nJ = {};
    ((JJ, ZJ) => {
      for (var cJ in ZJ) eJ(JJ, cJ, {
        get: ZJ[cJ],
        enumerable: !0
      })
    })(nJ, {
      Graph: () => KJ,
      alg: () => pJ
    });
    var WJ = Object.defineProperty,
      PJ = (JJ, ZJ) => {
        for (var cJ in ZJ) WJ(JJ, cJ, {
          get: ZJ[cJ],
          enumerable: !0
        })
      },
      xJ = class {
        constructor(JJ) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, JJ && (this._isDirected = !("directed" in JJ) || JJ.directed, this._isMultigraph = "multigraph" in JJ && JJ.multigraph, this._isCompound = "compound" in JJ && JJ.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(JJ) {
          return this._label = JJ, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(JJ) {
          return this._defaultNodeLabelFn = "function" != typeof JJ ? () => JJ : JJ, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((JJ => 0 === Object.keys(this._in[JJ]).length))
        }
        sinks() {
          return this.nodes().filter((JJ => 0 === Object.keys(this._out[JJ]).length))
        }
        setNodes(JJ, ZJ) {
          return JJ.forEach((JJ => {
            void 0 !== ZJ ? this.setNode(JJ, ZJ) : this.setNode(JJ)
          })), this
        }
        setNode(JJ, ZJ) {
          return JJ in this._nodes ? (arguments.length > 1 && (this._nodes[JJ] = ZJ), this) : (this._nodes[JJ] = arguments.length > 1 ? ZJ : this._defaultNodeLabelFn(JJ), this._isCompound && (this._parent[JJ] = "\0", this._children[JJ] = {}, this._children["\0"][JJ] = !0), this._in[JJ] = {}, this._preds[JJ] = {}, this._out[JJ] = {}, this._sucs[JJ] = {}, ++this._nodeCount, this)
        }
        node(JJ) {
          return this._nodes[JJ]
        }
        hasNode(JJ) {
          return JJ in this._nodes
        }
        removeNode(JJ) {
          if (JJ in this._nodes) {
            let ZJ = JJ => this.removeEdge(this._edgeObjs[JJ]);
            delete this._nodes[JJ], this._isCompound && (this._removeFromParentsChildList(JJ), delete this._parent[JJ], this.children(JJ).forEach((JJ => {
              this.setParent(JJ)
            })), delete this._children[JJ]), Object.keys(this._in[JJ]).forEach(ZJ), delete this._in[JJ], delete this._preds[JJ], Object.keys(this._out[JJ]).forEach(ZJ), delete this._out[JJ], delete this._sucs[JJ], --this._nodeCount
          }
          return this
        }
        setParent(JJ, ZJ) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ZJ) ZJ = "\0";
          else {
            for (let cJ = ZJ += ""; void 0 !== cJ; cJ = this.parent(cJ))
              if (cJ === JJ) throw new Error("Setting " + ZJ + " as parent of " + JJ + " would create a cycle");
            this.setNode(ZJ)
          }
          return this.setNode(JJ), this._removeFromParentsChildList(JJ), this._parent[JJ] = ZJ, this._children[ZJ][JJ] = !0, this
        }
        parent(JJ) {
          if (this._isCompound) {
            let ZJ = this._parent[JJ];
            if ("\0" !== ZJ) return ZJ
          }
        }
        children() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ZJ = this._children[JJ];
            if (ZJ) return Object.keys(ZJ)
          } else {
            if ("\0" === JJ) return this.nodes();
            if (this.hasNode(JJ)) return []
          }
          return []
        }
        predecessors(JJ) {
          let ZJ = this._preds[JJ];
          if (ZJ) return Object.keys(ZJ)
        }
        successors(JJ) {
          let ZJ = this._sucs[JJ];
          if (ZJ) return Object.keys(ZJ)
        }
        neighbors(JJ) {
          let ZJ = this.predecessors(JJ);
          if (ZJ) {
            let cJ = new Set(ZJ),
              eJ = this.successors(JJ);
            if (eJ)
              for (let JJ of eJ) cJ.add(JJ);
            return Array.from(cJ.values())
          }
        }
        isLeaf(JJ) {
          var ZJ;
          let cJ;
          return cJ = this.isDirected() ? this.successors(JJ) : this.neighbors(JJ), 0 === (null != (ZJ = null == cJ ? void 0 : cJ.length) ? ZJ : 0)
        }
        filterNodes(JJ) {
          let ZJ = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ZJ.setGraph(this.graph()), Object.entries(this._nodes).forEach((cJ => {
            let [eJ, sJ] = cJ;
            JJ(eJ) && ZJ.setNode(eJ, sJ)
          })), Object.values(this._edgeObjs).forEach((JJ => {
            ZJ.hasNode(JJ.v) && ZJ.hasNode(JJ.w) && ZJ.setEdge(JJ, this.edge(JJ))
          }));
          let cJ = {},
            eJ = JJ => {
              let sJ = this.parent(JJ);
              return !sJ || ZJ.hasNode(sJ) ? (cJ[JJ] = sJ, sJ) : sJ in cJ ? cJ[sJ] : eJ(sJ)
            };
          return this._isCompound && ZJ.nodes().forEach((JJ => ZJ.setParent(JJ, eJ(JJ)))), ZJ
        }
        setDefaultEdgeLabel(JJ) {
          return this._defaultEdgeLabelFn = "function" != typeof JJ ? () => JJ : JJ, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(JJ, ZJ) {
          return JJ.reduce(((JJ, cJ) => (void 0 !== ZJ ? this.setEdge(JJ, cJ, ZJ) : this.setEdge(JJ, cJ), cJ))), this
        }
        setEdge(JJ, ZJ, cJ, eJ) {
          let sJ, nJ, WJ, PJ, xJ = !1;
          "object" == typeof JJ && null !== JJ && "v" in JJ ? (sJ = JJ.v, nJ = JJ.w, WJ = JJ.name, 2 === arguments.length && (PJ = ZJ, xJ = !0)) : (sJ = JJ, nJ = ZJ, WJ = eJ, arguments.length > 2 && (PJ = cJ, xJ = !0)), sJ = "" + sJ, nJ = "" + nJ, void 0 !== WJ && (WJ = "" + WJ);
          let iJ = hJ(this._isDirected, sJ, nJ, WJ);
          if (iJ in this._edgeLabels) return xJ && (this._edgeLabels[iJ] = PJ), this;
          if (void 0 !== WJ && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(sJ), this.setNode(nJ), this._edgeLabels[iJ] = xJ ? PJ : this._defaultEdgeLabelFn(sJ, nJ, WJ);
          let SJ = function(JJ, ZJ, cJ, eJ) {
            let sJ = "" + ZJ,
              nJ = "" + cJ;
            if (!JJ && sJ > nJ) {
              let JJ = sJ;
              sJ = nJ, nJ = JJ
            }
            let WJ = {
              v: sJ,
              w: nJ
            };
            return eJ && (WJ.name = eJ), WJ
          }(this._isDirected, sJ, nJ, WJ);
          return sJ = SJ.v, nJ = SJ.w, Object.freeze(SJ), this._edgeObjs[iJ] = SJ, FJ(this._preds[nJ], sJ), FJ(this._sucs[sJ], nJ), this._in[nJ][iJ] = SJ, this._out[sJ][iJ] = SJ, this._edgeCount++, this
        }
        edge(JJ, ZJ, cJ) {
          let eJ = 1 === arguments.length ? SJ(this._isDirected, JJ) : hJ(this._isDirected, JJ, ZJ, cJ);
          return this._edgeLabels[eJ]
        }
        edgeAsObj(JJ, ZJ, cJ) {
          let eJ = 1 === arguments.length ? this.edge(JJ) : this.edge(JJ, ZJ, cJ);
          return "object" != typeof eJ || null === eJ ? {
            label: eJ
          } : eJ
        }
        hasEdge(JJ, ZJ, cJ) {
          return (1 === arguments.length ? SJ(this._isDirected, JJ) : hJ(this._isDirected, JJ, ZJ, cJ)) in this._edgeLabels
        }
        removeEdge(JJ, ZJ, cJ) {
          let eJ = 1 === arguments.length ? SJ(this._isDirected, JJ) : hJ(this._isDirected, JJ, ZJ, cJ),
            sJ = this._edgeObjs[eJ];
          if (sJ) {
            let JJ = sJ.v,
              ZJ = sJ.w;
            delete this._edgeLabels[eJ], delete this._edgeObjs[eJ], iJ(this._preds[ZJ], JJ), iJ(this._sucs[JJ], ZJ), delete this._in[ZJ][eJ], delete this._out[JJ][eJ], this._edgeCount--
          }
          return this
        }
        inEdges(JJ, ZJ) {
          return this.isDirected() ? this.filterEdges(this._in[JJ], JJ, ZJ) : this.nodeEdges(JJ, ZJ)
        }
        outEdges(JJ, ZJ) {
          return this.isDirected() ? this.filterEdges(this._out[JJ], JJ, ZJ) : this.nodeEdges(JJ, ZJ)
        }
        nodeEdges(JJ, ZJ) {
          if (JJ in this._nodes) return this.filterEdges({
            ...this._in[JJ],
            ...this._out[JJ]
          }, JJ, ZJ)
        }
        _removeFromParentsChildList(JJ) {
          delete this._children[this._parent[JJ]][JJ]
        }
        filterEdges(JJ, ZJ, cJ) {
          if (!JJ) return;
          let eJ = Object.values(JJ);
          return cJ ? eJ.filter((JJ => JJ.v === ZJ && JJ.w === cJ || JJ.v === cJ && JJ.w === ZJ)) : eJ
        }
      };

    function FJ(JJ, ZJ) {
      JJ[ZJ] ? JJ[ZJ]++ : JJ[ZJ] = 1
    }

    function iJ(JJ, ZJ) {
      void 0 !== JJ[ZJ] && !--JJ[ZJ] && delete JJ[ZJ]
    }

    function hJ(JJ, ZJ, cJ, eJ) {
      let sJ = "" + ZJ,
        nJ = "" + cJ;
      if (!JJ && sJ > nJ) {
        let JJ = sJ;
        sJ = nJ, nJ = JJ
      }
      return sJ + "\x01" + nJ + "\x01" + (void 0 === eJ ? "\0" : eJ)
    }

    function SJ(JJ, ZJ) {
      return hJ(JJ, ZJ.v, ZJ.w, ZJ.name)
    }

    function RJ(JJ) {
      let ZJ = {
          options: {
            directed: JJ.isDirected(),
            multigraph: JJ.isMultigraph(),
            compound: JJ.isCompound()
          },
          nodes: CJ(JJ),
          edges: tJ(JJ)
        },
        cJ = JJ.graph();
      return void 0 !== cJ && (ZJ.value = structuredClone(cJ)), ZJ
    }

    function CJ(JJ) {
      return JJ.nodes().map((ZJ => {
        let cJ = JJ.node(ZJ),
          eJ = JJ.parent(ZJ),
          sJ = {
            v: ZJ
          };
        return void 0 !== cJ && (sJ.value = cJ), void 0 !== eJ && (sJ.parent = eJ), sJ
      }))
    }

    function tJ(JJ) {
      return JJ.edges().map((ZJ => {
        let cJ = JJ.edge(ZJ),
          eJ = {
            v: ZJ.v,
            w: ZJ.w
          };
        return void 0 !== ZJ.name && (eJ.name = ZJ.name), void 0 !== cJ && (eJ.value = cJ), eJ
      }))
    }

    function gJ(JJ) {
      let ZJ = new xJ(JJ.options);
      return void 0 !== JJ.value && ZJ.setGraph(JJ.value), JJ.nodes.forEach((JJ => {
        ZJ.setNode(JJ.v, JJ.value), JJ.parent && ZJ.setParent(JJ.v, JJ.parent)
      })), JJ.edges.forEach((JJ => {
        ZJ.setEdge({
          v: JJ.v,
          w: JJ.w,
          name: JJ.name
        }, JJ.value)
      })), ZJ
    }
    PJ({}, {
      read: () => gJ,
      write: () => RJ
    });
    var pJ = {};
    PJ(pJ, {
      CycleException: () => zJ,
      bellmanFord: () => jJ,
      components: () => IJ,
      dijkstra: () => AJ,
      dijkstraAll: () => bJ,
      findCycles: () => HJ,
      floydWarshall: () => vJ,
      isAcyclic: () => VJ,
      postorder: () => MJ,
      preorder: () => YJ,
      prim: () => uJ,
      shortestPaths: () => OJ,
      tarjan: () => EJ,
      topsort: () => QJ
    });
    var qJ = () => 1;

    function jJ(JJ, ZJ, cJ, eJ) {
      return function(JJ, ZJ, cJ, eJ) {
        let sJ, nJ = {},
          WJ = 0,
          PJ = JJ.nodes(),
          xJ = function(JJ) {
            let ZJ = nJ[JJ.v],
              eJ = nJ[JJ.w];
            if (!ZJ || !eJ) return;
            let WJ = cJ(JJ);
            ZJ.distance + WJ < eJ.distance && (nJ[JJ.w] = {
              distance: ZJ.distance + WJ,
              predecessor: JJ.v
            }, sJ = !0)
          },
          FJ = function() {
            PJ.forEach((function(JJ) {
              eJ(JJ).forEach((function(ZJ) {
                let cJ = ZJ.v === JJ ? ZJ.v : ZJ.w,
                  eJ = cJ === ZJ.v ? ZJ.w : ZJ.v;
                xJ({
                  v: cJ,
                  w: eJ
                })
              }))
            }))
          };
        PJ.forEach((function(JJ) {
          let cJ = JJ === ZJ ? 0 : Number.POSITIVE_INFINITY;
          nJ[JJ] = {
            distance: cJ,
            predecessor: ""
          }
        }));
        let iJ = PJ.length;
        for (let hJ = 1; hJ < iJ && (sJ = !1, WJ++, FJ(), sJ); hJ++);
        if (WJ === iJ - 1 && (sJ = !1, FJ(), sJ)) throw new Error("The graph contains a negative weight cycle");
        return nJ
      }(JJ, String(ZJ), cJ || qJ, eJ || function(ZJ) {
        var cJ;
        return null != (cJ = JJ.outEdges(ZJ)) ? cJ : []
      })
    }

    function IJ(JJ) {
      let ZJ, cJ = {},
        eJ = [];

      function sJ(eJ) {
        var nJ, WJ;
        eJ in cJ || (cJ[eJ] = !0, ZJ.push(eJ), null == (nJ = JJ.successors(eJ)) || nJ.forEach(sJ), null == (WJ = JJ.predecessors(eJ)) || WJ.forEach(sJ))
      }
      return JJ.nodes().forEach((function(JJ) {
        ZJ = [], sJ(JJ), ZJ.length && eJ.push(ZJ)
      })), eJ
    }
    var wJ = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((JJ => JJ.key))
        }
        has(JJ) {
          return JJ in this._keyIndices
        }
        priority(JJ) {
          let ZJ = this._keyIndices[JJ];
          if (void 0 !== ZJ) return this._arr[ZJ].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(JJ, ZJ) {
          let cJ = this._keyIndices,
            eJ = String(JJ);
          if (!(eJ in cJ)) {
            let JJ = this._arr,
              sJ = JJ.length;
            return cJ[eJ] = sJ, JJ.push({
              key: eJ,
              priority: ZJ
            }), this._decrease(sJ), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let JJ = this._arr.pop();
          return delete this._keyIndices[JJ.key], this._heapify(0), JJ.key
        }
        decrease(JJ, ZJ) {
          let cJ = this._keyIndices[JJ];
          if (void 0 === cJ) throw new Error(`Key not found: ${JJ}`);
          let eJ = this._arr[cJ].priority;
          if (ZJ > eJ) throw new Error(`New priority is greater than current priority. Key: ${JJ} Old: ${eJ} New: ${ZJ}`);
          this._arr[cJ].priority = ZJ, this._decrease(cJ)
        }
        _heapify(JJ) {
          let ZJ = this._arr,
            cJ = 2 * JJ,
            eJ = cJ + 1,
            sJ = JJ;
          cJ < ZJ.length && (sJ = ZJ[cJ].priority < ZJ[sJ].priority ? cJ : sJ, eJ < ZJ.length && (sJ = ZJ[eJ].priority < ZJ[sJ].priority ? eJ : sJ), sJ !== JJ && (this._swap(JJ, sJ), this._heapify(sJ)))
        }
        _decrease(JJ) {
          let ZJ, cJ = this._arr,
            eJ = cJ[JJ].priority;
          for (; 0 !== JJ && (ZJ = JJ >> 1, !(cJ[ZJ].priority < eJ));) this._swap(JJ, ZJ), JJ = ZJ
        }
        _swap(JJ, ZJ) {
          let cJ = this._arr,
            eJ = this._keyIndices,
            sJ = cJ[JJ],
            nJ = cJ[ZJ];
          cJ[JJ] = nJ, cJ[ZJ] = sJ, eJ[nJ.key] = JJ, eJ[sJ.key] = ZJ
        }
      },
      LJ = () => 1;

    function AJ(JJ, ZJ, cJ, eJ) {
      return function(JJ, ZJ, cJ, eJ) {
        let sJ, nJ, WJ = {},
          PJ = new wJ,
          xJ = function(JJ) {
            let ZJ = JJ.v !== sJ ? JJ.v : JJ.w,
              eJ = WJ[ZJ];
            if (!eJ) return;
            let xJ = cJ(JJ),
              FJ = nJ.distance + xJ;
            if (xJ < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + JJ + " Weight: " + xJ);
            FJ < eJ.distance && (eJ.distance = FJ, eJ.predecessor = sJ, PJ.decrease(ZJ, FJ))
          };
        for (JJ.nodes().forEach((function(JJ) {
            let cJ = JJ === ZJ ? 0 : Number.POSITIVE_INFINITY;
            WJ[JJ] = {
              distance: cJ,
              predecessor: ""
            }, PJ.add(JJ, cJ)
          })); PJ.size() > 0;) {
          sJ = PJ.removeMin();
          let JJ = WJ[sJ];
          if (!JJ || JJ.distance === Number.POSITIVE_INFINITY) break;
          nJ = JJ, eJ(sJ).forEach(xJ)
        }
        return WJ
      }(JJ, String(ZJ), cJ || LJ, eJ || function(ZJ) {
        var cJ;
        return null != (cJ = JJ.outEdges(ZJ)) ? cJ : []
      })
    }

    function bJ(JJ, ZJ, cJ) {
      return JJ.nodes().reduce((function(eJ, sJ) {
        return eJ[sJ] = AJ(JJ, sJ, ZJ, cJ), eJ
      }), {})
    }

    function EJ(JJ) {
      let ZJ = 0,
        cJ = [],
        eJ = {},
        sJ = [];

      function nJ(WJ) {
        var PJ;
        let xJ = eJ[WJ] = {
          onStack: !0,
          lowlink: ZJ,
          index: ZJ++
        };
        if (cJ.push(WJ), null == (PJ = JJ.successors(WJ)) || PJ.forEach((function(JJ) {
            if (JJ in eJ) {
              let ZJ = eJ[JJ];
              null != ZJ && ZJ.onStack && (xJ.lowlink = Math.min(xJ.lowlink, ZJ.index))
            } else {
              nJ(JJ);
              let ZJ = eJ[JJ];
              ZJ && (xJ.lowlink = Math.min(xJ.lowlink, ZJ.lowlink))
            }
          })), xJ.lowlink === xJ.index) {
          let JJ, ZJ = [];
          do {
            JJ = cJ.pop();
            let sJ = eJ[JJ];
            sJ && (sJ.onStack = !1), ZJ.push(JJ)
          } while (WJ !== JJ);
          sJ.push(ZJ)
        }
      }
      return JJ.nodes().forEach((function(JJ) {
        JJ in eJ || nJ(JJ)
      })), sJ
    }

    function HJ(JJ) {
      return EJ(JJ).filter((function(ZJ) {
        var cJ;
        let eJ = ZJ[0];
        return !!eJ && (ZJ.length > 1 || 1 === ZJ.length && (null != (cJ = JJ.outEdges(eJ, eJ)) ? cJ : []).length > 0)
      }))
    }
    var aJ = () => 1;

    function vJ(JJ, ZJ, cJ) {
      return function(JJ, ZJ, cJ) {
        let eJ = {},
          sJ = JJ.nodes();
        return sJ.forEach((function(JJ) {
          let nJ = {};
          eJ[JJ] = nJ, nJ[JJ] = {
            distance: 0,
            predecessor: ""
          }, sJ.forEach((function(ZJ) {
            JJ !== ZJ && (nJ[ZJ] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), cJ(JJ).forEach((function(cJ) {
            let eJ = cJ.v === JJ ? cJ.w : cJ.v,
              sJ = ZJ(cJ);
            nJ[eJ] = {
              distance: sJ,
              predecessor: JJ
            }
          }))
        })), sJ.forEach((function(JJ) {
          let ZJ = eJ[JJ];
          ZJ && sJ.forEach((function(cJ) {
            let nJ = eJ[cJ];
            nJ && sJ.forEach((function(cJ) {
              let eJ = nJ[JJ],
                sJ = ZJ[cJ],
                WJ = nJ[cJ];
              if (eJ && sJ && WJ) {
                let JJ = eJ.distance + sJ.distance;
                JJ < WJ.distance && (WJ.distance = JJ, WJ.predecessor = sJ.predecessor)
              }
            }))
          }))
        })), eJ
      }(JJ, ZJ || aJ, cJ || function(ZJ) {
        var cJ;
        return null != (cJ = JJ.outEdges(ZJ)) ? cJ : []
      })
    }
    var zJ = class extends Error {
      constructor(JJ) {
        super(JJ), this.name = "CycleException"
      }
    };

    function QJ(JJ) {
      let ZJ = {},
        cJ = {},
        eJ = [];
      if (JJ.sinks().forEach((function sJ(nJ) {
          var WJ;
          if (nJ in cJ) throw new zJ;
          nJ in ZJ || (cJ[nJ] = !0, ZJ[nJ] = !0, null == (WJ = JJ.predecessors(nJ)) || WJ.forEach(sJ), delete cJ[nJ], eJ.push(nJ))
        })), Object.keys(ZJ).length !== JJ.nodeCount()) throw new zJ;
      return eJ
    }

    function VJ(JJ) {
      try {
        QJ(JJ)
      } catch (ZJ) {
        if (ZJ instanceof zJ) return !1;
        throw ZJ
      }
      return !0
    }

    function GJ(JJ, ZJ, cJ, eJ, sJ) {
      Array.isArray(ZJ) || (ZJ = [ZJ]);
      let nJ = ZJ => {
          var cJ;
          return null != (cJ = JJ.isDirected() ? JJ.successors(ZJ) : JJ.neighbors(ZJ)) ? cJ : []
        },
        WJ = {};
      return ZJ.forEach((function(ZJ) {
        if (!JJ.hasNode(ZJ)) throw new Error("Graph does not have node: " + ZJ);
        sJ = kJ(JJ, ZJ, "post" === cJ, WJ, nJ, eJ, sJ)
      })), sJ
    }

    function kJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      return ZJ in eJ || (eJ[ZJ] = !0, cJ || (WJ = nJ(WJ, ZJ)), sJ(ZJ).forEach((function(ZJ) {
        WJ = kJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ)
      })), cJ && (WJ = nJ(WJ, ZJ))), WJ
    }

    function dJ(JJ, ZJ, cJ) {
      return GJ(JJ, ZJ, cJ, (function(JJ, ZJ) {
        return JJ.push(ZJ), JJ
      }), [])
    }

    function MJ(JJ, ZJ) {
      return dJ(JJ, ZJ, "post")
    }

    function YJ(JJ, ZJ) {
      return dJ(JJ, ZJ, "pre")
    }

    function uJ(JJ, ZJ) {
      var cJ;
      let eJ, sJ = new xJ,
        nJ = {},
        WJ = new wJ;

      function PJ(JJ) {
        let cJ = JJ.v === eJ ? JJ.w : JJ.v,
          sJ = WJ.priority(cJ);
        if (void 0 !== sJ) {
          let PJ = ZJ(JJ);
          PJ < sJ && (nJ[cJ] = eJ, WJ.decrease(cJ, PJ))
        }
      }
      if (0 === JJ.nodeCount()) return sJ;
      JJ.nodes().forEach((function(JJ) {
        WJ.add(JJ, Number.POSITIVE_INFINITY), sJ.setNode(JJ)
      }));
      let FJ = JJ.nodes()[0];
      void 0 !== FJ && WJ.decrease(FJ, 0);
      let iJ = !1;
      for (; WJ.size() > 0;) {
        if (eJ = WJ.removeMin(), eJ in nJ) sJ.setEdge(eJ, nJ[eJ]);
        else {
          if (iJ) throw new Error("Input graph is not connected: " + JJ);
          iJ = !0
        }
        null == (cJ = JJ.nodeEdges(eJ)) || cJ.forEach(PJ)
      }
      return sJ
    }

    function OJ(JJ, ZJ, cJ, eJ) {
      return function(JJ, ZJ, cJ, eJ) {
        if (void 0 === cJ) return AJ(JJ, ZJ, cJ, eJ);
        let sJ = !1,
          nJ = JJ.nodes();
        for (let WJ = 0; WJ < nJ.length; WJ++) {
          let PJ = nJ[WJ];
          if (void 0 === PJ) continue;
          let xJ = eJ(PJ);
          for (let JJ = 0; JJ < xJ.length; JJ++) {
            let ZJ = xJ[JJ];
            if (!ZJ) continue;
            let eJ = ZJ.v === PJ ? ZJ.v : ZJ.w;
            cJ({
              v: eJ,
              w: eJ === ZJ.v ? ZJ.w : ZJ.v
            }) < 0 && (sJ = !0)
          }
          if (sJ) return jJ(JJ, ZJ, cJ, eJ)
        }
        return AJ(JJ, ZJ, cJ, eJ)
      }(JJ, ZJ, cJ, null != eJ ? eJ : ZJ => {
        var cJ;
        return null != (cJ = JJ.outEdges(ZJ)) ? cJ : []
      })
    }
    var KJ = xJ;

    function lJ(JJ, ZJ, cJ, eJ) {
      let sJ = eJ;
      for (; JJ.hasNode(sJ);) sJ = oJ(eJ);
      return cJ.dummy = ZJ, JJ.setNode(sJ, cJ), sJ
    }

    function NJ(JJ) {
      let ZJ = new KJ({
        multigraph: JJ.isMultigraph()
      }).setGraph(JJ.graph());
      return JJ.nodes().forEach((cJ => {
        JJ.children(cJ).length || ZJ.setNode(cJ, JJ.node(cJ))
      })), JJ.edges().forEach((cJ => {
        ZJ.setEdge(cJ, JJ.edge(cJ))
      })), ZJ
    }

    function yJ(JJ, ZJ) {
      let cJ, eJ, sJ = JJ.x,
        nJ = JJ.y,
        WJ = ZJ.x - sJ,
        PJ = ZJ.y - nJ,
        xJ = JJ.width / 2,
        FJ = JJ.height / 2;
      if (!WJ && !PJ) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(PJ) * xJ > Math.abs(WJ) * FJ ? (PJ < 0 && (FJ = -FJ), cJ = FJ * WJ / PJ, eJ = FJ) : (WJ < 0 && (xJ = -xJ), cJ = xJ, eJ = xJ * PJ / WJ), {
        x: sJ + cJ,
        y: nJ + eJ
      }
    }

    function DJ(JJ) {
      let ZJ = JZ(fJ(JJ) + 1).map((() => []));
      return JJ.nodes().forEach((cJ => {
        let eJ = JJ.node(cJ),
          sJ = eJ.rank;
        void 0 !== sJ && (ZJ[sJ] || (ZJ[sJ] = []), ZJ[sJ][eJ.order] = cJ)
      })), ZJ
    }

    function BJ(JJ, ZJ, cJ, eJ) {
      let sJ = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (sJ.rank = cJ, sJ.order = eJ), lJ(JJ, "border", sJ, ZJ)
    }
    var rJ = 65535;

    function mJ(JJ, ZJ) {
      if (ZJ.length > rJ) {
        let cJ = function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rJ,
            cJ = [];
          for (let eJ = 0; eJ < JJ.length; eJ += ZJ) {
            let sJ = JJ.slice(eJ, eJ + ZJ);
            cJ.push(sJ)
          }
          return cJ
        }(ZJ);
        return JJ(...cJ.map((ZJ => JJ(...ZJ))))
      }
      return JJ(...ZJ)
    }

    function fJ(JJ) {
      let ZJ = JJ.nodes().map((ZJ => {
        let cJ = JJ.node(ZJ).rank;
        return void 0 === cJ ? Number.MIN_VALUE : cJ
      }));
      return mJ(Math.max, ZJ)
    }

    function XJ(JJ, ZJ) {
      let cJ = Date.now();
      try {
        return ZJ()
      } finally {
        console.log(JJ + " time: " + (Date.now() - cJ) + "ms")
      }
    }

    function UJ(JJ, ZJ) {
      return ZJ()
    }
    var TJ = 0;

    function oJ(JJ) {
      return JJ + "" + ++TJ
    }

    function JZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ZJ && (ZJ = JJ, JJ = 0);
      let eJ = JJ => JJ < ZJ;
      cJ < 0 && (eJ = JJ => ZJ < JJ);
      let sJ = [];
      for (let nJ = JJ; eJ(nJ); nJ += cJ) sJ.push(nJ);
      return sJ
    }

    function ZZ(JJ, ZJ) {
      let cJ = {};
      for (let eJ of ZJ) void 0 !== JJ[eJ] && (cJ[eJ] = JJ[eJ]);
      return cJ
    }

    function cZ(JJ, ZJ) {
      let cJ;
      return cJ = "string" == typeof ZJ ? JJ => JJ[ZJ] : ZJ, Object.entries(JJ).reduce(((JJ, ZJ) => {
        let [eJ, sJ] = ZJ;
        return JJ[eJ] = cJ(sJ, eJ), JJ
      }), {})
    }
    var eZ = "\0";

    function sZ(JJ, ZJ, cJ) {
      var eJ, sJ, nJ, WJ, PJ, xJ;
      if (!(JJ && ZJ && cJ && "edge" === ZJ.dummy && "edge" === cJ.dummy && ZJ.edgeObj && cJ.edgeObj && JJ[ZJ.edgeObj.v] && JJ[cJ.edgeObj.v] && JJ[ZJ.edgeObj.w] && JJ[cJ.edgeObj.w])) return 0;
      let FJ = !0;
      ZJ.edgeObj.w === cJ.edgeObj.w && (FJ = !1);
      let iJ = FJ ? null != (sJ = null == (eJ = JJ[ZJ.edgeObj.v]) ? void 0 : eJ.rank) ? sJ : NaN : null != (WJ = null == (nJ = JJ[ZJ.edgeObj.w]) ? void 0 : nJ.rank) ? WJ : NaN,
        hJ = Object.entries(JJ).find((JJ => {
          var cJ, eJ;
          return (null == (cJ = JJ[1].edgeObj) ? void 0 : cJ.v) === ZJ.edgeObj.v && (null == (eJ = JJ[1].edgeObj) ? void 0 : eJ.w) === ZJ.edgeObj.w && JJ[1].rank === iJ
        })),
        SJ = Object.entries(JJ).find((JJ => {
          var ZJ, eJ;
          return (null == (ZJ = JJ[1].edgeObj) ? void 0 : ZJ.v) === cJ.edgeObj.v && (null == (eJ = JJ[1].edgeObj) ? void 0 : eJ.w) === cJ.edgeObj.w && JJ[1].rank === iJ
        }));
      if (!hJ || !SJ) return 0;
      let RJ = null != (PJ = hJ[1].order) ? PJ : NaN,
        CJ = null != (xJ = SJ[1].order) ? xJ : NaN;
      return isNaN(RJ - CJ) ? 0 : RJ - CJ
    }
    var nZ = "3.1.1";

    function WZ(JJ) {
      JJ._prev._next = JJ._next, JJ._next._prev = JJ._prev, delete JJ._next, delete JJ._prev
    }

    function PZ(JJ, ZJ) {
      if ("_next" !== JJ && "_prev" !== JJ) return ZJ
    }
    var xZ = class {
        constructor() {
          sJ(this, "_sentinel");
          let JJ = {};
          JJ._next = JJ._prev = JJ, this._sentinel = JJ
        }
        dequeue() {
          let JJ = this._sentinel,
            ZJ = JJ._prev;
          if (ZJ !== JJ) return WZ(ZJ), ZJ
        }
        enqueue(JJ) {
          let ZJ = this._sentinel;
          JJ._prev && JJ._next && WZ(JJ), JJ._next = ZJ._next, ZJ._next._prev = JJ, ZJ._next = JJ, JJ._prev = ZJ
        }
        toString() {
          let JJ = [],
            ZJ = this._sentinel,
            cJ = ZJ._prev;
          for (; cJ !== ZJ;) JJ.push(JSON.stringify(cJ, PZ)), cJ = cJ._prev;
          return "[" + JJ.join(", ") + "]"
        }
      },
      FZ = () => 1;

    function iZ(JJ, ZJ) {
      if (JJ.nodeCount() <= 1) return [];
      let cJ = function(JJ, ZJ) {
        let cJ = new KJ,
          eJ = 0,
          sJ = 0;
        JJ.nodes().forEach((JJ => {
          cJ.setNode(JJ, {
            v: JJ,
            in: 0,
            out: 0
          })
        })), JJ.edges().forEach((JJ => {
          let nJ = cJ.edge(JJ.v, JJ.w) || 0,
            WJ = ZJ(JJ),
            PJ = nJ + WJ;
          cJ.setEdge(JJ.v, JJ.w, PJ);
          let xJ = cJ.node(JJ.v),
            FJ = cJ.node(JJ.w);
          sJ = Math.max(sJ, xJ.out += WJ), eJ = Math.max(eJ, FJ.in += WJ)
        }));
        let nJ = function(JJ) {
            let ZJ = [];
            for (let cJ = 0; cJ < JJ; cJ++) ZJ.push(cJ);
            return ZJ
          }(sJ + eJ + 3).map((() => new xZ)),
          WJ = eJ + 1;
        return cJ.nodes().forEach((JJ => {
          SZ(nJ, WJ, cJ.node(JJ))
        })), {
          graph: cJ,
          buckets: nJ,
          zeroIdx: WJ
        }
      }(JJ, ZJ || FZ);
      return function(JJ, ZJ, cJ) {
        var eJ;
        let sJ, nJ = [],
          WJ = ZJ[ZJ.length - 1],
          PJ = ZJ[0];
        for (; JJ.nodeCount();) {
          for (; sJ = PJ.dequeue();) hZ(JJ, ZJ, cJ, sJ);
          for (; sJ = WJ.dequeue();) hZ(JJ, ZJ, cJ, sJ);
          if (JJ.nodeCount())
            for (let WJ = ZJ.length - 2; WJ > 0; --WJ)
              if (sJ = null == (eJ = ZJ[WJ]) ? void 0 : eJ.dequeue(), sJ) {
                nJ = nJ.concat(hZ(JJ, ZJ, cJ, sJ, !0) || []);
                break
              }
        }
        return nJ
      }(cJ.graph, cJ.buckets, cJ.zeroIdx).flatMap((ZJ => JJ.outEdges(ZJ.v, ZJ.w) || []))
    }

    function hZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = [],
        WJ = sJ ? nJ : void 0;
      return (JJ.inEdges(eJ.v) || []).forEach((eJ => {
        let WJ = JJ.edge(eJ),
          PJ = JJ.node(eJ.v);
        sJ && nJ.push({
          v: eJ.v,
          w: eJ.w
        }), PJ.out -= WJ, SZ(ZJ, cJ, PJ)
      })), (JJ.outEdges(eJ.v) || []).forEach((eJ => {
        let sJ = JJ.edge(eJ),
          nJ = eJ.w,
          WJ = JJ.node(nJ);
        WJ.in -= sJ, SZ(ZJ, cJ, WJ)
      })), JJ.removeNode(eJ.v), WJ
    }

    function SZ(JJ, ZJ, cJ) {
      var eJ, sJ, nJ;
      cJ.out ? cJ.in ? null == (nJ = JJ[cJ.out - cJ.in + ZJ]) || nJ.enqueue(cJ) : null == (sJ = JJ[JJ.length - 1]) || sJ.enqueue(cJ) : null == (eJ = JJ[0]) || eJ.enqueue(cJ)
    }

    function RZ(JJ, ZJ) {
      var cJ;
      ("greedy" === JJ.graph().acyclicer ? iZ(JJ, (cJ = JJ, JJ => cJ.edge(JJ).weight)) : function(JJ, ZJ) {
        let cJ = [],
          eJ = {},
          sJ = {};

        function nJ(ZJ) {
          Object.hasOwn(sJ, ZJ) || (sJ[ZJ] = !0, eJ[ZJ] = !0, JJ.outEdges(ZJ).forEach((JJ => {
            Object.hasOwn(eJ, JJ.w) ? cJ.push(JJ) : nJ(JJ.w)
          })), delete eJ[ZJ])
        }

        function WJ(nJ) {
          var PJ;
          Object.hasOwn(sJ, nJ) || (sJ[nJ] = !0, eJ[nJ] = !0, null == (PJ = JJ.outEdges(nJ)) || PJ.forEach((sJ => {
            var PJ, xJ;
            Object.hasOwn(eJ, sJ.w) || (null == (PJ = ZJ.node(nJ)) ? void 0 : PJ.rank) > (null == (xJ = ZJ.node(sJ.w)) ? void 0 : xJ.rank) && function(JJ, ZJ, cJ) {
              let eJ = new Set;

              function sJ(ZJ) {
                var nJ;
                if (JJ.sources().includes(ZJ)) return !0;
                eJ.add(ZJ);
                for (let WJ of null != (nJ = JJ.inEdges(ZJ)) ? nJ : [])
                  if ((WJ.v !== cJ.v || WJ.w !== cJ.w) && !eJ.has(WJ.v) && sJ(WJ.v)) return !0;
                return !1
              }
              return sJ(ZJ)
            }(JJ, sJ.w, sJ) ? cJ.push(sJ) : WJ(sJ.w)
          })), delete eJ[nJ])
        }
        let PJ = nJ;
        return ZJ && "function" == typeof ZJ.node && (PJ = WJ), JJ.sources().forEach(PJ), JJ.nodes().forEach(PJ), cJ
      }(JJ, null != ZJ ? ZJ : null)).forEach((ZJ => {
        let cJ = JJ.edge(ZJ);
        JJ.removeEdge(ZJ), cJ.forwardName = ZJ.name, cJ.reversed = !0, JJ.setEdge(ZJ.w, ZJ.v, cJ, oJ("rev"))
      }))
    }

    function CZ(JJ) {
      JJ.graph().dummyChains = [], JJ.edges().forEach((ZJ => function(JJ, ZJ) {
        let cJ, eJ, sJ, nJ = ZJ.v,
          WJ = JJ.node(nJ).rank,
          PJ = ZJ.w,
          xJ = JJ.node(PJ).rank,
          FJ = ZJ.name,
          iJ = JJ.edge(ZJ),
          hJ = iJ.labelRank;
        if (xJ === WJ + 1) return;
        for (JJ.removeEdge(ZJ), sJ = 0, ++WJ; WJ < xJ; ++sJ, ++WJ) iJ.points = [], eJ = {
          width: 0,
          height: 0,
          edgeLabel: iJ,
          edgeObj: ZJ,
          rank: WJ
        }, cJ = lJ(JJ, "edge", eJ, "_d"), WJ === hJ && (eJ.width = iJ.width, eJ.height = iJ.height, eJ.dummy = "edge-label", eJ.labelpos = iJ.labelpos), JJ.setEdge(nJ, cJ, {
          weight: iJ.weight
        }, FJ), 0 === sJ && JJ.graph().dummyChains.push(cJ), nJ = cJ;
        JJ.setEdge(nJ, PJ, {
          weight: iJ.weight
        }, FJ)
      }(JJ, ZJ)))
    }

    function tZ(JJ) {
      let ZJ = {};
      JJ.sources().forEach((function cJ(eJ) {
        let sJ = JJ.node(eJ);
        if (Object.hasOwn(ZJ, eJ)) return sJ.rank;
        ZJ[eJ] = !0;
        let nJ = JJ.outEdges(eJ),
          WJ = nJ ? nJ.map((ZJ => null == ZJ ? Number.POSITIVE_INFINITY : cJ(ZJ.w) - JJ.edge(ZJ).minlen)) : [],
          PJ = mJ(Math.min, WJ);
        return PJ === Number.POSITIVE_INFINITY && (PJ = 0), sJ.rank = PJ
      }))
    }

    function gZ(JJ, ZJ) {
      return JJ.node(ZJ.w).rank - JJ.node(ZJ.v).rank - JJ.edge(ZJ).minlen
    }
    var pZ = function(JJ) {
      let ZJ = new KJ({
          directed: !1
        }),
        cJ = JJ.nodes();
      if (0 === cJ.length) throw new Error("Graph must have at least one node");
      let eJ, sJ, nJ = cJ[0],
        WJ = JJ.nodeCount();
      for (ZJ.setNode(nJ, {}); qZ(ZJ, JJ) < WJ && (eJ = jZ(ZJ, JJ), eJ);) sJ = ZJ.hasNode(eJ.v) ? gZ(JJ, eJ) : -gZ(JJ, eJ), IZ(ZJ, JJ, sJ);
      return ZJ
    };

    function qZ(JJ, ZJ) {
      return JJ.nodes().forEach((function cJ(eJ) {
        let sJ = ZJ.nodeEdges(eJ);
        sJ && sJ.forEach((sJ => {
          let nJ = sJ.v,
            WJ = eJ === nJ ? sJ.w : nJ;
          !JJ.hasNode(WJ) && !gZ(ZJ, sJ) && (JJ.setNode(WJ, {}), JJ.setEdge(eJ, WJ, {}), cJ(WJ))
        }))
      })), JJ.nodeCount()
    }

    function jZ(JJ, ZJ) {
      return ZJ.edges().reduce(((cJ, eJ) => {
        let sJ = Number.POSITIVE_INFINITY;
        return JJ.hasNode(eJ.v) !== JJ.hasNode(eJ.w) && (sJ = gZ(ZJ, eJ)), sJ < cJ[0] ? [sJ, eJ] : cJ
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function IZ(JJ, ZJ, cJ) {
      JJ.nodes().forEach((JJ => ZJ.node(JJ).rank += cJ))
    }
    var {
      preorder: wZ,
      postorder: LZ
    } = pJ, AZ = bZ;

    function bZ(JJ) {
      JJ = function(JJ) {
        let ZJ = (new KJ).setGraph(JJ.graph());
        return JJ.nodes().forEach((cJ => ZJ.setNode(cJ, JJ.node(cJ)))), JJ.edges().forEach((cJ => {
          let eJ = ZJ.edge(cJ.v, cJ.w) || {
              weight: 0,
              minlen: 1
            },
            sJ = JJ.edge(cJ);
          ZJ.setEdge(cJ.v, cJ.w, {
            weight: eJ.weight + sJ.weight,
            minlen: Math.max(eJ.minlen, sJ.minlen)
          })
        })), ZJ
      }(JJ), tZ(JJ);
      let ZJ, cJ, eJ = pZ(JJ);
      for (aZ(eJ), EZ(eJ, JJ); ZJ = zZ(eJ);) cJ = QZ(eJ, JJ, ZJ), VZ(eJ, JJ, ZJ, cJ)
    }

    function EZ(JJ, ZJ) {
      let cJ = LZ(JJ, JJ.nodes());
      cJ = cJ.slice(0, cJ.length - 1), cJ.forEach((cJ => function(JJ, ZJ, cJ) {
        let eJ = JJ.node(cJ).parent,
          sJ = JJ.edge(cJ, eJ);
        sJ.cutvalue = HZ(JJ, ZJ, cJ)
      }(JJ, ZJ, cJ)))
    }

    function HZ(JJ, ZJ, cJ) {
      let eJ = JJ.node(cJ).parent,
        sJ = !0,
        nJ = ZJ.edge(cJ, eJ),
        WJ = 0;
      nJ || (sJ = !1, nJ = ZJ.edge(eJ, cJ)), WJ = nJ.weight;
      let PJ = ZJ.nodeEdges(cJ);
      return PJ && PJ.forEach((nJ => {
        let PJ = nJ.v === cJ,
          xJ = PJ ? nJ.w : nJ.v;
        if (xJ !== eJ) {
          let eJ = PJ === sJ,
            FJ = ZJ.edge(nJ).weight;
          if (WJ += eJ ? FJ : -FJ, function(JJ, ZJ, cJ) {
              return JJ.hasEdge(ZJ, cJ)
            }(JJ, cJ, xJ)) {
            let ZJ = JJ.edge(cJ, xJ).cutvalue;
            WJ += eJ ? -ZJ : ZJ
          }
        }
      })), WJ
    }

    function aZ(JJ, ZJ) {
      arguments.length < 2 && (ZJ = JJ.nodes()[0]), vZ(JJ, {}, 1, ZJ)
    }

    function vZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = cJ,
        WJ = JJ.node(eJ);
      ZJ[eJ] = !0;
      let PJ = JJ.neighbors(eJ);
      return PJ && PJ.forEach((sJ => {
        Object.hasOwn(ZJ, sJ) || (cJ = vZ(JJ, ZJ, cJ, sJ, eJ))
      })), WJ.low = nJ, WJ.lim = cJ++, sJ ? WJ.parent = sJ : delete WJ.parent, cJ
    }

    function zZ(JJ) {
      return JJ.edges().find((ZJ => JJ.edge(ZJ).cutvalue < 0))
    }

    function QZ(JJ, ZJ, cJ) {
      let eJ = cJ.v,
        sJ = cJ.w;
      ZJ.hasEdge(eJ, sJ) || (eJ = cJ.w, sJ = cJ.v);
      let nJ = JJ.node(eJ),
        WJ = JJ.node(sJ),
        PJ = nJ,
        xJ = !1;
      return nJ.lim > WJ.lim && (PJ = WJ, xJ = !0), ZJ.edges().filter((ZJ => xJ === GZ(JJ, JJ.node(ZJ.v), PJ) && xJ !== GZ(JJ, JJ.node(ZJ.w), PJ))).reduce(((JJ, cJ) => gZ(ZJ, cJ) < gZ(ZJ, JJ) ? cJ : JJ))
    }

    function VZ(JJ, ZJ, cJ, eJ) {
      let sJ = cJ.v,
        nJ = cJ.w;
      JJ.removeEdge(sJ, nJ), JJ.setEdge(eJ.v, eJ.w, {}), aZ(JJ), EZ(JJ, ZJ),
        function(JJ, ZJ) {
          let cJ = JJ.nodes().find((ZJ => !JJ.node(ZJ).parent));
          if (!cJ) return;
          let eJ = wZ(JJ, [cJ]);
          eJ = eJ.slice(1), eJ.forEach((cJ => {
            let eJ = JJ.node(cJ).parent,
              sJ = ZJ.edge(cJ, eJ),
              nJ = !1;
            sJ || (sJ = ZJ.edge(eJ, cJ), nJ = !0), ZJ.node(cJ).rank = ZJ.node(eJ).rank + (nJ ? sJ.minlen : -sJ.minlen)
          }))
        }(JJ, ZJ)
    }

    function GZ(JJ, ZJ, cJ) {
      return cJ.low <= ZJ.lim && ZJ.lim <= cJ.lim
    }
    bZ.initLowLimValues = aZ, bZ.initCutValues = EZ, bZ.calcCutValue = HZ, bZ.leaveEdge = zZ, bZ.enterEdge = QZ, bZ.exchangeEdges = VZ;
    var kZ = function(JJ) {
      let ZJ = JJ.graph().ranker;
      if ("function" == typeof ZJ) return ZJ(JJ);
      switch (ZJ) {
        case "network-simplex":
        default:
          MZ(JJ);
          break;
        case "tight-tree":
          ! function(JJ) {
            tZ(JJ), pZ(JJ)
          }(JJ);
          break;
        case "longest-path":
          dZ(JJ);
        case "none":
      }
    };
    var dZ = tZ;

    function MZ(JJ) {
      AZ(JJ)
    }
    var YZ = function(JJ) {
      let ZJ = function(JJ) {
          let ZJ = {},
            cJ = 0;

          function eJ(sJ) {
            let nJ = cJ;
            JJ.children(sJ).forEach(eJ), ZJ[sJ] = {
              low: nJ,
              lim: cJ++
            }
          }
          return JJ.children(eZ).forEach(eJ), ZJ
        }(JJ),
        cJ = JJ.graph();
      if (!Array.isArray(cJ.dummyChains)) return;
      cJ.dummyChains.forEach((cJ => {
        let eJ = JJ.node(cJ),
          sJ = eJ.edgeObj,
          nJ = function(JJ, ZJ, cJ, eJ) {
            let sJ, nJ = [],
              WJ = [],
              PJ = Math.min(ZJ[cJ].low, ZJ[eJ].low),
              xJ = Math.max(ZJ[cJ].lim, ZJ[eJ].lim);
            sJ = cJ;
            do {
              sJ = JJ.parent(sJ), nJ.push(sJ)
            } while (sJ && (ZJ[sJ].low > PJ || xJ > ZJ[sJ].lim));
            let FJ = sJ,
              iJ = eJ;
            for (;
              (iJ = JJ.parent(iJ)) !== FJ;) WJ.push(iJ);
            return {
              path: nJ.concat(WJ.reverse()),
              lca: FJ
            }
          }(JJ, ZJ, sJ.v, sJ.w),
          WJ = nJ.path,
          PJ = nJ.lca,
          xJ = 0,
          FJ = WJ[xJ],
          iJ = !0;
        for (; cJ !== sJ.w;) {
          if (eJ = JJ.node(cJ), iJ) {
            for (;
              (FJ = WJ[xJ]) !== PJ && JJ.node(FJ).maxRank < eJ.rank;) xJ++;
            FJ === PJ && (iJ = !1)
          }
          if (!iJ) {
            for (; xJ < WJ.length - 1 && JJ.node(WJ[xJ + 1]).minRank <= eJ.rank;) xJ++;
            FJ = WJ[xJ]
          }
          void 0 !== FJ && JJ.setParent(cJ, FJ), cJ = JJ.successors(cJ)[0]
        }
      }))
    };

    function uZ(JJ) {
      let ZJ = lJ(JJ, "root", {}, "_root"),
        cJ = function(JJ) {
          let ZJ = {};

          function cJ(eJ, sJ) {
            let nJ = JJ.children(eJ);
            nJ && nJ.length && nJ.forEach((JJ => cJ(JJ, sJ + 1))), ZJ[eJ] = sJ
          }
          return JJ.children(eZ).forEach((JJ => cJ(JJ, 1))), ZJ
        }(JJ),
        eJ = Object.values(cJ),
        sJ = mJ(Math.max, eJ) - 1,
        nJ = 2 * sJ + 1;
      JJ.graph().nestingRoot = ZJ, JJ.edges().forEach((ZJ => JJ.edge(ZJ).minlen *= nJ));
      let WJ = function(JJ) {
        return JJ.edges().reduce(((ZJ, cJ) => ZJ + JJ.edge(cJ).weight), 0)
      }(JJ) + 1;
      JJ.children(eZ).forEach((eJ => {
        OZ(JJ, ZJ, nJ, WJ, sJ, cJ, eJ)
      })), JJ.graph().nodeRankFactor = nJ
    }

    function OZ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
      var PJ;
      let xJ = JJ.children(WJ);
      if (!xJ.length) return void(WJ !== ZJ && JJ.setEdge(ZJ, WJ, {
        weight: 0,
        minlen: cJ
      }));
      let FJ = BJ(JJ, "_bt"),
        iJ = BJ(JJ, "_bb"),
        hJ = JJ.node(WJ);
      JJ.setParent(FJ, WJ), hJ.borderTop = FJ, JJ.setParent(iJ, WJ), hJ.borderBottom = iJ, xJ.forEach((PJ => {
        var xJ;
        OZ(JJ, ZJ, cJ, eJ, sJ, nJ, PJ);
        let hJ = JJ.node(PJ),
          SJ = hJ.borderTop ? hJ.borderTop : PJ,
          RJ = hJ.borderBottom ? hJ.borderBottom : PJ,
          CJ = hJ.borderTop ? eJ : 2 * eJ,
          tJ = SJ !== RJ ? 1 : sJ - (null != (xJ = nJ[WJ]) ? xJ : 0) + 1;
        JJ.setEdge(FJ, SJ, {
          weight: CJ,
          minlen: tJ,
          nestingEdge: !0
        }), JJ.setEdge(RJ, iJ, {
          weight: CJ,
          minlen: tJ,
          nestingEdge: !0
        })
      })), JJ.parent(WJ) || JJ.setEdge(ZJ, FJ, {
        weight: 0,
        minlen: sJ + (null != (PJ = nJ[WJ]) ? PJ : 0)
      })
    }
    var KZ = function(JJ) {
      JJ.children(eZ).forEach((function ZJ(cJ) {
        let eJ = JJ.children(cJ),
          sJ = JJ.node(cJ);
        if (eJ.length && eJ.forEach(ZJ), sJ && Object.hasOwn(sJ, "minRank")) {
          sJ.borderLeft = [], sJ.borderRight = [];
          for (let ZJ = sJ.minRank, eJ = sJ.maxRank + 1; ZJ < eJ; ++ZJ) lZ(JJ, "borderLeft", "_bl", cJ, sJ, ZJ), lZ(JJ, "borderRight", "_br", cJ, sJ, ZJ)
        }
      }))
    };

    function lZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      let WJ = {
          width: 0,
          height: 0,
          rank: nJ,
          borderType: ZJ
        },
        PJ = sJ[ZJ][nJ - 1],
        xJ = lJ(JJ, "border", WJ, cJ);
      sJ[ZJ][nJ] = xJ, JJ.setParent(xJ, eJ), PJ && JJ.setEdge(PJ, xJ, {
        weight: 1
      })
    }

    function NZ(JJ) {
      var ZJ;
      let cJ = null == (ZJ = JJ.graph().rankdir) ? void 0 : ZJ.toLowerCase();
      ("bt" === cJ || "rl" === cJ) && function(JJ) {
        JJ.nodes().forEach((ZJ => BZ(JJ.node(ZJ)))), JJ.edges().forEach((ZJ => {
          var cJ;
          let eJ = JJ.edge(ZJ);
          null == (cJ = eJ.points) || cJ.forEach(BZ), Object.hasOwn(eJ, "y") && BZ(eJ)
        }))
      }(JJ), ("lr" === cJ || "rl" === cJ) && (function(JJ) {
        JJ.nodes().forEach((ZJ => rZ(JJ.node(ZJ)))), JJ.edges().forEach((ZJ => {
          var cJ;
          let eJ = JJ.edge(ZJ);
          null == (cJ = eJ.points) || cJ.forEach(rZ), Object.hasOwn(eJ, "x") && rZ(eJ)
        }))
      }(JJ), yZ(JJ))
    }

    function yZ(JJ) {
      JJ.nodes().forEach((ZJ => DZ(JJ.node(ZJ)))), JJ.edges().forEach((ZJ => DZ(JJ.edge(ZJ))))
    }

    function DZ(JJ) {
      let ZJ = JJ.width;
      JJ.width = JJ.height, JJ.height = ZJ
    }

    function BZ(JJ) {
      JJ.y = -JJ.y
    }

    function rZ(JJ) {
      let ZJ = JJ.x;
      JJ.x = JJ.y, JJ.y = ZJ
    }

    function mZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        cJ = {},
        eJ = JJ.nodes().filter((ZJ => !JJ.children(ZJ).length)),
        sJ = eJ.map((ZJ => JJ.node(ZJ).rank)),
        nJ = JZ(mJ(Math.max, sJ) + 1).map((() => []));
      return eJ.sort(((ZJ, cJ) => JJ.node(ZJ).rank - JJ.node(cJ).rank)).forEach((function eJ(sJ) {
        if (cJ[sJ]) return;
        cJ[sJ] = !0;
        let WJ = JJ.node(sJ);
        nJ[WJ.rank].push(sJ);
        let PJ = JJ.successors(sJ);
        PJ && [...PJ].sort(((cJ, eJ) => function(cJ, eJ) {
          let sJ = JJ.node(cJ),
            nJ = JJ.node(eJ);
          return sZ(ZJ, sJ, nJ)
        }(cJ, eJ))).forEach(eJ)
      })), nJ
    }

    function fZ(JJ, ZJ) {
      let cJ = 0;
      for (let eJ = 1; eJ < ZJ.length; ++eJ) cJ += XZ(JJ, ZJ[eJ - 1], ZJ[eJ]);
      return cJ
    }

    function XZ(JJ, ZJ, cJ) {
      let eJ = function(JJ, ZJ) {
          return JJ.reduce(((JJ, cJ, eJ) => (JJ[cJ] = ZJ[eJ], JJ)), {})
        }(cJ, cJ.map(((JJ, ZJ) => ZJ))),
        sJ = ZJ.flatMap((ZJ => {
          let cJ = JJ.outEdges(ZJ);
          return cJ ? cJ.map((ZJ => ({
            pos: eJ[ZJ.w],
            weight: JJ.edge(ZJ).weight
          }))).sort(((JJ, ZJ) => JJ.pos - ZJ.pos)) : []
        })),
        nJ = 1;
      for (; nJ < cJ.length;) nJ <<= 1;
      let WJ = 2 * nJ - 1;
      nJ -= 1;
      let PJ = new Array(WJ).fill(0),
        xJ = 0;
      return sJ.forEach((JJ => {
        let ZJ = JJ.pos + nJ;
        PJ[ZJ] += JJ.weight;
        let cJ = 0;
        for (; ZJ > 0;) ZJ % 2 && (cJ += PJ[ZJ + 1]), ZJ = ZJ - 1 >> 1, PJ[ZJ] += JJ.weight;
        xJ += JJ.weight * cJ
      })), xJ
    }

    function UZ(JJ, ZJ) {
      let cJ = {};
      return JJ.forEach(((JJ, ZJ) => {
          let eJ = {
            indegree: 0,
            in: [],
            out: [],
            vs: [JJ.v],
            i: ZJ
          };
          void 0 !== JJ.barycenter && (eJ.barycenter = JJ.barycenter, eJ.weight = JJ.weight), cJ[JJ.v] = eJ
        })), ZJ.edges().forEach((JJ => {
          let ZJ = cJ[JJ.v],
            eJ = cJ[JJ.w];
          void 0 !== ZJ && void 0 !== eJ && (eJ.indegree++, ZJ.out.push(eJ))
        })),
        function(JJ) {
          let ZJ = [];

          function cJ(JJ) {
            return ZJ => {
              ZJ.merged || (void 0 === ZJ.barycenter || void 0 === JJ.barycenter || ZJ.barycenter >= JJ.barycenter) && function(JJ, ZJ) {
                let cJ = 0,
                  eJ = 0;
                JJ.weight && (cJ += JJ.barycenter * JJ.weight, eJ += JJ.weight), ZJ.weight && (cJ += ZJ.barycenter * ZJ.weight, eJ += ZJ.weight), JJ.vs = ZJ.vs.concat(JJ.vs), JJ.barycenter = cJ / eJ, JJ.weight = eJ, JJ.i = Math.min(ZJ.i, JJ.i), ZJ.merged = !0
              }(JJ, ZJ)
            }
          }

          function eJ(ZJ) {
            return cJ => {
              cJ.in.push(ZJ), 0 === --cJ.indegree && JJ.push(cJ)
            }
          }
          for (; JJ.length;) {
            let sJ = JJ.pop();
            ZJ.push(sJ), sJ.in.reverse().forEach(cJ(sJ)), sJ.out.forEach(eJ(sJ))
          }
          return ZJ.filter((JJ => !JJ.merged)).map((JJ => ZZ(JJ, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(cJ).filter((JJ => !JJ.indegree)))
    }

    function TZ(JJ, ZJ, cJ, eJ, sJ) {
      let nJ = {},
        WJ = null,
        PJ = null,
        xJ = sJ;
      "boolean" == typeof ZJ ? (xJ = ZJ, nJ = {}) : ZJ && (nJ = ZJ, WJ = null != cJ ? cJ : null, PJ = null != eJ ? eJ : null);
      let FJ = function(JJ, ZJ) {
          let cJ = {
            lhs: [],
            rhs: []
          };
          return JJ.forEach((JJ => {
            ZJ(JJ) ? cJ.lhs.push(JJ) : cJ.rhs.push(JJ)
          })), cJ
        }(JJ, (JJ => Object.hasOwn(JJ, "barycenter"))),
        iJ = FJ.lhs,
        hJ = FJ.rhs.sort(((JJ, ZJ) => ZJ.i - JJ.i)),
        SJ = [],
        RJ = 0,
        CJ = 0,
        tJ = 0;
      iJ.sort(function(JJ, ZJ, cJ) {
        return (eJ, sJ) => {
          if (eJ.barycenter < sJ.barycenter) return -1;
          if (eJ.barycenter > sJ.barycenter) return 1;
          if (JJ && ("string" == typeof eJ.vs[0] || "string" == typeof sJ.vs[0])) {
            let cJ = JJ.node(eJ.vs[0]),
              nJ = JJ.node(sJ.vs[0]),
              WJ = sZ(ZJ, cJ, nJ);
            if (0 !== WJ) return WJ
          }
          return cJ ? sJ.i - eJ.i : eJ.i - sJ.i
        }
      }(PJ, WJ, !!xJ));
      for (let [pJ, qJ] of Object.entries(nJ)) {
        let JJ = iJ.findIndex((JJ => JJ.vs[0] === pJ));
        iJ.splice(JJ + 1, 0, qJ)
      }
      tJ = oZ(SJ, hJ, tJ), iJ.forEach((JJ => {
        tJ += JJ.vs.length, SJ.push(JJ.vs), RJ += JJ.barycenter * JJ.weight, CJ += JJ.weight, tJ = oZ(SJ, hJ, tJ)
      }));
      let gJ = {
        vs: SJ.flat(1)
      };
      return CJ && (gJ.barycenter = RJ / CJ, gJ.weight = CJ), gJ
    }

    function oZ(JJ, ZJ, cJ) {
      let eJ;
      for (; ZJ.length && (eJ = ZJ[ZJ.length - 1]).i <= cJ;) ZJ.pop(), JJ.push(eJ.vs), cJ++;
      return cJ
    }

    function Jc(JJ, ZJ, cJ, eJ, sJ) {
      var nJ, WJ, PJ, xJ, FJ, iJ, hJ, SJ, RJ, CJ, tJ;
      let gJ = null,
        pJ = sJ;
      "boolean" == typeof eJ ? (pJ = eJ, gJ = null) : void 0 !== eJ && (gJ = eJ);
      let qJ = JJ.children(ZJ),
        jJ = JJ.node(ZJ),
        IJ = jJ ? jJ.borderLeft : void 0,
        wJ = jJ ? jJ.borderRight : void 0,
        LJ = {};
      IJ && (qJ = qJ.filter((JJ => JJ !== IJ && JJ !== wJ)));
      let AJ = function(JJ) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ZJ => {
          let cJ = JJ.inEdges(ZJ);
          if (!cJ || !cJ.length) return {
            v: ZJ
          };
          {
            let eJ = cJ.reduce(((ZJ, cJ) => {
              let eJ = JJ.edge(cJ),
                sJ = JJ.node(cJ.v);
              return {
                sum: ZJ.sum + eJ.weight * sJ.order,
                weight: ZJ.weight + eJ.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ZJ,
              barycenter: eJ.sum / eJ.weight,
              weight: eJ.weight
            }
          }
        }))
      }(JJ, qJ);
      AJ.forEach((ZJ => {
        if (JJ.children(ZJ.v).length) {
          let {
            result: eJ
          } = Jc(JJ, ZJ.v, cJ, gJ, pJ);
          LJ[ZJ.v] = eJ, Object.hasOwn(eJ, "barycenter") && function(JJ, ZJ) {
            void 0 !== JJ.barycenter ? (JJ.barycenter = (JJ.barycenter * JJ.weight + ZJ.barycenter * ZJ.weight) / (JJ.weight + ZJ.weight), JJ.weight += ZJ.weight) : (JJ.barycenter = ZJ.barycenter, JJ.weight = ZJ.weight)
          }(ZJ, eJ)
        }
      }));
      let bJ = UZ(AJ, cJ);
      ! function(JJ, ZJ) {
        JJ.forEach((JJ => {
          JJ.vs = JJ.vs.flatMap((JJ => ZJ[JJ] ? ZJ[JJ].vs : JJ))
        }))
      }(bJ, LJ);
      let EJ = {},
        HJ = !1;
      for (let vJ = 0; vJ < bJ.length; vJ++)
        for (let ZJ = vJ + 1; ZJ < bJ.length; ZJ++)
          if (bJ[vJ] && bJ[ZJ] && null != (nJ = bJ[vJ]) && nJ.barycenter && null != (WJ = bJ[ZJ]) && WJ.barycenter && (null == (PJ = bJ[vJ]) ? void 0 : PJ.barycenter) === bJ[ZJ].barycenter) {
            let cJ = null != (FJ = null == (xJ = bJ[vJ]) ? void 0 : xJ.vs[0]) ? FJ : "",
              eJ = null != (hJ = null == (iJ = bJ[ZJ]) ? void 0 : iJ.vs[0]) ? hJ : "",
              sJ = JJ.node(cJ),
              nJ = JJ.node(eJ);
            if ("edge" === sJ.dummy && "edge" === nJ.dummy && (null == (SJ = sJ.edgeObj) ? void 0 : SJ.v) === (null == (RJ = nJ.edgeObj) ? void 0 : RJ.v) && (null == (CJ = sJ.edgeObj) ? void 0 : CJ.w) === (null == (tJ = nJ.edgeObj) ? void 0 : tJ.w)) {
              if (sJ.edgeLabel.reversed) {
                EJ[eJ] = bJ[vJ], bJ.splice(vJ, 1), vJ--;
                break
              }
              EJ[cJ] = bJ[ZJ], bJ.splice(ZJ, 1), ZJ--
            } else HJ = !0
          } let aJ = TZ(bJ, EJ, gJ, JJ, pJ);
      if (IJ && wJ) {
        aJ.vs = [IJ, aJ.vs, wJ].flat(1);
        let ZJ = JJ.predecessors(IJ);
        if (ZJ && ZJ.length) {
          let cJ = JJ.node(ZJ[0]),
            eJ = JJ.predecessors(wJ),
            sJ = JJ.node(eJ[0]);
          Object.hasOwn(aJ, "barycenter") || (aJ.barycenter = 0, aJ.weight = 0), aJ.barycenter = (aJ.barycenter * aJ.weight + cJ.order + sJ.order) / (aJ.weight + 2), aJ.weight += 2
        }
      }
      return Object.defineProperty(aJ, "result", {
        value: aJ,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(aJ, "usedBias", {
        value: HJ,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), aJ
    }

    function Zc(JJ, ZJ, cJ, eJ) {
      eJ || (eJ = JJ.nodes());
      let sJ = function(JJ) {
          let ZJ;
          for (; JJ.hasNode(ZJ = oJ("_root")););
          return ZJ
        }(JJ),
        nJ = new KJ({
          compound: !0
        }).setGraph({
          root: sJ
        }).setDefaultNodeLabel((ZJ => JJ.node(ZJ)));
      return eJ.forEach((eJ => {
        let WJ = JJ.node(eJ),
          PJ = JJ.parent(eJ);
        if (WJ.rank === ZJ || WJ.minRank <= ZJ && ZJ <= WJ.maxRank) {
          nJ.setNode(eJ), nJ.setParent(eJ, PJ || sJ);
          let xJ = JJ[cJ](eJ);
          xJ && xJ.forEach((ZJ => {
            let cJ = ZJ.v === eJ ? ZJ.w : ZJ.v,
              sJ = nJ.edge(cJ, eJ),
              WJ = void 0 !== sJ ? sJ.weight : 0;
            nJ.setEdge(cJ, eJ, {
              weight: JJ.edge(ZJ).weight + WJ
            })
          })), Object.hasOwn(WJ, "minRank") && nJ.setNode(eJ, {
            borderLeft: WJ.borderLeft[ZJ],
            borderRight: WJ.borderRight[ZJ]
          })
        }
      })), nJ
    }

    function cc(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ZJ.customOrder) return void ZJ.customOrder(JJ, cc);
      let eJ = fJ(JJ),
        sJ = ec(JJ, JZ(1, eJ + 1), "inEdges"),
        nJ = ec(JJ, JZ(eJ - 1, -1, -1), "outEdges"),
        WJ = mZ(JJ, cJ);
      if (nc(JJ, WJ), ZJ.disableOptimalOrderHeuristic) return;
      let PJ, xJ = Number.POSITIVE_INFINITY,
        FJ = ZJ.constraints || [];
      for (let iJ = 0, hJ = 0; hJ < 4; ++iJ, ++hJ) {
        sc(iJ % 2 ? sJ : nJ, iJ % 4 >= 2, FJ, cJ), WJ = DJ(JJ);
        let ZJ = fZ(JJ, WJ);
        ZJ < xJ ? (hJ = 0, PJ = Object.assign({}, WJ), xJ = ZJ) : ZJ === xJ && (PJ = structuredClone(WJ))
      }
      nc(JJ, PJ)
    }

    function ec(JJ, ZJ, cJ) {
      let eJ = new Map,
        sJ = (JJ, ZJ) => {
          eJ.has(JJ) || eJ.set(JJ, []), eJ.get(JJ).push(ZJ)
        };
      for (let nJ of JJ.nodes()) {
        let ZJ = JJ.node(nJ);
        if ("number" == typeof ZJ.rank && sJ(ZJ.rank, nJ), "number" == typeof ZJ.minRank && "number" == typeof ZJ.maxRank)
          for (let JJ = ZJ.minRank; JJ <= ZJ.maxRank; JJ++) JJ !== ZJ.rank && sJ(JJ, nJ)
      }
      return ZJ.map((function(ZJ) {
        return Zc(JJ, ZJ, cJ, eJ.get(ZJ) || [])
      }))
    }

    function sc(JJ, ZJ, cJ, eJ) {
      let sJ = !0,
        nJ = new KJ;
      JJ.forEach((function(JJ) {
        cJ.forEach((JJ => nJ.setEdge(JJ.left, JJ.right)));
        let WJ = JJ.graph().root,
          {
            result: PJ,
            usedBias: xJ
          } = Jc(JJ, WJ, nJ, eJ, sJ);
        ZJ && xJ && (sJ = !sJ), PJ.vs.forEach(((ZJ, cJ) => JJ.node(ZJ).order = cJ)),
          function(JJ, ZJ, cJ) {
            let eJ, sJ = {};
            cJ.forEach((cJ => {
              let nJ, WJ, PJ = JJ.parent(cJ);
              for (; PJ;) {
                if (nJ = JJ.parent(PJ), nJ ? (WJ = sJ[nJ], sJ[nJ] = PJ) : (WJ = eJ, eJ = PJ), WJ && WJ !== PJ) return void ZJ.setEdge(WJ, PJ);
                PJ = nJ
              }
            }))
          }(JJ, nJ, PJ.vs)
      }))
    }

    function nc(JJ, ZJ) {
      Object.values(ZJ).forEach((ZJ => ZJ.forEach(((ZJ, cJ) => JJ.node(ZJ).order = cJ))))
    }

    function Wc(JJ, ZJ, cJ) {
      if (ZJ > cJ) {
        let JJ = ZJ;
        ZJ = cJ, cJ = JJ
      }
      let eJ = JJ[ZJ];
      eJ || (JJ[ZJ] = eJ = {}), eJ[cJ] = !0
    }

    function Pc(JJ, ZJ, cJ) {
      if (ZJ > cJ) {
        let JJ = ZJ;
        ZJ = cJ, cJ = JJ
      }
      let eJ = JJ[ZJ];
      return void 0 !== eJ && Object.hasOwn(eJ, cJ)
    }

    function xc(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        nJ = {},
        WJ = function(JJ, ZJ, cJ, eJ) {
          let sJ = new KJ,
            nJ = JJ.graph(),
            WJ = function(JJ, ZJ, cJ) {
              return (eJ, sJ, nJ) => {
                let WJ, PJ = eJ.node(sJ),
                  xJ = eJ.node(nJ),
                  FJ = 0;
                if (FJ += PJ.width / 2, Object.hasOwn(PJ, "labelpos")) switch (PJ.labelpos.toLowerCase()) {
                  case "l":
                    WJ = -PJ.width / 2;
                    break;
                  case "r":
                    WJ = PJ.width / 2
                }
                if (WJ && (FJ += cJ ? WJ : -WJ), WJ = void 0, FJ += (PJ.dummy ? ZJ : JJ) / 2, FJ += (xJ.dummy ? ZJ : JJ) / 2, FJ += xJ.width / 2, Object.hasOwn(xJ, "labelpos")) switch (xJ.labelpos.toLowerCase()) {
                  case "l":
                    WJ = xJ.width / 2;
                    break;
                  case "r":
                    WJ = -xJ.width / 2
                }
                return WJ && (FJ += cJ ? WJ : -WJ), FJ
              }
            }(nJ.nodesep, nJ.edgesep, eJ);
          return ZJ.forEach((ZJ => {
            let eJ;
            ZJ.forEach((ZJ => {
              let nJ = cJ[ZJ];
              if (void 0 !== nJ) {
                if (sJ.setNode(nJ), void 0 !== eJ) {
                  let PJ = cJ[eJ];
                  if (void 0 !== PJ) {
                    let cJ = sJ.edge(PJ, nJ);
                    sJ.setEdge(PJ, nJ, Math.max(WJ(JJ, ZJ, eJ), cJ || 0))
                  }
                }
                eJ = ZJ
              }
            }))
          })), sJ
        }(JJ, ZJ, cJ, sJ),
        PJ = sJ ? "borderLeft" : "borderRight";

      function xJ(JJ, ZJ) {
        let cJ = WJ.nodes().slice(),
          eJ = {},
          sJ = cJ.pop();
        for (; sJ;) {
          if (eJ[sJ]) JJ(sJ);
          else {
            eJ[sJ] = !0, cJ.push(sJ);
            for (let JJ of ZJ(sJ)) cJ.push(JJ)
          }
          sJ = cJ.pop()
        }
      }
      return xJ((function(JJ) {
        let ZJ = WJ.inEdges(JJ);
        nJ[JJ] = ZJ ? ZJ.reduce(((JJ, ZJ) => {
          var cJ;
          let eJ = null != (cJ = nJ[ZJ.v]) ? cJ : 0,
            sJ = WJ.edge(ZJ);
          return Math.max(JJ, eJ + (void 0 !== sJ ? sJ : 0))
        }), 0) : 0
      }), (function(JJ) {
        return WJ.predecessors(JJ) || []
      })), xJ((function(ZJ) {
        let cJ = WJ.outEdges(ZJ),
          eJ = Number.POSITIVE_INFINITY;
        cJ && (eJ = cJ.reduce(((JJ, ZJ) => {
          let cJ = nJ[ZJ.w],
            eJ = WJ.edge(ZJ);
          return Math.min(JJ, (void 0 !== cJ ? cJ : 0) - (void 0 !== eJ ? eJ : 0))
        }), Number.POSITIVE_INFINITY));
        let sJ = JJ.node(ZJ);
        eJ !== Number.POSITIVE_INFINITY && sJ.borderType !== PJ && (nJ[ZJ] = Math.max(void 0 !== nJ[ZJ] ? nJ[ZJ] : 0, eJ))
      }), (function(JJ) {
        return WJ.successors(JJ) || []
      })), Object.keys(eJ).forEach((JJ => {
        var ZJ;
        let eJ = cJ[JJ];
        void 0 !== eJ && (nJ[JJ] = null != (ZJ = nJ[eJ]) ? ZJ : 0)
      })), nJ
    }

    function Fc(JJ, ZJ) {
      let cJ, eJ = DJ(JJ),
        sJ = Object.assign(function(JJ, ZJ) {
          let cJ = {};
          return ZJ.length && ZJ.reduce((function(ZJ, eJ) {
            let sJ = 0,
              nJ = 0,
              WJ = ZJ.length,
              PJ = eJ[eJ.length - 1];
            return eJ.forEach(((ZJ, xJ) => {
              let FJ = function(JJ, ZJ) {
                  if (JJ.node(ZJ).dummy) {
                    let cJ = JJ.predecessors(ZJ);
                    if (cJ) return cJ.find((ZJ => JJ.node(ZJ).dummy))
                  }
                }(JJ, ZJ),
                iJ = FJ ? JJ.node(FJ).order : WJ;
              (FJ || ZJ === PJ) && (eJ.slice(nJ, xJ + 1).forEach((ZJ => {
                let eJ = JJ.predecessors(ZJ);
                eJ && eJ.forEach((eJ => {
                  let nJ = JJ.node(eJ),
                    WJ = nJ.order;
                  (WJ < sJ || iJ < WJ) && (!nJ.dummy || !JJ.node(ZJ).dummy) && Wc(cJ, eJ, ZJ)
                }))
              })), nJ = xJ + 1, sJ = iJ)
            })), eJ
          })), cJ
        }(JJ, eJ), function(JJ, ZJ) {
          let cJ = {};

          function eJ(ZJ, eJ, sJ, nJ, WJ) {
            JZ(eJ, sJ).forEach((eJ => {
              let sJ = ZJ[eJ];
              if (void 0 !== sJ && JJ.node(sJ).dummy) {
                let ZJ = JJ.predecessors(sJ);
                ZJ && ZJ.forEach((ZJ => {
                  if (void 0 === ZJ) return;
                  let eJ = JJ.node(ZJ);
                  eJ.dummy && (eJ.order < nJ || eJ.order > WJ) && Wc(cJ, ZJ, sJ)
                }))
              }
            }))
          }
          return ZJ.length && ZJ.reduce((function(ZJ, cJ) {
            let sJ = -1,
              nJ = -1,
              WJ = 0;
            return cJ.forEach(((PJ, xJ) => {
              if ("border" === JJ.node(PJ).dummy) {
                let ZJ = JJ.predecessors(PJ);
                if (ZJ && ZJ.length) {
                  let PJ = ZJ[0];
                  if (void 0 === PJ) return;
                  nJ = JJ.node(PJ).order, eJ(cJ, WJ, xJ, sJ, nJ), WJ = xJ, sJ = nJ
                }
              }
              eJ(cJ, WJ, cJ.length, nJ, ZJ.length)
            })), cJ
          })), cJ
        }(JJ, eJ)),
        nJ = {};
      ["u", "d"].forEach((WJ => {
        cJ = "u" === WJ ? eJ : Object.values(eJ).reverse(), ["l", "r"].forEach((eJ => {
          "r" === eJ && (cJ = cJ.map((JJ => Object.values(JJ).reverse())));
          let PJ = function(JJ, ZJ, cJ, eJ, sJ) {
              let nJ = {},
                WJ = {},
                PJ = {};
              return ZJ.forEach((JJ => {
                JJ.forEach(((JJ, ZJ) => {
                  nJ[JJ] = JJ, WJ[JJ] = JJ, PJ[JJ] = ZJ
                }))
              })), ZJ.forEach((ZJ => {
                let xJ = -1,
                  FJ = -1,
                  iJ = !1,
                  hJ = ZJ,
                  SJ = ZJ.findIndex((ZJ => (null == sJ ? void 0 : sJ.includes(ZJ)) || ic(ZJ, JJ, sJ)));
                SJ > 0 && (hJ = [ZJ[SJ], ...ZJ.slice(0, SJ), ...ZJ.slice(SJ + 1)], iJ = !0), hJ.forEach((ZJ => {
                  var hJ;
                  let SJ = eJ(ZJ);
                  if (SJ && SJ.length) {
                    null != sJ && sJ.includes(ZJ) && (SJ = SJ.filter((ZJ => ic(ZJ, JJ, sJ))));
                    let eJ = SJ.sort(((JJ, ZJ) => {
                        let cJ = PJ[JJ],
                          eJ = PJ[ZJ];
                        return (void 0 !== cJ ? cJ : 0) - (void 0 !== eJ ? eJ : 0)
                      })),
                      RJ = (eJ.length - 1) / 2;
                    for (let JJ = Math.floor(RJ), sJ = Math.ceil(RJ); JJ <= sJ; ++JJ) {
                      let sJ = eJ[JJ];
                      if (void 0 === sJ) continue;
                      let SJ = PJ[sJ];
                      if (void 0 !== SJ && WJ[ZJ] === ZJ && xJ < SJ && PJ[sJ] !== FJ && !Pc(cJ, ZJ, sJ)) {
                        let JJ = nJ[sJ];
                        void 0 !== JJ && (WJ[sJ] = ZJ, WJ[ZJ] = nJ[ZJ] = JJ, xJ = SJ, iJ && (xJ = -1, FJ = null != (hJ = PJ[sJ]) ? hJ : -1, iJ = !1))
                      }
                    }
                  }
                }))
              })), {
                root: nJ,
                align: WJ
              }
            }(JJ, cJ, sJ, (ZJ => ("u" === WJ ? JJ.predecessors(ZJ) : JJ.successors(ZJ)) || []), ZJ),
            xJ = xc(JJ, cJ, PJ.root, PJ.align, "r" === eJ);
          "r" === eJ && (xJ = cZ(xJ, (JJ => -JJ))), nJ[WJ + eJ] = xJ
        }))
      }));
      let WJ = function(JJ, ZJ) {
        return Object.values(ZJ).reduce(((ZJ, cJ) => {
          let eJ = Number.NEGATIVE_INFINITY,
            sJ = Number.POSITIVE_INFINITY;
          Object.entries(cJ).forEach((ZJ => {
            let [cJ, nJ] = ZJ, WJ = function(JJ, ZJ) {
              return JJ.node(ZJ).width
            }(JJ, cJ) / 2;
            eJ = Math.max(nJ + WJ, eJ), sJ = Math.min(nJ - WJ, sJ)
          }));
          let nJ = eJ - sJ;
          return nJ < ZJ[0] && (ZJ = [nJ, cJ]), ZJ
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(JJ, nJ);
      return function(JJ, ZJ) {
          let cJ = Object.values(ZJ),
            eJ = mJ(Math.min, cJ),
            sJ = mJ(Math.max, cJ);
          ["u", "d"].forEach((cJ => {
            ["l", "r"].forEach((nJ => {
              let WJ = cJ + nJ,
                PJ = JJ[WJ];
              if (!PJ || PJ === ZJ) return;
              let xJ = Object.values(PJ),
                FJ = eJ - mJ(Math.min, xJ);
              "l" !== nJ && (FJ = sJ - mJ(Math.max, xJ)), FJ && (JJ[WJ] = cZ(PJ, (JJ => JJ + FJ)))
            }))
          }))
        }(nJ, WJ),
        function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            cJ = JJ.ul;
          return cJ ? cZ(cJ, ((cJ, eJ) => {
            var sJ, nJ;
            if (ZJ) {
              let cJ = ZJ.toLowerCase(),
                sJ = JJ[cJ];
              if (sJ && void 0 !== sJ[eJ]) return sJ[eJ]
            }
            let WJ = Object.values(JJ).map((JJ => {
              let ZJ = JJ[eJ];
              return void 0 !== ZJ ? ZJ : 0
            })).sort(((JJ, ZJ) => JJ - ZJ));
            return ((null != (sJ = WJ[1]) ? sJ : 0) + (null != (nJ = WJ[2]) ? nJ : 0)) / 2
          })) : {}
        }(nJ, JJ.graph().align)
    }

    function ic(JJ, ZJ, cJ) {
      var eJ;
      if (!cJ) return !1;
      let sJ = null == (eJ = ZJ.node(JJ)) ? void 0 : eJ.edgeObj;
      if (!sJ || ZJ.node(JJ).edgeLabel.reversed) return !1;
      let nJ = cJ.indexOf(null == sJ ? void 0 : sJ.v),
        WJ = cJ.indexOf(null == sJ ? void 0 : sJ.w);
      return -1 !== nJ && -1 !== WJ && nJ === (WJ + 1) % cJ.length || nJ === (WJ - 1) % cJ.length
    }

    function hc(JJ, ZJ) {
      (function(JJ) {
        let ZJ = DJ(JJ),
          cJ = JJ.graph(),
          eJ = cJ.ranksep,
          sJ = cJ.rankalign,
          nJ = 0;
        ZJ.forEach((ZJ => {
          let cJ = ZJ.reduce(((ZJ, cJ) => {
            var eJ;
            let sJ = null != (eJ = JJ.node(cJ).height) ? eJ : 0;
            return ZJ > sJ ? ZJ : sJ
          }), 0);
          ZJ.forEach((ZJ => {
            let eJ = JJ.node(ZJ);
            eJ.y = "top" === sJ ? nJ + eJ.height / 2 : "bottom" === sJ ? nJ + cJ - eJ.height / 2 : nJ + cJ / 2
          })), nJ += cJ + eJ
        }))
      })(JJ = NJ(JJ)), Object.entries(Fc(JJ, ZJ)).forEach((ZJ => {
        let [cJ, eJ] = ZJ;
        return JJ.node(cJ).x = eJ
      }))
    }
    var Sc = new WeakMap;

    function Rc(JJ) {
      return tc(JJ, UJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), JJ
    }

    function Cc(JJ, ZJ, cJ) {
      let eJ = ZJ;
      for (; void 0 !== eJ;) {
        let ZJ = JJ.parent(eJ);
        if (ZJ === cJ) return eJ;
        eJ = ZJ
      }
    }

    function tc(JJ, ZJ, cJ) {
      var eJ;
      let sJ = JJ.nodes().filter((ZJ => JJ.children(ZJ).length)),
        nJ = {};
      sJ.forEach((eJ => {
        let sJ = JJ.node(eJ);
        if (sJ && sJ.rankdir) {
          let WJ = new KJ({
            multigraph: !0,
            compound: !0
          });
          WJ.setGraph({
            rankdir: sJ.rankdir
          });
          let PJ = JJ.children(eJ);
          PJ.forEach((ZJ => {
            let cJ = {
              ...JJ.node(ZJ)
            };
            WJ.setNode(ZJ, cJ);
            let sJ = JJ.parent(ZJ);
            sJ && sJ !== eJ && PJ.includes(sJ) && WJ.setParent(ZJ, sJ)
          }));
          let xJ = new Set;
          JJ.edges().forEach((ZJ => {
            let cJ = Cc(JJ, ZJ.v, eJ),
              sJ = Cc(JJ, ZJ.w, eJ);
            if (cJ && sJ && cJ !== sJ) {
              let eJ = `${cJ}\0${sJ}`;
              xJ.has(eJ) || (xJ.add(eJ), WJ.setEdge(cJ, sJ, {
                ...JJ.edge(ZJ)
              }))
            }
          })), tc(WJ, ZJ, cJ);
          let FJ = Hc(WJ);
          gc(FJ, ZJ, cJ, null), pc(WJ, FJ);
          let iJ = 1 / 0,
            hJ = 1 / 0,
            SJ = -1 / 0,
            RJ = -1 / 0;
          WJ.nodes().forEach((JJ => {
            if (JJ === eJ) return;
            let ZJ = WJ.node(JJ);
            ZJ && "number" == typeof ZJ.x && "number" == typeof ZJ.y && "number" == typeof ZJ.width && "number" == typeof ZJ.height && (iJ = Math.min(iJ, ZJ.x - ZJ.width / 2), SJ = Math.max(SJ, ZJ.x + ZJ.width / 2), hJ = Math.min(hJ, ZJ.y - ZJ.height / 2), RJ = Math.max(RJ, ZJ.y + ZJ.height / 2))
          })), (!isFinite(iJ) || !isFinite(hJ) || !isFinite(SJ) || !isFinite(RJ)) && (iJ = hJ = 0, SJ = RJ = 0);
          let CJ = SJ - iJ,
            tJ = RJ - hJ;
          nJ[eJ] = {
            minX: iJ,
            he: hJ,
            maxX: SJ,
            Se: RJ,
            width: CJ,
            height: tJ,
            offsetX: iJ,
            offsetY: hJ
          }, sJ._dagreClusterSubgraph = WJ
        }
      }));
      let WJ = [],
        PJ = new Map;
      sJ.forEach((ZJ => {
        let cJ = JJ.node(ZJ);
        cJ && cJ.rankdir && nJ[ZJ] && PJ.set(ZJ, (JJ.children(ZJ) || []).filter((JJ => JJ !== ZJ)))
      }));
      let xJ = new Set([...PJ.values()].flat()),
        FJ = new Map;
      PJ.forEach(((ZJ, cJ) => {
        xJ.has(cJ) || FJ.set(cJ, (ZJ => {
          let cJ = [],
            eJ = (JJ.children(ZJ) || []).filter((JJ => JJ !== ZJ));
          for (; eJ.length > 0;) {
            let ZJ = eJ.shift();
            cJ.push(ZJ), (JJ.children(ZJ) || []).filter((JJ => JJ !== ZJ)).forEach((JJ => eJ.push(JJ)))
          }
          return cJ
        })(cJ))
      }));
      let iJ = new Set([...FJ.values()].flat()),
        hJ = JJ => {
          for (let [ZJ, cJ] of FJ)
            if (cJ.includes(JJ)) return ZJ;
          return JJ
        },
        SJ = [];
      JJ.edges().forEach((ZJ => {
        (iJ.has(ZJ.v) || iJ.has(ZJ.w)) && SJ.push({
          edge: ZJ,
          label: JJ.edge(ZJ)
        })
      }));
      let RJ = new Map;
      iJ.forEach((ZJ => {
        let cJ = JJ.parent(ZJ);
        RJ.set(ZJ, "string" == typeof cJ ? cJ : void 0)
      })), FJ.forEach(((ZJ, cJ) => {
        let eJ = JJ.node(cJ),
          sJ = [];
        ZJ.forEach((ZJ => {
          let cJ = JJ.node(ZJ);
          cJ && (sJ.push({
            id: ZJ,
            node: cJ,
            parent: RJ.get(ZJ)
          }), JJ.removeNode(ZJ))
        }));
        let PJ = SJ.filter((JJ => {
            let {
              edge: cJ
            } = JJ;
            return ZJ.includes(cJ.v) || ZJ.includes(cJ.w)
          })),
          xJ = nJ[cJ];
        eJ && (WJ.push({
          clusterId: cJ,
          subgraph: eJ._dagreClusterSubgraph,
          bounds: xJ,
          children: ZJ,
          removedNodes: sJ,
          removedEdges: PJ
        }), eJ.width = xJ.width, eJ.height = xJ.height)
      }));
      let CJ = new Set;
      SJ.forEach((ZJ => {
        let {
          edge: cJ,
          label: eJ
        } = ZJ, sJ = hJ(cJ.v), nJ = hJ(cJ.w);
        if (sJ !== nJ && JJ.hasNode(sJ) && JJ.hasNode(nJ)) {
          let ZJ = `${sJ}\0${nJ}`;
          CJ.has(ZJ) || (CJ.add(ZJ), JJ.setEdge(sJ, nJ, {
            ...eJ,
            width: 0,
            height: 0
          }))
        }
      }));
      let tJ = Hc(JJ),
        gJ = gc(tJ, ZJ, cJ, null != (eJ = Sc.get(JJ)) ? eJ : null);
      Sc.set(JJ, gJ), pc(JJ, tJ), CJ.forEach((ZJ => {
        let cJ = ZJ.indexOf("\0"),
          eJ = ZJ.slice(0, cJ),
          sJ = ZJ.slice(cJ + 1);
        JJ.hasEdge(eJ, sJ) && JJ.removeEdge(eJ, sJ)
      })), WJ.forEach((ZJ => {
        let {
          clusterId: cJ,
          subgraph: eJ,
          bounds: sJ,
          removedNodes: nJ,
          removedEdges: WJ
        } = ZJ;
        var PJ, xJ;
        let FJ = JJ.node(cJ),
          iJ = null != (PJ = null == FJ ? void 0 : FJ.x) ? PJ : 0,
          hJ = null != (xJ = null == FJ ? void 0 : FJ.y) ? xJ : 0,
          SJ = (sJ.minX + sJ.maxX) / 2,
          RJ = (sJ.he + sJ.Se) / 2;
        nJ.forEach((ZJ => {
          let {
            id: cJ,
            node: eJ,
            parent: sJ
          } = ZJ;
          JJ.setNode(cJ, eJ), void 0 !== sJ && JJ.setParent(cJ, sJ)
        })), WJ.forEach((ZJ => {
          let {
            edge: cJ,
            label: eJ
          } = ZJ;
          JJ.setEdge(cJ, eJ)
        })), eJ.nodes().forEach((ZJ => {
          if (ZJ === cJ) return;
          let sJ = eJ.node(ZJ),
            nJ = JJ.node(ZJ);
          nJ && sJ && "number" == typeof sJ.x && "number" == typeof sJ.y && (nJ.x = iJ + (sJ.x - SJ), nJ.y = hJ + (sJ.y - RJ))
        })), delete FJ._dagreClusterSubgraph
      })), sJ.forEach((ZJ => {
        var cJ, eJ;
        let sJ = JJ.node(ZJ),
          WJ = nJ[ZJ];
        if (sJ && sJ.rankdir && sJ._dagreClusterSubgraph && WJ) {
          let nJ = sJ._dagreClusterSubgraph,
            PJ = null != (cJ = sJ.x) ? cJ : 0,
            xJ = null != (eJ = sJ.y) ? eJ : 0,
            FJ = (WJ.minX + WJ.maxX) / 2,
            iJ = (WJ.he + WJ.Se) / 2;
          nJ.nodes().forEach((cJ => {
            if (cJ === ZJ) return;
            let eJ = nJ.node(cJ),
              sJ = JJ.node(cJ);
            if (sJ && eJ && "number" == typeof eJ.x && "number" == typeof eJ.y) {
              let JJ = eJ.x - FJ,
                ZJ = eJ.y - iJ;
              sJ.x = PJ + JJ, sJ.y = xJ + ZJ
            }
          })), delete sJ._dagreClusterSubgraph
        }
      }))
    }

    function gc(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var sJ, nJ;
      let WJ = !1 !== (null == cJ ? void 0 : cJ.useDynamic),
        PJ = WJ && null != (sJ = null == eJ ? void 0 : eJ.graph) ? sJ : null,
        xJ = WJ && null != (nJ = null == eJ ? void 0 : eJ.rawNodes) ? nJ : null;
      ZJ("    makeSpaceForEdgeLabels", (() => function(JJ) {
        let ZJ = JJ.graph();
        ZJ.ranksep /= 2, JJ.edges().forEach((cJ => {
          var eJ;
          let sJ = JJ.edge(cJ);
          sJ.minlen *= 2, "c" !== (null != (eJ = sJ.labelpos) ? eJ : "r").toLowerCase() && ("TB" === ZJ.rankdir || "BT" === ZJ.rankdir ? sJ.width += sJ.labeloffset : sJ.height += sJ.labeloffset)
        }))
      }(JJ))), ZJ("    removeSelfEdges", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          if (ZJ.v === ZJ.w) {
            let cJ = JJ.node(ZJ.v);
            cJ.selfEdges || (cJ.selfEdges = []), cJ.selfEdges.push({
              e: ZJ,
              label: JJ.edge(ZJ)
            }), JJ.removeEdge(ZJ)
          }
        }))
      }(JJ))), ZJ("    acyclic", (() => RZ(JJ, PJ))), ZJ("    nestingGraph.run", (() => uZ(JJ))), ZJ("    rank", (() => kZ(NJ(JJ)))), ZJ("    injectEdgeLabelProxies", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          let cJ = JJ.edge(ZJ);
          if (cJ.width && cJ.height) {
            let cJ = JJ.node(ZJ.v),
              eJ = {
                rank: (JJ.node(ZJ.w).rank - cJ.rank) / 2 + cJ.rank,
                e: ZJ
              };
            lJ(JJ, "edge-proxy", eJ, "_ep")
          }
        }))
      }(JJ))), ZJ("    removeEmptyRanks", (() => function(JJ) {
        let ZJ = JJ.nodes().map((ZJ => JJ.node(ZJ).rank)).filter((JJ => void 0 !== JJ)),
          cJ = mJ(Math.min, ZJ),
          eJ = [];
        JJ.nodes().forEach((ZJ => {
          let sJ = JJ.node(ZJ).rank - cJ;
          eJ[sJ] || (eJ[sJ] = []), eJ[sJ].push(ZJ)
        }));
        let sJ = 0,
          nJ = JJ.graph().nodeRankFactor;
        Array.from(eJ).forEach(((ZJ, cJ) => {
          void 0 === ZJ && cJ % nJ !== 0 ? --sJ : void 0 !== ZJ && sJ && ZJ.forEach((ZJ => JJ.node(ZJ).rank += sJ))
        }))
      }(JJ))), ZJ("    nestingGraph.cleanup", (() => function(JJ) {
        let ZJ = JJ.graph();
        JJ.removeNode(ZJ.nestingRoot), delete ZJ.nestingRoot, JJ.edges().forEach((ZJ => {
          JJ.edge(ZJ).nestingEdge && JJ.removeEdge(ZJ)
        }))
      }(JJ))), ZJ("    normalizeRanks", (() => function(JJ) {
        let ZJ = JJ.nodes().map((ZJ => {
            let cJ = JJ.node(ZJ).rank;
            return void 0 === cJ ? Number.MAX_VALUE : cJ
          })),
          cJ = mJ(Math.min, ZJ);
        JJ.nodes().forEach((ZJ => {
          let eJ = JJ.node(ZJ);
          Object.hasOwn(eJ, "rank") && (eJ.rank -= cJ)
        }))
      }(JJ))), ZJ("    assignRankMinMax", (() => function(JJ) {
        let ZJ = 0;
        JJ.nodes().forEach((cJ => {
          let eJ = JJ.node(cJ);
          eJ.borderTop && (eJ.minRank = JJ.node(eJ.borderTop).rank, eJ.maxRank = JJ.node(eJ.borderBottom).rank, ZJ = Math.max(ZJ, eJ.maxRank))
        })), JJ.graph().maxRank = ZJ
      }(JJ))), ZJ("    removeEdgeLabelProxies", (() => function(JJ) {
        JJ.nodes().forEach((ZJ => {
          let cJ = JJ.node(ZJ);
          if ("edge-proxy" === cJ.dummy) {
            let eJ = cJ;
            JJ.edge(eJ.e).labelRank = cJ.rank, JJ.removeNode(ZJ)
          }
        }))
      }(JJ))), ZJ("    normalize.run", (() => CZ(JJ))), ZJ("    parentDummyChains", (() => YZ(JJ))), ZJ("    addBorderSegments", (() => KZ(JJ))), ZJ("    order", (() => cc(JJ, cJ, xJ))), ZJ("    insertSelfEdges", (() => function(JJ) {
        DJ(JJ).forEach((ZJ => {
          let cJ = 0;
          ZJ.forEach(((ZJ, eJ) => {
            let sJ = JJ.node(ZJ);
            "number" != typeof sJ.rank && (sJ.rank = 0), sJ.order = eJ + cJ, (sJ.selfEdges || []).forEach((ZJ => {
              lJ(JJ, "selfedge", {
                width: ZJ.label.width,
                height: ZJ.label.height,
                rank: sJ.rank,
                order: eJ + ++cJ,
                e: ZJ.e,
                edgeLabel: ZJ.label
              }, "_se"), (!Array.isArray(ZJ.label.points) || 7 !== ZJ.label.points.length) && (ZJ.label.points = [{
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
            })), delete sJ.selfEdges
          }))
        }))
      }(JJ))), ZJ("    adjustCoordinateSystem", (() => function(JJ) {
        var ZJ;
        let cJ = null == (ZJ = JJ.graph().rankdir) ? void 0 : ZJ.toLowerCase();
        ("lr" === cJ || "rl" === cJ) && yZ(JJ)
      }(JJ))), ZJ("    position", (() => hc(JJ, cJ.corePath))), ZJ("    positionSelfEdges", (() => function(JJ) {
        JJ.nodes().forEach((ZJ => {
          let cJ = JJ.node(ZJ),
            eJ = JJ => "number" == typeof JJ && isFinite(JJ);
          if ("selfedge" === cJ.dummy) {
            let sJ = cJ,
              nJ = JJ.node(sJ.e.v),
              WJ = eJ(null == nJ ? void 0 : nJ.x) ? nJ.x : 0,
              PJ = eJ(null == nJ ? void 0 : nJ.y) ? nJ.y : 0,
              xJ = eJ(null == nJ ? void 0 : nJ.width) ? nJ.width : 0,
              FJ = eJ(null == nJ ? void 0 : nJ.height) ? nJ.height : 0,
              iJ = eJ(cJ.x) ? cJ.x : WJ,
              hJ = eJ(cJ.y) ? cJ.y : PJ,
              SJ = xJ / 2,
              RJ = FJ / 2;
            sJ.edgeLabel.points = [{
              x: iJ + SJ,
              y: hJ - RJ
            }, {
              x: iJ + SJ,
              y: hJ - RJ
            }, {
              x: iJ,
              y: hJ
            }, {
              x: iJ - SJ,
              y: hJ + RJ
            }, {
              x: iJ - SJ,
              y: hJ + RJ
            }, {
              x: iJ,
              y: hJ
            }, {
              x: iJ,
              y: hJ
            }], sJ.edgeLabel.x = iJ, sJ.edgeLabel.y = hJ, JJ.setEdge(sJ.e, sJ.edgeLabel), JJ.removeNode(ZJ)
          } else cJ && Array.isArray(cJ.selfEdges) && cJ.selfEdges.forEach((JJ => {
            if (!Array.isArray(JJ.label.points) || 7 !== JJ.label.points.length) {
              let ZJ = eJ(cJ.x) ? cJ.x : 0,
                sJ = eJ(cJ.y) ? cJ.y : 0,
                nJ = (eJ(cJ.width) ? cJ.width : 0) / 2,
                WJ = (eJ(cJ.height) ? cJ.height : 0) / 2;
              JJ.label.points = [{
                x: ZJ + nJ,
                y: sJ - WJ
              }, {
                x: ZJ + nJ,
                y: sJ - WJ
              }, {
                x: ZJ,
                y: sJ
              }, {
                x: ZJ - nJ,
                y: sJ + WJ
              }, {
                x: ZJ - nJ,
                y: sJ + WJ
              }, {
                x: ZJ,
                y: sJ
              }, {
                x: ZJ,
                y: sJ
              }]
            }
          }))
        }))
      }(JJ)));
      let FJ = JSON.parse(JSON.stringify(JJ._nodes));
      return ZJ("    removeBorderNodes", (() => function(JJ) {
        JJ.nodes().forEach((ZJ => {
          if (JJ.children(ZJ).length) {
            let cJ = JJ.node(ZJ),
              eJ = JJ.node(cJ.borderTop),
              sJ = JJ.node(cJ.borderBottom),
              nJ = JJ.node(cJ.borderLeft[cJ.borderLeft.length - 1]),
              WJ = JJ.node(cJ.borderRight[cJ.borderRight.length - 1]);
            cJ.width = Math.abs(WJ.x - nJ.x), cJ.height = Math.abs(sJ.y - eJ.y), cJ.x = nJ.x + cJ.width / 2, cJ.y = eJ.y + cJ.height / 2
          }
        })), JJ.nodes().forEach((ZJ => {
          "border" === JJ.node(ZJ).dummy && JJ.removeNode(ZJ)
        }))
      }(JJ))), ZJ("    normalize.undo", (() => function(JJ) {
        JJ.graph().dummyChains.forEach((ZJ => {
          let cJ, eJ = JJ.node(ZJ),
            sJ = eJ.edgeLabel;
          for (JJ.setEdge(eJ.edgeObj, sJ); eJ.dummy;) cJ = JJ.successors(ZJ)[0], JJ.removeNode(ZJ), sJ.points.push({
            x: eJ.x,
            y: eJ.y
          }), "edge-label" === eJ.dummy && (sJ.x = eJ.x, sJ.y = eJ.y, sJ.width = eJ.width, sJ.height = eJ.height), ZJ = cJ, eJ = JJ.node(ZJ)
        }))
      }(JJ))), ZJ("    fixupEdgeLabelCoords", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          let cJ = JJ.edge(ZJ);
          if (Object.hasOwn(cJ, "x")) switch (("l" === cJ.labelpos || "r" === cJ.labelpos) && (cJ.width -= cJ.labeloffset), cJ.labelpos) {
            case "l":
              cJ.x -= cJ.width / 2 + cJ.labeloffset;
              break;
            case "r":
              cJ.x += cJ.width / 2 + cJ.labeloffset
          }
        }))
      }(JJ))), ZJ("    undoCoordinateSystem", (() => NZ(JJ))), ZJ("    translateGraph", (() => function(JJ) {
        let ZJ = Number.POSITIVE_INFINITY,
          cJ = 0,
          eJ = Number.POSITIVE_INFINITY,
          sJ = 0,
          nJ = JJ.graph(),
          WJ = nJ.marginx || 0,
          PJ = nJ.marginy || 0;

        function xJ(JJ) {
          let nJ = JJ.x,
            WJ = JJ.y,
            PJ = JJ.width,
            xJ = JJ.height;
          ZJ = Math.min(ZJ, nJ - PJ / 2), cJ = Math.max(cJ, nJ + PJ / 2), eJ = Math.min(eJ, WJ - xJ / 2), sJ = Math.max(sJ, WJ + xJ / 2)
        }
        JJ.nodes().forEach((ZJ => xJ(JJ.node(ZJ)))), JJ.edges().forEach((ZJ => {
          let cJ = JJ.edge(ZJ);
          Object.hasOwn(cJ, "x") && xJ(cJ)
        })), ZJ -= WJ, eJ -= PJ, JJ.nodes().forEach((cJ => {
          let sJ = JJ.node(cJ);
          sJ.x -= ZJ, sJ.y -= eJ
        })), JJ.edges().forEach((cJ => {
          let sJ = JJ.edge(cJ);
          sJ.points.forEach((JJ => {
            JJ.x -= ZJ, JJ.y -= eJ
          })), Object.hasOwn(sJ, "x") && (sJ.x -= ZJ), Object.hasOwn(sJ, "y") && (sJ.y -= eJ)
        })), nJ.width = cJ - ZJ + WJ, nJ.height = sJ - eJ + PJ
      }(JJ))), ZJ("    assignNodeIntersects", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          if (ZJ.v === ZJ.w) return;
          let cJ, eJ, sJ = JJ.edge(ZJ),
            nJ = JJ.node(ZJ.v),
            WJ = JJ.node(ZJ.w);
          sJ.points ? (cJ = sJ.points[0], eJ = sJ.points[sJ.points.length - 1]) : (sJ.points = [], cJ = WJ, eJ = nJ), sJ.points.unshift(yJ(nJ, cJ)), sJ.points.push(yJ(WJ, eJ))
        }))
      }(JJ))), ZJ("    reversePoints", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          let cJ = JJ.edge(ZJ);
          cJ.reversed && cJ.points.reverse()
        }))
      }(JJ))), ZJ("    acyclic.undo", (() => function(JJ) {
        JJ.edges().forEach((ZJ => {
          let cJ = JJ.edge(ZJ);
          if (cJ.reversed) {
            JJ.removeEdge(ZJ);
            let eJ = cJ.forwardName;
            delete cJ.reversed, delete cJ.forwardName, JJ.setEdge(ZJ.w, ZJ.v, cJ, eJ)
          }
        }))
      }(JJ))), {
        graph: JJ,
        rawNodes: FJ
      }
    }

    function pc(JJ, ZJ) {
      JJ.nodes().forEach((cJ => {
        let eJ = JJ.node(cJ),
          sJ = ZJ.node(cJ);
        eJ && (eJ.x = sJ.x, eJ.y = sJ.y, eJ.order = sJ.order, eJ.rank = sJ.rank, ZJ.children(cJ).length && (eJ.width = sJ.width, eJ.height = sJ.height))
      })), JJ.edges().forEach((cJ => {
        let eJ = JJ.edge(cJ),
          sJ = ZJ.edge(cJ);
        eJ.points = sJ.points, Object.hasOwn(sJ, "x") && (eJ.x = sJ.x, eJ.y = sJ.y)
      })), JJ.graph().width = ZJ.graph().width, JJ.graph().height = ZJ.graph().height
    }
    var qc = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      jc = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Ic = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      wc = ["width", "height", "rank"],
      Lc = {
        width: 0,
        height: 0
      },
      Ac = ["minlen", "weight", "width", "height", "labeloffset"],
      bc = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Ec = ["labelpos"];

    function Hc(JJ) {
      let ZJ = new KJ({
          multigraph: !0,
          compound: !0
        }),
        cJ = vc(JJ.graph());
      return ZJ.setGraph(Object.assign({}, jc, ac(cJ, qc), ZZ(cJ, Ic))), JJ.nodes().forEach((cJ => {
        let eJ = ac(vc(JJ.node(cJ)), wc);
        Object.keys(Lc).forEach((JJ => {
          void 0 === eJ[JJ] && (eJ[JJ] = Lc[JJ])
        })), ZJ.setNode(cJ, eJ);
        let sJ = JJ.parent(cJ);
        void 0 !== sJ && ZJ.setParent(cJ, sJ)
      })), JJ.edges().forEach((cJ => {
        let eJ = vc(JJ.edge(cJ));
        ZJ.setEdge(cJ, Object.assign({}, bc, ac(eJ, Ac), ZZ(eJ, Ec)))
      })), ZJ
    }

    function ac(JJ, ZJ) {
      return cZ(ZZ(JJ, ZJ), Number)
    }

    function vc(JJ) {
      let ZJ = {};
      return JJ && Object.entries(JJ).forEach((JJ => {
        let [cJ, eJ] = JJ;
        "string" == typeof cJ && (cJ = cJ.toLowerCase()), ZJ[cJ] = eJ
      })), ZJ
    }

    function zc(JJ) {
      let ZJ = DJ(JJ),
        cJ = new KJ({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return JJ.nodes().forEach((ZJ => {
        cJ.setNode(ZJ, {
          label: ZJ
        }), cJ.setParent(ZJ, "layer" + JJ.node(ZJ).rank)
      })), JJ.edges().forEach((JJ => cJ.setEdge(JJ.v, JJ.w, {}, JJ.name))), ZJ.forEach(((JJ, ZJ) => {
        let eJ = "layer" + ZJ;
        cJ.setNode(eJ, {
          rank: "same"
        }), JJ.reduce(((JJ, ZJ) => (cJ.setEdge(JJ, ZJ, {
          style: "invis"
        }), ZJ)))
      })), cJ
    }
    var Qc = {
        time: XJ,
        notime: UJ
      },
      Vc = {
        graphlib: nJ,
        version: nZ,
        layout: Rc,
        debug: zc,
        util: {
          time: XJ,
          notime: UJ
        }
      }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);