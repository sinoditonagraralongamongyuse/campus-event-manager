<?php

namespace App\Http\Requests;

class StoreEventRequest extends EventRequest
{
    public function rules(): array
    {
        return $this->sharedRules(false);
    }
}
