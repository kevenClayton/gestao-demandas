<?php

namespace App\Http\Controllers;

use App\Models\ClientInteraction;
use App\Models\Demand;
use Illuminate\Http\Request;

class InteractionController extends Controller
{
    public function store(Request $request, Demand $demand)
    {
        $validated = $request->validate([
            'message' => 'required|string|min:1',
            'is_internal' => 'boolean',
        ]);

        $validated['demand_id'] = $demand->id;
        $validated['user_id'] = auth()->id();
        $validated['created_at'] = now();

        $interaction = ClientInteraction::create($validated);
        $interaction->load('user');

        return response()->json($interaction);
    }

    public function update(Request $request, ClientInteraction $interaction)
    {
        $validated = $request->validate([
            'message' => 'required|string|min:1',
            'is_internal' => 'boolean',
        ]);

        $interaction->update($validated);

        return response()->json($interaction);
    }

    public function destroy(ClientInteraction $interaction)
    {
        $interaction->delete();

        return response()->json(['success' => true]);
    }
}
