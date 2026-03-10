var time_between_on = 1000;
var init_time = 0;
var timeout = 0;

var timeouts = [];

function all_lights_on() {
	var lights = document.querySelectorAll('.red-light');
	var i = 0;
	for(i; i<lights.length; i++){
		timeouts.push(setTimeout(light_on.bind(null,lights[i]),Number(i)*time_between_on));
	}
};

function light_on(obj) {
	console.log(obj);
	obj.classList.add('on');
}

function lights_off() {
	var lights = document.querySelectorAll('.red-light');
	lights.forEach((item, i) => {
		item.classList.remove('on');
	});
	init_time = new Date().getTime();
	console.log(init_time);
}

var game_on = false;

document.addEventListener('keydown', function(event) {
	if (event.keyCode == 32) {
		if (game_on == false) {
			var num_lights = document.querySelectorAll('.red-light').length;
			game_on = true;
			timeout = Math.random() * 2000 + num_lights*time_between_on;
			all_lights_on();
			timeouts.push(setTimeout(lights_off,timeout));
		} else {
			var cur_time = new Date().getTime();
			var reaction_time = cur_time - init_time;
			if (reaction_time <= timeout){
				document.getElementById('result').innerHTML = reaction_time/1000;
			} else {
				document.getElementById('result').innerHTML = 'JUMP START!';
				for (var i=0; i<timeouts.length; i++) {
				  clearTimeout(timeouts[i]);
				}
				lights_off();
			}
			game_on = false;
		}
	}
});
