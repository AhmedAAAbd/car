

const scriptsInEvents = {

	async Motor_Event3(runtime, localVars)
	{
		const carros = runtime.objects["Objetos"].getAllInstances();
		
		runtime.sortZOrder(carros, (a, b) => {
		    return (a.y - b.y) || (a.uid - b.uid);
		});
	}
};

globalThis.C3.JavaScriptInEvents = scriptsInEvents;
