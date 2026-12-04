/*! For license information please see d74n7s.139.5f1d71c6.chunk.js.LICENSE.txt */
export const id = 139;
export const ids = [139];
export const modules = {
  8188: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Graph: () => os,
      debug: () => Ud,
      default: () => yd,
      graphlib: () => Gs,
      layout: () => wd,
      util: () => Td,
      version: () => Gj
    });
    var fs = Object.defineProperty,
      Bs = (ss, ds, xs) => ((ss, ds, xs) => ds in ss ? fs(ss, ds, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xs
      }) : ss[ds] = xs)(ss, "symbol" != typeof ds ? ds + "" : ds, xs),
      Gs = {};
    ((ss, ds) => {
      for (var xs in ds) fs(ss, xs, {
        get: ds[xs],
        enumerable: !0
      })
    })(Gs, {
      Graph: () => os,
      alg: () => is
    });
    var Ys = Object.defineProperty,
      Xs = (ss, ds) => {
        for (var xs in ds) Ys(ss, xs, {
          get: ds[xs],
          enumerable: !0
        })
      },
      rs = class {
        constructor(ss) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ss && (this._isDirected = !("directed" in ss) || ss.directed, this._isMultigraph = "multigraph" in ss && ss.multigraph, this._isCompound = "compound" in ss && ss.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ss) {
          return this._label = ss, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ss) {
          return this._defaultNodeLabelFn = "function" != typeof ss ? () => ss : ss, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ss => 0 === Object.keys(this._in[ss]).length))
        }
        sinks() {
          return this.nodes().filter((ss => 0 === Object.keys(this._out[ss]).length))
        }
        setNodes(ss, ds) {
          return ss.forEach((ss => {
            void 0 !== ds ? this.setNode(ss, ds) : this.setNode(ss)
          })), this
        }
        setNode(ss, ds) {
          return ss in this._nodes ? (arguments.length > 1 && (this._nodes[ss] = ds), this) : (this._nodes[ss] = arguments.length > 1 ? ds : this._defaultNodeLabelFn(ss), this._isCompound && (this._parent[ss] = "\0", this._children[ss] = {}, this._children["\0"][ss] = !0), this._in[ss] = {}, this._preds[ss] = {}, this._out[ss] = {}, this._sucs[ss] = {}, ++this._nodeCount, this)
        }
        node(ss) {
          return this._nodes[ss]
        }
        hasNode(ss) {
          return ss in this._nodes
        }
        removeNode(ss) {
          if (ss in this._nodes) {
            let ds = ss => this.removeEdge(this._edgeObjs[ss]);
            delete this._nodes[ss], this._isCompound && (this._removeFromParentsChildList(ss), delete this._parent[ss], this.children(ss).forEach((ss => {
              this.setParent(ss)
            })), delete this._children[ss]), Object.keys(this._in[ss]).forEach(ds), delete this._in[ss], delete this._preds[ss], Object.keys(this._out[ss]).forEach(ds), delete this._out[ss], delete this._sucs[ss], --this._nodeCount
          }
          return this
        }
        setParent(ss, ds) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ds) ds = "\0";
          else {
            for (let xs = ds += ""; void 0 !== xs; xs = this.parent(xs))
              if (xs === ss) throw new Error("Setting " + ds + " as parent of " + ss + " would create a cycle");
            this.setNode(ds)
          }
          return this.setNode(ss), this._removeFromParentsChildList(ss), this._parent[ss] = ds, this._children[ds][ss] = !0, this
        }
        parent(ss) {
          if (this._isCompound) {
            let ds = this._parent[ss];
            if ("\0" !== ds) return ds
          }
        }
        children() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ds = this._children[ss];
            if (ds) return Object.keys(ds)
          } else {
            if ("\0" === ss) return this.nodes();
            if (this.hasNode(ss)) return []
          }
          return []
        }
        predecessors(ss) {
          let ds = this._preds[ss];
          if (ds) return Object.keys(ds)
        }
        successors(ss) {
          let ds = this._sucs[ss];
          if (ds) return Object.keys(ds)
        }
        neighbors(ss) {
          let ds = this.predecessors(ss);
          if (ds) {
            let xs = new Set(ds),
              fs = this.successors(ss);
            if (fs)
              for (let ss of fs) xs.add(ss);
            return Array.from(xs.values())
          }
        }
        isLeaf(ss) {
          var ds;
          let xs;
          return xs = this.isDirected() ? this.successors(ss) : this.neighbors(ss), 0 === (null != (ds = null == xs ? void 0 : xs.length) ? ds : 0)
        }
        filterNodes(ss) {
          let ds = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ds.setGraph(this.graph()), Object.entries(this._nodes).forEach((xs => {
            let [fs, Bs] = xs;
            ss(fs) && ds.setNode(fs, Bs)
          })), Object.values(this._edgeObjs).forEach((ss => {
            ds.hasNode(ss.v) && ds.hasNode(ss.w) && ds.setEdge(ss, this.edge(ss))
          }));
          let xs = {},
            fs = ss => {
              let Bs = this.parent(ss);
              return !Bs || ds.hasNode(Bs) ? (xs[ss] = Bs, Bs) : Bs in xs ? xs[Bs] : fs(Bs)
            };
          return this._isCompound && ds.nodes().forEach((ss => ds.setParent(ss, fs(ss)))), ds
        }
        setDefaultEdgeLabel(ss) {
          return this._defaultEdgeLabelFn = "function" != typeof ss ? () => ss : ss, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ss, ds) {
          return ss.reduce(((ss, xs) => (void 0 !== ds ? this.setEdge(ss, xs, ds) : this.setEdge(ss, xs), xs))), this
        }
        setEdge(ss, ds, xs, fs) {
          let Bs, Gs, Ys, Xs, rs = !1;
          "object" == typeof ss && null !== ss && "v" in ss ? (Bs = ss.v, Gs = ss.w, Ys = ss.name, 2 === arguments.length && (Xs = ds, rs = !0)) : (Bs = ss, Gs = ds, Ys = fs, arguments.length > 2 && (Xs = xs, rs = !0)), Bs = "" + Bs, Gs = "" + Gs, void 0 !== Ys && (Ys = "" + Ys);
          let qs = Ns(this._isDirected, Bs, Gs, Ys);
          if (qs in this._edgeLabels) return rs && (this._edgeLabels[qs] = Xs), this;
          if (void 0 !== Ys && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Bs), this.setNode(Gs), this._edgeLabels[qs] = rs ? Xs : this._defaultEdgeLabelFn(Bs, Gs, Ys);
          let Ks = function(ss, ds, xs, fs) {
            let Bs = "" + ds,
              Gs = "" + xs;
            if (!ss && Bs > Gs) {
              let ss = Bs;
              Bs = Gs, Gs = ss
            }
            let Ys = {
              v: Bs,
              w: Gs
            };
            return fs && (Ys.name = fs), Ys
          }(this._isDirected, Bs, Gs, Ys);
          return Bs = Ks.v, Gs = Ks.w, Object.freeze(Ks), this._edgeObjs[qs] = Ks, Es(this._preds[Gs], Bs), Es(this._sucs[Bs], Gs), this._in[Gs][qs] = Ks, this._out[Bs][qs] = Ks, this._edgeCount++, this
        }
        edge(ss, ds, xs) {
          let fs = 1 === arguments.length ? Ks(this._isDirected, ss) : Ns(this._isDirected, ss, ds, xs);
          return this._edgeLabels[fs]
        }
        edgeAsObj(ss, ds, xs) {
          let fs = 1 === arguments.length ? this.edge(ss) : this.edge(ss, ds, xs);
          return "object" != typeof fs || null === fs ? {
            label: fs
          } : fs
        }
        hasEdge(ss, ds, xs) {
          return (1 === arguments.length ? Ks(this._isDirected, ss) : Ns(this._isDirected, ss, ds, xs)) in this._edgeLabels
        }
        removeEdge(ss, ds, xs) {
          let fs = 1 === arguments.length ? Ks(this._isDirected, ss) : Ns(this._isDirected, ss, ds, xs),
            Bs = this._edgeObjs[fs];
          if (Bs) {
            let ss = Bs.v,
              ds = Bs.w;
            delete this._edgeLabels[fs], delete this._edgeObjs[fs], qs(this._preds[ds], ss), qs(this._sucs[ss], ds), delete this._in[ds][fs], delete this._out[ss][fs], this._edgeCount--
          }
          return this
        }
        inEdges(ss, ds) {
          return this.isDirected() ? this.filterEdges(this._in[ss], ss, ds) : this.nodeEdges(ss, ds)
        }
        outEdges(ss, ds) {
          return this.isDirected() ? this.filterEdges(this._out[ss], ss, ds) : this.nodeEdges(ss, ds)
        }
        nodeEdges(ss, ds) {
          if (ss in this._nodes) return this.filterEdges({
            ...this._in[ss],
            ...this._out[ss]
          }, ss, ds)
        }
        _removeFromParentsChildList(ss) {
          delete this._children[this._parent[ss]][ss]
        }
        filterEdges(ss, ds, xs) {
          if (!ss) return;
          let fs = Object.values(ss);
          return xs ? fs.filter((ss => ss.v === ds && ss.w === xs || ss.v === xs && ss.w === ds)) : fs
        }
      };

    function Es(ss, ds) {
      ss[ds] ? ss[ds]++ : ss[ds] = 1
    }

    function qs(ss, ds) {
      void 0 !== ss[ds] && !--ss[ds] && delete ss[ds]
    }

    function Ns(ss, ds, xs, fs) {
      let Bs = "" + ds,
        Gs = "" + xs;
      if (!ss && Bs > Gs) {
        let ss = Bs;
        Bs = Gs, Gs = ss
      }
      return Bs + "\x01" + Gs + "\x01" + (void 0 === fs ? "\0" : fs)
    }

    function Ks(ss, ds) {
      return Ns(ss, ds.v, ds.w, ds.name)
    }

    function ws(ss) {
      let ds = {
          options: {
            directed: ss.isDirected(),
            multigraph: ss.isMultigraph(),
            compound: ss.isCompound()
          },
          nodes: Ls(ss),
          edges: Vs(ss)
        },
        xs = ss.graph();
      return void 0 !== xs && (ds.value = structuredClone(xs)), ds
    }

    function Ls(ss) {
      return ss.nodes().map((ds => {
        let xs = ss.node(ds),
          fs = ss.parent(ds),
          Bs = {
            v: ds
          };
        return void 0 !== xs && (Bs.value = xs), void 0 !== fs && (Bs.parent = fs), Bs
      }))
    }

    function Vs(ss) {
      return ss.edges().map((ds => {
        let xs = ss.edge(ds),
          fs = {
            v: ds.v,
            w: ds.w
          };
        return void 0 !== ds.name && (fs.name = ds.name), void 0 !== xs && (fs.value = xs), fs
      }))
    }

    function Fs(ss) {
      let ds = new rs(ss.options);
      return void 0 !== ss.value && ds.setGraph(ss.value), ss.nodes.forEach((ss => {
        ds.setNode(ss.v, ss.value), ss.parent && ds.setParent(ss.v, ss.parent)
      })), ss.edges.forEach((ss => {
        ds.setEdge({
          v: ss.v,
          w: ss.w,
          name: ss.name
        }, ss.value)
      })), ds
    }
    Xs({}, {
      read: () => Fs,
      write: () => ws
    });
    var is = {};
    Xs(is, {
      CycleException: () => vs,
      bellmanFord: () => ps,
      components: () => us,
      dijkstra: () => Rs,
      dijkstraAll: () => Ss,
      findCycles: () => Ws,
      floydWarshall: () => Hs,
      isAcyclic: () => Ts,
      postorder: () => As,
      preorder: () => zs,
      prim: () => as,
      shortestPaths: () => ls,
      tarjan: () => bs,
      topsort: () => Us
    });
    var Os = () => 1;

    function ps(ss, ds, xs, fs) {
      return function(ss, ds, xs, fs) {
        let Bs, Gs = {},
          Ys = 0,
          Xs = ss.nodes(),
          rs = function(ss) {
            let ds = Gs[ss.v],
              fs = Gs[ss.w];
            if (!ds || !fs) return;
            let Ys = xs(ss);
            ds.distance + Ys < fs.distance && (Gs[ss.w] = {
              distance: ds.distance + Ys,
              predecessor: ss.v
            }, Bs = !0)
          },
          Es = function() {
            Xs.forEach((function(ss) {
              fs(ss).forEach((function(ds) {
                let xs = ds.v === ss ? ds.v : ds.w,
                  fs = xs === ds.v ? ds.w : ds.v;
                rs({
                  v: xs,
                  w: fs
                })
              }))
            }))
          };
        Xs.forEach((function(ss) {
          let xs = ss === ds ? 0 : Number.POSITIVE_INFINITY;
          Gs[ss] = {
            distance: xs,
            predecessor: ""
          }
        }));
        let qs = Xs.length;
        for (let Ns = 1; Ns < qs && (Bs = !1, Ys++, Es(), Bs); Ns++);
        if (Ys === qs - 1 && (Bs = !1, Es(), Bs)) throw new Error("The graph contains a negative weight cycle");
        return Gs
      }(ss, String(ds), xs || Os, fs || function(ds) {
        var xs;
        return null != (xs = ss.outEdges(ds)) ? xs : []
      })
    }

    function us(ss) {
      let ds, xs = {},
        fs = [];

      function Bs(fs) {
        var Gs, Ys;
        fs in xs || (xs[fs] = !0, ds.push(fs), null == (Gs = ss.successors(fs)) || Gs.forEach(Bs), null == (Ys = ss.predecessors(fs)) || Ys.forEach(Bs))
      }
      return ss.nodes().forEach((function(ss) {
        ds = [], Bs(ss), ds.length && fs.push(ds)
      })), fs
    }
    var gs = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ss => ss.key))
        }
        has(ss) {
          return ss in this._keyIndices
        }
        priority(ss) {
          let ds = this._keyIndices[ss];
          if (void 0 !== ds) return this._arr[ds].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ss, ds) {
          let xs = this._keyIndices,
            fs = String(ss);
          if (!(fs in xs)) {
            let ss = this._arr,
              Bs = ss.length;
            return xs[fs] = Bs, ss.push({
              key: fs,
              priority: ds
            }), this._decrease(Bs), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ss = this._arr.pop();
          return delete this._keyIndices[ss.key], this._heapify(0), ss.key
        }
        decrease(ss, ds) {
          let xs = this._keyIndices[ss];
          if (void 0 === xs) throw new Error(`Key not found: ${ss}`);
          let fs = this._arr[xs].priority;
          if (ds > fs) throw new Error(`New priority is greater than current priority. Key: ${ss} Old: ${fs} New: ${ds}`);
          this._arr[xs].priority = ds, this._decrease(xs)
        }
        _heapify(ss) {
          let ds = this._arr,
            xs = 2 * ss,
            fs = xs + 1,
            Bs = ss;
          xs < ds.length && (Bs = ds[xs].priority < ds[Bs].priority ? xs : Bs, fs < ds.length && (Bs = ds[fs].priority < ds[Bs].priority ? fs : Bs), Bs !== ss && (this._swap(ss, Bs), this._heapify(Bs)))
        }
        _decrease(ss) {
          let ds, xs = this._arr,
            fs = xs[ss].priority;
          for (; 0 !== ss && (ds = ss >> 1, !(xs[ds].priority < fs));) this._swap(ss, ds), ss = ds
        }
        _swap(ss, ds) {
          let xs = this._arr,
            fs = this._keyIndices,
            Bs = xs[ss],
            Gs = xs[ds];
          xs[ss] = Gs, xs[ds] = Bs, fs[Gs.key] = ss, fs[Bs.key] = ds
        }
      },
      es = () => 1;

    function Rs(ss, ds, xs, fs) {
      return function(ss, ds, xs, fs) {
        let Bs, Gs, Ys = {},
          Xs = new gs,
          rs = function(ss) {
            let ds = ss.v !== Bs ? ss.v : ss.w,
              fs = Ys[ds];
            if (!fs) return;
            let rs = xs(ss),
              Es = Gs.distance + rs;
            if (rs < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ss + " Weight: " + rs);
            Es < fs.distance && (fs.distance = Es, fs.predecessor = Bs, Xs.decrease(ds, Es))
          };
        for (ss.nodes().forEach((function(ss) {
            let xs = ss === ds ? 0 : Number.POSITIVE_INFINITY;
            Ys[ss] = {
              distance: xs,
              predecessor: ""
            }, Xs.add(ss, xs)
          })); Xs.size() > 0;) {
          Bs = Xs.removeMin();
          let ss = Ys[Bs];
          if (!ss || ss.distance === Number.POSITIVE_INFINITY) break;
          Gs = ss, fs(Bs).forEach(rs)
        }
        return Ys
      }(ss, String(ds), xs || es, fs || function(ds) {
        var xs;
        return null != (xs = ss.outEdges(ds)) ? xs : []
      })
    }

    function Ss(ss, ds, xs) {
      return ss.nodes().reduce((function(fs, Bs) {
        return fs[Bs] = Rs(ss, Bs, ds, xs), fs
      }), {})
    }

    function bs(ss) {
      let ds = 0,
        xs = [],
        fs = {},
        Bs = [];

      function Gs(Ys) {
        var Xs;
        let rs = fs[Ys] = {
          onStack: !0,
          lowlink: ds,
          index: ds++
        };
        if (xs.push(Ys), null == (Xs = ss.successors(Ys)) || Xs.forEach((function(ss) {
            if (ss in fs) {
              let ds = fs[ss];
              null != ds && ds.onStack && (rs.lowlink = Math.min(rs.lowlink, ds.index))
            } else {
              Gs(ss);
              let ds = fs[ss];
              ds && (rs.lowlink = Math.min(rs.lowlink, ds.lowlink))
            }
          })), rs.lowlink === rs.index) {
          let ss, ds = [];
          do {
            ss = xs.pop();
            let Bs = fs[ss];
            Bs && (Bs.onStack = !1), ds.push(ss)
          } while (Ys !== ss);
          Bs.push(ds)
        }
      }
      return ss.nodes().forEach((function(ss) {
        ss in fs || Gs(ss)
      })), Bs
    }

    function Ws(ss) {
      return bs(ss).filter((function(ds) {
        var xs;
        let fs = ds[0];
        return !!fs && (ds.length > 1 || 1 === ds.length && (null != (xs = ss.outEdges(fs, fs)) ? xs : []).length > 0)
      }))
    }
    var cs = () => 1;

    function Hs(ss, ds, xs) {
      return function(ss, ds, xs) {
        let fs = {},
          Bs = ss.nodes();
        return Bs.forEach((function(ss) {
          let Gs = {};
          fs[ss] = Gs, Gs[ss] = {
            distance: 0,
            predecessor: ""
          }, Bs.forEach((function(ds) {
            ss !== ds && (Gs[ds] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), xs(ss).forEach((function(xs) {
            let fs = xs.v === ss ? xs.w : xs.v,
              Bs = ds(xs);
            Gs[fs] = {
              distance: Bs,
              predecessor: ss
            }
          }))
        })), Bs.forEach((function(ss) {
          let ds = fs[ss];
          ds && Bs.forEach((function(xs) {
            let Gs = fs[xs];
            Gs && Bs.forEach((function(xs) {
              let fs = Gs[ss],
                Bs = ds[xs],
                Ys = Gs[xs];
              if (fs && Bs && Ys) {
                let ss = fs.distance + Bs.distance;
                ss < Ys.distance && (Ys.distance = ss, Ys.predecessor = Bs.predecessor)
              }
            }))
          }))
        })), fs
      }(ss, ds || cs, xs || function(ds) {
        var xs;
        return null != (xs = ss.outEdges(ds)) ? xs : []
      })
    }
    var vs = class extends Error {
      constructor(ss) {
        super(ss), this.name = "CycleException"
      }
    };

    function Us(ss) {
      let ds = {},
        xs = {},
        fs = [];
      if (ss.sinks().forEach((function Bs(Gs) {
          var Ys;
          if (Gs in xs) throw new vs;
          Gs in ds || (xs[Gs] = !0, ds[Gs] = !0, null == (Ys = ss.predecessors(Gs)) || Ys.forEach(Bs), delete xs[Gs], fs.push(Gs))
        })), Object.keys(ds).length !== ss.nodeCount()) throw new vs;
      return fs
    }

    function Ts(ss) {
      try {
        Us(ss)
      } catch (ds) {
        if (ds instanceof vs) return !1;
        throw ds
      }
      return !0
    }

    function ys(ss, ds, xs, fs, Bs) {
      Array.isArray(ds) || (ds = [ds]);
      let Gs = ds => {
          var xs;
          return null != (xs = ss.isDirected() ? ss.successors(ds) : ss.neighbors(ds)) ? xs : []
        },
        Ys = {};
      return ds.forEach((function(ds) {
        if (!ss.hasNode(ds)) throw new Error("Graph does not have node: " + ds);
        Bs = Zs(ss, ds, "post" === xs, Ys, Gs, fs, Bs)
      })), Bs
    }

    function Zs(ss, ds, xs, fs, Bs, Gs, Ys) {
      return ds in fs || (fs[ds] = !0, xs || (Ys = Gs(Ys, ds)), Bs(ds).forEach((function(ds) {
        Ys = Zs(ss, ds, xs, fs, Bs, Gs, Ys)
      })), xs && (Ys = Gs(Ys, ds))), Ys
    }

    function Cs(ss, ds, xs) {
      return ys(ss, ds, xs, (function(ss, ds) {
        return ss.push(ds), ss
      }), [])
    }

    function As(ss, ds) {
      return Cs(ss, ds, "post")
    }

    function zs(ss, ds) {
      return Cs(ss, ds, "pre")
    }

    function as(ss, ds) {
      var xs;
      let fs, Bs = new rs,
        Gs = {},
        Ys = new gs;

      function Xs(ss) {
        let xs = ss.v === fs ? ss.w : ss.v,
          Bs = Ys.priority(xs);
        if (void 0 !== Bs) {
          let Xs = ds(ss);
          Xs < Bs && (Gs[xs] = fs, Ys.decrease(xs, Xs))
        }
      }
      if (0 === ss.nodeCount()) return Bs;
      ss.nodes().forEach((function(ss) {
        Ys.add(ss, Number.POSITIVE_INFINITY), Bs.setNode(ss)
      }));
      let Es = ss.nodes()[0];
      void 0 !== Es && Ys.decrease(Es, 0);
      let qs = !1;
      for (; Ys.size() > 0;) {
        if (fs = Ys.removeMin(), fs in Gs) Bs.setEdge(fs, Gs[fs]);
        else {
          if (qs) throw new Error("Input graph is not connected: " + ss);
          qs = !0
        }
        null == (xs = ss.nodeEdges(fs)) || xs.forEach(Xs)
      }
      return Bs
    }

    function ls(ss, ds, xs, fs) {
      return function(ss, ds, xs, fs) {
        if (void 0 === xs) return Rs(ss, ds, xs, fs);
        let Bs = !1,
          Gs = ss.nodes();
        for (let Ys = 0; Ys < Gs.length; Ys++) {
          let Xs = Gs[Ys];
          if (void 0 === Xs) continue;
          let rs = fs(Xs);
          for (let ss = 0; ss < rs.length; ss++) {
            let ds = rs[ss];
            if (!ds) continue;
            let fs = ds.v === Xs ? ds.v : ds.w;
            xs({
              v: fs,
              w: fs === ds.v ? ds.w : ds.v
            }) < 0 && (Bs = !0)
          }
          if (Bs) return ps(ss, ds, xs, fs)
        }
        return Rs(ss, ds, xs, fs)
      }(ss, ds, xs, null != fs ? fs : ds => {
        var xs;
        return null != (xs = ss.outEdges(ds)) ? xs : []
      })
    }
    var os = rs;

    function ms(ss, ds, xs, fs) {
      let Bs = fs;
      for (; ss.hasNode(Bs);) Bs = jj(fs);
      return xs.dummy = ds, ss.setNode(Bs, xs), Bs
    }

    function Is(ss) {
      let ds = new os({
        multigraph: ss.isMultigraph()
      }).setGraph(ss.graph());
      return ss.nodes().forEach((xs => {
        ss.children(xs).length || ds.setNode(xs, ss.node(xs))
      })), ss.edges().forEach((xs => {
        ds.setEdge(xs, ss.edge(xs))
      })), ds
    }

    function Qs(ss, ds) {
      let xs, fs, Bs = ss.x,
        Gs = ss.y,
        Ys = ds.x - Bs,
        Xs = ds.y - Gs,
        rs = ss.width / 2,
        Es = ss.height / 2;
      if (!Ys && !Xs) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Xs) * rs > Math.abs(Ys) * Es ? (Xs < 0 && (Es = -Es), xs = Es * Ys / Xs, fs = Es) : (Ys < 0 && (rs = -rs), xs = rs, fs = rs * Xs / Ys), {
        x: Bs + xs,
        y: Gs + fs
      }
    }

    function ks(ss) {
      let ds = dj(ts(ss) + 1).map((() => []));
      return ss.nodes().forEach((xs => {
        let fs = ss.node(xs),
          Bs = fs.rank;
        void 0 !== Bs && (ds[Bs] || (ds[Bs] = []), ds[Bs][fs.order] = xs)
      })), ds
    }

    function Ps(ss, ds, xs, fs) {
      let Bs = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Bs.rank = xs, Bs.order = fs), ms(ss, "border", Bs, ds)
    }
    var ns = 65535;

    function Ms(ss, ds) {
      if (ds.length > ns) {
        let xs = function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ns,
            xs = [];
          for (let fs = 0; fs < ss.length; fs += ds) {
            let Bs = ss.slice(fs, fs + ds);
            xs.push(Bs)
          }
          return xs
        }(ds);
        return ss(...xs.map((ds => ss(...ds))))
      }
      return ss(...ds)
    }

    function ts(ss) {
      let ds = ss.nodes().map((ds => {
        let xs = ss.node(ds).rank;
        return void 0 === xs ? Number.MIN_VALUE : xs
      }));
      return Ms(Math.max, ds)
    }

    function hs(ss, ds) {
      let xs = Date.now();
      try {
        return ds()
      } finally {
        console.log(ss + " time: " + (Date.now() - xs) + "ms")
      }
    }

    function Ds(ss, ds) {
      return ds()
    }
    var sj = 0;

    function jj(ss) {
      return ss + "" + ++sj
    }

    function dj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ds && (ds = ss, ss = 0);
      let fs = ss => ss < ds;
      xs < 0 && (fs = ss => ds < ss);
      let Bs = [];
      for (let Gs = ss; fs(Gs); Gs += xs) Bs.push(Gs);
      return Bs
    }

    function xj(ss, ds) {
      let xs = {};
      for (let fs of ds) void 0 !== ss[fs] && (xs[fs] = ss[fs]);
      return xs
    }

    function fj(ss, ds) {
      let xs;
      return xs = "string" == typeof ds ? ss => ss[ds] : ds, Object.entries(ss).reduce(((ss, ds) => {
        let [fs, Bs] = ds;
        return ss[fs] = xs(Bs, fs), ss
      }), {})
    }
    var Jj = "\0";

    function Bj(ss, ds, xs) {
      var fs, Bs, Gs, Ys, Xs, rs;
      if (!(ss && ds && xs && "edge" === ds.dummy && "edge" === xs.dummy && ds.edgeObj && xs.edgeObj && ss[ds.edgeObj.v] && ss[xs.edgeObj.v] && ss[ds.edgeObj.w] && ss[xs.edgeObj.w])) return 0;
      let Es = !0;
      ds.edgeObj.w === xs.edgeObj.w && (Es = !1);
      let qs = Es ? null != (Bs = null == (fs = ss[ds.edgeObj.v]) ? void 0 : fs.rank) ? Bs : NaN : null != (Ys = null == (Gs = ss[ds.edgeObj.w]) ? void 0 : Gs.rank) ? Ys : NaN,
        Ns = Object.entries(ss).find((ss => {
          var xs, fs;
          return (null == (xs = ss[1].edgeObj) ? void 0 : xs.v) === ds.edgeObj.v && (null == (fs = ss[1].edgeObj) ? void 0 : fs.w) === ds.edgeObj.w && ss[1].rank === qs
        })),
        Ks = Object.entries(ss).find((ss => {
          var ds, fs;
          return (null == (ds = ss[1].edgeObj) ? void 0 : ds.v) === xs.edgeObj.v && (null == (fs = ss[1].edgeObj) ? void 0 : fs.w) === xs.edgeObj.w && ss[1].rank === qs
        }));
      if (!Ns || !Ks) return 0;
      let ws = null != (Xs = Ns[1].order) ? Xs : NaN,
        Ls = null != (rs = Ks[1].order) ? rs : NaN;
      return isNaN(ws - Ls) ? 0 : ws - Ls
    }
    var Gj = "3.1.1";

    function Yj(ss) {
      ss._prev._next = ss._next, ss._next._prev = ss._prev, delete ss._next, delete ss._prev
    }

    function Xj(ss, ds) {
      if ("_next" !== ss && "_prev" !== ss) return ds
    }
    var rj = class {
        constructor() {
          Bs(this, "_sentinel");
          let ss = {};
          ss._next = ss._prev = ss, this._sentinel = ss
        }
        dequeue() {
          let ss = this._sentinel,
            ds = ss._prev;
          if (ds !== ss) return Yj(ds), ds
        }
        enqueue(ss) {
          let ds = this._sentinel;
          ss._prev && ss._next && Yj(ss), ss._next = ds._next, ds._next._prev = ss, ds._next = ss, ss._prev = ds
        }
        toString() {
          let ss = [],
            ds = this._sentinel,
            xs = ds._prev;
          for (; xs !== ds;) ss.push(JSON.stringify(xs, Xj)), xs = xs._prev;
          return "[" + ss.join(", ") + "]"
        }
      },
      Ej = () => 1;

    function qj(ss, ds) {
      if (ss.nodeCount() <= 1) return [];
      let xs = function(ss, ds) {
        let xs = new os,
          fs = 0,
          Bs = 0;
        ss.nodes().forEach((ss => {
          xs.setNode(ss, {
            v: ss,
            in: 0,
            out: 0
          })
        })), ss.edges().forEach((ss => {
          let Gs = xs.edge(ss.v, ss.w) || 0,
            Ys = ds(ss),
            Xs = Gs + Ys;
          xs.setEdge(ss.v, ss.w, Xs);
          let rs = xs.node(ss.v),
            Es = xs.node(ss.w);
          Bs = Math.max(Bs, rs.out += Ys), fs = Math.max(fs, Es.in += Ys)
        }));
        let Gs = function(ss) {
            let ds = [];
            for (let xs = 0; xs < ss; xs++) ds.push(xs);
            return ds
          }(Bs + fs + 3).map((() => new rj)),
          Ys = fs + 1;
        return xs.nodes().forEach((ss => {
          Kj(Gs, Ys, xs.node(ss))
        })), {
          graph: xs,
          buckets: Gs,
          zeroIdx: Ys
        }
      }(ss, ds || Ej);
      return function(ss, ds, xs) {
        var fs;
        let Bs, Gs = [],
          Ys = ds[ds.length - 1],
          Xs = ds[0];
        for (; ss.nodeCount();) {
          for (; Bs = Xs.dequeue();) Nj(ss, ds, xs, Bs);
          for (; Bs = Ys.dequeue();) Nj(ss, ds, xs, Bs);
          if (ss.nodeCount())
            for (let Ys = ds.length - 2; Ys > 0; --Ys)
              if (Bs = null == (fs = ds[Ys]) ? void 0 : fs.dequeue(), Bs) {
                Gs = Gs.concat(Nj(ss, ds, xs, Bs, !0) || []);
                break
              }
        }
        return Gs
      }(xs.graph, xs.buckets, xs.zeroIdx).flatMap((ds => ss.outEdges(ds.v, ds.w) || []))
    }

    function Nj(ss, ds, xs, fs, Bs) {
      let Gs = [],
        Ys = Bs ? Gs : void 0;
      return (ss.inEdges(fs.v) || []).forEach((fs => {
        let Ys = ss.edge(fs),
          Xs = ss.node(fs.v);
        Bs && Gs.push({
          v: fs.v,
          w: fs.w
        }), Xs.out -= Ys, Kj(ds, xs, Xs)
      })), (ss.outEdges(fs.v) || []).forEach((fs => {
        let Bs = ss.edge(fs),
          Gs = fs.w,
          Ys = ss.node(Gs);
        Ys.in -= Bs, Kj(ds, xs, Ys)
      })), ss.removeNode(fs.v), Ys
    }

    function Kj(ss, ds, xs) {
      var fs, Bs, Gs;
      xs.out ? xs.in ? null == (Gs = ss[xs.out - xs.in + ds]) || Gs.enqueue(xs) : null == (Bs = ss[ss.length - 1]) || Bs.enqueue(xs) : null == (fs = ss[0]) || fs.enqueue(xs)
    }

    function wj(ss, ds) {
      var xs;
      ("greedy" === ss.graph().acyclicer ? qj(ss, (xs = ss, ss => xs.edge(ss).weight)) : function(ss, ds) {
        let xs = [],
          fs = {},
          Bs = {};

        function Gs(ds) {
          Object.hasOwn(Bs, ds) || (Bs[ds] = !0, fs[ds] = !0, ss.outEdges(ds).forEach((ss => {
            Object.hasOwn(fs, ss.w) ? xs.push(ss) : Gs(ss.w)
          })), delete fs[ds])
        }

        function Ys(Gs) {
          var Xs;
          Object.hasOwn(Bs, Gs) || (Bs[Gs] = !0, fs[Gs] = !0, null == (Xs = ss.outEdges(Gs)) || Xs.forEach((Bs => {
            var Xs, rs;
            Object.hasOwn(fs, Bs.w) || (null == (Xs = ds.node(Gs)) ? void 0 : Xs.rank) > (null == (rs = ds.node(Bs.w)) ? void 0 : rs.rank) && function(ss, ds, xs) {
              let fs = new Set;

              function Bs(ds) {
                var Gs;
                if (ss.sources().includes(ds)) return !0;
                fs.add(ds);
                for (let Ys of null != (Gs = ss.inEdges(ds)) ? Gs : [])
                  if ((Ys.v !== xs.v || Ys.w !== xs.w) && !fs.has(Ys.v) && Bs(Ys.v)) return !0;
                return !1
              }
              return Bs(ds)
            }(ss, Bs.w, Bs) ? xs.push(Bs) : Ys(Bs.w)
          })), delete fs[Gs])
        }
        let Xs = Gs;
        return ds && "function" == typeof ds.node && (Xs = Ys), ss.sources().forEach(Xs), ss.nodes().forEach(Xs), xs
      }(ss, null != ds ? ds : null)).forEach((ds => {
        let xs = ss.edge(ds);
        ss.removeEdge(ds), xs.forwardName = ds.name, xs.reversed = !0, ss.setEdge(ds.w, ds.v, xs, jj("rev"))
      }))
    }

    function Lj(ss) {
      ss.graph().dummyChains = [], ss.edges().forEach((ds => function(ss, ds) {
        let xs, fs, Bs, Gs = ds.v,
          Ys = ss.node(Gs).rank,
          Xs = ds.w,
          rs = ss.node(Xs).rank,
          Es = ds.name,
          qs = ss.edge(ds),
          Ns = qs.labelRank;
        if (rs === Ys + 1) return;
        for (ss.removeEdge(ds), Bs = 0, ++Ys; Ys < rs; ++Bs, ++Ys) qs.points = [], fs = {
          width: 0,
          height: 0,
          edgeLabel: qs,
          edgeObj: ds,
          rank: Ys
        }, xs = ms(ss, "edge", fs, "_d"), Ys === Ns && (fs.width = qs.width, fs.height = qs.height, fs.dummy = "edge-label", fs.labelpos = qs.labelpos), ss.setEdge(Gs, xs, {
          weight: qs.weight
        }, Es), 0 === Bs && ss.graph().dummyChains.push(xs), Gs = xs;
        ss.setEdge(Gs, Xs, {
          weight: qs.weight
        }, Es)
      }(ss, ds)))
    }

    function Vj(ss) {
      let ds = {};
      ss.sources().forEach((function xs(fs) {
        let Bs = ss.node(fs);
        if (Object.hasOwn(ds, fs)) return Bs.rank;
        ds[fs] = !0;
        let Gs = ss.outEdges(fs),
          Ys = Gs ? Gs.map((ds => null == ds ? Number.POSITIVE_INFINITY : xs(ds.w) - ss.edge(ds).minlen)) : [],
          Xs = Ms(Math.min, Ys);
        return Xs === Number.POSITIVE_INFINITY && (Xs = 0), Bs.rank = Xs
      }))
    }

    function Fj(ss, ds) {
      return ss.node(ds.w).rank - ss.node(ds.v).rank - ss.edge(ds).minlen
    }
    var ij = function(ss) {
      let ds = new os({
          directed: !1
        }),
        xs = ss.nodes();
      if (0 === xs.length) throw new Error("Graph must have at least one node");
      let fs, Bs, Gs = xs[0],
        Ys = ss.nodeCount();
      for (ds.setNode(Gs, {}); Oj(ds, ss) < Ys && (fs = pj(ds, ss), fs);) Bs = ds.hasNode(fs.v) ? Fj(ss, fs) : -Fj(ss, fs), uj(ds, ss, Bs);
      return ds
    };

    function Oj(ss, ds) {
      return ss.nodes().forEach((function xs(fs) {
        let Bs = ds.nodeEdges(fs);
        Bs && Bs.forEach((Bs => {
          let Gs = Bs.v,
            Ys = fs === Gs ? Bs.w : Gs;
          !ss.hasNode(Ys) && !Fj(ds, Bs) && (ss.setNode(Ys, {}), ss.setEdge(fs, Ys, {}), xs(Ys))
        }))
      })), ss.nodeCount()
    }

    function pj(ss, ds) {
      return ds.edges().reduce(((xs, fs) => {
        let Bs = Number.POSITIVE_INFINITY;
        return ss.hasNode(fs.v) !== ss.hasNode(fs.w) && (Bs = Fj(ds, fs)), Bs < xs[0] ? [Bs, fs] : xs
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function uj(ss, ds, xs) {
      ss.nodes().forEach((ss => ds.node(ss).rank += xs))
    }
    var {
      preorder: gj,
      postorder: ej
    } = is, Rj = Sj;

    function Sj(ss) {
      ss = function(ss) {
        let ds = (new os).setGraph(ss.graph());
        return ss.nodes().forEach((xs => ds.setNode(xs, ss.node(xs)))), ss.edges().forEach((xs => {
          let fs = ds.edge(xs.v, xs.w) || {
              weight: 0,
              minlen: 1
            },
            Bs = ss.edge(xs);
          ds.setEdge(xs.v, xs.w, {
            weight: fs.weight + Bs.weight,
            minlen: Math.max(fs.minlen, Bs.minlen)
          })
        })), ds
      }(ss), Vj(ss);
      let ds, xs, fs = ij(ss);
      for (cj(fs), bj(fs, ss); ds = vj(fs);) xs = Uj(fs, ss, ds), Tj(fs, ss, ds, xs)
    }

    function bj(ss, ds) {
      let xs = ej(ss, ss.nodes());
      xs = xs.slice(0, xs.length - 1), xs.forEach((xs => function(ss, ds, xs) {
        let fs = ss.node(xs).parent,
          Bs = ss.edge(xs, fs);
        Bs.cutvalue = Wj(ss, ds, xs)
      }(ss, ds, xs)))
    }

    function Wj(ss, ds, xs) {
      let fs = ss.node(xs).parent,
        Bs = !0,
        Gs = ds.edge(xs, fs),
        Ys = 0;
      Gs || (Bs = !1, Gs = ds.edge(fs, xs)), Ys = Gs.weight;
      let Xs = ds.nodeEdges(xs);
      return Xs && Xs.forEach((Gs => {
        let Xs = Gs.v === xs,
          rs = Xs ? Gs.w : Gs.v;
        if (rs !== fs) {
          let fs = Xs === Bs,
            Es = ds.edge(Gs).weight;
          if (Ys += fs ? Es : -Es, function(ss, ds, xs) {
              return ss.hasEdge(ds, xs)
            }(ss, xs, rs)) {
            let ds = ss.edge(xs, rs).cutvalue;
            Ys += fs ? -ds : ds
          }
        }
      })), Ys
    }

    function cj(ss, ds) {
      arguments.length < 2 && (ds = ss.nodes()[0]), Hj(ss, {}, 1, ds)
    }

    function Hj(ss, ds, xs, fs, Bs) {
      let Gs = xs,
        Ys = ss.node(fs);
      ds[fs] = !0;
      let Xs = ss.neighbors(fs);
      return Xs && Xs.forEach((Bs => {
        Object.hasOwn(ds, Bs) || (xs = Hj(ss, ds, xs, Bs, fs))
      })), Ys.low = Gs, Ys.lim = xs++, Bs ? Ys.parent = Bs : delete Ys.parent, xs
    }

    function vj(ss) {
      return ss.edges().find((ds => ss.edge(ds).cutvalue < 0))
    }

    function Uj(ss, ds, xs) {
      let fs = xs.v,
        Bs = xs.w;
      ds.hasEdge(fs, Bs) || (fs = xs.w, Bs = xs.v);
      let Gs = ss.node(fs),
        Ys = ss.node(Bs),
        Xs = Gs,
        rs = !1;
      return Gs.lim > Ys.lim && (Xs = Ys, rs = !0), ds.edges().filter((ds => rs === yj(ss, ss.node(ds.v), Xs) && rs !== yj(ss, ss.node(ds.w), Xs))).reduce(((ss, xs) => Fj(ds, xs) < Fj(ds, ss) ? xs : ss))
    }

    function Tj(ss, ds, xs, fs) {
      let Bs = xs.v,
        Gs = xs.w;
      ss.removeEdge(Bs, Gs), ss.setEdge(fs.v, fs.w, {}), cj(ss), bj(ss, ds),
        function(ss, ds) {
          let xs = ss.nodes().find((ds => !ss.node(ds).parent));
          if (!xs) return;
          let fs = gj(ss, [xs]);
          fs = fs.slice(1), fs.forEach((xs => {
            let fs = ss.node(xs).parent,
              Bs = ds.edge(xs, fs),
              Gs = !1;
            Bs || (Bs = ds.edge(fs, xs), Gs = !0), ds.node(xs).rank = ds.node(fs).rank + (Gs ? Bs.minlen : -Bs.minlen)
          }))
        }(ss, ds)
    }

    function yj(ss, ds, xs) {
      return xs.low <= ds.lim && ds.lim <= xs.lim
    }
    Sj.initLowLimValues = cj, Sj.initCutValues = bj, Sj.calcCutValue = Wj, Sj.leaveEdge = vj, Sj.enterEdge = Uj, Sj.exchangeEdges = Tj;
    var Zj = function(ss) {
      let ds = ss.graph().ranker;
      if ("function" == typeof ds) return ds(ss);
      switch (ds) {
        case "network-simplex":
        default:
          Aj(ss);
          break;
        case "tight-tree":
          ! function(ss) {
            Vj(ss), ij(ss)
          }(ss);
          break;
        case "longest-path":
          Cj(ss);
        case "none":
      }
    };
    var Cj = Vj;

    function Aj(ss) {
      Rj(ss)
    }
    var zj = function(ss) {
      let ds = function(ss) {
          let ds = {},
            xs = 0;

          function fs(Bs) {
            let Gs = xs;
            ss.children(Bs).forEach(fs), ds[Bs] = {
              low: Gs,
              lim: xs++
            }
          }
          return ss.children(Jj).forEach(fs), ds
        }(ss),
        xs = ss.graph();
      if (!Array.isArray(xs.dummyChains)) return;
      xs.dummyChains.forEach((xs => {
        let fs = ss.node(xs),
          Bs = fs.edgeObj,
          Gs = function(ss, ds, xs, fs) {
            let Bs, Gs = [],
              Ys = [],
              Xs = Math.min(ds[xs].low, ds[fs].low),
              rs = Math.max(ds[xs].lim, ds[fs].lim);
            Bs = xs;
            do {
              Bs = ss.parent(Bs), Gs.push(Bs)
            } while (Bs && (ds[Bs].low > Xs || rs > ds[Bs].lim));
            let Es = Bs,
              qs = fs;
            for (;
              (qs = ss.parent(qs)) !== Es;) Ys.push(qs);
            return {
              path: Gs.concat(Ys.reverse()),
              lca: Es
            }
          }(ss, ds, Bs.v, Bs.w),
          Ys = Gs.path,
          Xs = Gs.lca,
          rs = 0,
          Es = Ys[rs],
          qs = !0;
        for (; xs !== Bs.w;) {
          if (fs = ss.node(xs), qs) {
            for (;
              (Es = Ys[rs]) !== Xs && ss.node(Es).maxRank < fs.rank;) rs++;
            Es === Xs && (qs = !1)
          }
          if (!qs) {
            for (; rs < Ys.length - 1 && ss.node(Ys[rs + 1]).minRank <= fs.rank;) rs++;
            Es = Ys[rs]
          }
          void 0 !== Es && ss.setParent(xs, Es), xs = ss.successors(xs)[0]
        }
      }))
    };

    function aj(ss) {
      let ds = ms(ss, "root", {}, "_root"),
        xs = function(ss) {
          let ds = {};

          function xs(fs, Bs) {
            let Gs = ss.children(fs);
            Gs && Gs.length && Gs.forEach((ss => xs(ss, Bs + 1))), ds[fs] = Bs
          }
          return ss.children(Jj).forEach((ss => xs(ss, 1))), ds
        }(ss),
        fs = Object.values(xs),
        Bs = Ms(Math.max, fs) - 1,
        Gs = 2 * Bs + 1;
      ss.graph().nestingRoot = ds, ss.edges().forEach((ds => ss.edge(ds).minlen *= Gs));
      let Ys = function(ss) {
        return ss.edges().reduce(((ds, xs) => ds + ss.edge(xs).weight), 0)
      }(ss) + 1;
      ss.children(Jj).forEach((fs => {
        lj(ss, ds, Gs, Ys, Bs, xs, fs)
      })), ss.graph().nodeRankFactor = Gs
    }

    function lj(ss, ds, xs, fs, Bs, Gs, Ys) {
      var Xs;
      let rs = ss.children(Ys);
      if (!rs.length) return void(Ys !== ds && ss.setEdge(ds, Ys, {
        weight: 0,
        minlen: xs
      }));
      let Es = Ps(ss, "_bt"),
        qs = Ps(ss, "_bb"),
        Ns = ss.node(Ys);
      ss.setParent(Es, Ys), Ns.borderTop = Es, ss.setParent(qs, Ys), Ns.borderBottom = qs, rs.forEach((Xs => {
        var rs;
        lj(ss, ds, xs, fs, Bs, Gs, Xs);
        let Ns = ss.node(Xs),
          Ks = Ns.borderTop ? Ns.borderTop : Xs,
          ws = Ns.borderBottom ? Ns.borderBottom : Xs,
          Ls = Ns.borderTop ? fs : 2 * fs,
          Vs = Ks !== ws ? 1 : Bs - (null != (rs = Gs[Ys]) ? rs : 0) + 1;
        ss.setEdge(Es, Ks, {
          weight: Ls,
          minlen: Vs,
          nestingEdge: !0
        }), ss.setEdge(ws, qs, {
          weight: Ls,
          minlen: Vs,
          nestingEdge: !0
        })
      })), ss.parent(Ys) || ss.setEdge(ds, Es, {
        weight: 0,
        minlen: Bs + (null != (Xs = Gs[Ys]) ? Xs : 0)
      })
    }
    var oj = function(ss) {
      ss.children(Jj).forEach((function ds(xs) {
        let fs = ss.children(xs),
          Bs = ss.node(xs);
        if (fs.length && fs.forEach(ds), Bs && Object.hasOwn(Bs, "minRank")) {
          Bs.borderLeft = [], Bs.borderRight = [];
          for (let ds = Bs.minRank, fs = Bs.maxRank + 1; ds < fs; ++ds) mj(ss, "borderLeft", "_bl", xs, Bs, ds), mj(ss, "borderRight", "_br", xs, Bs, ds)
        }
      }))
    };

    function mj(ss, ds, xs, fs, Bs, Gs) {
      let Ys = {
          width: 0,
          height: 0,
          rank: Gs,
          borderType: ds
        },
        Xs = Bs[ds][Gs - 1],
        rs = ms(ss, "border", Ys, xs);
      Bs[ds][Gs] = rs, ss.setParent(rs, fs), Xs && ss.setEdge(Xs, rs, {
        weight: 1
      })
    }

    function Ij(ss) {
      var ds;
      let xs = null == (ds = ss.graph().rankdir) ? void 0 : ds.toLowerCase();
      ("bt" === xs || "rl" === xs) && function(ss) {
        ss.nodes().forEach((ds => Pj(ss.node(ds)))), ss.edges().forEach((ds => {
          var xs;
          let fs = ss.edge(ds);
          null == (xs = fs.points) || xs.forEach(Pj), Object.hasOwn(fs, "y") && Pj(fs)
        }))
      }(ss), ("lr" === xs || "rl" === xs) && (function(ss) {
        ss.nodes().forEach((ds => nj(ss.node(ds)))), ss.edges().forEach((ds => {
          var xs;
          let fs = ss.edge(ds);
          null == (xs = fs.points) || xs.forEach(nj), Object.hasOwn(fs, "x") && nj(fs)
        }))
      }(ss), Qj(ss))
    }

    function Qj(ss) {
      ss.nodes().forEach((ds => kj(ss.node(ds)))), ss.edges().forEach((ds => kj(ss.edge(ds))))
    }

    function kj(ss) {
      let ds = ss.width;
      ss.width = ss.height, ss.height = ds
    }

    function Pj(ss) {
      ss.y = -ss.y
    }

    function nj(ss) {
      let ds = ss.x;
      ss.x = ss.y, ss.y = ds
    }

    function Mj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        xs = {},
        fs = ss.nodes().filter((ds => !ss.children(ds).length)),
        Bs = fs.map((ds => ss.node(ds).rank)),
        Gs = dj(Ms(Math.max, Bs) + 1).map((() => []));
      return fs.sort(((ds, xs) => ss.node(ds).rank - ss.node(xs).rank)).forEach((function fs(Bs) {
        if (xs[Bs]) return;
        xs[Bs] = !0;
        let Ys = ss.node(Bs);
        Gs[Ys.rank].push(Bs);
        let Xs = ss.successors(Bs);
        Xs && [...Xs].sort(((xs, fs) => function(xs, fs) {
          let Bs = ss.node(xs),
            Gs = ss.node(fs);
          return Bj(ds, Bs, Gs)
        }(xs, fs))).forEach(fs)
      })), Gs
    }

    function tj(ss, ds) {
      let xs = 0;
      for (let fs = 1; fs < ds.length; ++fs) xs += hj(ss, ds[fs - 1], ds[fs]);
      return xs
    }

    function hj(ss, ds, xs) {
      let fs = function(ss, ds) {
          return ss.reduce(((ss, xs, fs) => (ss[xs] = ds[fs], ss)), {})
        }(xs, xs.map(((ss, ds) => ds))),
        Bs = ds.flatMap((ds => {
          let xs = ss.outEdges(ds);
          return xs ? xs.map((ds => ({
            pos: fs[ds.w],
            weight: ss.edge(ds).weight
          }))).sort(((ss, ds) => ss.pos - ds.pos)) : []
        })),
        Gs = 1;
      for (; Gs < xs.length;) Gs <<= 1;
      let Ys = 2 * Gs - 1;
      Gs -= 1;
      let Xs = new Array(Ys).fill(0),
        rs = 0;
      return Bs.forEach((ss => {
        let ds = ss.pos + Gs;
        Xs[ds] += ss.weight;
        let xs = 0;
        for (; ds > 0;) ds % 2 && (xs += Xs[ds + 1]), ds = ds - 1 >> 1, Xs[ds] += ss.weight;
        rs += ss.weight * xs
      })), rs
    }

    function Dj(ss, ds) {
      let xs = {};
      return ss.forEach(((ss, ds) => {
          let fs = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ss.v],
            i: ds
          };
          void 0 !== ss.barycenter && (fs.barycenter = ss.barycenter, fs.weight = ss.weight), xs[ss.v] = fs
        })), ds.edges().forEach((ss => {
          let ds = xs[ss.v],
            fs = xs[ss.w];
          void 0 !== ds && void 0 !== fs && (fs.indegree++, ds.out.push(fs))
        })),
        function(ss) {
          let ds = [];

          function xs(ss) {
            return ds => {
              ds.merged || (void 0 === ds.barycenter || void 0 === ss.barycenter || ds.barycenter >= ss.barycenter) && function(ss, ds) {
                let xs = 0,
                  fs = 0;
                ss.weight && (xs += ss.barycenter * ss.weight, fs += ss.weight), ds.weight && (xs += ds.barycenter * ds.weight, fs += ds.weight), ss.vs = ds.vs.concat(ss.vs), ss.barycenter = xs / fs, ss.weight = fs, ss.i = Math.min(ds.i, ss.i), ds.merged = !0
              }(ss, ds)
            }
          }

          function fs(ds) {
            return xs => {
              xs.in.push(ds), 0 === --xs.indegree && ss.push(xs)
            }
          }
          for (; ss.length;) {
            let Bs = ss.pop();
            ds.push(Bs), Bs.in.reverse().forEach(xs(Bs)), Bs.out.forEach(fs(Bs))
          }
          return ds.filter((ss => !ss.merged)).map((ss => xj(ss, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(xs).filter((ss => !ss.indegree)))
    }

    function sd(ss, ds, xs, fs, Bs) {
      let Gs = {},
        Ys = null,
        Xs = null,
        rs = Bs;
      "boolean" == typeof ds ? (rs = ds, Gs = {}) : ds && (Gs = ds, Ys = null != xs ? xs : null, Xs = null != fs ? fs : null);
      let Es = function(ss, ds) {
          let xs = {
            lhs: [],
            rhs: []
          };
          return ss.forEach((ss => {
            ds(ss) ? xs.lhs.push(ss) : xs.rhs.push(ss)
          })), xs
        }(ss, (ss => Object.hasOwn(ss, "barycenter"))),
        qs = Es.lhs,
        Ns = Es.rhs.sort(((ss, ds) => ds.i - ss.i)),
        Ks = [],
        ws = 0,
        Ls = 0,
        Vs = 0;
      qs.sort(function(ss, ds, xs) {
        return (fs, Bs) => {
          if (fs.barycenter < Bs.barycenter) return -1;
          if (fs.barycenter > Bs.barycenter) return 1;
          if (ss && ("string" == typeof fs.vs[0] || "string" == typeof Bs.vs[0])) {
            let xs = ss.node(fs.vs[0]),
              Gs = ss.node(Bs.vs[0]),
              Ys = Bj(ds, xs, Gs);
            if (0 !== Ys) return Ys
          }
          return xs ? Bs.i - fs.i : fs.i - Bs.i
        }
      }(Xs, Ys, !!rs));
      for (let [is, Os] of Object.entries(Gs)) {
        let ss = qs.findIndex((ss => ss.vs[0] === is));
        qs.splice(ss + 1, 0, Os)
      }
      Vs = jd(Ks, Ns, Vs), qs.forEach((ss => {
        Vs += ss.vs.length, Ks.push(ss.vs), ws += ss.barycenter * ss.weight, Ls += ss.weight, Vs = jd(Ks, Ns, Vs)
      }));
      let Fs = {
        vs: Ks.flat(1)
      };
      return Ls && (Fs.barycenter = ws / Ls, Fs.weight = Ls), Fs
    }

    function jd(ss, ds, xs) {
      let fs;
      for (; ds.length && (fs = ds[ds.length - 1]).i <= xs;) ds.pop(), ss.push(fs.vs), xs++;
      return xs
    }

    function dd(ss, ds, xs, fs, Bs) {
      var Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs;
      let Fs = null,
        is = Bs;
      "boolean" == typeof fs ? (is = fs, Fs = null) : void 0 !== fs && (Fs = fs);
      let Os = ss.children(ds),
        ps = ss.node(ds),
        us = ps ? ps.borderLeft : void 0,
        gs = ps ? ps.borderRight : void 0,
        es = {};
      us && (Os = Os.filter((ss => ss !== us && ss !== gs)));
      let Rs = function(ss) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ds => {
          let xs = ss.inEdges(ds);
          if (!xs || !xs.length) return {
            v: ds
          };
          {
            let fs = xs.reduce(((ds, xs) => {
              let fs = ss.edge(xs),
                Bs = ss.node(xs.v);
              return {
                sum: ds.sum + fs.weight * Bs.order,
                weight: ds.weight + fs.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ds,
              barycenter: fs.sum / fs.weight,
              weight: fs.weight
            }
          }
        }))
      }(ss, Os);
      Rs.forEach((ds => {
        if (ss.children(ds.v).length) {
          let {
            result: fs
          } = dd(ss, ds.v, xs, Fs, is);
          es[ds.v] = fs, Object.hasOwn(fs, "barycenter") && function(ss, ds) {
            void 0 !== ss.barycenter ? (ss.barycenter = (ss.barycenter * ss.weight + ds.barycenter * ds.weight) / (ss.weight + ds.weight), ss.weight += ds.weight) : (ss.barycenter = ds.barycenter, ss.weight = ds.weight)
          }(ds, fs)
        }
      }));
      let Ss = Dj(Rs, xs);
      ! function(ss, ds) {
        ss.forEach((ss => {
          ss.vs = ss.vs.flatMap((ss => ds[ss] ? ds[ss].vs : ss))
        }))
      }(Ss, es);
      let bs = {},
        Ws = !1;
      for (let Hs = 0; Hs < Ss.length; Hs++)
        for (let ds = Hs + 1; ds < Ss.length; ds++)
          if (Ss[Hs] && Ss[ds] && null != (Gs = Ss[Hs]) && Gs.barycenter && null != (Ys = Ss[ds]) && Ys.barycenter && (null == (Xs = Ss[Hs]) ? void 0 : Xs.barycenter) === Ss[ds].barycenter) {
            let xs = null != (Es = null == (rs = Ss[Hs]) ? void 0 : rs.vs[0]) ? Es : "",
              fs = null != (Ns = null == (qs = Ss[ds]) ? void 0 : qs.vs[0]) ? Ns : "",
              Bs = ss.node(xs),
              Gs = ss.node(fs);
            if ("edge" === Bs.dummy && "edge" === Gs.dummy && (null == (Ks = Bs.edgeObj) ? void 0 : Ks.v) === (null == (ws = Gs.edgeObj) ? void 0 : ws.v) && (null == (Ls = Bs.edgeObj) ? void 0 : Ls.w) === (null == (Vs = Gs.edgeObj) ? void 0 : Vs.w)) {
              if (Bs.edgeLabel.reversed) {
                bs[fs] = Ss[Hs], Ss.splice(Hs, 1), Hs--;
                break
              }
              bs[xs] = Ss[ds], Ss.splice(ds, 1), ds--
            } else Ws = !0
          } let cs = sd(Ss, bs, Fs, ss, is);
      if (us && gs) {
        cs.vs = [us, cs.vs, gs].flat(1);
        let ds = ss.predecessors(us);
        if (ds && ds.length) {
          let xs = ss.node(ds[0]),
            fs = ss.predecessors(gs),
            Bs = ss.node(fs[0]);
          Object.hasOwn(cs, "barycenter") || (cs.barycenter = 0, cs.weight = 0), cs.barycenter = (cs.barycenter * cs.weight + xs.order + Bs.order) / (cs.weight + 2), cs.weight += 2
        }
      }
      return Object.defineProperty(cs, "result", {
        value: cs,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(cs, "usedBias", {
        value: Ws,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), cs
    }

    function xd(ss, ds, xs, fs) {
      fs || (fs = ss.nodes());
      let Bs = function(ss) {
          let ds;
          for (; ss.hasNode(ds = jj("_root")););
          return ds
        }(ss),
        Gs = new os({
          compound: !0
        }).setGraph({
          root: Bs
        }).setDefaultNodeLabel((ds => ss.node(ds)));
      return fs.forEach((fs => {
        let Ys = ss.node(fs),
          Xs = ss.parent(fs);
        if (Ys.rank === ds || Ys.minRank <= ds && ds <= Ys.maxRank) {
          Gs.setNode(fs), Gs.setParent(fs, Xs || Bs);
          let rs = ss[xs](fs);
          rs && rs.forEach((ds => {
            let xs = ds.v === fs ? ds.w : ds.v,
              Bs = Gs.edge(xs, fs),
              Ys = void 0 !== Bs ? Bs.weight : 0;
            Gs.setEdge(xs, fs, {
              weight: ss.edge(ds).weight + Ys
            })
          })), Object.hasOwn(Ys, "minRank") && Gs.setNode(fs, {
            borderLeft: Ys.borderLeft[ds],
            borderRight: Ys.borderRight[ds]
          })
        }
      })), Gs
    }

    function fd(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ds.customOrder) return void ds.customOrder(ss, fd);
      let fs = ts(ss),
        Bs = Jd(ss, dj(1, fs + 1), "inEdges"),
        Gs = Jd(ss, dj(fs - 1, -1, -1), "outEdges"),
        Ys = Mj(ss, xs);
      if (Gd(ss, Ys), ds.disableOptimalOrderHeuristic) return;
      let Xs, rs = Number.POSITIVE_INFINITY,
        Es = ds.constraints || [];
      for (let qs = 0, Ns = 0; Ns < 4; ++qs, ++Ns) {
        Bd(qs % 2 ? Bs : Gs, qs % 4 >= 2, Es, xs), Ys = ks(ss);
        let ds = tj(ss, Ys);
        ds < rs ? (Ns = 0, Xs = Object.assign({}, Ys), rs = ds) : ds === rs && (Xs = structuredClone(Ys))
      }
      Gd(ss, Xs)
    }

    function Jd(ss, ds, xs) {
      let fs = new Map,
        Bs = (ss, ds) => {
          fs.has(ss) || fs.set(ss, []), fs.get(ss).push(ds)
        };
      for (let Gs of ss.nodes()) {
        let ds = ss.node(Gs);
        if ("number" == typeof ds.rank && Bs(ds.rank, Gs), "number" == typeof ds.minRank && "number" == typeof ds.maxRank)
          for (let ss = ds.minRank; ss <= ds.maxRank; ss++) ss !== ds.rank && Bs(ss, Gs)
      }
      return ds.map((function(ds) {
        return xd(ss, ds, xs, fs.get(ds) || [])
      }))
    }

    function Bd(ss, ds, xs, fs) {
      let Bs = !0,
        Gs = new os;
      ss.forEach((function(ss) {
        xs.forEach((ss => Gs.setEdge(ss.left, ss.right)));
        let Ys = ss.graph().root,
          {
            result: Xs,
            usedBias: rs
          } = dd(ss, Ys, Gs, fs, Bs);
        ds && rs && (Bs = !Bs), Xs.vs.forEach(((ds, xs) => ss.node(ds).order = xs)),
          function(ss, ds, xs) {
            let fs, Bs = {};
            xs.forEach((xs => {
              let Gs, Ys, Xs = ss.parent(xs);
              for (; Xs;) {
                if (Gs = ss.parent(Xs), Gs ? (Ys = Bs[Gs], Bs[Gs] = Xs) : (Ys = fs, fs = Xs), Ys && Ys !== Xs) return void ds.setEdge(Ys, Xs);
                Xs = Gs
              }
            }))
          }(ss, Gs, Xs.vs)
      }))
    }

    function Gd(ss, ds) {
      Object.values(ds).forEach((ds => ds.forEach(((ds, xs) => ss.node(ds).order = xs))))
    }

    function Yd(ss, ds, xs) {
      if (ds > xs) {
        let ss = ds;
        ds = xs, xs = ss
      }
      let fs = ss[ds];
      fs || (ss[ds] = fs = {}), fs[xs] = !0
    }

    function Xd(ss, ds, xs) {
      if (ds > xs) {
        let ss = ds;
        ds = xs, xs = ss
      }
      let fs = ss[ds];
      return void 0 !== fs && Object.hasOwn(fs, xs)
    }

    function rd(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Gs = {},
        Ys = function(ss, ds, xs, fs) {
          let Bs = new os,
            Gs = ss.graph(),
            Ys = function(ss, ds, xs) {
              return (fs, Bs, Gs) => {
                let Ys, Xs = fs.node(Bs),
                  rs = fs.node(Gs),
                  Es = 0;
                if (Es += Xs.width / 2, Object.hasOwn(Xs, "labelpos")) switch (Xs.labelpos.toLowerCase()) {
                  case "l":
                    Ys = -Xs.width / 2;
                    break;
                  case "r":
                    Ys = Xs.width / 2
                }
                if (Ys && (Es += xs ? Ys : -Ys), Ys = void 0, Es += (Xs.dummy ? ds : ss) / 2, Es += (rs.dummy ? ds : ss) / 2, Es += rs.width / 2, Object.hasOwn(rs, "labelpos")) switch (rs.labelpos.toLowerCase()) {
                  case "l":
                    Ys = rs.width / 2;
                    break;
                  case "r":
                    Ys = -rs.width / 2
                }
                return Ys && (Es += xs ? Ys : -Ys), Es
              }
            }(Gs.nodesep, Gs.edgesep, fs);
          return ds.forEach((ds => {
            let fs;
            ds.forEach((ds => {
              let Gs = xs[ds];
              if (void 0 !== Gs) {
                if (Bs.setNode(Gs), void 0 !== fs) {
                  let Xs = xs[fs];
                  if (void 0 !== Xs) {
                    let xs = Bs.edge(Xs, Gs);
                    Bs.setEdge(Xs, Gs, Math.max(Ys(ss, ds, fs), xs || 0))
                  }
                }
                fs = ds
              }
            }))
          })), Bs
        }(ss, ds, xs, Bs),
        Xs = Bs ? "borderLeft" : "borderRight";

      function rs(ss, ds) {
        let xs = Ys.nodes().slice(),
          fs = {},
          Bs = xs.pop();
        for (; Bs;) {
          if (fs[Bs]) ss(Bs);
          else {
            fs[Bs] = !0, xs.push(Bs);
            for (let ss of ds(Bs)) xs.push(ss)
          }
          Bs = xs.pop()
        }
      }
      return rs((function(ss) {
        let ds = Ys.inEdges(ss);
        Gs[ss] = ds ? ds.reduce(((ss, ds) => {
          var xs;
          let fs = null != (xs = Gs[ds.v]) ? xs : 0,
            Bs = Ys.edge(ds);
          return Math.max(ss, fs + (void 0 !== Bs ? Bs : 0))
        }), 0) : 0
      }), (function(ss) {
        return Ys.predecessors(ss) || []
      })), rs((function(ds) {
        let xs = Ys.outEdges(ds),
          fs = Number.POSITIVE_INFINITY;
        xs && (fs = xs.reduce(((ss, ds) => {
          let xs = Gs[ds.w],
            fs = Ys.edge(ds);
          return Math.min(ss, (void 0 !== xs ? xs : 0) - (void 0 !== fs ? fs : 0))
        }), Number.POSITIVE_INFINITY));
        let Bs = ss.node(ds);
        fs !== Number.POSITIVE_INFINITY && Bs.borderType !== Xs && (Gs[ds] = Math.max(void 0 !== Gs[ds] ? Gs[ds] : 0, fs))
      }), (function(ss) {
        return Ys.successors(ss) || []
      })), Object.keys(fs).forEach((ss => {
        var ds;
        let fs = xs[ss];
        void 0 !== fs && (Gs[ss] = null != (ds = Gs[fs]) ? ds : 0)
      })), Gs
    }

    function Ed(ss, ds) {
      let xs, fs = ks(ss),
        Bs = Object.assign(function(ss, ds) {
          let xs = {};
          return ds.length && ds.reduce((function(ds, fs) {
            let Bs = 0,
              Gs = 0,
              Ys = ds.length,
              Xs = fs[fs.length - 1];
            return fs.forEach(((ds, rs) => {
              let Es = function(ss, ds) {
                  if (ss.node(ds).dummy) {
                    let xs = ss.predecessors(ds);
                    if (xs) return xs.find((ds => ss.node(ds).dummy))
                  }
                }(ss, ds),
                qs = Es ? ss.node(Es).order : Ys;
              (Es || ds === Xs) && (fs.slice(Gs, rs + 1).forEach((ds => {
                let fs = ss.predecessors(ds);
                fs && fs.forEach((fs => {
                  let Gs = ss.node(fs),
                    Ys = Gs.order;
                  (Ys < Bs || qs < Ys) && (!Gs.dummy || !ss.node(ds).dummy) && Yd(xs, fs, ds)
                }))
              })), Gs = rs + 1, Bs = qs)
            })), fs
          })), xs
        }(ss, fs), function(ss, ds) {
          let xs = {};

          function fs(ds, fs, Bs, Gs, Ys) {
            dj(fs, Bs).forEach((fs => {
              let Bs = ds[fs];
              if (void 0 !== Bs && ss.node(Bs).dummy) {
                let ds = ss.predecessors(Bs);
                ds && ds.forEach((ds => {
                  if (void 0 === ds) return;
                  let fs = ss.node(ds);
                  fs.dummy && (fs.order < Gs || fs.order > Ys) && Yd(xs, ds, Bs)
                }))
              }
            }))
          }
          return ds.length && ds.reduce((function(ds, xs) {
            let Bs = -1,
              Gs = -1,
              Ys = 0;
            return xs.forEach(((Xs, rs) => {
              if ("border" === ss.node(Xs).dummy) {
                let ds = ss.predecessors(Xs);
                if (ds && ds.length) {
                  let Xs = ds[0];
                  if (void 0 === Xs) return;
                  Gs = ss.node(Xs).order, fs(xs, Ys, rs, Bs, Gs), Ys = rs, Bs = Gs
                }
              }
              fs(xs, Ys, xs.length, Gs, ds.length)
            })), xs
          })), xs
        }(ss, fs)),
        Gs = {};
      ["u", "d"].forEach((Ys => {
        xs = "u" === Ys ? fs : Object.values(fs).reverse(), ["l", "r"].forEach((fs => {
          "r" === fs && (xs = xs.map((ss => Object.values(ss).reverse())));
          let Xs = function(ss, ds, xs, fs, Bs) {
              let Gs = {},
                Ys = {},
                Xs = {};
              return ds.forEach((ss => {
                ss.forEach(((ss, ds) => {
                  Gs[ss] = ss, Ys[ss] = ss, Xs[ss] = ds
                }))
              })), ds.forEach((ds => {
                let rs = -1,
                  Es = -1,
                  qs = !1,
                  Ns = ds,
                  Ks = ds.findIndex((ds => (null == Bs ? void 0 : Bs.includes(ds)) || qd(ds, ss, Bs)));
                Ks > 0 && (Ns = [ds[Ks], ...ds.slice(0, Ks), ...ds.slice(Ks + 1)], qs = !0), Ns.forEach((ds => {
                  var Ns;
                  let Ks = fs(ds);
                  if (Ks && Ks.length) {
                    null != Bs && Bs.includes(ds) && (Ks = Ks.filter((ds => qd(ds, ss, Bs))));
                    let fs = Ks.sort(((ss, ds) => {
                        let xs = Xs[ss],
                          fs = Xs[ds];
                        return (void 0 !== xs ? xs : 0) - (void 0 !== fs ? fs : 0)
                      })),
                      ws = (fs.length - 1) / 2;
                    for (let ss = Math.floor(ws), Bs = Math.ceil(ws); ss <= Bs; ++ss) {
                      let Bs = fs[ss];
                      if (void 0 === Bs) continue;
                      let Ks = Xs[Bs];
                      if (void 0 !== Ks && Ys[ds] === ds && rs < Ks && Xs[Bs] !== Es && !Xd(xs, ds, Bs)) {
                        let ss = Gs[Bs];
                        void 0 !== ss && (Ys[Bs] = ds, Ys[ds] = Gs[ds] = ss, rs = Ks, qs && (rs = -1, Es = null != (Ns = Xs[Bs]) ? Ns : -1, qs = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Gs,
                align: Ys
              }
            }(ss, xs, Bs, (ds => ("u" === Ys ? ss.predecessors(ds) : ss.successors(ds)) || []), ds),
            rs = rd(ss, xs, Xs.root, Xs.align, "r" === fs);
          "r" === fs && (rs = fj(rs, (ss => -ss))), Gs[Ys + fs] = rs
        }))
      }));
      let Ys = function(ss, ds) {
        return Object.values(ds).reduce(((ds, xs) => {
          let fs = Number.NEGATIVE_INFINITY,
            Bs = Number.POSITIVE_INFINITY;
          Object.entries(xs).forEach((ds => {
            let [xs, Gs] = ds, Ys = function(ss, ds) {
              return ss.node(ds).width
            }(ss, xs) / 2;
            fs = Math.max(Gs + Ys, fs), Bs = Math.min(Gs - Ys, Bs)
          }));
          let Gs = fs - Bs;
          return Gs < ds[0] && (ds = [Gs, xs]), ds
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ss, Gs);
      return function(ss, ds) {
          let xs = Object.values(ds),
            fs = Ms(Math.min, xs),
            Bs = Ms(Math.max, xs);
          ["u", "d"].forEach((xs => {
            ["l", "r"].forEach((Gs => {
              let Ys = xs + Gs,
                Xs = ss[Ys];
              if (!Xs || Xs === ds) return;
              let rs = Object.values(Xs),
                Es = fs - Ms(Math.min, rs);
              "l" !== Gs && (Es = Bs - Ms(Math.max, rs)), Es && (ss[Ys] = fj(Xs, (ss => ss + Es)))
            }))
          }))
        }(Gs, Ys),
        function(ss) {
          let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            xs = ss.ul;
          return xs ? fj(xs, ((xs, fs) => {
            var Bs, Gs;
            if (ds) {
              let xs = ds.toLowerCase(),
                Bs = ss[xs];
              if (Bs && void 0 !== Bs[fs]) return Bs[fs]
            }
            let Ys = Object.values(ss).map((ss => {
              let ds = ss[fs];
              return void 0 !== ds ? ds : 0
            })).sort(((ss, ds) => ss - ds));
            return ((null != (Bs = Ys[1]) ? Bs : 0) + (null != (Gs = Ys[2]) ? Gs : 0)) / 2
          })) : {}
        }(Gs, ss.graph().align)
    }

    function qd(ss, ds, xs) {
      var fs;
      if (!xs) return !1;
      let Bs = null == (fs = ds.node(ss)) ? void 0 : fs.edgeObj;
      if (!Bs || ds.node(ss).edgeLabel.reversed) return !1;
      let Gs = xs.indexOf(null == Bs ? void 0 : Bs.v),
        Ys = xs.indexOf(null == Bs ? void 0 : Bs.w);
      return -1 !== Gs && -1 !== Ys && Gs === (Ys + 1) % xs.length || Gs === (Ys - 1) % xs.length
    }

    function Nd(ss, ds) {
      (function(ss) {
        let ds = ks(ss),
          xs = ss.graph(),
          fs = xs.ranksep,
          Bs = xs.rankalign,
          Gs = 0;
        ds.forEach((ds => {
          let xs = ds.reduce(((ds, xs) => {
            var fs;
            let Bs = null != (fs = ss.node(xs).height) ? fs : 0;
            return ds > Bs ? ds : Bs
          }), 0);
          ds.forEach((ds => {
            let fs = ss.node(ds);
            fs.y = "top" === Bs ? Gs + fs.height / 2 : "bottom" === Bs ? Gs + xs - fs.height / 2 : Gs + xs / 2
          })), Gs += xs + fs
        }))
      })(ss = Is(ss)), Object.entries(Ed(ss, ds)).forEach((ds => {
        let [xs, fs] = ds;
        return ss.node(xs).x = fs
      }))
    }
    var Kd = new WeakMap;

    function wd(ss) {
      return Vd(ss, Ds, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
    }

    function Ld(ss, ds, xs) {
      let fs = ds;
      for (; void 0 !== fs;) {
        let ds = ss.parent(fs);
        if (ds === xs) return fs;
        fs = ds
      }
    }

    function Vd(ss, ds, xs) {
      var fs;
      let Bs = ss.nodes().filter((ds => ss.children(ds).length)),
        Gs = {};
      Bs.forEach((fs => {
        let Bs = ss.node(fs);
        if (Bs && Bs.rankdir) {
          let Ys = new os({
            multigraph: !0,
            compound: !0
          });
          Ys.setGraph({
            rankdir: Bs.rankdir
          });
          let Xs = ss.children(fs);
          Xs.forEach((ds => {
            let xs = {
              ...ss.node(ds)
            };
            Ys.setNode(ds, xs);
            let Bs = ss.parent(ds);
            Bs && Bs !== fs && Xs.includes(Bs) && Ys.setParent(ds, Bs)
          }));
          let rs = new Set;
          ss.edges().forEach((ds => {
            let xs = Ld(ss, ds.v, fs),
              Bs = Ld(ss, ds.w, fs);
            if (xs && Bs && xs !== Bs) {
              let fs = `${xs}\0${Bs}`;
              rs.has(fs) || (rs.add(fs), Ys.setEdge(xs, Bs, {
                ...ss.edge(ds)
              }))
            }
          })), Vd(Ys, ds, xs);
          let Es = cd(Ys);
          Fd(Es, ds, xs, null), Od(Ys, Es);
          let qs = 1 / 0,
            Ns = 1 / 0,
            Ks = -1 / 0,
            ws = -1 / 0;
          Ys.nodes().forEach((ss => {
            if (ss === fs) return;
            let ds = Ys.node(ss);
            ds && "number" == typeof ds.x && "number" == typeof ds.y && "number" == typeof ds.width && "number" == typeof ds.height && (qs = Math.min(qs, ds.x - ds.width / 2), Ks = Math.max(Ks, ds.x + ds.width / 2), Ns = Math.min(Ns, ds.y - ds.height / 2), ws = Math.max(ws, ds.y + ds.height / 2))
          })), (!isFinite(qs) || !isFinite(Ns) || !isFinite(Ks) || !isFinite(ws)) && (qs = Ns = 0, Ks = ws = 0);
          let Ls = Ks - qs,
            Vs = ws - Ns;
          Gs[fs] = {
            minX: qs,
            ix: Ns,
            maxX: Ks,
            Ox: ws,
            width: Ls,
            height: Vs,
            offsetX: qs,
            offsetY: Ns
          }, Bs._dagreClusterSubgraph = Ys
        }
      }));
      let Ys = [],
        Xs = new Map;
      Bs.forEach((ds => {
        let xs = ss.node(ds);
        xs && xs.rankdir && Gs[ds] && Xs.set(ds, (ss.children(ds) || []).filter((ss => ss !== ds)))
      }));
      let rs = new Set([...Xs.values()].flat()),
        Es = new Map;
      Xs.forEach(((ds, xs) => {
        rs.has(xs) || Es.set(xs, (ds => {
          let xs = [],
            fs = (ss.children(ds) || []).filter((ss => ss !== ds));
          for (; fs.length > 0;) {
            let ds = fs.shift();
            xs.push(ds), (ss.children(ds) || []).filter((ss => ss !== ds)).forEach((ss => fs.push(ss)))
          }
          return xs
        })(xs))
      }));
      let qs = new Set([...Es.values()].flat()),
        Ns = ss => {
          for (let [ds, xs] of Es)
            if (xs.includes(ss)) return ds;
          return ss
        },
        Ks = [];
      ss.edges().forEach((ds => {
        (qs.has(ds.v) || qs.has(ds.w)) && Ks.push({
          edge: ds,
          label: ss.edge(ds)
        })
      }));
      let ws = new Map;
      qs.forEach((ds => {
        let xs = ss.parent(ds);
        ws.set(ds, "string" == typeof xs ? xs : void 0)
      })), Es.forEach(((ds, xs) => {
        let fs = ss.node(xs),
          Bs = [];
        ds.forEach((ds => {
          let xs = ss.node(ds);
          xs && (Bs.push({
            id: ds,
            node: xs,
            parent: ws.get(ds)
          }), ss.removeNode(ds))
        }));
        let Xs = Ks.filter((ss => {
            let {
              edge: xs
            } = ss;
            return ds.includes(xs.v) || ds.includes(xs.w)
          })),
          rs = Gs[xs];
        fs && (Ys.push({
          clusterId: xs,
          subgraph: fs._dagreClusterSubgraph,
          bounds: rs,
          children: ds,
          removedNodes: Bs,
          removedEdges: Xs
        }), fs.width = rs.width, fs.height = rs.height)
      }));
      let Ls = new Set;
      Ks.forEach((ds => {
        let {
          edge: xs,
          label: fs
        } = ds, Bs = Ns(xs.v), Gs = Ns(xs.w);
        if (Bs !== Gs && ss.hasNode(Bs) && ss.hasNode(Gs)) {
          let ds = `${Bs}\0${Gs}`;
          Ls.has(ds) || (Ls.add(ds), ss.setEdge(Bs, Gs, {
            ...fs,
            width: 0,
            height: 0
          }))
        }
      }));
      let Vs = cd(ss),
        Fs = Fd(Vs, ds, xs, null != (fs = Kd.get(ss)) ? fs : null);
      Kd.set(ss, Fs), Od(ss, Vs), Ls.forEach((ds => {
        let xs = ds.indexOf("\0"),
          fs = ds.slice(0, xs),
          Bs = ds.slice(xs + 1);
        ss.hasEdge(fs, Bs) && ss.removeEdge(fs, Bs)
      })), Ys.forEach((ds => {
        let {
          clusterId: xs,
          subgraph: fs,
          bounds: Bs,
          removedNodes: Gs,
          removedEdges: Ys
        } = ds;
        var Xs, rs;
        let Es = ss.node(xs),
          qs = null != (Xs = null == Es ? void 0 : Es.x) ? Xs : 0,
          Ns = null != (rs = null == Es ? void 0 : Es.y) ? rs : 0,
          Ks = (Bs.minX + Bs.maxX) / 2,
          ws = (Bs.ix + Bs.Ox) / 2;
        Gs.forEach((ds => {
          let {
            id: xs,
            node: fs,
            parent: Bs
          } = ds;
          ss.setNode(xs, fs), void 0 !== Bs && ss.setParent(xs, Bs)
        })), Ys.forEach((ds => {
          let {
            edge: xs,
            label: fs
          } = ds;
          ss.setEdge(xs, fs)
        })), fs.nodes().forEach((ds => {
          if (ds === xs) return;
          let Bs = fs.node(ds),
            Gs = ss.node(ds);
          Gs && Bs && "number" == typeof Bs.x && "number" == typeof Bs.y && (Gs.x = qs + (Bs.x - Ks), Gs.y = Ns + (Bs.y - ws))
        })), delete Es._dagreClusterSubgraph
      })), Bs.forEach((ds => {
        var xs, fs;
        let Bs = ss.node(ds),
          Ys = Gs[ds];
        if (Bs && Bs.rankdir && Bs._dagreClusterSubgraph && Ys) {
          let Gs = Bs._dagreClusterSubgraph,
            Xs = null != (xs = Bs.x) ? xs : 0,
            rs = null != (fs = Bs.y) ? fs : 0,
            Es = (Ys.minX + Ys.maxX) / 2,
            qs = (Ys.ix + Ys.Ox) / 2;
          Gs.nodes().forEach((xs => {
            if (xs === ds) return;
            let fs = Gs.node(xs),
              Bs = ss.node(xs);
            if (Bs && fs && "number" == typeof fs.x && "number" == typeof fs.y) {
              let ss = fs.x - Es,
                ds = fs.y - qs;
              Bs.x = Xs + ss, Bs.y = rs + ds
            }
          })), delete Bs._dagreClusterSubgraph
        }
      }))
    }

    function Fd(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Bs, Gs;
      let Ys = !1 !== (null == xs ? void 0 : xs.useDynamic),
        Xs = Ys && null != (Bs = null == fs ? void 0 : fs.graph) ? Bs : null,
        rs = Ys && null != (Gs = null == fs ? void 0 : fs.rawNodes) ? Gs : null;
      ds("    makeSpaceForEdgeLabels", (() => function(ss) {
        let ds = ss.graph();
        ds.ranksep /= 2, ss.edges().forEach((xs => {
          var fs;
          let Bs = ss.edge(xs);
          Bs.minlen *= 2, "c" !== (null != (fs = Bs.labelpos) ? fs : "r").toLowerCase() && ("TB" === ds.rankdir || "BT" === ds.rankdir ? Bs.width += Bs.labeloffset : Bs.height += Bs.labeloffset)
        }))
      }(ss))), ds("    removeSelfEdges", (() => function(ss) {
        ss.edges().forEach((ds => {
          if (ds.v === ds.w) {
            let xs = ss.node(ds.v);
            xs.selfEdges || (xs.selfEdges = []), xs.selfEdges.push({
              e: ds,
              label: ss.edge(ds)
            }), ss.removeEdge(ds)
          }
        }))
      }(ss))), ds("    acyclic", (() => wj(ss, Xs))), ds("    nestingGraph.run", (() => aj(ss))), ds("    rank", (() => Zj(Is(ss)))), ds("    injectEdgeLabelProxies", (() => function(ss) {
        ss.edges().forEach((ds => {
          let xs = ss.edge(ds);
          if (xs.width && xs.height) {
            let xs = ss.node(ds.v),
              fs = {
                rank: (ss.node(ds.w).rank - xs.rank) / 2 + xs.rank,
                e: ds
              };
            ms(ss, "edge-proxy", fs, "_ep")
          }
        }))
      }(ss))), ds("    removeEmptyRanks", (() => function(ss) {
        let ds = ss.nodes().map((ds => ss.node(ds).rank)).filter((ss => void 0 !== ss)),
          xs = Ms(Math.min, ds),
          fs = [];
        ss.nodes().forEach((ds => {
          let Bs = ss.node(ds).rank - xs;
          fs[Bs] || (fs[Bs] = []), fs[Bs].push(ds)
        }));
        let Bs = 0,
          Gs = ss.graph().nodeRankFactor;
        Array.from(fs).forEach(((ds, xs) => {
          void 0 === ds && xs % Gs !== 0 ? --Bs : void 0 !== ds && Bs && ds.forEach((ds => ss.node(ds).rank += Bs))
        }))
      }(ss))), ds("    nestingGraph.cleanup", (() => function(ss) {
        let ds = ss.graph();
        ss.removeNode(ds.nestingRoot), delete ds.nestingRoot, ss.edges().forEach((ds => {
          ss.edge(ds).nestingEdge && ss.removeEdge(ds)
        }))
      }(ss))), ds("    normalizeRanks", (() => function(ss) {
        let ds = ss.nodes().map((ds => {
            let xs = ss.node(ds).rank;
            return void 0 === xs ? Number.MAX_VALUE : xs
          })),
          xs = Ms(Math.min, ds);
        ss.nodes().forEach((ds => {
          let fs = ss.node(ds);
          Object.hasOwn(fs, "rank") && (fs.rank -= xs)
        }))
      }(ss))), ds("    assignRankMinMax", (() => function(ss) {
        let ds = 0;
        ss.nodes().forEach((xs => {
          let fs = ss.node(xs);
          fs.borderTop && (fs.minRank = ss.node(fs.borderTop).rank, fs.maxRank = ss.node(fs.borderBottom).rank, ds = Math.max(ds, fs.maxRank))
        })), ss.graph().maxRank = ds
      }(ss))), ds("    removeEdgeLabelProxies", (() => function(ss) {
        ss.nodes().forEach((ds => {
          let xs = ss.node(ds);
          if ("edge-proxy" === xs.dummy) {
            let fs = xs;
            ss.edge(fs.e).labelRank = xs.rank, ss.removeNode(ds)
          }
        }))
      }(ss))), ds("    normalize.run", (() => Lj(ss))), ds("    parentDummyChains", (() => zj(ss))), ds("    addBorderSegments", (() => oj(ss))), ds("    order", (() => fd(ss, xs, rs))), ds("    insertSelfEdges", (() => function(ss) {
        ks(ss).forEach((ds => {
          let xs = 0;
          ds.forEach(((ds, fs) => {
            let Bs = ss.node(ds);
            "number" != typeof Bs.rank && (Bs.rank = 0), Bs.order = fs + xs, (Bs.selfEdges || []).forEach((ds => {
              ms(ss, "selfedge", {
                width: ds.label.width,
                height: ds.label.height,
                rank: Bs.rank,
                order: fs + ++xs,
                e: ds.e,
                edgeLabel: ds.label
              }, "_se"), (!Array.isArray(ds.label.points) || 7 !== ds.label.points.length) && (ds.label.points = [{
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
            })), delete Bs.selfEdges
          }))
        }))
      }(ss))), ds("    adjustCoordinateSystem", (() => function(ss) {
        var ds;
        let xs = null == (ds = ss.graph().rankdir) ? void 0 : ds.toLowerCase();
        ("lr" === xs || "rl" === xs) && Qj(ss)
      }(ss))), ds("    position", (() => Nd(ss, xs.corePath))), ds("    positionSelfEdges", (() => function(ss) {
        ss.nodes().forEach((ds => {
          let xs = ss.node(ds),
            fs = ss => "number" == typeof ss && isFinite(ss);
          if ("selfedge" === xs.dummy) {
            let Bs = xs,
              Gs = ss.node(Bs.e.v),
              Ys = fs(null == Gs ? void 0 : Gs.x) ? Gs.x : 0,
              Xs = fs(null == Gs ? void 0 : Gs.y) ? Gs.y : 0,
              rs = fs(null == Gs ? void 0 : Gs.width) ? Gs.width : 0,
              Es = fs(null == Gs ? void 0 : Gs.height) ? Gs.height : 0,
              qs = fs(xs.x) ? xs.x : Ys,
              Ns = fs(xs.y) ? xs.y : Xs,
              Ks = rs / 2,
              ws = Es / 2;
            Bs.edgeLabel.points = [{
              x: qs + Ks,
              y: Ns - ws
            }, {
              x: qs + Ks,
              y: Ns - ws
            }, {
              x: qs,
              y: Ns
            }, {
              x: qs - Ks,
              y: Ns + ws
            }, {
              x: qs - Ks,
              y: Ns + ws
            }, {
              x: qs,
              y: Ns
            }, {
              x: qs,
              y: Ns
            }], Bs.edgeLabel.x = qs, Bs.edgeLabel.y = Ns, ss.setEdge(Bs.e, Bs.edgeLabel), ss.removeNode(ds)
          } else xs && Array.isArray(xs.selfEdges) && xs.selfEdges.forEach((ss => {
            if (!Array.isArray(ss.label.points) || 7 !== ss.label.points.length) {
              let ds = fs(xs.x) ? xs.x : 0,
                Bs = fs(xs.y) ? xs.y : 0,
                Gs = (fs(xs.width) ? xs.width : 0) / 2,
                Ys = (fs(xs.height) ? xs.height : 0) / 2;
              ss.label.points = [{
                x: ds + Gs,
                y: Bs - Ys
              }, {
                x: ds + Gs,
                y: Bs - Ys
              }, {
                x: ds,
                y: Bs
              }, {
                x: ds - Gs,
                y: Bs + Ys
              }, {
                x: ds - Gs,
                y: Bs + Ys
              }, {
                x: ds,
                y: Bs
              }, {
                x: ds,
                y: Bs
              }]
            }
          }))
        }))
      }(ss)));
      let Es = JSON.parse(JSON.stringify(ss._nodes));
      return ds("    removeBorderNodes", (() => function(ss) {
        ss.nodes().forEach((ds => {
          if (ss.children(ds).length) {
            let xs = ss.node(ds),
              fs = ss.node(xs.borderTop),
              Bs = ss.node(xs.borderBottom),
              Gs = ss.node(xs.borderLeft[xs.borderLeft.length - 1]),
              Ys = ss.node(xs.borderRight[xs.borderRight.length - 1]);
            xs.width = Math.abs(Ys.x - Gs.x), xs.height = Math.abs(Bs.y - fs.y), xs.x = Gs.x + xs.width / 2, xs.y = fs.y + xs.height / 2
          }
        })), ss.nodes().forEach((ds => {
          "border" === ss.node(ds).dummy && ss.removeNode(ds)
        }))
      }(ss))), ds("    normalize.undo", (() => function(ss) {
        ss.graph().dummyChains.forEach((ds => {
          let xs, fs = ss.node(ds),
            Bs = fs.edgeLabel;
          for (ss.setEdge(fs.edgeObj, Bs); fs.dummy;) xs = ss.successors(ds)[0], ss.removeNode(ds), Bs.points.push({
            x: fs.x,
            y: fs.y
          }), "edge-label" === fs.dummy && (Bs.x = fs.x, Bs.y = fs.y, Bs.width = fs.width, Bs.height = fs.height), ds = xs, fs = ss.node(ds)
        }))
      }(ss))), ds("    fixupEdgeLabelCoords", (() => function(ss) {
        ss.edges().forEach((ds => {
          let xs = ss.edge(ds);
          if (Object.hasOwn(xs, "x")) switch (("l" === xs.labelpos || "r" === xs.labelpos) && (xs.width -= xs.labeloffset), xs.labelpos) {
            case "l":
              xs.x -= xs.width / 2 + xs.labeloffset;
              break;
            case "r":
              xs.x += xs.width / 2 + xs.labeloffset
          }
        }))
      }(ss))), ds("    undoCoordinateSystem", (() => Ij(ss))), ds("    translateGraph", (() => function(ss) {
        let ds = Number.POSITIVE_INFINITY,
          xs = 0,
          fs = Number.POSITIVE_INFINITY,
          Bs = 0,
          Gs = ss.graph(),
          Ys = Gs.marginx || 0,
          Xs = Gs.marginy || 0;

        function rs(ss) {
          let Gs = ss.x,
            Ys = ss.y,
            Xs = ss.width,
            rs = ss.height;
          ds = Math.min(ds, Gs - Xs / 2), xs = Math.max(xs, Gs + Xs / 2), fs = Math.min(fs, Ys - rs / 2), Bs = Math.max(Bs, Ys + rs / 2)
        }
        ss.nodes().forEach((ds => rs(ss.node(ds)))), ss.edges().forEach((ds => {
          let xs = ss.edge(ds);
          Object.hasOwn(xs, "x") && rs(xs)
        })), ds -= Ys, fs -= Xs, ss.nodes().forEach((xs => {
          let Bs = ss.node(xs);
          Bs.x -= ds, Bs.y -= fs
        })), ss.edges().forEach((xs => {
          let Bs = ss.edge(xs);
          Bs.points.forEach((ss => {
            ss.x -= ds, ss.y -= fs
          })), Object.hasOwn(Bs, "x") && (Bs.x -= ds), Object.hasOwn(Bs, "y") && (Bs.y -= fs)
        })), Gs.width = xs - ds + Ys, Gs.height = Bs - fs + Xs
      }(ss))), ds("    assignNodeIntersects", (() => function(ss) {
        ss.edges().forEach((ds => {
          if (ds.v === ds.w) return;
          let xs, fs, Bs = ss.edge(ds),
            Gs = ss.node(ds.v),
            Ys = ss.node(ds.w);
          Bs.points ? (xs = Bs.points[0], fs = Bs.points[Bs.points.length - 1]) : (Bs.points = [], xs = Ys, fs = Gs), Bs.points.unshift(Qs(Gs, xs)), Bs.points.push(Qs(Ys, fs))
        }))
      }(ss))), ds("    reversePoints", (() => function(ss) {
        ss.edges().forEach((ds => {
          let xs = ss.edge(ds);
          xs.reversed && xs.points.reverse()
        }))
      }(ss))), ds("    acyclic.undo", (() => function(ss) {
        ss.edges().forEach((ds => {
          let xs = ss.edge(ds);
          if (xs.reversed) {
            ss.removeEdge(ds);
            let fs = xs.forwardName;
            delete xs.reversed, delete xs.forwardName, ss.setEdge(ds.w, ds.v, xs, fs)
          }
        }))
      }(ss))), {
        graph: ss,
        rawNodes: Es
      }
    }

    function Od(ss, ds) {
      ss.nodes().forEach((xs => {
        let fs = ss.node(xs),
          Bs = ds.node(xs);
        fs && (fs.x = Bs.x, fs.y = Bs.y, fs.order = Bs.order, fs.rank = Bs.rank, ds.children(xs).length && (fs.width = Bs.width, fs.height = Bs.height))
      })), ss.edges().forEach((xs => {
        let fs = ss.edge(xs),
          Bs = ds.edge(xs);
        fs.points = Bs.points, Object.hasOwn(Bs, "x") && (fs.x = Bs.x, fs.y = Bs.y)
      })), ss.graph().width = ds.graph().width, ss.graph().height = ds.graph().height
    }
    var pd = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      ud = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      gd = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      ed = ["width", "height", "rank"],
      Rd = {
        width: 0,
        height: 0
      },
      Sd = ["minlen", "weight", "width", "height", "labeloffset"],
      bd = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Wd = ["labelpos"];

    function cd(ss) {
      let ds = new os({
          multigraph: !0,
          compound: !0
        }),
        xs = vd(ss.graph());
      return ds.setGraph(Object.assign({}, ud, Hd(xs, pd), xj(xs, gd))), ss.nodes().forEach((xs => {
        let fs = Hd(vd(ss.node(xs)), ed);
        Object.keys(Rd).forEach((ss => {
          void 0 === fs[ss] && (fs[ss] = Rd[ss])
        })), ds.setNode(xs, fs);
        let Bs = ss.parent(xs);
        void 0 !== Bs && ds.setParent(xs, Bs)
      })), ss.edges().forEach((xs => {
        let fs = vd(ss.edge(xs));
        ds.setEdge(xs, Object.assign({}, bd, Hd(fs, Sd), xj(fs, Wd)))
      })), ds
    }

    function Hd(ss, ds) {
      return fj(xj(ss, ds), Number)
    }

    function vd(ss) {
      let ds = {};
      return ss && Object.entries(ss).forEach((ss => {
        let [xs, fs] = ss;
        "string" == typeof xs && (xs = xs.toLowerCase()), ds[xs] = fs
      })), ds
    }

    function Ud(ss) {
      let ds = ks(ss),
        xs = new os({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ss.nodes().forEach((ds => {
        xs.setNode(ds, {
          label: ds
        }), xs.setParent(ds, "layer" + ss.node(ds).rank)
      })), ss.edges().forEach((ss => xs.setEdge(ss.v, ss.w, {}, ss.name))), ds.forEach(((ss, ds) => {
        let fs = "layer" + ds;
        xs.setNode(fs, {
          rank: "same"
        }), ss.reduce(((ss, ds) => (xs.setEdge(ss, ds, {
          style: "invis"
        }), ds)))
      })), xs
    }
    var Td = {
        time: hs,
        notime: Ds
      },
      yd = {
        graphlib: Gs,
        version: Gj,
        layout: wd,
        debug: Ud,
        util: {
          time: hs,
          notime: Ds
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);