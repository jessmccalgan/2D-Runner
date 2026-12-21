(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"McCalgan_Project4_atlas_1", frames: [[1243,706,673,548],[0,1269,526,538],[1243,1256,673,548],[528,1269,526,538],[1243,0,692,704],[0,0,1241,1267]]},
		{name:"McCalgan_Project4_atlas_2", frames: [[0,0,1241,1267]]},
		{name:"McCalgan_Project4_atlas_3", frames: [[0,0,1672,941],[0,943,1536,1024]]},
		{name:"McCalgan_Project4_atlas_4", frames: [[0,0,1243,1266]]},
		{name:"McCalgan_Project4_atlas_5", frames: [[0,0,1280,1400]]},
		{name:"McCalgan_Project4_atlas_6", frames: [[0,0,1280,1400]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.BackgroundImg = function() {
	this.initialize(ss["McCalgan_Project4_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Checkbox_NM_Ticked = function() {
	this.initialize(img.Checkbox_NM_Ticked);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.Checkbox_NM_UnTicked = function() {
	this.initialize(img.Checkbox_NM_UnTicked);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.Checkbox_RM_Ticked = function() {
	this.initialize(img.Checkbox_RM_Ticked);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.Checkbox_RM_UnTicked = function() {
	this.initialize(img.Checkbox_RM_UnTicked);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.duiker1 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.duiker2 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.duiker3 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.duiker4 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.floor = function() {
	this.initialize(img.floor);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2172,724);


(lib.logo = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.score = function() {
	this.initialize(img.score);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2172,724);


(lib.slogan = function() {
	this.initialize(img.slogan);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2172,724);


(lib.snare3 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.speed = function() {
	this.initialize(img.speed);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2172,724);


(lib.startbutton = function() {
	this.initialize(img.startbutton);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2172,724);


(lib.tree1 = function() {
	this.initialize(ss["McCalgan_Project4_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Tree2Img = function() {
	this.initialize(ss["McCalgan_Project4_atlas_6"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.Tree3Img = function() {
	this.initialize(ss["McCalgan_Project4_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.TreeSnare2Img = function() {
	this.initialize(ss["McCalgan_Project4_atlas_1"]);
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.TreeSnareImg = function() {
	this.initialize(ss["McCalgan_Project4_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.TreeSnare2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.TreeSnare2Img();
	this.instance.setTransform(-629,-666);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.TreeSnare2, new cjs.Rectangle(-629,-666,1241,1267), null);


(lib.TreeSnare = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.TreeSnareImg();
	this.instance.setTransform(-653,-741);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.TreeSnare, new cjs.Rectangle(-653,-741,1280,1400), null);


(lib.Trees3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Tree3Img();
	this.instance.setTransform(-616,-661);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Trees3, new cjs.Rectangle(-616,-661,1241,1267), null);


(lib.Trees2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Tree2Img();
	this.instance.setTransform(-620,-729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Trees2, new cjs.Rectangle(-620,-729,1280,1400), null);


(lib.Trees = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.tree1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Trees, new cjs.Rectangle(0,0,1243,1266), null);


(lib.StartButton = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.startbutton();
	this.instance.setTransform(1136,629,0.2358,0.2358);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.StartButton, new cjs.Rectangle(1136,629,512.2,170.79999999999995), null);


(lib.Speed = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.numberText = new cjs.Text("1 ", "200px 'Segoe Script'", "#F8EDCE");
	this.numberText.name = "numberText";
	this.numberText.textAlign = "center";
	this.numberText.lineHeight = 319;
	this.numberText.lineWidth = 770;
	this.numberText.parent = this;
	this.numberText.setTransform(1435.05,281.9);

	this.instance = new lib.speed();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.numberText}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Speed, new cjs.Rectangle(0,0,2172,724), null);


(lib.Snare = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	var sprImg_shape = cjs.SpriteSheetUtils.extractFrame(ss["McCalgan_Project4_atlas_3"],1);
	sprImg_shape.onload = function(){
		this.shape.graphics.bf(sprImg_shape, null, new cjs.Matrix2D(6.61,0,0,8.744,-5156.9,-4801.9)).s().p("EkKbEaHUgsjgCRgozgH8IjkiYQiXAAiWATQjcAdgKjII9ohMIiY6EQCzg7gTiqQgIhLAAhMQByhMA2hqQCllCESlKQAAhMgHhLQgtoSFjkxIAAkvQCpgVBBiAQDYmnCdnqQBdgOBVh3QCnjlAij1UgExglMgKpgh7QABi+gSi8QhKr8E/nDQByAABwgLQGXgmDJDJIL2CXQBFCMBiBCQPuKlNrJ6QBviaAdkmUADVghtgEVgfmQhbgOhghoQifipkFhcQAAl8gKl6UgBTgyEAK8gpMMgBMgtCQgmhMg9gpQg0gjhMAAIhMkwIjkiXQhxAAhMg2Qljj+jWnDQAAhygNhwUgEggo6AUHgSYIAAnHIkvnHQAvkTgNh1QiEyOCtv9QBThWBlhxQEVkxDeniQAmAAAjgKQOrkdSkgJI1ViXUAtzAA6AsRgDSQQgSzkpaPIiYHIIiYCXIBMaFICYEvQBxAmA8BPQA2BJAAByQCWADBBBTQAzBBAmBMQgsC6B4B2IBMBMIAAUJIiYiYIAACYQC/DDBMD4QD6MrkiNmQi9AAi9ALQnrAUkMEQIAAKrUAADAhvACUAfdIDkF7IITDkQAJCNB1BxQJsJRJrFuIF7hMQAohmCMhFQB5g7BPhJINCtCIEwhMIBLjkQDPATBygeQLfjAL9gYIEvjkQC/A1BliKQAxhDAmhLQDLAzBEhiQCwkBE4AAQAmgmAsgbQKXmhIgmsIEwAAQAmhMA9gfQFpi7EqhVICYiYQBMAABBgaQG9i4HcipICYjkQDeADCcibQK1qsRnjiIF8jjQC9AACtg3QEUhVEQikIJfhMQO3kSQAieUApzgGdArfABNUAvXABUAquAKsQCYABB+A4UAdNANHAg1APpQAgCJDDADQB8ACgwChIEvAAQCZCYC2BKQJIDuEnG+IEwAAQFmHWIoG5QAmBxA7BmQDOFhDkFWQAACXAjCQQBiGXD2H/IITF8QAnBmCLBOQBWAwBzgBIBMDkIDkBMQCRE7BoFLUANbAq+gJBApvIiYCYQA2DzgWBXQhZFilCBKIhMEvQjIALhNCcQgqBUAPDNQiOAJh3BoQqpJTu6FhIiYDkIkvBMQAWDajbBXQpeDxmbFsQgmAAgdAQQsAG0qqL6IhMEvQqaFbpvIzUgyeAQ/g2IAD+UhaxAGrhWtgSJQwpl7s/oTUgkJgMqgdDgZRQhyAAhUgyQhqhAhLhyQpgi7l6nwQoRh/kynfIjjhMIiYjkQuzr1qGr4QhNiXhniCQgvg8hMgmQgBiwiXh/Qj/jYgwjwIjkhLIkvkwIpfBMQAPDNiIBNQhqA8hNBxMAAAAr3IEwJeQByBNB9AnQO1ErOoFYIAAY5QgmAmgYAtQk9JZBLL1IHHKrQg0DzB5BIQAtAaAmAmQABBzA4A+QHmIfFvHuICYHHICYDjIAAS+IjkCYIhMDjQjYgvgoDBQgJAsgmAmIjkBMQAcCpiXBlQlWDhklEHQhygBhvARUgkdAF4gmXAAAQs4AAtFgqgEmMHEPsQgHgYAmgmQAAhMgNhJQgkjLDJAwQiiFwgTAAQAAAAAAAAQgBAAAAAAQAAgBAAAAQAAAAgBgBgEmJQEJ+g")
	}.bind(this);
	this.shape.setTransform(597.8628,-223.1093);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Snare, new cjs.Rectangle(-1937.4,-2032.8,5070.6,3619.3999999999996), null);


(lib.Slogan = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.slogan();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Slogan, new cjs.Rectangle(0,0,2172,724), null);


(lib.ScoreBox = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.numberText = new cjs.Text("0 ", "200px 'Segoe Script'", "#F8EDCE");
	this.numberText.name = "numberText";
	this.numberText.textAlign = "center";
	this.numberText.lineHeight = 319;
	this.numberText.lineWidth = 797;
	this.numberText.parent = this;
	this.numberText.setTransform(1435.15,259.35);

	this.instance = new lib.score();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.numberText}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.ScoreBox, new cjs.Rectangle(0,0,2172,724), null);


(lib.Logo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo();
	this.instance.setTransform(-388,-310);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Logo, new cjs.Rectangle(-388,-310,692,704), null);


(lib.Foreground = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.floor();
	this.instance.setTransform(0,-56,0.7182,0.6218);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Foreground, new cjs.Rectangle(0,-56,1560,450.2), null);


(lib.Duiker = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgdAnQgLgIgFgNQgFgNACgMQACgPAMgMQALgLAQgDIAJgBQAZACAOAUQAOAVgJAXQgIAXgYAHQgIADgGAAQgQAAgNgLg");
	this.shape.setTransform(709.5188,79.4723);

	this.shape_1 = new cjs.Shape();
	var sprImg_shape_1 = cjs.SpriteSheetUtils.extractFrame(ss["McCalgan_Project4_atlas_1"],0);
	sprImg_shape_1.onload = function(){
		this.shape_1.graphics.bf(sprImg_shape_1, null, new cjs.Matrix2D(1.144,0,0,1.144,-367.6,-313.4)).s().p("EgDpAw+QjLhOkdh9Qleiaimg6Qklhoj1gWQkmgbkDBaQkcBiigDVQgZAhgKALQgWAXgXAIQgVAIgcgDQgTgCgggIQkChDjxhKQgdgJgQgJQgXgOgIgUQgJgWALgpQAXhfAzh5IBdjSQB7kYBQkeQAghvAhiMIA6j9QA7kPASiLQAejlgbi3QgTiIg6ihQgkhkhSi5QhVjCgihdQg7ihgWiHQBigtB+iSQBNhaAWgXQA7g+A2gjQA6gmBRgcQAxgQBkgZQHUh2D8g8QGPhgFDhEQGKhTCIgmQEmhQDQhzQD6iLChjVQCxjpAOkCIAFg/QAEgjAMgYQATgnAwgeQAbgQBAgbQCyhKCZhyITIAAQAsA2BdBKQBxBYAoAwQA4BDAvB0QAaBBAxCFQBaDUDSD5QA5BDCBCNQB7CHA+BKQA0A/AgAuQAqA9AZA5QBECbgPEZIgNDkQgDCCAPBeQh4BAiqA1Qg3ASj4BEQi7AzhvAsQieA+hyBTQi8CJhxDhQhsDWgPD1QgPDmBDDxQA+DgB/DWQBzDCCpC9QCRCiDFCrQAkAfANAOQAaAbAMAbQASAmAAA1QAAAegJBBQgfDjgFDkgEAlhgYCQgPADgMALQgLAMgDAQQgCANAFANQAGANAKAIQAUAPAYgHQAZgIAIgXQAJgXgPgVQgNgVgagBIgKAAg")
	}.bind(this);
	this.shape_1.setTransform(468.5912,228.425);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgOAvQgXgHgIgXQgEgLABgLQACgNAGgJQAPgVAZgBQAQAAANAKQANAJAFAPQAEANgDANQgDAOgJAKQgKAKgOADQgGACgGAAQgHAAgHgDg");
	this.shape_2.setTransform(712.1438,80.1567);

	this.shape_3 = new cjs.Shape();
	var sprImg_shape_3 = cjs.SpriteSheetUtils.extractFrame(ss["McCalgan_Project4_atlas_1"],1);
	sprImg_shape_3.onload = function(){
		this.shape_3.graphics.bf(sprImg_shape_3, null, new cjs.Matrix2D(1.492,0,0,1.433,-392.8,-359.5)).s().p("EgGZA4LQhngDhQgYQhEgThIgpQg5gghIg0QjWiak/lDQjUjXgpgoQiRiOh3hjQgvgngOgOQghgfgTgeQgZgpgOg8QgGgcgLhRQg9m8jgmPQjhmPlbkbIiOhwQhVhEg1gyQiViNguiSQgUhAgGhTQgDg0ABhjIAHs+QAAgiAEgUQAFgdAPgTQAPgSAbgMQARgHAigJQCwgtElhiQFXhyB9gkQD+hKHDhgQH8hsDIg1QGIhnEoiHQFiihD/jfQCgiLBribQB5isAxi3QBDj7hHkBIcrAAQiHEZgeE2QggE/BVEmQA4DABxDOQBWCcCTDVQBUB4CrDwQCQDTBWCjQAqBPAPA7QAUBQgTBAQgTA9hAA+QhOBFglAjQgsAtgXAWQgpAmgjARQgwAYhJACIiAgCQjFABjEBoQiwBdiZCgQiICPhjCsQhkCsg4C9QhWEkANFhQAKElBRFlQANA6ADAaQAHAvgFAmQgIAygkBEQg8BvhnB4Qg/BIiFCFImOGNQhGBGgmAiQg/A3g6AhQhDAmhbAbQhBAShnATQknA3lRAYQheAHhAAAIgcAAgEAi8gTDQgGAKgCAMQgBAMAEALQAIAXAXAIQANAEAOgEQAOgDAKgKQAJgJADgOQADgOgEgNQgFgPgNgKQgNgJgQAAQgaABgPAUg")
	}.bind(this);
	this.shape_3.setTransform(484.4142,199.319);

	this.shape_4 = new cjs.Shape();
	var sprImg_shape_4 = cjs.SpriteSheetUtils.extractFrame(ss["McCalgan_Project4_atlas_1"],2);
	sprImg_shape_4.onload = function(){
		this.shape_4.graphics.bf(sprImg_shape_4, null, new cjs.Matrix2D(1.212,0,0,1.161,-391.9,-318.1)).s().p("EAOkAxtIgmgKQhKgUhdgfIilg5QhGgZgjgPQg5gYgpgdQg9gphPhdQiUi4hLhZQiGidh5hVQi7iDjughQjqghjdBIQjZBHivCiQitChheDTQgaA6gJAQQgXAngdAUQgcASgoAGQgbAEgwAAQj6gBjwgQQiAgJhQgMQhxgShYgiQhmgohMhEQhThKgkheQgSgygJhDQgQiIAhiiQAUhhA/jBQA/i+AUhkQAbiOAAi0QAAhvgPjWQgQjigPh1QgYi9guiSQgnh9hojcQhujpgmhvQg0iaAChyQACg9AVhpQAYh3AFgwQADgpABhOQAAhSADgkQAJiJA/hJQAkgsBJgnIB8hBQArgaBUg7QBLgwA+gFQAmgDA0ALIBaAVQCWAdDLgyQB1gdDphNQB2ghCogfQBggSDBggQFjg/DLhgQC4hXDBikQBxhgDbjeQDXjYB2hkQB9hpB6hIIfqAAQAMAWAKAaQAKAbAPA2QBKEHA6CpQBRDoBdC2QBtDUCICmQCXC2CzB4QAuAfATARQAgAeAJAhQAHAagGAhQgEAVgNAmQhmEtgrE9Qlsgjl2CnQlVCYkcEgQkwE0h9FVQhFC+gKDBQgKDNA7C2QAxCWByC1QBDBoCODNQAfAwBhCbQBPB/A0BJQCdDiCiB5QAjAaAMAMQAYAYAIAZQALAlgVA1QhSDSlTBbgEAjsgZYQgOADgKAIQgKAJgEANQgFANADANQADAMAHAIIAJAJIAJAGQAMAFAOgBQANgBALgJQALgIAFgMQAGgNgCgNQgCgNgJgLQgIgLgNgEQgIgEgJAAIgJABg")
	}.bind(this);
	this.shape_4.setTransform(483.9133,238.1);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AgUAtIgJgGIgJgIQgHgJgCgMQgDgMAEgNQAFgNAKgJQAKgIAOgDQAMgCANAFQAMAEAJALQAIALACANQACAMgFANQgGANgKAIQgLAIgOABIgEAAQgLAAgKgEg");
	this.shape_5.setTransform(713.1917,80.466);

	this.shape_6 = new cjs.Shape();
	var sprImg_shape_6 = cjs.SpriteSheetUtils.extractFrame(ss["McCalgan_Project4_atlas_1"],3);
	sprImg_shape_6.onload = function(){
		this.shape_6.graphics.bf(sprImg_shape_6, null, new cjs.Matrix2D(1.488,0,0,1.429,-386.7,-392.9)).s().p("EgEwAykQibgejlhBIl9htQhDgSgegLQg0gUgigcQgdgYgbgpQgMgSggg6Qirktj+joQhGhAimiFQibh8hPhKQg3g1gigrQgsg4gWg4QgYg/gEhVQgCguAGhrQAJi6gHiDQgKisgpiKQhBjaiaixQiaixjOhgIiMg6QhUgigygfQhMgugSg5QgKgdAFgnQADgYAMguQBzm0AXnEQACgtAOgTQAPgTAsgLQJjilJ4hUQCZgUEygjQEPgiC5gmQD2gyDIhMQDlhXCzh9QDEiKCGi4QCPjFAwjaIAciDQAShKAfgvQAcgqA2gqQAfgZBCguIBchEQA2gmAsgSQA6gXBOgGQAtgDBhACQCjAEFGADQEcAHDLAcQA5AIAjAJQAxANAkAVQAiATAjAhQAWAWAlArQBSBcAqAzQBEBQAxBFQBUB2BeCsQA2BkBpDLQDFF3C1C2QA5A4AKANQAkApAPAmQAMAhADArQACAbgCAzQgQGcgvGRQkdANjoA3QkPBAjSB9QjoCLiXDTQigDigXD6QgWDrBtFCQAaBMBLDEQBCCsAfBlQAMAnAFAZQAHAjgEAeQgEAkgUApQgPAcgeApQhTByjqEGQjRDqhgCWQg2BXgKANQgnA3goAfQgrAihHAZIh8AoQhcAdi5BWQiyBShjAeQixA3jUAAQi4AAjTgqgEAkLgYuQgNADgKAJQgLAJgEANQgDANADANQADAOAJAJQAJAKAOADQANAEAMgEQAGgBAJgFIAMgLQALgOgBgSQAAgRgMgOQgIgKgNgEQgJgDgIAAIgJABg")
	}.bind(this);
	this.shape_6.setTransform(481.7138,231.9336);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("AgMAwQgOgEgJgJQgJgKgDgNQgDgMADgNQAEgNALgJQAKgKANgCQALgDAOAFQANAEAIAKQAMANAAASQABAQgLAPIgMALQgJAFgGABQgGABgGAAQgGAAgGgBg");
	this.shape_7.setTransform(714.2098,78.4929);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_3},{t:this.shape_2}]},1).to({state:[{t:this.shape_5},{t:this.shape_4}]},1).to({state:[{t:this.shape_7},{t:this.shape_6}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(115.4,-160.2,718.4,719.9000000000001);


(lib.CheckReal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Checkbox_RM_UnTicked();

	this.instance_1 = new lib.Checkbox_RM_Ticked();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.CheckNormal = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Checkbox_NM_UnTicked();

	this.instance_1 = new lib.Checkbox_NM_Ticked();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,2162,727);


(lib.Background = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BackgroundImg();
	this.instance.setTransform(0,0,0.933,0.7651);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Background, new cjs.Rectangle(0,0,1560,720), null);


// stage content:
(lib.McCalgan_Project4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		// ================= SETTINGS =================
		var stageW = 1560;                         // width of the stage (height stays 720)
		var duikerHeight = 300;                    // change this and the jump and speed follow
		var scale = duikerHeight / 300;            // 1 at the original size
		var snareMin = 100;                        // ground snares get a random height between these
		var snareMax = 130;
		var snareBottomY = 660;                    // bigger = snares sit lower
		var groundBottomY = 720;
		var feetY = 670;
		
		// normal trees
		var treeCount = 4;                         // how many trees are recycled (more = denser)
		var treeHeightMin = 400;                   // trees 1 and 3 get a random height between these
		var treeHeightMax = 500;
		var treeGapMin = 450;                      // random distance between trees (small = close together)
		var treeGapMax = 1050;
		var treeBottomY = 615;
		
		// how often each tree picture shows up (bigger number = more often)
		var tree1Weight = 6;                       // Trees
		var tree2Weight = 2;                       // Trees2
		var tree3Weight = 2;                       // Trees3
		
		// Trees2 copies the scale and position of the low snare tree (TreeSnare2). Tweak it here:
		var tree2SizeMult = 1.15;                  // 1 = same size as the low snare tree, 1.2 = 20% bigger
		var tree2OffsetY = 10;                     // bigger = sits lower (use this if it still floats)
		var tree3SizeMult = 1.3;                   // 1 = same size as tree 1, 1.3 = 30% bigger
		var tree3OffsetY = 10;      // bigger = Trees3 sits lower
		
		// tree with a snare hanging in it (the duiker must NOT jump at these)
		var hangChance = 0.40;                     // 0.25 = about 1 in 4 obstacles
		var hangExtraBefore = 0;                   // extra space BEFORE a tree obstacle
		var hangExtraAfter = 0;                   // extra space AFTER a tree obstacle
		var hangTreeHeight = 740;                  // bigger = larger tree (no random size)
		var hangTreeBottomY = 715;                 // bigger = sits lower
		var hangSpawnLeft = stageW + 40;           // the tree's left edge never starts before this
		var treeClearance = 500;                   // min distance between middles of normal and obstacle trees
		var treeSpacing = 500;                     // min distance between middles of two normal trees
		
		// obstacle spacing
		var gapStart = 950;      // smallest gap at score 0
		var gapEnd = 540;        // smallest gap it can ever shrink to
		var gapRandom = 250;     // random extra on top, so it isn't predictable
		var gapShrink = 1;       // gap lost per point (bigger = gets harder faster)
		
		// tree with a snare at ground level (the duiker MUST jump at these)
		var lowTreeHeight = 550;
		var lowRopeFloorY = 530;                   // y where the bottom of the rope sits
		var lowRopeLeft = 0.40;
		var lowRopeRight = 0.53;
		var lowRopeTop = 0.66;                     // bigger = hitbox starts lower
		var lowRopeBottom = 0.83;
		
		// rope hitbox, as fractions of the tree (0 to 1)
		var ropeLeft = 0.17;
		var ropeRight = 0.27;
		var ropeTop = 0.38;
		var ropeBottom = 0.58;                     // kept above the duiker's head so standing is safe, jumping hits
		
		// ui
		var margin = 20;
		var logoHeight = 220;
		var sloganHeight = 100;
		var boxHeight = 88;
		
		// mode checkboxes
		var checkHeight = 60;                      // on-screen height of each checkbox picture
		var checkNormalX = 580;                    // left edge of the Normal Mode checkbox
		var checkRealX = 805;                      // left edge of the Real Life Mode checkbox
		var checkY = 220;                          // top edge of both checkboxes
		
		// speed
		var startSpeed = 12 * scale;
		var maxSpeed = 20 * scale;
		
		// jump
		var jumpPower = 40 * scale;   // how fast it leaves the ground
		var gravity = 2.7 * scale;   // how quickly it slows down and falls
		
		var startX = 250;
		
		// hitbox
		var hitShrink = 0.22;        // smaller hitbox
		
		// ================= VARIABLES =================
		var speed = startSpeed;
		var level = 1;
		var score = 0;
		var playing = false;
		var jumping = false;
		var jumpSpeed = 0;
		var distance = 0;
		var nextGap = 800;
		var nextType = "snare";      // type of the next obstacle: "snare", "hang" or "low"
		var obstacles = [];
		
		// real life mode
		var realLife = false;
		var lifeFrames = 0;
		var deathFrames = 0;
		var snareShown = false;
		
		// pool of normal trees: each picture is added once per weight point, so bigger weight = picked more often
		var treePool = [];
		function addToPool(cls, kind, weight) {
		    if (!cls) return;    // skip pictures that do not exist in the library
		    for (var w = 0; w < weight; w++) {
		        treePool.push({cls: cls, kind: kind});
		    }
		}
		addToPool(lib.Trees, 1, tree1Weight);
		addToPool(lib.Trees2, 2, tree2Weight);
		addToPool(lib.Trees3, 3, tree3Weight);
		
		// ================= HELPERS =================
		function setHeight(mc, height) {
		    mc.scaleX = mc.scaleY = height / mc.nominalBounds.height;
		}
		
		function widthOf(mc) {
		    return mc.nominalBounds.width * mc.scaleX;
		}
		
		function heightOf(mc) {
		    return mc.nominalBounds.height * mc.scaleY;
		}
		
		function middleOf(mc) {
		    var b = mc.nominalBounds;
		    return mc.x + (b.x + b.width / 2) * mc.scaleX;
		}
		
		function standOn(mc, bottomY) {
		    var b = mc.nominalBounds;
		    mc.y = bottomY - (b.y + b.height) * mc.scaleY;
		}
		
		function placeAt(mc, left, top) {
		    var b = mc.nominalBounds;
		    mc.x = left - b.x * mc.scaleX;
		    mc.y = top - b.y * mc.scaleY;
		}
		
		function randomBetween(a, b) {
		    return a + Math.random() * (b - a);
		}
		
		// reference copy of the low snare tree (never shown): Trees2 copies its scale and y
		var tree2Ref = null;
		if (lib.TreeSnare2) {
		    tree2Ref = new lib.TreeSnare2();
		    setHeight(tree2Ref, lowTreeHeight);
		    standOn(tree2Ref, lowRopeFloorY + lowTreeHeight * (1 - lowRopeBottom));
		}
		
		// hitboxes
		function isTouching(object1, object2) {
		    var x1 = object1.x + object1.nominalBounds.x * object1.scaleX;
		    var y1 = object1.y + object1.nominalBounds.y * object1.scaleY;
		    var w1 = object1.nominalBounds.width * object1.scaleX;
		    var h1 = object1.nominalBounds.height * object1.scaleY;
		
		    var x2 = object2.x + object2.nominalBounds.x * object2.scaleX;
		    var y2 = object2.y + object2.nominalBounds.y * object2.scaleY;
		    var w2 = object2.nominalBounds.width * object2.scaleX;
		    var h2 = object2.nominalBounds.height * object2.scaleY;
		
		    // cut off sides of both boxes
		    x1 += w1 * hitShrink;
		    y1 += h1 * hitShrink;
		    w1 -= w1 * hitShrink * 2;
		    h1 -= h1 * hitShrink * 2;
		    x2 += w2 * hitShrink;
		    y2 += h2 * hitShrink;
		    w2 -= w2 * hitShrink * 2;
		    h2 -= h2 * hitShrink * 2;
		
		    if ((x1 >= x2 + w2) || (x1 + w1 <= x2) || (y1 >= y2 + h2) || (y1 + h1 <= y2)) {
		        return false;   // not touching
		    } else {
		        return true;    // touching
		    }
		}
		
		// only the rope part of the tree can hurt the duiker
		function touchingRope(d, tree) {
		    var tx = tree.x + tree.nominalBounds.x * tree.scaleX;
		    var ty = tree.y + tree.nominalBounds.y * tree.scaleY;
		    var tw = widthOf(tree);
		    var th = heightOf(tree);
		    var rx = tx + tw * tree.rope.l;
		    var ry = ty + th * tree.rope.t;
		    var rw = tw * (tree.rope.r - tree.rope.l);
		    var rh = th * (tree.rope.b - tree.rope.t);
		
		    var dx = d.x + d.nominalBounds.x * d.scaleX;
		    var dy = d.y + d.nominalBounds.y * d.scaleY;
		    var dw = widthOf(d);
		    var dh = heightOf(d);
		    dx += dw * hitShrink;
		    dy += dh * hitShrink;
		    dw -= dw * hitShrink * 2;
		    dh -= dh * hitShrink * 2;
		
		    return !((dx >= rx + rw) || (dx + dw <= rx) || (dy >= ry + rh) || (dy + dh <= ry));
		}
		
		// ================= TREE HELPERS =================
		// make a new normal tree of a random type (not added to the stage yet)
		function newTree() {
		    var pick = treePool[Math.floor(Math.random() * treePool.length)];
		    var tree = new pick.cls();
		    tree.kind = pick.kind;
		    return tree;
		}
		
		// give a tree its size and put it at x
		function placeTree(tree, x) {
		    if (tree.kind == 2 && tree2Ref) {
		        // Trees2: same scale and y as the low snare tree
		        tree.scaleX = tree.scaleY = tree2Ref.scaleX * tree2SizeMult;
		        tree.y = tree2Ref.y + tree2OffsetY;
		    } else {
		        var h = randomBetween(treeHeightMin, treeHeightMax);
		        if (tree.kind == 3) h *= tree3SizeMult;
		        setHeight(tree, h);
		        standOn(tree, treeBottomY);
				if (tree.kind == 3) tree.y += tree3OffsetY;
		    }
		    tree.x = x;
		    tree.visible = true;
		}
		
		// x of the tree that is furthest to the right
		function rightmostTreeX() {
		    var m = -99999;
		    for (var i = 0; i < trees.length; i++) {
		        if (trees[i].x > m) m = trees[i].x;
		    }
		    return m;
		}
		
		// spread all trees out from the left with random gaps
		function layoutTrees() {
		    var x = 100;
		    for (var i = 0; i < trees.length; i++) {
		        placeTree(trees[i], x);
		        x += randomBetween(treeGapMin, treeGapMax);
		    }
		}
		
		// spread out trees that are still off screen
		function spaceOutTrees() {
		    var order = trees.slice().sort(function (a, b) { return middleOf(a) - middleOf(b); });
		
		    for (var i = 0; i < order.length; i++) {
		        var t = order[i];
		        if (t.x + t.nominalBounds.x * t.scaleX < stageW) continue;   // don't move visible trees
		
		        // away from the normal tree before it
		        if (i > 0) {
		            var minMiddle = middleOf(order[i - 1]) + treeSpacing;
		            if (middleOf(t) < minMiddle) t.x += minMiddle - middleOf(t);
		        }
		
		        // away from obstacle trees
		        for (var j = 0; j < obstacles.length; j++) {
		            var o = obstacles[j];
		            if (o.isHang && Math.abs(middleOf(t) - middleOf(o)) < treeClearance) {
		                t.x += middleOf(o) + treeClearance - middleOf(t);
		            }
		        }
		    }
		}
		
		// ================= BUILD SCENE =================
		var bg = new lib.Background();
		bg.scaleX = bg.scaleY = stageW / bg.nominalBounds.width;   // one even scale, cropped at the top
		bg.y = 720 - heightOf(bg);
		stage.addChild(bg);
		
		var ground = new lib.Foreground();
		ground.scaleX = stageW / ground.nominalBounds.width;       // wide enough for the stage
		ground.scaleY = 1280 / ground.nominalBounds.width;         // keeps the ground the same height
		standOn(ground, groundBottomY);
		stage.addChild(ground);
		
		var ground2 = new lib.Foreground();
		ground2.scaleX = ground.scaleX;
		ground2.scaleY = ground.scaleY;
		ground2.y = ground.y;
		stage.addChild(ground2);
		
		// where the artwork's left edge sits, and the tile width (2px overlap hides the seam)
		var groundOffset = ground.nominalBounds.x * ground.scaleX;
		var tileW = widthOf(ground) - 2;
		
		function resetGround() {
		    ground.x = -groundOffset;
		    ground2.x = ground.x + tileW;
		}
		resetGround();
		
		var trees = [];
		for (var k = 0; k < treeCount; k++) {
		    var tree = newTree();
		    stage.addChild(tree);
		    trees.push(tree);
		}
		layoutTrees();
		
		var duiker = new lib.Duiker();
		setHeight(duiker, duikerHeight);
		duiker.x = startX;
		standOn(duiker, feetY);
		duiker.gotoAndStop(0);
		duiker.framerate = 4;
		stage.addChild(duiker);
		var standY = duiker.y;
		
		// ================= UI =================
		var hud = new createjs.Container();
		
		var logo = new lib.Logo();
		setHeight(logo, logoHeight);
		placeAt(logo, margin, margin);
		hud.addChild(logo);
		
		var slogan = new lib.Slogan();
		setHeight(slogan, sloganHeight);
		placeAt(slogan, stageW - margin - widthOf(slogan), 720 - margin - heightOf(slogan));
		hud.addChild(slogan);
		
		var scoreBox = new lib.ScoreBox();
		setHeight(scoreBox, boxHeight);
		var scoreLeft = stageW - margin - widthOf(scoreBox);
		placeAt(scoreBox, scoreLeft, margin);
		hud.addChild(scoreBox);
		
		var speedBox = new lib.Speed();
		setHeight(speedBox, boxHeight);
		var speedLeft = scoreLeft - 20 - widthOf(speedBox);
		placeAt(speedBox, speedLeft, margin);
		hud.addChild(speedBox);
		
		scoreBox.numberText.text = "0";
		speedBox.numberText.text = "1";
		
		stage.addChild(hud);
		
		// ================= OBSTACLES =================
		// type is "snare" (jump over it), "hang" (a tree with a rope: do not jump) or "low" (a tree with a low rope: jump)
		function makeObstacle(type) {
		    var obstacle;
		
		    var isTree = (type == "hang" && lib.TreeSnare) || (type == "low" && lib.TreeSnare2);
		    if (isTree) {
		        if (type == "hang") {
		            obstacle = new lib.TreeSnare();
		            setHeight(obstacle, hangTreeHeight);
		            standOn(obstacle, hangTreeBottomY);
		            obstacle.rope = {l: ropeLeft, r: ropeRight, t: ropeTop, b: ropeBottom};
		        } else {
		            obstacle = new lib.TreeSnare2();
		            setHeight(obstacle, lowTreeHeight);
		            // place the tree so the bottom of the rope lands on lowRopeFloorY
		            standOn(obstacle, lowRopeFloorY + lowTreeHeight * (1 - lowRopeBottom));
		            obstacle.rope = {l: lowRopeLeft, r: lowRopeRight, t: lowRopeTop, b: lowRopeBottom};
		        }
		        obstacle.isHang = true;
		
		        var spawnX = hangSpawnLeft - obstacle.nominalBounds.x * obstacle.scaleX;
		        obstacle.x = spawnX;
		
		        // trees already on screen can't jump, so move the obstacle right instead
		        for (var t = 0; t < trees.length; t++) {
		            var leftEdge = trees[t].x + trees[t].nominalBounds.x * trees[t].scaleX;
		            if (leftEdge < stageW) {
		                var gap = middleOf(obstacle) - middleOf(trees[t]);
		                if (gap < treeClearance) obstacle.x += treeClearance - gap;
		            }
		        }
		        obstacle.pushed = obstacle.x - spawnX;
		
		    } else {
		        obstacle = new lib.Snare();
		        setHeight(obstacle, randomBetween(snareMin, snareMax));
		        standOn(obstacle, snareBottomY);
		        obstacle.isHang = false;
		        obstacle.x = stageW + 120;
		    }
		    obstacle.scored = false;
		
		    if (obstacle.isHang) {
		        stage.addChildAt(obstacle, stage.getChildIndex(duiker));   // behind the duiker
		    } else {
		        stage.addChild(obstacle);
		    }
		    stage.addChild(hud);
		    obstacles.push(obstacle);
		    spaceOutTrees();
		    distance = 0;
		
		    // choose what comes next
		    if (Math.random() < hangChance) {
		        if (Math.random() < 0.5) {
		            nextType = "hang";
		        } else {
		            nextType = "low";
		        }
		    } else {
		        nextType = "snare";
		    }
		
		    // gap until the next obstacle
		    var smallestGap = Math.max(gapEnd, gapStart - score * gapShrink);
		    nextGap = (smallestGap + Math.random() * gapRandom) * scale;
		    if (obstacle.isHang) {
		        nextGap += hangExtraAfter * scale;     // space after a tree obstacle
		        nextGap += treeLead(type);             // the rope sits inside the picture, so wait that much longer
		    }
		    if (nextType != "snare") {
		        nextGap += hangExtraBefore * scale;    // space before a tree obstacle
		    }
		    nextGap += obstacle.pushed || 0;
		}
		
		// ================= START BUTTON =================
		var startBtn = new lib.StartButton();
		// place button in the middle of the screen
		placeAt(startBtn, stageW / 2 - widthOf(startBtn) / 2, 360 - heightOf(startBtn) / 2);
		stage.addChild(startBtn);
		
		// ================= MODE CHECKBOXES =================
		// CheckNormal and CheckReal are MovieClips: frame 1 = empty box, frame 2 = ticked box (label is part of the picture)
		var checkNormal = new lib.CheckNormal();
		var checkReal = new lib.CheckReal();
		setHeight(checkNormal, checkHeight);
		setHeight(checkReal, checkHeight);
		placeAt(checkNormal, checkNormalX, checkY);
		placeAt(checkReal, checkRealX, checkY);
		checkNormal.stop();
		checkReal.stop();
		checkNormal.cursor = "pointer";
		checkReal.cursor = "pointer";
		
		// make the whole picture clickable, including see-through parts
		function addHitArea(mc) {
		    var b = mc.nominalBounds;
		    var area = new createjs.Shape();
		    area.graphics.beginFill("#000").drawRect(b.x, b.y, b.width, b.height);
		    mc.hitArea = area;    // never shown, only used for clicks
		}
		addHitArea(checkNormal);
		addHitArea(checkReal);
		
		var modeUI = new createjs.Container();
		modeUI.addChild(checkNormal, checkReal);
		stage.addChild(modeUI);
		
		function setMode(real) {
		    realLife = real;
		    checkNormal.gotoAndStop(real ? 0 : 1);   // index 1 = ticked
		    checkReal.gotoAndStop(real ? 1 : 0);
		}
		setMode(false);
		checkNormal.addEventListener("click", function () { setMode(false); });
		checkReal.addEventListener("click", function () { setMode(true); });
		
		// ================= SOUNDS =================
		var q = new createjs.LoadQueue();
		q.installPlugin(createjs.Sound);
		q.addEventListener("complete", activate);
		q.loadManifest([
		    {id: "jump", src: "sounds/jump.mp3"},
		    {id: "hit", src: "sounds/hit.mp3"},
		    {id: "start", src: "sounds/start.mp3"}
		]);
		
		function activate() {
		    startBtn.addEventListener("click", startGame);
		}
		
		// ================= START =================
		function startGame() {
		    // only go fullscreen on phones/tablets (touch screens), not laptops
		    var isPhone = window.matchMedia("(pointer: coarse)").matches && navigator.maxTouchPoints > 0;
		    if (isPhone) {
		        try {
		            var el = document.documentElement;
		            if (el.requestFullscreen) {
		                el.requestFullscreen().catch(function () {});
		            } else if (el.webkitRequestFullscreen) {
		                el.webkitRequestFullscreen();
		            }
		            if (screen.orientation && screen.orientation.lock) {
		                screen.orientation.lock("landscape").catch(function () {});
		            }
		        } catch (e) {}
		    }
		
		    startBtn.removeEventListener("click", startGame);
		    createjs.Sound.play("start");
		    startBtn.visible = false;
		    modeUI.visible = false;
		
		    if (realLife) {
		        // no snares in real life mode: remove the one that is waiting
		        for (var i = 0; i < obstacles.length; i++) {
		            stage.removeChild(obstacles[i]);
		        }
		        obstacles = [];
		        lifeFrames = 0;
		        snareShown = false;
		        deathFrames = Math.floor(randomBetween(120, 480));   // dies after 5 to 20 seconds
		    }
		
		    playing = true;
		    duiker.gotoAndPlay(1);
		    createjs.Ticker.addEventListener("tick", gameLoop);
		}
		
		// ================= JUMP (spacebar or tap) =================
		function jump() {
		    if (playing && !jumping) {
		        jumping = true;
		        jumpSpeed = -jumpPower;
		        duiker.gotoAndStop(1);
		        createjs.Sound.play("jump");
		    }
		}
		
		window.addEventListener("keydown", keyDown);
		function keyDown(event) {
		    if (event.keyCode == 32) {
		        event.preventDefault();
		        jump();
		    }
		}
		
		createjs.Touch.enable(stage);
		stage.addEventListener("stagemousedown", jump);
		
		// ================= GAME LOOP =================
		function gameLoop() {
		    moveBackground();
		    jumpDuiker();
		    moveObstacles();
		    realLifeCheck();
		    addObstacle();
		}
		
		// ground and trees move
		function moveBackground() {
		    for (var i = 0; i < trees.length; i++) {
		        trees[i].x -= speed;
		        var tb = trees[i].nominalBounds;
		        var rightEdge = trees[i].x + (tb.x + tb.width) * trees[i].scaleX;
		        if (rightEdge < 0) {
		            // work out where the recycled tree goes: a random distance after the last one
		            var newX = Math.max(stageW + 120, rightmostTreeX() + randomBetween(treeGapMin, treeGapMax));
		
		            // swap this tree for a new random type, keeping its layer on the stage
		            var oldTree = trees[i];
		            var fresh = newTree();
		            stage.addChildAt(fresh, stage.getChildIndex(oldTree));
		            stage.removeChild(oldTree);
		            trees[i] = fresh;
		            placeTree(fresh, newX);
		
		            // make sure the tree's real left edge starts fully off screen
		            var leftEdge = fresh.x + fresh.nominalBounds.x * fresh.scaleX;
		            if (leftEdge < stageW + 20) fresh.x += stageW + 20 - leftEdge;
		            spaceOutTrees();
		        }
		    }
		    ground.x -= speed;
		    if (ground.x <= -groundOffset - tileW) ground.x += tileW;
		    ground2.x = ground.x + tileW;
		}
		
		// jumping
		function jumpDuiker() {
		    if (jumping) {
		        duiker.y += jumpSpeed;   // move
		        jumpSpeed += gravity;    // slows down going up, speeds up coming down
		
		        if (duiker.y >= standY) {
		            jumping = false;
		            duiker.y = standY;
		            duiker.gotoAndPlay(1);
		        }
		    }
		}
		
		// how far inside the tree picture the rope sits (the tree is spawned this much sooner)
		var leadCache = {};
		function treeLead(type) {
		    if (type == "snare") return 0;
		    if (type == "hang" && !lib.TreeSnare) return 0;
		    if (type == "low" && !lib.TreeSnare2) return 0;
		    if (leadCache[type] == null) {
		        var t = (type == "hang") ? new lib.TreeSnare() : new lib.TreeSnare2();
		        setHeight(t, (type == "hang") ? hangTreeHeight : lowTreeHeight);
		        leadCache[type] = widthOf(t) * ((type == "hang") ? ropeLeft : lowRopeLeft);
		    }
		    return leadCache[type];
		}
		
		// new obstacle generates (none in real life mode)
		function addObstacle() {
		    if (realLife) return;
		    distance += speed;
		    if (distance >= Math.max(nextGap - treeLead(nextType), 300)) {
		        makeObstacle(nextType);
		    }
		}
		
		// move the obstacles
		function moveObstacles() {
		    for (var j = obstacles.length - 1; j >= 0; j--) {
		        var obstacle = obstacles[j];
		        obstacle.x -= speed;
		
		        // game over if duiker touches an obstacle (only the rope counts for a hanging one)
		        var hit = obstacle.isHang ? touchingRope(duiker, obstacle) : isTouching(duiker, obstacle);
		        if (hit) {
		            gameOver();
		            return;
		        }
		
		        // score once the obstacle is completely behind the duiker
		        if (!obstacle.scored && obstacle.x + widthOf(obstacle) < duiker.x) {
		            obstacle.scored = true;
		            score += 10;
		            scoreBox.numberText.text = score;
		            if (score % 100 == 0 && speed < maxSpeed) {
		                speed += scale;
		                level += 1;
		                speedBox.numberText.text = level;
		            }
		        }
		
		        // remove obstacles that are off screen
		        if (obstacle.x + widthOf(obstacle) < 0) {
		            stage.removeChild(obstacle);
		            obstacles.splice(j, 1);
		        }
		    }
		}
		
		// real life mode: no snares, until one appears for the last second before the duiker dies
		function realLifeCheck() {
		    if (!realLife || !playing) return;
		    lifeFrames++;
		    if (!snareShown && lifeFrames >= deathFrames - 24) {
		        snareShown = true;
		        var s = new lib.Snare();
		        setHeight(s, randomBetween(snareMin, snareMax));
		        standOn(s, snareBottomY);
		        s.x = duiker.x + speed * 24;      // reaches the duiker in 24 frames (1 second)
		        s.isHang = false;
		        s.scored = true;                  // gives no points
		        stage.addChild(s);
		        stage.addChild(hud);
		        obstacles.push(s);
		    }
		    if (lifeFrames >= deathFrames) {
		        gameOver();                       // dies even if the player jumped
		    }
		}
		
		// ================= GAME OVER AND RESET =================
		function gameOver() {
		    if (!playing) return;
		    playing = false;
		    createjs.Ticker.removeEventListener("tick", gameLoop);
		    duiker.gotoAndStop(0);
		    createjs.Sound.play("hit");
		    setTimeout(resetGame, 800);
		}
		
		function resetGame() {
		    for (var i = 0; i < obstacles.length; i++) {
		        stage.removeChild(obstacles[i]);
		    }
		    obstacles = [];
		    layoutTrees();
		    resetGround();
		    score = 0;
		    level = 1;
		    speed = startSpeed;
		    jumping = false;
		    duiker.y = standY;
		    duiker.gotoAndStop(0);
		    scoreBox.numberText.text = "0";
		    speedBox.numberText.text = "1";
		    makeObstacle("snare");
		    modeUI.visible = true;
		    stage.addChild(startBtn);
		    stage.addChild(modeUI);
		    startBtn.addEventListener("click", startGame);
		    startBtn.visible = true;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Background
	this.instance = new lib.Background();
	this.instance.setTransform(5.7,7.8,1,1,0,0,0,5.7,7.8);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("AlMUMQjSggiuhuQivhuh2ixQh2ixghjLQghjIAxjdQAtjGBrjJQAWgoAzhYQAwhTAYguIA3hvQAhhCAYgqQCJjqD6iGQD5iHEOAOQEOAODrCfQDqCfBxD2QAmBSAcBnQAXBRAVBvQAnDLACCTQAEDBg0CYQgyCQhvCOQhYBviOCCQikCTiQBcQixBwiuAuQh7AgiAAAQhOAAhPgMg");
	this.shape.setTransform(314.6292,507.4399);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(780,360,780,360);
// library properties:
lib.properties = {
	id: '415B33428A9C9C498A22393BDEBFD606',
	width: 1560,
	height: 720,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Checkbox_NM_Ticked.png", id:"Checkbox_NM_Ticked"},
		{src:"images/Checkbox_NM_UnTicked.png", id:"Checkbox_NM_UnTicked"},
		{src:"images/Checkbox_RM_Ticked.png", id:"Checkbox_RM_Ticked"},
		{src:"images/Checkbox_RM_UnTicked.png", id:"Checkbox_RM_UnTicked"},
		{src:"images/floor.png", id:"floor"},
		{src:"images/score.png", id:"score"},
		{src:"images/slogan.png", id:"slogan"},
		{src:"images/speed.png", id:"speed"},
		{src:"images/startbutton.png", id:"startbutton"},
		{src:"images/McCalgan_Project4_atlas_1.png", id:"McCalgan_Project4_atlas_1"},
		{src:"images/McCalgan_Project4_atlas_2.png", id:"McCalgan_Project4_atlas_2"},
		{src:"images/McCalgan_Project4_atlas_3.png", id:"McCalgan_Project4_atlas_3"},
		{src:"images/McCalgan_Project4_atlas_4.png", id:"McCalgan_Project4_atlas_4"},
		{src:"images/McCalgan_Project4_atlas_5.png", id:"McCalgan_Project4_atlas_5"},
		{src:"images/McCalgan_Project4_atlas_6.png", id:"McCalgan_Project4_atlas_6"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['415B33428A9C9C498A22393BDEBFD606'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;