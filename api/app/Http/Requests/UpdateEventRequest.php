<?php

namespace App\Http\Requests;

class UpdateEventRequest extends EventRequest
{
    public function rules(): array
    {
        return $this->sharedRules(true);
    }
}
