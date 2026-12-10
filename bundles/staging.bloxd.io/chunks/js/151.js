/*! For license information please see b4ruis.151.a2ed671c.chunk.js.LICENSE.txt */
export const id = 151;
export const ids = [151];
export const modules = {
  8548: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      Graph: () => Nf,
      debug: () => VI,
      default: () => RI,
      graphlib: () => Lf,
      layout: () => oI,
      util: () => jI,
      version: () => Et
    });
    var bf = Object.defineProperty,
      ef = (ff, tf, If) => ((ff, tf, If) => tf in ff ? bf(ff, tf, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: If
      }) : ff[tf] = If)(ff, "symbol" != typeof tf ? tf + "" : tf, If),
      Lf = {};
    ((ff, tf) => {
      for (var If in tf) bf(ff, If, {
        get: tf[If],
        enumerable: !0
      })
    })(Lf, {
      Graph: () => Nf,
      alg: () => wf
    });
    var nf = Object.defineProperty,
      Ef = (ff, tf) => {
        for (var If in tf) nf(ff, If, {
          get: tf[If],
          enumerable: !0
        })
      },
      af = class {
        constructor(ff) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ff && (this._isDirected = !("directed" in ff) || ff.directed, this._isMultigraph = "multigraph" in ff && ff.multigraph, this._isCompound = "compound" in ff && ff.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ff) {
          return this._label = ff, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ff) {
          return this._defaultNodeLabelFn = "function" != typeof ff ? () => ff : ff, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ff => 0 === Object.keys(this._in[ff]).length))
        }
        sinks() {
          return this.nodes().filter((ff => 0 === Object.keys(this._out[ff]).length))
        }
        setNodes(ff, tf) {
          return ff.forEach((ff => {
            void 0 !== tf ? this.setNode(ff, tf) : this.setNode(ff)
          })), this
        }
        setNode(ff, tf) {
          return ff in this._nodes ? (arguments.length > 1 && (this._nodes[ff] = tf), this) : (this._nodes[ff] = arguments.length > 1 ? tf : this._defaultNodeLabelFn(ff), this._isCompound && (this._parent[ff] = "\0", this._children[ff] = {}, this._children["\0"][ff] = !0), this._in[ff] = {}, this._preds[ff] = {}, this._out[ff] = {}, this._sucs[ff] = {}, ++this._nodeCount, this)
        }
        node(ff) {
          return this._nodes[ff]
        }
        hasNode(ff) {
          return ff in this._nodes
        }
        removeNode(ff) {
          if (ff in this._nodes) {
            let tf = ff => this.removeEdge(this._edgeObjs[ff]);
            delete this._nodes[ff], this._isCompound && (this._removeFromParentsChildList(ff), delete this._parent[ff], this.children(ff).forEach((ff => {
              this.setParent(ff)
            })), delete this._children[ff]), Object.keys(this._in[ff]).forEach(tf), delete this._in[ff], delete this._preds[ff], Object.keys(this._out[ff]).forEach(tf), delete this._out[ff], delete this._sucs[ff], --this._nodeCount
          }
          return this
        }
        setParent(ff, tf) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === tf) tf = "\0";
          else {
            for (let If = tf += ""; void 0 !== If; If = this.parent(If))
              if (If === ff) throw new Error("Setting " + tf + " as parent of " + ff + " would create a cycle");
            this.setNode(tf)
          }
          return this.setNode(ff), this._removeFromParentsChildList(ff), this._parent[ff] = tf, this._children[tf][ff] = !0, this
        }
        parent(ff) {
          if (this._isCompound) {
            let tf = this._parent[ff];
            if ("\0" !== tf) return tf
          }
        }
        children() {
          let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let tf = this._children[ff];
            if (tf) return Object.keys(tf)
          } else {
            if ("\0" === ff) return this.nodes();
            if (this.hasNode(ff)) return []
          }
          return []
        }
        predecessors(ff) {
          let tf = this._preds[ff];
          if (tf) return Object.keys(tf)
        }
        successors(ff) {
          let tf = this._sucs[ff];
          if (tf) return Object.keys(tf)
        }
        neighbors(ff) {
          let tf = this.predecessors(ff);
          if (tf) {
            let If = new Set(tf),
              bf = this.successors(ff);
            if (bf)
              for (let ff of bf) If.add(ff);
            return Array.from(If.values())
          }
        }
        isLeaf(ff) {
          var tf;
          let If;
          return If = this.isDirected() ? this.successors(ff) : this.neighbors(ff), 0 === (null != (tf = null == If ? void 0 : If.length) ? tf : 0)
        }
        filterNodes(ff) {
          let tf = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          tf.setGraph(this.graph()), Object.entries(this._nodes).forEach((If => {
            let [bf, ef] = If;
            ff(bf) && tf.setNode(bf, ef)
          })), Object.values(this._edgeObjs).forEach((ff => {
            tf.hasNode(ff.v) && tf.hasNode(ff.w) && tf.setEdge(ff, this.edge(ff))
          }));
          let If = {},
            bf = ff => {
              let ef = this.parent(ff);
              return !ef || tf.hasNode(ef) ? (If[ff] = ef, ef) : ef in If ? If[ef] : bf(ef)
            };
          return this._isCompound && tf.nodes().forEach((ff => tf.setParent(ff, bf(ff)))), tf
        }
        setDefaultEdgeLabel(ff) {
          return this._defaultEdgeLabelFn = "function" != typeof ff ? () => ff : ff, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ff, tf) {
          return ff.reduce(((ff, If) => (void 0 !== tf ? this.setEdge(ff, If, tf) : this.setEdge(ff, If), If))), this
        }
        setEdge(ff, tf, If, bf) {
          let ef, Lf, nf, Ef, af = !1;
          "object" == typeof ff && null !== ff && "v" in ff ? (ef = ff.v, Lf = ff.w, nf = ff.name, 2 === arguments.length && (Ef = tf, af = !0)) : (ef = ff, Lf = tf, nf = bf, arguments.length > 2 && (Ef = If, af = !0)), ef = "" + ef, Lf = "" + Lf, void 0 !== nf && (nf = "" + nf);
          let sf = Df(this._isDirected, ef, Lf, nf);
          if (sf in this._edgeLabels) return af && (this._edgeLabels[sf] = Ef), this;
          if (void 0 !== nf && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(ef), this.setNode(Lf), this._edgeLabels[sf] = af ? Ef : this._defaultEdgeLabelFn(ef, Lf, nf);
          let zf = function(ff, tf, If, bf) {
            let ef = "" + tf,
              Lf = "" + If;
            if (!ff && ef > Lf) {
              let ff = ef;
              ef = Lf, Lf = ff
            }
            let nf = {
              v: ef,
              w: Lf
            };
            return bf && (nf.name = bf), nf
          }(this._isDirected, ef, Lf, nf);
          return ef = zf.v, Lf = zf.w, Object.freeze(zf), this._edgeObjs[sf] = zf, df(this._preds[Lf], ef), df(this._sucs[ef], Lf), this._in[Lf][sf] = zf, this._out[ef][sf] = zf, this._edgeCount++, this
        }
        edge(ff, tf, If) {
          let bf = 1 === arguments.length ? zf(this._isDirected, ff) : Df(this._isDirected, ff, tf, If);
          return this._edgeLabels[bf]
        }
        edgeAsObj(ff, tf, If) {
          let bf = 1 === arguments.length ? this.edge(ff) : this.edge(ff, tf, If);
          return "object" != typeof bf || null === bf ? {
            label: bf
          } : bf
        }
        hasEdge(ff, tf, If) {
          return (1 === arguments.length ? zf(this._isDirected, ff) : Df(this._isDirected, ff, tf, If)) in this._edgeLabels
        }
        removeEdge(ff, tf, If) {
          let bf = 1 === arguments.length ? zf(this._isDirected, ff) : Df(this._isDirected, ff, tf, If),
            ef = this._edgeObjs[bf];
          if (ef) {
            let ff = ef.v,
              tf = ef.w;
            delete this._edgeLabels[bf], delete this._edgeObjs[bf], sf(this._preds[tf], ff), sf(this._sucs[ff], tf), delete this._in[tf][bf], delete this._out[ff][bf], this._edgeCount--
          }
          return this
        }
        inEdges(ff, tf) {
          return this.isDirected() ? this.filterEdges(this._in[ff], ff, tf) : this.nodeEdges(ff, tf)
        }
        outEdges(ff, tf) {
          return this.isDirected() ? this.filterEdges(this._out[ff], ff, tf) : this.nodeEdges(ff, tf)
        }
        nodeEdges(ff, tf) {
          if (ff in this._nodes) return this.filterEdges({
            ...this._in[ff],
            ...this._out[ff]
          }, ff, tf)
        }
        _removeFromParentsChildList(ff) {
          delete this._children[this._parent[ff]][ff]
        }
        filterEdges(ff, tf, If) {
          if (!ff) return;
          let bf = Object.values(ff);
          return If ? bf.filter((ff => ff.v === tf && ff.w === If || ff.v === If && ff.w === tf)) : bf
        }
      };

    function df(ff, tf) {
      ff[tf] ? ff[tf]++ : ff[tf] = 1
    }

    function sf(ff, tf) {
      void 0 !== ff[tf] && !--ff[tf] && delete ff[tf]
    }

    function Df(ff, tf, If, bf) {
      let ef = "" + tf,
        Lf = "" + If;
      if (!ff && ef > Lf) {
        let ff = ef;
        ef = Lf, Lf = ff
      }
      return ef + "\x01" + Lf + "\x01" + (void 0 === bf ? "\0" : bf)
    }

    function zf(ff, tf) {
      return Df(ff, tf.v, tf.w, tf.name)
    }

    function uf(ff) {
      let tf = {
          options: {
            directed: ff.isDirected(),
            multigraph: ff.isMultigraph(),
            compound: ff.isCompound()
          },
          nodes: Xf(ff),
          edges: of(ff)
        },
        If = ff.graph();
      return void 0 !== If && (tf.value = structuredClone(If)), tf
    }

    function Xf(ff) {
      return ff.nodes().map((tf => {
        let If = ff.node(tf),
          bf = ff.parent(tf),
          ef = {
            v: tf
          };
        return void 0 !== If && (ef.value = If), void 0 !== bf && (ef.parent = bf), ef
      }))
    }

    function of(ff) {
      return ff.edges().map((tf => {
        let If = ff.edge(tf),
          bf = {
            v: tf.v,
            w: tf.w
          };
        return void 0 !== tf.name && (bf.name = tf.name), void 0 !== If && (bf.value = If), bf
      }))
    }

    function Cf(ff) {
      let tf = new af(ff.options);
      return void 0 !== ff.value && tf.setGraph(ff.value), ff.nodes.forEach((ff => {
        tf.setNode(ff.v, ff.value), ff.parent && tf.setParent(ff.v, ff.parent)
      })), ff.edges.forEach((ff => {
        tf.setEdge({
          v: ff.v,
          w: ff.w,
          name: ff.name
        }, ff.value)
      })), tf
    }
    Ef({}, {
      read: () => Cf,
      write: () => uf
    });
    var wf = {};
    Ef(wf, {
      CycleException: () => Af,
      bellmanFord: () => Jf,
      components: () => rf,
      dijkstra: () => kf,
      dijkstraAll: () => Kf,
      findCycles: () => Bf,
      floydWarshall: () => Yf,
      isAcyclic: () => Vf,
      postorder: () => yf,
      preorder: () => mf,
      prim: () => hf,
      shortestPaths: () => vf,
      tarjan: () => lf,
      topsort: () => Sf
    });
    var Uf = () => 1;

    function Jf(ff, tf, If, bf) {
      return function(ff, tf, If, bf) {
        let ef, Lf = {},
          nf = 0,
          Ef = ff.nodes(),
          af = function(ff) {
            let tf = Lf[ff.v],
              bf = Lf[ff.w];
            if (!tf || !bf) return;
            let nf = If(ff);
            tf.UD + nf < bf.UD && (Lf[ff.w] = {
              UD: tf.UD + nf,
              predecessor: ff.v
            }, ef = !0)
          },
          df = function() {
            Ef.forEach((function(ff) {
              bf(ff).forEach((function(tf) {
                let If = tf.v === ff ? tf.v : tf.w,
                  bf = If === tf.v ? tf.w : tf.v;
                af({
                  v: If,
                  w: bf
                })
              }))
            }))
          };
        Ef.forEach((function(ff) {
          let If = ff === tf ? 0 : Number.POSITIVE_INFINITY;
          Lf[ff] = {
            UD: If,
            predecessor: ""
          }
        }));
        let sf = Ef.length;
        for (let Df = 1; Df < sf && (ef = !1, nf++, df(), ef); Df++);
        if (nf === sf - 1 && (ef = !1, df(), ef)) throw new Error("The graph contains a negative weight cycle");
        return Lf
      }(ff, String(tf), If || Uf, bf || function(tf) {
        var If;
        return null != (If = ff.outEdges(tf)) ? If : []
      })
    }

    function rf(ff) {
      let tf, If = {},
        bf = [];

      function ef(bf) {
        var Lf, nf;
        bf in If || (If[bf] = !0, tf.push(bf), null == (Lf = ff.successors(bf)) || Lf.forEach(ef), null == (nf = ff.predecessors(bf)) || nf.forEach(ef))
      }
      return ff.nodes().forEach((function(ff) {
        tf = [], ef(ff), tf.length && bf.push(tf)
      })), bf
    }
    var Tf = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ff => ff.key))
        }
        has(ff) {
          return ff in this._keyIndices
        }
        priority(ff) {
          let tf = this._keyIndices[ff];
          if (void 0 !== tf) return this._arr[tf].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ff, tf) {
          let If = this._keyIndices,
            bf = String(ff);
          if (!(bf in If)) {
            let ff = this._arr,
              ef = ff.length;
            return If[bf] = ef, ff.push({
              key: bf,
              priority: tf
            }), this._decrease(ef), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ff = this._arr.pop();
          return delete this._keyIndices[ff.key], this._heapify(0), ff.key
        }
        decrease(ff, tf) {
          let If = this._keyIndices[ff];
          if (void 0 === If) throw new Error(`Key not found: ${ff}`);
          let bf = this._arr[If].priority;
          if (tf > bf) throw new Error(`New priority is greater than current priority. Key: ${ff} Old: ${bf} New: ${tf}`);
          this._arr[If].priority = tf, this._decrease(If)
        }
        _heapify(ff) {
          let tf = this._arr,
            If = 2 * ff,
            bf = If + 1,
            ef = ff;
          If < tf.length && (ef = tf[If].priority < tf[ef].priority ? If : ef, bf < tf.length && (ef = tf[bf].priority < tf[ef].priority ? bf : ef), ef !== ff && (this._swap(ff, ef), this._heapify(ef)))
        }
        _decrease(ff) {
          let tf, If = this._arr,
            bf = If[ff].priority;
          for (; 0 !== ff && (tf = ff >> 1, !(If[tf].priority < bf));) this._swap(ff, tf), ff = tf
        }
        _swap(ff, tf) {
          let If = this._arr,
            bf = this._keyIndices,
            ef = If[ff],
            Lf = If[tf];
          If[ff] = Lf, If[tf] = ef, bf[Lf.key] = ff, bf[ef.key] = tf
        }
      },
      Of = () => 1;

    function kf(ff, tf, If, bf) {
      return function(ff, tf, If, bf) {
        let ef, Lf, nf = {},
          Ef = new Tf,
          af = function(ff) {
            let tf = ff.v !== ef ? ff.v : ff.w,
              bf = nf[tf];
            if (!bf) return;
            let af = If(ff),
              df = Lf.UD + af;
            if (af < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ff + " Weight: " + af);
            df < bf.UD && (bf.UD = df, bf.predecessor = ef, Ef.decrease(tf, df))
          };
        for (ff.nodes().forEach((function(ff) {
            let If = ff === tf ? 0 : Number.POSITIVE_INFINITY;
            nf[ff] = {
              UD: If,
              predecessor: ""
            }, Ef.add(ff, If)
          })); Ef.size() > 0;) {
          ef = Ef.removeMin();
          let ff = nf[ef];
          if (!ff || ff.UD === Number.POSITIVE_INFINITY) break;
          Lf = ff, bf(ef).forEach(af)
        }
        return nf
      }(ff, String(tf), If || Of, bf || function(tf) {
        var If;
        return null != (If = ff.outEdges(tf)) ? If : []
      })
    }

    function Kf(ff, tf, If) {
      return ff.nodes().reduce((function(bf, ef) {
        return bf[ef] = kf(ff, ef, tf, If), bf
      }), {})
    }

    function lf(ff) {
      let tf = 0,
        If = [],
        bf = {},
        ef = [];

      function Lf(nf) {
        var Ef;
        let af = bf[nf] = {
          onStack: !0,
          lowlink: tf,
          index: tf++
        };
        if (If.push(nf), null == (Ef = ff.successors(nf)) || Ef.forEach((function(ff) {
            if (ff in bf) {
              let tf = bf[ff];
              null != tf && tf.onStack && (af.lowlink = Math.min(af.lowlink, tf.index))
            } else {
              Lf(ff);
              let tf = bf[ff];
              tf && (af.lowlink = Math.min(af.lowlink, tf.lowlink))
            }
          })), af.lowlink === af.index) {
          let ff, tf = [];
          do {
            ff = If.pop();
            let ef = bf[ff];
            ef && (ef.onStack = !1), tf.push(ff)
          } while (nf !== ff);
          ef.push(tf)
        }
      }
      return ff.nodes().forEach((function(ff) {
        ff in bf || Lf(ff)
      })), ef
    }

    function Bf(ff) {
      return lf(ff).filter((function(tf) {
        var If;
        let bf = tf[0];
        return !!bf && (tf.length > 1 || 1 === tf.length && (null != (If = ff.outEdges(bf, bf)) ? If : []).length > 0)
      }))
    }
    var Qf = () => 1;

    function Yf(ff, tf, If) {
      return function(ff, tf, If) {
        let bf = {},
          ef = ff.nodes();
        return ef.forEach((function(ff) {
          let Lf = {};
          bf[ff] = Lf, Lf[ff] = {
            UD: 0,
            predecessor: ""
          }, ef.forEach((function(tf) {
            ff !== tf && (Lf[tf] = {
              UD: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), If(ff).forEach((function(If) {
            let bf = If.v === ff ? If.w : If.v,
              ef = tf(If);
            Lf[bf] = {
              UD: ef,
              predecessor: ff
            }
          }))
        })), ef.forEach((function(ff) {
          let tf = bf[ff];
          tf && ef.forEach((function(If) {
            let Lf = bf[If];
            Lf && ef.forEach((function(If) {
              let bf = Lf[ff],
                ef = tf[If],
                nf = Lf[If];
              if (bf && ef && nf) {
                let ff = bf.UD + ef.UD;
                ff < nf.UD && (nf.UD = ff, nf.predecessor = ef.predecessor)
              }
            }))
          }))
        })), bf
      }(ff, tf || Qf, If || function(tf) {
        var If;
        return null != (If = ff.outEdges(tf)) ? If : []
      })
    }
    var Af = class extends Error {
      constructor(ff) {
        super(ff), this.name = "CycleException"
      }
    };

    function Sf(ff) {
      let tf = {},
        If = {},
        bf = [];
      if (ff.sinks().forEach((function ef(Lf) {
          var nf;
          if (Lf in If) throw new Af;
          Lf in tf || (If[Lf] = !0, tf[Lf] = !0, null == (nf = ff.predecessors(Lf)) || nf.forEach(ef), delete If[Lf], bf.push(Lf))
        })), Object.keys(tf).length !== ff.nodeCount()) throw new Af;
      return bf
    }

    function Vf(ff) {
      try {
        Sf(ff)
      } catch (tf) {
        if (tf instanceof Af) return !1;
        throw tf
      }
      return !0
    }

    function jf(ff, tf, If, bf, ef) {
      Array.isArray(tf) || (tf = [tf]);
      let Lf = tf => {
          var If;
          return null != (If = ff.isDirected() ? ff.successors(tf) : ff.neighbors(tf)) ? If : []
        },
        nf = {};
      return tf.forEach((function(tf) {
        if (!ff.hasNode(tf)) throw new Error("Graph does not have node: " + tf);
        ef = Rf(ff, tf, "post" === If, nf, Lf, bf, ef)
      })), ef
    }

    function Rf(ff, tf, If, bf, ef, Lf, nf) {
      return tf in bf || (bf[tf] = !0, If || (nf = Lf(nf, tf)), ef(tf).forEach((function(tf) {
        nf = Rf(ff, tf, If, bf, ef, Lf, nf)
      })), If && (nf = Lf(nf, tf))), nf
    }

    function Pf(ff, tf, If) {
      return jf(ff, tf, If, (function(ff, tf) {
        return ff.push(tf), ff
      }), [])
    }

    function yf(ff, tf) {
      return Pf(ff, tf, "post")
    }

    function mf(ff, tf) {
      return Pf(ff, tf, "pre")
    }

    function hf(ff, tf) {
      var If;
      let bf, ef = new af,
        Lf = {},
        nf = new Tf;

      function Ef(ff) {
        let If = ff.v === bf ? ff.w : ff.v,
          ef = nf.priority(If);
        if (void 0 !== ef) {
          let Ef = tf(ff);
          Ef < ef && (Lf[If] = bf, nf.decrease(If, Ef))
        }
      }
      if (0 === ff.nodeCount()) return ef;
      ff.nodes().forEach((function(ff) {
        nf.add(ff, Number.POSITIVE_INFINITY), ef.setNode(ff)
      }));
      let df = ff.nodes()[0];
      void 0 !== df && nf.decrease(df, 0);
      let sf = !1;
      for (; nf.size() > 0;) {
        if (bf = nf.removeMin(), bf in Lf) ef.setEdge(bf, Lf[bf]);
        else {
          if (sf) throw new Error("Input graph is not connected: " + ff);
          sf = !0
        }
        null == (If = ff.nodeEdges(bf)) || If.forEach(Ef)
      }
      return ef
    }

    function vf(ff, tf, If, bf) {
      return function(ff, tf, If, bf) {
        if (void 0 === If) return kf(ff, tf, If, bf);
        let ef = !1,
          Lf = ff.nodes();
        for (let nf = 0; nf < Lf.length; nf++) {
          let Ef = Lf[nf];
          if (void 0 === Ef) continue;
          let af = bf(Ef);
          for (let ff = 0; ff < af.length; ff++) {
            let tf = af[ff];
            if (!tf) continue;
            let bf = tf.v === Ef ? tf.v : tf.w;
            If({
              v: bf,
              w: bf === tf.v ? tf.w : tf.v
            }) < 0 && (ef = !0)
          }
          if (ef) return Jf(ff, tf, If, bf)
        }
        return kf(ff, tf, If, bf)
      }(ff, tf, If, null != bf ? bf : tf => {
        var If;
        return null != (If = ff.outEdges(tf)) ? If : []
      })
    }
    var Nf = af;

    function Gf(ff, tf, If, bf) {
      let ef = bf;
      for (; ff.hasNode(ef);) ef = tt(bf);
      return If.dummy = tf, ff.setNode(ef, If), ef
    }

    function Zf(ff) {
      let tf = new Nf({
        multigraph: ff.isMultigraph()
      }).setGraph(ff.graph());
      return ff.nodes().forEach((If => {
        ff.children(If).length || tf.setNode(If, ff.node(If))
      })), ff.edges().forEach((If => {
        tf.setEdge(If, ff.edge(If))
      })), tf
    }

    function xf(ff, tf) {
      let If, bf, ef = ff.x,
        Lf = ff.y,
        nf = tf.x - ef,
        Ef = tf.y - Lf,
        af = ff.width / 2,
        df = ff.height / 2;
      if (!nf && !Ef) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Ef) * af > Math.abs(nf) * df ? (Ef < 0 && (df = -df), If = df * nf / Ef, bf = df) : (nf < 0 && (af = -af), If = af, bf = af * Ef / nf), {
        x: ef + If,
        y: Lf + bf
      }
    }

    function Mf(ff) {
      let tf = It(pf(ff) + 1).map((() => []));
      return ff.nodes().forEach((If => {
        let bf = ff.node(If),
          ef = bf.rank;
        void 0 !== ef && (tf[ef] || (tf[ef] = []), tf[ef][bf.order] = If)
      })), tf
    }

    function Wf(ff, tf, If, bf) {
      let ef = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (ef.rank = If, ef.order = bf), Gf(ff, "border", ef, tf)
    }
    var qf = 65535;

    function gf(ff, tf) {
      if (tf.length > qf) {
        let If = function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qf,
            If = [];
          for (let bf = 0; bf < ff.length; bf += tf) {
            let ef = ff.slice(bf, bf + tf);
            If.push(ef)
          }
          return If
        }(tf);
        return ff(...If.map((tf => ff(...tf))))
      }
      return ff(...tf)
    }

    function pf(ff) {
      let tf = ff.nodes().map((tf => {
        let If = ff.node(tf).rank;
        return void 0 === If ? Number.MIN_VALUE : If
      }));
      return gf(Math.max, tf)
    }

    function Ff(ff, tf) {
      let If = Date.now();
      try {
        return tf()
      } finally {
        console.log(ff + " time: " + (Date.now() - If) + "ms")
      }
    }

    function Hf(ff, tf) {
      return tf()
    }
    var ft = 0;

    function tt(ff) {
      return ff + "" + ++ft
    }

    function It(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == tf && (tf = ff, ff = 0);
      let bf = ff => ff < tf;
      If < 0 && (bf = ff => tf < ff);
      let ef = [];
      for (let Lf = ff; bf(Lf); Lf += If) ef.push(Lf);
      return ef
    }

    function bt(ff, tf) {
      let If = {};
      for (let bf of tf) void 0 !== ff[bf] && (If[bf] = ff[bf]);
      return If
    }

    function et(ff, tf) {
      let If;
      return If = "string" == typeof tf ? ff => ff[tf] : tf, Object.entries(ff).reduce(((ff, tf) => {
        let [bf, ef] = tf;
        return ff[bf] = If(ef, bf), ff
      }), {})
    }
    var Lt = "\0";

    function nt(ff, tf, If) {
      var bf, ef, Lf, nf, Ef, af;
      if (!(ff && tf && If && "edge" === tf.dummy && "edge" === If.dummy && tf.edgeObj && If.edgeObj && ff[tf.edgeObj.v] && ff[If.edgeObj.v] && ff[tf.edgeObj.w] && ff[If.edgeObj.w])) return 0;
      let df = !0;
      tf.edgeObj.w === If.edgeObj.w && (df = !1);
      let sf = df ? null != (ef = null == (bf = ff[tf.edgeObj.v]) ? void 0 : bf.rank) ? ef : NaN : null != (nf = null == (Lf = ff[tf.edgeObj.w]) ? void 0 : Lf.rank) ? nf : NaN,
        Df = Object.entries(ff).find((ff => {
          var If, bf;
          return (null == (If = ff[1].edgeObj) ? void 0 : If.v) === tf.edgeObj.v && (null == (bf = ff[1].edgeObj) ? void 0 : bf.w) === tf.edgeObj.w && ff[1].rank === sf
        })),
        zf = Object.entries(ff).find((ff => {
          var tf, bf;
          return (null == (tf = ff[1].edgeObj) ? void 0 : tf.v) === If.edgeObj.v && (null == (bf = ff[1].edgeObj) ? void 0 : bf.w) === If.edgeObj.w && ff[1].rank === sf
        }));
      if (!Df || !zf) return 0;
      let uf = null != (Ef = Df[1].order) ? Ef : NaN,
        Xf = null != (af = zf[1].order) ? af : NaN;
      return isNaN(uf - Xf) ? 0 : uf - Xf
    }
    var Et = "3.1.1";

    function dt(ff) {
      ff._prev._next = ff._next, ff._next._prev = ff._prev, delete ff._next, delete ff._prev
    }

    function ct(ff, tf) {
      if ("_next" !== ff && "_prev" !== ff) return tf
    }
    var st = class {
        constructor() {
          ef(this, "_sentinel");
          let ff = {};
          ff._next = ff._prev = ff, this._sentinel = ff
        }
        dequeue() {
          let ff = this._sentinel,
            tf = ff._prev;
          if (tf !== ff) return dt(tf), tf
        }
        enqueue(ff) {
          let tf = this._sentinel;
          ff._prev && ff._next && dt(ff), ff._next = tf._next, tf._next._prev = ff, tf._next = ff, ff._prev = tf
        }
        toString() {
          let ff = [],
            tf = this._sentinel,
            If = tf._prev;
          for (; If !== tf;) ff.push(JSON.stringify(If, ct)), If = If._prev;
          return "[" + ff.join(", ") + "]"
        }
      },
      Dt = () => 1;

    function zt(ff, tf) {
      if (ff.nodeCount() <= 1) return [];
      let If = function(ff, tf) {
        let If = new Nf,
          bf = 0,
          ef = 0;
        ff.nodes().forEach((ff => {
          If.setNode(ff, {
            v: ff,
            in: 0,
            out: 0
          })
        })), ff.edges().forEach((ff => {
          let Lf = If.edge(ff.v, ff.w) || 0,
            nf = tf(ff),
            Ef = Lf + nf;
          If.setEdge(ff.v, ff.w, Ef);
          let af = If.node(ff.v),
            df = If.node(ff.w);
          ef = Math.max(ef, af.out += nf), bf = Math.max(bf, df.in += nf)
        }));
        let Lf = function(ff) {
            let tf = [];
            for (let If = 0; If < ff; If++) tf.push(If);
            return tf
          }(ef + bf + 3).map((() => new st)),
          nf = bf + 1;
        return If.nodes().forEach((ff => {
          Xt(Lf, nf, If.node(ff))
        })), {
          graph: If,
          buckets: Lf,
          zeroIdx: nf
        }
      }(ff, tf || Dt);
      return function(ff, tf, If) {
        var bf;
        let ef, Lf = [],
          nf = tf[tf.length - 1],
          Ef = tf[0];
        for (; ff.nodeCount();) {
          for (; ef = Ef.dequeue();) ut(ff, tf, If, ef);
          for (; ef = nf.dequeue();) ut(ff, tf, If, ef);
          if (ff.nodeCount())
            for (let nf = tf.length - 2; nf > 0; --nf)
              if (ef = null == (bf = tf[nf]) ? void 0 : bf.dequeue(), ef) {
                Lf = Lf.concat(ut(ff, tf, If, ef, !0) || []);
                break
              }
        }
        return Lf
      }(If.graph, If.buckets, If.zeroIdx).flatMap((tf => ff.outEdges(tf.v, tf.w) || []))
    }

    function ut(ff, tf, If, bf, ef) {
      let Lf = [],
        nf = ef ? Lf : void 0;
      return (ff.inEdges(bf.v) || []).forEach((bf => {
        let nf = ff.edge(bf),
          Ef = ff.node(bf.v);
        ef && Lf.push({
          v: bf.v,
          w: bf.w
        }), Ef.out -= nf, Xt(tf, If, Ef)
      })), (ff.outEdges(bf.v) || []).forEach((bf => {
        let ef = ff.edge(bf),
          Lf = bf.w,
          nf = ff.node(Lf);
        nf.in -= ef, Xt(tf, If, nf)
      })), ff.removeNode(bf.v), nf
    }

    function Xt(ff, tf, If) {
      var bf, ef, Lf;
      If.out ? If.in ? null == (Lf = ff[If.out - If.in + tf]) || Lf.enqueue(If) : null == (ef = ff[ff.length - 1]) || ef.enqueue(If) : null == (bf = ff[0]) || bf.enqueue(If)
    }

    function ot(ff, tf) {
      var If;
      ("greedy" === ff.graph().acyclicer ? zt(ff, (If = ff, ff => If.edge(ff).weight)) : function(ff, tf) {
        let If = [],
          bf = {},
          ef = {};

        function Lf(tf) {
          Object.hasOwn(ef, tf) || (ef[tf] = !0, bf[tf] = !0, ff.outEdges(tf).forEach((ff => {
            Object.hasOwn(bf, ff.w) ? If.push(ff) : Lf(ff.w)
          })), delete bf[tf])
        }

        function nf(Lf) {
          var Ef;
          Object.hasOwn(ef, Lf) || (ef[Lf] = !0, bf[Lf] = !0, null == (Ef = ff.outEdges(Lf)) || Ef.forEach((ef => {
            var Ef, af;
            Object.hasOwn(bf, ef.w) || (null == (Ef = tf.node(Lf)) ? void 0 : Ef.rank) > (null == (af = tf.node(ef.w)) ? void 0 : af.rank) && function(ff, tf, If) {
              let bf = new Set;

              function ef(tf) {
                var Lf;
                if (ff.sources().includes(tf)) return !0;
                bf.add(tf);
                for (let nf of null != (Lf = ff.inEdges(tf)) ? Lf : [])
                  if ((nf.v !== If.v || nf.w !== If.w) && !bf.has(nf.v) && ef(nf.v)) return !0;
                return !1
              }
              return ef(tf)
            }(ff, ef.w, ef) ? If.push(ef) : nf(ef.w)
          })), delete bf[Lf])
        }
        let Ef = Lf;
        return tf && "function" == typeof tf.node && (Ef = nf), ff.sources().forEach(Ef), ff.nodes().forEach(Ef), If
      }(ff, null != tf ? tf : null)).forEach((tf => {
        let If = ff.edge(tf);
        ff.removeEdge(tf), If.forwardName = tf.name, If.reversed = !0, ff.setEdge(tf.w, tf.v, If, tt("rev"))
      }))
    }

    function Ct(ff) {
      ff.graph().dummyChains = [], ff.edges().forEach((tf => function(ff, tf) {
        let If, bf, ef, Lf = tf.v,
          nf = ff.node(Lf).rank,
          Ef = tf.w,
          af = ff.node(Ef).rank,
          df = tf.name,
          sf = ff.edge(tf),
          Df = sf.labelRank;
        if (af === nf + 1) return;
        for (ff.removeEdge(tf), ef = 0, ++nf; nf < af; ++ef, ++nf) sf.points = [], bf = {
          width: 0,
          height: 0,
          edgeLabel: sf,
          edgeObj: tf,
          rank: nf
        }, If = Gf(ff, "edge", bf, "_d"), nf === Df && (bf.width = sf.width, bf.height = sf.height, bf.dummy = "edge-label", bf.labelpos = sf.labelpos), ff.setEdge(Lf, If, {
          weight: sf.weight
        }, df), 0 === ef && ff.graph().dummyChains.push(If), Lf = If;
        ff.setEdge(Lf, Ef, {
          weight: sf.weight
        }, df)
      }(ff, tf)))
    }

    function wt(ff) {
      let tf = {};
      ff.sources().forEach((function If(bf) {
        let ef = ff.node(bf);
        if (Object.hasOwn(tf, bf)) return ef.rank;
        tf[bf] = !0;
        let Lf = ff.outEdges(bf),
          nf = Lf ? Lf.map((tf => null == tf ? Number.POSITIVE_INFINITY : If(tf.w) - ff.edge(tf).minlen)) : [],
          Ef = gf(Math.min, nf);
        return Ef === Number.POSITIVE_INFINITY && (Ef = 0), ef.rank = Ef
      }))
    }

    function Ut(ff, tf) {
      return ff.node(tf.w).rank - ff.node(tf.v).rank - ff.edge(tf).minlen
    }
    var Jt = function(ff) {
      let tf = new Nf({
          directed: !1
        }),
        If = ff.nodes();
      if (0 === If.length) throw new Error("Graph must have at least one node");
      let bf, ef, Lf = If[0],
        nf = ff.nodeCount();
      for (tf.setNode(Lf, {}); rt(tf, ff) < nf && (bf = Tt(tf, ff), bf);) ef = tf.hasNode(bf.v) ? Ut(ff, bf) : -Ut(ff, bf), Ot(tf, ff, ef);
      return tf
    };

    function rt(ff, tf) {
      return ff.nodes().forEach((function If(bf) {
        let ef = tf.nodeEdges(bf);
        ef && ef.forEach((ef => {
          let Lf = ef.v,
            nf = bf === Lf ? ef.w : Lf;
          !ff.hasNode(nf) && !Ut(tf, ef) && (ff.setNode(nf, {}), ff.setEdge(bf, nf, {}), If(nf))
        }))
      })), ff.nodeCount()
    }

    function Tt(ff, tf) {
      return tf.edges().reduce(((If, bf) => {
        let ef = Number.POSITIVE_INFINITY;
        return ff.hasNode(bf.v) !== ff.hasNode(bf.w) && (ef = Ut(tf, bf)), ef < If[0] ? [ef, bf] : If
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Ot(ff, tf, If) {
      ff.nodes().forEach((ff => tf.node(ff).rank += If))
    }
    var {
      preorder: kt,
      postorder: Kt
    } = wf, lt = Bt;

    function Bt(ff) {
      ff = function(ff) {
        let tf = (new Nf).setGraph(ff.graph());
        return ff.nodes().forEach((If => tf.setNode(If, ff.node(If)))), ff.edges().forEach((If => {
          let bf = tf.edge(If.v, If.w) || {
              weight: 0,
              minlen: 1
            },
            ef = ff.edge(If);
          tf.setEdge(If.v, If.w, {
            weight: bf.weight + ef.weight,
            minlen: Math.max(bf.minlen, ef.minlen)
          })
        })), tf
      }(ff), wt(ff);
      let tf, If, bf = Jt(ff);
      for (At(bf), Qt(bf, ff); tf = Vt(bf);) If = jt(bf, ff, tf), Rt(bf, ff, tf, If)
    }

    function Qt(ff, tf) {
      let If = Kt(ff, ff.nodes());
      If = If.slice(0, If.length - 1), If.forEach((If => function(ff, tf, If) {
        let bf = ff.node(If).parent,
          ef = ff.edge(If, bf);
        ef.cutvalue = Yt(ff, tf, If)
      }(ff, tf, If)))
    }

    function Yt(ff, tf, If) {
      let bf = ff.node(If).parent,
        ef = !0,
        Lf = tf.edge(If, bf),
        nf = 0;
      Lf || (ef = !1, Lf = tf.edge(bf, If)), nf = Lf.weight;
      let Ef = tf.nodeEdges(If);
      return Ef && Ef.forEach((Lf => {
        let Ef = Lf.v === If,
          af = Ef ? Lf.w : Lf.v;
        if (af !== bf) {
          let bf = Ef === ef,
            df = tf.edge(Lf).weight;
          if (nf += bf ? df : -df, function(ff, tf, If) {
              return ff.hasEdge(tf, If)
            }(ff, If, af)) {
            let tf = ff.edge(If, af).cutvalue;
            nf += bf ? -tf : tf
          }
        }
      })), nf
    }

    function At(ff, tf) {
      arguments.length < 2 && (tf = ff.nodes()[0]), St(ff, {}, 1, tf)
    }

    function St(ff, tf, If, bf, ef) {
      let Lf = If,
        nf = ff.node(bf);
      tf[bf] = !0;
      let Ef = ff.neighbors(bf);
      return Ef && Ef.forEach((ef => {
        Object.hasOwn(tf, ef) || (If = St(ff, tf, If, ef, bf))
      })), nf.low = Lf, nf.lim = If++, ef ? nf.parent = ef : delete nf.parent, If
    }

    function Vt(ff) {
      return ff.edges().find((tf => ff.edge(tf).cutvalue < 0))
    }

    function jt(ff, tf, If) {
      let bf = If.v,
        ef = If.w;
      tf.hasEdge(bf, ef) || (bf = If.w, ef = If.v);
      let Lf = ff.node(bf),
        nf = ff.node(ef),
        Ef = Lf,
        af = !1;
      return Lf.lim > nf.lim && (Ef = nf, af = !0), tf.edges().filter((tf => af === Pt(ff, ff.node(tf.v), Ef) && af !== Pt(ff, ff.node(tf.w), Ef))).reduce(((ff, If) => Ut(tf, If) < Ut(tf, ff) ? If : ff))
    }

    function Rt(ff, tf, If, bf) {
      let ef = If.v,
        Lf = If.w;
      ff.removeEdge(ef, Lf), ff.setEdge(bf.v, bf.w, {}), At(ff), Qt(ff, tf),
        function(ff, tf) {
          let If = ff.nodes().find((tf => !ff.node(tf).parent));
          if (!If) return;
          let bf = kt(ff, [If]);
          bf = bf.slice(1), bf.forEach((If => {
            let bf = ff.node(If).parent,
              ef = tf.edge(If, bf),
              Lf = !1;
            ef || (ef = tf.edge(bf, If), Lf = !0), tf.node(If).rank = tf.node(bf).rank + (Lf ? ef.minlen : -ef.minlen)
          }))
        }(ff, tf)
    }

    function Pt(ff, tf, If) {
      return If.low <= tf.lim && tf.lim <= If.lim
    }
    Bt.initLowLimValues = At, Bt.initCutValues = Qt, Bt.calcCutValue = Yt, Bt.leaveEdge = Vt, Bt.enterEdge = jt, Bt.exchangeEdges = Rt;
    var yt = function(ff) {
      let tf = ff.graph().ranker;
      if ("function" == typeof tf) return tf(ff);
      switch (tf) {
        case "network-simplex":
        default:
          ht(ff);
          break;
        case "tight-tree":
          ! function(ff) {
            wt(ff), Jt(ff)
          }(ff);
          break;
        case "longest-path":
          mt(ff);
        case "none":
      }
    };
    var mt = wt;

    function ht(ff) {
      lt(ff)
    }
    var vt = function(ff) {
      let tf = function(ff) {
          let tf = {},
            If = 0;

          function bf(ef) {
            let Lf = If;
            ff.children(ef).forEach(bf), tf[ef] = {
              low: Lf,
              lim: If++
            }
          }
          return ff.children(Lt).forEach(bf), tf
        }(ff),
        If = ff.graph();
      if (!Array.isArray(If.dummyChains)) return;
      If.dummyChains.forEach((If => {
        let bf = ff.node(If),
          ef = bf.edgeObj,
          Lf = function(ff, tf, If, bf) {
            let ef, Lf = [],
              nf = [],
              Ef = Math.min(tf[If].low, tf[bf].low),
              af = Math.max(tf[If].lim, tf[bf].lim);
            ef = If;
            do {
              ef = ff.parent(ef), Lf.push(ef)
            } while (ef && (tf[ef].low > Ef || af > tf[ef].lim));
            let df = ef,
              sf = bf;
            for (;
              (sf = ff.parent(sf)) !== df;) nf.push(sf);
            return {
              path: Lf.concat(nf.reverse()),
              lca: df
            }
          }(ff, tf, ef.v, ef.w),
          nf = Lf.path,
          Ef = Lf.lca,
          af = 0,
          df = nf[af],
          sf = !0;
        for (; If !== ef.w;) {
          if (bf = ff.node(If), sf) {
            for (;
              (df = nf[af]) !== Ef && ff.node(df).maxRank < bf.rank;) af++;
            df === Ef && (sf = !1)
          }
          if (!sf) {
            for (; af < nf.length - 1 && ff.node(nf[af + 1]).minRank <= bf.rank;) af++;
            df = nf[af]
          }
          void 0 !== df && ff.setParent(If, df), If = ff.successors(If)[0]
        }
      }))
    };

    function Nt(ff) {
      let tf = Gf(ff, "root", {}, "_root"),
        If = function(ff) {
          let tf = {};

          function If(bf, ef) {
            let Lf = ff.children(bf);
            Lf && Lf.length && Lf.forEach((ff => If(ff, ef + 1))), tf[bf] = ef
          }
          return ff.children(Lt).forEach((ff => If(ff, 1))), tf
        }(ff),
        bf = Object.values(If),
        ef = gf(Math.max, bf) - 1,
        Lf = 2 * ef + 1;
      ff.graph().nestingRoot = tf, ff.edges().forEach((tf => ff.edge(tf).minlen *= Lf));
      let nf = function(ff) {
        return ff.edges().reduce(((tf, If) => tf + ff.edge(If).weight), 0)
      }(ff) + 1;
      ff.children(Lt).forEach((bf => {
        Gt(ff, tf, Lf, nf, ef, If, bf)
      })), ff.graph().nodeRankFactor = Lf
    }

    function Gt(ff, tf, If, bf, ef, Lf, nf) {
      var Ef;
      let af = ff.children(nf);
      if (!af.length) return void(nf !== tf && ff.setEdge(tf, nf, {
        weight: 0,
        minlen: If
      }));
      let df = Wf(ff, "_bt"),
        sf = Wf(ff, "_bb"),
        Df = ff.node(nf);
      ff.setParent(df, nf), Df.borderTop = df, ff.setParent(sf, nf), Df.borderBottom = sf, af.forEach((Ef => {
        var af;
        Gt(ff, tf, If, bf, ef, Lf, Ef);
        let Df = ff.node(Ef),
          zf = Df.borderTop ? Df.borderTop : Ef,
          uf = Df.borderBottom ? Df.borderBottom : Ef,
          Xf = Df.borderTop ? bf : 2 * bf,
          of = zf !== uf ? 1 : ef - (null != (af = Lf[nf]) ? af : 0) + 1;
        ff.setEdge(df, zf, {
          weight: Xf,
          minlen: of,
          nestingEdge: !0
        }), ff.setEdge(uf, sf, {
          weight: Xf,
          minlen: of,
          nestingEdge: !0
        })
      })), ff.parent(nf) || ff.setEdge(tf, df, {
        weight: 0,
        minlen: ef + (null != (Ef = Lf[nf]) ? Ef : 0)
      })
    }
    var Zt = function(ff) {
      ff.children(Lt).forEach((function tf(If) {
        let bf = ff.children(If),
          ef = ff.node(If);
        if (bf.length && bf.forEach(tf), ef && Object.hasOwn(ef, "minRank")) {
          ef.borderLeft = [], ef.borderRight = [];
          for (let tf = ef.minRank, bf = ef.maxRank + 1; tf < bf; ++tf) xt(ff, "borderLeft", "_bl", If, ef, tf), xt(ff, "borderRight", "_br", If, ef, tf)
        }
      }))
    };

    function xt(ff, tf, If, bf, ef, Lf) {
      let nf = {
          width: 0,
          height: 0,
          rank: Lf,
          borderType: tf
        },
        Ef = ef[tf][Lf - 1],
        af = Gf(ff, "border", nf, If);
      ef[tf][Lf] = af, ff.setParent(af, bf), Ef && ff.setEdge(Ef, af, {
        weight: 1
      })
    }

    function it(ff) {
      var tf;
      let If = null == (tf = ff.graph().rankdir) ? void 0 : tf.toLowerCase();
      ("bt" === If || "rl" === If) && function(ff) {
        ff.nodes().forEach((tf => qt(ff.node(tf)))), ff.edges().forEach((tf => {
          var If;
          let bf = ff.edge(tf);
          null == (If = bf.points) || If.forEach(qt), Object.hasOwn(bf, "y") && qt(bf)
        }))
      }(ff), ("lr" === If || "rl" === If) && (function(ff) {
        ff.nodes().forEach((tf => gt(ff.node(tf)))), ff.edges().forEach((tf => {
          var If;
          let bf = ff.edge(tf);
          null == (If = bf.points) || If.forEach(gt), Object.hasOwn(bf, "x") && gt(bf)
        }))
      }(ff), Mt(ff))
    }

    function Mt(ff) {
      ff.nodes().forEach((tf => Wt(ff.node(tf)))), ff.edges().forEach((tf => Wt(ff.edge(tf))))
    }

    function Wt(ff) {
      let tf = ff.width;
      ff.width = ff.height, ff.height = tf
    }

    function qt(ff) {
      ff.y = -ff.y
    }

    function gt(ff) {
      let tf = ff.x;
      ff.x = ff.y, ff.y = tf
    }

    function pt(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        If = {},
        bf = ff.nodes().filter((tf => !ff.children(tf).length)),
        ef = bf.map((tf => ff.node(tf).rank)),
        Lf = It(gf(Math.max, ef) + 1).map((() => []));
      return bf.sort(((tf, If) => ff.node(tf).rank - ff.node(If).rank)).forEach((function bf(ef) {
        if (If[ef]) return;
        If[ef] = !0;
        let nf = ff.node(ef);
        Lf[nf.rank].push(ef);
        let Ef = ff.successors(ef);
        Ef && [...Ef].sort(((If, bf) => function(If, bf) {
          let ef = ff.node(If),
            Lf = ff.node(bf);
          return nt(tf, ef, Lf)
        }(If, bf))).forEach(bf)
      })), Lf
    }

    function Ft(ff, tf) {
      let If = 0;
      for (let bf = 1; bf < tf.length; ++bf) If += Ht(ff, tf[bf - 1], tf[bf]);
      return If
    }

    function Ht(ff, tf, If) {
      let bf = function(ff, tf) {
          return ff.reduce(((ff, If, bf) => (ff[If] = tf[bf], ff)), {})
        }(If, If.map(((ff, tf) => tf))),
        ef = tf.flatMap((tf => {
          let If = ff.outEdges(tf);
          return If ? If.map((tf => ({
            pos: bf[tf.w],
            weight: ff.edge(tf).weight
          }))).sort(((ff, tf) => ff.pos - tf.pos)) : []
        })),
        Lf = 1;
      for (; Lf < If.length;) Lf <<= 1;
      let nf = 2 * Lf - 1;
      Lf -= 1;
      let Ef = new Array(nf).fill(0),
        af = 0;
      return ef.forEach((ff => {
        let tf = ff.pos + Lf;
        Ef[tf] += ff.weight;
        let If = 0;
        for (; tf > 0;) tf % 2 && (If += Ef[tf + 1]), tf = tf - 1 >> 1, Ef[tf] += ff.weight;
        af += ff.weight * If
      })), af
    }

    function fI(ff, tf) {
      let If = {};
      return ff.forEach(((ff, tf) => {
          let bf = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ff.v],
            i: tf
          };
          void 0 !== ff.barycenter && (bf.barycenter = ff.barycenter, bf.weight = ff.weight), If[ff.v] = bf
        })), tf.edges().forEach((ff => {
          let tf = If[ff.v],
            bf = If[ff.w];
          void 0 !== tf && void 0 !== bf && (bf.indegree++, tf.out.push(bf))
        })),
        function(ff) {
          let tf = [];

          function If(ff) {
            return tf => {
              tf.merged || (void 0 === tf.barycenter || void 0 === ff.barycenter || tf.barycenter >= ff.barycenter) && function(ff, tf) {
                let If = 0,
                  bf = 0;
                ff.weight && (If += ff.barycenter * ff.weight, bf += ff.weight), tf.weight && (If += tf.barycenter * tf.weight, bf += tf.weight), ff.vs = tf.vs.concat(ff.vs), ff.barycenter = If / bf, ff.weight = bf, ff.i = Math.min(tf.i, ff.i), tf.merged = !0
              }(ff, tf)
            }
          }

          function bf(tf) {
            return If => {
              If.in.push(tf), 0 === --If.indegree && ff.push(If)
            }
          }
          for (; ff.length;) {
            let ef = ff.pop();
            tf.push(ef), ef.in.reverse().forEach(If(ef)), ef.out.forEach(bf(ef))
          }
          return tf.filter((ff => !ff.merged)).map((ff => bt(ff, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(If).filter((ff => !ff.indegree)))
    }

    function tI(ff, tf, If, bf, ef) {
      let Lf = {},
        nf = null,
        Ef = null,
        af = ef;
      "boolean" == typeof tf ? (af = tf, Lf = {}) : tf && (Lf = tf, nf = null != If ? If : null, Ef = null != bf ? bf : null);
      let df = function(ff, tf) {
          let If = {
            lhs: [],
            rhs: []
          };
          return ff.forEach((ff => {
            tf(ff) ? If.lhs.push(ff) : If.rhs.push(ff)
          })), If
        }(ff, (ff => Object.hasOwn(ff, "barycenter"))),
        sf = df.lhs,
        Df = df.rhs.sort(((ff, tf) => tf.i - ff.i)),
        zf = [],
        uf = 0,
        Xf = 0,
        of = 0;
      sf.sort(function(ff, tf, If) {
        return (bf, ef) => {
          if (bf.barycenter < ef.barycenter) return -1;
          if (bf.barycenter > ef.barycenter) return 1;
          if (ff && ("string" == typeof bf.vs[0] || "string" == typeof ef.vs[0])) {
            let If = ff.node(bf.vs[0]),
              Lf = ff.node(ef.vs[0]),
              nf = nt(tf, If, Lf);
            if (0 !== nf) return nf
          }
          return If ? ef.i - bf.i : bf.i - ef.i
        }
      }(Ef, nf, !!af));
      for (let [wf, Uf] of Object.entries(Lf)) {
        let ff = sf.findIndex((ff => ff.vs[0] === wf));
        sf.splice(ff + 1, 0, Uf)
      }
      of = II(zf, Df, of), sf.forEach((ff => {
        of += ff.vs.length, zf.push(ff.vs), uf += ff.barycenter * ff.weight, Xf += ff.weight, of = II(zf, Df, of)
      }));
      let Cf = {
        vs: zf.flat(1)
      };
      return Xf && (Cf.barycenter = uf / Xf, Cf.weight = Xf), Cf
    }

    function II(ff, tf, If) {
      let bf;
      for (; tf.length && (bf = tf[tf.length - 1]).i <= If;) tf.pop(), ff.push(bf.vs), If++;
      return If
    }

    function bI(ff, tf, If, bf, ef) {
      var Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of;
      let Cf = null,
        wf = ef;
      "boolean" == typeof bf ? (wf = bf, Cf = null) : void 0 !== bf && (Cf = bf);
      let Uf = ff.children(tf),
        Jf = ff.node(tf),
        rf = Jf ? Jf.borderLeft : void 0,
        Tf = Jf ? Jf.borderRight : void 0,
        Of = {};
      rf && (Uf = Uf.filter((ff => ff !== rf && ff !== Tf)));
      let kf = function(ff) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((tf => {
          let If = ff.inEdges(tf);
          if (!If || !If.length) return {
            v: tf
          };
          {
            let bf = If.reduce(((tf, If) => {
              let bf = ff.edge(If),
                ef = ff.node(If.v);
              return {
                sum: tf.sum + bf.weight * ef.order,
                weight: tf.weight + bf.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: tf,
              barycenter: bf.sum / bf.weight,
              weight: bf.weight
            }
          }
        }))
      }(ff, Uf);
      kf.forEach((tf => {
        if (ff.children(tf.v).length) {
          let {
            result: bf
          } = bI(ff, tf.v, If, Cf, wf);
          Of[tf.v] = bf, Object.hasOwn(bf, "barycenter") && function(ff, tf) {
            void 0 !== ff.barycenter ? (ff.barycenter = (ff.barycenter * ff.weight + tf.barycenter * tf.weight) / (ff.weight + tf.weight), ff.weight += tf.weight) : (ff.barycenter = tf.barycenter, ff.weight = tf.weight)
          }(tf, bf)
        }
      }));
      let Kf = fI(kf, If);
      ! function(ff, tf) {
        ff.forEach((ff => {
          ff.vs = ff.vs.flatMap((ff => tf[ff] ? tf[ff].vs : ff))
        }))
      }(Kf, Of);
      let lf = {},
        Bf = !1;
      for (let Yf = 0; Yf < Kf.length; Yf++)
        for (let tf = Yf + 1; tf < Kf.length; tf++)
          if (Kf[Yf] && Kf[tf] && null != (Lf = Kf[Yf]) && Lf.barycenter && null != (nf = Kf[tf]) && nf.barycenter && (null == (Ef = Kf[Yf]) ? void 0 : Ef.barycenter) === Kf[tf].barycenter) {
            let If = null != (df = null == (af = Kf[Yf]) ? void 0 : af.vs[0]) ? df : "",
              bf = null != (Df = null == (sf = Kf[tf]) ? void 0 : sf.vs[0]) ? Df : "",
              ef = ff.node(If),
              Lf = ff.node(bf);
            if ("edge" === ef.dummy && "edge" === Lf.dummy && (null == (zf = ef.edgeObj) ? void 0 : zf.v) === (null == (uf = Lf.edgeObj) ? void 0 : uf.v) && (null == (Xf = ef.edgeObj) ? void 0 : Xf.w) === (null == (of = Lf.edgeObj) ? void 0 : of.w)) {
              if (ef.edgeLabel.reversed) {
                lf[bf] = Kf[Yf], Kf.splice(Yf, 1), Yf--;
                break
              }
              lf[If] = Kf[tf], Kf.splice(tf, 1), tf--
            } else Bf = !0
          } let Qf = tI(Kf, lf, Cf, ff, wf);
      if (rf && Tf) {
        Qf.vs = [rf, Qf.vs, Tf].flat(1);
        let tf = ff.predecessors(rf);
        if (tf && tf.length) {
          let If = ff.node(tf[0]),
            bf = ff.predecessors(Tf),
            ef = ff.node(bf[0]);
          Object.hasOwn(Qf, "barycenter") || (Qf.barycenter = 0, Qf.weight = 0), Qf.barycenter = (Qf.barycenter * Qf.weight + If.order + ef.order) / (Qf.weight + 2), Qf.weight += 2
        }
      }
      return Object.defineProperty(Qf, "result", {
        value: Qf,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(Qf, "usedBias", {
        value: Bf,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Qf
    }

    function eI(ff, tf, If, bf) {
      bf || (bf = ff.nodes());
      let ef = function(ff) {
          let tf;
          for (; ff.hasNode(tf = tt("_root")););
          return tf
        }(ff),
        Lf = new Nf({
          compound: !0
        }).setGraph({
          root: ef
        }).setDefaultNodeLabel((tf => ff.node(tf)));
      return bf.forEach((bf => {
        let nf = ff.node(bf),
          Ef = ff.parent(bf);
        if (nf.rank === tf || nf.minRank <= tf && tf <= nf.maxRank) {
          Lf.setNode(bf), Lf.setParent(bf, Ef || ef);
          let af = ff[If](bf);
          af && af.forEach((tf => {
            let If = tf.v === bf ? tf.w : tf.v,
              ef = Lf.edge(If, bf),
              nf = void 0 !== ef ? ef.weight : 0;
            Lf.setEdge(If, bf, {
              weight: ff.edge(tf).weight + nf
            })
          })), Object.hasOwn(nf, "minRank") && Lf.setNode(bf, {
            borderLeft: nf.borderLeft[tf],
            borderRight: nf.borderRight[tf]
          })
        }
      })), Lf
    }

    function LI(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof tf.customOrder) return void tf.customOrder(ff, LI);
      let bf = pf(ff),
        ef = nI(ff, It(1, bf + 1), "inEdges"),
        Lf = nI(ff, It(bf - 1, -1, -1), "outEdges"),
        nf = pt(ff, If);
      if (aI(ff, nf), tf.disableOptimalOrderHeuristic) return;
      let Ef, af = Number.POSITIVE_INFINITY,
        df = tf.constraints || [];
      for (let sf = 0, Df = 0; Df < 4; ++sf, ++Df) {
        EI(sf % 2 ? ef : Lf, sf % 4 >= 2, df, If), nf = Mf(ff);
        let tf = Ft(ff, nf);
        tf < af ? (Df = 0, Ef = Object.assign({}, nf), af = tf) : tf === af && (Ef = structuredClone(nf))
      }
      aI(ff, Ef)
    }

    function nI(ff, tf, If) {
      let bf = new Map,
        ef = (ff, tf) => {
          bf.has(ff) || bf.set(ff, []), bf.get(ff).push(tf)
        };
      for (let Lf of ff.nodes()) {
        let tf = ff.node(Lf);
        if ("number" == typeof tf.rank && ef(tf.rank, Lf), "number" == typeof tf.minRank && "number" == typeof tf.maxRank)
          for (let ff = tf.minRank; ff <= tf.maxRank; ff++) ff !== tf.rank && ef(ff, Lf)
      }
      return tf.map((function(tf) {
        return eI(ff, tf, If, bf.get(tf) || [])
      }))
    }

    function EI(ff, tf, If, bf) {
      let ef = !0,
        Lf = new Nf;
      ff.forEach((function(ff) {
        If.forEach((ff => Lf.setEdge(ff.left, ff.right)));
        let nf = ff.graph().root,
          {
            result: Ef,
            usedBias: af
          } = bI(ff, nf, Lf, bf, ef);
        tf && af && (ef = !ef), Ef.vs.forEach(((tf, If) => ff.node(tf).order = If)),
          function(ff, tf, If) {
            let bf, ef = {};
            If.forEach((If => {
              let Lf, nf, Ef = ff.parent(If);
              for (; Ef;) {
                if (Lf = ff.parent(Ef), Lf ? (nf = ef[Lf], ef[Lf] = Ef) : (nf = bf, bf = Ef), nf && nf !== Ef) return void tf.setEdge(nf, Ef);
                Ef = Lf
              }
            }))
          }(ff, Lf, Ef.vs)
      }))
    }

    function aI(ff, tf) {
      Object.values(tf).forEach((tf => tf.forEach(((tf, If) => ff.node(tf).order = If))))
    }

    function dI(ff, tf, If) {
      if (tf > If) {
        let ff = tf;
        tf = If, If = ff
      }
      let bf = ff[tf];
      bf || (ff[tf] = bf = {}), bf[If] = !0
    }

    function cI(ff, tf, If) {
      if (tf > If) {
        let ff = tf;
        tf = If, If = ff
      }
      let bf = ff[tf];
      return void 0 !== bf && Object.hasOwn(bf, If)
    }

    function sI(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Lf = {},
        nf = function(ff, tf, If, bf) {
          let ef = new Nf,
            Lf = ff.graph(),
            nf = function(ff, tf, If) {
              return (bf, ef, Lf) => {
                let nf, Ef = bf.node(ef),
                  af = bf.node(Lf),
                  df = 0;
                if (df += Ef.width / 2, Object.hasOwn(Ef, "labelpos")) switch (Ef.labelpos.toLowerCase()) {
                  case "l":
                    nf = -Ef.width / 2;
                    break;
                  case "r":
                    nf = Ef.width / 2
                }
                if (nf && (df += If ? nf : -nf), nf = void 0, df += (Ef.dummy ? tf : ff) / 2, df += (af.dummy ? tf : ff) / 2, df += af.width / 2, Object.hasOwn(af, "labelpos")) switch (af.labelpos.toLowerCase()) {
                  case "l":
                    nf = af.width / 2;
                    break;
                  case "r":
                    nf = -af.width / 2
                }
                return nf && (df += If ? nf : -nf), df
              }
            }(Lf.nodesep, Lf.edgesep, bf);
          return tf.forEach((tf => {
            let bf;
            tf.forEach((tf => {
              let Lf = If[tf];
              if (void 0 !== Lf) {
                if (ef.setNode(Lf), void 0 !== bf) {
                  let Ef = If[bf];
                  if (void 0 !== Ef) {
                    let If = ef.edge(Ef, Lf);
                    ef.setEdge(Ef, Lf, Math.max(nf(ff, tf, bf), If || 0))
                  }
                }
                bf = tf
              }
            }))
          })), ef
        }(ff, tf, If, ef),
        Ef = ef ? "borderLeft" : "borderRight";

      function af(ff, tf) {
        let If = nf.nodes().slice(),
          bf = {},
          ef = If.pop();
        for (; ef;) {
          if (bf[ef]) ff(ef);
          else {
            bf[ef] = !0, If.push(ef);
            for (let ff of tf(ef)) If.push(ff)
          }
          ef = If.pop()
        }
      }
      return af((function(ff) {
        let tf = nf.inEdges(ff);
        Lf[ff] = tf ? tf.reduce(((ff, tf) => {
          var If;
          let bf = null != (If = Lf[tf.v]) ? If : 0,
            ef = nf.edge(tf);
          return Math.max(ff, bf + (void 0 !== ef ? ef : 0))
        }), 0) : 0
      }), (function(ff) {
        return nf.predecessors(ff) || []
      })), af((function(tf) {
        let If = nf.outEdges(tf),
          bf = Number.POSITIVE_INFINITY;
        If && (bf = If.reduce(((ff, tf) => {
          let If = Lf[tf.w],
            bf = nf.edge(tf);
          return Math.min(ff, (void 0 !== If ? If : 0) - (void 0 !== bf ? bf : 0))
        }), Number.POSITIVE_INFINITY));
        let ef = ff.node(tf);
        bf !== Number.POSITIVE_INFINITY && ef.borderType !== Ef && (Lf[tf] = Math.max(void 0 !== Lf[tf] ? Lf[tf] : 0, bf))
      }), (function(ff) {
        return nf.successors(ff) || []
      })), Object.keys(bf).forEach((ff => {
        var tf;
        let bf = If[ff];
        void 0 !== bf && (Lf[ff] = null != (tf = Lf[bf]) ? tf : 0)
      })), Lf
    }

    function DI(ff, tf) {
      let If, bf = Mf(ff),
        ef = Object.assign(function(ff, tf) {
          let If = {};
          return tf.length && tf.reduce((function(tf, bf) {
            let ef = 0,
              Lf = 0,
              nf = tf.length,
              Ef = bf[bf.length - 1];
            return bf.forEach(((tf, af) => {
              let df = function(ff, tf) {
                  if (ff.node(tf).dummy) {
                    let If = ff.predecessors(tf);
                    if (If) return If.find((tf => ff.node(tf).dummy))
                  }
                }(ff, tf),
                sf = df ? ff.node(df).order : nf;
              (df || tf === Ef) && (bf.slice(Lf, af + 1).forEach((tf => {
                let bf = ff.predecessors(tf);
                bf && bf.forEach((bf => {
                  let Lf = ff.node(bf),
                    nf = Lf.order;
                  (nf < ef || sf < nf) && (!Lf.dummy || !ff.node(tf).dummy) && dI(If, bf, tf)
                }))
              })), Lf = af + 1, ef = sf)
            })), bf
          })), If
        }(ff, bf), function(ff, tf) {
          let If = {};

          function bf(tf, bf, ef, Lf, nf) {
            It(bf, ef).forEach((bf => {
              let ef = tf[bf];
              if (void 0 !== ef && ff.node(ef).dummy) {
                let tf = ff.predecessors(ef);
                tf && tf.forEach((tf => {
                  if (void 0 === tf) return;
                  let bf = ff.node(tf);
                  bf.dummy && (bf.order < Lf || bf.order > nf) && dI(If, tf, ef)
                }))
              }
            }))
          }
          return tf.length && tf.reduce((function(tf, If) {
            let ef = -1,
              Lf = -1,
              nf = 0;
            return If.forEach(((Ef, af) => {
              if ("border" === ff.node(Ef).dummy) {
                let tf = ff.predecessors(Ef);
                if (tf && tf.length) {
                  let Ef = tf[0];
                  if (void 0 === Ef) return;
                  Lf = ff.node(Ef).order, bf(If, nf, af, ef, Lf), nf = af, ef = Lf
                }
              }
              bf(If, nf, If.length, Lf, tf.length)
            })), If
          })), If
        }(ff, bf)),
        Lf = {};
      ["u", "d"].forEach((nf => {
        If = "u" === nf ? bf : Object.values(bf).reverse(), ["l", "r"].forEach((bf => {
          "r" === bf && (If = If.map((ff => Object.values(ff).reverse())));
          let Ef = function(ff, tf, If, bf, ef) {
              let Lf = {},
                nf = {},
                Ef = {};
              return tf.forEach((ff => {
                ff.forEach(((ff, tf) => {
                  Lf[ff] = ff, nf[ff] = ff, Ef[ff] = tf
                }))
              })), tf.forEach((tf => {
                let af = -1,
                  df = -1,
                  sf = !1,
                  Df = tf,
                  zf = tf.findIndex((tf => (null == ef ? void 0 : ef.includes(tf)) || zI(tf, ff, ef)));
                zf > 0 && (Df = [tf[zf], ...tf.slice(0, zf), ...tf.slice(zf + 1)], sf = !0), Df.forEach((tf => {
                  var Df;
                  let zf = bf(tf);
                  if (zf && zf.length) {
                    null != ef && ef.includes(tf) && (zf = zf.filter((tf => zI(tf, ff, ef))));
                    let bf = zf.sort(((ff, tf) => {
                        let If = Ef[ff],
                          bf = Ef[tf];
                        return (void 0 !== If ? If : 0) - (void 0 !== bf ? bf : 0)
                      })),
                      uf = (bf.length - 1) / 2;
                    for (let ff = Math.floor(uf), ef = Math.ceil(uf); ff <= ef; ++ff) {
                      let ef = bf[ff];
                      if (void 0 === ef) continue;
                      let zf = Ef[ef];
                      if (void 0 !== zf && nf[tf] === tf && af < zf && Ef[ef] !== df && !cI(If, tf, ef)) {
                        let ff = Lf[ef];
                        void 0 !== ff && (nf[ef] = tf, nf[tf] = Lf[tf] = ff, af = zf, sf && (af = -1, df = null != (Df = Ef[ef]) ? Df : -1, sf = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Lf,
                align: nf
              }
            }(ff, If, ef, (tf => ("u" === nf ? ff.predecessors(tf) : ff.successors(tf)) || []), tf),
            af = sI(ff, If, Ef.root, Ef.align, "r" === bf);
          "r" === bf && (af = et(af, (ff => -ff))), Lf[nf + bf] = af
        }))
      }));
      let nf = function(ff, tf) {
        return Object.values(tf).reduce(((tf, If) => {
          let bf = Number.NEGATIVE_INFINITY,
            ef = Number.POSITIVE_INFINITY;
          Object.entries(If).forEach((tf => {
            let [If, Lf] = tf, nf = function(ff, tf) {
              return ff.node(tf).width
            }(ff, If) / 2;
            bf = Math.max(Lf + nf, bf), ef = Math.min(Lf - nf, ef)
          }));
          let Lf = bf - ef;
          return Lf < tf[0] && (tf = [Lf, If]), tf
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ff, Lf);
      return function(ff, tf) {
          let If = Object.values(tf),
            bf = gf(Math.min, If),
            ef = gf(Math.max, If);
          ["u", "d"].forEach((If => {
            ["l", "r"].forEach((Lf => {
              let nf = If + Lf,
                Ef = ff[nf];
              if (!Ef || Ef === tf) return;
              let af = Object.values(Ef),
                df = bf - gf(Math.min, af);
              "l" !== Lf && (df = ef - gf(Math.max, af)), df && (ff[nf] = et(Ef, (ff => ff + df)))
            }))
          }))
        }(Lf, nf),
        function(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            If = ff.ul;
          return If ? et(If, ((If, bf) => {
            var ef, Lf;
            if (tf) {
              let If = tf.toLowerCase(),
                ef = ff[If];
              if (ef && void 0 !== ef[bf]) return ef[bf]
            }
            let nf = Object.values(ff).map((ff => {
              let tf = ff[bf];
              return void 0 !== tf ? tf : 0
            })).sort(((ff, tf) => ff - tf));
            return ((null != (ef = nf[1]) ? ef : 0) + (null != (Lf = nf[2]) ? Lf : 0)) / 2
          })) : {}
        }(Lf, ff.graph().align)
    }

    function zI(ff, tf, If) {
      var bf;
      if (!If) return !1;
      let ef = null == (bf = tf.node(ff)) ? void 0 : bf.edgeObj;
      if (!ef || tf.node(ff).edgeLabel.reversed) return !1;
      let Lf = If.indexOf(null == ef ? void 0 : ef.v),
        nf = If.indexOf(null == ef ? void 0 : ef.w);
      return -1 !== Lf && -1 !== nf && Lf === (nf + 1) % If.length || Lf === (nf - 1) % If.length
    }

    function uI(ff, tf) {
      (function(ff) {
        let tf = Mf(ff),
          If = ff.graph(),
          bf = If.ranksep,
          ef = If.rankalign,
          Lf = 0;
        tf.forEach((tf => {
          let If = tf.reduce(((tf, If) => {
            var bf;
            let ef = null != (bf = ff.node(If).height) ? bf : 0;
            return tf > ef ? tf : ef
          }), 0);
          tf.forEach((tf => {
            let bf = ff.node(tf);
            bf.y = "top" === ef ? Lf + bf.height / 2 : "bottom" === ef ? Lf + If - bf.height / 2 : Lf + If / 2
          })), Lf += If + bf
        }))
      })(ff = Zf(ff)), Object.entries(DI(ff, tf)).forEach((tf => {
        let [If, bf] = tf;
        return ff.node(If).x = bf
      }))
    }
    var XI = new WeakMap;

    function oI(ff) {
      return wI(ff, Hf, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ff
    }

    function CI(ff, tf, If) {
      let bf = tf;
      for (; void 0 !== bf;) {
        let tf = ff.parent(bf);
        if (tf === If) return bf;
        bf = tf
      }
    }

    function wI(ff, tf, If) {
      var bf;
      let ef = ff.nodes().filter((tf => ff.children(tf).length)),
        Lf = {};
      ef.forEach((bf => {
        let ef = ff.node(bf);
        if (ef && ef.rankdir) {
          let nf = new Nf({
            multigraph: !0,
            compound: !0
          });
          nf.setGraph({
            rankdir: ef.rankdir
          });
          let Ef = ff.children(bf);
          Ef.forEach((tf => {
            let If = {
              ...ff.node(tf)
            };
            nf.setNode(tf, If);
            let ef = ff.parent(tf);
            ef && ef !== bf && Ef.includes(ef) && nf.setParent(tf, ef)
          }));
          let af = new Set;
          ff.edges().forEach((tf => {
            let If = CI(ff, tf.v, bf),
              ef = CI(ff, tf.w, bf);
            if (If && ef && If !== ef) {
              let bf = `${If}\0${ef}`;
              af.has(bf) || (af.add(bf), nf.setEdge(If, ef, {
                ...ff.edge(tf)
              }))
            }
          })), wI(nf, tf, If);
          let df = YI(nf);
          UI(df, tf, If, null), JI(nf, df);
          let sf = 1 / 0,
            Df = 1 / 0,
            zf = -1 / 0,
            uf = -1 / 0;
          nf.nodes().forEach((ff => {
            if (ff === bf) return;
            let tf = nf.node(ff);
            tf && "number" == typeof tf.x && "number" == typeof tf.y && "number" == typeof tf.width && "number" == typeof tf.height && (sf = Math.min(sf, tf.x - tf.width / 2), zf = Math.max(zf, tf.x + tf.width / 2), Df = Math.min(Df, tf.y - tf.height / 2), uf = Math.max(uf, tf.y + tf.height / 2))
          })), (!isFinite(sf) || !isFinite(Df) || !isFinite(zf) || !isFinite(uf)) && (sf = Df = 0, zf = uf = 0);
          let Xf = zf - sf,
            of = uf - Df;
          Lf[bf] = {
            minX: sf,
            HI: Df,
            maxX: zf,
            fb: uf,
            width: Xf,
            height: of,
            offsetX: sf,
            offsetY: Df
          }, ef._dagreClusterSubgraph = nf
        }
      }));
      let nf = [],
        Ef = new Map;
      ef.forEach((tf => {
        let If = ff.node(tf);
        If && If.rankdir && Lf[tf] && Ef.set(tf, (ff.children(tf) || []).filter((ff => ff !== tf)))
      }));
      let af = new Set([...Ef.values()].flat()),
        df = new Map;
      Ef.forEach(((tf, If) => {
        af.has(If) || df.set(If, (tf => {
          let If = [],
            bf = (ff.children(tf) || []).filter((ff => ff !== tf));
          for (; bf.length > 0;) {
            let tf = bf.shift();
            If.push(tf), (ff.children(tf) || []).filter((ff => ff !== tf)).forEach((ff => bf.push(ff)))
          }
          return If
        })(If))
      }));
      let sf = new Set([...df.values()].flat()),
        Df = ff => {
          for (let [tf, If] of df)
            if (If.includes(ff)) return tf;
          return ff
        },
        zf = [];
      ff.edges().forEach((tf => {
        (sf.has(tf.v) || sf.has(tf.w)) && zf.push({
          edge: tf,
          label: ff.edge(tf)
        })
      }));
      let uf = new Map;
      sf.forEach((tf => {
        let If = ff.parent(tf);
        uf.set(tf, "string" == typeof If ? If : void 0)
      })), df.forEach(((tf, If) => {
        let bf = ff.node(If),
          ef = [];
        tf.forEach((tf => {
          let If = ff.node(tf);
          If && (ef.push({
            id: tf,
            node: If,
            parent: uf.get(tf)
          }), ff.removeNode(tf))
        }));
        let Ef = zf.filter((ff => {
            let {
              edge: If
            } = ff;
            return tf.includes(If.v) || tf.includes(If.w)
          })),
          af = Lf[If];
        bf && (nf.push({
          clusterId: If,
          subgraph: bf._dagreClusterSubgraph,
          bounds: af,
          children: tf,
          removedNodes: ef,
          removedEdges: Ef
        }), bf.width = af.width, bf.height = af.height)
      }));
      let Xf = new Set;
      zf.forEach((tf => {
        let {
          edge: If,
          label: bf
        } = tf, ef = Df(If.v), Lf = Df(If.w);
        if (ef !== Lf && ff.hasNode(ef) && ff.hasNode(Lf)) {
          let tf = `${ef}\0${Lf}`;
          Xf.has(tf) || (Xf.add(tf), ff.setEdge(ef, Lf, {
            ...bf,
            width: 0,
            height: 0
          }))
        }
      }));
      let of = YI(ff), Cf = UI(of, tf, If, null != (bf = XI.get(ff)) ? bf : null);
      XI.set(ff, Cf), JI(ff, of), Xf.forEach((tf => {
        let If = tf.indexOf("\0"),
          bf = tf.slice(0, If),
          ef = tf.slice(If + 1);
        ff.hasEdge(bf, ef) && ff.removeEdge(bf, ef)
      })), nf.forEach((tf => {
        let {
          clusterId: If,
          subgraph: bf,
          bounds: ef,
          removedNodes: Lf,
          removedEdges: nf
        } = tf;
        var Ef, af;
        let df = ff.node(If),
          sf = null != (Ef = null == df ? void 0 : df.x) ? Ef : 0,
          Df = null != (af = null == df ? void 0 : df.y) ? af : 0,
          zf = (ef.minX + ef.maxX) / 2,
          uf = (ef.HI + ef.fb) / 2;
        Lf.forEach((tf => {
          let {
            id: If,
            node: bf,
            parent: ef
          } = tf;
          ff.setNode(If, bf), void 0 !== ef && ff.setParent(If, ef)
        })), nf.forEach((tf => {
          let {
            edge: If,
            label: bf
          } = tf;
          ff.setEdge(If, bf)
        })), bf.nodes().forEach((tf => {
          if (tf === If) return;
          let ef = bf.node(tf),
            Lf = ff.node(tf);
          Lf && ef && "number" == typeof ef.x && "number" == typeof ef.y && (Lf.x = sf + (ef.x - zf), Lf.y = Df + (ef.y - uf))
        })), delete df._dagreClusterSubgraph
      })), ef.forEach((tf => {
        var If, bf;
        let ef = ff.node(tf),
          nf = Lf[tf];
        if (ef && ef.rankdir && ef._dagreClusterSubgraph && nf) {
          let Lf = ef._dagreClusterSubgraph,
            Ef = null != (If = ef.x) ? If : 0,
            af = null != (bf = ef.y) ? bf : 0,
            df = (nf.minX + nf.maxX) / 2,
            sf = (nf.HI + nf.fb) / 2;
          Lf.nodes().forEach((If => {
            if (If === tf) return;
            let bf = Lf.node(If),
              ef = ff.node(If);
            if (ef && bf && "number" == typeof bf.x && "number" == typeof bf.y) {
              let ff = bf.x - df,
                tf = bf.y - sf;
              ef.x = Ef + ff, ef.y = af + tf
            }
          })), delete ef._dagreClusterSubgraph
        }
      }))
    }

    function UI(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var ef, Lf;
      let nf = !1 !== (null == If ? void 0 : If.useDynamic),
        Ef = nf && null != (ef = null == bf ? void 0 : bf.graph) ? ef : null,
        af = nf && null != (Lf = null == bf ? void 0 : bf.rawNodes) ? Lf : null;
      tf("    makeSpaceForEdgeLabels", (() => function(ff) {
        let tf = ff.graph();
        tf.ranksep /= 2, ff.edges().forEach((If => {
          var bf;
          let ef = ff.edge(If);
          ef.minlen *= 2, "c" !== (null != (bf = ef.labelpos) ? bf : "r").toLowerCase() && ("TB" === tf.rankdir || "BT" === tf.rankdir ? ef.width += ef.labeloffset : ef.height += ef.labeloffset)
        }))
      }(ff))), tf("    removeSelfEdges", (() => function(ff) {
        ff.edges().forEach((tf => {
          if (tf.v === tf.w) {
            let If = ff.node(tf.v);
            If.selfEdges || (If.selfEdges = []), If.selfEdges.push({
              e: tf,
              label: ff.edge(tf)
            }), ff.removeEdge(tf)
          }
        }))
      }(ff))), tf("    acyclic", (() => ot(ff, Ef))), tf("    nestingGraph.run", (() => Nt(ff))), tf("    rank", (() => yt(Zf(ff)))), tf("    injectEdgeLabelProxies", (() => function(ff) {
        ff.edges().forEach((tf => {
          let If = ff.edge(tf);
          if (If.width && If.height) {
            let If = ff.node(tf.v),
              bf = {
                rank: (ff.node(tf.w).rank - If.rank) / 2 + If.rank,
                e: tf
              };
            Gf(ff, "edge-proxy", bf, "_ep")
          }
        }))
      }(ff))), tf("    removeEmptyRanks", (() => function(ff) {
        let tf = ff.nodes().map((tf => ff.node(tf).rank)).filter((ff => void 0 !== ff)),
          If = gf(Math.min, tf),
          bf = [];
        ff.nodes().forEach((tf => {
          let ef = ff.node(tf).rank - If;
          bf[ef] || (bf[ef] = []), bf[ef].push(tf)
        }));
        let ef = 0,
          Lf = ff.graph().nodeRankFactor;
        Array.from(bf).forEach(((tf, If) => {
          void 0 === tf && If % Lf !== 0 ? --ef : void 0 !== tf && ef && tf.forEach((tf => ff.node(tf).rank += ef))
        }))
      }(ff))), tf("    nestingGraph.cleanup", (() => function(ff) {
        let tf = ff.graph();
        ff.removeNode(tf.nestingRoot), delete tf.nestingRoot, ff.edges().forEach((tf => {
          ff.edge(tf).nestingEdge && ff.removeEdge(tf)
        }))
      }(ff))), tf("    normalizeRanks", (() => function(ff) {
        let tf = ff.nodes().map((tf => {
            let If = ff.node(tf).rank;
            return void 0 === If ? Number.MAX_VALUE : If
          })),
          If = gf(Math.min, tf);
        ff.nodes().forEach((tf => {
          let bf = ff.node(tf);
          Object.hasOwn(bf, "rank") && (bf.rank -= If)
        }))
      }(ff))), tf("    assignRankMinMax", (() => function(ff) {
        let tf = 0;
        ff.nodes().forEach((If => {
          let bf = ff.node(If);
          bf.borderTop && (bf.minRank = ff.node(bf.borderTop).rank, bf.maxRank = ff.node(bf.borderBottom).rank, tf = Math.max(tf, bf.maxRank))
        })), ff.graph().maxRank = tf
      }(ff))), tf("    removeEdgeLabelProxies", (() => function(ff) {
        ff.nodes().forEach((tf => {
          let If = ff.node(tf);
          if ("edge-proxy" === If.dummy) {
            let bf = If;
            ff.edge(bf.e).labelRank = If.rank, ff.removeNode(tf)
          }
        }))
      }(ff))), tf("    normalize.run", (() => Ct(ff))), tf("    parentDummyChains", (() => vt(ff))), tf("    addBorderSegments", (() => Zt(ff))), tf("    order", (() => LI(ff, If, af))), tf("    insertSelfEdges", (() => function(ff) {
        Mf(ff).forEach((tf => {
          let If = 0;
          tf.forEach(((tf, bf) => {
            let ef = ff.node(tf);
            "number" != typeof ef.rank && (ef.rank = 0), ef.order = bf + If, (ef.selfEdges || []).forEach((tf => {
              Gf(ff, "selfedge", {
                width: tf.label.width,
                height: tf.label.height,
                rank: ef.rank,
                order: bf + ++If,
                e: tf.e,
                edgeLabel: tf.label
              }, "_se"), (!Array.isArray(tf.label.points) || 7 !== tf.label.points.length) && (tf.label.points = [{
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
            })), delete ef.selfEdges
          }))
        }))
      }(ff))), tf("    adjustCoordinateSystem", (() => function(ff) {
        var tf;
        let If = null == (tf = ff.graph().rankdir) ? void 0 : tf.toLowerCase();
        ("lr" === If || "rl" === If) && Mt(ff)
      }(ff))), tf("    position", (() => uI(ff, If.corePath))), tf("    positionSelfEdges", (() => function(ff) {
        ff.nodes().forEach((tf => {
          let If = ff.node(tf),
            bf = ff => "number" == typeof ff && isFinite(ff);
          if ("selfedge" === If.dummy) {
            let ef = If,
              Lf = ff.node(ef.e.v),
              nf = bf(null == Lf ? void 0 : Lf.x) ? Lf.x : 0,
              Ef = bf(null == Lf ? void 0 : Lf.y) ? Lf.y : 0,
              af = bf(null == Lf ? void 0 : Lf.width) ? Lf.width : 0,
              df = bf(null == Lf ? void 0 : Lf.height) ? Lf.height : 0,
              sf = bf(If.x) ? If.x : nf,
              Df = bf(If.y) ? If.y : Ef,
              zf = af / 2,
              uf = df / 2;
            ef.edgeLabel.points = [{
              x: sf + zf,
              y: Df - uf
            }, {
              x: sf + zf,
              y: Df - uf
            }, {
              x: sf,
              y: Df
            }, {
              x: sf - zf,
              y: Df + uf
            }, {
              x: sf - zf,
              y: Df + uf
            }, {
              x: sf,
              y: Df
            }, {
              x: sf,
              y: Df
            }], ef.edgeLabel.x = sf, ef.edgeLabel.y = Df, ff.setEdge(ef.e, ef.edgeLabel), ff.removeNode(tf)
          } else If && Array.isArray(If.selfEdges) && If.selfEdges.forEach((ff => {
            if (!Array.isArray(ff.label.points) || 7 !== ff.label.points.length) {
              let tf = bf(If.x) ? If.x : 0,
                ef = bf(If.y) ? If.y : 0,
                Lf = (bf(If.width) ? If.width : 0) / 2,
                nf = (bf(If.height) ? If.height : 0) / 2;
              ff.label.points = [{
                x: tf + Lf,
                y: ef - nf
              }, {
                x: tf + Lf,
                y: ef - nf
              }, {
                x: tf,
                y: ef
              }, {
                x: tf - Lf,
                y: ef + nf
              }, {
                x: tf - Lf,
                y: ef + nf
              }, {
                x: tf,
                y: ef
              }, {
                x: tf,
                y: ef
              }]
            }
          }))
        }))
      }(ff)));
      let df = JSON.parse(JSON.stringify(ff._nodes));
      return tf("    removeBorderNodes", (() => function(ff) {
        ff.nodes().forEach((tf => {
          if (ff.children(tf).length) {
            let If = ff.node(tf),
              bf = ff.node(If.borderTop),
              ef = ff.node(If.borderBottom),
              Lf = ff.node(If.borderLeft[If.borderLeft.length - 1]),
              nf = ff.node(If.borderRight[If.borderRight.length - 1]);
            If.width = Math.abs(nf.x - Lf.x), If.height = Math.abs(ef.y - bf.y), If.x = Lf.x + If.width / 2, If.y = bf.y + If.height / 2
          }
        })), ff.nodes().forEach((tf => {
          "border" === ff.node(tf).dummy && ff.removeNode(tf)
        }))
      }(ff))), tf("    normalize.undo", (() => function(ff) {
        ff.graph().dummyChains.forEach((tf => {
          let If, bf = ff.node(tf),
            ef = bf.edgeLabel;
          for (ff.setEdge(bf.edgeObj, ef); bf.dummy;) If = ff.successors(tf)[0], ff.removeNode(tf), ef.points.push({
            x: bf.x,
            y: bf.y
          }), "edge-label" === bf.dummy && (ef.x = bf.x, ef.y = bf.y, ef.width = bf.width, ef.height = bf.height), tf = If, bf = ff.node(tf)
        }))
      }(ff))), tf("    fixupEdgeLabelCoords", (() => function(ff) {
        ff.edges().forEach((tf => {
          let If = ff.edge(tf);
          if (Object.hasOwn(If, "x")) switch (("l" === If.labelpos || "r" === If.labelpos) && (If.width -= If.labeloffset), If.labelpos) {
            case "l":
              If.x -= If.width / 2 + If.labeloffset;
              break;
            case "r":
              If.x += If.width / 2 + If.labeloffset
          }
        }))
      }(ff))), tf("    undoCoordinateSystem", (() => it(ff))), tf("    translateGraph", (() => function(ff) {
        let tf = Number.POSITIVE_INFINITY,
          If = 0,
          bf = Number.POSITIVE_INFINITY,
          ef = 0,
          Lf = ff.graph(),
          nf = Lf.marginx || 0,
          Ef = Lf.marginy || 0;

        function af(ff) {
          let Lf = ff.x,
            nf = ff.y,
            Ef = ff.width,
            af = ff.height;
          tf = Math.min(tf, Lf - Ef / 2), If = Math.max(If, Lf + Ef / 2), bf = Math.min(bf, nf - af / 2), ef = Math.max(ef, nf + af / 2)
        }
        ff.nodes().forEach((tf => af(ff.node(tf)))), ff.edges().forEach((tf => {
          let If = ff.edge(tf);
          Object.hasOwn(If, "x") && af(If)
        })), tf -= nf, bf -= Ef, ff.nodes().forEach((If => {
          let ef = ff.node(If);
          ef.x -= tf, ef.y -= bf
        })), ff.edges().forEach((If => {
          let ef = ff.edge(If);
          ef.points.forEach((ff => {
            ff.x -= tf, ff.y -= bf
          })), Object.hasOwn(ef, "x") && (ef.x -= tf), Object.hasOwn(ef, "y") && (ef.y -= bf)
        })), Lf.width = If - tf + nf, Lf.height = ef - bf + Ef
      }(ff))), tf("    assignNodeIntersects", (() => function(ff) {
        ff.edges().forEach((tf => {
          if (tf.v === tf.w) return;
          let If, bf, ef = ff.edge(tf),
            Lf = ff.node(tf.v),
            nf = ff.node(tf.w);
          ef.points ? (If = ef.points[0], bf = ef.points[ef.points.length - 1]) : (ef.points = [], If = nf, bf = Lf), ef.points.unshift(xf(Lf, If)), ef.points.push(xf(nf, bf))
        }))
      }(ff))), tf("    reversePoints", (() => function(ff) {
        ff.edges().forEach((tf => {
          let If = ff.edge(tf);
          If.reversed && If.points.reverse()
        }))
      }(ff))), tf("    acyclic.undo", (() => function(ff) {
        ff.edges().forEach((tf => {
          let If = ff.edge(tf);
          if (If.reversed) {
            ff.removeEdge(tf);
            let bf = If.forwardName;
            delete If.reversed, delete If.forwardName, ff.setEdge(tf.w, tf.v, If, bf)
          }
        }))
      }(ff))), {
        graph: ff,
        rawNodes: df
      }
    }

    function JI(ff, tf) {
      ff.nodes().forEach((If => {
        let bf = ff.node(If),
          ef = tf.node(If);
        bf && (bf.x = ef.x, bf.y = ef.y, bf.order = ef.order, bf.rank = ef.rank, tf.children(If).length && (bf.width = ef.width, bf.height = ef.height))
      })), ff.edges().forEach((If => {
        let bf = ff.edge(If),
          ef = tf.edge(If);
        bf.points = ef.points, Object.hasOwn(ef, "x") && (bf.x = ef.x, bf.y = ef.y)
      })), ff.graph().width = tf.graph().width, ff.graph().height = tf.graph().height
    }
    var rI = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      TI = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      OI = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      kI = ["width", "height", "rank"],
      KI = {
        width: 0,
        height: 0
      },
      lI = ["minlen", "weight", "width", "height", "labeloffset"],
      BI = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      QI = ["labelpos"];

    function YI(ff) {
      let tf = new Nf({
          multigraph: !0,
          compound: !0
        }),
        If = SI(ff.graph());
      return tf.setGraph(Object.assign({}, TI, AI(If, rI), bt(If, OI))), ff.nodes().forEach((If => {
        let bf = AI(SI(ff.node(If)), kI);
        Object.keys(KI).forEach((ff => {
          void 0 === bf[ff] && (bf[ff] = KI[ff])
        })), tf.setNode(If, bf);
        let ef = ff.parent(If);
        void 0 !== ef && tf.setParent(If, ef)
      })), ff.edges().forEach((If => {
        let bf = SI(ff.edge(If));
        tf.setEdge(If, Object.assign({}, BI, AI(bf, lI), bt(bf, QI)))
      })), tf
    }

    function AI(ff, tf) {
      return et(bt(ff, tf), Number)
    }

    function SI(ff) {
      let tf = {};
      return ff && Object.entries(ff).forEach((ff => {
        let [If, bf] = ff;
        "string" == typeof If && (If = If.toLowerCase()), tf[If] = bf
      })), tf
    }

    function VI(ff) {
      let tf = Mf(ff),
        If = new Nf({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ff.nodes().forEach((tf => {
        If.setNode(tf, {
          label: tf
        }), If.setParent(tf, "layer" + ff.node(tf).rank)
      })), ff.edges().forEach((ff => If.setEdge(ff.v, ff.w, {}, ff.name))), tf.forEach(((ff, tf) => {
        let bf = "layer" + tf;
        If.setNode(bf, {
          rank: "same"
        }), ff.reduce(((ff, tf) => (If.setEdge(ff, tf, {
          style: "invis"
        }), tf)))
      })), If
    }
    var jI = {
        time: Ff,
        notime: Hf
      },
      RI = {
        graphlib: Lf,
        version: Et,
        layout: oI,
        debug: VI,
        util: {
          time: Ff,
          notime: Hf
        }
      }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);