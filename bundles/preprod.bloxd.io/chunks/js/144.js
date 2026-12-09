/*! For license information please see 8wx45.144.92a80eff.chunk.js.LICENSE.txt */
export const id = 144;
export const ids = [144];
export const modules = {
  8809: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Graph: () => Zt,
      debug: () => dh,
      default: () => uh,
      graphlib: () => At,
      layout: () => fh,
      util: () => Wh,
      version: () => bp
    });
    var Lt = Object.defineProperty,
      Rt = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? Lt(tt, pt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: ht
      }) : tt[pt] = ht)(tt, "symbol" != typeof pt ? pt + "" : pt, ht),
      At = {};
    ((tt, pt) => {
      for (var ht in pt) Lt(tt, ht, {
        get: pt[ht],
        enumerable: !0
      })
    })(At, {
      Graph: () => Zt,
      alg: () => it
    });
    var bt = Object.defineProperty,
      Ut = (tt, pt) => {
        for (var ht in pt) bt(tt, ht, {
          get: pt[ht],
          enumerable: !0
        })
      },
      Gt = class {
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
        setNodes(tt, pt) {
          return tt.forEach((tt => {
            void 0 !== pt ? this.setNode(tt, pt) : this.setNode(tt)
          })), this
        }
        setNode(tt, pt) {
          return tt in this._nodes ? (arguments.length > 1 && (this._nodes[tt] = pt), this) : (this._nodes[tt] = arguments.length > 1 ? pt : this._defaultNodeLabelFn(tt), this._isCompound && (this._parent[tt] = "\0", this._children[tt] = {}, this._children["\0"][tt] = !0), this._in[tt] = {}, this._preds[tt] = {}, this._out[tt] = {}, this._sucs[tt] = {}, ++this._nodeCount, this)
        }
        node(tt) {
          return this._nodes[tt]
        }
        hasNode(tt) {
          return tt in this._nodes
        }
        removeNode(tt) {
          if (tt in this._nodes) {
            let pt = tt => this.removeEdge(this._edgeObjs[tt]);
            delete this._nodes[tt], this._isCompound && (this._removeFromParentsChildList(tt), delete this._parent[tt], this.children(tt).forEach((tt => {
              this.setParent(tt)
            })), delete this._children[tt]), Object.keys(this._in[tt]).forEach(pt), delete this._in[tt], delete this._preds[tt], Object.keys(this._out[tt]).forEach(pt), delete this._out[tt], delete this._sucs[tt], --this._nodeCount
          }
          return this
        }
        setParent(tt, pt) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === pt) pt = "\0";
          else {
            for (let ht = pt += ""; void 0 !== ht; ht = this.parent(ht))
              if (ht === tt) throw new Error("Setting " + pt + " as parent of " + tt + " would create a cycle");
            this.setNode(pt)
          }
          return this.setNode(tt), this._removeFromParentsChildList(tt), this._parent[tt] = pt, this._children[pt][tt] = !0, this
        }
        parent(tt) {
          if (this._isCompound) {
            let pt = this._parent[tt];
            if ("\0" !== pt) return pt
          }
        }
        children() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let pt = this._children[tt];
            if (pt) return Object.keys(pt)
          } else {
            if ("\0" === tt) return this.nodes();
            if (this.hasNode(tt)) return []
          }
          return []
        }
        predecessors(tt) {
          let pt = this._preds[tt];
          if (pt) return Object.keys(pt)
        }
        successors(tt) {
          let pt = this._sucs[tt];
          if (pt) return Object.keys(pt)
        }
        neighbors(tt) {
          let pt = this.predecessors(tt);
          if (pt) {
            let ht = new Set(pt),
              Lt = this.successors(tt);
            if (Lt)
              for (let tt of Lt) ht.add(tt);
            return Array.from(ht.values())
          }
        }
        isLeaf(tt) {
          var pt;
          let ht;
          return ht = this.isDirected() ? this.successors(tt) : this.neighbors(tt), 0 === (null != (pt = null == ht ? void 0 : ht.length) ? pt : 0)
        }
        filterNodes(tt) {
          let pt = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          pt.setGraph(this.graph()), Object.entries(this._nodes).forEach((ht => {
            let [Lt, Rt] = ht;
            tt(Lt) && pt.setNode(Lt, Rt)
          })), Object.values(this._edgeObjs).forEach((tt => {
            pt.hasNode(tt.v) && pt.hasNode(tt.w) && pt.setEdge(tt, this.edge(tt))
          }));
          let ht = {},
            Lt = tt => {
              let Rt = this.parent(tt);
              return !Rt || pt.hasNode(Rt) ? (ht[tt] = Rt, Rt) : Rt in ht ? ht[Rt] : Lt(Rt)
            };
          return this._isCompound && pt.nodes().forEach((tt => pt.setParent(tt, Lt(tt)))), pt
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
        setPath(tt, pt) {
          return tt.reduce(((tt, ht) => (void 0 !== pt ? this.setEdge(tt, ht, pt) : this.setEdge(tt, ht), ht))), this
        }
        setEdge(tt, pt, ht, Lt) {
          let Rt, At, bt, Ut, Gt = !1;
          "object" == typeof tt && null !== tt && "v" in tt ? (Rt = tt.v, At = tt.w, bt = tt.name, 2 === arguments.length && (Ut = pt, Gt = !0)) : (Rt = tt, At = pt, bt = Lt, arguments.length > 2 && (Ut = ht, Gt = !0)), Rt = "" + Rt, At = "" + At, void 0 !== bt && (bt = "" + bt);
          let kt = mt(this._isDirected, Rt, At, bt);
          if (kt in this._edgeLabels) return Gt && (this._edgeLabels[kt] = Ut), this;
          if (void 0 !== bt && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Rt), this.setNode(At), this._edgeLabels[kt] = Gt ? Ut : this._defaultEdgeLabelFn(Rt, At, bt);
          let Tt = function(tt, pt, ht, Lt) {
            let Rt = "" + pt,
              At = "" + ht;
            if (!tt && Rt > At) {
              let tt = Rt;
              Rt = At, At = tt
            }
            let bt = {
              v: Rt,
              w: At
            };
            return Lt && (bt.name = Lt), bt
          }(this._isDirected, Rt, At, bt);
          return Rt = Tt.v, At = Tt.w, Object.freeze(Tt), this._edgeObjs[kt] = Tt, et(this._preds[At], Rt), et(this._sucs[Rt], At), this._in[At][kt] = Tt, this._out[Rt][kt] = Tt, this._edgeCount++, this
        }
        edge(tt, pt, ht) {
          let Lt = 1 === arguments.length ? Tt(this._isDirected, tt) : mt(this._isDirected, tt, pt, ht);
          return this._edgeLabels[Lt]
        }
        edgeAsObj(tt, pt, ht) {
          let Lt = 1 === arguments.length ? this.edge(tt) : this.edge(tt, pt, ht);
          return "object" != typeof Lt || null === Lt ? {
            label: Lt
          } : Lt
        }
        hasEdge(tt, pt, ht) {
          return (1 === arguments.length ? Tt(this._isDirected, tt) : mt(this._isDirected, tt, pt, ht)) in this._edgeLabels
        }
        removeEdge(tt, pt, ht) {
          let Lt = 1 === arguments.length ? Tt(this._isDirected, tt) : mt(this._isDirected, tt, pt, ht),
            Rt = this._edgeObjs[Lt];
          if (Rt) {
            let tt = Rt.v,
              pt = Rt.w;
            delete this._edgeLabels[Lt], delete this._edgeObjs[Lt], kt(this._preds[pt], tt), kt(this._sucs[tt], pt), delete this._in[pt][Lt], delete this._out[tt][Lt], this._edgeCount--
          }
          return this
        }
        inEdges(tt, pt) {
          return this.isDirected() ? this.filterEdges(this._in[tt], tt, pt) : this.nodeEdges(tt, pt)
        }
        outEdges(tt, pt) {
          return this.isDirected() ? this.filterEdges(this._out[tt], tt, pt) : this.nodeEdges(tt, pt)
        }
        nodeEdges(tt, pt) {
          if (tt in this._nodes) return this.filterEdges({
            ...this._in[tt],
            ...this._out[tt]
          }, tt, pt)
        }
        _removeFromParentsChildList(tt) {
          delete this._children[this._parent[tt]][tt]
        }
        filterEdges(tt, pt, ht) {
          if (!tt) return;
          let Lt = Object.values(tt);
          return ht ? Lt.filter((tt => tt.v === pt && tt.w === ht || tt.v === ht && tt.w === pt)) : Lt
        }
      };

    function et(tt, pt) {
      tt[pt] ? tt[pt]++ : tt[pt] = 1
    }

    function kt(tt, pt) {
      void 0 !== tt[pt] && !--tt[pt] && delete tt[pt]
    }

    function mt(tt, pt, ht, Lt) {
      let Rt = "" + pt,
        At = "" + ht;
      if (!tt && Rt > At) {
        let tt = Rt;
        Rt = At, At = tt
      }
      return Rt + "\x01" + At + "\x01" + (void 0 === Lt ? "\0" : Lt)
    }

    function Tt(tt, pt) {
      return mt(tt, pt.v, pt.w, pt.name)
    }

    function Ot(tt) {
      let pt = {
          options: {
            directed: tt.isDirected(),
            multigraph: tt.isMultigraph(),
            compound: tt.isCompound()
          },
          nodes: rt(tt),
          edges: ft(tt)
        },
        ht = tt.graph();
      return void 0 !== ht && (pt.value = structuredClone(ht)), pt
    }

    function rt(tt) {
      return tt.nodes().map((pt => {
        let ht = tt.node(pt),
          Lt = tt.parent(pt),
          Rt = {
            v: pt
          };
        return void 0 !== ht && (Rt.value = ht), void 0 !== Lt && (Rt.parent = Lt), Rt
      }))
    }

    function ft(tt) {
      return tt.edges().map((pt => {
        let ht = tt.edge(pt),
          Lt = {
            v: pt.v,
            w: pt.w
          };
        return void 0 !== pt.name && (Lt.name = pt.name), void 0 !== ht && (Lt.value = ht), Lt
      }))
    }

    function Kt(tt) {
      let pt = new Gt(tt.options);
      return void 0 !== tt.value && pt.setGraph(tt.value), tt.nodes.forEach((tt => {
        pt.setNode(tt.v, tt.value), tt.parent && pt.setParent(tt.v, tt.parent)
      })), tt.edges.forEach((tt => {
        pt.setEdge({
          v: tt.v,
          w: tt.w,
          name: tt.name
        }, tt.value)
      })), pt
    }
    Ut({}, {
      read: () => Kt,
      write: () => Ot
    });
    var it = {};
    Ut(it, {
      CycleException: () => Xt,
      bellmanFord: () => ot,
      components: () => It,
      dijkstra: () => Bt,
      dijkstraAll: () => Dt,
      findCycles: () => Ct,
      floydWarshall: () => lt,
      isAcyclic: () => dt,
      postorder: () => gt,
      preorder: () => Ft,
      prim: () => nt,
      shortestPaths: () => vt,
      tarjan: () => Mt,
      topsort: () => st
    });
    var qt = () => 1;

    function ot(tt, pt, ht, Lt) {
      return function(tt, pt, ht, Lt) {
        let Rt, At = {},
          bt = 0,
          Ut = tt.nodes(),
          Gt = function(tt) {
            let pt = At[tt.v],
              Lt = At[tt.w];
            if (!pt || !Lt) return;
            let bt = ht(tt);
            pt.LO + bt < Lt.LO && (At[tt.w] = {
              LO: pt.LO + bt,
              predecessor: tt.v
            }, Rt = !0)
          },
          et = function() {
            Ut.forEach((function(tt) {
              Lt(tt).forEach((function(pt) {
                let ht = pt.v === tt ? pt.v : pt.w,
                  Lt = ht === pt.v ? pt.w : pt.v;
                Gt({
                  v: ht,
                  w: Lt
                })
              }))
            }))
          };
        Ut.forEach((function(tt) {
          let ht = tt === pt ? 0 : Number.POSITIVE_INFINITY;
          At[tt] = {
            LO: ht,
            predecessor: ""
          }
        }));
        let kt = Ut.length;
        for (let mt = 1; mt < kt && (Rt = !1, bt++, et(), Rt); mt++);
        if (bt === kt - 1 && (Rt = !1, et(), Rt)) throw new Error("The graph contains a negative weight cycle");
        return At
      }(tt, String(pt), ht || qt, Lt || function(pt) {
        var ht;
        return null != (ht = tt.outEdges(pt)) ? ht : []
      })
    }

    function It(tt) {
      let pt, ht = {},
        Lt = [];

      function Rt(Lt) {
        var At, bt;
        Lt in ht || (ht[Lt] = !0, pt.push(Lt), null == (At = tt.successors(Lt)) || At.forEach(Rt), null == (bt = tt.predecessors(Lt)) || bt.forEach(Rt))
      }
      return tt.nodes().forEach((function(tt) {
        pt = [], Rt(tt), pt.length && Lt.push(pt)
      })), Lt
    }
    var Qt = class {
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
          let pt = this._keyIndices[tt];
          if (void 0 !== pt) return this._arr[pt].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(tt, pt) {
          let ht = this._keyIndices,
            Lt = String(tt);
          if (!(Lt in ht)) {
            let tt = this._arr,
              Rt = tt.length;
            return ht[Lt] = Rt, tt.push({
              key: Lt,
              priority: pt
            }), this._decrease(Rt), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let tt = this._arr.pop();
          return delete this._keyIndices[tt.key], this._heapify(0), tt.key
        }
        decrease(tt, pt) {
          let ht = this._keyIndices[tt];
          if (void 0 === ht) throw new Error(`Key not found: ${tt}`);
          let Lt = this._arr[ht].priority;
          if (pt > Lt) throw new Error(`New priority is greater than current priority. Key: ${tt} Old: ${Lt} New: ${pt}`);
          this._arr[ht].priority = pt, this._decrease(ht)
        }
        _heapify(tt) {
          let pt = this._arr,
            ht = 2 * tt,
            Lt = ht + 1,
            Rt = tt;
          ht < pt.length && (Rt = pt[ht].priority < pt[Rt].priority ? ht : Rt, Lt < pt.length && (Rt = pt[Lt].priority < pt[Rt].priority ? Lt : Rt), Rt !== tt && (this._swap(tt, Rt), this._heapify(Rt)))
        }
        _decrease(tt) {
          let pt, ht = this._arr,
            Lt = ht[tt].priority;
          for (; 0 !== tt && (pt = tt >> 1, !(ht[pt].priority < Lt));) this._swap(tt, pt), tt = pt
        }
        _swap(tt, pt) {
          let ht = this._arr,
            Lt = this._keyIndices,
            Rt = ht[tt],
            At = ht[pt];
          ht[tt] = At, ht[pt] = Rt, Lt[At.key] = tt, Lt[Rt.key] = pt
        }
      },
      Yt = () => 1;

    function Bt(tt, pt, ht, Lt) {
      return function(tt, pt, ht, Lt) {
        let Rt, At, bt = {},
          Ut = new Qt,
          Gt = function(tt) {
            let pt = tt.v !== Rt ? tt.v : tt.w,
              Lt = bt[pt];
            if (!Lt) return;
            let Gt = ht(tt),
              et = At.LO + Gt;
            if (Gt < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + tt + " Weight: " + Gt);
            et < Lt.LO && (Lt.LO = et, Lt.predecessor = Rt, Ut.decrease(pt, et))
          };
        for (tt.nodes().forEach((function(tt) {
            let ht = tt === pt ? 0 : Number.POSITIVE_INFINITY;
            bt[tt] = {
              LO: ht,
              predecessor: ""
            }, Ut.add(tt, ht)
          })); Ut.size() > 0;) {
          Rt = Ut.removeMin();
          let tt = bt[Rt];
          if (!tt || tt.LO === Number.POSITIVE_INFINITY) break;
          At = tt, Lt(Rt).forEach(Gt)
        }
        return bt
      }(tt, String(pt), ht || Yt, Lt || function(pt) {
        var ht;
        return null != (ht = tt.outEdges(pt)) ? ht : []
      })
    }

    function Dt(tt, pt, ht) {
      return tt.nodes().reduce((function(Lt, Rt) {
        return Lt[Rt] = Bt(tt, Rt, pt, ht), Lt
      }), {})
    }

    function Mt(tt) {
      let pt = 0,
        ht = [],
        Lt = {},
        Rt = [];

      function At(bt) {
        var Ut;
        let Gt = Lt[bt] = {
          onStack: !0,
          lowlink: pt,
          index: pt++
        };
        if (ht.push(bt), null == (Ut = tt.successors(bt)) || Ut.forEach((function(tt) {
            if (tt in Lt) {
              let pt = Lt[tt];
              null != pt && pt.onStack && (Gt.lowlink = Math.min(Gt.lowlink, pt.index))
            } else {
              At(tt);
              let pt = Lt[tt];
              pt && (Gt.lowlink = Math.min(Gt.lowlink, pt.lowlink))
            }
          })), Gt.lowlink === Gt.index) {
          let tt, pt = [];
          do {
            tt = ht.pop();
            let Rt = Lt[tt];
            Rt && (Rt.onStack = !1), pt.push(tt)
          } while (bt !== tt);
          Rt.push(pt)
        }
      }
      return tt.nodes().forEach((function(tt) {
        tt in Lt || At(tt)
      })), Rt
    }

    function Ct(tt) {
      return Mt(tt).filter((function(pt) {
        var ht;
        let Lt = pt[0];
        return !!Lt && (pt.length > 1 || 1 === pt.length && (null != (ht = tt.outEdges(Lt, Lt)) ? ht : []).length > 0)
      }))
    }
    var jt = () => 1;

    function lt(tt, pt, ht) {
      return function(tt, pt, ht) {
        let Lt = {},
          Rt = tt.nodes();
        return Rt.forEach((function(tt) {
          let At = {};
          Lt[tt] = At, At[tt] = {
            LO: 0,
            predecessor: ""
          }, Rt.forEach((function(pt) {
            tt !== pt && (At[pt] = {
              LO: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), ht(tt).forEach((function(ht) {
            let Lt = ht.v === tt ? ht.w : ht.v,
              Rt = pt(ht);
            At[Lt] = {
              LO: Rt,
              predecessor: tt
            }
          }))
        })), Rt.forEach((function(tt) {
          let pt = Lt[tt];
          pt && Rt.forEach((function(ht) {
            let At = Lt[ht];
            At && Rt.forEach((function(ht) {
              let Lt = At[tt],
                Rt = pt[ht],
                bt = At[ht];
              if (Lt && Rt && bt) {
                let tt = Lt.LO + Rt.LO;
                tt < bt.LO && (bt.LO = tt, bt.predecessor = Rt.predecessor)
              }
            }))
          }))
        })), Lt
      }(tt, pt || jt, ht || function(pt) {
        var ht;
        return null != (ht = tt.outEdges(pt)) ? ht : []
      })
    }
    var Xt = class extends Error {
      constructor(tt) {
        super(tt), this.name = "CycleException"
      }
    };

    function st(tt) {
      let pt = {},
        ht = {},
        Lt = [];
      if (tt.sinks().forEach((function Rt(At) {
          var bt;
          if (At in ht) throw new Xt;
          At in pt || (ht[At] = !0, pt[At] = !0, null == (bt = tt.predecessors(At)) || bt.forEach(Rt), delete ht[At], Lt.push(At))
        })), Object.keys(pt).length !== tt.nodeCount()) throw new Xt;
      return Lt
    }

    function dt(tt) {
      try {
        st(tt)
      } catch (pt) {
        if (pt instanceof Xt) return !1;
        throw pt
      }
      return !0
    }

    function Wt(tt, pt, ht, Lt, Rt) {
      Array.isArray(pt) || (pt = [pt]);
      let At = pt => {
          var ht;
          return null != (ht = tt.isDirected() ? tt.successors(pt) : tt.neighbors(pt)) ? ht : []
        },
        bt = {};
      return pt.forEach((function(pt) {
        if (!tt.hasNode(pt)) throw new Error("Graph does not have node: " + pt);
        Rt = ut(tt, pt, "post" === ht, bt, At, Lt, Rt)
      })), Rt
    }

    function ut(tt, pt, ht, Lt, Rt, At, bt) {
      return pt in Lt || (Lt[pt] = !0, ht || (bt = At(bt, pt)), Rt(pt).forEach((function(pt) {
        bt = ut(tt, pt, ht, Lt, Rt, At, bt)
      })), ht && (bt = At(bt, pt))), bt
    }

    function Pt(tt, pt, ht) {
      return Wt(tt, pt, ht, (function(tt, pt) {
        return tt.push(pt), tt
      }), [])
    }

    function gt(tt, pt) {
      return Pt(tt, pt, "post")
    }

    function Ft(tt, pt) {
      return Pt(tt, pt, "pre")
    }

    function nt(tt, pt) {
      var ht;
      let Lt, Rt = new Gt,
        At = {},
        bt = new Qt;

      function Ut(tt) {
        let ht = tt.v === Lt ? tt.w : tt.v,
          Rt = bt.priority(ht);
        if (void 0 !== Rt) {
          let Ut = pt(tt);
          Ut < Rt && (At[ht] = Lt, bt.decrease(ht, Ut))
        }
      }
      if (0 === tt.nodeCount()) return Rt;
      tt.nodes().forEach((function(tt) {
        bt.add(tt, Number.POSITIVE_INFINITY), Rt.setNode(tt)
      }));
      let et = tt.nodes()[0];
      void 0 !== et && bt.decrease(et, 0);
      let kt = !1;
      for (; bt.size() > 0;) {
        if (Lt = bt.removeMin(), Lt in At) Rt.setEdge(Lt, At[Lt]);
        else {
          if (kt) throw new Error("Input graph is not connected: " + tt);
          kt = !0
        }
        null == (ht = tt.nodeEdges(Lt)) || ht.forEach(Ut)
      }
      return Rt
    }

    function vt(tt, pt, ht, Lt) {
      return function(tt, pt, ht, Lt) {
        if (void 0 === ht) return Bt(tt, pt, ht, Lt);
        let Rt = !1,
          At = tt.nodes();
        for (let bt = 0; bt < At.length; bt++) {
          let Ut = At[bt];
          if (void 0 === Ut) continue;
          let Gt = Lt(Ut);
          for (let tt = 0; tt < Gt.length; tt++) {
            let pt = Gt[tt];
            if (!pt) continue;
            let Lt = pt.v === Ut ? pt.v : pt.w;
            ht({
              v: Lt,
              w: Lt === pt.v ? pt.w : pt.v
            }) < 0 && (Rt = !0)
          }
          if (Rt) return ot(tt, pt, ht, Lt)
        }
        return Bt(tt, pt, ht, Lt)
      }(tt, pt, ht, null != Lt ? Lt : pt => {
        var ht;
        return null != (ht = tt.outEdges(pt)) ? ht : []
      })
    }
    var Zt = Gt;

    function yt(tt, pt, ht, Lt) {
      let Rt = Lt;
      for (; tt.hasNode(Rt);) Rt = tp(Lt);
      return ht.dummy = pt, tt.setNode(Rt, ht), Rt
    }

    function Nt(tt) {
      let pt = new Zt({
        multigraph: tt.isMultigraph()
      }).setGraph(tt.graph());
      return tt.nodes().forEach((ht => {
        tt.children(ht).length || pt.setNode(ht, tt.node(ht))
      })), tt.edges().forEach((ht => {
        pt.setEdge(ht, tt.edge(ht))
      })), pt
    }

    function wt(tt, pt) {
      let ht, Lt, Rt = tt.x,
        At = tt.y,
        bt = pt.x - Rt,
        Ut = pt.y - At,
        Gt = tt.width / 2,
        et = tt.height / 2;
      if (!bt && !Ut) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Ut) * Gt > Math.abs(bt) * et ? (Ut < 0 && (et = -et), ht = et * bt / Ut, Lt = et) : (bt < 0 && (Gt = -Gt), ht = Gt, Lt = Gt * Ut / bt), {
        x: Rt + ht,
        y: At + Lt
      }
    }

    function xt(tt) {
      let pt = pp(zt(tt) + 1).map((() => []));
      return tt.nodes().forEach((ht => {
        let Lt = tt.node(ht),
          Rt = Lt.rank;
        void 0 !== Rt && (pt[Rt] || (pt[Rt] = []), pt[Rt][Lt.order] = ht)
      })), pt
    }

    function Ht(tt, pt, ht, Lt) {
      let Rt = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Rt.rank = ht, Rt.order = Lt), yt(tt, "border", Rt, pt)
    }
    var Vt = 65535;

    function ct(tt, pt) {
      if (pt.length > Vt) {
        let ht = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vt,
            ht = [];
          for (let Lt = 0; Lt < tt.length; Lt += pt) {
            let Rt = tt.slice(Lt, Lt + pt);
            ht.push(Rt)
          }
          return ht
        }(pt);
        return tt(...ht.map((pt => tt(...pt))))
      }
      return tt(...pt)
    }

    function zt(tt) {
      let pt = tt.nodes().map((pt => {
        let ht = tt.node(pt).rank;
        return void 0 === ht ? Number.MIN_VALUE : ht
      }));
      return ct(Math.max, pt)
    }

    function Et(tt, pt) {
      let ht = Date.now();
      try {
        return pt()
      } finally {
        console.log(tt + " time: " + (Date.now() - ht) + "ms")
      }
    }

    function St(tt, pt) {
      return pt()
    }
    var Jt = 0;

    function tp(tt) {
      return tt + "" + ++Jt
    }

    function pp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == pt && (pt = tt, tt = 0);
      let Lt = tt => tt < pt;
      ht < 0 && (Lt = tt => pt < tt);
      let Rt = [];
      for (let At = tt; Lt(At); At += ht) Rt.push(At);
      return Rt
    }

    function hp(tt, pt) {
      let ht = {};
      for (let Lt of pt) void 0 !== tt[Lt] && (ht[Lt] = tt[Lt]);
      return ht
    }

    function Lp(tt, pt) {
      let ht;
      return ht = "string" == typeof pt ? tt => tt[pt] : pt, Object.entries(tt).reduce(((tt, pt) => {
        let [Lt, Rt] = pt;
        return tt[Lt] = ht(Rt, Lt), tt
      }), {})
    }
    var Rp = "\0";

    function Ap(tt, pt, ht) {
      var Lt, Rt, At, bt, Ut, Gt;
      if (!(tt && pt && ht && "edge" === pt.dummy && "edge" === ht.dummy && pt.edgeObj && ht.edgeObj && tt[pt.edgeObj.v] && tt[ht.edgeObj.v] && tt[pt.edgeObj.w] && tt[ht.edgeObj.w])) return 0;
      let et = !0;
      pt.edgeObj.w === ht.edgeObj.w && (et = !1);
      let kt = et ? null != (Rt = null == (Lt = tt[pt.edgeObj.v]) ? void 0 : Lt.rank) ? Rt : NaN : null != (bt = null == (At = tt[pt.edgeObj.w]) ? void 0 : At.rank) ? bt : NaN,
        mt = Object.entries(tt).find((tt => {
          var ht, Lt;
          return (null == (ht = tt[1].edgeObj) ? void 0 : ht.v) === pt.edgeObj.v && (null == (Lt = tt[1].edgeObj) ? void 0 : Lt.w) === pt.edgeObj.w && tt[1].rank === kt
        })),
        Tt = Object.entries(tt).find((tt => {
          var pt, Lt;
          return (null == (pt = tt[1].edgeObj) ? void 0 : pt.v) === ht.edgeObj.v && (null == (Lt = tt[1].edgeObj) ? void 0 : Lt.w) === ht.edgeObj.w && tt[1].rank === kt
        }));
      if (!mt || !Tt) return 0;
      let Ot = null != (Ut = mt[1].order) ? Ut : NaN,
        rt = null != (Gt = Tt[1].order) ? Gt : NaN;
      return isNaN(Ot - rt) ? 0 : Ot - rt
    }
    var bp = "3.1.1";

    function Up(tt) {
      tt._prev._next = tt._next, tt._next._prev = tt._prev, delete tt._next, delete tt._prev
    }

    function Gp(tt, pt) {
      if ("_next" !== tt && "_prev" !== tt) return pt
    }
    var ep = class {
        constructor() {
          Rt(this, "_sentinel");
          let tt = {};
          tt._next = tt._prev = tt, this._sentinel = tt
        }
        dequeue() {
          let tt = this._sentinel,
            pt = tt._prev;
          if (pt !== tt) return Up(pt), pt
        }
        enqueue(tt) {
          let pt = this._sentinel;
          tt._prev && tt._next && Up(tt), tt._next = pt._next, pt._next._prev = tt, pt._next = tt, tt._prev = pt
        }
        toString() {
          let tt = [],
            pt = this._sentinel,
            ht = pt._prev;
          for (; ht !== pt;) tt.push(JSON.stringify(ht, Gp)), ht = ht._prev;
          return "[" + tt.join(", ") + "]"
        }
      },
      kp = () => 1;

    function mp(tt, pt) {
      if (tt.nodeCount() <= 1) return [];
      let ht = function(tt, pt) {
        let ht = new Zt,
          Lt = 0,
          Rt = 0;
        tt.nodes().forEach((tt => {
          ht.setNode(tt, {
            v: tt,
            in: 0,
            out: 0
          })
        })), tt.edges().forEach((tt => {
          let At = ht.edge(tt.v, tt.w) || 0,
            bt = pt(tt),
            Ut = At + bt;
          ht.setEdge(tt.v, tt.w, Ut);
          let Gt = ht.node(tt.v),
            et = ht.node(tt.w);
          Rt = Math.max(Rt, Gt.out += bt), Lt = Math.max(Lt, et.in += bt)
        }));
        let At = function(tt) {
            let pt = [];
            for (let ht = 0; ht < tt; ht++) pt.push(ht);
            return pt
          }(Rt + Lt + 3).map((() => new ep)),
          bt = Lt + 1;
        return ht.nodes().forEach((tt => {
          Op(At, bt, ht.node(tt))
        })), {
          graph: ht,
          buckets: At,
          zeroIdx: bt
        }
      }(tt, pt || kp);
      return function(tt, pt, ht) {
        var Lt;
        let Rt, At = [],
          bt = pt[pt.length - 1],
          Ut = pt[0];
        for (; tt.nodeCount();) {
          for (; Rt = Ut.dequeue();) Tp(tt, pt, ht, Rt);
          for (; Rt = bt.dequeue();) Tp(tt, pt, ht, Rt);
          if (tt.nodeCount())
            for (let bt = pt.length - 2; bt > 0; --bt)
              if (Rt = null == (Lt = pt[bt]) ? void 0 : Lt.dequeue(), Rt) {
                At = At.concat(Tp(tt, pt, ht, Rt, !0) || []);
                break
              }
        }
        return At
      }(ht.graph, ht.buckets, ht.zeroIdx).flatMap((pt => tt.outEdges(pt.v, pt.w) || []))
    }

    function Tp(tt, pt, ht, Lt, Rt) {
      let At = [],
        bt = Rt ? At : void 0;
      return (tt.inEdges(Lt.v) || []).forEach((Lt => {
        let bt = tt.edge(Lt),
          Ut = tt.node(Lt.v);
        Rt && At.push({
          v: Lt.v,
          w: Lt.w
        }), Ut.out -= bt, Op(pt, ht, Ut)
      })), (tt.outEdges(Lt.v) || []).forEach((Lt => {
        let Rt = tt.edge(Lt),
          At = Lt.w,
          bt = tt.node(At);
        bt.in -= Rt, Op(pt, ht, bt)
      })), tt.removeNode(Lt.v), bt
    }

    function Op(tt, pt, ht) {
      var Lt, Rt, At;
      ht.out ? ht.in ? null == (At = tt[ht.out - ht.in + pt]) || At.enqueue(ht) : null == (Rt = tt[tt.length - 1]) || Rt.enqueue(ht) : null == (Lt = tt[0]) || Lt.enqueue(ht)
    }

    function rp(tt, pt) {
      var ht;
      ("greedy" === tt.graph().acyclicer ? mp(tt, (ht = tt, tt => ht.edge(tt).weight)) : function(tt, pt) {
        let ht = [],
          Lt = {},
          Rt = {};

        function At(pt) {
          Object.hasOwn(Rt, pt) || (Rt[pt] = !0, Lt[pt] = !0, tt.outEdges(pt).forEach((tt => {
            Object.hasOwn(Lt, tt.w) ? ht.push(tt) : At(tt.w)
          })), delete Lt[pt])
        }

        function bt(At) {
          var Ut;
          Object.hasOwn(Rt, At) || (Rt[At] = !0, Lt[At] = !0, null == (Ut = tt.outEdges(At)) || Ut.forEach((Rt => {
            var Ut, Gt;
            Object.hasOwn(Lt, Rt.w) || (null == (Ut = pt.node(At)) ? void 0 : Ut.rank) > (null == (Gt = pt.node(Rt.w)) ? void 0 : Gt.rank) && function(tt, pt, ht) {
              let Lt = new Set;

              function Rt(pt) {
                var At;
                if (tt.sources().includes(pt)) return !0;
                Lt.add(pt);
                for (let bt of null != (At = tt.inEdges(pt)) ? At : [])
                  if ((bt.v !== ht.v || bt.w !== ht.w) && !Lt.has(bt.v) && Rt(bt.v)) return !0;
                return !1
              }
              return Rt(pt)
            }(tt, Rt.w, Rt) ? ht.push(Rt) : bt(Rt.w)
          })), delete Lt[At])
        }
        let Ut = At;
        return pt && "function" == typeof pt.node && (Ut = bt), tt.sources().forEach(Ut), tt.nodes().forEach(Ut), ht
      }(tt, null != pt ? pt : null)).forEach((pt => {
        let ht = tt.edge(pt);
        tt.removeEdge(pt), ht.forwardName = pt.name, ht.reversed = !0, tt.setEdge(pt.w, pt.v, ht, tp("rev"))
      }))
    }

    function fp(tt) {
      tt.graph().dummyChains = [], tt.edges().forEach((pt => function(tt, pt) {
        let ht, Lt, Rt, At = pt.v,
          bt = tt.node(At).rank,
          Ut = pt.w,
          Gt = tt.node(Ut).rank,
          et = pt.name,
          kt = tt.edge(pt),
          mt = kt.labelRank;
        if (Gt === bt + 1) return;
        for (tt.removeEdge(pt), Rt = 0, ++bt; bt < Gt; ++Rt, ++bt) kt.points = [], Lt = {
          width: 0,
          height: 0,
          edgeLabel: kt,
          edgeObj: pt,
          rank: bt
        }, ht = yt(tt, "edge", Lt, "_d"), bt === mt && (Lt.width = kt.width, Lt.height = kt.height, Lt.dummy = "edge-label", Lt.labelpos = kt.labelpos), tt.setEdge(At, ht, {
          weight: kt.weight
        }, et), 0 === Rt && tt.graph().dummyChains.push(ht), At = ht;
        tt.setEdge(At, Ut, {
          weight: kt.weight
        }, et)
      }(tt, pt)))
    }

    function Kp(tt) {
      let pt = {};
      tt.sources().forEach((function ht(Lt) {
        let Rt = tt.node(Lt);
        if (Object.hasOwn(pt, Lt)) return Rt.rank;
        pt[Lt] = !0;
        let At = tt.outEdges(Lt),
          bt = At ? At.map((pt => null == pt ? Number.POSITIVE_INFINITY : ht(pt.w) - tt.edge(pt).minlen)) : [],
          Ut = ct(Math.min, bt);
        return Ut === Number.POSITIVE_INFINITY && (Ut = 0), Rt.rank = Ut
      }))
    }

    function ip(tt, pt) {
      return tt.node(pt.w).rank - tt.node(pt.v).rank - tt.edge(pt).minlen
    }
    var qp = function(tt) {
      let pt = new Zt({
          directed: !1
        }),
        ht = tt.nodes();
      if (0 === ht.length) throw new Error("Graph must have at least one node");
      let Lt, Rt, At = ht[0],
        bt = tt.nodeCount();
      for (pt.setNode(At, {}); op(pt, tt) < bt && (Lt = Ip(pt, tt), Lt);) Rt = pt.hasNode(Lt.v) ? ip(tt, Lt) : -ip(tt, Lt), Qp(pt, tt, Rt);
      return pt
    };

    function op(tt, pt) {
      return tt.nodes().forEach((function ht(Lt) {
        let Rt = pt.nodeEdges(Lt);
        Rt && Rt.forEach((Rt => {
          let At = Rt.v,
            bt = Lt === At ? Rt.w : At;
          !tt.hasNode(bt) && !ip(pt, Rt) && (tt.setNode(bt, {}), tt.setEdge(Lt, bt, {}), ht(bt))
        }))
      })), tt.nodeCount()
    }

    function Ip(tt, pt) {
      return pt.edges().reduce(((ht, Lt) => {
        let Rt = Number.POSITIVE_INFINITY;
        return tt.hasNode(Lt.v) !== tt.hasNode(Lt.w) && (Rt = ip(pt, Lt)), Rt < ht[0] ? [Rt, Lt] : ht
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Qp(tt, pt, ht) {
      tt.nodes().forEach((tt => pt.node(tt).rank += ht))
    }
    var {
      preorder: Yp,
      postorder: Bp
    } = it, Dp = Mp;

    function Mp(tt) {
      tt = function(tt) {
        let pt = (new Zt).setGraph(tt.graph());
        return tt.nodes().forEach((ht => pt.setNode(ht, tt.node(ht)))), tt.edges().forEach((ht => {
          let Lt = pt.edge(ht.v, ht.w) || {
              weight: 0,
              minlen: 1
            },
            Rt = tt.edge(ht);
          pt.setEdge(ht.v, ht.w, {
            weight: Lt.weight + Rt.weight,
            minlen: Math.max(Lt.minlen, Rt.minlen)
          })
        })), pt
      }(tt), Kp(tt);
      let pt, ht, Lt = qp(tt);
      for (lp(Lt), Cp(Lt, tt); pt = sp(Lt);) ht = dp(Lt, tt, pt), Wp(Lt, tt, pt, ht)
    }

    function Cp(tt, pt) {
      let ht = Bp(tt, tt.nodes());
      ht = ht.slice(0, ht.length - 1), ht.forEach((ht => function(tt, pt, ht) {
        let Lt = tt.node(ht).parent,
          Rt = tt.edge(ht, Lt);
        Rt.cutvalue = jp(tt, pt, ht)
      }(tt, pt, ht)))
    }

    function jp(tt, pt, ht) {
      let Lt = tt.node(ht).parent,
        Rt = !0,
        At = pt.edge(ht, Lt),
        bt = 0;
      At || (Rt = !1, At = pt.edge(Lt, ht)), bt = At.weight;
      let Ut = pt.nodeEdges(ht);
      return Ut && Ut.forEach((At => {
        let Ut = At.v === ht,
          Gt = Ut ? At.w : At.v;
        if (Gt !== Lt) {
          let Lt = Ut === Rt,
            et = pt.edge(At).weight;
          if (bt += Lt ? et : -et, function(tt, pt, ht) {
              return tt.hasEdge(pt, ht)
            }(tt, ht, Gt)) {
            let pt = tt.edge(ht, Gt).cutvalue;
            bt += Lt ? -pt : pt
          }
        }
      })), bt
    }

    function lp(tt, pt) {
      arguments.length < 2 && (pt = tt.nodes()[0]), Xp(tt, {}, 1, pt)
    }

    function Xp(tt, pt, ht, Lt, Rt) {
      let At = ht,
        bt = tt.node(Lt);
      pt[Lt] = !0;
      let Ut = tt.neighbors(Lt);
      return Ut && Ut.forEach((Rt => {
        Object.hasOwn(pt, Rt) || (ht = Xp(tt, pt, ht, Rt, Lt))
      })), bt.low = At, bt.lim = ht++, Rt ? bt.parent = Rt : delete bt.parent, ht
    }

    function sp(tt) {
      return tt.edges().find((pt => tt.edge(pt).cutvalue < 0))
    }

    function dp(tt, pt, ht) {
      let Lt = ht.v,
        Rt = ht.w;
      pt.hasEdge(Lt, Rt) || (Lt = ht.w, Rt = ht.v);
      let At = tt.node(Lt),
        bt = tt.node(Rt),
        Ut = At,
        Gt = !1;
      return At.lim > bt.lim && (Ut = bt, Gt = !0), pt.edges().filter((pt => Gt === Pp(tt, tt.node(pt.v), Ut) && Gt !== Pp(tt, tt.node(pt.w), Ut))).reduce(((tt, ht) => ip(pt, ht) < ip(pt, tt) ? ht : tt))
    }

    function Wp(tt, pt, ht, Lt) {
      let Rt = ht.v,
        At = ht.w;
      tt.removeEdge(Rt, At), tt.setEdge(Lt.v, Lt.w, {}), lp(tt), Cp(tt, pt),
        function(tt, pt) {
          let ht = tt.nodes().find((pt => !tt.node(pt).parent));
          if (!ht) return;
          let Lt = Yp(tt, [ht]);
          Lt = Lt.slice(1), Lt.forEach((ht => {
            let Lt = tt.node(ht).parent,
              Rt = pt.edge(ht, Lt),
              At = !1;
            Rt || (Rt = pt.edge(Lt, ht), At = !0), pt.node(ht).rank = pt.node(Lt).rank + (At ? Rt.minlen : -Rt.minlen)
          }))
        }(tt, pt)
    }

    function Pp(tt, pt, ht) {
      return ht.low <= pt.lim && pt.lim <= ht.lim
    }
    Mp.initLowLimValues = lp, Mp.initCutValues = Cp, Mp.calcCutValue = jp, Mp.leaveEdge = sp, Mp.enterEdge = dp, Mp.exchangeEdges = Wp;
    var gp = function(tt) {
      let pt = tt.graph().ranker;
      if ("function" == typeof pt) return pt(tt);
      switch (pt) {
        case "network-simplex":
        default:
          np(tt);
          break;
        case "tight-tree":
          ! function(tt) {
            Kp(tt), qp(tt)
          }(tt);
          break;
        case "longest-path":
          Fp(tt);
        case "none":
      }
    };
    var Fp = Kp;

    function np(tt) {
      Dp(tt)
    }
    var vp = function(tt) {
      let pt = function(tt) {
          let pt = {},
            ht = 0;

          function Lt(Rt) {
            let At = ht;
            tt.children(Rt).forEach(Lt), pt[Rt] = {
              low: At,
              lim: ht++
            }
          }
          return tt.children(Rp).forEach(Lt), pt
        }(tt),
        ht = tt.graph();
      if (!Array.isArray(ht.dummyChains)) return;
      ht.dummyChains.forEach((ht => {
        let Lt = tt.node(ht),
          Rt = Lt.edgeObj,
          At = function(tt, pt, ht, Lt) {
            let Rt, At = [],
              bt = [],
              Ut = Math.min(pt[ht].low, pt[Lt].low),
              Gt = Math.max(pt[ht].lim, pt[Lt].lim);
            Rt = ht;
            do {
              Rt = tt.parent(Rt), At.push(Rt)
            } while (Rt && (pt[Rt].low > Ut || Gt > pt[Rt].lim));
            let et = Rt,
              kt = Lt;
            for (;
              (kt = tt.parent(kt)) !== et;) bt.push(kt);
            return {
              path: At.concat(bt.reverse()),
              lca: et
            }
          }(tt, pt, Rt.v, Rt.w),
          bt = At.path,
          Ut = At.lca,
          Gt = 0,
          et = bt[Gt],
          kt = !0;
        for (; ht !== Rt.w;) {
          if (Lt = tt.node(ht), kt) {
            for (;
              (et = bt[Gt]) !== Ut && tt.node(et).maxRank < Lt.rank;) Gt++;
            et === Ut && (kt = !1)
          }
          if (!kt) {
            for (; Gt < bt.length - 1 && tt.node(bt[Gt + 1]).minRank <= Lt.rank;) Gt++;
            et = bt[Gt]
          }
          void 0 !== et && tt.setParent(ht, et), ht = tt.successors(ht)[0]
        }
      }))
    };

    function Zp(tt) {
      let pt = yt(tt, "root", {}, "_root"),
        ht = function(tt) {
          let pt = {};

          function ht(Lt, Rt) {
            let At = tt.children(Lt);
            At && At.length && At.forEach((tt => ht(tt, Rt + 1))), pt[Lt] = Rt
          }
          return tt.children(Rp).forEach((tt => ht(tt, 1))), pt
        }(tt),
        Lt = Object.values(ht),
        Rt = ct(Math.max, Lt) - 1,
        At = 2 * Rt + 1;
      tt.graph().nestingRoot = pt, tt.edges().forEach((pt => tt.edge(pt).minlen *= At));
      let bt = function(tt) {
        return tt.edges().reduce(((pt, ht) => pt + tt.edge(ht).weight), 0)
      }(tt) + 1;
      tt.children(Rp).forEach((Lt => {
        yp(tt, pt, At, bt, Rt, ht, Lt)
      })), tt.graph().nodeRankFactor = At
    }

    function yp(tt, pt, ht, Lt, Rt, At, bt) {
      var Ut;
      let Gt = tt.children(bt);
      if (!Gt.length) return void(bt !== pt && tt.setEdge(pt, bt, {
        weight: 0,
        minlen: ht
      }));
      let et = Ht(tt, "_bt"),
        kt = Ht(tt, "_bb"),
        mt = tt.node(bt);
      tt.setParent(et, bt), mt.borderTop = et, tt.setParent(kt, bt), mt.borderBottom = kt, Gt.forEach((Ut => {
        var Gt;
        yp(tt, pt, ht, Lt, Rt, At, Ut);
        let mt = tt.node(Ut),
          Tt = mt.borderTop ? mt.borderTop : Ut,
          Ot = mt.borderBottom ? mt.borderBottom : Ut,
          rt = mt.borderTop ? Lt : 2 * Lt,
          ft = Tt !== Ot ? 1 : Rt - (null != (Gt = At[bt]) ? Gt : 0) + 1;
        tt.setEdge(et, Tt, {
          weight: rt,
          minlen: ft,
          nestingEdge: !0
        }), tt.setEdge(Ot, kt, {
          weight: rt,
          minlen: ft,
          nestingEdge: !0
        })
      })), tt.parent(bt) || tt.setEdge(pt, et, {
        weight: 0,
        minlen: Rt + (null != (Ut = At[bt]) ? Ut : 0)
      })
    }
    var Np = function(tt) {
      tt.children(Rp).forEach((function pt(ht) {
        let Lt = tt.children(ht),
          Rt = tt.node(ht);
        if (Lt.length && Lt.forEach(pt), Rt && Object.hasOwn(Rt, "minRank")) {
          Rt.borderLeft = [], Rt.borderRight = [];
          for (let pt = Rt.minRank, Lt = Rt.maxRank + 1; pt < Lt; ++pt) wp(tt, "borderLeft", "_bl", ht, Rt, pt), wp(tt, "borderRight", "_br", ht, Rt, pt)
        }
      }))
    };

    function wp(tt, pt, ht, Lt, Rt, At) {
      let bt = {
          width: 0,
          height: 0,
          rank: At,
          borderType: pt
        },
        Ut = Rt[pt][At - 1],
        Gt = yt(tt, "border", bt, ht);
      Rt[pt][At] = Gt, tt.setParent(Gt, Lt), Ut && tt.setEdge(Ut, Gt, {
        weight: 1
      })
    }

    function xp(tt) {
      var pt;
      let ht = null == (pt = tt.graph().rankdir) ? void 0 : pt.toLowerCase();
      ("bt" === ht || "rl" === ht) && function(tt) {
        tt.nodes().forEach((pt => cp(tt.node(pt)))), tt.edges().forEach((pt => {
          var ht;
          let Lt = tt.edge(pt);
          null == (ht = Lt.points) || ht.forEach(cp), Object.hasOwn(Lt, "y") && cp(Lt)
        }))
      }(tt), ("lr" === ht || "rl" === ht) && (function(tt) {
        tt.nodes().forEach((pt => zp(tt.node(pt)))), tt.edges().forEach((pt => {
          var ht;
          let Lt = tt.edge(pt);
          null == (ht = Lt.points) || ht.forEach(zp), Object.hasOwn(Lt, "x") && zp(Lt)
        }))
      }(tt), Hp(tt))
    }

    function Hp(tt) {
      tt.nodes().forEach((pt => Vp(tt.node(pt)))), tt.edges().forEach((pt => Vp(tt.edge(pt))))
    }

    function Vp(tt) {
      let pt = tt.width;
      tt.width = tt.height, tt.height = pt
    }

    function cp(tt) {
      tt.y = -tt.y
    }

    function zp(tt) {
      let pt = tt.x;
      tt.x = tt.y, tt.y = pt
    }

    function ap(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        ht = {},
        Lt = tt.nodes().filter((pt => !tt.children(pt).length)),
        Rt = Lt.map((pt => tt.node(pt).rank)),
        At = pp(ct(Math.max, Rt) + 1).map((() => []));
      return Lt.sort(((pt, ht) => tt.node(pt).rank - tt.node(ht).rank)).forEach((function Lt(Rt) {
        if (ht[Rt]) return;
        ht[Rt] = !0;
        let bt = tt.node(Rt);
        At[bt.rank].push(Rt);
        let Ut = tt.successors(Rt);
        Ut && [...Ut].sort(((ht, Lt) => function(ht, Lt) {
          let Rt = tt.node(ht),
            At = tt.node(Lt);
          return Ap(pt, Rt, At)
        }(ht, Lt))).forEach(Lt)
      })), At
    }

    function Ep(tt, pt) {
      let ht = 0;
      for (let Lt = 1; Lt < pt.length; ++Lt) ht += Sp(tt, pt[Lt - 1], pt[Lt]);
      return ht
    }

    function Sp(tt, pt, ht) {
      let Lt = function(tt, pt) {
          return tt.reduce(((tt, ht, Lt) => (tt[ht] = pt[Lt], tt)), {})
        }(ht, ht.map(((tt, pt) => pt))),
        Rt = pt.flatMap((pt => {
          let ht = tt.outEdges(pt);
          return ht ? ht.map((pt => ({
            pos: Lt[pt.w],
            weight: tt.edge(pt).weight
          }))).sort(((tt, pt) => tt.pos - pt.pos)) : []
        })),
        At = 1;
      for (; At < ht.length;) At <<= 1;
      let bt = 2 * At - 1;
      At -= 1;
      let Ut = new Array(bt).fill(0),
        Gt = 0;
      return Rt.forEach((tt => {
        let pt = tt.pos + At;
        Ut[pt] += tt.weight;
        let ht = 0;
        for (; pt > 0;) pt % 2 && (ht += Ut[pt + 1]), pt = pt - 1 >> 1, Ut[pt] += tt.weight;
        Gt += tt.weight * ht
      })), Gt
    }

    function Jp(tt, pt) {
      let ht = {};
      return tt.forEach(((tt, pt) => {
          let Lt = {
            indegree: 0,
            in: [],
            out: [],
            vs: [tt.v],
            i: pt
          };
          void 0 !== tt.barycenter && (Lt.barycenter = tt.barycenter, Lt.weight = tt.weight), ht[tt.v] = Lt
        })), pt.edges().forEach((tt => {
          let pt = ht[tt.v],
            Lt = ht[tt.w];
          void 0 !== pt && void 0 !== Lt && (Lt.indegree++, pt.out.push(Lt))
        })),
        function(tt) {
          let pt = [];

          function ht(tt) {
            return pt => {
              pt.merged || (void 0 === pt.barycenter || void 0 === tt.barycenter || pt.barycenter >= tt.barycenter) && function(tt, pt) {
                let ht = 0,
                  Lt = 0;
                tt.weight && (ht += tt.barycenter * tt.weight, Lt += tt.weight), pt.weight && (ht += pt.barycenter * pt.weight, Lt += pt.weight), tt.vs = pt.vs.concat(tt.vs), tt.barycenter = ht / Lt, tt.weight = Lt, tt.i = Math.min(pt.i, tt.i), pt.merged = !0
              }(tt, pt)
            }
          }

          function Lt(pt) {
            return ht => {
              ht.in.push(pt), 0 === --ht.indegree && tt.push(ht)
            }
          }
          for (; tt.length;) {
            let Rt = tt.pop();
            pt.push(Rt), Rt.in.reverse().forEach(ht(Rt)), Rt.out.forEach(Lt(Rt))
          }
          return pt.filter((tt => !tt.merged)).map((tt => hp(tt, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(ht).filter((tt => !tt.indegree)))
    }

    function th(tt, pt, ht, Lt, Rt) {
      let At = {},
        bt = null,
        Ut = null,
        Gt = Rt;
      "boolean" == typeof pt ? (Gt = pt, At = {}) : pt && (At = pt, bt = null != ht ? ht : null, Ut = null != Lt ? Lt : null);
      let et = function(tt, pt) {
          let ht = {
            lhs: [],
            rhs: []
          };
          return tt.forEach((tt => {
            pt(tt) ? ht.lhs.push(tt) : ht.rhs.push(tt)
          })), ht
        }(tt, (tt => Object.hasOwn(tt, "barycenter"))),
        kt = et.lhs,
        mt = et.rhs.sort(((tt, pt) => pt.i - tt.i)),
        Tt = [],
        Ot = 0,
        rt = 0,
        ft = 0;
      kt.sort(function(tt, pt, ht) {
        return (Lt, Rt) => {
          if (Lt.barycenter < Rt.barycenter) return -1;
          if (Lt.barycenter > Rt.barycenter) return 1;
          if (tt && ("string" == typeof Lt.vs[0] || "string" == typeof Rt.vs[0])) {
            let ht = tt.node(Lt.vs[0]),
              At = tt.node(Rt.vs[0]),
              bt = Ap(pt, ht, At);
            if (0 !== bt) return bt
          }
          return ht ? Rt.i - Lt.i : Lt.i - Rt.i
        }
      }(Ut, bt, !!Gt));
      for (let [it, qt] of Object.entries(At)) {
        let tt = kt.findIndex((tt => tt.vs[0] === it));
        kt.splice(tt + 1, 0, qt)
      }
      ft = ph(Tt, mt, ft), kt.forEach((tt => {
        ft += tt.vs.length, Tt.push(tt.vs), Ot += tt.barycenter * tt.weight, rt += tt.weight, ft = ph(Tt, mt, ft)
      }));
      let Kt = {
        vs: Tt.flat(1)
      };
      return rt && (Kt.barycenter = Ot / rt, Kt.weight = rt), Kt
    }

    function ph(tt, pt, ht) {
      let Lt;
      for (; pt.length && (Lt = pt[pt.length - 1]).i <= ht;) pt.pop(), tt.push(Lt.vs), ht++;
      return ht
    }

    function hh(tt, pt, ht, Lt, Rt) {
      var At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft;
      let Kt = null,
        it = Rt;
      "boolean" == typeof Lt ? (it = Lt, Kt = null) : void 0 !== Lt && (Kt = Lt);
      let qt = tt.children(pt),
        ot = tt.node(pt),
        It = ot ? ot.borderLeft : void 0,
        Qt = ot ? ot.borderRight : void 0,
        Yt = {};
      It && (qt = qt.filter((tt => tt !== It && tt !== Qt)));
      let Bt = function(tt) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((pt => {
          let ht = tt.inEdges(pt);
          if (!ht || !ht.length) return {
            v: pt
          };
          {
            let Lt = ht.reduce(((pt, ht) => {
              let Lt = tt.edge(ht),
                Rt = tt.node(ht.v);
              return {
                sum: pt.sum + Lt.weight * Rt.order,
                weight: pt.weight + Lt.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: pt,
              barycenter: Lt.sum / Lt.weight,
              weight: Lt.weight
            }
          }
        }))
      }(tt, qt);
      Bt.forEach((pt => {
        if (tt.children(pt.v).length) {
          let {
            result: Lt
          } = hh(tt, pt.v, ht, Kt, it);
          Yt[pt.v] = Lt, Object.hasOwn(Lt, "barycenter") && function(tt, pt) {
            void 0 !== tt.barycenter ? (tt.barycenter = (tt.barycenter * tt.weight + pt.barycenter * pt.weight) / (tt.weight + pt.weight), tt.weight += pt.weight) : (tt.barycenter = pt.barycenter, tt.weight = pt.weight)
          }(pt, Lt)
        }
      }));
      let Dt = Jp(Bt, ht);
      ! function(tt, pt) {
        tt.forEach((tt => {
          tt.vs = tt.vs.flatMap((tt => pt[tt] ? pt[tt].vs : tt))
        }))
      }(Dt, Yt);
      let Mt = {},
        Ct = !1;
      for (let lt = 0; lt < Dt.length; lt++)
        for (let pt = lt + 1; pt < Dt.length; pt++)
          if (Dt[lt] && Dt[pt] && null != (At = Dt[lt]) && At.barycenter && null != (bt = Dt[pt]) && bt.barycenter && (null == (Ut = Dt[lt]) ? void 0 : Ut.barycenter) === Dt[pt].barycenter) {
            let ht = null != (et = null == (Gt = Dt[lt]) ? void 0 : Gt.vs[0]) ? et : "",
              Lt = null != (mt = null == (kt = Dt[pt]) ? void 0 : kt.vs[0]) ? mt : "",
              Rt = tt.node(ht),
              At = tt.node(Lt);
            if ("edge" === Rt.dummy && "edge" === At.dummy && (null == (Tt = Rt.edgeObj) ? void 0 : Tt.v) === (null == (Ot = At.edgeObj) ? void 0 : Ot.v) && (null == (rt = Rt.edgeObj) ? void 0 : rt.w) === (null == (ft = At.edgeObj) ? void 0 : ft.w)) {
              if (Rt.edgeLabel.reversed) {
                Mt[Lt] = Dt[lt], Dt.splice(lt, 1), lt--;
                break
              }
              Mt[ht] = Dt[pt], Dt.splice(pt, 1), pt--
            } else Ct = !0
          } let jt = th(Dt, Mt, Kt, tt, it);
      if (It && Qt) {
        jt.vs = [It, jt.vs, Qt].flat(1);
        let pt = tt.predecessors(It);
        if (pt && pt.length) {
          let ht = tt.node(pt[0]),
            Lt = tt.predecessors(Qt),
            Rt = tt.node(Lt[0]);
          Object.hasOwn(jt, "barycenter") || (jt.barycenter = 0, jt.weight = 0), jt.barycenter = (jt.barycenter * jt.weight + ht.order + Rt.order) / (jt.weight + 2), jt.weight += 2
        }
      }
      return Object.defineProperty(jt, "result", {
        value: jt,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(jt, "usedBias", {
        value: Ct,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), jt
    }

    function Lh(tt, pt, ht, Lt) {
      Lt || (Lt = tt.nodes());
      let Rt = function(tt) {
          let pt;
          for (; tt.hasNode(pt = tp("_root")););
          return pt
        }(tt),
        At = new Zt({
          compound: !0
        }).setGraph({
          root: Rt
        }).setDefaultNodeLabel((pt => tt.node(pt)));
      return Lt.forEach((Lt => {
        let bt = tt.node(Lt),
          Ut = tt.parent(Lt);
        if (bt.rank === pt || bt.minRank <= pt && pt <= bt.maxRank) {
          At.setNode(Lt), At.setParent(Lt, Ut || Rt);
          let Gt = tt[ht](Lt);
          Gt && Gt.forEach((pt => {
            let ht = pt.v === Lt ? pt.w : pt.v,
              Rt = At.edge(ht, Lt),
              bt = void 0 !== Rt ? Rt.weight : 0;
            At.setEdge(ht, Lt, {
              weight: tt.edge(pt).weight + bt
            })
          })), Object.hasOwn(bt, "minRank") && At.setNode(Lt, {
            borderLeft: bt.borderLeft[pt],
            borderRight: bt.borderRight[pt]
          })
        }
      })), At
    }

    function Rh(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof pt.customOrder) return void pt.customOrder(tt, Rh);
      let Lt = zt(tt),
        Rt = Ah(tt, pp(1, Lt + 1), "inEdges"),
        At = Ah(tt, pp(Lt - 1, -1, -1), "outEdges"),
        bt = ap(tt, ht);
      if (Uh(tt, bt), pt.disableOptimalOrderHeuristic) return;
      let Ut, Gt = Number.POSITIVE_INFINITY,
        et = pt.constraints || [];
      for (let kt = 0, mt = 0; mt < 4; ++kt, ++mt) {
        bh(kt % 2 ? Rt : At, kt % 4 >= 2, et, ht), bt = xt(tt);
        let pt = Ep(tt, bt);
        pt < Gt ? (mt = 0, Ut = Object.assign({}, bt), Gt = pt) : pt === Gt && (Ut = structuredClone(bt))
      }
      Uh(tt, Ut)
    }

    function Ah(tt, pt, ht) {
      let Lt = new Map,
        Rt = (tt, pt) => {
          Lt.has(tt) || Lt.set(tt, []), Lt.get(tt).push(pt)
        };
      for (let At of tt.nodes()) {
        let pt = tt.node(At);
        if ("number" == typeof pt.rank && Rt(pt.rank, At), "number" == typeof pt.minRank && "number" == typeof pt.maxRank)
          for (let tt = pt.minRank; tt <= pt.maxRank; tt++) tt !== pt.rank && Rt(tt, At)
      }
      return pt.map((function(pt) {
        return Lh(tt, pt, ht, Lt.get(pt) || [])
      }))
    }

    function bh(tt, pt, ht, Lt) {
      let Rt = !0,
        At = new Zt;
      tt.forEach((function(tt) {
        ht.forEach((tt => At.setEdge(tt.left, tt.right)));
        let bt = tt.graph().root,
          {
            result: Ut,
            usedBias: Gt
          } = hh(tt, bt, At, Lt, Rt);
        pt && Gt && (Rt = !Rt), Ut.vs.forEach(((pt, ht) => tt.node(pt).order = ht)),
          function(tt, pt, ht) {
            let Lt, Rt = {};
            ht.forEach((ht => {
              let At, bt, Ut = tt.parent(ht);
              for (; Ut;) {
                if (At = tt.parent(Ut), At ? (bt = Rt[At], Rt[At] = Ut) : (bt = Lt, Lt = Ut), bt && bt !== Ut) return void pt.setEdge(bt, Ut);
                Ut = At
              }
            }))
          }(tt, At, Ut.vs)
      }))
    }

    function Uh(tt, pt) {
      Object.values(pt).forEach((pt => pt.forEach(((pt, ht) => tt.node(pt).order = ht))))
    }

    function Gh(tt, pt, ht) {
      if (pt > ht) {
        let tt = pt;
        pt = ht, ht = tt
      }
      let Lt = tt[pt];
      Lt || (tt[pt] = Lt = {}), Lt[ht] = !0
    }

    function eh(tt, pt, ht) {
      if (pt > ht) {
        let tt = pt;
        pt = ht, ht = tt
      }
      let Lt = tt[pt];
      return void 0 !== Lt && Object.hasOwn(Lt, ht)
    }

    function kh(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        At = {},
        bt = function(tt, pt, ht, Lt) {
          let Rt = new Zt,
            At = tt.graph(),
            bt = function(tt, pt, ht) {
              return (Lt, Rt, At) => {
                let bt, Ut = Lt.node(Rt),
                  Gt = Lt.node(At),
                  et = 0;
                if (et += Ut.width / 2, Object.hasOwn(Ut, "labelpos")) switch (Ut.labelpos.toLowerCase()) {
                  case "l":
                    bt = -Ut.width / 2;
                    break;
                  case "r":
                    bt = Ut.width / 2
                }
                if (bt && (et += ht ? bt : -bt), bt = void 0, et += (Ut.dummy ? pt : tt) / 2, et += (Gt.dummy ? pt : tt) / 2, et += Gt.width / 2, Object.hasOwn(Gt, "labelpos")) switch (Gt.labelpos.toLowerCase()) {
                  case "l":
                    bt = Gt.width / 2;
                    break;
                  case "r":
                    bt = -Gt.width / 2
                }
                return bt && (et += ht ? bt : -bt), et
              }
            }(At.nodesep, At.edgesep, Lt);
          return pt.forEach((pt => {
            let Lt;
            pt.forEach((pt => {
              let At = ht[pt];
              if (void 0 !== At) {
                if (Rt.setNode(At), void 0 !== Lt) {
                  let Ut = ht[Lt];
                  if (void 0 !== Ut) {
                    let ht = Rt.edge(Ut, At);
                    Rt.setEdge(Ut, At, Math.max(bt(tt, pt, Lt), ht || 0))
                  }
                }
                Lt = pt
              }
            }))
          })), Rt
        }(tt, pt, ht, Rt),
        Ut = Rt ? "borderLeft" : "borderRight";

      function Gt(tt, pt) {
        let ht = bt.nodes().slice(),
          Lt = {},
          Rt = ht.pop();
        for (; Rt;) {
          if (Lt[Rt]) tt(Rt);
          else {
            Lt[Rt] = !0, ht.push(Rt);
            for (let tt of pt(Rt)) ht.push(tt)
          }
          Rt = ht.pop()
        }
      }
      return Gt((function(tt) {
        let pt = bt.inEdges(tt);
        At[tt] = pt ? pt.reduce(((tt, pt) => {
          var ht;
          let Lt = null != (ht = At[pt.v]) ? ht : 0,
            Rt = bt.edge(pt);
          return Math.max(tt, Lt + (void 0 !== Rt ? Rt : 0))
        }), 0) : 0
      }), (function(tt) {
        return bt.predecessors(tt) || []
      })), Gt((function(pt) {
        let ht = bt.outEdges(pt),
          Lt = Number.POSITIVE_INFINITY;
        ht && (Lt = ht.reduce(((tt, pt) => {
          let ht = At[pt.w],
            Lt = bt.edge(pt);
          return Math.min(tt, (void 0 !== ht ? ht : 0) - (void 0 !== Lt ? Lt : 0))
        }), Number.POSITIVE_INFINITY));
        let Rt = tt.node(pt);
        Lt !== Number.POSITIVE_INFINITY && Rt.borderType !== Ut && (At[pt] = Math.max(void 0 !== At[pt] ? At[pt] : 0, Lt))
      }), (function(tt) {
        return bt.successors(tt) || []
      })), Object.keys(Lt).forEach((tt => {
        var pt;
        let Lt = ht[tt];
        void 0 !== Lt && (At[tt] = null != (pt = At[Lt]) ? pt : 0)
      })), At
    }

    function mh(tt, pt) {
      let ht, Lt = xt(tt),
        Rt = Object.assign(function(tt, pt) {
          let ht = {};
          return pt.length && pt.reduce((function(pt, Lt) {
            let Rt = 0,
              At = 0,
              bt = pt.length,
              Ut = Lt[Lt.length - 1];
            return Lt.forEach(((pt, Gt) => {
              let et = function(tt, pt) {
                  if (tt.node(pt).dummy) {
                    let ht = tt.predecessors(pt);
                    if (ht) return ht.find((pt => tt.node(pt).dummy))
                  }
                }(tt, pt),
                kt = et ? tt.node(et).order : bt;
              (et || pt === Ut) && (Lt.slice(At, Gt + 1).forEach((pt => {
                let Lt = tt.predecessors(pt);
                Lt && Lt.forEach((Lt => {
                  let At = tt.node(Lt),
                    bt = At.order;
                  (bt < Rt || kt < bt) && (!At.dummy || !tt.node(pt).dummy) && Gh(ht, Lt, pt)
                }))
              })), At = Gt + 1, Rt = kt)
            })), Lt
          })), ht
        }(tt, Lt), function(tt, pt) {
          let ht = {};

          function Lt(pt, Lt, Rt, At, bt) {
            pp(Lt, Rt).forEach((Lt => {
              let Rt = pt[Lt];
              if (void 0 !== Rt && tt.node(Rt).dummy) {
                let pt = tt.predecessors(Rt);
                pt && pt.forEach((pt => {
                  if (void 0 === pt) return;
                  let Lt = tt.node(pt);
                  Lt.dummy && (Lt.order < At || Lt.order > bt) && Gh(ht, pt, Rt)
                }))
              }
            }))
          }
          return pt.length && pt.reduce((function(pt, ht) {
            let Rt = -1,
              At = -1,
              bt = 0;
            return ht.forEach(((Ut, Gt) => {
              if ("border" === tt.node(Ut).dummy) {
                let pt = tt.predecessors(Ut);
                if (pt && pt.length) {
                  let Ut = pt[0];
                  if (void 0 === Ut) return;
                  At = tt.node(Ut).order, Lt(ht, bt, Gt, Rt, At), bt = Gt, Rt = At
                }
              }
              Lt(ht, bt, ht.length, At, pt.length)
            })), ht
          })), ht
        }(tt, Lt)),
        At = {};
      ["u", "d"].forEach((bt => {
        ht = "u" === bt ? Lt : Object.values(Lt).reverse(), ["l", "r"].forEach((Lt => {
          "r" === Lt && (ht = ht.map((tt => Object.values(tt).reverse())));
          let Ut = function(tt, pt, ht, Lt, Rt) {
              let At = {},
                bt = {},
                Ut = {};
              return pt.forEach((tt => {
                tt.forEach(((tt, pt) => {
                  At[tt] = tt, bt[tt] = tt, Ut[tt] = pt
                }))
              })), pt.forEach((pt => {
                let Gt = -1,
                  et = -1,
                  kt = !1,
                  mt = pt,
                  Tt = pt.findIndex((pt => (null == Rt ? void 0 : Rt.includes(pt)) || Th(pt, tt, Rt)));
                Tt > 0 && (mt = [pt[Tt], ...pt.slice(0, Tt), ...pt.slice(Tt + 1)], kt = !0), mt.forEach((pt => {
                  var mt;
                  let Tt = Lt(pt);
                  if (Tt && Tt.length) {
                    null != Rt && Rt.includes(pt) && (Tt = Tt.filter((pt => Th(pt, tt, Rt))));
                    let Lt = Tt.sort(((tt, pt) => {
                        let ht = Ut[tt],
                          Lt = Ut[pt];
                        return (void 0 !== ht ? ht : 0) - (void 0 !== Lt ? Lt : 0)
                      })),
                      Ot = (Lt.length - 1) / 2;
                    for (let tt = Math.floor(Ot), Rt = Math.ceil(Ot); tt <= Rt; ++tt) {
                      let Rt = Lt[tt];
                      if (void 0 === Rt) continue;
                      let Tt = Ut[Rt];
                      if (void 0 !== Tt && bt[pt] === pt && Gt < Tt && Ut[Rt] !== et && !eh(ht, pt, Rt)) {
                        let tt = At[Rt];
                        void 0 !== tt && (bt[Rt] = pt, bt[pt] = At[pt] = tt, Gt = Tt, kt && (Gt = -1, et = null != (mt = Ut[Rt]) ? mt : -1, kt = !1))
                      }
                    }
                  }
                }))
              })), {
                root: At,
                align: bt
              }
            }(tt, ht, Rt, (pt => ("u" === bt ? tt.predecessors(pt) : tt.successors(pt)) || []), pt),
            Gt = kh(tt, ht, Ut.root, Ut.align, "r" === Lt);
          "r" === Lt && (Gt = Lp(Gt, (tt => -tt))), At[bt + Lt] = Gt
        }))
      }));
      let bt = function(tt, pt) {
        return Object.values(pt).reduce(((pt, ht) => {
          let Lt = Number.NEGATIVE_INFINITY,
            Rt = Number.POSITIVE_INFINITY;
          Object.entries(ht).forEach((pt => {
            let [ht, At] = pt, bt = function(tt, pt) {
              return tt.node(pt).width
            }(tt, ht) / 2;
            Lt = Math.max(At + bt, Lt), Rt = Math.min(At - bt, Rt)
          }));
          let At = Lt - Rt;
          return At < pt[0] && (pt = [At, ht]), pt
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(tt, At);
      return function(tt, pt) {
          let ht = Object.values(pt),
            Lt = ct(Math.min, ht),
            Rt = ct(Math.max, ht);
          ["u", "d"].forEach((ht => {
            ["l", "r"].forEach((At => {
              let bt = ht + At,
                Ut = tt[bt];
              if (!Ut || Ut === pt) return;
              let Gt = Object.values(Ut),
                et = Lt - ct(Math.min, Gt);
              "l" !== At && (et = Rt - ct(Math.max, Gt)), et && (tt[bt] = Lp(Ut, (tt => tt + et)))
            }))
          }))
        }(At, bt),
        function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            ht = tt.ul;
          return ht ? Lp(ht, ((ht, Lt) => {
            var Rt, At;
            if (pt) {
              let ht = pt.toLowerCase(),
                Rt = tt[ht];
              if (Rt && void 0 !== Rt[Lt]) return Rt[Lt]
            }
            let bt = Object.values(tt).map((tt => {
              let pt = tt[Lt];
              return void 0 !== pt ? pt : 0
            })).sort(((tt, pt) => tt - pt));
            return ((null != (Rt = bt[1]) ? Rt : 0) + (null != (At = bt[2]) ? At : 0)) / 2
          })) : {}
        }(At, tt.graph().align)
    }

    function Th(tt, pt, ht) {
      var Lt;
      if (!ht) return !1;
      let Rt = null == (Lt = pt.node(tt)) ? void 0 : Lt.edgeObj;
      if (!Rt || pt.node(tt).edgeLabel.reversed) return !1;
      let At = ht.indexOf(null == Rt ? void 0 : Rt.v),
        bt = ht.indexOf(null == Rt ? void 0 : Rt.w);
      return -1 !== At && -1 !== bt && At === (bt + 1) % ht.length || At === (bt - 1) % ht.length
    }

    function Oh(tt, pt) {
      (function(tt) {
        let pt = xt(tt),
          ht = tt.graph(),
          Lt = ht.ranksep,
          Rt = ht.rankalign,
          At = 0;
        pt.forEach((pt => {
          let ht = pt.reduce(((pt, ht) => {
            var Lt;
            let Rt = null != (Lt = tt.node(ht).height) ? Lt : 0;
            return pt > Rt ? pt : Rt
          }), 0);
          pt.forEach((pt => {
            let Lt = tt.node(pt);
            Lt.y = "top" === Rt ? At + Lt.height / 2 : "bottom" === Rt ? At + ht - Lt.height / 2 : At + ht / 2
          })), At += ht + Lt
        }))
      })(tt = Nt(tt)), Object.entries(mh(tt, pt)).forEach((pt => {
        let [ht, Lt] = pt;
        return tt.node(ht).x = Lt
      }))
    }
    var rh = new WeakMap;

    function fh(tt) {
      return ih(tt, St, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), tt
    }

    function Kh(tt, pt, ht) {
      let Lt = pt;
      for (; void 0 !== Lt;) {
        let pt = tt.parent(Lt);
        if (pt === ht) return Lt;
        Lt = pt
      }
    }

    function ih(tt, pt, ht) {
      var Lt;
      let Rt = tt.nodes().filter((pt => tt.children(pt).length)),
        At = {};
      Rt.forEach((Lt => {
        let Rt = tt.node(Lt);
        if (Rt && Rt.rankdir) {
          let bt = new Zt({
            multigraph: !0,
            compound: !0
          });
          bt.setGraph({
            rankdir: Rt.rankdir
          });
          let Ut = tt.children(Lt);
          Ut.forEach((pt => {
            let ht = {
              ...tt.node(pt)
            };
            bt.setNode(pt, ht);
            let Rt = tt.parent(pt);
            Rt && Rt !== Lt && Ut.includes(Rt) && bt.setParent(pt, Rt)
          }));
          let Gt = new Set;
          tt.edges().forEach((pt => {
            let ht = Kh(tt, pt.v, Lt),
              Rt = Kh(tt, pt.w, Lt);
            if (ht && Rt && ht !== Rt) {
              let Lt = `${ht}\0${Rt}`;
              Gt.has(Lt) || (Gt.add(Lt), bt.setEdge(ht, Rt, {
                ...tt.edge(pt)
              }))
            }
          })), ih(bt, pt, ht);
          let et = lh(bt);
          qh(et, pt, ht, null), oh(bt, et);
          let kt = 1 / 0,
            mt = 1 / 0,
            Tt = -1 / 0,
            Ot = -1 / 0;
          bt.nodes().forEach((tt => {
            if (tt === Lt) return;
            let pt = bt.node(tt);
            pt && "number" == typeof pt.x && "number" == typeof pt.y && "number" == typeof pt.width && "number" == typeof pt.height && (kt = Math.min(kt, pt.x - pt.width / 2), Tt = Math.max(Tt, pt.x + pt.width / 2), mt = Math.min(mt, pt.y - pt.height / 2), Ot = Math.max(Ot, pt.y + pt.height / 2))
          })), (!isFinite(kt) || !isFinite(mt) || !isFinite(Tt) || !isFinite(Ot)) && (kt = mt = 0, Tt = Ot = 0);
          let rt = Tt - kt,
            ft = Ot - mt;
          At[Lt] = {
            minX: kt,
            Kp: mt,
            maxX: Tt,
            qp: Ot,
            width: rt,
            height: ft,
            offsetX: kt,
            offsetY: mt
          }, Rt._dagreClusterSubgraph = bt
        }
      }));
      let bt = [],
        Ut = new Map;
      Rt.forEach((pt => {
        let ht = tt.node(pt);
        ht && ht.rankdir && At[pt] && Ut.set(pt, (tt.children(pt) || []).filter((tt => tt !== pt)))
      }));
      let Gt = new Set([...Ut.values()].flat()),
        et = new Map;
      Ut.forEach(((pt, ht) => {
        Gt.has(ht) || et.set(ht, (pt => {
          let ht = [],
            Lt = (tt.children(pt) || []).filter((tt => tt !== pt));
          for (; Lt.length > 0;) {
            let pt = Lt.shift();
            ht.push(pt), (tt.children(pt) || []).filter((tt => tt !== pt)).forEach((tt => Lt.push(tt)))
          }
          return ht
        })(ht))
      }));
      let kt = new Set([...et.values()].flat()),
        mt = tt => {
          for (let [pt, ht] of et)
            if (ht.includes(tt)) return pt;
          return tt
        },
        Tt = [];
      tt.edges().forEach((pt => {
        (kt.has(pt.v) || kt.has(pt.w)) && Tt.push({
          edge: pt,
          label: tt.edge(pt)
        })
      }));
      let Ot = new Map;
      kt.forEach((pt => {
        let ht = tt.parent(pt);
        Ot.set(pt, "string" == typeof ht ? ht : void 0)
      })), et.forEach(((pt, ht) => {
        let Lt = tt.node(ht),
          Rt = [];
        pt.forEach((pt => {
          let ht = tt.node(pt);
          ht && (Rt.push({
            id: pt,
            node: ht,
            parent: Ot.get(pt)
          }), tt.removeNode(pt))
        }));
        let Ut = Tt.filter((tt => {
            let {
              edge: ht
            } = tt;
            return pt.includes(ht.v) || pt.includes(ht.w)
          })),
          Gt = At[ht];
        Lt && (bt.push({
          clusterId: ht,
          subgraph: Lt._dagreClusterSubgraph,
          bounds: Gt,
          children: pt,
          removedNodes: Rt,
          removedEdges: Ut
        }), Lt.width = Gt.width, Lt.height = Gt.height)
      }));
      let rt = new Set;
      Tt.forEach((pt => {
        let {
          edge: ht,
          label: Lt
        } = pt, Rt = mt(ht.v), At = mt(ht.w);
        if (Rt !== At && tt.hasNode(Rt) && tt.hasNode(At)) {
          let pt = `${Rt}\0${At}`;
          rt.has(pt) || (rt.add(pt), tt.setEdge(Rt, At, {
            ...Lt,
            width: 0,
            height: 0
          }))
        }
      }));
      let ft = lh(tt),
        Kt = qh(ft, pt, ht, null != (Lt = rh.get(tt)) ? Lt : null);
      rh.set(tt, Kt), oh(tt, ft), rt.forEach((pt => {
        let ht = pt.indexOf("\0"),
          Lt = pt.slice(0, ht),
          Rt = pt.slice(ht + 1);
        tt.hasEdge(Lt, Rt) && tt.removeEdge(Lt, Rt)
      })), bt.forEach((pt => {
        let {
          clusterId: ht,
          subgraph: Lt,
          bounds: Rt,
          removedNodes: At,
          removedEdges: bt
        } = pt;
        var Ut, Gt;
        let et = tt.node(ht),
          kt = null != (Ut = null == et ? void 0 : et.x) ? Ut : 0,
          mt = null != (Gt = null == et ? void 0 : et.y) ? Gt : 0,
          Tt = (Rt.minX + Rt.maxX) / 2,
          Ot = (Rt.Kp + Rt.qp) / 2;
        At.forEach((pt => {
          let {
            id: ht,
            node: Lt,
            parent: Rt
          } = pt;
          tt.setNode(ht, Lt), void 0 !== Rt && tt.setParent(ht, Rt)
        })), bt.forEach((pt => {
          let {
            edge: ht,
            label: Lt
          } = pt;
          tt.setEdge(ht, Lt)
        })), Lt.nodes().forEach((pt => {
          if (pt === ht) return;
          let Rt = Lt.node(pt),
            At = tt.node(pt);
          At && Rt && "number" == typeof Rt.x && "number" == typeof Rt.y && (At.x = kt + (Rt.x - Tt), At.y = mt + (Rt.y - Ot))
        })), delete et._dagreClusterSubgraph
      })), Rt.forEach((pt => {
        var ht, Lt;
        let Rt = tt.node(pt),
          bt = At[pt];
        if (Rt && Rt.rankdir && Rt._dagreClusterSubgraph && bt) {
          let At = Rt._dagreClusterSubgraph,
            Ut = null != (ht = Rt.x) ? ht : 0,
            Gt = null != (Lt = Rt.y) ? Lt : 0,
            et = (bt.minX + bt.maxX) / 2,
            kt = (bt.Kp + bt.qp) / 2;
          At.nodes().forEach((ht => {
            if (ht === pt) return;
            let Lt = At.node(ht),
              Rt = tt.node(ht);
            if (Rt && Lt && "number" == typeof Lt.x && "number" == typeof Lt.y) {
              let tt = Lt.x - et,
                pt = Lt.y - kt;
              Rt.x = Ut + tt, Rt.y = Gt + pt
            }
          })), delete Rt._dagreClusterSubgraph
        }
      }))
    }

    function qh(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Rt, At;
      let bt = !1 !== (null == ht ? void 0 : ht.useDynamic),
        Ut = bt && null != (Rt = null == Lt ? void 0 : Lt.graph) ? Rt : null,
        Gt = bt && null != (At = null == Lt ? void 0 : Lt.rawNodes) ? At : null;
      pt("    makeSpaceForEdgeLabels", (() => function(tt) {
        let pt = tt.graph();
        pt.ranksep /= 2, tt.edges().forEach((ht => {
          var Lt;
          let Rt = tt.edge(ht);
          Rt.minlen *= 2, "c" !== (null != (Lt = Rt.labelpos) ? Lt : "r").toLowerCase() && ("TB" === pt.rankdir || "BT" === pt.rankdir ? Rt.width += Rt.labeloffset : Rt.height += Rt.labeloffset)
        }))
      }(tt))), pt("    removeSelfEdges", (() => function(tt) {
        tt.edges().forEach((pt => {
          if (pt.v === pt.w) {
            let ht = tt.node(pt.v);
            ht.selfEdges || (ht.selfEdges = []), ht.selfEdges.push({
              e: pt,
              label: tt.edge(pt)
            }), tt.removeEdge(pt)
          }
        }))
      }(tt))), pt("    acyclic", (() => rp(tt, Ut))), pt("    nestingGraph.run", (() => Zp(tt))), pt("    rank", (() => gp(Nt(tt)))), pt("    injectEdgeLabelProxies", (() => function(tt) {
        tt.edges().forEach((pt => {
          let ht = tt.edge(pt);
          if (ht.width && ht.height) {
            let ht = tt.node(pt.v),
              Lt = {
                rank: (tt.node(pt.w).rank - ht.rank) / 2 + ht.rank,
                e: pt
              };
            yt(tt, "edge-proxy", Lt, "_ep")
          }
        }))
      }(tt))), pt("    removeEmptyRanks", (() => function(tt) {
        let pt = tt.nodes().map((pt => tt.node(pt).rank)).filter((tt => void 0 !== tt)),
          ht = ct(Math.min, pt),
          Lt = [];
        tt.nodes().forEach((pt => {
          let Rt = tt.node(pt).rank - ht;
          Lt[Rt] || (Lt[Rt] = []), Lt[Rt].push(pt)
        }));
        let Rt = 0,
          At = tt.graph().nodeRankFactor;
        Array.from(Lt).forEach(((pt, ht) => {
          void 0 === pt && ht % At !== 0 ? --Rt : void 0 !== pt && Rt && pt.forEach((pt => tt.node(pt).rank += Rt))
        }))
      }(tt))), pt("    nestingGraph.cleanup", (() => function(tt) {
        let pt = tt.graph();
        tt.removeNode(pt.nestingRoot), delete pt.nestingRoot, tt.edges().forEach((pt => {
          tt.edge(pt).nestingEdge && tt.removeEdge(pt)
        }))
      }(tt))), pt("    normalizeRanks", (() => function(tt) {
        let pt = tt.nodes().map((pt => {
            let ht = tt.node(pt).rank;
            return void 0 === ht ? Number.MAX_VALUE : ht
          })),
          ht = ct(Math.min, pt);
        tt.nodes().forEach((pt => {
          let Lt = tt.node(pt);
          Object.hasOwn(Lt, "rank") && (Lt.rank -= ht)
        }))
      }(tt))), pt("    assignRankMinMax", (() => function(tt) {
        let pt = 0;
        tt.nodes().forEach((ht => {
          let Lt = tt.node(ht);
          Lt.borderTop && (Lt.minRank = tt.node(Lt.borderTop).rank, Lt.maxRank = tt.node(Lt.borderBottom).rank, pt = Math.max(pt, Lt.maxRank))
        })), tt.graph().maxRank = pt
      }(tt))), pt("    removeEdgeLabelProxies", (() => function(tt) {
        tt.nodes().forEach((pt => {
          let ht = tt.node(pt);
          if ("edge-proxy" === ht.dummy) {
            let Lt = ht;
            tt.edge(Lt.e).labelRank = ht.rank, tt.removeNode(pt)
          }
        }))
      }(tt))), pt("    normalize.run", (() => fp(tt))), pt("    parentDummyChains", (() => vp(tt))), pt("    addBorderSegments", (() => Np(tt))), pt("    order", (() => Rh(tt, ht, Gt))), pt("    insertSelfEdges", (() => function(tt) {
        xt(tt).forEach((pt => {
          let ht = 0;
          pt.forEach(((pt, Lt) => {
            let Rt = tt.node(pt);
            "number" != typeof Rt.rank && (Rt.rank = 0), Rt.order = Lt + ht, (Rt.selfEdges || []).forEach((pt => {
              yt(tt, "selfedge", {
                width: pt.label.width,
                height: pt.label.height,
                rank: Rt.rank,
                order: Lt + ++ht,
                e: pt.e,
                edgeLabel: pt.label
              }, "_se"), (!Array.isArray(pt.label.points) || 7 !== pt.label.points.length) && (pt.label.points = [{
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
            })), delete Rt.selfEdges
          }))
        }))
      }(tt))), pt("    adjustCoordinateSystem", (() => function(tt) {
        var pt;
        let ht = null == (pt = tt.graph().rankdir) ? void 0 : pt.toLowerCase();
        ("lr" === ht || "rl" === ht) && Hp(tt)
      }(tt))), pt("    position", (() => Oh(tt, ht.corePath))), pt("    positionSelfEdges", (() => function(tt) {
        tt.nodes().forEach((pt => {
          let ht = tt.node(pt),
            Lt = tt => "number" == typeof tt && isFinite(tt);
          if ("selfedge" === ht.dummy) {
            let Rt = ht,
              At = tt.node(Rt.e.v),
              bt = Lt(null == At ? void 0 : At.x) ? At.x : 0,
              Ut = Lt(null == At ? void 0 : At.y) ? At.y : 0,
              Gt = Lt(null == At ? void 0 : At.width) ? At.width : 0,
              et = Lt(null == At ? void 0 : At.height) ? At.height : 0,
              kt = Lt(ht.x) ? ht.x : bt,
              mt = Lt(ht.y) ? ht.y : Ut,
              Tt = Gt / 2,
              Ot = et / 2;
            Rt.edgeLabel.points = [{
              x: kt + Tt,
              y: mt - Ot
            }, {
              x: kt + Tt,
              y: mt - Ot
            }, {
              x: kt,
              y: mt
            }, {
              x: kt - Tt,
              y: mt + Ot
            }, {
              x: kt - Tt,
              y: mt + Ot
            }, {
              x: kt,
              y: mt
            }, {
              x: kt,
              y: mt
            }], Rt.edgeLabel.x = kt, Rt.edgeLabel.y = mt, tt.setEdge(Rt.e, Rt.edgeLabel), tt.removeNode(pt)
          } else ht && Array.isArray(ht.selfEdges) && ht.selfEdges.forEach((tt => {
            if (!Array.isArray(tt.label.points) || 7 !== tt.label.points.length) {
              let pt = Lt(ht.x) ? ht.x : 0,
                Rt = Lt(ht.y) ? ht.y : 0,
                At = (Lt(ht.width) ? ht.width : 0) / 2,
                bt = (Lt(ht.height) ? ht.height : 0) / 2;
              tt.label.points = [{
                x: pt + At,
                y: Rt - bt
              }, {
                x: pt + At,
                y: Rt - bt
              }, {
                x: pt,
                y: Rt
              }, {
                x: pt - At,
                y: Rt + bt
              }, {
                x: pt - At,
                y: Rt + bt
              }, {
                x: pt,
                y: Rt
              }, {
                x: pt,
                y: Rt
              }]
            }
          }))
        }))
      }(tt)));
      let et = JSON.parse(JSON.stringify(tt._nodes));
      return pt("    removeBorderNodes", (() => function(tt) {
        tt.nodes().forEach((pt => {
          if (tt.children(pt).length) {
            let ht = tt.node(pt),
              Lt = tt.node(ht.borderTop),
              Rt = tt.node(ht.borderBottom),
              At = tt.node(ht.borderLeft[ht.borderLeft.length - 1]),
              bt = tt.node(ht.borderRight[ht.borderRight.length - 1]);
            ht.width = Math.abs(bt.x - At.x), ht.height = Math.abs(Rt.y - Lt.y), ht.x = At.x + ht.width / 2, ht.y = Lt.y + ht.height / 2
          }
        })), tt.nodes().forEach((pt => {
          "border" === tt.node(pt).dummy && tt.removeNode(pt)
        }))
      }(tt))), pt("    normalize.undo", (() => function(tt) {
        tt.graph().dummyChains.forEach((pt => {
          let ht, Lt = tt.node(pt),
            Rt = Lt.edgeLabel;
          for (tt.setEdge(Lt.edgeObj, Rt); Lt.dummy;) ht = tt.successors(pt)[0], tt.removeNode(pt), Rt.points.push({
            x: Lt.x,
            y: Lt.y
          }), "edge-label" === Lt.dummy && (Rt.x = Lt.x, Rt.y = Lt.y, Rt.width = Lt.width, Rt.height = Lt.height), pt = ht, Lt = tt.node(pt)
        }))
      }(tt))), pt("    fixupEdgeLabelCoords", (() => function(tt) {
        tt.edges().forEach((pt => {
          let ht = tt.edge(pt);
          if (Object.hasOwn(ht, "x")) switch (("l" === ht.labelpos || "r" === ht.labelpos) && (ht.width -= ht.labeloffset), ht.labelpos) {
            case "l":
              ht.x -= ht.width / 2 + ht.labeloffset;
              break;
            case "r":
              ht.x += ht.width / 2 + ht.labeloffset
          }
        }))
      }(tt))), pt("    undoCoordinateSystem", (() => xp(tt))), pt("    translateGraph", (() => function(tt) {
        let pt = Number.POSITIVE_INFINITY,
          ht = 0,
          Lt = Number.POSITIVE_INFINITY,
          Rt = 0,
          At = tt.graph(),
          bt = At.marginx || 0,
          Ut = At.marginy || 0;

        function Gt(tt) {
          let At = tt.x,
            bt = tt.y,
            Ut = tt.width,
            Gt = tt.height;
          pt = Math.min(pt, At - Ut / 2), ht = Math.max(ht, At + Ut / 2), Lt = Math.min(Lt, bt - Gt / 2), Rt = Math.max(Rt, bt + Gt / 2)
        }
        tt.nodes().forEach((pt => Gt(tt.node(pt)))), tt.edges().forEach((pt => {
          let ht = tt.edge(pt);
          Object.hasOwn(ht, "x") && Gt(ht)
        })), pt -= bt, Lt -= Ut, tt.nodes().forEach((ht => {
          let Rt = tt.node(ht);
          Rt.x -= pt, Rt.y -= Lt
        })), tt.edges().forEach((ht => {
          let Rt = tt.edge(ht);
          Rt.points.forEach((tt => {
            tt.x -= pt, tt.y -= Lt
          })), Object.hasOwn(Rt, "x") && (Rt.x -= pt), Object.hasOwn(Rt, "y") && (Rt.y -= Lt)
        })), At.width = ht - pt + bt, At.height = Rt - Lt + Ut
      }(tt))), pt("    assignNodeIntersects", (() => function(tt) {
        tt.edges().forEach((pt => {
          if (pt.v === pt.w) return;
          let ht, Lt, Rt = tt.edge(pt),
            At = tt.node(pt.v),
            bt = tt.node(pt.w);
          Rt.points ? (ht = Rt.points[0], Lt = Rt.points[Rt.points.length - 1]) : (Rt.points = [], ht = bt, Lt = At), Rt.points.unshift(wt(At, ht)), Rt.points.push(wt(bt, Lt))
        }))
      }(tt))), pt("    reversePoints", (() => function(tt) {
        tt.edges().forEach((pt => {
          let ht = tt.edge(pt);
          ht.reversed && ht.points.reverse()
        }))
      }(tt))), pt("    acyclic.undo", (() => function(tt) {
        tt.edges().forEach((pt => {
          let ht = tt.edge(pt);
          if (ht.reversed) {
            tt.removeEdge(pt);
            let Lt = ht.forwardName;
            delete ht.reversed, delete ht.forwardName, tt.setEdge(pt.w, pt.v, ht, Lt)
          }
        }))
      }(tt))), {
        graph: tt,
        rawNodes: et
      }
    }

    function oh(tt, pt) {
      tt.nodes().forEach((ht => {
        let Lt = tt.node(ht),
          Rt = pt.node(ht);
        Lt && (Lt.x = Rt.x, Lt.y = Rt.y, Lt.order = Rt.order, Lt.rank = Rt.rank, pt.children(ht).length && (Lt.width = Rt.width, Lt.height = Rt.height))
      })), tt.edges().forEach((ht => {
        let Lt = tt.edge(ht),
          Rt = pt.edge(ht);
        Lt.points = Rt.points, Object.hasOwn(Rt, "x") && (Lt.x = Rt.x, Lt.y = Rt.y)
      })), tt.graph().width = pt.graph().width, tt.graph().height = pt.graph().height
    }
    var Ih = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Qh = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      Yh = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Bh = ["width", "height", "rank"],
      Dh = {
        width: 0,
        height: 0
      },
      Mh = ["minlen", "weight", "width", "height", "labeloffset"],
      Ch = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      jh = ["labelpos"];

    function lh(tt) {
      let pt = new Zt({
          multigraph: !0,
          compound: !0
        }),
        ht = sh(tt.graph());
      return pt.setGraph(Object.assign({}, Qh, Xh(ht, Ih), hp(ht, Yh))), tt.nodes().forEach((ht => {
        let Lt = Xh(sh(tt.node(ht)), Bh);
        Object.keys(Dh).forEach((tt => {
          void 0 === Lt[tt] && (Lt[tt] = Dh[tt])
        })), pt.setNode(ht, Lt);
        let Rt = tt.parent(ht);
        void 0 !== Rt && pt.setParent(ht, Rt)
      })), tt.edges().forEach((ht => {
        let Lt = sh(tt.edge(ht));
        pt.setEdge(ht, Object.assign({}, Ch, Xh(Lt, Mh), hp(Lt, jh)))
      })), pt
    }

    function Xh(tt, pt) {
      return Lp(hp(tt, pt), Number)
    }

    function sh(tt) {
      let pt = {};
      return tt && Object.entries(tt).forEach((tt => {
        let [ht, Lt] = tt;
        "string" == typeof ht && (ht = ht.toLowerCase()), pt[ht] = Lt
      })), pt
    }

    function dh(tt) {
      let pt = xt(tt),
        ht = new Zt({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return tt.nodes().forEach((pt => {
        ht.setNode(pt, {
          label: pt
        }), ht.setParent(pt, "layer" + tt.node(pt).rank)
      })), tt.edges().forEach((tt => ht.setEdge(tt.v, tt.w, {}, tt.name))), pt.forEach(((tt, pt) => {
        let Lt = "layer" + pt;
        ht.setNode(Lt, {
          rank: "same"
        }), tt.reduce(((tt, pt) => (ht.setEdge(tt, pt, {
          style: "invis"
        }), pt)))
      })), ht
    }
    var Wh = {
        time: Et,
        notime: St
      },
      uh = {
        graphlib: At,
        version: bp,
        layout: fh,
        debug: dh,
        util: {
          time: Et,
          notime: St
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);