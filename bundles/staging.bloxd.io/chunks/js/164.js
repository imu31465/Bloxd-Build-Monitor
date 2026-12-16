/*! For license information please see awn0ps.164.704a4662.chunk.js.LICENSE.txt */
export const id = 164;
export const ids = [164];
export const modules = {
  9335: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Graph: () => Cw,
      debug: () => BU,
      default: () => YU,
      graphlib: () => uw,
      layout: () => hU,
      util: () => zU,
      version: () => jP
    });
    var Fw = Object.defineProperty,
      Dw = (ww, Pw, Uw) => ((ww, Pw, Uw) => Pw in ww ? Fw(ww, Pw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Uw
      }) : ww[Pw] = Uw)(ww, "symbol" != typeof Pw ? Pw + "" : Pw, Uw),
      uw = {};
    ((ww, Pw) => {
      for (var Uw in Pw) Fw(ww, Uw, {
        get: Pw[Uw],
        enumerable: !0
      })
    })(uw, {
      Graph: () => Cw,
      alg: () => gw
    });
    var jw = Object.defineProperty,
      pw = (ww, Pw) => {
        for (var Uw in Pw) jw(ww, Uw, {
          get: Pw[Uw],
          enumerable: !0
        })
      },
      ow = class {
        constructor(ww) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ww && (this._isDirected = !("directed" in ww) || ww.directed, this._isMultigraph = "multigraph" in ww && ww.multigraph, this._isCompound = "compound" in ww && ww.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ww) {
          return this._label = ww, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ww) {
          return this._defaultNodeLabelFn = "function" != typeof ww ? () => ww : ww, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ww => 0 === Object.keys(this._in[ww]).length))
        }
        sinks() {
          return this.nodes().filter((ww => 0 === Object.keys(this._out[ww]).length))
        }
        setNodes(ww, Pw) {
          return ww.forEach((ww => {
            void 0 !== Pw ? this.setNode(ww, Pw) : this.setNode(ww)
          })), this
        }
        setNode(ww, Pw) {
          return ww in this._nodes ? (arguments.length > 1 && (this._nodes[ww] = Pw), this) : (this._nodes[ww] = arguments.length > 1 ? Pw : this._defaultNodeLabelFn(ww), this._isCompound && (this._parent[ww] = "\0", this._children[ww] = {}, this._children["\0"][ww] = !0), this._in[ww] = {}, this._preds[ww] = {}, this._out[ww] = {}, this._sucs[ww] = {}, ++this._nodeCount, this)
        }
        node(ww) {
          return this._nodes[ww]
        }
        hasNode(ww) {
          return ww in this._nodes
        }
        removeNode(ww) {
          if (ww in this._nodes) {
            let Pw = ww => this.removeEdge(this._edgeObjs[ww]);
            delete this._nodes[ww], this._isCompound && (this._removeFromParentsChildList(ww), delete this._parent[ww], this.children(ww).forEach((ww => {
              this.setParent(ww)
            })), delete this._children[ww]), Object.keys(this._in[ww]).forEach(Pw), delete this._in[ww], delete this._preds[ww], Object.keys(this._out[ww]).forEach(Pw), delete this._out[ww], delete this._sucs[ww], --this._nodeCount
          }
          return this
        }
        setParent(ww, Pw) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Pw) Pw = "\0";
          else {
            for (let Uw = Pw += ""; void 0 !== Uw; Uw = this.parent(Uw))
              if (Uw === ww) throw new Error("Setting " + Pw + " as parent of " + ww + " would create a cycle");
            this.setNode(Pw)
          }
          return this.setNode(ww), this._removeFromParentsChildList(ww), this._parent[ww] = Pw, this._children[Pw][ww] = !0, this
        }
        parent(ww) {
          if (this._isCompound) {
            let Pw = this._parent[ww];
            if ("\0" !== Pw) return Pw
          }
        }
        children() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Pw = this._children[ww];
            if (Pw) return Object.keys(Pw)
          } else {
            if ("\0" === ww) return this.nodes();
            if (this.hasNode(ww)) return []
          }
          return []
        }
        predecessors(ww) {
          let Pw = this._preds[ww];
          if (Pw) return Object.keys(Pw)
        }
        successors(ww) {
          let Pw = this._sucs[ww];
          if (Pw) return Object.keys(Pw)
        }
        neighbors(ww) {
          let Pw = this.predecessors(ww);
          if (Pw) {
            let Uw = new Set(Pw),
              Fw = this.successors(ww);
            if (Fw)
              for (let ww of Fw) Uw.add(ww);
            return Array.from(Uw.values())
          }
        }
        isLeaf(ww) {
          var Pw;
          let Uw;
          return Uw = this.isDirected() ? this.successors(ww) : this.neighbors(ww), 0 === (null != (Pw = null == Uw ? void 0 : Uw.length) ? Pw : 0)
        }
        filterNodes(ww) {
          let Pw = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Pw.setGraph(this.graph()), Object.entries(this._nodes).forEach((Uw => {
            let [Fw, Dw] = Uw;
            ww(Fw) && Pw.setNode(Fw, Dw)
          })), Object.values(this._edgeObjs).forEach((ww => {
            Pw.hasNode(ww.v) && Pw.hasNode(ww.w) && Pw.setEdge(ww, this.edge(ww))
          }));
          let Uw = {},
            Fw = ww => {
              let Dw = this.parent(ww);
              return !Dw || Pw.hasNode(Dw) ? (Uw[ww] = Dw, Dw) : Dw in Uw ? Uw[Dw] : Fw(Dw)
            };
          return this._isCompound && Pw.nodes().forEach((ww => Pw.setParent(ww, Fw(ww)))), Pw
        }
        setDefaultEdgeLabel(ww) {
          return this._defaultEdgeLabelFn = "function" != typeof ww ? () => ww : ww, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ww, Pw) {
          return ww.reduce(((ww, Uw) => (void 0 !== Pw ? this.setEdge(ww, Uw, Pw) : this.setEdge(ww, Uw), Uw))), this
        }
        setEdge(ww, Pw, Uw, Fw) {
          let Dw, uw, jw, pw, ow = !1;
          "object" == typeof ww && null !== ww && "v" in ww ? (Dw = ww.v, uw = ww.w, jw = ww.name, 2 === arguments.length && (pw = Pw, ow = !0)) : (Dw = ww, uw = Pw, jw = Fw, arguments.length > 2 && (pw = Uw, ow = !0)), Dw = "" + Dw, uw = "" + uw, void 0 !== jw && (jw = "" + jw);
          let Kw = tw(this._isDirected, Dw, uw, jw);
          if (Kw in this._edgeLabels) return ow && (this._edgeLabels[Kw] = pw), this;
          if (void 0 !== jw && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Dw), this.setNode(uw), this._edgeLabels[Kw] = ow ? pw : this._defaultEdgeLabelFn(Dw, uw, jw);
          let ew = function(ww, Pw, Uw, Fw) {
            let Dw = "" + Pw,
              uw = "" + Uw;
            if (!ww && Dw > uw) {
              let ww = Dw;
              Dw = uw, uw = ww
            }
            let jw = {
              v: Dw,
              w: uw
            };
            return Fw && (jw.name = Fw), jw
          }(this._isDirected, Dw, uw, jw);
          return Dw = ew.v, uw = ew.w, Object.freeze(ew), this._edgeObjs[Kw] = ew, Lw(this._preds[uw], Dw), Lw(this._sucs[Dw], uw), this._in[uw][Kw] = ew, this._out[Dw][Kw] = ew, this._edgeCount++, this
        }
        edge(ww, Pw, Uw) {
          let Fw = 1 === arguments.length ? ew(this._isDirected, ww) : tw(this._isDirected, ww, Pw, Uw);
          return this._edgeLabels[Fw]
        }
        edgeAsObj(ww, Pw, Uw) {
          let Fw = 1 === arguments.length ? this.edge(ww) : this.edge(ww, Pw, Uw);
          return "object" != typeof Fw || null === Fw ? {
            label: Fw
          } : Fw
        }
        hasEdge(ww, Pw, Uw) {
          return (1 === arguments.length ? ew(this._isDirected, ww) : tw(this._isDirected, ww, Pw, Uw)) in this._edgeLabels
        }
        removeEdge(ww, Pw, Uw) {
          let Fw = 1 === arguments.length ? ew(this._isDirected, ww) : tw(this._isDirected, ww, Pw, Uw),
            Dw = this._edgeObjs[Fw];
          if (Dw) {
            let ww = Dw.v,
              Pw = Dw.w;
            delete this._edgeLabels[Fw], delete this._edgeObjs[Fw], Kw(this._preds[Pw], ww), Kw(this._sucs[ww], Pw), delete this._in[Pw][Fw], delete this._out[ww][Fw], this._edgeCount--
          }
          return this
        }
        inEdges(ww, Pw) {
          return this.isDirected() ? this.filterEdges(this._in[ww], ww, Pw) : this.nodeEdges(ww, Pw)
        }
        outEdges(ww, Pw) {
          return this.isDirected() ? this.filterEdges(this._out[ww], ww, Pw) : this.nodeEdges(ww, Pw)
        }
        nodeEdges(ww, Pw) {
          if (ww in this._nodes) return this.filterEdges({
            ...this._in[ww],
            ...this._out[ww]
          }, ww, Pw)
        }
        _removeFromParentsChildList(ww) {
          delete this._children[this._parent[ww]][ww]
        }
        filterEdges(ww, Pw, Uw) {
          if (!ww) return;
          let Fw = Object.values(ww);
          return Uw ? Fw.filter((ww => ww.v === Pw && ww.w === Uw || ww.v === Uw && ww.w === Pw)) : Fw
        }
      };

    function Lw(ww, Pw) {
      ww[Pw] ? ww[Pw]++ : ww[Pw] = 1
    }

    function Kw(ww, Pw) {
      void 0 !== ww[Pw] && !--ww[Pw] && delete ww[Pw]
    }

    function tw(ww, Pw, Uw, Fw) {
      let Dw = "" + Pw,
        uw = "" + Uw;
      if (!ww && Dw > uw) {
        let ww = Dw;
        Dw = uw, uw = ww
      }
      return Dw + "\x01" + uw + "\x01" + (void 0 === Fw ? "\0" : Fw)
    }

    function ew(ww, Pw) {
      return tw(ww, Pw.v, Pw.w, Pw.name)
    }

    function Qw(ww) {
      let Pw = {
          options: {
            directed: ww.isDirected(),
            multigraph: ww.isMultigraph(),
            compound: ww.isCompound()
          },
          nodes: hw(ww),
          edges: Ew(ww)
        },
        Uw = ww.graph();
      return void 0 !== Uw && (Pw.value = structuredClone(Uw)), Pw
    }

    function hw(ww) {
      return ww.nodes().map((Pw => {
        let Uw = ww.node(Pw),
          Fw = ww.parent(Pw),
          Dw = {
            v: Pw
          };
        return void 0 !== Uw && (Dw.value = Uw), void 0 !== Fw && (Dw.parent = Fw), Dw
      }))
    }

    function Ew(ww) {
      return ww.edges().map((Pw => {
        let Uw = ww.edge(Pw),
          Fw = {
            v: Pw.v,
            w: Pw.w
          };
        return void 0 !== Pw.name && (Fw.name = Pw.name), void 0 !== Uw && (Fw.value = Uw), Fw
      }))
    }

    function Zw(ww) {
      let Pw = new ow(ww.options);
      return void 0 !== ww.value && Pw.setGraph(ww.value), ww.nodes.forEach((ww => {
        Pw.setNode(ww.v, ww.value), ww.parent && Pw.setParent(ww.v, ww.parent)
      })), ww.edges.forEach((ww => {
        Pw.setEdge({
          v: ww.v,
          w: ww.w,
          name: ww.name
        }, ww.value)
      })), Pw
    }
    pw({}, {
      read: () => Zw,
      write: () => Qw
    });
    var gw = {};
    pw(gw, {
      CycleException: () => fw,
      bellmanFord: () => nw,
      components: () => sw,
      dijkstra: () => lw,
      dijkstraAll: () => dw,
      findCycles: () => qw,
      floydWarshall: () => mw,
      isAcyclic: () => zw,
      postorder: () => kw,
      preorder: () => xw,
      prim: () => Gw,
      shortestPaths: () => vw,
      tarjan: () => Hw,
      topsort: () => Bw
    });
    var Ww = () => 1;

    function nw(ww, Pw, Uw, Fw) {
      return function(ww, Pw, Uw, Fw) {
        let Dw, uw = {},
          jw = 0,
          pw = ww.nodes(),
          ow = function(ww) {
            let Pw = uw[ww.v],
              Fw = uw[ww.w];
            if (!Pw || !Fw) return;
            let jw = Uw(ww);
            Pw.distance + jw < Fw.distance && (uw[ww.w] = {
              distance: Pw.distance + jw,
              predecessor: ww.v
            }, Dw = !0)
          },
          Lw = function() {
            pw.forEach((function(ww) {
              Fw(ww).forEach((function(Pw) {
                let Uw = Pw.v === ww ? Pw.v : Pw.w,
                  Fw = Uw === Pw.v ? Pw.w : Pw.v;
                ow({
                  v: Uw,
                  w: Fw
                })
              }))
            }))
          };
        pw.forEach((function(ww) {
          let Uw = ww === Pw ? 0 : Number.POSITIVE_INFINITY;
          uw[ww] = {
            distance: Uw,
            predecessor: ""
          }
        }));
        let Kw = pw.length;
        for (let tw = 1; tw < Kw && (Dw = !1, jw++, Lw(), Dw); tw++);
        if (jw === Kw - 1 && (Dw = !1, Lw(), Dw)) throw new Error("The graph contains a negative weight cycle");
        return uw
      }(ww, String(Pw), Uw || Ww, Fw || function(Pw) {
        var Uw;
        return null != (Uw = ww.outEdges(Pw)) ? Uw : []
      })
    }

    function sw(ww) {
      let Pw, Uw = {},
        Fw = [];

      function Dw(Fw) {
        var uw, jw;
        Fw in Uw || (Uw[Fw] = !0, Pw.push(Fw), null == (uw = ww.successors(Fw)) || uw.forEach(Dw), null == (jw = ww.predecessors(Fw)) || jw.forEach(Dw))
      }
      return ww.nodes().forEach((function(ww) {
        Pw = [], Dw(ww), Pw.length && Fw.push(Pw)
      })), Fw
    }
    var aw = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ww => ww.key))
        }
        has(ww) {
          return ww in this._keyIndices
        }
        priority(ww) {
          let Pw = this._keyIndices[ww];
          if (void 0 !== Pw) return this._arr[Pw].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ww, Pw) {
          let Uw = this._keyIndices,
            Fw = String(ww);
          if (!(Fw in Uw)) {
            let ww = this._arr,
              Dw = ww.length;
            return Uw[Fw] = Dw, ww.push({
              key: Fw,
              priority: Pw
            }), this._decrease(Dw), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ww = this._arr.pop();
          return delete this._keyIndices[ww.key], this._heapify(0), ww.key
        }
        decrease(ww, Pw) {
          let Uw = this._keyIndices[ww];
          if (void 0 === Uw) throw new Error(`Key not found: ${ww}`);
          let Fw = this._arr[Uw].priority;
          if (Pw > Fw) throw new Error(`New priority is greater than current priority. Key: ${ww} Old: ${Fw} New: ${Pw}`);
          this._arr[Uw].priority = Pw, this._decrease(Uw)
        }
        _heapify(ww) {
          let Pw = this._arr,
            Uw = 2 * ww,
            Fw = Uw + 1,
            Dw = ww;
          Uw < Pw.length && (Dw = Pw[Uw].priority < Pw[Dw].priority ? Uw : Dw, Fw < Pw.length && (Dw = Pw[Fw].priority < Pw[Dw].priority ? Fw : Dw), Dw !== ww && (this._swap(ww, Dw), this._heapify(Dw)))
        }
        _decrease(ww) {
          let Pw, Uw = this._arr,
            Fw = Uw[ww].priority;
          for (; 0 !== ww && (Pw = ww >> 1, !(Uw[Pw].priority < Fw));) this._swap(ww, Pw), ww = Pw
        }
        _swap(ww, Pw) {
          let Uw = this._arr,
            Fw = this._keyIndices,
            Dw = Uw[ww],
            uw = Uw[Pw];
          Uw[ww] = uw, Uw[Pw] = Dw, Fw[uw.key] = ww, Fw[Dw.key] = Pw
        }
      },
      Aw = () => 1;

    function lw(ww, Pw, Uw, Fw) {
      return function(ww, Pw, Uw, Fw) {
        let Dw, uw, jw = {},
          pw = new aw,
          ow = function(ww) {
            let Pw = ww.v !== Dw ? ww.v : ww.w,
              Fw = jw[Pw];
            if (!Fw) return;
            let ow = Uw(ww),
              Lw = uw.distance + ow;
            if (ow < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ww + " Weight: " + ow);
            Lw < Fw.distance && (Fw.distance = Lw, Fw.predecessor = Dw, pw.decrease(Pw, Lw))
          };
        for (ww.nodes().forEach((function(ww) {
            let Uw = ww === Pw ? 0 : Number.POSITIVE_INFINITY;
            jw[ww] = {
              distance: Uw,
              predecessor: ""
            }, pw.add(ww, Uw)
          })); pw.size() > 0;) {
          Dw = pw.removeMin();
          let ww = jw[Dw];
          if (!ww || ww.distance === Number.POSITIVE_INFINITY) break;
          uw = ww, Fw(Dw).forEach(ow)
        }
        return jw
      }(ww, String(Pw), Uw || Aw, Fw || function(Pw) {
        var Uw;
        return null != (Uw = ww.outEdges(Pw)) ? Uw : []
      })
    }

    function dw(ww, Pw, Uw) {
      return ww.nodes().reduce((function(Fw, Dw) {
        return Fw[Dw] = lw(ww, Dw, Pw, Uw), Fw
      }), {})
    }

    function Hw(ww) {
      let Pw = 0,
        Uw = [],
        Fw = {},
        Dw = [];

      function uw(jw) {
        var pw;
        let ow = Fw[jw] = {
          onStack: !0,
          lowlink: Pw,
          index: Pw++
        };
        if (Uw.push(jw), null == (pw = ww.successors(jw)) || pw.forEach((function(ww) {
            if (ww in Fw) {
              let Pw = Fw[ww];
              null != Pw && Pw.onStack && (ow.lowlink = Math.min(ow.lowlink, Pw.index))
            } else {
              uw(ww);
              let Pw = Fw[ww];
              Pw && (ow.lowlink = Math.min(ow.lowlink, Pw.lowlink))
            }
          })), ow.lowlink === ow.index) {
          let ww, Pw = [];
          do {
            ww = Uw.pop();
            let Dw = Fw[ww];
            Dw && (Dw.onStack = !1), Pw.push(ww)
          } while (jw !== ww);
          Dw.push(Pw)
        }
      }
      return ww.nodes().forEach((function(ww) {
        ww in Fw || uw(ww)
      })), Dw
    }

    function qw(ww) {
      return Hw(ww).filter((function(Pw) {
        var Uw;
        let Fw = Pw[0];
        return !!Fw && (Pw.length > 1 || 1 === Pw.length && (null != (Uw = ww.outEdges(Fw, Fw)) ? Uw : []).length > 0)
      }))
    }
    var Mw = () => 1;

    function mw(ww, Pw, Uw) {
      return function(ww, Pw, Uw) {
        let Fw = {},
          Dw = ww.nodes();
        return Dw.forEach((function(ww) {
          let uw = {};
          Fw[ww] = uw, uw[ww] = {
            distance: 0,
            predecessor: ""
          }, Dw.forEach((function(Pw) {
            ww !== Pw && (uw[Pw] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Uw(ww).forEach((function(Uw) {
            let Fw = Uw.v === ww ? Uw.w : Uw.v,
              Dw = Pw(Uw);
            uw[Fw] = {
              distance: Dw,
              predecessor: ww
            }
          }))
        })), Dw.forEach((function(ww) {
          let Pw = Fw[ww];
          Pw && Dw.forEach((function(Uw) {
            let uw = Fw[Uw];
            uw && Dw.forEach((function(Uw) {
              let Fw = uw[ww],
                Dw = Pw[Uw],
                jw = uw[Uw];
              if (Fw && Dw && jw) {
                let ww = Fw.distance + Dw.distance;
                ww < jw.distance && (jw.distance = ww, jw.predecessor = Dw.predecessor)
              }
            }))
          }))
        })), Fw
      }(ww, Pw || Mw, Uw || function(Pw) {
        var Uw;
        return null != (Uw = ww.outEdges(Pw)) ? Uw : []
      })
    }
    var fw = class extends Error {
      constructor(ww) {
        super(ww), this.name = "CycleException"
      }
    };

    function Bw(ww) {
      let Pw = {},
        Uw = {},
        Fw = [];
      if (ww.sinks().forEach((function Dw(uw) {
          var jw;
          if (uw in Uw) throw new fw;
          uw in Pw || (Uw[uw] = !0, Pw[uw] = !0, null == (jw = ww.predecessors(uw)) || jw.forEach(Dw), delete Uw[uw], Fw.push(uw))
        })), Object.keys(Pw).length !== ww.nodeCount()) throw new fw;
      return Fw
    }

    function zw(ww) {
      try {
        Bw(ww)
      } catch (Pw) {
        if (Pw instanceof fw) return !1;
        throw Pw
      }
      return !0
    }

    function Yw(ww, Pw, Uw, Fw, Dw) {
      Array.isArray(Pw) || (Pw = [Pw]);
      let uw = Pw => {
          var Uw;
          return null != (Uw = ww.isDirected() ? ww.successors(Pw) : ww.neighbors(Pw)) ? Uw : []
        },
        jw = {};
      return Pw.forEach((function(Pw) {
        if (!ww.hasNode(Pw)) throw new Error("Graph does not have node: " + Pw);
        Dw = Sw(ww, Pw, "post" === Uw, jw, uw, Fw, Dw)
      })), Dw
    }

    function Sw(ww, Pw, Uw, Fw, Dw, uw, jw) {
      return Pw in Fw || (Fw[Pw] = !0, Uw || (jw = uw(jw, Pw)), Dw(Pw).forEach((function(Pw) {
        jw = Sw(ww, Pw, Uw, Fw, Dw, uw, jw)
      })), Uw && (jw = uw(jw, Pw))), jw
    }

    function iw(ww, Pw, Uw) {
      return Yw(ww, Pw, Uw, (function(ww, Pw) {
        return ww.push(Pw), ww
      }), [])
    }

    function kw(ww, Pw) {
      return iw(ww, Pw, "post")
    }

    function xw(ww, Pw) {
      return iw(ww, Pw, "pre")
    }

    function Gw(ww, Pw) {
      var Uw;
      let Fw, Dw = new ow,
        uw = {},
        jw = new aw;

      function pw(ww) {
        let Uw = ww.v === Fw ? ww.w : ww.v,
          Dw = jw.priority(Uw);
        if (void 0 !== Dw) {
          let pw = Pw(ww);
          pw < Dw && (uw[Uw] = Fw, jw.decrease(Uw, pw))
        }
      }
      if (0 === ww.nodeCount()) return Dw;
      ww.nodes().forEach((function(ww) {
        jw.add(ww, Number.POSITIVE_INFINITY), Dw.setNode(ww)
      }));
      let Lw = ww.nodes()[0];
      void 0 !== Lw && jw.decrease(Lw, 0);
      let Kw = !1;
      for (; jw.size() > 0;) {
        if (Fw = jw.removeMin(), Fw in uw) Dw.setEdge(Fw, uw[Fw]);
        else {
          if (Kw) throw new Error("Input graph is not connected: " + ww);
          Kw = !0
        }
        null == (Uw = ww.nodeEdges(Fw)) || Uw.forEach(pw)
      }
      return Dw
    }

    function vw(ww, Pw, Uw, Fw) {
      return function(ww, Pw, Uw, Fw) {
        if (void 0 === Uw) return lw(ww, Pw, Uw, Fw);
        let Dw = !1,
          uw = ww.nodes();
        for (let jw = 0; jw < uw.length; jw++) {
          let pw = uw[jw];
          if (void 0 === pw) continue;
          let ow = Fw(pw);
          for (let ww = 0; ww < ow.length; ww++) {
            let Pw = ow[ww];
            if (!Pw) continue;
            let Fw = Pw.v === pw ? Pw.v : Pw.w;
            Uw({
              v: Fw,
              w: Fw === Pw.v ? Pw.w : Pw.v
            }) < 0 && (Dw = !0)
          }
          if (Dw) return nw(ww, Pw, Uw, Fw)
        }
        return lw(ww, Pw, Uw, Fw)
      }(ww, Pw, Uw, null != Fw ? Fw : Pw => {
        var Uw;
        return null != (Uw = ww.outEdges(Pw)) ? Uw : []
      })
    }
    var Cw = ow;

    function yw(ww, Pw, Uw, Fw) {
      let Dw = Fw;
      for (; ww.hasNode(Dw);) Dw = wP(Fw);
      return Uw.dummy = Pw, ww.setNode(Dw, Uw), Dw
    }

    function Rw(ww) {
      let Pw = new Cw({
        multigraph: ww.isMultigraph()
      }).setGraph(ww.graph());
      return ww.nodes().forEach((Uw => {
        ww.children(Uw).length || Pw.setNode(Uw, ww.node(Uw))
      })), ww.edges().forEach((Uw => {
        Pw.setEdge(Uw, ww.edge(Uw))
      })), Pw
    }

    function Ow(ww, Pw) {
      let Uw, Fw, Dw = ww.x,
        uw = ww.y,
        jw = Pw.x - Dw,
        pw = Pw.y - uw,
        ow = ww.width / 2,
        Lw = ww.height / 2;
      if (!jw && !pw) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(pw) * ow > Math.abs(jw) * Lw ? (pw < 0 && (Lw = -Lw), Uw = Lw * jw / pw, Fw = Lw) : (jw < 0 && (ow = -ow), Uw = ow, Fw = ow * pw / jw), {
        x: Dw + Uw,
        y: uw + Fw
      }
    }

    function Tw(ww) {
      let Pw = PP(Iw(ww) + 1).map((() => []));
      return ww.nodes().forEach((Uw => {
        let Fw = ww.node(Uw),
          Dw = Fw.rank;
        void 0 !== Dw && (Pw[Dw] || (Pw[Dw] = []), Pw[Dw][Fw.order] = Uw)
      })), Pw
    }

    function Jw(ww, Pw, Uw, Fw) {
      let Dw = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Dw.rank = Uw, Dw.order = Fw), yw(ww, "border", Dw, Pw)
    }
    var Vw = 65535;

    function rw(ww, Pw) {
      if (Pw.length > Vw) {
        let Uw = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vw,
            Uw = [];
          for (let Fw = 0; Fw < ww.length; Fw += Pw) {
            let Dw = ww.slice(Fw, Fw + Pw);
            Uw.push(Dw)
          }
          return Uw
        }(Pw);
        return ww(...Uw.map((Pw => ww(...Pw))))
      }
      return ww(...Pw)
    }

    function Iw(ww) {
      let Pw = ww.nodes().map((Pw => {
        let Uw = ww.node(Pw).rank;
        return void 0 === Uw ? Number.MIN_VALUE : Uw
      }));
      return rw(Math.max, Pw)
    }

    function Xw(ww, Pw) {
      let Uw = Date.now();
      try {
        return Pw()
      } finally {
        console.log(ww + " time: " + (Date.now() - Uw) + "ms")
      }
    }

    function Nw(ww, Pw) {
      return Pw()
    }
    var bw = 0;

    function wP(ww) {
      return ww + "" + ++bw
    }

    function PP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Pw && (Pw = ww, ww = 0);
      let Fw = ww => ww < Pw;
      Uw < 0 && (Fw = ww => Pw < ww);
      let Dw = [];
      for (let uw = ww; Fw(uw); uw += Uw) Dw.push(uw);
      return Dw
    }

    function UP(ww, Pw) {
      let Uw = {};
      for (let Fw of Pw) void 0 !== ww[Fw] && (Uw[Fw] = ww[Fw]);
      return Uw
    }

    function FP(ww, Pw) {
      let Uw;
      return Uw = "string" == typeof Pw ? ww => ww[Pw] : Pw, Object.entries(ww).reduce(((ww, Pw) => {
        let [Fw, Dw] = Pw;
        return ww[Fw] = Uw(Dw, Fw), ww
      }), {})
    }
    var DP = "\0";

    function uP(ww, Pw, Uw) {
      var Fw, Dw, uw, jw, pw, ow;
      if (!(ww && Pw && Uw && "edge" === Pw.dummy && "edge" === Uw.dummy && Pw.edgeObj && Uw.edgeObj && ww[Pw.edgeObj.v] && ww[Uw.edgeObj.v] && ww[Pw.edgeObj.w] && ww[Uw.edgeObj.w])) return 0;
      let Lw = !0;
      Pw.edgeObj.w === Uw.edgeObj.w && (Lw = !1);
      let Kw = Lw ? null != (Dw = null == (Fw = ww[Pw.edgeObj.v]) ? void 0 : Fw.rank) ? Dw : NaN : null != (jw = null == (uw = ww[Pw.edgeObj.w]) ? void 0 : uw.rank) ? jw : NaN,
        tw = Object.entries(ww).find((ww => {
          var Uw, Fw;
          return (null == (Uw = ww[1].edgeObj) ? void 0 : Uw.v) === Pw.edgeObj.v && (null == (Fw = ww[1].edgeObj) ? void 0 : Fw.w) === Pw.edgeObj.w && ww[1].rank === Kw
        })),
        ew = Object.entries(ww).find((ww => {
          var Pw, Fw;
          return (null == (Pw = ww[1].edgeObj) ? void 0 : Pw.v) === Uw.edgeObj.v && (null == (Fw = ww[1].edgeObj) ? void 0 : Fw.w) === Uw.edgeObj.w && ww[1].rank === Kw
        }));
      if (!tw || !ew) return 0;
      let Qw = null != (pw = tw[1].order) ? pw : NaN,
        hw = null != (ow = ew[1].order) ? ow : NaN;
      return isNaN(Qw - hw) ? 0 : Qw - hw
    }
    var jP = "3.1.1";

    function pP(ww) {
      ww._prev._next = ww._next, ww._next._prev = ww._prev, delete ww._next, delete ww._prev
    }

    function oP(ww, Pw) {
      if ("_next" !== ww && "_prev" !== ww) return Pw
    }
    var LP = class {
        constructor() {
          Dw(this, "_sentinel");
          let ww = {};
          ww._next = ww._prev = ww, this._sentinel = ww
        }
        dequeue() {
          let ww = this._sentinel,
            Pw = ww._prev;
          if (Pw !== ww) return pP(Pw), Pw
        }
        enqueue(ww) {
          let Pw = this._sentinel;
          ww._prev && ww._next && pP(ww), ww._next = Pw._next, Pw._next._prev = ww, Pw._next = ww, ww._prev = Pw
        }
        toString() {
          let ww = [],
            Pw = this._sentinel,
            Uw = Pw._prev;
          for (; Uw !== Pw;) ww.push(JSON.stringify(Uw, oP)), Uw = Uw._prev;
          return "[" + ww.join(", ") + "]"
        }
      },
      KP = () => 1;

    function tP(ww, Pw) {
      if (ww.nodeCount() <= 1) return [];
      let Uw = function(ww, Pw) {
        let Uw = new Cw,
          Fw = 0,
          Dw = 0;
        ww.nodes().forEach((ww => {
          Uw.setNode(ww, {
            v: ww,
            in: 0,
            out: 0
          })
        })), ww.edges().forEach((ww => {
          let uw = Uw.edge(ww.v, ww.w) || 0,
            jw = Pw(ww),
            pw = uw + jw;
          Uw.setEdge(ww.v, ww.w, pw);
          let ow = Uw.node(ww.v),
            Lw = Uw.node(ww.w);
          Dw = Math.max(Dw, ow.out += jw), Fw = Math.max(Fw, Lw.in += jw)
        }));
        let uw = function(ww) {
            let Pw = [];
            for (let Uw = 0; Uw < ww; Uw++) Pw.push(Uw);
            return Pw
          }(Dw + Fw + 3).map((() => new LP)),
          jw = Fw + 1;
        return Uw.nodes().forEach((ww => {
          QP(uw, jw, Uw.node(ww))
        })), {
          graph: Uw,
          buckets: uw,
          zeroIdx: jw
        }
      }(ww, Pw || KP);
      return function(ww, Pw, Uw) {
        var Fw;
        let Dw, uw = [],
          jw = Pw[Pw.length - 1],
          pw = Pw[0];
        for (; ww.nodeCount();) {
          for (; Dw = pw.dequeue();) eP(ww, Pw, Uw, Dw);
          for (; Dw = jw.dequeue();) eP(ww, Pw, Uw, Dw);
          if (ww.nodeCount())
            for (let jw = Pw.length - 2; jw > 0; --jw)
              if (Dw = null == (Fw = Pw[jw]) ? void 0 : Fw.dequeue(), Dw) {
                uw = uw.concat(eP(ww, Pw, Uw, Dw, !0) || []);
                break
              }
        }
        return uw
      }(Uw.graph, Uw.buckets, Uw.zeroIdx).flatMap((Pw => ww.outEdges(Pw.v, Pw.w) || []))
    }

    function eP(ww, Pw, Uw, Fw, Dw) {
      let uw = [],
        jw = Dw ? uw : void 0;
      return (ww.inEdges(Fw.v) || []).forEach((Fw => {
        let jw = ww.edge(Fw),
          pw = ww.node(Fw.v);
        Dw && uw.push({
          v: Fw.v,
          w: Fw.w
        }), pw.out -= jw, QP(Pw, Uw, pw)
      })), (ww.outEdges(Fw.v) || []).forEach((Fw => {
        let Dw = ww.edge(Fw),
          uw = Fw.w,
          jw = ww.node(uw);
        jw.in -= Dw, QP(Pw, Uw, jw)
      })), ww.removeNode(Fw.v), jw
    }

    function QP(ww, Pw, Uw) {
      var Fw, Dw, uw;
      Uw.out ? Uw.in ? null == (uw = ww[Uw.out - Uw.in + Pw]) || uw.enqueue(Uw) : null == (Dw = ww[ww.length - 1]) || Dw.enqueue(Uw) : null == (Fw = ww[0]) || Fw.enqueue(Uw)
    }

    function hP(ww, Pw) {
      var Uw;
      ("greedy" === ww.graph().acyclicer ? tP(ww, (Uw = ww, ww => Uw.edge(ww).weight)) : function(ww, Pw) {
        let Uw = [],
          Fw = {},
          Dw = {};

        function uw(Pw) {
          Object.hasOwn(Dw, Pw) || (Dw[Pw] = !0, Fw[Pw] = !0, ww.outEdges(Pw).forEach((ww => {
            Object.hasOwn(Fw, ww.w) ? Uw.push(ww) : uw(ww.w)
          })), delete Fw[Pw])
        }

        function jw(uw) {
          var pw;
          Object.hasOwn(Dw, uw) || (Dw[uw] = !0, Fw[uw] = !0, null == (pw = ww.outEdges(uw)) || pw.forEach((Dw => {
            var pw, ow;
            Object.hasOwn(Fw, Dw.w) || (null == (pw = Pw.node(uw)) ? void 0 : pw.rank) > (null == (ow = Pw.node(Dw.w)) ? void 0 : ow.rank) && function(ww, Pw, Uw) {
              let Fw = new Set;

              function Dw(Pw) {
                var uw;
                if (ww.sources().includes(Pw)) return !0;
                Fw.add(Pw);
                for (let jw of null != (uw = ww.inEdges(Pw)) ? uw : [])
                  if ((jw.v !== Uw.v || jw.w !== Uw.w) && !Fw.has(jw.v) && Dw(jw.v)) return !0;
                return !1
              }
              return Dw(Pw)
            }(ww, Dw.w, Dw) ? Uw.push(Dw) : jw(Dw.w)
          })), delete Fw[uw])
        }
        let pw = uw;
        return Pw && "function" == typeof Pw.node && (pw = jw), ww.sources().forEach(pw), ww.nodes().forEach(pw), Uw
      }(ww, null != Pw ? Pw : null)).forEach((Pw => {
        let Uw = ww.edge(Pw);
        ww.removeEdge(Pw), Uw.forwardName = Pw.name, Uw.reversed = !0, ww.setEdge(Pw.w, Pw.v, Uw, wP("rev"))
      }))
    }

    function EP(ww) {
      ww.graph().dummyChains = [], ww.edges().forEach((Pw => function(ww, Pw) {
        let Uw, Fw, Dw, uw = Pw.v,
          jw = ww.node(uw).rank,
          pw = Pw.w,
          ow = ww.node(pw).rank,
          Lw = Pw.name,
          Kw = ww.edge(Pw),
          tw = Kw.labelRank;
        if (ow === jw + 1) return;
        for (ww.removeEdge(Pw), Dw = 0, ++jw; jw < ow; ++Dw, ++jw) Kw.points = [], Fw = {
          width: 0,
          height: 0,
          edgeLabel: Kw,
          edgeObj: Pw,
          rank: jw
        }, Uw = yw(ww, "edge", Fw, "_d"), jw === tw && (Fw.width = Kw.width, Fw.height = Kw.height, Fw.dummy = "edge-label", Fw.labelpos = Kw.labelpos), ww.setEdge(uw, Uw, {
          weight: Kw.weight
        }, Lw), 0 === Dw && ww.graph().dummyChains.push(Uw), uw = Uw;
        ww.setEdge(uw, pw, {
          weight: Kw.weight
        }, Lw)
      }(ww, Pw)))
    }

    function ZP(ww) {
      let Pw = {};
      ww.sources().forEach((function Uw(Fw) {
        let Dw = ww.node(Fw);
        if (Object.hasOwn(Pw, Fw)) return Dw.rank;
        Pw[Fw] = !0;
        let uw = ww.outEdges(Fw),
          jw = uw ? uw.map((Pw => null == Pw ? Number.POSITIVE_INFINITY : Uw(Pw.w) - ww.edge(Pw).minlen)) : [],
          pw = rw(Math.min, jw);
        return pw === Number.POSITIVE_INFINITY && (pw = 0), Dw.rank = pw
      }))
    }

    function gP(ww, Pw) {
      return ww.node(Pw.w).rank - ww.node(Pw.v).rank - ww.edge(Pw).minlen
    }
    var WP = function(ww) {
      let Pw = new Cw({
          directed: !1
        }),
        Uw = ww.nodes();
      if (0 === Uw.length) throw new Error("Graph must have at least one node");
      let Fw, Dw, uw = Uw[0],
        jw = ww.nodeCount();
      for (Pw.setNode(uw, {}); nP(Pw, ww) < jw && (Fw = sP(Pw, ww), Fw);) Dw = Pw.hasNode(Fw.v) ? gP(ww, Fw) : -gP(ww, Fw), aP(Pw, ww, Dw);
      return Pw
    };

    function nP(ww, Pw) {
      return ww.nodes().forEach((function Uw(Fw) {
        let Dw = Pw.nodeEdges(Fw);
        Dw && Dw.forEach((Dw => {
          let uw = Dw.v,
            jw = Fw === uw ? Dw.w : uw;
          !ww.hasNode(jw) && !gP(Pw, Dw) && (ww.setNode(jw, {}), ww.setEdge(Fw, jw, {}), Uw(jw))
        }))
      })), ww.nodeCount()
    }

    function sP(ww, Pw) {
      return Pw.edges().reduce(((Uw, Fw) => {
        let Dw = Number.POSITIVE_INFINITY;
        return ww.hasNode(Fw.v) !== ww.hasNode(Fw.w) && (Dw = gP(Pw, Fw)), Dw < Uw[0] ? [Dw, Fw] : Uw
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function aP(ww, Pw, Uw) {
      ww.nodes().forEach((ww => Pw.node(ww).rank += Uw))
    }
    var {
      preorder: AP,
      postorder: lP
    } = gw, dP = HP;

    function HP(ww) {
      ww = function(ww) {
        let Pw = (new Cw).setGraph(ww.graph());
        return ww.nodes().forEach((Uw => Pw.setNode(Uw, ww.node(Uw)))), ww.edges().forEach((Uw => {
          let Fw = Pw.edge(Uw.v, Uw.w) || {
              weight: 0,
              minlen: 1
            },
            Dw = ww.edge(Uw);
          Pw.setEdge(Uw.v, Uw.w, {
            weight: Fw.weight + Dw.weight,
            minlen: Math.max(Fw.minlen, Dw.minlen)
          })
        })), Pw
      }(ww), ZP(ww);
      let Pw, Uw, Fw = WP(ww);
      for (mP(Fw), qP(Fw, ww); Pw = BP(Fw);) Uw = zP(Fw, ww, Pw), YP(Fw, ww, Pw, Uw)
    }

    function qP(ww, Pw) {
      let Uw = lP(ww, ww.nodes());
      Uw = Uw.slice(0, Uw.length - 1), Uw.forEach((Uw => function(ww, Pw, Uw) {
        let Fw = ww.node(Uw).parent,
          Dw = ww.edge(Uw, Fw);
        Dw.cutvalue = MP(ww, Pw, Uw)
      }(ww, Pw, Uw)))
    }

    function MP(ww, Pw, Uw) {
      let Fw = ww.node(Uw).parent,
        Dw = !0,
        uw = Pw.edge(Uw, Fw),
        jw = 0;
      uw || (Dw = !1, uw = Pw.edge(Fw, Uw)), jw = uw.weight;
      let pw = Pw.nodeEdges(Uw);
      return pw && pw.forEach((uw => {
        let pw = uw.v === Uw,
          ow = pw ? uw.w : uw.v;
        if (ow !== Fw) {
          let Fw = pw === Dw,
            Lw = Pw.edge(uw).weight;
          if (jw += Fw ? Lw : -Lw, function(ww, Pw, Uw) {
              return ww.hasEdge(Pw, Uw)
            }(ww, Uw, ow)) {
            let Pw = ww.edge(Uw, ow).cutvalue;
            jw += Fw ? -Pw : Pw
          }
        }
      })), jw
    }

    function mP(ww, Pw) {
      arguments.length < 2 && (Pw = ww.nodes()[0]), fP(ww, {}, 1, Pw)
    }

    function fP(ww, Pw, Uw, Fw, Dw) {
      let uw = Uw,
        jw = ww.node(Fw);
      Pw[Fw] = !0;
      let pw = ww.neighbors(Fw);
      return pw && pw.forEach((Dw => {
        Object.hasOwn(Pw, Dw) || (Uw = fP(ww, Pw, Uw, Dw, Fw))
      })), jw.low = uw, jw.lim = Uw++, Dw ? jw.parent = Dw : delete jw.parent, Uw
    }

    function BP(ww) {
      return ww.edges().find((Pw => ww.edge(Pw).cutvalue < 0))
    }

    function zP(ww, Pw, Uw) {
      let Fw = Uw.v,
        Dw = Uw.w;
      Pw.hasEdge(Fw, Dw) || (Fw = Uw.w, Dw = Uw.v);
      let uw = ww.node(Fw),
        jw = ww.node(Dw),
        pw = uw,
        ow = !1;
      return uw.lim > jw.lim && (pw = jw, ow = !0), Pw.edges().filter((Pw => ow === SP(ww, ww.node(Pw.v), pw) && ow !== SP(ww, ww.node(Pw.w), pw))).reduce(((ww, Uw) => gP(Pw, Uw) < gP(Pw, ww) ? Uw : ww))
    }

    function YP(ww, Pw, Uw, Fw) {
      let Dw = Uw.v,
        uw = Uw.w;
      ww.removeEdge(Dw, uw), ww.setEdge(Fw.v, Fw.w, {}), mP(ww), qP(ww, Pw),
        function(ww, Pw) {
          let Uw = ww.nodes().find((Pw => !ww.node(Pw).parent));
          if (!Uw) return;
          let Fw = AP(ww, [Uw]);
          Fw = Fw.slice(1), Fw.forEach((Uw => {
            let Fw = ww.node(Uw).parent,
              Dw = Pw.edge(Uw, Fw),
              uw = !1;
            Dw || (Dw = Pw.edge(Fw, Uw), uw = !0), Pw.node(Uw).rank = Pw.node(Fw).rank + (uw ? Dw.minlen : -Dw.minlen)
          }))
        }(ww, Pw)
    }

    function SP(ww, Pw, Uw) {
      return Uw.low <= Pw.lim && Pw.lim <= Uw.lim
    }
    HP.initLowLimValues = mP, HP.initCutValues = qP, HP.calcCutValue = MP, HP.leaveEdge = BP, HP.enterEdge = zP, HP.exchangeEdges = YP;
    var iP = function(ww) {
      let Pw = ww.graph().ranker;
      if ("function" == typeof Pw) return Pw(ww);
      switch (Pw) {
        case "network-simplex":
        default:
          xP(ww);
          break;
        case "tight-tree":
          ! function(ww) {
            ZP(ww), WP(ww)
          }(ww);
          break;
        case "longest-path":
          kP(ww);
        case "none":
      }
    };
    var kP = ZP;

    function xP(ww) {
      dP(ww)
    }
    var GP = function(ww) {
      let Pw = function(ww) {
          let Pw = {},
            Uw = 0;

          function Fw(Dw) {
            let uw = Uw;
            ww.children(Dw).forEach(Fw), Pw[Dw] = {
              low: uw,
              lim: Uw++
            }
          }
          return ww.children(DP).forEach(Fw), Pw
        }(ww),
        Uw = ww.graph();
      if (!Array.isArray(Uw.dummyChains)) return;
      Uw.dummyChains.forEach((Uw => {
        let Fw = ww.node(Uw),
          Dw = Fw.edgeObj,
          uw = function(ww, Pw, Uw, Fw) {
            let Dw, uw = [],
              jw = [],
              pw = Math.min(Pw[Uw].low, Pw[Fw].low),
              ow = Math.max(Pw[Uw].lim, Pw[Fw].lim);
            Dw = Uw;
            do {
              Dw = ww.parent(Dw), uw.push(Dw)
            } while (Dw && (Pw[Dw].low > pw || ow > Pw[Dw].lim));
            let Lw = Dw,
              Kw = Fw;
            for (;
              (Kw = ww.parent(Kw)) !== Lw;) jw.push(Kw);
            return {
              path: uw.concat(jw.reverse()),
              lca: Lw
            }
          }(ww, Pw, Dw.v, Dw.w),
          jw = uw.path,
          pw = uw.lca,
          ow = 0,
          Lw = jw[ow],
          Kw = !0;
        for (; Uw !== Dw.w;) {
          if (Fw = ww.node(Uw), Kw) {
            for (;
              (Lw = jw[ow]) !== pw && ww.node(Lw).maxRank < Fw.rank;) ow++;
            Lw === pw && (Kw = !1)
          }
          if (!Kw) {
            for (; ow < jw.length - 1 && ww.node(jw[ow + 1]).minRank <= Fw.rank;) ow++;
            Lw = jw[ow]
          }
          void 0 !== Lw && ww.setParent(Uw, Lw), Uw = ww.successors(Uw)[0]
        }
      }))
    };

    function vP(ww) {
      let Pw = yw(ww, "root", {}, "_root"),
        Uw = function(ww) {
          let Pw = {};

          function Uw(Fw, Dw) {
            let uw = ww.children(Fw);
            uw && uw.length && uw.forEach((ww => Uw(ww, Dw + 1))), Pw[Fw] = Dw
          }
          return ww.children(DP).forEach((ww => Uw(ww, 1))), Pw
        }(ww),
        Fw = Object.values(Uw),
        Dw = rw(Math.max, Fw) - 1,
        uw = 2 * Dw + 1;
      ww.graph().nestingRoot = Pw, ww.edges().forEach((Pw => ww.edge(Pw).minlen *= uw));
      let jw = function(ww) {
        return ww.edges().reduce(((Pw, Uw) => Pw + ww.edge(Uw).weight), 0)
      }(ww) + 1;
      ww.children(DP).forEach((Fw => {
        CP(ww, Pw, uw, jw, Dw, Uw, Fw)
      })), ww.graph().nodeRankFactor = uw
    }

    function CP(ww, Pw, Uw, Fw, Dw, uw, jw) {
      var pw;
      let ow = ww.children(jw);
      if (!ow.length) return void(jw !== Pw && ww.setEdge(Pw, jw, {
        weight: 0,
        minlen: Uw
      }));
      let Lw = Jw(ww, "_bt"),
        Kw = Jw(ww, "_bb"),
        tw = ww.node(jw);
      ww.setParent(Lw, jw), tw.borderTop = Lw, ww.setParent(Kw, jw), tw.borderBottom = Kw, ow.forEach((pw => {
        var ow;
        CP(ww, Pw, Uw, Fw, Dw, uw, pw);
        let tw = ww.node(pw),
          ew = tw.borderTop ? tw.borderTop : pw,
          Qw = tw.borderBottom ? tw.borderBottom : pw,
          hw = tw.borderTop ? Fw : 2 * Fw,
          Ew = ew !== Qw ? 1 : Dw - (null != (ow = uw[jw]) ? ow : 0) + 1;
        ww.setEdge(Lw, ew, {
          weight: hw,
          minlen: Ew,
          nestingEdge: !0
        }), ww.setEdge(Qw, Kw, {
          weight: hw,
          minlen: Ew,
          nestingEdge: !0
        })
      })), ww.parent(jw) || ww.setEdge(Pw, Lw, {
        weight: 0,
        minlen: Dw + (null != (pw = uw[jw]) ? pw : 0)
      })
    }
    var yP = function(ww) {
      ww.children(DP).forEach((function Pw(Uw) {
        let Fw = ww.children(Uw),
          Dw = ww.node(Uw);
        if (Fw.length && Fw.forEach(Pw), Dw && Object.hasOwn(Dw, "minRank")) {
          Dw.borderLeft = [], Dw.borderRight = [];
          for (let Pw = Dw.minRank, Fw = Dw.maxRank + 1; Pw < Fw; ++Pw) RP(ww, "borderLeft", "_bl", Uw, Dw, Pw), RP(ww, "borderRight", "_br", Uw, Dw, Pw)
        }
      }))
    };

    function RP(ww, Pw, Uw, Fw, Dw, uw) {
      let jw = {
          width: 0,
          height: 0,
          rank: uw,
          borderType: Pw
        },
        pw = Dw[Pw][uw - 1],
        ow = yw(ww, "border", jw, Uw);
      Dw[Pw][uw] = ow, ww.setParent(ow, Fw), pw && ww.setEdge(pw, ow, {
        weight: 1
      })
    }

    function OP(ww) {
      var Pw;
      let Uw = null == (Pw = ww.graph().rankdir) ? void 0 : Pw.toLowerCase();
      ("bt" === Uw || "rl" === Uw) && function(ww) {
        ww.nodes().forEach((Pw => JP(ww.node(Pw)))), ww.edges().forEach((Pw => {
          var Uw;
          let Fw = ww.edge(Pw);
          null == (Uw = Fw.points) || Uw.forEach(JP), Object.hasOwn(Fw, "y") && JP(Fw)
        }))
      }(ww), ("lr" === Uw || "rl" === Uw) && (function(ww) {
        ww.nodes().forEach((Pw => VP(ww.node(Pw)))), ww.edges().forEach((Pw => {
          var Uw;
          let Fw = ww.edge(Pw);
          null == (Uw = Fw.points) || Uw.forEach(VP), Object.hasOwn(Fw, "x") && VP(Fw)
        }))
      }(ww), cP(ww))
    }

    function cP(ww) {
      ww.nodes().forEach((Pw => TP(ww.node(Pw)))), ww.edges().forEach((Pw => TP(ww.edge(Pw))))
    }

    function TP(ww) {
      let Pw = ww.width;
      ww.width = ww.height, ww.height = Pw
    }

    function JP(ww) {
      ww.y = -ww.y
    }

    function VP(ww) {
      let Pw = ww.x;
      ww.x = ww.y, ww.y = Pw
    }

    function rP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Uw = {},
        Fw = ww.nodes().filter((Pw => !ww.children(Pw).length)),
        Dw = Fw.map((Pw => ww.node(Pw).rank)),
        uw = PP(rw(Math.max, Dw) + 1).map((() => []));
      return Fw.sort(((Pw, Uw) => ww.node(Pw).rank - ww.node(Uw).rank)).forEach((function Fw(Dw) {
        if (Uw[Dw]) return;
        Uw[Dw] = !0;
        let jw = ww.node(Dw);
        uw[jw.rank].push(Dw);
        let pw = ww.successors(Dw);
        pw && [...pw].sort(((Uw, Fw) => function(Uw, Fw) {
          let Dw = ww.node(Uw),
            uw = ww.node(Fw);
          return uP(Pw, Dw, uw)
        }(Uw, Fw))).forEach(Fw)
      })), uw
    }

    function IP(ww, Pw) {
      let Uw = 0;
      for (let Fw = 1; Fw < Pw.length; ++Fw) Uw += XP(ww, Pw[Fw - 1], Pw[Fw]);
      return Uw
    }

    function XP(ww, Pw, Uw) {
      let Fw = function(ww, Pw) {
          return ww.reduce(((ww, Uw, Fw) => (ww[Uw] = Pw[Fw], ww)), {})
        }(Uw, Uw.map(((ww, Pw) => Pw))),
        Dw = Pw.flatMap((Pw => {
          let Uw = ww.outEdges(Pw);
          return Uw ? Uw.map((Pw => ({
            pos: Fw[Pw.w],
            weight: ww.edge(Pw).weight
          }))).sort(((ww, Pw) => ww.pos - Pw.pos)) : []
        })),
        uw = 1;
      for (; uw < Uw.length;) uw <<= 1;
      let jw = 2 * uw - 1;
      uw -= 1;
      let pw = new Array(jw).fill(0),
        ow = 0;
      return Dw.forEach((ww => {
        let Pw = ww.pos + uw;
        pw[Pw] += ww.weight;
        let Uw = 0;
        for (; Pw > 0;) Pw % 2 && (Uw += pw[Pw + 1]), Pw = Pw - 1 >> 1, pw[Pw] += ww.weight;
        ow += ww.weight * Uw
      })), ow
    }

    function NP(ww, Pw) {
      let Uw = {};
      return ww.forEach(((ww, Pw) => {
          let Fw = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ww.v],
            i: Pw
          };
          void 0 !== ww.barycenter && (Fw.barycenter = ww.barycenter, Fw.weight = ww.weight), Uw[ww.v] = Fw
        })), Pw.edges().forEach((ww => {
          let Pw = Uw[ww.v],
            Fw = Uw[ww.w];
          void 0 !== Pw && void 0 !== Fw && (Fw.indegree++, Pw.out.push(Fw))
        })),
        function(ww) {
          let Pw = [];

          function Uw(ww) {
            return Pw => {
              Pw.merged || (void 0 === Pw.barycenter || void 0 === ww.barycenter || Pw.barycenter >= ww.barycenter) && function(ww, Pw) {
                let Uw = 0,
                  Fw = 0;
                ww.weight && (Uw += ww.barycenter * ww.weight, Fw += ww.weight), Pw.weight && (Uw += Pw.barycenter * Pw.weight, Fw += Pw.weight), ww.vs = Pw.vs.concat(ww.vs), ww.barycenter = Uw / Fw, ww.weight = Fw, ww.i = Math.min(Pw.i, ww.i), Pw.merged = !0
              }(ww, Pw)
            }
          }

          function Fw(Pw) {
            return Uw => {
              Uw.in.push(Pw), 0 === --Uw.indegree && ww.push(Uw)
            }
          }
          for (; ww.length;) {
            let Dw = ww.pop();
            Pw.push(Dw), Dw.in.reverse().forEach(Uw(Dw)), Dw.out.forEach(Fw(Dw))
          }
          return Pw.filter((ww => !ww.merged)).map((ww => UP(ww, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Uw).filter((ww => !ww.indegree)))
    }

    function bP(ww, Pw, Uw, Fw, Dw) {
      let uw = {},
        jw = null,
        pw = null,
        ow = Dw;
      "boolean" == typeof Pw ? (ow = Pw, uw = {}) : Pw && (uw = Pw, jw = null != Uw ? Uw : null, pw = null != Fw ? Fw : null);
      let Lw = function(ww, Pw) {
          let Uw = {
            lhs: [],
            rhs: []
          };
          return ww.forEach((ww => {
            Pw(ww) ? Uw.lhs.push(ww) : Uw.rhs.push(ww)
          })), Uw
        }(ww, (ww => Object.hasOwn(ww, "barycenter"))),
        Kw = Lw.lhs,
        tw = Lw.rhs.sort(((ww, Pw) => Pw.i - ww.i)),
        ew = [],
        Qw = 0,
        hw = 0,
        Ew = 0;
      Kw.sort(function(ww, Pw, Uw) {
        return (Fw, Dw) => {
          if (Fw.barycenter < Dw.barycenter) return -1;
          if (Fw.barycenter > Dw.barycenter) return 1;
          if (ww && ("string" == typeof Fw.vs[0] || "string" == typeof Dw.vs[0])) {
            let Uw = ww.node(Fw.vs[0]),
              uw = ww.node(Dw.vs[0]),
              jw = uP(Pw, Uw, uw);
            if (0 !== jw) return jw
          }
          return Uw ? Dw.i - Fw.i : Fw.i - Dw.i
        }
      }(pw, jw, !!ow));
      for (let [gw, Ww] of Object.entries(uw)) {
        let ww = Kw.findIndex((ww => ww.vs[0] === gw));
        Kw.splice(ww + 1, 0, Ww)
      }
      Ew = wU(ew, tw, Ew), Kw.forEach((ww => {
        Ew += ww.vs.length, ew.push(ww.vs), Qw += ww.barycenter * ww.weight, hw += ww.weight, Ew = wU(ew, tw, Ew)
      }));
      let Zw = {
        vs: ew.flat(1)
      };
      return hw && (Zw.barycenter = Qw / hw, Zw.weight = hw), Zw
    }

    function wU(ww, Pw, Uw) {
      let Fw;
      for (; Pw.length && (Fw = Pw[Pw.length - 1]).i <= Uw;) Pw.pop(), ww.push(Fw.vs), Uw++;
      return Uw
    }

    function PU(ww, Pw, Uw, Fw, Dw) {
      var uw, jw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew;
      let Zw = null,
        gw = Dw;
      "boolean" == typeof Fw ? (gw = Fw, Zw = null) : void 0 !== Fw && (Zw = Fw);
      let Ww = ww.children(Pw),
        nw = ww.node(Pw),
        sw = nw ? nw.borderLeft : void 0,
        aw = nw ? nw.borderRight : void 0,
        Aw = {};
      sw && (Ww = Ww.filter((ww => ww !== sw && ww !== aw)));
      let lw = function(ww) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Pw => {
          let Uw = ww.inEdges(Pw);
          if (!Uw || !Uw.length) return {
            v: Pw
          };
          {
            let Fw = Uw.reduce(((Pw, Uw) => {
              let Fw = ww.edge(Uw),
                Dw = ww.node(Uw.v);
              return {
                sum: Pw.sum + Fw.weight * Dw.order,
                weight: Pw.weight + Fw.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Pw,
              barycenter: Fw.sum / Fw.weight,
              weight: Fw.weight
            }
          }
        }))
      }(ww, Ww);
      lw.forEach((Pw => {
        if (ww.children(Pw.v).length) {
          let {
            result: Fw
          } = PU(ww, Pw.v, Uw, Zw, gw);
          Aw[Pw.v] = Fw, Object.hasOwn(Fw, "barycenter") && function(ww, Pw) {
            void 0 !== ww.barycenter ? (ww.barycenter = (ww.barycenter * ww.weight + Pw.barycenter * Pw.weight) / (ww.weight + Pw.weight), ww.weight += Pw.weight) : (ww.barycenter = Pw.barycenter, ww.weight = Pw.weight)
          }(Pw, Fw)
        }
      }));
      let dw = NP(lw, Uw);
      ! function(ww, Pw) {
        ww.forEach((ww => {
          ww.vs = ww.vs.flatMap((ww => Pw[ww] ? Pw[ww].vs : ww))
        }))
      }(dw, Aw);
      let Hw = {},
        qw = !1;
      for (let mw = 0; mw < dw.length; mw++)
        for (let Pw = mw + 1; Pw < dw.length; Pw++)
          if (dw[mw] && dw[Pw] && null != (uw = dw[mw]) && uw.barycenter && null != (jw = dw[Pw]) && jw.barycenter && (null == (pw = dw[mw]) ? void 0 : pw.barycenter) === dw[Pw].barycenter) {
            let Uw = null != (Lw = null == (ow = dw[mw]) ? void 0 : ow.vs[0]) ? Lw : "",
              Fw = null != (tw = null == (Kw = dw[Pw]) ? void 0 : Kw.vs[0]) ? tw : "",
              Dw = ww.node(Uw),
              uw = ww.node(Fw);
            if ("edge" === Dw.dummy && "edge" === uw.dummy && (null == (ew = Dw.edgeObj) ? void 0 : ew.v) === (null == (Qw = uw.edgeObj) ? void 0 : Qw.v) && (null == (hw = Dw.edgeObj) ? void 0 : hw.w) === (null == (Ew = uw.edgeObj) ? void 0 : Ew.w)) {
              if (Dw.edgeLabel.reversed) {
                Hw[Fw] = dw[mw], dw.splice(mw, 1), mw--;
                break
              }
              Hw[Uw] = dw[Pw], dw.splice(Pw, 1), Pw--
            } else qw = !0
          } let Mw = bP(dw, Hw, Zw, ww, gw);
      if (sw && aw) {
        Mw.vs = [sw, Mw.vs, aw].flat(1);
        let Pw = ww.predecessors(sw);
        if (Pw && Pw.length) {
          let Uw = ww.node(Pw[0]),
            Fw = ww.predecessors(aw),
            Dw = ww.node(Fw[0]);
          Object.hasOwn(Mw, "barycenter") || (Mw.barycenter = 0, Mw.weight = 0), Mw.barycenter = (Mw.barycenter * Mw.weight + Uw.order + Dw.order) / (Mw.weight + 2), Mw.weight += 2
        }
      }
      return Object.defineProperty(Mw, "result", {
        value: Mw,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Mw, "usedBias", {
        value: qw,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Mw
    }

    function UU(ww, Pw, Uw, Fw) {
      Fw || (Fw = ww.nodes());
      let Dw = function(ww) {
          let Pw;
          for (; ww.hasNode(Pw = wP("_root")););
          return Pw
        }(ww),
        uw = new Cw({
          compound: !0
        }).setGraph({
          root: Dw
        }).setDefaultNodeLabel((Pw => ww.node(Pw)));
      return Fw.forEach((Fw => {
        let jw = ww.node(Fw),
          pw = ww.parent(Fw);
        if (jw.rank === Pw || jw.minRank <= Pw && Pw <= jw.maxRank) {
          uw.setNode(Fw), uw.setParent(Fw, pw || Dw);
          let ow = ww[Uw](Fw);
          ow && ow.forEach((Pw => {
            let Uw = Pw.v === Fw ? Pw.w : Pw.v,
              Dw = uw.edge(Uw, Fw),
              jw = void 0 !== Dw ? Dw.weight : 0;
            uw.setEdge(Uw, Fw, {
              weight: ww.edge(Pw).weight + jw
            })
          })), Object.hasOwn(jw, "minRank") && uw.setNode(Fw, {
            borderLeft: jw.borderLeft[Pw],
            borderRight: jw.borderRight[Pw]
          })
        }
      })), uw
    }

    function FU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Pw.customOrder) return void Pw.customOrder(ww, FU);
      let Fw = Iw(ww),
        Dw = DU(ww, PP(1, Fw + 1), "inEdges"),
        uw = DU(ww, PP(Fw - 1, -1, -1), "outEdges"),
        jw = rP(ww, Uw);
      if (jU(ww, jw), Pw.disableOptimalOrderHeuristic) return;
      let pw, ow = Number.POSITIVE_INFINITY,
        Lw = Pw.constraints || [];
      for (let Kw = 0, tw = 0; tw < 4; ++Kw, ++tw) {
        uU(Kw % 2 ? Dw : uw, Kw % 4 >= 2, Lw, Uw), jw = Tw(ww);
        let Pw = IP(ww, jw);
        Pw < ow ? (tw = 0, pw = Object.assign({}, jw), ow = Pw) : Pw === ow && (pw = structuredClone(jw))
      }
      jU(ww, pw)
    }

    function DU(ww, Pw, Uw) {
      let Fw = new Map,
        Dw = (ww, Pw) => {
          Fw.has(ww) || Fw.set(ww, []), Fw.get(ww).push(Pw)
        };
      for (let uw of ww.nodes()) {
        let Pw = ww.node(uw);
        if ("number" == typeof Pw.rank && Dw(Pw.rank, uw), "number" == typeof Pw.minRank && "number" == typeof Pw.maxRank)
          for (let ww = Pw.minRank; ww <= Pw.maxRank; ww++) ww !== Pw.rank && Dw(ww, uw)
      }
      return Pw.map((function(Pw) {
        return UU(ww, Pw, Uw, Fw.get(Pw) || [])
      }))
    }

    function uU(ww, Pw, Uw, Fw) {
      let Dw = !0,
        uw = new Cw;
      ww.forEach((function(ww) {
        Uw.forEach((ww => uw.setEdge(ww.left, ww.right)));
        let jw = ww.graph().root,
          {
            result: pw,
            usedBias: ow
          } = PU(ww, jw, uw, Fw, Dw);
        Pw && ow && (Dw = !Dw), pw.vs.forEach(((Pw, Uw) => ww.node(Pw).order = Uw)),
          function(ww, Pw, Uw) {
            let Fw, Dw = {};
            Uw.forEach((Uw => {
              let uw, jw, pw = ww.parent(Uw);
              for (; pw;) {
                if (uw = ww.parent(pw), uw ? (jw = Dw[uw], Dw[uw] = pw) : (jw = Fw, Fw = pw), jw && jw !== pw) return void Pw.setEdge(jw, pw);
                pw = uw
              }
            }))
          }(ww, uw, pw.vs)
      }))
    }

    function jU(ww, Pw) {
      Object.values(Pw).forEach((Pw => Pw.forEach(((Pw, Uw) => ww.node(Pw).order = Uw))))
    }

    function pU(ww, Pw, Uw) {
      if (Pw > Uw) {
        let ww = Pw;
        Pw = Uw, Uw = ww
      }
      let Fw = ww[Pw];
      Fw || (ww[Pw] = Fw = {}), Fw[Uw] = !0
    }

    function oU(ww, Pw, Uw) {
      if (Pw > Uw) {
        let ww = Pw;
        Pw = Uw, Uw = ww
      }
      let Fw = ww[Pw];
      return void 0 !== Fw && Object.hasOwn(Fw, Uw)
    }

    function LU(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        uw = {},
        jw = function(ww, Pw, Uw, Fw) {
          let Dw = new Cw,
            uw = ww.graph(),
            jw = function(ww, Pw, Uw) {
              return (Fw, Dw, uw) => {
                let jw, pw = Fw.node(Dw),
                  ow = Fw.node(uw),
                  Lw = 0;
                if (Lw += pw.width / 2, Object.hasOwn(pw, "labelpos")) switch (pw.labelpos.toLowerCase()) {
                  case "l":
                    jw = -pw.width / 2;
                    break;
                  case "r":
                    jw = pw.width / 2
                }
                if (jw && (Lw += Uw ? jw : -jw), jw = void 0, Lw += (pw.dummy ? Pw : ww) / 2, Lw += (ow.dummy ? Pw : ww) / 2, Lw += ow.width / 2, Object.hasOwn(ow, "labelpos")) switch (ow.labelpos.toLowerCase()) {
                  case "l":
                    jw = ow.width / 2;
                    break;
                  case "r":
                    jw = -ow.width / 2
                }
                return jw && (Lw += Uw ? jw : -jw), Lw
              }
            }(uw.nodesep, uw.edgesep, Fw);
          return Pw.forEach((Pw => {
            let Fw;
            Pw.forEach((Pw => {
              let uw = Uw[Pw];
              if (void 0 !== uw) {
                if (Dw.setNode(uw), void 0 !== Fw) {
                  let pw = Uw[Fw];
                  if (void 0 !== pw) {
                    let Uw = Dw.edge(pw, uw);
                    Dw.setEdge(pw, uw, Math.max(jw(ww, Pw, Fw), Uw || 0))
                  }
                }
                Fw = Pw
              }
            }))
          })), Dw
        }(ww, Pw, Uw, Dw),
        pw = Dw ? "borderLeft" : "borderRight";

      function ow(ww, Pw) {
        let Uw = jw.nodes().slice(),
          Fw = {},
          Dw = Uw.pop();
        for (; Dw;) {
          if (Fw[Dw]) ww(Dw);
          else {
            Fw[Dw] = !0, Uw.push(Dw);
            for (let ww of Pw(Dw)) Uw.push(ww)
          }
          Dw = Uw.pop()
        }
      }
      return ow((function(ww) {
        let Pw = jw.inEdges(ww);
        uw[ww] = Pw ? Pw.reduce(((ww, Pw) => {
          var Uw;
          let Fw = null != (Uw = uw[Pw.v]) ? Uw : 0,
            Dw = jw.edge(Pw);
          return Math.max(ww, Fw + (void 0 !== Dw ? Dw : 0))
        }), 0) : 0
      }), (function(ww) {
        return jw.predecessors(ww) || []
      })), ow((function(Pw) {
        let Uw = jw.outEdges(Pw),
          Fw = Number.POSITIVE_INFINITY;
        Uw && (Fw = Uw.reduce(((ww, Pw) => {
          let Uw = uw[Pw.w],
            Fw = jw.edge(Pw);
          return Math.min(ww, (void 0 !== Uw ? Uw : 0) - (void 0 !== Fw ? Fw : 0))
        }), Number.POSITIVE_INFINITY));
        let Dw = ww.node(Pw);
        Fw !== Number.POSITIVE_INFINITY && Dw.borderType !== pw && (uw[Pw] = Math.max(void 0 !== uw[Pw] ? uw[Pw] : 0, Fw))
      }), (function(ww) {
        return jw.successors(ww) || []
      })), Object.keys(Fw).forEach((ww => {
        var Pw;
        let Fw = Uw[ww];
        void 0 !== Fw && (uw[ww] = null != (Pw = uw[Fw]) ? Pw : 0)
      })), uw
    }

    function KU(ww, Pw) {
      let Uw, Fw = Tw(ww),
        Dw = Object.assign(function(ww, Pw) {
          let Uw = {};
          return Pw.length && Pw.reduce((function(Pw, Fw) {
            let Dw = 0,
              uw = 0,
              jw = Pw.length,
              pw = Fw[Fw.length - 1];
            return Fw.forEach(((Pw, ow) => {
              let Lw = function(ww, Pw) {
                  if (ww.node(Pw).dummy) {
                    let Uw = ww.predecessors(Pw);
                    if (Uw) return Uw.find((Pw => ww.node(Pw).dummy))
                  }
                }(ww, Pw),
                Kw = Lw ? ww.node(Lw).order : jw;
              (Lw || Pw === pw) && (Fw.slice(uw, ow + 1).forEach((Pw => {
                let Fw = ww.predecessors(Pw);
                Fw && Fw.forEach((Fw => {
                  let uw = ww.node(Fw),
                    jw = uw.order;
                  (jw < Dw || Kw < jw) && (!uw.dummy || !ww.node(Pw).dummy) && pU(Uw, Fw, Pw)
                }))
              })), uw = ow + 1, Dw = Kw)
            })), Fw
          })), Uw
        }(ww, Fw), function(ww, Pw) {
          let Uw = {};

          function Fw(Pw, Fw, Dw, uw, jw) {
            PP(Fw, Dw).forEach((Fw => {
              let Dw = Pw[Fw];
              if (void 0 !== Dw && ww.node(Dw).dummy) {
                let Pw = ww.predecessors(Dw);
                Pw && Pw.forEach((Pw => {
                  if (void 0 === Pw) return;
                  let Fw = ww.node(Pw);
                  Fw.dummy && (Fw.order < uw || Fw.order > jw) && pU(Uw, Pw, Dw)
                }))
              }
            }))
          }
          return Pw.length && Pw.reduce((function(Pw, Uw) {
            let Dw = -1,
              uw = -1,
              jw = 0;
            return Uw.forEach(((pw, ow) => {
              if ("border" === ww.node(pw).dummy) {
                let Pw = ww.predecessors(pw);
                if (Pw && Pw.length) {
                  let pw = Pw[0];
                  if (void 0 === pw) return;
                  uw = ww.node(pw).order, Fw(Uw, jw, ow, Dw, uw), jw = ow, Dw = uw
                }
              }
              Fw(Uw, jw, Uw.length, uw, Pw.length)
            })), Uw
          })), Uw
        }(ww, Fw)),
        uw = {};
      ["u", "d"].forEach((jw => {
        Uw = "u" === jw ? Fw : Object.values(Fw).reverse(), ["l", "r"].forEach((Fw => {
          "r" === Fw && (Uw = Uw.map((ww => Object.values(ww).reverse())));
          let pw = function(ww, Pw, Uw, Fw, Dw) {
              let uw = {},
                jw = {},
                pw = {};
              return Pw.forEach((ww => {
                ww.forEach(((ww, Pw) => {
                  uw[ww] = ww, jw[ww] = ww, pw[ww] = Pw
                }))
              })), Pw.forEach((Pw => {
                let ow = -1,
                  Lw = -1,
                  Kw = !1,
                  tw = Pw,
                  ew = Pw.findIndex((Pw => (null == Dw ? void 0 : Dw.includes(Pw)) || tU(Pw, ww, Dw)));
                ew > 0 && (tw = [Pw[ew], ...Pw.slice(0, ew), ...Pw.slice(ew + 1)], Kw = !0), tw.forEach((Pw => {
                  var tw;
                  let ew = Fw(Pw);
                  if (ew && ew.length) {
                    null != Dw && Dw.includes(Pw) && (ew = ew.filter((Pw => tU(Pw, ww, Dw))));
                    let Fw = ew.sort(((ww, Pw) => {
                        let Uw = pw[ww],
                          Fw = pw[Pw];
                        return (void 0 !== Uw ? Uw : 0) - (void 0 !== Fw ? Fw : 0)
                      })),
                      Qw = (Fw.length - 1) / 2;
                    for (let ww = Math.floor(Qw), Dw = Math.ceil(Qw); ww <= Dw; ++ww) {
                      let Dw = Fw[ww];
                      if (void 0 === Dw) continue;
                      let ew = pw[Dw];
                      if (void 0 !== ew && jw[Pw] === Pw && ow < ew && pw[Dw] !== Lw && !oU(Uw, Pw, Dw)) {
                        let ww = uw[Dw];
                        void 0 !== ww && (jw[Dw] = Pw, jw[Pw] = uw[Pw] = ww, ow = ew, Kw && (ow = -1, Lw = null != (tw = pw[Dw]) ? tw : -1, Kw = !1))
                      }
                    }
                  }
                }))
              })), {
                root: uw,
                align: jw
              }
            }(ww, Uw, Dw, (Pw => ("u" === jw ? ww.predecessors(Pw) : ww.successors(Pw)) || []), Pw),
            ow = LU(ww, Uw, pw.root, pw.align, "r" === Fw);
          "r" === Fw && (ow = FP(ow, (ww => -ww))), uw[jw + Fw] = ow
        }))
      }));
      let jw = function(ww, Pw) {
        return Object.values(Pw).reduce(((Pw, Uw) => {
          let Fw = Number.NEGATIVE_INFINITY,
            Dw = Number.POSITIVE_INFINITY;
          Object.entries(Uw).forEach((Pw => {
            let [Uw, uw] = Pw, jw = function(ww, Pw) {
              return ww.node(Pw).width
            }(ww, Uw) / 2;
            Fw = Math.max(uw + jw, Fw), Dw = Math.min(uw - jw, Dw)
          }));
          let uw = Fw - Dw;
          return uw < Pw[0] && (Pw = [uw, Uw]), Pw
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ww, uw);
      return function(ww, Pw) {
          let Uw = Object.values(Pw),
            Fw = rw(Math.min, Uw),
            Dw = rw(Math.max, Uw);
          ["u", "d"].forEach((Uw => {
            ["l", "r"].forEach((uw => {
              let jw = Uw + uw,
                pw = ww[jw];
              if (!pw || pw === Pw) return;
              let ow = Object.values(pw),
                Lw = Fw - rw(Math.min, ow);
              "l" !== uw && (Lw = Dw - rw(Math.max, ow)), Lw && (ww[jw] = FP(pw, (ww => ww + Lw)))
            }))
          }))
        }(uw, jw),
        function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Uw = ww.ul;
          return Uw ? FP(Uw, ((Uw, Fw) => {
            var Dw, uw;
            if (Pw) {
              let Uw = Pw.toLowerCase(),
                Dw = ww[Uw];
              if (Dw && void 0 !== Dw[Fw]) return Dw[Fw]
            }
            let jw = Object.values(ww).map((ww => {
              let Pw = ww[Fw];
              return void 0 !== Pw ? Pw : 0
            })).sort(((ww, Pw) => ww - Pw));
            return ((null != (Dw = jw[1]) ? Dw : 0) + (null != (uw = jw[2]) ? uw : 0)) / 2
          })) : {}
        }(uw, ww.graph().align)
    }

    function tU(ww, Pw, Uw) {
      var Fw;
      if (!Uw) return !1;
      let Dw = null == (Fw = Pw.node(ww)) ? void 0 : Fw.edgeObj;
      if (!Dw || Pw.node(ww).edgeLabel.reversed) return !1;
      let uw = Uw.indexOf(null == Dw ? void 0 : Dw.v),
        jw = Uw.indexOf(null == Dw ? void 0 : Dw.w);
      return -1 !== uw && -1 !== jw && uw === (jw + 1) % Uw.length || uw === (jw - 1) % Uw.length
    }

    function eU(ww, Pw) {
      (function(ww) {
        let Pw = Tw(ww),
          Uw = ww.graph(),
          Fw = Uw.ranksep,
          Dw = Uw.rankalign,
          uw = 0;
        Pw.forEach((Pw => {
          let Uw = Pw.reduce(((Pw, Uw) => {
            var Fw;
            let Dw = null != (Fw = ww.node(Uw).height) ? Fw : 0;
            return Pw > Dw ? Pw : Dw
          }), 0);
          Pw.forEach((Pw => {
            let Fw = ww.node(Pw);
            Fw.y = "top" === Dw ? uw + Fw.height / 2 : "bottom" === Dw ? uw + Uw - Fw.height / 2 : uw + Uw / 2
          })), uw += Uw + Fw
        }))
      })(ww = Rw(ww)), Object.entries(KU(ww, Pw)).forEach((Pw => {
        let [Uw, Fw] = Pw;
        return ww.node(Uw).x = Fw
      }))
    }
    var QU = new WeakMap;

    function hU(ww) {
      return ZU(ww, Nw, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ww
    }

    function EU(ww, Pw, Uw) {
      let Fw = Pw;
      for (; void 0 !== Fw;) {
        let Pw = ww.parent(Fw);
        if (Pw === Uw) return Fw;
        Fw = Pw
      }
    }

    function ZU(ww, Pw, Uw) {
      var Fw;
      let Dw = ww.nodes().filter((Pw => ww.children(Pw).length)),
        uw = {};
      Dw.forEach((Fw => {
        let Dw = ww.node(Fw);
        if (Dw && Dw.rankdir) {
          let jw = new Cw({
            multigraph: !0,
            compound: !0
          });
          jw.setGraph({
            rankdir: Dw.rankdir
          });
          let pw = ww.children(Fw);
          pw.forEach((Pw => {
            let Uw = {
              ...ww.node(Pw)
            };
            jw.setNode(Pw, Uw);
            let Dw = ww.parent(Pw);
            Dw && Dw !== Fw && pw.includes(Dw) && jw.setParent(Pw, Dw)
          }));
          let ow = new Set;
          ww.edges().forEach((Pw => {
            let Uw = EU(ww, Pw.v, Fw),
              Dw = EU(ww, Pw.w, Fw);
            if (Uw && Dw && Uw !== Dw) {
              let Fw = `${Uw}\0${Dw}`;
              ow.has(Fw) || (ow.add(Fw), jw.setEdge(Uw, Dw, {
                ...ww.edge(Pw)
              }))
            }
          })), ZU(jw, Pw, Uw);
          let Lw = MU(jw);
          gU(Lw, Pw, Uw, null), WU(jw, Lw);
          let Kw = 1 / 0,
            tw = 1 / 0,
            ew = -1 / 0,
            Qw = -1 / 0;
          jw.nodes().forEach((ww => {
            if (ww === Fw) return;
            let Pw = jw.node(ww);
            Pw && "number" == typeof Pw.x && "number" == typeof Pw.y && "number" == typeof Pw.width && "number" == typeof Pw.height && (Kw = Math.min(Kw, Pw.x - Pw.width / 2), ew = Math.max(ew, Pw.x + Pw.width / 2), tw = Math.min(tw, Pw.y - Pw.height / 2), Qw = Math.max(Qw, Pw.y + Pw.height / 2))
          })), (!isFinite(Kw) || !isFinite(tw) || !isFinite(ew) || !isFinite(Qw)) && (Kw = tw = 0, ew = Qw = 0);
          let hw = ew - Kw,
            Ew = Qw - tw;
          uw[Fw] = {
            minX: Kw,
            xD: tw,
            maxX: ew,
            GD: Qw,
            width: hw,
            height: Ew,
            offsetX: Kw,
            offsetY: tw
          }, Dw._dagreClusterSubgraph = jw
        }
      }));
      let jw = [],
        pw = new Map;
      Dw.forEach((Pw => {
        let Uw = ww.node(Pw);
        Uw && Uw.rankdir && uw[Pw] && pw.set(Pw, (ww.children(Pw) || []).filter((ww => ww !== Pw)))
      }));
      let ow = new Set([...pw.values()].flat()),
        Lw = new Map;
      pw.forEach(((Pw, Uw) => {
        ow.has(Uw) || Lw.set(Uw, (Pw => {
          let Uw = [],
            Fw = (ww.children(Pw) || []).filter((ww => ww !== Pw));
          for (; Fw.length > 0;) {
            let Pw = Fw.shift();
            Uw.push(Pw), (ww.children(Pw) || []).filter((ww => ww !== Pw)).forEach((ww => Fw.push(ww)))
          }
          return Uw
        })(Uw))
      }));
      let Kw = new Set([...Lw.values()].flat()),
        tw = ww => {
          for (let [Pw, Uw] of Lw)
            if (Uw.includes(ww)) return Pw;
          return ww
        },
        ew = [];
      ww.edges().forEach((Pw => {
        (Kw.has(Pw.v) || Kw.has(Pw.w)) && ew.push({
          edge: Pw,
          label: ww.edge(Pw)
        })
      }));
      let Qw = new Map;
      Kw.forEach((Pw => {
        let Uw = ww.parent(Pw);
        Qw.set(Pw, "string" == typeof Uw ? Uw : void 0)
      })), Lw.forEach(((Pw, Uw) => {
        let Fw = ww.node(Uw),
          Dw = [];
        Pw.forEach((Pw => {
          let Uw = ww.node(Pw);
          Uw && (Dw.push({
            id: Pw,
            node: Uw,
            parent: Qw.get(Pw)
          }), ww.removeNode(Pw))
        }));
        let pw = ew.filter((ww => {
            let {
              edge: Uw
            } = ww;
            return Pw.includes(Uw.v) || Pw.includes(Uw.w)
          })),
          ow = uw[Uw];
        Fw && (jw.push({
          clusterId: Uw,
          subgraph: Fw._dagreClusterSubgraph,
          bounds: ow,
          children: Pw,
          removedNodes: Dw,
          removedEdges: pw
        }), Fw.width = ow.width, Fw.height = ow.height)
      }));
      let hw = new Set;
      ew.forEach((Pw => {
        let {
          edge: Uw,
          label: Fw
        } = Pw, Dw = tw(Uw.v), uw = tw(Uw.w);
        if (Dw !== uw && ww.hasNode(Dw) && ww.hasNode(uw)) {
          let Pw = `${Dw}\0${uw}`;
          hw.has(Pw) || (hw.add(Pw), ww.setEdge(Dw, uw, {
            ...Fw,
            width: 0,
            height: 0
          }))
        }
      }));
      let Ew = MU(ww),
        Zw = gU(Ew, Pw, Uw, null != (Fw = QU.get(ww)) ? Fw : null);
      QU.set(ww, Zw), WU(ww, Ew), hw.forEach((Pw => {
        let Uw = Pw.indexOf("\0"),
          Fw = Pw.slice(0, Uw),
          Dw = Pw.slice(Uw + 1);
        ww.hasEdge(Fw, Dw) && ww.removeEdge(Fw, Dw)
      })), jw.forEach((Pw => {
        let {
          clusterId: Uw,
          subgraph: Fw,
          bounds: Dw,
          removedNodes: uw,
          removedEdges: jw
        } = Pw;
        var pw, ow;
        let Lw = ww.node(Uw),
          Kw = null != (pw = null == Lw ? void 0 : Lw.x) ? pw : 0,
          tw = null != (ow = null == Lw ? void 0 : Lw.y) ? ow : 0,
          ew = (Dw.minX + Dw.maxX) / 2,
          Qw = (Dw.xD + Dw.GD) / 2;
        uw.forEach((Pw => {
          let {
            id: Uw,
            node: Fw,
            parent: Dw
          } = Pw;
          ww.setNode(Uw, Fw), void 0 !== Dw && ww.setParent(Uw, Dw)
        })), jw.forEach((Pw => {
          let {
            edge: Uw,
            label: Fw
          } = Pw;
          ww.setEdge(Uw, Fw)
        })), Fw.nodes().forEach((Pw => {
          if (Pw === Uw) return;
          let Dw = Fw.node(Pw),
            uw = ww.node(Pw);
          uw && Dw && "number" == typeof Dw.x && "number" == typeof Dw.y && (uw.x = Kw + (Dw.x - ew), uw.y = tw + (Dw.y - Qw))
        })), delete Lw._dagreClusterSubgraph
      })), Dw.forEach((Pw => {
        var Uw, Fw;
        let Dw = ww.node(Pw),
          jw = uw[Pw];
        if (Dw && Dw.rankdir && Dw._dagreClusterSubgraph && jw) {
          let uw = Dw._dagreClusterSubgraph,
            pw = null != (Uw = Dw.x) ? Uw : 0,
            ow = null != (Fw = Dw.y) ? Fw : 0,
            Lw = (jw.minX + jw.maxX) / 2,
            Kw = (jw.xD + jw.GD) / 2;
          uw.nodes().forEach((Uw => {
            if (Uw === Pw) return;
            let Fw = uw.node(Uw),
              Dw = ww.node(Uw);
            if (Dw && Fw && "number" == typeof Fw.x && "number" == typeof Fw.y) {
              let ww = Fw.x - Lw,
                Pw = Fw.y - Kw;
              Dw.x = pw + ww, Dw.y = ow + Pw
            }
          })), delete Dw._dagreClusterSubgraph
        }
      }))
    }

    function gU(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Dw, uw;
      let jw = !1 !== (null == Uw ? void 0 : Uw.useDynamic),
        pw = jw && null != (Dw = null == Fw ? void 0 : Fw.graph) ? Dw : null,
        ow = jw && null != (uw = null == Fw ? void 0 : Fw.rawNodes) ? uw : null;
      Pw("    makeSpaceForEdgeLabels", (() => function(ww) {
        let Pw = ww.graph();
        Pw.ranksep /= 2, ww.edges().forEach((Uw => {
          var Fw;
          let Dw = ww.edge(Uw);
          Dw.minlen *= 2, "c" !== (null != (Fw = Dw.labelpos) ? Fw : "r").toLowerCase() && ("TB" === Pw.rankdir || "BT" === Pw.rankdir ? Dw.width += Dw.labeloffset : Dw.height += Dw.labeloffset)
        }))
      }(ww))), Pw("    removeSelfEdges", (() => function(ww) {
        ww.edges().forEach((Pw => {
          if (Pw.v === Pw.w) {
            let Uw = ww.node(Pw.v);
            Uw.selfEdges || (Uw.selfEdges = []), Uw.selfEdges.push({
              e: Pw,
              label: ww.edge(Pw)
            }), ww.removeEdge(Pw)
          }
        }))
      }(ww))), Pw("    acyclic", (() => hP(ww, pw))), Pw("    nestingGraph.run", (() => vP(ww))), Pw("    rank", (() => iP(Rw(ww)))), Pw("    injectEdgeLabelProxies", (() => function(ww) {
        ww.edges().forEach((Pw => {
          let Uw = ww.edge(Pw);
          if (Uw.width && Uw.height) {
            let Uw = ww.node(Pw.v),
              Fw = {
                rank: (ww.node(Pw.w).rank - Uw.rank) / 2 + Uw.rank,
                e: Pw
              };
            yw(ww, "edge-proxy", Fw, "_ep")
          }
        }))
      }(ww))), Pw("    removeEmptyRanks", (() => function(ww) {
        let Pw = ww.nodes().map((Pw => ww.node(Pw).rank)).filter((ww => void 0 !== ww)),
          Uw = rw(Math.min, Pw),
          Fw = [];
        ww.nodes().forEach((Pw => {
          let Dw = ww.node(Pw).rank - Uw;
          Fw[Dw] || (Fw[Dw] = []), Fw[Dw].push(Pw)
        }));
        let Dw = 0,
          uw = ww.graph().nodeRankFactor;
        Array.from(Fw).forEach(((Pw, Uw) => {
          void 0 === Pw && Uw % uw !== 0 ? --Dw : void 0 !== Pw && Dw && Pw.forEach((Pw => ww.node(Pw).rank += Dw))
        }))
      }(ww))), Pw("    nestingGraph.cleanup", (() => function(ww) {
        let Pw = ww.graph();
        ww.removeNode(Pw.nestingRoot), delete Pw.nestingRoot, ww.edges().forEach((Pw => {
          ww.edge(Pw).nestingEdge && ww.removeEdge(Pw)
        }))
      }(ww))), Pw("    normalizeRanks", (() => function(ww) {
        let Pw = ww.nodes().map((Pw => {
            let Uw = ww.node(Pw).rank;
            return void 0 === Uw ? Number.MAX_VALUE : Uw
          })),
          Uw = rw(Math.min, Pw);
        ww.nodes().forEach((Pw => {
          let Fw = ww.node(Pw);
          Object.hasOwn(Fw, "rank") && (Fw.rank -= Uw)
        }))
      }(ww))), Pw("    assignRankMinMax", (() => function(ww) {
        let Pw = 0;
        ww.nodes().forEach((Uw => {
          let Fw = ww.node(Uw);
          Fw.borderTop && (Fw.minRank = ww.node(Fw.borderTop).rank, Fw.maxRank = ww.node(Fw.borderBottom).rank, Pw = Math.max(Pw, Fw.maxRank))
        })), ww.graph().maxRank = Pw
      }(ww))), Pw("    removeEdgeLabelProxies", (() => function(ww) {
        ww.nodes().forEach((Pw => {
          let Uw = ww.node(Pw);
          if ("edge-proxy" === Uw.dummy) {
            let Fw = Uw;
            ww.edge(Fw.e).labelRank = Uw.rank, ww.removeNode(Pw)
          }
        }))
      }(ww))), Pw("    normalize.run", (() => EP(ww))), Pw("    parentDummyChains", (() => GP(ww))), Pw("    addBorderSegments", (() => yP(ww))), Pw("    order", (() => FU(ww, Uw, ow))), Pw("    insertSelfEdges", (() => function(ww) {
        Tw(ww).forEach((Pw => {
          let Uw = 0;
          Pw.forEach(((Pw, Fw) => {
            let Dw = ww.node(Pw);
            "number" != typeof Dw.rank && (Dw.rank = 0), Dw.order = Fw + Uw, (Dw.selfEdges || []).forEach((Pw => {
              yw(ww, "selfedge", {
                width: Pw.label.width,
                height: Pw.label.height,
                rank: Dw.rank,
                order: Fw + ++Uw,
                e: Pw.e,
                edgeLabel: Pw.label
              }, "_se"), (!Array.isArray(Pw.label.points) || 7 !== Pw.label.points.length) && (Pw.label.points = [{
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
            })), delete Dw.selfEdges
          }))
        }))
      }(ww))), Pw("    adjustCoordinateSystem", (() => function(ww) {
        var Pw;
        let Uw = null == (Pw = ww.graph().rankdir) ? void 0 : Pw.toLowerCase();
        ("lr" === Uw || "rl" === Uw) && cP(ww)
      }(ww))), Pw("    position", (() => eU(ww, Uw.corePath))), Pw("    positionSelfEdges", (() => function(ww) {
        ww.nodes().forEach((Pw => {
          let Uw = ww.node(Pw),
            Fw = ww => "number" == typeof ww && isFinite(ww);
          if ("selfedge" === Uw.dummy) {
            let Dw = Uw,
              uw = ww.node(Dw.e.v),
              jw = Fw(null == uw ? void 0 : uw.x) ? uw.x : 0,
              pw = Fw(null == uw ? void 0 : uw.y) ? uw.y : 0,
              ow = Fw(null == uw ? void 0 : uw.width) ? uw.width : 0,
              Lw = Fw(null == uw ? void 0 : uw.height) ? uw.height : 0,
              Kw = Fw(Uw.x) ? Uw.x : jw,
              tw = Fw(Uw.y) ? Uw.y : pw,
              ew = ow / 2,
              Qw = Lw / 2;
            Dw.edgeLabel.points = [{
              x: Kw + ew,
              y: tw - Qw
            }, {
              x: Kw + ew,
              y: tw - Qw
            }, {
              x: Kw,
              y: tw
            }, {
              x: Kw - ew,
              y: tw + Qw
            }, {
              x: Kw - ew,
              y: tw + Qw
            }, {
              x: Kw,
              y: tw
            }, {
              x: Kw,
              y: tw
            }], Dw.edgeLabel.x = Kw, Dw.edgeLabel.y = tw, ww.setEdge(Dw.e, Dw.edgeLabel), ww.removeNode(Pw)
          } else Uw && Array.isArray(Uw.selfEdges) && Uw.selfEdges.forEach((ww => {
            if (!Array.isArray(ww.label.points) || 7 !== ww.label.points.length) {
              let Pw = Fw(Uw.x) ? Uw.x : 0,
                Dw = Fw(Uw.y) ? Uw.y : 0,
                uw = (Fw(Uw.width) ? Uw.width : 0) / 2,
                jw = (Fw(Uw.height) ? Uw.height : 0) / 2;
              ww.label.points = [{
                x: Pw + uw,
                y: Dw - jw
              }, {
                x: Pw + uw,
                y: Dw - jw
              }, {
                x: Pw,
                y: Dw
              }, {
                x: Pw - uw,
                y: Dw + jw
              }, {
                x: Pw - uw,
                y: Dw + jw
              }, {
                x: Pw,
                y: Dw
              }, {
                x: Pw,
                y: Dw
              }]
            }
          }))
        }))
      }(ww)));
      let Lw = JSON.parse(JSON.stringify(ww._nodes));
      return Pw("    removeBorderNodes", (() => function(ww) {
        ww.nodes().forEach((Pw => {
          if (ww.children(Pw).length) {
            let Uw = ww.node(Pw),
              Fw = ww.node(Uw.borderTop),
              Dw = ww.node(Uw.borderBottom),
              uw = ww.node(Uw.borderLeft[Uw.borderLeft.length - 1]),
              jw = ww.node(Uw.borderRight[Uw.borderRight.length - 1]);
            Uw.width = Math.abs(jw.x - uw.x), Uw.height = Math.abs(Dw.y - Fw.y), Uw.x = uw.x + Uw.width / 2, Uw.y = Fw.y + Uw.height / 2
          }
        })), ww.nodes().forEach((Pw => {
          "border" === ww.node(Pw).dummy && ww.removeNode(Pw)
        }))
      }(ww))), Pw("    normalize.undo", (() => function(ww) {
        ww.graph().dummyChains.forEach((Pw => {
          let Uw, Fw = ww.node(Pw),
            Dw = Fw.edgeLabel;
          for (ww.setEdge(Fw.edgeObj, Dw); Fw.dummy;) Uw = ww.successors(Pw)[0], ww.removeNode(Pw), Dw.points.push({
            x: Fw.x,
            y: Fw.y
          }), "edge-label" === Fw.dummy && (Dw.x = Fw.x, Dw.y = Fw.y, Dw.width = Fw.width, Dw.height = Fw.height), Pw = Uw, Fw = ww.node(Pw)
        }))
      }(ww))), Pw("    fixupEdgeLabelCoords", (() => function(ww) {
        ww.edges().forEach((Pw => {
          let Uw = ww.edge(Pw);
          if (Object.hasOwn(Uw, "x")) switch (("l" === Uw.labelpos || "r" === Uw.labelpos) && (Uw.width -= Uw.labeloffset), Uw.labelpos) {
            case "l":
              Uw.x -= Uw.width / 2 + Uw.labeloffset;
              break;
            case "r":
              Uw.x += Uw.width / 2 + Uw.labeloffset
          }
        }))
      }(ww))), Pw("    undoCoordinateSystem", (() => OP(ww))), Pw("    translateGraph", (() => function(ww) {
        let Pw = Number.POSITIVE_INFINITY,
          Uw = 0,
          Fw = Number.POSITIVE_INFINITY,
          Dw = 0,
          uw = ww.graph(),
          jw = uw.marginx || 0,
          pw = uw.marginy || 0;

        function ow(ww) {
          let uw = ww.x,
            jw = ww.y,
            pw = ww.width,
            ow = ww.height;
          Pw = Math.min(Pw, uw - pw / 2), Uw = Math.max(Uw, uw + pw / 2), Fw = Math.min(Fw, jw - ow / 2), Dw = Math.max(Dw, jw + ow / 2)
        }
        ww.nodes().forEach((Pw => ow(ww.node(Pw)))), ww.edges().forEach((Pw => {
          let Uw = ww.edge(Pw);
          Object.hasOwn(Uw, "x") && ow(Uw)
        })), Pw -= jw, Fw -= pw, ww.nodes().forEach((Uw => {
          let Dw = ww.node(Uw);
          Dw.x -= Pw, Dw.y -= Fw
        })), ww.edges().forEach((Uw => {
          let Dw = ww.edge(Uw);
          Dw.points.forEach((ww => {
            ww.x -= Pw, ww.y -= Fw
          })), Object.hasOwn(Dw, "x") && (Dw.x -= Pw), Object.hasOwn(Dw, "y") && (Dw.y -= Fw)
        })), uw.width = Uw - Pw + jw, uw.height = Dw - Fw + pw
      }(ww))), Pw("    assignNodeIntersects", (() => function(ww) {
        ww.edges().forEach((Pw => {
          if (Pw.v === Pw.w) return;
          let Uw, Fw, Dw = ww.edge(Pw),
            uw = ww.node(Pw.v),
            jw = ww.node(Pw.w);
          Dw.points ? (Uw = Dw.points[0], Fw = Dw.points[Dw.points.length - 1]) : (Dw.points = [], Uw = jw, Fw = uw), Dw.points.unshift(Ow(uw, Uw)), Dw.points.push(Ow(jw, Fw))
        }))
      }(ww))), Pw("    reversePoints", (() => function(ww) {
        ww.edges().forEach((Pw => {
          let Uw = ww.edge(Pw);
          Uw.reversed && Uw.points.reverse()
        }))
      }(ww))), Pw("    acyclic.undo", (() => function(ww) {
        ww.edges().forEach((Pw => {
          let Uw = ww.edge(Pw);
          if (Uw.reversed) {
            ww.removeEdge(Pw);
            let Fw = Uw.forwardName;
            delete Uw.reversed, delete Uw.forwardName, ww.setEdge(Pw.w, Pw.v, Uw, Fw)
          }
        }))
      }(ww))), {
        graph: ww,
        rawNodes: Lw
      }
    }

    function WU(ww, Pw) {
      ww.nodes().forEach((Uw => {
        let Fw = ww.node(Uw),
          Dw = Pw.node(Uw);
        Fw && (Fw.x = Dw.x, Fw.y = Dw.y, Fw.order = Dw.order, Fw.rank = Dw.rank, Pw.children(Uw).length && (Fw.width = Dw.width, Fw.height = Dw.height))
      })), ww.edges().forEach((Uw => {
        let Fw = ww.edge(Uw),
          Dw = Pw.edge(Uw);
        Fw.points = Dw.points, Object.hasOwn(Dw, "x") && (Fw.x = Dw.x, Fw.y = Dw.y)
      })), ww.graph().width = Pw.graph().width, ww.graph().height = Pw.graph().height
    }
    var nU = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      sU = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      aU = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      AU = ["width", "height", "rank"],
      lU = {
        width: 0,
        height: 0
      },
      dU = ["minlen", "weight", "width", "height", "labeloffset"],
      HU = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      qU = ["labelpos"];

    function MU(ww) {
      let Pw = new Cw({
          multigraph: !0,
          compound: !0
        }),
        Uw = fU(ww.graph());
      return Pw.setGraph(Object.assign({}, sU, mU(Uw, nU), UP(Uw, aU))), ww.nodes().forEach((Uw => {
        let Fw = mU(fU(ww.node(Uw)), AU);
        Object.keys(lU).forEach((ww => {
          void 0 === Fw[ww] && (Fw[ww] = lU[ww])
        })), Pw.setNode(Uw, Fw);
        let Dw = ww.parent(Uw);
        void 0 !== Dw && Pw.setParent(Uw, Dw)
      })), ww.edges().forEach((Uw => {
        let Fw = fU(ww.edge(Uw));
        Pw.setEdge(Uw, Object.assign({}, HU, mU(Fw, dU), UP(Fw, qU)))
      })), Pw
    }

    function mU(ww, Pw) {
      return FP(UP(ww, Pw), Number)
    }

    function fU(ww) {
      let Pw = {};
      return ww && Object.entries(ww).forEach((ww => {
        let [Uw, Fw] = ww;
        "string" == typeof Uw && (Uw = Uw.toLowerCase()), Pw[Uw] = Fw
      })), Pw
    }

    function BU(ww) {
      let Pw = Tw(ww),
        Uw = new Cw({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ww.nodes().forEach((Pw => {
        Uw.setNode(Pw, {
          label: Pw
        }), Uw.setParent(Pw, "layer" + ww.node(Pw).rank)
      })), ww.edges().forEach((ww => Uw.setEdge(ww.v, ww.w, {}, ww.name))), Pw.forEach(((ww, Pw) => {
        let Fw = "layer" + Pw;
        Uw.setNode(Fw, {
          rank: "same"
        }), ww.reduce(((ww, Pw) => (Uw.setEdge(ww, Pw, {
          style: "invis"
        }), Pw)))
      })), Uw
    }
    var zU = {
        time: Xw,
        notime: Nw
      },
      YU = {
        graphlib: uw,
        version: jP,
        layout: hU,
        debug: BU,
        util: {
          time: Xw,
          notime: Nw
        }
      }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);