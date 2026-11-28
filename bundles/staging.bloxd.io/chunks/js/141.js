/*! For license information please see 2ftl9.141.a1535e33.chunk.js.LICENSE.txt */
export const id = 141;
export const ids = [141];
export const modules = {
  7372: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Graph: () => Pt,
      debug: () => Hb,
      default: () => sb,
      graphlib: () => Kt,
      layout: () => Ib,
      util: () => cb,
      version: () => Wj
    });
    var dt = Object.defineProperty,
      qt = (tt, jt, bt) => ((tt, jt, bt) => jt in tt ? dt(tt, jt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bt
      }) : tt[jt] = bt)(tt, "symbol" != typeof jt ? jt + "" : jt, bt),
      Kt = {};
    ((tt, jt) => {
      for (var bt in jt) dt(tt, bt, {
        get: jt[bt],
        enumerable: !0
      })
    })(Kt, {
      Graph: () => Pt,
      alg: () => rt
    });
    var Wt = Object.defineProperty,
      Dt = (tt, jt) => {
        for (var bt in jt) Wt(tt, bt, {
          get: jt[bt],
          enumerable: !0
        })
      },
      Qt = class {
        constructor(tt) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, tt && (this._isDirected = !("directed" in tt) || tt.directed, this._isMultigraph = "multigraph" in tt && tt.multigraph, this._isCompound = "compound" in tt && tt.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(tt) {
          return this._label = tt, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(tt) {
          return this._defaultNodeLabelFn = "function" != typeof tt ? () => tt : tt, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((tt => 0 === Object.keys(this._in[tt]).length))
        }
        sinks() {
          return this.nodes().filter((tt => 0 === Object.keys(this._out[tt]).length))
        }
        setNodes(tt, jt) {
          return tt.forEach((tt => {
            void 0 !== jt ? this.setNode(tt, jt) : this.setNode(tt)
          })), this
        }
        setNode(tt, jt) {
          return tt in this._nodes ? (arguments.length > 1 && (this._nodes[tt] = jt), this) : (this._nodes[tt] = arguments.length > 1 ? jt : this._defaultNodeLabelFn(tt), this._isCompound && (this._parent[tt] = "\0", this._children[tt] = {}, this._children["\0"][tt] = !0), this._in[tt] = {}, this._preds[tt] = {}, this._out[tt] = {}, this._sucs[tt] = {}, ++this._nodeCount, this)
        }
        node(tt) {
          return this._nodes[tt]
        }
        hasNode(tt) {
          return tt in this._nodes
        }
        removeNode(tt) {
          if (tt in this._nodes) {
            let jt = tt => this.removeEdge(this._edgeObjs[tt]);
            delete this._nodes[tt], this._isCompound && (this._removeFromParentsChildList(tt), delete this._parent[tt], this.children(tt).forEach((tt => {
              this.setParent(tt)
            })), delete this._children[tt]), Object.keys(this._in[tt]).forEach(jt), delete this._in[tt], delete this._preds[tt], Object.keys(this._out[tt]).forEach(jt), delete this._out[tt], delete this._sucs[tt], --this._nodeCount
          }
          return this
        }
        setParent(tt, jt) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === jt) jt = "\0";
          else {
            for (let bt = jt += ""; void 0 !== bt; bt = this.parent(bt))
              if (bt === tt) throw new Error("Setting " + jt + " as parent of " + tt + " would create a cycle");
            this.setNode(jt)
          }
          return this.setNode(tt), this._removeFromParentsChildList(tt), this._parent[tt] = jt, this._children[jt][tt] = !0, this
        }
        parent(tt) {
          if (this._isCompound) {
            let jt = this._parent[tt];
            if ("\0" !== jt) return jt
          }
        }
        children() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let jt = this._children[tt];
            if (jt) return Object.keys(jt)
          } else {
            if ("\0" === tt) return this.nodes();
            if (this.hasNode(tt)) return []
          }
          return []
        }
        predecessors(tt) {
          let jt = this._preds[tt];
          if (jt) return Object.keys(jt)
        }
        successors(tt) {
          let jt = this._sucs[tt];
          if (jt) return Object.keys(jt)
        }
        neighbors(tt) {
          let jt = this.predecessors(tt);
          if (jt) {
            let bt = new Set(jt),
              dt = this.successors(tt);
            if (dt)
              for (let tt of dt) bt.add(tt);
            return Array.from(bt.values())
          }
        }
        isLeaf(tt) {
          var jt;
          let bt;
          return bt = this.isDirected() ? this.successors(tt) : this.neighbors(tt), 0 === (null != (jt = null == bt ? void 0 : bt.length) ? jt : 0)
        }
        filterNodes(tt) {
          let jt = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          jt.setGraph(this.graph()), Object.entries(this._nodes).forEach((bt => {
            let [dt, qt] = bt;
            tt(dt) && jt.setNode(dt, qt)
          })), Object.values(this._edgeObjs).forEach((tt => {
            jt.hasNode(tt.v) && jt.hasNode(tt.w) && jt.setEdge(tt, this.edge(tt))
          }));
          let bt = {},
            dt = tt => {
              let qt = this.parent(tt);
              return !qt || jt.hasNode(qt) ? (bt[tt] = qt, qt) : qt in bt ? bt[qt] : dt(qt)
            };
          return this._isCompound && jt.nodes().forEach((tt => jt.setParent(tt, dt(tt)))), jt
        }
        setDefaultEdgeLabel(tt) {
          return this._defaultEdgeLabelFn = "function" != typeof tt ? () => tt : tt, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(tt, jt) {
          return tt.reduce(((tt, bt) => (void 0 !== jt ? this.setEdge(tt, bt, jt) : this.setEdge(tt, bt), bt))), this
        }
        setEdge(tt, jt, bt, dt) {
          let qt, Kt, Wt, Dt, Qt = !1;
          "object" == typeof tt && null !== tt && "v" in tt ? (qt = tt.v, Kt = tt.w, Wt = tt.name, 2 === arguments.length && (Dt = jt, Qt = !0)) : (qt = tt, Kt = jt, Wt = dt, arguments.length > 2 && (Dt = bt, Qt = !0)), qt = "" + qt, Kt = "" + Kt, void 0 !== Wt && (Wt = "" + Wt);
          let Jt = Vt(this._isDirected, qt, Kt, Wt);
          if (Jt in this._edgeLabels) return Qt && (this._edgeLabels[Jt] = Dt), this;
          if (void 0 !== Wt && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(qt), this.setNode(Kt), this._edgeLabels[Jt] = Qt ? Dt : this._defaultEdgeLabelFn(qt, Kt, Wt);
          let pt = function(tt, jt, bt, dt) {
            let qt = "" + jt,
              Kt = "" + bt;
            if (!tt && qt > Kt) {
              let tt = qt;
              qt = Kt, Kt = tt
            }
            let Wt = {
              v: qt,
              w: Kt
            };
            return dt && (Wt.name = dt), Wt
          }(this._isDirected, qt, Kt, Wt);
          return qt = pt.v, Kt = pt.w, Object.freeze(pt), this._edgeObjs[Jt] = pt, Ct(this._preds[Kt], qt), Ct(this._sucs[qt], Kt), this._in[Kt][Jt] = pt, this._out[qt][Jt] = pt, this._edgeCount++, this
        }
        edge(tt, jt, bt) {
          let dt = 1 === arguments.length ? pt(this._isDirected, tt) : Vt(this._isDirected, tt, jt, bt);
          return this._edgeLabels[dt]
        }
        edgeAsObj(tt, jt, bt) {
          let dt = 1 === arguments.length ? this.edge(tt) : this.edge(tt, jt, bt);
          return "object" != typeof dt || null === dt ? {
            label: dt
          } : dt
        }
        hasEdge(tt, jt, bt) {
          return (1 === arguments.length ? pt(this._isDirected, tt) : Vt(this._isDirected, tt, jt, bt)) in this._edgeLabels
        }
        removeEdge(tt, jt, bt) {
          let dt = 1 === arguments.length ? pt(this._isDirected, tt) : Vt(this._isDirected, tt, jt, bt),
            qt = this._edgeObjs[dt];
          if (qt) {
            let tt = qt.v,
              jt = qt.w;
            delete this._edgeLabels[dt], delete this._edgeObjs[dt], Jt(this._preds[jt], tt), Jt(this._sucs[tt], jt), delete this._in[jt][dt], delete this._out[tt][dt], this._edgeCount--
          }
          return this
        }
        inEdges(tt, jt) {
          return this.isDirected() ? this.filterEdges(this._in[tt], tt, jt) : this.nodeEdges(tt, jt)
        }
        outEdges(tt, jt) {
          return this.isDirected() ? this.filterEdges(this._out[tt], tt, jt) : this.nodeEdges(tt, jt)
        }
        nodeEdges(tt, jt) {
          if (tt in this._nodes) return this.filterEdges({
            ...this._in[tt],
            ...this._out[tt]
          }, tt, jt)
        }
        _removeFromParentsChildList(tt) {
          delete this._children[this._parent[tt]][tt]
        }
        filterEdges(tt, jt, bt) {
          if (!tt) return;
          let dt = Object.values(tt);
          return bt ? dt.filter((tt => tt.v === jt && tt.w === bt || tt.v === bt && tt.w === jt)) : dt
        }
      };

    function Ct(tt, jt) {
      tt[jt] ? tt[jt]++ : tt[jt] = 1
    }

    function Jt(tt, jt) {
      void 0 !== tt[jt] && !--tt[jt] && delete tt[jt]
    }

    function Vt(tt, jt, bt, dt) {
      let qt = "" + jt,
        Kt = "" + bt;
      if (!tt && qt > Kt) {
        let tt = qt;
        qt = Kt, Kt = tt
      }
      return qt + "\x01" + Kt + "\x01" + (void 0 === dt ? "\0" : dt)
    }

    function pt(tt, jt) {
      return Vt(tt, jt.v, jt.w, jt.name)
    }

    function It(tt) {
      let jt = {
          options: {
            directed: tt.isDirected(),
            multigraph: tt.isMultigraph(),
            compound: tt.isCompound()
          },
          nodes: Tt(tt),
          edges: nt(tt)
        },
        bt = tt.graph();
      return void 0 !== bt && (jt.value = structuredClone(bt)), jt
    }

    function Tt(tt) {
      return tt.nodes().map((jt => {
        let bt = tt.node(jt),
          dt = tt.parent(jt),
          qt = {
            v: jt
          };
        return void 0 !== bt && (qt.value = bt), void 0 !== dt && (qt.parent = dt), qt
      }))
    }

    function nt(tt) {
      return tt.edges().map((jt => {
        let bt = tt.edge(jt),
          dt = {
            v: jt.v,
            w: jt.w
          };
        return void 0 !== jt.name && (dt.name = jt.name), void 0 !== bt && (dt.value = bt), dt
      }))
    }

    function ot(tt) {
      let jt = new Qt(tt.options);
      return void 0 !== tt.value && jt.setGraph(tt.value), tt.nodes.forEach((tt => {
        jt.setNode(tt.v, tt.value), tt.parent && jt.setParent(tt.v, tt.parent)
      })), tt.edges.forEach((tt => {
        jt.setEdge({
          v: tt.v,
          w: tt.w,
          name: tt.name
        }, tt.value)
      })), jt
    }
    Dt({}, {
      read: () => ot,
      write: () => It
    });
    var rt = {};
    Dt(rt, {
      CycleException: () => Ht,
      bellmanFord: () => Rt,
      components: () => zt,
      dijkstra: () => Yt,
      dijkstraAll: () => Nt,
      findCycles: () => Ot,
      floydWarshall: () => Mt,
      isAcyclic: () => st,
      postorder: () => Gt,
      preorder: () => xt,
      prim: () => ht,
      shortestPaths: () => Zt,
      tarjan: () => vt,
      topsort: () => ct
    });
    var it = () => 1;

    function Rt(tt, jt, bt, dt) {
      return function(tt, jt, bt, dt) {
        let qt, Kt = {},
          Wt = 0,
          Dt = tt.nodes(),
          Qt = function(tt) {
            let jt = Kt[tt.v],
              dt = Kt[tt.w];
            if (!jt || !dt) return;
            let Wt = bt(tt);
            jt.distance + Wt < dt.distance && (Kt[tt.w] = {
              distance: jt.distance + Wt,
              predecessor: tt.v
            }, qt = !0)
          },
          Ct = function() {
            Dt.forEach((function(tt) {
              dt(tt).forEach((function(jt) {
                let bt = jt.v === tt ? jt.v : jt.w,
                  dt = bt === jt.v ? jt.w : jt.v;
                Qt({
                  v: bt,
                  w: dt
                })
              }))
            }))
          };
        Dt.forEach((function(tt) {
          let bt = tt === jt ? 0 : Number.POSITIVE_INFINITY;
          Kt[tt] = {
            distance: bt,
            predecessor: ""
          }
        }));
        let Jt = Dt.length;
        for (let Vt = 1; Vt < Jt && (qt = !1, Wt++, Ct(), qt); Vt++);
        if (Wt === Jt - 1 && (qt = !1, Ct(), qt)) throw new Error("The graph contains a negative weight cycle");
        return Kt
      }(tt, String(jt), bt || it, dt || function(jt) {
        var bt;
        return null != (bt = tt.outEdges(jt)) ? bt : []
      })
    }

    function zt(tt) {
      let jt, bt = {},
        dt = [];

      function qt(dt) {
        var Kt, Wt;
        dt in bt || (bt[dt] = !0, jt.push(dt), null == (Kt = tt.successors(dt)) || Kt.forEach(qt), null == (Wt = tt.predecessors(dt)) || Wt.forEach(qt))
      }
      return tt.nodes().forEach((function(tt) {
        jt = [], qt(tt), jt.length && dt.push(jt)
      })), dt
    }
    var lt = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((tt => tt.key))
        }
        has(tt) {
          return tt in this._keyIndices
        }
        priority(tt) {
          let jt = this._keyIndices[tt];
          if (void 0 !== jt) return this._arr[jt].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(tt, jt) {
          let bt = this._keyIndices,
            dt = String(tt);
          if (!(dt in bt)) {
            let tt = this._arr,
              qt = tt.length;
            return bt[dt] = qt, tt.push({
              key: dt,
              priority: jt
            }), this._decrease(qt), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let tt = this._arr.pop();
          return delete this._keyIndices[tt.key], this._heapify(0), tt.key
        }
        decrease(tt, jt) {
          let bt = this._keyIndices[tt];
          if (void 0 === bt) throw new Error(`Key not found: ${tt}`);
          let dt = this._arr[bt].priority;
          if (jt > dt) throw new Error(`New priority is greater than current priority. Key: ${tt} Old: ${dt} New: ${jt}`);
          this._arr[bt].priority = jt, this._decrease(bt)
        }
        _heapify(tt) {
          let jt = this._arr,
            bt = 2 * tt,
            dt = bt + 1,
            qt = tt;
          bt < jt.length && (qt = jt[bt].priority < jt[qt].priority ? bt : qt, dt < jt.length && (qt = jt[dt].priority < jt[qt].priority ? dt : qt), qt !== tt && (this._swap(tt, qt), this._heapify(qt)))
        }
        _decrease(tt) {
          let jt, bt = this._arr,
            dt = bt[tt].priority;
          for (; 0 !== tt && (jt = tt >> 1, !(bt[jt].priority < dt));) this._swap(tt, jt), tt = jt
        }
        _swap(tt, jt) {
          let bt = this._arr,
            dt = this._keyIndices,
            qt = bt[tt],
            Kt = bt[jt];
          bt[tt] = Kt, bt[jt] = qt, dt[Kt.key] = tt, dt[qt.key] = jt
        }
      },
      Bt = () => 1;

    function Yt(tt, jt, bt, dt) {
      return function(tt, jt, bt, dt) {
        let qt, Kt, Wt = {},
          Dt = new lt,
          Qt = function(tt) {
            let jt = tt.v !== qt ? tt.v : tt.w,
              dt = Wt[jt];
            if (!dt) return;
            let Qt = bt(tt),
              Ct = Kt.distance + Qt;
            if (Qt < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + tt + " Weight: " + Qt);
            Ct < dt.distance && (dt.distance = Ct, dt.predecessor = qt, Dt.decrease(jt, Ct))
          };
        for (tt.nodes().forEach((function(tt) {
            let bt = tt === jt ? 0 : Number.POSITIVE_INFINITY;
            Wt[tt] = {
              distance: bt,
              predecessor: ""
            }, Dt.add(tt, bt)
          })); Dt.size() > 0;) {
          qt = Dt.removeMin();
          let tt = Wt[qt];
          if (!tt || tt.distance === Number.POSITIVE_INFINITY) break;
          Kt = tt, dt(qt).forEach(Qt)
        }
        return Wt
      }(tt, String(jt), bt || Bt, dt || function(jt) {
        var bt;
        return null != (bt = tt.outEdges(jt)) ? bt : []
      })
    }

    function Nt(tt, jt, bt) {
      return tt.nodes().reduce((function(dt, qt) {
        return dt[qt] = Yt(tt, qt, jt, bt), dt
      }), {})
    }

    function vt(tt) {
      let jt = 0,
        bt = [],
        dt = {},
        qt = [];

      function Kt(Wt) {
        var Dt;
        let Qt = dt[Wt] = {
          onStack: !0,
          lowlink: jt,
          index: jt++
        };
        if (bt.push(Wt), null == (Dt = tt.successors(Wt)) || Dt.forEach((function(tt) {
            if (tt in dt) {
              let jt = dt[tt];
              null != jt && jt.onStack && (Qt.lowlink = Math.min(Qt.lowlink, jt.index))
            } else {
              Kt(tt);
              let jt = dt[tt];
              jt && (Qt.lowlink = Math.min(Qt.lowlink, jt.lowlink))
            }
          })), Qt.lowlink === Qt.index) {
          let tt, jt = [];
          do {
            tt = bt.pop();
            let qt = dt[tt];
            qt && (qt.onStack = !1), jt.push(tt)
          } while (Wt !== tt);
          qt.push(jt)
        }
      }
      return tt.nodes().forEach((function(tt) {
        tt in dt || Kt(tt)
      })), qt
    }

    function Ot(tt) {
      return vt(tt).filter((function(jt) {
        var bt;
        let dt = jt[0];
        return !!dt && (jt.length > 1 || 1 === jt.length && (null != (bt = tt.outEdges(dt, dt)) ? bt : []).length > 0)
      }))
    }
    var St = () => 1;

    function Mt(tt, jt, bt) {
      return function(tt, jt, bt) {
        let dt = {},
          qt = tt.nodes();
        return qt.forEach((function(tt) {
          let Kt = {};
          dt[tt] = Kt, Kt[tt] = {
            distance: 0,
            predecessor: ""
          }, qt.forEach((function(jt) {
            tt !== jt && (Kt[jt] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), bt(tt).forEach((function(bt) {
            let dt = bt.v === tt ? bt.w : bt.v,
              qt = jt(bt);
            Kt[dt] = {
              distance: qt,
              predecessor: tt
            }
          }))
        })), qt.forEach((function(tt) {
          let jt = dt[tt];
          jt && qt.forEach((function(bt) {
            let Kt = dt[bt];
            Kt && qt.forEach((function(bt) {
              let dt = Kt[tt],
                qt = jt[bt],
                Wt = Kt[bt];
              if (dt && qt && Wt) {
                let tt = dt.distance + qt.distance;
                tt < Wt.distance && (Wt.distance = tt, Wt.predecessor = qt.predecessor)
              }
            }))
          }))
        })), dt
      }(tt, jt || St, bt || function(jt) {
        var bt;
        return null != (bt = tt.outEdges(jt)) ? bt : []
      })
    }
    var Ht = class extends Error {
      constructor(tt) {
        super(tt), this.name = "CycleException"
      }
    };

    function ct(tt) {
      let jt = {},
        bt = {},
        dt = [];
      if (tt.sinks().forEach((function qt(Kt) {
          var Wt;
          if (Kt in bt) throw new Ht;
          Kt in jt || (bt[Kt] = !0, jt[Kt] = !0, null == (Wt = tt.predecessors(Kt)) || Wt.forEach(qt), delete bt[Kt], dt.push(Kt))
        })), Object.keys(jt).length !== tt.nodeCount()) throw new Ht;
      return dt
    }

    function st(tt) {
      try {
        ct(tt)
      } catch (jt) {
        if (jt instanceof Ht) return !1;
        throw jt
      }
      return !0
    }

    function mt(tt, jt, bt, dt, qt) {
      Array.isArray(jt) || (jt = [jt]);
      let Kt = jt => {
          var bt;
          return null != (bt = tt.isDirected() ? tt.successors(jt) : tt.neighbors(jt)) ? bt : []
        },
        Wt = {};
      return jt.forEach((function(jt) {
        if (!tt.hasNode(jt)) throw new Error("Graph does not have node: " + jt);
        qt = et(tt, jt, "post" === bt, Wt, Kt, dt, qt)
      })), qt
    }

    function et(tt, jt, bt, dt, qt, Kt, Wt) {
      return jt in dt || (dt[jt] = !0, bt || (Wt = Kt(Wt, jt)), qt(jt).forEach((function(jt) {
        Wt = et(tt, jt, bt, dt, qt, Kt, Wt)
      })), bt && (Wt = Kt(Wt, jt))), Wt
    }

    function Ut(tt, jt, bt) {
      return mt(tt, jt, bt, (function(tt, jt) {
        return tt.push(jt), tt
      }), [])
    }

    function Gt(tt, jt) {
      return Ut(tt, jt, "post")
    }

    function xt(tt, jt) {
      return Ut(tt, jt, "pre")
    }

    function ht(tt, jt) {
      var bt;
      let dt, qt = new Qt,
        Kt = {},
        Wt = new lt;

      function Dt(tt) {
        let bt = tt.v === dt ? tt.w : tt.v,
          qt = Wt.priority(bt);
        if (void 0 !== qt) {
          let Dt = jt(tt);
          Dt < qt && (Kt[bt] = dt, Wt.decrease(bt, Dt))
        }
      }
      if (0 === tt.nodeCount()) return qt;
      tt.nodes().forEach((function(tt) {
        Wt.add(tt, Number.POSITIVE_INFINITY), qt.setNode(tt)
      }));
      let Ct = tt.nodes()[0];
      void 0 !== Ct && Wt.decrease(Ct, 0);
      let Jt = !1;
      for (; Wt.size() > 0;) {
        if (dt = Wt.removeMin(), dt in Kt) qt.setEdge(dt, Kt[dt]);
        else {
          if (Jt) throw new Error("Input graph is not connected: " + tt);
          Jt = !0
        }
        null == (bt = tt.nodeEdges(dt)) || bt.forEach(Dt)
      }
      return qt
    }

    function Zt(tt, jt, bt, dt) {
      return function(tt, jt, bt, dt) {
        if (void 0 === bt) return Yt(tt, jt, bt, dt);
        let qt = !1,
          Kt = tt.nodes();
        for (let Wt = 0; Wt < Kt.length; Wt++) {
          let Dt = Kt[Wt];
          if (void 0 === Dt) continue;
          let Qt = dt(Dt);
          for (let tt = 0; tt < Qt.length; tt++) {
            let jt = Qt[tt];
            if (!jt) continue;
            let dt = jt.v === Dt ? jt.v : jt.w;
            bt({
              v: dt,
              w: dt === jt.v ? jt.w : jt.v
            }) < 0 && (qt = !0)
          }
          if (qt) return Rt(tt, jt, bt, dt)
        }
        return Yt(tt, jt, bt, dt)
      }(tt, jt, bt, null != dt ? dt : jt => {
        var bt;
        return null != (bt = tt.outEdges(jt)) ? bt : []
      })
    }
    var Pt = Qt;

    function ut(tt, jt, bt, dt) {
      let qt = dt;
      for (; tt.hasNode(qt);) qt = tj(dt);
      return bt.dummy = jt, tt.setNode(qt, bt), qt
    }

    function gt(tt) {
      let jt = new Pt({
        multigraph: tt.isMultigraph()
      }).setGraph(tt.graph());
      return tt.nodes().forEach((bt => {
        tt.children(bt).length || jt.setNode(bt, tt.node(bt))
      })), tt.edges().forEach((bt => {
        jt.setEdge(bt, tt.edge(bt))
      })), jt
    }

    function Xt(tt, jt) {
      let bt, dt, qt = tt.x,
        Kt = tt.y,
        Wt = jt.x - qt,
        Dt = jt.y - Kt,
        Qt = tt.width / 2,
        Ct = tt.height / 2;
      if (!Wt && !Dt) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Dt) * Qt > Math.abs(Wt) * Ct ? (Dt < 0 && (Ct = -Ct), bt = Ct * Wt / Dt, dt = Ct) : (Wt < 0 && (Qt = -Qt), bt = Qt, dt = Qt * Dt / Wt), {
        x: qt + bt,
        y: Kt + dt
      }
    }

    function Et(tt) {
      let jt = jj(kt(tt) + 1).map((() => []));
      return tt.nodes().forEach((bt => {
        let dt = tt.node(bt),
          qt = dt.rank;
        void 0 !== qt && (jt[qt] || (jt[qt] = []), jt[qt][dt.order] = bt)
      })), jt
    }

    function Ft(tt, jt, bt, dt) {
      let qt = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (qt.rank = bt, qt.order = dt), ut(tt, "border", qt, jt)
    }
    var yt = 65535;

    function Lt(tt, jt) {
      if (jt.length > yt) {
        let bt = function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yt,
            bt = [];
          for (let dt = 0; dt < tt.length; dt += jt) {
            let qt = tt.slice(dt, dt + jt);
            bt.push(qt)
          }
          return bt
        }(jt);
        return tt(...bt.map((jt => tt(...jt))))
      }
      return tt(...jt)
    }

    function kt(tt) {
      let jt = tt.nodes().map((jt => {
        let bt = tt.node(jt).rank;
        return void 0 === bt ? Number.MIN_VALUE : bt
      }));
      return Lt(Math.max, jt)
    }

    function ft(tt, jt) {
      let bt = Date.now();
      try {
        return jt()
      } finally {
        console.log(tt + " time: " + (Date.now() - bt) + "ms")
      }
    }

    function wt(tt, jt) {
      return jt()
    }
    var At = 0;

    function tj(tt) {
      return tt + "" + ++At
    }

    function jj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == jt && (jt = tt, tt = 0);
      let dt = tt => tt < jt;
      bt < 0 && (dt = tt => jt < tt);
      let qt = [];
      for (let Kt = tt; dt(Kt); Kt += bt) qt.push(Kt);
      return qt
    }

    function bj(tt, jt) {
      let bt = {};
      for (let dt of jt) void 0 !== tt[dt] && (bt[dt] = tt[dt]);
      return bt
    }

    function dj(tt, jt) {
      let bt;
      return bt = "string" == typeof jt ? tt => tt[jt] : jt, Object.entries(tt).reduce(((tt, jt) => {
        let [dt, qt] = jt;
        return tt[dt] = bt(qt, dt), tt
      }), {})
    }
    var qj = "\0";

    function Kj(tt, jt, bt) {
      var dt, qt, Kt, Wt, Dt, Qt;
      if (!(tt && jt && bt && "edge" === jt.dummy && "edge" === bt.dummy && jt.edgeObj && bt.edgeObj && tt[jt.edgeObj.v] && tt[bt.edgeObj.v] && tt[jt.edgeObj.w] && tt[bt.edgeObj.w])) return 0;
      let Ct = !0;
      jt.edgeObj.w === bt.edgeObj.w && (Ct = !1);
      let Jt = Ct ? null != (qt = null == (dt = tt[jt.edgeObj.v]) ? void 0 : dt.rank) ? qt : NaN : null != (Wt = null == (Kt = tt[jt.edgeObj.w]) ? void 0 : Kt.rank) ? Wt : NaN,
        Vt = Object.entries(tt).find((tt => {
          var bt, dt;
          return (null == (bt = tt[1].edgeObj) ? void 0 : bt.v) === jt.edgeObj.v && (null == (dt = tt[1].edgeObj) ? void 0 : dt.w) === jt.edgeObj.w && tt[1].rank === Jt
        })),
        pt = Object.entries(tt).find((tt => {
          var jt, dt;
          return (null == (jt = tt[1].edgeObj) ? void 0 : jt.v) === bt.edgeObj.v && (null == (dt = tt[1].edgeObj) ? void 0 : dt.w) === bt.edgeObj.w && tt[1].rank === Jt
        }));
      if (!Vt || !pt) return 0;
      let It = null != (Dt = Vt[1].order) ? Dt : NaN,
        Tt = null != (Qt = pt[1].order) ? Qt : NaN;
      return isNaN(It - Tt) ? 0 : It - Tt
    }
    var Wj = "3.1.1";

    function Dj(tt) {
      tt._prev._next = tt._next, tt._next._prev = tt._prev, delete tt._next, delete tt._prev
    }

    function aj(tt, jt) {
      if ("_next" !== tt && "_prev" !== tt) return jt
    }
    var Qj = class {
        constructor() {
          qt(this, "_sentinel");
          let tt = {};
          tt._next = tt._prev = tt, this._sentinel = tt
        }
        dequeue() {
          let tt = this._sentinel,
            jt = tt._prev;
          if (jt !== tt) return Dj(jt), jt
        }
        enqueue(tt) {
          let jt = this._sentinel;
          tt._prev && tt._next && Dj(tt), tt._next = jt._next, jt._next._prev = tt, jt._next = tt, tt._prev = jt
        }
        toString() {
          let tt = [],
            jt = this._sentinel,
            bt = jt._prev;
          for (; bt !== jt;) tt.push(JSON.stringify(bt, aj)), bt = bt._prev;
          return "[" + tt.join(", ") + "]"
        }
      },
      Cj = () => 1;

    function Jj(tt, jt) {
      if (tt.nodeCount() <= 1) return [];
      let bt = function(tt, jt) {
        let bt = new Pt,
          dt = 0,
          qt = 0;
        tt.nodes().forEach((tt => {
          bt.setNode(tt, {
            v: tt,
            in: 0,
            out: 0
          })
        })), tt.edges().forEach((tt => {
          let Kt = bt.edge(tt.v, tt.w) || 0,
            Wt = jt(tt),
            Dt = Kt + Wt;
          bt.setEdge(tt.v, tt.w, Dt);
          let Qt = bt.node(tt.v),
            Ct = bt.node(tt.w);
          qt = Math.max(qt, Qt.out += Wt), dt = Math.max(dt, Ct.in += Wt)
        }));
        let Kt = function(tt) {
            let jt = [];
            for (let bt = 0; bt < tt; bt++) jt.push(bt);
            return jt
          }(qt + dt + 3).map((() => new Qj)),
          Wt = dt + 1;
        return bt.nodes().forEach((tt => {
          pj(Kt, Wt, bt.node(tt))
        })), {
          graph: bt,
          buckets: Kt,
          zeroIdx: Wt
        }
      }(tt, jt || Cj);
      return function(tt, jt, bt) {
        var dt;
        let qt, Kt = [],
          Wt = jt[jt.length - 1],
          Dt = jt[0];
        for (; tt.nodeCount();) {
          for (; qt = Dt.dequeue();) Vj(tt, jt, bt, qt);
          for (; qt = Wt.dequeue();) Vj(tt, jt, bt, qt);
          if (tt.nodeCount())
            for (let Wt = jt.length - 2; Wt > 0; --Wt)
              if (qt = null == (dt = jt[Wt]) ? void 0 : dt.dequeue(), qt) {
                Kt = Kt.concat(Vj(tt, jt, bt, qt, !0) || []);
                break
              }
        }
        return Kt
      }(bt.graph, bt.buckets, bt.zeroIdx).flatMap((jt => tt.outEdges(jt.v, jt.w) || []))
    }

    function Vj(tt, jt, bt, dt, qt) {
      let Kt = [],
        Wt = qt ? Kt : void 0;
      return (tt.inEdges(dt.v) || []).forEach((dt => {
        let Wt = tt.edge(dt),
          Dt = tt.node(dt.v);
        qt && Kt.push({
          v: dt.v,
          w: dt.w
        }), Dt.out -= Wt, pj(jt, bt, Dt)
      })), (tt.outEdges(dt.v) || []).forEach((dt => {
        let qt = tt.edge(dt),
          Kt = dt.w,
          Wt = tt.node(Kt);
        Wt.in -= qt, pj(jt, bt, Wt)
      })), tt.removeNode(dt.v), Wt
    }

    function pj(tt, jt, bt) {
      var dt, qt, Kt;
      bt.out ? bt.in ? null == (Kt = tt[bt.out - bt.in + jt]) || Kt.enqueue(bt) : null == (qt = tt[tt.length - 1]) || qt.enqueue(bt) : null == (dt = tt[0]) || dt.enqueue(bt)
    }

    function Ij(tt, jt) {
      var bt;
      ("greedy" === tt.graph().acyclicer ? Jj(tt, (bt = tt, tt => bt.edge(tt).weight)) : function(tt, jt) {
        let bt = [],
          dt = {},
          qt = {};

        function Kt(jt) {
          Object.hasOwn(qt, jt) || (qt[jt] = !0, dt[jt] = !0, tt.outEdges(jt).forEach((tt => {
            Object.hasOwn(dt, tt.w) ? bt.push(tt) : Kt(tt.w)
          })), delete dt[jt])
        }

        function Wt(Kt) {
          var Dt;
          Object.hasOwn(qt, Kt) || (qt[Kt] = !0, dt[Kt] = !0, null == (Dt = tt.outEdges(Kt)) || Dt.forEach((qt => {
            var Dt, Qt;
            Object.hasOwn(dt, qt.w) || (null == (Dt = jt.node(Kt)) ? void 0 : Dt.rank) > (null == (Qt = jt.node(qt.w)) ? void 0 : Qt.rank) && function(tt, jt, bt) {
              let dt = new Set;

              function qt(jt) {
                var Kt;
                if (tt.sources().includes(jt)) return !0;
                dt.add(jt);
                for (let Wt of null != (Kt = tt.inEdges(jt)) ? Kt : [])
                  if ((Wt.v !== bt.v || Wt.w !== bt.w) && !dt.has(Wt.v) && qt(Wt.v)) return !0;
                return !1
              }
              return qt(jt)
            }(tt, qt.w, qt) ? bt.push(qt) : Wt(qt.w)
          })), delete dt[Kt])
        }
        let Dt = Kt;
        return jt && "function" == typeof jt.node && (Dt = Wt), tt.sources().forEach(Dt), tt.nodes().forEach(Dt), bt
      }(tt, null != jt ? jt : null)).forEach((jt => {
        let bt = tt.edge(jt);
        tt.removeEdge(jt), bt.forwardName = jt.name, bt.reversed = !0, tt.setEdge(jt.w, jt.v, bt, tj("rev"))
      }))
    }

    function Tj(tt) {
      tt.graph().dummyChains = [], tt.edges().forEach((jt => function(tt, jt) {
        let bt, dt, qt, Kt = jt.v,
          Wt = tt.node(Kt).rank,
          Dt = jt.w,
          Qt = tt.node(Dt).rank,
          Ct = jt.name,
          Jt = tt.edge(jt),
          Vt = Jt.labelRank;
        if (Qt === Wt + 1) return;
        for (tt.removeEdge(jt), qt = 0, ++Wt; Wt < Qt; ++qt, ++Wt) Jt.points = [], dt = {
          width: 0,
          height: 0,
          edgeLabel: Jt,
          edgeObj: jt,
          rank: Wt
        }, bt = ut(tt, "edge", dt, "_d"), Wt === Vt && (dt.width = Jt.width, dt.height = Jt.height, dt.dummy = "edge-label", dt.labelpos = Jt.labelpos), tt.setEdge(Kt, bt, {
          weight: Jt.weight
        }, Ct), 0 === qt && tt.graph().dummyChains.push(bt), Kt = bt;
        tt.setEdge(Kt, Dt, {
          weight: Jt.weight
        }, Ct)
      }(tt, jt)))
    }

    function nj(tt) {
      let jt = {};
      tt.sources().forEach((function bt(dt) {
        let qt = tt.node(dt);
        if (Object.hasOwn(jt, dt)) return qt.rank;
        jt[dt] = !0;
        let Kt = tt.outEdges(dt),
          Wt = Kt ? Kt.map((jt => null == jt ? Number.POSITIVE_INFINITY : bt(jt.w) - tt.edge(jt).minlen)) : [],
          Dt = Lt(Math.min, Wt);
        return Dt === Number.POSITIVE_INFINITY && (Dt = 0), qt.rank = Dt
      }))
    }

    function oj(tt, jt) {
      return tt.node(jt.w).rank - tt.node(jt.v).rank - tt.edge(jt).minlen
    }
    var rj = function(tt) {
      let jt = new Pt({
          directed: !1
        }),
        bt = tt.nodes();
      if (0 === bt.length) throw new Error("Graph must have at least one node");
      let dt, qt, Kt = bt[0],
        Wt = tt.nodeCount();
      for (jt.setNode(Kt, {}); ij(jt, tt) < Wt && (dt = Rj(jt, tt), dt);) qt = jt.hasNode(dt.v) ? oj(tt, dt) : -oj(tt, dt), zj(jt, tt, qt);
      return jt
    };

    function ij(tt, jt) {
      return tt.nodes().forEach((function bt(dt) {
        let qt = jt.nodeEdges(dt);
        qt && qt.forEach((qt => {
          let Kt = qt.v,
            Wt = dt === Kt ? qt.w : Kt;
          !tt.hasNode(Wt) && !oj(jt, qt) && (tt.setNode(Wt, {}), tt.setEdge(dt, Wt, {}), bt(Wt))
        }))
      })), tt.nodeCount()
    }

    function Rj(tt, jt) {
      return jt.edges().reduce(((bt, dt) => {
        let qt = Number.POSITIVE_INFINITY;
        return tt.hasNode(dt.v) !== tt.hasNode(dt.w) && (qt = oj(jt, dt)), qt < bt[0] ? [qt, dt] : bt
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function zj(tt, jt, bt) {
      tt.nodes().forEach((tt => jt.node(tt).rank += bt))
    }
    var {
      preorder: lj,
      postorder: Bj
    } = rt, Yj = Nj;

    function Nj(tt) {
      tt = function(tt) {
        let jt = (new Pt).setGraph(tt.graph());
        return tt.nodes().forEach((bt => jt.setNode(bt, tt.node(bt)))), tt.edges().forEach((bt => {
          let dt = jt.edge(bt.v, bt.w) || {
              weight: 0,
              minlen: 1
            },
            qt = tt.edge(bt);
          jt.setEdge(bt.v, bt.w, {
            weight: dt.weight + qt.weight,
            minlen: Math.max(dt.minlen, qt.minlen)
          })
        })), jt
      }(tt), nj(tt);
      let jt, bt, dt = rj(tt);
      for (Sj(dt), vj(dt, tt); jt = Hj(dt);) bt = cj(dt, tt, jt), sj(dt, tt, jt, bt)
    }

    function vj(tt, jt) {
      let bt = Bj(tt, tt.nodes());
      bt = bt.slice(0, bt.length - 1), bt.forEach((bt => function(tt, jt, bt) {
        let dt = tt.node(bt).parent,
          qt = tt.edge(bt, dt);
        qt.cutvalue = Oj(tt, jt, bt)
      }(tt, jt, bt)))
    }

    function Oj(tt, jt, bt) {
      let dt = tt.node(bt).parent,
        qt = !0,
        Kt = jt.edge(bt, dt),
        Wt = 0;
      Kt || (qt = !1, Kt = jt.edge(dt, bt)), Wt = Kt.weight;
      let Dt = jt.nodeEdges(bt);
      return Dt && Dt.forEach((Kt => {
        let Dt = Kt.v === bt,
          Qt = Dt ? Kt.w : Kt.v;
        if (Qt !== dt) {
          let dt = Dt === qt,
            Ct = jt.edge(Kt).weight;
          if (Wt += dt ? Ct : -Ct, function(tt, jt, bt) {
              return tt.hasEdge(jt, bt)
            }(tt, bt, Qt)) {
            let jt = tt.edge(bt, Qt).cutvalue;
            Wt += dt ? -jt : jt
          }
        }
      })), Wt
    }

    function Sj(tt, jt) {
      arguments.length < 2 && (jt = tt.nodes()[0]), Mj(tt, {}, 1, jt)
    }

    function Mj(tt, jt, bt, dt, qt) {
      let Kt = bt,
        Wt = tt.node(dt);
      jt[dt] = !0;
      let Dt = tt.neighbors(dt);
      return Dt && Dt.forEach((qt => {
        Object.hasOwn(jt, qt) || (bt = Mj(tt, jt, bt, qt, dt))
      })), Wt.low = Kt, Wt.lim = bt++, qt ? Wt.parent = qt : delete Wt.parent, bt
    }

    function Hj(tt) {
      return tt.edges().find((jt => tt.edge(jt).cutvalue < 0))
    }

    function cj(tt, jt, bt) {
      let dt = bt.v,
        qt = bt.w;
      jt.hasEdge(dt, qt) || (dt = bt.w, qt = bt.v);
      let Kt = tt.node(dt),
        Wt = tt.node(qt),
        Dt = Kt,
        Qt = !1;
      return Kt.lim > Wt.lim && (Dt = Wt, Qt = !0), jt.edges().filter((jt => Qt === mj(tt, tt.node(jt.v), Dt) && Qt !== mj(tt, tt.node(jt.w), Dt))).reduce(((tt, bt) => oj(jt, bt) < oj(jt, tt) ? bt : tt))
    }

    function sj(tt, jt, bt, dt) {
      let qt = bt.v,
        Kt = bt.w;
      tt.removeEdge(qt, Kt), tt.setEdge(dt.v, dt.w, {}), Sj(tt), vj(tt, jt),
        function(tt, jt) {
          let bt = tt.nodes().find((jt => !tt.node(jt).parent));
          if (!bt) return;
          let dt = lj(tt, [bt]);
          dt = dt.slice(1), dt.forEach((bt => {
            let dt = tt.node(bt).parent,
              qt = jt.edge(bt, dt),
              Kt = !1;
            qt || (qt = jt.edge(dt, bt), Kt = !0), jt.node(bt).rank = jt.node(dt).rank + (Kt ? qt.minlen : -qt.minlen)
          }))
        }(tt, jt)
    }

    function mj(tt, jt, bt) {
      return bt.low <= jt.lim && jt.lim <= bt.lim
    }
    Nj.initLowLimValues = Sj, Nj.initCutValues = vj, Nj.calcCutValue = Oj, Nj.leaveEdge = Hj, Nj.enterEdge = cj, Nj.exchangeEdges = sj;
    var ej = function(tt) {
      let jt = tt.graph().ranker;
      if ("function" == typeof jt) return jt(tt);
      switch (jt) {
        case "network-simplex":
        default:
          Gj(tt);
          break;
        case "tight-tree":
          ! function(tt) {
            nj(tt), rj(tt)
          }(tt);
          break;
        case "longest-path":
          Uj(tt);
        case "none":
      }
    };
    var Uj = nj;

    function Gj(tt) {
      Yj(tt)
    }
    var xj = function(tt) {
      let jt = function(tt) {
          let jt = {},
            bt = 0;

          function dt(qt) {
            let Kt = bt;
            tt.children(qt).forEach(dt), jt[qt] = {
              low: Kt,
              lim: bt++
            }
          }
          return tt.children(qj).forEach(dt), jt
        }(tt),
        bt = tt.graph();
      if (!Array.isArray(bt.dummyChains)) return;
      bt.dummyChains.forEach((bt => {
        let dt = tt.node(bt),
          qt = dt.edgeObj,
          Kt = function(tt, jt, bt, dt) {
            let qt, Kt = [],
              Wt = [],
              Dt = Math.min(jt[bt].low, jt[dt].low),
              Qt = Math.max(jt[bt].lim, jt[dt].lim);
            qt = bt;
            do {
              qt = tt.parent(qt), Kt.push(qt)
            } while (qt && (jt[qt].low > Dt || Qt > jt[qt].lim));
            let Ct = qt,
              Jt = dt;
            for (;
              (Jt = tt.parent(Jt)) !== Ct;) Wt.push(Jt);
            return {
              path: Kt.concat(Wt.reverse()),
              lca: Ct
            }
          }(tt, jt, qt.v, qt.w),
          Wt = Kt.path,
          Dt = Kt.lca,
          Qt = 0,
          Ct = Wt[Qt],
          Jt = !0;
        for (; bt !== qt.w;) {
          if (dt = tt.node(bt), Jt) {
            for (;
              (Ct = Wt[Qt]) !== Dt && tt.node(Ct).maxRank < dt.rank;) Qt++;
            Ct === Dt && (Jt = !1)
          }
          if (!Jt) {
            for (; Qt < Wt.length - 1 && tt.node(Wt[Qt + 1]).minRank <= dt.rank;) Qt++;
            Ct = Wt[Qt]
          }
          void 0 !== Ct && tt.setParent(bt, Ct), bt = tt.successors(bt)[0]
        }
      }))
    };

    function hj(tt) {
      let jt = ut(tt, "root", {}, "_root"),
        bt = function(tt) {
          let jt = {};

          function bt(dt, qt) {
            let Kt = tt.children(dt);
            Kt && Kt.length && Kt.forEach((tt => bt(tt, qt + 1))), jt[dt] = qt
          }
          return tt.children(qj).forEach((tt => bt(tt, 1))), jt
        }(tt),
        dt = Object.values(bt),
        qt = Lt(Math.max, dt) - 1,
        Kt = 2 * qt + 1;
      tt.graph().nestingRoot = jt, tt.edges().forEach((jt => tt.edge(jt).minlen *= Kt));
      let Wt = function(tt) {
        return tt.edges().reduce(((jt, bt) => jt + tt.edge(bt).weight), 0)
      }(tt) + 1;
      tt.children(qj).forEach((dt => {
        Zj(tt, jt, Kt, Wt, qt, bt, dt)
      })), tt.graph().nodeRankFactor = Kt
    }

    function Zj(tt, jt, bt, dt, qt, Kt, Wt) {
      var Dt;
      let Qt = tt.children(Wt);
      if (!Qt.length) return void(Wt !== jt && tt.setEdge(jt, Wt, {
        weight: 0,
        minlen: bt
      }));
      let Ct = Ft(tt, "_bt"),
        Jt = Ft(tt, "_bb"),
        Vt = tt.node(Wt);
      tt.setParent(Ct, Wt), Vt.borderTop = Ct, tt.setParent(Jt, Wt), Vt.borderBottom = Jt, Qt.forEach((Dt => {
        var Qt;
        Zj(tt, jt, bt, dt, qt, Kt, Dt);
        let Vt = tt.node(Dt),
          pt = Vt.borderTop ? Vt.borderTop : Dt,
          It = Vt.borderBottom ? Vt.borderBottom : Dt,
          Tt = Vt.borderTop ? dt : 2 * dt,
          nt = pt !== It ? 1 : qt - (null != (Qt = Kt[Wt]) ? Qt : 0) + 1;
        tt.setEdge(Ct, pt, {
          weight: Tt,
          minlen: nt,
          nestingEdge: !0
        }), tt.setEdge(It, Jt, {
          weight: Tt,
          minlen: nt,
          nestingEdge: !0
        })
      })), tt.parent(Wt) || tt.setEdge(jt, Ct, {
        weight: 0,
        minlen: qt + (null != (Dt = Kt[Wt]) ? Dt : 0)
      })
    }
    var Pj = function(tt) {
      tt.children(qj).forEach((function jt(bt) {
        let dt = tt.children(bt),
          qt = tt.node(bt);
        if (dt.length && dt.forEach(jt), qt && Object.hasOwn(qt, "minRank")) {
          qt.borderLeft = [], qt.borderRight = [];
          for (let jt = qt.minRank, dt = qt.maxRank + 1; jt < dt; ++jt) uj(tt, "borderLeft", "_bl", bt, qt, jt), uj(tt, "borderRight", "_br", bt, qt, jt)
        }
      }))
    };

    function uj(tt, jt, bt, dt, qt, Kt) {
      let Wt = {
          width: 0,
          height: 0,
          rank: Kt,
          borderType: jt
        },
        Dt = qt[jt][Kt - 1],
        Qt = ut(tt, "border", Wt, bt);
      qt[jt][Kt] = Qt, tt.setParent(Qt, dt), Dt && tt.setEdge(Dt, Qt, {
        weight: 1
      })
    }

    function gj(tt) {
      var jt;
      let bt = null == (jt = tt.graph().rankdir) ? void 0 : jt.toLowerCase();
      ("bt" === bt || "rl" === bt) && function(tt) {
        tt.nodes().forEach((jt => Fj(tt.node(jt)))), tt.edges().forEach((jt => {
          var bt;
          let dt = tt.edge(jt);
          null == (bt = dt.points) || bt.forEach(Fj), Object.hasOwn(dt, "y") && Fj(dt)
        }))
      }(tt), ("lr" === bt || "rl" === bt) && (function(tt) {
        tt.nodes().forEach((jt => yj(tt.node(jt)))), tt.edges().forEach((jt => {
          var bt;
          let dt = tt.edge(jt);
          null == (bt = dt.points) || bt.forEach(yj), Object.hasOwn(dt, "x") && yj(dt)
        }))
      }(tt), Xj(tt))
    }

    function Xj(tt) {
      tt.nodes().forEach((jt => Ej(tt.node(jt)))), tt.edges().forEach((jt => Ej(tt.edge(jt))))
    }

    function Ej(tt) {
      let jt = tt.width;
      tt.width = tt.height, tt.height = jt
    }

    function Fj(tt) {
      tt.y = -tt.y
    }

    function yj(tt) {
      let jt = tt.x;
      tt.x = tt.y, tt.y = jt
    }

    function Lj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bt = {},
        dt = tt.nodes().filter((jt => !tt.children(jt).length)),
        qt = dt.map((jt => tt.node(jt).rank)),
        Kt = jj(Lt(Math.max, qt) + 1).map((() => []));
      return dt.sort(((jt, bt) => tt.node(jt).rank - tt.node(bt).rank)).forEach((function dt(qt) {
        if (bt[qt]) return;
        bt[qt] = !0;
        let Wt = tt.node(qt);
        Kt[Wt.rank].push(qt);
        let Dt = tt.successors(qt);
        Dt && [...Dt].sort(((bt, dt) => function(bt, dt) {
          let qt = tt.node(bt),
            Kt = tt.node(dt);
          return Kj(jt, qt, Kt)
        }(bt, dt))).forEach(dt)
      })), Kt
    }

    function kj(tt, jt) {
      let bt = 0;
      for (let dt = 1; dt < jt.length; ++dt) bt += fj(tt, jt[dt - 1], jt[dt]);
      return bt
    }

    function fj(tt, jt, bt) {
      let dt = function(tt, jt) {
          return tt.reduce(((tt, bt, dt) => (tt[bt] = jt[dt], tt)), {})
        }(bt, bt.map(((tt, jt) => jt))),
        qt = jt.flatMap((jt => {
          let bt = tt.outEdges(jt);
          return bt ? bt.map((jt => ({
            pos: dt[jt.w],
            weight: tt.edge(jt).weight
          }))).sort(((tt, jt) => tt.pos - jt.pos)) : []
        })),
        Kt = 1;
      for (; Kt < bt.length;) Kt <<= 1;
      let Wt = 2 * Kt - 1;
      Kt -= 1;
      let Dt = new Array(Wt).fill(0),
        Qt = 0;
      return qt.forEach((tt => {
        let jt = tt.pos + Kt;
        Dt[jt] += tt.weight;
        let bt = 0;
        for (; jt > 0;) jt % 2 && (bt += Dt[jt + 1]), jt = jt - 1 >> 1, Dt[jt] += tt.weight;
        Qt += tt.weight * bt
      })), Qt
    }

    function wj(tt, jt) {
      let bt = {};
      return tt.forEach(((tt, jt) => {
          let dt = {
            indegree: 0,
            in: [],
            out: [],
            vs: [tt.v],
            i: jt
          };
          void 0 !== tt.barycenter && (dt.barycenter = tt.barycenter, dt.weight = tt.weight), bt[tt.v] = dt
        })), jt.edges().forEach((tt => {
          let jt = bt[tt.v],
            dt = bt[tt.w];
          void 0 !== jt && void 0 !== dt && (dt.indegree++, jt.out.push(dt))
        })),
        function(tt) {
          let jt = [];

          function bt(tt) {
            return jt => {
              jt.merged || (void 0 === jt.barycenter || void 0 === tt.barycenter || jt.barycenter >= tt.barycenter) && function(tt, jt) {
                let bt = 0,
                  dt = 0;
                tt.weight && (bt += tt.barycenter * tt.weight, dt += tt.weight), jt.weight && (bt += jt.barycenter * jt.weight, dt += jt.weight), tt.vs = jt.vs.concat(tt.vs), tt.barycenter = bt / dt, tt.weight = dt, tt.i = Math.min(jt.i, tt.i), jt.merged = !0
              }(tt, jt)
            }
          }

          function dt(jt) {
            return bt => {
              bt.in.push(jt), 0 === --bt.indegree && tt.push(bt)
            }
          }
          for (; tt.length;) {
            let qt = tt.pop();
            jt.push(qt), qt.in.reverse().forEach(bt(qt)), qt.out.forEach(dt(qt))
          }
          return jt.filter((tt => !tt.merged)).map((tt => bj(tt, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(bt).filter((tt => !tt.indegree)))
    }

    function Aj(tt, jt, bt, dt, qt) {
      let Kt = {},
        Wt = null,
        Dt = null,
        Qt = qt;
      "boolean" == typeof jt ? (Qt = jt, Kt = {}) : jt && (Kt = jt, Wt = null != bt ? bt : null, Dt = null != dt ? dt : null);
      let Ct = function(tt, jt) {
          let bt = {
            lhs: [],
            rhs: []
          };
          return tt.forEach((tt => {
            jt(tt) ? bt.lhs.push(tt) : bt.rhs.push(tt)
          })), bt
        }(tt, (tt => Object.hasOwn(tt, "barycenter"))),
        Jt = Ct.lhs,
        Vt = Ct.rhs.sort(((tt, jt) => jt.i - tt.i)),
        pt = [],
        It = 0,
        Tt = 0,
        nt = 0;
      Jt.sort(function(tt, jt, bt) {
        return (dt, qt) => {
          if (dt.barycenter < qt.barycenter) return -1;
          if (dt.barycenter > qt.barycenter) return 1;
          if (tt && ("string" == typeof dt.vs[0] || "string" == typeof qt.vs[0])) {
            let bt = tt.node(dt.vs[0]),
              Kt = tt.node(qt.vs[0]),
              Wt = Kj(jt, bt, Kt);
            if (0 !== Wt) return Wt
          }
          return bt ? qt.i - dt.i : dt.i - qt.i
        }
      }(Dt, Wt, !!Qt));
      for (let [rt, it] of Object.entries(Kt)) {
        let tt = Jt.findIndex((tt => tt.vs[0] === rt));
        Jt.splice(tt + 1, 0, it)
      }
      nt = tb(pt, Vt, nt), Jt.forEach((tt => {
        nt += tt.vs.length, pt.push(tt.vs), It += tt.barycenter * tt.weight, Tt += tt.weight, nt = tb(pt, Vt, nt)
      }));
      let ot = {
        vs: pt.flat(1)
      };
      return Tt && (ot.barycenter = It / Tt, ot.weight = Tt), ot
    }

    function tb(tt, jt, bt) {
      let dt;
      for (; jt.length && (dt = jt[jt.length - 1]).i <= bt;) jt.pop(), tt.push(dt.vs), bt++;
      return bt
    }

    function jb(tt, jt, bt, dt, qt) {
      var Kt, Wt, Dt, Qt, Ct, Jt, Vt, pt, It, Tt, nt;
      let ot = null,
        rt = qt;
      "boolean" == typeof dt ? (rt = dt, ot = null) : void 0 !== dt && (ot = dt);
      let it = tt.children(jt),
        Rt = tt.node(jt),
        zt = Rt ? Rt.borderLeft : void 0,
        lt = Rt ? Rt.borderRight : void 0,
        Bt = {};
      zt && (it = it.filter((tt => tt !== zt && tt !== lt)));
      let Yt = function(tt) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((jt => {
          let bt = tt.inEdges(jt);
          if (!bt || !bt.length) return {
            v: jt
          };
          {
            let dt = bt.reduce(((jt, bt) => {
              let dt = tt.edge(bt),
                qt = tt.node(bt.v);
              return {
                sum: jt.sum + dt.weight * qt.order,
                weight: jt.weight + dt.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: jt,
              barycenter: dt.sum / dt.weight,
              weight: dt.weight
            }
          }
        }))
      }(tt, it);
      Yt.forEach((jt => {
        if (tt.children(jt.v).length) {
          let {
            result: dt
          } = jb(tt, jt.v, bt, ot, rt);
          Bt[jt.v] = dt, Object.hasOwn(dt, "barycenter") && function(tt, jt) {
            void 0 !== tt.barycenter ? (tt.barycenter = (tt.barycenter * tt.weight + jt.barycenter * jt.weight) / (tt.weight + jt.weight), tt.weight += jt.weight) : (tt.barycenter = jt.barycenter, tt.weight = jt.weight)
          }(jt, dt)
        }
      }));
      let Nt = wj(Yt, bt);
      ! function(tt, jt) {
        tt.forEach((tt => {
          tt.vs = tt.vs.flatMap((tt => jt[tt] ? jt[tt].vs : tt))
        }))
      }(Nt, Bt);
      let vt = {},
        Ot = !1;
      for (let Mt = 0; Mt < Nt.length; Mt++)
        for (let jt = Mt + 1; jt < Nt.length; jt++)
          if (Nt[Mt] && Nt[jt] && null != (Kt = Nt[Mt]) && Kt.barycenter && null != (Wt = Nt[jt]) && Wt.barycenter && (null == (Dt = Nt[Mt]) ? void 0 : Dt.barycenter) === Nt[jt].barycenter) {
            let bt = null != (Ct = null == (Qt = Nt[Mt]) ? void 0 : Qt.vs[0]) ? Ct : "",
              dt = null != (Vt = null == (Jt = Nt[jt]) ? void 0 : Jt.vs[0]) ? Vt : "",
              qt = tt.node(bt),
              Kt = tt.node(dt);
            if ("edge" === qt.dummy && "edge" === Kt.dummy && (null == (pt = qt.edgeObj) ? void 0 : pt.v) === (null == (It = Kt.edgeObj) ? void 0 : It.v) && (null == (Tt = qt.edgeObj) ? void 0 : Tt.w) === (null == (nt = Kt.edgeObj) ? void 0 : nt.w)) {
              if (qt.edgeLabel.reversed) {
                vt[dt] = Nt[Mt], Nt.splice(Mt, 1), Mt--;
                break
              }
              vt[bt] = Nt[jt], Nt.splice(jt, 1), jt--
            } else Ot = !0
          } let St = Aj(Nt, vt, ot, tt, rt);
      if (zt && lt) {
        St.vs = [zt, St.vs, lt].flat(1);
        let jt = tt.predecessors(zt);
        if (jt && jt.length) {
          let bt = tt.node(jt[0]),
            dt = tt.predecessors(lt),
            qt = tt.node(dt[0]);
          Object.hasOwn(St, "barycenter") || (St.barycenter = 0, St.weight = 0), St.barycenter = (St.barycenter * St.weight + bt.order + qt.order) / (St.weight + 2), St.weight += 2
        }
      }
      return Object.defineProperty(St, "result", {
        value: St,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(St, "usedBias", {
        value: Ot,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), St
    }

    function bb(tt, jt, bt, dt) {
      dt || (dt = tt.nodes());
      let qt = function(tt) {
          let jt;
          for (; tt.hasNode(jt = tj("_root")););
          return jt
        }(tt),
        Kt = new Pt({
          compound: !0
        }).setGraph({
          root: qt
        }).setDefaultNodeLabel((jt => tt.node(jt)));
      return dt.forEach((dt => {
        let Wt = tt.node(dt),
          Dt = tt.parent(dt);
        if (Wt.rank === jt || Wt.minRank <= jt && jt <= Wt.maxRank) {
          Kt.setNode(dt), Kt.setParent(dt, Dt || qt);
          let Qt = tt[bt](dt);
          Qt && Qt.forEach((jt => {
            let bt = jt.v === dt ? jt.w : jt.v,
              qt = Kt.edge(bt, dt),
              Wt = void 0 !== qt ? qt.weight : 0;
            Kt.setEdge(bt, dt, {
              weight: tt.edge(jt).weight + Wt
            })
          })), Object.hasOwn(Wt, "minRank") && Kt.setNode(dt, {
            borderLeft: Wt.borderLeft[jt],
            borderRight: Wt.borderRight[jt]
          })
        }
      })), Kt
    }

    function db(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof jt.customOrder) return void jt.customOrder(tt, db);
      let dt = kt(tt),
        qt = qb(tt, jj(1, dt + 1), "inEdges"),
        Kt = qb(tt, jj(dt - 1, -1, -1), "outEdges"),
        Wt = Lj(tt, bt);
      if (Wb(tt, Wt), jt.disableOptimalOrderHeuristic) return;
      let Dt, Qt = Number.POSITIVE_INFINITY,
        Ct = jt.constraints || [];
      for (let Jt = 0, Vt = 0; Vt < 4; ++Jt, ++Vt) {
        Kb(Jt % 2 ? qt : Kt, Jt % 4 >= 2, Ct, bt), Wt = Et(tt);
        let jt = kj(tt, Wt);
        jt < Qt ? (Vt = 0, Dt = Object.assign({}, Wt), Qt = jt) : jt === Qt && (Dt = structuredClone(Wt))
      }
      Wb(tt, Dt)
    }

    function qb(tt, jt, bt) {
      let dt = new Map,
        qt = (tt, jt) => {
          dt.has(tt) || dt.set(tt, []), dt.get(tt).push(jt)
        };
      for (let Kt of tt.nodes()) {
        let jt = tt.node(Kt);
        if ("number" == typeof jt.rank && qt(jt.rank, Kt), "number" == typeof jt.minRank && "number" == typeof jt.maxRank)
          for (let tt = jt.minRank; tt <= jt.maxRank; tt++) tt !== jt.rank && qt(tt, Kt)
      }
      return jt.map((function(jt) {
        return bb(tt, jt, bt, dt.get(jt) || [])
      }))
    }

    function Kb(tt, jt, bt, dt) {
      let qt = !0,
        Kt = new Pt;
      tt.forEach((function(tt) {
        bt.forEach((tt => Kt.setEdge(tt.left, tt.right)));
        let Wt = tt.graph().root,
          {
            result: Dt,
            usedBias: Qt
          } = jb(tt, Wt, Kt, dt, qt);
        jt && Qt && (qt = !qt), Dt.vs.forEach(((jt, bt) => tt.node(jt).order = bt)),
          function(tt, jt, bt) {
            let dt, qt = {};
            bt.forEach((bt => {
              let Kt, Wt, Dt = tt.parent(bt);
              for (; Dt;) {
                if (Kt = tt.parent(Dt), Kt ? (Wt = qt[Kt], qt[Kt] = Dt) : (Wt = dt, dt = Dt), Wt && Wt !== Dt) return void jt.setEdge(Wt, Dt);
                Dt = Kt
              }
            }))
          }(tt, Kt, Dt.vs)
      }))
    }

    function Wb(tt, jt) {
      Object.values(jt).forEach((jt => jt.forEach(((jt, bt) => tt.node(jt).order = bt))))
    }

    function Db(tt, jt, bt) {
      if (jt > bt) {
        let tt = jt;
        jt = bt, bt = tt
      }
      let dt = tt[jt];
      dt || (tt[jt] = dt = {}), dt[bt] = !0
    }

    function ab(tt, jt, bt) {
      if (jt > bt) {
        let tt = jt;
        jt = bt, bt = tt
      }
      let dt = tt[jt];
      return void 0 !== dt && Object.hasOwn(dt, bt)
    }

    function Qb(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Kt = {},
        Wt = function(tt, jt, bt, dt) {
          let qt = new Pt,
            Kt = tt.graph(),
            Wt = function(tt, jt, bt) {
              return (dt, qt, Kt) => {
                let Wt, Dt = dt.node(qt),
                  Qt = dt.node(Kt),
                  Ct = 0;
                if (Ct += Dt.width / 2, Object.hasOwn(Dt, "labelpos")) switch (Dt.labelpos.toLowerCase()) {
                  case "l":
                    Wt = -Dt.width / 2;
                    break;
                  case "r":
                    Wt = Dt.width / 2
                }
                if (Wt && (Ct += bt ? Wt : -Wt), Wt = void 0, Ct += (Dt.dummy ? jt : tt) / 2, Ct += (Qt.dummy ? jt : tt) / 2, Ct += Qt.width / 2, Object.hasOwn(Qt, "labelpos")) switch (Qt.labelpos.toLowerCase()) {
                  case "l":
                    Wt = Qt.width / 2;
                    break;
                  case "r":
                    Wt = -Qt.width / 2
                }
                return Wt && (Ct += bt ? Wt : -Wt), Ct
              }
            }(Kt.nodesep, Kt.edgesep, dt);
          return jt.forEach((jt => {
            let dt;
            jt.forEach((jt => {
              let Kt = bt[jt];
              if (void 0 !== Kt) {
                if (qt.setNode(Kt), void 0 !== dt) {
                  let Dt = bt[dt];
                  if (void 0 !== Dt) {
                    let bt = qt.edge(Dt, Kt);
                    qt.setEdge(Dt, Kt, Math.max(Wt(tt, jt, dt), bt || 0))
                  }
                }
                dt = jt
              }
            }))
          })), qt
        }(tt, jt, bt, qt),
        Dt = qt ? "borderLeft" : "borderRight";

      function Qt(tt, jt) {
        let bt = Wt.nodes().slice(),
          dt = {},
          qt = bt.pop();
        for (; qt;) {
          if (dt[qt]) tt(qt);
          else {
            dt[qt] = !0, bt.push(qt);
            for (let tt of jt(qt)) bt.push(tt)
          }
          qt = bt.pop()
        }
      }
      return Qt((function(tt) {
        let jt = Wt.inEdges(tt);
        Kt[tt] = jt ? jt.reduce(((tt, jt) => {
          var bt;
          let dt = null != (bt = Kt[jt.v]) ? bt : 0,
            qt = Wt.edge(jt);
          return Math.max(tt, dt + (void 0 !== qt ? qt : 0))
        }), 0) : 0
      }), (function(tt) {
        return Wt.predecessors(tt) || []
      })), Qt((function(jt) {
        let bt = Wt.outEdges(jt),
          dt = Number.POSITIVE_INFINITY;
        bt && (dt = bt.reduce(((tt, jt) => {
          let bt = Kt[jt.w],
            dt = Wt.edge(jt);
          return Math.min(tt, (void 0 !== bt ? bt : 0) - (void 0 !== dt ? dt : 0))
        }), Number.POSITIVE_INFINITY));
        let qt = tt.node(jt);
        dt !== Number.POSITIVE_INFINITY && qt.borderType !== Dt && (Kt[jt] = Math.max(void 0 !== Kt[jt] ? Kt[jt] : 0, dt))
      }), (function(tt) {
        return Wt.successors(tt) || []
      })), Object.keys(dt).forEach((tt => {
        var jt;
        let dt = bt[tt];
        void 0 !== dt && (Kt[tt] = null != (jt = Kt[dt]) ? jt : 0)
      })), Kt
    }

    function Cb(tt, jt) {
      let bt, dt = Et(tt),
        qt = Object.assign(function(tt, jt) {
          let bt = {};
          return jt.length && jt.reduce((function(jt, dt) {
            let qt = 0,
              Kt = 0,
              Wt = jt.length,
              Dt = dt[dt.length - 1];
            return dt.forEach(((jt, Qt) => {
              let Ct = function(tt, jt) {
                  if (tt.node(jt).dummy) {
                    let bt = tt.predecessors(jt);
                    if (bt) return bt.find((jt => tt.node(jt).dummy))
                  }
                }(tt, jt),
                Jt = Ct ? tt.node(Ct).order : Wt;
              (Ct || jt === Dt) && (dt.slice(Kt, Qt + 1).forEach((jt => {
                let dt = tt.predecessors(jt);
                dt && dt.forEach((dt => {
                  let Kt = tt.node(dt),
                    Wt = Kt.order;
                  (Wt < qt || Jt < Wt) && (!Kt.dummy || !tt.node(jt).dummy) && Db(bt, dt, jt)
                }))
              })), Kt = Qt + 1, qt = Jt)
            })), dt
          })), bt
        }(tt, dt), function(tt, jt) {
          let bt = {};

          function dt(jt, dt, qt, Kt, Wt) {
            jj(dt, qt).forEach((dt => {
              let qt = jt[dt];
              if (void 0 !== qt && tt.node(qt).dummy) {
                let jt = tt.predecessors(qt);
                jt && jt.forEach((jt => {
                  if (void 0 === jt) return;
                  let dt = tt.node(jt);
                  dt.dummy && (dt.order < Kt || dt.order > Wt) && Db(bt, jt, qt)
                }))
              }
            }))
          }
          return jt.length && jt.reduce((function(jt, bt) {
            let qt = -1,
              Kt = -1,
              Wt = 0;
            return bt.forEach(((Dt, Qt) => {
              if ("border" === tt.node(Dt).dummy) {
                let jt = tt.predecessors(Dt);
                if (jt && jt.length) {
                  let Dt = jt[0];
                  if (void 0 === Dt) return;
                  Kt = tt.node(Dt).order, dt(bt, Wt, Qt, qt, Kt), Wt = Qt, qt = Kt
                }
              }
              dt(bt, Wt, bt.length, Kt, jt.length)
            })), bt
          })), bt
        }(tt, dt)),
        Kt = {};
      ["u", "d"].forEach((Wt => {
        bt = "u" === Wt ? dt : Object.values(dt).reverse(), ["l", "r"].forEach((dt => {
          "r" === dt && (bt = bt.map((tt => Object.values(tt).reverse())));
          let Dt = function(tt, jt, bt, dt, qt) {
              let Kt = {},
                Wt = {},
                Dt = {};
              return jt.forEach((tt => {
                tt.forEach(((tt, jt) => {
                  Kt[tt] = tt, Wt[tt] = tt, Dt[tt] = jt
                }))
              })), jt.forEach((jt => {
                let Qt = -1,
                  Ct = -1,
                  Jt = !1,
                  Vt = jt,
                  pt = jt.findIndex((jt => (null == qt ? void 0 : qt.includes(jt)) || Jb(jt, tt, qt)));
                pt > 0 && (Vt = [jt[pt], ...jt.slice(0, pt), ...jt.slice(pt + 1)], Jt = !0), Vt.forEach((jt => {
                  var Vt;
                  let pt = dt(jt);
                  if (pt && pt.length) {
                    null != qt && qt.includes(jt) && (pt = pt.filter((jt => Jb(jt, tt, qt))));
                    let dt = pt.sort(((tt, jt) => {
                        let bt = Dt[tt],
                          dt = Dt[jt];
                        return (void 0 !== bt ? bt : 0) - (void 0 !== dt ? dt : 0)
                      })),
                      It = (dt.length - 1) / 2;
                    for (let tt = Math.floor(It), qt = Math.ceil(It); tt <= qt; ++tt) {
                      let qt = dt[tt];
                      if (void 0 === qt) continue;
                      let pt = Dt[qt];
                      if (void 0 !== pt && Wt[jt] === jt && Qt < pt && Dt[qt] !== Ct && !ab(bt, jt, qt)) {
                        let tt = Kt[qt];
                        void 0 !== tt && (Wt[qt] = jt, Wt[jt] = Kt[jt] = tt, Qt = pt, Jt && (Qt = -1, Ct = null != (Vt = Dt[qt]) ? Vt : -1, Jt = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Kt,
                align: Wt
              }
            }(tt, bt, qt, (jt => ("u" === Wt ? tt.predecessors(jt) : tt.successors(jt)) || []), jt),
            Qt = Qb(tt, bt, Dt.root, Dt.align, "r" === dt);
          "r" === dt && (Qt = dj(Qt, (tt => -tt))), Kt[Wt + dt] = Qt
        }))
      }));
      let Wt = function(tt, jt) {
        return Object.values(jt).reduce(((jt, bt) => {
          let dt = Number.NEGATIVE_INFINITY,
            qt = Number.POSITIVE_INFINITY;
          Object.entries(bt).forEach((jt => {
            let [bt, Kt] = jt, Wt = function(tt, jt) {
              return tt.node(jt).width
            }(tt, bt) / 2;
            dt = Math.max(Kt + Wt, dt), qt = Math.min(Kt - Wt, qt)
          }));
          let Kt = dt - qt;
          return Kt < jt[0] && (jt = [Kt, bt]), jt
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(tt, Kt);
      return function(tt, jt) {
          let bt = Object.values(jt),
            dt = Lt(Math.min, bt),
            qt = Lt(Math.max, bt);
          ["u", "d"].forEach((bt => {
            ["l", "r"].forEach((Kt => {
              let Wt = bt + Kt,
                Dt = tt[Wt];
              if (!Dt || Dt === jt) return;
              let Qt = Object.values(Dt),
                Ct = dt - Lt(Math.min, Qt);
              "l" !== Kt && (Ct = qt - Lt(Math.max, Qt)), Ct && (tt[Wt] = dj(Dt, (tt => tt + Ct)))
            }))
          }))
        }(Kt, Wt),
        function(tt) {
          let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            bt = tt.ul;
          return bt ? dj(bt, ((bt, dt) => {
            var qt, Kt;
            if (jt) {
              let bt = jt.toLowerCase(),
                qt = tt[bt];
              if (qt && void 0 !== qt[dt]) return qt[dt]
            }
            let Wt = Object.values(tt).map((tt => {
              let jt = tt[dt];
              return void 0 !== jt ? jt : 0
            })).sort(((tt, jt) => tt - jt));
            return ((null != (qt = Wt[1]) ? qt : 0) + (null != (Kt = Wt[2]) ? Kt : 0)) / 2
          })) : {}
        }(Kt, tt.graph().align)
    }

    function Jb(tt, jt, bt) {
      var dt;
      if (!bt) return !1;
      let qt = null == (dt = jt.node(tt)) ? void 0 : dt.edgeObj;
      if (!qt || jt.node(tt).edgeLabel.reversed) return !1;
      let Kt = bt.indexOf(null == qt ? void 0 : qt.v),
        Wt = bt.indexOf(null == qt ? void 0 : qt.w);
      return -1 !== Kt && -1 !== Wt && Kt === (Wt + 1) % bt.length || Kt === (Wt - 1) % bt.length
    }

    function Vb(tt, jt) {
      (function(tt) {
        let jt = Et(tt),
          bt = tt.graph(),
          dt = bt.ranksep,
          qt = bt.rankalign,
          Kt = 0;
        jt.forEach((jt => {
          let bt = jt.reduce(((jt, bt) => {
            var dt;
            let qt = null != (dt = tt.node(bt).height) ? dt : 0;
            return jt > qt ? jt : qt
          }), 0);
          jt.forEach((jt => {
            let dt = tt.node(jt);
            dt.y = "top" === qt ? Kt + dt.height / 2 : "bottom" === qt ? Kt + bt - dt.height / 2 : Kt + bt / 2
          })), Kt += bt + dt
        }))
      })(tt = gt(tt)), Object.entries(Cb(tt, jt)).forEach((jt => {
        let [bt, dt] = jt;
        return tt.node(bt).x = dt
      }))
    }
    var pb = new WeakMap;

    function Ib(tt) {
      return nb(tt, wt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), tt
    }

    function Tb(tt, jt, bt) {
      let dt = jt;
      for (; void 0 !== dt;) {
        let jt = tt.parent(dt);
        if (jt === bt) return dt;
        dt = jt
      }
    }

    function nb(tt, jt, bt) {
      var dt;
      let qt = tt.nodes().filter((jt => tt.children(jt).length)),
        Kt = {};
      qt.forEach((dt => {
        let qt = tt.node(dt);
        if (qt && qt.rankdir) {
          let Wt = new Pt({
            multigraph: !0,
            compound: !0
          });
          Wt.setGraph({
            rankdir: qt.rankdir
          });
          let Dt = tt.children(dt);
          Dt.forEach((jt => {
            let bt = {
              ...tt.node(jt)
            };
            Wt.setNode(jt, bt);
            let qt = tt.parent(jt);
            qt && qt !== dt && Dt.includes(qt) && Wt.setParent(jt, qt)
          }));
          let Qt = new Set;
          tt.edges().forEach((jt => {
            let bt = Tb(tt, jt.v, dt),
              qt = Tb(tt, jt.w, dt);
            if (bt && qt && bt !== qt) {
              let dt = `${bt}\0${qt}`;
              Qt.has(dt) || (Qt.add(dt), Wt.setEdge(bt, qt, {
                ...tt.edge(jt)
              }))
            }
          })), nb(Wt, jt, bt);
          let Ct = Ob(Wt);
          ob(Ct, jt, bt, null), rb(Wt, Ct);
          let Jt = 1 / 0,
            Vt = 1 / 0,
            pt = -1 / 0,
            It = -1 / 0;
          Wt.nodes().forEach((tt => {
            if (tt === dt) return;
            let jt = Wt.node(tt);
            jt && "number" == typeof jt.x && "number" == typeof jt.y && "number" == typeof jt.width && "number" == typeof jt.height && (Jt = Math.min(Jt, jt.x - jt.width / 2), pt = Math.max(pt, jt.x + jt.width / 2), Vt = Math.min(Vt, jt.y - jt.height / 2), It = Math.max(It, jt.y + jt.height / 2))
          })), (!isFinite(Jt) || !isFinite(Vt) || !isFinite(pt) || !isFinite(It)) && (Jt = Vt = 0, pt = It = 0);
          let Tt = pt - Jt,
            nt = It - Vt;
          Kt[dt] = {
            minX: Jt,
            nd: Vt,
            maxX: pt,
            od: It,
            width: Tt,
            height: nt,
            offsetX: Jt,
            offsetY: Vt
          }, qt._dagreClusterSubgraph = Wt
        }
      }));
      let Wt = [],
        Dt = new Map;
      qt.forEach((jt => {
        let bt = tt.node(jt);
        bt && bt.rankdir && Kt[jt] && Dt.set(jt, (tt.children(jt) || []).filter((tt => tt !== jt)))
      }));
      let Qt = new Set([...Dt.values()].flat()),
        Ct = new Map;
      Dt.forEach(((jt, bt) => {
        Qt.has(bt) || Ct.set(bt, (jt => {
          let bt = [],
            dt = (tt.children(jt) || []).filter((tt => tt !== jt));
          for (; dt.length > 0;) {
            let jt = dt.shift();
            bt.push(jt), (tt.children(jt) || []).filter((tt => tt !== jt)).forEach((tt => dt.push(tt)))
          }
          return bt
        })(bt))
      }));
      let Jt = new Set([...Ct.values()].flat()),
        Vt = tt => {
          for (let [jt, bt] of Ct)
            if (bt.includes(tt)) return jt;
          return tt
        },
        pt = [];
      tt.edges().forEach((jt => {
        (Jt.has(jt.v) || Jt.has(jt.w)) && pt.push({
          edge: jt,
          label: tt.edge(jt)
        })
      }));
      let It = new Map;
      Jt.forEach((jt => {
        let bt = tt.parent(jt);
        It.set(jt, "string" == typeof bt ? bt : void 0)
      })), Ct.forEach(((jt, bt) => {
        let dt = tt.node(bt),
          qt = [];
        jt.forEach((jt => {
          let bt = tt.node(jt);
          bt && (qt.push({
            id: jt,
            node: bt,
            parent: It.get(jt)
          }), tt.removeNode(jt))
        }));
        let Dt = pt.filter((tt => {
            let {
              edge: bt
            } = tt;
            return jt.includes(bt.v) || jt.includes(bt.w)
          })),
          Qt = Kt[bt];
        dt && (Wt.push({
          clusterId: bt,
          subgraph: dt._dagreClusterSubgraph,
          bounds: Qt,
          children: jt,
          removedNodes: qt,
          removedEdges: Dt
        }), dt.width = Qt.width, dt.height = Qt.height)
      }));
      let Tt = new Set;
      pt.forEach((jt => {
        let {
          edge: bt,
          label: dt
        } = jt, qt = Vt(bt.v), Kt = Vt(bt.w);
        if (qt !== Kt && tt.hasNode(qt) && tt.hasNode(Kt)) {
          let jt = `${qt}\0${Kt}`;
          Tt.has(jt) || (Tt.add(jt), tt.setEdge(qt, Kt, {
            ...dt,
            width: 0,
            height: 0
          }))
        }
      }));
      let nt = Ob(tt),
        ot = ob(nt, jt, bt, null != (dt = pb.get(tt)) ? dt : null);
      pb.set(tt, ot), rb(tt, nt), Tt.forEach((jt => {
        let bt = jt.indexOf("\0"),
          dt = jt.slice(0, bt),
          qt = jt.slice(bt + 1);
        tt.hasEdge(dt, qt) && tt.removeEdge(dt, qt)
      })), Wt.forEach((jt => {
        let {
          clusterId: bt,
          subgraph: dt,
          bounds: qt,
          removedNodes: Kt,
          removedEdges: Wt
        } = jt;
        var Dt, Qt;
        let Ct = tt.node(bt),
          Jt = null != (Dt = null == Ct ? void 0 : Ct.x) ? Dt : 0,
          Vt = null != (Qt = null == Ct ? void 0 : Ct.y) ? Qt : 0,
          pt = (qt.minX + qt.maxX) / 2,
          It = (qt.nd + qt.od) / 2;
        Kt.forEach((jt => {
          let {
            id: bt,
            node: dt,
            parent: qt
          } = jt;
          tt.setNode(bt, dt), void 0 !== qt && tt.setParent(bt, qt)
        })), Wt.forEach((jt => {
          let {
            edge: bt,
            label: dt
          } = jt;
          tt.setEdge(bt, dt)
        })), dt.nodes().forEach((jt => {
          if (jt === bt) return;
          let qt = dt.node(jt),
            Kt = tt.node(jt);
          Kt && qt && "number" == typeof qt.x && "number" == typeof qt.y && (Kt.x = Jt + (qt.x - pt), Kt.y = Vt + (qt.y - It))
        })), delete Ct._dagreClusterSubgraph
      })), qt.forEach((jt => {
        var bt, dt;
        let qt = tt.node(jt),
          Wt = Kt[jt];
        if (qt && qt.rankdir && qt._dagreClusterSubgraph && Wt) {
          let Kt = qt._dagreClusterSubgraph,
            Dt = null != (bt = qt.x) ? bt : 0,
            Qt = null != (dt = qt.y) ? dt : 0,
            Ct = (Wt.minX + Wt.maxX) / 2,
            Jt = (Wt.nd + Wt.od) / 2;
          Kt.nodes().forEach((bt => {
            if (bt === jt) return;
            let dt = Kt.node(bt),
              qt = tt.node(bt);
            if (qt && dt && "number" == typeof dt.x && "number" == typeof dt.y) {
              let tt = dt.x - Ct,
                jt = dt.y - Jt;
              qt.x = Dt + tt, qt.y = Qt + jt
            }
          })), delete qt._dagreClusterSubgraph
        }
      }))
    }

    function ob(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var qt, Kt;
      let Wt = !1 !== (null == bt ? void 0 : bt.useDynamic),
        Dt = Wt && null != (qt = null == dt ? void 0 : dt.graph) ? qt : null,
        Qt = Wt && null != (Kt = null == dt ? void 0 : dt.rawNodes) ? Kt : null;
      jt("    makeSpaceForEdgeLabels", (() => function(tt) {
        let jt = tt.graph();
        jt.ranksep /= 2, tt.edges().forEach((bt => {
          var dt;
          let qt = tt.edge(bt);
          qt.minlen *= 2, "c" !== (null != (dt = qt.labelpos) ? dt : "r").toLowerCase() && ("TB" === jt.rankdir || "BT" === jt.rankdir ? qt.width += qt.labeloffset : qt.height += qt.labeloffset)
        }))
      }(tt))), jt("    removeSelfEdges", (() => function(tt) {
        tt.edges().forEach((jt => {
          if (jt.v === jt.w) {
            let bt = tt.node(jt.v);
            bt.selfEdges || (bt.selfEdges = []), bt.selfEdges.push({
              e: jt,
              label: tt.edge(jt)
            }), tt.removeEdge(jt)
          }
        }))
      }(tt))), jt("    acyclic", (() => Ij(tt, Dt))), jt("    nestingGraph.run", (() => hj(tt))), jt("    rank", (() => ej(gt(tt)))), jt("    injectEdgeLabelProxies", (() => function(tt) {
        tt.edges().forEach((jt => {
          let bt = tt.edge(jt);
          if (bt.width && bt.height) {
            let bt = tt.node(jt.v),
              dt = {
                rank: (tt.node(jt.w).rank - bt.rank) / 2 + bt.rank,
                e: jt
              };
            ut(tt, "edge-proxy", dt, "_ep")
          }
        }))
      }(tt))), jt("    removeEmptyRanks", (() => function(tt) {
        let jt = tt.nodes().map((jt => tt.node(jt).rank)).filter((tt => void 0 !== tt)),
          bt = Lt(Math.min, jt),
          dt = [];
        tt.nodes().forEach((jt => {
          let qt = tt.node(jt).rank - bt;
          dt[qt] || (dt[qt] = []), dt[qt].push(jt)
        }));
        let qt = 0,
          Kt = tt.graph().nodeRankFactor;
        Array.from(dt).forEach(((jt, bt) => {
          void 0 === jt && bt % Kt !== 0 ? --qt : void 0 !== jt && qt && jt.forEach((jt => tt.node(jt).rank += qt))
        }))
      }(tt))), jt("    nestingGraph.cleanup", (() => function(tt) {
        let jt = tt.graph();
        tt.removeNode(jt.nestingRoot), delete jt.nestingRoot, tt.edges().forEach((jt => {
          tt.edge(jt).nestingEdge && tt.removeEdge(jt)
        }))
      }(tt))), jt("    normalizeRanks", (() => function(tt) {
        let jt = tt.nodes().map((jt => {
            let bt = tt.node(jt).rank;
            return void 0 === bt ? Number.MAX_VALUE : bt
          })),
          bt = Lt(Math.min, jt);
        tt.nodes().forEach((jt => {
          let dt = tt.node(jt);
          Object.hasOwn(dt, "rank") && (dt.rank -= bt)
        }))
      }(tt))), jt("    assignRankMinMax", (() => function(tt) {
        let jt = 0;
        tt.nodes().forEach((bt => {
          let dt = tt.node(bt);
          dt.borderTop && (dt.minRank = tt.node(dt.borderTop).rank, dt.maxRank = tt.node(dt.borderBottom).rank, jt = Math.max(jt, dt.maxRank))
        })), tt.graph().maxRank = jt
      }(tt))), jt("    removeEdgeLabelProxies", (() => function(tt) {
        tt.nodes().forEach((jt => {
          let bt = tt.node(jt);
          if ("edge-proxy" === bt.dummy) {
            let dt = bt;
            tt.edge(dt.e).labelRank = bt.rank, tt.removeNode(jt)
          }
        }))
      }(tt))), jt("    normalize.run", (() => Tj(tt))), jt("    parentDummyChains", (() => xj(tt))), jt("    addBorderSegments", (() => Pj(tt))), jt("    order", (() => db(tt, bt, Qt))), jt("    insertSelfEdges", (() => function(tt) {
        Et(tt).forEach((jt => {
          let bt = 0;
          jt.forEach(((jt, dt) => {
            let qt = tt.node(jt);
            "number" != typeof qt.rank && (qt.rank = 0), qt.order = dt + bt, (qt.selfEdges || []).forEach((jt => {
              ut(tt, "selfedge", {
                width: jt.label.width,
                height: jt.label.height,
                rank: qt.rank,
                order: dt + ++bt,
                e: jt.e,
                edgeLabel: jt.label
              }, "_se"), (!Array.isArray(jt.label.points) || 7 !== jt.label.points.length) && (jt.label.points = [{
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
            })), delete qt.selfEdges
          }))
        }))
      }(tt))), jt("    adjustCoordinateSystem", (() => function(tt) {
        var jt;
        let bt = null == (jt = tt.graph().rankdir) ? void 0 : jt.toLowerCase();
        ("lr" === bt || "rl" === bt) && Xj(tt)
      }(tt))), jt("    position", (() => Vb(tt, bt.corePath))), jt("    positionSelfEdges", (() => function(tt) {
        tt.nodes().forEach((jt => {
          let bt = tt.node(jt),
            dt = tt => "number" == typeof tt && isFinite(tt);
          if ("selfedge" === bt.dummy) {
            let qt = bt,
              Kt = tt.node(qt.e.v),
              Wt = dt(null == Kt ? void 0 : Kt.x) ? Kt.x : 0,
              Dt = dt(null == Kt ? void 0 : Kt.y) ? Kt.y : 0,
              Qt = dt(null == Kt ? void 0 : Kt.width) ? Kt.width : 0,
              Ct = dt(null == Kt ? void 0 : Kt.height) ? Kt.height : 0,
              Jt = dt(bt.x) ? bt.x : Wt,
              Vt = dt(bt.y) ? bt.y : Dt,
              pt = Qt / 2,
              It = Ct / 2;
            qt.edgeLabel.points = [{
              x: Jt + pt,
              y: Vt - It
            }, {
              x: Jt + pt,
              y: Vt - It
            }, {
              x: Jt,
              y: Vt
            }, {
              x: Jt - pt,
              y: Vt + It
            }, {
              x: Jt - pt,
              y: Vt + It
            }, {
              x: Jt,
              y: Vt
            }, {
              x: Jt,
              y: Vt
            }], qt.edgeLabel.x = Jt, qt.edgeLabel.y = Vt, tt.setEdge(qt.e, qt.edgeLabel), tt.removeNode(jt)
          } else bt && Array.isArray(bt.selfEdges) && bt.selfEdges.forEach((tt => {
            if (!Array.isArray(tt.label.points) || 7 !== tt.label.points.length) {
              let jt = dt(bt.x) ? bt.x : 0,
                qt = dt(bt.y) ? bt.y : 0,
                Kt = (dt(bt.width) ? bt.width : 0) / 2,
                Wt = (dt(bt.height) ? bt.height : 0) / 2;
              tt.label.points = [{
                x: jt + Kt,
                y: qt - Wt
              }, {
                x: jt + Kt,
                y: qt - Wt
              }, {
                x: jt,
                y: qt
              }, {
                x: jt - Kt,
                y: qt + Wt
              }, {
                x: jt - Kt,
                y: qt + Wt
              }, {
                x: jt,
                y: qt
              }, {
                x: jt,
                y: qt
              }]
            }
          }))
        }))
      }(tt)));
      let Ct = JSON.parse(JSON.stringify(tt._nodes));
      return jt("    removeBorderNodes", (() => function(tt) {
        tt.nodes().forEach((jt => {
          if (tt.children(jt).length) {
            let bt = tt.node(jt),
              dt = tt.node(bt.borderTop),
              qt = tt.node(bt.borderBottom),
              Kt = tt.node(bt.borderLeft[bt.borderLeft.length - 1]),
              Wt = tt.node(bt.borderRight[bt.borderRight.length - 1]);
            bt.width = Math.abs(Wt.x - Kt.x), bt.height = Math.abs(qt.y - dt.y), bt.x = Kt.x + bt.width / 2, bt.y = dt.y + bt.height / 2
          }
        })), tt.nodes().forEach((jt => {
          "border" === tt.node(jt).dummy && tt.removeNode(jt)
        }))
      }(tt))), jt("    normalize.undo", (() => function(tt) {
        tt.graph().dummyChains.forEach((jt => {
          let bt, dt = tt.node(jt),
            qt = dt.edgeLabel;
          for (tt.setEdge(dt.edgeObj, qt); dt.dummy;) bt = tt.successors(jt)[0], tt.removeNode(jt), qt.points.push({
            x: dt.x,
            y: dt.y
          }), "edge-label" === dt.dummy && (qt.x = dt.x, qt.y = dt.y, qt.width = dt.width, qt.height = dt.height), jt = bt, dt = tt.node(jt)
        }))
      }(tt))), jt("    fixupEdgeLabelCoords", (() => function(tt) {
        tt.edges().forEach((jt => {
          let bt = tt.edge(jt);
          if (Object.hasOwn(bt, "x")) switch (("l" === bt.labelpos || "r" === bt.labelpos) && (bt.width -= bt.labeloffset), bt.labelpos) {
            case "l":
              bt.x -= bt.width / 2 + bt.labeloffset;
              break;
            case "r":
              bt.x += bt.width / 2 + bt.labeloffset
          }
        }))
      }(tt))), jt("    undoCoordinateSystem", (() => gj(tt))), jt("    translateGraph", (() => function(tt) {
        let jt = Number.POSITIVE_INFINITY,
          bt = 0,
          dt = Number.POSITIVE_INFINITY,
          qt = 0,
          Kt = tt.graph(),
          Wt = Kt.marginx || 0,
          Dt = Kt.marginy || 0;

        function Qt(tt) {
          let Kt = tt.x,
            Wt = tt.y,
            Dt = tt.width,
            Qt = tt.height;
          jt = Math.min(jt, Kt - Dt / 2), bt = Math.max(bt, Kt + Dt / 2), dt = Math.min(dt, Wt - Qt / 2), qt = Math.max(qt, Wt + Qt / 2)
        }
        tt.nodes().forEach((jt => Qt(tt.node(jt)))), tt.edges().forEach((jt => {
          let bt = tt.edge(jt);
          Object.hasOwn(bt, "x") && Qt(bt)
        })), jt -= Wt, dt -= Dt, tt.nodes().forEach((bt => {
          let qt = tt.node(bt);
          qt.x -= jt, qt.y -= dt
        })), tt.edges().forEach((bt => {
          let qt = tt.edge(bt);
          qt.points.forEach((tt => {
            tt.x -= jt, tt.y -= dt
          })), Object.hasOwn(qt, "x") && (qt.x -= jt), Object.hasOwn(qt, "y") && (qt.y -= dt)
        })), Kt.width = bt - jt + Wt, Kt.height = qt - dt + Dt
      }(tt))), jt("    assignNodeIntersects", (() => function(tt) {
        tt.edges().forEach((jt => {
          if (jt.v === jt.w) return;
          let bt, dt, qt = tt.edge(jt),
            Kt = tt.node(jt.v),
            Wt = tt.node(jt.w);
          qt.points ? (bt = qt.points[0], dt = qt.points[qt.points.length - 1]) : (qt.points = [], bt = Wt, dt = Kt), qt.points.unshift(Xt(Kt, bt)), qt.points.push(Xt(Wt, dt))
        }))
      }(tt))), jt("    reversePoints", (() => function(tt) {
        tt.edges().forEach((jt => {
          let bt = tt.edge(jt);
          bt.reversed && bt.points.reverse()
        }))
      }(tt))), jt("    acyclic.undo", (() => function(tt) {
        tt.edges().forEach((jt => {
          let bt = tt.edge(jt);
          if (bt.reversed) {
            tt.removeEdge(jt);
            let dt = bt.forwardName;
            delete bt.reversed, delete bt.forwardName, tt.setEdge(jt.w, jt.v, bt, dt)
          }
        }))
      }(tt))), {
        graph: tt,
        rawNodes: Ct
      }
    }

    function rb(tt, jt) {
      tt.nodes().forEach((bt => {
        let dt = tt.node(bt),
          qt = jt.node(bt);
        dt && (dt.x = qt.x, dt.y = qt.y, dt.order = qt.order, dt.rank = qt.rank, jt.children(bt).length && (dt.width = qt.width, dt.height = qt.height))
      })), tt.edges().forEach((bt => {
        let dt = tt.edge(bt),
          qt = jt.edge(bt);
        dt.points = qt.points, Object.hasOwn(qt, "x") && (dt.x = qt.x, dt.y = qt.y)
      })), tt.graph().width = jt.graph().width, tt.graph().height = jt.graph().height
    }
    var ib = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Rb = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      zb = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      lb = ["width", "height", "rank"],
      Bb = {
        width: 0,
        height: 0
      },
      Yb = ["minlen", "weight", "width", "height", "labeloffset"],
      Nb = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      vb = ["labelpos"];

    function Ob(tt) {
      let jt = new Pt({
          multigraph: !0,
          compound: !0
        }),
        bt = Mb(tt.graph());
      return jt.setGraph(Object.assign({}, Rb, Sb(bt, ib), bj(bt, zb))), tt.nodes().forEach((bt => {
        let dt = Sb(Mb(tt.node(bt)), lb);
        Object.keys(Bb).forEach((tt => {
          void 0 === dt[tt] && (dt[tt] = Bb[tt])
        })), jt.setNode(bt, dt);
        let qt = tt.parent(bt);
        void 0 !== qt && jt.setParent(bt, qt)
      })), tt.edges().forEach((bt => {
        let dt = Mb(tt.edge(bt));
        jt.setEdge(bt, Object.assign({}, Nb, Sb(dt, Yb), bj(dt, vb)))
      })), jt
    }

    function Sb(tt, jt) {
      return dj(bj(tt, jt), Number)
    }

    function Mb(tt) {
      let jt = {};
      return tt && Object.entries(tt).forEach((tt => {
        let [bt, dt] = tt;
        "string" == typeof bt && (bt = bt.toLowerCase()), jt[bt] = dt
      })), jt
    }

    function Hb(tt) {
      let jt = Et(tt),
        bt = new Pt({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return tt.nodes().forEach((jt => {
        bt.setNode(jt, {
          label: jt
        }), bt.setParent(jt, "layer" + tt.node(jt).rank)
      })), tt.edges().forEach((tt => bt.setEdge(tt.v, tt.w, {}, tt.name))), jt.forEach(((tt, jt) => {
        let dt = "layer" + jt;
        bt.setNode(dt, {
          rank: "same"
        }), tt.reduce(((tt, jt) => (bt.setEdge(tt, jt, {
          style: "invis"
        }), jt)))
      })), bt
    }
    var cb = {
        time: ft,
        notime: wt
      },
      sb = {
        graphlib: Kt,
        version: Wj,
        layout: Ib,
        debug: Hb,
        util: {
          time: ft,
          notime: wt
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);