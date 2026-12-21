/*! For license information please see dgk76.166.26364bf6.chunk.js.LICENSE.txt */
export const id = 166;
export const ids = [166];
export const modules = {
  9458: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Graph: () => ik,
      debug: () => Hj,
      default: () => oj,
      graphlib: () => Qk,
      layout: () => Gj,
      util: () => Zj,
      version: () => wR
    });
    var rk = Object.defineProperty,
      Yk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? rk(kk, Rk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: jk
      }) : kk[Rk] = jk)(kk, "symbol" != typeof Rk ? Rk + "" : Rk, jk),
      Qk = {};
    ((kk, Rk) => {
      for (var jk in Rk) rk(kk, jk, {
        get: Rk[jk],
        enumerable: !0
      })
    })(Qk, {
      Graph: () => ik,
      alg: () => bk
    });
    var wk = Object.defineProperty,
      Tk = (kk, Rk) => {
        for (var jk in Rk) wk(kk, jk, {
          get: Rk[jk],
          enumerable: !0
        })
      },
      ck = class {
        constructor(kk) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, kk && (this._isDirected = !("directed" in kk) || kk.directed, this._isMultigraph = "multigraph" in kk && kk.multigraph, this._isCompound = "compound" in kk && kk.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(kk) {
          return this._label = kk, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(kk) {
          return this._defaultNodeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((kk => 0 === Object.keys(this._in[kk]).length))
        }
        sinks() {
          return this.nodes().filter((kk => 0 === Object.keys(this._out[kk]).length))
        }
        setNodes(kk, Rk) {
          return kk.forEach((kk => {
            void 0 !== Rk ? this.setNode(kk, Rk) : this.setNode(kk)
          })), this
        }
        setNode(kk, Rk) {
          return kk in this._nodes ? (arguments.length > 1 && (this._nodes[kk] = Rk), this) : (this._nodes[kk] = arguments.length > 1 ? Rk : this._defaultNodeLabelFn(kk), this._isCompound && (this._parent[kk] = "\0", this._children[kk] = {}, this._children["\0"][kk] = !0), this._in[kk] = {}, this._preds[kk] = {}, this._out[kk] = {}, this._sucs[kk] = {}, ++this._nodeCount, this)
        }
        node(kk) {
          return this._nodes[kk]
        }
        hasNode(kk) {
          return kk in this._nodes
        }
        removeNode(kk) {
          if (kk in this._nodes) {
            let Rk = kk => this.removeEdge(this._edgeObjs[kk]);
            delete this._nodes[kk], this._isCompound && (this._removeFromParentsChildList(kk), delete this._parent[kk], this.children(kk).forEach((kk => {
              this.setParent(kk)
            })), delete this._children[kk]), Object.keys(this._in[kk]).forEach(Rk), delete this._in[kk], delete this._preds[kk], Object.keys(this._out[kk]).forEach(Rk), delete this._out[kk], delete this._sucs[kk], --this._nodeCount
          }
          return this
        }
        setParent(kk, Rk) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Rk) Rk = "\0";
          else {
            for (let jk = Rk += ""; void 0 !== jk; jk = this.parent(jk))
              if (jk === kk) throw new Error("Setting " + Rk + " as parent of " + kk + " would create a cycle");
            this.setNode(Rk)
          }
          return this.setNode(kk), this._removeFromParentsChildList(kk), this._parent[kk] = Rk, this._children[Rk][kk] = !0, this
        }
        parent(kk) {
          if (this._isCompound) {
            let Rk = this._parent[kk];
            if ("\0" !== Rk) return Rk
          }
        }
        children() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Rk = this._children[kk];
            if (Rk) return Object.keys(Rk)
          } else {
            if ("\0" === kk) return this.nodes();
            if (this.hasNode(kk)) return []
          }
          return []
        }
        predecessors(kk) {
          let Rk = this._preds[kk];
          if (Rk) return Object.keys(Rk)
        }
        successors(kk) {
          let Rk = this._sucs[kk];
          if (Rk) return Object.keys(Rk)
        }
        neighbors(kk) {
          let Rk = this.predecessors(kk);
          if (Rk) {
            let jk = new Set(Rk),
              rk = this.successors(kk);
            if (rk)
              for (let kk of rk) jk.add(kk);
            return Array.from(jk.values())
          }
        }
        isLeaf(kk) {
          var Rk;
          let jk;
          return jk = this.isDirected() ? this.successors(kk) : this.neighbors(kk), 0 === (null != (Rk = null == jk ? void 0 : jk.length) ? Rk : 0)
        }
        filterNodes(kk) {
          let Rk = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Rk.setGraph(this.graph()), Object.entries(this._nodes).forEach((jk => {
            let [rk, Yk] = jk;
            kk(rk) && Rk.setNode(rk, Yk)
          })), Object.values(this._edgeObjs).forEach((kk => {
            Rk.hasNode(kk.v) && Rk.hasNode(kk.w) && Rk.setEdge(kk, this.edge(kk))
          }));
          let jk = {},
            rk = kk => {
              let Yk = this.parent(kk);
              return !Yk || Rk.hasNode(Yk) ? (jk[kk] = Yk, Yk) : Yk in jk ? jk[Yk] : rk(Yk)
            };
          return this._isCompound && Rk.nodes().forEach((kk => Rk.setParent(kk, rk(kk)))), Rk
        }
        setDefaultEdgeLabel(kk) {
          return this._defaultEdgeLabelFn = "function" != typeof kk ? () => kk : kk, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(kk, Rk) {
          return kk.reduce(((kk, jk) => (void 0 !== Rk ? this.setEdge(kk, jk, Rk) : this.setEdge(kk, jk), jk))), this
        }
        setEdge(kk, Rk, jk, rk) {
          let Yk, Qk, wk, Tk, ck = !1;
          "object" == typeof kk && null !== kk && "v" in kk ? (Yk = kk.v, Qk = kk.w, wk = kk.name, 2 === arguments.length && (Tk = Rk, ck = !0)) : (Yk = kk, Qk = Rk, wk = rk, arguments.length > 2 && (Tk = jk, ck = !0)), Yk = "" + Yk, Qk = "" + Qk, void 0 !== wk && (wk = "" + wk);
          let Uk = Ak(this._isDirected, Yk, Qk, wk);
          if (Uk in this._edgeLabels) return ck && (this._edgeLabels[Uk] = Tk), this;
          if (void 0 !== wk && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Yk), this.setNode(Qk), this._edgeLabels[Uk] = ck ? Tk : this._defaultEdgeLabelFn(Yk, Qk, wk);
          let Ck = function(kk, Rk, jk, rk) {
            let Yk = "" + Rk,
              Qk = "" + jk;
            if (!kk && Yk > Qk) {
              let kk = Yk;
              Yk = Qk, Qk = kk
            }
            let wk = {
              v: Yk,
              w: Qk
            };
            return rk && (wk.name = rk), wk
          }(this._isDirected, Yk, Qk, wk);
          return Yk = Ck.v, Qk = Ck.w, Object.freeze(Ck), this._edgeObjs[Uk] = Ck, yk(this._preds[Qk], Yk), yk(this._sucs[Yk], Qk), this._in[Qk][Uk] = Ck, this._out[Yk][Uk] = Ck, this._edgeCount++, this
        }
        edge(kk, Rk, jk) {
          let rk = 1 === arguments.length ? Ck(this._isDirected, kk) : Ak(this._isDirected, kk, Rk, jk);
          return this._edgeLabels[rk]
        }
        edgeAsObj(kk, Rk, jk) {
          let rk = 1 === arguments.length ? this.edge(kk) : this.edge(kk, Rk, jk);
          return "object" != typeof rk || null === rk ? {
            label: rk
          } : rk
        }
        hasEdge(kk, Rk, jk) {
          return (1 === arguments.length ? Ck(this._isDirected, kk) : Ak(this._isDirected, kk, Rk, jk)) in this._edgeLabels
        }
        removeEdge(kk, Rk, jk) {
          let rk = 1 === arguments.length ? Ck(this._isDirected, kk) : Ak(this._isDirected, kk, Rk, jk),
            Yk = this._edgeObjs[rk];
          if (Yk) {
            let kk = Yk.v,
              Rk = Yk.w;
            delete this._edgeLabels[rk], delete this._edgeObjs[rk], Uk(this._preds[Rk], kk), Uk(this._sucs[kk], Rk), delete this._in[Rk][rk], delete this._out[kk][rk], this._edgeCount--
          }
          return this
        }
        inEdges(kk, Rk) {
          return this.isDirected() ? this.filterEdges(this._in[kk], kk, Rk) : this.nodeEdges(kk, Rk)
        }
        outEdges(kk, Rk) {
          return this.isDirected() ? this.filterEdges(this._out[kk], kk, Rk) : this.nodeEdges(kk, Rk)
        }
        nodeEdges(kk, Rk) {
          if (kk in this._nodes) return this.filterEdges({
            ...this._in[kk],
            ...this._out[kk]
          }, kk, Rk)
        }
        _removeFromParentsChildList(kk) {
          delete this._children[this._parent[kk]][kk]
        }
        filterEdges(kk, Rk, jk) {
          if (!kk) return;
          let rk = Object.values(kk);
          return jk ? rk.filter((kk => kk.v === Rk && kk.w === jk || kk.v === jk && kk.w === Rk)) : rk
        }
      };

    function yk(kk, Rk) {
      kk[Rk] ? kk[Rk]++ : kk[Rk] = 1
    }

    function Uk(kk, Rk) {
      void 0 !== kk[Rk] && !--kk[Rk] && delete kk[Rk]
    }

    function Ak(kk, Rk, jk, rk) {
      let Yk = "" + Rk,
        Qk = "" + jk;
      if (!kk && Yk > Qk) {
        let kk = Yk;
        Yk = Qk, Qk = kk
      }
      return Yk + "\x01" + Qk + "\x01" + (void 0 === rk ? "\0" : rk)
    }

    function Ck(kk, Rk) {
      return Ak(kk, Rk.v, Rk.w, Rk.name)
    }

    function Ek(kk) {
      let Rk = {
          options: {
            directed: kk.isDirected(),
            multigraph: kk.isMultigraph(),
            compound: kk.isCompound()
          },
          nodes: Gk(kk),
          edges: Lk(kk)
        },
        jk = kk.graph();
      return void 0 !== jk && (Rk.value = structuredClone(jk)), Rk
    }

    function Gk(kk) {
      return kk.nodes().map((Rk => {
        let jk = kk.node(Rk),
          rk = kk.parent(Rk),
          Yk = {
            v: Rk
          };
        return void 0 !== jk && (Yk.value = jk), void 0 !== rk && (Yk.parent = rk), Yk
      }))
    }

    function Lk(kk) {
      return kk.edges().map((Rk => {
        let jk = kk.edge(Rk),
          rk = {
            v: Rk.v,
            w: Rk.w
          };
        return void 0 !== Rk.name && (rk.name = Rk.name), void 0 !== jk && (rk.value = jk), rk
      }))
    }

    function Dk(kk) {
      let Rk = new ck(kk.options);
      return void 0 !== kk.value && Rk.setGraph(kk.value), kk.nodes.forEach((kk => {
        Rk.setNode(kk.v, kk.value), kk.parent && Rk.setParent(kk.v, kk.parent)
      })), kk.edges.forEach((kk => {
        Rk.setEdge({
          v: kk.v,
          w: kk.w,
          name: kk.name
        }, kk.value)
      })), Rk
    }
    Tk({}, {
      read: () => Dk,
      write: () => Ek
    });
    var bk = {};
    Tk(bk, {
      CycleException: () => Fk,
      bellmanFord: () => Ik,
      components: () => dk,
      dijkstra: () => qk,
      dijkstraAll: () => nk,
      findCycles: () => ak,
      floydWarshall: () => zk,
      isAcyclic: () => Zk,
      postorder: () => Jk,
      preorder: () => Nk,
      prim: () => vk,
      shortestPaths: () => fk,
      tarjan: () => Kk,
      topsort: () => Hk
    });
    var Bk = () => 1;

    function Ik(kk, Rk, jk, rk) {
      return function(kk, Rk, jk, rk) {
        let Yk, Qk = {},
          wk = 0,
          Tk = kk.nodes(),
          ck = function(kk) {
            let Rk = Qk[kk.v],
              rk = Qk[kk.w];
            if (!Rk || !rk) return;
            let wk = jk(kk);
            Rk.distance + wk < rk.distance && (Qk[kk.w] = {
              distance: Rk.distance + wk,
              predecessor: kk.v
            }, Yk = !0)
          },
          yk = function() {
            Tk.forEach((function(kk) {
              rk(kk).forEach((function(Rk) {
                let jk = Rk.v === kk ? Rk.v : Rk.w,
                  rk = jk === Rk.v ? Rk.w : Rk.v;
                ck({
                  v: jk,
                  w: rk
                })
              }))
            }))
          };
        Tk.forEach((function(kk) {
          let jk = kk === Rk ? 0 : Number.POSITIVE_INFINITY;
          Qk[kk] = {
            distance: jk,
            predecessor: ""
          }
        }));
        let Uk = Tk.length;
        for (let Ak = 1; Ak < Uk && (Yk = !1, wk++, yk(), Yk); Ak++);
        if (wk === Uk - 1 && (Yk = !1, yk(), Yk)) throw new Error("The graph contains a negative weight cycle");
        return Qk
      }(kk, String(Rk), jk || Bk, rk || function(Rk) {
        var jk;
        return null != (jk = kk.outEdges(Rk)) ? jk : []
      })
    }

    function dk(kk) {
      let Rk, jk = {},
        rk = [];

      function Yk(rk) {
        var Qk, wk;
        rk in jk || (jk[rk] = !0, Rk.push(rk), null == (Qk = kk.successors(rk)) || Qk.forEach(Yk), null == (wk = kk.predecessors(rk)) || wk.forEach(Yk))
      }
      return kk.nodes().forEach((function(kk) {
        Rk = [], Yk(kk), Rk.length && rk.push(Rk)
      })), rk
    }
    var lk = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((kk => kk.key))
        }
        has(kk) {
          return kk in this._keyIndices
        }
        priority(kk) {
          let Rk = this._keyIndices[kk];
          if (void 0 !== Rk) return this._arr[Rk].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(kk, Rk) {
          let jk = this._keyIndices,
            rk = String(kk);
          if (!(rk in jk)) {
            let kk = this._arr,
              Yk = kk.length;
            return jk[rk] = Yk, kk.push({
              key: rk,
              priority: Rk
            }), this._decrease(Yk), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let kk = this._arr.pop();
          return delete this._keyIndices[kk.key], this._heapify(0), kk.key
        }
        decrease(kk, Rk) {
          let jk = this._keyIndices[kk];
          if (void 0 === jk) throw new Error(`Key not found: ${kk}`);
          let rk = this._arr[jk].priority;
          if (Rk > rk) throw new Error(`New priority is greater than current priority. Key: ${kk} Old: ${rk} New: ${Rk}`);
          this._arr[jk].priority = Rk, this._decrease(jk)
        }
        _heapify(kk) {
          let Rk = this._arr,
            jk = 2 * kk,
            rk = jk + 1,
            Yk = kk;
          jk < Rk.length && (Yk = Rk[jk].priority < Rk[Yk].priority ? jk : Yk, rk < Rk.length && (Yk = Rk[rk].priority < Rk[Yk].priority ? rk : Yk), Yk !== kk && (this._swap(kk, Yk), this._heapify(Yk)))
        }
        _decrease(kk) {
          let Rk, jk = this._arr,
            rk = jk[kk].priority;
          for (; 0 !== kk && (Rk = kk >> 1, !(jk[Rk].priority < rk));) this._swap(kk, Rk), kk = Rk
        }
        _swap(kk, Rk) {
          let jk = this._arr,
            rk = this._keyIndices,
            Yk = jk[kk],
            Qk = jk[Rk];
          jk[kk] = Qk, jk[Rk] = Yk, rk[Qk.key] = kk, rk[Yk.key] = Rk
        }
      },
      Sk = () => 1;

    function qk(kk, Rk, jk, rk) {
      return function(kk, Rk, jk, rk) {
        let Yk, Qk, wk = {},
          Tk = new lk,
          ck = function(kk) {
            let Rk = kk.v !== Yk ? kk.v : kk.w,
              rk = wk[Rk];
            if (!rk) return;
            let ck = jk(kk),
              yk = Qk.distance + ck;
            if (ck < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + kk + " Weight: " + ck);
            yk < rk.distance && (rk.distance = yk, rk.predecessor = Yk, Tk.decrease(Rk, yk))
          };
        for (kk.nodes().forEach((function(kk) {
            let jk = kk === Rk ? 0 : Number.POSITIVE_INFINITY;
            wk[kk] = {
              distance: jk,
              predecessor: ""
            }, Tk.add(kk, jk)
          })); Tk.size() > 0;) {
          Yk = Tk.removeMin();
          let kk = wk[Yk];
          if (!kk || kk.distance === Number.POSITIVE_INFINITY) break;
          Qk = kk, rk(Yk).forEach(ck)
        }
        return wk
      }(kk, String(Rk), jk || Sk, rk || function(Rk) {
        var jk;
        return null != (jk = kk.outEdges(Rk)) ? jk : []
      })
    }

    function nk(kk, Rk, jk) {
      return kk.nodes().reduce((function(rk, Yk) {
        return rk[Yk] = qk(kk, Yk, Rk, jk), rk
      }), {})
    }

    function Kk(kk) {
      let Rk = 0,
        jk = [],
        rk = {},
        Yk = [];

      function Qk(wk) {
        var Tk;
        let ck = rk[wk] = {
          onStack: !0,
          lowlink: Rk,
          index: Rk++
        };
        if (jk.push(wk), null == (Tk = kk.successors(wk)) || Tk.forEach((function(kk) {
            if (kk in rk) {
              let Rk = rk[kk];
              null != Rk && Rk.onStack && (ck.lowlink = Math.min(ck.lowlink, Rk.index))
            } else {
              Qk(kk);
              let Rk = rk[kk];
              Rk && (ck.lowlink = Math.min(ck.lowlink, Rk.lowlink))
            }
          })), ck.lowlink === ck.index) {
          let kk, Rk = [];
          do {
            kk = jk.pop();
            let Yk = rk[kk];
            Yk && (Yk.onStack = !1), Rk.push(kk)
          } while (wk !== kk);
          Yk.push(Rk)
        }
      }
      return kk.nodes().forEach((function(kk) {
        kk in rk || Qk(kk)
      })), Yk
    }

    function ak(kk) {
      return Kk(kk).filter((function(Rk) {
        var jk;
        let rk = Rk[0];
        return !!rk && (Rk.length > 1 || 1 === Rk.length && (null != (jk = kk.outEdges(rk, rk)) ? jk : []).length > 0)
      }))
    }
    var pk = () => 1;

    function zk(kk, Rk, jk) {
      return function(kk, Rk, jk) {
        let rk = {},
          Yk = kk.nodes();
        return Yk.forEach((function(kk) {
          let Qk = {};
          rk[kk] = Qk, Qk[kk] = {
            distance: 0,
            predecessor: ""
          }, Yk.forEach((function(Rk) {
            kk !== Rk && (Qk[Rk] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), jk(kk).forEach((function(jk) {
            let rk = jk.v === kk ? jk.w : jk.v,
              Yk = Rk(jk);
            Qk[rk] = {
              distance: Yk,
              predecessor: kk
            }
          }))
        })), Yk.forEach((function(kk) {
          let Rk = rk[kk];
          Rk && Yk.forEach((function(jk) {
            let Qk = rk[jk];
            Qk && Yk.forEach((function(jk) {
              let rk = Qk[kk],
                Yk = Rk[jk],
                wk = Qk[jk];
              if (rk && Yk && wk) {
                let kk = rk.distance + Yk.distance;
                kk < wk.distance && (wk.distance = kk, wk.predecessor = Yk.predecessor)
              }
            }))
          }))
        })), rk
      }(kk, Rk || pk, jk || function(Rk) {
        var jk;
        return null != (jk = kk.outEdges(Rk)) ? jk : []
      })
    }
    var Fk = class extends Error {
      constructor(kk) {
        super(kk), this.name = "CycleException"
      }
    };

    function Hk(kk) {
      let Rk = {},
        jk = {},
        rk = [];
      if (kk.sinks().forEach((function Yk(Qk) {
          var wk;
          if (Qk in jk) throw new Fk;
          Qk in Rk || (jk[Qk] = !0, Rk[Qk] = !0, null == (wk = kk.predecessors(Qk)) || wk.forEach(Yk), delete jk[Qk], rk.push(Qk))
        })), Object.keys(Rk).length !== kk.nodeCount()) throw new Fk;
      return rk
    }

    function Zk(kk) {
      try {
        Hk(kk)
      } catch (Rk) {
        if (Rk instanceof Fk) return !1;
        throw Rk
      }
      return !0
    }

    function tk(kk, Rk, jk, rk, Yk) {
      Array.isArray(Rk) || (Rk = [Rk]);
      let Qk = Rk => {
          var jk;
          return null != (jk = kk.isDirected() ? kk.successors(Rk) : kk.neighbors(Rk)) ? jk : []
        },
        wk = {};
      return Rk.forEach((function(Rk) {
        if (!kk.hasNode(Rk)) throw new Error("Graph does not have node: " + Rk);
        Yk = Xk(kk, Rk, "post" === jk, wk, Qk, rk, Yk)
      })), Yk
    }

    function Xk(kk, Rk, jk, rk, Yk, Qk, wk) {
      return Rk in rk || (rk[Rk] = !0, jk || (wk = Qk(wk, Rk)), Yk(Rk).forEach((function(Rk) {
        wk = Xk(kk, Rk, jk, rk, Yk, Qk, wk)
      })), jk && (wk = Qk(wk, Rk))), wk
    }

    function xk(kk, Rk, jk) {
      return tk(kk, Rk, jk, (function(kk, Rk) {
        return kk.push(Rk), kk
      }), [])
    }

    function Jk(kk, Rk) {
      return xk(kk, Rk, "post")
    }

    function Nk(kk, Rk) {
      return xk(kk, Rk, "pre")
    }

    function vk(kk, Rk) {
      var jk;
      let rk, Yk = new ck,
        Qk = {},
        wk = new lk;

      function Tk(kk) {
        let jk = kk.v === rk ? kk.w : kk.v,
          Yk = wk.priority(jk);
        if (void 0 !== Yk) {
          let Tk = Rk(kk);
          Tk < Yk && (Qk[jk] = rk, wk.decrease(jk, Tk))
        }
      }
      if (0 === kk.nodeCount()) return Yk;
      kk.nodes().forEach((function(kk) {
        wk.add(kk, Number.POSITIVE_INFINITY), Yk.setNode(kk)
      }));
      let yk = kk.nodes()[0];
      void 0 !== yk && wk.decrease(yk, 0);
      let Uk = !1;
      for (; wk.size() > 0;) {
        if (rk = wk.removeMin(), rk in Qk) Yk.setEdge(rk, Qk[rk]);
        else {
          if (Uk) throw new Error("Input graph is not connected: " + kk);
          Uk = !0
        }
        null == (jk = kk.nodeEdges(rk)) || jk.forEach(Tk)
      }
      return Yk
    }

    function fk(kk, Rk, jk, rk) {
      return function(kk, Rk, jk, rk) {
        if (void 0 === jk) return qk(kk, Rk, jk, rk);
        let Yk = !1,
          Qk = kk.nodes();
        for (let wk = 0; wk < Qk.length; wk++) {
          let Tk = Qk[wk];
          if (void 0 === Tk) continue;
          let ck = rk(Tk);
          for (let kk = 0; kk < ck.length; kk++) {
            let Rk = ck[kk];
            if (!Rk) continue;
            let rk = Rk.v === Tk ? Rk.v : Rk.w;
            jk({
              v: rk,
              w: rk === Rk.v ? Rk.w : Rk.v
            }) < 0 && (Yk = !0)
          }
          if (Yk) return Ik(kk, Rk, jk, rk)
        }
        return qk(kk, Rk, jk, rk)
      }(kk, Rk, jk, null != rk ? rk : Rk => {
        var jk;
        return null != (jk = kk.outEdges(Rk)) ? jk : []
      })
    }
    var ik = ck;

    function Vk(kk, Rk, jk, rk) {
      let Yk = rk;
      for (; kk.hasNode(Yk);) Yk = kR(rk);
      return jk.dummy = Rk, kk.setNode(Yk, jk), Yk
    }

    function sk(kk) {
      let Rk = new ik({
        multigraph: kk.isMultigraph()
      }).setGraph(kk.graph());
      return kk.nodes().forEach((jk => {
        kk.children(jk).length || Rk.setNode(jk, kk.node(jk))
      })), kk.edges().forEach((jk => {
        Rk.setEdge(jk, kk.edge(jk))
      })), Rk
    }

    function uk(kk, Rk) {
      let jk, rk, Yk = kk.x,
        Qk = kk.y,
        wk = Rk.x - Yk,
        Tk = Rk.y - Qk,
        ck = kk.width / 2,
        yk = kk.height / 2;
      if (!wk && !Tk) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Tk) * ck > Math.abs(wk) * yk ? (Tk < 0 && (yk = -yk), jk = yk * wk / Tk, rk = yk) : (wk < 0 && (ck = -ck), jk = ck, rk = ck * Tk / wk), {
        x: Yk + jk,
        y: Qk + rk
      }
    }

    function Pk(kk) {
      let Rk = RR(ek(kk) + 1).map((() => []));
      return kk.nodes().forEach((jk => {
        let rk = kk.node(jk),
          Yk = rk.rank;
        void 0 !== Yk && (Rk[Yk] || (Rk[Yk] = []), Rk[Yk][rk.order] = jk)
      })), Rk
    }

    function mk(kk, Rk, jk, rk) {
      let Yk = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Yk.rank = jk, Yk.order = rk), Vk(kk, "border", Yk, Rk)
    }
    var hk = 65535;

    function gk(kk, Rk) {
      if (Rk.length > hk) {
        let jk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk,
            jk = [];
          for (let rk = 0; rk < kk.length; rk += Rk) {
            let Yk = kk.slice(rk, rk + Rk);
            jk.push(Yk)
          }
          return jk
        }(Rk);
        return kk(...jk.map((Rk => kk(...Rk))))
      }
      return kk(...Rk)
    }

    function ek(kk) {
      let Rk = kk.nodes().map((Rk => {
        let jk = kk.node(Rk).rank;
        return void 0 === jk ? Number.MIN_VALUE : jk
      }));
      return gk(Math.max, Rk)
    }

    function Wk(kk, Rk) {
      let jk = Date.now();
      try {
        return Rk()
      } finally {
        console.log(kk + " time: " + (Date.now() - jk) + "ms")
      }
    }

    function Ok(kk, Rk) {
      return Rk()
    }
    var Mk = 0;

    function kR(kk) {
      return kk + "" + ++Mk
    }

    function RR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Rk && (Rk = kk, kk = 0);
      let rk = kk => kk < Rk;
      jk < 0 && (rk = kk => Rk < kk);
      let Yk = [];
      for (let Qk = kk; rk(Qk); Qk += jk) Yk.push(Qk);
      return Yk
    }

    function jR(kk, Rk) {
      let jk = {};
      for (let rk of Rk) void 0 !== kk[rk] && (jk[rk] = kk[rk]);
      return jk
    }

    function rR(kk, Rk) {
      let jk;
      return jk = "string" == typeof Rk ? kk => kk[Rk] : Rk, Object.entries(kk).reduce(((kk, Rk) => {
        let [rk, Yk] = Rk;
        return kk[rk] = jk(Yk, rk), kk
      }), {})
    }
    var YR = "\0";

    function QR(kk, Rk, jk) {
      var rk, Yk, Qk, wk, Tk, ck;
      if (!(kk && Rk && jk && "edge" === Rk.dummy && "edge" === jk.dummy && Rk.edgeObj && jk.edgeObj && kk[Rk.edgeObj.v] && kk[jk.edgeObj.v] && kk[Rk.edgeObj.w] && kk[jk.edgeObj.w])) return 0;
      let yk = !0;
      Rk.edgeObj.w === jk.edgeObj.w && (yk = !1);
      let Uk = yk ? null != (Yk = null == (rk = kk[Rk.edgeObj.v]) ? void 0 : rk.rank) ? Yk : NaN : null != (wk = null == (Qk = kk[Rk.edgeObj.w]) ? void 0 : Qk.rank) ? wk : NaN,
        Ak = Object.entries(kk).find((kk => {
          var jk, rk;
          return (null == (jk = kk[1].edgeObj) ? void 0 : jk.v) === Rk.edgeObj.v && (null == (rk = kk[1].edgeObj) ? void 0 : rk.w) === Rk.edgeObj.w && kk[1].rank === Uk
        })),
        Ck = Object.entries(kk).find((kk => {
          var Rk, rk;
          return (null == (Rk = kk[1].edgeObj) ? void 0 : Rk.v) === jk.edgeObj.v && (null == (rk = kk[1].edgeObj) ? void 0 : rk.w) === jk.edgeObj.w && kk[1].rank === Uk
        }));
      if (!Ak || !Ck) return 0;
      let Ek = null != (Tk = Ak[1].order) ? Tk : NaN,
        Gk = null != (ck = Ck[1].order) ? ck : NaN;
      return isNaN(Ek - Gk) ? 0 : Ek - Gk
    }
    var wR = "3.1.1";

    function TR(kk) {
      kk._prev._next = kk._next, kk._next._prev = kk._prev, delete kk._next, delete kk._prev
    }

    function cR(kk, Rk) {
      if ("_next" !== kk && "_prev" !== kk) return Rk
    }
    var yR = class {
        constructor() {
          Yk(this, "_sentinel");
          let kk = {};
          kk._next = kk._prev = kk, this._sentinel = kk
        }
        dequeue() {
          let kk = this._sentinel,
            Rk = kk._prev;
          if (Rk !== kk) return TR(Rk), Rk
        }
        enqueue(kk) {
          let Rk = this._sentinel;
          kk._prev && kk._next && TR(kk), kk._next = Rk._next, Rk._next._prev = kk, Rk._next = kk, kk._prev = Rk
        }
        toString() {
          let kk = [],
            Rk = this._sentinel,
            jk = Rk._prev;
          for (; jk !== Rk;) kk.push(JSON.stringify(jk, cR)), jk = jk._prev;
          return "[" + kk.join(", ") + "]"
        }
      },
      UR = () => 1;

    function AR(kk, Rk) {
      if (kk.nodeCount() <= 1) return [];
      let jk = function(kk, Rk) {
        let jk = new ik,
          rk = 0,
          Yk = 0;
        kk.nodes().forEach((kk => {
          jk.setNode(kk, {
            v: kk,
            in: 0,
            out: 0
          })
        })), kk.edges().forEach((kk => {
          let Qk = jk.edge(kk.v, kk.w) || 0,
            wk = Rk(kk),
            Tk = Qk + wk;
          jk.setEdge(kk.v, kk.w, Tk);
          let ck = jk.node(kk.v),
            yk = jk.node(kk.w);
          Yk = Math.max(Yk, ck.out += wk), rk = Math.max(rk, yk.in += wk)
        }));
        let Qk = function(kk) {
            let Rk = [];
            for (let jk = 0; jk < kk; jk++) Rk.push(jk);
            return Rk
          }(Yk + rk + 3).map((() => new yR)),
          wk = rk + 1;
        return jk.nodes().forEach((kk => {
          ER(Qk, wk, jk.node(kk))
        })), {
          graph: jk,
          buckets: Qk,
          zeroIdx: wk
        }
      }(kk, Rk || UR);
      return function(kk, Rk, jk) {
        var rk;
        let Yk, Qk = [],
          wk = Rk[Rk.length - 1],
          Tk = Rk[0];
        for (; kk.nodeCount();) {
          for (; Yk = Tk.dequeue();) CR(kk, Rk, jk, Yk);
          for (; Yk = wk.dequeue();) CR(kk, Rk, jk, Yk);
          if (kk.nodeCount())
            for (let wk = Rk.length - 2; wk > 0; --wk)
              if (Yk = null == (rk = Rk[wk]) ? void 0 : rk.dequeue(), Yk) {
                Qk = Qk.concat(CR(kk, Rk, jk, Yk, !0) || []);
                break
              }
        }
        return Qk
      }(jk.graph, jk.buckets, jk.zeroIdx).flatMap((Rk => kk.outEdges(Rk.v, Rk.w) || []))
    }

    function CR(kk, Rk, jk, rk, Yk) {
      let Qk = [],
        wk = Yk ? Qk : void 0;
      return (kk.inEdges(rk.v) || []).forEach((rk => {
        let wk = kk.edge(rk),
          Tk = kk.node(rk.v);
        Yk && Qk.push({
          v: rk.v,
          w: rk.w
        }), Tk.out -= wk, ER(Rk, jk, Tk)
      })), (kk.outEdges(rk.v) || []).forEach((rk => {
        let Yk = kk.edge(rk),
          Qk = rk.w,
          wk = kk.node(Qk);
        wk.in -= Yk, ER(Rk, jk, wk)
      })), kk.removeNode(rk.v), wk
    }

    function ER(kk, Rk, jk) {
      var rk, Yk, Qk;
      jk.out ? jk.in ? null == (Qk = kk[jk.out - jk.in + Rk]) || Qk.enqueue(jk) : null == (Yk = kk[kk.length - 1]) || Yk.enqueue(jk) : null == (rk = kk[0]) || rk.enqueue(jk)
    }

    function GR(kk, Rk) {
      var jk;
      ("greedy" === kk.graph().acyclicer ? AR(kk, (jk = kk, kk => jk.edge(kk).weight)) : function(kk, Rk) {
        let jk = [],
          rk = {},
          Yk = {};

        function Qk(Rk) {
          Object.hasOwn(Yk, Rk) || (Yk[Rk] = !0, rk[Rk] = !0, kk.outEdges(Rk).forEach((kk => {
            Object.hasOwn(rk, kk.w) ? jk.push(kk) : Qk(kk.w)
          })), delete rk[Rk])
        }

        function wk(Qk) {
          var Tk;
          Object.hasOwn(Yk, Qk) || (Yk[Qk] = !0, rk[Qk] = !0, null == (Tk = kk.outEdges(Qk)) || Tk.forEach((Yk => {
            var Tk, ck;
            Object.hasOwn(rk, Yk.w) || (null == (Tk = Rk.node(Qk)) ? void 0 : Tk.rank) > (null == (ck = Rk.node(Yk.w)) ? void 0 : ck.rank) && function(kk, Rk, jk) {
              let rk = new Set;

              function Yk(Rk) {
                var Qk;
                if (kk.sources().includes(Rk)) return !0;
                rk.add(Rk);
                for (let wk of null != (Qk = kk.inEdges(Rk)) ? Qk : [])
                  if ((wk.v !== jk.v || wk.w !== jk.w) && !rk.has(wk.v) && Yk(wk.v)) return !0;
                return !1
              }
              return Yk(Rk)
            }(kk, Yk.w, Yk) ? jk.push(Yk) : wk(Yk.w)
          })), delete rk[Qk])
        }
        let Tk = Qk;
        return Rk && "function" == typeof Rk.node && (Tk = wk), kk.sources().forEach(Tk), kk.nodes().forEach(Tk), jk
      }(kk, null != Rk ? Rk : null)).forEach((Rk => {
        let jk = kk.edge(Rk);
        kk.removeEdge(Rk), jk.forwardName = Rk.name, jk.reversed = !0, kk.setEdge(Rk.w, Rk.v, jk, kR("rev"))
      }))
    }

    function LR(kk) {
      kk.graph().dummyChains = [], kk.edges().forEach((Rk => function(kk, Rk) {
        let jk, rk, Yk, Qk = Rk.v,
          wk = kk.node(Qk).rank,
          Tk = Rk.w,
          ck = kk.node(Tk).rank,
          yk = Rk.name,
          Uk = kk.edge(Rk),
          Ak = Uk.labelRank;
        if (ck === wk + 1) return;
        for (kk.removeEdge(Rk), Yk = 0, ++wk; wk < ck; ++Yk, ++wk) Uk.points = [], rk = {
          width: 0,
          height: 0,
          edgeLabel: Uk,
          edgeObj: Rk,
          rank: wk
        }, jk = Vk(kk, "edge", rk, "_d"), wk === Ak && (rk.width = Uk.width, rk.height = Uk.height, rk.dummy = "edge-label", rk.labelpos = Uk.labelpos), kk.setEdge(Qk, jk, {
          weight: Uk.weight
        }, yk), 0 === Yk && kk.graph().dummyChains.push(jk), Qk = jk;
        kk.setEdge(Qk, Tk, {
          weight: Uk.weight
        }, yk)
      }(kk, Rk)))
    }

    function DR(kk) {
      let Rk = {};
      kk.sources().forEach((function jk(rk) {
        let Yk = kk.node(rk);
        if (Object.hasOwn(Rk, rk)) return Yk.rank;
        Rk[rk] = !0;
        let Qk = kk.outEdges(rk),
          wk = Qk ? Qk.map((Rk => null == Rk ? Number.POSITIVE_INFINITY : jk(Rk.w) - kk.edge(Rk).minlen)) : [],
          Tk = gk(Math.min, wk);
        return Tk === Number.POSITIVE_INFINITY && (Tk = 0), Yk.rank = Tk
      }))
    }

    function bR(kk, Rk) {
      return kk.node(Rk.w).rank - kk.node(Rk.v).rank - kk.edge(Rk).minlen
    }
    var BR = function(kk) {
      let Rk = new ik({
          directed: !1
        }),
        jk = kk.nodes();
      if (0 === jk.length) throw new Error("Graph must have at least one node");
      let rk, Yk, Qk = jk[0],
        wk = kk.nodeCount();
      for (Rk.setNode(Qk, {}); IR(Rk, kk) < wk && (rk = dR(Rk, kk), rk);) Yk = Rk.hasNode(rk.v) ? bR(kk, rk) : -bR(kk, rk), lR(Rk, kk, Yk);
      return Rk
    };

    function IR(kk, Rk) {
      return kk.nodes().forEach((function jk(rk) {
        let Yk = Rk.nodeEdges(rk);
        Yk && Yk.forEach((Yk => {
          let Qk = Yk.v,
            wk = rk === Qk ? Yk.w : Qk;
          !kk.hasNode(wk) && !bR(Rk, Yk) && (kk.setNode(wk, {}), kk.setEdge(rk, wk, {}), jk(wk))
        }))
      })), kk.nodeCount()
    }

    function dR(kk, Rk) {
      return Rk.edges().reduce(((jk, rk) => {
        let Yk = Number.POSITIVE_INFINITY;
        return kk.hasNode(rk.v) !== kk.hasNode(rk.w) && (Yk = bR(Rk, rk)), Yk < jk[0] ? [Yk, rk] : jk
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function lR(kk, Rk, jk) {
      kk.nodes().forEach((kk => Rk.node(kk).rank += jk))
    }
    var {
      preorder: SR,
      postorder: qR
    } = bk, nR = KR;

    function KR(kk) {
      kk = function(kk) {
        let Rk = (new ik).setGraph(kk.graph());
        return kk.nodes().forEach((jk => Rk.setNode(jk, kk.node(jk)))), kk.edges().forEach((jk => {
          let rk = Rk.edge(jk.v, jk.w) || {
              weight: 0,
              minlen: 1
            },
            Yk = kk.edge(jk);
          Rk.setEdge(jk.v, jk.w, {
            weight: rk.weight + Yk.weight,
            minlen: Math.max(rk.minlen, Yk.minlen)
          })
        })), Rk
      }(kk), DR(kk);
      let Rk, jk, rk = BR(kk);
      for (zR(rk), aR(rk, kk); Rk = HR(rk);) jk = ZR(rk, kk, Rk), oR(rk, kk, Rk, jk)
    }

    function aR(kk, Rk) {
      let jk = qR(kk, kk.nodes());
      jk = jk.slice(0, jk.length - 1), jk.forEach((jk => function(kk, Rk, jk) {
        let rk = kk.node(jk).parent,
          Yk = kk.edge(jk, rk);
        Yk.cutvalue = pR(kk, Rk, jk)
      }(kk, Rk, jk)))
    }

    function pR(kk, Rk, jk) {
      let rk = kk.node(jk).parent,
        Yk = !0,
        Qk = Rk.edge(jk, rk),
        wk = 0;
      Qk || (Yk = !1, Qk = Rk.edge(rk, jk)), wk = Qk.weight;
      let Tk = Rk.nodeEdges(jk);
      return Tk && Tk.forEach((Qk => {
        let Tk = Qk.v === jk,
          ck = Tk ? Qk.w : Qk.v;
        if (ck !== rk) {
          let rk = Tk === Yk,
            yk = Rk.edge(Qk).weight;
          if (wk += rk ? yk : -yk, function(kk, Rk, jk) {
              return kk.hasEdge(Rk, jk)
            }(kk, jk, ck)) {
            let Rk = kk.edge(jk, ck).cutvalue;
            wk += rk ? -Rk : Rk
          }
        }
      })), wk
    }

    function zR(kk, Rk) {
      arguments.length < 2 && (Rk = kk.nodes()[0]), FR(kk, {}, 1, Rk)
    }

    function FR(kk, Rk, jk, rk, Yk) {
      let Qk = jk,
        wk = kk.node(rk);
      Rk[rk] = !0;
      let Tk = kk.neighbors(rk);
      return Tk && Tk.forEach((Yk => {
        Object.hasOwn(Rk, Yk) || (jk = FR(kk, Rk, jk, Yk, rk))
      })), wk.low = Qk, wk.lim = jk++, Yk ? wk.parent = Yk : delete wk.parent, jk
    }

    function HR(kk) {
      return kk.edges().find((Rk => kk.edge(Rk).cutvalue < 0))
    }

    function ZR(kk, Rk, jk) {
      let rk = jk.v,
        Yk = jk.w;
      Rk.hasEdge(rk, Yk) || (rk = jk.w, Yk = jk.v);
      let Qk = kk.node(rk),
        wk = kk.node(Yk),
        Tk = Qk,
        ck = !1;
      return Qk.lim > wk.lim && (Tk = wk, ck = !0), Rk.edges().filter((Rk => ck === tR(kk, kk.node(Rk.v), Tk) && ck !== tR(kk, kk.node(Rk.w), Tk))).reduce(((kk, jk) => bR(Rk, jk) < bR(Rk, kk) ? jk : kk))
    }

    function oR(kk, Rk, jk, rk) {
      let Yk = jk.v,
        Qk = jk.w;
      kk.removeEdge(Yk, Qk), kk.setEdge(rk.v, rk.w, {}), zR(kk), aR(kk, Rk),
        function(kk, Rk) {
          let jk = kk.nodes().find((Rk => !kk.node(Rk).parent));
          if (!jk) return;
          let rk = SR(kk, [jk]);
          rk = rk.slice(1), rk.forEach((jk => {
            let rk = kk.node(jk).parent,
              Yk = Rk.edge(jk, rk),
              Qk = !1;
            Yk || (Yk = Rk.edge(rk, jk), Qk = !0), Rk.node(jk).rank = Rk.node(rk).rank + (Qk ? Yk.minlen : -Yk.minlen)
          }))
        }(kk, Rk)
    }

    function tR(kk, Rk, jk) {
      return jk.low <= Rk.lim && Rk.lim <= jk.lim
    }
    KR.initLowLimValues = zR, KR.initCutValues = aR, KR.calcCutValue = pR, KR.leaveEdge = HR, KR.enterEdge = ZR, KR.exchangeEdges = oR;
    var XR = function(kk) {
      let Rk = kk.graph().ranker;
      if ("function" == typeof Rk) return Rk(kk);
      switch (Rk) {
        case "network-simplex":
        default:
          JR(kk);
          break;
        case "tight-tree":
          ! function(kk) {
            DR(kk), BR(kk)
          }(kk);
          break;
        case "longest-path":
          xR(kk);
        case "none":
      }
    };
    var xR = DR;

    function JR(kk) {
      nR(kk)
    }
    var NR = function(kk) {
      let Rk = function(kk) {
          let Rk = {},
            jk = 0;

          function rk(Yk) {
            let Qk = jk;
            kk.children(Yk).forEach(rk), Rk[Yk] = {
              low: Qk,
              lim: jk++
            }
          }
          return kk.children(YR).forEach(rk), Rk
        }(kk),
        jk = kk.graph();
      if (!Array.isArray(jk.dummyChains)) return;
      jk.dummyChains.forEach((jk => {
        let rk = kk.node(jk),
          Yk = rk.edgeObj,
          Qk = function(kk, Rk, jk, rk) {
            let Yk, Qk = [],
              wk = [],
              Tk = Math.min(Rk[jk].low, Rk[rk].low),
              ck = Math.max(Rk[jk].lim, Rk[rk].lim);
            Yk = jk;
            do {
              Yk = kk.parent(Yk), Qk.push(Yk)
            } while (Yk && (Rk[Yk].low > Tk || ck > Rk[Yk].lim));
            let yk = Yk,
              Uk = rk;
            for (;
              (Uk = kk.parent(Uk)) !== yk;) wk.push(Uk);
            return {
              path: Qk.concat(wk.reverse()),
              lca: yk
            }
          }(kk, Rk, Yk.v, Yk.w),
          wk = Qk.path,
          Tk = Qk.lca,
          ck = 0,
          yk = wk[ck],
          Uk = !0;
        for (; jk !== Yk.w;) {
          if (rk = kk.node(jk), Uk) {
            for (;
              (yk = wk[ck]) !== Tk && kk.node(yk).maxRank < rk.rank;) ck++;
            yk === Tk && (Uk = !1)
          }
          if (!Uk) {
            for (; ck < wk.length - 1 && kk.node(wk[ck + 1]).minRank <= rk.rank;) ck++;
            yk = wk[ck]
          }
          void 0 !== yk && kk.setParent(jk, yk), jk = kk.successors(jk)[0]
        }
      }))
    };

    function vR(kk) {
      let Rk = Vk(kk, "root", {}, "_root"),
        jk = function(kk) {
          let Rk = {};

          function jk(rk, Yk) {
            let Qk = kk.children(rk);
            Qk && Qk.length && Qk.forEach((kk => jk(kk, Yk + 1))), Rk[rk] = Yk
          }
          return kk.children(YR).forEach((kk => jk(kk, 1))), Rk
        }(kk),
        rk = Object.values(jk),
        Yk = gk(Math.max, rk) - 1,
        Qk = 2 * Yk + 1;
      kk.graph().nestingRoot = Rk, kk.edges().forEach((Rk => kk.edge(Rk).minlen *= Qk));
      let wk = function(kk) {
        return kk.edges().reduce(((Rk, jk) => Rk + kk.edge(jk).weight), 0)
      }(kk) + 1;
      kk.children(YR).forEach((rk => {
        fR(kk, Rk, Qk, wk, Yk, jk, rk)
      })), kk.graph().nodeRankFactor = Qk
    }

    function fR(kk, Rk, jk, rk, Yk, Qk, wk) {
      var Tk;
      let ck = kk.children(wk);
      if (!ck.length) return void(wk !== Rk && kk.setEdge(Rk, wk, {
        weight: 0,
        minlen: jk
      }));
      let yk = mk(kk, "_bt"),
        Uk = mk(kk, "_bb"),
        Ak = kk.node(wk);
      kk.setParent(yk, wk), Ak.borderTop = yk, kk.setParent(Uk, wk), Ak.borderBottom = Uk, ck.forEach((Tk => {
        var ck;
        fR(kk, Rk, jk, rk, Yk, Qk, Tk);
        let Ak = kk.node(Tk),
          Ck = Ak.borderTop ? Ak.borderTop : Tk,
          Ek = Ak.borderBottom ? Ak.borderBottom : Tk,
          Gk = Ak.borderTop ? rk : 2 * rk,
          Lk = Ck !== Ek ? 1 : Yk - (null != (ck = Qk[wk]) ? ck : 0) + 1;
        kk.setEdge(yk, Ck, {
          weight: Gk,
          minlen: Lk,
          nestingEdge: !0
        }), kk.setEdge(Ek, Uk, {
          weight: Gk,
          minlen: Lk,
          nestingEdge: !0
        })
      })), kk.parent(wk) || kk.setEdge(Rk, yk, {
        weight: 0,
        minlen: Yk + (null != (Tk = Qk[wk]) ? Tk : 0)
      })
    }
    var iR = function(kk) {
      kk.children(YR).forEach((function Rk(jk) {
        let rk = kk.children(jk),
          Yk = kk.node(jk);
        if (rk.length && rk.forEach(Rk), Yk && Object.hasOwn(Yk, "minRank")) {
          Yk.borderLeft = [], Yk.borderRight = [];
          for (let Rk = Yk.minRank, rk = Yk.maxRank + 1; Rk < rk; ++Rk) VR(kk, "borderLeft", "_bl", jk, Yk, Rk), VR(kk, "borderRight", "_br", jk, Yk, Rk)
        }
      }))
    };

    function VR(kk, Rk, jk, rk, Yk, Qk) {
      let wk = {
          width: 0,
          height: 0,
          rank: Qk,
          borderType: Rk
        },
        Tk = Yk[Rk][Qk - 1],
        ck = Vk(kk, "border", wk, jk);
      Yk[Rk][Qk] = ck, kk.setParent(ck, rk), Tk && kk.setEdge(Tk, ck, {
        weight: 1
      })
    }

    function sR(kk) {
      var Rk;
      let jk = null == (Rk = kk.graph().rankdir) ? void 0 : Rk.toLowerCase();
      ("bt" === jk || "rl" === jk) && function(kk) {
        kk.nodes().forEach((Rk => mR(kk.node(Rk)))), kk.edges().forEach((Rk => {
          var jk;
          let rk = kk.edge(Rk);
          null == (jk = rk.points) || jk.forEach(mR), Object.hasOwn(rk, "y") && mR(rk)
        }))
      }(kk), ("lr" === jk || "rl" === jk) && (function(kk) {
        kk.nodes().forEach((Rk => hR(kk.node(Rk)))), kk.edges().forEach((Rk => {
          var jk;
          let rk = kk.edge(Rk);
          null == (jk = rk.points) || jk.forEach(hR), Object.hasOwn(rk, "x") && hR(rk)
        }))
      }(kk), uR(kk))
    }

    function uR(kk) {
      kk.nodes().forEach((Rk => PR(kk.node(Rk)))), kk.edges().forEach((Rk => PR(kk.edge(Rk))))
    }

    function PR(kk) {
      let Rk = kk.width;
      kk.width = kk.height, kk.height = Rk
    }

    function mR(kk) {
      kk.y = -kk.y
    }

    function hR(kk) {
      let Rk = kk.x;
      kk.x = kk.y, kk.y = Rk
    }

    function gR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        jk = {},
        rk = kk.nodes().filter((Rk => !kk.children(Rk).length)),
        Yk = rk.map((Rk => kk.node(Rk).rank)),
        Qk = RR(gk(Math.max, Yk) + 1).map((() => []));
      return rk.sort(((Rk, jk) => kk.node(Rk).rank - kk.node(jk).rank)).forEach((function rk(Yk) {
        if (jk[Yk]) return;
        jk[Yk] = !0;
        let wk = kk.node(Yk);
        Qk[wk.rank].push(Yk);
        let Tk = kk.successors(Yk);
        Tk && [...Tk].sort(((jk, rk) => function(jk, rk) {
          let Yk = kk.node(jk),
            Qk = kk.node(rk);
          return QR(Rk, Yk, Qk)
        }(jk, rk))).forEach(rk)
      })), Qk
    }

    function eR(kk, Rk) {
      let jk = 0;
      for (let rk = 1; rk < Rk.length; ++rk) jk += WR(kk, Rk[rk - 1], Rk[rk]);
      return jk
    }

    function WR(kk, Rk, jk) {
      let rk = function(kk, Rk) {
          return kk.reduce(((kk, jk, rk) => (kk[jk] = Rk[rk], kk)), {})
        }(jk, jk.map(((kk, Rk) => Rk))),
        Yk = Rk.flatMap((Rk => {
          let jk = kk.outEdges(Rk);
          return jk ? jk.map((Rk => ({
            pos: rk[Rk.w],
            weight: kk.edge(Rk).weight
          }))).sort(((kk, Rk) => kk.pos - Rk.pos)) : []
        })),
        Qk = 1;
      for (; Qk < jk.length;) Qk <<= 1;
      let wk = 2 * Qk - 1;
      Qk -= 1;
      let Tk = new Array(wk).fill(0),
        ck = 0;
      return Yk.forEach((kk => {
        let Rk = kk.pos + Qk;
        Tk[Rk] += kk.weight;
        let jk = 0;
        for (; Rk > 0;) Rk % 2 && (jk += Tk[Rk + 1]), Rk = Rk - 1 >> 1, Tk[Rk] += kk.weight;
        ck += kk.weight * jk
      })), ck
    }

    function OR(kk, Rk) {
      let jk = {};
      return kk.forEach(((kk, Rk) => {
          let rk = {
            indegree: 0,
            in: [],
            out: [],
            vs: [kk.v],
            i: Rk
          };
          void 0 !== kk.barycenter && (rk.barycenter = kk.barycenter, rk.weight = kk.weight), jk[kk.v] = rk
        })), Rk.edges().forEach((kk => {
          let Rk = jk[kk.v],
            rk = jk[kk.w];
          void 0 !== Rk && void 0 !== rk && (rk.indegree++, Rk.out.push(rk))
        })),
        function(kk) {
          let Rk = [];

          function jk(kk) {
            return Rk => {
              Rk.merged || (void 0 === Rk.barycenter || void 0 === kk.barycenter || Rk.barycenter >= kk.barycenter) && function(kk, Rk) {
                let jk = 0,
                  rk = 0;
                kk.weight && (jk += kk.barycenter * kk.weight, rk += kk.weight), Rk.weight && (jk += Rk.barycenter * Rk.weight, rk += Rk.weight), kk.vs = Rk.vs.concat(kk.vs), kk.barycenter = jk / rk, kk.weight = rk, kk.i = Math.min(Rk.i, kk.i), Rk.merged = !0
              }(kk, Rk)
            }
          }

          function rk(Rk) {
            return jk => {
              jk.in.push(Rk), 0 === --jk.indegree && kk.push(jk)
            }
          }
          for (; kk.length;) {
            let Yk = kk.pop();
            Rk.push(Yk), Yk.in.reverse().forEach(jk(Yk)), Yk.out.forEach(rk(Yk))
          }
          return Rk.filter((kk => !kk.merged)).map((kk => jR(kk, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(jk).filter((kk => !kk.indegree)))
    }

    function MR(kk, Rk, jk, rk, Yk) {
      let Qk = {},
        wk = null,
        Tk = null,
        ck = Yk;
      "boolean" == typeof Rk ? (ck = Rk, Qk = {}) : Rk && (Qk = Rk, wk = null != jk ? jk : null, Tk = null != rk ? rk : null);
      let yk = function(kk, Rk) {
          let jk = {
            lhs: [],
            rhs: []
          };
          return kk.forEach((kk => {
            Rk(kk) ? jk.lhs.push(kk) : jk.rhs.push(kk)
          })), jk
        }(kk, (kk => Object.hasOwn(kk, "barycenter"))),
        Uk = yk.lhs,
        Ak = yk.rhs.sort(((kk, Rk) => Rk.i - kk.i)),
        Ck = [],
        Ek = 0,
        Gk = 0,
        Lk = 0;
      Uk.sort(function(kk, Rk, jk) {
        return (rk, Yk) => {
          if (rk.barycenter < Yk.barycenter) return -1;
          if (rk.barycenter > Yk.barycenter) return 1;
          if (kk && ("string" == typeof rk.vs[0] || "string" == typeof Yk.vs[0])) {
            let jk = kk.node(rk.vs[0]),
              Qk = kk.node(Yk.vs[0]),
              wk = QR(Rk, jk, Qk);
            if (0 !== wk) return wk
          }
          return jk ? Yk.i - rk.i : rk.i - Yk.i
        }
      }(Tk, wk, !!ck));
      for (let [bk, Bk] of Object.entries(Qk)) {
        let kk = Uk.findIndex((kk => kk.vs[0] === bk));
        Uk.splice(kk + 1, 0, Bk)
      }
      Lk = kj(Ck, Ak, Lk), Uk.forEach((kk => {
        Lk += kk.vs.length, Ck.push(kk.vs), Ek += kk.barycenter * kk.weight, Gk += kk.weight, Lk = kj(Ck, Ak, Lk)
      }));
      let Dk = {
        vs: Ck.flat(1)
      };
      return Gk && (Dk.barycenter = Ek / Gk, Dk.weight = Gk), Dk
    }

    function kj(kk, Rk, jk) {
      let rk;
      for (; Rk.length && (rk = Rk[Rk.length - 1]).i <= jk;) Rk.pop(), kk.push(rk.vs), jk++;
      return jk
    }

    function Rj(kk, Rk, jk, rk, Yk) {
      var Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk;
      let Dk = null,
        bk = Yk;
      "boolean" == typeof rk ? (bk = rk, Dk = null) : void 0 !== rk && (Dk = rk);
      let Bk = kk.children(Rk),
        Ik = kk.node(Rk),
        dk = Ik ? Ik.borderLeft : void 0,
        lk = Ik ? Ik.borderRight : void 0,
        Sk = {};
      dk && (Bk = Bk.filter((kk => kk !== dk && kk !== lk)));
      let qk = function(kk) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Rk => {
          let jk = kk.inEdges(Rk);
          if (!jk || !jk.length) return {
            v: Rk
          };
          {
            let rk = jk.reduce(((Rk, jk) => {
              let rk = kk.edge(jk),
                Yk = kk.node(jk.v);
              return {
                sum: Rk.sum + rk.weight * Yk.order,
                weight: Rk.weight + rk.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Rk,
              barycenter: rk.sum / rk.weight,
              weight: rk.weight
            }
          }
        }))
      }(kk, Bk);
      qk.forEach((Rk => {
        if (kk.children(Rk.v).length) {
          let {
            result: rk
          } = Rj(kk, Rk.v, jk, Dk, bk);
          Sk[Rk.v] = rk, Object.hasOwn(rk, "barycenter") && function(kk, Rk) {
            void 0 !== kk.barycenter ? (kk.barycenter = (kk.barycenter * kk.weight + Rk.barycenter * Rk.weight) / (kk.weight + Rk.weight), kk.weight += Rk.weight) : (kk.barycenter = Rk.barycenter, kk.weight = Rk.weight)
          }(Rk, rk)
        }
      }));
      let nk = OR(qk, jk);
      ! function(kk, Rk) {
        kk.forEach((kk => {
          kk.vs = kk.vs.flatMap((kk => Rk[kk] ? Rk[kk].vs : kk))
        }))
      }(nk, Sk);
      let Kk = {},
        ak = !1;
      for (let zk = 0; zk < nk.length; zk++)
        for (let Rk = zk + 1; Rk < nk.length; Rk++)
          if (nk[zk] && nk[Rk] && null != (Qk = nk[zk]) && Qk.barycenter && null != (wk = nk[Rk]) && wk.barycenter && (null == (Tk = nk[zk]) ? void 0 : Tk.barycenter) === nk[Rk].barycenter) {
            let jk = null != (yk = null == (ck = nk[zk]) ? void 0 : ck.vs[0]) ? yk : "",
              rk = null != (Ak = null == (Uk = nk[Rk]) ? void 0 : Uk.vs[0]) ? Ak : "",
              Yk = kk.node(jk),
              Qk = kk.node(rk);
            if ("edge" === Yk.dummy && "edge" === Qk.dummy && (null == (Ck = Yk.edgeObj) ? void 0 : Ck.v) === (null == (Ek = Qk.edgeObj) ? void 0 : Ek.v) && (null == (Gk = Yk.edgeObj) ? void 0 : Gk.w) === (null == (Lk = Qk.edgeObj) ? void 0 : Lk.w)) {
              if (Yk.edgeLabel.reversed) {
                Kk[rk] = nk[zk], nk.splice(zk, 1), zk--;
                break
              }
              Kk[jk] = nk[Rk], nk.splice(Rk, 1), Rk--
            } else ak = !0
          } let pk = MR(nk, Kk, Dk, kk, bk);
      if (dk && lk) {
        pk.vs = [dk, pk.vs, lk].flat(1);
        let Rk = kk.predecessors(dk);
        if (Rk && Rk.length) {
          let jk = kk.node(Rk[0]),
            rk = kk.predecessors(lk),
            Yk = kk.node(rk[0]);
          Object.hasOwn(pk, "barycenter") || (pk.barycenter = 0, pk.weight = 0), pk.barycenter = (pk.barycenter * pk.weight + jk.order + Yk.order) / (pk.weight + 2), pk.weight += 2
        }
      }
      return Object.defineProperty(pk, "result", {
        value: pk,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(pk, "usedBias", {
        value: ak,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), pk
    }

    function jj(kk, Rk, jk, rk) {
      rk || (rk = kk.nodes());
      let Yk = function(kk) {
          let Rk;
          for (; kk.hasNode(Rk = kR("_root")););
          return Rk
        }(kk),
        Qk = new ik({
          compound: !0
        }).setGraph({
          root: Yk
        }).setDefaultNodeLabel((Rk => kk.node(Rk)));
      return rk.forEach((rk => {
        let wk = kk.node(rk),
          Tk = kk.parent(rk);
        if (wk.rank === Rk || wk.minRank <= Rk && Rk <= wk.maxRank) {
          Qk.setNode(rk), Qk.setParent(rk, Tk || Yk);
          let ck = kk[jk](rk);
          ck && ck.forEach((Rk => {
            let jk = Rk.v === rk ? Rk.w : Rk.v,
              Yk = Qk.edge(jk, rk),
              wk = void 0 !== Yk ? Yk.weight : 0;
            Qk.setEdge(jk, rk, {
              weight: kk.edge(Rk).weight + wk
            })
          })), Object.hasOwn(wk, "minRank") && Qk.setNode(rk, {
            borderLeft: wk.borderLeft[Rk],
            borderRight: wk.borderRight[Rk]
          })
        }
      })), Qk
    }

    function rj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Rk.customOrder) return void Rk.customOrder(kk, rj);
      let rk = ek(kk),
        Yk = Yj(kk, RR(1, rk + 1), "inEdges"),
        Qk = Yj(kk, RR(rk - 1, -1, -1), "outEdges"),
        wk = gR(kk, jk);
      if (wj(kk, wk), Rk.disableOptimalOrderHeuristic) return;
      let Tk, ck = Number.POSITIVE_INFINITY,
        yk = Rk.constraints || [];
      for (let Uk = 0, Ak = 0; Ak < 4; ++Uk, ++Ak) {
        Qj(Uk % 2 ? Yk : Qk, Uk % 4 >= 2, yk, jk), wk = Pk(kk);
        let Rk = eR(kk, wk);
        Rk < ck ? (Ak = 0, Tk = Object.assign({}, wk), ck = Rk) : Rk === ck && (Tk = structuredClone(wk))
      }
      wj(kk, Tk)
    }

    function Yj(kk, Rk, jk) {
      let rk = new Map,
        Yk = (kk, Rk) => {
          rk.has(kk) || rk.set(kk, []), rk.get(kk).push(Rk)
        };
      for (let Qk of kk.nodes()) {
        let Rk = kk.node(Qk);
        if ("number" == typeof Rk.rank && Yk(Rk.rank, Qk), "number" == typeof Rk.minRank && "number" == typeof Rk.maxRank)
          for (let kk = Rk.minRank; kk <= Rk.maxRank; kk++) kk !== Rk.rank && Yk(kk, Qk)
      }
      return Rk.map((function(Rk) {
        return jj(kk, Rk, jk, rk.get(Rk) || [])
      }))
    }

    function Qj(kk, Rk, jk, rk) {
      let Yk = !0,
        Qk = new ik;
      kk.forEach((function(kk) {
        jk.forEach((kk => Qk.setEdge(kk.left, kk.right)));
        let wk = kk.graph().root,
          {
            result: Tk,
            usedBias: ck
          } = Rj(kk, wk, Qk, rk, Yk);
        Rk && ck && (Yk = !Yk), Tk.vs.forEach(((Rk, jk) => kk.node(Rk).order = jk)),
          function(kk, Rk, jk) {
            let rk, Yk = {};
            jk.forEach((jk => {
              let Qk, wk, Tk = kk.parent(jk);
              for (; Tk;) {
                if (Qk = kk.parent(Tk), Qk ? (wk = Yk[Qk], Yk[Qk] = Tk) : (wk = rk, rk = Tk), wk && wk !== Tk) return void Rk.setEdge(wk, Tk);
                Tk = Qk
              }
            }))
          }(kk, Qk, Tk.vs)
      }))
    }

    function wj(kk, Rk) {
      Object.values(Rk).forEach((Rk => Rk.forEach(((Rk, jk) => kk.node(Rk).order = jk))))
    }

    function Tj(kk, Rk, jk) {
      if (Rk > jk) {
        let kk = Rk;
        Rk = jk, jk = kk
      }
      let rk = kk[Rk];
      rk || (kk[Rk] = rk = {}), rk[jk] = !0
    }

    function cj(kk, Rk, jk) {
      if (Rk > jk) {
        let kk = Rk;
        Rk = jk, jk = kk
      }
      let rk = kk[Rk];
      return void 0 !== rk && Object.hasOwn(rk, jk)
    }

    function yj(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Qk = {},
        wk = function(kk, Rk, jk, rk) {
          let Yk = new ik,
            Qk = kk.graph(),
            wk = function(kk, Rk, jk) {
              return (rk, Yk, Qk) => {
                let wk, Tk = rk.node(Yk),
                  ck = rk.node(Qk),
                  yk = 0;
                if (yk += Tk.width / 2, Object.hasOwn(Tk, "labelpos")) switch (Tk.labelpos.toLowerCase()) {
                  case "l":
                    wk = -Tk.width / 2;
                    break;
                  case "r":
                    wk = Tk.width / 2
                }
                if (wk && (yk += jk ? wk : -wk), wk = void 0, yk += (Tk.dummy ? Rk : kk) / 2, yk += (ck.dummy ? Rk : kk) / 2, yk += ck.width / 2, Object.hasOwn(ck, "labelpos")) switch (ck.labelpos.toLowerCase()) {
                  case "l":
                    wk = ck.width / 2;
                    break;
                  case "r":
                    wk = -ck.width / 2
                }
                return wk && (yk += jk ? wk : -wk), yk
              }
            }(Qk.nodesep, Qk.edgesep, rk);
          return Rk.forEach((Rk => {
            let rk;
            Rk.forEach((Rk => {
              let Qk = jk[Rk];
              if (void 0 !== Qk) {
                if (Yk.setNode(Qk), void 0 !== rk) {
                  let Tk = jk[rk];
                  if (void 0 !== Tk) {
                    let jk = Yk.edge(Tk, Qk);
                    Yk.setEdge(Tk, Qk, Math.max(wk(kk, Rk, rk), jk || 0))
                  }
                }
                rk = Rk
              }
            }))
          })), Yk
        }(kk, Rk, jk, Yk),
        Tk = Yk ? "borderLeft" : "borderRight";

      function ck(kk, Rk) {
        let jk = wk.nodes().slice(),
          rk = {},
          Yk = jk.pop();
        for (; Yk;) {
          if (rk[Yk]) kk(Yk);
          else {
            rk[Yk] = !0, jk.push(Yk);
            for (let kk of Rk(Yk)) jk.push(kk)
          }
          Yk = jk.pop()
        }
      }
      return ck((function(kk) {
        let Rk = wk.inEdges(kk);
        Qk[kk] = Rk ? Rk.reduce(((kk, Rk) => {
          var jk;
          let rk = null != (jk = Qk[Rk.v]) ? jk : 0,
            Yk = wk.edge(Rk);
          return Math.max(kk, rk + (void 0 !== Yk ? Yk : 0))
        }), 0) : 0
      }), (function(kk) {
        return wk.predecessors(kk) || []
      })), ck((function(Rk) {
        let jk = wk.outEdges(Rk),
          rk = Number.POSITIVE_INFINITY;
        jk && (rk = jk.reduce(((kk, Rk) => {
          let jk = Qk[Rk.w],
            rk = wk.edge(Rk);
          return Math.min(kk, (void 0 !== jk ? jk : 0) - (void 0 !== rk ? rk : 0))
        }), Number.POSITIVE_INFINITY));
        let Yk = kk.node(Rk);
        rk !== Number.POSITIVE_INFINITY && Yk.borderType !== Tk && (Qk[Rk] = Math.max(void 0 !== Qk[Rk] ? Qk[Rk] : 0, rk))
      }), (function(kk) {
        return wk.successors(kk) || []
      })), Object.keys(rk).forEach((kk => {
        var Rk;
        let rk = jk[kk];
        void 0 !== rk && (Qk[kk] = null != (Rk = Qk[rk]) ? Rk : 0)
      })), Qk
    }

    function Uj(kk, Rk) {
      let jk, rk = Pk(kk),
        Yk = Object.assign(function(kk, Rk) {
          let jk = {};
          return Rk.length && Rk.reduce((function(Rk, rk) {
            let Yk = 0,
              Qk = 0,
              wk = Rk.length,
              Tk = rk[rk.length - 1];
            return rk.forEach(((Rk, ck) => {
              let yk = function(kk, Rk) {
                  if (kk.node(Rk).dummy) {
                    let jk = kk.predecessors(Rk);
                    if (jk) return jk.find((Rk => kk.node(Rk).dummy))
                  }
                }(kk, Rk),
                Uk = yk ? kk.node(yk).order : wk;
              (yk || Rk === Tk) && (rk.slice(Qk, ck + 1).forEach((Rk => {
                let rk = kk.predecessors(Rk);
                rk && rk.forEach((rk => {
                  let Qk = kk.node(rk),
                    wk = Qk.order;
                  (wk < Yk || Uk < wk) && (!Qk.dummy || !kk.node(Rk).dummy) && Tj(jk, rk, Rk)
                }))
              })), Qk = ck + 1, Yk = Uk)
            })), rk
          })), jk
        }(kk, rk), function(kk, Rk) {
          let jk = {};

          function rk(Rk, rk, Yk, Qk, wk) {
            RR(rk, Yk).forEach((rk => {
              let Yk = Rk[rk];
              if (void 0 !== Yk && kk.node(Yk).dummy) {
                let Rk = kk.predecessors(Yk);
                Rk && Rk.forEach((Rk => {
                  if (void 0 === Rk) return;
                  let rk = kk.node(Rk);
                  rk.dummy && (rk.order < Qk || rk.order > wk) && Tj(jk, Rk, Yk)
                }))
              }
            }))
          }
          return Rk.length && Rk.reduce((function(Rk, jk) {
            let Yk = -1,
              Qk = -1,
              wk = 0;
            return jk.forEach(((Tk, ck) => {
              if ("border" === kk.node(Tk).dummy) {
                let Rk = kk.predecessors(Tk);
                if (Rk && Rk.length) {
                  let Tk = Rk[0];
                  if (void 0 === Tk) return;
                  Qk = kk.node(Tk).order, rk(jk, wk, ck, Yk, Qk), wk = ck, Yk = Qk
                }
              }
              rk(jk, wk, jk.length, Qk, Rk.length)
            })), jk
          })), jk
        }(kk, rk)),
        Qk = {};
      ["u", "d"].forEach((wk => {
        jk = "u" === wk ? rk : Object.values(rk).reverse(), ["l", "r"].forEach((rk => {
          "r" === rk && (jk = jk.map((kk => Object.values(kk).reverse())));
          let Tk = function(kk, Rk, jk, rk, Yk) {
              let Qk = {},
                wk = {},
                Tk = {};
              return Rk.forEach((kk => {
                kk.forEach(((kk, Rk) => {
                  Qk[kk] = kk, wk[kk] = kk, Tk[kk] = Rk
                }))
              })), Rk.forEach((Rk => {
                let ck = -1,
                  yk = -1,
                  Uk = !1,
                  Ak = Rk,
                  Ck = Rk.findIndex((Rk => (null == Yk ? void 0 : Yk.includes(Rk)) || Aj(Rk, kk, Yk)));
                Ck > 0 && (Ak = [Rk[Ck], ...Rk.slice(0, Ck), ...Rk.slice(Ck + 1)], Uk = !0), Ak.forEach((Rk => {
                  var Ak;
                  let Ck = rk(Rk);
                  if (Ck && Ck.length) {
                    null != Yk && Yk.includes(Rk) && (Ck = Ck.filter((Rk => Aj(Rk, kk, Yk))));
                    let rk = Ck.sort(((kk, Rk) => {
                        let jk = Tk[kk],
                          rk = Tk[Rk];
                        return (void 0 !== jk ? jk : 0) - (void 0 !== rk ? rk : 0)
                      })),
                      Ek = (rk.length - 1) / 2;
                    for (let kk = Math.floor(Ek), Yk = Math.ceil(Ek); kk <= Yk; ++kk) {
                      let Yk = rk[kk];
                      if (void 0 === Yk) continue;
                      let Ck = Tk[Yk];
                      if (void 0 !== Ck && wk[Rk] === Rk && ck < Ck && Tk[Yk] !== yk && !cj(jk, Rk, Yk)) {
                        let kk = Qk[Yk];
                        void 0 !== kk && (wk[Yk] = Rk, wk[Rk] = Qk[Rk] = kk, ck = Ck, Uk && (ck = -1, yk = null != (Ak = Tk[Yk]) ? Ak : -1, Uk = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Qk,
                align: wk
              }
            }(kk, jk, Yk, (Rk => ("u" === wk ? kk.predecessors(Rk) : kk.successors(Rk)) || []), Rk),
            ck = yj(kk, jk, Tk.root, Tk.align, "r" === rk);
          "r" === rk && (ck = rR(ck, (kk => -kk))), Qk[wk + rk] = ck
        }))
      }));
      let wk = function(kk, Rk) {
        return Object.values(Rk).reduce(((Rk, jk) => {
          let rk = Number.NEGATIVE_INFINITY,
            Yk = Number.POSITIVE_INFINITY;
          Object.entries(jk).forEach((Rk => {
            let [jk, Qk] = Rk, wk = function(kk, Rk) {
              return kk.node(Rk).width
            }(kk, jk) / 2;
            rk = Math.max(Qk + wk, rk), Yk = Math.min(Qk - wk, Yk)
          }));
          let Qk = rk - Yk;
          return Qk < Rk[0] && (Rk = [Qk, jk]), Rk
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(kk, Qk);
      return function(kk, Rk) {
          let jk = Object.values(Rk),
            rk = gk(Math.min, jk),
            Yk = gk(Math.max, jk);
          ["u", "d"].forEach((jk => {
            ["l", "r"].forEach((Qk => {
              let wk = jk + Qk,
                Tk = kk[wk];
              if (!Tk || Tk === Rk) return;
              let ck = Object.values(Tk),
                yk = rk - gk(Math.min, ck);
              "l" !== Qk && (yk = Yk - gk(Math.max, ck)), yk && (kk[wk] = rR(Tk, (kk => kk + yk)))
            }))
          }))
        }(Qk, wk),
        function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            jk = kk.ul;
          return jk ? rR(jk, ((jk, rk) => {
            var Yk, Qk;
            if (Rk) {
              let jk = Rk.toLowerCase(),
                Yk = kk[jk];
              if (Yk && void 0 !== Yk[rk]) return Yk[rk]
            }
            let wk = Object.values(kk).map((kk => {
              let Rk = kk[rk];
              return void 0 !== Rk ? Rk : 0
            })).sort(((kk, Rk) => kk - Rk));
            return ((null != (Yk = wk[1]) ? Yk : 0) + (null != (Qk = wk[2]) ? Qk : 0)) / 2
          })) : {}
        }(Qk, kk.graph().align)
    }

    function Aj(kk, Rk, jk) {
      var rk;
      if (!jk) return !1;
      let Yk = null == (rk = Rk.node(kk)) ? void 0 : rk.edgeObj;
      if (!Yk || Rk.node(kk).edgeLabel.reversed) return !1;
      let Qk = jk.indexOf(null == Yk ? void 0 : Yk.v),
        wk = jk.indexOf(null == Yk ? void 0 : Yk.w);
      return -1 !== Qk && -1 !== wk && Qk === (wk + 1) % jk.length || Qk === (wk - 1) % jk.length
    }

    function Cj(kk, Rk) {
      (function(kk) {
        let Rk = Pk(kk),
          jk = kk.graph(),
          rk = jk.ranksep,
          Yk = jk.rankalign,
          Qk = 0;
        Rk.forEach((Rk => {
          let jk = Rk.reduce(((Rk, jk) => {
            var rk;
            let Yk = null != (rk = kk.node(jk).height) ? rk : 0;
            return Rk > Yk ? Rk : Yk
          }), 0);
          Rk.forEach((Rk => {
            let rk = kk.node(Rk);
            rk.y = "top" === Yk ? Qk + rk.height / 2 : "bottom" === Yk ? Qk + jk - rk.height / 2 : Qk + jk / 2
          })), Qk += jk + rk
        }))
      })(kk = sk(kk)), Object.entries(Uj(kk, Rk)).forEach((Rk => {
        let [jk, rk] = Rk;
        return kk.node(jk).x = rk
      }))
    }
    var Ej = new WeakMap;

    function Gj(kk) {
      return Dj(kk, Ok, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), kk
    }

    function Lj(kk, Rk, jk) {
      let rk = Rk;
      for (; void 0 !== rk;) {
        let Rk = kk.parent(rk);
        if (Rk === jk) return rk;
        rk = Rk
      }
    }

    function Dj(kk, Rk, jk) {
      var rk;
      let Yk = kk.nodes().filter((Rk => kk.children(Rk).length)),
        Qk = {};
      Yk.forEach((rk => {
        let Yk = kk.node(rk);
        if (Yk && Yk.rankdir) {
          let wk = new ik({
            multigraph: !0,
            compound: !0
          });
          wk.setGraph({
            rankdir: Yk.rankdir
          });
          let Tk = kk.children(rk);
          Tk.forEach((Rk => {
            let jk = {
              ...kk.node(Rk)
            };
            wk.setNode(Rk, jk);
            let Yk = kk.parent(Rk);
            Yk && Yk !== rk && Tk.includes(Yk) && wk.setParent(Rk, Yk)
          }));
          let ck = new Set;
          kk.edges().forEach((Rk => {
            let jk = Lj(kk, Rk.v, rk),
              Yk = Lj(kk, Rk.w, rk);
            if (jk && Yk && jk !== Yk) {
              let rk = `${jk}\0${Yk}`;
              ck.has(rk) || (ck.add(rk), wk.setEdge(jk, Yk, {
                ...kk.edge(Rk)
              }))
            }
          })), Dj(wk, Rk, jk);
          let yk = pj(wk);
          bj(yk, Rk, jk, null), Bj(wk, yk);
          let Uk = 1 / 0,
            Ak = 1 / 0,
            Ck = -1 / 0,
            Ek = -1 / 0;
          wk.nodes().forEach((kk => {
            if (kk === rk) return;
            let Rk = wk.node(kk);
            Rk && "number" == typeof Rk.x && "number" == typeof Rk.y && "number" == typeof Rk.width && "number" == typeof Rk.height && (Uk = Math.min(Uk, Rk.x - Rk.width / 2), Ck = Math.max(Ck, Rk.x + Rk.width / 2), Ak = Math.min(Ak, Rk.y - Rk.height / 2), Ek = Math.max(Ek, Rk.y + Rk.height / 2))
          })), (!isFinite(Uk) || !isFinite(Ak) || !isFinite(Ck) || !isFinite(Ek)) && (Uk = Ak = 0, Ck = Ek = 0);
          let Gk = Ck - Uk,
            Lk = Ek - Ak;
          Qk[rk] = {
            minX: Uk,
            XR: Ak,
            maxX: Ck,
            xR: Ek,
            width: Gk,
            height: Lk,
            offsetX: Uk,
            offsetY: Ak
          }, Yk._dagreClusterSubgraph = wk
        }
      }));
      let wk = [],
        Tk = new Map;
      Yk.forEach((Rk => {
        let jk = kk.node(Rk);
        jk && jk.rankdir && Qk[Rk] && Tk.set(Rk, (kk.children(Rk) || []).filter((kk => kk !== Rk)))
      }));
      let ck = new Set([...Tk.values()].flat()),
        yk = new Map;
      Tk.forEach(((Rk, jk) => {
        ck.has(jk) || yk.set(jk, (Rk => {
          let jk = [],
            rk = (kk.children(Rk) || []).filter((kk => kk !== Rk));
          for (; rk.length > 0;) {
            let Rk = rk.shift();
            jk.push(Rk), (kk.children(Rk) || []).filter((kk => kk !== Rk)).forEach((kk => rk.push(kk)))
          }
          return jk
        })(jk))
      }));
      let Uk = new Set([...yk.values()].flat()),
        Ak = kk => {
          for (let [Rk, jk] of yk)
            if (jk.includes(kk)) return Rk;
          return kk
        },
        Ck = [];
      kk.edges().forEach((Rk => {
        (Uk.has(Rk.v) || Uk.has(Rk.w)) && Ck.push({
          edge: Rk,
          label: kk.edge(Rk)
        })
      }));
      let Ek = new Map;
      Uk.forEach((Rk => {
        let jk = kk.parent(Rk);
        Ek.set(Rk, "string" == typeof jk ? jk : void 0)
      })), yk.forEach(((Rk, jk) => {
        let rk = kk.node(jk),
          Yk = [];
        Rk.forEach((Rk => {
          let jk = kk.node(Rk);
          jk && (Yk.push({
            id: Rk,
            node: jk,
            parent: Ek.get(Rk)
          }), kk.removeNode(Rk))
        }));
        let Tk = Ck.filter((kk => {
            let {
              edge: jk
            } = kk;
            return Rk.includes(jk.v) || Rk.includes(jk.w)
          })),
          ck = Qk[jk];
        rk && (wk.push({
          clusterId: jk,
          subgraph: rk._dagreClusterSubgraph,
          bounds: ck,
          children: Rk,
          removedNodes: Yk,
          removedEdges: Tk
        }), rk.width = ck.width, rk.height = ck.height)
      }));
      let Gk = new Set;
      Ck.forEach((Rk => {
        let {
          edge: jk,
          label: rk
        } = Rk, Yk = Ak(jk.v), Qk = Ak(jk.w);
        if (Yk !== Qk && kk.hasNode(Yk) && kk.hasNode(Qk)) {
          let Rk = `${Yk}\0${Qk}`;
          Gk.has(Rk) || (Gk.add(Rk), kk.setEdge(Yk, Qk, {
            ...rk,
            width: 0,
            height: 0
          }))
        }
      }));
      let Lk = pj(kk),
        Dk = bj(Lk, Rk, jk, null != (rk = Ej.get(kk)) ? rk : null);
      Ej.set(kk, Dk), Bj(kk, Lk), Gk.forEach((Rk => {
        let jk = Rk.indexOf("\0"),
          rk = Rk.slice(0, jk),
          Yk = Rk.slice(jk + 1);
        kk.hasEdge(rk, Yk) && kk.removeEdge(rk, Yk)
      })), wk.forEach((Rk => {
        let {
          clusterId: jk,
          subgraph: rk,
          bounds: Yk,
          removedNodes: Qk,
          removedEdges: wk
        } = Rk;
        var Tk, ck;
        let yk = kk.node(jk),
          Uk = null != (Tk = null == yk ? void 0 : yk.x) ? Tk : 0,
          Ak = null != (ck = null == yk ? void 0 : yk.y) ? ck : 0,
          Ck = (Yk.minX + Yk.maxX) / 2,
          Ek = (Yk.XR + Yk.xR) / 2;
        Qk.forEach((Rk => {
          let {
            id: jk,
            node: rk,
            parent: Yk
          } = Rk;
          kk.setNode(jk, rk), void 0 !== Yk && kk.setParent(jk, Yk)
        })), wk.forEach((Rk => {
          let {
            edge: jk,
            label: rk
          } = Rk;
          kk.setEdge(jk, rk)
        })), rk.nodes().forEach((Rk => {
          if (Rk === jk) return;
          let Yk = rk.node(Rk),
            Qk = kk.node(Rk);
          Qk && Yk && "number" == typeof Yk.x && "number" == typeof Yk.y && (Qk.x = Uk + (Yk.x - Ck), Qk.y = Ak + (Yk.y - Ek))
        })), delete yk._dagreClusterSubgraph
      })), Yk.forEach((Rk => {
        var jk, rk;
        let Yk = kk.node(Rk),
          wk = Qk[Rk];
        if (Yk && Yk.rankdir && Yk._dagreClusterSubgraph && wk) {
          let Qk = Yk._dagreClusterSubgraph,
            Tk = null != (jk = Yk.x) ? jk : 0,
            ck = null != (rk = Yk.y) ? rk : 0,
            yk = (wk.minX + wk.maxX) / 2,
            Uk = (wk.XR + wk.xR) / 2;
          Qk.nodes().forEach((jk => {
            if (jk === Rk) return;
            let rk = Qk.node(jk),
              Yk = kk.node(jk);
            if (Yk && rk && "number" == typeof rk.x && "number" == typeof rk.y) {
              let kk = rk.x - yk,
                Rk = rk.y - Uk;
              Yk.x = Tk + kk, Yk.y = ck + Rk
            }
          })), delete Yk._dagreClusterSubgraph
        }
      }))
    }

    function bj(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Yk, Qk;
      let wk = !1 !== (null == jk ? void 0 : jk.useDynamic),
        Tk = wk && null != (Yk = null == rk ? void 0 : rk.graph) ? Yk : null,
        ck = wk && null != (Qk = null == rk ? void 0 : rk.rawNodes) ? Qk : null;
      Rk("    makeSpaceForEdgeLabels", (() => function(kk) {
        let Rk = kk.graph();
        Rk.ranksep /= 2, kk.edges().forEach((jk => {
          var rk;
          let Yk = kk.edge(jk);
          Yk.minlen *= 2, "c" !== (null != (rk = Yk.labelpos) ? rk : "r").toLowerCase() && ("TB" === Rk.rankdir || "BT" === Rk.rankdir ? Yk.width += Yk.labeloffset : Yk.height += Yk.labeloffset)
        }))
      }(kk))), Rk("    removeSelfEdges", (() => function(kk) {
        kk.edges().forEach((Rk => {
          if (Rk.v === Rk.w) {
            let jk = kk.node(Rk.v);
            jk.selfEdges || (jk.selfEdges = []), jk.selfEdges.push({
              e: Rk,
              label: kk.edge(Rk)
            }), kk.removeEdge(Rk)
          }
        }))
      }(kk))), Rk("    acyclic", (() => GR(kk, Tk))), Rk("    nestingGraph.run", (() => vR(kk))), Rk("    rank", (() => XR(sk(kk)))), Rk("    injectEdgeLabelProxies", (() => function(kk) {
        kk.edges().forEach((Rk => {
          let jk = kk.edge(Rk);
          if (jk.width && jk.height) {
            let jk = kk.node(Rk.v),
              rk = {
                rank: (kk.node(Rk.w).rank - jk.rank) / 2 + jk.rank,
                e: Rk
              };
            Vk(kk, "edge-proxy", rk, "_ep")
          }
        }))
      }(kk))), Rk("    removeEmptyRanks", (() => function(kk) {
        let Rk = kk.nodes().map((Rk => kk.node(Rk).rank)).filter((kk => void 0 !== kk)),
          jk = gk(Math.min, Rk),
          rk = [];
        kk.nodes().forEach((Rk => {
          let Yk = kk.node(Rk).rank - jk;
          rk[Yk] || (rk[Yk] = []), rk[Yk].push(Rk)
        }));
        let Yk = 0,
          Qk = kk.graph().nodeRankFactor;
        Array.from(rk).forEach(((Rk, jk) => {
          void 0 === Rk && jk % Qk !== 0 ? --Yk : void 0 !== Rk && Yk && Rk.forEach((Rk => kk.node(Rk).rank += Yk))
        }))
      }(kk))), Rk("    nestingGraph.cleanup", (() => function(kk) {
        let Rk = kk.graph();
        kk.removeNode(Rk.nestingRoot), delete Rk.nestingRoot, kk.edges().forEach((Rk => {
          kk.edge(Rk).nestingEdge && kk.removeEdge(Rk)
        }))
      }(kk))), Rk("    normalizeRanks", (() => function(kk) {
        let Rk = kk.nodes().map((Rk => {
            let jk = kk.node(Rk).rank;
            return void 0 === jk ? Number.MAX_VALUE : jk
          })),
          jk = gk(Math.min, Rk);
        kk.nodes().forEach((Rk => {
          let rk = kk.node(Rk);
          Object.hasOwn(rk, "rank") && (rk.rank -= jk)
        }))
      }(kk))), Rk("    assignRankMinMax", (() => function(kk) {
        let Rk = 0;
        kk.nodes().forEach((jk => {
          let rk = kk.node(jk);
          rk.borderTop && (rk.minRank = kk.node(rk.borderTop).rank, rk.maxRank = kk.node(rk.borderBottom).rank, Rk = Math.max(Rk, rk.maxRank))
        })), kk.graph().maxRank = Rk
      }(kk))), Rk("    removeEdgeLabelProxies", (() => function(kk) {
        kk.nodes().forEach((Rk => {
          let jk = kk.node(Rk);
          if ("edge-proxy" === jk.dummy) {
            let rk = jk;
            kk.edge(rk.e).labelRank = jk.rank, kk.removeNode(Rk)
          }
        }))
      }(kk))), Rk("    normalize.run", (() => LR(kk))), Rk("    parentDummyChains", (() => NR(kk))), Rk("    addBorderSegments", (() => iR(kk))), Rk("    order", (() => rj(kk, jk, ck))), Rk("    insertSelfEdges", (() => function(kk) {
        Pk(kk).forEach((Rk => {
          let jk = 0;
          Rk.forEach(((Rk, rk) => {
            let Yk = kk.node(Rk);
            "number" != typeof Yk.rank && (Yk.rank = 0), Yk.order = rk + jk, (Yk.selfEdges || []).forEach((Rk => {
              Vk(kk, "selfedge", {
                width: Rk.label.width,
                height: Rk.label.height,
                rank: Yk.rank,
                order: rk + ++jk,
                e: Rk.e,
                edgeLabel: Rk.label
              }, "_se"), (!Array.isArray(Rk.label.points) || 7 !== Rk.label.points.length) && (Rk.label.points = [{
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
            })), delete Yk.selfEdges
          }))
        }))
      }(kk))), Rk("    adjustCoordinateSystem", (() => function(kk) {
        var Rk;
        let jk = null == (Rk = kk.graph().rankdir) ? void 0 : Rk.toLowerCase();
        ("lr" === jk || "rl" === jk) && uR(kk)
      }(kk))), Rk("    position", (() => Cj(kk, jk.corePath))), Rk("    positionSelfEdges", (() => function(kk) {
        kk.nodes().forEach((Rk => {
          let jk = kk.node(Rk),
            rk = kk => "number" == typeof kk && isFinite(kk);
          if ("selfedge" === jk.dummy) {
            let Yk = jk,
              Qk = kk.node(Yk.e.v),
              wk = rk(null == Qk ? void 0 : Qk.x) ? Qk.x : 0,
              Tk = rk(null == Qk ? void 0 : Qk.y) ? Qk.y : 0,
              ck = rk(null == Qk ? void 0 : Qk.width) ? Qk.width : 0,
              yk = rk(null == Qk ? void 0 : Qk.height) ? Qk.height : 0,
              Uk = rk(jk.x) ? jk.x : wk,
              Ak = rk(jk.y) ? jk.y : Tk,
              Ck = ck / 2,
              Ek = yk / 2;
            Yk.edgeLabel.points = [{
              x: Uk + Ck,
              y: Ak - Ek
            }, {
              x: Uk + Ck,
              y: Ak - Ek
            }, {
              x: Uk,
              y: Ak
            }, {
              x: Uk - Ck,
              y: Ak + Ek
            }, {
              x: Uk - Ck,
              y: Ak + Ek
            }, {
              x: Uk,
              y: Ak
            }, {
              x: Uk,
              y: Ak
            }], Yk.edgeLabel.x = Uk, Yk.edgeLabel.y = Ak, kk.setEdge(Yk.e, Yk.edgeLabel), kk.removeNode(Rk)
          } else jk && Array.isArray(jk.selfEdges) && jk.selfEdges.forEach((kk => {
            if (!Array.isArray(kk.label.points) || 7 !== kk.label.points.length) {
              let Rk = rk(jk.x) ? jk.x : 0,
                Yk = rk(jk.y) ? jk.y : 0,
                Qk = (rk(jk.width) ? jk.width : 0) / 2,
                wk = (rk(jk.height) ? jk.height : 0) / 2;
              kk.label.points = [{
                x: Rk + Qk,
                y: Yk - wk
              }, {
                x: Rk + Qk,
                y: Yk - wk
              }, {
                x: Rk,
                y: Yk
              }, {
                x: Rk - Qk,
                y: Yk + wk
              }, {
                x: Rk - Qk,
                y: Yk + wk
              }, {
                x: Rk,
                y: Yk
              }, {
                x: Rk,
                y: Yk
              }]
            }
          }))
        }))
      }(kk)));
      let yk = JSON.parse(JSON.stringify(kk._nodes));
      return Rk("    removeBorderNodes", (() => function(kk) {
        kk.nodes().forEach((Rk => {
          if (kk.children(Rk).length) {
            let jk = kk.node(Rk),
              rk = kk.node(jk.borderTop),
              Yk = kk.node(jk.borderBottom),
              Qk = kk.node(jk.borderLeft[jk.borderLeft.length - 1]),
              wk = kk.node(jk.borderRight[jk.borderRight.length - 1]);
            jk.width = Math.abs(wk.x - Qk.x), jk.height = Math.abs(Yk.y - rk.y), jk.x = Qk.x + jk.width / 2, jk.y = rk.y + jk.height / 2
          }
        })), kk.nodes().forEach((Rk => {
          "border" === kk.node(Rk).dummy && kk.removeNode(Rk)
        }))
      }(kk))), Rk("    normalize.undo", (() => function(kk) {
        kk.graph().dummyChains.forEach((Rk => {
          let jk, rk = kk.node(Rk),
            Yk = rk.edgeLabel;
          for (kk.setEdge(rk.edgeObj, Yk); rk.dummy;) jk = kk.successors(Rk)[0], kk.removeNode(Rk), Yk.points.push({
            x: rk.x,
            y: rk.y
          }), "edge-label" === rk.dummy && (Yk.x = rk.x, Yk.y = rk.y, Yk.width = rk.width, Yk.height = rk.height), Rk = jk, rk = kk.node(Rk)
        }))
      }(kk))), Rk("    fixupEdgeLabelCoords", (() => function(kk) {
        kk.edges().forEach((Rk => {
          let jk = kk.edge(Rk);
          if (Object.hasOwn(jk, "x")) switch (("l" === jk.labelpos || "r" === jk.labelpos) && (jk.width -= jk.labeloffset), jk.labelpos) {
            case "l":
              jk.x -= jk.width / 2 + jk.labeloffset;
              break;
            case "r":
              jk.x += jk.width / 2 + jk.labeloffset
          }
        }))
      }(kk))), Rk("    undoCoordinateSystem", (() => sR(kk))), Rk("    translateGraph", (() => function(kk) {
        let Rk = Number.POSITIVE_INFINITY,
          jk = 0,
          rk = Number.POSITIVE_INFINITY,
          Yk = 0,
          Qk = kk.graph(),
          wk = Qk.marginx || 0,
          Tk = Qk.marginy || 0;

        function ck(kk) {
          let Qk = kk.x,
            wk = kk.y,
            Tk = kk.width,
            ck = kk.height;
          Rk = Math.min(Rk, Qk - Tk / 2), jk = Math.max(jk, Qk + Tk / 2), rk = Math.min(rk, wk - ck / 2), Yk = Math.max(Yk, wk + ck / 2)
        }
        kk.nodes().forEach((Rk => ck(kk.node(Rk)))), kk.edges().forEach((Rk => {
          let jk = kk.edge(Rk);
          Object.hasOwn(jk, "x") && ck(jk)
        })), Rk -= wk, rk -= Tk, kk.nodes().forEach((jk => {
          let Yk = kk.node(jk);
          Yk.x -= Rk, Yk.y -= rk
        })), kk.edges().forEach((jk => {
          let Yk = kk.edge(jk);
          Yk.points.forEach((kk => {
            kk.x -= Rk, kk.y -= rk
          })), Object.hasOwn(Yk, "x") && (Yk.x -= Rk), Object.hasOwn(Yk, "y") && (Yk.y -= rk)
        })), Qk.width = jk - Rk + wk, Qk.height = Yk - rk + Tk
      }(kk))), Rk("    assignNodeIntersects", (() => function(kk) {
        kk.edges().forEach((Rk => {
          if (Rk.v === Rk.w) return;
          let jk, rk, Yk = kk.edge(Rk),
            Qk = kk.node(Rk.v),
            wk = kk.node(Rk.w);
          Yk.points ? (jk = Yk.points[0], rk = Yk.points[Yk.points.length - 1]) : (Yk.points = [], jk = wk, rk = Qk), Yk.points.unshift(uk(Qk, jk)), Yk.points.push(uk(wk, rk))
        }))
      }(kk))), Rk("    reversePoints", (() => function(kk) {
        kk.edges().forEach((Rk => {
          let jk = kk.edge(Rk);
          jk.reversed && jk.points.reverse()
        }))
      }(kk))), Rk("    acyclic.undo", (() => function(kk) {
        kk.edges().forEach((Rk => {
          let jk = kk.edge(Rk);
          if (jk.reversed) {
            kk.removeEdge(Rk);
            let rk = jk.forwardName;
            delete jk.reversed, delete jk.forwardName, kk.setEdge(Rk.w, Rk.v, jk, rk)
          }
        }))
      }(kk))), {
        graph: kk,
        rawNodes: yk
      }
    }

    function Bj(kk, Rk) {
      kk.nodes().forEach((jk => {
        let rk = kk.node(jk),
          Yk = Rk.node(jk);
        rk && (rk.x = Yk.x, rk.y = Yk.y, rk.order = Yk.order, rk.rank = Yk.rank, Rk.children(jk).length && (rk.width = Yk.width, rk.height = Yk.height))
      })), kk.edges().forEach((jk => {
        let rk = kk.edge(jk),
          Yk = Rk.edge(jk);
        rk.points = Yk.points, Object.hasOwn(Yk, "x") && (rk.x = Yk.x, rk.y = Yk.y)
      })), kk.graph().width = Rk.graph().width, kk.graph().height = Rk.graph().height
    }
    var Ij = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      dj = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      lj = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      Sj = ["width", "height", "rank"],
      qj = {
        width: 0,
        height: 0
      },
      nj = ["minlen", "weight", "width", "height", "labeloffset"],
      Kj = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      aj = ["labelpos"];

    function pj(kk) {
      let Rk = new ik({
          multigraph: !0,
          compound: !0
        }),
        jk = Fj(kk.graph());
      return Rk.setGraph(Object.assign({}, dj, zj(jk, Ij), jR(jk, lj))), kk.nodes().forEach((jk => {
        let rk = zj(Fj(kk.node(jk)), Sj);
        Object.keys(qj).forEach((kk => {
          void 0 === rk[kk] && (rk[kk] = qj[kk])
        })), Rk.setNode(jk, rk);
        let Yk = kk.parent(jk);
        void 0 !== Yk && Rk.setParent(jk, Yk)
      })), kk.edges().forEach((jk => {
        let rk = Fj(kk.edge(jk));
        Rk.setEdge(jk, Object.assign({}, Kj, zj(rk, nj), jR(rk, aj)))
      })), Rk
    }

    function zj(kk, Rk) {
      return rR(jR(kk, Rk), Number)
    }

    function Fj(kk) {
      let Rk = {};
      return kk && Object.entries(kk).forEach((kk => {
        let [jk, rk] = kk;
        "string" == typeof jk && (jk = jk.toLowerCase()), Rk[jk] = rk
      })), Rk
    }

    function Hj(kk) {
      let Rk = Pk(kk),
        jk = new ik({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return kk.nodes().forEach((Rk => {
        jk.setNode(Rk, {
          label: Rk
        }), jk.setParent(Rk, "layer" + kk.node(Rk).rank)
      })), kk.edges().forEach((kk => jk.setEdge(kk.v, kk.w, {}, kk.name))), Rk.forEach(((kk, Rk) => {
        let rk = "layer" + Rk;
        jk.setNode(rk, {
          rank: "same"
        }), kk.reduce(((kk, Rk) => (jk.setEdge(kk, Rk, {
          style: "invis"
        }), Rk)))
      })), jk
    }
    var Zj = {
        time: Wk,
        notime: Ok
      },
      oj = {
        graphlib: Qk,
        version: wR,
        layout: Gj,
        debug: Hj,
        util: {
          time: Wk,
          notime: Ok
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);