/*! For license information please see qj933q.136.dfede3fa.chunk.js.LICENSE.txt */
export const id = 136;
export const ids = [136];
export const modules = {
  7582: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Graph: () => Es,
      debug: () => rf,
      default: () => If,
      graphlib: () => Ds,
      layout: () => Af,
      util: () => uf,
      version: () => lQ
    });
    var Ts = Object.defineProperty,
      ws = (ss, Qs, fs) => ((ss, Qs, fs) => Qs in ss ? Ts(ss, Qs, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: fs
      }) : ss[Qs] = fs)(ss, "symbol" != typeof Qs ? Qs + "" : Qs, fs),
      Ds = {};
    ((ss, Qs) => {
      for (var fs in Qs) Ts(ss, fs, {
        get: Qs[fs],
        enumerable: !0
      })
    })(Ds, {
      Graph: () => Es,
      alg: () => ys
    });
    var Ks = Object.defineProperty,
      ls = (ss, Qs) => {
        for (var fs in Qs) Ks(ss, fs, {
          get: Qs[fs],
          enumerable: !0
        })
      },
      Fs = class {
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
        setNodes(ss, Qs) {
          return ss.forEach((ss => {
            void 0 !== Qs ? this.setNode(ss, Qs) : this.setNode(ss)
          })), this
        }
        setNode(ss, Qs) {
          return ss in this._nodes ? (arguments.length > 1 && (this._nodes[ss] = Qs), this) : (this._nodes[ss] = arguments.length > 1 ? Qs : this._defaultNodeLabelFn(ss), this._isCompound && (this._parent[ss] = "\0", this._children[ss] = {}, this._children["\0"][ss] = !0), this._in[ss] = {}, this._preds[ss] = {}, this._out[ss] = {}, this._sucs[ss] = {}, ++this._nodeCount, this)
        }
        node(ss) {
          return this._nodes[ss]
        }
        hasNode(ss) {
          return ss in this._nodes
        }
        removeNode(ss) {
          if (ss in this._nodes) {
            let Qs = ss => this.removeEdge(this._edgeObjs[ss]);
            delete this._nodes[ss], this._isCompound && (this._removeFromParentsChildList(ss), delete this._parent[ss], this.children(ss).forEach((ss => {
              this.setParent(ss)
            })), delete this._children[ss]), Object.keys(this._in[ss]).forEach(Qs), delete this._in[ss], delete this._preds[ss], Object.keys(this._out[ss]).forEach(Qs), delete this._out[ss], delete this._sucs[ss], --this._nodeCount
          }
          return this
        }
        setParent(ss, Qs) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Qs) Qs = "\0";
          else {
            for (let fs = Qs += ""; void 0 !== fs; fs = this.parent(fs))
              if (fs === ss) throw new Error("Setting " + Qs + " as parent of " + ss + " would create a cycle");
            this.setNode(Qs)
          }
          return this.setNode(ss), this._removeFromParentsChildList(ss), this._parent[ss] = Qs, this._children[Qs][ss] = !0, this
        }
        parent(ss) {
          if (this._isCompound) {
            let Qs = this._parent[ss];
            if ("\0" !== Qs) return Qs
          }
        }
        children() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Qs = this._children[ss];
            if (Qs) return Object.keys(Qs)
          } else {
            if ("\0" === ss) return this.nodes();
            if (this.hasNode(ss)) return []
          }
          return []
        }
        predecessors(ss) {
          let Qs = this._preds[ss];
          if (Qs) return Object.keys(Qs)
        }
        successors(ss) {
          let Qs = this._sucs[ss];
          if (Qs) return Object.keys(Qs)
        }
        neighbors(ss) {
          let Qs = this.predecessors(ss);
          if (Qs) {
            let fs = new Set(Qs),
              Ts = this.successors(ss);
            if (Ts)
              for (let ss of Ts) fs.add(ss);
            return Array.from(fs.values())
          }
        }
        isLeaf(ss) {
          var Qs;
          let fs;
          return fs = this.isDirected() ? this.successors(ss) : this.neighbors(ss), 0 === (null != (Qs = null == fs ? void 0 : fs.length) ? Qs : 0)
        }
        filterNodes(ss) {
          let Qs = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Qs.setGraph(this.graph()), Object.entries(this._nodes).forEach((fs => {
            let [Ts, ws] = fs;
            ss(Ts) && Qs.setNode(Ts, ws)
          })), Object.values(this._edgeObjs).forEach((ss => {
            Qs.hasNode(ss.v) && Qs.hasNode(ss.w) && Qs.setEdge(ss, this.edge(ss))
          }));
          let fs = {},
            Ts = ss => {
              let ws = this.parent(ss);
              return !ws || Qs.hasNode(ws) ? (fs[ss] = ws, ws) : ws in fs ? fs[ws] : Ts(ws)
            };
          return this._isCompound && Qs.nodes().forEach((ss => Qs.setParent(ss, Ts(ss)))), Qs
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
        setPath(ss, Qs) {
          return ss.reduce(((ss, fs) => (void 0 !== Qs ? this.setEdge(ss, fs, Qs) : this.setEdge(ss, fs), fs))), this
        }
        setEdge(ss, Qs, fs, Ts) {
          let ws, Ds, Ks, ls, Fs = !1;
          "object" == typeof ss && null !== ss && "v" in ss ? (ws = ss.v, Ds = ss.w, Ks = ss.name, 2 === arguments.length && (ls = Qs, Fs = !0)) : (ws = ss, Ds = Qs, Ks = Ts, arguments.length > 2 && (ls = fs, Fs = !0)), ws = "" + ws, Ds = "" + Ds, void 0 !== Ks && (Ks = "" + Ks);
          let Us = Hs(this._isDirected, ws, Ds, Ks);
          if (Us in this._edgeLabels) return Fs && (this._edgeLabels[Us] = ls), this;
          if (void 0 !== Ks && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(ws), this.setNode(Ds), this._edgeLabels[Us] = Fs ? ls : this._defaultEdgeLabelFn(ws, Ds, Ks);
          let as = function(ss, Qs, fs, Ts) {
            let ws = "" + Qs,
              Ds = "" + fs;
            if (!ss && ws > Ds) {
              let ss = ws;
              ws = Ds, Ds = ss
            }
            let Ks = {
              v: ws,
              w: Ds
            };
            return Ts && (Ks.name = Ts), Ks
          }(this._isDirected, ws, Ds, Ks);
          return ws = as.v, Ds = as.w, Object.freeze(as), this._edgeObjs[Us] = as, vs(this._preds[Ds], ws), vs(this._sucs[ws], Ds), this._in[Ds][Us] = as, this._out[ws][Us] = as, this._edgeCount++, this
        }
        edge(ss, Qs, fs) {
          let Ts = 1 === arguments.length ? as(this._isDirected, ss) : Hs(this._isDirected, ss, Qs, fs);
          return this._edgeLabels[Ts]
        }
        edgeAsObj(ss, Qs, fs) {
          let Ts = 1 === arguments.length ? this.edge(ss) : this.edge(ss, Qs, fs);
          return "object" != typeof Ts || null === Ts ? {
            label: Ts
          } : Ts
        }
        hasEdge(ss, Qs, fs) {
          return (1 === arguments.length ? as(this._isDirected, ss) : Hs(this._isDirected, ss, Qs, fs)) in this._edgeLabels
        }
        removeEdge(ss, Qs, fs) {
          let Ts = 1 === arguments.length ? as(this._isDirected, ss) : Hs(this._isDirected, ss, Qs, fs),
            ws = this._edgeObjs[Ts];
          if (ws) {
            let ss = ws.v,
              Qs = ws.w;
            delete this._edgeLabels[Ts], delete this._edgeObjs[Ts], Us(this._preds[Qs], ss), Us(this._sucs[ss], Qs), delete this._in[Qs][Ts], delete this._out[ss][Ts], this._edgeCount--
          }
          return this
        }
        inEdges(ss, Qs) {
          return this.isDirected() ? this.filterEdges(this._in[ss], ss, Qs) : this.nodeEdges(ss, Qs)
        }
        outEdges(ss, Qs) {
          return this.isDirected() ? this.filterEdges(this._out[ss], ss, Qs) : this.nodeEdges(ss, Qs)
        }
        nodeEdges(ss, Qs) {
          if (ss in this._nodes) return this.filterEdges({
            ...this._in[ss],
            ...this._out[ss]
          }, ss, Qs)
        }
        _removeFromParentsChildList(ss) {
          delete this._children[this._parent[ss]][ss]
        }
        filterEdges(ss, Qs, fs) {
          if (!ss) return;
          let Ts = Object.values(ss);
          return fs ? Ts.filter((ss => ss.v === Qs && ss.w === fs || ss.v === fs && ss.w === Qs)) : Ts
        }
      };

    function vs(ss, Qs) {
      ss[Qs] ? ss[Qs]++ : ss[Qs] = 1
    }

    function Us(ss, Qs) {
      void 0 !== ss[Qs] && !--ss[Qs] && delete ss[Qs]
    }

    function Hs(ss, Qs, fs, Ts) {
      let ws = "" + Qs,
        Ds = "" + fs;
      if (!ss && ws > Ds) {
        let ss = ws;
        ws = Ds, Ds = ss
      }
      return ws + "\x01" + Ds + "\x01" + (void 0 === Ts ? "\0" : Ts)
    }

    function as(ss, Qs) {
      return Hs(ss, Qs.v, Qs.w, Qs.name)
    }

    function Bs(ss) {
      let Qs = {
          options: {
            directed: ss.isDirected(),
            multigraph: ss.isMultigraph(),
            compound: ss.isCompound()
          },
          nodes: Os(ss),
          edges: As(ss)
        },
        fs = ss.graph();
      return void 0 !== fs && (Qs.value = structuredClone(fs)), Qs
    }

    function Os(ss) {
      return ss.nodes().map((Qs => {
        let fs = ss.node(Qs),
          Ts = ss.parent(Qs),
          ws = {
            v: Qs
          };
        return void 0 !== fs && (ws.value = fs), void 0 !== Ts && (ws.parent = Ts), ws
      }))
    }

    function As(ss) {
      return ss.edges().map((Qs => {
        let fs = ss.edge(Qs),
          Ts = {
            v: Qs.v,
            w: Qs.w
          };
        return void 0 !== Qs.name && (Ts.name = Qs.name), void 0 !== fs && (Ts.value = fs), Ts
      }))
    }

    function Ms(ss) {
      let Qs = new Fs(ss.options);
      return void 0 !== ss.value && Qs.setGraph(ss.value), ss.nodes.forEach((ss => {
        Qs.setNode(ss.v, ss.value), ss.parent && Qs.setParent(ss.v, ss.parent)
      })), ss.edges.forEach((ss => {
        Qs.setEdge({
          v: ss.v,
          w: ss.w,
          name: ss.name
        }, ss.value)
      })), Qs
    }
    ls({}, {
      read: () => Ms,
      write: () => Bs
    });
    var ys = {};
    ls(ys, {
      CycleException: () => ts,
      bellmanFord: () => ns,
      components: () => Ns,
      dijkstra: () => Cs,
      dijkstraAll: () => ks,
      findCycles: () => Zs,
      floydWarshall: () => ds,
      isAcyclic: () => us,
      postorder: () => qs,
      preorder: () => ms,
      prim: () => is,
      shortestPaths: () => Vs,
      tarjan: () => hs,
      topsort: () => rs
    });
    var es = () => 1;

    function ns(ss, Qs, fs, Ts) {
      return function(ss, Qs, fs, Ts) {
        let ws, Ds = {},
          Ks = 0,
          ls = ss.nodes(),
          Fs = function(ss) {
            let Qs = Ds[ss.v],
              Ts = Ds[ss.w];
            if (!Qs || !Ts) return;
            let Ks = fs(ss);
            Qs.distance + Ks < Ts.distance && (Ds[ss.w] = {
              distance: Qs.distance + Ks,
              predecessor: ss.v
            }, ws = !0)
          },
          vs = function() {
            ls.forEach((function(ss) {
              Ts(ss).forEach((function(Qs) {
                let fs = Qs.v === ss ? Qs.v : Qs.w,
                  Ts = fs === Qs.v ? Qs.w : Qs.v;
                Fs({
                  v: fs,
                  w: Ts
                })
              }))
            }))
          };
        ls.forEach((function(ss) {
          let fs = ss === Qs ? 0 : Number.POSITIVE_INFINITY;
          Ds[ss] = {
            distance: fs,
            predecessor: ""
          }
        }));
        let Us = ls.length;
        for (let Hs = 1; Hs < Us && (ws = !1, Ks++, vs(), ws); Hs++);
        if (Ks === Us - 1 && (ws = !1, vs(), ws)) throw new Error("The graph contains a negative weight cycle");
        return Ds
      }(ss, String(Qs), fs || es, Ts || function(Qs) {
        var fs;
        return null != (fs = ss.outEdges(Qs)) ? fs : []
      })
    }

    function Ns(ss) {
      let Qs, fs = {},
        Ts = [];

      function ws(Ts) {
        var Ds, Ks;
        Ts in fs || (fs[Ts] = !0, Qs.push(Ts), null == (Ds = ss.successors(Ts)) || Ds.forEach(ws), null == (Ks = ss.predecessors(Ts)) || Ks.forEach(ws))
      }
      return ss.nodes().forEach((function(ss) {
        Qs = [], ws(ss), Qs.length && Ts.push(Qs)
      })), Ts
    }
    var cs = class {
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
          let Qs = this._keyIndices[ss];
          if (void 0 !== Qs) return this._arr[Qs].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ss, Qs) {
          let fs = this._keyIndices,
            Ts = String(ss);
          if (!(Ts in fs)) {
            let ss = this._arr,
              ws = ss.length;
            return fs[Ts] = ws, ss.push({
              key: Ts,
              priority: Qs
            }), this._decrease(ws), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ss = this._arr.pop();
          return delete this._keyIndices[ss.key], this._heapify(0), ss.key
        }
        decrease(ss, Qs) {
          let fs = this._keyIndices[ss];
          if (void 0 === fs) throw new Error(`Key not found: ${ss}`);
          let Ts = this._arr[fs].priority;
          if (Qs > Ts) throw new Error(`New priority is greater than current priority. Key: ${ss} Old: ${Ts} New: ${Qs}`);
          this._arr[fs].priority = Qs, this._decrease(fs)
        }
        _heapify(ss) {
          let Qs = this._arr,
            fs = 2 * ss,
            Ts = fs + 1,
            ws = ss;
          fs < Qs.length && (ws = Qs[fs].priority < Qs[ws].priority ? fs : ws, Ts < Qs.length && (ws = Qs[Ts].priority < Qs[ws].priority ? Ts : ws), ws !== ss && (this._swap(ss, ws), this._heapify(ws)))
        }
        _decrease(ss) {
          let Qs, fs = this._arr,
            Ts = fs[ss].priority;
          for (; 0 !== ss && (Qs = ss >> 1, !(fs[Qs].priority < Ts));) this._swap(ss, Qs), ss = Qs
        }
        _swap(ss, Qs) {
          let fs = this._arr,
            Ts = this._keyIndices,
            ws = fs[ss],
            Ds = fs[Qs];
          fs[ss] = Ds, fs[Qs] = ws, Ts[Ds.key] = ss, Ts[ws.key] = Qs
        }
      },
      Gs = () => 1;

    function Cs(ss, Qs, fs, Ts) {
      return function(ss, Qs, fs, Ts) {
        let ws, Ds, Ks = {},
          ls = new cs,
          Fs = function(ss) {
            let Qs = ss.v !== ws ? ss.v : ss.w,
              Ts = Ks[Qs];
            if (!Ts) return;
            let Fs = fs(ss),
              vs = Ds.distance + Fs;
            if (Fs < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ss + " Weight: " + Fs);
            vs < Ts.distance && (Ts.distance = vs, Ts.predecessor = ws, ls.decrease(Qs, vs))
          };
        for (ss.nodes().forEach((function(ss) {
            let fs = ss === Qs ? 0 : Number.POSITIVE_INFINITY;
            Ks[ss] = {
              distance: fs,
              predecessor: ""
            }, ls.add(ss, fs)
          })); ls.size() > 0;) {
          ws = ls.removeMin();
          let ss = Ks[ws];
          if (!ss || ss.distance === Number.POSITIVE_INFINITY) break;
          Ds = ss, Ts(ws).forEach(Fs)
        }
        return Ks
      }(ss, String(Qs), fs || Gs, Ts || function(Qs) {
        var fs;
        return null != (fs = ss.outEdges(Qs)) ? fs : []
      })
    }

    function ks(ss, Qs, fs) {
      return ss.nodes().reduce((function(Ts, ws) {
        return Ts[ws] = Cs(ss, ws, Qs, fs), Ts
      }), {})
    }

    function hs(ss) {
      let Qs = 0,
        fs = [],
        Ts = {},
        ws = [];

      function Ds(Ks) {
        var ls;
        let Fs = Ts[Ks] = {
          onStack: !0,
          lowlink: Qs,
          index: Qs++
        };
        if (fs.push(Ks), null == (ls = ss.successors(Ks)) || ls.forEach((function(ss) {
            if (ss in Ts) {
              let Qs = Ts[ss];
              null != Qs && Qs.onStack && (Fs.lowlink = Math.min(Fs.lowlink, Qs.index))
            } else {
              Ds(ss);
              let Qs = Ts[ss];
              Qs && (Fs.lowlink = Math.min(Fs.lowlink, Qs.lowlink))
            }
          })), Fs.lowlink === Fs.index) {
          let ss, Qs = [];
          do {
            ss = fs.pop();
            let ws = Ts[ss];
            ws && (ws.onStack = !1), Qs.push(ss)
          } while (Ks !== ss);
          ws.push(Qs)
        }
      }
      return ss.nodes().forEach((function(ss) {
        ss in Ts || Ds(ss)
      })), ws
    }

    function Zs(ss) {
      return hs(ss).filter((function(Qs) {
        var fs;
        let Ts = Qs[0];
        return !!Ts && (Qs.length > 1 || 1 === Qs.length && (null != (fs = ss.outEdges(Ts, Ts)) ? fs : []).length > 0)
      }))
    }
    var Ls = () => 1;

    function ds(ss, Qs, fs) {
      return function(ss, Qs, fs) {
        let Ts = {},
          ws = ss.nodes();
        return ws.forEach((function(ss) {
          let Ds = {};
          Ts[ss] = Ds, Ds[ss] = {
            distance: 0,
            predecessor: ""
          }, ws.forEach((function(Qs) {
            ss !== Qs && (Ds[Qs] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), fs(ss).forEach((function(fs) {
            let Ts = fs.v === ss ? fs.w : fs.v,
              ws = Qs(fs);
            Ds[Ts] = {
              distance: ws,
              predecessor: ss
            }
          }))
        })), ws.forEach((function(ss) {
          let Qs = Ts[ss];
          Qs && ws.forEach((function(fs) {
            let Ds = Ts[fs];
            Ds && ws.forEach((function(fs) {
              let Ts = Ds[ss],
                ws = Qs[fs],
                Ks = Ds[fs];
              if (Ts && ws && Ks) {
                let ss = Ts.distance + ws.distance;
                ss < Ks.distance && (Ks.distance = ss, Ks.predecessor = ws.predecessor)
              }
            }))
          }))
        })), Ts
      }(ss, Qs || Ls, fs || function(Qs) {
        var fs;
        return null != (fs = ss.outEdges(Qs)) ? fs : []
      })
    }
    var ts = class extends Error {
      constructor(ss) {
        super(ss), this.name = "CycleException"
      }
    };

    function rs(ss) {
      let Qs = {},
        fs = {},
        Ts = [];
      if (ss.sinks().forEach((function ws(Ds) {
          var Ks;
          if (Ds in fs) throw new ts;
          Ds in Qs || (fs[Ds] = !0, Qs[Ds] = !0, null == (Ks = ss.predecessors(Ds)) || Ks.forEach(ws), delete fs[Ds], Ts.push(Ds))
        })), Object.keys(Qs).length !== ss.nodeCount()) throw new ts;
      return Ts
    }

    function us(ss) {
      try {
        rs(ss)
      } catch (Qs) {
        if (Qs instanceof ts) return !1;
        throw Qs
      }
      return !0
    }

    function Is(ss, Qs, fs, Ts, ws) {
      Array.isArray(Qs) || (Qs = [Qs]);
      let Ds = Qs => {
          var fs;
          return null != (fs = ss.isDirected() ? ss.successors(Qs) : ss.neighbors(Qs)) ? fs : []
        },
        Ks = {};
      return Qs.forEach((function(Qs) {
        if (!ss.hasNode(Qs)) throw new Error("Graph does not have node: " + Qs);
        ws = ps(ss, Qs, "post" === fs, Ks, Ds, Ts, ws)
      })), ws
    }

    function ps(ss, Qs, fs, Ts, ws, Ds, Ks) {
      return Qs in Ts || (Ts[Qs] = !0, fs || (Ks = Ds(Ks, Qs)), ws(Qs).forEach((function(Qs) {
        Ks = ps(ss, Qs, fs, Ts, ws, Ds, Ks)
      })), fs && (Ks = Ds(Ks, Qs))), Ks
    }

    function xs(ss, Qs, fs) {
      return Is(ss, Qs, fs, (function(ss, Qs) {
        return ss.push(Qs), ss
      }), [])
    }

    function qs(ss, Qs) {
      return xs(ss, Qs, "post")
    }

    function ms(ss, Qs) {
      return xs(ss, Qs, "pre")
    }

    function is(ss, Qs) {
      var fs;
      let Ts, ws = new Fs,
        Ds = {},
        Ks = new cs;

      function ls(ss) {
        let fs = ss.v === Ts ? ss.w : ss.v,
          ws = Ks.priority(fs);
        if (void 0 !== ws) {
          let ls = Qs(ss);
          ls < ws && (Ds[fs] = Ts, Ks.decrease(fs, ls))
        }
      }
      if (0 === ss.nodeCount()) return ws;
      ss.nodes().forEach((function(ss) {
        Ks.add(ss, Number.POSITIVE_INFINITY), ws.setNode(ss)
      }));
      let vs = ss.nodes()[0];
      void 0 !== vs && Ks.decrease(vs, 0);
      let Us = !1;
      for (; Ks.size() > 0;) {
        if (Ts = Ks.removeMin(), Ts in Ds) ws.setEdge(Ts, Ds[Ts]);
        else {
          if (Us) throw new Error("Input graph is not connected: " + ss);
          Us = !0
        }
        null == (fs = ss.nodeEdges(Ts)) || fs.forEach(ls)
      }
      return ws
    }

    function Vs(ss, Qs, fs, Ts) {
      return function(ss, Qs, fs, Ts) {
        if (void 0 === fs) return Cs(ss, Qs, fs, Ts);
        let ws = !1,
          Ds = ss.nodes();
        for (let Ks = 0; Ks < Ds.length; Ks++) {
          let ls = Ds[Ks];
          if (void 0 === ls) continue;
          let Fs = Ts(ls);
          for (let ss = 0; ss < Fs.length; ss++) {
            let Qs = Fs[ss];
            if (!Qs) continue;
            let Ts = Qs.v === ls ? Qs.v : Qs.w;
            fs({
              v: Ts,
              w: Ts === Qs.v ? Qs.w : Qs.v
            }) < 0 && (ws = !0)
          }
          if (ws) return ns(ss, Qs, fs, Ts)
        }
        return Cs(ss, Qs, fs, Ts)
      }(ss, Qs, fs, null != Ts ? Ts : Qs => {
        var fs;
        return null != (fs = ss.outEdges(Qs)) ? fs : []
      })
    }
    var Es = Fs;

    function zs(ss, Qs, fs, Ts) {
      let ws = Ts;
      for (; ss.hasNode(ws);) ws = QQ(Ts);
      return fs.dummy = Qs, ss.setNode(ws, fs), ws
    }

    function Ys(ss) {
      let Qs = new Es({
        multigraph: ss.isMultigraph()
      }).setGraph(ss.graph());
      return ss.nodes().forEach((fs => {
        ss.children(fs).length || Qs.setNode(fs, ss.node(fs))
      })), ss.edges().forEach((fs => {
        Qs.setEdge(fs, ss.edge(fs))
      })), Qs
    }

    function gs(ss, Qs) {
      let fs, Ts, ws = ss.x,
        Ds = ss.y,
        Ks = Qs.x - ws,
        ls = Qs.y - Ds,
        Fs = ss.width / 2,
        vs = ss.height / 2;
      if (!Ks && !ls) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(ls) * Fs > Math.abs(Ks) * vs ? (ls < 0 && (vs = -vs), fs = vs * Ks / ls, Ts = vs) : (Ks < 0 && (Fs = -Fs), fs = Fs, Ts = Fs * ls / Ks), {
        x: ws + fs,
        y: Ds + Ts
      }
    }

    function bs(ss) {
      let Qs = fQ(Ps(ss) + 1).map((() => []));
      return ss.nodes().forEach((fs => {
        let Ts = ss.node(fs),
          ws = Ts.rank;
        void 0 !== ws && (Qs[ws] || (Qs[ws] = []), Qs[ws][Ts.order] = fs)
      })), Qs
    }

    function Ws(ss, Qs, fs, Ts) {
      let ws = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (ws.rank = fs, ws.order = Ts), zs(ss, "border", ws, Qs)
    }
    var Xs = 65535;

    function Rs(ss, Qs) {
      if (Qs.length > Xs) {
        let fs = function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs,
            fs = [];
          for (let Ts = 0; Ts < ss.length; Ts += Qs) {
            let ws = ss.slice(Ts, Ts + Qs);
            fs.push(ws)
          }
          return fs
        }(Qs);
        return ss(...fs.map((Qs => ss(...Qs))))
      }
      return ss(...Qs)
    }

    function Ps(ss) {
      let Qs = ss.nodes().map((Qs => {
        let fs = ss.node(Qs).rank;
        return void 0 === fs ? Number.MIN_VALUE : fs
      }));
      return Rs(Math.max, Qs)
    }

    function os(ss, Qs) {
      let fs = Date.now();
      try {
        return Qs()
      } finally {
        console.log(ss + " time: " + (Date.now() - fs) + "ms")
      }
    }

    function Ss(ss, Qs) {
      return Qs()
    }
    var sQ = 0;

    function QQ(ss) {
      return ss + "" + ++sQ
    }

    function fQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Qs && (Qs = ss, ss = 0);
      let Ts = ss => ss < Qs;
      fs < 0 && (Ts = ss => Qs < ss);
      let ws = [];
      for (let Ds = ss; Ts(Ds); Ds += fs) ws.push(Ds);
      return ws
    }

    function TQ(ss, Qs) {
      let fs = {};
      for (let Ts of Qs) void 0 !== ss[Ts] && (fs[Ts] = ss[Ts]);
      return fs
    }

    function wQ(ss, Qs) {
      let fs;
      return fs = "string" == typeof Qs ? ss => ss[Qs] : Qs, Object.entries(ss).reduce(((ss, Qs) => {
        let [Ts, ws] = Qs;
        return ss[Ts] = fs(ws, Ts), ss
      }), {})
    }
    var DQ = "\0";

    function KQ(ss, Qs, fs) {
      var Ts, ws, Ds, Ks, ls, Fs;
      if (!(ss && Qs && fs && "edge" === Qs.dummy && "edge" === fs.dummy && Qs.edgeObj && fs.edgeObj && ss[Qs.edgeObj.v] && ss[fs.edgeObj.v] && ss[Qs.edgeObj.w] && ss[fs.edgeObj.w])) return 0;
      let vs = !0;
      Qs.edgeObj.w === fs.edgeObj.w && (vs = !1);
      let Us = vs ? null != (ws = null == (Ts = ss[Qs.edgeObj.v]) ? void 0 : Ts.rank) ? ws : NaN : null != (Ks = null == (Ds = ss[Qs.edgeObj.w]) ? void 0 : Ds.rank) ? Ks : NaN,
        Hs = Object.entries(ss).find((ss => {
          var fs, Ts;
          return (null == (fs = ss[1].edgeObj) ? void 0 : fs.v) === Qs.edgeObj.v && (null == (Ts = ss[1].edgeObj) ? void 0 : Ts.w) === Qs.edgeObj.w && ss[1].rank === Us
        })),
        as = Object.entries(ss).find((ss => {
          var Qs, Ts;
          return (null == (Qs = ss[1].edgeObj) ? void 0 : Qs.v) === fs.edgeObj.v && (null == (Ts = ss[1].edgeObj) ? void 0 : Ts.w) === fs.edgeObj.w && ss[1].rank === Us
        }));
      if (!Hs || !as) return 0;
      let Bs = null != (ls = Hs[1].order) ? ls : NaN,
        Os = null != (Fs = as[1].order) ? Fs : NaN;
      return isNaN(Bs - Os) ? 0 : Bs - Os
    }
    var lQ = "3.1.1";

    function FQ(ss) {
      ss._prev._next = ss._next, ss._next._prev = ss._prev, delete ss._next, delete ss._prev
    }

    function vQ(ss, Qs) {
      if ("_next" !== ss && "_prev" !== ss) return Qs
    }
    var UQ = class {
        constructor() {
          ws(this, "_sentinel");
          let ss = {};
          ss._next = ss._prev = ss, this._sentinel = ss
        }
        dequeue() {
          let ss = this._sentinel,
            Qs = ss._prev;
          if (Qs !== ss) return FQ(Qs), Qs
        }
        enqueue(ss) {
          let Qs = this._sentinel;
          ss._prev && ss._next && FQ(ss), ss._next = Qs._next, Qs._next._prev = ss, Qs._next = ss, ss._prev = Qs
        }
        toString() {
          let ss = [],
            Qs = this._sentinel,
            fs = Qs._prev;
          for (; fs !== Qs;) ss.push(JSON.stringify(fs, vQ)), fs = fs._prev;
          return "[" + ss.join(", ") + "]"
        }
      },
      HQ = () => 1;

    function aQ(ss, Qs) {
      if (ss.nodeCount() <= 1) return [];
      let fs = function(ss, Qs) {
        let fs = new Es,
          Ts = 0,
          ws = 0;
        ss.nodes().forEach((ss => {
          fs.setNode(ss, {
            v: ss,
            in: 0,
            out: 0
          })
        })), ss.edges().forEach((ss => {
          let Ds = fs.edge(ss.v, ss.w) || 0,
            Ks = Qs(ss),
            ls = Ds + Ks;
          fs.setEdge(ss.v, ss.w, ls);
          let Fs = fs.node(ss.v),
            vs = fs.node(ss.w);
          ws = Math.max(ws, Fs.out += Ks), Ts = Math.max(Ts, vs.in += Ks)
        }));
        let Ds = function(ss) {
            let Qs = [];
            for (let fs = 0; fs < ss; fs++) Qs.push(fs);
            return Qs
          }(ws + Ts + 3).map((() => new UQ)),
          Ks = Ts + 1;
        return fs.nodes().forEach((ss => {
          OQ(Ds, Ks, fs.node(ss))
        })), {
          graph: fs,
          buckets: Ds,
          zeroIdx: Ks
        }
      }(ss, Qs || HQ);
      return function(ss, Qs, fs) {
        var Ts;
        let ws, Ds = [],
          Ks = Qs[Qs.length - 1],
          ls = Qs[0];
        for (; ss.nodeCount();) {
          for (; ws = ls.dequeue();) BQ(ss, Qs, fs, ws);
          for (; ws = Ks.dequeue();) BQ(ss, Qs, fs, ws);
          if (ss.nodeCount())
            for (let Ks = Qs.length - 2; Ks > 0; --Ks)
              if (ws = null == (Ts = Qs[Ks]) ? void 0 : Ts.dequeue(), ws) {
                Ds = Ds.concat(BQ(ss, Qs, fs, ws, !0) || []);
                break
              }
        }
        return Ds
      }(fs.graph, fs.buckets, fs.zeroIdx).flatMap((Qs => ss.outEdges(Qs.v, Qs.w) || []))
    }

    function BQ(ss, Qs, fs, Ts, ws) {
      let Ds = [],
        Ks = ws ? Ds : void 0;
      return (ss.inEdges(Ts.v) || []).forEach((Ts => {
        let Ks = ss.edge(Ts),
          ls = ss.node(Ts.v);
        ws && Ds.push({
          v: Ts.v,
          w: Ts.w
        }), ls.out -= Ks, OQ(Qs, fs, ls)
      })), (ss.outEdges(Ts.v) || []).forEach((Ts => {
        let ws = ss.edge(Ts),
          Ds = Ts.w,
          Ks = ss.node(Ds);
        Ks.in -= ws, OQ(Qs, fs, Ks)
      })), ss.removeNode(Ts.v), Ks
    }

    function OQ(ss, Qs, fs) {
      var Ts, ws, Ds;
      fs.out ? fs.in ? null == (Ds = ss[fs.out - fs.in + Qs]) || Ds.enqueue(fs) : null == (ws = ss[ss.length - 1]) || ws.enqueue(fs) : null == (Ts = ss[0]) || Ts.enqueue(fs)
    }

    function AQ(ss, Qs) {
      var fs;
      ("greedy" === ss.graph().acyclicer ? aQ(ss, (fs = ss, ss => fs.edge(ss).weight)) : function(ss, Qs) {
        let fs = [],
          Ts = {},
          ws = {};

        function Ds(Qs) {
          Object.hasOwn(ws, Qs) || (ws[Qs] = !0, Ts[Qs] = !0, ss.outEdges(Qs).forEach((ss => {
            Object.hasOwn(Ts, ss.w) ? fs.push(ss) : Ds(ss.w)
          })), delete Ts[Qs])
        }

        function Ks(Ds) {
          var ls;
          Object.hasOwn(ws, Ds) || (ws[Ds] = !0, Ts[Ds] = !0, null == (ls = ss.outEdges(Ds)) || ls.forEach((ws => {
            var ls, Fs;
            Object.hasOwn(Ts, ws.w) || (null == (ls = Qs.node(Ds)) ? void 0 : ls.rank) > (null == (Fs = Qs.node(ws.w)) ? void 0 : Fs.rank) && function(ss, Qs, fs) {
              let Ts = new Set;

              function ws(Qs) {
                var Ds;
                if (ss.sources().includes(Qs)) return !0;
                Ts.add(Qs);
                for (let Ks of null != (Ds = ss.inEdges(Qs)) ? Ds : [])
                  if ((Ks.v !== fs.v || Ks.w !== fs.w) && !Ts.has(Ks.v) && ws(Ks.v)) return !0;
                return !1
              }
              return ws(Qs)
            }(ss, ws.w, ws) ? fs.push(ws) : Ks(ws.w)
          })), delete Ts[Ds])
        }
        let ls = Ds;
        return Qs && "function" == typeof Qs.node && (ls = Ks), ss.sources().forEach(ls), ss.nodes().forEach(ls), fs
      }(ss, null != Qs ? Qs : null)).forEach((Qs => {
        let fs = ss.edge(Qs);
        ss.removeEdge(Qs), fs.forwardName = Qs.name, fs.reversed = !0, ss.setEdge(Qs.w, Qs.v, fs, QQ("rev"))
      }))
    }

    function MQ(ss) {
      ss.graph().dummyChains = [], ss.edges().forEach((Qs => function(ss, Qs) {
        let fs, Ts, ws, Ds = Qs.v,
          Ks = ss.node(Ds).rank,
          ls = Qs.w,
          Fs = ss.node(ls).rank,
          vs = Qs.name,
          Us = ss.edge(Qs),
          Hs = Us.labelRank;
        if (Fs === Ks + 1) return;
        for (ss.removeEdge(Qs), ws = 0, ++Ks; Ks < Fs; ++ws, ++Ks) Us.points = [], Ts = {
          width: 0,
          height: 0,
          edgeLabel: Us,
          edgeObj: Qs,
          rank: Ks
        }, fs = zs(ss, "edge", Ts, "_d"), Ks === Hs && (Ts.width = Us.width, Ts.height = Us.height, Ts.dummy = "edge-label", Ts.labelpos = Us.labelpos), ss.setEdge(Ds, fs, {
          weight: Us.weight
        }, vs), 0 === ws && ss.graph().dummyChains.push(fs), Ds = fs;
        ss.setEdge(Ds, ls, {
          weight: Us.weight
        }, vs)
      }(ss, Qs)))
    }

    function yQ(ss) {
      let Qs = {};
      ss.sources().forEach((function fs(Ts) {
        let ws = ss.node(Ts);
        if (Object.hasOwn(Qs, Ts)) return ws.rank;
        Qs[Ts] = !0;
        let Ds = ss.outEdges(Ts),
          Ks = Ds ? Ds.map((Qs => null == Qs ? Number.POSITIVE_INFINITY : fs(Qs.w) - ss.edge(Qs).minlen)) : [],
          ls = Rs(Math.min, Ks);
        return ls === Number.POSITIVE_INFINITY && (ls = 0), ws.rank = ls
      }))
    }

    function eQ(ss, Qs) {
      return ss.node(Qs.w).rank - ss.node(Qs.v).rank - ss.edge(Qs).minlen
    }
    var nQ = function(ss) {
      let Qs = new Es({
          directed: !1
        }),
        fs = ss.nodes();
      if (0 === fs.length) throw new Error("Graph must have at least one node");
      let Ts, ws, Ds = fs[0],
        Ks = ss.nodeCount();
      for (Qs.setNode(Ds, {}); NQ(Qs, ss) < Ks && (Ts = cQ(Qs, ss), Ts);) ws = Qs.hasNode(Ts.v) ? eQ(ss, Ts) : -eQ(ss, Ts), GQ(Qs, ss, ws);
      return Qs
    };

    function NQ(ss, Qs) {
      return ss.nodes().forEach((function fs(Ts) {
        let ws = Qs.nodeEdges(Ts);
        ws && ws.forEach((ws => {
          let Ds = ws.v,
            Ks = Ts === Ds ? ws.w : Ds;
          !ss.hasNode(Ks) && !eQ(Qs, ws) && (ss.setNode(Ks, {}), ss.setEdge(Ts, Ks, {}), fs(Ks))
        }))
      })), ss.nodeCount()
    }

    function cQ(ss, Qs) {
      return Qs.edges().reduce(((fs, Ts) => {
        let ws = Number.POSITIVE_INFINITY;
        return ss.hasNode(Ts.v) !== ss.hasNode(Ts.w) && (ws = eQ(Qs, Ts)), ws < fs[0] ? [ws, Ts] : fs
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function GQ(ss, Qs, fs) {
      ss.nodes().forEach((ss => Qs.node(ss).rank += fs))
    }
    var {
      preorder: jQ,
      postorder: CQ
    } = ys, kQ = hQ;

    function hQ(ss) {
      ss = function(ss) {
        let Qs = (new Es).setGraph(ss.graph());
        return ss.nodes().forEach((fs => Qs.setNode(fs, ss.node(fs)))), ss.edges().forEach((fs => {
          let Ts = Qs.edge(fs.v, fs.w) || {
              weight: 0,
              minlen: 1
            },
            ws = ss.edge(fs);
          Qs.setEdge(fs.v, fs.w, {
            weight: Ts.weight + ws.weight,
            minlen: Math.max(Ts.minlen, ws.minlen)
          })
        })), Qs
      }(ss), yQ(ss);
      let Qs, fs, Ts = nQ(ss);
      for (dQ(Ts), ZQ(Ts, ss); Qs = JQ(Ts);) fs = rQ(Ts, ss, Qs), uQ(Ts, ss, Qs, fs)
    }

    function ZQ(ss, Qs) {
      let fs = CQ(ss, ss.nodes());
      fs = fs.slice(0, fs.length - 1), fs.forEach((fs => function(ss, Qs, fs) {
        let Ts = ss.node(fs).parent,
          ws = ss.edge(fs, Ts);
        ws.cutvalue = LQ(ss, Qs, fs)
      }(ss, Qs, fs)))
    }

    function LQ(ss, Qs, fs) {
      let Ts = ss.node(fs).parent,
        ws = !0,
        Ds = Qs.edge(fs, Ts),
        Ks = 0;
      Ds || (ws = !1, Ds = Qs.edge(Ts, fs)), Ks = Ds.weight;
      let ls = Qs.nodeEdges(fs);
      return ls && ls.forEach((Ds => {
        let ls = Ds.v === fs,
          Fs = ls ? Ds.w : Ds.v;
        if (Fs !== Ts) {
          let Ts = ls === ws,
            vs = Qs.edge(Ds).weight;
          if (Ks += Ts ? vs : -vs, function(ss, Qs, fs) {
              return ss.hasEdge(Qs, fs)
            }(ss, fs, Fs)) {
            let Qs = ss.edge(fs, Fs).cutvalue;
            Ks += Ts ? -Qs : Qs
          }
        }
      })), Ks
    }

    function dQ(ss, Qs) {
      arguments.length < 2 && (Qs = ss.nodes()[0]), tQ(ss, {}, 1, Qs)
    }

    function tQ(ss, Qs, fs, Ts, ws) {
      let Ds = fs,
        Ks = ss.node(Ts);
      Qs[Ts] = !0;
      let ls = ss.neighbors(Ts);
      return ls && ls.forEach((ws => {
        Object.hasOwn(Qs, ws) || (fs = tQ(ss, Qs, fs, ws, Ts))
      })), Ks.low = Ds, Ks.lim = fs++, ws ? Ks.parent = ws : delete Ks.parent, fs
    }

    function JQ(ss) {
      return ss.edges().find((Qs => ss.edge(Qs).cutvalue < 0))
    }

    function rQ(ss, Qs, fs) {
      let Ts = fs.v,
        ws = fs.w;
      Qs.hasEdge(Ts, ws) || (Ts = fs.w, ws = fs.v);
      let Ds = ss.node(Ts),
        Ks = ss.node(ws),
        ls = Ds,
        Fs = !1;
      return Ds.lim > Ks.lim && (ls = Ks, Fs = !0), Qs.edges().filter((Qs => Fs === IQ(ss, ss.node(Qs.v), ls) && Fs !== IQ(ss, ss.node(Qs.w), ls))).reduce(((ss, fs) => eQ(Qs, fs) < eQ(Qs, ss) ? fs : ss))
    }

    function uQ(ss, Qs, fs, Ts) {
      let ws = fs.v,
        Ds = fs.w;
      ss.removeEdge(ws, Ds), ss.setEdge(Ts.v, Ts.w, {}), dQ(ss), ZQ(ss, Qs),
        function(ss, Qs) {
          let fs = ss.nodes().find((Qs => !ss.node(Qs).parent));
          if (!fs) return;
          let Ts = jQ(ss, [fs]);
          Ts = Ts.slice(1), Ts.forEach((fs => {
            let Ts = ss.node(fs).parent,
              ws = Qs.edge(fs, Ts),
              Ds = !1;
            ws || (ws = Qs.edge(Ts, fs), Ds = !0), Qs.node(fs).rank = Qs.node(Ts).rank + (Ds ? ws.minlen : -ws.minlen)
          }))
        }(ss, Qs)
    }

    function IQ(ss, Qs, fs) {
      return fs.low <= Qs.lim && Qs.lim <= fs.lim
    }
    hQ.initLowLimValues = dQ, hQ.initCutValues = ZQ, hQ.calcCutValue = LQ, hQ.leaveEdge = JQ, hQ.enterEdge = rQ, hQ.exchangeEdges = uQ;
    var pQ = function(ss) {
      let Qs = ss.graph().ranker;
      if ("function" == typeof Qs) return Qs(ss);
      switch (Qs) {
        case "network-simplex":
        default:
          qQ(ss);
          break;
        case "tight-tree":
          ! function(ss) {
            yQ(ss), nQ(ss)
          }(ss);
          break;
        case "longest-path":
          xQ(ss);
        case "none":
      }
    };
    var xQ = yQ;

    function qQ(ss) {
      kQ(ss)
    }
    var mQ = function(ss) {
      let Qs = function(ss) {
          let Qs = {},
            fs = 0;

          function Ts(ws) {
            let Ds = fs;
            ss.children(ws).forEach(Ts), Qs[ws] = {
              low: Ds,
              lim: fs++
            }
          }
          return ss.children(DQ).forEach(Ts), Qs
        }(ss),
        fs = ss.graph();
      if (!Array.isArray(fs.dummyChains)) return;
      fs.dummyChains.forEach((fs => {
        let Ts = ss.node(fs),
          ws = Ts.edgeObj,
          Ds = function(ss, Qs, fs, Ts) {
            let ws, Ds = [],
              Ks = [],
              ls = Math.min(Qs[fs].low, Qs[Ts].low),
              Fs = Math.max(Qs[fs].lim, Qs[Ts].lim);
            ws = fs;
            do {
              ws = ss.parent(ws), Ds.push(ws)
            } while (ws && (Qs[ws].low > ls || Fs > Qs[ws].lim));
            let vs = ws,
              Us = Ts;
            for (;
              (Us = ss.parent(Us)) !== vs;) Ks.push(Us);
            return {
              path: Ds.concat(Ks.reverse()),
              lca: vs
            }
          }(ss, Qs, ws.v, ws.w),
          Ks = Ds.path,
          ls = Ds.lca,
          Fs = 0,
          vs = Ks[Fs],
          Us = !0;
        for (; fs !== ws.w;) {
          if (Ts = ss.node(fs), Us) {
            for (;
              (vs = Ks[Fs]) !== ls && ss.node(vs).maxRank < Ts.rank;) Fs++;
            vs === ls && (Us = !1)
          }
          if (!Us) {
            for (; Fs < Ks.length - 1 && ss.node(Ks[Fs + 1]).minRank <= Ts.rank;) Fs++;
            vs = Ks[Fs]
          }
          void 0 !== vs && ss.setParent(fs, vs), fs = ss.successors(fs)[0]
        }
      }))
    };

    function iQ(ss) {
      let Qs = zs(ss, "root", {}, "_root"),
        fs = function(ss) {
          let Qs = {};

          function fs(Ts, ws) {
            let Ds = ss.children(Ts);
            Ds && Ds.length && Ds.forEach((ss => fs(ss, ws + 1))), Qs[Ts] = ws
          }
          return ss.children(DQ).forEach((ss => fs(ss, 1))), Qs
        }(ss),
        Ts = Object.values(fs),
        ws = Rs(Math.max, Ts) - 1,
        Ds = 2 * ws + 1;
      ss.graph().nestingRoot = Qs, ss.edges().forEach((Qs => ss.edge(Qs).minlen *= Ds));
      let Ks = function(ss) {
        return ss.edges().reduce(((Qs, fs) => Qs + ss.edge(fs).weight), 0)
      }(ss) + 1;
      ss.children(DQ).forEach((Ts => {
        VQ(ss, Qs, Ds, Ks, ws, fs, Ts)
      })), ss.graph().nodeRankFactor = Ds
    }

    function VQ(ss, Qs, fs, Ts, ws, Ds, Ks) {
      var ls;
      let Fs = ss.children(Ks);
      if (!Fs.length) return void(Ks !== Qs && ss.setEdge(Qs, Ks, {
        weight: 0,
        minlen: fs
      }));
      let vs = Ws(ss, "_bt"),
        Us = Ws(ss, "_bb"),
        Hs = ss.node(Ks);
      ss.setParent(vs, Ks), Hs.borderTop = vs, ss.setParent(Us, Ks), Hs.borderBottom = Us, Fs.forEach((ls => {
        var Fs;
        VQ(ss, Qs, fs, Ts, ws, Ds, ls);
        let Hs = ss.node(ls),
          as = Hs.borderTop ? Hs.borderTop : ls,
          Bs = Hs.borderBottom ? Hs.borderBottom : ls,
          Os = Hs.borderTop ? Ts : 2 * Ts,
          As = as !== Bs ? 1 : ws - (null != (Fs = Ds[Ks]) ? Fs : 0) + 1;
        ss.setEdge(vs, as, {
          weight: Os,
          minlen: As,
          nestingEdge: !0
        }), ss.setEdge(Bs, Us, {
          weight: Os,
          minlen: As,
          nestingEdge: !0
        })
      })), ss.parent(Ks) || ss.setEdge(Qs, vs, {
        weight: 0,
        minlen: ws + (null != (ls = Ds[Ks]) ? ls : 0)
      })
    }
    var EQ = function(ss) {
      ss.children(DQ).forEach((function Qs(fs) {
        let Ts = ss.children(fs),
          ws = ss.node(fs);
        if (Ts.length && Ts.forEach(Qs), ws && Object.hasOwn(ws, "minRank")) {
          ws.borderLeft = [], ws.borderRight = [];
          for (let Qs = ws.minRank, Ts = ws.maxRank + 1; Qs < Ts; ++Qs) zQ(ss, "borderLeft", "_bl", fs, ws, Qs), zQ(ss, "borderRight", "_br", fs, ws, Qs)
        }
      }))
    };

    function zQ(ss, Qs, fs, Ts, ws, Ds) {
      let Ks = {
          width: 0,
          height: 0,
          rank: Ds,
          borderType: Qs
        },
        ls = ws[Qs][Ds - 1],
        Fs = zs(ss, "border", Ks, fs);
      ws[Qs][Ds] = Fs, ss.setParent(Fs, Ts), ls && ss.setEdge(ls, Fs, {
        weight: 1
      })
    }

    function YQ(ss) {
      var Qs;
      let fs = null == (Qs = ss.graph().rankdir) ? void 0 : Qs.toLowerCase();
      ("bt" === fs || "rl" === fs) && function(ss) {
        ss.nodes().forEach((Qs => WQ(ss.node(Qs)))), ss.edges().forEach((Qs => {
          var fs;
          let Ts = ss.edge(Qs);
          null == (fs = Ts.points) || fs.forEach(WQ), Object.hasOwn(Ts, "y") && WQ(Ts)
        }))
      }(ss), ("lr" === fs || "rl" === fs) && (function(ss) {
        ss.nodes().forEach((Qs => XQ(ss.node(Qs)))), ss.edges().forEach((Qs => {
          var fs;
          let Ts = ss.edge(Qs);
          null == (fs = Ts.points) || fs.forEach(XQ), Object.hasOwn(Ts, "x") && XQ(Ts)
        }))
      }(ss), gQ(ss))
    }

    function gQ(ss) {
      ss.nodes().forEach((Qs => bQ(ss.node(Qs)))), ss.edges().forEach((Qs => bQ(ss.edge(Qs))))
    }

    function bQ(ss) {
      let Qs = ss.width;
      ss.width = ss.height, ss.height = Qs
    }

    function WQ(ss) {
      ss.y = -ss.y
    }

    function XQ(ss) {
      let Qs = ss.x;
      ss.x = ss.y, ss.y = Qs
    }

    function RQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        fs = {},
        Ts = ss.nodes().filter((Qs => !ss.children(Qs).length)),
        ws = Ts.map((Qs => ss.node(Qs).rank)),
        Ds = fQ(Rs(Math.max, ws) + 1).map((() => []));
      return Ts.sort(((Qs, fs) => ss.node(Qs).rank - ss.node(fs).rank)).forEach((function Ts(ws) {
        if (fs[ws]) return;
        fs[ws] = !0;
        let Ks = ss.node(ws);
        Ds[Ks.rank].push(ws);
        let ls = ss.successors(ws);
        ls && [...ls].sort(((fs, Ts) => function(fs, Ts) {
          let ws = ss.node(fs),
            Ds = ss.node(Ts);
          return KQ(Qs, ws, Ds)
        }(fs, Ts))).forEach(Ts)
      })), Ds
    }

    function PQ(ss, Qs) {
      let fs = 0;
      for (let Ts = 1; Ts < Qs.length; ++Ts) fs += oQ(ss, Qs[Ts - 1], Qs[Ts]);
      return fs
    }

    function oQ(ss, Qs, fs) {
      let Ts = function(ss, Qs) {
          return ss.reduce(((ss, fs, Ts) => (ss[fs] = Qs[Ts], ss)), {})
        }(fs, fs.map(((ss, Qs) => Qs))),
        ws = Qs.flatMap((Qs => {
          let fs = ss.outEdges(Qs);
          return fs ? fs.map((Qs => ({
            pos: Ts[Qs.w],
            weight: ss.edge(Qs).weight
          }))).sort(((ss, Qs) => ss.pos - Qs.pos)) : []
        })),
        Ds = 1;
      for (; Ds < fs.length;) Ds <<= 1;
      let Ks = 2 * Ds - 1;
      Ds -= 1;
      let ls = new Array(Ks).fill(0),
        Fs = 0;
      return ws.forEach((ss => {
        let Qs = ss.pos + Ds;
        ls[Qs] += ss.weight;
        let fs = 0;
        for (; Qs > 0;) Qs % 2 && (fs += ls[Qs + 1]), Qs = Qs - 1 >> 1, ls[Qs] += ss.weight;
        Fs += ss.weight * fs
      })), Fs
    }

    function SQ(ss, Qs) {
      let fs = {};
      return ss.forEach(((ss, Qs) => {
          let Ts = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ss.v],
            i: Qs
          };
          void 0 !== ss.barycenter && (Ts.barycenter = ss.barycenter, Ts.weight = ss.weight), fs[ss.v] = Ts
        })), Qs.edges().forEach((ss => {
          let Qs = fs[ss.v],
            Ts = fs[ss.w];
          void 0 !== Qs && void 0 !== Ts && (Ts.indegree++, Qs.out.push(Ts))
        })),
        function(ss) {
          let Qs = [];

          function fs(ss) {
            return Qs => {
              Qs.merged || (void 0 === Qs.barycenter || void 0 === ss.barycenter || Qs.barycenter >= ss.barycenter) && function(ss, Qs) {
                let fs = 0,
                  Ts = 0;
                ss.weight && (fs += ss.barycenter * ss.weight, Ts += ss.weight), Qs.weight && (fs += Qs.barycenter * Qs.weight, Ts += Qs.weight), ss.vs = Qs.vs.concat(ss.vs), ss.barycenter = fs / Ts, ss.weight = Ts, ss.i = Math.min(Qs.i, ss.i), Qs.merged = !0
              }(ss, Qs)
            }
          }

          function Ts(Qs) {
            return fs => {
              fs.in.push(Qs), 0 === --fs.indegree && ss.push(fs)
            }
          }
          for (; ss.length;) {
            let ws = ss.pop();
            Qs.push(ws), ws.in.reverse().forEach(fs(ws)), ws.out.forEach(Ts(ws))
          }
          return Qs.filter((ss => !ss.merged)).map((ss => TQ(ss, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(fs).filter((ss => !ss.indegree)))
    }

    function sf(ss, Qs, fs, Ts, ws) {
      let Ds = {},
        Ks = null,
        ls = null,
        Fs = ws;
      "boolean" == typeof Qs ? (Fs = Qs, Ds = {}) : Qs && (Ds = Qs, Ks = null != fs ? fs : null, ls = null != Ts ? Ts : null);
      let vs = function(ss, Qs) {
          let fs = {
            lhs: [],
            rhs: []
          };
          return ss.forEach((ss => {
            Qs(ss) ? fs.lhs.push(ss) : fs.rhs.push(ss)
          })), fs
        }(ss, (ss => Object.hasOwn(ss, "barycenter"))),
        Us = vs.lhs,
        Hs = vs.rhs.sort(((ss, Qs) => Qs.i - ss.i)),
        as = [],
        Bs = 0,
        Os = 0,
        As = 0;
      Us.sort(function(ss, Qs, fs) {
        return (Ts, ws) => {
          if (Ts.barycenter < ws.barycenter) return -1;
          if (Ts.barycenter > ws.barycenter) return 1;
          if (ss && ("string" == typeof Ts.vs[0] || "string" == typeof ws.vs[0])) {
            let fs = ss.node(Ts.vs[0]),
              Ds = ss.node(ws.vs[0]),
              Ks = KQ(Qs, fs, Ds);
            if (0 !== Ks) return Ks
          }
          return fs ? ws.i - Ts.i : Ts.i - ws.i
        }
      }(ls, Ks, !!Fs));
      for (let [ys, es] of Object.entries(Ds)) {
        let ss = Us.findIndex((ss => ss.vs[0] === ys));
        Us.splice(ss + 1, 0, es)
      }
      As = Qf(as, Hs, As), Us.forEach((ss => {
        As += ss.vs.length, as.push(ss.vs), Bs += ss.barycenter * ss.weight, Os += ss.weight, As = Qf(as, Hs, As)
      }));
      let Ms = {
        vs: as.flat(1)
      };
      return Os && (Ms.barycenter = Bs / Os, Ms.weight = Os), Ms
    }

    function Qf(ss, Qs, fs) {
      let Ts;
      for (; Qs.length && (Ts = Qs[Qs.length - 1]).i <= fs;) Qs.pop(), ss.push(Ts.vs), fs++;
      return fs
    }

    function ff(ss, Qs, fs, Ts, ws) {
      var Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As;
      let Ms = null,
        ys = ws;
      "boolean" == typeof Ts ? (ys = Ts, Ms = null) : void 0 !== Ts && (Ms = Ts);
      let es = ss.children(Qs),
        ns = ss.node(Qs),
        Ns = ns ? ns.borderLeft : void 0,
        cs = ns ? ns.borderRight : void 0,
        Gs = {};
      Ns && (es = es.filter((ss => ss !== Ns && ss !== cs)));
      let Cs = function(ss) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Qs => {
          let fs = ss.inEdges(Qs);
          if (!fs || !fs.length) return {
            v: Qs
          };
          {
            let Ts = fs.reduce(((Qs, fs) => {
              let Ts = ss.edge(fs),
                ws = ss.node(fs.v);
              return {
                sum: Qs.sum + Ts.weight * ws.order,
                weight: Qs.weight + Ts.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Qs,
              barycenter: Ts.sum / Ts.weight,
              weight: Ts.weight
            }
          }
        }))
      }(ss, es);
      Cs.forEach((Qs => {
        if (ss.children(Qs.v).length) {
          let {
            result: Ts
          } = ff(ss, Qs.v, fs, Ms, ys);
          Gs[Qs.v] = Ts, Object.hasOwn(Ts, "barycenter") && function(ss, Qs) {
            void 0 !== ss.barycenter ? (ss.barycenter = (ss.barycenter * ss.weight + Qs.barycenter * Qs.weight) / (ss.weight + Qs.weight), ss.weight += Qs.weight) : (ss.barycenter = Qs.barycenter, ss.weight = Qs.weight)
          }(Qs, Ts)
        }
      }));
      let ks = SQ(Cs, fs);
      ! function(ss, Qs) {
        ss.forEach((ss => {
          ss.vs = ss.vs.flatMap((ss => Qs[ss] ? Qs[ss].vs : ss))
        }))
      }(ks, Gs);
      let hs = {},
        Zs = !1;
      for (let ds = 0; ds < ks.length; ds++)
        for (let Qs = ds + 1; Qs < ks.length; Qs++)
          if (ks[ds] && ks[Qs] && null != (Ds = ks[ds]) && Ds.barycenter && null != (Ks = ks[Qs]) && Ks.barycenter && (null == (ls = ks[ds]) ? void 0 : ls.barycenter) === ks[Qs].barycenter) {
            let fs = null != (vs = null == (Fs = ks[ds]) ? void 0 : Fs.vs[0]) ? vs : "",
              Ts = null != (Hs = null == (Us = ks[Qs]) ? void 0 : Us.vs[0]) ? Hs : "",
              ws = ss.node(fs),
              Ds = ss.node(Ts);
            if ("edge" === ws.dummy && "edge" === Ds.dummy && (null == (as = ws.edgeObj) ? void 0 : as.v) === (null == (Bs = Ds.edgeObj) ? void 0 : Bs.v) && (null == (Os = ws.edgeObj) ? void 0 : Os.w) === (null == (As = Ds.edgeObj) ? void 0 : As.w)) {
              if (ws.edgeLabel.reversed) {
                hs[Ts] = ks[ds], ks.splice(ds, 1), ds--;
                break
              }
              hs[fs] = ks[Qs], ks.splice(Qs, 1), Qs--
            } else Zs = !0
          } let Ls = sf(ks, hs, Ms, ss, ys);
      if (Ns && cs) {
        Ls.vs = [Ns, Ls.vs, cs].flat(1);
        let Qs = ss.predecessors(Ns);
        if (Qs && Qs.length) {
          let fs = ss.node(Qs[0]),
            Ts = ss.predecessors(cs),
            ws = ss.node(Ts[0]);
          Object.hasOwn(Ls, "barycenter") || (Ls.barycenter = 0, Ls.weight = 0), Ls.barycenter = (Ls.barycenter * Ls.weight + fs.order + ws.order) / (Ls.weight + 2), Ls.weight += 2
        }
      }
      return Object.defineProperty(Ls, "result", {
        value: Ls,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Ls, "usedBias", {
        value: Zs,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Ls
    }

    function Tf(ss, Qs, fs, Ts) {
      Ts || (Ts = ss.nodes());
      let ws = function(ss) {
          let Qs;
          for (; ss.hasNode(Qs = QQ("_root")););
          return Qs
        }(ss),
        Ds = new Es({
          compound: !0
        }).setGraph({
          root: ws
        }).setDefaultNodeLabel((Qs => ss.node(Qs)));
      return Ts.forEach((Ts => {
        let Ks = ss.node(Ts),
          ls = ss.parent(Ts);
        if (Ks.rank === Qs || Ks.minRank <= Qs && Qs <= Ks.maxRank) {
          Ds.setNode(Ts), Ds.setParent(Ts, ls || ws);
          let Fs = ss[fs](Ts);
          Fs && Fs.forEach((Qs => {
            let fs = Qs.v === Ts ? Qs.w : Qs.v,
              ws = Ds.edge(fs, Ts),
              Ks = void 0 !== ws ? ws.weight : 0;
            Ds.setEdge(fs, Ts, {
              weight: ss.edge(Qs).weight + Ks
            })
          })), Object.hasOwn(Ks, "minRank") && Ds.setNode(Ts, {
            borderLeft: Ks.borderLeft[Qs],
            borderRight: Ks.borderRight[Qs]
          })
        }
      })), Ds
    }

    function wf(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Qs.customOrder) return void Qs.customOrder(ss, wf);
      let Ts = Ps(ss),
        ws = Df(ss, fQ(1, Ts + 1), "inEdges"),
        Ds = Df(ss, fQ(Ts - 1, -1, -1), "outEdges"),
        Ks = RQ(ss, fs);
      if (lf(ss, Ks), Qs.disableOptimalOrderHeuristic) return;
      let ls, Fs = Number.POSITIVE_INFINITY,
        vs = Qs.constraints || [];
      for (let Us = 0, Hs = 0; Hs < 4; ++Us, ++Hs) {
        Kf(Us % 2 ? ws : Ds, Us % 4 >= 2, vs, fs), Ks = bs(ss);
        let Qs = PQ(ss, Ks);
        Qs < Fs ? (Hs = 0, ls = Object.assign({}, Ks), Fs = Qs) : Qs === Fs && (ls = structuredClone(Ks))
      }
      lf(ss, ls)
    }

    function Df(ss, Qs, fs) {
      let Ts = new Map,
        ws = (ss, Qs) => {
          Ts.has(ss) || Ts.set(ss, []), Ts.get(ss).push(Qs)
        };
      for (let Ds of ss.nodes()) {
        let Qs = ss.node(Ds);
        if ("number" == typeof Qs.rank && ws(Qs.rank, Ds), "number" == typeof Qs.minRank && "number" == typeof Qs.maxRank)
          for (let ss = Qs.minRank; ss <= Qs.maxRank; ss++) ss !== Qs.rank && ws(ss, Ds)
      }
      return Qs.map((function(Qs) {
        return Tf(ss, Qs, fs, Ts.get(Qs) || [])
      }))
    }

    function Kf(ss, Qs, fs, Ts) {
      let ws = !0,
        Ds = new Es;
      ss.forEach((function(ss) {
        fs.forEach((ss => Ds.setEdge(ss.left, ss.right)));
        let Ks = ss.graph().root,
          {
            result: ls,
            usedBias: Fs
          } = ff(ss, Ks, Ds, Ts, ws);
        Qs && Fs && (ws = !ws), ls.vs.forEach(((Qs, fs) => ss.node(Qs).order = fs)),
          function(ss, Qs, fs) {
            let Ts, ws = {};
            fs.forEach((fs => {
              let Ds, Ks, ls = ss.parent(fs);
              for (; ls;) {
                if (Ds = ss.parent(ls), Ds ? (Ks = ws[Ds], ws[Ds] = ls) : (Ks = Ts, Ts = ls), Ks && Ks !== ls) return void Qs.setEdge(Ks, ls);
                ls = Ds
              }
            }))
          }(ss, Ds, ls.vs)
      }))
    }

    function lf(ss, Qs) {
      Object.values(Qs).forEach((Qs => Qs.forEach(((Qs, fs) => ss.node(Qs).order = fs))))
    }

    function Ff(ss, Qs, fs) {
      if (Qs > fs) {
        let ss = Qs;
        Qs = fs, fs = ss
      }
      let Ts = ss[Qs];
      Ts || (ss[Qs] = Ts = {}), Ts[fs] = !0
    }

    function vf(ss, Qs, fs) {
      if (Qs > fs) {
        let ss = Qs;
        Qs = fs, fs = ss
      }
      let Ts = ss[Qs];
      return void 0 !== Ts && Object.hasOwn(Ts, fs)
    }

    function Uf(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ds = {},
        Ks = function(ss, Qs, fs, Ts) {
          let ws = new Es,
            Ds = ss.graph(),
            Ks = function(ss, Qs, fs) {
              return (Ts, ws, Ds) => {
                let Ks, ls = Ts.node(ws),
                  Fs = Ts.node(Ds),
                  vs = 0;
                if (vs += ls.width / 2, Object.hasOwn(ls, "labelpos")) switch (ls.labelpos.toLowerCase()) {
                  case "l":
                    Ks = -ls.width / 2;
                    break;
                  case "r":
                    Ks = ls.width / 2
                }
                if (Ks && (vs += fs ? Ks : -Ks), Ks = void 0, vs += (ls.dummy ? Qs : ss) / 2, vs += (Fs.dummy ? Qs : ss) / 2, vs += Fs.width / 2, Object.hasOwn(Fs, "labelpos")) switch (Fs.labelpos.toLowerCase()) {
                  case "l":
                    Ks = Fs.width / 2;
                    break;
                  case "r":
                    Ks = -Fs.width / 2
                }
                return Ks && (vs += fs ? Ks : -Ks), vs
              }
            }(Ds.nodesep, Ds.edgesep, Ts);
          return Qs.forEach((Qs => {
            let Ts;
            Qs.forEach((Qs => {
              let Ds = fs[Qs];
              if (void 0 !== Ds) {
                if (ws.setNode(Ds), void 0 !== Ts) {
                  let ls = fs[Ts];
                  if (void 0 !== ls) {
                    let fs = ws.edge(ls, Ds);
                    ws.setEdge(ls, Ds, Math.max(Ks(ss, Qs, Ts), fs || 0))
                  }
                }
                Ts = Qs
              }
            }))
          })), ws
        }(ss, Qs, fs, ws),
        ls = ws ? "borderLeft" : "borderRight";

      function Fs(ss, Qs) {
        let fs = Ks.nodes().slice(),
          Ts = {},
          ws = fs.pop();
        for (; ws;) {
          if (Ts[ws]) ss(ws);
          else {
            Ts[ws] = !0, fs.push(ws);
            for (let ss of Qs(ws)) fs.push(ss)
          }
          ws = fs.pop()
        }
      }
      return Fs((function(ss) {
        let Qs = Ks.inEdges(ss);
        Ds[ss] = Qs ? Qs.reduce(((ss, Qs) => {
          var fs;
          let Ts = null != (fs = Ds[Qs.v]) ? fs : 0,
            ws = Ks.edge(Qs);
          return Math.max(ss, Ts + (void 0 !== ws ? ws : 0))
        }), 0) : 0
      }), (function(ss) {
        return Ks.predecessors(ss) || []
      })), Fs((function(Qs) {
        let fs = Ks.outEdges(Qs),
          Ts = Number.POSITIVE_INFINITY;
        fs && (Ts = fs.reduce(((ss, Qs) => {
          let fs = Ds[Qs.w],
            Ts = Ks.edge(Qs);
          return Math.min(ss, (void 0 !== fs ? fs : 0) - (void 0 !== Ts ? Ts : 0))
        }), Number.POSITIVE_INFINITY));
        let ws = ss.node(Qs);
        Ts !== Number.POSITIVE_INFINITY && ws.borderType !== ls && (Ds[Qs] = Math.max(void 0 !== Ds[Qs] ? Ds[Qs] : 0, Ts))
      }), (function(ss) {
        return Ks.successors(ss) || []
      })), Object.keys(Ts).forEach((ss => {
        var Qs;
        let Ts = fs[ss];
        void 0 !== Ts && (Ds[ss] = null != (Qs = Ds[Ts]) ? Qs : 0)
      })), Ds
    }

    function Hf(ss, Qs) {
      let fs, Ts = bs(ss),
        ws = Object.assign(function(ss, Qs) {
          let fs = {};
          return Qs.length && Qs.reduce((function(Qs, Ts) {
            let ws = 0,
              Ds = 0,
              Ks = Qs.length,
              ls = Ts[Ts.length - 1];
            return Ts.forEach(((Qs, Fs) => {
              let vs = function(ss, Qs) {
                  if (ss.node(Qs).dummy) {
                    let fs = ss.predecessors(Qs);
                    if (fs) return fs.find((Qs => ss.node(Qs).dummy))
                  }
                }(ss, Qs),
                Us = vs ? ss.node(vs).order : Ks;
              (vs || Qs === ls) && (Ts.slice(Ds, Fs + 1).forEach((Qs => {
                let Ts = ss.predecessors(Qs);
                Ts && Ts.forEach((Ts => {
                  let Ds = ss.node(Ts),
                    Ks = Ds.order;
                  (Ks < ws || Us < Ks) && (!Ds.dummy || !ss.node(Qs).dummy) && Ff(fs, Ts, Qs)
                }))
              })), Ds = Fs + 1, ws = Us)
            })), Ts
          })), fs
        }(ss, Ts), function(ss, Qs) {
          let fs = {};

          function Ts(Qs, Ts, ws, Ds, Ks) {
            fQ(Ts, ws).forEach((Ts => {
              let ws = Qs[Ts];
              if (void 0 !== ws && ss.node(ws).dummy) {
                let Qs = ss.predecessors(ws);
                Qs && Qs.forEach((Qs => {
                  if (void 0 === Qs) return;
                  let Ts = ss.node(Qs);
                  Ts.dummy && (Ts.order < Ds || Ts.order > Ks) && Ff(fs, Qs, ws)
                }))
              }
            }))
          }
          return Qs.length && Qs.reduce((function(Qs, fs) {
            let ws = -1,
              Ds = -1,
              Ks = 0;
            return fs.forEach(((ls, Fs) => {
              if ("border" === ss.node(ls).dummy) {
                let Qs = ss.predecessors(ls);
                if (Qs && Qs.length) {
                  let ls = Qs[0];
                  if (void 0 === ls) return;
                  Ds = ss.node(ls).order, Ts(fs, Ks, Fs, ws, Ds), Ks = Fs, ws = Ds
                }
              }
              Ts(fs, Ks, fs.length, Ds, Qs.length)
            })), fs
          })), fs
        }(ss, Ts)),
        Ds = {};
      ["u", "d"].forEach((Ks => {
        fs = "u" === Ks ? Ts : Object.values(Ts).reverse(), ["l", "r"].forEach((Ts => {
          "r" === Ts && (fs = fs.map((ss => Object.values(ss).reverse())));
          let ls = function(ss, Qs, fs, Ts, ws) {
              let Ds = {},
                Ks = {},
                ls = {};
              return Qs.forEach((ss => {
                ss.forEach(((ss, Qs) => {
                  Ds[ss] = ss, Ks[ss] = ss, ls[ss] = Qs
                }))
              })), Qs.forEach((Qs => {
                let Fs = -1,
                  vs = -1,
                  Us = !1,
                  Hs = Qs,
                  as = Qs.findIndex((Qs => (null == ws ? void 0 : ws.includes(Qs)) || af(Qs, ss, ws)));
                as > 0 && (Hs = [Qs[as], ...Qs.slice(0, as), ...Qs.slice(as + 1)], Us = !0), Hs.forEach((Qs => {
                  var Hs;
                  let as = Ts(Qs);
                  if (as && as.length) {
                    null != ws && ws.includes(Qs) && (as = as.filter((Qs => af(Qs, ss, ws))));
                    let Ts = as.sort(((ss, Qs) => {
                        let fs = ls[ss],
                          Ts = ls[Qs];
                        return (void 0 !== fs ? fs : 0) - (void 0 !== Ts ? Ts : 0)
                      })),
                      Bs = (Ts.length - 1) / 2;
                    for (let ss = Math.floor(Bs), ws = Math.ceil(Bs); ss <= ws; ++ss) {
                      let ws = Ts[ss];
                      if (void 0 === ws) continue;
                      let as = ls[ws];
                      if (void 0 !== as && Ks[Qs] === Qs && Fs < as && ls[ws] !== vs && !vf(fs, Qs, ws)) {
                        let ss = Ds[ws];
                        void 0 !== ss && (Ks[ws] = Qs, Ks[Qs] = Ds[Qs] = ss, Fs = as, Us && (Fs = -1, vs = null != (Hs = ls[ws]) ? Hs : -1, Us = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Ds,
                align: Ks
              }
            }(ss, fs, ws, (Qs => ("u" === Ks ? ss.predecessors(Qs) : ss.successors(Qs)) || []), Qs),
            Fs = Uf(ss, fs, ls.root, ls.align, "r" === Ts);
          "r" === Ts && (Fs = wQ(Fs, (ss => -ss))), Ds[Ks + Ts] = Fs
        }))
      }));
      let Ks = function(ss, Qs) {
        return Object.values(Qs).reduce(((Qs, fs) => {
          let Ts = Number.NEGATIVE_INFINITY,
            ws = Number.POSITIVE_INFINITY;
          Object.entries(fs).forEach((Qs => {
            let [fs, Ds] = Qs, Ks = function(ss, Qs) {
              return ss.node(Qs).width
            }(ss, fs) / 2;
            Ts = Math.max(Ds + Ks, Ts), ws = Math.min(Ds - Ks, ws)
          }));
          let Ds = Ts - ws;
          return Ds < Qs[0] && (Qs = [Ds, fs]), Qs
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ss, Ds);
      return function(ss, Qs) {
          let fs = Object.values(Qs),
            Ts = Rs(Math.min, fs),
            ws = Rs(Math.max, fs);
          ["u", "d"].forEach((fs => {
            ["l", "r"].forEach((Ds => {
              let Ks = fs + Ds,
                ls = ss[Ks];
              if (!ls || ls === Qs) return;
              let Fs = Object.values(ls),
                vs = Ts - Rs(Math.min, Fs);
              "l" !== Ds && (vs = ws - Rs(Math.max, Fs)), vs && (ss[Ks] = wQ(ls, (ss => ss + vs)))
            }))
          }))
        }(Ds, Ks),
        function(ss) {
          let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            fs = ss.ul;
          return fs ? wQ(fs, ((fs, Ts) => {
            var ws, Ds;
            if (Qs) {
              let fs = Qs.toLowerCase(),
                ws = ss[fs];
              if (ws && void 0 !== ws[Ts]) return ws[Ts]
            }
            let Ks = Object.values(ss).map((ss => {
              let Qs = ss[Ts];
              return void 0 !== Qs ? Qs : 0
            })).sort(((ss, Qs) => ss - Qs));
            return ((null != (ws = Ks[1]) ? ws : 0) + (null != (Ds = Ks[2]) ? Ds : 0)) / 2
          })) : {}
        }(Ds, ss.graph().align)
    }

    function af(ss, Qs, fs) {
      var Ts;
      if (!fs) return !1;
      let ws = null == (Ts = Qs.node(ss)) ? void 0 : Ts.edgeObj;
      if (!ws || Qs.node(ss).edgeLabel.reversed) return !1;
      let Ds = fs.indexOf(null == ws ? void 0 : ws.v),
        Ks = fs.indexOf(null == ws ? void 0 : ws.w);
      return -1 !== Ds && -1 !== Ks && Ds === (Ks + 1) % fs.length || Ds === (Ks - 1) % fs.length
    }

    function Bf(ss, Qs) {
      (function(ss) {
        let Qs = bs(ss),
          fs = ss.graph(),
          Ts = fs.ranksep,
          ws = fs.rankalign,
          Ds = 0;
        Qs.forEach((Qs => {
          let fs = Qs.reduce(((Qs, fs) => {
            var Ts;
            let ws = null != (Ts = ss.node(fs).height) ? Ts : 0;
            return Qs > ws ? Qs : ws
          }), 0);
          Qs.forEach((Qs => {
            let Ts = ss.node(Qs);
            Ts.y = "top" === ws ? Ds + Ts.height / 2 : "bottom" === ws ? Ds + fs - Ts.height / 2 : Ds + fs / 2
          })), Ds += fs + Ts
        }))
      })(ss = Ys(ss)), Object.entries(Hf(ss, Qs)).forEach((Qs => {
        let [fs, Ts] = Qs;
        return ss.node(fs).x = Ts
      }))
    }
    var Of = new WeakMap;

    function Af(ss) {
      return yf(ss, Ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ss
    }

    function Mf(ss, Qs, fs) {
      let Ts = Qs;
      for (; void 0 !== Ts;) {
        let Qs = ss.parent(Ts);
        if (Qs === fs) return Ts;
        Ts = Qs
      }
    }

    function yf(ss, Qs, fs) {
      var Ts;
      let ws = ss.nodes().filter((Qs => ss.children(Qs).length)),
        Ds = {};
      ws.forEach((Ts => {
        let ws = ss.node(Ts);
        if (ws && ws.rankdir) {
          let Ks = new Es({
            multigraph: !0,
            compound: !0
          });
          Ks.setGraph({
            rankdir: ws.rankdir
          });
          let ls = ss.children(Ts);
          ls.forEach((Qs => {
            let fs = {
              ...ss.node(Qs)
            };
            Ks.setNode(Qs, fs);
            let ws = ss.parent(Qs);
            ws && ws !== Ts && ls.includes(ws) && Ks.setParent(Qs, ws)
          }));
          let Fs = new Set;
          ss.edges().forEach((Qs => {
            let fs = Mf(ss, Qs.v, Ts),
              ws = Mf(ss, Qs.w, Ts);
            if (fs && ws && fs !== ws) {
              let Ts = `${fs}\0${ws}`;
              Fs.has(Ts) || (Fs.add(Ts), Ks.setEdge(fs, ws, {
                ...ss.edge(Qs)
              }))
            }
          })), yf(Ks, Qs, fs);
          let vs = df(Ks);
          ef(vs, Qs, fs, null), nf(Ks, vs);
          let Us = 1 / 0,
            Hs = 1 / 0,
            as = -1 / 0,
            Bs = -1 / 0;
          Ks.nodes().forEach((ss => {
            if (ss === Ts) return;
            let Qs = Ks.node(ss);
            Qs && "number" == typeof Qs.x && "number" == typeof Qs.y && "number" == typeof Qs.width && "number" == typeof Qs.height && (Us = Math.min(Us, Qs.x - Qs.width / 2), as = Math.max(as, Qs.x + Qs.width / 2), Hs = Math.min(Hs, Qs.y - Qs.height / 2), Bs = Math.max(Bs, Qs.y + Qs.height / 2))
          })), (!isFinite(Us) || !isFinite(Hs) || !isFinite(as) || !isFinite(Bs)) && (Us = Hs = 0, as = Bs = 0);
          let Os = as - Us,
            As = Bs - Hs;
          Ds[Ts] = {
            minX: Us,
            Tf: Hs,
            maxX: as,
            wf: Bs,
            width: Os,
            height: As,
            offsetX: Us,
            offsetY: Hs
          }, ws._dagreClusterSubgraph = Ks
        }
      }));
      let Ks = [],
        ls = new Map;
      ws.forEach((Qs => {
        let fs = ss.node(Qs);
        fs && fs.rankdir && Ds[Qs] && ls.set(Qs, (ss.children(Qs) || []).filter((ss => ss !== Qs)))
      }));
      let Fs = new Set([...ls.values()].flat()),
        vs = new Map;
      ls.forEach(((Qs, fs) => {
        Fs.has(fs) || vs.set(fs, (Qs => {
          let fs = [],
            Ts = (ss.children(Qs) || []).filter((ss => ss !== Qs));
          for (; Ts.length > 0;) {
            let Qs = Ts.shift();
            fs.push(Qs), (ss.children(Qs) || []).filter((ss => ss !== Qs)).forEach((ss => Ts.push(ss)))
          }
          return fs
        })(fs))
      }));
      let Us = new Set([...vs.values()].flat()),
        Hs = ss => {
          for (let [Qs, fs] of vs)
            if (fs.includes(ss)) return Qs;
          return ss
        },
        as = [];
      ss.edges().forEach((Qs => {
        (Us.has(Qs.v) || Us.has(Qs.w)) && as.push({
          edge: Qs,
          label: ss.edge(Qs)
        })
      }));
      let Bs = new Map;
      Us.forEach((Qs => {
        let fs = ss.parent(Qs);
        Bs.set(Qs, "string" == typeof fs ? fs : void 0)
      })), vs.forEach(((Qs, fs) => {
        let Ts = ss.node(fs),
          ws = [];
        Qs.forEach((Qs => {
          let fs = ss.node(Qs);
          fs && (ws.push({
            id: Qs,
            node: fs,
            parent: Bs.get(Qs)
          }), ss.removeNode(Qs))
        }));
        let ls = as.filter((ss => {
            let {
              edge: fs
            } = ss;
            return Qs.includes(fs.v) || Qs.includes(fs.w)
          })),
          Fs = Ds[fs];
        Ts && (Ks.push({
          clusterId: fs,
          subgraph: Ts._dagreClusterSubgraph,
          bounds: Fs,
          children: Qs,
          removedNodes: ws,
          removedEdges: ls
        }), Ts.width = Fs.width, Ts.height = Fs.height)
      }));
      let Os = new Set;
      as.forEach((Qs => {
        let {
          edge: fs,
          label: Ts
        } = Qs, ws = Hs(fs.v), Ds = Hs(fs.w);
        if (ws !== Ds && ss.hasNode(ws) && ss.hasNode(Ds)) {
          let Qs = `${ws}\0${Ds}`;
          Os.has(Qs) || (Os.add(Qs), ss.setEdge(ws, Ds, {
            ...Ts,
            width: 0,
            height: 0
          }))
        }
      }));
      let As = df(ss),
        Ms = ef(As, Qs, fs, null != (Ts = Of.get(ss)) ? Ts : null);
      Of.set(ss, Ms), nf(ss, As), Os.forEach((Qs => {
        let fs = Qs.indexOf("\0"),
          Ts = Qs.slice(0, fs),
          ws = Qs.slice(fs + 1);
        ss.hasEdge(Ts, ws) && ss.removeEdge(Ts, ws)
      })), Ks.forEach((Qs => {
        let {
          clusterId: fs,
          subgraph: Ts,
          bounds: ws,
          removedNodes: Ds,
          removedEdges: Ks
        } = Qs;
        var ls, Fs;
        let vs = ss.node(fs),
          Us = null != (ls = null == vs ? void 0 : vs.x) ? ls : 0,
          Hs = null != (Fs = null == vs ? void 0 : vs.y) ? Fs : 0,
          as = (ws.minX + ws.maxX) / 2,
          Bs = (ws.Tf + ws.wf) / 2;
        Ds.forEach((Qs => {
          let {
            id: fs,
            node: Ts,
            parent: ws
          } = Qs;
          ss.setNode(fs, Ts), void 0 !== ws && ss.setParent(fs, ws)
        })), Ks.forEach((Qs => {
          let {
            edge: fs,
            label: Ts
          } = Qs;
          ss.setEdge(fs, Ts)
        })), Ts.nodes().forEach((Qs => {
          if (Qs === fs) return;
          let ws = Ts.node(Qs),
            Ds = ss.node(Qs);
          Ds && ws && "number" == typeof ws.x && "number" == typeof ws.y && (Ds.x = Us + (ws.x - as), Ds.y = Hs + (ws.y - Bs))
        })), delete vs._dagreClusterSubgraph
      })), ws.forEach((Qs => {
        var fs, Ts;
        let ws = ss.node(Qs),
          Ks = Ds[Qs];
        if (ws && ws.rankdir && ws._dagreClusterSubgraph && Ks) {
          let Ds = ws._dagreClusterSubgraph,
            ls = null != (fs = ws.x) ? fs : 0,
            Fs = null != (Ts = ws.y) ? Ts : 0,
            vs = (Ks.minX + Ks.maxX) / 2,
            Us = (Ks.Tf + Ks.wf) / 2;
          Ds.nodes().forEach((fs => {
            if (fs === Qs) return;
            let Ts = Ds.node(fs),
              ws = ss.node(fs);
            if (ws && Ts && "number" == typeof Ts.x && "number" == typeof Ts.y) {
              let ss = Ts.x - vs,
                Qs = Ts.y - Us;
              ws.x = ls + ss, ws.y = Fs + Qs
            }
          })), delete ws._dagreClusterSubgraph
        }
      }))
    }

    function ef(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var ws, Ds;
      let Ks = !1 !== (null == fs ? void 0 : fs.useDynamic),
        ls = Ks && null != (ws = null == Ts ? void 0 : Ts.graph) ? ws : null,
        Fs = Ks && null != (Ds = null == Ts ? void 0 : Ts.rawNodes) ? Ds : null;
      Qs("    makeSpaceForEdgeLabels", (() => function(ss) {
        let Qs = ss.graph();
        Qs.ranksep /= 2, ss.edges().forEach((fs => {
          var Ts;
          let ws = ss.edge(fs);
          ws.minlen *= 2, "c" !== (null != (Ts = ws.labelpos) ? Ts : "r").toLowerCase() && ("TB" === Qs.rankdir || "BT" === Qs.rankdir ? ws.width += ws.labeloffset : ws.height += ws.labeloffset)
        }))
      }(ss))), Qs("    removeSelfEdges", (() => function(ss) {
        ss.edges().forEach((Qs => {
          if (Qs.v === Qs.w) {
            let fs = ss.node(Qs.v);
            fs.selfEdges || (fs.selfEdges = []), fs.selfEdges.push({
              e: Qs,
              label: ss.edge(Qs)
            }), ss.removeEdge(Qs)
          }
        }))
      }(ss))), Qs("    acyclic", (() => AQ(ss, ls))), Qs("    nestingGraph.run", (() => iQ(ss))), Qs("    rank", (() => pQ(Ys(ss)))), Qs("    injectEdgeLabelProxies", (() => function(ss) {
        ss.edges().forEach((Qs => {
          let fs = ss.edge(Qs);
          if (fs.width && fs.height) {
            let fs = ss.node(Qs.v),
              Ts = {
                rank: (ss.node(Qs.w).rank - fs.rank) / 2 + fs.rank,
                e: Qs
              };
            zs(ss, "edge-proxy", Ts, "_ep")
          }
        }))
      }(ss))), Qs("    removeEmptyRanks", (() => function(ss) {
        let Qs = ss.nodes().map((Qs => ss.node(Qs).rank)).filter((ss => void 0 !== ss)),
          fs = Rs(Math.min, Qs),
          Ts = [];
        ss.nodes().forEach((Qs => {
          let ws = ss.node(Qs).rank - fs;
          Ts[ws] || (Ts[ws] = []), Ts[ws].push(Qs)
        }));
        let ws = 0,
          Ds = ss.graph().nodeRankFactor;
        Array.from(Ts).forEach(((Qs, fs) => {
          void 0 === Qs && fs % Ds !== 0 ? --ws : void 0 !== Qs && ws && Qs.forEach((Qs => ss.node(Qs).rank += ws))
        }))
      }(ss))), Qs("    nestingGraph.cleanup", (() => function(ss) {
        let Qs = ss.graph();
        ss.removeNode(Qs.nestingRoot), delete Qs.nestingRoot, ss.edges().forEach((Qs => {
          ss.edge(Qs).nestingEdge && ss.removeEdge(Qs)
        }))
      }(ss))), Qs("    normalizeRanks", (() => function(ss) {
        let Qs = ss.nodes().map((Qs => {
            let fs = ss.node(Qs).rank;
            return void 0 === fs ? Number.MAX_VALUE : fs
          })),
          fs = Rs(Math.min, Qs);
        ss.nodes().forEach((Qs => {
          let Ts = ss.node(Qs);
          Object.hasOwn(Ts, "rank") && (Ts.rank -= fs)
        }))
      }(ss))), Qs("    assignRankMinMax", (() => function(ss) {
        let Qs = 0;
        ss.nodes().forEach((fs => {
          let Ts = ss.node(fs);
          Ts.borderTop && (Ts.minRank = ss.node(Ts.borderTop).rank, Ts.maxRank = ss.node(Ts.borderBottom).rank, Qs = Math.max(Qs, Ts.maxRank))
        })), ss.graph().maxRank = Qs
      }(ss))), Qs("    removeEdgeLabelProxies", (() => function(ss) {
        ss.nodes().forEach((Qs => {
          let fs = ss.node(Qs);
          if ("edge-proxy" === fs.dummy) {
            let Ts = fs;
            ss.edge(Ts.e).labelRank = fs.rank, ss.removeNode(Qs)
          }
        }))
      }(ss))), Qs("    normalize.run", (() => MQ(ss))), Qs("    parentDummyChains", (() => mQ(ss))), Qs("    addBorderSegments", (() => EQ(ss))), Qs("    order", (() => wf(ss, fs, Fs))), Qs("    insertSelfEdges", (() => function(ss) {
        bs(ss).forEach((Qs => {
          let fs = 0;
          Qs.forEach(((Qs, Ts) => {
            let ws = ss.node(Qs);
            "number" != typeof ws.rank && (ws.rank = 0), ws.order = Ts + fs, (ws.selfEdges || []).forEach((Qs => {
              zs(ss, "selfedge", {
                width: Qs.label.width,
                height: Qs.label.height,
                rank: ws.rank,
                order: Ts + ++fs,
                e: Qs.e,
                edgeLabel: Qs.label
              }, "_se"), (!Array.isArray(Qs.label.points) || 7 !== Qs.label.points.length) && (Qs.label.points = [{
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
            })), delete ws.selfEdges
          }))
        }))
      }(ss))), Qs("    adjustCoordinateSystem", (() => function(ss) {
        var Qs;
        let fs = null == (Qs = ss.graph().rankdir) ? void 0 : Qs.toLowerCase();
        ("lr" === fs || "rl" === fs) && gQ(ss)
      }(ss))), Qs("    position", (() => Bf(ss, fs.corePath))), Qs("    positionSelfEdges", (() => function(ss) {
        ss.nodes().forEach((Qs => {
          let fs = ss.node(Qs),
            Ts = ss => "number" == typeof ss && isFinite(ss);
          if ("selfedge" === fs.dummy) {
            let ws = fs,
              Ds = ss.node(ws.e.v),
              Ks = Ts(null == Ds ? void 0 : Ds.x) ? Ds.x : 0,
              ls = Ts(null == Ds ? void 0 : Ds.y) ? Ds.y : 0,
              Fs = Ts(null == Ds ? void 0 : Ds.width) ? Ds.width : 0,
              vs = Ts(null == Ds ? void 0 : Ds.height) ? Ds.height : 0,
              Us = Ts(fs.x) ? fs.x : Ks,
              Hs = Ts(fs.y) ? fs.y : ls,
              as = Fs / 2,
              Bs = vs / 2;
            ws.edgeLabel.points = [{
              x: Us + as,
              y: Hs - Bs
            }, {
              x: Us + as,
              y: Hs - Bs
            }, {
              x: Us,
              y: Hs
            }, {
              x: Us - as,
              y: Hs + Bs
            }, {
              x: Us - as,
              y: Hs + Bs
            }, {
              x: Us,
              y: Hs
            }, {
              x: Us,
              y: Hs
            }], ws.edgeLabel.x = Us, ws.edgeLabel.y = Hs, ss.setEdge(ws.e, ws.edgeLabel), ss.removeNode(Qs)
          } else fs && Array.isArray(fs.selfEdges) && fs.selfEdges.forEach((ss => {
            if (!Array.isArray(ss.label.points) || 7 !== ss.label.points.length) {
              let Qs = Ts(fs.x) ? fs.x : 0,
                ws = Ts(fs.y) ? fs.y : 0,
                Ds = (Ts(fs.width) ? fs.width : 0) / 2,
                Ks = (Ts(fs.height) ? fs.height : 0) / 2;
              ss.label.points = [{
                x: Qs + Ds,
                y: ws - Ks
              }, {
                x: Qs + Ds,
                y: ws - Ks
              }, {
                x: Qs,
                y: ws
              }, {
                x: Qs - Ds,
                y: ws + Ks
              }, {
                x: Qs - Ds,
                y: ws + Ks
              }, {
                x: Qs,
                y: ws
              }, {
                x: Qs,
                y: ws
              }]
            }
          }))
        }))
      }(ss)));
      let vs = JSON.parse(JSON.stringify(ss._nodes));
      return Qs("    removeBorderNodes", (() => function(ss) {
        ss.nodes().forEach((Qs => {
          if (ss.children(Qs).length) {
            let fs = ss.node(Qs),
              Ts = ss.node(fs.borderTop),
              ws = ss.node(fs.borderBottom),
              Ds = ss.node(fs.borderLeft[fs.borderLeft.length - 1]),
              Ks = ss.node(fs.borderRight[fs.borderRight.length - 1]);
            fs.width = Math.abs(Ks.x - Ds.x), fs.height = Math.abs(ws.y - Ts.y), fs.x = Ds.x + fs.width / 2, fs.y = Ts.y + fs.height / 2
          }
        })), ss.nodes().forEach((Qs => {
          "border" === ss.node(Qs).dummy && ss.removeNode(Qs)
        }))
      }(ss))), Qs("    normalize.undo", (() => function(ss) {
        ss.graph().dummyChains.forEach((Qs => {
          let fs, Ts = ss.node(Qs),
            ws = Ts.edgeLabel;
          for (ss.setEdge(Ts.edgeObj, ws); Ts.dummy;) fs = ss.successors(Qs)[0], ss.removeNode(Qs), ws.points.push({
            x: Ts.x,
            y: Ts.y
          }), "edge-label" === Ts.dummy && (ws.x = Ts.x, ws.y = Ts.y, ws.width = Ts.width, ws.height = Ts.height), Qs = fs, Ts = ss.node(Qs)
        }))
      }(ss))), Qs("    fixupEdgeLabelCoords", (() => function(ss) {
        ss.edges().forEach((Qs => {
          let fs = ss.edge(Qs);
          if (Object.hasOwn(fs, "x")) switch (("l" === fs.labelpos || "r" === fs.labelpos) && (fs.width -= fs.labeloffset), fs.labelpos) {
            case "l":
              fs.x -= fs.width / 2 + fs.labeloffset;
              break;
            case "r":
              fs.x += fs.width / 2 + fs.labeloffset
          }
        }))
      }(ss))), Qs("    undoCoordinateSystem", (() => YQ(ss))), Qs("    translateGraph", (() => function(ss) {
        let Qs = Number.POSITIVE_INFINITY,
          fs = 0,
          Ts = Number.POSITIVE_INFINITY,
          ws = 0,
          Ds = ss.graph(),
          Ks = Ds.marginx || 0,
          ls = Ds.marginy || 0;

        function Fs(ss) {
          let Ds = ss.x,
            Ks = ss.y,
            ls = ss.width,
            Fs = ss.height;
          Qs = Math.min(Qs, Ds - ls / 2), fs = Math.max(fs, Ds + ls / 2), Ts = Math.min(Ts, Ks - Fs / 2), ws = Math.max(ws, Ks + Fs / 2)
        }
        ss.nodes().forEach((Qs => Fs(ss.node(Qs)))), ss.edges().forEach((Qs => {
          let fs = ss.edge(Qs);
          Object.hasOwn(fs, "x") && Fs(fs)
        })), Qs -= Ks, Ts -= ls, ss.nodes().forEach((fs => {
          let ws = ss.node(fs);
          ws.x -= Qs, ws.y -= Ts
        })), ss.edges().forEach((fs => {
          let ws = ss.edge(fs);
          ws.points.forEach((ss => {
            ss.x -= Qs, ss.y -= Ts
          })), Object.hasOwn(ws, "x") && (ws.x -= Qs), Object.hasOwn(ws, "y") && (ws.y -= Ts)
        })), Ds.width = fs - Qs + Ks, Ds.height = ws - Ts + ls
      }(ss))), Qs("    assignNodeIntersects", (() => function(ss) {
        ss.edges().forEach((Qs => {
          if (Qs.v === Qs.w) return;
          let fs, Ts, ws = ss.edge(Qs),
            Ds = ss.node(Qs.v),
            Ks = ss.node(Qs.w);
          ws.points ? (fs = ws.points[0], Ts = ws.points[ws.points.length - 1]) : (ws.points = [], fs = Ks, Ts = Ds), ws.points.unshift(gs(Ds, fs)), ws.points.push(gs(Ks, Ts))
        }))
      }(ss))), Qs("    reversePoints", (() => function(ss) {
        ss.edges().forEach((Qs => {
          let fs = ss.edge(Qs);
          fs.reversed && fs.points.reverse()
        }))
      }(ss))), Qs("    acyclic.undo", (() => function(ss) {
        ss.edges().forEach((Qs => {
          let fs = ss.edge(Qs);
          if (fs.reversed) {
            ss.removeEdge(Qs);
            let Ts = fs.forwardName;
            delete fs.reversed, delete fs.forwardName, ss.setEdge(Qs.w, Qs.v, fs, Ts)
          }
        }))
      }(ss))), {
        graph: ss,
        rawNodes: vs
      }
    }

    function nf(ss, Qs) {
      ss.nodes().forEach((fs => {
        let Ts = ss.node(fs),
          ws = Qs.node(fs);
        Ts && (Ts.x = ws.x, Ts.y = ws.y, Ts.order = ws.order, Ts.rank = ws.rank, Qs.children(fs).length && (Ts.width = ws.width, Ts.height = ws.height))
      })), ss.edges().forEach((fs => {
        let Ts = ss.edge(fs),
          ws = Qs.edge(fs);
        Ts.points = ws.points, Object.hasOwn(ws, "x") && (Ts.x = ws.x, Ts.y = ws.y)
      })), ss.graph().width = Qs.graph().width, ss.graph().height = Qs.graph().height
    }
    var Nf = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      Gf = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      jf = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Cf = ["width", "height", "rank"],
      kf = {
        width: 0,
        height: 0
      },
      hf = ["minlen", "weight", "width", "height", "labeloffset"],
      Zf = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      Lf = ["labelpos"];

    function df(ss) {
      let Qs = new Es({
          multigraph: !0,
          compound: !0
        }),
        fs = Jf(ss.graph());
      return Qs.setGraph(Object.assign({}, Gf, tf(fs, Nf), TQ(fs, jf))), ss.nodes().forEach((fs => {
        let Ts = tf(Jf(ss.node(fs)), Cf);
        Object.keys(kf).forEach((ss => {
          void 0 === Ts[ss] && (Ts[ss] = kf[ss])
        })), Qs.setNode(fs, Ts);
        let ws = ss.parent(fs);
        void 0 !== ws && Qs.setParent(fs, ws)
      })), ss.edges().forEach((fs => {
        let Ts = Jf(ss.edge(fs));
        Qs.setEdge(fs, Object.assign({}, Zf, tf(Ts, hf), TQ(Ts, Lf)))
      })), Qs
    }

    function tf(ss, Qs) {
      return wQ(TQ(ss, Qs), Number)
    }

    function Jf(ss) {
      let Qs = {};
      return ss && Object.entries(ss).forEach((ss => {
        let [fs, Ts] = ss;
        "string" == typeof fs && (fs = fs.toLowerCase()), Qs[fs] = Ts
      })), Qs
    }

    function rf(ss) {
      let Qs = bs(ss),
        fs = new Es({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ss.nodes().forEach((Qs => {
        fs.setNode(Qs, {
          label: Qs
        }), fs.setParent(Qs, "layer" + ss.node(Qs).rank)
      })), ss.edges().forEach((ss => fs.setEdge(ss.v, ss.w, {}, ss.name))), Qs.forEach(((ss, Qs) => {
        let Ts = "layer" + Qs;
        fs.setNode(Ts, {
          rank: "same"
        }), ss.reduce(((ss, Qs) => (fs.setEdge(ss, Qs, {
          style: "invis"
        }), Qs)))
      })), fs
    }
    var uf = {
        time: os,
        notime: Ss
      },
      If = {
        graphlib: Ds,
        version: lQ,
        layout: Af,
        debug: rf,
        util: {
          time: os,
          notime: Ss
        }
      }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);